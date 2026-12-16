// @vitest-environment jsdom
import {expect,it} from 'vitest';
import * as THREE from 'three';
import {createInteriorScene} from '../src/scene/InteriorScene';
import {roomLightMap} from '../src/scene/RoomLightMap';
import {BUILDINGS} from '../src/data/worldMap';

it('exposes just one top face above walls, pilasters and both rear corners',()=>{
  const glow=new THREE.Texture();
  for(const interiorTheme of ['dillon_shop','parlour'] as const) {
    const room=createInteriorScene({...BUILDINGS[0],interiorTheme},[],[],glow);
    room.group.updateMatrixWorld(true);
    expect(room.shelfTargets.length).toBeGreaterThanOrEqual(4);
    expect(room.shelfTargets.every(o => o.userData.interactType === 'bookshelf')).toBe(true);
    const meshes:THREE.Mesh[]=[];
    room.group.traverse(o=>{if(o instanceof THREE.Mesh) meshes.push(o);});
    for(const [x,z] of [[11.93,2.1],[-12.02,1.5],[11.89,-9.87],[-11.77,-9.68],[3,-9.8],[.31,-10.07]]) {
      const ray=new THREE.Raycaster(new THREE.Vector3(x,11,z),new THREE.Vector3(0,-1,0));
      const hits=ray.intersectObjects(meshes,false).filter(hit=>Math.abs(hit.point.y-9.5)<.001);
      expect(hits.length,interiorTheme+' at '+x+','+z).toBe(1);
    }
    room.dispose();
  }
  glow.dispose();
});

it('shades the floor perimeter and warms the parlour beside the hearth',()=>{
  const glow=new THREE.Texture();
  const room=createInteriorScene({...BUILDINGS[0],interiorTheme:'parlour'},[],[],glow);
  const floor=room.group.getObjectByName('interior_floor') as THREE.Mesh<THREE.PlaneGeometry,THREE.MeshStandardMaterial>;
  expect(floor.material.vertexColors).toBe(true);
  expect(room.furnitureShadows.count).toBeGreaterThanOrEqual(6);
  const c=floor.geometry.attributes.color;
  const centre=Math.floor(c.count/2),hearth=floor.geometry.parameters.widthSegments/2;
  expect(c.getX(0)).toBeLessThan(c.getX(centre));
  expect(c.getX(hearth)).toBeGreaterThan(c.getX(centre));
  expect(c.getX(hearth)).toBeGreaterThan(c.getZ(hearth));
  room.dispose();
  glow.dispose();
});

it('keeps baked wall and floor UVs through batching and retires the atlas with the room',()=>{
  const glow=new THREE.Texture();
  for(const interiorTheme of ['dillon_shop','parlour'] as const) {
    const room=createInteriorScene({...BUILDINGS[0],interiorTheme},[],[],glow);
    const floor=room.group.getObjectByName('interior_floor') as THREE.Mesh<THREE.PlaneGeometry,THREE.MeshStandardMaterial>;
    const map=floor.material.lightMap!;
    expect(map.channel).toBe(1);
    let receivers=0;
    room.group.traverse(o=>{
      if(o instanceof THREE.Mesh && o.material.lightMap===map) {
        expect(o.geometry.attributes.uv1.count).toBe(o.geometry.attributes.position.count);
        receivers++;
      }
    });
    expect(receivers).toBeGreaterThanOrEqual(2);
    let disposed=0;
    map.addEventListener('dispose',()=>disposed++);
    room.dispose();
    expect(disposed).toBe(1);
  }
  glow.dispose();
});

it('projects a post shadow between brighter shoulders and fades with distance',()=>{
  const map=roomLightMap(24,20,9.02,[{
    wall:0,position:new THREE.Vector3(0,4.4,-8.72),postHalfWidth:.425,postDepth:.625
  }]);
  const red=(x:number)=>(map.image.data as Uint8Array)[4*(23*map.image.width+x)];
  expect(red(72)).toBeGreaterThan(red(64));
  expect(red(72)).toBeGreaterThan(red(90));
  expect(red(72)).toBe(red(55));
  map.dispose();
});
