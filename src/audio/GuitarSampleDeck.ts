export type GuitarSampleMood =
  | 'Calm'
  | 'Melancholic'
  | 'Folk'
  | 'Emotional'
  | 'Ambient';

import { resolveAssetUrl } from '../utils/assetUrl';

export interface GuitarSampleTrack {
  title: string;
  mood: GuitarSampleMood;
  url: string;
  source: string;
}

export interface GuitarSampleCurrentInfo {
  title: string;
  mood: string;
  index: number;
  total: number;
}

/**
 * Curated slowest, calmest CC0 / Public Domain acoustic & nocturnal guitar parts
 * (compact low-bitrate mono stems, slowed & pitched down gently for a meditative mood,
 * with slow fade-in, slow fade-out, and quiet breathing breaks in between).
 */
export const GUITAR_SAMPLE_TRACKS: readonly GuitarSampleTrack[] = [
  {
    title: 'Ossington Rain Stillness',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_06_improvisation_rain.mp3',
    source: 'Monplaisir — Bonjour (CC0)',
  },
  {
    title: 'High Park Dormir Lullaby',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_07_dormir_lullaby.mp3',
    source: 'Monplaisir — Bonjour (CC0)',
  },
  {
    title: 'Harbourfront Sleep Chords',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_13_alice_sleep_chord.mp3',
    source: 'PQ — Guitar Moods (CC0)',
  },
  {
    title: 'Trinity Bellwoods Cedar Solitude',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_04_cedar_solitude.mp3',
    source: 'Brylie Christopher Oxley — Classical Acoustic (CC0)',
  },
  {
    title: 'Annex Porch Hélice Folk',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_05_helice_folk.mp3',
    source: 'Monplaisir — Bonjour (CC0)',
  },
  {
    title: 'Queen West Autumn Arpeggio',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_03_autumn_arpeggio.mp3',
    source: 'Brylie Christopher Oxley — Nylon Etude (CC0)',
  },
  {
    title: 'Lakefront July Twilight',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_09_juillet_twilight.mp3',
    source: 'Monplaisir — Bonjour (CC0)',
  },
  {
    title: 'Christie Pits Pastoral Echo',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_14_claude_pastoral.mp3',
    source: 'PQ — Guitar Moods (CC0)',
  },
  {
    title: 'Roncesvalles Drift Study',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_11_se_recourber_drift.mp3',
    source: 'Monplaisir — Bonjour (CC0)',
  },
  {
    title: 'Bathurst Snow Scene Steel',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_12_snow_scene_steel.mp3',
    source: 'PQ — Guitar Moods (CC0)',
  },
  {
    title: 'Spadina Nylon Nocturne',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_01_nylon_nocturne.mp3',
    source: 'Brylie Christopher Oxley — Yamaha C40 Fingerstyle (CC0)',
  },
  {
    title: 'Lansdowne Soft Ache',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_15_lofi_soft_ache.mp3',
    source: 'Loyalty Freak Music — Lo-Fi Ambient (CC0)',
  },
  {
    title: 'Kensington Midnight Gnossienne',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_17_gnossienne_study.mp3',
    source: 'tubbers — Classical Guitar Gnossienne Study (Freesound CC0)',
  },
  {
    title: 'Ward Island Ethereal Drift',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_18_ethereal_drift.mp3',
    source: 'burning-mir — Ethereal Guitar Playing (Freesound CC0)',
  },
  {
    title: 'Leslieville Ebow Vespers',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_19_ebow_vespers.mp3',
    source: 'smallclone — Ebow Reverb Guitar (Freesound CC0)',
  },
  {
    title: 'Cabbagetown Quiet Waltz',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_20_calatayud_waltz.mp3',
    source: 'tubbers — Calatayud Classical Waltz (Freesound CC0)',
  },
  {
    title: 'Dovercourt Fifty Seconds of Rain',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_21_rain_no_need.mp3',
    source: 'Monplaisir — Fifty Seconds Of Rain (CC0)',
  },
  {
    title: 'Riverdale Dusk Ballad',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_22_ballad_cottage.mp3',
    source: 'Public Domain — Solo Acoustic Ballad (CC0)',
  },
  {
    title: 'Humber Mist Harmonics',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_23_harmonic_phase.mp3',
    source: 'aceinet — Guitar Harmonics Phase (Freesound CC0)',
  },
  {
    title: 'Bloorcourt Peaceful Dusk',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_24_peaceful_dusk.mp3',
    source: 'Destructo20 — Peaceful Guitar (Freesound CC0)',
  },
  {
    title: 'Danforth Twin Fingerstyle',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_25_dual_fingerstyle.mp3',
    source: 'RhysTemple54 — Two-Guitar Fingerstyle (Freesound CC0)',
  },
  {
    title: 'St. Lawrence Lantern Glow',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_26_quiet_hope.mp3',
    source: 'Destructo20 — Quiet Hopeful Guitar (Freesound CC0)',
  },
  {
    title: 'Don Valley December Nylon',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_27_nylon_december.mp3',
    source: 'Brylie Christopher Oxley — Nylon Guitar Dec 2018 (Freesound CC0)',
  },
  {
    title: 'Port Lands Cold Nocturne',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_28_cold_ebd_ambient.mp3',
    source: 'aceinet — Cold E B D Ambient Guitar (Freesound CC0)',
  },
  {
    title: 'Distillery Stone Pavan',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_29_morley_pavan.mp3',
    source: 'David-Sky Marchant — 16th Century Pavan Acoustic Guitar (CC0)',
  },
  {
    title: 'Junction Rail Lament',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_30_vaquero_lament.mp3',
    source: 'city11 — Lament of the Vaquero (Freesound CC0)',
  },
  {
    title: 'Dundas West Rain Reverie',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_31_close_to_rain.mp3',
    source: 'Monplaisir — Fifty Seconds Of Rain (CC0)',
  },
  {
    title: 'College Street Fingerstyle Elegy',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_32_fingerstyle_elegy.mp3',
    source: 'Garuda1982 — Fingerstyle Acoustic Melody (Freesound CC0)',
  },
  {
    title: 'Sunnyside Gloomy Nylon',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_33_gloomy_calm_nylon.mp3',
    source: 'haniebal — Acoustic Guitar Gloomy Calm Song (Freesound CC0)',
  },
  {
    title: 'Corktown Midnight Indie',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_34_lain_indie_nocturne.mp3',
    source: 'Destructo20 — Indie Acoustic Nocturne (Freesound CC0)',
  },
  {
    title: 'Parkdale Porch Reverie',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_35_emotional_bedroom_folk.mp3',
    source: 'Destructo20 — Emotional Indie Acoustic Guitar (Freesound CC0)',
  },
  {
    title: 'Beaches Wistful Chord',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_36_dreamy_dsus2_chord.mp3',
    source: 'salemaudio — Dreamy Guitar Chord Picked & Strummed (Freesound CC0)',
  },
  {
    title: 'Liberty Village Quiet Minor',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_37_sad_minor_electric.mp3',
    source: 'Garuda1982 — Sad Clean Guitar Loop (Freesound CC0)',
  },
  {
    title: 'Little Italy Warm Fingerstyle',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_38_fingerstyle_d_major.mp3',
    source: 'Garuda1982 — Acoustic Guitar Fingerstyle D-Major (Freesound CC0)',
  },
  {
    title: 'Chinatown Dusk Elegy',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_39_sad_acoustic_echo.mp3',
    source: 'veterOK777 — Sad Acoustic Guitar (Freesound CC0)',
  },
  {
    title: 'Greektown Folk Ballad',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_40_folk_ballad_improv.mp3',
    source: 'EKVelika — Folk Ballad Guitar Improv (Freesound CC0)',
  },
  {
    title: 'Little Portugal Twilight Strings',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_41_balkan_minor_folk.mp3',
    source: 'EKVelika — Melancholic Minor Folk Guitar (Freesound CC0)',
  },
  {
    title: 'Rosedale Old Waltz',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_42_shostakovich_waltz.mp3',
    source: 'yermak — Classical Fingerstyle Waltz (Freesound CC0)',
  },
  {
    title: 'Tommy Thompson Horizon Glow',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_43_meditative_glow_ambient.mp3',
    source: 'bassimat — Ambient Meditative Guitar Soundscape (Freesound CC0)',
  },
  {
    title: 'Scarborough Bluffs Drift',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_44_cosmos_ambient_drift.mp3',
    source: 'Solar01 — Ambient Guitar Atmosphere (Freesound CC0)',
  },
  {
    title: 'King West Velvet Nocturne',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_45_emotional_ambient_minor.mp3',
    source: 'markiboy123 — Emotional Ambient Guitar (Freesound CC0)',
  },
  {
    title: 'Yorkville Shimmering Solo',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_46_heavenly_shimmer_solo.mp3',
    source: 'markiboy123 — Slow Shimmer Acoustic Guitar (Freesound CC0)',
  },
  {
    title: "Philosopher's Walk Nylon Zen",
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_47_guitar_zen_nylon.mp3',
    source: 'MonahanMusic — Guitar Zen Nylon Plucked (Freesound CC0)',
  },
  {
    title: 'Casa Loma Old Castle',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_48_old_castle_classical.mp3',
    source: 'cunningGnome — The Old Castle Classical Guitar (Freesound CC0)',
  },
  {
    title: 'Cherry Beach Shoreline Calm',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_49_shoreline_healing.mp3',
    source: 'wkalmar — Shoreline Healing Guitar (Freesound CC0)',
  },
  {
    title: 'Koreatown Twelve-String Drift',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_50_nineties_twelve_string.mp3',
    source: 'Johnmode — 1990s Twelve-String Acoustic Riff (Freesound CC0)',
  },
  {
    title: 'Palmerston Open-Tuning Arpeggio',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_51_alt_tuning_arpeggio.mp3',
    source: 'timcam — Non-Standard Tuning Acoustic Arpeggio (Freesound CC0)',
  },
  {
    title: 'Centre Island Shimmer Fade',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_52_twelve_string_fade.mp3',
    source: 'kvgarlic — Twelve-String Guitar Long Fade (Freesound CC0)',
  },
  {
    title: 'Bickford Park Lágrima',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_53_lagrima_nylon.mp3',
    source: 'Mark Bodino — Lágrima (Tárrega Solo Classical Guitar, CC BY 3.0)',
  },
  {
    title: 'Wychwood Moonlight Nylon',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_54_moonlight_nylon.mp3',
    source: 'Mark Bodino — Moonlight Sonata (Solo Classical Guitar, CC BY 3.0)',
  },
  {
    title: 'Grange Park Romance',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_55_romance_classical.mp3',
    source: 'Mark Bodino — Romance (Solo Classical Guitar, CC BY 3.0)',
  },
  {
    title: 'Swansea Scarborough Folk',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_56_scarborough_folk.mp3',
    source: 'Mark Bodino — Scarborough Fair (Solo Classical Guitar, CC BY 3.0)',
  },
  {
    title: 'Seaton Village Dowland Air',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_57_dowland_resurrection.mp3',
    source: "Mark Bodino — Tarleton's Resurrection (Solo Classical Guitar, CC BY 3.0)",
  },
  {
    title: 'Summerhill Prelude Study',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_58_chopin_prelude_nylon.mp3',
    source: 'Mark Bodino — Chopin Prelude in A Major (Solo Classical Guitar, CC BY 3.0)',
  },
  {
    title: 'Harbord Porch Light',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_59_porch_light_acoustic.mp3',
    source: 'Matthew C. Wright — Porch Light (Solo Guitar, CC BY 4.0)',
  },
  {
    title: 'Cedarvale Last November',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_60_last_november_fingerstyle.mp3',
    source: 'Matthew C. Wright — Last November (Solo Guitar, CC BY 4.0)',
  },
  {
    title: 'Mimico Eastern Wind',
    mood: 'Folk',
    url: '/audio/guitar-samples/guitar_61_eastern_wind_folk.mp3',
    source: 'Matthew C. Wright — Eastern Wind (Solo Guitar, CC BY 4.0)',
  },
  {
    title: 'Greenwood Wool Warmth',
    mood: 'Emotional',
    url: '/audio/guitar-samples/guitar_62_wool_on_wool_warmth.mp3',
    source: 'Matthew C. Wright — Wool on Wool (Solo Guitar, CC BY 4.0)',
  },
  {
    title: "Hanlan's Point Harmonics",
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_63_early_morning_harmonics.mp3',
    source: 'Andreja Andric — In the Early Morning (Solo Guitar Harmonics, CC BY 3.0)',
  },
  {
    title: 'Sugar Beach Harmonic Study',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_64_study_two_harmonics.mp3',
    source: 'Andreja Andric — Study #2 (Solo Guitar Harmonics, CC BY 3.0)',
  },
  {
    title: 'Polson Pier Winter Night',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_65_winter_night_meditation.mp3',
    source: 'Joe Aimone — Winter Night Solo Classical Guitar Meditation (CC0)',
  },
  {
    title: 'Corso Italia April Nylon',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_66_nylon_april_fingerstyle.mp3',
    source: 'Brylie Christopher Oxley — Yamaha C-40 Nylon Fingerstyle (CC0)',
  },
  {
    title: 'Guildwood Through Waters',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_67_through_waters_nylon.mp3',
    source: 'PQ — Through Waters (Nylon Acoustic Guitar, CC BY 2.5)',
  },
  {
    title: 'Mount Pleasant Fog Nocturne',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_68_mount_pleasant_fog.mp3',
    source: 'Destructo20 - Out of Tune Atmospheric Guitar (Freesound CC0)',
  },
  {
    title: 'Necropolis Gate F Minor',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_69_necropolis_f_minor.mp3',
    source: 'deadrobotmusic - Reverb Guitar Atmosphere F Minor (Freesound CC0)',
  },
  {
    title: 'Gibraltar Point Ebow Haze',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_70_gibraltar_ebow_haze.mp3',
    source: 'smallclone - Ebow Reverb Fender Telecaster (Freesound CC0)',
  },
  {
    title: "Queen's Park Shadow Ebow",
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_71_queens_park_ebow.mp3',
    source: 'PappaBert - Ebow Ambient Guitar (Freesound CC0)',
  },
  {
    title: 'Ashbridges Bay Stargazing',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_72_ashbridges_stargazing.mp3',
    source: 'wkalmar - Lonely Stargazing Guitar (Freesound CC0)',
  },
  {
    title: 'Lower Bay Platform Drift',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_73_lower_bay_tension.mp3',
    source: 'Warped_Tension - Ambient Guitar 002 (Freesound CC0)',
  },
  {
    title: 'Black Creek Hollow Acoustic',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_74_black_creek_acoustic.mp3',
    source: 'Ncone - Acoustic Guitar Reverb (Freesound CC0)',
  },
  {
    title: 'Moss Park Midnight Crawl',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_75_moss_park_crawl.mp3',
    source: 'burning-mir - Crawl in the Dark Guitar (Freesound CC0)',
  },
  {
    title: 'Taddle Creek Ghost Veil',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_76_taddle_creek_ghost.mp3',
    source: 'burning-mir - Depression Ghost Guitar (Freesound CC0)',
  },
  {
    title: 'Bloordale Dim Streetlamp',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_77_bloordale_asharp_minor.mp3',
    source: 'deadrobotmusic - Soothing Guitar Loop A Sharp Minor (Freesound CC0)',
  },
  {
    title: 'Osgoode Hall Rain Stone',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_78_osgoode_moody_dsharp.mp3',
    source: 'aceinet - Why Moody D Sharp Guitar (Freesound CC0)',
  },
  {
    title: 'St. Clair Ravine Echo',
    mood: 'Melancholic',
    url: '/audio/guitar-samples/guitar_79_st_clair_ravine_echo.mp3',
    source: 'RutgerMuller - Guitar Amateuristic Moody (Freesound CC0)',
  },
  {
    title: 'Rouge Valley Cold Arpeggio',
    mood: 'Calm',
    url: '/audio/guitar-samples/guitar_80_rouge_valley_arpeggio.mp3',
    source: 'cormi - Melancholic Guitar Arpeggio (Freesound CC0)',
  },
  {
    title: 'Allan Gardens Glasshouse Ebow',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_81_allan_gardens_ebow.mp3',
    source: 'Rest You Sleeping Giant - Ebow Song (Wikimedia Commons, CC BY 4.0)',
  },
  {
    title: 'Fort York Treated Strings',
    mood: 'Ambient',
    url: '/audio/guitar-samples/guitar_82_fort_york_treated_strings.mp3',
    source: 'Rest You Sleeping Giant - Treated Acoustic Guitar (Wikimedia Commons, CC BY 4.0)',
  },
] as const;

