import * as THREE from 'three';
import {it,expect} from 'vitest';
import {WorldEffects} from '../src/scene/WorldEffects';
import {roomSurround} from '../src/scene/RoomSurround';

it('allocates each optional pass independently and releases both on disable',()=>{
  const renderer={shadowMap:{enabled:false}} as THREE.WebGLRenderer;
  const scene=new THREE.Scene(), sun=new THREE.DirectionalLight();
  const actor=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial());
  scene.add(actor,sun);
  const effects=new WorldEffects();
  effects.update(renderer,scene,sun,undefined,0,0,1,false,true);
  expect(scene.getObjectByName('Wet streets and lake')).toBeDefined();
  expect(renderer.shadowMap.enabled).toBe(false);
  effects.update(renderer,scene,sun,new THREE.Group(),4,3,2,true,true);
  expect(scene.getObjectByName('Wet streets and lake')).toBeUndefined();
  expect(sun.castShadow && actor.castShadow && actor.receiveShadow).toBe(true);
  expect(sun.target.position.x).toBe(4);
  effects.update(renderer,scene,sun,undefined,0,0,3,false,false);
  expect(scene.children).toHaveLength(2);
  expect(renderer.shadowMap.enabled).toBe(false);
  expect(roomSurround('ordo_templi_orientis',24,20).name).toBe('Gallery fire');
  expect(roomSurround('thelema_lodge',24,20).name).toBe('Midnight sky');
});

it('tracks the moving hand light at night and releases its atlas by day',()=>{
  const renderer={shadowMap:{enabled:false}} as THREE.WebGLRenderer;
  const scene=new THREE.Scene(),sun=new THREE.DirectionalLight(),lamp=new THREE.PointLight(0xffaa44,6,22);
  scene.add(lamp,sun);
  const effects=new WorldEffects();
  for(const x of [1,3]){
    lamp.position.set(x,1,7);
    effects.update(renderer,scene,sun,undefined,0,0,x,true,false,lamp);
    expect(lamp.castShadow && lamp.shadow.needsUpdate).toBe(true);
    expect(sun.castShadow).toBe(false);
    expect(scene.children.find(c=>c instanceof THREE.Mesh)?.position.x).toBe(x);
    lamp.shadow.needsUpdate=false;
  }
  effects.update(renderer,scene,sun,undefined,0,0,5,true,false);
  expect(lamp.castShadow).toBe(false);
  expect(sun.castShadow).toBe(true);
  effects.update(renderer,scene,sun,undefined,0,0,6,false,false);
  expect(scene.children).toHaveLength(2);
});
