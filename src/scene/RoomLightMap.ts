import * as THREE from 'three';

// Three wall strips and the floor share one linear irradiance atlas. The
// texture has its own UV channel, independent of tiled brick and wood maps.
const width = 128, strip = 48, floorRows = 96, rows = 3*strip + floorRows;
export type Sconce = {wall: 0|1|2; position: THREE.Vector3; postHalfWidth: number; postDepth: number};

export function roomLightMap(w:number, d:number, h:number, lamps:readonly Sconce[]) {
  const pixels = new Uint8Array(width*rows*4);
  for (const {wall,position,postHalfWidth,postDepth} of lamps) {
    const back = wall===0;
    const span = back ? w+.7 : d-.35;
    const centre = back ? position.x : position.z-.175;
    const setback = (back ? d/2+position.z : w/2-Math.abs(position.x))-.35;
    // Project the full-height post's silhouette from the flame onto the wall.
    const umbra = postHalfWidth*setback/Math.max(.05,setback-postDepth);
    for(let i=0;i<width;i++){
      const delta = Math.abs((i/(width-1)-.5)*span-centre);
      if(delta>6) continue;
      const visible = postHalfWidth ? THREE.MathUtils.smoothstep(delta,umbra-.22,umbra+.22) : 1;
      for(let j=0;j<strip;j++){
        const dy = j*h/(strip-1)-position.y;
        const r2 = delta*delta + dy*dy + setback*setback;
        // Soft area-source falloff plus diffuse bounce in the penumbra.
        const direct = visible*setback/Math.pow(.55+r2,1.5);
        const bounce = .12/(1+.38*r2);
        add(i,wall*strip+j, Math.min(1,2.4*direct+bounce));
      }
    }
    const y2 = position.y**2;
    for(let j=0;j<floorRows;j++){
      const dz = (j/(floorRows-1)-.5)*d-position.z;
      if(Math.abs(dz)>10) continue;
      for(let i=0;i<width;i++){
        const dx = (i/(width-1)-.5)*w-position.x;
        const r2 = dx*dx+dz*dz;
        if(r2<100) add(i,3*strip+j,position.y*(1-r2/100)**2/Math.pow(y2+r2,1.5));
      }
    }
  }
  function add(x:number,y:number,energy:number){
    const i=4*(y*width+x);
    pixels[i]=Math.min(255,pixels[i]+Math.round(255*energy));
    pixels[i+1]=Math.min(255,pixels[i+1]+Math.round(136*energy));
    pixels[i+2]=Math.min(255,pixels[i+2]+Math.round(57*energy));
    pixels[i+3]=255;
  }
  const map = new THREE.DataTexture(pixels,width,rows);
  map.name='Room sconce irradiance';
  map.channel=1;
  map.magFilter=map.minFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

export function assignLightUV(g:THREE.BufferGeometry, surface:0|1|2|3,w:number,d:number,h:number) {
  const p=g.attributes.position;
  const uv=new THREE.BufferAttribute(new Float32Array(p.count*2),2);
  for(let i=0;i<p.count;i++){
    const u=.5+(surface===3 ? p.getX(i)/w : surface===0 ? p.getX(i)/(w+.7) : p.getZ(i)/(d-.35));
    const v=.5+(surface===3 ? -p.getY(i)/d : p.getY(i)/h);
    uv.setXY(i,(.5+u*(width-1))/width,(surface*strip+.5+v*((surface===3?floorRows:strip)-1))/rows);
  }
  g.setAttribute('uv1',uv);
}
