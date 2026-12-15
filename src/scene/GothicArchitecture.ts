import * as THREE from 'three';
import type {BuildingSpec} from '../types/game';

type Point = [number,number,number];
type Side = BuildingSpec['doorSide'];
const turns = {south:0, east:1, north:2, west:3};
const {sin,cos,PI}=Math;

// Sixteen hand-drawn swatches. Windows, painted doors, masonry and slate share
// one atlas so a complete street elevation costs a single draw.
function paintAtlas(canvas:HTMLCanvasElement, day:boolean) {
  const c=canvas.getContext('2d');
  if(!c) return;
  let seed=105;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let tile=0;tile<16;tile++){
    c.save();
    c.translate(tile%4*256,Math.floor(tile/4)*256);
    c.beginPath();c.rect(0,0,256,256);c.clip();
    const rect=(color:string,x:number,y:number,w:number,h:number)=>{
      c.fillStyle=color;c.fillRect(x,y,w,h);
    };
    rect('#ffffff',0,0,256,256);
    if(tile<4){
      const h=[12.8,32,16,64][tile], w=[32,74,28,192][tile];
      rect('#695f62',0,0,256,256);
      for(let j=0;j<256/h;j++)for(let i=-1;i<256/w;i++){
        const x=i*w+(j%2)*w/2,y=j*h;
        const v=148+Math.floor(rand()*80);
        rect('rgb('+v+','+(v-7)+','+(v-5)+')',x,y,w-1,h-1);
        rect('#ffffff50',x,y,w,1.3);
        rect('#130f2088',x,y+h-2,w,2);
        if(tile===2)rect('#13132066',x,y,w,4);
      }
      for(let i=0;i<2000;i++)rect(i%2?'#ffffff23':'#17142626',rand()*256,rand()*256,rand()*5,1.4);
    } else if(tile<12) {
      const lit=!day && tile%2===0, arch=tile<10;
      rect(day?'#b0a090':'#514252',0,0,256,256);
      const outline=()=>{
        c.beginPath();c.moveTo(20,239);c.lineTo(20,105);
        if(arch){
          c.quadraticCurveTo(20,52,128,9);
          c.quadraticCurveTo(236,52,236,105);
        } else {c.lineTo(20,19);c.lineTo(236,19);}
        c.lineTo(236,239);c.closePath();
      };
      outline();
      c.strokeStyle=day?'#f7dab4':'#ac8967';c.lineWidth=21;c.stroke();
      c.strokeStyle='#271f30';c.lineWidth=12;c.stroke();
      c.save();outline();c.clip();
      const pane=c.createLinearGradient(0,0,40,246);
      pane.addColorStop(0,lit?'#a23c1f':day?'#5896bc':'#203459');
      pane.addColorStop(.68,lit?(tile===6?'#ff9650':'#ffce77'):day?'#bddeec':'#172038');
      pane.addColorStop(1,lit?'#a7532e':day?'#415471':'#080d19');
      c.fillStyle=pane;c.fillRect(0,0,256,256);
      if(tile===8 || tile===9) {
        for(let i=-256;i<512;i+=44){
          c.beginPath();c.moveTo(i,0);c.lineTo(i+175,256);c.moveTo(i,0);c.lineTo(i-175,256);
          c.strokeStyle='#321e34aa';c.lineWidth=3;c.stroke();
        }
      }
      for(const x of [18,74,125,179,231])rect('#251e2b',x,arch?103:0,7,256);
      for(const y of [100,166,224])rect('#261d29',0,y,256,6);
      if(arch){
        for(const x of [75,181]){
          c.beginPath();c.arc(x,106,52,PI,2*PI);
          c.lineWidth=7;c.strokeStyle='#251e2b';c.stroke();
        }
        c.beginPath();c.arc(128,47,24,0,2*PI);c.stroke();
        rect('#251e2b',124,70,8,50);
      }
      c.restore();
      rect(day?'#ead5b6':'#be9c7a',5,241,246,7);
      rect('#1a1524',4,248,248,6);
    } else if(tile===13 || tile===14) {
      // Book spines and fruit crates read even when the interface labels are hidden.
      rect('#391f25',0,0,256,256);
      for(let shelf=0;shelf<3;shelf++) {
        const y=76+shelf*80;
        rect('#d29a5e',5,y,246,7);
        if(tile===13){
          for(let x=8;x<236;){
            const w=10+rand()*12,h=39+rand()*31;
            rect(['#aa493f','#306964','#b18a4d','#444375','#956049'][Math.floor(rand()*5)],x,y-h,w,h);
            rect('#ffd482',x+2,y-h+7,w-4,2);
            rect('#eeb26a',x+2,y-9,w-4,3);
            x+=w+2;
          }
        } else {
          for(let j=0;j<21;j++){
            c.fillStyle=['#e74b34','#dea02d','#96bd54'][shelf];
            c.beginPath();c.arc(22+j%7*34+rand()*4,y-8-Math.floor(j/7)*18,15,0,PI*2);c.fill();
          }
          rect('#93533a',6,y-19,244,19);
          rect('#fdc579',6,y-20,244,4);
        }
      }
    } else if(tile===12) {
      rect('#1d1421',0,0,256,256);
      for (let i=0;i<12;i++) rect(i%2?'#623530':'#502a29',i*21+3,4,19,250);
      for(const y of [31,128,218]){
        rect('#190f18',3,y,240,12);
        for(let x=14;x<245;x+=36)rect('#d5a159',x,y+3,6,6);
      }
      rect('#efbd61',212,132,17,13);
    }
    if (!day) {
      // A cool wash on stone and leadwork. Keep lived-in windows and doors warm.
      const pane = tile >= 4 && tile <= 11;
      const alpha = pane ? (tile % 2 ? .29 : .13) : tile >= 12 && tile < 15 ? .17 : .34;
      rect('rgba(10,14,34,' + alpha + ')', 0, 0, 256, 256);
    }
    c.restore();
  }
}

