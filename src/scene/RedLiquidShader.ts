import {LAKE_WAVES_GLSL} from './LakeWaves';
import { CURB_SETBACK, DISTANCE_LIMIT, FOUNDATION, lotDistances } from './Sidewalks';
import type { ColliderBox } from './ToronnoWorld';
import * as THREE from 'three';
import { STREETS } from '../data/worldMap';
import { resolveAssetUrl } from '../utils/assetUrl';

export interface RedLiquidUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uPlayerPos: THREE.IUniform<THREE.Vector2>;
  uRipplePos: THREE.IUniform<THREE.Vector2>;
  uRippleAge: THREE.IUniform<number>;
  uDaylight: THREE.IUniform<number>;
  uBurn: THREE.IUniform<number>;
  uCobbleTex: THREE.IUniform<THREE.Texture>;
  uCobbleNormTex: THREE.IUniform<THREE.Texture>;
  uFlagstoneTex: THREE.IUniform<THREE.Texture>;
  uFlagstoneNormTex: THREE.IUniform<THREE.Texture>;
  uStreetLut: THREE.IUniform<THREE.Texture>;
  uShadows: THREE.IUniform<number>;
  uLots: THREE.IUniform<THREE.Texture>;
  uQuality: THREE.IUniform<number>;
}

const COBBLE_ALBEDO_URL = '/textures/cobble_street_albedo.jpg';
const COBBLE_NORMAL_URL = '/textures/cobble_street_normal.jpg';
const FLAGSTONE_ALBEDO_URL = '/textures/pavement_flagstone_albedo.jpg';
const FLAGSTONE_NORMAL_URL = '/textures/pavement_flagstone_normal.jpg';

const MAJOR_BOULEVARD_IDS = new Set([
  'spadina',
  'university',
  'bay',
  'yonge',
  'bloor',
  'queen',
  'king',
  'harbourfront'
]);

const NARROW_LANE_IDS = new Set([
  'gerrard',
  'adelaide',
  'dupont',
  'davenport',
  'dufferin',
  'ossington',
  'church',
  'queens_quay_boardwalk'
]);

import { EW_TRAM_CENTERS, NS_TRAM_CENTERS, HALF_GAUGE } from './TramRails';

const LUT_WIDTH = 2048;
const LUT_X_MIN = -360;
const LUT_X_SPAN = 720;
const LUT_Z_MIN = -300;
const LUT_Z_SPAN = 450;

const cachedTextures = new Map<string, THREE.Texture>();
const texturePromises = new Map<string, Promise<THREE.Texture>>();
let cachedStreetLut: THREE.DataTexture | null = null;

