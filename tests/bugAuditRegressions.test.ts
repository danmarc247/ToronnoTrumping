/**
 * @vitest-environment jsdom
 */
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GameStore, createInitialSaveState, normalizeSaveState } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { renderExtendedPhoneAppScreen, createInitialPhoneAppsState } from '../src/ui/PhoneAppsRenderer';
import { ThelemaGatheringSim } from '../src/scene/ThelemaSimulation';
import { Fallback2DSceneController } from '../src/scene/Fallback2DScene';
import { SoundEngine, GOTHIC_SUBTLE_SFX } from '../src/audio/SoundEngine';
import { GuitarSampleDeck, GUITAR_SAMPLE_TRACKS } from '../src/audio/GuitarSampleDeck';
import { FREESOUND_GOTHIC_CLIPS } from '../src/audio/freesoundGothicManifest';
import { EERIE_SFX_CATALOG } from '../src/audio/EerieSfxBank';
import { MODEL_SLOT_PATHS } from '../src/scene/ModelRegistry';
import { resolveAssetUrl } from '../src/utils/assetUrl';
import { applyTofuHtml, applyTofuText } from '../src/utils/tofuFilter';
import {
  BUILDINGS,
  DISTRICTS,
  PLAYER_START_POS,
  SPECIAL_BUILDINGS,
  TREE_OF_LIFE_POS,
  WORLD_BOUNDS,
  getBuildingById,
  getBuildingDoorPosition
} from '../src/data/worldMap';
import { NPCS } from '../src/data/npcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { COLLECTIBLES } from '../src/data/collectibles';
import { getDaytimeConversationForNpc } from '../src/data/daytimeMundaneDialogues';
import { SECRET_QUESTS, SECRET_WORLD_ENTITIES, getSecretQuestById } from '../src/data/secretQuests';
import { ALLEY_MARGINALIA, MARGINALIA_VARIANT_TEXTS, PAYPHONE_SPOTS } from '../src/data/toronnoFeatures';
import { BOOKSTORES, EDGY_BOOKS, ORGANIC_PRODUCE, PRODUCE_SHOPS, THELEMA_GATHERING_SPOTS } from '../src/data/shopsAndEvents';
import { EXTRA_BOOKSTORES, EXTRA_EDGY_BOOKS } from '../src/data/bookstoreExpanded';
import { EXTRA_ORGANIC_PRODUCE } from '../src/data/streetVignettesExpanded';
import { CROWLEY_SALON_NPCS, PARLOUR_BUILDINGS } from '../src/data/crowleySalonNpcs';
import { NEIGHBOURHOOD_HOUSES } from '../src/data/extraEnterableBuildings';
import { INDOOR_RESIDENTS } from '../src/data/indoorResidents';
import { SLOP_TORONTO_LANDMARKS } from '../src/data/slopTorontoSkyline';
import type { GameSceneController } from '../src/scene/GameSceneController';

function createMockScene(): GameSceneController {
  return {
    syncProgressVisuals: vi.fn(),
    startBurningFinale: vi.fn(),
    cancelBurningFinale: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    syncLoadedSavePosition: vi.fn(),
    teleportExterior: vi.fn(),
    walkToPoint: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    interactByLabel: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    triggerThelemaGatheringNow: vi.fn(() => ({ name: 'Queen & Yonge Lodge', x: 26, z: 10 })),
    getThelemaSim: vi.fn(() => new ThelemaGatheringSim()),
    setLowPerformanceMode: vi.fn(),
    applyGraphicsQuality: vi.fn(),
    setDialogZoom: vi.fn(),
    getFps: vi.fn(() => 60),
    getPerformanceStats: vi.fn(() => ({
      fps: 60,
      frameMs: 16.7,
      drawCalls: 25,
      triangles: 12000,
      geometries: 80,
      textures: 18,
      programs: 6,
      pixelRatio: 1,
      heapMb: 48,
      textureQuality: 'medium',
      detailQuality: 'medium',
      location: 'Toronno Streets'
    })),
    dispose: vi.fn()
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
    playUiClick: vi.fn(),
    playGothicCue: vi.fn(),
    playChickenPickup: vi.fn(),
    playItemPickup: vi.fn(),
    playDisbarPing: vi.fn(),
    playTarotUnlocked: vi.fn(),
    playTreeErupt: vi.fn(),
    playRitualHum: vi.fn(),
    playDoorTransition: vi.fn(),
    playFireBurst: vi.fn(),
    playRegisterChime: vi.fn(),
    playBeerClink: vi.fn(),
    playImmaculateLadyCandle: vi.fn(),
    playBookstoreSigh: vi.fn(),
    playCatMeow: vi.fn(),
    playMouseSqueak: vi.fn(),
    playCrowCaw: vi.fn(),
    playProfessorGibberish: vi.fn(),
    cycleStreetMood: vi.fn(() => 'Mood A'),
    prevStreetMood: vi.fn(() => 'Mood B'),
    getCurrentStreetMood: vi.fn(() => 'Mood A'),
    getStreetMoodCount: vi.fn(() => 10)
  } as unknown as SoundEngine;
}

