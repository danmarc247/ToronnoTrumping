import { WORLD_BOUNDS } from './worldMap';

// Real-world Downtown Toronto WGS84 coordinate system & slippy-tile mapping
// Center anchor: Downtown Toronto (43.6555° N, -79.3845° W)

export interface GeoPoint {
  lat: number;
  lon: number;
}

export interface OsmRoadPolyline {
  name: string;
  tier: 'major' | 'secondary' | 'water' | 'park';
  points: [number, number][]; // [lat, lon]
}

export const TORONTO_OSM_BOUNDS = {
  north: 43.6815,
  south: 43.6355,
  west: -79.4175,
  east: -79.3525
} as const;

// Project real WGS84 [lat, lon] into SVG map space (520x460)
export function latLonToMapXY(lat: number, lon: number, width = 520, height = 460): { x: number; y: number } {
  const nx = (lon - TORONTO_OSM_BOUNDS.west) / (TORONTO_OSM_BOUNDS.east - TORONTO_OSM_BOUNDS.west);
  const ny = (TORONTO_OSM_BOUNDS.north - lat) / (TORONTO_OSM_BOUNDS.north - TORONTO_OSM_BOUNDS.south);
  return { x: nx * width, y: ny * height };
}

// Project Toronno 3D world coords dynamically across expanded WORLD_BOUNDS to approximate lat/lon
export function worldToTorontoLatLon(wx: number, wz: number): GeoPoint {
  const nx = (wx - WORLD_BOUNDS.minX) / (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX);
  const ny = (wz - WORLD_BOUNDS.minZ) / (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ);
  return {
    lon: TORONTO_OSM_BOUNDS.west + nx * (TORONTO_OSM_BOUNDS.east - TORONTO_OSM_BOUNDS.west),
    lat: TORONTO_OSM_BOUNDS.north - ny * (TORONTO_OSM_BOUNDS.north - TORONTO_OSM_BOUNDS.south)
  };
}

// OpenStreetMap Slippy Tile coordinates (Zoom 14) covering Downtown Toronto
// CartoDB Dark Matter (OpenStreetMap data) tiles give an authentic real-world Toronto map backdrop!
export interface OsmTileRef {
  z: number;
  x: number;
  y: number;
  url: string;
  // Bounds in SVG 520x460
  svgX: number;
  svgY: number;
  svgW: number;
  svgH: number;
}

function tile2lon(x: number, z: number): number {
  return (x / Math.pow(2, z)) * 360 - 180;
}

