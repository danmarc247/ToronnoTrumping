import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { resolveAssetUrl } from '../utils/assetUrl';

export const droneThoughts = [
  'What are they trying to tell us? And must they tell us directly above my hat?',
  'Twice round my head, then straight up. I’ve had clearer instructions from Crowley.',
  'Oh, splendid. The heavens have taken up electric sewing. I get twelve hours of that noise at work.',
  'Was I meant to answer? Give a man a moment to find his correspondences.',
  'Three little lights in perfect agreement. I resent them for it.'
];

export function flybyChance(x: number, z: number) {
  return z >= 96 || Math.abs(x) > 240 || z < -192 ? .32 : .035;
}

export const flightDuration = 5.2;
export function placeDrone(drone: THREE.Object3D, time: number, index: number, direction: number) {
  const approach = Math.max(0,1-time/.6);
  const ascent = Math.max(0,(time-4.4)/.8);
  const angle = direction * (time-.6) * Math.PI * 4 / 3.8 + index * 2*Math.PI/3;
  const radius = 1.65 + 2.2 * approach ** 2;
  drone.position.set(Math.cos(angle)*radius, 3.65 + .16*Math.sin(angle*2) + 4*approach**2 + 38*ascent**3, Math.sin(angle)*radius);
  drone.rotation.set(-.12, -angle + (direction<0 ? Math.PI : 0), direction*.18);
  drone.scale.setScalar(.5*(1-ascent**3));
}

export class DroneFlyby {
  private group = new THREE.Group();
  private loading = false;
  private disposed = false;
  private cancelled = false;
  private next = 60 + Math.random()*60;
  private elapsed = 0;
  private direction = 1;
  private stopBuzz?: () => void;
  private last = -1;

  constructor(private scene: THREE.Scene, private buzz: () => (() => void) | undefined,
              private thought: (text: string) => void) {
    this.group.visible = false;
  }

  get active() { return this.loading || this.group.visible; }

  launch() {
    if (this.loading || this.group.visible || this.disposed) return false;
    this.next = 200 + Math.random()*220;
    if (this.group.children.length) this.begin();
    else {
      this.loading = true;
      this.cancelled = false;
      // Mint CC0. One shared mesh and texture set, loaded only on first appearance.
      new GLTFLoader().load(resolveAssetUrl('models/quadcopter-drone.glb'), ({scene}) => {
        this.loading = false;
        const body = scene.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>;
        body.material.emissive.setHex(0xffffff);
        body.material.emissiveMap = body.material.map;
        body.material.emissiveIntensity = .35;
        const bulb = new THREE.SphereGeometry(.145, 6, 4);
        const pixels = new Uint8Array(32*32*4).fill(255);
        for (let i=0;i<1024;i++) {
          const r = Math.hypot(i%32-15.5, Math.floor(i/32)-15.5)/16;
          pixels[i*4+3] = 220*Math.max(0,1-r)**2;
        }
        const halo = new THREE.DataTexture(pixels,32,32);
        halo.needsUpdate = true;
        for (const color of [0x73edff,0xff7668,0xb4ffdb]) {
          const drone = body.clone();
          const led = new THREE.MeshBasicMaterial({color,toneMapped:false});
          for(const side of [-1,1]) {
            const lamp = new THREE.Mesh(bulb,led);
            lamp.position.set(side*.53,.08,.42);
            drone.add(lamp);
          }
          const light = new THREE.Sprite(new THREE.SpriteMaterial({
            color, map:halo, blending:THREE.AdditiveBlending, depthWrite:false, toneMapped:false
          }));
          light.position.set(0,.35,0);
          light.scale.setScalar(1.95);
          drone.add(light);
          drone.traverse(child => { child.raycast = () => {}; });
          this.group.add(drone);
        }
        if (this.disposed) return this.dispose();
        this.scene.add(this.group);
        if (!this.cancelled) this.begin();
      }, undefined, error => {
        this.loading = false;
        console.warn('Quadcopter unavailable',error);
      });
    }
    return true;
  }

  private begin() {
    this.elapsed = 0;
    this.direction = Math.random()<.5 ? -1 : 1;
    this.group.visible = true;
  }

  update(dt: number, player: THREE.Vector3, allowed: boolean) {
    if (!allowed) {
      if (this.loading) this.cancelled = true;
      if (this.group.visible) this.stop();
      return;
    }
    if (this.loading) return;
    if (!this.group.visible) {
      if ((this.next -= dt)>0) return;
      this.next = 45 + Math.random()*45;
      if (Math.random()<flybyChance(player.x,player.z)) this.launch();
      return;
    }
    if (!this.elapsed) this.stopBuzz = this.buzz();
    this.elapsed += dt;
    if (this.elapsed >= flightDuration) {
      this.stop();
      this.last = this.last < 0 ? Math.floor(Math.random()*droneThoughts.length)
        : (this.last + 1 + Math.floor(Math.random()*(droneThoughts.length-1)))%droneThoughts.length;
      this.thought(droneThoughts[this.last]);
      return;
    }
    this.group.position.copy(player);
    this.group.children.forEach((drone,i) => placeDrone(drone,this.elapsed,i,this.direction));
  }

  private stop() {
    this.group.visible = false;
    this.stopBuzz?.();
    this.stopBuzz = undefined;
  }

  dispose() {
    this.disposed = true;
    this.stop();
    this.group.removeFromParent();
    const resources = new Set<THREE.Material|THREE.BufferGeometry|THREE.Texture>();
    this.group.traverse(obj => {
      if (obj instanceof THREE.Sprite) {
        resources.add(obj.material);
        if (obj.material.map) resources.add(obj.material.map);
        return;
      }
      if (!(obj instanceof THREE.Mesh)) return;
      resources.add(obj.geometry);
      resources.add(obj.material);
      for (const value of Object.values(obj.material)) if(value instanceof THREE.Texture) resources.add(value);
    });
    resources.forEach(r => r.dispose());
  }
}
