import { GEOMANTIC_FIGURES, SEPHIRAH_ORDER_ASCENDING, SEPHIROTH, type GeomanticFigure } from '../data/qabalah';
import {
  BUILDINGS,
  TREE_OF_LIFE_POS,
  WORLD_BOUNDS,
  getBuildingDoorPosition,
  getDistrictAt
} from '../data/worldMap';
import { COLLECTIBLES } from '../data/collectibles';
import { SWEATSHOP_HR_MEMOS } from '../data/coalbucket';
import { EXTRA_SWEATSHOP_MEMOS } from '../data/disbarExpanded';
import { EWK_MYSTERY_NOTES } from '../data/shopsAndEvents';
import { IMMACULATE_LADY_BENCH_POS, IMMACULATE_LADY_DEVOTIONS } from '../data/immaculateLady';
import { CROWLEY_HYPNOTIST_QUESTIONS } from '../data/crowleyHypnotistLoop';
import { EGYPTIAN_MYTH_FRAGMENTS } from '../data/egyptianMythology';
import {
  FINSTERGRAM_FILTERS,
  FINSTERGRAM_POSTS,
  renderFinstergramCatSVG,
  type FinstergramFilterId
} from '../data/finstergram';
import { getDynamicWordOnTheStreet } from '../data/toronnoMindAndFate';
import {
  DILLON_QUOTE_BARK_REPLIES,
  Y_APP_BARKS,
  Y_PANIC_TICKER_ITEMS,
  Y_TRENDING_HASHTAGS,
  getBarkHashtags,
  getShuffledYBarks,
  type YTrendingHashtag
} from '../data/yAppBarks';
import {
  RABBIT_APPEAL_DENIALS,
  RABBIT_BANS,
  RABBIT_REMOVED_POSTS
} from '../data/rabbitAppBans';
import { ALLEY_MARGINALIA, PAYPHONE_SPOTS, PIRATE_RADIO_BULLETINS, TAROT_PULL_DOMAINS } from '../data/toronnoFeatures';
import type { GameStore } from '../engine/gameState';
import type { TarotCard } from '../types/game';

export type PhoneApp =
  | 'home'
  | 'phone_call'
  | 'disbar'
  | 'rabbit'
  | 'finstergram'
  | 'y_app'
  | 'tarot_pull'
  | 'am_radio'
  | 'geomancer'
  | 'astralu'
  | 'mesmer'
  | 'sweatshift'
  | 'notes';

export interface TarotPullSavedEntry {
  seed: number;
  titles: [string, string, string];
  summary: string;
}

export interface PhoneAppsState {
  // Rabbit (r/zen ban app)
  rabbitActiveBan: boolean;
  rabbitBanIdx: number;
  rabbitBansCollected: number;
  rabbitRemovedPostIdx: number;
  rabbitShowRemovedPost: boolean;
  rabbitLastAppealDenialIdx: number | null;
  rabbitBanHistory: number[];

  // FinsterGram
  finstergramTab: 'feed' | 'spotted';
  finstergramIdx: number;
  finsterVisibleCount: number;
  finstergramFilter: FinstergramFilterId;
  finstergramLikedIds: Set<string>;

  // Y App
  yBarkOffset: number;
  yBarkSeed: number;
  yVisibleCount: number;
  yBarkFilter: YTrendingHashtag | 'all';
  yBarkLikedIds: Set<string>;
  yBarkMutedHandles: Set<string>;
  yBarkQuotedMap: Map<string, number>;

  // GeoMancer
  geomancySeed: number;

  // AstralUber
  astralDriverIdx: number;
  astralSurgeIdx: number;
  astralCategory: 'sanctuaries' | 'bookstores' | 'landmarks';

  // MesmerMeter
  mesmerCalibrationCount: number;
  mesmerLastReadout: string | null;

  // SweatShift
  sweatshiftPtoCount: number;
  sweatshiftLastExcuseIdx: number | null;

  // Liber Notes
  notesTab: 'ref' | 'margins' | 'journal';
  notesRefSection: 'atus' | 'sephiroth' | 'liberal';
  egyptianMythCursor: number;

  // 3-Card Pull
  tarotPullSeed: number;
  tarotPullHistory: TarotPullSavedEntry[];

  // AM 930 Radio
  pirateRadioCursor: number;
  amRadioFreqKhz: number;

  // Phone Call / Hint System (Professor Mark S. Com-Pleted & The Immaculate Lady)
  phoneCallView: 'contacts' | 'professor' | 'immaculate_hesitate';
  professorHintCount: number;
  immaculateExcuseIdx: number;

  // Cozy night tracking
  streetcarRidesTaken: number;
}

