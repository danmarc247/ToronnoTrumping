// @vitest-environment jsdom
import { expect, it, vi } from 'vitest';
import { fullWalkthrough } from '../src/engine/fullWalkthrough';

it('runs every quest twice from scratch without writing any browser storage', () => {
  const write = vi.spyOn(Storage.prototype,'setItem');
  try {
    for (let n=0;n<2;n++) {
      const steps = [...fullWalkthrough({x:15,z:31})];
      expect(steps[0].audit.totalDone).toBe(0);
      expect(steps.at(-1)).toMatchObject({finished:true,audit:{majorDone:22,minorDone:56,secretDone:6,allComplete:true}});
      expect(write).not.toHaveBeenCalled();
    }
  } finally { write.mockRestore(); }
});
