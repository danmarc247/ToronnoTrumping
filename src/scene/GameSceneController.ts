import { CAPTION_SECONDS, ClosingTour, CreditsReplay, flyover } from './ClosingTour';
import { ghostAvailable } from '../data/uncleAl';
import { makeActor } from './GothicActor';
import { Granola } from './Granola';
import { DroneFlyby } from './DroneFlyby';
import { LensEffects } from './LensEffects';
import { setSurfaceRelief } from './PbrMaterials';
import {walkSurfaceY,nearestPierX} from './WalkSurface';
import {StreetPicking} from './StreetPicking';
import { WorldEffects } from './WorldEffects';
import { ContactShadows } from './ContactShadows';
import { planWalk, advanceWalk } from './LocalWalk';
import {animalMusings} from '../data/animalMusings';
import { createPedestrians, type QuietStretch } from './Pedestrians';
import { VisitingCats, distributeWildlife } from './Wildlife';
import * as THREE from 'three';
import { COLLECTIBLES } from '../data/collectibles';
import { NPCS } from '../data/npcs';
import { BUILDINGS, PLAYER_START_POS, STREETS, TREE_OF_LIFE_POS, WORLD_BOUNDS, getBuildingById, getBuildingDoorPosition, getDistrictAt } from '../data/worldMap';
import {
  BOOKSTORES,
  PRODUCE_SHOPS,
  type BookstoreSpec
} from '../data/shopsAndEvents';
import { EXTRA_BOOKSTORES } from '../data/bookstoreExpanded';
import { STREET_WANDERERS } from '../data/extraWanderers';
import { MYHAT_MYCANDY_ID } from '../data/myhatMycandy';
import {
  CINEMA_DIRECTOR_BY_ID,
  isCinemaBuildingId,
  pickCartoonReelForVisit,
  pickDirectorForCinemaVisit
} from '../data/cinemaDirectors';
import { isBillionaireId } from '../data/billionairesNpcs';
import { getDisplayNameForPhase } from '../data/daytimeMundaneDialogues';
import { IMMACULATE_LADY_BENCH_POS } from '../data/immaculateLady';
import {
  THELEMA_MEETUP_BUILDINGS, gatheringDoor,
  type ThelemaMeetupBuildingSpot
} from '../data/thelemaQuarrelLines';
import {
  ALLEY_MARGINALIA,
  PAYPHONE_SPOTS,
  STREETCAR_OVERHEARD_LINES
} from '../data/toronnoFeatures';
import { DILLON_SELF_BOOKS } from '../data/dillonSelfBooks';
import {
  getSecretQuestById,
  SECRET_WORLD_ENTITIES,
  type SecretWorldEntityId
} from '../data/secretQuests';
import {
  MODEST_MOUSE_QUEST_ID,
  MODEST_MOUSE_RAT_IDX,
  QUEST_NAMED_MICE,
  getQuestNamedMouseByRatIdx
} from '../data/modestMouseQuest';

const ALL_BOOKSTORES: BookstoreSpec[] = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
const WEATHER_ORDER: readonly ToronnoWeatherMode[] = ['clear', 'mist', 'drizzle', 'snow'];
import {
  createToronnoWorld,
  type ColliderBox,
  type LiveTramCollider,
  type ToronnoWeatherMode,
  type ToronnoWorldHandle
} from './ToronnoWorld';
import { createOrbitalLakeAleisterOverview, type OrbitalLakeAleisterHandle } from './OrbitalLakeAleister';
import { ThelemaGatheringSim } from './ThelemaSimulation';
import { createInteriorScene, prepareRoomArt, type InteriorHandle } from './InteriorScene';
import {
  createAmbientCritters,
  createAmbientCrows,
  createShorelineGulls,
  createCollectibleMesh,
  createDillonAvatar,
  createNpcMesh,
  createWandererMesh,
  updateAmbientCritters,
  updateAmbientCrows,
  type AmbientCritter,
  type AmbientCrow,
  type NpcMeshEntry,
  type PlayerAvatar,
  type WandererMeshEntry,
  type WorldCollectibleMesh
} from './Characters';
import {
  setModelTextureAnisotropy,
  unregisterModelMixersInSubtree,
  updateAllModelMixers
} from './ModelRegistry';
import {
  detectBrowserEngine,
  resolveEngineProfile,
  type BrowserEngineMode,
  type EnginePerfProfile,
  type ResolvedBrowserEngine
} from './BrowserEngineProfile';
import type { GameStore } from '../engine/gameState';
import type { AmbientNocturnalZone, SoundEngine } from '../audio/SoundEngine';
import type { BuildingId, GamePhase, QualityTier } from '../types/game';

/**
 * Withholds an NPC's or wanderer's true name in the nocturnal world until Dillon has actually
 * spoken with them (`hasSpoken === true`). After the daylight finale (`modern_toronto`),
 * every inhabitant adopts their super-normal everyday Toronto name.
 */
export function resolveStrangerWorldName(
  id: string,
  nightName: string,
  phase: GamePhase,
  hasSpoken: boolean,
  roleHint?: string
): string {
  if (roleHint==='zen') return hasSpoken?nightName:'Zen Master';
  if (phase === 'modern_toronto') {
    return getDisplayNameForPhase(id, nightName, phase);
  }
  if (hasSpoken) {
    return nightName;
  }
  if (isBillionaireId(id)) return 'Well-Dressed Tycoon';
  if (id === 'wanderer_andy_ryan') return 'Spad-Aina Landlord';
  if (id === 'wanderer_non_fisherman') return 'Lakeside Angler';
  if (id === 'wanderer_hairy_magg') return 'Street Freestyler';
  switch (roleHint) {
    case 'musician':
      return 'Street Musician';
    case 'hypnotist':
      return 'Nocturnal Hypnotist';
    case 'psychologist':
      return 'Street Psychologist';
    case 'philosopher':
      return 'Wandering Philosopher';
    case 'priestess':
      return 'Veiled Priestess';
    case 'foreman':
      return 'Sweatshop Foreman';
    case 'dragon':
      return 'Roaring Wyrm';
    case 'wizard':
      return 'Cloaked Wizard';
    case 'witch':
      return 'Nocturnal Witch';
    case 'magus':
      return 'Masked Magus';
    case 'wonder_doctor':
      return 'Back-Alley Apothecary';
    case 'quack':
      return 'Charlatan Practitioner';
    case 'resident':
      return 'Quiet Resident';
    case 'occultist':
      return 'Hooded Occultist';
    default:
      return 'Arcane Stranger';
  }
}

export interface EngineDiagnostics {
  mode: BrowserEngineMode;
  detectedEngine: ResolvedBrowserEngine;
  activeEngine: ResolvedBrowserEngine;
  profileLabel: string;
  profileSummary: string;
  pixelRatio: number;
  pixelRatioCap: number;
  antialias: boolean;
  shadowsEnabled: boolean;
  houseCullDist: number;
  decorCullDist: number;
  critterCullDist: number;
  ambientHz: number;
  maxTextureAnisotropy: number;
  cullExtraHouses: boolean;
  fps: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  gpuRenderer: string;
  isSoftwareWebGL: boolean;
}

/**
 * Pure, testable live tram collision & perpendicular curb-deflection solver.
 * Guarantees Dillon can never clip through a moving streetcar/GO train AND never gets wedged into a building collider.
 */
export function resolveTramCollisions(
  px: number,
  pz: number,
  trams: LiveTramCollider[],
  staticColliders: ColliderBox[],
  playerRadius = 0.85
): { x: number; z: number; hitTram: LiveTramCollider | null } {
  let x = px;
  let z = pz;
  let hitTram: LiveTramCollider | null = null;

  for (const tram of trams) {
    if (tram.elevated) continue;
    if (
      x + playerRadius > tram.minX &&
      x - playerRadius < tram.maxX &&
      z + playerRadius > tram.minZ &&
      z - playerRadius < tram.maxZ
    ) {
      hitTram = tram;
      // Push Dillon gently perpendicular to the tram's track onto the clear side curb!
      if (tram.axis === 'ew') {
        const pushSign = z >= tram.centerZ ? 1 : -1;
        const primaryZ = pushSign > 0 ? tram.maxZ + playerRadius + 0.35 : tram.minZ - playerRadius - 0.35;
        const altZ = pushSign > 0 ? tram.minZ - playerRadius - 0.35 : tram.maxZ + playerRadius + 0.35;
        const overlapsStatic = (tx: number, tz: number) =>
          staticColliders.some(
            (c) => tx + playerRadius > c.minX && tx - playerRadius < c.maxX && tz + playerRadius > c.minZ && tz - playerRadius < c.maxZ
          );
        z = overlapsStatic(x, primaryZ) && !overlapsStatic(x, altZ) ? altZ : primaryZ;
      } else {
        const pushSign = x >= tram.centerX ? 1 : -1;
        const primaryX = pushSign > 0 ? tram.maxX + playerRadius + 0.35 : tram.minX - playerRadius - 0.35;
        const altX = pushSign > 0 ? tram.minX - playerRadius - 0.35 : tram.maxX + playerRadius + 0.35;
        const overlapsStatic = (tx: number, tz: number) =>
          staticColliders.some(
            (c) => tx + playerRadius > c.minX && tx - playerRadius < c.maxX && tz + playerRadius > c.minZ && tz - playerRadius < c.maxZ
          );
        x = overlapsStatic(primaryX, z) && !overlapsStatic(altX, z) ? altX : primaryX;
      }
      x = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, x));
      z = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.lakeStartZ - 3, z));
    }
  }
  return { x, z, hitTram };
}

export interface FloatingWorldLabel {
  id: string;
  text: string;
  sub?: string;
  screenX: number;
  screenY: number;
  opacity?: number;
  accent: string;
  kind:
    | 'building'
    | 'npc'
    | 'wanderer'
    | 'altar'
    | 'exit'
    | 'bookstore'
    | 'produce'
    | 'thelema'
    | 'immaculate_lady'
    | 'nollid'
    | 'newsbox'
    | 'payphone'
    | 'marginalia'
    | 'dillon_self_book'
    | 'dillon_bookstore'
    | 'secret_entity'
    | 'quest_mouse'
    | 'shop_station'
    | 'cinema_director'
    | 'tree_of_life'
    | 'lake_scatter_ritual';
  targetId: string;
}

const GULL_MUSINGS = [
  ...animalMusings.filter((_,index)=>index%4===3),
  'I still prefer crows. But look at that gull, taking the long way round Lake Aleister just because it can.',
  'A crow would remember my face. That gull has forgotten me twice in one lap. There’s freedom in that.',
  'Three turns over Lake Aleister without a single wingbeat. I’ve worn out two pairs of boots getting here.',
  'I’d give a week’s wages for an hour on that wind. I’d still come down to feed the crows.',
  'No ticket, no timetable. The gull overtakes the ferry, turns round and does it again.',
  'I like a bird that holds a grudge. Still, imagine being able to leave yours on the far shore.',
  'Round and round Lake Aleister. If I did that on foot, somebody would ask what I was looking for.',
  'The crows know every alley in Toronno. The gulls have the whole sky and keep choosing this little patch of it.',
  'That gull’s been circling since I started this seam. I’ve tied three knots and it hasn’t touched the ground.',
  'When I’m free of all this, I’ll sit here with the crows and watch the gulls go round until we lose count.'
] as const;

export interface SceneCallbacks {
  onInteractNpc: (npcId: string) => void;
  onInteractWanderer?: (wandererId: string) => void;
  onInteractCinemaDirector?: (directorId: string, cinemaId: string, reelId: string) => void;
  onInteractImmaculateLady?: () => void;
  onInteractCritter?: (kind: 'cat' | 'rat', index: number) => void;
  onInteractQuestMouse?: (ratIdx: number) => void;
  onInteractCrow?: (nearestCatHint: string) => void;
  onInteractGull?: (musing: string) => void;
  onInteractSecretEntity?: (entityId: SecretWorldEntityId) => void;
  onInteractAltar: (buildingId: BuildingId) => void;
  onInteractBookstore?: (bookstoreId: string, initialTab?: 'books' | 'shopkeeper' | 'lore' | 'errands') => void;
  onInteractProduce?: (produceId: string, initialTab?: 'browse' | 'basket' | 'trade', forceTomato?: boolean) => void;
  onInteractSignpost?: (streetLabel: string) => void;
  onInteractThelema?: () => void;
  onBookshelf?: () => void;
  onVisit?: (station:string)=>void;
  onHemp?: (browse:boolean) => void;
  onHempEntry?: () => void;
  onNollid?: (ghost:boolean) => void;
  onReadPaper?: () => void;
  onInteractPayphone?: (spotId: string) => void;
  onInteractMarginalia?: (marginaliaId: string) => void;
  onPainting?: (index:number) => void;
  onPortrait?: (index:number) => void;
  onInteractSelfBook?: (bookId: string) => void;
  onInteractDillonBookstore?: () => void;
  onInteractLakeScatter?: () => void;
  onStreetcarRideChange?: (routeLabel: string | null) => void;
  onStreetcarOverheard?: (routeLabel: string, line: string) => void;
  onWeatherChanged?: (mode: ToronnoWeatherMode) => void;
  onBookstoreSigh?: (bookstore: BookstoreSpec) => void;
  onTramBump?: (tramName: string) => void;
  onDroneThought?: (text:string) => void;
  onAmbientThought?: () => void;
  onThelemaGatheringSpawned?: (spotName: string, x: number, z: number) => void;
  onEnterBuilding: (buildingId: BuildingId) => void;
  onCitadelSealed?: () => void;
  onExitBuilding: () => void;
  onGatheringExit?: () => void;
  onNearbyPrompt: (prompt: string | null) => void;
  onSpaceZoomComplete?: () => void;
  onTreeOrbitChange?: (active: boolean) => void;
  onSixxerCinematicChange?: (active: boolean) => void;
  onWaypointReached?: () => void;
  onWhiteout?: (opacity: number) => void;
  onCinematicTourChange?: (mode: 'tree' | 'daylight' | null) => void;
  onOverlayTick?: (labels: FloatingWorldLabel[], playerX: number, playerZ: number) => void;
  isUiBlockingWorld?: () => boolean;
  isFullScreenMenuOpen?: () => boolean;
}

/** Three normally walks even invisible skeletons before rendering. Street actors
 * are culled by local position, so we can skip their entire transform trees.
 * Refresh all visible actor roots to catch up immediately on re-entry. */
export class ExteriorGroup extends THREE.Group {
  private readonly cityParent = new THREE.Matrix4();
  private cityReady = false;

  constructor(private readonly city?: THREE.Group) { super(); }

  override updateMatrixWorld(_force?: boolean): void {
    if (!this.visible) return;
    this.updateWorldMatrix(false, false);
    for (let i = 0; i < this.children.length; i++) {
      const child = this.children[i];
      if (!child.visible) continue;
      if (child !== this.city) {
        child.updateMatrixWorld(true);
        continue;
      }
      // The city freezes static matrices. Keep dirty and animated branches
      // live, forcing the entire city only when its parent transform changes.
      const moved = !this.cityReady || !this.cityParent.equals(this.matrixWorld);
      if (moved) {
        this.cityParent.copy(this.matrixWorld);
        this.cityReady = true;
      }
      child.updateMatrixWorld(moved);
    }
  }
}

export class GameSceneController {
  private container: HTMLElement;
  private store: GameStore;
  private sound: SoundEngine;
  private callbacks: SceneCallbacks;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private granola: Granola;
  private drones: DroneFlyby;
  private myhatGroup?: THREE.Group;
  private rareQuiet = 0;

  // Myhat is a persistent wanderer. Reserve the area around his live position,
  // including a debug relocation, without touching his saved spawn or quests.
  private nearOracle(){
    const a=this.myhatGroup?.position, b=this.player.group.position;
    return !!this.myhatDustVanish || !!a && (a.x-b.x)**2+(a.z-b.z)**2 < 48**2;
  }

  private passingEncounter(){
    return !!(this.double?.group.visible || this.ash?.visible || this.drones.active);
  }

  private updateEncounters(dt:number,free:boolean){
    const oracle=!this.currentInterior && this.nearOracle();
    const busy=this.passingEncounter();
    if(oracle || busy) this.rareQuiet=75;
    else if(free) this.rareQuiet=Math.max(0,this.rareQuiet-dt);

    // Check twice because a flyby can start loading on this very frame.
    this.drones.update(dt,this.player.group.position,
      free && !oracle && (this.drones.active || this.rareQuiet===0));
    if(oracle && this.double && free) this.double.group.visible=false;
    this.updateNollid(dt,!free || oracle || this.drones.active);
  }

  public launchDrones() {
    return !this.currentInterior && !this.cinematicTourMode && !this.astralTeleportActive &&
      this.ridingTramIndex === null && !this.nearOracle() && !this.passingEncounter() && this.drones.launch();
  }

  private camera: THREE.PerspectiveCamera;
  private lens?: LensEffects;
  private lensDepth = false;
  private ambientLight: THREE.AmbientLight;
  private hemiLight: THREE.HemisphereLight;
  private readonly effects=new WorldEffects();
  private sunLight: THREE.DirectionalLight;
  private fog: THREE.FogExp2;

