import * as THREE from 'three';

// Folded copper sheets with streaks of verdigris. Periodic corrosion keeps
// the seam continuous around a turret, including the final UV join.
export function standingSeam() {
  const size=256, data=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const u=x*Math.PI/128,v=y*Math.PI/128;
    const panel=Math.floor(x/32);
    const patina=Math.sin(6*u+2*Math.sin(v))+Math.cos(11*u+v)+.4*Math.sin(33*u+3*v);
    const grain=((x*77+y*17+x*y*3)%17)-8;
    const fold=x%32===0?44:x%32<4?-26:0;
    const value=grain+fold+Math.cos(panel*17)*6+patina*7;
    data.set([80+value,124+value+patina*5,121+value,255],(y*size+x)*4);
  }
  const map=new THREE.DataTexture(data,size,size);
  map.name='Folded verdigris copper';
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.repeat.x=3;
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}
