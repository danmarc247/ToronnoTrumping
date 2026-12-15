// @vitest-environment jsdom
import {afterEach,expect,it,vi} from 'vitest';
// @ts-expect-error Browser project omits Node typings.
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {createInteriorScene} from '../src/scene/InteriorScene';
import * as models from '../src/scene/ModelRegistry';
import {BUILDINGS} from '../src/data/worldMap';

afterEach(()=>vi.restoreAllMocks());

it('dresses four parlour cupboards with shared wood grain, brass and readable book spines',async()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const bytes=Uint8Array.from(readFileSync('public/models/interior_prop_bookshelf.glb'));
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes.buffer,'');
  // The actual browser path adds a fallback stone map before batching.
  vi.spyOn(navigator,'userAgent','get').mockReturnValue('Firefox');
  models.optimizeLoadedModel(scene,models.MODEL_POLY_BUDGETS.interior_prop_bookshelf,'interior_prop_bookshelf');
  scene.traverse(o=>{if(o instanceof THREE.Mesh) expect(o.material.map).toBeTruthy();});
  const holders:THREE.Group[]=[];
  vi.spyOn(models,'tryAttachGlbModel').mockImplementation(async(slot,holder)=>{
    if(slot!=='interior_prop_bookshelf') return null;
    const shelf=scene.clone();
    shelf.userData.__isGlbModel=true;
    holder.add(shelf);
    holders.push(holder);
    return {mixer:null,actions:[]};
  });
  const glow=new THREE.Texture();
  const room=createInteriorScene({...BUILDINGS[0],interiorTheme:'parlour'},[],[],glow);
  await Promise.resolve();
  expect(holders).toHaveLength(4);
  const wood=new Set<THREE.BufferGeometry>();
  for(const holder of holders){
    let books=0,panels=0;
    holder.traverse(o=>{
      if(!(o instanceof THREE.Mesh)) return;
      if(o.material.name.startsWith('Book')||o.material.name==='ShelfBrass'){
        if(o.material.name.startsWith('Book')){
          expect(o.material.map).toBeInstanceOf(THREE.DataTexture);
          expect(o.material.emissiveMap).toBe(o.material.map);
          expect(o.geometry.attributes.position.count%24).toBe(0);
          expect(Array.from(o.geometry.attributes.uv.array).every(Number.isFinite)).toBe(true);
        } else expect(o.material.map).toBeNull();
        expect(o.material.emissive.r).toBeGreaterThan(0);
        books++;
      } else {
        expect(o.material.map).toBeTruthy();
        expect(o.material.color.r).toBeGreaterThan(.7);
        expect(o.geometry.attributes.uv.count).toBe(o.geometry.attributes.position.count);
        wood.add(o.geometry);
        panels++;
      }
    });
    expect(books).toBe(6);
    expect(panels).toBe(2);
  }
  expect(wood.size).toBe(2);
  scene.traverse(o=>{if(o instanceof THREE.Mesh) expect(o.geometry.attributes.uv).toBeUndefined();});
  room.dispose();
  glow.dispose();
});

it('places side sconces in the clear bays between fixed bookcases',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const attach=vi.spyOn(models,'tryAttachGlbModel').mockResolvedValue(null);
  const glow=new THREE.Texture();
  for(const interiorTheme of ['cloister','vault'] as const){
    attach.mockClear();
    const room=createInteriorScene({...BUILDINGS[0],interiorTheme},[],[],glow);
    const sideCandles=attach.mock.calls.filter(([slot,holder])=>slot.startsWith('candle') && Math.abs(holder.position.x)>10);
    expect(sideCandles).toHaveLength(4);
    for(const [,holder] of sideCandles){
      for(const z of interiorTheme==='cloister'?[-5.2,1.8]:[2.2]){
        expect(Math.abs(holder.position.z-z)).toBeGreaterThan(2.6);
      }
    }
    expect(attach.mock.calls.some(([slot])=>slot==='interior_furniture')).toBe(false);
    room.dispose();
  }
  glow.dispose();
});