function tile2lat(y: number, z: number): number {
  const n = Math.PI - (2 * Math.PI * y) / Math.pow(2, z);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

export function getTorontoOsmTiles(width = 520, height = 460): OsmTileRef[] {
  const z = 14;
  const tiles: OsmTileRef[] = [];
  for (let tx = 4577; tx <= 4581; tx++) {
    for (let ty = 5982; ty <= 5986; ty++) {
      const north = tile2lat(ty, z);
      const south = tile2lat(ty + 1, z);
      const west = tile2lon(tx, z);
      const east = tile2lon(tx + 1, z);
      const tl = latLonToMapXY(north, west, width, height);
      const br = latLonToMapXY(south, east, width, height);
      tiles.push({
        z,
        x: tx,
        y: ty,
        url: `https://a.basemaps.cartocdn.com/dark_all/${z}/${tx}/${ty}.png`,
        svgX: tl.x,
        svgY: tl.y,
        svgW: br.x - tl.x,
        svgH: br.y - tl.y
      });
    }
  }
  return tiles;
}

// Authentic WGS84 vector geometry of Downtown Toronto's real street layout, Lake Aleister Harbourfront,
// Queen's Park Crescent oval, Don River curve, and real street tilt (~16.5° WNW) — works 100% offline too!
export const TORONTO_OSM_ROADS: OsmRoadPolyline[] = [
  // East-West Arterials (reflecting Toronto's real geographic WNW tilt!)
  {
    name: 'Davenport Rd',
    tier: 'secondary',
    points: [[43.6748, -79.416], [43.6756, -79.406], [43.6752, -79.396], [43.6736, -79.388], [43.6732, -79.383]]
  },
  {
    name: 'Bloor St',
    tier: 'major',
    points: [[43.6653, -79.416], [43.6669, -79.403], [43.6681, -79.394], [43.6702, -79.386], [43.6716, -79.376], [43.6752, -79.360]]
  },
  {
    name: 'College / Carlton St',
    tier: 'major',
    points: [[43.6562, -79.416], [43.6580, -79.400], [43.6596, -79.391], [43.6615, -79.383], [43.6626, -79.374], [43.6644, -79.363]]
  },
  {
    name: 'Dundas St',
    tier: 'major',
    points: [[43.6512, -79.416], [43.6531, -79.401], [43.6549, -79.391], [43.6561, -79.380], [43.6578, -79.371], [43.6596, -79.360]]
  },
  {
    name: 'Queen St',
    tier: 'major',
    points: [[43.6455, -79.416], [43.6486, -79.397], [43.6508, -79.387], [43.6524, -79.379], [43.6542, -79.370], [43.6563, -79.358]]
  },
  {
    name: 'King St',
    tier: 'major',
    points: [[43.6424, -79.414], [43.6456, -79.395], [43.6478, -79.385], [43.6491, -79.378], [43.6511, -79.368], [43.6533, -79.357]]
  },
  {
    name: 'Front St',
    tier: 'major',
    points: [[43.6416, -79.401], [43.6435, -79.390], [43.6453, -79.381], [43.6479, -79.372], [43.6502, -79.361]]
  },
  {
    name: 'Queens Quay / Harbourfront',
    tier: 'major',
    points: [[43.6368, -79.400], [43.6386, -79.388], [43.6409, -79.377], [43.6432, -79.367], [43.6462, -79.356]]
  },
  // North-South Arterials
  {
    name: 'Ossington Ave',
    tier: 'secondary',
    points: [[43.675, -79.423], [43.662, -79.420], [43.645, -79.415]]
  },
  {
    name: 'Bathurst St',
    tier: 'secondary',
    points: [[43.679, -79.413], [43.665, -79.410], [43.647, -79.404], [43.637, -79.399]]
  },
  {
    name: 'Spadina Ave',
    tier: 'major',
    points: [[43.678, -79.406], [43.667, -79.403], [43.654, -79.399], [43.646, -79.396], [43.638, -79.392]]
  },
  {
    name: 'University Ave & Queen’s Park',
    tier: 'major',
    points: [[43.668, -79.394], [43.6647, -79.3925], [43.6596, -79.3905], [43.6508, -79.3866], [43.6448, -79.3840]]
  },
  {
    name: 'Bay St',
    tier: 'major',
    points: [[43.674, -79.391], [43.662, -79.386], [43.651, -79.382], [43.642, -79.378]]
  },
  {
    name: 'Yonge St',
    tier: 'major',
    points: [[43.680, -79.389], [43.6702, -79.3868], [43.6561, -79.3802], [43.6491, -79.3779], [43.6410, -79.3746]]
  },
  {
    name: 'Jarvis St',
    tier: 'secondary',
    points: [[43.672, -79.379], [43.661, -79.375], [43.650, -79.371], [43.643, -79.368]]
  },
  {
    name: 'Parliament St',
    tier: 'secondary',
    points: [[43.670, -79.369], [43.659, -79.366], [43.650, -79.362]]
  },
  // Don River curve (Lower Don Crimson Canal!)
  {
    name: 'Lower Don River',
    tier: 'water',
    points: [[43.680, -79.362], [43.672, -79.357], [43.663, -79.355], [43.654, -79.354], [43.645, -79.356]]
  },
  // Lake Aleister Harbourfront Piers
  {
    name: 'Toronno Harbour Shoreline',
    tier: 'water',
    points: [[43.635, -79.415], [43.6365, -79.398], [43.6382, -79.385], [43.6402, -79.374], [43.6435, -79.356]]
  }
];
