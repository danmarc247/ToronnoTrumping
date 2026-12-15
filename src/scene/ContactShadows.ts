import * as THREE from 'three';

// Shared alpha falloff, one transparent draw per batch, no lights or shadow pass.
export class ContactShadows {
  readonly mesh: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private readonly matrix = new THREE.Matrix4();

  constructor(capacity:number, dynamic=false) {
    const data = new Uint8Array(64*64*4);
    for(let i=0;i<4096;i++){
      const x=(i%64-31.5)/32, y=(Math.floor(i/64)-31.5)/32;
      const weight=Math.max(0,1-x*x-y*y);
      data[4*i]=data[4*i+1]=data[4*i+2]=255;
      data[4*i+3]=Math.round(155*weight*weight);
    }
    const map=new THREE.DataTexture(data,64,64);
    map.magFilter=map.minFilter=THREE.LinearFilter;
    map.needsUpdate=true;
    const material=new THREE.MeshBasicMaterial({map,color:0x100919,transparent:true,depthWrite:false});
    this.mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry().rotateX(-Math.PI/2),material,capacity);
    this.mesh.name=dynamic?'Actor shadows':'Furniture shadows';
    this.mesh.count=0;
    this.mesh.raycast=()=>{};
    if(dynamic){
      this.mesh.frustumCulled=false;
      this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    }
  }

  add(x:number,z:number,width:number,depth:number,y=.05) {
    if(this.mesh.count>=this.mesh.instanceMatrix.count || width<=0 || depth<=0) return;
    this.mesh.setMatrixAt(this.mesh.count++,this.matrix.makeScale(width,1,depth).setPosition(x,y,z));
  }

  upload() {
    const attr=this.mesh.instanceMatrix;
    attr.clearUpdateRanges();
    attr.addUpdateRange(0,this.mesh.count*16);
    attr.needsUpdate=true;
  }

  dispose() {
    this.mesh.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.map?.dispose();
    this.mesh.material.dispose();
  }
}
