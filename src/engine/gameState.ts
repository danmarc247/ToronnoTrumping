import { winning } from '../data/winning';
import { MAJOR_ARCANA } from '../data/majorArcana';
import { MINOR_ARCANA } from '../data/minorArcana';
import { COLLECTIBLES } from '../data/collectibles';
import { NPCS } from '../data/npcs';
import { COALBUCKET_ENTRIES } from '../data/coalbucket';
import {
  BOOK_PURCHASE_SIGHS,
  BOOK_RARITY_META,
  EDGY_BOOKS,
  ORGANIC_PRODUCE,
  POULTRY_SIDE_MISSIONS,
  SWEATSHOP_LAMENTS,
  TOBLERONNO_SPEC,
  getBookRarity
} from '../data/shopsAndEvents';
import { EXTRA_BOOK_PURCHASE_SIGHS, EXTRA_EDGY_BOOKS } from '../data/bookstoreExpanded';
import { LEXICON_BOOKS, LEXICON_BOOK_BY_ID, type LexiconBook } from '../data/lexiconBooks';
import { EXTRA_ORGANIC_PRODUCE } from '../data/streetVignettesExpanded';
import { EXTRA_POULTRY_MISSIONS } from '../data/toronnoDetails';
import { IMMACULATE_LADY_DEVOTIONS } from '../data/immaculateLady';
import { getNextCrowleyHypnotistThought } from '../data/crowleyHypnotistLoop';
import {
  BILLIONAIRE_IDS,
  BILLIONAIRE_RARE_BOOKS,
  BILLIONAIRE_REAPPROACH_COOLDOWN_MS,
  getBillionaireActiveTest,
  getBillionaireBookById,
  getBillionaireById,
  isBillionaireId,
  type BillionaireNpcId
} from '../data/billionairesNpcs';
import {
  SECRET_QUESTS,
  getSecretQuestById,
  getSecretWorldEntityById,
  type SecretQuestId,
  type SecretQuestRewardBook,
  type SecretWorldEntityId
} from '../data/secretQuests';
import {
  RAP_FEUD_BOOK,
  RAP_FEUD_BOOK_ID,
  RAP_FEUD_COMPLETE_STEP,
  RAP_FEUD_ROUNDS,
  getRapFeudStatusSummary
} from '../data/rapFeudQuest';
import {
  BARRON_OBORMA_BOOK,
  BARRON_OBORMA_BOOK_ID,
  ESQUIRE_CARVER_COOLDOWN_MS,
  NOBLE_IDS,
  getNobleById,
  isNobleId,
  type NobleNpcId
} from '../data/noblesNpcs';
import {
  MYHAT_MYCANDY_ID,
  MYHAT_SPAWN_SPOTS,
  pickNextMyhatSpot,
  type MyhatSpawnSpot
} from '../data/myhatMycandy';
import {
  CINEMA_DIRECTOR_BOOKS,
  CINEMA_DIRECTOR_BY_ID
} from '../data/cinemaDirectors';
import {
  BOLD_GAMBIT_BY_CONTEXT,
  MAX_EQUIPPED_THOUGHTS,
  OVERCOAT_THOUGHTS,
  OVERCOAT_THOUGHT_BY_ID,
  TORONNO_MISADVENTURE_BY_ID,
  computeBoldGambitChance,
  type MisadventureId,
  type ThoughtId,
  type VoiceContextTag
} from '../data/toronnoMindAndFate';
import { reflections, GIFT_BOOKS } from '../data/specialVisits';
import { BUILDINGS, PLAYER_START_POS, WORLD_BOUNDS, getBuildingById, getDistrictAt } from '../data/worldMap';
import { computeEconomyProgress, getDynamicBookPrice, getDynamicProducePrice } from '../data/economyPricing';
import { BUILD_NUMBER } from '../buildInfo';
import type {
  BrowserEngineMode,
  BuildingId,
  CoalbucketEntry,
  CollectibleItem,
  DillonMusingEntry,
  GamePhase,
  NpcSpec,
  OccultAspect,
  QualityTier,
  SaveState,
  SephirahId,
  SpottedCatPhoto,
  TarotCard
} from '../types/game';

const SAVE_KEY = 'toronno_trumping_save_v1';
const SAVE_BACKUP_KEY = 'toronno_trumping_save_v1_backup';
const SAVE_SLOTS_KEY = 'toronno_trumping_slots_v1';
const SAVE_SLOTS_BACKUP_KEY = 'toronno_trumping_slots_v1_backup';
const PRE_DAWN_SAVE_KEY = 'toronno_trumping_pre_dawn_safety_save_v1';
export const SAVE_SCHEMA_VERSION = 2;

export const SAVE_SLOT_IDS = ['slot_1', 'slot_2', 'slot_3', 'slot_4', 'slot_5', 'slot_6'] as const;
export type SaveSlotId = (typeof SAVE_SLOT_IDS)[number];

export interface PreDawnBackupRecord {
  label: string;
  savedAt: string;
  majorCount: number;
  totalCards: number;
  districtName: string;
  phase: GamePhase;
  state: SaveState;
}

export interface SaveSlotRecord {
  slotId: SaveSlotId;
  label: string;
  savedAt: string;
  majorCount: number;
  totalCards: number;
  districtName: string;
  phase: GamePhase;
  state: SaveState;
}

export interface SerializedSaveFile {
  format: 'toronno-trumping-save';
  schemaVersion: 1;
  exportedAt: string;
  label: string;
  summary: {
    majorCount: number;
    totalCards: number;
    districtName: string;
    phase: GamePhase;
  };
  state: SaveState;
}

const VALID_CARD_IDS = new Set<string>([...MAJOR_ARCANA, ...MINOR_ARCANA].map((c) => c.id));
const BOOK_BY_ID = new Map([...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...LEXICON_BOOKS, ...CINEMA_DIRECTOR_BOOKS].map((b) => [b.id, b]));
const ALL_BOOK_PURCHASE_SIGHS = [...BOOK_PURCHASE_SIGHS, ...EXTRA_BOOK_PURCHASE_SIGHS];
const PRODUCE_BY_ID = new Map([...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE].map((p) => [p.id, p]));
const TOMATO_PRODUCE_IDS = new Set(
  [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE].filter((p) => p.isTomato).map((p) => p.id)
);
const SECRET_QUEST_BY_BOOK_ID = new Map(SECRET_QUESTS.map((q) => [q.rewardBook.id, q]));
const SECRET_QUEST_GIVER_IDS = new Set<string>(SECRET_QUESTS.map((q) => q.giverNpcId));
const BILLIONAIRE_BOOK_BY_ID = new Map(BILLIONAIRE_RARE_BOOKS.map((b) => [b.id, b]));
const POULTRY_MISSION_BY_ID = new Map(
  [...POULTRY_SIDE_MISSIONS, ...EXTRA_POULTRY_MISSIONS].map((m) => [m.id, m])
);

const MUSICIAN_WAVE_1_IDS = new Set<string>([
  'wanderer_hairy_magg',
  'wanderer_neil_old',
  'wanderer_hurry'
]);

const MUSICIAN_WAVE_2_IDS = new Set<string>([
  'wanderer_glenn_ghoul',
  'wanderer_the_workds',
  'wanderer_workds'
]);

export const ANDY_RYAN_RECURRING_RENT_PER_ARCANA = 45;

/**
 * Purely cosmetic Toronno clock:
 * - Night phases (`title`, `exploring_night`, `tree_awakened`, `burning_finale`):
 *   loops endlessly 23:00 -> 23:59 -> 00:00 -> 00:59 -> 23:00 (120-minute cycle,
 *   advancing 1 cosmetic minute every 3 real seconds).
 * - Daylight phase (`modern_toronto`):
 *   gentle sunny afternoon clock looping 11:00 -> 13:00 (121-minute cycle).
 */
export function getCosmeticToronnoTime(elapsedSeconds: number, phase: GamePhase): string {
  const safeElapsed = Number.isFinite(elapsedSeconds) && elapsedSeconds > 0 ? elapsedSeconds : 0;
  const minuteOffset = Math.floor(safeElapsed / 3) % (phase === 'modern_toronto' ? 121 : 120);
  const startMinute = phase === 'modern_toronto' ? 11 * 60 : 23 * 60;
  const totalMinutes = (startMinute + minuteOffset) % (24 * 60);
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const mm = String(totalMinutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function hashStringDeterministic(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function isQualityTier(value: unknown): value is QualityTier {
  return value === 'low' || value === 'medium' || value === 'high';
}

function isBrowserEngineMode(value: unknown): value is BrowserEngineMode {
  return (
    value === 'auto' ||
    value === 'chromium' ||
    value === 'firefox' ||
    value === 'webkit' ||
    value === 'electron'
  );
}

function isGamePhase(value: unknown): value is GamePhase {
  return (
    value === 'title' ||
    value === 'exploring_night' ||
    value === 'tree_awakened' ||
    value === 'burning_finale' ||
    value === 'modern_toronto'
  );
}

function clampNonNegInt(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.floor(value));
}

function clampUnitFloat(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(1, value));
}

function sanitizeUniqueStrings(value: unknown, fallback: string[], allow?: Set<string>): string[] {
  if (!Array.isArray(value)) return [...fallback];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string' || item.length === 0) continue;
    if (allow && !allow.has(item)) continue;
    if (seen.has(item)) continue;
    seen.add(item);
    out.push(item);
  }
  return out;
}

function sanitizeNumberRecord(value: unknown, fallback: Record<string, number>, minVal = 0): Record<string, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ...fallback };
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === 'number' && Number.isFinite(v) && v >= minVal) {
      out[k] = Math.floor(v);
    }
  }
  return out;
}

function sanitizePatchFlags(
  value: unknown
): Record<string, boolean | number | string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const out: Record<string, boolean | number | string> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    else if (typeof v === 'string') out[k] = v.slice(0, 240);
  }
  return out;
}

/**
 * Ordered, idempotent save-schema migration pipeline.
 * Add new step entries here whenever a future patch introduces structural changes —
 * old saves from Build 1 onward will automatically upgrade without data loss.
 */
const SAVE_SCHEMA_MIGRATIONS: Array<{
  toVersion: number;
  migrate: (state: Record<string, unknown>) => Record<string, unknown>;
}> = [
  {
    toVersion: 2,
    migrate: (state) => {
      const prevBuild =
        typeof state.lastSavedAtBuild === 'number' && Number.isFinite(state.lastSavedAtBuild)
          ? state.lastSavedAtBuild
          : typeof state.schemaBuild === 'number' && Number.isFinite(state.schemaBuild)
            ? state.schemaBuild
            : 1;
      return {
        ...state,
        createdAtBuild:
          typeof state.createdAtBuild === 'number' && Number.isFinite(state.createdAtBuild)
            ? state.createdAtBuild
            : prevBuild,
        migratedFromBuild: prevBuild < BUILD_NUMBER ? prevBuild : state.migratedFromBuild,
        patchFlags: sanitizePatchFlags(state.patchFlags),
        saveSchemaVersion: 2
      };
    }
  }
];

export function migrateSavePayload(raw: Record<string, unknown>): Record<string, unknown> {
  let working: Record<string, unknown> = { ...raw };
  let curSchema =
    typeof working.saveSchemaVersion === 'number' && Number.isFinite(working.saveSchemaVersion)
      ? Math.max(1, Math.floor(working.saveSchemaVersion))
      : 1;

  for (const step of SAVE_SCHEMA_MIGRATIONS) {
    if (curSchema < step.toVersion) {
      working = step.migrate(working);
      curSchema = step.toVersion;
    }
  }
  working.saveSchemaVersion = Math.max(curSchema, SAVE_SCHEMA_VERSION);
  return working;
}

