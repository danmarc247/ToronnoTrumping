import {describe,expect,it} from 'vitest';
import {buildStreetTree,buildShorePine} from '../src/scene/StreetTrees';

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
      const uv=geometry.attributes.uv;
      expect(uv.count).toBe(position.count);
      expect(Array.from(uv.array).every(n=>n>0 && n<1)).toBe(true);
      const tiles=Array.from({length:uv.count},(_,j)=>uv.getX(j)>.5);
      expect(tiles.includes(true)).toBe(i!==1);
      expect(tiles.includes(false)).toBe(true);
      const indices=geometry.index!.array;
      for(let j=0;j<indices.length;j+=3) {
        const a=tiles[indices[j]],b=tiles[indices[j+1]],c=tiles[indices[j+2]];
        if(a!==b || b!==c) throw Error('A triangle crosses the bark and leaf tiles');
      }
      expect(position.count).toBe(normal.count);
      expect(position.count).toBe(color.count);
      expect(normal.getZ(0)).toBeGreaterThan(.5);
      expect(Array.from(normal.array).every(Number.isFinite)).toBe(true);
      outlines.add([bounds.min.x,bounds.max.x,bounds.min.z,bounds.max.z].join(':'));
      geometry.dispose();
    }
    expect(outlines.size).toBe(7);
  });

  it('grounds the five-tier shoreline pine in a single cheap mesh',()=>{
    const pine=buildShorePine();
    expect(pine.boundingBox!.min.y).toBe(0);
    expect(pine.boundingBox!.max.y).toBeCloseTo(1);
    expect(pine.index!.count/3).toBeLessThan(70);
    expect(new Set(pine.attributes.position.array.filter((_,i)=>i%3===1)).size).toBeGreaterThan(10);
    expect(pine.attributes.color.count).toBe(pine.attributes.position.count);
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
