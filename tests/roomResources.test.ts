// @vitest-environment jsdom
import {vi,it,expect,afterEach} from 'vitest';
import * as THREE from 'three';
import {ORDO} from '../src/data/worldMap';
import {createInteriorScene,prepareRoomArt} from '../src/scene/InteriorScene';
import {bakeFurnitureOcclusion} from '../src/scene/SurfaceLight';
import {ContactShadows} from '../src/scene/ContactShadows';
import {PaintingMusings} from '../src/ui/PaintingMusings';

afterEach(()=>{vi.restoreAllMocks();});

it('reclaims gallery geometry, instance buffers and photographs on every exit',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const glow=new THREE.Texture();
  const disposed=vi.fn();
  glow.addEventListener('dispose',disposed);
  for(let visit=0;visit<8;visit++){
    const room=createInteriorScene(ORDO,[],[],glow);
    const geos=new Set<THREE.BufferGeometry>();
    const instances=new Set<THREE.InstancedMesh>();
    const prints=new Set<THREE.Texture>();
    room.group.traverse(o=>{
      if(o instanceof THREE.Mesh) geos.add(o.geometry);
      if(o instanceof THREE.InstancedMesh) instances.add(o);
    });
    const pillars=room.group.getObjectByName('Wall pilasters') as THREE.InstancedMesh;
    expect(pillars.count).toBe(8);
    for(const frame of room.portraitFrames){
      const print=frame.children[2] as THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial>;
      prints.add(print.material.map!);
    }
    expect(prints.size).toBe(6);
    const free=vi.fn();
    geos.forEach(g=>g.addEventListener('dispose',free));
    instances.forEach(m=>m.addEventListener('dispose',free));
    prints.forEach(t=>t.addEventListener('dispose',free));
    room.dispose();
    room.dispose();
    expect(free).toHaveBeenCalledTimes(geos.size+instances.size+prints.size);
    expect(new Set(free.mock.contexts).size).toBe(geos.size+instances.size+prints.size);
    expect(disposed).not.toHaveBeenCalled();
  }
  glow.dispose();
});

it('streams only requested pictures and retains at most two complete salons',()=>{
  const load=vi.spyOn(THREE.TextureLoader.prototype,'load').mockImplementation(()=>new THREE.Texture());
  prepareRoomArt('ordo_templi_orientis');
  expect(load).not.toHaveBeenCalled();
  prepareRoomArt('parlour_clinical');
  prepareRoomArt('parlour_clinical');
  expect(load).toHaveBeenCalledTimes(3);
  const dispose=vi.fn();
  for(const call of load.mock.results) call.value.addEventListener('dispose',dispose);
  prepareRoomArt('parlour_clinic_london');
  expect(dispose).not.toHaveBeenCalled();
  prepareRoomArt('parlour_psychical');
  expect(dispose).toHaveBeenCalledTimes(3);
});

it('bakes local contact shade without crushing overlapping footprints',()=>{
  const footprints=new ContactShadows(2);
  footprints.add(0,0,3,2);
  footprints.add(0,0,3,2);
  const floor=new THREE.PlaneGeometry(10,10,2,2);
  floor.setAttribute('color',new THREE.BufferAttribute(new Float32Array(27).fill(1),3));
  bakeFurnitureOcclusion(floor,footprints.mesh);
  expect(floor.attributes.color.getX(4)).toBeCloseTo(.77);
  expect(floor.attributes.color.getX(0)).toEqual(1);
  footprints.dispose();
  floor.dispose();
});

it('cycles painting reactions independently without touching save data',()=>{
  const thoughts=new PaintingMusings();
  const lines=Array.from({length:12},()=>thoughts.next(1,'Gallery'));
  expect(new Set(lines).size).toBe(12);
  expect(thoughts.next(1,'Gallery')).toBe(lines[0]);
  expect(thoughts.next(2,'Gallery')).toBe(lines[1]);
});
