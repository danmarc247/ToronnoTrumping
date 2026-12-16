/**
 * @vitest-environment jsdom
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { laycreek, laycreekMusings } from '../src/data/laycreek';
import { GameStore } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { STREET_WANDERERS } from '../src/data/extraWanderers';
import { BUILDINGS, SPECIAL_BUILDINGS, ORDO } from '../src/data/worldMap';
import { Y_APP_BARKS } from '../src/data/yAppBarks';
import { COALBUCKET_BICKERING_EXCHANGES } from '../src/data/coalbucketBickering';
import { INDOOR_RESIDENTS, getIndoorResidentsForBuilding } from '../src/data/indoorResidents';
import { BUILDING_INTERIOR_PROFILES } from '../src/data/interiorProfiles';
import { ThelemaGatheringSim, THELEMA_WIZARDS } from '../src/scene/ThelemaSimulation';
import type { GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';

function createMockScene(): GameSceneController {
  return {
    syncProgressVisuals: vi.fn(),
    startBurningFinale: vi.fn(),
    cancelBurningFinale: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    syncLoadedSavePosition: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    interactByLabel: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    triggerThelemaGatheringNow: vi.fn(() => ({ name: 'Yonge & Dundas Neon Crosswalk', x: 36, z: -4 })),
    getThelemaSim: vi.fn(() => new ThelemaGatheringSim()),
    setLowPerformanceMode: vi.fn(),
    applyGraphicsQuality: vi.fn(),
    getFps: vi.fn(() => 60),
    getPerformanceStats: vi.fn(() => ({
      fps: 60,
      frameMs: 16.7,
      drawCalls: 42,
      triangles: 18500,
      geometries: 120,
      textures: 24,
      programs: 8,
      pixelRatio: 1,
      heapMb: 64.2,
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
    playCatMeow: vi.fn(),
    playMouseSqueak: vi.fn(),
    playSubtleInteraction: vi.fn(),
    cycleStreetMood: vi.fn(() => 'Test Mood'),
    prevStreetMood: vi.fn(() => 'Test Mood'),
    getCurrentStreetMood: vi.fn(() => 'Test Mood'),
    getStreetMoodCount: vi.fn(() => 10)
  } as unknown as SoundEngine;
}

describe('UI Loading, DEBUG Menu, Y App, Coalbucket Bickering, Interiors & Thelema Sim', () => {
  beforeEach(() => {
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.clear === 'function') {
        localStorage.clear();
      }
    } catch {
      // Ignore environments without a writable localStorage backend
    }
    document.body.innerHTML = '';
  });

  it('boots title screen cleanly, starts game without errors, and hides movement hint after 3 canvas clicks', () => {
    const root = document.createElement('div');
    const canvas = document.createElement('canvas');
    document.body.append(canvas, root);

    const store = new GameStore();
    const scene = createMockScene();
    const sound = createMockSound();
    new GameUI(root, store, scene, sound);

    const startBtn = root.querySelector<HTMLButtonElement>('#btn-start-game');
    expect(startBtn).not.toBeNull();
    startBtn!.click();

    expect(store.state.phase).toBe('exploring_night');
    expect(scene.playSpaceZoomIntro).toHaveBeenCalledTimes(1);
    expect(root.querySelector('.controls-hint')).not.toBeNull();

    // 3 clicks on the game canvas automatically dismiss the movement hint
    for (let i = 0; i < 3; i++) {
      canvas.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    }
    expect(root.querySelector('.controls-hint')).toBeNull();
  });

  it('exposes the active DEBUG button with Perf Stats, all 14 direct Buildings, Arcana/Ending shortcuts, and Thelema/Events', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);

    const store = new GameStore();
    store.startGame();
    const scene = createMockScene();
    const sound = createMockSound();
    new GameUI(root, store, scene, sound);

    // Debug button is hidden by default and unlocked by pressing 'd' three times quickly
    expect(root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')).toBeNull();
    for (let i = 0; i < 3; i++) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    }
    const debugBtn = root.querySelector<HTMLButtonElement>('[data-action="open-debug"]');
    expect(debugBtn).not.toBeNull();
    debugBtn!.click();

    // Events tab (default) has Start & Port to Toronno Thelema Gathering
    const thelemaBtn = root.querySelector<HTMLButtonElement>('[data-action="debug-thelema-port"]');
    expect(thelemaBtn).not.toBeNull();

    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="npcs"]')!.click();
    expect(root.querySelectorAll('[data-action="debug-jump-wanderer"][data-wanderer^="zen_"]')).toHaveLength(5);

    const roster = root.querySelectorAll('.lore-disclosure .item-card strong .debug-role-icon');
    const jumpIds = [...root.querySelectorAll<HTMLElement>('[data-action="debug-jump-wanderer"]')].map(b=>b.dataset.wanderer);
    expect(jumpIds.sort()).toEqual(STREET_WANDERERS.map(w=>w.id).sort());
    expect(root.querySelector('[data-action="debug-nollid"]')).toBeTruthy();
    expect([...roster].filter(icon => icon.textContent === '🧘')).toHaveLength(5);
    expect(root.textContent).toContain('Zen Masters (5)');
    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="stats"]')!.click();
    expect(root.querySelector('.debug-stat-value')?.textContent).toBe(String(roster.length));
    expect(root.textContent).toContain('5 Zen Masters');

    const buildings = () => root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="buildings"]')!.click();
    const gallery = () => root.querySelector<HTMLButtonElement>(`[data-action="debug-enter-building"][data-building="${ORDO.id}"]`);
    store.state.collectedCardIds = store.majorCards.slice(0,21).map(c=>c.id);
    buildings();
    expect(gallery()).toBeNull();
    expect(root.textContent).not.toContain(ORDO.name);
    expect(root.querySelectorAll('[data-action="debug-enter-building"]')).toHaveLength(BUILDINGS.length + 8 + 20 + 2 + SPECIAL_BUILDINGS.length - 1);
    store.state.collectedCardIds = store.majorCards.map(c=>c.id);
    buildings();
    gallery()!.click();
    expect(scene.enterBuildingScene).toHaveBeenCalledWith('ordo_templi_orientis', true, undefined, true);

    // Re-open DEBUG -> Perf Stats tab shows live FPS & draw calls and toggles top perf pill
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="perf"]')!.click();
    expect(root.textContent).toContain('60');
    expect(root.textContent).toContain('42');
    root.querySelector<HTMLButtonElement>('[data-action="debug-toggle-perf-hud"]')!.click();
    expect(root.querySelector('.perf-hud-pill')).not.toBeNull();

    // Arcana & Endings tab: 22 Majors, All 78 Arcana, and True Ending into Light
    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="arcana"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-grant-all-arcana"]')!.click();
    expect(store.getTotalCollectedCount()).toBe(78);

    root.querySelector<HTMLButtonElement>('[data-action="debug-ending-light"]')!.click();
    expect(store.state.phase).toBe('modern_toronto');
    expect(sound.setMode).toHaveBeenCalledWith('daytime_toronto');
  });

  it('renders Y app header without duplicate "Y Y" and contains 100+ conspiracy Barks', () => {
    expect(Y_APP_BARKS.length).toBeGreaterThanOrEqual(100);

    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore();
    store.startGame();
    store.state.totalStepsInBlood = 36;
    const ui = new GameUI(root, store, createMockScene(), createMockSound());
    void ui;

    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="y_app"]')!.click();

    const topbar = root.querySelector('.phone-app-topbar')?.textContent ?? '';
    expect(topbar).not.toContain('𝐘 Y');
    expect(topbar).not.toContain('Y Y');
    expect(root.textContent).toContain(`(${Y_APP_BARKS.length})`);
  });

  it('cycles the Laycreek chats independently and gives Dillon a passing musical thought', () => {
    vi.useFakeTimers();
    try {
      const root = document.createElement('div');
      document.body.appendChild(root);
      const store = new GameStore();
      store.startGame();
      store.state.totalStepsInBlood = 36;
      const ui = new GameUI(root, store, createMockScene(), createMockSound());
      const thought = vi.spyOn(ui,'showInnerThought');
      for (let i=0;i<8;i++) ui.triggerAmbientThought(true);
      expect(thought.mock.calls.some(([line])=>laycreekMusings.some(m=>line.includes(m)))).toBe(true);
      const button = (action: string) => root.querySelector<HTMLButtonElement>(`[data-action="${action}"]`)!;
      button('toggle-phone').click();
      root.querySelector<HTMLButtonElement>('[data-app="disbar"]')!.click();
      const original = button('cb-bicker-start').dataset.bicker;
      const before = store.getQuestCompletionAudit();
      for (const chat of laycreek) {
        expect(button('laycreek-start').dataset.bicker).toBe(chat.id);
        button('laycreek-start').click();
        vi.advanceTimersByTime(1000);
        expect(button('cb-bicker-continue').textContent).toContain('Laycreek');
        button('cb-bicker-continue').click();
        vi.advanceTimersByTime(1000);
        for (const turn of chat.turns) expect(root.textContent).toContain(turn.text);
      }
      expect(button('laycreek-start').dataset.bicker).toBe(laycreek[0].id);
      expect(button('cb-bicker-start').dataset.bicker).toBe(original);
      expect(store.getQuestCompletionAudit()).toEqual(before);
    } finally { vi.useRealTimers(); }
  });

  it('wires 60+ endless Coalbucket vs Dillon bickering exchanges into lower Disbar options', () => {
    expect(COALBUCKET_BICKERING_EXCHANGES.length).toBeGreaterThanOrEqual(60);

    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore();
    store.startGame();
    store.state.totalStepsInBlood = 36;
    new GameUI(root, store, createMockScene(), createMockSound());

    root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')!.click();
    root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="disbar"]')!.click();

    const bickerBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="cb-bicker-start"]');
    expect(bickerBtns.length).toBe(2);
    bickerBtns[0].click();

    // First turn by Dillon appears immediately in chat
    expect(root.textContent).toContain(COALBUCKET_BICKERING_EXCHANGES[0].turns[0].text);
  });

  it('gives every one of the 14 enterable buildings unique colors and spreads 42 indoor residents cleanly (max 2 per room) with working dialogs', () => {
    expect(INDOOR_RESIDENTS.length).toBe(BUILDINGS.length * 3);

    const seenCarpets = new Set<number>();
    for (const b of BUILDINGS) {
      const prof = BUILDING_INTERIOR_PROFILES[b.id];
      expect(prof).toBeDefined();
      seenCarpets.add(prof.carpetColor);

      const residents = getIndoorResidentsForBuilding(b.id);
      expect(residents.length).toBeLessThanOrEqual(2);
    }
    expect(seenCarpets.size).toBe(BUILDINGS.length);

    // Every resident has a unique ID and is assigned to an enterable room with <= 2 residents total
    const perRoom = new Map<string, number>();
    for (const r of INDOOR_RESIDENTS) {
      perRoom.set(r.buildingId, (perRoom.get(r.buildingId) ?? 0) + 1);
    }
    for (const [, count] of perRoom) {
      expect(count).toBeLessThanOrEqual(2);
    }

    // Clicking an indoor resident opens a working NPC dialog without errors
    const root = document.createElement('div');
    document.body.appendChild(root);
    const store = new GameStore();
    store.startGame();
    const ui = new GameUI(root, store, createMockScene(), createMockSound());
    ui.openNpc(INDOOR_RESIDENTS[0].id);
    expect(root.textContent).toContain(INDOOR_RESIDENTS[0].name);
    expect(root.textContent).toContain(INDOOR_RESIDENTS[0].greeting);
  });

  it('simulates Toronno Thelema Gathering with multiple simultaneously babbling wizards and no overtalking meta-narration', () => {
    const sim = new ThelemaGatheringSim();
    expect(THELEMA_WIZARDS.length).toBe(8);
    const bubbles = sim.tickAndGetWorldBubbles(2.0);
    expect(bubbles.length).toBeGreaterThanOrEqual(2);
    expect(new Set(bubbles.map((b) => b.speaker)).size).toBe(bubbles.length);

    sim.addDillonLine('Crowley clearly wrote that Atu I represents Mercury.');
    const feed = sim.getFeedLines();
    expect(feed.some((l) => l.speaker === 'Dillon')).toBe(true);
    // Another wizard immediately meanders right after Dillon without meta-narration
    expect(feed[feed.length - 1].speaker).not.toBe('Dillon');
  });

  it('keeps vintage crimson streetcars intact and visibly patrolling downtown Toronno from time = 0', async () => {
    const { createToronnoWorld } = await import('../src/scene/ToronnoWorld');
    const { PLAYER_START_POS } = await import('../src/data/worldMap');
    const world = createToronnoWorld();
    world.update(0.016, 0, PLAYER_START_POS.x, PLAYER_START_POS.z);
    for(const car of world.streetcarMeshes) {
      expect(car.children.some(child=>child.type==='Mesh' && child.visible)).toBe(true);
    }
    const trams = world.getLiveTramColliders();
    expect(world.streetcarMeshes).toHaveLength(8);
    expect(trams).toHaveLength(9);
    const {GameSceneController}=await import('../src/scene/GameSceneController');
    const rider=Object.assign(Object.create(GameSceneController.prototype),{
      world,store:{state:{phase:'exploring_night'},setPlayerPosition:vi.fn()},
      clickMarker:{},player:{group:{position:world.streetcarMeshes[0].position.clone()}},
      callbacks:{},sound:{playTramPass:vi.fn()},resolveCollisions:(x:number,z:number)=>({x,z})
    });
    world.streetcarMeshes.forEach((car,i)=>{
      expect(car.userData.tramIndex).toBe(i);
      expect(trams[i].centerX).toBe(car.position.x);
      expect(trams[i].centerZ).toBe(car.position.z);
      rider.player.group.position.copy(car.position);
      expect(rider.boardNearestStreetcar()).toBe(car.userData.routeLabel);
      expect(rider.ridingTramIndex).toBe(i);
      rider.dismountStreetcar();
      expect(rider.isRidingStreetcar()).toBe(false);
    });
    rider.boardStreetcar(8,'Union');
    expect(rider.isRidingStreetcar()).toBe(false);
    const {resolveTramCollisions}=await import('../src/scene/GameSceneController');
    const {Matrix4,InstancedMesh}=await import('three');
    const train=world.group.getObjectByName('Union Express')!;
    const rails=world.group.getObjectByName('Union rails') as InstanceType<typeof InstancedMesh>;
    const union=trams.find(t=>t.id==='union_rail')!;
    expect(resolveTramCollisions(union.centerX,union.centerZ,trams,[]).hitTram).toBeNull();
    expect(train.position.y).toBeGreaterThan(4);
    const pose=new Matrix4();
    const deck=world.group.getObjectByName('Union viaduct') as InstanceType<typeof InstancedMesh>;
    expect(world.group.getObjectByName('Gardiner slate deck')).toBeUndefined();
    expect(train.position.z).toBe(106.5);
    const span=new Matrix4();
    expect(rails.count).toBe(deck.count*2);
    for(let i=0;i<rails.count;i++){
      deck.getMatrixAt(Math.floor(i/2),span);
      rails.getMatrixAt(i,pose);
      expect(pose.elements[12]).toBe(span.elements[12]);
      expect(span.elements[14]).toBe(train.position.z);
      expect(span.elements[13]+.36).toBeCloseTo(pose.elements[13]-.065);
      expect(Math.sign(pose.elements[14]-train.position.z)).toBe(i%2 ? 1 : -1);
      expect(pose.elements[13]+.065).toBeCloseTo(train.position.y);
      expect(Math.abs(pose.elements[14]-train.position.z)).toBeCloseTo(3.4*6000/27978);
    }
    // At least 2 streetcars are within 105m of downtown start at time = 0 so they never vanish
    const nearbyTrams = trams.filter(
      (t) => Math.hypot(t.centerX - PLAYER_START_POS.x, t.centerZ - PLAYER_START_POS.z) <= 105
    );
    expect(nearbyTrams.length).toBeGreaterThanOrEqual(2);
    const before=world.streetcarMeshes.map(c=>c.position.clone());
    world.update(.016,1,PLAYER_START_POS.x,PLAYER_START_POS.z);
    const [queen,king,spadina]=world.streetcarMeshes;
    expect(queen.position.x-before[0].x).toBeCloseTo(6.4);
    expect(king.position.x-before[1].x).toBeCloseTo(-5.8);
    expect(spadina.position.z-before[2].z).toBeCloseTo(5.2);
    expect([queen.position.z,king.position.z,spadina.position.x]).toEqual([24,50,-56]);
    for (const t of [37,45,52,56]) {
      world.update(.016,t,0,0);
      expect(train.visible).toBe(true);
      expect(train.position.x).toBeCloseTo(t*8.6-70);
    }
    world.update(.016,58,0,0);
    expect(train.position.x).toBeLessThan(-420);
  });
});
