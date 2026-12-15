// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { GameStore, SAVE_SLOT_IDS } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { DILLON_SELF_BOOKS, DILLON_SELF_BOOK_BY_ID } from '../src/data/dillonSelfBooks';
import {
  NPC_RELATIONSHIP_OPINIONS,
  getRelationshipOpinionsForNpc
} from '../src/data/npcRelationships';
import { createInteriorScene } from '../src/scene/InteriorScene';
import { getBookRarity } from '../src/data/shopsAndEvents';
import type { BuildingSpec } from '../src/types/game';

function createMockScene() {
  return {
    syncProgressVisuals: vi.fn(),
    focusOnLocation: vi.fn(),
    teleportPlayerTo: vi.fn(),
    teleportExterior: vi.fn(),
    exitBuildingScene: vi.fn(),
    enterBuildingScene: vi.fn(),
    setDialogZoom: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    getLiveThelemaSim: vi.fn(() => null),
    getActiveWeather: vi.fn(() => 'clear'),
    getFps: vi.fn(() => 60),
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
    playDaylightEndingTour: vi.fn((onBeat?: (b: number) => void, onComplete?: () => void) => {
      onBeat?.(0);
      onBeat?.(1);
      onBeat?.(2);
      onBeat?.(3);
      onComplete?.();
    }),
    setQualityTier: vi.fn(),
    getQualityTier: vi.fn(() => 'medium' as const),
    setPerfProfileMode: vi.fn(),
    setWeatherMode: vi.fn()
  } as unknown as ConstructorParameters<typeof GameUI>[2];
}

function createMockSound() {
  return {
    unlock: vi.fn(),
    playUiOpen: vi.fn(),
    playUiClose: vi.fn(),
    playUiClick: vi.fn(),
    playTarotUnlocked: vi.fn(),
    playDillonSigh: vi.fn(),
    playNpcGibberish: vi.fn(),
    stopNpcGibberish: vi.fn(),
    playDillonGibberish: vi.fn(),
    playTextRevealTick: vi.fn(),
    playGothicCue: vi.fn(),
    playDaylightEndingChoir: vi.fn(),
    setMode: vi.fn()
  } as unknown as ConstructorParameters<typeof GameUI>[3];
}

