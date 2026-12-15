// @vitest-environment jsdom
import * as THREE from 'three';
import {expect,it,vi} from 'vitest';
import {createOrbitalLakeAleisterOverview} from '../src/scene/OrbitalLakeAleister';
import {createRedLiquidMaterial} from '../src/scene/RedLiquidShader';
import {LAKE_WAVES_GLSL} from '../src/scene/LakeWaves';

it('shares the animated lake across both street quality paths and the orbit skirt without extra samplers',()=>{
  const canvas=vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const surface=createRedLiquidMaterial();
  const lake=createOrbitalLakeAleisterOverview();
  try {
    const skirt=lake.group.getObjectByName('orbital_organic_ground_skirt') as THREE.Mesh<THREE.PlaneGeometry,THREE.ShaderMaterial>;
    expect(skirt.material.fragmentShader).toContain(LAKE_WAVES_GLSL);
    expect(surface.fragmentShader).toContain(LAKE_WAVES_GLSL);
    expect(surface.fragmentShader.match(/lakeWaves\(p,/g)).toHaveLength(2);
    expect(LAKE_WAVES_GLSL).not.toMatch(/sampler|texture2D|pow\(/);
    for(const [zoom,day,t] of [[22,0,2],[140,1,7]]) {
      lake.update(zoom,day,t,{playerX:0,playerZ:130});
      expect(lake.group.visible).toBe(true);
      expect(skirt.material.uniforms.uTime.value).toBe(t);
      expect(skirt.material.uniforms.uDaylight.value).toBe(day);
    }
    lake.update(22,0,8,{playerX:0,playerZ:0});
    expect(lake.group.visible).toBe(false);
  } finally {
    canvas.mockRestore();
    surface.dispose();
    lake.dispose();
  }
});
