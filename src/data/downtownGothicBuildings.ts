/**
 * Curated Real-Downtown-Toronto Dark Gothic Hero Building Placements (`building_extra_25..32.glb`).
 *
 * Every coordinate is aligned to Toronno's real Downtown Toronto street grid (`worldMap.ts`):
 * - North-South avenues: Ossington (-96), Bathurst (-76), Spadina (-56), University (-20),
 *   Bay (12), Yonge (40), Church (56), Jarvis (72), Parliament (104), Broadview (144)
 * - East-West streets: Davenport (-92), Bloor (-62), College (-34), Gerrard (-18),
 *   Dundas (-4), Queen (24), Adelaide (37), King (50), Front (76), Harbourfront (102)
 * - Transit & water: Gardiner Viaduct (z = 98), Union GO Rail Corridor (z = 112), Lake Aleister (z >= 138)
 *
 * All 28 placements are collision-verified clear of streets, transit lines, parks, enterable buildings,
 * door portals, skyline landmarks, existing curated GLB anchors, bookstores, NPCs, wanderers, and props.
 * Ready to stream & distance-cull in `ToronnoWorld.ts` alongside `curatedTorontoLandmarks`.
 */

export type DowntownGothicModelSlot =
  | 'building_extra_25'
  | 'building_extra_26'
  | 'building_extra_27'
  | 'building_extra_28'
  | 'building_extra_29'
  | 'building_extra_30'
  | 'building_extra_31'
  | 'building_extra_32';

export interface DowntownGothicModelMeta {
  slot: DowntownGothicModelSlot;
  path: string;
  title: string;
  torontoInspiration: string;
}

export interface DowntownGothicBuildingPlacement {
  x: number;
  z: number;
  slot: DowntownGothicModelSlot;
  targetHeight: number;
  maxExtent: number;
  rotY: number;
  districtNote: string;
}

export const DOWNTOWN_GOTHIC_MODEL_CATALOG: readonly DowntownGothicModelMeta[] = [
  {
    slot: 'building_extra_25',
    path: '/models/building_extra_25.glb',
    title: 'Bay Street Art-Deco Obsidian Spire Tower',
    torontoInspiration: 'Commerce Court North & Canada Permanent Trust Gothic-Deco Setback Towers'
  },
  {
    slot: 'building_extra_26',
    path: '/models/building_extra_26.glb',
    title: 'Queen West Victorian Bay-and-Gable Storefront Row',
    torontoInspiration: 'Queen Street West 3-Bay Heritage Dark-Brick Gothic Retail Facades'
  },
  {
    slot: 'building_extra_27',
    path: '/models/building_extra_27.glb',
    title: 'Distillery Gooderham Brick Stone-Mill & Kiln Chimney',
    torontoInspiration: 'Gooderham & Worts Victorian Masonry Stone-Mill & Octagonal Kiln Flue'
  },
  {
    slot: 'building_extra_28',
    path: '/models/building_extra_28.glb',
    title: 'Church-Wellesley Gothic Revival Stone Chapel',
    torontoInspiration: 'Church Street & St. Thomas Gothic Revival Nave, Flying Buttresses & Belfry Spire'
  },
  {
    slot: 'building_extra_29',
    path: '/models/building_extra_29.glb',
    title: 'King West Garment Loft Warehouse',
    torontoInspiration: 'King & Spadina Industrial Brick Garment Lofts with Rooftop Timber Water Tank'
  },
  {
    slot: 'building_extra_30',
    path: '/models/building_extra_30.glb',
    title: 'Annex / Baldwin Village Turreted Victorian Mansion',
    torontoInspiration: 'Madison Ave & St. George Street Annex Turreted Witch-Hat Gothic Manor'
  },
  {
    slot: 'building_extra_31',
    path: '/models/building_extra_31.glb',
    title: 'St. Lawrence Market Gothic Hall & Cupola',
    torontoInspiration: 'St. Lawrence Market Hall & Old Town Arcade with Central Verdigris Clock Cupola'
  },
  {
    slot: 'building_extra_32',
    path: '/models/building_extra_32.glb',
    title: 'Chinatown Spadina Corner Pagoda-Gable Shophouse',
    torontoInspiration: 'Spadina & Dundas Corner Merchant Shophouse with Tiered Upturned Eaves & Crimson Lanterns'
  }
] as const;

