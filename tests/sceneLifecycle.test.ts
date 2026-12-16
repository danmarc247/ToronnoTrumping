// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { GameSceneController, ExteriorGroup } from '../src/scene/GameSceneController';
import {
  getModelRegistryStats, registerModelMixer, tryAttachGlbModel,
  unregisterModelMixersInSubtree, updateAllModelMixers
} from '../src/scene/ModelRegistry';
import { resolveEngineProfile } from '../src/scene/BrowserEngineProfile';

describe('Exterior transform and mixer budgets', () => {
  it('reuses static city transforms while tracking animation and parent movement', () => {
    const city = new THREE.Group();
    const street = new ExteriorGroup(city);
    const wall = new THREE.Object3D();
    const door = new THREE.Object3D();
    street.add(city);
    city.add(wall, door);
    for (const obj of [city, wall]) {
      obj.matrixAutoUpdate = false;
      obj.updateMatrix();
    }
    street.updateMatrixWorld(true);
    const multiply = vi.spyOn(wall.matrixWorld, 'multiplyMatrices');
    door.position.x = 2;
    street.updateMatrixWorld(true);
    expect(multiply).not.toHaveBeenCalled();
    expect(door.matrixWorld.elements[12]).toBe(2);
    street.position.x = 4;
    street.updateMatrixWorld(true);
    expect(wall.matrixWorld.elements[12]).toBe(4);
    expect(door.matrixWorld.elements[12]).toBe(6);
    wall.position.x = 1;
    wall.updateMatrix();
    street.updateMatrixWorld();
    expect(wall.matrixWorld.elements[12]).toBe(5);
  });

  it('updates only visible actors, then catches up on the first frame back outside', () => {
    const street = new ExteriorGroup();
    const actors = Array.from({length: 200}, (_, i) => {
      const actor = new THREE.Group();
      actor.visible = i < 10;
      street.add(actor);
      const bone = new THREE.Bone();
      actor.add(bone);
      return vi.spyOn(bone, 'updateMatrixWorld');
    });
    street.updateMatrixWorld(true);
    expect(actors.filter(a => a.mock.calls.length)).toHaveLength(10);
    street.visible = false;
    street.children[100].visible = true;
    street.children[100].position.x = 7;
    street.updateMatrixWorld(true);
    expect(actors[100]).not.toHaveBeenCalled();
    street.visible = true;
    street.updateMatrixWorld();
    expect(street.children[100].children[0].matrixWorld.elements[12]).toBe(7);
  });

  it.each(['firefox','chromium','webkit'] as const)('keeps Dillon at full rate on %s and frees the room', engine => {
    const baseline = getModelRegistryStats().activeMixers;
    const player = new THREE.Group();
    const room = new THREE.Group();
    const rig = new THREE.SkinnedMesh();
    const skeleton = new THREE.Skeleton([new THREE.Bone()]);
    rig.bind(skeleton);
    skeleton.computeBoneTexture();
    const release = vi.spyOn(skeleton.boneTexture!, 'dispose');
    room.add(rig);
    const hero = new THREE.AnimationMixer(player);
    const npc = new THREE.AnimationMixer(rig);
    registerModelMixer(hero, 'dillon');
    registerModelMixer(npc, 'npc_hairy_magg');
    const step = 1 / resolveEngineProfile(engine, false).ambientHz;
    updateAllModelMixers(1/60, 0);
    expect(hero.time).toBeCloseTo(1/60);
    expect(npc.time).toBe(0);
    updateAllModelMixers(1/60, step);
    expect(npc.time).toBeCloseTo(step);
    unregisterModelMixersInSubtree(room);
    unregisterModelMixersInSubtree(room);
    expect(release).toHaveBeenCalledTimes(1);
    expect(getModelRegistryStats().activeMixers).toBe(baseline + 1);
    unregisterModelMixersInSubtree(player);
    expect(getModelRegistryStats().activeMixers).toBe(baseline);
  });

  it('ignores a late GLB for a closed room while loading the same asset in a live room', async () => {
    const model = JSON.stringify({asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{}]});
    vi.stubGlobal('fetch', vi.fn(async () => new Response(model)));
    try {
      const room = new THREE.Group();
      const host = new THREE.Group();
      room.add(host);
      const pending = tryAttachGlbModel('dillon', host, {targetHeight: 2});
      unregisterModelMixersInSubtree(room);
      expect(await pending).toBeNull();
      expect(host.children).toHaveLength(0);
      const live = new THREE.Group();
      expect(await tryAttachGlbModel('dillon', live, {targetHeight: 2})).not.toBeNull();
      expect(live.children).toHaveLength(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

it('reserves the oracle neighbourhood and keeps 75 seconds of free play between rare encounters',()=>{
  const player=new THREE.Group(), oracle=new THREE.Group();
  const drones={active:false,update:vi.fn(),launch:vi.fn(()=>true)};
  const visitor=new THREE.Group();
  const scene=Object.assign(Object.create(GameSceneController.prototype),{
    drones,player:{group:player},myhatGroup:oracle,rareQuiet:0,ridingTramIndex:null,
    store:{state:{phase:'exploring_night'},getMajorCollectedCount:()=>0},nextDouble:1,
    nextGhost:1,elapsed:0
  });
  scene.updateEncounters(1,true);
  expect(scene.launchDrones()).toBe(false);
  expect(scene.summonNollid(true)).toBe(false);
  oracle.position.x=100;
  scene.updateEncounters(74,true);
  scene.updateEncounters(20,false);
  expect(scene.nextDouble).toBe(1);
  expect(scene.rareQuiet).toBe(1);
  // A drone begins loading in the very frame Nollid would otherwise spawn.
  drones.update.mockImplementationOnce(()=>{drones.active=true;});
  scene.updateEncounters(1,true);
  expect(scene.nextDouble).toBe(1);
  expect(scene.summonHiddenNpcNearPlayer()).toBeNull();
  expect(scene.summonNollid(true)).toBe(false);
  drones.active=false;
  scene.double={group:visitor,update:vi.fn()};
  visitor.position.x=60;
  scene.doubleLife=.5;
  expect(scene.launchDrones()).toBe(false);
  scene.updateEncounters(1,true);
  expect(visitor.visible).toBe(false);
  expect(scene.rareQuiet).toBe(75);
});
