import * as THREE from 'three';
import { SEPHIROTH } from '../data/qabalah';
import type { SephirahId } from '../types/game';

export function jewel(id: SephirahId) {
  const { treeX, treeY } = SEPHIROTH[id];
  const major = id === 1 || id === 6;
  return { x: (treeX - 50) * .22, y: 5 + (100 - treeY) * .42, radius: 1.65 * (major ? 1.24 : 1) };
}

// Turn a single shaft with stepped collars and open sockets. The profile runs
// along the axis inside each gap, producing zero-area faces there.
export function piercedPillar(ids: SephirahId[], bottom: number, top: number, foot: number, tip: number) {
  const profile: THREE.Vector2[] = [];
  const tones: number[] = [];
  const point = (y: number, factor: number, tone = 1) => {
    const radius = THREE.MathUtils.lerp(foot, tip, (y-bottom)/(top-bottom));
    profile.push(new THREE.Vector2(radius * factor, y));
    tones.push(tone);
  };
  if (bottom > 0) {
    point(bottom, 0);
    point(bottom + 1.15, 1.2, 1.7);
    point(bottom + 1.32, 1.2, 1.7);
    point(bottom + 1.5, 1);
  } else {
    point(bottom, 0);
    point(bottom, 1);
  }
  for (const id of ids) {
    const { y, radius } = jewel(id);
    const lo = y - radius - .34;
    const hi = y + radius + .34;
    point(lo - .72, 1);
    point(lo - .32, .76, .64);
    point(lo - .24, .86, 1.7);
    point(lo - .09, .86, 1.7);
    point(lo, .68);
    point(lo, 0);
    point(hi, 0);
    point(hi, .68);
    point(hi + .09, .86, 1.7);
    point(hi + .24, .86, 1.7);
    point(hi + .32, .76, .64);
    point(hi + .72, 1);
  }
  if (bottom > 0) {
    point(top - .58, 1.32, 1.7);
    point(top - .46, 1.32, 1.7);
    point(top + .6, 0);
  } else {
    point(top, 1);
    point(top, 0);
  }
  const geo = new THREE.LatheGeometry(profile, 24);
  const uv = geo.getAttribute('uv');
  const colors = new Float32Array(uv.count * 3);
  for (let i=0; i<uv.count; i++) {
    const j = i % profile.length;
    uv.setY(i, (profile[j].y-bottom)/(top-bottom));
    if (tones[j] > 1) colors.set([3.2, 2.45, 1.45], i*3);
    else colors.fill(tones[j], i*3, i*3+3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

// Keep the original daytime Lambert lighting. At night, tint the gold leaf
// with each sphere's own hue and give it a polished rim in view space.
export function jewelLight(material: THREE.MeshLambertMaterial) {
  const night = { value: true };
  material.onBeforeCompile = shader => {
    shader.uniforms.uJewelNight = night;
    shader.fragmentShader = 'uniform bool uJewelNight;\n' + shader.fragmentShader.replace(
      '#include <opaque_fragment>', `
      if (uJewelNight) {
        float edge = pow(1.0 - clamp(normal.z, 0.0, 1.0), 2.4);
        float glint = pow(max(dot(normal, normalize(vec3(-.38,.52,.76))),0.0), 48.0);
        vec3 hue = mix(vec3(.045,.018,.012), vColor.rgb, .94);
        vec3 veins = texture2D(emissiveMap, vEmissiveMapUv).rgb;
        float grain = smoothstep(.08,.84,dot(veins,vec3(.3,.55,.15)));
        outgoingLight = hue * (.18 + grain * .65 + normal.y * .13) +
          mix(hue,vec3(1.,.79,.45),.48) * edge * 1.65 +
          vec3(1.,.93,.77) * glint + totalEmissiveRadiance * hue * .26;
      }
      #include <opaque_fragment>`);
  };
  return night;
}

// A scalloped, upturned calyx. Gold ribs catch the light even from below.
export function treeCalyx() {
  const profile = [[0,0],[1,0],[1.3,.24],[1.3,.48],[2,.8],[4.4,1.22],[6,2],[6.8,3.8],[5.8,2.4],[4,1.8],[0,1.6]];
  const geo = new THREE.LatheGeometry(profile.map(([r,y]) => new THREE.Vector2(r,y)), 96);
  const pos = geo.getAttribute('position');
  const colors = new Float32Array(pos.count*3);
  for (let i=0; i<pos.count; i++) {
    const j = i % profile.length;
    const rib = Math.floor(i/profile.length) % 8;
    const fold = .5 + .5*Math.cos(rib*Math.PI/4);
    if (j>=4 && j<=8) {
      const k = .85 + .15*fold;
      pos.setXYZ(i,pos.getX(i)*k,pos.getY(i)+fold*(j===7 ? 1.65 : .26),pos.getZ(i)*k);
    }
    const gold = j===2 || j===7 || rib===0;
    colors.set(gold ? [3.4,1.44,.32] : [.19,.76,.58],i*3);
  }
  geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  geo.computeVertexNormals();
  return geo;
}
