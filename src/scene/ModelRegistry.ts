import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { SimplifyModifier } from 'three/examples/jsm/modifiers/SimplifyModifier.js';
import { resolveAssetUrl } from '../utils/assetUrl';
import { deinterleaveGeometry, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { batchStaticSubtreeByMaterial } from './MeshBatcher';

export type ModelSlotId =
  | 'dillon'
  | 'crow'
  | 'shoreline_gull'
  | 'mouse'
  | 'cat'
  | 'cat_animated'
  | 'cat_1'
  | 'cat_2'
  | 'acolyte_wizard'
  | 'npc_countess'
  | 'npc_gothic_1'
  | 'npc_gothic_2'
  | 'npc_gothic_3'
  | 'npc_variant_1'
  | 'npc_variant_2'
  | 'npc_variant_3'
  | 'npc_variant_4'
  | 'npc_variant_5'
  | 'npc_variant_6'
  | 'npc_variant_7'
  | 'npc_variant_8'
  | 'npc_variant_9'
  | 'npc_variant_10'
  | 'npc_variant_11'
  | 'npc_variant_12'
  | 'npc_variant_13'
  | 'npc_variant_14'
  | 'npc_variant_15'
  | 'npc_variant_16'
  | 'npc_variant_17'
  | 'npc_variant_18'
  | 'building_gothic_1'
  | 'building_gothic_2'
  | 'building_haunted_house'
  | 'building_house_for_spirits'
  | 'building_medieval_lowpoly'
  | 'building_medieval_1'
  | 'building_two_storey_house'
  | 'building_wooden_house'
  | 'building_dark_1'
  | 'building_dark_2'
  | 'building_dark_3'
  | 'building_dark_4'
  | 'building_extra_1'
  | 'building_extra_2'
  | 'building_extra_3'
  | 'building_extra_4'
  | 'building_extra_5'
  | 'building_extra_6'
  | 'building_extra_7'
  | 'building_extra_8'
  | 'building_extra_9'
  | 'building_extra_10'
  | 'building_extra_11'
  | 'building_extra_12'
  | 'building_extra_13'
  | 'building_extra_14'
  | 'building_extra_15'
  | 'building_extra_16'
  | 'building_extra_17'
  | 'building_extra_18'
  | 'building_extra_19'
  | 'building_extra_20'
  | 'building_extra_21'
  | 'building_extra_22'
  | 'building_extra_23'
  | 'building_extra_24'
  | 'building_extra_25'
  | 'building_extra_26'
  | 'building_extra_27'
  | 'building_extra_28'
  | 'building_extra_29'
  | 'building_extra_30'
  | 'building_extra_31'
  | 'building_extra_32'
  | 'interior_furniture'
  | 'interior_props_2'
  | 'interior_prop_bookshelf'
  | 'interior_prop_armchair'
  | 'interior_prop_clock'
  | 'interior_prop_table'
  | 'interior_prop_chest'
  | 'interior_prop_cabinet'
  | 'interior_prop_altar'
  | 'interior_prop_pew'
  | 'interior_prop_settee'
  | 'interior_prop_lectern'
  | 'interior_prop_chandelier'
  | 'interior_prop_sewing'
  | 'streetlamp'
  | 'streetlamp_2'
  | 'tram_car'
  | 'dragon'
  | 'secret_drake'
  | 'secret_black_pig'
  | 'musician_neil_old'
  | 'musician_hurry'
  | 'musician_glenn_ghoul'
  | 'musician_workds'
  | 'npc_hairy_magg'
  | 'npc_noble_1'
  | 'npc_noble_2'
  | 'npc_noble_3'
  | 'npc_noble_4'
  | 'npc_myhat_mycandy'
  | 'npc_director_1'
  | 'npc_director_2'
  | 'npc_director_3'
  | 'clerk_bookstore_1'
  | 'clerk_bookstore_2'
  | 'clerk_bookstore_3'
  | 'clerk_bookstore_4'
  | 'clerk_produce_1'
  | 'clerk_produce_2'
  | 'clerk_produce_3'
  | 'clerk_produce_4'
  | 'npc_non_fisherman'
  | 'prop_bookshop_shelf_full'
  | 'prop_bookshop_shelf_tall'
  | 'prop_bookshop_open_book'
  | 'prop_bookshop_ladder'
  | 'prop_bookshop_armchair'
  | 'prop_bookshop_lamp'
  | 'prop_cash_register'
  | 'prop_book_stack_tall'
  | 'prop_produce_crate_veg'
  | 'prop_produce_apples_crate'
  | 'prop_produce_greens_crate'
  | 'prop_produce_jars_shelf'
  | 'prop_produce_scale'
  | 'prop_produce_basket'
  | 'prop_produce_tomato_crate'
  | 'prop_shop_counter'
  | 'prop_produce_cans_shelf'
  | 'prop_produce_veg_rack'
  | 'prop_bookstore_display_table'
  | 'sky_moon'
  | 'chicken_drumstick'
  | 'arcane_relic'
  | 'bench'
  | 'tree_gothic'
  | 'tree_1'
  | 'tree_2'
  | 'tree_3'
  | 'tree_4'
  | 'tree_5'
  | 'tree_6'
  | 'tree_7'
  | 'beer_bottle'
  | 'candle_stand'
  | 'candle_gothic'
  | 'candelabra_gothic'
  | 'candle_cluster_2'
  | 'candle_var_1'
  | 'candle_var_2'
  | 'candle_var_3'
  | 'candle_var_4'
  | 'candle_var_5'
  | 'citadel_tower'
  | 'prop_botanical_plant'
  | 'prop_gothic_statue'
  | 'prop_brass_urn'
  | 'prop_iron_cauldron'
  | 'prop_furnace_stove'
  | 'prop_brass_goblet'
  | 'prop_wooden_barrel'
  | 'prop_wooden_boat'
  | 'prop_ornate_mirror'
  | 'prop_lantern'
  | 'prop_gothic_torch';

export const MODEL_SLOT_PATHS: Record<ModelSlotId, string> = {
  dillon: '/models/dillon.glb',
  crow: '/models/crow.glb',
  shoreline_gull: '/models/shoreline_gull.glb',
  mouse: '/models/mouse.glb',
  cat: '/models/cat.glb',
  cat_animated: '/models/cat_animated.glb',
  cat_1: '/models/cat_animated.glb',
  cat_2: '/models/cat_animated.glb',
  acolyte_wizard: '/models/acolyte_wizard.glb',
  npc_countess: '/models/npc_countess.glb',
  npc_gothic_1: '/models/npc_gothic_1.glb',
  npc_gothic_2: '/models/npc_gothic_2.glb',
  npc_gothic_3: '/models/npc_gothic_3.glb',
  npc_variant_1: '/models/npc_variant_1.glb',
  npc_variant_2: '/models/npc_variant_2.glb',
  npc_variant_3: '/models/npc_variant_3.glb',
  npc_variant_4: '/models/npc_variant_4.glb',
  npc_variant_5: '/models/npc_variant_5.glb',
  npc_variant_6: '/models/npc_variant_6.glb',
  npc_variant_7: '/models/npc_variant_7.glb',
  npc_variant_8: '/models/npc_variant_8.glb',
  npc_variant_9: '/models/npc_variant_9.glb',
  npc_variant_10: '/models/npc_variant_10.glb',
  npc_variant_11: '/models/npc_variant_11.glb',
  npc_variant_12: '/models/npc_variant_12.glb',
  npc_variant_13: '/models/npc_variant_13.glb',
  npc_variant_14: '/models/npc_variant_14.glb',
  npc_variant_15: '/models/npc_variant_15.glb',
  npc_variant_16: '/models/npc_variant_16.glb',
  npc_variant_17: '/models/npc_variant_17.glb',
  npc_variant_18: '/models/npc_variant_18.glb',
  building_gothic_1: '/models/building_gothic_1.glb',
  building_gothic_2: '/models/building_gothic_2.glb',
  building_haunted_house: '/models/building_haunted_house.glb',
  building_house_for_spirits: '/models/building_house_for_spirits.glb',
  building_medieval_lowpoly: '/models/building_medieval_lowpoly.glb',
  building_medieval_1: '/models/building_medieval_1.glb',
  building_two_storey_house: '/models/building_two_storey_house.glb',
  building_wooden_house: '/models/building_wooden_house.glb',
  building_dark_1: '/models/building_dark_1.glb',
  building_dark_2: '/models/building_dark_2.glb',
  building_dark_3: '/models/building_dark_3.glb',
  building_dark_4: '/models/building_dark_4.glb',
  building_extra_1: '/models/building_extra_1.glb',
  building_extra_2: '/models/building_extra_2.glb',
  building_extra_3: '/models/building_extra_3.glb',
  building_extra_4: '/models/building_extra_4.glb',
  building_extra_5: '/models/building_extra_5.glb',
  building_extra_6: '/models/building_extra_6.glb',
  building_extra_7: '/models/building_extra_7.glb',
  building_extra_8: '/models/building_extra_8.glb',
  building_extra_9: '/models/building_extra_9.glb',
  building_extra_10: '/models/building_extra_10.glb',
  building_extra_11: '/models/building_extra_11.glb',
  building_extra_12: '/models/building_extra_12.glb',
  building_extra_13: '/models/building_extra_13.glb',
  building_extra_14: '/models/building_extra_14.glb',
  building_extra_15: '/models/building_extra_15.glb',
  building_extra_16: '/models/building_extra_16.glb',
  building_extra_17: '/models/building_extra_17.glb',
  building_extra_18: '/models/building_extra_18.glb',
  building_extra_19: '/models/building_extra_19.glb',
  building_extra_20: '/models/building_extra_20.glb',
  building_extra_21: '/models/building_extra_21.glb',
  building_extra_22: '/models/building_extra_22.glb',
  building_extra_23: '/models/building_extra_23.glb',
  building_extra_24: '/models/building_extra_24.glb',
  building_extra_25: '/models/building_extra_25.glb',
  building_extra_26: '/models/building_extra_26.glb',
  building_extra_27: '/models/building_extra_27.glb',
  building_extra_28: '/models/building_extra_28.glb',
  building_extra_29: '/models/building_extra_29.glb',
  building_extra_30: '/models/building_extra_30.glb',
  building_extra_31: '/models/building_extra_31.glb',
  building_extra_32: '/models/building_extra_32.glb',
  interior_furniture: '/models/interior_furniture.glb',
  interior_props_2: '/models/interior_props_2.glb',
  interior_prop_bookshelf: '/models/interior_prop_bookshelf.glb',
  interior_prop_armchair: '/models/interior_prop_armchair.glb',
  interior_prop_clock: '/models/interior_prop_clock.glb',
  interior_prop_table: '/models/interior_prop_table.glb',
  interior_prop_chest: '/models/interior_prop_chest.glb',
  interior_prop_cabinet: '/models/interior_prop_cabinet.glb',
  interior_prop_altar: '/models/interior_prop_altar.glb',
  interior_prop_pew: '/models/interior_prop_pew.glb',
  interior_prop_settee: '/models/interior_prop_settee.glb',
  interior_prop_lectern: '/models/interior_prop_lectern.glb',
  interior_prop_chandelier: '/models/interior_prop_chandelier.glb',
  interior_prop_sewing: '/models/interior_prop_sewing.glb',
  streetlamp: '/models/streetlamp.glb',
  streetlamp_2: '/models/streetlamp_2.glb',
  tram_car: '/models/tram_car.glb',
  dragon: '/models/dragon.glb',
  secret_drake: '/models/secret_drake.glb',
  secret_black_pig: '/models/secret_black_pig.glb',
  musician_neil_old: '/models/musician_neil_old.glb',
  musician_hurry: '/models/musician_hurry.glb',
  musician_glenn_ghoul: '/models/musician_glenn_ghoul.glb',
  musician_workds: '/models/musician_workds.glb',
  npc_hairy_magg: '/models/npc_hairy_magg.glb',
  npc_noble_1: '/models/npc_noble_1.glb',
  npc_noble_2: '/models/npc_noble_2.glb',
  npc_noble_3: '/models/npc_noble_3.glb',
  npc_noble_4: '/models/npc_noble_4.glb',
  npc_myhat_mycandy: '/models/npc_myhat_mycandy.glb',
  npc_director_1: '/models/npc_director_1.glb',
  npc_director_2: '/models/npc_director_2.glb',
  npc_director_3: '/models/npc_director_3.glb',
  clerk_bookstore_1: '/models/clerk_bookstore_1.glb',
  clerk_bookstore_2: '/models/clerk_bookstore_2.glb',
  clerk_bookstore_3: '/models/clerk_bookstore_3.glb',
  clerk_bookstore_4: '/models/clerk_bookstore_4.glb',
  clerk_produce_1: '/models/clerk_produce_1.glb',
  clerk_produce_2: '/models/clerk_produce_2.glb',
  clerk_produce_3: '/models/clerk_produce_3.glb',
  clerk_produce_4: '/models/clerk_produce_4.glb',
  npc_non_fisherman: '/models/npc_non_fisherman.glb',
  prop_bookshop_shelf_full: '/models/prop_bookshop_shelf_full.glb',
  prop_bookshop_shelf_tall: '/models/prop_bookshop_shelf_tall.glb',
  prop_bookshop_open_book: '/models/prop_bookshop_open_book.glb',
  prop_bookshop_ladder: '/models/prop_bookshop_ladder.glb',
  prop_bookshop_armchair: '/models/prop_bookshop_armchair.glb',
  prop_bookshop_lamp: '/models/prop_bookshop_lamp.glb',
  prop_cash_register: '/models/prop_cash_register.glb',
  prop_book_stack_tall: '/models/prop_book_stack_tall.glb',
  prop_produce_crate_veg: '/models/prop_produce_crate_veg.glb',
  prop_produce_apples_crate: '/models/prop_produce_apples_crate.glb',
  prop_produce_greens_crate: '/models/prop_produce_greens_crate.glb',
  prop_produce_jars_shelf: '/models/prop_produce_jars_shelf.glb',
  prop_produce_scale: '/models/prop_produce_scale.glb',
  prop_produce_basket: '/models/prop_produce_basket.glb',
  prop_produce_tomato_crate: '/models/prop_produce_tomato_crate.glb',
  prop_shop_counter: '/models/prop_shop_counter.glb',
  prop_produce_cans_shelf: '/models/prop_produce_cans_shelf.glb',
  prop_produce_veg_rack: '/models/prop_produce_veg_rack.glb',
  prop_bookstore_display_table: '/models/prop_bookstore_display_table.glb',
  sky_moon: '/models/sky_moon.glb',
  chicken_drumstick: '/models/chicken_drumstick.glb',
  arcane_relic: '/models/arcane_relic.glb',
  bench: '/models/bench.glb',
  tree_gothic: '/models/tree_gothic.glb',
  tree_1: '/models/tree_1.glb',
  tree_2: '/models/tree_2.glb',
  tree_3: '/models/tree_3.glb',
  tree_4: '/models/tree_4.glb',
  tree_5: '/models/tree_5.glb',
  tree_6: '/models/tree_6.glb',
  tree_7: '/models/tree_7.glb',
  beer_bottle: '/models/beer_bottle.glb',
  candle_stand: '/models/candle_stand.glb',
  candle_gothic: '/models/candle_gothic.glb',
  candelabra_gothic: '/models/candelabra_gothic.glb',
  candle_cluster_2: '/models/candle_cluster_2.glb',
  candle_var_1: '/models/candle_var_1.glb',
  candle_var_2: '/models/candle_var_2.glb',
  candle_var_3: '/models/candle_var_3.glb',
  candle_var_4: '/models/candle_var_4.glb',
  candle_var_5: '/models/candle_var_5.glb',
  citadel_tower: '/models/citadel_tower.glb',
  prop_botanical_plant: '/models/prop_botanical_plant.glb',
  prop_gothic_statue: '/models/prop_gothic_statue.glb',
  prop_brass_urn: '/models/prop_brass_urn.glb',
  prop_iron_cauldron: '/models/prop_iron_cauldron.glb',
  prop_furnace_stove: '/models/prop_furnace_stove.glb',
  prop_brass_goblet: '/models/prop_brass_goblet.glb',
  prop_wooden_barrel: '/models/prop_wooden_barrel.glb',
  prop_wooden_boat: '/models/prop_wooden_boat.glb',
  prop_ornate_mirror: '/models/prop_ornate_mirror.glb',
  prop_lantern: '/models/prop_lantern.glb',
  prop_gothic_torch: '/models/prop_gothic_torch.glb',
};

export type ModelTintMode = 'default' | 'black_acolyte';

export interface ModelPolyBudget {
  maxTriangles: number;
  maxTextureSize: number;
  tintMode?: ModelTintMode;
  fixUntexturedWhite?: boolean;
}

export const MODEL_POLY_BUDGETS: Record<ModelSlotId, ModelPolyBudget> = {
  dillon: { maxTriangles: 32000, maxTextureSize: 512 },
  acolyte_wizard: { maxTriangles: 14000, maxTextureSize: 512, tintMode: 'black_acolyte' },
  npc_countess: { maxTriangles: 6500, maxTextureSize: 512, fixUntexturedWhite: true },
  npc_gothic_1: { maxTriangles: 6500, maxTextureSize: 512 },
  npc_gothic_2: { maxTriangles: 6500, maxTextureSize: 512 },
  npc_gothic_3: { maxTriangles: 6500, maxTextureSize: 512 },
  npc_variant_1: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_2: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_3: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_4: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_5: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_6: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_7: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_8: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_9: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_10: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_11: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_12: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_13: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_14: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_15: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_16: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_17: { maxTriangles: 4500, maxTextureSize: 256 },
  npc_variant_18: { maxTriangles: 4500, maxTextureSize: 256 },
  cat: { maxTriangles: 1800, maxTextureSize: 256 },
  cat_animated: { maxTriangles: 2500, maxTextureSize: 256 },
  cat_1: { maxTriangles: 1800, maxTextureSize: 256 },
  cat_2: { maxTriangles: 1800, maxTextureSize: 256 },
  mouse: { maxTriangles: 1800, maxTextureSize: 256 },
  crow: { maxTriangles: 4500, maxTextureSize: 512 },
  shoreline_gull: { maxTriangles: 2500, maxTextureSize: 512 },
  building_gothic_1: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_gothic_2: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_haunted_house: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_house_for_spirits: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_medieval_lowpoly: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_medieval_1: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_two_storey_house: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_wooden_house: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_dark_1: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_dark_2: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_dark_3: { maxTriangles: 6000, maxTextureSize: 512, fixUntexturedWhite: true },
  building_dark_4: { maxTriangles: 5500, maxTextureSize: 512, fixUntexturedWhite: true },
  building_extra_1: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_2: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_3: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_4: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_5: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_6: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_7: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_8: { maxTriangles: 4500, maxTextureSize: 512 },
  building_extra_9: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_10: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_11: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_12: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_13: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_14: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_15: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_16: { maxTriangles: 4000, maxTextureSize: 512 },
  building_extra_17: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_18: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_19: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_20: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_21: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_22: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_23: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_24: { maxTriangles: 3800, maxTextureSize: 512 },
  building_extra_25: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_26: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_27: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_28: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_29: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_30: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_31: { maxTriangles: 2200, maxTextureSize: 256 },
  building_extra_32: { maxTriangles: 2200, maxTextureSize: 256 },
  interior_furniture: { maxTriangles: 4500, maxTextureSize: 512, fixUntexturedWhite: true },
  interior_props_2: { maxTriangles: 4500, maxTextureSize: 512, fixUntexturedWhite: true },
  interior_prop_bookshelf: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_armchair: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_clock: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_table: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_chest: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_cabinet: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_altar: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_pew: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_settee: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_lectern: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_chandelier: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  interior_prop_sewing: { maxTriangles: 2500, maxTextureSize: 256, fixUntexturedWhite: true },
  streetlamp: { maxTriangles: 1200, maxTextureSize: 256, fixUntexturedWhite: true },
  streetlamp_2: { maxTriangles: 1400, maxTextureSize: 256 },
  tram_car: { maxTriangles: 4800, maxTextureSize: 512, fixUntexturedWhite: true },
  dragon: { maxTriangles: 7500, maxTextureSize: 512 },
  secret_drake: { maxTriangles: 7000, maxTextureSize: 512 },
  secret_black_pig: { maxTriangles: 4500, maxTextureSize: 512 },
  musician_neil_old: { maxTriangles: 6500, maxTextureSize: 512 },
  musician_hurry: { maxTriangles: 6500, maxTextureSize: 512 },
  musician_glenn_ghoul: { maxTriangles: 6500, maxTextureSize: 512 },
  musician_workds: { maxTriangles: 6500, maxTextureSize: 512 },
  npc_hairy_magg: { maxTriangles: 7000, maxTextureSize: 512 },
  npc_noble_1: { maxTriangles: 7000, maxTextureSize: 512 },
  npc_noble_2: { maxTriangles: 7000, maxTextureSize: 512 },
  npc_noble_3: { maxTriangles: 7000, maxTextureSize: 512 },
  npc_noble_4: { maxTriangles: 7000, maxTextureSize: 512 },
  npc_myhat_mycandy: { maxTriangles: 4500, maxTextureSize: 512 },
  npc_director_1: { maxTriangles: 4500, maxTextureSize: 512 },
  npc_director_2: { maxTriangles: 4500, maxTextureSize: 512 },
  npc_director_3: { maxTriangles: 4500, maxTextureSize: 512 },
  clerk_bookstore_1: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_bookstore_2: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_bookstore_3: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_bookstore_4: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_produce_1: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_produce_2: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_produce_3: { maxTriangles: 6500, maxTextureSize: 512 },
  clerk_produce_4: { maxTriangles: 6500, maxTextureSize: 512 },
  npc_non_fisherman: { maxTriangles: 6500, maxTextureSize: 512 },
  prop_bookshop_shelf_full: { maxTriangles: 4500, maxTextureSize: 512 },
  prop_bookshop_shelf_tall: { maxTriangles: 4500, maxTextureSize: 512 },
  prop_bookshop_open_book: { maxTriangles: 2000, maxTextureSize: 512 },
  prop_bookshop_ladder: { maxTriangles: 2000, maxTextureSize: 512 },
  prop_bookshop_armchair: { maxTriangles: 2500, maxTextureSize: 512 },
  prop_bookshop_lamp: { maxTriangles: 4000, maxTextureSize: 512 },
  prop_cash_register: { maxTriangles: 4000, maxTextureSize: 512 },
  prop_book_stack_tall: { maxTriangles: 2500, maxTextureSize: 512 },
  prop_produce_crate_veg: { maxTriangles: 4500, maxTextureSize: 512 },
  prop_produce_apples_crate: { maxTriangles: 3000, maxTextureSize: 512 },
  prop_produce_greens_crate: { maxTriangles: 3500, maxTextureSize: 512 },
  prop_produce_jars_shelf: { maxTriangles: 3500, maxTextureSize: 512 },
  prop_produce_scale: { maxTriangles: 2000, maxTextureSize: 512 },
  prop_produce_basket: { maxTriangles: 3000, maxTextureSize: 512 },
  prop_produce_tomato_crate: { maxTriangles: 3500, maxTextureSize: 512 },
  prop_shop_counter: { maxTriangles: 3000, maxTextureSize: 512 },
  prop_produce_cans_shelf: { maxTriangles: 4200, maxTextureSize: 512 },
  prop_produce_veg_rack: { maxTriangles: 4500, maxTextureSize: 512 },
  prop_bookstore_display_table: { maxTriangles: 4200, maxTextureSize: 512 },
  sky_moon: { maxTriangles: 3000, maxTextureSize: 1024 },
  chicken_drumstick: { maxTriangles: 1800, maxTextureSize: 256 },
  arcane_relic: { maxTriangles: 2200, maxTextureSize: 256 },
  bench: { maxTriangles: 2000, maxTextureSize: 512 },
  tree_gothic: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_1: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_2: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_3: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_4: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_5: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_6: { maxTriangles: 2600, maxTextureSize: 512 },
  tree_7: { maxTriangles: 2600, maxTextureSize: 512 },
  beer_bottle: { maxTriangles: 1000, maxTextureSize: 256 },
  candle_stand: { maxTriangles: 1800, maxTextureSize: 512 },
  candle_gothic: { maxTriangles: 1800, maxTextureSize: 512 },
  candelabra_gothic: { maxTriangles: 1800, maxTextureSize: 512 },
  candle_cluster_2: { maxTriangles: 1800, maxTextureSize: 512 },
  candle_var_1: { maxTriangles: 1600, maxTextureSize: 256 },
  candle_var_2: { maxTriangles: 1600, maxTextureSize: 256 },
  candle_var_3: { maxTriangles: 1600, maxTextureSize: 256 },
  candle_var_4: { maxTriangles: 1600, maxTextureSize: 256 },
  candle_var_5: { maxTriangles: 1600, maxTextureSize: 256 },
  citadel_tower: { maxTriangles: 9500, maxTextureSize: 512, fixUntexturedWhite: true },
  prop_botanical_plant: { maxTriangles: 2400, maxTextureSize: 256 },
  prop_gothic_statue: { maxTriangles: 2600, maxTextureSize: 256 },
  prop_brass_urn: { maxTriangles: 1800, maxTextureSize: 256 },
  prop_iron_cauldron: { maxTriangles: 1600, maxTextureSize: 256 },
  prop_furnace_stove: { maxTriangles: 2000, maxTextureSize: 256 },
  prop_brass_goblet: { maxTriangles: 1800, maxTextureSize: 256 },
  prop_wooden_barrel: { maxTriangles: 1600, maxTextureSize: 256 },
  prop_wooden_boat: { maxTriangles: 2000, maxTextureSize: 256 },
  prop_ornate_mirror: { maxTriangles: 2000, maxTextureSize: 256 },
  prop_lantern: { maxTriangles: 1800, maxTextureSize: 256 },
  prop_gothic_torch: { maxTriangles: 1400, maxTextureSize: 256 },
};

export interface AttachGlbModelOptions {
  targetHeight: number;
  /** Optional cap on the model's largest X/Y/Z dimension (prevents flat lying props like books from blowing up!) */
  maxExtent?: number;
  hideFallbackChildren?: boolean;
  yOffset?: number;
  tintMode?: ModelTintMode;
}

export interface AttachedGlbModelResult {
  mixer: THREE.AnimationMixer | null;
  actions: THREE.AnimationAction[];
}

export interface ModelPolyStats {
  beforeTriangles: number;
  afterTriangles: number;
  reduced: boolean;
}

export interface ModelRegistryStats {
  cachedSlots: ModelSlotId[];
  activeMixers: number;
  polyStats: Partial<Record<ModelSlotId, ModelPolyStats>>;
}

const MIN_DECIMATE_TRIANGLES = 400;
const TEXTURE_SLOTS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'emissiveMap',
] as const;

