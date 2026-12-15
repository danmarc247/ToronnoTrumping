import {describe,it,expect} from 'vitest';
import * as THREE from 'three';
import {addCityGardens,gardenGeometry,clearOfGardenSidewalks} from '../src/scene/CityGardens';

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
      expect(Math.max(...zs)<16.64 || Math.min(...zs)>31.36).toBe(true);
    }
  });
  it('keeps the lawns and all low planting off sidewalks around Queen’s Park and Allan Gardens',()=>{
    for(const bed of [{x:-20,z:-34,rx:18.2,rz:22.5},{x:82,z:-24,rx:14,rz:13}]){
      const group=new THREE.Group();
      addCityGardens(group,[bed],[],()=>true);
      expect(group.getObjectByName('Silver sedge and star flowers')).toBeDefined();
      for(const child of group.children){
        if(child instanceof THREE.InstancedMesh){
          const m=new THREE.Matrix4();
          for(let i=0;i<child.count;i++){
            child.getMatrixAt(i,m);
            expect(clearOfGardenSidewalks(m.elements[12],m.elements[14],.94)).toBe(true);
          }
        } else if(child instanceof THREE.Mesh){
          const p=child.geometry.getAttribute('position');
          for(let i=0;i<p.count;i++){
            expect(clearOfGardenSidewalks(p.getX(i),p.getZ(i))).toBe(true);
          }
        }
      }
    }
  });
  it('clears bent sidewalks around foundations and keeps every triangle above the street',()=>{
    const lot={minX:-5,maxX:-3,minZ:9,maxZ:11};
    const lawn=gardenGeometry([{x:-4,z:10,rx:7,rz:6}],[lot]);
    const pos=lawn.attributes.position;
    const ids=lawn.index!;
    expect(ids.count).toBeGreaterThan(0);
    for(let i=0;i<ids.count;i+=3) {
      const corners=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(pos,ids.getX(i+j)));
      expect(corners.every(v=>v.y>.01)).toBe(true);
      expect(corners.every(v=>v.x<=lot.minX-2.4) || corners.every(v=>v.x>=lot.maxX+2.4)
        || corners.every(v=>v.z<=lot.minZ-2.4) || corners.every(v=>v.z>=lot.maxZ+2.4)).toBe(true);
    }
  });

  it('drops a clipped crescent at the Queen curb and keeps the ceremonial promenade exposed',()=>{
    const sliver=gardenGeometry([{x:-4,z:18.1,rx:2.1,rz:1.75}]);
    expect(sliver.index!.count).toBe(0);
    const lawn=gardenGeometry([{x:-20,z:-34,rx:18.2,rz:22.5}]);
    const p=lawn.attributes.position;
    expect(p.count).toBeGreaterThan(0);
    for(let i=0;i<p.count;i++) expect(Math.hypot(p.getX(i)+20,p.getZ(i)+34)).toBeLessThan(13.001);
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

it('fits whole pocket beds beside foundation corners, or leaves the paving clear',()=>{
  const bed={x:-4,z:10,rx:2.1,rz:1.75};
  const plot=gardenGeometry([bed],[{minX:.6,maxX:3,minZ:13,maxZ:17}]);
  const p=plot.attributes.position;
  expect(p.count).toBe(65);
  for(let i=1;i<=32;i++){
    expect(p.getX(i)+p.getX(i+32)).toBeCloseTo(2*bed.x);
    expect(p.getZ(i)+p.getZ(i+32)).toBeCloseTo(2*bed.z);
  }
  expect(gardenGeometry([bed],[{minX:-5,maxX:-3,minZ:9,maxZ:11}]).index!.count).toBe(0);
});
