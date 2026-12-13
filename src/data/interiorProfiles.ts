import type { BuildingId } from '../types/game';

export type InteriorDecorItemKind =
  | 'bookshelf'
  | 'armchair'
  | 'dining_table'
  | 'desk'
  | 'cabinet'
  | 'chest'
  | 'candelabra'
  | 'plant_pot'
  | 'display_pedestal'
  | 'velvet_divan'
  | 'alchemy_rack'
  | 'pew_bench'
  | 'loom_table'
  | 'globe_stand';

export interface InteriorDecorPlacement {
  kind: InteriorDecorItemKind;
  x: number;
  z: number;
  rotY: number;
  scale?: number;
  tintHex?: number;
}

export interface BuildingInteriorProfile {
  buildingId: BuildingId;
  moodName: string;
  carpetColor: number;
  carpetBorderColor: number;
  bannerColor: number;
  bannerTrimColor: number;
  ambientTint: number;
  candleGlowTint: number;
  stainedGlassTint: number;
  wallAccentTint: number;
  furnitureTint: number;
  decorItems: InteriorDecorPlacement[];
}

/**
 * Distinct per-building color palette and curated interior furniture/items for
 * ALL 14 enterable buildings in Toronno. Every house has its own color mood,
 * rug & tapestry palette, lighting tint, and unique combination of items.
 */