interface CachedSlotMeta {
  sizeX: number;
  sizeY: number;
  sizeZ: number;
  minY: number;
  hasSkinnedMesh: boolean;
}

export interface StaticGlbInstancingPart {
  geometry: THREE.BufferGeometry;
  material: THREE.Material | THREE.Material[];
  localMatrix: THREE.Matrix4;
}

export interface StaticGlbInstancingTemplate {
  parts: StaticGlbInstancingPart[];
  sizeX: number;
  sizeY: number;
  sizeZ: number;
  minY: number;
}

const gltfPromiseCache = new Map<ModelSlotId, Promise<GLTF | null>>();
const slotMetaCache = new Map<ModelSlotId, CachedSlotMeta>();
const instancingTemplateCache = new Map<ModelSlotId, StaticGlbInstancingTemplate | null>();
const cachedLoadedSlots = new Set<ModelSlotId>();
const polyStatsBySlot: Partial<Record<ModelSlotId, ModelPolyStats>> = {};
const MAX_LAZY_GLB_CONCURRENCY = 2;
let activeLazyGlbLoads = 0;
const lazyGlbWaiters: (() => void)[] = [];
let preloadPhaseCompleted = false;

async function acquireLazyGlbSlot(): Promise<void> {
  if (activeLazyGlbLoads < MAX_LAZY_GLB_CONCURRENCY) {
    activeLazyGlbLoads++;
    return;
  }
  await new Promise<void>((resolve) => {
    lazyGlbWaiters.push(resolve);
  });
  activeLazyGlbLoads++;
}

