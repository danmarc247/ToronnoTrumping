// @vitest-environment jsdom
import {it,expect,vi} from 'vitest';
import * as THREE from 'three';
import {createInitialSaveState,GameStore,normalizeSaveState} from '../src/engine/gameState';
import {newReflectionDeck,portraits,portraitsFor,reflections} from '../src/data/crowleyGallery';
import {ORDO,BUILDINGS} from '../src/data/worldMap';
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

it('keeps six individually pickable original aspect ratios and no residents or altar',()=>{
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
   expect(width/height).toBeCloseTo(portraits[i].ratio);
   const from=frame.position.clone();from.z+=5;
   expect(new THREE.Raycaster(from,new THREE.Vector3(0,0,-1)).intersectObject(frame)[0].object).toBe(print);
 }
 room.dispose();
 glow.dispose();
 vi.restoreAllMocks();
});
