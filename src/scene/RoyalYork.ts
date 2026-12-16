import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Front Street faces +Z. Fit the original 12.5 × 5.8 lot, including the entrance
// canopy. The taller spine bridges two projecting wings around recessed courts.
export function royalYork(width: number, depth: number, height: number,
  walls: THREE.Material, stone: THREE.Material, copper: THREE.Material, light: THREE.Material) {
  const hotel = new THREE.Group();
  hotel.name = 'Château of the Night Watch';
  hotel.scale.set(width / 12.5, height / 22, depth / 5.8);
  const parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
  function block(mat: THREE.Material, x: number, base: number, z: number,
    w: number, h: number, d: number, hip = false) {
    const geo = new THREE.BoxGeometry(w,h,d);
    const {position,uv,normal} = geo.attributes;
    for (let i=0;i<position.count;i++) {
      if (hip && position.getY(i)>0) {
        position.setX(i,position.getX(i)*.67);
        position.setZ(i,position.getZ(i)*.09);
      }
      if (mat===walls) {
        // Four bays and sixteen floors on the shared window atlas.
        const span = normal.getX(i) ? d : w;
        uv.setXY(i,uv.getX(i)*Math.round(span/.78)/4,uv.getY(i)*Math.round(h/.78)/16);
      }
    }
    if (hip) geo.computeVertexNormals();
    geo.translate(x,base+h/2,z);
    if (!parts.has(mat)) parts.set(mat,[]);
    parts.get(mat)!.push(geo);
  }
  function tier(x:number, base:number, top:number, w:number, d:number) {
    block(walls,x,base,0,w,top-base,d);
    block(stone,x,top-.12,0,w+.18,.22,d+.18);
    for(const side of [-1,1]) {
      block(stone,x+side*(w/2-.07),base,0,.17,top-base-.12,d+.09);
    }
  }
  tier(0,0,3.8,12.25,4.78);
  tier(0,3.84,14.4,6.1,3.46);
  for(const side of [-1,1]){
    const x=side*4.33;
    tier(x,3.85,13.55,3.65,5.48);
    tier(x,13.61,14.95,3.24,4.86);
    block(copper,x,15.06,0,3.34,1.05,4.97,true);
    for(const end of [-1,1]){
      block(stone,x,15.08,end*2.15,.85,.67,.54);
      block(copper,x,15.75,end*2.15,1,.43,.72,true);
    }
  }
  tier(0,14.48,17.3,5.68,3.16);
  tier(0,17.35,19.65,4.76,2.95);
  block(copper,0,19.76,0,4.96,2.24,3.17,true);
  for(const side of [-1,1]){
    for(let i=-2;i<=2;i++){
      const x=i*.82;
      block(stone,x,19.8,side*1.29,.49,.69,.52);
      block(copper,x,20.49,side*1.29,.58,.38,.65,true);
      if ((i+side)%3!==0) block(light,x,19.94,side*1.56,.23,.39,.04);
    }
    for(let i=-7;i<=7;i++){
      block(stone,i*.78,.1,side*2.42,.09,3.51,.12);
    }
  }
  block(copper,0,1.94,2.61,3.36,.19,.56);
  block(light,0,1.83,2.65,3.16,.09,.38);
  for(const x of [-1.46,1.46]) block(stone,x,0,2.77,.16,1.94,.16);
  for(const [material,geometries] of parts) {
    const mesh = new THREE.Mesh(mergeGeometries(geometries)!,material);
    hotel.add(mesh);
    geometries.forEach(geo=>geo.dispose());
  }
  return hotel;
}