function releaseLazyGlbSlot(): void {
  activeLazyGlbLoads = Math.max(0, activeLazyGlbLoads - 1);
  const next = lazyGlbWaiters.shift();
  if (next) next();
}

function yieldAnimationFrame(): Promise<void> {
  return new Promise<void>((resolve) => {
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 0);
    }
  });
}
interface ActiveMixerEntry {
  mixer: THREE.AnimationMixer;
  slot: ModelSlotId | 'unknown';
  root: THREE.Object3D | null;
  isAmbient: boolean;
}

const activeMixers = new Map<THREE.AnimationMixer, ActiveMixerEntry>();
const AMBIENT_MIXER_SLOTS = new Set<ModelSlotId>(['cat', 'cat_animated', 'cat_1', 'cat_2', 'mouse', 'crow', 'shoreline_gull']);
let defaultModelTextureAnisotropy = 1;

/**
 * Sets the anisotropy ceiling applied to newly loaded/downscaled GLB textures
 * (synced live from the active BrowserEngineProfile).
 */
export function setModelTextureAnisotropy(anisotropy: number): void {
  const clamped = Math.max(1, Math.min(8, Math.floor(Number.isFinite(anisotropy) ? anisotropy : 1)));
  defaultModelTextureAnisotropy = clamped;
  if (cachedGothicStoneTex && cachedGothicStoneTex.anisotropy !== clamped) {
    cachedGothicStoneTex.anisotropy = clamped;
    cachedGothicStoneTex.needsUpdate = true;
  }
}