describe('Build 124 features & fixes', () => {
  it('1. Opening payphones & chalk marginalia triggers a single UI render without redundant state_changed re-renders', () => {
    const store = new GameStore();
    store.setPhase('exploring_night');
    const root = document.createElement('div');
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    const syncSpy = scene.syncProgressVisuals as ReturnType<typeof vi.fn>;
    const renderSpy = vi.spyOn(ui, 'render');
    syncSpy.mockClear();
    renderSpy.mockClear();

    ui.openPayphone('pp_spadina');
    expect(syncSpy).toHaveBeenCalledTimes(0);
    expect(renderSpy).toHaveBeenCalledTimes(1);
    expect(ui.isFullScreenMenuOpen()).toBe(false);

    syncSpy.mockClear();
    renderSpy.mockClear();

    ui.openMarginalia('mg_01');
    expect(syncSpy).toHaveBeenCalledTimes(0);
    expect(renderSpy).toHaveBeenCalledTimes(1);
    expect(ui.isFullScreenMenuOpen()).toBe(false);

    // Full-screen menus DO return true so background rendering paces cleanly behind opaque overlays
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')?.click();
    expect(ui.isFullScreenMenuOpen()).toBe(true);
  });

  it('2. Dillon bookstore interior fills visibly with shelves in front of backboard + central display island when books are owned', () => {
    const shopSpec: BuildingSpec = {
      id: 'dillon_bookstore',
      name: "Dillon's Bookshop",
      district: 'Spad-Aina',
      x: -66.5,
      z: 62,
      width: 12,
      depth: 12,
      height: 8,
      accentColor: '#f2c16b',
      interiorTheme: 'dillon_shop',
      doorSide: 'east',
      description: "Dillon's own occult bookshop on Spad-Aina.",
      isShop: false
    } as unknown as BuildingSpec;
    const dummyTex = new THREE.Texture();

    const emptyShop = createInteriorScene(shopSpec, [], [], dummyTex, undefined, 0);
    const fullShop = createInteriorScene(shopSpec, [], [], dummyTex, undefined, 180);

    let emptyVerts = 0;
    emptyShop.group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const pos = (o as THREE.Mesh).geometry?.attributes?.position;
        if (pos) emptyVerts += pos.count;
      }
    });
    let fullVerts = 0;
    fullShop.group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const pos = (o as THREE.Mesh).geometry?.attributes?.position;
        if (pos) fullVerts += pos.count;
      }
    });

    // Owned books add hundreds of batched book spines + central oak display island + stacks (>4,000 extra vertices!)
    expect(fullVerts - emptyVerts).toBeGreaterThan(4000);
    emptyShop.dispose();
    fullShop.dispose();
  });

  it('3. Daylight ending sequence displays 4 lyrical stages about seeing reality plainly as it is', () => {
    const store = new GameStore();
    store.setPhase('exploring_night');
    const root = document.createElement('div');
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    const capturedBeats: string[] = [];
    const host = (ui as unknown as { cinematicTourHost: HTMLDivElement }).cinematicTourHost;
    for (let i = 0; i < 4; i++) {
      (ui as unknown as { showCinematicTourBeat: (m: 'daylight', b: number) => void }).showCinematicTourBeat(
        'daylight',
        i
      );
      capturedBeats.push(host.textContent ?? '');
    }

    expect(capturedBeats).toHaveLength(4);
    for (const beatText of capturedBeats) {
      expect(beatText.length).toBeGreaterThan(150);
    }
    const combined = capturedBeats.join(' ');
    expect(combined).toContain('Lake Aleister');
    expect(combined).toMatch(/reality/i);
    expect(combined).toMatch(/not nearly as bad/i);
    // Keep Toronno spelling outside the Title Screen epigraph
    expect(combined).not.toContain('Toronto');
  });

  it('4. 15 self-written books by Dillon cover Ewk, Coalbucket, and Toronno Thelema, collect happily, and open in Book Reader', () => {
    expect(DILLON_SELF_BOOKS).toHaveLength(15);

    const topics = DILLON_SELF_BOOKS.map((b) => b.topic);
    expect(topics.filter((t) => t.includes('Ewk')).length).toBeGreaterThanOrEqual(4);
    expect(topics.filter((t) => t.includes('Coalbucket')).length).toBeGreaterThanOrEqual(4);
    expect(topics.filter((t) => t.includes('Thelema')).length).toBeGreaterThanOrEqual(4);

    const seenCoords = new Set<string>();
    for (const book of DILLON_SELF_BOOKS) {
      expect(DILLON_SELF_BOOK_BY_ID.get(book.id)).toBe(book);
      expect(book.introText.length).toBeGreaterThan(60);
      expect(book.dillonComment.length).toBeGreaterThan(20);
      expect(book.pickupJoyLine.length).toBeGreaterThan(20);
      expect(['common', 'uncommon', 'rare', 'epic', 'legendary']).toContain(getBookRarity(book.id));
      const key = `${book.pos.x},${book.pos.z}`;
      expect(seenCoords.has(key)).toBe(false);
      seenCoords.add(key);
      // Every self-written book sits either along the Lake Aleister waterside or in the outer areas (never downtown center!)
      const isWaterside = book.pos.z >= 115;
      const isOuterArea = Math.abs(book.pos.x) >= 170 || book.pos.z <= -150;
      expect(isWaterside || isOuterArea, `${book.id} (${book.pos.x}, ${book.pos.z}) must be waterside or outer`).toBe(
        true
      );
    }

    const store = new GameStore();
    store.setPhase('exploring_night');
    const root = document.createElement('div');
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    ui.collectAndCelebrateSelfBook(DILLON_SELF_BOOKS[0].id);
    expect(store.state.ownedBookIds).toContain(DILLON_SELF_BOOKS[0].id);
    expect(sound.playTarotUnlocked).toHaveBeenCalled();

    // Appears in Relics -> Book Collection under Dillon's Self-Written Manuscripts & opens in Open Book Reader
    root.querySelector<HTMLButtonElement>('[data-action="open-relics"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="relics-tab"][data-tab="books"]')?.click();
    expect(root.textContent).toContain('Self-Written Manuscripts');
    expect(root.textContent).toContain(DILLON_SELF_BOOKS[0].title);

    root
      .querySelector<HTMLButtonElement>(`[data-action="open-book-reader"][data-book="${DILLON_SELF_BOOKS[0].id}"]`)
      ?.click();
    expect(root.textContent).toContain(DILLON_SELF_BOOKS[0].dillonComment);
  });

  it('5. Inter-NPC relationship dialogues connect Allen Mask & Count Daniel Tromped (CATZ) plus expanded IRL historical pairs using parody names', () => {
    const maskOpinions = getRelationshipOpinionsForNpc('wanderer_allen_mask');
    const trompedOpinions = getRelationshipOpinionsForNpc('wanderer_count_tromped');
    const marioOpinions = getRelationshipOpinionsForNpc('wanderer_mario_amadeus');

    const maskOnTromped = maskOpinions.find((o) => o.targetId === 'wanderer_count_tromped');
    const trompedOnMask = trompedOpinions.find((o) => o.targetId === 'wanderer_allen_mask');

    expect(maskOnTromped).toBeDefined();
    expect(trompedOnMask).toBeDefined();
    expect(maskOnTromped!.opinion).toContain('CATZ');
    expect(trompedOnMask!.opinion).toContain('CATZ');
    // Mario Amadeus should NOT have Allen Mask's CATZ line!
    expect(marioOpinions.some((o) => o.opinion.includes('CATZ'))).toBe(false);

    const allOpinions = Object.values(NPC_RELATIONSHIP_OPINIONS).flat();
    expect(allOpinions.length).toBeGreaterThanOrEqual(65);

    // Ensure no leaked real celebrity/thinker names in relationship dialogue (Aleister Crowley is allowed)
    const forbiddenRealNames = [
      /\bElon Musk\b/i,
      /\bDonald Trump\b/i,
      /\bBill Gates\b/i,
      /\bSam Altman\b/i,
      /\bDario Amodei\b/i,
      /\bJeff Bezos\b/i,
      /\bMark Zuckerberg\b/i,
      /\bSigmund Freud\b/i,
      /\bCarl Jung\b/i,
      /\bWalt Whitman\b/i,
      /\bSalvador Dal[ií]\b/i,
      /\bAlbert Einstein\b/i
    ];
    for (const op of allOpinions) {
      const combined = `${op.targetName} ${op.opinion} ${op.dillonReply}`;
      for (const re of forbiddenRealNames) {
        expect(combined).not.toMatch(re);
      }
    }

    // All 4 speaking French directors keep their unified written French accent in relationship lines,
    // and Jacques Taxi stays pure silent pantomime!
    for (const dirId of [
      'dir_francois_truffe',
      'dir_jean_reblanc',
      'dir_dani_vieille_neuf',
      'dir_duc_croissant'
    ]) {
      const ops = getRelationshipOpinionsForNpc(dirId);
      expect(ops.length).toBeGreaterThanOrEqual(2);
      for (const op of ops) {
        expect(op.opinion, `${dirId} -> ${op.targetId} should retain written French accent`).toMatch(
          /\b(ze|wiz|zat|zis|oui|sacrebleu|mon ami|mon chum|fazzer|très)\b/i
        );
      }
    }
    const taxiOps = getRelationshipOpinionsForNpc('dir_jacques_taxi');
    expect(taxiOps.length).toBeGreaterThanOrEqual(2);
    for (const op of taxiOps) {
      expect(op.opinion).toMatch(/^\*.*\*.*Hmph/i);
    }
  });

  it('6. Title Screen Start button renders All Save Slots Full confirmation when all slots are occupied & unlocks suspended title audio on trusted gesture', () => {
    const memStorage = new Map<string, string>();
    const fakeStorage = {
      getItem: (k: string) => memStorage.get(k) ?? null,
      setItem: (k: string, v: string) => {
        memStorage.set(k, v);
      },
      removeItem: (k: string) => {
        memStorage.delete(k);
      },
      clear: () => memStorage.clear()
    };
    const prevLs = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', { value: fakeStorage, configurable: true });
    try {
      const store = new GameStore();
      // Fill every save slot (the exact state that blocked Start on Chrome!)
      for (const slotId of SAVE_SLOT_IDS) {
        store.saveToSlot(slotId, `Saved ${slotId}`);
      }
      store.setPhase('title');

      let audioRunning = false;
      const sound = {
        ...createMockSound(),
        isAudioRunning: vi.fn(() => audioRunning),
        unlock: vi.fn(() => {
          // Simulates Firefox: suspended on initial page load, transitions to running on click/keydown
        })
      } as unknown as ConstructorParameters<typeof GameUI>[3];

      const root = document.createElement('div');
      const scene = createMockScene();
      new GameUI(root, store, scene, sound);

      // Before trusted gesture, Firefox title screen retries audio unlock on click/keydown
      const unlockCallsInitial = (sound.unlock as ReturnType<typeof vi.fn>).mock.calls.length;
      audioRunning = true;
      window.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect((sound.unlock as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThan(unlockCallsInitial);
      expect(sound.setMode).toHaveBeenCalledWith('streets');

      // Clicking Start when all 6 save slots are full MUST display the confirmation modal right over the Title Screen!
      const startBtn = root.querySelector<HTMLButtonElement>('#btn-start-game');
      expect(startBtn).not.toBeNull();
      startBtn!.click();
      expect(root.textContent).toContain('All Save Slots Are Full');
      expect(root.querySelectorAll('.occupied-slots .item-card')).toHaveLength(6);

      // Clicking Overwrite & Start New Game cleanly enters the game!
      const confirmBtn = root.querySelector<HTMLButtonElement>('[data-action="confirm-new-game-slot"]');
      expect(confirmBtn).not.toBeNull();
      confirmBtn!.click();
      expect(store.state.phase).toBe('exploring_night');
    } finally {
      if (prevLs) Object.defineProperty(globalThis, 'localStorage', prevLs);
    }
  });
});
