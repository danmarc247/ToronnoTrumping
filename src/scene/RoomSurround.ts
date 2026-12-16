import * as THREE from 'three';

import type { BuildingSpec } from '../types/game';

type Theme = BuildingSpec['interiorTheme'];
const indigo=0x1e2049, wine=0x451831, teal=0x0d393e, moss=0x143924,
      amber=0x402419, violet=0x331953, blue=0x102b50;
export const roomTints: Record<Theme,number> = {
  cinema:indigo, vault:indigo, salon:wine, parlour:wine, cistern:teal, crypt:teal,
  glasshouse:moss, produce_shop:moss, sweatshop:amber, shop:amber, crucible:amber,
  bookstore_shop:amber, dillon_shop:amber, thelema_hall:violet, chapel:violet,
  nave:violet, citadel:violet, court:blue, bastion:blue, cloister:blue
};

// A single opaque backdrop just below the floor. World coordinates keep the
// edge of the fire registered to the walls through camera turns.
export function roomSurround(id:string, width:number, depth:number, theme:Theme='thelema_hall') {
  const fire=id==='ordo_templi_orientis';
  const seed=Array.from(id).reduce((n,c)=>(n*31+c.charCodeAt(0))%997,0);
  const material=new THREE.ShaderMaterial({
    uniforms:{
      time:{value:0}, seed:{value:seed},
      bounds:{value:new THREE.Vector2(width/2,depth/2)},
      tint:{value:new THREE.Color(id==='hemp_emporium'?0x0a481d:id==='guitar_kennel'?amber:id==='coalbucket_cave'?blue:roomTints[theme])}
    },
    vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      uniform float time,seed;
      uniform vec2 bounds;
      uniform vec3 tint;
      float hash(vec2 v){
        vec3 h=fract(vec3(v.xyx)*.1031);
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 v){
        vec2 i=floor(v),f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      float stars(vec2 v){
        float h=hash(floor(v));
        float r=length(fract(v)-.18-.64*vec2(h,fract(h*77.)));
        float size=max(.012,fwidth(v.x)*.72);
        return step(.78,h)*(1.-smoothstep(0.,size,r))*(.36+.19*sin(time*.8+h*311.));
      }
      void main(){
        vec3 color=vec3(.0012,.0008,.003);
        ${fire ? `
          vec2 q=abs(p)-bounds;
          float d=length(max(q,0.));
          vec2 flow=p*vec2(1.7,1.3)-normalize(p+.001)*time*1.35;
          float n=noise(flow*.47)+.52*noise(flow*1.74)+.18*noise(flow*4.2);
          float heat=max(0.,n-d*.33);
          color+=vec3(.29,.012,.002)*exp(-d*.64);
          color+=vec3(.85,.09,.003)*smoothstep(.24,.74,heat)
               + vec3(.4,.55,.09)*smoothstep(.74,1.46,heat);
          color+=vec3(1.,.26,.04)*stars(flow)*exp(-.3*d);
        ` : `
          vec2 v=p+seed;
          float cloud=noise(v*.066)+.45*noise(v*.18)+.16*noise(v*.55);
          color+=tint*pow(cloud,3.)*.45;
          color+=vec3(.73,.79,1.)*stars(v*.73)+vec3(1.,.81,.65)*stars(v*1.68)*.48;
        `}
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  });
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(240,240).rotateX(-Math.PI/2),material);
  mesh.position.y=-.12;
  mesh.name=fire?'Gallery fire':'Midnight sky';
  mesh.userData.noBatch=true;
  mesh.raycast=()=>{};
  mesh.renderOrder=10;
  return mesh;
}
