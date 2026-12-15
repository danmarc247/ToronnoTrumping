import {expect, it} from 'vitest';
// @ts-expect-error Browser project omits Node typings.
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitPeriodBuilding} from '../src/scene/PeriodBuildings';

it('fits each period building inside its lot with one draw and no external textures', async () => {
  const bytes = Uint8Array.from(readFileSync('public/models/period/ward.glb'));
  const {scene} = await new GLTFLoader().parseAsync(bytes.buffer, '');
  expect(scene.children).toHaveLength(7);
  for(const source of scene.children) {
    const mesh=fitPeriodBuilding(source as THREE.Mesh, 8, 11);
    const box=new THREE.Box3().setFromObject(mesh);
    expect(box.min.y).toBeCloseTo(0);
    expect(box.max.y).toBeLessThanOrEqual(11.001);
    for(const axis of ['x','z'] as const) {
      expect(box.min[axis]).toBeGreaterThan(-4);
      expect(box.max[axis]).toBeLessThan(4);
    }
    expect(mesh.geometry.index!.count/3).toBeLessThan(3000);
    expect(mesh.geometry.attributes.color.count).toBe(mesh.geometry.attributes.position.count);
  }
});
