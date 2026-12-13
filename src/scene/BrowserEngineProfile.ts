import type { BrowserEngineMode, ResolvedBrowserEngine } from '../types/game';

export type { BrowserEngineMode, ResolvedBrowserEngine };

export const BROWSER_ENGINE_MODES: readonly BrowserEngineMode[] = [
  'auto',
  'chromium',
  'firefox',
  'webkit',
  'electron'
] as const;

export function isBrowserEngineMode(value: unknown): value is BrowserEngineMode {
  return (
    value === 'auto' ||
    value === 'chromium' ||
    value === 'firefox' ||
    value === 'webkit' ||
    value === 'electron'
  );
}

/**
 * Detects the active browser / desktop runtime engine.
 * Order: Electron -> Firefox -> Chromium (Chrome/Edge/Brave/Opera) -> WebKit (Safari) -> fallback 'chromium'.
 */
export function detectBrowserEngine(): ResolvedBrowserEngine {
  const g = typeof globalThis !== 'undefined' ? (globalThis as Record<string, unknown>) : undefined;
  const proc = (g?.process ?? undefined) as { versions?: { electron?: string } } | undefined;
  if (proc?.versions?.electron) {
    return 'electron';
  }
  if (typeof window !== 'undefined') {
    const win = window as unknown as {
      process?: { versions?: { electron?: string } };
      toronnoDesktop?: { isElectron?: boolean };
    };
    if (win.toronnoDesktop?.isElectron || win.process?.versions?.electron) {
      return 'electron';
    }
  }

  const ua = typeof navigator !== 'undefined' && typeof navigator.userAgent === 'string' ? navigator.userAgent : '';
  if (/Electron\//i.test(ua)) {
    return 'electron';
  }
  if (/Firefox\//i.test(ua) || /Gecko\/\d+.*Firefox/i.test(ua)) {
    return 'firefox';
  }
  if (/(Chrome|Chromium|Edg|OPR|Brave)\//i.test(ua)) {
    return 'chromium';
  }
  if (/Safari\//i.test(ua) || /AppleWebKit\//i.test(ua)) {
    return 'webkit';
  }
  return 'chromium';
}

export interface EnginePerfProfile {
  engine: ResolvedBrowserEngine;
  label: string;
  summary: string;
  /** Maximum devicePixelRatio cap (prevents 4x Retina fragment overdraw on Chrome/ANGLE Metal) */
  pixelRatioCap: number;
  /** Minimum DPR floor for Adaptive Dynamic Resolution Scaling when frame time spikes */
  minPixelRatio: number;
  /** WebGL context antialias preference (disabled on Firefox, Retina >=2x & lowPerf to avoid MSAA resolve stalls) */
  antialias: boolean;
  powerPreference: WebGLPowerPreference;
  /** Distance-cull enterable houses, parlours, and outer district GLBs (meters) */
  houseCullDist: number;
  /** Distance-cull streetlamps, trees, floor candles, pier torches, and benches (meters) */
  decorCullDist: number;
  /** Strict distance-cull radius for alley cats & scurrying mice (meters, <= 68m) */
  critterCullDist: number;
  /** Ambient update cadence in Hz for crows, critters, ambient mixers, flames, and motes */
  ambientHz: number;
  /** Texture anisotropy ceiling (1 = fastest on Firefox, 2 = balanced Chrome/WebKit, 4 = Electron) */
  maxTextureAnisotropy: number;
  /** Real-time shadow map pass toggle (false keeps frame time well under 16.6ms across all browsers) */
  shadowsEnabled: boolean;
  /** Distance-cull the 28 outer parlours & neighbourhood houses + lazy-load GLBs on approach */
  cullExtraHouses: boolean;
  /** Hover triangle-raycast throttle in ms (0 disables hover raycast to eliminate mouse-move stutter) */
  hoverRaycastMs: number;
  /** Floating world label projection Hz while camera/player is moving */
  overlayActiveHz: number;
  /** Floating world label projection Hz while idle */
  overlayIdleHz: number;
  /** Frame-delta smoothing factor (1.0 = raw dt, lower smooths GC micro-hitches) */
  dtSmoothing: number;
  /** Maximum RedLiquidShader uQuality tier (0 = fast 1-wave, 1 = balanced 3-wave, 2 = full 4-wave) */
  liquidShaderQualityCap: 0 | 1 | 2;
}

