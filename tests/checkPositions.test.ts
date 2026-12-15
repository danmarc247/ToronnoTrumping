// @vitest-environment jsdom
import {it,expect,vi} from 'vitest';
import {Group,Box3} from 'three';
import {NPCS} from '../src/data/npcs';
import {STREET_WANDERERS} from '../src/data/extraWanderers';
import {INDOOR_RESIDENTS} from '../src/data/indoorResidents';
import {createToronnoWorld} from '../src/scene/ToronnoWorld';
import {createNpcMesh,createWandererMesh} from '../src/scene/Characters';
import {planWalk,advanceWalk} from '../src/scene/LocalWalk';
import {GameStore,createInitialSaveState} from '../src/engine/gameState';

it('keeps actors visible and clear of buildings and props along their local loops',()=>{
 vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
 const w=createToronnoWorld();
 const spots=[...NPCS.filter(n=>n.locationType==='street'),...STREET_WANDERERS.map(n=>({...n.pos,id:n.id}))];
 const obstacles=[...w.colliders,...w.pedestrianProps];
 let loops=0;
 for(const {x,z,id} of spots){
   const path=planWalk(w,id,x,z);
   const group=new Group();
   group.position.set(x,0,z);
   let moved=false;
   for(let i=0;i<(path?410:1);i++){
     if(path && advanceWalk(path,group,.1)) moved=true;
     const p=group.position;
     const inside=obstacles.find(b=>p.x>b.minX-.35&&p.x<b.maxX+.35&&p.z>b.minZ-.35&&p.z<b.maxZ+.35);
     if(inside) throw Error(id+' overlaps '+JSON.stringify(inside));
     if(moved && path && path.angle<0) break;
   }
   if(path) {
     expect(moved).toBe(true);
     expect(group.position.toArray()).toEqual([x,0,z]);
     loops++;
   }
 }
 expect(loops).toBeGreaterThan(30);
 for(const spec of [...NPCS,...INDOOR_RESIDENTS,...STREET_WANDERERS]){
   const entry='discipline' in spec?createWandererMesh(spec):createNpcMesh(spec);
   if('ensureGlbAttached' in entry) entry.ensureGlbAttached?.();
   const body=entry.actor?.mesh??entry.group;
   expect(body.visible,spec.id).toBe(true);
   const bounds=new Box3().setFromObject(body);
   expect(bounds.max.y-bounds.min.y,spec.id).toBeGreaterThan(.8);
   entry.actor?.mesh.geometry.dispose();
 }
 vi.restoreAllMocks();
});

it('keeps graphics choices across slots and resets without carrying story state',()=>{
 const values=new Map<string,string>();
 vi.stubGlobal('localStorage',{getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>values.set(k,v)});
 const store=new GameStore(createInitialSaveState());
 store.saveToSlot('slot_1');
 store.updateGraphicsQuality('high','medium');
 expect(store.castShadows).toBe(false);
 expect(store.worldReflections).toBe(false);
 store.setWorldEffect('castShadows',true);
 store.setWorldEffect('worldReflections',true);
 store.setShadows(false);
 const restored=new GameStore();
 restored.loadFromSlot('slot_1');
 expect(restored.state.settings.textureQuality).toBe('high');
 restored.resetGame();
 expect(restored.state.settings.textureQuality).toBe('high');
 expect(restored.state.settings.detailQuality).toBe('medium');
 expect(restored.castShadows && restored.worldReflections).toBe(true);
 expect(restored.shadowsEnabled).toBe(false);
 vi.unstubAllGlobals();
});

it('starts every launch at full quality and respects subsequent session changes across saves',()=>{
 const values=new Map<string,string>();
 vi.stubGlobal('localStorage',{getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>values.set(k,v)});
 try{
   const store=new GameStore(createInitialSaveState());
   store.updateGraphicsQuality('low','low');
   store.setShadows(false);
   store.saveToSlot('slot_1');
   store.startHighGraphics();
   store.loadFromSlot('slot_1');
   expect(store.state.settings).toMatchObject({textureQuality:'high',detailQuality:'high',lowPerformanceMode:false});
   expect(store.shadowsEnabled && store.castShadows && store.worldReflections).toBe(true);
   store.setWorldEffect('worldReflections',false);
   store.loadFromSlot('slot_1');
   expect(store.worldReflections).toBe(false);
   const next=new GameStore();
   next.startHighGraphics();
   expect(next.worldReflections).toBe(true);
 }finally{vi.unstubAllGlobals();}
});
