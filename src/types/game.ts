export type OccultAspect = 'will' | 'fluid' | 'fascination' | 'matter' | 'silence';

export type TarotSuit = 'major' | 'wands' | 'cups' | 'swords' | 'disks';

export type SephirahId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type QabalisticWorld = 'atziluth' | 'briah' | 'yetzirah' | 'assiah';

export type BuildingId =
  | 'guitar_kennel'
  | 'coalbucket_cave'
  | 'hemp_emporium'
  | 'ordo_templi_orientis'
  | 'sweatshop'
  | 'citadel'
  | 'union_crypt'
  | 'osgoode_hall'
  | 'velvet_salon'
  | 'wax_foundry'
  | 'distillery_crucible'
  | 'star_cistern'
  | 'st_james_nave'
  | 'allan_glasshouse'
  | 'casa_loma'
  | 'rom_vault'
  | 'philosopher_cloister'
  | 'miracle_chapel'
  | 'thelema_lodge'
  | 'dillon_bookstore'
  | 'cinema_obscura'
  | 'cinema_poutine'
  | 'parlour_clinical'
  | 'parlour_clinic_london'
  | 'parlour_psychical'
  | 'parlour_prieure'
  | 'parlour_letters'
  | 'parlour_monist'
  | 'parlour_heteronyms'
  | 'parlour_berlin'
  | 'house_humber_mill'
  | 'house_humber_landing'
  | 'house_high_park_lodge'
  | 'house_high_park_south'
  | 'house_roncesvalles_parlor'
  | 'house_parkdale_garret'
  | 'house_forest_hill_study'
  | 'house_dupont_atelier'
  | 'house_lawrence_observatory'
  | 'house_st_clair_manse'
  | 'house_eglinton_conservatory'
  | 'house_yorkville_mews'
  | 'house_rosedale_vicarage'
  | 'house_danforth_lantern'
  | 'house_riverdale_manse'
  | 'house_pape_bindery'
  | 'house_leslieville_kiln'
  | 'house_bluffs_beacon'
  | 'house_bluffs_north'
  | 'house_beaches_boathouse'
  | 'book_queen'
  | 'book_spadina'
  | 'book_bloor'
  | 'book_yonge'
  | 'book_kensington'
  | 'book_stlawrence'
  | 'book_harbour'
  | 'book_uoft'
  | 'bs_annex'
  | 'bs_cabbagetown'
  | 'bs_roncesvalles'
  | 'bs_riverdale'
  | 'prod_kensington'
  | 'prod_queen'
  | 'prod_yorkville'
  | 'prod_stlawrence';

export type DistrictId =
  | 'spadina'
  | 'harbourfront'
  | 'financial'
  | 'queen_west'
  | 'kensington'
  | 'yonge_dundas'
  | 'st_lawrence'
  | 'distillery'
  | 'queens_park'
  | 'uoft'
  | 'bloor_yorkville'
  | 'casa_loma_ridge'
  | 'trinity_bellwoods'
  | 'lower_don'
  | 'annex'
  | 'little_italy'
  | 'liberty_foundry'
  | 'cabbagetown'
  | 'riverdale_viaduct'
  | 'corktown'
  | 'roncesvalles'
  | 'yorkville_cloister'
  | 'high_park_canopy'
  | 'fort_york_ramparts'
  | 'danforth_lantern_row'
  | 'st_clair_escarpment'
  | 'humber_mist_pier'
  | 'high_park_outer_labyrinth'
  | 'forest_hill_ravensgate'
  | 'eglinton_astral_observatory'
  | 'rosedale_ravine_shadows'
  | 'leslieville_ash_kilns'
  | 'scarborough_bluffs_overlook'
  | 'eastern_ferry_esplanade';

export interface Quote {
  text: string;
  author: string;
  source: string;
}

export interface RiddleChoice {
  label: string;
  correct: boolean;
  response: string;
}

export interface QuestStep {
  id: string;
  description: string;
  hint: string;
}

