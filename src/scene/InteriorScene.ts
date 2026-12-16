import {assignLightUV, roomLightMap, type Sconce} from './RoomLightMap';
import { roomSurround } from './RoomSurround';
import { carvedHearth } from './Hearth';
import { portraits, portraitsFor } from '../data/crowleyGallery';
import { ContactShadows } from './ContactShadows';
import { bakeSurfaceLight, bakeFurnitureOcclusion } from './SurfaceLight';
import {cinemaMarquee} from './CinemaMarquee';
import { waxFlame, flameStrength } from './Candlelight';
import { furnishKennel } from './GuitarKennel';
import { furnishCave } from './ManCave';
import { furnishHempShop } from './HempShop';
import {makeActor, type GothicActor} from './GothicActor';
import * as THREE from 'three';
import { createRoseWindowTexture, createArcaneSigilTexture, createExitBandTexture, type ArcaneSigilKind } from './ArcaneTextures';
import {
  createCrowleyFloorSigilTexture,
  getCrowleyFloorSigilIdByIndex
} from './CrowleyFloorSigils';
import { createAmbientCGMaterial, createFastAmbientCGLambert, type AmbientCGAssetId } from './PbrMaterials';
import { createCollectibleMesh, createNpcMesh, type NpcMeshEntry, type WorldCollectibleMesh } from './Characters';
import { batchStaticSubtreeByMaterial, freezeStaticMatrices } from './MeshBatcher';
import { tryAttachGlbModel as attachModel, unregisterModelMixersInSubtree, type ModelSlotId } from './ModelRegistry';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BUILDING_INTERIOR_PROFILES } from '../data/interiorProfiles';
import { getIndoorResidentsForBuilding } from '../data/indoorResidents';
import { getSalonNpcsForBuilding } from '../data/crowleySalonNpcs';
import { PRODUCE_SHOPS, THELEMA_ACOLYTES } from '../data/shopsAndEvents';
import { BOOKSTORE_CHARACTERS } from '../data/bookstoreExpanded';
import type { CinemaCartoonReel, CinemaDirectorSpec } from '../data/cinemaDirectors';
import type { BuildingSpec, CollectibleItem, NpcSpec } from '../types/game';

import {dressFurniture,furnishing,isFurniture,wovenRug} from './InteriorFurniture';

export interface InteriorThelemaWizard {
  name: string;
  group: THREE.Group;
  x: number;
  z: number;
  phase: number;
}

export interface InteriorShopStation {
  id: string;
  x: number;
  y: number;
  z: number;
  label: string;
  sub: string;
  accent: string;
  shopKind: 'bookstore' | 'produce' | 'hemp' | 'kennel' | 'cave';
  shopId: string;
  tab: string;
  forceTomato?: boolean;
  group: THREE.Group;
}

export interface InteriorCinemaDirector {
  director: CinemaDirectorSpec;
  reel: CinemaCartoonReel;
  group: THREE.Group;
  x: number;
  z: number;
}

export interface InteriorHandle {
  shelfTargets: THREE.Object3D[];
  portraitFrames: THREE.Group[];
  furnitureShadows: THREE.InstancedMesh;
  group: THREE.Group;
  building: BuildingSpec;
  floorMesh: THREE.Mesh;
  npcs: NpcMeshEntry[];
  thelemaWizards?: InteriorThelemaWizard[];
  shopStations?: InteriorShopStation[];
  cinemaDirector?: InteriorCinemaDirector;
  collectibles: WorldCollectibleMesh[];
  altarMesh: THREE.Group;
  exitPortal: THREE.Group;
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  update: (dt: number, time: number) => void;
  dispose: () => void;
}

type InteriorTheme = BuildingSpec['interiorTheme'];

interface ThemePalette {
  floorAsset: AmbientCGAssetId;
  floorTint: number;
  floorRoughness: number;
  wallAsset: AmbientCGAssetId;
  wallTint: number;
  daisAsset: AmbientCGAssetId;
  daisTint: number;
  wainscotTint: number;
  trimTint: number;
  sigilKind: ArcaneSigilKind;
}

const THEME_PALETTES: Record<InteriorTheme, ThemePalette> = {
  sweatshop: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x523f31,
    floorRoughness: 0.78,
    wallAsset: 'Bricks075A',
    wallTint: 0x4d2828,
    daisAsset: 'Planks021',
    daisTint: 0x573f2f,
    wainscotTint: 0x261a16,
    trimTint: 0x2b1c17,
    sigilKind: 'hexagram'
  },
  citadel: {
    floorAsset: 'Marble012',
    floorTint: 0x35374d,
    floorRoughness: 0.36,
    wallAsset: 'Rock030',
    wallTint: 0x252438,
    daisAsset: 'Marble012',
    daisTint: 0x8f8799,
    wainscotTint: 0x191826,
    trimTint: 0x3c3452,
    sigilKind: 'abrahadabra'
  },
  crypt: {
    floorAsset: 'PavingStones138',
    floorTint: 0x343e52,
    floorRoughness: 0.76,
    wallAsset: 'Rock030',
    wallTint: 0x293040,
    daisAsset: 'PavingStones138',
    daisTint: 0x48546b,
    wainscotTint: 0x1c222e,
    trimTint: 0x364154,
    sigilKind: 'hexagram'
  },
  court: {
    floorAsset: 'Marble012',
    floorTint: 0x4d5e55,
    floorRoughness: 0.42,
    wallAsset: 'Bricks059',
    wallTint: 0x3b4047,
    daisAsset: 'Marble012',
    daisTint: 0xc2bcb0,
    wainscotTint: 0x2e211a,
    trimTint: 0x54595f,
    sigilKind: 'hexagram'
  },
  salon: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x5c362e,
    floorRoughness: 0.56,
    wallAsset: 'Bricks075A',
    wallTint: 0x4a202a,
    daisAsset: 'Planks021',
    daisTint: 0x522927,
    wainscotTint: 0x291217,
    trimTint: 0x4a1f28,
    sigilKind: 'babalon'
  },
  shop: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x634a34,
    floorRoughness: 0.72,
    wallAsset: 'Bricks075A',
    wallTint: 0x4e2d24,
    daisAsset: 'Planks021',
    daisTint: 0x664932,
    wainscotTint: 0x2d1d15,
    trimTint: 0x4a3424,
    sigilKind: 'hexagram'
  },
  crucible: {
    floorAsset: 'PavingStones138',
    floorTint: 0x463a37,
    floorRoughness: 0.82,
    wallAsset: 'Bricks075A',
    wallTint: 0x4f2620,
    daisAsset: 'PavingStones138',
    daisTint: 0x594540,
    wainscotTint: 0x241714,
    trimTint: 0x3d2a25,
    sigilKind: 'hexagram'
  },
  cistern: {
    floorAsset: 'PavingStones138',
    floorTint: 0x34435a,
    floorRoughness: 0.58,
    wallAsset: 'Rock035',
    wallTint: 0x2c394d,
    daisAsset: 'PavingStones138',
    daisTint: 0x475c78,
    wainscotTint: 0x1c2838,
    trimTint: 0x384b63,
    sigilKind: 'hexagram'
  },
  nave: {
    floorAsset: 'Marble012',
    floorTint: 0x403b4a,
    floorRoughness: 0.45,
    wallAsset: 'Bricks059',
    wallTint: 0x322d3d,
    daisAsset: 'Marble012',
    daisTint: 0xa69b8a,
    wainscotTint: 0x241b1e,
    trimTint: 0x453d54,
    sigilKind: 'tree'
  },
  glasshouse: {
    floorAsset: 'PavingStones070',
    floorTint: 0x3c4d42,
    floorRoughness: 0.74,
    wallAsset: 'Bricks059',
    wallTint: 0x2d3d35,
    daisAsset: 'PavingStones138',
    daisTint: 0x4e6355,
    wainscotTint: 0x223027,
    trimTint: 0x2e4237,
    sigilKind: 'hexagram'
  },
  bastion: {
    floorAsset: 'PavingStones138',
    floorTint: 0x3e3542,
    floorRoughness: 0.78,
    wallAsset: 'Bricks059',
    wallTint: 0x342a38,
    daisAsset: 'PavingStones138',
    daisTint: 0x524557,
    wainscotTint: 0x211924,
    trimTint: 0x3e3242,
    sigilKind: 'hexagram'
  },
  vault: {
    floorAsset: 'PavingStones138',
    floorTint: 0x312d45,
    floorRoughness: 0.62,
    wallAsset: 'Rock030',
    wallTint: 0x26213b,
    daisAsset: 'PavingStones138',
    daisTint: 0x484066,
    wainscotTint: 0x1a1629,
    trimTint: 0x393154,
    sigilKind: 'eye_of_horus'
  },
  cloister: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x5c4230,
    floorRoughness: 0.68,
    wallAsset: 'Bricks059',
    wallTint: 0x3c3540,
    daisAsset: 'Planks021',
    daisTint: 0x634832,
    wainscotTint: 0x2d1f16,
    trimTint: 0x473e4d,
    sigilKind: 'tree'
  },
  chapel: {
    floorAsset: 'Marble012',
    floorTint: 0x594d45,
    floorRoughness: 0.44,
    wallAsset: 'Bricks059',
    wallTint: 0x3c343d,
    daisAsset: 'Marble012',
    daisTint: 0xd1c3ab,
    wainscotTint: 0x2b201c,
    trimTint: 0x4e424f,
    sigilKind: 'magnetism'
  },
  thelema_hall: {
    floorAsset: 'PavingStones138',
    floorTint: 0x2c1b22,
    floorRoughness: 0.72,
    wallAsset: 'Rock030',
    wallTint: 0x26141a,
    daisAsset: 'Marble012',
    daisTint: 0x6b2832,
    wainscotTint: 0x1c0d12,
    trimTint: 0x5c2c24,
    sigilKind: 'abrahadabra'
  },
  dillon_shop: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x99704a,
    floorRoughness: 0.52,
    wallAsset: 'Bricks059',
    wallTint: 0xa88f74,
    daisAsset: 'Planks021',
    daisTint: 0xa67c52,
    wainscotTint: 0x5c4028,
    trimTint: 0x735236,
    sigilKind: 'tree'
  },
  parlour: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x7a573d,
    floorRoughness: 0.48,
    wallAsset: 'Bricks059',
    wallTint: 0x6b5346,
    daisAsset: 'Planks021',
    daisTint: 0x6e4f38,
    wainscotTint: 0x3f291c,
    trimTint: 0x5e412f,
    sigilKind: 'tree'
  },
  bookstore_shop: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x6b4b32,
    floorRoughness: 0.56,
    wallAsset: 'Bricks059',
    wallTint: 0x5e3c2e,
    daisAsset: 'Planks021',
    daisTint: 0x6e4f34,
    wainscotTint: 0x382317,
    trimTint: 0x593924,
    sigilKind: 'tree'
  },
  produce_shop: {
    floorAsset: 'Planks021',
    floorTint: 0x5c4832,
    floorRoughness: 0.64,
    wallAsset: 'Bricks075A',
    wallTint: 0x3d4a3a,
    daisAsset: 'WoodFloor040',
    daisTint: 0x4f402e,
    wainscotTint: 0x263022,
    trimTint: 0x4b5c42,
    sigilKind: 'hexagram'
  },
  cinema: {
    floorAsset: 'WoodFloor040',
    floorTint: 0x2b1118,
    floorRoughness: 0.86,
    wallAsset: 'Bricks059',
    wallTint: 0x16101c,
    daisAsset: 'WoodFloor040',
    daisTint: 0x241016,
    wainscotTint: 0x140a10,
    trimTint: 0x3d1a26,
    sigilKind: 'hexagram'
  }
};

interface InteriorPropSpec {
  slot: ModelSlotId;
  targetHeight: number;
  maxExtent: number;
  tall: boolean;
}

interface InteriorPropAnchor {
  x: number;
  z: number;
  rotY: number;
  allowTall: boolean;
}

const RANDOM_INTERIOR_TALL_PROPS: InteriorPropSpec[] = [
  { slot: 'interior_prop_bookshelf', targetHeight: 3.1, maxExtent: 3.4, tall: true },
  { slot: 'interior_prop_cabinet', targetHeight: 2.95, maxExtent: 3.2, tall: true },
  { slot: 'interior_prop_clock', targetHeight: 2.85, maxExtent: 2.9, tall: true },
];

const RANDOM_INTERIOR_FLOOR_PROPS: InteriorPropSpec[] = [
  { slot: 'interior_prop_armchair', targetHeight: 1.45, maxExtent: 1.7, tall: false },
  { slot: 'interior_prop_settee', targetHeight: 1.35, maxExtent: 2.6, tall: false },
  { slot: 'interior_prop_table', targetHeight: 1.12, maxExtent: 2.2, tall: false },
  { slot: 'interior_prop_chest', targetHeight: 0.92, maxExtent: 1.65, tall: false },
  { slot: 'interior_prop_lectern', targetHeight: 1.55, maxExtent: 1.4, tall: false },
];

/**
 * Per-theme verified wall/corner anchor spots that keep center floor, altar, NPCs,
 * collectibles, exit portal, and bespoke theme architecture completely clear of overlap.
 * Tall pieces are restricted to back/side walls so the open south isometric camera stays unobstructed.
 */
