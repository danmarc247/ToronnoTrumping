import * as T from 'three';
import type { InteriorShopStation } from './InteriorScene';
import { makeActor } from './GothicActor';

export function shopPrint(kind:'leaf'|'sign'|'enso'|'guitar') {
  const canvas=document.createElement('canvas');
  canvas.width=kind==='sign'||kind==='guitar'?768:384;
  canvas.height=384;
  const c=canvas.getContext('2d');
  if(!c) return new T.CanvasTexture(canvas);
  c.fillStyle=kind==='enso'?'#ebddac':'#103128';
  c.fillRect(0,0,canvas.width,384);
  c.strokeStyle='#e3ba65';
  for(const inset of [8,15]) c.strokeRect(inset,inset,canvas.width-2*inset,384-2*inset);
  if(kind==='guitar'){
    c.fillStyle='#40231c';c.fillRect(18,18,732,348);
    c.fillStyle='#ffcb74';
    c.save();c.translate(220,133);c.rotate(-.16);
    for(const [x,r] of [[0,84],[100,64]]){c.beginPath();c.arc(x,0,r,0,Math.PI*2);c.fill();}
    c.fillRect(118,-13,250,26);c.fillRect(350,-23,76,46);
    c.fillStyle='#42241b';c.beginPath();c.arc(80,0,29,0,Math.PI*2);c.fill();
    c.restore();c.fillStyle='#ffe0a2';c.textAlign='center';c.font='bold 59px Georgia';
    c.fillText("Phelan’s Guitar Kennel",384,308,680);
  } else if(kind==='enso'){
    c.translate(192,190);
    c.strokeStyle='#233225';
    for(let i=0;i<140;i++){
      const a=i/25;
      c.beginPath(); c.lineWidth=2+29*Math.sin(i/46);
      c.arc(0,0,119+6*Math.sin(a*3),a,a+.05); c.stroke();
    }
    c.fillStyle='#aa392d'; c.fillRect(293-192,111,24,24);
  } else {
    c.save();
    c.translate(canvas.width/2,kind==='sign'?182:264);
    if(kind==='sign') c.scale(.69,.69);
    c.fillStyle='#9ada81';
    for(let j=-3;j<=3;j++){
      c.save(); c.rotate(j*.55);
      const h=213-Math.abs(j)*38;
      c.beginPath();c.moveTo(0,0);
      for(const s of [-1,1]) {
        for(let i=1;i<=16;i++){
          const t=s<0?i/16:1-i/16;
          c.lineTo(s*(i%2?14:22)*Math.sin(t*Math.PI),-t*h);
        }
      }
      c.fill(); c.restore();
    }
    c.fillRect(-4,0,8,66); c.restore();
    if(kind==='sign'){
      c.fillStyle='#f6d990'; c.textAlign='center'; c.font='bold 65px Georgia';
      c.fillText("GreenParsley's",384,285);
      c.font='36px Georgia'; c.fillText('H E M P   E M P O R I U M',384,340);
    }
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}

export function furnishHempShop(group:T.Group, wood:T.Material, brass:T.Material, glow:T.Texture,
  textures:T.Texture[], stations:InteriorShopStation[], animated:T.Object3D[],frames:T.Group[],sprites:T.Material[]) {
  const leaf=shopPrint('leaf'), ink=shopPrint('enso');
  textures.push(leaf,ink);
  const label=new T.MeshBasicMaterial({map:leaf});
  const green=new T.MeshLambertMaterial({color:0x36654a});
  const glass=[0x347853,0x296768,0x935436,0xabb956].map(color=>new T.MeshPhongMaterial({color,shininess:65}));
  function put(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
    const obj=new T.Mesh(g,m);obj.position.set(x,y,z);group.add(obj);return obj;
  }
  function board(w:number,h:number,d:number,x:number,y:number,z:number,m=wood){
    return put(new T.BoxGeometry(w,h,d),m,x,y,z);
  }
  function station(id:string,x:number,z:number,title:string,sub:string){
    const node=new T.Group();
    node.position.set(x,0,z);
    node.userData={noBatch:true,interactType:'shop_station',shopId:'hemp_emporium',shopKind:'hemp',shopTab:id};
    const hit=new T.Mesh(new T.BoxGeometry(id==='browse'?5:1.55,2.6,1.3),new T.MeshBasicMaterial({visible:false}));
    hit.position.y=1.3;
    node.add(hit);group.add(node);
    stations.push({id:'hemp_'+id,x,y:3,z,label:title,sub,accent:'#91e596',shopKind:'hemp',shopId:'hemp_emporium',tab:id,group:node});
    return node;
  }
  const host=makeActor({id:'dillon',gender:'male',coat:0x287649,accent:0x96c55a});
  station('talk',-2,-2.1,'GreenParsley','Fake Zen Master Extraordinaire').add(host.mesh);
  station('browse',4,-1,'Hemp counter','Browse goods');
  board(5.5,1.1,1.4,4,.55,-1,green);
  board(5.7,.14,1.56,4,1.17,-1);
  put(new T.PlaneGeometry(.94,.94),label,4,.59,-.28);
  board(4.4,4.4,.18,0,4.75,-9.41,brass);
  const enso=new T.Group();
  enso.name='hemp-enso';
  enso.userData={interactType:'painting',index:0,noBatch:true};
  enso.position.set(0,4.75,-9.29);
  enso.add(new T.Mesh(new T.PlaneGeometry(4.2,4.2),new T.MeshBasicMaterial({map:ink})));
  frames.push(enso);
  group.add(enso);
  function pipe(x:number,y:number,z:number,i:number){
    const h=1.1+i%3*.19;
    const profile=[[.26,0],[.34,.08],[.31,.27],[.11,.45],[.085,.85],[.13,.91],[.12,.97],[.065,.97],[.065,.79]];
    put(new T.LatheGeometry(profile.map(([r,v])=>new T.Vector2(r,v*h)),12),glass[i%4],x,y,z);
    put(new T.CylinderGeometry(.065,.05,.46,8),brass,x+.24,y+.43,z).rotation.z=-.8;
    put(new T.CylinderGeometry(.12,.06,.17,9),green,x+.4,y+.64,z);
    put(new T.TorusGeometry(.24,.022,5,16),brass,x,y+.31*h,z).rotation.x=Math.PI/2;
  }
  for(const side of [-1,1]){
    const x=side*6.8;
    board(6,5,.25,x,2.5,-8.99,green);
    for(const edge of [-1,1]) board(.2,5.2,1.15,x+edge*3,2.6,-8.55);
    for(let row=0;row<4;row++){
      const y=.32+row*1.57;
      board(6,.13,1.15,x,y,-8.55);
      board(6,.045,.04,x,y,-7.95,brass);
      if(row===3) break;
      for(let j=0;j<6;j++){
        const xx=x+j-2.5;
        if(row===1) pipe(xx,y+.07,-8.46,j);
        else {
          const h=.52+((j+row)%3)*.14;
          put(new T.CylinderGeometry(.24,.26,h,10),glass[(j+row)%4],xx,y+.07+h/2,-8.4);
          put(new T.CylinderGeometry(.26,.26,.12,10),brass,xx,y+h+.13,-8.4);
          put(new T.PlaneGeometry(.29,.29),label,xx,y+.34,-8.12);
        }
      }
    }
    put(new T.PlaneGeometry(1.7,1.7),label,x,6.1,-9.32);
    for(const z of [-3,3]) put(new T.PlaneGeometry(2.4,2.4),label,side*11.44,4,z).rotation.y=-side*Math.PI/2;
  }
  for(const x of [-.52,.52]){
    put(new T.CylinderGeometry(.13,.1,.22,12),brass,4+x,1.35,-.47);
    put(new T.TorusGeometry(.065,.018,5,12),brass,4+x+.13,1.36,-.47);
  }
  for(let i=0;i<4;i++) pipe(2+i*1.23,1.24,-1,i);
  const smoke=new T.SpriteMaterial({map:glow,color:0xdaffe4,opacity:.22,transparent:true,depthWrite:false});
  sprites.push(smoke);
  for(let i=0;i<14;i++){
    const puff=new T.Sprite(smoke);
    puff.scale.set(9,3.8,1);
    puff.position.set(i*7%19-9,1+i%5,i%3*4-6);
    puff.userData.haze=i+1;
    animated.push(puff);group.add(puff);
  }
  return host;
}
