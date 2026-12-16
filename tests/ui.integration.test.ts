// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { COLLECTIBLES } from '../src/data/collectibles';
import { COALBUCKET_ZEN_BANTER } from '../src/data/coalbucketZenPool';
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

describe('Toronno Trumping — Full DOM UI Integration Walkthrough', () => {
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

  it('walks through Title Screen, Progressive HUD, Delayed Live-Chat Disbar & Bare Zen Quotes, Grimoire/Tree, Multi-Step NPC Dialogue, Progressive Shops, Poultry Selling & Errands', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    // 1. Clean Spoiler-Free Title Screen -> Start
    expect(root.textContent).toContain('Toronno Trumping');
    expect(root.textContent).not.toContain('Dillon the Acolyte');
    const startBtn = root.querySelector<HTMLButtonElement>('#btn-start-game');
    expect(startBtn).not.toBeNull();
    startBtn!.click();

    expect(store.state.phase).toBe('exploring_night');
    expect(document.querySelector('.inner-thought-caption')?.textContent).toBe(
      'You are Dillon. This is your hometown, Toronno. But what does it all mean?'
    );
    // Phone & Grimoire hidden until Dillon walks/explores & binds his first Arcana
    expect(root.querySelector('[data-action="toggle-phone"]')).toBeNull();
    expect(root.querySelector('[data-action="open-grimoire"]')).toBeNull();

    // 2. Walk 34 steps & organically pick up quests so Phone, Relics, Quests, and Map unlock
    // (Grimoire remains hidden until Dillon binds his 1st Tarot card — compact HUD has no 0/22 or 0/56 spoilers!)
    for (let i = 0; i < 34; i++) store.recordWetStep();
    store.discoverQuest('major_21');
    store.discoverQuest('wands_10');
    store.setActiveQuest('major_21');

    expect(root.querySelector('[data-action="toggle-phone"]')).not.toBeNull();
    expect(root.querySelector('[data-action="open-grimoire"]')).toBeNull();
    expect(root.textContent).not.toContain('0/22');
    expect(root.textContent).not.toContain('0/56');

    // 3. Open Dillon's Phone -> Home Screen -> Disbar -> Delayed Live-Chat with Coalbucket
    root.querySelector<HTMLElement>('[data-action="toggle-phone"]')!.click();
    expect(root.querySelector('.phone-shell')).not.toBeNull();
    expect(root.querySelector('.phone-home-grid')).not.toBeNull();

    root.querySelector<HTMLElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
    expect(root.textContent).toContain('coalbucket');

    // Message Coalbucket about active card -> typing indicator -> delayed response!
    const pesterBtn = root.querySelector<HTMLButtonElement>('[data-action="pester-coalbucket"]');
    expect(pesterBtn).not.toBeNull();
    pesterBtn!.click();
    expect(root.textContent).toContain('coalbucket is typing…');
    expect(root.querySelector('[data-action="cb-reply"]')).toBeNull();

    vi.advanceTimersByTime(1600);
    expect(root.textContent).not.toContain('coalbucket is typing…');
    expect(sound.playDisbarPing).toHaveBeenCalled();

    const replyBtn = root.querySelector<HTMLButtonElement>('[data-action="cb-reply"]');
    expect(replyBtn).not.toBeNull();
    replyBtn!.click();
    expect(root.textContent).toContain('coalbucket is typing…');

    vi.advanceTimersByTime(1600);
    expect(root.textContent).not.toContain('coalbucket is typing…');

    // 4. Bare Zen Master Quote without explanation (delayed typing)
    const firstZen = COALBUCKET_ZEN_BANTER[0];
    root.querySelector<HTMLButtonElement>('[data-action="zen-scold"]')!.click();
    expect(root.textContent).toContain('coalbucket is typing…');

    vi.advanceTimersByTime(1600);
    const screenText = root.querySelector('.phone-screen')!.textContent!;
    expect(screenText).toContain(`“${firstZen.zenQuote}” — ${firstZen.master}`);
    // Bare Zen quote ONLY — zero scolding/explanation paragraph attached!
    expect(screenText).not.toContain(firstZen.coalbucketScold);
    expect(screenText).not.toContain(firstZen.dillonMisread);
    expect(screenText).not.toContain(firstZen.helpfulTip);

    // Switch through GeoMancer, AstralUber, MesmerMeter, SweatShift, Liber Notes via Phone Home
    for (const app of ['geomancer', 'astralu', 'mesmer', 'sweatshift', 'notes']) {
      root.querySelector<HTMLElement>('[data-action="phone-home"]')!.click();
      root.querySelector<HTMLElement>(`[data-action="phone-app"][data-app="${app}"]`)!.click();
      expect(root.querySelector('.phone-screen')!.textContent!.length).toBeGreaterThan(20);
    }
    root.querySelector<HTMLElement>('[data-action="close-phone"]')!.click();
    expect(root.querySelector('.phone-shell')).toBeNull();

    // 5. Progressive Grimoire & Tree of Qabalah unlock once Dillon binds cards
    store.state.collectedCardIds.push('wands_10', 'cups_10', 'swords_10');
    store.setPhase('exploring_night');
    root.querySelector<HTMLElement>('[data-action="open-grimoire"]')!.click();
    // Major tab starts progressively veiled (only active step shown until more cards bound)
    expect(root.querySelectorAll('.tarot-thumb').length).toBeGreaterThanOrEqual(1);
    // Tree of Qabalah tab & Minor Arcana tab are now unlocked!
    root.querySelector<HTMLElement>('[data-action="grimoire-tab"][data-tab="tree"]')!.click();
    expect(root.querySelector('.tree-of-life-svg')).not.toBeNull();
    root.querySelector<HTMLElement>('[data-action="grimoire-tab"][data-tab="minor"]')!.click();
    expect(root.querySelectorAll('.tarot-thumb')).toHaveLength(56);

    const malkuthNode = root.querySelector<SVGElement>('[data-sephirah="10"]');
    expect(malkuthNode).not.toBeNull();
    malkuthNode!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(root.querySelectorAll('.tarot-thumb')).toHaveLength(4); // 4 Tens in Malkuth
    root.querySelector<HTMLElement>('[data-action="close-modal"]')!.click();
    // Reset test cards so bookstore progress 0 test below starts fresh
    store.state.collectedCardIds = [];
    store.setPhase('exploring_night');

    // 6. Progressive 2-Item Initial Bookstore Stock + Midnight Poultry Errands + Poultry Selling (+$14)
    ui.openBookstore('book_queen');
    // At progress 0 (0 cards, 0 books, 0 produce), shop shows ONLY 2 items!
    expect(root.querySelectorAll('[data-action="buy-book"]')).toHaveLength(2);

    // Switch to Poultry & Errands tab and run a Midnight Poultry Errand to earn poultry organically
    root.querySelector<HTMLElement>('[data-action="bookstore-tab"][data-tab="errands"]')!.click();
    root.querySelector<HTMLElement>('[data-action="open-poultry-mission"]')!.click();
    const errandChoice = root.querySelector<HTMLButtonElement>('[data-action="do-poultry-mission"][data-idx="0"]');
    expect(errandChoice).not.toBeNull();
    errandChoice!.click();
    expect(store.state.chickenCount).toBeGreaterThanOrEqual(2);
    expect(sound.playChickenPickup).toHaveBeenCalled();

    // Return to Bookstore -> Sell 1 Poultry (+$14) -> Switch back to Front Table & buy a book
    root.querySelector<HTMLElement>('[data-action="poultry-mission-return"]')!.click();
    const sellBtn = root.querySelector<HTMLButtonElement>('[data-action="sell-poultry"]');
    expect(sellBtn).not.toBeNull();
    sellBtn!.click();
    expect(store.state.dollars).toBe(56);
    expect(sound.playRegisterChime).toHaveBeenCalled();

    root.querySelector<HTMLElement>('[data-action="bookstore-tab"][data-tab="books"]')!.click();
    const buyBookBtn = root.querySelector<HTMLButtonElement>('[data-action="buy-book"]:not([disabled])');
    expect(buyBookBtn).not.toBeNull();
    buyBookBtn!.click();
    expect(store.state.ownedBookIds).toHaveLength(1);
    root.querySelector<HTMLElement>('[data-action="close-modal"]')!.click();

    // 7. Progressive Multi-Step NPC Dialogue: greeting -> Talk -> Share an Insight -> Ask about the Arcana -> Begin Ritual
    for (const item of COLLECTIBLES.slice(0, 6)) {
      store.collectWorldItem(`${item.id}@0`, item.id);
    }
    ui.openNpc('npc_foreman');

    // Stage 1: Calm Greeting only (no riddle choices dumped yet!)
    expect(root.querySelector('[data-action="npc-stage"][data-stage="talk"]')).not.toBeNull();
    expect(root.querySelector('[data-action="npc-stage"][data-stage="cards"]')).not.toBeNull();
    expect(root.querySelector('[data-action="attempt-ritual"]')).toBeNull();

    // Stage 2: Talk -> click topic -> Share an Insight (Dillon gets interrupted!)
    root.querySelector<HTMLElement>('[data-action="npc-stage"][data-stage="talk"]')!.click();
    const topicBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-topic"]');
    expect(topicBtn).not.toBeNull();
    topicBtn!.click();

    const insightBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt"]');
    expect(insightBtn).not.toBeNull();
    expect(insightBtn!.textContent).toContain('Share an Insight');
    insightBtn!.click();
    expect(root.textContent).toContain('1 / 3');
    root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt-next"]')!.click();
    expect(root.textContent).toContain('2 / 3');
    root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt-next"]')!.click();
    expect(root.textContent).toContain('3 / 3');

    expect(store.loadFromStorage()?.patchFlags?.nextInsight_npc_foreman).toBe('foreman_ex_2');

    // Back to Topics -> Back to Greeting -> Stage 3: Ask about the Arcana -> Stage 4: Begin Ritual -> Solve Atu XXI!
    root.querySelector<HTMLElement>('[data-action="npc-interrupt-back"]')!.click();
    root.querySelector<HTMLElement>('[data-action="npc-stage"][data-stage="greeting"]')!.click();
    root.querySelector<HTMLElement>('[data-action="npc-stage"][data-stage="cards"]')!.click();
    expect(root.textContent).toContain('The Universe');

    const beginRitualBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="ritual"]');
    expect(beginRitualBtn).not.toBeNull();
    beginRitualBtn!.click();

    const xxi = store.cardMap.get('major_21')!;
    const correctIdx = xxi.quest.riddleChoices.findIndex((c) => c.correct);
    const choiceBtn = root.querySelector<HTMLButtonElement>(
      `[data-action="attempt-ritual"][data-card="major_21"][data-idx="${correctIdx}"]`
    );
    expect(choiceBtn).not.toBeNull();
    choiceBtn!.click();

    expect(store.state.collectedCardIds).toContain('major_21');
    expect(root.textContent).toContain('Arcana Bound: XXI — The Universe');
    expect(sound.playTarotUnlocked).toHaveBeenCalledWith(true);
    root.querySelector<HTMLElement>('[data-action="close-modal"]')!.click();

    // 8. Progressive Altar Barter (Kensington Wax-Foundry)
    // Early game stays intentionally compact (2 modest items until progress >= 3!)
    for (let i = 0; i < 4; i++) store.logSweatshopShift();
    ui.openAltar('wax_foundry');
    expect(root.querySelectorAll('[data-action="buy-item"]')).toHaveLength(2);
    const buyBtn = root.querySelector<HTMLButtonElement>('[data-action="buy-item"]:not([disabled])');
    expect(buyBtn).not.toBeNull();
    buyBtn!.click();
    expect(sound.playItemPickup).toHaveBeenCalled();
    root.querySelector<HTMLElement>('[data-action="close-modal"]')!.click();

    // 9. Verify Floating World Labels & Minimap Radar updates cleanly
    ui.updateOverlay(
      [
        {
          id: 'bld_citadel',
          text: 'The Citadel',
          sub: 'Click to Enter',
          screenX: 200,
          screenY: 180,
          accent: '#f5c542',
          kind: 'building',
          targetId: 'citadel'
        }
      ],
      -34,
      78
    );
    const labelBtn = root.querySelector<HTMLButtonElement>('.world-label-pill');
    expect(labelBtn).not.toBeNull();
    labelBtn!.click();
    expect(scene.interactByLabel).toHaveBeenCalledWith('building', 'citadel');
    expect(root.querySelector('#mini-radar-slot svg')).not.toBeNull();
  });
});
