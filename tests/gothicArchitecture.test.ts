import {afterEach,describe,expect,it,vi} from 'vitest';
import * as THREE from 'three';
import {createArchitecture} from '../src/scene/GothicArchitecture';

afterEach(()=>vi.unstubAllGlobals());

describe('Gothic elevations',()=>{
  it('fits the Gothic castle inside the original parcel and the lancets below the sky pod',()=>{
    vi.stubGlobal('document',{createElement:()=>({getContext:()=>null})});
    const architecture=createArchitecture();
    const castle=architecture.build('queens_park_castle',17,9,18.5,'south',false);
    const windows=architecture.citadelWindows();
    const bounds=new THREE.Box3().setFromObject(castle);
    expect(bounds.min.x).toBeGreaterThan(-8.5);
    expect(bounds.max.x).toBeLessThan(8.5);
    expect(bounds.min.z).toBeGreaterThan(-4.5);
    expect(bounds.max.z).toBeLessThan(4.5);
    expect(bounds.max.y).toBeCloseTo(18.47);
    expect(castle.children).toHaveLength(1);
    expect(new THREE.Box3().setFromObject(windows).max.y).toBeLessThan(46.4);
    expect((windows.children[0] as THREE.Mesh).material).toBe((castle.children[0] as THREE.Mesh).material);
  });

  it('keeps the pulsing book circle clear of all three steps',()=>{
    vi.stubGlobal('document',{createElement:()=>({getContext:()=>null})});
    const shop=createArchitecture().build('bookstore',8.4,6.8,10);
    const pos=(shop.children[0] as THREE.Mesh).geometry.attributes.position;
    let edge=0;
    for(let i=0;i<pos.count;i++) {
      if(pos.getY(i)<.37 && Math.abs(pos.getX(i))<1.4) edge=Math.max(edge,pos.getZ(i));
    }
    expect(edge).toBeGreaterThan(3.4);
    expect(edge+.93*1.065).toBeLessThan(3.4+1.94);
  });

  it('batches distinct gables and upper stories while retaining the existing door leaf',()=>{
    vi.stubGlobal('document',{createElement:()=>({getContext:()=>null})});
    const architecture=createArchitecture();
    const widths=new Set<number>(), counts=new Set<number>(), materials=new Set<THREE.Material|THREE.Material[]>();
    for(const id of ['row_3','row_4','row_6']) {
      const building=architecture.build(id,12,8,11);
      expect(building.children).toHaveLength(2);
      const shell=building.children[0] as THREE.Mesh;
      const door=building.children[1] as THREE.Mesh;
      materials.add(shell.material);
      counts.add(shell.geometry.index!.count);
      expect(shell.geometry.index!.count/3).toBeLessThan(1600);
      expect(shell.geometry.attributes.uv.count).toBe(shell.geometry.attributes.position.count);
      door.geometry.computeBoundingBox();
      const bounds=door.geometry.boundingBox!;
      expect(bounds.max.x-bounds.min.x).toBeCloseTo(1.74);
      expect(bounds.max.y-bounds.min.y).toBeCloseTo(2.28);
      expect(door.position.toArray()).toEqual([-.87,.36,4.16]);
      const silhouette=shell.geometry.getAttribute('position');
      let roofWidth=0;
      for(let i=0;i<silhouette.count;i++) {
        const y=silhouette.getY(i), z=silhouette.getZ(i);
        if(y>9.3 && z>3.74) {
          expect(z).toBeLessThanOrEqual(4);
          if(y>10.72) roofWidth=Math.max(roofWidth,Math.abs(silhouette.getX(i)));
        }
      }
      widths.add(roofWidth);
      shell.geometry.dispose();
      door.geometry.dispose();
    }
    expect(widths.size).toBe(3);
    expect(counts.size).toBe(3);
    expect(materials.size).toBe(1);
  });
});
