import {expect, it, vi, afterEach} from 'vitest';
import * as THREE from 'three';
import {createArchitecture} from '../src/scene/GothicArchitecture';
import {buildPeriodLot} from '../src/scene/PeriodBuildings';

afterEach(()=>vi.unstubAllGlobals());

it('shares the townhouse day and night atlas across seven fitted ward elevations',()=>{
  vi.stubGlobal('document',{createElement:()=>({getContext:()=>null})});
  const architecture=createArchitecture();
  const house=architecture.build('house',10,8,11).children[0] as THREE.Mesh;
  const counts=new Set<number>();
  for(let i=0;i<7;i++){
    const block=buildPeriodLot(architecture,i,9.6,11);
    const shell=block.children[0] as THREE.Mesh;
    expect(block.children).toHaveLength(1);
    expect(shell.material).toBe(house.material);
    const bounds=new THREE.Box3().setFromObject(block);
    for(const axis of ['x','z'] as const){
      expect(bounds.min[axis]).toBeGreaterThan(-4.8);
      expect(bounds.max[axis]).toBeLessThan(4.8);
    }
    counts.add(shell.geometry.index!.count);
    expect(shell.geometry.index!.count/3).toBeLessThan(1600);
  }
  expect(counts.size).toBeGreaterThanOrEqual(4);
  const map=(house.material as THREE.MeshBasicMaterial).map!;
  const version=map.version;
  architecture.daylight(true);
  architecture.daylight(false);
  expect(map.version).toBe(version+2);
});
