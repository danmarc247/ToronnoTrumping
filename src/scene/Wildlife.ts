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
}
