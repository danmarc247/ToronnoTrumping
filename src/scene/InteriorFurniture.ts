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
    // The browser loader applies a fallback cathedral-stone map to *all*
    // bare materials, even books and velvet. Restore their named finishes first.
    if(/Mahogany|Oak|Walnut|Wood|ShelfTrim|DarkTrim|^Brown$/i.test(name)) {
      node.material=furnishing('wood',/carved|ShelfTrim|birch/i.test(name)?0xffe6bb:/dark/i.test(name)?0xbb795c:0xf5c49e);
    } else if(/velvet|green|ClubArmChair/i.test(name)) {
      node.material=furnishing('cloth',0x175c4b);
    } else if(/crimson|belt/i.test(name)) {
      node.material=furnishing('cloth',0x81142b);
    } else if(/brass|gold|button/i.test(name)) {
      node.material=furnishing('metal',0xe9b35f,name);
    } else if(/iron|lacquer|basalt/i.test(name)) {
      node.material=furnishing('metal',0x616173);
    } else if(/Pages|Thread|Wax/.test(name)) {
      node.material=furnishing('leather',0xe8cda5,name);
    } else if(books[name]) {
      node.material=furnishing('leather',books[name],name);
    } else if(src.map && src.emissive) {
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
    } else return;
    if(node.material.map && !node.geometry.attributes.uv) node.geometry=project(node.geometry);
  });
}

export function isFurniture(slot:ModelSlotId) {
  return /^interior_prop_(?!chandelier)|^prop_bookshop_(armchair|shelf|ladder)|^prop_bookstore_display_table|^prop_produce_.*(shelf|rack)/.test(slot);
}

// Woven border, scrolling inner guard, field of florets and a scalloped
// medallion. Bake once per design, sharing the maps across all houses.
const rugMaps: THREE.DataTexture[] = [];
function rugMap(design: number) {
  if (rugMaps[design]) return rugMaps[design];
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  const [field, ground, flower, silk, gold] = [
    [0x912e44, 0x263552, 0xb85b48, 0xf2d6a5, 0xdb9956],
    [0x245654, 0x243249, 0xb45346, 0xe7dcb6, 0xcc985c],
    [0x363961, 0x702c43, 0xab6363, 0xe2c4a4, 0xc89253]
  ][design];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = Math.abs(x - 127.5), v = Math.abs(y - 127.5);
    const edge = Math.max(u, v), along = Math.min(u, v);
    const radius = Math.hypot(u, v);
    const petals = Math.cos((8 + design * 4) * Math.atan2(v, u));
    const scallop = radius - 7 * petals;
    const bud = Math.abs(along % 24 - 12) + Math.abs(edge - 111);
    const dot = Math.abs(u % 24 - 12) + Math.abs(v % 24 - 12);
    let dye = field;
    if (edge > 122) dye = edge > 125 ? ground : gold;
    else if (edge > 100) dye = bud < 4 ? silk : bud < 8 ? flower : bud < 10 ? gold : ground;
    else if (edge > 94) dye = edge > 98 ? silk : edge > 96 ? ground : gold;
    else if (u + v > 136) dye = u + v < 140 ? gold : dot < 5 ? silk : dot < 9 ? flower : ground;
    else if (radius < 15) dye = radius < 7 ? silk : gold;
    else if (scallop < 39) dye = scallop > 35 ? silk : petals > 0 ? flower : ground;
    else if (scallop < 63) dye = scallop > 59 ? gold : scallop > 55 ? ground : petals > .55 ? silk : ground;
    else if (dot < 7) dye = dot < 3 ? silk : flower;
    const thread = ((x + y) % 2 ? 5 : -5) + ((x * 29 + y * 17) % 11 - 5);
    const offset = (y * size + x) * 4;
    for (let i = 0; i < 3; i++) pixels[offset + i] = ((dye >> (16 - 8 * i)) & 255) + thread;
    pixels[offset + 3] = 255;
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  rugMaps[design] = map;
  return map;
}

export function wovenRug(hex: number, variation = 0) {
  const {h} = new THREE.Color(hex).getHSL({h: 0, s: 0, l: 0});
  const base = h < .18 || h > .87 ? 0 : h < .54 ? 1 : 2;
  const design = (base + variation) % 3;
  const key = 'woven rug ' + design;
  const cached = materials.get(key);
  if (cached) return cached;
  const map = rugMap(design);
  const rug = new THREE.MeshLambertMaterial({
    name: key, map, emissive: 0xffe6ce, emissiveMap: map, emissiveIntensity: .24
  });
  materials.set(key, rug);
  return rug;
}
