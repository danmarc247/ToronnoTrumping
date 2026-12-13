export type EerieSfxCategory =
  | 'ambient_night'
  | 'door_enter'
  | 'book_shop'
  | 'npc_talk'
  | 'relic_pickup'
  | 'candle_light'
  | 'thelema_event'
  | 'critter_secret';

export interface FreesoundClipSpec {
  id: string;
  url: string;
  category: EerieSfxCategory;
  title: string;
  author: string;
  license: string;
  gainScale: number;
  fadeInSec: number;
}

/**
 * Curated subtle, atmospheric gothic sound effects sourced from Freesound.org
 * (browse/tags "gothic" + complementary cathedral, creaking-door, whisper, and nocturnal tags).
 * All clips are trimmed, softly leveled, and faded for gentle ambient layering.
 */
export const FREESOUND_GOTHIC_CLIPS: FreesoundClipSpec[] = [
  // ambient_night
  {
    id: 'fs_872766',
    url: '/sfx/freesound/fs_01_gothic_dark_ambience.mp3',
    category: 'ambient_night',
    title: 'Dark Fantasy Tonal Ambience',
    author: 'mikiko850',
    license: 'CC BY 4.0',
    gainScale: 0.11,
    fadeInSec: 0.35,
  },
  {
    id: 'fs_702177',
    url: '/sfx/freesound/fs_02_gothic_night_wind.mp3',
    category: 'ambient_night',
    title: 'Lighter Wind.wav',
    author: 'tec_studio',
    license: 'CC0 1.0',
    gainScale: 0.09,
    fadeInSec: 0.35,
  },
  {
    id: 'fs_864202',
    url: '/sfx/freesound/fs_03_cathedral_bell.mp3',
    category: 'ambient_night',
    title: 'Church Bell',
    author: 'LuzCuro',
    license: 'CC0 1.0',
    gainScale: 0.12,
    fadeInSec: 0.2,
  },

  // door_enter
  {
    id: 'fs_483165',
    url: '/sfx/freesound/fs_04_gothic_gate_creak.mp3',
    category: 'door_enter',
    title: 'Gate Creak 3.mp3',
    author: 'recklessgoomba',
    license: 'CC0 1.0',
    gainScale: 0.11,
    fadeInSec: 0.15,
  },
  {
    id: 'fs_488922',
    url: '/sfx/freesound/fs_05_antique_door_creak.mp3',
    category: 'door_enter',
    title: 'creaking door',
    author: 'PhonosUPF',
    license: 'CC0 1.0',
    gainScale: 0.12,
    fadeInSec: 0.15,
  },
  {
    id: 'fs_636269',
    url: '/sfx/freesound/fs_06_gothic_door_knock.mp3',
    category: 'door_enter',
    title: 'spooky knock.wav',
    author: 'jenmshaw',
    license: 'CC0 1.0',
    gainScale: 0.1,
    fadeInSec: 0.12,
  },

  // book_shop
  {
    id: 'fs_535358',
    url: '/sfx/freesound/fs_07_book_page_turn.mp3',
    category: 'book_shop',
    title: 'Book Page Turning',
    author: 'EminYILDIRIM',
    license: 'CC0 1.0',
    gainScale: 0.14,
    fadeInSec: 0.12,
  },
  {
    id: 'fs_257640',
    url: '/sfx/freesound/fs_08_slow_page_rustle.mp3',
    category: 'book_shop',
    title: 'Book, page turn slowly, hand moves across pages.wav',
    author: 'speedygonzo',
    license: 'CC BY 3.0',
    gainScale: 0.16,
    fadeInSec: 0.18,
  },
  {
    id: 'fs_686558',
    url: '/sfx/freesound/fs_09_small_shop_bell.mp3',
    category: 'book_shop',
    title: '12236 small reception push bell.wav',
    author: 'Robinhood76',
    license: 'CC BY-NC 4.0',
    gainScale: 0.11,
    fadeInSec: 0.12,
  },

  // npc_talk
  {
    id: 'fs_884129',
    url: '/sfx/freesound/fs_10_whisper_breath.mp3',
    category: 'npc_talk',
    title: 'Whisper in the Dark — Creepy Breath Ambience',
    author: 'lucasmorgan1',
    license: 'CC0 1.0',
    gainScale: 0.09,
    fadeInSec: 0.28,
  },
  {
    id: 'fs_883690',
    url: '/sfx/freesound/fs_11_low_murmuring.mp3',
    category: 'npc_talk',
    title: 'low male murmuring unintelligible',
    author: 'pastebun',
    license: 'CC BY 4.0',
    gainScale: 0.13,
    fadeInSec: 0.22,
  },
  {
    id: 'fs_882732',
    url: '/sfx/freesound/fs_12_cathedral_murmur.mp3',
    category: 'npc_talk',
    title: 'people in cathedral - s-Hertogenbosch Netherlands 133 pm 250922_0040',
    author: 'klankbeeld',
    license: 'CC BY 4.0',
    gainScale: 0.1,
    fadeInSec: 0.3,
  },

  // relic_pickup
  {
    id: 'fs_614833',
    url: '/sfx/freesound/fs_13_crystal_bell.mp3',
    category: 'relic_pickup',
    title: '2022-01-14-crystal-bell-01.flac',
    author: 'arseniiv',
    license: 'CC0 1.0',
    gainScale: 0.13,
    fadeInSec: 0.12,
  },
  {
    id: 'fs_408213',
    url: '/sfx/freesound/fs_14_two_glass_bells.mp3',
    category: 'relic_pickup',
    title: 'Two Glass Bells',
    author: 'Idalize',
    license: 'CC BY-NC 4.0',
    gainScale: 0.14,
    fadeInSec: 0.15,
  },
  {
    id: 'fs_398496',
    url: '/sfx/freesound/fs_15_single_wind_chime.mp3',
    category: 'relic_pickup',
    title: 'wind chimes - single 04.wav',
    author: 'Anthousai',
    license: 'CC0 1.0',
    gainScale: 0.16,
    fadeInSec: 0.15,
  },

  // candle_light
  {
    id: 'fs_464099',
    url: '/sfx/freesound/fs_16_match_light_candle.mp3',
    category: 'candle_light',
    title: 'StrikeMatchLightCandle.mp3',
    author: 'shelbyshark',
    license: 'CC0 1.0',
    gainScale: 0.14,
    fadeInSec: 0.12,
  },
  {
    id: 'fs_237391',
    url: '/sfx/freesound/fs_17_soft_match_strike.mp3',
    category: 'candle_light',
    title: 'Match Strike 02.wav',
    author: 'squareal',
    license: 'CC0 1.0',
    gainScale: 0.15,
    fadeInSec: 0.12,
  },
  {
    id: 'fs_680475',
    url: '/sfx/freesound/fs_18_candle_wood_flame.mp3',
    category: 'candle_light',
    title: 'Candle double wood wick flame stereo 02.wav',
    author: 'roisin.gleeson',
    license: 'CC0 1.0',
    gainScale: 0.17,
    fadeInSec: 0.25,
  },

  // thelema_event
  {
    id: 'fs_612075',
    url: '/sfx/freesound/fs_19_cathedral_pipe_organ.mp3',
    category: 'thelema_event',
    title: 'Church Pipe Organ Chord',
    author: 'TheWAVLab',
    license: 'CC BY 4.0',
    gainScale: 0.1,
    fadeInSec: 0.35,
  },
  {
    id: 'fs_592246',
    url: '/sfx/freesound/fs_20_gothic_piano_note.mp3',
    category: 'thelema_event',
    title: "One Note from Devil's Piano",
    author: 'steaq',
    license: 'CC0 1.0',
    gainScale: 0.14,
    fadeInSec: 0.15,
  },
  {
    id: 'fs_849045',
    url: '/sfx/freesound/fs_21_singing_bowl.mp3',
    category: 'thelema_event',
    title: 'Singing Bowl Sound',
    author: 'SergeQuadrado',
    license: 'CC BY-NC 4.0',
    gainScale: 0.12,
    fadeInSec: 0.2,
  },

  // critter_secret
  {
    id: 'fs_465697',
    url: '/sfx/freesound/fs_22_owl_hoot.mp3',
    category: 'critter_secret',
    title: 'Owl Hoot',
    author: 'Breviceps',
    license: 'CC0 1.0',
    gainScale: 0.14,
    fadeInSec: 0.18,
  },
  {
    id: 'fs_512780',
    url: '/sfx/freesound/fs_23_distant_crow.mp3',
    category: 'critter_secret',
    title: 'CrowOrRaven2.wav',
    author: 'iwanPlays',
    license: 'CC0 1.0',
    gainScale: 0.11,
    fadeInSec: 0.12,
  },
  {
    id: 'fs_757207',
    url: '/sfx/freesound/fs_24_stone_footsteps.mp3',
    category: 'critter_secret',
    title: 'Footsteps stone floor',
    author: 'HenKonen',
    license: 'CC0 1.0',
    gainScale: 0.13,
    fadeInSec: 0.14,
  },
];