function createMockAudioContext() {
  const makeParam = () => ({
    value: 1,
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    setTargetAtTime: vi.fn(),
    cancelScheduledValues: vi.fn()
  });
  const oscNodes: { start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn> }[] = [];
  return {
    state: 'running' as AudioContextState,
    currentTime: 10,
    sampleRate: 44100,
    destination: {},
    resume: vi.fn(async () => {}),
    close: vi.fn(async () => {}),
    decodeAudioData: vi.fn(async () => ({
      numberOfChannels: 1,
      length: 4410,
      duration: 0.1,
      sampleRate: 44100,
      getChannelData: vi.fn(() => new Float32Array(4410))
    })),
    createGain: vi.fn(() => ({ gain: makeParam(), connect: vi.fn(), disconnect: vi.fn() })),
    createBiquadFilter: vi.fn(() => ({
      type: 'lowpass',
      frequency: makeParam(),
      Q: makeParam(),
      gain: makeParam(),
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createWaveShaper: vi.fn(() => ({
      curve: null as Float32Array | null,
      oversample: 'none',
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createDelay: vi.fn(() => ({
      delayTime: makeParam(),
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createDynamicsCompressor: vi.fn(() => ({
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createConvolver: vi.fn(() => ({ buffer: null, connect: vi.fn(), disconnect: vi.fn() })),
    createBuffer: vi.fn((channels: number, length: number) => ({
      numberOfChannels: channels,
      length,
      duration: length / 44100,
      getChannelData: vi.fn(() => new Float32Array(length))
    })),
    createBufferSource: vi.fn(() => ({
      buffer: null,
      loop: false,
      playbackRate: makeParam(),
      connect: vi.fn(),
      disconnect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      onended: null as null | (() => void)
    })),
    createOscillator: vi.fn(() => {
      const node = {
        type: 'sine',
        frequency: makeParam(),
        connect: vi.fn(),
        disconnect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
        onended: null as null | (() => void)
      };
      oscNodes.push(node);
      return node;
    }),
    _oscNodes: oscNodes
  };
}

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    }
  };
}

describe('Bug Audit Regressions & Runtime Invariants', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
    document.body.innerHTML = '';
    document.body.className = '';
  });

  it('enforces organic produce prerequisite and real choice index for secret_yorkie oath choices', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());
    const yorkie = getSecretQuestById('secret_yorkie')!;

    ui.openWanderer(yorkie.giverNpcId);
    while (root.querySelector('[data-action="wanderer-beat-next"]')) {
      root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
    }
    root.querySelector<HTMLButtonElement>('[data-action="wanderer-stage"][data-stage="secret"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="secret-accept"][data-secret="secret_yorkie"]')!.click();

    // Without organic produce, oath choices MUST NOT bypass produceCost; completion button shows needed produce
    expect(root.querySelectorAll('[data-action="secret-oath-choice"]')).toHaveLength(0);
    expect(root.textContent).toContain('organic produce');

    root.querySelector<HTMLButtonElement>('[data-action="secret-complete"][data-secret="secret_yorkie"]')!.click();
    expect(store.getSecretQuestStatus('secret_yorkie')).toBe('active');
    expect(store.state.ownedBookIds).not.toContain(yorkie.rewardBook.id);

    // Once 1 organic produce is owned, oath choices render with distinct non-solemn indices 1 and 2
    store.state.dollars = 100;
    const buyRes = store.buyOrganicProduce(ORGANIC_PRODUCE[0].id);
    expect(buyRes.ok).toBe(true);
    ui.render();

    const choiceButtons = root.querySelectorAll<HTMLButtonElement>('[data-action="secret-oath-choice"]');
    expect(choiceButtons).toHaveLength(3);

    // Clicking wrong choice index 1 evaluates choice 1 (must NOT evaluate index 0 or grant book)
    choiceButtons[1].click();
    expect(store.getSecretQuestStatus('secret_yorkie')).toBe('active');
    expect(store.state.ownedBookIds).not.toContain(yorkie.rewardBook.id);
    expect(root.textContent).toContain(yorkie.oathChoices![1].npcReply);

    // Clicking wrong choice index 2 evaluates choice 2 cleanly without passing
    root.querySelectorAll<HTMLButtonElement>('[data-action="secret-oath-choice"]')[2].click();
    expect(store.getSecretQuestStatus('secret_yorkie')).toBe('active');
    expect(root.textContent).toContain(yorkie.oathChoices![2].npcReply);

    // Solemn oath index 0 completes secret_yorkie cleanly and awards Liber Terrior
    root.querySelectorAll<HTMLButtonElement>('[data-action="secret-oath-choice"]')[0].click();
    expect(store.getSecretQuestStatus('secret_yorkie')).toBe('completed');
    expect(store.state.ownedBookIds).toContain(yorkie.rewardBook.id);
  });

  it('opens exact daytime mundane topics via data-tidx and resets daytimeTopicIdx on *-daytime-next for both NPCs and wanderers', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.setPhase('modern_toronto');
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    // Core NPC path
    const npc = NPCS[0];
    const conv0 = getDaytimeConversationForNpc(npc.id, 0);
    ui.openNpc(npc.id);
    const npcTopicBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="npc-daytime-topic"]');
    expect(npcTopicBtns).toHaveLength(conv0.topics.length);

    npcTopicBtns[2].click();
    expect(root.textContent).toContain(conv0.topics[2].npcLine);
    expect(root.textContent).toContain(conv0.topics[2].dillonReply);
    expect(root.textContent).not.toContain(conv0.topics[0].npcLine);

    root.querySelector<HTMLButtonElement>('[data-action="npc-daytime-next"]')!.click();
    const conv1 = getDaytimeConversationForNpc(npc.id, 1);
    expect(root.textContent).toContain(conv1.greeting);
    expect(root.querySelectorAll('[data-action="npc-daytime-topic"]')).toHaveLength(conv1.topics.length);

    // Wanderer path
    const wanderer = EXTRA_WANDERERS[0];
    const wConv0 = getDaytimeConversationForNpc(wanderer.id, 0);
    ui.openWanderer(wanderer.id);
    const wTopicBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="wanderer-daytime-topic"]');
    wTopicBtns[1].click();
    expect(root.textContent).toContain(wConv0.topics[1].npcLine);
    expect(root.textContent).toContain(wConv0.topics[1].dillonReply);

    root.querySelector<HTMLButtonElement>('[data-action="wanderer-daytime-next"]')!.click();
    const wConv1 = getDaytimeConversationForNpc(wanderer.id, 1);
    expect(root.textContent).toContain(wConv1.greeting);
    expect(root.querySelectorAll('[data-action="wanderer-daytime-topic"]')).toHaveLength(wConv1.topics.length);
  });

  it('clamps Tutorial Field Guide page strictly to 0..2 so tip navigation stays responsive', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    new GameUI(root, store, createMockScene(), createMockSound());

    root.querySelector<HTMLButtonElement>('[data-action="open-tutorial"]')!.click();
    // Click chapter 3 (page 2) then exhaust tips to reach last tip (Tip 3 of 3)
    root.querySelector<HTMLButtonElement>('[data-action="tutorial-page"][data-page="2"]')!.click();
    expect(root.textContent).toContain('Chapter 3 of 3');
    root.querySelector<HTMLButtonElement>('[data-action="tutorial-tip-next"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="tutorial-tip-next"]')!.click();
    expect(root.textContent).toContain('Tip 3 of 3');

    // Out-of-bounds data-page should clamp to Chapter 3 (page 2)
    const chBtn = root.querySelector<HTMLButtonElement>('[data-action="tutorial-page"][data-page="2"]')!;
    chBtn.dataset.page = '99';
    chBtn.click();
    expect(root.textContent).toContain('Chapter 3 of 3');

    // Clicking back from Chapter 3 Tip 1 immediately returns to Chapter 2 Tip 3
    root.querySelector<HTMLButtonElement>('[data-action="tutorial-tip-prev"]')!.click();
    expect(root.textContent).toContain('Chapter 2 of 3');
    expect(root.textContent).toContain('Tip 3 of 3');
  });

  it('prevents locked Major Arcana from hijacking activeQuestCardId via NPC stage, card selection, track-card, or Coalbucket ask', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    // At game start, major_21 is unlocked (step 1); major_1 is locked (step 21)
    expect(store.checkRitualRequirements('major_1').blockedByMajorOrder).toBe(true);
    expect(store.state.activeQuestCardId).toBeNull();

    // Visiting Tahuti (citadel, guards major_1) & viewing cards must not mark major_1 as activeQuestCardId
    ui.openNpc('npc_tahuti');
    root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="cards"]')!.click();
    expect(store.state.activeQuestCardId).not.toBe('major_1');

    // Selecting locked Major tab shows redirect text without setting activeQuestCardId to major_1
    const lockedTab = root.querySelector<HTMLButtonElement>('[data-action="npc-select-quest"][data-card="major_1"]');
    if (lockedTab) {
      lockedTab.click();
      expect(store.state.activeQuestCardId).not.toBe('major_1');
    }

    // Track-card button clicked on a Wanderer whose relatedArcanaId is locked redirects beacon to unlocked nextMajor (major_21)
    const empressWanderer = EXTRA_WANDERERS.find((w) => w.relatedArcanaId === 'major_3')!;
    ui.openWanderer(empressWanderer.id);
    while (root.querySelector('[data-action="wanderer-beat-next"]')) {
      root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
    }
    root.querySelector<HTMLButtonElement>('[data-action="wanderer-stage"][data-stage="theory"]')!.click();
    while (root.querySelector('[data-action="wanderer-beat-next"]')) {
      root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
    }
    root.querySelector<HTMLButtonElement>('[data-action="track-card"][data-card="major_3"]')!.click();
    expect(store.state.activeQuestCardId).toBe('major_21');

    // Visiting Foreman (guards unlocked major_21) tracks major_21 properly
    ui.openNpc('npc_foreman');
    root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="cards"]')!.click();
    expect(store.state.activeQuestCardId).toBe('major_21');
  });

  it('resets all transient UI state cleanly across reset-save and save-slot loads', () => {
    const root = document.createElement('div');
    const canvas = document.createElement('canvas');
    document.body.append(canvas, root);

    const store = new GameStore(createInitialSaveState());
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
    store.state.dollars = 200;
    store.state.totalStepsInBlood = 2;
    store.state.collectedCardIds = [store.minorCards[0].id];
    ui.render();

    // Save clean baseline in slot 1 (with totalStepsInBlood < 5 so .controls-hint visibility proves worldClickCount resets)
    store.saveToSlot('slot_1');

    // Pollute transient UI state: 3 world clicks (hides .controls-hint), tomato misery, open phone
    for (let i = 0; i < 3; i++) {
      canvas.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    }
    expect(root.querySelector('.controls-hint')).toBeNull();
    const tomato = ORGANIC_PRODUCE.find((p) => p.isTomato)!;
    (ui as unknown as { modal: { kind: 'produce'; produceId: string; tab: 'browse' | 'basket' | 'trade'; basketIds: string[]; checkoutSummary: null; feedback: null; tomatoSpecialId: string | null } }).modal = {
      kind: 'produce',
      produceId: PRODUCE_SHOPS[0].id,
      tab: 'browse',
      basketIds: [],
      checkoutSummary: null,
      feedback: null,
      tomatoSpecialId: tomato.id
    };
    ui.render();
    root.querySelector<HTMLButtonElement>(`[data-action="produce-toggle-basket"][data-produce="${tomato.id}"]`)!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-tab"][data-tab="basket"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-checkout"][data-mode="cash"]')!.click();
    expect(root.textContent).toContain('Tomato Misery');
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    expect(root.querySelector('.phone-shell')).not.toBeNull();

    // Load slot 1 via Settings -> Saves -> Load -> phone, modal, worldClickCount, tomatoMisery, and burningFinale reset cleanly
    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="open-saves"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="load-slot"][data-slot="slot_1"]')!.click();
    expect(root.querySelector('.phone-shell')).toBeNull();
    expect(root.querySelector('.modal-box')).toBeNull();
    expect(root.querySelector('.controls-hint')).not.toBeNull();
    expect(scene.cancelBurningFinale).toHaveBeenCalled();

    // Confirm tomatoMiseryActive flag was cleared on slot load
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    expect(root.textContent).not.toContain('Tomato Misery');
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();

    // Reset via debug -> worldClickCount reset so fresh controls-hint is visible again AND debug re-hides
    canvas.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    canvas.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    canvas.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    for (let i = 0; i < 3; i++) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    }
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="arcana"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="reset-save"]')!.click();
    expect(root.querySelector('.controls-hint')).not.toBeNull();
    expect(root.querySelector('[data-action="open-debug"]')).toBeNull();
  });

  it('displays dynamic Payphone/Marginalia counts in Liber Notes Journal and accurate Professor hints across every phase', () => {
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ps = createInitialPhoneAppsState();

    // Check Liber Notes Journal totals match actual data lengths (6 payphones, 44 chalk marginalia)
    ps.notesTab = 'journal';
    const journalHtml = renderExtendedPhoneAppScreen('notes', store, ps);
    expect(journalHtml).toContain(`/${PAYPHONE_SPOTS.length}`);
    expect(journalHtml).toContain(`/${ALLEY_MARGINALIA.length}`);
    expect(journalHtml).not.toContain('/12');

    // Check Professor Mark S. Com-Pleted warns when aspects are met but poultry cost is missing
    ps.phoneCallView = 'professor';
    const birdCard = store.majorCards.find((c) => (c.quest.chickenCost ?? 0) > 0)!;
    expect(birdCard).toBeDefined();
    for (const c of store.majorCards) {
      if (c.mainOrder! < birdCard.mainOrder!) {
        store.state.collectedCardIds.push(c.id);
      }
    }
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((_, idx) => store.collectWorldItem(`${item.id}@${idx}`, item.id));
    }
    store.state.chickenCount = 0;
    const poultryWarnHtml = renderExtendedPhoneAppScreen('phone_call', store, ps);
    expect(poultryWarnHtml).toContain('more poultry');
    expect(poultryWarnHtml).not.toContain('Your occult aspects are ready right now!');

    // Tree awakened phase (all 22 Majors collected, < 78 total)
    store.debugTriggerAll22Majors();
    const treeHtml = renderExtendedPhoneAppScreen('phone_call', store, ps);
    expect(treeHtml).toContain('All 22 Major Arcana Bound!');

    // Burning finale phase (78/78 collected, before modern_toronto)
    store.debugTriggerTrueEnding(false);
    const burningHtml = renderExtendedPhoneAppScreen('phone_call', store, ps);
    expect(burningHtml).toContain('All 78 Arcana Bound');
    expect(burningHtml).toContain('Daybreak');

    // Modern Toronto phase
    store.debugTriggerTrueEnding(true);
    const dayHtml = renderExtendedPhoneAppScreen('phone_call', store, ps);
    expect(dayHtml).toContain('The Great Work Is Complete!');
  });

  it('applies applyTofuHtml safely across untagged leading/trailing text while preserving tags and Settings label', () => {
    const raw =
      'Chicken soup <button data-action="buy-chicken" class="chicken-btn">Buy Poultry (🍗 2)</button> and hen stew';
    const filtered = applyTofuHtml(raw, true);
    expect(filtered).toContain('Tofu soup');
    expect(filtered).toContain('and tofu slab stew');
    expect(filtered).toContain('Buy Tofu (🌱 2)');
    expect(filtered).toContain('data-action="buy-chicken"');
    expect(filtered).toContain('class="chicken-btn"');

    // Unwrapped plain string works identically to applyTofuText
    expect(applyTofuHtml('raw chicken drumstick 🍗', true)).toBe(
      applyTofuText('raw chicken drumstick 🍗', true)
    );

    // Settings revert label stays intact
    const settingsHtml = '<div class="title">Remove chicken references</div><span>chicken</span>';
    const filteredSettings = applyTofuHtml(settingsHtml, true);
    expect(filteredSettings).toContain('Remove chicken references');
    expect(filteredSettings).toContain('<span>tofu</span>');
  });

  it('keeps tomato produce penalties & Night Stamp rewards consistent between GameStore and GameUI', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.dollars = 400;
    store.state.organicNourishment = 80;
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    const tomatoes = ORGANIC_PRODUCE.filter((p) => p.isTomato);
    expect(tomatoes.length).toBeGreaterThanOrEqual(2);

    // Direct store purchase on tomato drops nourishment by 24 (NOT +38!)
    const directRes = store.buyOrganicProduce(tomatoes[0].id);
    expect(directRes.ok).toBe(true);
    expect(directRes.message).toContain('Tomato Misery');
    expect(store.getOrganicNourishment()).toBe(56);

    // UI tomato purchase drops nourishment further, triggers Night Stamp card on 3rd purchase, and green produce clears misery
    const nonTomato = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE].filter((p) => !p.isTomato);
    expect(store.buyEdgyBook(EDGY_BOOKS[0].id).ok).toBe(true); // 2nd stamp
    ui.openProduceShop(PRODUCE_SHOPS[0].id);
    // Open produce modal with second tomato special and check out via the new Basket & Checkout flow
    (ui as unknown as { modal: { kind: 'produce'; produceId: string; tab: 'browse' | 'basket' | 'trade'; basketIds: string[]; checkoutSummary: null; feedback: null; tomatoSpecialId: string | null } }).modal = {
      kind: 'produce',
      produceId: PRODUCE_SHOPS[0].id,
      tab: 'browse',
      basketIds: [],
      checkoutSummary: null,
      feedback: null,
      tomatoSpecialId: tomatoes[1].id
    };
    ui.render();

    const tomatoBtn = root.querySelector<HTMLButtonElement>(`[data-action="produce-toggle-basket"][data-produce="${tomatoes[1].id}"]`);
    expect(tomatoBtn).not.toBeNull();
    tomatoBtn!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-tab"][data-tab="basket"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-checkout"][data-mode="cash"]')!.click(); // 3rd total item -> stamps === 3!
    expect(store.getOrganicNourishment()).toBe(32);
    expect(document.body.textContent).toContain('Night Stamp Card');

    // Buying normal green produce via basket clears Tomato Misery
    root.querySelector<HTMLButtonElement>('[data-action="produce-tab"][data-tab="browse"]')!.click();
    const greenBtn = root.querySelector<HTMLButtonElement>(`[data-action="produce-toggle-basket"][data-produce="${nonTomato[0].id}"]`) ??
      root.querySelector<HTMLButtonElement>('[data-action="produce-toggle-basket"][data-produce="__staple_greens__"]');
    if (greenBtn) {
      greenBtn.click();
      root.querySelector<HTMLButtonElement>('[data-action="produce-tab"][data-tab="basket"]')!.click();
      root.querySelector<HTMLButtonElement>('[data-action="produce-checkout"][data-mode="cash"]')!.click();
      expect(store.getOrganicNourishment()).toBe(70);
      expect(root.textContent).toContain('Tomato Misery cleared');
    }
  });

  it('normalizes stale activeQuestCardId, activeSecretQuestId, and non-finite numeric fields safely', () => {
    const normalized = normalizeSaveState({
      version: 1,
      phase: 'exploring_night',
      playerX: Number.NaN,
      playerZ: 9999,
      chickenCount: Number.NaN,
      dollars: -50,
      organicNourishment: Number.POSITIVE_INFINITY,
      collectedCardIds: ['major_21'],
      activeQuestCardId: 'major_21',
      completedSecretQuestIds: ['secret_tdot'],
      activeSecretQuestId: 'secret_tdot'
    });
    expect(normalized).not.toBeNull();
    if (!normalized) throw new Error('Expected normalized SaveState');

    expect(Number.isFinite(normalized.playerX)).toBe(true);
    expect(normalized.playerZ).toBeLessThanOrEqual(WORLD_BOUNDS.lakeStartZ - 3);
    expect(normalized.chickenCount).toBe(0);
    expect(normalized.dollars).toBe(0);
    expect(normalized.organicNourishment).toBe(68);
    expect(normalized.activeQuestCardId).toBeNull();
    expect(normalized.activeSecretQuestId).toBeNull();

    const store = new GameStore(normalized);
    const req = store.checkRitualRequirements('major_20');
    expect(Number.isFinite(req.missingChicken)).toBe(true);
  });

  it('guards SoundEngine null/muted/suspended playback, track preview, and MIDI interlude mood switching', () => {
    // Without window.AudioContext, SoundEngine must no-op cleanly everywhere
    const soundNoWebAudio = new SoundEngine();
    expect(() => soundNoWebAudio.playProfessorGibberish()).not.toThrow();
    expect(soundNoWebAudio.playGuitarTrackByIndex(0)).toBeNull();
    expect(typeof soundNoWebAudio.cycleStreetMood()).toBe('string');

    const mockCtx = createMockAudioContext();
    vi.stubGlobal('AudioContext', vi.fn(() => mockCtx));
    const sound = new SoundEngine();

    // Calling gibberish before unlock() (null ctx) safely no-ops
    expect(() => sound.playProfessorGibberish()).not.toThrow();
    expect(mockCtx._oscNodes.length).toBe(0);

    sound.unlock();
    sound.setMode('streets');
    sound.setVolumes(0.7, 0.7, false);

    // Muted blocks gibberish allocation
    sound.setVolumes(0.7, 0.7, true);
    const oscBeforeMute = mockCtx._oscNodes.length;
    sound.playProfessorGibberish();
    expect(mockCtx._oscNodes.length).toBe(oscBeforeMute);

    // Unmuted running context plays gibberish syllables
    sound.setVolumes(0.7, 0.7, false);
    sound.playProfessorGibberish();
    expect(mockCtx._oscNodes.length).toBe(oscBeforeMute + 8);

    // Track audition and mood switching work cleanly without throwing
    const playedTitle = sound.playGuitarTrackByIndex(2);
    expect(playedTitle).toBe(GUITAR_SAMPLE_TRACKS[2].title);
    expect(sound.cycleStreetMood().length).toBeGreaterThan(0);
    expect(sound.prevStreetMood().length).toBeGreaterThan(0);

    const deck = new GuitarSampleDeck();
    expect(deck.isRunning()).toBe(false);
    sound.dispose();
    vi.unstubAllGlobals();
  });

  it('enforces Citadel lock and cleans up listeners in Fallback2DSceneController', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const ctxSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue({
        clearRect: vi.fn(),
        fillRect: vi.fn(),
        strokeRect: vi.fn(),
        beginPath: vi.fn(),
        arc: vi.fn(),
        fill: vi.fn(),
        stroke: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 1
      } as unknown as never);
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(1);
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    const onCitadelSealed = vi.fn();
    const onEnterBuilding = vi.fn();
    const store = new GameStore(createInitialSaveState());
    store.startGame();

    const fallback = new Fallback2DSceneController(container, store, createMockSound(), {
      onInteractNpc: vi.fn(),
      onInteractAltar: vi.fn(),
      onEnterBuilding,
      onExitBuilding: vi.fn(),
      onCitadelSealed,
      onNearbyPrompt: vi.fn()
    });

    // Citadel blocked while sealed
    fallback.interactByLabel('building', 'citadel');
    expect(onCitadelSealed).toHaveBeenCalledTimes(1);
    expect(onEnterBuilding).not.toHaveBeenCalled();
    expect(store.state.currentBuildingId).toBeNull();

    // bypassLock permits Debug/test entry
    fallback.enterBuildingScene('citadel', true, undefined, true);
    expect(store.state.currentBuildingId).toBe('citadel');

    fallback.dispose();
    expect(cancelSpy).toHaveBeenCalledWith(1);

    ctxSpy.mockRestore();
    rafSpy.mockRestore();
    cancelSpy.mockRestore();
  });

  it('verifies resolveAssetUrl across subpath, root, relative, and custom schemes and ensures every public asset exists on disk', () => {
    expect(resolveAssetUrl('/models/dillon.glb', './')).toBe('./models/dillon.glb');
    expect(resolveAssetUrl('./textures/polyhaven/tree_of_life_bark.jpg', '/toronno-trumping/')).toBe(
      '/toronno-trumping/textures/polyhaven/tree_of_life_bark.jpg'
    );
    expect(resolveAssetUrl('/audio/guitar-samples/guitar_01_nylon_nocturne.mp3', '/toronno-trumping')).toBe(
      '/toronno-trumping/audio/guitar-samples/guitar_01_nylon_nocturne.mp3'
    );
    expect(resolveAssetUrl('app://toronno/models/dillon.glb', '/toronno-trumping/')).toBe(
      'app://toronno/models/dillon.glb'
    );

    const rootDir = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));
    const publicRoot = path.join(rootDir, 'public');
    const missing: string[] = [];

    const checkRel = (rawUrl: string, label: string) => {
      const clean = rawUrl.replace(/^(?:\.\/)+/, '').replace(/^\/+/, '');
      if (!fs.existsSync(path.join(publicRoot, clean))) {
        missing.push(`${label}: ${rawUrl}`);
      }
    };

    for (const [slot, p] of Object.entries(MODEL_SLOT_PATHS)) {
      checkRel(p, `model:${slot}`);
    }
    for (const tr of GUITAR_SAMPLE_TRACKS) {
      checkRel(tr.url, `guitar:${tr.title}`);
    }
    for (const [cue, spec] of Object.entries(GOTHIC_SUBTLE_SFX)) {
      checkRel(spec.url, `gothic_sfx:${cue}`);
    }
    for (const fsClip of FREESOUND_GOTHIC_CLIPS) {
      checkRel(fsClip.url, `freesound:${fsClip.id}`);
    }
    for (const [cat, list] of Object.entries(EERIE_SFX_CATALOG)) {
      for (const clip of list) {
        const rel = clip.url ?? `/sfx/eerie/${clip.file}`;
        checkRel(rel, `eerie:${cat}:${clip.id}`);
      }
    }

    expect(missing).toEqual([]);
  });

  it('audits cross-references & bounds for secret quests, payphones, marginalia, parlours, neighbourhood houses, and indoor residents', () => {
    const issues: string[] = [];
    const districtIds = new Set<string>(DISTRICTS.map((d) => d.id));
    const wandererIds = new Set(EXTRA_WANDERERS.map((w) => w.id));
    const allBuildings = [...BUILDINGS, ...SPECIAL_BUILDINGS, ...PARLOUR_BUILDINGS, ...NEIGHBOURHOOD_HOUSES];
    const bookIds = new Set([...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS].map((b) => b.id));

    expect(BUILDINGS).toHaveLength(14);
    expect(PARLOUR_BUILDINGS).toHaveLength(8);
    expect(NEIGHBOURHOOD_HOUSES).toHaveLength(20);
    expect(CROWLEY_SALON_NPCS).toHaveLength(16);
    expect(SECRET_QUESTS).toHaveLength(5);

    // Static architectural colliders matching ToronnoWorld.ts (buildings, shops, skyline landmarks, static monuments)
    const buildingColliders = [
      ...BUILDINGS.map((b) => ({
        id: b.id,
        minX: b.x - b.width / 2 - 0.5,
        maxX: b.x + b.width / 2 + 0.5,
        minZ: b.z - b.depth / 2 - 0.5,
        maxZ: b.z + b.depth / 2 + 0.5
      })),
      ...SPECIAL_BUILDINGS.filter((b) => b.id === 'dillon_bookstore').map((b) => ({
        id: b.id,
        minX: b.x - b.width / 2 - 0.1,
        maxX: b.x + b.width / 2 + 0.1,
        minZ: b.z - b.depth / 2 - 0.1,
        maxZ: b.z + b.depth / 2 + 0.1
      })),
      ...[...PARLOUR_BUILDINGS, ...NEIGHBOURHOOD_HOUSES].map((b) => ({
        id: b.id,
        minX: b.x - b.width * 0.45,
        maxX: b.x + b.width * 0.45,
        minZ: b.z - b.depth * 0.45,
        maxZ: b.z + b.depth * 0.45
      })),
      ...[...BOOKSTORES, ...EXTRA_BOOKSTORES].map((bs) => ({
        id: bs.id,
        minX: bs.x - 2.9,
        maxX: bs.x + 2.9,
        minZ: bs.z - 2.4,
        maxZ: bs.z + 2.4
      })),
      ...PRODUCE_SHOPS.map((ps) => ({
        id: ps.id,
        minX: ps.x - 2.7,
        maxX: ps.x + 2.7,
        minZ: ps.z - 2.2,
        maxZ: ps.z + 2.2
      }))
    ];
    const staticMonumentColliders = [
      { id: 'flatiron_monument', minX: 41.5, maxX: 50.5, minZ: 58, maxZ: 66 },
      { id: 'skydome_monument', minX: -67, maxX: -49, minZ: 78, maxZ: 94 },
      { id: 'ontario_legislature', minX: -28.5, maxX: -11.5, minZ: -56.5, maxZ: -47.5 }
    ];
    const landmarkColliders = SLOP_TORONTO_LANDMARKS.filter((l) => l.style !== 'island_lighthouse').map((l) => ({
      id: l.id,
      minX: l.x - l.width / 2 - 0.5,
      maxX: l.x + l.width / 2 + 0.5,
      minZ: l.z - l.depth / 2 - 0.5,
      maxZ: l.z + l.depth / 2 + 0.5
    }));

    const checkPointWalkable = (label: string, x: number, z: number) => {
      if (x < WORLD_BOUNDS.minX || x > WORLD_BOUNDS.maxX || z < WORLD_BOUNDS.minZ || z >= WORLD_BOUNDS.lakeStartZ) {
        issues.push(`${label}: out of walkable bounds (${x}, ${z})`);
      }
      for (const box of [...buildingColliders, ...staticMonumentColliders, ...landmarkColliders]) {
        if (x >= box.minX && x <= box.maxX && z >= box.minZ && z <= box.maxZ) {
          issues.push(`${label}: inside ${box.id} (${x}, ${z})`);
        }
      }
    };

    // Enterable buildings & doors
    const seenBldIds = new Set<string>();
    for (const b of allBuildings) {
      if (seenBldIds.has(b.id)) issues.push(`Duplicate building ID: ${b.id}`);
      seenBldIds.add(b.id);
      if (!districtIds.has(b.districtId)) issues.push(`Building ${b.id}: unknown districtId ${b.districtId}`);
      const door = getBuildingDoorPosition(b);
      if (door.z >= WORLD_BOUNDS.lakeStartZ) issues.push(`Building ${b.id}: door in Lake Aleister (${door.x}, ${door.z})`);
    }

    // Indoor residents + salon NPCs reference valid buildings & keep <= 2 per building
    const residentCounts = new Map<string, number>();
    const resIds = new Set<string>();
    for (const r of INDOOR_RESIDENTS) {
      if (resIds.has(r.id)) issues.push(`Duplicate indoor resident: ${r.id}`);
      resIds.add(r.id);
      if (!getBuildingById(r.buildingId)) issues.push(`Resident ${r.id}: missing building ${r.buildingId}`);
      residentCounts.set(r.buildingId, (residentCounts.get(r.buildingId) ?? 0) + 1);
    }
    for (const [bid, count] of residentCounts) {
      if (count > 2) issues.push(`Building ${bid} has ${count} residents (> 2)`);
    }

    const salonIds = new Set<string>();
    const parlourIds = new Set(PARLOUR_BUILDINGS.map((p) => p.id));
    for (const sNpc of CROWLEY_SALON_NPCS) {
      if (salonIds.has(sNpc.id)) issues.push(`Duplicate salon NPC: ${sNpc.id}`);
      salonIds.add(sNpc.id);
      if (!parlourIds.has(sNpc.buildingId)) issues.push(`Salon NPC ${sNpc.id}: invalid parlour ${sNpc.buildingId}`);
    }

    // Secret quests & world entities
    const sqIds = new Set<string>();
    const rewardBookIds = new Set<string>();
    for (const sq of SECRET_QUESTS) {
      if (sqIds.has(sq.id)) issues.push(`Duplicate secret quest: ${sq.id}`);
      sqIds.add(sq.id);
      if (!wandererIds.has(sq.giverNpcId)) issues.push(`Secret quest ${sq.id}: missing giver ${sq.giverNpcId}`);
      if (rewardBookIds.has(sq.rewardBook.id) || bookIds.has(sq.rewardBook.id)) {
        issues.push(`Secret quest ${sq.id}: reward book ID collision ${sq.rewardBook.id}`);
      }
      rewardBookIds.add(sq.rewardBook.id);
      checkPointWalkable(`secret_giver:${sq.id}`, sq.giverPos.x, sq.giverPos.z);
    }
    for (const ent of SECRET_WORLD_ENTITIES) {
      checkPointWalkable(`secret_entity:${ent.id}`, ent.pos.x, ent.pos.z);
    }

    // Payphones, marginalia, Thelema spots, Tree of Life
    const ppIds = new Set<string>();
    for (const pp of PAYPHONE_SPOTS) {
      if (ppIds.has(pp.id)) issues.push(`Duplicate payphone: ${pp.id}`);
      ppIds.add(pp.id);
      checkPointWalkable(`payphone:${pp.id}`, pp.x, pp.z);
    }
    const mgIds = new Set<string>();
    for (const mg of ALLEY_MARGINALIA) {
      if (mgIds.has(mg.id)) issues.push(`Duplicate marginalia: ${mg.id}`);
      mgIds.add(mg.id);
      checkPointWalkable(`marginalia:${mg.id}`, mg.x, mg.z);
    }
    for (const mv of MARGINALIA_VARIANT_TEXTS) {
      if (!mgIds.has(mv.linkedMarginaliaId)) {
        issues.push(`Marginalia variant ${mv.id}: missing link ${mv.linkedMarginaliaId}`);
      }
    }
    for (const ts of THELEMA_GATHERING_SPOTS) {
      checkPointWalkable(`thelema_spot:${ts.name}`, ts.x, ts.z);
    }
    for (const npc of NPCS) {
      if (npc.locationType === 'street') {
        checkPointWalkable(`street_npc:${npc.id}`, npc.x, npc.z);
      }
    }
    for (const w of EXTRA_WANDERERS) {
      checkPointWalkable(`wanderer:${w.id}`, w.pos.x, w.pos.z);
    }
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((loc, idx) => {
        if (!loc.buildingId) {
          checkPointWalkable(`collectible:${item.id}@${idx}`, loc.x, loc.z);
        }
      });
    }
    checkPointWalkable('player_start', PLAYER_START_POS.x, PLAYER_START_POS.z);
    checkPointWalkable('tree_of_life', TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z);

    expect(issues).toEqual([]);
  });

  it('hides owned books from bookstore shelves, hides tomatoes outside special rolls, and shows completion state once all books are owned', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.dollars = 2000;
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    ui.openBookstore(BOOKSTORES[0].id);
    const firstBtn = root.querySelector<HTMLButtonElement>('[data-action="buy-book"]');
    expect(firstBtn).not.toBeNull();
    const boughtId = firstBtn!.dataset.book!;
    firstBtn!.click();

    expect(store.state.ownedBookIds).toContain(boughtId);
    expect(root.querySelector(`[data-action="buy-book"][data-book="${boughtId}"]`)).toBeNull();

    // Mark every book owned -> shelf empties into the "every volume" notice
    for (const b of [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS]) {
      if (!store.state.ownedBookIds.includes(b.id)) {
        store.state.ownedBookIds.push(b.id);
      }
    }
    ui.render();
    expect(root.querySelectorAll('[data-action="buy-book"]')).toHaveLength(0);
    expect(root.textContent).toContain('own every volume');

    // Tomatoes never render in produce crate unless explicitly rolled as an unowned tomatoSpecialId
    (ui as unknown as { modal: { kind: 'produce'; produceId: string; feedback: null; tomatoSpecialId: string | null } }).modal = {
      kind: 'produce',
      produceId: PRODUCE_SHOPS[0].id,
      feedback: null,
      tomatoSpecialId: null
    };
    ui.render();
    const tomatoIds = new Set(ORGANIC_PRODUCE.filter((p) => p.isTomato).map((p) => p.id));
    const shownProduceIds = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-action="buy-produce"]')).map(
      (b) => b.dataset.produce!
    );
    expect(shownProduceIds.some((id) => tomatoIds.has(id))).toBe(false);
  });
});
