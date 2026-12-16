import * as T from 'three';
import { exhibits, type Exhibit } from '../data/specialVisits';
import type { InteriorShopStation } from './InteriorScene';
import { resolveAssetUrl } from '../utils/assetUrl';

export function furnishCave(group:T.Group, wood:T.Material, metal:T.Material, textures:T.Texture[], stations:InteriorShopStation[]){
  const plastic=new T.MeshLambertMaterial({color:0x393848});
  const ivory=new T.MeshLambertMaterial({color:0xffe7c2});
  const green=new T.MeshPhongMaterial({color:0x284837,shininess:85});
  const light=new T.MeshBasicMaterial({color:0x7adfc8});
  const covers=[0x872f34,0xbc8e52,0x346655,0x524278,0x796350].map(color=>new T.MeshLambertMaterial({color}));
  function put(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
    const o=new T.Mesh(g,m);o.position.set(x,y,z);group.add(o);return o;
  }
  function box(w:number,h:number,d:number,x:number,y:number,z:number,m=wood){
    return put(new T.BoxGeometry(w,h,d),m,x,y,z);
  }
  function inspect(id:Exhibit,x:number,y:number,z:number,w:number,h:number,d:number,angle=0){
    const g=new T.Group();
    g.position.set(x,y,z);g.rotation.y=angle;
    g.userData={noBatch:true,interactType:'shop_station',shopKind:'cave',shopTab:id,shopId:'coalbucket_cave'};
    g.add(new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false})));
    group.add(g);
    stations.push({id:'cave_'+id,x,y:y+h*.5+.2,z,label:exhibits[id][0],sub:'Inspect',accent:'#ceb997',shopKind:'cave',shopId:'coalbucket_cave',tab:id,group:g});
  }
  for(const s of [-1,1]){
    const id=s<0?'hakuin':'bodhi';
    const map=new T.TextureLoader().load(resolveAssetUrl('textures/cave/'+id+'.jpg'));
    map.colorSpace=T.SRGBColorSpace;textures.push(map);
    const w=4.8*(s<0?600/972:360/800);
    box(w+.25,5.05,.17,s*5,5,-9.41,metal);
    put(new T.PlaneGeometry(w,4.8),new T.MeshBasicMaterial({map,color:0xdfd5c1}),s*5,5,-9.29);
    inspect(id,s*5,5,-9.28,w,4.8,.2);
  }
  // A broken neon circle crossed by a synthesizer trace. Bake the glow into
  // the sign and bounce patches to avoid extra live lights in the studio.
  const neon=document.createElement('canvas');
  neon.width=neon.height=512;
  const ink=neon.getContext('2d');
  if(ink){
    ink.lineCap='round';
    const tube=(color:string)=>{
      ink.shadowColor=color;
      for(const blur of [55,24,9,0]){
        ink.shadowBlur=blur;
        ink.strokeStyle=blur?color:'#fffaff';
        ink.lineWidth=blur?10:4;
        ink.stroke();
      }
    };
    ink.beginPath();ink.arc(256,256,156,.22,Math.PI*2-.38);tube('#ff267e');
    ink.beginPath();ink.moveTo(48,256);
    for(const [x,y] of [[144,256],[172,217],[208,323],[247,149],[282,345],[316,224],[350,256],[464,256]])ink.lineTo(x,y);
    tube('#09faff');
    const map=new T.CanvasTexture(neon);map.colorSpace=T.SRGBColorSpace;textures.push(map);
    put(new T.PlaneGeometry(5.9,5.9),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),0,5.62,-9.12);
    const patch=document.createElement('canvas');patch.width=patch.height=512;
    const pen=patch.getContext('2d')!;
    const wash=pen.createRadialGradient(256,256,0,256,256,256);
    wash.addColorStop(0,'white');wash.addColorStop(1,'transparent');
    pen.fillStyle=wash;pen.fillRect(0,0,512,512);
    const spill=new T.CanvasTexture(patch);spill.colorSpace=T.SRGBColorSpace;textures.push(spill);
    for(const s of [-1,1]){
      const color=s<0?0x24cdff:0xff338c;
      const strip=new T.MeshBasicMaterial({color});
      box(.08,.063,10,s*10.83,6.12,-.55,strip);
      box(5.3,.063,.08,s*8.15,8.06,-9.23,strip);
      box(2.56,.055,.05,s*1.52,1.22,-3.97,strip);
      const bounce=new T.MeshBasicMaterial({map:spill,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.32});
      put(new T.PlaneGeometry(9,3.8),bounce,s*7.7,7.99,-9.18);
      put(new T.PlaneGeometry(15,5),bounce,s*10.76,6.1,-.55).rotation.y=-s*Math.PI/2;
      put(new T.PlaneGeometry(6,4.5),bounce,s*2,.071,-3.92).rotation.x=-Math.PI/2;
    }
  }
  function desk(x:number,z:number,w:number){
    box(w,.16,2,x,1.22,z);
    for(const s of [-1,1])box(.25,1.2,1.8,x+s*(w/2-.24),.6,z);
  }
  desk(0,-5,7);
  for(const i of [-1,0,1]){
    const x=i*2.12;
    box(.16,.54,.2,x,1.55,-5.35,plastic);
    box(2,1.26,.15,x,2.4,-5.35,plastic);
    box(1.86,1.09,.03,x,2.4,-5.25,new T.MeshBasicMaterial({color:i===0?0x305165:0x23403e}));
    for(let j=0;j<6;j++)box(.48+(j*7+i+3)%5*.18,.032,.03,x-.11,2.78-j*.14,-5.21,light);
    box(1.5,.07,.45,x,1.34,-4.52,plastic);
  }
  inspect('desk',0,1.55,-5,7,3,2);
  desk(-7,-.6,5);
  for(const i of [0,1]){
    const y=1.38+i*.54,z=-.24-i*.84;
    box(4.8,.22,.85,-7,y,z,plastic);
    for(let j=0;j<28;j++){
      const x=-9+j*.147;
      box(.136,.07,.5,x,y+.14,z+.16,ivory);
      if(![2,6].includes(j%7))box(.074,.085,.29,x+.073,y+.2,z+.045,plastic);
      if(j%2===0)box(.1,.13,.1,x,y+.17,z-.26,j%3?metal:light);
    }
  }
  inspect('synth',-7,1.2,-.6,5,2.4,2);
  for(let n=0;n<3;n++){
    const x=-10.55,z=-5+n*4.5;
    for(const s of [-1,1])box(1,5.2,.15,x,2.6,z+s*2);
    for(let row=0;row<6;row++){
      const y=.18+.96*row;
      box(1,.13,4,x,y,z);
      if(row<5) for(let j=0;j<13;j++){
        if(j>=10 && (row+n)%3===1){
          if(j===10)for(let k=0;k<3;k++)box(.74,.162,.77,x,y+.16+k*.168,z+1.36,covers[(k+n)%5]);
          continue;
        }
        const h=.55+((j*7+row)%5)*.064;
        box(.74,h,.253,x,y+.07+h/2,z-1.72+j*.28,covers[(n+row*2+j*3)%5]);
        if((row+j)%3)box(.016,.039,.219,x+.374,y+h-.066,z-1.72+j*.28,metal);
      }
    }
  }
  inspect('books',-10.55,2.55,-.5,1.1,5.1,13);
  for(let i=0;i<11;i++){
    const x=-6+Math.sin(7*i)*1.6,z=4+Math.cos(i*4);
    put(new T.LatheGeometry([[.16,0],[.16,.52],[.08,.7],[.06,.99],[.04,.99],[.04,.92]].map(([r,v])=>new T.Vector2(r,v)),10),green,x,0,z);
    put(new T.CylinderGeometry(.165,.165,.25,10),ivory,x,.31,z);
    put(new T.CylinderGeometry(.067,.07,.14,10),metal,x,.82,z);
  }
  inspect('bottles',-6,.5,4,3.8,1,2.5);
  desk(5,2.6,4.4);
  for(let i=0;i<7;i++){
    const x=3.38+i*.54,z=2.6+.34*Math.sin(i*4);
    box(.49,.026,.81,x,1.33+i*.009,z,ivory).rotation.y=.36*Math.cos(i);
    box(.39,.01,.64,x,1.35+i*.009,z,covers[i%5]).rotation.y=.36*Math.cos(i);
    put(new T.TorusGeometry(.13,.018,4,12),metal,x,1.37+i*.009,z).rotation.x=Math.PI/2;
  }
  inspect('cards',5,.9,2.6,4.5,1.8,2);
  box(.16,2,.16,0,1,.6);
  box(1.2,.12,.74,0,.06,.6);
  box(3.2,1.23,.15,0,2,.6,metal);
  const c=document.createElement('canvas');c.width=512;c.height=192;
  const pen=c.getContext('2d');
  if(pen){
    pen.fillStyle='#241923';pen.fillRect(0,0,512,192);pen.fillStyle='#ffe2a6';pen.font='bold 46px Georgia';pen.textAlign='center';
    pen.fillText('OUT FOR BUSINESS!',256,85,490);pen.font='28px Georgia';pen.fillText('Always be winning!',256,135);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;textures.push(map);
    put(new T.PlaneGeometry(3.06,1.12),new T.MeshBasicMaterial({map}),0,2,.7);
  }
  inspect('sign',0,2,.6,3.2,1.4,.4);
  // Twin studio monitors, a drum machine and braided patch leads.
  for(const s of [-1,1]){
    box(1.15,2.85,1.2,s*4.25,1.425,-5.24,plastic);
    for(const [y,r] of [[.85,.44],[2,.29]]){
      put(new T.TorusGeometry(r,.052,6,20),metal,s*4.25,y,-4.62);
      put(new T.ConeGeometry(r,.31,20),plastic,s*4.25,y,-4.58).rotation.x=Math.PI/2;
    }
  }
  box(2.87,.29,1.89,7.44,1.43,-4.8,plastic);
  const ruby=new T.MeshBasicMaterial({color:0xe25641});
  const cursor=new T.MeshBasicMaterial({color:0xefcb72});
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
    box(.26,.06,.25,6.3+i*.325,1.61,-4.75+.32*j,(i+j)%3===0?ruby:i%4?ivory:light);
  }
  for(let i=0;i<8;i++){
    put(new T.CylinderGeometry(.091,.09,.16,8),metal,6.3+i*.325,1.64,-5.36);
    box(.19,.035,.086,6.3+i*.325,1.6,-5.06,cursor);
  }
  for(let i=0;i<3;i++){
    const path=new T.CatmullRomCurve3([
      new T.Vector3(6.39+i*.31,1.49,-5.73),new T.Vector3(6.45+i*.38,1.53,-6.27),
      new T.Vector3(5.98+i*.44,.17,-6.87),new T.Vector3(4.7+i*.42,.08,-6.48),
      new T.Vector3(4.32,.56+i*.25,-5.78)]);
    put(new T.TubeGeometry(path,24,.038,5,false),i===0?plastic:covers[i],0,0,0);
  }
  inspect('beats',7.9,1,-4.8,4.6,2.5,2.5);
  inspect('papers',-6.65,1,-6.3,5.75,2.2,3);
  inspect('seat',8.9,1,5.8,2.4,2.6,2.4);
  return (time:number)=>{
    cursor.color.setHSL(.095,.88,.53+.26*Math.sin(time*5));
    light.color.setHSL(.46,.61,.62+.08*Math.sin(time*2.7));
  };

}
