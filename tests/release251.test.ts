import { it, expect } from 'vitest';
import { Matrix4 } from 'three';
import { Granola } from '../src/scene/Granola';
import { roomTints } from '../src/scene/RoomSurround';
import { classifieds } from '../src/data/streetPrint';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';

it('keeps bars sparse, single use and independent of collectible ids', () => {
  const bars = new Granola([]);
  bars.update(1,0,0,false);
  const count = bars.mesh.count;
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(14);
  const transform = new Matrix4();
  bars.mesh.getMatrixAt(0,transform);
  const x = transform.elements[12], z = transform.elements[14];
  expect(Math.hypot(x,z)).toBeGreaterThanOrEqual(65);
  expect(bars.update(.01,x,z,false)).toBe(false);
  const next = new Matrix4();
  bars.update(.5,x,z,false);
  bars.mesh.getMatrixAt(0,next);
  expect(next.elements.slice(0,3)).not.toEqual(transform.elements.slice(0,3));
  bars.update(.5,x,z,false);
  const later = new Matrix4();
  bars.mesh.getMatrixAt(0,later);
  expect(new Set([transform,next,later].map(m=>m.elements[13])).size).toBeGreaterThan(1);
  expect(bars.update(.01,x,z,true)).toBe(true);
  expect(bars.update(.01,x,z,true)).toBe(false);
  expect(bars.mesh.count).toBe(count-1);
  bars.dispose();
});

it('applies five energy points and caps at full', () => {
  const store = new GameStore(createInitialSaveState(), 'memory');
  store.state.organicNourishment = 94;
  store.eatGranola();
  expect(store.getOrganicNourishment()).toBe(99);
  store.eatGranola();
  expect(store.getOrganicNourishment()).toBe(100);
});

it('uses seven room palettes and distinct small ads per paper', () => {
  expect(new Set(Object.values(roomTints)).size).toBe(7);
  for(let i=0;i<30;i++) expect(new Set(classifieds(i)).size).toBe(2);
});
