import {animalThoughtGap,animalMusings} from '../src/data/animalMusings';
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { createAmbientCritters, createShorelineGulls, updateAmbientCritters } from '../src/scene/Characters';
import { GameSceneController } from '../src/scene/GameSceneController';

describe('ambient animals', () => {
  it('keeps cats seated with a moving tail while mice scurry', () => {
    const [cat, mouse] = createAmbientCritters(1, 1);
    const catPosition = cat.group.position.clone();
    const mousePosition = mouse.group.position.clone();
    mouse.pauseTimer = 0;
    mouse.targetX = mousePosition.x + 5;
    updateAmbientCritters([cat, mouse], 0.1, 2);
    expect(cat.group.position.equals(catPosition)).toBe(true);
    expect(cat.tail.rotation.y).not.toBe(0);
    expect(cat.neck!.rotation.x).not.toBe(0);
    updateAmbientCritters([cat], .1, 2.6);
    expect(cat.eyelids!.scale.y).toBeLessThan(.1);
    expect(cat.group.position.equals(catPosition)).toBe(true);
    expect(mouse.group.position.x).toBeGreaterThan(mousePosition.x);
  });

  it('dispatches each of sixteen gull musings from a raycast hit and then cycles', () => {
    const gull = createShorelineGulls(1)[0].group;
    gull.updateMatrixWorld(true);
    const position = gull.getWorldPosition(new THREE.Vector3());
    const ray = new THREE.Raycaster(position.clone().add(new THREE.Vector3(0, 0, 10)), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(gull, true)[0];
    expect(hit).toBeDefined();

    const lines: string[] = [];
    const playLakeShoreGulls = vi.fn();
    const controller = Object.assign(Object.create(GameSceneController.prototype), {
      clickWorldPosBuf: new THREE.Vector3(),
      gullMusingIndex: 0,
      sound: { playLakeShoreGulls },
      callbacks: { onInteractGull: (line: string) => lines.push(line) }
    });
    const target = controller.findInteractRoot(hit.object);
    expect(target).toBe(gull);
    for (let i = 0; i < 17; i++) controller.handleObjectClick(target);
    expect(new Set(lines).size).toBe(16);
    expect(lines[16]).toBe(lines[0]);
    expect(playLakeShoreGulls).toHaveBeenCalledTimes(17);
  });
});

it('spaces animal thoughts by progress with a hard late-game limit',()=>{
  expect(new Set(animalMusings).size).toBe(24);
  expect([0,8,22,48,78].map(animalThoughtGap)).toEqual([15,12,10,8,8]);
});

it('accepts a close screen-space gull click only for a visible bird outdoors',()=>{
 const camera=new THREE.OrthographicCamera(-50,50,50,-50,.1,200);
 camera.position.z=100;
 camera.updateMatrixWorld();
 const group=new THREE.Group();
 const scene=Object.assign(Object.create(GameSceneController.prototype),{
  camera,canvasRect:{left:10,top:15,width:800,height:600},gullScreenPos:new THREE.Vector3(),
  exteriorGroup:{visible:true},shorelineGulls:[{group}]
 });
 expect(scene.gullAt(423,315)).toBe(group);
 expect(scene.gullAt(430,315)).toBeNull();
 group.visible=false;
 expect(scene.gullAt(410,315)).toBeNull();
});

import {createAmbientCrows,updateAmbientCrows} from '../src/scene/Characters';
import {VisitingCats} from '../src/scene/Wildlife';

it('keeps every shoreline gull and the aerial crow flock moving above the perched birds',()=>{
  const birds=[...createAmbientCrows(16,12),...createShorelineGulls(14)];
  expect(birds.filter(b=>b.flying)).toHaveLength(30);
  updateAmbientCrows(birds,1);
  const from=birds.map(b=>b.group.position.clone());
  updateAmbientCrows(birds,3);
  birds.forEach((b,i)=>{
    if(!b.flying) expect(b.group.position.y).toBeLessThan(1);
    else {
      expect(b.group.position.y).toBeGreaterThan(4);
      expect(b.group.position.distanceTo(from[i])).toBeGreaterThan(1);
    }
  });
});

it('keeps visible sites empty and reuses up to four offscreen guest cats',()=>{
  const animals=createAmbientCritters(4,1);
  for(const a of animals){
    expect(a.group.scale.x).toBe(1.2);
    a.homeX=-200;
  }
  const parent=new THREE.Group(), camera=new THREE.PerspectiveCamera(60,1,.1,100);
  const sites=Array.from({length:6},(_,i)=>({x:i*100,z:-22,side:0,start:0,end:1,eastWest:true}));
  const guests=new VisitingCats(sites);
  camera.updateMatrixWorld();
  guests.tick(90,animals,parent,camera,0,0);
  expect(parent.children).toHaveLength(0);
  camera.rotation.y=Math.PI;
  for(let i=0;i<6;i++){
    camera.position.x=i*100;
    camera.updateMatrixWorld();
    guests.tick(90,animals,parent,camera,i*100,0);
    expect(animals.some(c=>c.homeX===i*100)).toBe(true);
  }
  expect(parent.children).toHaveLength(4);
});
