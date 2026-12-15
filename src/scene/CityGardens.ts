import * as THREE from 'three';
import { STREETS } from '../data/worldMap';
import { resolveAssetUrl } from '../utils/assetUrl';
import fern from './fern_02.json';
import flower from './flower_gazania.json';

type Bed = {x:number; z:number; rx:number; rz:number};
type Point = [number, number];
const height = .065;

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

function plots({x,z,rx,rz}: Bed) {
  const count = rx > 4 ? 56 : 18;
  let pieces = [Array.from({length:count}, (_,i):Point => {
    const a = i * Math.PI * 2 / count;
    return [x + rx*Math.cos(a), z - rz*Math.sin(a)];
  })];
  for (const road of STREETS) {
    const axis = road.axis === 'ew' ? 1 : 0;
    const pad = road.width / 2 + .24;
    if (Math.abs((axis ? z : x) - road.coord) > pad + (axis ? rz : rx)) continue;
    if ((axis ? x+rx : z+rz) < road.start-pad || (axis ? x-rx : z-rz) > road.end+pad) continue;
    pieces = pieces.flatMap(p => [
      cut(p, axis, road.coord-pad, -1), cut(p, axis, road.coord+pad, 1)
    ]).filter(p => p.length >= 3);
  }
  return pieces;
}

export function gardenGeometry(beds: Bed[]) {
  const positions:number[] = [], uv:number[] = [], colors:number[] = [], indices:number[] = [];
  function add(x:number, z:number, y:number, shade:number) {
    positions.push(x,y,z);
    uv.push(x/4,-z/4);
    colors.push(shade,shade,shade);
  }
  for (const bed of beds) for (const plot of plots(bed)) {
    const base = positions.length/3;
    const cx = plot.reduce((sum,p)=>sum+p[0],0)/plot.length;
    const cz = plot.reduce((sum,p)=>sum+p[1],0)/plot.length;
    add(cx,cz,height,1);
    for(const [x,z] of plot) {
      // The rolled edge meets ground level using the very same UV coordinates.
      const k = Math.min(.25,.23/Math.hypot(x-cx,z-cz));
      add(x+(cx-x)*k,z+(cz-z)*k,height,.91);
      add(x,z,0,.32);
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
  clear:(x:number,z:number)=>boolean) {
  const beds:Bed[] = parks.map(p=>({x:p.x,z:p.z,rx:p.rx*.94,rz:p.rz*.94}));
  for(const {x,z} of yards) {
    if(!beds.some(p=>Math.hypot((x-p.x)/(p.rx+2.3),(z-p.z)/(p.rz+2.3))<1.1))
      beds.push({x,z,rx:2.1,rz:1.75});
  }
  const map=texture('forest_ground_04_diff_1k.jpg');
  const turf=new THREE.MeshLambertMaterial({map, vertexColors:true, color:0x84b29b,
    emissiveMap:map,emissive:0x48705c,emissiveIntensity:.42});
  const lawn=new THREE.Mesh(gardenGeometry(beds),turf);
  lawn.name='Moonlit garden plots';
  group.add(lawn);

  // Independent seed so gardening never shifts world, item or quest generation.
  let seed=3418;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(const [name,data] of [['fern_02',fern],['flower_gazania',flower]] as const) {
    const geo=new THREE.BufferGeometry();
    geo.setIndex(data.index);
    for(const key of ['position','normal','uv'] as const) {
      geo.setAttribute(key,new THREE.Float32BufferAttribute(data[key],key==='uv'?2:3));
    }
    const mat=new THREE.MeshLambertMaterial({
      map:texture(name+'_diff_1k.jpg'),alphaMap:texture(name+'_alpha_1k.png',true),
      alphaTest:.39,side:THREE.DoubleSide
    });
    const dummy=new THREE.Object3D();
    // Batch per district so distant foliage stays outside the frustum.
    const batches=new Map<number, THREE.Matrix4[]>();
    for(const p of beds) {
      const small=p.rx<4;
      for(let i=0;i<(small?1:13);i++){
        const angle=random()*Math.PI*2;
        const radius=small?.52:.32+.51*random();
        const x=p.x+p.rx*Math.cos(angle)*radius, z=p.z+p.rz*Math.sin(angle)*radius;
        if(!clear(x,z) || STREETS.some(s=>Math.abs((s.axis==='ew'?z:x)-s.coord)<s.width/2+1.35))continue;
        dummy.position.set(x,height-.015,z);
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