export function createInitialPhoneAppsState(): PhoneAppsState {
  const startBan = Math.floor(Math.random() * RABBIT_BANS.length);
  return {
    rabbitActiveBan: false,
    rabbitBanIdx: startBan,
    rabbitBansCollected: 0,
    rabbitRemovedPostIdx: Math.floor(Math.random() * RABBIT_REMOVED_POSTS.length),
    rabbitShowRemovedPost: false,
    rabbitLastAppealDenialIdx: null,
    rabbitBanHistory: [],

    finstergramTab: 'feed',
    finstergramIdx: Math.floor(Math.random() * FINSTERGRAM_POSTS.length),
    finsterVisibleCount: 6,
    finstergramFilter: 'none',
    finstergramLikedIds: new Set<string>(),

    yBarkOffset: Math.floor(Math.random() * Y_APP_BARKS.length),
    yBarkSeed: Math.floor(Math.random() * 10000),
    yVisibleCount: 6,
    yBarkFilter: 'all',
    yBarkLikedIds: new Set<string>(),
    yBarkMutedHandles: new Set<string>(),
    yBarkQuotedMap: new Map<string, number>(),

    geomancySeed: Math.floor(Math.random() * 4096) + 1,

    astralDriverIdx: 0,
    astralSurgeIdx: 0,
    astralCategory: 'sanctuaries',

    mesmerCalibrationCount: 0,
    mesmerLastReadout: null,

    sweatshiftPtoCount: 0,
    sweatshiftLastExcuseIdx: null,

    notesTab: 'ref',
    notesRefSection: 'atus',
    egyptianMythCursor: 0,

    tarotPullSeed: 0,
    tarotPullHistory: [],

    pirateRadioCursor: 0,
    amRadioFreqKhz: 930,

    phoneCallView: 'contacts',
    professorHintCount: 0,
    immaculateExcuseIdx: 0,

    streetcarRidesTaken: 0
  };
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ===== TORONNO NIGHT STAMP CARD (COZY ZERO-FAIL LOYALTY SYSTEM) =====
export interface NightStampReward {
  tier: number;
  stampsRequired: number;
  daydreamTitle: string;
  peppermintNote: string;
}

export const NIGHT_STAMP_REWARDS: readonly NightStampReward[] = [
  {
    tier: 1,
    stampsRequired: 3,
    daydreamTitle: 'Quiet Corner Regular',
    peppermintNote: 'Complimentary paper-wrapped peppermint and a sharpened cedar pencil tucked into your bag.'
  },
  {
    tier: 2,
    stampsRequired: 6,
    daydreamTitle: 'Preferred Midnight Browser',
    peppermintNote: 'Two extra peppermints and unspoken claim to the warm chair beside the cast-iron radiator.'
  },
  {
    tier: 3,
    stampsRequired: 9,
    daydreamTitle: 'Honorary Secondhand Shelf Sorter',
    peppermintNote: 'A small tin of mints and a handwritten note saying the kettle is always on for you after 2 AM.'
  },
  {
    tier: 4,
    stampsRequired: 12,
    daydreamTitle: 'Co-Conspirator of Quiet Pages',
    peppermintNote: 'A spare brass bookmark and a polite nod from every shopkeeper between Spadina and Parliament.'
  },
  {
    tier: 5,
    stampsRequired: 15,
    daydreamTitle: 'Future Proprietor in Good Standing',
    peppermintNote: 'An honorary key-ring tag labeled "Dillon’s Bookshop (Soon)" plus three loose peppermints.'
  }
] as const;

export function getNightStampCardInfo(totalPurchases: number): {
  stamps: number;
  inCurrentCard: number;
  unlockedRewards: NightStampReward[];
  latestReward: NightStampReward | null;
  nextReward: NightStampReward | null;
} {
  const stamps = Math.max(0, totalPurchases);
  const inCurrentCard = stamps > 0 && stamps % 3 === 0 ? 3 : stamps % 3;
  const unlockedRewards = NIGHT_STAMP_REWARDS.filter((r) => stamps >= r.stampsRequired);
  const latestReward = unlockedRewards.length > 0 ? unlockedRewards[unlockedRewards.length - 1] : null;
  const nextReward = NIGHT_STAMP_REWARDS.find((r) => stamps < r.stampsRequired) ?? null;
  return { stamps, inCurrentCard, unlockedRewards, latestReward, nextReward };
}

export function renderNightStampCardHtml(totalPurchases: number, compact = false): string {
  const info = getNightStampCardInfo(totalPurchases);
  const slots = [0, 1, 2].map((i) => {
    const filled = i < info.inCurrentCard;
    return `<span class="stamp-box ${filled ? 'filled' : ''}">${filled ? '✦' : '○'}</span>`;
  });
  return `
    <div class="night-stamp-card ${compact ? 'compact' : ''}">
      <div class="night-stamp-head">
        <span>🎟️ Toronno Night Stamp Card</span>
        <span class="night-stamp-count">${info.stamps} stamp${info.stamps === 1 ? '' : 's'}</span>
      </div>
      <div class="night-stamp-row">
        <div class="stamp-boxes">${slots.join('')}</div>
        <div class="night-stamp-meta">
          ${
            info.latestReward
              ? `<div class="night-stamp-title">Title: <strong>${esc(info.latestReward.daydreamTitle)}</strong></div>
                 <div class="night-stamp-note">${esc(info.latestReward.peppermintNote)}</div>`
              : `<div class="night-stamp-note">Buy books or organic produce around Toronno. Every 3 stamps earns a quiet daydream title and a complimentary peppermint note.</div>`
          }
          ${
            info.nextReward
              ? `<div class="night-stamp-next">${info.nextReward.stampsRequired - info.stamps} more until "${esc(info.nextReward.daydreamTitle)}"</div>`
              : `<div class="night-stamp-next">Full Night Regular honours collected.</div>`
          }
        </div>
      </div>
    </div>
  `;
}

// ===== SWEATSHIFT PTO REJECTION EXCUSES (22 OCCULT HR EXCUSES) =====
export const FOREMAN_MALACHI_PTO_EXCUSES: readonly string[] = [
  'Denied by Foreman Malachi: Paid Time Off is suspended while Saturn squares the cutting table.',
  'Denied by Foreman Malachi: You cannot take leave from a twelve-hour shift you have not technically started yet.',
  'Denied by Foreman Malachi: Our HR ledger shows 0.00 hours actually sewed this quarter, yielding 0.00 hours of accrued daylight.',
  'Denied by Foreman Malachi: PTO forms must be chalked onto black wool in Enochian and signed by an accredited bobbin.',
  'Denied by Foreman Malachi: Your request overlapped with the Mandatory Midnight Cloak Hemming Blitz.',
  'Denied by Foreman Malachi: HR classified "wandering Toronno looking for quiet bookshops" as unsanctioned personal growth.',
  'Denied by Foreman Malachi: Every time you ask for Friday off, three phantom wizards order extra-wide sleeves.',
  'Denied by Foreman Malachi: Leave requests are only approved on dates that do not appear on any lunar calendar.',
  'Denied by Foreman Malachi: We consulted the freight elevator oracle and it jammed on Floor 3, meaning No.',
  'Denied by Foreman Malachi: Your doctor’s note was written in pencil on a St. Lawrence Market receipt.',
  'Denied by Foreman Malachi: Company policy counts "staring at Lake Aleister fog" as unauthorized leisure.',
  'Denied by Foreman Malachi: You still owe Row Two 418 invisible stitches from last November.',
  'Denied by Foreman Malachi: Paid Time Off requires a backup hemmer who owns both a thimble and an astral double.',
  'Denied by Foreman Malachi: The break-room kettle vetoed your vacation during a Void-of-Course Moon.',
  'Denied by Foreman Malachi: Request rejected for insufficient dread in the "Reason for Absence" field.',
  'Denied by Foreman Malachi: Our garment union dissolved in 1904 and merged into a mild metaphysical sigh.',
  'Denied by Foreman Malachi: You already took an unapproved fourteen-minute break to pet a black cat on Spadina.',
  'Denied by Foreman Malachi: HR does not recognize "attaining Knowledge and Conversation of my Holy Guardian Angel" as bereavement or jury duty.',
  'Denied by Foreman Malachi: Your timecard is currently trapped inside Atu XV (The Devil) pending audit.',
  'Denied by Foreman Malachi: Approved in the Archetypal World of Atziluth, permanently rejected in the Material World of Assiah.',
  'Denied by Foreman Malachi: We checked the sewing floor and nobody has seen you near a needle since autumn, so technically you are already on leave.',
  'Denied by Foreman Malachi: Please resubmit after finishing 600 midnight velvet hoods and explaining what "Ewk" means.'
] as const;

const SWEATSHIFT_WEEKLY_LOG: readonly { day: string; assigned: string; sewed: string; note: string }[] = [
  { day: 'Mon', assigned: '12h', sewed: '0h', note: 'Walked past Spadina door, sighed, kept walking.' },
  { day: 'Tue', assigned: '12h', sewed: '0h', note: 'Looked at a brass thimble through window mist.' },
  { day: 'Wed', assigned: '12h', sewed: '0h', note: 'Spent 4 hours debating Crowley on a wet curb.' },
  { day: 'Thu', assigned: '12h', sewed: '0h', note: 'Sighed about imaginary overtime to a stray black cat.' },
  { day: 'Fri', assigned: '12h', sewed: '0h', note: 'Read 3 pages of Knee-Ache instead of clocking in.' }
] as const;

// ===== ASTRALUBER DRIVERS & SURGE JOKES =====
interface AstralDriver {
  name: string;
  rating: string;
  trips: number;
  vehicle: string;
  eta: string;
  bio: string;
}

export const ASTRAL_UBER_DRIVERS: readonly AstralDriver[] = [
  {
    name: 'Barnaby V.',
    rating: '4.93★',
    trips: 4180,
    vehicle: '1998 Obsidian Civic with beeswax air freshener',
    eta: '2 min',
    bio: 'Keeps a clean towel on the back seat for wet shrouds. Never talks during Saturn transits.'
  },
  {
    name: 'Mireille K.',
    rating: '5.00★',
    trips: 1904,
    vehicle: '2004 Burgundy Camry smelling of myrrh and dry cedar',
    eta: '1 min',
    bio: 'Knows every pothole between Bathurst and Parliament by its Hebrew letter.'
  },
  {
    name: 'Gideon P.',
    rating: '4.88★',
    trips: 3330,
    vehicle: '1993 Charcoal Crown Victoria with velvet dashboard',
    eta: '3 min',
    bio: 'Plays low cello tapes at 18% volume. Will pause at Queen West if you spot a black cat.'
  },
  {
    name: 'Soraia N.',
    rating: '4.97★',
    trips: 2718,
    vehicle: '2011 Matte-Black Prius running on moonlight and anxiety',
    eta: '2 min',
    bio: 'Complimentary peppermints in the cupholder. Zero small talk about crypto or real estate.'
  },
  {
    name: 'Oswald H.',
    rating: '4.91★',
    trips: 6660,
    vehicle: '1989 Slate Volvo 240 with brass compass on the mirror',
    eta: '4 min',
    bio: 'Heater works immediately. Claims he once drove Franz Mesmer-Eyes down Spadina in heavy fog.'
  },
  {
    name: 'Nadia B.',
    rating: '4.99★',
    trips: 5120,
    vehicle: '2016 Deep-Plum Hatchback with rainproof trunk mat',
    eta: '1 min',
    bio: 'Carries spare paperbacks in the glovebox in case a streetcar blocks King Street.'
  }
] as const;

export const ASTRAL_SURGE_JOKES: readonly { label: string; mult: string }[] = [
  { label: 'Mercury Retrograde Surge', mult: '1.93x' },
  { label: 'Lake Aleister Mist Surcharge', mult: '1.41x' },
  { label: 'Saturn Return Peak Demand', mult: '2.18x' },
  { label: 'Void-of-Course Flat Rate', mult: '0.93x' },
  { label: 'Three Streetcars Bundled Bonus', mult: '1.66x' },
  { label: '3:33 AM Owl-Hour Discount', mult: '1.00x' }
] as const;

export interface AstralUberDestination {
  id: string;
  label: string;
  subtitle: string;
  icon: string;
  x: number;
  z: number;
  costCad: number;
}

export const ASTRAL_UBER_DESTINATIONS: readonly AstralUberDestination[] = [
  {
    id: 'queens_pentacle_park',
    label: "Queen's Pentacle Park",
    subtitle: 'Tree of Life Ceremonial Oval · Univers-Aethyr',
    icon: '🌳',
    x: TREE_OF_LIFE_POS.x,
    z: TREE_OF_LIFE_POS.z + 10,
    costCad: 15
  },
  {
    id: 'lake_aleister_pier',
    label: 'Lake Aleister Pier',
    subtitle: 'Toronno Isles Ferry Esplanade & Dark Water',
    icon: '⛵',
    x: -14,
    z: 120,
    costCad: 18
  },
  {
    id: 'spad_aina_bookshop_row',
    label: 'Spad-Aina & Bookshop Row',
    subtitle: "Dillon's Storefront, Garment Loft & Bookshops",
    icon: '📚',
    x: -56,
    z: 62,
    costCad: 15
  },
  {
    id: 'citadel_plaza',
    label: 'The Citadel Plaza',
    subtitle: '113th Aethyr Needle · Astral Front Street',
    icon: '🗼',
    x: -34,
    z: 74,
    costCad: 16
  },
  {
    id: 'kensington_market',
    label: 'Kensington Market',
    subtitle: 'Kensing-Tome Wax Bazaar & Organic Produce',
    icon: '🕯️',
    x: -56,
    z: -12,
    costCad: 18
  },
  {
    id: 'forest_hill_north',
    label: 'Forest Hill North',
    subtitle: 'Forest Seal Ravensgate & Northern Ridge',
    icon: '🦉',
    x: -168,
    z: -196,
    costCad: 22
  },
  {
    id: 'scarborough_bluffs_east',
    label: 'Scarborough Bluffs East',
    subtitle: 'Scarab-Borough Chalk Cliffs Overlook',
    icon: '🌙',
    x: 294,
    z: -116,
    costCad: 24
  }
] as const;

// ===== GEOMANCER 16-FIGURE SHIELD CHART ENGINE =====
type GeoRow = 1 | 2;
type GeoRows = [GeoRow, GeoRow, GeoRow, GeoRow];

function combineGeoFigures(a: GeoRows, b: GeoRows): GeoRows {
  return [
    ((a[0] + b[0]) % 2 === 1 ? 1 : 2) as GeoRow,
    ((a[1] + b[1]) % 2 === 1 ? 1 : 2) as GeoRow,
    ((a[2] + b[2]) % 2 === 1 ? 1 : 2) as GeoRow,
    ((a[3] + b[3]) % 2 === 1 ? 1 : 2) as GeoRow
  ];
}

function findGeomanticFigure(rows: GeoRows): GeomanticFigure {
  return (
    GEOMANTIC_FIGURES.find(
      (f) => f.rows[0] === rows[0] && f.rows[1] === rows[1] && f.rows[2] === rows[2] && f.rows[3] === rows[3]
    ) ?? GEOMANTIC_FIGURES[0]
  );
}

interface ShieldChart {
  mothers: [GeomanticFigure, GeomanticFigure, GeomanticFigure, GeomanticFigure];
  daughters: [GeomanticFigure, GeomanticFigure, GeomanticFigure, GeomanticFigure];
  nieces: [GeomanticFigure, GeomanticFigure, GeomanticFigure, GeomanticFigure];
  rightWitness: GeomanticFigure;
  leftWitness: GeomanticFigure;
  judge: GeomanticFigure;
}

function generateShieldChart(seed: number): ShieldChart {
  let s = (Math.floor(seed) >>> 0) || 93;
  const nextIdx = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s % GEOMANTIC_FIGURES.length;
  };
  const m1 = GEOMANTIC_FIGURES[nextIdx()];
  const m2 = GEOMANTIC_FIGURES[nextIdx()];
  const m3 = GEOMANTIC_FIGURES[nextIdx()];
  const m4 = GEOMANTIC_FIGURES[nextIdx()];

  const d1 = findGeomanticFigure([m1.rows[0], m2.rows[0], m3.rows[0], m4.rows[0]]);
  const d2 = findGeomanticFigure([m1.rows[1], m2.rows[1], m3.rows[1], m4.rows[1]]);
  const d3 = findGeomanticFigure([m1.rows[2], m2.rows[2], m3.rows[2], m4.rows[2]]);
  const d4 = findGeomanticFigure([m1.rows[3], m2.rows[3], m3.rows[3], m4.rows[3]]);

  const n1 = findGeomanticFigure(combineGeoFigures(m1.rows, m2.rows));
  const n2 = findGeomanticFigure(combineGeoFigures(m3.rows, m4.rows));
  const n3 = findGeomanticFigure(combineGeoFigures(d1.rows, d2.rows));
  const n4 = findGeomanticFigure(combineGeoFigures(d3.rows, d4.rows));

  const rightWitness = findGeomanticFigure(combineGeoFigures(n1.rows, n2.rows));
  const leftWitness = findGeomanticFigure(combineGeoFigures(n3.rows, n4.rows));
  const judge = findGeomanticFigure(combineGeoFigures(rightWitness.rows, leftWitness.rows));

  return {
    mothers: [m1, m2, m3, m4],
    daughters: [d1, d2, d3, d4],
    nieces: [n1, n2, n3, n4],
    rightWitness,
    leftWitness,
    judge
  };
}

function renderMiniGeoDots(fig: GeomanticFigure): string {
  return `<div class="geo-mini-dots">${fig.rows
    .map((r) => `<div>${r === 1 ? '●' : '● ●'}</div>`)
    .join('')}</div>`;
}

function getDistrictGeomancyForecast(districtName: string, judge: GeomanticFigure): string {
  const lower = districtName.toLowerCase();
  if (lower.includes('spadina') || lower.includes('garment')) {
    return `${judge.name} over ${districtName}: Step wide around the sewing loft door and check the secondhand shelves instead.`;
  }
  if (lower.includes('kensington')) {
    return `${judge.name} over ${districtName}: Root vegetables look trustworthy tonight, though the raccoons have strong Saturnian focus.`;
  }
  if (lower.includes('queen')) {
    return `${judge.name} over ${districtName}: Expect one quiet bookshop lamp, two puddles, and at least one opinionated black cat.`;
  }
  if (lower.includes('bay') || lower.includes('financial')) {
    return `${judge.name} over ${districtName}: Tall stone towers look grander than their balance sheets. Keep walking south or west.`;
  }
  if (lower.includes('harbour') || lower.includes('lake') || lower.includes('water')) {
    return `${judge.name} over ${districtName}: Cold fog off Lake Aleister clears crowded footnotes fast. Keep your collar up.`;
  }
  if (lower.includes('distillery')) {
    return `${judge.name} over ${districtName}: Warm brick and furnace smoke favour steady craft over frantic errands.`;
  }
  return `${judge.name} over ${districtName}: Calm midnight footing. Follow glowing street relics and do not rush the rails.`;
}

