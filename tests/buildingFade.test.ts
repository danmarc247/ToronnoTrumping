import {it,expect} from 'vitest';
import * as THREE from 'three';
import {BuildingFade} from '../src/scene/BuildingFade';

it('fades a rotated wall and its roof with the original textures and restores every matrix',()=>{
  const group=new THREE.Group();
  const map=new THREE.Texture();
  const batches=[new THREE.BoxGeometry(),new THREE.ConeGeometry()].map((geo,i)=>{
    const inst=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({map,emissiveMap:map}),2);
    inst.setMatrixAt(1,new THREE.Matrix4().makeRotationY(Math.PI/2).setPosition(14,6+8*i,-26));
    inst.setColorAt(1,new THREE.Color(0x966441));
    return inst;
  });
  const original=batches.map(b=>b.instanceMatrix.array.slice());
  const fade=new BuildingFade(group);
  fade.begin(batches.map(inst=>({inst,index:1})));
  fade.step(.4,true);
  group.updateMatrixWorld(true);
  group.children.forEach((obj,i)=>{
    const ghost=obj as THREE.Mesh<THREE.BufferGeometry,THREE.MeshLambertMaterial>;
    expect(ghost.geometry).toBe(batches[i].geometry);
    expect(ghost.material.map).toBe(map);
    expect(ghost.material.emissiveMap).toBe(map);
    expect(ghost.material.opacity).toBeCloseTo(.21,1);
    expect(ghost.matrixWorld.elements[12]).toBe(14);
    expect(ghost.matrixWorld.elements[13]).toBe(6+i*8);
  });
  expect(fade.step(.01,false)).toBe(false);
  fade.step(.05,true);
  expect(fade.step(1,false)).toBe(true);
  expect(group.children).toHaveLength(0);
  batches.forEach((inst,i)=>expect(inst.instanceMatrix.array).toEqual(original[i]));
});
