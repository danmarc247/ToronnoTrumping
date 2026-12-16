import { THELEMA_MEETUP_BUILDINGS } from './thelemaQuarrelLines';
import type { BuildingId, BuildingSpec, DistrictId, DistrictSpec, StreetSpec } from '../types/game';
import { PARLOUR_BUILDINGS } from './crowleySalonNpcs';
import { KENNEL } from './phelan';
import { CAVE } from './specialVisits';
import { EMPORIUM } from './greenParsley';
import { NEIGHBOURHOOD_HOUSES } from './extraEnterableBuildings';
import { CINEMA_BUILDINGS } from './cinemaDirectors';
import { BOOKSTORES, PRODUCE_SHOPS } from './shopsAndEvents';
import { EXTRA_BOOKSTORES } from './bookstoreExpanded';

export type OuterDistrictId =
  | 'chinatown_spadina'
  | 'entertainment_district'
  | 'church_wellesley'
  | 'the_beaches_ashbridges'
  | 'humber_valley'
  | 'lawrence_escarpment';

export type WorldDistrictSpec = Omit<DistrictSpec, 'id'> & {
  id: DistrictId | OuterDistrictId;
};

export const WORLD_BOUNDS = {
  minX: -360,
  maxX: 360,
  minZ: -300,
  maxZ: 142,
  lakeStartZ: 138
} as const;

export const TREE_OF_LIFE_POS = { x: -20, z: -34 }; // Queen's Pentacle Park ceremonial oval
export const PLAYER_START_POS = { x: -36, z: 38 }; // Quiet candlelit cobblestone courtyard between Spad-Aina & Univers-Aethyr (away from trams!)

export const STREETS: StreetSpec[] = [
  // East-West Streets (North to South, Escarpment down to Lake Aleister)
  { id: 'lawrence_heights', name: 'Law-Rence & Northern Crestway', axis: 'ew', coord: -276, start: -344, end: 344, width: 9 },
  { id: 'eglinton', name: 'Egg-Linton Avenue & Astral Terrace', axis: 'ew', coord: -236, start: -344, end: 344, width: 9 },
  { id: 'forest_hill', name: 'Forest Seal & Da’ath-isville Gate', axis: 'ew', coord: -196, start: -344, end: 344, width: 8 },
  { id: 'st_clair', name: 'St. Clairvoyance Avenue & Ridge', axis: 'ew', coord: -162, start: -344, end: 344, width: 8 },
  { id: 'dupont', name: 'Du-Pontiff Escarpment Way', axis: 'ew', coord: -124, start: -342, end: 342, width: 7 },
  { id: 'davenport', name: 'Daven-Port Ridge', axis: 'ew', coord: -92, start: -342, end: 342, width: 7 },
  { id: 'bloor', name: 'Bloo-Ur Street & The Dan-Fourth', axis: 'ew', coord: -62, start: -344, end: 344, width: 10 },
  { id: 'college', name: 'Collegium & Carl-Tome Street', axis: 'ew', coord: -34, start: -342, end: 342, width: 8 },
  { id: 'gerrard', name: 'Ger-Ward Lantern Walk', axis: 'ew', coord: -18, start: -338, end: 338, width: 7 },
  { id: 'dundas', name: "Dun-Da'ath Street", axis: 'ew', coord: -4, start: -344, end: 344, width: 8 },
  { id: 'queen', name: 'Queen of Disks Street', axis: 'ew', coord: 24, start: -344, end: 344, width: 9 },
  { id: 'adelaide', name: 'Adel-Aiwass & Rich-Moon Lane', axis: 'ew', coord: 37, start: -338, end: 338, width: 7 },
  { id: 'king', name: 'King Sol Street', axis: 'ew', coord: 50, start: -344, end: 344, width: 9 },
  { id: 'front', name: 'Astral Front Street', axis: 'ew', coord: 76, start: -340, end: 340, width: 9 },
  { id: 'harbourfront', name: "Queen's Key Quay & Harbour-Veil", axis: 'ew', coord: 102, start: -344, end: 344, width: 10 },
  { id: 'island_esplanade', name: 'Toronno Isles Ferry Esplanade', axis: 'ew', coord: 120, start: -344, end: 344, width: 9 },
  { id: 'queens_quay_boardwalk', name: 'Lake Aleister Seawall Walk', axis: 'ew', coord: 131, start: -344, end: 344, width: 7 },

  // North-South Streets (West to East, Umbra-Humber to The Bleaches & Scarab-Borough Bluffs)
  { id: 'humber_river_trail', name: 'Umbra-Humber River & Old Mill-Stone Trail', axis: 'ns', coord: -336, start: -284, end: 133, width: 9 },
  { id: 'humber_promenade', name: 'Umbra-Humber Mist Promenade', axis: 'ns', coord: -294, start: -284, end: 133, width: 9 },
  { id: 'high_park_labyrinth', name: 'High Path Labyrinth Walk', axis: 'ns', coord: -248, start: -284, end: 133, width: 8 },
  { id: 'parkside', name: 'Paroketh-Side Oak Promenade', axis: 'ns', coord: -196, start: -284, end: 133, width: 8 },
  { id: 'roncesvalles', name: 'Runes-Valles Ridge', axis: 'ns', coord: -148, start: -284, end: 133, width: 8 },
  { id: 'dufferin', name: 'Dusk-Erin Iron Avenue', axis: 'ns', coord: -124, start: -282, end: 133, width: 7 },
  { id: 'ossington', name: 'Osiris-Ton & Trinitarian Way', axis: 'ns', coord: -96, start: -282, end: 133, width: 7 },
  { id: 'bathurst', name: 'Bath-Thirst Viaduct Way', axis: 'ns', coord: -76, start: -282, end: 133, width: 8 },
  { id: 'spadina', name: 'Spad-Aina Avenue', axis: 'ns', coord: -56, start: -284, end: 133, width: 10 },
  { id: 'university', name: 'Univers-Aethyr Avenue', axis: 'ns', coord: -20, start: -284, end: 133, width: 12 },
  { id: 'bay', name: 'Bay of Binah Street', axis: 'ns', coord: 12, start: -284, end: 133, width: 8 },
  { id: 'yonge', name: 'Yonge-Aeon Street', axis: 'ns', coord: 40, start: -284, end: 133, width: 9 },
  { id: 'church', name: 'Church of Thelema Row', axis: 'ns', coord: 56, start: -282, end: 133, width: 7 },
  { id: 'jarvis', name: 'Jar-Vis Street', axis: 'ns', coord: 72, start: -282, end: 133, width: 8 },
  { id: 'parliament', name: 'Parley-Ment & Lower Dawn', axis: 'ns', coord: 104, start: -282, end: 133, width: 8 },
  { id: 'broadview', name: 'Broad-Veil Overlook', axis: 'ns', coord: 144, start: -284, end: 133, width: 8 },
  { id: 'pape', name: 'Papyrus Lantern Boulevard', axis: 'ns', coord: 196, start: -284, end: 133, width: 8 },
  { id: 'leslieville_kilns', name: 'Lesser-Veil Ash-Kiln Lane', axis: 'ns', coord: 244, start: -284, end: 133, width: 8 },
  { id: 'bluffs_overlook', name: 'Scarab-Borough Bluffs Promenade', axis: 'ns', coord: 294, start: -284, end: 133, width: 9 },
  { id: 'beaches_ashbridges', name: 'The Bleaches & Ash-Bridges Boardwalk', axis: 'ns', coord: 336, start: -284, end: 133, width: 9 }
];

