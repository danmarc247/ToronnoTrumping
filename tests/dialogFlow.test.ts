// @vitest-environment jsdom
import {builds,historicalSave} from './historicalSaves';
import {BUILDINGS} from '../src/data/worldMap';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import {ZEN_MASTERS} from '../src/data/zenMasters';
import {resolveStrangerWorldName} from '../src/scene/GameSceneController';
import { GameUI } from '../src/ui/GameUI';
import { NPCS } from '../src/data/npcs';
import { DILLON_NPC_EXCHANGES, DILLON_THELEMA_PREACHING } from '../src/data/dillonDialogues';
import { EXTRA_NPC_DIALOGUES_A } from '../src/data/crowleyLoreExpandedA';
import { EXTRA_NPC_DIALOGUES_B, EXTRA_COALBUCKET_ZEN_POOL } from '../src/data/crowleyLoreExpandedB';
import { COALBUCKET_ZEN_BANTER } from '../src/data/coalbucketZenPool';
import {
  BOOKSTORES,
  BOOK_PURCHASE_SIGHS,
  EDGY_BOOKS,
  POULTRY_SIDE_MISSIONS
} from '../src/data/shopsAndEvents';
import {
  BOOKSTORE_CHARACTERS,
  EXTRA_BOOKSTORES,
  EXTRA_BOOK_PURCHASE_SIGHS,
  EXTRA_EDGY_BOOKS
} from '../src/data/bookstoreExpanded';
import { THELEMA_NIGHT_TOPICS } from '../src/data/thelemaTopics';
import { EXTRA_THELEMA_NIGHT_TOPICS } from '../src/data/thelemaExpanded';
import { COLLECTIBLES } from '../src/data/collectibles';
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
    applyGraphicsQuality: vi.fn(),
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