let sharedLoader: GLTFLoader | null = null;
let sharedSimplifier: SimplifyModifier | null = null;

function isBrowserRuntime(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof document !== 'undefined' &&
    typeof fetch === 'function'
  );
}

function getLoader(): GLTFLoader {
  if (!sharedLoader) {
    sharedLoader = new GLTFLoader();
    try {
      const decoder = MeshoptDecoder as typeof MeshoptDecoder & { supported?: boolean };
      if (decoder && decoder.supported !== false) {
        sharedLoader.setMeshoptDecoder(MeshoptDecoder);
      }
    } catch {
      // Non-fatal if WebAssembly MeshoptDecoder cannot initialize in the current runtime.
    }
  }
  return sharedLoader;
}

function getSimplifier(): SimplifyModifier {
  if (!sharedSimplifier) {
    sharedSimplifier = new SimplifyModifier();
  }
  return sharedSimplifier;
}

function countGeometryTriangles(geometry: THREE.BufferGeometry | null | undefined): number {
  if (!geometry) {
    return 0;
  }
  if (geometry.index) {
    return Math.floor(geometry.index.count / 3);
  }
  const pos = geometry.attributes?.position;
  return pos ? Math.floor(pos.count / 3) : 0;
}

/**
 * Computes exact triangle count across all meshes in a Three.js object hierarchy.
 */
export function countModelTriangles(root: THREE.Object3D): number {
  let total = 0;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      total += countGeometryTriangles(mesh.geometry);
    }
  });
  return total;
}

function getMeshMaterials(mesh: THREE.Mesh): THREE.Material[] {
  if (!mesh.material) {
    return [];
  }
  return Array.isArray(mesh.material) ? mesh.material : [mesh.material];
}

function isStandardOrPhysicalMaterial(
  mat: THREE.Material,
): mat is THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial {
  const candidate = mat as THREE.MeshStandardMaterial & { isMeshPhysicalMaterial?: boolean };
  return Boolean(
    candidate && (candidate.isMeshStandardMaterial || candidate.isMeshPhysicalMaterial),
  );
}

function computePowerOfTwoTargetSize(w: number, h: number, maxSize: number): { width: number; height: number } {
  const scale = Math.min(1, maxSize / Math.max(w, h));
  const scaledW = Math.max(1, Math.round(w * scale));
  const scaledH = Math.max(1, Math.round(h * scale));
  const snapPow2 = (value: number): number =>
    Math.max(1, Math.min(maxSize, 2 ** Math.round(Math.log2(Math.max(1, value)))));

  return {
    width: snapPow2(scaledW),
    height: snapPow2(scaledH),
  };
}

function downscaleMaterialTextures(
  material: THREE.Material,
  maxTextureSize: number,
  visitedTextures: Set<THREE.Texture>,
): void {
  if (!isStandardOrPhysicalMaterial(material)) {
    return;
  }

  const canDrawCanvas =
    typeof document !== 'undefined' && typeof document.createElement === 'function';

  for (const key of TEXTURE_SLOTS) {
    const tex = material[key];
    if (!tex || visitedTextures.has(tex)) {
      continue;
    }
    visitedTextures.add(tex);
    tex.anisotropy = defaultModelTextureAnisotropy;

    if (!canDrawCanvas || maxTextureSize <= 0 || !tex.image) {
      continue;
    }

    const img = tex.image as {
      width?: number;
      height?: number;
      naturalWidth?: number;
      naturalHeight?: number;
    };
    const width = img.width || img.naturalWidth || 0;
    const height = img.height || img.naturalHeight || 0;

    // WebGL2 natively supports NPOT textures and mipmaps: skip canvas resize/copy whenever within ceiling!
    if (width <= 0 || height <= 0 || (width <= maxTextureSize && height <= maxTextureSize)) {
      continue;
    }

    const target = computePowerOfTwoTargetSize(width, height, maxTextureSize);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = target.width;
      canvas.height = target.height;
      const ctx = canvas.getContext('2d');
      if (!ctx || typeof ctx.drawImage !== 'function') {
        continue;
      }
      ctx.drawImage(img as CanvasImageSource, 0, 0, target.width, target.height);
      tex.image = canvas;
      tex.anisotropy = defaultModelTextureAnisotropy;
      tex.needsUpdate = true;
    } catch {
      // Keep original texture if canvas 2D drawing is unavailable (e.g. headless DOM mock).
    }
  }
}

function transformMaterialToBlackAcolyte(mat: THREE.Material): THREE.Material {
  const clonedMat = mat.clone();

  const std = clonedMat as THREE.MeshStandardMaterial;
  if (std.color instanceof THREE.Color) {
    std.color.setRGB(0.08, 0.06, 0.11);
  }
  if (typeof std.roughness === 'number') {
    std.roughness = Math.max(0.72, Number.isFinite(std.roughness) ? std.roughness : 0.72);
  }
  if (typeof std.metalness === 'number') {
    std.metalness = Math.min(0.25, Number.isFinite(std.metalness) ? std.metalness : 0);
  }
  if (std.emissive instanceof THREE.Color) {
    std.emissive.setHex(0x160a14);
    std.emissiveIntensity = 0.25;
  }

  clonedMat.needsUpdate = true;
  return clonedMat;
}

function applyBlackAcolyteShading(root: THREE.Object3D): void {
  const clonedMaterialMap = new Map<THREE.Material, THREE.Material>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) {
      return;
    }

    const mapOne = (mat: THREE.Material): THREE.Material => {
      const existing = clonedMaterialMap.get(mat);
      if (existing) {
        return existing;
      }
      const next = transformMaterialToBlackAcolyte(mat);
      clonedMaterialMap.set(mat, next);
      return next;
    };

    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map(mapOne);
    } else {
      mesh.material = mapOne(mesh.material);
    }
  });
}