export const DISTRICTS: WorldDistrictSpec[] = [
  {
    id: 'spadina',
    name: 'Spad-Aina Garment Abyss',
    torontoName: 'Spad-Aina & Vestment District',
    x: -56,
    z: 46,
    radius: 26,
    flavor: 'Twelve-hour looms stitching midnight shrouds for wizards who never tip.'
  },
  {
    id: 'harbourfront',
    name: 'Harbour-Veil Black Quay',
    torontoName: 'Harbour-Veil & The Citadel Precinct',
    x: -22,
    z: 92,
    radius: 30,
    flavor: 'Lake Aleister laps like ink against stone piers while The Citadel pierces the clouds.'
  },
  {
    id: 'financial',
    name: 'Bay of Binah Obsidian Necropolis',
    torontoName: 'Fiduciary Abyss District',
    x: 12,
    z: 56,
    radius: 26,
    flavor: 'Black granite spires of ruined coin barons, echoing with wet steps and falling lightning.'
  },
  {
    id: 'queen_west',
    name: 'Queen-Hex West Velvet Quarter',
    torontoName: 'Queen of Disks West',
    x: -66,
    z: 24,
    radius: 24,
    flavor: 'Candlelit salons of hypnotists, poets, scarlet women, and overpriced arcane espresso.'
  },
  {
    id: 'kensington',
    name: 'Kensing-Tome Wax Bazaar',
    torontoName: 'Kensing-Tome Market',
    x: -52,
    z: -12,
    radius: 22,
    flavor: 'Crooked alleys heaped with beeswax, unfeathered poultry, and dubious lodestones.'
  },
  {
    id: 'yonge_dundas',
    name: "Yonge-Aeon & Dun-Da'ath Pan-Crossroads",
    torontoName: "Yonge-Aeon & Dun-Da'ath Square",
    x: 40,
    z: -4,
    radius: 22,
    flavor: 'Blazing sigil banners and horned street preachers shouting paradoxes into the crimson mist.'
  },
  {
    id: 'st_lawrence',
    name: 'St. Law-Rence Star Quarter',
    torontoName: 'St. Law-Rence Market & Old Sigil Town',
    x: 68,
    z: 66,
    radius: 24,
    flavor: 'Old brick arches weeping starlight into subterranean cisterns.'
  },
  {
    id: 'distillery',
    name: 'Alembic Alchemical Ward',
    torontoName: 'Alembic Brick-Kiln Quarter',
    x: 104,
    z: 54,
    radius: 24,
    flavor: 'Copper alembics, sulfurous steam, and a dragon arguing tax law beside the kilns.'
  },
  {
    id: 'queens_park',
    name: "Queen's Pentacle Park: The Sephirotic Circle",
    torontoName: "Queen's Pentacle Park",
    x: -20,
    z: -34,
    radius: 24,
    flavor: 'An ancient circular plaza waiting for the Tree of Life to split the red pavement.'
  },
  {
    id: 'uoft',
    name: "Philosopher's Cloister & Old Collegium",
    torontoName: 'Univers-Aethyr of Toronno',
    x: -38,
    z: -50,
    radius: 22,
    flavor: 'Gothic quad arches where melancholic sages walk alone with hooded lanterns.'
  },
  {
    id: 'bloor_yorkville',
    name: 'Bloo-Ur Crystal Precinct',
    torontoName: 'Bloo-Ur & Yod-Ville & R.O.M.',
    x: -10,
    z: -64,
    radius: 24,
    flavor: 'Jagged obsidian crystal facades guarding stolen Egyptian steles and mesmeric veils.'
  },
  {
    id: 'casa_loma_ridge',
    name: 'Casa Lumina Obsidian Bastion',
    torontoName: 'Casa Lumina & Daven-Port Ridge',
    x: -62,
    z: -94,
    radius: 24,
    flavor: 'A stark crenellated citadel crowning the northern escarpment above Toronno.'
  },
  {
    id: 'trinity_bellwoods',
    name: 'Trinitarian Birch Hollow',
    torontoName: 'Trinitarian Bell-Woods Park',
    x: -96,
    z: 24,
    radius: 24,
    flavor: 'White birches drinking from red pools beneath the Door of Venus.'
  },
  {
    id: 'lower_don',
    name: 'Lower Dawn Crimson Canal',
    torontoName: 'Lower Dawn Valley & Viaduct',
    x: 100,
    z: -36,
    radius: 26,
    flavor: 'Slow crimson currents under stone bridges where jackal shadows and scarabs gather.'
  },
  {
    id: 'annex',
    name: 'The Ankh-Ex Book Ward',
    torontoName: 'The Ankh-Ex & Du-Pontiff Ridge',
    x: -76,
    z: -124,
    radius: 28,
    flavor: 'Victorian gables leaning under secondhand Knee-Ache folios, wet elm leaves, and whispering porch lamps.'
  },
  {
    id: 'little_italy',
    name: 'Little Hermetica Lantern Arcade',
    torontoName: 'Collegium West & Bath-Thirst',
    x: -116,
    z: -34,
    radius: 28,
    flavor: 'Strings of amber paper lanterns trembling above espresso steam, copper bells, and midnight tarocco tables.'
  },
  {
    id: 'liberty_foundry',
    name: 'Liber-T Village Foundry',
    torontoName: 'Liber-T Village & Western Rail',
    x: -136,
    z: 68,
    radius: 28,
    flavor: 'Soot-blackened brick smokestacks and ironworks humming softly toward the dark harbour mist.'
  },
  {
    id: 'cabbagetown',
    name: 'Qabalah-Town Gables',
    torontoName: 'Qabalah-Town & Parley-Ment North',
    x: 112,
    z: -74,
    radius: 28,
    flavor: 'Steep slate roofs, wrought-iron gates, and nocturnal gardeners pruning moonlit nightshade.'
  },
  {
    id: 'riverdale_viaduct',
    name: 'River-Veil & Bloo-Ur Viaduct',
    torontoName: 'River-Veil & Dawn Ravine Crossing',
    x: 148,
    z: -42,
    radius: 30,
    flavor: 'Monumental stone arches leaping the Dawn Ravine while phantom trains hum through the eastern mist.'
  },
  {
    id: 'corktown',
    name: 'Chalk-Town Gasworks',
    torontoName: 'Chalk-Town & Eastern Quay',
    x: 144,
    z: 54,
    radius: 28,
    flavor: 'Iron gasholders, weathered brick kilns, and low-tide bells where the crimson canal meets the black bay.'
  },
  {
    id: 'roncesvalles',
    name: 'Runes-Valles Ridge',
    torontoName: 'Runes-Valles & High Path Boundary',
    x: -148,
    z: -8,
    radius: 30,
    flavor: 'A steep western avenue of slate spires, clanging streetcars, and dark oaks bordering High Path.'
  },
  {
    id: 'yorkville_cloister',
    name: 'Yod-Ville Cloister',
    torontoName: 'Yod-Ville & Northern Escarpment',
    x: 34,
    z: -120,
    radius: 28,
    flavor: 'Limestone courtyards, velvet-draped salons, and gilded gargoyles watching beneath the Daven-Port cliffs.'
  },
  {
    id: 'high_park_canopy',
    name: 'High Path Oak Canopy',
    torontoName: 'Paroketh-Side & High Path Edge',
    x: -206,
    z: -18,
    radius: 32,
    flavor: 'Ancient black oaks, iron lanterns, and wet red paths curling beside the western forest gates.'
  },
  {
    id: 'fort_york_ramparts',
    name: 'Fort Yod Obsidian Ramparts',
    torontoName: 'Fort Yod & Western Quay',
    x: -186,
    z: 76,
    radius: 30,
    flavor: 'Low stone bastions, signal-lantern masts, and the hollow echo of passing western rail carriages.'
  },
  {
    id: 'danforth_lantern_row',
    name: 'Dan-Fourth Lantern Row',
    torontoName: 'Dan-Fourth & Papyrus East',
    x: 196,
    z: -68,
    radius: 32,
    flavor: 'Hellenic tavernas, warm blue and amber window lamps, and late-night philosophers arguing across the viaduct.'
  },
  {
    id: 'st_clair_escarpment',
    name: 'St. Clairvoyance Escarpment Terrace',
    torontoName: 'St. Clairvoyance & Northern Heights',
    x: -10,
    z: -162,
    radius: 32,
    flavor: 'Wind-swept gothic terraces looking south across all of Toronno’s candlelit spires toward the black lake.'
  },
  {
    id: 'humber_mist_pier',
    name: 'Umbra-Humber Mist Pier',
    torontoName: 'Umbra-Humber Bay & Western Mist Quay',
    x: -318,
    z: 86,
    radius: 42,
    flavor: 'Salt-scented timber jetties and foghorns moaning where the Umbra-Humber river mouth meets the crimson surf.'
  },
  {
    id: 'high_park_outer_labyrinth',
    name: 'High Path Outer Labyrinth',
    torontoName: 'Outer High Path & Umbra-Humber Ridge',
    x: -292,
    z: -72,
    radius: 44,
    flavor: 'Winding black oak trails and mossy iron gates where nocturnal peripatetics argue beneath hanging lanterns.'
  },
  {
    id: 'forest_hill_ravensgate',
    name: 'Forest Seal Ravensgate',
    torontoName: 'Forest Seal & Northern Mansion Ridge',
    x: -168,
    z: -228,
    radius: 44,
    flavor: 'Steep slate chateaux, wrought-iron raven finials, and silent northern avenues draped in indigo mist.'
  },
  {
    id: 'eglinton_astral_observatory',
    name: 'Egg-Linton Astral Observatory',
    torontoName: 'Egg-Linton & Northern Star Terrace',
    x: -10,
    z: -262,
    radius: 46,
    flavor: 'Wind-scoured northern terraces of brass sextants, watchtower braziers, and heretics counting infinite worlds.'
  },
  {
    id: 'rosedale_ravine_shadows',
    name: 'Rosicrucian-Dale Valley Shadows',
    torontoName: 'Rosicrucian-Dale Valley & Moor-Veil Ravine',
    x: 158,
    z: -222,
    radius: 44,
    flavor: 'Moss-dark stone bridges curving over steep cedar hollows where ceremonial magi whisper to passing owls.'
  },
  {
    id: 'leslieville_ash_kilns',
    name: 'Lesser-Veil Ash Kilns',
    torontoName: 'Lesser-Veil & Eastern Brickworks',
    x: 248,
    z: 26,
    radius: 38,
    flavor: 'Smoldering Victorian brick kilns, iron chimneys, and alchemists debating dosage over midnight embers.'
  },
  {
    id: 'scarborough_bluffs_overlook',
    name: 'Scarab-Borough Bluffs Overlook',
    torontoName: 'Eastern Cliffs & Scarab-Borough Promenade',
    x: 326,
    z: -116,
    radius: 44,
    flavor: 'Sheer nocturnal chalk and obsidian cliffs gazing east over the Dawn viaduct and south into the ink-dark lake.'
  },
  {
    id: 'eastern_ferry_esplanade',
    name: "Queen's Key Ferry Esplanade",
    torontoName: "Toronno Isles Ferry Pier & Harbour-Veil Quays",
    x: 68,
    z: 124,
    radius: 42,
    flavor: 'Long stone quays, iron mooring bollards, and lantern-lit ferry slips facing the silhouetted Toronno Isles.'
  },
  {
    id: 'chinatown_spadina',
    name: 'Cinnabar-Town & Spad-Aina Lantern Crossing',
    torontoName: "Cinnabar-Town & Spad-Aina at Dun-Da'ath",
    x: -56,
    z: -6,
    radius: 22,
    flavor: 'Crimson silk lanterns swaying above herbal apothecaries, noodle steam, and late-night streetcar bells.'
  },
  {
    id: 'entertainment_district',
    name: 'King Sol West Theatre & Enchantment Quarter',
    torontoName: 'Enchantment District & King Sol West',
    x: -36,
    z: 54,
    radius: 22,
    flavor: 'Velvet marquees, brick warehouse lofts, and midnight stagehands trading tarot rumors between acts.'
  },
  {
    id: 'church_wellesley',
    name: 'Church of Thelema & Well-Esoterica Spire',
    torontoName: 'Church of Thelema & Well-Esoterica Village',
    x: 56,
    z: -48,
    radius: 22,
    flavor: 'Brick gables, late-night tea parlours, and glowing cabaret posters shivering under the Yonge-Aeon and Bloo-Ur spires.'
  },
  {
    id: 'the_beaches_ashbridges',
    name: 'The Bleaches & Ash-Bridges Boardwalk',
    torontoName: 'The Bleaches & Ash-Bridges Bay',
    x: 322,
    z: 96,
    radius: 44,
    flavor: 'Weathered cedar boardwalks, dark lakeside willows, and fog-muted surf rolling in off eastern Lake Aleister.'
  },
  {
    id: 'humber_valley',
    name: 'Umbra-Humber Valley Mill Gorge',
    torontoName: 'Umbra-Humber River & Old Mill-Stone Valley',
    x: -332,
    z: -192,
    radius: 44,
    flavor: 'Stone mill ruins, mossy footbridges, and echoing nightjars along the western river gorge.'
  },
  {
    id: 'lawrence_escarpment',
    name: 'Law-Rence Crest & Northern Ravine',
    torontoName: 'Law-Rence Heights & Hog-Sphinx Hollow',
    x: 96,
    z: -274,
    radius: 44,
    flavor: 'High pine-crowned ridges watching over all of Toronno’s candlelit towers from the northernmost wall.'
  }
];

