import { describe, expect, it } from 'vitest';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import {
  DOWNTOWN_GOTHIC_BUILDINGS,
  DOWNTOWN_GOTHIC_MODEL_CATALOG,
  type DowntownGothicModelSlot
} from '../src/data/downtownGothicBuildings';
import {
  BUILDINGS,
  PLAYER_START_POS,
  SPECIAL_BUILDINGS,
  TREE_OF_LIFE_POS,
  getBuildingDoorPosition,
  isPointOnStreet
} from '../src/data/worldMap';
import { PARLOUR_BUILDINGS } from '../src/data/crowleySalonNpcs';
import { NEIGHBOURHOOD_HOUSES } from '../src/data/extraEnterableBuildings';
import { SLOP_TORONTO_LANDMARKS, TORONTO_TRANSIT_CORRIDORS } from '../src/data/slopTorontoSkyline';
import { BOOKSTORES, PRODUCE_SHOPS, THELEMA_GATHERING_SPOTS } from '../src/data/shopsAndEvents';
import { EXTRA_BOOKSTORES } from '../src/data/bookstoreExpanded';
import { NPCS } from '../src/data/npcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { THELEMA_MEETUP_BUILDINGS } from '../src/data/thelemaQuarrelLines';
import { IMMACULATE_LADY_BENCH_POS } from '../src/data/immaculateLady';
import { ALLEY_MARGINALIA, PAYPHONE_SPOTS } from '../src/data/toronnoFeatures';
import { SECRET_WORLD_ENTITIES } from '../src/data/secretQuests';
import { COLLECTIBLES } from '../src/data/collectibles';

interface ParsedGlbInfo {
  byteLength: number;
  triangles: number;
  minY: number;
  imageCount: number;
  materials: Array<{
    name?: string;
    alphaMode?: string;
    doubleSided?: boolean;
    emissiveFactor?: number[];
    pbrMetallicRoughness?: {
      baseColorFactor?: number[];
    };
  }>;
}

function parseGlb(filePath: string): ParsedGlbInfo {
  const buf: Uint8Array = fs.readFileSync(filePath);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const magic = String.fromCharCode(buf[0], buf[1], buf[2], buf[3]);
  expect(magic).toBe('glTF');
  expect(view.getUint32(4, true)).toBe(2);
  expect(view.getUint32(8, true)).toBe(buf.byteLength);

  const jsonLen = view.getUint32(12, true);
  const jsonText = new TextDecoder('utf-8').decode(buf.subarray(20, 20 + jsonLen));
  const gltf = JSON.parse(jsonText) as {
    meshes: Array<{ primitives: Array<{ indices?: number; attributes: { POSITION: number } }> }>;
    accessors: Array<{ count: number; min?: number[]; max?: number[] }>;
    materials: ParsedGlbInfo['materials'];
    images?: unknown[];
  };

  let triangles = 0;
  const posAccessors = new Set<number>();
  for (const mesh of gltf.meshes) {
    for (const prim of mesh.primitives) {
      const idx = prim.indices ?? prim.attributes.POSITION;
      triangles += Math.floor(gltf.accessors[idx].count / 3);
      posAccessors.add(prim.attributes.POSITION);
    }
  }
  const minY = Math.min(...Array.from(posAccessors).map((i) => gltf.accessors[i].min?.[1] ?? Infinity));
  return {
    byteLength: buf.byteLength,
    triangles,
    minY,
    imageCount: gltf.images?.length ?? 0,
    materials: gltf.materials ?? []
  };
}

const MODELS_DIR = path.resolve('public/models');

const TORONTO_PARK_ZONES = [
  { name: 'Trinity Bellwoods Park', x: -96, z: 22, rx: 14, rz: 15 },
  { name: 'Allan Gardens', x: 82, z: -24, rx: 14, rz: 13 },
  { name: 'Moss Park', x: 90, z: 26, rx: 11, rz: 10 },
  { name: 'Riverdale Park East', x: 158, z: -12, rx: 14, rz: 18 },
  { name: 'Corktown Commons', x: 138, z: 58, rx: 12, rz: 11 },
  { name: 'Lower Don Valley Parklands', x: 125, z: -48, rx: 9, rz: 26 },
  { name: 'Rosedale Valley Ravine', x: 102, z: -168, rx: 22, rz: 16 },
  { name: 'High Park North Meadow', x: -246, z: -84, rx: 22, rz: 32 },
  { name: 'High Park South Meadow', x: -246, z: 26, rx: 20, rz: 26 },
  { name: 'Kew Gardens & Beaches Park', x: 324, z: 86, rx: 13, rz: 20 },
  { name: 'Humber Valley Parklands', x: -326, z: -48, rx: 10, rz: 36 }
];