// ===== LIBER NOTES SCHOLARLY REFERENCE DATA =====
const THOTH_ATU_QUICK_REF: readonly { atu: string; name: string; hebrew: string; val: number; astro: string; path: string }[] = [
  { atu: '0', name: 'The Fool', hebrew: 'Aleph (א)', val: 1, astro: 'Air', path: '11 (Kether to Chokmah)' },
  { atu: 'I', name: 'The Magus', hebrew: 'Beth (ב)', val: 2, astro: 'Mercury', path: '12 (Kether to Binah)' },
  { atu: 'II', name: 'The Priestess', hebrew: 'Gimel (ג)', val: 3, astro: 'Luna', path: '13 (Kether to Tiphareth)' },
  { atu: 'III', name: 'The Empress', hebrew: 'Daleth (ד)', val: 4, astro: 'Venus', path: '14 (Chokmah to Binah)' },
  { atu: 'IV', name: 'The Emperor', hebrew: 'Tzaddi (צ)', val: 90, astro: 'Aries', path: '15 (Chokmah to Tiphareth)' },
  { atu: 'V', name: 'The Hierophant', hebrew: 'Vau (ו)', val: 6, astro: 'Taurus', path: '16 (Chokmah to Chesed)' },
  { atu: 'VI', name: 'The Lovers', hebrew: 'Zain (ז)', val: 7, astro: 'Gemini', path: '17 (Binah to Tiphareth)' },
  { atu: 'VII', name: 'The Chariot', hebrew: 'Cheth (ח)', val: 8, astro: 'Cancer', path: '18 (Binah to Geburah)' },
  { atu: 'VIII', name: 'Adjustment', hebrew: 'Lamed (ל)', val: 30, astro: 'Libra', path: '22 (Geburah to Tiphareth)' },
  { atu: 'IX', name: 'The Hermit', hebrew: 'Yod (י)', val: 10, astro: 'Virgo', path: '20 (Chesed to Tiphareth)' },
  { atu: 'X', name: 'Fortune', hebrew: 'Kaph (כ)', val: 20, astro: 'Jupiter', path: '21 (Chesed to Netzach)' },
  { atu: 'XI', name: 'Lust', hebrew: 'Teth (ט)', val: 9, astro: 'Leo', path: '19 (Chesed to Geburah)' },
  { atu: 'XII', name: 'The Hanged Man', hebrew: 'Mem (מ)', val: 40, astro: 'Water', path: '23 (Geburah to Hod)' },
  { atu: 'XIII', name: 'Death', hebrew: 'Nun (נ)', val: 50, astro: 'Scorpio', path: '24 (Tiphareth to Netzach)' },
  { atu: 'XIV', name: 'Art', hebrew: 'Samekh (ס)', val: 60, astro: 'Sagittarius', path: '25 (Tiphareth to Yesod)' },
  { atu: 'XV', name: 'The Devil', hebrew: 'Ayin (ע)', val: 70, astro: 'Capricorn', path: '26 (Tiphareth to Hod)' },
  { atu: 'XVI', name: 'The Tower', hebrew: 'Peh (פ)', val: 80, astro: 'Mars', path: '27 (Netzach to Hod)' },
  { atu: 'XVII', name: 'The Star', hebrew: 'Heh (ה)', val: 5, astro: 'Aquarius', path: '28 (Netzach to Yesod)' },
  { atu: 'XVIII', name: 'The Moon', hebrew: 'Qoph (ק)', val: 100, astro: 'Pisces', path: '29 (Netzach to Malkuth)' },
  { atu: 'XIX', name: 'The Sun', hebrew: 'Resh (ר)', val: 200, astro: 'Sol', path: '30 (Hod to Yesod)' },
  { atu: 'XX', name: 'The Aeon', hebrew: 'Shin (ש)', val: 300, astro: 'Fire / Spirit', path: '31 (Hod to Malkuth)' },
  { atu: 'XXI', name: 'The Universe', hebrew: 'Tav (ת)', val: 400, astro: 'Saturn / Earth', path: '32 (Yesod to Malkuth)' }
] as const;

const LIBER_AL_CITATIONS: readonly { ref: string; quote: string; dillonMargin: string }[] = [
  {
    ref: 'Liber AL I:3',
    quote: 'Every man and every woman is a star.',
    dillonMargin: 'Even a tired man with damp cuffs standing on Spadina at 3:33 AM.'
  },
  {
    ref: 'Liber AL I:40',
    quote: 'Do what thou wilt shall be the whole of the Law.',
    dillonMargin: 'Not random whim; exact orbit, like a streetcar staying cleanly on its own rail.'
  },
  {
    ref: 'Liber AL I:44',
    quote: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
    dillonMargin: 'Check this line whenever I start stressing over rent math for my imaginary bookshop.'
  },
  {
    ref: 'Liber AL I:57',
    quote: 'Love is the law, love under will. (Also I:57 grounds the Heh / Tzaddi exchange of Star and Emperor in The Book of Thoth.)',
    dillonMargin: 'The one point nobody at the Thelema Gathering ever lets me finish explaining.'
  },
  {
    ref: 'Liber AL II:8',
    quote: 'Who worshipped Heru-pa-kraath have worshipped me; ill, for I am the worshipper.',
    dillonMargin: 'Harpocrates holds his finger to his lips; stillness is active, not drowsy.'
  },
  {
    ref: 'Liber AL III:1',
    quote: 'Abrahadabra; the reward of Ra Hoor Khut.',
    dillonMargin: 'Sums to 418: the 5 of the Pentagram united with the 6 of the Hexagram.'
  }
] as const;

const DILLON_HANDWRITTEN_MARGINS: readonly string[] = [
  'Check again: Liber 777 Column XV puts Tav on Path 32 (Malkuth to Yesod). Walk starts at the bottom.',
  'Note for future shop: put a brass bell on the front door and a pencil cup by the register.',
  'Never argue with r/zen moderators after midnight. Their bots reply faster than light.',
  'Organic leeks and parsnips beat raw poultry every single night (sell poultry for cash, buy greens).',
  'Was Crowley a hypnotist? Still open. Keep both sides in pencil until further notice.'
] as const;

// ===== COMPASS BEARING HELPER FOR MESMERMETER =====
function getCompassBearing(dx: number, dz: number): { cardinal: string; deg: number } {
  // In Toronno world coords: -Z is North, +Z is South, +X is East, -X is West.
  const rad = Math.atan2(dx, -dz);
  const deg = (Math.round((rad * 180) / Math.PI) + 360) % 360;
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const cardinal = dirs[Math.round(deg / 45) % 8];
  return { cardinal, deg };
}

export const MESMER_CALIBRATION_NOTES: readonly string[] = [
  'Iron rod tuned to 93.4 Hz. Ambient poultry interference trimmed to 11%.',
  'Baquet polarity reversed cleanly. Harbour mist conductivity holding steady at 84%.',
  'Copper filings aligned with Queen’s Park. Stray 501 streetcar hum filtered out.',
  'Zero-point equilibrium verified. Needle drift within 0.4 degrees of Lake Aleister.',
  'Magnetic fluid viscosity nominal. Remind Franz Mesmer-Eyes to dry his cuffs.'
] as const;

// ===== AM 930 HARMONIC INTERFERENCE SNIPPETS =====
const AM_STATIC_SNIPPETS: Record<number, string> = {
  920: '920 kHz (faint bleed): "...weather buoy 4 reports dark glass off Lake Aleister and zero barges..."',
  925: '925 kHz (hum): Soft 60Hz buzz sounding oddly like a sewing treadle on Spadina.',
  935: '935 kHz (drift): "...repeating: exact change only on the 501 after 3 AM, no beeswax..."',
  940: '940 kHz (static): Distant night piano note fading under rain.'
};

const IMMACULATE_LADY_CALL_EXCUSES: string[] = [
  'Not right now. My voice sounds like wet gravel from breathing Lake Aleister fog all night.',
  'Wait. What if she is halfway through a quiet mug of chamomile tea and my ringtone ruins the stillness?',
  'Hold on. I have not practiced a normal, non-occult sentence since Tuesday. I would accidentally open with "93."',
  'Better wait ten minutes. My left sleeve still smells faintly of damp flagstones and questionable alleyway incense.',
  'No, not yet. My thumb is hovering perilously close to Speakerphone and the entire streetcar stop would hear.',
  'Give me one more block. If I call while walking I will sound out of breath, and if I stop I will overthink every syllable.',
  'Actually, let me bind just one more Arcana first so I have something mildly impressive to report besides buying turnips.',
  'Wait. What if it goes to voicemail and I panic and leave a forty-second apology about the humidity?',
  'Not this minute. My battery is at a superstitious percentage and I refuse to tempt Mercury retrograde on a phone call.',
  'Hold off. I should probably figure out whether I am actually Aleister Crowley or just an under-slept acolyte before dialing her.',
  'Too late in the night... or too early in the morning. Either way, calling right now feels brazen. I will walk past the bench instead.',
  'No, no. Let me compose a calm three-word greeting in my head first. "Hello, lovely evening." Wait, that sounds like a Victorian ghost. Later.'
];

function cardinalDirectionFrom(dx: number, dz: number): string {
  const dirs: string[] = [];
  if (dz < -6) dirs.push('north');
  else if (dz > 6) dirs.push('south');
  if (dx < -6) dirs.push('west');
  else if (dx > 6) dirs.push('east');
  return dirs.length > 0 ? dirs.join('-') : 'right nearby';
}