let cachedGothicStoneTex: THREE.Texture | null = null;
function getFallbackGothicStoneTex(): THREE.Texture | null {
  if (!isBrowserRuntime() || (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom'))) {
    return null;
  }
  if (!cachedGothicStoneTex) {
    const loader = new THREE.TextureLoader();
    cachedGothicStoneTex = loader.load(resolveAssetUrl('/textures/archivetextures/cathedral_stone.jpg'));
    cachedGothicStoneTex.wrapS = THREE.RepeatWrapping;
    cachedGothicStoneTex.wrapT = THREE.RepeatWrapping;
    cachedGothicStoneTex.repeat.set(3, 3);
    cachedGothicStoneTex.colorSpace = THREE.SRGBColorSpace;
    cachedGothicStoneTex.anisotropy = defaultModelTextureAnisotropy;
  }
  return cachedGothicStoneTex;
}

/**
 * Fixes untextured/blank-white FBX/GLB building materials by dressing them in real dark nocturnal
 * gothic cathedral stone and toning down overly bright daylight building albedos.
 */
function applyNocturnalBuildingMaterialFix(root: THREE.Object3D): void {
  const fixedMap = new Map<THREE.Material, THREE.Material>();
  const stoneTex = getFallbackGothicStoneTex();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const hasVertexColors = Boolean(mesh.geometry?.hasAttribute('color'));

    const fixOne = (mat: THREE.Material): THREE.Material => {
      const existing = fixedMap.get(mat);
      if (existing) return existing;

      const cloned = mat.clone();
      const std = cloned as THREE.MeshStandardMaterial;
      const matName = (std.name ?? '').toLowerCase();
      const isWarmWindow =
        matName.includes('glass') ||
        matName.includes('window') ||
        matName.includes('lamp') ||
        matName.includes('light') ||
        matName.includes('fire') ||
        matName.includes('emissive_orange');

      // Character-specific untextured material fixes (e.g., npc_countess.glb Mat_Vampyr_Body/Glass/Eye)
      if (!std.map && matName.includes('vampyr_body')) {
        std.color?.setHex(0xd9c2b2);
        if (typeof std.roughness === 'number') std.roughness = 0.72;
        if (typeof std.metalness === 'number') std.metalness = 0.04;
        std.needsUpdate = true;
        fixedMap.set(mat, cloned);
        return cloned;
      }
      if (!std.map && matName.includes('vampyr_glass')) {
        std.color?.setHex(0x7c1428);
        if (typeof std.roughness === 'number') std.roughness = 0.24;
        if (typeof std.metalness === 'number') std.metalness = 0.18;
        std.needsUpdate = true;
        fixedMap.set(mat, cloned);
        return cloned;
      }
      if (!std.map && matName.includes('vampyr_eye')) {
        std.color?.setHex(0xe8ba5a);
        if (typeof std.roughness === 'number') std.roughness = 0.35;
        std.transparent = false;
        std.opacity = 1;
        std.depthWrite = true;
        std.needsUpdate = true;
        fixedMap.set(mat, cloned);
        return cloned;
      }
      if (!std.map && matName.includes('vampyr_hair')) {
        std.color?.setHex(0x1b141f);
        if (typeof std.roughness === 'number') std.roughness = 0.68;
        if (typeof std.metalness === 'number') std.metalness = 0.08;
        std.transparent = false;
        std.opacity = 1;
        std.depthWrite = true;
        std.alphaTest = 0;
        std.side = THREE.DoubleSide;
        std.needsUpdate = true;
        fixedMap.set(mat, cloned);
        return cloned;
      }

      // Strip rogue white / unmapped emissive that causes imported FBX/GLB buildings/props to glow solid white!
      if (std.emissive instanceof THREE.Color) {
        const emLum = std.emissive.r * 0.299 + std.emissive.g * 0.587 + std.emissive.b * 0.114;
        if (!std.emissiveMap && !isWarmWindow && emLum > 0.12) {
          std.emissive.setHex(0x000000);
          std.emissiveIntensity = 0;
        } else if (isWarmWindow) {
          // Convert stark pure-white unmapped fire/lamp emissives (e.g. interior_props_2 M_fire) into warm candle amber!
          if (!std.emissiveMap && std.emissive.r > 0.85 && std.emissive.g > 0.85 && std.emissive.b > 0.85) {
            std.emissive.setHex(0xffa842);
            std.color?.setHex(0xffd27a);
          }
          if (typeof std.emissiveIntensity === 'number') {
            std.emissiveIntensity = Math.min(0.65, std.emissiveIntensity);
          }
        }
      }

      // Force solid opaque depth-writing materials on all buildings so NO building is ever falsely translucent!
      std.transparent = false;
      std.opacity = 1;
      std.depthWrite = true;
      std.alphaTest = 0;
      std.side = THREE.DoubleSide;

      if (std.color) {
        const lum = std.color.r * 0.299 + std.color.g * 0.587 + std.color.b * 0.114;
        if (!std.map && !hasVertexColors) {
          // Untextured FBX/GLB material: apply real dark gothic stone texture & rich nocturnal charcoal tone!
          if (stoneTex && !isWarmWindow) {
            std.map = stoneTex;
          }
          if (lum > 0.32 && !isWarmWindow) {
            std.color.setHex(0x2d2734);
          } else if (!isWarmWindow) {
            std.color.multiplyScalar(0.72);
          }
          if (typeof std.roughness === 'number') {
            std.roughness = Math.max(0.84, std.roughness);
          }
          if (typeof std.metalness === 'number') {
            std.metalness = Math.min(0.16, std.metalness);
          }
        } else if (std.map && lum > 0.48) {
          // Pull bright daytime building textures into cohesive blackish-gothic nocturnal stone/wood!
          std.color.multiplyScalar(0.54);
          if (typeof std.roughness === 'number') {
            std.roughness = Math.max(0.76, std.roughness);
          }
        }
        std.needsUpdate = true;
      }
      fixedMap.set(mat, cloned);
      return cloned;
    };

    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map(fixOne);
    } else {
      mesh.material = fixOne(mesh.material);
    }
  });
}

function stripUnusedGeometryAttributes(
  geometry: THREE.BufferGeometry,
  usesNormalMap: boolean,
  usesSecondaryUv: boolean,
): void {
  if (!usesNormalMap && geometry.hasAttribute('tangent')) {
    geometry.deleteAttribute('tangent');
  }
  if (!usesSecondaryUv) {
    if (geometry.hasAttribute('uv1')) {
      geometry.deleteAttribute('uv1');
    }
    if (geometry.hasAttribute('uv2')) {
      geometry.deleteAttribute('uv2');
    }
  }
}