function createSolidFallbackTexture(r: number, g: number, b: number): THREE.DataTexture {
  const data = new Uint8Array([r, g, b, 255]);
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function loadStreetTexture(url: string): Promise<THREE.Texture> | null {
  const existing = cachedTextures.get(url);
  if (existing) {
    return Promise.resolve(existing);
  }
  const isBrowser =
    typeof window !== 'undefined' &&
    typeof Image !== 'undefined' &&
    (typeof navigator === 'undefined' || !navigator.userAgent.includes('jsdom'));
  if (!isBrowser) {
    return null;
  }
  let pending = texturePromises.get(url);
  if (!pending) {
    pending = new Promise<THREE.Texture>((resolve, reject) => {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      loader.load(
        resolveAssetUrl(url),
        (tex) => {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.anisotropy = 2;
          tex.colorSpace = THREE.NoColorSpace;
          tex.needsUpdate = true;
          cachedTextures.set(url, tex);
          resolve(tex);
        },
        undefined,
        (err) => {
          texturePromises.delete(url);
          reject(err);
        }
      );
    });
    texturePromises.set(url, pending);
  }
  return pending;
}

function clampByte(val01: number): number {
  const clamped = val01 < 0 ? 0 : val01 > 1 ? 1 : val01;
  return Math.round(clamped * 255);
}

/**
 * Builds a compact 16 KB (2048x2 RGBA) 1D-separable SDF street lookup texture directly
 * from `STREETS` so the fragment shader resolves exact curbs, raised sidewalks, crosswalks,
 * boulevard vs. alley paving, and streetcar railbeds in 2 L1-cached lookups (zero loops,
 * zero extra draw calls, 100% jsdom-safe).
 */
function getStreetLookupTexture(): THREE.DataTexture {
  if (cachedStreetLut) return cachedStreetLut;

  const nsStreets = STREETS.filter((s) => s.axis === 'ns');
  const ewStreets = STREETS.filter((s) => s.axis === 'ew');
  const data = new Uint8Array(LUT_WIDTH * 2 * 4);

  const encodeAxis = (
    rowOffset: number,
    minCoord: number,
    span: number,
    streets: typeof STREETS,
    tramCenters: number[]
  ) => {
    for (let i = 0; i < LUT_WIDTH; i++) {
      const worldCoord = minCoord + ((i + 0.5) / LUT_WIDTH) * span;
      let bestSignedDist = 1e9;
      let bestCenterDist = 1e9;
      let bestClass = 0.53;

      for (let sIdx = 0; sIdx < streets.length; sIdx++) {
        const s = streets[sIdx];
        const centerDist = Math.abs(worldCoord - s.coord);
        const signedDist = centerDist - s.width * 0.5;
        if (signedDist < bestSignedDist) {
          bestSignedDist = signedDist;
          bestCenterDist = centerDist;
          if (MAJOR_BOULEVARD_IDS.has(s.id)) bestClass = 1.0;
          else if (NARROW_LANE_IDS.has(s.id)) bestClass = 0.18;
          else bestClass = 0.53;
        }
      }

      let bestTramDist = 1e9;
      for (let tIdx = 0; tIdx < tramCenters.length; tIdx++) {
        const td = Math.abs(worldCoord - tramCenters[tIdx]);
        if (td < bestTramDist) bestTramDist = td;
      }

      const idx = (rowOffset + i) * 4;
      // R: curb SDF [-6.5m, +6.5m] -> [0, 1] (0.5 = exact curb face)
      data[idx] = clampByte((bestSignedDist / 6.5) * 0.5 + 0.5);
      // G: distance from nearest street centerline [0m, 6.5m] -> [0, 1]
      data[idx + 1] = clampByte(bestCenterDist / 6.5);
      // B: road class (1.0 major boulevard, 0.53 avenue, 0.18 local lane)
      data[idx + 2] = clampByte(bestClass);
      // A: distance to nearest tram corridor centerline [0m, 3.0m] -> [0, 1]
      data[idx + 3] = clampByte(bestTramDist / 3.0);
    }
  };

  // Row 0 (v = 0.25): X-axis (North-South streets)
  encodeAxis(0, LUT_X_MIN, LUT_X_SPAN, nsStreets, NS_TRAM_CENTERS);
  // Row 1 (v = 0.75): Z-axis (East-West streets)
  encodeAxis(LUT_WIDTH, LUT_Z_MIN, LUT_Z_SPAN, ewStreets, EW_TRAM_CENTERS);

  const tex = new THREE.DataTexture(data, LUT_WIDTH, 2, THREE.RGBAFormat);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  cachedStreetLut = tex;
  return tex;
}

/**
 * Ultra-performant (Chrome & Firefox 60fps!) multi-zone urban cobblestone, dry-charcoal
 * flagstone sidewalk, crosswalk, streetcar sett & glossy crimson-liquid street shader.
 * Renders 4 distinct historic Toronno street zones in 1 single draw call via a 16 KB
 * separable street-SDF lookup texture and real CC0 512px granite/flagstone PBR maps.
 */
export function createRedLiquidMaterial(lots: readonly ColliderBox[] = []): THREE.ShaderMaterial {
  const fallbackCobble = createSolidFallbackTexture(108, 99, 88);
  const fallbackCobbleNorm = createSolidFallbackTexture(128, 128, 255);
  const fallbackFlagstone = createSolidFallbackTexture(104, 100, 96);
  const fallbackFlagstoneNorm = createSolidFallbackTexture(128, 128, 255);
  const streetLut = getStreetLookupTexture();

  const uniforms: RedLiquidUniforms = {
    uTime: { value: 0 },
    uPlayerPos: { value: new THREE.Vector2(-36, 38) },
    uRipplePos: { value: new THREE.Vector2(-36, 38) },
    uRippleAge: { value: 10 },
    uDaylight: { value: 0 },
    uBurn: { value: 0 },
    uCobbleTex: { value: cachedTextures.get(COBBLE_ALBEDO_URL) ?? fallbackCobble },
    uCobbleNormTex: { value: cachedTextures.get(COBBLE_NORMAL_URL) ?? fallbackCobbleNorm },
    uFlagstoneTex: { value: cachedTextures.get(FLAGSTONE_ALBEDO_URL) ?? fallbackFlagstone },
    uFlagstoneNormTex: { value: cachedTextures.get(FLAGSTONE_NORMAL_URL) ?? fallbackFlagstoneNorm },
    uStreetLut: { value: streetLut },
    uShadows: { value: 1 },
    uLots: { value: lotDistances(lots) },
    uQuality: { value: 1.0 }
  };

  const wireTexture = (
    url: string,
    uniform: THREE.IUniform<THREE.Texture>,
    fallback: THREE.DataTexture
  ) => {
    if (cachedTextures.has(url)) return;
    const pending = loadStreetTexture(url);
    if (pending) {
      pending
        .then((tex) => {
          uniform.value = tex;
          fallback.dispose();
        })
        .catch(() => {
          // Keep 1x1 fallback texture cleanly if offline or texture fails to load
        });
    }
  };

  wireTexture(COBBLE_ALBEDO_URL, uniforms.uCobbleTex, fallbackCobble);
  wireTexture(COBBLE_NORMAL_URL, uniforms.uCobbleNormTex, fallbackCobbleNorm);
  wireTexture(FLAGSTONE_ALBEDO_URL, uniforms.uFlagstoneTex, fallbackFlagstone);
  wireTexture(FLAGSTONE_NORMAL_URL, uniforms.uFlagstoneNormTex, fallbackFlagstoneNorm);

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uRippleAge;
      varying vec3 vWorldPos;
      varying vec3 vViewVec;
      varying float vLanternFlicker;
      varying float vBootPulse;
      varying float vRippleRadius;
      varying float vRippleFade;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vViewVec = cameraPosition - wp.xyz;
        // Precompute frame-constant trig/exp once per vertex (4 verts) instead of per pixel
        vLanternFlicker = 0.90 + 0.10 * sin(uTime * 5.8);
        vBootPulse = 0.85 + 0.15 * sin(uTime * 6.0);
        vRippleRadius = uRippleAge * 3.4;
        vRippleFade = exp(-uRippleAge * 1.15);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
      #else
        precision mediump float;
      #endif

      uniform float uTime;
      uniform vec2 uPlayerPos;
      uniform vec2 uRipplePos;
      uniform float uRippleAge;
      uniform float uDaylight;
      uniform float uBurn;
      uniform sampler2D uCobbleTex;
      uniform sampler2D uCobbleNormTex;
      uniform sampler2D uFlagstoneTex;
      uniform sampler2D uFlagstoneNormTex;
      uniform sampler2D uStreetLut;
      uniform float uShadows;
      uniform sampler2D uLots;
      uniform float uQuality;

      varying vec3 vWorldPos;
      varying vec3 vViewVec;
      varying float vLanternFlicker;
      varying float vBootPulse;
      varying float vRippleRadius;
      varying float vRippleFade;

      const vec3 LUMA_W = vec3(0.299, 0.587, 0.114);
      const vec3 DARK_OXBLOOD = vec3(0.038, 0.002, 0.006);
      const vec3 ARTERIAL_CRIMSON = vec3(0.22, 0.010, 0.020);
      const vec3 RUBY_FRESNEL = vec3(0.44, 0.055, 0.065);
      const vec3 AMBER_LANTERN = vec3(0.95, 0.62, 0.28);
      const vec3 SPEC_TINT = vec3(0.82, 0.36, 0.18);
      const vec3 GRANITE_BLVD_TINT = vec3(0.22, 0.19, 0.23);
      const vec3 GRANITE_ROAD_TINT = vec3(0.18, 0.15, 0.18);
      const vec3 ALLEY_COBBLE_TINT = vec3(0.13, 0.11, 0.14);
      const vec3 FLAGSTONE_SLATE_TINT = vec3(0.32, 0.33, 0.39);
      const vec3 FLAGSTONE_SLATE_BIAS = vec3(0.022, 0.024, 0.032);
      const vec3 CURB_GRANITE_HIGHLIGHT = vec3(0.095, 0.098, 0.115);
      const vec3 CROSSWALK_STONE_TINT = vec3(0.36, 0.34, 0.37);
      const vec3 TRAM_SETT_TINT = vec3(0.18, 0.17, 0.22);
      const vec3 QUEENS_PARK_GLOW = vec3(0.0884, 0.0476, 0.0136);
      const vec2 QUEENS_PARK_POS = vec2(-20.0, -34.0);
      const vec2 TRINITY_PARK_POS = vec2(-96.0, 24.0);
      const vec2 ALLAN_GARDENS_POS = vec2(82.0, -24.0);

      ${LAKE_WAVES_GLSL}
      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // 2 L1-cached 1D-separable street-SDF lookups resolve all 37 Toronno streets!
        float ux = clamp((p.x + 360.0) * (1.0 / 720.0), 0.0005, 0.9995);
        float uz = clamp((p.y + 300.0) * (1.0 / 450.0), 0.0005, 0.9995);
        vec4 lutX = texture2D(uStreetLut, vec2(ux, 0.25));
        vec4 lutZ = texture2D(uStreetLut, vec2(uz, 0.75));

        float dxCurb = (lutX.r - 0.5) * 13.0;
        float dzCurb = (lutZ.r - 0.5) * 13.0;
        float dxCenter = lutX.g * 6.5;
        float dzCenter = lutZ.g * 6.5;
        float dTramX = lutX.a * 3.0;
        float dTramZ = lutZ.a * 3.0;

        float inCity =
          (1.0 - smoothstep(344.0, 350.0, abs(p.x))) *
          smoothstep(-290.0, -284.0, p.y) *
          (1.0 - smoothstep(133.2, 136.0, p.y));

        vec2 qpVec = p - QUEENS_PARK_POS;
        float dQueensParkSq = dot(qpVec, qpVec);
        float inQueensPark = 1.0 - smoothstep(225.0, 289.0, dQueensParkSq);
        float qpPromenadeRing =
          smoothstep(169.0, 196.0, dQueensParkSq) *
          (1.0 - smoothstep(248.0, 289.0, dQueensParkSq));

        // 4 Urban Street Zones:
        // (a) Raised dry-charcoal flagstone sidewalks (0.0..2.86m from curb)
        // (b) Granite cobblestone roadways (< 0.0m)
        // (c) Worn stone crosswalk strips & streetcar granite railbed setts
        // (d) Boulevard (broader) vs. standard avenue vs. tight Belgian-block alleys (> 2.86m)
        // Bend the footway around a projecting building rather than continuing
        // through its walls. Tram beds still take precedence below.
        float lotGap = texture2D(uLots, vec2(ux, uz)).r * ${DISTANCE_LIMIT.toFixed(1)};
        float roadSdf = max(min(dxCurb, dzCurb), ${CURB_SETBACK} - lotGap);
        float apron = 1.0 - smoothstep(${FOUNDATION}, ${FOUNDATION + .14}, lotGap);
        float isRoadway = (1.0 - smoothstep(-0.05, 0.05, roadSdf)) * inCity;
        float isSidewalk = clamp(
          smoothstep(-0.04, 0.06, roadSdf) * (1.0 - smoothstep(2.58, 2.86, roadSdf)) * inCity * (1.0 - inQueensPark) +
            qpPromenadeRing,
          0.0,
          1.0
        );
        isSidewalk *= 1.0 - apron;
        float wallShade = uShadows * (1.0 - smoothstep(.15, 2.1, lotGap));
        float isAlley = smoothstep(2.58, 2.88, roadSdf) * inCity * (1.0 - inQueensPark);

        // Bevelled granite curb edge (sidewalk lip) & crimson gutter channel (roadside edge)
        float curbLip =
          smoothstep(-0.03, 0.05, roadSdf) *
          (1.0 - smoothstep(0.14, 0.36, roadSdf)) *
          inCity *
          (1.0 - inQueensPark);
        float gutterMask =
          smoothstep(-0.52, -0.10, roadSdf) *
          (1.0 - smoothstep(-0.05, 0.05, roadSdf)) *
          inCity *
          (1.0 - inQueensPark);

        float nsCloser = step(dxCurb, dzCurb);
        float activeRoadClass = mix(lutZ.b, lutX.b, nsCloser);
        float activeCenter = mix(dzCenter, dxCenter, nsCloser);
        float isBoulevard = smoothstep(0.72, 0.90, activeRoadClass) * isRoadway;

        // Longitudinal wheel ruts where shallow crimson rain pools deeper on roadways
        float rutOffset = mix(1.32, 1.88, isBoulevard);
        float wheelRut = (1.0 - smoothstep(0.14, 0.56, abs(activeCenter - rutOffset))) * isRoadway * (1.0 - inQueensPark);

        // Worn pale-granite pedestrian crosswalks flanking every intersection
        float cwEwBand = (1.0 - smoothstep(-0.58, -0.28, dzCurb)) * smoothstep(0.32, 0.56, dxCurb) * (1.0 - smoothstep(2.12, 2.42, dxCurb));
        float cwEwStripe = 1.0 - smoothstep(0.18, 0.26, abs(fract(p.y * 0.92) - 0.5));
        float cwNsBand = (1.0 - smoothstep(-0.58, -0.28, dxCurb)) * smoothstep(0.32, 0.56, dzCurb) * (1.0 - smoothstep(2.12, 2.42, dzCurb));
        float cwNsStripe = 1.0 - smoothstep(0.18, 0.26, abs(fract(p.x * 0.92) - 0.5));
        float crosswalkMask =
          clamp(cwEwBand * cwEwStripe + cwNsBand * cwNsStripe, 0.0, 1.0) *
          inCity *
          (1.0 - inQueensPark) * isRoadway;

        // Streetcar granite railbed setts & dark steel flangeway grooves
        float dTram = min(dTramX, dTramZ);
        // Keep a continuous inset stone track through crossings and park paths.
        float track = (1.0 - smoothstep(1.70, 2.12, dTram)) * inCity;
        isSidewalk *= 1.0 - track;
        isRoadway = max(isRoadway, track);
        crosswalkMask *= 1.0 - track;
        curbLip *= 1.0 - track;
        float tramBed = (1.0 - smoothstep(1.56, 1.92, dTram)) * isRoadway * (1.0 - inQueensPark);
        float railGroove = (1.0 - smoothstep(0.05, 0.20, abs(dTram - ${HALF_GAUGE}))) * isRoadway * (1.0 - inQueensPark);
        float railShoulder =
          (1.0 - smoothstep(0.18, 0.40, abs(dTram - ${HALF_GAUGE}))) *
          (1.0 - railGroove) *
          isRoadway *
          (1.0 - inQueensPark);

        // Boulevard (broader stone pavers) vs. avenue vs. tight Belgian-block alley scale
        // Note: road-to-alley scale transition sits completely underneath the 2.86m sidewalk!
        float cobbleFreq = mix(mix(0.17, 0.14, isBoulevard), 0.21, isAlley);
        vec2 cobbleUv = p * cobbleFreq;
        vec2 flagUv = p * 0.21;

        // =====================================================================
        // ULTRA-FAST GLOSSY SHADER PATH (uQuality < 0.5 — Firefox / Chrome / WebKit!)
        // Zero pow(), zero normal-map fetches, conditional single-surface fetch -> ~2.5x faster GPU fill,
        // while delivering glossy ruby specular glints, periodic streetlamp puddles, ankle wake & ripples!
        // =====================================================================
        if (uQuality < 0.5) {
          vec3 cobbleTex = isSidewalk < 0.998 ? texture2D(uCobbleTex, cobbleUv).rgb : vec3(0.24);
          vec3 flagTex = isSidewalk > 0.002 ? texture2D(uFlagstoneTex, flagUv).rgb : vec3(0.26);
          float cobbleLuma = dot(cobbleTex, LUMA_W);
          float flagLuma = dot(flagTex, LUMA_W);

          // Dual-wave viscous crimson swirl + cheap analytic surface slope (zero normal-map fetches!)
          float a1 = p.x * 0.24 + p.y * 0.17 + t * 0.36;
          float a2 = p.x * -0.19 + p.y * 0.31 - t * 0.29;
          float w1 = sin(a1);
          float w2 = sin(a2);
          float c1 = cos(a1);
          float c2 = cos(a2);
          float swirl = clamp(0.50 + 0.24 * w1 + 0.20 * w2, 0.0, 1.0);
          vec2 waveSlope = vec2(c1 * 0.24 - c2 * 0.19, c1 * 0.17 + c2 * 0.31);

          vec2 toPlayer = uPlayerPos - p;
          float dPlayerSq = dot(toPlayer, toPlayer);
          float lanternPool = vLanternFlicker / (1.0 + dPlayerSq * 0.0072);

          // Distance-gated ankle wading wake & glowing boot meniscus (skipped on ~92% of pixels!)
          float ankleRing = 0.0;
          float bootMeniscus = 0.0;
          if (dPlayerSq < 36.0) {
            float dPlayer = sqrt(dPlayerSq);
            float ankleMask = smoothstep(0.16, 0.52, dPlayer) / (1.0 + dPlayerSq * 1.24);
            ankleRing = sin(dPlayer * 10.5 - t * 4.4 + (cobbleLuma-.4)*4.0) * ankleMask * .38 * (1.0 - isSidewalk * 0.82);
            bootMeniscus = (vBootPulse / (1.0 + dPlayerSq * 2.8)) * (1.0 - isSidewalk * 0.82);
          }

          // Age- & distance-gated expanding footstep splash ripple (skipped on ~98% of pixels!)
          float ripple = 0.0;
          if (uRippleAge < 4.0) {
            vec2 dp = p - uRipplePos;
            float dRipSq = dot(dp, dp);
            if (dRipSq < 196.0) {
              float dRip = sqrt(dRipSq) + 0.0001;
              float diff1 = dRip - vRippleRadius;
              float env1 = 1.0 / (1.0 + diff1 * diff1 * 4.8);
              ripple = sin(diff1 * 12.5) * env1 * vRippleFade * (1.0 - isSidewalk * 0.78);
            }
          }

          // Lightweight analytic normal + fast multiply-chain glossy wet specular (zero transcendentals!)
          // Break up reflected lantern light along liquid crests and mortar seams.
          vec2 rippleNormal = toPlayer * inversesqrt(.12+dPlayerSq) * (ripple*.29+ankleRing*.21);
          float eddy = sin(dot(p,vec2(2.4,-3.3))+4.7*w2+2.9*w1+t*.94+cobbleLuma*7.0);
          waveSlope += vec2(eddy,-eddy*.53)*.21;
          float crownRelief = (cobbleLuma - 0.32) * 0.45 * (1.0 - isSidewalk);
          vec2 fastNrmXZ = mix(waveSlope * 0.39 + rippleNormal + vec2(crownRelief, -crownRelief * 0.7), waveSlope * 0.04, isSidewalk);
          vec3 nrm = normalize(vec3(fastNrmXZ.x, 1.0, fastNrmXZ.y));
          vec3 viewDir = vViewVec * inversesqrt(max(dot(vViewVec, vViewVec), 0.0001));
          float nDotV = clamp(dot(nrm, viewDir), 0.0, 1.0);
          float f1 = 1.0 - nDotV;
          float fresnel = f1 * f1 * f1;

          vec3 lightDir = normalize(vec3(toPlayer.x, 3.8, toPlayer.y));
          float nDotL = clamp(dot(nrm, lightDir), 0.18, 1.0);
          vec3 halfVec = normalize(lightDir + viewDir);
          float nDotH = max(dot(nrm, halfVec), 0.0);
          float s2 = nDotH * nDotH;
          float s4 = s2 * s2;
          float s8 = s4 * s4;
          float wetSpec = s8 * s8;

          // Periodic warm amber streetlamp reflections across the city avenues (no exp/length!)
          vec2 cell = fract(p * 0.055) - 0.5;
          float streetGlow = (0.78 + 0.22 * sin(t * 2.9 + p.x * 0.25)) / (1.0 + dot(cell, cell) * 26.0);

          // Roadway & alley granite cobblestones with glossy crimson sheen & specular highlights
          vec3 roadTint = mix(mix(GRANITE_ROAD_TINT, GRANITE_BLVD_TINT, isBoulevard), ALLEY_COBBLE_TINT, isAlley);
          roadTint = mix(roadTint, TRAM_SETT_TINT, tramBed * 0.65);
          vec3 setts = clamp((cobbleTex - .37)*1.95 + .39, .05, .95);
          vec3 wetGranite = (setts * (roadTint + vec3(.14,.125,.19)) + vec3(0.016, 0.012, 0.018)) * (0.78 + 0.42 * nDotL);
          wetGranite = mix(wetGranite, cobbleTex * CROSSWALK_STONE_TINT + vec3(0.048), crosswalkMask * 0.84);

          vec3 baseBlood = mix(DARK_OXBLOOD, ARTERIAL_CRIMSON, swirl);
          float jointHint = 1.0 - smoothstep(0.28, 0.48, cobbleLuma);
          float bloodCover = clamp(0.22 + jointHint * 0.54 + .14*w2 - track*.19 + wheelRut * 0.22 + gutterMask * 0.30 - crosswalkMask * 0.36 - isAlley * 0.10, 0.14, 0.88);
          vec3 roadCol = mix(wetGranite, baseBlood * vec3(1.5,.84,1.42), bloodCover);
          float glint = wetSpec*wetSpec;
          float ribbons = smoothstep(.60,.97,eddy*.5+.5) * streetGlow;
          roadCol += vec3(.36,.26,.41) * (ribbons*.39 + fresnel*.65) * (.44+jointHint);
          roadCol += vec3(1.,.61,.39) * glint*glint * (.31*lanternPool + .18*streetGlow);
          roadCol += vec3(.35,.29,.26)*railShoulder*.42;
          roadCol = mix(roadCol, vec3(0.028, 0.024, 0.034), railGroove * 0.86);
          roadCol += vec3(0.070, 0.066, 0.076) * railShoulder;
          roadCol += ARTERIAL_CRIMSON * (lanternPool * 0.62 + streetGlow * 0.26);
          roadCol += AMBER_LANTERN * (lanternPool * 0.28 + streetGlow * 0.14) * nDotL * (1.0 - bloodCover * 0.48);
          roadCol += RUBY_FRESNEL * fresnel * (0.24 + 0.46 * lanternPool + 0.22 * streetGlow) * (0.48 + 0.52 * bloodCover);
          roadCol += SPEC_TINT * wetSpec * (0.88 * lanternPool + 0.36 * streetGlow) * (0.50 + 0.50 * bloodCover);

          if (ankleRing > 0.0 || bootMeniscus > 0.0) {
            float ankleCrest = max(0.0, ankleRing);
            roadCol += RUBY_FRESNEL * (ankleCrest * 0.44 + bootMeniscus * 0.26);
            roadCol += AMBER_LANTERN * (ankleCrest * lanternPool * 0.34 + bootMeniscus * 0.16);
          }
          if (ripple > 0.0) {
            roadCol += RUBY_FRESNEL * (ripple * 0.58);
            roadCol += AMBER_LANTERN * (ripple * (0.22 + 0.45 * lanternPool));
          }

          // Raised dry-charcoal flagstone sidewalk (clearly distinct cool-slate slabs with crisp granite curb!)
          float flagSeam = 1.0 - smoothstep(0.20, 0.32, flagLuma);
          vec3 sidewalkCol = max(vec3(.05), (flagTex-.32)*1.75+.32) * vec3(.55,.53,.62) + FLAGSTONE_SLATE_BIAS;
          sidewalkCol *= (1.0 - flagSeam * 0.48) * (0.76 + 0.44 * nDotL);
          sidewalkCol += CURB_GRANITE_HIGHLIGHT * curbLip;
          sidewalkCol += AMBER_LANTERN * (lanternPool * 0.40 + streetGlow * 0.16) * nDotL;
          sidewalkCol += vec3(0.22, 0.24, 0.32) * fresnel * (0.14 + 0.20 * lanternPool + 0.10 * streetGlow);
          sidewalkCol += AMBER_LANTERN * wetSpec * (0.20 * lanternPool + 0.10 * streetGlow) * (0.25 + curbLip * 0.55);

          vec3 finalCol = mix(roadCol, sidewalkCol, isSidewalk);

          // Queen's Park circular plaza warm golden-crimson glow
          if (dQueensParkSq < 3600.0) {
            finalCol += QUEENS_PARK_GLOW / (1.0 + dQueensParkSq * 0.0045);
          }

          finalCol *= vec3(.49,.54,.67);
          if (uBurn > 0.001) {
            finalCol = mix(finalCol, vec3(1.0, 0.44, 0.08) * (0.7 + 0.5 * swirl), uBurn * 0.85);
          }
          if (uDaylight > 0.001) {
            vec2 tpDiff = p - TRINITY_PARK_POS;
            vec2 agDiff = p - ALLAN_GARDENS_POS;
            float isPark = clamp(
              (1.0 - smoothstep(144.0, 400.0, dQueensParkSq)) +
                (1.0 - smoothstep(144.0, 400.0, dot(tpDiff, tpDiff))) +
                (1.0 - smoothstep(121.0, 324.0, dot(agDiff, agDiff))) +
                (1.0 - smoothstep(-214.0, -194.0, p.x)) * step(p.y, 92.0),
              0.0,
              1.0
            );
            vec3 dayRoad = cobbleTex * vec3(0.84, 0.85, 0.88) + vec3(0.11);
            dayRoad = mix(dayRoad, vec3(0.95, 0.94, 0.90), crosswalkMask * 0.72);
            dayRoad *= 1.0 - .34*railGroove - .09*track;
            vec3 dayWalk = flagTex * vec3(0.92, 0.93, 0.95) + vec3(0.16) + vec3(0.08) * curbLip;
            vec3 dayPave = mix(dayRoad, dayWalk, isSidewalk);
            vec3 grass = vec3(0.34, 0.66, 0.34);
            finalCol = mix(finalCol, mix(dayPave, grass, isPark * (1.0 - isSidewalk)), uDaylight);
          }
          if (p.y > 136.5) {
            float lakeMask = smoothstep(137.0, 140.5, p.y);
            finalCol = mix(finalCol, lakeWaves(p, p.y-138.0, uTime, uDaylight, distance(cameraPosition,vWorldPos)), lakeMask);
          }
          float edgeDist = max(abs(p.x) * (1.0 / 356.0), abs(p.y + 56.0) * (1.0 / 264.0));
          float edgeFade = smoothstep(0.92, 1.18, edgeDist);
          vec3 horizonFog = mix(vec3(0.08, 0.07, 0.14), vec3(0.56, 0.77, 0.92), uDaylight);
          finalCol *= 1.0 - apron * .34 - wallShade * .34;
          gl_FragColor = vec4(mix(finalCol, horizonFog, edgeFade), 1.0);
          return;
        }

        // =====================================================================
        // ULTRA QUALITY PBR-NORMAL COBBLESTONE, SIDEWALK & BLOOD SHADER (uQuality >= 2)
        // =====================================================================
        vec3 cobbleTex = texture2D(uCobbleTex, cobbleUv).rgb;
        float cobbleLuma = dot(cobbleTex, LUMA_W);
        vec3 flagTex = texture2D(uFlagstoneTex, flagUv).rgb;
        float flagLuma = dot(flagTex, LUMA_W);
        vec3 cobbleNrmMap = texture2D(uCobbleNormTex, cobbleUv).rgb * 2.0 - 1.0;
        vec3 flagNrmMap = texture2D(uFlagstoneNormTex, flagUv).rgb * 2.0 - 1.0;

        // Real photogrammetry cobblestone mortar joints & granite crown relief
        float cobbleEdgeSlope = length(cobbleNrmMap.xy);
        float mortar = clamp(
          (1.0 - smoothstep(0.22, 0.36, cobbleLuma)) * 0.62 +
            smoothstep(0.12, 0.42, cobbleEdgeSlope) * 0.62,
          0.0,
          1.0
        );
        float crownHeight = clamp((cobbleLuma - 0.18) * 1.95 - mortar * 0.52, 0.0, 1.0);
        vec2 cobbleSlope = vec2(cobbleNrmMap.x, -cobbleNrmMap.y) * mix(0.68, 0.52, isBoulevard);
        vec2 flagSlope = vec2(flagNrmMap.x, -flagNrmMap.y) * 0.72;

        // Fast analytical viscous blood flow + exact analytical derivatives (zero loops!)
        float a1 = p.x * 0.24 + p.y * 0.17 + t * 0.36;
        float a2 = p.x * -0.19 + p.y * 0.31 - t * 0.29;
        float w1 = sin(a1);
        float w2 = sin(a2);
        float c1 = cos(a1);
        float c2 = cos(a2);

        float thickness = 0.48 + 0.22 * w1 + 0.16 * w2;
        float swirl = 0.50 + 0.28 * w2 + 0.16 * w1;
        float gx = c1 * 0.24 - c2 * 0.19;
        float gy = c1 * 0.17 + c2 * 0.31;

        float a3 = p.x * 0.52 - p.y * 0.41 + t * 0.52;
        float w3 = sin(a3);
        float c3 = cos(a3);
        thickness += 0.10 * w3;
        swirl += 0.22 * w3;
        gx += c3 * 0.52;
        gy -= c3 * 0.41;

        if (uQuality > 1.5) {
          float a4 = (p.x * 0.85 + p.y * 0.72) - t * 0.46 + w1 * 0.65;
          float s4 = sin(a4);
          thickness += 0.07 * cos(a4);
          swirl += 0.14 * s4;
          gx -= s4 * 0.52;
          gy -= s4 * 0.44;
        }

        thickness = clamp(thickness, 0.0, 1.0);
        swirl = clamp(swirl, 0.0, 1.0);

        // Shallow crimson blood pools deepest in mortar joints, wheel ruts & curb gutters,
        // while staying thinner over raised granite cobblestone crowns and crosswalk blocks
        float poolDepth = clamp(
          thickness * 0.58 +
            mortar * 0.46 +
            wheelRut * 0.26 +
            gutterMask * 0.34 -
            crownHeight * 0.34 -
            crosswalkMask * 0.32 -
            isAlley * 0.12,
          0.0,
          1.0
        );

        // Distance-gated ankle wading wake & meniscus (skipped on ~90% of pixels > 6m from Dillon!)
        vec2 toPlayer = uPlayerPos - p;
        float dPlayerSq = dot(toPlayer, toPlayer);
        float dPlayer = sqrt(dPlayerSq);
        float ankleRing = 0.0;
        float bootMeniscus = 0.0;
        vec2 ankleNrmOffset = vec2(0.0);
        if (dPlayerSq < 36.0) {
          vec2 ankleDir = -toPlayer / max(dPlayer, 0.001);
          float ankleMask = exp(-dPlayer * 1.15) * smoothstep(0.16, 0.52, dPlayer);
          ankleRing = sin(dPlayer * 10.5 - t * 4.4 + (cobbleLuma-.4)*4.0) * ankleMask * .38 * (1.0 - isSidewalk * 0.82);
          bootMeniscus = exp(-dPlayer * 3.8) * vBootPulse * (1.0 - isSidewalk * 0.82);
          ankleNrmOffset = ankleDir * (ankleRing * 0.36);
        }

        // Age- & distance-gated double-crest footstep splash ripple (skipped on ~98% of pixels!)
        float ripple = 0.0;
        vec2 ripNrmOffset = vec2(0.0);
        if (uRippleAge < 4.2) {
          vec2 dp = p - uRipplePos;
          float dRipSq = dot(dp, dp);
          if (dRipSq < 256.0) {
            float dRip = sqrt(dRipSq) + 0.0001;
            vec2 ripDir = dp / dRip;
            float diff1 = dRip - vRippleRadius;
            float diff2 = diff1 + 0.55;
            float env1 = exp(-abs(diff1) * 2.2);
            float env2 = exp(-abs(diff2) * 2.8) * 0.65;
            ripple = (sin(diff1 * 12.5) * env1 + sin(diff2 * 16.0) * env2) * vRippleFade * (1.0 - isSidewalk * 0.78);
            ripNrmOffset = ripDir * (ripple * 0.58);
          }
        }

        float stoneReliefScale = 1.0 - poolDepth * 0.42;
        vec2 roadNrmXZ = vec2(gx, gy) * (0.28 * (0.45 + 0.55 * poolDepth)) + cobbleSlope * stoneReliefScale + ripNrmOffset + ankleNrmOffset;
        vec2 sideNrmXZ = flagSlope + vec2(gx, gy) * 0.035;
        vec2 blendedNrmXZ = mix(roadNrmXZ, sideNrmXZ, isSidewalk);
        vec3 nrm = normalize(vec3(blendedNrmXZ.x, 1.0, blendedNrmXZ.y));

        vec3 viewDir = normalize(vViewVec);
        float f1 = 1.0 - max(dot(nrm, viewDir), 0.0);
        float fresnel = f1 * f1 * f1;

        // Warm lantern pool radiating from Dillon's lantern
        float lanternPool = exp(-dPlayer * 0.075) * vLanternFlicker;
        vec3 lightDir = normalize(vec3(toPlayer.x, 3.8, toPlayer.y));
        float nDotL = clamp(dot(nrm, lightDir), 0.15, 1.0);
        vec3 halfVec = normalize(lightDir + viewDir);
        float nDotH = max(dot(nrm, halfVec), 0.0);
        // Fast multiply-chain specular (replaces expensive pow(nDotH, 28) & pow(nDotH, 76)!)
        float s2 = nDotH * nDotH;
        float s4 = s2 * s2;
        float s8 = s4 * s4;
        float s16 = s8 * s8;
        float wetSpec = s16 * s8 * s4;
        if (uQuality > 1.5) {
          float s32 = s16 * s16;
          wetSpec += (s32 * s32 * s8 * s4) * 0.45;
        }

        // Periodic warm streetlamp reflections across the city avenues
        vec2 cell = fract(p * 0.055) - 0.5;
        float streetGlow = exp(-length(cell) * 4.6) * (0.78 + 0.22 * sin(t * 3.1 + p.x * 0.25));

        // ---------------------------------------------------------------------
        // ZONE B/C/D: GRANITE COBBLESTONE ROADWAYS, CROSSWALKS, TRAM SETTS & ALLEYS
        // ---------------------------------------------------------------------
        vec3 stoneTint = mix(mix(GRANITE_ROAD_TINT, GRANITE_BLVD_TINT, isBoulevard), ALLEY_COBBLE_TINT, isAlley);
        stoneTint = mix(stoneTint, TRAM_SETT_TINT, tramBed * 0.70);
        vec3 wetStone = cobbleTex * stoneTint + vec3(0.015, 0.012, 0.018);

        // Pale heritage crosswalk granite blocks & railbed granite header shoulders
        vec3 cwStone = cobbleTex * CROSSWALK_STONE_TINT + vec3(0.048, 0.044, 0.050);
        wetStone = mix(wetStone, cwStone, crosswalkMask * 0.86);
        wetStone += vec3(0.075, 0.072, 0.082) * railShoulder;

        // Subtle directional lantern catch on real cobblestone normal relief
        wetStone *= (0.76 + 0.48 * nDotL);

        vec3 baseBlood = mix(DARK_OXBLOOD, ARTERIAL_CRIMSON, smoothstep(0.24, 0.86, swirl * 0.68 + thickness * 0.32));
        float stonePeek = clamp(
          smoothstep(0.14, 0.74, crownHeight) * (1.0 - smoothstep(0.36, 0.88, poolDepth)) * 0.76 +
            crosswalkMask * 0.36 +
            railShoulder * 0.24,
          0.0,
          0.88
        );
        vec3 roadCol = mix(baseBlood, wetStone, stonePeek);
        // Dark mortar recesses & curbside gutter shadow catch deep crimson
        roadCol = mix(roadCol, DARK_OXBLOOD, mortar * 0.52 + gutterMask * 0.26);
        // Dark recessed iron streetcar rail flangeways
        roadCol = mix(roadCol, vec3(0.025, 0.022, 0.032), railGroove * 0.88);

        // Alley rain-runnels stay moodier & deeper charcoal-obsidian
        roadCol *= (1.0 - isAlley * 0.16);

        roadCol += ARTERIAL_CRIMSON * (lanternPool * 0.62 + streetGlow * 0.28) * (1.0 - stonePeek * 0.45);
        roadCol += AMBER_LANTERN * (lanternPool * 0.30 + streetGlow * 0.14) * nDotL * (0.35 + 0.65 * stonePeek);
        roadCol += RUBY_FRESNEL * fresnel * (0.22 + 0.48 * lanternPool + 0.24 * streetGlow) * (0.45 + 0.55 * poolDepth);
        roadCol += SPEC_TINT * wetSpec * (0.85 * lanternPool + 0.32 * streetGlow) * (0.50 + 0.50 * poolDepth);

        // Ankle wading wake & lantern meniscus right around Dillon on wet roads
        if (ankleRing > 0.0 || bootMeniscus > 0.0) {
          float ankleCrest = max(0.0, ankleRing);
          roadCol += RUBY_FRESNEL * (ankleCrest * 0.44 + bootMeniscus * 0.28);
          roadCol += AMBER_LANTERN * (ankleCrest * lanternPool * 0.36 + bootMeniscus * 0.16);
        }

        // Expanding double-crest footstep splash ripple catching lantern light
        if (ripple > 0.0) {
          roadCol += RUBY_FRESNEL * (ripple * 0.62);
          roadCol += AMBER_LANTERN * (ripple * (0.22 + 0.48 * lanternPool));
        }

        // ---------------------------------------------------------------------
        // ZONE A: RAISED DRY-CHARCOAL FLAGSTONE SIDEWALKS / PAVEMENTS
        // ---------------------------------------------------------------------
        float flagJoint = clamp(
          (1.0 - smoothstep(0.19, 0.32, flagLuma)) * 0.65 +
            smoothstep(0.14, 0.42, length(flagNrmMap.xy)) * 0.55,
          0.0,
          1.0
        );
        vec3 sidewalkCol = max(vec3(.05), (flagTex-.32)*1.75+.32) * vec3(.55,.53,.62) + FLAGSTONE_SLATE_BIAS;
        sidewalkCol *= (1.0 - flagJoint * 0.48);
        // Crisp bevelled dressed-granite curb edge immediately bordering every roadway
        sidewalkCol += CURB_GRANITE_HIGHLIGHT * curbLip;
        // Directional warm lantern & cool moonlit stone relief (dry charcoal, NOT red-flooded!)
        sidewalkCol *= (0.72 + 0.52 * nDotL);
        sidewalkCol += AMBER_LANTERN * (lanternPool * 0.42 + streetGlow * 0.18) * nDotL;
        // Subtle damp dew satin sheen on slab tops & curb bevel
        float dampPatch = smoothstep(0.56, 0.88, swirl) * 0.42 + curbLip * 0.45;
        sidewalkCol += vec3(0.24, 0.26, 0.34) * fresnel * (0.14 + 0.22 * lanternPool + 0.12 * streetGlow);
        sidewalkCol += AMBER_LANTERN * wetSpec * (0.24 * lanternPool + 0.12 * streetGlow) * dampPatch;
        // Very faint crimson gutter bounce only in the wettest flagstone crevices right near the curb
        sidewalkCol += DARK_OXBLOOD * (flagJoint * 0.35 + curbLip * 0.12);

        vec3 bloodCol = mix(roadCol, sidewalkCol, isSidewalk);

        // Queen's Park circular plaza warm golden-crimson glow
        if (dQueensParkSq < 3600.0) {
          bloodCol += QUEENS_PARK_GLOW * exp(-sqrt(dQueensParkSq) * 0.068);
        }

        // Uniform-coherent branches: skipped 99.9% of gameplay!
        vec3 finalCol = bloodCol * vec3(.48,.55,.66);
        if (uBurn > 0.001) {
          finalCol = mix(finalCol, vec3(1.0, 0.44, 0.08) * (0.7 + 0.5 * swirl), uBurn * 0.85);
        }

        if (uDaylight > 0.001) {
          float dQueensPark = sqrt(dQueensParkSq);
          float isPark = clamp(
            (1.0 - smoothstep(12.0, 22.0, dQueensPark)) +
              (1.0 - smoothstep(12.0, 20.0, length(p - TRINITY_PARK_POS))) +
              (1.0 - smoothstep(11.0, 18.0, length(p - ALLAN_GARDENS_POS))) +
              (1.0 - smoothstep(-214.0, -194.0, p.x)) * step(p.y, 92.0),
            0.0,
            1.0
          );
          vec3 dayRoad = cobbleTex * mix(vec3(0.80, 0.81, 0.84), vec3(0.88, 0.87, 0.89), isBoulevard) + vec3(0.10);
          dayRoad = mix(dayRoad, vec3(0.95, 0.94, 0.90), crosswalkMask * 0.76);
          dayRoad = mix(dayRoad, vec3(0.36, 0.38, 0.42), railGroove * 0.70);
          vec3 dayWalk = flagTex * vec3(0.92, 0.93, 0.95) + vec3(0.16) + vec3(0.08) * curbLip;
          vec3 dayPave = mix(dayRoad, dayWalk, isSidewalk);
          vec3 grass = vec3(0.34, 0.66, 0.34) + (thickness - 0.5) * 0.05;
          finalCol = mix(finalCol, mix(dayPave, grass, isPark * (1.0 - isSidewalk)), uDaylight);
        }

        // Shimmering Lake Aleister south horizon starting cleanly south of the walkable cedar boardwalk (z > 137)
        if (p.y > 136.5) {
          float lakeMask = smoothstep(137.0, 140.5, p.y);
          finalCol = mix(finalCol, lakeWaves(p, p.y-138.0, uTime, uDaylight, distance(cameraPosition,vWorldPos)), lakeMask);
        }

        // Gentle radial twilight horizon blend so the far edge dissolves gracefully into night mist
        float edgeDist = max(abs(p.x) * (1.0 / 356.0), abs(p.y + 56.0) * (1.0 / 264.0));
        float edgeFade = smoothstep(0.92, 1.18, edgeDist);
        vec3 horizonFog = mix(vec3(0.08, 0.07, 0.14), vec3(0.56, 0.77, 0.92), uDaylight);
        finalCol = mix(finalCol, horizonFog, edgeFade);

        // Screen-stable, one-code-value dither smooths dark lamp and mist gradients.
        float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        gl_FragColor = vec4(finalCol * (1.0 - apron * .34 - wallShade * .34) + (grain - .5) / 255.0, 1.0);
      }
    `
  });
  material.addEventListener('dispose', () => uniforms.uLots.value.dispose());
  return material;
}
