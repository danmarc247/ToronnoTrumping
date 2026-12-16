// @vitest-environment jsdom
import {expect, it, vi} from 'vitest';
import * as THREE from 'three';
import {createToronnoWorld} from '../src/scene/ToronnoWorld';
import {THELEMA_MEETUP_BUILDINGS} from '../src/data/thelemaQuarrelLines';
import {NPCS} from '../src/data/npcs';
import {walkSurfaceY as surface} from '../src/scene/WalkSurface';
import {ORDO, getBuildingDoorPosition} from '../src/data/worldMap';

it('keeps every rotating lodge clear of permanent buildings and the gallery approach clear of candles',()=>{
  vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(null);
  const world = createToronnoWorld();
  for (const t of THELEMA_MEETUP_BUILDINGS) {
    world.setThelemaGathering(t.x,t.z,true,t.doorSide);
    world.thelemaGroup.updateWorldMatrix(true,true);
    const box = new THREE.Box3().setFromObject(world.thelemaGroup.children[0],true).expandByScalar(.3);
    expect(world.colliders.filter(c => c.minX < box.max.x && c.maxX > box.min.x &&
      c.minZ < box.max.z && c.maxZ > box.min.z), t.id).toEqual([]);
  }
  const door = getBuildingDoorPosition(ORDO);
  const candles = world.group.getObjectByName('Wayside candle halos') as THREE.Points;
  const positions = candles.geometry.getAttribute('position');
  for(let i=0;i<positions.count;i++){
    expect(Math.abs(positions.getX(i)-door.x)>=2.6 || Math.abs(positions.getZ(i)-door.z)>=4).toBe(true);
  }
  vi.restoreAllMocks();
});

it('puts the Silent Busker on top of the plinth throughout his local walk',()=>{
  const busker = NPCS.find(n=>n.id==='npc_kether_child')!;
  for (let i=0;i<64;i++){
    const t=i*Math.PI/32;
    expect(surface(busker.x+1.45*Math.sin(t),busker.z+.61*Math.sin(2*t))).toBeCloseTo(.7);
  }
  expect(surface(-20,-25)).toBeCloseTo(.7/1.5);
  expect(surface(-20,-23)).toBe(0);
});
