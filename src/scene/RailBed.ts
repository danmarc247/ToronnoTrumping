import * as THREE from 'three';

// A single atlas for the track bed and both iron fascias. One tile per
// 16-metre span, with sleeper clips under the measured wheel centres.
export function railBed(gauge:number) {
  const size=512, pixels=new Uint8ClampedArray(size*160*4);
  let seed=341;
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5;
  for(let y=0;y<160;y++) for(let x=0;x<size;x++){
    let r,g,b;
    if(y<128){
      const cross=Math.abs(y-63.5), tie=x%32, clip=Math.abs(cross-gauge*128/3.8);
      const stone=87+noise()*45+Math.sin((x>>2)*34+(y>>2)*27)*13;
      r=stone; g=stone-3; b=stone+3;
      if(tie>=9 && tie<=22 && cross<43){
        const grain=100+Math.sin(x*5+.9*Math.sin(y*.17))*10+noise()*12+12*Math.sin(x>>5);
        const wood=tie===9?grain+30:tie>20?grain*.47:grain;
        r=wood; g=wood*.71; b=wood*.53;
        if(clip<6) r=g=b=clip>4 && Math.abs(tie-16)<2 ? 165 : 47;
      }
      if(cross>55) r=g=b=cross>60 ? 72 : 136+noise()*11;
    } else {
      const row=y-128, col=x%64;
      const seam=row<4 || row>27 || col<6;
      const rivet=Math.hypot(col-3,Math.min(Math.abs(row-6),Math.abs(row-16),Math.abs(row-25)));
      const iron=(rivet<1.6 ? 176 : seam ? 95 : row<8 ? 38 : 65)+noise()*11;
      const rust=Math.max(0,Math.sin(x*.45)+Math.cos(x*.17)-1)*30;
      r=iron+rust;g=iron+7;b=iron+14-rust;
    }
    const i=4*(y*size+x);
    pixels[i]=r;pixels[i+1]=g;pixels[i+2]=b;pixels[i+3]=255;
  }
  const map=new THREE.DataTexture(new Uint8Array(pixels.buffer),size,160);
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  const geometry=new THREE.BoxGeometry(16,.72,3.8);
  const uv=geometry.attributes.uv;
  for(let i=0;i<uv.count;i++){
    const top=i>=8 && i<12;
    uv.setY(i,top ? (1+126*uv.getY(i))/160 : (129+30*uv.getY(i))/160);
    if(i<8) uv.setX(i,uv.getX(i)*.25);
  }
  const material=new THREE.MeshLambertMaterial({map,emissiveMap:map,emissive:0xafa5c3,emissiveIntensity:.39});
  return {geometry,material};
}
