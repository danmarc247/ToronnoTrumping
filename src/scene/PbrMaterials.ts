import * as THREE from 'three';
import { resolveAssetUrl } from '../utils/assetUrl';
import { buildNormalMapFromCanvas, buildRoughnessMapFromCanvas } from './ArcaneTextures';

/**
 * Nocturnal Gothic PBR Material Loader.
 * Immediately renders crisp procedural nocturnal albedo, grain-free Sobel normal relief,
 * and wet-sheen roughness on frame 0 (zero black/flat stalls and jsdom-safe), then
 * seamlessly upgrades surfaces with local 512px web-optimized textures from
 * ArchiveTextures.net (`/textures/archivetextures/`) and the user's Black Marble Tiles
 * pack (`/textures/user/black_marble_tiles/`), falling back to ambientCG if unmapped.
 */

const ACG_BASE = 'https://acg-media.struffelproductions.com/file/ambientCG-Web/content';

export type AmbientCGAssetId =
  | 'Bricks059'
  | 'Bricks075A'
  | 'Rock030'
  | 'Rock035'
  | 'StoneWall016'
  | 'Facade001'
  | 'PavingStones138'
  | 'PavingStones070'
  | 'RoofingTiles010'
  | 'RoofingTiles003'
  | 'WoodFloor040'
  | 'WoodParquet'
  | 'StoneAshlar'
  | 'Planks021'
  | 'Marble012'
  | 'Copper003'
  | 'Velvet001'
  | 'Jacquard001';

/**
 * Verified 512x512 web-optimized JPEG albedo maps sourced from ArchiveTextures.net
 * and CC0 PolyHaven.com paving sets (`pavement_flagstone_*`, `cobble_street_*`).
 * Marble012 remains wired to the user's `/textures/user/black_marble_tiles/` PBR pack.
 */
export const ARCHIVETEXTURES_COLOR_MAP: Partial<Record<AmbientCGAssetId, string>> = {
  StoneWall016: '/textures/archivetextures/cathedral_stone.jpg',
  Rock035: '/textures/archivetextures/cathedral_stone.jpg',
  Bricks059: '/textures/archivetextures/gothic_brick.jpg',
  Bricks075A: '/textures/archivetextures/gothic_brick.jpg',
  Rock030: '/textures/archivetextures/obsidian_rock.jpg',
  RoofingTiles010: '/textures/archivetextures/dark_slate_roof.jpg',
  RoofingTiles003: '/textures/archivetextures/dark_slate_roof.jpg',
  WoodFloor040: '/textures/archivetextures/church_wood.jpg',
  Planks021: '/textures/archivetextures/church_wood.jpg',
  PavingStones138: '/textures/pavement_flagstone_albedo.jpg',
  PavingStones070: '/textures/cobble_street_albedo.jpg',
  Copper003: '/textures/archivetextures/antique_gold_silver.jpg',
  Facade001: '/textures/archivetextures/gothic_facade_trim.jpg',
  Velvet001: '/textures/polyhaven/gothic_velvet.jpg',
  Jacquard001: '/textures/polyhaven/gothic_jacquard.jpg'
};

/**
 * Full 3-map (albedo + NormalGL + roughness) local 512px CC0 PBR texture packs.
 */
export const LOCAL_PBR_PACKS: Partial<
  Record<AmbientCGAssetId, { color: string; normal: string; roughness: string }>
> = {
  WoodParquet: {
    color: '/textures/gothic/herringbone_parquet_diff_1k.jpg',
    normal: '/textures/gothic/herringbone_parquet_nor_gl_1k.jpg',
    roughness: '/textures/gothic/herringbone_parquet_rough_1k.jpg'
  },
  StoneAshlar: {
    color: '/textures/gothic/stone_brick_wall_001_diff_1k.jpg',
    normal: '/textures/gothic/stone_brick_wall_001_nor_gl_1k.jpg',
    roughness: '/textures/gothic/stone_brick_wall_001_rough_1k.jpg'
  },
  WoodFloor040: {
    color: '/textures/gothic/wood_floor_deck_diff_1k.jpg',
    normal: '/textures/gothic/wood_floor_deck_nor_gl_1k.jpg',
    roughness: '/textures/gothic/wood_floor_deck_rough_1k.jpg'
  },
  Bricks059: {
    color: '/textures/gothic/brick_wall_001_diffuse_1k.jpg',
    normal: '/textures/gothic/brick_wall_001_nor_gl_1k.jpg',
    roughness: '/textures/gothic/brick_wall_001_rough_1k.jpg'
  },
  Bricks075A: {
    color: '/textures/gothic/red_brick_diff_1k.jpg',
    normal: '/textures/gothic/red_brick_nor_gl_1k.jpg',
    roughness: '/textures/gothic/red_brick_rough_1k.jpg'
  },
  Marble012: {
    color: '/textures/user/black_marble_tiles/color.jpg',
    normal: '/textures/user/black_marble_tiles/normal.jpg',
    roughness: '/textures/user/black_marble_tiles/roughness.jpg'
  },
  PavingStones138: {
    color: '/textures/pavement_flagstone_albedo.jpg',
    normal: '/textures/pavement_flagstone_normal.jpg',
    roughness: '/textures/pavement_flagstone_roughness.jpg'
  },
  PavingStones070: {
    color: '/textures/cobble_street_albedo.jpg',
    normal: '/textures/cobble_street_normal.jpg',
    roughness: '/textures/cobble_street_roughness.jpg'
  }
};

export const ARCHIVETEXTURES_BONUS_MAPS = {
  darkMarbleGold: '/textures/archivetextures/dark_marble_gold.jpg'
} as const;

