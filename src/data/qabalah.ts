import type { OccultAspect, QabalisticWorld, SephirahId } from '../types/game';

export interface SephirahInfo {
  id: SephirahId;
  name: string;
  hebrew: string;
  meaning: string;
  planet: string;
  color: string;
  egyptianDeity: string;
  magnetismNote: string;
  divineName: string;
  archangel: string;
  pillar: 'Severity' | 'Equilibrium' | 'Mercy';
  world: 'Atziluth' | 'Briah' | 'Yetzirah' | 'Assiah';
  magicalImage: string;
  kingScale: string;
  queenScale: string;
  // Normalized 2D Tree coordinates (0..100 x, 0..100 y, top=Kether, bottom=Malkuth)
  treeX: number;
  treeY: number;
}

export const SEPHIROTH: Record<SephirahId, SephirahInfo> = {
  1: {
    id: 1,
    name: 'Kether',
    hebrew: 'כתר',
    meaning: 'The Crown',
    planet: 'Primum Mobile (Pluto)',
    color: '#ffffff',
    egyptianDeity: 'Ptah / Asar-un-Nefer / Hadit',
    magnetismNote: 'The undivided zero-point source of the Universal Magnetic Fluid.',
    divineName: 'Eheieh (אהיה)',
    archangel: 'Metatron',
    pillar: 'Equilibrium',
    world: 'Atziluth',
    magicalImage: 'An ancient bearded king seen in profile.',
    kingScale: 'Brilliance',
    queenScale: 'White brilliance',
    treeX: 50,
    treeY: 11
  },
  2: {
    id: 2,
    name: 'Chokmah',
    hebrew: 'חכמה',
    meaning: 'Wisdom',
    planet: 'The Zodiac (Uranus / Neptune)',
    color: '#b8c4d9',
    egyptianDeity: 'Tahuti (Thoth) / Amoun',
    magnetismNote: 'Dynamic radiative polarity, the positive Mesmeric current of Will.',
    divineName: 'Yah (יה)',
    archangel: 'Ratziel',
    pillar: 'Mercy',
    world: 'Atziluth',
    magicalImage: 'A bearded male figure of boundless radiative force.',
    kingScale: 'Pure soft blue',
    queenScale: 'Grey',
    treeX: 78,
    treeY: 22
  },
  3: {
    id: 3,
    name: 'Binah',
    hebrew: 'בינה',
    meaning: 'Understanding',
    planet: 'Saturn',
    color: '#6b4e86',
    egyptianDeity: 'Isis / Nephthys / Babalon',
    magnetismNote: 'Magnetic vessel and dark sea of form; the negative receptive pole.',
    divineName: 'YHVH Elohim (יהוה אלהים)',
    archangel: 'Tzaphkiel',
    pillar: 'Severity',
    world: 'Atziluth',
    magicalImage: 'A mature matron enthroned beside the Dark Sea.',
    kingScale: 'Crimson',
    queenScale: 'Black',
    treeX: 22,
    treeY: 22
  },
  4: {
    id: 4,
    name: 'Chesed',
    hebrew: 'חסד',
    meaning: 'Mercy',
    planet: 'Jupiter',
    color: '#3c78d8',
    egyptianDeity: 'Amoun-Ra',
    magnetismNote: 'Expansive hypnotic rapport; benevolence that binds without coercion.',
    divineName: 'El (אל)',
    archangel: 'Tzadkiel',
    pillar: 'Mercy',
    world: 'Briah',
    magicalImage: 'A mighty crowned king seated upon a throne.',
    kingScale: 'Deep violet',
    queenScale: 'Blue',
    treeX: 78,
    treeY: 39
  },
  5: {
    id: 5,
    name: 'Geburah',
    hebrew: 'גבורה',
    meaning: 'Severity / Strength',
    planet: 'Mars',
    color: '#d93636',
    egyptianDeity: 'Horus (Ra-Hoor-Khuit) / Sekhmet',
    magnetismNote: 'Sharp severance of false trance; Nietzschean hammer striking hollow idols.',
    divineName: 'Elohim Gibor (אלהים גבור)',
    archangel: 'Khamael',
    pillar: 'Severity',
    world: 'Briah',
    magicalImage: 'A mighty warrior in a crimson chariot.',
    kingScale: 'Orange',
    queenScale: 'Scarlet red',
    treeX: 22,
    treeY: 39
  },
  6: {
    id: 6,
    name: 'Tiphareth',
    hebrew: 'תפארת',
    meaning: 'Beauty',
    planet: 'Sol (The Sun)',
    color: '#f2c14e',
    egyptianDeity: 'Ra / Osiris / Heru-ra-ha',
    magnetismNote: 'Equilibrium of the Holy Guardian Angel; solar coherence of the mesmeric field.',
    divineName: 'YHVH Eloah va-Da’ath',
    archangel: 'Raphael',
    pillar: 'Equilibrium',
    world: 'Briah',
    magicalImage: 'A majestic king, a child, and a sacrificed god.',
    kingScale: 'Clear pink rose',
    queenScale: 'Yellow (gold)',
    treeX: 50,
    treeY: 51
  },
  7: {
    id: 7,
    name: 'Netzach',
    hebrew: 'נצח',
    meaning: 'Victory',
    planet: 'Venus',
    color: '#3eb46e',
    egyptianDeity: 'Hathor',
    magnetismNote: 'Passionate fascination, rhythmic music, and animal-magnetic sympathy.',
    divineName: 'YHVH Tzabaoth',
    archangel: 'Haniel',
    pillar: 'Mercy',
    world: 'Yetzirah',
    magicalImage: 'A luminous figure crowned with green roses.',
    kingScale: 'Amber',
    queenScale: 'Emerald',
    treeX: 78,
    treeY: 64
  },
  8: {
    id: 8,
    name: 'Hod',
    hebrew: 'הוד',
    meaning: 'Splendour',
    planet: 'Mercury',
    color: '#e67e22',
    egyptianDeity: 'Anubis / Thoth',
    magnetismNote: 'Precision of suggestion, nomenclature, and lucid somnambulistic intellect.',
    divineName: 'Elohim Tzabaoth',
    archangel: 'Michael',
    pillar: 'Severity',
    world: 'Yetzirah',
    magicalImage: 'A hermaphrodite scribe holding twin styluses.',
    kingScale: 'Violet purple',
    queenScale: 'Orange',
    treeX: 22,
    treeY: 64
  },
  9: {
    id: 9,
    name: 'Yesod',
    hebrew: 'יסוד',
    meaning: 'Foundation',
    planet: 'Luna (The Moon)',
    color: '#8e62d9',
    egyptianDeity: 'Shu / Khonsu',
    magnetismNote: 'The Astral Light of Eliphas Levi: the plastic medium of dreams and hypnosis.',
    divineName: 'Shaddai El Chai',
    archangel: 'Gabriel',
    pillar: 'Equilibrium',
    world: 'Yetzirah',
    magicalImage: 'A strong luminous figure holding the lunar tide.',
    kingScale: 'Indigo',
    queenScale: 'Violet',
    treeX: 50,
    treeY: 76
  },
  10: {
    id: 10,
    name: 'Malkuth',
    hebrew: 'מלכות',
    meaning: 'The Kingdom',
    planet: 'Terra (Earth / Four Elements)',
    color: '#a34a3a',
    egyptianDeity: 'Seb / Isis of Nature',
    magnetismNote: 'Coagulated matter: wet red Toronno asphalt, twelve-hour sweatshops, and unfeathered chicken.',
    divineName: 'Adonai ha-Aretz',
    archangel: 'Sandalphon',
    pillar: 'Equilibrium',
    world: 'Assiah',
    magicalImage: 'A young woman crowned and veiled upon a cubic throne.',
    kingScale: 'Yellow',
    queenScale: 'Citrine, olive, russet, black',
    treeX: 50,
    treeY: 91
  }
};

