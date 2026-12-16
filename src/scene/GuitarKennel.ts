import * as T from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { resolveAssetUrl } from '../utils/assetUrl';
import { makeActor } from './GothicActor';
import type { InteriorShopStation } from './InteriorScene';

// Shared source meshes stay in the model cache. Each visit owns its skeletons and finishes.
const sources = new Map<string,Promise<GLTF>>();
function model(name:string) {
  if (!sources.has(name)) sources.set(name,new GLTFLoader().loadAsync(resolveAssetUrl('models/kennel-'+name+'.glb'))
    .catch(e=>{sources.delete(name); throw e;}));
  return sources.get(name)!;
}
export function furnishKennel(group:T.Group,wood:T.Material,brass:T.Material,stations:InteriorShopStation[]){
  const clerk=new T.Group();
  clerk.position.set(0,0,-3);
  clerk.userData={noBatch:true,interactType:'shop_station',shopKind:'kennel',shopTab:'talk',shopId:'guitar_kennel'};
  const actor=makeActor({id:'dillon',coat:0x874c28,accent:0xe6a557,gender:'male'});
  const hit=new T.Mesh(new T.BoxGeometry(1.45,2.4,1.3),new T.MeshBasicMaterial({visible:false}));
  hit.position.y=1.2;
  clerk.add(actor.mesh,hit);
  stations.push({id:'phelan',x:0,y:3,z:-3,label:'Phelan the Failing Felon',sub:'Guitar repairs & company',accent:'#efb679',shopKind:'kennel',shopId:'guitar_kennel',tab:'talk',group:clerk});
  const display=new T.Group();
  display.userData={noBatch:true,__isGlbModel:true};
  group.add(clerk,display);
  const runners:{group:T.Group,mixer:T.AnimationMixer}[]=[];
  const materials:T.Material[]=[];
  const bones=new Set<T.Skeleton>();
  let closed=false;
  function rail(x:number,y:number,z:number,w:number,h:number,d:number,mat=wood) {
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);
    m.position.set(x,y,z);group.add(m);
  }
  rail(0,5.95,-9.25,21,.32,.28);
  rail(0,6.11,-9.09,21,.045,.04,brass);
  for(const s of [-1,1]){
    rail(s*7,.16,-5.7,5.9,.3,1.45);
    rail(s*7,1.48,-6,5.9,.16,.18,brass);
    for(const n of [-1,1]) rail(s*7+n*2.8,.87,-6,.24,1.56,.24);
  }
  // Quilted dog beds, chewed tennis balls and a small stack of practice amps.
  const felt=new T.MeshLambertMaterial({color:0x89393a});
  const cone=new T.MeshLambertMaterial({color:0x29232c});
  const piping=new T.MeshLambertMaterial({color:0xd49752});
  function round(geo:T.BufferGeometry,x:number,y:number,z:number,mat:T.Material) {
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);group.add(m);return m;
  }
  for(const [i,z] of [-2.7,.1,3].entries()){
    const bed=round(new T.SphereGeometry(1,16,8),9.2,.15,z,i===1?piping:felt);
    bed.scale.set(1.34,.27,1.04);
    const rim=round(new T.TorusGeometry(.98,.21,8,24),9.2,.37,z,i===1?felt:piping);
    rim.rotation.x=Math.PI/2;rim.scale.x=1.28;
    const ball=round(new T.SphereGeometry(.18,12,8),7.8-.39*i,.18,z+.92,piping);
    round(new T.TorusGeometry(.175,.018,4,12),ball.position.x,.18,z+.92,cone).rotation.y=i;
    round(new T.CylinderGeometry(.41,.52,.19,16),4+i*1.35,.105,7,brass);
    round(new T.CircleGeometry(.35,16),4+i*1.35,.21,7,cone).rotation.x=-Math.PI/2;
  }
  for(const x of [-2.2,2.2]){
    rail(x,1.03,-8,2.2,2.06,1,cone);
    for(const s of [-1,1]){
      round(new T.TorusGeometry(.43,.05,6,20),x+s*.49,.88,-7.47,piping);
      round(new T.ConeGeometry(.42,.28,20),x+s*.49,.88,-7.45,cone).rotation.x=Math.PI/2;
    }
    rail(x,1.81,-7.46,2,.26,.08,brass);
    for(let i=0;i<6;i++)round(new T.SphereGeometry(.073,8,5),x-.8+i*.32,1.81,-7.38,piping);
  }
  // Spare strings and tools on the repair bench.
  for(let i=0;i<3;i++){
    round(new T.TorusGeometry(.27,.025,5,20),-9.65+i*.37,1.31+i*.014,.46,brass).rotation.x=Math.PI/2;
    rail(-8.26+i*.17,1.314,.49,.11,.08,.84,i===1?felt:brass);
  }
  void model('guitar').then(({scene})=>{
    if(closed)return;
    const box=new T.Box3().setFromObject(scene);
    const center=box.getCenter(new T.Vector3()), height=box.max.y-box.min.y;
    function guitar(x:number,y:number,z:number,h:number,i:number){
      const pivot=new T.Group(), g=scene.clone();
      g.position.copy(center).negate();
      g.traverse(o=>{
        if(!(o instanceof T.Mesh))return;
        const m=o.material.clone();
        m.color.multiply(new T.Color([0xffc488,0xffeee0,0xef9574,0xcac59c][i%4]));
        m.roughness=.65;m.metalness=.08;
        m.emissiveMap=m.map;m.emissive.copy(m.color);m.emissiveIntensity=.31;
        materials.push(m);o.material=m;
      });
      pivot.add(g);pivot.position.set(x,y,z);pivot.scale.setScalar(h/height);
      pivot.rotation.z=.08*Math.sin(i*2);
      display.add(pivot);
    }
    for(let i=0;i<9;i++)guitar((i-4)*2.22,4.76,-8.92,3.54,i);
    for(const s of [-1,1])for(let i=0;i<4;i++)guitar(s*7+i*1.35-2,1.72,-5.48,2.8,i);
  }).catch(console.warn);
  void model('dog').then(({scene,animations})=>{
    if(closed)return;
    const run=animations.find(a=>a.name.endsWith('Run'))!;
    const box=new T.Box3().setFromObject(scene);
    for(let i=0;i<3;i++){
      const dog=clone(scene), holder=new T.Group();
      dog.position.y=-box.min.y;
      dog.traverse(o=>{
        if(!(o instanceof T.Mesh))return;
        if(o instanceof T.SkinnedMesh)bones.add(o.skeleton);
        const m=o.material.clone();
        m.color.setHex([0xffad59,0x9098ba,0xfff8ea][i]);
        m.metalness=0;m.roughness=.85;
        m.emissiveMap=m.map;m.emissive.copy(m.color);m.emissiveIntensity=.24;
        materials.push(m);o.material=m;
      });
      holder.scale.setScalar([.87,.74,1.03][i]/(box.max.y-box.min.y));
      holder.add(dog);display.add(holder);
      const mixer=new T.AnimationMixer(dog);
      mixer.clipAction(run).play().setEffectiveTimeScale(1.1+i*.11);
      runners.push({group:holder,mixer});
    }
  }).catch(console.warn);
  return {
    actor,
    update(time:number,dt:number){
      runners.forEach(({group:g,mixer},i)=>{
        const a=time*(.73+i*.19)+i*2.1;
        const x=6*Math.sin(a)+1.15*Math.sin(3*a+i);
        const z=1.7+(2.6+i*.34)*Math.cos(2*a+i)+.5*Math.sin(3*a);
        const dx=6*Math.cos(a)+3.45*Math.cos(3*a+i);
        const dz=-(5.2+i*.68)*Math.sin(2*a+i)+1.5*Math.cos(3*a);
        g.position.set(x,0,z);g.rotation.y=Math.atan2(dx,dz);
        mixer.update(dt);
      });
    },
    dispose(){
      closed=true;
      for(const r of runners)r.mixer.stopAllAction();
      for(const b of bones)b.dispose();
      for(const m of materials)m.dispose();
      display.removeFromParent();
    }
  };
}
