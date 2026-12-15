// @vitest-environment jsdom
import {it,expect,vi} from 'vitest';
import * as THREE from 'three';
import {GameSceneController} from '../src/scene/GameSceneController';

it('prepares two sightlines per update and visits each nearby building only once',()=>{
  const geometry=new THREE.BoxGeometry(3,6,3);
  const shared=new THREE.MeshBasicMaterial();
  const buildings=Array.from({length:12},(_,i)=>{
    const root=new THREE.Group();
    root.position.set(i*4,3,6);
    root.add(new THREE.Mesh(geometry,shared));
    return root;
  });
  const blocker=buildings[0];
  const hidden=new THREE.Group();
  hidden.visible=false;
  const fallback=new THREE.Mesh(geometry,shared);
  hidden.add(fallback);
  blocker.add(hidden);
  const visit=vi.spyOn(blocker,'traverseVisible');
  const rays=[new THREE.Ray(),new THREE.Ray()];
  const prepares=rays.map(ray=>vi.spyOn(ray.direction,'multiplyScalar'));
  const meshes:THREE.Mesh[]=[];
  const scene=Object.assign(Object.create(GameSceneController.prototype),{
    camera:{position:new THREE.Vector3(0,4,12)},world:{occluderMeshes:buildings},
    occChestVec:new THREE.Vector3(),nearOccludersBuf:[],occHitMats:new Set(),
    cinematicTourMode:null,camZoom:30,occMeshBoxScratch:new THREE.Box3(),
    occVisibleMeshes:meshes,collectOccluderMesh:(child:THREE.Object3D)=>{
      if(child instanceof THREE.Mesh) meshes.push(child);
    },
    occluderRays:rays,occluderLimitsSq:[0,0],occluderHitPoint:new THREE.Vector3(),
    occluderBoxCache:new WeakMap(),fadedMaterials:new Map()
  });
  scene.updateBuildingOccluders(0,0);
  scene.stepOccluderFades(1);
  expect(visit).toHaveBeenCalledTimes(1);
  for(const prepare of prepares) expect(prepare).toHaveBeenCalledTimes(1);
  const wall=blocker.children[0] as THREE.Mesh<THREE.BoxGeometry,THREE.MeshBasicMaterial>;
  expect(wall.material.opacity).toBeCloseTo(.19);
  expect(fallback.material).toBe(shared);
  expect(shared.opacity).toBe(1);
  expect(meshes).toHaveLength(0);
  blocker.userData.refreshBounds=true;
  blocker.position.x=-8;
  scene.updateBuildingOccluders(0,0);
  scene.stepOccluderFades(1);
  expect(wall.material.opacity).toBe(1);
  expect(wall.material.transparent).toBe(false);
  expect(scene.fadedMaterials.size).toBe(0);
});
