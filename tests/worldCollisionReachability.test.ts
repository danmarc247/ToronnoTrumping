import { describe, expect, it } from 'vitest';
import { BUILDINGS, WORLD_BOUNDS, getBuildingDoorPosition } from '../src/data/worldMap';
import { PARLOUR_BUILDINGS } from '../src/data/crowleySalonNpcs';
import { NEIGHBOURHOOD_HOUSES } from '../src/data/extraEnterableBuildings';
import { CINEMA_BUILDINGS } from '../src/data/cinemaDirectors';
import { SLOP_TORONTO_LANDMARKS } from '../src/data/slopTorontoSkyline';
import { BOOKSTORES, PRODUCE_SHOPS } from '../src/data/shopsAndEvents';
import { EXTRA_BOOKSTORES } from '../src/data/bookstoreExpanded';
import { NPCS } from '../src/data/npcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { SECRET_WORLD_ENTITIES } from '../src/data/secretQuests';
import { MYHAT_SPAWN_SPOTS } from '../src/data/myhatMycandy';
import type { BuildingSpec } from '../src/types/game';

interface BoxCollider {
  id: string;
  label: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
}

function getVisibleEntryPortalPos(b: BuildingSpec, extraOutward = 1.4): { x: number; z: number } {
  const base = getBuildingDoorPosition(b);
  if (b.doorSide === 'north') return { x: base.x, z: base.z - extraOutward };
  if (b.doorSide === 'east') return { x: base.x + extraOutward, z: base.z };
  if (b.doorSide === 'west') return { x: base.x - extraOutward, z: base.z };
  return { x: base.x, z: base.z + extraOutward };
}

function buildAllNamedWorldColliders(): BoxCollider[] {
  const boxes: BoxCollider[] = [];

  // 14 core enterable buildings (matches ToronnoWorld.ts)
  for (const b of BUILDINGS) {
    boxes.push({
      id: b.id,
      label: `building:${b.id}`,
      minX: b.x - b.width / 2 - 0.65,
      maxX: b.x + b.width / 2 + 0.65,
      minZ: b.z - b.depth / 2 - 0.65,
      maxZ: b.z + b.depth / 2 + 0.65,
      height: b.height
    });
  }

  // 8 Historical Parlours (matches ToronnoWorld.ts line 5236)
  for (const pb of PARLOUR_BUILDINGS) {
    boxes.push({
      id: pb.id,
      label: `parlour:${pb.id}`,
      minX: pb.x - pb.width * 0.45,
      maxX: pb.x + pb.width * 0.45,
      minZ: pb.z - pb.depth * 0.45,
      maxZ: pb.z + pb.depth * 0.45,
      height: pb.height
    });
  }

  // 20 Neighbourhood Houses (matches ToronnoWorld.ts line 5303)
  for (const nh of NEIGHBOURHOOD_HOUSES) {
    boxes.push({
      id: nh.id,
      label: `neighbourhood:${nh.id}`,
      minX: nh.x - nh.width * 0.45,
      maxX: nh.x + nh.width * 0.45,
      minZ: nh.z - nh.depth * 0.45,
      maxZ: nh.z + nh.depth * 0.45,
      height: nh.height
    });
  }

  // 2 Outer Art-House Cinemas (matches ToronnoWorld.ts)
  for (const cb of CINEMA_BUILDINGS) {
    boxes.push({
      id: cb.id,
      label: `cinema:${cb.id}`,
      minX: cb.x - cb.width * 0.48,
      maxX: cb.x + cb.width * 0.48,
      minZ: cb.z - cb.depth * 0.48,
      maxZ: cb.z + cb.depth * 0.48,
      height: cb.height
    });
  }

  // Dillon's Spad-Aina Bookstore (matches ToronnoWorld.ts line 5182)
  boxes.push({
    id: 'dillon_bookstore',
    label: 'building:dillon_bookstore',
    minX: -66.5 - 4.1,
    maxX: -66.5 + 4.1,
    minZ: 62 - 4.1,
    maxZ: 62 + 4.1,
    height: 8.5
  });

  // 12 Bookstores & Produce Shops
  for (const bs of [...BOOKSTORES, ...EXTRA_BOOKSTORES]) {
    boxes.push({
      id: bs.id,
      label: `bookstore:${bs.id}`,
      minX: bs.x - 3.0,
      maxX: bs.x + 3.0,
      minZ: bs.z - 2.6,
      maxZ: bs.z + 2.6,
      height: 6.5
    });
  }
  for (const ps of PRODUCE_SHOPS) {
    boxes.push({
      id: ps.id,
      label: `produce:${ps.id}`,
      minX: ps.x - 2.8,
      maxX: ps.x + 2.8,
      minZ: ps.z - 2.4,
      maxZ: ps.z + 2.4,
      height: 5.5
    });
  }

  // Skyline landmarks & iconic downtown monuments
  for (const lm of SLOP_TORONTO_LANDMARKS) {
    if (lm.style === 'island_lighthouse') continue;
    boxes.push({
      id: lm.id,
      label: `landmark:${lm.id}`,
      minX: lm.x - lm.width / 2 - 0.5,
      maxX: lm.x + lm.width / 2 + 0.5,
      minZ: lm.z - lm.depth / 2 - 0.5,
      maxZ: lm.z + lm.depth / 2 + 0.5,
      height: lm.height
    });
  }
  boxes.push(
    { id: 'flatiron', label: 'monument:flatiron', minX: 41.5, maxX: 50.5, minZ: 58, maxZ: 66, height: 18 },
    { id: 'skydome', label: 'monument:skydome', minX: -67.5, maxX: -48.5, minZ: 76.5, maxZ: 95.5, height: 22 },
    { id: 'legislature', label: 'monument:legislature', minX: -28.5, maxX: -11.5, minZ: -56.5, maxZ: -47.5, height: 16 }
  );

  return boxes;
}

