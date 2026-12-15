import * as THREE from 'three';
import type { ColliderBox } from './ToronnoWorld';

// Leave room for projecting masonry at the wall and a walkable strip
// between that masonry and the relocated curb.
export const FOUNDATION = .55;
export const CURB_SETBACK = 2.15;
export const DISTANCE_LIMIT = 4;

// Same world bounds as the street lookup. Bake once after all lots are
// registered, including buildings that have not yet streamed into view.
export function lotDistances(lots: readonly ColliderBox[]) {
  const width = 1440, height = 900;
  const pixels = new Uint8Array(width * height).fill(255);
  for (const lot of lots) {
    const left = Math.max(0, Math.floor((lot.minX + 360 - DISTANCE_LIMIT) * 2));
    const right = Math.min(width, Math.ceil((lot.maxX + 360 + DISTANCE_LIMIT) * 2));
    const top = Math.max(0, Math.floor((lot.minZ + 300 - DISTANCE_LIMIT) * 2));
    const bottom = Math.min(height, Math.ceil((lot.maxZ + 300 + DISTANCE_LIMIT) * 2));
    for (let j = top; j < bottom; j++) {
      const z = (j + .5) / 2 - 300;
      const dz = Math.max(0, lot.minZ - z, z - lot.maxZ);
      for (let i = left; i < right; i++) {
        const x = (i + .5) / 2 - 360;
        const dx = Math.max(0, lot.minX - x, x - lot.maxX);
        const index = j * width + i;
        const distance = Math.sqrt(dx * dx + dz * dz);
        pixels[index] = Math.min(pixels[index], Math.round(distance * 255 / DISTANCE_LIMIT));
      }
    }
  }
  const map = new THREE.DataTexture(pixels, width, height, THREE.RedFormat);
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Trim both ends of a stone and split it if a lot crosses its middle.
// The shader supplies the curved curb lip around the resulting gaps.
export function trimKerb(start: number, end: number, line: number, ew: boolean,
                         width: number, lots: readonly ColliderBox[]) {
  let runs: [number, number][] = [[start, end]];
  const clearance = CURB_SETBACK + width / 2;
  for (const b of lots) {
    const offset = Math.max(0, (ew ? b.minZ : b.minX) - line, line - (ew ? b.maxZ : b.maxX));
    if (offset >= clearance) continue;
    const reach = Math.sqrt(clearance * clearance - offset * offset);
    const lo = (ew ? b.minX : b.minZ) - reach;
    const hi = (ew ? b.maxX : b.maxZ) + reach;
    if (hi <= start || lo >= end) continue;
    const next: [number, number][] = [];
    for (const [a, z] of runs) {
      if (lo > a) next.push([a, Math.min(z, lo)]);
      if (hi < z) next.push([Math.max(a, hi), z]);
    }
    runs = next;
    if (!runs.length) break;
  }
  return runs.filter(([a,b]) => b - a >= .32);
}