export const BUILDING_INTERIOR_PROFILES: Record<BuildingId, BuildingInteriorProfile> = {
  sweatshop: {
    buildingId: 'sweatshop',
    moodName: 'Spadina Burnt-Amber & Rust Brick',
    carpetColor: 0x6b2f21,
    carpetBorderColor: 0xe39b3b,
    bannerColor: 0x7d3622,
    bannerTrimColor: 0xf0b854,
    ambientTint: 0xffb36b,
    candleGlowTint: 0xff9f38,
    stainedGlassTint: 0xd97834,
    wallAccentTint: 0x5c2f24,
    furnitureTint: 0x7a5236,
    decorItems: [
      { kind: 'loom_table', x: -7.2, z: -2.4, rotY: 0.2, tintHex: 0x8a5430 },
      { kind: 'loom_table', x: 7.2, z: 2.2, rotY: -0.25, tintHex: 0x7a482c },
      { kind: 'chest', x: -7.5, z: 3.4, rotY: 0.5, tintHex: 0x5c3622 },
      { kind: 'cabinet', x: 7.4, z: -3.8, rotY: -Math.PI / 2, tintHex: 0x663f2b },
      { kind: 'candelabra', x: -4.8, z: -4.2, rotY: 0, tintHex: 0xe39b3b }
    ]
  },
  citadel: {
    buildingId: 'citadel',
    moodName: 'Royal Indigo & Solar Gold',
    carpetColor: 0x1e2c5c,
    carpetBorderColor: 0xf7c948,
    bannerColor: 0x182552,
    bannerTrimColor: 0xffd75e,
    ambientTint: 0x99b8ff,
    candleGlowTint: 0xffd152,
    stainedGlassTint: 0x4d73e6,
    wallAccentTint: 0x262e54,
    furnitureTint: 0x3b426b,
    decorItems: [
      { kind: 'globe_stand', x: -7.1, z: -3.4, rotY: 0.4, tintHex: 0xf5c542 },
      { kind: 'globe_stand', x: 7.1, z: -3.4, rotY: -0.4, tintHex: 0x6b9cff },
      { kind: 'display_pedestal', x: -7.3, z: 2.6, rotY: 0.2, tintHex: 0x4d62a8 },
      { kind: 'armchair', x: 7.0, z: 3.1, rotY: -2.3, tintHex: 0x24346b },
      { kind: 'candelabra', x: 4.9, z: -4.5, rotY: 0, tintHex: 0xffd75e }
    ]
  },
  union_crypt: {
    buildingId: 'union_crypt',
    moodName: 'Submerged Teal & Lantern Cyan',
    carpetColor: 0x173f4f,
    carpetBorderColor: 0x66c7e0,
    bannerColor: 0x123240,
    bannerTrimColor: 0x7fd6ed,
    ambientTint: 0x66c2db,
    candleGlowTint: 0x73d8f2,
    stainedGlassTint: 0x348ba6,
    wallAccentTint: 0x1e3845,
    furnitureTint: 0x2c4a59,
    decorItems: [
      { kind: 'pew_bench', x: -7.4, z: -2.2, rotY: Math.PI / 2, tintHex: 0x2d5061 },
      { kind: 'pew_bench', x: 7.4, z: 2.2, rotY: -Math.PI / 2, tintHex: 0x2d5061 },
      { kind: 'chest', x: -7.2, z: 3.4, rotY: 0.35, tintHex: 0x3b5866 },
      { kind: 'chest', x: 7.2, z: -3.6, rotY: -0.45, tintHex: 0x244252 },
      { kind: 'candelabra', x: -4.9, z: 3.8, rotY: 0, tintHex: 0x7fd6ed }
    ]
  },
  osgoode_hall: {
    buildingId: 'osgoode_hall',
    moodName: 'Jade Marble & Verdigris Court',
    carpetColor: 0x1c523c,
    carpetBorderColor: 0xd9c266,
    bannerColor: 0x174533,
    bannerTrimColor: 0x82e3ab,
    ambientTint: 0x8ce0b3,
    candleGlowTint: 0xc2f0a8,
    stainedGlassTint: 0x3ea875,
    wallAccentTint: 0x264a3b,
    furnitureTint: 0x3b5949,
    decorItems: [
      { kind: 'desk', x: -7.1, z: -2.8, rotY: 0.45, tintHex: 0x3a5443 },
      { kind: 'bookshelf', x: 7.5, z: -3.2, rotY: -Math.PI / 2, tintHex: 0x2e4a3b },
      { kind: 'pew_bench', x: -6.8, z: 3.3, rotY: 0.15, tintHex: 0x2a4536 },
      { kind: 'armchair', x: 6.9, z: 2.8, rotY: -2.4, tintHex: 0x1e5c42 },
      { kind: 'display_pedestal', x: 4.8, z: -4.4, rotY: 0, tintHex: 0xd9c266 }
    ]
  },
  velvet_salon: {
    buildingId: 'velvet_salon',
    moodName: 'Scarlet Velvet & Rose-Plum',
    carpetColor: 0x6e1329,
    carpetBorderColor: 0xf2a950,
    bannerColor: 0x5c0f24,
    bannerTrimColor: 0xff6b8b,
    ambientTint: 0xff7a96,
    candleGlowTint: 0xff5978,
    stainedGlassTint: 0xd9385a,
    wallAccentTint: 0x571729,
    furnitureTint: 0x691e34,
    decorItems: [
      { kind: 'velvet_divan', x: -7.2, z: -2.4, rotY: 0.75, tintHex: 0x8f1a38 },
      { kind: 'velvet_divan', x: 7.1, z: 2.6, rotY: -2.3, tintHex: 0x7a1632 },
      { kind: 'dining_table', x: -6.9, z: 3.2, rotY: 0.2, tintHex: 0x59202e },
      { kind: 'armchair', x: 7.1, z: -3.2, rotY: -1.1, tintHex: 0x992040 },
      { kind: 'candelabra', x: -4.7, z: -4.4, rotY: 0, tintHex: 0xff94ab }
    ]
  },
  wax_foundry: {
    buildingId: 'wax_foundry',
    moodName: 'Honey Beeswax & Warm Saffron',
    carpetColor: 0x704819,
    carpetBorderColor: 0xffcc54,
    bannerColor: 0x5e3b14,
    bannerTrimColor: 0xffd56b,
    ambientTint: 0xffcf70,
    candleGlowTint: 0xffbb3b,
    stainedGlassTint: 0xe8a23a,
    wallAccentTint: 0x593a1d,
    furnitureTint: 0x78532a,
    decorItems: [
      { kind: 'alchemy_rack', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x96682c },
      { kind: 'cabinet', x: 7.4, z: -3.0, rotY: -Math.PI / 2, tintHex: 0x7d5524 },
      { kind: 'dining_table', x: -6.8, z: 3.1, rotY: 0.1, tintHex: 0x855a2c },
      { kind: 'chest', x: 7.0, z: 2.9, rotY: -0.5, tintHex: 0x66451e },
      { kind: 'candelabra', x: 4.8, z: -4.2, rotY: 0, tintHex: 0xffd56b }
    ]
  },
  distillery_crucible: {
    buildingId: 'distillery_crucible',
    moodName: 'Molten Copper & Ember Terracotta',
    carpetColor: 0x6e2612,
    carpetBorderColor: 0xff8c42,
    bannerColor: 0x5c1d0e,
    bannerTrimColor: 0xff9d4d,
    ambientTint: 0xff8b47,
    candleGlowTint: 0xff6e2b,
    stainedGlassTint: 0xe05822,
    wallAccentTint: 0x542318,
    furnitureTint: 0x6e3622,
    decorItems: [
      { kind: 'alchemy_rack', x: -7.4, z: -2.8, rotY: Math.PI / 2, tintHex: 0xa64d26 },
      { kind: 'alchemy_rack', x: 7.4, z: -2.8, rotY: -Math.PI / 2, tintHex: 0x994520 },
      { kind: 'chest', x: -7.1, z: 3.3, rotY: 0.4, tintHex: 0x5c2c1b },
      { kind: 'display_pedestal', x: 7.0, z: 3.1, rotY: -0.3, tintHex: 0xd46a2c },
      { kind: 'candelabra', x: -4.9, z: 3.9, rotY: 0, tintHex: 0xff8c42 }
    ]
  },
  star_cistern: {
    buildingId: 'star_cistern',
    moodName: 'Sapphire Starlight & Midnight Cobalt',
    carpetColor: 0x162d59,
    carpetBorderColor: 0x82ccff,
    bannerColor: 0x11244a,
    bannerTrimColor: 0x9ed8ff,
    ambientTint: 0x7cbfff,
    candleGlowTint: 0x8cd0ff,
    stainedGlassTint: 0x3b84d9,
    wallAccentTint: 0x1b3054,
    furnitureTint: 0x264170,
    decorItems: [
      { kind: 'globe_stand', x: -7.1, z: -3.2, rotY: 0.3, tintHex: 0x7dc8ff },
      { kind: 'display_pedestal', x: 7.1, z: -3.2, rotY: -0.3, tintHex: 0x3f78bf },
      { kind: 'pew_bench', x: -7.0, z: 3.2, rotY: 0.25, tintHex: 0x223c69 },
      { kind: 'plant_pot', x: 7.0, z: 3.1, rotY: 0, tintHex: 0x35698f },
      { kind: 'candelabra', x: 4.9, z: -4.4, rotY: 0, tintHex: 0x9ed8ff }
    ]
  },
  st_james_nave: {
    buildingId: 'st_james_nave',
    moodName: 'Cathedral Violet & Gilded Brass',
    carpetColor: 0x451f5e,
    carpetBorderColor: 0xe6bc5c,
    bannerColor: 0x38174f,
    bannerTrimColor: 0xf2cb6b,
    ambientTint: 0xc294ff,
    candleGlowTint: 0xf2c86b,
    stainedGlassTint: 0x8b4cd9,
    wallAccentTint: 0x38234a,
    furnitureTint: 0x4c2f63,
    decorItems: [
      { kind: 'pew_bench', x: -6.8, z: -2.0, rotY: 0, tintHex: 0x4a2e5c },
      { kind: 'pew_bench', x: 6.8, z: -2.0, rotY: 0, tintHex: 0x4a2e5c },
      { kind: 'pew_bench', x: -6.8, z: 3.4, rotY: 0, tintHex: 0x4a2e5c },
      { kind: 'display_pedestal', x: 7.2, z: 3.2, rotY: -0.2, tintHex: 0xe6bc5c },
      { kind: 'candelabra', x: -4.8, z: -4.6, rotY: 0, tintHex: 0xf2cb6b }
    ]
  },
  allan_glasshouse: {
    buildingId: 'allan_glasshouse',
    moodName: 'Botanical Emerald & Moonlit Moss',
    carpetColor: 0x1b5431,
    carpetBorderColor: 0x8ef29e,
    bannerColor: 0x154227,
    bannerTrimColor: 0x9ef7ad,
    ambientTint: 0x87f0a6,
    candleGlowTint: 0xb8ffa8,
    stainedGlassTint: 0x3cc46c,
    wallAccentTint: 0x1e472d,
    furnitureTint: 0x2c5c3b,
    decorItems: [
      { kind: 'plant_pot', x: -7.2, z: -3.0, rotY: 0.2, tintHex: 0x2f7d47 },
      { kind: 'plant_pot', x: 7.2, z: -3.0, rotY: -0.2, tintHex: 0x3c8f52 },
      { kind: 'plant_pot', x: -7.1, z: 3.3, rotY: 0.4, tintHex: 0x286e3d },
      { kind: 'dining_table', x: 7.0, z: 2.9, rotY: -0.35, tintHex: 0x3b6345 },
      { kind: 'armchair', x: -4.8, z: -4.3, rotY: 0.6, tintHex: 0x255e38 }
    ]
  },
  casa_loma: {
    buildingId: 'casa_loma',
    moodName: 'Burgundy Fortress & Burnished Silver',
    carpetColor: 0x631919,
    carpetBorderColor: 0xdbe0e8,
    bannerColor: 0x521212,
    bannerTrimColor: 0xf05a4f,
    ambientTint: 0xff8a80,
    candleGlowTint: 0xff9e75,
    stainedGlassTint: 0xc73a32,
    wallAccentTint: 0x451c1c,
    furnitureTint: 0x5c2b2b,
    decorItems: [
      { kind: 'dining_table', x: -7.3, z: -2.4, rotY: 0.1, tintHex: 0x592d25 },
      { kind: 'armchair', x: 7.3, z: -2.8, rotY: -1.1, tintHex: 0x7a1f1f },
      { kind: 'bookshelf', x: -7.6, z: 3.2, rotY: Math.PI / 2, tintHex: 0x4f2626 },
      { kind: 'display_pedestal', x: 7.3, z: 3.2, rotY: -0.2, tintHex: 0xcfd6e0 },
      { kind: 'candelabra', x: 4.9, z: -4.5, rotY: 0, tintHex: 0xf05a4f }
    ]
  },
  rom_vault: {
    buildingId: 'rom_vault',
    moodName: 'Amethyst Prism & Rose-Gold Relic',
    carpetColor: 0x3c2569,
    carpetBorderColor: 0xd4a6ff,
    bannerColor: 0x2f1d54,
    bannerTrimColor: 0xe3b8ff,
    ambientTint: 0xb594ff,
    candleGlowTint: 0xd6b0ff,
    stainedGlassTint: 0x8d63e8,
    wallAccentTint: 0x332459,
    furnitureTint: 0x4a3578,
    decorItems: [
      { kind: 'display_pedestal', x: -7.2, z: -3.1, rotY: 0.3, tintHex: 0xa682ff },
      { kind: 'display_pedestal', x: 7.2, z: -3.1, rotY: -0.3, tintHex: 0xe0a6cf },
      { kind: 'display_pedestal', x: -7.1, z: 3.2, rotY: 0.2, tintHex: 0x7f62c9 },
      { kind: 'cabinet', x: 7.4, z: 3.0, rotY: -Math.PI / 2, tintHex: 0x45316e },
      { kind: 'globe_stand', x: 4.8, z: -4.4, rotY: 0, tintHex: 0xd4a6ff }
    ]
  },
  philosopher_cloister: {
    buildingId: 'philosopher_cloister',
    moodName: 'Ochre Parchment & Library Olive',
    carpetColor: 0x4f4321,
    carpetBorderColor: 0xedd079,
    bannerColor: 0x364229,
    bannerTrimColor: 0xe8ca6f,
    ambientTint: 0xf0d68a,
    candleGlowTint: 0xffe085,
    stainedGlassTint: 0xb89c46,
    wallAccentTint: 0x3d3824,
    furnitureTint: 0x5c4f31,
    decorItems: [
      { kind: 'bookshelf', x: -7.5, z: -2.8, rotY: Math.PI / 2, tintHex: 0x695432 },
      { kind: 'bookshelf', x: 7.5, z: -2.8, rotY: -Math.PI / 2, tintHex: 0x695432 },
      { kind: 'armchair', x: -6.8, z: 3.1, rotY: 0.75, tintHex: 0x385239 },
      { kind: 'desk', x: 6.9, z: 2.9, rotY: -0.65, tintHex: 0x5e492b },
      { kind: 'globe_stand', x: -4.8, z: -4.3, rotY: 0, tintHex: 0xedd079 }
    ]
  },
  miracle_chapel: {
    buildingId: 'miracle_chapel',
    moodName: 'Cerulean Quay & Votive Gold',
    carpetColor: 0x1e4469,
    carpetBorderColor: 0xffd269,
    bannerColor: 0x1a3859,
    bannerTrimColor: 0xffe082,
    ambientTint: 0xffd67a,
    candleGlowTint: 0xffc852,
    stainedGlassTint: 0x4298db,
    wallAccentTint: 0x26435e,
    furnitureTint: 0x3a546e,
    decorItems: [
      { kind: 'pew_bench', x: -6.2, z: -2.2, rotY: 0.2, tintHex: 0x2f4f6b },
      { kind: 'candelabra', x: 6.2, z: -2.6, rotY: 0, tintHex: 0xffd269 },
      { kind: 'candelabra', x: -6.2, z: 2.8, rotY: 0, tintHex: 0x7fd0ff },
      { kind: 'display_pedestal', x: 6.2, z: 2.6, rotY: -0.25, tintHex: 0xffd269 },
      { kind: 'plant_pot', x: -4.4, z: -4.0, rotY: 0, tintHex: 0x357a70 }
    ]
  },
  thelema_lodge: {
    buildingId: 'thelema_lodge',
    moodName: 'Upstairs Lodge Amber & Pub Wood',
    carpetColor: 0x5c2020,
    carpetBorderColor: 0xe8a848,
    bannerColor: 0x4a191c,
    bannerTrimColor: 0xf2bf66,
    ambientTint: 0xffc078,
    candleGlowTint: 0xffae4a,
    stainedGlassTint: 0xd47e36,
    wallAccentTint: 0x45241e,
    furnitureTint: 0x6b472d,
    decorItems: [
      { kind: 'dining_table', x: -6.8, z: -2.4, rotY: 0.1, tintHex: 0x6e4728 },
      { kind: 'dining_table', x: 6.8, z: -2.4, rotY: -0.1, tintHex: 0x6e4728 },
      { kind: 'bookshelf', x: -7.5, z: 3.1, rotY: Math.PI / 2, tintHex: 0x4f3220 },
      { kind: 'cabinet', x: 7.4, z: 3.1, rotY: -Math.PI / 2, tintHex: 0x543522 },
      { kind: 'candelabra', x: -4.6, z: -4.4, rotY: 0, tintHex: 0xe8a848 }
    ]
  },
  dillon_bookstore: {
    buildingId: 'dillon_bookstore',
    moodName: 'Sunlit Warm Cedar & Spadina Morning',
    carpetColor: 0x7c4f2b,
    carpetBorderColor: 0xf5d487,
    bannerColor: 0x4e664b,
    bannerTrimColor: 0xf7df9c,
    ambientTint: 0xfff0d4,
    candleGlowTint: 0xffdf99,
    stainedGlassTint: 0x99d6ff,
    wallAccentTint: 0x7a5b3e,
    furnitureTint: 0x8f6239,
    decorItems: [
      { kind: 'bookshelf', x: -7.5, z: -2.8, rotY: Math.PI / 2, tintHex: 0x8c5c32 },
      { kind: 'bookshelf', x: 7.5, z: -2.8, rotY: -Math.PI / 2, tintHex: 0x8c5c32 },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x82552e },
      { kind: 'armchair', x: 6.8, z: 2.8, rotY: -2.2, tintHex: 0x4c6b4b },
      { kind: 'plant_pot', x: -4.6, z: -4.2, rotY: 0, tintHex: 0x488255 }
    ]
  },
  parlour_clinical: {
    buildingId: 'parlour_clinical',
    moodName: 'Mahogany Couch & Brass Lamp Parlour',
    carpetColor: 0x6b2f26,
    carpetBorderColor: 0xe3b778,
    bannerColor: 0x7d3a2f,
    bannerTrimColor: 0xedc68a,
    ambientTint: 0xffcfa0,
    candleGlowTint: 0xffc67d,
    stainedGlassTint: 0xc97b52,
    wallAccentTint: 0x5c362c,
    furnitureTint: 0x6e4332,
    decorItems: [
      { kind: 'velvet_divan', x: -7.2, z: -2.5, rotY: 0.65, tintHex: 0x7a2d24 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.65, tintHex: 0x85372b },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x5e3624 },
      { kind: 'desk', x: 7.2, z: 2.8, rotY: -0.5, tintHex: 0x633b28 }
    ]
  },
  parlour_psychical: {
    buildingId: 'parlour_psychical',
    moodName: 'Drawing-Room Teal & Brass Scale Salon',
    carpetColor: 0x1e5252,
    carpetBorderColor: 0xe3c27a,
    bannerColor: 0x184245,
    bannerTrimColor: 0xf0d28b,
    ambientTint: 0xbde8de,
    candleGlowTint: 0xffd794,
    stainedGlassTint: 0x3b8f8b,
    wallAccentTint: 0x244545,
    furnitureTint: 0x335754,
    decorItems: [
      { kind: 'armchair', x: -7.2, z: -2.5, rotY: 0.65, tintHex: 0x1f5c5c },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.65, tintHex: 0x266966 },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x3d4f4c },
      { kind: 'cabinet', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x334745 }
    ]
  },
  parlour_letters: {
    buildingId: 'parlour_letters',
    moodName: 'Salon Plum & Inkwell Reading Room',
    carpetColor: 0x572644,
    carpetBorderColor: 0xebc483,
    bannerColor: 0x471d37,
    bannerTrimColor: 0xf5d495,
    ambientTint: 0xf7c3d8,
    candleGlowTint: 0xffcf94,
    stainedGlassTint: 0x9e4b7c,
    wallAccentTint: 0x4a293d,
    furnitureTint: 0x5e344b,
    decorItems: [
      { kind: 'armchair', x: -7.2, z: -2.5, rotY: 0.65, tintHex: 0x6b2c52 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.65, tintHex: 0x5e2647 },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x4d2a3d },
      { kind: 'desk', x: 7.2, z: 2.8, rotY: -0.5, tintHex: 0x572f44 }
    ]
  },
  parlour_heteronyms: {
    buildingId: 'parlour_heteronyms',
    moodName: 'Lisbon-Berlin Ochre & Espresso Cafe',
    carpetColor: 0x735221,
    carpetBorderColor: 0xf5d996,
    bannerColor: 0x5e4119,
    bannerTrimColor: 0xfae1a2,
    ambientTint: 0xffe4ad,
    candleGlowTint: 0xffd17a,
    stainedGlassTint: 0xc99238,
    wallAccentTint: 0x594224,
    furnitureTint: 0x6e512c,
    decorItems: [
      { kind: 'armchair', x: -7.2, z: -2.5, rotY: 0.65, tintHex: 0x8a6124 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.65, tintHex: 0x7a5520 },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x5c4221 },
      { kind: 'plant_pot', x: 7.2, z: 2.8, rotY: 0, tintHex: 0x4b784b }
    ]
  },
  parlour_clinic_london: {
    buildingId: 'parlour_clinic_london',
    moodName: 'Chamomile Terracotta & Brass Clipboard Study',
    carpetColor: 0x703b2c,
    carpetBorderColor: 0xeec992,
    bannerColor: 0x5e3023,
    bannerTrimColor: 0xf4d5a4,
    ambientTint: 0xffd8b3,
    candleGlowTint: 0xffcb8c,
    stainedGlassTint: 0xc97b52,
    wallAccentTint: 0x54332a,
    furnitureTint: 0x6e4434,
    decorItems: [
      { kind: 'velvet_divan', x: -7.1, z: -2.6, rotY: 0.55, tintHex: 0x823e2f },
      { kind: 'desk', x: 7.2, z: -2.4, rotY: -0.6, tintHex: 0x613c2a },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x593728 },
      { kind: 'plant_pot', x: 7.1, z: 2.8, rotY: 0, tintHex: 0x4d7a4f }
    ]
  },
  parlour_prieure: {
    buildingId: 'parlour_prieure',
    moodName: 'Fontainebleau Cedar & Slate Armagnac Lounge',
    carpetColor: 0x244659,
    carpetBorderColor: 0xe6c37e,
    bannerColor: 0x1d3847,
    bannerTrimColor: 0xf0d18d,
    ambientTint: 0xc2e2f2,
    candleGlowTint: 0xffd58a,
    stainedGlassTint: 0x4882a6,
    wallAccentTint: 0x253c4a,
    furnitureTint: 0x3b4d59,
    decorItems: [
      { kind: 'armchair', x: -7.2, z: -2.5, rotY: 0.7, tintHex: 0x2a5369 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.7, tintHex: 0x325d73 },
      { kind: 'cabinet', x: -7.4, z: 2.8, rotY: Math.PI / 2, tintHex: 0x4a3828 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x453528 }
    ]
  },
  parlour_monist: {
    buildingId: 'parlour_monist',
    moodName: 'Amethyst Library & Darjeeling Tea Room',
    carpetColor: 0x4a2e63,
    carpetBorderColor: 0xe8c78a,
    bannerColor: 0x3c2352,
    bannerTrimColor: 0xf2d59b,
    ambientTint: 0xe2c8ff,
    candleGlowTint: 0xffd494,
    stainedGlassTint: 0x8b5cb5,
    wallAccentTint: 0x3d2a52,
    furnitureTint: 0x523969,
    decorItems: [
      { kind: 'bookshelf', x: -7.5, z: -2.6, rotY: Math.PI / 2, tintHex: 0x4b345e },
      { kind: 'bookshelf', x: 7.5, z: -2.6, rotY: -Math.PI / 2, tintHex: 0x4b345e },
      { kind: 'armchair', x: -7.0, z: 2.8, rotY: 0.45, tintHex: 0x623b7a },
      { kind: 'desk', x: 7.1, z: 2.8, rotY: -0.5, tintHex: 0x523561 }
    ]
  },
  parlour_berlin: {
    buildingId: 'parlour_berlin',
    moodName: 'Berlin Ochre Wallpaper & Espresso Study',
    carpetColor: 0x634824,
    carpetBorderColor: 0xf0d28b,
    bannerColor: 0x523b1d,
    bannerTrimColor: 0xf7dc99,
    ambientTint: 0xffe2a6,
    candleGlowTint: 0xffcf73,
    stainedGlassTint: 0xbd8d3c,
    wallAccentTint: 0x4d3a21,
    furnitureTint: 0x634a2b,
    decorItems: [
      { kind: 'dining_table', x: -7.1, z: -2.5, rotY: 0.25, tintHex: 0x5e4324 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.65, tintHex: 0x735228 },
      { kind: 'bookshelf', x: -7.5, z: 2.8, rotY: Math.PI / 2, tintHex: 0x543c22 },
      { kind: 'globe_stand', x: 7.1, z: 2.8, rotY: -0.3, tintHex: 0xd9a84e }
    ]
  },
  house_humber_mill: {
    buildingId: 'house_humber_mill',
    moodName: 'Humber Millstone Hearth & Cedar Study',
    carpetColor: 0x3b4859,
    carpetBorderColor: 0xd4b678,
    bannerColor: 0x2c3645,
    bannerTrimColor: 0xe8c98a,
    ambientTint: 0xc9d9ec,
    candleGlowTint: 0xffd28c,
    stainedGlassTint: 0x5c7c9e,
    wallAccentTint: 0x333c48,
    furnitureTint: 0x4b4238,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x4b4238 },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x3b4859 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x333c48 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x4b4238 }
    ]
  },
  house_humber_landing: {
    buildingId: 'house_humber_landing',
    moodName: 'Western Shore Driftwood Parlour',
    carpetColor: 0x2e4e4a,
    carpetBorderColor: 0xd9c28a,
    bannerColor: 0x223c38,
    bannerTrimColor: 0xe8d49c,
    ambientTint: 0xc2e6df,
    candleGlowTint: 0xffd699,
    stainedGlassTint: 0x4b8a80,
    wallAccentTint: 0x2b3e3c,
    furnitureTint: 0x4a3d31,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x4a3d31 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x2e4e4a },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x2b3e3c },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x4a3d31 }
    ]
  },
  house_high_park_lodge: {
    buildingId: 'house_high_park_lodge',
    moodName: 'High Park Oakwood Caretaker Lounge',
    carpetColor: 0x364a34,
    carpetBorderColor: 0xdcb876,
    bannerColor: 0x2a3b28,
    bannerTrimColor: 0xedcc8c,
    ambientTint: 0xd4e8cf,
    candleGlowTint: 0xffcf82,
    stainedGlassTint: 0x588254,
    wallAccentTint: 0x303c2e,
    furnitureTint: 0x4d3b2b,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x4d3b2b },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x364a34 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x303c2e },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x4d3b2b }
    ]
  },
  house_high_park_south: {
    buildingId: 'house_high_park_south',
    moodName: 'Grenadier Pond Cedar Reading Room',
    carpetColor: 0x54402a,
    carpetBorderColor: 0xe8c584,
    bannerColor: 0x42311f,
    bannerTrimColor: 0xf2d49a,
    ambientTint: 0xffe4bc,
    candleGlowTint: 0xffcf7a,
    stainedGlassTint: 0x997442,
    wallAccentTint: 0x443525,
    furnitureTint: 0x59422e,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x59422e },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x54402a },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x443525 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x59422e }
    ]
  },
  house_roncesvalles_parlor: {
    buildingId: 'house_roncesvalles_parlor',
    moodName: 'Roncesvalles Copper & Plum Parlour',
    carpetColor: 0x593438,
    carpetBorderColor: 0xe2bc7e,
    bannerColor: 0x45262a,
    bannerTrimColor: 0xf0cf92,
    ambientTint: 0xf5d4d0,
    candleGlowTint: 0xffce84,
    stainedGlassTint: 0x945258,
    wallAccentTint: 0x422d30,
    furnitureTint: 0x523632,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x523632 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x593438 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x422d30 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x523632 }
    ]
  },
  house_parkdale_garret: {
    buildingId: 'house_parkdale_garret',
    moodName: 'Parkdale Velvet Mansard Drawing Room',
    carpetColor: 0x4e324a,
    carpetBorderColor: 0xe4c288,
    bannerColor: 0x3d243a,
    bannerTrimColor: 0xf2d49e,
    ambientTint: 0xedd2ea,
    candleGlowTint: 0xffd496,
    stainedGlassTint: 0x875480,
    wallAccentTint: 0x3d2c3c,
    furnitureTint: 0x4e3648,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x4e3648 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x4e324a },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x3d2c3c },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x4e3648 }
    ]
  },
  house_forest_hill_study: {
    buildingId: 'house_forest_hill_study',
    moodName: 'Forest Hill Slate & Brass Study',
    carpetColor: 0x314354,
    carpetBorderColor: 0xdcc084,
    bannerColor: 0x253442,
    bannerTrimColor: 0xebd299,
    ambientTint: 0xcce0f0,
    candleGlowTint: 0xffd694,
    stainedGlassTint: 0x547896,
    wallAccentTint: 0x2c3642,
    furnitureTint: 0x443b32,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x443b32 },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x314354 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x2c3642 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x443b32 }
    ]
  },
  house_dupont_atelier: {
    buildingId: 'house_dupont_atelier',
    moodName: 'Dupont Draftsman Brick Studio',
    carpetColor: 0x5a3e28,
    carpetBorderColor: 0xe8c47e,
    bannerColor: 0x47301e,
    bannerTrimColor: 0xf5d694,
    ambientTint: 0xffe0b8,
    candleGlowTint: 0xffcc75,
    stainedGlassTint: 0xa16c3c,
    wallAccentTint: 0x453324,
    furnitureTint: 0x593f2b,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x593f2b },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x5a3e28 },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x453324 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x593f2b }
    ]
  },
  house_lawrence_observatory: {
    buildingId: 'house_lawrence_observatory',
    moodName: 'Lawrence Brass Telescope Salon',
    carpetColor: 0x463d24,
    carpetBorderColor: 0xebd088,
    bannerColor: 0x38301b,
    bannerTrimColor: 0xf7e09e,
    ambientTint: 0xfff0c4,
    candleGlowTint: 0xffd47a,
    stainedGlassTint: 0xa88a3e,
    wallAccentTint: 0x3d3624,
    furnitureTint: 0x54462c,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x54462c },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x463d24 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x3d3624 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x54462c }
    ]
  },
  house_st_clair_manse: {
    buildingId: 'house_st_clair_manse',
    moodName: 'St. Clair Violet Stone Manse',
    carpetColor: 0x3f3659,
    carpetBorderColor: 0xdfc28a,
    bannerColor: 0x302847,
    bannerTrimColor: 0xedd49e,
    ambientTint: 0xdcd4f5,
    candleGlowTint: 0xffd896,
    stainedGlassTint: 0x6c5c9e,
    wallAccentTint: 0x332d45,
    furnitureTint: 0x483c54,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x483c54 },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x3f3659 },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x332d45 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x483c54 }
    ]
  },
  house_eglinton_conservatory: {
    buildingId: 'house_eglinton_conservatory',
    moodName: 'Eglinton Sage & Beeswax Tea-Room',
    carpetColor: 0x2e4d3a,
    carpetBorderColor: 0xe2c788,
    bannerColor: 0x233c2d,
    bannerTrimColor: 0xf0d99e,
    ambientTint: 0xcff0da,
    candleGlowTint: 0xffd98e,
    stainedGlassTint: 0x4c8a66,
    wallAccentTint: 0x293d31,
    furnitureTint: 0x473c2e,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x473c2e },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x2e4d3a },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x293d31 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x473c2e }
    ]
  },
  house_yorkville_mews: {
    buildingId: 'house_yorkville_mews',
    moodName: 'Yorkville Coach-House Library',
    carpetColor: 0x523e2a,
    carpetBorderColor: 0xe6c484,
    bannerColor: 0x402f1f,
    bannerTrimColor: 0xf2d699,
    ambientTint: 0xf7e2c0,
    candleGlowTint: 0xffcf82,
    stainedGlassTint: 0x967046,
    wallAccentTint: 0x423426,
    furnitureTint: 0x56412d,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x56412d },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x523e2a },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x423426 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x56412d }
    ]
  },
  house_rosedale_vicarage: {
    buildingId: 'house_rosedale_vicarage',
    moodName: 'Rosedale Ravine Mulberry Vicarage',
    carpetColor: 0x4c3452,
    carpetBorderColor: 0xe2c086,
    bannerColor: 0x3b2640,
    bannerTrimColor: 0xf0d29c,
    ambientTint: 0xe8d0f0,
    candleGlowTint: 0xffd494,
    stainedGlassTint: 0x7e548a,
    wallAccentTint: 0x3b2c40,
    furnitureTint: 0x4e3950,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x4e3950 },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x4c3452 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x3b2c40 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x4e3950 }
    ]
  },
  house_danforth_lantern: {
    buildingId: 'house_danforth_lantern',
    moodName: 'Danforth Amber Lantern Parlour',
    carpetColor: 0x5c3c22,
    carpetBorderColor: 0xebc67c,
    bannerColor: 0x4a2f19,
    bannerTrimColor: 0xf7d892,
    ambientTint: 0xffdfb4,
    candleGlowTint: 0xffc86e,
    stainedGlassTint: 0xad6e34,
    wallAccentTint: 0x483220,
    furnitureTint: 0x5c4028,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x5c4028 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x5c3c22 },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x483220 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x5c4028 }
    ]
  },
  house_riverdale_manse: {
    buildingId: 'house_riverdale_manse',
    moodName: 'Riverdale Crimson-Gable Sitting Room',
    carpetColor: 0x5c2e38,
    carpetBorderColor: 0xe8c284,
    bannerColor: 0x48222b,
    bannerTrimColor: 0xf5d49a,
    ambientTint: 0xfad2d8,
    candleGlowTint: 0xffd088,
    stainedGlassTint: 0x9c485c,
    wallAccentTint: 0x452830,
    furnitureTint: 0x543238,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x543238 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x5c2e38 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x452830 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x543238 }
    ]
  },
  house_pape_bindery: {
    buildingId: 'house_pape_bindery',
    moodName: 'Pape Avenue Linen & Leather Bindery',
    carpetColor: 0x52402e,
    carpetBorderColor: 0xe2c286,
    bannerColor: 0x403122,
    bannerTrimColor: 0xf0d49c,
    ambientTint: 0xf2e0c4,
    candleGlowTint: 0xffd288,
    stainedGlassTint: 0x8f6f4a,
    wallAccentTint: 0x423528,
    furnitureTint: 0x574330,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x574330 },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x52402e },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x423528 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x574330 }
    ]
  },
  house_leslieville_kiln: {
    buildingId: 'house_leslieville_kiln',
    moodName: 'Leslieville Warm Kiln-Brick Cottage',
    carpetColor: 0x5e3426,
    carpetBorderColor: 0xe8c07e,
    bannerColor: 0x4a271c,
    bannerTrimColor: 0xf5d294,
    ambientTint: 0xffd8be,
    candleGlowTint: 0xffca75,
    stainedGlassTint: 0xa8583c,
    wallAccentTint: 0x472c22,
    furnitureTint: 0x5a392c,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x5a392c },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x5e3426 },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x472c22 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x5a392c }
    ]
  },
  house_bluffs_beacon: {
    buildingId: 'house_bluffs_beacon',
    moodName: 'Scarborough Bluffs Harbour-Watch Room',
    carpetColor: 0x2c4659,
    carpetBorderColor: 0xdcc488,
    bannerColor: 0x213646,
    bannerTrimColor: 0xebd69e,
    ambientTint: 0xc8e4f5,
    candleGlowTint: 0xffd896,
    stainedGlassTint: 0x4c7fa3,
    wallAccentTint: 0x283846,
    furnitureTint: 0x423b32,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x423b32 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x2c4659 },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x283846 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x423b32 }
    ]
  },
  house_bluffs_north: {
    buildingId: 'house_bluffs_north',
    moodName: 'Northeast Escarpment Map-Room',
    carpetColor: 0x393f5c,
    carpetBorderColor: 0xe0c488,
    bannerColor: 0x2c314a,
    bannerTrimColor: 0xeed69e,
    ambientTint: 0xd4daf5,
    candleGlowTint: 0xffd692,
    stainedGlassTint: 0x626ca3,
    wallAccentTint: 0x303448,
    furnitureTint: 0x473e4c,
    decorItems: [
      { kind: 'bookshelf', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x473e4c },
      { kind: 'dining_table', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x393f5c },
      { kind: 'globe_stand', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x303448 },
      { kind: 'desk', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x473e4c }
    ]
  },
  house_beaches_boathouse: {
    buildingId: 'house_beaches_boathouse',
    moodName: 'Kew-Balmy Cedar Lakefront Parlour',
    carpetColor: 0x2b4d44,
    carpetBorderColor: 0xe0c88a,
    bannerColor: 0x203c35,
    bannerTrimColor: 0xeeda9e,
    ambientTint: 0xc6ede0,
    candleGlowTint: 0xffda94,
    stainedGlassTint: 0x488a78,
    wallAccentTint: 0x273d38,
    furnitureTint: 0x493d30,
    decorItems: [
      { kind: 'cabinet', x: -7.4, z: -2.6, rotY: Math.PI / 2, tintHex: 0x493d30 },
      { kind: 'armchair', x: 7.2, z: -2.5, rotY: -0.6, tintHex: 0x2b4d44 },
      { kind: 'candelabra', x: -7.3, z: 2.8, rotY: 0.5, tintHex: 0x273d38 },
      { kind: 'bookshelf', x: 7.4, z: 2.8, rotY: -Math.PI / 2, tintHex: 0x493d30 }
    ]
  }
};
