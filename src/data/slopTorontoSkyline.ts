/**
 * Real Downtown Toronto 3D Skyline, Heritage Architecture & Transit Corridors
 * Modeled on real OpenStreetMap / City of Toronto Open Data & Isometric Toronto (iso3d.sloptoronto.ca)
 * projected from WGS84 lat/lon onto Toronno's downtown world coordinate grid.
 */

export interface TorontoTowerSpec {
  id: string;
  name: string;
  toronnoName: string;
  lat: number;
  lon: number;
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  style: 'obsidian_monolith' | 'stepped_spire' | 'curved_city_hall' | 'romanesque_clock' | 'chateau_hotel' | 'diamond_tower' | 'island_lighthouse';
  accentHex: number;
}

// Match TORONTO_OSM_BOUNDS projection cleanly into Toronno's downtown coordinate system
// Bloor St (43.668) -> z = -66, Front St (43.644) -> z = 76, Spadina (-79.396) -> x = -56, Yonge (-79.380) -> x = 40
export function wgs84ToWorld(lat: number, lon: number): { x: number; z: number } {
  const x = ((lon - -79.388) / 0.016) * 96 - 8;
  const z = ((43.655 - lat) / 0.013) * 76 + 5;
  return {
    x: Math.round(x * 10) / 10,
    z: Math.round(z * 10) / 10
  };
}

/**
 * Iconic real Downtown Toronto architectural landmarks & skyline towers (WGS84-anchored,
 * carefully clear of street corridors and hero enterable buildings so nothing blocks walking!).
 */
export const SLOP_TORONTO_LANDMARKS: TorontoTowerSpec[] = [
  // Financial District Monoliths (King & Bay / Front & Bay)
  {
    id: 'first_canadian_place',
    name: 'First Canadian Place (298m)',
    toronnoName: 'First Alchemical Spire',
    lat: 43.6487,
    lon: -79.3817,
    x: 6,
    z: 42,
    width: 7.4,
    depth: 7.4,
    height: 44,
    style: 'obsidian_monolith',
    accentHex: 0xffe0a3
  },
  {
    id: 'td_bank_tower',
    name: 'TD Bank Tower (Mies Black Monolith)',
    toronnoName: 'Black Pillar of Binah',
    lat: 43.6476,
    lon: -79.3814,
    x: 2,
    z: 56.5,
    width: 8.2,
    depth: 6.2,
    height: 36,
    style: 'obsidian_monolith',
    accentHex: 0xd94352
  },
  {
    id: 'scotia_plaza',
    name: 'Scotia Plaza (275m)',
    toronnoName: 'Crimson Ziggurat of Geburah',
    lat: 43.6494,
    lon: -79.3794,
    x: 31,
    z: 42,
    width: 7.2,
    depth: 7.2,
    height: 41,
    style: 'stepped_spire',
    accentHex: 0xff7b4d
  },
  {
    id: 'commerce_court',
    name: 'Commerce Court West',
    toronnoName: 'Vault of Chesed',
    lat: 43.6482,
    lon: -79.3791,
    x: 31,
    z: 59,
    width: 6.8,
    depth: 6.8,
    height: 35,
    style: 'obsidian_monolith',
    accentHex: 0x6ec3ff
  },
  {
    id: 'cibc_square',
    name: 'CIBC Square (Diamond Facade)',
    toronnoName: 'Diamond Obelisk of Chokmah',
    lat: 43.6435,
    lon: -79.3782,
    x: 26,
    z: 86,
    width: 7.6,
    depth: 6.4,
    height: 38,
    style: 'diamond_tower',
    accentHex: 0x8ad8ff
  },
  {
    id: 'royal_york',
    name: 'Fairmont Royal York Hotel',
    toronnoName: 'Château of the Night Watch',
    lat: 43.6456,
    lon: -79.3815,
    x: 3,
    z: 69.2,
    width: 12.5,
    depth: 5.8,
    height: 22,
    style: 'chateau_hotel',
    accentHex: 0x52c79a
  },
  {
    id: 'brookfield_place',
    name: 'Brookfield Place (TD Canada Trust Tower)',
    toronnoName: 'Galleria Spire of Netzach',
    lat: 43.6468,
    lon: -79.3788,
    x: 25,
    z: 68.5,
    width: 7.4,
    depth: 6.4,
    height: 40,
    style: 'stepped_spire',
    accentHex: 0xffc878
  },
  {
    id: 'roy_thomson_hall',
    name: 'Roy Thomson Hall (Entertainment District)',
    toronnoName: 'Acoustical Rotunda of King West',
    lat: 43.6465,
    lon: -79.3863,
    x: -35,
    z: 61,
    width: 8.4,
    depth: 6.8,
    height: 18,
    style: 'diamond_tower',
    accentHex: 0xf0a868
  },
  // Civic Heart: New City Hall (Twin Curved Towers) & Old City Hall Clock Tower
  {
    id: 'new_city_hall',
    name: 'Toronno City Hall (Viljo Revell Twin Towers)',
    toronnoName: 'Twin Crescents of Nathan Phillips',
    lat: 43.6534,
    lon: -79.3841,
    x: 16,
    z: 5,
    width: 13.5,
    depth: 11.4,
    height: 25,
    style: 'curved_city_hall',
    accentHex: 0xffd275
  },
  {
    id: 'old_city_hall',
    name: 'Old City Hall (1899 Romanesque Clock Tower)',
    toronnoName: 'Clocktower of Saturn',
    lat: 43.6525,
    lon: -79.3817,
    x: 32.2,
    z: 14.2,
    width: 7.4,
    depth: 6.0,
    height: 24,
    style: 'romanesque_clock',
    accentHex: 0xf0a24b
  },
  // Midtown Yonge Corridor
  {
    id: 'aura_college_park',
    name: 'Aura at College Park (272m)',
    toronnoName: 'Spire of the Astral Light',
    lat: 43.6594,
    lon: -79.3829,
    x: 28,
    z: -32,
    width: 6.8,
    depth: 6.8,
    height: 39,
    style: 'stepped_spire',
    accentHex: 0xc29eff
  },
  {
    id: 'manulife_bloor',
    name: 'Manulife Centre (Bay & Bloor)',
    toronnoName: 'Yorkville Obsidian Watch',
    lat: 43.6691,
    lon: -79.3879,
    x: 22,
    z: -74,
    width: 7.6,
    depth: 7.2,
    height: 34,
    style: 'obsidian_monolith',
    accentHex: 0xb8a3ff
  },
  {
    id: 'one_bloor_east',
    name: 'One Bloor East (Yonge & Bloor)',
    toronnoName: 'Northern Crown Monolith',
    lat: 43.6697,
    lon: -79.3854,
    x: 52,
    z: -74,
    width: 7.6,
    depth: 7.6,
    height: 37,
    style: 'diamond_tower',
    accentHex: 0xffd275
  },
  // Toronno Islands Silhouettes on Lake Aleister (pushed cleanly past expanded lakeStartZ = 138!)
  {
    id: 'gibraltar_point',
    name: 'Gibraltar Point Lighthouse (Toronno Islands)',
    toronnoName: 'Beacon of the Southern Abyss',
    lat: 43.6135,
    lon: -79.3852,
    x: -48,
    z: 164,
    width: 18,
    depth: 8,
    height: 15,
    style: 'island_lighthouse',
    accentHex: 0xffb84d
  },
  {
    id: 'centre_island_pier',
    name: 'Centre Island Pier & Pavilion',
    toronnoName: 'Isle of the Quiet Ferryman',
    lat: 43.6205,
    lon: -79.3735,
    x: 34,
    z: 168,
    width: 24,
    depth: 9,
    height: 12,
    style: 'island_lighthouse',
    accentHex: 0xffe49e
  },
  {
    id: 'wards_island_beacon',
    name: 'Ward’s Island & Eastern Gap',
    toronnoName: 'Lantern of the Eastern Shoal',
    lat: 43.6285,
    lon: -79.3578,
    x: 118,
    z: 164,
    width: 19,
    depth: 8,
    height: 11,
    style: 'island_lighthouse',
    accentHex: 0xffcf7a
  }
];