export interface CardQuestSpec {
  questTitle: string;
  giverNpcId: string;
  locationId: BuildingId | DistrictId;
  locationType: 'building' | 'district';
  x: number;
  z: number;
  summary: string;
  steps: QuestStep[];
  requiredAspects: Partial<Record<OccultAspect, number>>;
  requiredItemIds?: string[];
  chickenCost?: number;
  ritualName: string;
  ritualPrompt: string;
  riddleQuestion: string;
  riddleChoices: RiddleChoice[];
  coalbucketHintId: string;
}

export interface TarotCard {
  id: string;
  kind: 'major' | 'minor';
  suit: TarotSuit;
  number: number; // Major: 0..21; Minor: 1..10, 11=Knight, 12=Queen, 13=Prince, 14=Princess
  romanOrRank: string;
  title: string;
  subtitle: string;
  mainOrder?: number; // 1..22 for Major Arcana (1 = XXI Universe ... 21 = I Magus in Citadel, 22 = 0 Fool)
  hebrewLetter?: string;
  pathNumber?: number; // 11..32 on Tree of Life
  sephirothLink?: [SephirahId, SephirahId];
  sephirah?: SephirahId;
  world?: QabalisticWorld;
  astrology: string;
  egyptianCorrespondence: string;
  magnetismPrinciple: string;
  crowleyQuote: Quote;
  nietzscheQuote: Quote;
  personalInsight: string;
  primaryAspect: OccultAspect;
  secondaryAspect?: OccultAspect;
  quest: CardQuestSpec;
}

export type CollectibleCategory =
  | 'chicken'
  | 'arcane_supply'
  | 'magnetism'
  | 'egyptian'
  | 'philosophical'
  | 'sweatshop'
  | 'miracle';

export interface SpawnPoint {
  x: number;
  z: number;
  locationLabel: string;
  buildingId?: BuildingId;
}

export interface CollectibleItem {
  id: string;
  name: string;
  category: CollectibleCategory;
  description: string;
  quote: Quote;
  aspects: Partial<Record<OccultAspect, number>>;
  iconSymbol: string;
  color: string;
  spawnLocations: SpawnPoint[];
  isShopItem?: boolean;
  chickenPrice?: number;
}

export type NpcArchetype =
  | 'witch'
  | 'wizard'
  | 'occultist'
  | 'psychologist'
  | 'philosopher'
  | 'wonder_doctor'
  | 'dragon'
  | 'quack'
  | 'priestess'
  | 'foreman'
  | 'magus'
  | 'resident';

export type HatStyle =
  | 'hood'
  | 'pointed'
  | 'tophat'
  | 'mitre'
  | 'horns'
  | 'crown'
  | 'glasses'
  | 'turban'
  | 'dragon'
  | 'nemes';

export interface NpcDialogueTopic {
  id: string;
  label: string;
  reply: string;
  quote?: Quote;
  unlocksHintId?: string;
}

export interface NpcSpec {
  id: string;
  name: string;
  title: string;
  archetype: NpcArchetype;
  locationType: 'street' | 'building';
  buildingId?: BuildingId;
  districtId: DistrictId;
  x: number;
  z: number;
  robeColor: string;
  accentColor: string;
  hatStyle: HatStyle;
  greeting: string;
  ambientLines: string[];
  dialogueTopics: NpcDialogueTopic[];
  assignedCardIds: string[];
}

export interface CoalbucketReplyOption {
  label: string;
  coalbucketComeback: string;
}

export interface CoalbucketEntry {
  id: string;
  targetCardId: string;
  zenParadoxTitle: string;
  dillonOpener: string;
  coalbucketRant: string;
  dillonReplies: CoalbucketReplyOption[];
}

export interface DisbarChannelPost {
  channel: 'general-admonition' | 'occult-help-pls' | 'chicken-sightings' | 'sweatshop-venting';
  author: string;
  badge: string;
  timestamp: string;
  content: string;
  relatedCardId?: string;
}