export interface PbrMaterialOptions {
  assetId: AmbientCGAssetId;
  tintHex: number;
  roughness: number;
  metalness: number;
  repeatX: number;
  repeatY: number;
  normalScale?: number;
  preserveExistingMap?: boolean;
  existingMap?: THREE.Texture;
  emissiveMap?: THREE.Texture;
  emissiveHex?: number;
  emissiveIntensity?: number;
  vertexColors?: boolean;
  /** Room-owned material and atlas. The underlying PBR textures remain shared. */
  localLightMap?: boolean;
}

const sharedLoader = new THREE.TextureLoader();
sharedLoader.setCrossOrigin('anonymous');
const textureCache = new Map<string, THREE.Texture>();
const baseTextureByUrl = new Map<string, THREE.Texture>();
const pendingUrlCallbacks = new Map<string, Array<(baseTex: THREE.Texture) => void>>();
const normalCanvasCache = new Map<string, HTMLCanvasElement>();
const albedoCanvasCache = new Map<string, HTMLCanvasElement>();
const roughnessCanvasCache = new Map<string, HTMLCanvasElement>();
const proceduralCache = new Map<string, THREE.CanvasTexture>();
// Retain the authored scale, including for materials loaded while the option is on.
const reliefMaterials = new Map<THREE.MeshStandardMaterial,number>();
let reliefFactor = 1;
export function setSurfaceRelief(enabled: boolean) {
  const factor = enabled ? 1.24 : 1;
  if (factor === reliefFactor) return;
  reliefFactor = factor;
  for (const [material, base] of reliefMaterials) material.normalScale.setScalar(base * factor);
}

const materialCache = new Map<string, THREE.MeshStandardMaterial>();
const lambertCache = new Map<string, THREE.MeshLambertMaterial>();

type ReliefKind = 'brick' | 'stone' | 'cobble' | 'slate' | 'wood' | 'marble' | 'metal';

function configurePbrTexture<T extends THREE.Texture>(
  tex: T,
  repeatX: number,
  repeatY: number,
  isColor: boolean
): T {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  // Cap anisotropy at 2 for Firefox stability without GPU texture-fetch stalls
  tex.anisotropy = 2;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return tex;
}

function toNocturnalTint(tintHex: number): number {
  const r = (tintHex >> 16) & 0xff;
  const g = (tintHex >> 8) & 0xff;
  const b = tintHex & 0xff;
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  // Prevent washed-out daytime neutral gray tints on non-facade surfaces
  if (minC > 0xc4 && maxC - minC < 24) {
    return ((Math.round(r * 0.56) << 16) | (Math.round(g * 0.54) << 8) | Math.round(b * 0.62)) >>> 0;
  }
  return tintHex;
}

function getAssetSeed(assetId: AmbientCGAssetId): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < assetId.length; i++) {
    h ^= assetId.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function safeEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot: number,
  start: number,
  end: number
): void {
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, rx, ry, rot, start, end);
  } else {
    ctx.arc(x, y, Math.max(rx, ry), start, end);
  }
}

