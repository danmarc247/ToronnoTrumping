import { FREESOUND_GOTHIC_CLIPS } from './freesoundGothicManifest';
import { resolveAssetUrl } from '../utils/assetUrl';

export type EerieSfxCategory =
  | 'ambient_night'
  | 'door_enter'
  | 'book_shop'
  | 'npc_talk'
  | 'relic_pickup'
  | 'candle_light'
  | 'thelema_event'
  | 'critter_secret';

export interface EerieClipSpec {
  id: string;
  file: string;
  /** Optional absolute/public URL (overrides basePath/file when set, e.g. Freesound clips). */
  url?: string;
  gain?: number;
  fadeInSec?: number;
  fadeOutSec?: number;
}

export interface EeriePlayOptions {
  /** Additional subtle multiplier (clamped 0.05..1.25). Default 1. */
  volumeScale?: number;
  /** Override fade-in duration in seconds (always >= 0.08s for zero clicks). */
  fadeInSec?: number;
  /** Override fade-out duration in seconds. */
  fadeOutSec?: number;
  /** Optional delay in seconds before starting playback. */
  delaySec?: number;
  /** Optional custom playbackRate range, defaults to [0.93, 1.07]. */
  pitchRange?: [number, number];
}

export const EERIE_SFX_CATALOG: Record<EerieSfxCategory, readonly EerieClipSpec[]> = {
  ambient_night: [
    { id: 'night_church_bells', file: 'night_church_bells.mp3', gain: 0.78, fadeInSec: 0.22, fadeOutSec: 0.65 },
    { id: 'night_deep_bell', file: 'night_deep_bell.mp3', gain: 0.82, fadeInSec: 0.18, fadeOutSec: 0.65 },
    { id: 'night_clock_tower', file: 'night_clock_tower.mp3', gain: 0.75, fadeInSec: 0.22, fadeOutSec: 0.7 },
    { id: 'night_eerie_wind', file: 'night_eerie_wind.mp3', gain: 0.72, fadeInSec: 0.25, fadeOutSec: 0.7 },
    { id: 'night_spooky_wind', file: 'night_spooky_wind.mp3', gain: 0.68, fadeInSec: 0.25, fadeOutSec: 0.75 },
    { id: 'night_rain_eaves', file: 'night_rain_eaves.mp3', gain: 0.65, fadeInSec: 0.25, fadeOutSec: 0.7 },
    { id: 'night_owl_hoot', file: 'night_owl_hoot.mp3', gain: 0.74, fadeInSec: 0.16, fadeOutSec: 0.5 },
    { id: 'night_crow_distant', file: 'night_crow_distant.mp3', gain: 0.62, fadeInSec: 0.14, fadeOutSec: 0.45 }
  ],
  door_enter: [
    { id: 'door_oak_creak_1', file: 'door_oak_creak_1.mp3', gain: 0.78, fadeInSec: 0.12, fadeOutSec: 0.42 },
    { id: 'door_oak_creak_2', file: 'door_oak_creak_2.mp3', gain: 0.75, fadeInSec: 0.14, fadeOutSec: 0.45 },
    { id: 'door_large_creak', file: 'door_large_creak.mp3', gain: 0.72, fadeInSec: 0.15, fadeOutSec: 0.5 },
    { id: 'door_wood_latch', file: 'door_wood_latch.mp3', gain: 0.76, fadeInSec: 0.08, fadeOutSec: 0.35 },
    { id: 'door_knob_shut', file: 'door_knob_shut.mp3', gain: 0.74, fadeInSec: 0.1, fadeOutSec: 0.38 }
  ],
  book_shop: [
    { id: 'book_shop_bell', file: 'book_shop_bell.mp3', gain: 0.75, fadeInSec: 0.1, fadeOutSec: 0.45 },
    { id: 'book_small_bell', file: 'book_small_bell.mp3', gain: 0.72, fadeInSec: 0.1, fadeOutSec: 0.45 },
    { id: 'book_page_flip', file: 'book_page_flip.mp3', gain: 0.8, fadeInSec: 0.09, fadeOutSec: 0.35 },
    { id: 'book_parchment_rustle', file: 'book_parchment_rustle.mp3', gain: 0.78, fadeInSec: 0.12, fadeOutSec: 0.4 },
    { id: 'book_floor_creak', file: 'book_floor_creak.mp3', gain: 0.72, fadeInSec: 0.14, fadeOutSec: 0.45 }
  ],
  npc_talk: [
    { id: 'npc_eerie_whisper', file: 'npc_eerie_whisper.mp3', gain: 0.68, fadeInSec: 0.18, fadeOutSec: 0.48 },
    { id: 'npc_soft_sigh', file: 'npc_soft_sigh.mp3', gain: 0.75, fadeInSec: 0.14, fadeOutSec: 0.4 },
    { id: 'npc_hollow_chime', file: 'npc_hollow_chime.mp3', gain: 0.68, fadeInSec: 0.16, fadeOutSec: 0.55 },
    { id: 'npc_cloth_rustle', file: 'npc_cloth_rustle.mp3', gain: 0.64, fadeInSec: 0.14, fadeOutSec: 0.4 }
  ],
  relic_pickup: [
    { id: 'relic_glass_bell', file: 'relic_glass_bell.mp3', gain: 0.76, fadeInSec: 0.1, fadeOutSec: 0.5 },
    { id: 'relic_ethereal_shimmer', file: 'relic_ethereal_shimmer.mp3', gain: 0.72, fadeInSec: 0.16, fadeOutSec: 0.55 },
    { id: 'relic_ghost_resonance', file: 'relic_ghost_resonance.mp3', gain: 0.68, fadeInSec: 0.18, fadeOutSec: 0.6 },
    { id: 'relic_ceramic_chime', file: 'relic_ceramic_chime.mp3', gain: 0.72, fadeInSec: 0.14, fadeOutSec: 0.55 },
    { id: 'relic_tubular_chime', file: 'relic_tubular_chime.mp3', gain: 0.74, fadeInSec: 0.15, fadeOutSec: 0.6 }
  ],
  candle_light: [
    { id: 'candle_match_strike', file: 'candle_match_strike.mp3', gain: 0.7, fadeInSec: 0.09, fadeOutSec: 0.38 },
    { id: 'candle_match_whisper', file: 'candle_match_whisper.mp3', gain: 0.72, fadeInSec: 0.1, fadeOutSec: 0.35 },
    { id: 'candle_flame_sizzle', file: 'candle_flame_sizzle.mp3', gain: 0.66, fadeInSec: 0.16, fadeOutSec: 0.45 },
    { id: 'candle_warm_bell', file: 'candle_warm_bell.mp3', gain: 0.7, fadeInSec: 0.14, fadeOutSec: 0.55 }
  ],
  thelema_event: [
    { id: 'thelema_ambient_chant', file: 'thelema_ambient_chant.mp3', gain: 0.7, fadeInSec: 0.24, fadeOutSec: 0.65 },
    { id: 'thelema_bottle_clink', file: 'thelema_bottle_clink.mp3', gain: 0.72, fadeInSec: 0.1, fadeOutSec: 0.42 },
    { id: 'thelema_glass_tap', file: 'thelema_glass_tap.mp3', gain: 0.7, fadeInSec: 0.09, fadeOutSec: 0.4 },
    { id: 'thelema_chair_scrape', file: 'thelema_chair_scrape.mp3', gain: 0.68, fadeInSec: 0.14, fadeOutSec: 0.45 },
    { id: 'thelema_ghost_wind', file: 'thelema_ghost_wind.mp3', gain: 0.66, fadeInSec: 0.22, fadeOutSec: 0.6 }
  ],
  critter_secret: [
    { id: 'critter_cat_purr', file: 'critter_cat_purr.mp3', gain: 0.74, fadeInSec: 0.18, fadeOutSec: 0.5 },
    { id: 'critter_wing_flutter_1', file: 'critter_wing_flutter_1.mp3', gain: 0.68, fadeInSec: 0.14, fadeOutSec: 0.45 },
    { id: 'critter_wing_flutter_2', file: 'critter_wing_flutter_2.mp3', gain: 0.68, fadeInSec: 0.14, fadeOutSec: 0.45 },
    { id: 'critter_night_rustle', file: 'critter_night_rustle.mp3', gain: 0.7, fadeInSec: 0.2, fadeOutSec: 0.55 }
  ]
};

