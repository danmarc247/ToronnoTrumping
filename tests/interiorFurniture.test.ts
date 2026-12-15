// @vitest-environment jsdom
import {expect,it} from 'vitest';
// @ts-expect-error Browser project omits Node typings.
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {dressFurniture,furnishing,wovenRug} from '../src/scene/InteriorFurniture';

it('maps bare furniture surfaces while leaving the source GLB intact',async()=>{
  for(const slot of ['table','settee','lectern','pew','altar','sewing']) {
    const bytes=Uint8Array.from(readFileSync('public/models/interior_prop_'+slot+'.glb'));
    const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes.buffer,'');
    const copy=scene.clone();
    dressFurniture(copy);
    let wood=0;
    copy.traverse(node=>{
      if(!(node instanceof THREE.Mesh)) return;
      if(node.material.name==='Interior wood') wood++;
      if(!['Interior wood','Interior cloth'].includes(node.material.name)) return;
      expect(node.material.map).toBeTruthy();
      expect(node.material.emissiveIntensity).toBeGreaterThan(0);
      expect(node.geometry.attributes.uv.count).toBe(node.geometry.attributes.position.count);
      expect(Array.from(node.geometry.attributes.uv.array).every(Number.isFinite)).toBe(true);
    });
    expect(wood,slot).toBeGreaterThan(0);
    scene.traverse(node=>{
      if(node instanceof THREE.Mesh) expect(node.material.name).not.toContain('Interior wood');
    });
  }
});

it('preserves cool cloth colours with one neutral patterned weave',()=>{
  const green=furnishing('cloth',0x031905);
  const blue=furnishing('cloth',0x090934);
  expect(green.map).toBe(blue.map);
  expect(green.color.g).toBeGreaterThan(.45);
  expect(blue.color.b).toBeGreaterThan(.45);
  const pixels=green.map!.image.data as Uint8Array;
  expect(new Set(pixels).size).toBeGreaterThan(4);
  for(let i=0;i<pixels.length;i+=4) if(pixels[i]!==pixels[i+1]||pixels[i]!==pixels[i+2]) throw Error('Cloth has a colour cast');
});

it('varies the three parlour rugs and reuses their woven maps across visits',()=>{
  const rugs=[0,1,2].map(n=>wovenRug(0x6b2f26,n));
  expect(new Set(rugs.map(r=>r.map)).size).toBe(3);
  for(const [index,rug] of rugs.entries()){
    expect(wovenRug(0x6b2f26,index)).toBe(rug);
    expect(rug.emissiveMap).toBe(rug.map);
    const pixels=rug.map!.image.data as Uint8Array;
    const red=(x:number,y:number)=>pixels[4*(y*256+x)];
    expect(red(127,127)).toBeGreaterThan(200);
    expect(red(127,127)).not.toEqual(red(127,0));
    expect(new Set(pixels).size).toBeGreaterThan(50);
  }
});
