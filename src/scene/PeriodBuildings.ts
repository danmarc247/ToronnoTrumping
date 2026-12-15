import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { resolveAssetUrl } from '../utils/assetUrl';

let bundle: Promise<THREE.Object3D[]> | undefined;
let ready: THREE.Object3D[] | undefined;
// UV quadrants in ward.glb are split at the major projection planes. A
// linear mask preserves the baked colour and shadow gradients in each mesh.
// Generate once, only when the player first reaches a period building.
function periodAtlas() {
  const size=512;
  const data=new Uint8Array(size*size*4);
  let seed=821;
  const grain=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let y=0;y<256;y++) {
    const row=Math.floor(y/12);
    for(let x=0;x<256;x++) {
      const offset=(row%2)*14;
      const seam=(x+offset)%28;
      const course=y%12;
      const block=Math.floor((x+offset)/28);
      const stone=.66+.12*Math.sin(block*14+row*7)+grain()*.17;
      const brick=seam===0 || course===11 ? .18 : course===10 ? .98 : stone;
      const slate=course<2 ? .14 : seam===0 ? .29 : course===11 ? .94 : stone*.88;
      const rings=Math.sin(x*1.6+Math.sin(y*.08+x*.2)+Math.sin(y*.12));
      const timber=x%15===0 ? .26 : x%15===1 ? .92 : .67+.12*rings+grain()*.14;
      // The window swatch keeps its amber light, independent of the iron.
      const iron=x<20&&y<20?1:.64+.13*Math.cos(x*.38+y*.21)+grain()*.18;
      const i=4*(y*size+x);
      const top=i+4*256*size;
      data.fill(255*timber,i,i+4);
      data.fill(255*brick,i+1024,i+1028);
      data.fill(255*slate,top,top+4);
      data.fill(255*iron,top+1024,top+1028);
    }
  }
  for(let i=3;i<data.length;i+=4) data[i]=255;
  const map=new THREE.DataTexture(data,size,size);
  map.name='Ward timber, ashlar, slate and iron';
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.anisotropy=2;
  map.needsUpdate=true;
  return map;
}
let facade:THREE.MeshBasicMaterial|undefined;

export function fitPeriodBuilding(source: THREE.Mesh, size: number, height: number) {
  facade ??= new THREE.MeshBasicMaterial({vertexColors:true,map:periodAtlas()});
  const mesh = new THREE.Mesh(source.geometry, facade);
  mesh.name = source.name;
  mesh.geometry.computeBoundingBox();
  const bounds = mesh.geometry.boundingBox!;
  const span = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = Math.min((size - .08) / Math.max(span.x, span.z), height / span.y);
  mesh.scale.setScalar(scale);
  mesh.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  mesh.updateMatrix();
  mesh.matrixAutoUpdate = false;
  return mesh;
}

// Only ornamental lots use the imported silhouettes. Keep a complete street
// elevation visible until the single shared bundle is ready, even offline.
export function addPeriodBuilding(group: THREE.Group, variant: number, size: number,
                                  height: number, fallback: () => THREE.Object3D) {
  if (typeof window === 'undefined' || navigator.userAgent.includes('jsdom')) return false;
  const place = (models: THREE.Object3D[]) => {
    const source = models[variant % models.length];
    if (!(source instanceof THREE.Mesh)) return false;
    group.add(fitPeriodBuilding(source, size, height));
    group.updateMatrixWorld(true);
    return true;
  };
  if (ready) return place(ready);
  const temporary = fallback();
  group.add(temporary);
  group.updateMatrixWorld(true);
  bundle ??= new GLTFLoader().loadAsync(resolveAssetUrl('/models/period/ward.glb'))
    .then(({scene}) => ready = scene.children)
    .catch(() => []);
  void bundle.then(models => {
    if (!models.length || temporary.parent !== group || !place(models)) return;
    temporary.removeFromParent();
    group.userData.refreshBounds = true;
    temporary.traverse(child => {
      if (!(child instanceof THREE.Mesh)) return;
      child.geometry.dispose();
    });
  });
  return true;
}