// Merge all 24 curated Freesound.org gothic subtle clips directly into the 8 categories (64 subtle clips total!)
for (const fsClip of FREESOUND_GOTHIC_CLIPS) {
  (EERIE_SFX_CATALOG[fsClip.category] as EerieClipSpec[]).push({
    id: fsClip.id,
    file: fsClip.id,
    url: fsClip.url,
    gain: Math.min(0.85, fsClip.gainScale * 4.5),
    fadeInSec: Math.max(0.1, fsClip.fadeInSec),
    fadeOutSec: 0.55
  });
}

/**
 * Lazy-loaded, low-volume atmospheric SFX bank for subtle eerie gothic soundscapes.
 * Every clip fades in softly (zero clicks), passes through a warm lowpass filter,
 * and stays well beneath the guitar score (default bus gain 0.14 relative to sfxGain).
 */
export class EerieSfxBank {
  private ctx: AudioContext | null = null;
  private busGain: GainNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;
  private wetSend: GainNode | null = null;
  private readonly baseBusGain: number;
  private readonly basePath: string;
  private readonly bufferCache = new Map<string, AudioBuffer>();
  private readonly pendingLoads = new Map<string, Promise<AudioBuffer | null>>();
  private readonly failedClips = new Set<string>();
  private readonly shuffleBags = new Map<EerieSfxCategory, number[]>();
  private readonly lastIndexByCategory = new Map<EerieSfxCategory, number>();
  private readonly lastCategoryPlayMs = new Map<EerieSfxCategory, number>();
  private readonly activeSources = new Set<{
    source: AudioBufferSourceNode;
    gain: GainNode;
    cleanup: () => void;
  }>();
  private activeVoices = 0;
  private readonly maxConcurrentVoices = 4;
  private readonly minCategoryIntervalMs = 140;
  private disposed = false;