interface DeckSlot {
  gain: GainNode;
  source: AudioBufferSourceNode | null;
  stopTimer: number | null;
}

const MAX_CACHED_BUFFERS = 5;
/** Slowed ~22% and pitched down ~4.3 semitones for calm, deep, unhurried nocturnal guitar */
const CALM_PLAYBACK_RATE = 0.78;
/** Gentle warm lowpass to strip any bright/hectic picking transients */
const WARM_LOWPASS_HZ = 2350;
const SLOW_FADE_IN_SECONDS = 3.0;
const SLOW_FADE_OUT_SECONDS = 3.4;
const MIN_SILENCE_BREAK_MS = 6500;
const MAX_SILENCE_BREAK_MS = 12500;
const DEFAULT_MASTER_GAIN = 0.24;
const NEAR_ZERO_GAIN = 0.0001;

/**
 * Dual-deck WebAudio nocturnal guitar player designed for slow, low, calm guitar phrases:
 * - Plays curated low-bitrate acoustic samples at 0.78x speed/pitch through a warm 2350Hz lowpass.
 * - Slowly fades in (2.8s), plays gently, slowly fades out (3.2s), and leaves a peaceful
 *   4.2-8.2s silent break in between so ambient gothic street sounds can breathe.
 * - Supports an optional `onPhraseBreak` callback so SoundEngine can subtly alternate
 *   with occasional slow drumless MIDI pieces (never overlapping).
 */