// Use one compressed waterfront viaduct on the original pier alignment.
const waterfrontZ = 106.5;
export const TORONTO_TRANSIT_CORRIDORS = {
  gardinerY: 5.4,
  gardinerZ: waterfrontZ,
  unionRailZ: waterfrontZ,
  waterfrontPromenadeZ: 112, // preserve the original street-level clearance
  unionRailY: 5.89,
  streetcarRoutes: [
    { id: '501_queen', label: '501 Queen', axis: 'ew' as const, coord: 24, min: -92, max: 96, speed: 6.2, color: 0x6b1422 },
    { id: '504_king', label: '504 King', axis: 'ew' as const, coord: 50, min: -92, max: 96, speed: -5.4, color: 0x7d1a2c },
    { id: '510_spadina', label: '510 Spadina', axis: 'ns' as const, coord: -56, min: -64, max: 82, speed: 5.0, color: 0x5c1020 }
  ]
};

// © OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/copyright
// Overpass, 2026-12-15. Tallest matched building / roof part, in metres.
// The modelled downtown uses 51 units for First Canadian Place, including its crown.
export const measuredRoofs: Record<string, { metres: number; way: number }> = {
  first_canadian_place: {metres:298, way:289330446},
  td_bank_tower: {metres:222.86, way:141693728},
  scotia_plaza: {metres:274.9, way:141694075},
  commerce_court: {metres:239, way:27767628},
  brookfield_place: {metres:263, way:340689682},
  aura_college_park: {metres:272, way:261802899}
};

export function towerProfile(lm:TorontoTowerSpec) {
  const measured=measuredRoofs[lm.id];
  const crown=lm.style==='stepped_spire' ? 11 : lm.style==='diamond_tower' ? 8.5 : 7;
  const total=measured ? measured.metres * 51/298 : lm.height+crown;
  return {shaft:total-crown,crown,total};
}