describe('Downtown Toronto Gothic Building GLBs (building_extra_25..32)', () => {
  const expectedSlots: DowntownGothicModelSlot[] = [
    'building_extra_25',
    'building_extra_26',
    'building_extra_27',
    'building_extra_28',
    'building_extra_29',
    'building_extra_30',
    'building_extra_31',
    'building_extra_32'
  ];

  it('catalogs all 8 new gothic architectural models', () => {
    expect(DOWNTOWN_GOTHIC_MODEL_CATALOG.map((m) => m.slot)).toEqual(expectedSlots);
  });

  for (const slot of expectedSlots) {
    it(`${slot}.glb exists, is compact (<= 160 KB), low-poly (800-2200 tris), opaque, doubleSided, grounded at minY=0, and dark gothic`, () => {
      const filePath = path.join(MODELS_DIR, `${slot}.glb`);
      expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);

      const info = parseGlb(filePath);
      expect(info.byteLength).toBeLessThanOrEqual(160 * 1024);
      expect(info.byteLength).toBeLessThanOrEqual(180 * 1024);
      expect(info.triangles).toBeGreaterThanOrEqual(800);
      expect(info.triangles).toBeLessThanOrEqual(2200);
      expect(Math.abs(info.minY)).toBeLessThan(1e-4);
      expect(info.imageCount).toBeGreaterThanOrEqual(4);
      expect(info.materials.length).toBeGreaterThanOrEqual(4);

      for (const mat of info.materials) {
        const name = (mat.name ?? '').toLowerCase();
        expect(mat.alphaMode ?? 'OPAQUE', `${slot}:${name} must be OPAQUE`).toBe('OPAQUE');
        expect(mat.doubleSided, `${slot}:${name} must be doubleSided`).toBe(true);

        const isGlow =
          name.includes('window') ||
          name.includes('lamp') ||
          name.includes('lantern') ||
          name.includes('clock');
        const bcf = mat.pbrMetallicRoughness?.baseColorFactor ?? [1, 1, 1, 1];
        if (!isGlow) {
          expect(Math.max(bcf[0], bcf[1], bcf[2]), `${slot}:${name} wall diffuse too bright`).toBeLessThanOrEqual(0.42);
          const em = mat.emissiveFactor ?? [0, 0, 0];
          expect(Math.max(em[0], em[1], em[2]), `${slot}:${name} wall must not glow`).toBeLessThanOrEqual(0.01);
        }
      }
    });
  }
});