export class GuitarSampleDeck {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private decks: [DeckSlot, DeckSlot] | null = null;
  private activeDeckIdx: 0 | 1 = 0;

  private masterVolume = DEFAULT_MASTER_GAIN;
  private running = false;
  private transitionToken = 0;

  private currentIndex = -1;
  private queuedNextIndex = -1;
  private shuffleBag: number[] = [];
  private history: number[] = [];
  private autoAdvanceTimer: number | null = null;
  private breakTimer: number | null = null;
  private pendingResumeCleanup: (() => void) | null = null;
  private phrasesPlayedInRun = 0;
  private onPhraseBreak: ((phrasesPlayed: number) => boolean) | null = null;

  private readonly bufferCache = new Map<number, AudioBuffer>();
  private readonly inFlightLoads = new Map<number, Promise<AudioBuffer | null>>();

  /**
   * Registers an optional callback invoked after a guitar phrase slowly fades out.
   * If it returns `true`, the external director (e.g. SoundEngine) has taken over playback
   * for a subtle non-overlapping MIDI interlude, so this deck stays silent until restarted.
   */
  setOnPhraseBreak(cb: ((phrasesPlayed: number) => boolean) | null): void {
    this.onPhraseBreak = cb;
  }

  /**
   * Connects the calm low-passed guitar bus to `destination` and slowly fades in the first
   * slowed nocturnal guitar sample from near-zero.
   */
  start(ctx: AudioContext, destination: AudioNode, initialDelayMs = 0): void {
    if (this.running && this.ctx === ctx) return;
    if (this.running) {
      this.stop(0.25);
    }

    this.ctx = ctx;
    const warm = ctx.createBiquadFilter();
    warm.type = 'lowpass';
    warm.frequency.setValueAtTime(WARM_LOWPASS_HZ, ctx.currentTime);
    warm.Q.value = 0.65;

    const master = ctx.createGain();
    master.gain.setValueAtTime(this.masterVolume, ctx.currentTime);
    warm.connect(master);
    master.connect(destination);
    this.warmFilter = warm;
    this.masterGain = master;

    const gainA = ctx.createGain();
    const gainB = ctx.createGain();
    gainA.gain.setValueAtTime(0, ctx.currentTime);
    gainB.gain.setValueAtTime(0, ctx.currentTime);
    gainA.connect(warm);
    gainB.connect(warm);

    this.decks = [
      { gain: gainA, source: null, stopTimer: null },
      { gain: gainB, source: null, stopTimer: null },
    ];
    this.activeDeckIdx = 0;
    this.running = true;
    this.phrasesPlayedInRun = 0;

    const firstIndex = this.drawNextShuffleIndex();
    this.queuedNextIndex = this.drawNextShuffleIndex(firstIndex);

    if (initialDelayMs > 0) {
      const token = ++this.transitionToken;
      void this.loadBuffer(firstIndex);
      this.breakTimer = window.setTimeout(() => {
        this.breakTimer = null;
        if (this.running && token === this.transitionToken) {
          void this.transitionToIndex(firstIndex, SLOW_FADE_IN_SECONDS, true);
        }
      }, initialDelayMs);
    } else {
      void this.transitionToIndex(firstIndex, SLOW_FADE_IN_SECONDS, true);
    }
  }

