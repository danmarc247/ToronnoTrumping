// @vitest-environment jsdom
import { BOOKSTORES, PRODUCE_SHOPS } from '../src/data/shopsAndEvents';
import { CINEMA_BUILDINGS } from '../src/data/cinemaDirectors';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SoundEngine } from '../src/audio/SoundEngine';
import { THELEMA_MEETUP_BUILDINGS } from '../src/data/thelemaQuarrelLines';
import { createInitialSaveState, GameStore } from '../src/engine/gameState';
import type { GameSceneController } from '../src/scene/GameSceneController';
import { GameUI } from '../src/ui/GameUI';

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Thelema gathering tracking', () => {
  it('tracks a clicked announcement, follows the door, then restores the selected quest at arrival or expiry', () => {
    vi.useFakeTimers();
    vi.stubGlobal('localStorage', { getItem: vi.fn(() => null), setItem: vi.fn() });
    const root = document.createElement('div');
    document.body.appendChild(root);
    const initial = createInitialSaveState();
    initial.phase = 'exploring_night';
    initial.activeQuestCardId = 'major_21';
    initial.trackedQuestKind = 'card';
    const store = new GameStore(initial);
    const spot = THELEMA_MEETUP_BUILDINGS[0];
    const door = { x: spot.x + 6.3, z: spot.z };
    const getActiveThelemaSpot = vi.fn(() => spot as typeof spot | null);
    const setThelemaTracking = vi.fn();
    const ui = new GameUI(root, store, {
      getActiveThelemaSpot,
      getThelemaDoorWorldPos: () => door,
      setThelemaTracking
    } as unknown as GameSceneController, {
      unlock: vi.fn(),
      playBeerClink: vi.fn()
    } as unknown as SoundEngine);
    vi.mocked(localStorage.setItem).mockClear();

    const announceAndTrack = () => {
      ui.notifyThelemaGathering(spot.name, spot.x, spot.z, true);
      document.querySelector<HTMLElement>('.toast-action')!.click();
      expect(setThelemaTracking).toHaveBeenLastCalledWith(true);
      expect(root.querySelector('#hud-thelema-tracker')?.textContent).toContain(spot.name);
      expect(root.querySelector('#hud-quest-tracker')).toBeNull();
      expect(store.state.activeQuestCardId).toBe('major_21');
    };

    announceAndTrack();
    vi.advanceTimersByTime(8000);
    expect(root.querySelector('#hud-thelema-tracker')).not.toBeNull();
    ui.updateOverlay([], door.x - 12, door.z);
    expect(root.querySelector('#hud-thelema-bearing')?.textContent).toContain('12');
    root.querySelector<HTMLElement>('#hud-thelema-tracker [data-action="open-map"]')!.click();
    expect(root.querySelector('#map-tracked-thelema')).not.toBeNull();
    const target=root.querySelector('.atlas-target')!.getAttribute('transform');
    store.state.mapFogRevealed=true;
    expect(root.textContent).not.toContain('Quick Travel');
    for (const place of [BOOKSTORES[0],PRODUCE_SHOPS[0],CINEMA_BUILDINGS[0]]) store.markAreaExplored(place.x,place.z);
    for(const tab of ['books','produce','special','houses','cinemas','parlours','homes','shops','landmarks','venues']){
      root.querySelector<HTMLElement>(`[data-action="map-list-tab"][data-tab="${tab}"]`)!.click();
      const places=root.querySelector('.toronno-map-sidebar')!.textContent;
      if(tab==='cinemas') {
        expect(places).toContain(CINEMA_BUILDINGS[0].name);
        const remote=CINEMA_BUILDINGS.find(b=>!store.state.exploredCells?.includes(Math.floor(b.x/32)+','+Math.floor(b.z/32)) && Math.abs(b.x-CINEMA_BUILDINGS[0].x)>65);
        if(remote) expect(places).not.toContain(remote.name);
      }
      if(tab==='homes') expect(places).not.toContain(CINEMA_BUILDINGS[0].name);
      expect(root.querySelectorAll('.atlas-ripple')).toHaveLength(1);
      expect(root.querySelector('.atlas-target')!.getAttribute('transform')).toBe(target);
      expect(Boolean(root.querySelector('svg rect[data-action="teleport-coords"]'))).toBe(tab==='books');
      expect(Boolean(root.querySelector('svg circle[data-action="teleport-coords"]'))).toBe(tab==='produce');
    }
    store.state.mapFogRevealed=false;

    store.state.currentBuildingId = 'thelema_lodge';
    ui.render();
    expect(setThelemaTracking).toHaveBeenLastCalledWith(false);
    expect(root.querySelector('#hud-thelema-tracker')).toBeNull();
    expect(root.querySelector('#hud-quest-tracker')).not.toBeNull();

    store.state.currentBuildingId = null;
    store.state.activeSecretQuestId = 'secret_modest_mouse';
    store.state.trackedQuestKind = 'secret';
    announceAndTrack();
    getActiveThelemaSpot.mockReturnValue(null);
    ui.updateOverlay([], initial.playerX, initial.playerZ);
    expect(setThelemaTracking).toHaveBeenLastCalledWith(false);
    expect(root.querySelector('#hud-thelema-tracker')).toBeNull();
    expect(root.querySelector('#hud-secret-tracker')).not.toBeNull();
    expect(store.state.activeQuestCardId).toBe('major_21');
    expect(store.state.activeSecretQuestId).toBe('secret_modest_mouse');
    expect(store.state.trackedQuestKind).toBe('secret');
    expect(localStorage.setItem).not.toHaveBeenCalled();
  });
});

it('points the world beacon at each gathering entrance and restores the previous waypoint', async () => {
  const { GameSceneController } = await import('../src/scene/GameSceneController');
  const setActiveQuestBeacon = vi.fn();
  const scene = Object.create(GameSceneController.prototype);
  Object.assign(scene, {
    world: { setActiveQuestBeacon },
    wayfinderTarget: { x: 7, z: 12 }
  });
  for (const [doorSide, x, z] of [
    ['north', 0, -6.3], ['east', 6.3, 0], ['south', 0, 6.3], ['west', -6.3, 0]
  ]) {
    scene.activeThelemaSpot = { x: 0, z: 0, doorSide };
    scene.setThelemaTracking(true);
    expect(setActiveQuestBeacon).toHaveBeenLastCalledWith(x, z, true, 'thelema_lodge');
    scene.setThelemaTracking(false);
    expect(setActiveQuestBeacon).toHaveBeenLastCalledWith(7, 12, true);
  }
});

it('replaces a temporary destination with a new card for both beacon and arrow',async()=>{
  const {GameSceneController}=await import('../src/scene/GameSceneController');
  const setActiveQuestBeacon=vi.fn();
  const scene=Object.assign(Object.create(GameSceneController.prototype),{
    world:{setActiveQuestBeacon},
    store:{state:{trackedQuestKind:'card',activeQuestCardId:'new'},cardMap:new Map([['new',{quest:{x:-7,z:3}}]])}
  });
  scene.pointWayTo(10,20,'Hairy Magg');
  scene.clearWaypoint();
  expect(scene.getGuidancePosition()).toEqual({x:-7,z:3});
  expect(setActiveQuestBeacon).toHaveBeenLastCalledWith(-7,3,true);
});
