import { FinaleScore, SONG_SECONDS } from './FinaleScore';
import {
  BURNING_SECTIONS,
  CITADEL_SECTIONS,
  DAYTIME_SECTIONS,
  INDOOR_BALLADS,
  STREET_SONGS,
  TITLE_NOCTURNE_SECTIONS,
  flattenSongBars,
  type FlattenedSongBar,
  type StreetMood,
  type StringTimbre
} from './ToronnoSongbook';

import { EerieSfxBank, type EerieSfxCategory } from './EerieSfxBank';
import { GuitarSampleDeck } from './GuitarSampleDeck';
import { resolveAssetUrl } from '../utils/assetUrl';

export type { StreetMood, EerieSfxCategory };
export type MusicMode = 'title_nocturne' | 'streets' | 'indoor_traditional' | 'citadel' | 'burning' | 'daytime_toronto' | 'silent';

export type PhoneAppSoundKey =
  | 'home'
  | 'disbar'
  | 'finstergram'
  | 'rabbit'
  | 'y'
  | 'uber'
  | 'phone_call'
  | 'thelemapedia'
  | 'astral_teleport'
  | 'close';

export type GothicSubtleCue =
  | 'bell_distant'
  | 'door_creak'
  | 'page_turn'
  | 'owl_distant'
  | 'candle_whoosh'
  | 'water_drip'
  | 'wind_sigh'
  | 'iron_chime'
  | 'wet_step'
  | 'glass_harmonic'
  | 'clock_tick'
  | 'harbour_horn'
  | 'raven_wings'
  | 'organ_breath'
  | 'iron_gate'
  | 'cathedral_chime'
  | 'midnight_clock'
  | 'night_wings'
  | 'cobble_rain'
  | 'cellar_drip'
  | 'door_latch'
  | 'lake_foghorn'
  | 'choir_pad'
  | 'arch_wind'
  | 'cloak_rustle'
  | 'tram_bell'
  | 'cobble_steps'
  | 'lonely_crow'
  | 'floor_creak'
  | 'lantern_clink'
  | 'vesper_toll'
  | 'vault_drip'
  | 'timber_creak'
  | 'breeze_chime'
  | 'harbour_buoy'
  | 'distant_thunder'
  | 'organ_chord'
  | 'iron_chains'
  | 'gutter_rain'
  | 'pendulum_chime'
  | 'torch_crackle'
  | 'crypt_draft'
  | 'bowed_swell'
  | 'distant_howl'
  | 'oak_thud'
  | 'quill_scratch'
  | 'bronze_bowl';

export type AmbientNocturnalZone =
  | 'harbour'
  | 'cistern'
  | 'cathedral'
  | 'park_ravine'
  | 'high_ridge'
  | 'street';

export interface GothicSubtleSpec {
  url: string;
  /** Low, non-intrusive base gain strictly within 0.04..0.14 */
  gain: number;
  /** Soft attack fade-in in seconds (never sudden pops) */
  fadeInSec: number;
  /** Gentle release fade-out in seconds */
  fadeOutSec: number;
  /** Extra send level into the lush nocturnal hall reverb */
  reverbSend: number;
  /** Generous per-cue cooldown in milliseconds */
  cooldownMs: number;
  /** Subtle playback pitch variation [min, max] */
  pitchRange: [number, number];
}

export const GOTHIC_SUBTLE_SFX: Readonly<Record<GothicSubtleCue, GothicSubtleSpec>> = {
  bell_distant: {
    url: './audio/sfx/gothic_bell_distant.mp3',
    gain: 0.095,
    fadeInSec: 0.34,
    fadeOutSec: 0.95,
    reverbSend: 0.56,
    cooldownMs: 22000,
    pitchRange: [0.93, 1.03]
  },
  door_creak: {
    url: './audio/sfx/gothic_door_creak.mp3',
    gain: 0.085,
    fadeInSec: 0.16,
    fadeOutSec: 0.48,
    reverbSend: 0.36,
    cooldownMs: 2600,
    pitchRange: [0.92, 1.06]
  },
  page_turn: {
    url: './audio/sfx/gothic_page_turn.mp3',
    gain: 0.068,
    fadeInSec: 0.10,
    fadeOutSec: 0.30,
    reverbSend: 0.24,
    cooldownMs: 900,
    pitchRange: [0.94, 1.08]
  },
  owl_distant: {
    url: './audio/sfx/gothic_owl_distant.mp3',
    gain: 0.084,
    fadeInSec: 0.20,
    fadeOutSec: 0.46,
    reverbSend: 0.52,
    cooldownMs: 24000,
    pitchRange: [0.92, 1.05]
  },
  candle_whoosh: {
    url: './audio/sfx/gothic_candle_whoosh.mp3',
    gain: 0.082,
    fadeInSec: 0.18,
    fadeOutSec: 0.50,
    reverbSend: 0.38,
    cooldownMs: 3200,
    pitchRange: [0.93, 1.07]
  },
  water_drip: {
    url: './audio/sfx/gothic_water_drip.mp3',
    gain: 0.074,
    fadeInSec: 0.24,
    fadeOutSec: 0.62,
    reverbSend: 0.54,
    cooldownMs: 18000,
    pitchRange: [0.90, 1.10]
  },
  wind_sigh: {
    url: './audio/sfx/gothic_wind_sigh.mp3',
    gain: 0.072,
    fadeInSec: 0.55,
    fadeOutSec: 0.95,
    reverbSend: 0.48,
    cooldownMs: 22000,
    pitchRange: [0.90, 1.04]
  },
  iron_chime: {
    url: './audio/sfx/gothic_iron_chime.mp3',
    gain: 0.068,
    fadeInSec: 0.24,
    fadeOutSec: 0.76,
    reverbSend: 0.50,
    cooldownMs: 20000,
    pitchRange: [0.94, 1.06]
  },
  wet_step: {
    url: './audio/sfx/gothic_wet_step.mp3',
    gain: 0.056,
    fadeInSec: 0.08,
    fadeOutSec: 0.22,
    reverbSend: 0.22,
    cooldownMs: 420,
    pitchRange: [0.88, 1.12]
  },
  glass_harmonic: {
    url: './audio/sfx/gothic_glass_harmonic.mp3',
    gain: 0.064,
    fadeInSec: 0.42,
    fadeOutSec: 0.85,
    reverbSend: 0.58,
    cooldownMs: 4500,
    pitchRange: [0.94, 1.06]
  },
  clock_tick: {
    url: './audio/sfx/gothic_clock_tick.mp3',
    gain: 0.048,
    fadeInSec: 0.09,
    fadeOutSec: 0.24,
    reverbSend: 0.22,
    cooldownMs: 850,
    pitchRange: [0.96, 1.05]
  },
  harbour_horn: {
    url: './audio/sfx/gothic_harbour_horn.mp3',
    gain: 0.086,
    fadeInSec: 0.65,
    fadeOutSec: 1.10,
    reverbSend: 0.62,
    cooldownMs: 28000,
    pitchRange: [0.92, 1.02]
  },
  raven_wings: {
    url: './audio/sfx/gothic_raven_wings.mp3',
    gain: 0.066,
    fadeInSec: 0.20,
    fadeOutSec: 0.48,
    reverbSend: 0.44,
    cooldownMs: 18000,
    pitchRange: [0.92, 1.08]
  },
  organ_breath: {
    url: './audio/sfx/gothic_organ_breath.mp3',
    gain: 0.076,
    fadeInSec: 0.44,
    fadeOutSec: 0.82,
    reverbSend: 0.58,
    cooldownMs: 18000,
    pitchRange: [0.95, 1.04]
  },
  iron_gate: {
    url: './audio/sfx/gothic_iron_gate.mp3',
    gain: 0.074,
    fadeInSec: 0.24,
    fadeOutSec: 0.72,
    reverbSend: 0.52,
    cooldownMs: 22000,
    pitchRange: [0.92, 1.05]
  },
  cathedral_chime: {
    url: './audio/sfx/gothic_cathedral_chime.mp3',
    gain: 0.088,
    fadeInSec: 0.34,
    fadeOutSec: 1.05,
    reverbSend: 0.62,
    cooldownMs: 26000,
    pitchRange: [0.94, 1.03]
  },
  midnight_clock: {
    url: './audio/sfx/gothic_midnight_clock.mp3',
    gain: 0.082,
    fadeInSec: 0.26,
    fadeOutSec: 0.92,
    reverbSend: 0.58,
    cooldownMs: 28000,
    pitchRange: [0.95, 1.03]
  },
  night_wings: {
    url: './audio/sfx/gothic_night_wings.mp3',
    gain: 0.064,
    fadeInSec: 0.16,
    fadeOutSec: 0.46,
    reverbSend: 0.44,
    cooldownMs: 18000,
    pitchRange: [0.90, 1.08]
  },
  cobble_rain: {
    url: './audio/sfx/gothic_cobble_rain.mp3',
    gain: 0.062,
    fadeInSec: 0.65,
    fadeOutSec: 1.05,
    reverbSend: 0.46,
    cooldownMs: 24000,
    pitchRange: [0.92, 1.04]
  },
  cellar_drip: {
    url: './audio/sfx/gothic_cellar_drip.mp3',
    gain: 0.072,
    fadeInSec: 0.24,
    fadeOutSec: 0.68,
    reverbSend: 0.56,
    cooldownMs: 18000,
    pitchRange: [0.90, 1.10]
  },
  door_latch: {
    url: './audio/sfx/gothic_door_latch.mp3',
    gain: 0.076,
    fadeInSec: 0.10,
    fadeOutSec: 0.36,
    reverbSend: 0.32,
    cooldownMs: 2200,
    pitchRange: [0.93, 1.07]
  },
  lake_foghorn: {
    url: './audio/sfx/gothic_lake_foghorn.mp3',
    gain: 0.082,
    fadeInSec: 0.72,
    fadeOutSec: 1.15,
    reverbSend: 0.64,
    cooldownMs: 30000,
    pitchRange: [0.92, 1.02]
  },
  choir_pad: {
    url: './audio/sfx/gothic_choir_pad.mp3',
    gain: 0.068,
    fadeInSec: 0.85,
    fadeOutSec: 1.20,
    reverbSend: 0.64,
    cooldownMs: 28000,
    pitchRange: [0.96, 1.03]
  },
  arch_wind: {
    url: './audio/sfx/gothic_arch_wind.mp3',
    gain: 0.066,
    fadeInSec: 0.72,
    fadeOutSec: 1.10,
    reverbSend: 0.52,
    cooldownMs: 22000,
    pitchRange: [0.90, 1.04]
  },
  cloak_rustle: {
    url: './audio/sfx/gothic_cloak_rustle.mp3',
    gain: 0.056,
    fadeInSec: 0.14,
    fadeOutSec: 0.38,
    reverbSend: 0.26,
    cooldownMs: 3200,
    pitchRange: [0.92, 1.08]
  },
  tram_bell: {
    url: './audio/sfx/gothic_tram_bell.mp3',
    gain: 0.072,
    fadeInSec: 0.14,
    fadeOutSec: 0.65,
    reverbSend: 0.50,
    cooldownMs: 16000,
    pitchRange: [0.94, 1.05]
  },
  cobble_steps: {
    url: './audio/sfx/gothic_cobble_steps.mp3',
    gain: 0.054,
    fadeInSec: 0.12,
    fadeOutSec: 0.34,
    reverbSend: 0.28,
    cooldownMs: 1800,
    pitchRange: [0.90, 1.10]
  },
  lonely_crow: {
    url: './audio/sfx/gothic_lonely_crow.mp3',
    gain: 0.074,
    fadeInSec: 0.20,
    fadeOutSec: 0.58,
    reverbSend: 0.54,
    cooldownMs: 22000,
    pitchRange: [0.92, 1.06]
  },
  floor_creak: {
    url: './audio/sfx/gothic_floor_creak.mp3',
    gain: 0.066,
    fadeInSec: 0.14,
    fadeOutSec: 0.42,
    reverbSend: 0.36,
    cooldownMs: 5500,
    pitchRange: [0.91, 1.07]
  },
  lantern_clink: {
    url: './audio/sfx/gothic_lantern_clink.mp3',
    gain: 0.058,
    fadeInSec: 0.10,
    fadeOutSec: 0.38,
    reverbSend: 0.34,
    cooldownMs: 4200,
    pitchRange: [0.93, 1.08]
  },
  vesper_toll: {
    url: './audio/sfx/gothic_vesper_toll.mp3',
    gain: 0.092,
    fadeInSec: 0.42,
    fadeOutSec: 1.15,
    reverbSend: 0.64,
    cooldownMs: 28000,
    pitchRange: [0.94, 1.03]
  },
  vault_drip: {
    url: './audio/sfx/gothic_vault_drip.mp3',
    gain: 0.084,
    fadeInSec: 0.28,
    fadeOutSec: 0.85,
    reverbSend: 0.58,
    cooldownMs: 20000,
    pitchRange: [0.90, 1.08]
  },
  timber_creak: {
    url: './audio/sfx/gothic_timber_creak.mp3',
    gain: 0.082,
    fadeInSec: 0.16,
    fadeOutSec: 0.62,
    reverbSend: 0.42,
    cooldownMs: 7500,
    pitchRange: [0.91, 1.06]
  },
  breeze_chime: {
    url: './audio/sfx/gothic_breeze_chime.mp3',
    gain: 0.086,
    fadeInSec: 0.46,
    fadeOutSec: 1.05,
    reverbSend: 0.60,
    cooldownMs: 24000,
    pitchRange: [0.95, 1.04]
  },
  harbour_buoy: {
    url: './audio/sfx/gothic_harbour_buoy.mp3',
    gain: 0.094,
    fadeInSec: 0.78,
    fadeOutSec: 1.25,
    reverbSend: 0.66,
    cooldownMs: 32000,
    pitchRange: [0.93, 1.02]
  },
  distant_thunder: {
    url: './audio/sfx/gothic_distant_thunder.mp3',
    gain: 0.090,
    fadeInSec: 0.55,
    fadeOutSec: 1.15,
    reverbSend: 0.62,
    cooldownMs: 34000,
    pitchRange: [0.92, 1.03]
  },
  organ_chord: {
    url: './audio/sfx/gothic_organ_chord.mp3',
    gain: 0.082,
    fadeInSec: 0.65,
    fadeOutSec: 1.20,
    reverbSend: 0.64,
    cooldownMs: 30000,
    pitchRange: [0.96, 1.03]
  },
  iron_chains: {
    url: './audio/sfx/gothic_iron_chains.mp3',
    gain: 0.072,
    fadeInSec: 0.18,
    fadeOutSec: 0.72,
    reverbSend: 0.52,
    cooldownMs: 22000,
    pitchRange: [0.92, 1.06]
  },
  gutter_rain: {
    url: './audio/sfx/gothic_gutter_rain.mp3',
    gain: 0.068,
    fadeInSec: 0.68,
    fadeOutSec: 1.10,
    reverbSend: 0.48,
    cooldownMs: 26000,
    pitchRange: [0.92, 1.04]
  },
  pendulum_chime: {
    url: './audio/sfx/gothic_pendulum_chime.mp3',
    gain: 0.086,
    fadeInSec: 0.16,
    fadeOutSec: 1.00,
    reverbSend: 0.60,
    cooldownMs: 28000,
    pitchRange: [0.95, 1.03]
  },
  torch_crackle: {
    url: './audio/sfx/gothic_torch_crackle.mp3',
    gain: 0.070,
    fadeInSec: 0.50,
    fadeOutSec: 0.90,
    reverbSend: 0.40,
    cooldownMs: 22000,
    pitchRange: [0.93, 1.06]
  },
  crypt_draft: {
    url: './audio/sfx/gothic_crypt_draft.mp3',
    gain: 0.072,
    fadeInSec: 0.75,
    fadeOutSec: 1.20,
    reverbSend: 0.58,
    cooldownMs: 24000,
    pitchRange: [0.90, 1.04]
  },
  bowed_swell: {
    url: './audio/sfx/gothic_bowed_swell.mp3',
    gain: 0.076,
    fadeInSec: 0.72,
    fadeOutSec: 1.25,
    reverbSend: 0.64,
    cooldownMs: 30000,
    pitchRange: [0.96, 1.03]
  },
  distant_howl: {
    url: './audio/sfx/gothic_distant_howl.mp3',
    gain: 0.078,
    fadeInSec: 0.52,
    fadeOutSec: 1.15,
    reverbSend: 0.66,
    cooldownMs: 36000,
    pitchRange: [0.93, 1.04]
  },
  oak_thud: {
    url: './audio/sfx/gothic_oak_thud.mp3',
    gain: 0.084,
    fadeInSec: 0.12,
    fadeOutSec: 0.72,
    reverbSend: 0.46,
    cooldownMs: 6500,
    pitchRange: [0.91, 1.06]
  },
  quill_scratch: {
    url: './audio/sfx/gothic_quill_scratch.mp3',
    gain: 0.066,
    fadeInSec: 0.20,
    fadeOutSec: 0.55,
    reverbSend: 0.28,
    cooldownMs: 2800,
    pitchRange: [0.93, 1.07]
  },
  bronze_bowl: {
    url: './audio/sfx/gothic_bronze_bowl.mp3',
    gain: 0.082,
    fadeInSec: 0.52,
    fadeOutSec: 1.20,
    reverbSend: 0.66,
    cooldownMs: 28000,
    pitchRange: [0.95, 1.04]
  }
};

export const CROW_CAW_SAMPLE_URLS: readonly string[] = [
  './audio/sfx/crow_caw_1.mp3',
  './audio/sfx/crow_caw_2.mp3',
  './audio/sfx/crow_caw_3.mp3',
  './audio/sfx/crow_caw_4.mp3',
  './audio/sfx/crow_caw_5.mp3'
];

const DILLON_SIGH_SAMPLE_URL = './audio/sfx/dillon_sigh.mp3';
const TREE_AWAKENING_CHOIR_URL = './audio/sfx/tree_awakening_choir.mp3';
const DAYLIGHT_ENDING_CHOIR_URL = './audio/sfx/daylight_ending_choir.mp3';

interface SampleAnchor {
  note: string;
  midi: number;
}

interface SampleBankSpec {
  soundfontInst: string;
  anchors: SampleAnchor[];
}

const SAMPLE_SOUNDFONT_BASE = 'https://gleitz.github.io/midi-js-soundfonts/MusyngKite';

const SAMPLE_BANKS: Record<StringTimbre, SampleBankSpec> = {
  electric_clean: {
    soundfontInst: 'electric_guitar_clean-mp3',
    anchors: [
      { note: 'E2', midi: 40 },
      { note: 'A2', midi: 45 },
      { note: 'D3', midi: 50 },
      { note: 'G3', midi: 55 },
      { note: 'B3', midi: 59 },
      { note: 'E4', midi: 64 },
      { note: 'A4', midi: 69 },
      { note: 'D5', midi: 74 }
    ]
  },
  nylon_acoustic: {
    soundfontInst: 'acoustic_guitar_nylon-mp3',
    anchors: [
      { note: 'E2', midi: 40 },
      { note: 'A2', midi: 45 },
      { note: 'D3', midi: 50 },
      { note: 'G3', midi: 55 },
      { note: 'B3', midi: 59 },
      { note: 'E4', midi: 64 },
      { note: 'A4', midi: 69 }
    ]
  },
  steel_acoustic: {
    soundfontInst: 'acoustic_guitar_steel-mp3',
    anchors: [
      { note: 'E2', midi: 40 },
      { note: 'A2', midi: 45 },
      { note: 'D3', midi: 50 },
      { note: 'G3', midi: 55 },
      { note: 'B3', midi: 59 },
      { note: 'E4', midi: 64 },
      { note: 'A4', midi: 69 }
    ]
  },
  muted_electric: {
    soundfontInst: 'electric_guitar_muted-mp3',
    anchors: [
      { note: 'E2', midi: 40 },
      { note: 'A2', midi: 45 },
      { note: 'D3', midi: 50 },
      { note: 'G3', midi: 55 },
      { note: 'B3', midi: 59 },
      { note: 'E4', midi: 64 }
    ]
  },
  lead_overdrive: {
    soundfontInst: 'electric_guitar_jazz-mp3',
    anchors: [
      { note: 'A2', midi: 45 },
      { note: 'D3', midi: 50 },
      { note: 'G3', midi: 55 },
      { note: 'B3', midi: 59 },
      { note: 'E4', midi: 64 },
      { note: 'A4', midi: 69 },
      { note: 'D5', midi: 74 }
    ]
  },
  warm_bass: {
    soundfontInst: 'electric_bass_finger-mp3',
    anchors: [
      { note: 'E1', midi: 28 },
      { note: 'A1', midi: 33 },
      { note: 'D2', midi: 38 },
      { note: 'G2', midi: 43 },
      { note: 'C3', midi: 48 }
    ]
  },
  acoustic_bass: {
    soundfontInst: 'acoustic_bass-mp3',
    anchors: [
      { note: 'E1', midi: 28 },
      { note: 'A1', midi: 33 },
      { note: 'D2', midi: 38 },
      { note: 'G2', midi: 43 },
      { note: 'C3', midi: 48 }
    ]
  },
  cello: {
    soundfontInst: 'cello-mp3',
    anchors: [
      { note: 'C2', midi: 36 },
      { note: 'G2', midi: 43 },
      { note: 'D3', midi: 50 },
      { note: 'A3', midi: 57 }
    ]
  },
  viola: {
    soundfontInst: 'viola-mp3',
    anchors: [
      { note: 'C3', midi: 48 },
      { note: 'G3', midi: 55 },
      { note: 'D4', midi: 62 },
      { note: 'A4', midi: 69 }
    ]
  }
};