function decimateGeometry(
  geometry: THREE.BufferGeometry,
  targetTriangles: number,
  meshTriangles: number,
): THREE.BufferGeometry | null {
  let working = geometry.clone();
  try {
    const hasInterleaved = Object.values(working.attributes).some(
      (attr) => Boolean((attr as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute),
    );
    if (hasInterleaved) {
      deinterleaveGeometry(working);
    }

    const welded = mergeVertices(working);
    if (welded !== working) {
      working.dispose();
      working = welded;
    }

    const posAttr = working.getAttribute('position');
    const vertexCount = posAttr ? posAttr.count : 0;
    if (vertexCount <= 12) {
      working.dispose();
      return null;
    }

    const keepRatio = Math.max(0.05, Math.min(1, targetTriangles / Math.max(1, meshTriangles)));
    const removeCount = Math.min(vertexCount - 4, Math.floor(vertexCount * (1 - keepRatio)));
    if (removeCount <= 0) {
      working.dispose();
      return null;
    }

    const simplified = getSimplifier().modify(working, removeCount);
    working.dispose();

    const simplifiedTris = countGeometryTriangles(simplified);
    const simplifiedPos = simplified.getAttribute('position');
    if (!simplifiedPos || simplifiedPos.count < 3 || simplifiedTris <= 0 || simplifiedTris >= meshTriangles) {
      simplified.dispose();
      return null;
    }

    if (!simplified.getAttribute('normal')) {
      simplified.computeVertexNormals();
    }

    return simplified;
  } catch {
    working.dispose();
    return null;
  }
}

/**
 * Optimizes a loaded GLTF scene template in-place (once before cloning) so all cloned
 * instances share decimated geometries, stripped attributes, downscaled textures,
 * shadow/frustum settings, and optional black-acolyte robe shading.
 */
export function optimizeLoadedModel(
  root: THREE.Object3D,
  budget: ModelPolyBudget,
  slot?: ModelSlotId,
): ModelPolyStats {
  const beforeTriangles = countModelTriangles(root);

  const geometryUsage = new Map<
    THREE.BufferGeometry,
    { usesNormalMap: boolean; usesSecondaryUv: boolean }
  >();
  const meshes: THREE.Mesh[] = [];
  const visitedTextures = new Set<THREE.Texture>();

  root.traverse((obj) => {
    obj.castShadow = false;
    obj.receiveShadow = false;

    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) {
      return;
    }

    mesh.frustumCulled = true;
    meshes.push(mesh);

    const mats = getMeshMaterials(mesh);
    let usesNormalMap = false;
    let usesSecondaryUv = false;

    for (const mat of mats) {
      downscaleMaterialTextures(mat, budget.maxTextureSize, visitedTextures);

      const std = mat as THREE.MeshStandardMaterial;
      if (std.normalMap) {
        usesNormalMap = true;
      }
      if (std.aoMap || std.lightMap) {
        usesSecondaryUv = true;
      }
      for (const key of TEXTURE_SLOTS) {
        const tex = std[key];
        if (tex && typeof tex.channel === 'number' && tex.channel > 0) {
          usesSecondaryUv = true;
        }
      }
    }

    if (mesh.geometry) {
      const prev = geometryUsage.get(mesh.geometry) ?? {
        usesNormalMap: false,
        usesSecondaryUv: false,
      };
      geometryUsage.set(mesh.geometry, {
        usesNormalMap: prev.usesNormalMap || usesNormalMap,
        usesSecondaryUv: prev.usesSecondaryUv || usesSecondaryUv,
      });
    }
  });

  // Strip unused attributes once per unique geometry before optional decimation.
  for (const [geometry, usage] of geometryUsage) {
    stripUnusedGeometryAttributes(geometry, usage.usesNormalMap, usage.usesSecondaryUv);
  }

  const shouldDecimate = budget.maxTriangles > 0 && beforeTriangles > budget.maxTriangles;
  const replacedGeometries = new Map<THREE.BufferGeometry, THREE.BufferGeometry>();
  const obsoleteGeometries = new Set<THREE.BufferGeometry>();

  if (shouldDecimate) {
    for (const mesh of meshes) {
      const skinned = mesh as THREE.SkinnedMesh;
      if (skinned.isSkinnedMesh || skinned.skeleton) {
        continue;
      }

      const oldGeo = mesh.geometry;
      if (!oldGeo) {
        continue;
      }

      const alreadyReplaced = replacedGeometries.get(oldGeo);
      if (alreadyReplaced) {
        mesh.geometry = alreadyReplaced;
        continue;
      }

      const meshTris = countGeometryTriangles(oldGeo);
      // Guard against blocking the browser main thread with O(N^2) JS SimplifyModifier on huge meshes
      // (ultra-high-poly imports > 12,000 tris are decimated offline in C++ via Blender!).
      if (meshTris <= MIN_DECIMATE_TRIANGLES || meshTris > 12000) {
        continue;
      }

      const proportionalTarget = Math.max(
        MIN_DECIMATE_TRIANGLES,
        Math.floor((meshTris / beforeTriangles) * budget.maxTriangles),
      );
      if (meshTris <= proportionalTarget) {
        continue;
      }

      const simplified = decimateGeometry(oldGeo, proportionalTarget, meshTris);
      if (simplified) {
        const usage = geometryUsage.get(oldGeo);
        if (usage) {
          stripUnusedGeometryAttributes(simplified, usage.usesNormalMap, usage.usesSecondaryUv);
        }
        mesh.geometry = simplified;
        replacedGeometries.set(oldGeo, simplified);
        obsoleteGeometries.add(oldGeo);
      }
    }

    for (const oldGeo of obsoleteGeometries) {
      oldGeo.dispose();
    }
  }

  if (budget.tintMode === 'black_acolyte') {
    applyBlackAcolyteShading(root);
  } else if (budget.fixUntexturedWhite) {
    applyNocturnalBuildingMaterialFix(root);
  }

  // Guarantee ALL building_* and tree_* slots are strictly opaque & double-sided so no wall or canopy ever appears transparent,
  // AND darken overly bright white/cream/beige stone or plaster diffuse materials on building_* slots into moody gothic charcoal-slate
  // while keeping warm glowing emissive windows intact!
  if (slot && (slot.startsWith('building_') || slot.startsWith('tree_'))) {
    const isBuildingSlot = slot.startsWith('building_');
    const seenMats = new Set<THREE.Material>();
    root.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh || !m.material) return;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      for (let i = 0; i < mats.length; i++) {
        const mat = mats[i] as THREE.MeshStandardMaterial;
        if (!mat || seenMats.has(mat)) continue;
        seenMats.add(mat);
        mat.transparent = false;
        mat.opacity = 1;
        mat.alphaTest = 0;
        mat.depthWrite = true;
        mat.side = THREE.DoubleSide;

        if (isBuildingSlot) {
          const matName = (mat.name ?? '').toLowerCase();
          const emIntensity = typeof mat.emissiveIntensity === 'number' ? mat.emissiveIntensity : 1;
          const emLum =
            mat.emissive instanceof THREE.Color
              ? (mat.emissive.r * 0.299 + mat.emissive.g * 0.587 + mat.emissive.b * 0.114) * emIntensity
              : 0;
          const isWarmWindow =
            Boolean(mat.emissiveMap) ||
            emLum > 0.12 ||
            matName.includes('window') ||
            matName.includes('glass') ||
            matName.includes('lamp') ||
            matName.includes('light') ||
            matName.includes('fire') ||
            matName.includes('glow') ||
            matName.includes('emissive');

          if (!isWarmWindow && mat.color instanceof THREE.Color) {
            const linLum = mat.color.r * 0.299 + mat.color.g * 0.587 + mat.color.b * 0.114;
            const isLightPlasterName = /beige|cream|white|ivory|plaster|stucco|sand|limestone|pale|light/i.test(
              matName
            );
            if (!mat.map) {
              // Untextured GLB diffuse colors are in linear space (0.15 linear ≈ #6c6b65 sRGB -> bright cream under nocturnal lighting!)
              const maxLinLum = isLightPlasterName ? 0.046 : 0.072;
              if (linLum > maxLinLum && linLum > 1e-4) {
                const scale = maxLinLum / linLum;
                mat.color.setRGB(
                  mat.color.r * scale * 0.94,
                  mat.color.g * scale * 0.92,
                  mat.color.b * scale * 1.1
                );
              }
              if (typeof mat.roughness === 'number') {
                mat.roughness = Math.max(0.78, mat.roughness);
              }
            } else {
              // Textured building wall/plaster: gently pull overly bright daylight multipliers into cohesive nocturnal gothic slate
              const maxTexLum = isLightPlasterName ? 0.34 : 0.48;
              if (linLum > maxTexLum && linLum > 1e-4) {
                const scale = maxTexLum / linLum;
                mat.color.setRGB(
                  mat.color.r * scale * 0.96,
                  mat.color.g * scale * 0.95,
                  mat.color.b * scale * 1.06
                );
              }
              if (typeof mat.roughness === 'number') {
                mat.roughness = Math.max(0.72, mat.roughness);
              }
            }
          }
        }
        mat.needsUpdate = true;
      }
    });
  }

  let hasSkinned = false;
  root.traverse((obj) => {
    if ((obj as THREE.SkinnedMesh).isSkinnedMesh) hasSkinned = true;
  });

  // Fragment-shader win: convert non-metallic, un-normal-mapped MeshStandardMaterial on static
  // building_*, tree_*, lamp, bench, candle, torch & interior GLBs into MeshLambertMaterial!
  const isConvertibleStaticSlot =
    Boolean(slot) &&
    !hasSkinned &&
    budget.tintMode !== 'black_acolyte' &&
    !slot!.startsWith('npc_') &&
    !slot!.startsWith('musician_') &&
    !slot!.startsWith('cat') &&
    !slot!.startsWith('secret_') &&
    slot !== 'dillon' &&
    slot !== 'crow' &&
    slot !== 'shoreline_gull' &&
    slot !== 'mouse' &&
    slot !== 'acolyte_wizard';

  if (isConvertibleStaticSlot) {
    const lambertReplacements = new Map<THREE.Material, THREE.MeshLambertMaterial>();
    root.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh || !m.material) return;
      const convertOne = (mat: THREE.Material): THREE.Material => {
        const cached = lambertReplacements.get(mat);
        if (cached) return cached;
        if (!(mat instanceof THREE.MeshStandardMaterial)) return mat;
        if (mat.normalMap || mat.roughnessMap || mat.metalnessMap || mat.aoMap || mat.transparent) return mat;
        if (typeof mat.metalness === 'number' && mat.metalness > 0.28) return mat;
        const lam = new THREE.MeshLambertMaterial({
          name: mat.name,
          color: mat.color.clone(),
          map: mat.map ?? null,
          emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
          emissiveMap: mat.emissiveMap ?? null,
          emissiveIntensity: mat.emissiveIntensity,
          side: mat.side,
          alphaTest: mat.alphaTest,
          vertexColors: mat.vertexColors,
          transparent: false,
          opacity: 1,
          depthWrite: true,
        });
        lambertReplacements.set(mat, lam);
        return lam;
      };
      if (Array.isArray(m.material)) {
        m.material = m.material.map(convertOne);
      } else {
        m.material = convertOne(m.material);
      }
    });
    for (const oldMat of lambertReplacements.keys()) {
      oldMat.dispose();
    }
  }

  // Merge multi-primitive static (non-skinned) GLB templates by material ONCE on load
  // (collapses prop_lantern.glb 30->2 draw calls, building_extra_10 18->7, bookshelves, etc.!)
  if (!hasSkinned && meshes.length >= 2) {
    try {
      batchStaticSubtreeByMaterial(root, { minGroupSize: 2, deduplicateMaterials: true });
    } catch {
      // Preserve unmerged hierarchy cleanly if geometries have mismatched attribute sets
    }
  }

  const afterTriangles = countModelTriangles(root);
  return {
    beforeTriangles,
    afterTriangles,
    reduced: afterTriangles < beforeTriangles,
  };
}

async function fetchAndParseGlbSingleRequest(url: string): Promise<GLTF | null> {
  // Under Electron file:// protocol, Chromium rejects fetch(); GLTFLoader.loadAsync handles it in 1 step.
  if (typeof window !== 'undefined' && window.location?.protocol === 'file:') {
    return getLoader().loadAsync(url);
  }

  const resp = await fetch(url);
  if (!resp.ok) {
    return null;
  }
  // Guard against Vite SPA fallback returning index.html with 200 OK for missing .glb files.
  const contentType = (resp.headers.get('content-type') ?? '').toLowerCase();
  if (contentType.includes('text/html')) {
    return null;
  }

  const buffer = await resp.arrayBuffer();
  if (buffer.byteLength < 12) {
    return null;
  }
  const magic = new Uint8Array(buffer, 0, 4);
  const isGlbMagic = magic[0] === 0x67 && magic[1] === 0x6c && magic[2] === 0x54 && magic[3] === 0x46;
  const isJsonGltf = magic[0] === 0x7b;
  if (!isGlbMagic && !isJsonGltf) {
    return null;
  }

  const slashIdx = url.lastIndexOf('/');
  const resourcePath = slashIdx >= 0 ? url.slice(0, slashIdx + 1) : '';
  return getLoader().parseAsync(buffer, resourcePath);
}

