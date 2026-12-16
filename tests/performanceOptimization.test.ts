// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import * as THREE from 'three';
import { PLAYER_START_POS, isPointOnStreet } from '../src/data/worldMap';
import { THELEMA_MEETUP_BUILDINGS } from '../src/data/thelemaQuarrelLines';
import { STREETS } from '../src/data/worldMap';
import { EW_TRAM_CENTERS, NS_TRAM_CENTERS } from '../src/scene/TramRails';
import { GameSceneController } from '../src/scene/GameSceneController';
import {distributeWildlife} from '../src/scene/Wildlife';
import {createShorelineGulls,updateAmbientCritters} from '../src/scene/Characters';
import { createPedestrians, createRoutes, type QuietStretch } from '../src/scene/Pedestrians';
import { createToronnoWorld } from '../src/scene/ToronnoWorld';
import {
  createAmbientCritters,
  createAmbientCrows,
  createDillonAvatar,
  createNpcMesh,
  createWandererMesh
} from '../src/scene/Characters';
import {
  countModelTriangles,
  DEFERRED_INTERIOR_SLOTS,
  ESSENTIAL_PRELOAD_SLOTS,
  MODEL_SLOT_PATHS,
  optimizeLoadedModel
} from '../src/scene/ModelRegistry';
import { CURB_SETBACK, DISTANCE_LIMIT, FOUNDATION, trimKerb } from '../src/scene/Sidewalks';
import { createRedLiquidMaterial } from '../src/scene/RedLiquidShader';
import { EERIE_SFX_CATALOG } from '../src/audio/EerieSfxBank';
import { GUITAR_SAMPLE_TRACKS } from '../src/audio/GuitarSampleDeck';
import { INDOOR_BALLADS, STREET_SONGS, flattenSongBars } from '../src/audio/ToronnoSongbook';
import { NPCS } from '../src/data/npcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { GameStore } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import type { SoundEngine } from '../src/audio/SoundEngine';

function stubCanvas2D(): void {
  const noop = () => {};
  const grad = { addColorStop: noop };
  const fakeCtx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'top',
    shadowColor: '',
    shadowBlur: 0,
    fillRect: noop,
    strokeRect: noop,
    clearRect: noop,
    beginPath: noop,
    closePath: noop,
    moveTo: noop,
    lineTo: noop,
    quadraticCurveTo: noop,
    bezierCurveTo: noop,
    arc: noop,
    ellipse: noop,
    rect: noop,
    fill: noop,
    stroke: noop,
    clip: noop,
    save: noop,
    restore: noop,
    translate: noop,
    rotate: noop,
    scale: noop,
    setLineDash: noop,
    fillText: noop,
    strokeText: noop,
    drawImage: noop,
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
    getImageData: (_x: number, _y: number, w: number, h: number) => ({
      data: new Uint8ClampedArray(Math.max(4, w * h * 4)),
      width: w,
      height: h
    }),
    putImageData: noop,
    createImageData: (w: number, h: number) => ({
      data: new Uint8ClampedArray(Math.max(4, w * h * 4)),
      width: w,
      height: h
    })
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCtx as unknown as never);
}