describe('Toronno Trumping — Dialog Flow, Disbar Live-Chat, Bookstores, Thelema & Options', () => {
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

  it('dismisses only the current panel on a clean outside click', () => {
    const {root, ui} = setupStartedUI();
    ui.openNpc(NPCS[0].id);
    const backdrop = root.querySelector<HTMLElement>('.dialog-bottom-backdrop')!;
    const content = backdrop.querySelector<HTMLElement>('.modal-body')!;
    content.click();
    content.dispatchEvent(new MouseEvent('pointerdown', {bubbles:true}));
    backdrop.click();
    expect(root.contains(backdrop)).toBe(true);
    const worldClick = vi.fn();
    root.addEventListener('click', worldClick);
    backdrop.dispatchEvent(new MouseEvent('pointerdown', {bubbles:true}));
    backdrop.click();
    expect(root.contains(backdrop)).toBe(false);
    expect(worldClick).not.toHaveBeenCalled();

    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
    const settings = root.querySelector<HTMLElement>('.modal-backdrop')!;
    backdrop.click();
    settings.dispatchEvent(new MouseEvent('click', {detail:2,bubbles:true}));
    expect(root.contains(settings)).toBe(true);
    settings.click();
    expect(root.contains(settings)).toBe(false);
  });

  it.each(builds.filter(b=>!JSON.parse(historicalSave(b)).endingSeen))(
    'continues build %i through both endings and a reload', build => {
    localStorage.setItem('toronno_trumping_save_v1',historicalSave(build));
    const store = new GameStore(new GameStore().loadFromStorage()!);
    store.startGame();
    for (const item of COLLECTIBLES) item.spawnLocations.forEach((_,i)=>{
      const key = item.id+'@'+i;
      if (!store.state.collectedWorldSpawnKeys.includes(key)) store.collectWorldItem(key,item.id);
    });
    for (const building of BUILDINGS) store.performBuildingMiracle(building.id);
    let errands = 0;
    function bind(card:GameStore['majorCards'][number]) {
      if(store.state.collectedCardIds.includes(card.id)) return;
      for(let i=0;store.checkRitualRequirements(card.id).missingChicken>0 && i<20;i++){
        const mission = POULTRY_SIDE_MISSIONS[errands++ % POULTRY_SIDE_MISSIONS.length];
        expect(store.completePoultryMission(mission.id,0).ok).toBe(true);
      }
      expect(store.attemptCardRitual(card.id,card.quest.riddleChoices.findIndex(c=>c.correct)).ok,card.id).toBe(true);
    }
    store.majorCards.slice(0,-1).forEach(bind);
    const root = document.createElement('div');
    document.body.appendChild(root);
    const scene = createMockScene();
    const ui = new GameUI(root,store,scene,createMockSound());
    const tour = (beat?: (index: number) => void, finish?: () => void) => {
      for (let i=0; i<4; i++) beat?.(i);
      finish?.();
    };
    scene.playTreeAwakeningTour = vi.fn(tour);
    scene.playDaylightEndingTour = vi.fn(tour);
    const click = (action: string) => root.querySelector<HTMLButtonElement>(`[data-action="${action}"]`)!.click();
    bind(store.majorCards[21]);
    expect(store.state.treeAwakenedSeen).toBe(true);
    ui.render();
    root.querySelector<HTMLElement>('.modal-backdrop')!.click();
    expect(root.querySelector('.ending-tree .ending-seal')).toBeTruthy();
    click('milestone-next');
    click('milestone-next');
    expect(scene.playTreeAwakeningTour).not.toHaveBeenCalled();
    click('visit-tree');
    expect(scene.playTreeAwakeningTour).toHaveBeenCalledTimes(1);
    store.minorCards.forEach(bind);
    expect(store.isReadyToScatterArcana()).toBe(true);
    ui.openLakeScatterConfirmation();
    if (!store.state.dillonStoreRented) click('sign-pier-lease');
    expect(store.state.dillonStoreRented).toBe(true);
    click('lake-scatter-next');
    click('lake-scatter-next');
    click('confirm-lake-scatter');
    expect(root.querySelector('.ending-fire .ending-seal')).toBeTruthy();
    for(let i=0;i<3;i++) click('milestone-next');
    expect(scene.playDaylightEndingTour).not.toHaveBeenCalled();
    click('trigger-burn-ending');
    expect(scene.playDaylightEndingTour).toHaveBeenCalledTimes(1);
    expect(store.state.phase).toBe('modern_toronto');
    expect(new GameStore().loadFromStorage()?.phase).toBe('modern_toronto');
  });

  it('keeps the complete deck at night when postponing and unlocks replay only after the ending',()=>{
    const {root,store,scene,ui}=setupStartedUI();
    const click=(id:string)=>root.querySelector<HTMLButtonElement>(`[data-action="${id}"]`)!.click();
    store.debugTriggerTrueEnding(false);
    ui.render();
    for(let i=0;i<3;i++) click('milestone-next');
    const later=root.querySelector<HTMLButtonElement>('footer [data-action="close-modal"]')!;
    expect(later.textContent).toBe('Maybe later…');
    expect(later.closest('[data-milestone-actions]')).toBeNull();
    later.click();
    expect(store.isReadyToScatterArcana()).toBe(true);
    expect(new GameStore().loadFromStorage()?.phase).toBe('tree_awakened');
    click('open-settings');
    expect(root.querySelector('[data-action="replay-credits"]')).toBeNull();
    store.debugTriggerTrueEnding(true);
    ui.render();
    scene.playCreditsReplay=vi.fn();
    const before=JSON.stringify(store.state);
    click('replay-credits');
    expect(scene.playCreditsReplay).toHaveBeenCalledOnce();
    expect(JSON.stringify(store.state)).toBe(before);
  });

  it('leaves the queued milestone locked after clicking outside a card reveal', () => {
    const {root, ui, store} = setupStartedUI();
    Object.assign(ui,{modal:{kind:'card_reveal',card:store.cardMap.values().next().value},
      pendingMilestones:['tree_milestone','ending_milestone']});
    ui.render();
    const card = root.querySelector<HTMLElement>('.modal-backdrop')!;
    card.click();
    const tree = root.querySelector<HTMLElement>('.modal-backdrop')!;
    expect(tree).not.toBe(card);
    expect(tree.querySelector('.modal-close')).toBeNull();
    card.click();
    tree.click();
    expect(root.contains(tree)).toBe(true);
    expect(tree.querySelector('[data-action="milestone-next"]')).not.toBeNull();
  });

  it('walks the multi-step NPC dialog state machine cleanly across ALL 20 NPCs', () => {
    expect(NPCS).toHaveLength(20);
    const { root, store, ui } = setupStartedUI();

    for (const npc of NPCS) {
      const pool = [
        ...(DILLON_NPC_EXCHANGES[npc.id] ?? []),
        ...(EXTRA_NPC_DIALOGUES_A[npc.id] ?? []),
        ...(EXTRA_NPC_DIALOGUES_B[npc.id] ?? [])
      ];
      expect(pool.length, `Expected >= 15-exchange pool for ${npc.id}`).toBeGreaterThanOrEqual(15);

      // Step 1: Greeting ONLY (no topics, no insight button, no card tabs, no riddle choices)
      ui.openNpc(npc.id);
      expect(root.textContent).toContain(npc.name);
      expect(root.textContent).toContain(`“${npc.greeting}”`);

      const talkBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="talk"]');
      const arcanaBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="cards"]');
      const leaveBtn = root.querySelector<HTMLButtonElement>('.modal-body [data-action="close-modal"]');
      expect(talkBtn).not.toBeNull();
      expect(arcanaBtn).not.toBeNull();
      expect(leaveBtn).not.toBeNull();
      expect(leaveBtn!.textContent).toContain('Leave');

      expect(root.querySelector('[data-action="npc-topic"]')).toBeNull();
      expect(root.querySelector('[data-action="npc-interrupt"]')).toBeNull();
      expect(root.querySelector('[data-action="npc-select-quest"]')).toBeNull();
      expect(root.querySelector('[data-action="attempt-ritual"]')).toBeNull();

      // Step 2: Talk stage -> dialogue topics + Share an Insight button
      talkBtn!.click();
      const topicBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="npc-topic"]');
      expect(topicBtns).toHaveLength(npc.dialogueTopics.length);
      expect(topicBtns.length).toBeGreaterThan(0);

      // Clicking a topic updates the NPC quote block without dumping ritual riddles
      topicBtns[0].click();
      expect(root.textContent).toContain(npc.dialogueTopics[0].reply);
      expect(root.querySelector('[data-action="attempt-ritual"]')).toBeNull();

      const interruptBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt"]');
      expect(interruptBtn).not.toBeNull();
      expect(interruptBtn!.textContent).toContain('Share an Insight');

      // Step 2b: Click Share an Insight -> step through 3-beat back-and-forth RPG dialog -> cycle 3 exchanges
      const seenSpeeches = new Set<string>();
      for (let clickIdx = 0; clickIdx < 3; clickIdx++) {
        root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt"]')!.click();
        const expectedEx = pool[clickIdx];
        expect(expectedEx.dillonSpeech.trim().endsWith('—')).toBe(true);
        // Beat 1: Dillon speaks
        expect(root.textContent).toContain(`“${expectedEx.dillonSpeech}”`);
        // Beat 2: Click Continue -> NPC interrupts
        root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt-next"]')!.click();
        expect(root.textContent).toContain(expectedEx.npcInterrupt);
        // Beat 3: Click Continue -> Dillon's quiet thought
        root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt-next"]')!.click();
        expect(root.textContent).toContain(`Dillon, quietly: ${expectedEx.dillonQuietNote}`);
        seenSpeeches.add(expectedEx.dillonSpeech);
      }
      expect(seenSpeeches.size).toBe(3);

      // Step 3: Back to topics -> Back to greeting -> Ask about the Arcana -> Card tabs WITHOUT riddle choices yet
      root.querySelector<HTMLButtonElement>('[data-action="npc-interrupt-back"]')!.click();
      root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="greeting"]')!.click();
      root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="cards"]')!.click();

      const npcCards = store.getCardsForNpc(npc.id);
      expect(npcCards.length).toBeGreaterThan(0);
      const cardTabs = root.querySelectorAll<HTMLButtonElement>('[data-action="npc-select-quest"]');
      expect(cardTabs).toHaveLength(npcCards.length);
      expect(root.querySelector('[data-action="attempt-ritual"]')).toBeNull();

      // Step 4: Select an unlocked card for this NPC and transition cleanly into the ritual stage
      const unlockedCard = npcCards.find((c) => !store.checkRitualRequirements(c.id).blockedByMajorOrder);
      expect(unlockedCard, `Expected an unlocked card for ${npc.id}`).toBeDefined();

      root
        .querySelector<HTMLButtonElement>(`[data-action="npc-select-quest"][data-card="${unlockedCard!.id}"]`)!
        .click();

      const beginRitualBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="ritual"]');
      expect(beginRitualBtn).not.toBeNull();
      beginRitualBtn!.click();

      expect(root.querySelector('[data-action="npc-stage"][data-stage="cards"]')).not.toBeNull();
      expect(root.textContent).toContain(unlockedCard!.quest.ritualName);
      // Ritual Notes & Hint live cleanly on the tabbed Clues view so the Riddle screen stays uncluttered!
      root.querySelector<HTMLButtonElement>('[data-action="npc-ritual-tab"][data-tab="clues"]')!.click();
      expect(root.textContent).toContain(unlockedCard!.quest.ritualPrompt);

      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
    }
  }, 35000);

  it('reveals riddle choices only after entering ritual stage when requirements are met', () => {
    const { root, store, ui } = setupStartedUI();
    for (const item of COLLECTIBLES.slice(0, 6)) {
      store.collectWorldItem(`${item.id}@0`, item.id);
    }

    ui.openNpc('npc_foreman');
    expect(root.querySelector('[data-action="attempt-ritual"]')).toBeNull();

    root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="cards"]')!.click();
    expect(root.querySelector('[data-action="attempt-ritual"]')).toBeNull();

    root.querySelector<HTMLButtonElement>('[data-action="npc-select-quest"][data-card="major_21"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="ritual"]')!.click();

    const xxi = store.cardMap.get('major_21')!;
    const choices = root.querySelectorAll<HTMLButtonElement>('[data-action="attempt-ritual"]');
    expect(choices).toHaveLength(xxi.quest.riddleChoices.length);
  });

  it('handles Disbar natural delayed live-chat with @coalbucket and bare Zen quotes', () => {
    const { root, store, sound, ui } = setupStartedUI();

    // Walk enough steps to reveal the Phone HUD button, then set active quest
    for (let i = 0; i < 14; i++) store.recordWetStep();
    store.setActiveQuest('major_21');
    const activeCard = store.cardMap.get('major_21')!;
    const coalbucketEntry = store.coalbucketMap.get(activeCard.quest.coalbucketHintId)!;

    // Open Phone -> Disbar -> @coalbucket starts clean with NO prefilled answer wall
    root.querySelector<HTMLElement>('[data-action="toggle-phone"]')!.click();
    root.querySelector<HTMLElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
    vi.mocked(sound.playDisbarPing).mockClear();

    const phoneScreen = () => root.querySelector<HTMLElement>('.phone-screen')!;
    expect(phoneScreen().textContent).toContain('Direct message with coalbucket.');
    expect(phoneScreen().querySelectorAll('.disbar-msg')).toHaveLength(0);
    expect(phoneScreen().querySelector('[data-action="cb-reply"]')).toBeNull();
    expect(phoneScreen().textContent).not.toContain(coalbucketEntry.coalbucketRant);

    // Click pester-coalbucket -> Dillon opener immediately, typing indicator, 900ms delayed reply + buttons
    root.querySelector<HTMLButtonElement>('[data-action="pester-coalbucket"]')!.click();
    expect(phoneScreen().textContent).toContain(coalbucketEntry.dillonOpener);
    expect(phoneScreen().textContent).toContain('coalbucket is typing…');
    expect(phoneScreen().querySelector('[data-action="cb-reply"]')).toBeNull();

    vi.advanceTimersByTime(1600);
    expect(phoneScreen().textContent).not.toContain('coalbucket is typing…');
    // Long Coalbucket replies show the opening sentence immediately + collapse the rest into a click-to-reveal disclosure
    expect(phoneScreen().textContent).toContain(coalbucketEntry.coalbucketRant.slice(0, 50));
    expect(phoneScreen().textContent).toContain(coalbucketEntry.coalbucketRant.slice(-40));
    expect(sound.playDisbarPing).toHaveBeenCalledTimes(1);

    const directions = phoneScreen().querySelector('.disbar-explain-box')!;
    expect(directions.textContent).toContain(activeCard.quest.questTitle);
    expect(directions.textContent).toContain(store.npcMap.get(activeCard.quest.giverNpcId)!.name);
    expect(directions.querySelector('summary')?.textContent).toContain('Coalbucket’s directions');

    const replyBtns = phoneScreen().querySelectorAll<HTMLButtonElement>('[data-action="cb-reply"]');
    expect(replyBtns).toHaveLength(coalbucketEntry.dillonReplies.length);

    // Click cb-reply -> Dillon reply immediately, typing indicator, delayed comeback
    const firstReply = coalbucketEntry.dillonReplies[0];
    replyBtns[0].click();
    expect(phoneScreen().textContent).toContain(firstReply.label);
    expect(phoneScreen().textContent).toContain('coalbucket is typing…');
    expect(phoneScreen().querySelector('[data-action="cb-reply"]')).toBeNull();

    vi.advanceTimersByTime(1600);
    expect(phoneScreen().textContent).not.toContain('coalbucket is typing…');
    expect(phoneScreen().textContent).toContain(firstReply.coalbucketComeback.slice(0, 45));
    expect(phoneScreen().textContent).toContain(firstReply.coalbucketComeback.slice(-35));
    expect(sound.playDisbarPing).toHaveBeenCalledTimes(2);

    // Click zen-scold -> delayed bare Zen quote ONLY, ZERO explanation text
    const allZen = [...COALBUCKET_ZEN_BANTER, ...EXTRA_COALBUCKET_ZEN_POOL];
    const firstZen = allZen[0];

    root.querySelector<HTMLButtonElement>('[data-action="zen-scold"]')!.click();
    expect(phoneScreen().textContent).toContain('What are you looking at right now, coalbucket?');
    expect(phoneScreen().textContent).toContain('coalbucket is typing…');

    vi.advanceTimersByTime(1600);
    const afterZenText = phoneScreen().textContent!;
    expect(afterZenText).not.toContain('coalbucket is typing…');
    expect(afterZenText).toContain(`“${firstZen.zenQuote}” — ${firstZen.master}`);
    expect(afterZenText).not.toContain(firstZen.coalbucketScold);
    expect(afterZenText).not.toContain(firstZen.dillonMisread);
    expect(afterZenText).not.toContain(firstZen.coalbucketSigh);
    expect(afterZenText).not.toContain(firstZen.helpfulTip);
    expect(sound.playDisbarPing).toHaveBeenCalledTimes(3);

    void ui;
  });

  it('renders 12 distinct bookstores, progressive 2-item stock, poultry errands, $14 poultry sale, and book sighs', () => {
    const allBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
    expect(allBookstores).toHaveLength(12);
    expect(Object.keys(BOOKSTORE_CHARACTERS)).toHaveLength(12);

    const { root, store, sound, ui } = setupStartedUI();

    // Open the 4 featured bookstores and verify distinct taglines & shopkeepers
    const featuredIds = ['book_queen', 'book_spadina', 'bs_annex', 'bs_riverdale'] as const;
    const seenTaglines = new Set<string>();
    const seenShopkeepers = new Set<string>();

    for (const id of featuredIds) {
      ui.openBookstore(id);
      const meta = BOOKSTORE_CHARACTERS[id];
      const shopkeeperName = meta.shopkeeper.split(' — ')[0];

      expect(root.textContent).toContain(meta.tagline);
      // Fresh game shows ONLY 2 books on the front table
      expect(root.querySelectorAll('[data-action="buy-book"]')).toHaveLength(2);

      // Click the Shopkeeper tab to see the shopkeeper without dumping all lore on tab 1
      root.querySelector<HTMLButtonElement>('[data-action="bookstore-tab"][data-tab="shopkeeper"]')?.click();
      expect(root.textContent).toContain(meta.shopkeeper);
      expect(root.textContent).toContain(shopkeeperName);

      seenTaglines.add(meta.tagline);
      seenShopkeepers.add(meta.shopkeeper);
    }

    expect(seenTaglines.size).toBe(4);
    expect(seenShopkeepers.size).toBe(4);

    // Also verify every one of the 12 bookstores has a unique tagline and shopkeeper
    const allTaglines = new Set(allBookstores.map((b) => BOOKSTORE_CHARACTERS[b.id].tagline));
    const allShopkeepers = new Set(allBookstores.map((b) => BOOKSTORE_CHARACTERS[b.id].shopkeeper));
    expect(allTaglines.size).toBe(12);
    expect(allShopkeepers.size).toBe(12);

    // Midnight Poultry Errand from inside book_queen
    ui.openBookstore('book_queen');
    root.querySelector<HTMLButtonElement>('[data-action="open-poultry-mission"]')!.click();
    const mission = POULTRY_SIDE_MISSIONS[0];
    expect(root.textContent).toContain(mission.title);

    root.querySelector<HTMLButtonElement>('[data-action="do-poultry-mission"][data-idx="0"]')!.click();
    expect(store.state.chickenCount).toBe(mission.choices[0].rewardChicken);
    expect(root.textContent).toContain(mission.choices[0].outcome);
    expect(sound.playChickenPickup).toHaveBeenCalledTimes(1);

    // Return to bookstore & sell 1 poultry for +$14 CAD
    root.querySelector<HTMLButtonElement>('[data-action="poultry-mission-return"]')!.click();
    expect(root.querySelector('[data-action="sell-poultry"]')).not.toBeNull();
    root.querySelector<HTMLButtonElement>('[data-action="sell-poultry"]')!.click();

    expect(store.state.dollars).toBe(56);
    expect(store.state.chickenCount).toBe(mission.choices[0].rewardChicken - 1);
    expect(sound.playRegisterChime).toHaveBeenCalledTimes(1);

    // Buy a book from the 2-item front table and verify Dillon's ironic bookstore sigh appears
    const buyBtn = root.querySelector<HTMLButtonElement>('[data-action="buy-book"]:not([disabled])')!;
    const boughtBookId = buyBtn.dataset.book!;
    const allBooks = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS];
    const boughtBook = allBooks.find((b) => b.id === boughtBookId)!;
    const expectedSigh = [...BOOK_PURCHASE_SIGHS, ...EXTRA_BOOK_PURCHASE_SIGHS][0];

    buyBtn.click();
    expect(store.state.ownedBookIds).toEqual([boughtBookId]);
    expect(sound.playRegisterChime).toHaveBeenCalledTimes(2);
    expect(root.textContent).toContain(boughtBook.dillonComment);
    expect(root.textContent).toContain(expectedSigh);
    // Inner thought overlay is intentionally suppressed while a modal is open so nothing ever overlaps!
    expect(document.querySelector('#thought-host .inner-thought-caption')).toBeNull();
  });

  it('runs Toronno Thelema Gathering as a live simulated meandering place without overtalk meta-narration', () => {
    const { root, sound, ui } = setupStartedUI();

    ui.openThelemaGathering();
    expect(sound.playBeerClink).toHaveBeenCalledTimes(1);
    // Must NEVER narrate or announce that they overtalk — they just do it!
    expect(root.textContent?.toLowerCase()).not.toContain('talking over each other');
    expect(root.textContent).not.toContain('Escalating Meta-Symbolic Convocation');
    expect(root.textContent).not.toContain('Meta-Symbolism Tier');
    expect(root.textContent).toContain('Darron');

    // Listen longer -> new meandering wizard line appears
    const listenBtn = root.querySelector<HTMLButtonElement>('[data-action="thelema-step-live"]');
    expect(listenBtn).not.toBeNull();
    listenBtn!.click();

    // Dillon tries to say something about Crowley -> wizards immediately meander on
    const sayBtn = root.querySelector<HTMLButtonElement>('[data-action="thelema-dillon-say"]');
    expect(sayBtn).not.toBeNull();
    sayBtn!.click();
    expect(root.textContent).toContain('Dillon');

    // Grab a beer
    const beerBtn = root.querySelector<HTMLButtonElement>('[data-action="thelema-beer"]');
    expect(beerBtn).not.toBeNull();
    beerBtn!.click();
    expect(root.textContent).toContain('Have a beer (1)');
  });

  it('waits after each Zen exchange and cycles seven distinct thoughts', () => {
    const {ui,root}=setupStartedUI();
    const thought=vi.spyOn(ui,'showInnerThought').mockImplementation(()=>{});
    for(let i=0;i<8;i++){
      ui.openWanderer(ZEN_MASTERS[0].id);
      for(const action of ['zen-next','zen-next','close-modal'])
        root.querySelector<HTMLButtonElement>(`.dialog-bottom-box [data-action="${action}"]`)!.click();
      vi.advanceTimersByTime(9900);
      expect(thought).toHaveBeenCalledTimes(i);
      vi.advanceTimersByTime(100);
      expect(thought).toHaveBeenCalledTimes(i+1);
    }
    const lines=thought.mock.calls.map(call=>call[0]);
    expect(new Set(lines).size).toBe(7);
    expect(lines[7]).toBe(lines[0]);
  });

  it('allows every rebuff and one Disbar exchange after five distinct masters without loot',()=>{
    const {ui,root,store}=setupStartedUI();
    const before=JSON.stringify([store.state.inventory,store.state.dollars,store.state.collectedCardIds]);
    const press=(action:string)=>root.querySelector<HTMLButtonElement>('.dialog-bottom-box [data-action="'+action+'"]')!.click();
    for(const [index,m] of [...ZEN_MASTERS].reverse().entries()){
      expect(resolveStrangerWorldName(m.id,m.name,store.state.phase,false,'zen')).toBe('Zen Master');
      for(const [i,[,reject]] of m.choices.entries()){
        ui.openWanderer(m.id);
        expect(store.hasSpokenToNpc(m.id)).toBe(true);
        expect(root.querySelector('.modal-title')?.textContent).toBe(m.name);
        for(let n=0;n<4;n++) press('zen-next');
        const choices=root.querySelectorAll<HTMLButtonElement>('[data-action="zen-choice"]');
        expect(choices).toHaveLength(3);
        choices[i].click();
        press('zen-next');
        expect(root.textContent).toContain(reject);
        for(let n=0;n<7;n++) press('zen-next');
        expect(root.textContent).toContain(m.farewell);
        press('close-modal');
        if(index===4 && i===0){
          expect(root.querySelector('[data-msgid="zen-dillon"]')).toBeTruthy();
          vi.advanceTimersByTime(1100);
          expect(root.querySelector('[data-msgid="zen-coalbucket"]')?.textContent).toContain('stayed with Ewk');
          root.querySelector<HTMLButtonElement>('[data-action="close-phone"]')!.click();
        }else expect(root.querySelector('.phone-shell')).toBeNull();
      }
    }
    expect(JSON.stringify([store.state.inventory,store.state.dollars,store.state.collectedCardIds])).toBe(before);
    store.saveToSlot('slot_1');
    const restored=new GameStore();
    expect(restored.loadFromSlot('slot_1')).toBe(true);
    expect(restored.state.patchFlags?.zenDisbar).toBe(true);
    expect(ZEN_MASTERS.every(m=>restored.hasSpokenToNpc(m.id))).toBe(true);
  });

  it('keeps the frame rate warning beside world reflections in both states', () => {
    const {root} = setupStartedUI();
    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
    for (let i=0;i<2;i++) {
      const toggle=root.querySelector<HTMLButtonElement>('[data-action="worldReflections"]')!;
      expect(toggle.getAttribute('aria-describedby')).toBe('reflections-warning');
      expect(toggle.parentElement!.querySelector('#reflections-warning')?.textContent).toContain('reduce frame rate');
      toggle.click();
    }
  });

  it('groups lighting with detail while keeping reflections opt-in', () => {
    const { root, store, scene } = setupStartedUI();
    store.startHighGraphics();
    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
    const click = (selector: string) => root.querySelector<HTMLButtonElement>(selector)!.click();
    const selected = () => [...root.querySelectorAll<HTMLElement>('.visual-mode[aria-pressed=true]')].map(el => el.dataset.preset);
    expect(root.querySelectorAll('.visual-mode')).toHaveLength(4);
    expect(root.querySelectorAll('.effect-switch')).toHaveLength(1);
    expect(selected()).toEqual(['very-high']);
    expect(store.worldReflections).toBe(false);
    expect(root.querySelector('.settings-modal-wide')?.textContent).not.toMatch(/daylight|daytime|daybreak|sunlit|before dawn/i);
    click('[data-action="worldReflections"]');
    click('[data-preset="balanced"]');
    expect([store.shadowsEnabled,store.worldReflections]).toEqual([true,true]);
    click('[data-preset="low-end"]');
    expect(store.state.settings.lowPerformanceMode).toBe(true);
    expect([store.shadowsEnabled,store.worldReflections]).toEqual([false,false]);
    click('[data-preset="high-gothic"]');
    expect(scene.applyGraphicsQuality).toHaveBeenLastCalledWith('high','high');
    expect([store.shadowsEnabled,store.worldReflections]).toEqual([true,false]);
    expect(selected()).toEqual(['high-gothic']);
    expect(Object.values(store.visualExtras)).toEqual([false,false,false]);
    click('[data-preset="very-high"]');
    expect(selected()).toEqual(['very-high']);
    expect(scene.applyGraphicsQuality).toHaveBeenLastCalledWith('high','high');
    expect(Object.values(store.visualExtras)).toEqual([true,true,true]);
  });
});
