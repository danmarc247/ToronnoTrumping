// @ts-expect-error Vitest runs in Node, the browser project omits Node typings.
import {Buffer} from "node:buffer";
// @ts-expect-error Vitest runs in Node, the browser project omits Node typings.
import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {createDrakeAnimation} from '../src/scene/DrakeAnimation';

async function loadDrakeGeometry() {
  const glb=readFileSync('public/models/secret_drake.glb');
  const jsonLength=glb.readUInt32LE(12);
  const manifest=JSON.parse(glb.toString('utf8',20,20+jsonLength));
  // The headless test uses the real compressed meshes and skips image decoding.
  manifest.materials=manifest.materials.map(({name}:{name:string})=>({name}));
  const json=JSON.stringify(manifest);
  const paddedLength=Math.ceil(Buffer.byteLength(json)/4)*4;
  const rebuilt=Buffer.alloc(20+paddedLength+glb.length-20-jsonLength,0x20);
  glb.copy(rebuilt,0,0,20);
  rebuilt.writeUInt32LE(rebuilt.length,8);
  rebuilt.writeUInt32LE(paddedLength,12);
  rebuilt.write(json,20);
  glb.copy(rebuilt,20+paddedLength,20+jsonLength);
  await MeshoptDecoder.ready;
  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(Uint8Array.from(rebuilt).buffer,'');
}

describe('6ixxer the Drake',()=>{
  it('flaps mirrored wings and moves the tail while holding the feet at the perch',async()=>{
    const {scene}=await loadDrakeGeometry();
    const meshes=new Map<string,THREE.Mesh>();
    scene.traverse(object=>{
      if(object instanceof THREE.Mesh) meshes.set((object.material as THREE.Material).name,object);
    });
    const wing=meshes.get('Drake_WingMembrane')!;
    const scales=meshes.get('Drake_ObsidianScales')!;
    const original=wing.geometry;
    const wingRest=original.getAttribute('position');
    const scaleRest=scales.geometry.getAttribute('position');
    const pose=createDrakeAnimation(scene);
    pose(.53);
    const membrane=wing.geometry.getAttribute('position');
    const body=scales.geometry.getAttribute('position');
    let left=0,right=0,tail=0,planted=0;
    for(let i=0;i<wingRest.count;i++) {
      const x=wingRest.getX(i), rise=membrane.getY(i)-wingRest.getY(i);
      if(x<-.7) left=Math.max(left,rise);
      if(x>.7) right=Math.max(right,rise);
    }
    for(let i=0;i<scaleRest.count;i++) {
      if(scaleRest.getZ(i)<-.9) tail=Math.max(tail,Math.abs(body.getX(i)-scaleRest.getX(i)));
      if(scaleRest.getY(i)<-.45 && scaleRest.getZ(i)>-.1) {
        expect(body.getX(i)).toBeCloseTo(scaleRest.getX(i),6);
        expect(body.getY(i)).toBeCloseTo(scaleRest.getY(i),6);
        expect(body.getZ(i)).toBeCloseTo(scaleRest.getZ(i),6);
        planted++;
      }
    }
    expect(left).toBeGreaterThan(.1);
    expect(right).toBeCloseTo(left,4);
    expect(tail).toBeGreaterThan(.05);
    expect(planted).toBeGreaterThan(0);
    expect(wing.geometry.getAttribute('uv').count).toBe(original.getAttribute('uv').count);
    expect(original.getAttribute('position')).toBe(wingRest);
    const first=Array.from(membrane.array);
    pose(1.54);
    expect(Array.from(membrane.array)).not.toEqual(first);
    pose(.53);
    expect(Array.from(membrane.array)).toEqual(first);
  });
});