// Bake the same lancets, masonry and cornices into one repeating tower map.
// The skyline keeps its shared box geometry and instanced draw calls.
export function towerWindows(atlas: HTMLCanvasElement, slender: boolean) {
  const panel = document.createElement('canvas');
  panel.width = 512;
  panel.height = 1024;
  const c = panel.getContext('2d');
  if (c) {
    const cols = slender ? 4 : 5;
    const w = 512 / cols;
    const stamp = (tile:number,x:number,y:number,width:number,height:number) =>
      c.drawImage(atlas, tile%4*256+3, Math.floor(tile/4)*256+3, 250,250,x,y,width,height);
    for (let row=0; row<8; row++) {
      const y = row*128;
      for (let i=0; i<cols; i++) {
        const x=i*w;
        stamp(1,x,y,w+1,128);
        const lit = ((row*17+i*23+row*i*7)%13)<3;
        stamp((slender ? 8 : 4) + Number(!lit),x+12,y+7,w-24,108);
        c.fillStyle='#534758';
        c.fillRect(x,y,5,128);
        c.fillStyle='#171526';
        c.fillRect(x+5,y,4,128);
      }
      c.fillStyle='#726274';
      c.fillRect(0,y+115,512,row%4===3 ? 6 : 2);
      c.fillStyle='#171421';
      c.fillRect(0,y+121,512,7);
    }
  }
  const map = new THREE.CanvasTexture(panel);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=2;
  map.repeat.y=slender ? 2 : 1;
  return map;
}