  /**
   * Gently fades out the current phrase and transitions after a calm breath to the next track.
   */
  crossfadeToNext(fadeSeconds = SLOW_FADE_IN_SECONDS): void {
    if (!this.running || GUITAR_SAMPLE_TRACKS.length === 0) return;

    const nextIdx =
      this.queuedNextIndex >= 0 && this.queuedNextIndex !== this.currentIndex
        ? this.queuedNextIndex
        : this.drawNextShuffleIndex(this.currentIndex);

    this.queuedNextIndex = this.drawNextShuffleIndex(nextIdx);
    void this.transitionToIndex(nextIdx, fadeSeconds, true);
  }

  /**
   * Plays a specific guitar sample track immediately by index (used by Debug Media Inspector).
   */
  playTrackByIndex(
    index: number,
    fadeSeconds = 0.35,
    ctx?: AudioContext,
    destination?: AudioNode
  ): GuitarSampleTrack | null {
    if (index < 0 || index >= GUITAR_SAMPLE_TRACKS.length) return null;
    if ((!this.running || this.ctx !== ctx) && ctx && destination) {
      this.start(ctx, destination, 60000);
    }
    if (!this.ctx || !this.running) return GUITAR_SAMPLE_TRACKS[index];
    if (this.breakTimer !== null) {
      window.clearTimeout(this.breakTimer);
      this.breakTimer = null;
    }
    this.queuedNextIndex = this.drawNextShuffleIndex(index);
    void this.transitionToIndex(index, fadeSeconds, true);
    return GUITAR_SAMPLE_TRACKS[index];
  }

