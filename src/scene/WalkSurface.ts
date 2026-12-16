import {TREE_OF_LIFE_POS} from '../data/worldMap';

const LAKE_PIER_XS = [-336, -288, -240, -192, -144, -96, -48, 0, 48, 96, 144, 192, 240, 288, 336];

export function nearestPierX(x: number): number | null {
  const piers = LAKE_PIER_XS;
  for (let i = 0; i < piers.length; i++) {
    if (Math.abs(x - piers[i]) <= 2.45) return piers[i];
  }
  return null;
}

export function walkSurfaceY(x: number, z: number): number {
  const dx = x - TREE_OF_LIFE_POS.x, dz = z - TREE_OF_LIFE_POS.z;
  // The sloped edge follows the ten facets of the Queen’s Park plinth.
  if (dx*dx + dz*dz < 100) {
    const sector = Math.PI / 5;
    const angle = Math.abs(Math.atan2(dx, dz)) % sector;
    const radius = Math.hypot(dx, dz) * Math.cos(angle-sector/2) / Math.cos(sector/2);
    return .7 * Math.min(1, Math.max(0, (10-radius)/1.5));
  }
  if (z >= 134.1) {
    if (z <= 138.7 || nearestPierX(x) !== null) return 0.45;
  }
  return 0;
}