export function normalizeSaveState(parsed: unknown): SaveState | null {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  // Unwrap legacy or exported wrapper envelopes ({ state: ... }, { save: ... }, { data: ... })
  let candidate = parsed as Record<string, unknown>;
  if (
    candidate.version === undefined &&
    candidate.phase === undefined &&
    !Array.isArray(candidate.collectedCardIds)
  ) {
    const inner = candidate.state ?? candidate.save ?? candidate.data;
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      candidate = inner as Record<string, unknown>;
    }
  }
  const pCheck = candidate as Partial<SaveState>;
  // Forward & backward compatible: accept version >= 1, or legacy saves lacking version that carry phase/collectedCardIds/playerX
  const hasValidVersion =
    typeof pCheck.version === 'number' && Number.isFinite(pCheck.version) && pCheck.version >= 1;
  const looksLikeLegacySave =
    pCheck.version === undefined &&
    (typeof pCheck.phase === 'string' ||
      Array.isArray(pCheck.collectedCardIds) ||
      typeof pCheck.playerX === 'number' ||
      typeof pCheck.totalStepsInBlood === 'number');
  if (!hasValidVersion && !looksLikeLegacySave) return null;

  const defaults = createInitialSaveState();
  const migratedObj = migrateSavePayload(candidate);
  // Base-merge defaults underneath migratedObj so ANY brand-new field added in a future patch
  // automatically receives its safe default on old saves while preserving every existing & future key.
  const rawObj: Record<string, unknown> = { ...defaults, ...migratedObj };
  const p = rawObj as Partial<SaveState>;
  const rawSettingsObj =
    p.settings && typeof p.settings === 'object' && !Array.isArray(p.settings)
      ? (p.settings as Record<string, unknown>)
      : {};
  const rawSettings = rawSettingsObj as Partial<SaveState['settings']>;
  const lowPerf =
    typeof rawSettings.lowPerformanceMode === 'boolean'
      ? rawSettings.lowPerformanceMode
      : Boolean(defaults.settings.lowPerformanceMode);
  const fallbackTier: QualityTier = lowPerf ? 'low' : 'medium';
  const textureQuality: QualityTier = isQualityTier(rawSettings.textureQuality)
    ? rawSettings.textureQuality
    : fallbackTier;
  const detailQuality: QualityTier = isQualityTier(rawSettings.detailQuality)
    ? rawSettings.detailQuality
    : fallbackTier;
  const browserEngineMode: BrowserEngineMode = isBrowserEngineMode(rawSettings.browserEngineMode)
    ? rawSettings.browserEngineMode
    : 'auto';

  const rawX = typeof p.playerX === 'number' && Number.isFinite(p.playerX) ? p.playerX : defaults.playerX;
  const rawZ = typeof p.playerZ === 'number' && Number.isFinite(p.playerZ) ? p.playerZ : defaults.playerZ;
  const playerX = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, rawX));
  const playerZ = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.lakeStartZ - 3, rawZ));

  const currentBuildingId: BuildingId | null =
    typeof p.currentBuildingId === 'string' && getBuildingById(p.currentBuildingId)
      ? (p.currentBuildingId as BuildingId)
      : null;

  const collectedCardIds = sanitizeUniqueStrings(
    p.collectedCardIds,
    defaults.collectedCardIds,
    VALID_CARD_IDS
  );
  const collectedSet = new Set(collectedCardIds);

  const activeQuestCardId: string | null =
    p.activeQuestCardId === null
      ? null
      : typeof p.activeQuestCardId === 'string' &&
          VALID_CARD_IDS.has(p.activeQuestCardId) &&
          !collectedSet.has(p.activeQuestCardId)
        ? p.activeQuestCardId
        : defaults.activeQuestCardId && !collectedSet.has(defaults.activeQuestCardId)
          ? defaults.activeQuestCardId
          : null;

  const completedSecretQuestIds = sanitizeUniqueStrings(p.completedSecretQuestIds, []);
  const completedSecretSet = new Set(completedSecretQuestIds);
  const activeSecretQuestId =
    typeof p.activeSecretQuestId === 'string' &&
    getSecretQuestById(p.activeSecretQuestId) &&
    !completedSecretSet.has(p.activeSecretQuestId)
      ? p.activeSecretQuestId
      : null;
  const startedSecretQuestIds = sanitizeUniqueStrings(
    activeSecretQuestId ? [...(Array.isArray(p.startedSecretQuestIds) ? p.startedSecretQuestIds : []), activeSecretQuestId] : p.startedSecretQuestIds,
    []
  );
  const resolvedPhase: GamePhase = isGamePhase(p.phase) ? p.phase : defaults.phase;
  const resolvedEndingSeen = typeof p.endingSeen === 'boolean' ? p.endingSeen : defaults.endingSeen;
  const dillonStoreRented =
    typeof migratedObj.dillonStoreRented === 'boolean'
      ? migratedObj.dillonStoreRented
      : resolvedPhase === 'modern_toronto';

  // Preserve unknown future fields (and future settings keys) so forward/backward schema evolution never breaks saves.
  const rawSchemaBuild =
    typeof migratedObj.schemaBuild === 'number' && Number.isFinite(migratedObj.schemaBuild)
      ? Math.floor(migratedObj.schemaBuild)
      : null;
  const prevSavedBuild =
    typeof migratedObj.lastSavedAtBuild === 'number' && Number.isFinite(migratedObj.lastSavedAtBuild)
      ? Math.floor(migratedObj.lastSavedAtBuild)
      : rawSchemaBuild ?? BUILD_NUMBER;
  const normalizedBase = {
    ...rawObj,
    version: 1 as const,
    saveSchemaVersion:
      typeof p.saveSchemaVersion === 'number' && Number.isFinite(p.saveSchemaVersion)
        ? Math.max(SAVE_SCHEMA_VERSION, Math.floor(p.saveSchemaVersion))
        : SAVE_SCHEMA_VERSION,
    createdAtBuild:
      typeof p.createdAtBuild === 'number' && Number.isFinite(p.createdAtBuild)
        ? Math.floor(p.createdAtBuild)
        : prevSavedBuild,
    lastSavedAtBuild: Math.max(BUILD_NUMBER, prevSavedBuild),
    schemaBuild: rawSchemaBuild ?? BUILD_NUMBER,
    migratedFromBuild:
      typeof p.migratedFromBuild === 'number' && Number.isFinite(p.migratedFromBuild)
        ? Math.floor(p.migratedFromBuild)
        : prevSavedBuild < BUILD_NUMBER
          ? prevSavedBuild
          : undefined,
    patchFlags: sanitizePatchFlags(p.patchFlags),
    phase: resolvedPhase,
    playerX,
    playerZ,
    currentBuildingId: currentBuildingId==='ordo_templi_orientis' && !MAJOR_ARCANA.every(card=>collectedSet.has(card.id))
      ? null : currentBuildingId,
    collectedCardIds,
    activeQuestCardId,
    discoveredQuestCardIds: sanitizeUniqueStrings(
      p.discoveredQuestCardIds,
      defaults.discoveredQuestCardIds,
      VALID_CARD_IDS
    ),
    collectedWorldSpawnKeys: sanitizeUniqueStrings(p.collectedWorldSpawnKeys, defaults.collectedWorldSpawnKeys),
    inventory: sanitizeNumberRecord(p.inventory, defaults.inventory, 1),
    chickenCount: clampNonNegInt(p.chickenCount, defaults.chickenCount),
    dollars: clampNonNegInt(p.dollars, defaults.dollars),
    totalStepsInBlood: clampNonNegInt(p.totalStepsInBlood, defaults.totalStepsInBlood),
    unlockedCoalbucketIds: sanitizeUniqueStrings(p.unlockedCoalbucketIds, defaults.unlockedCoalbucketIds),
    readCoalbucketIds: sanitizeUniqueStrings(p.readCoalbucketIds, defaults.readCoalbucketIds),
    coalbucketRepliesChosen: sanitizeNumberRecord(p.coalbucketRepliesChosen, defaults.coalbucketRepliesChosen, 0),
    sweatshopShiftsLogged: clampNonNegInt(p.sweatshopShiftsLogged, defaults.sweatshopShiftsLogged),
    miraclesPerformed: sanitizeUniqueStrings(p.miraclesPerformed, defaults.miraclesPerformed),
    ownedBookIds: sanitizeUniqueStrings(p.ownedBookIds, defaults.ownedBookIds),
    ownedProduceIds: sanitizeUniqueStrings(p.ownedProduceIds, defaults.ownedProduceIds),
    gatheringVisits: clampNonNegInt(p.gatheringVisits,0),
    thelemaBeersDrunk: clampNonNegInt(p.thelemaBeersDrunk, defaults.thelemaBeersDrunk),
    bookstoresSighedAt: sanitizeUniqueStrings(p.bookstoresSighedAt, defaults.bookstoresSighedAt),
    candlesLitForImmaculateLady: clampNonNegInt(p.candlesLitForImmaculateLady, 0),
    immaculateLadyDevotionIdx: clampNonNegInt(p.immaculateLadyDevotionIdx, 0),
    hypnotistDoubtCount: clampNonNegInt(p.hypnotistDoubtCount, 0),
    organicNourishment:
      typeof p.organicNourishment === 'number' && Number.isFinite(p.organicNourishment)
        ? Math.max(0, Math.min(100, Math.round(p.organicNourishment)))
        : defaults.organicNourishment,
    spottedCats: Array.isArray(p.spottedCats)
      ? p.spottedCats
          .filter(
            (c): c is SpottedCatPhoto =>
              Boolean(c) &&
              typeof c === 'object' &&
              typeof c.catId === 'string' &&
              typeof c.name === 'string'
          )
          .map((c) => ({
            ...c,
            locationLabel: typeof c.locationLabel === 'string' ? c.locationLabel : 'Toronno Streets',
            caption: typeof c.caption === 'string' ? c.caption : 'Spotted along the crimson cobblestones.',
            fed: typeof c.fed === 'boolean' ? c.fed : false,
            spottedAt: typeof c.spottedAt === 'string' ? c.spottedAt : '3:33 AM'
          }))
          .slice(0, 40)
      : [],
    dreamBookstoreName:
      typeof p.dreamBookstoreName === 'string' && p.dreamBookstoreName.trim().length > 0
        ? p.dreamBookstoreName.trim().slice(0, 64)
        : defaults.dreamBookstoreName,
    dillonStoreRented,
    pirateRadioOn: typeof p.pirateRadioOn === 'boolean' ? p.pirateRadioOn : defaults.pirateRadioOn,
    answeredPayphoneIds: sanitizeUniqueStrings(p.answeredPayphoneIds, []),
    readMarginaliaIds: sanitizeUniqueStrings(p.readMarginaliaIds, []),
    activeSecretQuestId,
    startedSecretQuestIds,
    metSecretEntityIds: sanitizeUniqueStrings(p.metSecretEntityIds, []),
    completedSecretQuestIds,
    unlockedSecretBookIds: sanitizeUniqueStrings(p.unlockedSecretBookIds, []),
    trackedQuestKind: (() => {
      const rawKind =
        p.trackedQuestKind === 'card' || p.trackedQuestKind === 'secret' || p.trackedQuestKind === 'none'
          ? p.trackedQuestKind
          : null;
      if (rawKind === 'none') return 'none';
      if (rawKind === 'card' && activeQuestCardId) return 'card';
      if (rawKind === 'secret' && activeSecretQuestId) return 'secret';
      if (activeQuestCardId) return 'card';
      if (activeSecretQuestId) return 'secret';
      return 'none';
    })(),
    abandonedQuestCardIds: sanitizeUniqueStrings(p.abandonedQuestCardIds, [], VALID_CARD_IDS).filter(
      (id) => !collectedSet.has(id)
    ),
    abandonedSecretQuestIds: sanitizeUniqueStrings(p.abandonedSecretQuestIds, []).filter(
      (id) => Boolean(getSecretQuestById(id)) && !completedSecretSet.has(id)
    ),
    spokenNpcIds: sanitizeUniqueStrings(p.spokenNpcIds, []),
    billionaireCompletions: sanitizeNumberRecord(p.billionaireCompletions, {}, 0),
    billionaireCooldownUntil: sanitizeNumberRecord(p.billionaireCooldownUntil, {}, 0),
    andyRyanNegotiationAttempts: clampNonNegInt(p.andyRyanNegotiationAttempts, 0),
    rentDueCount: clampNonNegInt(p.rentDueCount, 0),
    lastRentThreatText:
      typeof p.lastRentThreatText === 'string' && p.lastRentThreatText.trim().length > 0
        ? p.lastRentThreatText.trim().slice(0, 320)
        : null,
    forceSpawnAllSecondaryNpcs:
      typeof p.forceSpawnAllSecondaryNpcs === 'boolean' ? p.forceSpawnAllSecondaryNpcs : false,
    deckCompleteScatterReady:
      typeof p.deckCompleteScatterReady === 'boolean'
        ? p.deckCompleteScatterReady
        : collectedCardIds.length >= 78 && !resolvedEndingSeen && resolvedPhase !== 'modern_toronto',
    rapFeudStep: Math.min(RAP_FEUD_COMPLETE_STEP, clampNonNegInt(p.rapFeudStep, 0)),
    completedNobleIds: sanitizeUniqueStrings(p.completedNobleIds, []),
    completedDirectorIds: sanitizeUniqueStrings(p.completedDirectorIds, []),
    cinemaVisitCount:
      typeof p.cinemaVisitCount === 'number' && Number.isFinite(p.cinemaVisitCount)
        ? Math.max(0, Math.floor(p.cinemaVisitCount))
        : 0,
    activeSaveSlotId:
      typeof p.activeSaveSlotId === 'string' && (SAVE_SLOT_IDS as readonly string[]).includes(p.activeSaveSlotId)
        ? (p.activeSaveSlotId as SaveSlotId)
        : undefined,
    esquireCarverCooldownUntil: clampNonNegInt(p.esquireCarverCooldownUntil, 0),
    myhatEncounterCount: clampNonNegInt(p.myhatEncounterCount, 0),
    myhatSpotId:
      typeof p.myhatSpotId === 'string' && MYHAT_SPAWN_SPOTS.some((sp) => sp.id === p.myhatSpotId)
        ? p.myhatSpotId
        : MYHAT_SPAWN_SPOTS[0].id,
    discoveredThoughtIds: sanitizeUniqueStrings(p.discoveredThoughtIds, []),
    equippedThoughtIds: sanitizeUniqueStrings(p.equippedThoughtIds, []).slice(0, MAX_EQUIPPED_THOUGHTS),
    thoughtStartSteps: sanitizeNumberRecord(p.thoughtStartSteps, {}, 0),
    internalizedThoughtIds: sanitizeUniqueStrings(p.internalizedThoughtIds, []),
    completedGambitIds: sanitizeUniqueStrings(p.completedGambitIds, []),
    seenMisadventureIds: sanitizeUniqueStrings(p.seenMisadventureIds, []),
    debugCitadelUnlocked: typeof p.debugCitadelUnlocked === 'boolean' ? p.debugCitadelUnlocked : false,
    exploredCells: sanitizeUniqueStrings(p.exploredCells, defaults.exploredCells ?? []),
    discoveredDistrictIds: sanitizeUniqueStrings(p.discoveredDistrictIds, defaults.discoveredDistrictIds ?? []),
    mapFogRevealed: typeof p.mapFogRevealed === 'boolean' ? p.mapFogRevealed : false,
    musingLog: Array.isArray(p.musingLog)
      ? p.musingLog
          .filter(
            (m): m is { text: string; district: string; at: string } =>
              Boolean(m) &&
              typeof m === 'object' &&
              typeof (m as { text?: unknown }).text === 'string' &&
              typeof (m as { district?: unknown }).district === 'string' &&
              typeof (m as { at?: unknown }).at === 'string'
          )
          .slice(-80)
      : [],
    tobleronnoMoodUntilMs: clampNonNegInt(p.tobleronnoMoodUntilMs, 0),
    tobleronnoBarsEaten: clampNonNegInt(p.tobleronnoBarsEaten, 0),
    treeAwakenedSeen: typeof p.treeAwakenedSeen === 'boolean' ? p.treeAwakenedSeen : defaults.treeAwakenedSeen,
    endingSeen: resolvedEndingSeen,
    settings: {
      ...rawSettingsObj,
      musicVolume: clampUnitFloat(rawSettings.musicVolume, defaults.settings.musicVolume),
      sfxVolume: clampUnitFloat(rawSettings.sfxVolume, defaults.settings.sfxVolume),
      muted: typeof rawSettings.muted === 'boolean' ? rawSettings.muted : defaults.settings.muted,
      lowPerformanceMode: lowPerf,
      textureQuality,
      detailQuality,
      browserEngineMode,
      removeChickenReferences:
        typeof rawSettings.removeChickenReferences === 'boolean'
          ? rawSettings.removeChickenReferences
          : false
    }
  };
  return normalizedBase as SaveState;
}

export type GameEvent =
  | { type: 'state_changed' }
  | { type: 'hunger_relieved' }
  | { type: 'winning_message'; text: string }
  | { type: 'item_collected'; item: CollectibleItem }
  | { type: 'card_unlocked'; card: TarotCard }
  | { type: 'disbar_new_message'; entry: CoalbucketEntry }
  | { type: 'tree_awakened' }
  | { type: 'deck_complete_scatter_ready' }
  | { type: 'full_deck_finale' }
  | { type: 'toast'; title: string; body: string; tone?: 'gold' | 'crimson' | 'info' };

type Listener = (event: GameEvent) => void;

export function createInitialSaveState(): SaveState {
  const defaultTier: QualityTier = 'high';
  return {
    version: 1,
    saveSchemaVersion: SAVE_SCHEMA_VERSION,
    createdAtBuild: BUILD_NUMBER,
    lastSavedAtBuild: BUILD_NUMBER,
    schemaBuild: BUILD_NUMBER,
    patchFlags: {},
    phase: 'title',
    playerX: PLAYER_START_POS.x,
    playerZ: PLAYER_START_POS.z,
    currentBuildingId: null,
    collectedCardIds: [],
    // Do NOT start with an active quest — Dillon discovers & picks up his first quest organically!
    activeQuestCardId: null,
    discoveredQuestCardIds: [],
    collectedWorldSpawnKeys: [],
    inventory: {},
    chickenCount: 0, // Nothing prefilled — Dillon gathers everything organically!
    dollars: 42, // Starting pocket money so Dillon can buy greens or a paperback right away without selling poultry first!
    totalStepsInBlood: 0,
    unlockedCoalbucketIds: [],
    readCoalbucketIds: [],
    coalbucketRepliesChosen: {},
    sweatshopShiftsLogged: 147, // Shifts Dillon constantly laments (we never see him actually working!)
    miraclesPerformed: [],
    ownedBookIds: [],
    ownedProduceIds: [],
    thelemaBeersDrunk: 0,
    gatheringVisits: 0,
    bookstoresSighedAt: [],
    candlesLitForImmaculateLady: 0,
    immaculateLadyDevotionIdx: 0,
    hypnotistDoubtCount: 0,
    organicNourishment: 68,
    spottedCats: [],
    dreamBookstoreName: "Dillon's Quiet Pages",
    dillonStoreRented: false,
    rentDueCount: 0,
    lastRentThreatText: null,
    forceSpawnAllSecondaryNpcs: false,
    deckCompleteScatterReady: false,
    rapFeudStep: 0,
    completedNobleIds: [],
    completedDirectorIds: [],
    cinemaVisitCount: 0,
    esquireCarverCooldownUntil: 0,
    myhatEncounterCount: 0,
    myhatSpotId: MYHAT_SPAWN_SPOTS[Math.floor(Math.random() * MYHAT_SPAWN_SPOTS.length)].id,
    discoveredThoughtIds: [],
    equippedThoughtIds: [],
    thoughtStartSteps: {},
    internalizedThoughtIds: [],
    completedGambitIds: [],
    seenMisadventureIds: [],
    pirateRadioOn: false,
    answeredPayphoneIds: [],
    readMarginaliaIds: [],
    activeSecretQuestId: null,
    startedSecretQuestIds: [],
    metSecretEntityIds: [],
    completedSecretQuestIds: [],
    unlockedSecretBookIds: [],
    exploredCells: [
      `${Math.floor(PLAYER_START_POS.x / 32)},${Math.floor(PLAYER_START_POS.z / 32)}`,
      `${Math.floor((PLAYER_START_POS.x + 32) / 32)},${Math.floor(PLAYER_START_POS.z / 32)}`,
      `${Math.floor((PLAYER_START_POS.x - 32) / 32)},${Math.floor(PLAYER_START_POS.z / 32)}`,
      `${Math.floor(PLAYER_START_POS.x / 32)},${Math.floor((PLAYER_START_POS.z + 32) / 32)}`,
      `${Math.floor(PLAYER_START_POS.x / 32)},${Math.floor((PLAYER_START_POS.z - 32) / 32)}`
    ],
    discoveredDistrictIds: [getDistrictAt(PLAYER_START_POS.x, PLAYER_START_POS.z).id],
    mapFogRevealed: false,
    treeAwakenedSeen: false,
    endingSeen: false,
    settings: {
      musicVolume: 0.30,
      sfxVolume: 0.68,
      muted: false,
      lowPerformanceMode: false,
      textureQuality: defaultTier,
      detailQuality: defaultTier,
      browserEngineMode: 'auto',
      removeChickenReferences: false
    }
  };
}

const GRAPHICS_KEY = 'toronno.graphics.v1';

export class GameStore {
  public shadowsEnabled = true;
  public worldReflections = false;
  public readonly visualExtras = { bloom:false, depthOfField:false, surfaceRelief:false };

  private setPresetEffects(enabled: boolean) {
    this.visualExtras.bloom = enabled;
    this.visualExtras.depthOfField = enabled;
    this.visualExtras.surfaceRelief = enabled;
  }

  // Keep the launch preset through slot loads until the player changes a control.
  private showcaseGraphics=false;
  public startHighGraphics(){
    this.showcaseGraphics=true;
    this.setPresetEffects(true);
    this.state.settings.textureQuality='high';
    this.state.settings.detailQuality='high';
    this.state.settings.lowPerformanceMode=false;
    this.shadowsEnabled = true;
    this.worldReflections = false;
  }

  private readGraphics() {
    if(this.showcaseGraphics){
      this.startHighGraphics();
      return;
    }
    try {
      const prefs = JSON.parse(localStorage.getItem(GRAPHICS_KEY) ?? 'null');
      if (!prefs) return;
      const settings = this.state.settings;
      if (isQualityTier(prefs.textureQuality)) settings.textureQuality = prefs.textureQuality;
      if (isQualityTier(prefs.detailQuality)) settings.detailQuality = prefs.detailQuality;
      if (typeof prefs.lowPerformanceMode === 'boolean') settings.lowPerformanceMode = prefs.lowPerformanceMode;
      if (isBrowserEngineMode(prefs.browserEngineMode)) settings.browserEngineMode = prefs.browserEngineMode;
      this.setPresetEffects(settings.textureQuality === 'high' && settings.detailQuality === 'high' &&
        !settings.lowPerformanceMode && prefs.bloom === true && prefs.depthOfField === true && prefs.surfaceRelief === true);
      if(typeof prefs.worldReflections==='boolean') this.worldReflections=prefs.worldReflections;
      if (typeof prefs.shadows === 'boolean') this.shadowsEnabled = prefs.shadows;
    } catch { /* Storage can be unavailable in private windows. */ }
  }

  private rememberGraphics() {
    if (this.storageMode === 'memory') return;
    this.showcaseGraphics=false;
    const {textureQuality, detailQuality, lowPerformanceMode, browserEngineMode} = this.state.settings;
    try {
      localStorage.setItem(GRAPHICS_KEY, JSON.stringify({
        textureQuality, detailQuality, lowPerformanceMode, browserEngineMode, shadows:this.shadowsEnabled,
        worldReflections:this.worldReflections, ...this.visualExtras
      }));
    } catch { /* Retain the current choices in memory. */ }
  }

  public setWorldReflections(enabled: boolean) {
    this.worldReflections = enabled;
    this.rememberGraphics();
    this.emit({type:'state_changed'});
  }

  public setShadows(enabled:boolean) {
    this.shadowsEnabled = enabled;
    this.rememberGraphics();
    this.emit({type:'state_changed'});
  }

  public state: SaveState;
  private listeners = new Set<Listener>();

  public readonly allCards: TarotCard[];
  public readonly majorCards: TarotCard[];
  public readonly minorCards: TarotCard[];
  public readonly cardMap: Map<string, TarotCard>;
  public readonly itemMap: Map<string, CollectibleItem>;
  public readonly npcMap: Map<string, NpcSpec>;
  public readonly coalbucketMap: Map<string, CoalbucketEntry>;