function paintHeightfield(
  ctx: CanvasRenderingContext2D,
  size: number,
  seed: number,
  kind: ReliefKind
): void {
  const rand = seededRand(seed);

  if (kind === 'brick') {
    ctx.fillStyle = '#222222';
    ctx.fillRect(0, 0, size, size);
    const rows = 12;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const shade = Math.floor(154 + rand() * 64);
        const bevel = Math.max(48, shade - 42);
        const bx = c * cw + off + 2;
        const by = r * rh + 2;
        ctx.fillStyle = `rgb(${bevel},${bevel},${bevel})`;
        ctx.fillRect(bx, by, cw - 4, rh - 4);
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillRect(bx + 2, by + 2, cw - 8, rh - 8);
      }
    }
  } else if (kind === 'cobble') {
    // Rounded wet cobblestones & interlocking flagstones with damp recessed joints
    ctx.fillStyle = '#181818';
    ctx.fillRect(0, 0, size, size);
    const rows = 8;
    const cols = 8;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const jx = (rand() - 0.5) * 2.5;
        const jy = (rand() - 0.5) * 2.0;
        const cx = c * cw + off + cw * 0.5 + jx;
        const cy = r * rh + rh * 0.5 + jy;
        const rad = Math.min(cw, rh) * 0.45;
        const peak = Math.floor(178 + rand() * 58);
        const edge = Math.max(54, peak - 88);
        const g = ctx.createRadialGradient(cx - 2, cy - 2, rad * 0.15, cx, cy, rad);
        g.addColorStop(0, `rgb(${peak},${peak},${peak})`);
        g.addColorStop(0.72, `rgb(${Math.round((peak + edge) * 0.52)},${Math.round((peak + edge) * 0.52)},${Math.round((peak + edge) * 0.52)})`);
        g.addColorStop(1, `rgb(${edge},${edge},${edge})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        safeEllipse(ctx, cx, cy, cw * 0.43, rh * 0.41, (rand() - 0.5) * 0.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kind === 'slate') {
    ctx.fillStyle = '#2c2c2c';
    ctx.fillRect(0, 0, size, size);
    const rows = 10;
    const cols = 8;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const topShade = Math.floor(114 + rand() * 44);
        const botShade = Math.min(244, topShade + 74);
        const sx = c * cw + off + 1;
        const sy = r * rh + 1;
        const g = ctx.createLinearGradient(sx, sy, sx, sy + rh - 2);
        g.addColorStop(0, `rgb(${topShade},${topShade},${topShade})`);
        g.addColorStop(1, `rgb(${botShade},${botShade},${botShade})`);
        ctx.fillStyle = g;
        ctx.fillRect(sx, sy, cw - 2, rh - 3);
      }
    }
  } else if (kind === 'wood') {
    ctx.fillStyle = '#202020';
    ctx.fillRect(0, 0, size, size);
    const planks = 8;
    const ph = size / planks;
    for (let p = 0; p < planks; p++) {
      const base = Math.floor(138 + rand() * 48);
      ctx.fillStyle = `rgb(${Math.max(46, base - 38)},${Math.max(46, base - 38)},${Math.max(46, base - 38)})`;
      ctx.fillRect(0, p * ph + 1, size, ph - 2);
      ctx.fillStyle = `rgb(${base},${base},${base})`;
      ctx.fillRect(0, p * ph + 2.5, size, ph - 5);
      for (let g = 0; g < 16; g++) {
        const gs = Math.floor(base + (rand() - 0.5) * 32);
        ctx.fillStyle = `rgba(${gs},${gs},${gs},0.35)`;
        ctx.fillRect(0, p * ph + 2.5 + rand() * (ph - 5), size, 1.5);
      }
    }
  } else if (kind === 'marble' || kind === 'metal') {
    ctx.fillStyle = '#a8a8a8';
    ctx.fillRect(0, 0, size, size);
    if (kind === 'marble') {
      // Gothic slab & ornamental border inlay grooves
      ctx.strokeStyle = '#5c5c5c';
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, size - 8, size - 8);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(16, 16, size - 32, size - 32);
    } else {
      // Standing-seam architectural ribs & rivets
      for (let x = 0; x < size; x += 64) {
        ctx.fillStyle = '#d8d8d8';
        ctx.fillRect(x, 0, 4, size);
        ctx.fillStyle = '#4e4e4e';
        ctx.fillRect(x + 4, 0, 2, size);
      }
    }
    for (let v = 0; v < 18; v++) {
      const tone = kind === 'marble' ? 185 : 142;
      ctx.strokeStyle = `rgba(${tone},${tone},${tone},0.28)`;
      ctx.lineWidth = 1.2 + rand() * 2.2;
      ctx.beginPath();
      ctx.moveTo(rand() * size, 0);
      ctx.bezierCurveTo(rand() * size, size * 0.35, rand() * size, size * 0.65, rand() * size, size);
      ctx.stroke();
    }
  } else {
    // Dressed / carved ashlar stone blocks
    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(0, 0, size, size);
    const rows = 8;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.45);
      for (let c = -1; c <= cols; c++) {
        const shade = Math.floor(140 + rand() * 76);
        const bevel = Math.max(46, shade - 44);
        const bx = c * cw + off + 2;
        const by = r * rh + 2;
        ctx.fillStyle = `rgb(${bevel},${bevel},${bevel})`;
        ctx.fillRect(bx, by, cw - 4, rh - 4);
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillRect(bx + 3, by + 3, cw - 10, rh - 10);
      }
    }
  }
}

function paintNocturnalAlbedo(
  ctx: CanvasRenderingContext2D,
  size: number,
  seed: number,
  kind: ReliefKind
): void {
  const rand = seededRand(seed ^ 0x51f239);

  if (kind === 'cobble') {
    // Damp moss/rain mortar joints + textured moonlit cobble crowns
    ctx.fillStyle = '#4c4b52';
    ctx.fillRect(0, 0, size, size);
    const rows = 8;
    const cols = 8;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const cx = c * cw + off + cw * 0.5 + (rand() - 0.5) * 2;
        const cy = r * rh + rh * 0.5 + (rand() - 0.5) * 2;
        const base = Math.floor(175 + rand() * 44);
        const warm = Math.floor((rand() - 0.45) * 12);
        const g = ctx.createRadialGradient(cx - 2, cy - 2, 2, cx, cy, cw * 0.46);
        g.addColorStop(0, `rgb(${Math.min(240, base + 22 + warm)},${Math.min(238, base + 18)},${Math.min(246, base + 26 - warm)})`);
        g.addColorStop(0.75, `rgb(${base + warm},${base},${base + 6})`);
        g.addColorStop(1, `rgb(${base - 48},${base - 48},${base - 42})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        safeEllipse(ctx, cx, cy, cw * 0.43, rh * 0.41, 0, 0, Math.PI * 2);
        ctx.fill();

        if (rand() > 0.72) {
          ctx.fillStyle = 'rgba(72, 102, 82, 0.25)';
          ctx.fillRect(cx - cw * 0.3, cy + rh * 0.25, cw * 0.4, 2.5);
        }
      }
    }
  } else if (kind === 'slate') {
    ctx.fillStyle = '#4a4956';
    ctx.fillRect(0, 0, size, size);
    const rows = 10;
    const cols = 8;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const v = Math.floor(168 + rand() * 42);
        const sx = c * cw + off + 1;
        const sy = r * rh + 1;
        const g = ctx.createLinearGradient(sx, sy, sx, sy + rh - 2);
        g.addColorStop(0, `rgb(${v - 20},${v - 18},${v - 6})`);
        g.addColorStop(0.85, `rgb(${v},${v + 2},${v + 12})`);
        g.addColorStop(1, `rgb(${Math.min(245, v + 28)},${Math.min(245, v + 30)},${Math.min(252, v + 38)})`);
        ctx.fillStyle = g;
        ctx.fillRect(sx, sy, cw - 2, rh - 2.5);
      }
    }
  } else if (kind === 'wood') {
    ctx.fillStyle = '#524034';
    ctx.fillRect(0, 0, size, size);
    const planks = 8;
    const ph = size / planks;
    for (let p = 0; p < planks; p++) {
      const base = Math.floor(172 + rand() * 38);
      ctx.fillStyle = `rgb(${base + 10},${base - 6},${base - 20})`;
      ctx.fillRect(0, p * ph + 1.5, size, ph - 3);
      for (let g = 0; g < 18; g++) {
        const gs = Math.floor(base + (rand() - 0.5) * 34);
        ctx.fillStyle = `rgba(${gs + 8},${gs - 6},${gs - 18},0.36)`;
        ctx.fillRect(0, p * ph + 2 + rand() * (ph - 4), size, 1.4);
      }
      ctx.fillStyle = 'rgba(255, 232, 204, 0.08)';
      ctx.fillRect(0, p * ph + 1.5, size, 1.5);
    }
  } else if (kind === 'marble') {
    const bg = ctx.createLinearGradient(0, 0, size, size);
    bg.addColorStop(0, '#cfc8d6');
    bg.addColorStop(0.5, '#b8b0c2');
    bg.addColorStop(1, '#c8c0d0');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Subtle mineral veins
    for (let v = 0; v < 18; v++) {
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(248, 240, 255, 0.34)' : 'rgba(68, 60, 82, 0.28)';
      ctx.lineWidth = 1 + rand() * 2.2;
      ctx.beginPath();
      ctx.moveTo(rand() * size, 0);
      ctx.bezierCurveTo(rand() * size, size * 0.35, rand() * size, size * 0.65, rand() * size, size);
      ctx.stroke();
    }
    // Ornamental gothic border frame
    ctx.strokeStyle = 'rgba(54, 46, 66, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, size - 8, size - 8);
    ctx.strokeStyle = 'rgba(230, 206, 152, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, size - 28, size - 28);
  } else if (kind === 'metal') {
    ctx.fillStyle = '#c4bab0';
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 64) {
      ctx.fillStyle = '#dfd6ca';
      ctx.fillRect(x, 0, 4, size);
      ctx.fillStyle = '#746c64';
      ctx.fillRect(x + 4, 0, 2, size);
      // Subtle verdigris patina near seam
      ctx.fillStyle = 'rgba(84, 142, 122, 0.22)';
      ctx.fillRect(x + 6, 0, 8, size);
    }
  } else if (kind === 'brick') {
    ctx.fillStyle = '#564c50';
    ctx.fillRect(0, 0, size, size);
    const rows = 12;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const clinker = rand() > 0.84;
        const v = Math.floor(172 + rand() * 44);
        const bx = c * cw + off + 1.5;
        const by = r * rh + 1.5;
        ctx.fillStyle = clinker ? `rgb(${v - 46},${v - 54},${v - 50})` : `rgb(${Math.min(235, v + 14)},${v - 16},${v - 14})`;
        ctx.fillRect(bx, by, cw - 3, rh - 3);
        ctx.fillStyle = 'rgba(255, 228, 215, 0.1)';
        ctx.fillRect(bx, by, cw - 3, 1.5);
      }
    }
  } else {
    // Ashlar stone blocks
    ctx.fillStyle = '#504e5a';
    ctx.fillRect(0, 0, size, size);
    const rows = 8;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.45);
      for (let c = -1; c <= cols; c++) {
        const v = Math.floor(168 + rand() * 46);
        const bx = c * cw + off + 1.5;
        const by = r * rh + 1.5;
        ctx.fillStyle = `rgb(${v},${v - 2},${v + 6})`;
        ctx.fillRect(bx, by, cw - 3, rh - 3);
        ctx.fillStyle = 'rgba(235, 240, 255, 0.12)';
        ctx.fillRect(bx, by, cw - 3, 1.8);
        ctx.fillStyle = 'rgba(20, 18, 28, 0.25)';
        ctx.fillRect(bx, by + rh - 5, cw - 3, 2);
      }
    }
  }
}

