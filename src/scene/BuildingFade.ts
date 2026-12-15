import * as THREE from 'three';

export type BuildingPart = { inst: THREE.InstancedMesh; index: number };
const hidden = new THREE.Matrix4().makeScale(0,0,0);
const tint = new THREE.Color();

// Reuse a small number of translucent draws for the entire city. Preserve the
// source matrices exactly, including rotated roofs and offset chimneys.
export class BuildingFade {
  private parts: {source:BuildingPart; mesh:THREE.Mesh<THREE.BufferGeometry, THREE.Material>}[]=[];
  opacity=1;
  constructor(private parent:THREE.Group) {}

  begin(sources:BuildingPart[]) {
    for(const source of sources) {
      const {inst,index}=source;
      const material=inst.material as THREE.Material;
      const mesh=new THREE.Mesh(inst.geometry,material.clone());
      mesh.matrixAutoUpdate=false;
      inst.getMatrixAt(index,mesh.matrix);
      mesh.matrixWorldNeedsUpdate=true;
      mesh.renderOrder=2;
      mesh.name='Translucent architecture';
      this.parent.add(mesh);
      this.parts.push({source,mesh});
      inst.setMatrixAt(index,hidden);
      inst.instanceMatrix.needsUpdate=true;
    }
    this.refresh();
  }
  refresh() {
    for(const {mesh,source:{inst,index}} of this.parts) {
      const m=mesh.material as THREE.MeshLambertMaterial;
      m.copy(inst.material as THREE.MeshLambertMaterial);
      if(inst.instanceColor) {
        inst.getColorAt(index,tint);
        m.color.multiply(tint);
      }
      m.transparent=true;
      m.depthWrite=false;
      m.opacity=this.opacity;
      m.needsUpdate=true;
    }
  }
  step(dt:number,blocked:boolean) {
    this.opacity=THREE.MathUtils.damp(this.opacity,blocked?.21:1,14,dt);
    for(const {mesh} of this.parts) mesh.material.opacity=this.opacity;
    if(blocked || this.opacity<.985) return false;
    for(const {mesh,source:{inst,index}} of this.parts) {
      inst.setMatrixAt(index,mesh.matrix);
      inst.instanceMatrix.needsUpdate=true;
      mesh.removeFromParent();
      mesh.material.dispose();
    }
    this.parts.length=0;
    this.opacity=1;
    return true;
  }
}
