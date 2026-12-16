// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import {builds,historicalSave} from './historicalSaves';
import { GameStore, createInitialSaveState, normalizeSaveState } from '../src/engine/gameState';
import { HOUSE_PAINTING_ASSIGNMENTS } from '../src/scene/InteriorScene';
import { BOOKSTORES, PRODUCE_SHOPS } from '../src/data/shopsAndEvents';
import { EXTRA_BOOKSTORES } from '../src/data/bookstoreExpanded';

describe('Savegame Cross-Version Ultra-Compatibility & Unique Museum Wall Paintings', () => {
  beforeEach(() => {
    const storeMap = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => storeMap.get(k) ?? null,
        setItem: (k: string, v: string) => {
          storeMap.set(k, String(v));
        },
        removeItem: (k: string) => {
          storeMap.delete(k);
        },
        clear: () => {
          storeMap.clear();
        },
        get length() {
          return storeMap.size;
        },
        key: (i: number) => Array.from(storeMap.keys())[i] ?? null
      }
    });
  });

  it('retains the original historical release samples',()=>{
    expect(builds).toEqual(expect.arrayContaining([121,122,125,217,239]));
  });

  it.each(builds)('retains build %i progress through storage and a named slot', build => {
    const raw = historicalSave(build);
    const original = JSON.parse(raw);
    const key = 'toronno_trumping_save_v1';
    localStorage.setItem(key, raw);
    const game = new GameStore(new GameStore().loadFromStorage()!);
    const {schemaBuild, lastSavedAtBuild, saveSchemaVersion, ...progress} = original;
    if (build >= 122) expect(lastSavedAtBuild).toBe(build);
    expect(game.state).toMatchObject(progress);
    game.saveToSlot('slot_1', 'Historical save');
    expect(localStorage.getItem(key + '_backup')).toBe(raw);
    const next = new GameStore();
    expect(next.loadFromStorage()).toMatchObject(progress);
    expect(next.loadFromSlot('slot_1')).toBe(true);
    expect(next.state).toMatchObject(progress);
  });

  it('round-trips the pre-animation build through primary storage and keeps a rollback copy', () => {
    const old = {
      version: 1, schemaBuild: 125, lastSavedAtBuild: 125, createdAtBuild: 121,
      phase: 'exploring_night', playerX: -36, playerZ: 38, chickenCount: 17,
      collectedCardIds: ['major_21','major_20'], dollars: 156, totalStepsInBlood: 708,
      startedSecretQuestIds: ['secret_modest_mouse']
    };
    const key = 'toronno_trumping_save_v1';
    localStorage.setItem(key, JSON.stringify(old));
    const store = new GameStore();
    const loaded = store.loadFromStorage()!;
    new GameStore(loaded).saveToStorage();
    const {schemaBuild, lastSavedAtBuild, ...progress} = old;
    expect(store.loadFromStorage()).toMatchObject(progress);
    expect(localStorage.getItem(key+'_backup')).toBe(JSON.stringify(old));
  });

  it('migrates ancient versionless legacy saves lacking modern fields cleanly without losing progress', () => {
    const ancientLegacy = {
      phase: 'exploring_night',
      playerX: -20,
      playerZ: 18,
      collectedCardIds: ['major_21', 'major_20', 'nonexistent_old_card_id'],
      chickenCount: 7,
      totalStepsInBlood: 145
    };
    const normalized = normalizeSaveState(ancientLegacy);
    expect(normalized).not.toBeNull();
    expect(normalized!.version).toBe(1);
    expect(normalized!.phase).toBe('exploring_night');
    expect(normalized!.collectedCardIds).toEqual(['major_21', 'major_20']);
    expect(normalized!.chickenCount).toBe(7);
    expect(normalized!.totalStepsInBlood).toBe(145);
    expect(typeof normalized!.dollars).toBe('number');
    expect(normalized!.dillonStoreRented).toBe(false);
    expect(Array.isArray(normalized!.musingLog)).toBe(true);
    expect(Array.isArray(normalized!.startedSecretQuestIds)).toBe(true);
  });

  it('preserves unknown future fields and future settings keys when loading saves from newer builds', () => {
    const base = createInitialSaveState();
    const futureSave = {
      ...base,
      version: 9,
      schemaBuild: 250,
      futureAlchemyRank: 'Ipsissimus',
      settings: {
        ...base.settings,
        futureNeonBloom: true
      }
    };
    const normalized = normalizeSaveState(futureSave) as unknown as Record<string, unknown>;
    expect(normalized).not.toBeNull();
    expect(normalized.futureAlchemyRank).toBe('Ipsissimus');
    expect((normalized.settings as Record<string, unknown>).futureNeonBloom).toBe(true);
    expect(normalized.schemaBuild).toBe(250);
  });

  it('heals removed/renamed buildingIds, NaN/out-of-bounds coordinates, wrapped exports, and epilogue flags', () => {
    const wrapped = {
      state: {
        version: 1,
        phase: 'modern_toronto',
        playerX: Number.NaN,
        playerZ: 99999,
        currentBuildingId: 'deleted_legacy_tavern_99',
        activeSecretQuestId: 'secret_modest_mouse',
        startedSecretQuestIds: [],
        spottedCats: [{ catId: 'cat_1', name: 'Bastet' }]
      }
    };
    const normalized = normalizeSaveState(wrapped);
    expect(normalized).not.toBeNull();
    expect(normalized!.currentBuildingId).toBeNull();
    expect(Number.isFinite(normalized!.playerX)).toBe(true);
    expect(normalized!.playerZ).toBeLessThanOrEqual(135);
    expect(normalized!.dillonStoreRented).toBe(true);
    expect(normalized!.startedSecretQuestIds).toContain('secret_modest_mouse');
    expect(normalized!.spottedCats![0].locationLabel).toBe('Toronno Streets');
    expect(normalized!.spottedCats![0].spottedAt).toBe('3:33 AM');
  });

  it('automatically recovers from rolling backup key when primary localStorage save is corrupted', () => {
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.dollars = 188;
    store.state.chickenCount = 9;
    store.saveToStorage();
    // Second save rotates the first known-good payload into toronno_trumping_save_v1_backup
    store.state.dollars = 210;
    store.saveToStorage();

    // Corrupt primary key
    localStorage.setItem('toronno_trumping_save_v1', '{truncated-corrupt-json!!!');

    const recovered = store.loadFromStorage();
    expect(recovered).not.toBeNull();
    expect(recovered!.dollars).toBe(188);
    expect(recovered!.chickenCount).toBe(9);
  });

  it('assigns all 48 unique stylized museum wall paintings with zero duplicates and zero wall pictures in shops', () => {
    const rootDir = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));
    const paintDir = path.join(rootDir, 'public', 'textures', 'paintings');

    const allAssigned = Object.values(HOUSE_PAINTING_ASSIGNMENTS).flat();
    expect(allAssigned.length).toBe(48);
    expect(new Set(allAssigned).size).toBe(48);

    // Ensure ZERO bookstores or produce shops have wall painting assignments (they have wall-to-wall shelves!)
    for (const storeId of [...BOOKSTORES, ...EXTRA_BOOKSTORES, ...PRODUCE_SHOPS].map((s) => s.id)) {
      expect(HOUSE_PAINTING_ASSIGNMENTS[storeId]).toBeUndefined();
    }

    // Verify every single painting_01.jpg .. painting_48.jpg exists and has valid JPEG magic
    for (let i = 1; i <= 48; i++) {
      const num = String(i).padStart(2, '0');
      const fullPath = path.join(paintDir, `painting_${num}.jpg`);
      expect(fs.existsSync(fullPath), `Missing painting_${num}.jpg`).toBe(true);
      const buf = fs.readFileSync(fullPath);
      expect(buf.byteLength).toBeGreaterThan(4000);
      expect(buf[0]).toBe(0xff);
      expect(buf[1]).toBe(0xd8);
    }
  });
});