function paintWetSheenRoughness(
  ctx: CanvasRenderingContext2D,
  size: number,
  seed: number,
  kind: ReliefKind
): void {
  const rand = seededRand(seed ^ 0x91e10d);

  if (kind === 'cobble') {
    // Mortar/lichen joints stay matte (236), wet cobblestone crowns & damp puddles catch streetlamp glints (95-150)
    ctx.fillStyle = '#ececec';
    ctx.fillRect(0, 0, size, size);
    const rows = 8;
    const cols = 8;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const cx = c * cw + off + cw * 0.5;
        const cy = r * rh + rh * 0.5;
        const isWetPuddle = rand() > 0.72;
        const crown = isWetPuddle ? 82 : Math.floor(118 + rand() * 38);
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, cw * 0.44);
        g.addColorStop(0, `rgb(${crown},${crown},${crown})`);
        g.addColorStop(0.85, `rgb(${crown + 46},${crown + 46},${crown + 46})`);
        g.addColorStop(1, '#e6e6e6');
        ctx.fillStyle = g;
        ctx.beginPath();
        safeEllipse(ctx, cx, cy, cw * 0.42, rh * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kind === 'marble') {
    ctx.fillStyle = '#626262';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = '#d4d4d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, size - 8, size - 8);
    ctx.strokeRect(14, 14, size - 28, size - 28);
  } else if (kind === 'metal') {
    ctx.fillStyle = '#787878';
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 64) {
      ctx.fillStyle = '#5c5c5c';
      ctx.fillRect(x, 0, 5, size);
      ctx.fillStyle = '#b8b8b8';
      ctx.fillRect(x + 6, 0, 9, size);
    }
  } else if (kind === 'slate') {
    ctx.fillStyle = '#dfdfdf';
    ctx.fillRect(0, 0, size, size);
    const rows = 10;
    const cols = 8;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const v = Math.floor(130 + rand() * 40);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(c * cw + off + 1, r * rh + 1, cw - 2, rh - 3);
      }
    }
  } else if (kind === 'wood') {
    ctx.fillStyle = '#dedede';
    ctx.fillRect(0, 0, size, size);
    const planks = 8;
    const ph = size / planks;
    for (let p = 0; p < planks; p++) {
      const v = Math.floor(148 + rand() * 34);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, p * ph + 2, size, ph - 4);
    }
  } else {
    // Brick & stone: mortar stays matte (238), damp masonry & vertical rain streaks catch soft lamp glints (135-185)
    ctx.fillStyle = '#eeeeee';
    ctx.fillRect(0, 0, size, size);
    const rows = kind === 'brick' ? 12 : 8;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const v = Math.floor(156 + rand() * 38);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
    for (let s = 0; s < 10; s++) {
      const sx = Math.floor(rand() * size);
      ctx.fillStyle = 'rgba(110, 110, 110, 0.35)';
      ctx.fillRect(sx, 0, 3 + rand() * 4, size);
    }
  }
}

