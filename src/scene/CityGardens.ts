import * as THREE from 'three';
import { CURB_SETBACK } from './Sidewalks';
import type {ColliderBox} from './ToronnoWorld';
import { STREETS, TREE_OF_LIFE_POS } from '../data/worldMap';
import { resolveAssetUrl } from '../utils/assetUrl';
import fern from './fern_02.json';
import flower from './flower_gazania.json';

type Bed = {x:number; z:number; rx:number; rz:number};
type Point = [number, number];
export const GARDEN_HEIGHT = .065;
// Allow for the street lookup's 8-bit distance quantization and lot sampling.
const sidewalk = 2.90;
const setback = CURB_SETBACK + .28;

export function clearOfGardenSidewalks(x:number, z:number, radius = 0) {
  return !STREETS.some(s => {
    const across = s.axis === 'ew' ? z : x;
    const along = s.axis === 'ew' ? x : z;
    const half = s.width/2 + sidewalk + radius;
    return along >= s.start-half && along <= s.end+half && Math.abs(across-s.coord)<half;
  });
}

// Cut the convex lawn into separate plots where streets cross a park.
// Interpolate the exact curb intersections instead of snapping to a tile grid.
function cut(poly: Point[], axis: 0|1, edge: number, direction: number): Point[] {
  const clipped: Point[] = [];
  let previous = poly[poly.length - 1];
  for (const point of poly) {
    const a = (previous[axis] - edge) * direction;
    const b = (point[axis] - edge) * direction;
    if (a * b < 0) {
      const t = a / (a - b);
      clipped.push([previous[0] + t*(point[0]-previous[0]), previous[1] + t*(point[1]-previous[1])]);
    }
    if (b >= 0) clipped.push(point);
    previous = point;
  }
  return clipped;
}

// Remove needle-shaped remnants that cannot fit a planting with a rolled edge.
// The polygon's area/perimeter ratio accounts for long, diagonal slivers too.
function viable(poly:Point[]) {
  let area2=0, perimeter=0;
  for(let i=0;i<poly.length;i++) {
    const [x,z]=poly[i], [u,v]=poly[(i+1)%poly.length];
    area2+=x*v-u*z;
    perimeter+=Math.hypot(u-x,v-z);
  }
  return Math.abs(area2)>=3 && Math.abs(area2)>.5*perimeter;
}

// Keep the centre of long, clipped lawns as a shorter planting bed.
// Both the turf surface and every flower use the same trimmed footprint.
function trimBed(poly:Point[]) {
  const x=poly.map(p=>p[0]), z=poly.map(p=>p[1]);
  const w=Math.max(...x)-Math.min(...x), d=Math.max(...z)-Math.min(...z);
  if(Math.max(w,d)<=3*Math.min(w,d)) return poly;
  const axis=w>d?0:1;
  const mid=(Math.min(...(axis?z:x))+Math.max(...(axis?z:x)))/2;
  const half=Math.min(w,d)*1.25;
  return cut(cut(poly,axis,mid-half,1),axis,mid+half,-1);
}

function plots({x,z,rx,rz}: Bed,lots:readonly ColliderBox[]) {
  // The shader adds a paved circular promenade starting at 13m.
  if(x===TREE_OF_LIFE_POS.x && z===TREE_OF_LIFE_POS.z) {
    rx=Math.min(rx,13);
    rz=Math.min(rz,13);
  }
  // A corner cut out of a small oval looks like a missing wedge. Fit the
  // entire bed (and its flowers) inside the available pavement clearance.
  if(Math.max(rx,rz)<=3){
    let scale=1;
    for(const lot of lots){
      const dx=Math.max(0,lot.minX-setback-x,x-lot.maxX-setback);
      const dz=Math.max(0,lot.minZ-setback-z,z-lot.maxZ-setback);
      scale=Math.min(scale,Math.hypot(dx/rx,dz/rz));
    }
    while(scale>=.6 && !clearOfGardenSidewalks(x,z,Math.max(rx,rz)*scale+.02)) scale-=.05;
    if(scale<.6) return [];
    rx*=scale;
    rz*=scale;
    return [Array.from({length:32},(_,i):Point=>{
      const a=i*Math.PI/16;
      return [x+rx*Math.cos(a),z-rz*Math.sin(a)];
    })];
  }
  const count = rx > 4 ? 56 : 18;
  let pieces = [Array.from({length:count}, (_,i):Point => {
    const a = i * Math.PI * 2 / count;
    return [x + rx*Math.cos(a), z - rz*Math.sin(a)];
  })];
  for (const road of STREETS) {
    const axis = road.axis === 'ew' ? 1 : 0;
    const pad = road.width / 2 + sidewalk + .01;
    if (Math.abs((axis ? z : x) - road.coord) > pad + (axis ? rz : rx)) continue;
    if ((axis ? x+rx : z+rz) < road.start-pad || (axis ? x-rx : z-rz) > road.end+pad) continue;
    pieces = pieces.flatMap(p => [
      cut(p, axis, road.coord-pad, -1), cut(p, axis, road.coord+pad, 1)
    ]).filter(p => p.length >= 3);
  }
  // Subtract each expanded lot in four non-overlapping convex strips.
  // Paving bends around foundations even where there is no street centreline.
  for(const lot of lots) {
    const west=lot.minX-setback, east=lot.maxX+setback;
    const north=lot.minZ-setback, south=lot.maxZ+setback;
    if(x+rx<=west || x-rx>=east || z+rz<=north || z-rz>=south) continue;
    pieces=pieces.flatMap(poly=>{
      if(poly.every(([u])=>u<=west) || poly.every(([u])=>u>=east) ||
         poly.every(([,v])=>v<=north) || poly.every(([,v])=>v>=south)) return [poly];
      const middle=cut(cut(poly,0,west,1),0,east,-1);
      return [cut(poly,0,west,-1),cut(poly,0,east,1),
        cut(middle,1,north,-1),cut(middle,1,south,1)];
    }).filter(p=>p.length>=3);
  }
  return pieces.filter(viable).map(trimBed).filter(viable);
}