export interface QabalahPathInfo {
  pathNumber: number; // 11..32
  atuNumber: number; // 0..21
  cardId: string;
  roman: string;
  title: string;
  hebrew: string;
  hebrewName: string;
  gematria: number;
  letterClass: 'Mother' | 'Double' | 'Simple';
  attribution: string;
  from: SephirahId;
  to: SephirahId;
  color: string;
  intelligence: string;
  labelT?: number;
}

export const QABALAH_PATHS: QabalahPathInfo[] = [
  { pathNumber: 11, atuNumber: 0, cardId: 'major_0', roman: '0', title: 'The Fool', hebrew: 'א', hebrewName: 'Aleph', gematria: 1, letterClass: 'Mother', attribution: 'Air', from: 1, to: 2, color: '#45d49c', intelligence: 'The Scintillating Intelligence' },
  { pathNumber: 12, atuNumber: 1, cardId: 'major_1', roman: 'I', title: 'The Magus', hebrew: 'ב', hebrewName: 'Beth', gematria: 2, letterClass: 'Double', attribution: 'Mercury', from: 1, to: 3, color: '#f4cb42', intelligence: 'The Intelligence of Transparency' },
  { pathNumber: 13, atuNumber: 2, cardId: 'major_2', roman: 'II', title: 'The Priestess', hebrew: 'ג', hebrewName: 'Gimel', gematria: 3, letterClass: 'Double', attribution: 'Luna', from: 1, to: 6, color: '#b7d4f2', intelligence: 'The Uniting Intelligence', labelT: 0.48 },
  { pathNumber: 14, atuNumber: 3, cardId: 'major_3', roman: 'III', title: 'The Empress', hebrew: 'ד', hebrewName: 'Daleth', gematria: 4, letterClass: 'Double', attribution: 'Venus', from: 2, to: 3, color: '#39b37a', intelligence: 'The Illuminating Intelligence' },
  // Per Liber AL I:57: "Tzaddi is not the Star" — Atu IV The Emperor = Tzaddi (Path 15, Aries)
  { pathNumber: 15, atuNumber: 4, cardId: 'major_4', roman: 'IV', title: 'The Emperor', hebrew: 'צ', hebrewName: 'Tzaddi', gematria: 90, letterClass: 'Simple', attribution: 'Aries', from: 2, to: 6, color: '#e63c2e', intelligence: 'The Constituting Intelligence', labelT: 0.38 },
  { pathNumber: 16, atuNumber: 5, cardId: 'major_5', roman: 'V', title: 'The Hierophant', hebrew: 'ו', hebrewName: 'Vau', gematria: 6, letterClass: 'Simple', attribution: 'Taurus', from: 2, to: 4, color: '#d45b2c', intelligence: 'The Triumphal & Eternal Intelligence' },
  { pathNumber: 17, atuNumber: 6, cardId: 'major_6', roman: 'VI', title: 'The Lovers', hebrew: 'ז', hebrewName: 'Zain', gematria: 7, letterClass: 'Simple', attribution: 'Gemini', from: 3, to: 6, color: '#f09c42', intelligence: 'The Disposing Intelligence', labelT: 0.38 },
  { pathNumber: 18, atuNumber: 7, cardId: 'major_7', roman: 'VII', title: 'The Chariot', hebrew: 'ח', hebrewName: 'Cheth', gematria: 8, letterClass: 'Simple', attribution: 'Cancer', from: 3, to: 5, color: '#e3ad3b', intelligence: 'The House of Influence' },
  { pathNumber: 19, atuNumber: 11, cardId: 'major_11', roman: 'XI', title: 'Lust', hebrew: 'ט', hebrewName: 'Teth', gematria: 9, letterClass: 'Simple', attribution: 'Leo', from: 4, to: 5, color: '#e0243a', intelligence: 'The Intelligence of All Spiritual Activities' },
  { pathNumber: 20, atuNumber: 9, cardId: 'major_9', roman: 'IX', title: 'The Hermit', hebrew: 'י', hebrewName: 'Yod', gematria: 10, letterClass: 'Simple', attribution: 'Virgo', from: 4, to: 6, color: '#c44633', intelligence: 'The Intelligence of Will' },
  { pathNumber: 21, atuNumber: 10, cardId: 'major_10', roman: 'X', title: 'Fortune', hebrew: 'כ', hebrewName: 'Kaph', gematria: 20, letterClass: 'Double', attribution: 'Jupiter', from: 4, to: 7, color: '#7e5ce6', intelligence: 'The Intelligence of Conciliation' },
  { pathNumber: 22, atuNumber: 8, cardId: 'major_8', roman: 'VIII', title: 'Adjustment', hebrew: 'ל', hebrewName: 'Lamed', gematria: 30, letterClass: 'Simple', attribution: 'Libra', from: 5, to: 6, color: '#27b88d', intelligence: 'The Faithful Intelligence' },
  { pathNumber: 23, atuNumber: 12, cardId: 'major_12', roman: 'XII', title: 'The Hanged Man', hebrew: 'מ', hebrewName: 'Mem', gematria: 40, letterClass: 'Mother', attribution: 'Water', from: 5, to: 8, color: '#299aa8', intelligence: 'The Stable Intelligence' },
  { pathNumber: 24, atuNumber: 13, cardId: 'major_13', roman: 'XIII', title: 'Death', hebrew: 'נ', hebrewName: 'Nun', gematria: 50, letterClass: 'Simple', attribution: 'Scorpio', from: 6, to: 7, color: '#287a7a', intelligence: 'The Imaginative Intelligence' },
  { pathNumber: 25, atuNumber: 14, cardId: 'major_14', roman: 'XIV', title: 'Art', hebrew: 'ס', hebrewName: 'Samekh', gematria: 60, letterClass: 'Simple', attribution: 'Sagittarius', from: 6, to: 9, color: '#5c91e6', intelligence: 'The Intelligence of Probation', labelT: 0.28 },
  { pathNumber: 26, atuNumber: 15, cardId: 'major_15', roman: 'XV', title: 'The Devil', hebrew: 'ע', hebrewName: 'Ayin', gematria: 70, letterClass: 'Simple', attribution: 'Capricorn', from: 6, to: 8, color: '#8469bf', intelligence: 'The Renewing Intelligence' },
  { pathNumber: 27, atuNumber: 16, cardId: 'major_16', roman: 'XVI', title: 'The Tower', hebrew: 'פ', hebrewName: 'Peh', gematria: 80, letterClass: 'Double', attribution: 'Mars', from: 7, to: 8, color: '#e33b2b', intelligence: 'The Exciting Intelligence' },
  // Per Liber AL I:57: Atu XVII The Star = Heh (Path 28, Aquarius)
  { pathNumber: 28, atuNumber: 17, cardId: 'major_17', roman: 'XVII', title: 'The Star', hebrew: 'ה', hebrewName: 'Heh', gematria: 5, letterClass: 'Simple', attribution: 'Aquarius', from: 7, to: 9, color: '#79c2ff', intelligence: 'The Natural Intelligence' },
  { pathNumber: 29, atuNumber: 18, cardId: 'major_18', roman: 'XVIII', title: 'The Moon', hebrew: 'ק', hebrewName: 'Qoph', gematria: 100, letterClass: 'Simple', attribution: 'Pisces', from: 7, to: 10, color: '#a8365b', intelligence: 'The Corporeal Intelligence' },
  { pathNumber: 30, atuNumber: 19, cardId: 'major_19', roman: 'XIX', title: 'The Sun', hebrew: 'ר', hebrewName: 'Resh', gematria: 200, letterClass: 'Double', attribution: 'Sol', from: 8, to: 9, color: '#ffbf36', intelligence: 'The Collecting Intelligence' },
  { pathNumber: 31, atuNumber: 20, cardId: 'major_20', roman: 'XX', title: 'The Aeon', hebrew: 'ש', hebrewName: 'Shin', gematria: 300, letterClass: 'Mother', attribution: 'Fire / Spirit', from: 8, to: 10, color: '#f0542c', intelligence: 'The Perpetual Intelligence' },
  { pathNumber: 32, atuNumber: 21, cardId: 'major_21', roman: 'XXI', title: 'The Universe', hebrew: 'ת', hebrewName: 'Tau', gematria: 400, letterClass: 'Double', attribution: 'Saturn / Earth', from: 9, to: 10, color: '#6b75c9', intelligence: 'The Administrative Intelligence' }
];

