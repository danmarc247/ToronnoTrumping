// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import { GOTHIC_SUBTLE_SFX, SoundEngine, type GothicSubtleCue } from '../src/audio/SoundEngine';

function createMockAudioContext() {
  const createdOscillators: { type: string; freq: number; started: boolean }[] = [];
  const createdSources: { playbackRate: number; started: boolean; stopped: boolean; loop: boolean }[] = [];
  const createdGains: { peak: number; values: number[] }[] = [];

  const makeParam = (initial = 0) => {
    const vals: number[] = [initial];
    return {
      value: initial,
      _vals: vals,
      setValueAtTime: vi.fn((v: number) => {
        vals.push(v);
      }),
      linearRampToValueAtTime: vi.fn((v: number) => {
        vals.push(v);
      }),
      exponentialRampToValueAtTime: vi.fn((v: number) => {
        vals.push(v);
      }),
      setTargetAtTime: vi.fn((v: number) => {
        vals.push(v);
      }),
      cancelScheduledValues: vi.fn()
    };
  };

  const makeNode = () => ({
    connect: vi.fn(),
    disconnect: vi.fn()
  });

  const ctx = {
    state: 'running' as AudioContextState,
    sampleRate: 44100,
    currentTime: 10.0,
    destination: makeNode(),
    resume: vi.fn(async () => {}),
    close: vi.fn(async () => {}),
    createGain: vi.fn(() => {
      const gParam = makeParam(1);
      const rec = { peak: 0, values: gParam._vals };
      createdGains.push(rec);
      return {
        ...makeNode(),
        gain: gParam
      };
    }),
    createBiquadFilter: vi.fn(() => ({
      ...makeNode(),
      type: 'lowpass',
      frequency: makeParam(1000),
      Q: makeParam(1),
      gain: makeParam(0)
    })),
    createWaveShaper: vi.fn(() => ({
      ...makeNode(),
      curve: null as unknown,
      oversample: 'none'
    })),
    createDelay: vi.fn(() => ({
      ...makeNode(),
      delayTime: makeParam(0.1)
    })),
    createStereoPanner: vi.fn(() => ({
      ...makeNode(),
      pan: makeParam(0)
    })),
    createDynamicsCompressor: vi.fn(() => ({
      ...makeNode(),
      threshold: makeParam(-12),
      knee: makeParam(12),
      ratio: makeParam(4),
      attack: makeParam(0.01),
      release: makeParam(0.1)
    })),
    createConvolver: vi.fn(() => ({
      ...makeNode(),
      buffer: null as unknown
    })),
    createBuffer: vi.fn((ch: number, len: number, sr: number) => ({
      numberOfChannels: ch,
      length: len,
      sampleRate: sr,
      duration: len / sr,
      getChannelData: () => new Float32Array(len)
    })),
    decodeAudioData: vi.fn(async () => ({
      numberOfChannels: 1,
      length: 44100 * 2,
      sampleRate: 44100,
      duration: 2.0,
      getChannelData: () => new Float32Array(128)
    })),
    createOscillator: vi.fn(() => {
      const freq = makeParam(440);
      const rec = { type: 'sine', freq: 440, started: false };
      createdOscillators.push(rec);
      const osc = {
        ...makeNode(),
        get type() {
          return rec.type;
        },
        set type(v: string) {
          rec.type = v;
        },
        frequency: freq,
        onended: null as null | (() => void),
        start: vi.fn(() => {
          rec.started = true;
          rec.freq = freq._vals[freq._vals.length - 1] ?? freq.value;
        }),
        stop: vi.fn()
      };
      return osc;
    }),
    createBufferSource: vi.fn(() => {
      const rate = makeParam(1);
      const rec = { playbackRate: 1, started: false, stopped: false, loop: false };
      createdSources.push(rec);
      return {
        ...makeNode(),
        buffer: null as unknown,
        get loop() {
          return rec.loop;
        },
        set loop(v: boolean) {
          rec.loop = v;
        },
        playbackRate: rate,
        onended: null as null | (() => void),
        start: vi.fn(() => {
          rec.started = true;
          rec.playbackRate = rate._vals[rate._vals.length - 1] ?? rate.value;
        }),
        stop: vi.fn(() => {
          rec.stopped = true;
        })
      };
    })
  };

  return { ctx, createdOscillators, createdSources, createdGains };
}

