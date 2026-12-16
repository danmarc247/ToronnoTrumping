type Lot = { x:number; z:number; loaded:boolean };
type Job = { lot:Lot; distance:number; build:()=>void };

// One shared budget prevents shops or outlying buildings from being starved
// by the order of the source arrays. Recompute priorities after teleports.
export class DistrictStream {
  private jobs: Job[] = [];
  private nearby: Job[] = [];

  add(lot:Lot,build:()=>void) {
    if (!lot.loaded) this.jobs.push({lot,build,distance:0});
  }

  load(x:number,z:number,radius:number,budget:number) {
    const queue=this.nearby;
    queue.length=0;
    for(const job of this.jobs){
      const {lot}=job;
      if(lot.loaded) continue;
      job.distance=(lot.x-x)**2+(lot.z-z)**2;
      if(job.distance<=radius**2) queue.push(job);
    }
    if(queue.length>budget) queue.sort((a,b)=>a.distance-b.distance);
    for(let i=0;i<Math.min(budget,queue.length);i++){
      queue[i].build();
      queue[i].lot.loaded=true;
    }
    return queue.length>budget;
  }
}