function renderPhoneCallApp(store: GameStore, ps: PhoneAppsState): string {
  const s = store.state;
  if (ps.phoneCallView === 'professor') {
    const dest = store.getCurrentMajorStepDestination();
    const majorCount = store.getMajorCollectedCount();
    const px = s.playerX;
    const pz = s.playerZ;
    let headline = '';
    let guidance = '';
    let checklist = '';
    let quickTargetX: number | null = null;
    let quickTargetZ: number | null = null;
    let quickLabel = '';

    if (s.phase === 'modern_toronto') {
      headline = 'The Great Work Is Complete!';
      guidance =
        'Ah, Dillon, my boy! Sunlit Toronno is yours. Stroll the bright avenues, visit your bookshop, read every volume in your Grimoire, or chase down any remaining secret quests with the locals.';
    } else if (s.phase === 'burning_finale' || store.getTotalCollectedCount() >= 78) {
      const pierX = -36;
      const pierZ = 132;
      const distPier = Math.round(Math.hypot(pierX - px, pierZ - pz));
      const dirPier = cardinalDirectionFrom(pierX - px, pierZ - pz);
      headline = 'All 78 Arcana Bound: Carry Them to Lake Aleister Pier';
      guidance =
        'Ah, Dillon, my boy! Every last Major and Minor Arcana is in your coat. Walk down to Lake Aleister Pier and decide for yourself whether to scatter all seventy-eight cards into the dark water.';
      if (!s.currentBuildingId) {
        quickTargetX = pierX;
        quickTargetZ = pierZ;
        quickLabel = `Lake Aleister Pier (${distPier}m ${dirPier})`;
      }
    } else if (dest) {
      const card = dest.card;
      const bld =
        card.quest.locationType === 'building'
          ? BUILDINGS.find((b) => b.id === card.quest.locationId) ?? null
          : null;
      const targetPos = bld ? getBuildingDoorPosition(bld) : { x: card.quest.x, z: card.quest.z };
      const distM = Math.round(Math.hypot(targetPos.x - px, targetPos.z - pz));
      const dir = cardinalDirectionFrom(targetPos.x - px, targetPos.z - pz);
      const isCitadelStep = card.quest.locationId === 'citadel';
      const insideRightNow = bld && s.currentBuildingId === bld.id;
      const aspectGaps: string[] = [];
      const curAspects = store.getPlayerAspects();
      for (const [asp, need] of Object.entries(card.quest.requiredAspects ?? {}) as [keyof typeof curAspects, number][]) {
        const have = curAspects[asp] ?? 0;
        if (have < need) {
          aspectGaps.push(`${asp.toUpperCase()} ${have}/${need}`);
        }
      }
      const missingItems = (card.quest.requiredItemIds ?? [])
        .filter((id) => (s.inventory[id] ?? 0) <= 0)
        .map((id) => store.itemMap.get(id)?.name ?? id);
      const curChicken = Number.isFinite(s.chickenCount) ? Math.max(0, Math.floor(s.chickenCount)) : 0;
      const needChicken = Math.max(0, Math.floor(card.quest.chickenCost ?? 0));
      const missingChicken = Math.max(0, needChicken - curChicken);

      headline = `Next Main Step (${dest.stepNumber}/22): ${card.romanOrRank} ${card.title}`;
      if (insideRightNow) {
        guidance = `Mmh-hrmm! You are already inside ${dest.locationName}! Speak directly with ${dest.keeperName} here and ask about ${card.romanOrRank}: ${card.title}.`;
      } else if (isCitadelStep && !store.isCitadelUnlocked()) {
        guidance = 'The Citadel doors stay sealed until you finish the earlier Major Arcana steps. Follow the order XXI down to I first!';
      } else {
        guidance = `Head ${distM}m ${dir} to ${dest.locationName}${bld ? ' (click the glowing arcana circle or the building nameplate)' : ''}, and speak with ${dest.keeperName} about ${card.romanOrRank}: ${card.title}.`;
      }
      if (aspectGaps.length > 0 || missingItems.length > 0 || missingChicken > 0) {
        const parts: string[] = [];
        if (aspectGaps.length > 0) parts.push(`Build ${aspectGaps.join(', ')} via street relics, books, or sanctuary altars.`);
        if (missingItems.length > 0) parts.push(`Pick up or barter for: ${missingItems.join(', ')}.`);
        if (missingChicken > 0) parts.push(`Carry ${missingChicken} more poultry (pick up on streets, sweatshop shift, or Midnight Poultry Errand).`);
        checklist = parts.join(' ');
      } else {
        checklist = `Your occult aspects are ready right now! Walk over and claim ${card.romanOrRank} ${card.title}.`;
      }
      quickTargetX = targetPos.x;
      quickTargetZ = targetPos.z;
      quickLabel = dest.locationName;
    } else {
      const distTree = Math.round(Math.hypot(TREE_OF_LIFE_POS.x - px, TREE_OF_LIFE_POS.z - pz));
      const dirTree = cardinalDirectionFrom(TREE_OF_LIFE_POS.x - px, TREE_OF_LIFE_POS.z - pz);
      headline = majorCount >= 22 ? 'All 22 Major Arcana Bound!' : 'Explore Toronno!';
      guidance = `Walk ${distTree}m ${dirTree} to the awakened Tree of Life in Queen's Pentacle Park to witness the culmination, or keep collecting Minor Arcana and secret quests across the wards.`;
      quickTargetX = TREE_OF_LIFE_POS.x;
      quickTargetZ = TREE_OF_LIFE_POS.z;
      quickLabel = "Queen's Pentacle Park (Tree of Life)";
    }

    const gibberishIntros = [
      '"Hrmm-bwa-bwa-bwa! Ah, Dillon! Listen closely..."',
      '"Mrr-phlm-blub-blub! Yes, yes, my charts are crystal clear..."',
      '"Brr-mmph-taka-taka! Splendid timing, my lad..."'
    ];
    const introLine = gibberishIntros[ps.professorHintCount % gibberishIntros.length];

    return `
      <div style="display:flex;flex-direction:column;gap:9px">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:10px;background:linear-gradient(135deg,rgba(37,153,86,0.28),rgba(14,46,28,0.65));border:1px solid rgba(92,224,146,0.45)">
          <div>
            <div style="font-size:0.86rem;font-weight:700;color:#b8f7cf">📞 Professor Mark S. Com-Pleted</div>
            <div style="font-size:0.72rem;color:#8ad8aa">Connected · Academic Hint Line</div>
          </div>
          <span style="font-size:0.7rem;padding:2px 7px;border-radius:99px;background:rgba(92,224,146,0.22);color:#caffdf">LIVE</span>
        </div>

        <div class="disbar-msg" data-phone-voicemail-box style="border-left-color:#5ce092;background:rgba(20,54,36,0.42);padding:10px 12px">
          <div style="font-size:0.74rem;color:#9de8bc;font-style:italic;margin-bottom:6px">🎙️ Voice Message · ${esc(introLine)}</div>
          <div style="font-size:0.86rem;font-weight:700;color:#f5d88a;margin-bottom:5px">${esc(headline)}</div>
          <div data-phone-voicemail-text style="font-size:0.84rem;line-height:1.5;color:#eef6f0">${esc(guidance)}</div>
          ${
            checklist
              ? `<div data-phone-voicemail-prep style="margin-top:8px;padding-top:7px;border-top:1px solid rgba(92,224,146,0.24);font-size:0.79rem;line-height:1.45;color:#c9f0d8"><strong>Preparation:</strong> ${esc(checklist)}</div>`
              : ''
          }
        </div>

        ${
          quickTargetX !== null && quickTargetZ !== null && !s.currentBuildingId
            ? `<button class="disbar-reply-btn" style="width:100%;border-color:rgba(92,224,146,0.55);background:rgba(37,153,86,0.26);color:#d8ffea;font-size:0.82rem" data-action="phone-hint-walk" data-x="${quickTargetX}" data-z="${quickTargetZ}" data-label="${esc(quickLabel)}">🧭 Walk Toward ${esc(quickLabel)}</button>`
            : ''
        }

        <div style="display:flex;gap:6px">
          <button class="disbar-reply-btn" style="flex:1;font-size:0.8rem" data-action="call-professor">🔊 Ask Again</button>
          <button class="disbar-reply-btn" style="flex:1;font-size:0.8rem" data-action="phone-call-back">← Contacts</button>
        </div>
      </div>
    `;
  }

  if (ps.phoneCallView === 'immaculate_hesitate') {
    const idx = Math.abs(ps.immaculateExcuseIdx) % IMMACULATE_LADY_CALL_EXCUSES.length;
    const excuse = IMMACULATE_LADY_CALL_EXCUSES[idx];
    return `
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="text-align:center;padding:12px 10px;border-radius:10px;background:linear-gradient(145deg,rgba(156,36,68,0.26),rgba(28,12,24,0.72));border:1px solid rgba(242,130,162,0.42)">
          <div style="font-size:1.55rem;margin-bottom:4px">❤️</div>
          <div style="font-size:0.9rem;font-weight:700;color:#ffd6e2">The Immaculate Lady ❤️</div>
          <div style="font-size:0.73rem;color:#e6a8bc;margin-top:2px">Thumb hovered... did not dial</div>
        </div>

        <div class="disbar-msg" style="border-left-color:#e67a9a;background:rgba(62,18,34,0.42);padding:11px 12px">
          <div style="font-size:0.74rem;color:#f5adc2;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.05em">Dillon hesitates (${idx + 1}/${IMMACULATE_LADY_CALL_EXCUSES.length})</div>
          <div style="font-size:0.86rem;line-height:1.52;color:#fff0f4;font-style:italic">"${esc(excuse)}"</div>
        </div>

        <button class="disbar-reply-btn" style="width:100%;border-color:rgba(242,130,162,0.5);background:rgba(156,36,68,0.24);color:#ffe0ea;font-size:0.82rem" data-action="call-immaculate-lady">💭 Try Working Up the Nerve Again...</button>
        <button class="disbar-reply-btn" style="width:100%;font-size:0.8rem" data-action="phone-call-back">← Back to Contacts</button>
      </div>
    `;
  }

  return `
    <div style="display:flex;flex-direction:column;gap:10px">
      <div style="font-size:0.76rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em;padding:2px 2px 0">Contacts (2)</div>

      <button class="disbar-reply-btn" style="width:100%;text-align:left;padding:12px;border-radius:10px;border:1px solid rgba(92,224,146,0.45);background:linear-gradient(135deg,rgba(26,78,48,0.42),rgba(14,28,22,0.72));display:flex;align-items:center;justify-content:space-between;gap:10px" data-action="call-professor">
        <div>
          <div style="font-size:0.88rem;font-weight:700;color:#c9f7da">Professor Mark S. Com-Pleted</div>
          <div style="font-size:0.74rem;color:#93d9ae;margin-top:2px">Call for a clear hint on where to go next</div>
        </div>
        <span style="font-size:1.25rem;flex-shrink:0">📞</span>
      </button>

      <button class="disbar-reply-btn" style="width:100%;text-align:left;padding:12px;border-radius:10px;border:1px solid rgba(242,130,162,0.45);background:linear-gradient(135deg,rgba(104,24,48,0.38),rgba(24,12,20,0.72));display:flex;align-items:center;justify-content:space-between;gap:10px" data-action="call-immaculate-lady">
        <div>
          <div style="font-size:0.88rem;font-weight:700;color:#ffd9e5">The Immaculate Lady ❤️</div>
          <div style="font-size:0.74rem;color:#e8a8bc;margin-top:2px">Speed dial #2</div>
        </div>
        <span style="font-size:1.25rem;flex-shrink:0">📞</span>
      </button>

      <div style="font-size:0.73rem;color:var(--text-muted);text-align:center;padding-top:4px;line-height:1.45">
        Only two contacts saved. Everyone else in Toronno uses Disbar or payphones.
      </div>
    </div>
  `;
}

