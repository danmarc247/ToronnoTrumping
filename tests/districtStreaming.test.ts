// @vitest-environment jsdom
import {vi,it,expect,afterEach} from 'vitest';
import * as THREE from 'three';
import {createToronnoWorld} from '../src/scene/ToronnoWorld';
import {DistrictStream} from '../src/scene/DistrictStream';
import {StreetPicking} from '../src/scene/StreetPicking';
import {walkSurfaceY} from '../src/scene/WalkSurface';

afterEach(()=>{vi.restoreAllMocks();});

it('prioritizes the nearest lots, respects the shared budget and reprioritizes on teleport',()=>{
  const stream=new DistrictStream();
  const order:number[]=[];
  for(const x of [51,30,-1,88,215]) stream.add({x,z:0,loaded:false},()=>order.push(x));
  expect(stream.load(0,0,90,2)).toBe(true);
  expect(order).toEqual([-1,30]);
  expect(stream.load(215,0,50,2)).toBe(false);
  expect(order).toEqual([-1,30,215]);
  expect(stream.load(0,0,90,2)).toBe(false);
  expect(order).toEqual([-1,30,215,51,88]);
});

it('validates every lot and door before and after the districts stream in',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const w=createToronnoWorld();
  const picking=new StreetPicking(w);
  const check=()=>{
    const hits:string[]=[];
    for(const [i,c] of w.colliders.entries()) {
      for(const d of w.colliders.slice(i+1)){
        const dx=Math.min(c.maxX,d.maxX)-Math.max(c.minX,d.minX);
        const dz=Math.min(c.maxZ,d.maxZ)-Math.max(c.minZ,d.minZ);
        if(dx>.01 && dz>.01) hits.push(JSON.stringify([c,d]));
      }
      const x=(c.minX+c.maxX)/2, z=(c.minZ+c.maxZ)/2;
      expect(w.queryCollidersNear!(x,z,2)).toContain(c);
    }
    for(const [key,p] of w.entrances){
      const blockers=w.colliders.filter(c=>p.x+.42>c.minX && p.x-.42<c.maxX &&
        p.z+.42>c.minZ && p.z-.42<c.maxZ);
      if(blockers.length) hits.push(key+JSON.stringify(blockers));
    }
    expect(hits).toEqual([]);
  };
  check();
  w.warmupArea(0,0,1000);
  check();
  for(const radius of [38,54]){
    for (const {x,z} of w.entrances.values()){
      const found:THREE.Object3D[]=[];
      picking.append(found,x,z,radius);
      const doors=w.doorPortals.filter(d=>d.mesh.visible && (x-d.doorX)**2+(z-d.doorZ)**2<=radius**2);
      expect(found.filter(m=>w.doorPortals.some(d=>d.mesh===m)).length).toBe(doors.length);
      expect(doors.every(d=>found.includes(d.mesh))).toBe(true);
      expect(new Set(found).size).toBe(found.length);
    }
  }
});

it('distinguishes the boardwalk, inland pavement and gaps between piers',()=>{
  expect(walkSurfaceY(-43,136)).toBe(.45);
  expect(walkSurfaceY(-48,149)).toBe(.45);
  expect(walkSurfaceY(-43,149)).toBe(0);
  expect(walkSurfaceY(0,130)).toBe(0);
});
