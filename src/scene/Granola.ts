import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { STREETS, WORLD_BOUNDS } from '../data/worldMap';
import type { ColliderBox } from './ToronnoWorld';

const limit = 14;

// A single batch of foil-wrapped bars, independent of indexed save collectibles.
export class Granola {
  private bars: {x:number; z:number; angle:number}[] = [];
  private wait = 0;
  private time = 0;
  private readonly matrix = new THREE.Matrix4();
  readonly mesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;

  constructor(private colliders: readonly ColliderBox[]) {
    const parts: THREE.BufferGeometry[] = [];
    function piece(x:number,y:number,z:number,w:number,h:number,d:number,hex:number) {
      const g = new THREE.BoxGeometry(w,h,d).translate(x,y,z);
      const color = new THREE.Color(hex);
      const colors = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
      for(let i=0;i<colors.count;i++) colors.setXYZ(i,color.r,color.g,color.b);
      g.setAttribute('color',colors);
      parts.push(g);
    }
    piece(0,0,0,.96,.22,.46,0xab7139);
    piece(0,.01,0,.58,.24,.48,0x612333);
    piece(0,.14,0,.31,.02,.22,0xd3a864);
    for(const sign of [-1,1]) piece(sign*.53,0,0,.12,.06,.5,0xd3a864);
    this.mesh = new THREE.InstancedMesh(mergeGeometries(parts),new THREE.MeshBasicMaterial({vertexColors:true}),limit);
    this.mesh.name = 'Granola bars';
    this.mesh.raycast = () => {};
    this.mesh.count = 0;
  }

  update(dt:number,px:number,pz:number,walking:boolean) {
    this.time += dt;
    if ((this.wait -= dt) <= 0) {
      this.wait = 35 + Math.random()*35;
      for(let k=0;k<120 && this.bars.length<limit;k++) {
        const st = STREETS[Math.floor(Math.random()*STREETS.length)];
        const along = st.start + Math.random()*(st.end-st.start);
        const side = st.coord + (Math.random()-.5)*(st.width-2);
        const x = st.axis==='ew'?along:side, z = st.axis==='ew'?side:along;
        if(x<WORLD_BOUNDS.minX+4 || x>WORLD_BOUNDS.maxX-4 || z<WORLD_BOUNDS.minZ+4 ||
          z>WORLD_BOUNDS.lakeStartZ-5 || Math.hypot(x-px,z-pz)<65 ||
          this.bars.some(b=>Math.hypot(x-b.x,z-b.z)<48) ||
          this.colliders.some(c=>x>c.minX-1 && x<c.maxX+1 && z>c.minZ-1 && z<c.maxZ+1)) continue;
        this.bars.push({x,z,angle:Math.random()*Math.PI});
      }
      this.refresh();
    }
    // Rotate only nearby wrappers. Upload one batch and reuse its matrix.
    let dirty = false;
    for (let i=0; i<this.bars.length; i++) {
      const b = this.bars[i];
      if ((px-b.x)**2 + (pz-b.z)**2 > 85**2) continue;
      this.place(i);
      dirty = true;
    }
    if (dirty) this.mesh.instanceMatrix.needsUpdate = true;
    if (!walking) return false;
    for(let i=0;i<this.bars.length;i++) {
      const b=this.bars[i];
      if((px-b.x)**2+(pz-b.z)**2>1.45**2) continue;
      this.bars.splice(i,1);
      this.refresh();
      return true;
    }
    return false;
  }

  private place(i:number) {
    const {x,z,angle} = this.bars[i];
    const y = .84 + Math.sin(this.time * 2.4 + z) * .12;
    this.mesh.setMatrixAt(i,this.matrix.makeRotationY(this.time * 1.2 + angle).setPosition(x,y,z));
  }

  private refresh() {
    this.mesh.count = this.bars.length;
    for(let i=0;i<this.bars.length;i++) this.place(i);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.computeBoundingSphere();
  }

  dispose() {
    this.mesh.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