function loadCachedGlb(slot: ModelSlotId, bypassLazyThrottle = false): Promise<GLTF | null> {
  const cached = gltfPromiseCache.get(slot);
  if (cached) {
    return cached;
  }

  const loadPromise = (async (): Promise<GLTF | null> => {
    if (!isBrowserRuntime()) {
      return null;
    }

    const useLazyThrottle = !bypassLazyThrottle && (preloadPhaseCompleted || !ESSENTIAL_PRELOAD_SLOT_SET.has(slot));
    if (useLazyThrottle) {
      await acquireLazyGlbSlot();
    }

    const url = resolveAssetUrl(MODEL_SLOT_PATHS[slot]);
    try {
      const gltf = await fetchAndParseGlbSingleRequest(url);
      if (gltf?.scene) {
        const budget = MODEL_POLY_BUDGETS[slot];
        polyStatsBySlot[slot] = optimizeLoadedModel(gltf.scene, budget, slot);
        // Pre-compute untransformed bounding box & skinning status once per slot (O(1) per clone!)
        gltf.scene.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = new THREE.Vector3();
        box.getSize(size);
        let hasSkinnedMesh = false;
        gltf.scene.traverse((obj) => {
          if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
            hasSkinnedMesh = true;
          }
        });
        slotMetaCache.set(slot, {
          sizeX: size.x,
          sizeY: size.y,
          sizeZ: size.z,
          minY: Number.isFinite(box.min.y) ? box.min.y : 0,
          hasSkinnedMesh,
        });
        cachedLoadedSlots.add(slot);
      }
      if (useLazyThrottle) {
        await yieldAnimationFrame();
      }
      return gltf;
    } catch {
      return null;
    } finally {
      if (useLazyThrottle) {
        releaseLazyGlbSlot();
      }
    }
  })();

  gltfPromiseCache.set(slot, loadPromise);
  return loadPromise;
}

/**
 * Registers an AnimationMixer for per-frame updates via `updateAllModelMixers`.
 */
export function registerModelMixer(mixer: THREE.AnimationMixer, slot: ModelSlotId | 'unknown' = 'unknown'): void {
  const root = mixer.getRoot() as THREE.Object3D | null;
  activeMixers.set(mixer, {
    mixer,
    slot,
    root,
    isAmbient: slot !== 'unknown' && AMBIENT_MIXER_SLOTS.has(slot),
  });
}

// A room may be closed before its GLB promises settle. Keep only weak references
// so pending attachments cannot resurrect mixers and retain the whole room.
const retiredRoots = new WeakSet<THREE.Object3D>();

function isRetired(target: THREE.Object3D): boolean {
  for (let node: THREE.Object3D | null = target; node; node = node.parent) {
    if (retiredRoots.has(node)) return true;
  }
  return false;
}

/** Permanently retire a room or scene. Skeleton clones own GPU bone textures
 * even when a GLB supplies no clips. Geometry and materials are shared. */
export function unregisterModelMixersInSubtree(subtree: THREE.Object3D): void {
  if (retiredRoots.has(subtree)) return;
  retiredRoots.add(subtree);
  const skeletons = new Set<THREE.Skeleton>();
  subtree.traverse(node => {
    if (node instanceof THREE.SkinnedMesh && node.skeleton) skeletons.add(node.skeleton);
  });
  for (const skeleton of skeletons) skeleton.dispose();
  if (activeMixers.size === 0) return;
  for (const [mixer, entry] of activeMixers) {
    let cur = entry.root;
    while (cur) {
      if (cur === subtree) {
        mixer.stopAllAction();
        if (entry.root) mixer.uncacheRoot(entry.root);
        activeMixers.delete(mixer);
        break;
      }
      cur = cur.parent;
    }
  }
}

/**
 * Adjusts `mixer.timeScale` for any active GLB AnimationMixer whose root lives inside `subtree`.
 * Returns true if at least one mixer was found and updated.
 */
export function setModelMixerTimeScaleInSubtree(subtree: THREE.Object3D, timeScale: number): boolean {
  if (activeMixers.size === 0) return false;
  let updated = false;
  for (const [mixer, entry] of activeMixers) {
    let cur = entry.root;
    while (cur) {
      if (cur === subtree) {
        mixer.timeScale = timeScale;
        updated = true;
        break;
      }
      cur = cur.parent;
    }
  }
  return updated;
}

function isObjectHierarchyVisible(obj: THREE.Object3D | null): boolean {
  let cur = obj;
  while (cur) {
    if (cur.visible === false) return false;
    cur = cur.parent;
  }
  return true;
}

/**
 * Updates all visible registered GLB AnimationMixers with the frame delta in seconds.
 * Skips distance-culled entities, hidden exterior models while indoors, and distant skeletal rigs!
 * When `ambientStepDt` is provided (`0` on skipped ticks, `> 0` on ambient tick),
 * ambient cat/crow/mouse skeletal mixers step at the active BrowserEngineProfile's `ambientHz`
 * while hero/player mixers remain silky-smooth every frame.
 */
let ambientMixerTickParity = 0;

export function updateAllModelMixers(
  dt: number,
  ambientStepDt?: number,
  playerX?: number,
  playerZ?: number
): void {
  if (!Number.isFinite(dt) || dt <= 0) {
    return;
  }
  const hasAmbientGate = ambientStepDt !== undefined;
  const runAmbientNow = !hasAmbientGate || ambientStepDt > 0;
  if (runAmbientNow) {
    ambientMixerTickParity = (ambientMixerTickParity + 1) & 1;
  }
  const hasPlayerPos = playerX !== undefined && playerZ !== undefined;
  for (const entry of activeMixers.values()) {
    const { mixer, root, isAmbient, slot } = entry;
    const isPlayer = slot === 'dillon';
    if (!isPlayer && !runAmbientNow) continue;
    if (root && !isObjectHierarchyVisible(root)) {
      continue;
    }
    if (hasPlayerPos && root && !isPlayer) {
      // Read cached matrixWorld translation directly (zero parent-chain matrix recomputation per frame!)
      const e = root.matrixWorld.elements;
      const dx = e[12] - playerX;
      const dz = e[14] - playerZ;
      const maxDistSq = isAmbient ? 1764 : 2916;
      if (dx * dx + dz * dz > maxDistSq) {
        continue;
      }
    }
    // Stationary lounging cats only need half-rate (~12Hz) breathing updates (50% less skeletal skinning!)
    if (isAmbient && (slot === 'cat_animated' || slot === 'cat' || slot === 'cat_1' || slot === 'cat_2')) {
      if (ambientMixerTickParity !== 0) continue;
      mixer.update((hasAmbientGate ? ambientStepDt : dt) * 2);
      continue;
    }
    mixer.update(!isPlayer && hasAmbientGate ? ambientStepDt : dt);
  }
}

/**
 * Returns live telemetry for cached GLB slots, active animation mixers, and
 * before/after poly-count optimization stats per loaded slot.
 */
export function getModelRegistryStats(): ModelRegistryStats {
  return {
    cachedSlots: Array.from(cachedLoadedSlots),
    activeMixers: activeMixers.size,
    polyStats: { ...polyStatsBySlot },
  };
}

/**
 * Attempts to fetch, cache, clone, normalize, and attach an optional `.glb` model
 * into `targetGroup`. Returns `null` silently if unavailable or running outside a browser.
 */
export async function tryAttachGlbModel(
  slot: ModelSlotId,
  targetGroup: THREE.Group,
  options: AttachGlbModelOptions,
): Promise<AttachedGlbModelResult | null> {
  // Synchronously protect the host container from static mesh batching BEFORE any await,
  // so fallback geometry is never swallowed/detached before the GLB finishes streaming in!
  targetGroup.userData.noBatch = true;
  const gltf = await loadCachedGlb(slot);
  if (!gltf || !gltf.scene || isRetired(targetGroup)) {
    return null;
  }

  const meta = slotMetaCache.get(slot);
  let cloned: THREE.Object3D;
  try {
    cloned = meta && !meta.hasSkinnedMesh ? gltf.scene.clone(true) : cloneSkeleton(gltf.scene);
  } catch {
    return null;
  }

  cloned.userData.__isGlbModel = true;

  const slotBudget = MODEL_POLY_BUDGETS[slot];
  if (options.tintMode === 'black_acolyte' && slotBudget.tintMode !== 'black_acolyte') {
    applyBlackAcolyteShading(cloned);
  }

  let initialSizeX: number;
  let initialSizeY: number;
  let initialSizeZ: number;
  let initialMinY: number;

  if (meta) {
    initialSizeX = meta.sizeX;
    initialSizeY = meta.sizeY;
    initialSizeZ = meta.sizeZ;
    initialMinY = meta.minY;
  } else {
    cloned.updateMatrixWorld(true);
    const initialBox = new THREE.Box3().setFromObject(cloned);
    const initialSize = new THREE.Vector3();
    initialBox.getSize(initialSize);
    initialSizeX = initialSize.x;
    initialSizeY = initialSize.y;
    initialSizeZ = initialSize.z;
    initialMinY = Number.isFinite(initialBox.min.y) ? initialBox.min.y : 0;
  }

  const maxDim = Math.max(initialSizeX, initialSizeY, initialSizeZ);
  const maxHoriz = Math.max(initialSizeX, initialSizeZ);
  let appliedScale = 1;
  if (
    Number.isFinite(initialSizeY) &&
    initialSizeY > 1e-5 &&
    Number.isFinite(options.targetHeight) &&
    options.targetHeight > 0
  ) {
    let scale = options.targetHeight / initialSizeY;
    // Prevent flat/lying models (like horizontal books or drumsticks) from exploding horizontally!
    if (options.maxExtent && options.maxExtent > 0 && maxDim > 1e-5) {
      scale = Math.min(scale, options.maxExtent / maxDim);
    } else if (maxHoriz > initialSizeY * 2.8) {
      scale = Math.min(scale, (options.targetHeight * 2.2) / maxHoriz);
    }
    cloned.scale.multiplyScalar(scale);
    appliedScale = scale;
  }

  const yOffset = options.yOffset ?? 0;
  if (meta) {
    cloned.position.y += yOffset - initialMinY * appliedScale;
  } else {
    cloned.updateMatrixWorld(true);
    const scaledBox = new THREE.Box3().setFromObject(cloned);
    if (Number.isFinite(scaledBox.min.y)) {
      cloned.position.y += yOffset - scaledBox.min.y;
    } else {
      cloned.position.y += yOffset;
    }
  }

  const freezeStatic = gltf.animations.length === 0 && !(meta?.hasSkinnedMesh);
  cloned.traverse((obj) => {
    obj.castShadow = false;
    obj.receiveShadow = false;
    if ((obj as THREE.Mesh).isMesh) {
      obj.frustumCulled = true;
    }
    if (freezeStatic) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });

  if (options.hideFallbackChildren) {
    for (const child of targetGroup.children) {
      if (!child.userData.__isGlbModel) {
        child.visible = false;
      }
    }
  }

  targetGroup.add(cloned);

  let mixer: THREE.AnimationMixer | null = null;
  const actions: THREE.AnimationAction[] = [];

  if (gltf.animations.length > 0) {
    mixer = new THREE.AnimationMixer(cloned);
    for (const clip of gltf.animations) {
      actions.push(mixer.clipAction(clip));
    }
    actions[0].reset().fadeIn(0.25).play();
    registerModelMixer(mixer, slot);
  }

  return { mixer, actions };
}