export interface BuildingSpec {
  id: BuildingId;
  name: string;
  torontoCounterpart: string;
  districtId: DistrictId;
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  doorSide: 'north' | 'south' | 'east' | 'west';
  purpose: string;
  interiorTheme: 'sweatshop' | 'citadel' | 'crypt' | 'court' | 'salon' | 'shop' | 'crucible' | 'cistern' | 'nave' | 'glasshouse' | 'bastion' | 'vault' | 'cloister' | 'chapel' | 'thelema_hall' | 'dillon_shop' | 'parlour' | 'bookstore_shop' | 'produce_shop' | 'cinema';
  accentColor: string;
  ambientQuote: Quote;
  musicMode: 'indoor_traditional' | 'citadel' | 'streets';
  isShop?: boolean;
  miracleBonus?: OccultAspect;
}

export interface StreetSpec {
  id: string;
  name: string;
  axis: 'ew' | 'ns';
  coord: number; // z for ew, x for ns
  start: number;
  end: number;
  width: number;
}

export interface DistrictSpec {
  id: DistrictId;
  name: string;
  torontoName: string;
  x: number;
  z: number;
  radius: number;
  flavor: string;
}

export type GamePhase =
  | 'title'
  | 'exploring_night'
  | 'tree_awakened'
  | 'burning_finale'
  | 'modern_toronto';

export type QualityTier = 'low' | 'medium' | 'high';

export type BrowserEngineMode = 'auto' | 'chromium' | 'firefox' | 'webkit' | 'electron';
export type ResolvedBrowserEngine = 'chromium' | 'firefox' | 'webkit' | 'electron';

export interface SpottedCatPhoto {
  catId: string;
  name: string;
  locationLabel: string;
  caption: string;
  fed: boolean;
  spottedAt: string;
}

export interface DillonMusingEntry {
  text: string;
  district: string;
  at: string;
}