const THEME_PROP_ANCHORS: Record<InteriorTheme, InteriorPropAnchor[]> = {
  sweatshop: [
    { x: -5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: -9.8, z: 6.7, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.7, rotY: -Math.PI * 0.62, allowTall: false },
    { x: -5.4, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
    { x: 5.4, z: 7.7, rotY: -Math.PI * 0.85, allowTall: false },
  ],
  citadel: [
    { x: -9.8, z: -8.25, rotY: Math.PI * 0.22, allowTall: true },
    { x: 9.8, z: -8.25, rotY: -Math.PI * 0.22, allowTall: true },
    { x: -10.2, z: -1.7, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: -1.7, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -9.8, z: 5.9, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 5.9, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  cloister: [
    { x: -3.6, z: -8.55, rotY: 0, allowTall: false },
    { x: 3.6, z: -8.55, rotY: 0, allowTall: false },
    { x: 9.6, z: 5.4, rotY: -Math.PI * 0.58, allowTall: true },
    { x: -9.6, z: 6.9, rotY: Math.PI * 0.65, allowTall: false },
    { x: -5.3, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
    { x: 5.3, z: 7.7, rotY: -Math.PI * 0.85, allowTall: false },
  ],
  vault: [
    { x: -5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: -10.2, z: -1.6, rotY: Math.PI * 0.5, allowTall: false },
    { x: 10.2, z: -1.6, rotY: -Math.PI * 0.5, allowTall: false },
    { x: -5.5, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
    { x: 5.5, z: 7.7, rotY: -Math.PI * 0.85, allowTall: false },
  ],
  crucible: [
    { x: -5.3, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.3, z: -8.55, rotY: 0, allowTall: true },
    { x: 10.2, z: -0.9, rotY: -Math.PI * 0.5, allowTall: true },
    { x: 10.0, z: 5.2, rotY: -Math.PI * 0.6, allowTall: false },
    { x: -9.8, z: 6.7, rotY: Math.PI * 0.65, allowTall: false },
    { x: -5.4, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
  ],
  salon: [
    { x: -5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: 6.4, z: -8.55, rotY: 0, allowTall: false },
    { x: -10.2, z: -1.5, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: -1.5, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -5.5, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
    { x: 5.5, z: 7.7, rotY: -Math.PI * 0.85, allowTall: false },
  ],
  court: [
    { x: -5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: -9.8, z: 6.7, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.7, rotY: -Math.PI * 0.62, allowTall: false },
    { x: -5.4, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
    { x: 5.4, z: 7.7, rotY: -Math.PI * 0.85, allowTall: false },
  ],
  glasshouse: [
    { x: -5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: -9.8, z: -8.25, rotY: Math.PI * 0.22, allowTall: true },
    { x: 9.8, z: -8.25, rotY: -Math.PI * 0.22, allowTall: true },
    { x: -9.8, z: 6.7, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.7, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  cistern: [
    { x: -5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.6, z: -8.55, rotY: 0, allowTall: true },
    { x: -10.2, z: -1.1, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: -1.1, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -9.8, z: 6.6, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.6, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  nave: [
    { x: -6.9, z: -8.55, rotY: 0, allowTall: true },
    { x: 6.9, z: -8.55, rotY: 0, allowTall: true },
    { x: -10.2, z: -2.6, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: -2.6, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -9.8, z: 6.8, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.8, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  chapel: [
    { x: -5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: -10.2, z: -2.2, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: -2.2, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -9.8, z: 6.8, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.8, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  bastion: [
    { x: -6.0, z: -8.55, rotY: 0, allowTall: true },
    { x: 6.0, z: -8.55, rotY: 0, allowTall: true },
    { x: -10.2, z: 3.3, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: 3.3, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -9.8, z: 6.8, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.8, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  crypt: [
    { x: -5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: -10.2, z: 3.0, rotY: Math.PI * 0.5, allowTall: true },
    { x: 10.2, z: 3.0, rotY: -Math.PI * 0.5, allowTall: true },
    { x: -9.8, z: 6.8, rotY: Math.PI * 0.62, allowTall: false },
    { x: 9.8, z: 6.8, rotY: -Math.PI * 0.62, allowTall: false },
  ],
  shop: [
    { x: -5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: 5.8, z: -8.55, rotY: 0, allowTall: true },
    { x: -9.9, z: 5.8, rotY: Math.PI * 0.6, allowTall: false },
    { x: 9.9, z: 5.8, rotY: -Math.PI * 0.6, allowTall: false },
    { x: -5.4, z: 7.7, rotY: Math.PI * 0.85, allowTall: false },
    { x: 5.4, z: 7.7, rotY: -Math.PI * 0.85, allowTall: false },
  ],
  thelema_hall: [
    { x: -6.4, z: -8.4, rotY: 0, allowTall: true },
    { x: 6.4, z: -8.4, rotY: 0, allowTall: true },
    { x: -9.8, z: 5.9, rotY: Math.PI * 0.6, allowTall: false },
    { x: 9.8, z: 5.9, rotY: -Math.PI * 0.6, allowTall: false },
  ],
  dillon_shop: [], // Bespoke furniture occupies these anchors.
  parlour: [
    { x: -9.3, z: -8.1, rotY: Math.PI * 0.22, allowTall: true },
    { x: 9.3, z: -8.1, rotY: -Math.PI * 0.22, allowTall: true },
    { x: -9.2, z: 6.8, rotY: Math.PI * 0.65, allowTall: false },
    { x: 9.2, z: 6.8, rotY: -Math.PI * 0.65, allowTall: false },
  ],
  bookstore_shop: [],
  produce_shop: [],
  cinema: [],
};

function hashBuildingSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function createStarPoolTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
  grad.addColorStop(0, '#13284a');
  grad.addColorStop(0.55, '#09152b');
  grad.addColorStop(0.92, '#050b17');
  grad.addColorStop(1, 'rgba(5, 11, 23, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();

  // Concentric brass astrolabe ripples
  ctx.strokeStyle = 'rgba(130, 195, 255, 0.25)';
  ctx.lineWidth = 1.5;
  for (const r of [38, 72, 102]) {
    ctx.beginPath();
    ctx.arc(128, 128, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Constellation lines & twinkling stars
  const stars: [number, number][] = [
    [68, 72], [96, 56], [134, 68], [164, 52], [186, 94],
    [156, 134], [188, 168], [132, 184], [88, 174], [62, 132], [116, 118]
  ];
  ctx.strokeStyle = 'rgba(160, 215, 255, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < stars.length; i++) {
    const [sx, sy] = stars[i];
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();

  for (let i = 0; i < 42; i++) {
    const a = (i * 137.5 * Math.PI) / 180;
    const rad = 14 + ((i * 23) % 98);
    const sx = 128 + Math.cos(a) * rad;
    const sy = 128 + Math.sin(a) * rad;
    const sz = i % 5 === 0 ? 2.6 : 1.3;
    ctx.fillStyle = i % 4 === 0 ? '#ffeaa8' : '#b8e2ff';
    ctx.beginPath();
    ctx.arc(sx, sy, sz, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const [sx, sy] of stars) {
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(sx, sy, 3.0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createToronnoSkylineWindowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#070818');
  sky.addColorStop(0.6, '#141736');
  sky.addColorStop(0.86, '#331728');
  sky.addColorStop(1, '#591620');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 512);

  // Stars & crescent moon
  for (let i = 0; i < 48; i++) {
    const sx = (i * 53 + 17) % 248 + 4;
    const sy = (i * 37 + 19) % 290 + 10;
    ctx.fillStyle = i % 4 === 0 ? '#ffe6a3' : '#cfdfff';
    ctx.fillRect(sx, sy, i % 6 === 0 ? 2.5 : 1.5, i % 6 === 0 ? 2.5 : 1.5);
  }

  // Distant Toronno gothic spires & warm pinprick windows
  const towers = [
    { x: 10, w: 34, h: 150 },
    { x: 52, w: 40, h: 210 },
    { x: 102, w: 32, h: 165 },
    { x: 144, w: 46, h: 225 },
    { x: 198, w: 44, h: 175 }
  ];
  for (const t of towers) {
    const top = 460 - t.h;
    ctx.fillStyle = '#090912';
    ctx.fillRect(t.x, top, t.w, t.h + 52);
    ctx.beginPath();
    ctx.moveTo(t.x, top);
    ctx.lineTo(t.x + t.w / 2, top - 34);
    ctx.lineTo(t.x + t.w, top);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f5c542';
    for (let wy = top + 14; wy < 450; wy += 18) {
      for (let wx = t.x + 8; wx < t.x + t.w - 8; wx += 11) {
        if ((wx + wy) % 3 !== 0) ctx.fillRect(wx, wy, 4, 7);
      }
    }
  }

  // Crimson street glow along the horizon
  ctx.fillStyle = 'rgba(217, 56, 74, 0.35)';
  ctx.fillRect(0, 462, 256, 50);

  // Gothic pointed-arch lead mullions
  ctx.strokeStyle = '#0c0b14';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 504);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 512);
  for (let y = 128; y < 512; y += 128) {
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCheckeredPillarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const size = 32;
  for (let y = 0; y < 256; y += size) {
    for (let x = 0; x < 128; x += size) {
      const dark = ((x / size + y / size) % 2) === 0;
      ctx.fillStyle = dark ? '#16161d' : '#ded8c8';
      ctx.fillRect(x, y, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createObsidianMirrorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 178, 12, 128, 178, 170);
  grad.addColorStop(0, '#2a2038');
  grad.addColorStop(0.35, '#120d1a');
  grad.addColorStop(1, '#050408');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 384);

  // Baron du Potet's charcoal magnetic chalk rings & subtle violet sheen
  ctx.strokeStyle = 'rgba(205, 165, 255, 0.32)';
  ctx.lineWidth = 2;
  for (const r of [28, 56, 86]) {
    ctx.beginPath();
    ctx.arc(128, 178, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 220, 140, 0.28)';
  ctx.beginPath();
  ctx.moveTo(128, 60);
  ctx.lineTo(192, 232);
  ctx.lineTo(64, 232);
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// =========================================================================
// 48 UNIQUE STYLIZED MUSEUM WALL PAINTINGS (Cleveland Museum of Art CC0)
// Strict 1-to-1 global assignment across all non-shop houses, parlours &
// flagship sanctuaries — ZERO duplicates anywhere in Toronno!
// (Bookstores & Produce Shops have ZERO wall pictures; wall-to-wall shelves instead.)
// =========================================================================
export const HOUSE_PAINTING_ASSIGNMENTS: Record<string, number[]> = {
  // 8 Crowley Parlours (3 unique paintings each = 24)
  parlour_clinical: [1, 13, 37],
  parlour_clinic_london: [2, 14, 38],
  parlour_psychical: [3, 19, 25],
  parlour_prieure: [4, 15, 20],
  parlour_letters: [5, 16, 39],
  parlour_monist: [6, 21, 40],
  parlour_heteronyms: [17, 22, 41],
  parlour_berlin: [18, 23, 42],
  // 20 Neighbourhood Houses (1 unique centerpiece painting over hearth each = 20)
  house_humber_mill: [7],
  house_humber_landing: [8],
  house_high_park_lodge: [9],
  house_high_park_south: [10],
  house_roncesvalles_parlor: [11],
  house_parkdale_garret: [12],
  house_forest_hill_study: [24],
  house_dupont_atelier: [26],
  house_lawrence_observatory: [27],
  house_st_clair_manse: [28],
  house_eglinton_conservatory: [29],
  house_yorkville_mews: [30],
  house_rosedale_vicarage: [31],
  house_danforth_lantern: [32],
  house_riverdale_manse: [33],
  house_pape_bindery: [34],
  house_leslieville_kiln: [35],
  house_bluffs_beacon: [36],
  house_bluffs_north: [43],
  house_beaches_boathouse: [44],
  // 4 Flagship Gothic Sanctuaries (1 unique centerpiece painting each = 4 -> total 48/48!)
  velvet_salon: [45],
  casa_loma: [46],
  osgoode_hall: [47],
  philosopher_cloister: [48]
};

const sharedPaintingTextureCache = new Map<number, THREE.Texture>();
const sharedPaintingLoader = new THREE.TextureLoader();

function resolvePublicAssetPath(relPath: string): string {
  const base = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relPath.replace(/^\//, '')}`;
}

function getSharedMuseumPaintingTexture(paintingNumber: number): THREE.Texture {
  const cached = sharedPaintingTextureCache.get(paintingNumber);
  if (cached) {
    sharedPaintingTextureCache.delete(paintingNumber);
    sharedPaintingTextureCache.set(paintingNumber,cached);
    return cached;
  }
  const numStr = String(paintingNumber).padStart(2, '0');
  const url = resolvePublicAssetPath('textures/paintings/painting_' + numStr + '.jpg');
  const tex = sharedPaintingLoader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  // Room visits may retain two complete three-picture salons for a quick return.
  if (sharedPaintingTextureCache.size >= 6) {
    const oldest=sharedPaintingTextureCache.keys().next().value!;
    sharedPaintingTextureCache.get(oldest)!.dispose();
    sharedPaintingTextureCache.delete(oldest);
  }
  sharedPaintingTextureCache.set(paintingNumber, tex);
  return tex;
}

export function prepareRoomArt(id:string) {
  for(const number of HOUSE_PAINTING_ASSIGNMENTS[id] ?? []) getSharedMuseumPaintingTexture(number);
}

function createSalonPortraitTexture(seed: number, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 126, 20, 128, 160, 185);
  grad.addColorStop(0, '#4a3a2e');
  grad.addColorStop(0.55, '#2b2019');
  grad.addColorStop(1, '#140e0b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 320);

  // Subtle warm damask backdrop tint
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.22;
  ctx.fillRect(16, 16, 224, 288);
  ctx.globalAlpha = 1;

  if (seed % 2 === 0) {
    // Edwardian cameo silhouette portrait
    ctx.fillStyle = '#18110e';
    ctx.beginPath();
    ctx.ellipse(128, 252, 68, 54, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9bea0';
    ctx.beginPath();
    ctx.ellipse(128, 148, 34, 44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241a15';
    ctx.beginPath();
    ctx.arc(128, 126, 36, Math.PI, Math.PI * 2);
    ctx.fill();
    // High collar & brass lapel pin
    ctx.fillStyle = '#f0e2c8';
    ctx.beginPath();
    ctx.moveTo(106, 198);
    ctx.lineTo(128, 224);
    ctx.lineTo(150, 198);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d6ad60';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(116, 144, 9, 0, Math.PI * 2);
    ctx.arc(140, 144, 9, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Warm parlor still life: teacup, stacked volumes, and table lamp
    ctx.fillStyle = '#5c3c28';
    ctx.fillRect(28, 224, 200, 16);
    ctx.fillStyle = '#8c2d38';
    ctx.fillRect(54, 194, 72, 16);
    ctx.fillStyle = '#2b5852';
    ctx.fillRect(62, 178, 60, 16);
    ctx.fillStyle = '#f2e8d5';
    ctx.beginPath();
    ctx.ellipse(166, 214, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(150, 194, 32, 20);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(118, 124);
    ctx.lineTo(158, 124);
    ctx.lineTo(148, 92);
    ctx.lineTo(128, 92);
    ctx.closePath();
    ctx.fill();
  }

  // Gilt inner picture mat
  ctx.strokeStyle = '#d9b166';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 232, 296);
  ctx.strokeStyle = 'rgba(255, 236, 194, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 216, 280);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createInteriorScene(
  building: BuildingSpec,
  roomNpcs: NpcSpec[],
  roomCollectibles: { item: CollectibleItem; spawnKey: string; index: number }[],
  glowTex: THREE.Texture,
  cinemaOpts?: { director: CinemaDirectorSpec; reel: CinemaCartoonReel },
  ownedBookCount = 0,
  collectionMoved = false,
  daylight = false
): InteriorHandle {
  const group = new THREE.Group();
  const roomW = 24;
  const roomD = 20;
  const shadows = new ContactShadows(128);
  const contact = (x:number,z:number,w:number,d:number) =>
    shadows.add(x,z,Math.min(w,roomW-2*Math.abs(x)),Math.min(d,roomD-2*Math.abs(z)));
  const wallH = 9.5;
  // A continuous cap sits on the masonry. Only the cap owns the top surface.
  const capH = .48;
  const wallBodyH = wallH - capH;
  const capDepth = .95;
  const capInset = .12;
  const sideStart = capInset + capDepth / 2;
  const theme = building.interiorTheme;
  const dim = !daylight && theme !== 'cinema' && theme !== 'produce_shop';
  const nightShop = dim && theme === 'dillon_shop';
  const tryAttachGlbModel:typeof attachModel=(slot,holder,options)=>{
    const loading=attachModel(slot,holder,options);
    if(theme!=='cinema' && isFurniture(slot)) {
      void loading.then(result=>{
        if(result) for(const child of holder.children) {
          if(child.userData.__isGlbModel) dressFurniture(child);
        }
      });
    }
    return loading;
  };
  let tendFire: ((time:number)=>void) | undefined;
  const palette = THEME_PALETTES[theme];
  const accent = new THREE.Color(building.accentColor);
  const shelfTargets: THREE.Object3D[] = [];
  function registerShelf(target: THREE.Object3D): void {
    target.userData.interactType = 'bookshelf';
    target.userData.noBatch = true;
    shelfTargets.push(target);
  }
  const portraitFrames: THREE.Group[] = [];
  function registerPainting(frame: THREE.Group, index: number) {
    frame.userData = {interactType:'painting', index};
    portraitFrames.push(frame);
    group.add(frame);
  }
  const cave = building.id==='coalbucket_cave';
  const kennel = building.id==='guitar_kennel';
  let pulseStudio:((time:number)=>void)|undefined;
  let pack:ReturnType<typeof furnishKennel> | undefined;
  const hemp = building.id === 'hemp_emporium';
  const shopStations: InteriorShopStation[] = [];
  const bespoke = hemp || kennel || cave;
  const gallery = building.id === 'ordo_templi_orientis';
  const houseProfile = building.id === 'ordo_templi_orientis' ? undefined : BUILDING_INTERIOR_PROFILES[building.id];

  const roomActors: GothicActor[]=[];
  const candleFlames: THREE.Mesh[] = [];
  const animatedProps: THREE.Object3D[] = [];
  const localTextures: THREE.Texture[] = [];
  const localSpriteMats: THREE.Material[] = [];
  // Track external shared caches (`PbrMaterials.ts`, `ArcaneTextures.ts`, `CrowleyFloorSigils.ts`, `glowTex`)
  // so `dispose()` NEVER destroys cached GPU textures or materials reused across room visits!
  const sharedCachedMaterials = new Set<THREE.Material>();
  const sharedCachedTextures = new Set<THREE.Texture>([glowTex]);
  const pbrMat = (opts: Parameters<typeof createAmbientCGMaterial>[0]): THREE.MeshStandardMaterial => {
    const mat = createAmbientCGMaterial(opts);
    if (!opts.localLightMap) sharedCachedMaterials.add(mat);
    return mat;
  };
  const fastLambert = (
    assetId: AmbientCGAssetId,
    tintHex: number,
    repeatX = 2,
    repeatY = 2
  ): THREE.MeshLambertMaterial => {
    const mat = createFastAmbientCGLambert(assetId, tintHex, repeatX, repeatY);
    sharedCachedMaterials.add(mat);
    return mat;
  };

  function furnitureMat(surface:'wood'|'cloth',hex:number) {
    const mat=furnishing(surface,hex);
    sharedCachedMaterials.add(mat);
    return mat;
  }

  // Shared fast materials (low shader overhead on Firefox)
  const copperMat = pbrMat({
    assetId: 'Copper003',
    tintHex: 0xd49456,
    roughness: 0.34,
    metalness: 0.78,
    repeatX: 1,
    repeatY: 1,
    normalScale: 0.75
  });
  // The photographic maps already include dark grain, mortar and pores. Keep
  // the palette hue but lift the tint so it doesn't crush these shadows twice.
  function finishTint(hex:number,light:number){
    const c=new THREE.Color(hex);
    return c.multiplyScalar(light / Math.max(.02,c.r,c.g,c.b)).lerp(new THREE.Color(0xffebda),.13).getHex();
  }
  const daisMat = pbrMat({
    assetId: palette.daisAsset,
    tintHex: finishTint(palette.daisTint,.7),
    roughness: palette.daisAsset === 'Marble012' ? 0.38 : 0.72,
    metalness: palette.daisAsset === 'Marble012' ? 0.14 : 0.08,
    repeatX: 2,
    repeatY: 1,
    normalScale: 0.85
  });
  const planksMat = theme==='cinema'?fastLambert('Planks021', 0x6e4d34, 2, 2):furnitureMat('wood',0xffdaae);
  const darkWoodMat = theme==='cinema'?fastLambert('Planks021', 0x452d1d, 2, 2):furnitureMat('wood',0xc88969);
  const stoneArchMat = fastLambert('StoneWall016', finishTint(palette.trimTint,.51), 1, 2);
  const ironMat = fastLambert('Copper003', 0x282634, 1, 1);
  const goldTrimMat = fastLambert('Copper003', 0xd4a442, 1, 1);
  const waxMat = fastLambert('Marble012', 0xded0b2, 1, 1);
  const crimsonVelvetMat = theme==='cinema'?fastLambert('Jacquard001', 0x7c1c2e, 2, 3):furnitureMat('cloth',0x7c1c2e);
  const accentClothMat = fastLambert('Velvet001', accent.getHex(), 2, 2);
  const wainscotMat = fastLambert('Planks021', finishTint(palette.wainscotTint,.47), 5, 1);
  const obsidianMat = fastLambert('Rock030', 0x242232, 1, 2);
  const emeraldPlantMat = new THREE.MeshLambertMaterial({ color: 0x2a6e48 });
  const brightLeafMat = new THREE.MeshLambertMaterial({ color: 0x469c64 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffd369 });

  const candleGlowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0xffaa44,
    transparent: true,
    opacity: 0.58,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  localSpriteMats.push(candleGlowMat);

  // Shared geometries reused across sconces, candles, books, and moldings
  const sharedCandleGeo = new THREE.CylinderGeometry(0.08, 0.095, 0.52, 6);
  const sharedFlameGeo = waxFlame().translate(0,-.055,0);
  const sharedHolderGeo = new THREE.CylinderGeometry(0.16, 0.11, 0.12, 6);
  const sharedPilasterGeo = new THREE.BoxGeometry(0.85, wallBodyH, 0.85);
  const sharedSconceArmGeo = new THREE.BoxGeometry(0.14, 0.14, 0.52);

  const interiorFloorCandleSlots: ModelSlotId[] = [
    'candle_var_1', // PolyHaven antique brass candleholder trio
    'candle_var_3', // Tall wrought-iron floor candelabra stand
    'candle_var_2', // 3-arm wrought-iron gothic candelabra
    'candle_var_5', // Ritual occult skull candle
  ];
  const interiorPropCandleSlots: ModelSlotId[] = [
    'candle_var_1', // Antique brass candleholder cluster
    'candle_var_2', // 3-arm wrought-iron candelabra
    'candle_var_4', // Ornate antique brass chamberstick dish
    'candle_var_5', // Ritual occult skull candle
    'candle_gothic',
    'candle_cluster_2',
  ];
  let candlePlacementIdx = hashBuildingSeed(`candles:${building.id}`) % 17;

  const sconces:Sconce[] = [];
  function addCandle(
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    scale = 1,
    withHalo = true,
    wall?: 0|1|2
  ): void {
    const idx = candlePlacementIdx++;
    // A chandelier's local origin is at the suspended ring, above the floor.
    const isFloorCandle = y <= 0.15 && parent === group;
    const pool = isFloorCandle ? interiorFloorCandleSlots : interiorPropCandleSlots;
    const slot = pool[idx % pool.length];
    const targetH = isFloorCandle
      ? slot === 'candle_var_3'
        ? 1.18 * scale
        : slot === 'candle_var_2'
          ? 0.72 * scale
          : 0.58 * scale
      : slot === 'candle_var_2'
        ? 0.64 * scale
        : slot === 'candle_var_4'
          ? 0.44 * scale
          : 0.56 * scale;

    const candleAnchor = new THREE.Group();
    candleAnchor.position.set(x, y, z);
    candleAnchor.rotation.y = (idx * 1.17) % (Math.PI * 2);
    candleAnchor.userData.noBatch = true;

    // Fallback cylinders hidden automatically once the ornate GLB candle loads
    const holder = new THREE.Mesh(sharedHolderGeo, goldTrimMat);
    holder.scale.setScalar(scale * 0.85);
    const wax = new THREE.Mesh(sharedCandleGeo, waxMat);
    wax.position.y = targetH * 0.45;
    wax.scale.set(scale * 0.85, Math.max(0.5, targetH / 0.52), scale * 0.85);
    candleAnchor.add(holder, wax);

    void tryAttachGlbModel(slot, candleAnchor, {
      targetHeight: targetH,
      maxExtent: targetH * 1.25,
      hideFallbackChildren: true
    });

    const flame = new THREE.Mesh(sharedFlameGeo, flameMat);
    flame.position.set(x, y + targetH + 0.05, z);
    flame.scale.setScalar(Math.max(0.65, scale * 0.85));
    if (wall !== undefined) sconces.push({wall,position:flame.position.clone(),postHalfWidth:.425,postDepth:.625});
    candleFlames.push(flame);

    parent.add(candleAnchor, flame);

    if (withHalo) {
      const glow = new THREE.Sprite(candleGlowMat);
      glow.position.set(x, y + targetH + 0.08, z + 0.04);
      glow.scale.set(1.95 * scale, 1.95 * scale, 1);
      parent.add(glow);
    }
  }

  // 1. CC0 ambientCG PBR FLOOR (NO receiveShadow/castShadow for blazing Firefox FPS)
  const finish = hashBuildingSeed('finish:' + building.id);
  const useParquet = palette.floorAsset === 'Planks021' ||
    (palette.floorAsset === 'WoodFloor040' && finish % 2 === 0);
  const timberFloor = theme !== 'cinema' && (useParquet || palette.floorAsset === 'WoodFloor040');
  const shaded = theme !== 'cinema';
  const backBays = theme === 'parlour' ? [-8.8,-3.4,3.4,8.8] : [-9,-3,3,9];
  const sideBays = theme === 'parlour' ? [-1.6,6.6] : theme === 'cloister' ? [-1.7, 5.9] : theme === 'vault' ? [-5.5, 6] : [-5.5, 1.5];
  const floorMat = pbrMat({
    localLightMap: shaded, vertexColors: shaded,
    assetId: useParquet ? 'WoodParquet' : palette.floorAsset,
    tintHex: timberFloor ? 0xaca5b1 : finishTint(palette.floorTint,.85),
    roughness: timberFloor ? .94 : palette.floorRoughness,
    metalness: timberFloor ? 0 : palette.floorAsset === 'Marble012' ? 0.16 : 0.1,
    repeatX: palette.floorAsset==='Marble012'?3:4,
    repeatY: 3,
    normalScale: shaded ? (timberFloor ? .48 : .62) : .56,
    emissiveHex: timberFloor ? 0x56434a : palette.floorTint, emissiveIntensity: .13
  });
  // Equalise the two wood finishes under the common rooms’ candlelight.
  if (theme === 'parlour' && dim && timberFloor) {
    floorMat.color.multiplyScalar(useParquet ? .83 : 1.14);
    floorMat.roughnessMap = null;
  }
  const floorMesh = new THREE.Mesh(shaded
    ? bakeSurfaceLight(new THREE.PlaneGeometry(roomW, roomD, 16, 14),'floor',roomW,roomD,wallBodyH,theme==='parlour')
    : new THREE.PlaneGeometry(roomW, roomD), floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.name = 'interior_floor';
  const surround=roomSurround(building.id,roomW,roomD,theme);
  group.add(floorMesh,surround);
  // Narrow perimeter inlay leaves the central floor sigils and rugs unobstructed.
  for(const inset of [1.55,1.73]){
    for(const sign of [-1,1]){
      const halfSpan=roomW/2-inset;
      const gap=sign>0 ? 1.52 : 0;
      for(const side of [-1,1]){
        const horizontal=new THREE.Mesh(new THREE.PlaneGeometry(halfSpan-gap,.046),goldTrimMat);
        horizontal.rotation.x=-Math.PI/2;
        horizontal.position.set(side*(halfSpan+gap)/2,.009,sign*(roomD*.5-inset));
        group.add(horizontal);
      }
      const vertical=new THREE.Mesh(new THREE.PlaneGeometry(.046,roomD-2*inset),goldTrimMat);
      vertical.rotation.x=-Math.PI/2;
      vertical.position.set(sign*(roomW*.5-inset),.009,0);
      group.add(vertical);
    }
  }

  // Central glowing authentic Crowley / Hermetic line-art floor sigil (cistern uses star-pool; parlours use soft salon rugs)
  if (!bespoke && theme !== 'cistern' && theme !== 'parlour') {
    const idHash = building.id.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 3), 0);
    const sigilId = getCrowleyFloorSigilIdByIndex(idHash);
    const sigilTex = createCrowleyFloorSigilTexture(sigilId, building.accentColor);
    sharedCachedTextures.add(sigilTex);
    const sigilPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 8.6),
      new THREE.MeshBasicMaterial({
        map: sigilTex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4
      })
    );
    sigilPlane.rotation.x = -Math.PI / 2;
    sigilPlane.position.set(0, 0.072, 0.4);
    sigilPlane.renderOrder = 8;
    group.add(sigilPlane);
  }

  // 2. CC0 ambientCG PBR WALLS + WAINSCOTING + UPPER CORNICES (Front wall open for 3/4 isometric view)
  const wallMat = pbrMat({
    localLightMap: shaded, vertexColors: shaded,
    assetId: palette.wallAsset === 'Rock035' || (palette.wallAsset.startsWith('Bricks') && finish % 3 === 1)
      ? 'StoneAshlar' : palette.wallAsset,
    tintHex: finishTint(palette.wallTint,.64),
    roughness: 0.84,
    metalness: 0.1,
    repeatX: 4,
    repeatY: 2,
    normalScale: shaded ? .48 : .34,
    emissiveHex:palette.wallTint,emissiveIntensity:.19
  });
  const backWall = new THREE.Mesh(shaded
    ? bakeSurfaceLight(new THREE.BoxGeometry(roomW+.7,wallBodyH,.7,24,9,1),'back',roomW,roomD,wallBodyH,theme==='parlour')
    : new THREE.BoxGeometry(roomW+.7,wallBodyH,.7),wallMat);
  backWall.position.set(0,wallBodyH/2,-roomD/2);
  const sideWallGeo = shaded
    ? bakeSurfaceLight(new THREE.BoxGeometry(.7,wallBodyH,roomD-.35,1,9,20),'side',roomW,roomD,wallBodyH,theme==='parlour')
    : new THREE.BoxGeometry(.7,wallBodyH,roomD-.35);
  const leftWall = new THREE.Mesh(sideWallGeo,wallMat);
  const rightWall = new THREE.Mesh(shaded ? sideWallGeo.clone() : sideWallGeo,wallMat);
  leftWall.position.set(-roomW/2,wallBodyH/2,.175);
  rightWall.position.set(roomW/2,wallBodyH/2,.175);
  group.add(backWall,leftWall,rightWall);

  // Finish each side at the inside face of the rear run, including the dado.
  const backWainscot = new THREE.Mesh(new THREE.BoxGeometry(roomW-.7,1.35,.18),wainscotMat);
  backWainscot.position.set(0,.675,-roomD/2+.42);
  const dadoSideGeo = new THREE.BoxGeometry(.18,1.35,roomD-.51-.35);
  const leftWainscot = new THREE.Mesh(dadoSideGeo,wainscotMat);
  const rightWainscot = new THREE.Mesh(dadoSideGeo,wainscotMat);
  leftWainscot.position.set(-roomW/2+.42,.675,.08);
  rightWainscot.position.set(roomW/2-.42,.675,.08);

  const capY=wallBodyH+capH/2;
  const backCornice = new THREE.Mesh(new THREE.BoxGeometry(roomW+capDepth-2*capInset,capH,capDepth),stoneArchMat);
  backCornice.position.set(0,capY,-roomD/2+capInset);
  const capSideGeo = new THREE.BoxGeometry(capDepth,capH,roomD-sideStart);
  const leftCornice = new THREE.Mesh(capSideGeo,stoneArchMat);
  const rightCornice = new THREE.Mesh(capSideGeo,stoneArchMat);
  leftCornice.position.set(-roomW/2+capInset,capY,sideStart/2);
  rightCornice.position.set(roomW/2-capInset,capY,sideStart/2);
  group.add(backWainscot, leftWainscot, rightWainscot, backCornice, leftCornice, rightCornice);

  // Gothic pilasters & candle sconces along Back, Left, and Right walls (parlours use warm brass wall lamps)
  if (theme !== 'parlour') {
    // Keep brackets above random cabinets and between the fixed tall shelves.
    const sconceY = theme === 'cinema' ? 3.25 : 3.85;
    const count = backBays.length + sideBays.length * 2;
    const pilasters = new THREE.InstancedMesh(sharedPilasterGeo,stoneArchMat,count);
    const brackets = new THREE.InstancedMesh(sharedSconceArmGeo,ironMat,count);
    pilasters.name = 'Wall pilasters';
    brackets.name = 'Sconce brackets';
    const matrix = new THREE.Matrix4();
    let i = 0;
    for (const x of backBays) {
      pilasters.setMatrixAt(i,matrix.makeTranslation(x,wallBodyH/2,-roomD/2+.55));
      brackets.setMatrixAt(i++,matrix.makeTranslation(x,sconceY-.1,-roomD/2+1.12));
      addCandle(group,x,sconceY,-roomD/2+1.28,1,true,0);
    }
    for (const side of [-1,1]) {
      for (const z of sideBays) {
        pilasters.setMatrixAt(i,matrix.makeTranslation(side*(roomW/2-.55),wallBodyH/2,z));
        matrix.makeRotationY(side*Math.PI/2).scale(new THREE.Vector3(1,1,.48/.52));
        brackets.setMatrixAt(i++,matrix.setPosition(side*(roomW/2-1.12),sconceY-.1,z));
        addCandle(group,side*(roomW/2-1.26),sconceY,z,.92,true,side<0 ? 1 : 2);
      }
    }
    group.add(pilasters,brackets);
  }

  // 3. SINGLE WARM CENTRAL POINTLIGHT (Max 1 PointLight for locked 60fps on Firefox!)
  const roomLight = new THREE.PointLight(gallery ? 0xffb45c : shaded ? 0xfbb974 : 0xfdb969, gallery ? 14 : shaded ? 20 : 25, 36, 1.2);
  roomLight.position.set(0, 7.5, -1.2);
  if(dim) roomLight.intensity *= .75;
  group.add(roomLight);

  // Helper: Wrought-iron chandelier (upgraded with real 8-arm brass candle chandelier GLB)
  function buildChandelier(cx: number, cy: number, cz: number, candleCount = 6, radius = 2.2): void {
    const chand = new THREE.Group();
    chand.position.set(cx, cy, cz);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, Math.max(0.5, wallH - cy), 5), ironMat);
    chain.position.y = (wallH - cy) / 2;
    chand.add(chain);

    const chandBody = new THREE.Group();
    chandBody.userData.noBatch = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.08, 6, 20), ironMat);
    ring.rotation.x = Math.PI / 2;
    const spokeGeo = new THREE.BoxGeometry(radius * 2, 0.06, 0.06);
    const s1 = new THREE.Mesh(spokeGeo, ironMat);
    const s2 = new THREE.Mesh(spokeGeo, ironMat);
    s2.rotation.y = Math.PI / 2;
    chandBody.add(ring, s1, s2);
    chand.add(chandBody);
    void tryAttachGlbModel('interior_prop_chandelier', chandBody, {
      targetHeight: Math.max(1.5, radius * 0.85),
      maxExtent: radius * 1.35,
      yOffset: -0.65,
      hideFallbackChildren: true
    });

    for (let i = 0; i < candleCount; i++) {
      const a = (i * Math.PI * 2) / candleCount;
      addCandle(chand, Math.cos(a) * radius * 0.62, 0.04, Math.sin(a) * radius * 0.62, 0.65, i % 2 === 0);
    }
    group.add(chand);
  }

  // Helper: Carved stone archway
  function buildStoneArchway(
    ax: number,
    az: number,
    spanW: number,
    archH: number,
    rotY = 0,
    archScaleY = 1
  ): void {
    const arch = new THREE.Group();
    arch.position.set(ax, 0, az);
    arch.rotation.y = rotY;
    const colGeo = new THREE.BoxGeometry(0.7, archH, 0.7);
    const leftCol = new THREE.Mesh(colGeo, stoneArchMat);
    leftCol.position.set(-spanW / 2, archH / 2, 0);
    const rightCol = new THREE.Mesh(colGeo, stoneArchMat);
    rightCol.position.set(spanW / 2, archH / 2, 0);
    const lintel = new THREE.Mesh(new THREE.TorusGeometry(spanW / 2, 0.36, 6, 16, Math.PI), stoneArchMat);
    lintel.position.set(0, archH, 0);
    lintel.scale.y = archScaleY;
    arch.add(leftCol, rightCol, lintel);
    group.add(arch);
  }

  // Helper: Medieval Heraldic Banner
  function buildBanner(bx: number, by: number, bz: number, rotY: number, bannerMat: THREE.Material): void {
    const b = new THREE.Group();
    b.position.set(bx, by, bz);
    b.rotation.y = rotY;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.9, 6), ironMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.y = 1.65;
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.8, 0.06), bannerMat);
    cloth.position.y = 0.2;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.65, 4), bannerMat);
    tip.rotation.y = Math.PI / 4;
    tip.rotation.x = Math.PI;
    tip.scale.set(1, 1, 0.08);
    tip.position.y = -1.5;
    const crestDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 16), goldTrimMat);
    crestDisc.rotation.x = Math.PI / 2;
    crestDisc.position.set(0, 0.45, 0.05);
    const crestRim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.03, 6, 16), copperMat);
    crestRim.position.set(0, 0.45, 0.07);
    b.add(rod, cloth, tip, crestDisc, crestRim);
    group.add(b);
  }

  // Helper: Tall candlelit oak bookshelf with colorful book-spine blocks & optional rolling ladder
  const sharedShelfUnitGeo = new THREE.BoxGeometry(0.95, 6.2, 3.8);
  const sharedShelfPlankGeo = new THREE.BoxGeometry(0.98, 0.12, 3.6);
  const sharedBookGeo = new THREE.BoxGeometry(0.36, 0.66, 0.24);
  const bookMats = [
    new THREE.MeshLambertMaterial({ color: 0x7a1c28 }),
    new THREE.MeshLambertMaterial({ color: 0x204a6e }),
    new THREE.MeshLambertMaterial({ color: 0x2b5c3b }),
    new THREE.MeshLambertMaterial({ color: 0x996520 }),
    new THREE.MeshLambertMaterial({ color: 0x522a66 }),
    new THREE.MeshLambertMaterial({ color: 0xc2b290 })
  ];
  const ladderRailGeo = new THREE.BoxGeometry(0.08, 5.4, 0.08);
  const ladderRungGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.72, 5);

  function buildBookshelf(bx: number, bz: number, rotY: number, withLadder: boolean, seed: number): void {
    contact(bx,bz,Math.abs(Math.sin(rotY))>.5?5:2,Math.abs(Math.sin(rotY))>.5?2:5);
    const shelf = new THREE.Group();
    shelf.position.set(bx, 0, bz);
    shelf.rotation.y = rotY;
    registerShelf(shelf);

    const fallback = new THREE.Group();
    const frame = new THREE.Mesh(sharedShelfUnitGeo, fastLambert('Planks021',0xf5c49e));
    frame.position.set(-0.2, 3.1, 0);
    fallback.add(frame);

    for (let row = 0; row < 4; row++) {
      const sy = 1.0 + row * 1.32;
      const plank = new THREE.Mesh(sharedShelfPlankGeo, planksMat);
      plank.position.set(0, sy, 0);
      fallback.add(plank);

      for (let slot = 0; slot < 11; slot++) {
        if ((slot + row * 3 + seed) % 7 === 0) continue;
        const bk = new THREE.Mesh(sharedBookGeo, bookMats[(slot + row + seed) % bookMats.length]);
        bk.position.set(0.24, sy + 0.39, -1.5 + slot * 0.3);
        bk.scale.y = 0.8 + ((slot * 5 + row * 3) % 4) * 0.1;
        fallback.add(bk);
      }
    }

    if (withLadder) {
      const ladder = new THREE.Group();
      ladder.position.set(0.88, 2.55, 0.65);
      ladder.rotation.z = 0.16;
      const r1 = new THREE.Mesh(ladderRailGeo, planksMat);
      r1.position.z = -0.35;
      const r2 = new THREE.Mesh(ladderRailGeo, planksMat);
      r2.position.z = 0.35;
      ladder.add(r1, r2);
      for (let r = -2.0; r <= 2.1; r += 0.68) {
        const rung = new THREE.Mesh(ladderRungGeo, planksMat);
        rung.rotation.x = Math.PI / 2;
        rung.position.y = r;
        ladder.add(rung);
      }
      fallback.add(ladder);
    }

    // Rotate inner GLB holder +PI/2 so the +Z-facing bookcase faces +X like the procedural shelf
    const shelfGlbHolder = new THREE.Group();
    shelfGlbHolder.rotation.y = Math.PI / 2;
    shelfGlbHolder.userData.noBatch = true;
    shelf.add(fallback, shelfGlbHolder);
    void tryAttachGlbModel('interior_prop_bookshelf', shelfGlbHolder, {
      targetHeight: 4.85,
      maxExtent: 5.2,
      hideFallbackChildren: false
    }).then((res) => {
      if (res) {
        fallback.visible = false;
      }
    });

    group.add(shelf);
  }

  // =========================================================================
  // 4. BESPOKE ARCHITECTURAL CHARACTER FOR ALL 14 INTERIOR THEMES
  // =========================================================================
  if (kennel) {
    wallMat.color.setHex(0xc39676);
    floorMat.color.setHex(0xa98264);
    pack=furnishKennel(group,darkWoodMat,goldTrimMat,shopStations);
    roomActors.push(pack.actor);
    sharedCachedMaterials.add(pack.actor.mesh.material);
  } else if (cave) {
    pulseStudio=furnishCave(group,darkWoodMat,goldTrimMat,localTextures,shopStations);
  } else if (hemp) {
    wallMat.color.setHex(0x81b688);
    floorMat.color.setHex(0x8db090);
    roomLight.color.setHex(0xc0ffbf);
    const host = furnishHempShop(group,darkWoodMat,goldTrimMat,glowTex,localTextures,shopStations,animatedProps,portraitFrames,localSpriteMats);
    roomActors.push(host);
    sharedCachedMaterials.add(host.mesh.material);
  } else if (gallery) {
    // Brass braziers alternate with the framed photographs along the back arcade.
    for(const x of [-9,-3,3,9]) {
      const holder=new THREE.Group();
      holder.position.set(x,0,-7.95);
      holder.userData.noBatch=true;
      group.add(holder);
      void tryAttachGlbModel('prop_gothic_torch',holder,{targetHeight:2.55});
      const fire=new THREE.Mesh(waxFlame(),flameMat);
      fire.scale.set(3.2,3.8,3.2);
      fire.position.set(x,2.43,-7.95);
      candleFlames.push(fire);
      const glow=new THREE.Sprite(candleGlowMat);
      glow.position.copy(fire.position);
      glow.scale.set(3.2,3.2,1);
      group.add(fire,glow);
      contact(x,-7.95,1.8,1.6);
    }
    for (let i=0;i<10;i++) {
      const theta=(i+.5)*Math.PI/5;
      const map=createCrowleyFloorSigilTexture(getCrowleyFloorSigilIdByIndex(i),i%2?'#e6aa66':'#b997ea');
      sharedCachedTextures.add(map);
      const seal=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({
        map, transparent:true, depthWrite:false, opacity:.7, blending:THREE.AdditiveBlending
      }));
      seal.name='Ordo floor seal';
      seal.rotation.x=-Math.PI/2;
      seal.position.set(8.7*Math.cos(theta),.035,6.1*Math.sin(theta)-.6);
      group.add(seal);
    }
  } else if (theme === 'sweatshop') {
    // 6 Animated hectic sewing coworkers along left & right garment rows (central aisle open!)
    const workerRobeMat = fastLambert('Velvet001', 0x1a1726, 2, 2);
    const workerHeadMat = new THREE.MeshLambertMaterial({ color: 0xd9c2a6 });
    const blackWoolMat = new THREE.MeshLambertMaterial({ color: 0x0a0a10 });
    const lampGlowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffc66e,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    localSpriteMats.push(lampGlowMat);

    const tableGeo = new THREE.BoxGeometry(2.6, 1.08, 1.45);
    const clothGeo = new THREE.BoxGeometry(2.0, 0.14, 1.05);
    const machineGeo = new THREE.BoxGeometry(0.65, 0.55, 0.38);
    const stemGeo = new THREE.CylinderGeometry(0.035, 0.04, 1.15, 5);
    const shadeGeo = new THREE.ConeGeometry(0.28, 0.24, 8, 1, true);
    const bulbGeo = new THREE.SphereGeometry(0.09, 6, 5);

    const rowZs = [-3.8, 0.3, 4.4];
    for (const side of [-1, 1]) {
      for (let r = 0; r < rowZs.length; r++) {
        const tx = side * 7.6;
        const tz = rowZs[r];

        const stationHolder = new THREE.Group();
        stationHolder.position.set(tx, 0, tz);
    contact(tx,tz,3.6,2.8);
        stationHolder.userData.noBatch = true;
        const table = new THREE.Mesh(tableGeo, planksMat);
        table.position.set(0, 0.54, 0);
        const cloth = new THREE.Mesh(clothGeo, blackWoolMat);
        cloth.position.set(0, 1.15, 0);
        const machine = new THREE.Mesh(machineGeo, copperMat);
        machine.position.set(-side * 0.65, 1.42, 0);
        stationHolder.add(table, cloth, machine);
        group.add(stationHolder);
        void tryAttachGlbModel('interior_prop_sewing', stationHolder, {
          targetHeight: 1.58,
          maxExtent: 2.25,
          hideFallbackChildren: true
        });

        // Iron sewing-lamp shade & glowing bulb over every workstation
        const lampStem = new THREE.Mesh(stemGeo, ironMat);
        lampStem.position.set(tx - side * 0.9, 1.68, tz - 0.38);
        const lampShade = new THREE.Mesh(shadeGeo, ironMat);
        lampShade.position.set(tx - side * 0.52, 2.26, tz - 0.12);
        const lampBulb = new THREE.Mesh(bulbGeo, flameMat);
        lampBulb.position.set(tx - side * 0.52, 2.15, tz - 0.12);
        const lampHalo = new THREE.Sprite(lampGlowMat);
        lampHalo.position.set(tx - side * 0.52, 2.12, tz - 0.12);
        lampHalo.scale.set(2.0, 2.0, 1);

        group.add(lampStem, lampShade, lampBulb, lampHalo);

        // Animated hectic fellow garment worker seated behind each sewing table (real dark-robed GLB NPCs!)
        const worker = new THREE.Group();
        worker.position.set(tx, 0, tz - 1.1);
        worker.userData = { isHecticSewer: true, phase: (side + 2) * 1.9 + r * 2.3, noBatch: true };
        const tailor=makeActor({id:'stitcher'+side+'_'+r,gender:(r+(side>0?1:0))%2?'female':'male',accent:0xb78d59});
        tailor.mesh.scale.multiplyScalar(.88);
        worker.add(tailor.mesh);
        roomActors.push(tailor);
        sharedCachedMaterials.add(tailor.mesh.material);
        group.add(worker);
        animatedProps.push(worker);
      }
    }

    // Antique fabric storage chests in back corners (replacing boxy pallets)
    const boltGeo = new THREE.CylinderGeometry(0.28, 0.28, 1.9, 8);
    const velvetBoltMat = new THREE.MeshLambertMaterial({ color: 0x161224 });
    for (const side of [-1, 1]) {
      const chestHolder = new THREE.Group();
      chestHolder.position.set(side * 9.8, 0, -7.8);
      chestHolder.rotation.y = side < 0 ? Math.PI * 0.22 : -Math.PI * 0.22;
      chestHolder.userData.noBatch = true;
      const pallet = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 1.8), darkWoodMat);
      pallet.position.set(0, 0.11, 0);
      chestHolder.add(pallet);
      for (let layer = 0; layer < 2; layer++) {
        for (let b = 0; b < 3 - layer; b++) {
          const bolt = new THREE.Mesh(boltGeo, layer === 1 && b === 0 ? crimsonVelvetMat : velvetBoltMat);
          bolt.rotation.z = Math.PI / 2;
          bolt.position.set(0, 0.5 + layer * 0.5, -0.5 + b * 0.58 + layer * 0.28);
          chestHolder.add(bolt);
        }
      }
      group.add(chestHolder);
      void tryAttachGlbModel('interior_prop_chest', chestHolder, {
        targetHeight: 1.15,
        maxExtent: 1.95,
        hideFallbackChildren: true
      });
    }

    // Hanging finished wizard cloaks on iron garment racks along left & right walls
    const rackPostGeo = new THREE.CylinderGeometry(0.05, 0.05, 3.1, 6);
    const rackBarGeo = new THREE.CylinderGeometry(0.04, 0.04, 4.6, 6);
    const cloakGeo = new THREE.ConeGeometry(0.36, 1.95, 7);
    const hoodGeo = new THREE.SphereGeometry(0.16, 6, 5);
    for (const side of [-1, 1]) {
      const rx = side * 10.85;
      const p1 = new THREE.Mesh(rackPostGeo, ironMat);
      p1.position.set(rx, 1.55, -2.2);
      const p2 = new THREE.Mesh(rackPostGeo, ironMat);
      p2.position.set(rx, 1.55, 2.4);
      const bar = new THREE.Mesh(rackBarGeo, ironMat);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(rx, 3.05, 0.1);
      group.add(p1, p2, bar);

      for (let c = 0; c < 4; c++) {
        const cz = -1.6 + c * 1.12;
        const cloak = new THREE.Mesh(cloakGeo, c % 2 === 0 ? obsidianMat : workerRobeMat);
        cloak.position.set(rx, 1.95, cz);
        const hood = new THREE.Mesh(hoodGeo, accentClothMat);
        hood.position.set(rx, 2.95, cz);
        group.add(cloak, hood);
      }
    }
  } else if (theme === 'citadel') {
    // Rotating Golden Triple-Ring Hermetic Astrolabe & Unicursal Hexagram overhead
    const astro = new THREE.Group();
    astro.position.set(0, 6.4, -2.6);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.65 - i * 0.52, 0.085, 8, 28), copperMat);
      ring.rotation.set(i * 0.85, i * 1.15, 0);
      ring.userData = {
        isAstrolabeRing: true,
        rx: (i + 1) * 0.16,
        ry: (3 - i) * 0.24,
        rz: (i % 2 === 0 ? 1 : -1) * 0.12
      };
      astro.add(ring);
      animatedProps.push(ring);
    }
    const coreGroup = new THREE.Group();
    const coreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), copperMat);
    const coreBandA = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 6, 20), goldTrimMat);
    const coreBandB = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 6, 20), goldTrimMat);
    coreBandB.rotation.y = Math.PI / 2;
    const coreGlow = new THREE.Sprite(candleGlowMat);
    coreGlow.scale.set(2.2, 2.2, 1);
    coreGroup.add(coreOrb, coreBandA, coreBandB, coreGlow);
    astro.add(coreGroup);
    animatedProps.push(coreGroup);
    group.add(astro);

    // Suspended 3D Golden Unicursal Hexagram (6-pointed Thelemic star) below the astrolabe
    const uni = new THREE.Group();
    uni.position.set(0, 4.4, -5.8);
    const R = 1.28;
    const uniCircle = new THREE.Mesh(new THREE.TorusGeometry(R + 0.08, 0.045, 6, 28), goldTrimMat);
    uni.add(uniCircle);
    const cos30 = Math.cos(Math.PI / 6);
    const sin30 = 0.5;
    const v0 = new THREE.Vector3(0, R, 0);
    const v1 = new THREE.Vector3(R * cos30, R * sin30, 0);
    const v2 = new THREE.Vector3(R * cos30, -R * sin30, 0);
    const v3 = new THREE.Vector3(0, -R, 0);
    const v4 = new THREE.Vector3(-R * cos30, -R * sin30, 0);
    const v5 = new THREE.Vector3(-R * cos30, R * sin30, 0);
    const uniPath = [v0, v2, v4, v3, v1, v5, v0];
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < uniPath.length - 1; i++) {
      const a = uniPath[i];
      const b = uniPath[i + 1];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const len = a.distanceTo(b);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 5), goldTrimMat);
      strut.position.copy(mid);
      strut.quaternion.setFromUnitVectors(upVec, b.clone().sub(a).normalize());
      uni.add(strut);
    }
    const roseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 16), crimsonVelvetMat);
    roseDisc.rotation.x = Math.PI / 2;
    const roseBezel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 6, 18), goldTrimMat);
    const roseBoss = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), copperMat);
    uni.add(roseDisc, roseBezel, roseBoss);
    group.add(uni);
    animatedProps.push(uni);

    // Panoramic Gothic Spire Windows looking out into Toronno night
    const skylineTex = createToronnoSkylineWindowTexture();
    localTextures.push(skylineTex);
    const skylineMat = new THREE.MeshBasicMaterial({ map: skylineTex });
    const winGeo = new THREE.PlaneGeometry(3.4, 5.6);
    const frameGeo = new THREE.BoxGeometry(3.8, 6.0, 0.25);
    for (const wx of [-6.4, 0, 6.4]) {
      const frame = new THREE.Mesh(frameGeo, stoneArchMat);
      frame.position.set(wx, 5.2, -roomD / 2 + 0.38);
      const pane = new THREE.Mesh(winGeo, skylineMat);
      pane.position.set(wx, 5.2, -roomD / 2 + 0.54);
      group.add(frame, pane);
    }

    // Marble Plinths holding the Four Implements of The Magus (upgraded with real CC0 GLB ritual props!)
    const plinthGeo = new THREE.BoxGeometry(1.3, 1.85, 1.3);
    const capGeo = new THREE.BoxGeometry(1.5, 0.2, 1.5);
    const plinthCoords: [number, number][] = [
      [-8.2, -5.2], [8.2, -5.2], [-8.8, 1.5], [8.8, 1.5]
    ];
    const magusImplementSlots: ModelSlotId[] = [
      'prop_lantern',
      'prop_brass_goblet',
      'arcane_relic',
      'prop_brass_urn'
    ];
    plinthCoords.forEach(([px, pz], idx) => {
      const p = new THREE.Mesh(plinthGeo, daisMat);
      p.position.set(px, 0.925, pz);
      const c = new THREE.Mesh(capGeo, daisMat);
      c.position.set(px, 1.95, pz);
      const implementHolder = new THREE.Group();
      implementHolder.position.set(px, 2.05, pz);
      implementHolder.userData.noBatch = true;
      const fallbackImpl = new THREE.Mesh(
        idx === 0
          ? new THREE.CylinderGeometry(0.06, 0.06, 1.1, 6)
          : idx === 1
            ? new THREE.CylinderGeometry(0.28, 0.14, 0.65, 8)
            : idx === 2
              ? new THREE.ConeGeometry(0.14, 1.05, 4)
              : new THREE.CylinderGeometry(0.38, 0.38, 0.1, 14),
        copperMat
      );
      if (idx === 3) fallbackImpl.rotation.x = Math.PI / 2;
      fallbackImpl.position.y = 0.5;
      implementHolder.add(fallbackImpl);
      void tryAttachGlbModel(magusImplementSlots[idx], implementHolder, {
        targetHeight: idx === 0 ? 0.85 : 0.78,
        maxExtent: 0.95,
        hideFallbackChildren: true
      });
      group.add(p, c, implementHolder);
      animatedProps.push(implementHolder);
    });
  } else if (theme === 'cloister') {
    // Tall candlelit oak bookshelves lined with colorful book-spine blocks & rolling library ladders!
    buildBookshelf(-10.8, -5.2, 0, true, 1);
    buildBookshelf(-10.8, 1.8, 0, false, 3);
    buildBookshelf(10.8, -5.2, Math.PI, false, 2);
    buildBookshelf(10.8, 1.8, Math.PI, true, 5);
    buildBookshelf(-6.2, -8.8, -Math.PI / 2, false, 4);
    buildBookshelf(6.2, -8.8, -Math.PI / 2, false, 6);

    // Stone cloister archways framing side recesses
    buildStoneArchway(-9.4, -1.7, 3.2, 6.2, Math.PI / 2);
    buildStoneArchway(9.4, -1.7, 3.2, 6.2, Math.PI / 2);

    // Hermit reading lectern with open parchment tome & reading candle (upgraded with oak lectern GLB)
    const lectern = new THREE.Group();
    lectern.position.set(-7.6, 0, 4.4);
    lectern.rotation.y = Math.PI * 0.25;
    const lecternBody = new THREE.Group();
    lecternBody.userData.noBatch = true;
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.35, 1.35, 8), darkWoodMat);
    stand.position.y = 0.68;
    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.8), planksMat);
    desk.position.set(0, 1.38, 0);
    desk.rotation.x = 0.32;
    const tome = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.12, 0.54), waxMat);
    tome.position.set(0, 1.48, 0.04);
    tome.rotation.x = 0.32;
    lecternBody.add(stand, desk, tome);
    lectern.add(lecternBody);
    void tryAttachGlbModel('interior_prop_lectern', lecternBody, {
      targetHeight: 1.65,
      maxExtent: 1.45,
      hideFallbackChildren: true
    });
    addCandle(lectern, 0.42, 1.42, -0.22, 0.65, true);
    group.add(lectern);
  } else if (theme === 'vault') {
    // Tall candlelit oak bookshelves with colorful book-spine blocks & rolling ladders
    buildBookshelf(-10.8, 2.2, 0, true, 2);
    buildBookshelf(10.8, 2.2, Math.PI, true, 4);

    // Gothic Vault Guardian Statue & Stele of Revealing Pedestal (real CC0 GLB sculpture & reliquary urn!)
    const sarc = new THREE.Group();
    sarc.position.set(-7.8, 0, -4.6);
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.25, 4.3), stoneArchMat);
    base.position.y = 0.625;
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.32, 3.9), obsidianMat);
    lid.position.y = 1.41;
    const vaultStatue = new THREE.Group();
    vaultStatue.position.set(0, 1.55, -0.4);
    vaultStatue.rotation.y = Math.PI * 0.25;
    vaultStatue.userData.noBatch = true;
    const fallbackBust = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 1.1, 10), stoneArchMat);
    fallbackBust.position.set(0, 0.55, 0);
    vaultStatue.add(fallbackBust);
    void tryAttachGlbModel('prop_gothic_statue', vaultStatue, {
      targetHeight: 2.35,
      maxExtent: 2.4,
      hideFallbackChildren: true
    });
    const vaultUrn = new THREE.Group();
    vaultUrn.position.set(0, 1.56, 1.25);
    vaultUrn.userData.noBatch = true;
    void tryAttachGlbModel('prop_brass_urn', vaultUrn, {
      targetHeight: 0.72,
      maxExtent: 0.75,
      hideFallbackChildren: false
    });
    sarc.add(base, lid, vaultStatue, vaultUrn);
    group.add(sarc);

    const steleGroup = new THREE.Group();
    steleGroup.position.set(7.8, 0, -4.8);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.3, 1.4), daisMat);
    ped.position.y = 0.65;
    const stele = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.3, 0.25), copperMat);
    stele.position.y = 2.45;
    const steleArch = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.25, 14, 1, false, 0, Math.PI), copperMat);
    steleArch.rotation.z = Math.PI / 2;
    steleArch.rotation.y = Math.PI / 2;
    steleArch.position.y = 3.6;
    steleGroup.add(ped, stele, steleArch);
    addCandle(steleGroup, -0.7, 1.3, 0.45, 0.7, true);
    addCandle(steleGroup, 0.7, 1.3, 0.45, 0.7, true);
    group.add(steleGroup);

    // Amethyst specimens in stepped bronze cups, with different cuts per corner.
    const facets=[0x756098,0x536e9f,0x986595].map(color=>new THREE.MeshStandardMaterial({
      color,flatShading:true,roughness:.29,metalness:.16,emissive:color,emissiveIntensity:.19
    }));
    for(const [i,[x,z]] of [[-10,-8],[10,-8],[-10,6.6],[10,6.6]].entries()){
      const stand=new THREE.Group();
      stand.position.set(x,0,z);
      for(const [top,base,h,y] of [[.49,.62,.18,.09],[.35,.43,.48,.42],[.61,.34,.23,.77],[.64,.64,.06,.91]]){
        const cup=new THREE.Mesh(new THREE.CylinderGeometry(top,base,h,12),copperMat);
        cup.position.y=y;
        stand.add(cup);
      }
      for(let j=0;j<5;j++){
        const a=i+j*1.57, h=j===0?1.06+i*.08:.42+.28*Math.abs(Math.sin(a));
        const cut=new THREE.LatheGeometry([
          new THREE.Vector2(.16,0),new THREE.Vector2(.2,h*.67),new THREE.Vector2(0,h)
        ],6);
        const gem=new THREE.Mesh(cut,facets[(i+j)%3]);
        gem.position.set(j?.32*Math.sin(a):0,.86,j?.32*Math.cos(a):0);
        gem.rotation.set(j?.32:0,a,0,'YXZ');
        stand.add(gem);
      }
      group.add(stand);
    }
  } else if (theme === 'crucible') {
    // Glowing Cast-Iron Alchemical Furnace Hearth (upgraded with PolyHaven CC0 prop_furnace_stove.glb!)
    const furnace = new THREE.Group();
    furnace.position.set(-8.2, 0, -5.2);
    furnace.rotation.y = Math.PI * 0.22;
    const furnaceBody = new THREE.Group();
    furnaceBody.userData.noBatch = true;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.45, 4.6, 8), stoneArchMat);
    body.position.y = 2.3;
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.15, 4.8, 8), ironMat);
    chimney.position.y = 6.9;
    const grate = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.14, 0.72), ironMat);
    grate.position.set(0, 1.65, 1.95);
    furnaceBody.add(body, chimney, grate);
    void tryAttachGlbModel('prop_furnace_stove', furnaceBody, {
      targetHeight: 4.9,
      maxExtent: 5.2,
      hideFallbackChildren: true
    });
    const hearthGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xff6a1a })
    );
    hearthGlow.position.set(0, 1.25, 0.95);
    furnace.add(furnaceBody, hearthGlow);
    group.add(furnace);

    // Gleaming Brass Alchemical Vessels on antique pedestal desks (upgraded with prop_brass_urn & prop_brass_goblet!)
    const flaskGlassMat = new THREE.MeshLambertMaterial({ color: 0x3fa888, emissive: 0x113d2e });
    const buildAlembic = (ax: number, az: number, mirrorX: number) => {
      const benchHolder = new THREE.Group();
      benchHolder.position.set(ax, 0, az);
    contact(ax,az,3.4,2.2);
      benchHolder.userData.noBatch = true;
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.15, 1.6), planksMat);
      bench.position.set(0, 0.575, 0);
      benchHolder.add(bench);
      group.add(benchHolder);
      void tryAttachGlbModel('interior_prop_table', benchHolder, {
        targetHeight: 1.15,
        maxExtent: 2.75,
        hideFallbackChildren: true
      });
      const alembicHolder = new THREE.Group();
      alembicHolder.position.set(ax - mirrorX * 0.45, 1.15, az);
      alembicHolder.userData.noBatch = true;
      const cucurbit = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), copperMat);
      cucurbit.position.set(0, 0.6, 0);
      const helm = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.95, 10), copperMat);
      helm.position.set(0, 1.45, 0);
      alembicHolder.add(cucurbit, helm);
      void tryAttachGlbModel('prop_brass_urn', alembicHolder, {
        targetHeight: 1.05,
        maxExtent: 1.1,
        hideFallbackChildren: true
      });
      const gobletHolder = new THREE.Group();
      gobletHolder.position.set(ax + mirrorX * 0.65, 1.15, az);
      gobletHolder.userData.noBatch = true;
      const receiver = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), flaskGlassMat);
      receiver.position.set(0, 0.47, 0);
      gobletHolder.add(receiver);
      void tryAttachGlbModel('prop_brass_goblet', gobletHolder, {
        targetHeight: 0.72,
        maxExtent: 1.05,
        hideFallbackChildren: true
      });
      group.add(alembicHolder, gobletHolder);
    };
    buildAlembic(8.2, -4.8, -1);
    buildAlembic(-8.2, 2.2, 1);

    // Floating amber vapour sprites rising from alembics & furnace
    const vapourMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xff9b3d,
      transparent: true,
      opacity: 0.44,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    localSpriteMats.push(vapourMat);
    const sources: [number, number][] = [
      [-8.2, -4.5], [7.5, -4.8], [-7.5, 2.2]
    ];
    for (let i = 0; i < 9; i++) {
      const [sx, sz] = sources[i % sources.length];
      const sp = new THREE.Sprite(vapourMat);
      sp.position.set(sx, 2.5 + (i % 3) * 0.9, sz);
      sp.userData = { isVapourSprite: true, baseX: sx, baseY: 2.3, phase: i * 0.95, speed: 0.65 + (i % 3) * 0.15 };
      group.add(sp);
      animatedProps.push(sp);
    }
  } else if (theme === 'salon') {
    // Mesmer's Wooden Baquet Tub (upgraded with real oak prop_wooden_barrel.glb!) with protruding brass magnetic rods
    const baquetHolder = new THREE.Group();
    baquetHolder.position.set(-7.6, 0, -4.2);
    baquetHolder.userData.noBatch = true;
    const baquet = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.9, 1.35, 14), planksMat);
    baquet.position.set(0, 0.675, 0);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.06, 6, 20), ironMat);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, 1.05, 0);
    baquetHolder.add(baquet, hoop);
    void tryAttachGlbModel('prop_wooden_barrel', baquetHolder, {
      targetHeight: 1.55,
      maxExtent: 2.8,
      hideFallbackChildren: true
    });
    group.add(baquetHolder);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 6), copperMat);
      rod.position.set(-7.6 + Math.cos(a) * 0.78, 1.85, -4.2 + Math.sin(a) * 0.78);
      rod.rotation.z = Math.cos(a) * 0.45;
      group.add(rod);
    }

    // Victorian fainting couches / velvet settees along side walls (replacing boxy settees)
    const setteeBaseGeo = new THREE.BoxGeometry(1.55, 0.65, 3.6);
    const setteeBackGeo = new THREE.BoxGeometry(0.38, 1.1, 3.6);
    const setteeArmGeo = new THREE.BoxGeometry(1.55, 0.55, 0.35);
    for (const side of [-1, 1]) {
      const sx = side * 8.8;
      const sz = 2.2;
      const setteeHolder = new THREE.Group();
      setteeHolder.position.set(sx, 0, sz);
    contact(sx,sz,3.8,2.2);
      setteeHolder.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      setteeHolder.userData.noBatch = true;
      const seat = new THREE.Mesh(setteeBaseGeo, crimsonVelvetMat);
      seat.position.set(0, 0.45, 0);
      const back = new THREE.Mesh(setteeBackGeo, crimsonVelvetMat);
      back.position.set(0, 1.1, -0.6);
      const arm1 = new THREE.Mesh(setteeArmGeo, crimsonVelvetMat);
      arm1.position.set(-1.62, 0.9, 0);
      const arm2 = new THREE.Mesh(setteeArmGeo, crimsonVelvetMat);
      arm2.position.set(1.62, 0.9, 0);
      setteeHolder.add(seat, back, arm1, arm2);
      group.add(setteeHolder);
      void tryAttachGlbModel('interior_prop_settee', setteeHolder, {
        targetHeight: 1.42,
        maxExtent: 3.3,
        hideFallbackChildren: true
      });
    }

    // Baron du Potet's Framed Obsidian Charcoal-Mirror on the back-right wall (upgraded with prop_ornate_mirror.glb!)
    const mirrorTex = createObsidianMirrorTexture();
    localTextures.push(mirrorTex);
    const mirrorGroup = new THREE.Group();
    mirrorGroup.position.set(6.4, 4.4, -roomD / 2 + 0.52);
    const mirrorFrameHolder = new THREE.Group();
    mirrorFrameHolder.position.set(0, -2.35, 0.06);
    mirrorFrameHolder.userData.noBatch = true;
    const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.6, 0.24), goldTrimMat);
    outerFrame.position.y = 2.35;
    mirrorFrameHolder.add(outerFrame);
    void tryAttachGlbModel('prop_ornate_mirror', mirrorFrameHolder, {
      targetHeight: 4.75,
      maxExtent: 4.75,
      hideFallbackChildren: true
    });
    const mirrorSurface = new THREE.Mesh(
      new THREE.PlaneGeometry(2.45, 3.65),
      new THREE.MeshBasicMaterial({ map: mirrorTex })
    );
    mirrorSurface.position.z = 0.2;
    mirrorGroup.add(mirrorFrameHolder, mirrorSurface);
    group.add(mirrorGroup);

    // Tall standing ornate gothic candelabras (upgraded with candelabra_gothic.glb!)
    const standPoleGeo = new THREE.CylinderGeometry(0.07, 0.22, 3.2, 8);
    for (const [cx, cz] of [
      [-4.2, -7.2],
      [4.2, -7.2],
      [-9.2, 5.2],
      [9.2, 5.2]
    ] as [number, number][]) {
      const standHolder = new THREE.Group();
      standHolder.position.set(cx, 0, cz);
      standHolder.userData.noBatch = true;
      const pole = new THREE.Mesh(standPoleGeo, goldTrimMat);
      pole.position.set(0, 1.6, 0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.08), goldTrimMat);
      bar.position.set(0, 3.2, 0);
      standHolder.add(pole, bar);
      void tryAttachGlbModel('candelabra_gothic', standHolder, {
        targetHeight: 2.35,
        maxExtent: 1.65,
        hideFallbackChildren: true
      });
      group.add(standHolder);
      const topFlame = new THREE.Mesh(sharedFlameGeo, flameMat);
      topFlame.position.set(cx, 2.42, cz);
      topFlame.scale.setScalar(1.0);
      group.add(topFlame);
      candleFlames.push(topFlame);
      const glow = new THREE.Sprite(candleGlowMat);
      glow.position.set(cx, 2.46, cz);
      glow.scale.set(2.8, 2.8, 1);
      group.add(glow);
    }
  } else if (theme === 'court') {
    // Marble Scales of Ma'at Pedestal
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.82, 2.2, 12), daisMat);
    ped.position.set(-7.8, 1.1, -4.4);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 3.1, 8), copperMat);
    post.position.set(-7.8, 3.65, -4.4);
    const scaleArm = new THREE.Group();
    scaleArm.position.set(-7.8, 5.1, -4.4);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 0.14), copperMat);
    scaleArm.add(beam);
    for (const s of [-1, 1]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 4), ironMat);
      cord.position.set(s * 1.75, -0.75, 0);
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.16, 10), goldTrimMat);
      pan.position.set(s * 1.75, -1.52, 0);
      const emblem = new THREE.Mesh(
        s === -1 ? new THREE.SphereGeometry(0.19, 10, 8) : new THREE.ConeGeometry(0.11, 0.62, 7),
        s === -1 ? crimsonVelvetMat : waxMat
      );
      emblem.position.set(s * 1.75, -1.26, 0);
      if (s === -1) {
        emblem.scale.set(0.92, 1.18, 0.92);
      } else {
        emblem.rotation.z = -0.22;
      }
      scaleArm.add(cord, pan, emblem);
    }
    scaleArm.userData = { isScaleBeam: true };
    group.add(ped, post, scaleArm);
    animatedProps.push(scaleArm);

    // Twin Checkered Pillars (Boaz & Jachin) flanking the Marble Dais
    const checkTex = createCheckeredPillarTexture();
    localTextures.push(checkTex);
    const checkMat = new THREE.MeshLambertMaterial({ map: checkTex });
    for (const side of [-1, 1]) {
      const px = side * 3.5;
      const pz = -5.8;
      const pBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.7, 1.3), daisMat);
      pBase.position.set(px, 0.35, pz);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 5.4, 14), checkMat);
      shaft.position.set(px, 3.4, pz);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.48, 0.65, 12), daisMat);
      cap.position.set(px, 6.4, pz);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), side === -1 ? obsidianMat : waxMat);
      orb.position.set(px, 7.02, pz);
      group.add(pBase, shaft, cap, orb);
    }

    // Judicial Antique Pedestal Desk & Oak Witness Gallery Pews (replacing boxy court furniture)
    const bench = new THREE.Group();
    bench.position.set(8.2, 0, -3.4);
    bench.rotation.y = -Math.PI / 2;
    bench.userData.noBatch = true;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.55, 2.2), darkWoodMat);
    panel.position.y = 0.775;
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.16, 2.4), planksMat);
    deskTop.position.y = 1.62;
    const runner = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.04, 2.44), crimsonVelvetMat);
    runner.position.y = 1.72;
    bench.add(panel, deskTop, runner);
    group.add(bench);
    void tryAttachGlbModel('interior_prop_table', bench, {
      targetHeight: 1.52,
      maxExtent: 3.6,
      hideFallbackChildren: true
    });

    for (const side of [-1, 1]) {
      const pewHolder = new THREE.Group();
      pewHolder.position.set(side * 8.8, 0, 2.8);
    contact(side*8.8,2.8,4,2);
      // interior_prop_pew faces -Z at rotY=0 -> -PI/2 faces +X (inward from left), +PI/2 faces -X (inward from right)
      pewHolder.rotation.y = side < 0 ? -Math.PI / 2 : Math.PI / 2;
      pewHolder.userData.noBatch = true;
      const pew = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.65, 1.4), planksMat);
      pew.position.set(0, 0.325, 0);
      const pewBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 0.2), darkWoodMat);
      pewBack.position.set(0, 0.85, 0.6);
      pewHolder.add(pew, pewBack);
      group.add(pewHolder);
      void tryAttachGlbModel('interior_prop_pew', pewHolder, {
        targetHeight: 1.32,
        maxExtent: 3.4,
        hideFallbackChildren: true
      });
    }
  } else if (theme === 'glasshouse') {
    // Arched Wrought-Iron Conservatory Ribs overhead
    const ribGeo = new THREE.TorusGeometry(11.3, 0.14, 6, 26, Math.PI);
    for (const rz of [-6.5, -2.0, 2.5, 7.0]) {
      const rib = new THREE.Mesh(ribGeo, ironMat);
      rib.position.set(0, 2.2, rz);
      rib.scale.set(1, 0.62, 1);
      group.add(rib);
    }
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, roomD), ironMat);
    ridge.position.set(0, 9.2, 0);
    group.add(ridge);

    // Glass conservatory upper window panels along walls
    const glassMat = new THREE.MeshBasicMaterial({
      color: 0x3b6e5c,
      transparent: true,
      opacity: 0.35
    });
    const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(18, 4.6), glassMat);
    backGlass.position.set(0, 6.2, -roomD / 2 + 0.45);
    group.add(backGlass);

    // Luminous Emerald Botanical Planters
    const emeraldGlowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0x4ef093,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    localSpriteMats.push(emeraldGlowMat);

    const bedGeo = new THREE.BoxGeometry(2.6, 0.85, 3.6);
    const soilGeo = new THREE.BoxGeometry(2.3, 0.14, 3.3);
    const frondGeo = new THREE.ConeGeometry(0.55, 1.8, 5);
    const bloomGeo = new THREE.SphereGeometry(0.2, 8, 6);
    const bloomMat = new THREE.MeshLambertMaterial({ color: 0x6ce39a, emissive: 0x1c5c36 });

    for (const side of [-1, 1]) {
      for (const pz of [-3.6, 2.8]) {
        const px = side * 8.6;
        const planterHolder = new THREE.Group();
        planterHolder.position.set(px, 0, pz);
        planterHolder.rotation.y = (side > 0 ? 0.5 : -0.5) + pz * 0.2;
        planterHolder.userData.noBatch = true;
        const bed = new THREE.Mesh(bedGeo, stoneArchMat);
        bed.position.set(0, 0.425, 0);
        const soil = new THREE.Mesh(soilGeo, wainscotMat);
        soil.position.set(0, 0.88, 0);
        planterHolder.add(bed, soil);

        for (let f = -1; f <= 1; f++) {
          const frond = new THREE.Mesh(frondGeo, f === 0 ? brightLeafMat : emeraldPlantMat);
          frond.position.set((f % 2) * 0.3, 1.75, f * 1.05);
          frond.rotation.z = side * -0.18;
          const bloom = new THREE.Mesh(bloomGeo, bloomMat);
          bloom.position.set(-side * 0.2, 2.45, f * 1.05);
          planterHolder.add(frond, bloom);
        }
        group.add(planterHolder);
        void tryAttachGlbModel('prop_botanical_plant', planterHolder, {
          targetHeight: 2.85,
          maxExtent: 3.1,
          hideFallbackChildren: true
        });
        const halo = new THREE.Sprite(emeraldGlowMat);
        halo.position.set(px, 2.2, pz);
        halo.scale.set(3.4, 3.4, 1);
        group.add(halo);
      }
    }
  } else if (theme === 'cistern') {
    // Shimmering Circular Star-Pool Mirror reflecting constellations beneath stone arches!
    const starTex = createStarPoolTexture();
    localTextures.push(starTex);

    const poolFloor = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 32),
      new THREE.MeshBasicMaterial({ map: starTex, transparent: true, opacity: 0.96 })
    );
    poolFloor.rotation.x = -Math.PI / 2;
    poolFloor.position.set(0, 0.03, 0.4);
    group.add(poolFloor);

    const shimmerRing = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 4.35, 32),
      new THREE.MeshBasicMaterial({
        map: starTex,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    shimmerRing.rotation.x = -Math.PI / 2;
    shimmerRing.position.set(0, 0.045, 0.4);
    shimmerRing.userData = { isStarRipple: true };
    group.add(shimmerRing);
    animatedProps.push(shimmerRing);

    // Low stone coping arcs with North/South entry gaps so player walks right across
    for (const [startA, lenA] of [
      [0.35, 2.44],
      [Math.PI + 0.35, 2.44]
    ] as [number, number][]) {
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(4.55, 0.22, 6, 18, lenA),
        stoneArchMat
      );
      rim.rotation.x = Math.PI / 2;
      rim.rotation.z = startA;
      rim.position.set(0, 0.14, 0.4);
      group.add(rim);
    }

    // Subterranean carved stone aqueduct arches spanning the cistern
    buildStoneArchway(0, -4.4, 17.5, 5.0, 0, 0.48);
    buildStoneArchway(0, 2.2, 17.5, 5.0, 0, 0.48);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      if (Math.abs(Math.cos(a)) < 0.35) continue;
      addCandle(group, Math.cos(a) * 4.9, 0.02, 0.4 + Math.sin(a) * 4.9, 0.82, true);
    }
  } else if (theme === 'nave' || theme === 'chapel') {
    // Stained-Glass Rose Window Medallion on the back wall (cached by ArcaneTextures.ts — never dispose locally!)
    const roseTex = createRoseWindowTexture(building.accentColor);
    sharedCachedTextures.add(roseTex);
    const roseSurround = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.24, 8, 24), stoneArchMat);
    roseSurround.position.set(0, 6.9, -roomD / 2 + 0.48);
    const roseDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.25, 24),
      new THREE.MeshBasicMaterial({ map: roseTex })
    );
    roseDisc.position.set(0, 6.9, -roomD / 2 + 0.56);
    group.add(roseSurround, roseDisc);

    // Carved Oak Church Pews along flanking rows (replacing boxy pews)
    const pewBaseGeo = new THREE.BoxGeometry(3.4, 0.62, 0.85);
    const pewBackGeo = new THREE.BoxGeometry(3.4, 0.92, 0.18);
    for (const side of [-1, 1]) {
      for (const pz of [0.2, 3.8]) {
        const px = side * 7.6;
        const pewHolder = new THREE.Group();
        pewHolder.position.set(px, 0, pz);
    contact(px,pz,4,2);
        pewHolder.userData.noBatch = true;
        const base = new THREE.Mesh(pewBaseGeo, stoneArchMat);
        base.position.set(0, 0.31, 0);
        const seat = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 0.72), planksMat);
        seat.position.set(0, 0.66, 0);
        const back = new THREE.Mesh(pewBackGeo, darkWoodMat);
        back.position.set(0, 1.05, 0.34);
        pewHolder.add(base, seat, back);
        group.add(pewHolder);
        void tryAttachGlbModel('interior_prop_pew', pewHolder, {
          targetHeight: 1.32,
          maxExtent: 3.35,
          hideFallbackChildren: true
        });
      }
    }

    // Swinging Brass Censer suspended from the ceiling near the Marble Dais
    const censerGroup = new THREE.Group();
    censerGroup.position.set(theme === 'nave' ? -3.1 : 3.1, 8.6, -4.4);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4.4, 5), ironMat);
    chain.position.y = -2.2;
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 7), copperMat);
    bowl.position.y = -4.55;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 8), copperMat);
    spire.position.y = -4.18;
    const incenseHalo = new THREE.Sprite(candleGlowMat);
    incenseHalo.position.set(0, -4.2, 0);
    incenseHalo.scale.set(1.8, 1.8, 1);
    censerGroup.add(chain, bowl, spire, incenseHalo);
    censerGroup.userData = { isCenser: true };
    group.add(censerGroup);
    animatedProps.push(censerGroup);

    if (theme === 'nave') {
      // Towering Cathedral Pipe Organ framing the Rose Window
      for (let i = -5; i <= 5; i++) {
        const dist = Math.abs(i);
        const h = dist <= 1 ? 3.2 : 7.6 - (dist - 2) * 0.45;
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, h, 8), copperMat);
        pipe.position.set(i * 0.78, 1.2 + h / 2, -roomD / 2 + 1.25);
        group.add(pipe);
      }
      const organCase = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.35, 1.1), darkWoodMat);
      organCase.position.set(0, 0.675, -roomD / 2 + 1.25);
      group.add(organCase);
    } else {
      // Chapel of Shapes & Miracles: Marble Reliquary Plinth with Real GLB Arcane Relic & Brass Armillary Sphere
      const miraclePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.92, 1.55, 14), daisMat);
      miraclePedestal.position.set(-7.6, 0.775, -4.2);
      const miracleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.84, 0.16, 14), daisMat);
      miracleCap.position.set(-7.6, 1.62, -4.2);
      const miracleRelicHolder = new THREE.Group();
      miracleRelicHolder.position.set(-7.6, 1.7, -4.2);
      miracleRelicHolder.userData.noBatch = true;
      const fallbackUrn = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.72, 10), copperMat);
      fallbackUrn.position.y = 0.36;
      miracleRelicHolder.add(fallbackUrn);
      void tryAttachGlbModel('arcane_relic', miracleRelicHolder, {
        targetHeight: 0.96,
        maxExtent: 1.05,
        hideFallbackChildren: true
      });
      const armillaryA = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.032, 6, 28), copperMat);
      armillaryA.position.set(-7.6, 2.25, -4.2);
      armillaryA.rotation.set(0.65, 0.4, 0);
      armillaryA.userData = { isAstrolabeRing: true, rx: 0.18, ry: 0.28, rz: 0.08 };
      const armillaryB = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.026, 6, 24), goldTrimMat);
      armillaryB.position.set(-7.6, 2.25, -4.2);
      armillaryB.rotation.set(-0.5, 1.1, 0.3);
      armillaryB.userData = { isAstrolabeRing: true, rx: -0.22, ry: -0.2, rz: 0.14 };
      const miracleGlow = new THREE.Sprite(candleGlowMat);
      miracleGlow.position.set(-7.6, 2.25, -4.2);
      miracleGlow.scale.set(1.9, 1.9, 1);
      group.add(miraclePedestal, miracleCap, miracleRelicHolder, armillaryA, armillaryB, miracleGlow);
      animatedProps.push(armillaryA, armillaryB);
    }
  } else if (theme === 'bastion') {
    // Carved stone archways, medieval Aries/Sulfur banners, wrought-iron chandelier, & twin braziers
    buildStoneArchway(0, -7.2, 7.6, 5.4, 0);
    buildStoneArchway(-9.6, -1.5, 3.4, 6.0, Math.PI / 2);
    buildStoneArchway(9.6, -1.5, 3.4, 6.0, Math.PI / 2);

    buildBanner(-6.2, 5.4, -roomD / 2 + 0.55, 0, crimsonVelvetMat);
    buildBanner(6.2, 5.4, -roomD / 2 + 0.55, 0, crimsonVelvetMat);
    buildBanner(-roomW / 2 + 0.55, 5.2, 2.2, Math.PI / 2, crimsonVelvetMat);
    buildBanner(roomW / 2 - 0.55, 5.2, 2.2, -Math.PI / 2, crimsonVelvetMat);

    buildChandelier(0, 7.4, -0.6, 8, 2.6);

    // Twin Iron Brazier Cauldrons flanking the dais (upgraded with PolyHaven CC0 prop_iron_cauldron.glb!)
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6d26 });
    for (const side of [-1, 1]) {
      const brazierHolder = new THREE.Group();
      brazierHolder.position.set(side * 4.6, 0, -5.8);
      brazierHolder.userData.noBatch = true;
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.42, 1.1, 8), ironMat);
      bowl.position.set(0, 0.55, 0);
      brazierHolder.add(bowl);
      void tryAttachGlbModel('prop_iron_cauldron', brazierHolder, {
        targetHeight: 1.18,
        maxExtent: 1.55,
        hideFallbackChildren: true
      });
      const fire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 6), emberMat);
      fire.position.set(side * 4.6, 1.45, -5.8);
      candleFlames.push(fire);
      const halo = new THREE.Sprite(candleGlowMat);
      halo.position.set(side * 4.6, 1.65, -5.8);
      halo.scale.set(3.2, 3.2, 1);
      group.add(brazierHolder, fire, halo);
    }
  } else if (theme === 'crypt') {
    // Carved stone archways, twin wrought-iron chandeliers, mourning banners, & sepulchral urns
    buildStoneArchway(0, -6.8, 7.4, 5.4, 0);
    buildStoneArchway(-9.6, -2.5, 3.6, 5.8, Math.PI / 2);
    buildStoneArchway(9.6, -2.5, 3.6, 5.8, Math.PI / 2);

    buildChandelier(-5.4, 7.3, -1.2, 6, 1.9);
    buildChandelier(5.4, 7.3, -1.2, 6, 1.9);

    const cryptBannerMat = fastLambert('Jacquard001', 0x264864, 2, 3);
    buildBanner(-6.2, 5.4, -roomD / 2 + 0.55, 0, cryptBannerMat);
    buildBanner(6.2, 5.4, -roomD / 2 + 0.55, 0, cryptBannerMat);

    for (const side of [-1, 1]) {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.2, 1.3), stoneArchMat);
      plinth.position.set(side * 8.4, 0.6, -5.8);
      const urnHolder = new THREE.Group();
      urnHolder.position.set(side * 8.4, 1.2, -5.8);
      urnHolder.userData.noBatch = true;
      const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, 1.05, 8), copperMat);
      urn.position.set(0, 0.52, 0);
      urnHolder.add(urn);
      void tryAttachGlbModel('prop_brass_urn', urnHolder, {
        targetHeight: 1.08,
        maxExtent: 1.05,
        hideFallbackChildren: true
      });
      group.add(plinth, urnHolder);
      addCandle(group, side * 8.4, 1.2, -5.0, 0.85, true);

      // Vigil Gothic Stone Statue guarding each side of the Crypt
      const cryptStatue = new THREE.Group();
      cryptStatue.position.set(side * 9.8, 0, -7.8);
      cryptStatue.rotation.y = side < 0 ? Math.PI * 0.2 : -Math.PI * 0.2;
      cryptStatue.userData.noBatch = true;
      group.add(cryptStatue);
      void tryAttachGlbModel('prop_gothic_statue', cryptStatue, {
        targetHeight: 2.55,
        maxExtent: 2.55,
        hideFallbackChildren: false
      });
    }
  } else if (theme === 'shop') {
    // Kensington Wax-Foundry: Apothecary wax-jars, wrought-iron chandelier, stone archway, & banners!
    buildStoneArchway(0, -6.8, 7.2, 5.8, 0);
    buildChandelier(0, 7.4, -0.5, 6, 2.2);
    buildBanner(-6.2, 5.4, -roomD / 2 + 0.55, 0, accentClothMat);
    buildBanner(6.2, 5.4, -roomD / 2 + 0.55, 0, accentClothMat);

    // Gothic apothecary cabinets replacing boxy wall racks (fallback keeps wax-jars if GLB unavailable)
    const jarGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.42, 7);
    const jarMats = [
      new THREE.MeshLambertMaterial({ color: 0xe8a848 }),
      new THREE.MeshLambertMaterial({ color: 0x9c2838 }),
      new THREE.MeshLambertMaterial({ color: 0x3b8a68 }),
      new THREE.MeshLambertMaterial({ color: 0x6f4ea8 }),
      waxMat
    ];

    for (const side of [-1, 1]) {
      const rx = side * 10.45;
      const rackHolder = new THREE.Group();
      rackHolder.position.set(rx, 0, -0.8);
      rackHolder.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      rackHolder.userData.noBatch = true;
      const rack = new THREE.Mesh(new THREE.BoxGeometry(5.2, 5.6, 0.95), darkWoodMat);
      rack.position.set(0, 2.8, 0);
      rackHolder.add(rack);
      for (let row = 0; row < 4; row++) {
        const sy = 1.0 + row * 1.25;
        const plank = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.1, 1.05), planksMat);
        plank.position.set(0, sy, 0.1);
        rackHolder.add(plank);
        for (let j = 0; j < 7; j++) {
          const jar = new THREE.Mesh(jarGeo, jarMats[(j + row) % jarMats.length]);
          jar.position.set(-2.2 + j * 0.72, sy + 0.26, 0.3);
          rackHolder.add(jar);
        }
      }
      group.add(rackHolder);
      void tryAttachGlbModel('interior_prop_cabinet', rackHolder, {
        targetHeight: 4.15,
        maxExtent: 4.4,
        hideFallbackChildren: true
      });
    }

    // Antique apothecary pedestal counter topped with real brass goblet & lantern GLBs
    const counterHolder = new THREE.Group();
    counterHolder.position.set(-7.8, 0, -4.4);
    contact(-7.8,-4.4,4.6,2.8);
    counterHolder.rotation.y = Math.PI / 2;
    counterHolder.userData.noBatch = true;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.2, 2.2), planksMat);
    counter.position.set(0, 0.6, 0);
    counterHolder.add(counter);
    group.add(counterHolder);
    void tryAttachGlbModel('interior_prop_table', counterHolder, {
      targetHeight: 1.22,
      maxExtent: 3.1,
      hideFallbackChildren: true
    });
    const shopGobletHolder = new THREE.Group();
    shopGobletHolder.position.set(-7.8, 1.22, -4.85);
    shopGobletHolder.userData.noBatch = true;
    const fallbackChalice = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.56, 10), copperMat);
    fallbackChalice.position.y = 0.28;
    shopGobletHolder.add(fallbackChalice);
    void tryAttachGlbModel('prop_brass_goblet', shopGobletHolder, {
      targetHeight: 0.62,
      maxExtent: 0.68,
      hideFallbackChildren: true
    });
    const shopLanternHolder = new THREE.Group();
    shopLanternHolder.position.set(-7.8, 1.22, -3.95);
    shopLanternHolder.userData.noBatch = true;
    const fallbackLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.52, 8), copperMat);
    fallbackLantern.position.y = 0.26;
    shopLanternHolder.add(fallbackLantern);
    void tryAttachGlbModel('prop_lantern', shopLanternHolder, {
      targetHeight: 0.68,
      maxExtent: 0.65,
      hideFallbackChildren: true
    });
    const shopLanternGlow = new THREE.Sprite(candleGlowMat);
    shopLanternGlow.position.set(-7.8, 1.62, -3.95);
    shopLanternGlow.scale.set(1.75, 1.75, 1);
    group.add(shopGobletHolder, shopLanternHolder, shopLanternGlow);
  } else if (theme === 'thelema_hall') {
    // =========================================================================
    // SUPER MYSTICAL TORONNO THELEMA MEETUP HALL
    // Blazing wall & floor torches, swirling ritual rings, crimson banners,
    // and dozens of empty crushed & upright beer cans scattered everywhere!
    // =========================================================================
    buildStoneArchway(0, -6.9, 8.4, 6.4, 0);
    buildChandelier(0, 7.2, -0.4, 8, 2.8);
    buildBanner(-6.8, 5.4, -roomD / 2 + 0.55, 0, accentClothMat);
    buildBanner(6.8, 5.4, -roomD / 2 + 0.55, 0, accentClothMat);
    buildBanner(-roomW / 2 + 0.55, 5.4, -3.5, Math.PI / 2, accentClothMat);
    buildBanner(roomW / 2 - 0.55, 5.4, -3.5, -Math.PI / 2, accentClothMat);

    // Floating mystical triple sigil rings rotating above the hall
    const mysticRingMat = new THREE.MeshBasicMaterial({
      color: 0xff9f38,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide
    });
    const mysticCrimsonMat = new THREE.MeshBasicMaterial({
      color: 0xd92b48,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide
    });
    const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.055, 8, 40), mysticRingMat);
    outerHalo.position.set(0, 5.4, -0.4);
    outerHalo.rotation.x = Math.PI / 2;
    outerHalo.userData = { isAstrolabeRing: true, rx: 0.14, ry: 0.35, rz: 0.08 };
    const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.045, 8, 32), mysticCrimsonMat);
    innerHalo.position.set(0, 5.4, -0.4);
    innerHalo.rotation.x = Math.PI / 2.4;
    innerHalo.userData = { isAstrolabeRing: true, rx: -0.22, ry: -0.28, rz: 0.15 };
    group.add(outerHalo, innerHalo);
    animatedProps.push(outerHalo, innerHalo);

    // 14 Blazing Torches (8 wall iron sconces + 6 tall floor torch braziers!)
    const ironMat = new THREE.MeshLambertMaterial({ color: 0x1a171c });
    const torchWoodMat = new THREE.MeshLambertMaterial({ color: 0x3b2416 });
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6b1a });
    const brightTorchFlameMat = new THREE.MeshBasicMaterial({ color: 0xffc847 });
    const torchShaftGeo = new THREE.CylinderGeometry(0.06, 0.045, 0.95, 7);
    const torchCupGeo = new THREE.CylinderGeometry(0.18, 0.08, 0.24, 8);
    const torchFlameGeo = new THREE.ConeGeometry(0.18, 0.56, 7);
    const torchInnerFlameGeo = new THREE.ConeGeometry(0.11, 0.36, 6);

    const addBlazingTorch = (tx: number, ty: number, tz: number, tallStand: boolean): void => {
      const holder = new THREE.Group();
      holder.position.set(tx, ty, tz);
      holder.userData.noBatch = true;
      const fallbackGroup = new THREE.Group();
      if (tallStand) {
        const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.14, 1.95, 8), ironMat);
        stand.position.y = 0.98;
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.34, 8), ironMat);
        bowl.position.y = 2.02;
        const coals = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), emberMat);
        coals.position.y = 2.15;
        fallbackGroup.add(stand, bowl, coals);
      } else {
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.24), ironMat);
        const shaft = new THREE.Mesh(torchShaftGeo, torchWoodMat);
        shaft.position.set(0, 0.36, 0);
        const cup = new THREE.Mesh(torchCupGeo, ironMat);
        cup.position.set(0, 0.84, 0);
        fallbackGroup.add(bracket, shaft, cup);
      }
      holder.add(fallbackGroup);
      void tryAttachGlbModel('prop_gothic_torch', fallbackGroup, {
        targetHeight: tallStand ? 2.2 : 1.15,
        hideFallbackChildren: true
      });
      const fy = tallStand ? 2.34 : 1.24;
      const flame = new THREE.Mesh(torchFlameGeo, emberMat);
      flame.position.set(0, fy, 0);
      const inner = new THREE.Mesh(torchInnerFlameGeo, brightTorchFlameMat);
      inner.position.set(0, fy - 0.06, 0);
      holder.add(flame, inner);
      candleFlames.push(flame, inner);

      const glow = new THREE.Sprite(candleGlowMat);
      glow.position.set(0, fy + 0.12, 0);
      glow.scale.set(tallStand ? 3.2 : 2.6, tallStand ? 3.2 : 2.6, 1);
      holder.add(glow);
      group.add(holder);
    };

    // 8 wall torches around the sanctuary perimeter
    for (const wx of [-7.5, -3.2, 3.2, 7.5]) {
      addBlazingTorch(wx, 3.3, -roomD / 2 + 0.65, false);
    }
    for (const wz of [-4.2, 1.6]) {
      addBlazingTorch(-roomW / 2 + 0.65, 3.3, wz, false);
      addBlazingTorch(roomW / 2 - 0.65, 3.3, wz, false);
    }
    // 6 tall roaring floor torch braziers framing the room
    for (const [fx, fz] of [
      [-6.8, -4.8],
      [6.8, -4.8],
      [-7.6, 0.6],
      [7.6, 0.6],
      [-5.6, 4.9],
      [5.6, 4.9]
    ]) {
      addBlazingTorch(fx, 0, fz, true);
    }

    // Single warm flickering torchlight pool inside the mystical chamber (keeps Firefox interior shader fast!)
    const torchLightA = new THREE.PointLight(0xff8430, 3.0, 28, 1.4);
    torchLightA.position.set(0, 4.4, -0.5);
    group.add(torchLightA);

    // 2 carved wooden lodge tables covered with empty beer cans & coasters (upgraded with interior_prop_table.glb!)
    for (const tx of [-5.8, 5.8]) {
      const tableHolder = new THREE.Group();
      tableHolder.position.set(tx, 0, -1.2);
      tableHolder.userData.noBatch = true;
      const fallbackTable = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 1.35), planksMat);
      fallbackTable.position.y = 0.48;
      tableHolder.add(fallbackTable);
      group.add(tableHolder);
      void tryAttachGlbModel('interior_prop_table', tableHolder, {
        targetHeight: 0.96,
        maxExtent: 2.65,
        hideFallbackChildren: true
      });
    }

    // 40 Empty Beer Cans scattered across the floor & tables (some upright, most tipped/crushed!)
    const canGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.28, 9);
    const canRimGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.025, 9);
    const rimMat = new THREE.MeshLambertMaterial({ color: 0xd8dde6 });
    const canColors = [0x1c7a45, 0xd4a428, 0xb82830, 0x2a5a94, 0xc7ccd6, 0x266b3c];
    const canMats = canColors.map((c) => new THREE.MeshLambertMaterial({ color: c }));
    const canRng = createSeededRng(hashBuildingSeed('thelema-beer-cans-418'));

    const placeBeerCan = (cx: number, cy: number, cz: number, tipped: boolean, colorIdx: number): void => {
      const canGroup = new THREE.Group();
      const body = new THREE.Mesh(canGeo, canMats[colorIdx % canMats.length]);
      const rim = new THREE.Mesh(canRimGeo, rimMat);
      rim.position.y = 0.145;
      canGroup.add(body, rim);
      canGroup.position.set(cx, tipped ? cy + 0.085 : cy + 0.14, cz);
      if (tipped) {
        canGroup.rotation.z = Math.PI / 2;
        canGroup.rotation.y = canRng() * Math.PI * 2;
      } else {
        canGroup.rotation.y = canRng() * Math.PI * 2;
      }
      group.add(canGroup);
    };

    // 14 cans on the two tables
    for (let i = 0; i < 14; i++) {
      const side = i < 7 ? -5.8 : 5.8;
      placeBeerCan(
        side + (canRng() - 0.5) * 2.1,
        0.96,
        -1.2 + (canRng() - 0.5) * 0.95,
        canRng() > 0.55,
        i
      );
    }
    // 26 empty cans scattered all over the ritual floor
    for (let i = 0; i < 26; i++) {
      const cx = (canRng() - 0.5) * 14.5;
      const cz = -4.2 + canRng() * 9.8;
      placeBeerCan(cx, 0.01, cz, canRng() > 0.28, i + 2);
    }
  } else if (theme === 'dillon_shop') {
    // =========================================================================
    // DILLON'S SUNLIT SPADINA BOOKSTORE EPILOGUE
    // Warm golden morning sunlight, cedar shelves full of books, oak window
    // table with brass lamp, steaming kettle, copper peppermint bowl, sleeping
    // black cat, and Dillon's handwritten counter note!
    // =========================================================================
    const sunFill = new THREE.HemisphereLight(0xfff6e0, 0xb88b5a, 1.35);
    const sunBeamLight = new THREE.PointLight(0xffe7b3, 2.6, 28, 1.2);
    sunBeamLight.position.set(0, 6.8, 1.8);
    if(nightShop) {
      roomLight.position.set(-3.75,2.1,-2.8);
      roomLight.intensity=4.2;
      roomLight.distance=9;
      roomLight.decay=1.8;
      sunBeamLight.position.set(3.6,2.4,-2.5);
      sunBeamLight.color.setHex(0xf2aa64);
      sunBeamLight.intensity=1.85;
      sunBeamLight.distance=8;
      group.add(sunBeamLight);
    } else group.add(sunFill, sunBeamLight);

    // Tall sunlit storefront windows along the back wall with warm morning sky glow
    const skyGlassMat = new THREE.MeshBasicMaterial({ color: nightShop ? 0x182439 : 0xffeec9 });
    const windowFrameMat = new THREE.MeshLambertMaterial({ color: 0x5c3e26 });
    for (const wx of [-5.2, 0, 5.2]) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4), skyGlassMat);
      pane.position.set(wx, 4.2, -roomD / 2 + 0.25);
      const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 0.14), windowFrameMat);
      mullionV.position.set(wx, 4.2, -roomD / 2 + 0.3);
      const mullionH = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 0.14), windowFrameMat);
      mullionH.position.set(wx, 4.2, -roomD / 2 + 0.3);
      group.add(pane, mullionV, mullionH);
    }

    // Slanted golden sunlight pools on the cedar floor
    if (!nightShop) {
    const sunPoolMat = new THREE.MeshBasicMaterial({
      color: 0xffebb8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    });
    for (const wx of [-4.6, 0, 4.6]) {
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.6), sunPoolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(wx, 0.03, -2.2);
      group.add(pool);
    }
    }

    // Cedar bookcases progressively filling with colorful arcane spines as Dillon collects more books!
    const spineMats = [
      new THREE.MeshLambertMaterial({ color: 0x9e3240 }),
      new THREE.MeshLambertMaterial({ color: 0x2f6c52 }),
      new THREE.MeshLambertMaterial({ color: 0x325285 }),
      new THREE.MeshLambertMaterial({ color: 0xc99638 }),
      new THREE.MeshLambertMaterial({ color: 0x734482 }),
      new THREE.MeshLambertMaterial({ color: 0xb26236 }),
      new THREE.MeshLambertMaterial({ color: 0x3b7a78 })
    ];
    const bookGeo = new THREE.BoxGeometry(0.18, 0.48, 0.34);
    // Start modest (~16 spines) and steadily pack all 224 wall slots as Dillon gathers volumes (0 -> 55+ books)
    const maxShelfBooks = 224;
    const targetShelfBooks = Math.min(maxShelfBooks, 16 + Math.max(0, ownedBookCount) * 4);
    let placedShelfBooks = 0;
    for (let shelf = 0; shelf < 4; shelf++) {
      const sy = 0.9 + shelf * 1.05;
      for (const side of [-1, 1]) {
        const bx = side * (roomW / 2 - 0.85);
        if (shelf === 0) {
          // Thin backboard flush against the wall so shelf books stand cleanly IN FRONT and never hide inside wood!
          const caseBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.9, 9.2), darkWoodMat);
          caseBack.position.set(bx + side * 0.34, 2.45, -0.4);
          group.add(caseBack);
          const hit = new THREE.Mesh(new THREE.BoxGeometry(0.94, 4.9, 9.2), new THREE.MeshBasicMaterial({ visible: false }));
          hit.position.set(bx, 2.45, -0.4);
          registerShelf(hit);
          group.add(hit);
        }
        const plank = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 9.0), planksMat);
        plank.position.set(bx - side * 0.06, sy, -0.4);
        group.add(plank);
        for (let b = 0; b < 28; b++) {
          if (placedShelfBooks >= targetShelfBooks) continue;
          placedShelfBooks++;
          const book = new THREE.Mesh(bookGeo, spineMats[(b + shelf * 3) % spineMats.length]);
          const hScale = 0.86 + ((b * 7 + shelf * 5) % 5) * 0.08;
          book.scale.set(1, hScale, 1);
          book.position.set(bx - side * 0.16, sy + 0.04 + 0.24 * hScale, -4.6 + b * 0.31);
          book.rotation.y = Math.PI / 2;
          group.add(book);
        }
      }
    }

    // Central oak display table & double-sided browsing racks right in view — fills dramatically as books accumulate!
    if (ownedBookCount >= 6) {
      const islandW = 4.6;
      const islandBase = new THREE.Mesh(new THREE.BoxGeometry(islandW, 0.96, 1.35), darkWoodMat);
      islandBase.position.set(0, 0.48, 2.2);
      const islandTop = new THREE.Mesh(new THREE.BoxGeometry(islandW + 0.18, 0.09, 1.48), planksMat);
      islandTop.position.set(0, 0.98, 2.2);
      const islandDivider = new THREE.Mesh(new THREE.BoxGeometry(islandW - 0.1, 0.56, 0.12), darkWoodMat);
      islandDivider.position.set(0, 1.3, 2.2);
      group.add(islandBase, islandTop, islandDivider);
      const islandCount = Math.min(44, Math.floor((ownedBookCount - 4) * 1.1));
      for (let i = 0; i < islandCount; i++) {
        const rowSide = i % 2 === 0 ? -1 : 1;
        const colIdx = Math.floor(i / 2);
        const bk = new THREE.Mesh(bookGeo, spineMats[(i * 5 + 1) % spineMats.length]);
        const hs = 0.88 + (i % 4) * 0.08;
        bk.scale.set(1, hs, 1);
        bk.position.set(-islandW * 0.45 + colIdx * 0.195, 1.03 + 0.24 * hs, 2.2 + rowSide * 0.32);
        group.add(bk);
      }
    }

    // Progressive floor, window-table & counter folio stacks appearing as Dillon's personal collection grows!
    const stackSpots: Array<{ x: number; z: number; baseY: number; minBooks: number; count: number }> = [
      { x: -0.43, z: -5.15, baseY: 1.16, minBooks: 2, count: 5 },
      { x: 0.43, z: -5.25, baseY: 1.16, minBooks: 4, count: 6 },
      { x: -4.6, z: -3.7, baseY: 0, minBooks: 6, count: 7 },
      { x: 4.3, z: -1.1, baseY: 0, minBooks: 10, count: 8 },
      { x: -5.6, z: 0.5, baseY: 0, minBooks: 15, count: 9 },
      { x: 5.2, z: -3.8, baseY: 0, minBooks: 20, count: 9 },
      { x: -3.25, z: 2.2, baseY: 0, minBooks: 26, count: 10 },
      { x: 3.25, z: 2.4, baseY: 0, minBooks: 32, count: 10 },
      { x: -7.1, z: -3.0, baseY: 0, minBooks: 40, count: 11 },
      { x: 7.1, z: -3.0, baseY: 0, minBooks: 48, count: 11 },
      { x: -3.8, z: 4.1, baseY: 0, minBooks: 58, count: 12 },
      { x: 3.8, z: 4.1, baseY: 0, minBooks: 68, count: 12 }
    ];
    const flatBookGeo = new THREE.BoxGeometry(0.52, 0.12, 0.38);
    for (let sIdx = 0; sIdx < stackSpots.length; sIdx++) {
      const sp = stackSpots[sIdx];
      if (ownedBookCount < sp.minBooks) continue;
      const visibleInStack = Math.min(sp.count, 3 + Math.floor((ownedBookCount - sp.minBooks) / 2));
      for (let k = 0; k < visibleInStack; k++) {
        const fb = new THREE.Mesh(flatBookGeo, spineMats[(sIdx * 3 + k) % spineMats.length]);
        fb.position.set(sp.x, sp.baseY + 0.06 + k * 0.122, sp.z);
        fb.rotation.y = ((sIdx * 17 + k * 11) % 7 - 3) * 0.12;
        group.add(fb);
      }
    }

    // Small round oak window table with warm brass lantern, copper peppermint bowl & shortbread plate
    const oakTable = new THREE.Group();
    oakTable.position.set(-3.4, 0, -2.6);
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.1, 18), planksMat);
    tableTop.position.y = 1.02;
    const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 1.0, 10), darkWoodMat);
    tableLeg.position.y = 0.5;
    const shopDeskLamp = new THREE.Group();
    shopDeskLamp.position.set(-0.35, 1.07, -0.2);
    shopDeskLamp.userData.noBatch = true;
    const brassLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.45, 10), copperMat);
    brassLampBase.position.y = 0.22;
    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.28, 12),
      new THREE.MeshBasicMaterial({ color: 0xffe49e })
    );
    lampShade.position.y = 0.5;
    shopDeskLamp.add(brassLampBase, lampShade);
    void tryAttachGlbModel('prop_lantern', shopDeskLamp, {
      targetHeight: 0.52,
      maxExtent: 0.46,
      hideFallbackChildren: true
    });
    const mintBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.14, 12), copperMat);
    mintBowl.position.set(0.38, 1.14, 0.22);
    const tableBase=new THREE.Group();
    tableBase.userData.noBatch=true;
    tableBase.add(tableTop,tableLeg);
    oakTable.add(tableBase, shopDeskLamp, mintBowl);
    void tryAttachGlbModel('round_wooden_table_01',tableBase,{
      targetHeight:1.07,maxExtent:2.3,hideFallbackChildren:true
    });
    group.add(oakTable);

    // Steaming copper kettle on a carved wooden side table + animated steam puff (upgraded with real GLBs!)
    const kettleCounterHolder = new THREE.Group();
    kettleCounterHolder.position.set(3.6, 0, -2.5);
    kettleCounterHolder.userData.noBatch = true;
    const kettleCounter = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.05, 1.1), planksMat);
    kettleCounter.position.y = 0.525;
    kettleCounterHolder.add(kettleCounter);
    void tryAttachGlbModel('wooden_table_02', kettleCounterHolder, {
      targetHeight: 1.05,
      maxExtent: 2.4,
      hideFallbackChildren: true
    });
    const kettleHolder = new THREE.Group();
    kettleHolder.position.set(3.4, 1.05, -2.5);
    kettleHolder.userData.noBatch = true;
    const kettleBody = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), copperMat);
    kettleBody.position.y = 0.22;
    kettleHolder.add(kettleBody);
    void tryAttachGlbModel('prop_brass_urn', kettleHolder, {
      targetHeight: 0.48,
      maxExtent: 0.52,
      hideFallbackChildren: true
    });
    group.add(kettleCounterHolder, kettleHolder);

    const steamPuff = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xfff5e4,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    steamPuff.position.set(3.4, 1.65, -2.5);
    steamPuff.scale.set(0.65, 0.65, 1);
    steamPuff.userData = { isVapourSprite: true, baseX: 3.4, baseY: 1.55, speed: 0.55, phase: 0.2 };
    localSpriteMats.push(steamPuff.material);
    group.add(steamPuff);
    animatedProps.push(steamPuff);

    // Sleeping animated black cat curled peacefully on a velvet floor cushion by the window table
    const catCushion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.68, 0.16, 14),
      new THREE.MeshLambertMaterial({ color: 0x7d2938 })
    );
    catCushion.position.set(-1.6, 0.08, -2.1);
    const catHolder = new THREE.Group();
    catHolder.position.set(-1.6, 0.16, -2.1);
    catHolder.rotation.y = 0.5;
    catHolder.userData.noBatch = true;
    void tryAttachGlbModel('cat_animated', catHolder, { targetHeight: 0.56, maxExtent: 0.85, hideFallbackChildren: true });
    group.add(catCushion, catHolder);

    // Rich real CC0 bookstore furniture GLBs so Dillon's bookshop looks warm, lived-in, and complete!
    const shopFurniture: Array<{ slot: ModelSlotId; x: number; z: number; rotY: number; h: number; maxE: number }> = [
      { slot: 'interior_prop_bookshelf', x: -8.6, z: -5.4, rotY: Math.PI / 2, h: 3.1, maxE: 3.4 },
      { slot: 'interior_prop_bookshelf', x: -8.6, z: 1.4, rotY: Math.PI / 2, h: 3.1, maxE: 3.4 },
      { slot: 'interior_prop_bookshelf', x: 8.6, z: -5.4, rotY: -Math.PI / 2, h: 3.1, maxE: 3.4 },
      { slot: 'interior_prop_bookshelf', x: 8.6, z: 1.4, rotY: -Math.PI / 2, h: 3.1, maxE: 3.4 },
      { slot: 'wooden_table_02', x: 0, z: -5.2, rotY: 0, h: 1.15, maxE: 2.6 },
      { slot: 'interior_prop_armchair', x: -5.2, z: -1.4, rotY: 0.7, h: 1.45, maxE: 1.7 },
      { slot: 'interior_prop_settee', x: 5.4, z: 1.8, rotY: -2.2, h: 1.35, maxE: 2.5 },
      { slot: 'interior_prop_clock', x: -6.2, z: -8.0, rotY: 0.15, h: 2.85, maxE: 2.9 },
      { slot: 'interior_prop_cabinet', x: 6.2, z: -8.0, rotY: -0.15, h: 2.85, maxE: 3.0 },
      { slot: 'prop_botanical_plant', x: -3.2, z: -7.5, rotY: 0.3, h: 1.45, maxE: 1.4 },
      { slot: 'prop_botanical_plant', x: 3.2, z: -7.5, rotY: -0.4, h: 1.45, maxE: 1.4 }
    ];
    for (const item of shopFurniture) {
      const fh = new THREE.Group();
      fh.position.set(item.x, 0, item.z);
      fh.rotation.y = item.rotY;
      fh.userData.noBatch = true;
      if (item.slot === 'interior_prop_bookshelf') registerShelf(fh);
      group.add(fh);
      void tryAttachGlbModel(item.slot, fh, { targetHeight: item.h, maxExtent: item.maxE, hideFallbackChildren: false });
    }

    // Clickable Bookstore Counter & Handwritten Opening-Day Note (explains what this room is!)
    const counterClickZone = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 1.8, 1.8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    counterClickZone.position.set(0, 0.9, -5.2);
    counterClickZone.userData = { interactType: 'dillon_bookstore' };
    group.add(counterClickZone);
  } else if (theme === 'parlour') {
    // Warm drawing-room salon: fireplace mantle, framed portraits, bookcases,
    // soft area rugs, velvet lounge armchairs, low tea tables with teacups, and warm lamps.
    const parlourFill = new THREE.HemisphereLight(0xfff1e6, 0x83748f, dim ? .38 : .6);
    group.add(parlourFill);
    roomLight.color.setHex(0xfbd6ad);
    roomLight.intensity = dim ? 9 : 12.5;

    const velvetColor = houseProfile?.carpetColor ?? 0x6b2f26;
    const rugBorderColor = houseProfile?.carpetBorderColor ?? 0xe6c17d;
    const woodTint = houseProfile?.furnitureTint ?? 0x633b28;

    const parlourVelvetMat = furnitureMat('cloth',velvetColor);
    const parlourCushionMat = furnitureMat('cloth',houseProfile?.bannerColor ?? velvetColor);
    let rugVariation = 0;
    const parlourRugTrimMat = furnitureMat('cloth',rugBorderColor);
    const mahoganyMat = furnitureMat('wood',finishTint(woodTint,.74));
    const porcelainMat = new THREE.MeshLambertMaterial({ color: 0xf5efe4 });
    const teaLiquidMat = new THREE.MeshLambertMaterial({ color: 0x9e531e });
    const biscuitMat = new THREE.MeshLambertMaterial({ color: 0xd9a864 });
    const shadeGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe8b0 });
    const lampHaloMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffd280,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    localSpriteMats.push(lampHaloMat);

    // Three soft drawing-room area rugs (center hearth rug + left & right lounge rugs)
    const addSalonRug = (rx: number, rz: number, rw: number, rd: number): void => {
      const parlourRugMat = wovenRug(velvetColor, rugVariation++);
      sharedCachedMaterials.add(parlourRugMat);
      const border = new THREE.Mesh(new THREE.PlaneGeometry(rw + 0.12, rd + 0.12), parlourRugTrimMat);
      border.rotation.x = -Math.PI / 2;
      border.position.set(rx, 0.018, rz);
      border.renderOrder = 1;
      const rug = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), parlourRugMat);
      rug.rotation.x = -Math.PI / 2;
      rug.position.set(rx, 0.024, rz);
      rug.renderOrder = 2;
      group.add(border, rug);
    };
    addSalonRug(0, -3.2, 4.5, 6.2);
    addSalonRug(-5.65, -1.3, 5.6, 5.8);
    addSalonRug(5.65, -1.3, 5.6, 5.8);

    // Warm mahogany wall pilasters + shaded brass drawing-room wall lamps
    const parlourWallLampShadeGeo = new THREE.ConeGeometry(0.26, 0.28, 10, 1, true);
    const addWallLamp = (lx: number, ly: number, lz: number, wall: Sconce["wall"]): void => {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.32), goldTrimMat);
      bracket.position.set(lx, ly, lz);
      const shade = new THREE.Mesh(parlourWallLampShadeGeo, shadeGlowMat);
      shade.position.set(lx, ly + 0.24, lz);
      const back = wall === 0;
      sconces.push({wall, position:shade.position.clone(),
        postHalfWidth: back ? .275 : 0, postDepth: back ? .355 : 0});
      const halo = new THREE.Sprite(lampHaloMat);
      halo.position.set(lx, ly + 0.22, lz);
      halo.scale.set(2.1, 2.1, 1);
      group.add(bracket, shade, halo);
    };
    for (const wx of backBays) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.55, wallBodyH, 0.45), mahoganyMat);
      pil.position.set(wx, wallBodyH / 2, -roomD / 2 + 0.48);
      group.add(pil);
      addWallLamp(wx, 3.65, -roomD / 2 + 0.85, 0);
    }
    for (const side of [-1, 1]) {
      for (const wz of sideBays) {
        addWallLamp(side * (roomW / 2 - 0.82), 3.65, wz, side < 0 ? 1 : 2);
      }
    }

    // Back-wall carved mahogany fireplace & warm hearth (replaces occult altar completely)
    const hearth = new THREE.Group();
    hearth.position.set(0, 0, -roomD / 2 + 0.82);
    const hearthSlab = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 1.55), waxMat);
    hearthSlab.position.set(0, 0.07, 0.35);
    const fireboxBack = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.05, 0.72), obsidianMat);
    fireboxBack.position.set(0, 1.05, -0.39);
    const leftJamb = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.55, 0.92), mahoganyMat);
    leftJamb.position.set(-1.62, 1.28, 0.05);
    const rightJamb = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.55, 0.92), mahoganyMat);
    rightJamb.position.set(1.62, 1.28, 0.05);
    const mantleFrieze = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.56, 0.96), mahoganyMat);
    mantleFrieze.position.set(0, 2.48, 0.06);
    const mantleShelf = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.18, 1.18), darkWoodMat);
    mantleShelf.position.set(0, 2.84, 0.14);
    const fender = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.16, 0.14), goldTrimMat);
    fender.position.set(0, 0.22, 0.78);
    // Hearth logs & gentle fireplace flames
    const logGeo = new THREE.CylinderGeometry(0.14, 0.16, 1.25, 7);
    const logA = new THREE.Mesh(logGeo, darkWoodMat);
    logA.rotation.z = Math.PI / 2;
    logA.rotation.y = 0.25;
    logA.position.set(-0.15, 0.32, 0.12);
    const logB = new THREE.Mesh(logGeo, darkWoodMat);
    logB.rotation.z = Math.PI / 2;
    logB.rotation.y = -0.32;
    logB.position.set(0.18, 0.42, 0.14);
    tendFire=carvedHearth(hearth,daisMat,goldTrimMat,ironMat);
    contact(0,-8.56,6.3,2.8);
    const fireGlow = new THREE.Sprite(lampHaloMat);
    fireGlow.position.set(0, 0.92, 0.65);
    fireGlow.scale.set(3.4, 2.8, 1);
    // Brass mantle clock & twin porcelain vases
    const clockBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.54, 0.32), darkWoodMat);
    clockBody.position.set(0, 3.2, 0.12);
    const clockDial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 14), porcelainMat);
    clockDial.rotation.x = Math.PI / 2;
    clockDial.position.set(0, 3.22, 0.29);
    for (const angle of [-.9,1.2]) {
      const hand=new THREE.Mesh(new THREE.BoxGeometry(.016,.145,.014),ironMat);
      hand.position.set(-Math.sin(angle)*.066,3.22+Math.cos(angle)*.066,.32);
      hand.rotation.z=angle;
      hearth.add(hand);
    }
    for (const vx of [-1.65, 1.65]) {
      const vaseHolder = new THREE.Group();
      vaseHolder.position.set(vx, 2.93, 0.14);
      vaseHolder.userData.noBatch = true;
      const fallbackVase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.56, 10), porcelainMat);
      fallbackVase.position.y = 0.28;
      vaseHolder.add(fallbackVase);
      void tryAttachGlbModel('prop_brass_urn', vaseHolder, {
        targetHeight: 0.56,
        maxExtent: 0.5,
        hideFallbackChildren: true
      });
      hearth.add(vaseHolder);
    }
    hearth.add(
      hearthSlab,
      fireboxBack,
      leftJamb,
      rightJamb,
      mantleFrieze,
      mantleShelf,
      fender,
      logA,
      logB,
      fireGlow,
      clockBody,
      clockDial
    );
    group.add(hearth);

    // Unique stylized public-domain museum wall paintings (ZERO duplicates across all houses & parlours!)
    const assignedPaintings = HOUSE_PAINTING_ASSIGNMENTS[building.id] ?? [];
    const paintingSlots: [number, number, number, number, number, number][] = [
      [0, 5.75, -roomD / 2 + 0.54, 2.5, 3.0, 0],
      [-6.1, 5.15, -roomD / 2 + 0.54, 1.85, 2.35, 0],
      [6.1, 5.15, -roomD / 2 + 0.54, 1.85, 2.35, 0],
      [-roomW / 2 + 0.54, 5.1, -0.9, 1.9, 2.4, Math.PI / 2],
      [roomW / 2 - 0.54, 5.1, -0.9, 1.9, 2.4, -Math.PI / 2]
    ];
    const portraitBaseSeed = hashBuildingSeed(`portraits:${building.id}`);
    const addFramedPortrait = (
      px: number,
      py: number,
      pz: number,
      pw: number,
      ph: number,
      rotY: number,
      paintingNum: number | null,
      fallbackIdx: number
    ): void => {
      const tex: THREE.Texture =
        paintingNum !== null
          ? getSharedMuseumPaintingTexture(paintingNum)
          : (() => {
              const t = createSalonPortraitTexture(portraitBaseSeed + fallbackIdx, building.accentColor);
              localTextures.push(t);
              return t;
            })();
      const frameGroup = new THREE.Group();
      frameGroup.position.set(px, py, pz);
      frameGroup.rotation.y = rotY;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.34, ph + 0.34, 0.16), goldTrimMat);
      const painting = new THREE.Mesh(
        new THREE.PlaneGeometry(pw, ph),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      painting.position.z = 0.095;
      frameGroup.add(frame, painting);
      registerPainting(frameGroup, paintingNum ?? fallbackIdx);
    };
    assignedPaintings.forEach((paintingNum, slotIdx) => {
      const slot = paintingSlots[slotIdx];
      if (!slot) return;
      addFramedPortrait(slot[0], slot[1], slot[2], slot[3], slot[4], slot[5], paintingNum, slotIdx);
    });

    // Bookcases flanking both side walls
    buildBookshelf(-10.8, -5.2, 0, false, 11);
    buildBookshelf(-10.8, 3.0, 0, false, 13);
    buildBookshelf(10.8, -5.2, Math.PI, false, 17);
    buildBookshelf(10.8, 3.0, Math.PI, false, 19);

    // Helper: Plush velvet lounge armchair (upgraded with real interior_prop_armchair.glb!)
    const addVelvetArmchair = (ax: number, az: number, rotY: number): void => {
    contact(ax,az,2.4,2.4);
      const chair = new THREE.Group();
      chair.position.set(ax, 0, az);
      chair.rotation.y = rotY;
      chair.userData.noBatch = true;
      const legGeo = new THREE.CylinderGeometry(0.055, 0.04, 0.34, 6);
      for (const [lx, lz] of [[-0.5, -0.45], [0.5, -0.45], [-0.5, 0.45], [0.5, 0.45]]) {
        const leg = new THREE.Mesh(legGeo, darkWoodMat);
        leg.position.set(lx, 0.17, lz);
        chair.add(leg);
      }
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.34, 1.06), parlourVelvetMat);
      seat.position.set(0, 0.5, 0);
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.16, 0.9), parlourCushionMat);
      cushion.position.set(0, 0.72, 0.05);
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.08, 0.28), parlourVelvetMat);
      backrest.position.set(0, 1.12, -0.42);
      const armGeo = new THREE.BoxGeometry(0.22, 0.52, 1.04);
      const armL = new THREE.Mesh(armGeo, parlourVelvetMat);
      armL.position.set(-0.56, 0.82, 0);
      const armR = new THREE.Mesh(armGeo, parlourVelvetMat);
      armR.position.set(0.56, 0.82, 0);
      const trimBar = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.08), mahoganyMat);
      trimBar.position.set(0, 1.66, -0.42);
      chair.add(seat, cushion, backrest, armL, armR, trimBar);
      void tryAttachGlbModel('interior_prop_armchair', chair, {
        targetHeight: 1.46,
        maxExtent: 1.68,
        hideFallbackChildren: true
      });
      group.add(chair);
    };

    // Helper: Low round mahogany tea table with porcelain teapot, teacups, biscuits & warm table lamp
    const addTeaTable = (tx: number, tz: number): void => {
    contact(tx,tz,3.8,3.8);
      const tbl = new THREE.Group();
      tbl.position.set(tx, 0, tz);
      const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.12, 12), darkWoodMat);
      baseFoot.position.y = 0.06;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.72, 10), mahoganyMat);
      stem.position.y = 0.44;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.94, 0.1, 20), mahoganyMat);
      top.position.y = 0.84;
      const brassRim = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.024, 6, 24), goldTrimMat);
      brassRim.rotation.x = Math.PI / 2;
      brassRim.position.y = 0.86;
      tbl.add(baseFoot, stem, top, brassRim);

      // Porcelain teapot
      const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), porcelainMat);
      potBody.position.set(-0.22, 1.04, -0.14);
      const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), goldTrimMat);
      potLid.position.set(-0.22, 1.22, -0.14);
      const potSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.22, 6), porcelainMat);
      potSpout.position.set(-0.05, 1.07, -0.14);
      potSpout.rotation.z = -0.85;
      tbl.add(potBody, potLid, potSpout);

      // Two porcelain teacups on saucers with warm amber tea
      for (const [cx, cz] of [[-0.28, 0.34], [0.36, -0.26]]) {
        const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.025, 12), porcelainMat);
        saucer.position.set(cx, 0.905, cz);
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.062, 0.11, 10), porcelainMat);
        cup.position.set(cx, 0.97, cz);
        const tea = new THREE.Mesh(new THREE.CircleGeometry(0.072, 10), teaLiquidMat);
        tea.rotation.x = -Math.PI / 2;
        tea.position.set(cx, 1.022, cz);
        tbl.add(saucer, cup, tea);
      }

      // Small biscuit plate
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.025, 12), porcelainMat);
      plate.position.set(0.32, 0.905, 0.28);
      tbl.add(plate);
      for (const [bx, bz] of [[0.27, 0.26], [0.37, 0.3], [0.31, 0.33]]) {
        const bsc = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 8), biscuitMat);
        bsc.position.set(bx, 0.935, bz);
        tbl.add(bsc);
      }

      // Warm brass table lamp with glowing cream parchment shade
      const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.15, 0.42, 10), goldTrimMat);
      lampBase.position.set(0.02, 1.1, 0.02);
      const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.28, 12), shadeGlowMat);
      lampShade.position.set(0.02, 1.42, 0.02);
      const lampGlow = new THREE.Sprite(lampHaloMat);
      lampGlow.position.set(0.02, 1.4, 0.02);
      lampGlow.scale.set(2.3, 2.3, 1);
      tbl.add(lampBase, lampShade, lampGlow);
      group.add(tbl);
    };

    // Left and right conversational lounge zones (aligned cleanly with the 4 salon guests)
    addTeaTable(-5.4, -1.2);
    addVelvetArmchair(-7.5, -2.5, 0.65);
    addVelvetArmchair(-7.5, 0.3, 2.45);

    addTeaTable(5.4, -1.2);
    addVelvetArmchair(7.5, -2.5, -0.65);
    addVelvetArmchair(7.5, 0.3, -2.45);

    // Warm brass drawing-room chandelier overhead (upgraded with real interior_prop_chandelier.glb!)
    const parlorChand = new THREE.Group();
    parlorChand.position.set(0, 7.1, -1.0);
    const downRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.4, 8), goldTrimMat);
    downRod.position.y = 1.2;
    const parlorChandBody = new THREE.Group();
    parlorChandBody.userData.noBatch = true;
    const brassRing = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.055, 6, 24), goldTrimMat);
    brassRing.rotation.x = Math.PI / 2;
    parlorChandBody.add(brassRing);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const gx = Math.cos(a) * 1.75;
      const gz = Math.sin(a) * 1.75;
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), shadeGlowMat);
      globe.position.set(gx, 0.18, gz);
      parlorChandBody.add(globe);
    }
    void tryAttachGlbModel('interior_prop_chandelier', parlorChandBody, {
      targetHeight: 1.55,
      maxExtent: 2.35,
      yOffset: -0.65,
      hideFallbackChildren: true
    });
    parlorChand.add(downRod, parlorChandBody);
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const gHalo = new THREE.Sprite(lampHaloMat);
      gHalo.position.set(Math.cos(a) * 0.95, 0.18, Math.sin(a) * 0.95);
      gHalo.scale.set(2.0, 2.0, 1);
      parlorChand.add(gHalo);
    }
    group.add(parlorChand);
  }

  // =========================================================================
  // 5. INTERACTIVE STEPPED DAIS & ALTAR (Center-back at (0, 0, -5.8))
  //    Hidden and unpopulated in non-quest Parlour/Salon drawing rooms!
  // =========================================================================
  const altarMesh = new THREE.Group();
  altarMesh.position.set(0, 0, -5.8);

  if (bespoke || gallery || theme === 'parlour' || theme === 'dillon_shop' || theme === 'cinema') {
    altarMesh.visible = false;
    group.add(altarMesh);
  } else {
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 3.1), daisMat);
    step1.position.y = 0.09;
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 2.4), daisMat);
    step2.position.y = 0.27;

    // Replace boxy procedural altar table with carved oak altar + linen & candles GLB
    const altarTableHolder = new THREE.Group();
    altarTableHolder.position.set(0, 0.36, 0);
    altarTableHolder.userData.noBatch = true;
    const altarTable = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.05, 1.5), daisMat);
    altarTable.position.y = 0.525;
    const altarCloth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.56), accentClothMat);
    altarCloth.position.y = 1.07;
    altarTableHolder.add(altarTable, altarCloth);
    void tryAttachGlbModel('interior_prop_altar', altarTableHolder, {
      targetHeight: 1.52,
      maxExtent: 3.15,
      hideFallbackChildren: true
    });

    // Dignified theme-appropriate 3D GLB centerpiece resting naturally on the altar table
    // (replaces the old spinning placeholder octahedron & wire ring!)
    const altarCenterpieceByTheme: Record<
      InteriorTheme,
      Array<{ slot: ModelSlotId; targetHeight: number; maxExtent: number }>
    > = {
      citadel: [
        { slot: 'arcane_relic', targetHeight: 1.05, maxExtent: 1.15 },
        { slot: 'prop_brass_goblet', targetHeight: 1.0, maxExtent: 1.05 }
      ],
      salon: [
        { slot: 'prop_brass_goblet', targetHeight: 1.0, maxExtent: 1.05 },
        { slot: 'candelabra_gothic', targetHeight: 1.12, maxExtent: 1.05 }
      ],
      crypt: [
        { slot: 'prop_brass_urn', targetHeight: 1.05, maxExtent: 1.05 },
        { slot: 'prop_gothic_statue', targetHeight: 1.15, maxExtent: 1.15 }
      ],
      court: [
        { slot: 'prop_gothic_statue', targetHeight: 1.15, maxExtent: 1.15 },
        { slot: 'prop_brass_urn', targetHeight: 1.02, maxExtent: 1.05 }
      ],
      sweatshop: [
        { slot: 'prop_lantern', targetHeight: 0.98, maxExtent: 1.0 },
        { slot: 'prop_brass_goblet', targetHeight: 0.96, maxExtent: 1.0 }
      ],
      shop: [
        { slot: 'prop_lantern', targetHeight: 0.98, maxExtent: 1.0 },
        { slot: 'prop_brass_urn', targetHeight: 1.02, maxExtent: 1.05 }
      ],
      crucible: [
        { slot: 'prop_brass_urn', targetHeight: 1.06, maxExtent: 1.08 },
        { slot: 'prop_brass_goblet', targetHeight: 1.0, maxExtent: 1.05 }
      ],
      cistern: [
        { slot: 'prop_brass_goblet', targetHeight: 1.02, maxExtent: 1.05 },
        { slot: 'prop_lantern', targetHeight: 0.98, maxExtent: 1.0 }
      ],
      nave: [
        { slot: 'candelabra_gothic', targetHeight: 1.14, maxExtent: 1.1 },
        { slot: 'prop_gothic_statue', targetHeight: 1.15, maxExtent: 1.15 }
      ],
      glasshouse: [
        { slot: 'prop_brass_urn', targetHeight: 1.04, maxExtent: 1.08 },
        { slot: 'prop_lantern', targetHeight: 0.98, maxExtent: 1.0 }
      ],
      bastion: [
        { slot: 'prop_gothic_statue', targetHeight: 1.15, maxExtent: 1.15 },
        { slot: 'prop_brass_goblet', targetHeight: 1.02, maxExtent: 1.05 }
      ],
      vault: [
        { slot: 'arcane_relic', targetHeight: 1.05, maxExtent: 1.15 },
        { slot: 'prop_brass_urn', targetHeight: 1.04, maxExtent: 1.08 }
      ],
      cloister: [
        { slot: 'prop_lantern', targetHeight: 0.98, maxExtent: 1.0 },
        { slot: 'candelabra_gothic', targetHeight: 1.1, maxExtent: 1.08 }
      ],
      chapel: [
        { slot: 'candelabra_gothic', targetHeight: 1.12, maxExtent: 1.08 },
        { slot: 'arcane_relic', targetHeight: 1.02, maxExtent: 1.1 }
      ],
      thelema_hall: [
        { slot: 'prop_brass_goblet', targetHeight: 1.05, maxExtent: 1.08 },
        { slot: 'arcane_relic', targetHeight: 1.05, maxExtent: 1.12 }
      ],
      dillon_shop: [{ slot: 'prop_lantern', targetHeight: 0.96, maxExtent: 1.0 }],
      parlour: [{ slot: 'prop_brass_urn', targetHeight: 0.98, maxExtent: 1.0 }],
      bookstore_shop: [{ slot: 'prop_lantern', targetHeight: 0.96, maxExtent: 1.0 }],
      produce_shop: [{ slot: 'prop_lantern', targetHeight: 0.96, maxExtent: 1.0 }],
      cinema: [{ slot: 'candelabra_gothic', targetHeight: 1.08, maxExtent: 1.05 }]
    };
    const centerpiecePool = altarCenterpieceByTheme[theme];
    const chosenCenterpiece =
      centerpiecePool[hashBuildingSeed(`altar-centerpiece:${building.id}`) % centerpiecePool.length];

    const altarCenterpieceHolder = new THREE.Group();
    altarCenterpieceHolder.position.set(0, 1.42, -0.05);
    altarCenterpieceHolder.userData.noBatch = true;
    // Tasteful miniature brass chalice fallback (hidden automatically once GLB centerpiece loads)
    const fallbackStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 0.42, 10), copperMat);
    fallbackStem.position.y = 0.21;
    const fallbackCup = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.12, 0.46, 12), goldTrimMat);
    fallbackCup.position.y = 0.62;
    altarCenterpieceHolder.add(fallbackStem, fallbackCup);
    void tryAttachGlbModel(chosenCenterpiece.slot, altarCenterpieceHolder, {
      targetHeight: chosenCenterpiece.targetHeight,
      maxExtent: chosenCenterpiece.maxExtent,
      hideFallbackChildren: true
    });

    // Super-subtle warm golden point-glow sprite behind the centerpiece
    const altarWarmGlowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffd27a,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    localSpriteMats.push(altarWarmGlowMat);
    const altarWarmGlow = new THREE.Sprite(altarWarmGlowMat);
    altarWarmGlow.position.set(0, 1.42 + chosenCenterpiece.targetHeight * 0.56, -0.08);
    altarWarmGlow.scale.set(1.55, 1.55, 1);

    altarMesh.add(step1, step2, altarTableHolder, altarCenterpieceHolder, altarWarmGlow);
    // Ornate gothic altar candle holders, brass trios & ritual candelabras flanking the sanctuary altar
    const altarOuterSlot: ModelSlotId =
      hashBuildingSeed(`altar-outer:${building.id}`) % 2 === 0 ? 'candle_var_2' : 'candle_var_1';
    const altarInnerSlot: ModelSlotId =
      hashBuildingSeed(`altar-inner:${building.id}`) % 3 === 0
        ? 'candle_var_5'
        : hashBuildingSeed(`altar-inner:${building.id}`) % 3 === 1
          ? 'candle_var_4'
          : 'candle_var_1';
    for (const [cx, cz, slot, h, withGlow] of [
      [-1.22, 0.35, altarOuterSlot, 0.68, true],
      [1.22, 0.35, altarOuterSlot, 0.68, true],
      [-0.68, 0.44, altarInnerSlot, 0.44, false],
      [0.68, 0.44, altarInnerSlot, 0.44, false]
    ] as [number, number, ModelSlotId, number, boolean][]) {
      const holder = new THREE.Group();
      holder.position.set(cx, 1.41, cz);
      holder.rotation.y = cx < 0 ? 0.35 : -0.35;
      holder.userData.noBatch = true;
      const fallbackWax = new THREE.Mesh(sharedCandleGeo, waxMat);
      fallbackWax.scale.setScalar(h * 0.85);
      fallbackWax.position.y = h * 0.42;
      holder.add(fallbackWax);
      void tryAttachGlbModel(slot, holder, { targetHeight: h, maxExtent: h * 1.25, hideFallbackChildren: true });
      altarMesh.add(holder);

      const flame = new THREE.Mesh(sharedFlameGeo, flameMat);
      flame.scale.setScalar(h * 0.92);
      flame.position.set(cx, 1.41 + h + 0.05, cz);
      altarMesh.add(flame);
      candleFlames.push(flame);

      if (withGlow) {
        const glow = new THREE.Sprite(candleGlowMat);
        glow.position.set(cx, 1.41 + h + 0.1, cz);
        glow.scale.set(1.85, 1.85, 1);
        altarMesh.add(glow);
      }
    }

    altarMesh.userData = { interactType: 'altar', buildingId: building.id };
    group.add(altarMesh);
  }

  // =========================================================================
  if (bespoke) {
    // Dress the perimeter, leaving the central aisle and exit free.
    const prop = (slot:ModelSlotId,x:number,z:number,h:number,w:number,y=0,yaw=0) => {
      const holder=new THREE.Group();
      holder.position.set(x,y,z);
      holder.rotation.y=yaw;
      holder.userData.noBatch=true;
      group.add(holder);
      void tryAttachGlbModel(slot,holder,{targetHeight:h,maxExtent:w});
      if(!y)contact(x,z,w*1.1,w*.86);
    };
    const pool=new THREE.MeshBasicMaterial({map:glowTex,transparent:true,opacity:.22,
      color:hemp?0xb6f383:cave?0x66cbff:0xffae56,depthWrite:false,blending:THREE.AdditiveBlending});
    const halo=new THREE.SpriteMaterial({map:glowTex,transparent:true,color:pool.color,opacity:.62,
      depthWrite:false,blending:THREE.AdditiveBlending});
    localSpriteMats.push(halo);
    function lamp(x:number,z:number,y:number) {
      prop('prop_bookshop_lamp',x,z,.88,1,y);
      const sprite=new THREE.Sprite(halo);
      sprite.position.set(x,y+.67,z);
      sprite.scale.setScalar(2.6);
      const light=new THREE.Mesh(new THREE.PlaneGeometry(6.6,6.6),pool);
      light.rotation.x=-Math.PI/2;
      light.position.set(x,.04,z);
      group.add(sprite,light);
    }
    function table(x:number,z:number,w:number,d:number) {
      function slab(a:number,b:number,c:number,xx:number,y:number,zz:number,mat:THREE.Material) {
        const part=new THREE.Mesh(new THREE.BoxGeometry(a,b,c),mat);
        part.position.set(xx,y,zz);
        group.add(part);
      }
      slab(w,.16,d,x,1.19,z,planksMat);
      slab(w-.15,.08,d-.15,x,1.07,z,goldTrimMat);
      for(const s of [-1,1])for(const t of [-1,1]){
        const xx=x+s*(w/2-.24), zz=z+t*(d/2-.24);
        slab(.21,1,.21,xx,.53,zz,darkWoodMat);
        slab(.26,.13,.26,xx,.09,zz,goldTrimMat);
      }
      contact(x,z,w+.6,d+.48);
    }
    if(hemp) {
      contact(-2,-2.1,1.5,1.2);
      contact(4,-1,6.2,2);
      table(-8.4,-1,2.4,6);
      lamp(-8.2,-3.3,1.27);
      prop('prop_cash_register',-8.6,-2,.87,1.1,1.27,1.2);
      prop('prop_produce_scale',-8.4,-.23,1.1,1.4,1.27,.95);
      prop('prop_produce_basket',-8.25,1.15,.62,1,1.27);
      prop('prop_produce_jars_shelf',-10.4,-6,3.8,3.2,0,Math.PI/2);
      for(const side of [-1,1]){
        contact(6.8*side,-8.5,6.8,2);
        prop('prop_botanical_plant',side*9.7,5.9,3.6,2.6,0,side);
        prop('prop_botanical_plant',side*9,3.5,2.2,1.64);
        prop('prop_brass_urn',side*7.9,6.4,1.53,1.08);
        prop('prop_botanical_plant',side*2.35,-8,2.9,2.1);
        for(let i=0;i<2;i++){
          const x=side*(4.4+i*4.6), z=-7.65, y=6.9-.48*(i%2);
          const cord=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,9-y,6),goldTrimMat);
          cord.position.set(x,(9+y)/2,z);
          const pot=new THREE.Mesh(new THREE.SphereGeometry(.48,12,8),goldTrimMat);
          pot.position.set(x,y,z);pot.scale.y=.74;
          group.add(cord,pot);
          prop('prop_botanical_plant',x,z,1.15+i*.13,1.5,y,side*i);
        }
      }
      lamp(6.45,-1.38,1.24);
    } else if(kennel) {
      contact(0,-3,1.6,1.2);
      for(const s of [-1,1]){
        contact(s*7,-5.7,6.5,2);
        prop('prop_wooden_barrel',s*10.1,-7.7,1.65,1.35);
      }
      table(-9,-.35,2.65,5.6);
      lamp(-9,-2.44,1.27);
      prop('prop_bookshop_open_book',-9,-.95,.36,1.28,1.27,1.22);
      prop('prop_book_stack_tall',-9.36,1.64,.72,1.05,1.27);
      prop('interior_prop_armchair',-8.8,5.95,2.38,2.9,0,2.5);
      prop('interior_prop_chest',-5.8,7.3,1.14,2.4);
      table(8.9,6,2.6,1.95);
      lamp(9.55,6.2,1.27);
      prop('prop_bookshop_open_book',8.4,6,.45,1.19,1.27,-1);
    } else {
      contact(0,-5,7.4,2.5);
      contact(-7,-.6,5.1,2.7);
      contact(5,2.6,4.7,2.4);
      contact(-10.55,-.5,1.75,13.8);
      prop('interior_prop_armchair',.4,-2.6,2.1,2.32,0,-2.75);
      prop('prop_bookshop_ladder',-9.15,3.3,4.4,1.8,0,Math.PI/2);
      for(let i=0;i<5;i++){
        prop('prop_book_stack_tall',-8.75+i*.91,-6.84+.4*Math.sin(i*3),.86+i*.26,.91,0,i*1.67);
      }
      prop('prop_bookshop_open_book',-7,-5,.25,1.6,.02,-.41);
      table(8,-4.8,4.55,2.45);
      lamp(9.67,-5.34,1.27);
      prop('prop_book_stack_tall',-2.85,-4.35,.72,.72,1.3);
      prop('prop_brass_goblet',2.93,-4.35,.42,.3,1.3);
      prop('interior_prop_armchair',8.9,5.8,2.64,2.5,0,-2.1);
    }
  }

  // 5B. PER-BUILDING SIGNATURE COLOR CARPET, SIDE BANNERS & MOOD LIGHTING
  //     Every house gets its own unmistakable color mood & distinct atmosphere
  // =========================================================================
  if (houseProfile) {
    if (theme !== 'parlour') {
      const carpetMat = theme === 'cinema' ? furnitureMat('cloth',houseProfile.carpetColor) : wovenRug(houseProfile.carpetColor,cave?2:0);
      sharedCachedMaterials.add(carpetMat);
      const carpetTrimMat = furnitureMat('cloth',houseProfile.carpetBorderColor);
      const carpetRunner = new THREE.Mesh(new THREE.PlaneGeometry(bespoke?5.4:4.2, bespoke?10:roomD - 5.4), carpetMat);
      carpetRunner.rotation.x = -Math.PI / 2;
      carpetRunner.position.set(0, 0.024, 0.4);
      carpetRunner.renderOrder = 2;
      const carpetBorder = new THREE.Mesh(new THREE.PlaneGeometry(bespoke?5.7:4.56, bespoke?10.3:roomD - 5.0), carpetTrimMat);
      carpetBorder.rotation.x = -Math.PI / 2;
      carpetBorder.position.set(0, 0.018, 0.4);
      carpetBorder.renderOrder = 1;
      group.add(carpetBorder, carpetRunner);

      // Pair of house-colored side tapestries with gothic jacquard weave & antique metallic trim bars
      const houseBannerMat = fastLambert('Jacquard001', houseProfile.bannerColor, 2, 3);
      const houseTrimMat = fastLambert('Copper003', houseProfile.bannerTrimColor, 1, 1);
      for (const side of [-1, 1]) {
        const bx = side * (roomW / 2 - 0.32);
        const tapestry = new THREE.Mesh(new THREE.BoxGeometry(2.1, 4.2, 0.05), houseBannerMat);
        tapestry.position.set(bx, 4.4, 2.2);
        tapestry.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), houseTrimMat);
        rod.rotation.x = Math.PI / 2;
        rod.position.set(bx, 6.55, 2.2);
        const bottomTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 2.12), houseTrimMat);
        bottomTrim.position.set(bx, 2.34, 2.2);
        group.add(tapestry, rod, bottomTrim);
      }
    }

    // Soft house-colored mood glow tinting the sanctuary & side walls
    const moodLight = new THREE.PointLight(houseProfile.ambientTint, theme === 'parlour' ? 1.45 : theme === 'cinema' ? 1.35 : 1.1, 24, 1.5);
    moodLight.position.set(0, 5.8, -1.6);
    if (theme === 'parlour') {
      moodLight.position.set(0, 1.6, -roomD / 2 + 2.45);
      moodLight.color.lerp(new THREE.Color(0xff963c), .8);
      moodLight.intensity = 5.4;
      moodLight.distance = 8;
    }
    group.add(moodLight);
  }

  // =========================================================================
  // 6. MAIN QUEST NPC, UNIQUE INDOOR RESIDENTS, PARLOUR GUESTS & COLLECTIBLES
  // =========================================================================
  const npcs: NpcMeshEntry[] = [];
  roomNpcs.forEach((spec, idx) => {
    const entry = createNpcMesh(spec, glowTex);
    const nx = roomNpcs.length === 1 ? 4.4 : -4.2 + idx * 8.4;
    const nz = -2.2;
    entry.group.position.set(nx, 0, nz);
    entry.group.rotation.y = -0.35;
    group.add(entry.group);
    npcs.push(entry);
  });

  // Spawn 2 unique colorful resident NPCs tailored to THIS specific building
  const houseResidents = getIndoorResidentsForBuilding(building.id);
  for (const resident of houseResidents) {
    const entry = createNpcMesh(resident, glowTex);
    entry.group.position.set(resident.indoorX, 0, resident.indoorZ);
    entry.group.rotation.y = resident.indoorRotY;
    group.add(entry.group);
    npcs.push(entry);
  }

  // Spawn the 4 non-quest historical salon guests in conversational pairs with subtle floor markers hidden
  if (theme === 'parlour') {
    const salonGuests = getSalonNpcsForBuilding(building.id);
    for (const guest of salonGuests) {
      const entry = createNpcMesh(guest, glowTex);
      entry.group.position.set(guest.indoorX, 0, guest.indoorZ);
      entry.group.rotation.y = guest.indoorRotY;
      entry.beacon.visible = false;
      if (entry.footRing) entry.footRing.visible = false;
      group.add(entry.group);
      npcs.push(entry);
    }
  }

  // Spawn ALL 8 quarrelling Thelema wizards physically standing together inside the mystical hall!
  const thelemaWizards: InteriorThelemaWizard[] = [];
  if (theme === 'thelema_hall') {
    const wizardSpots: [number, number, number][] = [
      [-3.9, -2.5, 0.85],
      [-1.7, -3.1, 2.25],
      [-2.8, -0.4, -0.55],
      [-0.5, -0.8, -1.65],
      [2.1, -2.9, -0.75],
      [4.2, -2.2, -2.1],
      [1.9, 0.4, 2.5],
      [3.8, 1.3, -2.75]
    ];
    const robeColors = [
      '#1e1628',
      '#281622',
      '#18222e',
      '#261d14',
      '#241428',
      '#1c2420',
      '#2c171b',
      '#1a1c30'
    ];
    const trimColors = [
      '#e8a848',
      '#d94858',
      '#6db4e8',
      '#68c788',
      '#c888e8',
      '#f0c85a',
      '#e67a48',
      '#8cd4c8'
    ];
    THELEMA_ACOLYTES.forEach((name, idx) => {
      const [wx, wz, rotY] = wizardSpots[idx % wizardSpots.length];
      const spec: NpcSpec = {
        id: `thelema_wiz_${name.toLowerCase()}`,
        name,
        title: 'Toronno Thelema Regular',
        archetype: 'wizard',
        locationType: 'building',
        buildingId: 'thelema_lodge',
        districtId: 'yonge_dundas',
        x: wx,
        z: wz,
        robeColor: robeColors[idx % robeColors.length],
        accentColor: trimColors[idx % trimColors.length],
        hatStyle: idx % 2 === 0 ? 'hood' : 'pointed',
        greeting: '93! Pass the opener, wait no, let me finish my Abrahadabra calculation first!',
        ambientLines: ['93!'],
        dialogueTopics: [],
        assignedCardIds: []
      };
      const entry = createNpcMesh(spec, glowTex);
      entry.group.position.set(wx, 0, wz);
      entry.group.rotation.y = rotY;
      entry.group.userData = { interactType: 'thelema_wizard', wizardName: name };
      entry.group.traverse((child) => {
        child.userData = { ...child.userData, interactType: 'thelema_wizard', wizardName: name };
      });
      // Keep Thelema regulars clean & readable for floating conversation bubbles
      entry.beacon.visible = false;
      if (entry.footRing) entry.footRing.visible = false;
      group.add(entry.group);
      thelemaWizards.push({ name, group: entry.group, x: wx, z: wz, phase: idx * 0.9 });
    });
  }

  const collectibles: WorldCollectibleMesh[] = [];
  const totalRoomItems = Math.max(1, roomCollectibles.length);
  const placedIndoorItemCoords: [number, number][] = [];
  roomCollectibles.forEach(({ item, spawnKey }, idx) => {
    // Even angular spacing around the sanctuary floor (never wrapping on top of idx=0!)
    // plus collision check against NPCs, exit portal, and previously placed items
    let cx = 0;
    let cz = 1.6;
    const baseAngle = (idx / totalRoomItems) * Math.PI * 2 + 0.38;
    for (let attempt = 0; attempt < 16; attempt++) {
      const a = baseAngle + attempt * 0.36;
      const rx = attempt < 8 ? 6.4 : 4.6;
      const rz = attempt < 8 ? 3.2 : 2.3;
      const tx = Math.cos(a) * rx;
      const tz = 1.2 + Math.sin(a) * rz;
      const tooCloseItem = placedIndoorItemCoords.some(([ox, oz]) => Math.hypot(tx - ox, tz - oz) < 1.9);
      const tooCloseNpc = npcs.some((n) => Math.hypot(tx - n.group.position.x, tz - n.group.position.z) < 1.75);
      const tooCloseExit = Math.hypot(tx, tz - (roomD / 2 - 1.5)) < 2.2;
      if (!tooCloseItem && !tooCloseNpc && !tooCloseExit) {
        cx = tx;
        cz = tz;
        break;
      }
      if (attempt === 15) {
        cx = tx;
        cz = tz;
      }
    }
    placedIndoorItemCoords.push([cx, cz]);
    const mesh = createCollectibleMesh(item, spawnKey, cx, cz, glowTex);
    group.add(mesh.mesh);
    collectibles.push(mesh);
  });

  // =========================================================================
  // 7. EXIT PORTAL BACK TO TORONNO STREETS (Subtle animated filigree ring!)
  // =========================================================================
  const exitPortal = new THREE.Group();
  exitPortal.position.set(0, 0.06, roomD / 2 - 1.5);
  function sealLayer(radius:number,map:THREE.Texture,opacity:number) {
    sharedCachedTextures.add(map);
    const layer=new THREE.Mesh(new THREE.CircleGeometry(radius,64),new THREE.MeshBasicMaterial({
      map,transparent:true,opacity,blending:THREE.AdditiveBlending,depthWrite:false
    }));
    layer.rotation.x=-Math.PI/2;
    return layer;
  }
  const exitRing=sealLayer(1.40,createExitBandTexture(),.82);
  exitRing.name='Threshold elements';
  exitRing.userData.dynamic=true;
  const exitOuter=sealLayer(.99,createArcaneSigilTexture(palette.sigilKind,'#ffe9ae'),.94);
  exitOuter.name='Threshold seal';
  exitOuter.position.y=.01;
  const exitGlowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0xf2b84b,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  localSpriteMats.push(exitGlowMat);
  const exitGlow = new THREE.Sprite(exitGlowMat);
  exitGlow.position.y = 0.45;
  exitGlow.scale.set(2.4, 2.4, 1);
  exitPortal.add(exitRing, exitOuter, exitGlow);
  exitPortal.userData = { interactType: 'exit_building' };
  group.add(exitPortal);

  // Place gothic interior furniture alcoves & altar-flanking candelabras in occult rooms (skipped in parlours, Dillon's bookshop, and enterable stores)
  if (
    !bespoke && !gallery && theme !== 'parlour' &&
    theme !== 'dillon_shop' &&
    theme !== 'bookstore_shop' &&
    theme !== 'produce_shop'
  ) {
    // Mount unique stylized museum wall painting in flagship gothic sanctuaries (45..48 -> all 48/48 unique!)
    const sanctuaryPaintings = HOUSE_PAINTING_ASSIGNMENTS[building.id];
    if (sanctuaryPaintings && sanctuaryPaintings.length > 0) {
      const tex = getSharedMuseumPaintingTexture(sanctuaryPaintings[0]);
      const frameGroup = new THREE.Group();
      frameGroup.position.set(-roomW / 2 + 0.54, 5.15, -1.2);
      frameGroup.rotation.y = Math.PI / 2;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.34, 2.84, 0.16), goldTrimMat);
      const painting = new THREE.Mesh(
        new THREE.PlaneGeometry(2.0, 2.5),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      painting.position.z = 0.095;
      frameGroup.add(frame, painting);
      registerPainting(frameGroup, sanctuaryPaintings[0]);
    }

    // The bundled miniature furniture interferes with the full-sized desks.
    if (theme === 'cinema') {
      const furnitureAlcove = new THREE.Group();
      furnitureAlcove.position.set(-roomW * 0.32, 0, -roomD * 0.24);
      furnitureAlcove.userData.noBatch = true;
      group.add(furnitureAlcove);
      void tryAttachGlbModel('interior_furniture', furnitureAlcove, { targetHeight: 2.2, hideFallbackChildren: false });
    }

    const propsAlcove = new THREE.Group();
    propsAlcove.position.set(roomW * 0.32, 0, -roomD * 0.22);
    propsAlcove.rotation.y = -Math.PI * 0.35;
    propsAlcove.userData.noBatch = true;
    group.add(propsAlcove);
    void tryAttachGlbModel('interior_props_2', propsAlcove, { targetHeight: 2.3, hideFallbackChildren: false });

    // Flank the sanctuary altar with ornate multi-branch wrought-iron floor candelabras (deferred until interior entry!)
    const floorStandSlot: ModelSlotId =
      hashBuildingSeed(`stand:${building.id}`) % 2 === 0 ? 'candle_var_3' : 'candelabra_gothic';
    for (const side of [-1, 1]) {
      const standHolder = new THREE.Group();
      standHolder.position.set(side * 3.1, 0, -roomD * 0.34);
      standHolder.rotation.y = side * 0.45;
      standHolder.userData.noBatch = true;
      group.add(standHolder);
      void tryAttachGlbModel(floorStandSlot, standHolder, { targetHeight: 1.72, maxExtent: 1.45, hideFallbackChildren: true });

      const topFlame = new THREE.Mesh(sharedFlameGeo, flameMat);
      topFlame.position.set(side * 3.1, 1.76, -roomD * 0.34);
      topFlame.scale.setScalar(0.95);
      group.add(topFlame);
      candleFlames.push(topFlame);

      const candelabraGlow = new THREE.Sprite(candleGlowMat);
      candelabraGlow.position.set(side * 3.1, 1.82, -roomD * 0.34);
      candelabraGlow.scale.set(2.35, 2.35, 1);
      group.add(candelabraGlow);
    }
  }

  // Deterministic seeded random assortment of antique/gothic interior furniture per building.id
  // Keeps center floor, altar, NPCs, collectibles, and exit portal clear while making every room unique!
  const propRng = createSeededRng(hashBuildingSeed(`interior-props:${building.id}`));
  const roomAnchors = THEME_PROP_ANCHORS[theme];
  const tallAnchors = shuffleWithRng(
    roomAnchors.filter((a) => a.allowTall),
    propRng
  );
  const floorAnchors = shuffleWithRng(
    roomAnchors.filter((a) => !a.allowTall),
    propRng
  );
  const shuffledTallProps = shuffleWithRng(RANDOM_INTERIOR_TALL_PROPS, propRng);
  const shuffledFloorProps = shuffleWithRng(RANDOM_INTERIOR_FLOOR_PROPS, propRng);

  const placeRandomInteriorProp = (anchor: InteriorPropAnchor, spec: InteriorPropSpec): void => {
    const holder = new THREE.Group();
    const jitterX = (propRng() - 0.5) * 0.32;
    const jitterZ = (propRng() - 0.5) * 0.24;
    const jitterYaw = (propRng() - 0.5) * 0.16;
    holder.position.set(anchor.x + jitterX, 0, anchor.z + jitterZ);
    contact(holder.position.x,holder.position.z,2.8,2.1);
    holder.rotation.y = anchor.rotY + jitterYaw;
    holder.userData.noBatch = true;
    group.add(holder);
    if (spec.slot === 'interior_prop_bookshelf') registerShelf(holder);
    void tryAttachGlbModel(spec.slot, holder, {
      targetHeight: spec.targetHeight * (0.94 + propRng() * 0.12),
      maxExtent: spec.maxExtent,
      hideFallbackChildren: false
    });
  };

  if (theme === 'parlour') {
    // Parlours use curated non-occult drawing-room accents (grandfather clock + corner cabinet)
    if (tallAnchors.length > 0) {
      placeRandomInteriorProp(tallAnchors[0], {
        slot: 'interior_prop_clock',
        targetHeight: 2.85,
        maxExtent: 2.9,
        tall: true
      });
    }
    if (floorAnchors.length > 0) {
      placeRandomInteriorProp(floorAnchors[0], {
        slot: 'interior_prop_settee',
        targetHeight: 1.35,
        maxExtent: 2.4,
        tall: false
      });
    }
  } else if (!gallery && !bespoke) {
    // Place 2 tall antique pieces (bookshelf / gothic cabinet / grandfather clock) on back/side walls
    const tallCount = Math.min(2, tallAnchors.length, shuffledTallProps.length);
    for (let i = 0; i < tallCount; i++) {
      placeRandomInteriorProp(tallAnchors[i], shuffledTallProps[i]);
    }

    // Place 3 distinct lower/medium antique pieces (armchair, settee, pedestal desk, chest, lectern)
    const remainingAnchors = [...floorAnchors, ...tallAnchors.slice(tallCount)];
    const floorCount = Math.min(3, remainingAnchors.length, shuffledFloorProps.length);
    for (let i = 0; i < floorCount; i++) {
      placeRandomInteriorProp(remainingAnchors[i], shuffledFloorProps[i]);
    }
  }

  // =========================================================================
  // 8. ENTERABLE 3D BOOKSTORES (12) & PRODUCE SHOPS (4) — INTERACTIVE IN 3D!
  // =========================================================================
  let glowingTomatoMat: THREE.MeshStandardMaterial | null = null;
  let glowingTomatoHalo: THREE.Sprite | null = null;
  if (theme === 'bookstore_shop' || theme === 'produce_shop') {
    altarMesh.visible = false;
    const shopSeed = hashBuildingSeed(`store-interior:${building.id}`);
    const registerStation = (
      id: string,
      x: number,
      y: number,
      z: number,
      label: string,
      sub: string,
      accent: string,
      shopKind: 'bookstore' | 'produce',
      tab: string,
      stationGroup: THREE.Group,
      forceTomato = false
    ) => {
      const ud = {
        interactType: 'shop_station',
        shopKind,
        shopId: building.id,
        shopTab: tab,
        forceTomato
      };
      stationGroup.userData = { ...stationGroup.userData, ...ud, noBatch: true };
      const hitBox = new THREE.Mesh(
        new THREE.CylinderGeometry(1.45, 1.45, 2.35, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = 1.15;
      hitBox.userData = { ...ud };
      stationGroup.add(hitBox);
      group.add(stationGroup);
      shopStations.push({
        id,
        x,
        y,
        z,
        label,
        sub,
        accent,
        shopKind,
        shopId: building.id,
        tab,
        forceTomato,
        group: stationGroup
      });
    };

    const placeStoreGlb = (
      parent: THREE.Object3D,
      slot: ModelSlotId,
      x: number,
      z: number,
      rotY: number,
      targetHeight: number,
      maxExtent: number,
      y = 0
    ) => {
      const h = new THREE.Group();
      h.position.set(x, y, z);
      h.rotation.y = rotY;
      h.userData.noBatch = true;
      parent.add(h);
      void tryAttachGlbModel(slot, h, { targetHeight, maxExtent, hideFallbackChildren: true });
      return h;
    };

    // Checkout counter + vintage cash register + distinct 3D clerk behind it (4 professors + 4 produce clerks!)
    const counterStation = new THREE.Group();
    counterStation.position.set(0, 0, -4.4);
    placeStoreGlb(counterStation, 'prop_shop_counter', 0, 0, 0, 1.32, 3.1);
    placeStoreGlb(counterStation, 'prop_cash_register', 0.78, 0.08, -0.18, 0.48, 0.72, 1.12);
    const owner=BOOKSTORE_CHARACTERS[building.id]?.ownerName ?? PRODUCE_SHOPS.find(p=>p.id===building.id)?.clerkName ?? '';
    const clerk=makeActor({id:'clerk_'+building.id,accent:building.accentColor,
      gender:/Mireille|Theodora|Nadia|Evelyn|Saffron|Katarzyna|Margo/.test(owner)?'female':'male'});
    clerk.mesh.position.set(0,0,-1.25);
    counterStation.add(clerk.mesh);
    roomActors.push(clerk);
    sharedCachedMaterials.add(clerk.mesh.material);

    if (theme === 'bookstore_shop') {
      placeStoreGlb(counterStation, 'prop_bookshop_lamp', -0.86, 0.05, 0.25, 0.56, 0.65, 1.12);
      placeStoreGlb(counterStation, 'prop_bookshop_open_book', -0.12, 0.14, 0.08, 0.16, 0.52, 1.12);
      const bookChar = BOOKSTORE_CHARACTERS[building.id];
      registerStation(
        `station_clerk_${building.id}`,
        0,
        2.5,
        -5.4,
        bookChar?.ownerName ?? 'Bookstore Proprietor',
        'ARROGANT PROPRIETOR · TALK & TRADE',
        '#f4cc70',
        'bookstore',
        'shopkeeper',
        counterStation
      );

      // Floor-to-ceiling packed wooden bookshelves lining back, west, and east walls (ZERO wall pictures!)
      const wallShelves: [number, number, number][] = [
        [-7.4, -8.35, 0],
        [-4.1, -8.35, 0],
        [4.1, -8.35, 0],
        [7.4, -8.35, 0],
        [-10.2, -5.6, Math.PI / 2],
        [-10.2, -2.1, Math.PI / 2],
        [-10.2, 1.4, Math.PI / 2],
        [-10.2, 4.7, Math.PI / 2],
        [10.2, -5.6, -Math.PI / 2],
        [10.2, -2.1, -Math.PI / 2],
        [10.2, 1.4, -Math.PI / 2],
        [10.2, 4.7, -Math.PI / 2]
      ];
      wallShelves.forEach(([sx, sz, sRot], idx) => {
        const shelfSlot: ModelSlotId =
          (idx + shopSeed) % 2 === 0 ? 'prop_bookshop_shelf_full' : 'prop_bookshop_shelf_tall';
        registerShelf(placeStoreGlb(group, shelfSlot, sx, sz, sRot, 2.68, 2.7));
      });

      // Library ladders leaning against the back wall bookshelves
      placeStoreGlb(group, 'prop_bookshop_ladder', -5.75, -7.55, 0.08, 2.52, 1.2);
      placeStoreGlb(group, 'prop_bookshop_ladder', 5.75, -7.55, -0.08, 2.52, 1.2);

      // Cozy club armchairs + floor lamps in the front reading nooks
      placeStoreGlb(group, 'prop_bookshop_armchair', -7.6, 3.8, 0.65, 1.04, 1.35);
      placeStoreGlb(group, 'prop_bookshop_armchair', 7.6, 3.8, -0.65, 1.04, 1.35);

      // Interactive West Browsing Table + Open Folio + Desk Lamp + Tall Book Stacks -> Browse Volumes & Buy
      const browseStation = new THREE.Group();
      browseStation.position.set(-4.3, 0, -0.4);
      placeStoreGlb(browseStation, 'prop_bookstore_display_table', 0, 0, 0.14, 1.25, 2.4);
      placeStoreGlb(browseStation, 'prop_bookshop_open_book', -0.42, 0.12, 0.24, 0.16, 0.56, 0.88);
      placeStoreGlb(browseStation, 'prop_bookshop_lamp', 0.52, -0.1, -0.35, 0.54, 0.62, 0.88);
      placeStoreGlb(browseStation, 'prop_book_stack_tall', -1.45, 0.9, 0.4, 0.95, 1.2);
      placeStoreGlb(browseStation, 'prop_book_stack_tall', 1.35, -0.8, -0.5, 0.85, 1.1);
      registerStation(
        `station_books_${building.id}`,
        -4.3,
        2.0,
        -0.4,
        'Browse Book Stacks',
        'INSPECT & BUY VOLUMES',
        '#e8bd68',
        'bookstore',
        'books',
        browseStation
      );

      // Interactive East Rare Lore Reading Table + Open Folio + Desk Lamp + Tall Stacks -> Lore & Margin Notes
      const loreStation = new THREE.Group();
      loreStation.position.set(4.3, 0, -0.4);
      placeStoreGlb(loreStation, 'prop_bookstore_display_table', 0, 0, -0.18, 1.25, 2.4);
      placeStoreGlb(loreStation, 'prop_bookshop_open_book', 0.36, 0.1, -0.22, 0.16, 0.56, 0.88);
      placeStoreGlb(loreStation, 'prop_bookshop_lamp', -0.48, -0.12, 0.4, 0.54, 0.62, 0.88);
      placeStoreGlb(loreStation, 'prop_book_stack_tall', 1.4, 0.85, -0.35, 0.98, 1.2);
      placeStoreGlb(loreStation, 'prop_book_stack_tall', -1.3, -0.85, 0.55, 0.82, 1.1);
      registerStation(
        `station_lore_${building.id}`,
        4.3,
        2.0,
        -0.4,
        'Rare Lore & Notes',
        'READ STORE ARCHIVE',
        '#c8a4f4',
        'bookstore',
        'lore',
        loreStation
      );

      // Extra cozy book stacks near entrance corners
      placeStoreGlb(group, 'prop_book_stack_tall', -6.2, 5.2, 0.3, 0.9, 1.2);
      placeStoreGlb(group, 'prop_book_stack_tall', 6.2, 5.2, -0.4, 0.92, 1.2);
    } else {
      // PRODUCE SHOP: wall-to-wall shelves of cans & jars, tiered vegetable racks, overflowing apple/greens/tomato crates,
      // grocer's weighing scale, clerk, AND GLOWING TOMATO! (ZERO wall pictures!)
      placeStoreGlb(counterStation, 'prop_produce_scale', -0.78, 0.12, 0.1, 0.18, 0.52, 1.12);
      placeStoreGlb(counterStation, 'prop_produce_basket', -0.12, 0.08, -0.15, 0.38, 0.56, 1.12);
      const prodSpec = PRODUCE_SHOPS.find((p) => p.id === building.id);
      registerStation(
        `station_pclerk_${building.id}`,
        0,
        2.5,
        -5.4,
        prodSpec?.clerkName ?? 'Produce Clerk',
        'TALK TO CLERK · ORGANIC ONLY',
        '#7be396',
        'produce',
        'trade',
        counterStation
      );

      // Rustic grocery shelves packed with vintage tin cans & artisanal preserve jars along walls
      const canShelves: [number, number, number][] = [
        [-7.4, -8.35, 0],
        [-4.1, -8.35, 0],
        [4.1, -8.35, 0],
        [7.4, -8.35, 0],
        [-10.2, -5.2, Math.PI / 2],
        [10.2, -5.2, -Math.PI / 2]
      ];
      for (const [cx, cz, cRot] of canShelves) {
        placeStoreGlb(group, 'prop_produce_cans_shelf', cx, cz, cRot, 2.2, 2.3);
      }
      // Artisanal preserve jar shelves perched beside the back wall racks
      placeStoreGlb(group, 'prop_produce_jars_shelf', -5.75, -8.0, 0, 1.35, 1.6);
      placeStoreGlb(group, 'prop_produce_jars_shelf', 5.75, -8.0, 0, 1.35, 1.6);

      // Tiered wooden farmers-market vegetable racks lining both side walls
      const vegRacks: [number, number, number][] = [
        [-10.1, -1.6, Math.PI / 2],
        [-10.1, 1.6, Math.PI / 2],
        [-10.1, 4.7, Math.PI / 2],
        [10.1, -1.6, -Math.PI / 2],
        [10.1, 1.6, -Math.PI / 2],
        [10.1, 4.7, -Math.PI / 2]
      ];
      for (const [rx, rz, rRot] of vegRacks) {
        placeStoreGlb(group, 'prop_produce_veg_rack', rx, rz, rRot, 1.68, 2.2);
      }

      // Interactive West Produce Crates & Veg Display (greens, apples, wicker baskets) -> Fill Produce Basket
      const cratesStation = new THREE.Group();
      cratesStation.position.set(-4.3, 0, -0.4);
      placeStoreGlb(cratesStation, 'prop_produce_veg_rack', 0, -0.7, 0.12, 1.55, 2.1);
      placeStoreGlb(cratesStation, 'prop_produce_greens_crate', -1.25, 0.85, 0.28, 0.56, 1.05);
      placeStoreGlb(cratesStation, 'prop_produce_apples_crate', 0.18, 1.08, -0.18, 0.64, 1.05);
      placeStoreGlb(cratesStation, 'prop_produce_crate_veg', 1.38, 0.65, 0.42, 0.92, 1.35);
      placeStoreGlb(cratesStation, 'prop_produce_basket', -1.55, -0.35, 0.45, 0.5, 0.72);
      registerStation(
        `station_crates_${building.id}`,
        -4.3,
        2.0,
        -0.4,
        'Fresh Organic Crates',
        'HEALTHY GREENS · FILL BASKET',
        '#69d494',
        'produce',
        'browse',
        cratesStation
      );

      // Interactive East Canned Goods, Preserve Jars & Poultry Barter -> Clerk & Trade
      const tradeStation = new THREE.Group();
      tradeStation.position.set(4.3, 0, -0.4);
      placeStoreGlb(tradeStation, 'prop_produce_cans_shelf', 0, -0.65, -0.14, 2.0, 2.05);
      placeStoreGlb(tradeStation, 'prop_produce_jars_shelf', -1.2, 0.95, 0.22, 1.05, 1.35);
      placeStoreGlb(tradeStation, 'prop_produce_greens_crate', 1.15, 0.88, -0.32, 0.56, 1.05);
      placeStoreGlb(tradeStation, 'prop_produce_basket', 0.08, 1.12, 0.18, 0.52, 0.75);
      registerStation(
        `station_trade_${building.id}`,
        4.3,
        2.0,
        -0.4,
        'Basket & Checkout',
        'PAY CASH, BARTER & STAMP CARD',
        '#f4cc70',
        'produce',
        'basket',
        tradeStation
      );

      // Extra overflowing organic crates flanking the front entrance
      placeStoreGlb(group, 'prop_produce_apples_crate', -6.8, 4.6, 0.32, 0.64, 1.05);
      placeStoreGlb(group, 'prop_produce_greens_crate', 6.8, 4.6, -0.28, 0.58, 1.05);

      // CENTERPIECE: OMINOUSLY GLOWING RED HEIRLOOM TOMATO UNDER A GLASS CLOCHE (flanked by heirloom tomato crates!)
      const tomatoStation = new THREE.Group();
      tomatoStation.position.set(0, 0, -0.45);
      placeStoreGlb(tomatoStation, 'prop_produce_tomato_crate', -1.25, 0.25, 0.28, 0.52, 0.95);
      placeStoreGlb(tomatoStation, 'prop_produce_tomato_crate', 1.25, 0.25, -0.28, 0.52, 0.95);
      const pedBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.72, 1.02, 12),
        new THREE.MeshStandardMaterial({ color: 0x2a1419, roughness: 0.78 })
      );
      pedBase.position.y = 0.51;
      const pedVelvet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.62, 0.08, 16),
        new THREE.MeshStandardMaterial({ color: 0x6b1220, roughness: 0.9 })
      );
      pedVelvet.position.y = 1.04;
      glowingTomatoMat = new THREE.MeshStandardMaterial({
        color: 0xff1e2a,
        emissive: 0xff1822,
        emissiveIntensity: 1.85,
        roughness: 0.22,
        metalness: 0.08
      });
      const tomatoFruit = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), glowingTomatoMat);
      tomatoFruit.scale.set(1.12, 0.86, 1.12);
      tomatoFruit.position.y = 1.32;
      const tomatoStem = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.14, 5),
        new THREE.MeshStandardMaterial({ color: 0x2f8a3e, emissive: 0x16441d, emissiveIntensity: 0.45 })
      );
      tomatoStem.position.y = 1.56;
      const glassCloche = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.44, 0.68, 16, 1, false),
        new THREE.MeshStandardMaterial({
          color: 0xffd6d6,
          transparent: true,
          opacity: 0.22,
          roughness: 0.08,
          metalness: 0.1,
          depthWrite: false
        })
      );
      glassCloche.position.y = 1.42;
      const tomatoHaloMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xff2434,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      localSpriteMats.push(tomatoHaloMat);
      glowingTomatoHalo = new THREE.Sprite(tomatoHaloMat);
      glowingTomatoHalo.position.set(0, 1.36, 0);
      glowingTomatoHalo.scale.set(2.4, 2.4, 1);
      tomatoStation.add(pedBase, pedVelvet, tomatoFruit, tomatoStem, glassCloche, glowingTomatoHalo);
      registerStation(
        `station_tomato_${building.id}`,
        0,
        2.15,
        -0.45,
        '🍅 Glowing Heirloom Tomato',
        'DREADED RED-LEVEL TEMPTATION',
        '#ff5263',
        'produce',
        'browse',
        tomatoStation,
        true
      );
    }
  }

  // =========================================================================
  // 9. CANDLELIT ART-HOUSE CINEMA INTERIOR (DARKENED HALL, SEATS, CANDLES,
  //    BIG SILVER SCREEN WITH LOOPING ARCHIVE.ORG CARTOON & 1 AUTEUR DIRECTOR!)
  // =========================================================================
  let cinemaDirectorHandle: InteriorCinemaDirector | undefined;
  let cinemaVideoEl: HTMLVideoElement | null = null;
  let cinemaScreenLight: THREE.PointLight | null = null;
  let cinemaBeamMat: THREE.MeshBasicMaterial | null = null;
  if (theme === 'cinema') {
    altarMesh.visible = false;
    // Dim general room lighting so the darkened cinema glows strictly by candlelight & the big silver screen!
    group.traverse((obj) => {
      if (obj instanceof THREE.AmbientLight) {
        obj.intensity = Math.min(obj.intensity, 0.24);
      } else if (obj instanceof THREE.HemisphereLight) {
        obj.intensity = Math.min(obj.intensity, 0.22);
      } else if (obj instanceof THREE.DirectionalLight) {
        obj.intensity = Math.min(obj.intensity, 0.16);
      } else if (obj instanceof THREE.PointLight) {
        obj.intensity *= 0.35;
      }
    });

    const cinemaGroup = new THREE.Group();
    cinemaGroup.userData.noBatch = true;

    // Central crimson carpet aisle runner leading down to the silver screen
    const carpetMat = new THREE.MeshStandardMaterial({ color: 0x5c1122, roughness: 0.92, metalness: 0.02 });
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.04, 15.5), carpetMat);
    carpet.position.set(0, 0.02, -0.5);
    cinemaGroup.add(carpet);

    // Stage / proscenium platform beneath the big silver screen
    const stageMat = new THREE.MeshStandardMaterial({ color: 0x1e1017, roughness: 0.85, metalness: 0.05 });
    const stage = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.42, 3.0), stageMat);
    stage.position.set(0, 0.21, -8.1);
    cinemaGroup.add(stage);

    // Big Silver Screen with looping public-domain archive.org cartoon video texture!
    const screenW = 11.4;
    const screenH = 6.2;
    const screenMat = new THREE.MeshBasicMaterial({ color: 0xf4efe0 });
    const reel = cinemaOpts?.reel;
    if (reel && typeof document !== 'undefined') {
      try {
        const video = document.createElement('video');
        video.src = resolveAssetUrl(reel.videoPath);
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;
        video.autoplay = true;
        video.crossOrigin = 'anonymous';
        video.preload = 'auto';
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay fallback handled silently; will start on next user gesture
          });
        }
        const vidTex = new THREE.VideoTexture(video);
        vidTex.colorSpace = THREE.SRGBColorSpace;
        vidTex.minFilter = THREE.LinearFilter;
        vidTex.magFilter = THREE.LinearFilter;
        localTextures.push(vidTex);
        screenMat.map = vidTex;
        screenMat.needsUpdate = true;
        cinemaVideoEl = video;
      } catch {
        // Headless/jsdom environment: keeps luminous silver screen fallback cleanly
      }
    }
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), screenMat);
    screenMesh.position.set(0, 4.15, -8.85);
    screenMesh.userData.noBatch = true;
    cinemaGroup.add(screenMesh);
    if(reel) {
      const marquee=cinemaMarquee(reel);
      localTextures.push(marquee.material.map!);
      cinemaGroup.add(marquee);
    }

    // Velvet crimson proscenium frame & curtains flanking the silver screen
    const curtainMat = new THREE.MeshStandardMaterial({ color: 0x6b1224, roughness: 0.88, metalness: 0.06 });
    const goldFrameMat = new THREE.MeshStandardMaterial({ color: 0xc99a44, roughness: 0.36, metalness: 0.72 });
    const leftCurtain = new THREE.Mesh(new THREE.BoxGeometry(1.75, 7.2, 0.55), curtainMat);
    leftCurtain.position.set(-screenW / 2 - 0.78, 4.1, -8.7);
    const rightCurtain = new THREE.Mesh(new THREE.BoxGeometry(1.75, 7.2, 0.55), curtainMat);
    rightCurtain.position.set(screenW / 2 + 0.78, 4.1, -8.7);
    const topValance = new THREE.Mesh(new THREE.BoxGeometry(screenW + 3.6, 0.95, 0.72), curtainMat);
    topValance.position.set(0, 7.65, -8.62);
    const screenBorder = new THREE.Mesh(new THREE.BoxGeometry(screenW + 0.36, screenH + 0.36, 0.14), goldFrameMat);
    screenBorder.position.set(0, 4.15, -8.94);
    cinemaGroup.add(leftCurtain, rightCurtain, topValance, screenBorder);

    // Subtle vintage silver-screen light glow + soft projector beam expanding SMALL-TO-LARGE from rear projector lens to silver screen
    cinemaScreenLight = new THREE.PointLight(0xeef0ff, 2.2, 16, 1.5);
    cinemaScreenLight.position.set(0, 4.1, -6.2);
    cinemaGroup.add(cinemaScreenLight);

    // Vintage brass/iron film projector housing mounted at the rear booth (+z)
    const projBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.72, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x1e1820, roughness: 0.55, metalness: 0.5 })
    );
    projBox.position.set(0, 6.25, 6.1);
    const projLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 0.34, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff6dc })
    );
    projLens.rotation.x = Math.PI / 2;
    projLens.position.set(0, 6.15, 5.5);
    cinemaGroup.add(projBox, projLens);

    cinemaBeamMat = new THREE.MeshBasicMaterial({
      color: 0xf6eed6,
      transparent: true,
      opacity: 0.058,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    localSpriteMats.push(cinemaBeamMat);
    // CylinderGeometry(topRadius=narrow lens, bottomRadius=wide screen spread) oriented cleanly from rear projector (+z) to silver screen (-z)
    const beamLen = 14.35;
    const beamCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 4.45, beamLen, 20, 1, true),
      cinemaBeamMat
    );
    beamCone.position.set(0, 5.15, -1.62);
    // Local +Y (narrow 0.18 lens end) points back/up to projector (0, 6.15, +5.5); local -Y (wide 4.45 screen end) opens onto silver screen (0, 4.15, -8.85)!
    beamCone.rotation.x = Math.PI * 0.5 - Math.atan2(2.0, beamLen);
    cinemaGroup.add(beamCone);

    // Rows of plush crimson-velvet cinema seats on left & right of the central candlelit aisle
    const seatVelvetMat = new THREE.MeshStandardMaterial({ color: 0x74162b, roughness: 0.86, metalness: 0.04 });
    const seatWoodMat = new THREE.MeshStandardMaterial({ color: 0x261614, roughness: 0.78, metalness: 0.1 });
    const seatRowsZ = [-1.4, 1.1, 3.6];
    const seatColsX = [-7.8, -5.8, -3.8, 3.8, 5.8, 7.8];
    const seatBaseGeo = new THREE.BoxGeometry(1.42, 0.48, 1.02);
    const seatBackGeo = new THREE.BoxGeometry(1.42, 1.05, 0.24);
    const armGeo = new THREE.BoxGeometry(0.16, 0.64, 1.04);
    for (const rz of seatRowsZ) {
      for (const sx of seatColsX) {
        const seat = new THREE.Group();
        seat.position.set(sx, 0, rz);
        const cushion = new THREE.Mesh(seatBaseGeo, seatVelvetMat);
        cushion.position.set(0, 0.42, 0);
        const backrest = new THREE.Mesh(seatBackGeo, seatVelvetMat);
        backrest.position.set(0, 0.96, 0.42);
        const armL = new THREE.Mesh(armGeo, seatWoodMat);
        armL.position.set(-0.76, 0.56, 0.04);
        const armR = new THREE.Mesh(armGeo, seatWoodMat);
        armR.position.set(0.76, 0.56, 0.04);
        seat.add(cushion, backrest, armL, armR);
        cinemaGroup.add(seat);
      }
    }

    // Warm flickering tall beeswax candles lining the aisle & proscenium stage
    const waxMat = new THREE.MeshStandardMaterial({ color: 0xf4e7c6, roughness: 0.65, metalness: 0.02 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffd268 });
    const candleGeo = new THREE.CylinderGeometry(0.08, 0.11, 0.62, 8);
    const flameGeo = new THREE.ConeGeometry(0.065, 0.22, 6);
    const candleSpots: [number, number, number][] = [
      [-2.1, 0, -5.8], [2.1, 0, -5.8],
      [-5.6, 0.42, -6.9], [0, 0.42, -6.9], [5.6, 0.42, -6.9],
      [-2.1, 0, -2.5], [2.1, 0, -2.5],
      [-2.1, 0, 0.2], [2.1, 0, 0.2],
      [-2.1, 0, 2.8], [2.1, 0, 2.8],
      [-2.1, 0, 5.4], [2.1, 0, 5.4],
      [-9.2, 0, -3.4], [9.2, 0, -3.4]
    ];
    for (let ci = 0; ci < candleSpots.length; ci++) {
      const [cx, cy, cz] = candleSpots[ci];
      const wax = new THREE.Mesh(candleGeo, waxMat);
      wax.position.set(cx, cy + 0.31, cz);
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(cx, cy + 0.72, cz);
      candleFlames.push(flame);
      const haloMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffb84d,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      localSpriteMats.push(haloMat);
      const halo = new THREE.Sprite(haloMat);
      halo.position.set(cx, cy + 0.76, cz);
      halo.scale.set(0.95, 0.95, 1);
      cinemaGroup.add(wax, flame, halo);
    }

    // Single cozy candlelit warm amber pool illuminating the central aisle & director (avoids extra PointLight shader cost!)
    const aisleLightA = new THREE.PointLight(0xffaa4c, 2.6, 18, 1.5);
    aisleLightA.position.set(0, 2.1, -1.8);
    cinemaGroup.add(aisleLightA);

    // ONE French / Franco-Canadian Auteur Director standing near the candlelit front-right aisle
    if (cinemaOpts?.director && cinemaOpts?.reel) {
      const dir = cinemaOpts.director;
      const dirGroup = new THREE.Group();
      const dirX = 3.2;
      const dirZ = -4.3;
      dirGroup.position.set(dirX, 0, dirZ);
      dirGroup.rotation.y = -0.55;
      const dirUd = {
        interactType: 'cinema_director',
        directorId: dir.id,
        cinemaId: building.id,
        reelId: cinemaOpts.reel.id
      };
      dirGroup.userData = { ...dirUd, noBatch: true };

      // Stylized artist fallback silhouette (replaced smoothly when npc_director_1..3.glb loads)
      const fallback = new THREE.Group();
      const coatMat = new THREE.MeshStandardMaterial({ color: 0x221d2b, roughness: 0.78 });
      const scarfMat = new THREE.MeshStandardMaterial({ color: dir.accentHex, roughness: 0.65 });
      const headMat = new THREE.MeshStandardMaterial({ color: 0xe6c7ae, roughness: 0.7 });
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 1.24, 10), coatMat);
      torso.position.y = 0.64;
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 16), scarfMat);
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 1.24;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), headMat);
      head.position.y = 1.46;
      const beret = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.19, 0.09, 12), coatMat);
      beret.position.set(0.04, 1.63, 0);
      beret.rotation.z = -0.22;
      fallback.add(torso, scarf, head, beret);
      dirGroup.add(fallback);

      void tryAttachGlbModel(dir.meshSlot, dirGroup, {
        targetHeight: 1.78,
        maxExtent: 1.15,
        hideFallbackChildren: true
      });

      const ringGeo = new THREE.RingGeometry(0.62, 0.78, 24);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: dir.accentHex,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide
      });
      const footRing = new THREE.Mesh(ringGeo, ringMat);
      footRing.position.y = 0.04;
      dirGroup.add(footRing);

      const hitBox = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 2.15, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = 1.05;
      hitBox.userData = { ...dirUd };
      dirGroup.add(hitBox);

      cinemaGroup.add(dirGroup);
      cinemaDirectorHandle = {
        director: dir,
        reel: cinemaOpts.reel,
        group: dirGroup,
        x: dirX,
        z: dirZ
      };
    }

    group.add(cinemaGroup);
  }

  // Batch static architectural interior meshes by material (slashes ~200+ interior draw calls down to ~15-25!)
  const restFlameScales = candleFlames.map(flame => flame.scale.clone());
  const interiorDynamic = new Set<THREE.Object3D>([
    floorMesh,
    altarMesh,
    exitPortal,
    ...candleFlames,
    ...animatedProps,
    ...npcs.map((n) => n.group),
    ...thelemaWizards.map((w) => w.group),
    ...shopStations.map((s) => s.group),
    ...(cinemaDirectorHandle ? [cinemaDirectorHandle.group] : []),
    ...collectibles.map((c) => c.mesh)
  ]);

  const collection=portraitsFor(building.id,gallery || collectionMoved);
  collection.forEach((photo,i)=>{
    const frame=new THREE.Group();
    frame.name=photo.file;
    frame.userData={interactType:'portrait',index:portraits.indexOf(photo)};
    const h=gallery?3.65:3.15, w=gallery?2.8:h*photo.ratio;
    if (gallery) frame.position.set((i%3-1)*6,i<3?6.48:2.31,-9.43);
    else {
      frame.position.set(-11.37,5.97,4.35);
      frame.rotation.y=Math.PI/2;
    }
    const texture=sharedPaintingLoader.load(resolvePublicAssetPath('textures/crowley/'+photo.file));
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.anisotropy=4;
    if (gallery) {
      // Cover each mat without distorting the photo. Keep headroom on tall prints.
      const crop = (w/h) / photo.ratio;
      texture.repeat.set(Math.min(1,crop),Math.min(1,1/crop));
      texture.offset.set((1-texture.repeat.x)/2,(1-texture.repeat.y)*.92);
    }
    localTextures.push(texture);
    const print=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,color:0xe9d9c5}));
    print.position.z=.13;
    const mount=new THREE.Mesh(new THREE.BoxGeometry(w+.22,h+.22,.06),darkWoodMat);
    mount.position.z=.088;
    const rail=new THREE.Mesh(new THREE.BoxGeometry(w+.39,h+.39,.1),goldTrimMat);
    frame.add(rail,mount,print);
    if (gallery) {
      // Raised gilt inner lip and four diamond bosses on the dark reveal.
      const accents = new THREE.InstancedMesh(new THREE.BoxGeometry(),goldTrimMat,8);
      const matrix = new THREE.Matrix4();
      let slot = 0;
      for (const sign of [-1,1]) {
        accents.setMatrixAt(slot++,matrix.makeScale(w+.08,.035,.05).setPosition(0,sign*(h/2+.025),.14));
        accents.setMatrixAt(slot++,matrix.makeScale(.035,h,.05).setPosition(sign*(w/2+.025),0,.14));
        for (const side of [-1,1]) {
          matrix.makeRotationZ(Math.PI/4).scale(new THREE.Vector3(.13,.13,.09));
          accents.setMatrixAt(slot++,matrix.setPosition(side*(w/2+.1),sign*(h/2+.1),.16));
        }
      }
      frame.add(accents);
    }
    portraitFrames.push(frame);
    group.add(frame);
  });
  if (shaded && sconces.length) {
    const atlas = roomLightMap(roomW,roomD,wallBodyH,sconces);
    localTextures.push(atlas);
    wallMat.lightMap = floorMat.lightMap = atlas;
    wallMat.lightMapIntensity = dim ? 5.7 : 4.8;
    floorMat.lightMapIntensity = dim ? 4.1 : 3.2;
    if(dim) for(const mat of [wallMat,floorMat]){
      mat.color.multiplyScalar(nightShop ? .56 : .86);
      mat.emissiveIntensity *= nightShop ? .34 : .75;
    }
    assignLightUV(backWall.geometry,0,roomW,roomD,wallBodyH);
    assignLightUV(leftWall.geometry,1,roomW,roomD,wallBodyH);
    assignLightUV(rightWall.geometry,2,roomW,roomD,wallBodyH);
    assignLightUV(floorMesh.geometry,3,roomW,roomD,wallBodyH);
  }
  batchStaticSubtreeByMaterial(group, {
    skipObject: (obj) => obj.userData.noBatch || interiorDynamic.has(obj) || Boolean(obj.userData?.interactType)
  });

  if (shaded) bakeFurnitureOcclusion(floorMesh.geometry,shadows.mesh);
  group.add(shadows.mesh);
  // Freeze static matrices on interior architecture (leaves animated flames, props, exit halo, NPCs & collectibles dynamic!)
  const interiorDynamicTransforms = new Set<THREE.Object3D>([
    exitPortal,
    ...candleFlames,
    ...animatedProps,
    ...npcs.map((n) => n.group),
    ...npcs.map((n) => n.footRing).filter((r): r is THREE.Mesh => Boolean(r)),
    ...thelemaWizards.map((w) => w.group),
    ...shopStations.map((s) => s.group),
    ...(cinemaDirectorHandle ? [cinemaDirectorHandle.group] : []),
    ...collectibles.map((c) => c.mesh)
  ]);
  freezeStaticMatrices(group, (obj) => obj instanceof THREE.Bone || interiorDynamicTransforms.has(obj));

  let disposed = false;
  return {
    shelfTargets,
    portraitFrames,
    furnitureShadows: shadows.mesh,
    group,
    building,
    floorMesh,
    npcs,
    thelemaWizards: thelemaWizards.length > 0 ? thelemaWizards : undefined,
    shopStations: shopStations.length > 0 ? shopStations : undefined,
    cinemaDirector: cinemaDirectorHandle,
    collectibles,
    altarMesh,
    exitPortal,
    bounds: {
      minX: -roomW / 2 + 1.5,
      maxX: roomW / 2 - 1.5,
      minZ: -roomD / 2 + 1.8,
      maxZ: roomD / 2 - 1.2
    },
    update(dt: number, time: number) {
      pulseStudio?.(time);
      pack?.update(time,dt);
      surround.material.uniforms.time.value=time;
      for(const actor of roomActors){
        actor.pose(time,dt,false);
        if(actor.mesh.parent?.userData.isHecticSewer) {
          const phase=actor.mesh.parent.userData.phase;
          for(const s of [-1,1]){
            actor.mesh.skeleton.getBoneByName('sleeve'+s)!.rotation.x=-.64;
            actor.mesh.skeleton.getBoneByName('cuff'+s)!.rotation.x=-.86+s*.2*Math.sin(10*time+phase);
          }
        }
      }
      // Gently breathe & rotate subtle exit threshold ring to match exterior door halos
      const exitScale = 1 + Math.sin(time * 1.9) * 0.055;
      exitPortal.scale.set(exitScale, 1, exitScale);
      exitRing.rotation.z = time * .22;
      exitRing.material.opacity = .78+.12*Math.sin(time*1.9);
      exitGlowMat.opacity = .21+.07*Math.sin(time*1.9);
      if (cinemaScreenLight) {
        // Subtle 16mm vintage projector flicker over the darkened velvet seats
        cinemaScreenLight.intensity = 2.0 + Math.sin(time * 19.3) * 0.16 + Math.cos(time * 7.7) * 0.12;
      }
      if (cinemaBeamMat) {
        cinemaBeamMat.opacity = 0.048 + Math.sin(time * 14.2) * 0.011;
      }
      if (glowingTomatoMat) {
        glowingTomatoMat.emissiveIntensity = 1.6 + Math.sin(time * 3.1) * 0.55;
      }
      if (glowingTomatoHalo) {
        const ts = 2.0 + Math.sin(time * 3.1) * 0.32;
        glowingTomatoHalo.scale.set(ts, ts, 1);
      }

      tendFire?.(time);
      for (let i = 0; i < candleFlames.length; i++) {
        candleFlames[i].scale.y = restFlameScales[i].y * flameStrength(time, i * 1.7);
      }
      for (let i = 0; i < thelemaWizards.length; i++) {
        const w = thelemaWizards[i];
        // Keep acolytes firmly planted at y = 0 (never hovering on a platform!) with subtle gesturing sway
        w.group.position.y = 0;
        w.group.rotation.z = Math.sin(time * 2.4 + w.phase * 1.4) * 0.025;
      }
      for (let i = 0; i < animatedProps.length; i++) {
        const p = animatedProps[i];
        const ud = p.userData;
        if (ud?.haze) {
          const i=ud.haze-1;
          p.position.x=i*7%19-9+1.4*Math.sin(time*.27+i);
          p.position.y=1+i%5+.52*Math.sin(time*.41+i);
        } else if (ud?.isHecticSewer) {
          const ph = (ud.phase as number) || 0;
          p.rotation.x = 0.14 + Math.sin(time * 13.5 + ph) * 0.16;
          p.position.y = Math.abs(Math.sin(time * 13.5 + ph)) * 0.06;
        } else if (ud?.isAstrolabeRing) {
          p.rotation.x += dt * ((ud.rx as number) || 0.2);
          p.rotation.y += dt * ((ud.ry as number) || 0.3);
          p.rotation.z += dt * ((ud.rz as number) || 0.1);
        } else if (ud?.isScaleBeam) {
          p.rotation.z = Math.sin(time * 1.1) * 0.08;
        } else if (ud?.isCenser) {
          p.rotation.z = Math.sin(time * 1.55) * 0.13;
          p.rotation.x = Math.cos(time * 1.1) * 0.05;
        } else if (ud?.isVapourSprite) {
          const cycle = ((time * ((ud.speed as number) || 0.7) + ((ud.phase as number) || 0)) % 3.4) / 3.4;
          p.position.y = ((ud.baseY as number) || 2.3) + cycle * 3.4;
          p.position.x = ((ud.baseX as number) || 0) + Math.sin(time * 1.6 + ((ud.phase as number) || 0)) * 0.42;
          const sc = 0.55 + Math.sin(cycle * Math.PI) * 1.45;
          p.scale.set(sc, sc, 1);
        } else if (ud?.isStarRipple) {
          p.rotation.z += dt * 0.06;
        } else {
          p.rotation.y += dt * 0.7;
        }
      }
      for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        if (n.footRing && n.footRing.visible) {
          const pulse = 1 + Math.sin(time * 2.4 + i * 1.1) * 0.055;
          n.footRing.scale.set(pulse, pulse, 1);
        }
      }
      for (let i = 0; i < collectibles.length; i++) {
        const c = collectibles[i];
        c.mesh.rotation.y = time * 1.4;
        c.mesh.position.y = c.baseY + Math.sin(time * 2.5 + c.x) * 0.1;
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (cinemaVideoEl) {
        try {
          cinemaVideoEl.pause();
          cinemaVideoEl.removeAttribute('src');
          cinemaVideoEl.load();
        } catch {
          // Ignore headless video cleanup
        }
        cinemaVideoEl = null;
      }
      group.remove(shadows.mesh);
      pack?.dispose();
      for(const actor of roomActors) actor.mesh.skeleton.dispose();
      shadows.dispose();
      unregisterModelMixersInSubtree(group);
      for (const npc of npcs) npc.actor?.dispose();
      const geos = new Set<THREE.BufferGeometry>();
      const mats = new Set<THREE.Material>();
      const protectedSharedRoots = new Set<THREE.Object3D>([
        ...npcs.map((n) => n.group),
        ...thelemaWizards.map((w) => w.group),
        ...(cinemaDirectorHandle ? [cinemaDirectorHandle.group] : []),
        ...collectibles.map((c) => c.mesh)
      ]);

      const isInsideSharedOrCachedSubtree = (obj: THREE.Object3D): boolean => {
        let cur: THREE.Object3D | null = obj;
        while (cur) {
          if (cur.userData?.__isGlbModel || protectedSharedRoots.has(cur)) return true;
          cur = cur.parent;
        }
        return false;
      };

      const addLocalMat = (m: THREE.Material | null | undefined): void => {
        if (m && !sharedCachedMaterials.has(m)) mats.add(m);
      };

      group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (isInsideSharedOrCachedSubtree(obj)) return;
          // Instanced attributes are owned by the mesh, separate from geometry.
          if (obj instanceof THREE.InstancedMesh) obj.dispose();
          if (obj.geometry) geos.add(obj.geometry);
          if (Array.isArray(obj.material)) {
            for (let i = 0; i < obj.material.length; i++) addLocalMat(obj.material[i]);
          } else {
            addLocalMat(obj.material);
          }
        }
      });

      for (const m of localSpriteMats) addLocalMat(m);
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
      for (const t of localTextures) {
        if (!sharedCachedTextures.has(t)) t.dispose();
      }
    }
  };
}
