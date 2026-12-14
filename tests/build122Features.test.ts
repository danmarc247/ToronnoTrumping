// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BUILD_NUMBER } from '../src/buildInfo';
import { COALBUCKET_BICKERING_EXCHANGES } from '../src/data/coalbucketBickering';
import { COALBUCKET_ZEN_BANTER } from '../src/data/coalbucketZenPool';
import { getDebugNpcRealName } from '../src/data/debugRealNames';
import { DILLON_IDEAS_SHORT_MUSINGS, EDGY_BOOKS } from '../src/data/shopsAndEvents';
import {
  createInitialSaveState,
  GameStore,
  migrateSavePayload,
  normalizeSaveState,
  SAVE_SCHEMA_VERSION
} from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import type { GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';

function createMockScene(): GameSceneController {
  return {
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    syncProgressVisuals: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    setActiveWeather: vi.fn(),
    triggerTreeAwakening: vi.fn(),
    triggerBurningFinale: vi.fn(),
    cancelBurningFinale: vi.fn(),
    getFps: vi.fn(() => 60),
    setLowPerformanceMode: vi.fn(),
    setGraphicsQuality: vi.fn(),
    setBrowserEngineMode: vi.fn(),
    getEngineDiagnostics: vi.fn(() => ({
      mode: 'auto',
      detectedEngine: 'chromium',
      profileLabel: 'Balanced Chrome',
      profileSummary: 'Balanced Chrome profile',
      pixelRatioCap: 1.5,
      houseCullDist: 120,
      decorCullDist: 96,
      critterCullDist: 64,
      ambientHz: 30,
      maxTextureAnisotropy: 4
    })),
    walkToWorldPoint: vi.fn(),
    setDialogZoom: vi.fn(),
    getActiveWeather: vi.fn(() => 'clear'),
    setWeatherMode: vi.fn(),
    cycleWeatherMode: vi.fn(),
    triggerSpaceZoomIntro: vi.fn(),
    focusOnSixxerCitadel: vi.fn(),
    startTreeAerialOrbit: vi.fn(),
    stopTreeAerialOrbit: vi.fn(),
    triggerAstralUberTeleport: vi.fn(),
    playNpcDustFade: vi.fn(),
    summonHiddenOracleNearPlayer: vi.fn(),
    setDaylightPreview: vi.fn()
  } as unknown as GameSceneController;
}

function createMockSound(): SoundEngine {
  return {
    unlock: vi.fn(),
    setMode: vi.fn(),
    setVolumes: vi.fn(),
    playUiOpen: vi.fn(),
    playUiClose: vi.fn(),
    playUiSelect: vi.fn(),
    playActionClick: vi.fn(),
    playGothicCue: vi.fn(),
    playCardChime: vi.fn(),
    playTextRevealTick: vi.fn(),
    playNpcGibberish: vi.fn(),
    playDillonSigh: vi.fn(),
    playPayphoneRing: vi.fn()
  } as unknown as SoundEngine;
}

describe('Build 122 — Epigraph, Musings, Separated Grimoire/Relics, Open Book Reader, Debug Real Names & Patch-Safe Saves', () => {
  beforeEach(() => {
    const storeMap = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => storeMap.get(k) ?? null,
        setItem: (k: string, v: string) => { storeMap.set(k, String(v)); },
        removeItem: (k: string) => { storeMap.delete(k); },
        clear: () => { storeMap.clear(); },
        key: (i: number) => Array.from(storeMap.keys())[i] ?? null,
        get length() { return storeMap.size; }
      }
    });
    document.body.innerHTML = '';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('1) renders the A.L. epigraph on the Title Screen while keeping HUD Quests uniform and Guide inside Menu only', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    new GameUI(root, store, createMockScene(), createMockSound());

    const epigraph = root.querySelector('.title-epigraph');
    expect(epigraph).not.toBeNull();
    expect(epigraph!.textContent).toContain(
      'Toronto as a city carries out the idea of Canada as a country. It is a calculated crime both against the aspirations of the soul and the affections of the heart.'
    );
    expect(epigraph!.textContent).toContain('A.L.');

    // Enter gameplay
    root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();

    // Quest button has NO mismatched inline border-color override
    const questBtn = root.querySelector<HTMLButtonElement>('[data-action="open-quest-log"]');
    expect(questBtn).not.toBeNull();
    expect(questBtn!.getAttribute('style')).toBeNull();

    // Guide is NOT on the bottom toolbar, only inside Menu / Options
    expect(root.querySelector('.hud-dock [data-action="open-tutorial"]')).toBeNull();
    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
    expect(root.querySelector('.settings-modal-wide')).not.toBeNull();
    expect(root.querySelector('.settings-two-col')).not.toBeNull();
    expect(root.querySelector('[data-action="open-tutorial"]')).not.toBeNull();
  });

  it('2 & 4) includes 2 bookbinding-despair musings plus "Uncle Al" musings and Coalbucket Disbar comments', () => {
    const bindingMusings = DILLON_IDEAS_SHORT_MUSINGS.filter((m) => /bind/i.test(m) && /occult|manuscript/i.test(m));
    expect(bindingMusings.length).toBeGreaterThanOrEqual(2);

    const uncleAlMusings = DILLON_IDEAS_SHORT_MUSINGS.filter((m) => m.includes('Uncle Al'));
    expect(uncleAlMusings.length).toBeGreaterThanOrEqual(3);

    const uncleAlZen = COALBUCKET_ZEN_BANTER.filter(
      (z) => z.coalbucketScold.includes('Uncle Al') || z.coalbucketSigh.includes('Uncle Al')
    );
    expect(uncleAlZen.length).toBeGreaterThanOrEqual(2);

    const uncleAlBicker = COALBUCKET_BICKERING_EXCHANGES.filter((b) =>
      b.turns.some((t) => t.speaker === 'Coalbucket' && t.text.includes('Uncle Al'))
    );
    expect(uncleAlBicker.length).toBeGreaterThanOrEqual(2);
  });

  it('9 & 15) separates Grimoire and Relics tabs completely and opens an animated Open Book spread on double-click', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.totalStepsInBlood = 40;
    store.state.collectedCardIds.push('major_21');
    const sampleBook = EDGY_BOOKS[0];
    store.state.ownedBookIds.push(sampleBook.id);
    new GameUI(root, store, createMockScene(), createMockSound());

    // Grimoire only has Grimoire tabs (no Relics / Book Stash tabs)
    root.querySelector<HTMLButtonElement>('[data-action="open-grimoire"]')!.click();
    expect(root.querySelector('[data-action="grimoire-tab"][data-tab="major"]')).not.toBeNull();
    expect(root.querySelector('[data-action="grimoire-tab"][data-tab="relics"]')).toBeNull();
    expect(root.querySelector('[data-action="grimoire-tab"][data-tab="stash"]')).toBeNull();

    // Relics has its own dedicated Relics / Book Collection / Passages tabs
    root.querySelector<HTMLButtonElement>('[data-action="open-relics"]')!.click();
    expect(root.querySelector('[data-action="relics-tab"][data-tab="relics"]')).not.toBeNull();
    expect(root.querySelector('[data-action="relics-tab"][data-tab="books"]')).not.toBeNull();
    expect(root.querySelector('[data-action="relics-tab"][data-tab="notes"]')).not.toBeNull();
    expect(root.querySelector('[data-action="grimoire-tab"]')).toBeNull();

    // Switch to Book Collection and double-click the book card -> Open Book Spread appears
    root.querySelector<HTMLButtonElement>('[data-action="relics-tab"][data-tab="books"]')!.click();
    const card = root.querySelector<HTMLElement>(`[data-open-book="${sampleBook.id}"]`);
    expect(card).not.toBeNull();
    card!.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));

    const spread = root.querySelector('.book-spread');
    expect(spread).not.toBeNull();
    expect(spread!.textContent).toContain(sampleBook.title);
    expect(spread!.textContent).toContain(sampleBook.synopsis);
    expect(spread!.textContent).toContain(sampleBook.dillonComment);

    // Closing returns cleanly to Book Collection
    root.querySelector<HTMLButtonElement>('[data-action="close-book-reader"]')!.click();
    expect(root.querySelector('.book-spread')).toBeNull();
    expect(root.querySelector('[data-action="relics-tab"][data-tab="books"]')).not.toBeNull();
  });

  it('6) shows real names for NPCs inside Debug NPCs by Group (including Harry Mack, Drake, Bill Gates, Barack Obama)', () => {
    expect(getDebugNpcRealName('wanderer_hairy_magg')).toBe('Harry Mack');
    expect(getDebugNpcRealName('secret_drake')).toBe('Drake');
    expect(getDebugNpcRealName('wanderer_will_gatekeeper')).toBe('Bill Gates');
    expect(getDebugNpcRealName('wanderer_barron_oborma')).toBe('Barack Obama');
    expect(getDebugNpcRealName('wanderer_myhat_mycandy')).toBe('Mahatma Gandhi');
    expect(getDebugNpcRealName('dir_duc_croissant')).toBe('Luc Besson');
    expect(getDebugNpcRealName('wanderer_andy_ryan')).toBe('Ayn Rand');

    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    new GameUI(root, store, createMockScene(), createMockSound());

    // Unlock debug via D-D-D and inspect NPCs by Group tab
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="npcs"]')!.click();

    const text = root.textContent ?? '';
    expect(text).toContain('Real: Harry Mack');
    expect(text).toContain('Real: Drake');
    expect(text).toContain('Real: Bill Gates');
    expect(text).toContain('Real: Barack Obama');
  });

  it('8) upgrades legacy pre-patch saves via migrateSavePayload while preserving player data & future patch flags', () => {
    const ancientBuild42Save = {
      version: 1,
      schemaBuild: 42,
      phase: 'exploring_night',
      playerX: -12,
      playerZ: 24,
      collectedCardIds: ['major_21', 'major_20'],
      dollars: 185,
      chickenCount: 7
    };
    const migratedRaw = migrateSavePayload(ancientBuild42Save);
    expect(migratedRaw.saveSchemaVersion).toBe(SAVE_SCHEMA_VERSION);
    expect(migratedRaw.createdAtBuild).toBe(42);
    expect(migratedRaw.migratedFromBuild).toBe(42);

    const hydrated = normalizeSaveState(ancientBuild42Save);
    expect(hydrated).not.toBeNull();
    expect(hydrated!.saveSchemaVersion).toBe(SAVE_SCHEMA_VERSION);
    expect(hydrated!.createdAtBuild).toBe(42);
    expect(hydrated!.lastSavedAtBuild).toBe(BUILD_NUMBER);
    expect(hydrated!.migratedFromBuild).toBe(42);
    expect(hydrated!.collectedCardIds).toEqual(['major_21', 'major_20']);
    expect(hydrated!.dollars).toBe(185);
    expect(hydrated!.chickenCount).toBe(7);
    expect(hydrated!.patchFlags).toEqual({});
    expect(Array.isArray(hydrated!.completedNobleIds)).toBe(true);
    expect(Array.isArray(hydrated!.completedDirectorIds)).toBe(true);
  });
});
