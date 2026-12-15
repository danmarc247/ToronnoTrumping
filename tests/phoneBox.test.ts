import {expect,it,vi} from 'vitest';
import * as THREE from 'three';
import {addPhoneBoxes} from '../src/scene/PhoneBox';
import {PAYPHONE_SPOTS} from '../src/data/toronnoFeatures';

it('fits British telephone kiosks inside every existing click box in one opaque draw',()=>{
  vi.stubGlobal('document',{createElement:()=>({getContext:()=>null})});
  try {
    const group=new THREE.Group();
    const boxes=addPhoneBoxes(group,PAYPHONE_SPOTS);
    expect(group.children).toHaveLength(1);
    expect(boxes.count).toBe(PAYPHONE_SPOTS.length);
    expect(boxes.material.transparent).toBe(false);
    expect(boxes.geometry.index!.count/3).toBeLessThan(500);
    const {position,color}=boxes.geometry.attributes;
    const redAt=(height:number)=>Array.from({length:position.count},(_,i)=>i)
      .filter(i=>Math.abs(position.getY(i)-height)<.001)
      .map(i=>color.getX(i));
    const rim=redAt(2.26);
    expect(rim.length).toBeGreaterThan(0);
    expect(Math.max(...rim)).toBeLessThan(.30);
    expect(Math.min(...rim)).toBeLessThan(Math.max(...rim)*.8);
    expect(Math.max(...redAt(2.437))).toBeGreaterThan(Math.max(...rim));
    boxes.geometry.computeBoundingBox();
    PAYPHONE_SPOTS.forEach(({x,z},i)=>{
      const matrix=new THREE.Matrix4();
      boxes.getMatrixAt(i,matrix);
      const bounds=boxes.geometry.boundingBox!.clone().applyMatrix4(matrix);
      expect(bounds.min.y).toBe(0);
      expect(bounds.max.y).toBeLessThan(2.6);
      expect(bounds.max.y).toBeGreaterThan(2.35);
      expect(bounds.min.x).toBeCloseTo(x-.475);
      expect(bounds.max.z).toBeCloseTo(z+.475);
    });
  } finally {vi.unstubAllGlobals();}
});
