import * as THREE from 'three';

type Species = {
  bark: [number, number, number];
  leaves?: [number, number, number];
  trunk: number;
  lean: number;
  reach: number;
  firstBranch: number;
};

const speciesBySlot: Record<string, Species> = {
  tree_1: {bark:[0x171217,0x443336,0x6a5654],trunk:.072,lean:.16,reach:.27,firstBranch:.32},
  tree_2: {bark:[0x241d25,0x463c43,0x55474a],leaves:[0x122729,0x234344,0x345754],trunk:.035,lean:.027,reach:.24,firstBranch:.28},
  tree_3: {bark:[0x2a2223,0x543d34,0x705349],leaves:[0x20382e,0x36563a,0x52603c],trunk:.084,lean:.072,reach:.33,firstBranch:.45},
  tree_4: {bark:[0x44434c,0x9b9798,0xc0bcbc],leaves:[0x344c3a,0x4c603e,0x73845d],trunk:.039,lean:.057,reach:.21,firstBranch:.43},
  tree_5: {bark:[0x27232a,0x504147,0x605256],leaves:[0x1c2b28,0x2f463d,0x415649],trunk:.043,lean:.035,reach:.12,firstBranch:.21},
  tree_6: {bark:[0x29232a,0x503b42,0x725652],leaves:[0x4f202f,0x7d303e,0xa3454e],trunk:.058,lean:.075,reach:.29,firstBranch:.41},
  tree_7: {bark:[0x2c2327,0x4d3e40,0x6c5350],leaves:[0x243b35,0x3c5a43,0x4e694b],trunk:.062,lean:.16,reach:.32,firstBranch:.45},
};

const up = new THREE.Vector3(0,1,0);
const depth = new THREE.Vector3(0,0,1);
const TAU = Math.PI*2;
const vector = (x:number,y:number,z:number) => new THREE.Vector3(x,y,z);