export const BUILDINGS: BuildingSpec[] = [
  {
    id: 'sweatshop',
    name: 'Spad-Aina Wizard-Overgarment Sweatshop',
    torontoCounterpart: 'Spad-Aina Garment Lofts (King Sol & Spad-Aina)',
    districtId: 'spadina',
    x: -66,
    z: 42,
    width: 14,
    depth: 12,
    height: 15,
    doorSide: 'east',
    purpose: "Dillon's 12-hour workplace: endless bolts of black wool, chanting sewing machines, and occult HR memos.",
    interiorTheme: 'sweatshop',
    accentColor: '#c98a3a',
    musicMode: 'indoor_traditional',
    miracleBonus: 'matter',
    ambientQuote: {
      text: 'The joy of life consists in the exercise of one’s energies, continual growth, constant change, the enjoyment of every new experience.',
      author: 'Aleister Crowley',
      source: 'The Confessions of Aleister Crowley'
    }
  },
  {
    id: 'citadel',
    name: 'The Citadel',
    torontoCounterpart: '113th Aethyr Needle (Brimstone-er & Astral Front)',
    districtId: 'harbourfront',
    x: -34,
    z: 84,
    width: 15,
    depth: 15,
    height: 68,
    doorSide: 'south',
    purpose: 'The colossal obsidian needle of Toronno. Home of Atu I: The Magus (Tahuti) at the 113th Aethyr Observation Sanctum.',
    interiorTheme: 'citadel',
    accentColor: '#f5c542',
    musicMode: 'citadel',
    miracleBonus: 'fascination',
    ambientQuote: {
      text: 'The Magus is the Word, the Logos, the creator of illusion and the master of the four implements of Magick.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu I)'
    }
  },
  {
    id: 'union_crypt',
    name: 'Unio Mystica Crypt',
    torontoCounterpart: 'Unio Mystica Station (Astral Front & Bay of Binah)',
    districtId: 'financial',
    x: 8,
    z: 84,
    width: 22,
    depth: 12,
    height: 14,
    doorSide: 'south',
    purpose: 'A submerged neoclassical railway cathedral of inverted lanterns and waiting midnight trains.',
    interiorTheme: 'crypt',
    accentColor: '#4c8ca8',
    musicMode: 'indoor_traditional',
    miracleBonus: 'fluid',
    ambientQuote: {
      text: 'One must still have chaos in oneself to be able to give birth to a dancing star.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §5'
    }
  },
  {
    id: 'osgoode_hall',
    name: 'Os-Goode Hall of Ma’at',
    torontoCounterpart: 'Os-Goode Hall (Queen of Disks & Univers-Aethyr)',
    districtId: 'financial',
    x: -10,
    z: 14,
    width: 16,
    depth: 11,
    height: 13,
    doorSide: 'south',
    purpose: 'Halls of legal occultism where hearts are weighed against the Ostrich Feather of Equilibrium.',
    interiorTheme: 'court',
    accentColor: '#4fa876',
    musicMode: 'indoor_traditional',
    miracleBonus: 'fascination',
    ambientQuote: {
      text: 'Nature is not just, according to any theological or ethical idea; but Nature is exact.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu VIII: Adjustment)'
    }
  },
  {
    id: 'velvet_salon',
    name: 'Queen-Hex West Velvet Salon',
    torontoCounterpart: 'Queen-Hex West Bohemian Parlours',
    districtId: 'queen_west',
    x: -74,
    z: 16,
    width: 13,
    depth: 11,
    height: 12,
    doorSide: 'south',
    purpose: 'A crimson-draped salon of Animal Magnetism, Mesmeric Baquets, and Babalon’s intoxicating joy.',
    interiorTheme: 'salon',
    accentColor: '#d9384a',
    musicMode: 'indoor_traditional',
    miracleBonus: 'will',
    ambientQuote: {
      text: 'I want to learn more and more to see as beautiful what is necessary in things; then I shall be one of those who make things beautiful. Amor fati.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §276'
    }
  },
  {
    id: 'wax_foundry',
    name: 'Kensing-Tome Wax-Foundry & Arcane Supplies',
    torontoCounterpart: 'Kensing-Tome Market Apothecary',
    districtId: 'kensington',
    x: -44,
    z: -14,
    width: 12,
    depth: 11,
    height: 11,
    doorSide: 'south',
    purpose: 'Arcane emporium for shapes, candles, lodestones, mesmeric wands, and suspiciously fresh unfeathered poultry.',
    interiorTheme: 'shop',
    accentColor: '#e8a23a',
    musicMode: 'indoor_traditional',
    isShop: true,
    miracleBonus: 'matter',
    ambientQuote: {
      text: 'Magick is the Science and Art of causing Change to occur in conformity with Will.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice, Introduction'
    }
  },
  {
    id: 'distillery_crucible',
    name: 'Alembic Alchemical Crucible',
    torontoCounterpart: 'Good-Hermes & Wort-Craft Distillery',
    districtId: 'distillery',
    x: 94,
    z: 60,
    width: 15,
    depth: 12,
    height: 15,
    doorSide: 'east',
    purpose: 'Victorian stone furnaces where Ignis the Tax-Exempt Dragon distills V.I.T.R.I.O.L. and marries fire with water.',
    interiorTheme: 'crucible',
    accentColor: '#e0642c',
    musicMode: 'indoor_traditional',
    miracleBonus: 'will',
    ambientQuote: {
      text: 'Visita Interiora Terrae Rectificando Invenies Occultum Lapidem.',
      author: 'Basilius Valentinus / Hermetic Maxim',
      source: 'Azoth (cited in The Book of Thoth, Atu XIV)'
    }
  },
  {
    id: 'star_cistern',
    name: 'St. Law-Rence Star-Cistern',
    torontoCounterpart: 'St. Law-Rence Market Hall',
    districtId: 'st_lawrence',
    x: 62,
    z: 68,
    width: 14,
    depth: 11,
    height: 12,
    doorSide: 'south',
    purpose: 'A sunken amphitheater of dark water reflecting constellations that do not exist above the clouds.',
    interiorTheme: 'cistern',
    accentColor: '#69a8e8',
    musicMode: 'indoor_traditional',
    miracleBonus: 'fluid',
    ambientQuote: {
      text: 'All these old letters of my Book are aright; but צ is not the Star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:57'
    }
  },
  {
    id: 'st_james_nave',
    name: 'St. Jachin Secret Nave',
    torontoCounterpart: 'Cathedral Church of St. Jachin (King Sol & Church of Thelema)',
    districtId: 'st_lawrence',
    x: 62,
    z: 40,
    width: 14,
    depth: 16,
    height: 24,
    doorSide: 'south',
    purpose: 'Towering black spire with a whispering pipe organ and silent Hierophantic transmission.',
    interiorTheme: 'nave',
    accentColor: '#c99846',
    musicMode: 'indoor_traditional',
    miracleBonus: 'silence',
    ambientQuote: {
      text: 'Silence is the equilibrium of Perfection; so that Harpocrates is the omniform, universal Key to every mystery soever.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice'
    }
  },
  {
    id: 'allan_glasshouse',
    name: "Aleister's Glass-Gardens Hermetic Conservatory",
    torontoCounterpart: "Aleister's Glass-Gardens (Carl-Tome & Jar-Vis)",
    districtId: 'yonge_dundas',
    x: 82,
    z: -24,
    width: 14,
    depth: 12,
    height: 14,
    doorSide: 'south',
    purpose: 'Black-iron Victorian dome housing luminous night-blooming mandrakes and the Chemical Wedding.',
    interiorTheme: 'glasshouse',
    accentColor: '#76c48a',
    musicMode: 'indoor_traditional',
    miracleBonus: 'fluid',
    ambientQuote: {
      text: 'For I am divided for love’s sake, for the chance of union.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:29'
    }
  },
  {
    id: 'casa_loma',
    name: 'Casa Lumina Obsidian Bastion',
    torontoCounterpart: 'Casa Lumina (Daven-Port Ridge)',
    districtId: 'casa_loma_ridge',
    x: -66,
    z: -102,
    width: 22,
    depth: 14,
    height: 24,
    doorSide: 'south',
    purpose: 'Crenellated gothic fortress crowning the ridge, throne of Sulfur, Aries, and Sovereign Will.',
    interiorTheme: 'bastion',
    accentColor: '#c73a32',
    musicMode: 'indoor_traditional',
    miracleBonus: 'will',
    ambientQuote: {
      text: 'He who cannot obey himself will be commanded. That is the nature of living creatures.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On Self-Overcoming'
    }
  },
  {
    id: 'rom_vault',
    name: 'R.O.M. (Royal Ontar-Aeon) Crystal Vault',
    torontoCounterpart: 'Royal Ontar-Aeon Museum (Bloo-Ur & Avenue of Aethyrs)',
    districtId: 'bloor_yorkville',
    x: -10,
    z: -74,
    width: 18,
    depth: 13,
    height: 17,
    doorSide: 'south',
    purpose: 'Angular black-crystal prism concealing the Stele of Revealing, Egyptian sarcophagi, and the Veil of Paroketh.',
    interiorTheme: 'vault',
    accentColor: '#8d7ae6',
    musicMode: 'indoor_traditional',
    miracleBonus: 'silence',
    ambientQuote: {
      text: 'Above, the gemmed azure is the naked splendour of Nuit; she bends in ecstasy to kiss the secret ardours of Hadit.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:14 (The Stele of Revealing)'
    }
  },
  {
    id: 'philosopher_cloister',
    name: "Philosopher's Walk Cloister",
    torontoCounterpart: "Univers-Aethyr of Toronno & Philosopher's Walk",
    districtId: 'uoft',
    x: -44,
    z: -48,
    width: 13,
    depth: 12,
    height: 14,
    doorSide: 'east',
    purpose: 'Stone cloister of solitary lanterns, bearded psychologists, and Nietzschean hermits.',
    interiorTheme: 'cloister',
    accentColor: '#d4b46a',
    musicMode: 'indoor_traditional',
    miracleBonus: 'fascination',
    ambientQuote: {
      text: 'Whoever fights monsters should see to it that in the process he does not become a monster. And if you gaze long enough into an abyss, the abyss will gaze back into you.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §146'
    }
  },
  {
    id: 'miracle_chapel',
    name: 'Harbour-Veil Chapel of Shapes & Miracles',
    torontoCounterpart: "Queen's Key Quay Pier House",
    districtId: 'harbourfront',
    x: -14,
    z: 95,
    width: 10,
    depth: 8,
    height: 12,
    doorSide: 'east',
    purpose: 'A candle-choked pier chapel offering small miracles, sacred geometry shapes, and magnetic cures.',
    interiorTheme: 'chapel',
    accentColor: '#e6b85c',
    musicMode: 'indoor_traditional',
    isShop: true,
    miracleBonus: 'silence',
    ambientQuote: {
      text: 'There exists a mutual influence between the heavenly bodies, the earth, and animated bodies; a fluid universally diffused is the medium of this influence.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 1–2'
    }
  }
];

