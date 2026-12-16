import {describe,it,expect} from 'vitest';
import {makeActor} from '../src/scene/GothicActor';
import {EXTRA_WANDERERS} from '../src/data/extraWanderers';
import {createWandererMesh} from '../src/scene/Characters';
import * as THREE from 'three';

describe('Gothic ensemble',()=>{
  it('keeps the hero articulated and the lantern attached to the moving arm',()=>{
    const actor=makeActor({id:'dillon',gender:'male',accent:0xffcc88});
    const {mesh}=actor;
    expect(mesh.skeleton.bones.length).toBeGreaterThan(10);
    expect(mesh.material.map?.generateMipmaps).toBe(true);
    const bone=(name:string)=>mesh.skeleton.getBoneByName(name)!;
    actor.pose(1,.1,true,1);
    expect(bone('jaw').rotation.x).toBeLessThan(0);
    expect(bone('thigh1').rotation.x).not.toEqual(bone('thigh-1').rotation.x);
    expect(bone('mantle').rotation.x).toBeGreaterThan(.1);
    expect(actor.hand.parent).toBe(bone('sleeve1'));
    actor.pose(5,2,false);
    expect(bone('jaw').rotation.x).toBeCloseTo(0);
    expect(bone('shin1').rotation.x).toBeCloseTo(0);
    mesh.updateMatrixWorld(true);
    mesh.skeleton.update();
    const p=new THREE.Vector3();
    for(let i=0;i<mesh.geometry.attributes.position.count;i++){
      if(!Number.isFinite(mesh.getVertexPosition(i,p).lengthSq())) throw Error('Invalid skin at '+i);
    }
    actor.dispose();
  });
  it('keeps the face visible through the hood and the mantle crest visible from behind',()=>{
    const actor=makeActor({id:'dillon',gender:'male',accent:0xffcc88});
    const {mesh}=actor;
    mesh.updateMatrixWorld(true);
    mesh.skeleton.update();
    const eye=new THREE.Raycaster(new THREE.Vector3(.064,1.8,2),new THREE.Vector3(0,0,-1));
    const visibleEye=eye.intersectObject(mesh,false)[0];
    expect(visibleEye.point.z).toBeGreaterThan(.16);
    expect(visibleEye.point.z).toBeLessThan(.17);

    const center=new THREE.Raycaster(new THREE.Vector3(.003,1.102,-2),new THREE.Vector3(0,0,1));
    const visibleCrest=center.intersectObject(mesh,false)[0];
    const mantle=mesh.skeleton.getBoneByName('mantle');
    const crestBone=mesh.geometry.attributes.skinIndex.getX(visibleCrest.face!.a);
    expect(mesh.skeleton.bones[crestBone]).toBe(mantle);
    const color=mesh.geometry.attributes.color;
    expect(color.getX(visibleCrest.face!.a)).toBeGreaterThan(.8);
    actor.dispose();
  });
  it('streams distinct dressed actors once per wanderer using one material',()=>{
    const cast=EXTRA_WANDERERS.filter(w=>w.id!=='wanderer_non_fisherman').map(w=>createWandererMesh(w));
    const looks=new Set<string>(), materials=new Set();
    for(const entry of cast){
      entry.ensureGlbAttached!();
      const mesh=entry.actor!.mesh;
      entry.ensureGlbAttached!();
      expect(entry.actor!.mesh).toBe(mesh);
      materials.add(mesh.material);
      looks.add([mesh.scale.x,mesh.scale.y,mesh.geometry.index!.count].join(':'));
      entry.actor!.dispose();
    }
    expect(looks.size).toBeGreaterThan(90);
    expect(materials.size).toBe(1);
  });
});

it('places Barnaby and his foot ring on the same boardwalk anchor',()=>{
  const spec=EXTRA_WANDERERS.find(w=>w.id==='wanderer_non_fisherman')!;
  const entry=createWandererMesh(spec);
  expect(entry.group.position.z).toBeCloseTo(138.54);
  expect(entry.group.children[0].position.z).toBe(entry.footRing!.position.z);
  expect(entry.group.children[0].position.y).toBe(0);
});
