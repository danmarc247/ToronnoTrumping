import * as THREE from 'three';

// A chased brass foot, spindle, scalloped drip pan and fluted ivory taper.
// All rings share a single indexed mesh, suitable for the street prop pool.
export function makePricket() {
  const brass=0xb4823d, shadow=0x594034, gold=0xfacb77, wax=0xffe2a5;
  const rings=[
    [.16,0,shadow],[.16,.035,gold],[.12,.06,brass],[.085,.08,shadow],
    [.047,.16,brass],[.059,.19,gold],[.032,.22,shadow],[.032,.46,brass],
    [.07,.49,gold],[.044,.54,brass],[.15,.59,shadow],[.155,.62,gold],
    [.056,.61,brass],[.055,.66,wax],[.05,.96,wax],[.024,.945,0xffbb60],
    [.007,.947,shadow],[.005,1,shadow],[0,1,shadow]
  ];
  const pos:number[]=[], colors:number[]=[], idx:number[]=[];
  const sides=12;
  rings.forEach(([r,y,hex],j)=>{
    for(let i=0;i<sides;i++){
      const a=i*Math.PI*2/sides;
      const radius = r * (i%2 && j<13 ? .91 : 1);
      const dip = j===14 ? .016*Math.sin(3*a+.8) : 0;
      pos.push(Math.cos(a)*radius,y+dip,Math.sin(a)*radius);
      const col=new THREE.Color(hex).multiplyScalar(i%2 ? .82 : 1);
      colors.push(col.r,col.g,col.b);
      const u=j*sides+i, v=j*sides+(i+1)%sides;
      if(j)idx.push(u-sides,u,v,v,v-sides,u-sides);
    }
  });
  const g=new THREE.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  g.computeBoundingBox();
  return g;
}

export function waxFlame() {
  const g = new THREE.LatheGeometry([[0,0],[.041,.025],[.047,.063],[.033,.107],[0,.204]]
    .map(([r,y])=>new THREE.Vector2(r,y)),7);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+p.getY(i)**2*.67);
  return g;
}

export function flameStrength(t:number,phase:number) {
  return .93+.12*Math.sin(2.1*t+phase)+.055*Math.sin(4.7*t+phase*1.73);
}
