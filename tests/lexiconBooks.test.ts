// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  LEXICON_BOOKS,
  LEXICON_BOOK_BY_ID,
  getBookstoreLexiconBooks,
  getLexiconBooksForBookstore,
  getLexiconBooksForCharacter,
  getLexiconBooksForPlace
} from '../src/data/lexiconBooks';
import { BOOKSTORES, BOOK_RARITY_META, EDGY_BOOKS, getBookRarity, type BookRarity } from '../src/data/shopsAndEvents';
import { EXTRA_BOOKSTORES, EXTRA_EDGY_BOOKS } from '../src/data/bookstoreExpanded';
import { GIFT_BOOKS } from '../src/data/specialVisits';
import { CINEMA_DIRECTOR_BOOKS } from '../src/data/cinemaDirectors';
import { DILLON_SELF_BOOKS } from '../src/data/dillonSelfBooks';
import { NPCS } from '../src/data/npcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { BUILDINGS } from '../src/data/worldMap';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';

// Canonical 858-entry lexicon word list embedded verbatim so vitest is 100% self-contained in git.
const CANONICAL_VOCAB_WORDS: string[] = [
  "prevaricate",
  "incorrigible",
  "florid",
  "confabulation",
  "disbar",
  "facetious",
  "neglect",
  "gooner",
  "actuary",
  "raison d'être",
  "dipole",
  "reputation",
  "excitatory",
  "myelinated",
  "axon",
  "exhibitory",
  "exiguous",
  "conniving",
  "amenable",
  "recompense",
  "exigencies",
  "to be in thrall to sb./sth.",
  "looming",
  "pesky",
  "detachment",
  "imperceptive",
  "de novo",
  "ablation",
  "commissurotomy",
  "spurious",
  "dichotomy",
  "transduce",
  "espousal",
  "incompossible",
  "prosody",
  "insult",
  "adage",
  "predilution",
  "predilection",
  "Headlong",
  "neonate",
  "decussate",
  "piecemeal",
  "bipartite",
  "conspecifics",
  "knee jerk",
  "haddock",
  "to stunt",
  "embolden",
  "palpable",
  "penumbra",
  "inanimateness",
  "supervenience",
  "accountability",
  "connexion",
  "connexional",
  "congealed",
  "deplore",
  "prerogative",
  "flabbergast",
  "flabbergasted",
  "lattice",
  "condone",
  "rigmarole",
  "agog",
  "unrelenting",
  "malfeasance",
  "Malfatti",
  "perusal",
  "sequestered",
  "Sequani",
  "sequester",
  "Turnover",
  "stultification",
  "stultify",
  "Kirmes",
  "provenance",
  "Vervollständigung",
  "Treibgut",
  "to peruse",
  "viz.",
  "kludge",
  "to wean",
  "hoary",
  "interstice",
  "propensity",
  "betray",
  "bogan",
  "impounded",
  "dinghies",
  "compersion",
  "beyond my ken",
  "motormouth",
  "outré",
  "dandy",
  "copy",
  "yayo",
  "congregate",
  "yob",
  "admiration",
  "pity",
  "cohort",
  "to accost",
  "dillaby",
  "chafe",
  "nodules",
  "sartorial",
  "luvvie",
  "to con",
  "wholesome",
  "rung",
  "decoy",
  "ruse",
  "bric-a-brac",
  "sloganeer",
  "sloganeering",
  "martial law",
  "compunction",
  "to fete",
  "berth",
  "shellacking",
  "tightrope",
  "abstention",
  "asinine",
  "indistinction",
  "glum",
  "ignominy",
  "kingfisher",
  "bogeyman",
  "bawdy",
  "gnat",
  "to peg",
  "repulse",
  "retract",
  "alogia",
  "conjecture",
  "traipse",
  "Gale",
  "taxonomy",
  "delve",
  "conation",
  "clingy",
  "Cobb",
  "moat",
  "larceny",
  "disuse",
  "steadfastness",
  "derivation",
  "retainer",
  "dire",
  "concertation",
  "imminence",
  "hermeneutic",
  "semiotics",
  "Widget",
  "Dingsbums",
  "doodad",
  "to hone",
  "honing",
  "giddy",
  "eschew",
  "to woo",
  "proliferation",
  "domineer",
  "olm",
  "repose",
  "vacillate",
  "waver",
  "insensate",
  "presumption",
  "telling",
  "tell",
  "Doggone",
  "disdain",
  "shyster",
  "flummox",
  "telic",
  "allusive",
  "gab",
  "gap",
  "to gap",
  "yap",
  "Prolix",
  "hoax",
  "aft",
  "editorialize",
  "suasion",
  "luster",
  "cease",
  "to glom",
  "ailment",
  "perpetrator",
  "booger",
  "prevalent",
  "gauze",
  "plume",
  "median",
  "apologist",
  "familiar",
  "rhinestone",
  "to balk",
  "to mull",
  "shrink",
  "sappy",
  "deft",
  "contrivance",
  "slipshod",
  "contrivances",
  "groundswell",
  "rash",
  "chigger-weed",
  "chigger",
  "resourceful",
  "quilt",
  "contingent",
  "suckerfish",
  "succade",
  "suckage",
  "suck out sth.",
  "Inspiration",
  "aspiration",
  "expiration",
  "grandiose",
  "suss",
  "suss (out) that",
  "demeanor",
  "contentment",
  "shuck",
  "jive",
  "self-importance",
  "titration",
  "establish",
  "turbot",
  "glasswort",
  "iconic",
  "ionic",
  "iconoclast",
  "cuttlefish",
  "miniscule",
  "uncontrived",
  "whimsical",
  "wishbone",
  "verity",
  "to comfort",
  "contention",
  "effacement",
  "defensiveness",
  "defensive",
  "loggerhead",
  "contemn",
  "unfussy",
  "gormless",
  "lummox",
  "suffice",
  "catenary",
  "linger",
  "implacable",
  "tacit",
  "to leapfrog",
  "testy",
  "custodial",
  "custodian",
  "cane",
  "weaponise",
  "Mulberry",
  "fluke",
  "tattletale",
  "wop",
  "glob",
  "reconnaissance",
  "finitude",
  "hypervigilance",
  "caveat",
  "vacant",
  "hectic",
  "apprehensive",
  "paramount",
  "gormandize",
  "claymation",
  "claybank",
  "claybrick",
  "ledger",
  "mardy",
  "bluster",
  "clangorous",
  "clangor",
  "actualize",
  "exposition",
  "Beast",
  "compounded",
  "whelp",
  "Welp",
  "well",
  "predicament",
  "benevolent",
  "to eke",
  "remorse",
  "ulterior",
  "wholehearted",
  "endorsement",
  "overtly",
  "confidence",
  "license",
  "fallible",
  "warring",
  "truancy",
  "gurney",
  "incisor",
  "blunt",
  "helter-skelter",
  "ROW",
  "dust-up",
  "heyday",
  "snag",
  "thaw",
  "antidote",
  "charade",
  "nigrostriatal",
  "Niggliit",
  "acerbity",
  "amplitude",
  "precentor",
  "presentor",
  "preventer",
  "liminal",
  "schtum",
  "maison de plaisance",
  "equanimity",
  "heretofore",
  "distinct",
  "exultation",
  "capability",
  "pettiness",
  "inference",
  "rapture",
  "infraction",
  "stock",
  "banjaxed",
  "to insulate",
  "country bumpkin",
  "alien",
  "base",
  "agate",
  "profuse",
  "admixture",
  "prolixity",
  "abrogate",
  "Providence",
  "consternation",
  "constable on the beat",
  "slicker",
  "conceit",
  "pine after sb./sth.",
  "runner",
  "appraisal",
  "insufferable",
  "briar",
  "prevailing",
  "austere",
  "privation",
  "epidural",
  "brouhaha",
  "orchard",
  "sophistry",
  "to retch",
  "odiferous",
  "drawl",
  "disarray",
  "rapprochement",
  "agronomic",
  "kayfabe",
  "Footloose",
  "afoot",
  "somite",
  "shibboleth",
  "bromide",
  "ensign",
  "boffin",
  "Fallopian",
  "clandestine",
  "cavil",
  "peckerhead",
  "delinquencies",
  "to roil",
  "limpid",
  "plinth",
  "precipice",
  "stay put",
  "spudger",
  "procreate",
  "rhododendron",
  "rein in sth.",
  "undeterred",
  "peony",
  "boondocks",
  "glib",
  "limerence",
  "grouse",
  "suave",
  "fawn",
  "portcullis",
  "luge",
  "buggery",
  "penchant",
  "wily",
  "inert",
  "alleged",
  "succinct",
  "reciprocation",
  "conundrum",
  "Indignation",
  "indignity",
  "ruddy",
  "stool",
  "candid",
  "babbling",
  "bevy",
  "TAT",
  "gewgaw",
  "commensurable",
  "bigot",
  "unleavened bread",
  "mien",
  "betoken",
  "amend",
  "requiescat",
  "inquest",
  "gyre",
  "codpiece",
  "unbegotten",
  "serf",
  "containment",
  "demiurge",
  "song",
  "admire",
  "nightcap",
  "night",
  "anon",
  "cloying",
  "cloying sentimentality",
  "bugaboo",
  "rutabaga",
  "grindhouse",
  "Karfreitag",
  "Passion",
  "anbieten",
  "andienen",
  "tuition",
  "pants sb.",
  "goad",
  "abetted",
  "ardour",
  "usherette",
  "schooler",
  "mainline",
  "dollop",
  "eddy",
  "vex",
  "buffeted",
  "to plod",
  "betrothed",
  "insipid",
  "ungainly",
  "situation",
  "uptake",
  "covert",
  "divulgation",
  "testate",
  "concoction",
  "behold sb./sth.",
  "Behold",
  "chorister",
  "Cripes",
  "penitent",
  "upstart",
  "verbiage",
  "composure",
  "reticence",
  "erstwhile",
  "plaything",
  "pollyannaish",
  "channel",
  "reckoning",
  "untended",
  "unflappable",
  "vacillation",
  "aplomb",
  "supplicant",
  "Bittsteller",
  "flustered",
  "comeuppance",
  "one-upmanship",
  "deadened",
  "nimbleness",
  "flummoxed",
  "jeopardy",
  "fringe",
  "setback",
  "cocksure",
  "uptight",
  "uptempo jazz",
  "dejection",
  "solicitor",
  "inhere",
  "gie sb. sth.",
  "gie",
  "vagrancy",
  "vulpine",
  "Mull",
  "quip",
  "quip-quip",
  "apple cart",
  "coalesce",
  "premonition",
  "Zwickmühle",
  "haberdasher",
  "deftness",
  "stymie",
  "miasma",
  "invigorating",
  "bailiwick",
  "labyrinthine",
  "abrasive",
  "vicissitude",
  "quixotic",
  "humdrum",
  "turf",
  "asocial",
  "recant sth.",
  "germane",
  "to fledge",
  "to gouge",
  "snapped",
  "rejoinder",
  "martinet",
  "bobcat",
  "prior",
  "to rubbish",
  "speckle",
  "ribaldry",
  "lede",
  "Wachsfigur",
  "ginormous",
  "adenoidal",
  "depose",
  "Ð",
  "deposition",
  "incredulous",
  "accede",
  "cf.",
  "drifter",
  "quandary",
  "plough",
  "obtuse",
  "flak",
  "prithee",
  "masthead",
  "notoriety",
  "precocious",
  "the runs",
  "unfitting",
  "locker",
  "pilfer",
  "worsening",
  "slippy",
  "to no avail",
  "providential",
  "fleeting",
  "gruffly",
  "raconteur",
  "lozenge",
  "gregarious",
  "claimant",
  "reticent",
  "staunchly",
  "retrograde",
  "saunter",
  "impetus",
  "Impetus",
  "qualm",
  "passerby",
  "flatter",
  "perpendicular",
  "Lent",
  "gung-ho",
  "design",
  "to fray",
  "to allay",
  "foreshorten",
  "relinquishment",
  "callow",
  "drab",
  "ooky",
  "tosh",
  "ferment",
  "bellend",
  "penned",
  "pennaceous",
  "notwithstanding",
  "locutionary",
  "constative",
  "trussing",
  "bristle",
  "sordid",
  "causative",
  "accretion",
  "inchoate",
  "watershed",
  "inrushing",
  "fecundability",
  "fecund",
  "chiaroscuro",
  "propitious",
  "mired",
  "egret",
  "deleterious",
  "obdurate",
  "imponderable",
  "contentual",
  "consensual",
  "Nam",
  "ostensible",
  "prudent",
  "clod",
  "monozygotic",
  "sprightly",
  "spright",
  "curry favor with sb.",
  "harried",
  "hijinks",
  "exacting",
  "ascertain",
  "imperiousness",
  "squalid",
  "coltan",
  "vindication",
  "venal",
  "lickspittle",
  "noggin",
  "drudgery",
  "rabid",
  "tommyrot",
  "upheaval",
  "opprobrious",
  "opprobrium",
  "defy",
  "usury",
  "Fortune",
  "stifled",
  "disenrich",
  "disentangled",
  "veneration",
  "idolatry",
  "maligned",
  "benign",
  "brandished",
  "brandish",
  "quid",
  "cygnet",
  "discord",
  "dumb down",
  "sneer",
  "Muscovite",
  "clingfilm",
  "bang",
  "conurbation",
  "lanky",
  "lany",
  "futurity",
  "jibe",
  "Harrowing",
  "prospect",
  "jeering",
  "Thong",
  "avalanche",
  "naffness",
  "tung",
  "trundle",
  "Schreiner",
  "Sch.F.",
  "Tischler",
  "Gleichgewicht",
  "haggardness",
  "haggard",
  "incessantly",
  "appreciativeness",
  "roost",
  "dogged",
  "pertinacious",
  "tenacious",
  "inquisitorial",
  "prying",
  "unyielding",
  "unsparing",
  "importunate",
  "trenchant",
  "razzmatazz",
  "unterstützen",
  "barroom",
  "näher",
  "Näherin",
  "embiggen",
  "cromulent",
  "vociferously",
  "snubbed",
  "Anmaßung",
  "unoperable",
  "belonging",
  "mopey",
  "clinic",
  "histrionic",
  "vassalage",
  "imprudent",
  "dalliance",
  "nogoodnik",
  "barbs",
  "genannt",
  "genannte",
  "bespoke",
  "BB",
  "B.",
  "ignorami",
  "ignomy",
  "Ignatian",
  "Ignatius",
  "ingodite",
  "ignoble",
  "mayhaps",
  "coven",
  "Verbrennung",
  "akin",
  "soot",
  "sook",
  "yearning",
  "preceptor",
  "vaunted",
  "purl",
  "vantage point",
  "henpecked",
  "contemptible",
  "bilberry",
  "pram",
  "pat",
  "cultist",
  "sham",
  "duff",
  "incurious",
  "fidelity",
  "broach a topic",
  "cladistic",
  "disclosure",
  "fondle",
  "torrid",
  "undue",
  "bleacher",
  "petitioner",
  "recant",
  "Trier",
  "frankincense",
  "bluebird",
  "burp",
  "rapport",
  "Stör",
  "aqueous",
  "lien",
  "officiant",
  "slop",
  "fobbed off",
  "to blag",
  "mealy",
  "Waldmeister",
  "Waldmeisterbowle",
  "startle",
  "languish",
  "compoundable",
  "publican",
  "unstintingly",
  "propulsion",
  "Infragestellung",
  "Zustimmung",
  "Duldung",
  "sluiced",
  "alembic",
  "to found",
  "recurrent",
  "einweisen lassen",
  "einweisen",
  "insidious",
  "tuppence",
  "chattel",
  "scungilli",
  "hag",
  "larrikin",
  "Sonderling",
  "frisson",
  "tarpaulin",
  "slab",
  "by dint of",
  "gust",
  "tack",
  "correspondingly",
  "vexation",
  "parsimony",
  "protean",
  "hauteur",
  "unseemly",
  "blandishment",
  "lopsided",
  "taproot",
  "hapax",
  "enjoin",
  "ruckus",
  "in lieu thereof",
  "dejected",
  "sublated",
  "variegated",
  "inkling",
  "propriety",
  "essential",
  "Bach",
  "stevedore",
  "covet",
  "convoluted",
  "of yore",
  "remission",
  "shellfish",
  "beget",
  "uncreate",
  "effectual",
  "trite",
  "Deliverance",
  "toil",
  "moil",
  "without",
  "ere",
  "effulgent",
  "voluptuous",
  "licentiousness",
  "faggot",
  "Ordinance",
  "henceforth",
  "thenceforward",
  "thenceforth",
  "reverie",
  "relinquish",
  "beguiled",
  "valorisation",
  "bereavement",
  "castigate",
  "impound",
  "zany",
  "knock on wood",
  "inclination",
  "goop",
  "content",
  "frolicking",
  "frolicked",
  "experiential"
];

