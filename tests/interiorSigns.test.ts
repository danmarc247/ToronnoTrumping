// @vitest-environment jsdom
import {it,expect,vi,afterEach} from 'vitest';
import * as THREE from 'three';
import {createInteriorScene} from '../src/scene/InteriorScene';
import {BUILDINGS} from '../src/data/worldMap';
import {CINEMA_CARTOON_REELS} from '../src/data/cinemaDirectors';
import {cinemaMarquee,marqueeLines} from '../src/scene/CinemaMarquee';

afterEach(()=>vi.restoreAllMocks());

it('wraps all titles between the left-wall sconces and away from the screen',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  for(const reel of CINEMA_CARTOON_REELS) {
    const lines=marqueeLines(reel.title);
    expect(lines.length).toBeLessThanOrEqual(4);
    expect(lines.join(' ')).toBe(reel.title);
    const sign=cinemaMarquee(reel);
    const bounds=new THREE.Box3().setFromObject(sign);
    expect(bounds.min.x).toBeGreaterThan(-11.65);
    expect(bounds.max.x).toBeLessThan(-10);
    expect(bounds.min.z).toBeGreaterThan(-5);
    expect(bounds.max.z).toBeLessThan(1);
    expect(sign.getWorldDirection(new THREE.Vector3()).x).toBeGreaterThan(.9);
  }
});

it('pulses the exit within the room and keeps the central symbol upright and clickable',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const glow=new THREE.Texture();
  const room=createInteriorScene(BUILDINGS[0],[],[],glow);
  const portal=room.exitPortal;
  const band=portal.getObjectByName('Threshold elements') as THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;
  const seal=portal.getObjectByName('Threshold seal') as THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;
  expect(band.material.map).toBeTruthy();
  expect(seal.material.map).toBeTruthy();
  room.update(.016,Math.PI/3.8);
  expect(portal.scale.x).toBeGreaterThan(1);
  portal.updateMatrixWorld(true);
  expect(new THREE.Box3().setFromObject(band,true).max.z).toBeLessThan(10);
  expect(band.rotation.z).toBeGreaterThan(0);
  expect(seal.rotation.z).toBe(0);
  const ray=new THREE.Raycaster(new THREE.Vector3(0,5,8.5),new THREE.Vector3(0,-1,0));
  expect(ray.intersectObject(seal).length).toBeGreaterThan(0);
  expect(portal.userData.interactType).toBe('exit_building');
  room.dispose();
  glow.dispose();
});
