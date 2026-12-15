import * as THREE from 'three';

export interface OrbitalLakeUpdateOptions {
  /** 0 = high orbit start, 1 = landed at street level (undefined when not in space zoom) */
  spaceZoomProgress?: number;
  /** Live sky/void color so the jagged outer darkness dissolves seamlessly into scene.background */
  voidColor?: THREE.Color;
  /** Active scene exponential fog density for smooth street-level horizon blending */
  fogDensity?: number;
  /** Low performance mode flag */
  lowPerf?: boolean;
  /** Live player world coordinates for street-level downtown culling */
  playerX?: number;
  playerZ?: number;
}

export interface OrbitalLakeAleisterHandle {
  group: THREE.Group;
  update: (camZoom: number, daylight: number, time: number, options?: OrbitalLakeUpdateOptions) => void;
  dispose: () => void;
  /** Debug/telemetry metadata */
  readonly stats: {
    outerBuildingCount: number;
    cityLightCount: number;
    drawCallsAtOrbit: number;
    drawCallsAtStreet: number;
  };
}

// ============================================================================
// DETERMINISTIC PRNG & SHARED TORONNO GEOGRAPHY MATH (1:1 parity with GLSL!)
// ============================================================================

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstepJS(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Curving Lake Aleister (Lake Ontario / Golden Horseshoe) shoreline Z(x).
 * - Downtown seawall (-308..+308): z ≈ 132.5
 * - West of -308 (Humber Bay -> Mimico -> Mississauga): sweeps southwest (+z)
 * - East of +308 (Ashbridges -> Scarborough Bluffs -> Pickering): sweeps east-northeast (-z)
 */
function lakeShoreZ(x: number): number {
  const westD = Math.max(0, -348 - x);
  const eastD = Math.max(0, x - 348);
  const baseZ =
    138.0 +
    0.34 * westD +
    0.00019 * westD * westD -
    0.225 * eastD -
    0.000055 * eastD * eastD;
  const coastBlend = smoothstepJS(348, 412, Math.abs(x));
  const coastWiggle = coastBlend * (11.5 * Math.sin(x * 0.0135) + 6.0 * Math.cos(x * 0.031 + 1.1));
  return baseZ + coastWiggle;
}

/** Winding Humber River ravine center X(z) west of High Park */
function humberRiverX(z: number): number {
  return -378 + (z - 138) * 0.34 + 22 * Math.sin(z * 0.0115) + 9 * Math.cos(z * 0.027);
}

/** Winding Don River ravine center X(z) east of Broadview/Bluffs */
function donRiverX(z: number): number {
  return 374 - (z - 126) * 0.23 + 19 * Math.sin(z * 0.0145 + 0.75) + 8 * Math.cos(z * 0.031);
}

/** Approximate organic non-square outer city reach matching the GLSL jagged boundary */
function estimateOrganicReachJS(x: number, z: number): number {
  const qx = x;
  const qz = z + 48;
  const ang = Math.atan2(qz, qx);
  return (
    755 +
    150 * Math.cos(ang * 2.0 + 0.32) +
    108 * Math.sin(ang * 3.0 - 0.68) +
    82 * Math.cos(ang * 5.0 + 1.42) +
    52 * Math.sin(ang * 7.0 - 2.05) +
    34 * Math.cos(ang * 11.0 + 0.58)
  );
}

// ============================================================================
// SHARED GLSL: 2D NOISE, FBM, CURVING SHORELINE & ORGANIC JAGGED DARKNESS FADE
// ============================================================================

const SHARED_GEO_AND_JAGGED_GLSL = /* glsl */ `
  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  const mat2 ROT_FBM = mat2(0.80, 0.60, -0.60, 0.80);

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    v += a * vnoise(p); p = ROT_FBM * p * 2.07 + vec2(17.1, 31.7); a *= 0.5;
    v += a * vnoise(p); p = ROT_FBM * p * 2.09 + vec2(43.2, 11.9); a *= 0.5;
    v += a * vnoise(p);
    return v;
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.50;
    v += a * vnoise(p); p = ROT_FBM * p * 2.07 + vec2(17.1, 31.7); a *= 0.5;
    v += a * vnoise(p); p = ROT_FBM * p * 2.09 + vec2(43.2, 11.9); a *= 0.5;
    v += a * vnoise(p); p = ROT_FBM * p * 2.03 + vec2(29.4, 57.3); a *= 0.5;
    v += a * vnoise(p);
    return v;
  }

  float lakeShoreZ(float x) {
    float westD = max(0.0, -348.0 - x);
    float eastD = max(0.0, x - 348.0);
    float baseZ = 138.0
      + 0.34 * westD + 0.00019 * westD * westD
      - 0.225 * eastD - 0.000055 * eastD * eastD;
    float coastBlend = smoothstep(348.0, 412.0, abs(x));
    float coastWiggle = coastBlend * (11.5 * sin(x * 0.0135) + 6.0 * cos(x * 0.031 + 1.1));
    return baseZ + coastWiggle;
  }

  float humberRiverX(float z) {
    return -378.0 + (z - 138.0) * 0.34 + 22.0 * sin(z * 0.0115) + 9.0 * cos(z * 0.027);
  }

  float donRiverX(float z) {
    return 374.0 - (z - 126.0) * 0.23 + 19.0 * sin(z * 0.0145 + 0.75) + 8.0 * cos(z * 0.031);
  }

  /**
   * Returns 0.0 inside the illuminated Toronno metropolitan tapestry and
   * smoothly ramps to 1.0 along an organic, non-square, multi-lobed jagged
   * perimeter so the world dissolves naturally into nocturnal pitch-black.
   */
  float organicDarknessMask(vec2 p) {
    vec2 q = p - vec2(0.0, -48.0);

    // Domain warp breaks up any geometric regularity
    vec2 warp = vec2(
      fbm3(q * 0.00165 + vec2(3.1, 7.4)) - 0.5,
      fbm3(q * 0.00165 + vec2(11.7, 2.3)) - 0.5
    ) * 235.0;
    vec2 qw = q + warp;

    float ang = atan(qw.y, qw.x);
    // Asymmetric multi-harmonic reach (elongated along the lakeshore & Yonge corridor,
    // deeply indented by ravines and irregular outer peninsulas — never a square or circle!)
    float reach = 755.0
      + 150.0 * cos(ang * 2.0 + 0.32)
      + 108.0 * sin(ang * 3.0 - 0.68)
      +  82.0 * cos(ang * 5.0 + 1.42)
      +  52.0 * sin(ang * 7.0 - 2.05)
      +  34.0 * cos(ang * 11.0 + 0.58);

    // Multi-octave jagged ridge perturbation for crisp organic silhouettes
    float nBroad = (fbm4(p * 0.0034 + vec2(19.2, 5.8)) - 0.5) * 280.0;
    float ridge = abs(fbm3(p * 0.0082 - vec2(4.3, 13.1)) - 0.5) - 0.24;
    float nSharp = ridge * 170.0;

    float organicRadius = max(430.0, reach + nBroad + nSharp);
    float d = length(qw);
    return smoothstep(organicRadius * 0.54, organicRadius * 1.03, d);
  }
`;

// ============================================================================
// BUILDER: OUTER TORONNO SILHOUETTE CITY, CURVED LAKE ALEISTER & JAGGED FADE
// ============================================================================

/**
 * Seamless, wordless nocturnal outer-Toronno metropolitan horizon, Lake Aleister
 * shoreline shader, organic jagged darkness fade, 580+ instanced outer-bounds
 * silhouette buildings, twinkling arterial city lights, and high-altitude
 * moonlit cloud ribbons for the multi-stage cinematic orbital descent.
 *
 * Budget: <= 6 draw calls at high orbit, <= 5 draw calls at street level,
 * 0 regular textures, 0 extra lights, 60 FPS safe.
 */
export function createOrbitalLakeAleisterOverview(): OrbitalLakeAleisterHandle {
  const group = new THREE.Group();
  group.name = 'orbital_lake_aleister';

  const rand = createMulberry32(0x7040a1e5);
  const voidColorUniform = new THREE.Color(0x131122);
  const pixelRatio =
    typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.5) : 1.0;

  // ==========================================================================
  // 1. ORGANIC HORIZON TERRAIN, CURVED LAKE ALEISTER & JAGGED DARKNESS SKIRT
  //    (1 draw call — PlaneGeometry(3800, 3400), inner playable cutout alpha=0)
  // ==========================================================================
  const skirtUniforms = {
    uTime: { value: 0 },
    uDaylight: { value: 0 },
    uHighOrbit: { value: 0 },
    uVoidColor: { value: voidColorUniform },
    uFogDensity: { value: 0.0076 }
  };

  const skirtGeo = new THREE.PlaneGeometry(3800, 3400, 1, 1);
  const skirtMat = new THREE.ShaderMaterial({
    uniforms: skirtUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uDaylight;
      uniform float uHighOrbit;
      uniform vec3 uVoidColor;
      uniform float uFogDensity;

      varying vec3 vWorldPos;

      ${SHARED_GEO_AND_JAGGED_GLSL}

      void main() {
        vec2 p = vWorldPos.xz;

        // 1. Inner cutout: 100% transparent inside playable downtown streets so we NEVER
        //    cover Dillon's red cobblestones, puddles, or streetcars. Transitions smoothly
        //    under the fences/trees/seawall right outside the playable rectangle, with
        //    organic jagged noise so the seam is never a straight line!
        float edgeNoise = (fbm3(p * 0.022 + vec2(6.4, 2.1)) - 0.5) * 14.0;
        float outWest  = smoothstep(-352.0, -378.0, p.x + edgeNoise);
        float outEast  = smoothstep( 352.0,  378.0, p.x + edgeNoise);
        float outNorth = smoothstep(-298.0, -324.0, p.y + edgeNoise);
        float outSouth = smoothstep( 138.0,  154.0, p.y + edgeNoise * 0.35);
        float outsidePlayable = clamp(max(max(outWest, outEast), max(outNorth, outSouth)), 0.0, 1.0);

        // At high orbit, also soften the 4 outer corners of the playable city slightly so
        // downtown melts organically into the surrounding sprawl without a boxy silhouette!
        float cornerDist = length(max(abs(p - vec2(0.0, -80.0)) - vec2(302.0, 182.0), 0.0));
        float cornerSoft = smoothstep(26.0, 72.0, cornerDist + edgeNoise * 1.4) * uHighOrbit * 0.65;
        float alpha = clamp(max(outsidePlayable, cornerSoft), 0.0, 1.0);

        if (alpha < 0.003) discard;

        // 2. Compute curving Lake Aleister shoreline & Leslie Spit peninsula
        float shoreZ = lakeShoreZ(p.x);
        float distFromShore = p.y - shoreZ; // > 0 is water (south), < 0 is land (north)

        // Slender hooked Leslie Spit peninsula jutting SE from (268, 134) -> (382, 212)
        vec2 spitA = vec2(266.0, 134.0);
        vec2 spitB = vec2(378.0, 208.0);
        vec2 pa = p - spitA;
        vec2 ba = spitB - spitA;
        float hSpit = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        float spitDist = length(pa - ba * hSpit) - mix(10.5, 4.8, hSpit);
        // Hook tip curving gently southwest
        float spitHook = length(p - vec2(370.0, 219.0)) - 7.5;
        float onSpit = 1.0 - smoothstep(-2.0, 4.5, min(spitDist, spitHook));

        float isLake = smoothstep(-2.5, 5.5, distFromShore) * (1.0 - onSpit);

        // 3. Outer landmass shading (nocturnal charcoal-indigo with subtle urban fabric,
        //    dark Humber & Don ravines, and faint warm arterial road glow!)
        float landMacro = fbm4(p * 0.0042 + vec2(12.3, 8.7));
        float landMicro = fbm3(p * 0.024 - vec2(5.1, 14.2));

        vec3 nightLandDeep = vec3(0.042, 0.036, 0.068);
        vec3 nightLandWarm = vec3(0.095, 0.070, 0.118);
        vec3 landCol = mix(nightLandDeep, nightLandWarm, smoothstep(0.22, 0.78, landMacro));

        // Subtle nocturnal street-block grid fabric fading organically away from downtown
        float distFromCore = length((p - vec2(0.0, -56.0)) * vec2(0.85, 1.05));
        float suburbanDensity = smoothstep(820.0, 310.0, distFromCore + (landMacro - 0.5) * 260.0);
        vec2 blockUv = abs(fract(p * 0.028 + vec2(0.5)) - 0.5);
        float roadLines = smoothstep(0.055, 0.012, min(blockUv.x, blockUv.y));
        landCol += vec3(0.11, 0.058, 0.042) * roadLines * suburbanDensity * (0.28 + 0.38 * landMicro);

        // Soft warm crimson-indigo bleed right outside downtown fences so downtown flows naturally outward
        float coreBleed = exp(-max(0.0, distFromCore - 260.0) * 0.0062);
        landCol += vec3(0.11, 0.026, 0.044) * coreBleed * (0.55 + 0.45 * landMicro);

        // Radiating arterial road glow veins (Yonge N, Bloor/Danforth E-W, Eglinton E-W, Gardiner/QEW SW, DVP NE)
        float yongeLine   = exp(-abs(p.x - (40.0 + sin(p.y * 0.005) * 14.0)) * 0.095) * step(p.y, -248.0);
        float bloorLine   = exp(-abs(p.y - (-62.0 - max(0.0, p.x - 310.0) * 0.14 - max(0.0, -310.0 - p.x) * 0.07)) * 0.095) * step(300.0, abs(p.x));
        float eglintonLn  = exp(-abs(p.y - (-236.0 - max(0.0, p.x - 310.0) * 0.11)) * 0.09) * step(290.0, abs(p.x));
        float qewLine     = exp(-abs(p.y - (shoreZ - 28.0)) * 0.085) * smoothstep(-290.0, -360.0, p.x);
        float dvpLine     = exp(-abs(p.x - (donRiverX(p.y) - 18.0)) * 0.085) * step(p.y, 95.0) * smoothstep(285.0, 325.0, p.x);
        float arterials   = clamp(yongeLine + bloorLine + eglintonLn + qewLine + dvpLine, 0.0, 1.0);
        landCol += vec3(0.32, 0.16, 0.07) * arterials * (0.35 + 0.45 * uHighOrbit);

        // Dark wooded Humber & Don river ravines cutting naturally through the outer city
        float humberDist = abs(p.x - humberRiverX(p.y));
        float donDist    = abs(p.x - donRiverX(p.y));
        float inRavine = max(
          (1.0 - smoothstep(10.0, 32.0, humberDist)) * step(p.y, shoreZ + 12.0),
          (1.0 - smoothstep(12.0, 36.0, donDist)) * step(p.y, shoreZ + 10.0)
        );
        landCol = mix(landCol, vec3(0.022, 0.026, 0.044), inRavine * 0.78);
        // Thin dark-ink river water thread at center of each ravine
        float inRiver = max(
          (1.0 - smoothstep(2.0, 7.5, humberDist)) * step(p.y, shoreZ + 14.0),
          (1.0 - smoothstep(2.5, 8.5, donDist)) * step(p.y, shoreZ + 12.0)
        );
        landCol = mix(landCol, vec3(0.032, 0.038, 0.072), inRiver * 0.9);

        // Daytime landmass shift
        if (uDaylight > 0.001) {
          vec3 daySuburb = mix(vec3(0.24, 0.27, 0.30), vec3(0.18, 0.32, 0.21), smoothstep(0.35, 0.75, landMacro));
          daySuburb = mix(daySuburb, vec3(0.14, 0.28, 0.16), inRavine * 0.85);
          landCol = mix(landCol, daySuburb, uDaylight);
        }

        // 4. Lake Aleister — dark ink-velvet nocturnal Great Lake with animated moonlight ripples
        float w1 = sin(p.x * 0.042 + p.y * 0.055 + uTime * 0.62);
        float w2 = sin(p.x * -0.068 + p.y * 0.088 - uTime * 0.48);
        float w3 = sin((p.x + p.y) * 0.14 + uTime * 0.85);
        float ripple = 0.5 + 0.25 * w1 + 0.17 * w2 + 0.08 * w3;

        // Shallow harbour sheen -> deep bottomless obsidian basin
        float harbourDepth = smoothstep(0.0, 140.0, max(0.0, distFromShore));
        vec3 nightWater = mix(vec3(0.038, 0.040, 0.084), vec3(0.016, 0.017, 0.038), harbourDepth);

        // Soft animated silver-indigo moonlight shimmer path across Lake Aleister
        float moonBandX = (p.x + 35.0) * 0.0032;
        float moonBand = exp(-(moonBandX * moonBandX)) * smoothstep(10.0, 120.0, distFromShore);
        float moonGlint = smoothstep(0.68, 0.96, ripple) * moonBand * (0.28 + 0.42 * uHighOrbit);
        nightWater += vec3(0.18, 0.22, 0.36) * moonGlint;

        // Subtle warm harbourfront amber light reflection hugging the curving coast
        float shoreReflect = exp(-max(0.0, distFromShore) * 0.036) * smoothstep(760.0, 180.0, abs(p.x));
        nightWater += vec3(0.22, 0.11, 0.055) * shoreReflect * (0.45 + 0.55 * ripple);

        // Whisper-fine antique-gold shoreline surf/edge line (completely wordless!)
        float shoreLine = exp(-abs(distFromShore) * 0.26) * (1.0 - onSpit * 0.65);
        vec3 shoreTint = mix(vec3(0.24, 0.19, 0.14), vec3(0.52, 0.58, 0.62), uDaylight);

        vec3 waterCol = nightWater;
        if (uDaylight > 0.001) {
          vec3 dayWater = mix(vec3(0.16, 0.45, 0.66), vec3(0.09, 0.28, 0.48), harbourDepth);
          dayWater += vec3(0.14, 0.18, 0.22) * smoothstep(0.65, 0.95, ripple);
          waterCol = mix(waterCol, dayWater, uDaylight);
        }

        vec3 surfCol = mix(landCol, waterCol, isLake);
        surfCol += shoreTint * shoreLine * (0.26 + 0.24 * uHighOrbit);

        // 5. Organic Non-Square Jagged Darkness Fade into pure nocturnal void!
        //    Over the vast southern lake, extend visibility gently a touch farther before
        //    dissolving into jagged dark mist so Lake Aleister feels expansive yet boundless.
        float darkMask = organicDarknessMask(p);
        float lakeHorizonMask = organicDarknessMask(vec2(p.x * 0.92, (p.y - 110.0) * 0.88));
        float finalDarkMask = mix(darkMask, lakeHorizonMask, isLake * 0.65);

        vec3 targetVoid = mix(uVoidColor, vec3(0.56, 0.77, 0.92), uDaylight);
        vec3 col = mix(surfCol, targetVoid, finalDarkMask);

        // 6. Match scene exponential fog smoothly so street-level views blend seamlessly
        float camDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist);
        col = mix(col, targetVoid, clamp(fogFactor * (1.0 - uHighOrbit * 0.45), 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
      }
    `
  });

  const groundSkirtMesh = new THREE.Mesh(skirtGeo, skirtMat);
  groundSkirtMesh.name = 'orbital_organic_ground_skirt';
  groundSkirtMesh.rotation.x = -Math.PI / 2;
  groundSkirtMesh.position.set(0, 0.18, -48);
  groundSkirtMesh.renderOrder = 1;
  groundSkirtMesh.frustumCulled = false;
  group.add(groundSkirtMesh);

  // ==========================================================================
  // 2. OUTER-BOUNDS MINOR SILHOUETTE BUILDINGS (3 InstancedMesh batches, 1 mat!)
  //    Strictly outside playable bounds (West Etobicoke, North Midtown/North York,
  //    East Don Valley/East York/Scarborough — NEVER blocking Lake Aleister!)
  // ==========================================================================
  const buildingUniforms = {
    uTime: { value: 0 },
    uDaylight: { value: 0 },
    uHighOrbit: { value: 0 },
    uVoidColor: { value: voidColorUniform },
    uFogDensity: { value: 0.0076 }
  };

  const outerBuildingMat = new THREE.ShaderMaterial({
    uniforms: buildingUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTint;
      varying float vLocalY;

      void main() {
        vec4 localPos = vec4(position, 1.0);
        vLocalY = position.y + 0.5;
        vec3 n = normal;

        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
          n = mat3(instanceMatrix) * n;
        #endif

        #ifdef USE_INSTANCING_COLOR
          vTint = instanceColor;
        #else
          vTint = vec3(0.18, 0.15, 0.24);
        #endif

        vec4 wp = modelMatrix * localPos;
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uDaylight;
      uniform float uHighOrbit;
      uniform vec3 uVoidColor;
      uniform float uFogDensity;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTint;
      varying float vLocalY;

      ${SHARED_GEO_AND_JAGGED_GLSL}

      void main() {
        vec3 n = normalize(vWorldNormal);
        vec2 p = vWorldPos.xz;

        // Subtle moonlight from NW + warm downtown rim bounce from (0, -40)
        vec3 moonDir = normalize(vec3(-0.45, 0.78, 0.42));
        float moonDiff = max(dot(n, moonDir), 0.0);

        vec2 toCore = vec2(0.0, -40.0) - p;
        float coreDist = length(toCore);
        vec3 coreDir = normalize(vec3(toCore.x, 18.0, toCore.y));
        float coreRim = max(dot(n, coreDir), 0.0) * exp(-max(0.0, coreDist - 310.0) * 0.0042);

        float roofLift = smoothstep(0.45, 0.9, n.y);
        float heightGrad = mix(0.68, 1.18, clamp(vLocalY, 0.0, 1.0));

        vec3 nightBase = vTint * heightGrad * (0.58 + 0.48 * moonDiff + 0.22 * roofLift);
        nightBase += vec3(0.18, 0.055, 0.075) * coreRim * 0.85;

        // Crisp procedural nocturnal apartment/office windows on vertical facades
        float wallMask = 1.0 - smoothstep(0.25, 0.65, abs(n.y));
        float sillMask = smoothstep(1.2, 2.6, vWorldPos.y) * (1.0 - smoothstep(0.92, 0.99, vLocalY));
        float horizCoord = abs(n.x) > abs(n.z) ? vWorldPos.z : vWorldPos.x;
        vec2 winGrid = vec2(horizCoord * 0.34, vWorldPos.y * 0.30);
        vec2 winCell = floor(winGrid);
        vec2 winUv = fract(winGrid);
        float pane = step(0.24, winUv.x) * step(winUv.x, 0.76) * step(0.26, winUv.y) * step(winUv.y, 0.76);
        float cellRand = hash21(winCell + floor(p * 0.04) * 19.3);
        float distThin = smoothstep(880.0, 340.0, coreDist);
        float litThresh = mix(0.89, 0.74, distThin);
        float isLit = step(litThresh, cellRand) * pane * wallMask * sillMask;
        float gentleFlicker = 0.86 + 0.14 * sin(uTime * 1.4 + cellRand * 42.0);

        vec3 winCol = mix(
          vec3(1.0, 0.68, 0.32),
          vec3(1.0, 0.87, 0.62),
          fract(cellRand * 17.3)
        );
        // Occasional moody ruby/rose window accent
        if (fract(cellRand * 53.7) > 0.88) {
          winCol = vec3(0.90, 0.34, 0.42);
        }

        vec3 nightCol = nightBase + winCol * isLit * gentleFlicker * (0.72 + 0.40 * uHighOrbit) * (1.0 - uDaylight);

        // Daylight skyline appearance
        vec3 col = nightCol;
        if (uDaylight > 0.001) {
          vec3 dayTint = mix(vec3(0.36, 0.38, 0.42), vec3(0.50, 0.47, 0.44), fract(vTint.r * 9.0));
          vec3 dayCol = dayTint * (0.62 + 0.48 * moonDiff + 0.15 * roofLift) * heightGrad;
          col = mix(col, dayCol, uDaylight);
        }

        // Exact-match organic jagged darkness fade into uVoidColor
        float darkMask = organicDarknessMask(p);
        vec3 targetVoid = mix(uVoidColor, vec3(0.56, 0.77, 0.92), uDaylight);
        col = mix(col, targetVoid, smoothstep(0.10, 0.96, darkMask));

        // Exponential distance fog (softens naturally during high orbit)
        float camDist = length(cameraPosition - vWorldPos);
        float effFog = uFogDensity * mix(1.0, 0.32, uHighOrbit);
        float fogFactor = 1.0 - exp(-effFog * effFog * camDist * camDist);
        col = mix(col, targetVoid, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  interface OuterBuildingSpec {
    x: number;
    z: number;
    w: number;
    d: number;
    h: number;
    rotY: number;
    tint: THREE.Color;
    kind: 'low' | 'mid';
    spireKind?: 'gable' | 'spire' | 'stack';
  }

  const lowRiseSpecs: OuterBuildingSpec[] = [];
  const midRiseSpecs: OuterBuildingSpec[] = [];
  const placedFootprints: { x: number; z: number; r: number }[] = [];

  const isInsidePlayableOrRestricted = (x: number, z: number, pad: number): boolean => {
    // Strictly outside the fenced downtown city bounds + border trees/cliffs/viaduct!
    if (x > -378 - pad && x < 378 + pad && z > -318 - pad && z < 162 + pad) {
      return true;
    }
    // Never place buildings in or right on Lake Aleister!
    if (z > lakeShoreZ(x) - 18 - pad) {
      return true;
    }
    // Keep natural dark Humber & Don river ravines open
    if (Math.abs(x - humberRiverX(z)) < 18 + pad) return true;
    if (Math.abs(x - donRiverX(z)) < 20 + pad) return true;
    // Keep major radiating arterial roadways uncluttered so light ribbons flow cleanly
    if (z < -250 && Math.abs(x - (40 + Math.sin(z * 0.005) * 14)) < 9 + pad) return true;
    if (Math.abs(x) > 310) {
      const bloorZ = -62 - Math.max(0, x - 310) * 0.14 - Math.max(0, -310 - x) * 0.07;
      if (Math.abs(z - bloorZ) < 9 + pad) return true;
      const eglZ = -236 - Math.max(0, x - 310) * 0.11;
      if (Math.abs(z - eglZ) < 9 + pad) return true;
    }
    return false;
  };

  const overlapsPlaced = (x: number, z: number, r: number): boolean => {
    for (let i = 0; i < placedFootprints.length; i++) {
      const o = placedFootprints[i];
      const dx = x - o.x;
      const dz = z - o.z;
      const minD = r + o.r;
      if (dx * dx + dz * dz < minD * minD) return true;
    }
    return false;
  };

  const nocturnalPalette = [
    0x1c1726, // nocturnal obsidian slate
    0x241a28, // bruised plum-brick
    0x191a29, // midnight indigo stone
    0x271d22, // weathered dark brick
    0x1f1d2c, // shadowy limestone
    0x151420  // deep charcoal monolith
  ];

  const tryAddBuilding = (
    x: number,
    z: number,
    w: number,
    d: number,
    h: number,
    rotY: number,
    kind: 'low' | 'mid'
  ): boolean => {
    const reach = estimateOrganicReachJS(x, z);
    const distFromCenter = Math.hypot(x, z + 48);
    // Thin out naturally toward the organic jagged outer edge
    if (distFromCenter > reach * 0.92) return false;
    const edgeT = smoothstepJS(reach * 0.56, reach * 0.92, distFromCenter);
    if (rand() < edgeT * 0.62) return false;

    const radius = Math.hypot(w, d) * 0.52 + 2.2;
    if (isInsidePlayableOrRestricted(x, z, radius * 0.55)) return false;
    if (overlapsPlaced(x, z, radius)) return false;

    // Taper heights subtly farther from downtown so downtown remains the towering hero
    const distScale = 1 - edgeT * 0.42;
    const finalH = Math.max(4.5, h * distScale);

    const baseHex = nocturnalPalette[Math.floor(rand() * nocturnalPalette.length)];
    const tint = new THREE.Color(baseHex);
    tint.multiplyScalar(0.82 + rand() * 0.36);

    let spireKind: 'gable' | 'spire' | 'stack' | undefined;
    const spRoll = rand();
    if (kind === 'low' && spRoll < 0.16) {
      spireKind = spRoll < 0.05 ? 'spire' : spRoll < 0.11 ? 'gable' : 'stack';
    } else if (kind === 'mid' && spRoll < 0.18) {
      spireKind = spRoll < 0.08 ? 'spire' : 'gable';
    }

    const spec: OuterBuildingSpec = { x, z, w, d, h: finalH, rotY, tint, kind, spireKind };
    if (kind === 'low') lowRiseSpecs.push(spec);
    else midRiseSpecs.push(spec);
    placedFootprints.push({ x, z, r: radius });
    return true;
  };

  // 2a. Iconic outer-Toronto secondary mid-rise clusters (Yonge-Eglinton, Yonge-Sheppard,
  //     Humber Bay Shores, Bloor West/Islington, Danforth/East York, Junction/St. Clair West)
  const midRiseNodes: { cx: number; cz: number; rx: number; rz: number; count: number; minH: number; maxH: number }[] = [
    // Yonge & Eglinton / Midtown North spine
    { cx: 48, cz: -365, rx: 95, rz: 85, count: 34, minH: 18, maxH: 36 },
    // Yonge & Sheppard / North York Centre farther north
    { cx: 36, cz: -560, rx: 105, rz: 95, count: 24, minH: 16, maxH: 30 },
    // Humber Bay Shores / Mimico southwest waterfront cluster
    { cx: -435, cz: 105, rx: 95, rz: 75, count: 26, minH: 16, maxH: 32 },
    // Bloor West / High Park North / Islington
    { cx: -485, cz: -78, rx: 135, rz: 95, count: 28, minH: 14, maxH: 28 },
    // Danforth East / East York / Thorncliffe
    { cx: 480, cz: -95, rx: 130, rz: 105, count: 28, minH: 14, maxH: 29 },
    // Scarborough Bluffs / Kingston Rd east cluster
    { cx: 645, cz: -140, rx: 110, rz: 95, count: 16, minH: 13, maxH: 25 },
    // St. Clair West / Forest Hill North / Vaughan ridge
    { cx: -275, cz: -380, rx: 130, rz: 95, count: 22, minH: 13, maxH: 24 },
    // Leaside / Eglinton East
    { cx: 295, cz: -385, rx: 120, rz: 95, count: 20, minH: 13, maxH: 24 }
  ];

  for (const node of midRiseNodes) {
    let placed = 0;
    let guard = 0;
    while (placed < node.count && guard < node.count * 12) {
      guard++;
      const ang = rand() * Math.PI * 2;
      const rad = Math.sqrt(rand());
      const bx = node.cx + Math.cos(ang) * node.rx * rad;
      const bz = node.cz + Math.sin(ang) * node.rz * rad;
      const w = 11 + rand() * 13;
      const d = 9 + rand() * 11;
      const h = node.minH + rand() * (node.maxH - node.minH);
      // Slight street alignment variation along curving coasts vs orthogonal grid
      const rotY = bx < -360 && bz > 40 ? -0.32 + (rand() - 0.5) * 0.2 : (rand() < 0.25 ? (rand() - 0.5) * 0.16 : 0);
      if (tryAddBuilding(bx, bz, w, d, h, rotY, 'mid')) {
        placed++;
      }
    }
  }

  // 2b. Surrounding low-rise residential/commercial blocks framing West, North & East
  //     Immediate ring right past the fences (visible even from street level near the edges!)
  const ringSectors: { minX: number; maxX: number; minZ: number; maxZ: number; target: number }[] = [
    // Immediate West (just past High Park fence & woods, x = -358..-540)
    { minX: -540, maxX: -356, minZ: -290, maxZ: 195, target: 82 },
    // Outer West (Etobicoke / Mimico / Rexdale, x = -860..-520)
    { minX: -860, maxX: -520, minZ: -440, maxZ: 310, target: 68 },
    // Immediate North (just past Escarpment, z = -288..-445)
    { minX: -480, maxX: 480, minZ: -445, maxZ: -288, target: 96 },
    // Outer North (North York / Vaughan ridges, z = -760..-440)
    { minX: -660, maxX: 640, minZ: -760, maxZ: -440, target: 68 },
    // Immediate East (just past Eastern Viaduct & Bluffs pines, x = 350..540)
    { minX: 350, maxX: 540, minZ: -290, maxZ: 120, target: 76 },
    // Outer East (East York / Scarborough, x = 520..880)
    { minX: 520, maxX: 880, minZ: -460, maxZ: 70, target: 64 }
  ];

  for (const sec of ringSectors) {
    let placed = 0;
    let guard = 0;
    while (placed < sec.target && guard < sec.target * 14) {
      guard++;
      const bx = sec.minX + rand() * (sec.maxX - sec.minX);
      const bz = sec.minZ + rand() * (sec.maxZ - sec.minZ);
      const w = 9 + rand() * 14;
      const d = 8 + rand() * 12;
      const h = 5.5 + rand() * 9.5;
      const nearCoast = Math.abs(bz - lakeShoreZ(bx)) < 90;
      const rotY = nearCoast
        ? (bx < -310 ? -0.34 : 0.22) + (rand() - 0.5) * 0.14
        : rand() < 0.22
          ? (rand() - 0.5) * 0.22
          : 0;
      if (tryAddBuilding(bx, bz, w, d, h, rotY, 'low')) {
        placed++;
      }
    }
  }

  // Build the 3 InstancedMesh batches sharing outerBuildingMat
  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const spireConeGeo = new THREE.CylinderGeometry(0.12, 0.72, 1, 4);
  spireConeGeo.rotateY(Math.PI * 0.25);

  const dummy = new THREE.Object3D();

  const lowRiseInst = new THREE.InstancedMesh(unitBoxGeo, outerBuildingMat, Math.max(1, lowRiseSpecs.length));
  lowRiseInst.name = 'outer_city_lowrise';
  lowRiseInst.frustumCulled = false;

  const midRiseInst = new THREE.InstancedMesh(unitBoxGeo, outerBuildingMat, Math.max(1, midRiseSpecs.length));
  midRiseInst.name = 'outer_city_midrise';
  midRiseInst.frustumCulled = false;

  const roofAccentSpecs: { x: number; y: number; z: number; sx: number; sy: number; sz: number; rotY: number; tint: THREE.Color }[] = [];

  lowRiseSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.h * 0.5, b.z);
    dummy.rotation.set(0, b.rotY, 0);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    lowRiseInst.setMatrixAt(i, dummy.matrix);
    lowRiseInst.setColorAt(i, b.tint);

    if (b.spireKind) {
      if (b.spireKind === 'spire') {
        const sh = 6.5 + (i % 5) * 1.4;
        roofAccentSpecs.push({ x: b.x, y: b.h + sh * 0.5, z: b.z, sx: b.w * 0.42, sy: sh, sz: b.d * 0.42, rotY: b.rotY, tint: b.tint });
      } else if (b.spireKind === 'stack') {
        const sh = 7.0 + (i % 4) * 1.6;
        roofAccentSpecs.push({ x: b.x + b.w * 0.2, y: b.h + sh * 0.5, z: b.z, sx: 2.2, sy: sh, sz: 2.2, rotY: b.rotY, tint: b.tint });
      } else {
        const sh = 3.2 + (i % 3) * 0.9;
        roofAccentSpecs.push({ x: b.x, y: b.h + sh * 0.5, z: b.z, sx: b.w * 0.92, sy: sh, sz: b.d * 0.92, rotY: b.rotY, tint: b.tint });
      }
    }
  });
  lowRiseInst.instanceMatrix.needsUpdate = true;
  if (lowRiseInst.instanceColor) lowRiseInst.instanceColor.needsUpdate = true;
  lowRiseInst.computeBoundingSphere();

  midRiseSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.h * 0.5, b.z);
    dummy.rotation.set(0, b.rotY, 0);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    midRiseInst.setMatrixAt(i, dummy.matrix);
    midRiseInst.setColorAt(i, b.tint);

    if (b.spireKind) {
      const sh = b.spireKind === 'spire' ? 8.5 + (i % 4) * 2.0 : 4.2 + (i % 3) * 1.1;
      const sc = b.spireKind === 'spire' ? 0.38 : 0.78;
      roofAccentSpecs.push({ x: b.x, y: b.h + sh * 0.5, z: b.z, sx: b.w * sc, sy: sh, sz: b.d * sc, rotY: b.rotY, tint: b.tint });
    }
  });
  midRiseInst.instanceMatrix.needsUpdate = true;
  if (midRiseInst.instanceColor) midRiseInst.instanceColor.needsUpdate = true;
  midRiseInst.computeBoundingSphere();

  const roofAccentInst = new THREE.InstancedMesh(spireConeGeo, outerBuildingMat, Math.max(1, roofAccentSpecs.length));
  roofAccentInst.name = 'outer_city_roof_accents';
  roofAccentInst.frustumCulled = false;
  roofAccentSpecs.forEach((r, i) => {
    dummy.position.set(r.x, r.y, r.z);
    dummy.rotation.set(0, r.rotY, 0);
    dummy.scale.set(r.sx, r.sy, r.sz);
    dummy.updateMatrix();
    roofAccentInst.setMatrixAt(i, dummy.matrix);
    roofAccentInst.setColorAt(i, r.tint);
  });
  roofAccentInst.instanceMatrix.needsUpdate = true;
  if (roofAccentInst.instanceColor) roofAccentInst.instanceColor.needsUpdate = true;
  roofAccentInst.computeBoundingSphere();

  group.add(lowRiseInst, midRiseInst, roofAccentInst);

  // ==========================================================================
  // 3. TWINKLING OUTER CITY LIGHTS & RADIATING ARTERIAL HIGHWAY RIBBONS
  //    (1 single THREE.Points draw call!)
  // ==========================================================================
  const lightPositions: number[] = [];
  const lightColors: number[] = [];
  const lightSizes: number[] = [];
  const lightPhases: number[] = [];
  const lightKinds: number[] = []; // 0 = streetlamp/window twinkle, 1 = pulsing crimson beacon

  const pushLight = (
    x: number,
    y: number,
    z: number,
    r: number,
    g: number,
    b: number,
    size: number,
    kind = 0
  ): void => {
    lightPositions.push(x, y, z);
    lightColors.push(r, g, b);
    lightSizes.push(size);
    lightPhases.push(rand() * Math.PI * 2);
    lightKinds.push(kind);
  };

  // 3a. Radiating arterial streetlamp ribbons (Yonge N, Avenue/Allen NW, Bloor/Dundas W,
  //     Gardiner/QEW SW hugging Humber Bay, Eglinton E/W, Danforth/Kingston E, DVP NE!)
  const addArterialRibbon = (
    steps: number,
    fn: (t: number) => [number, number],
    jitter = 3.2,
    sizeBase = 6.2
  ) => {
    for (let i = 0; i < steps; i++) {
      const t = i / Math.max(1, steps - 1);
      const [rx, rz] = fn(t);
      const jx = rx + (rand() - 0.5) * jitter;
      const jz = rz + (rand() - 0.5) * jitter;
      if (jz > lakeShoreZ(jx) - 4) continue;
      // Alternating warm sodium-amber & pale gold streetlamps
      const warm = rand() < 0.72;
      const br = (1 - t * 0.42) * (0.78 + rand() * 0.25);
      pushLight(
        jx,
        3.2 + rand() * 2.2,
        jz,
        (warm ? 1.0 : 0.98) * br,
        (warm ? 0.64 : 0.84) * br,
        (warm ? 0.28 : 0.58) * br,
        sizeBase * (1 - t * 0.28)
      );
    }
  };

  // Yonge Street North corridor
  addArterialRibbon(56, (t) => [40 + Math.sin(t * 2.4) * 14, -276 - t * 650], 4.0, 6.6);
  // Spadina / Allen Rd Northwest corridor
  addArterialRibbon(44, (t) => [-64 - t * 195 + Math.sin(t * 3.1) * 12, -276 - t * 560], 4.5, 5.8);
  // Bloor / Dundas West corridor
  addArterialRibbon(52, (t) => [-344 - t * 620, -62 - t * 55 + Math.sin(t * 3.0) * 14], 4.2, 6.5);
  // Gardiner / QEW Southwest curving along Humber Bay & Mississauga
  addArterialRibbon(58, (t) => {
    const x = -336 - t * 650;
    return [x, lakeShoreZ(x) - 24 - t * 18];
  }, 4.5, 7.0);
  // Eglinton West corridor
  addArterialRibbon(42, (t) => [-344 - t * 520, -236 + Math.sin(t * 2.6) * 12], 4.2, 5.8);
  // Eglinton East corridor
  addArterialRibbon(44, (t) => [342 + t * 560, -236 - t * 64 + Math.sin(t * 2.5) * 12], 4.2, 5.8);
  // Danforth / Kingston Rd East corridor sweeping ENE
  addArterialRibbon(54, (t) => [342 + t * 630, -62 - t * 92 + Math.sin(t * 2.8) * 14], 4.2, 6.5);
  // Don Valley Parkway (DVP) winding NNE along the eastern ravine
  addArterialRibbon(48, (t) => {
    const z = 78 - t * 840;
    return [donRiverX(z) - 18, z];
  }, 3.6, 6.4);
  // Lawrence / Sheppard cross-avenues farther north
  addArterialRibbon(44, (t) => [-540 + t * 1080, -455 + Math.sin(t * 4.0) * 14], 5.0, 5.2);
  addArterialRibbon(36, (t) => [-460 + t * 920, -615 + Math.sin(t * 3.5) * 14], 5.0, 4.8);

  // 3b. Neighborhood ambient streetlights & window clusters around placed outer buildings
  for (let i = 0; i < lowRiseSpecs.length; i++) {
    const b = lowRiseSpecs[i];
    if (rand() < 0.76) {
      const amber = rand() < 0.68;
      pushLight(
        b.x + (rand() - 0.5) * b.w * 0.9,
        b.h * (0.45 + rand() * 0.52),
        b.z + (rand() - 0.5) * b.d * 0.9,
        amber ? 1.0 : 0.96,
        amber ? 0.66 : 0.85,
        amber ? 0.30 : 0.62,
        4.2 + rand() * 2.8
      );
    }
  }
  for (let i = 0; i < midRiseSpecs.length; i++) {
    const b = midRiseSpecs[i];
    for (let k = 0; k < 2; k++) {
      pushLight(
        b.x + (rand() - 0.5) * b.w * 0.75,
        b.h * (0.35 + k * 0.38 + rand() * 0.18),
        b.z + (rand() - 0.5) * b.d * 0.75,
        1.0,
        0.78 + rand() * 0.14,
        0.44 + rand() * 0.22,
        5.0 + rand() * 2.8
      );
    }
    // Select tallest outer-node towers get subtle pulsing crimson aircraft warning beacons!
    if (b.h > 24 && i % 7 === 0) {
      pushLight(b.x, b.h + 2.2, b.z, 1.0, 0.16, 0.22, 8.2, 1);
    }
  }

  // 3c. Scattered fine residential suburb twinkle dots filling organic pockets out to the jagged fade
  for (let i = 0; i < 420; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 365 + Math.pow(rand(), 0.72) * 660;
    const lx = Math.cos(ang) * rad;
    const lz = -48 + Math.sin(ang) * rad * 0.85;
    if (lx > -368 && lx < 368 && lz > -308 && lz < 154) continue;
    if (lz > lakeShoreZ(lx) - 8) continue;
    if (Math.abs(lx - humberRiverX(lz)) < 16 || Math.abs(lx - donRiverX(lz)) < 18) continue;
    const warm = rand() < 0.75;
    pushLight(
      lx,
      2.5 + rand() * 5.0,
      lz,
      warm ? 0.96 : 0.92,
      warm ? 0.62 : 0.80,
      warm ? 0.28 : 0.62,
      3.5 + rand() * 2.8
    );
  }

  // 3d. Leslie Spit tip lighthouse & 2 distant shoreline harbour navigation glints
  pushLight(376, 8.0, 214, 1.0, 0.28, 0.24, 9.2, 1); // Leslie Spit crimson beacon
  pushLight(-468, 6.0, lakeShoreZ(-468) - 4, 1.0, 0.78, 0.42, 7.6, 0); // Humber Bay marina lamp
  pushLight(540, 6.0, lakeShoreZ(540) - 4, 1.0, 0.76, 0.40, 7.6, 0); // Bluffs eastern marker

  const lightCount = lightPositions.length / 3;
  const lightsGeo = new THREE.BufferGeometry();
  lightsGeo.setAttribute('position', new THREE.Float32BufferAttribute(lightPositions, 3));
  lightsGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(lightColors, 3));
  lightsGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(lightSizes, 1));
  lightsGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(lightPhases, 1));
  lightsGeo.setAttribute('aKind', new THREE.Float32BufferAttribute(lightKinds, 1));

  const lightsUniforms = {
    uTime: { value: 0 },
    uDaylight: { value: 0 },
    uHighOrbit: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uFogDensity: { value: 0.0076 }
  };

  const lightsMat = new THREE.ShaderMaterial({
    uniforms: lightsUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      attribute float aKind;

      uniform float uTime;
      uniform float uDaylight;
      uniform float uHighOrbit;
      uniform float uPixelRatio;
      uniform float uFogDensity;

      varying vec3 vColor;
      varying float vAlpha;

      ${SHARED_GEO_AND_JAGGED_GLSL}

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(-mvPosition.z, 20.0);
        float scaleBoost = mix(0.85, 1.42, uHighOrbit);
        gl_PointSize = clamp(aSize * scaleBoost * uPixelRatio * (320.0 / dist), 1.4, 20.0);

        // Organic twinkling for city lights, slow crisp pulse for crimson radio beacons
        float beaconWave = 0.5 + 0.5 * sin(uTime * 2.1 + aPhase);
        float twinkle = aKind > 0.5
          ? (0.28 + 0.72 * beaconWave * beaconWave * beaconWave)
          : (0.76 + 0.24 * sin(uTime * 1.9 + aPhase) * cos(uTime * 0.85 + aPhase * 1.7));

        float darkMask = organicDarknessMask(wp.xz);
        float jaggedKeep = 1.0 - smoothstep(0.22, 0.96, darkMask);

        float camDist = length(cameraPosition - wp.xyz);
        float effFog = uFogDensity * mix(0.75, 0.16, uHighOrbit);
        float fogKeep = exp(-effFog * effFog * camDist * camDist);

        vColor = aColor;
        vAlpha = twinkle * jaggedKeep * fogKeep * (1.0 - uDaylight * 0.92) * mix(0.68, 0.96, uHighOrbit);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        if (vAlpha < 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d2 = dot(uv, uv);
        if (d2 > 0.25) discard;
        float halo = exp(-d2 * 16.0) * 0.58 + exp(-d2 * 64.0) * 0.72;
        gl_FragColor = vec4(vColor * halo, vAlpha * halo);
      }
    `
  });

  const cityLightsPoints = new THREE.Points(lightsGeo, lightsMat);
  cityLightsPoints.name = 'outer_city_twinkling_lights';
  cityLightsPoints.frustumCulled = false;
  cityLightsPoints.renderOrder = 3;
  group.add(cityLightsPoints);

  // ==========================================================================
  // 4. HIGH-ALTITUDE MOONLIT CLOUD/MIST RIBBONS (1 draw call, hidden at street!)
  //    Camera dives right through this translucent cloud deck during Stage 2!
  // ==========================================================================
  const cloudUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uDaylight: { value: 0 }
  };

  const cloudGeo = new THREE.PlaneGeometry(2900, 2500, 1, 1);
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: cloudUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      uniform float uDaylight;

      varying vec3 vWorldPos;

      ${SHARED_GEO_AND_JAGGED_GLSL}

      void main() {
        if (uOpacity < 0.005) discard;
        vec2 p = vWorldPos.xz;
        vec2 drift1 = vec2(uTime * 11.5, -uTime * 4.2);
        vec2 drift2 = vec2(uTime * 6.8, uTime * 3.1);

        // Stretched atmospheric wispy high-altitude nocturnal cloud ribbons
        vec2 stretchP = vec2(p.x * 0.00145, p.y * 0.0029);
        float c1 = fbm4(stretchP + drift1 * 0.0012);
        float c2 = fbm3(stretchP * 1.9 - drift2 * 0.0014 + vec2(8.2, 4.7));
        float wisp = smoothstep(0.38, 0.78, c1 * 0.68 + c2 * 0.32);

        // Part the clouds softly right over downtown so the glowing core shines through!
        float distCore = length((p - vec2(-18.0, 8.0)) * vec2(0.85, 1.05));
        float centralBreak = smoothstep(70.0, 320.0, distCore);
        float outerFade = 1.0 - smoothstep(680.0, 1180.0, length(p));

        float a = wisp * mix(0.22, 1.0, centralBreak) * outerFade * uOpacity;
        if (a < 0.004) discard;

        // Soft moonlit indigo-violet clouds catching faint warm crimson underglow near downtown
        vec3 nightCloud = mix(vec3(0.11, 0.10, 0.21), vec3(0.24, 0.23, 0.39), c2);
        float underGlow = exp(-distCore * 0.0045);
        nightCloud += vec3(0.22, 0.075, 0.095) * underGlow * 0.65;
        vec3 dayCloud = vec3(0.86, 0.90, 0.96);

        gl_FragColor = vec4(mix(nightCloud, dayCloud, uDaylight), a);
      }
    `
  });

  const highCloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
  highCloudMesh.name = 'orbital_high_cloud_ribbons';
  highCloudMesh.rotation.x = -Math.PI / 2;
  highCloudMesh.position.set(0, 148, -40);
  highCloudMesh.renderOrder = 4;
  highCloudMesh.frustumCulled = false;
  highCloudMesh.visible = false;
  group.add(highCloudMesh);

  // Keep group visible during gameplay so outer-bounds silhouette buildings & curved
  // Lake Aleister are visibly present beyond the city fences!
  group.visible = true;

  return {
    group,
    stats: {
      outerBuildingCount: lowRiseSpecs.length + midRiseSpecs.length + roofAccentSpecs.length,
      cityLightCount: lightCount,
      drawCallsAtOrbit: 6,
      drawCallsAtStreet: 5
    },
    update(camZoom: number, daylight: number, time: number, options?: OrbitalLakeUpdateOptions & { playerX?: number; playerZ?: number }) {
      const highOrbit = THREE.MathUtils.clamp((camZoom - 58) / 180, 0, 1);
      // Huge Firefox win: at street level inside downtown (far beyond fog range of outer ±378 / -318 / +138 skirt),
      // skip rendering the 3800x3400 transparent fbm3+discard groundSkirtMesh and outer orbital horizon rings!
      const px = options?.playerX ?? 0;
      const pz = options?.playerZ ?? 0;
      const deepInteriorDowntown =
        camZoom < 52 && Math.abs(px) < 215 && pz > -175 && pz < 55;
      if (deepInteriorDowntown) {
        group.visible = false;
        return;
      }
      group.visible = true;
      const fogDensity = options?.fogDensity ?? 0.0076;
      if (options?.voidColor) {
        voidColorUniform.copy(options.voidColor);
      } else {
        voidColorUniform.setHex(highOrbit > 0.01 ? 0x06050c : 0x131122);
      }

      // Gently lift the skirt plane a tiny fraction at high altitude to eliminate
      // any possibility of depth-buffer z-fighting against y=0 groundMesh
      groundSkirtMesh.position.y = THREE.MathUtils.lerp(0.18, 0.48, highOrbit);

      skirtUniforms.uTime.value = time;
      skirtUniforms.uDaylight.value = daylight;
      skirtUniforms.uHighOrbit.value = highOrbit;
      skirtUniforms.uFogDensity.value = fogDensity;

      buildingUniforms.uTime.value = time;
      buildingUniforms.uDaylight.value = daylight;
      buildingUniforms.uHighOrbit.value = highOrbit;
      buildingUniforms.uFogDensity.value = fogDensity;

      lightsUniforms.uTime.value = time;
      lightsUniforms.uDaylight.value = daylight;
      lightsUniforms.uHighOrbit.value = highOrbit;
      lightsUniforms.uFogDensity.value = fogDensity;

      // High-altitude drifting cloud ribbons: visible only above camZoom 72,
      // peaking softly during Stage 1 & Stage 2 atmospheric dive (kept lush on Firefox too!)
      if (camZoom > 72) {
        const altIn = THREE.MathUtils.clamp((camZoom - 72) / 95, 0, 1);
        // Gentle mist kiss around camZoom 155 as the camera passes right through y=148
        const ptDiff = (camZoom - 155) / 65;
        const passThroughBoost = Math.exp(-(ptDiff * ptDiff)) * 0.12;
        cloudUniforms.uTime.value = time;
        cloudUniforms.uDaylight.value = daylight;
        cloudUniforms.uOpacity.value = Math.min(0.46, altIn * 0.34 + passThroughBoost);
        highCloudMesh.visible = true;
      } else {
        cloudUniforms.uOpacity.value = 0;
        highCloudMesh.visible = false;
      }

      // Keep outer skyline spires/gables crisp whenever the orbital horizon is in view
      roofAccentInst.visible = true;
    },
    dispose() {
      // Three.js releases instance matrix and color buffers on the mesh's dispose event.
      lowRiseInst.dispose();
      midRiseInst.dispose();
      roofAccentInst.dispose();
      skirtGeo.dispose();
      skirtMat.dispose();
      unitBoxGeo.dispose();
      spireConeGeo.dispose();
      outerBuildingMat.dispose();
      lightsGeo.dispose();
      lightsMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
    }
  };
}
