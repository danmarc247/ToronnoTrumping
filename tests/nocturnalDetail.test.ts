// @vitest-environment jsdom
import {describe, expect, it, vi} from 'vitest';
import * as THREE from 'three';
import {flameStrength, makePricket, waxFlame} from '../src/scene/Candlelight';
import {railOffsets, EW_TRAM_CENTERS, NS_TRAM_CENTERS, TRAM_HEIGHT} from '../src/scene/TramRails';
import {GameSceneController} from '../src/scene/GameSceneController';

describe('night detail', () => {
  it('aligns the rails to both wheel treads, including at the crossings', () => {
    for(const center of [...EW_TRAM_CENTERS,...NS_TRAM_CENTERS]){
      const [l,r]=railOffsets([center]);
      expect((l+r)/2).toBeCloseTo(center);
      // Bounds measured at ground level in the compressed tram model.
      expect((r-l)/2).toBeGreaterThan(TRAM_HEIGHT*5356/27978);
      expect((r-l)/2).toBeLessThan(TRAM_HEIGHT*6864/27978);
    }
  });

  it('grounds the new candlestick, keeps flame bases fixed and staggers the flicker', () => {
    const holder=makePricket(), flame=waxFlame();
    flame.computeBoundingBox();
    expect(holder.boundingBox!.min.y).toBe(0);
    expect(holder.boundingBox!.max.y).toBe(1);
    expect(flame.boundingBox!.min.y).toBe(0);
    expect(flameStrength(0,0)).not.toBe(flameStrength(0,1));
    for(let i=0;i<120;i++){
      const s=flameStrength(i/30,1);
      expect(s).toBeGreaterThan(.74);
      expect(s).toBeLessThan(1.12);
      expect(Math.abs(s-flameStrength((i+1)/30,1))).toBeLessThan(.02);
    }
  });

  it('a passerby answers a click with only a short voice cue', () => {
    const playNpcGibberish=vi.fn();
    const scene=Object.assign(Object.create(GameSceneController.prototype),{sound:{playNpcGibberish}});
    const actor=new THREE.Object3D();
    actor.userData={interactType:'pedestrian',voice:'townsperson-1'};
    scene.handleObjectClick(actor);
    expect(playNpcGibberish).toHaveBeenCalledWith('townsperson-1',.72);
  });
});
