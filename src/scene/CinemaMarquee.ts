import * as THREE from 'three';
import type {CinemaCartoonReel} from '../data/cinemaDirectors';

export function marqueeLines(title:string) {
  const lines:string[]=[];
  for(const word of title.split(/\s+/)) {
    const last=lines.length-1;
    if(last<0 || lines[last].length+1+word.length>19) lines.push(word);
    else lines[last]+=' '+word;
  }
  return lines;
}

export function cinemaMarquee(reel:CinemaCartoonReel) {
  const canvas=document.createElement('canvas');
  canvas.width=512;
  canvas.height=384;
  const c=canvas.getContext('2d');
  if(c) {
    c.fillStyle='#241520';
    c.fillRect(0,0,512,384);
    c.strokeStyle='#c89150';
    for(const inset of [8,19]) {
      c.lineWidth=inset===8?7:2;
      c.strokeRect(inset,inset,512-2*inset,384-2*inset);
    }
    c.fillStyle='#e3af67';
    c.textAlign='center';
    c.font='bold 30px Georgia, serif';
    c.fillText('N O W   S H O W I N G',256,66);
    c.fillText('◆   '+reel.year+'   ◆',256,342);
    const lines=marqueeLines(reel.title);
    c.font='bold 43px Georgia, serif';
    c.fillStyle='#fff0c9';
    lines.forEach((s,i)=>c.fillText(s,256,207+(i-(lines.length-1)/2)*52,444));
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.4,4.05),new THREE.MeshBasicMaterial({map}));
  // Between left-wall pilasters at z=-5.5 and +1.5, facing the aisle.
  sign.position.set(-10.92,5.25,-2);
  sign.rotation.set(-.12,Math.PI/2-.16,0,'YXZ');
  sign.name='Now showing';
  sign.userData.noBatch=true;
  return sign;
}
