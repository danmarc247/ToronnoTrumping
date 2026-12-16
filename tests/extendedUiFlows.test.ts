// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import { BILLIONAIRE_SPECS } from '../src/data/billionairesNpcs';
import { NOBLE_SPECS } from '../src/data/noblesNpcs';
import { transmissions } from '../src/data/uncleAl';
import { argumentsWithNollid, afterNollid, suspectCoalbucket } from '../src/data/nollid';
import { EMPORIUM, wares, branches, RIDDLES } from '../src/data/greenParsley';
import { availableReadings, bookmark, discussed, metPhelan, nextPhelanThought, startVisit } from '../src/engine/phelanVisits';
import { readingIds, readings } from '../src/data/phelanReadings';
import { resumeMusings } from '../src/data/readingNotes';
import { KENNEL, GUIDE, subjects, sessions } from '../src/data/phelan';
import { CAVE, cities, exhibits, reflections } from '../src/data/specialVisits';
import { getBookRarity } from '../src/data/shopsAndEvents';
import { choices } from '../src/data/nightEdition';
import { ORDO } from '../src/data/worldMap';
import { EDGY_BOOKS } from '../src/data/shopsAndEvents';
import { GameUI } from '../src/ui/GameUI';
import { PRODUCE_SHOPS } from '../src/data/shopsAndEvents';
import {
  ALLEY_MARGINALIA,
  BOOKSTORE_DREAM_NAMES,
  CAT_OCCULT_NAMES,
  PAYPHONE_SPOTS,
  PIRATE_RADIO_BULLETINS
} from '../src/data/toronnoFeatures';
import { ThelemaGatheringSim } from '../src/scene/ThelemaSimulation';
import { CROWLEY_SALON_NPCS, PARLOUR_BUILDINGS } from '../src/data/crowleySalonNpcs';
import { CROWLEY_PRIMARY_ARCHIVES, CROWLEY_SCHOLARLY_FOOTNOTES, DILLON_BOOK_STASH_QUOTATIONS } from '../src/data/crowleyScholarlyArchive';
import { THELEMAPEDIA_MAIN_URL } from '../src/data/thelemapediaIndex';
import type { GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';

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

function createMockScene(): GameSceneController {
  return {
    syncProgressVisuals: vi.fn(),
    startBurningFinale: vi.fn(),
    cancelBurningFinale: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    syncLoadedSavePosition: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn((_id, _snap, cb) => {
      if (typeof cb === 'function') cb();
    }),
    exitBuildingScene: vi.fn(),
    interactByLabel: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    triggerThelemaGatheringNow: vi.fn(() => ({ name: 'Upstairs Lodge above Queen & Yonge', x: 26, z: 10 })),
    getThelemaSim: vi.fn(() => new ThelemaGatheringSim()),
    setLowPerformanceMode: vi.fn(),
    applyGraphicsQuality: vi.fn(),
    setWeatherMode: vi.fn(),
    boardNearestStreetcar: vi.fn(() => '501 Queen Streetcar'),
    dismountStreetcar: vi.fn(),
    getFps: vi.fn(() => 60),
    getPerformanceStats: vi.fn(() => ({
      fps: 60,
      frameMs: 16.5,
      drawCalls: 40,
      triangles: 17500,
      geometries: 110,
      textures: 22,
      programs: 8,
      pixelRatio: 1,
      heapMb: 61.8,
      textureQuality: 'medium' as const,
      detailQuality: 'medium' as const,
      location: 'Toronno Streets'
    })),
    dispose: vi.fn()
  } as unknown as GameSceneController;
}

function createMockSound(): SoundEngine {
  return {
    unlock: vi.fn(),
    setMode: vi.fn(),
    getMode: vi.fn(() => 'streets'),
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
    playCatMeow: vi.fn(),
    playMouseSqueak: vi.fn(),
    playSubtleInteraction: vi.fn(),
    playUiOpen: vi.fn(),
    playUiSelect: vi.fn(),
    playGothicCue: vi.fn(),
    cycleStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    prevStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    getCurrentStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    getStreetMoodCount: vi.fn(() => 10),
    dispose: vi.fn()
  } as unknown as SoundEngine;
}

describe('Toronno Trumping — Extended UI Flows & Living-City Features', () => {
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

  function setupNight() {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const scene = Object.assign(createMockScene(), { pointWayTo: vi.fn(), vanishNollid: vi.fn() });
    const sound = Object.assign(createMockSound(), { playHungerRelief: vi.fn() });
    const ui = new GameUI(root, store, scene, sound);
    const click = (action: string) => {
      const button = root.querySelector<HTMLButtonElement>(`[data-action="${action}"]`);
      expect(button, action).toBeTruthy();
      button!.click();
    };
    return { root, store, scene, sound, ui, click };
  }

  it('gives a triggered musing silence after fading while allowing a manual thought', () => {
    const {ui,store} = setupNight();
    ui.showInnerThought('A short reflection.');
    const count=()=>store.state.musingLog?.length;
    const before=count();
    vi.advanceTimersByTime(24000);
    ui.triggerAmbientThought();
    expect(count()).toBe(before);
    vi.advanceTimersByTime(2000);
    ui.triggerAmbientThought();
    expect(count()).toBe(Number(before)+1);
    ui.showInnerThought('Another reflection.');
    ui.triggerAmbientThought(true);
    expect(count()).toBe(Number(before)+3);
  });

  it('reserves seven game-aware reactions for completed counterfeit exchanges',()=>{
    const {ui,root,click}=setupNight();
    expect(new Set(Object.values(suspectCoalbucket)).size).toBe(7);
    for(const [id,line] of Object.entries(suspectCoalbucket)){
      expect(argumentsWithNollid[Number(id)]).toBeDefined();
      expect(line).toContain('Coalbucket');
      expect(line).toMatch(/game/i);
    }
    ui.openNollid();
    for(const _line of argumentsWithNollid[0]) click('nollid-next');
    vi.advanceTimersByTime(2000);
    expect(document.querySelector('.inner-thought-caption')?.textContent).toContain(suspectCoalbucket[0]);
    ui.openNollid();
    click('close-modal');
    vi.advanceTimersByTime(2000);
    expect(document.querySelector('.inner-thought-caption')?.textContent).toContain(afterNollid[1]);
  });

  it('opens the exact unread message in Disbar without clearing unrelated hints',()=>{
    const {store,root,click}=setupNight();
    for(let i=0;i<14;i++)store.recordWetStep();
    store.unlockCoalbucketHint('cb_major_20');
    store.unlockCoalbucketHint('cb_major_19');
    click('toggle-phone');
    root.querySelector<HTMLElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
    expect(store.getUnreadCoalbucketCount()).toBe(2);
    root.querySelector<HTMLElement>('[data-message="cb_major_20"]')!.click();
    expect(root.querySelector('.disbar-highlight')?.getAttribute('data-msgid')).toBe('inbox_cb_major_20');
    expect(root.querySelector('.disbar-highlight')?.textContent).toContain(store.coalbucketMap.get('cb_major_20')!.zenParadoxTitle);
    expect(store.getUnreadCoalbucketCount()).toBe(1);
  });

  it('opens the Menu on an idle Escape and closes an existing panel without replacing it', () => {
    const {ui,root}=setupNight();
    const esc=(repeat=false)=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',repeat}));
    const menu=()=>root.querySelector('[data-action="open-settings"]')?.classList.contains('active');
    esc();
    expect(menu()).toBe(true);
    esc(true);
    expect(menu()).toBe(true);
    esc();
    expect(menu()).toBe(false);
    ui.openHemp();
    esc();
    expect(menu()).toBe(false);
    expect(root.querySelector('[data-action="hemp-next"]')).toBeNull();
  });

  it('refuses every displayed item, preserves the conversation, and awards the green book just once',()=>{
    const {ui,root,store,click}=setupNight();
    ui.openHemp();
    click('hemp-next');
    expect(root.textContent).toContain('69.');
    const before=structuredClone(store.state);
    click('hemp-browse');
    for (const [i,[name,price,thought]] of wares.entries()){
      const button=root.querySelector<HTMLButtonElement>(`[data-action="hemp-buy"][data-value="${i}"]`)!;
      expect(button.closest('.item-card')?.textContent).toContain(name);
      expect(button.textContent).toBe('Buy · $'+price);
      button.click();
      expect(root.textContent).toContain(thought);
      click('hemp-browse');
    }
    expect(store.state).toEqual(before);
    click('hemp-talk');
    const topic=(id:string)=>{
      root.querySelector<HTMLButtonElement>(`[data-action="hemp-topic"][data-value="${id}"]`)!.click();
      for(let n=0;n<10&&root.querySelector('[data-action="hemp-next"]');n++)click('hemp-next');
    };
    for(const [parent,options] of Object.entries(branches))for(const [id] of options){
      topic(parent);
      topic(id);
    }
    topic('farewell');
    topic('farewell');
    expect(store.loadFromStorage()?.ownedBookIds).toEqual([RIDDLES.id]);
    expect(getBookRarity(RIDDLES.id)).toBe('uncommon');
    expect(store.state.collectedCardIds).toEqual(before.collectedCardIds);
    click('close-modal');
    ui.openBookshelf();
    root.querySelector<HTMLElement>(`[data-open-book="${RIDDLES.id}"]`)!.click();
    expect(root.textContent).toContain(RIDDLES.dillonComment);
  });

  it('introduces the kennel once, only asks about cards after meeting, and spaces reminders',()=>{
    const s=createInitialSaveState(), start=1_000_000;
    s.phase='exploring_night';
    delete s.patchFlags;
    s.collectedCardIds=['major_21'];
    expect(nextPhelanThought(s,start+239999,start)).toBeUndefined();
    expect(nextPhelanThought(s,start+240000,start)).toContain('introduce myself');
    expect(nextPhelanThought(s,start+1000000,start)).toBeUndefined();
    const visit=start+1100000;
    expect(startVisit(s,visit)).toBe('hello');
    s.collectedCardIds.push('major_20');
    expect(nextPhelanThought(s,visit+119999,start)).toBeUndefined();
    expect(nextPhelanThought(s,visit+120000,start)).toContain('The Aeon… Should I ask Phelan about it?');
    expect(nextPhelanThought(s,visit+839999,start)).toBeUndefined();
    expect(nextPhelanThought(s,visit+840000,start)).toContain('Phelan');
    const old=createInitialSaveState();
    old.ownedBookIds=[GUIDE.id];
    expect(metPhelan(old)).toBe(true);
    expect(startVisit(old,start)).toBe('referral');
  });

  it('reads all twenty cards with sources, keeps a bookmark across reload and preserves the main quest',()=>{
    const {ui,store,click,root}=setupNight();
    const active=store.state.activeQuestCardId;
    store.state.patchFlags={thirdPartyFlag:'keep'};
    expect(availableReadings(store.state)).toHaveLength(0);
    expect(readingIds).toHaveLength(20);
    const longest=Math.max(...readingIds.map(key=>readings[key][1].length));
    const finish=()=>{ for(let i=0;i<longest && root.querySelector('[data-action="phelan-next"]');i++) click('phelan-next'); };
    ui.openVisit('phelan');
    finish();
    expect(root.querySelector('[data-action="phelan-library"]')).toBeNull();
    expect(root.querySelector('.phelan-hint')?.textContent).toContain('Come back regularly');
    for(const [i,id] of readingIds.entries()){
      expect(store.cardMap.has(id)).toBe(true);
      store.state.collectedCardIds.push(id);
      ui.render();
      click('phelan-library');
      expect(root.querySelectorAll('.phelan-list button')).toHaveLength(i+1);
      expect(root.querySelector('.phelan-hint')?.textContent).toContain(`${i+1} of 20 discussions unlocked`);
      expect(root.querySelector('.phelan-hint')?.textContent).toContain(i===19?'Return any time':'Come back regularly');
      const choose=()=>root.querySelector<HTMLButtonElement>(`.phelan-list [data-value="${id}"]`)!.click();
      choose();
      expect(root.querySelectorAll('.phelan-notes svg line')).toHaveLength(22);
      expect(root.querySelector('.phelan-notes')?.textContent).toContain('The Book of Thoth');
      expect(readings[id][1].length).toBeGreaterThanOrEqual(9);
      expect(discussed(store.state,id)).toBe(false);
      if(!i) {
        click('phelan-next');click('phelan-next');click('phelan-prev');
        click('close-modal');
        expect(store.loadSavedGame()).toBe(true);
        expect(bookmark(store.state,id)).toBe(1);
        ui.openVisit('phelan');finish();click('phelan-library');choose();
        expect(root.textContent).toContain(readings[id][1][1][1]);
      }
      finish();
      expect(discussed(store.state,id)).toBe(true);
      expect(root.textContent).toContain(readings[id][1].at(-1)![1]);
    }
    const saved=store.loadFromStorage()!;
    expect(saved.activeQuestCardId).toBe(active);
    expect(saved.patchFlags?.thirdPartyFlag).toBe('keep');
    expect(saved.ownedBookIds).toEqual([]);
    expect(saved.collectedCardIds).toEqual(readingIds);
  });

  it('tracks both friends as optional detours and refers to GreenParsley on a separate visit',()=>{
    const {ui,store,click,scene,root}=setupNight();
    const previous=store.state.activeQuestCardId;
    store.state.patchFlags={phelanInvited:true};
    click('open-quest-log');click('guide-phelan');
    expect(scene.pointWayTo).toHaveBeenLastCalledWith(expect.any(Number),expect.any(Number),KENNEL.name,expect.any(Number),'visit',KENNEL.id);
    store.state.currentBuildingId=KENNEL.id;
    ui.openVisit('phelan');
    click('close-modal');ui.openVisit('phelan');
    expect(root.textContent).not.toContain('GreenParsley');
    click('close-modal');store.exitBuilding();
    ui.openVisit('phelan');
    for(let i=1;i<sessions.referral.length;i++)click('phelan-next');
    click('guide-hemp');
    expect(scene.pointWayTo).toHaveBeenLastCalledWith(expect.any(Number),expect.any(Number),expect.any(String),expect.any(Number),'visit','hemp_emporium');
    expect(store.state.activeQuestCardId).toBe(previous);
    expect(store.loadFromStorage()?.patchFlags?.phelanReferral).toBe(true);
  });

  it('shows one of four Coalbucket thoughts only after the load intro clears',()=>{
    const {ui,store}=setupNight();
    expect(new Set(resumeMusings).size).toBe(4);
    const resumed=()=>store.state.musingLog?.filter(m=>resumeMusings.some(t=>t===m.text))??[];
    ui.updateOverlay([],0,0);
    expect(resumed()).toHaveLength(0);
    const resume=ui as unknown as {applyLoadedStateToSceneAndAudio():void};
    resume.applyLoadedStateToSceneAndAudio();
    ui.updateOverlay([],0,0);
    expect(resumed()).toHaveLength(0);
    vi.advanceTimersByTime(30000);
    ui.updateOverlay([],0,0);
    vi.advanceTimersByTime(30000);
    ui.updateOverlay([],0,0);
    expect(resumed()).toHaveLength(1);
  });

  it('lets Phelan finish each topic through dog interruptions and keeps his legendary book on reload',()=>{
    const {ui,root,store,click,sound}=setupNight();
    const bark=vi.fn(),play=vi.fn();
    Object.assign(sound,{playBark:bark,playPhelan:play});
    ui.openVisit('phelan');
    const advance=()=>{
      for(let i=0;i<10&&root.querySelector('[data-action="phelan-next"]');i++)click('phelan-next');
    };
    advance();
    for(const [id] of subjects){
      root.querySelector<HTMLButtonElement>(`[data-action="phelan-topic"][data-value="${id}"]`)!.click();
      advance();
      expect(root.textContent).toContain(sessions[id].at(-1)![1]);
    }
    expect(bark).toHaveBeenCalled();
    expect(play).toHaveBeenCalledTimes(2);
    expect(store.loadFromStorage()?.ownedBookIds).toEqual([GUIDE.id]);
    expect(getBookRarity(GUIDE.id)).toBe('legendary');
    expect(store.receiveVisitBook(GUIDE.id)).toBe(false);
    expect(store.state.collectedCardIds).toEqual([]);
  });

  it('cycles all four business addresses, with distinct inspection lines for each exhibit',()=>{
    const {ui,root,click}=setupNight();
    ui.openVisit('sign');
    for(const city of cities){
      expect(root.textContent).toContain(city);
      expect(root.textContent).not.toContain('Four destinations');
      click('cave-sign');
    }
    expect(root.textContent).toContain(cities[0]);
    for(const [key,[,line]] of Object.entries(exhibits)){
      if(key==='sign') continue;
      ui.openVisit(key);
      expect(root.textContent).toContain(line);
    }
  });

  it.each([EMPORIUM,KENNEL,CAVE])('keeps $id optional and spaces out visit thoughts across a reload', room=>{
    const {store}=setupNight();
    vi.useFakeTimers();
    const t=Date.now();
    store.enterBuilding(room.id);
    expect(store.loadFromStorage()?.currentBuildingId).toBe(room.id);
    expect(store.nextVisitEvent(t+600000)).toBeUndefined();
    store.exitBuilding();
    const resume=new GameStore(store.loadFromStorage()!,'memory');
    const lines=reflections[room.id as keyof typeof reflections];
    expect(resume.nextVisitEvent(t+100)).toBeUndefined();
    expect(resume.nextVisitEvent(t+7000)).toBe(lines[0]);
    expect(resume.nextVisitEvent(t+10000)).toBeUndefined();
    expect(resume.nextVisitEvent(t+133000)).toBe(lines[1]);
    expect(resume.nextVisitEvent(t+176000)).toBe(room===CAVE?'cave-message':undefined);
    expect(resume.nextVisitEvent(t+240000)).toBe(lines[2]);
    expect(resume.nextVisitEvent(t+600000)).toBeUndefined();
    expect(resume.state.collectedCardIds).toEqual([]);
  });

  it('keeps the gallery out of the revealed map until unlocked and lists it only among special buildings', () => {
    const {store,root,click} = setupNight();
    store.state.mapFogRevealed = true;
    store.markAreaExplored(ORDO.x,ORDO.z);
    const tab = (id:string) => root.querySelector<HTMLButtonElement>(`[data-action="map-list-tab"][data-tab="${id}"]`)!.click();
    store.state.collectedCardIds = store.majorCards.slice(0,21).map(c=>c.id);
    click('open-map');
    tab('venues');
    expect(root.innerHTML).not.toContain(ORDO.id);
    expect(root.textContent).not.toContain(ORDO.name);
    store.state.collectedCardIds = store.majorCards.map(c=>c.id);
    tab('landmarks');
    expect(root.textContent).not.toContain(ORDO.name);
    tab('venues');
    expect(root.textContent).toContain(ORDO.name);
  });

  it('lets the reader go forward and back in both bookshop conversations without buying', () => {
    const {ui,root,store} = setupNight();
    ui.openBookstore('book_queen');
    const before = store.state.dollars;
    for (const [tab, step] of [['shopkeeper','shop'],['lore','lore']]) {
      root.querySelector<HTMLButtonElement>(`[data-action="bookstore-tab"][data-tab="${tab}"]`)!.click();
      const page = () => root.querySelectorAll<HTMLButtonElement>(`[data-action="bookstore-${step}-step"]`);
      const greeting = root.textContent;
      page()[page().length-1].click();
      expect(root.textContent).not.toBe(greeting);
      page()[0].click();
      expect(root.textContent).toBe(greeting);
    }
    expect(store.state.dollars).toBe(before);
  });

  it('keeps the basket through price objections, clerk replies and removing an item', () => {
    const {ui,root,store,click} = setupNight();
    const tab = (id:string) => root.querySelector<HTMLButtonElement>(`[data-action="produce-tab"][data-tab="${id}"]`)!.click();
    const before = store.state.dollars;
    ui.openProduceShop(PRODUCE_SHOPS[0].id);
    click('produce-toggle-basket');
    tab('trade');
    click('produce-clerk-step');
    expect(root.textContent).toContain('Back');
    click('produce-object-price');
    expect(root.textContent).toContain('Chat Again');
    click('produce-clerk-step');
    expect(root.textContent).toContain('Rough shift');
    tab('browse');
    expect(root.textContent).toContain('Checkout (1)');
    click('produce-toggle-basket');
    tab('basket');
    expect(root.querySelector('[data-action="produce-checkout"]')).toBeNull();
    expect(store.state.dollars).toBe(before);
  });

  it('disables unaffordable checkout and lets Dillon barter greens with his last poultry', () => {
    const {ui,root,store} = setupNight();
    Object.assign(store.state,{dollars:0,chickenCount:1,organicNourishment:10});
    ui.openProduceShop(PRODUCE_SHOPS[0].id);
    root.querySelector<HTMLButtonElement>('[data-action="produce-toggle-basket"][data-produce="__staple_greens__"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-tab"][data-tab="basket"]')!.click();
    const checkout = (mode:string) => root.querySelector<HTMLButtonElement>(`[data-action="produce-checkout"][data-mode="${mode}"]`)!;
    expect(checkout('cash').disabled).toBe(true);
    checkout('barter').click();
    expect(store.state).toMatchObject({dollars:0,chickenCount:0,organicNourishment:48});
    expect(root.querySelector('[data-action="produce-checkout"]')).toBeNull();
  });

  it('cycles the altar readings without granting or charging for shop items', () => {
    const {ui,root,store,click} = setupNight();
    store.state.chickenCount = 0;
    ui.openAltar('wax_foundry');
    const before = {...store.state.inventory};
    click('altar-note-next');
    click('altar-note-next');
    expect(root.textContent).toContain('Reading 3 / 3');
    click('altar-note-reset');
    expect(root.textContent).toContain('Sanctuary Note');
    const buttons = root.querySelectorAll<HTMLButtonElement>('[data-action="buy-item"]');
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) {
      root.querySelector<HTMLButtonElement>(`[data-action="buy-item"][data-item="${button.dataset.item}"]`)!.click();
      expect(root.textContent).toContain('Requires');
    }
    expect(store.state.inventory).toEqual(before);
    expect(store.state.chickenCount).toBe(0);
  });

  it('routes a vacant shop to the landlord and a leased shop to the interior', () => {
    const {ui,root,store,scene,click} = setupNight();
    ui.openDillonBookstoreWindow();
    expect(root.querySelector('[data-action="enter-dillon-store-now"]')).toBeNull();
    click('open-andy-ryan');
    expect(root.textContent).toContain('Andy Ryan');
    click('andy-next-lecture');
    click('andy-step-next');
    expect(root.textContent).toContain('Blocking Your Exit');
    expect(store.state.dillonStoreRented).toBeFalsy();
    store.state.dillonStoreRented = true;
    ui.openDillonBookstoreWindow();
    click('enter-dillon-store-now');
    expect(scene.enterBuildingScene).toHaveBeenCalledWith('dillon_bookstore',true,expect.any(Function));
  });

  it.each([...choices])('saves the counter reply %s only once', choice => {
    const {ui,root,store,click} = setupNight();
    store.state.dillonStoreRented = true;
    store.state.currentBuildingId = 'dillon_bookstore';
    ui.openDillonBookstoreWindow();
    click('serve-customer');
    root.querySelector<HTMLButtonElement>(`[data-action="customer-answer"][data-index="${choices.indexOf(choice)}"]`)!.click();
    expect(root.querySelector('[data-action="customer-answer"]')).toBeNull();
    expect(store.loadFromStorage()?.patchFlags).toMatchObject({customers:1,shopChoice:choice});
  });

  it('shows a single side turn and returns to the same conversation without changing any quest', () => {
    const {ui, root, store, click} = setupNight();
    ui.openWanderer('wanderer_the_workds');
    while (root.querySelector('[data-action="wanderer-beat-next"]')) click('wanderer-beat-next');
    const line = () => {
      const shown = [...root.querySelectorAll('.conversation-panel .rpg-dialog-card')].filter(c=>!c.closest('[data-turn-hidden]'));
      expect(shown).toHaveLength(1);
      return shown[0].querySelector('.rpg-dialog-line')?.textContent;
    };
    const greeting = line();
    const before = structuredClone(store.state);
    click('workds-copium-habit');
    const answer = line();
    expect(answer).not.toBe(greeting);
    expect(root.querySelector('[data-action="wanderer-aside-back"]')?.closest('[data-turn-hidden]')).toBeTruthy();
    click('dialog-turn-next');
    expect(line()).toContain('Crowley');
    ui.render();
    expect(line()).toContain('Crowley');
    click('dialog-turn-prev');
    expect(line()).toBe(answer);
    click('dialog-turn-next');
    click('wanderer-aside-back');
    expect(line()).toBe(greeting);
    expect(store.state).toEqual(before);
  });

  it('persists Very High locally and disables its effects in low performance mode', () => {
    const {store} = setupNight();
    store.updateGraphicsQuality('high','high',false,true);
    const fresh = new GameStore(createInitialSaveState());
    expect(fresh.visualExtras).toEqual({bloom:true,depthOfField:true,surfaceRelief:true});
    fresh.setLowPerformanceMode(true);
    expect(fresh.visualExtras).toEqual({bloom:false,depthOfField:false,surfaceRelief:false});
  });

  it('reads from shelves, records each volume once when paging or closing and varies rereads', () => {
    const {ui, root, store, click} = setupNight();
    const [one,two] = EDGY_BOOKS;
    store.state.ownedBookIds = [one.id,two.id];
    ui.openBookshelf();
    expect(root.querySelector<HTMLElement>('[data-action="relics-tab"]')?.dataset.tab).toBe('books');
    const read = () => root.querySelector<HTMLElement>(`[data-open-book="${one.id}"]`)!.click();
    read();
    click('book-reader-step');
    const note = store.state.musingLog?.at(-1)?.text;
    expect(note).toContain(one.title);
    click('close-book-reader');
    expect(root.querySelector('.reading-note')?.textContent).toContain(two.title);
    read();
    click('close-book-reader');
    expect(store.state.musingLog?.at(-1)?.text).not.toEqual(note);
    expect(store.loadFromStorage()?.musingLog?.slice(-3)).toEqual(store.state.musingLog?.slice(-3));
  });

  it('replaces an audience with an inner thought and returns without advancing it', () => {
    const {ui, root, store, click} = setupNight();
    store.state.collectedCardIds = ['major_21','major_20'];
    for (const spec of [BILLIONAIRE_SPECS[0],NOBLE_SPECS[0]]) {
      ui.openWanderer(spec.id);
      const greeting = root.querySelector('.rpg-dialog-line')!.textContent;
      click('reveal-inner-voice');
      expect(root.textContent).not.toContain(greeting);
      expect(root.querySelectorAll('.rpg-dialog-card')).toHaveLength(1);
      click('conversation-back');
      expect(root.textContent).toContain(greeting);
      click('close-modal');
    }
  });

  it('routes all eight complaints through saved referrals and pays only Carver’s five dollars', () => {
    const {ui, store, click, scene} = setupNight();
    const initial = store.state.dollars;
    const visited = new Set<string>();
    for (let i=0; i<NOBLE_SPECS.length; i++) {
      const id = BILLIONAIRE_SPECS[i%BILLIONAIRE_SPECS.length].id;
      store.state.billionaireCooldownUntil = {[id]: Date.now()+100000};
      ui.openWanderer(id);
      for (let j=0;j<5;j++) click('shift-next');
      const target = String(store.loadFromStorage()?.patchFlags?.shiftTarget);
      expect(visited.has(target)).toBe(false);
      visited.add(target);
      ui.openWanderer(target);
      for (let j=0;j<5;j++) click('shift-next');
      expect(store.state.patchFlags?.shiftTarget).toBeUndefined();
      expect(store.state.dollars).toBe(initial + (visited.has('wanderer_esquire_carver') ? 5 : 0));
    }
    expect(scene.pointWayTo).toHaveBeenCalledTimes(8);
  });

  it('gates Uncle Al behind the Tree and pairs all ten fragments with their own reflections',()=>{
    const {ui,store,scene,root,click}=setupNight();
    ui.openNollid(true);
    expect(root.querySelector('[data-action="nollid-next"]')).toBeNull();
    store.state.treeAwakenedSeen=true;
    expect(new Set(transmissions.map(t=>t[3])).size).toBe(10);
    for(const lines of transmissions){
      ui.openNollid(true);
      for(let i=0;i<3;i++){
        expect(root.textContent).toContain('The Ghost of Uncle Al');
        click('nollid-next');
      }
      vi.advanceTimersByTime(2000);
      expect(store.state.musingLog?.at(-1)?.text).toBe(lines[3]);
    }
    expect(store.loadFromStorage()?.patchFlags?.uncleAlVisits).toBe(10);
    expect(store.state.patchFlags?.nollidVisits).toBeUndefined();
    expect(scene.vanishNollid).toHaveBeenCalledTimes(10);
  });

  it('keeps Coalbucket from spoiling the first invitation to Phelan',()=>{
    const {store,root,click}=setupNight();
    for(let i=0;i<14;i++) store.recordWetStep();
    store.setActiveQuest('major_21');
    store.state.patchFlags={coalAsides:5,caveContacted:true};
    click('toggle-phone');
    root.querySelector<HTMLElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
    click('pester-coalbucket');
    vi.advanceTimersByTime(1600);
    expect(root.querySelector('.phone-screen')!.textContent).not.toContain('Phelan');
    expect(root.querySelector('[data-action="cb-reply"]')).toBeTruthy();
  });

  it.each([[2,'GreenParsley'],[5,'Phelan']] as const)('keeps the reply available after contact %i', (count,name)=>{
    const {store,root,click}=setupNight();
    for(let i=0;i<14;i++) store.recordWetStep();
    store.setActiveQuest('major_21');
    store.state.patchFlags={coalAsides:count,caveContacted:true,phelanInvited:true};
    click('toggle-phone');
    root.querySelector<HTMLElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
    expect(root.textContent).toContain('Were you in my place');
    click('pester-coalbucket');
    vi.advanceTimersByTime(1600);
    expect(root.querySelector('.phone-screen')!.textContent).toContain(name);
    expect(root.querySelector('[data-action="cb-reply"]')).toBeTruthy();
  });

  it('cycles fifteen doubles and remembers a linked call, a newspaper and a shop customer', () => {
    const {ui, root, store, click, scene} = setupNight();
    expect(new Set(afterNollid).size).toBe(argumentsWithNollid.length);
    for (const lines of argumentsWithNollid) {
      ui.openNollid();
      const cross = root.querySelector('.modal-close[data-action="close-modal"][aria-label="Leave"] svg');
      expect(cross?.getAttribute('width')).toBe('26');
      expect(cross?.getAttribute('height')).toBe('26');
      for (const _line of lines) click('nollid-next');
    }
    expect(scene.vanishNollid).toHaveBeenCalledTimes(15);
    ui.openPaper();
    click('close-modal');
    ui.openPayphone('pp_spadina_dundas');
    click('payphone-next');
    click('payphone-next');
    click('close-modal');
    store.state.currentBuildingId = 'dillon_bookstore';
    store.state.dillonStoreRented = true;
    ui.visitOwnShop();
    click('customer-answer');
    expect(store.loadFromStorage()?.patchFlags).toMatchObject({
      nollidVisits:15, wireTarget:'pp_harbourfront_pier', customers:1, pressSeen:expect.any(String)
    });
  });

  it('rolls coffee once per shop visit and restores the correct pace at both boundaries', () => {
    const {store, ui, click, root} = setupNight();
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.06);
    ui.openProduceShop(PRODUCE_SHOPS[0].id);
    random.mockRestore();
    const priceBefore = store.state.dollars;
    click('produce-coffee');
    expect(store.state.dollars).toBe(priceBefore - 5);
    expect(root.querySelector('[data-action="produce-coffee"]')).toBeNull();
    expect(store.buyMushroomCoffee()).toBe(false);
    expect(store.loadFromStorage()?.patchFlags?.coffeeUntil).toBe(Date.now()+90000);
    const start = Date.now();
    vi.setSystemTime(start + 29999);
    expect(store.getWalkSpeedMultiplier()).toBe(1.25);
    vi.setSystemTime(start + 30000);
    expect(store.getWalkSpeedMultiplier()).toBe(1.1);
    click('close-modal');
    ui.updateOverlay([],0,0);
    expect(store.state.musingLog?.at(-1)?.text).toContain('MAGICK');
    vi.setSystemTime(start + 89999);
    expect(store.getWalkSpeedMultiplier()).toBe(1.1);
    vi.setSystemTime(start + 90000);
    expect(store.getWalkSpeedMultiplier()).toBe(1);
  });

  it('keeps energy visible and maps produce even at zero energy', () => {
    const {store, root, ui} = setupNight();
    const energy = () => root.querySelector<HTMLButtonElement>('[data-filter="produce"]')!;
    expect(energy().textContent).toContain('68%');
    store.state.organicNourishment = 8;
    expect(store.getWalkSpeedMultiplier()).toBe(0.5);
    for(let i=0;i<120;i++) store.recordWetStep();
    ui.updateOverlay([],0,0);
    expect(energy().textContent).toContain('0%');
    expect(store.getWalkSpeedMultiplier()).toBe(0.4);
    energy().click();
    expect(root.querySelector('[data-action="map-list-tab"][data-tab="produce"].active')).toBeTruthy();
  });

  it('keeps the same issue sold out across all boxes and reloads for two minutes', () => {
    const {store, root, ui, click} = setupNight();
    ui.openPaper();
    const first = root.querySelector('.press-sheet h2')!.textContent;
    click('close-modal');
    expect(store.loadFromStorage()?.patchFlags?.nextIssueAt).toBe(Date.now()+120000);
    vi.setSystemTime(Date.now()+119999);
    ui.openPaper();
    expect(root.querySelector('.press-sheet')).toBeNull();
    vi.setSystemTime(Date.now()+1);
    ui.openPaper();
    expect(root.querySelector('.press-sheet h2')!.textContent).not.toBe(first);
  });

  it('gives three different leads to repeat billionaire visits', () => {
    const {ui, root, click} = setupNight();
    const lines = new Set<string>();
    for (const id of ['npc_shiva_broker', 'npc_ignis', 'npc_quack']) {
      ui.openNpc(id);
      const text = root.querySelector('.rpg-dialog-line')!.textContent!;
      expect(text).toContain('billionaire');
      lines.add(text);
      click('close-modal');
    }
    expect(lines.size).toBe(3);
  });

  it('lets Stephen continually ignore Dillon and leave the conversation at any point', () => {
    const {ui, root, click} = setupNight();
    ui.openWanderer('wanderer_stephen_innerrims');
    expect(root.textContent).toContain('Stephen Innerrims');
    for(let i=0;i<8;i++) click('stephen-next');
    expect(root.textContent).toContain('tofu hot dog');
    click('close-modal');
    expect(root.querySelector('[data-action="stephen-next"]')).toBeNull();
  });

  it('unlocks Winning only on successful new quests and keeps replies across saves', () => {
    const {store, root, click} = setupNight();
    store.state.totalStepsInBlood = 90;
    store.state.chickenCount = 100;
    const card = store.majorCards[0];
    const correct = card.quest.riddleChoices.findIndex(c=>c.correct);
    vi.spyOn(store,'checkRitualRequirements').mockReturnValue({...store.checkRitualRequirements(card.id), ready:true});
    store.attemptCardRitual(card.id,-1);
    expect(store.winningProgress().sent).toBe(0);
    expect(store.attemptCardRitual(card.id,correct).ok).toBe(true);
    store.attemptCardRitual(card.id,correct);
    expect(store.winningProgress().sent).toBe(1);
    click('close-modal');
    click('toggle-phone');
    root.querySelector<HTMLButtonElement>('[data-app="disbar"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-ch="winning"]')!.click();
    expect(root.textContent).toContain('winning is the only option');
    click('winning-reply');
    expect(root.textContent).toContain('managed a draw');
    expect(store.loadFromStorage()?.patchFlags?.winningAnswered).toBe(1);
  });

  it('warns at both slower speeds, complains when desperate and chimes once on recovery', () => {
    const {store, sound, root, ui} = setupNight();
    store.debugSetNourishment(47);
    expect(root.querySelector('[data-hunger]')?.textContent).toContain('99%');
    store.debugSetNourishment(9);
    expect(root.querySelector('.hunger-warning.urgent')?.textContent).toContain('51%');
    ui.triggerAmbientThought(true);
    expect(store.state.musingLog?.at(-1)?.text).toContain('🥬');
    store.state.chickenCount = 3;
    store.buyStapleGreens('barter');
    expect(sound.playHungerRelief).not.toHaveBeenCalled();
    store.buyStapleGreens('barter');
    store.buyStapleGreens('barter');
    expect(sound.playHungerRelief).toHaveBeenCalledTimes(1);
    expect(root.querySelector('.hunger-warning')).toBeNull();
  });

  it('slowly introduces HUD features, hides controls hint after 3 clicks, does not interrupt step 0 with Phone, and shows buzz reason + NEW badge on Disbar message', () => {
    const root = document.createElement('div');
    const canvas = document.createElement('canvas');
    document.body.append(canvas, root);

    const store = new GameStore(createInitialSaveState());
    const scene = createMockScene();
    const sound = createMockSound();
    new GameUI(root, store, scene, sound);

    // Start from Title Screen
    root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
    expect(store.state.phase).toBe('exploring_night');

    // Step 0: Controls hint visible, Phone is NOT shown and does NOT pop open!
    expect(root.querySelector('.controls-hint')).not.toBeNull();
    expect(root.querySelector('[data-action="toggle-phone"]')).toBeNull();
    expect(root.querySelector('.phone-shell')).toBeNull();

    // Controls hint disappears after 3 canvas clicks
    for (let i = 0; i < 3; i++) {
      canvas.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    }
    expect(root.querySelector('.controls-hint')).toBeNull();

    // Still hidden before step 32
    for (let i = 0; i < 20; i++) store.recordWetStep();
    expect(root.querySelector('[data-action="toggle-phone"]')).toBeNull();

    // Unlocks organically by step 48 (when recordWetStep emits the Phone Buzzed notice) without popping open over gameplay
    for (let i = 0; i < 28; i++) store.recordWetStep();
    const phoneBtn = root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]');
    expect(phoneBtn).not.toBeNull();
    expect(root.querySelector('.phone-shell')).toBeNull();

    // When a Coalbucket Disbar message arrives, phone button gets clear buzz reason title + "1 NEW" badge
    const entry = store.debugForceCoalbucketMessage();
    expect(entry).not.toBeNull();
    expect(sound.playDisbarPing).toHaveBeenCalled();

    const updatedPhoneBtn = root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]');
    expect(updatedPhoneBtn).not.toBeNull();
    expect(updatedPhoneBtn!.title).toContain('New Disbar message from coalbucket');
    expect(updatedPhoneBtn!.title).toContain(entry!.zenParadoxTitle);
    const badge = updatedPhoneBtn!.querySelector('.badge-count');
    expect(badge).not.toBeNull();
    expect(badge!.textContent).toContain('1 NEW');
  });

  it('completes the 3-step Payphone wrong-number call modal (Reply -> Set Receiver Down -> Walk On)', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    const spot = PAYPHONE_SPOTS[0];
    ui.openPayphone(spot.id);
    expect(store.state.answeredPayphoneIds).toContain(spot.id);
    expect(root.textContent).toContain(spot.label);

    // Step 0 -> Reply
    const replyBtn = root.querySelector<HTMLButtonElement>('[data-action="payphone-next"]');
    expect(replyBtn).not.toBeNull();
    expect(replyBtn!.textContent).toContain('Reply');
    replyBtn!.click();

    // Step 1 -> Set Receiver Down
    const downBtn = root.querySelector<HTMLButtonElement>('[data-action="payphone-next"]');
    expect(downBtn).not.toBeNull();
    expect(downBtn!.textContent).toContain('Set Receiver Down');
    downBtn!.click();

    // Step 2 -> Walk On closes modal
    const walkOnBtn = root.querySelector<HTMLButtonElement>('[data-action="close-modal"].btn-secondary');
    expect(walkOnBtn).not.toBeNull();
    expect(walkOnBtn!.textContent).toContain('Walk On');
    walkOnBtn!.click();
    expect(root.querySelector('.dialog-bottom-box')).toBeNull();
  });

  it('completes the 2-step Chalk Marginalia modal (Continue -> Walk On)', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    const item = ALLEY_MARGINALIA[0];
    ui.openMarginalia(item.id);
    expect(store.state.readMarginaliaIds).toContain(item.id);
    expect(root.textContent).toContain(item.title);
    expect(root.textContent).toContain(item.chalkText);

    // Step 0 -> Continue
    const contBtn = root.querySelector<HTMLButtonElement>('[data-action="marginalia-next"]');
    expect(contBtn).not.toBeNull();
    expect(contBtn!.textContent).toContain('Continue');
    contBtn!.click();

    // Step 1 -> Dillon's reaction + Walk On
    expect(root.textContent).toContain(item.dillonReaction);
    const walkOnBtn = root.querySelector<HTMLButtonElement>('[data-action="close-modal"].btn-secondary');
    expect(walkOnBtn).not.toBeNull();
    expect(walkOnBtn!.textContent).toContain('Walk On');
    walkOnBtn!.click();
    expect(root.querySelector('.dialog-bottom-box')).toBeNull();
  });

  it('runs the Street Cat spotting flow: Rename -> Snap to FinsterGram -> Spotted Tonight tab -> Feed scrap', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.totalStepsInBlood = 36;
    store.state.chickenCount = 3;
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    // Open street cat spotting modal (no name cycling allowed per design)
    ui.triggerCritterEasterEgg('cat', 0);
    expect(root.querySelector('.dialog-bottom-box')).not.toBeNull();
    const initialName = CAT_OCCULT_NAMES[0];
    expect(root.textContent).toContain(initialName);
    expect(root.querySelector('[data-action="cat-rename"]')).toBeNull();

    // Snap photo to FinsterGram
    root.querySelector<HTMLButtonElement>('[data-action="cat-snap"]')!.click();
    expect(store.state.spottedCats).toHaveLength(1);
    expect(store.state.spottedCats![0].name).toBe(initialName);

    // Feed scrap -> spends 1 chicken, grants +$8, marks cat as fed
    const cashBefore = store.state.dollars;
    root.querySelector<HTMLButtonElement>('[data-action="cat-feed"]')!.click();
    expect(store.state.chickenCount).toBe(2);
    expect(store.state.dollars).toBe(cashBefore + 8);
    expect(store.state.spottedCats![0].fed).toBe(true);

    // Close cat modal, open Phone -> FinsterGram -> Spotted Tonight tab
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="finstergram"]')!.click();

    const spottedTab = root.querySelector<HTMLButtonElement>('[data-action="fg-tab"][data-tab="spotted"]');
    expect(spottedTab).not.toBeNull();
    expect(spottedTab!.textContent).toContain('Spotted Tonight (1)');
    spottedTab!.click();

    const screenText = root.querySelector('.phone-screen')!.textContent!;
    expect(screenText).toContain(initialName);
    expect(screenText).toContain('Fed');
  });

  it('keeps Spad-Aina storefront strictly Vacant before rent is paid, then unlocks Dillon bookstore sign cycling once rent is paid', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    const beforeName = store.state.dreamBookstoreName ?? BOOKSTORE_DREAM_NAMES[0];
    // Before paying initial rent to Landlord Andy Ryan, it must NOT be called Dillon's store!
    ui.openDillonBookstoreWindow();
    expect(root.textContent).toContain('Vacant Spad-Aina Storefront');
    expect(root.textContent).not.toContain(beforeName);

    // Early on (< 3 cards), dynamic initial rent always stays above Dillon's wallet!
    store.state.dollars = 200;
    expect(store.getCurrentStoreRent()).toBeGreaterThan(200);
    expect(store.payDillonStoreRent().ok).toBe(false);

    // After 4+ Arcana, rent settles close to Dillon's wallet so he can finally lease his bookshop!
    store.state.collectedCardIds = ['major_21', 'major_20', 'major_19', 'major_18'];
    expect(store.getCurrentStoreRent()).toBeLessThanOrEqual(200);
    expect(store.payDillonStoreRent().ok).toBe(true);
    ui.openDillonBookstoreWindow();
    expect(root.textContent).toContain(beforeName);

    const cycleBtn = root.querySelector<HTMLButtonElement>('[data-action="cycle-bookstore-name"]');
    expect(cycleBtn).not.toBeNull();
    cycleBtn!.click();

    const expectedIdx = (BOOKSTORE_DREAM_NAMES.indexOf(beforeName) + 1) % BOOKSTORE_DREAM_NAMES.length;
    const expectedName = BOOKSTORE_DREAM_NAMES[expectedIdx];
    expect(store.state.dreamBookstoreName).toBe(expectedName);
    expect(root.textContent).toContain(expectedName);
    expect(root.textContent).toContain(`Painted sign updated to "${expectedName}".`);
  });

  it('displays Streetcar riding banner with Step Off button and dismounts via scene controller', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    const scene = createMockScene();
    const ui = new GameUI(root, store, scene, createMockSound());

    expect(root.querySelector('[data-action="step-off-streetcar"]')).toBeNull();

    ui.setRidingStreetcar('501 Queen Streetcar');
    const stepOffBtn = root.querySelector<HTMLButtonElement>('[data-action="step-off-streetcar"]');
    expect(stepOffBtn).not.toBeNull();
    expect(stepOffBtn!.textContent).toContain('Step Off 501 Queen Streetcar');

    stepOffBtn!.click();
    expect(scene.dismountStreetcar).toHaveBeenCalledTimes(1);

    ui.setRidingStreetcar(null);
    expect(root.querySelector('[data-action="step-off-streetcar"]')).toBeNull();
  });

  it('exercises Midnight 3-Card Tarot Pull and 2-contact Phone Hint app (with clean 12-icon grid)', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.totalStepsInBlood = 36;
    new GameUI(root, store, createMockScene(), createMockSound());

    // Open Phone -> Verify exact 12-icon grid (no AM 930 radio icon)
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    expect(root.querySelectorAll('.phone-app-icon-btn').length).toBe(12);
    expect(root.querySelector('[data-action="phone-app"][data-app="am_radio"]')).toBeNull();

    // Midnight 3-Card Pull
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="tarot_pull"]')!.click();

    const beforePullText = root.querySelector('.phone-screen')!.textContent!;
    expect(beforePullText).toContain('Midnight 3-Card Pull');
    expect(beforePullText).toContain('1. Shift:');
    expect(beforePullText).toContain('2. Boots & Mood:');
    expect(beforePullText).toContain('3. Bookstore Dream:');

    root.querySelector<HTMLButtonElement>('[data-action="tarot-pull-draw"]')!.click();
    const afterPullText = root.querySelector('.phone-screen')!.textContent!;
    expect(afterPullText).not.toBe(beforePullText);

    // Home -> Phone Call Hint App (exactly 2 contacts: Professor Mark S. Com-Pleted & The Immaculate Lady)
    root.querySelector<HTMLButtonElement>('[data-action="phone-home"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="phone_call"]')!.click();
    const contactsText = root.querySelector('.phone-screen')!.textContent!;
    expect(contactsText).toContain('Professor Mark S. Com-Pleted');
    expect(contactsText).toContain('The Immaculate Lady');

    // Call Professor for clear next-step hint
    root.querySelector<HTMLButtonElement>('[data-action="call-professor"]')!.click();
    expect(root.querySelector('.phone-screen')!.textContent).toContain('Next Main Step');

    // Back to Contacts -> Try calling The Immaculate Lady (Dillon hesitates without dialing)
    root.querySelector<HTMLButtonElement>('[data-action="phone-call-back"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="call-immaculate-lady"]')!.click();
    const firstExcuse = root.querySelector('.phone-screen')!.textContent!;
    expect(firstExcuse).toContain('Dillon hesitates');
    root.querySelector<HTMLButtonElement>('[data-action="call-immaculate-lady"]')!.click();
    expect(root.querySelector('.phone-screen')!.textContent).not.toBe(firstExcuse);
  });

  it('exercises DEBUG modal tabs (Thelema lodge, Dillon bookstore, weather cycling, hungry mood) and verifies organicNourishment walk speed & produce restoration', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.dollars = 200;
    store.state.chickenCount = 10;
    const scene = createMockScene();
    const sound = createMockSound();
    const ui = new GameUI(root, store, scene, sound);

    // Unlock DEBUG via triple-'d' then open DEBUG modal -> Events tab
    for (let i = 0; i < 3; i++) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    }
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();

    // 1. Enter Toronno Thelema Meetup Hall (thelema_lodge)
    root.querySelector<HTMLButtonElement>('[data-action="debug-thelema-port"]')!.click();
    expect(scene.triggerThelemaGatheringNow).toHaveBeenCalled();
    expect(scene.enterBuildingScene).toHaveBeenCalledWith('thelema_lodge', true, expect.any(Function));
    expect(sound.setMode).toHaveBeenCalledWith('indoor_traditional');

    // 2. Reopen DEBUG -> Enter Dillon's Sunlit Bookshop (dillon_bookstore)
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-enter-bookstore"]')!.click();
    expect(scene.enterBuildingScene).toHaveBeenCalledWith('dillon_bookstore', true, expect.any(Function));
    expect(sound.setMode).toHaveBeenCalledWith('daytime_toronto');

    // 3. Reopen DEBUG -> Cycle Weather (clear -> mist -> drizzle -> snow -> clear)
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-cycle-weather"]')!.click();
    expect(scene.setWeatherMode).toHaveBeenLastCalledWith('mist');
    root.querySelector<HTMLButtonElement>('[data-action="debug-cycle-weather"]')!.click();
    expect(scene.setWeatherMode).toHaveBeenLastCalledWith('drizzle');
    root.querySelector<HTMLButtonElement>('[data-action="debug-cycle-weather"]')!.click();
    expect(scene.setWeatherMode).toHaveBeenLastCalledWith('snow');
    root.querySelector<HTMLButtonElement>('[data-action="debug-cycle-weather"]')!.click();
    expect(scene.setWeatherMode).toHaveBeenLastCalledWith('clear');

    // 4. Toggle Hungry Mood -> lowers organicNourishment to 16% and slows walk speed
    expect(store.getWalkSpeedMultiplier()).toBe(1.0);
    root.querySelector<HTMLButtonElement>('[data-action="debug-toggle-hungry"]')!.click();
    expect(store.getOrganicNourishment()).toBe(16);
    expect(store.isHungryForProduce()).toBe(true);
    expect(store.getWalkSpeedMultiplier()).toBeLessThan(1.0);
    expect(store.getWalkSpeedMultiplier()).toBe(0.6);

    // 5. Buying organic produce via Basket & Checkout restores organicNourishment (+38 -> 54%) and walk speed to 1.0!
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
    ui.openProduceShop(PRODUCE_SHOPS[0].id);
    const addProduceBtn = root.querySelector<HTMLButtonElement>('[data-action="produce-toggle-basket"]');
    expect(addProduceBtn).not.toBeNull();
    addProduceBtn!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-tab"][data-tab="basket"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="produce-checkout"][data-mode="cash"]')!.click();

    expect(store.getOrganicNourishment()).toBe(54);
    expect(store.isHungryForProduce()).toBe(false);
    expect(store.getWalkSpeedMultiplier()).toBe(1.0);
  });

  it('contains zero banned or out-of-world strings ("Toronto", "OpenStreetMap") on the Title Screen and in every Guide chapter', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    new GameUI(root, store, createMockScene(), createMockSound());

    // Check Title Screen
    const titleText = root.textContent ?? '';
    expect(titleText).toContain('Toronno Trumping');
    // The A.C. epigraph is the sole intentional use of "Toronto" on the title screen; nowhere else!
    expect(titleText).toContain('Toronto as a city carries out the idea of Canada as a country.');
    expect(titleText).toContain('A.C.');
    const titleWithoutEpigraph = titleText.replace(
      /Toronto as a city carries out the idea of Canada as a country\.[^]*?A\.C\./i,
      ''
    );
    expect(titleWithoutEpigraph).not.toMatch(/\bToronto\b/i);
    expect(titleText).not.toMatch(/OpenStreetMap/i);

    // Start -> Open Menu -> Open Guide modal -> inspect every chapter
    root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="open-tutorial"]')!.click();

    const tabButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-action="tutorial-tab"]'));
    expect(tabButtons.length).toBe(5);

    for (const tabName of ['basics', 'world', 'occult', 'people', 'thoughts'] as const) {
      const tabBtn = root.querySelector<HTMLButtonElement>(`[data-action="tutorial-tab"][data-tab="${tabName}"]`);
      expect(tabBtn).not.toBeNull();
      tabBtn!.click();
      const guideText = root.querySelector('.modal-box')?.textContent ?? '';
      expect(guideText.length).toBeGreaterThan(50);
      expect(guideText).not.toMatch(/\bToronto\b/i);
      expect(guideText).not.toMatch(/OpenStreetMap/i);
    }
  });

  it('exercises Rabbit r/zen changing ban reasons, Thelemapedia 70% overlay, 16 Crowley Parlour guests, and Book Stash & Footnotes tab', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore(createInitialSaveState());
    store.startGame();
    store.state.totalStepsInBlood = 36;
    store.state.collectedCardIds.push('major_21');
    const ui = new GameUI(root, store, createMockScene(), createMockSound());

    // 1. Rabbit r/zen app changes ban reason on every check/appeal
    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="rabbit"]')!.click();
    const firstBanText = root.querySelector('.phone-screen')!.textContent!;
    expect(firstBanText).toContain('r/zen');
    expect(firstBanText).toContain('Code of Misconduct');
    root.querySelector<HTMLButtonElement>('[data-action="rabbit-appeal"]')!.click();
    const secondBanText = root.querySelector('.phone-screen')!.textContent!;
    expect(secondBanText).not.toBe(firstBanText);

    // 2. Thelemapedia phone tile opens 70% viewport overlay with live thelemapedia.org iframe
    root.querySelector<HTMLButtonElement>('[data-action="phone-home"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="thelemapedia"]')!.click();
    const iframe = document.querySelector<HTMLIFrameElement>('#thelemapedia-overlay-host iframe');
    expect(iframe).not.toBeNull();
    expect(iframe!.src).toBe(THELEMAPEDIA_MAIN_URL);
    document.querySelector<HTMLButtonElement>('#thelemapedia-overlay-host [data-action="thelemapedia-close"]')!.click();
    expect(document.querySelector('#thelemapedia-overlay-host iframe')).toBeNull();

    // 3. All 8 non-quest Historical Parlours & 16 documented Crowley thinkers open cleanly with zero quest ties
    expect(PARLOUR_BUILDINGS).toHaveLength(8);
    expect(CROWLEY_SALON_NPCS).toHaveLength(16);
    for (const guest of CROWLEY_SALON_NPCS) {
      expect(guest.assignedCardIds).toHaveLength(0);
    }
    ui.openNpc(CROWLEY_SALON_NPCS[0].id);
    expect(root.textContent).toContain(CROWLEY_SALON_NPCS[0].name);
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();

    // 4. Relics -> Passages & Footnotes tab surfaces all 9 primary archives, 54 footnotes & 74 stash quotes
    expect(CROWLEY_PRIMARY_ARCHIVES).toHaveLength(9);
    expect(CROWLEY_SCHOLARLY_FOOTNOTES.length).toBeGreaterThanOrEqual(48);
    expect(DILLON_BOOK_STASH_QUOTATIONS.length).toBeGreaterThanOrEqual(65);
    root.querySelector<HTMLButtonElement>('[data-action="open-relics"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="relics-tab"][data-tab="notes"]')!.click();
    expect(root.textContent).toContain('Authoritative Primary Source Archives');
    expect(root.textContent).toContain('Dillon’s Pencilled Quotations');
  });
});

it('charges the late-game quote for a new lease and for accumulated rent', () => {
  for (const rented of [false, true]) {
    const store = new GameStore(createInitialSaveState());
    store.state.dollars = 100;
    store.state.dillonStoreRented = rented;
    store.state.rentDueCount = rented ? 12 : 0;
    for (const [cards, price] of [[56,25],[66,10],[72,5],[78,1]]) {
      store.state.collectedCardIds = [...store.majorCards, ...store.minorCards].slice(0,cards).map(c=>c.id);
      expect(store.getCurrentStoreRent()).toBe(price);
    }
    expect(store.payDillonStoreRent().ok).toBe(true);
    expect(store.state.dollars).toBe(99);
    expect(store.state.rentDueCount).toBe(0);
  }
});