const FLAT_STREET_SONGS: FlattenedSongBar[][] = STREET_SONGS.map((s) => flattenSongBars(s.sections));
const FLAT_TITLE_BARS = flattenSongBars(TITLE_NOCTURNE_SECTIONS);
const FLAT_INDOOR_BALLADS = INDOOR_BALLADS.map((b) => flattenSongBars(b.sections));
const FLAT_CITADEL_BARS = flattenSongBars(CITADEL_SECTIONS);
const FLAT_BURNING_BARS = flattenSongBars(BURNING_SECTIONS);
const FLAT_DAYTIME_BARS = flattenSongBars(DAYTIME_SECTIONS);

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private worldGate?: GainNode;
  private finalOutput?: AudioNode;
  private finale?: FinaleScore;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private modeFadeGain: GainNode | null = null;
  private guitarBus: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private stringCache = new Map<string, AudioBuffer>();
  private modeTransitionTimer: number | null = null;
  private realSamples: Record<StringTimbre, { midi: number; buffer: AudioBuffer }[]> = {
    electric_clean: [],
    nylon_acoustic: [],
    steel_acoustic: [],
    muted_electric: [],
    lead_overdrive: [],
    warm_bass: [],
    acoustic_bass: [],
    cello: [],
    viola: []
  };
  private sampleLoadStarted = false;
  private loadedTimbres = new Set<StringTimbre>();

  private mode: MusicMode = 'silent';
  private musicVolume = 0.30;
  private sfxVolume = 0.68;
  private readonly mainVolumeBoost = 1.45;
  private muted = false;
  private started = false;
  private payphoneRingBuffer: AudioBuffer | null = null;
  private payphoneRingLoading = false;

  private stepTimer: number | null = null;
  private barStep = 0;
  private chordIndex = 0;
  private moodIndex = Math.floor(Math.random() * STREET_SONGS.length);
  private indoorBalladIndex = Math.floor(Math.random() * INDOOR_BALLADS.length);
  private stepToggle = false;
  private streetShuffleBag: number[] = [];
  private indoorShuffleBag: number[] = [];
  private activeVoiceCount = 0;
  private readonly maxConcurrentVoices = 24;
  private eerieSfx = new EerieSfxBank(0.11, './sfx/eerie');
  private guitarDeck = new GuitarSampleDeck();
  private sfxReverbSend: GainNode | null = null;
  private sfxWetScale: GainNode | null = null;
  private gothicSfxBus: BiquadFilterNode | null = null;
  private readonly gothicSfxCache = new Map<GothicSubtleCue, AudioBuffer>();
  private readonly gothicSfxLoading = new Map<GothicSubtleCue, Promise<AudioBuffer | null>>();
  private readonly gothicSfxFailed = new Set<GothicSubtleCue>();
  private readonly gothicSfxLastPlayed = new Map<GothicSubtleCue, number>();
  private readonly crowCawCache = new Map<number, AudioBuffer>();
  private readonly crowCawLoading = new Map<number, Promise<AudioBuffer | null>>();
  private readonly crowCawFailed = new Set<number>();
  private lastCrowCawIdx = -1;
  private gothicAmbientLastPlayed = 0;
  private activeGothicVoices = 0;
  private readonly maxConcurrentGothicVoices = 3;
  private lastWetStepMs = 0;
  private lastDryStepMs = 0;
  /** True only during an occasional hushed MIDI interlude substituted INSTEAD of recorded guitar */
  private midiInterludeActive = false;
  private midiInterludeBarsLeft = 0;
  private midiInterludeBreakTimer: number | null = null;
  private phrasesUntilMidiInterlude = 2;
  private npcGibberishBuffer: AudioBuffer | null = null;
  private npcGibberishLoading: Promise<AudioBuffer | null> | null = null;
  private dillonGibberishBuffer: AudioBuffer | null = null;
  private dillonGibberishLoading: Promise<AudioBuffer | null> | null = null;
  private hairyBeatboxBuffer: AudioBuffer | null = null;
  private hairyBeatboxLoading: Promise<AudioBuffer | null> | null = null;
  private npcSpeechGeneration = 0;
  private sixxerVoiceBuffer: AudioBuffer | null = null;
  private sixxerVoiceLoading: Promise<AudioBuffer | null> | null = null;
  private tycoonChimeBuffer: AudioBuffer | null = null;
  private tycoonChimeLoading: Promise<AudioBuffer | null> | null = null;
  private lakeWavesBuffer: AudioBuffer | null = null;
  private lakeWavesLoading: Promise<AudioBuffer | null> | null = null;
  private lastLakeWaveMs = 0;
  private lakeGullsBuffer: AudioBuffer | null = null;
  private lakeGullsLoading: Promise<AudioBuffer | null> | null = null;
  private lastLakeGullMs = 0;
  private dillonSighBuffer: AudioBuffer | null = null;
  private dillonSighLoading: Promise<AudioBuffer | null> | null = null;
  private dillonSighFailed = false;
  private lastDillonSighMs = 0;
  private readonly choirBufferCache = new Map<'tree' | 'daylight', AudioBuffer>();
  private readonly choirBufferLoading = new Map<'tree' | 'daylight', Promise<AudioBuffer | null>>();
  private readonly choirBufferFailed = new Set<'tree' | 'daylight'>();
  private choirEventToken = 0;
  private activeChoir: {
    kind: 'tree' | 'daylight';
    token: number;
    startedMs: number;
    prominenceScale: number;
    fadingOut: boolean;
    gain: GainNode | null;
    sources: AudioScheduledSourceNode[];
    nodes: AudioNode[];
    fadeOutTimer: number | null;
    resumeTimer: number | null;
    cleanup: () => void;
  } | null = null;
  private activeNpcVoice: { src: AudioBufferSourceNode; gain: GainNode; cleanup: () => void } | null = null;
  private activeDillonVoice: {
    sources: AudioScheduledSourceNode[];
    masterGain: GainNode;
    cleanup: () => void;
    endTimer: number | null;
  } | null = null;
  private activeVoiceMessage: {
    sources: AudioScheduledSourceNode[];
    masterGain: GainNode;
    cleanup: () => void;
    endTimer: number | null;
  } | null = null;
  private activeRapVoice: {
    sources: AudioScheduledSourceNode[];
    masterGain: GainNode;
    cleanup: () => void;
    endTimer: number | null;
  } | null = null;
  private readonly pendingCleanupTimers = new Set<number>();
  private thelemaChorusVoices: {
    acolyteIdx: number;
    src: AudioBufferSourceNode;
    gain: GainNode;
    reverbSend: GainNode;
    filter: BiquadFilterNode;
    cleanup: () => void;
  }[] = [];
  private thelemaChorusDesiredCount = 0;

  constructor() {
    this.streetShuffleBag = this.createShuffledBag(STREET_SONGS.length, 0, true);
    this.indoorShuffleBag = this.createShuffledBag(INDOOR_BALLADS.length, 0, true);
  }

  private createShuffledBag(total: number, avoidIndex: number, excludeAvoid = false): number[] {
    const bag: number[] = [];
    for (let i = 0; i < total; i++) {
      if (excludeAvoid && i === avoidIndex && total > 1) continue;
      bag.push(i);
    }
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = bag[i];
      bag[i] = bag[j];
      bag[j] = tmp;
    }
    if (bag.length > 1 && bag[bag.length - 1] === avoidIndex) {
      const swapIdx = Math.floor(Math.random() * (bag.length - 1));
      const tmp = bag[bag.length - 1];
      bag[bag.length - 1] = bag[swapIdx];
      bag[swapIdx] = tmp;
    }
    return bag;
  }

  private drawNextFromBag(bag: number[], total: number, currentIndex: number): number {
    if (total <= 1) return 0;
    if (bag.length === 0) {
      bag.push(...this.createShuffledBag(total, currentIndex, false));
    }
    const next = bag.pop();
    if (next === undefined) return (currentIndex + 1) % total;
    if (next === currentIndex && total > 1) {
      return (next + 1) % total;
    }
    return next;
  }

  private canPlayVoice(isSfx = false): boolean {
    const cap = isSfx ? this.maxConcurrentVoices + 6 : this.maxConcurrentVoices;
    return this.activeVoiceCount < cap;
  }

  private attachVoiceCleanup(
    source: AudioScheduledSourceNode,
    nodes: AudioNode[],
    onAfterEnd?: () => void
  ): () => void {
    this.activeVoiceCount++;
    let cleaned = false;
    const cleanup = (): void => {
      if (cleaned) return;
      cleaned = true;
      this.activeVoiceCount = Math.max(0, this.activeVoiceCount - 1);
      source.onended = null;
      try {
        source.disconnect();
      } catch {
        // Already disconnected or context closed
      }
      for (const node of nodes) {
        try {
          node.disconnect();
        } catch {
          // Already disconnected or context closed
        }
      }
      if (onAfterEnd) onAfterEnd();
    };
    source.onended = cleanup;
    return cleanup;
  }

  /**
   * Safely captures and freezes an AudioParam at its exact live automated value
   * using `cancelAndHoldAtTime` when available (Chrome/Electron/Safari/modern Firefox),
   * falling back cleanly to `cancelScheduledValues` + `setValueAtTime` for older engines or mocks.
   */
  private holdAudioParam(param: AudioParam, now: number, fallbackMin = 0.0005): number {
    const ext = param as AudioParam & { cancelAndHoldAtTime?: (t: number) => AudioParam };
    const raw = Number.isFinite(param.value) ? param.value : fallbackMin;
    try {
      if (typeof ext.cancelAndHoldAtTime === 'function') {
        ext.cancelAndHoldAtTime(now);
      } else {
        param.cancelScheduledValues(now);
        param.setValueAtTime(raw, now);
      }
    } catch {
      param.cancelScheduledValues(now);
      param.setValueAtTime(raw, now);
    }
    return raw;
  }

  private scheduleCleanupTimer(fn: () => void, delayMs: number): number | null {
    if (typeof window === 'undefined') {
      fn();
      return null;
    }
    const id = window.setTimeout(() => {
      this.pendingCleanupTimers.delete(id);
      fn();
    }, Math.max(0, Math.round(delayMs)));
    this.pendingCleanupTimers.add(id);
    return id;
  }

  private clearCleanupTimer(id: number | null): void {
    if (id === null) return;
    this.pendingCleanupTimers.delete(id);
    if (typeof window !== 'undefined') {
      window.clearTimeout(id);
    }
  }

  public isAudioRunning(): boolean {
    return Boolean(this.ctx && this.ctx.state === 'running');
  }

  public unlock(): void {
    if (this.started && this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx
          .resume()
          .then(() => {
            if (
              this.ctx &&
              this.ctx.state === 'running' &&
              this.musicGain &&
              this.mode !== 'silent' &&
              this.usesSampleDeckForMode(this.mode) &&
              !this.guitarDeck.isRunning()
            ) {
              this.guitarDeck.start(this.ctx, this.musicGain);
            }
          })
          .catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.modeFadeGain = this.ctx.createGain();
    this.guitarBus = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();

    this.masterGain.gain.value = this.muted ? 0 : this.mainVolumeBoost;
    this.musicGain.gain.value = this.musicVolume;
    this.modeFadeGain.gain.value = 1;
    this.sfxGain.gain.value = this.sfxVolume;

    // Warm Fender-style Tube Amp Cabinet EQ + Soft Saturation + Tape Delay + Stereo Hall Reverb!
    const ampCabLow = this.ctx.createBiquadFilter();
    ampCabLow.type = 'peaking';
    ampCabLow.frequency.value = 210;
    ampCabLow.Q.value = 0.9;
    ampCabLow.gain.value = 3.2;

    const ampCabHigh = this.ctx.createBiquadFilter();
    ampCabHigh.type = 'lowpass';
    ampCabHigh.frequency.value = 2900;
    ampCabHigh.Q.value = 0.7;

    const tubeWarmth = this.ctx.createWaveShaper();
    tubeWarmth.curve = this.createSoftTubeCurve();

    // Dotted-eighth analog tape echo (390ms)
    const tapeDelay = this.ctx.createDelay(1.0);
    tapeDelay.delayTime.value = 0.39;
    const tapeFeedback = this.ctx.createGain();
    tapeFeedback.gain.value = 0.28;
    const tapeTone = this.ctx.createBiquadFilter();
    tapeTone.type = 'lowpass';
    tapeTone.frequency.value = 1450;
    const tapeWet = this.ctx.createGain();
    tapeWet.gain.value = 0.26;

    this.guitarBus.connect(ampCabLow);
    ampCabLow.connect(tubeWarmth);
    tubeWarmth.connect(ampCabHigh);
    ampCabHigh.connect(this.musicGain);

    // Tape delay loop
    ampCabHigh.connect(tapeDelay);
    tapeDelay.connect(tapeTone);
    tapeTone.connect(tapeFeedback);
    tapeFeedback.connect(tapeDelay);
    tapeTone.connect(tapeWet);
    tapeWet.connect(this.musicGain);

    // Lush dark stereo concert-hall reverb
    this.reverbNode = this.createLushReverb(3.45, 2.15);
    this.noiseBuffer = this.createNoiseBuffer(2.0);

    const reverbWet = this.ctx.createGain();
    reverbWet.gain.value = 0.48;
    this.musicGain.connect(this.modeFadeGain);
    this.modeFadeGain.connect(this.reverbNode);
    this.reverbNode.connect(reverbWet);
    reverbWet.connect(this.masterGain);

    // Subtle master glue compressor
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 3;
    this.modeFadeGain.connect(comp);
    comp.connect(this.masterGain);

    // SFX wet master bus tracks sfxVolume so reverb tails honor the SFX slider smoothly
    this.sfxWetScale = this.ctx.createGain();
    this.sfxWetScale.gain.value = this.sfxVolume;
    this.sfxWetScale.connect(this.reverbNode);

    // Default nocturnal stone-street reverb send on ALL dry SFX (scaled by sfxGain)
    const defaultSfxReverb = this.ctx.createGain();
    defaultSfxReverb.gain.value = 0.34;
    this.sfxGain.connect(defaultSfxReverb);
    defaultSfxReverb.connect(this.reverbNode);

    // Dedicated per-voice extra reverb send (exact 0.34 equivalent at default sfxVolume=0.68, scales to 0 when sfx=0)
    this.sfxReverbSend = this.ctx.createGain();
    this.sfxReverbSend.gain.value = 0.50;
    this.sfxReverbSend.connect(this.sfxWetScale);

    // Dedicated warm lowpass bus for our gothic environment SFX cues (clear nocturnal presence behind calm guitar)
    this.gothicSfxBus = this.ctx.createBiquadFilter();
    this.gothicSfxBus.type = 'lowpass';
    this.gothicSfxBus.frequency.value = 3450;
    this.gothicSfxBus.Q.value = 0.55;
    this.gothicSfxBus.connect(this.sfxGain);

    // Preload real NPC gibberish, Dillon's speech sample, Hairy Magg's beatbox, 6ixxer's subtle voice, tycoon chime & lake shore waves
    void this.ensureNpcGibberishBuffer();
    void this.ensureDillonGibberishBuffer();
    void this.ensureHairyBeatboxBuffer();
    void this.ensureSixxerVoiceBuffer();
    void this.ensureTycoonChimeBuffer();
    void this.ensureLakeWavesBuffer();

    this.sfxGain.connect(this.masterGain);
    // Transparent output safety limiter keeps boosted main volume warm & loud without clipping
    const masterLimiter = this.ctx.createDynamicsCompressor();
    masterLimiter.threshold.value = -3.0;
    masterLimiter.knee.value = 6.0;
    masterLimiter.ratio.value = 12.0;
    masterLimiter.attack.value = 0.003;
    masterLimiter.release.value = 0.14;
    this.worldGate = this.ctx.createGain();
    this.masterGain.connect(this.worldGate);
    this.worldGate.connect(masterLimiter);
    this.finalOutput = masterLimiter;
    masterLimiter.connect(this.ctx.destination);

    this.eerieSfx.attach(this.ctx, this.sfxGain, this.sfxWetScale);
    this.guitarDeck.setMasterGain(0.32);
    this.guitarDeck.setOnPhraseBreak((phrasesPlayed) => this.maybeBeginSubtleMidiInterlude(phrasesPlayed));

    this.started = true;
    void this.preloadRealStringSamples();
    if (this.mode !== 'silent') {
      if (!this.usesSampleDeckForMode(this.mode)) {
        this.swellMusicGain(this.ctx.currentTime, 0.75, 1.0);
      }
      this.startActiveMusicEngine();
    }
  }

  /**
   * Plays a low-volume vintage payphone telephone ring when Dillon passes an unanswered corner payphone.
   * Uses `./sfx/telephone-ring.mp3` if bundled, or a realistic dual-gong mechanical telephone bell synthesis.
   */
  public playPayphoneRing(volume = 0.2): void {
    if (this.muted || this.sfxVolume <= 0.01) return;
    if (!this.ctx || !this.sfxGain) return;
    if (this.ctx.state === 'suspended') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const targetVol = Math.max(0.05, Math.min(0.42, volume));

    // Lazy-attempt optional local sample once
    if (!this.payphoneRingBuffer && !this.payphoneRingLoading && typeof fetch === 'function') {
      this.payphoneRingLoading = true;
      void fetch(resolveAssetUrl('./audio/sfx/telephone-ring.mp3'))
        .then((r) => (r.ok ? r.arrayBuffer() : null))
        .then((ab) => (ab && this.ctx ? this.ctx.decodeAudioData(ab) : null))
        .then((buf) => {
          if (buf) this.payphoneRingBuffer = buf;
        })
        .catch(() => {
          // Use crisp synthesized Bell mechanical ringer fallback
        });
    }

    if (this.payphoneRingBuffer) {
      try {
        const src = ctx.createBufferSource();
        src.buffer = this.payphoneRingBuffer;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(targetVol, now + 0.04);
        const dur = Math.min(2.4, this.payphoneRingBuffer.duration);
        g.gain.setValueAtTime(targetVol, now + Math.max(0.2, dur - 0.18));
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(g);
        g.connect(this.sfxGain);
        if (this.sfxReverbSend) g.connect(this.sfxReverbSend);
        src.start(now);
        src.stop(now + dur + 0.05);
        return;
      } catch {
        // Fallback to synthesized Bell telephone ring below
      }
    }

    // Authentic vintage North American Bell payphone twin-gong ring (two bursts at 20Hz clapper cadence)
    const bursts: [number, number][] = [
      [0.0, 0.58],
      [0.82, 0.58]
    ];
    for (const [offset, dur] of bursts) {
      const start = now + offset;
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, start);
      bus.gain.linearRampToValueAtTime(targetVol * 0.55, start + 0.025);
      bus.gain.setValueAtTime(targetVol * 0.55, start + dur - 0.06);
      bus.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.14);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1850;
      bp.Q.value = 1.4;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 20.5; // Classic 20Hz mechanical clapper flutter
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = targetVol * 0.32;
      lfo.connect(lfoGain);
      lfoGain.connect(bus.gain);

      const partials: [number, number][] = [
        [1480, 0.55],
        [2095, 0.42],
        [2960, 0.24],
        [440, 0.18]
      ];
      const oscs: OscillatorNode[] = [];
      for (const [freq, amp] of partials) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const og = ctx.createGain();
        og.gain.value = amp;
        osc.connect(og);
        og.connect(bp);
        osc.start(start);
        osc.stop(start + dur + 0.16);
        oscs.push(osc);
      }
      bp.connect(bus);
      bus.connect(this.sfxGain);
      if (this.sfxReverbSend) bus.connect(this.sfxReverbSend);
      lfo.start(start);
      lfo.stop(start + dur + 0.16);
    }
  }

  private async ensureTimbreLoaded(timbre: StringTimbre): Promise<void> {
    if (this.loadedTimbres.has(timbre) || !this.ctx || typeof fetch !== 'function') return;
    this.loadedTimbres.add(timbre);
    const ctx = this.ctx;
    const spec = SAMPLE_BANKS[timbre];
    if (!spec) return;

    await Promise.all(
      spec.anchors.map(async (anchor) => {
        try {
          const url = `${SAMPLE_SOUNDFONT_BASE}/${spec.soundfontInst}/${anchor.note}.mp3`;
          const resp = await fetch(url, { mode: 'cors' });
          if (!resp.ok) return;
          const arr = await resp.arrayBuffer();
          if (!this.ctx || this.ctx !== ctx) return;
          const decoded = await ctx.decodeAudioData(arr);
          this.realSamples[timbre].push({ midi: anchor.midi, buffer: decoded });
        } catch {
          // Offline or blocked: seamlessly uses physical Karplus-Strong fallback
        }
      })
    );
  }

  private async preloadRealStringSamples(): Promise<void> {
    if (this.sampleLoadStarted || !this.ctx || typeof fetch !== 'function') return;
    this.sampleLoadStarted = true;
    // Defer heavy secondary instruments until a song actually needs them!
    // Only warm the two core guitar timbres initially.
    await Promise.all([
      this.ensureTimbreLoaded('nylon_acoustic'),
      this.ensureTimbreLoaded('electric_clean')
    ]);
  }

  public getLoadedSampleCount(): number {
    return (Object.values(this.realSamples) as { midi: number; buffer: AudioBuffer }[][]).reduce(
      (sum, arr) => sum + arr.length,
      0
    );
  }

  private clearMidiInterludeTimer(): void {
    if (this.midiInterludeBreakTimer !== null) {
      window.clearTimeout(this.midiInterludeBreakTimer);
      this.midiInterludeBreakTimer = null;
    }
  }

  /**
   * Called by GuitarSampleDeck ONLY during a silent break after a slow guitar phrase has
   * completely faded out. Every 2-3 phrases, subtly substitutes 1 slow, drumless, hushed
   * nocturnal MIDI/SoundFont interlude INSTEAD of the next guitar recording (never overlapping!).
   */
  private maybeBeginSubtleMidiInterlude(phrasesPlayed: number): boolean {
    if (this.activeChoir !== null) return false;
    if (!this.started || !this.ctx || !this.musicGain || !this.usesSampleDeckForMode(this.mode)) {
      return false;
    }
    if (phrasesPlayed < this.phrasesUntilMidiInterlude) {
      return false;
    }

    // Stop guitar deck cleanly during the silence before fading in the slow MIDI interlude
    this.guitarDeck.stop(0.35);
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = true;
    this.midiInterludeBarsLeft = 10 + Math.floor(Math.random() * 5); // 10-14 serene bars
    this.phrasesUntilMidiInterlude = 2 + Math.floor(Math.random() * 2); // 2-3 guitar phrases next time

    // Pick only from the slowest, calmest arrangements (stepMs >= 430)
    const slowIndices = STREET_SONGS.map((s, idx) => ({ s, idx }))
      .filter((x) => x.s.stepMs >= 430)
      .map((x) => x.idx);
    if (slowIndices.length > 0) {
      this.moodIndex = slowIndices[Math.floor(Math.random() * slowIndices.length)];
    }
    this.chordIndex = 0;
    this.barStep = 0;

    // Slow gentle swell into the hushed MIDI interlude
    this.swellMusicGain(this.ctx.currentTime, 2.4, 0.52);
    this.startSequencer();
    return true;
  }

  private finishSubtleMidiInterlude(): void {
    this.midiInterludeActive = false;
    this.stopSequencer();
    this.clearMidiInterludeTimer();

    if (!this.started || !this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    this.fadeMusicGainDown(now, 2.5);

    // Leave a calm silent breathing break (4.5-7.5s) before softly drifting back to slowed guitar
    const breakMs = 4500 + Math.round(Math.random() * 3000);
    this.midiInterludeBreakTimer = window.setTimeout(() => {
      this.midiInterludeBreakTimer = null;
      if (!this.started || !this.ctx || !this.musicGain || this.mode === 'silent') return;
      if (this.usesSampleDeckForMode(this.mode)) {
        this.swellMusicGain(this.ctx.currentTime, 2.2, 1.0);
        this.guitarDeck.start(this.ctx, this.musicGain);
      }
    }, 2550 + breakMs);
  }

  /** Smoothly fades `musicGain` from its exact live automated level down to near-zero (never clicks). */
  private fadeMusicGainDown(fromNow: number, durationSec = 0.6): void {
    if (!this.ctx || !this.musicGain) return;
    const g = this.musicGain.gain;
    const dur = Math.max(0.05, durationSec);
    const held = this.holdAudioParam(g, fromNow, Math.max(0.0005, this.musicVolume));
    if (held <= 0.0006) {
      g.linearRampToValueAtTime(0.0005, fromNow + Math.min(0.06, dur));
      return;
    }
    const safeStart = Math.max(0.0006, held);
    if (held <= 0) {
      g.setValueAtTime(safeStart, fromNow);
    }
    g.exponentialRampToValueAtTime(0.0005, fromNow + dur);
  }

  /**
   * Smoothly glides `musicGain` from its CURRENT live automated value to `targetGain`
   * without snapping down to near-zero (ideal when crossfading already-playing tracks or
   * reversing a mid-fade transition cleanly).
   */
  private rampMusicGainTo(fromNow: number, targetGain: number, durationSec = 0.55): void {
    if (!this.ctx || !this.musicGain) return;
    const g = this.musicGain.gain;
    const dur = Math.max(0.06, durationSec);
    const target = Math.max(0, Math.min(1, targetGain));
    const held = this.holdAudioParam(g, fromNow, 0.0005);

    if (target <= 0.001) {
      g.linearRampToValueAtTime(target, fromNow + dur);
      return;
    }
    if (held < target * 0.15) {
      // Coming up from silence/deep dip: gentle S-shaped exponential -> linear swell
      const startVal = Math.max(0.0005, held);
      if (held < 0.0005) {
        g.setValueAtTime(startVal, fromNow);
      }
      const mid = Math.max(startVal * 1.4, target * 0.3);
      g.exponentialRampToValueAtTime(Math.min(target, mid), fromNow + dur * 0.42);
      g.linearRampToValueAtTime(target, fromNow + dur);
    } else {
      g.linearRampToValueAtTime(target, fromNow + dur);
    }
  }

  private swellMusicGain(fromNow: number, durationSec = 1.6, scale = 1.0): void {
    if (!this.ctx || !this.musicGain) return;
    const target = this.musicVolume * scale;
    const g = this.musicGain.gain;
    this.holdAudioParam(g, fromNow, 0.0005);
    if (target <= 0.0015) {
      g.linearRampToValueAtTime(target, fromNow + 0.14);
      return;
    }
    const mid = Math.max(0.002, target * 0.28);
    g.setValueAtTime(0.0005, fromNow);
    g.exponentialRampToValueAtTime(mid, fromNow + durationSec * 0.4);
    g.linearRampToValueAtTime(target, fromNow + durationSec);
  }

  private usesSampleDeckForMode(mode: MusicMode): boolean {
    // Strictly mutually exclusive: real recorded CC0 guitar stems play on streets, title & interiors
    // (with occasional non-overlapping hushed MIDI interludes during natural silent breaks).
    return mode === 'streets' || mode === 'title_nocturne' || mode === 'indoor_traditional';
  }

  private startActiveMusicEngine(): void {
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = false;
    if (!this.ctx || !this.musicGain || this.mode === 'silent') {
      this.stopSequencer();
      this.guitarDeck.stop(0.55);
      return;
    }
    if (this.usesSampleDeckForMode(this.mode)) {
      // STRICTLY stop generated MIDI sequencer so two songs NEVER overlap!
      this.stopSequencer();
      this.guitarDeck.start(this.ctx, this.musicGain);
    } else {
      this.guitarDeck.stop(0.2);
      this.startSequencer();
    }
  }

  private smoothCrossfadeSwitch(onAtDip: () => void, fadeOutSec = 0.62, fadeInSec = 0.78): void {
    if (this.modeTransitionTimer !== null) {
      window.clearTimeout(this.modeTransitionTimer);
      this.modeTransitionTimer = null;
    }
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = false;
    this.stopSequencer();

    if (!this.started || !this.ctx || !this.musicGain) {
      onAtDip();
      return;
    }

    const now = this.ctx.currentTime;
    const outDur = Math.max(0.18, fadeOutSec);
    const inDur = Math.max(0.25, fadeInSec);
    this.fadeMusicGainDown(now, outDur);

    // If leaving a GuitarSampleDeck mode for a sequencer mode or silence, fade the deck down in lockstep
    // so zero residual guitar audio can ever bleed back in when musicGain swells for the incoming mode!
    if (this.guitarDeck.isRunning() && !this.usesSampleDeckForMode(this.mode)) {
      this.guitarDeck.stop(Math.max(0.14, outDur * 0.88));
    }

    const dipDelayMs = Math.ceil((outDur + 0.03) * 1000);
    this.modeTransitionTimer = window.setTimeout(() => {
      this.modeTransitionTimer = null;
      onAtDip();
      if (this.mode !== 'silent' && this.ctx && this.musicGain) {
        const t = this.ctx.currentTime;
        this.swellMusicGain(t, inDur, 1.0);
        this.startActiveMusicEngine();
      } else {
        this.stopSequencer();
        this.guitarDeck.stop(0.35);
      }
    }, dipDelayMs);
  }

  public setMode(mode: MusicMode): void {
    if (this.mode === mode) return;
    if (this.modeTransitionTimer !== null) {
      window.clearTimeout(this.modeTransitionTimer);
      this.modeTransitionTimer = null;
    }

    const prevMode = this.mode;
    this.mode = mode;

    // If a prominent choir is playing:
    // - Preserve a freshly triggered Daylight Ending choir if the caller switches mode to 'daytime_toronto'
    //   right alongside starting the choir; update target mode so music resumes cleanly afterwards.
    // - Otherwise (especially 'silent', 'title_nocturne', or any mode reset), stop the choir & clear its timers cleanly!
    if (this.activeChoir !== null) {
      const keepForDaylightTransition =
        this.activeChoir.kind === 'daylight' &&
        mode === 'daytime_toronto' &&
        Date.now() - this.activeChoir.startedMs < 4000;
      if (keepForDaylightTransition) {
        this.clearMidiInterludeTimer();
        this.midiInterludeActive = false;
        this.barStep = 0;
        this.chordIndex = 0;
        return;
      }
      this.stopChoir(mode === 'silent' ? 0.35 : 0.55);
    }

    if (!this.started || !this.ctx || !this.musicGain) {
      this.clearMidiInterludeTimer();
      this.midiInterludeActive = false;
      this.barStep = 0;
      this.chordIndex = 0;
      return;
    }

    const now = this.ctx.currentTime;
    // Silky-smooth musical fade-in from silence (or reversing a mid-dip transition cleanly)
    if (prevMode === 'silent' && mode !== 'silent') {
      this.clearMidiInterludeTimer();
      this.midiInterludeActive = false;
      this.barStep = 0;
      this.chordIndex = 0;
      this.rampMusicGainTo(now, this.musicVolume, 0.75);
      this.startActiveMusicEngine();
      return;
    }

    // If both old & new mode use GuitarSampleDeck (e.g. Title -> Streets or Streets <-> Indoor),
    // keep the calm nocturnal flow without abrupt cuts, dead gaps, or overlap!
    if (this.usesSampleDeckForMode(prevMode) && this.usesSampleDeckForMode(mode)) {
      if (this.midiInterludeActive) {
        // Crossfade smoothly right out of the hushed MIDI interlude into the calm guitar deck (no 7s dead gap!)
        this.smoothCrossfadeSwitch(() => {
          this.barStep = 0;
          this.chordIndex = 0;
        }, 0.65, 0.9);
      } else if (this.midiInterludeBreakTimer !== null || !this.guitarDeck.isRunning()) {
        this.clearMidiInterludeTimer();
        this.stopSequencer();
        this.rampMusicGainTo(now, this.musicVolume, 0.85);
        this.guitarDeck.start(this.ctx, this.musicGain);
      } else {
        this.stopSequencer();
        this.rampMusicGainTo(now, this.musicVolume, 0.55);
        this.guitarDeck.crossfadeToNext(2.4);
      }
      return;
    }

    this.smoothCrossfadeSwitch(() => {
      this.barStep = 0;
      this.chordIndex = 0;
    });
  }

  public getMode(): MusicMode {
    return this.mode;
  }

  public getCurrentStreetMood(): StreetMood {
    return STREET_SONGS[this.moodIndex % STREET_SONGS.length].name;
  }

  public getCurrentSongSummary(): {
    title: string;
    subtitle: string;
    section: string;
    trackIndex: number;
    totalTracks: number;
  } {
    if (this.usesSampleDeckForMode(this.mode) && this.started && !this.midiInterludeActive) {
      const deckTrack = this.guitarDeck.getCurrentTrack();
      return {
        title: deckTrack.title,
        subtitle: `Slow Nocturnal Guitar • ${deckTrack.mood}`,
        section: 'Ambient Fade',
        trackIndex: deckTrack.index + 1,
        totalTracks: deckTrack.total
      };
    }
    if (this.mode === 'title_nocturne') {
      const slot = FLAT_TITLE_BARS[this.chordIndex % FLAT_TITLE_BARS.length];
      return {
        title: 'Nocturne of Toronno',
        subtitle: 'Nylon, Clean Electric & Solo Cello',
        section: slot.section.kind,
        trackIndex: 1,
        totalTracks: STREET_SONGS.length
      };
    }
    if (this.mode === 'indoor_traditional') {
      const ballad = INDOOR_BALLADS[this.indoorBalladIndex % INDOOR_BALLADS.length];
      const flat = FLAT_INDOOR_BALLADS[this.indoorBalladIndex % FLAT_INDOOR_BALLADS.length];
      const slot = flat[this.chordIndex % flat.length];
      return {
        title: ballad.name,
        subtitle: 'Traditional Acoustic Guitar & Chamber Strings',
        section: slot.section.kind,
        trackIndex: (this.indoorBalladIndex % INDOOR_BALLADS.length) + 1,
        totalTracks: INDOOR_BALLADS.length
      };
    }
    const idx = this.moodIndex % STREET_SONGS.length;
    const song = STREET_SONGS[idx];
    const flat = FLAT_STREET_SONGS[idx];
    const slot = flat[this.chordIndex % flat.length];
    return {
      title: song.name,
      subtitle: song.subtitle,
      section: slot.section.kind,
      trackIndex: idx + 1,
      totalTracks: STREET_SONGS.length
    };
  }

  public playGuitarTrackByIndex(index: number): string | null {
    this.unlock();
    if (!this.ctx || !this.musicGain) return null;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    if (this.modeTransitionTimer !== null) {
      window.clearTimeout(this.modeTransitionTimer);
      this.modeTransitionTimer = null;
    }
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = false;
    this.stopChoir(0.45);
    this.stopSequencer();
    this.rampMusicGainTo(this.ctx.currentTime, this.musicVolume, 0.45);
    const track = this.guitarDeck.playTrackByIndex(index, 0.45, this.ctx, this.musicGain);
    return track ? track.title : null;
  }

  private switchStreetSampleMood(dir: 'next' | 'prev'): void {
    if (this.modeTransitionTimer !== null) {
      window.clearTimeout(this.modeTransitionTimer);
      this.modeTransitionTimer = null;
    }
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = false;
    this.stopChoir(0.45);
    this.stopSequencer();
    if (!this.ctx || !this.musicGain) return;
    this.rampMusicGainTo(this.ctx.currentTime, this.musicVolume, 0.55);
    if (!this.guitarDeck.isRunning()) {
      this.guitarDeck.start(this.ctx, this.musicGain);
    } else if (dir === 'next') {
      this.guitarDeck.crossfadeToNext(0.85);
    } else {
      this.guitarDeck.crossfadeToPrev(0.85);
    }
  }

  public cycleStreetMood(): StreetMood {
    this.moodIndex = (this.moodIndex + 1) % STREET_SONGS.length;
    this.chordIndex = 0;
    this.barStep = 0;
    if (this.started && this.mode === 'streets') {
      if (this.usesSampleDeckForMode(this.mode)) {
        this.switchStreetSampleMood('next');
      } else {
        this.crossfadeRestartSequencer();
      }
    }
    return this.getCurrentStreetMood();
  }

  public nextStreetMood(): StreetMood {
    return this.cycleStreetMood();
  }

  public prevStreetMood(): StreetMood {
    this.moodIndex = (this.moodIndex - 1 + STREET_SONGS.length) % STREET_SONGS.length;
    this.chordIndex = 0;
    this.barStep = 0;
    if (this.started && this.mode === 'streets') {
      if (this.usesSampleDeckForMode(this.mode)) {
        this.switchStreetSampleMood('prev');
      } else {
        this.crossfadeRestartSequencer();
      }
    }
    return this.getCurrentStreetMood();
  }

  private crossfadeRestartSequencer(): void {
    this.smoothCrossfadeSwitch(() => {
      this.chordIndex = 0;
      this.barStep = 0;
    });
  }

  public setVolumes(music: number, sfx: number, muted: boolean): void {
    const wasMuted = this.muted;
    this.musicVolume = Math.max(0, Math.min(1, music));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.muted = muted;
    this.adjustFinaleVolume();
    if (muted && this.activeChoir !== null) {
      this.stopChoir(0.25);
    }
    if (this.ctx && this.masterGain && this.musicGain && this.sfxGain) {
      const now = this.ctx.currentTime;
      this.holdAudioParam(this.masterGain.gain, now, wasMuted ? 0 : this.mainVolumeBoost);
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.mainVolumeBoost, now, 0.045);

      if (
        this.modeTransitionTimer === null &&
        this.midiInterludeBreakTimer === null &&
        this.activeChoir === null &&
        this.mode !== 'silent'
      ) {
        const scale = this.midiInterludeActive ? 0.52 : 1.0;
        this.holdAudioParam(this.musicGain.gain, now, this.musicVolume * scale);
        this.musicGain.gain.setTargetAtTime(this.musicVolume * scale, now, 0.09);
      } else if (this.activeChoir && this.activeChoir.gain && !this.activeChoir.fadingOut) {
        const targetChoir = Math.max(0.0005, this.musicVolume * this.activeChoir.prominenceScale);
        this.holdAudioParam(this.activeChoir.gain.gain, now, targetChoir);
        this.activeChoir.gain.gain.setTargetAtTime(targetChoir, now, 0.09);
      }

      this.holdAudioParam(this.sfxGain.gain, now, this.sfxVolume);
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, now, 0.045);
      if (this.sfxWetScale) {
        this.holdAudioParam(this.sfxWetScale.gain, now, this.sfxVolume);
        this.sfxWetScale.gain.setTargetAtTime(this.sfxVolume, now, 0.055);
      }

      // If unmuted while inside Thelema Hall, gracefully fade in any queued acolyte chorus voices
      if (wasMuted && !muted && this.thelemaChorusDesiredCount > 0) {
        this.setThelemaChorusIntensity(this.thelemaChorusDesiredCount);
      }
    }
  }

  /** Smoothly stops all active music, choirs, voices, ambient beds, and pending timers cleanly. */
  public stopAll(fadeSec = 0.35): void {
    this.endFinale();
    const fade = Math.max(0.05, fadeSec);
    if (this.modeTransitionTimer !== null) {
      window.clearTimeout(this.modeTransitionTimer);
      this.modeTransitionTimer = null;
    }
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = false;
    this.stopChoir(fade);
    this.stopSequencer();
    this.guitarDeck.stop(fade);
    this.stopNpcGibberish();
    this.stopThelemaChorus(fade);
    this.eerieSfx.stopAll(fade);
  }

  public dispose(): void {
    this.stopAll(0.06);
    for (const tid of this.pendingCleanupTimers) {
      if (typeof window !== 'undefined') {
        window.clearTimeout(tid);
      }
    }
    this.pendingCleanupTimers.clear();
    this.guitarDeck = new GuitarSampleDeck();
    this.sfxReverbSend = null;
    this.sfxWetScale = null;
    if (this.gothicSfxBus) {
      try {
        this.gothicSfxBus.disconnect();
      } catch {
        // Already disconnected
      }
      this.gothicSfxBus = null;
    }
    this.gothicSfxCache.clear();
    this.gothicSfxLoading.clear();
    this.gothicSfxFailed.clear();
    this.gothicSfxLastPlayed.clear();
    this.crowCawCache.clear();
    this.crowCawLoading.clear();
    this.crowCawFailed.clear();
    this.npcGibberishBuffer = null;
    this.dillonGibberishBuffer = null;
    this.hairyBeatboxBuffer = null;
    this.sixxerVoiceBuffer = null;
    this.sixxerVoiceLoading = null;
    this.tycoonChimeBuffer = null;
    this.tycoonChimeLoading = null;
    this.lakeWavesBuffer = null;
    this.lakeWavesLoading = null;
    this.lastLakeWaveMs = 0;
    this.lakeGullsBuffer = null;
    this.lakeGullsLoading = null;
    this.lastLakeGullMs = 0;
    this.npcGibberishLoading = null;
    this.dillonSighBuffer = null;
    this.dillonSighLoading = null;
    this.dillonSighFailed = false;
    this.lastDillonSighMs = 0;
    this.choirBufferCache.clear();
    this.choirBufferLoading.clear();
    this.choirBufferFailed.clear();
    this.choirEventToken++;
    this.loadedTimbres.clear();
    this.sampleLoadStarted = false;
    for (const k of Object.keys(this.realSamples) as StringTimbre[]) {
      this.realSamples[k] = [];
    }
    this.gothicAmbientLastPlayed = 0;
    this.activeGothicVoices = 0;
    this.eerieSfx.dispose();
    this.eerieSfx = new EerieSfxBank(0.11, './sfx/eerie');
    this.stringCache.clear();
    this.activeVoiceCount = 0;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.started = false;
  }

  private createSoftTubeCurve(): Float32Array<ArrayBuffer> {
    const n = 512;
    const buf = new ArrayBuffer(n * 4);
    const curve = new Float32Array(buf);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * 1.45);
    }
    return curve;
  }

  private createNoiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink-tinted noise (much more organic than harsh white noise!)
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.08) * 1.6));
    }
    return buffer;
  }

  private createLushReverb(duration: number, decay: number): ConvolverNode {
    const ctx = this.ctx!;
    const length = Math.floor(ctx.sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * Math.min(1, i / (ctx.sampleRate * 0.025));
        const raw = (Math.random() * 2 - 1) * env;
        lp = lp * 0.65 + raw * 0.35; // Dark velvety hall tail
        data[i] = lp;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  // ===== KARPLUS-STRONG PHYSICAL STRING MODELING (Real Guitar & Bass!) =====
  private getPluckedStringBuffer(midi: number, timbre: StringTimbre): AudioBuffer {
    const key = `${timbre}_${midi}`;
    const cached = this.stringCache.get(key);
    if (cached) return cached;

    const ctx = this.ctx!;
    const sr = ctx.sampleRate;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const duration = timbre === 'warm_bass' ? 2.6 : timbre === 'nylon_acoustic' ? 2.8 : 3.1;
    const totalSamples = Math.floor(sr * duration);
    const buffer = ctx.createBuffer(1, totalSamples, sr);
    const out = buffer.getChannelData(0);

    const period = Math.max(4, Math.round(sr / freq));
    const ring = new Float32Array(period);

    // Warm filtered pick/finger excitation (zero harsh digital click)
    let prevNoise = 0;
    const pickSmooth = timbre === 'nylon_acoustic' ? 0.72 : timbre === 'warm_bass' ? 0.85 : 0.56;
    for (let i = 0; i < period; i++) {
      const raw = Math.random() * 2 - 1;
      prevNoise = prevNoise * pickSmooth + raw * (1 - pickSmooth);
      // Slight pick-position comb notch (authentic guitar pickup/bridge placement!)
      const harmonic = Math.sin((i / period) * Math.PI * 2) * (timbre === 'warm_bass' ? 0.35 : 0.14);
      ring[i] = prevNoise * 0.85 + harmonic;
    }

    // Damping & string stiffness parameters per real instrument
    const decay =
      timbre === 'warm_bass'
        ? 0.9965
        : timbre === 'nylon_acoustic'
          ? 0.9945
          : timbre === 'lead_overdrive'
            ? 0.9978
            : 0.9968;
    const blend = timbre === 'warm_bass' ? 0.62 : timbre === 'nylon_acoustic' ? 0.58 : 0.48;

    let ptr = 0;
    let last = ring[period - 1];
    let dcBlockIn = 0;
    let dcBlockOut = 0;

    for (let i = 0; i < totalSamples; i++) {
      const cur = ring[ptr];
      const filtered = (cur * (1 - blend) + last * blend) * decay;
      last = cur;
      ring[ptr] = filtered;
      ptr = (ptr + 1) % period;

      // Gentle DC blocker + smooth attack/release fade
      const dc = filtered - dcBlockIn + 0.995 * dcBlockOut;
      dcBlockIn = filtered;
      dcBlockOut = dc;

      const att = i < 180 ? i / 180 : 1;
      const rel = i > totalSamples - 1600 ? (totalSamples - i) / 1600 : 1;
      out[i] = dc * att * rel;
    }

    // Cap cache size cleanly
    if (this.stringCache.size > 160) {
      const firstKey = this.stringCache.keys().next().value;
      if (firstKey) this.stringCache.delete(firstKey);
    }
    this.stringCache.set(key, buffer);
    return buffer;
  }

  private playStringNote(
    time: number,
    midi: number,
    timbre: StringTimbre,
    gainAmt: number,
    detuneCents = 0,
    bendFromCents = 0,
    isSfx = false
  ): void {
    if (!this.ctx || !this.musicGain || !this.guitarBus) return;
    if (!this.canPlayVoice(isSfx)) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();

    // Prefer REAL studio-recorded MP3 guitar / bass / cello samples when decoded!
    // Lazily fetch this instrument bank on demand when first used by a song.
    if (!this.loadedTimbres.has(timbre)) {
      void this.ensureTimbreLoaded(timbre);
    }
    const bank = this.realSamples[timbre];
    let usingRealSample = false;
    if (bank && bank.length > 0) {
      let best = bank[0];
      let bestDiff = Math.abs(midi - best.midi);
      for (let i = 1; i < bank.length; i++) {
        const d = Math.abs(midi - bank[i].midi);
        if (d < bestDiff) {
          best = bank[i];
          bestDiff = d;
        }
      }
      src.buffer = best.buffer;
      src.playbackRate.setValueAtTime(Math.pow(2, (midi - best.midi) / 12), time);
      usingRealSample = true;
    } else {
      const fbTimbre: StringTimbre =
        timbre === 'cello' || timbre === 'viola' || timbre === 'steel_acoustic'
          ? 'nylon_acoustic'
          : timbre === 'acoustic_bass'
            ? 'warm_bass'
            : timbre === 'muted_electric'
              ? 'electric_clean'
              : timbre;
      src.buffer = this.getPluckedStringBuffer(midi, fbTimbre);
    }

    if (bendFromCents !== 0) {
      src.detune.setValueAtTime(bendFromCents, time);
      src.detune.linearRampToValueAtTime(detuneCents, time + 0.18);
    } else if (detuneCents !== 0) {
      src.detune.setValueAtTime(detuneCents, time);
    }

    const gain = ctx.createGain();
    const boost = usingRealSample ? 1.55 : 1.0;
    const peak = Math.max(0.001, gainAmt * boost);
    if (timbre === 'cello' || timbre === 'viola') {
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.45);
      gain.gain.linearRampToValueAtTime(peak * 0.85, time + 2.1);
      gain.gain.exponentialRampToValueAtTime(0.0004, time + 3.4);
    } else {
      gain.gain.setValueAtTime(0.0004, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.006);
      if (usingRealSample) {
        gain.gain.linearRampToValueAtTime(peak * 0.85, time + 1.6);
        gain.gain.exponentialRampToValueAtTime(0.0004, time + 3.2);
      }
    }

    const nodesToDisconnect: AudioNode[] = [gain];
    src.connect(gain);
    if (timbre === 'warm_bass' || timbre === 'acoustic_bass') {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = usingRealSample ? 720 : 440;
      gain.connect(lp);
      lp.connect(this.musicGain);
      nodesToDisconnect.push(lp);
    } else if (timbre === 'cello' || timbre === 'viola') {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = timbre === 'viola' ? 2400 : 1800;
      gain.connect(lp);
      lp.connect(this.musicGain);
      nodesToDisconnect.push(lp);
    } else {
      gain.connect(this.guitarBus);
    }

    const cleanup = this.attachVoiceCleanup(src, nodesToDisconnect);
    try {
      src.start(time);
      if (usingRealSample) {
        src.stop(time + 3.5);
      }
    } catch {
      cleanup();
    }
  }

  private startSequencer(): void {
    this.stopSequencer();
    const streetSong = STREET_SONGS[this.moodIndex % STREET_SONGS.length];
    const indoorBallad = INDOOR_BALLADS[this.indoorBalladIndex % INDOOR_BALLADS.length];
    const baseStepMs =
      this.mode === 'title_nocturne'
        ? 560
        : this.mode === 'streets'
          ? streetSong.stepMs
          : this.mode === 'indoor_traditional'
            ? indoorBallad.stepMs
            : this.mode === 'citadel'
              ? 495
              : this.mode === 'burning'
                ? 315
                : 390;
    // Slow down subtle MIDI interludes by ~28% so they feel spacious, unhurried, and calm
    const stepMs = this.midiInterludeActive ? Math.round(baseStepMs * 1.28) : baseStepMs;

    this.tickMusic();
    this.stepTimer = window.setInterval(() => this.tickMusic(), stepMs);
  }

  private stopSequencer(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private midiToFreq(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private performSectionBar(
    now: number,
    step: number,
    slot: FlattenedSongBar,
    strumTimbre: StringTimbre,
    arpTimbre: StringTimbre,
    bassTimbre: 'warm_bass' | 'acoustic_bass',
    bendCents: number
  ): void {
    const { section, bar } = slot;
    const dyn = section.intensity;

    // 1. Warm Bass foundation (root on beat 0, gentle fifth/passing pulse on beats 3 & 6)
    if (step === 0 || (dyn >= 0.65 && (step === 3 || step === 6))) {
      const bassMidi = step === 6 ? bar.bass + 7 : bar.bass;
      this.playStringNote(now, bassMidi, bassTimbre, (step === 0 ? 0.42 : 0.27) * dyn);
    }

    // 2. Rolled guitar chord strum on beat 0 + warm bowed cello/viola swell underneath!
    if (step === 0) {
      bar.strum.forEach((m, idx) => {
        this.playStringNote(now + idx * 0.034, m, strumTimbre, 0.145 * dyn, (idx - 1.5) * 2.4);
      });
      if (dyn >= 0.52) {
        this.playVelvetPad(now, [bar.strum[0], bar.strum[1], bar.strum[2]], 3.6, 0.048 * dyn);
      }
    }

    // 3. Fingerpicked / palm-muted guitar arpeggio across all 8 steps
    if (step !== 0) {
      const arpMidi = bar.arp[step % bar.arp.length];
      if (arpMidi > 0) {
        const vel = (step % 2 === 0 ? 0.19 : 0.135) * (0.72 + dyn * 0.32);
        this.playStringNote(now, arpMidi, arpTimbre, vel, (Math.random() - 0.5) * 3.5);
      }
    }

    // 4. Expressive melodic lead guitar / viola phrase (honors 0 rests for human phrasing!)
    const melMidi = bar.melody[step % bar.melody.length];
    if (melMidi > 0) {
      const applyBend = bendCents !== 0 && (step === 2 || step === 5 || step === 6) ? bendCents : 0;
      this.playStringNote(now + 0.018, melMidi, section.leadTimbre, 0.165 * dyn, 2, applyBend);
    }

    // 5. Shimmering Chorus/Bridge upper counter-guitar harmonic chime on beats 2 & 6
    if (bar.counter && bar.counter.length > 0 && (step === 2 || step === 6) && dyn >= 0.78) {
      const cMidi = bar.counter[(step === 2 ? 0 : 2) % bar.counter.length];
      if (cMidi > 0) {
        this.playStringNote(now + 0.025, cMidi, 'electric_clean', 0.1 * dyn, -3);
      }
    }

    // 6. Soft brushed alt-rock drums (disabled completely during hushed MIDI interludes!)
    if (section.drums && !this.midiInterludeActive) {
      if (step === 0 || step === 5) this.playSoftKick(now, 0.12 * dyn);
      if (step === 4) this.playBrushSnare(now, 0.075 * dyn);
      if (step % 2 === 0) this.playWarmRide(now, 0.022 * dyn);
    }
  }

  private tickMusic(): void {
    if (!this.ctx || !this.musicGain || this.muted || this.ctx.state !== 'running') return;
    // Slight organic human groove jitter (+0..16ms)
    const human = Math.random() * 0.016;
    const now = this.ctx.currentTime + 0.03 + human;
    const step = this.barStep % 8;

    if (this.mode === 'title_nocturne') {
      const slot = FLAT_TITLE_BARS[this.chordIndex % FLAT_TITLE_BARS.length];
      this.performSectionBar(now, step, slot, 'nylon_acoustic', 'nylon_acoustic', 'acoustic_bass', 0);
    } else if (this.mode === 'streets') {
      const songIdx = this.moodIndex % STREET_SONGS.length;
      const song = STREET_SONGS[songIdx];
      const flat = FLAT_STREET_SONGS[songIdx];
      const slot = flat[this.chordIndex % flat.length];
      this.performSectionBar(now, step, slot, song.strumTimbre, song.arpTimbre, song.bassTimbre, song.bendCents);
    } else if (this.mode === 'indoor_traditional') {
      const bIdx = this.indoorBalladIndex % INDOOR_BALLADS.length;
      const ballad = INDOOR_BALLADS[bIdx];
      const flat = FLAT_INDOOR_BALLADS[bIdx];
      const slot = flat[this.chordIndex % flat.length];
      this.performSectionBar(now, step, slot, ballad.strumTimbre, ballad.arpTimbre, 'acoustic_bass', 0);
    } else if (this.mode === 'citadel') {
      const slot = FLAT_CITADEL_BARS[this.chordIndex % FLAT_CITADEL_BARS.length];
      this.performSectionBar(now, step, slot, 'electric_clean', 'electric_clean', 'warm_bass', 0);
    } else if (this.mode === 'burning') {
      const slot = FLAT_BURNING_BARS[this.chordIndex % FLAT_BURNING_BARS.length];
      this.performSectionBar(now, step, slot, 'lead_overdrive', 'muted_electric', 'warm_bass', -80);
      this.playFireCrackle(now, 0.06);
    } else if (this.mode === 'daytime_toronto') {
      const slot = FLAT_DAYTIME_BARS[this.chordIndex % FLAT_DAYTIME_BARS.length];
      this.performSectionBar(now, step, slot, 'steel_acoustic', 'nylon_acoustic', 'warm_bass', 0);
    }

    this.barStep++;
    if (this.barStep % 8 === 0) {
      this.chordIndex++;
      if (this.midiInterludeActive) {
        this.midiInterludeBarsLeft -= 1;
        if (this.midiInterludeBarsLeft <= 0) {
          this.finishSubtleMidiInterlude();
          return;
        }
      }
      if (this.mode === 'streets') {
        const flat = FLAT_STREET_SONGS[this.moodIndex % FLAT_STREET_SONGS.length];
        if (this.chordIndex >= flat.length) {
          const nextMoodIdx = this.drawNextFromBag(
            this.streetShuffleBag,
            STREET_SONGS.length,
            this.moodIndex
          );
          this.smoothCrossfadeSwitch(() => {
            this.moodIndex = nextMoodIdx;
            this.chordIndex = 0;
            this.barStep = 0;
          });
        }
      } else if (this.mode === 'indoor_traditional') {
        const flat = FLAT_INDOOR_BALLADS[this.indoorBalladIndex % FLAT_INDOOR_BALLADS.length];
        if (this.chordIndex >= flat.length) {
          const nextBalladIdx = this.drawNextFromBag(
            this.indoorShuffleBag,
            INDOOR_BALLADS.length,
            this.indoorBalladIndex
          );
          this.smoothCrossfadeSwitch(() => {
            this.indoorBalladIndex = nextBalladIdx;
            this.chordIndex = 0;
            this.barStep = 0;
          });
        }
      }
    }
  }

  private playVelvetPad(time: number, midis: number[], duration: number, gainAmt: number): void {
    // Use real bowed solo cello + viola chamber strings when loaded!
    if (this.realSamples.cello.length > 0) {
      this.playStringNote(time, midis[0] - 12, 'cello', gainAmt * 1.95, -3);
      if (midis.length > 1) {
        const upperTimbre: StringTimbre = this.realSamples.viola.length > 0 ? 'viola' : 'cello';
        this.playStringNote(time + 0.08, midis[1], upperTimbre, gainAmt * 1.45, 3);
      }
      return;
    }

    if (!this.ctx || !this.musicGain || !this.canPlayVoice(false)) return;
    const ctx = this.ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(gainAmt, time + 0.95);
    gain.gain.linearRampToValueAtTime(gainAmt * 0.9, time + Math.max(1.0, duration - 1.1));
    gain.gain.exponentialRampToValueAtTime(0.0004, time + duration);

    filter.connect(gain);
    gain.connect(this.musicGain);

    let activePadOscs = 0;
    const releaseBusIfDone = (): void => {
      activePadOscs = Math.max(0, activePadOscs - 1);
      if (activePadOscs === 0) {
        try {
          filter.disconnect();
        } catch {
          // Already disconnected
        }
        try {
          gain.disconnect();
        } catch {
          // Already disconnected
        }
      }
    };

    for (const m of midis) {
      const f = this.midiToFreq(m);
      for (const det of [-0.003, 0.003]) {
        if (!this.canPlayVoice(false)) break;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f * (1 + det), time);
        osc.connect(filter);
        activePadOscs++;
        const cleanup = this.attachVoiceCleanup(osc, [], releaseBusIfDone);
        try {
          osc.start(time);
          osc.stop(time + duration + 0.05);
        } catch {
          cleanup();
        }
      }
    }

    if (activePadOscs === 0) {
      try {
        filter.disconnect();
      } catch {
        // Already disconnected
      }
      try {
        gain.disconnect();
      } catch {
        // Already disconnected
      }
    }
  }

  private playSoftKick(time: number, gainAmt: number): void {
    if (!this.ctx || !this.musicGain || !this.canPlayVoice(false)) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(98, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.14);
    gain.gain.setValueAtTime(0.0004, time);
    gain.gain.linearRampToValueAtTime(Math.max(0.001, gainAmt), time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0004, time + 0.24);
    osc.connect(gain);
    gain.connect(this.musicGain);
    const cleanup = this.attachVoiceCleanup(osc, [gain]);
    try {
      osc.start(time);
      osc.stop(time + 0.26);
    } catch {
      cleanup();
    }
  }

  private playBrushSnare(time: number, gainAmt: number): void {
    if (!this.ctx || !this.musicGain || !this.noiseBuffer || !this.canPlayVoice(false)) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1650;
    filter.Q.value = 0.65;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(gainAmt, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + 0.22);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    const cleanup = this.attachVoiceCleanup(src, [filter, gain]);
    try {
      src.start(time, Math.random() * 1.2, 0.24);
    } catch {
      cleanup();
    }
  }

  private playWarmRide(time: number, gainAmt: number): void {
    if (!this.ctx || !this.musicGain || !this.noiseBuffer || !this.canPlayVoice(false)) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 4800;
    filter.Q.value = 1.6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0004, time);
    gain.gain.linearRampToValueAtTime(Math.max(0.001, gainAmt), time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0003, time + 0.14);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    const cleanup = this.attachVoiceCleanup(src, [filter, gain]);
    try {
      src.start(time, Math.random(), 0.16);
    } catch {
      cleanup();
    }
  }

  private playFireCrackle(time: number, gainAmt: number): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || !this.canPlayVoice(false)) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 900 + Math.random() * 1800;
    filter.Q.value = 2.0;
    const gain = ctx.createGain();
    const target = Math.max(0.002, gainAmt * 0.72);
    gain.gain.setValueAtTime(0.0004, time);
    gain.gain.linearRampToValueAtTime(target, time + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0005, time + 0.25);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    const cleanup = this.attachVoiceCleanup(src, [filter, gain]);
    try {
      src.start(time, Math.random() * 1.2, 0.28);
    } catch {
      cleanup();
    }
  }

  // ===== TACTILE SOUND EFFECTS =====

  public playWetStep(): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || this.ctx.state !== 'running') return;
    const nowMs = Date.now();
    if (nowMs - this.lastWetStepMs < 75) return;
    this.lastWetStepMs = nowMs;
    if (!this.canPlayVoice(true)) return;
    const now = this.ctx.currentTime;
    this.stepToggle = !this.stepToggle;
    // 12 distinct gentle wading-in-water variants (subtle, varied stride weight & soft liquid splash)
    const variant = Math.floor(Math.random() * 12);
    const leftRightTilt = this.stepToggle ? 0.91 : 1.09;
    const pitchJitter = (0.76 + (variant * 0.032) + Math.random() * 0.16) * leftRightTilt;
    const volumeSwing = 0.78 + Math.random() * 0.44;
    const depthFactor = (0.58 + (variant % 4) * 0.08) * volumeSwing;

    // 1. Subtle entry plunge into ankle-deep crimson water (hushed, varied liquid swoosh + slosh)
    const entrySrc = this.ctx.createBufferSource();
    entrySrc.buffer = this.noiseBuffer;
    const entryBp = this.ctx.createBiquadFilter();
    entryBp.type = 'bandpass';
    entryBp.frequency.setValueAtTime((this.stepToggle ? 370 : 540) * pitchJitter, now);
    entryBp.frequency.exponentialRampToValueAtTime((960 + variant * 85) * pitchJitter, now + 0.075 + (variant % 3) * 0.015);
    entryBp.frequency.exponentialRampToValueAtTime((260 + (variant % 4) * 55) * pitchJitter, now + 0.27);
    entryBp.Q.value = 0.9 + (variant % 4) * 0.28;

    const entryGain = this.ctx.createGain();
    entryGain.gain.setValueAtTime(0.0003, now);
    entryGain.gain.linearRampToValueAtTime(0.092 * depthFactor, now + 0.045);
    entryGain.gain.exponentialRampToValueAtTime(0.0002, now + 0.345);

    entrySrc.connect(entryBp);
    entryBp.connect(entryGain);
    entryGain.connect(this.sfxGain);
    const entryCleanup = this.attachVoiceCleanup(entrySrc, [entryBp, entryGain]);
    try {
      entrySrc.start(now, Math.random() * 1.1, 0.37);
    } catch {
      entryCleanup();
    }

    // 2. Trailing water wake / swirling slosh as Dillon's boot lifts through the liquid
    if (this.canPlayVoice(true)) {
      const wakeDelay = 0.062 + (variant % 4) * 0.022;
      const wakeSrc = this.ctx.createBufferSource();
      wakeSrc.buffer = this.noiseBuffer;
      const wakeBp = this.ctx.createBiquadFilter();
      wakeBp.type = 'bandpass';
      wakeBp.frequency.setValueAtTime((1320 + variant * 82) * pitchJitter, now + wakeDelay);
      wakeBp.frequency.exponentialRampToValueAtTime((480 + (variant % 3) * 70) * pitchJitter, now + wakeDelay + 0.26);
      wakeBp.Q.value = 1.25 + (variant % 3) * 0.38;

      const wakeGain = this.ctx.createGain();
      wakeGain.gain.setValueAtTime(0.0003, now + wakeDelay);
      wakeGain.gain.linearRampToValueAtTime(0.05 * depthFactor, now + wakeDelay + 0.07);
      wakeGain.gain.exponentialRampToValueAtTime(0.0002, now + wakeDelay + 0.305);

      wakeSrc.connect(wakeBp);
      wakeBp.connect(wakeGain);
      wakeGain.connect(this.sfxGain);
      const wakeCleanup = this.attachVoiceCleanup(wakeSrc, [wakeBp, wakeGain]);
      try {
        wakeSrc.start(now + wakeDelay, Math.random() * 1.1, 0.33);
      } catch {
        wakeCleanup();
      }
    }

    // 3. Soft variable liquid bubble glugs (1-3 subtle droplets with pitch variation)
    const bubCount = 1 + (variant % 3);
    for (let i = 0; i < bubCount; i++) {
      if (!this.canPlayVoice(true)) break;
      const t0 = now + 0.04 + i * (0.06 + Math.random() * 0.036);
      const bub = this.ctx.createOscillator();
      const bubGain = this.ctx.createGain();
      const fStart = (230 + i * 125 + variant * 22 + Math.random() * 90) * pitchJitter;
      bub.type = 'sine';
      bub.frequency.setValueAtTime(fStart, t0);
      bub.frequency.exponentialRampToValueAtTime(fStart * (1.58 + Math.random() * 0.34), t0 + 0.055);
      bubGain.gain.setValueAtTime(0.001, t0);
      bubGain.gain.linearRampToValueAtTime(0.014 * depthFactor, t0 + 0.012);
      bubGain.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.068);
      bub.connect(bubGain);
      bubGain.connect(this.sfxGain);
      const bubCleanup = this.attachVoiceCleanup(bub, [bubGain]);
      try {
        bub.start(t0);
        bub.stop(t0 + 0.075);
      } catch {
        bubCleanup();
      }
    }

    // 4. Occasional ultra-subtle real wet cobblestone puddle splash texture (45% of strides)
    if (Math.random() < 0.45) {
      this.playGothicCue('wet_step', { volumeScale: 0.46 + Math.random() * 0.16 });
    }
  }

  private async loadGothicCueBuffer(cue: GothicSubtleCue): Promise<AudioBuffer | null> {
    if (!this.ctx || typeof fetch !== 'function') return null;
    const cached = this.gothicSfxCache.get(cue);
    if (cached) return cached;
    if (this.gothicSfxFailed.has(cue)) return null;
    const inflight = this.gothicSfxLoading.get(cue);
    if (inflight) return inflight;

    const spec = GOTHIC_SUBTLE_SFX[cue];
    const ctxRef = this.ctx;
    const promise = (async (): Promise<AudioBuffer | null> => {
      try {
        const resp = await fetch(resolveAssetUrl(spec.url));
        if (!resp.ok) {
          this.gothicSfxFailed.add(cue);
          return null;
        }
        const raw = await resp.arrayBuffer();
        if (!this.ctx || this.ctx !== ctxRef) return null;
        const decoded = await ctxRef.decodeAudioData(raw);
        this.gothicSfxCache.set(cue, decoded);
        return decoded;
      } catch {
        this.gothicSfxFailed.add(cue);
        return null;
      } finally {
        this.gothicSfxLoading.delete(cue);
      }
    })();

    this.gothicSfxLoading.set(cue, promise);
    return promise;
  }

  /**
   * Plays one of the 47 ultra-subtle gothic MP3 cues lazily from `./audio/sfx/`
   * with gentle attack fade-in, low non-intrusive gain (strictly 0.025..0.14),
   * warm lowpass filtering, lush hall reverb send, and generous per-cue cooldowns.
   */
  public playGothicCue(
    cue: GothicSubtleCue,
    options: { volumeScale?: number; delaySec?: number; minCooldownMs?: number } = {}
  ): void {
    if (!this.ctx || !this.sfxGain || !this.gothicSfxBus || this.muted || this.ctx.state !== 'running') return;
    if (this.activeGothicVoices >= this.maxConcurrentGothicVoices || !this.canPlayVoice(true)) return;

    const spec = GOTHIC_SUBTLE_SFX[cue];
    if (!spec) return;

    const nowMs = Date.now();
    const effectiveCooldown = Math.max(spec.cooldownMs, options.minCooldownMs ?? 0);
    const lastMs = this.gothicSfxLastPlayed.get(cue) ?? 0;
    if (nowMs - lastMs < effectiveCooldown) return;
    this.gothicSfxLastPlayed.set(cue, nowMs);

    const ctxRef = this.ctx;
    void this.loadGothicCueBuffer(cue).then((buffer) => {
      if (!buffer || !this.ctx || this.ctx !== ctxRef || !this.gothicSfxBus || this.muted) return;
      if (this.ctx.state !== 'running') return;
      if (this.activeGothicVoices >= this.maxConcurrentGothicVoices || !this.canPlayVoice(true)) return;

      const delay = Math.max(0, options.delaySec ?? 0);
      const startAt = ctxRef.currentTime + delay;
      const [minP, maxP] = spec.pitchRange;
      const pitch = minP + Math.random() * Math.max(0.01, maxP - minP);
      const actualDur = Math.max(0.12, buffer.duration / pitch);

      const scale = Math.max(0.35, Math.min(1.4, options.volumeScale ?? 1.0));
      // Audible, atmospheric gothic presence inside [0.048, 0.21] so nocturnal bells, rain, wind, and chimes shine through
      const peakGain = Math.max(0.048, Math.min(0.21, spec.gain * scale * 1.55));

      const fadeIn = Math.min(Math.max(0.08, spec.fadeInSec), actualDur * 0.4);
      const fadeEnd = startAt + Math.max(fadeIn + 0.025, actualDur - 0.008);
      const maxFadeOut = Math.max(0.02, fadeEnd - (startAt + fadeIn) - 0.006);
      const fadeOut = Math.min(Math.max(0.10, spec.fadeOutSec), maxFadeOut);
      const fadeOutStart = Math.max(startAt + fadeIn + 0.004, fadeEnd - fadeOut);

      const src = ctxRef.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.setValueAtTime(pitch, startAt);

      const envGain = ctxRef.createGain();
      envGain.gain.setValueAtTime(0.0001, startAt);
      envGain.gain.linearRampToValueAtTime(peakGain, startAt + fadeIn);
      if (fadeOutStart > startAt + fadeIn + 0.005) {
        envGain.gain.setValueAtTime(peakGain, fadeOutStart);
      }
      envGain.gain.exponentialRampToValueAtTime(0.0001, fadeEnd);

      const nodesToClean: AudioNode[] = [envGain];
      src.connect(envGain);
      envGain.connect(this.gothicSfxBus);

      // Extra lush nocturnal hall reverb send directly into sfxReverbSend (which feeds reverbNode)
      if (this.sfxReverbSend && spec.reverbSend > 0) {
        const wetGain = ctxRef.createGain();
        wetGain.gain.value = spec.reverbSend;
        envGain.connect(wetGain);
        wetGain.connect(this.sfxReverbSend);
        nodesToClean.push(wetGain);
      }

      this.activeGothicVoices++;
      const cleanup = this.attachVoiceCleanup(src, nodesToClean, () => {
        this.activeGothicVoices = Math.max(0, this.activeGothicVoices - 1);
      });
      try {
        src.start(startAt);
      } catch {
        cleanup();
      }
    });
  }

  /**
   * Triggers a single, location-appropriate subtle nocturnal gothic cue with long
   * breathing pauses (global 11s spacing + 18-28s per-cue cooldowns).
   */
  public playAmbientZoneCue(zone: AmbientNocturnalZone): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const nowMs = Date.now();
    if (nowMs - this.gothicAmbientLastPlayed < 7500) return;

    const pools: Record<AmbientNocturnalZone, readonly GothicSubtleCue[]> = {
      harbour: [
        'harbour_horn', 'lake_foghorn', 'harbour_buoy', 'water_drip', 'vault_drip',
        'wind_sigh', 'cobble_rain', 'gutter_rain', 'lantern_clink', 'distant_thunder',
        'distant_howl', 'iron_chains'
      ],
      cistern: [
        'water_drip', 'cellar_drip', 'vault_drip', 'gutter_rain', 'glass_harmonic',
        'bronze_bowl', 'arch_wind', 'crypt_draft', 'breeze_chime', 'wind_sigh',
        'iron_gate', 'iron_chains'
      ],
      cathedral: [
        'bell_distant', 'cathedral_chime', 'vesper_toll', 'midnight_clock', 'pendulum_chime',
        'organ_breath', 'organ_chord', 'choir_pad', 'bowed_swell', 'bronze_bowl',
        'iron_chime', 'breeze_chime', 'arch_wind', 'torch_crackle', 'oak_thud'
      ],
      park_ravine: [
        'owl_distant', 'raven_wings', 'night_wings', 'lonely_crow', 'distant_howl',
        'distant_thunder', 'iron_gate', 'iron_chime', 'breeze_chime', 'vesper_toll',
        'wind_sigh', 'crypt_draft', 'bowed_swell'
      ],
      high_ridge: [
        'wind_sigh', 'arch_wind', 'crypt_draft', 'breeze_chime', 'bell_distant',
        'vesper_toll', 'harbour_buoy', 'midnight_clock', 'pendulum_chime', 'owl_distant',
        'lonely_crow', 'raven_wings', 'distant_thunder', 'distant_howl', 'bowed_swell'
      ],
      street: [
        'bell_distant', 'cathedral_chime', 'vesper_toll', 'iron_chime', 'breeze_chime',
        'tram_bell', 'pendulum_chime', 'wind_sigh', 'crypt_draft', 'cobble_rain',
        'gutter_rain', 'water_drip', 'vault_drip', 'timber_creak', 'lantern_clink',
        'owl_distant', 'distant_thunder', 'torch_crackle', 'iron_chains'
      ]
    };

    const candidates = pools[zone] ?? pools.street;
    const available = candidates.filter((cue) => {
      const last = this.gothicSfxLastPlayed.get(cue) ?? 0;
      return nowMs - last >= GOTHIC_SUBTLE_SFX[cue].cooldownMs;
    });
    if (available.length === 0) return;

    const chosen = available[Math.floor(Math.random() * available.length)];
    this.gothicAmbientLastPlayed = nowMs;
    this.playGothicCue(chosen, { volumeScale: 0.78 + Math.random() * 0.2 });
  }

  public playSubtleInteraction(category: EerieSfxCategory, volumeScale = 0.85): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    this.eerieSfx.playCategory(category, { volumeScale: volumeScale * 0.85 });
  }

  // ===== SUBTLE SYNTHESIZED UI EVENT FEEDBACK SOUNDS (Not Gothic Samples!) =====
  private playSoftUiTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    peakGain: number,
    type: OscillatorType = 'sine',
    delaySec = 0,
    filterHz = 1850
  ): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const t0 = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + durationSec);
    }
    lp.type = 'lowpass';
    lp.frequency.value = filterHz;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peakGain, t0 + Math.min(0.014, durationSec * 0.22));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);

    osc.connect(lp);
    lp.connect(g);
    g.connect(this.sfxGain);
    if (this.sfxReverbSend) {
      g.connect(this.sfxReverbSend);
    }
    const cleanup = this.attachVoiceCleanup(osc, [lp, g]);
    try {
      osc.start(t0);
      osc.stop(t0 + durationSec + 0.02);
    } catch {
      cleanup();
    }
  }

  /** Tiny muted felt tap for general UI button clicks. */
  public playUiClick(): void {
    const jitter = 0.96 + Math.random() * 0.08;
    this.playSoftUiTone(410 * jitter, 250 * jitter, 0.055, 0.036, 'triangle', 0, 1200);
  }

  /** Gentle warm wooden tick for selecting tabs, items, filters, or dialog topics. */
  public playUiSelect(): void {
    const jitter = 0.97 + Math.random() * 0.06;
    this.playSoftUiTone(520 * jitter, 640 * jitter, 0.068, 0.038, 'sine', 0, 1650);
    this.playSoftUiTone(780 * jitter, 760 * jitter, 0.055, 0.022, 'triangle', 0.028, 1500);
  }

  /** Soft descending two-note tone when closing a modal, view, or phone. */
  public playUiClose(): void {
    this.playSoftUiTone(460, 340, 0.085, 0.036, 'sine', 0, 1300);
    this.playSoftUiTone(330, 235, 0.11, 0.028, 'triangle', 0.042, 1050);
  }

  /** Distinct small synthesized opening cue for each UI view type (subtle & low). */
  public playUiOpen(
    viewType: 'phone' | 'grimoire' | 'map' | 'quests' | 'shop' | 'dialog' | 'settings' | 'debug'
  ): void {
    if (viewType === 'phone') {
      // Crisp tiny muted glass-chime harmonic
      this.playSoftUiTone(660, 665, 0.075, 0.036, 'sine', 0, 2200);
      this.playSoftUiTone(990, 995, 0.095, 0.026, 'sine', 0.04, 2400);
    } else if (viewType === 'grimoire') {
      // Soft warm harp-like ascending fifth
      this.playSoftUiTone(392, 396, 0.12, 0.038, 'triangle', 0, 1600);
      this.playSoftUiTone(587.3, 592, 0.16, 0.034, 'sine', 0.055, 1900);
    } else if (viewType === 'map') {
      // Warm unfolding compass triad
      this.playSoftUiTone(330, 360, 0.09, 0.034, 'triangle', 0, 1250);
      this.playSoftUiTone(494, 523, 0.13, 0.032, 'sine', 0.05, 1500);
    } else if (viewType === 'quests') {
      // Quiet brass-kalimba two-note lift
      this.playSoftUiTone(440, 444, 0.09, 0.036, 'sine', 0, 1750);
      this.playSoftUiTone(659.2, 662, 0.13, 0.032, 'triangle', 0.048, 1850);
    } else if (viewType === 'shop') {
      // Delicate wooden-counter tap + tiny warm bell
      this.playSoftUiTone(310, 240, 0.05, 0.034, 'triangle', 0, 1100);
      this.playSoftUiTone(740, 748, 0.12, 0.028, 'sine', 0.038, 2100);
    } else if (viewType === 'dialog') {
      // Soft warm low-register pluck
      this.playSoftUiTone(294, 330, 0.10, 0.036, 'sine', 0, 1300);
    } else if (viewType === 'debug') {
      // Clean minimal two-step synth pip
      this.playSoftUiTone(580, 720, 0.06, 0.032, 'sine', 0, 2000);
      this.playSoftUiTone(880, 880, 0.07, 0.022, 'triangle', 0.036, 2100);
    } else {
      // Settings / guide gentle soft chord
      this.playSoftUiTone(370, 415, 0.10, 0.034, 'sine', 0, 1450);
    }
  }

  /** Delicate, clearly audible micro-tick played per word when non-spoken inscriptions/chalk/notes animate onto screen. */
  private lastTextTickMs = 0;
  private lastTextTickStyle = '';

  public playTextRevealTick(
    style: 'chalk' | 'parchment' | 'brass' | 'candle' | 'stone' = 'parchment'
  ): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    if (style === this.lastTextTickStyle && nowMs - this.lastTextTickMs < 75) return;
    this.lastTextTickMs = nowMs;
    this.lastTextTickStyle = style;
    const jitter = 0.92 + Math.random() * 0.16;
    if (style === 'chalk') {
      // Crisp dry chalk-on-brick tap
      this.playSoftUiTone(1380 * jitter, 760 * jitter, 0.024, 0.052, 'triangle', 0, 2600);
    } else if (style === 'brass') {
      // Delicate brass-sign shimmer tick
      this.playSoftUiTone(1040 * jitter, 980 * jitter, 0.036, 0.048, 'sine', 0, 2400);
    } else if (style === 'candle') {
      // Soft warm beeswax ember pulse
      this.playSoftUiTone(480 * jitter, 540 * jitter, 0.038, 0.046, 'sine', 0, 1400);
    } else if (style === 'stone') {
      // Muted carved-stone low tap
      this.playSoftUiTone(330 * jitter, 225 * jitter, 0.03, 0.055, 'triangle', 0, 1150);
    } else {
      // Soft quill-on-parchment whisper tick
      this.playSoftUiTone(820 * jitter, 560 * jitter, 0.025, 0.048, 'triangle', 0, 1850);
    }
  }

  /** Distinct, clearly audible tactile click sounds tailored to each UI control purpose. */
  public playActionClick(
    kind: 'tab' | 'nav' | 'back' | 'phone' | 'shop' | 'ritual' | 'toggle' | 'book' | 'dialog' | 'default' = 'default'
  ): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const j = 0.95 + Math.random() * 0.1;
    switch (kind) {
      case 'tab':
        // Crisp index-card / parchment tab flick
        this.playSoftUiTone(680 * j, 510 * j, 0.04, 0.082, 'triangle', 0, 2200);
        break;
      case 'nav':
        // Brass compass directional tick + rising harmonic
        this.playSoftUiTone(560 * j, 790 * j, 0.058, 0.092, 'sine', 0, 2300);
        this.playSoftUiTone(880 * j, 910 * j, 0.046, 0.056, 'triangle', 0.022, 2400);
        break;
      case 'back':
        // Soft descending wooden release thud
        this.playSoftUiTone(370 * j, 235 * j, 0.056, 0.084, 'sine', 0, 1250);
        break;
      case 'phone':
        // Crisp smartphone glass haptic pop
        this.playSoftUiTone(1040 * j, 700 * j, 0.028, 0.082, 'sine', 0, 3000);
        break;
      case 'shop':
        // Distinct brass coin / cash-register key clink
        this.playSoftUiTone(920 * j, 1260 * j, 0.052, 0.088, 'triangle', 0, 2800);
        this.playSoftUiTone(1440 * j, 1380 * j, 0.068, 0.054, 'sine', 0.024, 3000);
        break;
      case 'ritual':
        // Resonant occult bell-harmonic pluck
        this.playSoftUiTone(440 * j, 659 * j, 0.095, 0.095, 'sine', 0, 2100);
        this.playSoftUiTone(880 * j, 872 * j, 0.08, 0.045, 'triangle', 0.02, 2200);
        break;
      case 'toggle':
        // Crisp miniature mechanical switch detent
        this.playSoftUiTone(780 * j, 410 * j, 0.032, 0.08, 'square', 0, 1650);
        break;
      case 'book':
        // Warm soft page-edge flip tone
        this.playSoftUiTone(360 * j, 500 * j, 0.066, 0.082, 'triangle', 0, 1550);
        break;
      case 'dialog':
        // Warm wooden-bead dialog choice tap
        this.playSoftUiTone(450 * j, 540 * j, 0.048, 0.084, 'sine', 0, 1750);
        break;
      default:
        // Clean gothic ivory click
        this.playSoftUiTone(540 * j, 455 * j, 0.036, 0.074, 'triangle', 0, 1800);
        break;
    }
  }

  /**
   * Plays a gentle, atmospheric random nocturnal Toronno city sound
   * (distant church bells, midnight wind, rain eaves, owl/crow,
   * distant streetcar brass bell, Old City Hall chime, soft puddle water-drops,
   * nocturnal wind chimes, soft alley cat trill, or warm distant guitar harmonic).
   */
  public playRandomAmbientSound(): void {
    if (!this.ctx || !this.sfxGain || !this.reverbNode || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const now = this.ctx.currentTime;

    // Keep generic street ambience contextually appropriate: soft nocturnal wind,
    // distant iron chimes, or gentle streetcar brass bells (leaving bells/organ for
    // cathedrals, owls/ravens for parks, and water drips/foghorns for Lake Aleister!)
    const roll = Math.random();
    if (roll < 0.12) {
      // Soft distant real crow caw floating across Toronno rooftops
      this.playCrowCaw(0.26 + Math.random() * 0.24);
      return;
    }

    if (roll < 0.56) {
      const cues: GothicSubtleCue[] = [
        'wind_sigh',
        'arch_wind',
        'crypt_draft',
        'iron_chime',
        'iron_gate',
        'iron_chains',
        'cobble_rain',
        'gutter_rain',
        'tram_bell',
        'midnight_clock',
        'pendulum_chime',
        'lantern_clink',
        'vesper_toll',
        'vault_drip',
        'timber_creak',
        'breeze_chime',
        'harbour_buoy',
        'distant_thunder',
        'torch_crackle',
        'bowed_swell',
        'bronze_bowl'
      ];
      this.playGothicCue(cues[Math.floor(Math.random() * cues.length)], { volumeScale: 0.70 });
      return;
    }

    // Draw softly from nocturnal wind/eerie atmosphere
    if (roll < 0.72) {
      this.eerieSfx.playCategory('ambient_night', { volumeScale: 0.56, fadeInSec: 0.32 });
      return;
    }

    const pick = Math.floor(Math.random() * 6);

    if (pick === 0) {
      // Distant 504/501 Streetcar double brass bell ("ding-ding")
      [0, 0.24].forEach((off) => {
        if (!this.canPlayVoice(true)) return;
        const osc = this.ctx!.createOscillator();
        const over = this.ctx!.createOscillator();
        const g = this.ctx!.createGain();
        osc.type = 'sine';
        over.type = 'triangle';
        osc.frequency.setValueAtTime(1046.5, now + off);
        over.frequency.setValueAtTime(2093, now + off);
        g.gain.setValueAtTime(0.0005, now + off);
        g.gain.linearRampToValueAtTime(0.028, now + off + 0.045);
        g.gain.exponentialRampToValueAtTime(0.0003, now + off + 1.15);
        osc.connect(g);
        over.connect(g);
        g.connect(this.sfxWetScale ?? this.reverbNode!);
        let remaining = 2;
        const releaseG = (): void => {
          remaining--;
          if (remaining <= 0) {
            try {
              g.disconnect();
            } catch {
              // Already disconnected
            }
          }
        };
        const c1 = this.attachVoiceCleanup(osc, [], releaseG);
        const c2 = this.attachVoiceCleanup(over, [], releaseG);
        try {
          osc.start(now + off);
          osc.stop(now + off + 1.2);
        } catch {
          c1();
        }
        try {
          over.start(now + off);
          over.stop(now + off + 1.2);
        } catch {
          c2();
        }
      });
    } else if (pick === 1) {
      // Distant Old City Hall deep bronze bell toll
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      harm.type = 'sine';
      osc.frequency.setValueAtTime(196, now);
      harm.frequency.setValueAtTime(392.8, now);
      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(0.036, now + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0003, now + 2.8);
      osc.connect(g);
      harm.connect(g);
      g.connect(this.sfxWetScale ?? this.reverbNode);
      let remaining = 2;
      const releaseG = (): void => {
        remaining--;
        if (remaining <= 0) {
          try {
            g.disconnect();
          } catch {
            // Already disconnected
          }
        }
      };
      const c1 = this.attachVoiceCleanup(osc, [], releaseG);
      const c2 = this.attachVoiceCleanup(harm, [], releaseG);
      try {
        osc.start(now);
        osc.stop(now + 2.9);
      } catch {
        c1();
      }
      try {
        harm.start(now);
        harm.stop(now + 2.9);
      } catch {
        c2();
      }
    } else if (pick === 2) {
      // Gentle nocturnal water drips into a puddle (3 soft droplets)
      for (let i = 0; i < 3; i++) {
        if (!this.canPlayVoice(true)) break;
        const t0 = now + i * (0.28 + Math.random() * 0.25);
        const drop = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const f = 680 + Math.random() * 520;
        drop.type = 'sine';
        drop.frequency.setValueAtTime(f, t0);
        drop.frequency.exponentialRampToValueAtTime(f * 1.65, t0 + 0.075);
        g.gain.setValueAtTime(0.0005, t0);
        g.gain.linearRampToValueAtTime(0.024, t0 + 0.022);
        g.gain.exponentialRampToValueAtTime(0.0003, t0 + 0.12);
        drop.connect(g);
        g.connect(this.sfxWetScale ?? this.reverbNode);
        const cleanup = this.attachVoiceCleanup(drop, [g]);
        try {
          drop.start(t0);
          drop.stop(t0 + 0.13);
        } catch {
          cleanup();
        }
      }
    } else if (pick === 3) {
      // Soft nocturnal porch wind chimes (D minor pentatonic shimmer)
      const notes = [587.3, 698.5, 880, 1046.5, 1174.7];
      for (let i = 0; i < 4; i++) {
        if (!this.canPlayVoice(true)) break;
        const t0 = now + i * (0.18 + Math.random() * 0.16);
        const f = notes[Math.floor(Math.random() * notes.length)];
        const ch = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        ch.type = 'sine';
        ch.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0.0005, t0);
        g.gain.linearRampToValueAtTime(0.02, t0 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0003, t0 + 1.6);
        ch.connect(g);
        g.connect(this.sfxWetScale ?? this.reverbNode);
        const cleanup = this.attachVoiceCleanup(ch, [g]);
        try {
          ch.start(t0);
          ch.stop(t0 + 1.65);
        } catch {
          cleanup();
        }
      }
    } else if (pick === 4) {
      // Friendly distant alley cat soft chirrup / mew
      const cat = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      cat.type = 'triangle';
      cat.frequency.setValueAtTime(520, now);
      cat.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      cat.frequency.exponentialRampToValueAtTime(590, now + 0.36);
      lp.type = 'lowpass';
      lp.frequency.value = 1400;
      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(0.024, now + 0.11);
      g.gain.exponentialRampToValueAtTime(0.0003, now + 0.42);
      cat.connect(lp);
      lp.connect(g);
      g.connect(this.sfxWetScale ?? this.reverbNode);
      const cleanup = this.attachVoiceCleanup(cat, [lp, g]);
      try {
        cat.start(now);
        cat.stop(now + 0.45);
      } catch {
        cleanup();
      }
    } else {
      // Warm distant midnight electric-guitar harmonic swell drifting down Queen St
      this.playStringNote(
        now,
        [62, 64, 67, 69][Math.floor(Math.random() * 4)],
        'electric_clean',
        0.075,
        3,
        0,
        true
      );
    }
  }

  public playTramPass(intensity = 0.6): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const now = this.ctx.currentTime;
    const vol = Math.max(0.1, Math.min(1, intensity));
    // Layer a very subtle nocturnal chime/echo or authentic vintage tram bell with passing gothic streetcars
    this.eerieSfx.playCategory('ambient_night', { volumeScale: 0.42 * vol, fadeInSec: 0.22 });
    if (Math.random() < 0.6) {
      this.playGothicCue('tram_bell', { volumeScale: Math.max(0.45, vol * 0.82), delaySec: 0.06 });
    }

    // Iron rail clatter + wheel rumble
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(240, now);
    bp.frequency.linearRampToValueAtTime(340, now + 0.45);
    bp.frequency.linearRampToValueAtTime(190, now + 1.1);
    bp.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0005, now);
    g.gain.linearRampToValueAtTime(0.095 * vol, now + 0.28);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 1.15);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxGain);
    const railCleanup = this.attachVoiceCleanup(src, [bp, g]);
    try {
      src.start(now, Math.random() * 0.8, 1.2);
    } catch {
      railCleanup();
    }

    // Classic brass tram gong ("clang-clang")
    [0.08, 0.34].forEach((off) => {
      if (!this.canPlayVoice(true)) return;
      const osc = this.ctx!.createOscillator();
      const cg = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, now + off);
      cg.gain.setValueAtTime(0.0005, now + off);
      cg.gain.linearRampToValueAtTime(0.045 * vol, now + off + 0.032);
      cg.gain.exponentialRampToValueAtTime(0.0004, now + off + 0.72);
      osc.connect(cg);
      cg.connect(this.sfxGain!);
      const gongCleanup = this.attachVoiceCleanup(osc, [cg]);
      try {
        osc.start(now + off);
        osc.stop(now + off + 0.75);
      } catch {
        gongCleanup();
      }
    });
  }

  public playCatMeow(intensity = 0.7): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const now = this.ctx.currentTime;
    const vol = Math.max(0.15, Math.min(1, intensity));
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    const pitch = 0.9 + Math.random() * 0.25;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(510 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(790 * pitch, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(540 * pitch, now + 0.42);
    lp.type = 'lowpass';
    lp.frequency.value = 1500;
    g.gain.setValueAtTime(0.0005, now);
    g.gain.linearRampToValueAtTime(0.048 * vol, now + 0.11);
    g.gain.exponentialRampToValueAtTime(0.0004, now + 0.46);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.sfxGain);
    const cleanup = this.attachVoiceCleanup(osc, [lp, g]);
    try {
      osc.start(now);
      osc.stop(now + 0.48);
    } catch {
      cleanup();
    }
    this.eerieSfx.playCategory('critter_secret', {
      volumeScale: Math.max(0.35, Math.min(0.75, vol * 0.72)),
      delaySec: 0.08,
      fadeInSec: 0.16
    });
  }

  public playMouseSqueak(intensity = 0.7): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const vol = Math.max(0.15, Math.min(1, intensity));
    [0, 0.095].forEach((off, idx) => {
      if (!this.canPlayVoice(true)) return;
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      const f = (2300 + idx * 300 + Math.random() * 380);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + off);
      osc.frequency.exponentialRampToValueAtTime(f * 1.24, now + off + 0.038);
      osc.frequency.exponentialRampToValueAtTime(f * 0.92, now + off + 0.08);
      g.gain.setValueAtTime(0.0004, now + off);
      g.gain.linearRampToValueAtTime(0.028 * vol, now + off + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0004, now + off + 0.085);
      osc.connect(g);
      g.connect(this.sfxGain!);
      const cleanup = this.attachVoiceCleanup(osc, [g]);
      try {
        osc.start(now + off);
        osc.stop(now + off + 0.09);
      } catch {
        cleanup();
      }
    });
    this.eerieSfx.playCategory('critter_secret', {
      volumeScale: Math.max(0.3, Math.min(0.68, vol * 0.65)),
      delaySec: 0.05,
      fadeInSec: 0.14
    });
  }

  public playDryStep(): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || this.ctx.state !== 'running') return;
    const nowMs = Date.now();
    if (nowMs - this.lastDryStepMs < 75) return;
    this.lastDryStepMs = nowMs;
    if (!this.canPlayVoice(true)) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500 + Math.random() * 160;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0003, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0002, now + 0.098);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    const cleanup = this.attachVoiceCleanup(src, [filter, gain]);
    try {
      src.start(now, Math.random(), 0.11);
    } catch {
      cleanup();
    }
    if (Math.random() < 0.28) {
      this.playGothicCue('cobble_steps', { volumeScale: 0.44 + Math.random() * 0.14 });
    }
  }

  public playBookstoreSigh(): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || this.ctx.state !== 'running') return;
    if (this.canPlayVoice(true)) {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(840, now);
      filter.frequency.exponentialRampToValueAtTime(340, now + 0.72);
      filter.Q.value = 1.6;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.22);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.8);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      const cleanup = this.attachVoiceCleanup(src, [filter, gain]);
      try {
        src.start(now, 0.2, 0.84);
      } catch {
        cleanup();
      }
    }

    const now = this.ctx.currentTime;
    this.playStringNote(now + 0.05, 69, 'nylon_acoustic', 0.11, 0, 0, true);
    this.playStringNote(now + 0.22, 73, 'nylon_acoustic', 0.095, 0, 0, true);
    this.eerieSfx.playCategory('book_shop', { volumeScale: 0.65, delaySec: 0.08, fadeInSec: 0.16 });
    const bookRoll = Math.random();
    const bookCue: GothicSubtleCue =
      bookRoll < 0.36 ? 'page_turn' : bookRoll < 0.68 ? 'quill_scratch' : bookRoll < 0.84 ? 'floor_creak' : 'timber_creak';
    this.playGothicCue(bookCue, { volumeScale: 0.80, delaySec: 0.14 });
  }

  public playBeerClink(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this.playBellNote(now, 2150, 0.2, 0.075);
    this.playBellNote(now + 0.03, 2680, 0.22, 0.06);
    this.eerieSfx.playCategory('thelema_event', { volumeScale: 0.68, delaySec: 0.05, fadeInSec: 0.12 });
  }

  public playRegisterChime(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this.playBellNote(now, 1046.5, 0.26, 0.085);
    this.playBellNote(now + 0.09, 1567.98, 0.48, 0.095);
    this.eerieSfx.playCategory('book_shop', { volumeScale: 0.65, delaySec: 0.06, fadeInSec: 0.12 });
  }

  public playImmaculateLadyCandle(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    // Tender, unhurried major-ninth acoustic guitar & warm bowed cello swell — Dillon's quietest, truest devotion
    const chord = [57, 64, 68, 71, 76]; // A major 9
    chord.forEach((m, i) => {
      this.playStringNote(now + i * 0.11, m, 'nylon_acoustic', 0.13 - i * 0.01, 0, 0, true);
    });
    this.playStringNote(now + 0.04, 45, 'cello', 0.16, 0, 0, true);
    this.eerieSfx.playCategory('candle_light', { volumeScale: 0.66, delaySec: 0.04, fadeInSec: 0.16 });
    this.playGothicCue(Math.random() < 0.65 ? 'candle_whoosh' : 'torch_crackle', { volumeScale: 0.92, delaySec: 0.03 });
    this.playGothicCue(Math.random() < 0.55 ? 'glass_harmonic' : 'bronze_bowl', { volumeScale: 0.82, delaySec: 0.34 });
  }

  private async loadCrowCawBuffer(idx: number): Promise<AudioBuffer | null> {
    if (!this.ctx || typeof fetch !== 'function') return null;
    const cached = this.crowCawCache.get(idx);
    if (cached) return cached;
    if (this.crowCawFailed.has(idx)) return null;
    const inflight = this.crowCawLoading.get(idx);
    if (inflight) return inflight;

    const url = CROW_CAW_SAMPLE_URLS[idx];
    if (!url) return null;
    const ctxRef = this.ctx;
    const promise = (async (): Promise<AudioBuffer | null> => {
      try {
        const resp = await fetch(resolveAssetUrl(url));
        if (!resp.ok) {
          this.crowCawFailed.add(idx);
          return null;
        }
        const raw = await resp.arrayBuffer();
        if (!this.ctx || this.ctx !== ctxRef) return null;
        const decoded = await ctxRef.decodeAudioData(raw);
        this.crowCawCache.set(idx, decoded);
        return decoded;
      } catch {
        this.crowCawFailed.add(idx);
        return null;
      } finally {
        this.crowCawLoading.delete(idx);
      }
    })();

    this.crowCawLoading.set(idx, promise);
    return promise;
  }

  private playSynthCrowCaw(prox: number): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const vol = Math.max(0.025, Math.min(0.10, prox * 0.095));
    // Double nocturnal crow caw fallback (bandpass formant + raspy vocal sawtooth)
    for (let c = 0; c < 2; c++) {
      if (!this.canPlayVoice(true)) break;
      const t = now + c * 0.26;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520 - c * 40, t);
      osc.frequency.exponentialRampToValueAtTime(340, t + 0.19);
      filter.type = 'bandpass';
      filter.frequency.value = 1140;
      filter.Q.value = 3.2;
      gain.gain.setValueAtTime(0.0005, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.055);
      gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.22);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      const cleanup = this.attachVoiceCleanup(osc, [filter, gain]);
      try {
        osc.start(t);
        osc.stop(t + 0.23);
      } catch {
        cleanup();
      }
    }
  }

  private triggerCrowCawBuffer(buffer: AudioBuffer, prox: number): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;

    const now = this.ctx.currentTime;
    const pitch = 0.92 + Math.random() * 0.16;
    const dur = Math.max(0.12, buffer.duration / pitch);
    const peakGain = Math.max(0.08, Math.min(0.32, prox * 0.28));

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.setValueAtTime(pitch, now);

    const tone = this.ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 3200 + prox * 2000;
    tone.Q.value = 0.6;

    const env = this.ctx.createGain();
    const fadeIn = Math.min(0.03, dur * 0.14);
    const fadeEnd = now + Math.max(fadeIn + 0.02, dur - 0.006);
    const fadeOut = Math.min(0.14, Math.max(0.02, (fadeEnd - (now + fadeIn)) * 0.35));
    const fadeOutStart = Math.max(now + fadeIn + 0.004, fadeEnd - fadeOut);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
    if (fadeOutStart > now + fadeIn + 0.005) {
      env.gain.setValueAtTime(peakGain, fadeOutStart);
    }
    env.gain.exponentialRampToValueAtTime(0.0001, fadeEnd);

    src.connect(tone);
    tone.connect(env);
    env.connect(this.sfxGain);

    const nodesToClean: AudioNode[] = [tone, env];
    if (this.sfxReverbSend) {
      const wet = this.ctx.createGain();
      wet.gain.value = 0.42 + (1 - prox) * 0.28;
      env.connect(wet);
      wet.connect(this.sfxReverbSend);
      nodesToClean.push(wet);
    }

    const cleanup = this.attachVoiceCleanup(src, nodesToClean);
    try {
      src.start(now);
    } catch {
      cleanup();
    }
  }

  public playCrowCaw(proximity01 = 0.7): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const prox = Math.max(0.15, Math.min(1, proximity01));

    let idx = Math.floor(Math.random() * CROW_CAW_SAMPLE_URLS.length);
    if (CROW_CAW_SAMPLE_URLS.length > 1 && idx === this.lastCrowCawIdx) {
      idx = (idx + 1) % CROW_CAW_SAMPLE_URLS.length;
    }
    this.lastCrowCawIdx = idx;

    const cached = this.crowCawCache.get(idx);
    if (cached) {
      this.triggerCrowCawBuffer(cached, prox);
    } else if (typeof fetch !== 'function' || this.crowCawFailed.has(idx)) {
      this.playSynthCrowCaw(prox);
    } else {
      const ctxRef = this.ctx;
      void this.loadCrowCawBuffer(idx).then((buffer) => {
        if (!this.ctx || this.ctx !== ctxRef || this.muted || this.ctx.state !== 'running') return;
        if (buffer) {
          this.triggerCrowCawBuffer(buffer, prox);
        } else {
          this.playSynthCrowCaw(prox);
        }
      });
    }

    if (prox >= 0.52) {
      const wingCue: GothicSubtleCue = Math.random() < 0.5 ? 'raven_wings' : 'night_wings';
      this.playGothicCue(wingCue, {
        volumeScale: Math.max(0.38, prox * 0.72),
        delaySec: 0.08
      });
    }
  }

  public playChickenPickup(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (this.canPlayVoice(true)) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(185, now);
      osc.frequency.exponentialRampToValueAtTime(410, now + 0.07);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.15);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.032);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.17);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      const cleanup = this.attachVoiceCleanup(osc, [gain]);
      try {
        osc.start(now);
        osc.stop(now + 0.18);
      } catch {
        cleanup();
      }
    }
    this.playStringNote(now + 0.06, 76, 'nylon_acoustic', 0.1, 0, 0, true);
  }

  public playItemPickup(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this.playStringNote(now, 64, 'nylon_acoustic', 0.14, 0, 0, true);
    this.playStringNote(now + 0.08, 69, 'nylon_acoustic', 0.14, 0, 0, true);
    this.playStringNote(now + 0.16, 76, 'nylon_acoustic', 0.12, 0, 0, true);
    this.eerieSfx.playCategory('relic_pickup', { volumeScale: 0.72, delaySec: 0.08, fadeInSec: 0.14 });
  }

  public playDisbarPing(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this.playBellNote(now, 587.33, 0.22, 0.085);
    this.playBellNote(now + 0.09, 880.0, 0.32, 0.095);
    this.eerieSfx.playCategory('npc_talk', { volumeScale: 0.68, delaySec: 0.06, fadeInSec: 0.14 });
    if (Math.random() < 0.55) {
      this.playGothicCue('cloak_rustle', { volumeScale: 0.62, delaySec: 0.05 });
    }
  }

  public playTarotUnlocked(isMajor: boolean): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const midis = isMajor ? [50, 57, 62, 66, 69, 73, 76] : [50, 57, 60, 64, 69];
    midis.forEach((m, idx) => {
      this.playStringNote(now + idx * 0.09, m, 'electric_clean', isMajor ? 0.19 : 0.15, 0, 0, true);
    });
    this.eerieSfx.playCategory('relic_pickup', {
      volumeScale: isMajor ? 0.76 : 0.62,
      delaySec: 0.12,
      fadeInSec: 0.18
    });
    const tarotCue: GothicSubtleCue = isMajor
      ? (Math.random() < 0.5 ? 'bronze_bowl' : 'bowed_swell')
      : (Math.random() < 0.6 ? 'glass_harmonic' : 'bronze_bowl');
    this.playGothicCue(tarotCue, { volumeScale: isMajor ? 1.0 : 0.78, delaySec: 0.24 });
  }

  public playRitualHum(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    for (const freq of [220, 223.5, 330]) {
      if (!this.canPlayVoice(true)) break;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.062, now + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.25);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      const cleanup = this.attachVoiceCleanup(osc, [gain]);
      try {
        osc.start(now);
        osc.stop(now + 1.3);
      } catch {
        cleanup();
      }
    }
    this.eerieSfx.playCategory('thelema_event', { volumeScale: 0.85, delaySec: 0.08, fadeInSec: 0.22 });
    const ritualCues: GothicSubtleCue[] = ['breeze_chime', 'vesper_toll', 'bronze_bowl', 'organ_chord', 'bowed_swell'];
    this.playGothicCue(ritualCues[Math.floor(Math.random() * ritualCues.length)], {
      volumeScale: 0.74,
      delaySec: 0.22
    });
  }

  public playDoorTransition(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    if (this.canPlayVoice(true)) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(105, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.26);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.075);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.3);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      const cleanup = this.attachVoiceCleanup(osc, [gain]);
      try {
        osc.start(now);
        osc.stop(now + 0.32);
      } catch {
        cleanup();
      }
    }
    this.eerieSfx.playCategory('door_enter', { volumeScale: 0.66, delaySec: 0.02, fadeInSec: 0.14 });
    const doorCues: GothicSubtleCue[] = ['door_creak', 'door_latch', 'floor_creak', 'timber_creak', 'oak_thud', 'iron_chains'];
    this.playGothicCue(doorCues[Math.floor(Math.random() * doorCues.length)], { volumeScale: 0.88, delaySec: 0.05 });
  }

  public playTreeErupt(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const midis = [38, 45, 50, 54, 57, 62, 66, 69, 74, 78];
    midis.forEach((m, idx) => {
      this.playStringNote(now + idx * 0.12, m, 'electric_clean', 0.18, 0, 0, true);
    });
  }

  public beginFinale(): void {
    this.endFinale();
    if (!this.ctx || !this.worldGate || !this.finalOutput) return;
    this.finale = new FinaleScore(this.ctx,this.worldGate,this.finalOutput);
    this.adjustFinaleVolume();
    void this.loadChoirBuffer('daylight');
  }

  private adjustFinaleVolume(){
    if(!this.finale) return;
    this.finale.intro.gain.value=this.muted ? 0 : this.mainVolumeBoost;
    this.finale.song.gain.value=this.muted ? 0 : this.musicVolume*this.mainVolumeBoost;
  }

  public creditsClock(fallback:number){
    return this.finale?.clock(fallback) ?? {seconds:fallback,duration:SONG_SECONDS};
  }

  public endFinale():void {
    if(!this.finale) return;
    this.stopChoir(0.1);
    this.finale.dispose();
    this.finale=undefined;
  }

  public playFireBurst(ending=false): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 640;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(ending ? 0.18 * this.sfxVolume : 0.18, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 2.2);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ending && this.finale ? this.finale.intro : this.sfxGain);
    const cleanup = this.attachVoiceCleanup(src, [filter, gain]);
    try {
      src.start(now, 0, 2.25);
    } catch {
      cleanup();
    }
  }

  /**
   * Loads and decodes `public/audio/sfx/npc_gibberish.mp3` once for per-NPC voice variants
   * and the reverberant multi-acolyte Toronno Thelema Meetup Hall chorus.
   */
  private async ensureNpcGibberishBuffer(): Promise<AudioBuffer | null> {
    if (this.npcGibberishBuffer) return this.npcGibberishBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.npcGibberishLoading) return this.npcGibberishLoading;
    const ctx = this.ctx;
    this.npcGibberishLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/npc_gibberish.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.npcGibberishBuffer = decoded;
        // If the player is already inside the Toronno Thelema Hall, kick off queued chorus voices
        if (this.thelemaChorusDesiredCount > 0) {
          this.setThelemaChorusIntensity(this.thelemaChorusDesiredCount);
        }
        return decoded;
      } catch {
        return null;
      } finally {
        this.npcGibberishLoading = null;
      }
    })();
    return this.npcGibberishLoading;
  }

  /** Loads and caches Dillon's distinct gibberish sample (`public/audio/sfx/dillon_gibberish.mp3`). */
  private async ensureDillonGibberishBuffer(): Promise<AudioBuffer | null> {
    if (this.dillonGibberishBuffer) return this.dillonGibberishBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.dillonGibberishLoading) return this.dillonGibberishLoading;
    const ctx = this.ctx;
    this.dillonGibberishLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/dillon_gibberish.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.dillonGibberishBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        this.dillonGibberishLoading = null;
      }
    })();
    return this.dillonGibberishLoading;
  }

  /** Loads and caches Hairy Magg's 87 BPM beatbox loop (`public/audio/sfx/hairy_magg_beatbox.mp3`). */
  private async ensureHairyBeatboxBuffer(): Promise<AudioBuffer | null> {
    if (this.hairyBeatboxBuffer) return this.hairyBeatboxBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.hairyBeatboxLoading) return this.hairyBeatboxLoading;
    const ctx = this.ctx;
    this.hairyBeatboxLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/hairy_magg_beatbox.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.hairyBeatboxBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        this.hairyBeatboxLoading = null;
      }
    })();
    return this.hairyBeatboxLoading;
  }

  /** Loads and caches 6ixxer the Drake's lowered, subtle gibberish (`public/audio/sfx/sixxer_drake_voice.mp3`). */
  private async ensureSixxerVoiceBuffer(): Promise<AudioBuffer | null> {
    if (this.sixxerVoiceBuffer) return this.sixxerVoiceBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.sixxerVoiceLoading) return this.sixxerVoiceLoading;
    const ctx = this.ctx;
    this.sixxerVoiceLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/sixxer_drake_voice.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.sixxerVoiceBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        this.sixxerVoiceLoading = null;
      }
    })();
    return this.sixxerVoiceLoading;
  }

  /** Loads and caches Billionaire & Landlord dialogue chime (`public/audio/sfx/tycoon_dialogue_chime.mp3`). */
  private async ensureTycoonChimeBuffer(): Promise<AudioBuffer | null> {
    if (this.tycoonChimeBuffer) return this.tycoonChimeBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.tycoonChimeLoading) return this.tycoonChimeLoading;
    const ctx = this.ctx;
    this.tycoonChimeLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/tycoon_dialogue_chime.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.tycoonChimeBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        this.tycoonChimeLoading = null;
      }
    })();
    return this.tycoonChimeLoading;
  }

  /** Loads and caches Lake Aleister shore waves (`public/audio/sfx/lake_shore_waves.mp3`). */
  private async ensureLakeWavesBuffer(): Promise<AudioBuffer | null> {
    if (this.lakeWavesBuffer) return this.lakeWavesBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.lakeWavesLoading) return this.lakeWavesLoading;
    const ctx = this.ctx;
    this.lakeWavesLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/lake_shore_waves.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.lakeWavesBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        this.lakeWavesLoading = null;
      }
    })();
    return this.lakeWavesLoading;
  }

  /** Loads and caches subtle Lake Aleister shoreline gull calls (`public/audio/sfx/lake_gulls.mp3`). */
  private async ensureLakeGullsBuffer(): Promise<AudioBuffer | null> {
    if (this.lakeGullsBuffer) return this.lakeGullsBuffer;
    if (!this.ctx || typeof fetch !== 'function') return null;
    if (this.lakeGullsLoading) return this.lakeGullsLoading;
    const ctx = this.ctx;
    this.lakeGullsLoading = (async () => {
      try {
        const res = await fetch(resolveAssetUrl('/audio/sfx/lake_gulls.mp3'));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctx) return null;
        const decoded = await ctx.decodeAudioData(arr);
        this.lakeGullsBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        this.lakeGullsLoading = null;
      }
    })();
    return this.lakeGullsLoading;
  }

  /** Deterministic voice pitch/speed profile per NPC within strict +-20% bounds (0.80..1.20). */
  private getNpcVoiceProfile(speakerId: string): { rate: number; filterHz: number } {
    let h = 2166136261;
    for (let i = 0; i < speakerId.length; i++) {
      h ^= speakerId.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const norm = ((h >>> 0) % 1000) / 999; // 0..1
    const rate = 0.8 + norm * 0.4; // exact 0.80..1.20 (+-20% max)
    const filterHz = 2400 + norm * 1600; // deeper voices slightly warmer, higher voices crisper
    return { rate, filterHz };
  }

  /**
   * Plays a per-NPC pitched/timed variation of `npc_gibberish.mp3` while an NPC's text
   * reveals character by character. Audible yet gentle (never loud). Never used for Coalbucket.
   * Automatically routes Hairy Magg (`wanderer_hairy_magg`) to his signature rhythmic rap cadence.
   */
  public playNpcGibberish(speakerId: string, durationSec = 1.8): void {
    if (speakerId === 'wanderer_hairy_magg') {
      this.playRapGibberish(durationSec);
      return;
    }
    if (speakerId === 'secret_drake' || speakerId === 'sixxer_drake') {
      this.playSixxerDrakeGibberish(durationSec);
      return;
    }
    this.stopNpcGibberish();
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const dur = Math.max(0.28, Math.min(8.0, durationSec));
    if (!this.npcGibberishBuffer) {
      void this.ensureNpcGibberishBuffer();
      this.playProfessorGibberish();
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const buf = this.npcGibberishBuffer;
    const profile = this.getNpcVoiceProfile(speakerId);
    const jitter = (Math.random() - 0.5) * 0.06;
    const playbackRate = Math.max(0.8, Math.min(1.2, profile.rate + jitter));

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.setValueAtTime(playbackRate, now);

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.setValueAtTime(profile.filterHz, now);
    tone.Q.value = 0.7;

    const gain = ctx.createGain();
    const fadeIn = Math.min(0.05, dur * 0.18);
    const fadeOut = Math.min(0.24, Math.max(0.14, dur * 0.34));
    const fadeOutStart = Math.max(now + fadeIn + 0.02, now + dur - fadeOut);
    gain.gain.setValueAtTime(0.0004, now);
    gain.gain.linearRampToValueAtTime(0.145, now + fadeIn);
    if (fadeOutStart > now + fadeIn + 0.005) {
      gain.gain.setValueAtTime(0.145, fadeOutStart);
    }
    gain.gain.linearRampToValueAtTime(0.0001, now + dur);

    src.connect(tone);
    tone.connect(gain);
    gain.connect(this.sfxGain);

    // Warm gothic hall/street reverb send so gibberish breathes naturally and never cuts dry
    const extraNodes: AudioNode[] = [tone, gain];
    if (this.sfxReverbSend) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.46, now);
      gain.connect(wet);
      wet.connect(this.sfxReverbSend);
      extraNodes.push(wet);
    }

    const cleanup = this.attachVoiceCleanup(src, extraNodes, () => {
      if (this.activeNpcVoice?.src === src) {
        this.activeNpcVoice = null;
      }
    });
    this.activeNpcVoice = { src, gain, cleanup };

    const maxOffset = Math.max(0, buf.duration - 0.35);
    const offset = maxOffset > 0.1 ? Math.random() * maxOffset : 0;
    try {
      src.start(now, offset, dur + 0.09);
    } catch {
      cleanup();
    }
  }

  /**
   * Plays 6ixxer the Drake's lowered, very subtle gibberish (`public/audio/sfx/sixxer_drake_voice.mp3`)
   * with pitched-down timbre, gentle low-pass warmth, and soft stone-tower reverb.
   */
  public playSixxerDrakeGibberish(durationSec = 1.8): void {
    this.stopNpcGibberish();
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const dur = Math.max(0.32, Math.min(6.5, durationSec));
    if (!this.sixxerVoiceBuffer) {
      const generation = this.npcSpeechGeneration;
      const start = this.ctx.currentTime;
      void this.ensureSixxerVoiceBuffer().then(buffer => {
        if (generation !== this.npcSpeechGeneration || !this.ctx || this.muted) return;
        const remaining = dur - (this.ctx.currentTime - start);
        if (remaining < .2) return;
        if (buffer) this.playSixxerDrakeGibberish(remaining);
        else this.playProfessorGibberish();
      });
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const buf = this.sixxerVoiceBuffer;
    if (!buf) {
      this.playProfessorGibberish();
      return;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    // Lowered pitch (0.75..0.84) for 6ixxer's husky, moody Citadel-rim swagger
    const playbackRate = 0.75 + Math.random() * 0.09;
    src.playbackRate.setValueAtTime(playbackRate, now);

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.setValueAtTime(1850, now);
    tone.Q.value = 0.65;

    const gain = ctx.createGain();
    const fadeIn = Math.min(0.08, dur * 0.2);
    const fadeOut = Math.min(0.28, Math.max(0.15, dur * 0.35));
    const fadeOutStart = Math.max(now + fadeIn + 0.02, now + dur - fadeOut);
    // Keep his low register audible alongside the Citadel ambience.
    const peakGain = 0.145;
    gain.gain.setValueAtTime(0.0004, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
    if (fadeOutStart > now + fadeIn + 0.005) {
      gain.gain.setValueAtTime(peakGain, fadeOutStart);
    }
    gain.gain.linearRampToValueAtTime(0.0001, now + dur);

    src.connect(tone);
    tone.connect(gain);
    gain.connect(this.sfxGain);

    const extraNodes: AudioNode[] = [tone, gain];
    if (this.sfxReverbSend) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.52, now);
      gain.connect(wet);
      wet.connect(this.sfxReverbSend);
      extraNodes.push(wet);
    }

    const cleanup = this.attachVoiceCleanup(src, extraNodes, () => {
      if (this.activeNpcVoice?.src === src) {
        this.activeNpcVoice = null;
      }
    });
    this.activeNpcVoice = { src, gain, cleanup };

    const maxOffset = Math.max(0, buf.duration - 0.35);
    const offset = maxOffset > 0.1 ? Math.random() * maxOffset : 0;
    try {
      src.start(now, offset, dur + 0.1);
    } catch {
      cleanup();
    }
  }

  /**
   * Plays the crisp register/matrícula chime (`public/audio/sfx/tycoon_dialogue_chime.mp3`)
   * whenever opening or leaving dialogue with a Billionaire or Landlord Andy Ryan.
   */
  public playTycoonDialogueSound(phase: 'open' | 'close' = 'open'): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    if (!this.tycoonChimeBuffer) {
      void this.ensureTycoonChimeBuffer();
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;

    if (this.tycoonChimeBuffer) {
      const buf = this.tycoonChimeBuffer;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      // Slightly brighter when greeting a tycoon/landlord, slightly lower when leaving
      src.playbackRate.setValueAtTime(phase === 'open' ? 1.03 : 0.93, now);

      const gain = ctx.createGain();
      const dur = Math.min(2.4, Math.max(0.35, buf.duration / (phase === 'open' ? 1.03 : 0.93)));
      const peak = phase === 'open' ? 0.15 : 0.125;
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.025);
      gain.gain.setValueAtTime(peak, now + Math.max(0.06, dur - 0.18));
      gain.gain.linearRampToValueAtTime(0.0001, now + dur);

      src.connect(gain);
      gain.connect(this.sfxGain);

      const extraNodes: AudioNode[] = [gain];
      if (this.sfxReverbSend) {
        const wet = ctx.createGain();
        wet.gain.setValueAtTime(0.34, now);
        gain.connect(wet);
        wet.connect(this.sfxReverbSend);
        extraNodes.push(wet);
      }

      const cleanup = this.attachVoiceCleanup(src, extraNodes);
      try {
        src.start(now);
      } catch {
        cleanup();
      }
      return;
    }

    // Crisp brass bell fallback if sample hasn't finished decoding yet
    const freqs = phase === 'open' ? [1318.5, 1975.5] : [1174.7, 880.0];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t0 = now + idx * 0.075;
      osc.frequency.setValueAtTime(f, t0);
      g.gain.setValueAtTime(0.0004, t0);
      g.gain.linearRampToValueAtTime(0.07, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.36);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    });
  }

  /**
   * Occasionally plays a gentle Lake Aleister shoreline gull call (`public/audio/sfx/lake_gulls.mp3`)
   * kept quiet and airy so it enhances the waterfront without ever being loud or intrusive.
   */
  public playLakeShoreGulls(force = false): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const nowMs = Date.now();
    if (!force && nowMs - this.lastLakeGullMs < 16000) return;
    this.lastLakeGullMs = nowMs;

    if (!this.lakeGullsBuffer) {
      void this.ensureLakeGullsBuffer();
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const buf = this.lakeGullsBuffer;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    // Gentle natural pitch variation & low airy waterfront volume
    const playbackRate = 0.9 + Math.random() * 0.2;
    src.playbackRate.setValueAtTime(playbackRate, now);
    const peakGain = 0.065 + Math.random() * 0.065; // soft & never harsh

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.setValueAtTime(2600 + Math.random() * 600, now);
    tone.Q.value = 0.55;

    const desiredDur = Math.min(buf.duration / playbackRate, 2.8 + Math.random() * 2.8);
    const sourceSpan = Math.min(buf.duration, desiredDur * playbackRate);
    const maxOffset = Math.max(0, buf.duration - sourceSpan - 0.1);
    const offset = maxOffset > 0.2 ? Math.random() * maxOffset : 0;

    const gain = ctx.createGain();
    const fadeIn = Math.min(0.75, desiredDur * 0.25);
    const fadeOut = Math.min(1.1, desiredDur * 0.35);
    gain.gain.setValueAtTime(0.0003, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
    gain.gain.setValueAtTime(peakGain, now + Math.max(fadeIn + 0.05, desiredDur - fadeOut));
    gain.gain.linearRampToValueAtTime(0.0001, now + desiredDur);

    src.connect(tone);
    tone.connect(gain);
    gain.connect(this.sfxGain);

    const extraNodes: AudioNode[] = [tone, gain];
    if (this.sfxReverbSend) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.55, now);
      gain.connect(wet);
      wet.connect(this.sfxReverbSend);
      extraNodes.push(wet);
    }

    const cleanup = this.attachVoiceCleanup(src, extraNodes);
    try {
      src.start(now, offset, desiredDur + 0.08);
    } catch {
      cleanup();
    }
  }

  /**
   * Occasionally plays a gentle Lake Aleister shoreline wave lap (`public/audio/sfx/lake_shore_waves.mp3`)
   * with randomized speed (slower & faster) and randomized volume (very low to a bit louder).
   * Enforces a natural cooldown so waves never play constantly.
   */
  public playHungerRelief(): void {
    const ctx = this.ctx, bus = this.sfxGain;
    if (!ctx || !bus || this.muted || ctx.state !== 'running') return;
    // A soft D major arpeggio. Leave a little room for the shop bell.
    [587.33, 739.99, 880, 1174.66].forEach((hz, i) => {
      const start = ctx.currentTime + 0.32 + i * 0.115;
      const end = start + (i === 3 ? 0.78 : 0.46);
      const note = ctx.createOscillator(), envelope = ctx.createGain();
      note.frequency.value = hz;
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(0.073 - i * 0.008, start + 0.018);
      envelope.gain.exponentialRampToValueAtTime(0.0001, end);
      note.connect(envelope).connect(bus);
      note.start(start);
      note.stop(end);
    });
  }

  public playRotorBuzz(): (() => void) | undefined {
    const ctx = this.ctx, bus = this.sfxGain;
    if (!ctx || !bus || this.muted || ctx.state !== 'running') return;
    const gain = ctx.createGain();
    const start = ctx.currentTime;
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(.022,start+.55);
    gain.gain.linearRampToValueAtTime(.016,start+4.4);
    gain.gain.exponentialRampToValueAtTime(.0001,start+5.1);
    gain.connect(bus);
    for (const hz of [139,143,151]) {
      const motor = ctx.createOscillator();
      motor.type = 'triangle';
      motor.frequency.setValueAtTime(hz*.75,start);
      for (let i=0;i<5;i++) motor.frequency.linearRampToValueAtTime(hz+(i%2 ? 12 : 0),start+.45+i*.96);
      motor.frequency.exponentialRampToValueAtTime(hz*2,start+5);
      motor.connect(gain);
      motor.start(start);
      motor.stop(start+5.15);
    }
    return () => {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0,ctx.currentTime,.025);
    };
  }

  public playSaxBreak(): void {
    const ctx=this.ctx, bus=this.sfxGain;
    if(!ctx || !bus || this.muted || ctx.state !== 'running')return;
    const reed=ctx.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.6,.35,.4,.18,.1]));
    [196,233,294,349,330].forEach((hz,i)=>{
      const start=ctx.currentTime+i*.14;
      const note=ctx.createOscillator(), gain=ctx.createGain();
      note.setPeriodicWave(reed);
      note.frequency.setValueAtTime(hz*.94,start);
      note.frequency.exponentialRampToValueAtTime(hz,start+.05);
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(.065,start+.025);
      const end=start+(i === 4 ? .36 : .16);
      gain.gain.linearRampToValueAtTime(0,end);
      note.connect(gain).connect(bus);
      note.start(start);
      note.stop(end);
    });
  }

  public playLakeShoreWaves(force = false): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const nowMs = Date.now();
    if (!force && nowMs - this.lastLakeWaveMs < 11000) return;
    this.lastLakeWaveMs = nowMs;

    if (!this.lakeWavesBuffer) {
      void this.ensureLakeWavesBuffer();
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Randomized playback speed: slower (0.72x) to faster (1.26x)
    const playbackRate = 0.72 + Math.random() * 0.54;
    // Randomized volume: very low (0.085) to a bit louder (0.26)
    const peakGain = 0.085 + Math.random() * 0.175;

    if (this.lakeWavesBuffer) {
      const buf = this.lakeWavesBuffer;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.setValueAtTime(playbackRate, now);

      const tone = ctx.createBiquadFilter();
      tone.type = 'lowpass';
      tone.frequency.setValueAtTime(1600 + Math.random() * 1400, now);
      tone.Q.value = 0.6;

      // Play a natural 4.5..9.0s slice from a random position in the 16s lake-shore recording
      const desiredDur = 4.5 + Math.random() * 4.5;
      const maxPlayableDur = Math.max(1.2, buf.duration / playbackRate);
      const effectiveDur = Math.min(desiredDur, maxPlayableDur);
      const sourceSpan = Math.min(buf.duration, effectiveDur * playbackRate);
      const maxOffset = Math.max(0, buf.duration - sourceSpan - 0.1);
      const offset = maxOffset > 0.25 ? Math.random() * maxOffset : 0;

      const gain = ctx.createGain();
      const fadeIn = Math.min(1.4, effectiveDur * 0.28);
      const fadeOut = Math.min(1.8, effectiveDur * 0.34);
      gain.gain.setValueAtTime(0.0004, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
      gain.gain.setValueAtTime(peakGain, now + Math.max(fadeIn + 0.05, effectiveDur - fadeOut));
      gain.gain.linearRampToValueAtTime(0.0001, now + effectiveDur);

      src.connect(tone);
      tone.connect(gain);
      gain.connect(this.sfxGain);

      const extraNodes: AudioNode[] = [tone, gain];
      if (this.sfxReverbSend) {
        const wet = ctx.createGain();
        wet.gain.setValueAtTime(0.45, now);
        gain.connect(wet);
        wet.connect(this.sfxReverbSend);
        extraNodes.push(wet);
      }

      const cleanup = this.attachVoiceCleanup(src, extraNodes);
      try {
        src.start(now, offset, effectiveDur + 0.08);
      } catch {
        cleanup();
      }
      return;
    }

    // Soft filtered pink-noise wave wash fallback if sample hasn't decoded yet
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      src.playbackRate.setValueAtTime(playbackRate, now);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(320, now);
      lp.frequency.linearRampToValueAtTime(920, now + 1.4);
      lp.frequency.linearRampToValueAtTime(280, now + 3.4);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0004, now);
      g.gain.linearRampToValueAtTime(peakGain * 0.55, now + 1.3);
      g.gain.linearRampToValueAtTime(0.0001, now + 3.6);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.sfxGain);
      const cleanup = this.attachVoiceCleanup(src, [lp, g]);
      try {
        src.start(now, 0, 3.65);
      } catch {
        cleanup();
      }
    }
  }

  /** Playful retro cadential chime for Comically Non-Fatal Detours & Misadventures. */
  public playMisadventureChime(isNonDeath = false): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const notes = isNonDeath ? [392.0, 493.88, 587.33, 783.99] : [440.0, 415.3, 392.0, 311.13];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t0 = now + idx * 0.13;
      const dur = idx === notes.length - 1 ? 0.52 : 0.16;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0004, t0);
      g.gain.linearRampToValueAtTime(0.085, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0004, t0 + dur);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    });
  }

  /** Crisp dice rattle + chime for bold aspect gambits (pass or comical fail-forward). */
  public playGambitRoll(passed: boolean): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const notes = passed ? [523.25, 659.25, 783.99] : [392.0, 349.23, 329.63];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = passed ? 'sine' : 'triangle';
      const t0 = now + idx * 0.075;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0004, t0);
      g.gain.linearRampToValueAtTime(0.075, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.28);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    });
  }

  /**
   * Plays Hairy Magg's unmistakable, charismatic boom-bap freestyle rap gibberish:
   * steady 92-96 BPM 16th-note pocket with syncopated hip-hop flow patterns,
   * natural bar-end breath pauses, rhythmically gated & inflected vocal bursts,
   * a subtle warm chest/head-nod pulse, and street-corner reverb.
   */
  public playRapGibberish(durationSec = 1.85): void {
    this.stopNpcGibberish();
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dur = Math.max(0.35, Math.min(8.5, durationSec));

    if (!this.hairyBeatboxBuffer) {
      void this.ensureHairyBeatboxBuffer();
    }

    // Play Hairy Magg's 87 BPM musical beatbox loop (gentle volume, bar-aligned random slice, warm reverb!)
    if (this.hairyBeatboxBuffer) {
      const buf = this.hairyBeatboxBuffer;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.playbackRate.setValueAtTime(0.985 + Math.random() * 0.03, now);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(5200, now);
      lp.Q.setValueAtTime(0.55, now);

      const gain = ctx.createGain();
      const peakGain = 0.145; // Comfortable, not too loud
      const fadeIn = Math.min(0.06, dur * 0.16);
      const fadeOut = Math.min(0.28, Math.max(0.18, dur * 0.30));
      const fadeOutStart = Math.max(now + fadeIn + 0.02, now + dur - fadeOut);
      gain.gain.setValueAtTime(0.0004, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
      if (fadeOutStart > now + fadeIn + 0.005) {
        gain.gain.setValueAtTime(peakGain, fadeOutStart);
      }
      gain.gain.linearRampToValueAtTime(0.0001, now + dur);

      src.connect(lp);
      lp.connect(gain);
      gain.connect(this.sfxGain);

      const extraNodes: AudioNode[] = [lp, gain];
      if (this.sfxReverbSend) {
        const wet = ctx.createGain();
        wet.gain.setValueAtTime(0.34, now);
        gain.connect(wet);
        wet.connect(this.sfxReverbSend);
        extraNodes.push(wet);
      }

      const cleanup = this.attachVoiceCleanup(src, extraNodes, () => {
        if (this.activeNpcVoice?.src === src) {
          this.activeNpcVoice = null;
        }
      });
      this.activeNpcVoice = { src, gain, cleanup };

      // Start on a clean 87-BPM bar boundary (1 bar = 2.7586s)
      const barSec = (60 / 87) * 4;
      const barCount = Math.max(1, Math.floor(buf.duration / barSec));
      const offset = (Math.floor(Math.random() * barCount) * barSec) % Math.max(0.1, buf.duration);
      try {
        src.start(now, offset, dur + 0.08);
      } catch {
        cleanup();
      }
      return;
    }

    if (!this.npcGibberishBuffer) {
      void this.ensureNpcGibberishBuffer();
    }

    // Silky master envelope with warm street-corner reverb send (~0.38)
    const masterGain = ctx.createGain();
    const fadeIn = Math.min(0.05, dur * 0.14);
    const fadeOut = Math.min(0.24, Math.max(0.16, dur * 0.28));
    const fadeOutStart = Math.max(now + fadeIn + 0.02, now + dur - fadeOut);
    masterGain.gain.setValueAtTime(0.0004, now);
    masterGain.gain.linearRampToValueAtTime(0.158, now + fadeIn);
    if (fadeOutStart > now + fadeIn + 0.005) {
      masterGain.gain.setValueAtTime(0.158, fadeOutStart);
    }
    masterGain.gain.linearRampToValueAtTime(0.0001, now + dur);
    masterGain.connect(this.sfxGain);

    const extraNodes: AudioNode[] = [masterGain];
    const sources: AudioScheduledSourceNode[] = [];

    if (this.sfxReverbSend) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.38, now);
      masterGain.connect(wet);
      wet.connect(this.sfxReverbSend);
      extraNodes.push(wet);
    }

    // Boom-bap tempo (92-96 BPM -> 16th-note grid ~156-163ms) + subtle pocket swing
    const bpm = 92 + Math.random() * 4;
    const sixteenth = 60 / bpm / 4;
    const swingOffset = 0.011;

    // 4 rotating 16-step hip-hop cadence patterns (0 = rest/breath, 1 = pocket syllable, 2 = accented rhyme hit)
    const patterns: readonly (readonly number[])[] = [
      // Classic 1-e-&-a, 2-&-a, 3-e-&, 4-a with natural bar-end breath pause
      [2, 1, 1, 1, 2, 0, 1, 1, 2, 1, 1, 0, 2, 0, 1, 0],
      // Syncopated street-corner bounce with punchline drop & breath
      [2, 0, 1, 1, 2, 1, 1, 0, 1, 1, 2, 1, 2, 1, 0, 0],
      // Brisk internal-rhyme flow + breath before next bar
      [1, 1, 2, 1, 2, 0, 1, 1, 1, 2, 1, 1, 2, 0, 0, 0],
      // Laid-back Toronto freestyle cadence + pickup into beat 1
      [2, 1, 0, 1, 2, 1, 1, 1, 0, 1, 2, 1, 2, 0, 1, 0]
    ];
    const startPatternIdx = Math.floor(Math.random() * patterns.length);

    const hasSample = this.npcGibberishBuffer !== null;

    // Layer 1: Rhythmically chopped/gated `npc_gibberish.mp3` with dynamic vocal-tract formant shaping
    let sampleSrc: AudioBufferSourceNode | null = null;
    let sampleFormant: BiquadFilterNode | null = null;
    let sampleGate: GainNode | null = null;
    if (this.npcGibberishBuffer) {
      const buf = this.npcGibberishBuffer;
      sampleSrc = ctx.createBufferSource();
      sampleSrc.buffer = buf;
      sampleSrc.loop = true;
      sampleSrc.playbackRate.setValueAtTime(1.06, now);

      sampleFormant = ctx.createBiquadFilter();
      sampleFormant.type = 'peaking';
      sampleFormant.frequency.setValueAtTime(860, now);
      sampleFormant.Q.setValueAtTime(2.3, now);
      sampleFormant.gain.setValueAtTime(4.5, now);

      const sampleTone = ctx.createBiquadFilter();
      sampleTone.type = 'lowpass';
      sampleTone.frequency.setValueAtTime(3400, now);
      sampleTone.Q.setValueAtTime(0.65, now);

      sampleGate = ctx.createGain();
      sampleGate.gain.setValueAtTime(0.0005, now);

      sampleSrc.connect(sampleFormant);
      sampleFormant.connect(sampleTone);
      sampleTone.connect(sampleGate);
      sampleGate.connect(masterGain);

      extraNodes.push(sampleFormant, sampleTone, sampleGate);
      sources.push(sampleSrc);
    }

    // Layer 2: Rhythmic vocal-tract dual-formant cadence synth (adds unmistakable spoken pitch inflection
    // beneath the sample, and seamlessly carries the full rap cadence if sample is still loading)
    const vocalOsc = ctx.createOscillator();
    vocalOsc.type = 'sawtooth';
    const chestOsc = ctx.createOscillator();
    chestOsc.type = 'triangle';

    const chestMix = ctx.createGain();
    chestMix.gain.setValueAtTime(0.45, now);
    const sylGate = ctx.createGain();
    sylGate.gain.setValueAtTime(0.0005, now);

    const formant1 = ctx.createBiquadFilter();
    formant1.type = 'bandpass';
    formant1.frequency.setValueAtTime(540, now);
    formant1.Q.setValueAtTime(2.8, now);

    const formant2 = ctx.createBiquadFilter();
    formant2.type = 'bandpass';
    formant2.frequency.setValueAtTime(1320, now);
    formant2.Q.setValueAtTime(3.3, now);

    const f1Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.85, now);
    const f2Gain = ctx.createGain();
    f2Gain.gain.setValueAtTime(0.52, now);

    const vocalWarmth = ctx.createBiquadFilter();
    vocalWarmth.type = 'lowpass';
    vocalWarmth.frequency.setValueAtTime(2450, now);
    vocalWarmth.Q.setValueAtTime(0.65, now);

    const synthLevel = ctx.createGain();
    synthLevel.gain.setValueAtTime(hasSample ? 0.32 : 0.92, now);

    vocalOsc.connect(sylGate);
    chestOsc.connect(chestMix);
    chestMix.connect(sylGate);
    sylGate.connect(formant1);
    sylGate.connect(formant2);
    formant1.connect(f1Gain);
    formant2.connect(f2Gain);
    f1Gain.connect(vocalWarmth);
    f2Gain.connect(vocalWarmth);
    vocalWarmth.connect(synthLevel);
    synthLevel.connect(masterGain);

    extraNodes.push(chestMix, sylGate, formant1, formant2, f1Gain, f2Gain, vocalWarmth, synthLevel);
    sources.push(vocalOsc, chestOsc);

    // Layer 3: Super subtle warm low-end chest / head-nod boom-bap pulse on beats 1 & 3 (+ syncopated pickup)
    const pulseOsc = ctx.createOscillator();
    pulseOsc.type = 'sine';
    pulseOsc.frequency.setValueAtTime(64, now);
    const pulseGain = ctx.createGain();
    pulseGain.gain.setValueAtTime(0.0004, now);
    pulseOsc.connect(pulseGain);
    pulseGain.connect(masterGain);
    extraNodes.push(pulseGain);
    sources.push(pulseOsc);

    // Whisper-soft rhythmic consonant / backbeat breath accent on beats 2 & 4
    let breathSrc: AudioBufferSourceNode | null = null;
    let breathGate: GainNode | null = null;
    if (this.noiseBuffer) {
      breathSrc = ctx.createBufferSource();
      breathSrc.buffer = this.noiseBuffer;
      breathSrc.loop = true;
      const breathBp = ctx.createBiquadFilter();
      breathBp.type = 'bandpass';
      breathBp.frequency.setValueAtTime(1850, now);
      breathBp.Q.setValueAtTime(1.5, now);
      breathGate = ctx.createGain();
      breathGate.gain.setValueAtTime(0.0003, now);
      breathSrc.connect(breathBp);
      breathBp.connect(breathGate);
      breathGate.connect(masterGain);
      extraNodes.push(breathBp, breathGate);
      sources.push(breathSrc);
    }

    // Charismatic spoken-rap vowel & baritone-tenor cadence tables
    const rapPitches = [156, 164, 150, 172, 144, 160, 168, 138, 158, 166, 148, 134];
    const vowelF1 = [520, 680, 440, 740, 580, 410, 640, 490];
    const vowelF2 = [1260, 1620, 1080, 1740, 1380, 1020, 1520, 1180];
    const samplePeaks = [720, 1040, 820, 1320, 900, 1180, 680, 1420];
    const seed = Math.floor(Math.random() * rapPitches.length);

    // Schedule the entire utterance onto the tight 16th-note boom-bap cadence grid
    const totalSteps = Math.max(2, Math.floor((dur - 0.04) / sixteenth));
    for (let step = 0; step < totalSteps; step++) {
      const barIdx = Math.floor(step / 16);
      const stepInBar = step % 16;
      const pattern = patterns[(startPatternIdx + barIdx) % patterns.length];
      const hit = pattern[stepInBar];
      const t = now + 0.012 + step * sixteenth + (step % 2 === 1 ? swingOffset : 0);
      if (t >= now + dur - 0.03) break;

      // Subtle warm low-end head-nod pulse on beat 1, beat 3, and syncopated "3-&"
      if (stepInBar === 0 || stepInBar === 8 || stepInBar === 10) {
        const thumpPeak = stepInBar === 0 ? 0.21 : stepInBar === 8 ? 0.17 : 0.11;
        pulseOsc.frequency.setValueAtTime(84, t);
        pulseOsc.frequency.exponentialRampToValueAtTime(47, t + 0.088);
        pulseGain.gain.setValueAtTime(0.0004, t);
        pulseGain.gain.linearRampToValueAtTime(thumpPeak, t + 0.01);
        pulseGain.gain.exponentialRampToValueAtTime(0.0004, t + 0.115);
      }

      // Whisper-soft rhythmic breath/consonant snap on backbeats 2 & 4
      if (breathGate && (stepInBar === 4 || stepInBar === 12)) {
        breathGate.gain.setValueAtTime(0.0003, t);
        breathGate.gain.linearRampToValueAtTime(0.085, t + 0.008);
        breathGate.gain.exponentialRampToValueAtTime(0.0003, t + 0.052);
      }

      if (hit === 0) {
        // Natural breath / rhythmic rest pocket
        if (sampleGate) {
          sampleGate.gain.setTargetAtTime(0.004, t, 0.016);
        }
        sylGate.gain.setTargetAtTime(0.0005, t, 0.014);
        continue;
      }

      const isAccent = hit >= 2;
      const isRhymeLanding = stepInBar === 4 || stepInBar === 12;
      const sylDur = Math.min(sixteenth * (isAccent ? 0.84 : 0.72), Math.max(0.04, now + dur - t - 0.015));
      const att = Math.min(0.014, sylDur * 0.25);

      // Rhythmic pitch inflection: energetic forward setups, confident drop on beat-2/4 rhyme hits
      const baseHz =
        rapPitches[(step + seed) % rapPitches.length] *
        (isRhymeLanding ? 0.91 : isAccent ? 1.05 : 1.0) *
        (0.98 + Math.random() * 0.04);
      const endHz = baseHz * (isRhymeLanding ? 0.88 : isAccent ? 0.96 : 1.04);
      const f1 = vowelF1[(step + seed) % vowelF1.length];
      const f2 = vowelF2[(step + seed) % vowelF2.length];

      vocalOsc.frequency.setValueAtTime(baseHz, t);
      vocalOsc.frequency.linearRampToValueAtTime(endHz, t + sylDur);
      chestOsc.frequency.setValueAtTime(baseHz * 0.5, t);
      chestOsc.frequency.linearRampToValueAtTime(endHz * 0.5, t + sylDur);
      formant1.frequency.setValueAtTime(f1, t);
      formant2.frequency.setValueAtTime(f2, t);

      const synthPeak = isAccent ? 0.95 : 0.68;
      sylGate.gain.setValueAtTime(0.0005, t);
      sylGate.gain.linearRampToValueAtTime(synthPeak, t + att);
      sylGate.gain.exponentialRampToValueAtTime(0.0008, t + sylDur);

      if (sampleSrc && sampleFormant && sampleGate) {
        const rateTarget = Math.max(
          0.92,
          Math.min(1.18, (isRhymeLanding ? 0.99 : isAccent ? 1.11 : 1.05) + (Math.random() - 0.5) * 0.04)
        );
        sampleSrc.playbackRate.setValueAtTime(rateTarget, t);
        sampleFormant.frequency.setValueAtTime(samplePeaks[(step + seed) % samplePeaks.length], t);
        const samplePeak = isAccent ? 1.0 : 0.72;
        sampleGate.gain.setValueAtTime(0.006, t);
        sampleGate.gain.linearRampToValueAtTime(samplePeak, t + att);
        sampleGate.gain.setValueAtTime(samplePeak * 0.92, t + Math.max(att + 0.006, sylDur * 0.65));
        sampleGate.gain.linearRampToValueAtTime(0.006, t + sylDur);
      }
    }

    let cleaned = false;
    const cleanup = (): void => {
      if (cleaned) return;
      cleaned = true;
      for (const n of extraNodes) {
        try {
          n.disconnect();
        } catch {
          // ignore
        }
      }
      for (const s of sources) {
        try {
          s.disconnect();
        } catch {
          // ignore
        }
      }
    };

    const stopAt = now + dur + 0.04;
    const endTimer = this.scheduleCleanupTimer(() => {
      if (this.activeRapVoice?.masterGain === masterGain) {
        this.activeRapVoice = null;
        cleanup();
      }
    }, Math.round((dur + 0.16) * 1000));

    this.activeRapVoice = {
      sources,
      masterGain,
      cleanup,
      endTimer
    };

    try {
      if (sampleSrc && this.npcGibberishBuffer) {
        const maxOff = Math.max(0, this.npcGibberishBuffer.duration - 0.35);
        const off = maxOff > 0.1 ? Math.random() * maxOff : 0;
        sampleSrc.start(now, off);
        sampleSrc.stop(stopAt);
      }
      if (breathSrc) {
        breathSrc.start(now, Math.random() * 0.8);
        breathSrc.stop(stopAt);
      }
      vocalOsc.start(now);
      chestOsc.start(now);
      pulseOsc.start(now);
      vocalOsc.stop(stopAt);
      chestOsc.stop(stopAt);
      pulseOsc.stop(stopAt);
    } catch {
      this.clearCleanupTimer(endTimer);
      this.activeRapVoice = null;
      cleanup();
    }
  }

  public stopRapGibberish(): void {
    const cur = this.activeRapVoice;
    if (!cur) return;
    this.activeRapVoice = null;
    this.clearCleanupTimer(cur.endTimer);
    if (this.ctx && this.ctx.state === 'running') {
      const now = this.ctx.currentTime;
      const releaseSec = 0.18;
      try {
        this.holdAudioParam(cur.masterGain.gain, now, 0.15);
        cur.masterGain.gain.linearRampToValueAtTime(0.0001, now + releaseSec);
        for (const src of cur.sources) {
          try {
            src.stop(now + releaseSec + 0.03);
          } catch {
            // already stopped
          }
        }
        this.scheduleCleanupTimer(() => cur.cleanup(), Math.round((releaseSec + 0.16) * 1000));
      } catch {
        cur.cleanup();
      }
    } else {
      for (const src of cur.sources) {
        try {
          src.stop();
        } catch {
          // already stopped
        }
      }
      cur.cleanup();
    }
  }

  /**
   * Plays Dillon's unmistakable, warm young baritone-tenor conversational voice
   * (fundamental 175–225 Hz, contemplative rising/falling intonation, soft rounded
   * vowel formants, gentler breathy attack, slightly brisker thoughtful syllable
   * grouping, lighter warmth than deep/raspy NPC voices, and warm room reverb fade-out).
   */
  public playDillonGibberish(durationSec = 1.25): void {
    this.stopDillonGibberish();
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dur = Math.max(0.32, Math.min(4.2, durationSec));

    if (!this.dillonGibberishBuffer) {
      void this.ensureDillonGibberishBuffer();
    }

    // Play pitched/filtered variants of Dillon's dedicated sample (`public/audio/sfx/dillon_gibberish.mp3`), not too loud!
    if (this.dillonGibberishBuffer) {
      const buf = this.dillonGibberishBuffer;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      // Distinct per-utterance variant (rate 0.88..1.16 + warm tone variation)
      const rateVariant = 0.88 + Math.random() * 0.28;
      src.playbackRate.setValueAtTime(rateVariant, now);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1150 + Math.random() * 750, now);
      bp.Q.setValueAtTime(0.85, now);

      const masterGain = ctx.createGain();
      const peakGain = 0.135; // Soft, distinct, never too loud
      const fadeIn = Math.min(0.05, dur * 0.16);
      const fadeOut = Math.min(0.24, Math.max(0.15, dur * 0.28));
      const fadeOutStart = Math.max(now + fadeIn + 0.02, now + dur - fadeOut);
      masterGain.gain.setValueAtTime(0.0004, now);
      masterGain.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
      if (fadeOutStart > now + fadeIn + 0.005) {
        masterGain.gain.setValueAtTime(peakGain, fadeOutStart);
      }
      masterGain.gain.linearRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(masterGain);
      masterGain.connect(this.sfxGain);

      const extraNodes: AudioNode[] = [bp, masterGain];
      if (this.sfxReverbSend) {
        const wet = ctx.createGain();
        wet.gain.setValueAtTime(0.36, now);
        masterGain.connect(wet);
        wet.connect(this.sfxReverbSend);
        extraNodes.push(wet);
      }

      let cleaned = false;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        try {
          src.disconnect();
          for (const n of extraNodes) n.disconnect();
        } catch {
          // already disconnected
        }
        if (this.activeDillonVoice?.masterGain === masterGain) {
          this.activeDillonVoice = null;
        }
      };
      const endTimer = this.scheduleCleanupTimer(() => {
        if (this.activeDillonVoice?.masterGain === masterGain) {
          this.activeDillonVoice = null;
          cleanup();
        }
      }, Math.round((dur + 0.16) * 1000));
      src.onended = cleanup;
      this.activeDillonVoice = { sources: [src], masterGain, cleanup, endTimer };

      const maxOffset = Math.max(0, buf.duration - 0.35);
      const offset = maxOffset > 0.1 ? Math.random() * maxOffset : 0;
      try {
        src.start(now, offset, dur + 0.08);
      } catch {
        cleanup();
      }
      return;
    }

    const masterGain = ctx.createGain();
    const fadeIn = Math.min(0.055, dur * 0.16);
    const fadeOut = Math.min(0.26, Math.max(0.16, dur * 0.30));
    const fadeOutStart = Math.max(now + fadeIn + 0.02, now + dur - fadeOut);
    masterGain.gain.setValueAtTime(0.0004, now);
    masterGain.gain.linearRampToValueAtTime(0.158, now + fadeIn);
    if (fadeOutStart > now + fadeIn + 0.005) {
      masterGain.gain.setValueAtTime(0.158, fadeOutStart);
    }
    masterGain.gain.linearRampToValueAtTime(0.0001, now + dur);

    // Strip deep low-end rumble so Dillon sits cleanly & lightly above deep/raspy NPC voices
    const bodyHp = ctx.createBiquadFilter();
    bodyHp.type = 'highpass';
    bodyHp.frequency.setValueAtTime(132, now);
    bodyHp.Q.setValueAtTime(0.65, now);

    // Soft rounded young baritone-tenor vowel formants (F1 warm openness, F2 articulate clarity, F3 airy warmth)
    const formant1 = ctx.createBiquadFilter();
    formant1.type = 'bandpass';
    formant1.frequency.setValueAtTime(540, now);
    formant1.Q.setValueAtTime(3.3, now);

    const formant2 = ctx.createBiquadFilter();
    formant2.type = 'bandpass';
    formant2.frequency.setValueAtTime(1520, now);
    formant2.Q.setValueAtTime(3.9, now);

    const formant3 = ctx.createBiquadFilter();
    formant3.type = 'bandpass';
    formant3.frequency.setValueAtTime(2520, now);
    formant3.Q.setValueAtTime(4.2, now);

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(2850, now);
    warmth.Q.setValueAtTime(0.62, now);

    const f1Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.92, now);
    const f2Gain = ctx.createGain();
    f2Gain.gain.setValueAtTime(0.58, now);
    const f3Gain = ctx.createGain();
    f3Gain.gain.setValueAtTime(0.20, now);

    formant1.connect(f1Gain);
    formant2.connect(f2Gain);
    formant3.connect(f3Gain);
    f1Gain.connect(warmth);
    f2Gain.connect(warmth);
    f3Gain.connect(warmth);
    warmth.connect(bodyHp);
    bodyHp.connect(masterGain);
    masterGain.connect(this.sfxGain);

    const extraNodes: AudioNode[] = [
      bodyHp,
      formant1,
      formant2,
      formant3,
      f1Gain,
      f2Gain,
      f3Gain,
      warmth,
      masterGain
    ];
    if (this.sfxReverbSend) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.44, now);
      masterGain.connect(wet);
      wet.connect(this.sfxReverbSend);
      extraNodes.push(wet);
    }

    // Two gentle oscillators: warm triangle fundamental (175-225 Hz) + soft 2nd-harmonic tenor sheen (no heavy sub!)
    const voiceOsc = ctx.createOscillator();
    voiceOsc.type = 'triangle';
    const harmonicOsc = ctx.createOscillator();
    harmonicOsc.type = 'sine';
    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.28, now);
    const sylGain = ctx.createGain();
    sylGain.gain.setValueAtTime(0.0005, now);

    voiceOsc.connect(sylGain);
    harmonicOsc.connect(harmonicGain);
    harmonicGain.connect(sylGain);
    sylGain.connect(formant1);
    sylGain.connect(formant2);
    sylGain.connect(formant3);
    extraNodes.push(harmonicGain, sylGain);

    const sources: AudioScheduledSourceNode[] = [voiceOsc, harmonicOsc];

    // Subtle soft breathy onset layer for natural human articulation
    let breathSrc: AudioBufferSourceNode | null = null;
    let breathGain: GainNode | null = null;
    if (this.noiseBuffer) {
      breathSrc = ctx.createBufferSource();
      breathSrc.buffer = this.noiseBuffer;
      breathSrc.loop = true;
      const breathBp = ctx.createBiquadFilter();
      breathBp.type = 'bandpass';
      breathBp.frequency.setValueAtTime(1950, now);
      breathBp.Q.setValueAtTime(1.6, now);
      breathGain = ctx.createGain();
      breathGain.gain.setValueAtTime(0.0003, now);
      breathSrc.connect(breathBp);
      breathBp.connect(breathGain);
      breathGain.connect(warmth);
      extraNodes.push(breathBp, breathGain);
      sources.push(breathSrc);
    }

    // Thoughtful young baritone-tenor contour (175..225 Hz) with brisker conversational phrase grouping
    const syllableNotes = [184, 198, 214, 192, 222, 206, 179, 218, 196, 186, 208, 176];
    const vowelF1 = [490, 620, 450, 670, 540, 430, 590, 510];
    const vowelF2 = [1380, 1760, 1290, 1860, 1520, 1240, 1680, 1440];
    const vowelF3 = [2420, 2640, 2360, 2720, 2500, 2380, 2600, 2480];
    const phraseSizes = [3, 2, 4, 3];
    const seedOffset = Math.floor(Math.random() * syllableNotes.length);

    let t = now + 0.012;
    let step = 0;
    let phraseIdx = 0;
    let posInPhrase = 0;
    while (t < now + dur - 0.045) {
      const curPhraseLen = phraseSizes[(phraseIdx + seedOffset) % phraseSizes.length];
      const isPhraseStart = posInPhrase === 0;
      const isPhraseEnd = posInPhrase === curPhraseLen - 1;

      // Slightly brisker thoughtful syllable grouping with natural phrase-end breath pauses
      const sylDur = (isPhraseEnd ? 0.092 : 0.064) + (step % 3) * 0.014 + Math.random() * 0.012;
      const gap = isPhraseEnd ? 0.072 + Math.random() * 0.022 : 0.018 + Math.random() * 0.010;

      const rawHz = syllableNotes[(step + seedOffset) % syllableNotes.length] * (0.98 + Math.random() * 0.04);
      const baseHz = Math.max(175, Math.min(225, rawHz));
      // Contemplative intonation: gentle lift on opening/mid thoughts, soft reflective fall at phrase end
      const endHz = Math.max(
        168,
        Math.min(234, baseHz * (isPhraseEnd ? 0.90 : isPhraseStart ? 1.07 : step % 2 === 0 ? 1.04 : 0.96))
      );
      const f1 = vowelF1[(step + seedOffset) % vowelF1.length];
      const f2 = vowelF2[(step + seedOffset) % vowelF2.length];
      const f3 = vowelF3[(step + seedOffset) % vowelF3.length];

      voiceOsc.frequency.setValueAtTime(baseHz, t);
      voiceOsc.frequency.linearRampToValueAtTime(endHz, t + sylDur);
      harmonicOsc.frequency.setValueAtTime(baseHz * 2, t);
      harmonicOsc.frequency.linearRampToValueAtTime(endHz * 2, t + sylDur);
      formant1.frequency.setValueAtTime(f1, t);
      formant2.frequency.setValueAtTime(f2, t);
      formant3.frequency.setValueAtTime(f3, t);

      // Gentler breathy attack and soft rounded syllable envelope
      const att = Math.min(0.024, sylDur * 0.34);
      const sylPeak = isPhraseStart ? 0.96 : isPhraseEnd ? 0.82 : 0.88;
      sylGain.gain.setValueAtTime(0.0005, t);
      sylGain.gain.linearRampToValueAtTime(sylPeak, t + att);
      sylGain.gain.exponentialRampToValueAtTime(0.0008, t + sylDur);

      if (breathGain) {
        const bPeak = isPhraseStart ? 0.14 : 0.065;
        breathGain.gain.setValueAtTime(0.0003, t);
        breathGain.gain.linearRampToValueAtTime(bPeak, t + Math.min(0.014, sylDur * 0.24));
        breathGain.gain.exponentialRampToValueAtTime(0.0003, t + Math.min(0.055, sylDur * 0.72));
      }

      t += sylDur + gap;
      step++;
      posInPhrase++;
      if (posInPhrase >= curPhraseLen) {
        posInPhrase = 0;
        phraseIdx++;
      }
    }

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      for (const n of extraNodes) {
        try {
          n.disconnect();
        } catch {
          // ignore
        }
      }
      for (const s of sources) {
        try {
          s.disconnect();
        } catch {
          // ignore
        }
      }
    };

    const stopAt = now + dur + 0.05;
    const endTimer = this.scheduleCleanupTimer(() => {
      if (this.activeDillonVoice?.masterGain === masterGain) {
        this.activeDillonVoice = null;
        cleanup();
      }
    }, Math.round((dur + 0.16) * 1000));

    this.activeDillonVoice = {
      sources,
      masterGain,
      cleanup,
      endTimer
    };

    try {
      voiceOsc.start(now);
      harmonicOsc.start(now);
      voiceOsc.stop(stopAt);
      harmonicOsc.stop(stopAt);
      if (breathSrc) {
        breathSrc.start(now, Math.random() * 0.9);
        breathSrc.stop(stopAt);
      }
    } catch {
      this.clearCleanupTimer(endTimer);
      this.activeDillonVoice = null;
      cleanup();
    }
  }

  public stopDillonGibberish(): void {
    const cur = this.activeDillonVoice;
    if (!cur) return;
    this.activeDillonVoice = null;
    this.clearCleanupTimer(cur.endTimer);
    if (this.ctx && this.ctx.state === 'running') {
      const now = this.ctx.currentTime;
      const releaseSec = 0.20;
      try {
        this.holdAudioParam(cur.masterGain.gain, now, 0.14);
        cur.masterGain.gain.linearRampToValueAtTime(0.0001, now + releaseSec);
        for (const src of cur.sources) {
          try {
            src.stop(now + releaseSec + 0.03);
          } catch {
            // already stopped
          }
        }
        this.scheduleCleanupTimer(() => cur.cleanup(), Math.round((releaseSec + 0.18) * 1000));
      } catch {
        cur.cleanup();
      }
    } else {
      for (const src of cur.sources) {
        try {
          src.stop();
        } catch {
          // already stopped
        }
      }
      cur.cleanup();
    }
  }

  public stopNpcGibberish(): void {
    this.npcSpeechGeneration++;
    this.stopDillonGibberish();
    this.stopRapGibberish();
    this.stopVoiceMessageGibberish();
    const cur = this.activeNpcVoice;
    if (!cur) return;
    this.activeNpcVoice = null;
    if (this.ctx && this.ctx.state === 'running') {
      const now = this.ctx.currentTime;
      const releaseSec = 0.19;
      try {
        this.holdAudioParam(cur.gain.gain, now, 0.14);
        cur.gain.gain.linearRampToValueAtTime(0.0001, now + releaseSec);
        cur.src.stop(now + releaseSec + 0.03);
      } catch {
        cur.cleanup();
      }
    } else {
      try {
        cur.src.stop();
      } catch {
        // already stopped
      }
      cur.cleanup();
    }
  }

  /**
   * Scales the overlapping, reverberant multi-acolyte gibberish chorus inside the
   * 3D Toronno Thelema Meetup Hall. Each of the 8 acolytes speaks in their own
   * distinctive lower/higher/slower/faster pitch simultaneously and smoothly fades
   * voices in or out as intensity changes.
   */
  public setThelemaChorusIntensity(activeAcolyteCount: number): void {
    const target = Math.max(0, Math.min(8, Math.floor(activeAcolyteCount)));
    this.thelemaChorusDesiredCount = target;
    if (target === 0) {
      this.stopThelemaChorus(0.45);
      return;
    }
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    if (!this.npcGibberishBuffer) {
      void this.ensureNpcGibberishBuffer();
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Smoothly fade out any excess acolyte voices when intensity scales down
    const excess = this.thelemaChorusVoices.filter((v) => v.acolyteIdx >= target);
    if (excess.length > 0) {
      this.thelemaChorusVoices = this.thelemaChorusVoices.filter((v) => v.acolyteIdx < target);
      for (const v of excess) {
        try {
          this.holdAudioParam(v.gain.gain, now, 0.05);
          v.gain.gain.linearRampToValueAtTime(0.0001, now + 0.42);
          v.src.stop(now + 0.48);
        } catch {
          v.cleanup();
        }
      }
    }

    const buf = this.npcGibberishBuffer;
    // 8 distinctive acolyte vocal timbres (Darron..Dyrron: mix of low/slow, mid, high/quick)
    const acolyteVoices: { rate: number; filterHz: number; gain: number }[] = [
      { rate: 0.80, filterHz: 2150, gain: 0.072 }, // Darron (deep, solemn)
      { rate: 1.15, filterHz: 3500, gain: 0.062 }, // Dirron (quick, bright)
      { rate: 0.88, filterHz: 2500, gain: 0.066 }, // Duroon (measured baritone)
      { rate: 1.07, filterHz: 3150, gain: 0.062 }, // Dollon (animated)
      { rate: 0.83, filterHz: 2300, gain: 0.064 }, // Dellon (grumpy low)
      { rate: 1.20, filterHz: 3700, gain: 0.056 }, // Dorron (fast high)
      { rate: 0.95, filterHz: 2800, gain: 0.062 }, // Derron (steady mid)
      { rate: 1.12, filterHz: 3350, gain: 0.058 }  // Dyrron (chirpy overlapping)
    ];

    const wetDest = this.sfxWetScale ?? this.reverbNode;
    for (let idx = 0; idx < target; idx++) {
      if (this.thelemaChorusVoices.some((v) => v.acolyteIdx === idx)) continue;
      const spec = acolyteVoices[idx % acolyteVoices.length];
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.playbackRate.setValueAtTime(spec.rate, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(spec.filterHz, now);
      filter.Q.value = 0.65;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0004, now);
      gain.gain.linearRampToValueAtTime(spec.gain, now + 0.55);

      const reverbSend = ctx.createGain();
      reverbSend.gain.setValueAtTime(0.68, now);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      if (wetDest) {
        gain.connect(reverbSend);
        reverbSend.connect(wetDest);
      }

      const cleanup = this.attachVoiceCleanup(src, [filter, gain, reverbSend], () => {
        this.thelemaChorusVoices = this.thelemaChorusVoices.filter((v) => v.src !== src);
      });
      this.thelemaChorusVoices.push({ acolyteIdx: idx, src, gain, reverbSend, filter, cleanup });

      const offset = ((idx * 0.73 + Math.random() * 0.4) % Math.max(0.25, buf.duration));
      try {
        src.start(now + idx * 0.04, offset);
      } catch {
        cleanup();
      }
    }
  }

  /** Smoothly fades out all overlapping Toronno Thelema acolyte voices when Dillon exits the hall. */
  public stopThelemaChorus(fadeSec = 0.55): void {
    this.thelemaChorusDesiredCount = 0;
    const voices = [...this.thelemaChorusVoices];
    this.thelemaChorusVoices = [];
    if (voices.length === 0) return;
    const ctx = this.ctx;
    const now = ctx?.currentTime ?? 0;
    const fade = Math.max(0.08, fadeSec);
    for (const v of voices) {
      if (ctx && ctx.state === 'running') {
        try {
          this.holdAudioParam(v.gain.gain, now, 0.05);
          v.gain.gain.linearRampToValueAtTime(0.0001, now + fade);
          v.src.stop(now + fade + 0.06);
        } catch {
          v.cleanup();
        }
      } else {
        try {
          v.src.stop();
        } catch {
          // already stopped
        }
        v.cleanup();
      }
    }
  }

  /**
   * Brief academic gibberish speech burst for Professor Mark S. Com-Pleted's phone hints.
   * Uses `npc_gibberish.mp3` when loaded, with an offline formant fallback.
   */
  public playProfessorGibberish(): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    if (this.npcGibberishBuffer) {
      this.playNpcGibberish('professor_mark_s_completed', 1.25);
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const syllables = 8;
    const basePitches = [176, 208, 192, 232, 168, 220, 186, 158];
    const formants = [920, 1340, 780, 1520, 860, 1280, 1060, 740];
    let t = now + 0.02;
    for (let i = 0; i < syllables; i++) {
      if (!this.canPlayVoice(true)) break;
      const dur = 0.075 + (i % 3) * 0.022;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const f0 = basePitches[i % basePitches.length] * (0.94 + Math.random() * 0.12);
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f0 * (i % 2 === 0 ? 1.14 : 0.88), t + dur);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(formants[i % formants.length], t);
      filter.Q.setValueAtTime(4.2, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0005, t + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      const nodes: AudioNode[] = [filter, gain];
      if (this.sfxReverbSend) {
        const wet = ctx.createGain();
        wet.gain.setValueAtTime(0.34, t);
        gain.connect(wet);
        wet.connect(this.sfxReverbSend);
        nodes.push(wet);
      }
      const cleanup = this.attachVoiceCleanup(osc, nodes);
      try {
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch {
        cleanup();
      }
      t += dur + 0.026;
    }
  }

  // ===== DILLON'S REVERBERANT SIGH =====

  private async loadDillonSighBuffer(): Promise<AudioBuffer | null> {
    if (this.dillonSighBuffer) return this.dillonSighBuffer;
    if (!this.ctx || typeof fetch !== 'function' || this.dillonSighFailed) return null;
    if (this.dillonSighLoading) return this.dillonSighLoading;
    const ctxRef = this.ctx;
    this.dillonSighLoading = (async (): Promise<AudioBuffer | null> => {
      try {
        const res = await fetch(resolveAssetUrl(DILLON_SIGH_SAMPLE_URL));
        if (!res.ok) {
          this.dillonSighFailed = true;
          return null;
        }
        const raw = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctxRef) return null;
        const decoded = await ctxRef.decodeAudioData(raw);
        this.dillonSighBuffer = decoded;
        return decoded;
      } catch {
        this.dillonSighFailed = true;
        return null;
      } finally {
        this.dillonSighLoading = null;
      }
    })();
    return this.dillonSighLoading;
  }

  private triggerDillonSighBuffer(buffer: AudioBuffer): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const rate = 0.80 + Math.random() * 0.04; // ~0.82: slightly slower and longer
    const dur = Math.max(0.4, buffer.duration / rate);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.setValueAtTime(rate, now);

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.setValueAtTime(3400, now);
    tone.Q.value = 0.6;

    // Quiet, heartfelt level (~0.24 * sfxVolume via sfxGain) with smooth fade-in/out
    const env = ctx.createGain();
    const peakGain = 0.24;
    const fadeIn = Math.min(0.11, dur * 0.12);
    const fadeEnd = now + Math.max(fadeIn + 0.04, dur - 0.01);
    const fadeOut = Math.min(0.44, Math.max(0.12, (fadeEnd - (now + fadeIn)) * 0.28));
    const fadeOutStart = Math.max(now + fadeIn + 0.01, fadeEnd - fadeOut);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + fadeIn);
    if (fadeOutStart > now + fadeIn + 0.005) {
      env.gain.setValueAtTime(peakGain, fadeOutStart);
    }
    env.gain.exponentialRampToValueAtTime(0.0001, fadeEnd);

    src.connect(tone);
    tone.connect(env);
    env.connect(this.sfxGain);

    const nodesToClean: AudioNode[] = [tone, env];
    // Plenty of lush nocturnal reverb (~0.85 wetSend)
    const wetDest = this.sfxWetScale ?? this.reverbNode;
    if (wetDest) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.85, now);
      env.connect(wet);
      wet.connect(wetDest);
      nodesToClean.push(wet);
    }

    const cleanup = this.attachVoiceCleanup(src, nodesToClean);
    try {
      src.start(now);
    } catch {
      cleanup();
    }
  }

  private playSynthDillonSigh(): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dur = 2.85; // Stretched gently (~0.82 playback feel)

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.42);
    env.gain.exponentialRampToValueAtTime(0.0002, now + dur);
    env.connect(this.sfxGain);

    const nodesToClean: AudioNode[] = [env];
    const wetDest = this.sfxWetScale ?? this.reverbNode;
    if (wetDest) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.85, now);
      env.connect(wet);
      wet.connect(wetDest);
      nodesToClean.push(wet);
    }

    // Soft falling low-baritone chest hum (~135 -> 92 Hz)
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(134, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(92, now + 2.25);

    const vocalBp = ctx.createBiquadFilter();
    vocalBp.type = 'bandpass';
    vocalBp.frequency.setValueAtTime(560, now);
    vocalBp.frequency.exponentialRampToValueAtTime(440, now + 2.25);
    vocalBp.Q.value = 2.1;

    const vocalGain = ctx.createGain();
    vocalGain.gain.setValueAtTime(0.0001, now);
    vocalGain.gain.linearRampToValueAtTime(0.32, now + 0.45);
    vocalGain.gain.exponentialRampToValueAtTime(0.0003, now + 2.35);

    osc.connect(vocalBp);
    vocalBp.connect(vocalGain);
    vocalGain.connect(env);

    const oscCleanup = this.attachVoiceCleanup(osc, [vocalBp, vocalGain]);
    try {
      osc.start(now);
      osc.stop(now + dur + 0.05);
    } catch {
      oscCleanup();
    }

    // Formant-filtered breathy exhaled air
    if (this.noiseBuffer && this.canPlayVoice(true)) {
      const airSrc = ctx.createBufferSource();
      airSrc.buffer = this.noiseBuffer;
      airSrc.loop = true;

      const airBp = ctx.createBiquadFilter();
      airBp.type = 'bandpass';
      airBp.frequency.setValueAtTime(980, now);
      airBp.frequency.exponentialRampToValueAtTime(520, now + dur);
      airBp.Q.value = 1.25;

      const airLp = ctx.createBiquadFilter();
      airLp.type = 'lowpass';
      airLp.frequency.setValueAtTime(2800, now);

      airSrc.connect(airBp);
      airBp.connect(airLp);
      airLp.connect(env);

      const airCleanup = this.attachVoiceCleanup(airSrc, [airBp, airLp, ...nodesToClean]);
      try {
        airSrc.start(now, Math.random() * 0.6);
        airSrc.stop(now + dur + 0.06);
      } catch {
        airCleanup();
      }
    } else {
      this.scheduleCleanupTimer(() => {
        for (const n of nodesToClean) {
          try {
            n.disconnect();
          } catch {
            // ignore
          }
        }
      }, Math.round((dur + 0.2) * 1000));
    }
  }

  /**
   * Plays Dillon's quiet, heartfelt, reverberant low-baritone sigh (`dillon_sigh.mp3`)
   * slowed to ~0.82x, at low volume (~0.24 * sfxVolume), drenched in warm hall reverb
   * (wetSend ~0.85), with a 4500ms cooldown so it never feels repetitive.
   */
  public playDillonSigh(): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const nowMs = Date.now();
    if (nowMs - this.lastDillonSighMs < 4500) return;
    this.lastDillonSighMs = nowMs;

    if (this.dillonSighBuffer) {
      this.triggerDillonSighBuffer(this.dillonSighBuffer);
      return;
    }
    if (typeof fetch !== 'function' || this.dillonSighFailed) {
      this.playSynthDillonSigh();
      return;
    }
    const ctxRef = this.ctx;
    void this.loadDillonSighBuffer().then((buffer) => {
      if (!this.ctx || this.ctx !== ctxRef || this.muted || this.ctx.state !== 'running') return;
      if (buffer) {
        this.triggerDillonSighBuffer(buffer);
      } else {
        this.playSynthDillonSigh();
      }
    });
  }

  // ===== PROMINENT TREE AWAKENING & DAYLIGHT ENDING CHOIRS =====

  private async loadChoirBuffer(kind: 'tree' | 'daylight'): Promise<AudioBuffer | null> {
    const cached = this.choirBufferCache.get(kind);
    if (cached) return cached;
    if (!this.ctx || typeof fetch !== 'function' || this.choirBufferFailed.has(kind)) return null;
    const inflight = this.choirBufferLoading.get(kind);
    if (inflight) return inflight;

    const url = kind === 'tree' ? TREE_AWAKENING_CHOIR_URL : DAYLIGHT_ENDING_CHOIR_URL;
    const ctxRef = this.ctx;
    const promise = (async (): Promise<AudioBuffer | null> => {
      try {
        const res = await fetch(resolveAssetUrl(url));
        if (!res.ok) {
          this.choirBufferFailed.add(kind);
          return null;
        }
        const raw = await res.arrayBuffer();
        if (!this.ctx || this.ctx !== ctxRef) return null;
        const decoded = await ctxRef.decodeAudioData(raw);
        this.choirBufferCache.set(kind, decoded);
        return decoded;
      } catch {
        this.choirBufferFailed.add(kind);
        return null;
      } finally {
        this.choirBufferLoading.delete(kind);
      }
    })();

    this.choirBufferLoading.set(kind, promise);
    return promise;
  }

  /** Smoothly stops any active Tree Awakening or Daylight Ending choir and clears its timers. */
  public stopChoir(fadeSec = 0.5): void {
    this.choirEventToken++;
    const cur = this.activeChoir;
    if (!cur) return;
    this.activeChoir = null;
    cur.fadingOut = true;

    if (cur.fadeOutTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(cur.fadeOutTimer);
      cur.fadeOutTimer = null;
    }
    if (cur.resumeTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(cur.resumeTimer);
      cur.resumeTimer = null;
    }

    const fade = Math.max(0.06, fadeSec);
    if (this.ctx && this.ctx.state === 'running' && cur.gain && cur.sources.length > 0) {
      const now = this.ctx.currentTime;
      try {
        this.holdAudioParam(cur.gain.gain, now, 0.05);
        cur.gain.gain.linearRampToValueAtTime(0.0001, now + fade);
        for (const src of cur.sources) {
          try {
            src.stop(now + fade + 0.05);
          } catch {
            // already stopped
          }
        }
        this.scheduleCleanupTimer(() => cur.cleanup(), Math.round((fade + 0.18) * 1000));
      } catch {
        cur.cleanup();
      }
    } else {
      for (const src of cur.sources) {
        try {
          src.stop();
        } catch {
          // already stopped
        }
      }
      cur.cleanup();
    }
  }

  private startProminentChoir(
    kind: 'tree' | 'daylight',
    durationSec: number,
    prominenceScale: number,
    fadeOutSec: number,
    quietPauseAfterSec: number
  ): void {
    if (this.muted || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const ctxRef = this.ctx;
    const dur = Math.max(3.0, Math.min(45.0, durationSec));
    const fadeOut = Math.min(Math.max(0.5, fadeOutSec), dur * 0.42);
    const fadeIn = Math.min(1.45, dur * 0.22);

    // Stop any previous choir or pending mode/MIDI transitions cleanly
    this.stopChoir(0.28);
    if (this.modeTransitionTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.modeTransitionTimer);
      this.modeTransitionTimer = null;
    }
    this.clearMidiInterludeTimer();
    this.midiInterludeActive = false;

    // Smoothly fade out (~1.2s) & pause the active guitar / sequencer score so the choir takes center stage
    const now = ctxRef.currentTime;
    this.fadeMusicGainDown(now, 1.2);
    this.stopSequencer();
    this.guitarDeck.stop(1.15);

    const token = ++this.choirEventToken;
    let cleaned = false;
    const entry: NonNullable<SoundEngine['activeChoir']> = {
      kind,
      token,
      startedMs: Date.now(),
      prominenceScale,
      fadingOut: false,
      gain: null,
      sources: [],
      nodes: [],
      fadeOutTimer: null,
      resumeTimer: null,
      cleanup: () => {
        if (cleaned) return;
        cleaned = true;
        for (const n of entry.nodes) {
          try {
            n.disconnect();
          } catch {
            // ignore
          }
        }
        for (const s of entry.sources) {
          try {
            s.disconnect();
          } catch {
            // ignore
          }
        }
        entry.nodes = [];
        entry.sources = [];
        entry.gain = null;
      }
    };
    this.activeChoir = entry;

    const launchWithBuffer = (buffer: AudioBuffer | null): void => {
      if (this.activeChoir !== entry || this.choirEventToken !== token) return;
      if (!this.ctx || this.ctx !== ctxRef || !this.masterGain || this.muted || this.ctx.state !== 'running') {
        this.stopChoir(0.1);
        return;
      }

      const startAt = ctxRef.currentTime + 0.15;
      const exclusive = kind==='daylight' && this.finale;
      const dest = exclusive ? exclusive.intro : this.modeFadeGain ?? this.masterGain;
      const peakGain = Math.max(0.015, this.musicVolume * prominenceScale);

      const choirGain = ctxRef.createGain();
      choirGain.gain.setValueAtTime(0.0001, startAt);
      choirGain.gain.linearRampToValueAtTime(peakGain, startAt + fadeIn);

      const fadeOutStartAt = startAt + Math.max(fadeIn + 0.1, dur - fadeOut);
      choirGain.gain.setValueAtTime(peakGain, fadeOutStartAt);
      choirGain.gain.linearRampToValueAtTime(0.0001, startAt + dur);

      choirGain.connect(dest);
      entry.gain = choirGain;
      entry.nodes.push(choirGain);

      // Extra lush cathedral / concert hall reverb send
      if (this.reverbNode && !exclusive) {
        const wet = ctxRef.createGain();
        wet.gain.setValueAtTime(kind === 'tree' ? 0.68 : 0.62, startAt);
        choirGain.connect(wet);
        wet.connect(this.reverbNode);
        entry.nodes.push(wet);
      }

      if (buffer) {
        const src = ctxRef.createBufferSource();
        src.buffer = buffer;
        src.loop = kind === 'tree' ? true : dur > buffer.duration + 0.5;
        src.connect(choirGain);
        entry.sources.push(src);
        try {
          src.start(startAt);
          src.stop(startAt + dur + 0.08);
        } catch {
          this.stopChoir(0.1);
          return;
        }
      } else {
        // Graceful procedural choir fallback (jsdom / offline safety)
        const chordHz =
          kind === 'tree'
            ? [73.42, 110.0, 146.83, 174.61, 293.66] // Haunting D minor
            : [73.42, 110.0, 146.83, 185.0, 293.66]; // Radiant D major male choir
        const formant = ctxRef.createBiquadFilter();
        formant.type = 'lowpass';
        formant.frequency.setValueAtTime(kind === 'tree' ? 1450 : 1850, startAt);
        formant.Q.value = 0.8;
        formant.connect(choirGain);
        entry.nodes.push(formant);

        for (let i = 0; i < chordHz.length; i++) {
          const osc = ctxRef.createOscillator();
          osc.type = i < 2 ? 'triangle' : 'sine';
          const fStart = kind === 'daylight' && i === 3 ? 174.61 : chordHz[i];
          osc.frequency.setValueAtTime(fStart, startAt);
          if (kind === 'daylight' && i === 3) {
            osc.frequency.linearRampToValueAtTime(185.0, startAt + dur * 0.58);
          }
          const vGain = ctxRef.createGain();
          vGain.gain.setValueAtTime(0.22, startAt);
          osc.connect(vGain);
          vGain.connect(formant);
          entry.nodes.push(vGain);
          entry.sources.push(osc);
          try {
            osc.start(startAt);
            osc.stop(startAt + dur + 0.08);
          } catch {
            // ignore
          }
        }
      }

      if (typeof window !== 'undefined') {
        entry.fadeOutTimer = window.setTimeout(() => {
          entry.fadeOutTimer = null;
          if (this.activeChoir === entry) {
            entry.fadingOut = true;
          }
        }, Math.max(50, Math.round((dur - fadeOut + 0.12) * 1000)));

        const totalResumeDelayMs = Math.round((dur + 0.22 + Math.max(0, quietPauseAfterSec)) * 1000);
        entry.resumeTimer = window.setTimeout(() => {
          entry.resumeTimer = null;
          if (this.activeChoir !== entry || this.choirEventToken !== token) return;
          this.activeChoir = null;
          entry.cleanup();
          if (!this.finale && this.started && this.ctx && this.musicGain && this.mode !== 'silent') {
            this.swellMusicGain(this.ctx.currentTime, 2.0, 1.0);
            this.startActiveMusicEngine();
          }
        }, totalResumeDelayMs);
      }
    };

    const cached = this.choirBufferCache.get(kind);
    if (cached) {
      launchWithBuffer(cached);
      return;
    }
    if (typeof fetch !== 'function' || this.choirBufferFailed.has(kind)) {
      launchWithBuffer(null);
      return;
    }
    void this.loadChoirBuffer(kind).then((buffer) => {
      launchWithBuffer(buffer);
    });
  }

  /**
   * Smoothly fades out & pauses active guitar music (~1.2s), plays `tree_awakening_choir.mp3`
   * prominently (~0.72 * musicVolume, seamlessly looping if needed) with lush cathedral reverb,
   * fades out smoothly (~2.0s), and resumes normal guitar music afterwards.
   */
  public playTreeAwakeningChoir(durationSec = 13): void {
    this.startProminentChoir('tree', durationSec, 0.72, 2.0, 0);
  }

  /**
   * Smoothly fades out & pauses guitar music (~1.2s), plays `daylight_ending_choir.mp3`
   * prominently (~0.78 * musicVolume) as daylight breaks, fades out smoothly, pauses ~1.5s
   * in quiet daylight air, then smoothly resumes guitar music.
   */
  public playDaylightEndingChoir(durationSec = 15): void {
    this.startProminentChoir('daylight', durationSec, 0.78, 2.2, 1.5);
  }

  // ===== VOICE-MESSAGE GIBBERISH (PHONE HINTS) =====

  /**
   * Plays a phone-speaker bandpass-filtered (350–2600 Hz) voice-message gibberish burst
   * preceded by a subtle voice-note playback beep so phone hints feel like a real voice note.
   */
  public playVoiceMessageGibberish(durationMs = 2200): void {
    this.stopVoiceMessageGibberish();
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const totalSec = Math.max(0.55, Math.min(8.0, durationMs / 1000));

    // 1. Subtle initial voice-note playback beep before the speaker begins
    this.playSoftUiTone(784, 792, 0.055, 0.056, 'sine', 0, 2600);
    this.playSoftUiTone(1046.5, 1052, 0.072, 0.048, 'sine', 0.058, 2800);

    const voiceStart = now + 0.16;
    const voiceDur = Math.max(0.32, totalSec - 0.16);

    // 2. Phone-speaker bandpass filter chain (350–2600 Hz) with crisp earpiece presence
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(350, voiceStart);
    hp.Q.setValueAtTime(0.85, voiceStart);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2600, voiceStart);
    lp.Q.setValueAtTime(0.9, voiceStart);

    const speakerMid = ctx.createBiquadFilter();
    speakerMid.type = 'peaking';
    speakerMid.frequency.setValueAtTime(1350, voiceStart);
    speakerMid.Q.setValueAtTime(1.15, voiceStart);
    speakerMid.gain.setValueAtTime(3.6, voiceStart);

    const masterGain = ctx.createGain();
    const fadeIn = Math.min(0.05, voiceDur * 0.15);
    const fadeOut = Math.min(0.22, Math.max(0.12, voiceDur * 0.22));
    const fadeOutStart = Math.max(voiceStart + fadeIn + 0.02, voiceStart + voiceDur - fadeOut);
    masterGain.gain.setValueAtTime(0.0003, voiceStart);
    masterGain.gain.linearRampToValueAtTime(0.165, voiceStart + fadeIn);
    if (fadeOutStart > voiceStart + fadeIn + 0.005) {
      masterGain.gain.setValueAtTime(0.165, fadeOutStart);
    }
    masterGain.gain.linearRampToValueAtTime(0.0001, voiceStart + voiceDur);

    hp.connect(lp);
    lp.connect(speakerMid);
    speakerMid.connect(masterGain);
    masterGain.connect(this.sfxGain);

    const extraNodes: AudioNode[] = [hp, lp, speakerMid, masterGain];
    const sources: AudioScheduledSourceNode[] = [];

    // Very light room air so it stays dry & intimate like a phone held in hand
    if (this.sfxReverbSend) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.14, voiceStart);
      masterGain.connect(wet);
      wet.connect(this.sfxReverbSend);
      extraNodes.push(wet);
    }

    const stopAt = voiceStart + voiceDur + 0.05;

    if (this.npcGibberishBuffer) {
      const buf = this.npcGibberishBuffer;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.playbackRate.setValueAtTime(1.03 + (Math.random() - 0.5) * 0.06, voiceStart);

      // Natural voice-note phrasing dips so it breathes like recorded speech
      const cadenceGain = ctx.createGain();
      cadenceGain.gain.setValueAtTime(0.95, voiceStart);
      let pt = voiceStart + 0.42;
      while (pt < voiceStart + voiceDur - 0.25) {
        cadenceGain.gain.setValueAtTime(0.95, pt);
        cadenceGain.gain.linearRampToValueAtTime(0.18, pt + 0.045);
        cadenceGain.gain.setValueAtTime(0.18, pt + 0.11);
        cadenceGain.gain.linearRampToValueAtTime(0.96, pt + 0.16);
        pt += 0.52 + Math.random() * 0.26;
      }

      src.connect(cadenceGain);
      cadenceGain.connect(hp);
      extraNodes.push(cadenceGain);
      sources.push(src);

      const maxOffset = Math.max(0, buf.duration - 0.4);
      const offset = maxOffset > 0.1 ? Math.random() * maxOffset : 0;
      try {
        src.start(voiceStart, offset);
        src.stop(stopAt);
      } catch {
        // handled by cleanup
      }
    } else {
      void this.ensureNpcGibberishBuffer();
      // Phone-speaker formant gibberish fallback
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      const formant = ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.setValueAtTime(1120, voiceStart);
      formant.Q.setValueAtTime(3.2, voiceStart);
      const sylGate = ctx.createGain();
      sylGate.gain.setValueAtTime(0.0005, voiceStart);

      osc.connect(formant);
      formant.connect(sylGate);
      sylGate.connect(hp);
      extraNodes.push(formant, sylGate);
      sources.push(osc);

      const pitches = [182, 206, 174, 224, 192, 166, 214, 188];
      const formants = [920, 1460, 780, 1720, 1080, 1580, 880, 1340];
      let t = voiceStart + 0.01;
      let step = 0;
      while (t < voiceStart + voiceDur - 0.05) {
        const sDur = 0.072 + (step % 3) * 0.018;
        const gap = step % 4 === 3 ? 0.085 : 0.024;
        const f0 = pitches[step % pitches.length] * (0.96 + Math.random() * 0.08);
        osc.frequency.setValueAtTime(f0, t);
        osc.frequency.linearRampToValueAtTime(f0 * (step % 2 === 0 ? 1.09 : 0.91), t + sDur);
        formant.frequency.setValueAtTime(formants[step % formants.length], t);
        sylGate.gain.setValueAtTime(0.0005, t);
        sylGate.gain.linearRampToValueAtTime(0.9, t + 0.014);
        sylGate.gain.exponentialRampToValueAtTime(0.0008, t + sDur);
        t += sDur + gap;
        step++;
      }

      try {
        osc.start(voiceStart);
        osc.stop(stopAt);
      } catch {
        // handled by cleanup
      }
    }

    let cleaned = false;
    const cleanup = (): void => {
      if (cleaned) return;
      cleaned = true;
      for (const n of extraNodes) {
        try {
          n.disconnect();
        } catch {
          // ignore
        }
      }
      for (const s of sources) {
        try {
          s.disconnect();
        } catch {
          // ignore
        }
      }
    };

    const endTimer = this.scheduleCleanupTimer(() => {
      if (this.activeVoiceMessage?.masterGain === masterGain) {
        this.activeVoiceMessage = null;
        cleanup();
      }
    }, Math.round((totalSec + 0.16) * 1000));

    this.activeVoiceMessage = {
      sources,
      masterGain,
      cleanup,
      endTimer
    };
  }

  public stopVoiceMessageGibberish(): void {
    const cur = this.activeVoiceMessage;
    if (!cur) return;
    this.activeVoiceMessage = null;
    this.clearCleanupTimer(cur.endTimer);
    if (this.ctx && this.ctx.state === 'running') {
      const now = this.ctx.currentTime;
      const releaseSec = 0.14;
      try {
        this.holdAudioParam(cur.masterGain.gain, now, 0.14);
        cur.masterGain.gain.linearRampToValueAtTime(0.0001, now + releaseSec);
        for (const src of cur.sources) {
          try {
            src.stop(now + releaseSec + 0.03);
          } catch {
            // already stopped
          }
        }
        this.scheduleCleanupTimer(() => cur.cleanup(), Math.round((releaseSec + 0.15) * 1000));
      } catch {
        cur.cleanup();
      }
    } else {
      for (const src of cur.sources) {
        try {
          src.stop();
        } catch {
          // already stopped
        }
      }
      cur.cleanup();
    }
  }

  // ===== DISTINCT PHONE APP SOUNDS =====

  private bark?: Promise<AudioBuffer>;
  private lastBark = -10;
  public playBark() {
    const ctx=this.ctx, gain=this.sfxGain;
    if(!ctx || !gain || this.muted || ctx.state!=='running' || ctx.currentTime-this.lastBark<2) return;
    this.lastBark=ctx.currentTime;
    this.bark ??= fetch(resolveAssetUrl('audio/sfx/kennel-bark.mp3')).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b));
    void this.bark.then(buffer=>{
      if(this.muted || ctx.state!=='running') return;
      const src=ctx.createBufferSource(), level=ctx.createGain();
      level.gain.value=.52;
      src.buffer=buffer;
      src.playbackRate.value=.85+Math.random()*.42;
      src.connect(level).connect(gain);
      src.start();
    }).catch(()=>{this.bark=undefined;});
  }
  public playPhelan() {
    if(!this.ctx || this.muted || this.ctx.state!=='running')return;
    [52,59,64,65].forEach((m,i)=>this.playStringNote(this.ctx!.currentTime+i*.20,m,'nylon_acoustic',.14,i===3?-42:0,0,true));
  }

  public playCough(): void {
    this.playPhoneNoiseBurst(0,.14,1150,360,1.3,.19,.04);
    this.playPhoneNoiseBurst(.22,.23,940,290,1.5,.14,.04);
  }

  private playPhoneNoiseBurst(
    delaySec: number,
    durationSec: number,
    freqStart: number,
    freqEnd: number,
    q: number,
    peakGain: number,
    reverbAmt = 0.2
  ): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || this.ctx.state !== 'running') return;
    if (!this.canPlayVoice(true)) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delaySec;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      bp.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), t0 + durationSec);
    }
    bp.Q.setValueAtTime(q, t0);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peakGain, t0 + Math.min(0.012, durationSec * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxGain);

    const nodes: AudioNode[] = [bp, g];
    if (this.sfxReverbSend && reverbAmt > 0) {
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(reverbAmt, t0);
      g.connect(wet);
      wet.connect(this.sfxReverbSend);
      nodes.push(wet);
    }

    const cleanup = this.attachVoiceCleanup(src, nodes);
    try {
      src.start(t0, Math.random() * 0.9, durationSec + 0.03);
    } catch {
      cleanup();
    }
  }

  /**
   * Plays a distinct, clean, musical WebAudio UI sound inspired by each phone app
   * with zero harsh clicks and full Firefox-smooth voice cleanup.
   */
  public playPhoneAppSound(app: PhoneAppSoundKey): void {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;

    switch (app) {
      case 'disbar': {
        // Discord-inspired: friendly two-note bouncy wooden/marimba chat pop (B4 -> E5)
        this.playSoftUiTone(493.88, 514, 0.085, 0.070, 'triangle', 0, 1850);
        this.playSoftUiTone(659.25, 680, 0.115, 0.074, 'triangle', 0.072, 2150);
        break;
      }
      case 'finstergram': {
        // Instagram-inspired: crisp camera shutter click + warm sparkly high chime
        this.playPhoneNoiseBurst(0, 0.032, 2600, 1400, 2.2, 0.068, 0.16);
        this.playSoftUiTone(1318.5, 1326, 0.16, 0.054, 'sine', 0.055, 3400);
        this.playSoftUiTone(1975.5, 1984, 0.22, 0.036, 'sine', 0.09, 3800);
        break;
      }
      case 'rabbit': {
        // Reddit-inspired: playful hollow bubble pop-boing
        this.playSoftUiTone(255, 620, 0.068, 0.068, 'sine', 0, 1800);
        this.playSoftUiTone(510, 790, 0.092, 0.064, 'triangle', 0.058, 2100);
        break;
      }
      case 'y': {
        // X / Twitter-inspired: sharp crisp double-chirp / tweet snap
        this.playSoftUiTone(1260, 1740, 0.048, 0.058, 'sine', 0, 3400);
        this.playSoftUiTone(1540, 2120, 0.062, 0.062, 'triangle', 0.062, 3800);
        break;
      }
      case 'uber': {
        // Uber-inspired: sleek ascending futuristic two-tone sonar chime
        this.playSoftUiTone(440, 444, 0.13, 0.060, 'sine', 0, 2200);
        this.playSoftUiTone(587.33, 592, 0.22, 0.066, 'sine', 0.092, 2600);
        this.playSoftUiTone(880, 884, 0.24, 0.038, 'sine', 0.106, 3000);
        break;
      }
      case 'phone_call': {
        // Soft warm North American dial-tone dual-sine (350 + 440 Hz) + gentle connect lift
        this.playSoftUiTone(350, 350, 0.24, 0.050, 'sine', 0, 1400);
        this.playSoftUiTone(440, 440, 0.24, 0.050, 'sine', 0, 1500);
        this.playSoftUiTone(523.25, 659.25, 0.16, 0.044, 'sine', 0.18, 2200);
        break;
      }
      case 'thelemapedia': {
        // Scholarly parchment rustle + crystalline occult chime (D5 - A5)
        this.playPhoneNoiseBurst(0, 0.14, 1150, 2200, 1.4, 0.052, 0.35);
        this.playSoftUiTone(587.33, 590, 0.22, 0.054, 'triangle', 0.035, 2400);
        this.playSoftUiTone(1174.66, 1180, 0.32, 0.044, 'sine', 0.095, 3400);
        break;
      }
      case 'astral_teleport': {
        // Shimmering ascending cosmic chord sweep + radiant bell arrival
        this.playPhoneNoiseBurst(0.02, 0.44, 620, 3200, 2.5, 0.058, 0.72);
        this.playSoftUiTone(293.66, 440.0, 0.26, 0.048, 'sine', 0.0, 2600);
        this.playSoftUiTone(587.33, 739.99, 0.30, 0.052, 'triangle', 0.09, 3100);
        this.playSoftUiTone(880.0, 1174.66, 0.36, 0.056, 'sine', 0.18, 3600);
        this.playSoftUiTone(1174.66, 1178, 0.62, 0.068, 'sine', 0.32, 4000);
        break;
      }
      case 'home': {
        // Gentle glassy phone-home tap
        this.playSoftUiTone(760, 520, 0.048, 0.054, 'sine', 0, 2400);
        break;
      }
      case 'close': {
        // Soft descending pocket-lock click
        this.playSoftUiTone(540, 340, 0.062, 0.050, 'sine', 0, 1650);
        this.playSoftUiTone(280, 165, 0.075, 0.042, 'triangle', 0.042, 1100);
        break;
      }
    }
  }

  private playBellNote(time: number, freq: number, duration: number, gainAmt: number): void {
    if (!this.ctx || !this.sfxGain || !this.canPlayVoice(true)) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(gainAmt, time + 0.028);
    gain.gain.exponentialRampToValueAtTime(0.0004, time + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    const cleanup = this.attachVoiceCleanup(osc, [gain]);
    try {
      osc.start(time);
      osc.stop(time + duration + 0.04);
    } catch {
      cleanup();
    }
  }
}