export interface SaveState {
  version: number;
  /** Monotonic schema migration version for patch-safe upgrades across future releases */
  saveSchemaVersion?: number;
  /** Build number when this save was originally created */
  createdAtBuild?: number;
  /** Most recent build number that persisted this save */
  lastSavedAtBuild?: number;
  /** Legacy/compat alias for schema build */
  schemaBuild?: number;
  /** If upgraded from an older build on load, records the originating build number */
  migratedFromBuild?: number;
  /** Extensible per-patch flags bag so future content patches never break existing saves */
  patchFlags?: Record<string, boolean | number | string>;
  phase: GamePhase;
  playerX: number;
  playerZ: number;
  currentBuildingId: BuildingId | null;
  collectedCardIds: string[];
  activeQuestCardId: string | null;
  discoveredQuestCardIds: string[];
  collectedWorldSpawnKeys: string[]; // `${itemId}@${spawnIndex}`
  inventory: Record<string, number>;
  chickenCount: number;
  dollars: number;
  totalStepsInBlood: number;
  unlockedCoalbucketIds: string[];
  readCoalbucketIds: string[];
  coalbucketRepliesChosen: Record<string, number>;
  sweatshopShiftsLogged: number;
  miraclesPerformed: string[];
  ownedBookIds: string[];
  ownedProduceIds: string[];
  thelemaBeersDrunk: number;
  gatheringVisits: number;
  bookstoresSighedAt: string[];
  candlesLitForImmaculateLady?: number;
  immaculateLadyDevotionIdx?: number;
  hypnotistDoubtCount?: number;
  organicNourishment?: number;
  spottedCats?: SpottedCatPhoto[];
  dreamBookstoreName?: string;
  dillonStoreRented?: boolean;
  pirateRadioOn?: boolean;
  answeredPayphoneIds?: string[];
  readMarginaliaIds?: string[];
  activeSecretQuestId?: string | null;
  startedSecretQuestIds?: string[];
  metSecretEntityIds?: string[];
  completedSecretQuestIds?: string[];
  unlockedSecretBookIds?: string[];
  /** Explicit HUD quest tracker choice ('card' = Main/Side, 'secret' = Secret Quest, 'none' = untracked) */
  trackedQuestKind?: 'card' | 'secret' | 'none';
  /** Quests abandoned by Dillon — always re-pickable anytime from the Quest Log or quest-giver NPC */
  abandonedQuestCardIds?: string[];
  abandonedSecretQuestIds?: string[];
  /** NPCs & wanderers Dillon has actually spoken with (used to withhold stranger names & populate Acquaintances log) */
  spokenNpcIds?: string[];
  /** Per-billionaire completed test count & re-approach cooldown epoch ms */
  billionaireCompletions?: Record<string, number>;
  billionaireCooldownUntil?: Record<string, number>;
  /** Number of rent negotiation rounds endured with Landlord Andy Ryan */
  andyRyanNegotiationAttempts?: number;
  /** Number of unpaid recurring rent installments owed to Landlord Andy Ryan after binding Arcana */
  rentDueCount?: number;
  /** Most recent threatening landlord demand from Andy Ryan */
  lastRentThreatText?: string | null;
  /** Debug/accessibility toggle to reveal all secondary wanderers regardless of Arcana progression */
  forceSpawnAllSecondaryNpcs?: boolean;
  /** Debug override allowing Dillon to enter The Citadel without binding the 20 lower Major Arcana */
  debugCitadelUnlocked?: boolean;
  /** True once all 78 Arcana are bound and Dillon is ready to scatter them into Lake Aleister */
  deckCompleteScatterReady?: boolean;
  /** 7-round back-and-forth secret rap feud step between 6ixxer the Drake and Hairy Magg (0..15) */
  rapFeudStep?: number;
  /** Completed Noble character quest IDs (Barron O'Borma, Count Daniel Tromped, etc.) */
  completedNobleIds?: string[];
  /** Completed Cinema Director dialog IDs (Duc Croissant, François Truffe, Jacques Taxi, etc.) */
  completedDirectorIds?: string[];
  /** Number of cinema visits across Toronno (rotates archive.org cartoon reels & French/Franco-Canadian directors) */
  cinemaVisitCount?: number;
  /** Cooldown epoch ms before Esquire Johnny Carver (the sole revisitable noble) can be revisited */
  esquireCarverCooldownUntil?: number;
  /** Active save slot bound to this playthrough so New Game never overwrites an earlier run silently */
  activeSaveSlotId?: string;
  /** Number of times Dillon has spoken with super-rare Oracle Myhat Mycandy (he funnily pretends not to know Dillon!) */
  myhatEncounterCount?: number;
  /** Current spawn spot ID for super-rare Oracle Myhat Mycandy (relocates after vanishing into dust) */
  myhatSpotId?: string;
  /** Overcoat Thought Cabinet: discovered, researching, start-step map, and internalized Thought IDs */
  discoveredThoughtIds?: string[];
  equippedThoughtIds?: string[];
  thoughtStartSteps?: Record<string, number>;
  internalizedThoughtIds?: string[];
  /** Completed one-shot bold aspect gambits (context:speaker keys) */
  completedGambitIds?: string[];
  /** Seen comically non-fatal Toronno detour & misadventure keepsake badges */
  seenMisadventureIds?: string[];
  exploredCells?: string[];
  discoveredDistrictIds?: string[];
  mapFogRevealed?: boolean;
  musingLog?: DillonMusingEntry[];
  /** Epoch ms until Dillon's glowing Tobleronno alpine chocolate sugar-rush mood fades back to normal */
  tobleronnoMoodUntilMs?: number;
  /** Total legendary Tobleronno bars Dillon has yielded to and devoured */
  tobleronnoBarsEaten?: number;
  treeAwakenedSeen: boolean;
  endingSeen: boolean;
  settings: {
    musicVolume: number;
    sfxVolume: number;
    muted: boolean;
    lowPerformanceMode?: boolean;
    textureQuality?: QualityTier;
    detailQuality?: QualityTier;
    browserEngineMode?: BrowserEngineMode;
    removeChickenReferences?: boolean;
  };
}