describe('Gothic Environment SFX, Tactile UI Clicks, Word Reveal Ticks & Reverberant Gibberish', () => {
  const origAudioCtx = (globalThis as Record<string, unknown>).AudioContext;
  const origFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    (globalThis as Record<string, unknown>).AudioContext = origAudioCtx;
    globalThis.fetch = origFetch;
  });

  it('verifies every single GOTHIC_SUBTLE_SFX entry exists on disk as a non-empty valid MP3 file', () => {
    const keys = Object.keys(GOTHIC_SUBTLE_SFX) as GothicSubtleCue[];
    expect(keys.length).toBeGreaterThanOrEqual(45);
    const rootDir = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));
    const publicDir = path.join(rootDir, 'public');
    for (const cue of keys) {
      const rel = GOTHIC_SUBTLE_SFX[cue].url.replace(/^\//, '');
      const abs = path.join(publicDir, rel);
      expect(fs.existsSync(abs), `Missing gothic SFX MP3 for cue "${cue}": ${abs}`).toBe(true);
      const buf = fs.readFileSync(abs);
      expect(buf.byteLength, `Empty gothic SFX MP3 for cue "${cue}"`).toBeGreaterThan(256);
      const isId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
      const isMpegSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
      expect(isId3 || isMpegSync, `Invalid MP3 header for cue "${cue}" (${rel})`).toBe(true);
    }
    // Verify npc_gibberish.mp3 also exists and is valid
    const gibPath = path.join(publicDir, 'audio', 'sfx', 'npc_gibberish.mp3');
    expect(fs.existsSync(gibPath)).toBe(true);
    expect(fs.statSync(gibPath).size).toBeGreaterThan(10000);
  });

  it('plays distinct tactile click sounds for all 10 UI purposes and stays silent when muted', () => {
    const mock = createMockAudioContext();
    (globalThis as Record<string, unknown>).AudioContext = vi.fn(() => mock.ctx);
    globalThis.fetch = vi.fn(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(64) }) as Response);

    const sound = new SoundEngine();
    sound.unlock();

    const kinds = ['tab', 'nav', 'back', 'phone', 'shop', 'ritual', 'toggle', 'book', 'dialog', 'default'] as const;
    const seenFreqs = new Set<number>();
    for (const kind of kinds) {
      const before = mock.createdOscillators.length;
      sound.playActionClick(kind);
      expect(mock.createdOscillators.length, `playActionClick('${kind}') should spawn oscillator(s)`).toBeGreaterThan(before);
      const spawned = mock.createdOscillators.slice(before);
      expect(spawned.every((o) => o.started)).toBe(true);
      seenFreqs.add(Math.round(spawned[0].freq / 10) * 10);
    }
    // Ensure click purposes have genuinely distinct pitch/timbre profiles (not identical beeps)
    expect(seenFreqs.size).toBeGreaterThanOrEqual(7);

    // Muted check
    sound.setVolumes(0.5, 0.5, true);
    const mutedBefore = mock.createdOscillators.length;
    sound.playActionClick('shop');
    expect(mock.createdOscillators.length).toBe(mutedBefore);
    sound.dispose();
  });

  it('plays subtle word-reveal ticks for all 5 non-spoken inscription styles', () => {
    const mock = createMockAudioContext();
    (globalThis as Record<string, unknown>).AudioContext = vi.fn(() => mock.ctx);
    globalThis.fetch = vi.fn(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(64) }) as Response);

    const sound = new SoundEngine();
    sound.unlock();

    const styles = ['chalk', 'parchment', 'brass', 'candle', 'stone'] as const;
    for (const st of styles) {
      const before = mock.createdOscillators.length;
      sound.playTextRevealTick(st);
      expect(mock.createdOscillators.length, `playTextRevealTick('${st}') should trigger audio`).toBeGreaterThan(before);
    }
    sound.dispose();
  });

  it('plays gothic environment cues, ambient zone cues, and reverberant per-NPC gibberish cleanly', async () => {
    const mock = createMockAudioContext();
    (globalThis as Record<string, unknown>).AudioContext = vi.fn(() => mock.ctx);
    globalThis.fetch = vi.fn(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(128) }) as Response);

    const sound = new SoundEngine();
    sound.unlock();

    // Wait a microtask for npc_gibberish.mp3 preload
    await new Promise((r) => setTimeout(r, 10));

    const srcBefore = mock.createdSources.length;
    sound.playGothicCue('bell_distant', { volumeScale: 0.9 });
    await new Promise((r) => setTimeout(r, 15));
    expect(mock.createdSources.length).toBeGreaterThan(srcBefore);

    const zoneBefore = mock.createdSources.length;
    sound.playAmbientZoneCue('harbour');
    await new Promise((r) => setTimeout(r, 15));
    expect(mock.createdSources.length).toBeGreaterThan(zoneBefore);

    // Per-NPC gibberish plays looped sample within +-20% pitch bounds and stops smoothly
    const gibBefore = mock.createdSources.length;
    sound.playNpcGibberish('npc_neil_old', 1.2);
    expect(mock.createdSources.length).toBeGreaterThan(gibBefore);
    const gibSrc = mock.createdSources[mock.createdSources.length - 1];
    expect(gibSrc.started).toBe(true);
    expect(gibSrc.playbackRate).toBeGreaterThanOrEqual(0.8);
    expect(gibSrc.playbackRate).toBeLessThanOrEqual(1.2);
    sound.stopNpcGibberish();
    expect(gibSrc.stopped).toBe(true);

    // Dillon's own distinct gibberish plays pitched variants of dillon_gibberish.mp3 (or oscillator fallback)
    const dillonSrcBefore = mock.createdSources.length;
    const dillonOscBefore = mock.createdOscillators.length;
    sound.playDillonGibberish(1.1);
    expect(
      mock.createdSources.length > dillonSrcBefore || mock.createdOscillators.length >= dillonOscBefore + 2
    ).toBe(true);
    sound.stopDillonGibberish();

    // Hairy Magg routes to his dedicated 87 BPM beatbox loop (hairy_magg_beatbox.mp3)
    const beatboxBefore = mock.createdSources.length;
    sound.playNpcGibberish('wanderer_hairy_magg', 1.4);
    expect(mock.createdSources.length).toBeGreaterThan(beatboxBefore);
    sound.stopNpcGibberish();

    // 6ixxer the Drake plays lowered subtle voice (sixxer_drake_voice.mp3)
    const drakeBefore = mock.createdSources.length;
    sound.playNpcGibberish('secret_drake', 1.2);
    expect(mock.createdSources.length).toBeGreaterThan(drakeBefore);
    const drakeSrc = mock.createdSources[mock.createdSources.length - 1];
    expect(drakeSrc.playbackRate).toBeLessThan(0.9);
    sound.stopNpcGibberish();

    // Billionaire & Landlord dialogue chime (open & close)
    const tycoonBefore = mock.createdSources.length + mock.createdOscillators.length;
    sound.playTycoonDialogueSound('open');
    sound.playTycoonDialogueSound('close');
    expect(mock.createdSources.length + mock.createdOscillators.length).toBeGreaterThan(tycoonBefore);

    // Lake Aleister occasional shoreline waves (randomized speed & volume)
    const waveBefore = mock.createdSources.length;
    sound.playLakeShoreWaves(true);
    expect(mock.createdSources.length).toBeGreaterThan(waveBefore);

    // Thelema chorus spawns overlapping voices and fades out cleanly
    const chorusBefore = mock.createdSources.length;
    sound.setThelemaChorusIntensity(4);
    expect(mock.createdSources.length - chorusBefore).toBe(4);
    sound.stopThelemaChorus(0.1);
    sound.dispose();
  });
});
