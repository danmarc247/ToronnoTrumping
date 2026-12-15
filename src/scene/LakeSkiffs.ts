import * as THREE from 'three';

type Point = [number,number,number];

// One small clinker-built rowing boat, shared by every mooring.
export function createLakeSkiffs(piers: number[]) {
  const pos:number[]=[], colors:number[]=[];
  function panel(tint:number,a:Point,b:Point,c:Point,d:Point) {
    const color=new THREE.Color(tint);
    for(const v of [a,b,c,a,c,d]) {
      pos.push(...v);
      colors.push(color.r,color.g,color.b);
    }
  }
  const stations=[[-1.95,.36],[-1.2,.71],[.38,.79],[1.35,.55],[2.12,0]];
  for(let i=1;i<stations.length;i++) {
    const [x,w]=stations[i-1], [y,r]=stations[i];
    panel(0x513432,[x,.04,w*.7],[x,.04,-w*.7],[y,.04,-r*.7],[y,.04,r*.7]);
    for(const s of [-1,1]) {
      const a=s*w,b=s*r;
      panel(s>0?0x975340:0x693936,[x,-.21,a*.61],[y,-.21,b*.61],[y,.32,b],[x,.32,a]);
      panel(0xd49b62,[x,.32,a],[y,.32,b],[y,.32,b*.87],[x,.32,a*.87]);
    }
  }
  panel(0x814537,[-1.95,-.21,-.22],[-1.95,-.21,.22],[-1.95,.32,.36],[-1.95,.32,-.36]);
  for(const x of [-1.12,-.15,.84]) {
    const w=x>0?.56:.65;
    panel(0xc28b5b,[x,.25,-w],[x,.25,w],[x+.25,.25,w],[x+.25,.25,-w]);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const mesh=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({
    side:THREE.DoubleSide,vertexColors:true
  }),piers.length-1);
  mesh.userData.noBatch=mesh.userData.dynamic=true;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy=new THREE.Object3D();
  for(let i=0;i<mesh.count;i++) mesh.setColorAt(i,new THREE.Color([0xffdfca,0xacc5eb,0xe3bbaf][i%3]));
  function update(time:number) {
    for(let i=0;i<mesh.count;i++) {
      const phase=i*2.39, swell=Math.sin(time*1.35+phase);
      dummy.scale.setScalar(.78+(i%4)*.08);
      dummy.position.set((piers[i]+piers[i+1])/2+10*Math.cos(phase),.12+.05*swell,146+3*Math.sin(phase));
      dummy.rotation.set(swell*.05,phase+.1*Math.sin(time*.36+i),.03*Math.cos(time+phase),'YXZ');
      dummy.updateMatrix();
      mesh.setMatrixAt(i,dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  }
  update(0);
  mesh.computeBoundingSphere();
  mesh.boundingSphere!.radius+=3;
  return {mesh,update};
}
