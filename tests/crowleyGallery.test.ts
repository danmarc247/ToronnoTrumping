// @vitest-environment jsdom
import {it,expect,vi} from 'vitest';
import * as THREE from 'three';
import {createInitialSaveState,GameStore,normalizeSaveState} from '../src/engine/gameState';
import {newReflectionDeck,portraits,portraitsFor,reflections} from '../src/data/crowleyGallery';
import {ORDO,BUILDINGS,getBuildingById} from '../src/data/worldMap';
import {createInteriorScene} from '../src/scene/InteriorScene';

it('moves the six prints exactly once and gates a restored gallery on the actual trumps',()=>{
 const store=new GameStore(createInitialSaveState());
 store.state.collectedCardIds=store.majorCards.slice(0,21).map(c=>c.id);
 store.enterBuilding(ORDO.id);
 expect(store.state.currentBuildingId).toBeNull();
 expect(normalizeSaveState({...store.state,currentBuildingId:ORDO.id})!.currentBuildingId).toBeNull();
 store.state.collectedCardIds=store.majorCards.map(c=>c.id);
 store.enterBuilding(ORDO.id);
 expect(normalizeSaveState(store.state)!.currentBuildingId).toBe(ORDO.id);
 for(const unlocked of [false,true]){
   const frames=[...BUILDINGS,ORDO].flatMap(b=>portraitsFor(b.id,unlocked));
   expect(frames).toHaveLength(6);
   expect(new Set(frames.map(p=>p.file)).size).toBe(6);
 }
 const draw=newReflectionDeck();
 const cycle=reflections.map(draw);
 expect(new Set(cycle).size).toBe(40);
 expect(draw()).not.toBe(cycle.at(-1));
});

it('keeps six individually pickable uniform frames with undistorted crops and no residents or altar',()=>{
 vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
 const glow=new THREE.Texture();
 const room=createInteriorScene(ORDO,[],[],glow);
 expect(room.npcs).toHaveLength(0);
 expect(room.altarMesh.visible).toBe(false);
 expect(room.portraitFrames).toHaveLength(6);
 expect(room.group.getObjectsByProperty('name','Ordo floor seal')).toHaveLength(10);
 room.group.updateMatrixWorld(true);
 for(const [i,frame] of room.portraitFrames.entries()){
   const print=frame.children[2] as THREE.Mesh<THREE.PlaneGeometry>;
   const {width,height}=print.geometry.parameters;
   const map=(print.material as THREE.MeshBasicMaterial).map!;
   expect([width,height]).toEqual([2.8,3.65]);
   expect(width/height).toBeCloseTo(portraits[i].ratio*map.repeat.x/map.repeat.y);
   expect(Math.max(map.repeat.x,map.repeat.y)).toBe(1);
   const from=frame.position.clone();from.z+=5;
   expect(new THREE.Raycaster(from,new THREE.Vector3(0,0,-1)).intersectObject(frame)[0].object).toBe(print);
 }
 room.dispose();
 glow.dispose();
 vi.restoreAllMocks();
});

it('keeps all three parlour paintings individually selectable',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const glow = new THREE.Texture();
  const room = createInteriorScene(getBuildingById('parlour_clinical')!,[],[],glow);
  const art = room.portraitFrames.filter(f=>f.userData.interactType==='painting');
  expect(art).toHaveLength(3);
  room.group.updateMatrixWorld(true);
  for (const frame of art) {
    const normal = frame.getWorldDirection(new THREE.Vector3());
    const from = frame.getWorldPosition(new THREE.Vector3()).addScaledVector(normal,3);
    expect(new THREE.Raycaster(from,normal.negate()).intersectObject(frame).length).toBeGreaterThan(0);
  }
  room.dispose();
  glow.dispose();
  vi.restoreAllMocks();
});