/**
 * Generates a true Sobel-filtered RGB tangent-space Normal Map (`NormalGL` convention,
 * flat surface = [128, 128, 255]) with smooth, grain-free relief for crisp directional
 * light-catching edges under nocturnal streetlamps and moonlight without Firefox shimmer.
 */
export function createProceduralNormalMap(
  seed: number,
  kind: ReliefKind,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const canvasKey = `norm:${kind}_${seed}`;
  const texKey = `${canvasKey}@${repeatX}x${repeatY}`;
  const existingTex = proceduralCache.get(texKey);
  if (existingTex) return existingTex;

  let canvas = normalCanvasCache.get(canvasKey);
  if (!canvas) {
    const size = 128;
    const mask = size - 1;
    canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (ctx && typeof ctx.getImageData === 'function' && typeof ctx.putImageData === 'function') {
      paintHeightfield(ctx, size, seed, kind);

      const img = ctx.getImageData(0, 0, size, size);
      const pixels = img.data;
      const count = size * size;
      const rawHeights = new Float32Array(count);

      // Precompute 1D trig tables for tileable multi-frequency undulation (eliminates O(N^2) trig!)
      const phase = ((seed >>> 0) % 1000) * 0.01;
      const undAmp = kind === 'marble' || kind === 'metal' ? 0.008 : 0.022;
      const twoPi = Math.PI * 2;
      const invSize = 1 / size;
      const sin4x = new Float32Array(size);
      const cos4y = new Float32Array(size);
      const sin9x = new Float32Array(size);
      const cos9x = new Float32Array(size);
      const sin7y = new Float32Array(size);
      const cos7y = new Float32Array(size);
      for (let k = 0; k < size; k++) {
        const u = k * invSize * twoPi;
        sin4x[k] = Math.sin(u * 4 + phase) * 0.6;
        cos4y[k] = Math.cos(u * 4 - phase);
        const a9 = u * 9 + phase;
        sin9x[k] = Math.sin(a9) * 0.4;
        cos9x[k] = Math.cos(a9) * 0.4;
        const a7 = u * 7;
        sin7y[k] = Math.sin(a7);
        cos7y[k] = Math.cos(a7);
      }

      const inv255 = 1 / 255;
      for (let y = 0; y < size; y++) {
        const rowOff = y * size;
        const c4y = cos4y[y];
        const s7y = sin7y[y];
        const c7y = cos7y[y];
        for (let x = 0; x < size; x++) {
          const i = rowOff + x;
          // sin(9x + phase - 7y) = sin(9x + phase)*cos(7y) - cos(9x + phase)*sin(7y)
          const wave = sin4x[x] * c4y + (sin9x[x] * c7y - cos9x[x] * s7y);
          const v = pixels[i * 4] * inv255 + wave * undAmp;
          rawHeights[i] = v < 0 ? 0 : v > 1 ? 1 : v;
        }
      }

      // Gentle 3x3 box-gaussian smoothing keeps masonry bevels crisp without pixel sparkle
      const heights = new Float32Array(count);
      const inv16 = 1 / 16;
      for (let y = 0; y < size; y++) {
        const ymOff = ((y - 1) & mask) * size;
        const yOff = y * size;
        const ypOff = ((y + 1) & mask) * size;
        for (let x = 0; x < size; x++) {
          const xm = (x - 1) & mask;
          const xp = (x + 1) & mask;
          heights[yOff + x] =
            (rawHeights[ymOff + xm] +
              rawHeights[ymOff + x] * 2 +
              rawHeights[ymOff + xp] +
              rawHeights[yOff + xm] * 2 +
              rawHeights[yOff + x] * 4 +
              rawHeights[yOff + xp] * 2 +
              rawHeights[ypOff + xm] +
              rawHeights[ypOff + x] * 2 +
              rawHeights[ypOff + xp]) *
            inv16;
        }
      }

      const strength = kind === 'marble' || kind === 'metal' ? 1.85 : kind === 'cobble' ? 3.4 : 3.0;
      for (let y = 0; y < size; y++) {
        const ymOff = ((y - 1) & mask) * size;
        const yOff = y * size;
        const ypOff = ((y + 1) & mask) * size;
        for (let x = 0; x < size; x++) {
          const xm = (x - 1) & mask;
          const xp = (x + 1) & mask;

          const tl = heights[ymOff + xm];
          const tc = heights[ymOff + x];
          const tr = heights[ymOff + xp];
          const ml = heights[yOff + xm];
          const mr = heights[yOff + xp];
          const bl = heights[ypOff + xm];
          const bc = heights[ypOff + x];
          const br = heights[ypOff + xp];

          const dX = tr + 2 * mr + br - (tl + 2 * ml + bl);
          const dY = bl + 2 * bc + br - (tl + 2 * tc + tr);

          const nx = -dX * strength;
          const ny = dY * strength;
          const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + 1.0);

          const idx = (yOff + x) * 4;
          pixels[idx] = (nx * invLen * 127.5 + 127.5 + 0.5) | 0;
          pixels[idx + 1] = (ny * invLen * 127.5 + 127.5 + 0.5) | 0;
          pixels[idx + 2] = (invLen * 127.5 + 127.5 + 0.5) | 0;
          pixels[idx + 3] = 255;
        }
      }

      ctx.putImageData(img, 0, 0);
    }

    normalCanvasCache.set(canvasKey, canvas);
  }

  const tex = configurePbrTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, false);
  proceduralCache.set(texKey, tex);
  tex.addEventListener('dispose', () => {
    if (proceduralCache.get(texKey) === tex) proceduralCache.delete(texKey);
  });
  return tex;
}

