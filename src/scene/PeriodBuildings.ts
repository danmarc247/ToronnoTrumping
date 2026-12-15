import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { resolveAssetUrl } from '../utils/assetUrl';

let bundle: Promise<THREE.Object3D[]> | undefined;
let ready: THREE.Object3D[] | undefined;
const facade = new THREE.MeshBasicMaterial({ vertexColors: true });

export function fitPeriodBuilding(source: THREE.Mesh, size: number, height: number) {
  const mesh = new THREE.Mesh(source.geometry, facade);
  mesh.name = source.name;
  mesh.geometry.computeBoundingBox();
  const bounds = mesh.geometry.boundingBox!;
  const span = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = Math.min((size - .08) / Math.max(span.x, span.z), height / span.y);
  mesh.scale.setScalar(scale);
  mesh.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  mesh.updateMatrix();
  mesh.matrixAutoUpdate = false;
  return mesh;
}

// Only ornamental lots use the imported silhouettes. Keep a complete street
// elevation visible until the single shared bundle is ready, even offline.
export function addPeriodBuilding(group: THREE.Group, variant: number, size: number,
                                  height: number, fallback: () => THREE.Object3D) {
  if (typeof window === 'undefined' || navigator.userAgent.includes('jsdom')) return false;
  const place = (models: THREE.Object3D[]) => {
    const source = models[variant % models.length];
    if (!(source instanceof THREE.Mesh)) return false;
    group.add(fitPeriodBuilding(source, size, height));
    group.updateMatrixWorld(true);
    return true;
  };
  if (ready) return place(ready);
  const temporary = fallback();
  group.add(temporary);
  group.updateMatrixWorld(true);
  bundle ??= new GLTFLoader().loadAsync(resolveAssetUrl('/models/period/ward.glb'))
    .then(({scene}) => ready = scene.children)
    .catch(() => []);
  void bundle.then(models => {
    if (!models.length || temporary.parent !== group || !place(models)) return;
    temporary.removeFromParent();
    group.userData.refreshBounds = true;
    temporary.traverse(child => {
      if (!(child instanceof THREE.Mesh)) return;
      child.geometry.dispose();
    });
  });
  return true;
}
