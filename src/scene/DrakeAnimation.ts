import * as THREE from 'three';

type Deformable = {
  positions: THREE.BufferAttribute;
  normals: THREE.BufferAttribute;
  rest: Float32Array;
  restNormals: Float32Array;
  weights: Float32Array;
  active: Uint32Array;
};

function falloff(start:number,end:number,value:number):number {
  const x=Math.max(0,Math.min(1,(value-start)/(end-start)));
  return x*x*(3-2*x);
}

function copyAttribute(attribute:THREE.BufferAttribute|THREE.InterleavedBufferAttribute):Float32Array {
  const values=new Float32Array(attribute.count*3);
  for(let i=0;i<attribute.count;i++) {
    values[i*3]=attribute.getX(i);
    values[i*3+1]=attribute.getY(i);
    values[i*3+2]=attribute.getZ(i);
  }
  return values;
}

/** Articulates the original four SecretDrake primitives in their shared mesh-local space. */
export function createDrakeAnimation(visual:THREE.Object3D):(time:number)=>void {
  const parts:Deformable[]=[];
  visual.traverse(object=>{
    const mesh=object as THREE.Mesh;
    if(!mesh.isMesh || Array.isArray(mesh.material) || !mesh.material.name.startsWith('Drake_')) return;
    const source=mesh.geometry;
    const position=source.getAttribute('position'), normal=source.getAttribute('normal');
    if(!position || !normal) return;
    const rest=copyAttribute(position), restNormals=copyAttribute(normal);
    const weights=new Float32Array(rest.length), active:number[]=[];
    for(let i=0;i<rest.length;i+=3) {
      const x=Math.abs(rest[i]), y=rest[i+1], z=rest[i+2];
      // The leading edge leaves the shoulders at x=±.14, y=.17. The distal
      // fingers reach ±.775, while the feet are entirely below y=-.35.
      const wing=falloff(.135,.61,x)*falloff(.07,.17,y)*(1-falloff(.5,.57,z));
      const tail=falloff(.18,.93,-z);
      const neck=falloff(.53,.83,z)*falloff(-.3,.04,y);
      weights[i]=wing;
      weights[i+1]=tail;
      weights[i+2]=neck;
      if(wing || tail || neck) active.push(i);
    }
    if(!active.length) return;
    // The attachment shares geometry with the GLB cache. Only these two
    // attributes need private storage and floating point for smooth updates.
    const geometry=new THREE.BufferGeometry().copy(source);
    const positions=new THREE.BufferAttribute(rest.slice(),3).setUsage(THREE.DynamicDrawUsage);
    const normals=new THREE.BufferAttribute(restNormals.slice(),3).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position',positions);
    geometry.setAttribute('normal',normals);
    geometry.computeBoundingBox();
    geometry.boundingBox!.expandByScalar(.38);
    geometry.boundingSphere=geometry.boundingBox!.getBoundingSphere(new THREE.Sphere());
    mesh.geometry=geometry;
    parts.push({positions,normals,rest,restNormals,weights,active:Uint32Array.from(active)});
  });

  return time=>{
    const beat=Math.sin(time*3.1), rebound=Math.sin(time*3.1-.6);
    const shoulder=.09+.26*beat+.056*Math.sin(time*6.2+.65);
    const wrist=.10*rebound;
    const tailSwing=.19*Math.sin(time*2.15+.9)-.055*beat;
    const headNod=.04*Math.sin(time*1.72)-.044*beat;
    for(const {positions,normals,rest,restNormals,weights,active} of parts) {
      const p=positions.array, n=normals.array;
      for(let j=0;j<active.length;j++) {
        const i=active[j];
        const x=rest[i], y=rest[i+1], z=rest[i+2];
        const nx=restNormals[i], ny=restNormals[i+1], nz=restNormals[i+2];
        const wing=weights[i], tail=weights[i+1], neck=weights[i+2];
        if(wing) {
          const side=x<0?-1:1, pivot=side*.14;
          const angle=side*wing*(shoulder+wrist*wing);
          const s=Math.sin(angle), c=Math.cos(angle);
          p[i]=pivot+(x-pivot)*c-(y-.17)*s;
          p[i+1]=.17+(x-pivot)*s+(y-.17)*c;
          n[i]=nx*c-ny*s;
          n[i+1]=nx*s+ny*c;
        } else if(tail) {
          const angle=tailSwing*tail, s=Math.sin(angle), c=Math.cos(angle);
          p[i]=x*c+(z+.18)*s;
          p[i+2]=-.18-x*s+(z+.18)*c;
          n[i]=nx*c+nz*s;
          n[i+2]=-nx*s+nz*c;
        } else if(neck) {
          const angle=headNod*neck, s=Math.sin(angle), c=Math.cos(angle);
          p[i+1]=.02+(y-.02)*c-(z-.53)*s;
          p[i+2]=.53+(y-.02)*s+(z-.53)*c;
          n[i+1]=ny*c-nz*s;
          n[i+2]=ny*s+nz*c;
        }
      }
      positions.needsUpdate=true;
      normals.needsUpdate=true;
    }
  };
}
