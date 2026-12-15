import * as THREE from 'three';
import {resolveAssetUrl} from '../utils/assetUrl';
import type {ModelSlotId} from './ModelRegistry';

// A neutral diamond weave preserves the colour assigned to each room, including
// the green and blue runners that vanished under the old crimson texture.
function weave() {
  const size=128, pixels=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const d=Math.abs(x%64-32)+Math.abs(y%64-32);
    const thread=(x+y)%2 ? 10 : -10;
    const value=(d<6 || Math.abs(d-25)<2 ? 235 : Math.abs(d-31)<2 ? 123 : 178)+thread;
    pixels.set([value,value,value,255],(y*size+x)*4);
  }
  const map=new THREE.DataTexture(pixels,size,size);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.repeat.set(2,3);
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

let cloth:THREE.Texture|undefined, grain:THREE.Texture|undefined;
const materials=new Map<string,THREE.MeshLambertMaterial>();
export function furnishing(surface:'wood'|'cloth'|'metal'|'leather',hex:number,name='Interior '+surface) {
  const key=name+hex;
  const cached=materials.get(key);
  if(cached) return cached;
  if(surface==='wood' && !grain) {
    grain=new THREE.TextureLoader().load(resolveAssetUrl('textures/archivetextures/church_wood.jpg'));
    grain.colorSpace=THREE.SRGBColorSpace;
    grain.wrapS=grain.wrapT=THREE.RepeatWrapping;
    grain.repeat.set(2,2);
  }
  const color=new THREE.Color(hex);
  if(surface==='cloth') color.multiplyScalar(.57/Math.max(.001,color.r,color.g,color.b)).lerp(new THREE.Color(0xfde5cd),.08);
  const mat=new THREE.MeshLambertMaterial({
    name, color,
    map:surface==='wood'?grain!:surface==='cloth'?(cloth??=weave()):null,
    emissive:color,emissiveIntensity:surface==='wood'?.065:surface==='cloth'?.105:.16,
    side:THREE.DoubleSide
  });
  materials.set(key,mat);
  return mat;
}

// Never modify a shared GLB. Keep authored maps, and project grain across the
// dominant face of geometry that shipped without texture coordinates.
const projections=new WeakMap<THREE.BufferGeometry,THREE.BufferGeometry>();
function project(source:THREE.BufferGeometry) {
  const cached=projections.get(source);
  if(cached) return cached;
  const geometry=source.clone();
  geometry.computeBoundingBox();
  const size=geometry.boundingBox!.getSize(new THREE.Vector3());
  const scale=1/Math.max(.001,size.x,size.y,size.z);
  const {position,normal}=geometry.attributes;
  const uv=new THREE.BufferAttribute(new Float32Array(position.count*2),2);
  for(let i=0;i<position.count;i++){
    const x=position.getX(i), y=position.getY(i), z=position.getZ(i);
    const top=Math.abs(normal.getY(i))>.7,side=Math.abs(normal.getX(i))>.7;
    uv.setXY(i,(top?x:y)*scale,(top||side?z:x)*scale);
  }
  geometry.setAttribute('uv',uv);
  projections.set(source,geometry);
  return geometry;
}

const mapped=new WeakMap<THREE.Material,THREE.Material>();
const books:Record<string,number>={
  BookBurgundy:0xbe4853, BookObsidian:0x706278, BookEmerald:0x47907c,
  BookMidnight:0x567eb4, BookOchre:0xd5994c
};

export function dressFurniture(root:THREE.Object3D) {
  root.traverse(node=>{
    if(!(node instanceof THREE.Mesh) || Array.isArray(node.material)) return;
    const src=node.material as THREE.MeshStandardMaterial;
    const name=src.name;
    if(src.map && src.emissive) {
      let mat=mapped.get(src);
      if(!mat){
        const copy=src.clone();
        copy.color.lerp(new THREE.Color(0xffebd8),.6);
        copy.emissiveMap=src.map;
        copy.emissive.setHex(0xffddbc);
        copy.emissiveIntensity=.33;
        mapped.set(src,copy);
        mat=copy;
      }
      node.material=mat;
      return;
    }
    if(/Mahogany|Oak|Walnut|Wood|ShelfTrim|DarkTrim|^Brown$/i.test(name)) {
      node.material=furnishing('wood',/carved|ShelfTrim|birch/i.test(name)?0xffe6bb:/dark/i.test(name)?0xbb795c:0xf5c49e);
    } else if(/velvet|green|ClubArmChair/i.test(name)) {
      node.material=furnishing('cloth',0x316455);
    } else if(/crimson|belt/i.test(name)) {
      node.material=furnishing('cloth',0x812d36);
    } else if(/brass|gold|button/i.test(name)) {
      node.material=furnishing('metal',0xe9b35f,name);
    } else if(/iron|lacquer|basalt/i.test(name)) {
      node.material=furnishing('metal',0x616173);
    } else if(books[name]) {
      node.material=furnishing('leather',books[name],name);
    } else return;
    if(node.material.map && !node.geometry.attributes.uv) node.geometry=project(node.geometry);
  });
}

export function isFurniture(slot:ModelSlotId) {
  return /^interior_prop_(?!chandelier)|^prop_bookshop_(armchair|shelf|ladder)|^prop_bookstore_display_table|^prop_produce_.*(shelf|rack)/.test(slot);
}
