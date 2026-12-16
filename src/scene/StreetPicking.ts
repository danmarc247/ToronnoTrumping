import type {Object3D} from 'three';
import type {ToronnoWorldHandle} from './ToronnoWorld';

interface Target {
  mesh: Object3D;
  x: number;
  z: number;
  proxy: boolean;
}

// Only fixed anchors belong here. Moving actors and trams are queried live.
export class StreetPicking {
  private cells = new Map<number, Target[]>();

  constructor(world:ToronnoWorldHandle) {
    const add = (mesh:Object3D, x:number, z:number, proxy=false) => {
      const key = Math.floor(x/32)*1024 + Math.floor(z/32);
      const bucket = this.cells.get(key) ?? [];
      bucket.push({mesh,x,z,proxy});
      this.cells.set(key,bucket);
    };
    for(const n of world.doorPortals) add(n.mesh,n.doorX,n.doorZ);
    for(const n of [...world.bookstoreNodes,...world.produceNodes]) add(n.mesh,n.spec.x,n.spec.z);
    for(const n of world.signpostNodes) add(n.mesh,n.x,n.z);
    for(const n of world.newsBoxes) add(n,n.position.x,n.position.z,true);
    for(const n of world.payphoneNodes) add(n.mesh,n.spot.x,n.spot.z,true);
    for(const n of world.marginaliaNodes) add(n.mesh,n.mesh.position.x,n.mesh.position.z,true);
    for(const n of world.selfBookNodes) add(n.mesh,n.mesh.position.x,n.mesh.position.z);
    for(const n of world.secretEntityNodes) add(n.mesh,n.spec.pos.x,n.spec.pos.z);
  }

  append(out:Object3D[], x:number, z:number, radius:number) {
    for(let i=Math.floor((x-radius)/32);i<=Math.floor((x+radius)/32);i++){
      for(let j=Math.floor((z-radius)/32);j<=Math.floor((z+radius)/32);j++){
        const cell = this.cells.get(i*1024+j);
        if (!cell) continue;
        for(const t of cell) {
          if ((t.proxy || t.mesh.visible) && (x-t.x)**2+(z-t.z)**2<=radius*radius) out.push(t.mesh);
        }
      }
    }
  }
}
