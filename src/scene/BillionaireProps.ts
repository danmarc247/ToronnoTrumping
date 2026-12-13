import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface SharedTreasureAssets {
  sackBodyGeo: THREE.BufferGeometry;
  sackNeckGeo: THREE.BufferGeometry;
  ropeGeo: THREE.BufferGeometry;
  billsGeo: THREE.BufferGeometry;
  goldHoardGeo: THREE.BufferGeometry;
  rubyGeo: THREE.BufferGeometry;
  emeraldGeo: THREE.BufferGeometry;
  sapphireGeo: THREE.BufferGeometry;
  accentGemGeo: THREE.BufferGeometry;
  burlapSignMat: THREE.MeshStandardMaterial;
  burlapPlainMat: THREE.MeshStandardMaterial;
  ropeMat: THREE.MeshStandardMaterial;
  billsMat: THREE.MeshStandardMaterial;
  goldMat: THREE.MeshStandardMaterial;
  rubyMat: THREE.MeshStandardMaterial;
  emeraldMat: THREE.MeshStandardMaterial;
  sapphireMat: THREE.MeshStandardMaterial;
}

let cachedAssets: SharedTreasureAssets | null = null;
const accentGemMatCache = new Map<number, THREE.MeshStandardMaterial>();

function createBurlapDollarTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Warm coarse woven burlap base
  ctx.fillStyle = '#a88352';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle cross-hatch burlap weave
  ctx.strokeStyle = 'rgba(72, 49, 24, 0.24)';
  ctx.lineWidth = 1;
  for (let y = 0; y < canvas.height; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  for (let x = 0; x < canvas.width; x += 5) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Slight darker seam shading near top & bottom poles
  const shadeGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  shadeGrad.addColorStop(0, 'rgba(38, 24, 10, 0.42)');
  shadeGrad.addColorStop(0.22, 'rgba(38, 24, 10, 0)');
  shadeGrad.addColorStop(0.78, 'rgba(38, 24, 10, 0)');
  shadeGrad.addColorStop(1, 'rgba(26, 16, 8, 0.52)');
  ctx.fillStyle = shadeGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Bold stenciled "$" emblem on two opposing sides so it reads cleanly from any camera orbit
  const emblemCenters = [64, 192];
  for (const cx of emblemCenters) {
    ctx.save();
    ctx.translate(cx, 66);

    // Subtle dark stamped medallion backing
    ctx.strokeStyle = 'rgba(24, 52, 26, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp dark-ink / emerald stenciled "$"
    ctx.font = '900 46px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#153a1d';
    ctx.fillText('$', 1.5, 2.5);
    ctx.fillStyle = '#1f5e2c';
    ctx.fillText('$', 0, 1);

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a single low-poly trapezoidal gold bullion ingot centered on X/Z with its flat base on Y=0.
 */
function createGoldIngotGeometry(
  baseWidth = 0.24,
  baseLength = 0.44,
  height = 0.105,
  topScale = 0.72
): THREE.BufferGeometry {
  const hw = baseWidth * 0.5;
  const hl = baseLength * 0.5;
  const thw = hw * topScale;
  const thl = hl * topScale;

  const verts = [
    // Bottom 4 corners (y = 0)
    [-hw, 0, -hl], // 0
    [hw, 0, -hl],  // 1
    [hw, 0, hl],   // 2
    [-hw, 0, hl],  // 3
    // Top 4 corners (y = height)
    [-thw, height, -thl], // 4
    [thw, height, -thl],  // 5
    [thw, height, thl],   // 6
    [-thw, height, thl]   // 7
  ];

  const faces: [number, number, number][] = [
    // Top face
    [4, 7, 6], [4, 6, 5],
    // Bottom face
    [0, 1, 2], [0, 2, 3],
    // Front (+Z)
    [3, 2, 6], [3, 6, 7],
    // Back (-Z)
    [1, 0, 4], [1, 4, 5],
    // Right (+X)
    [2, 1, 5], [2, 5, 6],
    // Left (-X)
    [0, 3, 7], [0, 7, 4]
  ];

  const positions: number[] = [];
  const uvs: number[] = [];
  for (const [a, b, c] of faces) {
    positions.push(...verts[a], ...verts[b], ...verts[c]);
    uvs.push(0, 0, 1, 0, 0.5, 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function bakeTransformed(
  source: THREE.BufferGeometry,
  pos: [number, number, number],
  rot: [number, number, number] = [0, 0, 0],
  scale: [number, number, number] = [1, 1, 1]
): THREE.BufferGeometry {
  const g = source.index ? source.toNonIndexed() : source.clone();
  const mat = new THREE.Matrix4().compose(
    new THREE.Vector3(pos[0], pos[1], pos[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
    new THREE.Vector3(scale[0], scale[1], scale[2])
  );
  g.applyMatrix4(mat);
  return g;
}

function mergeOrFallback(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) {
    return new THREE.BoxGeometry(0.1, 0.1, 0.1);
  }
  return merged;
}

function getSharedAssets(): SharedTreasureAssets {
  if (cachedAssets) return cachedAssets;

  // 1. Large plump overflowing burlap sack body
  const rawSackBody = new THREE.SphereGeometry(0.46, 14, 10);
  const sackBodyGeo = bakeTransformed(rawSackBody, [0, 0.44, 0], [0, 0.25, 0], [1.04, 1.12, 0.96]);
  rawSackBody.dispose();

  // 2. Flared gathered burlap mouth above the cinched neck
  const rawNeck = new THREE.CylinderGeometry(0.29, 0.17, 0.26, 10, 1, true);
  const rawMouthCap = new THREE.CircleGeometry(0.24, 10);
  const sackNeckGeo = mergeOrFallback([
    bakeTransformed(rawNeck, [0, 0.96, 0], [0, 0.1, 0.04], [1, 1, 0.92]),
    bakeTransformed(rawMouthCap, [0, 0.91, 0], [-Math.PI / 2, 0, 0], [1, 1, 1])
  ]);
  rawNeck.dispose();
  rawMouthCap.dispose();

  // 3. Tied crimson/gold rope collar + trailing tie ends
  const rawCollar = new THREE.TorusGeometry(0.21, 0.036, 7, 14);
  const rawKnot = new THREE.SphereGeometry(0.052, 7, 6);
  const rawTail = new THREE.CylinderGeometry(0.018, 0.024, 0.22, 6);
  const ropeGeo = mergeOrFallback([
    bakeTransformed(rawCollar, [0, 0.85, 0], [Math.PI / 2, 0, 0]),
    bakeTransformed(rawKnot, [0, 0.85, 0.21]),
    bakeTransformed(rawTail, [-0.06, 0.77, 0.25], [0.45, 0, 0.35]),
    bakeTransformed(rawTail, [0.06, 0.76, 0.25], [0.42, 0, -0.38])
  ]);
  rawCollar.dispose();
  rawKnot.dispose();
  rawTail.dispose();

  // 4. Overflowing crisp green banknote stacks bursting from the sack mouth + stray bills on ground
  const rawBill = new THREE.BoxGeometry(0.18, 0.045, 0.095);
  const billsGeo = mergeOrFallback([
    bakeTransformed(rawBill, [-0.05, 1.03, 0.02], [0.22, 0.45, 0.32]),
    bakeTransformed(rawBill, [0.07, 1.05, -0.02], [-0.18, -0.6, -0.28]),
    bakeTransformed(rawBill, [0.0, 1.08, 0.04], [0.35, 1.1, 0.14]),
    bakeTransformed(rawBill, [0.03, 1.01, -0.08], [-0.32, 0.18, 0.18]),
    // Ground-spilled cash stack tucked beside sack
    bakeTransformed(rawBill, [0.44, 0.024, 0.24], [0, 0.55, 0], [1.15, 1.2, 1.15])
  ]);
  rawBill.dispose();

  // 5. Stacked gleaming gold bullion bars + scattered & stacked gold coins (merged into 1 draw call!)
  const rawIngot = createGoldIngotGeometry(0.21, 0.39, 0.095, 0.72);
  const rawCoin = new THREE.CylinderGeometry(0.052, 0.052, 0.016, 10);
  const goldParts: THREE.BufferGeometry[] = [
    // Classic 3-2-1 bullion pyramid to the front-left of the burlap sack
    bakeTransformed(rawIngot, [-0.56, 0.0, 0.36], [0, 0.22, 0]),
    bakeTransformed(rawIngot, [-0.33, 0.0, 0.42], [0, 0.22, 0]),
    bakeTransformed(rawIngot, [-0.46, 0.0, 0.12], [0, 0.22, 0]),
    bakeTransformed(rawIngot, [-0.45, 0.095, 0.39], [0, 0.22, 0]),
    bakeTransformed(rawIngot, [-0.45, 0.095, 0.22], [0, 0.22, 0]),
    bakeTransformed(rawIngot, [-0.45, 0.19, 0.31], [0, 0.24, 0]),
    // Two angled gleaming bars on the right flank
    bakeTransformed(rawIngot, [0.54, 0.0, -0.06], [0, -0.52, 0]),
    bakeTransformed(rawIngot, [0.5, 0.095, -0.05], [0, -0.18, 0]),
    // Mini gold coin stacks & loose glinting coins spilling around the sack base
    bakeTransformed(rawCoin, [0.06, 0.008, 0.56]),
    bakeTransformed(rawCoin, [0.06, 0.024, 0.56]),
    bakeTransformed(rawCoin, [0.06, 0.04, 0.56]),
    bakeTransformed(rawCoin, [0.17, 0.008, 0.52]),
    bakeTransformed(rawCoin, [0.17, 0.024, 0.52]),
    bakeTransformed(rawCoin, [-0.1, 0.008, 0.58]),
    bakeTransformed(rawCoin, [-0.21, 0.008, 0.54]),
    bakeTransformed(rawCoin, [0.34, 0.008, 0.46]),
    bakeTransformed(rawCoin, [0.49, 0.008, 0.39]),
    bakeTransformed(rawCoin, [0.64, 0.008, 0.18]),
    bakeTransformed(rawCoin, [-0.66, 0.008, 0.12]),
    bakeTransformed(rawCoin, [-0.32, 0.008, -0.42]),
    bakeTransformed(rawCoin, [0.22, 0.008, -0.45]),
    // Overflowing gold coins glinting right on top of the sack mouth
    bakeTransformed(rawCoin, [-0.09, 1.0, -0.04], [0.4, 0, 0.3]),
    bakeTransformed(rawCoin, [0.1, 1.01, 0.05], [-0.3, 0.2, -0.35])
  ];
  const goldHoardGeo = mergeOrFallback(goldParts);
  rawIngot.dispose();
  rawCoin.dispose();

  // 6. Faceted ruby, emerald, and sapphire jewels scattered around the hoard
  const rawGem = new THREE.OctahedronGeometry(0.082, 0);
  const rubyGeo = mergeOrFallback([
    bakeTransformed(rawGem, [0.26, 0.075, 0.49], [0.3, 0.4, 0.2], [1.05, 1.15, 1.05]),
    bakeTransformed(rawGem, [-0.58, 0.06, -0.08], [0.5, 0.2, 0.6], [0.78, 0.85, 0.78])
  ]);
  const emeraldGeo = mergeOrFallback([
    bakeTransformed(rawGem, [-0.15, 0.072, 0.62], [0.2, 0.8, 0.35], [1.0, 1.2, 0.92]),
    bakeTransformed(rawGem, [0.62, 0.062, 0.07], [0.4, 0.1, 0.5], [0.8, 0.88, 0.8])
  ]);
  const sapphireGeo = mergeOrFallback([
    bakeTransformed(rawGem, [-0.28, 0.078, 0.63], [0.35, 0.6, 0.18], [0.95, 1.15, 0.95]),
    bakeTransformed(rawGem, [0.41, 0.068, -0.32], [0.25, 0.9, 0.4], [0.85, 0.9, 0.85])
  ]);
  const accentGemGeo = bakeTransformed(rawGem, [0.02, 1.12, 0.0], [0.25, 0.4, 0.2], [0.95, 1.18, 0.95]);
  rawGem.dispose();

  // Materials (shared across all 6 piles!)
  const burlapTex = createBurlapDollarTexture();
  const burlapSignMat = new THREE.MeshStandardMaterial({
    ...(burlapTex ? { map: burlapTex } : {}),
    color: burlapTex ? 0xffffff : 0xa88352,
    roughness: 0.92,
    metalness: 0.02
  });
  const burlapPlainMat = new THREE.MeshStandardMaterial({
    color: 0x9b7748,
    roughness: 0.94,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const ropeMat = new THREE.MeshStandardMaterial({
    color: 0xb82436,
    emissive: 0x4a1208,
    emissiveIntensity: 0.28,
    roughness: 0.58,
    metalness: 0.28
  });
  const billsMat = new THREE.MeshStandardMaterial({
    color: 0x3ba858,
    emissive: 0x0f3b1b,
    emissiveIntensity: 0.25,
    roughness: 0.68,
    metalness: 0.06
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd24c,
    metalness: 0.85,
    roughness: 0.22,
    emissive: 0x6b4600,
    emissiveIntensity: 0.24
  });
  const rubyMat = new THREE.MeshStandardMaterial({
    color: 0xf0244e,
    emissive: 0xb80e34,
    emissiveIntensity: 0.58,
    metalness: 0.28,
    roughness: 0.14
  });
  const emeraldMat = new THREE.MeshStandardMaterial({
    color: 0x20d676,
    emissive: 0x0e8c48,
    emissiveIntensity: 0.54,
    metalness: 0.28,
    roughness: 0.14
  });
  const sapphireMat = new THREE.MeshStandardMaterial({
    color: 0x2c82ff,
    emissive: 0x104cc4,
    emissiveIntensity: 0.58,
    metalness: 0.28,
    roughness: 0.14
  });

  cachedAssets = {
    sackBodyGeo,
    sackNeckGeo,
    ropeGeo,
    billsGeo,
    goldHoardGeo,
    rubyGeo,
    emeraldGeo,
    sapphireGeo,
    accentGemGeo,
    burlapSignMat,
    burlapPlainMat,
    ropeMat,
    billsMat,
    goldMat,
    rubyMat,
    emeraldMat,
    sapphireMat
  };
  return cachedAssets;
}

function getAccentGemMaterial(accentHex: number): THREE.MeshStandardMaterial {
  let mat = accentGemMatCache.get(accentHex);
  if (!mat) {
    const col = new THREE.Color(accentHex);
    mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.62,
      metalness: 0.32,
      roughness: 0.14
    });
    accentGemMatCache.set(accentHex, mat);
  }
  return mat;
}

/**
 * Creates a stylized, low-poly billionaire treasure pile positioned beside the NPC's feet
 * (`x: 0.95, z: 0.25`): a large overflowing burlap money sack with a crimson/gold rope tie
 * and stenciled `$` emblem, surrounded by stacked gleaming gold bullion bars, scattered gold
 * coins, and sparkling ruby, emerald, and sapphire faceted jewels.
 *
 * Uses shared/cached geometries and materials so all 6 piles add minimal draw calls
 * and zero GC overhead.
 */
export function createBillionaireTreasurePile(accentHex?: number): THREE.Group {
  const assets = getSharedAssets();
  const group = new THREE.Group();
  group.name = 'billionaire_treasure_pile';
  group.position.set(0.95, 0, 0.25);
  group.userData = { isBillionaireTreasurePile: true };

  const sackBody = new THREE.Mesh(assets.sackBodyGeo, assets.burlapSignMat);
  const sackNeck = new THREE.Mesh(assets.sackNeckGeo, assets.burlapPlainMat);
  const rope = new THREE.Mesh(assets.ropeGeo, assets.ropeMat);
  const bills = new THREE.Mesh(assets.billsGeo, assets.billsMat);
  const goldHoard = new THREE.Mesh(assets.goldHoardGeo, assets.goldMat);
  const rubies = new THREE.Mesh(assets.rubyGeo, assets.rubyMat);
  const emeralds = new THREE.Mesh(assets.emeraldGeo, assets.emeraldMat);
  const sapphires = new THREE.Mesh(assets.sapphireGeo, assets.sapphireMat);

  group.add(sackBody, sackNeck, rope, bills, goldHoard, rubies, emeralds, sapphires);

  if (accentHex !== undefined) {
    const crownGem = new THREE.Mesh(assets.accentGemGeo, getAccentGemMaterial(accentHex));
    group.add(crownGem);
  }

  return group;
}