function pointHitsBox(x: number, z: number, box: BoxCollider, pad = 0): boolean {
  return x >= box.minX - pad && x <= box.maxX + pad && z >= box.minZ - pad && z <= box.maxZ + pad;
}

describe('World Collision, Building Reachability & NPC Visibility Audit', () => {
  const colliders = buildAllNamedWorldColliders();
  const allEnterableBuildings: BuildingSpec[] = [
    ...BUILDINGS,
    ...PARLOUR_BUILDINGS,
    ...NEIGHBOURHOOD_HOUSES,
    ...CINEMA_BUILDINGS
  ];

  it('every single enterable building (42 buildings + Dillon store) has an unobstructed reachable door portal', () => {
    const blocked: string[] = [];
    for (const b of allEnterableBuildings) {
      const portal = getVisibleEntryPortalPos(b, b.id.startsWith('parlour_') || b.id.startsWith('house_') ? 1.4 : 1.45);
      // Verify portal is inside walkable world bounds
      if (
        portal.x < WORLD_BOUNDS.minX ||
        portal.x > WORLD_BOUNDS.maxX ||
        portal.z < WORLD_BOUNDS.minZ ||
        portal.z > WORLD_BOUNDS.lakeStartZ - 1
      ) {
        blocked.push(`${b.id} portal (${portal.x.toFixed(1)}, ${portal.z.toFixed(1)}) out of WORLD_BOUNDS`);
      }
      // Verify portal does not sit inside ANY collider (with 0.35m Dillon walk-up clearance!)
      for (const c of colliders) {
        if (pointHitsBox(portal.x, portal.z, c, 0.35)) {
          blocked.push(`${b.id} portal (${portal.x.toFixed(1)}, ${portal.z.toFixed(1)}) collides with ${c.label}`);
        }
      }
    }
    // Check Dillon's bookstore east portal (-66.5 + 6.1 = -60.4, 62)
    for (const c of colliders) {
      if (pointHitsBox(-60.4, 62, c, 0.35)) {
        blocked.push(`dillon_bookstore portal (-60.4, 62) collides with ${c.label}`);
      }
    }
    expect(blocked).toEqual([]);
  });

  it('every outdoor NPC, wanderer, noble, billionaire, musician, secret entity, and Myhat spawn spot is reachable and clear of all colliders', () => {
    const issues: string[] = [];
    const actors: { label: string; x: number; z: number }[] = [
      ...NPCS.filter((n) => n.locationType === 'street').map((n) => ({ label: `npc:${n.id}`, x: n.x, z: n.z })),
      ...EXTRA_WANDERERS.map((w) => ({ label: `wanderer:${w.id}`, x: w.pos.x, z: w.pos.z })),
      ...SECRET_WORLD_ENTITIES.map((se) => ({ label: `secret:${se.id}`, x: se.pos.x, z: se.pos.z })),
      ...MYHAT_SPAWN_SPOTS.map((ms) => ({ label: `myhat_spot:${ms.id}`, x: ms.x, z: ms.z }))
    ];

    for (const a of actors) {
      if (
        a.x < WORLD_BOUNDS.minX ||
        a.x > WORLD_BOUNDS.maxX ||
        a.z < WORLD_BOUNDS.minZ ||
        a.z > (a.label === 'wanderer:wanderer_non_fisherman' ? WORLD_BOUNDS.lakeStartZ + 0.5 : WORLD_BOUNDS.lakeStartZ - 1.5)
      ) {
        issues.push(`${a.label} (${a.x}, ${a.z}) out of navigable WORLD_BOUNDS`);
      }
      for (const c of colliders) {
        if (pointHitsBox(a.x, a.z, c, 0.45)) {
          issues.push(`${a.label} (${a.x}, ${a.z}) overlaps ${c.label}`);
        }
      }
    }
    expect(issues).toEqual([]);
  });

  it('every outdoor NPC and wanderer has a clear walk-up approach from at least one open cardinal direction (not boxed in)', () => {
    const trapped: string[] = [];
    const actors: { label: string; x: number; z: number }[] = [
      ...NPCS.filter((n) => n.locationType === 'street').map((n) => ({ label: `npc:${n.id}`, x: n.x, z: n.z })),
      ...EXTRA_WANDERERS.map((w) => ({ label: `wanderer:${w.id}`, x: w.pos.x, z: w.pos.z })),
      ...SECRET_WORLD_ENTITIES.map((se) => ({ label: `secret:${se.id}`, x: se.pos.x, z: se.pos.z })),
      ...MYHAT_SPAWN_SPOTS.map((ms) => ({ label: `myhat_spot:${ms.id}`, x: ms.x, z: ms.z }))
    ];
    const approachDirs: [number, number][] = [
      [0, 2.2],
      [0, -2.2],
      [2.2, 0],
      [-2.2, 0]
    ];
    for (const a of actors) {
      const openSides = approachDirs.filter(([dx, dz]) => {
        const tx = a.x + dx;
        const tz = a.z + dz;
        return !colliders.some((c) => pointHitsBox(tx, tz, c, 0.35));
      });
      if (openSides.length < 2) {
        trapped.push(`${a.label} at (${a.x}, ${a.z}) only has ${openSides.length} open approach side(s)`);
      }
    }
    expect(trapped).toEqual([]);
  });

  it('has ZERO footprint overlaps between any two enterable buildings, parlours, neighbourhood houses, shops, or landmarks', () => {
    const overlaps: string[] = [];
    for (let i = 0; i < colliders.length; i++) {
      for (let j = i + 1; j < colliders.length; j++) {
        const a = colliders[i];
        const b = colliders[j];
        if (a.minX < b.maxX && a.maxX > b.minX && a.minZ < b.maxZ && a.maxZ > b.minZ) {
          overlaps.push(`${a.label} overlaps ${b.label}`);
        }
      }
    }
    expect(overlaps).toEqual([]);
  });

  it('no outdoor NPC, wanderer, secret entity, or Myhat spot is tucked directly behind the camera-blocking south-east face of a tall building', () => {
    // Default isometric camera looks from (+X, +Y, +Z) toward (-X, 0, -Z).
    // An actor standing tightly (< 4.5m) on the north-west shadow behind a tall building (>= 8m) can be obscured!
    const occluded: string[] = [];
    const actors: { label: string; x: number; z: number }[] = [
      ...NPCS.filter((n) => n.locationType === 'street').map((n) => ({ label: `npc:${n.id}`, x: n.x, z: n.z })),
      ...EXTRA_WANDERERS.map((w) => ({ label: `wanderer:${w.id}`, x: w.pos.x, z: w.pos.z })),
      ...SECRET_WORLD_ENTITIES.map((se) => ({ label: `secret:${se.id}`, x: se.pos.x, z: se.pos.z })),
      ...MYHAT_SPAWN_SPOTS.map((ms) => ({ label: `myhat_spot:${ms.id}`, x: ms.x, z: ms.z }))
    ];
    for (const a of actors) {
      for (const c of colliders) {
        if (c.height < 8) continue;
        // Sample 3 points along the SE camera ray from the actor toward (+1, +1)
        const blockedSteps = [2.2, 4.0, 5.8].filter((d) =>
          pointHitsBox(a.x + d * 0.707, a.z + d * 0.707, c, 0)
        );
        if (blockedSteps.length >= 2) {
          occluded.push(`${a.label} (${a.x}, ${a.z}) hidden behind SE building ${c.label} (h=${c.height}m)`);
        }
      }
    }
    expect(occluded).toEqual([]);
  });
});