  private world: ToronnoWorldHandle;
  private streetPicking: StreetPicking;
  private pedestrians: ReturnType<typeof createPedestrians>;
  private orbitalLake: OrbitalLakeAleisterHandle;
  private thelemaSim = new ThelemaGatheringSim();
  private thelemaBubbleScratch: FloatingWorldLabel[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
    id: `thelema_wiz_bubble_${i}`,
    text: '',
    sub: '',
    screenX: 0,
    screenY: 0,
    accent: '#f5c542',
    kind: 'thelema',
    targetId: 'thelema_gathering'
  }));
  private dillonThelemaBubbleScratch: FloatingWorldLabel = {
    id: 'thelema_dillon_bubble',
    text: 'Dillon',
    sub: '',
    screenX: 0,
    screenY: 0,
    accent: '#ffe39a',
    kind: 'thelema',
    targetId: 'thelema_dillon'
  };
  // 3D Golden Wayfinder Compass Arrow orbiting Dillon's feet (replaces quest teleports!)
  private wayfinderGroup!: THREE.Group;
  private wayfinderMat!: THREE.MeshBasicMaterial;
  private wayfinderTarget: { source?: 'feud'|'visit'; buildingId?:BuildingId; x: number; z: number; label: string; accentHex: number } | null = null;
  private wayfinderPulse = 0;
  // Smooth NPC turn-toward-Dillon animation map (rotates clicked NPCs cleanly toward player)
  private speaker = '';
  private speechEnd = 0;
  public cueSpeech(id: string, duration: number): void {
    this.speaker = id;
    this.speechEnd = this.elapsed + duration;
  }

  private poseActors(entries: (NpcMeshEntry | WandererMeshEntry)[], dt: number, speaker: string, blocked: boolean): void {
    for (const entry of entries) {
      if (!entry.group.visible || !entry.actor) continue;
      let walking = false;
      const {group,spec} = entry;
      if (!this.currentInterior && !blocked && speaker !== spec.id && !this.npcTurnTargets.has(group) &&
          !isBillionaireId(spec.id) &&
          Math.hypot(group.position.x-this.player.group.position.x,group.position.z-this.player.group.position.z)>1.65) {
        let path = this.localWalks.get(group);
        if (path === undefined) {
          path = planWalk(this.world,spec.id,group.position.x,group.position.z);
          this.localWalks.set(group,path);
        }
        if (path) {
          walking = advanceWalk(path,group,dt);
          if (walking) group.position.y = walkSurfaceY(group.position.x, group.position.z);
        }
      }
      entry.actor.pose(this.elapsed, dt, walking, Number(entry.spec.id === speaker));
    }
  }

  private npcTurnTargets = new Map<THREE.Object3D, number>();
  private dillonBookstoreLabel: FloatingWorldLabel = {
    id: 'lbl_dillon_bookstore',
    text: 'Vacant Spad-Aina Storefront',
    sub: 'FOR LEASE · SPEAK TO LANDLORD',
    screenX: 0,
    screenY: 0,
    accent: '#f2c16b',
    kind: 'dillon_bookstore',
    targetId: 'dillon_bookstore'
  };
  private pressLabel: FloatingWorldLabel = {
    id:'night-edition',text:'📰 Toronno Tattler',sub:'CLICK TO READ · FREE',
    screenX:0,screenY:0,accent:'#ffd588',kind:'newsbox',targetId:''
  };
  private payphoneLabels: FloatingWorldLabel[] = PAYPHONE_SPOTS.map((spot) => ({
    id: `lbl_pp_${spot.id}`,
    text: spot.label,
    sub: 'PAYPHONE',
    screenX: 0,
    screenY: 0,
    accent: '#82c4f5',
    kind: 'payphone',
    targetId: spot.id
  }));
  private marginaliaLabels: FloatingWorldLabel[] = ALLEY_MARGINALIA.map((item) => ({
    id: `lbl_mg_${item.id}`,
    text: item.title,
    sub: 'CHALK MARGINALIA',
    screenX: 0,
    screenY: 0,
    accent: '#e8e2d0',
    kind: 'marginalia',
    targetId: item.id
  }));
  private selfBookLabels: FloatingWorldLabel[] = DILLON_SELF_BOOKS.map((book) => ({
    id: `lbl_sb_${book.id}`,
    text: `📖 ${book.title.length > 36 ? `${book.title.slice(0, 34)}…` : book.title}`,
    sub: "DILLON'S LOST MANUSCRIPT",
    screenX: 0,
    screenY: 0,
    accent: '#f5cc72',
    kind: 'dillon_self_book',
    targetId: book.id
  }));
  private dillonShopRenderedBookCount = -1;
  private secretEntityLabels: FloatingWorldLabel[] = SECRET_WORLD_ENTITIES.map((se) => ({
    id: `lbl_se_${se.id}`,
    text: `✦ ${se.name}`,
    sub: se.subtitle,
    screenX: 0,
    screenY: 0,
    accent: `#${se.accentHex.toString(16).padStart(6, '0')}`,
    kind: 'secret_entity',
    targetId: se.id
  }));
  private questMouseLabels: FloatingWorldLabel[] = QUEST_NAMED_MICE.map((qm) => ({
    id: `lbl_qmouse_${qm.ratIdx}`,
    text: `🐭 ${qm.name}`,
    sub: qm.isModestMouse ? 'CLICK TO CONFRONT' : 'ASK ABOUT MODEST MOUSE',
    screenX: 0,
    screenY: 0,
    accent: qm.accentColor,
    kind: 'quest_mouse',
    targetId: String(qm.ratIdx)
  }));
  private double?: Pick<PlayerAvatar,'group'|'update'>;
  private nollid?: PlayerAvatar;
  private ghost?: ReturnType<typeof createGhost>;
  private ghostActive=false;
  private nextGhost = 110 + Math.random()*210;
  private nextDouble = 75 + Math.random()*105;
  private doubleLife = 0;
  private ashTime = 0;
  private ash?: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  private doubleLabel: FloatingWorldLabel = {
    id:'nollid',targetId:'nollid',text:'Nollid',sub:'A VERY FAMILIAR STRANGER',
    screenX:0,screenY:0,accent:'#dfabfa',kind:'nollid'
  };

  public summonNollid(debug=false, ghost=false): boolean {
    if (ghost && !ghostAvailable(this.store)) return false;
    if(this.passingEncounter() || (!debug && this.rareQuiet>0)) return false;
    if (this.currentInterior) {
      if (!debug) return false;
      this.exitBuildingScene(false);
    }
    const p=this.player.group.position;
    if(this.nearOracle()) return false;
    const start=Math.random()*Math.PI*2;
    for(let i=0;i<48;i++){
      const radius=(debug ? 4 : 9)+Math.floor(i/12)*2;
      const a=start+i*Math.PI/6;
      const x=p.x+radius*Math.sin(a), z=p.z+radius*Math.cos(a);
      if (x<WORLD_BOUNDS.minX+1 || x>WORLD_BOUNDS.maxX-1 || z<WORLD_BOUNDS.minZ+1 ||
        z>WORLD_BOUNDS.lakeStartZ-2 || !this.world.canStandHere(x,z)) continue;
      const near=(o:THREE.Object3D)=>o.visible && Math.hypot(x-o.position.x,z-o.position.z)<2.5;
      if(this.streetNpcs.some(n=>near(n.group)) || this.wandererNpcs.some(n=>near(n.group)) ||
        this.pedestrians.group.children.some(near) || this.streetCollectibles.some(c=>near(c.mesh))) continue;
      if(this.double) this.double.group.visible=false;
      this.ghostActive=ghost;
      if(ghost){
        this.ghost ??= createGhost(this.world.glowTexture);
        this.double=this.ghost;
      } else {
        if(!this.nollid){
          this.nollid=createDillonAvatar(this.world.glowTexture);
          this.nollid.lanternLight.removeFromParent();
        }
        this.double=this.nollid;
      }
      this.doubleLabel.text=ghost?'The Ghost of Uncle Al':'Nollid';
      this.doubleLabel.sub=ghost?'A VOICE THROUGH THE VEIL':'A VERY FAMILIAR STRANGER';
      this.double.group.userData.interactType='nollid';
      this.exteriorGroup.add(this.double.group);
      const g=this.double.group;
      g.visible=true;
      g.position.set(x,walkSurfaceY(x,z),z);
      g.rotation.y=Math.atan2(p.x-x,p.z-z);
      this.doubleLife=55;
      if(ghost) this.nextGhost=420+Math.random()*300;
      else this.nextDouble=210+Math.random()*240;
      return true;
    }
    return false;
  }

  private meetNollid() {
    const g=this.double?.group;
    if(!g?.visible)return;
    const {x,z}=g.position;
    this.approachObject(x,z,1.8,4,()=>{
      if(!g.visible || g.position.x!==x || g.position.z!==z)return;
      this.faceObjectTowardPlayer(g);
      this.callbacks.onNollid?.(this.ghostActive);
    });
  }

  public vanishNollid() {
    const g=this.double?.group;
    if(!g?.visible)return;
    g.visible=false;
    if(!this.ash){
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(360),3));
      this.ash=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffcb89,size:.11,transparent:true,depthWrite:false}));
      this.ash.frustumCulled=false;
      this.exteriorGroup.add(this.ash);
    }
    const mat=this.ash.material;
    mat.map=this.ghostActive?this.world.glowTexture:null;
    mat.size=this.ghostActive?1.65:.11;
    mat.color.setHex(this.ghostActive?0xa197c7:0xffcb89);
    mat.needsUpdate=true;
    this.ash.position.copy(g.position);
    this.ash.visible=true;
    this.ashTime=1.5;
  }

  private updateNollid(dt:number,blocked:boolean) {
    if(this.ash?.visible){
      this.ashTime=Math.max(0,this.ashTime-dt);
      const t=1-this.ashTime/1.5;
      const pos=this.ash.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        const r=(.38+t*1.35)*((i*37)%101)/101;
        pos.setXYZ(i,r*Math.cos(i*13+t)+t*t,.15+(i%19)*.105+t*(1+i%4*.35),r*Math.sin(i*13+t));
      }
      pos.needsUpdate=true;
      this.ash.material.opacity=this.ash.material.map ? .23*(1-t):1-t*t;
      this.ash.visible=this.ashTime>0;
    }
    if(this.currentInterior || this.cinematicTourMode || this.astralTeleportActive)return;
    if(this.double?.group.visible){
      this.double.update(dt,false,this.elapsed);
      const g=this.double.group;
      g.position.y=walkSurfaceY(g.position.x,g.position.z);
      if(!blocked && (this.doubleLife-=dt)<0 && g.position.distanceTo(this.player.group.position)>26) g.visible=false;
    } else if(!blocked && !this.rareQuiet && !this.ash?.visible && ['exploring_night','tree_awakened'].includes(this.store.state.phase)){
      if(ghostAvailable(this.store) && (this.nextGhost-=dt)<=0){
        if(!this.summonNollid(false,true)) this.nextGhost=15;
        return;
      }
      this.nextDouble-=dt;
      if(this.nextDouble<=0 && !this.summonNollid()) this.nextDouble=15;
    }
  }

  private player: PlayerAvatar;
  private exteriorGroup: THREE.Group;
  private streetNpcs: NpcMeshEntry[] = [];
  private readonly actorShadows = new ContactShadows(192,true);

  private shadowActor(actor:THREE.Object3D, size=1.65) {
    if (!actor.visible) return;
    const {x,z}=actor.position;
    const player=this.player.group.position;
    if ((player.x-x)**2+(player.z-z)**2>60*60) return;
    let y=.05;
    if (!this.currentInterior) {
      const ground = walkSurfaceY(x,z);
      y = ground + (ground === .7 ? .03 : .085);
      if ((x-63.75)**2+(z+25.75)**2 < 3.18**2) y=.31;
    }
    this.actorShadows.add(x,z,size,size*.84,y);
  }

  private updateShadows() {
    const enabled=this.store.shadowsEnabled;
    const room=this.currentInterior;
    const shadows=this.actorShadows;
    shadows.mesh.visible=enabled;
    this.world.liquidMaterial.uniforms.uShadows.value=Number(enabled);
    if(room) room.furnitureShadows.visible=enabled;
    if(!enabled) return;
    shadows.mesh.count=0;
    if(this.ridingTramIndex===null) this.shadowActor(this.player.group);
    for (const npc of room?.npcs ?? this.streetNpcs)
      this.shadowActor(npc.group,npc.spec.hatStyle==='dragon'?3:1.65);
    if(room){
      if(room.thelemaWizards) for(const w of room.thelemaWizards) this.shadowActor(w.group);
      if(room.cinemaDirector) this.shadowActor(room.cinemaDirector.group);
    } else {
      for(const w of this.wandererNpcs) this.shadowActor(w.group);
      for(const actor of this.pedestrians.group.children) this.shadowActor(actor,1.35);
    }
    if(shadows.mesh.count) shadows.upload();
  }

  private readonly localWalks = new WeakMap<THREE.Group,ReturnType<typeof planWalk>>();
  private wandererNpcs: WandererMeshEntry[] = [];
  private streetCollectibles: WorldCollectibleMesh[] = [];
  private visitingCats: VisitingCats;
  private critters: AmbientCritter[] = [];
  private crows: AmbientCrow[] = [];
  private shorelineGulls: AmbientCrow[] = [];
  private gullMusingIndex = 0;
  private clickMarker: THREE.Mesh;
  private markerScale = 1;
  private footstepSplashRing: THREE.Mesh;
  private footstepSplashMat: THREE.MeshBasicMaterial;
  private footstepSplashAge = 99;

  private currentInterior: InteriorHandle | null = null;
  private pendingForcedCinemaDirectorId: string | null = null;
  private interiorCinemaDirectorLabel: FloatingWorldLabel = {
    id: 'cinema_director_here',
    text: '',
    sub: '',
    screenX: 0,
    screenY: 0,
    accent: '#f0b85a',
    kind: 'cinema_director',
    targetId: ''
  };
  private exteriorReturnPos = { x: PLAYER_START_POS.x, z: PLAYER_START_POS.z };

  // Purely Diablo-style click-to-move & rock-solid automatic isometric camera state
  private moveTarget: THREE.Vector3 | null = null;
  private moveTargetBuf = new THREE.Vector3();
  private pendingAction: (() => void) | null = null;
  private isHoldingMove = false;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private readonly finaleStreetYaw = -0.16; // Look along the avenue, clear of the corner townhouse.
  private readonly camYaw = Math.PI * 0.21;
  private readonly camSinYaw = Math.sin(Math.PI * 0.21);
  private readonly camCosYaw = Math.cos(Math.PI * 0.21);
  private camYawOffset = 0;
  private camYawTarget = 0;
  private isDraggingCamera = false;
  private pointerDownBtn = -1;
  private dragStartX = 0;
  private dragStartY = 0;
  private lastDragX = 0;
  private pointerDragged = false;
  private camZoom = 35;
  private debugZoomOffset = 0;
  private dialogZoomActive = false;
  private spaceZoomActive = false;
  private spaceZoomElapsed = 0;
  private idleSeconds = 0;
  private idleOrbitActive = false;
  private idleOrbitReturning = false;
  private readonly idleOrbitAltitude = 168;
  private currentWeatherFogAdd = 0;
  private spaceZoomStartAlt = 760;
  private spaceZoomDuration = 6.2;
  private spaceZoomOrbitCitadel = false;
  private spaceZoomOriginX = PLAYER_START_POS.x;
  private spaceZoomOriginZ = PLAYER_START_POS.z;
  private doorEnterZoomActive = false;
  private doorEnterFocusX = 0;
  private doorEnterFocusZ = 0;
  private doorExitZoomActive = false;
  private doorExitZoomElapsed = 0;
  private doorExitZoomStart = 12;
  private lastAppliedCamFar = 420;
  private lastAppliedCamNear = 0.5;
  private lastAppliedCamFov = 42;
  private camTargetX = PLAYER_START_POS.x;
  private camTargetZ = PLAYER_START_POS.z;
  private camVelX = 0;
  private camVelZ = 0;
  private lookAheadX = 0;
  private lookAheadZ = 0;
  private lastHoverCheck = 0;
  private poultryRespawnTimer = 18;
  private poultrySpawnSeq = 0;
  private cullCheckAccum = 99;
  private lastCullX = Number.NaN;
  private lastCullZ = Number.NaN;
  private cullDirty = true;
  private interactTargetsBuf: THREE.Object3D[] = [];

  // Cached viewport dimensions & canvas bounding rect (eliminates per-event getBoundingClientRect DOM reflows!)
  private viewportW = 1280;
  private viewportH = 720;
  private canvasRect: { left: number; top: number; width: number; height: number } = {
    left: 0,
    top: 0,
    width: 1280,
    height: 720
  };
  private lastSightlineX = Number.NaN;
  private lastSightlineZ = Number.NaN;
  private lastSightlineCamX = Number.NaN;
  private lastSightlineCamZ = Number.NaN;
  private lastSightlineActive = false;

  // Reusable scratch buffers & persistent label records (ZERO per-frame GC allocations!)
  private dampOutVal = 0;
  private dampOutVel = 0;
  private collisionOut = { x: 0, z: 0 };
  private clickWorldPosBuf = new THREE.Vector3();
  private readonly nightSkyColor = new THREE.Color(0x17142c);
  private readonly orbitalVoidColor = new THREE.Color(0x05040a);
  private readonly burnSkyColor = new THREE.Color(0x521808);
  private readonly daySkyColor = new THREE.Color(0x8ec5ea);
  private readonly bgColorScratch = new THREE.Color(0x17142c);
  private readonly orbitalVoidScratch = new THREE.Color(0x17142c);
  private occChestVec = new THREE.Vector3();
  private readonly occVisibleMeshes: THREE.Mesh[] = [];
  private readonly collectOccluderMesh = (child: THREE.Object3D) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh && !(mesh as THREE.InstancedMesh).isInstancedMesh) this.occVisibleMeshes.push(mesh);
  };
  private nearOccludersBuf: THREE.Object3D[] = [];
  private occHitMats = new Set<THREE.Material>();
  private lastOccPlayerX = Number.NaN;
  private lastOccPlayerZ = Number.NaN;
  private lastOccCamX = Number.NaN;
  private lastOccCamZ = Number.NaN;
  private nearbyPromptAccum = 99;
  private lastPromptX = Number.NaN;
  private gpuRendererName = 'WebGL GPU';
  private isSoftwareWebGL = false;
  private modalRenderAccum = 0;
  private lastPromptZ = Number.NaN;
  private lastNearbyPrompt: string | null | undefined = undefined;
  private lastOverlayCamX = Number.NaN;
  private lastOverlayCamY = Number.NaN;
  private lastOverlayCamZ = Number.NaN;
  private lastOverlayPlayerX = Number.NaN;
  private lastOverlayPlayerZ = Number.NaN;
  private ambientAnimAccum = 0;
  private overlayLabelsBuf: FloatingWorldLabel[] = [];
  private streetNpcLabels: FloatingWorldLabel[] = [];
  private wandererLabels: FloatingWorldLabel[] = [];
  private doorPortalLabels: FloatingWorldLabel[] = [];
  private bookstoreLabels: FloatingWorldLabel[] = [];
  private produceLabels: FloatingWorldLabel[] = [];
  private interiorNpcLabels: FloatingWorldLabel[] = [];
  private interiorAltarLabel: FloatingWorldLabel | null = null;
  private readonly interiorExitLabel: FloatingWorldLabel = {
    id: 'exit_here',
    text: 'Exit to Red Streets',
    accent: '#d94352',
    kind: 'exit',
    targetId: 'exit',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };
  private readonly interiorDillonCounterLabel: FloatingWorldLabel = {
    id: 'dillon_bookstore_counter',
    text: "Dillon's Bookshop Counter",
    sub: 'About This Room & Sign',
    accent: '#f2c16b',
    kind: 'dillon_bookstore',
    targetId: 'dillon_bookstore',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };
  private readonly immaculateLadyLabel: FloatingWorldLabel = {
    id: 'immaculate_lady_bench',
    text: `🌹 ${IMMACULATE_LADY_BENCH_POS.label}`,
    sub: IMMACULATE_LADY_BENCH_POS.districtHint,
    accent: '#f2a7b8',
    kind: 'immaculate_lady',
    targetId: 'immaculate_lady',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };
  private readonly treeOfLifeLabel: FloatingWorldLabel = {
    id: 'tree_of_life_monument',
    text: '🌳 Qabalistic Tree of Life',
    sub: 'CLICK FOR HOVERING AERIAL VIEW',
    accent: '#ffd86b',
    kind: 'tree_of_life',
    targetId: 'tree_of_life',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };
  private readonly lakeScatterLabel: FloatingWorldLabel = {
    id: 'lake_scatter_ritual_pier',
    text: '🌊 Scatter the 78 Arcana into Lake Aleister',
    sub: 'CLICK TO LET GO AT LAKE ALEISTER PIER',
    accent: '#ffd86b',
    kind: 'lake_scatter_ritual',
    targetId: 'lake_scatter_ritual',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };
  // Progressive off-screen spawning for secondary wanderers
  private static readonly ALWAYS_PRESENT_WANDERERS = new Set<string>([
    'wanderer_andy_ryan',
    'wanderer_non_fisherman'
  ]);
  private spawnedSecondaryIds = new Set<string>();
  private forceSpawnAllSecondary = false;
  private hasPendingSecondarySpawns = false;
  private offscreenProjBuf = new THREE.Vector3();

  // Animated multi-waypoint aerial city tours
  private cinematicTourMode: 'tree' | 'daylight' | null = null;
  private cinematicTourElapsed = 0;
  private closingTour?: ClosingTour;
  private readonly landingCamera = new THREE.Vector3();
  private cinematicTourDuration = 14.5;
  private cinematicTourLastBeat = -1;
  private cinematicTourOnBeat: ((beatIdx: number) => void) | null = null;
  private cinematicTourOnComplete: (() => void) | null = null;
  private cinematicTourDayVisible = false;
  private cinematicTourDillonRelocated = false;
  private cinematicTourStartCamPos = new THREE.Vector3();
  private cinematicTourStartLookAt = new THREE.Vector3();
  private cinematicTourCamPosScratch = new THREE.Vector3();
  private cinematicTourLookScratch = new THREE.Vector3();

  // Reusable Astral Uber 3D teleportation FX (sigil rings + vertical luminous beam + rising sparks)
  private astralTeleportActive = false;
  private astralTeleportElapsed = 0;
  private readonly astralTeleportDuration = 1.35;
  private astralTeleportRelocated = false;
  private astralTeleportDestX = 0;
  private astralTeleportDestZ = 0;
  private astralTeleportOnArrive: (() => void) | null = null;
  private astralTeleportGroup: THREE.Group | null = null;
  private astralTeleportOuterRing: THREE.Mesh | null = null;
  private astralTeleportOuterMat: THREE.MeshBasicMaterial | null = null;
  private astralTeleportInnerRing: THREE.Mesh | null = null;
  private astralTeleportInnerMat: THREE.MeshBasicMaterial | null = null;
  private astralTeleportBeam: THREE.Mesh | null = null;
  private astralTeleportBeamMat: THREE.MeshBasicMaterial | null = null;
  private astralTeleportSparks: THREE.Points | null = null;
  private astralTeleportSparksMat: THREE.PointsMaterial | null = null;
  private astralTeleportSparkGeo: THREE.BufferGeometry | null = null;
  private astralTeleportSparkSeeds: Float32Array | null = null;

  // Post-Fool (Atu 0) Tree of Life growth reveal & clickable hovering aerial circling orbit
  private treeRevealActive = false;
  private treeRevealElapsed = 0;
  private readonly treeRevealDuration = 7.4;
  private treeOrbitActive = false;
  private treeOrbitElapsed = 0;
  private treeOrbitBlend = 0;
  // 6ixxer the Drake Citadel-rim zoom cinematic, golden illumination spotlight & perched hover easter-egg label
  private sixxerCinematicActive = false;
  private sixxerCinematicElapsed = 0;
  private readonly sixxerCinematicDuration = 6.8;
  private sixxerCinematicOnComplete: (() => void) | null = null;
  private sixxerRimLight: THREE.PointLight | null = null;
  private sixxerRimHalo: THREE.Sprite | null = null;
  // Super-rare Oracle Myhat Mycandy slow golden-ash dust-vanish & relocation animation
  private myhatDustVanish: {
    entry: WandererMeshEntry;
    points: THREE.Points;
    velocities: Float32Array;
    elapsed: number;
    duration: number;
    nextX: number;
    nextZ: number;
  } | null = null;
  private hoveringPerchedDrake = false;
  private lastPointerClientX = -9999;
  private lastPointerClientY = -9999;
  private drakeProjBuf = new THREE.Vector3();
  private readonly perchedDrakeHoverLabel: FloatingWorldLabel = {
    id: 'perched_sixxer_drake',
    text: '🐉 6ixxer the Drake',
    sub: 'Perched on The Citadel Rim',
    accent: '#f0c35a',
    kind: 'secret_entity',
    targetId: 'secret_drake',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };
  private readonly thelemaLabel: FloatingWorldLabel = {
    id: 'thelema_now',
    text: '🍺 Toronno Thelema Gathering',
    sub: 'Dark-robed acolytes talking loudly…',
    accent: '#f5c542',
    kind: 'thelema',
    targetId: 'thelema',
    screenX: 0,
    screenY: 0,
    opacity: 1
  };

  // Diablo-style building transparency occluders (fades buildings blocking Dillon!)
  private occluderRay = new THREE.Raycaster();
  private fadedMaterials = new Map<
    THREE.Material,
    {
      mat: THREE.Material;
      origOpacity: number;
      origTransparent: boolean;
      origDepthWrite: boolean;
      origAlphaTest: number;
      targetOpacity: number;
    }
  >();
  private occluderCheckAccum = 0;
  private ambientThoughtTimer = 22;
  private ambientSoundTimer = 16;
  private zoneAmbientTimer = 21;
  private lakeWaveTimer = 8;
  private lakeGullTimer = 11;
  private tramSoundCooldown = 0;
  private tramBumpCooldown = 0;
  private critterSoundCooldown = 0;
  private fadeCurtain: HTMLDivElement;
  private isTransitioningScene = false;
  private readonly detectedBrowserEngine: ResolvedBrowserEngine = detectBrowserEngine();
  private browserEngineMode: BrowserEngineMode = 'auto';
  private engineProfile: EnginePerfProfile = resolveEngineProfile('auto', false);
  private smoothedDt = 1 / 60;
  private occluderBoxCache = new WeakMap<THREE.Object3D, { box: THREE.Box3; childCount: number }>();
  private readonly occluderRays = [new THREE.Ray(), new THREE.Ray()];
  private readonly occluderLimitsSq = [0, 0];
  private occluderHitPoint = new THREE.Vector3();
  private occMeshBoxScratch = new THREE.Box3();
  private orbitalUpdateOptsScratch: {
    spaceZoomProgress?: number;
    voidColor: THREE.Color;
    fogDensity: number;
    lowPerf: boolean;
    playerX: number;
    playerZ: number;
  } = {
    spaceZoomProgress: undefined,
    voidColor: this.orbitalVoidScratch,
    fogDensity: 0.0074,
    lowPerf: false,
    playerX: 0,
    playerZ: 0
  };
  private barkIn = 3;
  private shopStationLabelsScratch: FloatingWorldLabel[] = [];
  private lowPerfMode = false;
  private textureQuality: QualityTier = 'medium';
  private detailQuality: QualityTier = 'medium';
  private fpsFrames = 0;
  private fpsAccum = 0;
  private currentFps = 60;

  private animId = 0;
  private fadeTimer?: number;
  private clock = new THREE.Clock();
  private elapsed = 0;
  private stepDistAccum = 0;
  private overlayAccum = 0;
  private projVec = new THREE.Vector3();

  // Finale burn animation
  private burnProgress = 0;
  private daylightProgress = 0;
  private isBurningSequence = false;

  // Bookstore wistful pause-and-sigh + Random Toronno Thelema Meetup Building (infrequent!)
  private bookstoreSighCooldowns = new Map<string, number>();
  private sighPauseTimer = 0;
  private thelemaTimer = 195;
  private activeThelemaSpot: ThelemaMeetupBuildingSpot | null = null;

  // Rideable vintage streetcars + Lake Aleister gentle weather drift + payphone ring ambience
  private ridingTramIndex: number | null = null;
  private ridingTramLabel: string | null = null;
  private tramOverheardTimer = 6.5;
  private tramOverheardSeq = 0;
  private weatherMode: ToronnoWeatherMode = 'clear';
  private weatherTimer = 28;
  private payphoneRingCooldown = 35;
  private ringingSpot?: string;

  constructor(container: HTMLElement, store: GameStore, sound: SoundEngine, callbacks: SceneCallbacks) {
    this.container = container;
    this.store = store;
    this.sound = sound;
    this.callbacks = callbacks;

    this.fadeCurtain = document.createElement('div');
    this.fadeCurtain.className = 'scene-fade-curtain';
    document.body.appendChild(this.fadeCurtain);

    const initLowPerf = Boolean(this.store.state.settings.lowPerformanceMode);
    const initTex: QualityTier =
      this.store.state.settings.textureQuality ?? (initLowPerf ? 'low' : 'medium');
    const initDetail: QualityTier =
      this.store.state.settings.detailQuality ?? (initLowPerf ? 'low' : 'medium');
    this.browserEngineMode = this.store.state.settings.browserEngineMode ?? 'auto';
    this.lowPerfMode = initLowPerf || initDetail === 'low';
    this.textureQuality = initTex;
    this.detailQuality = initDetail;
    this.engineProfile = resolveEngineProfile(this.browserEngineMode, this.lowPerfMode);
    this.viewportW = container.clientWidth || window.innerWidth;
    this.viewportH = container.clientHeight || window.innerHeight;

    const initRawDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    // On Retina (>= 1.9x) displays, crisp 1.15-1.5x DPR already smooths edges while disabling WebGL MSAA
    // eliminates the expensive 4x MSAA full-screen resolve pass; on 1x displays, keep MSAA active for crispness!
    this.renderer = new THREE.WebGLRenderer({
      antialias: this.engineProfile.antialias && initRawDpr < 1.9,
      alpha: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: this.engineProfile.powerPreference
    });
    const initDpr = this.computeTargetPixelRatio();
    this.renderer.setPixelRatio(initDpr);
    this.renderer.setSize(this.viewportW, this.viewportH);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    // Eliminate synchronous WebGL getShaderParameter/getProgramParameter IPC stalls
    this.renderer.debug.checkShaderErrors = false;
    // Contact shadows use instancing and ground shading only.
    this.renderer.shadowMap.enabled = false;
    this.renderer.shadowMap.autoUpdate = false;
    // One-shot GPU renderer / hardware-acceleration check (zero per-frame sync!)
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const unmasked = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      if (typeof unmasked === 'string' && unmasked.trim()) {
        this.gpuRendererName = unmasked.trim();
        this.isSoftwareWebGL = /swiftshader|llvmpipe|softpipe|basic render|software/i.test(this.gpuRendererName);
      }
    } catch {
      // Ignore in headless/jsdom environments
    }
    container.appendChild(this.renderer.domElement);

    // Welcoming, romantic nocturnal velvety-indigo sky (odd yet warm and inviting!)
    this.scene = new THREE.Scene();
    this.drones = new DroneFlyby(this.scene, () => this.sound.playRotorBuzz(),
      text => this.callbacks.onDroneThought?.(text));
    this.scene.background = this.bgColorScratch.setHex(0x17142c);
    this.fog = new THREE.FogExp2(0x161226, 0.0072);
    this.scene.fog = this.fog;

    const aspect = this.viewportW / Math.max(1, this.viewportH);
    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.5, 420);

    // Moody chiaroscuro twilight + angled moonlight so streetlamp pools & shadows contrast richly (zero shadow pass!)
    this.ambientLight = new THREE.AmbientLight(0x493b60, .57);
    this.hemiLight = new THREE.HemisphereLight(0x7378ae, 0x5c1e39, .61);
    this.sunLight = new THREE.DirectionalLight(0xabc5e8, .94);
    this.sunLight.position.set(-45, 75, 40);
    this.sunLight.castShadow = false;
    this.scene.add(this.ambientLight, this.hemiLight, this.sunLight);

    // Build exterior Toronno world
    this.world = createToronnoWorld();
    this.exteriorGroup = new ExteriorGroup(this.world.group);
    this.streetPicking = new StreetPicking(this.world);
    this.granola = new Granola(this.world.colliders);
    this.exteriorGroup.add(this.world.group, this.granola.mesh);
    const quiet:QuietStretch[]=[];
    this.pedestrians=createPedestrians(this.world,quiet);
    this.exteriorGroup.add(this.pedestrians.group);
    this.orbitalLake = createOrbitalLakeAleisterOverview();
    this.exteriorGroup.add(this.orbitalLake.group);

    // Populate street NPCs
    for (const npc of NPCS) {
      if (npc.locationType === 'street') {
        const entry = createNpcMesh(npc, this.world.glowTexture);
        entry.group.position.set(npc.x, walkSurfaceY(npc.x, npc.z), npc.z);
        this.exteriorGroup.add(entry.group);
        this.streetNpcs.push(entry);
      }
    }

    // Populate 50 additional pun-named psychologists, philosophers & hypnotists across expanded 640x392m Toronno!
    for (const w of STREET_WANDERERS) {
      const entry = createWandererMesh(w, this.world.glowTexture);
      entry.group.position.y = walkSurfaceY(w.pos.x,w.pos.z);
      const initiallyUnlocked = this.isWandererUnlocked(w.id);
      if (initiallyUnlocked) {
        this.spawnedSecondaryIds.add(w.id);
      } else {
        entry.group.visible = false;
      }
      this.exteriorGroup.add(entry.group);
      this.wandererNpcs.push(entry);
      if (w.id === 'wanderer_myhat_mycandy') {
        this.myhatGroup=entry.group;
        const myhatSpot = this.store.getMyhatCurrentSpot();
        entry.group.position.set(myhatSpot.x, walkSurfaceY(myhatSpot.x,myhatSpot.z), myhatSpot.z);
        entry.spec.pos.x = myhatSpot.x;
        entry.spec.pos.z = myhatSpot.z;
      }
    }

    // Populate street collectibles (abundant unfeathered chickens + arcane supplies!)
    this.spawnStreetCollectibles();

    // Populate generous street black cats & darting mice across downtown & outer wards (distance-culled for Firefox speed!)
    this.critters = createAmbientCritters(40, 108);
    for (const c of this.critters) {
      this.exteriorGroup.add(c.group);
    }
    this.crows = createAmbientCrows(16, 12);
    this.visitingCats=new VisitingCats(distributeWildlife(quiet,this.critters,this.crows));
    for (const crow of this.crows) {
      this.exteriorGroup.add(crow.group);
    }
    this.shorelineGulls = createShorelineGulls(14);
    for (const gull of this.shorelineGulls) {
      this.exteriorGroup.add(gull.group);
    }

    this.scene.add(this.exteriorGroup);

    // Create Dillon the Acolyte
    this.player = createDillonAvatar(this.world.glowTexture);
    // An older street save may now be inside a relocated landmark. Resolve
    // the spawn in the scene without rewriting the serialized coordinates.
    const {playerX, playerZ} = this.store.state;
    const spawn = this.world.colliders.some(c => playerX > c.minX && playerX < c.maxX &&
      playerZ > c.minZ && playerZ < c.maxZ)
      ? this.resolveCollisions(playerX, playerZ, this.world.colliders)
      : {x:playerX, z:playerZ};
    this.player.group.position.set(spawn.x, walkSurfaceY(spawn.x,spawn.z), spawn.z);
    this.scene.add(this.player.group,this.actorShadows.mesh);

    // Pre-build persistent exterior FloatingWorldLabel descriptors (zero per-frame label/string allocations!)
    // Hide NPC titles on floating nameplates; titles appear only inside dialogue.
    this.streetNpcLabels = this.streetNpcs.map((n) => ({
      id: `npc_${n.spec.id}`,
      text: n.spec.name,
      sub: undefined,
      accent: n.spec.accentColor,
      kind: 'npc' as const,
      targetId: n.spec.id,
      screenX: 0,
      screenY: 0,
      opacity: 1
    }));
    this.wandererLabels = this.wandererNpcs.map((w) => ({
      id: `wnd_${w.spec.id}`,
      text: w.spec.name,
      sub: undefined,
      accent: `#${w.spec.accentHex.toString(16).padStart(6, '0')}`,
      kind: 'wanderer' as const,
      targetId: w.spec.id,
      screenX: 0,
      screenY: 0,
      opacity: 1
    }));
    this.doorPortalLabels = this.world.doorPortals.map((p) => {
      const catTag =
        p.building.interiorTheme === 'parlour'
          ? p.building.id.startsWith('parlour_')
            ? '☕ Parlour · Click to Enter'
            : '🕯️ House · Click to Enter'
          : '✦ Sanctuary · Click to Enter';
      return {
        id: `bld_${p.building.id}`,
        text: p.building.name,
        sub: catTag,
        accent: p.building.accentColor,
        kind: 'building' as const,
        targetId: p.building.id,
        screenX: 0,
        screenY: 0,
        opacity: 1
      };
    });
    this.bookstoreLabels = ALL_BOOKSTORES.map((bs) => ({
      id: `book_${bs.id}`,
      text: `📚 ${bs.name}`,
      sub: 'Bookstore · Click to Enter',
      accent: '#ffbe6b',
      kind: 'bookstore' as const,
      targetId: bs.id,
      screenX: 0,
      screenY: 0,
      opacity: 1
    }));
    this.produceLabels = PRODUCE_SHOPS.map((ps) => ({
      id: `prod_${ps.id}`,
      text: `🥬 ${ps.name}`,
      sub: 'Organic Produce · Click to Enter',
      accent: '#7be396',
      kind: 'produce' as const,
      targetId: ps.id,
      screenX: 0,
      screenY: 0,
      opacity: 1
    }));

    // Click destination ripple marker
    this.clickMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.72, 20),
      new THREE.MeshBasicMaterial({
        color: 0xffc864,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      })
    );
    this.clickMarker.rotation.x = -Math.PI / 2;
    this.clickMarker.position.y = 0.08;
    this.clickMarker.visible = false;
    this.scene.add(this.clickMarker);

    // Pooled crimson wading splash ring for wet street footsteps (skipped on low detailQuality)
    this.footstepSplashMat = new THREE.MeshBasicMaterial({
      color: 0xb8182a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    this.footstepSplashRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.42, 20), this.footstepSplashMat);
    this.footstepSplashRing.rotation.x = -Math.PI / 2;
    this.footstepSplashRing.position.y = 0.06;
    this.footstepSplashRing.visible = false;
    this.exteriorGroup.add(this.footstepSplashRing);

    // 3D Golden Wayfinder Compass Arrow floating at Dillon's feet pointing straight to tracked objectives
    this.wayfinderGroup = new THREE.Group();
    this.wayfinderMat = new THREE.MeshBasicMaterial({
      color: 0xf4cc70,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 0.56);
    arrowShape.lineTo(0.32, -0.18);
    arrowShape.lineTo(0.11, -0.06);
    arrowShape.lineTo(0, -0.26);
    arrowShape.lineTo(-0.11, -0.06);
    arrowShape.lineTo(-0.32, -0.18);
    arrowShape.closePath();
    const arrowMesh = new THREE.Mesh(new THREE.ShapeGeometry(arrowShape), this.wayfinderMat);
    arrowMesh.rotation.x = -Math.PI / 2;
    arrowMesh.rotation.z = Math.PI; // Tip points along +Z so lookAt / rotation.y aligns naturally
    arrowMesh.position.set(0, 0.22, 1.55);
    const arcRing = new THREE.Mesh(
      new THREE.RingGeometry(1.12, 1.24, 24, 1, -Math.PI * 0.28, Math.PI * 0.56),
      this.wayfinderMat
    );
    arcRing.rotation.x = -Math.PI / 2;
    arcRing.rotation.z = -Math.PI / 2; // Centre the arc behind the tip on local +Z.
    arcRing.position.set(0, 0.19, 0);
    this.wayfinderGroup.add(arrowMesh, arcRing);
    this.wayfinderGroup.visible = false;
    this.exteriorGroup.add(this.wayfinderGroup);

    // Sync initial visual progress (Tree of Life / Modern Daytime / Immaculate Lady candles)
    this.syncProgressVisuals();
    this.lowPerfMode = initLowPerf;
    this.applyGraphicsQuality(initTex, initDetail);

    if (this.store.state.phase !== 'title' && this.store.state.currentBuildingId) {
      this.enterBuildingScene(this.store.state.currentBuildingId, false);
    }

    // Snap camera immediately on frame 0 so it NEVER sweeps or jumps on startup!
    this.snapCameraToPlayer();
    this.refreshCanvasRect();
    // Eagerly attach & warm up ALL starter-area houses, shops, landmarks & props (zero pop-in on start!)
    this.world.warmupArea(spawn.x, spawn.z, 72);

    // Asynchronously precompile active WebGL shaders to eliminate mid-walk compilation stutter
    const asyncCompiler = (
      this.renderer as unknown as { compileAsync?: (s: THREE.Scene, c: THREE.Camera) => Promise<void> }
    ).compileAsync;
    if (typeof asyncCompiler === 'function') {
      try {
        void asyncCompiler.call(this.renderer, this.scene, this.camera).catch(() => {});
      } catch {
        // Ignore in headless/jsdom WebGL mocks
      }
    }

    this.bindEvents();
    this.animate();
  }

  private spawnStreetCollectibles(): void {
    const collected = new Set(this.store.state.collectedWorldSpawnKeys);
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((sp, idx) => {
        if (sp.buildingId) return; // Indoor spawn
        const key = `${item.id}@${idx}`;
        if (collected.has(key)) return;
        const mesh = createCollectibleMesh(item, key, sp.x, sp.z, this.world.glowTexture);
        this.exteriorGroup.add(mesh.mesh);
        this.streetCollectibles.push(mesh);
      });
    }
  }

  private syncStreetCollectibles(): void {
    const collected = new Set(this.store.state.collectedWorldSpawnKeys);
    const activeKeys = new Set<string>();
    for (let i = this.streetCollectibles.length - 1; i >= 0; i--) {
      const c = this.streetCollectibles[i];
      if (collected.has(c.spawnKey)) {
        this.exteriorGroup.remove(c.mesh);
        this.streetCollectibles.splice(i, 1);
      } else {
        activeKeys.add(c.spawnKey);
      }
    }
    let added = false;
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((sp, idx) => {
        if (sp.buildingId) return;
        const key = `${item.id}@${idx}`;
        if (collected.has(key) || activeKeys.has(key)) return;
        const mesh = createCollectibleMesh(item, key, sp.x, sp.z, this.world.glowTexture);
        this.exteriorGroup.add(mesh.mesh);
        this.streetCollectibles.push(mesh);
        added = true;
      });
    }
    if (added) {
      this.cullCheckAccum = 99;
    }
  }

  public getLiveBuildingDoorPosition(buildingId: BuildingId): { x: number; z: number } | null {
    const marker = this.world.entrances.get(buildingId);
    if (marker) return { ...marker };
    const b = getBuildingById(buildingId);
    return b ? getBuildingDoorPosition(b) : null;
  }

  public warmupStartingArea(): void {
    // Preload houses, shops, bookstores, produce stalls, and nearby characters around the starting area
    // so first start on a fresh machine feels silky-smooth right away!
    const {x:px,z:pz} = this.currentInterior ? this.exteriorReturnPos : this.player.group.position;
    this.world.warmupArea(px,pz,96);
    const warmActorSq = 95 * 95;
    for (let i = 0; i < this.wandererNpcs.length; i++) {
      const w = this.wandererNpcs[i];
      const dx = w.group.position.x - px;
      const dz = w.group.position.z - pz;
      if (dx * dx + dz * dz <= warmActorSq && w.ensureGlbAttached) {
        w.ensureGlbAttached();
        w.ensureGlbAttached = undefined;
      }
    }
  }

  public getFps(): number {
    return this.currentFps;
  }

  private computeTargetPixelRatio(): number {
    const rawDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const cap = this.engineProfile.pixelRatioCap;
    const isFirefoxProfile = this.engineProfile.engine === 'firefox';
    if (this.isSoftwareWebGL) {
      return Math.min(rawDpr, Math.min(cap, 0.85));
    }
    if (this.textureQuality === 'low') {
      // Keep Firefox & low-tier crisp (>= 1.0-1.15x) instead of blurry sub-native 0.65x mud!
      return Math.min(rawDpr, Math.min(cap, isFirefoxProfile ? 1.15 : 1.0));
    }
    if (this.textureQuality === 'medium') {
      return Math.min(rawDpr, Math.min(cap, 1.25));
    }
    return Math.min(rawDpr, cap);
  }

  public getBrowserEngineMode(): BrowserEngineMode {
    return this.browserEngineMode;
  }

  public setBrowserEngineMode(mode: BrowserEngineMode): void {
    this.browserEngineMode = mode;
    this.engineProfile = resolveEngineProfile(mode, this.lowPerfMode || this.detailQuality === 'low');
    this.applyGraphicsQuality(this.textureQuality, this.detailQuality);
  }

  public getEngineDiagnostics(): EngineDiagnostics {
    const info = this.renderer.info;
    return {
      mode: this.browserEngineMode,
      detectedEngine: this.detectedBrowserEngine,
      activeEngine: this.engineProfile.engine,
      profileLabel: this.engineProfile.label,
      profileSummary: this.engineProfile.summary,
      pixelRatio: Math.round(this.renderer.getPixelRatio() * 100) / 100,
      pixelRatioCap: this.engineProfile.pixelRatioCap,
      antialias: this.engineProfile.antialias,
      shadowsEnabled: this.store.shadowsEnabled,
      houseCullDist: this.engineProfile.houseCullDist,
      decorCullDist: this.engineProfile.decorCullDist,
      critterCullDist: 54,
      ambientHz: this.engineProfile.ambientHz,
      maxTextureAnisotropy: this.engineProfile.maxTextureAnisotropy,
      cullExtraHouses: this.engineProfile.cullExtraHouses,
      fps: this.currentFps,
      drawCalls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      gpuRenderer: this.gpuRendererName,
      isSoftwareWebGL: this.isSoftwareWebGL
    };
  }

  public getPerformanceStats(): {
    fps: number;
    frameMs: number;
    drawCalls: number;
    triangles: number;
    geometries: number;
    textures: number;
    programs: number;
    pixelRatio: number;
    heapMb: number | null;
    textureQuality: QualityTier;
    detailQuality: QualityTier;
    location: string;
    gpuRenderer: string;
    isSoftwareWebGL: boolean;
    browserEngineMode: BrowserEngineMode;
    activeEngine: ResolvedBrowserEngine;
    engineProfileLabel: string;
  } {
    const info = this.renderer.info;
    const perfMem = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory;
    const heapMb =
      perfMem && typeof perfMem.usedJSHeapSize === 'number'
        ? Math.round((perfMem.usedJSHeapSize / (1024 * 1024)) * 10) / 10
        : null;
    return {
      fps: this.currentFps,
      frameMs: this.currentFps > 0 ? Math.round((1000 / this.currentFps) * 10) / 10 : 0,
      drawCalls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs ? info.programs.length : 0,
      pixelRatio: Math.round(this.renderer.getPixelRatio() * 100) / 100,
      heapMb,
      textureQuality: this.textureQuality,
      detailQuality: this.detailQuality,
      location: this.currentInterior ? `Interior: ${this.currentInterior.building.name}` : 'Toronno Streets',
      gpuRenderer: this.gpuRendererName,
      isSoftwareWebGL: this.isSoftwareWebGL,
      browserEngineMode: this.browserEngineMode,
      activeEngine: this.engineProfile.engine,
      engineProfileLabel: this.engineProfile.label
    };
  }

  public setLowPerformanceMode(enabled: boolean): void {
    this.lowPerfMode = enabled;
    const tier: QualityTier = enabled ? 'low' : 'medium';
    this.applyGraphicsQuality(tier, tier);
  }

  public applyGraphicsQuality(textureQuality: QualityTier, detailQuality: QualityTier): void {
    this.textureQuality = textureQuality;
    this.detailQuality = detailQuality;
    this.lowPerfMode = detailQuality === 'low';
    this.engineProfile = resolveEngineProfile(this.browserEngineMode, this.lowPerfMode);

    const profile = this.engineProfile;
    const targetDpr = this.computeTargetPixelRatio();
    this.viewportW = this.container.clientWidth || window.innerWidth;
    this.viewportH = this.container.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(targetDpr);
    this.renderer.setSize(this.viewportW, this.viewportH);
    this.refreshCanvasRect();


    const uQualityUniform = this.world.liquidMaterial?.uniforms?.uQuality;
    if (uQualityUniform) {
      const requestedQuality = this.textureQuality === 'low' ? 0 : this.textureQuality === 'medium' ? 1 : 2;
      const isFirefoxProfile = profile.engine === 'firefox';
      const adjusted = isFirefoxProfile && this.textureQuality === 'medium' ? 0 : requestedQuality;
      uQualityUniform.value = Math.min(adjusted, profile.liquidShaderQualityCap);
    }

    const maxAniso = this.renderer.capabilities?.getMaxAnisotropy
      ? this.renderer.capabilities.getMaxAnisotropy()
      : 4;
    const desiredTierAniso =
      this.textureQuality === 'low' ? (this.isSoftwareWebGL ? 1 : 2) : this.textureQuality === 'medium' ? 2 : 4;
    const targetAnisotropy = Math.min(desiredTierAniso, profile.maxTextureAnisotropy, maxAniso);
    setModelTextureAnisotropy(targetAnisotropy);
    const seenTextures = new Set<THREE.Texture>();
    const applyTexAniso = (tex: unknown): void => {
      if (tex && (tex as THREE.Texture).isTexture && !seenTextures.has(tex as THREE.Texture)) {
        const t = tex as THREE.Texture;
        seenTextures.add(t);
        if (t.anisotropy !== targetAnisotropy) {
          t.anisotropy = targetAnisotropy;
          t.needsUpdate = true;
        }
      }
    };
    this.scene.traverse((obj) => {
      const matProp = (obj as THREE.Mesh).material;
      if (!matProp) return;
      const mats = Array.isArray(matProp) ? matProp : [matProp];
      for (const m of mats) {
        const std = m as THREE.MeshStandardMaterial;
        applyTexAniso(std.map);
        applyTexAniso(std.normalMap);
        applyTexAniso(std.roughnessMap);
        applyTexAniso(std.metalnessMap);
        applyTexAniso(std.emissiveMap);
        applyTexAniso(std.aoMap);
      }
    });

    this.camera.far = this.getBaseCameraFar();
    this.camera.updateProjectionMatrix();
    this.lastAppliedCamFar = this.camera.far;
    if (this.store.state.phase !== 'modern_toronto') {
      this.fog.density =
        this.detailQuality === 'low' ? 0.0080 : this.detailQuality === 'medium' ? 0.0074 : 0.0066;
    }

    const detailHouseScale =
      this.detailQuality === 'low' ? 0.96 : this.detailQuality === 'medium' ? 1.0 : 1.12;
    const detailDecorScale =
      this.detailQuality === 'low' ? 0.96 : this.detailQuality === 'medium' ? 1.0 : 1.12;
    this.pedestrians.setReducedMotionBudget(this.detailQuality === 'low');
    this.world.setPerfProfile({
      lowPerf: this.lowPerfMode,
      houseCullDist: Math.round(profile.houseCullDist * detailHouseScale),
      decorCullDist: Math.round(profile.decorCullDist * detailDecorScale),
      ambientHz: profile.ambientHz,
      cullExtraHouses: profile.cullExtraHouses
    });
    this.cullDirty = true;
    this.cullCheckAccum = 99;
    this.overlayAccum = 99;
    this.updateDistanceCulling(this.player.group.position.x, this.player.group.position.z);
  }

  private isForceSpawnSecondaryActive(): boolean {
    return (
      this.forceSpawnAllSecondary ||
      Boolean((this.store.state as { forceSpawnAllSecondaryNpcs?: boolean }).forceSpawnAllSecondaryNpcs)
    );
  }

  private isWandererUnlocked(wandererId: string): boolean {
    if (this.isForceSpawnSecondaryActive()) return true;
    if (GameSceneController.ALWAYS_PRESENT_WANDERERS.has(wandererId)) return true;
    if (wandererId === 'wanderer_hairy_magg' && this.store.state.rapFeudStep) return true;
    const storeAny = this.store as unknown as { isSecondaryWandererUnlocked?: (id: string) => boolean };
    return typeof storeAny.isSecondaryWandererUnlocked === 'function'
      ? storeAny.isSecondaryWandererUnlocked(wandererId)
      : true;
  }

  private isPositionOffScreen(wx: number, wz: number, px: number, pz: number): boolean {
    const dx = wx - px;
    const dz = wz - pz;
    if (dx * dx + dz * dz > 48 * 48) return true;
    this.offscreenProjBuf.set(wx, 1.5, wz).project(this.camera);
    return (
      Math.abs(this.offscreenProjBuf.x) > 1.12 ||
      Math.abs(this.offscreenProjBuf.y) > 1.12 ||
      this.offscreenProjBuf.z > 1 ||
      this.offscreenProjBuf.z < -1
    );
  }

  public enterCinemaWithDirector(cinemaId: BuildingId, directorId: string): void {
    this.pendingForcedCinemaDirectorId = directorId;
    this.enterBuildingScene(cinemaId, false, () => this.callbacks.onEnterBuilding(cinemaId), true);
  }

  public forceSpawnSecondaryNpcs(): void {
    this.forceSpawnAllSecondary = true;
    this.hasPendingSecondarySpawns = false;
    for (let i = 0; i < this.wandererNpcs.length; i++) {
      const w = this.wandererNpcs[i];
      this.spawnedSecondaryIds.add(w.spec.id);
      w.group.visible = true;
    }
    this.cullDirty = true;
    this.cullCheckAccum = 99;
    this.overlayAccum = 99;
    this.syncProgressVisuals();
  }

  /**
   * Debug helper: summons the super-rare
   * Oracle Myhat Mycandy right beside Dillon's current outdoor spot (safely clear of colliders).
   */
  public summonHiddenNpcNearPlayer(): { x: number; z: number } | null {
    if(this.passingEncounter() || this.myhatDustVanish) return null;
    if (this.currentInterior) {
      const spot = this.store.getMyhatCurrentSpot();
      this.exitBuildingScene();
      this.teleportExterior(spot.x, spot.z + 3.8);
    }
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    const candidateOffsets: [number, number][] = [
      [3.8, 2.2],
      [-3.8, 2.2],
      [0, -4.0],
      [4.2, -1.8],
      [-4.2, -1.8]
    ];
    let sx = px + 3.8;
    let sz = pz + 2.2;
    for (const [ox, oz] of candidateOffsets) {
      const resolved = this.resolveCollisions(px + ox, pz + oz, this.world.colliders);
      if (Math.hypot(resolved.x - px, resolved.z - pz) >= 2.2) {
        sx = resolved.x;
        sz = resolved.z;
        break;
      }
    }
    const myhat = this.wandererNpcs.find((w) => w.spec.id === MYHAT_MYCANDY_ID);
    if (myhat) {
      myhat.group.visible = true;
      myhat.group.position.set(sx, walkSurfaceY(sx,sz), sz);
      myhat.group.rotation.y = Math.atan2(px - sx, pz - sz);
      myhat.group.scale.setScalar(1);
    }
    this.cullDirty = true;
    this.cullCheckAccum = 99;
    this.overlayAccum = 99;
    return { x: sx, z: sz };
  }

  /**
   * Fog-aligned squared-distance visibility culling across the 720m × 442m nocturnal map.
   * Keeps ONLY entities within the active BrowserEngineProfile horizon visible, slashing
   * rendered draw calls, skeletal mixers, and per-frame matrix work without popping.
   */
  private updateDistanceCulling(px: number, pz: number): void {
    if (this.currentInterior) return;
    this.lastCullX = px;
    this.lastCullZ = pz;
    this.cullDirty = false;
    const profile = this.engineProfile;
    const radius =
      this.detailQuality === 'low'
        ? Math.min(66, profile.decorCullDist)
        : this.detailQuality === 'medium'
          ? Math.min(92, profile.decorCullDist)
          : Math.min(112, profile.decorCullDist);
    const radiusSq = radius * radius;
    // Camera-matched actor cull radius (viewport sees ~38m; 54..76m keeps generous off-screen margin while cutting rendered GLBs by ~50%!)
    const actorRadius =
      this.detailQuality === 'low'
        ? Math.min(54, radius)
        : this.detailQuality === 'medium'
          ? Math.min(64, radius)
          : Math.min(76, radius);
    const actorRadiusSq = actorRadius * actorRadius;
    const actorStreamSq = (actorRadius + 14) * (actorRadius + 14);
    // All tiers retain the same flocks and animal sight lines.
    const skyRadius = 92;
    const skyRadiusSq = skyRadius * skyRadius;
    const housePortalDist = profile.houseCullDist;
    const housePortalSq = housePortalDist * housePortalDist;
    const critterRadius = 54;
    const critterRadiusSq = critterRadius * critterRadius;

    for (let i = 0; i < this.streetNpcs.length; i++) {
      const n = this.streetNpcs[i];
      const dx = n.group.position.x - px;
      const dz = n.group.position.z - pz;
      n.group.visible = dx * dx + dz * dz <= actorRadiusSq;
    }
    this.hasPendingSecondarySpawns = false;
    let lazyGlbBudget = 6;
    for (let i = 0; i < this.wandererNpcs.length; i++) {
      const w = this.wandererNpcs[i];
      const id = w.spec.id;
      const unlocked = this.isWandererUnlocked(id);
      if (!unlocked) {
        this.spawnedSecondaryIds.delete(id);
        w.group.visible = false;
        continue;
      }
      this.spawnedSecondaryIds.add(id);
      const dx = w.group.position.x - px;
      const dz = w.group.position.z - pz;
      const distSq = dx * dx + dz * dz;
      if (distSq <= actorStreamSq && w.ensureGlbAttached) {
        if (lazyGlbBudget > 0) {
          w.ensureGlbAttached();
          w.ensureGlbAttached = undefined;
          lazyGlbBudget--;
        } else {
          this.hasPendingSecondarySpawns = true;
        }
      }
      w.group.visible = distSq <= actorRadiusSq && !w.ensureGlbAttached;
    }
    for (let i = 0; i < this.streetCollectibles.length; i++) {
      const c = this.streetCollectibles[i];
      const dx = c.x - px;
      const dz = c.z - pz;
      c.mesh.visible = dx * dx + dz * dz <= actorRadiusSq;
    }
    for (let i = 0; i < this.critters.length; i++) {
      const c = this.critters[i];
      const dx = c.homeX - px;
      const dz = c.homeZ - pz;
      const distSq = dx * dx + dz * dz;
      c.group.visible = distSq <= critterRadiusSq;
    }
    for (let i = 0; i < this.crows.length; i++) {
      const c = this.crows[i];
      const dx = c.centerX - px;
      const dz = c.centerZ - pz;
      c.group.visible = dx * dx + dz * dz <= skyRadiusSq;
    }
    for (let i = 0; i < this.shorelineGulls.length; i++) {
      const g = this.shorelineGulls[i];
      const dx = g.centerX - px;
      const dz = g.centerZ - pz;
      g.group.visible = dx * dx + dz * dz <= skyRadiusSq * 1.45;
    }
    for (let i = 0; i < this.world.doorPortals.length; i++) {
      const dp = this.world.doorPortals[i];
      const dx = dp.doorX - px;
      const dz = dp.doorZ - pz;
      dp.mesh.visible = dx * dx + dz * dz <= housePortalSq &&
        (dp.building.id !== 'ordo_templi_orientis' || this.store.getMajorCollectedCount() >= 22);
    }
    for (let i = 0; i < this.world.bookstoreNodes.length; i++) {
      const b = this.world.bookstoreNodes[i];
      const dx = b.spec.x - px;
      const dz = b.spec.z - pz;
      b.mesh.visible = dx * dx + dz * dz <= housePortalSq;
    }
    for (let i = 0; i < this.world.produceNodes.length; i++) {
      const p = this.world.produceNodes[i];
      const dx = p.spec.x - px;
      const dz = p.spec.z - pz;
      p.mesh.visible = dx * dx + dz * dz <= housePortalSq;
    }
    for (let i = 0; i < this.world.signpostNodes.length; i++) {
      const s = this.world.signpostNodes[i];
      const dx = s.x - px;
      const dz = s.z - pz;
      s.mesh.visible = dx * dx + dz * dz <= radiusSq;
    }
  }

  public syncProgressVisuals(): void {
    const majors = this.store.getMajorCollectedCount();
    this.world.setMajorProgress(this.store.state.treeAwakenedSeen ? 22 : majors);
    this.world.setImmaculateLadyCandles(this.store.state.candlesLitForImmaculateLady ?? 0);
    const isDay = this.store.state.phase === 'modern_toronto';
    this.world.setNightSigns?.(isDay ? 0 : this.store.getTotalCollectedCount());
    const isRented = Boolean(this.store.state.dillonStoreRented) || isDay;
    this.world.setDreamBookstoreProgress(this.store.state.ownedBookIds.length, isRented, isDay);
    this.dillonBookstoreLabel.text = isRented
      ? this.store.state.dreamBookstoreName || "Dillon's Quiet Pages"
      : 'Vacant Spad-Aina Storefront';
    this.dillonBookstoreLabel.sub = isRented
      ? isDay
        ? 'ENTER SUNLIT BOOKSHOP'
        : 'CLICK TO ENTER YOUR BOOKSHOP'
      : 'FOR LEASE · SPEAK TO LANDLORD';
    // Show Secret Quest world entities (Mystical Drake, Skating Ice Prince, Lost Black Pig) whenever their quest is started!
    const startedSecret = new Set(this.store.state.startedSecretQuestIds ?? []);
    const completedSecret = new Set(this.store.state.completedSecretQuestIds ?? []);
    const visibleSecretEntityIds = new Set<string>();
    for (const se of SECRET_WORLD_ENTITIES) {
      const isDrakePersistingForFeud =
        se.id === 'secret_drake' &&
        (startedSecret.has(se.questId) || completedSecret.has(se.questId) || this.store.getRapFeudStep() > 0);
      if ((startedSecret.has(se.questId) && !completedSecret.has(se.questId)) || isDrakePersistingForFeud) {
        // Keep 6ixxer perched high atop The Citadel rim during the opening sweep of his quest intro zoom!
        if (
          se.id === 'secret_drake' &&
          this.sixxerCinematicActive &&
          this.sixxerCinematicElapsed < this.sixxerCinematicDuration * 0.72
        ) {
          continue;
        }
        visibleSecretEntityIds.add(se.id);
      }
    }
    this.world.setVisibleSecretEntities(visibleSecretEntityIds);
    this.world.setCollectedSelfBooks(new Set(this.store.state.ownedBookIds));
    this.syncStreetCollectibles();

    // If Dillon is currently standing inside his own Spad-Aina bookshop and his book count changed (e.g. Debug Add All Books),
    // rebuild the interior shelves live in place so books immediately pack every cedar wall & display table!
    if (this.currentInterior?.building.id === 'dillon_bookstore') {
      const totalOwnedBooks =
        this.store.state.ownedBookIds.length + (this.store.state.unlockedSecretBookIds?.length ?? 0);
      if (totalOwnedBooks !== this.dillonShopRenderedBookCount) {
        const b = this.currentInterior.building;
        this.scene.remove(this.currentInterior.group);
        this.currentInterior.dispose();
        this.currentInterior = createInteriorScene(
          b,
          [],
          [],
          this.world.glowTexture,
          undefined,
          totalOwnedBooks, false, isDay
        );
        this.scene.add(this.currentInterior.group);
        this.dillonShopRenderedBookCount = totalOwnedBooks;
      }
    }

    // Update golden vertical quest beacon over active quest destination (or Lake Aleister Pier when ready to scatter all 78 Arcana!)
    this.syncQuestBeacon();

    if (this.store.state.phase === 'modern_toronto') {
      this.isBurningSequence = false;
      this.burnProgress = 0;
      this.daylightProgress = 1;
      this.applyEnvironmentState(0, 1);
    } else if (
      !this.isBurningSequence &&
      this.cinematicTourMode !== 'daylight' &&
      (this.daylightProgress > 0 || this.burnProgress > 0)
    ) {
      this.burnProgress = 0;
      this.daylightProgress = 0;
      this.applyEnvironmentState(0, 0);
    }

    // Re-evaluate progressive off-screen secondary wanderer visibility immediately on progress changes
    this.cullDirty = true;
    this.cullCheckAccum = 99;
    if (!this.currentInterior) {
      this.updateDistanceCulling(this.player.group.position.x, this.player.group.position.z);
    }
  }

  public startBurningFinale(): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false);
    }
    // Teleport Dillon to University Ave facing Queen's Park & The Citadel for a dramatic skyline vista!
    this.player.group.position.set(-20, 0, 12);
    this.store.setPlayerPosition(-20, 12);
    this.moveTarget = null;
    this.isBurningSequence = true;
    this.burnProgress = 0;
    this.daylightProgress = 0;
    this.sound.setMode('burning');
    this.sound.playFireBurst();
  }

  public setDialogZoom(active: boolean): void {
    this.dialogZoomActive = active;
    if (!active) this.speaker = "";
  }

  private getBaseCameraFar(): number {
    const tierBase =
      this.detailQuality === 'low' ? 145 : this.detailQuality === 'medium' ? 195 : 245;
    return Math.max(tierBase, this.engineProfile.houseCullDist + 55);
  }

  private getBaseNightFogDensity(): number {
    const baseNightFog =
      this.detailQuality === 'low' ? 0.0080 : this.detailQuality === 'medium' ? 0.0074 : 0.0066;
    return baseNightFog + this.currentWeatherFogAdd;
  }

  public toggleIdleOrbitCamera(): boolean {
    if (this.currentInterior || this.store.state.phase === 'title' || this.spaceZoomActive) {
      return false;
    }
    if (this.idleOrbitActive) {
      this.idleOrbitActive = false;
      this.idleOrbitReturning = true;
      this.camYawTarget = 0;
      this.idleSeconds = 0;
    } else {
      this.idleOrbitActive = true;
      this.idleOrbitReturning = false;
      this.idleSeconds = 20;
    }
    return this.idleOrbitActive;
  }

  private computeDesiredZoom(px: number, pz: number): number {
    if (this.dialogZoomActive) return this.currentInterior ? 11.2 : 14.2;
    if (this.currentInterior) return 22.5;
    let baseZoom = 35;
    if (this.isBurningSequence) {
      baseZoom = 44;
    } else {
      const dx = px - TREE_OF_LIFE_POS.x;
      const dz = pz - TREE_OF_LIFE_POS.z;
      if (
        dx * dx + dz * dz < 676 &&
        (this.store.getMajorCollectedCount() >= 10 || this.store.state.treeAwakenedSeen)
      ) {
        baseZoom = 41.5;
      }
    }
    return THREE.MathUtils.clamp(baseZoom + this.debugZoomOffset, 9, 320);
  }

  public playSpaceZoomIntro(startAltitude = 760, duration = 6.2, delaySec = 0): void {
    if (this.currentInterior) return;
    this.spaceZoomActive = true;
    this.spaceZoomElapsed = -Math.max(0, delaySec);
    this.spaceZoomStartAlt = Math.max(90, startAltitude);
    this.spaceZoomDuration = Math.max(1.2, duration);
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    // For full initial city approach, circle around the illuminated Citadel (-34, 84) with its torches
    // and slowly sweeping searchlights before gliding smoothly north onto Dillon at street level!
    this.spaceZoomOrbitCitadel = this.spaceZoomStartAlt > 320;
    if (this.spaceZoomOrbitCitadel) {
      this.spaceZoomOriginX = -34;
      this.spaceZoomOriginZ = 84;
    } else {
      this.spaceZoomOriginX = px;
      this.spaceZoomOriginZ = pz;
    }
    this.camTargetX = px;
    this.camTargetZ = pz;
    this.camVelX = 0;
    this.camVelZ = 0;
    this.lookAheadX = 0;
    this.lookAheadZ = 0;
    this.camZoom = this.spaceZoomStartAlt;
    this.applyCameraTransform();
    this.syncOrbitalAtmosphere(0);
  }

  /**
   * C2-smooth 3-stage cinematic descent curve (used in log-altitude space!):
   * - Stage 1 (t = 0.00..0.32): Poised, contemplative high-orbit drift over Toronno & Lake Aleister
   * - Stage 2 (t = 0.32..0.75): Accelerating atmospheric dive through moonlit cloud wisps
   * - Stage 3 (t = 0.75..1.00): Quintic damped landing with zero velocity/acceleration snap at t = 1
   */
  private computeSpaceZoomEase(t: number): number {
    const x = THREE.MathUtils.clamp(t, 0, 1);
    const p = Math.pow(x, 1.14);
    const s5 = p * p * p * (p * (p * 6 - 15) + 10);
    const s3 = x * x * (3 - 2 * x);
    return THREE.MathUtils.clamp(THREE.MathUtils.lerp(s5, s3, 0.22), 0, 1);
  }

  private get waitingForWhiteout(): boolean {
    return this.cinematicTourMode === 'daylight' && !this.cinematicTourDayVisible;
  }

  private syncOrbitalAtmosphere(spaceZoomT?: number): void {
    if (this.waitingForWhiteout) return;
    const isDay = this.daylightProgress > 0.01;
    const inAerialTour = this.cinematicTourMode !== null;
    const highOrbitAmt = THREE.MathUtils.clamp((this.camZoom - 52) / 185, 0, 1);
    const desiredFar = inAerialTour
      ? Math.max(this.getBaseCameraFar(), 1250)
      : this.spaceZoomActive || this.camZoom > 52
        ? Math.max(this.getBaseCameraFar(), this.camZoom * 4.8 + 1450)
        : this.getBaseCameraFar();
    const desiredNear =
      this.spaceZoomActive || this.camZoom > 64
        ? THREE.MathUtils.lerp(0.5, 3.6, highOrbitAmt)
        : 0.5;
    let desiredFov = 42;
    if (this.spaceZoomActive && spaceZoomT !== undefined) {
      const ease = this.computeSpaceZoomEase(spaceZoomT);
      // Subtle wide-to-intimate lens breath (47deg in high orbit -> exact 42deg at street landing)
      desiredFov = THREE.MathUtils.lerp(47, 42, ease);
    } else if (inAerialTour) {
      desiredFov = 45;
    }

    if (
      Math.abs(desiredFar - this.lastAppliedCamFar) > 2 ||
      Math.abs(desiredNear - this.lastAppliedCamNear) > 0.02 ||
      Math.abs(desiredFov - this.lastAppliedCamFov) > 0.02
    ) {
      this.camera.far = desiredFar;
      this.camera.near = desiredNear;
      this.camera.fov = desiredFov;
      this.camera.updateProjectionMatrix();
      this.lastAppliedCamFar = desiredFar;
      this.lastAppliedCamNear = desiredNear;
      this.lastAppliedCamFov = desiredFov;
    }

    // Harmonize fog density & cosmic void sky color seamlessly with orbitalLake's jagged darkness fade
    const streetFog = isDay
      ? THREE.MathUtils.lerp(this.getBaseNightFogDensity(), 0.0028, this.daylightProgress)
      : this.getBaseNightFogDensity();

    if (this.cinematicTourMode === 'tree') {
      // Gently clear nocturnal fog during elevated aerial Tree Awakening flyover so Tree + skyline shine!
      const elev = THREE.MathUtils.clamp((this.camera.position.y - 24) / 36, 0, 1);
      this.fog.density = THREE.MathUtils.lerp(streetFog, 0.0024, elev * 0.85);
    } else if (this.cinematicTourMode === 'daylight') {
      // Daylight Ending tour manages fog & sky directly via applyEnvironmentState()
      const elev = THREE.MathUtils.clamp((this.camera.position.y - 20) / 45, 0, 1);
      const baseTourFog = THREE.MathUtils.lerp(streetFog, 0.0022, this.daylightProgress);
      this.fog.density = THREE.MathUtils.lerp(baseTourFog, Math.min(baseTourFog, 0.0020), elev * 0.7);
    } else if (this.spaceZoomActive && spaceZoomT !== undefined) {
      const ease = this.computeSpaceZoomEase(spaceZoomT);
      // Stage 1 clear cosmic air -> Stage 2 whisper of indigo mist -> Stage 3 exact nocturnal street fog
      const mistPulse = Math.exp(-Math.pow((spaceZoomT - 0.56) / 0.14, 2)) * 0.00055;
      this.fog.density = THREE.MathUtils.lerp(0.00032, streetFog, Math.pow(ease, 1.85)) + mistPulse * (1 - this.daylightProgress);
    } else if (!this.currentInterior && this.camZoom > 48 && !isDay) {
      // Debug zoom-out (`-` key): gently thin fog as camera ascends so outer city & jagged fade stay crisp!
      this.fog.density = THREE.MathUtils.lerp(streetFog, 0.00065, Math.pow(highOrbitAmt, 0.85));
    } else if (!this.currentInterior && !this.isBurningSequence && this.store.state.phase !== 'modern_toronto') {
      this.fog.density = streetFog;
    }

    // Smoothly darken scene.background & fog.color toward pure cosmic pitch-black (#05040a) at high altitude
    if (
      !this.isBurningSequence &&
      this.cinematicTourMode !== 'daylight' &&
      this.store.state.phase !== 'modern_toronto'
    ) {
      this.orbitalVoidScratch
        .copy(this.nightSkyColor)
        .lerp(this.orbitalVoidColor, Math.pow(highOrbitAmt, 0.72));
      this.scene.background = this.orbitalVoidScratch;
      this.fog.color.copy(this.orbitalVoidScratch);
    } else {
      this.orbitalVoidScratch.copy(this.bgColorScratch);
    }

    const opts = this.orbitalUpdateOptsScratch;
    opts.spaceZoomProgress = spaceZoomT;
    opts.voidColor = this.orbitalVoidScratch;
    opts.fogDensity = this.fog.density;
    opts.lowPerf = this.lowPerfMode || this.detailQuality === 'low';
    opts.playerX = this.player.group.position.x;
    opts.playerZ = this.player.group.position.z;
    this.orbitalLake.update(this.camZoom, this.daylightProgress, this.elapsed, opts);
  }

  private applyCameraTransform(): void {
    if (this.waitingForWhiteout) return;
    let distFactor = 0.94;
    let heightFactor = 0.84;
    let sinYaw = this.camSinYaw;
    let cosYaw = this.camCosYaw;
    let focusX = this.camTargetX;
    let focusZ = this.camTargetZ;

    let lookY = this.dialogZoomActive ? -0.35 : 1.35;
    if (this.spaceZoomActive) {
      const t = THREE.MathUtils.clamp(this.spaceZoomElapsed / this.spaceZoomDuration, 0, 1);
      const ease = this.computeSpaceZoomEase(t);
      const highFactor = 1 - ease;
      if (this.spaceZoomOrbitCitadel) {
        // Circle around The Citadel (~88deg sweep) while descending from high orbit past its torches & spotlights,
        // then smoothly glide north from The Citadel (-34, 84) right down onto Dillon (-36, 38) with zero pop!
        const orbitDecay = Math.pow(highFactor, 1.05);
        const orbitalYaw = this.camYaw + orbitDecay * 1.54;
        sinYaw = Math.sin(orbitalYaw);
        cosYaw = Math.cos(orbitalYaw);
        const pitchCurve = Math.pow(highFactor, 1.12);
        distFactor = THREE.MathUtils.lerp(0.94, 0.82, pitchCurve);
        heightFactor = THREE.MathUtils.lerp(0.84, 1.02, pitchCurve);
        // Stay centered on The Citadel for the first ~45% of approach so the spire & spotlights circle cleanly,
        // then quintic-glide focus onto Dillon's street position during the final descent!
        const glideRaw = THREE.MathUtils.clamp((t - 0.42) / 0.56, 0, 1);
        const focusEase = glideRaw * glideRaw * glideRaw * (glideRaw * (glideRaw * 6 - 15) + 10);
        focusX = THREE.MathUtils.lerp(this.spaceZoomOriginX, this.camTargetX, focusEase);
        focusZ = THREE.MathUtils.lerp(this.spaceZoomOriginZ, this.camTargetZ, focusEase);
        // Elevate look target toward The Citadel's blazing Observation Pod while circling, settling to street level
        lookY = THREE.MathUtils.lerp(1.35, 28, Math.pow(1 - focusEase, 1.35));
      } else {
        // Short AstralUber hop: gentle ~18deg arc directly onto arrival point
        const orbitalYaw = this.camYaw + highFactor * 0.32;
        sinYaw = Math.sin(orbitalYaw);
        cosYaw = Math.cos(orbitalYaw);
        const pitchCurve = Math.pow(highFactor, 1.15);
        distFactor = THREE.MathUtils.lerp(0.94, 0.76, pitchCurve);
        heightFactor = THREE.MathUtils.lerp(0.84, 1.12, pitchCurve);
        const focusEase = Math.pow(ease, 0.75);
        focusX = THREE.MathUtils.lerp(this.spaceZoomOriginX, this.camTargetX, focusEase);
        focusZ = THREE.MathUtils.lerp(this.spaceZoomOriginZ, this.camTargetZ, focusEase);
      }
    } else if (this.camYawOffset !== 0) {
      const yaw = this.camYaw + this.camYawOffset;
      sinYaw = Math.sin(yaw);
      cosYaw = Math.cos(yaw);
    }

    const camDistXZ = this.camZoom * distFactor;
    const camHeight = this.camZoom * heightFactor;
    const baseCamX = focusX + sinYaw * camDistXZ;
    const baseCamY = camHeight;
    const baseCamZ = focusZ + cosYaw * camDistXZ;

    // Animated Multi-Waypoint Aerial City Tours
    if (this.cinematicTourMode && !this.currentInterior) {
      const s5 = (u: number): number => {
        const c = THREE.MathUtils.clamp(u, 0, 1);
        return c * c * c * (c * (c * 6 - 15) + 10);
      };
      // Map the longer plaque intervals onto the original four camera shots.
      const t = Math.max(0, this.cinematicTourElapsed) * (this.closingTour ? 30 / CAPTION_SECONDS : 1);
      const camOut = this.cinematicTourCamPosScratch;
      const lookOut = this.cinematicTourLookScratch;

      if (this.cinematicTourMode === 'tree') {
        const tx = TREE_OF_LIFE_POS.x;
        const tz = TREE_OF_LIFE_POS.z;
        // Waypoints:
        // Beat 0 (0..3.5s): Sweep upward from Dillon over crimson streets & University Ave toward Queen's Pentacle Park
        // Beat 1 (3.5..7.5s): Arc high around the newly risen luminous Qabalistic Tree of Life beside The Citadel
        // Beat 2 (7.5..11.5s): Glide smoothly over downtown Toronno skyline & Lake Aleister reflections
        // Beat 3 (11.5..14.5s): Descend smoothly back to Dillon at street level in Queen's Pentacle Park
        const b0EndCamX = tx - 26;
        const b0EndCamY = 42;
        const b0EndCamZ = tz + 62;
        const b1EndAngle = Math.PI * 0.52;
        const b1EndCamX = tx + Math.sin(b1EndAngle) * 56;
        const b1EndCamY = 44;
        const b1EndCamZ = tz + Math.cos(b1EndAngle) * 56;
        const b2EndCamX = -46;
        const b2EndCamY = 46;
        const b2EndCamZ = 88;
        const b2EndLookX = -26;
        const b2EndLookY = 10;
        const b2EndLookZ = 104;

        // Slower, more majestic 20.0s Tree Awakening sequence (+38% reading time per beat!)
        if (t < 4.8) {
          const e = s5(t / 4.8);
          camOut.set(
            THREE.MathUtils.lerp(this.cinematicTourStartCamPos.x, b0EndCamX, e),
            THREE.MathUtils.lerp(this.cinematicTourStartCamPos.y, b0EndCamY, e) + Math.sin(e * Math.PI) * 6,
            THREE.MathUtils.lerp(this.cinematicTourStartCamPos.z, b0EndCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(this.cinematicTourStartLookAt.x, tx, e),
            THREE.MathUtils.lerp(this.cinematicTourStartLookAt.y, 18, e),
            THREE.MathUtils.lerp(this.cinematicTourStartLookAt.z, tz, e)
          );
        } else if (t < 10.4) {
          const u = (t - 4.8) / 5.6;
          const e = s5(u);
          const startAng = Math.atan2(b0EndCamX - tx, b0EndCamZ - tz);
          const ang = THREE.MathUtils.lerp(startAng, b1EndAngle, e);
          const rad = THREE.MathUtils.lerp(67, 56, e);
          camOut.set(
            tx + Math.sin(ang) * rad,
            THREE.MathUtils.lerp(b0EndCamY, b1EndCamY, e) + Math.sin(u * Math.PI) * 5.5,
            tz + Math.cos(ang) * rad
          );
          lookOut.set(tx, THREE.MathUtils.lerp(18, 22, e), tz);
        } else if (t < 16.0) {
          const e = s5((t - 10.4) / 5.6);
          camOut.set(
            THREE.MathUtils.lerp(b1EndCamX, b2EndCamX, e) + Math.sin(e * Math.PI) * 18,
            THREE.MathUtils.lerp(b1EndCamY, b2EndCamY, e) + Math.sin(e * Math.PI) * 8,
            THREE.MathUtils.lerp(b1EndCamZ, b2EndCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(tx, b2EndLookX, e),
            THREE.MathUtils.lerp(22, b2EndLookY, e),
            THREE.MathUtils.lerp(tz, b2EndLookZ, e)
          );
        } else {
          const e = s5((t - 16.0) / 4.0);
          const landZoom = this.computeDesiredZoom(this.player.group.position.x, this.player.group.position.z);
          const landCamX = this.player.group.position.x + this.camSinYaw * landZoom * 0.94;
          const landCamY = landZoom * 0.84;
          const landCamZ = this.player.group.position.z + this.camCosYaw * landZoom * 0.94;
          camOut.set(
            THREE.MathUtils.lerp(b2EndCamX, landCamX, e),
            THREE.MathUtils.lerp(b2EndCamY, landCamY, e),
            THREE.MathUtils.lerp(b2EndCamZ, landCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(b2EndLookX, this.player.group.position.x, e),
            THREE.MathUtils.lerp(b2EndLookY, 1.35, e),
            THREE.MathUtils.lerp(b2EndLookZ, this.player.group.position.z, e)
          );
        }
      } else {
        // 'daylight' Ending Tour (30.0s — unhurried, contemplative 4-stage reveal):
        // Beat 0 (0..7.5s): Swoop low over Lake Aleister as golden sparks scatter across the water
        // Beat 1 (7.5..15.0s): Rise dramatically above Harbourfront & The Citadel as crimson fog clears to morning sun
        // Beat 2 (15.0..22.5s): Glide peacefully across sunlit downtown Toronno (King, Queen, Spad-Aina, Queen's Park)
        // Beat 3 (22.5..30.0s): Descend gently to Dillon on the sunlit street (-20, 12)
        const b0EndCamX = -14;
        const b0EndCamY = 14;
        const b0EndCamZ = 166;
        const b0EndLookX = -32;
        const b0EndLookY = 4.5;
        const b0EndLookZ = 122;

        const b1EndCamX = 28;
        const b1EndCamY = 64;
        const b1EndCamZ = 108;
        const b1EndLookX = -24;
        const b1EndLookY = 20;
        const b1EndLookZ = 18;

        const b2MidCamX = -58;
        const b2MidCamY = 48;
        const b2MidCamZ = -18;
        const b2MidLookX = TREE_OF_LIFE_POS.x;
        const b2MidLookY = 18;
        const b2MidLookZ = TREE_OF_LIFE_POS.z;

        const b2EndCamX = -25;
        const b2EndCamY = 42;
        const b2EndCamZ = 34;
        const b2EndLookX = -20;
        const b2EndLookY = 6;
        const b2EndLookZ = 12;

        if (t < 7.5) {
          const e = s5(t / 7.5);
          camOut.set(
            THREE.MathUtils.lerp(this.cinematicTourStartCamPos.x, b0EndCamX, e),
            THREE.MathUtils.lerp(this.cinematicTourStartCamPos.y, b0EndCamY, e),
            THREE.MathUtils.lerp(this.cinematicTourStartCamPos.z, b0EndCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(this.cinematicTourStartLookAt.x, b0EndLookX, e),
            THREE.MathUtils.lerp(this.cinematicTourStartLookAt.y, b0EndLookY, e),
            THREE.MathUtils.lerp(this.cinematicTourStartLookAt.z, b0EndLookZ, e)
          );
        } else if (t < 15.0) {
          const e = s5((t - 7.5) / 7.5);
          camOut.set(
            THREE.MathUtils.lerp(b0EndCamX, b1EndCamX, e),
            THREE.MathUtils.lerp(b0EndCamY, b1EndCamY, e) + Math.sin(e * Math.PI) * 7,
            THREE.MathUtils.lerp(b0EndCamZ, b1EndCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(b0EndLookX, b1EndLookX, e),
            THREE.MathUtils.lerp(b0EndLookY, b1EndLookY, e),
            THREE.MathUtils.lerp(b0EndLookZ, b1EndLookZ, e)
          );
        } else if (t < 18.75) {
          const e = s5((t - 15.0) / 3.75);
          camOut.set(
            THREE.MathUtils.lerp(b1EndCamX, b2MidCamX, e),
            THREE.MathUtils.lerp(b1EndCamY, b2MidCamY, e),
            THREE.MathUtils.lerp(b1EndCamZ, b2MidCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(b1EndLookX, b2MidLookX, e),
            THREE.MathUtils.lerp(b1EndLookY, b2MidLookY, e),
            THREE.MathUtils.lerp(b1EndLookZ, b2MidLookZ, e)
          );
        } else if (t < 22.5) {
          const e = s5((t - 18.75) / 3.75);
          camOut.set(
            THREE.MathUtils.lerp(b2MidCamX, b2EndCamX, e),
            THREE.MathUtils.lerp(b2MidCamY, b2EndCamY, e),
            THREE.MathUtils.lerp(b2MidCamZ, b2EndCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(b2MidLookX, b2EndLookX, e),
            THREE.MathUtils.lerp(b2MidLookY, b2EndLookY, e),
            THREE.MathUtils.lerp(b2MidLookZ, b2EndLookZ, e)
          );
        } else {
          const e = s5((t - 22.5) / 7.5);
          const landZoom = this.computeDesiredZoom(-20, 12);
          const landCamX = -20 + Math.sin(this.finaleStreetYaw) * landZoom * 0.94;
          const landCamY = landZoom * 0.84;
          const landCamZ = 12 + Math.cos(this.finaleStreetYaw) * landZoom * 0.94;
          camOut.set(
            THREE.MathUtils.lerp(b2EndCamX, landCamX, e),
            THREE.MathUtils.lerp(b2EndCamY, landCamY, e),
            THREE.MathUtils.lerp(b2EndCamZ, landCamZ, e)
          );
          lookOut.set(
            THREE.MathUtils.lerp(b2EndLookX, -20, e),
            THREE.MathUtils.lerp(b2EndLookY, 1.35, e),
            THREE.MathUtils.lerp(b2EndLookZ, 12, e)
          );
        }
      }

      if(this.closingTour && this.closingTour.elapsed>=CAPTION_SECONDS){
        this.landingCamera.copy(camOut);
        flyover(this.closingTour.progress,camOut,lookOut,this.landingCamera);
      }
      this.camera.position.copy(camOut);
      this.camera.lookAt(lookOut);
      return;
    }

    // Sixxer the Drake Citadel-rim intro swoop: zooms cleanly up to the top of The Citadel
    // to show him perched on the observation rim, holds briefly, then glides back down!
    if (this.sixxerCinematicActive && !this.currentInterior) {
      // Preserve the original travel curves and give the rim another two seconds.
      const seconds = this.sixxerCinematicElapsed;
      const t = seconds < 1.344 ? seconds/4.8 : seconds < 5.264
        ? .28 + .4 * (seconds-1.344)/3.92 : Math.min(1,(seconds-2)/4.8);
      let env = 1;
      if (t < 0.28) {
        const u = t / 0.28;
        env = u * u * (3 - 2 * u);
      } else if (t > 0.68) {
        const u = (1 - t) / 0.32;
        env = u * u * (3 - 2 * u);
      }
      const drakeNode = this.world.secretEntityNodes.find((s) => s.spec.id === 'secret_drake');
      const rimX = drakeNode && drakeNode.mesh.userData.perchedOnRim ? drakeNode.mesh.position.x : -34;
      const rimY = drakeNode && drakeNode.mesh.userData.perchedOnRim ? drakeNode.mesh.position.y + 1.15 : 52.8;
      const rimZ = drakeNode && drakeNode.mesh.userData.perchedOnRim ? drakeNode.mesh.position.z : 78.45;
      // Illuminate the perched 6ixxer the Drake dramatically as the camera arrives at the Citadel rim!
      const beamEnv = THREE.MathUtils.clamp((env - 0.32) / 0.68, 0, 1);
      if (this.sixxerRimLight) {
        this.sixxerRimLight.position.set(rimX + 2.2, rimY + 3.4, rimZ - 2.6);
        this.sixxerRimLight.intensity = beamEnv * (11.5 + Math.sin(t * Math.PI * 6) * 1.4);
      }
      if (this.sixxerRimHalo) {
        this.sixxerRimHalo.position.set(rimX, rimY + 0.6, rimZ);
        this.sixxerRimHalo.visible = beamEnv > 0.02;
        const sc = 5.2 + beamEnv * 5.6 + Math.sin(t * Math.PI * 5) * 0.6;
        this.sixxerRimHalo.scale.set(sc, sc, 1);
        (this.sixxerRimHalo.material as THREE.SpriteMaterial).opacity = beamEnv * 0.78;
      }
      const sway = Math.sin(t * Math.PI * 1.4) * 3.8;
      const rimCamX = rimX + 11.5 + sway;
      const rimCamY = rimY + 4.4;
      const rimCamZ = rimZ - 15.5;
      this.camera.position.set(
        THREE.MathUtils.lerp(baseCamX, rimCamX, env),
        THREE.MathUtils.lerp(baseCamY, rimCamY, env),
        THREE.MathUtils.lerp(baseCamZ, rimCamZ, env)
      );
      this.camera.lookAt(
        THREE.MathUtils.lerp(focusX, rimX, env),
        THREE.MathUtils.lerp(lookY, rimY, env),
        THREE.MathUtils.lerp(focusZ, rimZ, env)
      );
      return;
    }

    // Post-Fool Tree of Life dramatic pullback showcase OR clickable hovering aerial circling orbit!
    if (this.treeRevealActive && !this.currentInterior) {
      const t = THREE.MathUtils.clamp(this.treeRevealElapsed / this.treeRevealDuration, 0, 1);
      // Smooth 0 -> 1 -> 0 envelope: pull out (0..0.24), circle & admire (0.24..0.76), return smoothly to street level (0.76..1)
      let env = 1;
      if (t < 0.24) {
        const u = t / 0.24;
        env = u * u * (3 - 2 * u);
      } else if (t > 0.76) {
        const u = (1 - t) / 0.24;
        env = u * u * (3 - 2 * u);
      }
      const angle = t * Math.PI * 1.15 - 0.35;
      const orbitR = 54;
      const treeCamX = TREE_OF_LIFE_POS.x + Math.sin(angle) * orbitR;
      const treeCamY = 38 + Math.sin(t * Math.PI * 2) * 5;
      const treeCamZ = TREE_OF_LIFE_POS.z + Math.cos(angle) * orbitR;
      this.camera.position.set(
        THREE.MathUtils.lerp(baseCamX, treeCamX, env),
        THREE.MathUtils.lerp(baseCamY, treeCamY, env),
        THREE.MathUtils.lerp(baseCamZ, treeCamZ, env)
      );
      this.camera.lookAt(
        THREE.MathUtils.lerp(focusX, TREE_OF_LIFE_POS.x, env),
        THREE.MathUtils.lerp(lookY, 21, env),
        THREE.MathUtils.lerp(focusZ, TREE_OF_LIFE_POS.z, env)
      );
      return;
    }

    if ((this.treeOrbitActive || this.treeOrbitBlend > 0.002) && !this.currentInterior) {
      const b = this.treeOrbitBlend;
      const smoothB = b * b * (3 - 2 * b);
      const angle = this.treeOrbitElapsed * 0.42;
      const orbitR = 46 + Math.sin(this.treeOrbitElapsed * 0.65) * 4.5;
      const hoverY = 36 + Math.sin(this.treeOrbitElapsed * 0.9) * 6.5;
      const treeCamX = TREE_OF_LIFE_POS.x + Math.sin(angle) * orbitR;
      const treeCamZ = TREE_OF_LIFE_POS.z + Math.cos(angle) * orbitR;
      this.camera.position.set(
        THREE.MathUtils.lerp(baseCamX, treeCamX, smoothB),
        THREE.MathUtils.lerp(baseCamY, hoverY, smoothB),
        THREE.MathUtils.lerp(baseCamZ, treeCamZ, smoothB)
      );
      this.camera.lookAt(
        THREE.MathUtils.lerp(focusX, TREE_OF_LIFE_POS.x, smoothB),
        THREE.MathUtils.lerp(lookY, 20 + Math.sin(this.treeOrbitElapsed * 0.7) * 3.5, smoothB),
        THREE.MathUtils.lerp(focusZ, TREE_OF_LIFE_POS.z, smoothB)
      );
      return;
    }

    this.camera.position.set(baseCamX, baseCamY, baseCamZ);
    this.camera.lookAt(focusX, lookY, focusZ);
  }

  /**
   * Dramatic post-Fool (Atu 0) showcase: positions Dillon in Queen's Pentacle Park,
   * rapidly grows & illuminates the Qabalistic Tree of Life, pulls the camera out
   * and arcs around the shining monument, then glides smoothly back to street level.
   */
  public playTreeAwakeningCinematic(): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false, () => this.callbacks.onExitBuilding());
    }
    this.stopTreeAerialOrbit();
    this.teleportExterior(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z + 20);
    this.spaceZoomActive = false;
    this.idleOrbitActive = false;
    this.world.triggerTreeGrowthBurst();
    this.sound.playTreeErupt();
    this.treeRevealActive = true;
    this.treeRevealElapsed = 0;
  }

  /**
   * Starts a continuous hovering aerial circling animation around the awakened Tree of Life
   * with boosted golden-white (or neon daytime) radiance. Click anywhere or press Esc to return.
   */
  public startTreeAerialOrbit(): void {
    if (this.currentInterior) return;
    this.treeRevealActive = false;
    this.spaceZoomActive = false;
    this.idleOrbitActive = false;
    this.moveTarget = null;
    this.pendingAction = null;
    this.treeOrbitActive = true;
    this.treeOrbitElapsed = 0;
    this.world.setTreeRadiantBoost(1.0);
    this.sound.playGothicCue?.('iron_chime', { volumeScale: 0.9 });
    this.callbacks.onTreeOrbitChange?.(true);
  }

  public stopTreeAerialOrbit(): void {
    if (!this.treeOrbitActive) return;
    this.treeOrbitActive = false;
    this.world.setTreeRadiantBoost(0);
    this.callbacks.onTreeOrbitChange?.(false);
  }

  public isTreeAerialOrbitActive(): boolean {
    return this.treeOrbitActive;
  }

  /**
   * Quick dramatic zoom up to the observation rim of The Citadel when starting "The Six" quest,
   * showing Sixxer the Drake perched above Toronno with all panes/labels hidden, then gliding
   * smoothly back to street level where he now awaits below beside The Citadel.
   */
  public playSixxerRimCinematic(onComplete?: () => void): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false, () => this.callbacks.onExitBuilding());
    }
    this.stopTreeAerialOrbit();
    this.treeRevealActive = false;
    this.spaceZoomActive = false;
    this.idleOrbitActive = false;
    this.moveTarget = null;
    this.pendingAction = null;
    this.sixxerCinematicActive = true;
    this.sixxerCinematicElapsed = 0;
    this.sixxerCinematicOnComplete = onComplete ?? null;
    if (!this.sixxerRimLight) {
      this.sixxerRimLight = new THREE.PointLight(0xffd978, 0, 32, 1.4);
      this.sixxerRimLight.visible = false;
      this.exteriorGroup.add(this.sixxerRimLight);
    }
    this.sixxerRimLight.visible = true;
    if (!this.sixxerRimHalo) {
      const haloMat = new THREE.SpriteMaterial({
        map: this.world.glowTexture,
        color: 0xffdf85,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      this.sixxerRimHalo = new THREE.Sprite(haloMat);
      this.sixxerRimHalo.visible = false;
      this.exteriorGroup.add(this.sixxerRimHalo);
    }
    this.syncProgressVisuals();
    this.sound.playGothicCue?.('iron_chime', { volumeScale: 0.85 });
    this.callbacks.onSixxerCinematicChange?.(true);
  }

  public isSixxerCinematicActive(): boolean {
    return this.sixxerCinematicActive;
  }

  /**
   * Slowly dissolves super-rare Oracle Myhat Mycandy into drifting golden-ash dust particles
   * after ending dialogue, then quietly relocates him to his next spot across Toronno.
   */
  public playMyhatDustVanish(nextX: number, nextZ: number): void {
    const entry = this.wandererNpcs.find((w) => w.spec.id === 'wanderer_myhat_mycandy');
    if (!entry) return;
    if (this.myhatDustVanish) {
      this.exteriorGroup.remove(this.myhatDustVanish.points);
      this.myhatDustVanish.points.geometry.dispose();
      (this.myhatDustVanish.points.material as THREE.Material).dispose();
      this.myhatDustVanish = null;
    }

    const originX = entry.group.position.x;
    const originZ = entry.group.position.z;
    const count = 64;
    const posArr = new Float32Array(count * 3);
    const velArr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.random() * 0.65;
      posArr[i * 3] = originX + Math.cos(ang) * rad;
      posArr[i * 3 + 1] = 0.18 + Math.random() * 1.72;
      posArr[i * 3 + 2] = originZ + Math.sin(ang) * rad;
      velArr[i * 3] = (Math.random() - 0.5) * 0.65 + 0.25;
      velArr[i * 3 + 1] = 0.38 + Math.random() * 0.72;
      velArr[i * 3 + 2] = (Math.random() - 0.5) * 0.65;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xf5dfb0,
      map: this.world.glowTexture,
      size: 0.42,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const points = new THREE.Points(geo, mat);
    this.exteriorGroup.add(points);
    this.sound.playGothicCue?.('breeze_chime', { volumeScale: 0.72 });

    this.myhatDustVanish = {
      entry,
      points,
      velocities: velArr,
      elapsed: 0,
      duration: 2.4,
      nextX,
      nextZ
    };
  }

  public isCinematicTourActive(): boolean {
    return this.cinematicTourMode !== null;
  }

  public getCinematicTourMode(): 'tree' | 'daylight' | null {
    return this.cinematicTourMode;
  }

  /**
   * Smooth 14.5-second multi-waypoint aerial city tour for the Tree of Life Awakening:
   * Beat 0 (0-3.5s): Sweeps upward from Dillon over crimson streets & University Ave toward Queen's Pentacle Park.
   * Beat 1 (3.5-7.5s): Arcs high around the newly risen luminous Qabalistic Tree of Life beside The Citadel.
   * Beat 2 (7.5-11.5s): Glides over downtown Toronno skyline & Lake Aleister reflections.
   * Beat 3 (11.5-14.5s): Descends smoothly back to Dillon at street level in Queen's Pentacle Park.
   */
  public playTreeAwakeningTour(onBeat?: (beatIdx: number) => void, onComplete?: () => void): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false, () => this.callbacks.onExitBuilding());
    }
    if (this.ridingTramIndex !== null) {
      this.dismountStreetcar();
    }
    this.stopTreeAerialOrbit();
    this.treeRevealActive = false;
    this.sixxerCinematicActive = false;
    this.spaceZoomActive = false;
    this.idleOrbitActive = false;
    this.idleOrbitReturning = false;
    this.moveTarget = null;
    this.pendingAction = null;
    this.isHoldingMove = false;
    this.clickMarker.visible = false;

    // Capture current street camera framing so Beat 0 lifts seamlessly from Dillon's viewpoint
    this.cinematicTourStartCamPos.copy(this.camera.position);
    this.cinematicTourStartLookAt.set(
      this.player.group.position.x,
      1.35,
      this.player.group.position.z
    );

    // Position Dillon in Queen's Pentacle Park facing the awakened Tree of Life for the Beat 3 landing
    const destX = TREE_OF_LIFE_POS.x;
    const destZ = TREE_OF_LIFE_POS.z + 20;
    this.player.group.position.set(destX, walkSurfaceY(destX, destZ), destZ);
    this.player.group.rotation.y = Math.PI;
    this.store.setPlayerPosition(destX, destZ);
    this.camTargetX = destX;
    this.camTargetZ = destZ;
    this.camVelX = 0;
    this.camVelZ = 0;
    this.camYawOffset = 0;
    this.camYawTarget = 0;

    this.world.triggerTreeGrowthBurst();
    this.world.setTreeRadiantBoost(1.0);
    this.sound.playTreeErupt();
    this.sound.playTreeAwakeningChoir?.(20.0);

    this.cinematicTourMode = 'tree';
    this.cinematicTourElapsed = 0;
    this.cinematicTourDuration = 20.0;
    this.cinematicTourLastBeat = 0;
    this.cinematicTourOnBeat = onBeat ?? null;
    this.cinematicTourOnComplete = onComplete ?? null;
    this.cinematicTourDayVisible = false;
    this.cinematicTourDillonRelocated = true;

    this.callbacks.onCinematicTourChange?.('tree');
    this.callbacks.onOverlayTick?.([], destX, destZ);
    onBeat?.(0);
  }

  /** Preserve the four caption shots before handing the camera to the song clock. */
  public playDaylightEndingTour(onBeat?: (beatIdx: number) => void, onComplete?: () => void, onCredits?: (seconds:number,duration:number)=>void): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false, () => this.callbacks.onExitBuilding());
    }
    if (this.ridingTramIndex !== null) {
      this.dismountStreetcar();
    }
    this.stopTreeAerialOrbit();
    this.treeRevealActive = false;
    this.sixxerCinematicActive = false;
    this.spaceZoomActive = false;
    this.idleOrbitActive = false;
    this.idleOrbitReturning = false;
    this.isBurningSequence = false;
    this.moveTarget = null;
    this.pendingAction = null;
    this.isHoldingMove = false;
    this.clickMarker.visible = false;

    this.closingTour?.dispose();
    this.closingTour = new ClosingTour(this.sound,onBeat,onCredits,{
      white:opacity=>this.callbacks.onWhiteout?.(opacity),
      swap:()=>this.revealPier()
    });

    this.cinematicTourMode = 'daylight';
    this.cinematicTourElapsed = -3;
    this.cinematicTourLastBeat = -1;
    this.cinematicTourOnBeat = null;
    this.cinematicTourOnComplete = onComplete ?? null;
    this.cinematicTourDayVisible = false;
    this.cinematicTourDillonRelocated = false;

    this.callbacks.onCinematicTourChange?.('daylight');
    this.callbacks.onOverlayTick?.([], this.player.group.position.x, this.player.group.position.z);
    this.callbacks.onWhiteout?.(0);
  }

  private revealPier(): void {
    // Position Dillon at Lake Aleister Pier (-36, 126) facing south toward the water
    const pierX = -36;
    const pierZ = 126;
    this.player.group.position.set(pierX, walkSurfaceY(pierX, pierZ), pierZ);
    this.player.group.rotation.y = 0;
    this.store.setPlayerPosition(pierX, pierZ);
    this.camTargetX = pierX;
    this.camTargetZ = pierZ;
    this.camVelX = 0;
    this.camVelZ = 0;
    this.camYawOffset = 0;
    this.camYawTarget = 0;

    // Start low right behind Dillon at Lake Aleister Pier looking out across the water
    this.cinematicTourStartCamPos.set(pierX - 6, 14, pierZ - 14);
    this.cinematicTourStartLookAt.set(pierX, 2.2, pierZ + 18);

    this.cinematicTourLookScratch.copy(this.cinematicTourStartLookAt);
    this.cinematicTourDayVisible = true;
    this.burnProgress = 0;
    this.daylightProgress = 1;
    this.applyEnvironmentState(0, 1);
  }

  private ensureAstralTeleportFx(): void {
    if (this.astralTeleportGroup) return;
    const fxGroup = new THREE.Group();
    fxGroup.visible = false;

    // Outer violet-gold rotating sigil ring
    const outerGeo = new THREE.RingGeometry(1.12, 1.62, 32);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xd49eff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.09;
    fxGroup.add(outerRing);

    // Inner golden hexagram ring (counter-rotating)
    const innerGeo = new THREE.RingGeometry(0.56, 0.9, 6);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffd56b,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const innerRing = new THREE.Mesh(innerGeo, innerMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.12;
    fxGroup.add(innerRing);

    // Vertical luminous astral beam
    const beamGeo = new THREE.CylinderGeometry(0.6, 1.05, 16, 16, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xc88cff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 8.0;
    fxGroup.add(beam);

    // Rising astral sparks (28 lightweight glowing particles)
    const sparkCount = 28;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkSeeds = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const angle = (i / sparkCount) * Math.PI * 2 + (i % 3) * 0.4;
      const rad = 0.35 + ((i * 37) % 100) / 100 * 1.15;
      const speed = 3.2 + ((i * 53) % 100) / 100 * 4.5;
      sparkSeeds[i * 3] = angle;
      sparkSeeds[i * 3 + 1] = rad;
      sparkSeeds[i * 3 + 2] = speed;
      sparkPos[i * 3] = Math.cos(angle) * rad;
      sparkPos[i * 3 + 1] = 0.2 + ((i * 29) % 100) / 100 * 3.0;
      sparkPos[i * 3 + 2] = Math.sin(angle) * rad;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparksMat = new THREE.PointsMaterial({
      color: 0xffe6a3,
      size: 0.78,
      map: this.world.glowTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sparks = new THREE.Points(sparkGeo, sparksMat);
    fxGroup.add(sparks);

    this.scene.add(fxGroup);
    this.astralTeleportGroup = fxGroup;
    this.astralTeleportOuterRing = outerRing;
    this.astralTeleportOuterMat = outerMat;
    this.astralTeleportInnerRing = innerRing;
    this.astralTeleportInnerMat = innerMat;
    this.astralTeleportBeam = beam;
    this.astralTeleportBeamMat = beamMat;
    this.astralTeleportSparks = sparks;
    this.astralTeleportSparksMat = sparksMat;
    this.astralTeleportSparkGeo = sparkGeo;
    this.astralTeleportSparkSeeds = sparkSeeds;
  }

  /**
   * Plays a ~1.35s violet-gold Astral Uber teleportation sequence:
   * 0.00-0.55s: Spinning sigil ring + rising luminous beam + sparks at departure, Dillon gently lifts.
   * 0.55s: Instant relocation to (destX, destZ) with smooth camera snap and arrival burst.
   * 0.55-1.35s: Arrival ring expands & beam fades cleanly, restoring normal controls and calling onArrive?.().
   */
  public playAstralUberTeleport(destX: number, destZ: number, onArrive?: () => void): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false, () => this.callbacks.onExitBuilding());
    }
    if (this.ridingTramIndex !== null) {
      this.dismountStreetcar();
    }
    this.stopTreeAerialOrbit();
    this.idleOrbitActive = false;
    this.idleOrbitReturning = false;
    this.moveTarget = null;
    this.pendingAction = null;
    this.isHoldingMove = false;
    this.clickMarker.visible = false;

    this.ensureAstralTeleportFx();
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    const py = walkSurfaceY(px, pz);
    if (this.astralTeleportGroup) {
      this.astralTeleportGroup.position.set(px, py, pz);
      this.astralTeleportGroup.visible = true;
    }

    this.astralTeleportActive = true;
    this.astralTeleportElapsed = 0;
    this.astralTeleportRelocated = false;
    this.astralTeleportDestX = destX;
    this.astralTeleportDestZ = destZ;
    this.astralTeleportOnArrive = onArrive ?? null;

    this.sound.playGothicCue?.('iron_chime', { volumeScale: 0.85 });
    this.sound.playRitualHum?.();
    this.callbacks.onOverlayTick?.([], px, pz);
  }

  private updateAstralTeleport(dt: number): void {
    if (!this.astralTeleportActive) return;
    this.astralTeleportElapsed += dt;
    const t = this.astralTeleportElapsed;
    const departDur = 0.55;
    const totalDur = this.astralTeleportDuration;

    const fxGroup = this.astralTeleportGroup;
    const outerRing = this.astralTeleportOuterRing;
    const outerMat = this.astralTeleportOuterMat;
    const innerRing = this.astralTeleportInnerRing;
    const innerMat = this.astralTeleportInnerMat;
    const beam = this.astralTeleportBeam;
    const beamMat = this.astralTeleportBeamMat;
    const sparksMat = this.astralTeleportSparksMat;
    const sparkGeo = this.astralTeleportSparkGeo;
    const sparkSeeds = this.astralTeleportSparkSeeds;

    if (t < departDur) {
      const u = THREE.MathUtils.clamp(t / departDur, 0, 1);
      const e = u * u * (3 - 2 * u);
      const px = this.player.group.position.x;
      const pz = this.player.group.position.z;
      const surfY = walkSurfaceY(px, pz);
      if (fxGroup) fxGroup.position.set(px, surfY, pz);
      if (outerRing && outerMat) {
        outerRing.scale.setScalar(0.45 + e * 0.95);
        outerRing.rotation.z += dt * (4.5 + e * 11.0);
        outerMat.opacity = Math.min(0.95, 0.2 + e * 0.75);
      }
      if (innerRing && innerMat) {
        innerRing.scale.setScalar(0.55 + e * 0.75);
        innerRing.rotation.z -= dt * (6.0 + e * 13.0);
        innerMat.opacity = Math.min(0.95, 0.25 + e * 0.7);
      }
      if (beam && beamMat) {
        const bw = 1.25 - e * 0.42;
        beam.scale.set(bw, 0.45 + e * 0.65, bw);
        beamMat.opacity = e * 0.56;
      }
      if (sparksMat && sparkGeo && sparkSeeds) {
        sparksMat.opacity = e * 0.95;
        const posAttr = sparkGeo.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const count = sparkSeeds.length / 3;
        for (let i = 0; i < count; i++) {
          const a = sparkSeeds[i * 3] + t * 5.2;
          const r = sparkSeeds[i * 3 + 1] * (1.0 - e * 0.35);
          const spd = sparkSeeds[i * 3 + 2];
          arr[i * 3] = Math.cos(a) * r;
          arr[i * 3 + 1] = ((t * spd + i * 0.27) % 6.2) + 0.15;
          arr[i * 3 + 2] = Math.sin(a) * r;
        }
        posAttr.needsUpdate = true;
      }
      // Dillon gently lifts & elongates into astral light
      this.player.group.position.y = surfY + e * 0.72;
      this.player.group.scale.set(1 - e * 0.34, 1 + e * 0.42, 1 - e * 0.34);
    } else {
      if (!this.astralTeleportRelocated) {
        this.astralTeleportRelocated = true;
        const safe = this.resolveCollisions(
          this.astralTeleportDestX,
          this.astralTeleportDestZ,
          this.world.colliders
        );
        const surfY = walkSurfaceY(safe.x, safe.z);
        this.player.group.position.set(safe.x, surfY + 0.52, safe.z);
        this.store.setPlayerPosition(safe.x, safe.z);
        if (fxGroup) fxGroup.position.set(safe.x, surfY, safe.z);
        this.camTargetX = safe.x;
        this.camTargetZ = safe.z;
        this.camVelX = 0;
        this.camVelZ = 0;
        this.lookAheadX = 0;
        this.lookAheadZ = 0;
        this.camZoom = this.computeDesiredZoom(safe.x, safe.z) * 0.85;
        this.cullDirty = true;
        this.cullCheckAccum = 99;
        this.overlayAccum = 99;
        this.nearbyPromptAccum = 99;
        this.world.warmupArea?.(safe.x, safe.z, 72);
        this.sound.playDoorTransition?.();
      }

      const v = THREE.MathUtils.clamp((t - departDur) / Math.max(0.1, totalDur - departDur), 0, 1);
      const eo = 1 - Math.pow(1 - v, 3);
      const fade = (1 - v) * (1 - v);
      const px = this.player.group.position.x;
      const pz = this.player.group.position.z;
      const surfY = walkSurfaceY(px, pz);

      if (outerRing && outerMat) {
        outerRing.scale.setScalar(1.0 + eo * 1.25);
        outerRing.rotation.z += dt * (9.5 * (1 - v) + 1.5);
        outerMat.opacity = fade * 0.92;
      }
      if (innerRing && innerMat) {
        innerRing.scale.setScalar(1.0 + eo * 0.85);
        innerRing.rotation.z -= dt * (11.0 * (1 - v) + 2.0);
        innerMat.opacity = fade * 0.88;
      }
      if (beam && beamMat) {
        const bw = 0.85 + eo * 0.75;
        beam.scale.set(bw, 1.15 - eo * 0.35, bw);
        beamMat.opacity = fade * 0.6;
      }
      if (sparksMat && sparkGeo && sparkSeeds) {
        sparksMat.opacity = fade * 0.9;
        const posAttr = sparkGeo.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const count = sparkSeeds.length / 3;
        for (let i = 0; i < count; i++) {
          const a = sparkSeeds[i * 3] + t * 3.2;
          const r = sparkSeeds[i * 3 + 1] * (0.85 + eo * 1.15);
          const spd = sparkSeeds[i * 3 + 2];
          arr[i * 3] = Math.cos(a) * r;
          arr[i * 3 + 1] = ((t * spd * 0.8 + i * 0.31) % 5.6) + 0.25;
          arr[i * 3 + 2] = Math.sin(a) * r;
        }
        posAttr.needsUpdate = true;
      }

      const settle = THREE.MathUtils.clamp(v / 0.55, 0, 1);
      const settleEase = 1 - Math.pow(1 - settle, 3);
      this.player.group.position.y = surfY + (1 - settleEase) * 0.52;
      this.player.group.scale.set(
        THREE.MathUtils.lerp(0.72, 1, settleEase),
        THREE.MathUtils.lerp(1.32, 1, settleEase),
        THREE.MathUtils.lerp(0.72, 1, settleEase)
      );

      if (t >= totalDur) {
        this.astralTeleportActive = false;
        this.player.group.position.y = surfY;
        this.player.group.scale.set(1, 1, 1);
        if (fxGroup) fxGroup.visible = false;
        this.overlayAccum = 99;
        this.syncQuestBeacon();
        this.wayfinderPulse = 1;
        const cb = this.astralTeleportOnArrive;
        this.astralTeleportOnArrive = null;
        cb?.();
      }
    }
  }

  private snapCameraToPlayer(yawOffset = 0): void {
    if (this.currentInterior && this.spaceZoomActive) {
      this.spaceZoomActive = false;
      this.callbacks.onSpaceZoomComplete?.();
    }
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    this.camTargetX = px;
    this.camTargetZ = pz;
    this.camVelX = 0;
    this.camVelZ = 0;
    this.lookAheadX = 0;
    this.lookAheadZ = 0;
    this.camYawOffset = yawOffset;
    this.camYawTarget = yawOffset;
    this.isDraggingCamera = false;
    this.camZoom = this.computeDesiredZoom(px, pz);
    this.applyCameraTransform();
    this.syncOrbitalAtmosphere(undefined);
  }

  private replay?:CreditsReplay;
  private restoreReplayView?:()=>void;

  public playCreditsReplay(roll:(seconds:number,duration:number)=>void):void {
    if(this.cinematicTourMode || this.store.state.phase!=='modern_toronto')return;
    const camera=this.camera.clone();
    const room=this.currentInterior?.group;
    const visible=this.player.group.visible;
    this.restoreReplayView=()=>{
      this.camera.copy(camera);
      this.player.group.visible=visible;
      this.exteriorGroup.visible=!room;
      if(room)room.visible=true;
      this.cullDirty=true;
      this.lastSightlineX=NaN;
    };
    this.replay=new CreditsReplay(this.sound,TREE_OF_LIFE_POS,roll);
    if(room)room.visible=false;
    this.player.group.visible=false;
    this.exteriorGroup.visible=true;
    this.world.setCameraSightline(0,30,30,0,0,false);
    this.camera.far=Math.max(1250,this.camera.far);
    this.camera.fov=45;
    this.camera.updateProjectionMatrix();
    this.cinematicTourMode='daylight';
    this.callbacks.onCinematicTourChange?.('daylight');
    this.callbacks.onOverlayTick?.([],TREE_OF_LIFE_POS.x,TREE_OF_LIFE_POS.z);
  }

  public stopCreditsReplay():void {
    if(!this.replay)return;
    this.replay.dispose();
    this.replay=undefined;
    this.restoreReplayView?.();
    this.restoreReplayView=undefined;
    this.cinematicTourMode=null;
    this.callbacks.onCinematicTourChange?.(null);
  }

  public cancelBurningFinale(): void {
    this.stopCreditsReplay();
    this.isBurningSequence = false;
    if(this.closingTour){
      this.closingTour.dispose();
      this.closingTour=undefined;
      this.cinematicTourMode=null;
      this.cinematicTourOnComplete=null;
      this.callbacks.onCinematicTourChange?.(null);
    }
  }

  public syncLoadedSavePosition(): void {
    if(this.double) this.double.group.visible=false;
    if(this.ash) this.ash.visible=false;
    this.nextDouble=75+Math.random()*105;
    this.nextGhost=110+Math.random()*210;
    this.drones.update(0,this.player.group.position,false);
    this.rareQuiet=0;
    if(this.myhatGroup){
      const spot=this.store.getMyhatCurrentSpot();
      this.myhatGroup.position.set(spot.x,walkSurfaceY(spot.x,spot.z),spot.z);
    }
    this.wayfinderTarget = null;
    this.trackingGathering = false;
    this.isBurningSequence = false;
    if (this.store.state.currentBuildingId) {
      this.enterBuildingScene(this.store.state.currentBuildingId, false);
    } else {
      const {playerX,playerZ}=this.store.state;
      const inside=this.world.colliders.some(c=>playerX>c.minX && playerX<c.maxX && playerZ>c.minZ && playerZ<c.maxZ);
      const spawn=inside?this.resolveCollisions(playerX,playerZ,this.world.colliders):{x:playerX,z:playerZ};
      this.teleportExterior(spawn.x,spawn.z);
    }
    this.syncProgressVisuals();
  }

  public walkToPoint(x: number, z: number): void {
    if (this.currentInterior) return;
    if (this.ridingTramIndex !== null) {
      this.dismountStreetcar();
    }
    this.moveTargetBuf.set(x, 0, z);
    this.moveTarget = this.moveTargetBuf;
    this.pendingAction = null;
    this.markerScale = 1;
    this.clickMarker.position.set(x, walkSurfaceY(x, z) + 0.08, z);
    this.clickMarker.visible = true;
  }

  public teleportExterior(x: number, z: number): void {
    if (this.currentInterior) {
      this.exitBuildingScene(false);
    }
    this.player.group.position.set(x, walkSurfaceY(x,z), z);
    this.store.setPlayerPosition(x, z);
    this.moveTarget = null;
    this.pendingAction = null;
    this.cullDirty = true;
    this.cullCheckAccum = 99;
    this.overlayAccum = 99;
    this.nearbyPromptAccum = 99;
    this.snapCameraToPlayer();
  }

  private pendingActionRange = 2.6;
  private pendingStallTimer = 0;

  private runVisualFade(swapFn: () => void, fadeMs = 260): void {
    if (this.isTransitioningScene) return;
    this.isTransitioningScene = true;
    this.fadeCurtain.classList.add('visible');
    this.fadeTimer = window.setTimeout(() => {
      try {
        swapFn();
      } catch (err) {
        console.error('Scene transition error:', err);
      } finally {
        this.fadeTimer = window.setTimeout(() => {
          this.fadeCurtain.classList.remove('visible');
          this.isTransitioningScene = false;
        }, 60);
      }
    }, fadeMs);
  }

  public enterBuildingScene(
    buildingId: BuildingId,
    playSound = true,
    onDone?: () => void,
    bypassLock = false
  ): void {
    const building = getBuildingById(buildingId);
    if (!building) return;
    if (buildingId === 'ordo_templi_orientis' && !bypassLock && this.store.getMajorCollectedCount()<22) return;
    if (buildingId === 'citadel' && !bypassLock && !this.store.isCitadelUnlocked()) {
      this.sound.playUiSelect();
      this.callbacks.onCitadelSealed?.();
      return;
    }
    if (playSound && this.isTransitioningScene) return;

    // Fetch only the destination's art while the doorway fades.
    prepareRoomArt(buildingId);
    const doSwap = () => {
      if (this.wayfinderTarget?.buildingId===building.id) this.clearWaypoint();
      if (building.id === 'thelema_lodge') {
        this.setThelemaTracking(false);
        // Return Dillon right outside the exact roving meetup building doorway he walked into!
        const spot = this.activeThelemaSpot;
        if (spot) {
          this.exteriorReturnPos = this.getThelemaDoorWorldPos();
        } else {
          this.exteriorReturnPos = {
            x: this.player.group.position.x,
            z: this.player.group.position.z
          };
        }
      } else {
        const door = this.getLiveBuildingDoorPosition(building.id) ?? getBuildingDoorPosition(building);
        this.exteriorReturnPos = { x: door.x, z: door.z };
      }
      if (this.currentInterior) {
        this.scene.remove(this.currentInterior.group);
        this.currentInterior.dispose();
      }

      const roomNpcs = NPCS.filter((n) => n.locationType === 'building' && n.buildingId === buildingId);
      const collected = new Set(this.store.state.collectedWorldSpawnKeys);
      const roomItems: { item: (typeof COLLECTIBLES)[number]; spawnKey: string; index: number }[] = [];
      for (const item of COLLECTIBLES) {
        item.spawnLocations.forEach((sp, idx) => {
          if (sp.buildingId !== buildingId) return;
          const key = `${item.id}@${idx}`;
          if (!collected.has(key)) {
            roomItems.push({ item, spawnKey: key, index: idx });
          }
        });
      }

      let cinemaOpts:
        | { director: ReturnType<typeof pickDirectorForCinemaVisit>; reel: ReturnType<typeof pickCartoonReelForVisit> }
        | undefined;
      if (isCinemaBuildingId(buildingId)) {
        const visitNum = this.store.incrementCinemaVisitCount();
        const forced = this.pendingForcedCinemaDirectorId
          ? CINEMA_DIRECTOR_BY_ID.get(this.pendingForcedCinemaDirectorId)
          : undefined;
        this.pendingForcedCinemaDirectorId = null;
        const director =
          forced ?? pickDirectorForCinemaVisit(buildingId, this.store.state.completedDirectorIds ?? [], visitNum);
        const reel = pickCartoonReelForVisit(buildingId, visitNum);
        cinemaOpts = { director, reel };
      }

      const ownedBookCount =
        this.store.state.ownedBookIds.length + (this.store.state.unlockedSecretBookIds?.length ?? 0);
      this.dillonShopRenderedBookCount = buildingId === 'dillon_bookstore' ? ownedBookCount : -1;
      this.currentInterior = createInteriorScene(
        building,
        roomNpcs,
        roomItems,
        this.world.glowTexture,
        cinemaOpts,
        ownedBookCount, this.store.getMajorCollectedCount() >= 22, this.store.state.phase === 'modern_toronto'
      );
      this.interiorNpcLabels = this.currentInterior.npcs.map((n) => ({
        id: `npc_${n.spec.id}`,
        text: n.spec.name,
        sub: undefined,
        accent: n.spec.accentColor,
        kind: 'npc' as const,
        targetId: n.spec.id,
        screenX: 0,
        screenY: 0,
        opacity: 1
      }));
      this.interiorAltarLabel = {
        id: 'altar_here',
        text: this.currentInterior.building.isShop ? 'Arcane Barter & Altar' : 'Sanctuary Altar',
        accent: this.currentInterior.building.accentColor,
        kind: 'altar',
        targetId: this.currentInterior.building.id,
        screenX: 0,
        screenY: 0,
        opacity: 1
      };
      this.exteriorGroup.visible = false;
      this.scene.add(this.currentInterior.group);
      this.doorEnterZoomActive = false;
      this.doorExitZoomActive = false;

      this.player.group.position.set(0, 0, 6.2);
      this.player.group.rotation.y = Math.PI;
      this.moveTarget = null;
      this.pendingAction = null;
      this.isHoldingMove = false;
      this.overlayAccum = 99;
      this.nearbyPromptAccum = 99;
      this.callbacks.onOverlayTick?.([], 0, 6.2);
      this.snapCameraToPlayer();

      this.store.enterBuilding(buildingId,bypassLock);
      if(buildingId==='guitar_kennel'){
        this.sound.playBark?.();
        this.barkIn=5+Math.random()*4;
      }
      if (buildingId === 'hemp_emporium') {
        this.sound.playCough?.();
        this.callbacks.onHempEntry?.();
      }
      if (buildingId === 'thelema_lodge') {
        this.thelemaSim.beginVisit(performance.now() * 0.001);
        this.sound.setThelemaChorusIntensity(0);
      } else {
        this.sound.stopThelemaChorus(0.35);
      }
      if (this.store.state.phase !== 'modern_toronto') {
        this.sound.setMode(building.musicMode === 'citadel' ? 'citadel' : 'indoor_traditional');
        if (playSound) {
          if (buildingId === 'st_james_nave' || buildingId === 'miracle_chapel') {
            this.sound.playGothicCue?.('organ_breath', { volumeScale: 0.78, delaySec: 0.55 });
          } else if (buildingId === 'star_cistern' || buildingId === 'union_crypt') {
            this.sound.playGothicCue?.('water_drip', { volumeScale: 0.82, delaySec: 0.5 });
          } else if (buildingId === 'casa_loma' || buildingId === 'philosopher_cloister') {
            this.sound.playGothicCue?.('wind_sigh', { volumeScale: 0.74, delaySec: 0.55 });
          } else if (buildingId === 'allan_glasshouse') {
            this.sound.playGothicCue?.('iron_chime', { volumeScale: 0.72, delaySec: 0.5 });
          } else if (buildingId === 'distillery_crucible' || buildingId === 'wax_foundry') {
            this.sound.playGothicCue?.('candle_whoosh', { volumeScale: 0.74, delaySec: 0.5 });
          }
        }
      }
      onDone?.();
    };

    if (playSound) {
      // Slightly zoom inward toward the house Dillon is entering while the fade-out plays!
      if (!this.currentInterior) {
        this.doorEnterZoomActive = true;
        this.doorExitZoomActive = false;
        this.doorEnterFocusX = building.x;
        this.doorEnterFocusZ = building.z;
      }
      this.sound.playDoorTransition();
      this.runVisualFade(doSwap, 340);
    } else {
      doSwap();
    }
  }

  public exitBuildingScene(playSound = true, onDone?: () => void): void {
    if (!this.currentInterior) return;
    if (playSound && this.isTransitioningScene) return;

    const doSwap = () => {
      if (!this.currentInterior) return;
      this.scene.remove(this.currentInterior.group);
      this.currentInterior.dispose();
      this.currentInterior = null;
      this.dillonShopRenderedBookCount = -1;
      this.interiorNpcLabels = [];
      this.interiorAltarLabel = null;

      this.exteriorGroup.visible = true;
      this.player.group.position.set(this.exteriorReturnPos.x, walkSurfaceY(this.exteriorReturnPos.x,this.exteriorReturnPos.z), this.exteriorReturnPos.z);
      this.store.setPlayerPosition(this.exteriorReturnPos.x, this.exteriorReturnPos.z);
      this.moveTarget = null;
      this.pendingAction = null;
      this.isHoldingMove = false;
      this.cullDirty = true;
      this.cullCheckAccum = 99;
      this.overlayAccum = 99;
      this.nearbyPromptAccum = 99;
      this.callbacks.onOverlayTick?.([], this.exteriorReturnPos.x, this.exteriorReturnPos.z);
      this.snapCameraToPlayer();
      if (playSound) {
        // Start slightly zoomed in right outside the doorway, then smoothly animate out to default street zoom!
        const defaultZoom = this.computeDesiredZoom(this.exteriorReturnPos.x, this.exteriorReturnPos.z);
        this.doorExitZoomStart = Math.max(10.5, defaultZoom * 0.68);
        this.camZoom = this.doorExitZoomStart;
        this.doorExitZoomActive = true;
        this.doorExitZoomElapsed = 0;
        this.doorEnterZoomActive = false;
        this.applyCameraTransform();
      }

      const leavingHall=this.store.state.currentBuildingId==='thelema_lodge';
      this.store.exitBuilding();
      if(leavingHall) this.callbacks.onGatheringExit?.();
      this.sound.stopThelemaChorus(0.55);
      this.sound.setMode(this.store.state.phase === 'modern_toronto' ? 'daytime_toronto' : 'streets');
      onDone?.();
    };

    if (playSound) {
      this.sound.playDoorTransition();
      this.runVisualFade(doSwap, 260);
    } else {
      doSwap();
    }
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.onPointerDown);
    dom.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('blur', this.onPointerUp);
    dom.addEventListener('contextmenu', this.onContextMenu);
  }

  private onContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.store.state.phase === 'title') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = (e.target ?? document.activeElement) as HTMLElement | null;
    if (target) {
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
        return;
      }
    }
    if (e.key === '+' || e.key === '=') {
      this.debugZoomOffset = Math.max(-22, this.debugZoomOffset - 4);
    } else if (e.key === '-' || e.key === '_') {
      this.debugZoomOffset = Math.min(260, this.debugZoomOffset + 6);
    } else if (e.key === '0') {
      this.debugZoomOffset = 0;
      this.camYawTarget = 0;
      this.idleOrbitActive = false;
      this.idleOrbitReturning = true;
    } else if (e.key === 't' || e.key === 'T') {
      if (!this.callbacks.isUiBlockingWorld?.()) {
        this.toggleIdleOrbitCamera();
      }
    }
  };

  private refreshCanvasRect(): void {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.canvasRect = {
      left: r.left || 0,
      top: r.top || 0,
      width: r.width || this.viewportW || 1,
      height: r.height || this.viewportH || 1
    };
  }

  private onResize = (): void => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.viewportW = w;
    this.viewportH = h;
    this.overlayAccum = 99;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.refreshCanvasRect();
  };

  private getInteractTargets(includeSecretCritters = false): THREE.Object3D[] {
    const interactTargets = this.interactTargetsBuf;
    interactTargets.length = 0;
    if (this.currentInterior) {
      for (let i = 0; i < this.currentInterior.npcs.length; i++) {
        interactTargets.push(this.currentInterior.npcs[i].group);
      }
      for (let i = 0; i < this.currentInterior.collectibles.length; i++) {
        interactTargets.push(this.currentInterior.collectibles[i].mesh);
      }
      if (this.currentInterior.thelemaWizards) {
        for (let i = 0; i < this.currentInterior.thelemaWizards.length; i++) {
          interactTargets.push(this.currentInterior.thelemaWizards[i].group);
        }
      }
      if (this.currentInterior.shopStations) {
        for (let i = 0; i < this.currentInterior.shopStations.length; i++) {
          interactTargets.push(this.currentInterior.shopStations[i].group);
        }
      }
      if (this.currentInterior.cinemaDirector) {
        interactTargets.push(this.currentInterior.cinemaDirector.group);
      }
      if (this.currentInterior.building.id === 'dillon_bookstore') {
        this.currentInterior.group.children.forEach((child) => {
          if (child.userData?.interactType === 'dillon_bookstore') {
            interactTargets.push(child);
          }
        });
      }
      if (this.currentInterior.altarMesh.visible) {
        interactTargets.push(this.currentInterior.altarMesh);
      }
      interactTargets.push(...this.currentInterior.shelfTargets, ...this.currentInterior.portraitFrames, this.currentInterior.exitPortal);
    } else {
      // Tighter distance-gate for hover (38m) vs click (54m) so raycasts never traverse distant GLB meshes!
      const px = this.player.group.position.x;
      const pz = this.player.group.position.z;
      for (const actor of this.pedestrians.group.children) {
        if (actor.visible) interactTargets.push(actor);
      }
      const pickRadiusSq = includeSecretCritters ? 54 * 54 : 38 * 38;
      const near = (x: number, z: number): boolean => {
        const dx = x - px;
        const dz = z - pz;
        return dx * dx + dz * dz <= pickRadiusSq;
      };
      for (let i = 0; i < this.streetNpcs.length; i++) {
        const n = this.streetNpcs[i];
        if (n.group.visible && near(n.group.position.x, n.group.position.z)) interactTargets.push(n.group);
      }
      for (let i = 0; i < this.wandererNpcs.length; i++) {
        const w = this.wandererNpcs[i];
        if (w.group.visible && near(w.group.position.x, w.group.position.z)) interactTargets.push(w.group);
      }
      for (let i = 0; i < this.streetCollectibles.length; i++) {
        const c = this.streetCollectibles[i];
        if (c.mesh.visible && near(c.x, c.z)) interactTargets.push(c.mesh);
      }
      if(this.double?.group.visible) interactTargets.push(this.double.group);
      this.streetPicking.append(interactTargets,px,pz,includeSecretCritters ? 54 : 38);
      for (let i = 0; i < this.world.streetcarMeshes.length; i++) {
        const sc = this.world.streetcarMeshes[i];
        if (sc.visible && near(sc.position.x, sc.position.z)) interactTargets.push(sc);
      }
      if (near(-66.5, 62)) interactTargets.push(this.world.dillonBookstoreGroup);
      if (near(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z)) {
        interactTargets.push(this.world.immaculateLadyBenchGroup);
      }
      if (
        (this.store.getMajorCollectedCount() >= 22 || this.store.state.treeAwakenedSeen) &&
        near(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z)
      ) {
        interactTargets.push(this.world.treeMonumentGroup);
      }
      if (
        this.world.thelemaGroup.visible &&
        near(this.world.thelemaGroup.position.x, this.world.thelemaGroup.position.z)
      ) {
        interactTargets.push(this.world.thelemaGroup);
      }
      // Animal encounters respond to direct clicks without adding hover hints.
      if (includeSecretCritters) {
        for (let i = 0; i < this.critters.length; i++) {
          const c = this.critters[i];
          if (c.group.visible && near(c.group.position.x, c.group.position.z)) interactTargets.push(c.group);
        }
        for (let i = 0; i < this.crows.length; i++) {
          const c = this.crows[i];
          if (c.group.visible && near(c.group.position.x, c.group.position.z)) interactTargets.push(c.group);
        }
        for (const gull of this.shorelineGulls) {
          if (gull.group.visible) {
            interactTargets.push(gull.group);
          }
        }
      }
    }
    return interactTargets;
  }

  private setMoveTargetFromPointer(clientX: number, clientY: number): void {
    if (this.ridingTramIndex !== null) {
      this.dismountStreetcar();
    }
    const rect = this.canvasRect;
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const groundObj = this.currentInterior ? this.currentInterior.floorMesh : this.world.groundMesh;
    const gHits = this.raycaster.intersectObject(groundObj, false);
    if (gHits.length > 0) {
      const pt = gHits[0].point;
      this.moveTargetBuf.set(pt.x, 0, pt.z);
      this.moveTarget = this.moveTargetBuf;
      this.pendingAction = null;
      this.markerScale = 1;
      this.clickMarker.position.set(pt.x, this.currentInterior ? 0.08 : walkSurfaceY(pt.x, pt.z) + 0.08, pt.z);
      this.clickMarker.visible = true;
    }
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.sound.unlock();
    this.idleSeconds = 0;
    if (this.idleOrbitActive) {
      this.idleOrbitActive = false;
      this.idleOrbitReturning = true;
      this.camYawTarget = 0;
    }
    if (this.treeOrbitActive) {
      this.stopTreeAerialOrbit();
      return;
    }
    if (
      this.treeRevealActive ||
      this.sixxerCinematicActive ||
      this.cinematicTourMode !== null ||
      this.astralTeleportActive
    ) {
      return;
    }
    if (this.store.state.phase === 'title') return;
    if (this.callbacks.isUiBlockingWorld?.()) {
      this.isHoldingMove = false;
      return;
    }
    if (e.button !== 0) return;

    const rect = this.canvasRect;
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    // 1. Check interactive targets first (NPCs, Collectibles, Doors, Bookstores, Produce, Altars, & Secret Critters!)
    const hits = this.raycaster.intersectObjects(this.getInteractTargets(true), true);
    if (hits.length > 0) {
      const root = this.findInteractRoot(hits[0].object);
      if (root) {
        this.isHoldingMove = false;
        this.handleObjectClick(root);
        return;
      }
    }

    // A small screen-space allowance helps with distant, fast-moving wings.
    // Direct hits on other interactive objects still take priority.
    const gull=this.gullAt(e.clientX,e.clientY);
    if(gull) {
      this.isHoldingMove=false;
      this.handleObjectClick(gull);
      return;
    }
    // 2. Classic Diablo-style click OR click-and-hold on ground to walk smoothly
    this.isHoldingMove = true;
    this.setMoveTargetFromPointer(e.clientX, e.clientY);
  };

  private onPointerMove = (e: PointerEvent): void => {
    this.lastPointerClientX = e.clientX;
    this.lastPointerClientY = e.clientY;
    if (this.store.state.phase === 'title') return;

    if (this.isHoldingMove) {
      this.setMoveTargetFromPointer(e.clientX, e.clientY);
      return;
    }

    // Zero-cost 1-point projection check for the perched Sixxer the Drake easter egg atop The Citadel!
    this.hoveringPerchedDrake = this.isPointerOverPerchedDrake(e.clientX, e.clientY);

    if(this.gullAt(e.clientX,e.clientY)) {
      this.renderer.domElement.style.cursor='pointer';
      return;
    }
    // Engine-tuned hover triangle-raycast throttle (0 disables on Firefox & Low Performance Mode!)
    const hoverMs = this.engineProfile.hoverRaycastMs;
    if (this.lowPerfMode || hoverMs <= 0) {
      if (this.hoveringPerchedDrake) {
        this.renderer.domElement.style.cursor = 'help';
      } else if (['help','pointer'].includes(this.renderer.domElement.style.cursor)) {
        this.renderer.domElement.style.cursor = 'default';
      }
      return;
    }

    // Subtle Diablo hover cursor feedback (throttled cleanly for zero main-thread stutter!)
    const now = performance.now();
    if (now - this.lastHoverCheck < hoverMs) return;
    this.lastHoverCheck = now;
    const rect = this.canvasRect;
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.getInteractTargets(), true);
    const hitRoot = hits.length > 0 ? this.findInteractRoot(hits[0].object) : null;
    this.renderer.domElement.style.cursor = hitRoot ? 'pointer' : this.hoveringPerchedDrake ? 'help' : 'default';
  };

  private readonly gullScreenPos = new THREE.Vector3();

  private gullAt(clientX:number,clientY:number) {
    if(this.currentInterior || !this.exteriorGroup.visible) return null;
    const rect=this.canvasRect;
    let nearest:THREE.Group|null=null;
    let limit=16*16;
    for(const {group} of this.shorelineGulls){
      if(!group.visible) continue;
      const p=group.getWorldPosition(this.gullScreenPos).project(this.camera);
      if(Math.abs(p.z)>1 || Math.abs(p.x)>1 || Math.abs(p.y)>1) continue;
      const dx=rect.left+(1+p.x)*.5*rect.width-clientX;
      const dy=rect.top+(1-p.y)*.5*rect.height-clientY;
      const d=dx*dx+dy*dy;
      if(d<limit){nearest=group;limit=d;}
    }
    return nearest;
  }

  private isPointerOverPerchedDrake(clientX: number, clientY: number): boolean {
    if (this.currentInterior || this.sixxerCinematicActive || this.treeRevealActive || this.spaceZoomActive) {
      return false;
    }
    const rect = this.canvasRect;
    if (rect.width <= 0 || rect.height <= 0) return false;
    const drakeNode = this.world.secretEntityNodes.find((s) => s.spec.id === 'secret_drake');
    if (!drakeNode || !drakeNode.mesh.visible || !drakeNode.mesh.userData.perchedOnRim) return false;
    this.drakeProjBuf.set(
      drakeNode.mesh.position.x,
      drakeNode.mesh.position.y + 1.4,
      drakeNode.mesh.position.z
    );
    this.drakeProjBuf.project(this.camera);
    if (this.drakeProjBuf.z > 1 || this.drakeProjBuf.z < -1) return false;
    const sx = (this.drakeProjBuf.x * 0.5 + 0.5) * rect.width;
    const sy = (-this.drakeProjBuf.y * 0.5 + 0.5) * rect.height;
    const dx = sx - (clientX - rect.left);
    const dy = sy - (clientY - rect.top);
    return dx * dx + dy * dy <= 58 * 58;
  }

  private onPointerUp = (): void => {
    this.isHoldingMove = false;
  };

  private findInteractRoot(obj: THREE.Object3D | null): THREE.Object3D | null {
    let cur = obj;
    while (cur) {
      if (cur.userData && cur.userData.interactType) return cur;
      cur = cur.parent;
    }
    return null;
  }

  private approachShop(id: BuildingId): void {
    const marker = this.world.entrances.get(id);
    if (!marker) return;
    this.walkToAndDo(marker.x, marker.z, 3.2, () => {
      this.enterBuildingScene(id, true, () => this.callbacks.onEnterBuilding(id));
    });
  }

  private handleObjectClick(obj: THREE.Object3D): void {
    const type = obj.userData.interactType as string;
    if (type === 'bookshelf') {
      this.callbacks.onBookshelf?.();
      return;
    }
    if (type === 'painting') {
      this.callbacks.onPainting?.(obj.userData.index);
      return;
    }
    if (type === 'portrait') {
      this.callbacks.onPortrait?.(obj.userData.index);
      return;
    }
    if (type === 'pedestrian') {
      this.sound.playNpcGibberish(obj.userData.voice, .72);
      return;
    }
    const worldPos = this.clickWorldPosBuf;
    obj.getWorldPosition(worldPos);

    if (type === 'npc') {
      const npcId = obj.userData.npcId as string;
      this.faceNpcById(npcId);
      this.walkToAndDo(worldPos.x, worldPos.z, 3.6, () => {
        this.faceNpcById(npcId);
        this.callbacks.onInteractNpc(npcId);
      });
    } else if (type === 'wanderer') {
      const wandererId = obj.userData.wandererId as string;
      this.faceWandererById(wandererId);
      this.walkToAndDo(worldPos.x, worldPos.z, 3.6, () => {
        this.faceWandererById(wandererId);
        this.callbacks.onInteractWanderer?.(wandererId);
      });
    } else if (type === 'immaculate_lady') {
      this.approachObject(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z, 2.6, 4.2, () =>
        this.callbacks.onInteractImmaculateLady?.()
      );
    } else if (type === 'shoreline_gull') {
      this.sound.playLakeShoreGulls?.();
      this.callbacks.onInteractGull?.(GULL_MUSINGS[this.gullMusingIndex]);
      this.gullMusingIndex = (this.gullMusingIndex + 1) % GULL_MUSINGS.length;
    } else if (type === 'critter') {
      const critterKind = (obj.userData.critterKind as 'cat' | 'rat') ?? 'cat';
      const critterIdx = (obj.userData.critterIdx as number) ?? 0;
      const isCrow = Boolean(obj.userData.isCrow);
      if (isCrow) {
        this.sound.playCrowCaw(0.95);
        this.callbacks.onInteractCrow?.(this.getNearestCatCompassHint());
      } else if (critterKind === 'cat') {
        this.sound.playCatMeow(0.95);
        this.callbacks.onInteractCritter?.(critterKind, critterIdx);
      } else {
        this.sound.playMouseSqueak(0.95);
        const modestActive =
          (this.store.state.startedSecretQuestIds ?? []).includes(MODEST_MOUSE_QUEST_ID) &&
          !(this.store.state.completedSecretQuestIds ?? []).includes(MODEST_MOUSE_QUEST_ID);
        if (modestActive && getQuestNamedMouseByRatIdx(critterIdx)) {
          this.approachObject(worldPos.x, worldPos.z, 1.4, 3.6, () => {
            this.callbacks.onInteractQuestMouse?.(critterIdx);
          });
        } else {
          this.callbacks.onInteractCritter?.(critterKind, critterIdx);
        }
      }
    } else if (type === 'secret_entity') {
      const entityId = obj.userData.secretEntityId as SecretWorldEntityId;
      const seNode = this.world.secretEntityNodes.find((s) => s.spec.id === entityId);
      if (seNode?.mesh.userData.perchedOnRim) return;
      this.faceSecretEntityById(entityId);
      this.approachObject(worldPos.x, worldPos.z, 2.2, 4.4, () => {
        this.faceSecretEntityById(entityId);
        this.callbacks.onInteractSecretEntity?.(entityId);
      });
    } else if (type === 'collectible') {
      const spawnKey = obj.userData.spawnKey as string;
      const itemId = obj.userData.itemId as string;
      this.walkToAndDo(worldPos.x, worldPos.z, 2.4, () => this.pickupCollectible(spawnKey, itemId));
    } else if (type === 'building') {
      const buildingId = obj.userData.buildingId as BuildingId;
      const b = getBuildingById(buildingId);
      if (b) {
        const door = this.getLiveBuildingDoorPosition(b.id) ?? getBuildingDoorPosition(b);
        this.walkToAndDo(door.x, door.z, 3.2, () => {
          this.enterBuildingScene(buildingId, true, () => this.callbacks.onEnterBuilding(buildingId));
        });
      }
    } else if (type === 'altar') {
      const buildingId = obj.userData.buildingId as BuildingId;
      this.approachObject(worldPos.x, worldPos.z, 1.5, 3.0, () => this.callbacks.onInteractAltar(buildingId));
    } else if (type === 'exit_building') {
      this.walkToAndDo(worldPos.x, worldPos.z, 2.5, () => {
        this.exitBuildingScene(true, () => this.callbacks.onExitBuilding());
      });
    } else if (type === 'bookstore' || type === 'produce') {
      this.approachShop(type === 'bookstore' ? obj.userData.bookstoreId : obj.userData.produceId);
    } else if (type === 'shop_station') {
      const shopKind = obj.userData.shopKind as 'bookstore' | 'produce' | 'hemp' | 'kennel' | 'cave';
      const shopId = obj.userData.shopId as string;
      const shopTab = obj.userData.shopTab as string;
      const forceTomato = Boolean(obj.userData.forceTomato);
      this.approachObject(worldPos.x, worldPos.z, 1.8, 3.6, () => {
        if (shopKind === 'kennel' || shopKind === 'cave') this.callbacks.onVisit?.(shopKind==='kennel'?'phelan':shopTab);
        else if (shopKind === 'hemp') this.callbacks.onHemp?.(shopTab === 'browse');
        else if (shopKind === 'bookstore') {
          this.callbacks.onInteractBookstore?.(shopId, shopTab as 'books' | 'shopkeeper' | 'lore' | 'errands');
        } else {
          this.callbacks.onInteractProduce?.(shopId, shopTab as 'browse' | 'basket' | 'trade', forceTomato);
        }
      });
    } else if (type === 'cinema_director') {
      const directorId = obj.userData.directorId as string;
      const cinemaId = obj.userData.cinemaId as string;
      const reelId = obj.userData.reelId as string;
      const dirEntry = this.currentInterior?.cinemaDirector;
      this.approachObject(worldPos.x, worldPos.z, 1.9, 3.8, () => {
        if (dirEntry) this.faceObjectTowardPlayer(dirEntry.group);
        this.callbacks.onInteractCinemaDirector?.(directorId, cinemaId, reelId);
      });
    } else if (type === 'signpost') {
      const streetLabel = (obj.userData.streetLabel as string) ?? 'TORONNO';
      this.approachObject(worldPos.x, worldPos.z, 2.2, 5.5, () => this.callbacks.onInteractSignpost?.(streetLabel));
    } else if (type === 'thelema_gathering') {
      const doorOff = this.getThelemaDoorWorldPos();
      this.walkToAndDo(doorOff.x, doorOff.z, 4.4, () => {
        this.enterBuildingScene('thelema_lodge', true, () => this.callbacks.onEnterBuilding('thelema_lodge'));
      });
    } else if (type === 'thelema_wizard') {
      // Interact directly in-world inside the 3D Meetup Hall (no popup modal covering the room!)
      const wizName = (obj.userData.wizardName as string) || 'Darron';
      const wizEntry = this.currentInterior?.thelemaWizards?.find((w) => w.name === wizName);
      if (wizEntry) {
        this.faceObjectTowardPlayer(wizEntry.group);
      }
      const nowSec = performance.now() * 0.001;
      this.thelemaSim.nudgeWizard(wizName, nowSec);
      this.sound.playNpcGibberish(`thelema_${wizName}`, 1.15);
      this.overlayAccum = 99;
    } else if (type === 'dillon_bookstore') {
      if (this.currentInterior?.building.id === 'dillon_bookstore') {
        this.callbacks.onInteractDillonBookstore?.();
      } else {
        const marker = this.world.entrances.get('dillon_bookstore')!;
        this.walkToAndDo(marker.x, marker.z, 4.2, () => {
          if (this.store.state.dillonStoreRented || this.store.state.phase === 'modern_toronto') {
            this.enterBuildingScene('dillon_bookstore', true, () => this.callbacks.onEnterBuilding('dillon_bookstore'));
          } else {
            this.callbacks.onInteractDillonBookstore?.();
          }
        });
      }
    } else if (type === 'nollid') {
      this.meetNollid();
    } else if (type === 'newsbox') {
      this.approachObject(worldPos.x,worldPos.z,1.3,3.8,()=>this.callbacks.onReadPaper?.());
    } else if (type === 'payphone') {
      const spotId = obj.userData.payphoneId as string;
      this.approachObject(worldPos.x, worldPos.z, 1.6, 3.8, () => this.callbacks.onInteractPayphone?.(spotId));
    } else if (type === 'marginalia') {
      const mId = obj.userData.marginaliaId as string;
      this.approachObject(worldPos.x, worldPos.z, 1.4, 3.6, () => this.callbacks.onInteractMarginalia?.(mId));
    } else if (type === 'dillon_self_book') {
      const bookId = obj.userData.selfBookId as string;
      this.approachObject(worldPos.x, worldPos.z, 1.3, 3.8, () => this.callbacks.onInteractSelfBook?.(bookId));
    } else if (type === 'streetcar') {
      const tramIdx = (obj.userData.tramIndex as number) ?? 0;
      const routeLabel = (obj.userData.routeLabel as string) ?? '501 Queen Streetcar';
      this.boardStreetcar(tramIdx, routeLabel);
    } else if (type === 'tree_of_life') {
      if (this.store.getMajorCollectedCount() >= 22 || this.store.state.treeAwakenedSeen) {
        this.startTreeAerialOrbit();
      }
    }
  }

  private approachObject(x: number, z: number, clearance: number, range: number, action: () => void): void {
    this.walkToAndDo(x, z + clearance, range, action, z);
  }

  private walkToAndDo(tx: number, tz: number, range: number, action: () => void, markerZ = tz): void {
    if (this.ridingTramIndex !== null) {
      this.dismountStreetcar();
    }
    const dx = this.player.group.position.x - tx;
    const dz = this.player.group.position.z - tz;
    if (dx * dx + dz * dz <= range * range) {
      this.moveTarget = null;
      this.pendingAction = null;
      this.pendingStallTimer = 0;
      this.clickMarker.visible = false;
      action();
    } else {
      this.moveTargetBuf.set(tx, 0, tz);
      this.moveTarget = this.moveTargetBuf;
      this.pendingAction = action;
      this.pendingActionRange = Math.max(2.6, range);
      this.pendingStallTimer = 0;
      this.markerScale = markerZ === tz ? 1 : 1.9;
      this.clickMarker.position.set(tx, this.currentInterior ? 0.08 : walkSurfaceY(tx, markerZ) + 0.08, markerZ);
      this.clickMarker.visible = true;
    }
  }

  private pickupCollectible(spawnKey: string, itemId: string): void {
    const collected = this.store.collectWorldItem(spawnKey, itemId);
    if (!collected) return;
    if (collected.category === 'chicken') this.sound.playChickenPickup();
    else this.sound.playItemPickup();

    // Remove mesh from active scene
    if (this.currentInterior) {
      const idx = this.currentInterior.collectibles.findIndex((c) => c.spawnKey === spawnKey);
      if (idx >= 0) {
        this.currentInterior.group.remove(this.currentInterior.collectibles[idx].mesh);
        this.currentInterior.collectibles.splice(idx, 1);
      }
    } else {
      const idx = this.streetCollectibles.findIndex((c) => c.spawnKey === spawnKey);
      if (idx >= 0) {
        this.exteriorGroup.remove(this.streetCollectibles[idx].mesh);
        this.streetCollectibles.splice(idx, 1);
      }
    }
  }

  private emitNearbyPromptIfChanged(nextPrompt: string | null): void {
    if (nextPrompt !== this.lastNearbyPrompt) {
      this.lastNearbyPrompt = nextPrompt;
      this.callbacks.onNearbyPrompt(nextPrompt);
    }
  }

  private updateNearbyPrompt(px: number, pz: number): void {
    this.lastPromptX = px;
    this.lastPromptZ = pz;

    if (this.currentInterior) {
      const npcs = this.currentInterior.npcs;
      for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        const dx = px - n.group.position.x;
        const dz = pz - n.group.position.z;
        if (dx * dx + dz * dz < 20.25) {
          this.emitNearbyPromptIfChanged(`Click ${n.spec.name} to speak`);
          return;
        }
      }
      if (this.currentInterior.altarMesh.visible) {
        const ap = this.currentInterior.altarMesh.position;
        const dx = px - ap.x;
        const dz = pz - ap.z;
        if (dx * dx + dz * dz < 17.64) {
          const label = this.currentInterior.building.isShop
            ? `Click Altar to browse Arcane Supplies`
            : `Click Sanctuary Altar (${this.currentInterior.building.name})`;
          this.emitNearbyPromptIfChanged(label);
          return;
        }
      }
      // Note: Do not emit a duplicate "Click Exit to return to the Red Streets" pill here;
      // the bottom dock already displays a prominent "Exit to Streets" button inside every building.
      this.emitNearbyPromptIfChanged(null);
      return;
    }

    for (let i = 0; i < this.streetNpcs.length; i++) {
      const n = this.streetNpcs[i];
      if (!n.group.visible) continue;
      const dx = px - n.group.position.x;
      const dz = pz - n.group.position.z;
      if (dx * dx + dz * dz < 23.04) {
        this.emitNearbyPromptIfChanged(`Click ${n.spec.name} to speak`);
        return;
      }
    }
    const portals = this.world.doorPortals;
    for (let i = 0; i < portals.length; i++) {
      const p = portals[i];
      if (!p.mesh.visible) continue;
      const dx = px - p.doorX;
      const dz = pz - p.doorZ;
      if (dx * dx + dz * dz < 14.44) {
        this.emitNearbyPromptIfChanged(`Click door to enter ${p.building.name}`);
        return;
      }
    }
    this.emitNearbyPromptIfChanged(null);
  }

  private applyEnvironmentState(burn: number, daylight: number): void {
    this.world.setBurnAndDaylight(burn, daylight);
    this.player.setDaytimeMode(daylight > 0.6);

    this.bgColorScratch
      .copy(this.nightSkyColor)
      .lerp(this.burnSkyColor, burn)
      .lerp(this.daySkyColor, daylight);
    this.scene.background = this.bgColorScratch;
    this.fog.color.copy(this.bgColorScratch);
    const nightFog =
      this.detailQuality === 'low' ? 0.0098 : this.detailQuality === 'medium' ? 0.0076 : 0.0066;
    this.fog.density = THREE.MathUtils.lerp(nightFog, 0.0028, daylight);

    this.ambientLight.intensity = THREE.MathUtils.lerp(.57, 1.85, daylight);
    this.ambientLight.color.setHex(daylight > 0.5 ? 0xdbeeff : 0x493b60);
    this.sunLight.intensity = THREE.MathUtils.lerp(.94, 2.4, daylight);
    this.sunLight.color.setHex(daylight > 0.5 ? 0xfff5dc : 0xabc5e8);
    this.hemiLight.intensity = THREE.MathUtils.lerp(.61, 1.35, daylight);
  }

  private resolveCollisions(nx: number, nz: number, colliders: ColliderBox[]): { x: number; z: number } {
    let x = THREE.MathUtils.clamp(nx, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
    const pierX = nearestPierX(x);
    const maxZ = pierX !== null ? 152.6 : 138.1;
    let z = THREE.MathUtils.clamp(nz, WORLD_BOUNDS.minZ, maxZ);
    // Keep Dillon safely on the wooden pier deck when walking south past the lakefront boardwalk
    if (z > 138.2) {
      if (pierX !== null) {
        x = THREE.MathUtils.clamp(x, pierX - 2.3, pierX + 2.3);
      } else {
        z = 138.1;
      }
    }
    // Retain full scans for custom lists. Ordinary walking
    // needs just the local buckets, including room for corner sliding.
    if (colliders === this.world.colliders && this.world.queryCollidersNear) {
      colliders = this.world.queryCollidersNear(x,z,2);
    }
    const r = 0.42;
    const cornerSlideMargin = 1.35;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) {
        const dl = Math.abs(x + r - c.minX);
        const dr = Math.abs(c.maxX - (x - r));
        const dt = Math.abs(z + r - c.minZ);
        const db = Math.abs(c.maxZ - (z - r));
        const m = Math.min(dl, dr, dt, db);
        if (m === dl) {
          x = c.minX - r;
          // Gentle corner glide so Dillon slides cleanly past wall corners instead of catching
          if (Math.abs(z - c.minZ) < cornerSlideMargin) z -= Math.min(0.16, cornerSlideMargin - Math.abs(z - c.minZ));
          else if (Math.abs(c.maxZ - z) < cornerSlideMargin) z += Math.min(0.16, cornerSlideMargin - Math.abs(c.maxZ - z));
        } else if (m === dr) {
          x = c.maxX + r;
          if (Math.abs(z - c.minZ) < cornerSlideMargin) z -= Math.min(0.16, cornerSlideMargin - Math.abs(z - c.minZ));
          else if (Math.abs(c.maxZ - z) < cornerSlideMargin) z += Math.min(0.16, cornerSlideMargin - Math.abs(c.maxZ - z));
        } else if (m === dt) {
          z = c.minZ - r;
          if (Math.abs(x - c.minX) < cornerSlideMargin) x -= Math.min(0.16, cornerSlideMargin - Math.abs(x - c.minX));
          else if (Math.abs(c.maxX - x) < cornerSlideMargin) x += Math.min(0.16, cornerSlideMargin - Math.abs(c.maxX - x));
        } else {
          z = c.maxZ + r;
          if (Math.abs(x - c.minX) < cornerSlideMargin) x -= Math.min(0.16, cornerSlideMargin - Math.abs(x - c.minX));
          else if (Math.abs(c.maxX - x) < cornerSlideMargin) x += Math.min(0.16, cornerSlideMargin - Math.abs(c.maxX - x));
        }
      }
    }
    this.collisionOut.x = x;
    this.collisionOut.z = z;
    return this.collisionOut;
  }

  private smoothDampInto(
    current: number,
    target: number,
    velocity: number,
    smoothTime: number,
    dt: number
  ): void {
    const omega = 2 / Math.max(0.0001, smoothTime);
    const x = omega * dt;
    const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = current - target;
    const temp = (velocity + omega * change) * dt;
    this.dampOutVel = (velocity - omega * temp) * exp;
    this.dampOutVal = target + (change + temp) * exp;
  }

  private renderCameraView(focus:THREE.Vector3):void {
    const {bloom, depthOfField, surfaceRelief} = this.store.visualExtras;
    setSurfaceRelief(surfaceRelief);
    if (this.lens && ((!bloom && !depthOfField) || this.lensDepth !== depthOfField)) {
      this.lens.dispose();
      this.lens = undefined;
    }
    if (bloom || depthOfField) {
      this.lensDepth = depthOfField;
      this.lens ??= new LensEffects(this.renderer,depthOfField);
      this.lens.render(this.renderer,this.scene,this.camera,focus,bloom);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private animate = (): void => {
    this.animId = requestAnimationFrame(this.animate);
    // Pause GPU/CPU work completely when the browser tab is hidden
    if (typeof document !== 'undefined' && document.hidden) {
      this.clock.getDelta();
      return;
    }
    const frameSeconds = this.clock.getDelta();
    const rawDt = Math.min(0.036, Math.max(0.001, frameSeconds));
    // Completely pause 3D WebGL rendering on the opaque Title Screen so preloading gets 100% of CPU/GPU!
    const currentPhase: string = this.store.state.phase;
    if (currentPhase === 'title') {
      return;
    }
    if(this.replay){
      const ended=this.replay.update();
      const {camera,focus}=this.replay;
      this.camera.position.copy(camera);
      this.camera.lookAt(focus);
      this.elapsed+=rawDt;
      this.world.update(rawDt,this.elapsed,focus.x,focus.z,Math.max(58,camera.y));
      this.renderCameraView(focus);
      if(ended)this.stopCreditsReplay();
      return;
    }
    // Measure real frame time including stalls and skipped menu frames. Simulation
    // time is capped at 36 ms and would mask drops below 28 FPS.
    this.fpsAccum += frameSeconds;
    // Pace rendering gently ONLY behind full-screen menu modals (Map/Settings/Grimoire/Relics/Debug/Phone) —
    // NEVER behind bottom-docked street dialogs (payphones, chalk rings, signposts, NPCs) where the live 3D street is visible!
    const uiBlocking = Boolean(this.callbacks.isUiBlockingWorld?.());
    const fullScreenMenu = Boolean(this.callbacks.isFullScreenMenuOpen?.());
    let effectiveRawDt = rawDt;
    if (
      fullScreenMenu &&
      !this.dialogZoomActive &&
      !this.spaceZoomActive &&
      !this.isBurningSequence &&
      this.cinematicTourMode === null &&
      !this.astralTeleportActive
    ) {
      this.modalRenderAccum += rawDt;
      if (this.modalRenderAccum < 0.05) {
        return;
      }
      effectiveRawDt = Math.min(0.08, this.modalRenderAccum);
      this.modalRenderAccum = 0;
    } else {
      this.modalRenderAccum = 0;
    }
    // Smooth out occasional browser GC micro-hitches per active BrowserEngineProfile!
    const dtSmooth = this.engineProfile.dtSmoothing;
    this.smoothedDt =
      dtSmooth < 0.99
        ? THREE.MathUtils.lerp(this.smoothedDt, effectiveRawDt, dtSmooth)
        : effectiveRawDt;
    const dt = this.smoothedDt;
    this.elapsed += dt;
    this.fpsFrames++;
    if (this.fpsAccum >= 0.75) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsFrames = 0;
      this.fpsAccum = 0;
    }

    // Purely Diablo-style Click-to-Move (click or hold-click on the streets/floor)
    let vx = 0;
    let vz = 0;
    const speed = (this.currentInterior ? 9.5 : 14.5) * this.store.getWalkSpeedMultiplier();
    let isMoving = false;
    let dirX = 0;
    let dirZ = 0;

    if (this.ridingTramIndex !== null && !this.currentInterior && this.store.state.phase !== 'title') {
      const liveTrams = this.world.getLiveTramColliders();
      const tram = liveTrams[this.ridingTramIndex];
      if (tram) {
        this.player.group.position.x = tram.centerX;
        this.player.group.position.z = tram.centerZ;
        this.store.setPlayerPosition(tram.centerX, tram.centerZ);
        this.tramOverheardTimer -= dt;
        if (this.tramOverheardTimer <= 0) {
          this.tramOverheardTimer = 7.5 + Math.random() * 4.5;
          const line = STREETCAR_OVERHEARD_LINES[this.tramOverheardSeq % STREETCAR_OVERHEARD_LINES.length];
          this.tramOverheardSeq += 1;
          this.callbacks.onStreetcarOverheard?.(this.ridingTramLabel || tram.name, line);
        }
      } else {
        this.dismountStreetcar();
      }
    } else if (this.moveTarget && this.store.state.phase !== 'title') {
      if (this.callbacks.isUiBlockingWorld?.()) {
        this.isHoldingMove = false;
      } else {
        const dx = this.moveTarget.x - this.player.group.position.x;
        const dz = this.moveTarget.z - this.player.group.position.z;
        const dist = Math.hypot(dx, dz);
        const stopDist = this.pendingAction ? this.pendingActionRange : 0.45;
        if (dist <= stopDist) {
          if (!this.isHoldingMove) {
            this.moveTarget = null;
            this.clickMarker.visible = false;
          }
          const act = this.pendingAction;
          this.pendingAction = null;
          this.pendingStallTimer = 0;
          if (act) act();
        } else {
          const step = Math.min(dist, speed * dt);
          dirX = dx / dist;
          dirZ = dz / dist;
          vx = dirX * step;
          vz = dirZ * step;
          isMoving = true;
        }
      }
    }

    if (isMoving) {
      const nextX = this.player.group.position.x + vx;
      const nextZ = this.player.group.position.z + vz;
      if (this.currentInterior) {
        const b = this.currentInterior.bounds;
        this.player.group.position.x = THREE.MathUtils.clamp(nextX, b.minX, b.maxX);
        this.player.group.position.y = 0;
        this.player.group.position.z = THREE.MathUtils.clamp(nextZ, b.minZ, b.maxZ);
      } else {
        const resolved = this.resolveCollisions(nextX, nextZ, this.world.colliders);
        this.player.group.position.x = resolved.x;
        this.player.group.position.y = THREE.MathUtils.lerp(
          this.player.group.position.y,
          walkSurfaceY(resolved.x, resolved.z),
          Math.min(1, dt * 16)
        );
        this.player.group.position.z = resolved.z;
        this.store.setPlayerPosition(resolved.x, resolved.z);
      }

      // Smooth shortest-arc turn toward walking direction
      const targetAngle = Math.atan2(vx, vz);
      let diff = targetAngle - this.player.group.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.player.group.rotation.y += diff * Math.min(1, dt * 14);

      // Wet step sound & red-liquid ripple synced to stride!
      this.stepDistAccum += Math.hypot(vx, vz);
      if (this.stepDistAccum >= 2.25) {
        this.stepDistAccum = 0;
        if (this.currentInterior || this.store.state.phase === 'modern_toronto') {
          this.sound.playDryStep();
        } else {
          this.sound.playWetStep();
          this.world.triggerFootstepRipple(this.player.group.position.x, this.player.group.position.z);
          this.footstepSplashRing.position.set(
            this.player.group.position.x,
            0.06,
            this.player.group.position.z
          );
          this.footstepSplashRing.scale.setScalar(0.65);
          this.footstepSplashMat.opacity = 0.55;
          this.footstepSplashRing.visible = true;
          this.footstepSplashAge = 0;
          this.store.recordWetStep();
        }
      }
    }

    if (this.footstepSplashRing.visible) {
      this.footstepSplashAge += dt;
      const splashT = this.footstepSplashAge / 0.52;
      if (
        splashT >= 1 ||
        this.currentInterior ||
        this.store.state.phase === 'modern_toronto'
      ) {
        this.footstepSplashRing.visible = false;
      } else {
        this.footstepSplashRing.scale.setScalar(0.65 + splashT * 2.15);
        this.footstepSplashMat.opacity = 0.55 * (1 - splashT) * (1 - splashT);
      }
    }

    // Auto-pickup collectibles when walking right over them (zero-alloc squared-distance check)!
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    const activeItems = this.currentInterior ? this.currentInterior.collectibles : this.streetCollectibles;
    for (let i = activeItems.length - 1; i >= 0; i--) {
      const c = activeItems[i];
      if (!c.mesh.visible) continue;
      const dx = px - c.x;
      const dz = pz - c.z;
      if (dx * dx + dz * dz < 3.4225) {
        this.pickupCollectible(c.spawnKey, c.item.id);
      }
    }

    // Update avatars, world, critters, crows, skeletal GLB mixers, interiors
    const speaker = this.dialogZoomActive && this.elapsed < this.speechEnd ? this.speaker : '';
    const freeRoaming = !uiBlocking && !this.currentInterior &&
      !this.cinematicTourMode && !this.astralTeleportActive && this.ridingTramIndex === null &&
      (currentPhase === 'exploring_night' || currentPhase === 'tree_awakened' || currentPhase === 'modern_toronto');
    this.updateEncounters(dt,freeRoaming);
    if (freeRoaming && this.granola.update(dt,px,pz,isMoving)) this.store.eatGranola();

    this.player.update(dt, isMoving, this.elapsed, Number(speaker === 'dillon'));
    // Smoothly turn any recently clicked NPC/wanderer/acolyte toward Dillon
    if (this.npcTurnTargets.size > 0) {
      const turnRate = Math.min(1, dt * 8.5);
      this.npcTurnTargets.forEach((targetRot, obj) => {
        let delta = targetRot - obj.rotation.y;
        while (delta > Math.PI) delta -= Math.PI * 2;
        while (delta < -Math.PI) delta += Math.PI * 2;
        obj.rotation.y += delta * turnRate;
        if (Math.abs(delta) < 0.025) {
          obj.rotation.y = targetRot;
          this.npcTurnTargets.delete(obj);
        }
      });
    }


    // Engine-tuned ambient animation cadence (Chrome/WebKit 30Hz, Firefox 24Hz, Electron 60Hz)
    const ambientHz = this.engineProfile.ambientHz;
    let ambientStepDt = dt;
    if (ambientHz < 55) {
      this.ambientAnimAccum += dt;
      const ambientInterval = 1 / Math.max(12, ambientHz);
      if (this.ambientAnimAccum >= ambientInterval) {
        ambientStepDt = this.ambientAnimAccum;
        this.ambientAnimAccum = 0;
      } else {
        ambientStepDt = 0;
      }
    }
    const actorDt = this.dialogZoomActive ? dt : ambientStepDt;
    if (actorDt > 0) {
      this.poseActors(this.currentInterior?.npcs ?? this.streetNpcs, actorDt, speaker, uiBlocking);
      if (!this.currentInterior) this.poseActors(this.wandererNpcs, actorDt, speaker, uiBlocking);
    }
    updateAllModelMixers(dt, ambientHz < 55 ? ambientStepDt : undefined, px, pz);

    if (this.currentInterior) {
      this.currentInterior.update(dt, this.elapsed);
      if (this.currentInterior.building.id==='guitar_kennel' && !uiBlocking && (this.barkIn-=dt)<=0) {
        this.barkIn=9+Math.random()*12;
        this.sound.playBark?.();
      }
    } else {
      // Fog-aligned visibility culling: throttled to ~8Hz AND skipped unless player moved > 0.45m or quality/location changed!
      this.cullCheckAccum += dt;
      if (this.cullCheckAccum >= 0.12) {
        const dxCull = px - this.lastCullX;
        const dzCull = pz - this.lastCullZ;
        if (this.cullDirty || this.hasPendingSecondarySpawns || dxCull * dxCull + dzCull * dzCull > 0.2025) {
          this.cullCheckAccum = 0;
          this.updateDistanceCulling(px, pz);
        } else {
          this.cullCheckAccum = 0.06;
        }
      }

      const aerial = this.cinematicTourMode && !this.waitingForWhiteout;
      const worldFocusX = aerial ? this.cinematicTourLookScratch.x : px;
      const worldFocusZ = aerial ? this.cinematicTourLookScratch.z : pz;
      const worldZoomArg = aerial ? Math.max(this.camZoom, 58, this.camera.position.y) : this.camZoom;
      this.world.update(dt, this.elapsed, worldFocusX, worldFocusZ, worldZoomArg);
      if (ambientStepDt>0) this.pedestrians.update(ambientStepDt,this.elapsed,px,pz);

      // Live Tram & Union Rail Collision Detection (skip when Dillon is riding aboard a streetcar!)
      this.tramBumpCooldown = Math.max(0, this.tramBumpCooldown - dt);
      if (this.store.state.phase !== 'title' && this.ridingTramIndex === null) {
        const liveTrams = this.world.getLiveTramColliders();
        const r = 0.85;
        let overlapsAnyTram = false;
        for (let i = 0; i < liveTrams.length; i++) {
          const tram = liveTrams[i];
          if (tram.elevated) continue;
          if (
            px + r > tram.minX &&
            px - r < tram.maxX &&
            pz + r > tram.minZ &&
            pz - r < tram.maxZ
          ) {
            overlapsAnyTram = true;
            break;
          }
        }
        if (overlapsAnyTram) {
          const tramRes = resolveTramCollisions(px, pz, liveTrams, this.world.colliders);
          if (tramRes.hitTram) {
            const clamped = this.resolveCollisions(tramRes.x, tramRes.z, this.world.colliders);
            this.player.group.position.x = clamped.x;
            this.player.group.position.z = clamped.z;
            this.store.setPlayerPosition(clamped.x, clamped.z);
            if (!this.pendingAction) {
              this.moveTarget = null;
              this.clickMarker.visible = false;
            }
            if (this.tramBumpCooldown <= 0) {
              this.tramBumpCooldown = 5.0;
              this.sound.playTramPass(0.98);
              this.callbacks.onTramBump?.(tramRes.hitTram.name);
            }
          }
        }
      }

      // Update ambient crows, shoreline gulls & critters at active BrowserEngineProfile ambientHz!
      if (ambientStepDt > 0) {
        updateAmbientCrows(this.crows, this.elapsed);
        updateAmbientCrows(this.shorelineGulls, this.elapsed);
        if(!this.currentInterior && !this.cinematicTourMode && this.camZoom<48)
          this.visitingCats.tick(ambientStepDt,this.critters,this.exteriorGroup,this.camera,px,pz);
        updateAmbientCritters(this.critters, ambientStepDt, this.elapsed);
      }

      for (let i = 0; i < this.streetNpcs.length; i++) {
        const n = this.streetNpcs[i];
        if (!n.group.visible) continue;
        n.beacon.rotation.y = this.elapsed * 1.8;
        n.beacon.position.y = 3.35 + Math.sin(this.elapsed * 3 + n.spec.x) * 0.16;
      }

      // 3D Golden Wayfinder Compass Arrow orbiting Dillon's feet pointing straight toward tracked target
      if (this.wayfinderGroup) {
        const target = this.guidanceTarget;
        const tgtX = target?.x ?? null;
        const tgtZ = target?.z ?? null;
        const tgtColor = target?.accentHex ?? 0xf4cc70;
        if (
          tgtX !== null &&
          tgtZ !== null &&
          !this.currentInterior &&
          this.store.state.phase !== 'title' &&
          this.store.state.phase !== 'modern_toronto'
        ) {
          const dx = tgtX - px;
          const dz = tgtZ - pz;
          const dist = Math.hypot(dx, dz);
          if (dist < 4.5 && !this.trackingGathering && this.wayfinderTarget && !this.wayfinderTarget.source) {
            this.clearWaypoint();
            this.callbacks.onWaypointReached?.();
            this.wayfinderGroup.visible = false;
          } else if (dist >= 3.2) {
            this.wayfinderGroup.visible = true;
            this.wayfinderGroup.position.set(px, this.player.group.position.y, pz);
            this.wayfinderGroup.rotation.y = Math.atan2(dx, dz);
            if (this.wayfinderPulse > 0) {
              this.wayfinderPulse = Math.max(0, this.wayfinderPulse - dt * 1.4);
            }
            const pulse = 1 + Math.sin(this.elapsed * 4.2) * 0.08 + this.wayfinderPulse * 0.35;
            this.wayfinderGroup.scale.setScalar(pulse);
            this.wayfinderMat.color.setHex(tgtColor);
            this.wayfinderMat.opacity = Math.min(1, 0.72 + Math.sin(this.elapsed * 4.2) * 0.14 + this.wayfinderPulse * 0.25);
          } else {
            this.wayfinderGroup.visible = false;
          }
        } else {
          this.wayfinderGroup.visible = false;
        }
      }

      for (let i = 0; i < this.wandererNpcs.length; i++) {
        const w = this.wandererNpcs[i];
        if (!w.group.visible) continue;
        w.beacon.rotation.y = this.elapsed * 1.4;
        w.beacon.position.y = 3.05 + Math.sin(this.elapsed * 2.5 + w.spec.pos.x) * 0.12;
      }
      for (let i = 0; i < this.streetCollectibles.length; i++) {
        const c = this.streetCollectibles[i];
        if (!c.mesh.visible) continue;
        c.mesh.rotation.y = this.elapsed * 1.2 + c.x;
        if (c.item.category !== 'chicken') {
          c.mesh.position.y = c.baseY + Math.sin(this.elapsed * 2.4 + c.z) * 0.12;
        }
      }

      // Gentle out-of-sight street poultry respawner (keeps at most 10 active, always >= 68m away from Dillon!)
      this.poultryRespawnTimer -= dt;
      if (this.poultryRespawnTimer <= 0 && this.store.state.phase !== 'title') {
        this.poultryRespawnTimer = 18 + Math.random() * 12;
        this.maybeRespawnOutOfSightPoultry(px, pz);
      }

      // Automatic Bookstore Pause & Wistful Sigh ("I wish I had my own bookstore...") — squared-distance check while moving
      if (this.sighPauseTimer > 0) {
        this.sighPauseTimer = Math.max(0, this.sighPauseTimer - dt);
      } else if (isMoving && this.store.state.phase !== 'title') {
        for (let i = 0; i < ALL_BOOKSTORES.length; i++) {
          const bs = ALL_BOOKSTORES[i];
          const dx = px - bs.x;
          const dz = pz - bs.z;
          if (dx * dx + dz * dz < 60.84) {
            const cooldownUntil = this.bookstoreSighCooldowns.get(bs.id) ?? 0;
            if (this.elapsed >= cooldownUntil) {
              this.bookstoreSighCooldowns.set(bs.id, this.elapsed + 55);
              this.sighPauseTimer = 0.9;
              // Only pause free wandering — never interrupt a direct click-to-open bookstore action!
              if (!this.pendingAction) {
                this.moveTarget = null;
              }
              this.sound.playBookstoreSigh();
              this.callbacks.onBookstoreSigh?.(bs);
              break;
            }
          }
        }
      }

      // Random "Toronno Thelema" Meetup Building Opener (opens an otherwise-unused building!)
      if (this.store.state.phase !== 'title' && this.store.state.phase !== 'modern_toronto') {
        this.thelemaTimer -= dt;
        if (this.thelemaTimer <= 0) {
          this.thelemaTimer = 165 + Math.random() * 65;
          const spot = THELEMA_MEETUP_BUILDINGS[Math.floor(Math.random() * THELEMA_MEETUP_BUILDINGS.length)];
          this.setThelemaTracking(false);
          this.activeThelemaSpot = spot;
          this.world.setThelemaGathering(spot.x, spot.z, true, spot.doorSide);
          this.callbacks.onThelemaGatheringSpawned?.(spot.name, spot.x, spot.z);
        }

        // Regular Lake Aleister weather transitions every ~38-64s (Clear -> Mist -> Drizzle -> Snow -> Clear)
        this.weatherTimer -= dt;
        if (this.weatherTimer <= 0) {
          this.weatherTimer = 38 + Math.random() * 26;
          const next = WEATHER_ORDER[(WEATHER_ORDER.indexOf(this.weatherMode) + 1) % WEATHER_ORDER.length];
          this.setWeatherMode(next);
        }

        // Faint muffled payphone ring when passing near an unanswered corner payphone
        this.payphoneRingCooldown = Math.max(0, this.payphoneRingCooldown - dt);
        if (this.payphoneRingCooldown <= 0) {
          const answered = this.store.state.answeredPayphoneIds ?? [];
          for (let i = 0; i < PAYPHONE_SPOTS.length; i++) {
            const sp = PAYPHONE_SPOTS[i];
            if (answered.includes(sp.id) && this.store.state.patchFlags?.wireTarget !== sp.id) continue;
            const ddx = px - sp.x;
            const ddz = pz - sp.z;
            if (ddx * ddx + ddz * ddz < 324) {
              this.ringingSpot = sp.id;
              this.payphoneRingCooldown = 22;
              this.sound.playPayphoneRing?.(0.17 * .85);
              break;
            }
          }
        }
      }
    }

    // Burning finale → Modern Daytime Toronto animation!
    if (this.isBurningSequence) {
      if (this.daylightProgress === 0 && this.burnProgress < 1) {
        this.burnProgress = Math.min(1, this.burnProgress + dt * 0.28);
      } else {
        this.daylightProgress = Math.min(1, this.daylightProgress + dt * 0.24);
        this.burnProgress = Math.max(0, 1 - this.daylightProgress * 1.35);
        if (this.daylightProgress >= 1) {
          this.isBurningSequence = false;
          this.store.setPhase('modern_toronto');
          this.sound.setMode('daytime_toronto');
        }
      }
      this.applyEnvironmentState(this.burnProgress, this.daylightProgress);
    }

    // Rock-solid critically-damped Diablo isometric camera (zero-allocation damp into scalar fields!)
    const desiredLookX = isMoving ? dirX * 1.65 : 0;
    const desiredLookZ = isMoving ? dirZ * 1.65 : 0;
    const lookEase = 1 - Math.exp(-dt * 2.2);
    this.lookAheadX = THREE.MathUtils.lerp(this.lookAheadX, desiredLookX, lookEase);
    this.lookAheadZ = THREE.MathUtils.lerp(this.lookAheadZ, desiredLookZ, lookEase);

    this.smoothDampInto(this.camTargetX, px + this.lookAheadX, this.camVelX, 0.28, dt);
    this.camTargetX = this.dampOutVal;
    this.camVelX = this.dampOutVel;
    this.smoothDampInto(this.camTargetZ, pz + this.lookAheadZ, this.camVelZ, 0.28, dt);
    this.camTargetZ = this.dampOutVal;
    this.camVelZ = this.dampOutVel;

    // Smoothly interpolate fog density offset between weather states (~4.5s atmospheric fade)
    const targetWeatherFog =
      this.weatherMode === 'mist'
        ? 0.0024
        : this.weatherMode === 'drizzle'
          ? 0.0014
          : this.weatherMode === 'snow'
            ? 0.0011
            : 0;
    this.currentWeatherFogAdd += (targetWeatherFog - this.currentWeatherFogAdd) * (1 - Math.exp(-dt * 0.45));

    // Advance Astral Uber teleportation FX sequence (~1.35s)
    if (this.astralTeleportActive) {
      this.updateAstralTeleport(dt);
    }

    // Advance Animated Aerial City Tours
    if (this.cinematicTourMode) {
      const finished=this.closingTour?.update();
      this.cinematicTourElapsed = this.closingTour?.elapsed ?? this.cinematicTourElapsed + dt;
      const t = this.cinematicTourElapsed;

      if (this.cinematicTourMode === 'tree') {
        const beat = t < 4.8 ? 0 : t < 10.4 ? 1 : t < 16.0 ? 2 : 3;
        if (beat !== this.cinematicTourLastBeat) {
          this.cinematicTourLastBeat = beat;
          this.cinematicTourOnBeat?.(beat);
        }
        // Keep radiant boost glowing strongly through Beats 0-2, gently tapering on Beat 3 descent
        const radBoost = t < 16.0 ? 1.0 : Math.max(0, 1 - (t - 16.0) / 4.0);
        this.world.setTreeRadiantBoost(radBoost);

        if (t >= this.cinematicTourDuration) {
          const cb = this.cinematicTourOnComplete;
          this.cinematicTourMode = null;
          this.cinematicTourOnBeat = null;
          this.cinematicTourOnComplete = null;
          this.world.setTreeRadiantBoost(0);
          this.snapCameraToPlayer();
          this.cullDirty = true;
          this.cullCheckAccum = 99;
          this.overlayAccum = 99;
          this.callbacks.onCinematicTourChange?.(null);
          cb?.();
        }
      } else if (this.cinematicTourMode === 'daylight') {
        if (!this.cinematicTourDillonRelocated && t >= CAPTION_SECONDS / 2 - 0.5) {
          this.cinematicTourDillonRelocated = true;
          this.player.group.position.set(-20, walkSurfaceY(-20, 12), 12);
          this.player.group.rotation.y = 0;
          this.store.setPlayerPosition(-20, 12);
          this.camTargetX = -20;
          this.camTargetZ = 12;
        }

        if (finished) {
          this.closingTour?.dispose();
          this.closingTour=undefined;
          const cb = this.cinematicTourOnComplete;
          this.cinematicTourMode = null;
          this.cinematicTourOnBeat = null;
          this.cinematicTourOnComplete = null;
          this.burnProgress = 0;
          this.daylightProgress = 1;
          this.applyEnvironmentState(0, 1);
          this.player.group.position.set(-20, walkSurfaceY(-20, 12), 12);
          this.store.setPlayerPosition(-20, 12);
          this.store.setPhase('modern_toronto');
          this.sound.setMode('daytime_toronto');
          this.syncProgressVisuals();
          this.snapCameraToPlayer(this.finaleStreetYaw - this.camYaw);
          this.cullDirty = true;
          this.cullCheckAccum = 99;
          this.overlayAccum = 99;
          this.callbacks.onCinematicTourChange?.(null);
          cb?.();
        }
      }
    }

    // Advance Tree of Life growth reveal & hovering aerial orbit blend timers
    if (this.treeRevealActive) {
      this.treeRevealElapsed += dt;
      if (this.treeRevealElapsed >= this.treeRevealDuration) {
        this.treeRevealActive = false;
        this.world.setTreeRadiantBoost(0);
      }
    }
    if (this.sixxerCinematicActive) {
      this.sixxerCinematicElapsed += dt;
      if (this.sixxerCinematicElapsed >= this.sixxerCinematicDuration) {
        this.sixxerCinematicActive = false;
        if (this.sixxerRimLight) {
          this.sixxerRimLight.intensity = 0;
          this.sixxerRimLight.visible = false;
        }
        if (this.sixxerRimHalo) this.sixxerRimHalo.visible = false;
        this.syncProgressVisuals();
        this.callbacks.onSixxerCinematicChange?.(false);
        const cb = this.sixxerCinematicOnComplete;
        this.sixxerCinematicOnComplete = null;
        cb?.();
      }
    }
    if (this.myhatDustVanish) {
      const dv = this.myhatDustVanish;
      dv.elapsed += dt;
      const p = THREE.MathUtils.clamp(dv.elapsed / dv.duration, 0, 1);
      // Slowly dissolve Myhat Mycandy's standing silhouette while warm golden ash drifts upward
      const shrink = Math.max(0.02, 1 - p * 0.88);
      dv.entry.group.scale.set(shrink, Math.max(0.02, 1 - p * 0.94), shrink);
      dv.entry.group.position.y = walkSurfaceY(dv.entry.group.position.x,dv.entry.group.position.z) + p * 0.35;
      // Never fade the shared clothing or ring materials of the whole cast.
      const attr = dv.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        attr.setXYZ(
          i,
          attr.getX(i) + dv.velocities[i * 3] * dt,
          attr.getY(i) + dv.velocities[i * 3 + 1] * dt,
          attr.getZ(i) + dv.velocities[i * 3 + 2] * dt
        );
      }
      attr.needsUpdate = true;
      (dv.points.material as THREE.PointsMaterial).opacity = Math.max(0, (1 - p) * 0.92);

      if (p >= 1) {
        // Restore material & scale and silently relocate Myhat Mycandy to his next Toronno spot!
        dv.entry.group.scale.set(1, 1, 1);
        dv.entry.group.position.set(dv.nextX, walkSurfaceY(dv.nextX,dv.nextZ), dv.nextZ);
        dv.entry.spec.pos.x = dv.nextX;
        dv.entry.spec.pos.z = dv.nextZ;
        this.exteriorGroup.remove(dv.points);
        dv.points.geometry.dispose();
        (dv.points.material as THREE.Material).dispose();
        this.myhatDustVanish = null;
        this.cullDirty = true;
        this.overlayAccum = 99;
      }
    }
    if (this.treeOrbitActive) {
      this.treeOrbitElapsed += dt;
      this.treeOrbitBlend = Math.min(1, this.treeOrbitBlend + dt * 1.65);
    } else if (this.treeOrbitBlend > 0) {
      this.treeOrbitBlend = Math.max(0, this.treeOrbitBlend - dt * 2.1);
    }

    // Track 20s idle timer outdoors -> smoothly zoom out and orbit high above Toronno; click or 'T' snaps swiftly back in!
    const canIdleOrbit =
      !this.currentInterior &&
      this.store.state.phase !== 'title' &&
      !this.spaceZoomActive &&
      !this.treeRevealActive &&
      !this.sixxerCinematicActive &&
      this.cinematicTourMode === null &&
      !this.astralTeleportActive &&
      !this.treeOrbitActive &&
      !this.dialogZoomActive &&
      !this.isBurningSequence &&
      !uiBlocking &&
      this.ridingTramIndex === null;
    if (canIdleOrbit && !isMoving) {
      this.idleSeconds += dt;
      if (this.idleSeconds >= 20 && !this.idleOrbitActive) {
        this.idleOrbitActive = true;
        this.idleOrbitReturning = false;
      }
    } else if (isMoving || this.dialogZoomActive || this.currentInterior || uiBlocking) {
      this.idleSeconds = 0;
      if (this.idleOrbitActive) {
        this.idleOrbitActive = false;
        this.idleOrbitReturning = true;
        this.camYawTarget = 0;
      }
    }

    const desiredZoom = this.computeDesiredZoom(px, pz);
    let spaceZoomT: number | undefined;
    let justCompletedSpaceZoom = false;
    if (this.spaceZoomActive) {
      this.spaceZoomElapsed += dt;
      const t = THREE.MathUtils.clamp(this.spaceZoomElapsed / this.spaceZoomDuration, 0, 1);
      const ease = this.computeSpaceZoomEase(t);
      // Log-altitude descent gives constant optical zoom velocity shaped by the 3-stage S-curve!
      const logStart = Math.log(Math.max(10, this.spaceZoomStartAlt));
      const logEnd = Math.log(Math.max(9, desiredZoom));
      this.camZoom = Math.exp(THREE.MathUtils.lerp(logStart, logEnd, ease));
      spaceZoomT = t;
      if (t >= 1) {
        this.spaceZoomActive = false;
        this.camZoom = desiredZoom;
        spaceZoomT = undefined;
        justCompletedSpaceZoom = true;
      }
    } else if (this.idleOrbitActive) {
      // Slowly zoom out to high orbital vista while continuously circling around the neighborhood
      this.camZoom = THREE.MathUtils.lerp(this.camZoom, this.idleOrbitAltitude, 1 - Math.exp(-dt * 0.28));
      this.camYawOffset = (this.camYawOffset + dt * 0.14) % (Math.PI * 2);
      this.camYawTarget = this.camYawOffset;
    } else if (this.idleOrbitReturning) {
      // Very quick snappy zoom straight back to street level and default angle!
      this.camZoom = THREE.MathUtils.lerp(this.camZoom, desiredZoom, 1 - Math.exp(-dt * 9.5));
      // Shortest-arc return of yawOffset to 0
      let wrappedYaw = ((this.camYawOffset + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      wrappedYaw = THREE.MathUtils.lerp(wrappedYaw, 0, 1 - Math.exp(-dt * 11.0));
      this.camYawOffset = wrappedYaw;
      this.camYawTarget = 0;
      if (Math.abs(this.camZoom - desiredZoom) < 0.25 && Math.abs(this.camYawOffset) < 0.008) {
        this.camZoom = desiredZoom;
        this.camYawOffset = 0;
        this.idleOrbitReturning = false;
      }
    } else if (this.doorEnterZoomActive && !this.currentInterior) {
      // Gently zoom inward and lean camera focus slightly toward the house Dillon is stepping into
      const enterZoom = Math.max(10.5, desiredZoom * 0.68);
      this.camZoom = THREE.MathUtils.lerp(this.camZoom, enterZoom, 1 - Math.exp(-dt * 5.8));
      this.camTargetX = THREE.MathUtils.lerp(this.camTargetX, this.doorEnterFocusX, 1 - Math.exp(-dt * 2.6));
      this.camTargetZ = THREE.MathUtils.lerp(this.camTargetZ, this.doorEnterFocusZ, 1 - Math.exp(-dt * 2.6));
    } else if (this.doorExitZoomActive && !this.currentInterior) {
      // Smoothly ease outward from cozy doorway close-up back to default street-level zoom
      const exitDur = 0.92;
      this.doorExitZoomElapsed += dt;
      const t = THREE.MathUtils.clamp(this.doorExitZoomElapsed / exitDur, 0, 1);
      const easeOut = 1 - Math.pow(1 - t, 3);
      this.camZoom = THREE.MathUtils.lerp(this.doorExitZoomStart, desiredZoom, easeOut);
      if (t >= 1) {
        this.doorExitZoomActive = false;
        this.camZoom = desiredZoom;
      }
    } else if (this.astralTeleportActive && !this.currentInterior) {
      const targetTeleZoom = this.astralTeleportRelocated ? desiredZoom : Math.max(12, desiredZoom * 0.84);
      this.camZoom = THREE.MathUtils.lerp(this.camZoom, targetTeleZoom, 1 - Math.exp(-dt * 4.5));
    } else {
      const zoomRate = this.debugZoomOffset !== 0 ? 4.2 : 2.0;
      this.camZoom = THREE.MathUtils.lerp(this.camZoom, desiredZoom, 1 - Math.exp(-dt * zoomRate));
    }
    if (!this.idleOrbitActive && !this.idleOrbitReturning && !this.isDraggingCamera && Math.abs(this.camYawOffset - this.camYawTarget) > 0.0005) {
      this.camYawOffset = THREE.MathUtils.lerp(
        this.camYawOffset,
        this.camYawTarget,
        1 - Math.exp(-dt * 7.5)
      );
      if (Math.abs(this.camYawOffset - this.camYawTarget) <= 0.0005) {
        this.camYawOffset = this.camYawTarget;
      }
    }
    this.applyCameraTransform();
    this.syncOrbitalAtmosphere(spaceZoomT);
    if (justCompletedSpaceZoom) {
      this.callbacks.onSpaceZoomComplete?.();
    }

    // Diablo-style building transparency when Dillon walks behind a building!
    // (1) Zero-cost shader sightline cutaway for ALL instanced skyscrapers/houses
    // (2) Analytical 3-ray AABB alpha-fade for all hero/enterable/GLB buildings
    if (!this.currentInterior) {
      const sightlineActive =
        !this.spaceZoomActive &&
        !this.idleOrbitActive &&
        (this.cinematicTourMode === null || this.waitingForWhiteout) &&
        this.camZoom < 62;
      const slMoved =
        Number.isNaN(this.lastSightlineX) ||
        sightlineActive !== this.lastSightlineActive ||
        Math.abs(px - this.lastSightlineX) > 0.03 ||
        Math.abs(pz - this.lastSightlineZ) > 0.03 ||
        Math.abs(this.camera.position.x - this.lastSightlineCamX) > 0.04 ||
        Math.abs(this.camera.position.z - this.lastSightlineCamZ) > 0.04;
      if (slMoved) {
        this.lastSightlineActive = sightlineActive;
        this.lastSightlineX = px;
        this.lastSightlineZ = pz;
        this.lastSightlineCamX = this.camera.position.x;
        this.lastSightlineCamZ = this.camera.position.z;
        this.world.setCameraSightline(
          this.camera.position.x,
          this.camera.position.y,
          this.camera.position.z,
          px,
          pz,
          sightlineActive
        );
      }
      this.occluderCheckAccum += dt;
      const occInterval = this.lowPerfMode ? 0.12 : 0.06;
      if (this.occluderCheckAccum >= occInterval) {
        const uiBlocking = Boolean(this.callbacks.isUiBlockingWorld?.());
        const dpX = px - this.lastOccPlayerX;
        const dpZ = pz - this.lastOccPlayerZ;
        const dcX = this.camera.position.x - this.lastOccCamX;
        const dcZ = this.camera.position.z - this.lastOccCamZ;
        if (
          (Number.isNaN(this.lastOccPlayerX) ||
            Number.isNaN(this.lastOccCamX) ||
            this.fadedMaterials.size > 0 ||
            dpX * dpX + dpZ * dpZ > 0.005 ||
            dcX * dcX + dcZ * dcZ > 0.005)
        ) {
          this.occluderCheckAccum = 0;
          this.updateBuildingOccluders(px, pz);
        } else {
          this.occluderCheckAccum = occInterval * 0.5;
        }
      }
      if (this.fadedMaterials.size > 0) {
        this.stepOccluderFades(dt);
      }
    } else {
      this.world.setCameraSightline(0, 30, 30, 0, 0, false);
    }

    // Gentle ambient walking thoughts & atmospheric random Toronto city sounds
    if (this.store.state.phase !== 'title') {
      if (isMoving) {
        const hungry = this.store.state.phase !== 'modern_toronto' && this.store.isHungryForProduce();
        const urgent = hungry && this.store.isVeryHungry();
        if (hungry) this.ambientThoughtTimer = Math.min(this.ambientThoughtTimer, urgent ? 10 : 24);
        this.ambientThoughtTimer -= dt;
        if (this.ambientThoughtTimer <= 0) {
          this.ambientThoughtTimer = urgent ? 10 : hungry ? 24 : 38 + Math.random() * 18;
          this.callbacks.onAmbientThought?.();
        }
      }
      this.ambientSoundTimer -= dt;
      if (this.ambientSoundTimer <= 0) {
        // Regular atmospheric nocturnal soundscape moments (bells, wind, rain, chimes, owls, streetcars)
        this.ambientSoundTimer = 7.5 + Math.random() * 6.0;
        this.sound.playRandomAmbientSound();
      }

      // Location-aware subtle gothic ambience (Harbourfront, Star-Cistern, St. James, Casa Loma, Queen's Park)
      // Long 18-30s breathing pauses so cues never spam or crowd the calm acoustic guitar
      if (this.store.state.phase !== 'modern_toronto') {
        this.zoneAmbientTimer -= dt;
        if (this.zoneAmbientTimer <= 0) {
          this.zoneAmbientTimer = 18 + Math.random() * 12;
          this.triggerLocationGothicAmbience(px, pz);
        }
      }

      // Occasional Lake Aleister shoreline wave laps & gentle white gull calls near the waterfront
      if (!this.currentInterior && !this.cinematicTourMode && pz >= 92) {
        this.lakeWaveTimer -= dt;
        if (this.lakeWaveTimer <= 0) {
          this.lakeWaveTimer = 14 + Math.random() * 20;
          this.sound.playLakeShoreWaves?.();
        }
        this.lakeGullTimer -= dt;
        if (this.lakeGullTimer <= 0) {
          this.lakeGullTimer = 19 + Math.random() * 17;
          this.sound.playLakeShoreGulls?.();
        }
      } else {
        if (this.lakeWaveTimer < 5) {
          this.lakeWaveTimer = 5 + Math.random() * 8;
        }
        if (this.lakeGullTimer < 7) {
          this.lakeGullTimer = 7 + Math.random() * 9;
        }
      }

      // Live proximity sounds for passing trams, alley cats, and scurrying mice (squared-distance checks!)
      if (!this.currentInterior) {
        this.tramSoundCooldown = Math.max(0, this.tramSoundCooldown - dt);
        this.critterSoundCooldown = Math.max(0, this.critterSoundCooldown - dt);

        if (this.tramSoundCooldown <= 0) {
          const liveTrams = this.world.getLiveTramColliders();
          let dTramSq = Infinity;
          for (let i = 0; i < liveTrams.length; i++) {
            const tr = liveTrams[i];
            const dx = px - tr.centerX;
            const dz = pz - tr.centerZ;
            const dSq = dx * dx + dz * dz;
            if (dSq < dTramSq) dTramSq = dSq;
          }
          if (dTramSq < 784) {
            this.tramSoundCooldown = 6.2;
            this.sound.playTramPass(1 - Math.sqrt(dTramSq) / 30);
          }
        }

        if (this.critterSoundCooldown <= 0) {
          for (let i = 0; i < this.critters.length; i++) {
            const c = this.critters[i];
            if (!c.group.visible) continue;
            const dx = px - c.group.position.x;
            const dz = pz - c.group.position.z;
            const dcSq = dx * dx + dz * dz;
            if (dcSq < 225) {
              this.critterSoundCooldown = 4.6 + Math.random() * 3.4;
              const vol = 1 - Math.sqrt(dcSq) / 17;
              if (c.kind === 'cat') this.sound.playCatMeow(vol);
              else this.sound.playMouseSqueak(vol);
              break;
            }
          }
        }
      }
    }

    if (this.clickMarker.visible) {
      const s = this.markerScale * (1 + Math.sin(this.elapsed * 8) * 0.15);
      this.clickMarker.scale.set(s, s, 1);
    }

    // Throttle & deduplicate nearby prompt checks (~10Hz or when player moves > 0.25m)
    this.nearbyPromptAccum += dt;
    if (this.nearbyPromptAccum >= 0.1) {
      const dxP = px - this.lastPromptX;
      const dzP = pz - this.lastPromptZ;
      if (
        Number.isNaN(this.lastPromptX) ||
        dxP * dxP + dzP * dzP > 0.0625 ||
        this.nearbyPromptAccum >= 0.35
      ) {
        this.nearbyPromptAccum = 0;
        this.updateNearbyPrompt(px, pz);
      }
    }

    this.updateShadows();
    this.effects.update(this.scene, px, pz, this.store.worldReflections && !this.currentInterior);
    this.renderCameraView(this.player.group.position);

    // Project floating labels in exact 1:1 lockstep with every rendered frame while moving/zooming/orbiting
    // (zero jitter/lag behind 3D characters & buildings!), throttled gently only when completely idle!
    if (this.callbacks.onOverlayTick) {
      this.overlayAccum += dt;
      const camMoveSq =
        (this.camera.position.x - this.lastOverlayCamX) ** 2 +
        (this.camera.position.y - this.lastOverlayCamY) ** 2 +
        (this.camera.position.z - this.lastOverlayCamZ) ** 2;
      const playerMoveSq =
        (px - this.lastOverlayPlayerX) ** 2 + (pz - this.lastOverlayPlayerZ) ** 2;
      const isSceneActive =
        Number.isNaN(this.lastOverlayCamX) ||
        isMoving ||
        this.spaceZoomActive ||
        this.idleOrbitActive ||
        this.idleOrbitReturning ||
        this.isDraggingCamera ||
        Math.abs(this.camYawOffset - this.camYawTarget) > 0.0005 ||
        camMoveSq > 0.00005 ||
        playerMoveSq > 0.00005;
      const idleHz = this.engineProfile.overlayIdleHz;
      const overlayInterval = isSceneActive ? 0 : 1 / Math.max(8, idleHz);
      if (this.overlayAccum >= overlayInterval) {
        this.overlayAccum = 0;
        this.lastOverlayCamX = this.camera.position.x;
        this.lastOverlayCamY = this.camera.position.y;
        this.lastOverlayCamZ = this.camera.position.z;
        this.lastOverlayPlayerX = px;
        this.lastOverlayPlayerZ = pz;
        if (this.store.state.trackedQuestKind === 'secret' &&
            this.store.state.activeSecretQuestId === MODEST_MOUSE_QUEST_ID && !this.trackingGathering && !this.wayfinderTarget)
          this.syncQuestBeacon();
        this.emitOverlayTick(px, pz);
      }
    }
  };

  private pushLabelIfOnScreen(
    wx: number,
    wy: number,
    wz: number,
    distSq: number,
    maxDist: number,
    maxDistSq: number,
    label: FloatingWorldLabel
  ): void {
    if (distSq > maxDistSq) return;
    this.projVec.set(wx, wy, wz).project(this.camera);
    if (this.projVec.z > 1 || this.projVec.z < -1) return;
    const w = this.viewportW;
    const h = this.viewportH;
    const sx = (this.projVec.x * 0.5 + 0.5) * w;
    const sy = (-this.projVec.y * 0.5 + 0.5) * h;
    if (sx < -20 || sx > w + 20 || sy < 20 || sy > h - 54) return;
    // Soft smooth edge + distance opacity ramp so captions glide gently in and out!
    const dist = distSq > 0 ? Math.sqrt(distSq) : 0;
    const distAlpha = Math.max(0, Math.min(1, (maxDist - dist) / 7));
    const edgeX = Math.min(sx + 20, w + 20 - sx) / 70;
    const edgeY = Math.min(sy - 20, h - 54 - sy) / 50;
    const zoomFade = this.spaceZoomActive ? 1-THREE.MathUtils.smoothstep(this.camZoom,37,48)
      : 1-THREE.MathUtils.smoothstep(this.camZoom,41,56);
    if(zoomFade<=0) return;
    label.screenX = sx;
    label.screenY = sy;
    label.opacity = Math.max(0, Math.min(1, distAlpha * Math.min(1, edgeX) * Math.min(1, edgeY) * zoomFade));
    this.overlayLabelsBuf.push(label);
  }

  private emitOverlayTick(px: number, pz: number): void {
    const labels = this.overlayLabelsBuf;
    labels.length = 0;

    // Never show floating building/NPC labels while descending from orbital space, high idle orbit, Tree showcase, aerial tours, Astral Teleport, or Sixxer rim zoom!
    if (
      (this.spaceZoomActive && this.camZoom > 48) ||
      (this.idleOrbitActive && this.camZoom > 56) ||
      this.treeRevealActive ||
      this.sixxerCinematicActive ||
      this.treeOrbitActive ||
      this.cinematicTourMode !== null ||
      this.astralTeleportActive
    ) {
      this.callbacks.onOverlayTick?.(labels, px, pz);
      return;
    }

    const curPhase = this.store.state.phase;
    if (this.currentInterior) {
      const npcs = this.currentInterior.npcs;
      for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        const lbl = this.interiorNpcLabels[i];
        if (!lbl) continue;
        lbl.text = resolveStrangerWorldName(
          n.spec.id,
          n.spec.name,
          curPhase,
          this.store.hasSpokenToNpc(n.spec.id),
          n.spec.archetype
        );
        this.pushLabelIfOnScreen(
          n.group.position.x,
          n.spec.hatStyle === 'dragon' ? 4.8 : 3.8,
          n.group.position.z,
          0,
          50,
          2500,
          lbl
        );
      }
      // Inside the mystical Toronno Thelema Meetup Hall: steady, readable floating speech bubbles
      // anchored cleanly to each wizard's own stable ID & fixed height so boxes never jump around!
      if (this.currentInterior.thelemaWizards && this.currentInterior.thelemaWizards.length > 0) {
        const nowSec = performance.now() * 0.001;
        this.sound.setThelemaChorusIntensity(this.thelemaSim.getActiveChorusCount(nowSec));
        const bubbles = this.thelemaSim.tickAndGetWorldBubbles(nowSec);
        const startIdx = labels.length;
        for (let bi = 0; bi < bubbles.length; bi++) {
          const b = bubbles[bi];
          const wizIdx = this.currentInterior.thelemaWizards.findIndex((w) => w.name === b.speaker);
          const wiz = wizIdx >= 0 ? this.currentInterior.thelemaWizards[wizIdx] : null;
          const slotIdx = wizIdx >= 0 ? wizIdx % this.thelemaBubbleScratch.length : bi % this.thelemaBubbleScratch.length;
          const slot = this.thelemaBubbleScratch[slotIdx];
          slot.id = `thelema_wiz_${b.wizardId}`;
          slot.text = b.speaker;
          slot.sub = b.text.length > 88 ? `${b.text.slice(0, 85)}…` : b.text;
          slot.accent = b.accentHex;
          slot.targetId = b.speaker;
          const wx = wiz ? wiz.x : b.localX;
          const wz = wiz ? wiz.z : b.localZ;
          const stableY = 3.05 + ((wizIdx >= 0 ? wizIdx : bi) % 3) * 0.42;
          this.pushLabelIfOnScreen(wx, stableY, wz, 0, 50, 2500, slot);
        }
        const dillonSay = this.thelemaSim.getDillonBubble(nowSec);
        if (dillonSay) {
          this.dillonThelemaBubbleScratch.sub = dillonSay.length > 88 ? `${dillonSay.slice(0, 85)}…` : dillonSay;
          this.pushLabelIfOnScreen(
            this.player.group.position.x,
            3.35,
            this.player.group.position.z,
            0,
            50,
            2500,
            this.dillonThelemaBubbleScratch
          );
        }
        // Gentle deterministic clamp + light non-jittery vertical separation so boxes stay readable & still
        const endIdx = labels.length;
        const boxW = 248;
        const boxH = 72;
        const minX = 142;
        const maxX = Math.max(minX + 40, this.viewportW - 142);
        const minY = 96;
        const maxY = Math.max(minY + 40, this.viewportH - 168);
        for (let a = startIdx; a < endIdx; a++) {
          labels[a].screenX = Math.round(Math.max(minX, Math.min(maxX, labels[a].screenX)) / 2) * 2;
          labels[a].screenY = Math.round(Math.max(minY, Math.min(maxY, labels[a].screenY)) / 2) * 2;
        }
        for (let iter = 0; iter < 2; iter++) {
          for (let a = startIdx; a < endIdx; a++) {
            for (let b = a + 1; b < endIdx; b++) {
              const la = labels[a];
              const lb = labels[b];
              const dx = lb.screenX - la.screenX;
              const dy = lb.screenY - la.screenY;
              const overlapX = boxW - Math.abs(dx);
              const overlapY = boxH - Math.abs(dy);
              if (overlapX > 0 && overlapY > 0) {
                if (overlapY <= overlapX * 0.72) {
                  const pushY = overlapY * 0.54 + 1;
                  const dirY = dy >= 0 ? 1 : -1;
                  la.screenY -= dirY * pushY;
                  lb.screenY += dirY * pushY;
                } else {
                  const pushX = overlapX * 0.52 + 1;
                  const dirX = dx >= 0 ? 1 : -1;
                  la.screenX -= dirX * pushX;
                  lb.screenX += dirX * pushX;
                }
              }
            }
          }
          for (let k = startIdx; k < endIdx; k++) {
            labels[k].screenX = Math.max(minX, Math.min(maxX, labels[k].screenX));
            labels[k].screenY = Math.max(minY, Math.min(maxY, labels[k].screenY));
          }
        }
      }
      if (this.currentInterior.building.id === 'dillon_bookstore') {
        this.pushLabelIfOnScreen(0, 2.55, -5.2, 0, 50, 2500, this.interiorDillonCounterLabel);
      }
      if (this.currentInterior.shopStations && this.currentInterior.shopStations.length > 0) {
        const stations = this.currentInterior.shopStations;
        while (this.shopStationLabelsScratch.length < stations.length) {
          this.shopStationLabelsScratch.push({
            id: '',
            text: '',
            sub: '',
            screenX: 0,
            screenY: 0,
            accent: '#f2c16b',
            kind: 'shop_station',
            targetId: ''
          });
        }
        for (let si = 0; si < stations.length; si++) {
          const st = stations[si];
          const lbl = this.shopStationLabelsScratch[si];
          lbl.id = st.id;
          lbl.text = st.label;
          lbl.sub = st.sub;
          lbl.accent = st.accent;
          lbl.targetId = st.id;
          this.pushLabelIfOnScreen(st.x, st.y, st.z, 0, 50, 2500, lbl);
        }
      }
      if (this.currentInterior.cinemaDirector) {
        const cd = this.currentInterior.cinemaDirector;
        const lbl = this.interiorCinemaDirectorLabel;
        lbl.text = `🎬 ${cd.director.name}`;

        lbl.accent = cd.director.accentColor;
        lbl.targetId = cd.director.id;
        this.pushLabelIfOnScreen(cd.x, 2.35, cd.z, 0, 50, 2500, lbl);
      }
      if (
        this.interiorAltarLabel &&
        this.currentInterior.building.id !== 'thelema_lodge' &&
        this.currentInterior.altarMesh.visible &&
        this.currentInterior.building.interiorTheme !== 'parlour' &&
        this.currentInterior.building.interiorTheme !== 'dillon_shop' &&
        this.currentInterior.building.interiorTheme !== 'bookstore_shop' &&
        this.currentInterior.building.interiorTheme !== 'produce_shop' &&
        this.currentInterior.building.interiorTheme !== 'cinema'
      ) {
        const ap = this.currentInterior.altarMesh.position;
        this.pushLabelIfOnScreen(ap.x, 3.0, ap.z, 0, 50, 2500, this.interiorAltarLabel);
      }
      const ep = this.currentInterior.exitPortal.position;
      this.pushLabelIfOnScreen(ep.x, 1.4, ep.z, 0, 50, 2500, this.interiorExitLabel);
    } else {
      for (let i = 0; i < this.streetNpcs.length; i++) {
        const n = this.streetNpcs[i];
        if (!n.group.visible) continue;
        const dx = px - n.group.position.x;
        const dz = pz - n.group.position.z;
        const distanceSq = dx * dx + dz * dz;
        if (distanceSq > 1296) continue;
        this.streetNpcLabels[i].text = resolveStrangerWorldName(
          n.spec.id,
          n.spec.name,
          curPhase,
          this.store.hasSpokenToNpc(n.spec.id),
          n.spec.archetype
        );
        this.pushLabelIfOnScreen(
          n.group.position.x,
          4.1,
          n.group.position.z,
          distanceSq,
          36,
          1296,
          this.streetNpcLabels[i]
        );
      }
      for (let i = 0; i < this.wandererNpcs.length; i++) {
        const w = this.wandererNpcs[i];
        if (!w.group.visible) continue;
        const dx = px - w.group.position.x;
        const dz = pz - w.group.position.z;
        const distanceSq = dx * dx + dz * dz;
        if (distanceSq > 841) continue;
        this.wandererLabels[i].text = resolveStrangerWorldName(
          w.spec.id,
          w.spec.name,
          curPhase,
          this.store.hasSpokenToNpc(w.spec.id),
          w.spec.discipline
        );
        this.pushLabelIfOnScreen(
          w.group.position.x,
          3.7,
          w.group.position.z,
          distanceSq,
          29,
          841,
          this.wandererLabels[i]
        );
      }
      const treeDistSq = (px - TREE_OF_LIFE_POS.x) ** 2 + (pz - TREE_OF_LIFE_POS.z) ** 2;
      if (treeDistSq <= 3136 && (this.store.state.treeAwakenedSeen || this.store.getMajorCollectedCount() >= 22)) {
        this.pushLabelIfOnScreen(
          TREE_OF_LIFE_POS.x,
          12.0,
          TREE_OF_LIFE_POS.z,
          treeDistSq,
          56,
          3136,
          this.treeOfLifeLabel
        );
      }
      if (
        (px + 36) ** 2 + (pz - 132) ** 2 <= 8100 &&
        !this.store.state.endingSeen &&
        this.store.state.phase !== 'modern_toronto' &&
        this.store.state.collectedCardIds.length >= 78 &&
        this.store.getCollectedSet().size >= 78
      ) {
        const dx = px - -36;
        const dz = pz - 132;
        this.pushLabelIfOnScreen(
          -36,
          4.2,
          132,
          dx * dx + dz * dz,
          90,
          8100,
          this.lakeScatterLabel
        );
      }
      {
        const dx = px - IMMACULATE_LADY_BENCH_POS.x;
        const dz = pz - IMMACULATE_LADY_BENCH_POS.z;
        this.pushLabelIfOnScreen(
          IMMACULATE_LADY_BENCH_POS.x,
          4.3,
          IMMACULATE_LADY_BENCH_POS.z,
          dx * dx + dz * dz,
          38,
          1444,
          this.immaculateLadyLabel
        );
      }
      const portals = this.world.doorPortals;
      for (let i = 0; i < portals.length; i++) {
        const p = portals[i];
        if (!p.mesh.visible) continue;
        if (p.building.id === 'citadel') {
          const unlocked = this.store.isCitadelUnlocked();
          this.doorPortalLabels[i].sub = unlocked ? 'Click to Enter' : '🔒 Sealed until Atu I';
        }
        const dx = px - p.doorX;
        const dz = pz - p.doorZ;
        const signedShop=p.building.id==='hemp_emporium'||p.building.id==='guitar_kennel';
        this.pushLabelIfOnScreen(p.doorX, signedShop?8.6:4.6, p.doorZ, dx * dx + dz * dz, 40, 1600, this.doorPortalLabels[i]);
      }
      for (let i = 0; i < ALL_BOOKSTORES.length; i++) {
        const bs = ALL_BOOKSTORES[i];
        const dx = px - bs.x;
        const dz = pz - bs.z;
        this.pushLabelIfOnScreen(bs.x, 5.4, bs.z, dx * dx + dz * dz, 34, 1156, this.bookstoreLabels[i]);
      }
      for (let i = 0; i < PRODUCE_SHOPS.length; i++) {
        const ps = PRODUCE_SHOPS[i];
        const dx = px - ps.x;
        const dz = pz - ps.z;
        this.pushLabelIfOnScreen(ps.x, 4.8, ps.z, dx * dx + dz * dz, 34, 1156, this.produceLabels[i]);
      }
      // Dillon's Spadina Daydream Bookstore Storefront
      {
        const dx = px - -66.5;
        const dz = pz - 62;
        this.pushLabelIfOnScreen(-66.5, 5.2, 62, dx * dx + dz * dz, 36, 1296, this.dillonBookstoreLabel);
      }
      if(this.double?.group.visible){
        const p=this.double.group.position;
        this.pushLabelIfOnScreen(p.x,p.y+2.7,p.z,(px-p.x)**2+(pz-p.z)**2,30,900,this.doubleLabel);
      }
      // Twin dispensers share a single nearby prompt.
      let nearest=-1, distance=16*16;
      for(let i=0;i<this.world.newsBoxes.length;i++){
        const p=this.world.newsBoxes[i].position;
        const d=(p.x-px)**2+(p.z-pz)**2;
        if(d<distance){nearest=i;distance=d;}
      }
      if(nearest>=0){
        const p=this.world.newsBoxes[nearest].position;
        this.pressLabel.sub = this.store.newspaperAvailable() ? 'CLICK TO READ · FREE' : 'NEXT EDITION COMING SOON';
        this.pressLabel.id='night-edition-'+nearest;
        this.pressLabel.targetId=String(nearest);
        this.pushLabelIfOnScreen(p.x,1.8,p.z,distance,16,256,this.pressLabel);
      }
      // Nearby Ringing Payphones (6 corners)
      for (let i = 0; i < PAYPHONE_SPOTS.length; i++) {
        const sp = PAYPHONE_SPOTS[i];
        const dx = px - sp.x;
        const dz = pz - sp.z;
        const ringing = this.ringingSpot === sp.id && this.payphoneRingCooldown > 19.6;
        this.payphoneLabels[i].sub = this.store.state.patchFlags?.wireTarget === sp.id
          ? 'YOUR CALL · ANSWER HERE' : ringing ? 'RINGING PAYPHONE' : 'PAYPHONE';
        this.pushLabelIfOnScreen(sp.x, 3.1, sp.z, dx * dx + dz * dz, 24, 576, this.payphoneLabels[i]);
      }
      // Nearby Alleyway Chalk Marginalia (12 spots)
      for (let i = 0; i < ALLEY_MARGINALIA.length; i++) {
        const mg = this.world.marginaliaNodes[i].mesh.position;
        const dx = px - mg.x;
        const dz = pz - mg.z;
        this.pushLabelIfOnScreen(mg.x, 1.8, mg.z, dx * dx + dz * dz, 20, 400, this.marginaliaLabels[i]);
      }
      // Nearby Uncollected Self-Written Manuscripts by Dillon (15 scattered books)
      for (let i = 0; i < this.world.selfBookNodes.length; i++) {
        const sb = this.world.selfBookNodes[i];
        if (!sb.mesh.visible) continue;
        const dx = px - sb.mesh.position.x;
        const dz = pz - sb.mesh.position.z;
        this.pushLabelIfOnScreen(
          sb.mesh.position.x,
          1.95,
          sb.mesh.position.z,
          dx * dx + dz * dz,
          24,
          576,
          this.selfBookLabels[i]
        );
      }
      // Active Secret Quest World Entities (Mystical Drake, Skating Ice Prince, Lost Black Pig)
      for (let i = 0; i < this.world.secretEntityNodes.length; i++) {
        const node = this.world.secretEntityNodes[i];
        if (!node.mesh.visible) continue;
        if (node.mesh.userData.perchedOnRim) {
          // Easter Egg: Hovering over Sixxer the Drake perched atop The Citadel rim reveals his nameplate!
          if (
            node.spec.id === 'secret_drake' &&
            this.hoveringPerchedDrake &&
            this.isPointerOverPerchedDrake(this.lastPointerClientX, this.lastPointerClientY)
          ) {
            this.perchedDrakeHoverLabel.text =
              curPhase === 'modern_toronto'
                ? `🐉 ${getDisplayNameForPhase(node.spec.id, '6ixxer the Drake', curPhase)}`
                : '🐉 6ixxer the Drake';
            this.pushLabelIfOnScreen(
              node.mesh.position.x,
              node.mesh.position.y + 3.2,
              node.mesh.position.z,
              0,
              400,
              160000,
              this.perchedDrakeHoverLabel
            );
          }
          continue;
        }
        const se = node.spec;
        const dx = px - se.pos.x;
        const dz = pz - se.pos.z;
        const yOff = se.visualKind === 'drake' ? 3.8 : se.visualKind === 'ice_prince' ? 3.4 : 2.1;
        const seLbl = this.secretEntityLabels[i];
        seLbl.text = `✦ ${getDisplayNameForPhase(se.id, se.name, this.store.state.phase)}`;
        seLbl.sub = this.store.state.phase === 'modern_toronto' ? 'Toronno Local' : se.subtitle;
        this.pushLabelIfOnScreen(se.pos.x, yOff, se.pos.z, dx * dx + dz * dz, 48, 2304, seLbl);
      }
      // Named Street Mice (visible nameplates ONLY while "The Modest Mouse" secret quest is active!)
      const modestMouseActive =
        (this.store.state.startedSecretQuestIds ?? []).includes(MODEST_MOUSE_QUEST_ID) &&
        !(this.store.state.completedSecretQuestIds ?? []).includes(MODEST_MOUSE_QUEST_ID);
      if (modestMouseActive) {
        for (let qi = 0; qi < QUEST_NAMED_MICE.length; qi++) {
          const qm = QUEST_NAMED_MICE[qi];
          const mouseCritter = this.critters.find((c) => c.kind === 'rat' && c.index === qm.ratIdx);
          if (!mouseCritter) continue;
          const mx = mouseCritter.group.position.x;
          const mz = mouseCritter.group.position.z;
          const dx = px - mx;
          const dz = pz - mz;
          const distSq = dx * dx + dz * dz;
          if (distSq <= 2704) {
            mouseCritter.group.visible = true;
            this.pushLabelIfOnScreen(mx, 1.35, mz, distSq, 52, 2704, this.questMouseLabels[qi]);
          }
        }
      }
      if (this.activeThelemaSpot && this.world.thelemaGroup.visible) {
        const doorPos = this.getThelemaDoorWorldPos();
        const dx = px - doorPos.x;
        const dz = pz - doorPos.z;
        this.thelemaLabel.text = this.activeThelemaSpot.name;
        this.thelemaLabel.sub = 'TORONNO THELEMA MEETUP (CLICK TO ENTER)';
        this.pushLabelIfOnScreen(doorPos.x, 4.4, doorPos.z, dx * dx + dz * dz, 46, 2116, this.thelemaLabel);
      }
    }

    this.callbacks.onOverlayTick?.(labels, px, pz);
  }

  private getNearestCatCompassHint(): string {
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    let bestDist = Infinity;
    let bestCat: AmbientCritter | null = null;
    for (let i = 0; i < this.critters.length; i++) {
      const c = this.critters[i];
      if (c.kind !== 'cat') continue;
      const d = Math.hypot(c.group.position.x - px, c.group.position.z - pz);
      if (d < bestDist) {
        bestDist = d;
        bestCat = c;
      }
    }
    if (!bestCat) return 'somewhere down a quiet lane in Toronno.';
    const dx = bestCat.group.position.x - px;
    const dz = bestCat.group.position.z - pz;
    const rad = Math.atan2(dx, -dz);
    const deg = (Math.round((rad * 180) / Math.PI) + 360) % 360;
    const dirs = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
    const dir = dirs[Math.round(deg / 45) % 8];
    const distM = Math.max(2, Math.round(bestDist));
    const district = getDistrictAt(bestCat.group.position.x, bestCat.group.position.z);
    return `about ${distM}m ${dir}, curled near ${district.name}.`;
  }

  public getThelemaSim(): ThelemaGatheringSim {
    return this.thelemaSim;
  }

  private maybeRespawnOutOfSightPoultry(px: number, pz: number): void {
    const collected = new Set(this.store.state.collectedWorldSpawnKeys);
    let activeChickens = 0;
    for (let i = 0; i < this.streetCollectibles.length; i++) {
      const c = this.streetCollectibles[i];
      if (c.item.category === 'chicken' && !collected.has(c.spawnKey)) {
        activeChickens++;
      }
    }
    // Keep street poultry modest (never too much!)
    if (activeChickens >= 10) return;

    const chickenItems = COLLECTIBLES.filter((i) => i.category === 'chicken');
    if (chickenItems.length === 0 || STREETS.length === 0) return;
    const item = chickenItems[this.poultrySpawnSeq % chickenItems.length];

    // Pick a clean street coordinate strictly out of sight (68m..170m from Dillon)
    for (let attempt = 0; attempt < 18; attempt++) {
      const st = STREETS[Math.floor(Math.random() * STREETS.length)];
      const t = 0.1 + Math.random() * 0.8;
      const along = st.start + (st.end - st.start) * t;
      const lateral = (Math.random() - 0.5) * Math.max(2, st.width - 2.4);
      const sx = st.axis === 'ew' ? along : st.coord + lateral;
      const sz = st.axis === 'ew' ? st.coord + lateral : along;
      if (sx < WORLD_BOUNDS.minX + 12 || sx > WORLD_BOUNDS.maxX - 12) continue;
      if (sz < WORLD_BOUNDS.minZ + 12 || sz > WORLD_BOUNDS.lakeStartZ - 8) continue;
      const d = Math.hypot(sx - px, sz - pz);
      if (d < 68 || d > 175) continue;
      const blocked = this.world.colliders.some(
        (c) => sx > c.minX - 1.2 && sx < c.maxX + 1.2 && sz > c.minZ - 1.2 && sz < c.maxZ + 1.2
      );
      if (blocked) continue;

      const spawnKey = `${item.id}@dyn_${++this.poultrySpawnSeq}`;
      const mesh = createCollectibleMesh(item, spawnKey, sx, sz, this.world.glowTexture);
      this.exteriorGroup.add(mesh.mesh);
      this.streetCollectibles.push(mesh);
      return;
    }
  }

  private trackedSecretPosition() {
    const s = this.store.state;
    if (s.trackedQuestKind !== 'secret' || !s.activeSecretQuestId || s.phase === 'modern_toronto') return null;
    const quest = getSecretQuestById(s.activeSecretQuestId);
    if (!quest || s.completedSecretQuestIds?.includes(quest.id)) return null;
    const mouse = quest.id === MODEST_MOUSE_QUEST_ID ? this.getQuestMouseWorldPos() : null;
    const entity = quest.worldEntity;
    return mouse ?? (entity && !s.metSecretEntityIds?.includes(entity.id) ? entity.pos : quest.giverPos);
  }

  // Resolve once on quest changes. Both the arrow and beacon consume the same
  // world point, including adjusted building entrances and temporary detours.
  private guidanceTarget: {x:number; z:number; accentHex?:number; buildingId?:string} | null = null;
  private resolveGuidance(): typeof this.guidanceTarget {
    if (this.trackingGathering && this.activeThelemaSpot)
      return {...this.getThelemaDoorWorldPos(), accentHex:0xffac55, buildingId:'thelema_lodge'};
    if (this.wayfinderTarget) return this.wayfinderTarget;
    const s = this.store.state;
    if (s.phase === 'modern_toronto') return null;
    const secret = this.trackedSecretPosition();
    if (secret) return secret;
    if (s.trackedQuestKind !== 'none' && s.activeQuestCardId) {
      const quest = this.store.cardMap.get(s.activeQuestCardId)?.quest;
      if (quest) {
        const b = quest.locationType === 'building' && getBuildingById(quest.locationId);
        if (b) return {...(this.getLiveBuildingDoorPosition(b.id) ?? getBuildingDoorPosition(b)),buildingId:b.id};
        return {x:quest.x,z:quest.z};
      }
    }
    return this.store.getCollectedSet().size >= 78 && !s.endingSeen ? {x:-36,z:132} : null;
  }

  public getGuidancePosition() { return this.guidanceTarget; }

  private syncQuestBeacon(): void {
    const next = this.resolveGuidance();
    if (next?.x !== this.guidanceTarget?.x || next?.z !== this.guidanceTarget?.z) this.wayfinderPulse = 1;
    this.guidanceTarget = next;
    if (!next) this.world.setActiveQuestBeacon(0,0,false);
    else if (next.buildingId) this.world.setActiveQuestBeacon(next.x,next.z,true,next.buildingId);
    else this.world.setActiveQuestBeacon(next.x,next.z,true);
  }

  public clearWaypoint(): void {
    this.wayfinderTarget = null;
    this.syncQuestBeacon();
  }

  private trackingGathering = false;
  public setThelemaTracking(enabled:boolean):void {
    const next=enabled && Boolean(this.activeThelemaSpot);
    if(this.trackingGathering===next)return;
    this.trackingGathering=next;
    this.wayfinderPulse=1;
    this.syncQuestBeacon();
  }

  public getThelemaDoorWorldPos(): { x: number; z: number } {
    return gatheringDoor(this.activeThelemaSpot ?? THELEMA_MEETUP_BUILDINGS[0]);
  }

  public getActiveThelemaSpot(): ThelemaMeetupBuildingSpot | null {
    return this.activeThelemaSpot;
  }

  public triggerThelemaGatheringNow(): ThelemaMeetupBuildingSpot {
    const spot = THELEMA_MEETUP_BUILDINGS[Math.floor(Math.random() * THELEMA_MEETUP_BUILDINGS.length)];
    this.setThelemaTracking(false);
    this.activeThelemaSpot = spot;
    this.world.setThelemaGathering(spot.x, spot.z, true, spot.doorSide);
    return spot;
  }

  public boardStreetcar(tramIndex: number, routeLabel: string): void {
    if (this.currentInterior || this.store.state.phase === 'title') return;
    if (!Number.isInteger(tramIndex) || !this.world.streetcarMeshes[tramIndex]) return;
    this.moveTarget = null;
    this.pendingAction = null;
    this.clickMarker.visible = false;
    this.ridingTramIndex = tramIndex;
    this.ridingTramLabel = routeLabel;
    this.tramOverheardTimer = 2.8;
    this.sound.playTramPass(0.65);
    this.callbacks.onStreetcarRideChange?.(routeLabel);
  }

  public boardNearestStreetcar(): string | null {
    if (this.currentInterior || this.store.state.phase === 'title') return null;
    const trams = this.world.getLiveTramColliders().slice(0, this.world.streetcarMeshes.length);
    let bestIdx = 0;
    let bestDist = Infinity;
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    trams.forEach((t, i) => {
      const d = Math.hypot(t.centerX - px, t.centerZ - pz);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    const pick = trams[bestIdx];
    if (!pick) return null;
    this.boardStreetcar(bestIdx, pick.name);
    return pick.name;
  }

  public dismountStreetcar(): void {
    if (this.ridingTramIndex === null) return;
    const trams = this.world.getLiveTramColliders();
    const tram = trams[this.ridingTramIndex];
    this.ridingTramIndex = null;
    this.ridingTramLabel = null;
    if (tram) {
      // Drop Dillon cleanly onto the clear sidewalk 3.4m perpendicular to the rail!
      const rawX = tram.axis === 'ns' ? tram.centerX + 3.4 : tram.centerX;
      const rawZ = tram.axis === 'ew' ? tram.centerZ + 3.4 : tram.centerZ;
      const safe = this.resolveCollisions(rawX, rawZ, this.world.colliders);
      this.player.group.position.set(safe.x, walkSurfaceY(safe.x,safe.z), safe.z);
      this.store.setPlayerPosition(safe.x, safe.z);
    }
    this.callbacks.onStreetcarRideChange?.(null);
  }

  public isRidingStreetcar(): boolean {
    return this.ridingTramIndex !== null;
  }

  public setWeatherMode(mode: ToronnoWeatherMode): void {
    this.weatherMode = mode;
    this.world.setWeatherMode(mode);
    if (!this.spaceZoomActive && this.store.state.phase !== 'modern_toronto') {
      const baseNightFog =
        this.detailQuality === 'low' ? 0.0098 : this.detailQuality === 'medium' ? 0.0076 : 0.0066;
      const weatherAdd =
        mode === 'mist' ? 0.0024 : mode === 'drizzle' ? 0.0014 : mode === 'snow' ? 0.0011 : 0;
      this.fog.density = baseNightFog + weatherAdd;
    }
    this.callbacks.onWeatherChanged?.(mode);
  }

  public getWeatherMode(): ToronnoWeatherMode {
    return this.weatherMode;
  }

  public pointWayTo(x: number, z: number, label: string, accentHex = 0xf4cc70, source?: 'feud'|'visit', buildingId?:BuildingId): void {
    this.wayfinderTarget = { x, z, label, accentHex, source, buildingId };
    this.wayfinderPulse = 1.0;
    this.syncQuestBeacon();
  }

  public getWayfinderTarget(): typeof this.wayfinderTarget {
    return this.wayfinderTarget;
  }

  public getQuestMouseWorldPos(ratIdx = MODEST_MOUSE_RAT_IDX): { x: number; z: number; name: string } | null {
    const qm = getQuestNamedMouseByRatIdx(ratIdx);
    const critter = this.critters.find((c) => c.kind === 'rat' && c.index === ratIdx);
    if (!critter) return null;
    return {
      x: critter.group.position.x,
      z: critter.group.position.z,
      name: qm?.name ?? 'The "Modest" Mouse'
    };
  }

  private faceObjectTowardPlayer(obj: THREE.Object3D): void {
    const px = this.player.group.position.x;
    const pz = this.player.group.position.z;
    const dx = px - obj.position.x;
    const dz = pz - obj.position.z;
    if (dx * dx + dz * dz < 0.001) return;
    this.npcTurnTargets.set(obj, Math.atan2(dx, dz));
  }

  private faceNpcById(npcId: string): void {
    const street = this.streetNpcs.find((n) => n.spec.id === npcId);
    if (street) {
      this.faceObjectTowardPlayer(street.group);
      return;
    }
    const indoor = this.currentInterior?.npcs.find((n) => n.spec.id === npcId);
    if (indoor) {
      this.faceObjectTowardPlayer(indoor.group);
    }
  }

  private faceWandererById(wandererId: string): void {
    // The Lakeside Non-Fisherman stays facing South toward Lake Aleister so his fishing line remains in the water!
    if (wandererId === 'wanderer_non_fisherman') return;
    const found = this.wandererNpcs.find((w) => w.spec.id === wandererId);
    if (found) this.faceObjectTowardPlayer(found.group);
  }

  private faceSecretEntityById(entityId: SecretWorldEntityId): void {
    const found = this.world.secretEntityNodes.find((s) => s.spec.id === entityId);
    if (found) this.faceObjectTowardPlayer(found.mesh);
  }

  public interactWithLabel(kind: FloatingWorldLabel['kind'], targetId: string): void {
    this.interactByLabel(kind, targetId);
  }

  public interactByLabel(kind: FloatingWorldLabel['kind'], targetId: string): void {
    if (this.cinematicTourMode !== null || this.astralTeleportActive) return;
    this.sound.unlock();
    this.camYawTarget = 0;
    if (kind === 'lake_scatter_ritual') {
      this.walkToAndDo(-36, 132, 6.0, () => {
        this.callbacks.onInteractLakeScatter?.();
      });
      return;
    }
    if (kind === 'exit') {
      if (this.currentInterior) {
        this.exitBuildingScene(true, () => this.callbacks.onExitBuilding());
      }
      return;
    }
    if (kind === 'immaculate_lady') {
      this.approachObject(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z, 2.6, 4.4, () =>
        this.callbacks.onInteractImmaculateLady?.()
      );
      return;
    }
    if (kind === 'wanderer') {
      const found = this.wandererNpcs.find((w) => w.spec.id === targetId);
      if (found) {
        this.faceWandererById(targetId);
        this.walkToAndDo(found.group.position.x, found.group.position.z, 3.8, () => {
          this.faceWandererById(targetId);
          this.callbacks.onInteractWanderer?.(targetId);
        });
      }
      return;
    }
    if (kind === 'altar') {
      this.callbacks.onInteractAltar(targetId as BuildingId);
      return;
    }
    if (kind === 'tree_of_life') {
      if (this.store.getMajorCollectedCount() >= 22 || this.store.state.treeAwakenedSeen) {
        this.startTreeAerialOrbit();
      }
      return;
    }
    if (kind === 'bookstore' || kind === 'produce') {
      this.approachShop(targetId as BuildingId);
      return;
    }
    if (kind === 'cinema_director') {
      const cd = this.currentInterior?.cinemaDirector;
      if (cd) {
        this.approachObject(cd.x, cd.z, 1.9, 3.8, () => {
          this.faceObjectTowardPlayer(cd.group);
          this.callbacks.onInteractCinemaDirector?.(
            cd.director.id,
            this.currentInterior!.building.id,
            cd.reel.id
          );
        });
      }
      return;
    }
    if (kind === 'shop_station') {
      const st = this.currentInterior?.shopStations?.find((s) => s.id === targetId);
      if (st) {
        this.approachObject(st.x, st.z, 1.8, 3.6, () => {
          if (st.shopKind === 'kennel' || st.shopKind === 'cave') this.callbacks.onVisit?.(st.shopKind==='kennel'?'phelan':st.tab);
          else if (st.shopKind === 'hemp') this.callbacks.onHemp?.(st.tab === 'browse');
          else if (st.shopKind === 'bookstore') {
            this.callbacks.onInteractBookstore?.(
              st.shopId,
              st.tab as 'books' | 'shopkeeper' | 'lore' | 'errands'
            );
          } else {
            this.callbacks.onInteractProduce?.(
              st.shopId,
              st.tab as 'browse' | 'basket' | 'trade',
              Boolean(st.forceTomato)
            );
          }
        });
      }
      return;
    }
    if (kind === 'thelema') {
      if (this.currentInterior?.building.id === 'thelema_lodge') {
        if (targetId === 'thelema_dillon') return;
        const wizEntry = this.currentInterior.thelemaWizards?.find((w) => w.name === targetId);
        if (wizEntry) this.faceObjectTowardPlayer(wizEntry.group);
        this.thelemaSim.nudgeWizard(targetId || 'Darron', performance.now() * 0.001);
        this.sound.playNpcGibberish(`thelema_${targetId || 'Darron'}`, 1.15);
        this.overlayAccum = 99;
      } else if (this.activeThelemaSpot) {
        const doorPos = this.getThelemaDoorWorldPos();
        this.walkToAndDo(doorPos.x, doorPos.z, 4.4, () => {
          this.enterBuildingScene('thelema_lodge', true, () => this.callbacks.onEnterBuilding('thelema_lodge'));
        });
      } else {
        this.enterBuildingScene('thelema_lodge', true, () => this.callbacks.onEnterBuilding('thelema_lodge'));
      }
      return;
    }
    if (kind === 'dillon_bookstore') {
      if (this.currentInterior?.building.id === 'dillon_bookstore') {
        this.callbacks.onInteractDillonBookstore?.();
      } else {
        const marker = this.world.entrances.get('dillon_bookstore')!;
        this.walkToAndDo(marker.x, marker.z, 4.4, () => {
          if (this.store.state.dillonStoreRented || this.store.state.phase === 'modern_toronto') {
            this.enterBuildingScene('dillon_bookstore', true, () => this.callbacks.onEnterBuilding('dillon_bookstore'));
          } else {
            this.callbacks.onInteractDillonBookstore?.();
          }
        });
      }
      return;
    }
    if (kind === 'nollid') { this.meetNollid(); return; }
    if (kind === 'newsbox') {
      const p=this.world.newsBoxes[Number(targetId)]?.position;
      if(p) this.approachObject(p.x,p.z,1.3,3.8,()=>this.callbacks.onReadPaper?.());
      return;
    }
    if (kind === 'payphone') {
      const sp = PAYPHONE_SPOTS.find((p) => p.id === targetId);
      if (sp) this.approachObject(sp.x, sp.z, 1.6, 3.8, () => this.callbacks.onInteractPayphone?.(sp.id));
      return;
    }
    if (kind === 'marginalia') {
      const mg = this.world.marginaliaNodes.find((m) => m.item.id === targetId)?.mesh.position;
      if (mg) this.approachObject(mg.x, mg.z, 1.4, 3.6, () => this.callbacks.onInteractMarginalia?.(targetId));
      return;
    }
    if (kind === 'dillon_self_book') {
      const sb = this.world.selfBookNodes.find((n) => n.spec.id === targetId);
      if (sb && sb.mesh.visible) {
        this.approachObject(sb.mesh.position.x, sb.mesh.position.z, 1.3, 3.8, () =>
          this.callbacks.onInteractSelfBook?.(targetId)
        );
      }
      return;
    }
    if (kind === 'quest_mouse') {
      const ratIdx = Number(targetId);
      const critter = this.critters.find((c) => c.kind === 'rat' && c.index === ratIdx);
      if (critter) {
        this.sound.playMouseSqueak(0.95);
        this.approachObject(critter.group.position.x, critter.group.position.z, 1.4, 3.8, () => {
          this.callbacks.onInteractQuestMouse?.(ratIdx);
        });
      }
      return;
    }
    if (kind === 'secret_entity') {
      const se = SECRET_WORLD_ENTITIES.find((s) => s.id === targetId);
      if (se) {
        this.faceSecretEntityById(se.id);
        this.approachObject(se.pos.x, se.pos.z, 2.2, 4.4, () => {
          this.faceSecretEntityById(se.id);
          this.callbacks.onInteractSecretEntity?.(se.id);
        });
      }
      return;
    }
    if (kind === 'npc') {
      const list = this.currentInterior ? this.currentInterior.npcs : this.streetNpcs;
      const found = list.find((n) => n.spec.id === targetId);
      if (found) {
        this.faceObjectTowardPlayer(found.group);
        this.walkToAndDo(found.group.position.x, found.group.position.z, 3.8, () => {
          this.faceObjectTowardPlayer(found.group);
          this.callbacks.onInteractNpc(targetId);
        });
      }
      return;
    }
    if (kind === 'building') {
      const b = getBuildingById(targetId);
      if (b) {
        const door = this.getLiveBuildingDoorPosition(b.id) ?? getBuildingDoorPosition(b);
        this.walkToAndDo(door.x, door.z, 4.2, () => {
          this.enterBuildingScene(b.id, true, () => this.callbacks.onEnterBuilding(b.id));
        });
      }
      return;
    }
  }

  public getBuildingAtDoor(buildingId: BuildingId) {
    return BUILDINGS.find((b) => b.id === buildingId);
  }

  private updateBuildingOccluders(px: number, pz: number): void {
    const camPos = this.camera.position;
    this.lastOccPlayerX = px;
    this.lastOccPlayerZ = pz;
    this.lastOccCamX = camPos.x;
    this.lastOccCamZ = camPos.z;

    this.occChestVec.set(px, 2.0, pz);
    if (this.occChestVec.distanceToSquared(camPos) < 0.25) return;

    // Fast zero-alloc proximity pre-filter: ONLY test nearby non-instanced hero/landmark buildings!
    const nearOccluders = this.nearOccludersBuf;
    nearOccluders.length = 0;
    const occluders = this.world.occluderMeshes;
    for (let i = 0; i < occluders.length; i++) {
      const obj = occluders[i];
      if (!obj.visible || (obj as THREE.InstancedMesh).isInstancedMesh) continue;
      const dx = obj.position.x - px;
      const dz = obj.position.z - pz;
      if (dx * dx + dz * dz < 1444) {
        nearOccluders.push(obj);
      }
    }

    // Test the same two sightlines against every nearby building.
    // Automatically refreshes cached AABB whenever an async GLB attaches to a building group!
    const hitMats = this.occHitMats;
    hitMats.clear();

    if (
      nearOccluders.length > 0 &&
      !this.spaceZoomActive &&
      !this.idleOrbitActive &&
      (this.cinematicTourMode === null || this.waitingForWhiteout) &&
      this.camZoom < 62
    ) {
      const meshBoxScratch = this.occMeshBoxScratch;
      const meshes = this.occVisibleMeshes;
      for (let r = 0; r < this.occluderRays.length; r++) {
        const ray = this.occluderRays[r];
        ray.origin.copy(camPos);
        ray.direction.set(px, r === 0 ? 1.9 : 0.9, pz).sub(camPos);
        const length = ray.direction.length();
        this.occluderLimitsSq[r] = length < 2.5 ? 0 : Math.max(0.25, (length - 2.1) ** 2);
        if (length >= 2.5) ray.direction.multiplyScalar(1 / length);
      }

      for (let i = 0; i < nearOccluders.length; i++) {
        const obj = nearOccluders[i];
        if (!obj.visible) continue;
        if (obj.userData.refreshBounds) {
          this.occluderBoxCache.delete(obj);
          obj.userData.refreshBounds=false;
        }
        let cached = this.occluderBoxCache.get(obj);
        // A single pass prunes hidden subtrees. Reuse its results for bounds and fade.
        meshes.length = 0;
        obj.traverseVisible(this.collectOccluderMesh);
        const visibleMeshCount = meshes.length;
        if (!cached || cached.box.isEmpty() || cached.childCount !== visibleMeshCount) {
          obj.updateMatrixWorld(true);
          const freshBox = cached ? cached.box.makeEmpty() : new THREE.Box3();
          for (let j = 0; j < visibleMeshCount; j++) {
            meshBoxScratch.setFromObject(meshes[j]);
            if (!meshBoxScratch.isEmpty() && meshBoxScratch.max.y > 1.8) {
              freshBox.union(meshBoxScratch);
            }
          }
          if (!freshBox.isEmpty()) {
            // Slight inward shrink on XZ so walking beside/in front of a building NEVER falsely fades it!
            freshBox.min.x += 0.25;
            freshBox.max.x -= 0.25;
            freshBox.min.z += 0.25;
            freshBox.max.z -= 0.25;
            if (cached) {
              cached.childCount = visibleMeshCount;
            } else {
              cached = { box: freshBox, childCount: visibleMeshCount };
              this.occluderBoxCache.set(obj, cached);
            }
          }
        }
        if (!cached || cached.box.isEmpty()) continue;

        let blocked = false;
        for (let r = 0; r < this.occluderRays.length; r++) {
          const rayMaxSq = this.occluderLimitsSq[r];
          if (!rayMaxSq) continue;
          const hitPt = this.occluderRays[r].intersectBox(cached.box, this.occluderHitPoint);
          if (hitPt && camPos.distanceToSquared(hitPt) < rayMaxSq) {
            blocked = true;
            break;
          }
        }
        if (!blocked) continue;

        for (let k = 0; k < visibleMeshCount; k++) {
          const mesh = meshes[k];
          if (!mesh.material || mesh.userData.entryCircle) continue;
          if (!mesh.userData.__fadeCloned) {
            if (Array.isArray(mesh.material)) {
              mesh.material = mesh.material.map((m) => m.clone());
            } else {
              mesh.material = mesh.material.clone();
            }
            mesh.userData.__fadeCloned = true;
          }
          const mats = mesh.material;
          const count = Array.isArray(mats) ? mats.length : 1;
          for (let j = 0; j < count; j++) {
            const m = Array.isArray(mats) ? mats[j] : mats;
            hitMats.add(m);
            let rec = this.fadedMaterials.get(m);
            if (!rec) {
              rec = {
                mat: m,
                origOpacity: m.opacity,
                origTransparent: m.transparent,
                origDepthWrite: m.depthWrite,
                origAlphaTest: m.alphaTest,
                targetOpacity: m.opacity * 0.19
              };
              this.fadedMaterials.set(m, rec);
            }
            rec.targetOpacity = rec.origOpacity * 0.19;
          }
        }
      }
      meshes.length = 0;
    }

    this.fadedMaterials.forEach((rec, m) => {
      if (!hitMats.has(m)) {
        rec.targetOpacity = rec.origOpacity;
      }
    });
  }

  private stepOccluderFades(dt: number): void {
    if (this.fadedMaterials.size === 0) return;
    const ease = 1 - Math.exp(-dt * 12);
    this.fadedMaterials.forEach((rec, m) => {
      if (rec.targetOpacity < rec.origOpacity) {
        if (!m.transparent || m.depthWrite) {
          m.transparent = true;

          m.depthWrite = false;
          m.needsUpdate = true;
        }
      }
      m.opacity = THREE.MathUtils.lerp(m.opacity, rec.targetOpacity, ease);
      if (rec.origAlphaTest > 0) m.alphaTest = rec.origAlphaTest * m.opacity / Math.max(rec.origOpacity, 1e-6);
      if (Math.abs(m.opacity - rec.origOpacity) < 0.02 && rec.targetOpacity >= rec.origOpacity) {
        m.opacity = rec.origOpacity;
        if (
          m.transparent !== rec.origTransparent ||
          m.depthWrite !== rec.origDepthWrite ||
          m.alphaTest !== rec.origAlphaTest
        ) {
          m.transparent = rec.origTransparent;
          m.depthWrite = rec.origDepthWrite;
          m.alphaTest = rec.origAlphaTest;
          m.needsUpdate = true;
        }
        this.fadedMaterials.delete(m);
      }
    });
  }

  private triggerLocationGothicAmbience(px: number, pz: number): void {
    // 1. Interior nocturnal atmosphere (ultra-subtle echoes matched to building character)
    if (this.currentInterior) {
      const bid = this.currentInterior.building.id;
      if (bid === 'star_cistern' || bid === 'union_crypt') {
        this.sound.playAmbientZoneCue?.('cistern');
      } else if (bid === 'st_james_nave' || bid === 'miracle_chapel') {
        this.sound.playAmbientZoneCue?.('cathedral');
      } else if (bid === 'allan_glasshouse') {
        this.sound.playGothicCue?.(Math.random() < 0.5 ? 'water_drip' : 'iron_chime', { volumeScale: 0.72 });
      } else if (bid === 'distillery_crucible' || bid === 'wax_foundry') {
        this.sound.playGothicCue?.('candle_whoosh', { volumeScale: 0.68, minCooldownMs: 18000 });
      } else {
        this.sound.playGothicCue?.(Math.random() < 0.5 ? 'wind_sigh' : 'clock_tick', {
          volumeScale: 0.68,
          minCooldownMs: 18000
        });
      }
      return;
    }

    // 2. Exterior landmark & district nocturnal zones
    const distToStJamesSq = (px - 62) * (px - 62) + (pz - 40) * (pz - 40);
    const distToStarCisternSq = (px - 62) * (px - 62) + (pz - 68) * (pz - 68);
    const distToCasaLomaSq = (px + 66) * (px + 66) + (pz + 102) * (pz + 102);
    const distToQueensParkSq =
      (px - TREE_OF_LIFE_POS.x) * (px - TREE_OF_LIFE_POS.x) +
      (pz - TREE_OF_LIFE_POS.z) * (pz - TREE_OF_LIFE_POS.z);

    let zone: AmbientNocturnalZone = 'street';
    const district = getDistrictAt(px, pz);

    if (
      pz >= 74 ||
      district.id === 'harbourfront' ||
      district.id === 'eastern_ferry_esplanade' ||
      district.id === 'humber_mist_pier' ||
      district.id === 'fort_york_ramparts' ||
      district.id === 'corktown'
    ) {
      zone = 'harbour';
    } else if (distToStarCisternSq <= 38 * 38 || district.id === 'lower_don') {
      zone = 'cistern';
    } else if (distToStJamesSq <= 44 * 44 || district.id === 'st_lawrence') {
      zone = 'cathedral';
    } else if (
      distToCasaLomaSq <= 48 * 48 ||
      district.id === 'casa_loma_ridge' ||
      district.id === 'st_clair_escarpment' ||
      district.id === 'eglinton_astral_observatory' ||
      district.id === 'scarborough_bluffs_overlook'
    ) {
      zone = 'high_ridge';
    } else if (
      distToQueensParkSq <= 44 * 44 ||
      district.id === 'queens_park' ||
      district.id === 'uoft' ||
      district.id === 'trinity_bellwoods' ||
      district.id === 'high_park_canopy' ||
      district.id === 'high_park_outer_labyrinth' ||
      district.id === 'rosedale_ravine_shadows' ||
      district.id === 'forest_hill_ravensgate' ||
      district.id === 'cabbagetown'
    ) {
      zone = 'park_ravine';
    }

    this.sound.playAmbientZoneCue?.(zone);
  }

  public dispose(): void {
    this.replay?.dispose();
    this.closingTour?.dispose();
    this.granola.dispose();
    this.drones.dispose();
    cancelAnimationFrame(this.animId);
    window.clearTimeout(this.fadeTimer);
    if (this.currentInterior) {
      this.scene.remove(this.currentInterior.group);
      this.currentInterior.dispose();
      this.currentInterior = null;
    }
    this.ghost?.dispose();
    this.ash?.geometry.dispose();
    this.ash?.material.dispose();
    this.actorShadows.dispose();
    this.pedestrians.dispose();
    this.world.liquidMaterial.dispose();
    unregisterModelMixersInSubtree(this.scene);
    this.sound.stopThelemaChorus(0.1);
    this.sound.stopNpcGibberish();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('blur', this.onPointerUp);
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    dom.removeEventListener('pointermove', this.onPointerMove);
    dom.removeEventListener('contextmenu', this.onContextMenu);
    if (this.astralTeleportGroup) {
      this.scene.remove(this.astralTeleportGroup);
      this.astralTeleportOuterRing?.geometry.dispose();
      this.astralTeleportOuterMat?.dispose();
      this.astralTeleportInnerRing?.geometry.dispose();
      this.astralTeleportInnerMat?.dispose();
      this.astralTeleportBeam?.geometry.dispose();
      this.astralTeleportBeamMat?.dispose();
      this.astralTeleportSparkGeo?.dispose();
      this.astralTeleportSparksMat?.dispose();
      this.astralTeleportGroup = null;
    }
    this.fadeCurtain.remove();
    this.orbitalLake.dispose();
    this.effects.update(this.scene, 0, 0, false);
    this.lens?.dispose();
    this.renderer.dispose();
    dom.remove();
  }
}

function createGhost(glow:THREE.Texture){
  const group=new THREE.Group();
  const actor=makeActor({id:'dillon',gender:'male',coat:0x19112b,accent:0x857aa0});
  const veil=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x221b36,color:0xada5da,transparent:true,opacity:.65,depthWrite:false});
  actor.mesh.material=veil;
  const haze=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0x987cdf,transparent:true,opacity:.33,depthWrite:false}));
  haze.scale.set(2.6,3.8,1);
  haze.position.y=1.35;
  group.add(actor.mesh,haze);
  return {group,update(dt:number,_moving:boolean,time:number){
    actor.pose(time,dt,false);
    actor.mesh.position.y=.23+.13*Math.sin(time*2.7);
    actor.mesh.position.x=.066*Math.sin(time*4);
    actor.mesh.rotation.z=.045*Math.cos(time*3);
    veil.opacity=.65+.11*Math.sin(time*4.6);
  },dispose(){actor.dispose();veil.dispose();haze.material.dispose();}};
}
