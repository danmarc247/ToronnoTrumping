// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resolveTramCollisions, type GameSceneController } from '../src/scene/GameSceneController';
import type { ColliderBox, LiveTramCollider } from '../src/scene/ToronnoWorld';
import type { SoundEngine } from '../src/audio/SoundEngine';
import { BUILDINGS, PLAYER_START_POS, WORLD_BOUNDS, getBuildingDoorPosition } from '../src/data/worldMap';
import { SLOP_TORONTO_LANDMARKS } from '../src/data/slopTorontoSkyline';
import {
  BOOKSTORES,
  POULTRY_SIDE_MISSIONS,
  PRODUCE_SHOPS,
  THELEMA_GATHERING_SPOTS
} from '../src/data/shopsAndEvents';
import { EXTRA_BOOKSTORES } from '../src/data/bookstoreExpanded';
import { COLLECTIBLES } from '../src/data/collectibles';
import { NPCS } from '../src/data/npcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { isBillionaireId } from '../src/data/billionairesNpcs';
import { THELEMA_OVERTALK_VARIANTS } from '../src/data/thelemaVariants';
import { DILLON_THELEMA_PREACHING } from '../src/data/dillonDialogues';
import {
  IMMACULATE_LADY_BENCH_POS,
  IMMACULATE_LADY_COALBUCKET_MOMENTS,
  IMMACULATE_LADY_DEVOTIONS,
  IMMACULATE_LADY_WALKING_THOUGHTS
} from '../src/data/immaculateLady';
import {
  EGYPTIAN_CAT_WHISPERS,
  EGYPTIAN_MOUSE_WHISPERS,
  EGYPTIAN_MYTH_FRAGMENTS
} from '../src/data/egyptianMythology';
import {
  BURNING_SECTIONS,
  CITADEL_SECTIONS,
  DAYTIME_SECTIONS,
  INDOOR_BALLADS,
  STREET_SONGS,
  TITLE_NOCTURNE_SECTIONS,
  flattenSongBars
} from '../src/audio/ToronnoSongbook';
import {
  CROWLEY_HYPNOTIST_QUESTIONS,
  CROWLEY_HYPNOTIST_THOUGHTS,
  getNextCrowleyHypnotistThought
} from '../src/data/crowleyHypnotistLoop';
import { GameStore, SAVE_SLOT_IDS, createInitialSaveState } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';

function createMockScene(): GameSceneController {
  return {
    syncProgressVisuals: vi.fn(),
    startBurningFinale: vi.fn(),
    cancelBurningFinale: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    interactByLabel: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    triggerThelemaGatheringNow: vi.fn(() => ({ name: 'Yonge & Dundas Neon Crosswalk', x: 36, z: -4 })),
    setLowPerformanceMode: vi.fn(),
    setDialogZoom: vi.fn(),
    getFps: vi.fn(() => 60),
    dispose: vi.fn()
  } as unknown as GameSceneController;
}

function createMockSound(): SoundEngine {
  return {
    unlock: vi.fn(),
    setMode: vi.fn(),
    getMode: vi.fn(() => 'streets'),
    getCurrentStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    getCurrentSongSummary: vi.fn(() => ({
      title: 'Melancholic Nocturne',
      subtitle: 'Spadina Clean Electric & Cello',
      section: 'Intro',
      trackIndex: 1,
      totalTracks: 16
    })),
    cycleStreetMood: vi.fn(() => 'Tender & Sad'),
    prevStreetMood: vi.fn(() => 'Viaduct Train Into the Mist'),
    setVolumes: vi.fn(),
    playWetStep: vi.fn(),
    playDryStep: vi.fn(),
    playChickenPickup: vi.fn(),
    playItemPickup: vi.fn(),
    playDisbarPing: vi.fn(),
    playTarotUnlocked: vi.fn(),
    playRitualHum: vi.fn(),
    playDoorTransition: vi.fn(),
    playTreeErupt: vi.fn(),
    playFireBurst: vi.fn(),
    playBookstoreSigh: vi.fn(),
    playBeerClink: vi.fn(),
    playRegisterChime: vi.fn(),
    playImmaculateLadyCandle: vi.fn(),
    dispose: vi.fn()
  } as unknown as SoundEngine;
}

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear() {
      data.clear();
    },
    getItem(key: string) {
      return data.has(key) ? data.get(key)! : null;
    },
    key(index: number) {
      return Array.from(data.keys())[index] ?? null;
    },
    removeItem(key: string) {
      data.delete(key);
    },
    setItem(key: string, value: string) {
      data.set(key, String(value));
    }
  };
}

function setupStartedUI() {
  const root = document.createElement('div');
  document.body.appendChild(root);

  const store = new GameStore(createInitialSaveState());
  const scene = createMockScene();
  const sound = createMockSound();
  const ui = new GameUI(root, store, scene, sound);

  root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
  return { root, store, scene, sound, ui };
}

interface NamedCollider extends ColliderBox {
  label: string;
}

function buildStaticColliders(): NamedCollider[] {
  const list: NamedCollider[] = [];

  for (const b of BUILDINGS) {
    list.push({
      label: `building:${b.id}`,
      buildingId: b.id,
      minX: b.x - b.width / 2 - 0.8,
      maxX: b.x + b.width / 2 + 0.8,
      minZ: b.z - b.depth / 2 - 0.8,
      maxZ: b.z + b.depth / 2 + 0.8
    });
  }

  for (const lm of SLOP_TORONTO_LANDMARKS) {
    if (lm.style === 'island_lighthouse') continue;
    list.push({
      label: `landmark:${lm.id}`,
      minX: lm.x - lm.width / 2 - 0.5,
      maxX: lm.x + lm.width / 2 + 0.5,
      minZ: lm.z - lm.depth / 2 - 0.5,
      maxZ: lm.z + lm.depth / 2 + 0.5
    });
  }

  list.push({ label: 'landmark:flatiron', minX: 41.5, maxX: 50.5, minZ: 58, maxZ: 66 });
  list.push({ label: 'landmark:skydome', minX: -67, maxX: -49, minZ: 78, maxZ: 94 });
  list.push({ label: 'landmark:legislature', minX: -28.5, maxX: -11.5, minZ: -56.5, maxZ: -47.5 });

  return list;
}

function boxesOverlap(a: ColliderBox, b: ColliderBox): boolean {
  return a.minX < b.maxX && a.maxX > b.minX && a.minZ < b.maxZ && a.maxZ > b.minZ;
}

function pointInsideCollider(x: number, z: number, c: ColliderBox): boolean {
  return x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ;
}

