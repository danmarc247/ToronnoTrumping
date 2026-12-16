import type { Group } from 'three';
import type { ToronnoWorldHandle } from './ToronnoWorld';
import { EW_TRAM_CENTERS, NS_TRAM_CENTERS } from './TramRails';

type Streets = Pick<ToronnoWorldHandle,'colliders'|'pedestrianProps'|'entrances'|'queryCollidersNear'>;

// A conservative envelope protects the entire loop, including between frames.
export function planWalk(world: Streets, id: string, x: number, z: number) {
  if (z >= 132 || id === 'wanderer_myhat_mycandy') return null;
  const lots = world.queryCollidersNear?.(x,z,2) ?? world.colliders;
  let seed = 0;
  for (const c of id) seed = (Math.imul(seed,31) + c.charCodeAt(0)) >>> 0;
  for (const size of [1.45, .92]) {
    for (const swap of [Boolean(seed & 1), !Boolean(seed & 1)]) {
      const a = size + .43, b = size * .42 + .43;
      const w = swap ? b : a, d = swap ? a : b;
      if (EW_TRAM_CENTERS.some(t => Math.abs(z-t) < d+1.3) ||
          NS_TRAM_CENTERS.some(t => Math.abs(x-t) < w+1.3)) continue;
      const intersects = (box: Streets['colliders'][number]) =>
        x+w > box.minX && x-w < box.maxX && z+d > box.minZ && z-d < box.maxZ;
      if (lots.some(intersects) || world.pedestrianProps.some(intersects)) continue;
      let blocked = false;
      for (const door of world.entrances.values()) {
        if (Math.abs(door.x-x)<w+1 && Math.abs(door.z-z)<d+1) { blocked=true; break; }
      }
      if (!blocked) return { x,z,size,swap, direction: seed & 2 ? -1 : 1,
        speed: .38 + (seed % 13)*.01, pause: 7+seed%9, angle: -(seed%97)/13 };
    }
  }
  return null;
}

export function advanceWalk(path: NonNullable<ReturnType<typeof planWalk>>, group: Group, dt: number) {
  path.angle += dt * path.speed;
  if (path.angle < 0) return false;
  const done = path.angle >= Math.PI*2;
  const a = done ? 0 : path.angle;
  const u = path.direction * path.size * Math.sin(a), v = .42 * path.size * Math.sin(2*a);
  const du = path.direction * Math.cos(a), dv = .84 * Math.cos(2*a);
  group.position.x = path.x + (path.swap ? v : u);
  group.position.z = path.z + (path.swap ? u : v);
  group.rotation.y = Math.atan2(path.swap ? dv : du, path.swap ? du : dv);
  if (done) path.angle = -path.pause * path.speed;
  return !done;
}
