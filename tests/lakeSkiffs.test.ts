import {it,expect} from 'vitest';
import * as THREE from 'three';
import {createLakeSkiffs} from '../src/scene/LakeSkiffs';

it('keeps the rocking skiffs clear of the piers, shoreline and passing boats',()=>{
  const piers=Array.from({length:15},(_,i)=>48*(i-7));
  const {mesh,update}=createLakeSkiffs(piers);
  expect(mesh.count).toBe(14);
  mesh.geometry.computeBoundingBox();
  const matrix=new THREE.Matrix4();
  mesh.getMatrixAt(0,matrix);
  const initial=matrix.clone();
  for(const time of [1,3,7,30]){
    update(time);
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,matrix);
      const box=mesh.geometry.boundingBox!.clone().applyMatrix4(matrix);
      expect(box.min.x).toBeGreaterThan(piers[i]+3);
      expect(box.max.x).toBeLessThan(piers[i+1]-3);
      expect(box.min.z).toBeGreaterThan(139);
      expect(box.max.z).toBeLessThan(153);
    }
  }
  mesh.getMatrixAt(0,matrix);
  expect(matrix.equals(initial)).toBe(false);
});
