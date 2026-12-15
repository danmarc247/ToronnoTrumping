import * as THREE from 'three';
import type {AmbientCritter,AmbientCrow} from './Characters';
import type {QuietStretch} from './Pedestrians';
import {getQuestNamedMouseByRatIdx} from '../data/modestMouseQuest';

// Reuse unused, collision-checked pavement runs. Only the initial placement
// searches the map. A mouse can then follow its own clear segment cheaply.
export function distributeWildlife(quiet:QuietStretch[],animals:AmbientCritter[],birds:AmbientCrow[]) {
  const inland=quiet.filter(s=>s.z<87);
  const shore=quiet.filter(s=>s.z>=115);
  function take(pool:QuietStretch[],x:number,z:number) {
    if(!pool.length) return;
    let best=0, distance=Infinity;
    for(let i=0;i<pool.length;i++) {
      const d=(pool[i].x-x)**2+(pool[i].z-z)**2;
      if(d<distance) { best=i; distance=d; }
    }
    return pool.splice(best,1)[0];
  }
  function place(animal:AmbientCritter,s?:QuietStretch) {
    if(!s) return;
    animal.homeX=animal.targetX=s.x;
    animal.homeZ=animal.targetZ=s.z;
    animal.group.position.set(s.x,0,s.z);
    animal.group.updateMatrix();
    if(animal.kind==='rat') {
      animal.run=s;
      if(s.eastWest) animal.targetX=s.end;
      else animal.targetZ=s.end;
    }
  }
  // Match named mice by their original indices and keep each near its old home.
  const named=(c:AmbientCritter)=>c.kind==='rat' && getQuestNamedMouseByRatIdx(c.index);
  for(const c of animals) if(named(c)) place(c,take(inland,c.homeX,c.homeZ));
  const quays=[-214,22,241];
  for(const c of animals) {
    if(named(c)) continue;
    if(c.kind==='cat' && c.index<quays.length) {
      place(c,take(shore,quays[c.index],124));
      continue;
    }
    // A low-discrepancy sequence spreads both species independently.
    const n=c.index+(c.kind==='cat'?3:47);
    const x=640*((n*.61803398875)%1)-320;
    const z=340*((n*.41421356237)%1)-265;
    place(c,take(inland,c.index===4?-36:x,c.index===4?36:z));
  }
  let perch=0;
  for(const bird of birds) if(!bird.flying) {
    const i=perch++;
    const s=take(inland,-260+(i%4)*170,55-Math.floor(i/4)*136);
    if(!s) continue;
    bird.centerX=s.x;
    bird.centerZ=s.z;
    bird.group.position.set(s.x,bird.altitude,s.z);
    bird.group.updateMatrix();
  }
  return inland;
}

// Reserve only leftover pavement runs. Reuse visitors once the small pool
// fills, never moving a resident or a cat still in the camera frustum.
export class VisitingCats {
  private remaining=45;
  private visitors:AmbientCritter[]=[];
  constructor(private sites:QuietStretch[]){}
  tick(dt:number,animals:AmbientCritter[],parent:THREE.Group,camera:THREE.Camera,x:number,z:number){
    this.remaining-=dt;
    if(this.remaining>0) return;
    this.remaining=45+Math.random()*40;
    const frustum=new THREE.Frustum().setFromProjectionMatrix(
      new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const unseen=(a:number,b:number)=>!frustum.intersectsSphere(new THREE.Sphere(new THREE.Vector3(a,.5,b),2));
    const distance=(a:number,b:number)=>Math.hypot(a-x,b-z);
    if(animals.filter(c=>c.kind==='cat'&&distance(c.homeX,c.homeZ)<32).length>=3) return;
    const options=this.sites.filter(s=>distance(s.x,s.z)>16 && distance(s.x,s.z)<41 &&
      unseen(s.x,s.z) && animals.every(c=>Math.hypot(s.x-c.homeX,s.z-c.homeZ)>7));
    if(!options.length) return;
    const site=options[Math.floor(Math.random()*options.length)];
    let cat:AmbientCritter|undefined;
    if(this.visitors.length<4){
      const index=animals.filter(c=>c.kind==='cat').length;
      const model=animals.find(c=>c.kind==='cat'&&c.index===this.visitors.length);
      if(!model) return;
      const group=model.group.clone();
      group.userData.critterIdx=index;
      cat={...model,index,group,tail:group.getObjectByName('Tail') as THREE.Mesh,
        neck:group.getObjectByName('Neck') as THREE.Group,eyelids:group.getObjectByName('Eyes') as THREE.Group};
      animals.push(cat);
      parent.add(group);
      this.visitors.push(cat);
    }else{
      cat=this.visitors.find(c=>distance(c.homeX,c.homeZ)>48&&unseen(c.homeX,c.homeZ));
    }
    if(!cat) return;
    cat.homeX=cat.targetX=site.x;
    cat.homeZ=cat.targetZ=site.z;
    cat.group.position.set(site.x,0,site.z);
    cat.group.rotation.y=Math.random()*Math.PI*2;
    cat.group.updateMatrix();
    cat.group.visible=true;
  }
}