describe('Toronno Trumping — Intensive Optimization, Poly-Reduction, 32-Song & UX Regression Suite', () => {
  it('bends the Kensing-Tome footway around the shop and wax foundry, including streamed lots', () => {
    stubCanvas2D();
    const world = createToronnoWorld();
    const { data, width, height } = world.liquidMaterial.uniforms.uLots.value.image;
    const distance = (x:number, z:number) => {
      const col = Math.floor((x+360) * width/720);
      const row = Math.floor((z+300) * height/450);
      return data[row * width + col] * DISTANCE_LIMIT / 255;
    };
    const shop = world.bookstoreNodes.find(n => n.spec.id === 'book_kensington')!.spec;
    const foundry = world.colliders.find(b => b.buildingId === 'wax_foundry')!;
    // Spadina’s east pavement used to go straight through both west walls.
    expect(distance(-49.75,shop.z)).toBeLessThan(FOUNDATION);
    expect(distance(foundry.minX, -14)).toBeLessThan(FOUNDATION);
    const gap = distance(foundry.minX - 1.15, -14);
    expect(gap).toBeGreaterThan(FOUNDATION);
    expect(gap).toBeLessThan(CURB_SETBACK);
    for(const b of world.colliders) {
      for(const x of [b.minX,b.maxX]) for(const z of [b.minZ,b.maxZ]) {
        if(Math.abs(x)<359 && z>-299 && z<149 && distance(x,z)>FOUNDATION)
          throw Error('Missing foundation at '+x+','+z);
      }
    }
    const dispose = vi.spyOn(world.liquidMaterial.uniforms.uLots.value, 'dispose');
    world.liquidMaterial.dispose();
    expect(dispose).toHaveBeenCalledOnce();
  });

  it('splits a kerb when a building crosses its middle, on either axis', () => {
    const lot = {minX:-1,maxX:1,minZ:-1,maxZ:1};
    for (const ew of [true,false]) {
      const pieces = trimKerb(-5,5,0,ew,.18,[lot]);
      expect(pieces).toHaveLength(2);
      expect(pieces[0][1]).toBeLessThan(-1 - CURB_SETBACK);
      expect(pieces[1][0]).toBeGreaterThan(1 + CURB_SETBACK);
    }
  });

  it('leaves clear ground under chalk inscriptions and door markers',()=>{
    stubCanvas2D();
    const world=createToronnoWorld();
    const problems:string[]=[];
    const check=(name:string,x:number,z:number,r:number)=>{
      for(const b of world.colliders){
        const dx=Math.max(0,b.minX-x,x-b.maxX),dz=Math.max(0,b.minZ-z,z-b.maxZ);
        if(dx*dx+dz*dz<r*r)problems.push(name+' '+x+','+z+' touches '+JSON.stringify(b));
      }
    };
    for(const n of world.marginaliaNodes)check(n.item.id,n.mesh.position.x,n.mesh.position.z,1.18);
    for(const p of world.doorPortals)check(p.building.id,p.doorX,p.doorZ,1.27);
    for(const n of [...world.bookstoreNodes,...world.produceNodes]){
      const circle=n.mesh.children.find(o=>o.userData.entryCircle)!;
      const pos=circle.getWorldPosition(new THREE.Vector3());
      check(n.spec.id,pos.x,pos.z,1.27);
    }
    expect(problems).toEqual([]);
  });

  it('uploads only the visible part of the tree buffers around Queen’s Park', async () => {
    stubCanvas2D();
    const world=createToronnoWorld();
    world.warmupArea(-20,-34,40);
    await Promise.resolve();
    const trees=world.group.children.filter((node):node is THREE.InstancedMesh=>
      node instanceof THREE.InstancedMesh && node.material.map?.name==='Fissured bark and moonlit leaves' && node.count>0);
    expect(trees.length).toBeGreaterThan(0);
    const island=world.group.getObjectByName('Island pines') as THREE.InstancedMesh;
    const cliffs=world.group.getObjectByName('Escarpment pines') as THREE.InstancedMesh;
    expect(island.geometry).toBe(cliffs.geometry);
    expect(island.material).toBe(cliffs.material);
    const pine=island.material as THREE.MeshLambertMaterial;
    const branches=trees[0].material as THREE.MeshLambertMaterial;
    expect(branches.alphaTest).toBeGreaterThan(0);
    expect(branches.transparent).toBe(false);
    world.setBurnAndDaylight(0,1);
    expect([pine.emissiveIntensity,branches.emissiveIntensity]).toEqual([0,0]);
    world.setBurnAndDaylight(0,0);
    expect([pine.emissiveIntensity,branches.emissiveIntensity]).toEqual([.7,.7]);
    expect(trees.some(tree=>tree.count<tree.instanceMatrix.count)).toBe(true);
    for(const tree of trees) {
      expect(tree.instanceMatrix.usage).toBe(THREE.DynamicDrawUsage);
      expect(tree.instanceMatrix.updateRanges).toEqual([{start:0,count:tree.count*16}]);
    }
    const versions=trees.map(tree=>tree.instanceMatrix.version);
    world.warmupArea(-20,-34,40);
    expect(trees.map(tree=>tree.instanceMatrix.version)).toEqual(versions);
  });

  it('spreads animals across clear inland runs and reserves the waterfront for gulls and three cats',()=>{
    stubCanvas2D();
    const world=createToronnoWorld();
    const quiet:QuietStretch[]=[];
    createRoutes(world,quiet);
    const animals=createAmbientCritters(40,108);
    const birds=createAmbientCrows(16,12);
    distributeWildlife(quiet,animals,birds);
    const waterfront=animals.filter(a=>a.homeZ>=90);
    expect(waterfront.map(a=>a.kind)).toEqual(['cat','cat','cat']);
    const inland=[animals.filter(a=>a.kind==='rat'),animals.filter(a=>a.kind==='cat'&&a.homeZ<90)];
    for(const species of inland) {
      expect(species.some(a=>a.homeX< -225)).toBe(true);
      expect(species.some(a=>a.homeX>225)).toBe(true);
      expect(species.some(a=>a.homeZ< -200)).toBe(true);
    }
    for(let i=0;i<120;i++) updateAmbientCritters(animals,.1,i*.1);
    for(const a of animals){
      const {x,z}=a.group.position;
      expect(world.colliders.some(b=>x>b.minX&&x<b.maxX&&z>b.minZ&&z<b.maxZ)).toBe(false);
      if(a.kind==='rat') {
        const run=a.run!;
        const value=run.eastWest?x:z;
        expect(value).toBeGreaterThanOrEqual(run.start-.001);
        expect(value).toBeLessThanOrEqual(run.end+.001);
      }
    }
    expect(birds.every(b=>b.centerZ<90)).toBe(true);
    const gulls=createShorelineGulls(14);
    expect(gulls.every(b=>b.centerZ>=120)).toBe(true);
    expect(new Set(gulls.map(b=>b.centerX)).size).toBe(14);
  });

  it('restores the rowhouse lancets and slate after daylight', () => {
    stubCanvas2D();
    const world=createToronnoWorld();
    const materials=new Map<string, THREE.MeshLambertMaterial>();
    world.group.traverse(node=>{
      if(node instanceof THREE.InstancedMesh && node.material.map?.name)
        materials.set(node.material.map.name,node.material);
    });
    const walls=materials.get('Victorian lancets')!;
    const blocks=['industrial','limestone','storefront','garment'].map(style=>materials.get('Gothic '+style)!);
    for(const block of blocks) {
      expect(block.emissiveIntensity).toBe(walls.emissiveIntensity);
      expect(block.color.getHex()).toBe(walls.color.getHex());
    }
    expect(materials.get('Moonlit tower windows')!.emissiveIntensity).toBeGreaterThan(.44);
    const roof=materials.get('Moonlit slate')!;
    const night=walls.map;
    expect(night!.image.width).toBe(512);
    expect(roof.map!.colorSpace).toBe(THREE.SRGBColorSpace);
    world.setBurnAndDaylight(0,1);
    expect(walls.map).not.toBe(night);
    expect(roof.emissiveIntensity).toBe(0);
    world.setBurnAndDaylight(0,0);
    expect(walls.map).toBe(night);
    expect(roof.emissiveIntensity).toBeGreaterThan(0);
  });

  it('retains the Tree’s textured pillars and root grain through the daylight transition', () => {
    stubCanvas2D();
    const world = createToronnoWorld();
    const maps = new Map<string, THREE.MeshLambertMaterial>();
    world.treeMonumentGroup.traverse(node => {
      if (!(node instanceof THREE.Mesh)) return;
      const mat = node.material;
      if (mat.map?.name.startsWith('Tree of Life · ')) maps.set(mat.map.name, mat);
    });
    const orbs = world.treeMonumentGroup.getObjectByName('Sephiroth jewels') as THREE.InstancedMesh;
    expect(orbs.count).toBe(10);
    const matrix = new THREE.Matrix4();
    const ray = new THREE.Raycaster();
    world.treeMonumentGroup.updateMatrixWorld(true);
    for (let i=0; i<orbs.count; i++) {
      orbs.getMatrixAt(i, matrix);
      const center = new THREE.Vector3().setFromMatrixPosition(matrix).applyMatrix4(orbs.matrixWorld);
      const radius = 1.65 * matrix.getMaxScaleOnAxis() * orbs.matrixWorld.getMaxScaleOnAxis();
      for (const offset of [-.95, 0, .95]) {
        ray.set(new THREE.Vector3(center.x, center.y + offset * radius, center.z + 2), new THREE.Vector3(0,0,-1));
        const hits = ray.intersectObjects(orbs.parent!.children.filter(obj => obj instanceof THREE.Mesh), false).filter(hit =>
          hit.object instanceof THREE.Mesh && hit.object.material.visible && !hit.object.material.transparent);
        expect(hits[0]?.instanceId).toBe(i);
      }
    }
    const bark = maps.get('Tree of Life · bark')!;
    const roots = maps.get('Tree of Life · roots')!;
    const marble = maps.get('Tree of Life · marble')!;
    expect(bark.map!.source).toBe(roots.map!.source);
    expect(bark.map!.repeat.y).toBeGreaterThan(roots.map!.repeat.y);
    const night = bark.color.getHex();
    world.setBurnAndDaylight(0, 1);
    expect(bark.color.getHex()).not.toBe(night);
    expect(marble.emissiveMap).toBe(marble.map);
    world.setBurnAndDaylight(0, 0);
    expect(bark.color.getHex()).toBe(night);
  });

  it('reaches every live entrance from spawn with Dillon’s collision radius', () => {
    stubCanvas2D();
    const world = createToronnoWorld();
    const lock = world.dillonBookstoreGroup.getObjectByName('Vacant bookstore padlock')!;
    const door = world.dillonBookstoreGroup.getObjectByName('Hinged oak door')!;
    for(const rented of [false,true,false]){
      world.setDreamBookstoreProgress(40,rented,false);
      expect(lock.parent!.visible).toBe(!rented);
      expect(door.parent!.visible).toBe(rented);
    }
    const targets = new Map(world.entrances);
    const walkToAndDo=vi.fn();
    const controller=Object.assign(Object.create(GameSceneController.prototype),{
      world, walkToAndDo, clickWorldPosBuf:new THREE.Vector3(), cinematicTourMode:null, sound:{unlock:vi.fn()}
    });
    expect(world.newsBoxes.length).toBeGreaterThan(30);
    world.newsBoxes.forEach((box,i) => {
      expect(world.canStandHere(box.position.x,box.position.z)).toBe(false);
      expect(world.newsBoxes.slice(i+1).every(b => b.position.distanceTo(box.position) >= 0.9)).toBe(true);
    });
    const sign = world.signpostNodes[1].mesh;
    const label = sign.userData.streetLabel;
    world.setNightSigns(47);
    expect(sign.userData.streetLabel).toBe(label);
    world.setNightSigns(78);
    expect(sign.userData.streetLabel).toContain('YESTERDAY');
    world.setNightSigns(0);
    expect(sign.userData.streetLabel).toBe(label);
    const phone = world.payphoneNodes[0];
    controller.handleObjectClick(phone.mesh);
    controller.interactByLabel('payphone',phone.spot.id);
    expect(walkToAndDo.mock.calls.map(args=>[args[0],args[1],args[4]])).toEqual(
      Array(2).fill([phone.spot.x,phone.spot.z+1.6,phone.spot.z]));
    for(const shop of [...world.bookstoreNodes,...world.produceNodes]) {
      const ring=shop.mesh.children.find(o=>o.userData.entryCircle)!;
      const pos=ring.getWorldPosition(new THREE.Vector3());
      walkToAndDo.mockClear();
      controller.handleObjectClick(ring);
      controller.handleObjectClick(shop.mesh);
      controller.interactByLabel(shop.mesh.userData.interactType,shop.spec.id);
      expect(walkToAndDo.mock.calls.map(args=>args.slice(0,2))).toEqual(Array(3).fill([pos.x,pos.z]));
    }
    expect(targets.size).toBe(world.doorPortals.length + world.bookstoreNodes.length + world.produceNodes.length + 1);
    const scene = Object.assign(Object.create(GameSceneController.prototype), {world});
    for (const spot of THELEMA_MEETUP_BUILDINGS) {
      scene.activeThelemaSpot = spot;
      targets.set(spot.id, scene.getThelemaDoorWorldPos());
    }

    // Half-metre, four-connected flood fill. Obstacles are inflated by the
    // player's 0.42 m radius, so no diagonal corner cutting can pass the test.
    const width=1441, height=877;
    const grid=new Uint8Array(width*height);
    const col=(x:number)=>(x+360)*2, row=(z:number)=>(z+300)*2;
    const index=(x:number,z:number)=>Math.round(col(x))+Math.round(row(z))*width;
    for(const box of [...world.colliders,...world.pedestrianProps]){
      const x0=Math.max(0, Math.ceil(col(box.minX-.42)));
      const x1=Math.min(width-1, Math.floor(col(box.maxX+.42)));
      if(x0>x1) continue;
      for(let j=Math.max(0,Math.ceil(row(box.minZ-.42)));j<=Math.min(height-1,Math.floor(row(box.maxZ+.42)));j++){
        grid.fill(1,j*width+x0,j*width+x1+1);
      }
    }
    const queue=new Int32Array(grid.length);
    let tail=0;
    function visit(id:number){
      if(grid[id]===0){grid[id]=2;queue[tail++]=id;}
    }
    visit(index(PLAYER_START_POS.x,PLAYER_START_POS.z));
    for(let i=0;i<tail;i++){
      const n=queue[i];
      if(n%width>0)visit(n-1);
      if(n%width<width-1)visit(n+1);
      visit(n-width);
      visit(n+width);
    }
    const points=[...targets,...world.marginaliaNodes.map(n=>[n.item.id,n.mesh.position] as const)];
    const blocked:string[]=[];
    for (let i=0;i<points.length;i++){
      const [id,p] = points[i];
      for(const [other,q] of points.slice(i+1)) {
        const d=Math.hypot(p.x-q.x,p.z-q.z);
        if(d<2.5)blocked.push(id+' overlaps '+other+' '+d);
      }
    }
    for(const [id,p] of targets) {
      if(grid[index(p.x,p.z)]!==2)blocked.push(id+' '+JSON.stringify(p));
    }
    console.log('Entrances checked:',targets.size);
    expect(blocked).toEqual([]);
  });

  it('keeps every pedestrian patrol on pavement and clear of every building, prop and entrance', () => {
    stubCanvas2D();
    const world=createToronnoWorld();
    const routes=createRoutes(world);
    console.log('Sidewalk patrols:',routes.length);
    expect(routes.length).toBeGreaterThan(100);
    expect(world.pedestrianProps.length).toBeGreaterThan(200);
    for(const r of routes){
      const x0=r.eastWest?r.start:r.side, x1=r.eastWest?r.end:r.side;
      const z0=r.eastWest?r.side:r.start, z1=r.eastWest?r.side:r.end;
      for(const b of [...world.colliders,...world.pedestrianProps]){
        const gap=Math.max(b.minX-x1,x0-b.maxX,b.minZ-z1,z0-b.maxZ);
        if(gap<.5999)throw Error('Patrol intersects '+JSON.stringify(b));
      }
      for(const p of world.entrances.values()){
        if(Math.max(p.x-x1,x0-p.x,p.z-z1,z0-p.z)<2.07)throw Error('Patrol blocks entrance');
      }
      for(let i=0;i<=12;i++){
        const x=x0+(x1-x0)*i/12,z=z0+(z1-z0)*i/12;
        const curb=Math.min(...STREETS.map(s=>Math.abs((s.axis==='ew'?z:x)-s.coord)-s.width/2));
        if(curb<.6||curb>2.1||isPointOnStreet(x,z))throw Error('Off pavement '+x+','+z);
        if(EW_TRAM_CENTERS.some(c=>Math.abs(z-c)<2.9)||NS_TRAM_CENTERS.some(c=>Math.abs(x-c)<2.9))throw Error('On rails');
      }
    }
  });

  it('keeps a bounded crowd walking on clear pavement around the starting courtyard', () => {
    stubCanvas2D();
    const world = createToronnoWorld();
    const crowd = createPedestrians(world);
    const { x, z } = PLAYER_START_POS;
    crowd.update(0, 0, x, z);
    const visible = crowd.group.children.filter(actor => actor.visible);
    expect(visible.length).toBeGreaterThanOrEqual(5);
    expect(visible.length).toBeLessThanOrEqual(6);
    expect(visible.every(actor => actor.userData.interactType === "pedestrian")).toBe(true);
    const initial = visible.map(actor => actor.position.clone());
    crowd.update(0.1, 0.1, x, z);
    expect(visible.some((actor, index) => !actor.position.equals(initial[index]))).toBe(true);

    for (let frame = 0; frame < 360; frame++) {
      crowd.update(1 / 30, frame / 30, x, z);
      for (const actor of crowd.group.children) {
        if (!actor.visible) continue;
        const { x: px, z: pz } = actor.position;
        expect(isPointOnStreet(px, pz)).toBe(false);
        expect(world.colliders.some(box => px > box.minX && px < box.maxX && pz > box.minZ && pz < box.maxZ))
          .toBe(false);
      }
    }

    crowd.setReducedMotionBudget(true);
    crowd.update(0.25, 12.25, x, z);
    expect(crowd.group.children.filter(actor => actor.visible).length).toBeLessThanOrEqual(5);
    crowd.update(.25, 12.5, 170, -22);
    expect(crowd.group.children.filter(actor => actor.visible).length).toBeLessThanOrEqual(2);
    crowd.dispose();
    expect(crowd.group.children).toHaveLength(0);
  });

  it('enforces strict draw-call, geometry, and material budgets across the full nocturnal world', () => {
    stubCanvas2D();
    const t0 = performance.now();
    const world = createToronnoWorld();
    const lawn=world.group.getObjectByName('Moonlit garden plots') as THREE.Mesh;
    lawn.geometry.computeBoundingBox();
    for(const name of ['Steady lamp pools','Flickering lamp pools']){
      const lights=world.group.getObjectByName(name) as THREE.InstancedMesh;
      const pose=new THREE.Matrix4();
      expect((lights.material as THREE.Material).depthWrite).toBe(false);
      for(let i=0;i<lights.count;i++){
        lights.getMatrixAt(i,pose);
        expect(pose.elements[13]).toBeGreaterThan(lawn.geometry.boundingBox!.max.y+.03);
      }
    }
    const curbs = world.group.getObjectByName('Kerbstones') as THREE.InstancedMesh;
    const transform = new THREE.Matrix4();
    const box = new THREE.Box3();
    curbs.geometry.computeBoundingBox();
    for (let i=0; i<curbs.count; i++) {
      curbs.getMatrixAt(i,transform);
      box.copy(curbs.geometry.boundingBox!).applyMatrix4(transform);
      for(const b of world.colliders) {
        const dx = Math.max(0, b.minX-box.max.x, box.min.x-b.maxX);
        const dz = Math.max(0, b.minZ-box.max.z, box.min.z-b.maxZ);
        if(dx*dx+dz*dz < (CURB_SETBACK-.001)**2)
          throw Error('Kerb intrudes on lot ' + JSON.stringify(b));
      }
      for (const [axis, center] of [['x',-56],['z',24],['z',50],['z',112]] as const) {
        if (box.min[axis] < center+2.2 && box.max[axis] > center-2.2)
          throw Error('Curb intersects track at '+axis+'='+center);
      }
    }
    const critters = createAmbientCritters(12, 16);
    const crows = createAmbientCrows(10, 8);
    const dillon = createDillonAvatar(world.glowTexture);
    const npcs = NPCS.map((n) => createNpcMesh(n, world.glowTexture));
    const wanderers = EXTRA_WANDERERS.map((w) => createWandererMesh(w, world.glowTexture));
    const t1 = performance.now();

    let regularMeshes = 0;
    let instancedMeshes = 0;
    let instancedInstances = 0;
    let lights = 0;
    let totalTriangles = 0;
    let worldRegularMeshes = 0;
    let characterRegularMeshes = 0;
    const geos = new Set<THREE.BufferGeometry>();
    const mats = new Set<THREE.Material>();

    const countSubtree = (obj: THREE.Object3D, isWorld: boolean) => {
      obj.traverse((o) => {
        const anyO = o as unknown as {
          isInstancedMesh?: boolean;
          isMesh?: boolean;
          isLight?: boolean;
          count?: number;
          geometry?: THREE.BufferGeometry;
          material?: THREE.Material | THREE.Material[];
        };
        if (anyO.isInstancedMesh && anyO.geometry) {
          instancedMeshes++;
          instancedInstances += anyO.count ?? 0;
          geos.add(anyO.geometry);
          if (Array.isArray(anyO.material)) anyO.material.forEach((m) => mats.add(m));
          else if (anyO.material) mats.add(anyO.material);
          const idx = anyO.geometry.index
            ? anyO.geometry.index.count / 3
            : (anyO.geometry.attributes.position?.count ?? 0) / 3;
          totalTriangles += idx * (anyO.count ?? 0);
        } else if (anyO.isMesh && anyO.geometry) {
          regularMeshes++;
          if (isWorld) worldRegularMeshes++;
          else characterRegularMeshes++;
          geos.add(anyO.geometry);
          if (Array.isArray(anyO.material)) anyO.material.forEach((m) => mats.add(m));
          else if (anyO.material) mats.add(anyO.material);
          const idx = anyO.geometry.index
            ? anyO.geometry.index.count / 3
            : (anyO.geometry.attributes.position?.count ?? 0) / 3;
          totalTriangles += idx;
        } else if (anyO.isLight) {
          lights++;
        }
      });
    };

    countSubtree(world.group, true);
    countSubtree(dillon.group, false);
    critters.forEach((c) => countSubtree(c.group, false));
    crows.forEach((c) => countSubtree(c.group, false));
    npcs.forEach((n) => countSubtree(n.group, false));
    wanderers.forEach((w) => countSubtree(w.group, false));

    const stats = {
      buildMs: Math.round(t1 - t0),
      worldRegularMeshes,
      characterRegularMeshes,
      regularMeshes,
      instancedMeshes,
      instancedInstances,
      estimatedDrawCalls: regularMeshes + instancedMeshes,
      uniqueGeometries: geos.size,
      uniqueMaterials: mats.size,
      lights,
      totalTriangles: Math.round(totalTriangles)
    };
    console.log('[3D PERF PROFILE]', JSON.stringify(stats));

    // Hard optimization regression gates (down from 2116 draw calls, 1422 geos, 463 mats!)
    expect(worldRegularMeshes).toBeLessThanOrEqual(520);
    expect(stats.estimatedDrawCalls).toBeLessThanOrEqual(1050);
    expect(stats.uniqueGeometries).toBeLessThanOrEqual(700);
    expect(stats.uniqueMaterials).toBeLessThanOrEqual(320);
    expect(stats.lights).toBeLessThanOrEqual(3);
  });

  it('reduces ONLY high-poly models while leaving already low-poly imports untouched, and tints acolyte_wizard obsidian-black', () => {
    // 1. All user-requested Fab.com slots exist
    expect(MODEL_SLOT_PATHS.dillon).toBe('/models/dillon.glb');
    expect(MODEL_SLOT_PATHS.acolyte_wizard).toBe('/models/acolyte_wizard.glb');
    expect(MODEL_SLOT_PATHS.crow).toBe('/models/crow.glb');
    expect(MODEL_SLOT_PATHS.mouse).toBe('/models/mouse.glb');
    expect(MODEL_SLOT_PATHS.cat).toBe('/models/cat.glb');
    expect(MODEL_SLOT_PATHS.npc_countess).toBe('/models/npc_countess.glb');
    expect(MODEL_SLOT_PATHS.citadel_tower).toBe('/models/citadel_tower.glb');

    // 2. Low-poly model (128 tris <= 1800 budget) MUST NOT be decimated!
    const lowPolyRoot = new THREE.Group();
    const lowGeo = new THREE.SphereGeometry(1, 8, 8);
    const lowMesh = new THREE.Mesh(lowGeo, new THREE.MeshStandardMaterial({ color: 0x8899aa }));
    lowPolyRoot.add(lowMesh);
    const lowBefore = countModelTriangles(lowPolyRoot);
    optimizeLoadedModel(lowPolyRoot, { maxTriangles: 1800, maxTextureSize: 256 });
    expect(countModelTriangles(lowPolyRoot)).toBe(lowBefore);

    // 3. High-poly model (~3000 tris > 800 budget) MUST be decimated & black-acolyte tinted!
    const highPolyRoot = new THREE.Group();
    const highGeo = new THREE.SphereGeometry(1, 40, 40);
    const brightWizardMat = new THREE.MeshStandardMaterial({ color: 0x3377ff, roughness: 0.3 });
    const highMesh = new THREE.Mesh(highGeo, brightWizardMat);
    highPolyRoot.add(highMesh);
    const highBefore = countModelTriangles(highPolyRoot);
    expect(highBefore).toBeGreaterThan(2500);

    optimizeLoadedModel(highPolyRoot, {
      maxTriangles: 800,
      maxTextureSize: 512,
      tintMode: 'black_acolyte'
    });
    const highAfter = countModelTriangles(highPolyRoot);
    expect(highAfter).toBeLessThan(highBefore);
    expect(highAfter).toBeLessThanOrEqual(1100);

    // Verify obsidian-black acolyte tint applied
    const shadedMat = highMesh.material as THREE.MeshStandardMaterial;
    expect(shadedMat.color.r).toBeLessThan(0.15);
    expect(shadedMat.color.g).toBeLessThan(0.15);
    expect(shadedMat.color.b).toBeLessThan(0.18);
    expect(shadedMat.roughness).toBeGreaterThanOrEqual(0.72);
  });

  it('ships 32 distinct full-length 32-bar guitar songs and 6 indoor ballads with zero forbidden terms', () => {
    expect(STREET_SONGS.length).toBeGreaterThanOrEqual(32);
    expect(INDOOR_BALLADS.length).toBeGreaterThanOrEqual(6);
    const ids = new Set(STREET_SONGS.map((s) => s.id));
    expect(ids.size).toBe(STREET_SONGS.length);
    for (const song of STREET_SONGS) {
      expect(flattenSongBars(song.sections).length).toBe(32);
      expect(song.name).not.toMatch(/Toronto|OpenStreetMap|\bSy\b/i);
      expect(song.subtitle).not.toMatch(/Toronto|OpenStreetMap|\bSy\b/i);
    }
  });

  it('routes poultry pickups to dedicated bottom-left .pickup-stack (NOT top-right .toast-stack), provides 5-chapter tutorial, and tabs NPC ritual view', () => {
    document.body.innerHTML = '<div id="ui-root"></div>';
    const root = document.querySelector<HTMLElement>('#ui-root')!;
    const store = new GameStore();
    store.resetGame();
    store.state.phase = 'exploring_night';
    store.state.totalStepsInBlood = 12;

    const fakeScene = {
      setPlayerPosition: vi.fn(),
      enterBuilding: vi.fn(),
      exitBuilding: vi.fn(),
      syncProgressVisuals: vi.fn(),
      triggerBurningFinale: vi.fn(),
      cancelBurningFinale: vi.fn(),
      setLowPerformanceMode: vi.fn(),
      getFps: () => 60,
      getActiveThelemaSpot: () => null,
      walkToWorldPoint: vi.fn()
    } as unknown as GameSceneController;
    const fakeSound = {
      unlock: vi.fn(),
      setVolumes: vi.fn(),
      setMode: vi.fn(),
      playDisbarPing: vi.fn(),
      playTarotUnlocked: vi.fn(),
      playTreeErupt: vi.fn(),
      playBookstoreSigh: vi.fn(),
      playBeerClink: vi.fn(),
      playImmaculateLadyCandle: vi.fn(),
      cycleStreetMood: () => 'Nocturne',
      prevStreetMood: () => 'Nocturne',
      getCurrentStreetMood: () => 'Nocturne',
      getCurrentSongSummary: () => ({
        title: 'Queen West Crimson Nocturne',
        subtitle: 'Nylon Guitar & Cello',
        section: 'Verse',
        trackIndex: 1,
        totalTracks: 32
      })
    } as unknown as SoundEngine;

    const ui = new GameUI(root, store, fakeScene, fakeSound);
    ui.render();

    // 1. Poultry pickup appears in .pickup-stack (bottom-left), NOT .toast-stack (top-right events)!
    store.collectWorldItem('chicken_drumstick_malkuth@0', 'chicken_drumstick_malkuth');
    const pickupStack = document.querySelector('.pickup-stack')!;
    const toastStack = document.querySelector('.toast-stack')!;
    expect(pickupStack.textContent).toContain('Unfeathered Poultry');
    expect(toastStack.textContent).not.toContain('Unfeathered Poultry');

    // 2. Interactive Tutorial Tracker appears after step 1 & Fixed-Size Multi-Tab Guide opens cleanly
    expect(root.querySelector('#tutorial-tracker')).not.toBeNull();
    (root.querySelector('[data-action="open-tutorial"]') as HTMLButtonElement).click();
    expect(root.textContent).toContain('Toronno Field Guide');
    expect(root.textContent).toContain('How to Play');
    (root.querySelector('[data-action="tutorial-tab"][data-tab="people"]') as HTMLButtonElement).click();
    expect(root.textContent).toContain('People Met');
    (root.querySelector('[data-action="close-modal"]') as HTMLButtonElement).click();

    // 3. Compact Tabbed NPC Ritual View (Riddle & Choice vs Notes & Hint)
    ui.openNpc(NPCS[0].id);
    (root.querySelector('[data-action="npc-stage"][data-stage="cards"]') as HTMLButtonElement).click();
    const firstCardBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-select-quest"]');
    firstCardBtn?.click();
    const beginBtn = root.querySelector<HTMLButtonElement>('[data-action="npc-stage"][data-stage="ritual"]');
    if (beginBtn) {
      beginBtn.click();
      expect(root.querySelector('[data-action="npc-ritual-tab"][data-tab="riddle"]')).not.toBeNull();
      expect(root.querySelector('[data-action="npc-ritual-tab"][data-tab="clues"]')).not.toBeNull();
      (root.querySelector('[data-action="npc-ritual-tab"][data-tab="clues"]') as HTMLButtonElement).click();
      expect(root.textContent).toContain('Message Coalbucket for a Hint');
    }
  });

  it('verifies all 29 GLB models, 12 gothic/marble textures, 64 subtle eerie SFX, and 16 CC0 guitar stems exist and are valid compacted binaries', () => {
    const rootDir = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));
    const publicDir = path.join(rootDir, 'public');

    // 1. All active ModelRegistry GLB assets (excluding optional cat_1/cat_2 aliases) exist & start with binary glTF magic
    const requiredSlots = Object.entries(MODEL_SLOT_PATHS).filter(
      ([slot]) => slot !== 'cat_1' && slot !== 'cat_2'
    );
    expect(requiredSlots.length).toBeGreaterThanOrEqual(29);
    for (const [slot, relUrl] of requiredSlots) {
      const fullPath = path.join(publicDir, relUrl.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing GLB for slot "${slot}": ${fullPath}`).toBe(true);
      const buf = fs.readFileSync(fullPath);
      expect(buf.byteLength).toBeGreaterThan(2500);
      expect(buf.subarray(0, 4).toString('ascii')).toBe('glTF');
    }

    // 2. All 9 ArchiveTextures gothic maps + 3 Black Marble PBR maps exist & are valid JPEGs (0xFFD8)
    const archDir = path.join(publicDir, 'textures/archivetextures');
    const archFiles = fs.readdirSync(archDir).filter((f: string) => f.endsWith('.jpg'));
    expect(archFiles.length).toBeGreaterThanOrEqual(9);
    for (const f of archFiles) {
      const buf = fs.readFileSync(path.join(archDir, f));
      expect(buf[0]).toBe(0xff);
      expect(buf[1]).toBe(0xd8);
      expect(buf.byteLength).toBeLessThan(120 * 1024);
    }
    const marbleDir = path.join(publicDir, 'textures/user/black_marble_tiles');
    for (const f of ['color.jpg', 'normal.jpg', 'roughness.jpg']) {
      const buf = fs.readFileSync(path.join(marbleDir, f));
      expect(buf[0]).toBe(0xff);
      expect(buf[1]).toBe(0xd8);
    }

    // 3. All 64 subtle eerie SFX clips (40 CC0 + 24 Freesound) exist on disk and are compact
    const allClips = Object.values(EERIE_SFX_CATALOG).flat();
    expect(allClips.length).toBeGreaterThanOrEqual(64);
    for (const clip of allClips) {
      const rel = clip.url ? clip.url.replace(/^\//, '') : `sfx/eerie/${clip.file}`;
      const fullPath = path.join(publicDir, rel);
      expect(fs.existsSync(fullPath), `Missing SFX clip: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(1500);
      expect(stat.size).toBeLessThan(95 * 1024);
    }

    // 4. All 16 CC0 guitar sample stems exist on disk and are compact (< 220 KB each)
    expect(GUITAR_SAMPLE_TRACKS.length).toBeGreaterThanOrEqual(16);
    for (const track of GUITAR_SAMPLE_TRACKS) {
      const fullPath = path.join(publicDir, track.url.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing guitar sample: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(20000);
      expect(stat.size).toBeLessThan(220 * 1024);
    }
  });

  it('provides wet cobblestone + viscous blood shader uniforms, clean non-technical preloader with deferred interiors, and multi-tier low-end graphics options', () => {
    // 1. Cobblestone + Wading Blood shader uniforms
    const liquidMat = createRedLiquidMaterial();
    expect(liquidMat.uniforms.uCobbleTex).toBeDefined();
    expect(liquidMat.uniforms.uQuality).toBeDefined();
    expect(liquidMat.uniforms.uPlayerPos).toBeDefined();
    expect(liquidMat.uniforms.uRipplePos).toBeDefined();
    expect(liquidMat.uniforms.uRippleAge).toBeDefined();

    // 2. Clean preloader (strictly excludes deferred interior models and explains no technical internals)
    for (const deferred of DEFERRED_INTERIOR_SLOTS) {
      expect(ESSENTIAL_PRELOAD_SLOTS).not.toContain(deferred);
    }
    const rootDir = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));
    const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    expect(indexHtml).toContain('id="preloader-overlay"');
    expect(indexHtml).not.toMatch(/deferring|preloading/i);

    // 3. Multi-tier Low-End Graphics Options in Settings modal
    document.body.innerHTML = '<div id="ui-root"></div>';
    const root = document.querySelector<HTMLElement>('#ui-root')!;
    const store = new GameStore();
    store.resetGame();
    store.state.phase = 'exploring_night';
    const applyGraphicsQuality = vi.fn();
    const fakeScene = {
      setPlayerPosition: vi.fn(),
      enterBuilding: vi.fn(),
      exitBuilding: vi.fn(),
      syncProgressVisuals: vi.fn(),
      triggerBurningFinale: vi.fn(),
      cancelBurningFinale: vi.fn(),
      setLowPerformanceMode: vi.fn(),
      applyGraphicsQuality,
      getFps: () => 60,
      getActiveThelemaSpot: () => null,
      walkToWorldPoint: vi.fn()
    } as unknown as GameSceneController;
    const fakeSound = {
      unlock: vi.fn(),
      setVolumes: vi.fn(),
      setMode: vi.fn(),
      playDisbarPing: vi.fn(),
      playTarotUnlocked: vi.fn(),
      playTreeErupt: vi.fn(),
      playBookstoreSigh: vi.fn(),
      playBeerClink: vi.fn(),
      playImmaculateLadyCandle: vi.fn(),
      cycleStreetMood: () => 'Nocturne',
      prevStreetMood: () => 'Nocturne',
      getCurrentStreetMood: () => 'Nocturne',
      getCurrentSongSummary: () => ({
        title: 'Queen West Crimson Nocturne',
        subtitle: 'Nylon Guitar & Cello',
        section: 'Verse',
        trackIndex: 1,
        totalTracks: 32
      })
    } as unknown as SoundEngine;

    const ui = new GameUI(root, store, fakeScene, fakeSound);
    ui.render();
    (root.querySelector('[data-action="open-settings"]') as HTMLButtonElement).click();
    expect(root.querySelector('[data-action="graphics-preset"][data-preset="low-end"]')).not.toBeNull();
    expect(root.querySelector('[data-action="graphics-preset"][data-preset="balanced"]')).not.toBeNull();
    expect(root.querySelector('[data-action="graphics-preset"][data-preset="high-gothic"]')).not.toBeNull();

    (root.querySelector('[data-action="graphics-preset"][data-preset="low-end"]') as HTMLButtonElement).click();
    expect(store.state.settings.textureQuality).toBe('low');
    expect(store.state.settings.detailQuality).toBe('low');
    expect(applyGraphicsQuality).toHaveBeenCalledWith('low', 'low');

    (root.querySelector('[data-action="graphics-preset"][data-preset="high-gothic"]') as HTMLButtonElement).click();
    expect(store.state.settings.textureQuality).toBe('high');
    expect(applyGraphicsQuality).toHaveBeenCalledWith('high', 'high');
  });
});

