// @vitest-environment jsdom
import {afterEach,expect,it,vi} from 'vitest';
import * as THREE from 'three';
import {createToronnoWorld} from '../src/scene/ToronnoWorld';
import {createInteriorScene} from '../src/scene/InteriorScene';
import {EW_TRAM_CENTERS,NS_TRAM_CENTERS} from '../src/scene/TramRails';
import * as models from '../src/scene/ModelRegistry';
import {BUILDINGS} from '../src/data/worldMap';

afterEach(()=>vi.restoreAllMocks());

it('keeps street fixtures and their lights together and clear of buildings, thresholds and trains',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const world=createToronnoWorld();
  const deck=world.group.getObjectByName('Cedar boardwalk') as THREE.Mesh<THREE.BoxGeometry,THREE.MeshLambertMaterial>;
  const deckY=deck.position.y+deck.geometry.parameters.height/2;
  expect(deckY).toBeCloseTo(.45);
  expect(deck.material.isMeshLambertMaterial).toBe(true);
  const pierLights=world.group.getObjectByName('Pier torch pools') as THREE.InstancedMesh;
  expect(pierLights.count).toBe(30);
  const lightPose=new THREE.Matrix4();
  for(let i=0;i<pierLights.count;i++){
    pierLights.getMatrixAt(i,lightPose);
    expect(lightPose.elements[13]).toBeGreaterThan(deckY);
    expect(lightPose.elements[14]).toBeCloseTo(152.5);
  }
  let deckPools=0;
  const clashes:string[]=[];
  world.colliders.forEach((a,i)=>{
    for(let j=0;j<i;j++){
      const b=world.colliders[j];
      if(a.maxX>b.minX && a.minX<b.maxX && a.maxZ>b.minZ && a.minZ<b.maxZ)
        clashes.push([a.buildingId??i,b.buildingId??j,a.minX,a.minZ,b.minX,b.minZ].join(','));
    }
  });
  expect(clashes).toEqual([]);
  const flames=world.group.getObjectByName('Wayside candle flames') as THREE.InstancedMesh;
  const pose=new THREE.Matrix4();
  const poles=world.group.getObjectByName('Street sign posts') as THREE.InstancedMesh;
  expect(poles.count).toBe(world.signpostNodes.length);
  world.signpostNodes.forEach(({mesh},i)=>{
    poles.getMatrixAt(i,pose);
    const top=pose.elements[13]+(poles.geometry as THREE.CylinderGeometry).parameters.height/2;
    const plaque=mesh.children[0] as THREE.Mesh<THREE.BoxGeometry>;
    expect(top).toBeCloseTo(plaque.position.y-plaque.geometry.parameters.height/2);
  });
  for(const [name,radius] of [['Streetlamp mantles',.45],['Wayside candle halos',.36]] as const) {
    const lights=world.group.getObjectByName(name) as THREE.Points;
    const pos=lights.geometry.attributes.position;
    expect(pos.count).toBeGreaterThan(radius===.45?380:100);
    if(radius===.45) {
      const lamps=new Set(Array.from({length:pos.count},(_,i)=>pos.getX(i)+','+pos.getZ(i)));
      expect(pos.count).toBeGreaterThan(450);
      const pools=new Set<string>();
      for(const id of ['Steady lamp pools','Flickering lamp pools']){
        const mesh=world.group.getObjectByName(id) as THREE.InstancedMesh;
        for(let i=0;i<mesh.count;i++){
          mesh.getMatrixAt(i,pose);
          if(pose.elements[14]===134.5){
            expect(pose.elements[13]).toBeGreaterThan(deckY);
            deckPools++;
          }
          const key=pose.elements[12]+','+pose.elements[14];
          expect(lamps.has(key)).toBe(true);
          pools.add(key);
        }
      }
      expect(deckPools).toBeGreaterThan(10);
      expect(pools.size).toBeGreaterThan(pos.count*.85);
    } else expect(flames.count).toBe(pos.count);
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i),z=pos.getZ(i);
      const center=world.pedestrianProps.find(b=>Math.abs((b.minX+b.maxX)/2-x)<.001 &&
        Math.abs((b.minZ+b.maxZ)/2-z)<.001 && Math.abs(b.maxX-b.minX-2*radius)<.001);
      expect(center,name+' at '+x+','+z).toBeDefined();
      expect(world.colliders.some(b=>x+radius>b.minX && x-radius<b.maxX && z+radius>b.minZ && z-radius<b.maxZ)).toBe(false);
      expect(EW_TRAM_CENTERS.some(v=>Math.abs(v-z)<2.199)).toBe(false);
      expect(NS_TRAM_CENTERS.some(v=>Math.abs(v-x)<2.199)).toBe(false);
      expect([...world.entrances.values()].some(p=>Math.hypot(x-p.x,z-p.z)<1.449+radius)).toBe(false);
      if(radius===.36) {
        flames.getMatrixAt(i,pose);
        expect(pose.elements[12]).toBeCloseTo(x);
        expect(pose.elements[13]+.06).toBeCloseTo(pos.getY(i));
        expect(pose.elements[14]).toBeCloseTo(z);
      }
    }
  }
});

it('uses short prop candles rather than floor stands on a suspended chandelier',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const attach=vi.spyOn(models,'tryAttachGlbModel').mockResolvedValue(null);
  const glow=new THREE.Texture();
  const room=createInteriorScene(BUILDINGS.find(b=>b.interiorTheme==='shop')!,[],[],glow);
  const suspended=attach.mock.calls.filter(([slot,group])=>slot.startsWith('candle') && group.position.y===.04);
  expect(suspended).toHaveLength(6);
  for(const [slot,,opts] of suspended) {
    expect(slot).not.toBe('candle_var_3');
    expect(opts.targetHeight).toBeLessThan(.45);
  }
  room.dispose();
  glow.dispose();
});

it('fits the custom Royal York, wings and dormers within its landmark lot', async () => {
  const {royalYork} = await import('../src/scene/RoyalYork');
  const mat = () => new THREE.MeshBasicMaterial();
  const hotel = royalYork(12.5,5.8,22,mat(),mat(),mat(),mat());
  const bounds = new THREE.Box3().setFromObject(hotel);
  expect(bounds.max.y).toBeCloseTo(22);
  expect(bounds.min.y).toBeCloseTo(0);
  expect(Math.max(-bounds.min.x,bounds.max.x)).toBeLessThanOrEqual(6.25);
  expect(Math.max(-bounds.min.z,bounds.max.z)).toBeLessThanOrEqual(2.9);
  expect(hotel.children.length).toBe(4);
});