export function getQabalahPathByCardId(cardId: string): QabalahPathInfo | null {
  return QABALAH_PATHS.find((p) => p.cardId === cardId) ?? null;
}

export function getQabalahPathsForSephirah(sephirahId: SephirahId): QabalahPathInfo[] {
  return QABALAH_PATHS.filter((p) => p.from === sephirahId || p.to === sephirahId);
}

export const SEPHIRAH_ORDER_ASCENDING: SephirahId[] = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

export const QABALISTIC_WORLDS: Record<
  QabalisticWorld,
  { name: string; hebrew: string; suit: string; courtRank: string; element: string; summary: string }
> = {
  atziluth: {
    name: 'Atziluth (Archetypal World)',
    hebrew: 'אצילות',
    suit: 'Wands',
    courtRank: 'Knights (Fire of Element)',
    element: 'Fire / Yod (י)',
    summary: 'Pure Thelemic Will — sudden, volatile, leonine lightning.'
  },
  briah: {
    name: 'Briah (Creative World)',
    hebrew: 'בריאה',
    suit: 'Cups',
    courtRank: 'Queens (Water of Element)',
    element: 'Water / Heh (ה)',
    summary: 'Universal Magnetic Fluid — deep, reflective, intoxicating reception.'
  },
  yetzirah: {
    name: 'Yetzirah (Formative World)',
    hebrew: 'יצירה',
    suit: 'Swords',
    courtRank: 'Princes (Air of Element)',
    element: 'Air / Vau (ו)',
    summary: 'Lucid Hypnotic Intellect — analytical, restless, incisive logos.'
  },
  assiah: {
    name: 'Assiah (Material World)',
    hebrew: 'עשיה',
    suit: 'Disks',
    courtRank: 'Princesses (Earth of Element)',
    element: 'Earth / Heh Final (ה)',
    summary: 'Manifest Coagulation — sweatshop wool, red puddles, coins, and poultry.'
  }
};