function createProceduralAlbedoMap(
  seed: number,
  kind: ReliefKind,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const canvasKey = `albedo:${kind}_${seed}`;
  const texKey = `${canvasKey}@${repeatX}x${repeatY}`;
  const existingTex = proceduralCache.get(texKey);
  if (existingTex) return existingTex;

  let canvas = albedoCanvasCache.get(canvasKey);
  if (!canvas) {
    const size = 128;
    canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      paintNocturnalAlbedo(ctx, size, seed, kind);
    }
    albedoCanvasCache.set(canvasKey, canvas);
  }

  const tex = configurePbrTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true);
  proceduralCache.set(texKey, tex);
  tex.addEventListener('dispose', () => {
    if (proceduralCache.get(texKey) === tex) proceduralCache.delete(texKey);
  });
  return tex;
}

function createProceduralRoughnessMap(
  seed: number,
  kind: ReliefKind,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const canvasKey = `rough:${kind}_${seed}`;
  const texKey = `${canvasKey}@${repeatX}x${repeatY}`;
  const existingTex = proceduralCache.get(texKey);
  if (existingTex) return existingTex;

  let canvas = roughnessCanvasCache.get(canvasKey);
  if (!canvas) {
    const size = 128;
    canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      paintWetSheenRoughness(ctx, size, seed, kind);
    }
    roughnessCanvasCache.set(canvasKey, canvas);
  }

  const tex = configurePbrTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, false);
  proceduralCache.set(texKey, tex);
  tex.addEventListener('dispose', () => {
    if (proceduralCache.get(texKey) === tex) proceduralCache.delete(texKey);
  });
  return tex;
}

function loadCachedTexture(
  url: string,
  repeatX: number,
  repeatY: number,
  isColor: boolean,
  onReady: (tex: THREE.Texture) => void
): void {
  const key = `${url}@${repeatX}x${repeatY}:${isColor ? 'c' : 'd'}`;
  const cached = textureCache.get(key);
  if (cached) {
    onReady(cached);
    return;
  }

  const finalizeVariant = (baseTex: THREE.Texture): void => {
    const existingVariant = textureCache.get(key);
    if (existingVariant) {
      onReady(existingVariant);
      return;
    }
    // Share the decoded GPU image source across all repeat variants (1 fetch + 1 image decode per URL!)
    const variant = baseTex.clone();
    variant.source = baseTex.source;
    configurePbrTexture(variant, repeatX, repeatY, isColor);
    variant.needsUpdate = true;
    textureCache.set(key, variant);
    onReady(variant);
  };

  const resolvedUrl = resolveAssetUrl(url);
  const existingBase = baseTextureByUrl.get(resolvedUrl);
  if (existingBase) {
    finalizeVariant(existingBase);
    return;
  }

  const waiting = pendingUrlCallbacks.get(resolvedUrl);
  if (waiting) {
    waiting.push(finalizeVariant);
    return;
  }

  const callbacks: Array<(baseTex: THREE.Texture) => void> = [finalizeVariant];
  pendingUrlCallbacks.set(resolvedUrl, callbacks);

  sharedLoader.load(
    resolvedUrl,
    (tex) => {
      configurePbrTexture(tex, 1, 1, isColor);
      baseTextureByUrl.set(resolvedUrl, tex);
      pendingUrlCallbacks.delete(resolvedUrl);
      for (let i = 0; i < callbacks.length; i++) {
        callbacks[i](tex);
      }
    },
    undefined,
    () => {
      pendingUrlCallbacks.delete(resolvedUrl);
    }
  );
}

function inferReliefKind(assetId: AmbientCGAssetId): ReliefKind {
  if (assetId.startsWith('Bricks')) return 'brick';
  if (assetId.startsWith('PavingStones')) return 'cobble';
  if (assetId.startsWith('RoofingTiles')) return 'slate';
  if (assetId.startsWith('Wood') || assetId.startsWith('Planks')) return 'wood';
  if (assetId.startsWith('Marble')) return 'marble';
  if (assetId.startsWith('Copper')) return 'metal';
  return 'stone';
}

function getEnvMapIntensity(kind: ReliefKind): number {
  if (kind === 'metal') return 0.92;
  if (kind === 'marble') return 0.72;
  if (kind === 'cobble' || kind === 'slate') return 0.62;
  return 0.46;
}

function resolveColorTextureUrl(assetId: AmbientCGAssetId): string {
  const localPack = LOCAL_PBR_PACKS[assetId];
  if (localPack) {
    return localPack.color;
  }
  return ARCHIVETEXTURES_COLOR_MAP[assetId] ?? `${ACG_BASE}/${assetId}/${assetId}_1K-JPG_Color.jpg`;
}