function normalizeTerm(entry: string): string {
  let s = entry.trim();
  if (s === 'to be in thrall to sb./sth.') return 'in thrall to';
  if (s === 'suss (out) that') return 'suss out that';
  s = s
    .replace(/\s+sb\.\/sth\.$/i, '')
    .replace(/\s+sb\.\s+sth\.$/i, '')
    .replace(/\s+sb\.$/i, '')
    .replace(/\s+sth\.$/i, '');
  return s.trim();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
}

function createMockScene() {
  return {
    getPlayerPose: vi.fn(() => ({ x: -36, z: 38 })),
    syncProgressVisuals: vi.fn(),
    setDialogZoom: vi.fn(),
    applyQualitySettings: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    teleportExterior: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    playSixxerRimCinematic: vi.fn((cb?: () => void) => cb?.()),
    playAstralUberTeleport: vi.fn((_x: number, _z: number, cb?: () => void) => cb?.()),
    forceSpawnSecondaryNpcs: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    getPerformanceStats: vi.fn(() => ({
      fps: 60,
      frameMs: 16.6,
      drawCalls: 42,
      triangles: 24000,
      geometries: 80,
      textures: 24,
      programs: 8,
      pixelRatio: 1.25,
      heapMb: null,
      textureQuality: 'medium',
      detailQuality: 'medium',
      location: 'Toronno Streets'
    })),
    getFps: vi.fn(() => 60)
  } as unknown as ConstructorParameters<typeof GameUI>[2];
}

