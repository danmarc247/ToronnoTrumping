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
      const h=[12.8,32,16,32][tile], w=[32,64,16,128][tile];
      rect('#695f62',0,0,256,256);
      for(let j=0;j<256/h;j++)for(let i=-1;i<256/w;i++){
        const x=i*w+(j%2)*w/2,y=j*h;
        const v=148+Math.floor(rand()*80);
        rect('rgb('+v+','+(v-7)+','+(v-5)+')',x,y,w-1,h-1);
        rect('#ffffff50',x,y,w,1.3);
        rect('#130f2088',x,y+h-2,w,2);
        if(tile===2) {
          rect('#13132066',x,y,w,4);
          rect('#dce5ff46',x+1,y+4,1,h-6);
          rect('#11152d35',x+w-3,y+4,2,h-5);
        } else {
          // Warm kiln flashes in the brick, cooler mineral bands in limestone.
          const fleck=sin(i*17+j*31);
          rect(fleck>0?'#e48b5326':'#45536e20',x,y,w-1,h-1);
          rect('#29243540',x,y,1,h);
          if(tile===1)rect('#fff4cb44',x+1,y+2,1.5,h-5);
        }
      }
      for(let i=0;i<2000;i++)rect(i%2?'#ffffff23':'#17142626',rand()*256,rand()*256,rand()*5,1.4);
      if(tile===3) {
        // The narrow cornices only need the bottom half. Fit a second roof
        // finish into the remaining space without a new texture or draw.
        for(let x=0;x<256;x+=16) {
          rect(['#93b7b7','#aac6bd','#a9b5b4','#8baead'][(x/16)%4],x,0,16,128);
          for(let i=0;i<24;i++) rect(i%3?'#1e453e10':'#ebf3cf1c',x+rand()*15,rand()*64,1,rand()*64);
          rect('#39505e',x,0,2,128);
          rect('#e6f4eb',x+2,0,1.3,128);
          const lap=x%32?42:81;
          rect('#39425088',x+3,lap,13,2);
          rect('#f1e2bd77',x+3,lap+2,13,1);
        }
      }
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
      // Recessed panes take their colour from the sky or the room behind.
      // A low transom and translucent side curtains distinguish the townhouses.
      for(let j=0;j<4;j++) {
        const x=21+53*j;
        rect((tile+j)%3===0?'#fff5b92b':'#23152e25',x,104,53,119);
        rect('#21172e55',x,104,9,119);
        rect('#fff5d950',x+9,104,2,119);
      }
      if(tile===6 || tile===7) {
        for(const x of [26,186]) {
          rect('#731d353e',x,104,44,119);
          for(let i=0;i<4;i++) rect('#301b3059',x+11*i,104,5,119);
        }
        rect('#261d29',0,201,256,4);
      }
      if(!arch) {
        for(let y=30;y<220;y+=33) rect('#23172caa',16,y,224,3);
        for(let x=48;x<224;x+=53) rect('#23172caa',x,19,3,205);
      }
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
    // Soft shadows at the returns and lower courses, baked once per atlas.
    const shade=c.createLinearGradient(0,0,512,0);
    shade.addColorStop(0,'#0c112660');
    shade.addColorStop(.14,'#0c112600');
    shade.addColorStop(.72,'#0c112600');
    shade.addColorStop(1,'#0c11267a');
    c.fillStyle=shade;
    c.fillRect(0,0,512,1024);
  }
  const map = new THREE.CanvasTexture(panel);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=2;
  map.repeat.y=slender ? 2 : 1;
  return map;
}