  constructor(baseBusGain = 0.14, basePath = './sfx/eerie') {
    this.baseBusGain = Math.max(0.06, Math.min(0.24, baseBusGain));
    this.basePath = basePath.replace(/\/+$/, '');
  }

  private holdParam(param: AudioParam, now: number, fallback = 0.0001): number {
    const ext = param as AudioParam & { cancelAndHoldAtTime?: (t: number) => AudioParam };
    const current = Number.isFinite(param.value) ? param.value : fallback;
    try {
      if (typeof ext.cancelAndHoldAtTime === 'function') {
        ext.cancelAndHoldAtTime(now);
      } else {
        param.cancelScheduledValues(now);
        param.setValueAtTime(current, now);
      }
    } catch {
      param.cancelScheduledValues(now);
      param.setValueAtTime(current, now);
    }
    return current;
  }

  public attach(ctx: AudioContext, sfxDestination: AudioNode, reverbSend?: AudioNode | null): void {
    if (this.disposed) return;
    if (this.ctx === ctx && this.busGain) return;

    this.detachBus();
    this.ctx = ctx;

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(this.baseBusGain, ctx.currentTime);

    // Gentle gothic warmth: roll off harsh upper frequencies so eerie SFX sit softly behind guitars
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(3600, ctx.currentTime);
    lp.Q.setValueAtTime(0.65, ctx.currentTime);

    bus.connect(lp);
    lp.connect(sfxDestination);

    if (reverbSend) {
      const wetSend = ctx.createGain();
      wetSend.gain.setValueAtTime(0.28, ctx.currentTime);
      lp.connect(wetSend);
      wetSend.connect(reverbSend);
      this.wetSend = wetSend;
    }

    this.busGain = bus;
    this.warmthFilter = lp;
  }

  public setBusGainScale(scale: number): void {
    if (!this.ctx || !this.busGain) return;
    const clamped = Math.max(0.05, Math.min(1.5, scale));
    const now = this.ctx.currentTime;
    this.holdParam(this.busGain.gain, now, this.baseBusGain);
    this.busGain.gain.setTargetAtTime(this.baseBusGain * clamped, now, 0.08);
  }