export function gardenGeometry(beds: Bed[],lots:readonly ColliderBox[]=[]) {
  return surface(beds.flatMap(b=>plots(b,lots)));
}

function surface(patches:Point[][]) {
  const positions:number[] = [], uv:number[] = [], colors:number[] = [], indices:number[] = [];
  function add(x:number, z:number, y:number, shade:number) {
    positions.push(x,y,z);
    uv.push(x/4,-z/4);
    colors.push(shade,shade,shade);
  }
  for (const plot of patches) {
    const base = positions.length/3;
    const cx = plot.reduce((sum,p)=>sum+p[0],0)/plot.length;
    const cz = plot.reduce((sum,p)=>sum+p[1],0)/plot.length;
    add(cx,cz,GARDEN_HEIGHT,1);
    for(const [x,z] of plot) {
      // Keep even the dark rolled edge above the street depth plane.
      const k = Math.min(.25,.23/Math.hypot(x-cx,z-cz));
      add(x+(cx-x)*k,z+(cz-z)*k,GARDEN_HEIGHT,.91);
      add(x,z,.012,.32);
    }
    for(let i=0;i<plot.length;i++){
      const a=base+1+2*i, b=base+1+2*((i+1)%plot.length);
      indices.push(base,a,b,a,a+1,b,b,a+1,b+1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function texture(file:string,alpha=false) {
  if(typeof document === 'undefined') return null;
  const map = new THREE.TextureLoader().load(resolveAssetUrl('textures/garden/'+file));
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.flipY = false;
  map.colorSpace = alpha ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  return map;
}

export function addCityGardens(group:THREE.Group, parks:Bed[], yards:{x:number;z:number}[],
  clear:(x:number,z:number)=>boolean, lots:readonly ColliderBox[]=[]) {
  const beds:Bed[] = parks.map(p=>({x:p.x,z:p.z,rx:p.rx*.94,rz:p.rz*.94}));
  for(const {x,z} of yards) {
    if(!beds.some(p=>Math.hypot((x-p.x)/(p.rx+2.3),(z-p.z)/(p.rz+2.3))<1.1))
      beds.push({x,z,rx:2.08+.12*Math.sin(x),rz:1.76+.14*Math.cos(z)});
  }
  const patches=beds.flatMap(b=>plots(b,lots));
  const map=texture('forest_ground_04_diff_1k.jpg');
  const turf=new THREE.MeshLambertMaterial({map, vertexColors:true, color:0xbde2c7,
    emissiveMap:map,emissive:0x88a79d,emissiveIntensity:.58});
  const lawn=new THREE.Mesh(surface(patches),turf);
  lawn.name='Moonlit garden plots';
  group.add(lawn);

  // Independent seed so gardening never shifts world, item or quest generation.
  let seed=3418;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Tufts of silver sedge and pale star flowers, all in one vertex-colour
  // batch. Sample the clipped plots so even the narrow beds have detail.
  const blades:number[]=[], shades:number[]=[];
  const root = new THREE.Color(0x24352b);
  const sage = new THREE.Color(0x8caa68);
  const silver = new THREE.Color(0xb5c8ae);
  const ivory = new THREE.Color(0xffdfae);
  const violet = new THREE.Color(0xb69bcf);
  for(const plot of patches){
    const cx=plot.reduce((sum,p)=>sum+p[0],0)/plot.length;
    const cz=plot.reduce((sum,p)=>sum+p[1],0)/plot.length;
    plot.forEach(([ax,az],i)=>{
      const [bx,bz]=plot[(i+1)%plot.length];
      const count=Math.floor(Math.hypot(ax-bx,az-bz)*1.6);
      for(let j=0;j<count;j++){
        const t=(j+random())/count;
        const inset=.1+random()*.32;
        const x=THREE.MathUtils.lerp(ax+(bx-ax)*t,cx,inset);
        const z=THREE.MathUtils.lerp(az+(bz-az)*t,cz,inset);
        if(!clearOfGardenSidewalks(x,z,.38)||!clear(x,z))continue;
        const h=.21+random()*.33;
        const tip=random()<.3?silver:sage;
        for(let l=0;l<7;l++){
          const angle=2.4*l+x, dx=Math.cos(angle), dz=Math.sin(angle);
          blades.push(x-dz*.054,.032,z+dx*.054,x+dz*.054,.032,z-dx*.054,
            x+dx*.28,h*(.6+random()*.4),z+dz*.28);
          shades.push(root.r,root.g,root.b,root.r,root.g,root.b,tip.r,tip.g,tip.b);
        }
        if(random()>.24)continue;
        const bloom=random()<.6?ivory:violet;
        for(let l=0;l<5;l++){
          const angle=l*Math.PI*.4, dx=Math.cos(angle), dz=Math.sin(angle);
          blades.push(x,h*.7,z,x+dx*.14-dz*.06,h,z+dz*.14+dx*.06,
            x+dx*.14+dz*.06,h,z+dz*.14-dx*.06);
          shades.push(.95,.5,.1,bloom.r,bloom.g,bloom.b,bloom.r,bloom.g,bloom.b);
        }
      }
    });
  }
  if(blades.length){
    const clumps=new THREE.BufferGeometry();
    clumps.setAttribute('position',new THREE.Float32BufferAttribute(blades,3));
    clumps.setAttribute('color',new THREE.Float32BufferAttribute(shades,3));
    clumps.computeVertexNormals();
    const sedge=new THREE.Mesh(clumps,new THREE.MeshLambertMaterial({
      vertexColors:true,side:THREE.DoubleSide,emissive:0x18251e
    }));
    sedge.name='Silver sedge and star flowers';
    group.add(sedge);
  }
  const outlines=patches.map(poly=>new THREE.Box2().setFromPoints(poly.map(([x,z])=>new THREE.Vector2(x,z))));
  const onTurf=(x:number,z:number)=>patches.some((poly,i)=>{
    const {min,max}=outlines[i];
    if(x<min.x || x>max.x || z<min.y || z>max.y) return false;
    return poly.every(([u,v],j)=>{
      const [a,b]=poly[(j+1)%poly.length];
      return (a-u)*(z-v)-(b-v)*(x-u)<=0;
    });
  });
  for(const [name,data] of [['fern_02',fern],['flower_gazania',flower]] as const) {
    const geo=new THREE.BufferGeometry();
    geo.setIndex(data.index);
    for(const key of ['position','normal','uv'] as const) {
      geo.setAttribute(key,new THREE.Float32BufferAttribute(data[key],key==='uv'?2:3));
    }
    const diffuse=texture(name+'_diff_1k.jpg');
    const mat=new THREE.MeshLambertMaterial({
      map:diffuse,emissiveMap:diffuse,emissive:0x627374,alphaMap:texture(name+'_alpha_1k.png',true),
      alphaTest:.39,side:THREE.DoubleSide
    });
    const dummy=new THREE.Object3D();
    // Batch per district so distant foliage stays outside the frustum.
    const batches=new Map<number, THREE.Matrix4[]>();
    for(const p of beds) {
      const small=p.rx<4;
      for(let i=0;i<(small?1:30);i++){
        const angle=random()*Math.PI*2;
        const radius=small ? .52 : .32+.51*random();
        const x=p.x+p.rx*Math.cos(angle)*radius, z=p.z+p.rz*Math.sin(angle)*radius;
        if(!clearOfGardenSidewalks(x,z,.95) || !clear(x,z) || !onTurf(x,z))continue;
        dummy.position.set(x,GARDEN_HEIGHT-.015,z);
        dummy.rotation.y=random()*Math.PI*2;
        dummy.scale.setScalar((data===fern?1.95:1.08)*(.72+random()*.48));
        dummy.updateMatrix();
        const key=Math.floor((x+44)/88);
        if(!batches.has(key)) batches.set(key,[]);
        batches.get(key)!.push(dummy.matrix.clone());
      }
    }
    for(const batch of batches.values()){
      const mesh=new THREE.InstancedMesh(geo,mat,batch.length);
      batch.forEach((m,i)=>mesh.setMatrixAt(i,m));
      mesh.name='Garden '+name;
      group.add(mesh);
    }
  }
  return turf;
}