// Bake detail once for the older instanced houses. Keep the existing lot and
// cutaway geometry, with one texture lookup per surface even on distant blocks.
type Elevation='victorian'|'limestone'|'industrial'|'garment'|'storefront';
function rowhouseMap(atlas:HTMLCanvasElement, roof:boolean, style:Elevation='victorian') {
  const panel=document.createElement('canvas');
  panel.width=512;
  panel.height=roof?256:512;
  const c=panel.getContext('2d');
  if(c) {
    const stamp=(tile:number,x:number,y:number,w:number,h:number)=>
      c.drawImage(atlas,tile%4*256+3,Math.floor(tile/4)*256+3,250,250,x,y,w,h);
    if(roof) {
      for(let i=0;i<2;i++) stamp(2,i*256,0,256,256);
      // Thin silver edges catch the moon. A cool shadow sits under each lap.
      for(let y=0;y<256;y+=16) {
        c.fillStyle='#10152e65'; c.fillRect(0,y,512,3);
        c.fillStyle='#c1e5ff55'; c.fillRect(0,y+14,512,1);
      }
    } else {
      const mill=style==='industrial', loft=style==='garment', hall=style==='limestone';
      const rows=loft||hall?4:3, cols=mill||loft?5:hall?4:3;
      const h=498/rows,w=512/cols;
      for(let row=0;row<rows;row++){
        const y=row*h;
        const shadow=c.createLinearGradient(0,y,0,y+h);
        shadow.addColorStop(0,'#150f2399');
        shadow.addColorStop(.24,'#18112d00');
        shadow.addColorStop(.83,'#18112d00');
        shadow.addColorStop(1,row===rows-1?'#12122688':'#12122620');
        for(let bay=0;bay<cols;bay++){
          const x=bay*w;
          stamp(hall?1:0,x,y,w+1,h+1);
          const shop=style==='storefront' && row===rows-1;
          const lit=(bay+row*2+cols)%4===1 || (shop && bay!==1);
          const pane=mill||shop?10:hall||row===1?8:loft?6:4;
          const inset=w*(shop?.105:loft?.15:.215);
          c.fillStyle=shadow;c.fillRect(x,y,w,h);
          c.fillStyle='#110d246b';
          c.fillRect(x+inset-4,y+.11*h-4,w-2*inset+9,h*.75+10);
          stamp(pane+Number(!lit),x+inset,y+.11*h,w-2*inset,h*.75);
          c.fillStyle='#251f32';
          c.fillRect(x+inset-4,y+h*.86,w-2*inset+8,7);
          c.fillStyle='#b9a49a';
          c.fillRect(x+inset-6,y+h*.85,w-2*inset+12,4);
          if(hall||shop) stamp(1,x,y,12,h);
        }
        c.fillStyle=style==='storefront' && row===rows-1?'#925248':'#95808a';
        c.fillRect(0,y,512,6);
        c.fillStyle='#261e2d';
        c.fillRect(0,y+6,512,5);
      }
      stamp(1,0,498,512,14);
      for(const x of [0,492]) stamp(1,x,0,20,512);
    }
  }
  const map=new THREE.CanvasTexture(panel);
  map.name=roof?'Moonlit slate':style==='victorian'?'Victorian lancets':'Gothic '+style;
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=2;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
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
    const ward=id.startsWith('ward_');
    const style=ward ? (id.startsWith('ward_bay_') ? 4 : id.startsWith('ward_attic_') ? 0 :
      id.startsWith('ward_hall_') ? 3 : 2) : seed%7;
    const chapel=/chapel|nave|cloister|crypt/.test(id);
    const books=id.includes('bookstore') && (id!=='dillon_bookstore'||enter), produce=id.startsWith('produce'), shop=books||produce;
    const mill=/sweatshop|crucible|foundry|ward_works_/.test(id);
    const tower=chapel || style===1 || style===5 || id==='casa_loma';
    const masonry=id==='guitar_kennel'?0x9f6943:id==='coalbucket_cave'?0x585761:id==='hemp_emporium'?0x599a72:ward ? [0xac604c,0x985948,0x915658,0x877b84,0x926b58][seed%5] : [0xafa1a0,0xa65d50,0x927c86,0x7d7797,0xa76f59,0x7a8591,0x806064][style];
    const stone=0xe6ceb4;
    const slate=id==='guitar_kennel'?0x653c32:id==='coalbucket_cave'?0x383947:id==='hemp_emporium'?0x326152:ward ? [0x475476,0x445470,0x554966][seed%3] : [0x495374,0x39616a,0x6a4250,0x514f72][(seed>>>7)%4];
    const copper=mill || (seed>>>10)%3===1;
    const trim=style%2?0xcc9862:0xb5a6a6;
    const floors=Math.max(2,Math.min(5,Math.round(height/3.8)));
    const eave=Math.min(height*.82,floors*3.48), level=eave/floors;
    const pos:number[]=[], uv:number[]=[], col:number[]=[], idx:number[]=[];
    const rgb=new THREE.Color();
    function face(tile:number,tint:number,light:number,...corners:Point[]){
      const base=pos.length/3;
      const seam=tile===2 && copper;
      const swatch=seam?3:tile;
      rgb.setHex(seam?0x556b75:tint).multiplyScalar(light);
      for(let i=0;i<corners.length;i++){
        const y=corners[i][1];
        const shade=tile<2 ? 1-.27*Math.exp(-Math.abs(y))-.19*Math.exp(-Math.abs(eave-y)*2) : 1;
        pos.push(...corners[i]);col.push(rgb.r*shade,rgb.g*shade,rgb.b*(.28+.72*shade));
        const u=corners.length===3 && i===2 ? .5 : Number(i===1 || i===2);
        const v=swatch===3 ? (seam ? .5 : 0)+(i>1 ? .476 : 0) : (i>1 ? .976 : 0);
        uv.push((swatch%4+.012+u*.976)/4,1-(Math.floor(swatch/4)+.988-v)/4);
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
    const residential=!shop && !chapel && !mill && w>=6 && d>=4;
    const roofProfile=residential && (style===0 || style===3 || style===4);
    const loggia= residential && style===0 && level>1.9;
    const oriel= residential && style===4 && level>1.9;
    function facade(tile:number,color:number,light:number,left:number,right:number,bottom:number,top:number,z:number) {
      face(tile,color,light,[left,bottom,z],[right,bottom,z],[right,top,z],[left,top,z]);
    }
    if(id==='citadel_lancets') {
      // Fit the six planes of the tapered needle. The ends stop below the pod.
      for(let side=0;side<6;side++){
        const angle=(side+.5)*PI/3;
        const pt=(x:number,y:number):Point=>{
          const radius=(4.2-(y-5)*2.5/46)*cos(PI/6)+.036;
          return [sin(angle)*radius+cos(angle)*x,y,cos(angle)*radius-sin(angle)*x];
        };
        for(let i=0;i<5;i++){
          const y=13+i*6.4, r=.85-i*.086;
          face(8+Number((i+side)%3!==0),0xffd4bd,.74,pt(-r,y),pt(r,y),pt(r,y+5.25),pt(-r,y+5.25));
          face(15,0xc0985e,.9,pt(-r-.12,y-.2),pt(r+.12,y-.2),pt(r+.12,y),pt(-r-.12,y));
        }
      }
      finish();
      return parent;
    }
    if(id==='queens_park_castle'){
      const sandstone=0xc18470, limestone=0xe5ccab, lead=0x465573, bronze=0xb88b57;
      // Sandstone wings and a recessed gate, with a matching north elevation.
      for(const sign of [-1,1]){
        const x=sign*4.05;
        for(let level=0;level<2;level++){
          const y=level*3.4;
          box(x,y,0,3.8,3.4,5.8,sandstone,0);
          box(x,y+3.16,0,3.92,.17,6,limestone,1);
          for(const dx of [-.78,.78]){
            const u=x+dx;
            facade(4+Number(dx*sign>0),0xffecdf,.89,u-.52,u+.52,y+.55,y+2.94,2.94);
            face(8+level,0xffe6ce,.76,[u+.52,y+.55,-2.94],[u-.52,y+.55,-2.94],
              [u-.52,y+2.94,-2.94],[u+.52,y+2.94,-2.94]);
          }
        }
        for(const z of [-2.84,2.84]) for(let i=-1;i<=1;i++)
          box(x+i*1.35,6.8,z,.8,.67,.5,limestone,1);
        // Octagonal towers have staggered lights and projecting string courses.
        const tx=sign*6.26;
        for(let i=0;i<8;i++){
          const yaw=i*PI/4;
          const point=(a:number,r:number,y:number):Point=>[tx+sin(yaw+a)*r,y,.52+cos(yaw+a)*r];
          function band(tile:number,tint:number,r:number,y:number,top:number,r2=r){
            face(tile,tint,.64+.19*cos(yaw),point(-PI/8,r,y),point(PI/8,r,y),
              point(PI/8,r2,top),point(-PI/8,r2,top));
          }
          for(let j=0;j<3;j++){
            const y=j*3.38;
            band(1,sandstone,2,y,y+3.38);
            band(1,limestone,2.08,y+3.1,y+3.33);
            const port=(a:number,h:number)=>point(a,1.93,h);
            face(8+Number((i+j)%3!==0),0xffe1b5,.86,port(-.22,y+.56),port(.22,y+.56),
              port(.22,y+2.87),port(-.22,y+2.87));
          }
          band(1,limestone,2,10.14,10.58,2.23);
          band(2,lead,2.3,10.58,11.38,1.65);
          band(2,lead,1.65,11.38,15.2,.06);
        }
        box(tx,15.1,.52,.09,1,.09,bronze);
      }
      for(let i=0;i<4;i++) box(0,3.18*i,0,4.55,3.18,6.9,sandstone,1);
      for(const dir of [-1,1]) {
        box(dir*1.83,0,3.67,.67,12.77,1.1,limestone,1);
        box(dir*1.83,12.77,3.67,.82,.59,1.22,bronze);
        for(let j=0;j<2;j++) {
          const y=5.1+j*3.48;
          facade(8+j,0xffebce,.94,dir*.68-.53,dir*.68+.53,y,y+3,3.5);
        }
      }
      facade(12,0xffd4af,.86,-1.34,1.34,.12,3.25,3.5);
      for(let i=0;i<16;i++){
        const p=(n:number,r:number):Point=>[cos(n*PI/16)*r,3.24+sin(n*PI/16)*r,3.62];
        face(1,limestone,.84,p(i,1.18),p(i,1.53),p(i+1,1.53),p(i+1,1.18));
        face(15,i%2?0xa94435:0xe9a455,.75,[0,3.24,3.62],p(i,1.16),p(i+.93,1.16));
      }
      box(0,12.72,0,4.92,.41,7.36,limestone,1);
      for(let i=0;i<4;i++){
        const corners:Point[]=[[-2.5,13.13,3.74],[2.5,13.13,3.74],[2.5,13.13,-3.74],[-2.5,13.13,-3.74]];
        face(2,lead,[.88,.57,.53,.73][i],corners[i],corners[(i+1)%4],[0,17.4,0]);
      }
      box(0,17.14,0,.1,1.33,.1,bronze);
      finish();
      return parent;
    }
    function recessedBay(left:number,right:number,bottom:number,top:number) {
      const z=front-.31, back=front-.82, x=(left+right)/2;
      if(oriel) {
        const radius=(right-left)*.29, outer=radius*.69;
        const low=bottom+.42, high=top-.34, inset=front-.54;
        facade(1,masonry,.56,left,right,bottom,top,back);
        facade(10,0xffffff,.91,x-outer,x+outer,low,high,front-.05);
        face(11,0xffffff,.76,[x-radius,low,inset],[x-outer,low,front-.05],[x-outer,high,front-.05],[x-radius,high,inset]);
        face(11,0xffffff,.70,[x+outer,low,front-.05],[x+radius,low,inset],[x+radius,high,inset],[x+outer,high,front-.05]);
        for(const sign of [-1,1]) {
          box(x+sign*outer,low,front-.102,.072,high-low,.095,stone);
          box(x+sign*radius,low,inset,.062,high-low,.07,stone);
        }
        box(x,low-.14,front-.29,2*radius+.14,.14,.56,stone,3);
        box(x,high-.03,front-.28,2*radius+.17,.13,.54,trim,3);
        return;
      }
      const width=(right-left)*.86, radius=width*.5, spring=top-level*.43;
      const base=bottom+.39, peak=top-.16;
      facade(15,0x231e30,.61,left,right,bottom,top,back);
      facade(8,0xffffff,.91,x-radius*.79,x+radius*.79,base,spring+.22,back+.015);
      facade(1,masonry,.58,left,right,bottom,base,z);
      facade(1,masonry,.58,left,x-radius,base,top,z);
      facade(1,masonry,.58,x+radius,right,base,top,z);
      const curve=(u:number):Point=>[x+radius*u,spring+(peak-spring)*(1-Math.abs(u)**1.68),z];
      for(let j=0;j<12;j++) {
        const a=curve(j/6-1), b=curve((j+1)/6-1);
        face(1,masonry,.58,a,b,[b[0],top,z],[a[0],top,z]);
        face(3,stone,.95,a,b,[b[0],b[1]+.105,z+.06],[a[0],a[1]+.105,z+.06]);
      }
      for(const sign of [-1,1]) {
        box(x+sign*radius,base,z-.12,.105,spring-base,.24,stone,1);
        box(x+sign*radius,base-.07,z-.13,.19,.075,.29,trim,3);
      }
      box(x,base+.24,z+.045,width,.06,.065,trim);
      for(let j=0;j<5;j++)box(x+width*(j/4-.5),base,z+.045,.032,.24,.051,stone);
    }
    for(let s=0;s<4;s++){
      const span=s%2?d:w, offset=s%2?half:front;
      const bays=Math.max(3,2*Math.floor(span/5.6)+1),a=span/bays;
      const light=[.6,.47,.35,.43][s];
      const p=(x:number,y:number,z=0):Point=>s===0?[x,y,offset+z]:s===1?[offset+z,y,-x]:s===2?[-x,y,-offset-z]:[-offset-z,y,x];
      for(let j=0;j<bays;j++){
        const l=-span*.5+j*a,r=l+a;
        for(let i=0;i<floors;i++){
          const y=i*level,t=y+level;
          if(s===0 && i===1 && (loggia || oriel) && Math.abs(j-(bays-1)/2)<=(loggia?1:0)) {
            recessedBay(l,r,y,t);
            continue;
          }
          // Give the lower storey a dressed stone base on selected blocks.
          // A slight difference between bays suggests separate brick lots.
          const rusticated=i===0 && !mill && (seed>>>5)%3===0;
          const bayShade=.96+.04*cos(j*17+s*29+seed%71);
          face(rusticated||style%3===0?1:0,rusticated?0xb7a69b:masonry,light*bayShade,p(l,y),p(r,y),p(r,t),p(l,t));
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
    const k=roofProfile?front-.31:front+.23, y=eave+.24;
    const roofFront=roofProfile?k:front;
    for(let s of [-1,1]){
      const x=s*(half+.23),r=s*ridge;
      face(2,slate,s>0?.96:.61,[x,y,s*k],[x,y,-s*k],[r,top,-s*roofFront],[r,top,s*roofFront]);
      face(2,slate,s>0?.81:.47,[-x,y,s*k],[x,y,s*k],[r,top,s*roofFront],[-r,top,s*roofFront]);
    }
    box(0,top-.03,0,2*ridge+.09,.12,roofProfile?2*k+.08:d+.12,slate,2);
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
    if(roofProfile) {
      const rise=Math.max(.65,top-eave);
      const z=front-.14;
      if(style===3) {
        for(let j=0;j<6;j++) {
          const span=w*(.94-.142*j);
          box(0,eave+j*rise/6,z-.09,span,rise/6+.08,.31,masonry,0);
          box(0,eave+(j+1)*rise/6,z-.09,span+.11,.12,.43,stone,1);
        }
        const q=Math.min(.59,rise*.23);
        facade(5,0xffffff,.83,-q,q,eave+.3,eave+.3+q*2,z+.085);
      } else if(style===0) {
        // Bell-gable shoulders curl in before flaring at the cap.
        const offsets=[.9,.83,.62,.47,.41,.38,.32,.23,.08];
        for(let j=0;j<offsets.length-1;j++) {
          const low=eave+j*rise/8, high=eave+(j+1)*rise/8;
          const a=offsets[j]*half,b=offsets[j+1]*half;
          face(0,masonry,.63,[-a,low,z],[a,low,z],[b,high,z],[-b,high,z]);
          for(const sign of [-1,1]) {
            const x1=sign*a,x2=sign*b;
            const insideLow:Point=[x1,low,z+.05], outsideLow:Point=[x1+sign*.09,low,z+.05];
            const insideHigh:Point=[x2,high,z+.05], outsideHigh:Point=[x2+sign*.09,high,z+.05];
            if(sign===1) face(3,stone,.95,insideLow,outsideLow,outsideHigh,insideHigh);
            else face(3,stone,.95,outsideLow,insideLow,insideHigh,outsideHigh);
          }
        }
        box(0,top,z-.09,.41,.14,.38,stone,3);
        const q=Math.min(.49,rise*.21);
        facade(8,0xffffff,.92,-q,q,eave+.27,eave+.27+q*2,z+.012);
      } else {
        for(const x of [-w*.29,0,w*.29]) {
          const r=Math.min(w*.09,.86), base=eave+.25, peak=base+Math.max(.66,Math.min(rise*.77,1.9));
          facade(1,masonry,.62,x-r,x+r,base,peak-.41,z);
          face(3,stone,.94,[x-r-.06,peak-.41,z],[x+r+.06,peak-.41,z],[x,peak,z]);
          facade(9,0xffffff,.89,x-r*.7,x+r*.7,base+.08,peak-.43,z+.027);
          face(2,slate,1,[x,peak,z],[x+r+.08,peak-.42,z],[x+r+.08,peak-.42,z-.68],[x,peak,z-.68]);
          face(2,slate,.75,[x-r-.08,peak-.42,z],[x,peak,z],[x,peak,z-.68],[x-r-.08,peak-.42,z-.68]);
          box(x,base-.069,z-.06,2*r+.12,.075,.24,stone,3);
        }
      }
    } else if(id.startsWith('ward_terrace_')) {
      // A bracketed limestone cornice and a stepped brick parapet.
      for(let j=0;j<3;j++){
        const span=w*(.94-j*.23);
        box(0,eave+.24+j*.27,front-.04,span,.25,.32,masonry,0);
        box(0,eave+.46+j*.27,front-.04,span+.11,.05,.41,stone,3);
      }
      for(let j=-5;j<=5;j++)box(j*w*.087,eave-.29,front+.16,.14,.29,.21,trim,3);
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
    } else if (id === 'thelema') {
      // Ruby oculus with two interlocking gilded triangles echoing the entry seal.
      const cy = eave - level / 2;
      const point = (r:number, a:number, depth:number):Point =>
        [r*cos(a), cy+r*sin(a), front+depth];
      for (let i=0; i<36; i++) {
        const a=i*PI/18, b=(i+1)*PI/18;
        face(15, i%2 ? 0x8c1f46 : 0x5d163a, 1, point(0,a,.34), point(1.24,a,.34), point(1.24,b,.34));
        face(1, stone, .83, point(1.24,a,.35),point(1.46,a,.35),point(1.46,b,.35),point(1.24,b,.35));
        face(15,0xffcb74,1,point(1.16,a,.36),point(1.22,a,.36),point(1.22,b,.36),point(1.16,b,.36));
      }
      for (let i=0; i<6; i++) {
        const a=PI/2+i*PI/3, b=a+2*PI/3;
        face(15,0xffda86,1,point(.89,a,.38),point(1.06,a,.38),point(1.06,b,.38),point(.89,b,.38));
      }
      for (const sign of [-1,1]) {
        const x = sign*w*.183;
        box(x,eave-.52,front+.32,1,.08,.14,0xe5b566);
        facade(15,0x821538,.88,x-.38,x+.38,level+.7,eave-.45,front+.33);
        face(15,0xe5b566,1,[x-.38,level+.7,front+.33],[x,level+.26,front+.33],[x+.38,level+.7,front+.33]);
        facade(15,0xe5b566,.9,x-.035,x+.035,level+.7,eave-.45,front+.35);
      }
    } else if (chapel || style===6) {
      // Rose window with radial leadwork and a projecting stone surround.
      const cy=eave-1.83,R=Math.min(1.48,w*.15);
      for(let i=0;i<24;i++){
        const a=i*PI/12,b=(i+.94)*PI/12;
        const arc=(r:number,t:number):Point=>[r*cos(t),cy+r*sin(t),front+.29];
        const pane=i%2===0?0x7d2846:0x426486;
        face(15,0xd19a62,.72,[0,cy,front+.29],arc(R*.29,a),arc(R*.29,b));
        face(15,0x21182b,1,arc(R*.29,a),arc(R*.32,a),arc(R*.32,b),arc(R*.29,b));
        face(15,pane,.85,arc(R*.32,a),arc(R,a),arc(R,b),arc(R*.32,b));
        face(1,stone,.95,arc(R,a),arc(R+.19,a),arc(R+.19,b),arc(R,b));
      }
    } else if(!loggia && !oriel) {
      const railW=Math.min(w*.54,5);
      box(0,level+.08,front+.35,railW,.18,.86,stone,3);
      box(0,level+1.04,front+.73,railW,.085,.09,trim);
      for(let i=0;i<15;i++) box(railW*(i/14-.5),level+.23,front+.73,.051,.83,.052,0x322c40);
    }
    // Entry, stone voussoirs and fanlight on the declared door side.
    for(let i=0;i<3;i++)box(0,.12*i,front+.38-.1*i,2.52-i*.18,.12,.8-.2*i,stone,1);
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
  const slate=rowhouseMap(canvas,true);
  return {build, citadelWindows:()=>build('citadel_lancets',0,0,0,'south',false), slate, rowhouses:(style?:Elevation)=>rowhouseMap(canvas,false,style), towerMap:(slender:boolean)=>towerWindows(canvas,slender),daylight(day:boolean){paintAtlas(canvas,day);atlas.needsUpdate=true;},
    update(dt:number,x:number,z:number) {
      for(const door of doors){
        const {leaf,world}=door;
        if(!leaf.parent!.visible){
          door.open=leaf.rotation.y=0;
          continue;
        }
        world.set(0,0,leaf.position.z).applyMatrix4(leaf.parent!.matrixWorld);
        const near=(world.x-x)**2+(world.z-z)**2<12;
        if(!near && !door.open)continue;
        door.open=THREE.MathUtils.damp(door.open,near?1:0,7,dt);
        if(door.open<.001)door.open=0;
        leaf.rotation.y=-door.open*1.27;
      }
    }};
}
