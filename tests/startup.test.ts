// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import { SoundEngine } from '../src/audio/SoundEngine';
import { GameUI } from '../src/ui/GameUI';
import { Fallback2DSceneController } from '../src/scene/Fallback2DScene';
import { COLLECTIBLES } from '../src/data/collectibles';
import type { GameSceneController, SceneCallbacks } from '../src/scene/GameSceneController';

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

function createMock2DContext(): CanvasRenderingContext2D {
  return {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    createRadialGradient: vi.fn(() => ({
      addColorStop: vi.fn()
    }))
  } as unknown as CanvasRenderingContext2D;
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

describe('Toronno Trumping — Startup, Spoiler-Free Title, Save/Load & 2D Fallback', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('bootstraps GameStore + SoundEngine + GameUI cleanly on a spoiler-free Title Screen', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore();
    const sound = new SoundEngine();
    const scene = createMockScene();
    new GameUI(root, store, scene, sound);

    expect(store.state.phase).toBe('title');

    // Title and Start button are visible; no Load button on fresh boot
    const startBtn = root.querySelector<HTMLButtonElement>('#btn-start-game');
    expect(startBtn).not.toBeNull();
    expect(startBtn!.textContent?.trim()).toBe('Start');
    expect(root.querySelector('#btn-load-game')).toBeNull();

    // Spoiler-free Title Screen: no lore dump!
    const text = root.textContent ?? '';
    expect(text).toContain('Toronno Trumping');
    expect(text).not.toContain('Dillon the Acolyte');
    expect(text).not.toContain('Sweatshop');
    expect(text).not.toContain('Atu XXI');
    expect(text).not.toContain('Aleister Crowley');
    expect(text).not.toContain('Coalbucket');
    expect(text).not.toContain('Tree of Life');
    expect(text).not.toContain('Citadel');

    sound.dispose();
  });

  it('Start button resets save cleanly, shows the exact intro thought, and hides Phone/Grimoire until Dillon explores', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    // Pre-seed dirty state to prove Start resets cleanly
    const dirty = createInitialSaveState();
    dirty.chickenCount = 9;
    dirty.dollars = 42;
    dirty.collectedCardIds = ['major_21'];
    dirty.ownedBookIds = ['book_art_of_the_trump'];

    const store = new GameStore(dirty);
    const sound = new SoundEngine();
    const scene = createMockScene();
    new GameUI(root, store, scene, sound);

    const startBtn = root.querySelector<HTMLButtonElement>('#btn-start-game');
    expect(startBtn).not.toBeNull();
    startBtn!.click();

    // Clean reset verification
    expect(store.state.phase).toBe('exploring_night');
    expect(store.state.chickenCount).toBe(0);
    expect(store.state.dollars).toBe(42);
    expect(store.state.collectedCardIds).toHaveLength(0);
    expect(store.state.ownedBookIds).toHaveLength(0);
    expect(store.state.ownedProduceIds).toHaveLength(0);

    // Exact intro line displayed in the inner thought caption
    const thought = document.querySelector<HTMLElement>('.inner-thought-caption');
    expect(thought).not.toBeNull();
    expect(thought!.textContent).toBe('You are Dillon. This is your hometown, Toronno. But what does it all mean?');

    // Phone and Grimoire are hidden initially until Dillon walks/explores & binds his 1st card
    expect(root.querySelector('[data-action="toggle-phone"]')).toBeNull();
    expect(root.querySelector('[data-action="open-grimoire"]')).toBeNull();

    // Entering a building reveals Phone, while Grimoire stays hidden until 1st card is bound!
    for (let i = 0; i < 8; i++) {
      store.recordWetStep();
    }
    store.setPlayerPosition(store.state.playerX, store.state.playerZ);
    store.enterBuilding('sweatshop');
    expect(root.querySelector('[data-action="toggle-phone"]')).not.toBeNull();
    expect(root.querySelector('[data-action="open-grimoire"]')).toBeNull();

    // Binding the 1st Tarot card smartly reveals the Grimoire button (with no 0/78 counter)
    store.state.collectedCardIds.push('major_21');
    store.setPhase('exploring_night');
    const grimBtn = root.querySelector<HTMLButtonElement>('[data-action="open-grimoire"]');
    expect(grimBtn).not.toBeNull();
    expect(grimBtn!.textContent).not.toContain('/78');

    sound.dispose();
  });

  it('persists progress through Save Game -> Return to Main Menu -> Load Game via localStorage', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore();
    const sound = new SoundEngine();
    const scene = createMockScene();
    new GameUI(root, store, scene, sound);

    // Start fresh game
    root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
    expect(store.state.phase).toBe('exploring_night');

    // Make organic progress: walk, move position, collect a world chicken item
    for (let i = 0; i < 8; i++) store.recordWetStep();
    store.setPlayerPosition(18, -24);
    const chickenItem = COLLECTIBLES.find((i) => i.category === 'chicken')!;
    store.collectWorldItem(`${chickenItem.id}@0`, chickenItem.id);
    expect(store.state.chickenCount).toBe(1);

    // Open Menu -> Save Game -> Return to Main Menu
    root.querySelector<HTMLElement>('[data-action="open-settings"]')!.click();
    root.querySelector<HTMLElement>('[data-action="save-game-now"]')!.click();
    expect(localStorage.getItem('toronno_trumping_save_v1')).not.toBeNull();

    root.querySelector<HTMLElement>('[data-action="return-main-menu"]')!.click();
    expect(store.state.phase).toBe('title');
    expect(root.querySelector('#btn-load-game')).not.toBeNull();

    // Fresh boot from localStorage -> click Load Game -> verify full state restored!
    const root2 = document.createElement('div');
    document.body.appendChild(root2);
    const restoredStore = new GameStore();
    expect(restoredStore.state.phase).toBe('title');
    expect(restoredStore.hasSavedGame()).toBe(true);

    const sound2 = new SoundEngine();
    const scene2 = createMockScene();
    new GameUI(root2, restoredStore, scene2, sound2);

    const loadBtn = root2.querySelector<HTMLButtonElement>('#btn-load-game');
    expect(loadBtn).not.toBeNull();
    loadBtn!.click();

    expect(restoredStore.state.phase).toBe('exploring_night');
    expect(restoredStore.state.playerX).toBe(18);
    expect(restoredStore.state.playerZ).toBe(-24);
    expect(restoredStore.state.chickenCount).toBe(1);
    expect(restoredStore.state.totalStepsInBlood).toBe(8);
    expect(restoredStore.state.collectedWorldSpawnKeys).toContain(`${chickenItem.id}@0`);
    expect(scene2.teleportExterior).toHaveBeenCalledWith(18, -24);

    sound.dispose();
    sound2.dispose();
  });

  it('constructs and runs Fallback2DSceneController cleanly when WebGL is unavailable', () => {
    const mockCtx = createMock2DContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(mockCtx as unknown as never);

    let scheduledRaf: FrameRequestCallback | null = null;
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      scheduledRaf = cb;
      return 101;
    });
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    const container = document.createElement('div');
    document.body.appendChild(container);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const sound = new SoundEngine();

    const callbacks: SceneCallbacks = {
      onInteractNpc: vi.fn(),
      onInteractAltar: vi.fn(),
      onInteractBookstore: vi.fn(),
      onInteractProduce: vi.fn(),
      onInteractThelema: vi.fn(),
      onBookstoreSigh: vi.fn(),
      onAmbientThought: vi.fn(),
      onThelemaGatheringSpawned: vi.fn(),
      onEnterBuilding: vi.fn(),
      onExitBuilding: vi.fn(),
      onNearbyPrompt: vi.fn(),
      onOverlayTick: vi.fn()
    };

    const fallback = new Fallback2DSceneController(container, store, sound, callbacks);

    expect(container.querySelector('canvas')).not.toBeNull();
    expect(callbacks.onOverlayTick).toHaveBeenCalled();
    expect(mockCtx.fillRect).toHaveBeenCalled();
    expect(scheduledRaf).not.toBeNull();

    // Exercise core Fallback2DSceneController lifecycle & interactions
    fallback.teleportExterior(-34, 78);
    expect(store.state.playerX).toBe(-34);
    expect(store.state.playerZ).toBe(78);

    fallback.interactByLabel('npc', 'npc_foreman');
    expect(callbacks.onInteractNpc).toHaveBeenCalledWith('npc_foreman');

    // Use Sweatshop (unlocked from start) for generic fallback enter/altar/exit checks; Citadel lock is tested separately
    fallback.interactByLabel('building', 'sweatshop');
    expect(store.state.currentBuildingId).toBe('sweatshop');
    expect(callbacks.onEnterBuilding).toHaveBeenCalledWith('sweatshop');

    // Run one more animation frame while indoors
    scheduledRaf!(16);
    expect(callbacks.onOverlayTick).toHaveBeenCalledTimes(2);

    fallback.interactByLabel('altar', 'sweatshop');
    expect(callbacks.onInteractAltar).toHaveBeenCalledWith('sweatshop');

    fallback.interactByLabel('exit', 'sweatshop');
    expect(store.state.currentBuildingId).toBeNull();
    expect(callbacks.onExitBuilding).toHaveBeenCalled();

    fallback.syncProgressVisuals();
    fallback.startBurningFinale();
    scheduledRaf!(32);

    fallback.dispose();
    expect(cancelSpy).toHaveBeenCalledWith(101);
    sound.dispose();
  });
});