export const DOWNTOWN_GOTHIC_BUILDINGS: readonly DowntownGothicBuildingPlacement[] = [
  // =========================================================================
  // 1. BAY FINANCIAL CORE & MIDTOWN OBSIDIAN SPIRE CORRIDOR (4 placements)
  // =========================================================================
  {
    x: 20.5,
    z: 59.0,
    slot: 'building_extra_25',
    targetHeight: 24.0,
    maxExtent: 8.4,
    rotY: -Math.PI / 2,
    districtNote: 'Bay Financial Core — Obsidian setback spire facing Bay St between King & Front'
  },
  {
    x: 20.0,
    z: -26.0,
    slot: 'building_extra_25',
    targetHeight: 21.5,
    maxExtent: 7.8,
    rotY: -Math.PI / 2,
    districtNote: 'Bay & College Financial North — Gothic-Deco exchange tower along Bay St'
  },
  {
    x: 1.5,
    z: -25.5,
    slot: 'building_extra_25',
    targetHeight: 20.5,
    maxExtent: 7.8,
    rotY: Math.PI / 2,
    districtNote: 'University & Bay College Corridor — Obsidian gothic trust spire overlooking Queen’s Park south'
  },
  {
    x: 31.0,
    z: -80.0,
    slot: 'building_extra_25',
    targetHeight: 22.5,
    maxExtent: 8.6,
    rotY: Math.PI / 2,
    districtNote: 'Bay & Bloor Yorkville Edge — Stepped nocturnal spire framing Yonge-Bloor'
  },

  // =========================================================================
  // 2. QUEEN WEST VICTORIAN BAY-AND-GABLE RETAIL CORRIDOR (4 placements)
  // =========================================================================
  {
    x: -36.5,
    z: 13.5,
    slot: 'building_extra_26',
    targetHeight: 13.2,
    maxExtent: 9.2,
    rotY: 0,
    districtNote: 'Queen West & University — 3-bay dark-brick Victorian retail gables facing Queen St W'
  },
  {
    x: -104.5,
    z: 4.5,
    slot: 'building_extra_26',
    targetHeight: 12.6,
    maxExtent: 9.2,
    rotY: Math.PI,
    districtNote: 'Queen West & Ossington — Bohemian gothic storefront row west of Trinity Bellwoods'
  },
  {
    x: -88.0,
    z: 4.5,
    slot: 'building_extra_26',
    targetHeight: 12.8,
    maxExtent: 9.2,
    rotY: Math.PI,
    districtNote: 'Queen West & Bathurst — Victorian bay-and-gable merchant terrace between Bathurst & Ossington'
  },
  {
    x: -136.0,
    z: 14.5,
    slot: 'building_extra_26',
    targetHeight: 12.6,
    maxExtent: 9.2,
    rotY: 0,
    districtNote: 'West Queen West & Dufferin — Steep-gabled dark brick retail block facing the 501 streetcar line'
  },

  // =========================================================================
  // 3. KING WEST GARMENT LOFT DISTRICT & HARBOURFRONT WEST (3 placements)
  // =========================================================================
  {
    x: -88.0,
    z: 59.0,
    slot: 'building_extra_29',
    targetHeight: 16.0,
    maxExtent: 9.2,
    rotY: Math.PI,
    districtNote: 'King West Garment District — Heavy brick loft warehouse & rooftop water tank west of Bathurst'
  },
  {
    x: -136.0,
    z: 59.0,
    slot: 'building_extra_29',
    targetHeight: 15.8,
    maxExtent: 9.4,
    rotY: Math.PI,
    districtNote: 'King West & Liberty Village — Crow-step gable garment foundry loft facing King St W'
  },
  {
    x: -88.0,
    z: 85.0,
    slot: 'building_extra_29',
    targetHeight: 15.2,
    maxExtent: 8.8,
    rotY: Math.PI,
    districtNote: 'Harbourfront West / Fort York Edge — Timber-tank masonry loft north of the Gardiner viaduct'
  },

  // =========================================================================
  // 4. DISTILLERY DISTRICT & CORKTOWN KILN MILLS (4 placements)
  // =========================================================================
  {
    x: 112.5,
    z: 85.0,
    slot: 'building_extra_27',
    targetHeight: 16.5,
    maxExtent: 9.4,
    rotY: Math.PI,
    districtNote: 'Distillery District (Parliament & Front) — Gooderham stone-mill & octagonal kiln chimney'
  },
  {
    x: 128.0,
    z: 85.0,
    slot: 'building_extra_27',
    targetHeight: 16.2,
    maxExtent: 9.4,
    rotY: Math.PI,
    districtNote: 'Distillery Mill Street East — Clerestory brick malt-mill & furnace flue east of Parliament'
  },
  {
    x: 112.5,
    z: 14.0,
    slot: 'building_extra_27',
    targetHeight: 15.4,
    maxExtent: 9.4,
    rotY: -Math.PI / 2,
    districtNote: 'Corktown & Parliament North — Victorian brick masonry mill facing Parliament St'
  },
  {
    x: 128.5,
    z: 15.0,
    slot: 'building_extra_27',
    targetHeight: 15.6,
    maxExtent: 9.4,
    rotY: 0,
    districtNote: 'Eastern Corktown — Industrial gothic brick kiln facing Queen St E toward the Don'
  },

  // =========================================================================
  // 5. CHURCH-WELLESLEY GOTHIC REVIVAL CHAPELS (3 placements)
  // =========================================================================
  {
    x: 48.5,
    z: -42.5,
    slot: 'building_extra_28',
    targetHeight: 17.5,
    maxExtent: 8.2,
    rotY: Math.PI / 2,
    districtNote: 'Church-Wellesley Village — Gothic Revival stone chapel with flying buttresses facing Church St'
  },
  {
    x: 48.5,
    z: -53.0,
    slot: 'building_extra_28',
    targetHeight: 17.0,
    maxExtent: 8.2,
    rotY: -Math.PI / 2,
    districtNote: 'Church-Wellesley & Yonge — Lancet belfry stone chapel between Wellesley & Bloor'
  },
  {
    x: 48.5,
    z: -84.5,
    slot: 'building_extra_28',
    targetHeight: 17.2,
    maxExtent: 8.2,
    rotY: Math.PI / 2,
    districtNote: 'North Church / Rosedale Edge — Steep-slate Gothic parish chapel north of Bloor St E'
  },

  // =========================================================================
  // 6. THE ANNEX & BALDWIN VILLAGE TURRETED MANSIONS (4 placements)
  // =========================================================================
  {
    x: -67.5,
    z: -74.0,
    slot: 'building_extra_30',
    targetHeight: 14.5,
    maxExtent: 9.4,
    rotY: Math.PI / 2,
    districtNote: 'The Annex (Spadina & Bloor West) — Witch-hat turreted Victorian Gothic mansion'
  },
  {
    x: -46.5,
    z: -74.0,
    slot: 'building_extra_30',
    targetHeight: 14.8,
    maxExtent: 9.4,
    rotY: -Math.PI / 2,
    districtNote: 'The Annex (Madison Ave Heritage Row) — Turreted Annex manor facing west onto Spadina Ave'
  },
  {
    x: -88.0,
    z: -52.0,
    slot: 'building_extra_30',
    targetHeight: 14.2,
    maxExtent: 9.4,
    rotY: Math.PI / 2,
    districtNote: 'Harbord / Baldwin West — Steep-gabled dark brick Victorian manor between Bathurst & Ossington'
  },
  {
    x: -67.5,
    z: -52.0,
    slot: 'building_extra_30',
    targetHeight: 14.4,
    maxExtent: 9.4,
    rotY: Math.PI / 2,
    districtNote: 'Baldwin Village & St. George West — Turreted stone-porch residence between College & Bloor'
  },

  // =========================================================================
  // 7. ST. LAWRENCE MARKET & HARBOURFRONT SOUTH CORE (3 placements)
  // =========================================================================
  {
    x: 80.0,
    z: 61.0,
    slot: 'building_extra_31',
    targetHeight: 16.5,
    maxExtent: 8.6,
    rotY: -Math.PI / 2,
    districtNote: 'St. Lawrence Old Town — Gothic brick market hall & verdigris clock cupola facing Jarvis St'
  },
  {
    x: 63.5,
    z: 86.0,
    slot: 'building_extra_31',
    targetHeight: 15.8,
    maxExtent: 8.2,
    rotY: Math.PI,
    districtNote: 'St. Lawrence South Market (Front & Jarvis) — Arched arcade market hall facing Front St E'
  },
  {
    x: 48.5,
    z: 84.5,
    slot: 'building_extra_31',
    targetHeight: 15.5,
    maxExtent: 8.2,
    rotY: Math.PI,
    districtNote: 'Harbourfront & Yonge South Core — Clock-cupola gothic civic hall above Queens Quay'
  },

  // =========================================================================
  // 8. CHINATOWN SPADINA & KENSINGTON PAGODA SHOPHOUSES (3 placements)
  // =========================================================================
  {
    x: -45.5,
    z: 7.0,
    slot: 'building_extra_32',
    targetHeight: 13.8,
    maxExtent: 9.2,
    rotY: -Math.PI / 2,
    districtNote: 'Chinatown Spadina & Dundas East — Corner pagoda-gable merchant shophouse facing Spadina Ave'
  },
  {
    x: -67.5,
    z: 4.5,
    slot: 'building_extra_32',
    targetHeight: 13.6,
    maxExtent: 9.2,
    rotY: Math.PI / 2,
    districtNote: 'Chinatown Spadina & Dundas West — Crimson-lantern tiered-eave shophouse framing the Spadina corridor'
  },
  {
    x: -87.0,
    z: -25.5,
    slot: 'building_extra_32',
    targetHeight: 13.4,
    maxExtent: 8.0,
    rotY: Math.PI / 2,
    districtNote: 'Kensington / Baldwin Lantern Walk — Nocturnal timber-and-brick pagoda corner house near College & Bathurst'
  }
] as const;