  constructor(initialState?: SaveState, private readonly storageMode: 'persistent' | 'memory' = 'persistent') {
    this.majorCards = [...MAJOR_ARCANA].sort((a, b) => (a.mainOrder ?? 99) - (b.mainOrder ?? 99));
    this.minorCards = [...MINOR_ARCANA];
    this.allCards = [...this.majorCards, ...this.minorCards];
    this.cardMap = new Map(this.allCards.map((c) => [c.id, c]));
    this.itemMap = new Map(COLLECTIBLES.map((i) => [i.id, i]));
    this.npcMap = new Map(NPCS.map((n) => [n.id, n]));
    this.coalbucketMap = new Map(COALBUCKET_ENTRIES.map((e) => [e.id, e]));

    if (this.storageMode === 'memory') {
      this.state = initialState ?? createInitialSaveState();
      return;
    }
    if (initialState) {
      this.state = initialState;
    } else {
      const saved = this.loadFromStorage();
      this.state = saved ? { ...saved, phase: 'title' } : createInitialSaveState();
    }
    this.readGraphics();
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(event: GameEvent): void {
    for (const l of this.listeners) l(event);
  }

  public saveToStorage(): void {
    if (this.storageMode === 'memory') return;
    try {
      if (typeof localStorage !== 'undefined') {
        const stamped: SaveState = {
          ...this.state,
          saveSchemaVersion: Math.max(SAVE_SCHEMA_VERSION, this.state.saveSchemaVersion ?? SAVE_SCHEMA_VERSION),
          createdAtBuild: this.state.createdAtBuild ?? BUILD_NUMBER,
          lastSavedAtBuild: BUILD_NUMBER,
          schemaBuild: BUILD_NUMBER
        };
        const payload = JSON.stringify(stamped);
        // Keep previous known-good save in rolling backup key before overwriting primary
        const prev = localStorage.getItem(SAVE_KEY);
        if (prev && prev.length > 20) {
          try {
            localStorage.setItem(SAVE_BACKUP_KEY, prev);
          } catch {
            // Ignore quota on backup write
          }
        }
        localStorage.setItem(SAVE_KEY, payload);
      }
    } catch {
      // Ignore storage quota / private mode issues
    }
  }

  public loadFromStorage(): SaveState | null {
    if (typeof localStorage === 'undefined') return null;
    for (const key of [SAVE_KEY, SAVE_BACKUP_KEY]) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const normalized = normalizeSaveState(JSON.parse(raw));
        if (normalized) return normalized;
      } catch {
        // Try backup key if primary save JSON was truncated or corrupted
      }
    }
    return null;
  }

  private readAllSlotRecords(): Partial<Record<SaveSlotId, SaveSlotRecord>> {
    if (typeof localStorage === 'undefined') return {};
    for (const key of [SAVE_SLOTS_KEY, SAVE_SLOTS_BACKUP_KEY]) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as Partial<Record<SaveSlotId, SaveSlotRecord>>;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
      } catch {
        // Try backup slot bank if primary JSON was corrupted
      }
    }
    return {};
  }

  private writeAllSlotRecords(records: Partial<Record<SaveSlotId, SaveSlotRecord>>): void {
    if (this.storageMode === 'memory') return;
    try {
      if (typeof localStorage !== 'undefined') {
        const payload = JSON.stringify(records);
        const prev = localStorage.getItem(SAVE_SLOTS_KEY);
        if (prev && prev.length > 2) {
          try {
            localStorage.setItem(SAVE_SLOTS_BACKUP_KEY, prev);
          } catch {
            // Ignore backup quota issues
          }
        }
        localStorage.setItem(SAVE_SLOTS_KEY, payload);
      }
    } catch {
      // Ignore storage quota / private mode issues
    }
  }

  public listSaveSlots(): { slotId: SaveSlotId; record: SaveSlotRecord | null }[] {
    const all = this.readAllSlotRecords();
    return SAVE_SLOT_IDS.map((slotId) => {
      const rec = all[slotId];
      if (!rec || !normalizeSaveState(rec.state)) {
        return { slotId, record: null };
      }
      return { slotId, record: rec };
    });
  }

  private resolveActivePhase(state: SaveState): GamePhase {
    if (state.phase === 'title' || (state.phase === 'burning_finale' && state.endingSeen)) {
      if (state.endingSeen) return 'modern_toronto';
      const majorCount = this.majorCards.filter((c) => state.collectedCardIds.includes(c.id)).length;
      return majorCount >= 22 || state.treeAwakenedSeen ? 'tree_awakened' : 'exploring_night';
    }
    return state.phase;
  }

  public saveToSlot(slotId: SaveSlotId, customLabel?: string): SaveSlotRecord {
    this.state.activeSaveSlotId = slotId;
    const clonedState = JSON.parse(JSON.stringify(this.state)) as SaveState;
    clonedState.phase = this.resolveActivePhase(clonedState);
    const districtName = clonedState.currentBuildingId
      ? (getBuildingById(clonedState.currentBuildingId)?.name ?? getDistrictAt(clonedState.playerX, clonedState.playerZ).name)
      : getDistrictAt(clonedState.playerX, clonedState.playerZ).name;
    const slotNum = SAVE_SLOT_IDS.indexOf(slotId) + 1;
    const record: SaveSlotRecord = {
      slotId,
      label: customLabel?.trim() || `Save Slot ${slotNum} — ${districtName}`,
      savedAt: new Date().toISOString(),
      majorCount: this.getMajorCollectedCount(),
      totalCards: this.getTotalCollectedCount(),
      districtName,
      phase: clonedState.phase,
      state: clonedState
    };
    const all = this.readAllSlotRecords();
    all[slotId] = record;
    this.writeAllSlotRecords(all);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return record;
  }

  public loadFromSlot(slotId: SaveSlotId): boolean {
    const all = this.readAllSlotRecords();
    const rec = all[slotId];
    if (!rec) return false;
    const normalized = normalizeSaveState(rec.state);
    if (!normalized) return false;
    this.state = normalized;
    this.readGraphics();
    this.state.activeSaveSlotId = slotId;
    this.state.phase = this.resolveActivePhase(this.state);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public deleteSaveSlot(slotId: SaveSlotId): boolean {
    const all = this.readAllSlotRecords();
    if (!all[slotId]) return false;
    delete all[slotId];
    this.writeAllSlotRecords(all);
    this.emit({ type: 'state_changed' });
    return true;
  }

  /**
   * Creates a dedicated automatic safety savegame right before crossing the irreversible
   * Lake Aleister dawn threshold so the player can always return to Eternal Night Toronno.
   */
  public savePreDawnSafetyBackup(): PreDawnBackupRecord {
    const clonedState = JSON.parse(JSON.stringify(this.state)) as SaveState;
    clonedState.endingSeen = false;
    clonedState.deckCompleteScatterReady = true;
    clonedState.phase = this.getMajorCollectedCount() >= 22 || clonedState.treeAwakenedSeen
      ? 'tree_awakened'
      : 'exploring_night';
    const districtName = 'Lake Aleister Pier';
    const record: PreDawnBackupRecord = {
      label: 'At the Water’s Edge (Lake Aleister Pier)',
      savedAt: new Date().toISOString(),
      majorCount: this.getMajorCollectedCount(),
      totalCards: this.getTotalCollectedCount(),
      districtName,
      phase: clonedState.phase,
      state: clonedState
    };
    if (this.storageMode === 'memory') return record;
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        localStorage.setItem(PRE_DAWN_SAVE_KEY, JSON.stringify(record));
      }
    } catch {
      // Ignore storage quota / private mode issues
    }
    return record;
  }

  public getPreDawnBackupSlot(): PreDawnBackupRecord | null {
    try {
      if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return null;
      }
      const raw = localStorage.getItem(PRE_DAWN_SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as PreDawnBackupRecord | null;
      if (!parsed || typeof parsed !== 'object' || !parsed.state) return null;
      if (!normalizeSaveState(parsed.state)) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  public loadPreDawnBackupSlot(): boolean {
    const rec = this.getPreDawnBackupSlot();
    if (!rec) return false;
    const normalized = normalizeSaveState(rec.state);
    if (!normalized) return false;
    this.state = normalized;
    this.readGraphics();
    this.state.endingSeen = false;
    this.state.phase = this.getMajorCollectedCount() >= 22 || this.state.treeAwakenedSeen
      ? 'tree_awakened'
      : 'exploring_night';
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public exportSaveToJson(label?: string): string {
    const clonedState = JSON.parse(JSON.stringify(this.state)) as SaveState;
    clonedState.phase = this.resolveActivePhase(clonedState);
    const districtName = clonedState.currentBuildingId
      ? (getBuildingById(clonedState.currentBuildingId)?.name ?? getDistrictAt(clonedState.playerX, clonedState.playerZ).name)
      : getDistrictAt(clonedState.playerX, clonedState.playerZ).name;
    const payload: SerializedSaveFile = {
      format: 'toronno-trumping-save',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      label: label?.trim() || `Toronno Trumping — ${districtName}`,
      summary: {
        majorCount: this.getMajorCollectedCount(),
        totalCards: this.getTotalCollectedCount(),
        districtName,
        phase: clonedState.phase
      },
      state: clonedState
    };
    return JSON.stringify(payload, null, 2);
  }

  public importSaveFromJson(jsonText: string): { ok: boolean; message: string; state?: SaveState } {
    try {
      const parsed = JSON.parse(jsonText) as unknown;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, message: 'Invalid save file: expected a JSON object.' };
      }
      const obj = parsed as Record<string, unknown>;
      let candidateState: unknown = parsed;
      if (obj.format === 'toronno-trumping-save') {
        if (obj.schemaVersion !== 1 || !obj.state || typeof obj.state !== 'object') {
          return { ok: false, message: 'Unsupported or incomplete Toronno save file schema.' };
        }
        candidateState = obj.state;
      }
      const normalized = normalizeSaveState(candidateState);
      if (!normalized) {
        return { ok: false, message: 'This JSON file is not a valid Toronno Trumping savegame.' };
      }
      this.state = normalized;
      this.readGraphics();
      this.state.phase = this.resolveActivePhase(this.state);
      this.saveToStorage();
      this.emit({ type: 'state_changed' });
      return {
        ok: true,
        message: `Loaded savegame (${this.getMajorCollectedCount()}/22 Major, ${this.getTotalCollectedCount()}/78 Total Arcana).`,
        state: this.state
      };
    } catch {
      return { ok: false, message: 'Could not read save file: malformed JSON.' };
    }
  }

  public hasSavedGame(): boolean {
    const anySlot = this.listSaveSlots().some((s) => s.record !== null);
    if (anySlot) return true;
    const saved = this.loadFromStorage();
    if (!saved) return false;
    return (
      saved.collectedCardIds.length > 0 ||
      saved.collectedWorldSpawnKeys.length > 0 ||
      saved.totalStepsInBlood > 0 ||
      saved.ownedBookIds.length > 0 ||
      saved.ownedProduceIds.length > 0 ||
      saved.chickenCount > 0 ||
      saved.dollars > 0 ||
      (saved.candlesLitForImmaculateLady ?? 0) > 0 ||
      saved.phase !== 'title'
    );
  }

  public loadSavedGame(): boolean {
    let saved = this.loadFromStorage();
    if (!saved) {
      // Fall back to the most recently saved valid slot so Continue never fails when slots exist
      const latestSlot = this.listSaveSlots()
        .map((s) => s.record)
        .filter((r): r is SaveSlotRecord => r !== null)
        .sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''))[0];
      if (!latestSlot) return false;
      saved = normalizeSaveState(latestSlot.state);
      if (!saved) return false;
    }
    this.state = saved;
    this.readGraphics();
    this.state.phase = this.resolveActivePhase(this.state);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public returnToMainMenu(): void {
    if (this.state.activeSaveSlotId && (SAVE_SLOT_IDS as readonly string[]).includes(this.state.activeSaveSlotId)) {
      const slotId = this.state.activeSaveSlotId as SaveSlotId;
      const cloned = JSON.parse(JSON.stringify(this.state)) as SaveState;
      cloned.phase = this.resolveActivePhase(cloned);
      const districtName = cloned.currentBuildingId
        ? (getBuildingById(cloned.currentBuildingId)?.name ?? getDistrictAt(cloned.playerX, cloned.playerZ).name)
        : getDistrictAt(cloned.playerX, cloned.playerZ).name;
      const slotNum = SAVE_SLOT_IDS.indexOf(slotId) + 1;
      const all = this.readAllSlotRecords();
      all[slotId] = {
        slotId,
        label: all[slotId]?.label || `Save Slot ${slotNum} — ${districtName}`,
        savedAt: new Date().toISOString(),
        majorCount: this.getMajorCollectedCount(),
        totalCards: this.getTotalCollectedCount(),
        districtName,
        phase: cloned.phase,
        state: cloned
      };
      this.writeAllSlotRecords(all);
    }
    this.saveToStorage();
    this.state.phase = 'title';
    this.emit({ type: 'state_changed' });
  }

  public hasMeaningfulProgress(state: SaveState = this.state): boolean {
    if (state.collectedCardIds.length > 0) return true;
    if ((state.spokenNpcIds ?? []).length > 0) return true;
    if (state.ownedBookIds.length > 0) return true;
    if ((state.musingLog ?? []).length > 1) return true;
    if (Math.hypot(state.playerX - PLAYER_START_POS.x, state.playerZ - PLAYER_START_POS.z) > 10) return true;
    return false;
  }

  /**
   * Preserves any existing unslotted progress before starting a fresh run, and reports whether
   * an empty save slot is free or all slots are occupied (with the oldest slot identified).
   */
  public getNewGameSlotPlan(): {
    emptySlotId: SaveSlotId | null;
    oldestSlotId: SaveSlotId;
    occupiedSlots: { slotId: SaveSlotId; record: SaveSlotRecord }[];
  } {
    // First, if there is meaningful stored progress not yet anchored to a slot, safely back it up into an empty slot!
    const existingRaw = this.readLatestStoredState();
    const candidate =
      this.hasMeaningfulProgress(this.state)
        ? this.state
        : existingRaw && this.hasMeaningfulProgress(existingRaw)
          ? existingRaw
          : null;
    if (candidate) {
      const all = this.readAllSlotRecords();
      const candidateSlot =
        candidate.activeSaveSlotId && (SAVE_SLOT_IDS as readonly string[]).includes(candidate.activeSaveSlotId)
          ? (candidate.activeSaveSlotId as SaveSlotId)
          : null;
      const targetBackupSlot: SaveSlotId | null =
        candidateSlot ?? SAVE_SLOT_IDS.find((id) => !all[id]) ?? null;
      if (targetBackupSlot && !all[targetBackupSlot]) {
        const prevState = this.state;
        this.state = candidate;
        this.state.activeSaveSlotId = targetBackupSlot;
        this.saveToSlot(targetBackupSlot);
        this.state = prevState;
      }
    }

    const slots = this.listSaveSlots();
    const empty = slots.find((s) => s.record === null);
    const occupied = slots
      .filter((s): s is { slotId: SaveSlotId; record: SaveSlotRecord } => s.record !== null)
      .sort((a, b) => Date.parse(a.record.savedAt) - Date.parse(b.record.savedAt));
    const oldestSlotId = occupied[0]?.slotId ?? SAVE_SLOT_IDS[0];
    return {
      emptySlotId: empty?.slotId ?? null,
      oldestSlotId,
      occupiedSlots: occupied
    };
  }

  private readLatestStoredState(): SaveState | null {
    for (const key of [SAVE_KEY, SAVE_BACKUP_KEY]) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const norm = normalizeSaveState(JSON.parse(raw));
        if (norm) return norm;
      } catch {
        // ignore corrupted storage
      }
    }
    return null;
  }

  public startNewGameInSlot(slotId?: SaveSlotId): SaveSlotId {
    const plan = this.getNewGameSlotPlan();
    const chosenSlot = slotId ?? plan.emptySlotId ?? plan.oldestSlotId;
    this.state = createInitialSaveState();
    this.readGraphics();
    this.state.phase = 'exploring_night';
    this.state.activeSaveSlotId = chosenSlot;
    this.saveToSlot(chosenSlot);
    return chosenSlot;
  }

  public resetGame(): void {
    this.state = createInitialSaveState();
    this.readGraphics();
    this.state.phase = 'exploring_night';
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public startGame(): void {
    this.state.phase = this.resolveActivePhase(this.state);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public setPhase(phase: GamePhase): void {
    this.state.phase = phase;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public setPlayerPosition(x: number, z: number): void {
    this.state.playerX = x;
    this.state.playerZ = z;
    this.markAreaExplored(x, z);
    const dist = getDistrictAt(x, z);
    this.markDistrictDiscovered(dist.id, dist.name);
  }

  private lastWardToastMs = 0;

  public markDistrictDiscovered(districtId: string, districtName?: string): boolean {
    if (!this.state.discoveredDistrictIds) {
      this.state.discoveredDistrictIds = [];
    }
    if (this.state.discoveredDistrictIds.includes(districtId)) return false;
    this.state.discoveredDistrictIds.push(districtId);
    const now = Date.now();
    // Keep ward announcements calm and unhurried: wait at least 32s between ward toasts
    // (and skip during the initial steps right after spawn) so borders never feel hectic.
    if (
      districtName &&
      this.state.phase !== 'title' &&
      this.state.totalStepsInBlood >= 12 &&
      now - this.lastWardToastMs >= 32000
    ) {
      this.lastWardToastMs = now;
      this.emit({
        type: 'toast',
        title: `New Ward Charted: ${districtName}`,
        body: `Toronno Cartography updated (${this.getExploredPercent()}% explored).`,
        tone: 'gold'
      });
    }
    return true;
  }

  public markAreaExplored(x: number, z: number): void {
    if (!this.state.exploredCells) {
      this.state.exploredCells = [];
    }
    const cx = Math.floor(x / 32);
    const cz = Math.floor(z / 32);
    const key = `${cx},${cz}`;
    if (!this.state.exploredCells.includes(key)) {
      this.state.exploredCells.push(key);
    }
  }

  public isPositionExplored(x: number, z: number): boolean {
    if (this.state.mapFogRevealed) return true;
    const dxCur = x - this.state.playerX;
    const dzCur = z - this.state.playerZ;
    if (dxCur * dxCur + dzCur * dzCur <= 54 * 54) return true;
    const cells = this.state.exploredCells;
    if (!cells || cells.length === 0) return false;
    for (let i = 0; i < cells.length; i++) {
      const sep = cells[i].indexOf(',');
      if (sep < 0) continue;
      const gx = Number(cells[i].slice(0, sep)) * 32 + 16;
      const gz = Number(cells[i].slice(sep + 1)) * 32 + 16;
      const dx = x - gx;
      const dz = z - gz;
      if (dx * dx + dz * dz <= 56 * 56) return true;
    }
    return false;
  }

  public toggleMapFogRevealed(): boolean {
    this.state.mapFogRevealed = !this.state.mapFogRevealed;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return Boolean(this.state.mapFogRevealed);
  }

  public getExploredPercent(): number {
    if (this.state.mapFogRevealed) return 100;
    const count = (this.state.exploredCells ?? []).length;
    return Math.min(100, Math.max(1, Math.round((count / 190) * 100)));
  }

  public recordWetStep(): void {
    this.state.totalStepsInBlood += 1;
    // Advance brewing Overcoat Thoughts in Dillon's Thought Cabinet!
    const equipped = this.state.equippedThoughtIds ?? [];
    if (equipped.length > 0) {
      const starts = this.state.thoughtStartSteps ?? {};
      const internalized = new Set(this.state.internalizedThoughtIds ?? []);
      const stillEquipped: string[] = [];
      let completedAny = false;
      for (const tid of equipped) {
        const spec = OVERCOAT_THOUGHT_BY_ID.get(tid as ThoughtId);
        if (!spec || internalized.has(tid)) continue;
        const startStep = starts[tid] ?? this.state.totalStepsInBlood;
        if (this.state.totalStepsInBlood - startStep >= spec.stepsRequired) {
          internalized.add(tid);
          completedAny = true;
          this.emit({
            type: 'toast',
            title: `🧠 Thought Internalized: ${spec.title}`,
            body: spec.effectSummary,
            tone: 'gold'
          });
        } else {
          stillEquipped.push(tid);
        }
      }
      if (completedAny) {
        this.state.equippedThoughtIds = stillEquipped;
        this.state.internalizedThoughtIds = Array.from(internalized);
        this.saveToStorage();
        this.emit({ type: 'state_changed' });
      }
    }
    // Gently wind down organic produce nourishment as Dillon walks (zero-fail, only slows boots & increases sweatshop laments)
    if (this.state.totalStepsInBlood % 12 === 0) {
      const cur = this.state.organicNourishment ?? 68;
      if (cur > 0) {
        this.state.organicNourishment = Math.max(0, cur - 1);
      }
    }
    if (this.state.totalStepsInBlood === 48) {
      this.emit({
        type: 'toast',
        title: 'Phone Buzzed',
        body: 'Your phone is now ready in the bottom bar. Check Disbar when you want to read messages.',
        tone: 'info'
      });
      this.emit({ type: 'state_changed' });
    } else if (this.state.totalStepsInBlood === 12) {
      this.emit({ type: 'state_changed' });
    }
  }

  public getOrganicNourishment(): number {
    return Math.max(0, Math.min(100, Math.round(this.state.organicNourishment ?? 68)));
  }

  public newspaperAvailable(now = Date.now()): boolean {
    return !(Number(this.state.patchFlags?.nextIssueAt) > now);
  }

  public coffeeBoost(now = Date.now()): number {
    const remaining = Number(this.state.patchFlags?.coffeeUntil ?? 0) - now;
    return remaining > 60000 ? 0.25 : remaining > 0 ? 0.10 : 0;
  }

  public buyMushroomCoffee(): boolean {
    if (this.state.dollars < 5 || this.coffeeBoost()) return false;
    this.state.dollars -= 5;
    const flags = this.state.patchFlags ??= {};
    flags.coffeeUntil = Date.now() + 90000;
    flags.coffeeCups = (Number(flags.coffeeCups) || 0) + 1;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public getWalkSpeedMultiplier(): number {
    // Energy adjusts pace only. Every destination is still reachable at zero.
    const base = Math.min(1, (32 + this.getOrganicNourishment()) / 80);
    return base * (1 + this.coffeeBoost());
  }

  public isHungryForProduce(): boolean {
    return this.getOrganicNourishment() < 48;
  }

  public isVeryHungry(): boolean {
    return this.getOrganicNourishment() < 25;
  }

  public eatGranola(): void {
    const before = this.getOrganicNourishment();
    this.restoreNourishment(5);
    this.saveToStorage();
    this.emit({type:'state_changed'});
    this.emit({type:'toast', title:'Granola bar', body:'+' + (this.getOrganicNourishment()-before) + '% energy', tone:'gold'});
  }

  private restoreNourishment(points: number): void {
    const hungry = this.isHungryForProduce();
    this.state.organicNourishment = Math.min(100, this.getOrganicNourishment() + points);
    if (hungry && !this.isHungryForProduce()) this.emit({ type: 'hunger_relieved' });
  }

  public getMoodLabel(): string {
    if (this.isTobleronnoMoodActive()) return 'Tobleronno Bliss';
    const n = this.getOrganicNourishment();
    if (n >= 75) return 'Well-Fed & Calm';
    if (n >= 48) return 'Steady Stride';
    if (n >= 25) return 'Low on Greens';
    return 'Hungry & Slower';
  }

  public setDreamBookstoreName(name: string): void {
    const clean = name.trim().slice(0, 64);
    if (!clean) return;
    this.state.dreamBookstoreName = clean;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public togglePirateRadio(): boolean {
    this.state.pirateRadioOn = !this.state.pirateRadioOn;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return Boolean(this.state.pirateRadioOn);
  }

  public markPayphoneAnswered(spotId: string): void {
    const list = this.state.answeredPayphoneIds ?? [];
    if (!list.includes(spotId)) {
      this.state.answeredPayphoneIds = [...list, spotId];
      this.saveToStorage();
      this.emit({ type: 'state_changed' });
    }
  }

  public markMarginaliaRead(id: string): void {
    const list = this.state.readMarginaliaIds ?? [];
    if (!list.includes(id)) {
      this.state.readMarginaliaIds = [...list, id];
      this.saveToStorage();
      this.emit({ type: 'state_changed' });
    }
  }

  public collectDillonSelfBook(bookId: string): boolean {
    if (this.state.ownedBookIds.includes(bookId)) return false;
    this.state.ownedBookIds.push(bookId);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public recordMusing(text: string, district: string, cosmeticTime?: string): void {
    const clean = text.trim();
    if (!clean) return;
    const list = this.state.musingLog ? [...this.state.musingLog] : [];
    const at =
      cosmeticTime && cosmeticTime.trim().length > 0
        ? cosmeticTime.trim()
        : getCosmeticToronnoTime(Math.max(0, this.state.totalStepsInBlood * 3), this.state.phase);
    list.push({ text: clean, district, at });
    if (list.length > 80) list.splice(0, list.length - 80);
    this.state.musingLog = list;
    this.saveToStorage();
  }

  public getRecentMusings(limit = 80): DillonMusingEntry[] {
    const list = this.state.musingLog ?? [];
    if (limit <= 0) return [];
    return list.slice(-limit);
  }

  /**
   * Dynamic Landlord Andy Ryan store rent:
   * - Before renting:
   *   - < 3 cards: always slightly more than Dillon can currently afford (min $115, rounded up to $5)
   *   - 3 cards: just above Dillon's wallet (+10, min $105, rounded up to $5)
   *   - 4–55 cards: settles to an attainable price near his wallet ($95..$135)
   * - Late-game caps apply to the entire bill, including accumulated arrears.
   *   A complete deck always qualifies, even with an empty wallet.
   */
  public getCurrentStoreRent(): number {
    const hasAtlasDiscount = (this.state.internalizedThoughtIds ?? []).includes('thought_atlas_shrugged_resistance');
    const discount = hasAtlasDiscount ? 10 : 0;
    const cards = this.getTotalCollectedCount();
    const wallet = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;
    if (cards >= 78) return Math.min(1, wallet);
    if (cards >= 72) return 5;
    if (cards >= 66) return 10;
    if (cards >= 56) return 25;
    if (this.state.dillonStoreRented) {
      const due = Math.max(1, Math.floor(this.state.rentDueCount ?? 0));
      return Math.max(25, ANDY_RYAN_RECURRING_RENT_PER_ARCANA * due - discount);
    }
    if (cards < 3) {
      return Math.max(115, Math.ceil((wallet + 35) / 5) * 5);
    }
    if (cards === 3) {
      return Math.max(105, Math.ceil((wallet + 10) / 5) * 5);
    }
    return Math.max(95, Math.min(135, Math.floor(Math.max(95, wallet - 5) / 5) * 5));
  }

  public payDillonStoreRent(amount?: number): { ok: boolean; message: string } {
    const cash = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;

    if (this.state.dillonStoreRented) {
      const dueCount = Math.max(0, Math.floor(this.state.rentDueCount ?? 0));
      if (dueCount <= 0) {
        return { ok: true, message: 'You are paid up with Andy Ryan for now. The brass key is yours!' };
      }
      const dueCost =
        typeof amount === 'number' && Number.isFinite(amount) && amount > 0
          ? Math.floor(amount)
          : this.getCurrentStoreRent();
      if (cash < dueCost) {
        return {
          ok: false,
          message: `Andy Ryan slams his clipboard: "You owe $${dueCost} CAD (${dueCount} Arcana rent installment${dueCount === 1 ? '' : 's'}) and you only brought $${cash}! Pay up or I am lighting the black candles to resurrect Ayn Rand!"`
        };
      }
      this.state.dollars = cash - dueCost;
      this.state.rentDueCount = 0;
      this.state.lastRentThreatText = null;
      this.saveToStorage();
      this.emit({
        type: 'toast',
        title: `📜 Back Rent Paid ($${dueCost} CAD)`,
        body: 'Andy Ryan grumbles, pockets the cash, and puts away his Ayn Rand resurrection candles—for now.',
        tone: 'gold'
      });
      this.emit({ type: 'state_changed' });
      return {
        ok: true,
        message: `Andy Ryan snatches the $${dueCost} CAD, stamps your receipt "PAID — NO SECOND-HANDER CREDITS", and mutters that Ayn Rand can stay buried until your next Arcana.`
      };
    }

    const rentCost =
      typeof amount === 'number' && Number.isFinite(amount) && amount > 0
        ? Math.floor(amount)
        : this.getCurrentStoreRent();
    if (cash < rentCost) {
      return {
        ok: false,
        message: `Andy Ryan scowls: "You only have $${cash}! Rent is $${rentCost} in cold hard cash—no handouts, no payment plans!"`
      };
    }
    this.state.dollars = cash - rentCost;
    this.state.dillonStoreRented = true;
    this.state.rentDueCount = 0;
    this.state.lastRentThreatText = null;
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `🔑 Storefront Leased: ${this.state.dreamBookstoreName || "Dillon's Quiet Pages"}`,
      body: `Paid $${rentCost} initial rent to Andy Ryan. You can now enter your own bookshop on Spad-Aina anytime!`,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message: `Paid $${rentCost} initial rent! Andy Ryan tosses you the brass key with a disgusted grunt. The storefront is officially yours to enter!`
    };
  }

  public payForAstralUber(costCad: number, destinationLabel: string): { ok: boolean; message: string } {
    const fare = Number.isFinite(costCad) ? Math.max(0, Math.floor(costCad)) : 0;
    const cash = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;
    const dest = destinationLabel.trim() || 'Toronno';
    if (fare > 0 && cash < fare) {
      return {
        ok: false,
        message: `AstralÜber fare to ${dest} is $${fare} CAD, but you only have $${cash} CAD.`
      };
    }
    this.state.dollars = cash - fare;
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `🚗 AstralÜber Ride: ${dest}`,
      body:
        fare > 0
          ? `Paid $${fare} CAD ($${this.state.dollars} CAD remaining).`
          : `Complimentary astral ride to ${dest}.`,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message:
        fare > 0
          ? `AstralÜber whisked you to ${dest} for $${fare} CAD.`
          : `AstralÜber whisked you to ${dest}.`
    };
  }

  public isSecondaryWandererUnlocked(_wandererId: string): boolean {
    // All NPCs launch directly from the start so Toronno feels lively across every ward.
    return true;
  }

  public setForceSpawnAllSecondaryNpcs(enabled: boolean): void {
    this.state.forceSpawnAllSecondaryNpcs = Boolean(enabled);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public spotCatOnFinstergram(catId: string, name: string, locationLabel: string, caption: string): SpottedCatPhoto {
    const existing = (this.state.spottedCats ?? []).find((c) => c.catId === catId);
    const photo: SpottedCatPhoto = {
      catId,
      name: name.trim().slice(0, 32) || 'Midnight',
      locationLabel,
      caption,
      spottedAt: new Date().toISOString(),
      fed: existing?.fed ?? false
    };
    const rest = (this.state.spottedCats ?? []).filter((c) => c.catId !== catId);
    this.state.spottedCats = [photo, ...rest].slice(0, 40);
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: 'Posted to FinsterGram',
      body: `Snapped ${photo.name} near ${locationLabel}.`,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return photo;
  }

  public feedSpottedCat(catId: string, name: string, locationLabel: string, thankNote: string): { ok: boolean; message: string; bonusDollars: number } {
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    if (curChicken < 1) {
      return {
        ok: false,
        message: 'No poultry scraps in your pocket right now. You still give the cat a quiet scratch behind the ears.',
        bonusDollars: 0
      };
    }
    this.state.chickenCount = curChicken - 1;
    const bonusDollars = 8;
    this.state.dollars = (this.state.dollars ?? 0) + bonusDollars;
    const existing = (this.state.spottedCats ?? []).find((c) => c.catId === catId);
    if (existing) {
      existing.fed = true;
    } else {
      this.state.spottedCats = [
        {
          catId,
          name,
          locationLabel,
          caption: thankNote,
          spottedAt: new Date().toISOString(),
          fed: true
        },
        ...(this.state.spottedCats ?? [])
      ].slice(0, 40);
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message: `${thankNote} The cat nudges a shiny $${bonusDollars} antique coin toward your boot.`,
      bonusDollars
    };
  }

  public debugSetNourishment(value: number): void {
    this.state.organicNourishment = Math.max(0, Math.min(100, Math.round(value)));
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public enterBuilding(buildingId: BuildingId, preview=false): void {
    if (buildingId === 'ordo_templi_orientis' && !preview && this.getMajorCollectedCount() < 22) return;
    this.state.currentBuildingId = buildingId;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public receiveVisitBook(id:string) {
    if (!GIFT_BOOKS.some(b=>b.id===id) || this.state.ownedBookIds.includes(id)) return false;
    this.state.ownedBookIds.push(id);
    this.saveToStorage();
    return true;
  }

  public nextVisitEvent(now:number): string | undefined {
    const f=this.state.patchFlags;
    if(!f || this.state.currentBuildingId || this.state.phase==='title' || now<Number(f.visitQuietUntil || 0))return;
    if(Number(f.caveContactAt)>0 && now>=Number(f.caveContactAt)){
      f.caveContactAt=0;
      f.caveContacted=true;
      f.visitQuietUntil=now+20000;
      this.saveToStorage();
      return 'cave-message';
    }
    for(const id of Object.keys(reflections) as (keyof typeof reflections)[]){
      const due=Number(f[id+'Due']);
      if(!(due>0 && now>=due))continue;
      const i=Number(f[id+'Line'])||0;
      f[id+'Line']=(i+1)%3;
      f[id+'Due']=i===2?0:now+(i===0?125000:105000);
      f.visitQuietUntil=now+20000;
      this.saveToStorage();
      return reflections[id][i];
    }
  }

  public exitBuilding(): void {
    const room=this.state.currentBuildingId;
    if(room && Object.hasOwn(reflections,room)){
      const f=this.state.patchFlags ??= {};
      if(room==='guitar_kennel' && f.phelanMet) f.phelanLeft=true;
      if(!f[room+'Due']) f[room+'Due']=Date.now()+6500;
      if(room==='coalbucket_cave' && !f.caveContactAt && !f.caveContacted) f.caveContactAt=Date.now()+175000;
    }
    if(this.state.currentBuildingId==='thelema_lodge') this.state.gatheringVisits++;
    this.state.currentBuildingId = null;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public getCollectedSet(): Set<string> {
    return new Set(this.state.collectedCardIds);
  }

  public getMajorCollectedCount(): number {
    return this.majorCards.filter((c) => this.state.collectedCardIds.includes(c.id)).length;
  }

  public getMinorCollectedCount(): number {
    return this.minorCards.filter((c) => this.state.collectedCardIds.includes(c.id)).length;
  }

  public getTotalCollectedCount(): number {
    return this.getMajorCollectedCount() + this.getMinorCollectedCount();
  }

  public getNextMajorArcana(): TarotCard | null {
    for (const c of this.majorCards) {
      if (!this.state.collectedCardIds.includes(c.id)) return c;
    }
    return null;
  }

  public isMajorUnlockedForQuest(card: TarotCard): boolean {
    if (card.kind !== 'major') return true;
    const next = this.getNextMajorArcana();
    return next !== null && next.id === card.id;
  }

  /**
   * The Citadel (home of Atu I: The Magus) remains sealed until Dillon reaches Arcana #1
   * on the strict XXI -> 0 ascent (i.e. all 20 lower Trumps XXI..II bound), or after awakening/daytime.
   */
  public isCitadelUnlocked(): boolean {
    if (this.state.debugCitadelUnlocked) return true;
    if (
      this.state.phase === 'modern_toronto' ||
      this.state.phase === 'tree_awakened' ||
      this.state.treeAwakenedSeen ||
      this.state.endingSeen
    ) {
      return true;
    }
    if (this.state.collectedCardIds.includes('major_1')) return true;
    const next = this.getNextMajorArcana();
    return next === null || next.number <= 1;
  }

  public unlockCitadelDebug(): void {
    this.state.debugCitadelUnlocked = true;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  /**
   * Smart progressive reveal gates: keep Tarot Deck & Tree of Qabalah hidden until earned!
   * - Grimoire / Tarot Deck awakens after claiming the 1st card
   * - Tree of Qabalah awakens once Dillon has bound >= 2 Major Arcana (or >= 3 total cards)
   * - Minor Arcana tab awakens once Dillon claims a Minor Arcana (or >= 3 Major Arcana)
   * - Unified System (0 = 2) awakens once Dillon has bound >= 5 cards
   */
  public isGrimoireRevealed(): boolean {
    return this.state.collectedCardIds.length >= 1;
  }

  public isTreeOfQabalahRevealed(): boolean {
    return this.getMajorCollectedCount() >= 2 || this.state.collectedCardIds.length >= 3;
  }

  public isMinorArcanaTabRevealed(): boolean {
    return this.getMinorCollectedCount() >= 1 || this.getMajorCollectedCount() >= 3;
  }

  public isUnifiedSystemRevealed(): boolean {
    return this.state.collectedCardIds.length >= 5 || this.state.treeAwakenedSeen;
  }

  public getCurrentMajorStepDestination(): {
    card: TarotCard;
    keeperName: string;
    locationName: string;
    stepNumber: number;
  } | null {
    const next = this.getNextMajorArcana();
    if (!next) return null;
    const keeper = this.npcMap.get(next.quest.giverNpcId);
    const bld = next.quest.locationType === 'building' ? getBuildingById(next.quest.locationId) : null;
    const locationName = bld ? bld.name : getDistrictAt(next.quest.x, next.quest.z).name;
    return {
      card: next,
      keeperName: keeper?.name ?? 'the next keeper',
      locationName,
      stepNumber: next.mainOrder ?? 1
    };
  }

  public getCardsForNpc(npcId: string): TarotCard[] {
    return this.allCards.filter((c) => c.quest.giverNpcId === npcId);
  }

  public getMinorCardsBySephirah(sephirah: SephirahId): TarotCard[] {
    return this.minorCards.filter((c) => c.sephirah === sephirah);
  }

  public getPlayerAspects(): Record<OccultAspect, number> {
    const totals: Record<OccultAspect, number> = {
      will: 0,
      fluid: 0,
      fascination: 0,
      matter: 0,
      silence: 0
    };

    // Contributions from unique collectibles owned
    for (const [itemId, count] of Object.entries(this.state.inventory)) {
      if (count <= 0) continue;
      const item = this.itemMap.get(itemId);
      if (!item) continue;
      for (const [asp, val] of Object.entries(item.aspects) as [OccultAspect, number][]) {
        totals[asp] += val;
      }
    }

    // Chicken prima-materia baseline bonus (every 3 unfeathered chicken pieces grants +1 Matter, up to +3)
    const safeChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, this.state.chickenCount) : 0;
    totals.matter += Math.min(3, Math.floor(safeChicken / 3));

    // Contributions from collected Major & Minor Arcana
    let wandMinors = 0;
    let cupMinors = 0;
    let swordMinors = 0;
    let diskMinors = 0;
    for (const cid of this.state.collectedCardIds) {
      const card = this.cardMap.get(cid);
      if (!card) continue;
      if (card.kind === 'major') {
        totals[card.primaryAspect] += 1;
      } else {
        if (card.suit === 'wands') wandMinors++;
        else if (card.suit === 'cups') cupMinors++;
        else if (card.suit === 'swords') swordMinors++;
        else if (card.suit === 'disks') diskMinors++;
      }
    }
    totals.will += Math.floor(wandMinors / 2);
    totals.fluid += Math.floor(cupMinors / 2);
    totals.fascination += Math.floor(swordMinors / 2);
    totals.matter += Math.floor(diskMinors / 2);

    // Contributions from invented edgy books (semiotics, religion, mysticism)
    for (const bookId of this.state.ownedBookIds ?? []) {
      const book = BOOK_BY_ID.get(bookId);
      if (!book) continue;
      for (const [asp, val] of Object.entries(book.aspects) as [OccultAspect, number][]) {
        totals[asp] += val;
      }
    }

    // Contributions from Secret Quest, Rap Feud, Noble & Billionaire super-rare mystical books
    for (const sBookId of this.state.unlockedSecretBookIds ?? []) {
      const sq = SECRET_QUEST_BY_BOOK_ID.get(sBookId);
      const bBook = sq
        ? sq.rewardBook
        : sBookId === RAP_FEUD_BOOK_ID
          ? RAP_FEUD_BOOK
          : sBookId === BARRON_OBORMA_BOOK_ID
            ? BARRON_OBORMA_BOOK
            : (getBillionaireBookById(sBookId) ?? BILLIONAIRE_BOOK_BY_ID.get(sBookId));
      if (!bBook) continue;
      for (const [asp, val] of Object.entries(bBook.aspectBonus) as [OccultAspect, number][]) {
        totals[asp] += val;
      }
    }

    // Contributions from outrageously overpriced organic produce
    for (const prodId of this.state.ownedProduceIds ?? []) {
      const prod = PRODUCE_BY_ID.get(prodId);
      if (!prod) continue;
      for (const [asp, val] of Object.entries(prod.aspects) as [OccultAspect, number][]) {
        totals[asp] += val;
      }
    }

    // Permanent bonus resonance from performed sanctuary miracles across Toronno's 14 buildings
    for (const bid of this.state.miraclesPerformed ?? []) {
      const b = getBuildingById(bid);
      if (b?.miracleBonus) {
        totals[b.miracleBonus] += 1;
      }
    }

    // Permanent resonance from Internalized Overcoat Thoughts (Thought Cabinet)
    for (const tid of this.state.internalizedThoughtIds ?? []) {
      const th = OVERCOAT_THOUGHT_BY_ID.get(tid as ThoughtId);
      if (!th) continue;
      for (const [asp, val] of Object.entries(th.aspectBonus) as [OccultAspect, number][]) {
        totals[asp] += val;
      }
    }

    // Building miracle sanctuary bonus if inside a blessed interior
    if (this.state.currentBuildingId) {
      const b = getBuildingById(this.state.currentBuildingId);
      if (b?.miracleBonus) {
        totals[b.miracleBonus] += 1;
      }
    }

    return totals;
  }

  public collectWorldItem(spawnKey: string, itemId: string): CollectibleItem | null {
    if (this.state.collectedWorldSpawnKeys.includes(spawnKey)) return null;
    const item = this.itemMap.get(itemId);
    if (!item) return null;

    this.state.collectedWorldSpawnKeys.push(spawnKey);
    this.state.inventory[itemId] = (this.state.inventory[itemId] ?? 0) + 1;
    if (item.category === 'chicken') {
      this.state.chickenCount += 1;
    }

    this.saveToStorage();
    this.emit({ type: 'item_collected', item });
    this.emit({ type: 'state_changed' });
    return item;
  }

  public buyShopItem(itemId: string): { ok: boolean; message: string } {
    const item = this.itemMap.get(itemId);
    // Dillon NEVER buys poultry — only picks it up on the street or earns it via errands!
    if (!item || !item.isShopItem || item.category === 'chicken') {
      return { ok: false, message: 'Not available for barter.' };
    }
    if ((this.state.inventory[itemId] ?? 0) > 0) {
      return { ok: false, message: `You already carry ${item.name} in your shroud.` };
    }
    const price = Math.max(1, Math.floor(item.chickenPrice ?? 1));
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    if (curChicken < price) {
      return {
        ok: false,
        message: `Requires ${price} unfeathered chicken piece${price > 1 ? 's' : ''}. You have ${curChicken}.`
      };
    }
    this.state.chickenCount = curChicken - price;
    this.state.inventory[itemId] = (this.state.inventory[itemId] ?? 0) + 1;
    this.saveToStorage();
    this.emit({ type: 'item_collected', item });
    this.emit({ type: 'state_changed' });
    return { ok: true, message: `Acquired ${item.name} for ${price} chicken offering${price > 1 ? 's' : ''}!` };
  }

  public sellPoultryForCash(count = 1): { ok: boolean; earned: number; message: string } {
    if (!Number.isFinite(count) || count <= 0 || !Number.isInteger(count)) {
      return { ok: false, earned: 0, message: 'Invalid poultry amount.' };
    }
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    if (curChicken < count) {
      return { ok: false, earned: 0, message: 'No unfeathered poultry in your shroud right now.' };
    }
    const perPiece = (this.state.internalizedThoughtIds ?? []).includes('thought_garment_dialectic') ? 18 : 14;
    const earned = count * perPiece;
    const curDollars = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;
    this.state.chickenCount = curChicken - count;
    this.state.dollars = curDollars + earned;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      earned,
      message: `Sold ${count} unfeathered poultry piece${count > 1 ? 's' : ''} for $${earned} CAD. Almost enough for a paperback—or half a jar of activated almonds.`
    };
  }

  public buyEdgyBook(
    bookId: string,
    paymentMode: 'auto' | 'cash' | 'barter' = 'auto'
  ): { ok: boolean; message: string; sigh?: string } {
    const book = BOOK_BY_ID.get(bookId);
    if (!book) return { ok: false, message: 'Book out of print.' };
    if (this.state.ownedBookIds.includes(bookId)) return { ok: false, message: 'Already in Dillon’s stack.' };
    const econProgress = computeEconomyProgress(this.state);
    const dyn = getDynamicBookPrice(book.dollarDisplay, book.chickenPrice, econProgress);
    const dollarCost = dyn.dollarCost;
    const chickenCost = dyn.chickenCost;
    const curDollars = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;

    if (paymentMode === 'barter') {
      if (curChicken < chickenCost) {
        return {
          ok: false,
          message: `Barter requires 🍗 ${chickenCost} poultry. You currently have 🍗 ${curChicken}.`
        };
      }
      this.state.chickenCount = curChicken - chickenCost;
    } else if (paymentMode === 'cash') {
      if (curDollars < dollarCost) {
        return {
          ok: false,
          message: `Costs ${dyn.dollarDisplay} under ${dyn.tierLabel}. You currently have $${curDollars}.`
        };
      }
      this.state.dollars = curDollars - dollarCost;
    } else if (curDollars >= dollarCost) {
      this.state.dollars = curDollars - dollarCost;
    } else if (curChicken >= chickenCost) {
      this.state.chickenCount = curChicken - chickenCost;
    } else {
      return {
        ok: false,
        message: `Costs ${dyn.dollarDisplay} (or 🍗 ${chickenCost} poultry) under ${dyn.tierLabel}. You have $${curDollars} and 🍗 ${curChicken}. Try a Midnight Poultry Errand or sell poultry.`
      };
    }
    this.state.ownedBookIds.push(bookId);
    const sigh = ALL_BOOK_PURCHASE_SIGHS[(this.state.ownedBookIds.length - 1) % ALL_BOOK_PURCHASE_SIGHS.length];
    this.saveToStorage();
    this.emit({ type: 'toast', title: `Book Acquired: ${book.title}`, body: sigh, tone: 'gold' });
    this.emit({ type: 'state_changed' });
    return { ok: true, message: `${book.dillonComment} — ${sigh}`, sigh };
  }

  public acquireLexiconBook(
    bookId: string
  ): { ok: boolean; alreadyOwned?: boolean; message: string; book?: LexiconBook } {
    const book = LEXICON_BOOK_BY_ID.get(bookId);
    if (!book) {
      return { ok: false, message: 'That lexicon volume has vanished into the mist.' };
    }
    if (this.state.ownedBookIds.includes(bookId)) {
      return {
        ok: false,
        alreadyOwned: true,
        message: `“${book.title}” is already tucked inside Dillon’s Book Stash.`,
        book
      };
    }
    this.state.ownedBookIds.push(bookId);
    const rarity = getBookRarity(book.id);
    const rMeta = BOOK_RARITY_META[rarity];
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `${rMeta.label} Lexicon Book: ${book.title}`,
      body: book.dillonComment,
      tone: rMeta.isSuperRare ? 'gold' : 'info'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message: `Added “${book.title}” (${rMeta.label}) to Dillon’s Book Stash. ${book.dillonComment}`,
      book
    };
  }

  public completePoultryMission(missionId: string, choiceIdx: number): { ok: boolean; reward: number; message: string } {
    const mission = POULTRY_MISSION_BY_ID.get(missionId);
    if (!mission || mission.choices.length === 0) {
      return { ok: false, reward: 0, message: 'The errand vanished into the midnight mist.' };
    }
    const ch = mission.choices[choiceIdx] ?? mission.choices[0];
    const reward = Math.max(0, Math.floor(ch.rewardChicken || 0));
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    this.state.chickenCount = curChicken + reward;
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `Poultry Errand Complete (+${reward} 🍗)`,
      body: ch.outcome,
      tone: 'crimson'
    });
    this.emit({ type: 'state_changed' });
    return { ok: true, reward, message: ch.outcome };
  }

  public buyOrganicProduce(
    produceId: string,
    paymentMode: 'auto' | 'cash' | 'barter' = 'auto'
  ): { ok: boolean; message: string; isTomato?: boolean } {
    const prod = PRODUCE_BY_ID.get(produceId);
    if (!prod) return { ok: false, message: 'Sold out of biodynamic stock.' };
    if (this.state.ownedProduceIds.includes(produceId)) return { ok: false, message: 'Already in Dillon’s tote bag.' };
    const econProgress = computeEconomyProgress(this.state);
    const dyn = getDynamicProducePrice(prod.priceTag, prod.chickenPrice, econProgress);
    const dollarCost = dyn.dollarCost;
    const chickenCost = dyn.chickenCost;
    const curDollars = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;

    if (paymentMode === 'barter') {
      if (curChicken < chickenCost) {
        return {
          ok: false,
          message: `Barter requires 🍗 ${chickenCost} poultry. You currently have 🍗 ${curChicken}.`
        };
      }
      this.state.chickenCount = curChicken - chickenCost;
    } else if (paymentMode === 'cash') {
      if (curDollars < dollarCost) {
        return {
          ok: false,
          message: `Costs ${dyn.dollarDisplay} under ${dyn.tierLabel}. You currently have $${curDollars}.`
        };
      }
      this.state.dollars = curDollars - dollarCost;
    } else if (curDollars >= dollarCost) {
      this.state.dollars = curDollars - dollarCost;
    } else if (curChicken >= chickenCost) {
      this.state.chickenCount = curChicken - chickenCost;
    } else {
      return {
        ok: false,
        message: `Costs ${dyn.dollarDisplay} (or 🍗 ${chickenCost} poultry) under ${dyn.tierLabel}. You have $${curDollars} and 🍗 ${curChicken}.`
      };
    }
    this.state.ownedProduceIds.push(produceId);
    if (prod.isTomato) {
      const nextNourishment = Math.max(0, this.getOrganicNourishment() - 24);
      this.state.organicNourishment = nextNourishment;
      const msg = `🍅 Tomato Misery (Nourishment -24, now ${nextNourishment}%): ${prod.dillonOutrage}`;
      this.saveToStorage();
      this.emit({
        type: 'toast',
        title: `🍅 Tomato Misery (${prod.name})`,
        body: `${prod.dillonOutrage} (Nourishment dropped to ${nextNourishment}%)`,
        tone: 'crimson'
      });
      this.emit({ type: 'state_changed' });
      return { ok: true, message: msg, isTomato: true };
    }
    this.restoreNourishment(38);
    const feelBetterNotes = [
      'You feel a little better. Warm organic vegetables take the edge off the wet Toronno night.',
      'You feel noticeably steadier. Expensive, yes, yet somehow worth it after twelve hours on Spadina.',
      'You feel calmer. Simple vegetarian food and cold air off Lake Aleister clear the head.',
      'You feel quietly restored. There is no rush tonight and nothing you can get wrong.',
      'You feel better already. Even the red cobblestones seem a bit friendlier after a decent snack.'
    ];
    const feelBetter = feelBetterNotes[(this.state.ownedProduceIds.length - 1) % feelBetterNotes.length];
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `Feeling Better (${prod.name})`,
      body: `${feelBetter} ${prod.dillonOutrage}`,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return { ok: true, message: `${feelBetter} ${prod.dillonOutrage}`, isTomato: false };
  }

  /** Repeatable humble green recovery meal so Dillon can never be trapped in Tomato Misery or low nourishment. */
  public buyStapleGreens(
    paymentMode: 'auto' | 'cash' | 'barter' = 'auto'
  ): { ok: boolean; message: string } {
    const dollarCost = 14;
    const chickenCost = 1;
    const curDollars = Number.isFinite(this.state.dollars) ? Math.max(0, Math.floor(this.state.dollars)) : 0;
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    if (paymentMode === 'barter') {
      if (curChicken < chickenCost) return { ok: false, message: `Need 🍗 1 poultry (you have 🍗 ${curChicken}).` };
      this.state.chickenCount = curChicken - chickenCost;
    } else if (paymentMode === 'cash') {
      if (curDollars < dollarCost) return { ok: false, message: `Costs $14 (you have $${curDollars}).` };
      this.state.dollars = curDollars - dollarCost;
    } else if (curDollars >= dollarCost) {
      this.state.dollars = curDollars - dollarCost;
    } else if (curChicken >= chickenCost) {
      this.state.chickenCount = curChicken - chickenCost;
    } else {
      return { ok: false, message: `Costs $14 or 🍗 1 poultry. You have $${curDollars} and 🍗 ${curChicken}.` };
    }
    this.restoreNourishment(38);
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: '🌿 Crisp Staple Greens',
      body: 'Plain steamed greens, celery, and warm broth. Zero tomatoes, immediate relief.',
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message: 'Plain steamed greens, crisp celery, and warm broth. Energy restored and palate cleansed.'
    };
  }

  public getWholesomeProduceCount(): number {
    return this.state.ownedProduceIds.filter((id) => !TOMATO_PRODUCE_IDS.has(id)).length;
  }

  public drinkThelemaBeer(): { message: string } {
    const cur = Number.isFinite(this.state.thelemaBeersDrunk) ? Math.max(0, Math.floor(this.state.thelemaBeersDrunk)) : 0;
    this.state.thelemaBeersDrunk = cur + 1;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      message: `Darron, Dirron, Duroon, Dollon, Dellon, and Dorron all clink bottles over your head while shouting six contradictory definitions of 93. (Beers endured: ${this.state.thelemaBeersDrunk})`
    };
  }

  public lightCandleForImmaculateLady(): { count: number; devotion: (typeof IMMACULATE_LADY_DEVOTIONS)[number] } {
    const nextCount = (this.state.candlesLitForImmaculateLady ?? 0) + 1;
    const idx = (this.state.immaculateLadyDevotionIdx ?? 0) % IMMACULATE_LADY_DEVOTIONS.length;
    const devotion = IMMACULATE_LADY_DEVOTIONS[idx];
    this.state.candlesLitForImmaculateLady = nextCount;
    this.state.immaculateLadyDevotionIdx = (idx + 1) % IMMACULATE_LADY_DEVOTIONS.length;
    this.restoreNourishment(15);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return { count: nextCount, devotion };
  }

  public getNextHypnotistDoubtThought(): string {
    const idx = this.state.hypnotistDoubtCount ?? 0;
    this.state.hypnotistDoubtCount = idx + 1;
    return getNextCrowleyHypnotistThought(idx, this.getTotalCollectedCount());
  }

  public logSweatshopShift(): { message: string; bonusChicken: boolean } {
    // We NEVER see Dillon working — he watches his coworkers hectically sewing wizard garments and laments!
    const safeShifts = Number.isFinite(this.state.sweatshopShiftsLogged)
      ? Math.max(0, Math.floor(this.state.sweatshopShiftsLogged))
      : 0;
    const lament = SWEATSHOP_LAMENTS[safeShifts % SWEATSHOP_LAMENTS.length];
    this.state.sweatshopShiftsLogged = safeShifts + 1;
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    this.state.chickenCount = curChicken + 1;
    const sweatItem = COLLECTIBLES.find((i) => i.category === 'sweatshop' && !(this.state.inventory[i.id] > 0));
    if (sweatItem) {
      this.state.inventory[sweatItem.id] = 1;
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      message: `${lament} (You didn’t touch a needle, yet somehow salvaged 1 break-room unfeathered chicken piece.)`,
      bonusChicken: true
    };
  }

  public performBuildingMiracle(buildingId: BuildingId): { ok: boolean; message: string } {
    const b = getBuildingById(buildingId);
    if (!b) return { ok: false, message: 'Unknown sanctuary.' };
    if (this.state.miraclesPerformed.includes(buildingId)) {
      return { ok: false, message: `You have already drawn the resonance of ${b.name}.` };
    }
    this.state.miraclesPerformed.push(buildingId);
    // Grant an unowned miracle/arcane supply item if available
    const reward = COLLECTIBLES.find(
      (i) => (i.category === 'miracle' || i.category === 'magnetism') && !(this.state.inventory[i.id] > 0)
    );
    if (reward) {
      this.state.inventory[reward.id] = 1;
      this.emit({ type: 'item_collected', item: reward });
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message: reward
        ? `Mesmeric alignment achieved at ${b.name}! Received ${reward.name}.`
        : `Magnetic polarity harmonized at ${b.name}!`
    };
  }

  public discoverQuest(cardId: string): void {
    const card = this.cardMap.get(cardId);
    if (!card) return;
    if (!this.state.discoveredQuestCardIds.includes(cardId)) {
      this.state.discoveredQuestCardIds.push(cardId);
    }
    // Unlock hint silently so talking to a character NEVER spams an unsolicited Coalbucket DM
    this.unlockCoalbucketHint(card.quest.coalbucketHintId, true);
    if (!this.state.collectedCardIds.includes(cardId)) {
      this.state.abandonedQuestCardIds = (this.state.abandonedQuestCardIds ?? []).filter((id) => id !== cardId);
      this.state.activeQuestCardId = cardId;
      if (this.state.trackedQuestKind !== 'secret') {
        this.state.trackedQuestKind = 'card';
      }
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public setActiveQuest(cardId: string | null): void {
    this.state.activeQuestCardId = cardId;
    if (cardId) {
      const card = this.cardMap.get(cardId);
      if (card) {
        if (!this.state.discoveredQuestCardIds.includes(cardId)) {
          this.state.discoveredQuestCardIds.push(cardId);
        }
        this.state.abandonedQuestCardIds = (this.state.abandonedQuestCardIds ?? []).filter((id) => id !== cardId);
        this.unlockCoalbucketHint(card.quest.coalbucketHintId, true);
      }
      this.state.trackedQuestKind = 'card';
    } else if (this.state.trackedQuestKind === 'card') {
      this.state.trackedQuestKind = this.state.activeSecretQuestId ? 'secret' : 'none';
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public trackQuestCard(cardId: string): boolean {
    const card = this.cardMap.get(cardId);
    if (!card || this.state.collectedCardIds.includes(cardId)) return false;
    this.setActiveQuest(cardId);
    return true;
  }

  public abandonQuestCard(cardId: string): boolean {
    const card = this.cardMap.get(cardId);
    if (!card || this.state.collectedCardIds.includes(cardId)) return false;
    const abandoned = this.state.abandonedQuestCardIds ?? [];
    if (!abandoned.includes(cardId)) {
      this.state.abandonedQuestCardIds = [...abandoned, cardId];
    }
    if (this.state.activeQuestCardId === cardId) {
      this.state.activeQuestCardId = null;
      if (this.state.trackedQuestKind === 'card') {
        this.state.trackedQuestKind = this.state.activeSecretQuestId ? 'secret' : 'none';
      }
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public untrackCurrentQuest(): void {
    this.state.trackedQuestKind = 'none';
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public unlockCoalbucketHint(hintId: string, silent = false): void {
    if (this.state.unlockedCoalbucketIds.includes(hintId)) return;
    const entry = this.coalbucketMap.get(hintId);
    if (!entry) return;
    this.state.unlockedCoalbucketIds.unshift(hintId);
    if (silent) {
      if (!this.state.readCoalbucketIds.includes(hintId)) {
        this.state.readCoalbucketIds.push(hintId);
      }
      return;
    }
    this.emit({ type: 'disbar_new_message', entry });
  }

  public markCoalbucketRead(hintId: string): void {
    if (!this.state.readCoalbucketIds.includes(hintId)) {
      this.state.readCoalbucketIds.push(hintId);
      this.saveToStorage();
      this.emit({ type: 'state_changed' });
    }
  }

  public chooseCoalbucketReply(hintId: string, replyIndex: number): void {
    this.state.coalbucketRepliesChosen[hintId] = replyIndex;
    this.markCoalbucketRead(hintId);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public winningProgress() {
    const flags = this.state.patchFlags;
    const clamp = (n: unknown, limit: number) => Math.min(limit, Math.max(0, Math.floor(Number(n) || 0)));
    const sent = clamp(flags?.winningSent, winning.length);
    const answered = clamp(flags?.winningAnswered, sent);
    return { sent, answered, unread: sent - answered };
  }

  private sendWinningMessage(): void {
    const { sent } = this.winningProgress();
    if (sent === winning.length) return;
    (this.state.patchFlags ??= {}).winningSent = sent + 1;
    this.emit({ type: 'winning_message', text: winning[sent][0] });
  }

  public replyToWinning(index: number): void {
    const { answered, sent } = this.winningProgress();
    if (index !== answered || index >= sent) return;
    (this.state.patchFlags ??= {}).winningAnswered = answered + 1;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public getUnreadCoalbucketCount(): number {
    return Number(!!this.state.patchFlags?.caveContacted && !this.state.patchFlags.caveRead) + this.winningProgress().unread + this.state.unlockedCoalbucketIds.filter((id) => !this.state.readCoalbucketIds.includes(id)).length;
  }

  public checkRitualRequirements(cardId: string): {
    ready: boolean;
    missingAspects: { aspect: OccultAspect; have: number; need: number }[];
    missingChicken: number;
    blockedByMajorOrder: boolean;
    blockedByCitadelSeal?: boolean;
    nextMajorTitle?: string;
  } {
    const card = this.cardMap.get(cardId);
    if (!card) {
      return { ready: false, missingAspects: [], missingChicken: 0, blockedByMajorOrder: false, blockedByCitadelSeal: false };
    }
    const blockedByMajorOrder = card.kind === 'major' && !this.isMajorUnlockedForQuest(card);
    const blockedByCitadelSeal =
      card.quest.locationType === 'building' &&
      card.quest.locationId === 'citadel' &&
      !this.isCitadelUnlocked();
    const nextMajor = this.getNextMajorArcana();

    const aspects = this.getPlayerAspects();
    const missingAspects: { aspect: OccultAspect; have: number; need: number }[] = [];
    for (const [asp, need] of Object.entries(card.quest.requiredAspects) as [OccultAspect, number][]) {
      const have = aspects[asp] ?? 0;
      if (have < need) missingAspects.push({ aspect: asp, have, need });
    }
    const chickenCost = card.quest.chickenCost ?? 0;
    const curChicken = Number.isFinite(this.state.chickenCount) ? Math.max(0, Math.floor(this.state.chickenCount)) : 0;
    const missingChicken = Math.max(0, chickenCost - curChicken);

    return {
      ready: !blockedByMajorOrder && missingAspects.length === 0 && missingChicken === 0,
      missingAspects,
      missingChicken,
      blockedByMajorOrder,
      blockedByCitadelSeal,
      nextMajorTitle: nextMajor ? `${nextMajor.romanOrRank} ${nextMajor.title}` : undefined
    };
  }

  public attemptCardRitual(
    cardId: string,
    choiceIndex: number
  ): {
    ok: boolean;
    response: string;
    card?: TarotCard;
    triggeredTree?: boolean;
    triggeredEnding?: boolean;
    triggeredScatterReady?: boolean;
  } {
    const card = this.cardMap.get(cardId);
    if (!card) return { ok: false, response: 'Arcana not found in the Liber.' };
    if (this.state.collectedCardIds.includes(cardId)) {
      return { ok: false, response: 'You have already bound this Arcana into your deck.' };
    }

    const req = this.checkRitualRequirements(cardId);
    if (req.blockedByMajorOrder) {
      return {
        ok: false,
        response: `The Path of Return ascends strictly XXI → 0. First complete ${req.nextMajorTitle ?? 'the preceding Trump'}.`
      };
    }
    if (!req.ready) {
      return {
        ok: false,
        response: 'Your occult aspects or unfeathered poultry offerings are not yet sufficient for this synthesis.'
      };
    }

    const choice = card.quest.riddleChoices[choiceIndex];
    if (!choice) return { ok: false, response: 'Select a valid invocation.' };
    if (!choice.correct) {
      return { ok: false, response: choice.response };
    }

    // Consume chicken cost if any
    if (card.quest.chickenCost && card.quest.chickenCost > 0) {
      this.state.chickenCount = Math.max(0, this.state.chickenCount - card.quest.chickenCost);
    }

    // Bind the Tarot Card!
    this.state.collectedCardIds.push(card.id);
    if (!this.state.discoveredQuestCardIds.includes(card.id)) {
      this.state.discoveredQuestCardIds.push(card.id);
    }
    if (this.state.abandonedQuestCardIds?.includes(card.id)) {
      this.state.abandonedQuestCardIds = this.state.abandonedQuestCardIds.filter((id) => id !== card.id);
    }

    // Recurring Landlord Andy Ryan rent demand after binding ANY Arcana while leased at night
    let rentThreatText: string | null = null;
    if (this.state.dillonStoreRented && this.state.phase !== 'modern_toronto') {
      const nextDue = (this.state.rentDueCount ?? 0) + 1;
      this.state.rentDueCount = nextDue;
      const totalOwed = this.getCurrentStoreRent();
      const threats = [
        `Andy Ryan pounds on your Spad-Aina glass: "Another mystical card?! Rent is now $${totalOwed} CAD! Pay up or I am going to resurrect Ayn Rand right on your doorstep!"`,
        `Andy Ryan slips a crimson invoice under the door: "$${totalOwed} CAD due immediately! One more unpaid Arcana and I swear I will resurrect Ayn Rand to audit your bookshelves!"`,
        `Andy Ryan yells across Spad-Aina: "A is A and $${totalOwed} CAD is OVERDUE! Don't make me perform the forbidden Objectivist rite to resurrect Ayn Rand!"`,
        `Andy Ryan rattles the brass doorknob: "You think binding ${card.title} excuses $${totalOwed} CAD in back rent?! Pay me before I resurrect Ayn Rand and raise the lease to infinity!"`,
        `Andy Ryan leaves a chalk threat on the curb: "$${totalOwed} CAD owed for ${nextDue} Arcana cycle${nextDue === 1 ? '' : 's'}. Second-handers get evicted—and I'm already pricing candles to resurrect Ayn Rand!"`
      ];
      if (totalOwed === 0) {
        this.state.rentDueCount = 0;
      } else {
        rentThreatText = threats[(nextDue - 1) % threats.length];
      }
      this.state.lastRentThreatText = rentThreatText;
    }

    // Advance active quest & unlock Coalbucket's hint for the next Trump
    const nextMajor = this.getNextMajorArcana();
    const majorCountNow = this.getMajorCollectedCount();
    // Keep unsolicited Coalbucket DMs rare: only ping on every 4th Major Arcana milestone!
    const shouldPingCoalbucket = card.kind === 'major' && majorCountNow > 0 && majorCountNow % 4 === 0;
    if (nextMajor) {
      this.state.activeQuestCardId = nextMajor.id;
      if (!this.state.discoveredQuestCardIds.includes(nextMajor.id)) {
        this.state.discoveredQuestCardIds.push(nextMajor.id);
      }
      if (card.kind === 'major' && this.state.abandonedQuestCardIds?.includes(nextMajor.id)) {
        this.state.abandonedQuestCardIds = this.state.abandonedQuestCardIds.filter((id) => id !== nextMajor.id);
      }
      this.unlockCoalbucketHint(nextMajor.quest.coalbucketHintId, !shouldPingCoalbucket);
    } else {
      const abandonedSet = new Set(this.state.abandonedQuestCardIds ?? []);
      const nextMinor =
        this.minorCards.find((m) => !this.state.collectedCardIds.includes(m.id) && !abandonedSet.has(m.id)) ??
        this.minorCards.find((m) => !this.state.collectedCardIds.includes(m.id));
      this.state.activeQuestCardId = nextMinor ? nextMinor.id : null;
      if (nextMinor) {
        if (!this.state.discoveredQuestCardIds.includes(nextMinor.id)) {
          this.state.discoveredQuestCardIds.push(nextMinor.id);
        }
        this.unlockCoalbucketHint(nextMinor.quest.coalbucketHintId, true);
      } else if (this.state.trackedQuestKind === 'card') {
        this.state.trackedQuestKind = this.state.activeSecretQuestId ? 'secret' : 'none';
      }
    }

    let triggeredTree = false;
    const triggeredEnding = false;
    let triggeredScatterReady = false;

    // Check Milestone 1: ALL 22 Major Arcana collected!
    if (this.getMajorCollectedCount() >= 22 && !this.state.treeAwakenedSeen) {
      this.state.treeAwakenedSeen = true;
      this.state.phase = 'tree_awakened';
      triggeredTree = true;
    }

    // Check Milestone 2: ALL 78 Cards collected -> Ready to confirm "Scatter Arcana into Lake Aleister"!
    if (
      this.getTotalCollectedCount() >= 78 &&
      !this.state.endingSeen &&
      this.state.phase !== 'modern_toronto'
    ) {
      this.state.deckCompleteScatterReady = true;
      triggeredScatterReady = true;
    }

    this.sendWinningMessage();
    this.saveToStorage();
    this.emit({ type: 'card_unlocked', card });
    if (rentThreatText) {
      this.emit({
        type: 'toast',
        title: '📜 Andy Ryan Demands Rent!',
        body: rentThreatText,
        tone: 'crimson'
      });
    }
    if (triggeredTree) this.emit({ type: 'tree_awakened' });
    if (triggeredScatterReady) {
      this.emit({ type: 'deck_complete_scatter_ready' });
    }
    this.emit({ type: 'state_changed' });

    return {
      ok: true,
      response: choice.response,
      card,
      triggeredTree,
      triggeredEnding,
      triggeredScatterReady
    };
  }

  public isReadyToScatterArcana(): boolean {
    return (
      this.state.collectedCardIds.length >= 78 &&
      !this.state.endingSeen &&
      this.state.phase !== 'modern_toronto'
    );
  }

  public confirmScatterArcanaIntoLakeAleister(): { ok: boolean; message: string } {
    if (this.state.endingSeen || this.state.phase === 'modern_toronto') {
      return {
        ok: false,
        message: 'The seventy-eight Arcana have already been scattered into Lake Aleister.'
      };
    }
    if (this.getTotalCollectedCount() < 78) {
      return {
        ok: false,
        message: `Bind all 78 Arcana first (${this.getTotalCollectedCount()}/78 collected) before scattering the deck into Lake Aleister.`
      };
    }
    if (!this.state.dillonStoreRented) {
      return { ok: false, message: 'Sign the lease for your bookshop before releasing the deck.' };
    }
    // Automatically preserve a dedicated pre-dawn safety savegame so the player can always revisit eternal night!
    this.savePreDawnSafetyBackup();
    this.state.endingSeen = true;
    this.state.deckCompleteScatterReady = false;
    this.state.phase = 'burning_finale';
    this.saveToStorage();
    this.emit({ type: 'full_deck_finale' });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message:
        'A savegame was created automatically. You release all seventy-eight Arcana over the dark water of Lake Aleister.'
    };
  }

  public getShopItems(): CollectibleItem[] {
    return COLLECTIBLES.filter((i) => i.isShopItem);
  }

  public getBuildingList() {
    return BUILDINGS;
  }

  public updateAudioSettings(musicVolume: number, sfxVolume: number, muted: boolean): void {
    this.state.settings = { ...this.state.settings, musicVolume, sfxVolume, muted };
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public setLowPerformanceMode(enabled: boolean): void {
    const tier: QualityTier = enabled ? 'low' : 'medium';
    this.updateGraphicsQuality(tier,tier,enabled);
  }

  public updateGraphicsQuality(
    textureQuality: QualityTier,
    detailQuality: QualityTier,
    lowPerformanceMode?: boolean,
    veryHigh = false
  ): void {
    const nextLowPerf =
      typeof lowPerformanceMode === 'boolean'
        ? lowPerformanceMode
        : textureQuality === 'low' && detailQuality === 'low';
    this.shadowsEnabled = !nextLowPerf && detailQuality !== 'low';
    this.setPresetEffects(veryHigh && !nextLowPerf && textureQuality === 'high' && detailQuality === 'high');
    if (nextLowPerf) this.worldReflections = false;
    this.state.settings = {
      ...this.state.settings,
      textureQuality,
      detailQuality,
      lowPerformanceMode: nextLowPerf
    };
    this.rememberGraphics();
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public setBrowserEngineMode(mode: BrowserEngineMode): void {
    const nextMode: BrowserEngineMode = isBrowserEngineMode(mode) ? mode : 'auto';
    this.state.settings = {
      ...this.state.settings,
      browserEngineMode: nextMode
    };
    this.rememberGraphics();
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public setRemoveChickenReferences(enabled: boolean): void {
    this.state.settings = {
      ...this.state.settings,
      removeChickenReferences: Boolean(enabled)
    };
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  // ===== DEBUG HELPERS (Active while finishing & testing the game) =====
  public debugBoostResources(): void {
    this.state.chickenCount += 25;
    this.state.dollars += 250;
    for (const b of BUILDINGS) {
      if (!this.state.miraclesPerformed.includes(b.id)) {
        this.state.miraclesPerformed.push(b.id);
      }
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public debugGrantAllArcana(): void {
    const allIds = this.allCards.map((c) => c.id);
    this.state.collectedCardIds = Array.from(new Set([...this.state.collectedCardIds, ...allIds]));
    this.state.discoveredQuestCardIds = Array.from(new Set([...this.state.discoveredQuestCardIds, ...allIds]));
    this.state.treeAwakenedSeen = true;
    this.state.activeQuestCardId = null;
    this.state.chickenCount = Math.max(this.state.chickenCount, 20);
    this.state.dollars = Math.max(this.state.dollars, 250);
    const readyToScatter = !this.state.endingSeen && this.state.phase !== 'modern_toronto';
    if (readyToScatter) {
      this.state.deckCompleteScatterReady = true;
    }
    this.saveToStorage();
    if (readyToScatter) {
      this.emit({ type: 'deck_complete_scatter_ready' });
    }
    this.emit({ type: 'state_changed' });
  }

  public debugTriggerAll22Majors(): void {
    const majorIds = this.majorCards.map((c) => c.id);
    this.state.collectedCardIds = Array.from(new Set([...this.state.collectedCardIds, ...majorIds]));
    this.state.discoveredQuestCardIds = Array.from(new Set([...this.state.discoveredQuestCardIds, ...majorIds]));
    this.state.treeAwakenedSeen = true;
    this.state.phase = 'tree_awakened';
    const nextMinor = this.minorCards.find((m) => !this.state.collectedCardIds.includes(m.id));
    this.state.activeQuestCardId = nextMinor ? nextMinor.id : null;
    if (nextMinor && !this.state.discoveredQuestCardIds.includes(nextMinor.id)) {
      this.state.discoveredQuestCardIds.push(nextMinor.id);
    }
    this.saveToStorage();
    this.emit({ type: 'tree_awakened' });
    this.emit({ type: 'state_changed' });
  }

  public debugTriggerTrueEnding(instantDaylight = false): void {
    this.state.dillonStoreRented = true;
    const allIds = this.allCards.map((c) => c.id);
    this.state.collectedCardIds = Array.from(new Set([...this.state.collectedCardIds, ...allIds]));
    this.state.discoveredQuestCardIds = Array.from(new Set([...this.state.discoveredQuestCardIds, ...allIds]));
    this.state.treeAwakenedSeen = true;
    this.state.endingSeen = instantDaylight;
    this.state.deckCompleteScatterReady = !instantDaylight;
    this.state.activeQuestCardId = null;
    this.state.phase = instantDaylight ? 'modern_toronto' : 'tree_awakened';
    this.saveToStorage();
    if (!instantDaylight) {
      this.emit({ type: 'full_deck_finale' });
    }
    this.emit({ type: 'state_changed' });
  }

  // ===== SECRET TORONNO QUESTLINES (T-Dot, The Six, The Leaflet, Hogtown, Yorkie) =====
  public startSecretQuest(questId: SecretQuestId): boolean {
    const q = getSecretQuestById(questId);
    if (!q) return false;
    const started = this.state.startedSecretQuestIds ?? [];
    const completed = this.state.completedSecretQuestIds ?? [];
    if (completed.includes(questId)) return false;
    if (!started.includes(questId)) {
      this.state.startedSecretQuestIds = [...started, questId];
    }
    this.state.abandonedSecretQuestIds = (this.state.abandonedSecretQuestIds ?? []).filter((id) => id !== questId);
    this.state.activeSecretQuestId = questId;
    this.state.trackedQuestKind = 'secret';
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `✦ Secret Quest Started: ${q.shortTitle}`,
      body: q.steps[1].objective,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return true;
  }

  public setActiveSecretQuest(questId: SecretQuestId | null): void {
    this.state.activeSecretQuestId = questId;
    if (questId) {
      this.state.trackedQuestKind = 'secret';
    } else if (this.state.trackedQuestKind === 'secret') {
      this.state.trackedQuestKind = this.state.activeQuestCardId ? 'card' : 'none';
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public interactSecretWorldEntity(entityId: SecretWorldEntityId): { ok: boolean; message: string } {
    if (entityId === 'secret_modest_mouse') {
      const met = this.state.metSecretEntityIds ?? [];
      if (!met.includes(entityId)) {
        this.state.metSecretEntityIds = [...met, entityId];
      }
      const completed = this.state.completedSecretQuestIds ?? [];
      if (!completed.includes('secret_modest_mouse')) {
        return this.completeSecretQuest('secret_modest_mouse', false);
      }
      this.saveToStorage();
      return {
        ok: true,
        message: 'The "Modest" Mouse already threw its Pan-Dimensional Earth Computer ledger at your boots.'
      };
    }
    const entity = getSecretWorldEntityById(entityId);
    if (!entity) return { ok: false, message: 'Nothing responds here.' };
    const met = this.state.metSecretEntityIds ?? [];
    if (met.includes(entityId)) {
      return { ok: true, message: entity.completedReply };
    }
    if (entity.poultryCost && this.state.chickenCount < entity.poultryCost) {
      return {
        ok: false,
        message: `You need ${entity.poultryCost} unfeathered poultry first (currently carrying ${this.state.chickenCount}).`
      };
    }
    if (entity.produceCost && this.getWholesomeProduceCount() < entity.produceCost) {
      return {
        ok: false,
        message: `Pick up at least ${entity.produceCost} green (non-tomato) organic produce item from any Toronno produce shop first.`
      };
    }
    if (entity.poultryCost) {
      this.state.chickenCount = Math.max(0, this.state.chickenCount - entity.poultryCost);
    }
    this.state.metSecretEntityIds = [...met, entityId];
    const parentQuest = getSecretQuestById(entity.questId);
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `✦ Secret Encounter: ${entity.name}`,
      body: parentQuest
        ? `Return to ${parentQuest.giverNpcName} (${parentQuest.giverDistrict}) to claim your mystical book.`
        : 'Return to the quest giver to claim your mystical book.',
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return { ok: true, message: entity.completedReply };
  }

  public checkSecretQuestReady(questId: SecretQuestId): { ready: boolean; missingReason: string | null } {
    const q = getSecretQuestById(questId);
    if (!q) return { ready: false, missingReason: 'Unknown secret quest.' };
    const completed = this.state.completedSecretQuestIds ?? [];
    if (completed.includes(questId)) return { ready: false, missingReason: 'Already completed.' };
    const err = q.errand;
    if (err.requiresWorldEntity) {
      const met = this.state.metSecretEntityIds ?? [];
      if (!met.includes(err.requiresWorldEntity)) {
        return {
          ready: false,
          missingReason: `First find ${q.worldEntity?.name ?? 'the secret figure'} at ${q.worldEntity?.locationLabel ?? 'Toronno'}.`
        };
      }
    }
    if (err.minOwnedBooks && this.state.ownedBookIds.length < err.minOwnedBooks) {
      return {
        ready: false,
        missingReason: `Buy at least ${err.minOwnedBooks} book from any Toronno bookstore (currently own ${this.state.ownedBookIds.length}).`
      };
    }
    if (err.produceCost && !err.requiresWorldEntity && this.getWholesomeProduceCount() < err.produceCost) {
      return {
        ready: false,
        missingReason: `Buy at least ${err.produceCost} green (non-tomato) organic produce item from a Toronno produce shop first.`
      };
    }
    if (err.poultryCost && !err.requiresWorldEntity && this.state.chickenCount < err.poultryCost) {
      return {
        ready: false,
        missingReason: `Carry at least ${err.poultryCost} unfeathered poultry (currently have ${this.state.chickenCount}).`
      };
    }
    return { ready: true, missingReason: null };
  }

  public completeSecretQuest(
    questId: SecretQuestId,
    bypassRequirements = false
  ): { ok: boolean; message: string; rewardBook?: SecretQuestRewardBook } {
    const q = getSecretQuestById(questId);
    if (!q) return { ok: false, message: 'Unknown secret quest.' };
    const completed = this.state.completedSecretQuestIds ?? [];
    if (completed.includes(questId)) {
      return { ok: true, message: `You already own ${q.rewardBook.title}.`, rewardBook: q.rewardBook };
    }
    if (!bypassRequirements) {
      const check = this.checkSecretQuestReady(questId);
      if (!check.ready) {
        return { ok: false, message: check.missingReason ?? q.inProgressReminder };
      }
      if (q.errand.poultryCost && !q.errand.requiresWorldEntity) {
        this.state.chickenCount = Math.max(0, this.state.chickenCount - q.errand.poultryCost);
      }
    }
    const started = this.state.startedSecretQuestIds ?? [];
    if (!started.includes(questId)) {
      this.state.startedSecretQuestIds = [...started, questId];
    }
    if (q.errand.requiresWorldEntity) {
      const met = this.state.metSecretEntityIds ?? [];
      if (!met.includes(q.errand.requiresWorldEntity)) {
        this.state.metSecretEntityIds = [...met, q.errand.requiresWorldEntity];
      }
    }
    this.state.completedSecretQuestIds = [...completed, questId];
    if (this.state.abandonedSecretQuestIds?.includes(questId)) {
      this.state.abandonedSecretQuestIds = this.state.abandonedSecretQuestIds.filter((id) => id !== questId);
    }
    const unlockedBooks = this.state.unlockedSecretBookIds ?? [];
    if (!unlockedBooks.includes(q.rewardBook.id)) {
      this.state.unlockedSecretBookIds = [...unlockedBooks, q.rewardBook.id];
    }
    if (!this.state.ownedBookIds.includes(q.rewardBook.id)) {
      this.state.ownedBookIds.push(q.rewardBook.id);
    }
    if (this.state.activeSecretQuestId === questId) {
      const completedSet = new Set(this.state.completedSecretQuestIds);
      const nextSecret = (this.state.startedSecretQuestIds ?? []).find(
        (id) => id !== questId && !completedSet.has(id) && Boolean(getSecretQuestById(id))
      );
      this.state.activeSecretQuestId = nextSecret ?? null;
      if (this.state.trackedQuestKind === 'secret' && !this.state.activeSecretQuestId) {
        this.state.trackedQuestKind = this.state.activeQuestCardId ? 'card' : 'none';
      }
    }
    if (!bypassRequirements) this.sendWinningMessage();
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `📖 Mystical Book Earned: ${q.rewardBook.title}`,
      body: `Added to Dillon's Book Stash with 3 rare Crowley quotations.`,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return { ok: true, message: q.completionRevelation, rewardBook: q.rewardBook };
  }

  public getSecretQuestStatus(questId: SecretQuestId): 'not_started' | 'active' | 'completed' {
    if ((this.state.completedSecretQuestIds ?? []).includes(questId)) return 'completed';
    if ((this.state.startedSecretQuestIds ?? []).includes(questId)) return 'active';
    return 'not_started';
  }

  public getActiveSecretQuestStep(questId: SecretQuestId): 1 | 2 | 3 {
    const status = this.getSecretQuestStatus(questId);
    if (status === 'not_started') return 1;
    if (status === 'completed') return 3;
    const ready = this.checkSecretQuestReady(questId).ready;
    return ready ? 3 : 2;
  }

  public trackSecretQuest(questId: SecretQuestId): boolean {
    const q = getSecretQuestById(questId);
    if (!q) return false;
    if ((this.state.completedSecretQuestIds ?? []).includes(questId)) return false;
    const started = this.state.startedSecretQuestIds ?? [];
    if (!started.includes(questId)) {
      this.state.startedSecretQuestIds = [...started, questId];
    }
    this.state.abandonedSecretQuestIds = (this.state.abandonedSecretQuestIds ?? []).filter((id) => id !== questId);
    this.state.activeSecretQuestId = questId;
    this.state.trackedQuestKind = 'secret';
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public abandonSecretQuest(questId: SecretQuestId): boolean {
    const q = getSecretQuestById(questId);
    if (!q) return false;
    if ((this.state.completedSecretQuestIds ?? []).includes(questId)) return false;
    this.state.startedSecretQuestIds = (this.state.startedSecretQuestIds ?? []).filter((id) => id !== questId);
    const abandoned = this.state.abandonedSecretQuestIds ?? [];
    if (!abandoned.includes(questId)) {
      this.state.abandonedSecretQuestIds = [...abandoned, questId];
    }
    if (this.state.activeSecretQuestId === questId) {
      this.state.activeSecretQuestId = null;
      if (this.state.trackedQuestKind === 'secret') {
        this.state.trackedQuestKind = this.state.activeQuestCardId ? 'card' : 'none';
      }
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public getQuestCompletionAudit(): {
    majorDone: number;
    majorTotal: number;
    minorDone: number;
    minorTotal: number;
    secretDone: number;
    secretTotal: number;
    totalDone: number;
    totalQuests: number;
    allArcanaValid: boolean;
    allSecretsValid: boolean;
    allComplete: boolean;
  } {
    const collected = this.state.collectedCardIds;
    const majorDone = this.getMajorCollectedCount();
    const minorDone = this.getMinorCollectedCount();
    const completedSecrets = this.state.completedSecretQuestIds ?? [];
    const unlockedSecretBooks = new Set(this.state.unlockedSecretBookIds ?? []);
    const allArcanaValid = collected.every((id) => this.cardMap.has(id));
    const allSecretsValid = completedSecrets.every((id) => {
      const sq = getSecretQuestById(id);
      return Boolean(sq && unlockedSecretBooks.has(sq.rewardBook.id));
    });
    const secretTotal = SECRET_QUESTS.length;
    const secretDone = completedSecrets.filter((id) => Boolean(getSecretQuestById(id))).length;
    const totalDone = majorDone + minorDone + secretDone;
    const totalQuests = MAJOR_ARCANA.length + MINOR_ARCANA.length + secretTotal;
    return {
      majorDone,
      majorTotal: MAJOR_ARCANA.length,
      minorDone,
      minorTotal: MINOR_ARCANA.length,
      secretDone,
      secretTotal,
      totalDone,
      totalQuests,
      allArcanaValid,
      allSecretsValid,
      allComplete: totalDone >= totalQuests && allArcanaValid && allSecretsValid
    };
  }

  // ===== SPOKEN ACQUAINTANCES TRACKER (Withholds Stranger Names Until Met) =====
  public recordSpokenNpc(entityId: string): boolean {
    if (!entityId) return false;
    const list = this.state.spokenNpcIds ?? [];
    if (list.includes(entityId)) return false;
    this.state.spokenNpcIds = [...list, entityId];
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return true;
  }

  public hasSpokenToNpc(entityId: string): boolean {
    return (this.state.spokenNpcIds ?? []).includes(entityId);
  }

  // ===== BILLIONAIRE WILLPOWER & ENDURANCE TESTS + COOLDOWNS =====
  public getBillionaireCompletions(billionaireId: BillionaireNpcId): number {
    return (this.state.billionaireCompletions ?? {})[billionaireId] ?? 0;
  }

  public getBillionaireCooldownRemainingMs(billionaireId: BillionaireNpcId, nowMs = Date.now()): number {
    const until = (this.state.billionaireCooldownUntil ?? {})[billionaireId] ?? 0;
    return Math.max(0, until - nowMs);
  }

  public completeBillionaireRound(
    billionaireId: BillionaireNpcId,
    nowMs = Date.now()
  ): {
    ok: boolean;
    cashAwarded: number;
    poultryAwarded: number;
    bookAwarded: SecretQuestRewardBook | null;
    isSuperRareBook: boolean;
    roundCompleted: number;
    totalRounds: number;
    summary: string;
  } {
    const spec = getBillionaireById(billionaireId);
    if (!spec) {
      return {
        ok: false,
        cashAwarded: 0,
        poultryAwarded: 0,
        bookAwarded: null,
        isSuperRareBook: false,
        roundCompleted: 0,
        totalRounds: 0,
        summary: 'Unknown tycoon.'
      };
    }
    const prevCount = this.getBillionaireCompletions(billionaireId);
    const active = getBillionaireActiveTest(spec, prevCount);
    const thoughtBonus = (this.state.internalizedThoughtIds ?? []).includes('thought_trickle_down_ascetic') ? 12 : 0;
    const cashAwarded = (active.cashReward ?? 0) + (active.cashReward ? thoughtBonus : 0);
    const poultryAwarded = active.poultryReward ?? 0;
    let bookAwarded: SecretQuestRewardBook | null = null;

    if (cashAwarded > 0) {
      this.state.dollars = (this.state.dollars ?? 0) + cashAwarded;
    }
    if (poultryAwarded > 0) {
      this.state.chickenCount = (this.state.chickenCount ?? 0) + poultryAwarded;
    }
    const rewardBookId =
      active.rewardBookId ??
      (active as { superRareBookId?: string }).superRareBookId ??
      (active.round as { rewardBookId?: string; superRareBookId?: string } | undefined)?.rewardBookId ??
      (active.round as { superRareBookId?: string } | undefined)?.superRareBookId;
    if (rewardBookId) {
      const book = getBillionaireBookById(rewardBookId) ?? BILLIONAIRE_BOOK_BY_ID.get(rewardBookId) ?? null;
      if (book) {
        const unlocked = this.state.unlockedSecretBookIds ?? [];
        if (!unlocked.includes(book.id)) {
          this.state.unlockedSecretBookIds = [...unlocked, book.id];
          bookAwarded = book;
        }
      }
    }

    const roundCompleted = prevCount + 1;
    const totalRounds = spec.rounds.length;
    const isSuperRareBook = Boolean(bookAwarded);

    this.state.billionaireCompletions = {
      ...(this.state.billionaireCompletions ?? {}),
      [billionaireId]: roundCompleted
    };
    this.state.billionaireCooldownUntil = {
      ...(this.state.billionaireCooldownUntil ?? {}),
      [billionaireId]: nowMs + BILLIONAIRE_REAPPROACH_COOLDOWN_MS
    };
    this.recordSpokenNpc(billionaireId);
    this.saveToStorage();

    const parts: string[] = [];
    if (cashAwarded > 0) parts.push(`+$${cashAwarded} CAD`);
    if (poultryAwarded > 0) {
      parts.push(
        this.state.settings.removeChickenReferences ? `+${poultryAwarded} Organic Tofu` : `+${poultryAwarded} Poultry`
      );
    }
    if (bookAwarded) parts.push(`📖 Super-Rare Book: ${bookAwarded.title}`);
    const summary = parts.join(' · ') || '+$100 CAD';
    this.emit({
      type: 'toast',
      title: `💼 ${spec.name} Paid Out`,
      body: summary,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      cashAwarded,
      poultryAwarded,
      bookAwarded,
      isSuperRareBook,
      roundCompleted,
      totalRounds,
      summary
    };
  }

  public recordAndyRyanNegotiationAttempt(): number {
    const next = (this.state.andyRyanNegotiationAttempts ?? 0) + 1;
    this.state.andyRyanNegotiationAttempts = next;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return next;
  }

  public getRapFeudStep(): number {
    return Math.max(0, Math.min(RAP_FEUD_COMPLETE_STEP, this.state.rapFeudStep ?? 0));
  }

  public advanceRapFeud(): {
    ok: boolean;
    step: number;
    round: number;
    bookAwarded: boolean;
    message: string;
  } {
    const cur = this.getRapFeudStep();
    if (cur >= RAP_FEUD_COMPLETE_STEP) {
      return {
        ok: false,
        step: cur,
        round: RAP_FEUD_ROUNDS.length,
        bookAwarded: false,
        message: '6ixxer the Drake has already conceded and gifted "The History of Arcane Rap Battles".'
      };
    }
    const next = cur + 1;
    this.state.rapFeudStep = next;
    let bookAwarded = false;
    if (next >= RAP_FEUD_COMPLETE_STEP) {
      const unlocked = this.state.unlockedSecretBookIds ?? [];
      if (!unlocked.includes(RAP_FEUD_BOOK_ID)) {
        this.state.unlockedSecretBookIds = [...unlocked, RAP_FEUD_BOOK_ID];
        bookAwarded = true;
      }
      this.saveToStorage();
      this.emit({
        type: 'toast',
        title: '📖 Legendary Book Gifted by 6ixxer the Drake!',
        body: `"${RAP_FEUD_BOOK.title}" added to Dillon's Book Stash!`,
        tone: 'gold'
      });
      this.emit({ type: 'state_changed' });
      return {
        ok: true,
        step: next,
        round: RAP_FEUD_ROUNDS.length,
        bookAwarded,
        message: `6ixxer the Drake conceded after 7 rounds and gifted "${RAP_FEUD_BOOK.title}"!`
      };
    }

    const summary = getRapFeudStatusSummary(next);
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `🎤 Arcane Rap Feud`,
      body: summary.objective,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      step: next,
      round: summary.roundNumber,
      bookAwarded: false,
      message: summary.objective
    };
  }

  public isNobleCompleted(nobleId: string): boolean {
    return (this.state.completedNobleIds ?? []).includes(nobleId);
  }

  public isDirectorCompleted(directorId: string): boolean {
    return (this.state.completedDirectorIds ?? []).includes(directorId);
  }

  public incrementCinemaVisitCount(): number {
    const next = (this.state.cinemaVisitCount ?? 0) + 1;
    this.state.cinemaVisitCount = next;
    this.saveToStorage();
    return next;
  }

  public completeDirectorDialog(directorId: string): {
    ok: boolean;
    alreadyDone: boolean;
    bookTitle: string | null;
    summary: string;
  } {
    const dir = CINEMA_DIRECTOR_BY_ID.get(directorId);
    if (!dir) {
      return { ok: false, alreadyDone: false, bookTitle: null, summary: 'Unknown film director.' };
    }
    const done = this.state.completedDirectorIds ?? [];
    if (done.includes(directorId)) {
      return {
        ok: true,
        alreadyDone: true,
        bookTitle: null,
        summary: dir.postCompletionLine
      };
    }
    this.state.completedDirectorIds = [...done, directorId];
    const book = CINEMA_DIRECTOR_BOOKS.find((b) => b.id === dir.rewardBookId) ?? null;
    if (book && !this.state.ownedBookIds.includes(book.id)) {
      this.state.ownedBookIds = [...this.state.ownedBookIds, book.id];
    }
    this.saveToStorage();
    const primaryAspect = book ? (Object.keys(book.aspects)[0] ?? 'fascination').toUpperCase() : 'FASCINATION';
    const summary = book
      ? `🎬 ${dir.name} gifted you a rare cinema book: "${book.title}" (+${primaryAspect})!`
      : `🎬 Finished chatting with ${dir.name}.`;
    this.emit({
      type: 'toast',
      title: `🎬 ${dir.name}`,
      body: summary,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      alreadyDone: false,
      bookTitle: book?.title ?? null,
      summary
    };
  }

  public getEsquireCarverCooldownRemainingMs(nowMs = Date.now()): number {
    const until = this.state.esquireCarverCooldownUntil ?? 0;
    return Math.max(0, until - nowMs);
  }

  public completeNobleQuest(
    nobleId: NobleNpcId,
    carverChoice?: 'cash' | 'book' | 'poultry'
  ): {
    ok: boolean;
    summary: string;
    playSigh?: boolean;
    awardedBookTitle?: string;
    cashAwarded?: number;
    poultryAwarded?: number;
  } {
    const spec = getNobleById(nobleId);
    if (!spec) return { ok: false, summary: 'Unknown noble.' };

    const completed = this.state.completedNobleIds ?? [];
    const alreadyCompleted = completed.includes(nobleId);

    if (!spec.revisitable && alreadyCompleted) {
      return { ok: false, summary: `${spec.name} has already concluded their audience with Dillon.` };
    }

    if (spec.revisitable && alreadyCompleted) {
      const rem = this.getEsquireCarverCooldownRemainingMs();
      if (rem > 0) {
        return { ok: false, summary: `${spec.name} is resting by the boardwalk — revisit in a few minutes.` };
      }
    }

    if (!alreadyCompleted) {
      this.state.completedNobleIds = [...completed, nobleId];
    }

    const tofuOn = Boolean(this.state.settings.removeChickenReferences);
    const poultryLabel = tofuOn ? 'Organic Tofu' : 'Poultry';

    let summary = '';
    let playSigh = false;
    let awardedBookTitle: string | undefined;
    let cashAwarded = 0;
    let poultryAwarded = 0;

    switch (spec.rewardKind) {
      case 'book_poisoned_land': {
        const unlocked = this.state.unlockedSecretBookIds ?? [];
        if (!unlocked.includes(BARRON_OBORMA_BOOK_ID)) {
          this.state.unlockedSecretBookIds = [...unlocked, BARRON_OBORMA_BOOK_ID];
        }
        awardedBookTitle = BARRON_OBORMA_BOOK.title;
        playSigh = true;
        summary = `📖 Received Legendary Book: "${BARRON_OBORMA_BOOK.title}"`;
        break;
      }
      case 'cash_loan_500': {
        cashAwarded = 500;
        this.state.dollars = (this.state.dollars ?? 0) + 500;
        summary = `💵 Received $500 CAD ("a tremendous loan" — never needs repayment)`;
        break;
      }
      case 'poultry_62': {
        poultryAwarded = 62;
        this.state.chickenCount += 62;
        summary = `${tofuOn ? '🧊' : '🍗'} Received +62 ${poultryLabel}`;
        break;
      }
      case 'hint_only': {
        summary = `🧭 Received Viscount Nixxit's evasive deflection (go ask other nobles & keepers instead)`;
        break;
      }
      case 'declined_painting_sigh': {
        playSigh = true;
        summary = `🎨 Dillon kindly declined the two-towers painting and sighed softly.`;
        break;
      }
      case 'welfare_cash': {
        cashAwarded = 75;
        this.state.dollars = (this.state.dollars ?? 0) + 75;
        summary = `💵 Received $75 CAD ("welfare" money, handed over grumblingly in lieu of a house mortgage)`;
        break;
      }
      case 'bbq_leftovers': {
        poultryAwarded = 3;
        this.state.chickenCount += 3;
        summary = `${tofuOn ? '🧊' : '🍗'} Received +3 BBQ Leftover ${poultryLabel} Bits`;
        break;
      }
      case 'carver_choice': {
        const choice = carverChoice ?? 'cash';
        this.state.esquireCarverCooldownUntil = Date.now() + ESQUIRE_CARVER_COOLDOWN_MS;
        if (choice === 'cash') {
          cashAwarded = 20;
          this.state.dollars = (this.state.dollars ?? 0) + 20;
          summary = `💵 Received $20 CAD from Esquire Johnny Carver`;
        } else if (choice === 'poultry') {
          poultryAwarded = 10;
          this.state.chickenCount += 10;
          summary = `${tofuOn ? '🧊' : '🍗'} Received +10 ${poultryLabel} from Esquire Johnny Carver`;
        } else {
          // Random unowned book that is NOT too rare (common or uncommon)
          const ownedSet = new Set(this.state.ownedBookIds ?? []);
          const allStoreAndLex = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...LEXICON_BOOKS];
          const notTooRare = allStoreAndLex.filter((b) => {
            if (ownedSet.has(b.id)) return false;
            const r = getBookRarity(b.id);
            return r === 'common' || r === 'uncommon';
          });
          const fallbackPool = notTooRare.length > 0 ? notTooRare : allStoreAndLex.filter((b) => !ownedSet.has(b.id));
          if (fallbackPool.length > 0) {
            const pick = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
            this.state.ownedBookIds = [...(this.state.ownedBookIds ?? []), pick.id];
            awardedBookTitle = pick.title;
            summary = `📖 Received Book: "${pick.title}" from Esquire Johnny Carver`;
          } else {
            cashAwarded = 20;
            this.state.dollars = (this.state.dollars ?? 0) + 20;
            summary = `💵 Dillon already owns every shelf edition — Esquire Johnny Carver kindly gave $20 CAD instead!`;
          }
        }
        break;
      }
    }

    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `👑 ${spec.name}`,
      body: summary,
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      summary,
      playSigh,
      awardedBookTitle,
      cashAwarded,
      poultryAwarded
    };
  }

  public getMyhatCurrentSpot(): MyhatSpawnSpot {
    const id = this.state.myhatSpotId;
    return MYHAT_SPAWN_SPOTS.find((sp) => sp.id === id) ?? MYHAT_SPAWN_SPOTS[0];
  }

  public completeMyhatDialogueAndRelocate(): {
    encounterCount: number;
    prevSpot: MyhatSpawnSpot;
    nextSpot: MyhatSpawnSpot;
  } {
    const prevSpot = this.getMyhatCurrentSpot();
    const nextSpot = pickNextMyhatSpot(prevSpot.id);
    const nextCount = (this.state.myhatEncounterCount ?? 0) + 1;
    this.state.myhatEncounterCount = nextCount;
    this.state.myhatSpotId = nextSpot.id;
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return { encounterCount: nextCount, prevSpot, nextSpot };
  }

  // ===== OVERCOAT THOUGHT CABINET, BOLD GAMBITS & NON-FATAL MISADVENTURES =====

  public discoverThought(id: ThoughtId): boolean {
    if (!OVERCOAT_THOUGHT_BY_ID.has(id)) return false;
    const discovered = this.state.discoveredThoughtIds ?? [];
    const internalized = this.state.internalizedThoughtIds ?? [];
    if (discovered.includes(id) || internalized.includes(id)) return false;
    this.state.discoveredThoughtIds = [...discovered, id];
    const spec = OVERCOAT_THOUGHT_BY_ID.get(id)!;
    this.saveToStorage();
    this.emit({
      type: 'toast',
      title: `🧠 New Overcoat Thought: ${spec.title}`,
      body: 'Open Field Guide → Thoughts to equip & internalize while walking.',
      tone: 'gold'
    });
    this.emit({ type: 'state_changed' });
    return true;
  }

  public equipThought(id: ThoughtId): { ok: boolean; message: string } {
    const spec = OVERCOAT_THOUGHT_BY_ID.get(id);
    if (!spec) return { ok: false, message: 'Unknown thought.' };
    if ((this.state.internalizedThoughtIds ?? []).includes(id)) {
      return { ok: false, message: 'Already internalized.' };
    }
    const equipped = this.state.equippedThoughtIds ?? [];
    if (equipped.includes(id)) {
      return { ok: false, message: 'Already brewing in your Overcoat Thought Cabinet.' };
    }
    if (equipped.length >= MAX_EQUIPPED_THOUGHTS) {
      return { ok: false, message: `All ${MAX_EQUIPPED_THOUGHTS} Thought Cabinet slots are full. Pause one first.` };
    }
    const discovered = this.state.discoveredThoughtIds ?? [];
    if (!discovered.includes(id)) {
      this.state.discoveredThoughtIds = [...discovered, id];
    }
    this.state.equippedThoughtIds = [...equipped, id];
    this.state.thoughtStartSteps = {
      ...(this.state.thoughtStartSteps ?? {}),
      [id]: this.state.totalStepsInBlood
    };
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return { ok: true, message: `Now mulling "${spec.title}" as you walk Toronno’s wet streets.` };
  }

  public unequipThought(id: ThoughtId): void {
    const equipped = this.state.equippedThoughtIds ?? [];
    if (!equipped.includes(id)) return;
    this.state.equippedThoughtIds = equipped.filter((t) => t !== id);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
  }

  public getThoughtProgress(id: ThoughtId): {
    status: 'locked' | 'discovered' | 'researching' | 'internalized';
    stepsDone: number;
    stepsRequired: number;
  } {
    const spec = OVERCOAT_THOUGHT_BY_ID.get(id) ?? OVERCOAT_THOUGHTS[0];
    if ((this.state.internalizedThoughtIds ?? []).includes(id)) {
      return { status: 'internalized', stepsDone: spec.stepsRequired, stepsRequired: spec.stepsRequired };
    }
    if ((this.state.equippedThoughtIds ?? []).includes(id)) {
      const start = (this.state.thoughtStartSteps ?? {})[id] ?? this.state.totalStepsInBlood;
      const done = Math.max(0, Math.min(spec.stepsRequired, this.state.totalStepsInBlood - start));
      return { status: 'researching', stepsDone: done, stepsRequired: spec.stepsRequired };
    }
    if ((this.state.discoveredThoughtIds ?? []).includes(id)) {
      return { status: 'discovered', stepsDone: 0, stepsRequired: spec.stepsRequired };
    }
    return { status: 'locked', stepsDone: 0, stepsRequired: spec.stepsRequired };
  }

  public hasCompletedBoldGambit(checkKey: string): boolean {
    return (this.state.completedGambitIds ?? []).includes(checkKey);
  }

  public attemptBoldGambit(
    checkKey: string,
    context: VoiceContextTag,
    forcedRoll?: number
  ): {
    ok: boolean;
    alreadyDone?: boolean;
    passed: boolean;
    chance: number;
    title: string;
    text: string;
    cashAwarded: number;
    nourishmentAwarded: number;
  } {
    const spec = BOLD_GAMBIT_BY_CONTEXT[context];
    const done = this.state.completedGambitIds ?? [];
    if (done.includes(checkKey)) {
      return {
        ok: false,
        alreadyDone: true,
        passed: false,
        chance: 0,
        title: 'Already Attempted',
        text: 'That moment has already passed into Toronno folklore.',
        cashAwarded: 0,
        nourishmentAwarded: 0
      };
    }
    const aspects = this.getPlayerAspects();
    const chance = computeBoldGambitChance(
      aspects[spec.aspect] ?? 0,
      spec.difficulty,
      this.state.organicNourishment ?? 68
    );
    const roll = typeof forcedRoll === 'number' ? forcedRoll : Math.random() * 100;
    const passed = roll < chance;
    const cashAwarded = passed ? spec.successCash : spec.failCash;
    const nourishmentAwarded = passed ? spec.successNourishment : spec.failNourishment;

    this.state.completedGambitIds = [...done, checkKey];
    if (cashAwarded > 0) {
      this.state.dollars = (this.state.dollars ?? 0) + cashAwarded;
    }
    if (nourishmentAwarded > 0) {
      this.restoreNourishment(nourishmentAwarded);
    }
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      passed,
      chance,
      title: passed ? spec.successTitle : spec.failTitle,
      text: passed ? spec.successText : spec.failText,
      cashAwarded,
      nourishmentAwarded
    };
  }

  public recordMisadventure(id: MisadventureId): boolean {
    if (!TORONNO_MISADVENTURE_BY_ID.has(id)) return false;
    const seen = this.state.seenMisadventureIds ?? [];
    const isNew = !seen.includes(id);
    if (isNew) {
      this.state.seenMisadventureIds = [...seen, id];
      this.saveToStorage();
      this.emit({ type: 'state_changed' });
    }
    return isNew;
  }

  public isTobleronnoMoodActive(nowMs = Date.now()): boolean {
    return (this.state.tobleronnoMoodUntilMs ?? 0) > nowMs;
  }

  public getTobleronnoMoodRemainingSec(nowMs = Date.now()): number {
    const rem = (this.state.tobleronnoMoodUntilMs ?? 0) - nowMs;
    return rem > 0 ? Math.ceil(rem / 1000) : 0;
  }

  public buyAndEatTobleronno(nowMs = Date.now()): { ok: boolean; message: string; remainingSec: number } {
    const cost = TOBLERONNO_SPEC.goodPriceDollars;
    const dollars = this.state.dollars ?? 0;
    if (dollars < cost) {
      return {
        ok: false,
        message: `You need $${cost} CAD for the rare Tobleronno (you currently have $${dollars}). Maybe sell a few poultry pieces first—or tell yourself you are being financially responsible.`,
        remainingSec: this.getTobleronnoMoodRemainingSec(nowMs)
      };
    }
    this.state.dollars = dollars - cost;
    this.state.tobleronnoMoodUntilMs = nowMs + TOBLERONNO_SPEC.durationMs;
    this.state.tobleronnoBarsEaten = (this.state.tobleronnoBarsEaten ?? 0) + 1;
    // Also boosts Dillon's nourishment so hunger laments step aside during his bliss!
    this.restoreNourishment(32);
    this.saveToStorage();
    this.emit({ type: 'state_changed' });
    return {
      ok: true,
      message: `Dillon sighs softly, snaps off the first golden alpine peak of the Tobleronno, and immediately forgives Switzerland everything. A warm honey-almond euphoria settles over him for the next few minutes!`,
      remainingSec: this.getTobleronnoMoodRemainingSec(nowMs)
    };
  }

  public debugForceCoalbucketMessage(): CoalbucketEntry | null {
    const all = Array.from(this.coalbucketMap.values());
    const unread = all.find((e) => !this.state.unlockedCoalbucketIds.includes(e.id));
    const pick = unread ?? all[Math.floor(Math.random() * all.length)];
    if (!pick) return null;
    if (!this.state.unlockedCoalbucketIds.includes(pick.id)) {
      this.state.unlockedCoalbucketIds.unshift(pick.id);
    }
    this.state.readCoalbucketIds = this.state.readCoalbucketIds.filter((id) => id !== pick.id);
    this.saveToStorage();
    this.emit({ type: 'disbar_new_message', entry: pick });
    this.emit({ type: 'state_changed' });
    return pick;
  }
}
