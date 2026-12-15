import * as THREE from 'three';

const palette = {
  BookBurgundy:0x903d39, BookObsidian:0x594150, BookEmerald:0x356252,
  BookMidnight:0x384f72, BookOchre:0x996137
};

// Four binding designs plus the page edges, one shared atlas for every shelf.
function leather() {
  const size=320, pixels=new Uint8ClampedArray(size*size*4);
  Object.values(palette).forEach((base,row)=>{
    for(let i=0;i<size;i++) for(let j=0;j<64;j++){
      const x=i%64, variant=i>>6;
      const grain=(i*17+j*31+i*j*7)%17-8;
      const inset=Math.min(x,63-x);
      const rib=j===6 || j===55 || j===56 || (variant%2===0 && (j===35 || j===48));
      const title=j>=36 && j<=46 && inset>7;
      const gilt=rib || (title && inset>14 && (j===40 || j===43)) ||
        (variant>0 && Math.abs(Math.abs(x-32)+3*Math.abs(j-23)-13)<3);
      const ink=variant===4 ? 0xc3a77c : gilt ? 0xe7b763 : title ? 0x321f20 : base;
      const light=variant===4 ? .88+(j%3)*.06 :
        (.64+.37*Math.sin(Math.PI*x/64))*(.82+variant*.09)*(.7+.3*Math.min(1,(63-j)/9));
      const start=((row*64+j)*size+i)*4;
      for(let k=0;k<3;k++) pixels[start+k]=((ink>>(16-k*8))&255)*light+grain;
      pixels[start+3]=255;
    }
  });
  const map=new THREE.DataTexture(new Uint8Array(pixels.buffer),size,size);
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

const bindings=new WeakMap<THREE.BufferGeometry,THREE.BufferGeometry>();
let atlas:THREE.DataTexture|undefined;
const covers=new Map<string,THREE.MeshLambertMaterial>();
export function bindBooks(node:THREE.Mesh,name:string) {
  const row=Object.keys(palette).indexOf(name);
  if(row<0) return false;
  const source=node.geometry;
  let geometry=bindings.get(source);
  if(!geometry){
    geometry=source.clone();
    const {position,normal}=geometry.attributes;
    const uv=new THREE.BufferAttribute(new Float32Array(position.count*2),2);
    // Each volume in the bookshelf GLB has six independent four-vertex faces.
    for(let i=0;i<position.count;i+=4){
      const ids=[i,i+1,i+2,i+3];
      const xs=ids.map(n=>position.getX(n)),ys=ids.map(n=>position.getY(n));
      const xmin=Math.min(...xs),ymin=Math.min(...ys);
      const w=Math.max(.001,Math.max(...xs)-xmin),h=Math.max(.001,Math.max(...ys)-ymin);
      const variant=(Math.floor(i/24)+row)%4;
      for(const n of ids){
        const u=(position.getX(n)-xmin)/w, v=(position.getY(n)-ymin)/h;
        if(normal.getZ(n)>.8) uv.setXY(n,(variant+.02+.96*u)/5,(row+.02+.96*v)/5);
        else if(normal.getY(n)>.8) uv.setXY(n,.9,(row+.5+position.getZ(n))/5);
        else uv.setXY(n,(variant+.11)/5,(row+.21)/5);
      }
    }
    geometry.setAttribute('uv',uv);
    bindings.set(source,geometry);
  }
  let material=covers.get(name);
  if(!material){
    const map=atlas??=leather();
    material=new THREE.MeshLambertMaterial({name,map,emissiveMap:map,emissive:0xffe6cc,emissiveIntensity:.39});
    covers.set(name,material);
  }
  node.material=material;
  node.geometry=geometry;
  return true;
}
