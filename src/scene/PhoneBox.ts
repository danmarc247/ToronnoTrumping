import * as THREE from 'three';

// Adapted from Zsky’s Phone Booth, CC BY 3.0, https://poly.pizza/m/nx9Cqdzq97
// See public/models/phone/CREDITS.md. Indexed millimetres, grouped by glazing,
// iron and brass. Inline so even a cold offline start has no async model swap.
const shape = [328,2003,387,-308,1528,387,328,1528,387,328,576,387,-308,100,387,328,100,387,328,1052,387,-308,576,387,-308,1052,387,-422,1948,390,-422,1583,-390,-422,1583,390,422,1948,-390,422,1583,390,422,1583,-390,-258,1583,-430,277,1948,-430,277,1583,-430,-258,631,-430,277,997,-430,277,631,-430,-258,1107,-430,277,1473,-430,277,1107,-430,422,997,-390,422,631,390,422,631,-390,422,1473,-390,422,1107,390,422,1107,-390,-422,997,390,-422,631,-390,-422,631,390,-422,1473,390,-422,1107,-390,-422,1107,390,-308,2003,387,-422,1948,-390,422,1948,390,-258,1948,-430,-258,997,-430,-258,1473,-430,422,997,390,422,1473,390,-422,997,-390,-422,1473,-390,-440,631,390,-440,631,-390,440,0,-440,328,0,440,328,0,-440,-440,1583,-390,-440,1948,-390,328,100,-440,-308,2003,440,-440,1528,440,-308,1528,440,328,2003,-440,440,1528,-440,328,1528,-440,-308,100,440,-440,0,440,-308,0,440,440,100,-440,440,0,440,-440,100,440,-440,0,-440,-440,2003,-440,-308,1528,-440,-440,1528,-440,-308,576,440,-440,100,-440,-308,0,-440,440,2003,440,328,1528,440,440,1528,440,440,100,440,440,631,390,440,997,390,328,2003,440,328,100,440,328,576,440,328,1052,440,-308,576,-440,-308,100,-440,-258,1948,-440,-258,1583,-440,-440,997,390,440,576,440,440,1052,440,-308,1052,440,-440,576,-440,-440,1052,-440,-308,1052,-440,328,576,-440,328,1052,-440,440,576,-440,440,1052,-440,-440,576,440,-440,1052,440,-440,1948,390,440,997,-390,-440,1583,390,440,631,-390,-440,2003,440,440,2003,-440,440,1583,-390,440,1948,-390,440,1583,390,440,1948,390,-308,2003,-440,277,1583,-440,277,1948,-440,-258,631,-440,-258,997,-440,277,997,-440,277,631,-440,-258,1107,-440,-258,1473,-440,277,1473,-440,277,1107,-440,440,1107,-390,440,1473,-390,440,1473,390,440,1107,390,-440,997,-390,-440,1107,390,-440,1473,390,-440,1473,-390,-440,1107,-390,300,1358,350,225,1102,350,300,1102,350,225,1379,335,300,1081,335,225,1081,335,225,1102,433,300,1102,433,300,1379,449,225,1081,449,300,1081,449,300,1379,335,225,1379,449,225,1358,433,225,1358,350,300,1358,433];
const surfaces = [[0,1,2,3,4,5,6,7,3,2,8,6,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,0,36,1,3,7,4,6,8,7,2,1,8,9,37,10,12,38,13,15,39,16,18,40,19,21,41,22,24,42,25,27,43,28,30,44,31,33,45,34],[46,31,47,48,49,50,51,37,52,53,48,50,54,55,56,57,58,59,60,61,62,63,64,48,65,66,61,49,60,62,67,68,69,60,7,70,71,72,66,72,61,66,73,74,75,76,49,64,77,42,78,72,53,50,72,49,62,79,2,74,54,0,79,80,4,60,81,5,80,82,3,81,74,6,82,83,53,84,85,15,86,87,32,46,88,80,76,89,81,88,75,82,89,56,36,54,90,1,56,70,8,90,91,84,71,92,83,91,69,93,92,94,63,53,95,96,94,59,97,95,70,65,60,90,98,70,56,99,90,96,76,63,52,9,100,78,24,101,98,71,65,102,10,51,103,25,77,104,102,55,67,100,104,67,51,52,55,51,69,105,106,58,73,107,105,73,108,109,58,108,75,110,86,68,57,85,110,57,111,112,68,111,59,93,113,83,95,114,93,94,115,95,83,116,94,68,117,93,59,118,68,95,119,59,93,120,95,97,103,96,89,101,97,88,78,89,96,77,88,58,121,97,75,122,58,89,123,75,97,124,89,99,46,98,92,87,99,91,125,92,98,47,91,55,126,99,69,127,55,92,128,69,99,129,92,86,17,111,125,30,87,112,39,85,118,21,117,47,44,125,111,16,112,117,23,120,119,41,118,122,29,121,107,14,106,120,22,119,121,28,124,106,13,108,123,27,122,109,12,107,127,35,126,114,18,113,124,43,123,108,38,109,126,34,129,113,20,116,128,33,127,115,40,114,101,26,103,129,45,128,100,11,102,116,19,115,46,32,31,48,64,49,51,10,37,53,63,48,54,104,55,57,105,58,60,65,61,63,76,64,65,71,66,49,80,60,67,110,68,60,4,7,71,84,72,72,62,61,73,79,74,76,80,49,77,25,42,72,84,53,72,50,49,79,0,2,54,36,0,80,5,4,81,3,5,82,6,3,74,2,6,83,94,53,85,39,15,87,30,32,88,81,80,89,82,81,75,74,82,56,1,36,90,8,1,70,7,8,91,83,84,92,93,83,69,68,93,94,96,63,95,97,96,59,58,97,70,98,65,90,99,98,56,55,99,96,88,76,52,37,9,78,42,24,98,91,71,102,11,10,103,26,25,104,100,102,67,52,100,67,69,51,55,102,51,105,107,106,73,109,107,73,75,108,58,106,108,110,85,86,57,112,85,57,59,111,68,86,111,93,114,113,95,115,114,94,116,115,83,113,116,68,118,117,59,119,118,95,120,119,93,117,120,97,101,103,89,78,101,88,77,78,96,103,77,58,122,121,75,123,122,89,124,123,97,121,124,99,87,46,92,125,87,91,47,125,98,46,47,55,127,126,69,128,127,92,129,128,99,126,129,86,15,17,125,44,30,112,16,39,118,41,21,47,31,44,111,17,16,117,21,23,119,22,41,122,27,29,107,12,14,120,23,22,121,29,28,106,14,13,123,43,27,109,38,12,127,33,35,114,40,18,124,28,43,108,13,38,126,35,34,113,18,20,128,45,33,115,19,40,101,24,26,129,34,45,100,9,11,116,20,19],[130,131,132,133,134,135,132,136,137,138,139,140,134,139,135,133,138,141,142,136,139,133,143,142,133,131,144,135,136,131,141,132,134,138,130,141,138,137,145,140,132,137,145,144,130,137,143,145,130,144,131,133,141,134,132,131,136,138,142,139,134,140,139,133,142,138,142,143,136,133,144,143,133,135,131,135,139,136,141,130,132,138,145,130,138,140,137,140,134,132,145,143,144,137,136,143]];