/**
 * Creates a cached, performant MeshStandardMaterial backed immediately on frame 0 by
 * nocturnal procedural albedo, grain-free Sobel tangent-space normal relief, and
 * wet-sheen roughness maps, and asynchronously upgraded with local 512px web-optimized
 * ArchiveTextures.net / user PBR maps (or ambientCG fallback).
 */
export function createAmbientCGMaterial(opts: PbrMaterialOptions): THREE.MeshStandardMaterial {
  const kind = inferReliefKind(opts.assetId);
  const resolvedTint = opts.preserveExistingMap ? opts.tintHex : toNocturnalTint(opts.tintHex);
  const scale = opts.normalScale ?? 0.85;

  const matKey = [
    opts.assetId,
    resolvedTint,
    opts.roughness,
    opts.metalness,
    opts.repeatX,
    opts.repeatY,
    scale,
    opts.preserveExistingMap ? 1 : 0,
    opts.existingMap?.uuid ?? '',
    opts.emissiveMap?.uuid ?? '',
    opts.emissiveHex ?? '',
    opts.emissiveIntensity ?? '', opts.vertexColors ?? false
  ].join('|');

  const cachedMat = opts.localLightMap ? undefined : materialCache.get(matKey);
  if (cachedMat) return cachedMat;

  const seed = getAssetSeed(opts.assetId);
  const existingCanvas =
    opts.preserveExistingMap &&
    opts.existingMap?.image &&
    typeof HTMLCanvasElement !== 'undefined' &&
    opts.existingMap.image instanceof HTMLCanvasElement
      ? opts.existingMap.image
      : null;

  const fallbackNormal = existingCanvas
    ? buildNormalMapFromCanvas(existingCanvas, 2.4, true)
    : createProceduralNormalMap(seed, kind, opts.repeatX, opts.repeatY);

  const fallbackRoughness = existingCanvas
    ? buildRoughnessMapFromCanvas(existingCanvas, true)
    : createProceduralRoughnessMap(seed, kind, opts.repeatX, opts.repeatY);

  const initialMap = opts.existingMap
    ? opts.existingMap
    : !opts.preserveExistingMap
      ? createProceduralAlbedoMap(seed, kind, opts.repeatX, opts.repeatY)
      : undefined;

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: opts.vertexColors ?? false,
    color: resolvedTint,
    roughness: opts.roughness,
    metalness: opts.metalness,
    envMapIntensity: getEnvMapIntensity(kind),
    normalMap: fallbackNormal,
    normalScale: new THREE.Vector2(scale, scale).multiplyScalar(reliefFactor),
    roughnessMap: fallbackRoughness,
    ...(initialMap ? { map: initialMap } : {}),
    ...(opts.emissiveMap ? { emissiveMap: opts.emissiveMap } : {}),
    ...(opts.emissiveHex !== undefined ? { emissive: new THREE.Color(opts.emissiveHex) } : {}),
    ...(opts.emissiveIntensity !== undefined ? { emissiveIntensity: opts.emissiveIntensity } : {})
  });

  reliefMaterials.set(mat,scale);
  if (!opts.localLightMap) materialCache.set(matKey, mat);
  mat.addEventListener('dispose', () => {
    reliefMaterials.delete(mat);
    if (materialCache.get(matKey) === mat) materialCache.delete(matKey);
  });

  if (typeof window !== 'undefined' && typeof Image !== 'undefined' && !navigator.userAgent.includes('jsdom')) {
    if (!opts.preserveExistingMap) {
      const localPbrPack = LOCAL_PBR_PACKS[opts.assetId];
      if (localPbrPack) {
        // Full 3-map local 512px CC0 PBR pack (albedo + NormalGL + roughness)
        loadCachedTexture(localPbrPack.color, opts.repeatX, opts.repeatY, true, (tex) => {
          const hadMap = mat.map !== null;
          mat.map = tex;
          if (!hadMap) mat.needsUpdate = true;
        });
        loadCachedTexture(localPbrPack.normal, opts.repeatX, opts.repeatY, false, (tex) => {
          const hadNormal = mat.normalMap !== null;
          mat.normalMap = tex;
          mat.normalScale.setScalar(scale * reliefFactor);
          if (!hadNormal) mat.needsUpdate = true;
        });
        loadCachedTexture(localPbrPack.roughness, opts.repeatX, opts.repeatY, false, (tex) => {
          const hadRough = mat.roughnessMap !== null;
          mat.roughnessMap = tex;
          if (!hadRough) mat.needsUpdate = true;
        });
      } else {
        const localColorUrl = ARCHIVETEXTURES_COLOR_MAP[opts.assetId];
        if (localColorUrl) {
          // Local 512px web-optimized ArchiveTextures.net albedo paired with frame-0 Sobel normal & roughness relief
          loadCachedTexture(localColorUrl, opts.repeatX, opts.repeatY, true, (tex) => {
            const hadMap = mat.map !== null;
            mat.map = tex;
            if (!hadMap) mat.needsUpdate = true;
          });
        } else {
          const base = `${ACG_BASE}/${opts.assetId}/${opts.assetId}_1K-JPG`;
          loadCachedTexture(`${base}_Color.jpg`, opts.repeatX, opts.repeatY, true, (tex) => {
            const hadMap = mat.map !== null;
            mat.map = tex;
            if (!hadMap) mat.needsUpdate = true;
          });

          loadCachedTexture(`${base}_NormalGL.jpg`, opts.repeatX, opts.repeatY, false, (tex) => {
            const hadNormal = mat.normalMap !== null;
            mat.normalMap = tex;
            mat.normalScale.setScalar(scale * reliefFactor);
            if (!hadNormal) mat.needsUpdate = true;
          });
        }
      }
    }
  }

  return mat;
}