  /**
   * Gently fades back to the previously played track.
   */
  crossfadeToPrev(fadeSeconds = SLOW_FADE_IN_SECONDS): void {
    if (!this.running || GUITAR_SAMPLE_TRACKS.length === 0) return;

    const prevIdx =
      this.history.length > 0 ? this.history.pop()! : this.drawNextShuffleIndex(this.currentIndex);

    if (this.currentIndex >= 0 && this.currentIndex !== prevIdx) {
      this.queuedNextIndex = this.currentIndex;
    }
    void this.transitionToIndex(prevIdx, fadeSeconds, false);
  }

  /**
   * Adjusts the guitar sample deck output gain smoothly.
   */
  setMasterGain(vol: number): void {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(vol) ? vol : DEFAULT_MASTER_GAIN));
    this.masterVolume = clamped;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(clamped, now, 0.08);
  }

  /**
   * Smoothly fades out both decks over `fadeSeconds` and disconnects active nodes.
   */
  stop(fadeSeconds = 1.4): void {
    this.transitionToken += 1;
    this.running = false;
    this.clearTimers();

    if (!this.ctx || !this.decks) {
      this.cleanupDecksImmediate();
      return;
    }

    const fade = Math.max(0.08, fadeSeconds);
    const now = this.ctx.currentTime;
    for (const slot of this.decks) {
      this.fadeOutSlot(slot, now, fade);
    }

    const masterRef = this.masterGain;
    const warmRef = this.warmFilter;
    const decksRef = this.decks;
    this.masterGain = null;
    this.warmFilter = null;
    this.decks = null;

    window.setTimeout(() => {
      if (this.decks !== decksRef && decksRef) {
        for (const slot of decksRef) {
          this.stopSlotSource(slot);
          try {
            slot.gain.disconnect();
          } catch {
            // Ignore already-disconnected nodes
          }
        }
      }
      if (warmRef && this.warmFilter !== warmRef) {
        try {
          warmRef.disconnect();
        } catch {
          // Ignore already-disconnected nodes
        }
      }
      if (masterRef && this.masterGain !== masterRef) {
        try {
          masterRef.disconnect();
        } catch {
          // Ignore already-disconnected nodes
        }
      }
    }, Math.ceil((fade + 0.12) * 1000));
  }

  public isRunning(): boolean {
    return this.running;
  }

  /**
   * Returns metadata for the currently playing (or initial) guitar sample track.
   */
  getCurrentTrack(): GuitarSampleCurrentInfo {
    const total = GUITAR_SAMPLE_TRACKS.length;
    if (total === 0) {
      return { title: 'None', mood: 'Calm', index: -1, total: 0 };
    }
    const idx = this.currentIndex >= 0 && this.currentIndex < total ? this.currentIndex : 0;
    const track = GUITAR_SAMPLE_TRACKS[idx];
    return {
      title: track.title,
      mood: track.mood,
      index: idx,
      total,
    };
  }

  private async transitionToIndex(
    targetIndex: number,
    fadeInSeconds: number,
    recordHistory: boolean
  ): Promise<void> {
    if (!this.running || !this.ctx || !this.decks) return;

    const token = ++this.transitionToken;
    this.clearTimers();

    const buffer = await this.loadBuffer(targetIndex);
    if (!buffer || !this.running || token !== this.transitionToken || !this.ctx || !this.decks) {
      return;
    }

    // Firefox / strict autoplay browsers create AudioContext in 'suspended' state until a trusted user gesture.
    // Wait until AudioContext actually transitions to 'running' before starting the buffer source & wall-clock fade timer,
    // so the decoded guitar track swells in cleanly from 0:00 on the first click/keypress instead of silently expiring!
    if (this.ctx.state === 'suspended') {
      const ctxRef = this.ctx;
      await new Promise<void>((resolve) => {
        if (ctxRef.state !== 'suspended' || !this.running || token !== this.transitionToken) {
          resolve();
          return;
        }
        const finish = () => {
          ctxRef.removeEventListener('statechange', onStateChange);
          if (this.pendingResumeCleanup === finish) {
            this.pendingResumeCleanup = null;
          }
          resolve();
        };
        const onStateChange = () => {
          if (ctxRef.state !== 'suspended' || !this.running || token !== this.transitionToken) {
            finish();
          }
        };
        this.pendingResumeCleanup = finish;
        ctxRef.addEventListener('statechange', onStateChange);
      });
      if (
        !this.running ||
        token !== this.transitionToken ||
        !this.ctx ||
        !this.decks ||
        (this.ctx.state as AudioContextState) !== 'running'
      ) {
        return;
      }
    }

    if (recordHistory && this.currentIndex >= 0 && this.currentIndex !== targetIndex) {
      this.history.push(this.currentIndex);
      if (this.history.length > 32) {
        this.history.shift();
      }
    }

    this.currentIndex = targetIndex;

    const fadeIn = Math.max(0.25, fadeInSeconds);
    const outgoing = this.decks[this.activeDeckIdx];
    const incomingIdx: 0 | 1 = this.activeDeckIdx === 0 ? 1 : 0;
    const incoming = this.decks[incomingIdx];

    this.stopSlotSource(incoming);

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    // Slow & lower pitch (~0.78x) for unhurried, deeply meditative nocturnal guitar!
    source.playbackRate.setValueAtTime(CALM_PLAYBACK_RATE, this.ctx.currentTime);
    source.onended = () => {
      try {
        source.disconnect();
      } catch {
        // Ignore already-disconnected source
      }
      if (incoming.source === source) {
        incoming.source = null;
      }
    };
    source.connect(incoming.gain);

    const now = this.ctx.currentTime;

    // Gently fade out any currently playing deck
    this.fadeOutSlot(outgoing, now, Math.min(2.0, fadeIn));

    // Slowly fade in the calm slowed guitar phrase from near-zero
    incoming.gain.gain.cancelScheduledValues(now);
    incoming.gain.gain.setValueAtTime(NEAR_ZERO_GAIN, now);
    incoming.gain.gain.linearRampToValueAtTime(1.0, now + fadeIn);

    source.start(now);
    incoming.source = source;
    this.activeDeckIdx = incomingIdx;

    // Effective slowed playback duration of one gentle pass through the guitar part
    const effectiveDurSec = buffer.duration / CALM_PLAYBACK_RATE;
    const fadeOutSec = Math.min(SLOW_FADE_OUT_SECONDS, Math.max(1.6, effectiveDurSec * 0.25));
    const fadeOutStartMs = Math.max(4500, Math.round((effectiveDurSec - fadeOutSec) * 1000));

    // Schedule slow fade-out followed by a peaceful silent breathing break before the next piece
    this.autoAdvanceTimer = window.setTimeout(() => {
      this.autoAdvanceTimer = null;
      if (!this.running || token !== this.transitionToken || !this.ctx || !this.decks) return;

      const curSlot = this.decks[this.activeDeckIdx];
      this.fadeOutSlot(curSlot, this.ctx.currentTime, fadeOutSec);
      this.phrasesPlayedInRun += 1;

      const breakMs =
        MIN_SILENCE_BREAK_MS +
        Math.round(Math.random() * (MAX_SILENCE_BREAK_MS - MIN_SILENCE_BREAK_MS));

      this.breakTimer = window.setTimeout(() => {
        this.breakTimer = null;
        if (!this.running || token !== this.transitionToken) return;

        // Give SoundEngine the option to step in with a subtle non-overlapping MIDI interlude
        if (this.onPhraseBreak && this.onPhraseBreak(this.phrasesPlayedInRun)) {
          return;
        }
        this.crossfadeToNext(SLOW_FADE_IN_SECONDS);
      }, Math.ceil(fadeOutSec * 1000) + breakMs);
    }, fadeOutStartMs);

    // Warm ONLY the single next-queued track lazily in the background
    if (this.queuedNextIndex >= 0 && this.queuedNextIndex !== targetIndex) {
      void this.loadBuffer(this.queuedNextIndex);
    }
  }

  private fadeOutSlot(slot: DeckSlot, now: number, fade: number): void {
    if (slot.stopTimer !== null) {
      window.clearTimeout(slot.stopTimer);
      slot.stopTimer = null;
    }

    const g = slot.gain.gain;
    const currentVal = Math.max(NEAR_ZERO_GAIN, g.value);
    g.cancelScheduledValues(now);

    if (!slot.source) {
      g.setValueAtTime(0, now);
      return;
    }

    g.setValueAtTime(currentVal, now);
    g.linearRampToValueAtTime(NEAR_ZERO_GAIN, now + fade);
    g.setValueAtTime(0, now + fade + 0.02);

    const srcToStop = slot.source;
    slot.stopTimer = window.setTimeout(() => {
      slot.stopTimer = null;
      if (slot.source === srcToStop) {
        slot.source = null;
      }
      try {
        srcToStop.stop();
      } catch {
        // Ignore already-stopped source
      }
      try {
        srcToStop.disconnect();
      } catch {
        // Ignore already-disconnected source
      }
    }, Math.ceil((fade + 0.06) * 1000));
  }

  private stopSlotSource(slot: DeckSlot): void {
    if (slot.stopTimer !== null) {
      window.clearTimeout(slot.stopTimer);
      slot.stopTimer = null;
    }
    if (slot.source) {
      const old = slot.source;
      slot.source = null;
      try {
        old.stop();
      } catch {
        // Ignore already-stopped source
      }
      try {
        old.disconnect();
      } catch {
        // Ignore already-disconnected source
      }
    }
  }

  private cleanupDecksImmediate(): void {
    if (this.decks) {
      for (const slot of this.decks) {
        this.stopSlotSource(slot);
        try {
          slot.gain.disconnect();
        } catch {
          // Ignore
        }
      }
      this.decks = null;
    }
    if (this.warmFilter) {
      try {
        this.warmFilter.disconnect();
      } catch {
        // Ignore
      }
      this.warmFilter = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // Ignore
      }
      this.masterGain = null;
    }
  }

  private clearTimers(): void {
    if (this.autoAdvanceTimer !== null) {
      window.clearTimeout(this.autoAdvanceTimer);
      this.autoAdvanceTimer = null;
    }
    if (this.breakTimer !== null) {
      window.clearTimeout(this.breakTimer);
      this.breakTimer = null;
    }
    if (this.pendingResumeCleanup) {
      this.pendingResumeCleanup();
      this.pendingResumeCleanup = null;
    }
  }

  private drawNextShuffleIndex(excludeIndex = this.currentIndex): number {
    const total = GUITAR_SAMPLE_TRACKS.length;
    if (total <= 1) return 0;

    if (this.shuffleBag.length === 0) {
      const fresh = Array.from({ length: total }, (_, i) => i);
      for (let i = fresh.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
      }
      if (excludeIndex >= 0 && fresh[fresh.length - 1] === excludeIndex) {
        [fresh[0], fresh[fresh.length - 1]] = [fresh[fresh.length - 1], fresh[0]];
      }
      this.shuffleBag = fresh;
    }

    let picked = this.shuffleBag.pop()!;
    if (picked === excludeIndex && this.shuffleBag.length > 0) {
      const swap = this.shuffleBag.pop()!;
      this.shuffleBag.unshift(picked);
      picked = swap;
    }
    return picked;
  }

  private async loadBuffer(index: number): Promise<AudioBuffer | null> {
    if (!this.ctx || index < 0 || index >= GUITAR_SAMPLE_TRACKS.length) return null;

    const cached = this.bufferCache.get(index);
    if (cached) {
      this.bufferCache.delete(index);
      this.bufferCache.set(index, cached);
      return cached;
    }

    const existingPromise = this.inFlightLoads.get(index);
    if (existingPromise) {
      return existingPromise;
    }

    const ctxRef = this.ctx;
    const url = resolveAssetUrl(GUITAR_SAMPLE_TRACKS[index].url);

    const loadPromise = (async (): Promise<AudioBuffer | null> => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const arrayBuf = await res.arrayBuffer();
        if (this.ctx !== ctxRef) return null;
        const decoded = await ctxRef.decodeAudioData(arrayBuf);
        this.putBufferInCache(index, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.inFlightLoads.delete(index);
      }
    })();

    this.inFlightLoads.set(index, loadPromise);
    return loadPromise;
  }

  private putBufferInCache(index: number, buffer: AudioBuffer): void {
    if (this.bufferCache.has(index)) {
      this.bufferCache.delete(index);
    }
    this.bufferCache.set(index, buffer);

    while (this.bufferCache.size > MAX_CACHED_BUFFERS) {
      let evicted = false;
      for (const candidateKey of this.bufferCache.keys()) {
        if (candidateKey !== this.currentIndex && candidateKey !== this.queuedNextIndex) {
          this.bufferCache.delete(candidateKey);
          evicted = true;
          break;
        }
      }
      if (!evicted) {
        const oldestKey = this.bufferCache.keys().next().value;
        if (oldestKey !== undefined) {
          this.bufferCache.delete(oldestKey);
        } else {
          break;
        }
      }
    }
  }
}