// ===== MAIN PHONE APP SCREEN RENDERER =====
export function renderExtendedPhoneAppScreen(
  app: Exclude<PhoneApp, 'home' | 'disbar'>,
  store: GameStore,
  ps: PhoneAppsState
): string {
  const s = store.state;

  if (app === 'phone_call') {
    return renderPhoneCallApp(store, ps);
  }

  // 1. RABBIT (r/zen BAN APP — starts calm, first ban arrives on open, deleting it restores peace until next open!)
  if (app === 'rabbit') {
    const ban = RABBIT_BANS[ps.rabbitBanIdx % RABBIT_BANS.length];
    const removedPost = RABBIT_REMOVED_POSTS[ps.rabbitRemovedPostIdx % RABBIT_REMOVED_POSTS.length];
    const appealDenial =
      ps.rabbitLastAppealDenialIdx !== null
        ? RABBIT_APPEAL_DENIALS[ps.rabbitLastAppealDenialIdx % RABBIT_APPEAL_DENIALS.length]
        : null;
    const recentHistory = ps.rabbitBanHistory
      .slice(-5)
      .reverse()
      .map((idx) => RABBIT_BANS[idx % RABBIT_BANS.length]);

    return `
      <div class="rabbit-header-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <span class="rabbit-snoo">🐇</span>
          <div>
            <div style="font-weight:700;font-size:0.86rem;color:#fff4ea">r/zen <span style="opacity:0.65;font-weight:400">| Rabbit</span></div>
            <div style="font-size:0.68rem;color:${ps.rabbitActiveBan ? '#ffb999' : '#9ee6b8'}">${
              ps.rabbitActiveBan ? '42.1k lurking | 0 approved posters' : '42.1k lurking | Member in good standing'
            }</div>
          </div>
        </div>
        <span class="rabbit-counter-pill" title="Contradictory r/zen bans collected tonight">Bans: ${ps.rabbitBansCollected}</span>
      </div>

      ${
        ps.rabbitActiveBan
          ? `
        <div class="rabbit-ban-banner" data-ban-seq="${ps.rabbitBansCollected}">
          <div class="rabbit-ban-title rabbit-ban-step" data-step="0">⛔ PERMANENTLY BANNED FROM r/zen</div>
          <div class="rabbit-ban-meta rabbit-ban-step" data-step="1">
            <span>Mod: <strong>${esc(ban.modName)}</strong></span>
            <span>Duration: <strong>${esc(ban.banDuration)}</strong></span>
          </div>
          <div class="rabbit-rule-chip rabbit-ban-step" data-step="2">Code of Misconduct | ${esc(ban.ruleCode)}: ${esc(ban.ruleTitle)}</div>
          <div class="rabbit-ban-body rabbit-ban-step" data-step="3">${esc(ban.reason)}</div>
        </div>

        <button class="rabbit-btn-delete" data-action="rabbit-delete-ban">🗑️ Delete Ban Message</button>

        ${
          appealDenial
            ? `
          <div class="rabbit-appeal-box rabbit-ban-step" data-step="4">
            <div style="display:flex;justify-content:space-between;font-size:0.7rem;color:#ffb4a8;margin-bottom:3px">
              <strong>⚡ Auto-Appeal Verdict (${esc(appealDenial.latency)})</strong>
              <span>${esc(appealDenial.modName)}</span>
            </div>
            <div style="font-size:0.78rem;line-height:1.42;color:#ffece8">${esc(appealDenial.verdict)}</div>
          </div>
        `
            : ''
        }

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
          <button class="rabbit-btn-appeal" data-action="rabbit-appeal">📩 Submit Polite Appeal</button>
          <button class="rabbit-btn-secondary" data-action="rabbit-check-status">🔍 Check Ban Status</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
          <button class="rabbit-btn-secondary" data-action="rabbit-toggle-post">${ps.rabbitShowRemovedPost ? '🙈 Hide Removed Post' : '📄 View Removed Post'}</button>
          <button class="rabbit-btn-secondary" data-action="rabbit-refresh">↻ Refresh r/zen</button>
        </div>

        ${
          ps.rabbitShowRemovedPost
            ? `
          <div class="rabbit-removed-post">
            <div style="display:flex;justify-content:space-between;font-size:0.69rem;color:#a9a2bc;margin-bottom:4px">
              <span>Posted by u/dillon_spadina at ${esc(removedPost.postedAt)}</span>
              <span style="color:#ff8a7a">0 pts</span>
            </div>
            <div style="font-weight:700;font-size:0.82rem;color:#f5ebd8;margin-bottom:3px">${esc(removedPost.title)}</div>
            <div style="font-size:0.78rem;color:#dad4e8;line-height:1.42">${esc(removedPost.body)}</div>
            <div style="margin-top:5px;font-size:0.69rem;color:#ff9e80">[removed by r/zen automod in ${esc(removedPost.removalSpeed)}]</div>
          </div>
        `
            : ''
        }
      `
          : `
        <div class="rabbit-clear-banner">
          <div style="font-weight:700;font-size:0.82rem;color:#a8f0c0;margin-bottom:4px">✓ All Clear on r/zen</div>
          <div style="font-size:0.79rem;line-height:1.46;color:#e6f7ec">
            Ban notice deleted. Your account is fine again. You can browse r/zen peacefully until the next time you open Rabbit.
          </div>
        </div>
        <div class="disbar-msg" style="border-left-color:#5ea878;margin-bottom:6px">
          <div style="font-size:0.72rem;color:#9ee6b8;margin-bottom:2px">Pinned by r/zen Moderators</div>
          <div class="disbar-text" style="font-size:0.79rem">Daily reminder: a teacup is a teacup. Please refrain from comparing teacups to the Qabalistic Tree of Life.</div>
        </div>
        <div class="disbar-msg" style="border-left-color:#7c859e;margin-bottom:8px">
          <div style="font-size:0.72rem;color:#b8b2cf;margin-bottom:2px">u/quiet_kettle | 2h ago</div>
          <div class="disbar-text" style="font-size:0.79rem">Wash your bowl. Then step outside and check if the streetcar is coming.</div>
        </div>
        <button class="rabbit-btn-secondary" style="width:100%;margin-bottom:8px" data-action="rabbit-refresh">↻ Refresh Feed</button>
      `
      }

      <details class="lore-disclosure" style="border-color:rgba(255,107,61,0.35)">
        <summary style="font-size:0.75rem;color:#ffb496">📋 Tonight’s Contradictory Ban Log (${ps.rabbitBansCollected} of ${RABBIT_BANS.length})</summary>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">
          ${
            recentHistory.length === 0
              ? `<div style="font-size:0.74rem;color:var(--text-muted)">No bans logged yet.</div>`
              : recentHistory
                  .map(
                    (h) => `
                  <div style="font-size:0.73rem;padding:5px 7px;border-radius:4px;background:rgba(0,0,0,0.3);border-left:2px solid #ff6b3d">
                    <strong style="color:#ffd0b8">${esc(h.ruleCode)} (${esc(h.ruleTitle)}):</strong> ${esc(h.reason)}
                  </div>
                `
                  )
                  .join('')
          }
        </div>
      </details>
    `;
  }

  // 2. FINSTERGRAM (42 BLACK CATS + MOOD FILTERS + SPOTTED ALBUM)
  if (app === 'finstergram') {
    const spotted = s.spottedCats ?? [];
    const fedCount = spotted.filter((c) => c.fed).length;
    const filterBar = `
      <div class="fg-filter-row">
        ${FINSTERGRAM_FILTERS.map(
          (f) => `
          <button class="phone-app-tab ${ps.finstergramFilter === f.id ? 'active' : ''}" style="font-size:0.68rem;padding:3px 7px" data-action="fg-filter" data-filter="${f.id}">
            ${esc(f.label)}
          </button>
        `
        ).join('')}
      </div>
    `;
    const tabBar = `
      <div style="display:flex;gap:5px;margin-bottom:6px">
        <button class="phone-app-tab ${ps.finstergramTab === 'feed' ? 'active' : ''}" data-action="fg-tab" data-tab="feed">Feed</button>
        <button class="phone-app-tab ${ps.finstergramTab === 'spotted' ? 'active' : ''}" data-action="fg-tab" data-tab="spotted">Spotted Tonight (${spotted.length})</button>
      </div>
    `;

    if (ps.finstergramTab === 'spotted') {
      return `
        ${tabBar}
        ${filterBar}
        <div class="disbar-msg" style="border-left-color:#c96d98;margin-bottom:8px;padding:7px 10px">
          <div style="font-size:0.75rem;color:#f5d5e6">
            Midnight Street-Cat Album: <strong>${spotted.length}</strong> photographed | <strong>${fedCount}</strong> fed poultry scraps
          </div>
        </div>
        ${
          spotted.length === 0
            ? `<div class="disbar-msg"><div class="disbar-text">No street cats photographed yet. Click any black cat on the street to name it, feed it, and snap a photo for your album.</div></div>`
            : spotted
                .map(
                  (c, idx) => `
                <div class="disbar-msg" style="border-left-color:#9c2758;margin-bottom:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <strong style="color:#f5d5e6">🐈‍⬛ ${esc(c.name)}</strong>
                    <span style="font-size:0.72rem;color:var(--gold)">${c.fed ? '🍗 Fed & Purring' : '📸 Spotted'}</span>
                  </div>
                  <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:4px">${esc(c.locationLabel)}</div>
                  <div style="margin-bottom:6px">${renderFinstergramCatSVG(FINSTERGRAM_POSTS[idx % FINSTERGRAM_POSTS.length], ps.finstergramFilter)}</div>
                  <div class="disbar-text" style="font-size:0.8rem">${esc(c.caption)}</div>
                </div>
              `
                )
                .join('')
        }
      `;
    }

    const visibleCount = Math.max(6, Math.floor(ps.finsterVisibleCount || 6));
    const finsterLoopBadges = ['Live Nocturne', 'Purring Nearby', 'Spotted Again', 'Alley Encore', 'Midnight Re-Purr'];
    const feedCardsHtml: string[] = [];
    for (let i = 0; i < visibleCount; i++) {
      const rawIndex = ps.finstergramIdx + i;
      const poolIdx = ((rawIndex % FINSTERGRAM_POSTS.length) + FINSTERGRAM_POSTS.length) % FINSTERGRAM_POSTS.length;
      const cycle = Math.floor(i / FINSTERGRAM_POSTS.length);
      const post = FINSTERGRAM_POSTS[poolIdx];
      const liked = ps.finstergramLikedIds.has(post.id);
      const likeCount = post.likes + cycle * 7 + (liked ? 1 : 0);
      const freshTime =
        cycle === 0
          ? post.postedAgo
          : `${((i * 5 + cycle * 11) % 54) + 2}m ago · ${finsterLoopBadges[(i + cycle) % finsterLoopBadges.length]}`;
      feedCardsHtml.push(`
        <article class="disbar-msg" style="border-left-color:#9c2758;margin-bottom:0;background:rgba(20,11,26,0.92)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;gap:6px">
            <div>
              <div style="font-size:0.84rem;font-weight:600;color:#f5d5e6">${esc(post.handle)}</div>
              <div style="font-size:0.71rem;color:var(--text-muted)">${esc(post.location)} · ${esc(freshTime)}</div>
            </div>
            <span style="font-size:0.69rem;color:#c9a35d;flex-shrink:0">#${i + 1}</span>
          </div>
          <div style="margin-bottom:6px">${renderFinstergramCatSVG(post, ps.finstergramFilter)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:4px 0 6px">
            <button class="btn-secondary" style="font-size:0.75rem;padding:4px 9px;border-color:${liked ? '#e85d75' : 'var(--border-gold)'}" data-action="finstergram-like" data-post="${esc(post.id)}">
              ${liked ? '♥' : '♡'} ${likeCount}
            </button>
            <span style="font-size:0.69rem;color:#d6a7c2">${cycle === 0 ? '🐈‍⬛ Fresh Cat' : `🐈‍⬛ Encore #${cycle + 1}`}</span>
          </div>
          <div class="disbar-text" style="font-size:0.81rem;line-height:1.45">
            <strong>${esc(post.handle)}</strong> ${esc(post.caption)}
          </div>
          <div style="font-size:0.72rem;color:#c9a3d6;margin-top:4px">${esc(post.hashtags)}</div>
          <details class="lore-disclosure" style="margin-top:5px">
            <summary style="font-size:0.74rem">💬 1 comment (${esc(post.topCommentAuthor)})</summary>
            <div style="font-size:0.77rem;line-height:1.44;margin-top:4px">
              <strong>${esc(post.topCommentAuthor)}:</strong> ${esc(post.topComment)}
            </div>
          </details>
        </article>
      `);
    }

    return `
      ${tabBar}
      ${filterBar}
      <div style="display:flex;justify-content:space-between;align-items:center;margin:4px 0 6px;gap:6px">
        <span style="font-size:0.74rem;color:#f5d5e6">Endless Cat Doomscroll (${visibleCount} loaded)</span>
        <button class="btn-secondary" style="font-size:0.7rem;padding:3px 8px" data-action="finstergram-next">↻ Shuffle Top</button>
      </div>
      <div class="doomscroll-feed" data-doomscroll="finstergram" style="display:flex;flex-direction:column;gap:9px;max-height:360px;overflow-y:auto;padding-right:3px">
        ${feedCardsHtml.join('')}
        <div class="doomscroll-sentinel" data-doomscroll-sentinel="finstergram" style="text-align:center;padding:8px 6px;border-top:1px dashed rgba(201,109,152,0.35);color:var(--text-muted);font-size:0.73rem">
          <div style="margin-bottom:5px">↻ Scroll for more...</div>
          <button class="btn-secondary" style="font-size:0.72rem;padding:4px 12px" data-action="finstergram-load-more">Load More</button>
        </div>
      </div>
    `;
  }

  // 3. Y APP (140 BARKS + ENDLESS DOOMSCROLL + PANIC INDEX TICKER + TRENDING HASHTAGS + QUOTE-BARK + MUTE PROPHET)
  if (app === 'y_app') {
    const visibleCount = Math.max(6, Math.floor(ps.yVisibleCount || 6));
    const shuffledPool = getShuffledYBarks(ps.yBarkSeed + ps.yBarkOffset, undefined, ps.yBarkFilter, ps.yBarkMutedHandles);
    const tickerLine = Y_PANIC_TICKER_ITEMS[(ps.yBarkOffset + s.totalStepsInBlood) % Y_PANIC_TICKER_ITEMS.length];
    const mutedCount = ps.yBarkMutedHandles.size;
    const yLoopBadges = ['Trending Again', 'Algorithmic Echo', 'Boosted 3:33 AM', 'Panic Thread', 'Retransmitted'];

    const renderedBarksHtml: string[] = [];
    const liveWordRumors = getDynamicWordOnTheStreet(s);
    if (liveWordRumors.length > 0) {
      const topRumor = liveWordRumors[(ps.yBarkOffset + liveWordRumors.length - 1) % liveWordRumors.length];
      renderedBarksHtml.push(`
        <div class="disbar-msg" style="border-left-color:#f0c35a;background:rgba(30,22,16,0.92);margin-bottom:0">
          <div class="disbar-author" style="font-size:0.76rem">
            <span><strong>Toronno Street Wire</strong> <span style="opacity:0.75">@toronno_buzz</span></span>
            <span style="opacity:0.75">Just now</span>
          </div>
          <div style="font-size:0.7rem;color:#ffd878;margin:2px 0 4px">✦ Trending Word on the Street</div>
          <div class="disbar-text" style="font-size:0.82rem;line-height:1.45">${esc(topRumor)}</div>
        </div>
      `);
    }
    if (shuffledPool.length > 0) {
      for (let i = 0; i < visibleCount; i++) {
        const b = shuffledPool[i % shuffledPool.length];
        const cycle = Math.floor(i / shuffledPool.length);
        const liked = ps.yBarkLikedIds.has(b.id);
        const quoteIdx = ps.yBarkQuotedMap.get(b.id);
        const quoteReply =
          typeof quoteIdx === 'number'
            ? DILLON_QUOTE_BARK_REPLIES[quoteIdx % DILLON_QUOTE_BARK_REPLIES.length]
            : null;
        const tags = getBarkHashtags(b);
        const postedLabel = cycle === 0 ? b.postedAgo : `${((i * 3 + cycle * 9) % 56) + 1}m ago`;
        const badgeLabel = cycle === 0 ? b.badge : `${b.badge} · ${yLoopBadges[(i + cycle) % yLoopBadges.length]}`;
        const rebarkCount = b.rebarks + cycle * 11;
        const likeCount = b.likes + cycle * 19 + (liked ? 1 : 0);

        renderedBarksHtml.push(`
          <div class="disbar-msg" style="border-left-color:#d94352;background:rgba(16,12,24,0.92);margin-bottom:0">
            <div class="disbar-author" style="font-size:0.76rem">
              <span><strong>${esc(b.displayName)}</strong> <span style="opacity:0.75">${esc(b.handle)}</span></span>
              <span style="opacity:0.75">${esc(postedLabel)}</span>
            </div>
            <div style="font-size:0.7rem;color:#e8bd68;margin:2px 0 4px">${esc(badgeLabel)} | ${esc(b.horoscopeTag)}</div>
            <div class="disbar-text" style="font-size:0.82rem;line-height:1.45">${esc(b.text)}</div>
            <div style="font-size:0.68rem;color:#8bb4e8;margin-top:4px">${tags.map((t) => esc(t)).join(' ')}</div>
            ${
              quoteReply
                ? `<div class="y-quote-reply">
                     <div style="font-size:0.68rem;color:var(--gold);margin-bottom:2px">Quote-Barked by @dillon_spadina:</div>
                     <div style="font-size:0.76rem;color:#f5ebd8">"${esc(quoteReply)}"</div>
                   </div>`
                : ''
            }
            <details class="lore-disclosure" style="margin-top:5px">
              <summary style="font-size:0.74rem">✦ Mystical Subtext</summary>
              <div style="font-size:0.78rem;line-height:1.44;margin-top:4px;color:#f2dfbe">${esc(b.mysticalHint)}</div>
            </details>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;margin-top:6px;font-size:0.72rem;color:var(--text-muted)">
              <span>🔁 ${rebarkCount}</span>
              <div style="display:flex;gap:4px;flex-wrap:wrap">
                <button class="btn-secondary" style="font-size:0.68rem;padding:3px 6px" data-action="y-quote-bark" data-bark="${esc(b.id)}" title="Quote-Bark with Dry Skepticism">💬 Quote</button>
                <button class="btn-secondary" style="font-size:0.68rem;padding:3px 6px" data-action="y-mute-handle" data-handle="${esc(b.handle)}" title="Mute this Prophet">🔇 Mute</button>
                <button class="btn-secondary" style="font-size:0.68rem;padding:3px 7px;border-color:${liked ? '#e85d75' : 'var(--border-gold)'}" data-action="y-like-bark" data-bark="${esc(b.id)}">
                  ${liked ? '♥' : '♡'} ${likeCount}
                </button>
              </div>
            </div>
          </div>
        `);
      }
    }

    return `
      <div class="y-panic-ticker">${esc(tickerLine)}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
        <span style="font-size:0.78rem;color:#f5d5a6;font-weight:600">Live Panic &amp; Horoscope Barks (${Y_APP_BARKS.length})</span>
        <button class="btn-secondary" style="font-size:0.72rem;padding:4px 8px" data-action="y-next-barks">↻ Fresh</button>
      </div>
      <div class="y-hashtag-bar">
        <button class="phone-app-tab ${ps.yBarkFilter === 'all' ? 'active' : ''}" style="font-size:0.68rem;padding:3px 7px" data-action="y-filter-tag" data-tag="all">All</button>
        ${Y_TRENDING_HASHTAGS.map(
          (tag) => `
          <button class="phone-app-tab ${ps.yBarkFilter === tag ? 'active' : ''}" style="font-size:0.68rem;padding:3px 7px" data-action="y-filter-tag" data-tag="${esc(tag)}">${esc(tag)}</button>
        `
        ).join('')}
      </div>
      ${
        mutedCount > 0
          ? `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.7rem;color:#a9a2bf;margin-bottom:6px">
               <span>🔇 ${mutedCount} prophet${mutedCount === 1 ? '' : 's'} muted</span>
               <button class="btn-secondary" style="font-size:0.66rem;padding:2px 7px" data-action="y-unmute-all">Unmute All</button>
             </div>`
          : ''
      }
      <div class="doomscroll-feed" data-doomscroll="y" style="display:flex;flex-direction:column;gap:8px;max-height:360px;overflow-y:auto;padding-right:3px">
        ${
          renderedBarksHtml.length === 0
            ? `<div class="disbar-msg"><div class="disbar-text">All prophets under this hashtag are muted. Tap Unmute All or switch tags.</div></div>`
            : `${renderedBarksHtml.join('')}
               <div class="doomscroll-sentinel" data-doomscroll-sentinel="y" style="text-align:center;padding:8px 6px;border-top:1px dashed rgba(217,67,82,0.35);color:var(--text-muted);font-size:0.73rem">
                 <div style="margin-bottom:5px">↻ Scroll for more...</div>
                 <button class="btn-secondary" style="font-size:0.72rem;padding:4px 12px" data-action="y-load-more">Load More</button>
               </div>`
        }
      </div>
    `;
  }

  // 4. GEOMANCER (16-FIGURE TRADITIONAL SHIELD CHART + DISTRICT FORECAST)
  if (app === 'geomancer') {
    const chart = generateShieldChart(ps.geomancySeed);
    const district = getDistrictAt(s.playerX, s.playerZ);
    const districtForecast = getDistrictGeomancyForecast(district.name, chart.judge);

    // Find nearest uncollected street item
    const collectedKeys = new Set(s.collectedWorldSpawnKeys);
    let nearestLabel = 'All street relics gathered.';
    let nearestDist = Infinity;
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((sp, idx) => {
        if (sp.buildingId) return;
        if (collectedKeys.has(`${item.id}@${idx}`)) return;
        const d = Math.hypot(sp.x - s.playerX, sp.z - s.playerZ);
        if (d < nearestDist) {
          nearestDist = d;
          const b = getCompassBearing(sp.x - s.playerX, sp.z - s.playerZ);
          nearestLabel = `${item.name}, ${Math.round(d)}m ${b.cardinal} (${sp.locationLabel})`;
        }
      });
    }

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <span style="font-size:0.78rem;color:var(--gold);font-weight:600">16-Figure Shield Chart</span>
        <button class="btn-primary" style="font-size:0.72rem;padding:4px 10px" data-action="cast-geomancy">⁘ Cast Chart</button>
      </div>

      <div class="geo-shield-wrap">
        <div class="geo-tier-label">4 Mothers (I to IV)</div>
        <div class="geo-row-4">
          ${chart.mothers
            .map(
              (f, i) => `
            <div class="geo-cell">
              <div class="geo-cell-tag">M${i + 1}</div>
              ${renderMiniGeoDots(f)}
              <div class="geo-cell-name">${esc(f.name)}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="geo-tier-label">4 Daughters (V to VIII)</div>
        <div class="geo-row-4">
          ${chart.daughters
            .map(
              (f, i) => `
            <div class="geo-cell">
              <div class="geo-cell-tag">D${i + 1}</div>
              ${renderMiniGeoDots(f)}
              <div class="geo-cell-name">${esc(f.name)}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="geo-tier-label">2 Witnesses (Right &amp; Left)</div>
        <div class="geo-row-2">
          <div class="geo-cell witness">
            <div class="geo-cell-tag">Right Witness</div>
            ${renderMiniGeoDots(chart.rightWitness)}
            <div class="geo-cell-name">${esc(chart.rightWitness.name)}</div>
          </div>
          <div class="geo-cell witness">
            <div class="geo-cell-tag">Left Witness</div>
            ${renderMiniGeoDots(chart.leftWitness)}
            <div class="geo-cell-name">${esc(chart.leftWitness.name)}</div>
          </div>
        </div>

        <div class="geo-judge-box">
          <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--gold-soft)">Final Judge</div>
          <div style="font-family:var(--font-serif);font-size:1.05rem;color:#ffe299;font-weight:600">${esc(chart.judge.name)} (${esc(chart.judge.latinMeaning)})</div>
          <div style="font-size:0.7rem;color:var(--text-muted);margin-bottom:4px">${esc(chart.judge.planet)} | ${esc(chart.judge.element)}</div>
          ${renderMiniGeoDots(chart.judge)}
        </div>
      </div>

      <div class="disbar-msg" style="margin-top:8px">
        <div class="disbar-author"><span>District Forecast (${esc(district.name)})</span></div>
        <div class="disbar-text">${esc(districtForecast)}</div>
      </div>
      <div class="disbar-msg">
        <div class="disbar-author"><span>Judge’s Verdict</span></div>
        <div class="disbar-text">${esc(chart.judge.toronnoAppReading)}</div>
      </div>
      <div class="disbar-msg coalbucket" style="margin-bottom:0">
        <div class="disbar-author"><span>Nearest Street Resonance</span></div>
        <div class="disbar-text">${esc(nearestLabel)}</div>
      </div>
    `;
  }

  // 5. ASTRALUBER (OCCULT DRIVER CARDS + SURGE MULTIPLIERS + PAID RIDE MENU)
  if (app === 'astralu') {
    const driver = ASTRAL_UBER_DRIVERS[ps.astralDriverIdx % ASTRAL_UBER_DRIVERS.length];
    const surge = ASTRAL_SURGE_JOKES[ps.astralSurgeIdx % ASTRAL_SURGE_JOKES.length];
    const walletCad = Number.isFinite(s.dollars) ? Math.max(0, Math.floor(s.dollars)) : 0;

    return `
      <div class="astral-surge-banner">
        <span>⚡ ${esc(surge.label)}</span>
        <strong>${esc(surge.mult)}</strong>
      </div>

      <div class="astral-driver-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <strong style="color:#d4e8ff;font-size:0.86rem">🚗 ${esc(driver.name)} <span style="color:#ffd45c">${esc(driver.rating)}</span></strong>
          <span style="font-size:0.7rem;color:#8fd1ff">ETA ${esc(driver.eta)}</span>
        </div>
        <div style="font-size:0.75rem;color:#f2e8d9;margin-top:3px">${esc(driver.vehicle)}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin-top:3px;font-style:italic">${esc(driver.bio)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
          <span style="font-size:0.68rem;color:#9eb5cc">${driver.trips.toLocaleString()} nocturnal trips</span>
          <button class="btn-secondary" style="font-size:0.68rem;padding:3px 8px" data-action="astral-next-driver">↻ Another Driver</button>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;margin:8px 0 7px;border-radius:8px;background:rgba(24,52,84,0.45);border:1px solid rgba(114,186,255,0.34)">
        <span style="font-size:0.76rem;color:#c7e2ff;font-weight:600">☿ AstralÜber Ride Menu</span>
        <span style="font-size:0.78rem;color:#ffe28a;font-weight:700">Wallet: $${walletCad} CAD</span>
      </div>

      <div style="display:flex;flex-direction:column;gap:6px">
        ${ASTRAL_UBER_DESTINATIONS.map((dest) => {
          const dist = Math.round(Math.hypot(dest.x - s.playerX, dest.z - s.playerZ));
          const canAfford = walletCad >= dest.costCad;
          return `
            <button
              class="disbar-reply-btn"
              style="display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:left;padding:8px 10px;border-color:${canAfford ? 'rgba(114,186,255,0.48)' : 'rgba(217,67,82,0.36)'};opacity:${canAfford ? '1' : '0.72'}"
              data-action="astral-uber-ride"
              data-x="${dest.x}"
              data-z="${dest.z}"
              data-cost="${dest.costCad}"
              data-dest="${esc(dest.label)}"
            >
              <div style="min-width:0">
                <div style="font-size:0.8rem;font-weight:600;color:#eef6ff">${dest.icon} ${esc(dest.label)}</div>
                <div style="font-size:0.69rem;color:#a9bfd6;margin-top:1px">${esc(dest.subtitle)} · ${dist}m</div>
              </div>
              <span style="font-size:0.78rem;font-weight:700;padding:3px 7px;border-radius:6px;flex-shrink:0;background:${canAfford ? 'rgba(46,117,181,0.38)' : 'rgba(140,32,46,0.38)'};color:${canAfford ? '#ffe28a' : '#ffaaaa'}">$${dest.costCad} CAD</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  // 6. MESMERMETER (LIVE GAUGE + REAL BEARINGS TO RELIC / SANCTUARY / LAKE ALEISTER + CALIBRATE IRON ROD)
  if (app === 'mesmer') {
    const collectedKeys = new Set(s.collectedWorldSpawnKeys);
    let nearestRelic: { name: string; dist: number; bearing: string; deg: number } | null = null;
    for (const item of COLLECTIBLES) {
      for (let idx = 0; idx < item.spawnLocations.length; idx++) {
        const sp = item.spawnLocations[idx];
        if (sp.buildingId || collectedKeys.has(`${item.id}@${idx}`)) continue;
        const d = Math.hypot(sp.x - s.playerX, sp.z - s.playerZ);
        if (!nearestRelic || d < nearestRelic.dist) {
          const b = getCompassBearing(sp.x - s.playerX, sp.z - s.playerZ);
          nearestRelic = { name: item.name, dist: Math.round(d), bearing: b.cardinal, deg: b.deg };
        }
      }
    }

    let nearestSanctuary: { name: string; dist: number; bearing: string } | null = null;
    for (const bld of BUILDINGS) {
      if (s.miraclesPerformed.includes(bld.id)) continue;
      const d = Math.hypot(bld.x - s.playerX, bld.z - s.playerZ);
      if (!nearestSanctuary || d < nearestSanctuary.dist) {
        const br = getCompassBearing(bld.x - s.playerX, bld.z - s.playerZ);
        nearestSanctuary = { name: bld.name, dist: Math.round(d), bearing: br.cardinal };
      }
    }

    const lakeDist = Math.max(0, Math.round(WORLD_BOUNDS.lakeStartZ - s.playerZ));
    const active = s.activeQuestCardId ? store.cardMap.get(s.activeQuestCardId) : null;
    const primaryDist = active
      ? Math.hypot(active.quest.x - s.playerX, active.quest.z - s.playerZ)
      : nearestRelic
        ? nearestRelic.dist
        : lakeDist;
    const flux = Math.max(10, Math.min(99, Math.round(100 - primaryDist * 0.58)));
    const needleAngle = -75 + (flux / 100) * 150;

    return `
      <div class="disbar-msg coalbucket" style="text-align:center">
        <div class="disbar-author"><span>MesmerMeter v3.93</span><span>Calibrations: ${ps.mesmerCalibrationCount}</span></div>
        <svg viewBox="0 0 180 96" width="100%" style="max-width:210px;margin:4px auto;display:block">
          <path d="M 18 84 A 72 72 0 0 1 162 84" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="11" stroke-linecap="round"/>
          <path d="M 18 84 A 72 72 0 0 1 162 84" fill="none" stroke="url(#mesmerGrad)" stroke-width="7" stroke-linecap="round" stroke-dasharray="226" stroke-dashoffset="${Math.round(226 * (1 - flux / 100))}"/>
          <defs>
            <linearGradient id="mesmerGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#4ea3d9"/>
              <stop offset="55%" stop-color="#d94352"/>
              <stop offset="100%" stop-color="#ffd25a"/>
            </linearGradient>
          </defs>
          <g transform="rotate(${needleAngle.toFixed(1)} 90 84)">
            <line x1="90" y1="84" x2="90" y2="24" stroke="#fff2d6" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <circle cx="90" cy="84" r="6" fill="#e8bd68" stroke="#181220" stroke-width="2"/>
          <text x="90" y="72" text-anchor="middle" fill="#ffe299" font-size="13" font-weight="700">${flux}%</text>
        </svg>
        <div class="disbar-text" style="font-size:0.77rem">
          ${flux > 75 ? 'Strong mesmeric pull right on this block.' : flux > 45 ? 'Steady polar attraction along your current bearing.' : 'Faint magnetic hum. Tap Calibrate Iron Rod to settle the needle.'}
        </div>
        <button class="btn-primary" style="width:100%;font-size:0.76rem;padding:6px 10px;margin-top:8px" data-action="mesmer-calibrate">🧲 Calibrate Iron Rod</button>
      </div>

      ${
        ps.mesmerLastReadout
          ? `<div class="disbar-msg" style="border-left-color:#4ea3d9"><div class="disbar-text" style="font-size:0.76rem">${esc(ps.mesmerLastReadout)}</div></div>`
          : ''
      }

      <div class="mesmer-bearings-grid">
        <div class="mesmer-bearing-row">
          <span>🕯️ Nearest Relic</span>
          <strong>${nearestRelic ? `${esc(nearestRelic.name)} (${nearestRelic.dist}m ${nearestRelic.bearing})` : 'All gathered'}</strong>
        </div>
        <div class="mesmer-bearing-row">
          <span>🏛️ Unaligned Sanctuary</span>
          <strong>${nearestSanctuary ? `${esc(nearestSanctuary.name)} (${nearestSanctuary.dist}m ${nearestSanctuary.bearing})` : 'All 14 aligned'}</strong>
        </div>
        <div class="mesmer-bearing-row">
          <span>⛵ Lake Aleister Shore</span>
          <strong>${lakeDist}m South</strong>
        </div>
      </div>

      <div class="quote-block" style="font-size:0.78rem;margin-top:8px">
        "Animal magnetism is that property of the animal body which renders it susceptible to the influence of the celestial bodies."
        <span class="quote-attr">Franz Anton Mesmer-Eyes, <em>Memoire</em> (1779)</span>
      </div>
    `;
  }

  // 7. SWEATSHIFT (WEEKLY SCHEDULE + REQUEST PTO AUTO-REJECTION + PUNCH-CLOCK HISTORY)
  if (app === 'sweatshift') {
    const lastExcuse =
      ps.sweatshiftLastExcuseIdx !== null
        ? FOREMAN_MALACHI_PTO_EXCUSES[ps.sweatshiftLastExcuseIdx % FOREMAN_MALACHI_PTO_EXCUSES.length]
        : null;

    return `
      <div class="disbar-msg" style="border-left-color:#9e88d4">
        <div class="disbar-author"><span>SweatShift Timecard</span><span>Spadina Garment Loft</span></div>
        <div class="disbar-text">
          Role: <strong>Junior Midnight Shroud Hemmer</strong><br/>
          Assigned: <strong>12 hrs/day</strong> | Actually Sewed: <strong style="color:#7ce6a4">0 hrs</strong><br/>
          Shifts Dodged: <strong>${s.sweatshopShiftsLogged}</strong> | Wet Steps: <strong>${s.totalStepsInBlood}</strong>
        </div>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px">
        <button class="btn-primary" style="flex:1;font-size:0.75rem;padding:7px 10px" data-action="sweatshift-pto">📅 Request Paid Time Off</button>
      </div>

      ${
        lastExcuse
          ? `
        <div class="disbar-msg" style="border-left-color:#d94352;background:rgba(217,67,82,0.12)">
          <div class="disbar-author" style="color:#ff9e9e"><span>PTO Request #${ps.sweatshiftPtoCount}</span><span>REJECTED</span></div>
          <div class="disbar-text" style="font-size:0.78rem">${esc(lastExcuse)}</div>
        </div>
      `
          : ''
      }

      ${
        s.currentBuildingId === 'sweatshop'
          ? `<button class="btn-secondary" style="width:100%;font-size:0.76rem;padding:7px;margin-bottom:8px" data-action="clock-sweatshop">🧵 Watch Coworkers Sew &amp; Sigh (+1 Break-Room Poultry)</button>`
          : `<div style="font-size:0.73rem;color:var(--text-muted);margin-bottom:8px">Drop by the Spadina Sweatshop anytime to watch everyone else sew while you sigh.</div>`
      }

      <div style="font-size:0.74rem;color:var(--gold);margin-bottom:4px">Weekly Punch-Clock History:</div>
      <div class="sweat-log-table">
        ${SWEATSHIFT_WEEKLY_LOG.map(
          (row) => `
          <div class="sweat-log-row">
            <span class="sweat-day">${esc(row.day)}</span>
            <span class="sweat-hrs">${esc(row.assigned)} / ${esc(row.sewed)}</span>
            <span class="sweat-note">${esc(row.note)}</span>
          </div>
        `
        ).join('')}
      </div>

      <details class="lore-disclosure" style="margin-top:8px">
        <summary style="font-size:0.75rem">📌 Arcane HR Memos (${SWEATSHOP_HR_MEMOS.length + EXTRA_SWEATSHOP_MEMOS.length})</summary>
        <div style="margin-top:6px">
          ${[...SWEATSHOP_HR_MEMOS, ...EXTRA_SWEATSHOP_MEMOS]
            .slice(0, 10)
            .map((m) => `<div class="disbar-msg"><div class="disbar-text" style="font-size:0.75rem">${esc(m)}</div></div>`)
            .join('')}
        </div>
      </details>
    `;
  }

  // 8. 3-CARD PULL (POLISHED SPREAD + SAVED PULL HISTORY)
  if (app === 'tarot_pull') {
    const collectedCards = s.collectedCardIds
      .map((id) => store.cardMap.get(id))
      .filter((c): c is TarotCard => Boolean(c));
    const pool = collectedCards.length >= 3 ? collectedCards : store.allCards.slice(0, 22);
    const seed = ps.tarotPullSeed;
    const c1 = pool[seed % pool.length];
    const c2 = pool[(seed + 5) % pool.length];
    const c3 = pool[(seed + 11) % pool.length];
    const swLine = TAROT_PULL_DOMAINS.sweatshop[seed % TAROT_PULL_DOMAINS.sweatshop.length];
    const mdLine = TAROT_PULL_DOMAINS.mood[(seed + 3) % TAROT_PULL_DOMAINS.mood.length];
    const bkLine = TAROT_PULL_DOMAINS.bookstore[(seed + 7) % TAROT_PULL_DOMAINS.bookstore.length];
    const cbLine = TAROT_PULL_DOMAINS.coalbucketDismissals[(seed + 2) % TAROT_PULL_DOMAINS.coalbucketDismissals.length];

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
        <span style="font-size:0.8rem;color:var(--gold);font-weight:600">Midnight 3-Card Pull</span>
        <div style="display:flex;gap:4px">
          <button class="btn-secondary" style="font-size:0.7rem;padding:4px 8px" data-action="tarot-pull-save">🔖 Save</button>
          <button class="btn-primary" style="font-size:0.72rem;padding:4px 10px" data-action="tarot-pull-draw">↻ Draw 3</button>
        </div>
      </div>

      <div class="tarot-pull-card" style="border-left-color:#d4a24c">
        <div class="tarot-pull-head">
          <span>1. Shift: <strong>${esc(c1.romanOrRank)} ${esc(c1.title)}</strong></span>
          <span class="tarot-pull-astro">${esc(c1.astrology)}</span>
        </div>
        <div class="disbar-text">${esc(swLine)}</div>
      </div>

      <div class="tarot-pull-card" style="border-left-color:#68b892">
        <div class="tarot-pull-head">
          <span>2. Boots &amp; Mood: <strong>${esc(c2.romanOrRank)} ${esc(c2.title)}</strong></span>
          <span class="tarot-pull-astro">${esc(c2.astrology)}</span>
        </div>
        <div class="disbar-text">${esc(mdLine)}</div>
      </div>

      <div class="tarot-pull-card" style="border-left-color:#c98242">
        <div class="tarot-pull-head">
          <span>3. Bookstore Dream: <strong>${esc(c3.romanOrRank)} ${esc(c3.title)}</strong></span>
          <span class="tarot-pull-astro">${esc(c3.astrology)}</span>
        </div>
        <div class="disbar-text">${esc(bkLine)}</div>
      </div>

      <div class="disbar-msg coalbucket">
        <div class="disbar-author"><span>coalbucket</span><span>unsolicited</span></div>
        <div class="disbar-text">${esc(cbLine)}</div>
      </div>

      <details class="lore-disclosure">
        <summary style="font-size:0.75rem">🔖 Saved Pull History (${ps.tarotPullHistory.length})</summary>
        <div style="margin-top:6px;display:flex;flex-direction:column;gap:5px">
          ${
            ps.tarotPullHistory.length === 0
              ? `<div style="font-size:0.74rem;color:var(--text-muted)">Tap Save to keep a spread in your pocket notebook.</div>`
              : ps.tarotPullHistory
                  .slice(-6)
                  .reverse()
                  .map(
                    (entry) => `
                  <div style="font-size:0.73rem;padding:5px 7px;border-radius:4px;background:rgba(0,0,0,0.3);border-left:2px solid var(--gold)">
                    <strong style="color:#ffe299">${esc(entry.titles.join(' / '))}</strong>
                    <div style="color:var(--text-muted);margin-top:2px">${esc(entry.summary)}</div>
                  </div>
                `
                  )
                  .join('')
          }
        </div>
      </details>
    `;
  }

  // 9. AM 930 RADIO (SIGNAL-STRENGTH TUNING METER + FREQUENCY FINE-TUNE + BULLETINS)
  if (app === 'am_radio') {
    const b = PIRATE_RADIO_BULLETINS[ps.pirateRadioCursor % PIRATE_RADIO_BULLETINS.length];
    const offBy = Math.abs(ps.amRadioFreqKhz - 930);
    const signalPct = offBy === 0 ? (s.pirateRadioOn ? 94 : 68) : Math.max(12, 82 - offBy * 7);
    const bars = [1, 2, 3, 4, 5].map((i) => {
      const lit = signalPct >= i * 18;
      return `<span class="radio-bar ${lit ? 'lit' : ''}" style="height:${6 + i * 4}px"></span>`;
    });
    const bleedLine = AM_STATIC_SNIPPETS[ps.amRadioFreqKhz];

    return `
      <div class="disbar-msg" style="border-left-color:#5cd68d;margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div style="font-size:0.86rem;color:#f5ebd8;font-weight:700">${ps.amRadioFreqKhz} kHz AM</div>
            <div style="font-size:0.71rem;color:var(--text-muted)">${offBy === 0 ? 'Toronno Pirate Broadcast' : 'Off-carrier harbour static'}</div>
          </div>
          <div style="text-align:right">
            <div class="radio-meter-bars">${bars.join('')}</div>
            <div style="font-size:0.68rem;color:#8ee8a6;margin-top:2px">Signal ${signalPct}%</div>
          </div>
        </div>

        <div style="display:flex;gap:4px;margin:8px 0">
          <button class="btn-secondary" style="font-size:0.7rem;padding:4px 8px" data-action="am-tune" data-delta="-5">-5 kHz</button>
          <button class="btn-secondary" style="font-size:0.7rem;padding:4px 8px;flex:1" data-action="am-tune-lock">Lock 930 AM</button>
          <button class="btn-secondary" style="font-size:0.7rem;padding:4px 8px" data-action="am-tune" data-delta="5">+5 kHz</button>
        </div>

        <div style="display:flex;gap:6px">
          <button class="btn-primary" style="font-size:0.76rem;padding:5px 10px;flex:1" data-action="toggle-pirate-radio">
            ${s.pirateRadioOn ? 'Mute AM 930' : 'Tune In to AM 930'}
          </button>
          <button class="btn-secondary" style="font-size:0.76rem;padding:5px 10px" data-action="next-pirate-bulletin">Next ↻</button>
        </div>
      </div>

      ${
        offBy === 0
          ? `
        <div class="disbar-msg">
          <div style="font-size:0.74rem;color:var(--gold);margin-bottom:3px">📻 ${esc(b.timeTag)} | Live Desk</div>
          <div class="disbar-text">${esc(b.text)}</div>
        </div>
      `
          : `
        <div class="disbar-msg" style="border-left-color:#7c859e">
          <div style="font-size:0.74rem;color:#aeb8d4;margin-bottom:3px">〰️ Sideband Static (${ps.amRadioFreqKhz} kHz)</div>
          <div class="disbar-text">${esc(bleedLine ?? 'Soft midnight static off Lake Aleister. Tune back to 930 kHz for the pirate booth.')}</div>
        </div>
      `
      }
    `;
  }

  // 10. LIBER NOTES (SCHOLARLY QUICK REFERENCE + MARGIN NOTES + NIGHT JOURNAL — larger comfortable reading size!)
  const ownedItems = COLLECTIBLES.filter((i) => (s.inventory[i.id] ?? 0) > 0);
  const ladyDev = IMMACULATE_LADY_DEVOTIONS[(s.immaculateLadyDevotionIdx ?? 0) % IMMACULATE_LADY_DEVOTIONS.length];
  const hypIdx = (s.hypnotistDoubtCount ?? 0) % CROWLEY_HYPNOTIST_QUESTIONS.length;
  const hypQ = CROWLEY_HYPNOTIST_QUESTIONS[hypIdx];
  const egFrag = EGYPTIAN_MYTH_FRAGMENTS[ps.egyptianMythCursor % EGYPTIAN_MYTH_FRAGMENTS.length];
  const totalStamps = s.ownedBookIds.length + s.ownedProduceIds.length;

  const tabsHtml = `
    <div style="display:flex;gap:5px;margin-bottom:10px">
      <button class="phone-app-tab ${ps.notesTab === 'ref' ? 'active' : ''}" style="font-size:0.84rem;padding:6px 10px" data-action="notes-tab" data-tab="ref">Quick Ref</button>
      <button class="phone-app-tab ${ps.notesTab === 'margins' ? 'active' : ''}" style="font-size:0.84rem;padding:6px 10px" data-action="notes-tab" data-tab="margins">Margins</button>
      <button class="phone-app-tab ${ps.notesTab === 'journal' ? 'active' : ''}" style="font-size:0.84rem;padding:6px 10px" data-action="notes-tab" data-tab="journal">Night Journal</button>
    </div>
  `;

  if (ps.notesTab === 'ref') {
    const subTabs = `
      <div style="display:flex;gap:5px;margin-bottom:10px">
        <button class="phone-app-tab ${ps.notesRefSection === 'atus' ? 'active' : ''}" style="font-size:0.8rem;padding:5px 9px" data-action="notes-ref-sec" data-sec="atus">22 Thoth Atus</button>
        <button class="phone-app-tab ${ps.notesRefSection === 'sephiroth' ? 'active' : ''}" style="font-size:0.8rem;padding:5px 9px" data-action="notes-ref-sec" data-sec="sephiroth">10 Sephiroth</button>
        <button class="phone-app-tab ${ps.notesRefSection === 'liberal' ? 'active' : ''}" style="font-size:0.8rem;padding:5px 9px" data-action="notes-ref-sec" data-sec="liberal">Liber AL</button>
      </div>
    `;

    let refBody = '';
    if (ps.notesRefSection === 'atus') {
      refBody = `
        <div class="liber-ref-list">
          ${THOTH_ATU_QUICK_REF.map(
            (a) => `
            <div class="liber-ref-row">
              <div style="display:flex;justify-content:space-between;gap:6px">
                <strong style="color:#ffe299;font-size:0.96rem">${esc(a.atu)} ${esc(a.name)}</strong>
                <span style="color:#9ad4ff;font-size:0.86rem">${esc(a.hebrew)} = ${a.val}</span>
              </div>
              <div style="font-size:0.86rem;color:var(--text-muted);margin-top:2px">${esc(a.astro)} | Path ${esc(a.path)}</div>
            </div>
          `
          ).join('')}
        </div>
      `;
    } else if (ps.notesRefSection === 'sephiroth') {
      refBody = `
        <div class="liber-ref-list">
          ${SEPHIRAH_ORDER_ASCENDING.map((sid) => {
            const sp = SEPHIROTH[sid];
            return `
              <div class="liber-ref-row" style="border-left:2px solid ${esc(sp.color)}">
                <div style="display:flex;justify-content:space-between;gap:6px">
                  <strong style="color:#f5ebd8;font-size:0.96rem">${sp.id}. ${esc(sp.name)} (${esc(sp.hebrew)})</strong>
                  <span style="font-size:0.84rem;color:var(--gold-soft)">${esc(sp.meaning)}</span>
                </div>
                <div style="font-size:0.86rem;color:var(--text-muted);margin-top:2px">${esc(sp.planet)} | ${esc(sp.egyptianDeity)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      refBody = LIBER_AL_CITATIONS.map(
        (c) => `
        <div class="disbar-msg" style="border-left-color:var(--gold)">
          <div class="disbar-author" style="font-size:0.88rem"><span>${esc(c.ref)}</span></div>
          <div class="disbar-text" style="font-style:italic;font-size:0.98rem;line-height:1.58">"${esc(c.quote)}"</div>
          <div style="font-size:0.92rem;color:#c9d6e8;margin-top:6px;line-height:1.52">Margin: ${esc(c.dillonMargin)}</div>
        </div>
      `
      ).join('');
    }

    return `<div class="liber-notes-body">${tabsHtml}${subTabs}${refBody}</div>`;
  }

  if (ps.notesTab === 'journal') {
    const journalRows = [
      { icon: '🐈‍⬛', label: 'Black cats photographed', val: `${(s.spottedCats ?? []).length}` },
      { icon: '☎️', label: 'Payphones answered', val: `${(s.answeredPayphoneIds ?? []).length}/${PAYPHONE_SPOTS.length}` },
      { icon: '✏️', label: 'Chalk marginalia read', val: `${(s.readMarginaliaIds ?? []).length}/${ALLEY_MARGINALIA.length}` },
      { icon: '🚃', label: 'Streetcar rides taken', val: `${ps.streetcarRidesTaken}` },
      { icon: '🐇', label: 'Rabbit r/zen bans endured', val: `${ps.rabbitBansCollected}` },
      { icon: '📚', label: 'Books collected', val: `${s.ownedBookIds.length}` },
      { icon: '🥬', label: 'Organic produce bought', val: `${s.ownedProduceIds.length}` },
      { icon: '🕯️', label: 'Sanctuaries aligned', val: `${s.miraclesPerformed.length}/${BUILDINGS.length}` },
      { icon: '🌹', label: 'Candles lit for the Lady', val: `${s.candlesLitForImmaculateLady ?? 0}` },
      { icon: '🎴', label: 'Arcana bound', val: `${store.getTotalCollectedCount()}/78` }
    ];

    return `
      <div class="liber-notes-body">
        ${tabsHtml}
        ${renderNightStampCardHtml(totalStamps, true)}
        <div class="night-journal-grid">
          ${journalRows
            .map(
              (r) => `
            <div class="night-journal-row" style="font-size:0.92rem">
              <span>${r.icon} ${esc(r.label)}</span>
              <strong>${esc(r.val)}</strong>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="disbar-msg" style="border-left-color:#e8bd68;margin-top:8px">
          <div class="disbar-author" style="font-size:0.88rem"><span>Dream Bookshop Sign</span></div>
          <div class="disbar-text" style="font-size:0.98rem">${esc(s.dreamBookstoreName || "Dillon's Quiet Pages")}</div>
        </div>
      </div>
    `;
  }

  // Tab: Margins (Dillon's personal margin notes + devotion + Kemetic + hypnotist + Ewk + relics — calmly grouped so there's never a wall of text!)
  return `
    <div class="liber-notes-body">
      ${tabsHtml}
      <div class="disbar-msg" style="border-left-color:#f2a7b8;background:rgba(242,167,184,0.08);margin-bottom:10px">
        <div class="disbar-author" style="font-size:0.88rem"><span style="color:#ffd1dc">🌹 For the Immaculate Lady</span><span style="font-size:0.8rem;color:#f2a7b8">🕯️ ${s.candlesLitForImmaculateLady ?? 0} lit</span></div>
        <div class="disbar-text" style="font-size:0.95rem;line-height:1.58;color:#fff2f5">${esc(ladyDev.reflection)}</div>
        <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
          <button class="disbar-reply-btn" style="flex:1;border-color:rgba(242,167,184,0.5);font-size:0.84rem" data-action="open-immaculate-lady-modal">🕯️ Quiet Devotion</button>
          <button class="disbar-reply-btn" style="flex:1;font-size:0.84rem" data-action="teleport-coords" data-label="${esc(IMMACULATE_LADY_BENCH_POS.label)}" data-x="${IMMACULATE_LADY_BENCH_POS.x}" data-z="${IMMACULATE_LADY_BENCH_POS.z + 3}">🌹 Walk to Bench</button>
        </div>
      </div>

      <div class="disbar-msg" style="border-left-color:#e8bd68;background:rgba(232,189,104,0.07);margin-bottom:10px">
        <div class="disbar-author" style="font-size:0.88rem"><span style="color:#ffe299">☥ Kemetic Field Notes (${(ps.egyptianMythCursor % EGYPTIAN_MYTH_FRAGMENTS.length) + 1}/${EGYPTIAN_MYTH_FRAGMENTS.length})</span><span style="font-size:0.78rem;opacity:0.85">${esc(egFrag.deity)}</span></div>
        <div class="disbar-text" style="font-size:0.94rem;line-height:1.56">
          <strong>${esc(egFrag.title)}</strong>: <em>${esc(egFrag.hieroglyphicConcept)}</em><br/>
          ${esc(egFrag.reflection)}<br/>
          <span style="font-size:0.82rem;color:var(--text-muted)">Source: ${esc(egFrag.primarySource)}</span>
        </div>
        <button class="disbar-reply-btn" style="margin-top:7px;width:100%;font-size:0.84rem" data-action="egyptian-next">☥ Next Egyptian Myth Fragment</button>
      </div>

      <div class="disbar-msg" style="border-left-color:#9b86f5;background:rgba(155,134,245,0.08);margin-bottom:10px">
        <div class="disbar-author" style="font-size:0.88rem"><span style="color:#d4c7ff">❓ Unresolved Question (${hypIdx + 1}/${CROWLEY_HYPNOTIST_QUESTIONS.length})</span><span style="font-size:0.78rem;opacity:0.85">Still undecided</span></div>
        <div class="disbar-text" style="font-size:0.94rem;line-height:1.56">
          <strong>${esc(hypQ.question)}</strong><br/>
          <span style="color:#b8e6c1">For:</span> ${esc(hypQ.evidenceFor)}<br/>
          <span style="color:#f5b8b8">Against:</span> ${esc(hypQ.evidenceAgainst)}<br/>
          <em style="color:var(--text-muted)">${esc(hypQ.unresolvedClosing)}</em>
        </div>
        <button class="disbar-reply-btn" style="margin-top:7px;width:100%;font-size:0.84rem" data-action="hypnotist-ponder">🔄 Turn Over Another Angle</button>
      </div>

      <details class="lore-disclosure" open style="margin-bottom:8px;border-color:rgba(152,196,160,0.35)">
        <summary style="font-size:0.88rem;color:#c9ecd0">✏️ Dillon’s Pencil Margin Notes (${DILLON_HANDWRITTEN_MARGINS.length})</summary>
        <div style="margin-top:8px">
          ${DILLON_HANDWRITTEN_MARGINS.map(
            (n) => `<div class="disbar-msg" style="border-left-color:#98c4a0;padding:8px 11px"><div class="disbar-text" style="font-size:0.92rem;line-height:1.56">${esc(n)}</div></div>`
          ).join('')}
        </div>
      </details>

      <details class="lore-disclosure" style="margin-bottom:8px;border-color:rgba(240,162,75,0.35)">
        <summary style="font-size:0.88rem;color:#f5bf78">📌 Hazy Sticky Notes About "Ewk" (${EWK_MYSTERY_NOTES.length})</summary>
        <div style="margin-top:8px">
          ${EWK_MYSTERY_NOTES.map((n) => `<div class="disbar-msg" style="border-left-color:#c98a3a;padding:8px 11px"><div class="disbar-text" style="font-size:0.92rem;line-height:1.55">${esc(n)}</div></div>`).join('')}
        </div>
      </details>

      <details class="lore-disclosure" style="margin-bottom:4px;border-color:rgba(232,189,104,0.35)">
        <summary style="font-size:0.88rem;color:var(--gold)">📜 Collected Quotations (${ownedItems.length} relics, ${s.ownedBookIds.length} books)</summary>
        <div style="margin-top:8px">
          ${
            ownedItems.length === 0
              ? `<div class="disbar-msg"><div class="disbar-text" style="font-size:0.9rem">Pick up relics, books, and produce across Toronno to fill your notes.</div></div>`
              : ownedItems
                  .slice(0, 12)
                  .map(
                    (i) => `
                <div class="quote-block" style="font-size:0.92rem;line-height:1.55">
                  "${esc(i.quote.text)}"
                  <span class="quote-attr" style="font-size:0.8rem">${esc(i.quote.author)}, <em>${esc(i.quote.source)}</em> (${esc(i.name)})</span>
                </div>
              `
                  )
                  .join('')
          }
        </div>
      </details>
    </div>
  `;
}