// The existing Queen’s Park façade has a single late-game entrance.
export const ORDO: BuildingSpec = {
  id:'ordo_templi_orientis', name:'Ordo Templi Orientis', districtId:'queens_park',
  torontoCounterpart:'Ontario Legislative Building', x:-20, z:-52, width:17, depth:9,
  height:18.5, doorSide:'south', purpose:'A private exhibition of six portraits.',
  interiorTheme:'crypt', accentColor:'#efb667', musicMode:'indoor_traditional',
  ambientQuote:{text:'Six faces. One man. No audience.', author:'Dillon', source:'Queen’s Park'}
};

export const SPECIAL_BUILDINGS: BuildingSpec[] = [
  EMPORIUM, KENNEL, CAVE,
  {
    id: 'thelema_lodge',
    name: 'Toronno Thelema Meetup Hall',
    torontoCounterpart: 'Queen of Disks & Yonge-Aeon Upstairs Lodge',
    districtId: 'yonge_dundas',
    x: THELEMA_MEETUP_BUILDINGS[0].x,
    z: THELEMA_MEETUP_BUILDINGS[0].z,
    width: 9.2,
    depth: 8.2,
    height: 12,
    doorSide: 'south',
    purpose: 'An upstairs lodge hall above Queen of Disks Street where eight robed locals gather over green bottles and Crowley quotes.',
    interiorTheme: 'thelema_hall',
    accentColor: '#e8a848',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Do what thou wilt shall be the whole of the Law. Love is the law, love under will.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:40, I:57'
    }
  },
  {
    id: 'dillon_bookstore',
    name: "Dillon's Spad-Aina Bookshop",
    torontoCounterpart: 'Spad-Aina Avenue Storefront',
    districtId: 'spadina',
    x: -66.5,
    z: 62,
    width: 8,
    depth: 8,
    height: 10,
    doorSide: 'east',
    purpose: 'A quiet narrow storefront on Spad-Aina that Dillon peers into at night and opens to warm sunlight at dawn.',
    interiorTheme: 'dillon_shop',
    accentColor: '#f2c16b',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'A small oak table by the front glass, a copper bowl of peppermints, and nobody asking about velvet hems.',
      author: 'Dillon',
      source: 'Spad-Aina Notebook'
    }
  },
  ORDO
];

