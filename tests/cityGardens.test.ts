import {describe,it,expect} from 'vitest';
import * as THREE from 'three';
import {addCityGardens,gardenGeometry} from '../src/scene/CityGardens';

const parks = [{x:-96,z:22,rx:14,rz:15}];
describe('garden plots',()=>{
  it('cuts the Queen line out of Bellwoods and keeps a constant UV scale to each rolled edge',()=>{
    const geo=gardenGeometry(parks);
    const {position,uv}=geo.attributes;
    expect(position.count).toBeGreaterThan(12);
    for(let i=0;i<position.count;i++){
      expect(uv.getX(i)).toBeCloseTo(position.getX(i)/4);
      expect(uv.getY(i)).toBeCloseTo(-position.getZ(i)/4);
    }
    const idx=geo.index!;
    for(let i=0;i<idx.count;i+=3){
      const zs=[0,1,2].map(n=>position.getZ(idx.getX(i+n)));
      expect(Math.max(...zs)<19.5 || Math.min(...zs)>28.5).toBe(true);
    }
  });
  it('uses deterministic indexed botanical instances and excludes blocked ground',()=>{
    const group=new THREE.Group();
    addCityGardens(group,parks,[],()=>true);
    const plants=group.children.filter((m):m is THREE.InstancedMesh=>m instanceof THREE.InstancedMesh);
    expect(plants.length).toBeGreaterThan(0);
    for(const mesh of plants){
      expect(mesh.geometry.index!.count/3).toBeLessThan(800);
      expect(mesh.geometry.attributes.position.count).toBe(mesh.geometry.attributes.uv.count);
    }
    const blocked=new THREE.Group();
    addCityGardens(blocked,parks,[],()=>false);
    expect(blocked.children.length).toBe(1);
  });
});