function createMockSound() {
  const fns: Record<string, ReturnType<typeof vi.fn>> = {
    playDillonSigh: vi.fn(),
    playRegisterChime: vi.fn(),
    playBookstoreSigh: vi.fn(),
    playGothicCue: vi.fn(),
    playTarotUnlocked: vi.fn(),
    getCurrentGuitarTrack: vi.fn(() => null)
  };
  return new Proxy(fns, {
    get(target, prop: string) {
      if (!(prop in target)) target[prop] = vi.fn();
      return target[prop];
    }
  }) as unknown as ConstructorParameters<typeof GameUI>[3];
}

describe('Lexicon Books collection & game integration', () => {
  beforeEach(() => {
    const mem = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
      setItem: (k: string, v: string) => {
        mem.set(k, String(v));
      },
      removeItem: (k: string) => {
        mem.delete(k);
      },
      clear: () => {
        mem.clear();
      }
    });
    document.body.innerHTML = '';
  });

  it('contains 32-42 unique lex_book_* entries with valid metadata and 100% verbatim vocabulary coverage', () => {
    expect(LEXICON_BOOKS.length).toBeGreaterThanOrEqual(32);
    expect(LEXICON_BOOKS.length).toBeLessThanOrEqual(42);

    const ids = new Set<string>();
    const validAspects = new Set(['will', 'fluid', 'fascination', 'matter', 'silence']);
    for (const book of LEXICON_BOOKS) {
      expect(book.id.startsWith('lex_book_')).toBe(true);
      expect(ids.has(book.id)).toBe(false);
      ids.add(book.id);
      expect(book.introText.trim().length).toBeGreaterThan(80);
      expect(book.synopsis).toBe(book.introText);
      expect(book.quote.text.trim().length).toBeGreaterThan(5);
      expect(book.quote.author.trim().length).toBeGreaterThan(2);
      const aspectKeys = Object.keys(book.aspects);
      expect(aspectKeys.length).toBeGreaterThan(0);
      for (const k of aspectKeys) {
        expect(validAspects.has(k)).toBe(true);
      }
    }

    const fullCorpus = LEXICON_BOOKS.map((b) => b.introText).join('\n');
    const missing: string[] = [];
    for (const entry of CANONICAL_VOCAB_WORDS) {
      const term = normalizeTerm(entry);
      const startBoundary = /^[a-zA-Z0-9]/.test(term) ? '(?<![\\p{L}\\p{N}])' : '';
      const endBoundary = /[a-zA-Z0-9]$/.test(term) ? '(?![\\p{L}\\p{N}])' : '';
      const re = new RegExp(startBoundary + escapeRegExp(term) + endBoundary, 'iu');
      if (re.test(fullCorpus)) continue;
      if (/^to\s+/i.test(term)) {
        const bare = term.replace(/^to\s+/i, '');
        const reBare = new RegExp('(?<![\\p{L}\\p{N}])' + escapeRegExp(bare) + '(?![\\p{L}\\p{N}])', 'iu');
        if (reBare.test(fullCorpus)) continue;
      }
      missing.push(entry);
    }

    expect(missing).toEqual([]);
  });

  it('populates all 5 RPG rarity tiers with matching getBookRarity() and escalating lexical weirdness', () => {
    const tiers: BookRarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary'];
    for (const tier of tiers) {
      const inTier = LEXICON_BOOKS.filter((b) => b.rarity === tier);
      expect(inTier.length).toBeGreaterThanOrEqual(6);
    }

    for (const book of LEXICON_BOOKS) {
      expect(getBookRarity(book.id)).toBe(book.rarity);
      expect(BOOK_RARITY_META[book.rarity]).toBeDefined();
    }

    // Spot-check escalating lexical weirdness across tiers
    const corpusByTier = (tier: BookRarity) =>
      LEXICON_BOOKS.filter((b) => b.rarity === tier)
        .map((b) => b.introText)
        .join('\n');

    expect(corpusByTier('common')).toMatch(/\bneglect\b/i);
    expect(corpusByTier('common')).toMatch(/\borchard\b/i);
    expect(corpusByTier('uncommon')).toMatch(/\bbric-a-brac\b/i);
    expect(corpusByTier('uncommon')).toMatch(/\bgormless\b/i);
    expect(corpusByTier('rare')).toMatch(/\bprevaricate\b/i);
    expect(corpusByTier('rare')).toMatch(/\bsupervenience\b/i);
    expect(corpusByTier('epic')).toMatch(/\bcommissurotomy\b/i);
    expect(corpusByTier('epic')).toMatch(/Gleichgewicht/);
    expect(corpusByTier('epic')).toMatch(/Waldmeisterbowle/);
    expect(corpusByTier('legendary')).toMatch(/\bdillaby\b/i);
    expect(corpusByTier('legendary')).toMatch(/\bingodite\b/i);
    expect(corpusByTier('legendary')).toMatch(/\bcromulent\b/i);
    expect(corpusByTier('legendary')).toContain('Ð');
  });

  it('distributes books across all 12 bookstores, diverse characters, and 10+ buildings with valid IDs', () => {
    const validBookstoreIds = new Set([...BOOKSTORES, ...EXTRA_BOOKSTORES].map((b) => b.id));
    const validCharacterIds = new Set([...NPCS.map((n) => n.id), ...EXTRA_WANDERERS.map((w) => w.id)]);
    const validBuildingIds = new Set(BUILDINGS.map((b) => b.id));

    const bookstoreBooks = getBookstoreLexiconBooks();
    const characterBooks = LEXICON_BOOKS.filter((b) => b.distribution.kind === 'character');
    const placeBooks = LEXICON_BOOKS.filter((b) => b.distribution.kind === 'place');

    expect(bookstoreBooks.length).toBeGreaterThanOrEqual(12);
    expect(characterBooks.length).toBeGreaterThanOrEqual(10);
    expect(placeBooks.length).toBeGreaterThanOrEqual(10);

    // Every single bookstore in Toronno gets at least 1 Lexicon Book!
    for (const bsId of validBookstoreIds) {
      expect(getLexiconBooksForBookstore(bsId).length).toBeGreaterThanOrEqual(1);
    }

    for (const book of LEXICON_BOOKS) {
      if (book.distribution.kind === 'bookstore') {
        expect(validBookstoreIds.has(book.distribution.bookstoreId)).toBe(true);
      } else if (book.distribution.kind === 'character') {
        expect(validCharacterIds.has(book.distribution.npcId)).toBe(true);
      } else {
        expect(validBuildingIds.has(book.distribution.buildingId)).toBe(true);
      }
    }
  });

  it('acquires Lexicon Books via GameStore.acquireLexiconBook, grants occult aspects, and persists cleanly', () => {
    const store = new GameStore(createInitialSaveState());
    const baseAspects = store.getPlayerAspects();
    const legendaryBook = LEXICON_BOOK_BY_ID.get('lex_book_41')!;
    expect(legendaryBook).toBeDefined();

    const toasts: string[] = [];
    store.subscribe((ev) => {
      if (ev.type === 'toast') toasts.push(ev.title);
    });

    const first = store.acquireLexiconBook(legendaryBook.id);
    expect(first.ok).toBe(true);
    expect(store.state.ownedBookIds).toContain(legendaryBook.id);
    expect(toasts.some((t) => t.includes(legendaryBook.title))).toBe(true);

    // Duplicate acquisition rejected cleanly
    const second = store.acquireLexiconBook(legendaryBook.id);
    expect(second.ok).toBe(false);
    expect(second.alreadyOwned).toBe(true);

    // Aspects increased by exact book aspects
    const nextAspects = store.getPlayerAspects();
    for (const [asp, delta] of Object.entries(legendaryBook.aspects)) {
      expect(nextAspects[asp as keyof typeof nextAspects]).toBe(
        baseAspects[asp as keyof typeof baseAspects] + (delta ?? 0)
      );
    }

    // Persistence round-trip
    const reloaded = new GameStore();
    expect(reloaded.loadSavedGame()).toBe(true);
    expect(reloaded.state.ownedBookIds).toContain(legendaryBook.id);
  });

  it('wires Lexicon Books into bookstores, NPC/wanderer modals, building altars, Book Stash, and Debug Add All Books', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const state = createInitialSaveState();
    state.phase = 'exploring_night';
    state.dollars = 500;
    const store = new GameStore(state);
    const sound = createMockSound();
    const ui = new GameUI(root, store, createMockScene(), sound);

    // 1. Bookstore displays its assigned Lexicon Book
    ui.openBookstore('book_queen');
    const queenLex = getLexiconBooksForBookstore('book_queen')[0];
    expect(root.querySelector(`[data-action="buy-book"][data-book="${queenLex.id}"]`)).not.toBeNull();

    // 2. Character (NPC) modal lets Dillon claim held Lexicon Book + triggers sigh on rare+
    ui.openNpc('npc_babalon');
    const babalonBook = getLexiconBooksForCharacter('npc_babalon')[0];
    const npcClaimBtn = root.querySelector<HTMLButtonElement>(
      `[data-action="claim-lexicon-book"][data-book="${babalonBook.id}"]`
    );
    expect(npcClaimBtn).not.toBeNull();
    npcClaimBtn!.click();
    expect(store.state.ownedBookIds).toContain(babalonBook.id);
    expect(sound.playDillonSigh).toHaveBeenCalled();

    // 3. Wanderer modal lets Dillon claim held Lexicon Book (after advancing multi-beat greeting if needed)
    ui.openWanderer('wanderer_carl_hung_up');
    while (root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')) {
      root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]')!.click();
    }
    const carlBook = getLexiconBooksForCharacter('wanderer_carl_hung_up')[0];
    const wClaimBtn = root.querySelector<HTMLButtonElement>(
      `[data-action="claim-lexicon-book"][data-book="${carlBook.id}"]`
    );
    expect(wClaimBtn).not.toBeNull();
    wClaimBtn!.click();
    expect(store.state.ownedBookIds).toContain(carlBook.id);

    // 4. Place / Altar modal displays shelved Lexicon Book discovery card
    ui.openAltar('citadel');
    const citadelBook = getLexiconBooksForPlace('citadel')[0];
    expect(root.textContent).toContain('Shelved Volume Found');
    const placeClaimBtn = root.querySelector<HTMLButtonElement>(
      `[data-action="claim-lexicon-book"][data-book="${citadelBook.id}"]`
    );
    expect(placeClaimBtn).not.toBeNull();
    placeClaimBtn!.click();
    expect(store.state.ownedBookIds).toContain(citadelBook.id);

    // 5. Relics Book Collection renders collected Lexicon Books with intro text & rarity badges
    store.state.collectedCardIds.push('major_21');
    store.state.totalStepsInBlood = 36;
    ui.render();
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="open-relics"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="relics-tab"][data-tab="books"]')?.click();
    expect(root.textContent).toContain(babalonBook.title);
    expect(root.textContent).toContain(citadelBook.introText);

    // 6. Debug Add All Books grants ALL bookstore + lexicon books
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-add-all-books"]')?.click();
    expect(store.state.ownedBookIds.length).toBe(
      EDGY_BOOKS.length +
        EXTRA_EDGY_BOOKS.length +
        LEXICON_BOOKS.length +
        GIFT_BOOKS.length + CINEMA_DIRECTOR_BOOKS.length +
        DILLON_SELF_BOOKS.length
    );
  });
});
