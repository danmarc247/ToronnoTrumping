import { describe, expect, it } from 'vitest';
import { ALLEY_MARGINALIA, PAYPHONE_SPOTS } from '../src/data/toronnoFeatures';
import {
  DOWNTOWN_PLACE_MICRO_DETAILS,
  getDowntownDetailsForPlace
} from '../src/data/downtownToronnoDetails';
import { BUILDINGS, SPECIAL_BUILDINGS, ORDO, WORLD_BOUNDS } from '../src/data/worldMap';
import { PARLOUR_BUILDINGS } from '../src/data/crowleySalonNpcs';
import { NEIGHBOURHOOD_HOUSES } from '../src/data/extraEnterableBuildings';
import { BOOKSTORES, PRODUCE_SHOPS } from '../src/data/shopsAndEvents';

function collectStrings(value: unknown, out: string[]): void {
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
    return;
  }
  if (value && typeof value === 'object') {
    for (const v of Object.values(value)) collectStrings(v, out);
  }
}

describe('Downtown Toronno Alley Chalk Expansion & Place Micro-Details', () => {
  it('expands ALLEY_MARGINALIA to 44+ unique entries including am_23 through am_44', () => {
    expect(ALLEY_MARGINALIA.length).toBeGreaterThanOrEqual(44);
    const ids = new Set(ALLEY_MARGINALIA.map((m) => m.id));
    expect(ids.size).toBe(ALLEY_MARGINALIA.length);

    for (let n = 23; n <= 44; n++) {
      const prefix = `am_${n}_`;
      const found = ALLEY_MARGINALIA.find((m) => m.id.startsWith(prefix));
      expect(found, `Missing chalk entry starting with ${prefix}`).toBeDefined();
      expect(found!.title.trim().length).toBeGreaterThan(4);
      expect(found!.locationLabel.trim().length).toBeGreaterThan(4);
      expect(found!.glyph.trim().length).toBeGreaterThan(0);
      expect(found!.chalkText.trim().length).toBeGreaterThan(30);
      expect(found!.dillonReaction.trim().length).toBeGreaterThan(20);
    }
  });

  it('places all new alley chalks inside world bounds, outside all building footprints, and >= 12m apart from existing and other new chalks', () => {
    const existingChalks = ALLEY_MARGINALIA.slice(0, 22);
    const newChalks = ALLEY_MARGINALIA.slice(22);
    expect(newChalks.length).toBeGreaterThanOrEqual(22);

    const allBuildings = [
      ...BUILDINGS,
      ...SPECIAL_BUILDINGS,
      ...PARLOUR_BUILDINGS,
      ...NEIGHBOURHOOD_HOUSES
    ];

    for (const chalk of newChalks) {
      expect(chalk.x).toBeGreaterThanOrEqual(WORLD_BOUNDS.minX + 10);
      expect(chalk.x).toBeLessThanOrEqual(WORLD_BOUNDS.maxX - 10);
      expect(chalk.z).toBeGreaterThanOrEqual(WORLD_BOUNDS.minZ + 10);
      expect(chalk.z).toBeLessThan(WORLD_BOUNDS.lakeStartZ - 8);

      for (const b of allBuildings) {
        const halfW = b.width / 2 + 1.5;
        const halfD = b.depth / 2 + 1.5;
        const overlaps =
          Math.abs(chalk.x - b.x) < halfW && Math.abs(chalk.z - b.z) < halfD;
        expect(
          overlaps,
          `Chalk ${chalk.id} (${chalk.x}, ${chalk.z}) overlaps building ${b.id} (${b.x}, ${b.z})`
        ).toBe(false);
      }

      for (const bs of BOOKSTORES) {
        const dist = Math.hypot(chalk.x - bs.x, chalk.z - bs.z);
        expect(
          dist,
          `Chalk ${chalk.id} too close to bookstore ${bs.id} (dist=${dist.toFixed(2)})`
        ).toBeGreaterThanOrEqual(6);
      }

      for (const ps of PRODUCE_SHOPS) {
        const dist = Math.hypot(chalk.x - ps.x, chalk.z - ps.z);
        expect(
          dist,
          `Chalk ${chalk.id} too close to produce shop ${ps.id} (dist=${dist.toFixed(2)})`
        ).toBeGreaterThanOrEqual(6);
      }

      for (const pp of PAYPHONE_SPOTS) {
        const dist = Math.hypot(chalk.x - pp.x, chalk.z - pp.z);
        expect(
          dist,
          `Chalk ${chalk.id} too close to payphone ${pp.id} (dist=${dist.toFixed(2)})`
        ).toBeGreaterThanOrEqual(5);
      }

      for (const prev of existingChalks) {
        const dist = Math.hypot(chalk.x - prev.x, chalk.z - prev.z);
        expect(
          dist,
          `New chalk ${chalk.id} is only ${dist.toFixed(2)}m from existing chalk ${prev.id}`
        ).toBeGreaterThanOrEqual(12);
      }
    }

    for (let i = 0; i < newChalks.length; i++) {
      for (let j = i + 1; j < newChalks.length; j++) {
        const a = newChalks[i];
        const b = newChalks[j];
        const dist = Math.hypot(a.x - b.x, a.z - b.z);
        expect(
          dist,
          `New chalks ${a.id} and ${b.id} are only ${dist.toFixed(2)}m apart`
        ).toBeGreaterThanOrEqual(12);
      }
    }
  });

  it('provides 2-3 clickable downtown micro-details for all 14 core buildings, 3 special buildings with street details, 8 parlours, 8 bookstores, and 5 produce shops', () => {
    const requiredIds = [
      ...BUILDINGS.map((b) => b.id),
      ...SPECIAL_BUILDINGS.filter(b => ![ORDO.id,'guitar_kennel','coalbucket_cave'].includes(b.id)).map(b => b.id),
      ...PARLOUR_BUILDINGS.map((b) => b.id),
      ...BOOKSTORES.map((b) => b.id),
      ...PRODUCE_SHOPS.map((p) => p.id)
    ];

    // The secret gallery has only portrait interactions. No public clues.
    expect(getDowntownDetailsForPlace(ORDO.id)).toEqual([]);
    expect(requiredIds.length).toBe(38);
    const detailIds = new Set<string>();

    for (const placeId of requiredIds) {
      const list = getDowntownDetailsForPlace(placeId);
      expect(
        list.length,
        `Place ${placeId} should have 2 or 3 micro-details`
      ).toBeGreaterThanOrEqual(2);
      expect(list.length).toBeLessThanOrEqual(3);
      expect(DOWNTOWN_PLACE_MICRO_DETAILS[placeId]).toBe(list);

      for (const item of list) {
        expect(detailIds.has(item.id), `Duplicate micro-detail id ${item.id}`).toBe(false);
        detailIds.add(item.id);
        expect(item.buttonLabel.trim().length).toBeGreaterThan(8);
        expect(item.observation.trim().length).toBeGreaterThan(35);
        expect(item.dillonComment.trim().length).toBeGreaterThan(20);
        expect(item.torontoInspiration.trim().length).toBeGreaterThan(15);
      }
    }

    expect(getDowntownDetailsForPlace('nonexistent_place_id')).toEqual([]);
  });

  it('contains zero literal "Toronto" and zero em-dashes, en-dashes, semicolons, or middle dots across ALLEY_MARGINALIA and DOWNTOWN_PLACE_MICRO_DETAILS', () => {
    const allStrings: string[] = [];
    collectStrings(ALLEY_MARGINALIA, allStrings);
    collectStrings(DOWNTOWN_PLACE_MICRO_DETAILS, allStrings);

    const literalTorontoHits = allStrings.filter((s) => /Toronto/i.test(s));
    expect(literalTorontoHits).toEqual([]);

    const bannedPunctuationHits = allStrings.filter((s) => /[—–;·]/.test(s));
    expect(bannedPunctuationHits).toEqual([]);
  });
});
