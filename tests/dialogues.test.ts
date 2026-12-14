// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { COALBUCKET_ENTRIES } from '../src/data/coalbucket';
import { COALBUCKET_ZEN_BANTER } from '../src/data/coalbucketZenPool';
import { DILLON_NPC_EXCHANGES, DILLON_THELEMA_PREACHING } from '../src/data/dillonDialogues';
import { THELEMA_NIGHT_TOPICS } from '../src/data/thelemaTopics';
import {
  BOOK_PURCHASE_SIGHS,
  DILLON_INNER_MONOLOGUE,
  DILLON_RARE_PHONE_THOUGHTS
} from '../src/data/shopsAndEvents';
import { NPCS } from '../src/data/npcs';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import type { GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';

function createMockScene(): GameSceneController {
  return {
    syncProgressVisuals: vi.fn(),
    startBurningFinale: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    interactByLabel: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    triggerThelemaGatheringNow: vi.fn(() => ({ name: 'Yonge & Dundas Neon Crosswalk', x: 36, z: -4 })),
    dispose: vi.fn()
  } as unknown as GameSceneController;
}

function createMockSound(): SoundEngine {
  return {
    unlock: vi.fn(),
    setMode: vi.fn(),
    getMode: vi.fn(() => 'streets'),
    getCurrentStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    cycleStreetMood: vi.fn(() => 'Tender & Sad'),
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

describe('Toronno Trumping — Dialogue Pools, Zen Banter, Thelema Topics & UI Copy Verification', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('verifies Coalbucket has 78 quest entries + 45 standalone Zen master exchanges (300+ lines total)', () => {
    expect(COALBUCKET_ENTRIES).toHaveLength(78);
    expect(COALBUCKET_ZEN_BANTER.length).toBeGreaterThanOrEqual(45);

    const questLines = COALBUCKET_ENTRIES.reduce(
      (sum, e) => sum + 2 + e.dillonReplies.length * 2, // opener + rant + (reply + comeback) per option
      0
    );
    const zenLines = COALBUCKET_ZEN_BANTER.reduce(
      (sum, z) => sum + 5, // zenQuote + coalbucketScold + dillonMisread + coalbucketSigh + helpfulTip
      0
    );
    expect(questLines + zenLines).toBeGreaterThanOrEqual(300);

    for (const z of COALBUCKET_ZEN_BANTER) {
      expect(z.master.trim().length).toBeGreaterThan(2);
      expect(z.zenQuote.trim().length).toBeGreaterThan(5);
      expect(z.coalbucketScold.trim().length).toBeGreaterThan(15);
      expect(z.dillonMisread.trim().length).toBeGreaterThan(15);
      expect(z.coalbucketSigh.trim().length).toBeGreaterThan(10);
      expect(z.helpfulTip.trim().length).toBeGreaterThan(10);
    }
  });

  it('verifies DILLON_NPC_EXCHANGES has 5 unique exchanges per NPC (100 exchanges / 300 lines) with em-dash interruptions', () => {
    expect(Object.keys(DILLON_NPC_EXCHANGES)).toHaveLength(20);

    let totalExchanges = 0;
    let totalLines = 0;
    const seenIds = new Set<string>();

    for (const npc of NPCS) {
      const exchanges = DILLON_NPC_EXCHANGES[npc.id];
      expect(exchanges, `Missing exchanges for ${npc.id}`).toBeDefined();
      expect(exchanges).toHaveLength(5);

      for (const ex of exchanges) {
        expect(seenIds.has(ex.id)).toBe(false);
        seenIds.add(ex.id);
        expect(ex.dillonSpeech.trim().endsWith('—')).toBe(true);
        expect(ex.npcInterrupt.trim().length).toBeGreaterThan(10);
        expect(ex.dillonQuietNote.trim().length).toBeGreaterThan(10);
        totalExchanges++;
        totalLines += 3; // dillonSpeech + npcInterrupt + dillonQuietNote
      }
    }

    expect(totalExchanges).toBe(100);
    expect(totalLines).toBe(300);
  });

  it('verifies DILLON_THELEMA_PREACHING has 24 preaching attempts (192 lines) with em-dash interruptions', () => {
    expect(DILLON_THELEMA_PREACHING).toHaveLength(24);

    let totalLines = 0;
    const seenIds = new Set<string>();
    for (const p of DILLON_THELEMA_PREACHING) {
      expect(seenIds.has(p.id)).toBe(false);
      seenIds.add(p.id);
      expect(p.dillonPreach.trim().endsWith('—')).toBe(true);
      const lines = [
        p.dillonPreach,
        p.darronCut,
        p.dirronCut,
        p.duroonCut,
        p.dollonCut,
        p.dellonCut,
        p.dorronCut,
        p.dillonSigh
      ];
      for (const line of lines) {
        expect(line.trim().length).toBeGreaterThan(10);
      }
      totalLines += lines.length; // 8 lines per attempt -> 24 * 8 = 192 lines
    }

    expect(totalLines).toBe(192);
  });

  it('verifies THELEMA_NIGHT_TOPICS has 24 absurd "Topic of the Night" themes and 120 unique talking points', () => {
    expect(THELEMA_NIGHT_TOPICS).toHaveLength(24);

    const uniqueTopics = new Set<string>();
    const uniquePoints = new Set<string>();

    for (const t of THELEMA_NIGHT_TOPICS) {
      expect(t.topicOfTheNight.trim().length).toBeGreaterThan(15);
      uniqueTopics.add(t.topicOfTheNight);
      expect(t.talkingPoints).toHaveLength(5);
      for (const pt of t.talkingPoints) {
        expect(pt.speaker.trim().length).toBeGreaterThan(2);
        expect(pt.line.trim().length).toBeGreaterThan(15);
        uniquePoints.add(pt.line);
      }
    }

    expect(uniqueTopics.size).toBe(24);
    expect(uniquePoints.size).toBe(120);
  });

  it('verifies Dillon inner monologue, rare phone thought, and bookstore purchase sighs', () => {
    expect(DILLON_INNER_MONOLOGUE.length).toBeGreaterThanOrEqual(30);
    expect(DILLON_RARE_PHONE_THOUGHTS).toContain('I wish I had a better phone.');
    expect(BOOK_PURCHASE_SIGHS).toContain('More books, but still no bookstore of my own…');
  });

  it('verifies GameUI renders NO visible "OpenStreetMap" text anywhere (including Map modal, HUD, and Settings)', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    // Title screen
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);

    // Start game & unlock HUD tools
    root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
    for (let i = 0; i < 15; i++) store.recordWetStep();
    store.enterBuilding('sweatshop');
    store.exitBuilding();
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);

    // Map modal (where Toronno Cartography renders)
    root.querySelector<HTMLElement>('[data-action="open-map"]')!.click();
    expect(root.textContent).toContain('Toronno Cartography');
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);

    // Close map, open Settings, Grimoire, Bookstore, Produce, Thelema
    root.querySelector<HTMLElement>('[data-action="close-modal"]')!.click();
    root.querySelector<HTMLElement>('[data-action="open-settings"]')!.click();
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);

    ui.openBookstore('book_queen');
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);

    ui.openProduceShop('prod_kensington');
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);

    ui.openThelemaGathering();
    expect(root.textContent ?? '').not.toMatch(/OpenStreetMap/i);
  });
});