function enamel() {
  const panel=document.createElement('canvas');
  panel.width=256; panel.height=512;
  const c=panel.getContext('2d');
  if(c) {
    c.fillStyle='#ffedbf'; c.fillRect(0,0,256,56);
    c.fillStyle='#301523'; c.font='bold 34px serif'; c.textAlign='center';
    c.fillText('TELEPHONE',128,40,232);
    const glass=c.createLinearGradient(0,64,80,480);
    glass.addColorStop(0,'#542c2c'); glass.addColorStop(.11,'#cc8b52'); glass.addColorStop(.29,'#79504a');
    glass.addColorStop(.53,'#392c42'); glass.addColorStop(1,'#171829');
    c.fillStyle=glass; c.fillRect(0,64,256,416);
    // Shadow of the coin box and receiver behind the panes.
    c.fillStyle='#221929'; c.fillRect(65,201,97,128);
    c.fillRect(48,220,12,74); c.fillRect(40,209,26,22); c.fillRect(40,285,26,22);
    c.fillStyle='#a18c7b'; c.fillRect(82,222,60,8);
    // Recess the panes beneath the iron glazing bars in the shared atlas.
    const inset=c.createLinearGradient(0,0,256,0);
    inset.addColorStop(0,'#0e0716bf'); inset.addColorStop(.18,'#0e071600');
    inset.addColorStop(.75,'#0e071600'); inset.addColorStop(1,'#0e0716ce');
    c.fillStyle=inset;c.fillRect(0,64,256,416);
    for(const x of [0,48,193,248]) {
      c.fillStyle='#310d20';c.fillRect(x,64,11,416);
      c.fillStyle='#62182c';c.fillRect(x,64,7,416);
    }
    for(let i=0;i<=8;i++){
      const y=64+51*i;
      c.fillStyle='#1f091959';c.fillRect(0,y+8,256,4);
      c.fillStyle='#45101d';c.fillRect(0,y,256,8);
      c.fillStyle='#813540';c.fillRect(0,y,256,2);
    }
    c.fillStyle='#fff'; c.fillRect(0,480,256,32);
  }
  const map=new THREE.CanvasTexture(panel);
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

type Point=[number,number,number];

export function addPhoneBoxes(group:THREE.Group,spots:readonly {x:number;z:number}[]) {
  const pos:number[]=[],rgb:number[]=[],uv:number[]=[],index:number[]=[];
  const color=new THREE.Color();
  function vertex(point:Point,hex:number,shade:number,u=.5,v=.03) {
    pos.push(...point); uv.push(u,v);
    color.setHex(hex).multiplyScalar(shade);
    rgb.push(color.r,color.g,color.b);
  }
  const point=(i:number):Point=>[shape[3*i]/1000,shape[3*i+1]/1000,shape[3*i+2]/1000];
  const normal=new THREE.Vector3(),edge=new THREE.Vector3();
  surfaces.forEach((indices,material)=>{
    for(let i=0;i<indices.length;i+=3){
      const a=point(indices[i]),b=point(indices[i+1]),c=point(indices[i+2]);
      normal.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
      normal.cross(edge.set(c[0]-a[0],c[1]-a[1],c[2]-a[2])).normalize();
      const shade=.68+.24*normal.y+.13*normal.z-.09*normal.x;
      for(const p of [a,b,c]) {
        index.push(pos.length/3);
        // Darken the foot and the overhang without adding a light per booth.
        const foot=.55+.45*Math.min(1,p[1]/.58);
        const eaves=1-.39*Math.max(0,(p[1]-1.56)/.46);
        vertex(p,[0x322538,0x70182b,0xe6b767][material],shade*foot*eaves);
      }
    }
  });
  // Four glazed elevations and the shallow segmental cap. The sign and panes
  // are part of the same opaque draw as the shaded iron.
  for(let side=0;side<4;side++){
    function rotate(x:number,y:number,z:number):Point {
      return side===0?[x,y,z]:side===1?[z,y,-x]:side===2?[-x,y,-z]:[-z,y,x];
    }
    function quad(points:Point[],hex:number,shade:number,top=497,bottom=497) {
      const first=pos.length/3;
      points.forEach((p,i)=>vertex(p,hex,shade,i===0||i===3?.015:.985,1-(i<2?bottom:top)/512));
      index.push(first,first+1,first+2,first,first+2,first+3);
    }
    function panel(w:number,y:number,h:number,z:number,hex:number,shade:number,top?:number,bottom?:number) {
      quad([rotate(-w,y,z),rotate(w,y,z),rotate(w,y+h,z),rotate(-w,y+h,z)],hex,shade,top,bottom);
    }
    const shade=[.94,.64,.59,.79][side];
    panel(side===0?.305:.37,.143,1.8,side===0?.398:.435,0xffffff,shade,65,478);
    panel(.47,0,.082,.47,0x331523,shade);
    panel(.47,1.986,.273,.47,0x591529,shade);
    panel(.395,2.035,.162,.473,0xffe7ba,.87,2,54);
    panel(.475,2.228,.034,.475,0x893846,shade);
    let r=.47,y=2.26;
    for(const [next,h] of [[.42,2.327],[.28,2.405],[.115,2.437],[0,2.442]]) {
      quad([rotate(-r,y,r),rotate(r,y,r),rotate(next,h,next),rotate(-next,h,next)],0x65192e,shade*.72+(h-2.26)*1.6);
      r=next;y=h;
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(index);
  const material=new THREE.MeshBasicMaterial({map:enamel(),vertexColors:true});
  const boxes=new THREE.InstancedMesh(geometry,material,spots.length);
  boxes.name='Red telephone kiosks';
  const matrix=new THREE.Matrix4();
  spots.forEach(({x,z},i)=>boxes.setMatrixAt(i,matrix.makeRotationY(i*Math.PI/2).setPosition(x,0,z)));
  group.add(boxes);
  return boxes;
}