export const ASPECT_META: Record<
  OccultAspect,
  { name: string; glyph: string; color: string; domain: string; description: string }
> = {
  will: {
    name: 'Will (Thelema)',
    glyph: '🜂',
    color: '#e85d3f',
    domain: 'Fire / Positive Pole / Wands',
    description: 'Pure directed force, solar sovereignty, and Nietzschean self-overcoming.'
  },
  fluid: {
    name: 'Magnetic Fluid',
    glyph: '🜄',
    color: '#4ea3d9',
    domain: 'Water / Mesmerism / Cups',
    description: 'Mesmer-Eyes’s universal subtle tide — sympathy, trance, crimson flow, and Amor Fati.'
  },
  fascination: {
    name: 'Fascination (Logos)',
    glyph: '🜁',
    color: '#e6c35c',
    domain: 'Air / Hypnotism / Swords',
    description: 'Puysé-Gourd’s lucid somnambulism, Tahuti’s craft of words, and piercing clarity.'
  },
  matter: {
    name: 'Prima Materia',
    glyph: '🜃',
    color: '#9c7a54',
    domain: 'Earth / Coagulation / Disks',
    description: 'Lead, sweatshop stitches, red pavement, and unfeathered chicken awaiting transmutation.'
  },
  silence: {
    name: 'Silence (Harpocrates)',
    glyph: '☉',
    color: '#b894f6',
    domain: 'Spirit / 0 = 2 / Abyss',
    description: 'The equilibrium of perfection; the motionless eye inside the hypnotic pendulum.'
  }
};

