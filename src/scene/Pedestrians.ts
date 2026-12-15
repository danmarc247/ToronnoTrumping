import * as THREE from 'three';
import { EW_TRAM_CENTERS, NS_TRAM_CENTERS } from './TramRails';
import { FOUNDATION } from './Sidewalks';
import { THELEMA_MEETUP_BUILDINGS } from '../data/thelemaQuarrelLines';
import { PLAYER_START_POS, STREETS } from '../data/worldMap';
import { detectBrowserEngine } from './BrowserEngineProfile';
import { makeActor, type GothicActor } from './GothicActor';
import type { ColliderBox, ToronnoWorldHandle } from './ToronnoWorld';

type Span = [start: number, end: number];
type Route = {
  eastWest: boolean;
  side: number;
  start: number;
  end: number;
  speed: number;
  phase: number;
  x: number;
  z: number;
  heading: number;
  walking: boolean;
  distance: number;
  actor?: GothicActor;
};

const WALKER_CLEARANCE = 0.6;
const VIEW_DISTANCE = 36;
const ACCENTS = [0xb78855, 0x886ca2, 0x788d81, 0xae575e, 0x7294a4, 0xc3a777];
const HATS = [undefined, 'hood', undefined, 'tophat', undefined, 'pointed'];
const GENDERS = ['male', 'female', 'neutral'] as const;

export type QuietStretch = Pick<Route,'x'|'z'|'side'|'start'|'end'|'eastWest'>;
export function createRoutes(world: Pick<ToronnoWorldHandle,'colliders'|'pedestrianProps'|'entrances'>,
  quiet?:QuietStretch[]): Route[] {
  // Subtract entire swept corridors, including both turnarounds. The padding
  // accounts for the shader's half-metre foundation samples and the actor's arms.
  const obstacles: ColliderBox[] = [];
  function reserve(x:number,z:number,r:number) {
    obstacles.push({minX:x-r,maxX:x+r,minZ:z-r,maxZ:z+r});
  }
  for(const b of world.colliders) {
    const margin=FOUNDATION+.24;
    obstacles.push({minX:b.minX-margin,maxX:b.maxX+margin,minZ:b.minZ-margin,maxZ:b.maxZ+margin});
  }
  obstacles.push(...world.pedestrianProps);
  for(const marker of world.entrances.values()) reserve(marker.x,marker.z,1.48);
  for(const spot of THELEMA_MEETUP_BUILDINGS) reserve(spot.x,spot.z,7);
  reserve(-20,-34,21);
  reserve(-96,24,20);
  reserve(82,-24,18);
  const lanes: Route[][] = [];
  let seed = 75221;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  }

  for (const street of STREETS) {
    const eastWest = street.axis === 'ew';
    for (const direction of [-1, 1]) {
      const side = street.coord + direction * (street.width / 2 + 1.35);
      const blocked: Span[] = [];
      for (const crossing of STREETS) {
        if (crossing.axis === street.axis) continue;
        const clearance = crossing.width / 2 + 1.65;
        blocked.push([crossing.coord - clearance, crossing.coord + clearance]);
      }
      // The ground shader uses continuous street axes, including the rail extensions.
      const parallel = eastWest ? EW_TRAM_CENTERS : NS_TRAM_CENTERS;
      if (parallel.some(center => Math.abs(center - side) < 3)) continue;
      for(const center of eastWest ? NS_TRAM_CENTERS : EW_TRAM_CENTERS) blocked.push([center-3,center+3]);
      if (eastWest && (side < -283 || side > 132)) continue;
      if (!eastWest && Math.abs(side) > 343) continue;
      for (const box of obstacles) {
        const [low, high] = eastWest ? [box.minZ, box.maxZ] : [box.minX, box.maxX];
        if (side < low - WALKER_CLEARANCE || side > high + WALKER_CLEARANCE) continue;
        const [start, end] = eastWest ? [box.minX, box.maxX] : [box.minZ, box.maxZ];
        blocked.push([start - WALKER_CLEARANCE, end + WALKER_CLEARANCE]);
      }
      blocked.sort((a, b) => a[0] - b[0]);
      const routes: Route[] = [];
      lanes.push(routes);
      let cursor = Math.max(street.start + 2, eastWest ? -343 : -283);
      for (const [start, end] of [...blocked, [street.end - 2, street.end - 2] as Span]) {
        const limit = Math.min(start, street.end - 2);
        if (limit - cursor >= 3.2) {
          const center = (cursor + limit) / 2;
          const radius = Math.min((limit - cursor) / 2, 1.6 + random() * 0.9);
          routes.push({
            eastWest, side,
            start: center - radius,
            end: center + radius,
            speed: 0.78 + random() * 0.52,
            phase: random(),
            x: eastWest ? center : side,
            z: eastWest ? side : center,
            heading: 0,
            walking: false,
            distance: Infinity
          });
        }
        cursor = Math.max(cursor, end);
      }
    }
  }

  const startDistance = (route: Route) =>
    Math.hypot(route.x - PLAYER_START_POS.x, route.z - PLAYER_START_POS.z);
  const local = lanes.flat().filter(route => startDistance(route) < 27);
  local.sort((a, b) => startDistance(a) - startDistance(b));
  const routes = local.slice(0, 8);
  for (const lane of lanes) {
    const outer = lane.filter(route => startDistance(route) >= VIEW_DISTANCE + 11);
    const count = Math.min(3, outer.length);
    for (let i = 0; i < count; i++) {
      routes.push(outer[Math.floor((i + 0.2 + random() * 0.6) * outer.length / count)]);
    }
  }
  if(quiet) {
    const busy=new Set(routes);
    for(const lane of lanes) for(const stretch of lane) if(!busy.has(stretch)) quiet.push(stretch);
  }
  return routes;
}

