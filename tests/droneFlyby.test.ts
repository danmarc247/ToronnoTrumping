import { expect, it } from 'vitest';
import * as THREE from 'three';
import { districtRoofGeometry } from '../src/scene/ToronnoWorld';
import { flybyChance, placeDrone, flightDuration, droneThoughts } from '../src/scene/DroneFlyby';

it('keeps all four roof corners over rectangular district walls', () => {
  for (const ratio of [0,.38,.66]) {
    const roof = districtRoofGeometry(ratio).scale(14,3,7);
    const p = roof.attributes.position;
    const corners = new Set<string>();
    for (let i=0;i<p.count;i++) {
      if (p.getY(i)>0 || Math.abs(p.getX(i))<.01) continue;
      expect(Math.abs(p.getX(i))).toBeCloseTo(7);
      expect(Math.abs(p.getZ(i))).toBeCloseTo(3.5);
      corners.add([Math.sign(p.getX(i)),Math.sign(p.getZ(i))].join());
    }
    expect(corners.size).toBe(4);
    roof.dispose();
  }
});

it('keeps the drones separated for two orbits and then climbs out of sight', () => {
  expect(droneThoughts).toHaveLength(5);
  expect(flybyChance(0,120)).toBeGreaterThan(flybyChance(0,0));
  expect(flybyChance(-310,0)).toBeGreaterThan(flybyChance(0,0));
  const fleet = Array.from({length:3},()=>new THREE.Object3D());
  for (const direction of [-1,1]) {
    let angle = 0;
    for (let i=0;i<=38;i++) {
      fleet.forEach((d,j)=>placeDrone(d,.6+i*.1,j,direction));
      if (!i) angle=fleet[0].rotation.y;
      for(const d of fleet) expect(d.position.y).toBeGreaterThan(3);
      expect(fleet[0].position.distanceTo(fleet[1].position)).toBeGreaterThan(2);
    }
    expect(Math.abs(fleet[0].rotation.y-angle)).toBeCloseTo(Math.PI*4);
    placeDrone(fleet[0],flightDuration,0,direction);
    expect(fleet[0].position.y).toBeGreaterThan(40);
    expect(fleet[0].scale.x).toBeCloseTo(0);
  }
});
