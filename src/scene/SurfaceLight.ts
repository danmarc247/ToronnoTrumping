import * as THREE from 'three';

// Static bounce and contact shade in local room coordinates. The side walls
// share geometry. Compute once on entry, without additional light uniforms.
export function bakeSurfaceLight(
  geometry: THREE.BufferGeometry, surface: 'floor'|'back'|'side',
  width: number, depth: number, height: number, parlour: boolean, lamps: number[]
) {
  const pos = geometry.getAttribute('position');
  const colors = new THREE.BufferAttribute(new Float32Array(pos.count*3),3);
  for (let i=0;i<pos.count;i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    let shade: number, warmth: number;
    if (surface === 'floor') {
      const z = -y;
      const edge = Math.min(width/2-Math.abs(x),z+depth/2);
      shade = .81 - .39*Math.exp(-edge*.8);
      warmth = parlour ? .58*Math.exp(-((Math.abs(x)-5.65)**2+(z+1.3)**2)/6)
        + .86*Math.exp(-(x*x+(z+depth/2-1)**2)/8) : 0;
    } else {
      const horizontal = surface === 'back' ? x : pos.getZ(i)+.175;
      const edge = surface === 'back' ? width/2-Math.abs(x) : depth/2+horizontal;
      const h = y+height/2;
      shade = .78 - .37*Math.exp(-Math.max(0,Math.min(edge,h,height-h)));
      warmth = 0;
      for (const lamp of lamps) {
        warmth += 1.15*Math.exp(-((horizontal-lamp)**2/2.5+(h-(parlour?3.9:4.35))**2/4));
      }
    }
    colors.setXYZ(i,shade*.92+warmth,shade+.63*warmth,shade*1.1+.29*warmth);
  }
  geometry.setAttribute('color',colors);
  return geometry;
}

// Bake the ambient visibility of static furniture into the floor once. Use
// the same footprints as contact shadows, with a wider, softer penumbra.
export function bakeFurnitureOcclusion(floor:THREE.BufferGeometry, footprints:THREE.InstancedMesh) {
  const pos = floor.getAttribute('position');
  const color = floor.getAttribute('color');
  if (!color) return;
  const matrix = new THREE.Matrix4();
  const visibility = new Float32Array(pos.count).fill(1);
  for(let n=0;n<footprints.count;n++) {
    footprints.getMatrixAt(n,matrix);
    const m=matrix.elements;
    const rx=Math.abs(m[0])*.55+.6, rz=Math.abs(m[10])*.55+.6;
    for(let i=0;i<pos.count;i++) {
      const d=((pos.getX(i)-m[12])/rx)**2+((-pos.getY(i)-m[14])/rz)**2;
      if(d<1) visibility[i]=Math.min(visibility[i],1-.23*(1-d)**2);
    }
  }
  for(let i=0;i<pos.count;i++){
    const v=visibility[i];
    color.setXYZ(i,color.getX(i)*v,color.getY(i)*v,color.getZ(i)*v);
  }
  color.needsUpdate=true;
}
