import {afterEach,expect,it,vi} from 'vitest';
import * as THREE from 'three';
import {createArchitecture} from '../src/scene/GothicArchitecture';

afterEach(()=>vi.unstubAllGlobals());

it('keeps slate, standing seams and cornices separate on the shared day and night atlas',()=>{
  vi.stubGlobal('document',{createElement:()=>({getContext:()=>null})});
  const city=createArchitecture();
  const maps=new Set<THREE.Texture>();
  const finishes=new Set<string>();
  for(let n=0;n<12;n++){
    const block=city.build('ward_terrace_'+n,10,8,11,'south',false);
    expect(block.children).toHaveLength(1);
    const shell=block.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.MeshBasicMaterial>;
    maps.add(shell.material.map!);
    const uv=shell.geometry.attributes.uv;
    const index=shell.geometry.index!;
    for(let i=0;i<index.count;i+=3){
      const ids=[index.getX(i),index.getX(i+1),index.getX(i+2)];
      const atlasX=uv.getX(ids[0]);
      const atlasY=1-uv.getY(ids[0]);
      if(atlasY>=.25 || atlasX<.5) continue;
      if(atlasX<.75) {
        finishes.add('slate');
        continue;
      }
      const top=atlasY<.125;
      finishes.add(top?'copper':'trim');
      for(const id of ids) {
        const y=1-uv.getY(id);
        if(top ? y>.123 : y<.127) throw Error('A triangle crosses the copper/stone seam');
      }
    }
  }
  expect([...finishes].sort()).toEqual(['copper','slate','trim']);
  expect(maps.size).toBe(1);
  const [atlas]=maps;
  expect(atlas.image.width).toBe(1024);
  const version=atlas.version;
  city.daylight(true);
  city.daylight(false);
  expect(atlas.version).toBe(version+2);
});