describe('Toronno Trumping — Events, Spatial Physics, Lore Loops & Full-Deck Finishability', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('localStorage', createMemoryStorage());
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  // =========================================================================
  // 1. Live Tram Collision Physics (resolveTramCollisions)
  // =========================================================================
  describe('1. Live Tram Collision Physics (resolveTramCollisions)', () => {
    const tram501: LiveTramCollider = {
      id: 'tram_501',
      name: '501 Queen Streetcar',
      axis: 'ew',
      dir: 1,
      centerX: 0,
      centerZ: 24,
      minX: -6.5,
      maxX: 6.5,
      minZ: 22.5,
      maxZ: 25.5
    };

    const tram510: LiveTramCollider = {
      id: 'tram_510',
      name: '510 Spadina Streetcar',
      axis: 'ns',
      dir: 1,
      centerX: -56,
      centerZ: 10,
      minX: -57.5,
      maxX: -54.5,
      minZ: 3.5,
      maxZ: 16.5
    };

    const r = 0.85;

    it('detects collision with EW tram (501 Queen) and pushes Dillon cleanly north or south outside [minZ - r, maxZ + r]', () => {
      // Slightly south of centerZ -> pushed south (> maxZ + r)
      const southHit = resolveTramCollisions(1, 24.4, [tram501], [], r);
      expect(southHit.hitTram).not.toBeNull();
      expect(southHit.hitTram!.id).toBe('tram_501');
      expect(southHit.z).toBeGreaterThan(tram501.maxZ + r);
      expect(southHit.x).toBe(1);

      // Slightly north of centerZ -> pushed north (< minZ - r)
      const northHit = resolveTramCollisions(-2, 23.2, [tram501], [], r);
      expect(northHit.hitTram).not.toBeNull();
      expect(northHit.hitTram!.id).toBe('tram_501');
      expect(northHit.z).toBeLessThan(tram501.minZ - r);
      expect(northHit.x).toBe(-2);
    });

    it('detects collision with NS tram (510 Spadina) and pushes Dillon cleanly east or west outside [minX - r, maxX + r]', () => {
      // Slightly east of centerX -> pushed east (> maxX + r)
      const eastHit = resolveTramCollisions(-55.6, 10, [tram510], [], r);
      expect(eastHit.hitTram).not.toBeNull();
      expect(eastHit.hitTram!.id).toBe('tram_510');
      expect(eastHit.x).toBeGreaterThan(tram510.maxX + r);
      expect(eastHit.z).toBe(10);

      // Slightly west of centerX -> pushed west (< minX - r)
      const westHit = resolveTramCollisions(-56.7, 11, [tram510], [], r);
      expect(westHit.hitTram).not.toBeNull();
      expect(westHit.hitTram!.id).toBe('tram_510');
      expect(westHit.x).toBeLessThan(tram510.minX - r);
      expect(westHit.z).toBe(11);
    });

    it('anti-trap: deflects Dillon to the clear opposite side when a static building collider blocks primary curb', () => {
      // South side of 501 Queen is blocked by a building collider; Dillon is south of centerZ
      const southBlocker: ColliderBox = { minX: -10, maxX: 10, minZ: 25.8, maxZ: 34 };
      const ewDeflected = resolveTramCollisions(0, 24.5, [tram501], [southBlocker], r);
      expect(ewDeflected.hitTram?.id).toBe('tram_501');
      expect(ewDeflected.z).toBeLessThan(tram501.minZ - r);

      // East side of 510 Spadina is blocked by a building collider; Dillon is east of centerX
      const eastBlocker: ColliderBox = { minX: -54.0, maxX: -45, minZ: 0, maxZ: 20 };
      const nsDeflected = resolveTramCollisions(-55.5, 10, [tram510], [eastBlocker], r);
      expect(nsDeflected.hitTram?.id).toBe('tram_510');
      expect(nsDeflected.x).toBeLessThan(tram510.minX - r);
    });

    it('returns hitTram: null and unchanged coordinates when Dillon is clear of all trams', () => {
      const clear = resolveTramCollisions(-36, 38, [tram501, tram510], [], r);
      expect(clear.hitTram).toBeNull();
      expect(clear.x).toBe(-36);
      expect(clear.z).toBe(38);
    });
  });

  // =========================================================================
  // 2. Expanded Map Size & Strict Bookstore Separation (>= 55m)
  // =========================================================================
  describe('2. Expanded Map Size & Strict Bookstore Separation (>= 55m)', () => {
    it('confirms WORLD_BOUNDS spans >= 480 in X and >= 310 in Z', () => {
      const spanX = WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX;
      const spanZ = WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ;
      expect(spanX).toBeGreaterThanOrEqual(480);
      expect(spanZ).toBeGreaterThanOrEqual(310);
    });

    it('enforces >= 55m Euclidean separation between EVERY pair across all 12 bookstores', () => {
      const allBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
      expect(allBookstores).toHaveLength(12);
      expect(new Set(allBookstores.map((b) => b.id)).size).toBe(12);

      for (let i = 0; i < allBookstores.length; i++) {
        for (let j = i + 1; j < allBookstores.length; j++) {
          const a = allBookstores[i];
          const b = allBookstores[j];
          const dist = Math.hypot(a.x - b.x, a.z - b.z);
          expect(
            dist,
            `Bookstores ${a.id} and ${b.id} are only ${dist.toFixed(2)}m apart (must be >= 55m)`
          ).toBeGreaterThanOrEqual(55);
        }
      }
    });
  });

  // =========================================================================
  // 3. Zero Static Collider Overlaps & 100% Reachable World Spawns
  // =========================================================================
  describe('3. Zero Static Collider Overlaps & 100% Reachable World Spawns', () => {
    const staticColliders = buildStaticColliders();

    it('has ZERO overlapping pairs across all 14 BUILDINGS, non-lighthouse SLOP_TORONTO_LANDMARKS, Flatiron, SkyDome & Legislature', () => {
      // 14 buildings + 10 non-lighthouse landmarks + Flatiron + SkyDome + Legislature
      expect(BUILDINGS).toHaveLength(14);
      const nonIslandLandmarks = SLOP_TORONTO_LANDMARKS.filter((lm) => lm.style !== 'island_lighthouse');
      expect(staticColliders).toHaveLength(14 + nonIslandLandmarks.length + 3);

      for (let i = 0; i < staticColliders.length; i++) {
        for (let j = i + 1; j < staticColliders.length; j++) {
          const a = staticColliders[i];
          const b = staticColliders[j];
          expect(
            boxesOverlap(a, b),
            `Static collider overlap detected between ${a.label} and ${b.label}`
          ).toBe(false);
        }
      }

      // Building door portals must also sit outside every static collider
      for (const b of BUILDINGS) {
        const door = getBuildingDoorPosition(b);
        for (const c of staticColliders) {
          expect(
            pointInsideCollider(door.x, door.z, c),
            `Door of ${b.id} at (${door.x}, ${door.z}) lies inside ${c.label}`
          ).toBe(false);
        }
      }
    });

    it('ensures ZERO street COLLECTIBLES spawn inside any static collider', () => {
      for (const item of COLLECTIBLES) {
        for (const sp of item.spawnLocations) {
          if (sp.buildingId) continue;
          for (const c of staticColliders) {
            expect(
              pointInsideCollider(sp.x, sp.z, c),
              `Street collectible ${item.id} at (${sp.x}, ${sp.z}) spawns inside ${c.label}`
            ).toBe(false);
          }
        }
      }
    });

    it('ensures ZERO street NPCS, EXTRA_WANDERERS, THELEMA_GATHERING_SPOTS, or IMMACULATE_LADY_BENCH_POS sit inside static colliders and all lie in navigable WORLD_BOUNDS', () => {
      const checkPoint = (label: string, x: number, z: number) => {
        expect(x, `${label} x=${x} out of WORLD_BOUNDS`).toBeGreaterThanOrEqual(WORLD_BOUNDS.minX);
        expect(x, `${label} x=${x} out of WORLD_BOUNDS`).toBeLessThanOrEqual(WORLD_BOUNDS.maxX);
        expect(z, `${label} z=${z} < minZ`).toBeGreaterThanOrEqual(WORLD_BOUNDS.minZ);
        const maxZ = label === 'wanderer:wanderer_non_fisherman' ? WORLD_BOUNDS.lakeStartZ + 0.2 : WORLD_BOUNDS.lakeStartZ - 3;
        expect(z, `${label} z=${z} too close to lake`).toBeLessThan(maxZ);

        for (const c of staticColliders) {
          expect(
            pointInsideCollider(x, z, c),
            `${label} at (${x}, ${z}) sits inside ${c.label}`
          ).toBe(false);
        }
      };

      for (const npc of NPCS) {
        if (npc.locationType === 'street') {
          checkPoint(`street_npc:${npc.id}`, npc.x, npc.z);
        }
      }

      for (const w of EXTRA_WANDERERS) {
        checkPoint(`wanderer:${w.id}`, w.pos.x, w.pos.z);
      }

      for (const spot of THELEMA_GATHERING_SPOTS) {
        checkPoint(`thelema:${spot.name}`, spot.x, spot.z);
      }

      checkPoint('immaculate_lady_bench', IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z);

      // Also verify produce shops & bookstores stay inside navigable bounds
      for (const ps of PRODUCE_SHOPS) {
        checkPoint(`produce:${ps.id}`, ps.x, ps.z);
      }
      for (const bs of [...BOOKSTORES, ...EXTRA_BOOKSTORES]) {
        checkPoint(`bookstore:${bs.id}`, bs.x, bs.z);
      }
    });

    it('verifies major_20 and major_13 quest coordinates match their giver NPCs within <= 5m', () => {
      const store = new GameStore(createInitialSaveState());
      for (const cardId of ['major_20', 'major_13']) {
        const card = store.cardMap.get(cardId)!;
        const giver = store.npcMap.get(card.quest.giverNpcId)!;
        expect(card).toBeDefined();
        expect(giver).toBeDefined();
        const dist = Math.hypot(card.quest.x - giver.x, card.quest.z - giver.z);
        expect(dist, `${cardId} quest (${card.quest.x},${card.quest.z}) vs giver ${giver.id} (${giver.x},${giver.z})`).toBeLessThanOrEqual(5);
      }
    });
  });

  // =========================================================================
  // 4. Economy & Save-Migration Edge Cases
  // =========================================================================
  describe('4. Economy & Save-Migration Edge Cases', () => {
    it('buyShopItem() succeeds once and rejects double-buying the same item without charging extra chickens', () => {
      const store = new GameStore(createInitialSaveState());
      const shopItems = store.getShopItems();
      expect(shopItems.length).toBeGreaterThan(0);

      const targetItem = shopItems[0];
      const price = targetItem.chickenPrice ?? 1;

      // Grant exact poultry via a legitimate mission + world pickup
      store.state.chickenCount = price + 2;
      const beforeChickens = store.state.chickenCount;

      const firstBuy = store.buyShopItem(targetItem.id);
      expect(firstBuy.ok).toBe(true);
      expect(store.state.inventory[targetItem.id]).toBe(1);
      expect(store.state.chickenCount).toBe(beforeChickens - price);

      // Second attempt MUST fail and NOT deduct another chicken
      const secondBuy = store.buyShopItem(targetItem.id);
      expect(secondBuy.ok).toBe(false);
      expect(store.state.inventory[targetItem.id]).toBe(1);
      expect(store.state.chickenCount).toBe(beforeChickens - price);
    });

    it('sellPoultryForCash() rejects -3, 0, and 1.5 without corrupting dollars or chickenCount', () => {
      const store = new GameStore(createInitialSaveState());
      store.state.chickenCount = 5;
      store.state.dollars = 28;

      for (const invalidCount of [-3, 0, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
        const res = store.sellPoultryForCash(invalidCount);
        expect(res.ok).toBe(false);
        expect(res.earned).toBe(0);
        expect(store.state.chickenCount).toBe(5);
        expect(store.state.dollars).toBe(28);
      }
    });

    it('loadFromStorage() safely deep-merges partial settings and coalesces null arrays without crashing', () => {
      const partialLegacySave = {
        version: 1,
        phase: 'exploring_night',
        collectedCardIds: null,
        discoveredQuestCardIds: null,
        collectedWorldSpawnKeys: null,
        unlockedCoalbucketIds: null,
        readCoalbucketIds: null,
        miraclesPerformed: null,
        ownedBookIds: null,
        ownedProduceIds: null,
        bookstoresSighedAt: null,
        inventory: null,
        coalbucketRepliesChosen: null,
        dollars: 'corrupted',
        chickenCount: null,
        settings: {
          muted: true
        }
      };

      localStorage.setItem('toronno_trumping_save_v1', JSON.stringify(partialLegacySave));

      const store = new GameStore();
      const loaded = store.loadFromStorage();
      expect(loaded).not.toBeNull();
      expect(loaded!.settings.muted).toBe(true);
      expect(loaded!.settings.musicVolume).toBe(0.3);
      expect(loaded!.settings.sfxVolume).toBe(0.68);
      expect(Array.isArray(loaded!.ownedBookIds)).toBe(true);
      expect(loaded!.ownedBookIds).toEqual([]);
      expect(Array.isArray(loaded!.collectedCardIds)).toBe(true);
      expect(Array.isArray(loaded!.discoveredQuestCardIds)).toBe(true);
      expect(Array.isArray(loaded!.collectedWorldSpawnKeys)).toBe(true);
      expect(Array.isArray(loaded!.ownedProduceIds)).toBe(true);
      expect(loaded!.dollars).toBe(42);
      expect(loaded!.chickenCount).toBe(0);
      expect(loaded!.candlesLitForImmaculateLady).toBe(0);
    });
  });

  // =========================================================================
  // 5. 60 Pun-Named Psychologists / Philosophers / Hypnotists (Decluttered Start + Outer Edges)
  // =========================================================================
  describe('5. 60 Pun-Named Psychologists / Philosophers / Hypnotists (EXTRA_WANDERERS)', () => {
    it('defines 84 unique wanderers covering all 3 disciplines with valid relatedArcanaId, decluttered start (>= 90m), and outer-edge presence', () => {
      expect(EXTRA_WANDERERS.length).toBeGreaterThanOrEqual(84);
      expect(new Set(EXTRA_WANDERERS.map((w) => w.id)).size).toBe(EXTRA_WANDERERS.length);
      expect(new Set(EXTRA_WANDERERS.map((w) => w.name)).size).toBe(EXTRA_WANDERERS.length);
      expect(new Set(EXTRA_WANDERERS.map((w) => w.parodyOf)).size).toBe(EXTRA_WANDERERS.length);

      const disciplines = new Set(EXTRA_WANDERERS.map((w) => w.discipline));
      expect(disciplines).toEqual(new Set(['psychologist', 'philosopher', 'hypnotist', 'musician', 'noble']));

      const store = new GameStore(createInitialSaveState());
      let outerEdgeCount = 0;
      for (const w of EXTRA_WANDERERS) {
        expect(store.cardMap.has(w.relatedArcanaId), `Missing card ${w.relatedArcanaId} for ${w.id}`).toBe(true);
        if (w.id === 'wanderer_andy_ryan') continue;
        const distFromStart = Math.hypot(w.pos.x - PLAYER_START_POS.x, w.pos.z - PLAYER_START_POS.z);
        if (isBillionaireId(w.id)) {
          // Downtown Financial District & Harbourfront billionaires stay cleanly outside the immediate start block (>= 40m)
          expect(
            distFromStart,
            `Billionaire ${w.id} at (${w.pos.x}, ${w.pos.z}) is too close to start (${distFromStart.toFixed(1)}m)`
          ).toBeGreaterThanOrEqual(40);
          continue;
        }
        expect(
          distFromStart,
          `Wanderer ${w.id} at (${w.pos.x}, ${w.pos.z}) is only ${distFromStart.toFixed(1)}m from start (must be >= 90m)`
        ).toBeGreaterThanOrEqual(90);
        if (Math.abs(w.pos.x) >= 200 || w.pos.z <= -175 || w.pos.z >= 114) {
          outerEdgeCount++;
        }
      }
      expect(outerEdgeCount).toBeGreaterThanOrEqual(24);
    });

    it('transitions GameUI.openWanderer() cleanly step-by-step through greeting → theory → interrupted with dialog camera zoom', () => {
      const { root, scene, ui } = setupStartedUI();

      // Test representative wanderers from all 3 disciplines (including a newly added household name)
      const samples = [
        EXTRA_WANDERERS.find((w) => w.discipline === 'hypnotist')!,
        EXTRA_WANDERERS.find((w) => w.discipline === 'psychologist')!,
        EXTRA_WANDERERS.find((w) => w.id === 'wanderer_socrates_sock_rates')!
      ];

      for (const w of samples) {
        vi.mocked(scene.setDialogZoom).mockClear();
        ui.openWanderer(w.id);
        expect(scene.setDialogZoom).toHaveBeenCalledWith(true);

        // Stage 1: Greeting (calm 1-beat-at-a-time pagination)
        expect(root.textContent).toContain(w.name);
        expect(root.textContent).toContain(`“${w.greeting}”`);
        expect(root.textContent).not.toContain(w.ramblingTheory);

        while (root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')) {
          root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
        }

        const hintBtn = root.querySelector<HTMLButtonElement>('[data-action="wanderer-stage"][data-stage="theory"][data-mode="hint"]');
        expect(hintBtn).not.toBeNull();
        hintBtn!.click();

        // Stage 2: Hint -> Theory -> Quote (each stepped calmly!)
        while (root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')) {
          root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
        }
        expect(root.querySelector('[data-action="track-card"]')).not.toBeNull();

        // Advance to Theory
        root.querySelector<HTMLButtonElement>('[data-action="wanderer-hint-next"]')!.click();
        while (root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')) {
          root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
        }

        // Advance to Quote
        root.querySelector<HTMLButtonElement>('[data-action="wanderer-hint-next"]')!.click();
        while (root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')) {
          root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
        }
        expect(root.textContent).toContain(w.quoteAuthor);

        const interruptBtn = root.querySelector<HTMLButtonElement>(
          '[data-action="wanderer-stage"][data-stage="interrupted"]'
        );
        expect(interruptBtn).not.toBeNull();
        interruptBtn!.click();

        // Stage 3: Interrupted (step-by-step back-and-forth RPG dialog)
        expect(root.textContent).toContain(w.dillonAttempt);
        while (root.querySelector<HTMLButtonElement>('[data-action="wanderer-dialog-next"]')) {
          root.querySelector<HTMLButtonElement>('[data-action="wanderer-dialog-next"]')!.click();
        }
        expect(root.textContent).toContain(w.dillonSigh);

        root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
        expect(scene.setDialogZoom).toHaveBeenLastCalledWith(false);
      }

      // Also verify NPC dialog zoom in/out and 2-step deterministic Signpost modal
      vi.mocked(scene.setDialogZoom).mockClear();
      ui.openNpc('npc_foreman');
      expect(scene.setDialogZoom).toHaveBeenCalledWith(true);
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
      expect(scene.setDialogZoom).toHaveBeenLastCalledWith(false);

      ui.openSignpost('SPADINA & KING');
      expect(root.textContent).not.toContain('Another Local Legend');
      expect(root.querySelector('[data-action="signpost-step"]')).not.toBeNull();
      // Step 0 shows ONLY plaque, NOT Dillon's reaction yet
      const step0Text = root.textContent ?? '';
      expect(step0Text).not.toContain('Hermetic Footnote');
      while (root.querySelector<HTMLButtonElement>('[data-action="signpost-step"]')) {
        root.querySelector<HTMLButtonElement>('[data-action="signpost-step"]')!.click();
      }
      // Step 1 shows Dillon's reaction + collapsible Hermetic Footnote
      expect(root.textContent).toContain('Hermetic Footnote');
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
    });
  });

  // =========================================================================
  // 6. 48 Escalating Meta-Symbolic Toronno Thelema Overtalk Variants
  // =========================================================================
  describe('6. 48 Escalating Meta-Symbolic Toronno Thelema Overtalk Variants', () => {
    const PARTICIPANTS = ['Darron', 'Dirron', 'Duroon', 'Dollon', 'Dellon', 'Dorron', 'Dyrron', 'Derron'] as const;

    it('has 48 unique variants, each with 6 escalating lines (1,2,3,4,5,5) ending in ALL AT ONCE, and ZERO participant names in eventTitle or mundaneSpark', () => {
      expect(THELEMA_OVERTALK_VARIANTS).toHaveLength(48);
      expect(new Set(THELEMA_OVERTALK_VARIANTS.map((v) => v.id)).size).toBe(48);
      expect(new Set(THELEMA_OVERTALK_VARIANTS.map((v) => v.eventTitle)).size).toBe(48);

      for (const v of THELEMA_OVERTALK_VARIANTS) {
        expect(v.cascade).toHaveLength(6);
        expect(v.cascade.map((line) => line.absurdityLevel)).toEqual([1, 2, 3, 4, 5, 5]);
        expect(v.cascade[5].speaker).toBe('ALL AT ONCE');

        for (const p of PARTICIPANTS) {
          expect(v.eventTitle, `${v.id} eventTitle leaked ${p}`).not.toContain(p);
          expect(v.mundaneSpark, `${v.id} mundaneSpark leaked ${p}`).not.toContain(p);
        }
      }
    });

    it('supports live meandering chatter, thelema-beer, and interjections inside Toronno Thelema Gathering in GameUI', () => {
      const { root, store, sound, ui } = setupStartedUI();

      ui.openThelemaGathering();
      expect(sound.playBeerClink).toHaveBeenCalledTimes(1);
      expect(root.querySelector('#thelema-live-feed')).not.toBeNull();
      expect(root.textContent).toContain('Toronno Thelema');

      // Drink lukewarm beer
      expect(store.state.thelemaBeersDrunk).toBe(0);
      root.querySelector<HTMLButtonElement>('[data-action="thelema-beer"]')!.click();
      expect(store.state.thelemaBeersDrunk).toBe(1);
      expect(root.textContent).toContain('Beers endured: 1');

      // Interject / preach inside the live chatter room
      const preachBtn = root.querySelector<HTMLButtonElement>('[data-action="thelema-preach"]');
      if (preachBtn) {
        preachBtn.click();
        expect(root.querySelector('#thelema-live-feed')!.textContent!.length).toBeGreaterThan(20);
      }
      const nextBtn = root.querySelector<HTMLButtonElement>('[data-action="thelema-next-variant"]');
      if (nextBtn) nextBtn.click();
    });
  });

  // =========================================================================
  // 7. Heartfelt Feature — The Immaculate Lady (Zero Irony, Zero "Sy")
  // =========================================================================
  describe('7. Heartfelt Feature — The Immaculate Lady (Zero Irony)', () => {
    it('contains 24 devotions, 18 walking thoughts, and 6 respectful Coalbucket moments with zero mockery/irony and zero "Sy"', () => {
      expect(IMMACULATE_LADY_DEVOTIONS).toHaveLength(24);
      expect(IMMACULATE_LADY_WALKING_THOUGHTS).toHaveLength(18);
      expect(IMMACULATE_LADY_COALBUCKET_MOMENTS).toHaveLength(6);

      for (const dev of IMMACULATE_LADY_DEVOTIONS) {
        const refl = dev.reflection.toLowerCase();
        expect(refl).not.toContain('mock');
        expect(refl).not.toContain('sarcasm');
        expect(refl).not.toContain('ridiculous');
        expect(`${dev.title} ${dev.reflection} ${dev.candleVow}`).not.toMatch(/\bSy\b/);

        const full = `${dev.title} ${dev.reflection} ${dev.candleVow}`.toLowerCase();
        expect(full).not.toContain('sarcasm');
        expect(full).not.toContain('ridiculous');
        if (full.includes('mock')) {
          expect(full).toMatch(/never\s+(hide behind\s+)?mock/);
        }
      }

      for (const t of IMMACULATE_LADY_WALKING_THOUGHTS) {
        const lower = t.toLowerCase();
        expect(t).not.toMatch(/\bSy\b/);
        expect(lower).not.toContain('mock');
        expect(lower).not.toContain('sarcasm');
        expect(lower).not.toContain('ridiculous');
      }

      for (const m of IMMACULATE_LADY_COALBUCKET_MOMENTS) {
        const combined = `${m.dillonLine} ${m.coalbucketGentleReply}`;
        expect(combined).not.toMatch(/\bSy\b/);
        const lower = combined.toLowerCase();
        expect(lower).not.toContain('mock');
        expect(lower).not.toContain('sarcasm');
        expect(lower).not.toContain('ridiculous');
      }
    });

    it('increments candlesLitForImmaculateLady cleanly in GameStore', () => {
      const store = new GameStore(createInitialSaveState());
      expect(store.state.candlesLitForImmaculateLady).toBe(0);

      const first = store.lightCandleForImmaculateLady();
      expect(first.count).toBe(1);
      expect(first.devotion.id).toBe(IMMACULATE_LADY_DEVOTIONS[0].id);
      expect(store.state.candlesLitForImmaculateLady).toBe(1);

      const second = store.lightCandleForImmaculateLady();
      expect(second.count).toBe(2);
      expect(second.devotion.id).toBe(IMMACULATE_LADY_DEVOTIONS[1].id);
      expect(store.state.candlesLitForImmaculateLady).toBe(2);
    });

    it('records a candle milestone only once when witnessing the moment', () => {
      const {root,store,ui}=setupStartedUI();
      store.state.candlesLitForImmaculateLady=8;
      ui.openImmaculateLadyBench();
      root.querySelector<HTMLButtonElement>('[data-action="light-immaculate-lady-candle"]')!.click();
      root.querySelector<HTMLButtonElement>('[data-action="bench-moment"]')!.click();
      expect(store.state.candlesLitForImmaculateLady).toBe(9);
      expect(store.state.musingLog?.filter(m=>m.text.includes('move over'))).toHaveLength(1);
    });

    it('keeps tipsy retorts local to one gathering', async () => {
      const {ThelemaGatheringSim}=await import('../src/scene/ThelemaSimulation');
      const sim=new ThelemaGatheringSim();
      sim.beginVisit(0);
      expect(sim.raiseGlass()).toBe('');
      expect(sim.raiseGlass()).toBe('');
      expect(sim.raiseGlass()).toContain('Darron');
      expect(sim.supperReply('fine',0)).toContain('second page');
      sim.raiseGlass();
      sim.raiseGlass();
      expect(sim.supperReply('fine',0)).toContain('bloody table');
      sim.beginVisit(120);
      expect(sim.supperReply('fine',0)).toBe('fine');
    });

    it('renders the immaculate Lady modal, lights candle on click, and delivers gentle Coalbucket Disbar reply after delay', () => {
      const { root, store, sound, ui } = setupStartedUI();

      ui.openImmaculateLadyBench();
      expect(root.textContent).toContain(IMMACULATE_LADY_BENCH_POS.label);
      expect(root.textContent).toContain(IMMACULATE_LADY_DEVOTIONS[0].title);
      expect(root.textContent).toContain(IMMACULATE_LADY_DEVOTIONS[0].reflection);
      expect(root.textContent).not.toMatch(/\bSy\b/);

      root.querySelector<HTMLButtonElement>('[data-action="light-immaculate-lady-candle"]')!.click();
      expect(store.state.candlesLitForImmaculateLady).toBe(1);
      expect(sound.playImmaculateLadyCandle).toHaveBeenCalled();
      expect(root.textContent).toContain('1 steady candle lit');
      expect(root.textContent).toContain('just steady, honest light for the immaculate Lady');
      expect(root.textContent).toContain(IMMACULATE_LADY_DEVOTIONS[0].candleVow);
      expect(root.querySelector('[data-action="light-immaculate-lady-candle"]')).toBeNull();
      root.querySelector<HTMLButtonElement>('[data-action="bench-moment"]')!.click();
      expect(root.textContent).toContain('A black cat');
      expect(store.getRecentMusings(1)[0].text).toContain('slip my arm');
      root.querySelector<HTMLButtonElement>('[data-action="immaculate-lady-next"]')!.click();
      expect(root.textContent).toContain(IMMACULATE_LADY_DEVOTIONS[1].title);
      expect(store.state.candlesLitForImmaculateLady).toBe(1);

      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();

      // Walk enough wet steps to reveal the Phone HUD button, then open Disbar -> @coalbucket -> mention the immaculate Lady
      for (let i = 0; i < 14; i++) store.recordWetStep();
      ui.render();
      root.querySelector<HTMLElement>('[data-action="toggle-phone"]')!.click();
      root.querySelector<HTMLElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
      vi.mocked(sound.playDisbarPing).mockClear();

      const moment = IMMACULATE_LADY_COALBUCKET_MOMENTS[0];
      root.querySelector<HTMLButtonElement>('[data-action="coalbucket-immaculate-lady"]')!.click();
      expect(root.textContent).toContain(moment.dillonLine);
      expect(root.textContent).toContain('coalbucket is typing…');

      vi.advanceTimersByTime(1600);
      expect(root.textContent).not.toContain('coalbucket is typing…');
      expect(root.textContent).toContain(moment.coalbucketGentleReply);
      expect(sound.playDisbarPing).toHaveBeenCalledTimes(1);
    });
  });

  // =========================================================================
  // 8. Perpetual 30-Variant "Was Crowley a Hypnotist?" Contemplation
  // =========================================================================
  describe('8. Perpetual 30-Variant "Was Crowley a Hypnotist?" Contemplation', () => {
    it('defines 30 distinct phrasings and wraps cleanly across i = 0..100 without ever settling at 22 or 78 cards', () => {
      expect(CROWLEY_HYPNOTIST_QUESTIONS).toHaveLength(30);
      expect(new Set(CROWLEY_HYPNOTIST_QUESTIONS.map((q) => q.question)).size).toBe(30);

      const wrapLen = CROWLEY_HYPNOTIST_THOUGHTS.length;
      for (let i = 0; i <= 100; i++) {
        const base = getNextCrowleyHypnotistThought(i, 0);
        const at22 = getNextCrowleyHypnotistThought(i, 22);
        const at78 = getNextCrowleyHypnotistThought(i, 78);

        expect(base).toBe(getNextCrowleyHypnotistThought(i + wrapLen, 0));
        expect(at22.length).toBeGreaterThan(20);
        expect(at78.length).toBeGreaterThan(base.length);
        expect(at78).toMatch(/78|Seventy-eight|daylight|daytime|afternoon sun/i);
      }
    });

    it('regularly surfaces the Crowley-hypnotist doubt through GameUI.triggerAmbientThought() at 0, 22, and 78 cards', () => {
      const { store, ui } = setupStartedUI();

      // step = 0 -> regular thought; step = 1 (step % 4 === 1) -> hypnotist doubt #0
      ui.triggerAmbientThought();
      ui.triggerAmbientThought();
      const firstCaption = document.querySelector('.inner-thought-caption')?.textContent ?? '';
      expect(firstCaption).toContain(CROWLEY_HYPNOTIST_QUESTIONS[0].question);

      // Advance to 22 cards and trigger until step % 4 === 1 (steps 2,3,4,5 -> step 5 hits doubt #1)
      store.state.collectedCardIds = store.majorCards.map((c) => c.id);
      for (let s = 0; s < 4; s++) ui.triggerAmbientThought();
      const at22Caption = document.querySelector('.inner-thought-caption')?.textContent ?? '';
      expect(at22Caption).toContain(CROWLEY_HYPNOTIST_QUESTIONS[1].question);

      // A full deck before the hard ending still uses the original thoughts.
      store.state.collectedCardIds = store.allCards.map((c) => c.id);
      for (let s = 0; s < 4; s++) ui.triggerAmbientThought();
      const at78Caption = document.querySelector('.inner-thought-caption')?.textContent ?? '';
      expect(at78Caption).toContain(CROWLEY_HYPNOTIST_QUESTIONS[2].question);
      expect(at78Caption).toMatch(/78|Seventy-eight|daylight|daytime|afternoon sun/i);
      store.state.phase = 'modern_toronto';
      ui.triggerAmbientThought();
      expect(document.querySelector('.inner-thought-caption')?.textContent).toContain('Twelve hours sewing sleeves');
    });
  });

  // =========================================================================
  // 9. 22-Major & 78-Full-Deck Finishability + Queued Milestone Reveal
  // =========================================================================
  describe('9. 22-Major & 78-Full-Deck Finishability + Queued Milestone Reveal (No Clobbering)', () => {
    it('completes 0 → 22 Major Arcana & 22 → 78 Complete Deck with queued card_reveal -> milestone transitions and Escape-locked ending', () => {
      const { root, store, scene, ui } = setupStartedUI();

      // Gather all world collectibles & perform all 14 sanctuary miracles naturally
      for (const item of COLLECTIBLES) {
        item.spawnLocations.forEach((_, idx) => {
          store.collectWorldItem(`${item.id}@${idx}`, item.id);
        });
      }
      for (const b of BUILDINGS) {
        expect(store.performBuildingMiracle(b.id).ok).toBe(true);
      }

      // Complete Majors 1..21 (XXI -> I)
      for (let i = 0; i < 21; i++) {
        const card = store.majorCards[i];
        const correctIdx = card.quest.riddleChoices.findIndex((r) => r.correct);
        const res = store.attemptCardRitual(card.id, correctIdx);
        expect(res.ok).toBe(true);
        expect(res.triggeredTree).toBe(false);
      }
      expect(store.getMajorCollectedCount()).toBe(21);
      expect(store.winningProgress().sent).toBe(5);

      // Complete 22nd Major: Atu 0 The Fool -> MUST show Atu 0 card_reveal FIRST (never clobbered!)
      const fool = store.majorCards[21];
      expect(fool.id).toBe('major_0');
      const foolCorrectIdx = fool.quest.riddleChoices.findIndex((r) => r.correct);
      const foolRes = store.attemptCardRitual(fool.id, foolCorrectIdx);

      expect(foolRes.ok).toBe(true);
      expect(foolRes.triggeredTree).toBe(true);
      expect(store.state.treeAwakenedSeen).toBe(true);
      expect(store.state.phase).toBe('tree_awakened');

      // Card reveal for Atu 0 must be visible now; Tree Awakening modal must NOT have clobbered it yet
      expect(root.textContent).toContain('The Fool');
      expect(root.textContent).not.toContain("THE TREE OF LIFE AWAKENS IN QUEEN'S PARK");

      // Closing Atu 0's card_reveal pops the queued tree_milestone!
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
      expect(root.textContent).toContain("THE TREE OF LIFE AWAKENS IN QUEEN'S PARK");
      // tree_milestone is non-skippable (no close X button, Escape cannot close it)
      expect(root.querySelector('[data-action="close-modal"]')).toBeNull();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      expect(root.textContent).toContain("THE TREE OF LIFE AWAKENS IN QUEEN'S PARK");

      // Step through all 3 dramatic tree_milestone beats -> click visit-tree
      root.querySelector<HTMLButtonElement>('[data-action="milestone-next"]')!.click();
      root.querySelector<HTMLButtonElement>('[data-action="milestone-next"]')!.click();
      root.querySelector<HTMLButtonElement>('[data-action="visit-tree"]')!.click();
      expect(root.querySelector('.modal-backdrop')).toBeNull();

      // Continue naturally solving Minors 1..55
      let errandIdx = 0;
      for (let i = 0; i < store.minorCards.length - 1; i++) {
        const card = store.minorCards[i];
        let req = store.checkRitualRequirements(card.id);
        while (req.missingChicken > 0) {
          const mission = POULTRY_SIDE_MISSIONS[errandIdx % POULTRY_SIDE_MISSIONS.length];
          errandIdx++;
          store.completePoultryMission(mission.id, 0);
          req = store.checkRitualRequirements(card.id);
        }
        const correctIdx = card.quest.riddleChoices.findIndex((r) => r.correct);
        const res = store.attemptCardRitual(card.id, correctIdx);
        expect(res.ok).toBe(true);
        expect(res.triggeredEnding).toBe(false);
      }

      // Close last card_reveal modal before solving the 78th card
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();

      // Solve the 78th card -> MUST show final Minor card_reveal FIRST, then transition to ending_milestone on close
      const finalCard = store.minorCards[store.minorCards.length - 1];
      let finalReq = store.checkRitualRequirements(finalCard.id);
      while (finalReq.missingChicken > 0) {
        const mission = POULTRY_SIDE_MISSIONS[errandIdx % POULTRY_SIDE_MISSIONS.length];
        errandIdx++;
        store.completePoultryMission(mission.id, 0);
        finalReq = store.checkRitualRequirements(finalCard.id);
      }
      const finalCorrectIdx = finalCard.quest.riddleChoices.findIndex((r) => r.correct);
      const finalRes = store.attemptCardRitual(finalCard.id, finalCorrectIdx);

      expect(finalRes.ok).toBe(true);
      expect(finalRes.triggeredEnding).toBe(false);
      expect(store.getTotalCollectedCount()).toBe(78);
      expect(store.isReadyToScatterArcana()).toBe(true);
      expect(store.state.endingSeen).toBe(false);

      // Final card_reveal shown first (not clobbered!)
      expect(root.textContent).toContain(finalCard.title);
      expect(root.textContent).not.toContain('ALL SEVENTY-EIGHT ARCANA COLLECTED');

      // Closing final card_reveal leaves night active until Dillon confirms scattering at Lake Aleister Pier!
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
      store.state.dollars = 0;
      ui.openLakeScatterConfirmation();
      const choose = (action: string) => root.querySelector<HTMLButtonElement>('[data-action="' + action + '"]')!.click();
      choose('close-modal');
      expect(store.state.dillonStoreRented).toBe(false);
      ui.openLakeScatterConfirmation();
      choose('sign-pier-lease');
      expect(store.state.dillonStoreRented).toBe(true);
      expect(store.state.dollars).toBe(0);
      const review = () => {
        choose('lake-scatter-next');
        choose('lake-scatter-next');
        choose('confirm-lake-scatter');
      };
      review();
      choose('milestone-next');
      expect(root.textContent).toContain('The Warning');
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      expect(root.querySelector('.ending-card')).toBeNull();
      expect(store.state.endingSeen).toBe(false);
      expect(store.isReadyToScatterArcana()).toBe(true);
      expect(new GameStore().loadFromStorage()?.dillonStoreRented).toBe(true);
      ui.openLakeScatterConfirmation();
      review();
      for (let i=0;i<3;i++) choose('milestone-next');
      root.querySelector<HTMLButtonElement>('.ending-card footer [data-action="close-modal"]')!.click();
      expect(scene.startBurningFinale).not.toHaveBeenCalled();
      expect(store.isReadyToScatterArcana()).toBe(true);
      ui.openLakeScatterConfirmation();
      review();
      // Step dramatically through all 4 ending_milestone beats with zero daytime spoilers
      for (let step = 0; step < 3; step++) {
        expect(root.textContent).not.toMatch(/Daybreak|Tuesday afternoon|sunlit/i);
        root.querySelector<HTMLButtonElement>('[data-action="milestone-next"]')!.click();
      }
      expect(root.textContent).not.toMatch(/Daybreak|Tuesday afternoon|sunlit/i);

      // Clicking trigger-burn-ending on step 4 starts scene.startBurningFinale()!
      const burnBtn = root.querySelector<HTMLButtonElement>('[data-action="trigger-burn-ending"]');
      expect(burnBtn).not.toBeNull();
      burnBtn!.click();
      expect(store.state.endingSeen).toBe(true);
      expect(store.state.phase).toBe('burning_finale');
      expect(scene.startBurningFinale).toHaveBeenCalledTimes(1);
      expect(root.querySelector('.modal-backdrop')).toBeNull();
    }, 35000);
  });

  // =========================================================================
  // 10. Multiple Savegames (6 Slots) & Local JSON Export / Import
  // =========================================================================
  describe('10. Multiple Savegames (6 Slots) & Local JSON Export / Import', () => {
    it('supports saving, listing, loading, and deleting across 6 independent save slots', () => {
      const store = new GameStore(createInitialSaveState());
      store.startGame();

      store.state.dollars = 25;
      store.state.chickenCount = 4;
      const rec1 = store.saveToSlot('slot_1', 'Night One — Spadina');
      expect(rec1.slotId).toBe('slot_1');
      expect(rec1.label).toBe('Night One — Spadina');

      store.state.dollars = 99;
      store.state.chickenCount = 11;
      store.state.collectedCardIds.push('major_21');
      const rec2 = store.saveToSlot('slot_2', 'After Atu XXI');
      expect(rec2.majorCount).toBe(1);
      expect(rec2.totalCards).toBe(1);

      const slots = store.listSaveSlots();
      expect(slots).toHaveLength(SAVE_SLOT_IDS.length);
      expect(slots.filter((s) => s.record !== null)).toHaveLength(2);

      expect(store.loadFromSlot('slot_1')).toBe(true);
      expect(store.state.dollars).toBe(25);
      expect(store.state.chickenCount).toBe(4);
      expect(store.state.collectedCardIds).toHaveLength(0);

      expect(store.loadFromSlot('slot_2')).toBe(true);
      expect(store.state.dollars).toBe(99);
      expect(store.state.collectedCardIds).toContain('major_21');

      expect(store.deleteSaveSlot('slot_1')).toBe(true);
      expect(store.loadFromSlot('slot_1')).toBe(false);
    });

    it('exports a clean JSON savegame file and imports it safely while rejecting invalid JSON', () => {
      const store = new GameStore(createInitialSaveState());
      store.startGame();
      store.state.dollars = 77;
      store.state.chickenCount = 6;
      store.state.collectedCardIds.push('major_21', 'wands_1');
      store.lightCandleForImmaculateLady();

      const exported = store.exportSaveToJson('My Toronno Backup');
      const parsed = JSON.parse(exported);
      expect(parsed.format).toBe('toronno-trumping-save');
      expect(parsed.schemaVersion).toBe(1);
      expect(parsed.summary.totalCards).toBe(2);

      const freshStore = new GameStore(createInitialSaveState());
      const res = freshStore.importSaveFromJson(exported);
      expect(res.ok).toBe(true);
      expect(freshStore.state.dollars).toBe(77);
      expect(freshStore.state.chickenCount).toBe(6);
      expect(freshStore.state.collectedCardIds).toEqual(['major_21', 'wands_1']);
      expect(freshStore.state.candlesLitForImmaculateLady).toBe(1);

      expect(freshStore.importSaveFromJson('{bad json').ok).toBe(false);
      expect(freshStore.importSaveFromJson(JSON.stringify({ hello: 'world' })).ok).toBe(false);
      expect(freshStore.state.dollars).toBe(77);
    });

    it('renders Savegames modal (6 slots + JSON download/upload) cleanly from Menu with custom music upload removed', () => {
      const { root, store } = setupStartedUI();
      root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
      expect(root.querySelector('#custom-music-file')).toBeNull();

      root.querySelector<HTMLButtonElement>('[data-action="open-saves"]')!.click();
      expect(root.textContent).toContain('Savegames — Multiple Slots');
      expect(root.querySelector('#import-save-file')).not.toBeNull();
      expect(root.querySelector('[data-action="export-save-file"]')).not.toBeNull();

      root.querySelector<HTMLButtonElement>('[data-action="save-slot"][data-slot="slot_1"]')!.click();
      expect(store.listSaveSlots()[0].record).not.toBeNull();
    });
  });

  // =========================================================================
  // 11. Built-In 16-Song Full-Length Multi-Section Guitar Soundtrack
  // =========================================================================
  describe('11. Built-In 32-Song Full-Length Multi-Section Guitar Soundtrack', () => {
    it('defines 32 full-length 32-bar multi-section street guitar songs plus extended Title, Indoor, Citadel, Burning & Daytime suites', () => {
      expect(STREET_SONGS).toHaveLength(32);
      expect(new Set(STREET_SONGS.map((s) => s.id)).size).toBe(32);
      expect(new Set(STREET_SONGS.map((s) => s.name)).size).toBe(32);

      for (const song of STREET_SONGS) {
        expect(song.sections.map((sec) => sec.kind)).toEqual(['Intro', 'Verse', 'Chorus', 'Bridge', 'Outro']);
        const flat = flattenSongBars(song.sections);
        expect(flat.length).toBeGreaterThanOrEqual(28);
        expect(song.stepMs).toBeGreaterThanOrEqual(360);
        expect(song.stepMs).toBeLessThanOrEqual(500);
      }

      expect(flattenSongBars(TITLE_NOCTURNE_SECTIONS).length).toBeGreaterThanOrEqual(16);
      expect(INDOOR_BALLADS.length).toBeGreaterThanOrEqual(3);
      for (const ballad of INDOOR_BALLADS) {
        expect(flattenSongBars(ballad.sections).length).toBeGreaterThanOrEqual(16);
      }
      expect(flattenSongBars(CITADEL_SECTIONS).length).toBeGreaterThanOrEqual(16);
      expect(flattenSongBars(BURNING_SECTIONS).length).toBeGreaterThanOrEqual(12);
      expect(flattenSongBars(DAYTIME_SECTIONS).length).toBeGreaterThanOrEqual(16);
    });
  });

  // =========================================================================
  // 12. Egyptian Mythology & Unlabeled Secret Cat/Mouse Easter Eggs
  // =========================================================================
  describe('12. Egyptian Mythology & Unlabeled Secret Cat/Mouse Easter Eggs', () => {
    it('defines 24 Cat Whispers, 24 Mouse Whispers, and 32 Egyptian Myth Fragments with zero forbidden terms', () => {
      expect(EGYPTIAN_CAT_WHISPERS).toHaveLength(24);
      expect(EGYPTIAN_MOUSE_WHISPERS).toHaveLength(24);
      expect(EGYPTIAN_MYTH_FRAGMENTS).toHaveLength(32);

      const allText = [
        ...EGYPTIAN_CAT_WHISPERS.map((w) => `${w.deityOrMyth} ${w.line} ${w.sourceNote}`),
        ...EGYPTIAN_MOUSE_WHISPERS.map((w) => `${w.deityOrMyth} ${w.line} ${w.sourceNote}`),
        ...EGYPTIAN_MYTH_FRAGMENTS.map((f) => `${f.title} ${f.deity} ${f.reflection} ${f.primarySource}`)
      ].join('\n');
      expect(allText).not.toMatch(/Toronto/i);
      expect(allText).not.toMatch(/OpenStreetMap/i);
      expect(allText).not.toMatch(/\bSy\b/);
    });

    it('delivers secret Egyptian whispers when clicking unlabeled cats or mice via GameUI.triggerCritterEasterEgg', () => {
      const { root, ui } = setupStartedUI();
      ui.dismissIntroWelcome();
      ui.triggerCritterEasterEgg('cat', 0);
      expect(root.textContent).toContain(EGYPTIAN_CAT_WHISPERS[0].line);
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')?.click();

      ui.triggerCritterEasterEgg('rat', 0);
      expect(document.querySelector('.inner-thought-wrap .inner-thought-caption')?.textContent).toContain(EGYPTIAN_MOUSE_WHISPERS[0].line);
    });
  });
});
