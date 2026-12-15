// @vitest-environment jsdom
import {expect,it} from 'vitest';
import * as THREE from 'three';
import {createInteriorScene} from '../src/scene/InteriorScene';
import {BUILDINGS} from '../src/data/worldMap';

it('exposes just one top face above walls, pilasters and both rear corners',()=>{
  const glow=new THREE.Texture();
  for(const interiorTheme of ['dillon_shop','parlour'] as const) {
    const room=createInteriorScene({...BUILDINGS[0],interiorTheme},[],[],glow);
    room.group.updateMatrixWorld(true);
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