export interface GeomanticFigure {
  name: string;
  latinMeaning: string;
  rows: [1 | 2, 1 | 2, 1 | 2, 1 | 2]; // 1 = single dot (active), 2 = double dot (passive)
  planet: string;
  element: string;
  toronnoAppReading: string;
}

export const GEOMANTIC_FIGURES: GeomanticFigure[] = [
  { name: 'Via', latinMeaning: 'The Way', rows: [1, 1, 1, 1], planet: 'Luna', element: 'Water', toronnoAppReading: 'Keep wading through the crimson slush. Your socks are already ruined; enlightenment is 40 metres north.' },
  { name: 'Populus', latinMeaning: 'The People', rows: [2, 2, 2, 2], planet: 'Luna', element: 'Water', toronnoAppReading: 'The streets are empty except for two stray cats and three existentialists. Still counts as a crowd in Toronno.' },
  { name: 'Fortuna Major', latinMeaning: 'Greater Fortune', rows: [2, 2, 1, 1], planet: 'Sol', element: 'Fire', toronnoAppReading: 'Solar grace descends! You will find an unusually dignified unfeathered drumstick within three blocks.' },
  { name: 'Fortuna Minor', latinMeaning: 'Lesser Fortune', rows: [1, 1, 2, 2], planet: 'Sol', element: 'Fire', toronnoAppReading: 'Fleeting luck — like getting a seat on the Spadina streetcar before it dematerializes into the Astral Plane.' },
  { name: 'Acquisitio', latinMeaning: 'Gain', rows: [2, 1, 2, 1], planet: 'Jupiter', element: 'Air', toronnoAppReading: 'Something enters your shroud-pocket. Check behind black limestone buttresses.' },
  { name: 'Amissio', latinMeaning: 'Loss', rows: [1, 2, 1, 2], planet: 'Venus', element: 'Fire', toronnoAppReading: 'Let go of the sewing thimble. What falls into the red liquid belongs to Malkuth.' },
  { name: 'Puella', latinMeaning: 'The Girl', rows: [1, 2, 1, 1], planet: 'Venus', element: 'Air', toronnoAppReading: 'Harmony near Queen West or Trinity Bellwoods. Do not ask Coalbucket about romance.' },
  { name: 'Puer', latinMeaning: 'The Boy', rows: [1, 1, 2, 1], planet: 'Mars', element: 'Fire', toronnoAppReading: 'Rash Martian impulse! Ideal for arguing with dragons in the Distillery.' },
  { name: 'Albus', latinMeaning: 'White', rows: [2, 2, 1, 2], planet: 'Mercury', element: 'Water', toronnoAppReading: 'Quiet clarity. Someone in Philosopher’s Walk has a subtle footnote for you.' },
  { name: 'Rubeus', latinMeaning: 'Red', rows: [2, 1, 2, 2], planet: 'Mars', element: 'Fire', toronnoAppReading: 'Everything in this city is already ankle-deep in red liquid. Rubeus says: lean into it.' },
  { name: 'Laetitia', latinMeaning: 'Joy', rows: [1, 2, 2, 2], planet: 'Jupiter', element: 'Fire', toronnoAppReading: 'A rare bearded smile cracks the night. Knee-Ache approves of this dance.' },
  { name: 'Tristitia', latinMeaning: 'Sorrow', rows: [2, 2, 2, 1], planet: 'Saturn', element: 'Earth', toronnoAppReading: 'Saturnian weight. Twelve hours sewing wizard sleeves will do that; check Union Crypt.' },
  { name: 'Carcer', latinMeaning: 'Prison', rows: [1, 2, 2, 1], planet: 'Saturn', element: 'Earth', toronnoAppReading: 'Bound by habit — or locked inside a sweatshop quota. Break the circle by stepping indoors.' },
  { name: 'Conjunctio', latinMeaning: 'Conjunction', rows: [2, 1, 1, 2], planet: 'Mercury', element: 'Air', toronnoAppReading: 'Opposites meet in Allan Gardens or the Citadel. Combine two contrary aspects.' },
  { name: 'Caput Draconis', latinMeaning: 'Head of the Dragon', rows: [2, 1, 1, 1], planet: 'North Node', element: 'Earth', toronnoAppReading: 'An auspicious doorway opens. Look upward toward The Citadel spire.' },
  { name: 'Cauda Draconis', latinMeaning: 'Tail of the Dragon', rows: [1, 1, 1, 2], planet: 'South Node', element: 'Fire', toronnoAppReading: 'Burn the old map. Every ending is secretly an over-caffeinated beginning.' }
];