  public getTotalClipCount(): number {
    return (Object.values(EERIE_SFX_CATALOG) as readonly (readonly EerieClipSpec[])[]).reduce(
      (sum, list) => sum + list.length,
      0
    );
  }

  public getLoadedClipCount(): number {
    return this.bufferCache.size;
  }

  public getCategoryClipCount(category: EerieSfxCategory): number {
    return EERIE_SFX_CATALOG[category]?.length ?? 0;
  }

  public playCategory(category: EerieSfxCategory, options: EeriePlayOptions = {}): void {
    if (this.disposed || !this.ctx || !this.busGain) return;
    if (this.ctx.state !== 'running') return;
    if (this.activeVoices >= this.maxConcurrentVoices) return;

    const nowMs = Date.now();
    const lastMs = this.lastCategoryPlayMs.get(category) ?? 0;
    if (nowMs - lastMs < this.minCategoryIntervalMs) return;
    this.lastCategoryPlayMs.set(category, nowMs);

    const clips = EERIE_SFX_CATALOG[category];
    if (!clips || clips.length === 0) return;

    const idx = this.drawNextIndex(category, clips.length);
    const clip = clips[idx];
    if (!clip) return;

    void this.loadAndPlayClip(clip, options);
  }

  public preloadCategory(category: EerieSfxCategory): void {
    if (this.disposed || !this.ctx) return;
    const clips = EERIE_SFX_CATALOG[category];
    if (!clips) return;
    for (const clip of clips) {
      void this.loadClipBuffer(clip);
    }
  }

  public stopAll(fadeSec = 0.22): void {
    if (this.activeSources.size === 0) return;
    const entries = [...this.activeSources];
    this.activeSources.clear();
    const ctx = this.ctx;
    const fade = Math.max(0.05, fadeSec);
    for (const entry of entries) {
      if (ctx && ctx.state === 'running') {
        const now = ctx.currentTime;
        try {
          this.holdParam(entry.gain.gain, now, 0.05);
          entry.gain.gain.linearRampToValueAtTime(0.0001, now + fade);
          entry.source.stop(now + fade + 0.025);
        } catch {
          entry.cleanup();
        }
      } else {
        try {
          entry.source.stop();
        } catch {
          // Already stopped
        }
        entry.cleanup();
      }
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.stopAll(0.06);
    this.detachBus();
    this.bufferCache.clear();
    this.pendingLoads.clear();
    this.failedClips.clear();
    this.shuffleBags.clear();
    this.lastIndexByCategory.clear();
    this.lastCategoryPlayMs.clear();
    this.activeVoices = 0;
    this.ctx = null;
  }

  private detachBus(): void {
    if (this.busGain) {
      try {
        this.busGain.disconnect();
      } catch {
        // Already disconnected
      }
      this.busGain = null;
    }
    if (this.warmthFilter) {
      try {
        this.warmthFilter.disconnect();
      } catch {
        // Already disconnected
      }
      this.warmthFilter = null;
    }
    if (this.wetSend) {
      try {
        this.wetSend.disconnect();
      } catch {
        // Already disconnected
      }
      this.wetSend = null;
    }
  }

  private drawNextIndex(category: EerieSfxCategory, total: number): number {
    if (total <= 1) return 0;
    let bag = this.shuffleBags.get(category);
    const lastIdx = this.lastIndexByCategory.get(category) ?? -1;

    if (!bag || bag.length === 0) {
      bag = [];
      for (let i = 0; i < total; i++) {
        bag.push(i);
      }
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = bag[i];
        bag[i] = bag[j];
        bag[j] = tmp;
      }
      // Avoid immediate repeat across bag boundaries
      if (bag.length > 1 && bag[bag.length - 1] === lastIdx) {
        const swapIdx = Math.floor(Math.random() * (bag.length - 1));
        const tmp = bag[bag.length - 1];
        bag[bag.length - 1] = bag[swapIdx];
        bag[swapIdx] = tmp;
      }
      this.shuffleBags.set(category, bag);
    }

    const next = bag.pop() ?? 0;
    this.lastIndexByCategory.set(category, next);
    return next;
  }

