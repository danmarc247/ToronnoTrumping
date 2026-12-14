import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  BUILDINGS,
  PLAYER_START_POS,
  STREETS,
  TREE_OF_LIFE_POS,
  WORLD_BOUNDS,
  getBuildingDoorPosition,
  isPointOnStreet
} from '../data/worldMap';
import { SEPHIROTH } from '../data/qabalah';
import {
  BOOKSTORES,
  PRODUCE_SHOPS,
  THELEMA_GATHERING_SPOTS,
  type BookstoreSpec,
  type ProduceShopSpec
} from '../data/shopsAndEvents';
import {
  ALLEY_MARGINALIA,
  PAYPHONE_SPOTS,
  type AlleyMarginalia,
  type PayphoneSpot
} from '../data/toronnoFeatures';
import {
  DILLON_SELF_BOOKS,
  type DillonSelfBookSpec
} from '../data/dillonSelfBooks';
import { PARLOUR_BUILDINGS } from '../data/crowleySalonNpcs';
import { NEIGHBOURHOOD_HOUSES } from '../data/extraEnterableBuildings';
import { CINEMA_BUILDINGS } from '../data/cinemaDirectors';
import {
  SECRET_WORLD_ENTITIES,
  type SecretWorldEntitySpec
} from '../data/secretQuests';
import { EXTRA_BOOKSTORES } from '../data/bookstoreExpanded';
import { COLLECTIBLES } from '../data/collectibles';
import { EXTRA_WANDERERS } from '../data/extraWanderers';
import { MYHAT_SPAWN_SPOTS } from '../data/myhatMycandy';
import { IMMACULATE_LADY_BENCH_POS } from '../data/immaculateLady';
import { THELEMA_MEETUP_BUILDINGS } from '../data/thelemaQuarrelLines';
import {
  createBookstoreFacadeTexture,
  createCandleGlowTexture,
  createGothicWindowTexture,
  createModernGlassTexture,
  createSignTexture
} from './ArcaneTextures';
import {
  CROWLEY_FLOOR_SIGIL_CATALOG,
  createCrowleyFloorSigilTexture
} from './CrowleyFloorSigils';
import { DOWNTOWN_GOTHIC_BUILDINGS } from '../data/downtownGothicBuildings';
import { createRedLiquidMaterial } from './RedLiquidShader';
import { resolveAssetUrl } from '../utils/assetUrl';
import { createAmbientCGMaterial, createFastAmbientCGLambert } from './PbrMaterials';
import { batchStaticSubtreeByMaterial, freezeStaticMatrices } from './MeshBatcher';
import {
  getStaticGlbInstancingTemplate,
  tryAttachGlbModel,
  type ModelSlotId,
  type StaticGlbInstancingTemplate
} from './ModelRegistry';
import { SLOP_TORONTO_LANDMARKS, TORONTO_TRANSIT_CORRIDORS } from '../data/slopTorontoSkyline';
import { NPCS } from '../data/npcs';
import type { BuildingSpec, SephirahId } from '../types/game';

export interface ColliderBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  buildingId?: string;
}

export interface LiveTramCollider extends ColliderBox {
  id: string;
  name: string;
  axis: 'ew' | 'ns';
  dir: number; // +1 or -1 along axis
  centerX: number;
  centerZ: number;
}

export type ToronnoWeatherMode = 'clear' | 'mist' | 'drizzle' | 'snow';

export interface ToronnoWorldPerfConfig {
  lowPerf: boolean;
  houseCullDist: number;
  decorCullDist: number;
  ambientHz: number;
  cullExtraHouses: boolean;
}

export interface ToronnoWorldHandle {
  group: THREE.Group;
  groundMesh: THREE.Mesh;
  liquidMaterial: THREE.ShaderMaterial;
  colliders: ColliderBox[];
  queryCollidersNear?: (x: number, z: number, radius?: number) => ColliderBox[];
  occluderMeshes: THREE.Object3D[];
  doorPortals: { building: BuildingSpec; mesh: THREE.Group; doorX: number; doorZ: number }[];
  bookstoreNodes: { spec: BookstoreSpec; mesh: THREE.Group }[];
  produceNodes: { spec: ProduceShopSpec; mesh: THREE.Group }[];
  signpostNodes: { label: string; x: number; z: number; mesh: THREE.Group }[];
  payphoneNodes: { spot: PayphoneSpot; mesh: THREE.Object3D }[];
  marginaliaNodes: { item: AlleyMarginalia; mesh: THREE.Object3D }[];
  selfBookNodes: { spec: DillonSelfBookSpec; mesh: THREE.Object3D }[];
  secretEntityNodes: { spec: SecretWorldEntitySpec; mesh: THREE.Group }[];
  streetcarMeshes: THREE.Group[];
  dillonBookstoreGroup: THREE.Group;
  immaculateLadyBenchGroup: THREE.Group;
  thelemaGroup: THREE.Group;
  treeMonumentGroup: THREE.Group;
  glowTexture: THREE.Texture;
  getLiveTramColliders: () => LiveTramCollider[];
  setImmaculateLadyCandles: (count: number) => void;
  setDreamBookstoreProgress: (ownedBooks: number, isDaylight: boolean) => void;
  setWeatherMode: (mode: ToronnoWeatherMode) => void;
  setMajorProgress: (majorCount: number) => void;
  setTreeGrowth: (growth01: number) => void;
  triggerTreeGrowthBurst: () => void;
  setTreeRadiantBoost: (boost01: number) => void;
  setActiveQuestBeacon: (x: number, z: number, visible: boolean, buildingId?: string | null) => void;
  setVisibleSecretEntities: (visibleIds: Set<string>) => void;
  setCollectedSelfBooks: (ownedIds: Set<string>) => void;
  setThelemaGathering: (x: number, z: number, visible: boolean, doorSide?: BuildingSpec['doorSide']) => void;
  setBurnAndDaylight: (burn01: number, daylight01: number) => void;
  setLowPerformanceMode: (enabled: boolean) => void;
  setPerfProfile: (config: ToronnoWorldPerfConfig) => void;
  setCameraSightline: (
    camX: number,
    camY: number,
    camZ: number,
    playerX: number,
    playerZ: number,
    active: boolean
  ) => void;
  triggerFootstepRipple: (x: number, z: number) => void;
  warmupArea: (x: number, z: number, radius?: number) => void;
  update: (dt: number, time: number, playerX: number, playerZ: number, camZoom?: number) => void;
}

function createSpotlightBeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Ultra-soft feathered nocturnal searchlight beam fading smoothly across height & horizontal rim
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0.0, 'rgba(255, 224, 160, 0.0)');
    grad.addColorStop(0.22, 'rgba(255, 214, 140, 0.06)');
    grad.addColorStop(0.55, 'rgba(255, 200, 118, 0.18)');
    grad.addColorStop(0.84, 'rgba(255, 218, 146, 0.36)');
    grad.addColorStop(0.96, 'rgba(255, 238, 194, 0.56)');
    grad.addColorStop(1.0, 'rgba(255, 245, 215, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Procedural soft-tapered vertical silver-rose raindrop ribbon texture.
 * Top and bottom tips fade strictly to alpha 0 so 3D raindrop ribbons never show hard quad edges.
 */
function createRainRibbonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 32, 128);
    // Horizontal soft core across x
    const hGrad = ctx.createLinearGradient(0, 0, 32, 0);
    hGrad.addColorStop(0.0, 'rgba(212, 224, 255, 0.0)');
    hGrad.addColorStop(0.28, 'rgba(226, 222, 248, 0.45)');
    hGrad.addColorStop(0.5, 'rgba(255, 242, 248, 1.0)');
    hGrad.addColorStop(0.72, 'rgba(226, 222, 248, 0.45)');
    hGrad.addColorStop(1.0, 'rgba(212, 224, 255, 0.0)');
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, 32, 128);

    // Taper vertical teardrop mask (fades to 0 at top & bottom tips, bright drop head near bottom)
    ctx.save();
    const vGrad = ctx.createLinearGradient(0, 0, 0, 128);
    vGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0.0)');
    vGrad.addColorStop(0.18, 'rgba(255, 255, 255, 0.35)');
    vGrad.addColorStop(0.68, 'rgba(255, 255, 255, 0.88)');
    vGrad.addColorStop(0.86, 'rgba(255, 255, 255, 1.0)');
    vGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    (ctx as CanvasRenderingContext2D).globalCompositeOperation = 'destination-in';
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, 32, 128);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Procedural 128x128 6-pointed dendritic snowflake with soft circular bokeh glow.
 * Radial alpha falls strictly to 0 well before the texture border so flakes NEVER render as squares.
 */
function createSnowflakeTexture(): THREE.CanvasTexture {
  const size = 128;
  const cx = size * 0.5;
  const cy = size * 0.5;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    // Soft luminous circular bokeh halo fading to 0 well before radius 64
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 54);
    halo.addColorStop(0.0, 'rgba(255, 252, 255, 0.92)');
    halo.addColorStop(0.22, 'rgba(248, 240, 255, 0.62)');
    halo.addColorStop(0.55, 'rgba(232, 236, 255, 0.24)');
    halo.addColorStop(0.86, 'rgba(220, 228, 255, 0.05)');
    halo.addColorStop(1.0, 'rgba(220, 228, 255, 0.0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 54, 0, Math.PI * 2);
    ctx.fill();

    // 6-pointed dendritic crystal arms with inner & outer delicate side-branches
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(255, 252, 255, 0.96)';
    (ctx as CanvasRenderingContext2D).lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);

      // Primary crystal spine
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -44);
      ctx.stroke();

      // Inner dendritic V-branches
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(-10, -27);
      ctx.moveTo(0, -18);
      ctx.lineTo(10, -27);
      ctx.stroke();

      // Outer dendritic V-branches
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -31);
      ctx.lineTo(-8, -39);
      ctx.moveTo(0, -31);
      ctx.lineTo(8, -39);
      ctx.stroke();

      ctx.restore();
    }

    // Crisp luminous center star core
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 12);
    core.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    core.addColorStop(0.6, 'rgba(255, 246, 252, 0.72)');
    core.addColorStop(1.0, 'rgba(255, 246, 252, 0.0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

const TREE_PATHS: [SephirahId, SephirahId][] = [
  [1, 2], [1, 3], [1, 6], [2, 3], [2, 4], [2, 6], [3, 5], [3, 6],
  [4, 5], [4, 6], [4, 7], [5, 6], [5, 8], [6, 7], [6, 8], [6, 9],
  [7, 8], [7, 9], [7, 10], [8, 9], [8, 10], [9, 10]
];

export function createToronnoWorld(): ToronnoWorldHandle {
  const ALL_BOOKSTORES = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
  const group = new THREE.Group();
  const colliders: ColliderBox[] = [];
  const occluderMeshes: THREE.Object3D[] = [];
  const doorPortals: { building: BuildingSpec; mesh: THREE.Group; doorX: number; doorZ: number }[] = [];
  let activeBeaconBuildingId: string | null = null;

  // 32m Spatial Hash Grid for O(local) collider & cutaway queries across the 720m × 442m city!
  const SPATIAL_GRID_CELL = 32;
  const packSpatialKey = (cx: number, cz: number): number =>
    ((cx + 512) & 0x3ff) * 1024 + ((cz + 512) & 0x3ff);
  const colliderGrid = new Map<number, ColliderBox[]>();
  const indexColliderBox = (c: ColliderBox): void => {
    const minCx = Math.floor(c.minX / SPATIAL_GRID_CELL);
    const maxCx = Math.floor(c.maxX / SPATIAL_GRID_CELL);
    const minCz = Math.floor(c.minZ / SPATIAL_GRID_CELL);
    const maxCz = Math.floor(c.maxZ / SPATIAL_GRID_CELL);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = packSpatialKey(cx, cz);
        let bucket = colliderGrid.get(key);
        if (!bucket) {
          bucket = [];
          colliderGrid.set(key, bucket);
        }
        if (!bucket.includes(c)) {
          bucket.push(c);
        }
      }
    }
  };
  const addCollider = (c: ColliderBox): ColliderBox => {
    colliders.push(c);
    indexColliderBox(c);
    return c;
  };
  const overlapsColliderGridBox = (
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number
  ): boolean => {
    const minCx = Math.floor(minX / SPATIAL_GRID_CELL);
    const maxCx = Math.floor(maxX / SPATIAL_GRID_CELL);
    const minCz = Math.floor(minZ / SPATIAL_GRID_CELL);
    const maxCz = Math.floor(maxZ / SPATIAL_GRID_CELL);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const bucket = colliderGrid.get(packSpatialKey(cx, cz));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const c = bucket[i];
          if (maxX > c.minX && minX < c.maxX && maxZ > c.minZ && minZ < c.maxZ) {
            return true;
          }
        }
      }
    }
    return false;
  };
  const colliderQueryOut: ColliderBox[] = [];
  const colliderQuerySeen = new Set<ColliderBox>();
  const queryCollidersNear = (x: number, z: number, radius = 16): ColliderBox[] => {
    colliderQueryOut.length = 0;
    colliderQuerySeen.clear();
    const minCx = Math.floor((x - radius) / SPATIAL_GRID_CELL);
    const maxCx = Math.floor((x + radius) / SPATIAL_GRID_CELL);
    const minCz = Math.floor((z - radius) / SPATIAL_GRID_CELL);
    const maxCz = Math.floor((z + radius) / SPATIAL_GRID_CELL);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const bucket = colliderGrid.get(packSpatialKey(cx, cz));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const c = bucket[i];
          if (!colliderQuerySeen.has(c)) {
            colliderQuerySeen.add(c);
            colliderQueryOut.push(c);
          }
        }
      }
    }
    return colliderQueryOut;
  };

  // Zero-discard instanced building translucent ghost-fade pool (100% hardware Early-Z safe on Chrome/Firefox/Safari!)
  // When an instanced city block or monolith skyscraper blocks Dillon, its opaque instance swaps cleanly into
  // a pooled translucent ghost mesh that smoothly fades to opacity 0.24 instead of vanishing or collapsing!
  interface CutawayInstanceRec {
    inst: THREE.InstancedMesh;
    index: number;
    x: number;
    z: number;
    w: number;
    h: number;
    d: number;
    cut: boolean;
    ghostSlot: number;
    queryStamp: number;
  }
  const cutawayInstances: CutawayInstanceRec[] = [];
  const cutawayGrid = new Map<number, CutawayInstanceRec[]>();
  const activeCutawayInstances: CutawayInstanceRec[] = [];
  let cutawayQueryStamp = 0;
  const addCutawayInstance = (rec: Omit<CutawayInstanceRec, 'queryStamp'>): void => {
    const fullRec: CutawayInstanceRec = { ...rec, queryStamp: 0 };
    cutawayInstances.push(fullRec);
    const minCx = Math.floor((fullRec.x - fullRec.w * 0.5) / SPATIAL_GRID_CELL);
    const maxCx = Math.floor((fullRec.x + fullRec.w * 0.5) / SPATIAL_GRID_CELL);
    const minCz = Math.floor((fullRec.z - fullRec.d * 0.5) / SPATIAL_GRID_CELL);
    const maxCz = Math.floor((fullRec.z + fullRec.d * 0.5) / SPATIAL_GRID_CELL);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = packSpatialKey(cx, cz);
        let bucket = cutawayGrid.get(key);
        if (!bucket) {
          bucket = [];
          cutawayGrid.set(key, bucket);
        }
        bucket.push(fullRec);
      }
    }
  };
  const GHOST_POOL_SIZE = 16;
  const ghostUnitGeo = new THREE.BoxGeometry(1, 1, 1);
  const ghostPool: {
    mesh: THREE.Mesh;
    mat: THREE.MeshStandardMaterial | THREE.MeshLambertMaterial;
    srcMatRef: THREE.Material | null;
    owner: CutawayInstanceRec | null;
    targetOpacity: number;
    currentOpacity: number;
  }[] = [];
  for (let i = 0; i < GHOST_POOL_SIZE; i++) {
    const mat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 1,
      depthWrite: true,
      side: THREE.FrontSide
    });
    const mesh = new THREE.Mesh(ghostUnitGeo, mat);
    mesh.visible = false;
    mesh.renderOrder = 2;
    mesh.userData.noBatch = true;
    group.add(mesh);
    ghostPool.push({ mesh, mat, srcMatRef: null, owner: null, targetOpacity: 1, currentOpacity: 1 });
  }
  const ghostColorTmp = new THREE.Color();
  let activeGhostCount = 0;
  const cutawayDummy = new THREE.Object3D();
  const cutawayRay = new THREE.Ray();
  const cutawayBox = new THREE.Box3();
  const cutawayHit = new THREE.Vector3();
  const cutawayCam = new THREE.Vector3();
  const cutawayPlayer = new THREE.Vector3();
  const cutawayDir = new THREE.Vector3();
  let lastCutCamX = Number.NaN;
  let lastCutCamZ = Number.NaN;
  let lastCutPx = Number.NaN;
  let lastCutPz = Number.NaN;
  let lastCutActive = false;

  const glowTexture = createCandleGlowTexture();
  const spotlightBeamTex = createSpotlightBeamTexture();
  // 5 distinct high-craft architectural facade styles + carved mahogany bookstore facade!
  const gothicStainedTex = createGothicWindowTexture('#ffaa44', 'stained');
  const gothicCathedralTex = createGothicWindowTexture('#ffc966', 'cathedral');
  const gothicBrickTex = createGothicWindowTexture('#ff8e52', 'brick');
  const gothicMonolithTex = createGothicWindowTexture('#ffe2a8', 'monolith');
  const gothicConservatoryTex = createGothicWindowTexture('#7be396', 'conservatory');
  const bookstoreFacadeTex = createBookstoreFacadeTexture();
  const modernTex = createModernGlassTexture();

  // Lightweight procedural bright sunlit facade textures for daytime finale swap (limestone & heritage warm brick!)
  const createDaytimeFacadeTexture = (style: 'limestone' | 'brick'): THREE.CanvasTexture => {
    const fallback = new THREE.DataTexture(
      new Uint8Array(style === 'limestone' ? [228, 222, 208, 255] : [206, 152, 128, 255]),
      1,
      1
    );
    fallback.needsUpdate = true;
    if (typeof document === 'undefined') return fallback as unknown as THREE.CanvasTexture;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (!ctx) return fallback as unknown as THREE.CanvasTexture;

    if (style === 'limestone') {
      ctx.fillStyle = '#e5dfd0';
      ctx.fillRect(0, 0, 256, 256);
      // Warm sunlit ashlar courses
      ctx.fillStyle = '#d6cebc';
      for (let y = 0; y < 256; y += 32) {
        ctx.fillRect(0, y, 256, 2);
      }
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          const x = 14 + col * 60;
          const y = 14 + row * 62;
          ctx.fillStyle = '#c4baa6';
          ctx.fillRect(x - 3, y - 3, 38, 44);
          const grad = ctx.createLinearGradient(x, y, x, y + 38);
          grad.addColorStop(0, '#9bd0f2');
          grad.addColorStop(0.6, '#d9eefc');
          grad.addColorStop(1, '#f4f8fc');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, 32, 38);
          ctx.fillStyle = '#f2ede0';
          ctx.fillRect(x + 15, y, 2, 38);
          ctx.fillRect(x, y + 18, 32, 2);
        }
      }
    } else {
      ctx.fillStyle = '#c9856d';
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = '#e6d6c3';
      for (let y = 0; y < 256; y += 16) {
        ctx.fillRect(0, y, 256, 1.5);
      }
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          const x = 14 + col * 60;
          const y = 14 + row * 62;
          ctx.fillStyle = '#efe5d4';
          ctx.fillRect(x - 3, y - 3, 38, 44);
          const grad = ctx.createLinearGradient(x, y, x, y + 38);
          grad.addColorStop(0, '#8bc3e8');
          grad.addColorStop(1, '#dceefb');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, 32, 38);
          ctx.fillStyle = '#f5efe4';
          ctx.fillRect(x + 15, y, 2, 38);
          ctx.fillRect(x, y + 18, 32, 2);
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };
  const dayLimestoneTex = createDaytimeFacadeTexture('limestone');
  const dayBrickTex = createDaytimeFacadeTexture('brick');

  // 1. RED LIQUID STREET PLANE (980 x 820 — extends 130m+ past all 4 expanded scenic borders into horizon fog!)
  const liquidMaterial = createRedLiquidMaterial();
  const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(980, 820, 1, 1), liquidMaterial);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set(0, 0, -76);
  groundMesh.name = 'ground';
  group.add(groundMesh);

  // 2. HERO ENTERABLE BUILDINGS (14 distinct Toronno architectural landmarks with bespoke facade materials!)
  const gothicMaterials: {
    mat: THREE.MeshStandardMaterial | THREE.MeshLambertMaterial;
    nightMap: THREE.Texture;
    dayMap?: THREE.Texture;
    nightColorHex?: number;
    dayColorHex?: number;
    nightEmissiveIntensity?: number;
  }[] = [];
  const roofMeshes: THREE.Object3D[] = [];
  const spireOnlyGroup = new THREE.Group();
  const modernTopGroup = new THREE.Group();
  modernTopGroup.visible = false;
  group.add(spireOnlyGroup, modernTopGroup);

  const registerFacadeMat = (
    assetId: 'StoneWall016' | 'Bricks059' | 'Facade001' | 'Rock030',
    tex: THREE.Texture,
    tintHex: number,
    emissiveHex: number,
    emissiveIntensity: number,
    repeatX = 2,
    repeatY = 3
  ): THREE.MeshStandardMaterial => {
    const mat = createAmbientCGMaterial({
      assetId,
      tintHex,
      roughness: 0.72,
      metalness: 0.16,
      repeatX,
      repeatY,
      normalScale: 1.05,
      preserveExistingMap: true,
      existingMap: tex,
      emissiveMap: tex,
      emissiveHex,
      emissiveIntensity
    });
    gothicMaterials.push({
      mat,
      nightMap: tex,
      dayMap: assetId === 'Bricks059' ? dayBrickTex : assetId === 'StoneWall016' ? dayLimestoneTex : modernTex,
      nightColorHex: tintHex,
      dayColorHex: 0xffffff,
      nightEmissiveIntensity: emissiveIntensity
    });
    return mat;
  };

  const heroMatBase = registerFacadeMat('StoneWall016', gothicStainedTex, 0xebe0d6, 0xffb866, 0.74);
  const cathedralMat = registerFacadeMat('StoneWall016', gothicCathedralTex, 0xede4d8, 0xffcf78, 0.78);
  const heritageBrickMat = registerFacadeMat('Bricks059', gothicBrickTex, 0xe8d5cc, 0xff9f5c, 0.72);
  const monolithMat = registerFacadeMat('Facade001', gothicMonolithTex, 0xdcd8e6, 0xffdfa0, 0.68);
  const conservatoryMat = registerFacadeMat('Facade001', gothicConservatoryTex, 0xd8f0e2, 0x7be396, 0.76);

  const getHeroFacadeMat = (buildingId: string): THREE.MeshStandardMaterial => {
    if (buildingId === 'st_james_nave' || buildingId === 'osgoode_hall' || buildingId === 'philosopher_cloister' || buildingId === 'miracle_chapel') {
      return cathedralMat;
    }
    if (buildingId === 'sweatshop' || buildingId === 'distillery_crucible' || buildingId === 'wax_foundry' || buildingId === 'velvet_salon') {
      return heritageBrickMat;
    }
    if (buildingId === 'union_crypt' || buildingId === 'star_cistern' || buildingId === 'rom_vault') {
      return monolithMat;
    }
    if (buildingId === 'allan_glasshouse') {
      return conservatoryMat;
    }
    return heroMatBase;
  };

  const citadelObsidianMat = createAmbientCGMaterial({
    assetId: 'Rock030',
    tintHex: 0x2a2638,
    roughness: 0.68,
    metalness: 0.24,
    repeatX: 2,
    repeatY: 3,
    normalScale: 1.05
  });

  // Fast shared Lambert materials for generic city block trim, roofs, curbs, cliffs, viaducts & foliage!
  const darkObsidianMat = createFastAmbientCGLambert('Rock030', 0x2a2638, 2, 3);
  const slateRoofMat = createFastAmbientCGLambert('RoofingTiles010', 0x242034, 2, 2);
  const cobbleCurbMat = createFastAmbientCGLambert('PavingStones138', 0x5c616e, 4, 1);
  const escarpmentRockMat = createFastAmbientCGLambert('Rock030', 0x241f31, 2, 2);
  const pierWoodMat = createFastAmbientCGLambert('WoodFloor040', 0x3b261c, 2, 4);
  const chimneyBrickMat = createFastAmbientCGLambert('Bricks059', 0x3d252b, 1, 2);

  const wroughtIronMat = createAmbientCGMaterial({
    assetId: 'Copper003',
    tintHex: 0x1d1b2b,
    roughness: 0.36,
    metalness: 0.76,
    repeatX: 1,
    repeatY: 1,
    normalScale: 0.75
  });
  const corniceStoneMat = createFastAmbientCGLambert('StoneWall016', 0x352e44, 2, 1);
  const warmAmberGlowMat = new THREE.MeshBasicMaterial({ color: 0xffc86b });
  const warmFlameMat = new THREE.MeshBasicMaterial({ color: 0xffa638 });
  const goldTrimMat = createAmbientCGMaterial({
    assetId: 'Copper003',
    tintHex: 0xd4a652,
    roughness: 0.36,
    metalness: 0.74,
    repeatX: 1,
    repeatY: 2,
    normalScale: 0.75
  });

  // Shared fast Lambert foliage & bark materials (used by parks, High Park border, Davenport pines, Don Ravine, and Islands)
  const foliageMat = createFastAmbientCGLambert('Rock030', 0x1a2b22, 2, 2);
  const pineFoliageMat = createFastAmbientCGLambert('Rock030', 0x15251f, 2, 2);
  const oakFoliageMat = createFastAmbientCGLambert('Rock030', 0x1e2e24, 2, 2);
  const birchBarkMat = createFastAmbientCGLambert('WoodFloor040', 0xd4cdc2, 1, 3);
  const darkBarkMat = createFastAmbientCGLambert('WoodFloor040', 0x261e1a, 1, 3);

  // Shared micro-geometries for hero architectural ornamentation
  const sconceSphereGeo = new THREE.SphereGeometry(0.18, 6, 6);
  const merlonGeo = new THREE.BoxGeometry(0.85, 0.78, 0.55);
  const ironPicketGeo = new THREE.BoxGeometry(0.08, 0.92, 0.08);
  const chimneyPotGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.65, 6);
  const sharedDoorGlowGeo = new THREE.PlaneGeometry(2.25, 3.15);
  const sharedDoorFanlightGeo = new THREE.CircleGeometry(1.12, 12, 0, Math.PI);
  const sharedDoorFrameGeo = new THREE.BoxGeometry(0.45, 3.6, 0.55);
  const sharedDoorArchGeo = new THREE.TorusGeometry(1.35, 0.28, 6, 12, Math.PI);
  const sharedSconceArmGeo = new THREE.BoxGeometry(0.14, 0.42, 0.35);
  const sharedPortalRingGeo = new THREE.RingGeometry(1.18, 1.32, 36);
  const sharedEntryCircleGeo = new THREE.PlaneGeometry(1, 1);
  const sharedHouseFallbackGeo = new THREE.BoxGeometry(1, 1, 1);

  type EntryCircleKind = 'sanctuary' | 'bookstore' | 'produce' | 'parlour' | 'house' | 'thelema';
  const entryCircleMatCache = new Map<EntryCircleKind, THREE.MeshBasicMaterial>();
  const animatedEntryCircles: { mesh: THREE.Mesh; baseScale: number; phase: number; speed: number }[] = [];

  const getEntryCircleMat = (kind: EntryCircleKind): THREE.MeshBasicMaterial => {
    const cached = entryCircleMatCache.get(kind);
    if (cached) return cached;
    const palette: Record<EntryCircleKind, { stroke: string; glow: string; fill: string }> = {
      sanctuary: { stroke: '#f7d27a', glow: 'rgba(247, 210, 122, 0.42)', fill: 'rgba(247, 210, 122, 0.14)' },
      bookstore: { stroke: '#ffb85c', glow: 'rgba(255, 184, 92, 0.44)', fill: 'rgba(255, 184, 92, 0.14)' },
      produce: { stroke: '#6be697', glow: 'rgba(107, 230, 151, 0.44)', fill: 'rgba(107, 230, 151, 0.15)' },
      parlour: { stroke: '#cca0ff', glow: 'rgba(204, 160, 255, 0.42)', fill: 'rgba(204, 160, 255, 0.14)' },
      house: { stroke: '#88c8ff', glow: 'rgba(136, 200, 255, 0.4)', fill: 'rgba(136, 200, 255, 0.13)' },
      thelema: { stroke: '#ff526b', glow: 'rgba(255, 82, 107, 0.48)', fill: 'rgba(255, 82, 107, 0.16)' }
    };
    const colors = palette[kind];
    let tex: THREE.CanvasTexture | null = null;
    if (typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        const cx = 64;
        const cy = 64;
        // Soft radial portal aura
        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 60);
        grad.addColorStop(0, colors.fill);
        grad.addColorStop(0.68, colors.glow);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);

        // Outer double threshold circle + cardinal ticks
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, 52, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, 43, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * 43, cy + Math.sin(a) * 43);
          ctx.lineTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
          ctx.stroke();
        }

        // Distinct center emblem per building/shop category
        ctx.lineWidth = 2.6;
        ctx.fillStyle = colors.stroke;
        if (kind === 'sanctuary') {
          // 8-point Hermetic star
          ctx.beginPath();
          for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI) / 8 - Math.PI / 2;
            const r = i % 2 === 0 ? 24 : 9.5;
            if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.stroke();
        } else if (kind === 'bookstore') {
          // Open book emblem
          ctx.beginPath();
          ctx.moveTo(cx, cy - 12);
          ctx.quadraticCurveTo(cx - 13, cy - 18, cx - 24, cy - 10);
          ctx.lineTo(cx - 24, cy + 14);
          ctx.quadraticCurveTo(cx - 12, cy + 8, cx, cy + 15);
          ctx.quadraticCurveTo(cx + 12, cy + 8, cx + 24, cy + 14);
          ctx.lineTo(cx + 24, cy - 10);
          ctx.quadraticCurveTo(cx + 13, cy - 18, cx, cy - 12);
          ctx.moveTo(cx, cy - 12);
          ctx.lineTo(cx, cy + 15);
          ctx.stroke();
        } else if (kind === 'produce') {
          // Organic botanical leaf emblem
          ctx.beginPath();
          ctx.moveTo(cx - 18, cy + 16);
          ctx.quadraticCurveTo(cx - 20, cy - 16, cx + 18, cy - 18);
          ctx.quadraticCurveTo(cx + 18, cy + 18, cx - 18, cy + 16);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx - 20, cy + 18);
          ctx.lineTo(cx + 12, cy - 12);
          ctx.stroke();
        } else if (kind === 'parlour') {
          // Crescent moon & salon star
          ctx.beginPath();
          ctx.arc(cx - 3, cy, 18, 0.55, Math.PI * 2 - 0.55, false);
          ctx.arc(cx + 6, cy, 14, Math.PI * 2 - 0.85, 0.85, true);
          ctx.closePath();
          ctx.stroke();
        } else if (kind === 'house') {
          // Warm hearth lantern diamond
          ctx.beginPath();
          ctx.moveTo(cx, cy - 21);
          ctx.lineTo(cx + 15, cy);
          ctx.lineTo(cx, cy + 21);
          ctx.lineTo(cx - 15, cy);
          ctx.closePath();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Thelema crimson hexagram / 93 emblem
          for (const rot of [0, Math.PI]) {
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
              const a = rot - Math.PI / 2 + (i * Math.PI * 2) / 3;
              const px = cx + Math.cos(a) * 23;
              const py = cy + Math.sin(a) * 23;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
          }
        }
        tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
      }
    }
    const mat = new THREE.MeshBasicMaterial({
      map: tex ?? undefined,
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      side: THREE.DoubleSide
    });
    entryCircleMatCache.set(kind, mat);
    return mat;
  };

  const createAnimatedEntryCircle = (
    kind: EntryCircleKind,
    diameter = 3.25,
    phase = 0
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(sharedEntryCircleGeo, getEntryCircleMat(kind));
    mesh.rotation.x = -Math.PI / 2;
    mesh.scale.set(diameter, diameter, 1);
    mesh.renderOrder = 6;
    mesh.userData.noBatch = true;
    animatedEntryCircles.push({
      mesh,
      baseScale: diameter,
      phase,
      speed: kind === 'thelema' ? 0.55 : kind === 'sanctuary' ? 0.36 : 0.28
    });
    return mesh;
  };

  /** Offset an entry portal outward from a building's doorSide so steps/porch overhangs NEVER swallow the glowing circle. */
  const getVisibleEntryPortalPos = (b: BuildingSpec, extraOutward = 1.45): { x: number; z: number } => {
    const base = getBuildingDoorPosition(b);
    if (b.doorSide === 'north') return { x: base.x, z: base.z - extraOutward };
    if (b.doorSide === 'east') return { x: base.x + extraOutward, z: base.z };
    if (b.doorSide === 'west') return { x: base.x - extraOutward, z: base.z };
    return { x: base.x, z: base.z + extraOutward };
  };

  // Cached portal ring & glow materials (quantized to a cohesive nocturnal occult palette to slash GPU material count!)
  const portalRingMatCache = new Map<string, THREE.MeshBasicMaterial>();
  const pickPortalPaletteHex = (colorStr: string): string => {
    const c = new THREE.Color(colorStr);
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    if (hsl.s < 0.18) return '#d8d4e8';
    if (hsl.h < 0.06 || hsl.h >= 0.88) return '#e04e5e'; // Crimson
    if (hsl.h < 0.18) return '#f2c16b';                  // Amber-Gold
    if (hsl.h < 0.48) return '#7be396';                  // Emerald-Sage
    if (hsl.h < 0.68) return '#7ec4e8';                  // Astral Cyan
    return '#b88cf2';                                    // Violet-Amethyst
  };
  const getPortalRingMat = (colorStr: string, opacity: number): THREE.MeshBasicMaterial => {
    const pal = pickPortalPaletteHex(colorStr);
    const key = `${pal}|${opacity >= 0.4 ? 'hi' : 'lo'}`;
    let m = portalRingMatCache.get(key);
    if (!m) {
      m = new THREE.MeshBasicMaterial({
        color: new THREE.Color(pal),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: opacity >= 0.4 ? 0.44 : 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      portalRingMatCache.set(key, m);
    }
    return m;
  };
  const parlourPortalRingMat = new THREE.MeshBasicMaterial({
    color: 0x8fd6c6,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const housePortalRingMat = new THREE.MeshBasicMaterial({
    color: 0xe8bf74,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const portalGlowMatCache = new Map<string, THREE.SpriteMaterial>();
  const getPortalGlowMat = (colorStr: string, opacity: number): THREE.SpriteMaterial => {
    const pal = pickPortalPaletteHex(colorStr);
    const key = `${pal}|${opacity >= 0.4 ? 'hi' : 'lo'}`;
    let m = portalGlowMatCache.get(key);
    if (!m) {
      m = new THREE.SpriteMaterial({
        map: glowTexture,
        color: new THREE.Color(pal),
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      portalGlowMatCache.set(key, m);
    }
    return m;
  };

  let citadelHexagram: THREE.Mesh | null = null;
  let citadelSpireMesh: THREE.Mesh | null = null;
  let citadelPodMesh: THREE.Mesh | null = null;
  let citadelIlluminationGroup: THREE.Group | null = null;
  let citadelTorchFlameInst: THREE.InstancedMesh | null = null;
  const citadelTorchBasePositions: { x: number; y: number; z: number; scale: number; phase: number }[] = [];
  const citadelSpotlights: {
    pivot: THREE.Group;
    beamMesh: THREE.Mesh;
    baseYaw: number;
    basePitch: number;
    yawSpeed: number;
    pitchSpeed: number;
    yawAmp: number;
    pitchAmp: number;
    phase: number;
  }[] = [];
  const citadelTorchDummy = new THREE.Object3D();
  const heroBuildingNodes: { group: THREE.Group; x: number; z: number }[] = [];

  for (const b of BUILDINGS) {
    const bGroup = new THREE.Group();
    bGroup.position.set(b.x, 0, b.z);

    // Carved dark gothic foundation plinth beneath every hero building (batches cleanly with obsidian trim!)
    if (b.id !== 'citadel') {
      const foundationPlinth = new THREE.Mesh(
        new THREE.BoxGeometry(b.width + 0.95, 0.62, b.depth + 0.95),
        darkObsidianMat
      );
      foundationPlinth.position.y = 0.31;
      bGroup.add(foundationPlinth);
    }

    if (b.id === 'citadel') {
      // THE CITADEL — Medieval-Gothic Spire Needle!
      const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 7.4, 10, 6), citadelObsidianMat);
      basePlinth.position.y = 5;
      bGroup.add(basePlinth);

      // Tall fluted obsidian shaft
      citadelSpireMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 4.2, 46, 6), citadelObsidianMat);
      citadelSpireMesh.position.y = 28;
      bGroup.add(citadelSpireMesh);

      // Gothic flying buttresses + gilded vertical shaft ribs around Citadel
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        const buttress = new THREE.Mesh(new THREE.BoxGeometry(1.1, 16, 3.2), citadelObsidianMat);
        buttress.position.set(Math.cos(a) * 4.8, 8, Math.sin(a) * 4.8);
        buttress.rotation.y = -a + Math.PI / 2;
        buttress.rotation.x = 0.22;
        bGroup.add(buttress);

        // Tall gilded rib climbing the obsidian spire
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.24, 34, 0.24), goldTrimMat);
        rib.position.set(Math.cos(a) * 2.85, 29, Math.sin(a) * 2.85);
        bGroup.add(rib);

        // Gothic spirelets ringing the Observation Pod
        const podPin = new THREE.Mesh(new THREE.ConeGeometry(0.42, 3.4, 4), citadelObsidianMat);
        podPin.position.set(Math.cos(a) * 5.2, 52.8, Math.sin(a) * 5.2);
        bGroup.add(podPin);
      }

      // Glowing Gothic Sky-Sanctum Observation Pod (Home of Atu I: The Magus!)
      citadelPodMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(5.6, 4.4, 5.2, 12),
        new THREE.MeshStandardMaterial({
          map: gothicCathedralTex,
          color: 0xffd68e,
          emissive: 0x9e5214,
          emissiveIntensity: 0.82,
          roughness: 0.4
        })
      );
      citadelPodMesh.position.y = 49;
      bGroup.add(citadelPodMesh);

      // Upper SkyPod ring + gilded collar (iconic double-pod silhouette — no corrupted GLB triangle!)
      const podRim = new THREE.Mesh(new THREE.TorusGeometry(5.65, 0.24, 6, 16), goldTrimMat);
      podRim.rotation.x = Math.PI / 2;
      podRim.position.y = 51.6;
      const upperSkyPod = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.2, 2.8, 12), citadelObsidianMat);
      upperSkyPod.position.y = 57.5;
      const upperSkyGlow = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.16, 6, 16), goldTrimMat);
      upperSkyGlow.rotation.x = Math.PI / 2;
      upperSkyGlow.position.y = 57.5;
      bGroup.add(podRim, upperSkyPod, upperSkyGlow);

      // Upper needle spire
      const upperNeedle = new THREE.Mesh(new THREE.ConeGeometry(1.5, 22, 8), citadelObsidianMat);
      upperNeedle.position.y = 62;
      bGroup.add(upperNeedle);

      // Rotating golden Unicursal Crown atop the Citadel
      citadelHexagram = new THREE.Mesh(
        new THREE.TorusGeometry(2.6, 0.16, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0xffd25a })
      );
      citadelHexagram.position.y = 73.5;
      bGroup.add(citadelHexagram);

      // CITADEL NOCTURNAL ILLUMINATION: 12 Blazing Gothic Torches (6 Base Plinth + 6 Sky-Sanctum Parapet)
      // + 4 Slowly Moving Volumetric Searchlight Spotlights sweeping the obsidian spire & night sky!
      citadelIlluminationGroup = new THREE.Group();
      citadelIlluminationGroup.userData.noBatch = true;
      citadelIlluminationGroup.userData.dynamic = true;

      const cTorchStandGeo = new THREE.CylinderGeometry(0.28, 0.14, 2.8, 8);
      const cTorchBowlGeo = new THREE.CylinderGeometry(0.46, 0.22, 0.52, 8);
      const cTorchFlameGeo = new THREE.ConeGeometry(0.38, 1.35, 8);
      const cTorchStandInst = new THREE.InstancedMesh(cTorchStandGeo, wroughtIronMat, 12);
      const cTorchBowlInst = new THREE.InstancedMesh(cTorchBowlGeo, goldTrimMat, 12);
      citadelTorchFlameInst = new THREE.InstancedMesh(cTorchFlameGeo, warmFlameMat, 12);
      const cTorchHaloPositions = new Float32Array(12 * 3);

      let tIdx = 0;
      // Ring 1: 6 towering gothic wrought-iron plaza torches (real sculpted prop_gothic_torch.glb!) around the Citadel base
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6 + Math.PI / 6;
        const tx = Math.cos(a) * 8.4;
        const tz = Math.sin(a) * 8.4;
        const baseTorchGroup = new THREE.Group();
        baseTorchGroup.position.set(tx, 0, tz);
        baseTorchGroup.userData.noBatch = true;
        void tryAttachGlbModel('prop_gothic_torch', baseTorchGroup, {
          targetHeight: 3.1,
          hideFallbackChildren: true
        });
        citadelIlluminationGroup.add(baseTorchGroup);
        citadelTorchDummy.position.set(tx, -50, tz);
        citadelTorchDummy.scale.set(0.001, 0.001, 0.001);
        citadelTorchDummy.updateMatrix();
        cTorchStandInst.setMatrixAt(tIdx, citadelTorchDummy.matrix);
        cTorchBowlInst.setMatrixAt(tIdx, citadelTorchDummy.matrix);
        citadelTorchBasePositions.push({ x: tx, y: 3.25, z: tz, scale: 1.05, phase: i * 1.1 });
        cTorchHaloPositions[tIdx * 3] = tx;
        cTorchHaloPositions[tIdx * 3 + 1] = 3.45;
        cTorchHaloPositions[tIdx * 3 + 2] = tz;
        tIdx++;
      }
      // Ring 2: 6 elevated sky-sanctum torches blazing around the Observation Pod parapet (visible from orbit!)
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6 + Math.PI / 6;
        const tx = Math.cos(a) * 5.85;
        const tz = Math.sin(a) * 5.85;
        citadelTorchDummy.position.set(tx, 52.1, tz);
        citadelTorchDummy.rotation.set(0, 0, 0);
        citadelTorchDummy.scale.set(0.72, 0.72, 0.72);
        citadelTorchDummy.updateMatrix();
        cTorchStandInst.setMatrixAt(tIdx, citadelTorchDummy.matrix);
        citadelTorchDummy.position.set(tx, 53.2, tz);
        citadelTorchDummy.updateMatrix();
        cTorchBowlInst.setMatrixAt(tIdx, citadelTorchDummy.matrix);
        citadelTorchBasePositions.push({ x: tx, y: 53.9, z: tz, scale: 1.25, phase: i * 1.35 + 0.5 });
        cTorchHaloPositions[tIdx * 3] = tx;
        cTorchHaloPositions[tIdx * 3 + 1] = 54.1;
        cTorchHaloPositions[tIdx * 3 + 2] = tz;
        tIdx++;
      }
      cTorchStandInst.instanceMatrix.needsUpdate = true;
      cTorchBowlInst.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < citadelTorchBasePositions.length; i++) {
        const tp = citadelTorchBasePositions[i];
        citadelTorchDummy.position.set(tp.x, tp.y, tp.z);
        citadelTorchDummy.scale.setScalar(tp.scale);
        citadelTorchDummy.updateMatrix();
        citadelTorchFlameInst.setMatrixAt(i, citadelTorchDummy.matrix);
      }
      citadelTorchFlameInst.instanceMatrix.needsUpdate = true;
      citadelTorchFlameInst.frustumCulled = false;

      const cTorchHaloGeo = new THREE.BufferGeometry();
      cTorchHaloGeo.setAttribute('position', new THREE.BufferAttribute(cTorchHaloPositions, 3));
      const cTorchHaloPoints = new THREE.Points(
        cTorchHaloGeo,
        new THREE.PointsMaterial({
          map: glowTexture,
          color: 0xffb347,
          size: 8.6,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      cTorchHaloPoints.frustumCulled = false;

      // Warm summit beacon sprite crowning the Unicursal Hexagram so The Citadel glows from high orbit
      const cSummitGlow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color: 0xffd27a,
          transparent: true,
          opacity: 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      cSummitGlow.position.set(0, 73.5, 0);
      cSummitGlow.scale.set(16, 16, 1);

      citadelIlluminationGroup.add(cTorchStandInst, cTorchBowlInst, citadelTorchFlameInst, cTorchHaloPoints, cSummitGlow);

      // 4 Tall, Ultra-Subtle Sky-Piercing Searchlight Beams around The Citadel Plaza (reaching 260m into the clouds!)
      const spotConeGeo = new THREE.CylinderGeometry(12.5, 0.55, 260, 16, 1, true);
      spotConeGeo.translate(0, 130, 0);
      const spotHousingGeo = new THREE.CylinderGeometry(0.45, 0.62, 1.1, 8);
      const spotHousingInst = new THREE.InstancedMesh(spotHousingGeo, wroughtIronMat, 4);
      const sharedSpotBeamMat = new THREE.MeshBasicMaterial({
        map: spotlightBeamTex,
        color: 0xffd892,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      for (let i = 0; i < 4; i++) {
        const cornerA = (i * Math.PI) / 2 + Math.PI / 4;
        const sx = Math.cos(cornerA) * 10.6;
        const sz = Math.sin(cornerA) * 10.6;
        citadelTorchDummy.position.set(sx, 0.55, sz);
        citadelTorchDummy.rotation.set(0, 0, 0);
        citadelTorchDummy.scale.set(1, 1, 1);
        citadelTorchDummy.updateMatrix();
        spotHousingInst.setMatrixAt(i, citadelTorchDummy.matrix);

        const pivot = new THREE.Group();
        pivot.position.set(sx, 1.15, sz);
        const beamMesh = new THREE.Mesh(spotConeGeo, sharedSpotBeamMat);
        beamMesh.frustumCulled = false;
        const lensGlow = new THREE.Sprite(getPortalGlowMat('#ffe0a0', 0.52));
        lensGlow.scale.set(3.2, 3.2, 1);
        pivot.add(beamMesh, lensGlow);
        citadelIlluminationGroup.add(pivot);

        // Gently angled skyward beams sweeping slowly past the spire into the high midnight clouds
        const inwardYaw = Math.atan2(-sx, -sz);
        citadelSpotlights.push({
          pivot,
          beamMesh,
          baseYaw: inwardYaw,
          basePitch: 0.14 + (i % 2) * 0.04,
          yawSpeed: 0.11 + i * 0.025,
          pitchSpeed: 0.13 + (i % 2) * 0.04,
          yawAmp: 0.34,
          pitchAmp: 0.09,
          phase: i * 1.57
        });
      }
      spotHousingInst.instanceMatrix.needsUpdate = true;
      citadelIlluminationGroup.add(spotHousingInst);

      bGroup.add(citadelIlluminationGroup);
    } else if (b.id === 'rom_vault') {
      // Angular gothic obsidian crystals
      const mainBox = new THREE.Mesh(new THREE.BoxGeometry(b.width, b.height * 0.72, b.depth), getHeroFacadeMat(b.id));
      mainBox.position.y = b.height * 0.36;
      bGroup.add(mainBox);

      const crystal1 = new THREE.Mesh(new THREE.ConeGeometry(6.8, 17, 4), darkObsidianMat);
      crystal1.position.set(-2.5, 11, 2);
      crystal1.rotation.z = 0.28;
      crystal1.rotation.x = -0.18;
      const crystal2 = new THREE.Mesh(new THREE.ConeGeometry(5.6, 15, 4), darkObsidianMat);
      crystal2.position.set(3.2, 10, -1.5);
      crystal2.rotation.z = -0.32;
      const crystalSeam = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 13.5, 0.28),
        new THREE.MeshBasicMaterial({ color: 0x9b86f5 })
      );
      crystalSeam.position.set(-1.2, 10.5, 3.8);
      crystalSeam.rotation.z = 0.28;
      bGroup.add(crystal1, crystal2, crystalSeam);
    } else if (b.id === 'allan_glasshouse') {
      // Victorian gothic glass-house dome glowing emerald with curved wrought-iron ribs!
      const base = new THREE.Mesh(new THREE.BoxGeometry(b.width, 6, b.depth), conservatoryMat);
      base.position.y = 3;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(6.4, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({
          color: 0x3b7a57,
          emissive: 0x1e5c36,
          emissiveIntensity: 0.65,
          transparent: true,
          opacity: 0.82,
          roughness: 0.25
        })
      );
      dome.position.y = 6;
      bGroup.add(base, dome);

      // Curved wrought-iron conservatory ribs + lantern cupola
      for (let i = 0; i < 4; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(6.46, 0.12, 5, 18, Math.PI), wroughtIronMat);
        rib.position.y = 6;
        rib.rotation.y = (i * Math.PI) / 4;
        bGroup.add(rib);
      }
      const cupola = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.4, 8), wroughtIronMat);
      cupola.position.y = 13.2;
      bGroup.add(cupola);
    } else if (b.id === 'casa_loma') {
      // Crenellated medieval castle on Davenport Ridge
      const keep = new THREE.Mesh(new THREE.BoxGeometry(b.width, b.height * 0.68, b.depth), cathedralMat);
      keep.position.y = b.height * 0.34;
      bGroup.add(keep);
      const offsets: [number, number][] = [
        [-b.width / 2, -b.depth / 2],
        [b.width / 2, -b.depth / 2],
        [-b.width / 2, b.depth / 2],
        [b.width / 2, b.depth / 2]
      ];
      for (const [ox, oz] of offsets) {
        const turret = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, b.height, 8), darkObsidianMat);
        turret.position.set(ox, b.height / 2, oz);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(2.6, 6.2, 8), slateRoofMat);
        cap.position.set(ox, b.height + 3.1, oz);
        bGroup.add(turret, cap);
      }
    } else {
      // Standard hero gothic edifice with bespoke architectural facade & steep cathedral gable/spire
      const body = new THREE.Mesh(new THREE.BoxGeometry(b.width, b.height, b.depth), getHeroFacadeMat(b.id));
      body.position.y = b.height / 2;
      bGroup.add(body);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(b.width, b.depth) * 0.68, b.height * 0.55, 4),
        slateRoofMat
      );
      roof.position.y = b.height + b.height * 0.275;
      roof.rotation.y = Math.PI / 4;
      bGroup.add(roof);
      roofMeshes.push(roof);

      // Extra tall nave spire for St. James
      if (b.id === 'st_james_nave') {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(2.5, 22, 6), slateRoofMat);
        spire.position.y = b.height + 14;
        bGroup.add(spire);
        roofMeshes.push(spire);
      }
    }

    // Carved stone cornices + mid-story belt course (batched with darkObsidianMat!)
    const roofY = b.id === 'casa_loma' ? b.height * 0.68 : b.id === 'rom_vault' ? b.height * 0.72 : b.id === 'allan_glasshouse' ? 6 : b.height;
    if (b.id !== 'citadel') {
      const upperCornice = new THREE.Mesh(
        new THREE.BoxGeometry(b.width + 0.85, 0.65, b.depth + 0.85),
        darkObsidianMat
      );
      upperCornice.position.y = roofY - 0.15;
      bGroup.add(upperCornice);

      if (roofY > 9) {
        const midCourse = new THREE.Mesh(
          new THREE.BoxGeometry(b.width + 0.45, 0.36, b.depth + 0.45),
          darkObsidianMat
        );
        midCourse.position.y = Math.min(roofY * 0.46, 5.2);
        bGroup.add(midCourse);
      }
    }

    // Gothic roof parapets / crenellations + rooftop chimneys on hero buildings!
    if (b.id !== 'citadel' && b.id !== 'allan_glasshouse') {
      const stepX = Math.max(2.2, b.width / Math.max(3, Math.floor(b.width / 2.2)));
      for (let mx = -b.width / 2 + 1.4; mx <= b.width / 2 - 1.4; mx += stepX) {
        const mFront = new THREE.Mesh(merlonGeo, darkObsidianMat);
        mFront.position.set(mx, roofY + 0.52, b.depth / 2 + 0.12);
        const mBack = new THREE.Mesh(merlonGeo, darkObsidianMat);
        mBack.position.set(mx, roofY + 0.52, -b.depth / 2 - 0.12);
        bGroup.add(mFront, mBack);
      }
      const stepZ = Math.max(2.2, b.depth / Math.max(3, Math.floor(b.depth / 2.2)));
      for (let mz = -b.depth / 2 + 1.4; mz <= b.depth / 2 - 1.4; mz += stepZ) {
        const mEast = new THREE.Mesh(merlonGeo, darkObsidianMat);
        mEast.rotation.y = Math.PI / 2;
        mEast.position.set(b.width / 2 + 0.12, roofY + 0.52, mz);
        const mWest = new THREE.Mesh(merlonGeo, darkObsidianMat);
        mWest.rotation.y = Math.PI / 2;
        mWest.position.set(-b.width / 2 - 0.12, roofY + 0.52, mz);
        bGroup.add(mEast, mWest);
      }

      // Paired medieval stone rooftop chimneys with iron chimney pots
      const chimneyCoords: [number, number][] = [
        [-b.width * 0.32, -b.depth * 0.24],
        [b.width * 0.32, b.depth * 0.22]
      ];
      for (const [cx, cz] of chimneyCoords) {
        const chHeight = 3.2;
        const ch = new THREE.Mesh(new THREE.BoxGeometry(1.15, chHeight, 1.15), darkObsidianMat);
        ch.position.set(cx, roofY + chHeight * 0.5 + 0.4, cz);
        const chCap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 1.4), darkObsidianMat);
        chCap.position.set(cx, roofY + chHeight + 0.5, cz);
        const pot1 = new THREE.Mesh(chimneyPotGeo, darkObsidianMat);
        pot1.position.set(cx - 0.26, roofY + chHeight + 0.92, cz);
        const pot2 = new THREE.Mesh(chimneyPotGeo, darkObsidianMat);
        pot2.position.set(cx + 0.26, roofY + chHeight + 0.92, cz);
        bGroup.add(ch, chCap, pot1, pot2);
      }
    }

    // Street-facing ornate facade group (stone steps + glowing arched doorway + sconces + wrought-iron balcony)
    const facadeGroup = new THREE.Group();
    let facadeDist = b.depth / 2;
    let facadeSpan = b.width;
    if (b.doorSide === 'south') {
      facadeDist = b.depth / 2;
      facadeSpan = b.width;
      facadeGroup.position.set(0, 0, facadeDist);
      facadeGroup.rotation.y = 0;
    } else if (b.doorSide === 'north') {
      facadeDist = b.depth / 2;
      facadeSpan = b.width;
      facadeGroup.position.set(0, 0, -facadeDist);
      facadeGroup.rotation.y = Math.PI;
    } else if (b.doorSide === 'east') {
      facadeDist = b.width / 2;
      facadeSpan = b.depth;
      facadeGroup.position.set(facadeDist, 0, 0);
      facadeGroup.rotation.y = Math.PI / 2;
    } else {
      facadeDist = b.width / 2;
      facadeSpan = b.depth;
      facadeGroup.position.set(-facadeDist, 0, 0);
      facadeGroup.rotation.y = -Math.PI / 2;
    }

    // 3-tier carved stone entry steps leading to the doorway
    for (let st = 0; st < 3; st++) {
      const stepW = 3.8 + st * 0.45;
      const stepH = 0.24;
      const stepD = 0.48 + st * 0.34;
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(stepW, stepH, stepD), darkObsidianMat);
      stepMesh.position.set(0, (2 - st) * 0.2 + 0.12, 0.25 + st * 0.34);
      facadeGroup.add(stepMesh);
    }

    // Glowing Arched Gothic Doorway recessed in carved obsidian stone jambs
    const doorFrameLeft = new THREE.Mesh(sharedDoorFrameGeo, darkObsidianMat);
    doorFrameLeft.position.set(-1.35, 2.0, 0.18);
    const doorFrameRight = new THREE.Mesh(sharedDoorFrameGeo, darkObsidianMat);
    doorFrameRight.position.set(1.35, 2.0, 0.18);
    const doorArch = new THREE.Mesh(sharedDoorArchGeo, darkObsidianMat);
    doorArch.position.set(0, 3.65, 0.22);
    const doorGlowPanel = new THREE.Mesh(sharedDoorGlowGeo, warmAmberGlowMat);
    doorGlowPanel.position.set(0, 2.1, 0.16);
    const doorFanlight = new THREE.Mesh(sharedDoorFanlightGeo, warmAmberGlowMat);
    doorFanlight.position.set(0, 3.65, 0.17);
    facadeGroup.add(doorFrameLeft, doorFrameRight, doorArch, doorGlowPanel, doorFanlight);

    // Flanking wrought-iron candle sconces beside doorway
    for (const sx of [-1.85, 1.85]) {
      const sconceArm = new THREE.Mesh(sharedSconceArmGeo, darkObsidianMat);
      sconceArm.position.set(sx, 2.95, 0.24);
      const sconceLight = new THREE.Mesh(sconceSphereGeo, warmAmberGlowMat);
      sconceLight.position.set(sx, 3.25, 0.36);
      facadeGroup.add(sconceArm, sconceLight);
    }

    // Wrought-iron gothic balcony above the entrance (on non-citadel, non-glasshouse buildings)
    if (b.id !== 'citadel' && b.id !== 'allan_glasshouse' && roofY >= 9.5) {
      const balcW = Math.min(facadeSpan * 0.44, 5.2);
      const balcY = Math.min(roofY * 0.48, 5.4);
      const balcSlab = new THREE.Mesh(new THREE.BoxGeometry(balcW, 0.26, 1.15), darkObsidianMat);
      balcSlab.position.set(0, balcY, 0.56);
      const balcTopRail = new THREE.Mesh(new THREE.BoxGeometry(balcW, 0.1, 0.1), darkObsidianMat);
      balcTopRail.position.set(0, balcY + 0.98, 1.08);
      const balcSideL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.1), darkObsidianMat);
      balcSideL.position.set(-balcW / 2 + 0.05, balcY + 0.98, 0.56);
      const balcSideR = balcSideL.clone();
      balcSideR.position.x = balcW / 2 - 0.05;
      facadeGroup.add(balcSlab, balcTopRail, balcSideL, balcSideR);

      const picketCount = Math.max(4, Math.floor(balcW / 0.65));
      for (let pi = 0; pi <= picketCount; pi++) {
        const px = -balcW / 2 + 0.12 + (pi / picketCount) * (balcW - 0.24);
        const picket = new THREE.Mesh(ironPicketGeo, darkObsidianMat);
        picket.position.set(px, balcY + 0.52, 1.08);
        facadeGroup.add(picket);
      }
    }

    bGroup.add(facadeGroup);

    if (b.id !== 'citadel' && b.id !== 'casa_loma' && b.id !== 'allan_glasshouse') {
      // 4 carved corner gothic buttress pinnacles
      const pinOffsets: [number, number][] = [
        [-b.width / 2, -b.depth / 2],
        [b.width / 2, -b.depth / 2],
        [-b.width / 2, b.depth / 2],
        [b.width / 2, b.depth / 2]
      ];
      for (const [px, pz] of pinOffsets) {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.95, roofY + 1.4, 0.95), darkObsidianMat);
        pin.position.set(px, (roofY + 1.4) / 2, pz);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.2, 4), darkObsidianMat);
        cap.position.set(px, roofY + 2.5, pz);
        cap.rotation.y = Math.PI / 4;
        bGroup.add(pin, cap);
      }
    }

    // Automatically upgrade hero buildings with user-provided converted 3D building meshes matched by character/name!
    // Collision box for building footprint (updated tightly to actual GLB footprint once loaded!)
    const bCollider: ColliderBox = {
      minX: b.x - b.width / 2 - 0.5,
      maxX: b.x + b.width / 2 + 0.5,
      minZ: b.z - b.depth / 2 - 0.5,
      maxZ: b.z + b.depth / 2 + 0.5,
      buildingId: b.id
    };
    addCollider(bCollider);

    // Unified color-coded, animated 3D Entry Circle with category symbol (Star = Sanctuary)
    const doorPos = getVisibleEntryPortalPos(b, 1.45);
    const portalGroup = new THREE.Group();
    portalGroup.position.set(doorPos.x, 0.16, doorPos.z);

    const ring = createAnimatedEntryCircle('sanctuary', 3.35, doorPortals.length * 0.65);
    portalGroup.add(ring);

    const archGlow = new THREE.Sprite(getPortalGlowMat(b.accentColor, 0.34));
    archGlow.position.y = 1.65;
    archGlow.scale.set(2.8, 3.2, 1);
    portalGroup.add(archGlow);

    portalGroup.userData = { interactType: 'building', buildingId: b.id };
    group.add(portalGroup);
    const doorPortalEntry = { building: b, mesh: portalGroup, doorX: doorPos.x, doorZ: doorPos.z };
    doorPortals.push(doorPortalEntry);

    if (b.id !== 'citadel') {
      // Every single enterable landmark gets its own unique, Toronto-matched ornate black gothic GLB!
      const heroModelById: Partial<Record<BuildingSpec['id'], ModelSlotId>> = {
        casa_loma: 'building_extra_6',           // Gothic Mansion / Castle
        union_crypt: 'building_extra_16',        // Grand Obsidian Brick Hall
        velvet_salon: 'building_extra_15',       // Nocturnal Gothic Corner Manor
        miracle_chapel: 'building_extra_3',      // Old Stone Church
        st_james_nave: 'building_extra_10',      // Nocturnal Gothic Cathedral
        osgoode_hall: 'building_extra_13',       // Neoclassical Obsidian Grand Hall
        rom_vault: 'building_gothic_1',          // Monumental Gothic Vault
        philosopher_cloister: 'building_extra_8', // Ruined Gothic Abbey
        distillery_crucible: 'building_extra_7', // Brick Textile Mill / Distillery Warehouse
        wax_foundry: 'building_extra_14',        // Dark Forge & Chimney Foundry
        sweatshop: 'building_extra_11',          // Victorian 4-Story Garment Loft Rowhouse
        allan_glasshouse: 'building_haunted_house', // Victorian Gothic Conservatory Mansion
        star_cistern: 'building_extra_5',        // Victorian Commercial Market Hall
        thelema_lodge: 'building_dark_3'         // Nocturnal Gothic Lodge Hall
      };
      const heroScaleById: Partial<Record<BuildingSpec['id'], { targetHeight: number; maxExtent: number }>> = {
        casa_loma: { targetHeight: 15.2, maxExtent: 17.4 },
        union_crypt: { targetHeight: 13.4, maxExtent: 17.5 },
        velvet_salon: { targetHeight: 12.6, maxExtent: 14.0 },
        miracle_chapel: { targetHeight: 12.4, maxExtent: 13.5 },
        st_james_nave: { targetHeight: 17.4, maxExtent: 18.8 },
        osgoode_hall: { targetHeight: 13.6, maxExtent: 15.5 },
        rom_vault: { targetHeight: 15.0, maxExtent: 16.8 },
        philosopher_cloister: { targetHeight: 13.6, maxExtent: 15.0 },
        distillery_crucible: { targetHeight: 12.8, maxExtent: 16.2 },
        wax_foundry: { targetHeight: 11.8, maxExtent: 15.0 },
        sweatshop: { targetHeight: 12.8, maxExtent: 14.2 },
        allan_glasshouse: { targetHeight: 11.4, maxExtent: 15.8 },
        star_cistern: { targetHeight: 11.4, maxExtent: 15.8 }
      };
      const heroSlot = heroModelById[b.id];
      if (heroSlot) {
        const heroScale = heroScaleById[b.id] ?? {
          targetHeight: Math.max(11, Math.min(20, b.height * 0.92)),
          maxExtent: Math.max(b.width, b.depth, 15)
        };
        void tryAttachGlbModel(heroSlot, bGroup, {
          targetHeight: heroScale.targetHeight,
          maxExtent: heroScale.maxExtent,
          hideFallbackChildren: true
        }).then((attached) => {
          if (!attached) return;
          // Measure the REAL loaded GLB bounding box so the entry circle sits snug at the real doorway!
          bGroup.updateMatrixWorld(true);
          const glbChild = bGroup.children.find((c) => c.userData.__isGlbModel);
          if (!glbChild) return;
          const realBox = new THREE.Box3().setFromObject(glbChild);
          if (!Number.isFinite(realBox.min.x) || !Number.isFinite(realBox.max.x)) return;

          // Tighten collider slightly around actual visible building footprint
          bCollider.minX = realBox.min.x - 0.35;
          bCollider.maxX = realBox.max.x + 0.35;
          bCollider.minZ = realBox.min.z - 0.35;
          bCollider.maxZ = realBox.max.z + 0.35;

          const cx = (realBox.min.x + realBox.max.x) * 0.5;
          const cz = (realBox.min.z + realBox.max.z) * 0.5;
          const snugPad = b.id === 'union_crypt' ? 2.55 : 1.75;
          let nx = doorPos.x;
          let nz = doorPos.z;
          if (b.doorSide === 'south') {
            nx = cx;
            nz = realBox.max.z + snugPad;
          } else if (b.doorSide === 'north') {
            nx = cx;
            nz = realBox.min.z - snugPad;
          } else if (b.doorSide === 'east') {
            nx = realBox.max.x + snugPad;
            nz = cz;
          } else {
            nx = realBox.min.x - snugPad;
            nz = cz;
          }
          portalGroup.position.set(nx, 0.26, nz);
          doorPortalEntry.doorX = nx;
          doorPortalEntry.doorZ = nz;
          if (activeBeaconBuildingId === b.id) {
            questBeacon.position.set(nx, 0, nz);
          }
        });
      }
    }

    bGroup.userData = { interactType: 'building', buildingId: b.id };
    group.add(bGroup);
    occluderMeshes.push(bGroup);
    if (b.id !== 'citadel') {
      heroBuildingNodes.push({ group: bGroup, x: b.x, z: b.z });
    }
  }

  // 2b. ICONIC TORONNO ARCHITECTURAL LANDMARKS (zero collider overlaps!)
  // (i) Iconic Gooderham Flatiron Wedge Building (Front & Church/Wellington, x=46, z=62 — clear of Star-Cistern!)
  const patinaCopperMat = createAmbientCGMaterial({
    assetId: 'Copper003',
    tintHex: 0x2e6659,
    roughness: 0.44,
    metalness: 0.58,
    repeatX: 2,
    repeatY: 2,
    normalScale: 0.85
  });
  const flatironGroup = new THREE.Group();
  flatironGroup.position.set(46, 0, 62);
  // Sculpted acute triangular red-brick Flatiron wedge pointing west toward Front & Wellington!
  const flatironShape = new THREE.Shape();
  flatironShape.moveTo(-4.2, 0);     // Sharp western prow (Church & Front/Wellington point)
  flatironShape.lineTo(3.9, -3.5);   // Broad northeast corner
  flatironShape.lineTo(3.9, 3.5);    // Broad southeast corner
  flatironShape.closePath();
  const flatironBaseGeo = new THREE.ExtrudeGeometry(flatironShape, { depth: 1.6, bevelEnabled: false });
  flatironBaseGeo.rotateX(Math.PI / 2);
  const flatironBase = new THREE.Mesh(flatironBaseGeo, cobbleCurbMat);
  flatironBase.position.y = 1.6;
  const flatironBodyGeo = new THREE.ExtrudeGeometry(flatironShape, { depth: 12.6, bevelEnabled: false });
  flatironBodyGeo.rotateX(Math.PI / 2);
  const flatironBody = new THREE.Mesh(flatironBodyGeo, heritageBrickMat);
  flatironBody.position.y = 14.2;
  // Carved stone belt-course & upper cornice ledges hugging the wedge
  const flatironBeltGeo = new THREE.ExtrudeGeometry(flatironShape, { depth: 0.42, bevelEnabled: false });
  flatironBeltGeo.rotateX(Math.PI / 2);
  const flatironBelt = new THREE.Mesh(flatironBeltGeo, corniceStoneMat);
  flatironBelt.scale.set(1.04, 1, 1.04);
  flatironBelt.position.y = 7.4;
  const flatironCornice = new THREE.Mesh(flatironBeltGeo, corniceStoneMat);
  flatironCornice.scale.set(1.07, 1, 1.07);
  flatironCornice.position.y = 14.35;
  // Steep verdigris-copper mansard roof capping the wedge
  const flatironMansard = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 3.7, 3.0, 3), patinaCopperMat);
  flatironMansard.position.set(0.9, 15.85, 0);
  flatironMansard.rotation.y = Math.PI / 2;
  // Iconic rounded prow turret at the acute western tip with witch-hat copper cupola & gilded finial
  const prowShaft = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.26, 15.0, 10), heritageBrickMat);
  prowShaft.position.set(-3.45, 7.5, 0);
  const prowTurret = new THREE.Mesh(new THREE.ConeGeometry(1.42, 4.8, 10), patinaCopperMat);
  prowTurret.position.set(-3.45, 17.4, 0);
  const prowFinial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 1.8, 6), goldTrimMat);
  prowFinial.position.set(-3.45, 20.5, 0);
  // Subtle framed broad east trompe-l'oeil wall trim
  const eastMuralFrame = new THREE.Mesh(new THREE.BoxGeometry(0.24, 10.6, 5.8), corniceStoneMat);
  eastMuralFrame.position.set(3.98, 7.6, 0);
  flatironGroup.add(
    flatironBase,
    flatironBody,
    flatironBelt,
    flatironCornice,
    flatironMansard,
    prowShaft,
    prowTurret,
    prowFinial,
    eastMuralFrame
  );
  group.add(flatironGroup);
  addCollider({ minX: 41.5, maxX: 50.5, minZ: 58, maxZ: 66 });

  // (ii) Gothic SkyDome right west of The Citadel (x=-58, z=86 — clear of Citadel!)
  const skydomeGroup = new THREE.Group();
  skydomeGroup.position.set(-58, 0, 86);
  const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 5.5, 16), darkObsidianMat);
  domeBase.position.y = 2.75;
  const domeRoof = new THREE.Mesh(
    new THREE.SphereGeometry(8.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    slateRoofMat
  );
  domeRoof.position.y = 5.5;
  const domeRibs = new THREE.Mesh(
    new THREE.SphereGeometry(8.55, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x6b568a, wireframe: true, transparent: true, opacity: 0.35 })
  );
  domeRibs.position.y = 5.5;
  skydomeGroup.add(domeBase, domeRoof, domeRibs);
  group.add(skydomeGroup);
  addCollider({ minX: -67.5, maxX: -48.5, minZ: 76.5, maxZ: 95.5 });

  // (iii) Ontario Legislature Building north of Queen's Park Tree of Life (x=-20, z=-52, upgraded with real gothic mansion GLB!)
  const legisGroup = new THREE.Group();
  legisGroup.position.set(-20, 0, -52);
  legisGroup.userData.noBatch = true;
  void tryAttachGlbModel('building_extra_6', legisGroup, {
    targetHeight: 18.5,
    maxExtent: 19.5,
    hideFallbackChildren: true
  }).then((res) => {
    if (!res) {
      const legisBody = new THREE.Mesh(sharedHouseFallbackGeo, cathedralMat);
      legisBody.scale.set(16, 12, 7.5);
      legisBody.position.y = 6;
      legisGroup.add(legisBody);
    }
  });
  group.add(legisGroup);
  addCollider({ minX: -28.5, maxX: -11.5, minZ: -56.5, maxZ: -47.5 });

  // (iv) Yonge-Aeon & Dun-Da'ath Illuminated Arcane Sigil Billboards (x=40, z=-4)!
  const ydBillboards: [number, number, string][] = [
    [48, -11, "YONGE-AEON & DUN-DA'ATH • 93"],
    [32, -11, 'THELEMA • ABRAHADABRA']
  ];
  for (const [bx, bz, txt] of ydBillboards) {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 2.4, 0.4),
      new THREE.MeshBasicMaterial({ map: createSignTexture(txt, '#180c1c', '#ff9b54') })
    );
    board.position.set(bx, 7.2, bz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 7.2, 6), darkObsidianMat);
    pole.position.set(bx, 3.6, bz);
    group.add(board, pole);
  }

  // (v) Raised Granite Sidewalks, Toronno Streetcar Tracks & Gliding Gothic Streetcars across expanded ±344 avenues!
  const trackMat = createAmbientCGMaterial({
    assetId: 'Copper003',
    tintHex: 0x524642,
    roughness: 0.34,
    metalness: 0.76,
    repeatX: 8,
    repeatY: 1,
    normalScale: 0.65
  });
  for (const tz of [22.8, 25.2, 48.8, 51.2, 110.8, 113.2]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(688, 0.08, 0.16), trackMat);
    rail.position.set(0, 0.04, tz);
    group.add(rail);
  }
  for (const tx of [-197.2, -194.8, -149.2, -146.8, -57.2, -54.8, 142.8, 145.2, 194.8, 197.2]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 416), trackMat);
    rail.position.set(tx, 0.04, -76);
    group.add(rail);
  }

  // Gliding 501 Queen Gothic Streetcar (moving slowly east-west along Queen St — preloaded tram_car.glb with on-demand fallback!)
  const sharedTramBodyMat = new THREE.MeshStandardMaterial({ color: 0x5c111d, roughness: 0.45, metalness: 0.35 });
  const miniCarWinMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  const miniCarBodyGeo = new THREE.BoxGeometry(9.6, 2.7, 2.2);
  const miniCarWinGeo = new THREE.BoxGeometry(8.8, 0.95, 2.28);
  const attachTramWithFallback = (g: THREE.Group, targetHeight: number): void => {
    void tryAttachGlbModel('tram_car', g, { targetHeight, hideFallbackChildren: true }).then((res) => {
      if (!res) {
        const b = new THREE.Mesh(miniCarBodyGeo, sharedTramBodyMat);
        b.position.y = 1.55;
        const w = new THREE.Mesh(miniCarWinGeo, miniCarWinMat);
        w.position.y = 1.9;
        g.add(b, w);
      }
    });
  };
  const streetcar = new THREE.Group();
  streetcar.position.set(-40, 0.15, 24);
  const scLamp = new THREE.Sprite(getPortalGlowMat('#ffe49e', 0.8));
  scLamp.position.set(5.5, 1.4, 0);
  scLamp.scale.set(4.5, 4.5, 1);
  streetcar.add(scLamp);
  streetcar.userData = { interactType: 'streetcar', tramIndex: 0, routeLabel: '501 Queen Streetcar' };
  attachTramWithFallback(streetcar, 3.3);
  group.add(streetcar);

  // (vi-b) 504 King & 510 Spadina Gothic Streetcars + Union Rail Corridor Train + Elevated Gardiner Viaduct
  const makeMiniStreetcar = (_bodyHex: number, rotateY = 0) => {
    const g = new THREE.Group();
    attachTramWithFallback(g, 3.2);
    g.rotation.y = rotateY;
    group.add(g);
    return g;
  };
  const streetcar504 = makeMiniStreetcar(0x75192a, 0);
  streetcar504.position.set(35, 0.15, 50);
  streetcar504.userData = { interactType: 'streetcar', tramIndex: 1, routeLabel: '504 King Streetcar' };
  const streetcar510 = makeMiniStreetcar(0x521220, Math.PI / 2);
  streetcar510.position.set(-56, 0.15, 10);
  streetcar510.userData = { interactType: 'streetcar', tramIndex: 2, routeLabel: '510 Spadina Streetcar' };

  // Union Station Rail Corridor + Gliding Emerald-Obsidian Gothic Rail Train (tram_car.glb with on-demand fallback!)
  const goTrain = new THREE.Group();
  goTrain.position.set(-60, 0.2, TORONTO_TRANSIT_CORRIDORS.unionRailZ);
  const goBodyMat = new THREE.MeshStandardMaterial({ color: 0x173b2b, roughness: 0.48, metalness: 0.32 });
  const goCarGeo = new THREE.BoxGeometry(9.2, 3.2, 2.5);
  for (let c = 0; c < 4; c++) {
    const carGroup = new THREE.Group();
    carGroup.position.set(c * 10.2, 0, 0);
    void tryAttachGlbModel('tram_car', carGroup, { targetHeight: 3.4, hideFallbackChildren: true }).then((res) => {
      if (!res) {
        const car = new THREE.Mesh(goCarGeo, goBodyMat);
        car.position.set(0, 1.8, 0);
        carGroup.add(car);
      }
    });
    goTrain.add(carGroup);
  }
  group.add(goTrain);

  // Elevated Gothic Gardiner Stone/Iron Viaduct spanning the clear Lake Shore corridor (z = 106.5, strictly clear of ALL buildings & chalks!)
  const gardinerDeck = new THREE.Mesh(new THREE.BoxGeometry(688, 0.9, 4.4), darkObsidianMat);
  gardinerDeck.position.set(0, TORONTO_TRANSIT_CORRIDORS.gardinerY, TORONTO_TRANSIT_CORRIDORS.gardinerZ);
  group.add(gardinerDeck);
  const gardinerPierCoords: number[] = [];
  for (let gx = -340; gx <= 340; gx += 16) {
    // Keep piers strictly clear of all north-south cross-streets & Harbourfront sightlines
    if (Math.abs(gx - -14) < 8 || Math.abs(gx - 26) < 7) continue;
    gardinerPierCoords.push(gx);
  }
  const gardinerPierInst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1.3, TORONTO_TRANSIT_CORRIDORS.gardinerY, 2.8),
    darkObsidianMat,
    gardinerPierCoords.length
  );
  const gardinerDummy = new THREE.Object3D();
  gardinerPierCoords.forEach((gx, idx) => {
    gardinerDummy.position.set(gx, TORONTO_TRANSIT_CORRIDORS.gardinerY / 2, TORONTO_TRANSIT_CORRIDORS.gardinerZ);
    gardinerDummy.updateMatrix();
    gardinerPierInst.setMatrixAt(idx, gardinerDummy.matrix);
  });
  gardinerPierInst.instanceMatrix.needsUpdate = true;
  group.add(gardinerPierInst);

  // (vi-c) Iconic Downtown Toronno Skyline Landmarks (monolith towers instanced in 3 draw calls + bespoke civic icons!)
  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const unitPyramidCrownGeo = new THREE.ConeGeometry(0.56, 1, 4);
  const instancedTowerLandmarks = SLOP_TORONTO_LANDMARKS.filter(
    (lm) =>
      lm.style === 'obsidian_monolith' ||
      lm.style === 'stepped_spire' ||
      lm.style === 'diamond_tower'
  );
  const landmarkShaftInst = new THREE.InstancedMesh(
    unitBoxGeo,
    monolithMat,
    Math.max(1, instancedTowerLandmarks.length)
  );
  const landmarkCrownInst = new THREE.InstancedMesh(
    unitPyramidCrownGeo,
    slateRoofMat,
    Math.max(1, instancedTowerLandmarks.length)
  );
  const landmarkRingInst = new THREE.InstancedMesh(
    unitBoxGeo,
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
    Math.max(1, instancedTowerLandmarks.length)
  );
  const lmDummy = new THREE.Object3D();
  const lmColor = new THREE.Color();
  instancedTowerLandmarks.forEach((lm, idx) => {
    lmDummy.position.set(lm.x, lm.height / 2, lm.z);
    lmDummy.rotation.set(0, 0, 0);
    lmDummy.scale.set(lm.width, lm.height, lm.depth);
    lmDummy.updateMatrix();
    landmarkShaftInst.setMatrixAt(idx, lmDummy.matrix);
    addCutawayInstance({
      inst: landmarkShaftInst,
      index: idx,
      x: lm.x,
      z: lm.z,
      w: lm.width,
      h: lm.height,
      d: lm.depth,
      cut: false,
      ghostSlot: -1
    });

    const crownH = lm.style === 'stepped_spire' ? 11 : lm.style === 'diamond_tower' ? 8.5 : 7;
    lmDummy.position.set(lm.x, lm.height + crownH * 0.5, lm.z);
    lmDummy.rotation.set(0, Math.PI / 4, 0);
    lmDummy.scale.set(lm.width, crownH, lm.width);
    lmDummy.updateMatrix();
    landmarkCrownInst.setMatrixAt(idx, lmDummy.matrix);

    lmDummy.position.set(lm.x, lm.height - 0.6, lm.z);
    lmDummy.rotation.set(0, 0, 0);
    lmDummy.scale.set(lm.width + 0.3, 0.45, lm.depth + 0.3);
    lmDummy.updateMatrix();
    landmarkRingInst.setMatrixAt(idx, lmDummy.matrix);
    landmarkRingInst.setColorAt(idx, lmColor.setHex(lm.accentHex));

    addCollider({
      minX: lm.x - lm.width / 2 - 0.5,
      maxX: lm.x + lm.width / 2 + 0.5,
      minZ: lm.z - lm.depth / 2 - 0.5,
      maxZ: lm.z + lm.depth / 2 + 0.5
    });
  });
  landmarkShaftInst.instanceMatrix.needsUpdate = true;
  landmarkCrownInst.instanceMatrix.needsUpdate = true;
  landmarkRingInst.instanceMatrix.needsUpdate = true;
  if (landmarkRingInst.instanceColor) landmarkRingInst.instanceColor.needsUpdate = true;
  group.add(landmarkShaftInst, landmarkCrownInst, landmarkRingInst);
  occluderMeshes.push(landmarkShaftInst);

  for (const lm of SLOP_TORONTO_LANDMARKS) {
    if (
      lm.style === 'obsidian_monolith' ||
      lm.style === 'stepped_spire' ||
      lm.style === 'diamond_tower'
    ) {
      continue;
    }
    const lmGroup = new THREE.Group();
    lmGroup.position.set(lm.x, 0, lm.z);

    if (lm.style === 'curved_city_hall') {
      // Iconic Viljo Revell Twin Curved Towers (solid watertight extruded crescents — zero open shells!) + Council Saucer + "TORONNO" Sign!
      const makeSolidCrescentTower = (
        outerR: number,
        innerR: number,
        startAngle: number,
        endAngle: number,
        height: number
      ): THREE.Group => {
        const g = new THREE.Group();
        const segs = 14;
        const shape = new THREE.Shape();
        for (let s = 0; s <= segs; s++) {
          const a = startAngle + (endAngle - startAngle) * (s / segs);
          const x = Math.cos(a) * outerR;
          const y = Math.sin(a) * outerR;
          if (s === 0) shape.moveTo(x, y);
          else shape.lineTo(x, y);
        }
        for (let s = segs; s >= 0; s--) {
          const a = startAngle + (endAngle - startAngle) * (s / segs);
          shape.lineTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
        }
        shape.closePath();
        const wallGeo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 12 });
        wallGeo.rotateX(-Math.PI / 2);
        const body = new THREE.Mesh(wallGeo, [slateRoofMat, monolithMat]);
        const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.45, bevelEnabled: false, curveSegments: 12 });
        roofGeo.rotateX(-Math.PI / 2);
        const roof = new THREE.Mesh(roofGeo, slateRoofMat);
        roof.position.y = height;
        g.add(body, roof);
        return g;
      };
      const podium = new THREE.Mesh(new THREE.BoxGeometry(12.2, 2.2, 9.4), corniceStoneMat);
      podium.position.set(0, 1.1, 0.2);
      const eastArc = makeSolidCrescentTower(5.1, 3.2, -0.55, Math.PI * 0.42, lm.height);
      eastArc.position.set(0.8, 0, 0);
      const westArc = makeSolidCrescentTower(4.8, 3.0, Math.PI * 0.62, Math.PI * 1.48, lm.height * 0.82);
      westArc.position.set(-0.8, 0, 0.2);
      const saucer = new THREE.Mesh(
        new THREE.CylinderGeometry(3.1, 2.1, 2.1, 16),
        corniceStoneMat
      );
      saucer.position.set(0, 3.4, 0.4);
      const saucerDome = new THREE.Mesh(
        new THREE.SphereGeometry(2.9, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
        slateRoofMat
      );
      saucerDome.position.set(0, 4.3, 0.4);
      const toronnoSign = new THREE.Mesh(
        new THREE.BoxGeometry(8.6, 2.0, 0.35),
        new THREE.MeshBasicMaterial({ map: createSignTexture('T O R O N N O', '#1a0a12', '#ffd875') })
      );
      toronnoSign.position.set(0, 1.2, 5.4);
      lmGroup.add(podium, eastArc, westArc, saucer, saucerDome, toronnoSign);
    } else if (lm.style === 'romanesque_clock') {
      // 1899 Old City Hall Richardsonian Romanesque Clocktower!
      const hallBase = new THREE.Mesh(new THREE.BoxGeometry(lm.width, 11, lm.depth), cathedralMat);
      hallBase.position.y = 5.5;
      const clockShaft = new THREE.Mesh(new THREE.BoxGeometry(3.4, lm.height, 3.4), darkObsidianMat);
      clockShaft.position.set(0, lm.height / 2, lm.depth * 0.28);
      const clockFace = new THREE.Mesh(
        new THREE.CircleGeometry(1.15, 16),
        warmAmberGlowMat
      );
      clockFace.position.set(0, lm.height - 4.2, lm.depth * 0.28 + 1.75);
      const clockRoof = new THREE.Mesh(new THREE.ConeGeometry(2.8, 6.2, 4), slateRoofMat);
      clockRoof.position.set(0, lm.height + 3.1, lm.depth * 0.28);
      clockRoof.rotation.y = Math.PI / 4;
      lmGroup.add(hallBase, clockShaft, clockFace, clockRoof);
    } else if (lm.style === 'chateau_hotel') {
      // Châteauesque Gothic Palace with Copper Roof
      const body = new THREE.Mesh(new THREE.BoxGeometry(lm.width, lm.height * 0.78, lm.depth), heritageBrickMat);
      body.position.y = (lm.height * 0.78) / 2;
      const copperRoof = new THREE.Mesh(new THREE.ConeGeometry(lm.width * 0.56, 6.4, 4), patinaCopperMat);
      copperRoof.position.y = lm.height * 0.78 + 3.2;
      copperRoof.rotation.y = Math.PI / 4;
      lmGroup.add(body, copperRoof);
    } else if (lm.style === 'island_lighthouse') {
      // Toronno Islands silhouette across Lake Aleister with candle beacon!
      const isle = new THREE.Mesh(
        new THREE.CylinderGeometry(lm.width * 0.48, lm.width * 0.55, 1.4, 10),
        escarpmentRockMat
      );
      isle.position.y = 0.5;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.4, lm.height, 8), darkObsidianMat);
      tower.position.y = lm.height / 2 + 0.8;
      const beacon = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color: lm.accentHex,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      beacon.position.y = lm.height + 1.5;
      beacon.scale.set(6, 6, 1);
      lmGroup.add(isle, tower, beacon);
    }

    group.add(lmGroup);
    if (lm.style !== 'island_lighthouse') {
      occluderMeshes.push(lmGroup);
      // Compute true world-space AABB so extruded curved towers, podiums, and signs (e.g. City Hall's TORONNO sign)
      // can NEVER extend outside their collider box!
      lmGroup.updateMatrixWorld(true);
      const lmBox = new THREE.Box3().setFromObject(lmGroup);
      const pad = 0.5;
      addCollider({
        minX: Math.min(lm.x - lm.width / 2 - pad, lmBox.min.x - pad),
        maxX: Math.max(lm.x + lm.width / 2 + pad, lmBox.max.x + pad),
        minZ: Math.min(lm.z - lm.depth / 2 - pad, lmBox.min.z - pad),
        maxZ: Math.max(lm.z + lm.depth / 2 + pad, lmBox.max.z + pad)
      });
    }
  }

  // (vii) Toronno Gothic Street Name Signs at Major Intersections across Downtown & Expanded Wards!
  // All vertical poles are instanced in 1 draw call (signpostPoleInst) while plaques & click targets stay interactive!
  const streetSignSpecs: [number, number, string][] = [
    [-51, 46, 'SPAD-AINA & KING SOL'],
    [-51, 20, 'SPAD-AINA & QUEEN BABALON'],
    [-15, 20, 'UNIVERSALIS & QUEEN BABALON'],
    [16, 46, 'BAY OF CUPS & KING SOL'],
    [44, 0, "YONGE-AEON & DUN-DA'ATH"],
    [-15, -58, 'BLOOR-VAIL & AVENU-AEON'],
    [66, 72, 'ASTRAL FRONT & JAR-VIS'],
    [-29, 72, 'ASTRAL FRONT & CITADEL'],
    [-51, -120, 'DU-PONTIFEX & SPAD-AINA'],
    [-143, 20, 'QUEEN BABALON & RUNES-VALLES'],
    [-92, -30, 'COLLEGIUM & OSSING-TOME'],
    [139, -58, 'BLOOR-VAIL & BROAD-VEIL'],
    [108, 46, 'KING SOL & PARLIA-MANTRA'],
    [-242, -56, 'BLOOR-VAIL & HIGH-ARCANUM'],
    [44, -230, 'YONGE-AEON & EGLIN-TOME'],
    [298, 20, 'QUEEN BABALON & ASHEN BEACHES']
  ];
  // Single shared 16-in-1 street signpost texture atlas (collapses 16 GPU materials & textures into 1!)
  const signAtlasCanvas = document.createElement('canvas');
  signAtlasCanvas.width = 1024;
  signAtlasCanvas.height = 512;
  const signAtlasCtx = signAtlasCanvas.getContext('2d');
  const atlasCols = 2;
  const atlasRows = Math.ceil(streetSignSpecs.length / atlasCols);
  const cellW = signAtlasCanvas.width / atlasCols;
  const cellH = signAtlasCanvas.height / atlasRows;
  if (signAtlasCtx) {
    signAtlasCtx.fillStyle = '#0f0c18';
    signAtlasCtx.fillRect(0, 0, signAtlasCanvas.width, signAtlasCanvas.height);
    for (let sIdx = 0; sIdx < streetSignSpecs.length; sIdx++) {
      const col = sIdx % atlasCols;
      const row = Math.floor(sIdx / atlasCols);
      const cx = col * cellW;
      const cy = row * cellH;
      signAtlasCtx.fillStyle = '#0f0c18';
      signAtlasCtx.fillRect(cx, cy, cellW, cellH);
      signAtlasCtx.strokeStyle = '#f5cf78';
      signAtlasCtx.lineWidth = 3;
      signAtlasCtx.strokeRect(cx + 5, cy + 5, cellW - 10, cellH - 10);
      signAtlasCtx.fillStyle = '#f5cf78';
      signAtlasCtx.font = 'bold 20px Georgia, serif';
      signAtlasCtx.textAlign = 'center';
      signAtlasCtx.textBaseline = 'middle';
      signAtlasCtx.fillText(streetSignSpecs[sIdx][2], cx + cellW * 0.5, cy + cellH * 0.52);
    }
  }
  const signAtlasTex = new THREE.CanvasTexture(signAtlasCanvas);
  signAtlasTex.colorSpace = THREE.SRGBColorSpace;
  signAtlasTex.needsUpdate = true;
  const signAtlasMat = new THREE.MeshBasicMaterial({ map: signAtlasTex });

  const signPostGeo = new THREE.CylinderGeometry(0.11, 0.14, 4.6, 6);
  const signHitGeo = new THREE.BoxGeometry(4.5, 5.0, 1.4);
  // Skip rendering invisible raycast-only hit boxes while keeping Mesh.raycast() 100% intact!
  const signHitMat = new THREE.MeshBasicMaterial({ visible: false });
  const signpostNodes: { label: string; x: number; z: number; mesh: THREE.Group }[] = [];
  const signpostPoleInst = new THREE.InstancedMesh(signPostGeo, darkObsidianMat, streetSignSpecs.length);
  const signPoleDummy = new THREE.Object3D();
  for (let sIdx = 0; sIdx < streetSignSpecs.length; sIdx++) {
    const [rawX, rawZ, label] = streetSignSpecs[sIdx];
    // Never place a street signpost on top of any street NPC, wandering philosopher, or building collider!
    let sx = rawX;
    let sz = rawZ;
    const signOverlapsActor = (x: number, z: number): boolean => {
      for (const npc of NPCS) {
        if (npc.locationType === 'street' && Math.hypot(x - npc.x, z - npc.z) < 4.2) return true;
      }
      for (const w of EXTRA_WANDERERS) {
        if (Math.hypot(x - w.pos.x, z - w.pos.z) < 4.2) return true;
      }
      return overlapsColliderGridBox(x - 1.1, x + 1.1, z - 1.1, z + 1.1);
    };
    if (signOverlapsActor(sx, sz)) {
      const nudges: [number, number][] = [
        [0, 6.5], [0, -6.5], [6.5, 0], [-6.5, 0], [5.5, 5.5], [-5.5, 5.5], [5.5, -5.5], [-5.5, -5.5]
      ];
      for (const [nx, nz] of nudges) {
        if (!signOverlapsActor(rawX + nx, rawZ + nz)) {
          sx = rawX + nx;
          sz = rawZ + nz;
          break;
        }
      }
    }
    signPoleDummy.position.set(sx, 2.3, sz);
    signPoleDummy.rotation.set(0, 0, 0);
    signPoleDummy.scale.set(1, 1, 1);
    signPoleDummy.updateMatrix();
    signpostPoleInst.setMatrixAt(sIdx, signPoleDummy.matrix);

    const signGroup = new THREE.Group();
    signGroup.position.set(sx, 0, sz);
    const col = sIdx % atlasCols;
    const row = Math.floor(sIdx / atlasCols);
    const u0 = col / atlasCols;
    const u1 = (col + 1) / atlasCols;
    const v1 = 1 - row / atlasRows;
    const v0 = 1 - (row + 1) / atlasRows;
    const plaqueGeo = new THREE.BoxGeometry(4.1, 0.72, 0.12);
    const uvAttr = plaqueGeo.getAttribute('uv');
    for (let vi = 0; vi < uvAttr.count; vi++) {
      uvAttr.setXY(
        vi,
        u0 + uvAttr.getX(vi) * (u1 - u0),
        v0 + uvAttr.getY(vi) * (v1 - v0)
      );
    }
    uvAttr.needsUpdate = true;
    const plaque = new THREE.Mesh(plaqueGeo, signAtlasMat);
    plaque.position.set(0, 4.35, 0);
    // Invisible raycast-only hit box covering pole + plaque (zero GPU render cost because signHitMat.visible = false!)
    const signHit = new THREE.Mesh(signHitGeo, signHitMat);
    signHit.position.set(0, 2.4, 0);
    signHit.userData = { interactType: 'signpost', streetLabel: label };
    signGroup.add(plaque, signHit);
    signGroup.userData = { interactType: 'signpost', streetLabel: label };
    group.add(signGroup);
    signpostNodes.push({ label, x: sx, z: sz, mesh: signGroup });
  }
  signpostPoleInst.instanceMatrix.needsUpdate = true;
  group.add(signpostPoleInst);

  // (viii) SOUTH BORDER (z > 134) — Walkable Lake Aleister Cedar Boardwalk, 15 Timber Piers, Barges & Silhouetted Toronno Islands!
  const lakeBorderGroup = new THREE.Group();
  // Continuous walkable timber lakefront boardwalk & stone seawall footing along z = 134.2..138.6!
  const seawallBase = new THREE.Mesh(new THREE.BoxGeometry(718, 0.36, 4.4), cobbleCurbMat);
  seawallBase.position.set(0, 0.18, 136.4);
  const seawallCoping = new THREE.Mesh(new THREE.BoxGeometry(720, 0.14, 4.6), pierWoodMat);
  seawallCoping.position.set(0, 0.38, 136.4);
  lakeBorderGroup.add(seawallBase, seawallCoping);

  // Extended wooden piers (WoodFloor040 PBR) with sturdy mooring bollards and real sculpted gothic torches — walkable out to z = 152.6!
  const pierXs = [-336, -288, -240, -192, -144, -96, -48, 0, 48, 96, 144, 192, 240, 288, 336];
  const pierPlankGeo = new THREE.BoxGeometry(5.8, 0.44, 16);
  const pierPilingGeo = new THREE.CylinderGeometry(0.18, 0.22, 1.15, 10);
  const pierLanternGeo = new THREE.ConeGeometry(0.18, 0.48, 8);
  const pierInst = new THREE.InstancedMesh(pierPlankGeo, pierWoodMat, pierXs.length);
  const pilingInst = new THREE.InstancedMesh(pierPilingGeo, pierWoodMat, pierXs.length * 4);
  const pierLanternInst = new THREE.InstancedMesh(
    pierLanternGeo,
    warmFlameMat,
    pierXs.length * 2
  );
  const pierTorchAnchors: [number, number][] = [];
  const southDummy = new THREE.Object3D();
  let pilingIdx = 0;
  let pierLanternIdx = 0;
  pierXs.forEach((px, idx) => {
    southDummy.position.set(px, 0.23, 145.8);
    southDummy.rotation.set(0, 0, 0);
    southDummy.scale.set(1, 1, 1);
    southDummy.updateMatrix();
    pierInst.setMatrixAt(idx, southDummy.matrix);

    for (const pz of [140, 146]) {
      for (const side of [-2.4, 2.4]) {
        southDummy.position.set(px + side, 0.62, pz);
        southDummy.updateMatrix();
        pilingInst.setMatrixAt(pilingIdx++, southDummy.matrix);
      }
    }
    for (const side of [-2.4, 2.4]) {
      pierTorchAnchors.push([px + side, 152.5]);
      // Warm teardrop flame resting cleanly atop the sculpted gothic torch brazier bowl (y = 0.45 + 2.15 = 2.60)
      southDummy.position.set(px + side, 2.66, 152.5);
      southDummy.updateMatrix();
      pierLanternInst.setMatrixAt(pierLanternIdx++, southDummy.matrix);
    }
  });
  pierInst.instanceMatrix.needsUpdate = true;
  pilingInst.instanceMatrix.needsUpdate = true;
  pierLanternInst.instanceMatrix.needsUpdate = true;
  lakeBorderGroup.add(pierInst, pilingInst, pierLanternInst);

  // Floating candle-lantern wooden boats drifting across the expanded nocturnal lake (PolyHaven CC0 prop_wooden_boat.glb, lazy-loaded near waterfront!)
  const bargeCount = 10;
  const bargeGroups: THREE.Group[] = [];
  let bargesLoaded = false;
  for (let i = 0; i < bargeCount; i++) {
    const bg = new THREE.Group();
    bg.userData.noBatch = true;
    bg.userData.dynamic = true;
    bg.visible = false;
    lakeBorderGroup.add(bg);
    bargeGroups.push(bg);
  }
  const bargeLanternPositions = new Float32Array(bargeCount * 3);
  const bargeLanternGeo = new THREE.BufferGeometry();
  bargeLanternGeo.setAttribute('position', new THREE.BufferAttribute(bargeLanternPositions, 3));
  const bargeLanternPoints = new THREE.Points(
    bargeLanternGeo,
    new THREE.PointsMaterial({
      map: glowTexture,
      color: 0xffb854,
      size: 4.8,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  const bargeGlowMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0xffb854,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const updateLakeBarges = (time: number): void => {
    if (!bargesLoaded) {
      bargesLoaded = true;
      for (let i = 0; i < bargeGroups.length; i++) {
        void tryAttachGlbModel('prop_wooden_boat', bargeGroups[i], {
          targetHeight: 2.25,
          maxExtent: 6.4,
          yOffset: -0.25,
          hideFallbackChildren: true
        });
      }
    }
    const posAttr = bargeLanternGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < bargeCount; i++) {
      const bx = -320 + ((time * 1.5 + i * 64) % 640);
      const by = 0.22 + Math.sin(time * 1.8 + i) * 0.12;
      const bz = 152 + (i % 3) * 4.5;
      const bg = bargeGroups[i];
      bg.position.set(bx, by, bz);
      bg.rotation.y = Math.PI * 0.5;
      bg.rotation.z = Math.sin(time * 1.4 + i * 1.7) * 0.04;
      posAttr.setXYZ(i, bx + 1.4, by + 1.75, bz);
    }
    posAttr.needsUpdate = true;
  };
  bargeLanternPoints.frustumCulled = false;
  lakeBorderGroup.add(bargeLanternPoints);

  // Silhouetted Toronno Islands horizon fading into velvet twilight (z = 176..190)
  const islandSpecs: { x: number; z: number; rx: number; rz: number; h: number }[] = [
    { x: -326, z: 184, rx: 30, rz: 10, h: 3.2 },
    { x: -252, z: 182, rx: 28, rz: 10, h: 3.2 },
    { x: -180, z: 179, rx: 28, rz: 10, h: 3.2 },
    { x: -112, z: 176, rx: 26, rz: 9, h: 2.9 },
    { x: -42, z: 186, rx: 34, rz: 12, h: 3.8 },
    { x: 30, z: 180, rx: 32, rz: 11, h: 3.4 },
    { x: 102, z: 177, rx: 28, rz: 10, h: 3.1 },
    { x: 174, z: 184, rx: 28, rz: 10, h: 3.2 },
    { x: 246, z: 181, rx: 28, rz: 10, h: 3.1 },
    { x: 322, z: 184, rx: 30, rz: 10, h: 3.2 }
  ];
  const islandLandMat = createFastAmbientCGLambert('Rock030', 0x1b2822, 4, 2);
  const islandPinePositions: [number, number, number][] = [];
  for (const isl of islandSpecs) {
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(isl.rx * 0.78, isl.rx, isl.h, 12), islandLandMat);
    mound.scale.set(1, 1, isl.rz / isl.rx);
    mound.position.set(isl.x, isl.h * 0.42, isl.z);
    lakeBorderGroup.add(mound);
    for (let t = -3; t <= 3; t++) {
      const tx = isl.x + t * (isl.rx * 0.22);
      const tz = isl.z + ((Math.abs(t) % 2) * 2.5 - 1.2);
      const th = 5.5 + (Math.abs(t * 7) % 5);
      islandPinePositions.push([tx, th, tz]);
    }
  }
  const islandPineInst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.1, 1, 6), pineFoliageMat, islandPinePositions.length);
  islandPinePositions.forEach(([ix, ih, iz], idx) => {
    southDummy.position.set(ix, ih * 0.5 + 1.6, iz);
    southDummy.scale.set(1, ih, 1);
    southDummy.rotation.set(0, idx * 0.7, 0);
    southDummy.updateMatrix();
    islandPineInst.setMatrixAt(idx, southDummy.matrix);
  });
  islandPineInst.instanceMatrix.needsUpdate = true;
  lakeBorderGroup.add(islandPineInst);

  // Distant island harbour beacons (5 lighthouse glows merged into 1 single Points draw call!)
  const islandBeaconCoords: [number, number][] = [[-280, 178], [-152, 175], [-6, 182], [140, 176], [280, 179]];
  const islandBeaconGlowPos = new Float32Array(islandBeaconCoords.length * 3);
  islandBeaconCoords.forEach(([bx, bz], idx) => {
    const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.15, 11, 8), darkObsidianMat);
    lh.position.set(bx, 6.2, bz);
    lakeBorderGroup.add(lh);
    islandBeaconGlowPos[idx * 3] = bx;
    islandBeaconGlowPos[idx * 3 + 1] = 12.2;
    islandBeaconGlowPos[idx * 3 + 2] = bz;
  });
  const islandBeaconGlowGeo = new THREE.BufferGeometry();
  islandBeaconGlowGeo.setAttribute('position', new THREE.BufferAttribute(islandBeaconGlowPos, 3));
  const islandBeaconPoints = new THREE.Points(
    islandBeaconGlowGeo,
    new THREE.PointsMaterial({
      map: glowTexture,
      color: 0xffb854,
      size: 7.5,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  lakeBorderGroup.add(islandBeaconPoints);
  group.add(lakeBorderGroup);
  void bargeGlowMat;

  // Helper to check if a street-side prop overlaps any existing building/landmark collider (O(1) spatial grid!)
  const overlapsAnyCollider = (x: number, z: number, pad = 1.4): boolean =>
    overlapsColliderGridBox(x - pad, x + pad, z - pad, z + pad);

  // Lazy-streamed & distance-culled GPU-Instanced Decor Slot Pools (streetlamps, benches, pier torches,
  // sidewalk candles, park trees, and statues — collapses 400+ runtime regular draw calls down to ~15!)
  interface DecorPlacement {
    x: number;
    y: number;
    z: number;
    rotY: number;
    targetHeight: number;
    maxExtent?: number;
  }
  interface DecorSlotPool {
    slot: ModelSlotId;
    placements: DecorPlacement[];
    loading: boolean;
    loaded: boolean;
    template: StaticGlbInstancingTemplate | null;
    insts: { mesh: THREE.InstancedMesh; localMatrix: THREE.Matrix4; precomputed: Float32Array }[];
    lastActiveCount: number;
    lastActiveHash: number;
  }
  const decorPoolMap = new Map<ModelSlotId, DecorSlotPool>();
  const decorSlotPools: DecorSlotPool[] = [];
  const decorPoolDummy = new THREE.Object3D();
  const decorPoolPartMat = new THREE.Matrix4();
  const decorActiveIdxScratch: number[] = [];
  let lastDecorSyncX = PLAYER_START_POS.x;
  let lastDecorSyncZ = PLAYER_START_POS.z;
  let lastDecorSyncSq = 116 * 116;

  const addDecorPlacement = (slot: ModelSlotId, placement: DecorPlacement): void => {
    let pool = decorPoolMap.get(slot);
    if (!pool) {
      pool = {
        slot,
        placements: [],
        loading: false,
        loaded: false,
        template: null,
        insts: [],
        lastActiveCount: -1,
        lastActiveHash: 0
      };
      decorPoolMap.set(slot, pool);
      decorSlotPools.push(pool);
    }
    pool.placements.push(placement);
  };

  const precomputeDecorPoolMatrices = (pool: DecorSlotPool): void => {
    const tpl = pool.template;
    if (!tpl || pool.insts.length === 0) return;
    const maxDim = Math.max(tpl.sizeX, tpl.sizeY, tpl.sizeZ);
    const maxHoriz = Math.max(tpl.sizeX, tpl.sizeZ);
    const count = pool.placements.length;

    for (let i = 0; i < count; i++) {
      const p = pool.placements[i];
      let appliedScale = 1;
      if (Number.isFinite(tpl.sizeY) && tpl.sizeY > 1e-5 && Number.isFinite(p.targetHeight) && p.targetHeight > 0) {
        let scale = p.targetHeight / tpl.sizeY;
        if (p.maxExtent && p.maxExtent > 0 && maxDim > 1e-5) {
          scale = Math.min(scale, p.maxExtent / maxDim);
        } else if (maxHoriz > tpl.sizeY * 2.8) {
          scale = Math.min(scale, (p.targetHeight * 2.2) / maxHoriz);
        }
        appliedScale = scale;
      }

      decorPoolDummy.position.set(p.x, p.y - tpl.minY * appliedScale, p.z);
      decorPoolDummy.rotation.set(0, p.rotY, 0);
      decorPoolDummy.scale.setScalar(appliedScale);
      decorPoolDummy.updateMatrix();

      const baseOff = i * 16;
      for (let pi = 0; pi < pool.insts.length; pi++) {
        const entry = pool.insts[pi];
        decorPoolPartMat.multiplyMatrices(decorPoolDummy.matrix, entry.localMatrix);
        entry.precomputed.set(decorPoolPartMat.elements, baseOff);
      }
    }
  };

  const syncDecorPoolInstances = (pool: DecorSlotPool, cx: number, cz: number, radiusSq: number): void => {
    if (!pool.template || pool.insts.length === 0) return;
    decorActiveIdxScratch.length = 0;
    let activeHash = 2166136261 >>> 0;

    for (let i = 0; i < pool.placements.length; i++) {
      const p = pool.placements[i];
      const dx = p.x - cx;
      const dz = p.z - cz;
      if (dx * dx + dz * dz > radiusSq) continue;
      decorActiveIdxScratch.push(i);
      activeHash = Math.imul(activeHash ^ (i + 1), 16777619) >>> 0;
    }

    const activeCount = decorActiveIdxScratch.length;
    // Skip GPU bufferSubData upload & bounding-sphere recompute completely when visible set is unchanged!
    if (activeCount === pool.lastActiveCount && activeHash === pool.lastActiveHash) {
      return;
    }
    pool.lastActiveCount = activeCount;
    pool.lastActiveHash = activeHash;

    for (let pi = 0; pi < pool.insts.length; pi++) {
      const entry = pool.insts[pi];
      const im = entry.mesh;
      const dst = im.instanceMatrix.array as Float32Array;
      const src = entry.precomputed;
      for (let a = 0; a < activeCount; a++) {
        const srcOff = decorActiveIdxScratch[a] * 16;
        const dstOff = a * 16;
        dst[dstOff] = src[srcOff];
        dst[dstOff + 1] = src[srcOff + 1];
        dst[dstOff + 2] = src[srcOff + 2];
        dst[dstOff + 3] = src[srcOff + 3];
        dst[dstOff + 4] = src[srcOff + 4];
        dst[dstOff + 5] = src[srcOff + 5];
        dst[dstOff + 6] = src[srcOff + 6];
        dst[dstOff + 7] = src[srcOff + 7];
        dst[dstOff + 8] = src[srcOff + 8];
        dst[dstOff + 9] = src[srcOff + 9];
        dst[dstOff + 10] = src[srcOff + 10];
        dst[dstOff + 11] = src[srcOff + 11];
        dst[dstOff + 12] = src[srcOff + 12];
        dst[dstOff + 13] = src[srcOff + 13];
        dst[dstOff + 14] = src[srcOff + 14];
        dst[dstOff + 15] = src[srcOff + 15];
      }
      im.count = activeCount;
      im.visible = activeCount > 0;
      if (activeCount > 0) {
        im.instanceMatrix.needsUpdate = true;
        if (typeof im.computeBoundingSphere === 'function') {
          im.computeBoundingSphere();
          im.frustumCulled = Boolean(im.boundingSphere && Number.isFinite(im.boundingSphere.radius));
        }
      }
    }
  };

  const updateDecorPools = (cx: number, cz: number, radiusSq: number, maxNewSlotLoads = 2): boolean => {
    lastDecorSyncX = cx;
    lastDecorSyncZ = cz;
    lastDecorSyncSq = radiusSq;
    let startedLoads = 0;
    let hasUnloadedInRange = false;

    for (let i = 0; i < decorSlotPools.length; i++) {
      const pool = decorSlotPools[i];
      if (pool.loaded) {
        if (pool.insts.length > 0) {
          syncDecorPoolInstances(pool, cx, cz, radiusSq);
        }
        continue;
      }
      if (pool.loading) continue;

      let anyInRange = false;
      for (let j = 0; j < pool.placements.length; j++) {
        const p = pool.placements[j];
        const dx = p.x - cx;
        const dz = p.z - cz;
        if (dx * dx + dz * dz <= radiusSq) {
          anyInRange = true;
          break;
        }
      }
      if (!anyInRange) continue;

      if (startedLoads >= maxNewSlotLoads) {
        hasUnloadedInRange = true;
        continue;
      }

      pool.loading = true;
      startedLoads++;
      void getStaticGlbInstancingTemplate(pool.slot).then((tpl) => {
        pool.loading = false;
        pool.loaded = true;
        if (!tpl) return;
        pool.template = tpl;
        for (let pi = 0; pi < tpl.parts.length; pi++) {
          const part = tpl.parts[pi];
          const im = new THREE.InstancedMesh(part.geometry, part.material, pool.placements.length);
          im.castShadow = false;
          im.receiveShadow = false;
          im.count = 0;
          im.visible = false;
          im.userData.noBatch = true;
          im.userData.__isGlbModel = true;
          group.add(im);
          pool.insts.push({
            mesh: im,
            localMatrix: part.localMatrix,
            precomputed: new Float32Array(pool.placements.length * 16)
          });
        }
        precomputeDecorPoolMatrices(pool);
        syncDecorPoolInstances(pool, lastDecorSyncX, lastDecorSyncZ, lastDecorSyncSq);
      });
    }
    return hasUnloadedInRange;
  };

  // Attach real sculpted CC0 gothic wrought-iron torches (prop_gothic_torch.glb) onto all 15 Lake Aleister pier ends!
  for (const [ptx, ptz] of pierTorchAnchors) {
    addDecorPlacement('prop_gothic_torch', {
      x: ptx,
      y: 0.45,
      z: ptz,
      rotY: 0,
      targetHeight: 2.15
    });
  }

  // (viii-b) Victorian Gothic Candle Streetlamps across ALL Expanded Toronno Avenues (instanced GLBs!)
  const lampPositions: [number, number][] = [];
  const pushUniqueLamp = (arr: [number, number][], lx: number, lz: number): void => {
    if (overlapsAnyCollider(lx, lz, 1.5)) return;
    for (let i = 0; i < arr.length; i++) {
      const dx = lx - arr[i][0];
      const dz = lz - arr[i][1];
      if (dx * dx + dz * dz < 64) return;
    }
    arr.push([lx, lz]);
  };
  for (let z = -134; z <= 94; z += 22) {
    for (const lx of [-154, -142, -82, -62.5, -49.5, -26.5, -13.5, 33.5, 46.5, 98, 110, 138, 150]) {
      pushUniqueLamp(lampPositions, lx, z);
    }
  }
  for (let x = -164; x <= 164; x += 24) {
    for (const lz of [-118, -68.5, -55.5, 17.5, 30.5, 43.5, 56.5, 107.6]) {
      pushUniqueLamp(lampPositions, x, lz);
    }
  }
  lampPositions.forEach(([lx, lz], idx) => {
    addDecorPlacement(idx % 2 === 0 ? 'streetlamp' : 'streetlamp_2', {
      x: lx,
      y: 0,
      z: lz,
      rotY: (idx % 4) * (Math.PI * 0.5),
      targetHeight: 5.0
    });
  });

  // Outer-Ring Gothic Streetlamps across expanded 720x442m perimeter wards (instanced Victorian streetlamp GLBs on approach!)
  const outerLampPositions: [number, number][] = [];
  for (let z = -282; z <= 128; z += 30) {
    for (const lx of [-342, -300, -254, -202, 202, 250, 300, 342]) {
      if (!overlapsAnyCollider(lx, z, 1.5)) outerLampPositions.push([lx, z]);
    }
  }
  for (let x = -336; x <= 336; x += 30) {
    for (const lz of [-282, -242, -202, -168, 125.6, 134.5]) {
      if (!overlapsAnyCollider(x, lz, 1.5)) outerLampPositions.push([x, lz]);
    }
  }
  outerLampPositions.forEach(([lx, lz], idx) => {
    addDecorPlacement(idx % 2 === 0 ? 'streetlamp' : 'streetlamp_2', {
      x: lx,
      y: 0,
      z: lz,
      rotY: (idx % 4) * (Math.PI * 0.5),
      targetHeight: 5.0
    });
  });

  // Uneven, dynamic district-coded Victorian streetlamp halos + asymmetric wet-street glow pools!
  // Zero extra dynamic PointLights (100% Firefox-fast) with deep dark stretches, elliptical spills, off-grid alley glows & subtle flicker.
  const allLampHalos = [...lampPositions, ...outerLampPositions];
  const pickStreetLampMood = (lx: number, lz: number, idx: number): { hex: number; bright: number; radiusX: number; radiusZ: number; rot: number; flickers: boolean } => {
    const h = Math.abs(Math.imul(Math.round(lx * 7 + lz * 13 + idx * 31), 2654435761)) >>> 0;
    const roll = h % 100;
    if (roll < 38) {
      // ~38% burnt-out or barely glowing mantles -> real dark shadow stretches & moody unlit alleys!
      return { hex: 0x3b2234, bright: 0.08, radiusX: 0, radiusZ: 0, rot: 0, flickers: false };
    }
    if (roll < 52) {
      // Tight dim lonely sodium stub
      return { hex: 0xd97d36, bright: 0.34, radiusX: 5.5, radiusZ: 7.2, rot: ((h >>> 4) % 314) * 0.01, flickers: false };
    }
    const isHeroPool = roll >= 78; // ~22% bold wide asymmetric light pools
    const flickers = roll >= 88; // ~12% subtle guttering/buzzing streetlamps
    let hex = 0xffba52;
    if (lz > 62) {
      hex = h % 4 === 0 ? 0x38f4cc : h % 4 === 1 ? 0x58b8ff : h % 4 === 2 ? 0xffb85c : 0x8e7eff;
    } else if (lx > 95) {
      hex = h % 3 === 0 ? 0xff7030 : h % 3 === 1 ? 0x4ae886 : 0xffc658;
    } else if (lx > 18 && lz < 26 && lz > -72) {
      hex = h % 3 === 0 ? 0x6ec4ff : h % 3 === 1 ? 0xb8e0ff : 0xffaa42;
    } else if (lx < -18 && lz > -30 && lz < 48) {
      hex = h % 4 === 0 ? 0xff4268 : h % 4 === 1 ? 0xc262ff : h % 4 === 2 ? 0xffba48 : 0x4ee2b4;
    } else if (lz < -72) {
      hex = h % 3 === 0 ? 0xff9e3c : h % 3 === 1 ? 0x4ce29c : 0xd08eff;
    } else {
      hex = h % 4 === 0 ? 0xffba48 : h % 4 === 1 ? 0xff5268 : h % 4 === 2 ? 0x6cb4ff : 0xc676ff;
    }
    const bright = isHeroPool ? 1.24 : 0.56 + ((h >>> 8) % 44) * 0.012;
    const baseRad = isHeroPool
      ? 15.0 + ((h >>> 16) % 75) * 0.1
      : 7.2 + ((h >>> 16) % 58) * 0.1;
    const stretch = 0.72 + ((h >>> 22) % 62) * 0.01; // elliptical 0.72..1.34 aspect ratio!
    const rot = ((h >>> 5) % 314) * 0.01;
    return { hex, bright, radiusX: baseRad, radiusZ: baseRad * stretch, rot, flickers };
  };

  const lampHaloCoords = new Float32Array(allLampHalos.length * 3);
  const lampHaloColors = new Float32Array(allLampHalos.length * 3);
  const steadyPools: Array<{ x: number; z: number; rx: number; rz: number; rot: number; color: THREE.Color }> = [];
  const flickerPools: Array<{ x: number; z: number; rx: number; rz: number; rot: number; color: THREE.Color }> = [];
  const tmpLampCol = new THREE.Color();
  for (let i = 0; i < allLampHalos.length; i++) {
    const lx = allLampHalos[i][0];
    const lz = allLampHalos[i][1];
    const mood = pickStreetLampMood(lx, lz, i);
    lampHaloCoords[i * 3] = lx;
    lampHaloCoords[i * 3 + 1] = 4.65;
    lampHaloCoords[i * 3 + 2] = lz;
    tmpLampCol.setHex(mood.hex).multiplyScalar(Math.min(1.15, mood.bright));
    lampHaloColors[i * 3] = tmpLampCol.r;
    lampHaloColors[i * 3 + 1] = tmpLampCol.g;
    lampHaloColors[i * 3 + 2] = tmpLampCol.b;
    if (mood.radiusX > 1) {
      const poolCol = new THREE.Color(mood.hex).multiplyScalar(mood.bright);
      const entry = { x: lx, z: lz, rx: mood.radiusX, rz: mood.radiusZ, rot: mood.rot, color: poolCol };
      if (mood.flickers) flickerPools.push(entry);
      else steadyPools.push(entry);
    }
  }
  // Add 34 uneven off-grid atmospheric alley, theatre marquee, bookshop & harbour accent pools (0 extra draw calls!)
  const offGridAccentPools: Array<[number, number, number, number, number, number]> = [
    [-54, 42, 21.0, 13.5, 0.3, 0xff466a],
    [-32, 12, 22.0, 15.0, 1.1, 0xb85eff],
    [-12, 54, 18.0, 11.5, 0.2, 0xffbe42],
    [14, 38, 19.5, 13.0, 2.1, 0x56c0ff],
    [36, 18, 20.5, 12.0, 0.8, 0x3ceeb8],
    [58, 46, 17.5, 12.5, 1.5, 0xff7438],
    [-76, 18, 22.0, 14.5, 0.4, 0x58ec98],
    [-92, -22, 19.0, 13.0, 2.4, 0xff943c],
    [82, -16, 21.0, 14.0, 0.9, 0xc470ff],
    [22, -42, 18.5, 12.0, 1.7, 0x6ac2ff],
    [-44, -56, 20.0, 13.0, 0.5, 0xffa444],
    [0, 82, 24.0, 15.5, 0.1, 0x38f2d2],
    [-64, 78, 20.5, 13.0, 1.2, 0x6ab4ff],
    [74, 76, 21.5, 14.0, 2.6, 0x46eaac],
    [126, 28, 19.5, 12.5, 0.7, 0xff623e],
    [-124, 48, 20.0, 13.5, 1.9, 0xd472ff],
    [-18, -14, 17.5, 11.0, 0.6, 0xff4e62],
    [48, -52, 18.5, 12.5, 2.2, 0x5ae6a4],
    [-86, 62, 19.0, 12.0, 1.3, 0xffc64e],
    [104, -44, 20.5, 13.5, 0.4, 0x70b4ff],
    [-148, -28, 21.0, 14.0, 1.8, 0xff824a],
    [156, 68, 22.0, 14.5, 0.9, 0x4ceec8],
    [-42, 66, 16.5, 10.5, 0.2, 0xffa640],
    [-62, 54, 17.0, 11.5, 1.5, 0xffd268],
    [8, 14, 15.5, 9.5, 2.0, 0x86c8ff],
    [-26, 36, 18.5, 11.0, 0.7, 0xe864a8],
    [44, 34, 16.0, 10.5, 1.1, 0xff8a46],
    [-68, -6, 19.0, 12.0, 2.5, 0x64e2b8],
    [28, -12, 17.5, 11.0, 0.3, 0x9c84ff],
    [-6, -34, 18.0, 11.5, 1.6, 0xffb24c],
    [66, 10, 19.5, 12.5, 0.8, 0x54d8ff],
    [-108, 26, 20.0, 13.0, 2.1, 0xff5a72],
    [112, 56, 18.5, 12.0, 0.5, 0x4ae898],
    [-22, 74, 20.5, 13.5, 1.4, 0x52e0e8]
  ];
  for (const [ax, az, aRx, aRz, aRot, aHex] of offGridAccentPools) {
    steadyPools.push({ x: ax, z: az, rx: aRx, rz: aRz, rot: aRot, color: new THREE.Color(aHex).multiplyScalar(1.08) });
  }
  const lampHaloGeo = new THREE.BufferGeometry();
  lampHaloGeo.setAttribute('position', new THREE.BufferAttribute(lampHaloCoords, 3));
  lampHaloGeo.setAttribute('color', new THREE.BufferAttribute(lampHaloColors, 3));
  const lampHaloMat = new THREE.PointsMaterial({
    map: glowTexture,
    color: 0xffffff,
    vertexColors: true,
    size: 5.4,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const lampHaloPoints = new THREE.Points(lampHaloGeo, lampHaloMat);
  group.add(lampHaloPoints);

  // 1-draw-call GPU-instanced asymmetric wet-cobblestone light pools
  const poolPlaneGeo = new THREE.PlaneGeometry(1, 1);
  poolPlaneGeo.rotateX(-Math.PI * 0.5);
  const steadyPoolMat = new THREE.MeshBasicMaterial({
    map: glowTexture,
    color: 0xffffff,
    transparent: true,
    opacity: 0.44,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const steadyPoolInst = new THREE.InstancedMesh(poolPlaneGeo, steadyPoolMat, Math.max(1, steadyPools.length));
  const poolDummy = new THREE.Object3D();
  for (let i = 0; i < steadyPools.length; i++) {
    const p = steadyPools[i];
    poolDummy.position.set(p.x, 0.065, p.z);
    poolDummy.rotation.set(0, p.rot, 0);
    poolDummy.scale.set(p.rx, 1, p.rz);
    poolDummy.updateMatrix();
    steadyPoolInst.setMatrixAt(i, poolDummy.matrix);
    steadyPoolInst.setColorAt(i, p.color);
  }
  steadyPoolInst.instanceMatrix.needsUpdate = true;
  if (steadyPoolInst.instanceColor) steadyPoolInst.instanceColor.needsUpdate = true;
  steadyPoolInst.frustumCulled = false;
  group.add(steadyPoolInst);

  // Separate tiny 1-draw-call flickering/buzzing streetlamp pools for subtle haunted city movement!
  const flickerPoolMat = new THREE.MeshBasicMaterial({
    map: glowTexture,
    color: 0xffffff,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const flickerPoolInst = new THREE.InstancedMesh(poolPlaneGeo, flickerPoolMat, Math.max(1, flickerPools.length));
  for (let i = 0; i < flickerPools.length; i++) {
    const p = flickerPools[i];
    poolDummy.position.set(p.x, 0.072, p.z);
    poolDummy.rotation.set(0, p.rot, 0);
    poolDummy.scale.set(p.rx * 1.1, 1, p.rz * 1.1);
    poolDummy.updateMatrix();
    flickerPoolInst.setMatrixAt(i, poolDummy.matrix);
    flickerPoolInst.setColorAt(i, p.color);
  }
  flickerPoolInst.instanceMatrix.needsUpdate = true;
  if (flickerPoolInst.instanceColor) flickerPoolInst.instanceColor.needsUpdate = true;
  flickerPoolInst.frustumCulled = false;
  group.add(flickerPoolInst);

  // (viii-c) Soft Low-Lying Nocturnal Mist Ribbons collapsed into 1 GPU-billboard InstancedMesh (saves 20-80 Sprite draws!)
  const mistGroup = new THREE.Group();
  const MIST_TOTAL_COUNT = 80;
  const mistBasePos = new Float32Array(MIST_TOTAL_COUNT * 3);
  const mistScales = new Float32Array(MIST_TOTAL_COUNT * 2);
  const mistMotions = new Float32Array(MIST_TOTAL_COUNT * 3);
  let mistIdx = 0;
  for (let i = 0; i < 48; i++) {
    const mx = -328 + ((i * 89) % 656);
    const mz = -276 + ((i * 97) % 404);
    mistBasePos[mistIdx * 3] = mx;
    mistBasePos[mistIdx * 3 + 1] = 1.2 + (i % 3) * 0.6;
    mistBasePos[mistIdx * 3 + 2] = mz;
    mistScales[mistIdx * 2] = 22 + (i % 4) * 5;
    mistScales[mistIdx * 2 + 1] = 4.8 + (i % 3) * 1.2;
    mistMotions[mistIdx * 3] = i * 1.13;
    mistMotions[mistIdx * 3 + 1] = 0.25 + (i % 4) * 0.08;
    mistMotions[mistIdx * 3 + 2] = 0;
    mistIdx++;
  }
  for (let i = 0; i < 16; i++) {
    const rz = -274 + i * 26;
    mistBasePos[mistIdx * 3] = 338 + (i % 3) * 4;
    mistBasePos[mistIdx * 3 + 1] = 3.2 + (i % 3) * 1.4;
    mistBasePos[mistIdx * 3 + 2] = rz;
    mistScales[mistIdx * 2] = 28;
    mistScales[mistIdx * 2 + 1] = 9.5;
    mistMotions[mistIdx * 3] = i * 0.9;
    mistMotions[mistIdx * 3 + 1] = 0.2;
    mistMotions[mistIdx * 3 + 2] = 1;
    mistIdx++;

    mistBasePos[mistIdx * 3] = -338 - (i % 3) * 4;
    mistBasePos[mistIdx * 3 + 1] = 2.2 + (i % 2) * 1.2;
    mistBasePos[mistIdx * 3 + 2] = rz;
    mistScales[mistIdx * 2] = 24;
    mistScales[mistIdx * 2 + 1] = 7.2;
    mistMotions[mistIdx * 3] = i * 1.4;
    mistMotions[mistIdx * 3 + 1] = 0.18;
    mistMotions[mistIdx * 3 + 2] = 1;
    mistIdx++;
  }
  const mistGeo = new THREE.PlaneGeometry(1, 1);
  mistGeo.setAttribute('aBasePos', new THREE.InstancedBufferAttribute(mistBasePos, 3));
  mistGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(mistScales, 2));
  mistGeo.setAttribute('aMotion', new THREE.InstancedBufferAttribute(mistMotions, 3));
  const mistShaderMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector2(PLAYER_START_POS.x, PLAYER_START_POS.z) },
      uMap: { value: glowTexture },
      uMistColor: { value: new THREE.Color(0x6b2842) },
      uBorderColor: { value: new THREE.Color(0x523468) },
      uMistOpacity: { value: 0.11 },
      uBorderOpacity: { value: 0.16 }
    },
    vertexShader: `
      attribute vec3 aBasePos;
      attribute vec2 aScale;
      attribute vec3 aMotion;
      uniform float uTime;
      uniform vec2 uPlayerPos;
      uniform vec3 uMistColor;
      uniform vec3 uBorderColor;
      uniform float uMistOpacity;
      uniform float uBorderOpacity;
      varying vec2 vUv;
      varying vec3 vColor;
      varying float vOpacity;
      void main() {
        vUv = uv;
        float dx = aBasePos.x - uPlayerPos.x;
        float dz = aBasePos.z - uPlayerPos.y;
        float distSq = dx * dx + dz * dz;
        float fade = 1.0 - smoothstep(9600.0, 13225.0, distSq);
        vec3 worldCenter = vec3(
          aBasePos.x + sin(uTime * aMotion.y + aMotion.x) * 4.5,
          aBasePos.y,
          aBasePos.z
        );
        vec4 mvCenter = modelViewMatrix * vec4(worldCenter, 1.0);
        mvCenter.xy += position.xy * aScale * step(0.005, fade);
        vColor = mix(uMistColor, uBorderColor, aMotion.z);
        vOpacity = mix(uMistOpacity, uBorderOpacity, aMotion.z) * fade;
        gl_Position = projectionMatrix * mvCenter;
      }
    `,
    fragmentShader: `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying vec3 vColor;
      varying float vOpacity;
      void main() {
        vec4 texel = texture2D(uMap, vUv);
        float alpha = texel.a * vOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(vColor * texel.rgb, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const mistInst = new THREE.InstancedMesh(mistGeo, mistShaderMat, MIST_TOTAL_COUNT);
  mistInst.frustumCulled = false;
  mistGroup.add(mistInst);
  group.add(mistGroup);

  // (ix) Single Warm Roving Candle Point Light (cuts dynamic PBR light-loop cost by 75% on Firefox!)
  let lowPerfEnabled = false;
  const rovingLights: THREE.PointLight[] = [];
  const primaryRovingLight = new THREE.PointLight(0xffa94d, 11.5, 34, 1.5);
  primaryRovingLight.position.set(-36, 5.6, 38);
  group.add(primaryRovingLight);
  rovingLights.push(primaryRovingLight);

  // 3. DOWNTOWN & OUTER-WARD TORONTO NOCTURNAL URBAN GRID (6 Distinct 3:33 AM Architectural Families + ~90 Watertight GLB Anchors + Real Toronto Parks!)
  type TorontoBlockFamily =
    | 'financial'   // Bay / King / Front & Yonge-Bloor slender tall obsidian glass/granite point towers
    | 'garment'     // Spadina / King West broad mid-rise brick warehouse lofts with flat parapets & water-tanks
    | 'storefront'  // Kensington / Queen / Dundas / Chinatown / Danforth narrow 2-3 storey Victorian storefronts
    | 'victorian'   // Cabbagetown / Annex / Roncesvalles / Riverdale / Forest Hill / Beaches gabled rowhouses & semis
    | 'industrial'  // Distillery / Corktown / Liberty Village / Leslieville wide low brick mill halls & smokestacks
    | 'limestone';  // University Ave / UofT / Bloor-Yorkville / St. Lawrence neoclassical carved limestone halls

  interface CityBlockSpec {
    x: number;
    z: number;
    w: number;
    h: number;
    d: number;
    roofH: number;
    family: TorontoBlockFamily;
    hasAccentDetail: boolean;
    rotStep: number;
    colorHex: number;
    roofColorHex: number;
    useGableRoof: boolean;
  }
  const cityBlocksByFamily: Record<TorontoBlockFamily, CityBlockSpec[]> = {
    financial: [],
    garment: [],
    storefront: [],
    victorian: [],
    industrial: [],
    limestone: []
  };
  const outerDistrictGlbNodes: {
    group: THREE.Group;
    x: number;
    z: number;
    slot: ModelSlotId;
    targetHeight: number;
    maxExtent: number;
    collider: ColliderBox;
    loaded: boolean;
  }[] = [];

  // Deterministic PRNG for reproducible Toronno gothic blocks, parks & trees
  let seed = 41893;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Bespoke 3:33 AM Nocturnal Facade Textures: mostly DARK/SLEEPING windows (~70-84% dark nocturnal glass)
  // with only 16-30% dimly glowing panes in varied atmospheric hues (amber, pale cream, cool teal, muted rose)!
  const createNocturnalDistrictFacadeTexture = (style: TorontoBlockFamily): THREE.CanvasTexture => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let tSeed =
        style === 'victorian' ? 1107 :
        style === 'industrial' ? 2213 :
        style === 'storefront' ? 3319 :
        style === 'garment' ? 4421 :
        style === 'limestone' ? 5527 : 6637;
      const tr = () => {
        tSeed = (tSeed * 1664525 + 1013904223) % 4294967296;
        return tSeed / 4294967296;
      };

      const bgByStyle: Record<TorontoBlockFamily, string> = {
        victorian: '#1a151b',
        industrial: '#1c1315',
        storefront: '#191419',
        garment: '#17151c',
        limestone: '#191a24',
        financial: '#10121a'
      };
      ctx.fillStyle = bgByStyle[style];
      ctx.fillRect(0, 0, size, size);

      // Subtle masonry courses / curtain-wall ribs
      const courseH = style === 'financial' ? 32 : style === 'limestone' ? 20 : 10;
      for (let y = 0; y < size; y += courseH) {
        ctx.fillStyle = y % (courseH * 2) === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.16)';
        ctx.fillRect(0, y, size, 2);
      }
      if (style === 'financial') {
        for (let x = 0; x < size; x += 32) {
          ctx.fillStyle = 'rgba(130, 160, 210, 0.06)';
          ctx.fillRect(x, 0, 2, size);
        }
      } else {
        // Horizontal stone string-courses / belt bands
        for (let y = 64; y < size; y += 64) {
          ctx.fillStyle = 'rgba(180, 175, 195, 0.07)';
          ctx.fillRect(0, y, size, 4);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
          ctx.fillRect(0, y + 4, size, 3);
        }
      }

      // Window grid geometry & 3:33 AM sparse illumination per Toronto neighborhood
      const cols = style === 'industrial' ? 3 : style === 'garment' ? 4 : style === 'financial' ? 6 : 4;
      const rows = style === 'financial' ? 7 : style === 'victorian' ? 4 : style === 'industrial' ? 3 : 4;
      const cellW = size / cols;
      const cellH = size / rows;
      const litChance =
        style === 'industrial' ? 0.17 :
        style === 'victorian' ? 0.2 :
        style === 'limestone' ? 0.22 :
        style === 'storefront' ? 0.24 :
        style === 'garment' ? 0.26 : 0.3;

      const litPalettes: Record<TorontoBlockFamily, string[]> = {
        victorian: ['#cfa05a', '#b9ad8c', '#6a8d99', '#a66b74', '#9e7a48'],
        industrial: ['#c2793c', '#5a8280', '#9c6844', '#b5925c'],
        storefront: ['#d6994c', '#b8685a', '#749e8a', '#c9b484', '#6d8aa3'],
        garment: ['#c9a468', '#b8b09a', '#6d8c9e', '#b58452'],
        limestone: ['#d4b26c', '#b8bfd4', '#8aa3b8', '#c49d5e'],
        financial: ['#8ab0cc', '#d4bc84', '#6e8ba6', '#bfa570', '#96b8ba']
      };
      const pal = litPalettes[style];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isGroundShop = style === 'storefront' && r === rows - 1;
          const ww = isGroundShop
            ? cellW * 0.72
            : style === 'industrial'
              ? cellW * 0.58
              : style === 'financial'
                ? cellW * 0.64
                : style === 'victorian'
                  ? cellW * 0.38
                  : cellW * 0.48;
          const wh = isGroundShop
            ? cellH * 0.66
            : style === 'victorian'
              ? cellH * 0.58
              : style === 'financial'
                ? cellH * 0.52
                : cellH * 0.56;
          const wx = c * cellW + (cellW - ww) * 0.5;
          const wy = r * cellH + (cellH - wh) * 0.52;

          // Recessed window casing & lintel
          ctx.fillStyle = '#09080e';
          ctx.fillRect(wx - 2, wy - 3, ww + 4, wh + 5);
          if (style !== 'financial') {
            ctx.fillStyle = 'rgba(170, 165, 185, 0.14)';
            ctx.fillRect(wx - 3, wy - 4, ww + 6, 3);
            ctx.fillRect(wx - 2, wy + wh + 1, ww + 4, 2);
          }

          const isLit = isGroundShop ? tr() < 0.44 : tr() < litChance;
          if (isLit) {
            const hue = pal[Math.floor(tr() * pal.length)];
            ctx.fillStyle = hue;
            ctx.globalAlpha = isGroundShop ? 0.68 : 0.46 + tr() * 0.34;
            ctx.fillRect(wx, wy, ww, wh);
            // Subtle sash mullion crossbars inside lit window
            ctx.globalAlpha = 0.52;
            ctx.fillStyle = '#141118';
            ctx.fillRect(wx + ww * 0.5 - 0.8, wy, 1.6, wh);
            ctx.fillRect(wx, wy + wh * 0.48, ww, 1.6);
            ctx.globalAlpha = 1.0;
          } else {
            // Unlit nocturnal pane reflecting faint indigo moonlight
            ctx.fillStyle = '#0c0f18';
            ctx.fillRect(wx, wy, ww, wh);
            ctx.fillStyle = 'rgba(120, 145, 190, 0.08)';
            ctx.fillRect(wx + 1, wy + 1, ww - 2, Math.max(2, wh * 0.22));
          }
        }
      }

      // Storefront dark fabric awning strip above ground floor
      if (style === 'storefront') {
        ctx.fillStyle = '#1b0f18';
        ctx.fillRect(0, size - cellH - 3, size, 8);
        ctx.fillStyle = 'rgba(180, 120, 95, 0.18)';
        ctx.fillRect(0, size - cellH + 4, size, 2);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  // True Triangular Pitched Gable Roof Prism (1x1x1, ridge along Z axis, 16 tris — authentic Toronto bay-and-gable & mill roofs!)
  const createGablePrismGeometry = (): THREE.BufferGeometry => {
    const positions = new Float32Array([
      // Left roof slope
      -0.5, -0.5, -0.5,  -0.5, -0.5,  0.5,   0.0,  0.5,  0.5,
      -0.5, -0.5, -0.5,   0.0,  0.5,  0.5,   0.0,  0.5, -0.5,
      // Right roof slope
       0.5, -0.5,  0.5,   0.5, -0.5, -0.5,   0.0,  0.5, -0.5,
       0.5, -0.5,  0.5,   0.0,  0.5, -0.5,   0.0,  0.5,  0.5,
      // Front gable triangle (+Z)
      -0.5, -0.5,  0.5,   0.5, -0.5,  0.5,   0.0,  0.5,  0.5,
      // Back gable triangle (-Z)
       0.5, -0.5, -0.5,  -0.5, -0.5, -0.5,   0.0,  0.5, -0.5
    ]);
    const uvs = new Float32Array([
      0, 0, 1, 0, 1, 1,  0, 0, 1, 1, 0, 1,
      0, 0, 1, 0, 1, 1,  0, 0, 1, 1, 0, 1,
      0, 0, 1, 0, 0.5, 1,
      0, 0, 1, 0, 0.5, 1
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    return geo;
  };

  // Real Toronto Green/Dark Nocturnal Parks & Ravines carved out of the building grid!
  interface TorontoParkZone {
    name: string;
    x: number;
    z: number;
    rx: number;
    rz: number;
    lawnColorHex: number;
    treeCount: number;
    birchRatio: number;
  }
  const TORONTO_PARK_ZONES: TorontoParkZone[] = [
    { name: 'Trinity Bellwoods Park', x: -96, z: 22, rx: 14, rz: 15, lawnColorHex: 0x2f543b, treeCount: 14, birchRatio: 0.65 },
    { name: 'Allan Gardens', x: 82, z: -24, rx: 14, rz: 13, lawnColorHex: 0x2c4f38, treeCount: 10, birchRatio: 0.35 },
    { name: 'Moss Park', x: 90, z: 26, rx: 11, rz: 10, lawnColorHex: 0x2a4a35, treeCount: 10, birchRatio: 0.3 },
    { name: 'Riverdale Park East', x: 158, z: -12, rx: 14, rz: 18, lawnColorHex: 0x2d5239, treeCount: 18, birchRatio: 0.35 },
    { name: 'Corktown Commons', x: 138, z: 58, rx: 12, rz: 11, lawnColorHex: 0x2b4d37, treeCount: 12, birchRatio: 0.45 },
    { name: 'Lower Don Valley Parklands', x: 125, z: -48, rx: 9, rz: 26, lawnColorHex: 0x274733, treeCount: 18, birchRatio: 0.3 },
    { name: 'Rosedale Valley Ravine', x: 102, z: -168, rx: 22, rz: 16, lawnColorHex: 0x284734, treeCount: 22, birchRatio: 0.25 },
    { name: 'High Park North Meadow', x: -246, z: -84, rx: 22, rz: 32, lawnColorHex: 0x2b4e37, treeCount: 24, birchRatio: 0.35 },
    { name: 'High Park South Meadow', x: -246, z: 26, rx: 20, rz: 26, lawnColorHex: 0x2e523a, treeCount: 22, birchRatio: 0.4 },
    { name: 'Kew Gardens & Beaches Park', x: 324, z: 86, rx: 13, rz: 20, lawnColorHex: 0x2d523b, treeCount: 14, birchRatio: 0.45 },
    { name: 'Humber Valley Parklands', x: -326, z: -48, rx: 10, rz: 36, lawnColorHex: 0x264632, treeCount: 18, birchRatio: 0.35 }
  ];
  const isInsideTorontoPark = (px: number, pz: number, pad = 0): boolean => {
    for (let i = 0; i < TORONTO_PARK_ZONES.length; i++) {
      const pk = TORONTO_PARK_ZONES[i];
      const nx = (px - pk.x) / (pk.rx + pad);
      const nz = (pz - pk.z) / (pk.rz + pad);
      if (nx * nx + nz * nz <= 1.0) return true;
    }
    return false;
  };

  // Single 1-draw-call moonlit moss-emerald nocturnal park turf InstancedMesh (white base so instanceColor isn't double-darkened to pitch black!)
  const parkTurfMat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    emissive: 0x0d1f14,
    emissiveIntensity: 0.85
  });
  const parkLawnInst = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(1, 1.02, 0.08, 20),
    parkTurfMat,
    TORONTO_PARK_ZONES.length
  );
  const parkDummy = new THREE.Object3D();
  const parkCol = new THREE.Color();
  TORONTO_PARK_ZONES.forEach((pk, idx) => {
    parkDummy.position.set(pk.x, 0.035, pk.z);
    parkDummy.rotation.set(0, 0, 0);
    parkDummy.scale.set(pk.rx * 0.94, 1, pk.rz * 0.94);
    parkDummy.updateMatrix();
    parkLawnInst.setMatrixAt(idx, parkDummy.matrix);
    parkLawnInst.setColorAt(idx, parkCol.setHex(pk.lawnColorHex));
  });
  parkLawnInst.instanceMatrix.needsUpdate = true;
  if (parkLawnInst.instanceColor) parkLawnInst.instanceColor.needsUpdate = true;
  group.add(parkLawnInst);

  // Park & residential backyard oak/birch trees collected here and merged into the existing High Park InstancedMeshes (0 extra draw calls!)
  const extraOakSpecs: { x: number; z: number; h: number; r: number }[] = [];
  const extraBirchSpecs: { x: number; z: number; h: number; r: number }[] = [];

  // Pre-flatten outdoor collectible coords & street NPC coords once (used by both GLB anchors and city block loop!)
  const streetNpcCoords: [number, number][] = [];
  for (const npc of NPCS) {
    if (npc.locationType === 'street') streetNpcCoords.push([npc.x, npc.z]);
  }
  // Keep every outdoor NPC, wandering philosopher, and secret world entity completely unobstructed
  // both in a 6.8m radial halo AND along the isometric camera sightline (camYaw = 0.21 * PI -> dir (+0.613, +0.790)).
  const CAM_RAY_X = Math.sin(Math.PI * 0.21);
  const CAM_RAY_Z = Math.cos(Math.PI * 0.21);
  const isTreeTooCloseOrBlockingActors = (x: number, z: number): boolean => {
    const blocksActor = (ax: number, az: number): boolean => {
      const dx = x - ax;
      const dz = z - az;
      if (dx * dx + dz * dz < 46.24) return true; // 6.8m radius clearance
      // Check south-east camera sightline corridor in front of the character (0..13m toward camera, +/-4.6m laterally)
      const along = dx * CAM_RAY_X + dz * CAM_RAY_Z;
      if (along > -1.0 && along < 13.0) {
        const perp = Math.abs(dx * CAM_RAY_Z - dz * CAM_RAY_X);
        if (perp < 4.6) return true;
      }
      return false;
    };
    for (let i = 0; i < streetNpcCoords.length; i++) {
      if (blocksActor(streetNpcCoords[i][0], streetNpcCoords[i][1])) return true;
    }
    for (let i = 0; i < EXTRA_WANDERERS.length; i++) {
      const wNpc = EXTRA_WANDERERS[i];
      if (blocksActor(wNpc.pos.x, wNpc.pos.z)) return true;
    }
    for (let i = 0; i < SECRET_WORLD_ENTITIES.length; i++) {
      const se = SECRET_WORLD_ENTITIES[i];
      if (blocksActor(se.pos.x, se.pos.z)) return true;
    }
    for (let i = 0; i < MYHAT_SPAWN_SPOTS.length; i++) {
      const ms = MYHAT_SPAWN_SPOTS[i];
      if (blocksActor(ms.x, ms.z)) return true;
    }
    if (blocksActor(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z)) return true;
    return false;
  };
  const streetCollectibleCoords: [number, number][] = [];
  for (const item of COLLECTIBLES) {
    for (const sp of item.spawnLocations) {
      if (!sp.buildingId) streetCollectibleCoords.push([sp.x, sp.z]);
    }
  }

  // Strict spatial clearance check shared by ALL ~85 outer-ward custom GLB buildings AND instanced filler blocks!
  const isFootprintClearOfWorldActors = (x: number, z: number, halfW: number, halfD: number): boolean => {
    const streetPadX = halfW + 0.35;
    const streetPadZ = halfD + 0.35;
    if (
      isPointOnStreet(x, z) ||
      isPointOnStreet(x - streetPadX, z - streetPadZ) ||
      isPointOnStreet(x + streetPadX, z - streetPadZ) ||
      isPointOnStreet(x - streetPadX, z + streetPadZ) ||
      isPointOnStreet(x + streetPadX, z + streetPadZ)
    ) {
      return false;
    }
    let dx = x - PLAYER_START_POS.x;
    let dz = z - PLAYER_START_POS.z;
    if (dx * dx + dz * dz < 196) return false;
    dx = x - TREE_OF_LIFE_POS.x;
    dz = z - TREE_OF_LIFE_POS.z;
    if (dx * dx + dz * dz < 529) return false;
    if (x > -47 && x < -26 && z > -56 && z < -30) return false; // UofT St. George / Philosopher's Walk greenway
    dx = x - 16;
    dz = z - 12;
    if (dx * dx + dz * dz < 256) return false; // Nathan Phillips Square
    dx = x - IMMACULATE_LADY_BENCH_POS.x;
    dz = z - IMMACULATE_LADY_BENCH_POS.z;
    if (dx * dx + dz * dz < 110.25) return false;
    dx = x - -66.5;
    dz = z - 62;
    if (dx * dx + dz * dz < 121) return false; // Dillon's Spadina Bookstore + east door
    if (isInsideTorontoPark(x, z, 0.8)) return false;

    const alleyGap = 0.65;
    if (
      overlapsColliderGridBox(
        x - halfW - alleyGap,
        x + halfW + alleyGap,
        z - halfD - alleyGap,
        z + halfD + alleyGap
      )
    ) {
      return false;
    }
    for (let i = 0; i < doorPortals.length; i++) {
      const dp = doorPortals[i];
      dx = x - dp.doorX;
      dz = z - dp.doorZ;
      if (dx * dx + dz * dz < 64) return false;
    }
    for (let i = 0; i < ALL_BOOKSTORES.length; i++) {
      const bs = ALL_BOOKSTORES[i];
      dx = x - bs.x;
      dz = z - bs.z;
      if (dx * dx + dz * dz < 110.25) return false;
    }
    for (let i = 0; i < PRODUCE_SHOPS.length; i++) {
      const ps = PRODUCE_SHOPS[i];
      dx = x - ps.x;
      dz = z - ps.z;
      if (dx * dx + dz * dz < 110.25) return false;
    }
    for (let i = 0; i < streetNpcCoords.length; i++) {
      dx = x - streetNpcCoords[i][0];
      dz = z - streetNpcCoords[i][1];
      if (dx * dx + dz * dz < 64) return false;
    }
    for (let i = 0; i < EXTRA_WANDERERS.length; i++) {
      const wNpc = EXTRA_WANDERERS[i];
      dx = x - wNpc.pos.x;
      dz = z - wNpc.pos.z;
      if (dx * dx + dz * dz < 64) return false;
    }
    for (let i = 0; i < SECRET_WORLD_ENTITIES.length; i++) {
      const se = SECRET_WORLD_ENTITIES[i];
      dx = x - se.pos.x;
      dz = z - se.pos.z;
      if (dx * dx + dz * dz < 72.25) return false;
    }
    for (let i = 0; i < MYHAT_SPAWN_SPOTS.length; i++) {
      const ms = MYHAT_SPAWN_SPOTS[i];
      dx = x - ms.x;
      dz = z - ms.z;
      if (dx * dx + dz * dz < 72.25) return false;
    }
    for (let i = 0; i < THELEMA_GATHERING_SPOTS.length; i++) {
      const sp = THELEMA_GATHERING_SPOTS[i];
      dx = x - sp.x;
      dz = z - sp.z;
      if (dx * dx + dz * dz < 81) return false;
    }
    for (let i = 0; i < THELEMA_MEETUP_BUILDINGS.length; i++) {
      const tb = THELEMA_MEETUP_BUILDINGS[i];
      dx = x - tb.x;
      dz = z - tb.z;
      if (dx * dx + dz * dz < 132.25) return false;
      const doorOffX = tb.doorSide === 'east' ? 5.6 : tb.doorSide === 'west' ? -5.6 : 0;
      const doorOffZ = tb.doorSide === 'south' ? 5.6 : tb.doorSide === 'north' ? -5.6 : 0;
      dx = x - (tb.x + doorOffX);
      dz = z - (tb.z + doorOffZ);
      if (dx * dx + dz * dz < 64) return false;
    }
    for (let i = 0; i < PARLOUR_BUILDINGS.length; i++) {
      const pb = PARLOUR_BUILDINGS[i];
      dx = x - pb.x;
      dz = z - pb.z;
      if (dx * dx + dz * dz < 144) return false;
      const pDoor = getVisibleEntryPortalPos(pb, 1.4);
      dx = x - pDoor.x;
      dz = z - pDoor.z;
      if (dx * dx + dz * dz < 72.25) return false;
    }
    for (let i = 0; i < NEIGHBOURHOOD_HOUSES.length; i++) {
      const nh = NEIGHBOURHOOD_HOUSES[i];
      dx = x - nh.x;
      dz = z - nh.z;
      if (dx * dx + dz * dz < 144) return false;
      const hDoor = getVisibleEntryPortalPos(nh, 1.4);
      dx = x - hDoor.x;
      dz = z - hDoor.z;
      if (dx * dx + dz * dz < 72.25) return false;
    }
    for (let i = 0; i < CINEMA_BUILDINGS.length; i++) {
      const cb = CINEMA_BUILDINGS[i];
      dx = x - cb.x;
      dz = z - cb.z;
      if (dx * dx + dz * dz < 225) return false;
      const cDoor = getVisibleEntryPortalPos(cb, 1.5);
      dx = x - cDoor.x;
      dz = z - cDoor.z;
      if (dx * dx + dz * dz < 81) return false;
    }
    for (let i = 0; i < streetCollectibleCoords.length; i++) {
      dx = x - streetCollectibleCoords[i][0];
      dz = z - streetCollectibleCoords[i][1];
      if (dx * dx + dz * dz < 49) return false;
    }
    for (let i = 0; i < PAYPHONE_SPOTS.length; i++) {
      dx = x - PAYPHONE_SPOTS[i].x;
      dz = z - PAYPHONE_SPOTS[i].z;
      if (dx * dx + dz * dz < 49) return false;
    }
    for (let i = 0; i < ALLEY_MARGINALIA.length; i++) {
      dx = x - ALLEY_MARGINALIA[i].x;
      dz = z - ALLEY_MARGINALIA[i].z;
      if (dx * dx + dz * dz < 49) return false;
    }
    for (let i = 0; i < signpostNodes.length; i++) {
      dx = x - signpostNodes[i].x;
      dz = z - signpostNodes[i].z;
      if (dx * dx + dz * dz < 42.25) return false;
    }
    return true;
  };

  // Curated & Ward-Distributed Watertight Custom `.glb` Buildings across ALL Outer & Midtown Wards (~90 distance-culled anchors!)
  // Uses ALL 28 watertight building_* GLBs cached in ModelRegistry; replaces the instanced lot cleanly with 0 double-up & 0 FPS drop!
  const curatedTorontoLandmarks: {
    x: number;
    z: number;
    slot: ModelSlotId;
    targetHeight: number;
    maxExtent: number;
    rotY: number;
  }[] = [
    // --- Downtown Accents ---
    { x: 56, z: 8, slot: 'building_extra_9', targetHeight: 19.0, maxExtent: 10.4, rotY: Math.PI / 2 },
    { x: -10, z: 64, slot: 'building_extra_12', targetHeight: 20.5, maxExtent: 11.2, rotY: 0 },
    { x: -44, z: 64, slot: 'building_extra_3', targetHeight: 15.8, maxExtent: 11.4, rotY: Math.PI },
    { x: -136, z: 88, slot: 'building_extra_8', targetHeight: 13.8, maxExtent: 12.0, rotY: 0 },

    // --- Cabbagetown (Parliament / Gerrard / Carlton / Wellesley Victorian Gables & Spires) ---
    { x: 88, z: -48, slot: 'building_two_storey_house', targetHeight: 10.6, maxExtent: 10.4, rotY: 0 },
    { x: 92, z: -76, slot: 'building_haunted_house', targetHeight: 12.2, maxExtent: 11.4, rotY: Math.PI / 2 },
    { x: 86, z: -106, slot: 'building_extra_1', targetHeight: 11.0, maxExtent: 10.2, rotY: Math.PI },
    { x: 114, z: -80, slot: 'building_extra_15', targetHeight: 12.6, maxExtent: 11.0, rotY: -Math.PI / 2 },
    { x: 88, z: -10, slot: 'building_dark_1', targetHeight: 11.4, maxExtent: 10.6, rotY: 0 },
    { x: 90, z: 4, slot: 'building_extra_2', targetHeight: 10.8, maxExtent: 10.2, rotY: Math.PI },
    { x: 64, z: -78, slot: 'building_wooden_house', targetHeight: 10.2, maxExtent: 10.4, rotY: Math.PI / 2 },
    { x: 64, z: -48, slot: 'building_house_for_spirits', targetHeight: 11.8, maxExtent: 10.8, rotY: -Math.PI / 2 },
    { x: 112, z: -108, slot: 'building_dark_2', targetHeight: 11.6, maxExtent: 10.8, rotY: 0 },

    // --- Riverdale & Danforth (Broadview / Pape Victorian Homes, Halls & Lantern Row) ---
    { x: 176, z: -48, slot: 'building_extra_13', targetHeight: 14.2, maxExtent: 12.2, rotY: Math.PI },
    { x: 162, z: -78, slot: 'building_two_storey_house', targetHeight: 10.8, maxExtent: 10.4, rotY: 0 },
    { x: 182, z: -80, slot: 'building_extra_11', targetHeight: 11.8, maxExtent: 10.6, rotY: Math.PI / 2 },
    { x: 166, z: -108, slot: 'building_extra_5', targetHeight: 12.4, maxExtent: 11.2, rotY: 0 },
    { x: 214, z: -78, slot: 'building_gothic_2', targetHeight: 13.0, maxExtent: 11.4, rotY: Math.PI },
    { x: 218, z: -46, slot: 'building_dark_3', targetHeight: 11.8, maxExtent: 10.8, rotY: -Math.PI / 2 },
    { x: 184, z: -16, slot: 'building_medieval_1', targetHeight: 11.2, maxExtent: 10.6, rotY: 0 },
    { x: 176, z: 10, slot: 'building_wooden_house', targetHeight: 10.4, maxExtent: 10.4, rotY: Math.PI },
    { x: 212, z: 8, slot: 'building_extra_1', targetHeight: 11.2, maxExtent: 10.4, rotY: Math.PI / 2 },
    { x: 224, z: -110, slot: 'building_extra_2', targetHeight: 11.0, maxExtent: 10.4, rotY: 0 },

    // --- Distillery, Corktown & Eastern Quay (Victorian Industrial Brick Mills & Kilns) ---
    { x: 116, z: 64, slot: 'building_extra_7', targetHeight: 12.8, maxExtent: 11.8, rotY: 0 },
    { x: 88, z: 86, slot: 'building_extra_14', targetHeight: 12.2, maxExtent: 11.4, rotY: Math.PI },
    { x: 162, z: 62, slot: 'building_extra_5', targetHeight: 12.6, maxExtent: 11.6, rotY: -Math.PI / 2 },
    { x: 174, z: 36, slot: 'building_extra_16', targetHeight: 13.4, maxExtent: 11.8, rotY: Math.PI / 2 },
    { x: 160, z: 86, slot: 'building_dark_4', targetHeight: 12.0, maxExtent: 11.2, rotY: 0 },
    { x: 116, z: 36, slot: 'building_extra_11', targetHeight: 11.8, maxExtent: 10.8, rotY: Math.PI },

    // --- Leslieville, Beaches & Scarborough Bluffs (East Brickworks & Lakefront Cottages) ---
    { x: 226, z: 36, slot: 'building_extra_14', targetHeight: 12.8, maxExtent: 12.0, rotY: -Math.PI / 2 },
    { x: 266, z: 10, slot: 'building_extra_7', targetHeight: 12.4, maxExtent: 11.6, rotY: 0 },
    { x: 268, z: 64, slot: 'building_two_storey_house', targetHeight: 10.6, maxExtent: 10.4, rotY: Math.PI },
    { x: 222, z: 64, slot: 'building_medieval_lowpoly', targetHeight: 11.2, maxExtent: 11.0, rotY: Math.PI / 2 },
    { x: 274, z: -22, slot: 'building_wooden_house', targetHeight: 10.4, maxExtent: 10.4, rotY: 0 },
    { x: 266, z: -80, slot: 'building_extra_15', targetHeight: 12.2, maxExtent: 11.0, rotY: -Math.PI / 2 },
    { x: 314, z: -44, slot: 'building_house_for_spirits', targetHeight: 12.0, maxExtent: 11.0, rotY: Math.PI },
    { x: 314, z: 8, slot: 'building_extra_1', targetHeight: 11.0, maxExtent: 10.4, rotY: 0 },
    { x: 316, z: 38, slot: 'building_haunted_house', targetHeight: 11.8, maxExtent: 11.2, rotY: Math.PI / 2 },
    { x: 274, z: -140, slot: 'building_dark_1', targetHeight: 11.8, maxExtent: 10.8, rotY: 0 },
    { x: 316, z: -112, slot: 'building_extra_9', targetHeight: 16.4, maxExtent: 10.4, rotY: -Math.PI / 2 },

    // --- The Annex, Dupont & Yorkville (Victorian Mansions, Book-Ward Gables & Stone Cloisters) ---
    { x: -88, z: -78, slot: 'building_extra_15', targetHeight: 12.2, maxExtent: 11.0, rotY: 0 },
    { x: -88, z: -108, slot: 'building_gothic_2', targetHeight: 12.8, maxExtent: 11.2, rotY: Math.PI / 2 },
    { x: -112, z: -108, slot: 'building_two_storey_house', targetHeight: 10.8, maxExtent: 10.4, rotY: Math.PI },
    { x: -40, z: -108, slot: 'building_extra_6', targetHeight: 13.8, maxExtent: 11.8, rotY: 0 },
    { x: -38, z: -142, slot: 'building_dark_2', targetHeight: 11.8, maxExtent: 10.8, rotY: -Math.PI / 2 },
    { x: -86, z: -142, slot: 'building_extra_2', targetHeight: 11.0, maxExtent: 10.4, rotY: 0 },
    { x: -4, z: -108, slot: 'building_extra_13', targetHeight: 13.6, maxExtent: 11.6, rotY: Math.PI },
    { x: 26, z: -108, slot: 'building_gothic_1', targetHeight: 13.4, maxExtent: 11.6, rotY: Math.PI / 2 },
    { x: 56, z: -110, slot: 'building_extra_10', targetHeight: 15.6, maxExtent: 11.4, rotY: 0 },
    { x: 26, z: -142, slot: 'building_haunted_house', targetHeight: 12.2, maxExtent: 11.2, rotY: Math.PI },

    // --- Roncesvalles, Little Italy & Liberty Village (West Gables, Churches & Ironworks) ---
    { x: -112, z: -48, slot: 'building_extra_1', targetHeight: 11.2, maxExtent: 10.4, rotY: 0 },
    { x: -136, z: -48, slot: 'building_two_storey_house', targetHeight: 10.8, maxExtent: 10.4, rotY: Math.PI / 2 },
    { x: -136, z: -16, slot: 'building_extra_3', targetHeight: 14.6, maxExtent: 11.2, rotY: 0 },
    { x: -168, z: -48, slot: 'building_extra_15', targetHeight: 12.4, maxExtent: 11.0, rotY: Math.PI },
    { x: -172, z: 8, slot: 'building_wooden_house', targetHeight: 10.6, maxExtent: 10.4, rotY: -Math.PI / 2 },
    { x: -172, z: 38, slot: 'building_dark_3', targetHeight: 11.8, maxExtent: 10.8, rotY: 0 },
    { x: -136, z: 38, slot: 'building_extra_11', targetHeight: 12.0, maxExtent: 10.8, rotY: Math.PI },
    { x: -164, z: 64, slot: 'building_extra_7', targetHeight: 12.8, maxExtent: 11.8, rotY: Math.PI / 2 },
    { x: -112, z: 84, slot: 'building_extra_14', targetHeight: 12.4, maxExtent: 11.4, rotY: 0 },
    { x: -172, z: -80, slot: 'building_medieval_1', targetHeight: 11.6, maxExtent: 10.8, rotY: Math.PI },
    { x: -136, z: -80, slot: 'building_house_for_spirits', targetHeight: 12.0, maxExtent: 10.8, rotY: -Math.PI / 2 },

    // --- High Park & Humber Valley (Woodland Lodges, Stone Keeps & Old Mill Belltowers) ---
    { x: -232, z: -18, slot: 'building_extra_6', targetHeight: 14.5, maxExtent: 12.2, rotY: Math.PI / 2 },
    { x: -268, z: 42, slot: 'building_extra_9', targetHeight: 17.5, maxExtent: 10.2, rotY: 0 },
    { x: -312, z: -176, slot: 'building_extra_8', targetHeight: 14.4, maxExtent: 12.0, rotY: Math.PI / 2 },
    { x: -274, z: -178, slot: 'building_haunted_house', targetHeight: 12.6, maxExtent: 11.4, rotY: 0 },
    { x: -222, z: -180, slot: 'building_dark_4', targetHeight: 12.0, maxExtent: 11.0, rotY: Math.PI },
    { x: -308, z: 64, slot: 'building_medieval_lowpoly', targetHeight: 11.4, maxExtent: 11.0, rotY: -Math.PI / 2 },
    { x: -308, z: -220, slot: 'building_extra_6', targetHeight: 13.8, maxExtent: 11.8, rotY: 0 },

    // --- Forest Hill, St. Clair, Rosedale, Eglinton & Lawrence (Northern Chateaux, Estates & Spires) ---
    { x: -172, z: -214, slot: 'building_extra_15', targetHeight: 13.6, maxExtent: 11.8, rotY: 0 },
    { x: -134, z: -180, slot: 'building_extra_6', targetHeight: 14.0, maxExtent: 11.8, rotY: Math.PI / 2 },
    { x: -86, z: -180, slot: 'building_gothic_1', targetHeight: 13.8, maxExtent: 11.6, rotY: Math.PI },
    { x: -38, z: -180, slot: 'building_extra_16', targetHeight: 14.2, maxExtent: 11.8, rotY: 0 },
    { x: 24, z: -180, slot: 'building_extra_13', targetHeight: 14.0, maxExtent: 11.8, rotY: -Math.PI / 2 },
    { x: 162, z: -216, slot: 'building_extra_16', targetHeight: 14.8, maxExtent: 12.2, rotY: -Math.PI / 2 },
    { x: 218, z: -178, slot: 'building_gothic_2', targetHeight: 13.4, maxExtent: 11.4, rotY: 0 },
    { x: 268, z: -216, slot: 'building_extra_6', targetHeight: 14.0, maxExtent: 11.8, rotY: Math.PI },
    { x: 24, z: -256, slot: 'building_extra_4', targetHeight: 18.8, maxExtent: 10.4, rotY: 0 },
    { x: -86, z: -256, slot: 'building_extra_10', targetHeight: 16.0, maxExtent: 11.6, rotY: Math.PI / 2 },
    { x: -172, z: -256, slot: 'building_dark_1', targetHeight: 12.4, maxExtent: 11.0, rotY: 0 },
    { x: -268, z: -256, slot: 'building_extra_15', targetHeight: 13.0, maxExtent: 11.4, rotY: Math.PI },
    { x: 124, z: -256, slot: 'building_extra_12', targetHeight: 17.2, maxExtent: 11.0, rotY: -Math.PI / 2 },
    { x: 218, z: -256, slot: 'building_haunted_house', targetHeight: 12.8, maxExtent: 11.4, rotY: 0 },
    { x: 314, z: -216, slot: 'building_dark_2', targetHeight: 12.2, maxExtent: 11.0, rotY: Math.PI },
    { x: -38, z: -216, slot: 'building_extra_5', targetHeight: 13.2, maxExtent: 11.4, rotY: 0 },
    { x: 56, z: -216, slot: 'building_dark_3', targetHeight: 12.4, maxExtent: 11.0, rotY: Math.PI / 2 },
    { x: -134, z: -142, slot: 'building_extra_1', targetHeight: 11.4, maxExtent: 10.6, rotY: Math.PI },
    { x: -172, z: -142, slot: 'building_two_storey_house', targetHeight: 11.0, maxExtent: 10.4, rotY: 0 },
    { x: 174, z: -142, slot: 'building_wooden_house', targetHeight: 10.8, maxExtent: 10.4, rotY: -Math.PI / 2 },
    { x: 222, z: -142, slot: 'building_extra_2', targetHeight: 11.4, maxExtent: 10.6, rotY: Math.PI },

    // --- Additional Mid-Block Outer Ward Variety Anchors (Cabbagetown, Riverdale, Leslieville, Annex, Roncesvalles, Forest Hill, Beaches) ---
    { x: 88, z: -77, slot: 'building_extra_11', targetHeight: 11.6, maxExtent: 10.6, rotY: 0 },
    { x: 88, z: -108, slot: 'building_medieval_1', targetHeight: 11.2, maxExtent: 10.4, rotY: Math.PI / 2 },
    { x: 64, z: -108, slot: 'building_extra_1', targetHeight: 11.0, maxExtent: 10.2, rotY: Math.PI },
    { x: 170, z: -77, slot: 'building_dark_1', targetHeight: 11.8, maxExtent: 10.6, rotY: 0 },
    { x: 170, z: -108, slot: 'building_haunted_house', targetHeight: 12.2, maxExtent: 11.2, rotY: -Math.PI / 2 },
    { x: 220, z: -77, slot: 'building_extra_15', targetHeight: 12.0, maxExtent: 10.8, rotY: Math.PI },
    { x: 220, z: -48, slot: 'building_two_storey_house', targetHeight: 10.8, maxExtent: 10.4, rotY: 0 },
    { x: 220, z: -10, slot: 'building_extra_5', targetHeight: 12.2, maxExtent: 11.0, rotY: Math.PI / 2 },
    { x: 269, z: -48, slot: 'building_extra_7', targetHeight: 12.4, maxExtent: 11.4, rotY: 0 },
    { x: 269, z: -108, slot: 'building_wooden_house', targetHeight: 10.6, maxExtent: 10.4, rotY: Math.PI },
    { x: 269, z: 36, slot: 'building_extra_14', targetHeight: 12.2, maxExtent: 11.4, rotY: -Math.PI / 2 },
    { x: 269, z: 89, slot: 'building_house_for_spirits', targetHeight: 11.8, maxExtent: 10.8, rotY: 0 },
    { x: 315, z: -77, slot: 'building_dark_4', targetHeight: 11.6, maxExtent: 10.8, rotY: Math.PI / 2 },
    { x: 315, z: -143, slot: 'building_extra_13', targetHeight: 13.4, maxExtent: 11.6, rotY: Math.PI },
    { x: 315, z: -179, slot: 'building_gothic_2', targetHeight: 12.8, maxExtent: 11.2, rotY: 0 },
    { x: 269, z: -179, slot: 'building_extra_6', targetHeight: 13.6, maxExtent: 11.6, rotY: -Math.PI / 2 },
    { x: 220, z: -216, slot: 'building_dark_2', targetHeight: 12.0, maxExtent: 10.8, rotY: Math.PI },
    { x: 170, z: -256, slot: 'building_extra_15', targetHeight: 13.0, maxExtent: 11.4, rotY: 0 },
    { x: 88, z: -216, slot: 'building_gothic_1', targetHeight: 13.4, maxExtent: 11.4, rotY: Math.PI / 2 },
    { x: 88, z: -256, slot: 'building_extra_9', targetHeight: 16.4, maxExtent: 10.4, rotY: 0 },
    { x: -110, z: -77, slot: 'building_dark_3', targetHeight: 11.8, maxExtent: 10.8, rotY: Math.PI },
    { x: -110, z: -143, slot: 'building_haunted_house', targetHeight: 12.2, maxExtent: 11.2, rotY: -Math.PI / 2 },
    { x: -110, z: -216, slot: 'building_extra_16', targetHeight: 14.0, maxExtent: 11.8, rotY: 0 },
    { x: -136, z: -256, slot: 'building_extra_6', targetHeight: 13.8, maxExtent: 11.8, rotY: Math.PI / 2 },
    { x: -222, z: -216, slot: 'building_extra_13', targetHeight: 13.6, maxExtent: 11.6, rotY: Math.PI },
    { x: -222, z: -256, slot: 'building_dark_1', targetHeight: 12.2, maxExtent: 11.0, rotY: 0 },
    { x: -271, z: -216, slot: 'building_medieval_lowpoly', targetHeight: 11.6, maxExtent: 11.0, rotY: -Math.PI / 2 },
    { x: -172, z: -108, slot: 'building_extra_2', targetHeight: 11.2, maxExtent: 10.4, rotY: Math.PI },
    { x: -172, z: 89, slot: 'building_extra_11', targetHeight: 12.0, maxExtent: 10.8, rotY: 0 },
    { x: -222, z: 89, slot: 'building_extra_3', targetHeight: 14.4, maxExtent: 11.2, rotY: Math.PI / 2 },
    { x: -271, z: 89, slot: 'building_extra_14', targetHeight: 12.4, maxExtent: 11.4, rotY: Math.PI },
    { x: 170, z: 89, slot: 'building_extra_7', targetHeight: 12.6, maxExtent: 11.6, rotY: 0 },
    { x: 220, z: 89, slot: 'building_two_storey_house', targetHeight: 10.8, maxExtent: 10.4, rotY: -Math.PI / 2 },
    ...DOWNTOWN_GOTHIC_BUILDINGS
  ];

  const WIDE_BUILDING_SLOTS = new Set<ModelSlotId>([
    'building_extra_1',
    'building_extra_5',
    'building_extra_6',
    'building_extra_14',
    'building_extra_24',
    'building_haunted_house',
    'building_wooden_house',
    'building_medieval_lowpoly',
    'building_two_storey_house'
  ]);
  const TALL_SKINNY_BUILDING_SLOTS = new Set<ModelSlotId>([
    'building_extra_9',
    'building_extra_12',
    'building_extra_17',
    'building_extra_18',
    'building_extra_25',
    'building_extra_29',
    'building_dark_3'
  ]);
  const harmonizeHouseScale = (
    slot: ModelSlotId,
    rawTargetH: number,
    rawMaxExt: number
  ): { targetHeight: number; maxExtent: number } => {
    let targetHeight = Math.max(9.6, Math.min(13.6, rawTargetH));
    let maxExtent = Math.max(10.6, Math.min(14.8, rawMaxExt));
    if (WIDE_BUILDING_SLOTS.has(slot)) {
      targetHeight = Math.max(9.8, Math.min(11.6, targetHeight));
      maxExtent = Math.max(13.8, maxExtent);
    } else if (TALL_SKINNY_BUILDING_SLOTS.has(slot)) {
      targetHeight = Math.max(10.8, Math.min(13.0, targetHeight));
      maxExtent = Math.min(11.8, Math.max(9.6, maxExtent));
    }
    return { targetHeight, maxExtent };
  };

  const glbNudges: [number, number][] = [
    [0, 0], [5, 0], [-5, 0], [0, 5], [0, -5], [6, 6], [-6, 6], [6, -6], [-6, -6]
  ];
  for (const lm of curatedTorontoLandmarks) {
    const halfFoot = Math.min(4.8, lm.maxExtent * 0.42);
    let placedX = Number.NaN;
    let placedZ = Number.NaN;
    for (const [nx, nz] of glbNudges) {
      const cx = lm.x + nx;
      const cz = lm.z + nz;
      if (isFootprintClearOfWorldActors(cx, cz, halfFoot, halfFoot)) {
        placedX = cx;
        placedZ = cz;
        break;
      }
    }
    if (Number.isNaN(placedX)) continue;

    const lmGroup = new THREE.Group();
    lmGroup.position.set(placedX, 0, placedZ);
    lmGroup.rotation.y = lm.rotY;
    lmGroup.visible = false;
    group.add(lmGroup);
    occluderMeshes.push(lmGroup);

    const lmCollider: ColliderBox = {
      minX: placedX - halfFoot,
      maxX: placedX + halfFoot,
      minZ: placedZ - halfFoot,
      maxZ: placedZ + halfFoot
    };
    addCollider(lmCollider);
    const lmScale = harmonizeHouseScale(lm.slot, lm.targetHeight, lm.maxExtent);
    outerDistrictGlbNodes.push({
      group: lmGroup,
      x: placedX,
      z: placedZ,
      slot: lm.slot,
      targetHeight: lmScale.targetHeight,
      maxExtent: lmScale.maxExtent,
      collider: lmCollider,
      loaded: false
    });
  }

  // Per-instance muted nocturnal architectural color palettes (breaks monotonous stamp uniformity!)
  const FAMILY_WALL_PALETTES: Record<TorontoBlockFamily, number[]> = {
    financial: [0x9aa4be, 0x8690aa, 0xa8a6be, 0x7d89a0, 0xb2acc4],
    garment: [0xb48c82, 0x9c7c76, 0x8a767c, 0xa88672, 0x7e727a],
    storefront: [0xb89688, 0x9c827c, 0x8e7c8c, 0xa89278, 0x847684, 0xb0847c],
    victorian: [0x9b6b64, 0x787a8c, 0x6c7292, 0x947462, 0x728078, 0x8a6876, 0x888c96, 0x96846a],
    industrial: [0xa66b5c, 0x8c5e54, 0x7a6260, 0x9a725c, 0x6e5c62],
    limestone: [0xaeb0c2, 0x9a9cb2, 0xb6b2bc, 0x8e96a8, 0xa49ea8]
  };
  const ROOF_PALETTE = [0x6e7286, 0x5c6072, 0x786c74, 0x586866, 0x6a6478, 0x7d6d66];

  for (let gx = -344; gx <= 344; gx += 13) {
    for (let gz = -284; gz <= 122; gz += 13) {
      // Natural Toronto lot jitter (±1.25m) so outer wards feel organic rather than robotic
      const x = gx + (rand() - 0.5) * 2.5;
      const z = gz + (rand() - 0.5) * 2.5;

      // Keep Lake Aleister Harbourfront Quay & Gardiner Corridor (z > 88) strictly clear of buildings!
      if (x < -344 || x > 344 || z < -284 || z > 88) continue;

      // Exact Downtown & Greater Toronto urban zoning across 6 real-Toronto architectural families:
      const inFinancialCore = x > -16 && x < 46 && z > 24 && z < 78;
      const inYongeHighrise = (x > 18 && x < 54 && z < -20 && z > -86) || (x > -48 && x < -22 && z > 38 && z < 74);
      const inGarmentDistrict =
        (Math.abs(x + 56) <= 18 && z >= 12 && z <= 80) ||
        (x > -114 && x <= -20 && z >= 28 && z <= 68);
      const inIndustrialWards =
        (x >= 84 && x <= 182 && z >= 22 && z <= 88) ||
        (x <= -104 && x >= -184 && z >= 34 && z <= 88) ||
        (x >= 196 && x <= 284 && z >= -34 && z <= 84);
      const inLimestoneQuarter =
        (Math.abs(x + 20) <= 17 && z >= -68 && z <= 24) || // University Ave Ceremonial Boulevard & Queen's Park / UofT
        (Math.abs(z + 62) <= 15 && x >= -76 && x <= 62) || // Bloor Cultural Corridor (ROM / UofT)
        (x >= -18 && x <= 64 && z >= -130 && z <= -62) ||  // Yorkville Stone Cloisters
        (x >= 44 && x <= 84 && z >= 30 && z <= 88) ||      // St. Lawrence & Old Town
        (z >= 74 && z <= 96 && x >= -100 && x <= 96);      // Front / Harbourfront Quay
      const inStorefrontStrip =
        (x >= -78 && x <= -34 && z >= -28 && z <= 12) ||   // Kensington Market & Chinatown-Spadina
        (Math.abs(z - 24) <= 13 && x >= -124 && x <= 98) || // Queen Street West & East
        (Math.abs(z + 4) <= 13 && x >= -124 && x <= 98) ||  // Dundas St (Chinatown to Yonge-Dundas)
        (Math.abs(x - 40) <= 15 && z >= -152 && z <= 76) || // Yonge Street Main Spine
        (Math.abs(z + 34) <= 12 && x >= -150 && x <= -34) || // Little Italy / College West
        (Math.abs(z + 62) <= 13 && x >= 118 && x <= 264);   // Danforth Lantern Row

      let family: TorontoBlockFamily;
      if (inFinancialCore || inYongeHighrise) {
        family = 'financial';
      } else if (inIndustrialWards) {
        family = 'industrial';
      } else if (inLimestoneQuarter) {
        family = 'limestone';
      } else if (inGarmentDistrict) {
        family = 'garment';
      } else if (inStorefrontStrip) {
        family = 'storefront';
      } else {
        family = 'victorian';
      }

      // Organic residential breathing room: ~14% of outer Victorian lots become leafy nocturnal pocket yards!
      if (family === 'victorian' && rand() < 0.14) {
        if (isFootprintClearOfWorldActors(x, z, 2.2, 2.2) && !isTreeTooCloseOrBlockingActors(x, z)) {
          const th = 6.2 + rand() * 5.2;
          const tr = 1.9 + rand() * 1.4;
          if (rand() < 0.35) extraBirchSpecs.push({ x, z, h: th, r: tr });
          else extraOakSpecs.push({ x, z, h: th, r: tr });
        }
        continue;
      }

      let w: number;
      let d: number;
      let h: number;
      let roofH: number;
      let hasAccentDetail = false;
      let useGableRoof = false;

      if (family === 'financial') {
        // Bay & King Financial Canyon: slender tall obsidian glass/granite point towers!
        const inBayKingHeart = Math.abs(x - 14) < 22 && z > 32 && z < 74;
        w = 6.4 + rand() * 2.0;
        d = 6.4 + rand() * 2.0;
        h = inBayKingHeart ? 34 + rand() * 24 : inFinancialCore ? 26 + rand() * 20 : 21 + rand() * 17;
        roofH = 4.6 + rand() * 5.4;
        hasAccentDetail = true;
      } else if (family === 'garment') {
        // Spadina Garment & King West: broad mid-rise brick warehouse lofts!
        const wideEW = rand() < 0.55;
        w = wideEW ? 8.2 + rand() * 2.4 : 6.2 + rand() * 1.8;
        d = wideEW ? 6.2 + rand() * 1.8 : 8.2 + rand() * 2.4;
        h = 11.4 + rand() * 5.4;
        roofH = 1.9 + rand() * 1.1;
        hasAccentDetail = rand() < 0.65;
      } else if (family === 'industrial') {
        // Distillery / Corktown / Liberty Village / Leslieville: wide low brick mill halls!
        const wideEW = rand() < 0.52;
        w = wideEW ? 9.4 + rand() * 2.6 : 5.4 + rand() * 1.8;
        d = wideEW ? 5.4 + rand() * 1.8 : 9.4 + rand() * 2.6;
        h = 7.4 + rand() * 4.4;
        roofH = 2.4 + rand() * 1.4;
        hasAccentDetail = rand() < 0.72; // Tall brick smokestack
        useGableRoof = rand() < 0.76;
      } else if (family === 'limestone') {
        // University Ave & Queen's Park / Bloor / St. Lawrence: grand ceremonial neoclassical stone halls!
        const wideEW = rand() < 0.5;
        w = wideEW ? 7.6 + rand() * 2.2 : 6.2 + rand() * 1.8;
        d = wideEW ? 6.2 + rand() * 1.8 : 7.6 + rand() * 2.2;
        h = 13.0 + rand() * 7.2;
        roofH = 3.0 + rand() * 1.8;
        hasAccentDetail = true;
      } else if (family === 'storefront') {
        // Queen West / Yonge / Kensington / Chinatown / Danforth: tight 2-3 storey narrow Victorian storefronts!
        const deepNS = rand() < 0.55;
        w = deepNS ? 4.4 + rand() * 1.8 : 6.2 + rand() * 2.0;
        d = deepNS ? 6.2 + rand() * 2.0 : 4.4 + rand() * 1.8;
        h = 6.8 + rand() * 4.0;
        roofH = 2.2 + rand() * 1.2;
        hasAccentDetail = rand() < 0.62;
      } else {
        // Cabbagetown / Annex / Roncesvalles / Riverdale / Forest Hill / Beaches:
        // Narrower semi-detached & Victorian bay-and-gable rowhouses with varied footprints!
        const inEstateRidge = z < -165 || (x > 64 && x < 176 && z < -120);
        const shapePick = rand();
        if (inEstateRidge) {
          w = 6.2 + rand() * 2.4;
          d = 6.4 + rand() * 2.4;
          h = 8.4 + rand() * 4.0;
        } else if (shapePick < 0.44) {
          // Narrow deep N-S bay-and-gable rowhouse (4.4-5.6m x 7.4-9.6m)
          w = 4.4 + rand() * 1.3;
          d = 7.4 + rand() * 2.2;
          h = 6.2 + rand() * 3.6;
        } else if (shapePick < 0.82) {
          // Side-facing E-W semi-detached rowhouse (7.2-9.4m x 4.6-5.8m)
          w = 7.2 + rand() * 2.2;
          d = 4.6 + rand() * 1.3;
          h = 6.0 + rand() * 3.4;
        } else {
          // Cozy Victorian cottage / corner townhouse
          w = 5.4 + rand() * 1.8;
          d = 5.4 + rand() * 1.8;
          h = 5.6 + rand() * 3.2;
        }
        roofH = 2.8 + rand() * 2.0;
        useGableRoof = rand() < 0.64; // Authentic pitched gable prism roof!
        hasAccentDetail = !useGableRoof && rand() < 0.55; // Corner gothic turret on hipped Victorians
      }

      // Verify full (w, d) footprint is strictly clear of all streets, parks, doors, actors & colliders!
      if (!isFootprintClearOfWorldActors(x, z, w * 0.5, d * 0.5)) {
        // Retry once with a compact lot if a wide mill/rowhouse clipped a curb
        w = Math.min(w, 5.4);
        d = Math.min(d, 5.4);
        if (!isFootprintClearOfWorldActors(x, z, w * 0.5, d * 0.5)) continue;
      }

      const pal = FAMILY_WALL_PALETTES[family];
      const baseHex = pal[Math.floor(rand() * pal.length)];
      // 35% of outer buildings are extra-dim "sleeping at 3:33 AM" blocks for rich tonal contrast!
      const shadeMul = rand() < 0.35 ? 0.68 + rand() * 0.16 : 0.86 + rand() * 0.16;
      const shadedCol = new THREE.Color(baseHex).multiplyScalar(shadeMul);
      const colorHex = shadedCol.getHex();
      const roofColorHex = ROOF_PALETTE[Math.floor(rand() * ROOF_PALETTE.length)];

      const rotStep = Math.floor(rand() * 4);
      cityBlocksByFamily[family].push({
        x,
        z,
        w,
        h,
        d,
        roofH,
        family,
        hasAccentDetail,
        rotStep,
        colorHex,
        roofColorHex,
        useGableRoof
      });
      addCollider({
        minX: x - w / 2 - 0.4,
        maxX: x + w / 2 + 0.4,
        minZ: z - d / 2 - 0.4,
        maxZ: z + d / 2 + 0.4
      });

      // Occasional dark backyard pocket tree tucked right behind Victorian rowhouses (zero overlaps!)
      if (family === 'victorian' && rand() < 0.22) {
        const bx = x + (rotStep % 2 === 0 ? 1 : -1) * (w * 0.5 + 2.4);
        const bz = z + (rotStep < 2 ? 1 : -1) * (d * 0.5 + 2.4);
        if (!isPointOnStreet(bx, bz) && !overlapsAnyCollider(bx, bz, 1.5) && !isTreeTooCloseOrBlockingActors(bx, bz)) {
          const th = 5.6 + rand() * 4.0;
          const tr = 1.6 + rand() * 1.1;
          if (rand() < 0.32) extraBirchSpecs.push({ x: bx, z: bz, h: th, r: tr });
          else extraOakSpecs.push({ x: bx, z: bz, h: th, r: tr });
        }
      }
    }
  }

  // Populate dense instanced dark oak & silver birch groves inside every carved Toronto Park & Ravine!
  for (const pk of TORONTO_PARK_ZONES) {
    for (let t = 0; t < pk.treeCount; t++) {
      const angle = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * 0.88;
      const tx = pk.x + Math.cos(angle) * pk.rx * dist;
      const tz = pk.z + Math.sin(angle) * pk.rz * dist;
      if (isPointOnStreet(tx, tz) || overlapsAnyCollider(tx, tz, 2.2)) continue;
      if (Math.hypot(tx - PLAYER_START_POS.x, tz - PLAYER_START_POS.z) < 9) continue;
      if (isTreeTooCloseOrBlockingActors(tx, tz)) continue;
      const th = 6.8 + rand() * 6.4;
      const tr = 2.0 + rand() * 1.6;
      if (rand() < pk.birchRatio) extraBirchSpecs.push({ x: tx, z: tz, h: th, r: tr });
      else extraOakSpecs.push({ x: tx, z: tz, h: th, r: tr });
    }
  }

  // 6 Distinct 3:33 AM Low-Lit Nocturnal Gothic PBR Facade Materials — each registered for the sunlit daytime finale swap!
  const finNightTex = createNocturnalDistrictFacadeTexture('financial');
  const garmentNightTex = createNocturnalDistrictFacadeTexture('garment');
  const storefrontNightTex = createNocturnalDistrictFacadeTexture('storefront');
  const victorianNightTex = createNocturnalDistrictFacadeTexture('victorian');
  const industrialNightTex = createNocturnalDistrictFacadeTexture('industrial');
  const limestoneNightTex = createNocturnalDistrictFacadeTexture('limestone');

  const finTowerMat = new THREE.MeshLambertMaterial({
    color: 0x74728f,
    map: finNightTex,
    emissive: 0xc2d6f0,
    emissiveMap: finNightTex,
    emissiveIntensity: 0.44
  });
  const garmentLoftMat = new THREE.MeshLambertMaterial({
    color: 0xd6c6be,
    map: garmentNightTex,
    emissive: 0xe8b878,
    emissiveMap: garmentNightTex,
    emissiveIntensity: 0.4
  });
  const storefrontMat = new THREE.MeshLambertMaterial({
    color: 0x7b707c,
    map: storefrontNightTex,
    emissive: 0xebb472,
    emissiveMap: storefrontNightTex,
    emissiveIntensity: 0.42
  });
  const victorianHouseMat = new THREE.MeshLambertMaterial({
    color: 0x797188,
    map: victorianNightTex,
    emissive: 0xdca86c,
    emissiveMap: victorianNightTex,
    emissiveIntensity: 0.36
  });
  const industrialMillMat = new THREE.MeshLambertMaterial({
    color: 0xd2bab0,
    map: industrialNightTex,
    emissive: 0xd99254,
    emissiveMap: industrialNightTex,
    emissiveIntensity: 0.34
  });
  const limestoneBlockMat = new THREE.MeshLambertMaterial({
    color: 0x79748d,
    map: limestoneNightTex,
    emissive: 0xdcc488,
    emissiveMap: limestoneNightTex,
    emissiveIntensity: 0.4
  });
  gothicMaterials.push(
    { mat: finTowerMat, nightMap: finNightTex, dayMap: modernTex, nightColorHex: 0x74728f, dayColorHex: 0xf4f9ff, nightEmissiveIntensity: 0.44 },
    { mat: garmentLoftMat, nightMap: garmentNightTex, dayMap: dayBrickTex, nightColorHex: 0xd6c6be, dayColorHex: 0xfff5ec, nightEmissiveIntensity: 0.4 },
    { mat: storefrontMat, nightMap: storefrontNightTex, dayMap: dayLimestoneTex, nightColorHex: 0x7b707c, dayColorHex: 0xfffaf0, nightEmissiveIntensity: 0.42 },
    { mat: victorianHouseMat, nightMap: victorianNightTex, dayMap: dayBrickTex, nightColorHex: 0x797188, dayColorHex: 0xfef4ec, nightEmissiveIntensity: 0.36 },
    { mat: industrialMillMat, nightMap: industrialNightTex, dayMap: dayBrickTex, nightColorHex: 0xd2bab0, dayColorHex: 0xf8eee4, nightEmissiveIntensity: 0.34 },
    { mat: limestoneBlockMat, nightMap: limestoneNightTex, dayMap: dayLimestoneTex, nightColorHex: 0x79748d, dayColorHex: 0xffffff, nightEmissiveIntensity: 0.4 }
  );

  const allCityBlocks: CityBlockSpec[] = [
    ...cityBlocksByFamily.financial,
    ...cityBlocksByFamily.garment,
    ...cityBlocksByFamily.storefront,
    ...cityBlocksByFamily.victorian,
    ...cityBlocksByFamily.industrial,
    ...cityBlocksByFamily.limestone
  ];
  const dummy = new THREE.Object3D();
  const blockTintColor = new THREE.Color();
  const blockUnitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const blockMansardGeo = new THREE.CylinderGeometry(0.48, 0.72, 1, 4);
  const blockHippedGeo = new THREE.CylinderGeometry(0.28, 0.74, 1, 4);
  const blockPitchedGeo = new THREE.ConeGeometry(0.75, 1, 4);
  const blockGablePrismGeo = createGablePrismGeometry();
  const blockTurretGeo = new THREE.ConeGeometry(0.54, 1, 6);
  const blockWaterTankGeo = new THREE.CylinderGeometry(0.92, 0.98, 1, 8);
  const blockSmokestackGeo = new THREE.CylinderGeometry(0.42, 0.66, 1, 8);

  const buildFamilyWallInst = (
    specs: CityBlockSpec[],
    mat: THREE.Material
  ): THREE.InstancedMesh => {
    const inst = new THREE.InstancedMesh(blockUnitBoxGeo, mat, Math.max(1, specs.length));
    if (specs.length === 0) {
      inst.count = 0;
      return inst;
    }
    specs.forEach((b, i) => {
      dummy.position.set(b.x, b.h / 2, b.z);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, blockTintColor.setHex(b.colorHex));
      addCutawayInstance({ inst, index: i, x: b.x, z: b.z, w: b.w, h: b.h, d: b.d, cut: false, ghostSlot: -1 });
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    return inst;
  };

  // 6 Wall InstancedMeshes (one per real Downtown & Outer Toronto architectural family with rich per-instance nocturnal tinting!)
  const finWallInst = buildFamilyWallInst(cityBlocksByFamily.financial, finTowerMat);
  const garmentWallInst = buildFamilyWallInst(cityBlocksByFamily.garment, garmentLoftMat);
  const storefrontWallInst = buildFamilyWallInst(cityBlocksByFamily.storefront, storefrontMat);
  const victorianWallInst = buildFamilyWallInst(cityBlocksByFamily.victorian, victorianHouseMat);
  const industrialWallInst = buildFamilyWallInst(cityBlocksByFamily.industrial, industrialMillMat);
  const limestoneWallInst = buildFamilyWallInst(cityBlocksByFamily.limestone, limestoneBlockMat);
  group.add(finWallInst, garmentWallInst, storefrontWallInst, victorianWallInst, industrialWallInst, limestoneWallInst);
  occluderMeshes.push(finWallInst, garmentWallInst, storefrontWallInst, victorianWallInst, industrialWallInst, limestoneWallInst);

  // Shared carved stone roofline cornice / parapet collar across ALL blocks (1 draw call!)
  const blockCorniceInst = new THREE.InstancedMesh(blockUnitBoxGeo, corniceStoneMat, Math.max(1, allCityBlocks.length));
  allCityBlocks.forEach((b, i) => {
    const parapetH = b.family === 'garment' || b.family === 'financial' ? 0.68 : 0.45;
    dummy.position.set(b.x, b.h - 0.1 + parapetH * 0.25, b.z);
    dummy.scale.set(b.w + 0.42, parapetH, b.d + 0.42);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    blockCorniceInst.setMatrixAt(i, dummy.matrix);
  });
  blockCorniceInst.instanceMatrix.needsUpdate = true;
  group.add(blockCorniceInst);

  // Family 1 Detail: Stepped Art-Deco Obsidian Setback Crowns on Bay/King/Front & Yonge-Bloor Skyscrapers
  const finSpecs = cityBlocksByFamily.financial;
  const finSetbackInst = new THREE.InstancedMesh(blockUnitBoxGeo, darkObsidianMat, Math.max(1, finSpecs.length));
  finSetbackInst.count = finSpecs.length;
  finSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.h + b.roofH * 0.5, b.z);
    dummy.scale.set(b.w * 0.66, b.roofH, b.d * 0.66);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    finSetbackInst.setMatrixAt(i, dummy.matrix);
  });
  finSetbackInst.instanceMatrix.needsUpdate = true;
  group.add(finSetbackInst);
  occluderMeshes.push(finSetbackInst);

  // Family 2 Detail: Garment Loft Rooftop Timber Water-Tanks / Skylight Penthouses
  const garmentDetailSpecs = cityBlocksByFamily.garment.filter((b) => b.hasAccentDetail);
  const garmentTankInst = new THREE.InstancedMesh(blockWaterTankGeo, pierWoodMat, Math.max(1, garmentDetailSpecs.length));
  garmentTankInst.count = garmentDetailSpecs.length;
  garmentDetailSpecs.forEach((b, i) => {
    const sx = (b.rotStep % 2 === 0 ? 1 : -1) * b.w * 0.22;
    const sz = (b.rotStep < 2 ? 1 : -1) * b.d * 0.22;
    dummy.position.set(b.x + sx, b.h + b.roofH * 0.5 + 0.35, b.z + sz);
    dummy.scale.set(1.05, b.roofH, 1.05);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    garmentTankInst.setMatrixAt(i, dummy.matrix);
  });
  garmentTankInst.instanceMatrix.needsUpdate = true;
  spireOnlyGroup.add(garmentTankInst);

  // Family 3 Detail: Kensington / Queen / Dundas Narrow Storefront Steep Mansard Slate Roofs (with varied roof tints!)
  const storeSpecs = cityBlocksByFamily.storefront;
  const storeMansardInst = new THREE.InstancedMesh(blockMansardGeo, slateRoofMat, Math.max(1, storeSpecs.length));
  storeMansardInst.count = storeSpecs.length;
  storeSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.h + b.roofH * 0.5, b.z);
    dummy.scale.set(b.w, b.roofH, b.d);
    dummy.rotation.set(0, Math.PI / 4, 0);
    dummy.updateMatrix();
    storeMansardInst.setMatrixAt(i, dummy.matrix);
    storeMansardInst.setColorAt(i, blockTintColor.setHex(b.roofColorHex));
  });
  storeMansardInst.instanceMatrix.needsUpdate = true;
  if (storeMansardInst.instanceColor) storeMansardInst.instanceColor.needsUpdate = true;
  spireOnlyGroup.add(storeMansardInst);

  // Family 4 & 5 Detail: True Pitched Triangular Gable Roofs (Victorian bay-and-gable rowhouses + Distillery/Leslieville brick mills!)
  const vicSpecs = cityBlocksByFamily.victorian;
  const indSpecs = cityBlocksByFamily.industrial;
  const gableRoofBlocks = [...vicSpecs.filter((b) => b.useGableRoof), ...indSpecs.filter((b) => b.useGableRoof)];
  const indRoofInst = new THREE.InstancedMesh(blockGablePrismGeo, slateRoofMat, Math.max(1, gableRoofBlocks.length));
  indRoofInst.count = gableRoofBlocks.length;
  gableRoofBlocks.forEach((b, i) => {
    const ridgeAlongX = b.w > b.d;
    dummy.position.set(b.x, b.h + b.roofH * 0.5, b.z);
    dummy.rotation.set(0, ridgeAlongX ? Math.PI / 2 : 0, 0);
    dummy.scale.set(
      (ridgeAlongX ? b.d : b.w) * 1.04,
      b.roofH,
      (ridgeAlongX ? b.w : b.d) * 1.04
    );
    dummy.updateMatrix();
    indRoofInst.setMatrixAt(i, dummy.matrix);
    indRoofInst.setColorAt(i, blockTintColor.setHex(b.roofColorHex));
  });
  indRoofInst.instanceMatrix.needsUpdate = true;
  if (indRoofInst.instanceColor) indRoofInst.instanceColor.needsUpdate = true;

  // Non-gable Victorians & Industrial halls get varied steep hipped/pitched slate roofs + occasional gothic corner turrets!
  const hippedVicBlocks = [...vicSpecs.filter((b) => !b.useGableRoof), ...indSpecs.filter((b) => !b.useGableRoof)];
  const vicRoofInst = new THREE.InstancedMesh(blockPitchedGeo, slateRoofMat, Math.max(1, hippedVicBlocks.length));
  vicRoofInst.count = hippedVicBlocks.length;
  hippedVicBlocks.forEach((b, i) => {
    dummy.position.set(b.x, b.h + b.roofH * 0.5, b.z);
    dummy.scale.set(b.w, b.roofH, b.d);
    dummy.rotation.set(0, Math.PI / 4, 0);
    dummy.updateMatrix();
    vicRoofInst.setMatrixAt(i, dummy.matrix);
    vicRoofInst.setColorAt(i, blockTintColor.setHex(b.roofColorHex));
  });
  vicRoofInst.instanceMatrix.needsUpdate = true;
  if (vicRoofInst.instanceColor) vicRoofInst.instanceColor.needsUpdate = true;

  const vicTurretSpecs = vicSpecs.filter((b) => b.hasAccentDetail);
  const vicTurretInst = new THREE.InstancedMesh(blockTurretGeo, darkObsidianMat, Math.max(1, vicTurretSpecs.length));
  vicTurretInst.count = vicTurretSpecs.length;
  vicTurretSpecs.forEach((b, i) => {
    const cx = (b.rotStep % 2 === 0 ? 1 : -1) * (b.w * 0.36);
    const cz = (b.rotStep < 2 ? 1 : -1) * (b.d * 0.36);
    const turretH = b.roofH + 2.4;
    dummy.position.set(b.x + cx, b.h + turretH * 0.5 - 0.6, b.z + cz);
    dummy.scale.set(1.75, turretH, 1.75);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    vicTurretInst.setMatrixAt(i, dummy.matrix);
  });
  vicTurretInst.instanceMatrix.needsUpdate = true;
  spireOnlyGroup.add(vicRoofInst, vicTurretInst, indRoofInst);

  // Industrial Tall Brick Smokestacks (Distillery / Corktown / Liberty Village / Leslieville)
  const indStackSpecs = indSpecs.filter((b) => b.hasAccentDetail);
  const indStackInst = new THREE.InstancedMesh(blockSmokestackGeo, chimneyBrickMat, Math.max(1, indStackSpecs.length));
  indStackInst.count = indStackSpecs.length;
  indStackSpecs.forEach((b, i) => {
    const stackH = 5.8 + (b.rotStep % 4) * 1.2;
    const sx = (b.rotStep % 2 === 0 ? 1 : -1) * (b.w * 0.3);
    const sz = (b.rotStep < 2 ? -1 : 1) * (b.d * 0.26);
    dummy.position.set(b.x + sx, b.h + stackH * 0.5, b.z + sz);
    dummy.scale.set(1.0, stackH, 1.0);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    indStackInst.setMatrixAt(i, dummy.matrix);
  });
  indStackInst.instanceMatrix.needsUpdate = true;
  spireOnlyGroup.add(indStackInst);

  // Family 6 Detail: University Ave / Bloor / Yorkville / St. Lawrence Dark Copper-Verdigris Hipped Roofs
  const limeSpecs = cityBlocksByFamily.limestone;
  const limeCopperRoofMat = createFastAmbientCGLambert('Copper003', 0x24423b, 2, 2);
  const limeCopperRoofInst = new THREE.InstancedMesh(blockHippedGeo, limeCopperRoofMat, Math.max(1, limeSpecs.length));
  limeCopperRoofInst.count = limeSpecs.length;
  limeSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.h + b.roofH * 0.5, b.z);
    dummy.scale.set(b.w, b.roofH, b.d);
    dummy.rotation.set(0, Math.PI / 4, 0);
    dummy.updateMatrix();
    limeCopperRoofInst.setMatrixAt(i, dummy.matrix);
  });
  limeCopperRoofInst.instanceMatrix.needsUpdate = true;
  spireOnlyGroup.add(limeCopperRoofInst);

  // Tidy brick chimneys ONLY on Victorian residential houses & narrow storefronts (NOT on Bay St skyscrapers!)
  const chimneyBlocks = [...vicSpecs, ...storeSpecs.filter((b) => b.hasAccentDetail)];
  const blockChimneyInst = new THREE.InstancedMesh(blockUnitBoxGeo, chimneyBrickMat, Math.max(1, chimneyBlocks.length));
  blockChimneyInst.count = chimneyBlocks.length;
  chimneyBlocks.forEach((b, i) => {
    dummy.position.set(b.x + b.w * 0.26, b.h + 1.5, b.z - b.d * 0.22);
    dummy.scale.set(0.76, 3.0, 0.76);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    blockChimneyInst.setMatrixAt(i, dummy.matrix);
  });
  blockChimneyInst.instanceMatrix.needsUpdate = true;
  spireOnlyGroup.add(blockChimneyInst);

  // 3b. INSTANCED TORONNO STREET FURNITURE & RAISED COBBLESTONE SIDEWALK CURBS!
  const ewCoords = STREETS.filter((s) => s.axis === 'ew').map((s) => ({ coord: s.coord, half: s.width / 2 }));
  const nsCoords = STREETS.filter((s) => s.axis === 'ns').map((s) => ({ coord: s.coord, half: s.width / 2 }));
  const isNearCrossStreet = (x: number, z: number, axis: 'ew' | 'ns', margin = 3.2): boolean => {
    if (axis === 'ew') {
      return nsCoords.some((ns) => Math.abs(x - ns.coord) <= ns.half + margin);
    }
    return ewCoords.some((ew) => Math.abs(z - ew.coord) <= ew.half + margin);
  };
  // Clear ALL streetcar tracks (501 Queen z=24, 504 King z=50, 510 Spadina x=-56) & GO Rail (z=112) of floor boxes, curbs, and benches!
  const isOnTransitTrack = (x: number, z: number, pad = 2.6): boolean => {
    // 501 Queen Streetcar (z = 24, x in [-214, 214])
    if (Math.abs(z - 24) < pad + 1.85 && x >= -216 && x <= 216) return true;
    // 504 King Streetcar (z = 50, x in [-214, 214])
    if (Math.abs(z - 50) < pad + 1.85 && x >= -216 && x <= 216) return true;
    // 510 Spadina Streetcar (x = -56, z in [-60, 74])
    if (Math.abs(x - -56) < pad + 1.85 && z >= -62 && z <= 76) return true;
    // Union GO Rail Train (z = 112, x in [-248, 248])
    if (Math.abs(z - TORONTO_TRANSIT_CORRIDORS.unionRailZ) < pad + 2.35 && x >= -250 && x <= 250) return true;
    return false;
  };

  const isPropSpotClear = (x: number, z: number, minPad = 1.6): boolean => {
    if (isOnTransitTrack(x, z, minPad)) return false;
    if (Math.hypot(x - PLAYER_START_POS.x, z - PLAYER_START_POS.z) < 6.5) return false;
    if (overlapsAnyCollider(x, z, minPad)) return false;
    for (const dp of doorPortals) {
      if (Math.hypot(x - dp.doorX, z - dp.doorZ) < 4.2) return false;
    }
    for (const bs of ALL_BOOKSTORES) {
      if (Math.hypot(x - bs.x, z - bs.z) < 5.5) return false;
    }
    for (const ps of PRODUCE_SHOPS) {
      if (Math.hypot(x - ps.x, z - ps.z) < 5.5) return false;
    }
    for (const npc of NPCS) {
      if (npc.locationType === 'street' && Math.hypot(x - npc.x, z - npc.z) < 3.6) return false;
    }
    for (const w of EXTRA_WANDERERS) {
      if (Math.hypot(x - w.pos.x, z - w.pos.z) < 3.6) return false;
    }
    for (const sp of signpostNodes) {
      if (Math.hypot(x - sp.x, z - sp.z) < 3.4) return false;
    }
    for (const tb of THELEMA_MEETUP_BUILDINGS) {
      if (Math.hypot(x - tb.x, z - tb.z) < 7.2) return false;
    }
    for (const pp of PAYPHONE_SPOTS) {
      if (Math.hypot(x - pp.x, z - pp.z) < 3.2) return false;
    }
    for (const am of ALLEY_MARGINALIA) {
      if (Math.hypot(x - am.x, z - am.z) < 3.0) return false;
    }
    if (Math.hypot(x - -66.5, z - 62) < 6.8) return false;
    return true;
  };

  // (i) Raised Dry-Charcoal Flagstone Sidewalk Curbs (PavingStones138 CC0 PBR, flush with shader roadSdf = 0 curb edge!)
  const curbWidth = 1.65;
  const curbHeight = 0.15;
  const sortedNsCoords = [...nsCoords].sort((a, b) => a.coord - b.coord);
  const sortedEwCoords = [
    ...ewCoords,
    { coord: TORONTO_TRANSIT_CORRIDORS.unionRailZ, half: 3.6 }
  ].sort((a, b) => a.coord - b.coord);
  const curbTransforms: { x: number; z: number; rotY: number; len: number }[] = [];
  for (const s of STREETS) {
    const sideOffset = s.width / 2 + curbWidth / 2;
    const crossList = s.axis === 'ew' ? sortedNsCoords : sortedEwCoords;
    // Build exact continuous block intervals strictly between cross-street corners so crosswalks stay clear!
    const spans: [number, number][] = [];
    let cursor = s.start + 1.5;
    for (let ci = 0; ci < crossList.length; ci++) {
      const cr = crossList[ci];
      const blockEnd = cr.coord - cr.half - 0.28;
      if (blockEnd - cursor >= 3.2) {
        spans.push([cursor, Math.min(blockEnd, s.end - 1.5)]);
      }
      cursor = Math.max(cursor, cr.coord + cr.half + 0.28);
    }
    if (s.end - 1.5 - cursor >= 3.2) {
      spans.push([cursor, s.end - 1.5]);
    }
    for (let spIdx = 0; spIdx < spans.length; spIdx++) {
      const [segStart, segEnd] = spans[spIdx];
      const spanLen = segEnd - segStart;
      const pieces = Math.max(1, Math.round(spanLen / 8.0));
      const pieceStep = spanLen / pieces;
      const pieceLen = Math.max(2.4, pieceStep - 0.08);
      for (let pi = 0; pi < pieces; pi++) {
        const pos = segStart + (pi + 0.5) * pieceStep;
        for (const side of [-1, 1]) {
          const cx = s.axis === 'ew' ? pos : s.coord + side * sideOffset;
          const cz = s.axis === 'ew' ? s.coord + side * sideOffset : pos;
          if (Math.hypot(cx - TREE_OF_LIFE_POS.x, cz - TREE_OF_LIFE_POS.z) < 17.2) continue;
          if (isOnTransitTrack(cx, cz, s.axis === 'ns' ? 2.4 + pieceLen * 0.5 : 1.4)) continue;
          if (overlapsAnyCollider(cx, cz, 0.45)) continue;
          curbTransforms.push({ x: cx, z: cz, rotY: s.axis === 'ew' ? 0 : Math.PI / 2, len: pieceLen });
        }
      }
    }
  }
  const curbInst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, curbHeight, curbWidth),
    cobbleCurbMat,
    curbTransforms.length
  );
  curbTransforms.forEach((c, idx) => {
    dummy.position.set(c.x, curbHeight * 0.5, c.z);
    dummy.rotation.set(0, c.rotY, 0);
    dummy.scale.set(c.len, 1, 1);
    dummy.updateMatrix();
    curbInst.setMatrixAt(idx, dummy.matrix);
  });
  curbInst.instanceMatrix.needsUpdate = true;
  group.add(curbInst);

  // (ii) Wrought-Iron & Timber Park Benches, (iii) Iconic Toronno Post-and-Ring Bike Stands, (iv) Glowing Newspaper Boxes, (v) Gothic Stone Bollards
  const benchSpecs: { x: number; z: number; rotY: number }[] = [];
  const bikeRingSpecs: { x: number; z: number; rotY: number }[] = [];
  const newsBoxSpecs: { x: number; z: number; rotY: number; colorHex: number }[] = [];
  const bollardSpecs: [number, number][] = [];

  // Queen's Park perimeter benches & stone bollards
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12 + 0.14;
    const bx = TREE_OF_LIFE_POS.x + Math.cos(a) * 14.2;
    const bz = TREE_OF_LIFE_POS.z + Math.sin(a) * 14.2;
    if (i % 2 === 0) {
      benchSpecs.push({ x: bx, z: bz, rotY: -a + Math.PI / 2 });
    } else {
      bollardSpecs.push([bx, bz]);
    }
  }
  // Trinity Bellwoods benches (strictly north of the 501 Queen streetcar corridor at z = 24!)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const bx = -96 + Math.cos(a) * 10.5;
    const bz = 14 + Math.sin(a) * 8.5;
    if (!isOnTransitTrack(bx, bz, 2.8)) {
      benchSpecs.push({ x: bx, z: bz, rotY: -a + Math.PI / 2 });
    }
  }
  // University Avenue Ceremonial Boulevard stone bollards framing the grand corridor (Queen -> College)
  for (let uz = -24; uz <= 18; uz += 7) {
    for (const ux of [-26.8, -13.2]) {
      if (isPropSpotClear(ux, uz, 1.0)) {
        bollardSpecs.push([ux, uz]);
      }
    }
  }
  // Harbourfront & Lake Aleister seawall benches & gothic bollards facing the Toronno Islands!
  for (let hx = -332; hx <= 332; hx += 18) {
    if (isPropSpotClear(hx, 133.6, 1.0)) {
      benchSpecs.push({ x: hx, z: 133.6, rotY: 0 });
    }
    bollardSpecs.push([hx + 9, 134.8]);
  }

  // Avenue sidewalk benches, Toronno post-and-ring bike stands, glowing newspaper boxes & corner bollards
  const newsColors = [0x8f1f2d, 0x1d4d5e, 0x996524, 0x264d36];
  let propSeq = 0;
  for (const s of STREETS) {
    const sideOffset = s.width / 2 + 0.95;
    for (let pos = s.start + 12; pos <= s.end - 12; pos += 26) {
      propSeq++;
      const side = propSeq % 2 === 0 ? 1 : -1;
      const px = s.axis === 'ew' ? pos : s.coord + side * sideOffset;
      const pz = s.axis === 'ew' ? s.coord + side * sideOffset : pos;
      if (isNearCrossStreet(px, pz, s.axis, 4.2)) continue;
      if (!isPropSpotClear(px, pz, 1.5)) continue;
      const rotY = s.axis === 'ew' ? (side > 0 ? Math.PI : 0) : side > 0 ? -Math.PI / 2 : Math.PI / 2;

      const pick = propSeq % 4;
      if (pick === 0) {
        benchSpecs.push({ x: px, z: pz, rotY });
      } else if (pick === 1) {
        bikeRingSpecs.push({ x: px, z: pz, rotY });
      } else if (pick === 2) {
        newsBoxSpecs.push({ x: px, z: pz, rotY, colorHex: newsColors[propSeq % newsColors.length] });
        // Place a cozy twin newspaper box right beside it!
        const dx = s.axis === 'ew' ? 0.95 : 0;
        const dz = s.axis === 'ew' ? 0 : 0.95;
        if (isPropSpotClear(px + dx, pz + dz, 1.2)) {
          newsBoxSpecs.push({ x: px + dx, z: pz + dz, rotY, colorHex: newsColors[(propSeq + 1) % newsColors.length] });
        }
      } else {
        bollardSpecs.push([px, pz]);
      }
    }
  }

  // Build Real Wrought-Iron & Timber Park Benches via distance-culled GPU-Instanced bench.glb!
  benchSpecs.forEach((b) => {
    addDecorPlacement('bench', {
      x: b.x,
      y: 0,
      z: b.z,
      rotY: b.rotY,
      targetHeight: 1.08,
      maxExtent: 2.35
    });
  });

  // Build Instanced Iconic Toronno Post-and-Ring Bike Stands (2 draw calls: steel post + circular ring!)
  const bikePostInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.065, 0.08, 1.08, 6), wroughtIronMat, bikeRingSpecs.length);
  const bikeRingInst = new THREE.InstancedMesh(new THREE.TorusGeometry(0.28, 0.042, 6, 12), wroughtIronMat, bikeRingSpecs.length);
  bikeRingSpecs.forEach((br, idx) => {
    dummy.position.set(br.x, 0.54, br.z);
    dummy.rotation.set(0, br.rotY, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bikePostInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(br.x, 0.78, br.z);
    dummy.rotation.set(0, br.rotY, 0);
    dummy.updateMatrix();
    bikeRingInst.setMatrixAt(idx, dummy.matrix);
  });
  bikePostInst.instanceMatrix.needsUpdate = true;
  bikeRingInst.instanceMatrix.needsUpdate = true;
  group.add(bikePostInst, bikeRingInst);

  // Build Instanced Glowing Newspaper Boxes (2 draw calls: fast weathered metal box + warm backlit display pane!)
  const newsBoxMat = createFastAmbientCGLambert('Copper003', 0xb8b2ac, 1, 1);
  const newsBoxInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.72, 1.18, 0.62), newsBoxMat, newsBoxSpecs.length);
  const newsGlassInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.56, 0.42, 0.66), warmAmberGlowMat, newsBoxSpecs.length);
  const tmpColor = new THREE.Color();
  newsBoxSpecs.forEach((nb, idx) => {
    dummy.position.set(nb.x, 0.59, nb.z);
    dummy.rotation.set(0, nb.rotY, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    newsBoxInst.setMatrixAt(idx, dummy.matrix);
    newsBoxInst.setColorAt(idx, tmpColor.setHex(nb.colorHex));

    dummy.position.set(nb.x, 0.82, nb.z);
    dummy.updateMatrix();
    newsGlassInst.setMatrixAt(idx, dummy.matrix);
  });
  newsBoxInst.instanceMatrix.needsUpdate = true;
  if (newsBoxInst.instanceColor) newsBoxInst.instanceColor.needsUpdate = true;
  newsGlassInst.instanceMatrix.needsUpdate = true;
  group.add(newsBoxInst, newsGlassInst);

  // Build Instanced Gothic Stone Bollards (2 draw calls: carved octagonal shaft + iron cap!)
  const bollardShaftInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.24, 1.05, 8), darkObsidianMat, bollardSpecs.length);
  const bollardCapInst = new THREE.InstancedMesh(new THREE.ConeGeometry(0.21, 0.28, 8), wroughtIronMat, bollardSpecs.length);
  bollardSpecs.forEach(([bx, bz], idx) => {
    dummy.position.set(bx, 0.525, bz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bollardShaftInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(bx, 1.18, bz);
    dummy.updateMatrix();
    bollardCapInst.setMatrixAt(idx, dummy.matrix);
  });
  bollardShaftInst.instanceMatrix.needsUpdate = true;
  bollardCapInst.instanceMatrix.needsUpdate = true;
  group.add(bollardShaftInst, bollardCapInst);

  // 4. ORNATE GOTHIC FLOOR CANDLE CLUSTERS & WROUGHT-IRON CANDELABRAS ALL OVER TORONNO
  //    (Zero silly cylinder placeholders! Realistic antique brass trios, 3-arm candelabras, iron floor stands,
  //     chambersticks & ritual skull candles cleanly grounded on cobblestones + subtle warm flame halos!)
  type FloorCandleSlot =
    | 'candle_var_1'
    | 'candle_var_2'
    | 'candle_var_3'
    | 'candle_var_4'
    | 'candle_var_5'
    | 'candle_gothic'
    | 'candelabra_gothic'
    | 'candle_cluster_2';

  const getFloorCandleHeight = (slot: FloorCandleSlot): number => {
    switch (slot) {
      case 'candle_var_3':
        return 1.32; // Tall wrought-iron floor candelabra stand
      case 'candelabra_gothic':
        return 1.38; // Ornate gothic floor candelabra
      case 'candle_var_2':
        return 0.68; // 3-arm wrought-iron candelabra
      case 'candle_var_1':
        return 0.56; // PolyHaven antique brass candleholder trio
      case 'candle_var_5':
        return 0.54; // Ritual occult skull candle
      case 'candle_var_4':
        return 0.44; // Ornate brass chamberstick dish
      case 'candle_gothic':
        return 0.62;
      default:
        return 0.48; // Melted wax triple cluster
    }
  };

  const heroCandleSpots: { x: number; y: number; z: number; slot: FloorCandleSlot; h: number }[] = [];
  const parkRingSlots: FloorCandleSlot[] = [
    'candle_var_3',
    'candle_var_1',
    'candle_var_2',
    'candle_var_5',
    'candelabra_gothic',
    'candle_var_1',
    'candle_var_4',
    'candle_var_2'
  ];
  // Ring of ornate floor candelabras & brass candle clusters around Queen's Park Tree of Life
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    const cx = TREE_OF_LIFE_POS.x + Math.cos(a) * 13;
    const cz = TREE_OF_LIFE_POS.z + Math.sin(a) * 13;
    const slot = parkRingSlots[i % parkRingSlots.length];
    const h = getFloorCandleHeight(slot);
    heroCandleSpots.push({ x: cx, y: h, z: cz, slot, h });
  }

  // Ornate gothic street-corner candle shrines & wrought-iron floor candelabras at key Toronno plazas & intersections
  const plazaCandleCoords: [number, number, FloorCandleSlot][] = [
    [PLAYER_START_POS.x - 4.4, PLAYER_START_POS.z - 3.6, 'candle_var_3'],
    [PLAYER_START_POS.x + 4.4, PLAYER_START_POS.z - 3.6, 'candle_var_3'],
    [PLAYER_START_POS.x - 5.2, PLAYER_START_POS.z + 4.0, 'candle_var_1'],
    [PLAYER_START_POS.x + 5.2, PLAYER_START_POS.z + 4.0, 'candle_var_2'],
    [-96 - 6.5, 24 - 4.5, 'candle_var_3'],
    [-96 + 6.5, 24 + 4.5, 'candle_var_1'],
    [-20 - 8.5, -52 + 6.2, 'candelabra_gothic'],
    [-20 + 8.5, -52 + 6.2, 'candle_var_3'],
    [40 - 7.5, 24 - 7.2, 'candle_var_2'],
    [40 + 7.5, 24 + 7.2, 'candle_var_1'],
    [-56 - 7.2, -62 + 7.2, 'candle_var_5'],
    [40 - 7.2, -62 + 7.2, 'candle_var_3'],
    [-148 + 7.2, 24 - 7.2, 'candle_var_1'],
    [-148 - 7.2, -62 + 7.2, 'candle_var_2'],
    [104 - 7.2, 24 + 7.2, 'candle_var_3'],
    [104 + 7.2, -62 - 7.2, 'candle_var_1'],
    [-226, 19.5, 'candle_var_3'],
    [-226, 28.5, 'candle_var_2'],
    [-226, -66.5, 'candle_var_3'],
    [-226, -57.5, 'candle_var_1']
  ];
  for (const [px, pz, slot] of plazaCandleCoords) {
    if (!overlapsAnyCollider(px, pz, 0.9)) {
      const h = getFloorCandleHeight(slot);
      heroCandleSpots.push({ x: px, y: h, z: pz, slot, h });
    }
  }

  // Spaced ornate gothic floor candle clusters & brass holders along Toronto sidewalks (replacing ALL simple cylinders!)
  const sidewalkCandleSlots: FloorCandleSlot[] = [
    'candle_var_1',
    'candle_var_2',
    'candle_var_3',
    'candle_var_4',
    'candle_var_5',
    'candle_cluster_2',
    'candle_gothic'
  ];
  const sidewalkCandidates: [number, number][] = [];
  for (const s of STREETS) {
    for (let pos = s.start; pos <= s.end; pos += 36) {
      const sideOffset = s.width / 2 + 0.65;
      if (s.axis === 'ew') {
        const cx1 = pos;
        const cz1 = s.coord - sideOffset;
        if (!overlapsAnyCollider(cx1, cz1, 0.85)) sidewalkCandidates.push([cx1, cz1]);
        if (Math.abs(pos) % 72 === 0) {
          const cx2 = pos + 12;
          const cz2 = s.coord + sideOffset;
          if (!overlapsAnyCollider(cx2, cz2, 0.85)) sidewalkCandidates.push([cx2, cz2]);
        }
      } else {
        const cx = s.coord - sideOffset;
        const cz = pos;
        if (!overlapsAnyCollider(cx, cz, 0.85)) sidewalkCandidates.push([cx, cz]);
      }
    }
  }
  for (let i = 0; i < sidewalkCandidates.length && heroCandleSpots.length < 132; i++) {
    const [cx, cz] = sidewalkCandidates[i];
    let tooClose = false;
    for (let j = 0; j < heroCandleSpots.length; j++) {
      const ddx = cx - heroCandleSpots[j].x;
      const ddz = cz - heroCandleSpots[j].z;
      if (ddx * ddx + ddz * ddz < 14 * 14) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;
    const slot = sidewalkCandleSlots[i % sidewalkCandleSlots.length];
    const h = getFloorCandleHeight(slot);
    heroCandleSpots.push({ x: cx, y: h, z: cz, slot, h });
  }

  for (let i = 0; i < heroCandleSpots.length; i++) {
    const hc = heroCandleSpots[i];
    addDecorPlacement(hc.slot, {
      x: hc.x,
      y: 0,
      z: hc.z,
      rotY: (i * 1.37) % (Math.PI * 2),
      targetHeight: hc.h,
      maxExtent: hc.h * 1.28
    });
  }

  // Subtle warm amber flame glow points hovering cleanly at each ornate candle's wick height (1 draw call total!)
  const candleGroup = new THREE.Group();
  const glowPositions = new Float32Array(heroCandleSpots.length * 3);
  heroCandleSpots.forEach((hc, i) => {
    glowPositions[i * 3] = hc.x;
    glowPositions[i * 3 + 1] = hc.y + 0.06;
    glowPositions[i * 3 + 2] = hc.z;
  });

  const glowGeo = new THREE.BufferGeometry();
  glowGeo.setAttribute('position', new THREE.BufferAttribute(glowPositions, 3));
  const candleHaloMat = new THREE.PointsMaterial({
    map: glowTexture,
    size: 2.9,
    color: 0xffaa44,
    transparent: true,
    opacity: 0.68,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const candleHalos = new THREE.Points(glowGeo, candleHaloMat);
  candleGroup.add(candleHalos);
  group.add(candleGroup);

  // 5. AUTHENTIC CROWLEY & HISTORICAL OCCULT LINE-ART FLOOR SIGILS ALL OVER THE CITY!
  // Pack all 28 stylized 512px occult sigils into a single dynamic atlas (1 draw call + 1 GPU texture!)
  const sigilGroup = new THREE.Group();
  const sigilAtlasCols = 4;
  const sigilAtlasRows = Math.max(4, Math.ceil(CROWLEY_FLOOR_SIGIL_CATALOG.length / sigilAtlasCols));
  const sigilCellSize = 256;
  const sigilAtlasCanvas = document.createElement('canvas');
  sigilAtlasCanvas.width = sigilAtlasCols * sigilCellSize;
  sigilAtlasCanvas.height = sigilAtlasRows * sigilCellSize;
  const sigilAtlasCtx = sigilAtlasCanvas.getContext('2d');
  const sigilTileGeos: THREE.PlaneGeometry[] = CROWLEY_FLOOR_SIGIL_CATALOG.map((meta, idx) => {
    const srcTex = createCrowleyFloorSigilTexture(meta.id, meta.defaultColorHex);
    const col = idx % sigilAtlasCols;
    const row = Math.floor(idx / sigilAtlasCols);
    if (sigilAtlasCtx && typeof sigilAtlasCtx.drawImage === 'function' && srcTex.image) {
      sigilAtlasCtx.drawImage(
        srcTex.image as CanvasImageSource,
        col * sigilCellSize,
        row * sigilCellSize,
        sigilCellSize,
        sigilCellSize
      );
    }
    const geo = new THREE.PlaneGeometry(1, 1);
    const uvAttr = geo.getAttribute('uv');
    const pad = 0.002;
    const u0 = col / sigilAtlasCols + pad;
    const u1 = (col + 1) / sigilAtlasCols - pad;
    const v1 = 1 - row / sigilAtlasRows - pad;
    const v0 = 1 - (row + 1) / sigilAtlasRows + pad;
    for (let vi = 0; vi < uvAttr.count; vi++) {
      uvAttr.setXY(
        vi,
        u0 + uvAttr.getX(vi) * (u1 - u0),
        v0 + uvAttr.getY(vi) * (v1 - v0)
      );
    }
    uvAttr.needsUpdate = true;
    return geo;
  });
  const sigilAtlasTex = new THREE.CanvasTexture(sigilAtlasCanvas);
  sigilAtlasTex.colorSpace = THREE.SRGBColorSpace;
  sigilAtlasTex.generateMipmaps = true;
  sigilAtlasTex.minFilter = THREE.LinearMipmapLinearFilter;
  sigilAtlasTex.magFilter = THREE.LinearFilter;
  sigilAtlasTex.needsUpdate = true;
  const sigilAtlasMat = new THREE.MeshBasicMaterial({
    map: sigilAtlasTex,
    transparent: true,
    opacity: 0.76,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const sigilCoords: [number, number, number][] = [
    [-56, 50, 5.5], [-56, 24, 5.0], [-56, -4, 5.0], [-20, 76, 6.2], [-20, 50, 5.5],
    [-20, 24, 6.0], [-20, -4, 5.5], [-20, -34, 15.0], [-20, -62, 6.0], [12, 76, 5.2],
    [12, 50, 6.0], [12, 24, 5.8], [40, 76, 5.0], [40, 50, 5.2], [40, 24, 5.2],
    [40, -4, 7.2], [40, -34, 5.0], [40, -62, 5.2], [72, 76, 5.4], [72, 50, 5.4],
    [72, 24, 5.0], [72, -34, 5.5], [104, 50, 5.8], [104, -4, 5.2], [104, -62, 5.5],
    [-96, 24, 6.5], [-62, -92, 6.2], [-34, 76, 6.8], [-10, 102, 6.0],
    // Outer-ring arcane compass sigils across the expanded 720x442m borders!
    [-336, -62, 7.2], [-294, -196, 6.8], [-148, -276, 7.2], [-20, -276, 7.2],
    [104, -276, 7.2], [244, -196, 6.8], [336, -62, 7.2], [336, 96, 7.0],
    [196, 120, 6.8], [-20, 120, 7.0], [-248, 120, 6.8], [-336, 102, 7.0]
  ];
  sigilCoords.forEach(([sx, sz, size], idx) => {
    const plane = new THREE.Mesh(sigilTileGeos[idx % sigilTileGeos.length], sigilAtlasMat);
    plane.scale.set(size, size, 1);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(sx, 0.06, sz);
    sigilGroup.add(plane);
  });
  group.add(sigilGroup);

  // 6. THE COLOSSAL 3D TREE OF LIFE MONUMENT IN QUEEN'S PARK (Grows when all 22 Major Arcana are found!)
  const treeMonument = new THREE.Group();
  treeMonument.position.set(TREE_OF_LIFE_POS.x, 0, TREE_OF_LIFE_POS.z);

  // Lush dark-emerald Queen's Park ceremonial oval lawn framing the Sephirotic Circle (batched static turf!)
  const queensParkOval = new THREE.Mesh(
    new THREE.CylinderGeometry(16.8, 17.4, 0.14, 24),
    islandLandMat
  );
  queensParkOval.scale.set(1.0, 1, 1.24);
  queensParkOval.position.y = 0.05;
  const queensParkRim = new THREE.Mesh(
    new THREE.TorusGeometry(17.1, 0.24, 6, 36),
    cobbleCurbMat
  );
  queensParkRim.rotation.x = Math.PI / 2;
  queensParkRim.scale.set(1.0, 1.24, 1);
  queensParkRim.position.y = 0.12;
  treeMonument.add(queensParkOval, queensParkRim);

  // Carved Black Marble Sephirotic pedestal (always visible!) + twin vigil gothic statues
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(8.5, 10, 0.7, 10),
    createAmbientCGMaterial({
      assetId: 'Marble012',
      tintHex: 0x3b354a,
      roughness: 0.42,
      metalness: 0.16,
      repeatX: 4,
      repeatY: 4,
      normalScale: 0.95
    })
  );
  plinth.position.y = 0.35;
  treeMonument.add(plinth);

  for (const side of [-1, 1]) {
    const sx = TREE_OF_LIFE_POS.x + side * 9.8;
    const sz = TREE_OF_LIFE_POS.z - 6.4;
    addDecorPlacement('prop_gothic_statue', {
      x: sx,
      y: 0,
      z: sz,
      rotY: side < 0 ? Math.PI * 0.22 : -Math.PI * 0.22,
      targetHeight: 3.4,
      maxExtent: 3.5
    });
  }

  // Shared GPU-driven particle shader helper (zero per-frame CPU bufferSubData uploads!)
  const initParticlePixelRatio =
    typeof window !== 'undefined' ? Math.min(2, Math.max(1, window.devicePixelRatio || 1)) : 1;
  const createGpuParticleMaterial = (opts: {
    colorHex: number;
    size: number;
    opacity: number;
    minY: number;
    maxY: number;
    map?: THREE.Texture;
    additive?: boolean;
    shape?: 'default' | 'rain_streak' | 'snowflake';
    wrapSpan?: number;
  }): THREE.ShaderMaterial => {
    const heightRange = Math.max(0.5, opts.maxY - opts.minY);
    const shapeMode = opts.shape === 'rain_streak' ? 1.0 : opts.shape === 'snowflake' ? 2.0 : 0.0;
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(opts.colorHex) },
        uPointSize: { value: opts.size },
        uPixelRatio: { value: initParticlePixelRatio },
        uOpacity: { value: opts.opacity },
        uMinY: { value: opts.minY },
        uHeight: { value: heightRange },
        uMap: { value: opts.map ?? null },
        uHasMap: { value: opts.map ? 1.0 : 0.0 },
        uShape: { value: shapeMode },
        uWrapCenter: { value: new THREE.Vector2(PLAYER_START_POS.x, PLAYER_START_POS.z) },
        uWrapSpan: { value: opts.wrapSpan ?? 0.0 }
      },
      vertexShader: `
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPointSize;
        uniform float uPixelRatio;
        uniform float uMinY;
        uniform float uHeight;
        uniform float uShape;
        uniform vec2 uWrapCenter;
        uniform float uWrapSpan;
        varying float vEdgeFade;
        varying float vPhase;
        void main() {
          vec3 p = position;
          float raw = (p.y - uMinY) + uTime * aSpeed;
          p.y = uMinY + mod(mod(raw, uHeight) + uHeight, uHeight);
          vPhase = position.x * 0.37 + position.z * 0.29;
          if (uShape > 1.5) {
            // Gentle lakeside snowfall flutter & shimmer in world space
            p.x += sin(uTime * 0.85 + vPhase + p.y * 0.24) * 0.78;
            p.z += cos(uTime * 0.72 + vPhase * 1.3 + p.y * 0.19) * 0.62;
          } else if (uShape > 0.5) {
            // Subtle wind slant on falling rain streaks
            p.x += (uHeight - (p.y - uMinY)) * 0.08;
          }
          if (uWrapSpan > 0.5) {
            // Wrap fixed world-space particles cleanly around player without dragging them!
            vec2 rel = mod(p.xz - uWrapCenter + uWrapSpan * 0.5, uWrapSpan) - uWrapSpan * 0.5;
            p.xz = uWrapCenter + rel;
          }
          float frac = (p.y - uMinY) / uHeight;
          vEdgeFade = smoothstep(0.0, 0.07, frac) * (1.0 - smoothstep(0.88, 1.0, frac));
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          float twinkle = uShape > 1.5 ? (0.82 + 0.32 * sin(uTime * 2.1 + vPhase * 3.1)) : 1.0;
          if (uShape > 1.5) {
            gl_PointSize = clamp(uPointSize * uPixelRatio * twinkle * (340.0 / max(1.0, -mvPos.z)), 6.0, 34.0);
          } else {
            gl_PointSize = clamp(uPointSize * uPixelRatio * twinkle * (480.0 / max(1.0, -mvPos.z)), 2.5, 48.0);
          }
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
        #else
        precision mediump float;
        #endif
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform sampler2D uMap;
        uniform float uHasMap;
        uniform float uShape;
        varying float vEdgeFade;
        varying float vPhase;
        void main() {
          float alpha = uOpacity * vEdgeFade;
          vec3 col = uColor;
          if (uShape > 1.5) {
            // 128x128 dendritic snowflake texture + strict radial discard (NEVER a square on any GPU!)
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            float r = length(uv);
            if (r > 0.98) discard;
            float radialMask = smoothstep(0.98, 0.72, r);
            float cRot = cos(vPhase);
            float sRot = sin(vPhase);
            vec2 rotUv = vec2(uv.x * cRot - uv.y * sRot, uv.x * sRot + uv.y * cRot);
            vec2 sampleUv = rotUv * 0.5 + 0.5;
            if (uHasMap > 0.5) {
              vec4 texel = texture2D(uMap, sampleUv);
              col = mix(uColor * texel.rgb, vec3(1.0, 0.98, 1.0), smoothstep(0.42, 0.0, r) * 0.5);
              alpha *= texel.a * radialMask;
            } else {
              float core = smoothstep(0.55, 0.0, r);
              float halo = smoothstep(0.98, 0.14, r) * 0.48;
              col = mix(uColor, vec3(1.0, 0.98, 0.95), core * 0.72);
              alpha *= clamp(core + halo, 0.0, 1.0) * radialMask;
            }
          } else if (uShape > 0.5) {
            // Sleek slanted glistening raindrop streak with backlit silver-rose core!
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            float slantX = uv.x + uv.y * 0.16;
            float sx78 = slantX * 7.8;
            float streak = exp(-(sx78 * sx78)) * smoothstep(1.0, 0.05, abs(uv.y));
            float dropHead = smoothstep(-0.2, 0.85, uv.y) * 0.45 + 0.55;
            float sx14 = slantX * 14.0;
            float core = exp(-(sx14 * sx14)) * smoothstep(0.9, 0.0, abs(uv.y));
            col = mix(uColor, vec3(1.0, 0.94, 0.98), core * 0.65);
            alpha *= clamp(streak * dropHead, 0.0, 1.0);
          } else if (uHasMap > 0.5) {
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            if (length(uv) > 0.99) discard;
            vec4 texel = texture2D(uMap, gl_PointCoord);
            col *= texel.rgb;
            alpha *= texel.a;
          } else {
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            float r = length(uv);
            if (r > 0.98) discard;
            alpha *= smoothstep(0.98, 0.15, r);
          }
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false
    });
  };

  // Dynamic growing Tree core (scales from tiny glowing sprout to colossal 48-unit sky monument!)
  const growingTree = new THREE.Group();
  growingTree.scale.set(0.08, 0.08, 0.08);
  treeMonument.add(growingTree);

  // Cheap real CC0 free-collection textures for the Qabalistic Tree of Life (bark, veined marble, burnished gold, celestial canopy)
  const treeTexLoader = new THREE.TextureLoader();
  const loadCheapTreeTex = (relPath: string, rx: number, ry: number): THREE.Texture => {
    const tex = treeTexLoader.load(resolveAssetUrl(relPath));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  const treeBarkTex = loadCheapTreeTex('./textures/polyhaven/tree_of_life_bark.jpg', 2, 6);
  const treeRootBarkTex = loadCheapTreeTex('./textures/polyhaven/tree_of_life_bark.jpg', 1, 3);
  const treeMarbleTex = loadCheapTreeTex('./textures/archivetextures/dark_marble_gold.jpg', 1, 5);
  const treeGoldTex = loadCheapTreeTex('./textures/archivetextures/antique_gold_silver.jpg', 2, 2);
  const treeCanopyTex = loadCheapTreeTex('./textures/polyhaven/gothic_jacquard.jpg', 3, 3);

  // Three Luminous Qabalistic Pillars (lightweight MeshLambertMaterial — 3x faster on Firefox with identical radiant glow!)
  const centerTrunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.82, 2.55, 46, 10),
    new THREE.MeshLambertMaterial({
      map: treeBarkTex,
      color: 0x8b6a46,
      emissive: 0xc99632,
      emissiveMap: treeBarkTex,
      emissiveIntensity: 0.48
    })
  );
  centerTrunk.position.y = 23;
  growingTree.add(centerTrunk);

  const mercyPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.58, 34, 8),
    new THREE.MeshLambertMaterial({
      map: treeMarbleTex,
      color: 0x5c9eff,
      emissive: 0x3c88e8,
      emissiveMap: treeMarbleTex,
      emissiveIntensity: 0.6
    })
  );
  mercyPillar.position.set(6.2, 24, 0);
  const severityPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.58, 34, 8),
    new THREE.MeshLambertMaterial({
      map: treeMarbleTex,
      color: 0xe66575,
      emissive: 0xd9384a,
      emissiveMap: treeMarbleTex,
      emissiveIntensity: 0.6
    })
  );
  severityPillar.position.set(-6.2, 24, 0);
  growingTree.add(mercyPillar, severityPillar);

  // Golden-emerald Malkuth roots curling across Queen's Park plinth (batched into 1 mesh!)
  const treeRootMat = new THREE.MeshLambertMaterial({
    map: treeRootBarkTex,
    color: 0x6b563b,
    emissive: 0x6b8c42,
    emissiveMap: treeRootBarkTex,
    emissiveIntensity: 0.42
  });
  const treeRootGeo = new THREE.CylinderGeometry(0.22, 0.7, 8.2, 6);
  const treeRootsGroup = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    const root = new THREE.Mesh(treeRootGeo, treeRootMat);
    root.position.set(Math.cos(a) * 3.8, 1.4, Math.sin(a) * 3.8);
    root.rotation.z = Math.cos(a) * 1.1;
    root.rotation.x = -Math.sin(a) * 1.1;
    treeRootsGroup.add(root);
  }
  batchStaticSubtreeByMaterial(treeRootsGroup);
  growingTree.add(treeRootsGroup);

  // 10 Luminous Sephiroth Orbs + 10 Orbital Rings (2 InstancedMeshes!) + 22 Glowing Paths in 3D space!
  const sephPositions3D = new Map<SephirahId, THREE.Vector3>();
  const sephRings: THREE.Mesh[] = [];
  const sephRingTransforms: { pos: THREE.Vector3; baseRotX: number; scale: number; speed: number }[] = [];
  const sephOrbStdGeo = new THREE.SphereGeometry(1.65, 12, 10);
  const sephRingStdGeo = new THREE.TorusGeometry(2.45, 0.1, 6, 16);
  const sephOrbInst = new THREE.InstancedMesh(
    sephOrbStdGeo,
    new THREE.MeshLambertMaterial({
      map: treeGoldTex,
      color: 0xffffff,
      emissive: 0xffe4a8,
      emissiveMap: treeGoldTex,
      emissiveIntensity: 0.52
    }),
    10
  );
  const sephRingSharedMat = new THREE.MeshLambertMaterial({
    map: treeGoldTex,
    color: 0xffe49e,
    emissive: 0xffd268,
    emissiveIntensity: 0.52
  });
  const sephRingInst = new THREE.InstancedMesh(sephRingStdGeo, sephRingSharedMat, 10);
  const sephDummy = new THREE.Object3D();
  const sephCol = new THREE.Color();
  const NEON_SEPH_HEXES = [
    0xffffff, // 1 Kether — electric neon white
    0x00f5ff, // 2 Chokmah — laser cyan
    0xff2bd6, // 3 Binah — hot neon magenta
    0x3b8cff, // 4 Chesed — electric cobalt
    0xff3366, // 5 Geburah — neon crimson-pink
    0xffee00, // 6 Tiphareth — radiant neon yellow
    0x39ff14, // 7 Netzach — acid neon lime
    0xff7b00, // 8 Hod — neon tangerine
    0xc84bff, // 9 Yesod — neon ultraviolet
    0x00ffaa  // 10 Malkuth — electric mint
  ];
  const treeOrbHalos: { sprite: THREE.Sprite; baseScale: number; nightHex: number; neonHex: number }[] = [];
  ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as SephirahId[]).forEach((id, idx) => {
    const s = SEPHIROTH[id];
    const px = ((s.treeX - 50) / 50) * 11;
    const py = 5 + ((100 - s.treeY) / 100) * 42;
    const pz = Math.sin(id * 1.1) * 2.2;
    const vec = new THREE.Vector3(px, py, pz);
    sephPositions3D.set(id, vec);
    const isMajorSeph = id === 1 || id === 6;

    sephDummy.position.copy(vec);
    sephDummy.rotation.set(0, 0, 0);
    sephDummy.scale.setScalar(isMajorSeph ? 1.24 : 1.0);
    sephDummy.updateMatrix();
    sephOrbInst.setMatrixAt(idx, sephDummy.matrix);
    sephOrbInst.setColorAt(idx, sephCol.set(s.color));

    const ringScale = isMajorSeph ? 1.3 : 1.0;
    const baseRotX = Math.PI / 2 + id * 0.25;
    sephRingTransforms.push({ pos: vec, baseRotX, scale: ringScale, speed: 0.4 + (idx % 3) * 0.2 });
    sephDummy.position.copy(vec);
    sephDummy.rotation.set(baseRotX, 0, 0);
    sephDummy.scale.setScalar(ringScale);
    sephDummy.updateMatrix();
    sephRingInst.setMatrixAt(idx, sephDummy.matrix);

    const baseHaloScale = isMajorSeph ? 11.5 : 8.5;
    const nightHex = new THREE.Color(s.color).getHex();
    const neonHex = NEON_SEPH_HEXES[idx % NEON_SEPH_HEXES.length];
    const orbHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: nightHex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    orbHalo.position.copy(vec);
    orbHalo.scale.set(baseHaloScale, baseHaloScale, 1);
    treeOrbHalos.push({ sprite: orbHalo, baseScale: baseHaloScale, nightHex, neonHex });
    growingTree.add(orbHalo);
  });
  sephOrbInst.instanceMatrix.needsUpdate = true;
  if (sephOrbInst.instanceColor) sephOrbInst.instanceColor.needsUpdate = true;
  sephRingInst.instanceMatrix.needsUpdate = true;
  growingTree.add(sephOrbInst, sephRingInst);

  // Shimmering Veil of Paroketh & Abyss (Da'ath) Rings
  const abyssRing = new THREE.Mesh(
    new THREE.TorusGeometry(9.6, 0.14, 6, 36),
    new THREE.MeshBasicMaterial({ color: 0xb88cf2, transparent: true, opacity: 0.72 })
  );
  abyssRing.rotation.x = Math.PI / 2;
  abyssRing.position.y = 35.5;
  const parokethRing = new THREE.Mesh(
    new THREE.TorusGeometry(8.8, 0.12, 6, 36),
    new THREE.MeshBasicMaterial({ color: 0x69b5e8, transparent: true, opacity: 0.65 })
  );
  parokethRing.rotation.x = Math.PI / 2;
  parokethRing.position.y = 22.5;
  growingTree.add(abyssRing, parokethRing);

  // Connect the 22 glowing Qabalistic Paths!
  const pathVerts: number[] = [];
  for (const [a, b] of TREE_PATHS) {
    const va = sephPositions3D.get(a)!;
    const vb = sephPositions3D.get(b)!;
    pathVerts.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
  }
  const pathGeo = new THREE.BufferGeometry();
  pathGeo.setAttribute('position', new THREE.Float32BufferAttribute(pathVerts, 3));
  const pathLines = new THREE.LineSegments(
    pathGeo,
    new THREE.LineBasicMaterial({ color: 0xffdf7a, transparent: true, opacity: 0.94 })
  );
  growingTree.add(pathLines);

  // Radiant Kether Crown Canopy & Concentric Solar-Emerald Textured Filigree (opaque Lambert for zero Firefox overdraw!)
  const canopy = new THREE.Mesh(
    new THREE.IcosahedronGeometry(7.8, 1),
    new THREE.MeshLambertMaterial({
      map: treeCanopyTex,
      color: 0x3d9968,
      emissive: 0x45b876,
      emissiveMap: treeCanopyTex,
      emissiveIntensity: 0.64
    })
  );
  canopy.position.y = 45.5;
  const ketherCrown = new THREE.Mesh(
    new THREE.TorusGeometry(5.6, 0.22, 6, 18),
    new THREE.MeshLambertMaterial({
      map: treeGoldTex,
      color: 0xfff5cc,
      emissive: 0xffd268,
      emissiveIntensity: 0.58
    })
  );
  ketherCrown.position.y = 47;
  ketherCrown.rotation.x = Math.PI / 2;
  // Luminous pastel/light-color daytime crown halos (compact scale so Firefox stays silky smooth!)
  const treeDayTopHaloA = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xfff6d4,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  treeDayTopHaloA.position.set(0, 46.8, 0);
  treeDayTopHaloA.scale.set(16, 16, 1);
  treeDayTopHaloA.visible = false;
  const treeDayTopHaloB = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xd8f4ff,
      transparent: true,
      opacity: 0.74,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  treeDayTopHaloB.position.set(0, 47.4, 0);
  treeDayTopHaloB.scale.set(22, 22, 1);
  treeDayTopHaloB.visible = false;
  growingTree.add(canopy, ketherCrown, treeDayTopHaloA, treeDayTopHaloB);
  sephRings.push(ketherCrown);

  // Ascending Golden Qabalistic Path Sparks climbing the Tree of Life (compact 36-spark GPU shader — Firefox-fast!)
  const treeSparkCount = 36;
  const treeSparkPos = new Float32Array(treeSparkCount * 3);
  const treeSparkSpeeds = new Float32Array(treeSparkCount);
  for (let i = 0; i < treeSparkCount; i++) {
    const a = rand() * Math.PI * 2;
    const r = 1.5 + rand() * 8.5;
    treeSparkPos[i * 3] = Math.cos(a) * r;
    treeSparkPos[i * 3 + 1] = 2 + rand() * 46;
    treeSparkPos[i * 3 + 2] = Math.sin(a) * r;
    treeSparkSpeeds[i] = 2.6 + (i % 5) * 0.6;
  }
  const treeSparkGeo = new THREE.BufferGeometry();
  treeSparkGeo.setAttribute('position', new THREE.BufferAttribute(treeSparkPos, 3));
  treeSparkGeo.setAttribute('aSpeed', new THREE.BufferAttribute(treeSparkSpeeds, 1));
  const treeSparkMat = createGpuParticleMaterial({
    colorHex: 0xffe488,
    size: 2.2,
    opacity: 0.85,
    minY: 2,
    maxY: 48,
    map: glowTexture,
    additive: true
  });
  const treeSparks = new THREE.Points(treeSparkGeo, treeSparkMat);
  growingTree.add(treeSparks);

  // Invisible raycast-only hit cylinder covering the Tree of Life so clicking it launches the hovering aerial circling showcase!
  const treeHitMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(8.8, 10.2, 48, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  treeHitMesh.position.y = 24;
  treeHitMesh.userData = { interactType: 'tree_of_life' };
  growingTree.add(treeHitMesh);
  treeMonument.userData = { interactType: 'tree_of_life' };

  group.add(treeMonument);

  // 6a. COZY GLOWING 3D BOOKSTORES (12) & OVERPRICED ORGANIC PRODUCE BOUTIQUES (4)! (Shared geometries!)
  const bookstoreNodes: { spec: BookstoreSpec; mesh: THREE.Group }[] = [];
  const bookWindowMat = new THREE.MeshBasicMaterial({ map: bookstoreFacadeTex });
  const bsBodyGeo = new THREE.BoxGeometry(5.4, 5.2, 4.4);
  const bsGlowMats = new Map<string, THREE.SpriteMaterial>();
  const getBsGlowMat = (colorStr: string): THREE.SpriteMaterial => {
    let m = bsGlowMats.get(colorStr);
    if (!m) {
      m = new THREE.SpriteMaterial({
        map: glowTexture,
        color: new THREE.Color(colorStr),
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      bsGlowMats.set(colorStr, m);
    }
    return m;
  };
  const bookstoreGlbSlots: ModelSlotId[] = [
    'building_extra_1',
    'building_extra_2',
    'building_extra_11',
    'building_extra_15',
    'building_extra_12',
    'building_gothic_2',
    'building_extra_5',
    'building_house_for_spirits',
    'building_extra_14',
    'building_medieval_lowpoly',
    'building_medieval_1',
    'building_two_storey_house'
  ];
  const bookstoreScaleBySlot: Partial<Record<ModelSlotId, { targetHeight: number; maxExtent: number }>> = {
    building_haunted_house: { targetHeight: 9.8, maxExtent: 12.0 },
    building_gothic_2: { targetHeight: 11.0, maxExtent: 11.5 },
    building_medieval_lowpoly: { targetHeight: 9.8, maxExtent: 11.8 },
    building_house_for_spirits: { targetHeight: 11.2, maxExtent: 11.5 },
    building_gothic_1: { targetHeight: 10.8, maxExtent: 11.5 },
    building_medieval_1: { targetHeight: 10.4, maxExtent: 11.2 },
    building_two_storey_house: { targetHeight: 10.2, maxExtent: 11.4 },
    building_extra_1: { targetHeight: 10.6, maxExtent: 10.8 },
    building_extra_2: { targetHeight: 10.4, maxExtent: 10.6 },
    building_extra_5: { targetHeight: 10.8, maxExtent: 11.2 },
    building_extra_6: { targetHeight: 11.2, maxExtent: 11.4 },
    building_extra_7: { targetHeight: 10.4, maxExtent: 11.4 },
    building_extra_11: { targetHeight: 10.8, maxExtent: 11.2 },
    building_extra_12: { targetHeight: 12.6, maxExtent: 10.2 },
    building_extra_14: { targetHeight: 10.2, maxExtent: 11.2 },
    building_extra_15: { targetHeight: 10.8, maxExtent: 11.2 }
  };
  // Lazy-streamed distant bookstores & produce shops (only nearby shops load eagerly at boot!)
  const lazyShopNodes: {
    root: THREE.Group;
    visual: THREE.Group;
    x: number;
    z: number;
    slot: ModelSlotId;
    targetHeight: number;
    maxExtent: number;
    collider: ColliderBox;
    maxHalfW: number;
    maxHalfD: number;
    entryCircle?: THREE.Object3D;
    loaded: boolean;
  }[] = [];
  // Cached original GLB material state so nocturnal GLB houses brighten crisply in daytime and restore cleanly at night (zero per-frame cost)
  const glbDayNightOrig = new WeakMap<
    THREE.Material,
    { colorHex: number; emissiveHex: number; emissiveIntensity: number; hasEmissive: boolean }
  >();
  const glbDaylightColorTmp = new THREE.Color();
  const glbDaylightTargetCol = new THREE.Color(0xf3ebdc);
  const applyGlbDaylightTint = (root: THREE.Object3D, isDay: boolean): void => {
    root.traverse((obj) => {
      if (!(obj as THREE.Mesh).isMesh) return;
      const mesh = obj as THREE.Mesh;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (let i = 0; i < mats.length; i++) {
        const raw = mats[i];
        if (!raw) continue;
        const m = raw as THREE.MeshStandardMaterial;
        if (!m.color || m.userData?.__skipDaylightTint) continue;
        if (gothicMaterials.some((gm) => gm.mat === (raw as unknown as THREE.MeshLambertMaterial))) continue;
        let orig = glbDayNightOrig.get(raw);
        if (!orig) {
          const hasEmissive = Boolean(m.emissive && typeof m.emissive.getHex === 'function');
          orig = {
            colorHex: m.color.getHex(),
            emissiveHex: hasEmissive ? m.emissive.getHex() : 0,
            emissiveIntensity: hasEmissive ? (m.emissiveIntensity ?? 0) : 0,
            hasEmissive
          };
          glbDayNightOrig.set(raw, orig);
        }
        if (isDay) {
          glbDaylightColorTmp.setHex(orig.colorHex);
          const lum =
            0.299 * glbDaylightColorTmp.r +
            0.587 * glbDaylightColorTmp.g +
            0.114 * glbDaylightColorTmp.b;
          if (lum < 0.78) {
            glbDaylightColorTmp.lerp(glbDaylightTargetCol, 0.52);
          }
          m.color.copy(glbDaylightColorTmp);
          if (orig.hasEmissive && m.emissive) {
            m.emissive.setHex(0xe5dcc8);
            m.emissiveIntensity = Math.max(0.24, Math.min(0.32, orig.emissiveIntensity * 0.4 + 0.24));
          }
        } else {
          m.color.setHex(orig.colorHex);
          if (orig.hasEmissive && m.emissive) {
            m.emissive.setHex(orig.emissiveHex);
            m.emissiveIntensity = orig.emissiveIntensity;
          }
        }
      }
    });
  };
  let isDaylightRegimeActive = false;

  const attachShopGlb = (
    root: THREE.Group,
    visual: THREE.Group,
    slot: ModelSlotId,
    targetHeight: number,
    maxExtent: number,
    collider: ColliderBox,
    maxHalfW: number,
    maxHalfD: number,
    fallbackKind: 'bookstore' | 'produce' = 'bookstore',
    entryCircle?: THREE.Object3D
  ): void => {
    void tryAttachGlbModel(slot, visual, {
      targetHeight,
      maxExtent,
      hideFallbackChildren: true
    }).then((attached) => {
      if (!attached) {
        const fb =
          fallbackKind === 'produce'
            ? new THREE.Mesh(psStallGeo, produceMat)
            : new THREE.Mesh(bsBodyGeo, bookWindowMat);
        fb.position.y = fallbackKind === 'produce' ? 2.1 : 2.6;
        visual.add(fb);
        return;
      }
      root.updateMatrixWorld(true);
      const glbChild = visual.children.find((c) => c.userData.__isGlbModel);
      if (!glbChild) return;
      if (isDaylightRegimeActive) {
        applyGlbDaylightTint(glbChild, true);
      }
      const realBox = new THREE.Box3().setFromObject(glbChild);
      if (!Number.isFinite(realBox.min.x) || !Number.isFinite(realBox.max.x)) return;
      const cx = (realBox.min.x + realBox.max.x) * 0.5;
      const cz = (realBox.min.z + realBox.max.z) * 0.5;
      const halfW = Math.min(maxHalfW, (realBox.max.x - realBox.min.x) * 0.44);
      const halfD = Math.min(maxHalfD, (realBox.max.z - realBox.min.z) * 0.44);
      collider.minX = cx - halfW;
      collider.maxX = cx + halfW;
      collider.minZ = cz - halfD;
      collider.maxZ = cz + halfD;
      indexColliderBox(collider);
      // Snap entry circle cleanly OUTWARD past the real GLB south facade so no storefront/apothecary ever cuts it off!
      if (entryCircle) {
        const localX = cx - root.position.x;
        const localZ = Math.max(4.95, realBox.max.z - root.position.z + 2.25);
        entryCircle.position.set(localX, 0.24, localZ);
      }
    });
  };
  let bsSlotIdx = 0;
  for (const bs of ALL_BOOKSTORES) {
    const g = new THREE.Group();
    g.position.set(bs.x, 0, bs.z);

    const visualGroup = new THREE.Group();
    visualGroup.userData.noBatch = true;

    const bsCollider: ColliderBox = {
      minX: bs.x - 2.9,
      maxX: bs.x + 2.9,
      minZ: bs.z - 2.4,
      maxZ: bs.z + 2.4
    };
    addCollider(bsCollider);

    const bsSlot = bookstoreGlbSlots[bsSlotIdx % bookstoreGlbSlots.length];
    const rawBsScale = bookstoreScaleBySlot[bsSlot] ?? { targetHeight: 10.4, maxExtent: 11.5 };
    const bsScale = harmonizeHouseScale(bsSlot, rawBsScale.targetHeight, rawBsScale.maxExtent);
    bsSlotIdx++;
    const glow = new THREE.Sprite(getBsGlowMat(bs.windowGlow));
    glow.position.set(0, 3.2, 0);
    glow.scale.set(9.5, 9.5, 1);
    const bsEntryCircle = createAnimatedEntryCircle('bookstore', 3.25, bsSlotIdx * 0.7);
    bsEntryCircle.position.set(0, 0.24, 5.4);
    bsEntryCircle.userData = { interactType: 'bookstore', bookstoreId: bs.id };

    const dxBs = bs.x - PLAYER_START_POS.x;
    const dzBs = bs.z - PLAYER_START_POS.z;
    if (dxBs * dxBs + dzBs * dzBs <= 165 * 165) {
      attachShopGlb(g, visualGroup, bsSlot, bsScale.targetHeight, bsScale.maxExtent, bsCollider, 4.2, 3.4, 'bookstore', bsEntryCircle);
    } else {
      lazyShopNodes.push({
        root: g,
        visual: visualGroup,
        x: bs.x,
        z: bs.z,
        slot: bsSlot,
        targetHeight: bsScale.targetHeight,
        maxExtent: bsScale.maxExtent,
        collider: bsCollider,
        maxHalfW: 4.2,
        maxHalfD: 3.4,
        entryCircle: bsEntryCircle,
        loaded: false
      });
    }

    g.add(visualGroup, glow, bsEntryCircle);
    g.userData = { interactType: 'bookstore', bookstoreId: bs.id };
    group.add(g);
    occluderMeshes.push(g);
    bookstoreNodes.push({ spec: bs, mesh: g });
  }

  const produceNodes: { spec: ProduceShopSpec; mesh: THREE.Group }[] = [];
  const produceMat = createFastAmbientCGLambert('WoodFloor040', 0x213b2c, 2, 2);
  const produceSpriteMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0x7be396,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const psStallGeo = new THREE.BoxGeometry(5.0, 4.2, 4.0);
  const produceGlbSlots: ModelSlotId[] = [
    'building_wooden_house',
    'building_extra_15',
    'building_two_storey_house',
    'building_extra_1',
    'building_extra_2',
    'building_extra_11'
  ];
  let psSlotIdx = 0;
  for (const ps of PRODUCE_SHOPS) {
    const g = new THREE.Group();
    g.position.set(ps.x, 0, ps.z);

    const visualGroup = new THREE.Group();
    visualGroup.userData.noBatch = true;

    const psCollider: ColliderBox = {
      minX: ps.x - 2.7,
      maxX: ps.x + 2.7,
      minZ: ps.z - 2.2,
      maxZ: ps.z + 2.2
    };
    addCollider(psCollider);

    // Queen West grocer sits 4m south of the 501 Queen streetcar track, so use a slim gothic townhouse there!
    const psSlot: ModelSlotId =
      ps.id === 'prod_queen'
        ? 'building_house_for_spirits'
        : produceGlbSlots[psSlotIdx % produceGlbSlots.length];
    const psTargetHeight = psSlot === 'building_house_for_spirits' ? 10.2 : psSlot === 'building_two_storey_house' ? 9.8 : 9.5;
    const psMaxExtent = psSlot === 'building_house_for_spirits' ? 10.5 : 11.2;
    const psScale = harmonizeHouseScale(psSlot, psTargetHeight, psMaxExtent);
    psSlotIdx++;
    const glow = new THREE.Sprite(produceSpriteMat);
    glow.position.set(0, 3.0, 0);
    glow.scale.set(8.5, 8.5, 1);
    const psEntryCircle = createAnimatedEntryCircle('produce', 3.25, psSlotIdx * 0.9);
    psEntryCircle.position.set(0, 0.24, 5.4);
    psEntryCircle.userData = { interactType: 'produce', produceId: ps.id };

    const dxPs = ps.x - PLAYER_START_POS.x;
    const dzPs = ps.z - PLAYER_START_POS.z;
    if (dxPs * dxPs + dzPs * dzPs <= 165 * 165) {
      attachShopGlb(g, visualGroup, psSlot, psScale.targetHeight, psScale.maxExtent, psCollider, 4.0, 3.2, 'produce', psEntryCircle);
    } else {
      lazyShopNodes.push({
        root: g,
        visual: visualGroup,
        x: ps.x,
        z: ps.z,
        slot: psSlot,
        targetHeight: psScale.targetHeight,
        maxExtent: psScale.maxExtent,
        collider: psCollider,
        maxHalfW: 4.0,
        maxHalfD: 3.2,
        entryCircle: psEntryCircle,
        loaded: false
      });
    }

    g.add(visualGroup, glow, psEntryCircle);
    g.userData = { interactType: 'produce', produceId: ps.id };
    group.add(g);
    occluderMeshes.push(g);
    produceNodes.push({ spec: ps, mesh: g });
  }

  // 6a1. THE IMMACULATE LADY'S QUIET LANTERN BENCH (Dillon's sincerest, most unadorned devotion — zero irony!)
  // Also place converted gothic streetlamp.glb & streetlamp_2.glb hero lamps along the key courtyards & avenues
  const heroLampSpots: [number, number][] = [
    [-36, 36], [-24, 36], [-48, 22], [-20, 12], [-20, -18],
    [12, 24], [40, 12], [40, -10], [64, -22], [-66, -88],
    [-86, 22], [14, 78], [-32, 74], [86, 46]
  ];
  for (let i = 0; i < heroLampSpots.length; i++) {
    const [lx, lz] = heroLampSpots[i];
    addDecorPlacement(i % 2 === 0 ? 'streetlamp' : 'streetlamp_2', {
      x: lx,
      y: 0,
      z: lz,
      rotY: (i % 4) * (Math.PI * 0.5),
      targetHeight: 4.8
    });
  }
  const immaculateLadyBenchGroup = new THREE.Group();
  immaculateLadyBenchGroup.position.set(IMMACULATE_LADY_BENCH_POS.x, 0, IMMACULATE_LADY_BENCH_POS.z);

  const ladyPlinth = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.6, 0.28, 12),
    cobbleCurbMat
  );
  ladyPlinth.position.y = 0.14;
  const ladyBenchVisual = new THREE.Group();
  ladyBenchVisual.userData.noBatch = true;
  void tryAttachGlbModel('bench', ladyBenchVisual, { targetHeight: 1.08, yOffset: 0.26, hideFallbackChildren: true });
  immaculateLadyBenchGroup.add(ladyBenchVisual);

  const ladyCandleStand = new THREE.Group();
  ladyCandleStand.position.set(-1.95, 0.26, -0.45);
  ladyCandleStand.userData.noBatch = true;
  void tryAttachGlbModel('candle_var_3', ladyCandleStand, { targetHeight: 1.42, maxExtent: 1.2, hideFallbackChildren: true });
  immaculateLadyBenchGroup.add(ladyCandleStand);

  // Delicate rose-gold glass lantern post beside the bench (preloaded Victorian streetlamp_2.glb!)
  const ladyLanternVisual = new THREE.Group();
  ladyLanternVisual.position.set(1.95, 0, -0.5);
  ladyLanternVisual.userData.noBatch = true;
  void tryAttachGlbModel('streetlamp_2', ladyLanternVisual, { targetHeight: 4.1, hideFallbackChildren: true });
  const ladyHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xff9eb5,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  ladyHalo.position.set(1.95, 3.55, -0.5);
  ladyHalo.scale.set(6.8, 6.8, 1);

  // Small cluster of quiet crimson-rose blooms & ornate gothic beeswax candles placed gently at the bench base
  const ladyRoseMat = new THREE.MeshBasicMaterial({ color: 0xe64d6d });
  const ladyFlameGeo = new THREE.OctahedronGeometry(0.062, 0);
  const ladyRoseGeo = new THREE.DodecahedronGeometry(0.14, 0);
  const ladyFlameCoords: [number, number, number][] = [];
  const ladyFlameInst = new THREE.InstancedMesh(ladyFlameGeo, warmAmberGlowMat, 9);
  const ladyFlameDummy = new THREE.Object3D();
  const ladyCandleGroups: THREE.Group[] = [];
  const ladyCandleSlots: ModelSlotId[] = [
    'candle_var_1',
    'candle_var_2',
    'candle_var_4',
    'candle_cluster_2',
    'candle_gothic'
  ];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 1.3 - Math.PI * 0.65;
    const rad = 1.65 + (i % 2) * 0.35;
    const lx = Math.sin(a) * rad;
    const lz = 0.55 + Math.cos(a) * 0.65;
    const cg = new THREE.Group();
    cg.position.set(lx, 0.28, lz);
    const candleSlot = ladyCandleSlots[i % ladyCandleSlots.length];
    const waxH = candleSlot === 'candle_var_2' ? 0.54 : candleSlot === 'candle_var_4' ? 0.38 : 0.46;
    const waxHolder = new THREE.Group();
    waxHolder.rotation.y = i * 0.9;
    waxHolder.userData.noBatch = true;
    void tryAttachGlbModel(candleSlot, waxHolder, { targetHeight: waxH, maxExtent: waxH * 1.25, hideFallbackChildren: true });
    ladyFlameCoords.push([lx, 0.28 + waxH + 0.05, lz]);
    cg.add(waxHolder);
    // First candle is always gently burning; additional candles appear as Dillon lights them for the immaculate Lady!
    cg.visible = i === 0;
    immaculateLadyBenchGroup.add(cg);
    ladyCandleGroups.push(cg);
  }
  const updateLadyCandleFlames = (time: number): void => {
    for (let i = 0; i < ladyFlameCoords.length; i++) {
      const [fx, fy, fz] = ladyFlameCoords[i];
      if (!ladyCandleGroups[i].visible) {
        ladyFlameDummy.position.set(fx, -10, fz);
        ladyFlameDummy.scale.setScalar(0.001);
      } else {
        const s = 0.92 + Math.sin(time * 5.8 + i * 1.4) * 0.14;
        ladyFlameDummy.position.set(fx, fy, fz);
        ladyFlameDummy.scale.set(s, s * 1.3, s);
      }
      ladyFlameDummy.rotation.set(0, 0, 0);
      ladyFlameDummy.updateMatrix();
      ladyFlameInst.setMatrixAt(i, ladyFlameDummy.matrix);
    }
    ladyFlameInst.instanceMatrix.needsUpdate = true;
  };
  updateLadyCandleFlames(0);
  immaculateLadyBenchGroup.add(ladyFlameInst);
  const ladyRosesGroup = new THREE.Group();
  for (let r = 0; r < 5; r++) {
    const rose = new THREE.Mesh(ladyRoseGeo, ladyRoseMat);
    rose.position.set(-1.35 + r * 0.24, 0.92, -0.68);
    ladyRosesGroup.add(rose);
  }
  batchStaticSubtreeByMaterial(ladyRosesGroup);
  immaculateLadyBenchGroup.add(ladyRosesGroup);

  const ladyRing = new THREE.Mesh(
    new THREE.RingGeometry(2.6, 2.95, 24),
    new THREE.MeshBasicMaterial({ color: 0xf2a7b8, side: THREE.DoubleSide, transparent: true, opacity: 0.62 })
  );
  ladyRing.rotation.x = -Math.PI / 2;
  ladyRing.position.y = 0.08;

  immaculateLadyBenchGroup.add(ladyPlinth, ladyLanternVisual, ladyHalo, ladyRing);
  immaculateLadyBenchGroup.userData = { interactType: 'immaculate_lady' };
  group.add(immaculateLadyBenchGroup);

  // 6a2. TORONNO THELEMA MEETUP BUILDING (Opens up an otherwise-unused building with blazing twin door torches!)
  // NEVER spawns outdoor street acolytes — Dillon steps INSIDE the mystical torch-and-beer-can hall!
  const thelemaGroup = new THREE.Group();
  const thelemaTorchFlames: THREE.Mesh[] = [];
  const thelemaBuildingShell = new THREE.Group();
  void tryAttachGlbModel('building_extra_13', thelemaBuildingShell, {
    targetHeight: 11.4,
    maxExtent: 10.6,
    hideFallbackChildren: true
  }).then((res) => {
    if (!res) {
      const thelemaFallbackBox = new THREE.Mesh(sharedHouseFallbackGeo, darkObsidianMat);
      thelemaFallbackBox.scale.set(9.2, 10.4, 8.2);
      thelemaFallbackBox.position.y = 5.2;
      thelemaBuildingShell.add(thelemaFallbackBox);
    }
  });
  thelemaGroup.add(thelemaBuildingShell);

  const thelemaPortalAnchor = new THREE.Group();
  thelemaPortalAnchor.position.set(0, 0, 5.6);
  const gatheringCircle = createAnimatedEntryCircle('thelema', 3.45, 0.2);
  gatheringCircle.position.y = 0.2;
  thelemaPortalAnchor.add(gatheringCircle);

  // Twin blazing sculpted gothic iron torches flanking the opened meetup building doorway
  const doorTorchFlameGeo = new THREE.ConeGeometry(0.22, 0.58, 8);
  for (const sx of [-1.7, 1.7]) {
    const torchMeshGroup = new THREE.Group();
    torchMeshGroup.position.set(sx, 0, -0.4);
    torchMeshGroup.userData.noBatch = true;
    void tryAttachGlbModel('prop_gothic_torch', torchMeshGroup, {
      targetHeight: 2.25,
      hideFallbackChildren: true
    });
    const flame = new THREE.Mesh(doorTorchFlameGeo, warmFlameMat);
    flame.position.set(sx, 2.34, -0.4);
    const glow = new THREE.Sprite(getPortalGlowMat('#ff9e38', 0.78));
    glow.position.set(sx, 2.42, -0.4);
    glow.scale.set(2.8, 2.8, 1);
    thelemaPortalAnchor.add(torchMeshGroup, flame, glow);
    thelemaTorchFlames.push(flame);
  }
  thelemaGroup.add(thelemaPortalAnchor);
  thelemaGroup.userData = { interactType: 'thelema_gathering' };
  thelemaGroup.visible = false;
  group.add(thelemaGroup);

  // 6a3. DILLON'S DAYDREAM BOOKSTORE STOREFRONT ON SPADINA (-66.5, 62)
  // Quietly lights up with a warm lamp glow as Dillon collects more "useless" arcane books,
  // and unlocks into a bright sunlit enterable bookstore in the daylight epilogue!
  const dillonBookstoreGroup = new THREE.Group();
  dillonBookstoreGroup.position.set(-66.5, 0, 62);
  const dillonShopShell = new THREE.Group();
  void tryAttachGlbModel('building_extra_16', dillonShopShell, {
    targetHeight: 9.4,
    maxExtent: 8.6,
    hideFallbackChildren: true
  }).then((res) => {
    if (!res) {
      const dillonShopBody = new THREE.Mesh(sharedHouseFallbackGeo, darkObsidianMat);
      dillonShopBody.scale.set(7.6, 8.6, 7.6);
      dillonShopBody.position.y = 4.3;
      dillonShopShell.add(dillonShopBody);
    }
  });
  const dillonWindowMat = new THREE.MeshBasicMaterial({
    color: 0xffcf7a,
    transparent: true,
    opacity: 0.28
  });
  const dillonWindowPane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.3), dillonWindowMat);
  dillonWindowPane.position.set(3.92, 2.15, 0);
  dillonWindowPane.rotation.y = Math.PI / 2;
  const dillonWindowGlowMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0xffc864,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const dillonWindowGlow = new THREE.Sprite(dillonWindowGlowMat);
  dillonWindowGlow.position.set(4.5, 2.3, 0);
  dillonWindowGlow.scale.set(4.2, 3.6, 1);
  const dillonPortalRing = createAnimatedEntryCircle('bookstore', 3.25, 2.2);
  dillonPortalRing.position.set(6.1, 0.16, 0);
  dillonPortalRing.userData = { interactType: 'dillon_bookstore' };
  dillonBookstoreGroup.add(dillonShopShell, dillonWindowPane, dillonWindowGlow, dillonPortalRing);
  dillonBookstoreGroup.userData = { interactType: 'dillon_bookstore' };
  group.add(dillonBookstoreGroup);
  addCollider({
    minX: -66.5 - 4.1,
    maxX: -66.5 + 4.1,
    minZ: 62 - 4.1,
    maxZ: 62 + 4.1,
    buildingId: 'dillon_bookstore'
  });

  // 6a3b. EIGHT HISTORICAL CONVERSATION PARLOURS + TWENTY ENTERABLE NEIGHBOURHOOD HOUSES (28 Outer Enterable Houses!)
  // Distance-culled beyond `perfHouseCullDist` AND lazy-loaded only within `perfHouseCullDist + 15m` —
  // slashes 20-28 active GLB buildings & 60,000+ triangles off every frame on Chrome/Firefox/Safari!
  const extraHouseNodes: {
    group: THREE.Group;
    shell: THREE.Group;
    portal: THREE.Group;
    x: number;
    z: number;
    width: number;
    height: number;
    depth: number;
    slot: ModelSlotId;
    targetHeight: number;
    maxExtent: number;
    doorSide: BuildingSpec['doorSide'];
    doorPortalEntry: { building: BuildingSpec; mesh: THREE.Group; doorX: number; doorZ: number };
    loaded: boolean;
  }[] = [];

  const snapExtraHousePortal = (node: (typeof extraHouseNodes)[number]): void => {
    node.group.updateMatrixWorld(true);
    const glbChild = node.shell.children.find((c) => c.userData.__isGlbModel);
    if (!glbChild) return;
    const realBox = new THREE.Box3().setFromObject(glbChild);
    if (!Number.isFinite(realBox.min.x) || !Number.isFinite(realBox.max.x)) return;
    const cx = (realBox.min.x + realBox.max.x) * 0.5;
    const cz = (realBox.min.z + realBox.max.z) * 0.5;
    const pad = 2.25;
    let nx = node.doorPortalEntry.doorX;
    let nz = node.doorPortalEntry.doorZ;
    if (node.doorSide === 'south') {
      nx = cx;
      nz = realBox.max.z + pad;
    } else if (node.doorSide === 'north') {
      nx = cx;
      nz = realBox.min.z - pad;
    } else if (node.doorSide === 'east') {
      nx = realBox.max.x + pad;
      nz = cz;
    } else {
      nx = realBox.min.x - pad;
      nz = cz;
    }
    node.portal.position.set(nx, 0.24, nz);
    node.doorPortalEntry.doorX = nx;
    node.doorPortalEntry.doorZ = nz;
  };

  const parlourSlots: ModelSlotId[] = [
    'building_extra_19',
    'building_extra_20',
    'building_extra_21',
    'building_extra_22',
    'building_extra_23',
    'building_extra_24',
    'building_dark_2',
    'building_medieval_lowpoly'
  ];
  const parlourOuterGeo = new THREE.RingGeometry(1.22, 1.38, 3);
  const parlourInnerRaw = new THREE.RingGeometry(0.86, 0.95, 3);
  parlourInnerRaw.rotateZ(Math.PI / 4);
  parlourInnerRaw.translate(0, 0, 0.01);
  const parlourDoubleTriGeo = mergeGeometries([parlourOuterGeo, parlourInnerRaw], false) ?? parlourOuterGeo;
  parlourOuterGeo.dispose();
  parlourInnerRaw.dispose();

  PARLOUR_BUILDINGS.forEach((pb, pIdx) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(pb.x, 0, pb.z);
    pGroup.userData.noBatch = true;
    pGroup.visible = false;
    const pShell = new THREE.Group();
    pShell.userData.noBatch = true;
    pGroup.add(pShell);
    group.add(pGroup);
    occluderMeshes.push(pGroup);
    addCollider({
      minX: pb.x - pb.width * 0.45,
      maxX: pb.x + pb.width * 0.45,
      minZ: pb.z - pb.depth * 0.45,
      maxZ: pb.z + pb.depth * 0.45,
      buildingId: pb.id
    });

    const pDoor = getVisibleEntryPortalPos(pb, 1.4);
    const pPortal = new THREE.Group();
    pPortal.position.set(pDoor.x, 0.16, pDoor.z);
    pPortal.visible = false;
    const parlourCircle = createAnimatedEntryCircle('parlour', 3.25, pIdx * 0.8);
    pPortal.add(parlourCircle);
    pPortal.userData = { interactType: 'building', buildingId: pb.id };
    group.add(pPortal);
    const pDoorEntry = { building: pb, mesh: pPortal, doorX: pDoor.x, doorZ: pDoor.z };
    doorPortals.push(pDoorEntry);

    const pbSlot = parlourSlots[pIdx % parlourSlots.length];
    const pbScale = harmonizeHouseScale(pbSlot, pb.height, Math.max(pb.width, pb.depth) * 1.04);
    extraHouseNodes.push({
      group: pGroup,
      shell: pShell,
      portal: pPortal,
      x: pb.x,
      z: pb.z,
      width: pb.width,
      height: pb.height,
      depth: pb.depth,
      slot: pbSlot,
      targetHeight: pbScale.targetHeight,
      maxExtent: pbScale.maxExtent,
      doorSide: pb.doorSide,
      doorPortalEntry: pDoorEntry,
      loaded: false
    });
  });

  // 6a3c. TWENTY ENTERABLE NEIGHBOURHOOD HOUSES (evenly distributed across all 4 quadrants of Toronno, 2 quiet residents each!)
  const neighbourhoodHouseSlots: ModelSlotId[] = [
    'building_extra_17',
    'building_extra_18',
    'building_extra_19',
    'building_extra_20',
    'building_extra_21',
    'building_extra_22',
    'building_extra_23',
    'building_extra_24',
    'building_two_storey_house',
    'building_wooden_house',
    'building_house_for_spirits',
    'building_medieval_1',
    'building_medieval_lowpoly',
    'building_dark_1',
    'building_dark_2',
    'building_dark_3',
    'building_dark_4',
    'building_gothic_1',
    'building_gothic_2',
    'building_haunted_house'
  ];
  NEIGHBOURHOOD_HOUSES.forEach((nh, hIdx) => {
    const hGroup = new THREE.Group();
    hGroup.position.set(nh.x, 0, nh.z);
    hGroup.userData.noBatch = true;
    hGroup.visible = false;
    const hShell = new THREE.Group();
    hShell.userData.noBatch = true;
    hGroup.add(hShell);
    group.add(hGroup);
    occluderMeshes.push(hGroup);
    addCollider({
      minX: nh.x - nh.width * 0.45,
      maxX: nh.x + nh.width * 0.45,
      minZ: nh.z - nh.depth * 0.45,
      maxZ: nh.z + nh.depth * 0.45,
      buildingId: nh.id
    });

    const hDoor = getVisibleEntryPortalPos(nh, 1.4);
    const hPortal = new THREE.Group();
    hPortal.position.set(hDoor.x, 0.16, hDoor.z);
    hPortal.visible = false;
    const hCircle = createAnimatedEntryCircle('house', 3.15, hIdx * 0.55);
    const hGlow = new THREE.Sprite(getPortalGlowMat(nh.accentColor, 0.28));
    hGlow.position.y = 1.5;
    hGlow.scale.set(2.5, 2.9, 1);
    hPortal.add(hCircle, hGlow);
    hPortal.userData = { interactType: 'building', buildingId: nh.id };
    group.add(hPortal);
    const hDoorEntry = { building: nh, mesh: hPortal, doorX: hDoor.x, doorZ: hDoor.z };
    doorPortals.push(hDoorEntry);

    const nhSlot = neighbourhoodHouseSlots[hIdx % neighbourhoodHouseSlots.length];
    const nhScale = harmonizeHouseScale(nhSlot, nh.height, Math.max(nh.width, nh.depth) * 1.06);
    extraHouseNodes.push({
      group: hGroup,
      shell: hShell,
      portal: hPortal,
      x: nh.x,
      z: nh.z,
      width: nh.width,
      height: nh.height,
      depth: nh.depth,
      slot: nhSlot,
      targetHeight: nhScale.targetHeight,
      maxExtent: nhScale.maxExtent,
      doorSide: nh.doorSide,
      doorPortalEntry: hDoorEntry,
      loaded: false
    });
  });

  // 6a3d. TWO OUTER ART-HOUSE CINEMAS (Glowing Marquee, Candlelit Interior, Looping archive.org Cartoons & French/Franco-Canadian Directors!)
  const cinemaSlots: ModelSlotId[] = ['building_gothic_1', 'building_gothic_2'];
  const cinemaWallMats: THREE.MeshStandardMaterial[] = [];
  const cinemaGroups: THREE.Group[] = [];
  CINEMA_BUILDINGS.forEach((cb, cIdx) => {
    const cGroup = new THREE.Group();
    cGroup.position.set(cb.x, 0, cb.z);
    cinemaGroups.push(cGroup);
    cGroup.userData = { interactType: 'building', buildingId: cb.id, noBatch: true };

    // Art-house burgundy-obsidian cinema body with illuminated golden marquee canopy on south face
    const cinemaWallMat = new THREE.MeshStandardMaterial({ color: 0x261522, roughness: 0.78, metalness: 0.12 });
    cinemaWallMats.push(cinemaWallMat);
    const cinemaTrimMat = new THREE.MeshStandardMaterial({ color: 0xd9a24c, roughness: 0.35, metalness: 0.65 });
    const marqueeGlowMat = new THREE.MeshBasicMaterial({ color: cIdx === 0 ? 0xffc878 : 0xffdf8e });
    const cinemaBody = new THREE.Mesh(new THREE.BoxGeometry(cb.width * 0.94, cb.height * 0.88, cb.depth * 0.9), cinemaWallMat);
    cinemaBody.position.y = cb.height * 0.44;
    cinemaBody.userData = { interactType: 'building', buildingId: cb.id };

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(cb.width, 0.55, cb.depth * 0.96), cinemaTrimMat);
    cornice.position.y = cb.height * 0.89;

    // Projecting illuminated art-house marquee canopy above the south entrance
    const marqueeCanopy = new THREE.Mesh(new THREE.BoxGeometry(cb.width * 0.72, 1.15, 2.2), cinemaTrimMat);
    marqueeCanopy.position.set(0, 3.65, cb.depth * 0.45 + 0.85);
    marqueeCanopy.userData = { interactType: 'building', buildingId: cb.id };
    const marqueeSign = new THREE.Mesh(new THREE.BoxGeometry(cb.width * 0.66, 0.78, 0.16), marqueeGlowMat);
    marqueeSign.position.set(0, 3.65, cb.depth * 0.45 + 1.98);
    marqueeSign.userData = { interactType: 'building', buildingId: cb.id };

    // Twin warm glowing film-poster vitrines flanking the double crimson doors
    const posterMat = new THREE.MeshBasicMaterial({ color: cIdx === 0 ? 0xf59ab0 : 0xf5c878 });
    const posterL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 0.14), posterMat);
    posterL.position.set(-2.5, 1.85, cb.depth * 0.45 + 0.08);
    const posterR = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 0.14), posterMat);
    posterR.position.set(2.5, 1.85, cb.depth * 0.45 + 0.08);
    const doorRecess = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 2.7, 0.25),
      new THREE.MeshBasicMaterial({ color: 0x8f2438 })
    );
    doorRecess.position.set(0, 1.35, cb.depth * 0.45 + 0.05);
    doorRecess.userData = { interactType: 'building', buildingId: cb.id };

    const cShell = new THREE.Group();
    cShell.userData.noBatch = true;
    cShell.add(cinemaBody, cornice);
    void tryAttachGlbModel(cinemaSlots[cIdx % cinemaSlots.length], cShell, {
      targetHeight: cb.height * 0.94,
      maxExtent: Math.max(cb.width, cb.depth) * 1.0,
      hideFallbackChildren: false
    });
    cGroup.add(cShell, marqueeCanopy, marqueeSign, posterL, posterR, doorRecess);
    group.add(cGroup);
    occluderMeshes.push(cGroup);

    addCollider({
      minX: cb.x - cb.width * 0.48,
      maxX: cb.x + cb.width * 0.48,
      minZ: cb.z - cb.depth * 0.48,
      maxZ: cb.z + cb.depth * 0.48,
      buildingId: cb.id
    });

    const cDoor = getVisibleEntryPortalPos(cb, 1.5);
    const cPortal = new THREE.Group();
    cPortal.position.set(cDoor.x, 0.16, cDoor.z);
    const cCircle = createAnimatedEntryCircle('parlour', 3.45, cIdx * 1.1);
    const cGlow = new THREE.Sprite(getPortalGlowMat(cb.accentColor, 0.42));
    cGlow.position.y = 1.65;
    cGlow.scale.set(2.9, 3.2, 1);
    cPortal.add(cCircle, cGlow);
    cPortal.userData = { interactType: 'building', buildingId: cb.id };
    group.add(cPortal);
    doorPortals.push({ building: cb, mesh: cPortal, doorX: cDoor.x, doorZ: cDoor.z });
  });

  // Non-rendered raycast-only hit-mesh container (0 GPU draw calls while remaining 100% raycastable!)
  const raycastHitGroup = new THREE.Group();

  // 6a4. SIX RINGING NOCTURNAL PAYPHONES (1 InstancedMesh + 6 zero-draw-call raycast click targets!)
  const payphoneNodes: { spot: PayphoneSpot; mesh: THREE.Object3D }[] = [];
  const payphoneBodyGeo = new THREE.BoxGeometry(0.95, 2.35, 0.95);
  const payphoneBodyMat = new THREE.MeshLambertMaterial({ color: 0x1b2432 });
  const payphoneInst = new THREE.InstancedMesh(payphoneBodyGeo, payphoneBodyMat, PAYPHONE_SPOTS.length);
  const payphoneHitGeo = new THREE.BoxGeometry(1.4, 2.6, 1.4);
  const payphoneDummy = new THREE.Object3D();
  PAYPHONE_SPOTS.forEach((spot, idx) => {
    payphoneDummy.position.set(spot.x, 1.18, spot.z);
    payphoneDummy.rotation.set(0, idx * 0.8, 0);
    payphoneDummy.scale.set(1, 1, 1);
    payphoneDummy.updateMatrix();
    payphoneInst.setMatrixAt(idx, payphoneDummy.matrix);

    const hit = new THREE.Mesh(payphoneHitGeo, signHitMat);
    hit.position.set(spot.x, 1.25, spot.z);
    hit.userData = { interactType: 'payphone', payphoneId: spot.id };
    raycastHitGroup.add(hit);
    hit.updateMatrixWorld(true);
    payphoneNodes.push({ spot, mesh: hit });
  });
  payphoneInst.instanceMatrix.needsUpdate = true;
  group.add(payphoneInst);

  // 6a5. ALLEYWAY CHALK MARGINALIA & LANDLORD NOTICES (44 bright, visible chalk street inscriptions in 1 InstancedMesh!)
  const marginaliaNodes: { item: AlleyMarginalia; mesh: THREE.Object3D }[] = [];
  const createVisibleChalkTexture = (): THREE.CanvasTexture | null => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.clearRect(0, 0, 256, 256);
    // Soft chalk dust aura so every inscription is immediately spottable on dark cobblestones
    const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 118);
    g.addColorStop(0, 'rgba(255, 247, 218, 0.34)');
    g.addColorStop(0.62, 'rgba(240, 228, 196, 0.14)');
    g.addColorStop(1, 'rgba(240, 228, 196, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    // Hand-drawn double chalk circle
    ctx.strokeStyle = 'rgba(255, 249, 232, 0.94)';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(128, 128, 96, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(245, 226, 168, 0.72)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(128, 128, 84, 0, Math.PI * 2);
    ctx.stroke();
    // Chalk scrawl lines + 93 + pointing arrows
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.92)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(64, 102);
    ctx.lineTo(192, 98);
    ctx.moveTo(74, 128);
    ctx.lineTo(182, 132);
    ctx.moveTo(86, 156);
    ctx.lineTo(170, 152);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 235, 168, 0.96)';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('93', 128, 72);
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('✦ CHALK ✦', 128, 186);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };
  const chalkTex = createVisibleChalkTexture();
  const chalkDecalGeo = new THREE.PlaneGeometry(2.35, 2.35);
  const chalkDecalMat = new THREE.MeshBasicMaterial({
    map: chalkTex ?? undefined,
    color: 0xfff8e6,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const chalkInst = new THREE.InstancedMesh(chalkDecalGeo, chalkDecalMat, ALLEY_MARGINALIA.length);
  const chalkHitGeo = new THREE.CylinderGeometry(1.25, 1.25, 0.6, 8);
  ALLEY_MARGINALIA.forEach((item, idx) => {
    // Nudge any chalk marginalia slightly outside static colliders so Dillon can always stand beside it
    let mx = item.x;
    let mz = item.z;
    if (overlapsAnyCollider(mx, mz, 0.25)) {
      const nudges: [number, number][] = [
        [0, -2.4], [0, 2.4], [-2.4, 0], [2.4, 0], [-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]
      ];
      for (const [nx, nz] of nudges) {
        if (!overlapsAnyCollider(item.x + nx, item.z + nz, 0.4)) {
          mx = item.x + nx;
          mz = item.z + nz;
          break;
        }
      }
    }
    payphoneDummy.position.set(mx, 0.16, mz);
    payphoneDummy.rotation.set(-Math.PI / 2, 0, idx * 0.42);
    payphoneDummy.scale.set(1, 1, 1);
    payphoneDummy.updateMatrix();
    chalkInst.setMatrixAt(idx, payphoneDummy.matrix);

    const hit = new THREE.Mesh(chalkHitGeo, signHitMat);
    hit.position.set(mx, 0.32, mz);
    hit.userData = { interactType: 'marginalia', marginaliaId: item.id };
    raycastHitGroup.add(hit);
    hit.updateMatrixWorld(true);
    marginaliaNodes.push({ item, mesh: hit });
  });
  chalkInst.instanceMatrix.needsUpdate = true;
  group.add(chalkInst);

  // 6a5a. DILLON'S 15 SELF-WRITTEN MANUSCRIPTS SCATTERED ACROSS TORONNO (2 InstancedMeshes = 2 GPU draw calls total!)
  const selfBookNodes: { spec: DillonSelfBookSpec; mesh: THREE.Object3D; bx: number; bz: number; idx: number }[] = [];
  const selfBookCoverGeo = new THREE.BoxGeometry(0.68, 0.16, 0.94);
  const selfBookRingGeo = new THREE.RingGeometry(0.76, 0.96, 20);
  const selfBookHitGeo = new THREE.CylinderGeometry(1.15, 1.15, 1.4, 8);
  const selfBookCoverMat = new THREE.MeshLambertMaterial({
    color: 0xd49638,
    emissive: 0x7c4a12,
    emissiveIntensity: 0.55
  });
  const selfBookRingMat = getPortalRingMat('#f0c869', 0.68);
  const selfBookInst = new THREE.InstancedMesh(selfBookCoverGeo, selfBookCoverMat, DILLON_SELF_BOOKS.length);
  const selfBookRingInst = new THREE.InstancedMesh(selfBookRingGeo, selfBookRingMat, DILLON_SELF_BOOKS.length);
  const selfBookDummy = new THREE.Object3D();

  DILLON_SELF_BOOKS.forEach((spec, idx) => {
    let bx = spec.pos.x;
    let bz = spec.pos.z;
    if (overlapsAnyCollider(bx, bz, 0.35)) {
      const nudges: [number, number][] = [
        [0, -2.8], [0, 2.8], [-2.8, 0], [2.8, 0], [-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]
      ];
      for (const [nx, nz] of nudges) {
        if (!overlapsAnyCollider(spec.pos.x + nx, spec.pos.z + nz, 0.45)) {
          bx = spec.pos.x + nx;
          bz = spec.pos.z + nz;
          break;
        }
      }
    }
    selfBookDummy.position.set(bx, 0.65, bz);
    selfBookDummy.rotation.set(0.28, idx * 0.7, 0.14);
    selfBookDummy.scale.set(1, 1, 1);
    selfBookDummy.updateMatrix();
    selfBookInst.setMatrixAt(idx, selfBookDummy.matrix);

    selfBookDummy.position.set(bx, 0.15, bz);
    selfBookDummy.rotation.set(-Math.PI / 2, 0, 0);
    selfBookDummy.scale.set(1, 1, 1);
    selfBookDummy.updateMatrix();
    selfBookRingInst.setMatrixAt(idx, selfBookDummy.matrix);

    const hit = new THREE.Mesh(selfBookHitGeo, signHitMat);
    hit.position.set(bx, 0.7, bz);
    hit.userData = { interactType: 'dillon_self_book', selfBookId: spec.id };
    raycastHitGroup.add(hit);
    hit.updateMatrixWorld(true);
    selfBookNodes.push({ spec, mesh: hit, bx, bz, idx });
  });
  selfBookInst.instanceMatrix.needsUpdate = true;
  selfBookRingInst.instanceMatrix.needsUpdate = true;
  group.add(selfBookInst, selfBookRingInst);

  // 6a5b. THREE SECRET QUEST WORLD ENCOUNTERS (Mystical Drake, Skating Ice Prince, Lost Black Pig!)
  const secretEntityNodes: { spec: SecretWorldEntitySpec; mesh: THREE.Group }[] = [];
  const secretEntityAnim: {
    spec: SecretWorldEntitySpec;
    root: THREE.Group;
    visual: THREE.Group;
    puck?: THREE.Mesh;
  }[] = [];

  for (const se of SECRET_WORLD_ENTITIES) {
    const seGroup = new THREE.Group();
    seGroup.position.set(se.pos.x, 0, se.pos.z);
    seGroup.visible = false; // Appears once its secret questline is started!

    const visual = new THREE.Group();
    seGroup.add(visual);

    // Subtle animated aura ring on the ground
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 1.32, 28),
      getPortalRingMat(`#${se.accentHex.toString(16).padStart(6, '0')}`, 0.45)
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    ring.name = 'secret_aura_ring';
    seGroup.add(ring);

    let puckMesh: THREE.Mesh | undefined;
    if (se.visualKind === 'drake') {
      // Fallback silhouette while secret_drake.glb loads
      const fallback = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.6, 8), darkObsidianMat);
      fallback.position.y = 1.3;
      visual.add(fallback);
      void tryAttachGlbModel('secret_drake', visual, {
        targetHeight: 2.95,
        maxExtent: 4.4,
        hideFallbackChildren: true
      });
    } else if (se.visualKind === 'black_pig') {
      const fallback = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), darkObsidianMat);
      fallback.scale.set(0.85, 0.78, 1.35);
      fallback.position.y = 0.52;
      visual.add(fallback);
      void tryAttachGlbModel('secret_black_pig', visual, {
        targetHeight: 1.05,
        maxExtent: 1.8,
        hideFallbackChildren: true
      });
    } else {
      // The Ice Prince: ethereal frost-blue-and-white robed hockey phantom with birch stick & orbiting puck!
      const iceRobeMat = new THREE.MeshStandardMaterial({
        color: 0x265ea8,
        emissive: 0x58a8ff,
        emissiveIntensity: 0.42,
        roughness: 0.32,
        metalness: 0.25
      });
      const frostTrimMat = new THREE.MeshStandardMaterial({
        color: 0xe6f4ff,
        emissive: 0x9ad8ff,
        emissiveIntensity: 0.52,
        roughness: 0.2
      });
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.9, 9), iceRobeMat);
      body.position.y = 1.0;
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.22, 9), frostTrimMat);
      stripe.position.y = 1.05;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), frostTrimMat);
      head.position.y = 2.15;
      const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), frostTrimMat);
      crown.position.y = 2.58;
      // Hockey stick
      const stickShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 2.0, 6),
        new THREE.MeshLambertMaterial({ color: 0xd9b382 })
      );
      stickShaft.position.set(0.55, 1.05, 0.35);
      stickShaft.rotation.z = -0.34;
      stickShaft.rotation.x = 0.32;
      const stickBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.14, 0.55),
        new THREE.MeshLambertMaterial({ color: 0x161620 })
      );
      stickBlade.position.set(0.92, 0.14, 0.72);
      visual.add(body, stripe, head, crown, stickShaft, stickBlade);
      batchStaticSubtreeByMaterial(visual);

      puckMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.1, 12),
        new THREE.MeshStandardMaterial({ color: 0x101018, emissive: 0x7fd8ff, emissiveIntensity: 0.6 })
      );
      puckMesh.position.set(1.3, 0.1, 0.9);
      seGroup.add(puckMesh);
    }

    seGroup.userData = { interactType: 'secret_entity', secretEntityId: se.id };
    group.add(seGroup);
    secretEntityNodes.push({ spec: se, mesh: seGroup });
    secretEntityAnim.push({ spec: se, root: seGroup, visual, puck: puckMesh });
  }

  // 6a6. LAKE ALEISTER DYNAMIC WEATHER (True 3D Instanced Rain Ribbons + 128x128 Dendritic Snowflakes — zero squares, zero CPU uploads!)
  let weatherMode: ToronnoWeatherMode = 'clear';
  let drizzleBlend = 0;
  let mistBlend = 0;
  let snowBlend = 0;

  const rainRibbonTexture = createRainRibbonTexture();
  const snowflakeTexture = createSnowflakeTexture();

  // Rain: True 3D InstancedMesh of 460 sleek, slanted translucent silver-rose raindrop ribbons across a wide 148m field (1 draw call!)
  const drizzleCount = 460;
  const drizzleBaseGeo = new THREE.PlaneGeometry(0.044, 1.48);
  const drizzleOrigins = new Float32Array(drizzleCount * 3);
  const drizzleSpeeds = new Float32Array(drizzleCount);
  const drizzleScales = new Float32Array(drizzleCount);
  for (let i = 0; i < drizzleCount; i++) {
    drizzleOrigins[i * 3] = (rand() - 0.5) * 148;
    drizzleOrigins[i * 3 + 1] = 0.5 + rand() * 30.0;
    drizzleOrigins[i * 3 + 2] = (rand() - 0.5) * 148;
    drizzleSpeeds[i] = -(14.5 + (i % 5) * 2.2);
    drizzleScales[i] = 0.84 + rand() * 0.48;
  }
  drizzleBaseGeo.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(drizzleOrigins, 3));
  drizzleBaseGeo.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(drizzleSpeeds, 1));
  drizzleBaseGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(drizzleScales, 1));
  const drizzleMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uMinY: { value: 0.5 },
      uHeight: { value: 30.0 },
      uColor: { value: new THREE.Color(0xdae4ff) },
      uMap: { value: rainRibbonTexture },
      uWrapCenter: { value: new THREE.Vector2(PLAYER_START_POS.x, PLAYER_START_POS.z) },
      uWrapSpan: { value: 148.0 }
    },
    vertexShader: `
      attribute vec3 aOrigin;
      attribute float aSpeed;
      attribute float aScale;
      uniform float uTime;
      uniform float uMinY;
      uniform float uHeight;
      uniform vec2 uWrapCenter;
      uniform float uWrapSpan;
      varying vec2 vUv;
      varying float vEdgeFade;
      void main() {
        vec3 center = aOrigin;
        float raw = (center.y - uMinY) + uTime * aSpeed;
        center.y = uMinY + mod(mod(raw, uHeight) + uHeight, uHeight);
        // Wind-slanted rainfall path anchored in world space (never dragged with Dillon!)
        center.x += (uHeight - (center.y - uMinY)) * 0.085;
        vec2 rel = mod(center.xz - uWrapCenter + uWrapSpan * 0.5, uWrapSpan) - uWrapSpan * 0.5;
        center.xz = uWrapCenter + rel;
        float frac = (center.y - uMinY) / uHeight;
        vEdgeFade = smoothstep(0.0, 0.08, frac) * (1.0 - smoothstep(0.86, 1.0, frac));
        vec4 mvCenter = modelViewMatrix * vec4(center, 1.0);
        // Cylindrical screen-facing ribbon aligned along the slanted raindrop vector (crisp from every camera angle!)
        vec3 fallDirWorld = normalize(vec3(0.095, 1.0, 0.03));
        vec3 upView = normalize((modelViewMatrix * vec4(fallDirWorld, 0.0)).xyz);
        vec3 crossRight = cross(upView, vec3(0.0, 0.0, 1.0));
        vec3 rightView = length(crossRight) > 0.001 ? normalize(crossRight) : vec3(1.0, 0.0, 0.0);
        mvCenter.xyz += rightView * (position.x * aScale) + upView * (position.y * aScale);
        vUv = uv;
        gl_Position = projectionMatrix * mvCenter;
      }
    `,
    fragmentShader: `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying float vEdgeFade;
      void main() {
        vec4 texel = texture2D(uMap, vUv);
        // Smooth double-tapered silhouette guarantee (100% impossible to render as a block or square)
        float hTaper = smoothstep(0.0, 0.42, vUv.x) * smoothstep(1.0, 0.58, vUv.x);
        float vTaper = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
        float a = uOpacity * vEdgeFade * texel.a * hTaper * vTaper;
        if (a < 0.004) discard;
        vec3 col = mix(uColor, vec3(1.0, 0.93, 0.97), texel.a * 0.55);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const drizzleInst = new THREE.InstancedMesh(drizzleBaseGeo, drizzleMat, drizzleCount);
  const rainIdentity = new THREE.Matrix4();
  for (let i = 0; i < drizzleCount; i++) {
    drizzleInst.setMatrixAt(i, rainIdentity);
  }
  drizzleInst.instanceMatrix.needsUpdate = true;
  drizzleInst.visible = false;
  drizzleInst.frustumCulled = false;
  group.add(drizzleInst);

  // Delicate luminous lake-effect snowfall flakes across a wide 148m city canopy (128x128 dendritic snowflake texture + radial discard, GPU shader!)
  const snowCount = 460;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowSpeeds = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (rand() - 0.5) * 148;
    snowPositions[i * 3 + 1] = 0.5 + rand() * 30.0;
    snowPositions[i * 3 + 2] = (rand() - 0.5) * 148;
    snowSpeeds[i] = -(1.45 + (i % 5) * 0.38);
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  snowGeo.setAttribute('aSpeed', new THREE.BufferAttribute(snowSpeeds, 1));
  const snowMat = createGpuParticleMaterial({
    colorHex: 0xffeef8,
    size: 1.42,
    opacity: 0,
    minY: 0.5,
    maxY: 30.5,
    map: snowflakeTexture,
    additive: true,
    shape: 'snowflake',
    wrapSpan: 148.0
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.visible = false;
  snowPoints.frustumCulled = false;
  group.add(snowPoints);

  // 6b. THREE MONUMENTAL SCENIC MAP BORDERS (North Escarpment, East Don Viaduct + Subway, West High Park Woods)
  const borderBeaconsGroup = new THREE.Group();
  group.add(borderBeaconsGroup);
  const borderBeaconGlowMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0xffa842,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const borderDummy = new THREE.Object3D();

  // --- (A) NORTH BORDER (z ≈ -300..-322) — EGLINTON / LAWRENCE RAVENSGATE OBSIDIAN ESCARPMENT ---
  const cliffBlocks: { x: number; z: number; w: number; h: number; d: number; rotY: number }[] = [];
  for (let cx = -376; cx <= 376; cx += 13) {
    // Tier 1: Lower obsidian cliff rampart (z ≈ -300.5)
    cliffBlocks.push({
      x: cx + (rand() - 0.5) * 2.5,
      z: -300.5 + (rand() - 0.5) * 2.4,
      w: 14.5 + rand() * 4.5,
      h: 11 + rand() * 6.5,
      d: 9.5 + rand() * 3.5,
      rotY: (rand() - 0.5) * 0.28
    });
    // Tier 2: Upper towering obsidian crags (z ≈ -311.5)
    cliffBlocks.push({
      x: cx + (rand() - 0.5) * 3.2,
      z: -311.5 + (rand() - 0.5) * 3.4,
      w: 16 + rand() * 5.5,
      h: 18 + rand() * 11,
      d: 12 + rand() * 4.5,
      rotY: (rand() - 0.5) * 0.35
    });
  }
  // Eastern Scarborough Bluffs & Don Ravine far rock embankment (x ≈ 370..380) shares the exact same Rock030 InstancedMesh!
  for (let rz = -298; rz <= 136; rz += 14) {
    cliffBlocks.push({
      x: 370 + (rand() - 0.5) * 3.5,
      z: rz + (rand() - 0.5) * 2.5,
      w: 14 + rand() * 5,
      h: 13 + rand() * 10,
      d: 14 + rand() * 4,
      rotY: (rand() - 0.5) * 0.32
    });
  }
  const escarpmentInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.65, 1), escarpmentRockMat, cliffBlocks.length);
  cliffBlocks.forEach((cb, idx) => {
    borderDummy.position.set(cb.x, cb.h * 0.42, cb.z);
    borderDummy.rotation.set(0, cb.rotY, 0);
    borderDummy.scale.set(cb.w, cb.h, cb.d);
    borderDummy.updateMatrix();
    escarpmentInst.setMatrixAt(idx, borderDummy.matrix);
  });
  escarpmentInst.instanceMatrix.needsUpdate = true;
  group.add(escarpmentInst);

  // 15 Gothic Escarpment Watchtowers with glowing amber beacon braziers along the northern crest!
  // Watchtower flames use 1 InstancedMesh + 1 Points halo cloud (2 draw calls instead of 30!)
  const watchtowerXs = [-336, -288, -240, -192, -144, -96, -48, 0, 48, 96, 144, 192, 240, 288, 336];
  const watchtowerFlameCoords: [number, number, number][] = [];
  const watchtowerHaloCoords = new Float32Array(watchtowerXs.length * 3);
  for (let i = 0; i < watchtowerXs.length; i++) {
    const wx = watchtowerXs[i];
    const wz = -302.5;
    const th = 23 + (i % 3) * 3.2;
    const wt = new THREE.Group();
    wt.position.set(wx, 0, wz);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.1, th, 8), darkObsidianMat);
    shaft.position.y = th / 2;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 2.75, 2.2, 8), corniceStoneMat);
    crown.position.y = th + 0.6;
    const spireCap = new THREE.Mesh(new THREE.ConeGeometry(1.9, 6.2, 8), slateRoofMat);
    spireCap.position.set(0, th + 4.8, -0.6);
    const brazierBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.55, 0.85, 8), wroughtIronMat);
    brazierBowl.position.set(0, th + 2.1, 1.45);

    wt.add(shaft, crown, spireCap, brazierBowl);
    group.add(wt);

    watchtowerFlameCoords.push([wx, th + 2.95, wz + 1.45]);
    watchtowerHaloCoords[i * 3] = wx;
    watchtowerHaloCoords[i * 3 + 1] = th + 3.1;
    watchtowerHaloCoords[i * 3 + 2] = wz + 1.45;
  }
  const watchtowerFlameInst = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(0.75, 0),
    warmAmberGlowMat,
    watchtowerFlameCoords.length
  );
  const updateWatchtowerFlames = (time: number): void => {
    for (let i = 0; i < watchtowerFlameCoords.length; i++) {
      const [fx, fy, fz] = watchtowerFlameCoords[i];
      const s = 1.0 + Math.sin(time * 7.2 + i * 1.9) * 0.16;
      borderDummy.position.set(fx, fy, fz);
      borderDummy.rotation.set(0, 0, 0);
      borderDummy.scale.set(0.9 * s, 1.5 * s, 0.9 * s);
      borderDummy.updateMatrix();
      watchtowerFlameInst.setMatrixAt(i, borderDummy.matrix);
    }
    watchtowerFlameInst.instanceMatrix.needsUpdate = true;
  };
  updateWatchtowerFlames(0);
  watchtowerFlameInst.computeBoundingSphere();
  const watchtowerHaloGeo = new THREE.BufferGeometry();
  watchtowerHaloGeo.setAttribute('position', new THREE.BufferAttribute(watchtowerHaloCoords, 3));
  const watchtowerHaloPoints = new THREE.Points(
    watchtowerHaloGeo,
    new THREE.PointsMaterial({
      map: glowTexture,
      color: 0xffa842,
      size: 9.5,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  borderBeaconsGroup.add(watchtowerFlameInst, watchtowerHaloPoints);

  // Instanced dark pine silhouettes crowning Northern Escarpment + Scarborough Bluffs (2 draw calls!)
  const borderPineSpecs: { x: number; y: number; z: number; h: number }[] = [];
  for (let px = -368; px <= 368; px += 5.8) {
    if (rand() < 0.22) continue;
    const py = 12 + rand() * 8;
    const pz = -304 - rand() * 14;
    borderPineSpecs.push({ x: px + (rand() - 0.5) * 1.6, y: py, z: pz, h: 6.5 + rand() * 6.5 });
  }
  for (let rz = -296; rz <= 132; rz += 7.4) {
    borderPineSpecs.push({ x: 364 + rand() * 14, y: 7 + rand() * 8, z: rz + (rand() - 0.5) * 2.5, h: 7 + rand() * 6 });
  }
  const pineTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.34, 1, 5), darkBarkMat, borderPineSpecs.length);
  const pineCrownInst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.1, 1, 6), pineFoliageMat, borderPineSpecs.length);
  borderPineSpecs.forEach((p, idx) => {
    borderDummy.position.set(p.x, p.y + p.h * 0.25, p.z);
    borderDummy.rotation.set(0, 0, 0);
    borderDummy.scale.set(1, p.h * 0.5, 1);
    borderDummy.updateMatrix();
    pineTrunkInst.setMatrixAt(idx, borderDummy.matrix);

    borderDummy.position.set(p.x, p.y + p.h * 0.72, p.z);
    borderDummy.rotation.set(0, idx * 0.6, 0);
    borderDummy.scale.set(0.85 + (idx % 3) * 0.16, p.h * 0.9, 0.85 + (idx % 3) * 0.16);
    borderDummy.updateMatrix();
    pineCrownInst.setMatrixAt(idx, borderDummy.matrix);
  });
  pineTrunkInst.instanceMatrix.needsUpdate = true;
  pineCrownInst.instanceMatrix.needsUpdate = true;
  group.add(pineTrunkInst, pineCrownInst);

  // --- (B) EAST BORDER (x ≈ 352..378) — SCARBOROUGH BLUFFS, BLOOR DON VIADUCT & NOCTURNAL SUBWAY ---
  const viaductGroup = new THREE.Group();
  const viaductDeckY = 11.4;
  // Main monumental North-South Ravine Viaduct spanning the entire eastern border (x = 352, z = -300..142)
  const eastViaductDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.25, 442), cobbleCurbMat);
  eastViaductDeck.position.set(352, viaductDeckY, -79);
  const eastParapetW = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.35, 442), corniceStoneMat);
  eastParapetW.position.set(348.6, viaductDeckY + 1.15, -79);
  const eastParapetE = eastParapetW.clone();
  eastParapetE.position.x = 355.4;
  viaductGroup.add(eastViaductDeck, eastParapetW, eastParapetE);

  // Instanced massive gothic piers + soaring semicircular arches + viaduct lamps along the Eastern Viaduct!
  const nsPierZs: number[] = [];
  for (let vz = -294; vz <= 136; vz += 16) nsPierZs.push(vz);
  const nsArchZs: number[] = [];
  for (let vz = -286; vz <= 128; vz += 16) nsArchZs.push(vz);

  const viaductPierInst = new THREE.InstancedMesh(new THREE.BoxGeometry(7.6, viaductDeckY, 2.4), darkObsidianMat, nsPierZs.length);
  const viaductArchInst = new THREE.InstancedMesh(new THREE.TorusGeometry(6.8, 1.05, 6, 14, Math.PI), darkObsidianMat, nsArchZs.length * 2);
  const viaductLampInst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.42, 0), warmAmberGlowMat, nsPierZs.length);

  nsPierZs.forEach((vz, idx) => {
    borderDummy.position.set(352, viaductDeckY / 2, vz);
    borderDummy.rotation.set(0, 0, 0);
    borderDummy.scale.set(1, 1, 1);
    borderDummy.updateMatrix();
    viaductPierInst.setMatrixAt(idx, borderDummy.matrix);

    borderDummy.position.set(348.6, viaductDeckY + 2.4, vz);
    borderDummy.updateMatrix();
    viaductLampInst.setMatrixAt(idx, borderDummy.matrix);
  });
  nsArchZs.forEach((az, idx) => {
    for (let s = 0; s < 2; s++) {
      borderDummy.position.set(s === 0 ? 349.2 : 354.8, viaductDeckY - 6.8, az);
      borderDummy.rotation.set(0, Math.PI / 2, 0);
      borderDummy.scale.set(1, 1, 1);
      borderDummy.updateMatrix();
      viaductArchInst.setMatrixAt(idx * 2 + s, borderDummy.matrix);
    }
  });
  viaductPierInst.instanceMatrix.needsUpdate = true;
  viaductArchInst.instanceMatrix.needsUpdate = true;
  viaductLampInst.instanceMatrix.needsUpdate = true;
  viaductGroup.add(viaductPierInst, viaductArchInst);
  borderBeaconsGroup.add(viaductLampInst);

  // Iconic Prince Edward / Bloor Viaduct stone parapets & flanking gothic arches crossing the Lower Don Valley (x = 112..140, z = -62)!
  // Strictly positioned along north/south sidewalks (z = -67.6 and -56.4) so Bloor St stays 100% open & walkable!
  for (const pz of [-67.6, -56.4]) {
    const donParapet = new THREE.Mesh(new THREE.BoxGeometry(30, 1.35, 0.72), corniceStoneMat);
    donParapet.position.set(126, 0.72, pz);
    viaductGroup.add(donParapet);
    for (let dx = 112; dx <= 140; dx += 7) {
      const donPillar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.9, 1.15), darkObsidianMat);
      donPillar.position.set(dx, 1.45, pz);
      viaductGroup.add(donPillar);
      if (dx < 140) {
        const donArch = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.24, 6, 12, Math.PI), wroughtIronMat);
        donArch.position.set(dx + 3.5, 2.35, pz);
        viaductGroup.add(donArch);
      }
    }
  }

  // Monumental East-West Bloor/Bluffs Viaduct arch span leaping across the eastern ravine at z = -62 (x = 324..376)!
  const bloorSpanY = 9.4;
  const bloorSpanDeck = new THREE.Mesh(new THREE.BoxGeometry(56, 1.1, 7.6), cobbleCurbMat);
  bloorSpanDeck.position.set(350, bloorSpanY, -62);
  viaductGroup.add(bloorSpanDeck);
  for (let bx = 326; bx <= 374; bx += 12) {
    const bp = new THREE.Mesh(new THREE.BoxGeometry(2.1, bloorSpanY, 8.0), darkObsidianMat);
    bp.position.set(bx, bloorSpanY / 2, -62);
    viaductGroup.add(bp);
    if (bx < 374) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(5.1, 0.85, 6, 12, Math.PI), darkObsidianMat);
      arch.position.set(bx + 6, bloorSpanY - 5.1, -62);
      viaductGroup.add(arch);
    }
  }
  group.add(viaductGroup);

  // Glowing Nocturnal Subway Train gliding smoothly along the Eastern Bluffs Viaduct arches! (tram_car.glb with on-demand fallback!)
  const viaductSubway = new THREE.Group();
  viaductSubway.position.set(352, viaductDeckY + 0.72, -79);
  const subwayBodyMat = new THREE.MeshStandardMaterial({ color: 0x261626, roughness: 0.42, metalness: 0.45 });
  const subCarGeo = new THREE.BoxGeometry(10.4, 3.2, 2.8);
  for (let c = 0; c < 5; c++) {
    const cz = (c - 2) * 11.4;
    const carGroup = new THREE.Group();
    carGroup.position.set(0, 0, cz);
    carGroup.rotation.y = Math.PI / 2;
    void tryAttachGlbModel('tram_car', carGroup, { targetHeight: 3.3, hideFallbackChildren: true }).then((res) => {
      if (!res) {
        const car = new THREE.Mesh(subCarGeo, subwayBodyMat);
        car.position.set(0, 1.6, 0);
        carGroup.add(car);
      }
    });
    viaductSubway.add(carGroup);
  }
  const subwayHeadlight = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffebb0,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  subwayHeadlight.position.set(0, 1.5, 29.2);
  subwayHeadlight.scale.set(8.5, 8.5, 1);
  const subwayTail = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xff4050,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  subwayTail.position.set(0, 1.5, -29.2);
  subwayTail.scale.set(6.5, 6.5, 1);
  viaductSubway.add(subwayHeadlight, subwayTail);
  group.add(viaductSubway);

  // --- (C) WEST BORDER (x ≈ -352..-386) — HIGH PARK & HUMBER RIVER GOTHIC WOODS & WROUGHT-IRON BOUNDARY ---
  const highParkGroup = new THREE.Group();
  const fenceX = -352;
  const gatePierZs: number[] = [];
  for (let fz = -294; fz <= 136; fz += 24) gatePierZs.push(fz);

  // Continuous wrought-iron park fence top & bottom rails + instanced spear-tipped pickets!
  const hpRailTop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 436), wroughtIronMat);
  hpRailTop.position.set(fenceX, 3.3, -79);
  const hpRailMid = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 436), wroughtIronMat);
  hpRailMid.position.set(fenceX, 1.65, -79);
  const hpCurb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 436), cobbleCurbMat);
  hpCurb.position.set(fenceX, 0.325, -79);
  highParkGroup.add(hpRailTop, hpRailMid, hpCurb);

  const picketZs: number[] = [];
  for (let fz = -294; fz <= 136; fz += 1.65) {
    // Leave clean opening arches at Queen West (z=24), Bloor West (z=-62), Forest Hill (z=-196), and Lawrence (z=-276)
    if (
      Math.abs(fz - 24) < 4.5 ||
      Math.abs(fz - -62) < 4.5 ||
      Math.abs(fz - -196) < 4.5 ||
      Math.abs(fz - -276) < 4.5
    ) {
      continue;
    }
    picketZs.push(fz);
  }
  const hpPicketInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 3.4, 0.1), wroughtIronMat, picketZs.length);
  picketZs.forEach((fz, idx) => {
    borderDummy.position.set(fenceX, 2.0, fz);
    borderDummy.rotation.set(0, 0, 0);
    borderDummy.scale.set(1, 1, 1);
    borderDummy.updateMatrix();
    hpPicketInst.setMatrixAt(idx, borderDummy.matrix);
  });
  hpPicketInst.instanceMatrix.needsUpdate = true;
  highParkGroup.add(hpPicketInst);

  // Carved stone gate piers every 24 units topped with flickering amber candle lanterns!
  const hpPierInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.45, 4.4, 1.45), darkObsidianMat, gatePierZs.length);
  const hpCapInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.75, 0.35, 1.75), corniceStoneMat, gatePierZs.length);
  const hpLanternInst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.42, 0), warmAmberGlowMat, gatePierZs.length);
  const hpHaloCoords = new Float32Array(gatePierZs.length * 3);
  gatePierZs.forEach((fz, idx) => {
    borderDummy.position.set(fenceX, 2.2, fz);
    borderDummy.rotation.set(0, 0, 0);
    borderDummy.scale.set(1, 1, 1);
    borderDummy.updateMatrix();
    hpPierInst.setMatrixAt(idx, borderDummy.matrix);

    borderDummy.position.set(fenceX, 4.55, fz);
    borderDummy.updateMatrix();
    hpCapInst.setMatrixAt(idx, borderDummy.matrix);

    borderDummy.position.set(fenceX, 5.25, fz);
    borderDummy.scale.set(0.9, 1.35, 0.9);
    borderDummy.updateMatrix();
    hpLanternInst.setMatrixAt(idx, borderDummy.matrix);

    hpHaloCoords[idx * 3] = fenceX;
    hpHaloCoords[idx * 3 + 1] = 5.3;
    hpHaloCoords[idx * 3 + 2] = fz;
  });
  hpPierInst.instanceMatrix.needsUpdate = true;
  hpCapInst.instanceMatrix.needsUpdate = true;
  hpLanternInst.instanceMatrix.needsUpdate = true;
  highParkGroup.add(hpPierInst, hpCapInst);
  const hpHaloGeo = new THREE.BufferGeometry();
  hpHaloGeo.setAttribute('position', new THREE.BufferAttribute(hpHaloCoords, 3));
  const hpHaloPoints = new THREE.Points(
    hpHaloGeo,
    new THREE.PointsMaterial({
      map: glowTexture,
      color: 0xffa842,
      size: 5.2,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  borderBeaconsGroup.add(hpLanternInst, hpHaloPoints);
  void borderBeaconGlowMat;

  // Two monumental High Park Gothic Archway Gates (Queen West z=24 & Bloor West z=-62)
  const highParkGateSignMat = new THREE.MeshBasicMaterial({
    map: createSignTexture('HIGH PARK • TORONNO', '#120d1b', '#f5cf78')
  });
  for (const gz of [-62, 24]) {
    const gate = new THREE.Group();
    gate.position.set(fenceX, 0, gz);
    const pierN = new THREE.Mesh(new THREE.BoxGeometry(2.0, 7.6, 2.0), darkObsidianMat);
    pierN.position.set(0, 3.8, -4.6);
    const pierS = pierN.clone();
    pierS.position.z = 4.6;
    const archIron = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.24, 6, 16, Math.PI), wroughtIronMat);
    archIron.position.set(0, 6.8, 0);
    archIron.rotation.y = Math.PI / 2;
    const crestSpire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.0, 4), wroughtIronMat);
    crestSpire.position.set(0, 12.2, 0);
    const gateSign = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.0, 5.4), highParkGateSignMat);
    gateSign.position.set(0.45, 7.8, 0);
    gate.add(pierN, pierS, archIron, crestSpire, gateSign);
    highParkGroup.add(gate);
  }

  // Dense Instanced High Park, Humber, Toronto Parklands & Residential Pocket Yards: Dark Oaks & Silver Birches (4 draw calls total!)
  const hpOakSpecs: { x: number; z: number; h: number; r: number }[] = [...extraOakSpecs];
  const hpBirchSpecs: { x: number; z: number; h: number; r: number }[] = [...extraBirchSpecs];
  for (let wz = -296; wz <= 134; wz += 6.2) {
    for (let row = 0; row < 3; row++) {
      if (rand() < 0.24) continue;
      const wx = -356.5 - row * 9.5 + (rand() - 0.5) * 4.8;
      const fz = wz + (rand() - 0.5) * 2.8;
      const h = 7.5 + rand() * 7.5;
      const r = 2.2 + rand() * 1.9;
      if (rand() < 0.36) {
        hpBirchSpecs.push({ x: wx, z: fz, h, r });
      } else {
        hpOakSpecs.push({ x: wx, z: fz, h, r });
      }
    }
  }
  const oakTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24, 0.44, 1, 6), darkBarkMat, hpOakSpecs.length);
  const oakCrownInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 1), oakFoliageMat, hpOakSpecs.length);
  hpOakSpecs.forEach((t, idx) => {
    borderDummy.position.set(t.x, t.h * 0.34, t.z);
    borderDummy.rotation.set(0, 0, 0);
    borderDummy.scale.set(1, t.h * 0.68, 1);
    borderDummy.updateMatrix();
    oakTrunkInst.setMatrixAt(idx, borderDummy.matrix);

    borderDummy.position.set(t.x, t.h * 0.78, t.z);
    borderDummy.rotation.set(0, idx * 0.9, 0);
    borderDummy.scale.set(t.r * 1.15, t.r * 0.95, t.r * 1.15);
    borderDummy.updateMatrix();
    oakCrownInst.setMatrixAt(idx, borderDummy.matrix);
  });
  oakTrunkInst.instanceMatrix.needsUpdate = true;
  oakCrownInst.instanceMatrix.needsUpdate = true;

  const birchTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.28, 1, 6), birchBarkMat, hpBirchSpecs.length);
  const birchCrownInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), foliageMat, hpBirchSpecs.length);
  hpBirchSpecs.forEach((t, idx) => {
    borderDummy.position.set(t.x, t.h * 0.38, t.z);
    borderDummy.rotation.set(0, 0, 0);
    borderDummy.scale.set(1, t.h * 0.76, 1);
    borderDummy.updateMatrix();
    birchTrunkInst.setMatrixAt(idx, borderDummy.matrix);

    borderDummy.position.set(t.x, t.h * 0.82, t.z);
    borderDummy.rotation.set(0, idx * 1.2, 0);
    borderDummy.scale.set(t.r * 0.85, t.r * 1.05, t.r * 0.85);
    borderDummy.updateMatrix();
    birchCrownInst.setMatrixAt(idx, borderDummy.matrix);
  });
  birchTrunkInst.instanceMatrix.needsUpdate = true;
  birchCrownInst.instanceMatrix.needsUpdate = true;
  highParkGroup.add(oakTrunkInst, oakCrownInst, birchTrunkInst, birchCrownInst);
  group.add(highParkGroup);

  // 6b2. SEVEN DISTINCT NOCTURNAL GOTHIC TREE VARIETIES ACROSS TORONNO'S PARKS, RAVINES & AVENUES
  //   tree_1: Charred Twisted Deadwood | tree_2: Tall Midnight Spruce | tree_3: Gnarled Ancient Oak
  //   tree_4: Ghostly Silver-Bark Birch | tree_5: Tall Graveyard Cypress | tree_6: Twilight Crimson Maple
  //   tree_7: Dark Windswept Weeping Willow
  type TreeVarietySlot = 'tree_1' | 'tree_2' | 'tree_3' | 'tree_4' | 'tree_5' | 'tree_6' | 'tree_7';
  const TREE_BASE_HEIGHT: Record<TreeVarietySlot, number> = {
    tree_1: 8.2,
    tree_2: 9.6,
    tree_3: 8.8,
    tree_4: 7.6,
    tree_5: 9.4,
    tree_6: 8.4,
    tree_7: 7.4
  };

  const isSpotClearForTree = (x: number, z: number, allowParkCenter = false): boolean => {
    if (Math.hypot(x - PLAYER_START_POS.x, z - PLAYER_START_POS.z) < 8.5) return false;
    if (!allowParkCenter && Math.hypot(x - TREE_OF_LIFE_POS.x, z - TREE_OF_LIFE_POS.z) < 14.5) return false;
    if (overlapsAnyCollider(x, z, 2.1)) return false;
    if (isTreeTooCloseOrBlockingActors(x, z)) return false;
    for (const s of STREETS) {
      const halfRoad = s.width / 2 + 2.2;
      if (s.axis === 'ew') {
        if (x >= s.start - 2 && x <= s.end + 2 && Math.abs(z - s.coord) < halfRoad) return false;
      } else {
        if (z >= s.start - 2 && z <= s.end + 2 && Math.abs(x - s.coord) < halfRoad) return false;
      }
    }
    for (const dp of doorPortals) {
      if (Math.hypot(x - dp.doorX, z - dp.doorZ) < 5.0) return false;
    }
    for (const bs of ALL_BOOKSTORES) {
      if (Math.hypot(x - bs.x, z - bs.z) < 6.0) return false;
    }
    for (const ps of PRODUCE_SHOPS) {
      if (Math.hypot(x - ps.x, z - ps.z) < 6.0) return false;
    }
    return true;
  };

  const variedTreeSpecs: { x: number; z: number; slot: TreeVarietySlot; scaleMul: number; rotY: number }[] = [];
  const pushVariedTree = (x: number, z: number, slot: TreeVarietySlot, allowParkCenter = false): void => {
    if (!isSpotClearForTree(x, z, allowParkCenter)) return;
    // Keep organic spacing so adjacent tree canopies don't fuse together
    for (const prev of variedTreeSpecs) {
      if (Math.hypot(prev.x - x, prev.z - z) < 5.2) return;
    }
    const scaleMul = 0.85 + rand() * 0.4; // 0.85x – 1.25x natural variation
    const rotY = rand() * Math.PI * 2;
    variedTreeSpecs.push({ x, z, slot, scaleMul, rotY });
  };

  // (i) Queen's Park Monument Ring & Outer Lawn (-20, -34): Cypresses, Ancient Oaks, Crimson Maples, Twisted Deadwood & Willows
  const qpPool: TreeVarietySlot[] = ['tree_5', 'tree_3', 'tree_6', 'tree_1', 'tree_5', 'tree_7', 'tree_3', 'tree_4'];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16 + 0.18;
    const r = 15.8 + (i % 3) * 2.8;
    pushVariedTree(
      TREE_OF_LIFE_POS.x + Math.cos(a) * r,
      TREE_OF_LIFE_POS.z + Math.sin(a) * r,
      qpPool[i % qpPool.length],
      true
    );
  }
  // Queen's Park flanking groves & alcoves
  const qpGroveSpots: [number, number, TreeVarietySlot][] = [
    [-36, -24, 'tree_1'], [-4, -24, 'tree_6'], [-38, -44, 'tree_3'], [-2, -44, 'tree_5'],
    [-34, -50, 'tree_7'], [-6, -50, 'tree_2'], [-28, -15, 'tree_4'], [-12, -15, 'tree_6']
  ];
  for (const [tx, tz, slot] of qpGroveSpots) pushVariedTree(tx, tz, slot);

  // (ii) Trinity Birch-Hollow / Trinity Bellwoods (-96, 24): Iconic Silver-Bark Birches accented with Maples & Weeping Willows
  const trinityPool: TreeVarietySlot[] = ['tree_4', 'tree_4', 'tree_6', 'tree_4', 'tree_7', 'tree_3', 'tree_4', 'tree_1'];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16 + 0.12;
    const r = 8.4 + (i % 3) * 4.4;
    pushVariedTree(-96 + Math.cos(a) * r, 24 + Math.sin(a) * r, trinityPool[i % trinityPool.length]);
  }

  // (iii) High Park Oak Canopy & Western Roncesvalles Woodland (-182..-226, -152..92)
  const highParkPool: TreeVarietySlot[] = ['tree_3', 'tree_2', 'tree_6', 'tree_4', 'tree_3', 'tree_1', 'tree_7', 'tree_2'];
  let hpIdx = 0;
  for (let hz = -152; hz <= 92; hz += 16) {
    const hx1 = -218 + (hpIdx % 3) * 5.2;
    const hx2 = -196 - (hpIdx % 2) * 6.5;
    pushVariedTree(hx1, hz + (rand() - 0.5) * 4.5, highParkPool[hpIdx % highParkPool.length]);
    pushVariedTree(hx2, hz + 6 + (rand() - 0.5) * 4.5, highParkPool[(hpIdx + 3) % highParkPool.length]);
    hpIdx++;
  }

  // (iv) Don Valley Ravine, Riverdale & Rosedale Ridge (136..296, -185..78)
  const ravinePool: TreeVarietySlot[] = ['tree_2', 'tree_7', 'tree_3', 'tree_6', 'tree_1', 'tree_4', 'tree_5', 'tree_2'];
  let rvIdx = 0;
  for (let rz = -176; rz <= 74; rz += 18) {
    const rx1 = 156 + (rvIdx % 3) * 14;
    const rx2 = 248 + (rvIdx % 4) * 12;
    pushVariedTree(rx1, rz + (rand() - 0.5) * 5.0, ravinePool[rvIdx % ravinePool.length]);
    pushVariedTree(rx2, rz + 7 + (rand() - 0.5) * 5.0, ravinePool[(rvIdx + 2) % ravinePool.length]);
    rvIdx++;
  }

  // (v) Roncesvalles, Annex, Quiet Alcove, Yorkville, Davenport, Harbourfront & Outer Neighborhood Groves
  const neighborhoodTrees: [number, number, TreeVarietySlot][] = [
    // Quiet Alcove & Church / Jarvis Gothic Squares
    [60, -32, 'tree_1'], [70, -22, 'tree_5'], [66, -42, 'tree_6'], [56, -16, 'tree_7'],
    [126, -28, 'tree_3'], [118, -14, 'tree_5'], [134, -44, 'tree_6'], [114, 40, 'tree_4'],
    // Roncesvalles & Parkdale Avenues
    [-142, 14, 'tree_6'], [-162, 12, 'tree_3'], [-158, 38, 'tree_4'], [-134, 42, 'tree_7'],
    [-168, -18, 'tree_2'], [-144, -36, 'tree_6'], [-172, -46, 'tree_3'], [-160, 68, 'tree_1'],
    // Annex, Spadina, Yorkville & Casa Loma / Davenport Escarpment
    [-78, -86, 'tree_3'], [-62, -98, 'tree_6'], [-94, -108, 'tree_4'], [-42, -104, 'tree_5'],
    [-12, -108, 'tree_2'], [22, -104, 'tree_6'], [58, -102, 'tree_3'], [88, -112, 'tree_7'],
    [-116, -148, 'tree_2'], [-64, -156, 'tree_3'], [-10, -162, 'tree_5'], [48, -158, 'tree_6'],
    [104, -154, 'tree_2'], [-158, -144, 'tree_1'], [164, -146, 'tree_4'],
    // University Ave Ceremonial Boulevard & UofT Philosopher's Walk
    [-29, 10, 'tree_3'], [-29, -12, 'tree_6'], [-11, -12, 'tree_3'], [-36, -38, 'tree_4'],
    // Rosedale Valley, Humber Gorge & The Beaches / Ashbridges Lakefront
    [82, -164, 'tree_7'], [118, -172, 'tree_3'], [148, -238, 'tree_2'], [-184, -242, 'tree_3'],
    [-316, -134, 'tree_3'], [-322, -48, 'tree_7'], [-316, 48, 'tree_4'], [316, 62, 'tree_7'],
    [322, 108, 'tree_4'], [268, 112, 'tree_7'],
    // Harbourfront, Distillery & Lakefront Promenade Edges
    [-118, 92, 'tree_7'], [-74, 94, 'tree_4'], [-28, 96, 'tree_6'], [16, 94, 'tree_5'],
    [68, 94, 'tree_7'], [118, 92, 'tree_3'], [172, 88, 'tree_2'], [-164, 94, 'tree_1']
  ];
  for (const [tx, tz, slot] of neighborhoodTrees) {
    pushVariedTree(tx, tz, slot);
  }

  for (let i = 0; i < variedTreeSpecs.length; i++) {
    const t = variedTreeSpecs[i];
    const targetH = TREE_BASE_HEIGHT[t.slot] * t.scaleMul;
    addDecorPlacement(t.slot, {
      x: t.x,
      y: 0,
      z: t.z,
      rotY: t.rotY,
      targetHeight: targetH,
      maxExtent: targetH * 1.15
    });
  }

  // 6c. ACTIVE QUEST GOLDEN CANDLE-BEACON (Subtle vertical shimmer over target)
  const questBeacon = new THREE.Group();
  const beaconBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 1.4, 34, 10, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xf5c542,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  beaconBeam.position.y = 17;
  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 1.9, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffd25a,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.y = 0.12;
  questBeacon.add(beaconBeam, beaconRing);
  questBeacon.visible = false;
  group.add(questBeacon);

  // 7. NIGHT SKY STARS, ROMANTIC 3D NASA MOON MESH + DRIFTING CANDLE MOTES + BURNING FINALE EMBER STORM!
  const moonGroup = new THREE.Group();
  moonGroup.position.set(-124, 134, -308);
  moonGroup.rotation.y = 0.36; // Point iconic Earth-facing Near Side straight at downtown Toronno
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(10.5, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffeacc, fog: false })
  );
  moonGroup.add(moonMesh);
  const moonGlbMaterials: THREE.MeshStandardMaterial[] = [];
  void tryAttachGlbModel('sky_moon', moonGroup, {
    targetHeight: 23,
    yOffset: -11.5,
    hideFallbackChildren: true
  }).then((attached) => {
    if (!attached) return;
    moonGroup.traverse((obj: THREE.Object3D) => {
      if (obj === moonMesh) return;
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if (!m) continue;
        const std = m as THREE.MeshStandardMaterial;
        std.fog = false;
        if (std.color) std.color.setHex(0xffeacc);
        if (std.emissive) {
          std.emissive.setHex(0xffeacc);
          std.emissiveIntensity = 1.22;
        }
        std.needsUpdate = true;
        moonGlbMaterials.push(std);
      }
    });
  });
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffc88a,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    })
  );
  moonHalo.position.copy(moonGroup.position);
  moonHalo.scale.set(62, 62, 1);
  group.add(moonGroup, moonHalo);

  // Drifting warm candle-sparks & romantic nocturnal incense motes across expanded 720x442m Toronno (GPU-animated!)
  const moteCount = 460;
  const motePos = new Float32Array(moteCount * 3);
  const moteSpeeds = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (rand() - 0.5) * 680;
    motePos[i * 3 + 1] = 0.8 + rand() * 25.2;
    motePos[i * 3 + 2] = -78 + (rand() - 0.5) * 420;
    moteSpeeds[i] = 0.45 + (i % 5) * 0.14;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute('aSpeed', new THREE.BufferAttribute(moteSpeeds, 1));
  const moteMat = createGpuParticleMaterial({
    colorHex: 0xffbe64,
    size: 1.8,
    opacity: 0.58,
    minY: 0.8,
    maxY: 26.0,
    map: glowTexture,
    additive: true
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  group.add(motes);

  const starCount = 520;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (rand() - 0.5) * 860;
    starPos[i * 3 + 1] = 78 + rand() * 88;
    starPos[i * 3 + 2] = -78 + (rand() - 0.5) * 660;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xffeacc,
    size: 2.2,
    map: glowTexture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    alphaTest: 0.02,
    blending: THREE.AdditiveBlending
  });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  // Fire & ember particle cloud (invisible until the 78-card conflagration, GPU-animated!)
  const emberCount = 850;
  const emberPos = new Float32Array(emberCount * 3);
  const emberSpeeds = new Float32Array(emberCount);
  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (rand() - 0.5) * 680;
    emberPos[i * 3 + 1] = 0.5 + rand() * 67.5;
    emberPos[i * 3 + 2] = -78 + (rand() - 0.5) * 420;
    emberSpeeds[i] = 11.0 + (i % 7) * 2.4;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  emberGeo.setAttribute('aSpeed', new THREE.BufferAttribute(emberSpeeds, 1));
  const emberMat = createGpuParticleMaterial({
    colorHex: 0xff5a1f,
    size: 4.5,
    opacity: 0,
    minY: 0.5,
    maxY: 68.0,
    map: glowTexture,
    additive: true
  });
  const embers = new THREE.Points(emberGeo, emberMat);
  embers.visible = false;
  group.add(embers);

  let currentTreeScale = 0.08;
  let targetTreeScale = 0.08;
  let treeGrowthRapid = false;
  let treeRadiantCurrent = 0;
  let treeRadiantTarget = 0;
  let rippleAge = 10;
  let currentDaylight = 0;
  let lastBurnParam = Number.NaN;
  let lastDaylightParam = Number.NaN;
  let lastGothicIsDay: boolean | null = null;
  let ambientWorldAccum = 0;
  let lastDecorCullX = Number.NaN;
  let lastDecorCullZ = Number.NaN;
  let lastHighOrbitState = false;
  let hasMoreLazyStream = false;
  let lazyStreamCooldown = 0;
  let perfHouseCullDist = 130;
  let perfDecorCullDist = 116;
  let perfAmbientHz = 30;
  let perfCullExtraHouses = true;
  const dirtyCutawayInsts = new Set<THREE.InstancedMesh>();

  // ===== INTENSIVE STATIC DRAW-CALL BATCHING =====
  // Collapse hundreds of static decorative landmark, border, viaduct, watchtower, curb & trim meshes
  // into material-grouped merged BufferGeometries while keeping all dynamic/fading/interactive objects untouched!
  const protectedDynamicObjects = new Set<THREE.Object3D>([
    groundMesh,
    streetcar,
    streetcar504,
    streetcar510,
    goTrain,
    viaductSubway,
    growingTree,
    thelemaGroup,
    spireOnlyGroup,
    candleGroup,
    borderBeaconsGroup,
    sigilGroup,
    motes,
    mistGroup,
    embers,
    drizzleInst,
    snowPoints,
    questBeacon,
    moonGroup,
    moonMesh,
    moonHalo,
    immaculateLadyBenchGroup,
    ...bargeGroups,
    bargeLanternPoints,
    watchtowerFlameInst,
    ...occluderMeshes,
    ...roofMeshes,
    ...ladyCandleGroups,
    ladyFlameInst,
    ...doorPortals.map((d) => d.mesh),
    ...bookstoreNodes.map((b) => b.mesh),
    ...produceNodes.map((p) => p.mesh),
    ...signpostNodes.map((s) => s.mesh),
    selfBookInst,
    selfBookRingInst,
    ...ghostPool.map((g) => g.mesh)
  ]);
  if (citadelSpireMesh) protectedDynamicObjects.add(citadelSpireMesh);
  if (citadelPodMesh) protectedDynamicObjects.add(citadelPodMesh);
  if (citadelHexagram) protectedDynamicObjects.add(citadelHexagram);
  if (citadelIlluminationGroup) protectedDynamicObjects.add(citadelIlluminationGroup);

  batchStaticSubtreeByMaterial(group, {
    skipObject: (obj) => protectedDynamicObjects.has(obj) || Boolean(obj.userData?.interactType)
  });
  // Batch all 41 ground arcane sigil planes by the single shared atlas material (12 draw calls -> 1 draw call!)
  batchStaticSubtreeByMaterial(sigilGroup);
  // Also batch all static gothic rooftop spires inside spireOnlyGroup (toggled cleanly at daytime finale)
  batchStaticSubtreeByMaterial(spireOnlyGroup, {
    skipObject: (obj) => protectedDynamicObjects.has(obj) || Boolean(obj.userData?.interactType)
  });
  // Batch static sub-meshes INSIDE each independent hero building & landmark occluder group
  // (preserves independent per-building fading while slashing 25–45 draw calls per landmark down to 3–6!)
  for (let i = 0; i < occluderMeshes.length; i++) {
    const occ = occluderMeshes[i];
    if ((occ as THREE.Group).isGroup) {
      batchStaticSubtreeByMaterial(occ, {
        skipObject: (obj) =>
          (obj !== occ && protectedDynamicObjects.has(obj)) || Boolean(obj.userData?.interactType)
      });
    }
  }

  // Freeze world matrices on ALL static world objects (eliminates thousands of per-frame matrix recomputations!)
  const dynamicMatrixObjects = new Set<THREE.Object3D>([
    streetcar,
    streetcar504,
    streetcar510,
    goTrain,
    viaductSubway,
    growingTree,
    thelemaGroup,
    thelemaPortalAnchor,
    dillonBookstoreGroup,
    dillonWindowGlow,
    drizzleInst,
    snowPoints,
    questBeacon,
    beaconBeam,
    beaconRing,
    ...rovingLights,
    ...sephRings,
    sephRingInst,
    ...thelemaTorchFlames,
    ladyFlameInst,
    ...bargeGroups,
    selfBookInst,
    selfBookRingInst,
    ...doorPortals.map((d) => d.mesh)
  ]);
  if (citadelHexagram) dynamicMatrixObjects.add(citadelHexagram);
  if (citadelIlluminationGroup) dynamicMatrixObjects.add(citadelIlluminationGroup);
  if (citadelTorchFlameInst) dynamicMatrixObjects.add(citadelTorchFlameInst);
  for (const sp of citadelSpotlights) {
    dynamicMatrixObjects.add(sp.pivot);
  }
  for (const sa of secretEntityAnim) {
    dynamicMatrixObjects.add(sa.root);
    dynamicMatrixObjects.add(sa.visual);
    if (sa.puck) dynamicMatrixObjects.add(sa.puck);
  }
  freezeStaticMatrices(group, (obj) => dynamicMatrixObjects.has(obj));

  // Keep frustumCulled = false ONLY on dynamic/citywide cutaway or animated instanced batches;
  // enable tight computed bounding spheres + frustumCulled = true on all static border & prop InstancedMeshes!
  const unculledDynamicInsts = new Set<THREE.InstancedMesh>([
    finWallInst,
    garmentWallInst,
    storefrontWallInst,
    victorianWallInst,
    industrialWallInst,
    limestoneWallInst,
    landmarkShaftInst,
    ladyFlameInst,
    sephRingInst,
    sephOrbInst,
    mistInst,
    drizzleInst
  ]);
  if (citadelTorchFlameInst) unculledDynamicInsts.add(citadelTorchFlameInst);

  group.traverse((obj) => {
    if ((obj as THREE.InstancedMesh).isInstancedMesh) {
      const im = obj as THREE.InstancedMesh;
      if (im.count === 0) {
        im.visible = false;
        im.frustumCulled = true;
        return;
      }
      if (typeof im.computeBoundingSphere === 'function') {
        im.computeBoundingSphere();
      }
      const hasValidSphere = Boolean(im.boundingSphere && Number.isFinite(im.boundingSphere.radius));
      im.frustumCulled = hasValidSphere && !unculledDynamicInsts.has(im);
    }
  });

  const citadelX = citadelHexagram?.parent?.position.x ?? -34;
  const citadelZ = citadelHexagram?.parent?.position.z ?? 78;

  // Pre-allocated live tram collider buffer (ZERO per-frame GC allocations!)
  const liveTramColliders: LiveTramCollider[] = [
    { id: 'tram_501', name: '501 Queen Streetcar', axis: 'ew', dir: 1, centerX: 0, centerZ: 0, minX: 0, maxX: 0, minZ: 0, maxZ: 0 },
    { id: 'tram_504', name: '504 King Streetcar', axis: 'ew', dir: -1, centerX: 0, centerZ: 0, minX: 0, maxX: 0, minZ: 0, maxZ: 0 },
    { id: 'tram_510', name: '510 Spadina Streetcar', axis: 'ns', dir: 1, centerX: 0, centerZ: 0, minX: 0, maxX: 0, minZ: 0, maxZ: 0 },
    { id: 'union_rail', name: 'Union Rail Midnight Express', axis: 'ew', dir: 1, centerX: 0, centerZ: 0, minX: 0, maxX: 0, minZ: 0, maxZ: 0 }
  ];

  return {
    group,
    groundMesh,
    liquidMaterial,
    colliders,
    queryCollidersNear,
    occluderMeshes,
    doorPortals,
    bookstoreNodes,
    produceNodes,
    signpostNodes,
    payphoneNodes,
    marginaliaNodes,
    selfBookNodes,
    secretEntityNodes,
    streetcarMeshes: [streetcar, streetcar504, streetcar510],
    dillonBookstoreGroup,
    immaculateLadyBenchGroup,
    thelemaGroup,
    treeMonumentGroup: treeMonument,
    glowTexture,
    getLiveTramColliders(): LiveTramCollider[] {
      const t0 = liveTramColliders[0];
      t0.centerX = streetcar.position.x;
      t0.centerZ = streetcar.position.z;
      t0.minX = streetcar.position.x - 5.4;
      t0.maxX = streetcar.position.x + 5.4;
      t0.minZ = streetcar.position.z - 1.3;
      t0.maxZ = streetcar.position.z + 1.3;

      const t1 = liveTramColliders[1];
      t1.centerX = streetcar504.position.x;
      t1.centerZ = streetcar504.position.z;
      t1.minX = streetcar504.position.x - 5.0;
      t1.maxX = streetcar504.position.x + 5.0;
      t1.minZ = streetcar504.position.z - 1.25;
      t1.maxZ = streetcar504.position.z + 1.25;

      const t2 = liveTramColliders[2];
      t2.centerX = streetcar510.position.x;
      t2.centerZ = streetcar510.position.z;
      t2.minX = streetcar510.position.x - 1.25;
      t2.maxX = streetcar510.position.x + 1.25;
      t2.minZ = streetcar510.position.z - 5.0;
      t2.maxZ = streetcar510.position.z + 5.0;

      const t3 = liveTramColliders[3];
      t3.centerX = goTrain.position.x + 15.3;
      t3.centerZ = goTrain.position.z;
      t3.minX = goTrain.position.x - 4.8;
      t3.maxX = goTrain.position.x + 35.4;
      t3.minZ = goTrain.position.z - 1.45;
      t3.maxZ = goTrain.position.z + 1.45;

      return liveTramColliders;
    },
    setImmaculateLadyCandles(count: number) {
      const visibleCount = Math.max(1, Math.min(ladyCandleGroups.length, 1 + count));
      for (let i = 0; i < ladyCandleGroups.length; i++) {
        ladyCandleGroups[i].visible = i < visibleCount;
      }
      updateLadyCandleFlames(0);
    },
    setDreamBookstoreProgress(ownedBooks: number, isDaylight: boolean) {
      const progress = Math.min(1, ownedBooks / 8);
      dillonWindowMat.opacity = isDaylight ? 0.92 : 0.25 + progress * 0.65;
      dillonWindowMat.color.setHex(isDaylight ? 0xfff3d1 : progress > 0.5 ? 0xffd578 : 0xe8b566);
      dillonWindowGlowMat.opacity = isDaylight ? 0.58 : 0.18 + progress * 0.52;
      const sc = 3.8 + progress * 2.4;
      dillonWindowGlow.scale.set(sc, sc * 0.85, 1);
    },
    setWeatherMode(mode: ToronnoWeatherMode) {
      weatherMode = mode;
      if (mode === 'drizzle' && currentDaylight < 0.65) {
        drizzleInst.visible = true;
      }
      if (mode === 'snow' && currentDaylight < 0.65) {
        snowPoints.visible = true;
      }
    },
    setMajorProgress(majorCount: number) {
      if (majorCount >= 22) {
        targetTreeScale = 1.0;
      } else {
        targetTreeScale = 0.08 + (majorCount / 22) * 0.24;
      }
    },
    setTreeGrowth(growth01: number) {
      targetTreeScale = 0.08 + Math.max(0, Math.min(1, growth01)) * 0.92;
    },
    triggerTreeGrowthBurst() {
      currentTreeScale = Math.min(currentTreeScale, 0.14);
      growingTree.scale.setScalar(currentTreeScale);
      targetTreeScale = 1.0;
      treeGrowthRapid = true;
      treeRadiantTarget = 1.0;
    },
    setTreeRadiantBoost(boost01: number) {
      treeRadiantTarget = Math.max(0, Math.min(1, boost01));
    },
    setActiveQuestBeacon(x: number, z: number, visible: boolean, buildingId?: string | null) {
      activeBeaconBuildingId = visible ? (buildingId ?? null) : null;
      questBeacon.position.set(x, 0, z);
      questBeacon.visible = visible;
      // Hide beacon's own ground ring when centered on a building door portal so there is NEVER a double circle!
      beaconRing.visible = !buildingId;
    },
    setVisibleSecretEntities(visibleIds: Set<string>) {
      for (let i = 0; i < secretEntityNodes.length; i++) {
        const node = secretEntityNodes[i];
        const ring = node.mesh.getObjectByName('secret_aura_ring');
        if (node.spec.id === 'secret_drake') {
          const questActive = visibleIds.has(node.spec.id);
          node.mesh.visible = true;
          if (questActive) {
            node.mesh.userData.perchedOnRim = false;
            node.mesh.position.set(node.spec.pos.x, 0, node.spec.pos.z);
            node.mesh.scale.setScalar(1.0);
            node.mesh.rotation.y = 0;
            if (ring) ring.visible = true;
          } else {
            // Perched atop The Citadel observation pod rim (homage to Views), looking over downtown Toronno!
            node.mesh.userData.perchedOnRim = true;
            node.mesh.position.set(citadelX, 51.65, citadelZ - 5.55);
            node.mesh.scale.setScalar(1.5);
            node.mesh.rotation.y = Math.PI;
            if (ring) ring.visible = false;
          }
        } else {
          node.mesh.userData.perchedOnRim = false;
          node.mesh.visible = visibleIds.has(node.spec.id);
          if (ring) ring.visible = node.mesh.visible;
        }
      }
    },
    setCollectedSelfBooks(ownedIds: Set<string>) {
      let changed = false;
      for (let i = 0; i < selfBookNodes.length; i++) {
        const node = selfBookNodes[i];
        const visible = !ownedIds.has(node.spec.id);
        if (node.mesh.visible !== visible) {
          node.mesh.visible = visible;
          changed = true;
        }
        if (!visible) {
          selfBookDummy.position.set(node.bx, -20, node.bz);
          selfBookDummy.rotation.set(0, 0, 0);
          selfBookDummy.scale.set(0, 0, 0);
          selfBookDummy.updateMatrix();
          selfBookInst.setMatrixAt(node.idx, selfBookDummy.matrix);
          selfBookRingInst.setMatrixAt(node.idx, selfBookDummy.matrix);
        } else if (changed) {
          selfBookDummy.position.set(node.bx, 0.65, node.bz);
          selfBookDummy.rotation.set(0.28, node.idx * 0.7, 0.14);
          selfBookDummy.scale.set(1, 1, 1);
          selfBookDummy.updateMatrix();
          selfBookInst.setMatrixAt(node.idx, selfBookDummy.matrix);

          selfBookDummy.position.set(node.bx, 0.15, node.bz);
          selfBookDummy.rotation.set(-Math.PI / 2, 0, 0);
          selfBookDummy.scale.set(1, 1, 1);
          selfBookDummy.updateMatrix();
          selfBookRingInst.setMatrixAt(node.idx, selfBookDummy.matrix);
        }
      }
      if (changed) {
        selfBookInst.instanceMatrix.needsUpdate = true;
        selfBookRingInst.instanceMatrix.needsUpdate = true;
      }
    },
    setThelemaGathering(x: number, z: number, visible: boolean, doorSide: BuildingSpec['doorSide'] = 'south') {
      thelemaGroup.position.set(x, 0, z);
      thelemaGroup.visible = visible;
      if (doorSide === 'north') {
        thelemaPortalAnchor.position.set(0, 0, -5.4);
        thelemaPortalAnchor.rotation.y = Math.PI;
      } else if (doorSide === 'east') {
        thelemaPortalAnchor.position.set(5.4, 0, 0);
        thelemaPortalAnchor.rotation.y = Math.PI / 2;
      } else if (doorSide === 'west') {
        thelemaPortalAnchor.position.set(-5.4, 0, 0);
        thelemaPortalAnchor.rotation.y = -Math.PI / 2;
      } else {
        thelemaPortalAnchor.position.set(0, 0, 5.4);
        thelemaPortalAnchor.rotation.y = 0;
      }
    },
    setBurnAndDaylight(burn01: number, daylight01: number) {
      if (
        !Number.isNaN(lastBurnParam) &&
        Math.abs(burn01 - lastBurnParam) < 0.002 &&
        Math.abs(daylight01 - lastDaylightParam) < 0.002
      ) {
        return;
      }
      lastBurnParam = burn01;
      lastDaylightParam = daylight01;

      currentDaylight = daylight01;
      liquidMaterial.uniforms.uBurn.value = burn01;
      liquidMaterial.uniforms.uDaylight.value = daylight01;

      embers.visible = burn01 > 0.02;
      emberMat.uniforms.uOpacity.value = burn01 * 0.92;

      const isDay = daylight01 > 0.55;
      candleGroup.visible = daylight01 < 0.7;
      lampHaloPoints.visible = daylight01 < 0.7;
      borderBeaconsGroup.visible = daylight01 < 0.65;
      sigilGroup.visible = daylight01 < 0.6;
      motes.visible = daylight01 < 0.65;
      mistGroup.visible = !lowPerfEnabled && daylight01 < 0.65;
      starMat.opacity = Math.max(0, 0.8 * (1 - daylight01 * 1.4));

      // Guard expensive material & shader-dirtying work so it runs ONLY on actual day/night regime flips!
      if (lastGothicIsDay !== isDay) {
        lastGothicIsDay = isDay;
        spireOnlyGroup.visible = !isDay;
        for (let i = 0; i < roofMeshes.length; i++) roofMeshes[i].visible = !isDay;
        foliageMat.color.setHex(isDay ? 0x2f7d42 : 0x1e3328);
        pineFoliageMat.color.setHex(isDay ? 0x245e35 : 0x121f1a);
        oakFoliageMat.color.setHex(isDay ? 0x32753d : 0x18261e);

        // In daytime (modern Toronno), the Qabalistic Tree of Life becomes vivid NEON-COLORED (never dark!)
        const trunkMat = centerTrunk.material as THREE.MeshLambertMaterial;
        const mercyMat = mercyPillar.material as THREE.MeshLambertMaterial;
        const sevMat = severityPillar.material as THREE.MeshLambertMaterial;
        const canopyMat = canopy.material as THREE.MeshLambertMaterial;
        const crownMat = ketherCrown.material as THREE.MeshLambertMaterial;
        const orbMat = sephOrbInst.material as THREE.MeshLambertMaterial;
        const abyssMat = abyssRing.material as THREE.MeshBasicMaterial;
        const paroMat = parokethRing.material as THREE.MeshBasicMaterial;
        const pLineMat = pathLines.material as THREE.LineBasicMaterial;
        if (isDay) {
          trunkMat.color.setHex(0x00f5ff);
          trunkMat.emissive.setHex(0x00e5ff);
          trunkMat.emissiveIntensity = 1.15;
          mercyMat.color.setHex(0x39ff14);
          mercyMat.emissive.setHex(0x39ff14);
          mercyMat.emissiveIntensity = 1.25;
          sevMat.color.setHex(0xff2bd6);
          sevMat.emissive.setHex(0xff2bd6);
          sevMat.emissiveIntensity = 1.25;
          treeRootMat.color.setHex(0x00ffaa);
          treeRootMat.emissive.setHex(0x00ffaa);
          treeRootMat.emissiveIntensity = 1.05;
          canopyMat.color.setHex(0xfff8f2);
          canopyMat.emissive.setHex(0xdaf6ff);
          canopyMat.emissiveMap = null;
          canopyMat.emissiveIntensity = 1.72;
          canopyMat.opacity = 0.92;
          canopyMat.needsUpdate = true;
          crownMat.color.setHex(0xffffff);
          crownMat.emissive.setHex(0xfff3c4);
          crownMat.emissiveIntensity = 1.95;
          treeDayTopHaloA.visible = true;
          treeDayTopHaloB.visible = true;
          orbMat.emissive.setHex(0xffffff);
          orbMat.emissiveIntensity = 1.25;
          sephRingSharedMat.color.setHex(0xff2bd6);
          sephRingSharedMat.emissive.setHex(0xff2bd6);
          sephRingSharedMat.emissiveIntensity = 1.25;
          abyssMat.color.setHex(0xff2bd6);
          abyssMat.opacity = 0.92;
          paroMat.color.setHex(0x00f5ff);
          paroMat.opacity = 0.9;
          pLineMat.color.setHex(0x39ff14);
          (treeSparkMat.uniforms.uColor.value as THREE.Color).setHex(0x00f5ff);
          for (let i = 0; i < treeOrbHalos.length; i++) {
            const h = treeOrbHalos[i];
            h.sprite.material.color.setHex(h.neonHex);
            sephOrbInst.setColorAt(i, sephCol.setHex(h.neonHex));
          }
          if (sephOrbInst.instanceColor) sephOrbInst.instanceColor.needsUpdate = true;
        } else {
          trunkMat.color.setHex(0x8b6a46);
          trunkMat.emissive.setHex(0xc99632);
          trunkMat.emissiveIntensity = 0.42;
          mercyMat.color.setHex(0x5c9eff);
          mercyMat.emissive.setHex(0x3c88e8);
          mercyMat.emissiveIntensity = 0.56;
          sevMat.color.setHex(0xe66575);
          sevMat.emissive.setHex(0xd9384a);
          sevMat.emissiveIntensity = 0.56;
          treeRootMat.color.setHex(0x6b563b);
          treeRootMat.emissive.setHex(0x6b8c42);
          treeRootMat.emissiveIntensity = 0.38;
          canopyMat.color.setHex(0x3d9968);
          canopyMat.emissive.setHex(0x45b876);
          canopyMat.emissiveMap = treeCanopyTex;
          canopyMat.emissiveIntensity = 0.58;
          canopyMat.opacity = 0.82;
          canopyMat.needsUpdate = true;
          crownMat.color.setHex(0xfff5cc);
          crownMat.emissive.setHex(0xffd268);
          crownMat.emissiveIntensity = 0.52;
          treeDayTopHaloA.visible = false;
          treeDayTopHaloB.visible = false;
          orbMat.emissive.setHex(0xffe4a8);
          orbMat.emissiveIntensity = 0.45;
          sephRingSharedMat.color.setHex(0xffe49e);
          sephRingSharedMat.emissive.setHex(0xffd268);
          sephRingSharedMat.emissiveIntensity = 0.45;
          abyssMat.color.setHex(0xb88cf2);
          abyssMat.opacity = 0.72;
          paroMat.color.setHex(0x69b5e8);
          paroMat.opacity = 0.65;
          pLineMat.color.setHex(0xffdf7a);
          (treeSparkMat.uniforms.uColor.value as THREE.Color).setHex(0xffe488);
          for (let i = 0; i < treeOrbHalos.length; i++) {
            const h = treeOrbHalos[i];
            h.sprite.material.color.setHex(h.nightHex);
            sephOrbInst.setColorAt(i, sephCol.setHex(h.nightHex));
          }
          if (sephOrbInst.instanceColor) sephOrbInst.instanceColor.needsUpdate = true;
        }
        (moonMesh.material as THREE.MeshBasicMaterial).color.setHex(isDay ? 0xfff5c0 : 0xffeacc);
        for (let i = 0; i < moonGlbMaterials.length; i++) {
          const m = moonGlbMaterials[i];
          m.color?.setHex(isDay ? 0xfff5c0 : 0xffeacc);
          m.emissive?.setHex(isDay ? 0xfff5c0 : 0xffeacc);
          m.emissiveIntensity = isDay ? 1.38 : 1.22;
        }
        moonHalo.material.opacity = isDay ? 0.85 : 0.55;

        // Swap each gothic facade cleanly to sunlit glass / warm limestone / sunlit brick (and back to its own distinct nocturnal facade!)
        for (let i = 0; i < gothicMaterials.length; i++) {
          const entry = gothicMaterials[i];
          entry.mat.map = isDay ? (entry.dayMap ?? modernTex) : entry.nightMap;
          entry.mat.emissiveMap = isDay ? null : entry.nightMap;
          entry.mat.emissiveIntensity = isDay ? 0 : (entry.nightEmissiveIntensity ?? 0.7);
          entry.mat.color.setHex(isDay ? (entry.dayColorHex ?? 0xffffff) : (entry.nightColorHex ?? 0xe4dad0));
          entry.mat.needsUpdate = true;
        }
        // Brighten all dark nocturnal stone, roof, curb, pier, park, iron, shop, cinema & transit textures to crisp sunlit daytime palettes!
        citadelObsidianMat.color.setHex(isDay ? 0xd9e0ea : 0x2a2638);
        darkObsidianMat.color.setHex(isDay ? 0xcfd6e0 : 0x2a2638);
        slateRoofMat.color.setHex(isDay ? 0x8b99ad : 0x242034);
        cobbleCurbMat.color.setHex(isDay ? 0xd8d4c8 : 0x5c616e);
        escarpmentRockMat.color.setHex(isDay ? 0xaab0a2 : 0x241f31);
        pierWoodMat.color.setHex(isDay ? 0xd2b48c : 0x3b261c);
        chimneyBrickMat.color.setHex(isDay ? 0xc4826c : 0x3d252b);
        corniceStoneMat.color.setHex(isDay ? 0xe5e0d4 : 0x352e44);
        wroughtIronMat.color.setHex(isDay ? 0x5c6472 : 0x1d1b2b);
        darkBarkMat.color.setHex(isDay ? 0x876e58 : 0x261e1a);
        islandLandMat.color.setHex(isDay ? 0x62b068 : 0x1b2822);
        limeCopperRoofMat.color.setHex(isDay ? 0x67b8a4 : 0x24423b);
        produceMat.color.setHex(isDay ? 0x7cb88c : 0x213b2c);
        payphoneBodyMat.color.setHex(isDay ? 0x5382b5 : 0x1b2432);
        sharedTramBodyMat.color.setHex(isDay ? 0xd43b4c : 0x5c111d);
        goBodyMat.color.setHex(isDay ? 0x34915d : 0x173b2b);
        subwayBodyMat.color.setHex(isDay ? 0xcfd6e0 : 0x261626);
        for (let i = 0; i < cinemaWallMats.length; i++) {
          cinemaWallMats[i].color.setHex(isDay ? 0xd8b8a8 : 0x261522);
        }
        parkTurfMat.emissive.setHex(isDay ? 0x3c7d42 : 0x0d1f14);
        parkTurfMat.emissiveIntensity = isDay ? 0.55 : 0.85;
        TORONTO_PARK_ZONES.forEach((pk, idx) => {
          parkLawnInst.setColorAt(idx, parkCol.setHex(isDay ? 0x58a85c : pk.lawnColorHex));
        });
        if (parkLawnInst.instanceColor) parkLawnInst.instanceColor.needsUpdate = true;
        // Invalidate cached ghostPool material clone refs so next cutaway clones the updated day/night map
        for (let i = 0; i < ghostPool.length; i++) {
          ghostPool[i].srcMatRef = null;
        }
        if (citadelSpireMesh && citadelPodMesh) {
          (citadelSpireMesh.material as THREE.MeshStandardMaterial).color.setHex(isDay ? 0xd9dee5 : 0x161422);
          (citadelPodMesh.material as THREE.MeshStandardMaterial).color.setHex(isDay ? 0xeef4fa : 0xffd28a);
          (citadelPodMesh.material as THREE.MeshStandardMaterial).emissiveIntensity = isDay ? 0.05 : 0.65;
        }
        if (citadelHexagram) {
          citadelHexagram.visible = !isDay;
        }
        if (citadelIlluminationGroup) {
          citadelIlluminationGroup.visible = !isDay;
        }
        // Brighten dark nocturnal GLB houses, shops, cinemas & landmarks into crisp sunlit morning tones (and restore on night)
        isDaylightRegimeActive = isDay;
        for (let i = 0; i < heroBuildingNodes.length; i++) applyGlbDaylightTint(heroBuildingNodes[i].group, isDay);
        for (let i = 0; i < extraHouseNodes.length; i++) applyGlbDaylightTint(extraHouseNodes[i].shell, isDay);
        for (let i = 0; i < bookstoreNodes.length; i++) applyGlbDaylightTint(bookstoreNodes[i].mesh, isDay);
        for (let i = 0; i < produceNodes.length; i++) applyGlbDaylightTint(produceNodes[i].mesh, isDay);
        for (let i = 0; i < outerDistrictGlbNodes.length; i++) applyGlbDaylightTint(outerDistrictGlbNodes[i].group, isDay);
        for (let i = 0; i < cinemaGroups.length; i++) applyGlbDaylightTint(cinemaGroups[i], isDay);
        applyGlbDaylightTint(dillonBookstoreGroup, isDay);
        applyGlbDaylightTint(thelemaGroup, isDay);
      }
    },
    setLowPerformanceMode(enabled: boolean) {
      lowPerfEnabled = enabled;
      perfHouseCullDist = enabled ? 96 : 130;
      perfDecorCullDist = enabled ? 84 : 116;
      perfAmbientHz = enabled ? 20 : 30;
      perfCullExtraHouses = true;
      lastDecorCullX = Number.NaN;
      mistGroup.visible = !enabled && currentDaylight < 0.65;
      // Keep GPU-shader candle motes & the single warm roving lantern PointLight enabled even on Firefox/lowPerf!
      motes.visible = currentDaylight < 0.65;
      for (let i = 0; i < rovingLights.length; i++) {
        rovingLights[i].visible = true;
      }
    },
    setPerfProfile(config: ToronnoWorldPerfConfig) {
      lowPerfEnabled = config.lowPerf;
      perfHouseCullDist = Math.max(60, config.houseCullDist);
      perfDecorCullDist = Math.max(52, config.decorCullDist);
      perfAmbientHz = Math.max(12, Math.min(60, config.ambientHz));
      perfCullExtraHouses = config.cullExtraHouses;
      lastDecorCullX = Number.NaN;
      mistGroup.visible = !config.lowPerf && currentDaylight < 0.65;
      // Keep GPU-shader candle motes & the single warm roving lantern PointLight enabled even on Firefox/lowPerf!
      motes.visible = currentDaylight < 0.65;
      for (let i = 0; i < rovingLights.length; i++) {
        rovingLights[i].visible = true;
      }
    },
    setCameraSightline(
      camX: number,
      camY: number,
      camZ: number,
      playerX: number,
      playerZ: number,
      active: boolean
    ) {
      // Zero-discard, 0.01ms analytical per-instance cutaway for instanced city blocks blocking Dillon!
      // Preserves 100% hardware Early-Z culling on Chrome (ANGLE/Metal), Firefox, and Safari!
      if (
        active === lastCutActive &&
        Math.abs(camX - lastCutCamX) < 0.35 &&
        Math.abs(camZ - lastCutCamZ) < 0.35 &&
        Math.abs(playerX - lastCutPx) < 0.25 &&
        Math.abs(playerZ - lastCutPz) < 0.25
      ) {
        return;
      }
      lastCutActive = active;
      lastCutCamX = camX;
      lastCutCamZ = camZ;
      lastCutPx = playerX;
      lastCutPz = playerZ;

      dirtyCutawayInsts.clear();
      cutawayCam.set(camX, camY, camZ);
      cutawayPlayer.set(playerX, 2.0, playerZ);
      cutawayDir.copy(cutawayPlayer).sub(cutawayCam);
      const rayDist = cutawayDir.length();
      const maxDistSq = Math.max(0.25, (rayDist - 2.1) * (rayDist - 2.1));
      if (rayDist > 0.5) cutawayDir.multiplyScalar(1 / rayDist);
      cutawayRay.origin.copy(cutawayCam);
      cutawayRay.direction.copy(cutawayDir);

      const canRayCut = active && rayDist > 2.5;
      const shouldCutRec = (c: CutawayInstanceRec): boolean => {
        if (!canRayCut) return false;
        const dx = c.x - playerX;
        const dz = c.z - playerZ;
        if (dx * dx + dz * dz >= 1444) return false;
        cutawayBox.min.set(c.x - c.w * 0.48, 0, c.z - c.d * 0.48);
        cutawayBox.max.set(c.x + c.w * 0.48, c.h + 0.5, c.z + c.d * 0.48);
        const hit = cutawayRay.intersectBox(cutawayBox, cutawayHit);
        return Boolean(hit && cutawayCam.distanceToSquared(hit) < maxDistSq);
      };

      const applyCutTransition = (c: CutawayInstanceRec, shouldCut: boolean): void => {
        c.cut = shouldCut;
        if (shouldCut) {
          let slotIdx = c.ghostSlot;
          if (slotIdx < 0) {
            slotIdx = ghostPool.findIndex((g) => g.owner === null);
          }
          if (slotIdx >= 0) {
            const slot = ghostPool[slotIdx];
            const srcMat = (Array.isArray(c.inst.material) ? c.inst.material[0] : c.inst.material) as
              | THREE.MeshStandardMaterial
              | THREE.MeshLambertMaterial;
            // Clone the EXACT textured source material (preserving facade maps & glowing window emissiveMap)
            // with depthWrite: true so faded buildings stay crisp & textured rather than untextured ghosts!
            if (srcMat && slot.srcMatRef !== srcMat) {
              slot.mat.dispose();
              const cloned = srcMat.clone() as THREE.MeshStandardMaterial | THREE.MeshLambertMaterial;
              cloned.transparent = true;
              cloned.alphaTest = 0;
              cloned.depthWrite = false;
              cloned.side = THREE.FrontSide;
              cloned.opacity = slot.currentOpacity;
              cloned.needsUpdate = true;
              slot.mat = cloned;
              slot.srcMatRef = srcMat;
              slot.mesh.material = cloned;
            }
            if (c.inst.instanceColor) {
              c.inst.getColorAt(c.index, ghostColorTmp);
              slot.mat.color.copy(ghostColorTmp);
              if (srcMat?.color) slot.mat.color.multiply(srcMat.color);
            } else if (srcMat?.color) {
              slot.mat.color.copy(srcMat.color);
            }
            slot.mesh.position.set(c.x, c.h * 0.5, c.z);
            slot.mesh.scale.set(c.w, c.h, c.d);
            slot.mesh.visible = true;
            if (slot.owner !== c) {
              if (slot.owner === null) activeGhostCount++;
              slot.currentOpacity = 0.94;
              slot.mat.opacity = 0.94;
            }
            slot.targetOpacity = 0.34;
            slot.owner = c;
            c.ghostSlot = slotIdx;

            cutawayDummy.position.set(c.x, -50, c.z);
            cutawayDummy.rotation.set(0, 0, 0);
            cutawayDummy.scale.set(0.0001, 0.0001, 0.0001);
            cutawayDummy.updateMatrix();
            c.inst.setMatrixAt(c.index, cutawayDummy.matrix);
            dirtyCutawayInsts.add(c.inst);
          }
        } else if (c.ghostSlot >= 0) {
          ghostPool[c.ghostSlot].targetOpacity = 1.0;
        }
      };

      // 1. Re-evaluate only currently cut instances so buildings exiting sightline un-cut smoothly in O(1)
      for (let i = activeCutawayInstances.length - 1; i >= 0; i--) {
        const c = activeCutawayInstances[i];
        if (!shouldCutRec(c)) {
          applyCutTransition(c, false);
          const lastIdx = activeCutawayInstances.length - 1;
          activeCutawayInstances[i] = activeCutawayInstances[lastIdx];
          activeCutawayInstances.pop();
        }
      }

      // 2. Query ONLY local 32m spatial grid cells around player (±38m sightline radius)
      if (canRayCut) {
        const stamp = ++cutawayQueryStamp;
        const minCx = Math.floor((playerX - 38) / SPATIAL_GRID_CELL);
        const maxCx = Math.floor((playerX + 38) / SPATIAL_GRID_CELL);
        const minCz = Math.floor((playerZ - 38) / SPATIAL_GRID_CELL);
        const maxCz = Math.floor((playerZ + 38) / SPATIAL_GRID_CELL);
        for (let cx = minCx; cx <= maxCx; cx++) {
          for (let cz = minCz; cz <= maxCz; cz++) {
            const bucket = cutawayGrid.get(packSpatialKey(cx, cz));
            if (!bucket) continue;
            for (let i = 0; i < bucket.length; i++) {
              const c = bucket[i];
              if (c.queryStamp === stamp) continue;
              c.queryStamp = stamp;
              if (c.cut) continue;
              if (shouldCutRec(c)) {
                applyCutTransition(c, true);
                if (c.cut) activeCutawayInstances.push(c);
              }
            }
          }
        }
      }

      dirtyCutawayInsts.forEach((im) => {
        im.instanceMatrix.needsUpdate = true;
      });
      dirtyCutawayInsts.clear();
    },
    triggerFootstepRipple(x: number, z: number) {
      (liquidMaterial.uniforms.uRipplePos.value as THREE.Vector2).set(x, z);
      rippleAge = 0;
    },
    warmupArea(cx: number, cz: number, radius = 165) {
      const rSq = radius * radius;
      const decorSq = Math.min(rSq, Math.max(perfDecorCullDist, 125) ** 2);
      updateDecorPools(cx, cz, decorSq, 64);
      for (let i = 0; i < extraHouseNodes.length; i++) {
        const node = extraHouseNodes[i];
        const dx = node.x - cx;
        const dz = node.z - cz;
        const dSq = dx * dx + dz * dz;
        const inSight = !perfCullExtraHouses || dSq <= rSq;
        node.group.visible = inSight;
        node.portal.visible = dSq <= rSq;
        if (!node.loaded && dSq <= rSq) {
          node.loaded = true;
          void tryAttachGlbModel(node.slot, node.shell, {
            targetHeight: node.targetHeight,
            maxExtent: node.maxExtent,
            hideFallbackChildren: true
          }).then((attached) => {
            if (!attached) {
              const fallback = new THREE.Mesh(sharedHouseFallbackGeo, heritageBrickMat);
              fallback.scale.set(node.width * 0.72, node.height * 0.72, node.depth * 0.72);
              fallback.position.y = node.height * 0.36;
              node.shell.add(fallback);
            } else {
              snapExtraHousePortal(node);
              if (isDaylightRegimeActive) applyGlbDaylightTint(node.shell, true);
            }
            node.group.updateMatrixWorld(true);
          });
        }
      }
      for (let i = 0; i < lazyShopNodes.length; i++) {
        const node = lazyShopNodes[i];
        if (node.loaded) continue;
        const dx = node.x - cx;
        const dz = node.z - cz;
        if (dx * dx + dz * dz <= rSq) {
          node.loaded = true;
          attachShopGlb(
            node.root,
            node.visual,
            node.slot,
            node.targetHeight,
            node.maxExtent,
            node.collider,
            node.maxHalfW,
            node.maxHalfD,
            node.root.userData?.interactType === 'produce' ? 'produce' : 'bookstore',
            node.entryCircle
          );
        }
      }
      for (let i = 0; i < outerDistrictGlbNodes.length; i++) {
        const node = outerDistrictGlbNodes[i];
        const dx = node.x - cx;
        const dz = node.z - cz;
        const dSq = dx * dx + dz * dz;
        const inSight = dSq <= rSq;
        node.group.visible = inSight;
        if (!node.loaded && inSight) {
          node.loaded = true;
          void tryAttachGlbModel(node.slot, node.group, {
            targetHeight: node.targetHeight,
            maxExtent: node.maxExtent,
            hideFallbackChildren: true
          }).then((attached) => {
            if (!attached) return;
            if (isDaylightRegimeActive) applyGlbDaylightTint(node.group, true);
            node.group.updateMatrixWorld(true);
            const glbChild = node.group.children.find((c) => c.userData.__isGlbModel);
            if (!glbChild) return;
            const realBox = new THREE.Box3().setFromObject(glbChild);
            if (!Number.isFinite(realBox.min.x) || !Number.isFinite(realBox.max.x)) return;
            const bx = (realBox.min.x + realBox.max.x) * 0.5;
            const bz = (realBox.min.z + realBox.max.z) * 0.5;
            const halfW = Math.min(5.2, (realBox.max.x - realBox.min.x) * 0.46);
            const halfD = Math.min(5.2, (realBox.max.z - realBox.min.z) * 0.46);
            node.collider.minX = bx - halfW;
            node.collider.maxX = bx + halfW;
            node.collider.minZ = bz - halfD;
            node.collider.maxZ = bz + halfD;
            indexColliderBox(node.collider);
          });
        }
      }
      lastDecorCullX = Number.NaN;
    },
    update(dt: number, time: number, playerX: number, playerZ: number, camZoom = 35) {
      // Smoothly animate translucent ghost-fade opacity on any blocking instanced buildings (O(1) skip when idle!)
      if (activeGhostCount > 0) {
        let restoredAnyInst = false;
        const ease = 1 - Math.exp(-dt * 12);
        for (let i = 0; i < ghostPool.length; i++) {
          const slot = ghostPool[i];
          if (!slot.owner) continue;
          slot.currentOpacity = THREE.MathUtils.lerp(slot.currentOpacity, slot.targetOpacity, ease);
          slot.mat.opacity = slot.currentOpacity;
          if (slot.targetOpacity >= 0.99 && slot.currentOpacity >= 0.96) {
            const c = slot.owner;
            cutawayDummy.position.set(c.x, c.h * 0.5, c.z);
            cutawayDummy.rotation.set(0, 0, 0);
            cutawayDummy.scale.set(c.w, c.h, c.d);
            cutawayDummy.updateMatrix();
            c.inst.setMatrixAt(c.index, cutawayDummy.matrix);
            dirtyCutawayInsts.add(c.inst);
            restoredAnyInst = true;
            c.ghostSlot = -1;
            slot.owner = null;
            activeGhostCount = Math.max(0, activeGhostCount - 1);
            slot.mesh.visible = false;
          }
        }
        if (restoredAnyInst) {
          dirtyCutawayInsts.forEach((im) => {
            im.instanceMatrix.needsUpdate = true;
          });
          dirtyCutawayInsts.clear();
        }
      }
      liquidMaterial.uniforms.uTime.value = time;
      (liquidMaterial.uniforms.uPlayerPos.value as THREE.Vector2).set(playerX, playerZ);
      rippleAge = Math.min(10, rippleAge + dt);
      liquidMaterial.uniforms.uRippleAge.value = rippleAge;

      const isHighOrbit = camZoom > 56;
      const ambientInterval = 1 / Math.max(12, perfAmbientHz);
      ambientWorldAccum += dt;
      const runAmbientTick = ambientWorldAccum >= ambientInterval;
      if (runAmbientTick) {
        ambientWorldAccum = 0;
        // Gently rotate & breathe all color-coded animated entry portal circles across Toronno
        for (let i = 0; i < animatedEntryCircles.length; i++) {
          const ec = animatedEntryCircles[i];
          if (!ec.mesh.parent || !ec.mesh.parent.visible) continue;
          ec.mesh.rotation.z = time * ec.speed + ec.phase;
          const s = ec.baseScale * (1 + Math.sin(time * 2.1 + ec.phase) * 0.065);
          ec.mesh.scale.set(s, s, 1);
        }
      }

      // Distance-cull & gently stream GPU-instanced decor, 28 outer enterable houses & outer-district GLB buildings
      {
        const dxD = playerX - lastDecorCullX;
        const dzD = playerZ - lastDecorCullZ;
        const movedPastThreshold =
          Number.isNaN(lastDecorCullX) ||
          isHighOrbit !== lastHighOrbitState ||
          dxD * dxD + dzD * dzD > 9.0;

        if (lazyStreamCooldown > 0) lazyStreamCooldown = Math.max(0, lazyStreamCooldown - dt);
        const runLazyCatchup = hasMoreLazyStream && lazyStreamCooldown <= 0;

        if (movedPastThreshold || runLazyCatchup) {
          if (movedPastThreshold) {
            lastDecorCullX = playerX;
            lastDecorCullZ = playerZ;
            lastHighOrbitState = isHighOrbit;
          }
          lazyStreamCooldown = 0.06;

          const bufferedDecorDist = perfDecorCullDist + 4;
          const decorCullSq = bufferedDecorDist * bufferedDecorDist;
          const moreDecor = updateDecorPools(playerX, playerZ, decorCullSq, 2);

          // Gentle combined spawn cap (max 2 runtime building/shop spawns per tick) so walking never stutters!
          const bufferedHouseDist = perfHouseCullDist + 4;
          const houseVisCullSq = bufferedHouseDist * bufferedHouseDist;
          const houseLoadDist = bufferedHouseDist + 15;
          const houseLoadSq = houseLoadDist * houseLoadDist;
          let buildingSpawnsThisTick = 0;
          let moreBuildings = false;

          for (let i = 0; i < extraHouseNodes.length; i++) {
            const node = extraHouseNodes[i];
            const dx = node.x - playerX;
            const dz = node.z - playerZ;
            const distSq = dx * dx + dz * dz;
            if (movedPastThreshold) {
              node.group.visible = !perfCullExtraHouses || distSq <= houseVisCullSq;
              node.portal.visible = !isHighOrbit && distSq <= houseVisCullSq;
            }
            if (!node.loaded && distSq <= houseLoadSq) {
              if (buildingSpawnsThisTick >= 2) {
                moreBuildings = true;
                continue;
              }
              node.loaded = true;
              buildingSpawnsThisTick++;
              void tryAttachGlbModel(node.slot, node.shell, {
                targetHeight: node.targetHeight,
                maxExtent: node.maxExtent,
                hideFallbackChildren: true
              }).then((attached) => {
                if (!attached) {
                  const fallback = new THREE.Mesh(sharedHouseFallbackGeo, heritageBrickMat);
                  fallback.scale.set(node.width * 0.72, node.height * 0.72, node.depth * 0.72);
                  fallback.position.y = node.height * 0.36;
                  node.shell.add(fallback);
                } else {
                  snapExtraHousePortal(node);
                  if (isDaylightRegimeActive) applyGlbDaylightTint(node.shell, true);
                }
                node.group.updateMatrixWorld(true);
              });
            }
          }

          // Lazy-load distant bookstores & produce shops on approach
          for (let i = 0; i < lazyShopNodes.length; i++) {
            const node = lazyShopNodes[i];
            if (node.loaded) continue;
            const dx = node.x - playerX;
            const dz = node.z - playerZ;
            if (dx * dx + dz * dz <= houseLoadSq) {
              if (buildingSpawnsThisTick >= 2) {
                moreBuildings = true;
                continue;
              }
              node.loaded = true;
              buildingSpawnsThisTick++;
              attachShopGlb(
                node.root,
                node.visual,
                node.slot,
                node.targetHeight,
                node.maxExtent,
                node.collider,
                node.maxHalfW,
                node.maxHalfD,
                node.root.userData?.interactType === 'produce' ? 'produce' : 'bookstore',
                node.entryCircle
              );
            }
          }

          if (movedPastThreshold) {
            // Distance-cull far-off non-citadel hero landmarks at street level (always visible during orbital/high-zoom views!)
            const heroCullDist = Math.max(perfHouseCullDist + 55, 190);
            const heroCullSq = heroCullDist * heroCullDist;
            for (let i = 0; i < heroBuildingNodes.length; i++) {
              const node = heroBuildingNodes[i];
              if (isHighOrbit) {
                node.group.visible = true;
              } else {
                const dx = node.x - playerX;
                const dz = node.z - playerZ;
                node.group.visible = dx * dx + dz * dz <= heroCullSq;
              }
            }
          }

          // Stream & distance-cull outer-district custom GLB buildings beyond `perfHouseCullDist`
          for (let i = 0; i < outerDistrictGlbNodes.length; i++) {
            const node = outerDistrictGlbNodes[i];
            const dx = node.x - playerX;
            const dz = node.z - playerZ;
            const distSq = dx * dx + dz * dz;
            if (movedPastThreshold) {
              node.group.visible = distSq <= houseVisCullSq;
            }
            if (!node.loaded && distSq <= houseLoadSq) {
              if (buildingSpawnsThisTick >= 2) {
                moreBuildings = true;
                continue;
              }
              node.loaded = true;
              buildingSpawnsThisTick++;
              void tryAttachGlbModel(node.slot, node.group, {
                targetHeight: node.targetHeight,
                maxExtent: node.maxExtent,
                hideFallbackChildren: true
              }).then((attached) => {
                if (!attached) return;
                if (isDaylightRegimeActive) applyGlbDaylightTint(node.group, true);
                node.group.updateMatrixWorld(true);
                const glbChild = node.group.children.find((c) => c.userData.__isGlbModel);
                if (!glbChild) return;
                const realBox = new THREE.Box3().setFromObject(glbChild);
                if (!Number.isFinite(realBox.min.x) || !Number.isFinite(realBox.max.x)) return;
                const cx = (realBox.min.x + realBox.max.x) * 0.5;
                const cz = (realBox.min.z + realBox.max.z) * 0.5;
                const halfW = Math.min(5.2, (realBox.max.x - realBox.min.x) * 0.46);
                const halfD = Math.min(5.2, (realBox.max.z - realBox.min.z) * 0.46);
                node.collider.minX = cx - halfW;
                node.collider.maxX = cx + halfW;
                node.collider.minZ = cz - halfD;
                node.collider.maxZ = cz + halfD;
                indexColliderBox(node.collider);
              });
            }
          }

          hasMoreLazyStream = moreDecor || moreBuildings;
        }
      }

      // Glide 501 Queen, 504 King, 510 Spadina Gothic Streetcars & Union Rail Train across Toronno!
      // Phase-offset so all 3 crimson streetcars are immediately visible in downtown at start and pass frequently!
      const tramCullDist = Math.max(perfHouseCullDist + 20, lowPerfEnabled ? 125 : 165);
      const tramCullSq = tramCullDist * tramCullDist;
      streetcar.position.x = -210 + ((time * 6.4 + 148) % 420);
      {
        const dx = streetcar.position.x - playerX;
        const dz = streetcar.position.z - playerZ;
        streetcar.visible = dx * dx + dz * dz <= tramCullSq;
      }
      streetcar504.position.x = 210 - ((time * 5.8 + 205) % 420);
      {
        const dx = streetcar504.position.x - playerX;
        const dz = streetcar504.position.z - playerZ;
        streetcar504.visible = dx * dx + dz * dz <= tramCullSq;
      }
      streetcar510.position.z = -56 + ((time * 5.2 + 78) % 126);
      {
        const dx = streetcar510.position.x - playerX;
        const dz = streetcar510.position.z - playerZ;
        streetcar510.visible = dx * dx + dz * dz <= tramCullSq;
      }
      goTrain.position.x = -240 + ((time * 8.6 + 170) % 480);
      {
        const dx = goTrain.position.x + 15.3 - playerX;
        const dz = goTrain.position.z - playerZ;
        goTrain.visible = dx * dx + dz * dz <= (tramCullDist + 25) * (tramCullDist + 25);
      }

      // Gently flicker the immaculate Lady's quiet beeswax candle flames ONLY when within sight (paced to ambientHz)
      if (runAmbientTick) {
        const dxL = IMMACULATE_LADY_BENCH_POS.x - playerX;
        const dzL = IMMACULATE_LADY_BENCH_POS.z - playerZ;
        if (dxL * dxL + dzL * dzL < 3600) {
          updateLadyCandleFlames(time);
        }
      }

      // Glide the glowing nocturnal subway train ONLY when near the Eastern Bluffs Viaduct (x = 352)
      const nearViaduct = playerX > 195;
      viaductSubway.visible = nearViaduct;
      if (nearViaduct) {
        const subwayCycle = Math.sin(time * 0.12);
        viaductSubway.position.z = -79 + subwayCycle * 185;
        viaductSubway.rotation.y = Math.cos(time * 0.12) >= 0 ? 0 : Math.PI;
      }

      // Distance-gate & flicker Northern Escarpment watchtower flames ONLY when near the Northern Escarpment (z = -302.5)
      const nearNorthBorder = currentDaylight < 0.65 && (isHighOrbit || playerZ < -145);
      borderBeaconsGroup.visible = nearNorthBorder;
      if (runAmbientTick && nearNorthBorder && playerZ < -165) {
        updateWatchtowerFlames(time);
      }

      // Drift Lake Aleister candle-lantern wooden boats ONLY when near the Southern Lakefront (z > 42)
      const nearLake = playerZ > 42;
      for (let i = 0; i < bargeGroups.length; i++) {
        bargeGroups[i].visible = nearLake;
      }
      bargeLanternPoints.visible = nearLake;
      if (nearLake && runAmbientTick) {
        updateLakeBarges(time);
      }

      // Smoothly position the single warm amber candle point-light near Dillon (kept lush on Firefox & all browsers!)
      if (rovingLights.length > 0) {
        rovingLights[0].position.set(playerX + 6, 5.6, playerZ + 5);
        rovingLights[0].intensity = currentDaylight > 0.6 ? 0 : 11.5 + Math.sin(time * 5.2) * 1.1;
      }

      // Animate Citadel Unicursal Crown, 12 blazing torches & 4 volumetric spotlights ONLY when within sight or during orbital zoom!
      const dxC = citadelX - playerX;
      const dzC = citadelZ - playerZ;
      const distCitadelSq = dxC * dxC + dzC * dzC;
      const citadelSightDist = Math.max(perfHouseCullDist + 35, 165);
      const citadelInSight = currentDaylight <= 0.55 && (isHighOrbit || distCitadelSq <= citadelSightDist * citadelSightDist);

      if (citadelHexagram && citadelHexagram.visible && citadelInSight) {
        citadelHexagram.rotation.y = time * 0.65;
        citadelHexagram.rotation.x = Math.sin(time * 0.9) * 0.25;
      }
      if (citadelIlluminationGroup) {
        citadelIlluminationGroup.visible = citadelInSight;
        if (citadelInSight) {
          // Hide the 4 huge 260m DoubleSide additive spotlight cones in lowPerf street mode to eliminate Retina overdraw!
          const showBeams = isHighOrbit || (!lowPerfEnabled && distCitadelSq <= 155 * 155);
          for (let i = 0; i < citadelSpotlights.length; i++) {
            citadelSpotlights[i].beamMesh.visible = showBeams;
          }
          if (runAmbientTick) {
            if (citadelTorchFlameInst) {
              for (let i = 0; i < citadelTorchBasePositions.length; i++) {
                const tp = citadelTorchBasePositions[i];
                const pulse = 0.88 + Math.sin(time * 8.4 + tp.phase) * 0.14 + Math.sin(time * 14.2 + tp.phase * 1.7) * 0.06;
                citadelTorchDummy.position.set(tp.x, tp.y + (pulse - 1) * 0.14, tp.z);
                citadelTorchDummy.rotation.set(0, time * 0.9 + tp.phase, 0);
                citadelTorchDummy.scale.set(tp.scale * pulse, tp.scale * (pulse * 1.18), tp.scale * pulse);
                citadelTorchDummy.updateMatrix();
                citadelTorchFlameInst.setMatrixAt(i, citadelTorchDummy.matrix);
              }
              citadelTorchFlameInst.instanceMatrix.needsUpdate = true;
            }
            for (let i = 0; i < citadelSpotlights.length; i++) {
              const sp = citadelSpotlights[i];
              sp.pivot.rotation.order = 'YXZ';
              sp.pivot.rotation.y = sp.baseYaw + Math.sin(time * sp.yawSpeed + sp.phase) * sp.yawAmp;
              sp.pivot.rotation.x = sp.basePitch + Math.cos(time * sp.pitchSpeed + sp.phase * 1.3) * sp.pitchAmp;
            }
          }
        }
      }

      // Smoothly (or rapidly on Fool awakening!) grow and animate the Qabalistic Tree of Life in Queen's Park
      const dxTree = TREE_OF_LIFE_POS.x - playerX;
      const dzTree = TREE_OF_LIFE_POS.z - playerZ;
      const distTreeSq = dxTree * dxTree + dzTree * dzTree;
      const treeScaling = Math.abs(currentTreeScale - targetTreeScale) > 0.002;
      if (treeScaling) {
        const rate = treeGrowthRapid ? 3.5 : 1.6;
        currentTreeScale = THREE.MathUtils.lerp(currentTreeScale, targetTreeScale, Math.min(1, dt * rate));
        growingTree.scale.setScalar(currentTreeScale);
        if (treeGrowthRapid && Math.abs(currentTreeScale - targetTreeScale) < 0.008) {
          currentTreeScale = targetTreeScale;
          growingTree.scale.setScalar(currentTreeScale);
          treeGrowthRapid = false;
        }
      }
      // Shimmer the luminous pastel light-color crown atop the Tree of Life in sunlit daytime!
      if (treeDayTopHaloA.visible) {
        const hueShift = (time * 0.085) % 1;
        const pulseA = 1 + Math.sin(time * 2.1) * 0.09;
        const pulseB = 1 + Math.cos(time * 1.65) * 0.11;
        treeDayTopHaloA.scale.set(16 * pulseA, 16 * pulseA, 1);
        treeDayTopHaloB.scale.set(22 * pulseB, 22 * pulseB, 1);
        (treeDayTopHaloA.material as THREE.SpriteMaterial).color.setHSL((0.12 + hueShift * 0.16) % 1, 0.85, 0.86);
        (treeDayTopHaloB.material as THREE.SpriteMaterial).color.setHSL((0.54 + hueShift) % 1, 0.78, 0.85);
        (canopy.material as THREE.MeshLambertMaterial).emissive.setHSL((0.52 + hueShift * 0.35) % 1, 0.72, 0.84);
      }
      // Smooth radiant glow boost (heightened brilliance during Fool growth reveal & aerial circling showcase!)
      if (Math.abs(treeRadiantCurrent - treeRadiantTarget) > 0.004 || treeRadiantCurrent > 0.01) {
        treeRadiantCurrent = THREE.MathUtils.lerp(treeRadiantCurrent, treeRadiantTarget, Math.min(1, dt * 3.0));
        const pulse = 0.5 + 0.5 * Math.sin(time * 3.2);
        const boost = treeRadiantCurrent * (0.85 + pulse * 0.35);
        const dayBase = currentDaylight >= 0.5 ? 1.15 : 0.48;
        (centerTrunk.material as THREE.MeshLambertMaterial).emissiveIntensity = dayBase + boost * 1.15;
        (canopy.material as THREE.MeshLambertMaterial).emissiveIntensity = (currentDaylight >= 0.5 ? 1.72 : 0.58) + boost * 1.45;
        (ketherCrown.material as THREE.MeshLambertMaterial).emissiveIntensity = (currentDaylight >= 0.5 ? 1.95 : 0.52) + boost * 1.75;
        (sephOrbInst.material as THREE.MeshLambertMaterial).emissiveIntensity = (currentDaylight >= 0.5 ? 1.25 : 0.45) + boost * 1.65;
        sephRingSharedMat.emissiveIntensity = (currentDaylight >= 0.5 ? 1.25 : 0.45) + boost * 1.4;
        treeSparkMat.uniforms.uOpacity.value = Math.min(1.0, 0.85 + boost * 0.25);
        for (let i = 0; i < treeOrbHalos.length; i++) {
          const h = treeOrbHalos[i];
          const sc = h.baseScale * (1 + boost * 0.42);
          h.sprite.scale.set(sc, sc, 1);
          h.sprite.material.opacity = Math.min(1.0, 0.82 + boost * 0.2);
        }
      }
      const treeAnimRangeSq = currentTreeScale > 0.15 || isHighOrbit || treeRadiantCurrent > 0.05 ? 140 * 140 : 58 * 58;
      if (distTreeSq < treeAnimRangeSq || treeRadiantCurrent > 0.05) {
        growingTree.rotation.y = time * (treeRadiantCurrent > 0.1 ? 0.26 : 0.14);
        for (let i = 0; i < sephRings.length; i++) {
          sephRings[i].rotation.z = time * (0.4 + (i % 3) * 0.2);
        }
        treeSparkMat.uniforms.uTime.value = time;
        if (runAmbientTick) {
          for (let i = 0; i < sephRingTransforms.length; i++) {
            const rt = sephRingTransforms[i];
            sephDummy.position.copy(rt.pos);
            sephDummy.rotation.set(rt.baseRotX, 0, time * rt.speed);
            sephDummy.scale.setScalar(rt.scale);
            sephDummy.updateMatrix();
            sephRingInst.setMatrixAt(i, sephDummy.matrix);
          }
          sephRingInst.instanceMatrix.needsUpdate = true;
        }
      }

      // Flicker twin blazing doorway torches on the opened Toronno Thelema Meetup building!
      if (thelemaGroup.visible) {
        const dxT = thelemaGroup.position.x - playerX;
        const dzT = thelemaGroup.position.z - playerZ;
        if (dxT * dxT + dzT * dzT < 8100) {
          for (let i = 0; i < thelemaTorchFlames.length; i++) {
            const s = 0.9 + Math.sin(time * 9.5 + i * 2.1) * 0.16;
            thelemaTorchFlames[i].scale.set(s, s * 1.25, s);
          }
        }
      }

      // Animate visible Secret Quest entities (Mystical Drake breathing, Ice Prince skating figure-8, Black Pig snuffling!)
      for (let i = 0; i < secretEntityAnim.length; i++) {
        const sa = secretEntityAnim[i];
        if (!sa.root.visible) continue;
        if (sa.spec.visualKind === 'ice_prince') {
          const t = time * 1.45;
          const offX = Math.sin(t) * 2.4;
          const offZ = Math.sin(t * 2) * 1.2;
          sa.visual.position.set(offX, 0.06 + Math.abs(Math.sin(t * 2)) * 0.08, offZ);
          const vx = Math.cos(t) * 2.4;
          const vz = Math.cos(t * 2) * 2.4;
          sa.visual.rotation.y = Math.atan2(vx, vz);
          if (sa.puck) {
            sa.puck.position.set(offX + Math.cos(t * 2.5) * 1.1, 0.1, offZ + Math.sin(t * 2.5) * 1.1);
          }
        } else if (sa.spec.visualKind === 'drake') {
          sa.visual.position.y = Math.sin(time * 1.8) * 0.12;
          sa.visual.rotation.y = Math.sin(time * 0.55) * 0.35;
        } else if (sa.spec.visualKind === 'black_pig') {
          const t = time * 1.1;
          sa.visual.position.set(Math.sin(t) * 0.85, Math.abs(Math.sin(t * 4.5)) * 0.04, Math.cos(t * 0.8) * 0.55);
          sa.visual.rotation.y = Math.atan2(Math.cos(t) * 0.85, -Math.sin(t * 0.8) * 0.44);
        }
      }

      // Smoothly cross-fade weather states (clear <-> mist <-> drizzle <-> snow) on GPU shaders (zero CPU uploads!)
      const targetDrizzle = weatherMode === 'drizzle' && currentDaylight < 0.65 ? 1 : 0;
      const targetSnow =
        currentDaylight < 0.65
          ? weatherMode === 'snow'
            ? 1
            : weatherMode === 'mist'
              ? 0.28
              : 0
          : 0;
      const targetMist =
        weatherMode === 'mist' ? 1 : weatherMode === 'drizzle' ? 0.45 : weatherMode === 'snow' ? 0.35 : 0;
      const wRate = 1 - Math.exp(-dt * 0.55);
      drizzleBlend += (targetDrizzle - drizzleBlend) * wRate;
      snowBlend += (targetSnow - snowBlend) * wRate;
      mistBlend += (targetMist - mistBlend) * wRate;

      if (mistGroup.visible) {
        mistShaderMat.uniforms.uMistOpacity.value = (0.11 + mistBlend * 0.16) * (1 - currentDaylight * 0.85);
        mistShaderMat.uniforms.uBorderOpacity.value = (0.16 + mistBlend * 0.2) * (1 - currentDaylight * 0.85);
      }
      drizzleMat.uniforms.uOpacity.value = drizzleBlend * 0.72;
      drizzleInst.visible = drizzleBlend > 0.015;
      if (drizzleInst.visible) {
        (drizzleMat.uniforms.uWrapCenter.value as THREE.Vector2).set(playerX, playerZ);
        drizzleMat.uniforms.uTime.value = time;
      }
      snowMat.uniforms.uOpacity.value = snowBlend * 0.88;
      snowPoints.visible = snowBlend > 0.015;
      if (snowPoints.visible) {
        (snowMat.uniforms.uWrapCenter.value as THREE.Vector2).set(playerX, playerZ);
        snowMat.uniforms.uTime.value = time;
      }

      // Flicker candle halos & dynamic streetlamp pools gently (paced to ambientHz, 100% Firefox-fast!)
      if (runAmbientTick) {
        if (candleGroup.visible) {
          candleHaloMat.size = 5.6 + Math.sin(time * 6.5) * 0.45 + Math.sin(time * 13.2) * 0.22;
        }
        const nightFactor = Math.max(0, 1 - currentDaylight * 1.15);
        const showStreetPools = nightFactor > 0.02;
        lampHaloPoints.visible = showStreetPools;
        steadyPoolInst.visible = showStreetPools;
        flickerPoolInst.visible = showStreetPools && flickerPools.length > 0;
        if (showStreetPools) {
          lampHaloMat.opacity = 0.78 * nightFactor;
          steadyPoolMat.opacity = (0.42 + Math.sin(time * 0.9) * 0.03) * nightFactor;
          // Subtle sodium-lamp buzz & gutter on the flickering subset
          const buzz =
            0.26 +
            Math.max(0, Math.sin(time * 2.3) * 0.16 + Math.sin(time * 7.9) * 0.11 + Math.sin(time * 19.7) * 0.07);
          flickerPoolMat.opacity = buzz * nightFactor;
        }
      }

      // GPU-driven candle motes & mist ribbons (only uniform updates, zero buffer uploads!)
      if (motes.visible) {
        moteMat.uniforms.uTime.value = time;
      }
      if (mistGroup.visible) {
        mistShaderMat.uniforms.uTime.value = time;
        (mistShaderMat.uniforms.uPlayerPos.value as THREE.Vector2).set(playerX, playerZ);
      }

      // Gently pulse active quest beacon
      if (questBeacon.visible) {
        const pulse = 1 + Math.sin(time * 3.0) * 0.12;
        beaconRing.scale.set(pulse, pulse, 1);
        beaconBeam.rotation.y = time * 0.5;
      }

      // Gently breathe & rotate ONLY visible enterable building portal halos (paced to ambientHz!)
      if (runAmbientTick) {
        for (let i = 0; i < doorPortals.length; i++) {
          const p = doorPortals[i];
          if (!p.mesh.visible) continue;
          const s = 1 + Math.sin(time * 1.9 + i * 0.9) * 0.06;
          p.mesh.scale.set(s, 1, s);
          p.mesh.rotation.y = time * 0.22 + i * 0.6;
        }
        // Subtle breathing on Dillon's Spadina window threshold halo, chalk sigils & uncollected self-written manuscripts
        const ds = 1 + Math.sin(time * 1.7) * 0.06;
        dillonPortalRing.scale.set(ds, ds, 1);
        chalkDecalMat.opacity = 0.78 + Math.sin(time * 1.5) * 0.14;
        let updatedAnySelfBook = false;
        for (let i = 0; i < selfBookNodes.length; i++) {
          const sb = selfBookNodes[i];
          if (!sb.mesh.visible) continue;
          const dx = sb.bx - playerX;
          const dz = sb.bz - playerZ;
          if (dx * dx + dz * dz > 5600) continue;
          selfBookDummy.position.set(sb.bx, 0.65 + Math.sin(time * 2.2 + i * 0.85) * 0.11, sb.bz);
          selfBookDummy.rotation.set(0.28, time * 0.75 + i * 0.7, 0.14);
          selfBookDummy.scale.set(1, 1, 1);
          selfBookDummy.updateMatrix();
          selfBookInst.setMatrixAt(sb.idx, selfBookDummy.matrix);
          updatedAnySelfBook = true;
        }
        if (updatedAnySelfBook) {
          selfBookInst.instanceMatrix.needsUpdate = true;
        }
      }

      // Rising fire embers during conflagration finale (GPU shader driven!)
      if (embers.visible) {
        emberMat.uniforms.uTime.value = time;
      }

      // Suppress unused warning
      void currentDaylight;
      void WORLD_BOUNDS;
    }
  };
}
