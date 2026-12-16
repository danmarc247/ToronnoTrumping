import { CAPTION_SECONDS, ClosingTour, CreditsReplay, flyover } from './ClosingTour';
import { Vector3 } from 'three';
import { THELEMA_MEETUP_BUILDINGS } from '../data/thelemaQuarrelLines';
import { BUILDINGS, STREETS, TREE_OF_LIFE_POS, WORLD_BOUNDS, getBuildingById, getBuildingDoorPosition } from '../data/worldMap';
import { NPCS } from '../data/npcs';
import { EXTRA_WANDERERS } from '../data/extraWanderers';
import { COLLECTIBLES } from '../data/collectibles';
import type { GameStore } from '../engine/gameState';
import type { SoundEngine } from '../audio/SoundEngine';
import type { BuildingId, QualityTier } from '../types/game';
import type { FloatingWorldLabel, SceneCallbacks } from './GameSceneController';

/**
 * Lightweight animated 2D Canvas fallback renderer used ONLY if WebGL context creation fails
 * in a restricted embedded webview. Keeps the full game visually atmospheric and playable.
 */
export class Fallback2DSceneController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private store: GameStore;
  private sound: SoundEngine;
  private callbacks: SceneCallbacks;
  private animId = 0;
  private keys = new Set<string>();
  private target: { x: number; z: number } | null = null;
  private time = 0;
  private burn = 0;
  private daylight = 0;
  private burning = false;

  constructor(container: HTMLElement, store: GameStore, sound: SoundEngine, callbacks: SceneCallbacks) {
    this.store = store;
    this.sound = sound;
    this.callbacks = callbacks;

    this.canvas = document.createElement('canvas');
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;

    this.resize();
    window.addEventListener('resize', this.onResize);
    this.canvas.addEventListener('click', this.onCanvasClick);

    this.loop();
  }

  private onResize = (): void => {
    this.resize();
  };

  private onCanvasClick = (e: MouseEvent): void => {
    this.sound.unlock();
    if (this.replay || this.tour || this.store.state.phase === 'title') return;
    const rect = this.canvas.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / 5.5;
    const dz = (e.clientY - rect.top - rect.height / 2) / 5.5;
    this.target = { x: this.store.state.playerX + dx, z: this.store.state.playerZ + dz };
  };

  private resize(): void {
    this.canvas.width = window.innerWidth || 1280;
    this.canvas.height = window.innerHeight || 800;
  }

  public syncProgressVisuals(): void {
    if (this.store.state.phase === 'modern_toronto') {
      this.burning = false;
      this.burn = 0;
      this.daylight = 1;
    } else if (!this.burning) {
      this.burn = 0;
      this.daylight = 0;
    }
  }
  public getFps(): number {
    return 60;
  }
  public getPerformanceStats() {
    return {
      fps: 60,
      frameMs: 16.7,
      drawCalls: 1,
      triangles: 0,
      geometries: 0,
      textures: 0,
      programs: 0,
      pixelRatio: 1,
      heapMb: null as number | null,
      textureQuality: 'low' as QualityTier,
      detailQuality: 'low' as QualityTier,
      location: this.store.state.currentBuildingId ? `Interior: ${this.store.state.currentBuildingId}` : '2D Fallback'
    };
  }
  public setLowPerformanceMode(_enabled: boolean): void {}
  public applyGraphicsQuality(_textureQuality: QualityTier, _detailQuality: QualityTier): void {}
  public pointWayTo(_x: number, _z: number, _label: string, _accentHex?: number): void {}
  public getWayfinderTarget(): { x: number; z: number; label: string; accentHex: number } | null {
    return null;
  }
  public getQuestMouseWorldPos(_ratIdx?: number): { x: number; z: number; name: string } | null {
    return null;
  }
  private replay?:CreditsReplay;
  public playCreditsReplay(roll:(seconds:number,duration:number)=>void){
    if(this.replay || this.tour || this.store.state.phase!=='modern_toronto')return;
    this.replay=new CreditsReplay(this.sound,TREE_OF_LIFE_POS,roll);
    this.callbacks.onCinematicTourChange?.('daylight');
  }
  public stopCreditsReplay(){
    if(!this.replay)return;
    this.replay.dispose();
    this.replay=undefined;
    this.callbacks.onCinematicTourChange?.(null);
  }

  private tour?:ClosingTour;
  private completeTour?:(()=>void);
  private focus=new Vector3();
  private view=new Vector3();
  private home=new Vector3(-20,25,30);

  public playDaylightEndingTour(beat?:(index:number)=>void,complete?:()=>void,credits?:(s:number,d:number)=>void){
    this.target=null;
    this.burning=false;
    this.tour=new ClosingTour(this.sound,beat,credits,{
      white:opacity=>this.callbacks.onWhiteout?.(opacity),
      swap:()=>{this.daylight=1;}
    });
    this.completeTour=complete;
    this.callbacks.onCinematicTourChange?.('daylight');
  }

  public startBurningFinale(): void {
    this.burning = true;
    this.sound.setMode('burning');
    this.sound.playFireBurst();
  }
  public cancelBurningFinale(): void {
    if(this.tour){
      this.tour.dispose();
      this.tour=undefined;
      this.completeTour=undefined;
      this.callbacks.onWhiteout?.(0);
      this.callbacks.onCinematicTourChange?.(null);
    }
    this.burning = false;
  }
  public setDialogZoom(_active: boolean): void {}
  public syncLoadedSavePosition(): void {
    this.burning = false;
    this.syncProgressVisuals();
  }
  public teleportExterior(x: number, z: number): void {
    this.store.exitBuilding();
    this.store.setPlayerPosition(x, z);
    this.target = null;
  }
  public enterBuildingScene(
    buildingId: BuildingId,
    _playSound = true,
    onDone?: () => void,
    bypassLock = false
  ): void {
    if (buildingId === 'citadel' && !bypassLock && !this.store.isCitadelUnlocked()) {
      this.sound.playUiSelect();
      this.callbacks.onCitadelSealed?.();
      return;
    }
    this.store.enterBuilding(buildingId);
    this.sound.playDoorTransition();
    onDone?.();
  }
  public exitBuildingScene(): void {
    this.store.exitBuilding();
    this.sound.playDoorTransition();
  }
  public getActiveThelemaSpot(): { name: string; x: number; z: number } | null {
    return null;
  }
  public triggerThelemaGatheringNow(): { name: string; x: number; z: number } {
    return { ...THELEMA_MEETUP_BUILDINGS[0] };
  }
  public boardNearestStreetcar(): string | null {
    return null;
  }
  public dismountStreetcar(): void {}
  public isRidingStreetcar(): boolean {
    return false;
  }
  public setWeatherMode(_mode: 'clear' | 'mist' | 'drizzle'): void {}
  public getWeatherMode(): 'clear' | 'mist' | 'drizzle' {
    return 'clear';
  }
  public interactByLabel(kind: FloatingWorldLabel['kind'], targetId: string): void {
    if (kind === 'npc') this.callbacks.onInteractNpc(targetId);
    else if (kind === 'wanderer') this.callbacks.onInteractWanderer?.(targetId);
    else if (kind === 'immaculate_lady') this.callbacks.onInteractImmaculateLady?.();
    else if (kind === 'bookstore') this.callbacks.onInteractBookstore?.(targetId);
    else if (kind === 'produce') this.callbacks.onInteractProduce?.(targetId);
    else if (kind === 'thelema') this.callbacks.onInteractThelema?.();
    else if (kind === 'building') {
      this.enterBuildingScene(targetId as BuildingId, true, () => {
        this.callbacks.onEnterBuilding(targetId as BuildingId);
      });
    } else if (kind === 'altar') this.callbacks.onInteractAltar(targetId as BuildingId);
    else if (kind === 'exit') {
      this.exitBuildingScene();
      this.callbacks.onExitBuilding();
    }
  }
  public dispose(): void {
    this.replay?.dispose();
    this.tour?.dispose();
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.onResize);
    this.canvas.removeEventListener('click', this.onCanvasClick);
  }

  private loop = (): void => {
    this.animId = requestAnimationFrame(this.loop);
    this.time += 0.016;
    const s = this.store.state;

    // Pure click-to-move (Diablo style)
    if (!this.replay && this.target) {
      const dx = this.target.x - s.playerX;
      const dz = this.target.z - s.playerZ;
      const d = Math.hypot(dx, dz);
      if (d < 0.6) this.target = null;
      else {
        const nx = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, s.playerX + (dx / d) * 0.25));
        const nz = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.lakeStartZ - 3, s.playerZ + (dz / d) * 0.25));
        this.store.setPlayerPosition(nx, nz);
        if (Math.random() < 0.08) this.store.recordWetStep();
      }
    }
    void this.keys;

    if (this.burning) {
      if (this.daylight === 0 && this.burn < 1) this.burn = Math.min(1, this.burn + 0.008);
      else {
        this.daylight = Math.min(1, this.daylight + 0.008);
        this.burn = Math.max(0, 1 - this.daylight * 1.4);
        if (this.daylight >= 1) {
          this.burning = false;
          this.store.setPhase('modern_toronto');
          this.sound.setMode('daytime_toronto');
        }
      }
    }

    if(this.tour){
      const ended=this.tour.update();
      flyover(this.tour.progress,this.view,this.focus,this.home);
      if(ended){
        const done=this.completeTour;
        this.cancelBurningFinale();
        this.sound.setMode('daytime_toronto');
        this.store.setPlayerPosition(-20,12);
        done?.();
      }
    }
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.fillStyle = this.daylight > 0.5 ? '#7ec0e8' : '#110a16';
    ctx.fillRect(0, 0, w, h);

    if(this.replay){
      const ended=this.replay.update();
      this.view.copy(this.replay.camera);
      this.focus.copy(this.replay.focus);
      if(ended)this.stopCreditsReplay();
    }
    const touring=this.replay || this.tour && this.tour.elapsed>=CAPTION_SECONDS;
    const scale = touring ? 5.5*25/this.view.y : 5.5;
    const cx = w / 2;
    const cy = h / 2;
    const toX = (x: number) => cx + (x - (touring ? this.focus.x : s.playerX)) * scale;
    const toY = (z: number) => cy + (z - (touring ? this.focus.z : s.playerZ)) * scale;

    // Lake Ontario southern shoreline
    const lakeScreenY = toY(WORLD_BOUNDS.lakeStartZ);
    if (lakeScreenY < h) {
      ctx.fillStyle = this.daylight > 0.5 ? '#2975ad' : '#0c1528';
      ctx.fillRect(0, Math.max(0, lakeScreenY), w, h - Math.max(0, lakeScreenY));
    }

    // Crimson streets
    ctx.strokeStyle = this.daylight > 0.5 ? '#555b66' : '#5e1120';
    ctx.lineWidth = 28;
    for (const st of STREETS) {
      ctx.beginPath();
      if (st.axis === 'ew') {
        ctx.moveTo(toX(st.start), toY(st.coord));
        ctx.lineTo(toX(st.end), toY(st.coord));
      } else {
        ctx.moveTo(toX(st.coord), toY(st.start));
        ctx.lineTo(toX(st.coord), toY(st.end));
      }
      ctx.stroke();
    }

    // Tree of Life
    ctx.fillStyle = 'rgba(245, 197, 66, 0.25)';
    ctx.beginPath();
    ctx.arc(toX(TREE_OF_LIFE_POS.x), toY(TREE_OF_LIFE_POS.z), 48, 0, Math.PI * 2);
    ctx.fill();

    // Buildings & labels
    const labels: FloatingWorldLabel[] = [];
    for (const b of BUILDINGS) {
      const bx = toX(b.x);
      const by = toY(b.z);
      ctx.fillStyle = this.daylight > 0.5 ? '#6ba3c9' : '#0a0912';
      ctx.strokeStyle = b.accentColor;
      ctx.lineWidth = 2;
      ctx.fillRect(bx - (b.width * scale) / 2, by - (b.depth * scale) / 2, b.width * scale, b.depth * scale);
      ctx.strokeRect(bx - (b.width * scale) / 2, by - (b.depth * scale) / 2, b.width * scale, b.depth * scale);

      const door = getBuildingDoorPosition(b);
      if (Math.hypot(s.playerX - door.x, s.playerZ - door.z) < 42) {
        labels.push({
          id: `bld_${b.id}`,
          text: b.name,
          sub: 'Click to Enter',
          screenX: Math.round(toX(door.x)),
          screenY: Math.round(toY(door.z) - 18),
          accent: b.accentColor,
          kind: 'building',
          targetId: b.id
        });
      }
    }

    // Street NPCs, Outer-Edge Philosophers & Collectibles
    for (const n of NPCS) {
      if (n.locationType !== 'street') continue;
      const nx = toX(n.x);
      const ny = toY(n.z);
      ctx.fillStyle = n.accentColor;
      ctx.beginPath();
      ctx.arc(nx, ny, 7, 0, Math.PI * 2);
      ctx.fill();
      if (Math.hypot(s.playerX - n.x, s.playerZ - n.z) < 38) {
        labels.push({
          id: `npc_${n.id}`,
          text: n.name,
          sub: n.title,
          screenX: Math.round(nx),
          screenY: Math.round(ny - 16),
          accent: n.accentColor,
          kind: 'npc',
          targetId: n.id
        });
      }
    }

    for (const wNpc of EXTRA_WANDERERS) {
      const wx = toX(wNpc.pos.x);
      const wy = toY(wNpc.pos.z);
      const accent = `#${wNpc.accentHex.toString(16).padStart(6, '0')}`;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(wx, wy, 6, 0, Math.PI * 2);
      ctx.fill();
      if (Math.hypot(s.playerX - wNpc.pos.x, s.playerZ - wNpc.pos.z) < 38) {
        labels.push({
          id: `wnd_${wNpc.id}`,
          text: wNpc.name,
          sub: wNpc.title,
          screenX: Math.round(wx),
          screenY: Math.round(wy - 16),
          accent,
          kind: 'wanderer',
          targetId: wNpc.id
        });
      }
    }

    const collected = new Set(s.collectedWorldSpawnKeys);
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((sp, idx) => {
        if (sp.buildingId || collected.has(`${item.id}@${idx}`)) return;
        const ix = toX(sp.x);
        const iy = toY(sp.z);
        ctx.fillStyle = item.category === 'chicken' ? '#f0c0a8' : item.color;
        ctx.beginPath();
        ctx.arc(ix, iy, 4, 0, Math.PI * 2);
        ctx.fill();
        if (!this.tour && Math.hypot(s.playerX - sp.x, s.playerZ - sp.z) < 2.2) {
          this.store.collectWorldItem(`${item.id}@${idx}`, item.id);
        }
      });
    }

    if(touring) return;
    // Dillon with candle halo
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 55);
    grad.addColorStop(0, 'rgba(255, 195, 95, 0.55)');
    grad.addColorStop(1, 'rgba(255, 120, 40, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 55, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0c0b14';
    ctx.strokeStyle = '#ffd275';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (s.currentBuildingId) {
      const b = getBuildingById(s.currentBuildingId);
      if (b) {
        labels.length = 0;
        const roomNpcs = NPCS.filter((n) => n.buildingId === b.id);
        roomNpcs.forEach((n, idx) => {
          labels.push({
            id: `npc_${n.id}`,
            text: n.name,
            sub: n.title,
            screenX: Math.round(w * 0.5 + (idx - (roomNpcs.length - 1) / 2) * 180),
            screenY: Math.round(h * 0.42),
            accent: n.accentColor,
            kind: 'npc',
            targetId: n.id
          });
        });
        labels.push({
          id: 'altar_here',
          text: b.isShop ? 'Arcane Barter & Altar' : 'Sanctuary Altar',
          screenX: Math.round(w * 0.5),
          screenY: Math.round(h * 0.28),
          accent: b.accentColor,
          kind: 'altar',
          targetId: b.id
        });
        labels.push({
          id: 'exit_here',
          text: 'Exit to Red Streets',
          screenX: Math.round(w * 0.5),
          screenY: Math.round(h * 0.72),
          accent: '#d94352',
          kind: 'exit',
          targetId: 'exit'
        });
      }
    }

    this.callbacks.onOverlayTick?.(labels, s.playerX, s.playerZ);
  };
}
