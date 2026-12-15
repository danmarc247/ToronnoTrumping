import * as THREE from 'three';

// The room's static batch absorbs the stonework, metalwork and fireback.
export function carvedHearth(parent:THREE.Group, stone:THREE.Material, brass:THREE.Material, iron:THREE.Material) {
  function block(mat:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  for(const sign of [-1,1]) {
    const x=sign*1.63;
    for(const y of [.29,2.1]) {
      block(stone,x,y,.54,.81,.26,.23);
      block(brass,x,y+.14,.54,.85,.042,.26);
    }
    for(const dx of [-.19,0,.19]) {
      const flute=new THREE.Mesh(new THREE.CylinderGeometry(.075,.089,1.52,10),stone);
      flute.position.set(x+dx,1.2,.56);
      parent.add(flute);
    }
    block(iron,sign*1.14,.63,.36,.19,1.04,.8);
    block(brass,sign*1.07,.42,.8,.072,.59,.08);
    const knob=new THREE.Mesh(new THREE.SphereGeometry(.088,10,6),brass);
    knob.position.set(sign*1.07,.74,.8);
    parent.add(knob);
  }
  const arch=new THREE.Mesh(new THREE.TorusGeometry(1.165,.143,8,36,Math.PI),stone);
  arch.position.set(0,1.1,.56);
  parent.add(arch);
  for(let i=0;i<13;i++) {
    const a=(i+.5)*Math.PI/13;
    const inset=block(brass,1.17*Math.cos(a),1.1+1.17*Math.sin(a),.691,.038,i===6?.37:.16,.04);
    inset.rotation.z=a-Math.PI/2;
  }
  block(stone,0,2.69,.55,4.36,.14,.22);
  for(let i=-9;i<=9;i++) block(stone,i*.22,2.56,.54,.12,.14,.16);
  for(let i=-5;i<=5;i++) block(iron,i*.18,.41,.68,.039,.41,.055);
  block(iron,0,.59,.68,2.14,.047,.07);
  block(new THREE.MeshBasicMaterial({color:0xd64714}),0,.28,.36,1.86,.08,.56);

  // Bend nine tapered, offset flames in one small vertex buffer. Bases remain fixed.
  const positions:number[]=[], colors:number[]=[], indices:number[]=[];
  const rings=[.107,.145,.093,.052,.002];
  const shades=[0xf76515,0xffef99,0xffc346,0xff721d,0xc7370e].map(c=>new THREE.Color(c));
  for(let f=0;f<9;f++) for(let r=0;r<5;r++) for(let k=0;k<6;k++){
    const a=k*Math.PI/3, index=positions.length/3, next=index+(k===5?-5:1);
    positions.push((f-4)*.196+rings[r]*Math.cos(a),r/4,.34+.09*(f%2)+rings[r]*Math.sin(a));
    colors.push(shades[r].r,shades[r].g,shades[r].b);
    if(r<4) indices.push(index,index+6,next,next,index+6,next+6);
  }
  const geo=new THREE.BufferGeometry();
  const pos=new THREE.Float32BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position',pos);
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  const flames=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true}));
  flames.name='Parlour embers';
  flames.position.y=.35;
  flames.userData.noBatch=true;
  parent.add(flames);
  return (time:number)=>{
    for(let f=0;f<9;f++){
      const phase=f*2.39+time*4.6;
      const height=.88-.08*Math.abs(f-4)+.19*Math.sin(phase)+.12*Math.sin(phase*1.73);
      for(let r=1;r<5;r++){
        const sway=.13*(r/4)**2*Math.sin(phase+r*.88);
        for(let k=0;k<6;k++){
          const i=f*30+r*6+k;
          pos.setXY(i,positions[i*3]+sway,height*r/4);
        }
      }
    }
    pos.needsUpdate=true;
  };
}
