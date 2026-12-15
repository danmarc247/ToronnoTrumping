import { InstancedMesh } from 'three';
import { expect, it, vi } from 'vitest';
import { createOrbitalLakeAleisterOverview } from '../src/scene/OrbitalLakeAleister';

it('releases the orbital skyline instance buffers separately from shared geometry', () => {
  const overview = createOrbitalLakeAleisterOverview();
  const batches = overview.group.children.filter((child): child is InstancedMesh => child instanceof InstancedMesh);
  expect(batches.length).toBeGreaterThan(0);
  const releases = batches.map(batch => {
    const listener = vi.fn();
    batch.addEventListener('dispose', listener);
    return listener;
  });
  const sharedGeometry = vi.spyOn(batches[0].geometry, 'dispose');

  overview.dispose();

  for (const listener of releases) expect(listener).toHaveBeenCalledTimes(1);
  expect(sharedGeometry).toHaveBeenCalledTimes(1);
});