describe('Downtown Toronto Gothic Building Placements (DOWNTOWN_GOTHIC_BUILDINGS)', () => {
  it('provides exactly 28 curated placements using every one of building_extra_25..32', () => {
    expect(DOWNTOWN_GOTHIC_BUILDINGS).toHaveLength(28);

    const usedSlots = new Set(DOWNTOWN_GOTHIC_BUILDINGS.map((b) => b.slot));
    expect(usedSlots.size).toBe(8);
    for (const meta of DOWNTOWN_GOTHIC_MODEL_CATALOG) {
      expect(usedSlots.has(meta.slot)).toBe(true);
    }

    for (const b of DOWNTOWN_GOTHIC_BUILDINGS) {
      expect(Number.isFinite(b.x)).toBe(true);
      expect(Number.isFinite(b.z)).toBe(true);
      expect(b.targetHeight).toBeGreaterThanOrEqual(11);
      expect(b.maxExtent).toBeGreaterThanOrEqual(7.5);
      expect(b.districtNote.trim().length).toBeGreaterThan(10);
    }
  });

  it('has ZERO overlaps with streets, transit lines, parks, enterable buildings, landmarks, NPCs, props, or sibling placements', () => {
    const allEnterable = [
      ...BUILDINGS,
      ...SPECIAL_BUILDINGS,
      ...PARLOUR_BUILDINGS,
      ...NEIGHBOURHOOD_HOUSES
    ];
    const buildingColliders = [
      ...allEnterable.map((b) => ({
        label: b.id,
        minX: b.x - b.width / 2 - 0.5,
        maxX: b.x + b.width / 2 + 0.5,
        minZ: b.z - b.depth / 2 - 0.5,
        maxZ: b.z + b.depth / 2 + 0.5
      })),
      ...SLOP_TORONTO_LANDMARKS.map((lm) => ({
        label: lm.id,
        minX: lm.x - lm.width / 2 - 0.5,
        maxX: lm.x + lm.width / 2 + 0.5,
        minZ: lm.z - lm.depth / 2 - 0.5,
        maxZ: lm.z + lm.depth / 2 + 0.5
      })),
      // Iconic procedural landmarks in ToronnoWorld.ts (Flatiron, SkyDome, Ontario Legislature)
      { label: 'flatiron', minX: 41.5, maxX: 50.5, minZ: 58, maxZ: 66 },
      { label: 'skydome', minX: -67, maxX: -49, minZ: 78, maxZ: 94 },
      { label: 'legislature', minX: -28.5, maxX: -11.5, minZ: -56.5, maxZ: -47.5 }
    ];

    const doorPortals = allEnterable.map((b) => ({ id: b.id, ...getBuildingDoorPosition(b) }));
    const allBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
    const streetNpcs = NPCS.filter((n) => n.locationType === 'street');
    const streetCollectibles = COLLECTIBLES.flatMap((c) => c.spawnLocations.filter((s) => !s.buildingId));

    const violations: string[] = [];

    for (let i = 0; i < DOWNTOWN_GOTHIC_BUILDINGS.length; i++) {
      const p = DOWNTOWN_GOTHIC_BUILDINGS[i];
      const half = Math.min(4.8, p.maxExtent * 0.42);
      const streetPad = half + 0.35;

      // 1. Streets & Queen's Park oval
      for (const sx of [p.x - streetPad, p.x, p.x + streetPad]) {
        for (const sz of [p.z - streetPad, p.z, p.z + streetPad]) {
          if (isPointOnStreet(sx, sz)) {
            violations.push(`#${i} (${p.x},${p.z}) overlaps street at (${sx.toFixed(1)},${sz.toFixed(1)})`);
          }
        }
      }

      // 2. Transit corridors (Gardiner, Union GO Rail, Lake Aleister seawall)
      if (Math.abs(p.z - TORONTO_TRANSIT_CORRIDORS.gardinerZ) < half + 2.9) {
        violations.push(`#${i} (${p.x},${p.z}) overlaps Gardiner Viaduct`);
      }
      if (Math.abs(p.z - TORONTO_TRANSIT_CORRIDORS.unionRailZ) < half + 2.8) {
        violations.push(`#${i} (${p.x},${p.z}) overlaps Union Rail Corridor`);
      }
      if (p.z + half > 126.5) {
        violations.push(`#${i} (${p.x},${p.z}) overlaps Lake Aleister boardwalk`);
      }

      // 3. Special plazas & spawn clearances
      if (Math.hypot(p.x - PLAYER_START_POS.x, p.z - PLAYER_START_POS.z) < 14) {
        violations.push(`#${i} overlaps PLAYER_START_POS`);
      }
      if (Math.hypot(p.x - TREE_OF_LIFE_POS.x, p.z - TREE_OF_LIFE_POS.z) < 23) {
        violations.push(`#${i} overlaps TREE_OF_LIFE_POS`);
      }
      if (p.x > -47 && p.x < -26 && p.z > -56 && p.z < -30) {
        violations.push(`#${i} overlaps UofT Philosopher's Walk greenway`);
      }
      if (Math.hypot(p.x - 16, p.z - 12) < 16) {
        violations.push(`#${i} overlaps Nathan Phillips Square`);
      }
      if (Math.hypot(p.x - IMMACULATE_LADY_BENCH_POS.x, p.z - IMMACULATE_LADY_BENCH_POS.z) < 10.5) {
        violations.push(`#${i} overlaps Immaculate Lady bench`);
      }

      // 4. Toronto parks
      for (const pk of TORONTO_PARK_ZONES) {
        const nx = (p.x - pk.x) / (pk.rx + 0.8);
        const nz = (p.z - pk.z) / (pk.rz + 0.8);
        if (nx * nx + nz * nz <= 1) {
          violations.push(`#${i} (${p.x},${p.z}) overlaps park ${pk.name}`);
        }
      }

      // 5. Existing enterable buildings & skyline landmarks
      const alleyGap = 0.65;
      for (const c of buildingColliders) {
        if (
          p.x + half + alleyGap > c.minX &&
          p.x - half - alleyGap < c.maxX &&
          p.z + half + alleyGap > c.minZ &&
          p.z - half - alleyGap < c.maxZ
        ) {
          violations.push(`#${i} (${p.x},${p.z}) overlaps building/landmark ${c.label}`);
        }
      }

      // 6. Door portals
      for (const dp of doorPortals) {
        if (Math.hypot(p.x - dp.x, p.z - dp.z) < 8) {
          violations.push(`#${i} (${p.x},${p.z}) blocks door portal of ${dp.id}`);
        }
      }

      // 7. Bookstores, produce shops, Thelema venues & street actors
      for (const bs of allBookstores) {
        if (Math.hypot(p.x - bs.x, p.z - bs.z) < 10.5) {
          violations.push(`#${i} overlaps bookstore ${bs.id}`);
        }
      }
      for (const ps of PRODUCE_SHOPS) {
        if (Math.hypot(p.x - ps.x, p.z - ps.z) < 10.5) {
          violations.push(`#${i} overlaps produce shop ${ps.id}`);
        }
      }
      for (const tb of THELEMA_MEETUP_BUILDINGS) {
        if (Math.hypot(p.x - tb.x, p.z - tb.z) < 11.5) {
          violations.push(`#${i} overlaps Thelema building ${tb.id}`);
        }
      }
      for (const sp of THELEMA_GATHERING_SPOTS) {
        if (Math.hypot(p.x - sp.x, p.z - sp.z) < 9) {
          violations.push(`#${i} overlaps Thelema spot ${sp.name}`);
        }
      }
      for (const npc of streetNpcs) {
        if (Math.hypot(p.x - npc.x, p.z - npc.z) < 8) {
          violations.push(`#${i} overlaps street NPC ${npc.id}`);
        }
      }
      for (const w of EXTRA_WANDERERS) {
        if (Math.hypot(p.x - w.pos.x, p.z - w.pos.z) < 8) {
          violations.push(`#${i} overlaps wanderer ${w.id}`);
        }
      }
      for (const se of SECRET_WORLD_ENTITIES) {
        if (Math.hypot(p.x - se.pos.x, p.z - se.pos.z) < 8) {
          violations.push(`#${i} overlaps secret entity ${se.id}`);
        }
      }
      for (const col of streetCollectibles) {
        if (Math.hypot(p.x - col.x, p.z - col.z) < 7) {
          violations.push(`#${i} overlaps street collectible at (${col.x},${col.z})`);
        }
      }
      for (const pp of PAYPHONE_SPOTS) {
        if (Math.hypot(p.x - pp.x, p.z - pp.z) < 7) {
          violations.push(`#${i} overlaps payphone ${pp.id}`);
        }
      }
      for (const am of ALLEY_MARGINALIA) {
        if (Math.hypot(p.x - am.x, p.z - am.z) < 7) {
          violations.push(`#${i} overlaps alley marginalia ${am.id}`);
        }
      }

      // 8. Pairwise overlap with other downtown gothic hero placements
      for (let j = i + 1; j < DOWNTOWN_GOTHIC_BUILDINGS.length; j++) {
        const q = DOWNTOWN_GOTHIC_BUILDINGS[j];
        const qHalf = Math.min(4.8, q.maxExtent * 0.42);
        if (Math.abs(p.x - q.x) < half + qHalf + 1.0 && Math.abs(p.z - q.z) < half + qHalf + 1.0) {
          violations.push(`#${i} (${p.x},${p.z}) overlaps sibling #${j} (${q.x},${q.z})`);
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