/**
 * Ultra-fast cached Lambert material backed by nocturnal procedural stone/wood albedo
 * and upgraded asynchronously with local 512px ArchiveTextures / user Color JPG maps —
 * ideal for distant cliffs, viaduct piers, and interior architectural props on Firefox!
 */
export function createFastAmbientCGLambert(
  assetId: AmbientCGAssetId,
  tintHex: number,
  repeatX = 2,
  repeatY = 2
): THREE.MeshLambertMaterial {
  const resolvedTint = toNocturnalTint(tintHex);
  const key = `${assetId}|${resolvedTint}|${repeatX}x${repeatY}`;
  const cached = lambertCache.get(key);
  if (cached) return cached;

  const kind = inferReliefKind(assetId);
  const seed = getAssetSeed(assetId);
  const fallbackMap = createProceduralAlbedoMap(seed, kind, repeatX, repeatY);

  const mat = new THREE.MeshLambertMaterial({ color: resolvedTint, map: fallbackMap });
  lambertCache.set(key, mat);
  mat.addEventListener('dispose', () => {
    if (lambertCache.get(key) === mat) lambertCache.delete(key);
  });

  if (typeof window !== 'undefined' && typeof Image !== 'undefined' && !navigator.userAgent.includes('jsdom')) {
    const url = resolveColorTextureUrl(assetId);
    loadCachedTexture(url, repeatX, repeatY, true, (tex) => {
      const hadMap = mat.map !== null;
      mat.map = tex;
      if (!hadMap) mat.needsUpdate = true;
    });
  }
  return mat;
}

export const AMBIENTCG_PBR_CREDITS: { assetId: AmbientCGAssetId; role: string; license: string }[] = [
  { assetId: 'Bricks059', role: 'Gothic masonry & Victorian brickwork', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Bricks075A', role: 'Dark red warehouse & sweatshop brickwork', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Rock030', role: 'Obsidian spires, The Citadel & Davenport cliffs', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Rock035', role: 'Carved ravine stone & Don Valley viaduct piers', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'StoneWall016', role: 'Chiseled cathedral & heritage stone walls', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Facade001', role: 'Classical civic facades & Bay Street monolith trim', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'PavingStones138', role: 'Dark slate flagstone sidewalks, curbs, plazas & sanctuary plinths', license: 'CC0 1.0 (PolyHaven.com)' },
  { assetId: 'PavingStones070', role: 'European granite cobblestone roadways, courtyards & lantern borders', license: 'CC0 1.0 (PolyHaven.com)' },
  { assetId: 'RoofingTiles010', role: 'Medieval gothic slate shingles & pitched roofs', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'RoofingTiles003', role: 'Steep dormer gables & bell-tower roofs', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'WoodFloor040', role: 'Candlelit gothic interiors & mystic bookstore floors', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Planks021', role: 'Harbourfront wooden piers & floating candle barges', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Marble012', role: 'Sanctuary altars, Osgoode Hall & cathedral steps', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Copper003', role: 'Patina copper turrets, domes & wrought iron trims', license: 'CC0 1.0 (ambientCG.com)' },
  { assetId: 'Velvet001', role: 'Deep nocturnal velvet banners, altar cloths & drapes', license: 'CC0 1.0 (PolyHaven.com)' },
  { assetId: 'Jacquard001', role: 'Gothic quatrefoil jacquard tapestry & heraldic banners', license: 'CC0 1.0 (PolyHaven.com)' }
];

export const ARCHIVETEXTURES_CREDITS: {
  file: string;
  sourceId: string;
  assetIds: AmbientCGAssetId[];
  role: string;
  source: string;
}[] = [
  {
    file: '/textures/archivetextures/cathedral_stone.jpg',
    sourceId: '#111219',
    assetIds: ['StoneWall016', 'Rock035'],
    role: 'Chiseled gothic cathedral ashlar, heritage stone walls & Don Valley viaduct piers',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/gothic_brick.jpg',
    sourceId: '#111639',
    assetIds: ['Bricks059', 'Bricks075A'],
    role: 'Dark nocturnal Victorian masonry & warehouse brickwork',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/obsidian_rock.jpg',
    sourceId: '#111957',
    assetIds: ['Rock030'],
    role: 'Obsidian spires, The Citadel & Davenport cliff stone',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/dark_slate_roof.jpg',
    sourceId: '#111531',
    assetIds: ['RoofingTiles010', 'RoofingTiles003'],
    role: 'Gothic slate roof shingles, dormer gables & bell-tower roofs',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/church_wood.jpg',
    sourceId: '#111929',
    assetIds: ['WoodFloor040', 'Planks021'],
    role: 'Dark antique church oak floors, beams & harbourfront piers',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/wet_cobblestone.jpg',
    sourceId: '#111591',
    assetIds: ['PavingStones138', 'PavingStones070'],
    role: 'Nocturnal cobblestone sidewalks, plazas & sanctuary flagstones',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/antique_gold_silver.jpg',
    sourceId: '#110930',
    assetIds: ['Copper003'],
    role: 'Tarnished antique gilded bronze/gold cathedral trim & metalwork',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/gothic_facade_trim.jpg',
    sourceId: '#111626',
    assetIds: ['Facade001'],
    role: 'Weathered civic gothic stone & Bay Street monolith trim',
    source: 'ArchiveTextures.net'
  },
  {
    file: '/textures/archivetextures/dark_marble_gold.jpg',
    sourceId: '#111487',
    assetIds: [],
    role: 'Midnight black marble with antique gold & silver veining (bonus nocturnal asset)',
    source: 'ArchiveTextures.net'
  }
];