it('keeps every streamed crown and border pine outside building footprints',async()=>{
  stubCanvas2D();
  const world=createToronnoWorld();
  const seen=new Set<string>();
  const pose=new THREE.Matrix4(),point=new THREE.Vector3();
  const clashes:string[]=[];
  for(let x=-320;x<=320;x+=160) for(let z=-240;z<=240;z+=120){
    world.warmupArea(x,z,125);
    await Promise.resolve();
    world.group.traverse(o=>{
      if(!(o instanceof THREE.InstancedMesh)) return;
      if(o.material.map?.name!=='Fissured bark and moonlit leaves' && !o.name.endsWith('pines')) return;
      const pos=o.geometry.attributes.position;
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,pose);
        const id=o.uuid+pose.elements[12]+','+pose.elements[14];
        if(seen.has(id)) continue;
        seen.add(id);
        const bounds=new THREE.Box3();
        for(let v=0;v<pos.count;v++) bounds.expandByPoint(point.fromBufferAttribute(pos,v).applyMatrix4(pose));
        if(world.colliders.some(b=>bounds.max.x+.8>b.minX && bounds.min.x-.8<b.maxX &&
          bounds.max.z+.8>b.minZ && bounds.min.z-.8<b.maxZ)) clashes.push(id);
      }
    });
  }
  expect(seen.size).toBeGreaterThan(220);
  expect(clashes).toEqual([]);
});