/**
 * Returns normalized template parts for GPU instancing repeated static prop/tree GLBs cleanly.
 * Returns `null` if unavailable, animated, or skinned.
 */
export async function getStaticGlbInstancingTemplate(
  slot: ModelSlotId
): Promise<StaticGlbInstancingTemplate | null> {
  if (instancingTemplateCache.has(slot)) {
    return instancingTemplateCache.get(slot) ?? null;
  }
  const gltf = await loadCachedGlb(slot);
  const meta = slotMetaCache.get(slot);
  if (!gltf?.scene || !meta || meta.hasSkinnedMesh || gltf.animations.length > 0) {
    instancingTemplateCache.set(slot, null);
    return null;
  }

  gltf.scene.updateMatrixWorld(true);
  const parts: StaticGlbInstancingPart[] = [];
  gltf.scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry || !mesh.material) return;
    parts.push({
      geometry: mesh.geometry,
      material: mesh.material,
      localMatrix: mesh.matrixWorld.clone(),
    });
  });

  if (parts.length === 0) {
    instancingTemplateCache.set(slot, null);
    return null;
  }

  const template: StaticGlbInstancingTemplate = {
    parts,
    sizeX: meta.sizeX,
    sizeY: meta.sizeY,
    sizeZ: meta.sizeZ,
    minY: meta.minY,
  };
  instancingTemplateCache.set(slot, template);
  return template;
}

/**
 * Core exterior slots warmed during the pre-loading screen before the Title Screen appears.
 * Interiors (`interior_furniture`, `interior_props_2`) and distant/secondary assets are
 * deliberately DEFERRED until needed so startup stays swift!
 */
export const ESSENTIAL_PRELOAD_SLOTS: ModelSlotId[] = [
  'dillon',
  'crow',
  'mouse',
  'streetlamp',
  'streetlamp_2',
  'prop_gothic_torch',
  'bench',
  'tram_car',
  'cat_animated',
  'candle_var_1',
  'chicken_drumstick',
  'tree_1',
  'tree_2',
  'tree_3',
  'tree_4',
  // Starting area & downtown core buildings (Spadina, Queen West, Osgoode, Sweatshop, Citadel corridor)
  'building_extra_11',
  'building_extra_15',
  'building_extra_13',
  'building_extra_16',
  'building_extra_14',
  'building_extra_5',
  'building_extra_10',
  'building_extra_1',
  'building_extra_2',
  'building_extra_6',
  'building_extra_7',
  'building_extra_9',
  'building_extra_12',
  'building_extra_25',
  'building_extra_26',
  'building_extra_27',
  'building_extra_28',
  'building_extra_29',
  'building_extra_30',
  'building_extra_31',
  'building_extra_32',
  'building_haunted_house',
  'building_two_storey_house',
  'building_wooden_house',
  'building_house_for_spirits',
  'building_gothic_1',
  'building_gothic_2',
  'building_medieval_1',
  'building_medieval_lowpoly',
  'building_dark_1',
  'building_dark_2',
  'building_dark_3',
  'building_dark_4',
  'streetlamp_2',
  'tree_1',
  'tree_2',
  'tree_3',
  'npc_variant_1',
  'npc_variant_2',
  'npc_variant_3',
  'npc_variant_4',
  'npc_variant_5',
  'npc_variant_6',
  'npc_variant_7',
  'npc_variant_8',
  'npc_variant_9',
  'npc_variant_10',
  'npc_variant_11',
  'npc_variant_12',
  'npc_variant_13',
  'npc_variant_14',
  'npc_variant_15',
  'npc_variant_16',
  'npc_variant_17',
  'npc_variant_18',
  'npc_gothic_1',
  'npc_gothic_2',
  'npc_gothic_3',
  'acolyte_wizard',
  'musician_neil_old',
  'musician_hurry',
  'musician_glenn_ghoul',
  'musician_workds',
  'npc_hairy_magg',
  'npc_noble_1',
  'npc_noble_2',
  'npc_noble_3',
  'npc_noble_4',
  'npc_myhat_mycandy',
  'npc_director_1',
  'npc_director_2',
  'npc_director_3',
  'npc_non_fisherman',
  'secret_drake',
  'secret_black_pig',
  'tree_5',
  'tree_6',
  'tree_7',
  'building_extra_3',
  'building_extra_4',
  'building_extra_8',
  'building_extra_17',
  'building_extra_18',
  'building_extra_19',
  'building_extra_20',
  'building_extra_21',
  'building_extra_22',
  'building_extra_23',
  'building_extra_24',
  'clerk_bookstore_1',
  'clerk_bookstore_2',
  'clerk_bookstore_3',
  'clerk_bookstore_4',
  'clerk_produce_1',
  'clerk_produce_2',
  'clerk_produce_3',
  'clerk_produce_4',
  'prop_bookshop_shelf_full',
  'prop_bookshop_shelf_tall',
  'prop_bookshop_open_book',
  'prop_bookshop_ladder',
  'prop_bookshop_armchair',
  'prop_bookshop_lamp',
  'prop_cash_register',
  'prop_book_stack_tall',
  'prop_bookstore_display_table',
  'prop_produce_crate_veg',
  'prop_produce_apples_crate',
  'prop_produce_greens_crate',
  'prop_produce_jars_shelf',
  'prop_produce_scale',
  'prop_produce_basket',
  'prop_produce_tomato_crate',
  'prop_produce_cans_shelf',
  'prop_produce_veg_rack',
  'prop_shop_counter',
  'sky_moon',
];

export const DEFERRED_INTERIOR_SLOTS: ModelSlotId[] = [
  'interior_furniture',
  'interior_props_2',
  'candle_stand',
  'interior_prop_bookshelf',
  'interior_prop_armchair',
  'interior_prop_clock',
  'interior_prop_table',
  'interior_prop_chest',
  'interior_prop_cabinet',
  'interior_prop_altar',
  'interior_prop_pew',
  'interior_prop_settee',
  'interior_prop_lectern',
  'interior_prop_chandelier',
  'interior_prop_sewing',
  'prop_botanical_plant',
  'prop_gothic_statue',
  'prop_brass_urn',
  'prop_iron_cauldron',
  'prop_furnace_stove',
  'prop_brass_goblet',
  'prop_wooden_barrel',
  'prop_ornate_mirror',
];

const ESSENTIAL_PRELOAD_SLOT_SET = new Set<ModelSlotId>(ESSENTIAL_PRELOAD_SLOTS);

/**
 * Preloads ONLY the essential exterior core models with live progress callbacks and a hard timeout
 * ceiling so the pre-loading screen transitions swiftly and smoothly into the Title Screen.
 */
export async function preloadEssentialModels(
  onProgress?: (loaded: number, total: number, slot: ModelSlotId) => void,
  timeoutMs = 18000,
): Promise<{ loaded: number; total: number }> {
  const total = ESSENTIAL_PRELOAD_SLOTS.length;
  if (!isBrowserRuntime() || (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom'))) {
    preloadPhaseCompleted = true;
    onProgress?.(total, total, ESSENTIAL_PRELOAD_SLOTS[total - 1]);
    return { loaded: total, total };
  }

  let loaded = 0;
  let nextIndex = 0;
  const concurrency = 6;

  const runWorker = async (): Promise<void> => {
    while (nextIndex < ESSENTIAL_PRELOAD_SLOTS.length) {
      const slot = ESSENTIAL_PRELOAD_SLOTS[nextIndex++];
      try {
        await loadCachedGlb(slot, true);
      } finally {
        loaded++;
        onProgress?.(loaded, total, slot);
      }
      await yieldAnimationFrame();
    }
  };

  try {
    const workers = Array.from({ length: Math.min(concurrency, total) }, () => runWorker());
    await Promise.race([
      Promise.allSettled(workers),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, timeoutMs);
      }),
    ]);
  } finally {
    preloadPhaseCompleted = true;
  }

  return { loaded, total };
}