const BASE_PROFILES: Record<ResolvedBrowserEngine, EnginePerfProfile> = {
  chromium: {
    engine: 'chromium',
    label: 'Chrome / Chromium (ANGLE)',
    summary: 'Retina DPR cap 1.25x, 60Hz lockstep labels, 112m house culling, fast liquid shader.',
    pixelRatioCap: 1.25,
    minPixelRatio: 0.78,
    antialias: true,
    powerPreference: 'high-performance',
    houseCullDist: 112,
    decorCullDist: 98,
    critterCullDist: 52,
    ambientHz: 24,
    maxTextureAnisotropy: 2,
    shadowsEnabled: false,
    cullExtraHouses: true,
    hoverRaycastMs: 280,
    overlayActiveHz: 60,
    overlayIdleHz: 12,
    dtSmoothing: 0.72,
    liquidShaderQualityCap: 0
  },
  firefox: {
    engine: 'firefox',
    label: 'Firefox / Gecko (Crisp & IPC-Lean)',
    summary: '1.25x DPR cap, 2x aniso, 24Hz ambient, 60Hz lockstep labels, fast glossy liquid shader.',
    pixelRatioCap: 1.25,
    minPixelRatio: 1.0,
    antialias: true,
    powerPreference: 'high-performance',
    houseCullDist: 108,
    decorCullDist: 94,
    critterCullDist: 48,
    ambientHz: 24,
    maxTextureAnisotropy: 2,
    shadowsEnabled: false,
    cullExtraHouses: true,
    hoverRaycastMs: 0,
    overlayActiveHz: 60,
    overlayIdleHz: 12,
    dtSmoothing: 0.42,
    liquidShaderQualityCap: 0
  },
  webkit: {
    engine: 'webkit',
    label: 'Safari / WebKit (Metal)',
    summary: '1.35x DPR cap, 24Hz ambient pacing, 60Hz lockstep labels, 118m house culling, 2x anisotropy.',
    pixelRatioCap: 1.35,
    minPixelRatio: 0.8,
    antialias: true,
    powerPreference: 'high-performance',
    houseCullDist: 118,
    decorCullDist: 102,
    critterCullDist: 56,
    ambientHz: 24,
    maxTextureAnisotropy: 2,
    shadowsEnabled: false,
    cullExtraHouses: true,
    hoverRaycastMs: 240,
    overlayActiveHz: 60,
    overlayIdleHz: 12,
    dtSmoothing: 0.78,
    liquidShaderQualityCap: 0
  },
  electron: {
    engine: 'electron',
    label: 'Electron Desktop (Native GPU)',
    summary: '1.5x DPR cap, 45Hz ambient, 60Hz lockstep labels, 138m house culling, 4x anisotropy.',
    pixelRatioCap: 1.5,
    minPixelRatio: 0.9,
    antialias: true,
    powerPreference: 'high-performance',
    houseCullDist: 138,
    decorCullDist: 120,
    critterCullDist: 62,
    ambientHz: 45,
    maxTextureAnisotropy: 4,
    shadowsEnabled: false,
    cullExtraHouses: true,
    hoverRaycastMs: 160,
    overlayActiveHz: 60,
    overlayIdleHz: 15,
    dtSmoothing: 1.0,
    liquidShaderQualityCap: 2
  }
};

const LOW_PERF_OVERRIDES: Record<ResolvedBrowserEngine, Partial<EnginePerfProfile>> = {
  chromium: {
    pixelRatioCap: 1.05,
    minPixelRatio: 0.85,
    antialias: true,
    houseCullDist: 94,
    decorCullDist: 82,
    critterCullDist: 44,
    ambientHz: 20,
    maxTextureAnisotropy: 2,
    hoverRaycastMs: 0,
    overlayActiveHz: 60,
    overlayIdleHz: 10,
    dtSmoothing: 0.55,
    liquidShaderQualityCap: 0
  },
  firefox: {
    pixelRatioCap: 1.15,
    minPixelRatio: 1.0,
    antialias: true,
    houseCullDist: 96,
    decorCullDist: 84,
    critterCullDist: 44,
    ambientHz: 20,
    maxTextureAnisotropy: 2,
    hoverRaycastMs: 0,
    overlayActiveHz: 60,
    overlayIdleHz: 10,
    dtSmoothing: 0.42,
    liquidShaderQualityCap: 0
  },
  webkit: {
    pixelRatioCap: 1.1,
    minPixelRatio: 0.88,
    antialias: true,
    houseCullDist: 98,
    decorCullDist: 86,
    critterCullDist: 46,
    ambientHz: 20,
    maxTextureAnisotropy: 2,
    hoverRaycastMs: 0,
    overlayActiveHz: 60,
    overlayIdleHz: 10,
    dtSmoothing: 0.6,
    liquidShaderQualityCap: 0
  },
  electron: {
    pixelRatioCap: 1.15,
    minPixelRatio: 0.92,
    antialias: true,
    houseCullDist: 108,
    decorCullDist: 92,
    critterCullDist: 50,
    ambientHz: 26,
    maxTextureAnisotropy: 2,
    hoverRaycastMs: 0,
    overlayActiveHz: 60,
    overlayIdleHz: 12,
    dtSmoothing: 0.75,
    liquidShaderQualityCap: 0
  }
};

/**
 * Resolves the concrete Three.js performance profile for a given user-selected mode
 * (`auto` or explicit browser engine override) and Low Performance flag.
 */
export function resolveEngineProfile(mode: BrowserEngineMode, lowPerf: boolean): EnginePerfProfile {
  const resolvedEngine: ResolvedBrowserEngine =
    mode === 'auto' || !isBrowserEngineMode(mode) ? detectBrowserEngine() : mode;
  const base = BASE_PROFILES[resolvedEngine];
  if (!lowPerf) {
    return { ...base };
  }
  const low = LOW_PERF_OVERRIDES[resolvedEngine];
  return {
    ...base,
    ...low,
    summary: `${base.summary} (Low-Perf tightened)`
  };
}