function positionRoute(route: Route, elapsed: number) {
  const length = route.end - route.start;
  const walkTime = length / route.speed;
  const farPause = 1.7 + route.phase * 1.6;
  const nearPause = 2.8 - route.phase * 1.1 + (1.3 - route.speed);
  const halfCycle = walkTime + farPause;
  const cycle = halfCycle + walkTime + nearPause;
  const phase = (elapsed + route.phase * cycle) % cycle;
  const forward = phase < halfCycle;
  const timeOnLeg = forward ? phase : phase - halfCycle;
  const progress = Math.min(1, timeOnLeg / walkTime);
  const across = route.start + length * (forward ? progress : 1 - progress);
  route.x = route.eastWest ? across : route.side;
  route.z = route.eastWest ? route.side : across;
  route.walking = timeOnLeg < walkTime;

  const forwardHeading = route.eastWest ? Math.PI / 2 : 0;
  route.heading = forwardHeading + (forward ? 0 : Math.PI);
  if (!route.walking) {
    const pauseProgress = (timeOnLeg - walkTime) / (forward ? farPause : nearPause);
    const turnProgress = Math.max(0, (pauseProgress - 0.48) / 0.52);
    const easedTurn = turnProgress ** 2 * (3 - 2 * turnProgress);
    // Glance to the side before turning back along the same stretch of pavement.
    const glance = 0.42 * Math.sin(Math.PI * 2 * pauseProgress) * (1 - turnProgress);
    route.heading += (route.phase < 0.5 ? -1 : 1) * (Math.PI * easedTurn + glance);
  }
}

function overlaps(x: number, z: number, box: ColliderBox) {
  return x > box.minX - WALKER_CLEARANCE && x < box.maxX + WALKER_CLEARANCE
    && z > box.minZ - WALKER_CLEARANCE && z < box.maxZ + WALKER_CLEARANCE;
}

export function createPedestrians(world: ToronnoWorldHandle, quiet?:QuietStretch[]) {
  const group = new THREE.Group();
  group.name = 'Ambient pedestrians';
  const routes = createRoutes(world,quiet);
  const actors: GothicActor[] = [];
  const available: GothicActor[] = [];
  let active: Route[] = [];
  let elapsed = 0;
  let nextSelection = 0;
  let reducedBudget = detectBrowserEngine() === 'firefox';

  function acquireActor() {
    const free = available.pop();
    if (free) return free;
    const index = actors.length;
    const actor = makeActor({
      id: `townsperson-${index}`,
      gender: GENDERS[index % GENDERS.length],
      accent: ACCENTS[index % ACCENTS.length],
      hat: HATS[index % HATS.length]
    });
    actor.mesh.scale.setScalar(0.87 + (index * 7 % 13) / 100);
    actor.mesh.userData.interactType = 'pedestrian';
    actor.mesh.userData.voice = 'townsperson-' + index;
    actors.push(actor);
    group.add(actor.mesh);
    return actor;
  }

  return {
    group,
    setReducedMotionBudget(enabled: boolean) {
      reducedBudget = enabled;
      nextSelection = 0;
    },
    update(dt: number, time: number, px: number, pz: number) {
      elapsed += dt;
      const trams = world.getLiveTramColliders();
      if (elapsed >= nextSelection) {
        nextSelection = elapsed + 0.2;
        for (const route of routes) {
          positionRoute(route, elapsed);
          route.distance = (route.x - px) ** 2 + (route.z - pz) ** 2;
        }
        // Keep existing actors a little longer at the culling boundary.
        const radiusSquared = VIEW_DISTANCE ** 2;
        const selected = routes.filter(route => route.distance < radiusSquared + (route.actor ? 220 : 0));
        selected.sort((a, b) => a.distance - b.distance);
        const downtown = Math.abs(px) < 70 && pz > -64 && pz < 82;
        const budget = downtown ? (reducedBudget ? 5 : 6) : (reducedBudget ? 2 : 3);
        selected.length = Math.min(selected.length, budget);
        for (const route of active) {
          if (selected.includes(route) || !route.actor) continue;
          route.actor.mesh.visible = false;
          available.push(route.actor);
          route.actor = undefined;
        }
        for (const route of selected) {
          if (route.actor) continue;
          route.actor = acquireActor();
          route.actor.mesh.rotation.y = route.heading;
        }
        active = selected;
      }

      for (const route of active) {
        const actor = route.actor;
        if (!actor) continue;
        positionRoute(route, elapsed);
        actor.mesh.visible = !trams.some(tram => overlaps(route.x, route.z, tram));
        if (!actor.mesh.visible) continue;
        actor.mesh.position.set(route.x, 0.03, route.z);
        const turn = route.heading - actor.mesh.rotation.y;
        actor.mesh.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(dt * 9, 1);
        actor.pose(time, dt, route.walking);
      }
    },
    dispose() {
      for (const actor of actors) actor.dispose();
      actors.length = 0;
      available.length = 0;
      active = [];
      group.clear();
      group.removeFromParent();
    }
  };
}