export function getBuildingDoorPosition(b: BuildingSpec): { x: number; z: number } {
  const pad = 2.6;
  switch (b.doorSide) {
    case 'north':
      return { x: b.x, z: b.z - b.depth / 2 - pad };
    case 'south':
      return { x: b.x, z: b.z + b.depth / 2 + pad };
    case 'east':
      return { x: b.x + b.width / 2 + pad, z: b.z };
    case 'west':
      return { x: b.x - b.width / 2 - pad, z: b.z };
  }
}

export const STORE_INTERIOR_BUILDINGS: BuildingSpec[] = [
  ...[...BOOKSTORES, ...EXTRA_BOOKSTORES].map(
    (bs): BuildingSpec => ({
      id: bs.id as BuildingId,
      name: bs.name,
      torontoCounterpart: bs.streetLabel,
      districtId: bs.districtId,
      x: bs.x,
      z: bs.z,
      width: 7,
      depth: 7,
      height: 10,
      doorSide: 'south',
      purpose: bs.specialty,
      interiorTheme: 'bookstore_shop',
      accentColor: '#e8bd68',
      musicMode: 'indoor_traditional',
      isShop: true,
      ambientQuote: {
        text: bs.specialty,
        author: bs.name,
        source: bs.streetLabel
      }
    })
  ),
  ...PRODUCE_SHOPS.map(
    (ps): BuildingSpec => ({
      id: ps.id as BuildingId,
      name: ps.name,
      torontoCounterpart: ps.streetLabel,
      districtId: ps.districtId,
      x: ps.x,
      z: ps.z,
      width: 7,
      depth: 7,
      height: 9,
      doorSide: 'south',
      purpose: ps.tagline,
      interiorTheme: 'produce_shop',
      accentColor: '#69d494',
      musicMode: 'indoor_traditional',
      isShop: true,
      ambientQuote: {
        text: ps.tagline,
        author: ps.name,
        source: ps.streetLabel
      }
    })
  )
];

