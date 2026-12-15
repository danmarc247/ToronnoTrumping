import {describe,expect,it} from 'vitest';
import {buildStreetTree} from '../src/scene/StreetTrees';

describe('street tree geometry',()=>{
  it('builds seven distinct grounded silhouettes within the instance triangle budget',()=>{
    const outlines=new Set<string>();
    for(let i=1;i<=7;i++) {
      const geometry=buildStreetTree('tree_'+i);
      const bounds=geometry.boundingBox!;
      const {position,normal,color}=geometry.attributes;
      expect(bounds.min.y).toBe(0);
      expect(bounds.max.y).toBe(1);
      expect(bounds.max.x-bounds.min.x).toBeGreaterThan(.21);
      expect(geometry.index!.count/3).toBeLessThanOrEqual(1460);
      expect(position.count).toBe(normal.count);
      expect(position.count).toBe(color.count);
      expect(normal.getZ(0)).toBeGreaterThan(.5);
      expect(Array.from(normal.array).every(Number.isFinite)).toBe(true);
      outlines.add([bounds.min.x,bounds.max.x,bounds.min.z,bounds.max.z].join(':'));
      geometry.dispose();
    }
    expect(outlines.size).toBe(7);
  });

  it('rebuilds the same tree geometry for a given variety',()=>{
    const first=buildStreetTree('tree_7');
    const second=buildStreetTree('tree_7');
    expect(first.attributes.position.array).toEqual(second.attributes.position.array);
    expect(first.attributes.color.array).toEqual(second.attributes.color.array);
    first.dispose();
    second.dispose();
  });
});