export function createArchitecture() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  paintAtlas(canvas,false);
  const atlas=new THREE.CanvasTexture(canvas);
  atlas.colorSpace=THREE.SRGBColorSpace;
  atlas.anisotropy=2;
  const material=new THREE.MeshBasicMaterial({map:atlas,vertexColors:true});
  material.userData.__skipDaylightTint=true;
  const doors:{leaf:THREE.Mesh; world:THREE.Vector3; open:number}[]=[];
  function build(id:string,width:number,depth:number,height:number,side:Side='south',enter=true) {
    const parent=new THREE.Group();
    parent.name='Elevation '+id;
    parent.userData.noBatch=true;
    const turn=turns[side];
    parent.rotation.y=turn*PI/2;
    const w=turn%2?depth:width,d=turn%2?width:depth;
    let seed=427;
    for(const c of id)seed=Math.imul(seed^c.charCodeAt(0),16777619)>>>0;
    const style=seed%7;
    const chapel=/chapel|nave|cloister|crypt/.test(id);
    const books=id.includes('bookstore'), produce=id.startsWith('produce'), shop=books||produce;
    const mill=/sweatshop|crucible|foundry/.test(id);
    const tower=chapel || style===1 || style===5 || id==='casa_loma';
    const masonry=[0xafa1a0,0xa65d50,0x927c86,0x7d7797,0xa76f59,0x7a8591,0x806064][style];
    const stone=0xe6ceb4;
    const slate=[0x495374,0x39616a,0x6a4250,0x514f72][(seed>>>7)%4];
    const trim=style%2?0xcc9862:0xb5a6a6;
    const floors=Math.max(2,Math.min(5,Math.round(height/3.8)));
    const eave=Math.min(height*.82,floors*3.48), level=eave/floors;
    const pos:number[]=[], uv:number[]=[], col:number[]=[], idx:number[]=[];
    const rgb=new THREE.Color();
    function face(tile:number,tint:number,light:number,...corners:Point[]){
      const base=pos.length/3;
      rgb.setHex(tint).multiplyScalar(light);
      for(let i=0;i<corners.length;i++){
        pos.push(...corners[i]);col.push(rgb.r,rgb.g,rgb.b);
        const u=(i===1||i===2)?1:0, v=i>1?1:0;
        uv.push((tile%4+.012+u*.976)/4,1-(Math.floor(tile/4)+.988-v*.976)/4);
      }
      idx.push(base,base+1,base+2);
      if(corners.length===4)idx.push(base,base+2,base+3);
    }
    function box(x:number,y:number,z:number,a:number,h:number,b:number,color:number,tile=15){
      const l=x-a/2,r=x+a/2,f=z+b/2,k=z-b/2,t=y+h;
      face(tile,color,.61,[l,y,f],[r,y,f],[r,t,f],[l,t,f]);
      face(tile,color,.42,[r,y,k],[l,y,k],[l,t,k],[r,t,k]);
      face(tile,color,.35,[l,y,k],[l,y,f],[l,t,f],[l,t,k]);
      face(tile,color,.47,[r,y,f],[r,y,k],[r,t,k],[r,t,f]);
      face(tile,color,.8,[l,t,f],[r,t,f],[r,t,k],[l,t,k]);
    }
    function spire(x:number,z:number,r:number,base:number,h:number){
      for(let i=0;i<8;i++){
        const a=i*PI/4,b=a+PI/4;
        const pt=(angle:number,y:number):Point=>[x+sin(angle)*r,y,z+cos(angle)*r];
        face(1,masonry,.42+.14*cos(a),pt(a,0),pt(b,0),pt(b,base),pt(a,base));
        face(2,slate,.65+.32*cos(a),pt(a,base),pt(b,base),[x,base+h,z]);
      }
      box(x,base+h-.2,z,.085,.83,.085,trim);
      box(x,base+h+.16,z,.42,.072,.072,trim);
    }
    function finish(){
      const g=new THREE.BufferGeometry();
      g.setIndex(idx);
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
      g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      pos.length=col.length=uv.length=idx.length=0;
      const mesh=new THREE.Mesh(g,material);
      mesh.userData.noBatch=true;
      parent.add(mesh);
      return mesh;
    }
    const half=w*.5, front=d*.5;
    for(let s=0;s<4;s++){
      const span=s%2?d:w, offset=s%2?half:front;
      const bays=Math.max(3,2*Math.floor(span/5.6)+1),a=span/bays;
      const light=[.6,.47,.35,.43][s];
      const p=(x:number,y:number,z=0):Point=>s===0?[x,y,offset+z]:s===1?[offset+z,y,-x]:s===2?[-x,y,-offset-z]:[-offset-z,y,x];
      for(let j=0;j<bays;j++){
        const l=-span*.5+j*a,r=l+a;
        for(let i=0;i<floors;i++){
          const y=i*level,t=y+level;
          face(style%3===0?1:0,masonry,light,p(l,y),p(r,y),p(r,t),p(l,t));
          if(i===0 && s===0 && j===(bays-1)/2)continue;
          const inset=a*(mill?.09:chapel?.16:style===3?.12:.21);
          const lit=(seed+j*13+i*31+s*7)%11<3;
          const tile=(mill?10:chapel?8:style===4?10:4+2*(style%3))+Number(!lit);
          face(tile,0xffffff,lit?1:.86,p(l+inset,y+.45,.025),p(r-inset,y+.45,.025),p(r-inset,t-.22,.025),p(l+inset,t-.22,.025));
          if(s===0)box((l+r)/2,y+.36,front+.075,a-2*inset+.22,.11,.26,stone);
        }
        if(s===0 && j)box(l,0,front,.18,eave,.31,stone,1);
      }
    }
    box(0,0,0,w+.19,.34,d+.19,0x57495a,1);
    for(let i=1;i<=floors;i++)box(0,i*level-.15,0,w+.22,.14,d+.22,trim,3);
    box(0,eave,0,w+.48,.24,d+.48,stone,3);
    // Broken mansard or pitched roof with projecting ridge.
    const top=mill?eave+1.1:height+(chapel?1.5:0), ridge=mill?half*.9:style%2?.02:half*.56;
    const k=front+.23, y=eave+.24;
    for(let s of [-1,1]){
      const x=s*(half+.23),r=s*ridge;
      face(2,slate,s>0?.96:.61,[x,y,s*k],[x,y,-s*k],[r,top,-s*front],[r,top,s*front]);
      face(2,slate,s>0?.81:.47,[-x,y,s*k],[x,y,s*k],[r,top,s*front],[-r,top,s*front]);
    }
    box(0,top-.03,0,2*ridge+.09,.12,d+.12,slate,2);
    for(const s of [-1,1]){
      const x=s*(half-.44);
      box(x,.31,0,.4,eave-.15,d+.2,stone,1);
      if(!shop && !mill && tower && (s===1 || chapel))spire(x,front-.68,.94,eave+1.4,3.8);
      else {
        const h=top+.32+s*.27;
        box(x,eave,-.19*d,.72,h-eave,.94,masonry,0);
        box(x,h,-.19*d,.92,.19,1.11,trim);
      }
    }
    if(!shop && !chapel && !mill && style===3) {
      // Stepped Dutch gable with a recessed attic lancet.
      const rise = Math.max(.45, top-eave);
      for(let j=0;j<5;j++) {
        const span = w*(.88-.16*j);
        box(0,eave+j*rise/5,front+.05,span,rise/5+.08,.28,masonry,0);
        box(0,eave+(j+1)*rise/5,front+.05,span+.16,.12,.38,stone,1);
      }
      const q=Math.min(.52,rise*.23);
      face(5,0xffffff,.75,[-q,eave+.15,front+.21],[q,eave+.15,front+.21],
        [q,eave+.15+2*q,front+.21],[-q,eave+.15+2*q,front+.21]);
    } else if(!shop && !tower && style===2) {
      for(let i=0;i<9;i++)box((i-4)*w/9,eave+.19,front,w/16,.52,.45,stone,1);
    }
    if(shop){
      const canvas=produce?0x286453:0x91223a;
      const end=front+.98;
      for(const s of [-1,1]){
        const mid=s*(half+1.23)/2, radius=(half-1.6)/2;
        face(books?13:14,0xffffff,1,[mid-radius,.52,front+.18],[mid+radius,.52,front+.18],
          [mid+radius,2.54,front+.18],[mid-radius,2.54,front+.18]);
        box(mid,.25,front+.23,2*radius+.15,.3,.76,0x825037,3);
        for(let i=0;i<7;i++){
          const l=mid-radius+2*radius*i/7,r=l+2*radius/7;
          const stripe=i%2?0xffdda2:canvas;
          face(15,stripe,.91,[l,2.72,end],[r,2.72,end],[r,3.28,front+.06],[l,3.28,front+.06]);
          face(15,stripe,.65,[l,2.51,end],[r,2.51,end],[r,2.72,end],[l,2.72,end]);
        }
      }
      box(0,3.69,front+.09,w*.91,.38,.32,canvas);
      box(0,4.04,front+.09,w*.94,.075,.36,0xf4be66);
    } else if (mill) {
      // Brick garment lofts with sawtooth parapets and a twin flue.
      for(let i=0;i<9;i++)box((i-4)*w/9,eave+.22,front,w/14,.55,.44,masonry,0);
      for(const s of [-1,1]){
        box(-half+1.8+s*.44,top-.4,0,.7,2.27,.83,masonry,0);
        box(-half+1.8+s*.44,top+1.8,0,.82,.22,.96,stone,1);
      }
    } else if (chapel || style===6) {
      // Rose window with radial leadwork and a projecting stone surround.
      const cy=eave-1.83,R=Math.min(1.48,w*.15);
      for(let i=0;i<24;i++){
        const a=i*PI/12,b=(i+.94)*PI/12;
        const arc=(r:number,t:number):Point=>[r*cos(t),cy+r*sin(t),front+.29];
        face(15,i%3===0?0xffab55:i%3===1?0x91cfef:0xaf4057,1,[0,cy,front+.29],arc(R,a),arc(R,b));
        face(1,stone,.95,arc(R,a),arc(R+.19,a),arc(R+.19,b),arc(R,b));
      }
    } else {
      const railW=Math.min(w*.54,5);
      box(0,level+.08,front+.35,railW,.18,.86,stone,3);
      box(0,level+1.04,front+.73,railW,.085,.09,trim);
      for(let i=0;i<15;i++) box(railW*(i/14-.5),level+.23,front+.73,.051,.83,.052,0x322c40);
    }
    // Entry, stone voussoirs and fanlight on the declared door side.
    for(let i=0;i<3;i++)box(0,.12*i,front+.54-.14*i,2.52-i*.18,.12,1.15-.28*i,stone,1);
    box(0,.34,front+.056,1.98,2.43,.14,0x120e1c);
    for(const s of [-1,1]){
      box(s*.98,.33,front+.16,.23,2.28,.38,stone,1);
      box(s*.98,2.51,front+.16,.35,.16,.51,trim);
      box(s*1.35,1.98,front+.22,.18,.46,.17,0xffcb70);
    }
    for(let i=0;i<14;i++){
      const a=i*PI/14,b=(i+.95)*PI/14;
      const p=(r:number,t:number):Point=>[r*cos(t),2.64+r*sin(t)*1.13,front+.24];
      face(1,stone,.84,p(.86,a),p(1.09,a),p(1.09,b),p(.86,b));
      face(15,0xffae53,.82,[0,2.64,front+.22],p(.84,a),p(.84,b));
    }
    if(!enter)face(12,0xffffff,1,[-.87,.36,front+.15],[.87,.36,front+.15],[.87,2.64,front+.15],[-.87,2.64,front+.15]);
    finish();
    if(enter){
      face(12,0xffffff,1,[0,0,0],[1.74,0,0],[1.74,2.28,0],[0,2.28,0]);
      const leaf=finish();
      leaf.name='Hinged oak door';
      leaf.position.set(-.87,.36,front+.16);
      leaf.userData.dynamic=true;
      doors.push({leaf,world:new THREE.Vector3(),open:0});
    }
    return parent;
  }
  return {build, towerMap:(slender:boolean)=>towerWindows(canvas,slender),daylight(day:boolean){paintAtlas(canvas,day);atlas.needsUpdate=true;},
    update(dt:number,x:number,z:number) {
      for(const door of doors){
        const {leaf,world}=door;
        world.set(0,0,leaf.position.z).applyMatrix4(leaf.parent!.matrixWorld);
        const near=(world.x-x)**2+(world.z-z)**2<12;
        if(!near && !door.open)continue;
        door.open=THREE.MathUtils.damp(door.open,near?1:0,7,dt);
        if(door.open<.001)door.open=0;
        leaf.rotation.y=-door.open*1.27;
      }
    }};
}
