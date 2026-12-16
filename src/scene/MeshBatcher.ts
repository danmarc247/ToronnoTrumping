import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface BatchStats {
  meshesBefore: number;
  meshesAfter: number;
  mergedBatches: number;
  skippedMeshes: number;
}

export interface BatchOptions {
  /** Skip any object (and its descendants) where predicate returns true */
  skipObject?: (obj: THREE.Object3D) => boolean;
  /** Minimum number of meshes sharing a compatible material before merging (default: 2) */
  minGroupSize?: number;
  /**
   * When true (default), static meshes whose materials have identical visual parameters & textures
   * are merged together even if they were constructed as separate Material instances.
   */
  deduplicateMaterials?: boolean;
  /**
   * When true (default), removes empty static THREE.Group wrappers left behind after batching
   * to reduce per-frame scene graph traversal overhead.
   */
  pruneEmptyGroups?: boolean;
}

function getMaterialSemanticKey(mat: THREE.Material): string {
  const m = mat as unknown as {
    type?: string;
    color?: THREE.Color;
    emissive?: THREE.Color;
    emissiveIntensity?: number;
    roughness?: number;
    metalness?: number;
    opacity?: number;
    transparent?: boolean;
    side?: number;
    depthWrite?: boolean;
    blending?: number;
    wireframe?: boolean;
    flatShading?: boolean;
    map?: THREE.Texture | null;
    lightMap?: THREE.Texture | null;
    normalMap?: THREE.Texture | null;
    roughnessMap?: THREE.Texture | null;
    metalnessMap?: THREE.Texture | null;
    emissiveMap?: THREE.Texture | null;
    alphaMap?: THREE.Texture | null;
  };
  // Never deduplicate custom ShaderMaterials
  if (m.type === 'ShaderMaterial' || m.type === 'RawShaderMaterial') {
    return `shader:${mat.uuid}`;
  }
  const c = m.color ? m.color.getHexString() : '-';
  const e = m.emissive ? m.emissive.getHexString() : '-';
  const ei = m.emissiveIntensity !== undefined ? Math.round(m.emissiveIntensity * 100) : '-';
  const r = m.roughness !== undefined ? Math.round(m.roughness * 100) : '-';
  const me = m.metalness !== undefined ? Math.round(m.metalness * 100) : '-';
  const op = m.opacity !== undefined ? Math.round(m.opacity * 100) : 100;
  return [
    m.type ?? 'mat',
    c,
    e,
    ei,
    r,
    me,
    op,
    m.transparent ? 1 : 0,
    m.side ?? 0,
    m.depthWrite === false ? 0 : 1,
    m.blending ?? 1,
    m.wireframe ? 1 : 0,
    m.flatShading ? 1 : 0,
    m.map?.uuid ?? '',
    m.lightMap?.uuid ?? '',
    m.normalMap?.uuid ?? '',
    m.roughnessMap?.uuid ?? '',
    m.metalnessMap?.uuid ?? '',
    m.emissiveMap?.uuid ?? '',
    m.alphaMap?.uuid ?? ''
  ].join('|');
}

/**
 * Collapses static decorative THREE.Mesh hierarchies into material-grouped merged BufferGeometries.
 * Preserves exact world transforms, UVs, normals, and material appearance while slashing WebGL draw calls.
 */
