// @vitest-environment jsdom
import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getRelationshipOpinionsForNpc, NPC_RELATIONSHIP_OPINIONS } from '../src/data/npcRelationships';
import { EDGY_BOOKS } from '../src/data/shopsAndEvents';
import { getBuildingById } from '../src/data/worldMap';
import { createInitialSaveState, GameStore } from '../src/engine/gameState';
import { createInteriorScene } from '../src/scene/InteriorScene';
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
    playPayphoneRing: vi.fn(),
    playPhoneAppSound: vi.fn()
  } as unknown as SoundEngine;
}

describe('Build 123 — A.C. Epigraph, Shortcuts & Guide, Book/Arcana Paging, Inter-NPC Relations, Rabbit Steps & Bookstore Fill', () => {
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

  it('toggles Q/R/G/M/O/P shortcuts, triggers musing on Space, and documents shortcuts in Guide without mentioning Debug', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.collectedCardIds.push('major_21');
    store.state.totalStepsInBlood = 40;
    new GameUI(root, store, createMockScene(), createMockSound());

    // Q toggles Quests
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'q' }));
    expect(root.textContent).toContain('Quest Log');
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'q' }));
    expect(root.textContent).not.toContain('Quest Log & Objective Tracker');

    // R toggles Relics
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
    expect(root.textContent).toContain('Relics, Provisions & Book Collection');
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
    expect(root.textContent).not.toContain('Relics, Provisions & Book Collection');

    // O toggles Menu & Options (with Guide inside!)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'o' }));
    expect(root.textContent).toContain('Menu & Options');
    expect(root.querySelectorAll('[data-action="graphics-preset"]')).toHaveLength(3);

    // Open Field Guide from Menu and verify shortcuts are listed WITHOUT any Debug shortcut mention
    root.querySelector<HTMLButtonElement>('[data-action="open-tutorial"]')!.click();
    const guideText = root.textContent ?? '';
    expect(guideText).toContain('Keyboard Shortcuts');
    expect(guideText).toContain('Toggle Relics');
    expect(guideText).toContain('Toggle Quests');
    expect(guideText).toContain('Toggle Orbiting Camera');
    expect(guideText).not.toMatch(/\bdebug\b/i);
    expect(guideText).not.toMatch(/daylight|daytime|daybreak|sunlit|before dawn/i);

    // Close modal, then Space triggers a new walking musing
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    const beforeMusings = (store.state.musingLog ?? []).length;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect((store.state.musingLog ?? []).length).toBeGreaterThan(beforeMusings);
  });

  it('pages between multiple opened books and Grimoire Arcana cards using arrow buttons and ArrowLeft/ArrowRight keys', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.totalStepsInBlood = 40;
    store.state.collectedCardIds.push('major_21', 'major_20');
    const bookA = EDGY_BOOKS[0];
    const bookB = EDGY_BOOKS[1];
    store.state.ownedBookIds.push(bookA.id, bookB.id);
    new GameUI(root, store, createMockScene(), createMockSound());

    // Open Relics -> Book Collection -> open Book A -> page to Book B with ArrowRight
    root.querySelector<HTMLButtonElement>('[data-action="open-relics"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="relics-tab"][data-tab="books"]')!.click();
    root.querySelector<HTMLElement>(`[data-open-book="${bookA.id}"]`)!.dispatchEvent(
      new MouseEvent('dblclick', { bubbles: true })
    );
    expect(root.querySelector('.book-spread')!.textContent).toContain(bookA.title);
    expect(root.querySelector('.book-reader-counter')!.textContent).toContain('Book 1 / 2');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(root.querySelector('.book-spread')!.textContent).toContain(bookB.title);
    expect(root.querySelector('.book-reader-counter')!.textContent).toContain('Book 2 / 2');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(root.querySelector('.book-spread')!.textContent).toContain(bookA.title);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    // Open Grimoire -> select first Major Arcana -> page with ArrowRight
    root.querySelector<HTMLButtonElement>('[data-action="open-grimoire"]')!.click();
    root.querySelector<HTMLElement>('[data-action="select-card"][data-card="major_21"]')!.click();
    expect(root.textContent).toContain('The Universe');
    expect(root.querySelector('[data-action="grimoire-card-step"][data-dir="1"]')).not.toBeNull();

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(root.textContent).toContain('The Aeon');
  });

  it('connects real-life linked NPCs with in-character "Did you know about..." dialogues using strictly parody names', () => {
    expect(Object.keys(NPC_RELATIONSHIP_OPINIONS).length).toBeGreaterThanOrEqual(25);
    const marioOps = getRelationshipOpinionsForNpc('wanderer_mario_amadeus');
    expect(marioOps.some((o) => o.targetId === 'wanderer_simp_oldguy')).toBe(true);

    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    ui.openWanderer('wanderer_sigmund_frayed');
    // Advance any multi-beat greeting to reveal the action deck
    while (root.querySelector('[data-action="wanderer-beat-next"]')) {
      root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
    }
    const relBtn = root.querySelector<HTMLButtonElement>(
      '[data-action="ask-npc-relation"][data-target="wanderer_carl_hung_up"]'
    );
    expect(relBtn).not.toBeNull();
    expect(relBtn!.textContent).toContain('Did you know about Carl Hung-Up?');
    relBtn!.click();
    expect(root.textContent).toContain('Sigmund Frayed on Carl Hung-Up');
    expect(root.textContent).toContain('crown prince');
  });

  it('renders Rabbit r/zen bans with step-by-step reveal classes and fills Dillon bookstore shelves progressively with owned books', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.totalStepsInBlood = 30;
    new GameUI(root, store, createMockScene(), createMockSound());

    // Open Phone -> Rabbit -> ban banner has stepped reveal classes
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="rabbit"]')!.click();
    expect(root.querySelectorAll('.rabbit-ban-step').length).toBeGreaterThanOrEqual(4);

    // Dillon bookstore interior: 0 books vs 45 books visibly adds books, and steam sprite has a texture map (never white square!)
    const shopSpec = getBuildingById('dillon_bookstore')!;
    const glowTex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    const emptyShop = createInteriorScene(shopSpec, [], [], glowTex, undefined, 0);
    const fullShop = createInteriorScene(shopSpec, [], [], glowTex, undefined, 45);

    let emptyVerts = 0;
    emptyShop.group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const posAttr = (o as THREE.Mesh).geometry?.getAttribute('position');
        if (posAttr) emptyVerts += posAttr.count;
      }
      if ((o as THREE.Sprite).isSprite) {
        const sm = (o as THREE.Sprite).material as THREE.SpriteMaterial;
        expect(sm.map).not.toBeNull();
      }
    });
    let fullVerts = 0;
    fullShop.group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const posAttr = (o as THREE.Mesh).geometry?.getAttribute('position');
        if (posAttr) fullVerts += posAttr.count;
      }
    });
    expect(fullVerts).toBeGreaterThan(emptyVerts + 3000);

    emptyShop.dispose();
    fullShop.dispose();
    glowTex.dispose();
  });
});