  private async loadClipBuffer(clip: EerieClipSpec): Promise<AudioBuffer | null> {
    if (this.disposed || !this.ctx) return null;
    const cached = this.bufferCache.get(clip.id);
    if (cached) return cached;
    if (this.failedClips.has(clip.id)) return null;

    const inflight = this.pendingLoads.get(clip.id);
    if (inflight) return inflight;

    const ctx = this.ctx;
    const promise = (async (): Promise<AudioBuffer | null> => {
      if (typeof fetch !== 'function') return null;
      try {
        const url = resolveAssetUrl(clip.url ?? `${this.basePath}/${clip.file}`);
        const resp = await fetch(url);
        if (!resp.ok) {
          this.failedClips.add(clip.id);
          return null;
        }
        const raw = await resp.arrayBuffer();
        if (this.disposed || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(raw);
        this.bufferCache.set(clip.id, decoded);
        return decoded;
      } catch {
        this.failedClips.add(clip.id);
        return null;
      } finally {
        this.pendingLoads.delete(clip.id);
      }
    })();

    this.pendingLoads.set(clip.id, promise);
    return promise;
  }

  private async loadAndPlayClip(clip: EerieClipSpec, options: EeriePlayOptions): Promise<void> {
    const ctxRef = this.ctx;
    if (!ctxRef) return;
    const buffer = await this.loadClipBuffer(clip);
    if (!buffer || this.disposed || !this.ctx || this.ctx !== ctxRef || !this.busGain) return;
    if (this.ctx.state !== 'running') return;
    if (this.activeVoices >= this.maxConcurrentVoices) return;

    const ctx = this.ctx;
    const delay = Math.max(0, options.delaySec ?? 0);
    const startAt = ctx.currentTime + delay;

    const [minPitch, maxPitch] = options.pitchRange ?? [0.93, 1.07];
    const pitch = minPitch + Math.random() * Math.max(0.01, maxPitch - minPitch);
    const actualDur = Math.max(0.09, buffer.duration / pitch);

    const clipGain = clip.gain ?? 0.72;
    const scale = Math.max(0.05, Math.min(1.25, options.volumeScale ?? 1));
    const peakGain = Math.max(0.002, Math.min(1.0, clipGain * scale));

    // Always fade in smoothly and reach near-zero slightly before EOF for zero clicks or cutoffs
    const rawFadeIn = options.fadeInSec ?? clip.fadeInSec ?? 0.14;
    const fadeIn = Math.min(Math.max(0.08, rawFadeIn), actualDur * 0.38);
    const rawFadeOut = options.fadeOutSec ?? clip.fadeOutSec ?? 0.45;
    const fadeEnd = startAt + Math.max(fadeIn + 0.025, actualDur - 0.006);
    const maxFadeOut = Math.max(0.02, fadeEnd - (startAt + fadeIn) - 0.005);
    const fadeOut = Math.min(Math.max(0.08, rawFadeOut), maxFadeOut);
    const fadeOutStart = Math.max(startAt + fadeIn + 0.004, fadeEnd - fadeOut);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.setValueAtTime(pitch, startAt);

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, startAt);
    voiceGain.gain.linearRampToValueAtTime(peakGain, startAt + fadeIn);
    if (fadeOutStart > startAt + fadeIn + 0.005) {
      voiceGain.gain.setValueAtTime(peakGain, fadeOutStart);
    }
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, fadeEnd);

    source.connect(voiceGain);
    voiceGain.connect(this.busGain);

    this.activeVoices++;
    let cleaned = false;
    const entry = {
      source,
      gain: voiceGain,
      cleanup: (): void => {
        if (cleaned) return;
        cleaned = true;
        this.activeSources.delete(entry);
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        source.onended = null;
        try {
          source.disconnect();
        } catch {
          // Already disconnected
        }
        try {
          voiceGain.disconnect();
        } catch {
          // Already disconnected
        }
      }
    };
    this.activeSources.add(entry);
    source.onended = entry.cleanup;

    try {
      source.start(startAt);
    } catch {
      entry.cleanup();
    }
  }
}