export function batchStaticSubtreeByMaterial(
  container: THREE.Object3D,
  options: BatchOptions = {}
): BatchStats {
  const minGroupSize = options.minGroupSize ?? 2;
  const skipObject = options.skipObject;
  const deduplicateMaterials = options.deduplicateMaterials ?? true;
  const pruneEmptyGroups = options.pruneEmptyGroups ?? true;

  container.updateMatrixWorld(true);
  const invContainer = container.matrixWorld.clone().invert();
  const relMatrix = new THREE.Matrix4();

  const buckets = new Map<
    string,
    {
      material: THREE.Material;
      hasUv: boolean;
      hasColor: boolean;
      entries: { mesh: THREE.Mesh; parent: THREE.Object3D }[];
    }
  >();

  let meshesBefore = 0;
  let skippedMeshes = 0;

  const visit = (obj: THREE.Object3D): void => {
    if (obj !== container) {
      if (obj.userData?.noBatch || obj.userData?.dynamic) {
        return;
      }
      if (skipObject && skipObject(obj)) {
        return;
      }
    }

    const anyObj = obj as unknown as {
      isMesh?: boolean;
      isInstancedMesh?: boolean;
      isSkinnedMesh?: boolean;
    };

    if (anyObj.isInstancedMesh || anyObj.isSkinnedMesh) {
      return;
    }

    if (anyObj.isMesh && obj !== container) {
      const mesh = obj as THREE.Mesh;
      meshesBefore++;

      if (
        !mesh.visible ||
        Array.isArray(mesh.material) ||
        !mesh.material ||
        !mesh.geometry ||
        !mesh.geometry.attributes.position ||
        mesh.userData?.interactType ||
        mesh.children.length > 0
      ) {
        skippedMeshes++;
      } else if (mesh.parent) {
        const hasUv = Boolean(mesh.geometry.attributes.uv);
        const hasColor = Boolean(mesh.geometry.attributes.color);
        const matKey = deduplicateMaterials ? getMaterialSemanticKey(mesh.material) : mesh.material.uuid;
        const key = `${matKey}#${mesh.geometry.attributes.uv1 ? 1 : 0}#${hasUv ? 1 : 0}#${hasColor ? 1 : 0}`;
        let bucket = buckets.get(key);
        if (!bucket) {
          bucket = {
            material: mesh.material,
            hasUv,
            hasColor,
            entries: []
          };
          buckets.set(key, bucket);
        }
        bucket.entries.push({ mesh, parent: mesh.parent });
      }
    }

    const children = obj.children;
    for (let i = 0; i < children.length; i++) {
      visit(children[i]);
    }
  };

  visit(container);

  let mergedBatches = 0;
  let removedMeshes = 0;

  for (const bucket of buckets.values()) {
    if (bucket.entries.length < minGroupSize) continue;

    const prepared: THREE.BufferGeometry[] = [];
    let failed = false;

    for (let i = 0; i < bucket.entries.length; i++) {
      const { mesh } = bucket.entries[i];
      const src = mesh.geometry;
      const g = src.index ? src.toNonIndexed() : src.clone();

      for (const attrName of Object.keys(g.attributes)) {
        if (
          attrName !== 'position' &&
          attrName !== 'normal' &&
          attrName !== 'uv1' &&
          !(bucket.hasUv && attrName === 'uv') &&
          !(bucket.hasColor && attrName === 'color')
        ) {
          g.deleteAttribute(attrName);
        }
      }
      if (!g.attributes.normal) {
        g.computeVertexNormals();
      }
      if (g.morphAttributes) {
        g.morphAttributes = {};
      }

      relMatrix.copy(invContainer).multiply(mesh.matrixWorld);
      g.applyMatrix4(relMatrix);

      if (!g.attributes.position || g.attributes.position.count === 0) {
        g.dispose();
        failed = true;
        break;
      }
      prepared.push(g);
    }

    if (failed || prepared.length < minGroupSize) {
      for (const g of prepared) g.dispose();
      continue;
    }

    const merged = mergeGeometries(prepared, false);
    for (const g of prepared) g.dispose();

    if (!merged) continue;

    merged.computeBoundingBox();
    merged.computeBoundingSphere();

    const batchMesh = new THREE.Mesh(merged, bucket.material);
    batchMesh.castShadow = false;
    batchMesh.receiveShadow = false;
    batchMesh.frustumCulled = true;
    batchMesh.matrixAutoUpdate = false;
    batchMesh.updateMatrix();
    batchMesh.userData.batchedStatic = true;

    for (const { mesh, parent } of bucket.entries) {
      parent.remove(mesh);
      removedMeshes++;
    }
    container.add(batchMesh);
    mergedBatches++;
  }

  // Prune empty static wrapper groups left behind after merging to slim down scene traversal
  if (pruneEmptyGroups && removedMeshes > 0) {
    const prune = (node: THREE.Object3D): void => {
      for (let i = node.children.length - 1; i >= 0; i--) {
        const child = node.children[i];
        if (
          child.userData?.noBatch ||
          child.userData?.dynamic ||
          child.userData?.interactType ||
          (skipObject && skipObject(child))
        ) {
          continue;
        }
        prune(child);
        if (
          (child as THREE.Group).isGroup &&
          child.children.length === 0 &&
          !(child as unknown as { isMesh?: boolean }).isMesh
        ) {
          node.remove(child);
        }
      }
    };
    prune(container);
  }

  return {
    meshesBefore,
    meshesAfter: meshesBefore - removedMeshes + mergedBatches,
    mergedBatches,
    skippedMeshes
  };
}

/**
 * Freezes static world matrices on an entire subtree that never moves after creation,
 * eliminating per-frame Three.js matrixWorld recomputation overhead.
 */
export function freezeStaticMatrices(
  root: THREE.Object3D,
  skipObject?: (obj: THREE.Object3D) => boolean
): void {
  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (obj.userData?.dynamic || (skipObject && skipObject(obj))) {
      return;
    }
    obj.matrixAutoUpdate = false;
    obj.updateMatrix();
  });
}
