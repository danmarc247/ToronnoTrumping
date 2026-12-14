// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import { GameStore } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import {
  BOLD_GAMBIT_BY_CONTEXT,
  MAX_EQUIPPED_THOUGHTS,
  OVERCOAT_THOUGHTS,
  TORONNO_MISADVENTURES,
  computeBoldGambitChance,
  getDynamicWordOnTheStreet,
  pickOccultVoiceInterjection
} from '../src/data/toronnoMindAndFate';
import { ANDY_RYAN_WANDERER_ID } from '../src/data/andyRyanLandlord';
import { MYHAT_MYCANDY_ID } from '../src/data/myhatMycandy';
import { RAP_FEUD_COMPLETE_STEP } from '../src/data/rapFeudQuest';
import { ThelemaGatheringSim } from '../src/scene/ThelemaSimulation';

function createMockScene() {
  return {
    onEnterBuilding: vi.fn(),
    onExitBuilding: vi.fn(),
    onInspectWorld: vi.fn(),
    onSetGuidance: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    syncProgressVisuals: vi.fn(),
    forceSpawnSecondaryNpcs: vi.fn(),
    summonHiddenNpcNearPlayer: vi.fn(() => ({ x: -30, z: 40 })),
    pointWayTo: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    applyPerformanceSettings: vi.fn(),
    getStats: () => ({
      fps: 60,
      frameMs: 16.6,
      drawCalls: 42,
      triangles: 25000,
      geometries: 120,
      textures: 40,
      pixelRatio: 1,
      heapMb: 85,
      location: 'Streets',
      textureQuality: 'medium',
      detailQuality: 'medium'
    }),
    setDialogZoom: vi.fn(),
    setPlayerWorldPos: vi.fn(),
    setAstralTeleportVisual: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    playEndingFireToDaylight: vi.fn(),
    playMajorArcanaTreeAwakening: vi.fn(),
    playTreeOrbitCinematic: vi.fn(),
    playSixxerRimCinematic: vi.fn(),
    playMyhatDustVanish: vi.fn(),
    enterBuildingById: vi.fn(),
    exitCurrentBuilding: vi.fn(),
    triggerWeatherMode: vi.fn(),
    boardNearestStreetcar: vi.fn(),
    toggleIdleOrbit: vi.fn(),
    setDebugOverlay: vi.fn(),
    setDaylightImmediate: vi.fn(),
    triggerPoultrySparkle: vi.fn(),
    refreshDynamicEntities: vi.fn(),
    getEngineDiagnostics: () => ({
      mode: 'chromium' as const,
      detectedEngine: 'chromium',
      profileLabel: 'Chrome',
      pixelRatioCap: 1.5,
      houseCullDist: 165,
      decorCullDist: 110,
      critterCullDist: 90,
      ambientHz: 20,
      maxTextureAnisotropy: 4
    })
  };
}

function createMockSound() {
  return {
    playUiOpen: vi.fn(),
    playUiClose: vi.fn(),
    playUiClick: vi.fn(),
    playChime: vi.fn(),
    playRegisterChime: vi.fn(),
    playCardFanfare: vi.fn(),
    playQuestComplete: vi.fn(),
    playGothicCue: vi.fn(),
    playGibberish: vi.fn(),
    playDillonSigh: vi.fn(),
    playTycoonChime: vi.fn(),
    playMisadventureChime: vi.fn(),
    playGambitRoll: vi.fn(),
    playPhoneAppSound: vi.fn(),
    playTreeAwakeningChoir: vi.fn(),
    playDaytimeEndingChoir: vi.fn(),
    playBookstoreBell: vi.fn(),
    playFootstep: vi.fn(),
    playRitualHum: vi.fn(),
    playTreeErupt: vi.fn(),
    setMode: vi.fn(),
    stopGibberish: vi.fn(),
    playNpcGibberish: vi.fn(),
    stopNpcGibberish: vi.fn(),
    playDillonGibberish: vi.fn(),
    stopDillonGibberish: vi.fn(),
    playTycoonDialogueSound: vi.fn(),
    setVolume: vi.fn(),
    setMusicVolume: vi.fn(),
    setSfxVolume: vi.fn(),
    setMuted: vi.fn(),
    setGuitarMuted: vi.fn(),
    setAmbientMuted: vi.fn(),
    playGuitarSampleById: vi.fn(),
    unlock: vi.fn(),
    unlockAudio: vi.fn()
  };
}

function collectSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      out.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx|css|html)$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

describe('Toronno Mind, Fate, Non-Overlapping Pacing & Thelema Variance', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.clear === 'function') {
        localStorage.clear();
      }
    } catch {
      // ignore
    }
    document.body.innerHTML = '<div id="ui-root"></div>';
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('1) Five Occult Voices: gently gated early, unlocks naturally, reflects aspect score in UI', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    const root = document.getElementById('ui-root')!;
    const ui = new GameUI(root, store, createMockScene() as never, createMockSound() as never);

    // Fresh start (< 2 people met and 0 cards): inner voice is NOT shown yet so the player is not overwhelmed
    ui.openWanderer(ANDY_RYAN_WANDERER_ID);
    expect(root.innerHTML).not.toContain('FASCINATION [');
    expect(root.innerHTML).not.toContain('MATTER [');

    // Once Dillon has met at least 2 Toronno locals, the inner voice gently awakens
    store.recordSpokenNpc('npc_foreman');
    store.recordSpokenNpc('npc_librarian');
    ui.openWanderer(ANDY_RYAN_WANDERER_ID);
    expect(root.innerHTML).toMatch(/(WILL|FLUID|FASCINATION|MATTER|SILENCE)\s+\[/);

    // Verify deterministic pass vs fail thresholds directly
    const low = pickOccultVoiceInterjection('andy_ryan', ANDY_RYAN_WANDERER_ID, {
      will: 0,
      fluid: 0,
      fascination: 0,
      matter: 0,
      silence: 0
    });
    const high = pickOccultVoiceInterjection('andy_ryan', ANDY_RYAN_WANDERER_ID, {
      will: 10,
      fluid: 10,
      fascination: 10,
      matter: 10,
      silence: 10
    });
    expect(low.passed).toBe(false);
    expect(high.passed).toBe(true);
    expect(low.text).not.toEqual(high.text);
  });

  it('2) Overcoat Thought Cabinet: starts empty, discovers organically, equips max 3, internalizes via steps & grants bonuses', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    expect(store.state.discoveredThoughtIds).toEqual([]);
    expect(store.state.equippedThoughtIds).toEqual([]);
    expect(store.state.internalizedThoughtIds).toEqual([]);

    const root = document.getElementById('ui-root')!;
    const ui = new GameUI(root, store, createMockScene() as never, createMockSound() as never);

    // Talking to Andy Ryan organically discovers Atlas Shrugged Resistance
    ui.openWanderer(ANDY_RYAN_WANDERER_ID);
    expect(store.state.discoveredThoughtIds).toContain('thought_atlas_shrugged_resistance');

    // Talking to Foreman Malachi discovers Garment-District Dialectic
    ui.openNpc('npc_foreman');
    expect(store.state.discoveredThoughtIds).toContain('thought_garment_dialectic');

    // Discover 4 thoughts and verify MAX_EQUIPPED_THOUGHTS = 3 cap
    store.discoverThought('thought_trickle_down_ascetic');
    store.discoverThought('thought_sixxer_skeptic');
    expect(store.equipThought('thought_atlas_shrugged_resistance').ok).toBe(true);
    expect(store.equipThought('thought_garment_dialectic').ok).toBe(true);
    expect(store.equipThought('thought_trickle_down_ascetic').ok).toBe(true);
    expect(store.state.equippedThoughtIds?.length).toBe(MAX_EQUIPPED_THOUGHTS);
    expect(store.equipThought('thought_sixxer_skeptic').ok).toBe(false);

    // Walk enough wet steps to internalize all 3 equipped thoughts
    const baselineWill = store.getPlayerAspects().will;
    store.state.dillonStoreRented = true;
    const baselineRent = store.getCurrentStoreRent();
    for (let i = 0; i < 60; i++) {
      store.recordWetStep();
    }
    expect(store.state.internalizedThoughtIds).toContain('thought_atlas_shrugged_resistance');
    expect(store.state.internalizedThoughtIds).toContain('thought_garment_dialectic');
    expect(store.state.internalizedThoughtIds).toContain('thought_trickle_down_ascetic');
    expect(store.state.internalizedThoughtIds).toHaveLength(3);
    expect(store.state.equippedThoughtIds).toHaveLength(0);

    // Permanent bonuses apply directly to real gameplay mechanics!
    expect(store.getPlayerAspects().will).toBeGreaterThan(baselineWill);
    expect(store.getCurrentStoreRent()).toBe(Math.max(25, baselineRent - 10));
    store.state.chickenCount = 2;
    const beforeCash = store.state.dollars;
    store.sellPoultryForCash(1);
    expect(store.state.dollars - beforeCash).toBe(18); // $14 base + $4 Garment-District Dialectic!

    // Field Guide renders the Thoughts tab cleanly
    const guideBtn = root.querySelector('[data-action="open-tutorial"]') as HTMLElement | null;
    expect(guideBtn).toBeTruthy();
    guideBtn!.click();
    const thoughtsTab = root.querySelector('[data-action="tutorial-tab"][data-tab="thoughts"]') as HTMLElement | null;
    expect(thoughtsTab).toBeTruthy();
    thoughtsTab!.click();
    expect(root.innerHTML).toContain('Atlas Shrugged Resistance');
    expect(root.innerHTML).toContain('Garment-District Dialectic');
  });

  it('3) Bold Gambits: gently hidden early, one-shot per speaker, passes and fails forward comically', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    const root = document.getElementById('ui-root')!;
    const ui = new GameUI(root, store, createMockScene() as never, createMockSound() as never);

    // Hidden with < 3 people met and 0 cards
    store.recordSpokenNpc('npc_foreman');
    ui.openWanderer(ANDY_RYAN_WANDERER_ID);
    expect(root.querySelector('[data-action="attempt-bold-gambit"]')).toBeNull();

    // Unlocks after meeting 3 locals
    store.recordSpokenNpc('npc_librarian');
    store.recordSpokenNpc('npc_cafe');
    ui.openWanderer(ANDY_RYAN_WANDERER_ID);
    expect(root.querySelector('[data-action="attempt-bold-gambit"]')).toBeTruthy();

    // Check probability clamping
    expect(computeBoldGambitChance(0, 10, 0)).toBeGreaterThanOrEqual(22);
    expect(computeBoldGambitChance(20, 0, 100)).toBeLessThanOrEqual(92);

    // Test forced success + one-shot lock
    const cashBeforeWin = store.state.dollars;
    const winRes = store.attemptBoldGambit(`andy_ryan:${ANDY_RYAN_WANDERER_ID}`, 'andy_ryan', 1);
    expect(winRes.ok).toBe(true);
    expect(winRes.passed).toBe(true);
    expect(store.state.dollars).toBe(cashBeforeWin + winRes.cashAwarded);
    const repeatRes = store.attemptBoldGambit(`andy_ryan:${ANDY_RYAN_WANDERER_ID}`, 'andy_ryan', 1);
    expect(repeatRes.ok).toBe(false);

    // Test forced comedic fail-forward on another context
    const cashBeforeFail = store.state.dollars;
    const failRes = store.attemptBoldGambit(`myhat:${MYHAT_MYCANDY_ID}`, 'myhat', 99);
    expect(failRes.ok).toBe(true);
    expect(failRes.passed).toBe(false);
    expect(failRes.text.length).toBeGreaterThan(20);
    expect(store.state.dollars).toBeGreaterThanOrEqual(cashBeforeFail);
    expect(Object.keys(BOLD_GAMBIT_BY_CONTEXT).length).toBeGreaterThanOrEqual(8);
  });

  it('4) Dynamic Word on the Street updates live from Dillon deeds and surfaces on Y phone feed', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    expect(getDynamicWordOnTheStreet(store.state)).toEqual([]);

    store.state.rapFeudStep = RAP_FEUD_COMPLETE_STEP;
    store.state.dillonStoreRented = true;
    store.state.myhatEncounterCount = 1;
    store.state.completedNobleIds = ['wanderer_count_tromped', 'wanderer_barron_oborma'];
    store.recordMisadventure('misadv_atlas_shrugged');

    const rumors = getDynamicWordOnTheStreet(store.state);
    expect(rumors.length).toBeGreaterThanOrEqual(6);
    expect(rumors.some((r) => /Hairy Magg/i.test(r) && /6ixxer/i.test(r))).toBe(true);
    expect(rumors.some((r) => /Atlas Shrugged/i.test(r))).toBe(true);
    expect(rumors.some((r) => /A Poisoned Land/i.test(r))).toBe(true);

    // Open phone -> Y app and verify live rumor surfaces right at the top
    store.state.collectedCardIds = ['major_21'];
    const root = document.getElementById('ui-root')!;
    new GameUI(root, store, createMockScene() as never, createMockSound() as never);
    const phoneBtn = root.querySelector('[data-action="toggle-phone"]') as HTMLElement | null;
    expect(phoneBtn).toBeTruthy();
    phoneBtn!.click();
    const yTab = root.querySelector('[data-action="phone-app"][data-app="y_app"]') as HTMLElement | null;
    expect(yTab).toBeTruthy();
    yTab!.click();
    expect(root.innerHTML).toContain('Trending Word on the Street');
  });

  it('5) Comically Non-Fatal Detours (incl. Atlas Shrugged): easy to trigger, NEVER overlaps open dialog, 0 progress lost', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    store.state.dollars = 5;
    store.state.collectedCardIds = ['major_21'];
    const root = document.getElementById('ui-root')!;
    const sound = createMockSound();
    const ui = new GameUI(root, store, createMockScene() as never, sound as never);

    // Open Andy Ryan and try to pay rent while short — easily triggers Atlas Shrugged detour!
    ui.openWanderer(ANDY_RYAN_WANDERER_ID);
    const payBtn = root.querySelector('[data-action="pay-dillon-rent"]') as HTMLElement | null;
    expect(payBtn).toBeTruthy();
    payBtn!.click();

    // CRITICAL: Must NOT overlap Andy Ryan's currently open conversation!
    expect(root.innerHTML).toContain('Andy Ryan');
    expect(root.innerHTML).not.toContain('CRUSHED BY 1,168 PAGES');

    // Now close Andy Ryan's modal — queued Atlas Shrugged detour surfaces cleanly after dialog closes!
    const closeBtn = root.querySelector('[data-action="close-modal"]') as HTMLElement | null;
    expect(closeBtn).toBeTruthy();
    closeBtn!.click();

    vi.advanceTimersByTime(1100);
    expect(root.innerHTML).toContain('CRUSHED BY 1,168 PAGES OF OBJECTIVIST PROSE!');
    expect(root.innerHTML).toContain('Atlas Shrugged');
    expect(sound.playMisadventureChime).toHaveBeenCalledTimes(1);

    // Progress is 100% preserved & keepsake badge recorded!
    expect(store.state.collectedCardIds).toEqual(['major_21']);
    expect(store.state.dollars).toBe(5);
    expect(store.state.seenMisadventureIds).toContain('misadv_atlas_shrugged');

    // Verify both misadventures AND non-death triumphs exist
    const nonDeathCount = TORONNO_MISADVENTURES.filter((m) => m.isNonDeathParody).length;
    expect(nonDeathCount).toBeGreaterThanOrEqual(3);
  });

  it('6) Toronno Thelema Meetup: high variance & zero back-to-back repeats across 30 live acolyte utterances', () => {
    const sim = new ThelemaGatheringSim();
    sim.beginVisit(0);
    const lines: string[] = [];
    for (let i = 0; i < 30; i++) {
      const line = sim.stepLiveChatter();
      expect(line.text.length).toBeGreaterThan(18);
      if (lines.length > 0) {
        expect(line.text).not.toBe(lines[lines.length - 1]);
      }
      lines.push(line.text);
    }
    const uniqueCount = new Set(lines).size;
    expect(uniqueCount).toBeGreaterThanOrEqual(27);

    // World bubbles also continue ticking cleanly with monotonic timestamps
    let bubbles = sim.tickAndGetWorldBubbles(10);
    for (let t = 1; t <= 4 && bubbles.length === 0; t++) {
      bubbles = sim.tickAndGetWorldBubbles(10 + t * 5);
    }
    expect(bubbles.length).toBeGreaterThanOrEqual(1);
    expect(bubbles[0].text.length).toBeGreaterThan(10);
  });

  it('7) Source Hygiene Guard: zero mentions of external inspiration game titles anywhere in src/', () => {
    const rootDir = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));
    const srcRoot = path.join(rootDir, 'src');
    const files = collectSourceFiles(srcRoot);
    expect(files.length).toBeGreaterThan(20);
    const forbidden = /\b(disco\s+elysium|sierra|lucasarts|space\s+quest|quest\s+for\s+glory|monkey\s+island)\b/i;
    const offenders: string[] = [];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      if (forbidden.test(content)) {
        offenders.push(file);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('8) Overcoat Thoughts catalog integrity: all 8 thoughts have clear problems, solutions, and valid step requirements', () => {
    expect(OVERCOAT_THOUGHTS.length).toBe(8);
    for (const th of OVERCOAT_THOUGHTS) {
      expect(th.stepsRequired).toBeGreaterThanOrEqual(25);
      expect(th.researchProblem.length).toBeGreaterThan(30);
      expect(th.internalizedSolution.length).toBeGreaterThan(30);
    }
  });

  const openDebugTab = (root: HTMLElement, tab: string) => {
    for (let i = 0; i < 3; i++) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    }
    const dbgBtn = root.querySelector('[data-action="open-debug"]') as HTMLElement | null;
    expect(dbgBtn).toBeTruthy();
    dbgBtn!.click();
    const tabBtn = root.querySelector(`[data-action="debug-tab"][data-tab="${tab}"]`) as HTMLElement | null;
    expect(tabBtn).toBeTruthy();
    tabBtn!.click();
  };

  it('9) Debug "YOU DID NOT DIE" button cycles and renders non-death parody plaques cleanly', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    const root = document.getElementById('ui-root')!;
    new GameUI(root, store, createMockScene() as never, createMockSound() as never);
    openDebugTab(root, 'events');
    const notDieBtn = root.querySelector('[data-action="debug-trigger-not-die"]') as HTMLElement | null;
    expect(notDieBtn).toBeTruthy();
    notDieBtn!.click();
    expect(root.innerHTML).toContain('YOU DID NOT DIE');
  });

  it('10) Debug Pre-Dawn Warning + Automatic "Before Dawn" Safety Savegame restores Eternal Night cleanly', () => {
    const memStorage = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => memStorage.get(k) ?? null,
      setItem: (k: string, v: string) => void memStorage.set(k, v),
      removeItem: (k: string) => void memStorage.delete(k),
      clear: () => memStorage.clear()
    });
    try {
      const store = new GameStore();
      store.state.phase = 'exploring_night';
      const root = document.getElementById('ui-root')!;
      const scene = createMockScene();
      new GameUI(root, store, scene as never, createMockSound() as never);

      // Click Debug -> Arcana -> Jump Just Before Final Dawn (78/78 Warning)
      openDebugTab(root, 'arcana');
      const preDawnBtn = root.querySelector('[data-action="debug-before-daytime-scatter"]') as HTMLElement | null;
      expect(preDawnBtn).toBeTruthy();
      preDawnBtn!.click();

      // Non-reversible warning modal is displayed with automatic safety-save reassurance!
      expect(root.innerHTML).toContain('Non-Reversible Threshold');
      expect(root.innerHTML).toContain('Before Dawn');
      expect(store.getTotalCollectedCount()).toBe(78);
      expect(store.state.endingSeen).toBe(false);

      // Confirm scattering the 78 Arcana into Lake Aleister
      const confirmBtn = root.querySelector('[data-action="confirm-lake-scatter"]') as HTMLElement | null;
      expect(confirmBtn).toBeTruthy();
      confirmBtn!.click();
      expect(store.state.endingSeen).toBe(true);

      // Dedicated automatic Pre-Dawn safety savegame was created and restores Eternal Night cleanly!
      const backup = store.getPreDawnBackupSlot();
      expect(backup).toBeTruthy();
      expect(backup!.totalCards).toBe(78);
      expect(backup!.state.endingSeen).toBe(false);

      expect(store.loadPreDawnBackupSlot()).toBe(true);
      expect(store.state.endingSeen).toBe(false);
      expect(store.state.phase).toBe('tree_awakened');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('11) Tree of Life awakening explicitly hints "Because it is all about the start and the end."', () => {
    const store = new GameStore();
    store.state.phase = 'tree_awakened';
    const root = document.getElementById('ui-root')!;
    new GameUI(root, store, createMockScene() as never, createMockSound() as never);
    openDebugTab(root, 'arcana');
    const majorsBtn = root.querySelector('[data-action="debug-all-22-majors"]') as HTMLElement | null;
    expect(majorsBtn).toBeTruthy();
    majorsBtn!.click();
    // Advance to step 1 (Dillon's reflection)
    const nextBtn = root.querySelector('[data-action="milestone-next"]') as HTMLElement | null;
    expect(nextBtn).toBeTruthy();
    nextBtn!.click();
    expect(root.innerHTML).toContain('Because it is all about the start and the end.');
  });

  it('12) Debug unlocks The Citadel without 20 cards AND summons hidden Oracle Myhat Mycandy nearby', () => {
    const store = new GameStore();
    store.state.phase = 'exploring_night';
    expect(store.isCitadelUnlocked()).toBe(false);

    const root = document.getElementById('ui-root')!;
    const scene = createMockScene();
    new GameUI(root, store, scene as never, createMockSound() as never);

    // Unlock & open The Citadel directly via Debug (0 cards collected!)
    openDebugTab(root, 'arcana');
    const citadelBtn = root.querySelector('[data-action="debug-unlock-citadel"]') as HTMLElement | null;
    expect(citadelBtn).toBeTruthy();
    citadelBtn!.click();
    expect(store.isCitadelUnlocked()).toBe(true);
    expect(scene.enterBuildingScene).toHaveBeenCalledWith('citadel', true);

    // Summon hidden Oracle Myhat Mycandy nearby via Debug
    openDebugTab(root, 'npcs');
    const summonBtn = root.querySelector('[data-action="debug-summon-hidden-npc"]') as HTMLElement | null;
    expect(summonBtn).toBeTruthy();
    summonBtn!.click();
    expect(store.state.forceSpawnAllSecondaryNpcs).toBe(true);
    expect(scene.summonHiddenNpcNearPlayer).toHaveBeenCalledTimes(1);
  });
});