export function getBuildingById(id: string): BuildingSpec | undefined {
  return (
    BUILDINGS.find((b) => b.id === id) ??
    SPECIAL_BUILDINGS.find((b) => b.id === id) ??
    PARLOUR_BUILDINGS.find((b) => b.id === id) ??
    NEIGHBOURHOOD_HOUSES.find((b) => b.id === id) ??
    CINEMA_BUILDINGS.find((b) => b.id === id) ??
    STORE_INTERIOR_BUILDINGS.find((b) => b.id === id)
  );
}

export function getDistrictAt(x: number, z: number): WorldDistrictSpec {
  let nearest = DISTRICTS[0];
  let bestDist = Infinity;
  for (const d of DISTRICTS) {
    const dist = Math.hypot(x - d.x, z - d.z);
    if (dist < bestDist) {
      bestDist = dist;
      nearest = d;
    }
  }
  return nearest;
}

export function isPointOnStreet(x: number, z: number): boolean {
  for (const s of STREETS) {
    const half = s.width / 2;
    if (s.axis === 'ew') {
      if (x >= s.start - half && x <= s.end + half && Math.abs(z - s.coord) <= half) return true;
    } else {
      if (z >= s.start - half && z <= s.end + half && Math.abs(x - s.coord) <= half) return true;
    }
  }
  // Queen's Park oval plaza
  if (Math.hypot(x - TREE_OF_LIFE_POS.x, z - TREE_OF_LIFE_POS.z) <= 15) return true;
  return false;
}
