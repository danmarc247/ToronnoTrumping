import * as THREE from 'three';
import {it,expect} from 'vitest';
import {WorldEffects} from '../src/scene/WorldEffects';
import {roomSurround} from '../src/scene/RoomSurround';

it('reuses the optional reflection plane and releases it without touching scene lights',()=>{
  const scene=new THREE.Scene(), sun=new THREE.DirectionalLight();
  scene.add(sun);
  const effects=new WorldEffects();
  effects.update(scene,0,0,false);
  expect(scene.children).toEqual([sun]);
  effects.update(scene,0,0,true);
  const mirror=scene.getObjectByName('Wet streets and lake')!;
  effects.update(scene,4,3,true);
  expect(mirror.position.toArray()).toEqual([4,.012,3]);
  expect(scene.children).toHaveLength(2);
  expect(sun.castShadow).toBe(false);
  effects.update(scene,0,0,false);
  expect(scene.children).toEqual([sun]);
});

it('keeps the room surrounds independent of reflection settings',()=>{
  expect(roomSurround('ordo_templi_orientis',24,20).name).toBe('Gallery fire');
  expect(roomSurround('thelema_lodge',24,20).name).toBe('Midnight sky');
});