export function buildStreetTree(slot:string):THREE.BufferGeometry {
  const species=speciesBySlot[slot] ?? speciesBySlot.tree_3;
  const spruce=slot==='tree_2', birch=slot==='tree_4', cypress=slot==='tree_5', willow=slot==='tree_7';
  const evergreen=spruce || cypress;
  const bark=species.bark.map(color=>new THREE.Color(color));
  const foliage=species.leaves?.map(color=>new THREE.Color(color));
  // Keep silver-green and copper tips distinct under the cool nighttime fill.
  if(foliage) {
    foliage[1].multiplyScalar(1.32);
    foliage[2].multiplyScalar(1.7);
  }
  let seed=761+(slot.charCodeAt(slot.length-1) || 0);
  function random() {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }

  const positions:number[]=[], colors:number[]=[], indices:number[]=[], uvs:number[]=[];
  function vertex(x:number,y:number,z:number,color:THREE.Color) {
    positions.push(x,y,z);
    colors.push(color.r,color.g,color.b);
    uvs.push(.25,.5);
    return positions.length/3-1;
  }
  function connect(previous:number,current:number,count:number) {
    for(let i=0;i<count;i++) {
      const next=(i+1)%count;
      indices.push(previous+i,previous+next,current+next,previous+i,current+next,current+i);
    }
  }

  function wood(points:THREE.Vector3[],radii:number[],sides=5,banded=false) {
    let previous=-1;
    points.forEach((point,row)=>{
      const direction=points[Math.min(row+1,points.length-1)].clone().sub(points[Math.max(0,row-1)]).normalize();
      const axis= Math.abs(direction.dot(depth))>.93 ? up : depth;
      const right=direction.clone().cross(axis).normalize();
      const front=right.clone().cross(direction).normalize();
      const current=positions.length/3;
      for(let side=0;side<sides;side++) {
        const angle=side*TAU/sides;
        const radius=radii[row]*(side%3===0?1.13:.96);
        const radial=point.clone().addScaledVector(right,Math.sin(angle)*radius).addScaledVector(front,Math.cos(angle)*radius);
        const stripe=banded && side!==3 && (row+side*2)%5===0;
        const color=stripe ? bark[0] : bark[side%3].clone().multiplyScalar(.79+.32*random());
        const v=vertex(radial.x,radial.y,radial.z,color);
        uvs[2*v]=.025+.45*side/sides;
        uvs[2*v+1]=.02+.96*row/(points.length-1);
      }
      if(previous>=0) connect(previous,current,sides);
      previous=current;
    });
  }

  // A scalloped lower skirt and offset ridgeline give each cluster a jagged outline.
  function crown(origin:THREE.Vector3,width:number,height:number,depthScale:number,phase:number,curtain=false) {
    if(!foliage) return;
    const count=7, start=positions.length/3;
    const edge=Array.from({length:count},()=>.65+.55*random());
    const ridge=vertex(origin.x+width*.2,origin.y+height*(curtain?.19:.65),origin.z-width*.08,foliage[2]);
    for(let row=0;row<2;row++) {
      for(let side=0;side<count;side++) {
        const angle=phase+side*TAU/count+(row===1?.18:0);
        const extent=edge[side]*width*(row===0?.73:1);
        const color=foliage[(row===0?1:0)+(side%3===0?1:0)].clone().multiplyScalar(.8+.34*random());
        const y=row===0 ? height*(.24+.19*random()) : -height*(curtain?.75:.22)*edge[side];
        vertex(origin.x+Math.sin(angle)*extent-(row===1&&curtain?width*.38:0),
          origin.y+y,origin.z+Math.cos(angle)*extent*depthScale,color);
      }
    }
    const upper=start+1, lower=upper+count;
    const underside=vertex(origin.x,origin.y-height*(curtain?.6:.33),origin.z,foliage[0]);
    connect(lower,upper,count);
    // Break the smooth perimeter with pointed sprays, hanging low on willows.
    // Reuse the skirt vertices to leave the more detailed birches under budget.
    for(let i=0;i<count;i+=birch?7:2) {
      const a=lower+i, b=lower+(i+1)%count;
      const angle=phase+(i+.5)*TAU/count+.18;
      const length=width*(1.12+.32*edge[i]);
      const tip=vertex(origin.x+Math.sin(angle)*length,
        origin.y-height*(curtain?1.12:evergreen?.57:.38),
        origin.z+Math.cos(angle)*length*depthScale,foliage[i%3===0?2:1]);
      indices.push(a,tip,b);
    }
    for(let side=0;side<count;side++) {
      const next=(side+1)%count;
      indices.push(ridge,upper+side,upper+next,underside,lower+next,lower+side);
    }
    // A radial UV fan keeps each spray intact on sloping or hanging boughs.
    for(let i=start;i<positions.length/3;i++) {
      const dx=(positions[3*i]-origin.x)/width;
      const dz=(positions[3*i+2]-origin.z)/(width*depthScale);
      const scale=.46/Math.max(1.18,Math.hypot(dx,dz));
      uvs[i*2]=.75+dx*scale*.5;
      uvs[i*2+1]=.5+dz*scale;
      for(let j=0;j<3;j++) colors[i*3+j]*=1.55;
    }
  }

  function stem(y:number) {
    return vector(species.lean*y*y+Math.sin(y*13)*species.lean*.27,y,Math.sin(y*7.9)*species.lean*.39);
  }

  const courses=Array.from({length:birch?21:10},(_,i)=>i/(birch?20:9));
  wood(courses.map(stem),courses.map(y=>species.trunk*(1-y)**.9*(y===0?1.34:1)+.001),9,birch);
  for(let root=0;root<5;root++) {
    const angle=root*TAU/5+.6*random();
    const d=vector(Math.sin(angle),0,Math.cos(angle));
    wood([vector(0,.089,0),d.clone().multiplyScalar(species.trunk*1.16).setY(.04),
      d.multiplyScalar(species.trunk*2.08).setY(.004)],[species.trunk*.48,species.trunk*.25,.002],4);
  }

  const branchCount=spruce?10:cypress?10:birch?8:7;
  for(let i=0;i<branchCount;i++) {
    const progress=i/(branchCount-1), angle=i*2.39996+.35*random();
    const y=species.firstBranch+progress*(.86-species.firstBranch);
    const reach=species.reach*(evergreen?1-progress*.68:.64+.33*Math.sin(progress*Math.PI))*(.87+.22*random());
    const origin=stem(y);
    const lift=spruce?-.017:cypress?.1:willow?.17:.09+.05*random();
    const elbow=origin.clone().add(vector(Math.sin(angle)*reach*.52,lift*.48,Math.cos(angle)*reach*.52));
    const tip=origin.clone().add(vector(Math.sin(angle+.13)*reach,lift,Math.cos(angle+.13)*reach));
    const radius=species.trunk*(1-progress*.67)*.52;
    wood([origin,elbow,tip],[radius,radius*.61,.002]);
    for(const side of [-1,1]) {
      const forkAngle=angle+side*(.68+.21*random());
      const joint=elbow.clone().lerp(tip, .22+side*.13);
      const forkRadius=reach*(evergreen?.84:.68);
      const fork=joint.clone().add(vector(Math.sin(forkAngle)*forkRadius,evergreen?lift*.55:.09,
        Math.cos(forkAngle)*forkRadius));
      // The fork is straight. One tapered segment keeps the same silhouette.
      wood([joint,fork],[radius*.57,.0017],4);
      // Advance the discarded ring's colour samples to preserve the canopy layout.
      for(let j=0;j<4;j++) random();
      if(!foliage) {
        const bend=joint.clone().lerp(fork,.56);
        const twig=fork.clone().add(vector(Math.sin(forkAngle+.63)*.08,.056,Math.cos(forkAngle+.63)*.08));
        wood([bend,twig],[radius*.23,.0012],4);
      }
      if(foliage && !evergreen) {
        const width=willow?.072:birch?.066:.091;
        crown(fork,width*(.84+.37*random()),willow?.22:.105,.8,forkAngle,willow);
      }
    }
    if(foliage) {
      if(evergreen) {
        const width=reach*(spruce?.44:.76);
        crown(tip,width,.145,width>.085?.95:1.04,angle);
        crown(elbow,width*1.3,spruce?.17:.21,.86,angle+.4);
      } else {
        const width=birch?.081:willow?.108:.133;
        crown(tip,width,willow?.25:.143,.95,angle,willow);
      }
    }
  }
  if(foliage) crown(stem(.93),spruce?.073:cypress?.064:.093,evergreen?.13:.105,.87,2);
  let minY=Infinity, maxY=-Infinity;
  for(let i=1;i<positions.length;i+=3) {
    positions[i]=Math.max(0,positions[i]);
    minY=Math.min(minY,positions[i]);
    maxY=Math.max(maxY,positions[i]);
  }
  for(let i=1;i<positions.length;i+=3) positions[i]=(positions[i]-minY)/(maxY-minY);

  const geometry=new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

// One atlas for the entire grove. The left tile is opaque, furrowed bark.
// On the right, overlapping leaves become sparse at the edge of each spray.
export function treeAtlas() {
  const panel=document.createElement('canvas');
  panel.width=512;
  panel.height=256;
  const c=panel.getContext('2d');
  if(c) {
    let seed=873;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    c.fillStyle='#dedede';
    c.fillRect(0,0,256,256);
    for(let i=0;i<430;i++) {
      const x=4+random()*247, y=random()*286-30;
      c.beginPath();
      c.moveTo(x,y);
      c.quadraticCurveTo(x-3,y+12,x+1,y+15+random()*55);
      c.lineWidth=.6+random()*3;
      c.strokeStyle=i%3?'#2a192546':'#fff3df99';
      c.stroke();
    }
    c.save();
    c.beginPath(); c.rect(256,0,256,256); c.clip();
    for(let i=0;i<490;i++) {
      const angle=i*2.39996, r=Math.sqrt(random())*119;
      const x=384+Math.sin(angle)*r,y=128+Math.cos(angle)*r;
      const length=8+random()*12;
      c.fillStyle=['#a0a4af','#c9cdd4','#e7e5d7','#ffffff'][i%4];
      c.beginPath();
      c.ellipse(x,y,length,length*.39,1.57-angle+random()-.5,0,TAU);
      c.fill();
      c.strokeStyle='#20243666';c.lineWidth=1.5;c.stroke();
    }
    c.restore();
  }
  const map=new THREE.CanvasTexture(panel);
  map.name='Fissured bark and moonlit leaves';
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=2;
  return map;
}

// One low-detail mesh for both distant shorelines. Offset split boughs keep
// the outline open against the sky even at the widest camera setting.
export function buildShorePine() {
  const positions:number[]=[],colors:number[]=[],indices:number[]=[];
  function point(x:number,y:number,z:number,hex:number) {
    const color=new THREE.Color(hex);
    positions.push(x,y,z);
    colors.push(color.r,color.g,color.b);
    return positions.length/3-1;
  }
  for(let i=0;i<5;i++){
    const a=TAU*i/5;
    point(.26*Math.sin(a),0,.26*Math.cos(a),i%2?0x77514c:0x493844);
  }
  const tip=point(0,.96,0,0x41343d);
  for(let i=0;i<5;i++) indices.push(i,(i+1)%5,tip);
  for(let tier=0;tier<5;tier++){
    const y=.18+.138*tier, reach=2.1-.305*tier;
    const peak=point(.09*tier,y+.268,0,tier>2?0x82a391:0x628474);
    for(let i=0;i<12;i++){
      const angle=TAU*i/12+tier*1.03;
      const r=reach*(i%2?.54:1+.08*Math.sin(i+tier));
      point(.06*tier+Math.sin(angle)*r,y+(i%2?.077:.018*Math.sin(i)),Math.cos(angle)*r,
        i%2?0x233d40:i%3===0?0x527767:0x355954);
    }
    for(let i=0;i<12;i++) indices.push(peak,peak+1+i,peak+1+(i+1)%12);
  }
  const geo=new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  return geo;
}
