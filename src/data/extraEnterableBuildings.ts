import type { BuildingSpec } from '../types/game';

/**
 * 20 additional enterable neighbourhood houses distributed evenly across ALL outer & mid wards of Toronno
 * (Humber, High Park, Roncesvalles, Parkdale, Forest Hill, Lawrence, Eglinton, Dupont, St. Clair,
 * Yorkville, Rosedale, Danforth, Riverdale, Pape, Leslieville, Scarborough Bluffs, and The Beaches).
 *
 * Keeps core BUILDINGS.length === 14 intact while doubling total enterable houses (14 + 8 parlours + 20 = 42)
 * and giving every resident a quiet, uncrowded room (1-2 NPCs per house instead of 4 crowded together).
 */
export const NEIGHBOURHOOD_HOUSES: BuildingSpec[] = [
  {
    id: 'house_humber_mill',
    name: 'Old Umbra-Humber Millhouse',
    torontoCounterpart: 'Old Mill-Stone House (Umbra-Humber Valley)',
    districtId: 'humber_mist_pier',
    x: -314,
    z: -216,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'east',
    accentColor: '#9fb8d4',
    purpose: 'A quiet stone millhouse overlooking the misty Umbra-Humber ravine.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'The river turns the wheel even when nobody is watching the gauge.',
      author: 'Toronno Mill Ledger',
      source: 'Umbra-Humber Archive'
    }
  },
  {
    id: 'house_humber_landing',
    name: 'Umbra-Humber Mist Boat-Keepers House',
    torontoCounterpart: 'Umbra-Humber Bay Boathouse (Lake Aleister Shore West)',
    districtId: 'humber_mist_pier',
    x: -314,
    z: 88,
    width: 11,
    depth: 10,
    height: 10,
    doorSide: 'east',
    accentColor: '#88c4b8',
    purpose: 'A weathered timber house near the western Lake Aleister shore.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Keep one dry lantern by the door and the fog remembers where land begins.',
      author: 'Western Pier Log',
      source: 'Lake Aleister Soundings'
    }
  },
  {
    id: 'house_high_park_lodge',
    name: 'High Path Oakwood Lodge',
    torontoCounterpart: 'Coal-Borne Lodge (High Path)',
    districtId: 'high_park_canopy',
    x: -272,
    z: -178,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#8fbf8c',
    purpose: 'A gabled dark wood caretaker lodge tucked beside the western oaks.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Old oaks hold their counsel longer than city committees.',
      author: 'High Path Sketchbook',
      source: 'Oakwood Papers'
    }
  },
  {
    id: 'house_high_park_south',
    name: 'Grimoire-dier Pond Reading Cottage',
    torontoCounterpart: 'Swan-Seer Brick Cottage (South High Path)',
    districtId: 'high_park_canopy',
    x: -222,
    z: 88,
    width: 11,
    depth: 10,
    height: 10,
    doorSide: 'north',
    accentColor: '#d4b483',
    purpose: 'A lamp-lit lakeside brick cottage smelling of cedar and ink.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'A warm lamp and two dry chairs outlast any storm off the lake.',
      author: 'Swan-Seer Commonplace Book',
      source: 'West End Notes'
    }
  },
  {
    id: 'house_roncesvalles_parlor',
    name: 'Runes-Valles Copper-Roof House',
    torontoCounterpart: 'Runes-Valles Bay-and-Gable Rowhouse',
    districtId: 'roncesvalles',
    x: -172,
    z: -108,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'east',
    accentColor: '#c98e7c',
    purpose: 'A narrow red-brick Victorian rowhouse along Runes-Valles Ridge.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Every streetcar bell up the ridge rattles the teacups in strict three-quarter time.',
      author: 'Runes-Valles Almanac',
      source: '504 Route Notes'
    }
  },
  {
    id: 'house_parkdale_garret',
    name: 'Paroketh-Dale Velvet Garret',
    torontoCounterpart: 'Paroketh-Dale Mansard Townhouse (King Sol West)',
    districtId: 'roncesvalles',
    x: -184,
    z: 88,
    width: 11,
    depth: 10,
    height: 12,
    doorSide: 'north',
    accentColor: '#c486b0',
    purpose: 'A tall mansard townhouse looking south toward the western piers.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Upstairs under slate shingles, quiet thoughts travel farther than tramways.',
      author: 'Paroketh-Dale Notebook',
      source: 'Lake Aleister Shore Studies'
    }
  },
  {
    id: 'house_forest_hill_study',
    name: 'Forest Seal Ravensgate Study',
    torontoCounterpart: 'Forest Seal Limestone Residence',
    districtId: 'forest_hill_ravensgate',
    x: -172,
    z: -256,
    width: 12,
    depth: 10,
    height: 12,
    doorSide: 'south',
    accentColor: '#8eb8c9',
    purpose: 'A quiet limestone residence beneath the northern escarpment ridge.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'On the upper ridge the drizzle arrives three minutes before downtown hears it.',
      author: 'Forest Seal Chronicles',
      source: 'Ravensgate Folio'
    }
  },
  {
    id: 'house_dupont_atelier',
    name: 'Du-Pontiff Escarpment Atelier',
    torontoCounterpart: 'Du-Pontiff Draftsman Brick Studio',
    districtId: 'annex',
    x: -136,
    z: -112,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#d4a36a',
    purpose: 'A brick draftsman studio tucked south of Du-Pontiff Street.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Measure twice in ink before blaming the stars for crooked corners.',
      author: 'Du-Pontiff Drafting Table',
      source: 'Ankh-Ex Sketchbook'
    }
  },
  {
    id: 'house_lawrence_observatory',
    name: 'Law-Rence Crestway Observatory',
    torontoCounterpart: 'North Toronno Watch-House (Law-Rence Ridge)',
    districtId: 'eglinton_astral_observatory',
    x: -38,
    z: -256,
    width: 12,
    depth: 10,
    height: 13,
    doorSide: 'south',
    accentColor: '#e0c072',
    purpose: 'A northern watch-house with brass telescopes and quiet shelves.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'From the northern ridge the whole city reads like a diagram laid out in brass.',
      author: 'Crestway Star Log',
      source: 'Law-Rence Notes'
    }
  },
  {
    id: 'house_st_clair_manse',
    name: 'St. Clairvoyance Stone Manse',
    torontoCounterpart: 'St. Clairvoyance West Stone Manse',
    districtId: 'forest_hill_ravensgate',
    x: -38,
    z: -178,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#a89bd4',
    purpose: 'A solemn grey-stone manse sitting halfway up St. Clairvoyance ridge.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Stone remembers winter long after April reaches the lake.',
      author: 'St. Clairvoyance Parish Book',
      source: 'Ridge Ledger'
    }
  },
  {
    id: 'house_eglinton_conservatory',
    name: 'Egg-Linton Astral Tea-House',
    torontoCounterpart: 'Midtown Terrace House (Egg-Linton East)',
    districtId: 'eglinton_astral_observatory',
    x: 88,
    z: -256,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#98cfa6',
    purpose: 'A warm northern terrace house lit by tall beeswax tapers.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Steep the leaves three minutes, because arguments cool faster than kettles.',
      author: 'Egg-Linton Tea Ledger',
      source: 'Midtown Papers'
    }
  },
  {
    id: 'house_yorkville_mews',
    name: 'Yod-Ville Coach-House Mews',
    torontoCounterpart: 'Yod-Ville Stone Coach-House',
    districtId: 'yorkville_cloister',
    x: 0,
    z: -112,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#d9b57e',
    purpose: 'A tucked-away stone coach-house off Yod-Ville quiet lanes.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Good books gather in narrow side lanes where rent used to be reasonable.',
      author: 'Yod-Ville Lane Notes',
      source: 'Bloo-Ur Corridor Archive'
    }
  },
  {
    id: 'house_rosedale_vicarage',
    name: 'Rosicrucian-Dale Ravine Vicarage',
    torontoCounterpart: 'Rosicrucian-Dale Brick Vicarage',
    districtId: 'rosedale_ravine_shadows',
    x: 170,
    z: -256,
    width: 12,
    depth: 10,
    height: 12,
    doorSide: 'south',
    accentColor: '#b592c9',
    purpose: 'A stately brick vicarage perched above the Rosicrucian-Dale pines.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Quiet streets wind around ravines because straight lines hate slopes.',
      author: 'Rosicrucian-Dale Survey',
      source: 'Ravine Atlas'
    }
  },
  {
    id: 'house_danforth_lantern',
    name: 'Dan-Fourth Brass-Lantern House',
    torontoCounterpart: 'Dan-Fourth Avenue Upstairs Parlour',
    districtId: 'danforth_lantern_row',
    x: 220,
    z: -108,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#e8aa64',
    purpose: 'A cozy upstairs parlour north of Dan-Fourth lantern row.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Cross the viaduct and the coffee immediately gets stronger.',
      author: 'Dan-Fourth Chronicle',
      source: 'East End Table'
    }
  },
  {
    id: 'house_riverdale_manse',
    name: 'River-Veil Broad-Veil Manse',
    torontoCounterpart: 'Broad-Veil Victorian Bay-and-Gable Home',
    districtId: 'riverdale_viaduct',
    x: 172,
    z: 12,
    width: 11,
    depth: 10,
    height: 12,
    doorSide: 'west',
    accentColor: '#d47c8a',
    purpose: 'A tall bay-and-gable Victorian home overlooking the Dawn Valley.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'From Broad-Veil hill the downtown towers look small enough to fit in a coat pocket.',
      author: 'River-Veil Sketch',
      source: 'East Overlook'
    }
  },
  {
    id: 'house_pape_bindery',
    name: 'Papyrus Avenue Folio Bindery',
    torontoCounterpart: 'Papyrus Street Bookbindery',
    districtId: 'danforth_lantern_row',
    x: 220,
    z: -48,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'west',
    accentColor: '#c9a678',
    purpose: 'A quiet leather-and-linen bookbindery east of Broad-Veil.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Sewn signatures survive three centuries, while glued spines surrender by Tuesday.',
      author: 'Papyrus Bindery Motto',
      source: 'Endpaper Stamp'
    }
  },
  {
    id: 'house_leslieville_kiln',
    name: 'Lesser-Veil Brick-Kiln Cottage',
    torontoCounterpart: 'Lesser-Veil Workers Brick Cottage',
    districtId: 'leslieville_ash_kilns',
    x: 268,
    z: 10,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'west',
    accentColor: '#d47b5c',
    purpose: 'A warm brickworker house beside the old eastern ash kilns.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Half the chimneys in downtown Toronno started out as clay dug right here.',
      author: 'Lesser-Veil Brickworks',
      source: 'Kiln Register'
    }
  },
  {
    id: 'house_bluffs_beacon',
    name: 'Scarab-Borough Bluffs Signal House',
    torontoCounterpart: 'Scarab-Borough Cliffside Watch Cottage',
    districtId: 'scarborough_bluffs_overlook',
    x: 268,
    z: -178,
    width: 11,
    depth: 10,
    height: 12,
    doorSide: 'west',
    accentColor: '#7cb8d4',
    purpose: 'A windswept cliffside house looking out over eastern Toronno.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'East wind off the bluffs keeps the cobwebs honest.',
      author: 'Scarab-Borough Signal Log',
      source: 'Eastern Ridge'
    }
  },
  {
    id: 'house_bluffs_north',
    name: 'Scarab-Borough Ridge Antiquary',
    torontoCounterpart: 'Northeast Escarpment Study',
    districtId: 'scarborough_bluffs_overlook',
    x: 314,
    z: -256,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    accentColor: '#9ea8d4',
    purpose: 'A remote northeast house stacked with maps, brass rules, and tea.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'The farthest corner of the map always keeps the oddest atlases.',
      author: 'Northeast Ledger',
      source: 'Scarab-Borough Archive'
    }
  },
  {
    id: 'house_beaches_boathouse',
    name: 'Qoph-Balmy Nocturnal Boathouse',
    torontoCounterpart: 'The Bleaches Cedar Lakefront House',
    districtId: 'eastern_ferry_esplanade',
    x: 268,
    z: 88,
    width: 11,
    depth: 10,
    height: 10,
    doorSide: 'north',
    accentColor: '#76c4a8',
    purpose: 'A cedar lakefront house just north of The Bleaches boardwalk.',
    interiorTheme: 'parlour',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Cedar planks dry fast once the lake wind turns south.',
      author: 'Qoph Gardens Log',
      source: 'Boardwalk Notes'
    }
  }
];
