import { makeCredits } from './endingCast';
import { authenticityMusings, readingNotes, resumeMusings } from '../data/readingNotes';
import { CROWLEY_HYPNOTIST_THOUGHTS } from '../data/crowleyHypnotistLoop';
import { renderTurn } from './EncounterTurn';
import { classifieds, shoreCards } from '../data/streetPrint';
import { laycreek, laycreekMusings } from '../data/laycreek';
import { fullWalkthrough, type WalkthroughStep } from '../engine/fullWalkthrough';
import { winning } from '../data/winning';
import { stephen, stephenLines } from '../data/stephen';
import { CROW_CAW_SAMPLE_URLS } from '../audio/SoundEngine';
import { readingThought } from '../data/readingThought';
import { audiences, evasions, petitions } from '../data/twelveHours';
import { nextIssue, stories, customers, choices, rememberedLine, wireAt } from '../data/nightEdition';
import { GIFT_BOOKS, caveMessage, exhibits, cities, type Exhibit } from '../data/specialVisits';
import { GUIDE, KENNEL, subjects } from '../data/phelan';
import { isReading, readingIds } from '../data/phelanReadings';
import { availableReadings, bookmark, discussed, friendlyThoughts, knowsKennel, linesFor, nextPhelanThought, startVisit, type Topic } from '../engine/phelanVisits';
import { renderVisit, type VisitModal } from './SpecialVisits';
import { EMPORIUM, RIDDLES, talks, type Talk } from '../data/greenParsley';
import { renderHemp, type HempModal } from './GreenParsley';
import { ghostAvailable, transmissions } from '../data/uncleAl';
import { argumentsWithNollid, afterNollid, suspectCoalbucket } from '../data/nollid';
import {PaintingMusings} from './PaintingMusings';
import { endingSeal } from './endingSeal';
import { gatheringHint } from '../data/gatheringNights';
import { newReflectionDeck, portraits } from '../data/crowleyGallery';
import {animalMusings,animalThoughtGap} from '../data/animalMusings';
import {
  ASPECT_META,
  QABALAH_PATHS,
  QABALISTIC_WORLDS,
  SEPHIRAH_ORDER_ASCENDING,
  SEPHIROTH,
  getQabalahPathByCardId,
  getQabalahPathsForSephirah
} from '../data/qabalah';
import {
  BUILDINGS,
  DISTRICTS,
  PLAYER_START_POS,
  STREETS,
  TREE_OF_LIFE_POS,
  WORLD_BOUNDS,
  getBuildingById,
  ORDO, SPECIAL_BUILDINGS, getBuildingDoorPosition,
  getDistrictAt
} from '../data/worldMap';
import { COLLECTIBLES } from '../data/collectibles';
import {
  COALBUCKET_ENTRIES,
  COALBUCKET_MILESTONE_MESSAGES,
  DISBAR_CHANNEL_POSTS
} from '../data/coalbucket';
import { COALBUCKET_ZEN_BANTER } from '../data/coalbucketZenPool';
import {
  BOOKSTORES,
  BOOKSTORE_SIGHS,
  BOOK_RARITY_META,
  type BookRarity,
  CITY_INSCRIPTIONS,
  DILLON_IDEAS_SHORT_MUSINGS,
  DILLON_INNER_MONOLOGUE,
  DILLON_RARE_PHONE_THOUGHTS,
  EDGY_BOOKS,
  INTERRUPTED_EXPLANATIONS,
  ORGANIC_PRODUCE,
  POULTRY_SIDE_MISSIONS,
  PRODUCE_SHOPS,
  THELEMA_CHORUS_WAVES,
  TOBLERONNO_CONSIDER_JOKES,
  TOBLERONNO_FADE_MUSINGS,
  TOBLERONNO_POSITIVE_MUSINGS,
  TOBLERONNO_SPEC,
  TOBLERONNO_SUPER_SUGARED_INDULGENCE_MUSINGS,
  TOMATO_MISERY_LAMENTS,
  getBookRarity,
  type BookstoreSpec
} from '../data/shopsAndEvents';
import {
  computeEconomyProgress,
  getDynamicBookPrice,
  getDynamicProducePrice,
  getEconomyTier,
  getEconomyTierLabel,
  parseBaseDollar
} from '../data/economyPricing';
import { THELEMA_NIGHT_TOPICS } from '../data/thelemaTopics';
import { DEEP_DILLON_MONOLOGUE, EXTRA_RARE_PHONE_THOUGHTS, EXTRA_THELEMA_NIGHT_TOPICS } from '../data/thelemaExpanded';
import { BUILDING_PLAQUES, EXTRA_DILLON_THOUGHTS, EXTRA_POULTRY_MISSIONS } from '../data/toronnoDetails';
import { getDowntownDetailsForPlace } from '../data/downtownToronnoDetails';
import { applyTofuHtml, applyTofuText } from '../utils/tofuFilter';
import { BUILD_LABEL } from '../buildInfo';
import { BOOKSTORE_CHARACTERS, EXTRA_BOOKSTORES, EXTRA_EDGY_BOOKS } from '../data/bookstoreExpanded';
import {
  LEXICON_BOOKS,
  getBookstoreLexiconBooks,
  getLexiconBooksForBookstore,
  getLexiconBooksForCharacter,
  getLexiconBooksForPlace
} from '../data/lexiconBooks';
import {
  DILLON_SELF_BOOKS,
  DILLON_SELF_BOOK_BY_ID
} from '../data/dillonSelfBooks';
import { EXTRA_DISBAR_POSTS } from '../data/disbarExpanded';
import { EXTRA_ORGANIC_PRODUCE, STREET_CORNER_VIGNETTES } from '../data/streetVignettesExpanded';
import { CROWLEY_CORRESPONDENCE_COMPENDIUM, EXTRA_NPC_DIALOGUES_A } from '../data/crowleyLoreExpandedA';
import { EXTRA_COALBUCKET_ZEN_POOL, EXTRA_NPC_DIALOGUES_B } from '../data/crowleyLoreExpandedB';
import { BOOK_OF_LIES_CHAPTERS, CROWLEY_THIRTY_AETHYRS, HERMETIC_SEMIOTIC_AXIOMS } from '../data/crowleyAethyrsArchive';
import { DILLON_BOOKSTORE_BLUEPRINTS, GEMATRIA_EQUATIONS } from '../data/crowleyGematriaVault';
import { UNIFIED_SYSTEM_MANIFESTO, UNIFIED_SYSTEM_NODES } from '../data/unifiedSystem';
import { DILLON_NPC_EXCHANGES, DILLON_THELEMA_PREACHING } from '../data/dillonDialogues';
import {zenDialogue,choiceBeat} from './zenDialogue';
import {zenMaster,ZEN_MASTERS,ZEN_AFTERTHOUGHTS} from '../data/zenMasters';
import { EXTRA_WANDERERS, STREET_WANDERERS } from '../data/extraWanderers';
import {
  NON_FISHERMAN_NODES,
  NON_FISHERMAN_START_NODE,
  NON_FISHERMAN_WANDERER_ID
} from '../data/nonFishermanDialog';
import {
  MODEST_MOUSE_ENTITY_ID,
  MODEST_MOUSE_QUEST_ID,
  MODEST_MOUSE_RAT_IDX,
  MUSICIAN_MODEST_MOUSE_HINTS,
  getQuestNamedMouseByRatIdx
} from '../data/modestMouseQuest';
import {
  ANDY_RYAN_BILLIONAIRE_CASH_TIP,
  ANDY_RYAN_EXCHANGES,
  ANDY_RYAN_GREETINGS,
  ANDY_RYAN_NEGOTIATION_ROUNDS,
  ANDY_RYAN_RENT_PAID_GREETING,
  ANDY_RYAN_WANDERER_ID,
  DILLON_STORE_INITIAL_RENT,
  getAndyRyanNegotiationRound
} from '../data/andyRyanLandlord';
import {
  BILLIONAIRE_RARE_BOOKS,
  BILLIONAIRE_SPECS,
  getBillionaireActiveTest,
  getBillionaireById,
  isBillionaireId
} from '../data/billionairesNpcs';
import {
  HAIRY_MAGG_DILLON_REACTIONS,
  HAIRY_MAGG_ID,
  HAIRY_MAGG_OPENING_BARS,
  HAIRY_MAGG_WORD_CUES,
  pickRandomHairyMaggCues,
  pickVerseForHairyMaggCue,
  pickDrakeDissVerse,
  type HairyMaggVerse
} from '../data/hairyMaggRapper';
import {
  RAP_FEUD_BOOK,
  RAP_FEUD_BOOK_ID,
  RAP_FEUD_COMPLETE_STEP,
  RAP_FEUD_OPENING_LINE,
  RAP_FEUD_ROUNDS,
  getRapFeudStatusSummary
} from '../data/rapFeudQuest';
import {
  BARRON_OBORMA_BOOK,
  BARRON_OBORMA_BOOK_ID,
  NOBLE_SPECS,
  getNobleById,
  isNobleId
} from '../data/noblesNpcs';
import { DAYLIGHT_MUSINGS } from '../data/daylightMusings';
import { DILLON_HYPNOTISM_CROWLEY_MUSINGS } from '../data/dillonHypnotismMusings';
import {
  MYHAT_MYCANDY_ID,
  MYHAT_TRIBE_ORACLES,
  MYHAT_VANISH_LINES,
  getMyhatGreeting,
  type ToronnoTribeId
} from '../data/myhatMycandy';
import {
  CINEMA_BUILDINGS,
  CINEMA_CARTOON_REELS,
  CINEMA_DIRECTORS,
  CINEMA_DIRECTOR_BOOKS,
  CINEMA_DIRECTOR_BY_ID,
  getCinemaBuildingById
} from '../data/cinemaDirectors';
import {
  BOLD_GAMBIT_BY_CONTEXT,
  MAX_EQUIPPED_THOUGHTS,
  OCCULT_VOICE_META,
  OVERCOAT_THOUGHTS,
  TORONNO_MISADVENTURES,
  TORONNO_MISADVENTURE_BY_ID,
  computeBoldGambitChance,
  getDynamicWordOnTheStreet,
  pickOccultVoiceInterjection,
  type MisadventureId,
  type ThoughtId,
  type VoiceContextTag
} from '../data/toronnoMindAndFate';
import { THELEMA_OVERTALK_VARIANTS } from '../data/thelemaVariants';
import {
  IMMACULATE_LADY_BENCH_POS,
  IMMACULATE_LADY_COALBUCKET_MOMENTS,
  benchMoment, candleKeepsakes,
  IMMACULATE_LADY_DEVOTIONS,
  IMMACULATE_LADY_WALKING_THOUGHTS
} from '../data/immaculateLady';
import {
  DILLON_CROW_LOVE_LINES,
  EGYPTIAN_CAT_WHISPERS,
  EGYPTIAN_MOUSE_WHISPERS,
  EGYPTIAN_MYTH_FRAGMENTS
} from '../data/egyptianMythology';
import {
  SECRET_QUESTS,
  SECRET_WORLD_ENTITIES,
  getSecretQuestById,
  getSecretQuestByGiverNpcId,
  getSecretWorldEntityById,
  type SecretQuestId,
  type SecretWorldEntityId
} from '../data/secretQuests';
import { getDaytimeConversationForNpc, getGenericDaytimeName } from '../data/daytimeMundaneDialogues';
import {
  COALBUCKET_CROWLEY_RUMOR_THREADS,
  getOccasionalCrowleyWhisper
} from '../data/dillonIsCrowleyHints';
import { FINSTERGRAM_POSTS, type FinstergramFilterId } from '../data/finstergram';
import { DILLON_QUOTE_BARK_REPLIES, Y_APP_BARKS, type YTrendingHashtag } from '../data/yAppBarks';
import {
  RABBIT_APPEAL_DENIALS,
  RABBIT_REMOVED_POSTS,
  pickNextRabbitBanIndex
} from '../data/rabbitAppBans';
import {
  ASTRAL_SURGE_JOKES,
  ASTRAL_UBER_DRIVERS,
  FOREMAN_MALACHI_PTO_EXCUSES,
  MESMER_CALIBRATION_NOTES,
  createInitialPhoneAppsState,
  getNightStampCardInfo,
  renderExtendedPhoneAppScreen,
  renderNightStampCardHtml,
  type PhoneApp,
  type PhoneAppsState
} from './PhoneAppsRenderer';
import {
  mountThelemapediaOverlay,
  type ThelemapediaOverlayHandle
} from './ThelemapediaOverlay';
import { INDOOR_RESIDENTS, getIndoorResidentById } from '../data/indoorResidents';
import { CROWLEY_SALON_NPCS, PARLOUR_BUILDINGS, getSalonNpcById } from '../data/crowleySalonNpcs';
import { NEIGHBOURHOOD_HOUSES } from '../data/extraEnterableBuildings';
import { GUITAR_SAMPLE_TRACKS } from '../audio/GuitarSampleDeck';
import { GOTHIC_SUBTLE_SFX, type GothicSubtleCue, type PhoneAppSoundKey, type SoundEngine } from '../audio/SoundEngine';
import {
  CROWLEY_PRIMARY_ARCHIVES,
  CROWLEY_SCHOLARLY_FOOTNOTES,
  DILLON_BOOK_STASH_QUOTATIONS
} from '../data/crowleyScholarlyArchive';
import { COALBUCKET_BICKERING_EXCHANGES } from '../data/coalbucketBickering';
import {
  ALLEY_MARGINALIA,
  BOOKSTORE_DREAM_NAMES,
  CAT_FEED_NOTES,
  CAT_OCCULT_NAMES,
  HUNGRY_SWEATSHOP_LAMENTS,
  MARGINALIA_VARIANT_TEXTS,
  PAYPHONE_CALLS,
  PAYPHONE_SPOTS,
  PIRATE_RADIO_BULLETINS,
  TAROT_PULL_DOMAINS,
  WEATHER_MUSINGS
} from '../data/toronnoFeatures';
import type { ToronnoWeatherMode } from '../scene/ToronnoWorld';
import { getJokesForSignpost } from '../data/signpostHistoryJokes';
import { TORONTO_OSM_ROADS, getTorontoOsmTiles, latLonToMapXY } from '../data/torontoOSM';
import { renderTarotCardSVG, renderTreeOfLifeSVG } from './tarotRenderer';
import { ThelemaGatheringSim, THELEMA_WIZARDS } from '../scene/ThelemaSimulation';
import { SAVE_SLOT_IDS, getCosmeticToronnoTime, type GameStore, type SaveSlotId } from '../engine/gameState';
import { getDebugNpcRealName } from '../data/debugRealNames';
import { getRelationshipOpinionsForNpc } from '../data/npcRelationships';
import type { FloatingWorldLabel, GameSceneController } from '../scene/GameSceneController';
import type { BrowserEngineMode, BuildingId, OccultAspect, QualityTier, SephirahId, TarotCard, TarotSuit } from '../types/game';

import { closeButton, leaveButton, modalClose } from './modalClose';

type ActiveModal =
  | null
  | {
      kind: 'grimoire';
      tab: 'major' | 'tree' | 'minor' | 'unified';
      sephirahFilter: SephirahId | 'all' | 'courts';
      suitFilter: TarotSuit | 'all';
      selectedCardId: string | null;
      selectedSephirah?: SephirahId | null;
      revealFullTree?: boolean;
      revealAllMajor?: boolean;
    }
  | {
      kind: 'relics';
      tab: 'relics' | 'books' | 'notes';
    }
  | { kind: 'citadel_sealed' }
  | {
      kind: 'npc';
      memory?:string;
      npcId: string;
      stage: 'greeting' | 'talk' | 'cards' | 'ritual';
      ritualTab?: 'riddle' | 'clues';
      clueStep?: number;
      beatStep?: number;
      activeTopicReply: string | null;
      activeTopicQuote?: { text: string; author: string; source: string };
      interruptedShown?: boolean;
      interruptStep?: number;
      exchangeIdx?: number;
      selectedQuestCardId: string | null;
      ritualFeedback: string | null;
      daytimeCycle?: number;
      daytimeTopicIdx?: number | null;
      whisperStep?: 0 | 1 | 2;
    }
  | {
      kind: 'wanderer';
      wandererId: string;
      zenChoice?:number;
      cinemaTip?: boolean;
      stage: 'greeting' | 'theory' | 'interrupted' | 'secret';
      hintStep?: number;
      dialogStep?: number;
      beatStep?: number;
      secretFeedback?: string | null;
      oathFeedback?: string | null;
      oathPassed?: boolean;
      daytimeCycle?: number;
      daytimeTopicIdx?: number | null;
      whisperStep?: 0 | 1 | 2;
      nonFishermanNodeId?: string;
      nonFishermanLeadIn?: string | null;
      musicianRumorReply?: string | null;
      modestMouseLead?: boolean;
      andyExchangeIdx?: number;
      andyStep?: 0 | 1 | 2 | 3;
      andyFeedback?: string | null;
      andyNegotiateRound?: number;
      andyNegotiateChoiceIdx?: number | null;
      billionaireStage?: 'intro' | 'test' | 'wrong' | 'won';
      billionaireChoiceIdx?: number | null;
      billionaireRewardSummary?: string | null;
      hairyMaggCues?: string[];
      hairyMaggVerse?: HairyMaggVerse | null;
      hairyMaggSeenIds?: string[];
      hairyMaggBarsDropped?: number;
      nobleStageIdx?: number;
      shiftBeat?: number;
      referral?: string;
      nobleBeat?: number;
      nobleChosenOptIdx?: number | null;
      nobleRewardSummary?: string | null;
      nobleRewardClaimed?: boolean;
      myhatSelectedTribe?: ToronnoTribeId | null;
      workdsCopiumAsked?: boolean;
      said93Reply?: { dillonLine: string; confusedNpcLine: string } | null;
    }
  | {
      kind: 'quest_mouse';
      ratIdx: number;
      step: 0 | 1 | 2;
      rewarded?: boolean;
    }
  | {
      kind: 'secret_entity';
      entityId: SecretWorldEntityId;
      step: 0 | 1;
      feedback: string | null;
      rapFeudReaction?: string | null;
    }
  | {
      kind: 'immaculate_lady';
      devotionIdx: number;
      justLitCandle: boolean;
      witnessed?: boolean;
    }
  | { kind: 'saves'; fromTitle?: boolean; feedback?: string | null }
  | { kind: 'new_game_confirm'; fromTitle?: boolean; titleSnapshotHtml?: string }
  | { kind: 'tutorial'; tab?: 'basics' | 'world' | 'occult' | 'people' | 'thoughts'; page: number; tipStep?: number }
  | { kind: 'misadventure'; misadventureId: MisadventureId; reflection?: boolean }
  | {
      kind: 'cinema_director';
      directorId: string;
      cinemaId: string;
      reelId: string;
      stageIdx: number;
      chosenOptIdx: number | null;
      rewardClaimed?: boolean;
      rewardSummary?: string | null;
    }
  | { kind: 'lake_scatter_confirm'; step?: number }
  | { kind: 'quest_log'; tab: 'main' | 'side' | 'secret' | 'met' | 'activities' | 'musings'; sideFilter: 'ready' | 'active' | 'done'; hintStep?: number }
  | { kind: 'altar'; buildingId: BuildingId; feedback: string | null; noteStep?: number; shopExpanded?: boolean }
  | {
      kind: 'bookstore';
      bookstoreId: string;
      tab: 'books' | 'shopkeeper' | 'lore' | 'errands';
      shopStep: number;
      loreIdx: number;
      feedback: string | null;
      sighLine: string;
    }
  | {
      kind: 'produce';
      produceId: string;
      tab: 'browse' | 'basket' | 'trade';
      basketIds: string[];
      checkoutSummary: { items: string[]; note: string; hadTomato: boolean } | null;
      feedback: string | null;
      tomatoSpecialId: string | null;
      coffeeAvailable?: boolean;
      tobleronnoAvailable?: boolean;
      tobleronnoConsidered?: boolean;
      tobleronnoJokeIdx?: number;
      tobleronnoBought?: boolean;
      clerkStep?: 0 | 1 | 2;
      objectedToPrice?: boolean;
    }
  | VisitModal
  | HempModal
  | { kind: 'nollid'; ghost:boolean; variant:number; step:number }
  | { kind: 'customer'; index:number; book:string; answer?:number }
  | { kind: 'paper'; index:number }
  | { kind: 'payphone'; relay?:ReturnType<typeof wireAt>; spotId: string; callIdx: number; step: 0 | 1 | 2 }
  | { kind: 'marginalia'; marginaliaId: string; step: 0 | 1 }
  | { kind: 'cat_spot'; catId: string; name: string; locationLabel: string; whisperText: string; feedback: string | null }
  | { kind: 'dillon_bookstore'; feedback: string | null }
  | { kind: 'signpost'; streetLabel: string; jokeIdx: number; step: 0 | 1; beatStep?: number }
  | { kind: 'poultry_mission'; missionIdx: number; resultText: string | null; returnTo?: ActiveModal }
  | {
      kind: 'thelema';
      mode: 'overtalk' | 'topic';
      variantIndex: number;
      escalationStep: number;
      waveIndex: number;
      topicIndex: number;
      preachIdx: number | null;
      interjectShown: boolean;
      beerMsg: string | null;
    }
  | { kind: 'map' }
  | { kind: 'settings' }
  | { kind: 'debug'; progress?: WalkthroughStep; tab: 'perf' | 'buildings' | 'arcana' | 'quests' | 'npcs' | 'stats' | 'events'; feedback: string | null }
  | { kind: 'card_reveal'; card: TarotCard }
  | { kind: 'tree_milestone'; step?: number }
  | { kind: 'ending_milestone'; step?: number; pendingScatter?: boolean };

type DisbarView = 'winning' | 'archive' | 'coalbucket' | 'general-admonition' | 'occult-help-pls' | 'chicken-sightings' | 'sweatshop-venting';

const MODEST_MOUSE_PHILOSOPHER_HINTS: Record<string, string> = {
  wanderer_diogenes_di_no_genes: 'Why aren’t more animals modest, for example like mice? Ask Neil Old what he’s heard.',
  wanderer_soren_kierke_gourd: 'Modesty has gone out of fashion, but at least some mice know how to stay classy. Ask Neil Old what he’s heard.'
};

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Splits any multi-sentence speech into calm 1–2 short sentence beats (~140–175 chars max)
 * so philosophers, NPCs, and brass signposts never dump a wall of text all at once.
 */
function splitIntoCalmBeats(text: string, maxChars = 165): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [''];
  if (clean.length <= maxChars) return [clean];

  const abbrPattern = /\b(Dr|Mr|Mrs|Ms|St|Prof|Prop|Vol|No|Ch|Rev|Fig|vs|etc|[A-Z])\./g;
  const protectedText = clean
    .replace(/V\.I\.T\.R\.I\.O\.L\./g, (m) => m.replace(/\./g, '\u0001'))
    .replace(/\b([ap])\.m\./gi, (m) => m.replace(/\./g, '\u0001'))
    .replace(abbrPattern, '$1\u0001');

  const rawSentences = protectedText
    .split(/(?<=[.!?]["”’)\]]?)\s+/)
    .map((s) => s.replace(/\u0001/g, '.').trim())
    .filter(Boolean);

  const pieces: string[] = [];
  for (const s of rawSentences) {
    if (s.length <= maxChars + 35) {
      pieces.push(s);
    } else {
      const subParts = s
        .split(/(?<=;|—)\s*/)
        .map((p) => p.trim())
        .filter(Boolean);
      if (subParts.length > 1) {
        let cur = '';
        for (const p of subParts) {
          const joined = cur ? `${cur} ${p}` : p;
          if (cur && joined.length > maxChars + 20) {
            pieces.push(cur);
            cur = p;
          } else {
            cur = joined;
          }
        }
        if (cur) pieces.push(cur);
      } else {
        pieces.push(s);
      }
    }
  }

  const beats: string[] = [];
  let current = '';
  let sentenceCount = 0;
  for (const p of pieces) {
    if (!current) {
      current = p;
      sentenceCount = 1;
    } else if (sentenceCount < 2 && current.length + 1 + p.length <= maxChars) {
      current = `${current} ${p}`;
      sentenceCount += 1;
    } else {
      beats.push(current);
      current = p;
      sentenceCount = 1;
    }
  }
  if (current) beats.push(current);
  return beats.length > 0 ? beats : [clean];
}

function hashStreetLabel(label: string): number {
  let h = 2166136261;
  for (let i = 0; i < label.length; i++) {
    h ^= label.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const cinemaQuestion = 'Where do you go for a picture show?';
const cinemaTips: Partial<Record<string, { id: string; line: string; directions: boolean }>> = {
  wanderer_plato_play_dough: {
    id: 'cinema_obscura', directions: true,
    line: 'They’ve opened a cave in Queen West, Dillon. Rows of chairs, shadows on the wall. I tried to lead the audience outside and they threw popcorn at me. You’ll love it.'
  },
  wanderer_glenn_ghoul: {
    id: 'cinema_poutine', directions: true,
    line: 'Go east. Sit under the projection booth. The machine plays a perfect B-flat and once, for six glorious bars, the cartoon duck sang harmony.'
  },
  wanderer_sigmund_frayed: {
    id: 'cinema_obscura', directions: false,
    line: 'Try the little arthouse in Queen West. A man told me his nightmares had stopped. Turns out they’d moved to the late show.'
  },
  wanderer_ivan_pav_loaf: {
    id: 'cinema_poutine', directions: false,
    line: 'The east-end picture palace, every Thursday. Now whenever I smell butter I take off my hat and sit down. Terribly awkward in bakeries.'
  },
  wanderer_albert_cam_moose: {
    id: 'cinema_obscura', directions: true,
    line: 'Out west a little fellow pushes a piano uphill. The reel loops. I went back on Tuesday to see if he’d made it. Will you go and look for me?'
  },
  wanderer_mesmer_eyes: {
    id: 'cinema_poutine', directions: true,
    line: 'Take the east-end velvet seat with the loose spring. Watch the flicker. When you wake, check your pockets. Last time I found a ticket for tomorrow.'
  }
};

export class GameUI {
  private root: HTMLElement;
  private store: GameStore;
  private scene: GameSceneController;
  private sound: SoundEngine;

  private modal: ActiveModal = null;
  private introZoomActive = false;
  private introCaptionRevealTimer: number | null = null;
  private introBlackHoldTimer: number | null = null;
  private preloadLoaded = 0;
  private preloadTotal = 64;
  private preloadDone = false;
  private preloadTrackingActive = false;
  private titleAudioUnlockAttached = false;
  private typewriterTimer: number | null = null;
  private lastSpokenSignature = '';
  private lastRenderedPhoneKey = '';
  private lastRenderedModalKind = '';
  private wasPhoneOpen = false;
  private dialogZoomOn = false;
  private ridingStreetcarLabel: string | null = null;
  private currentWeatherMode: ToronnoWeatherMode = 'clear';
  private payphoneCallSeq = 0;
  private lastPhoneBuzzReason: string | null = null;
  private phoneOpen = false;
  private phoneApp: PhoneApp = 'home';
  private disbarView: DisbarView = 'coalbucket';
  private replayModal: ActiveModal | null = null;
  private readonly selectedTopics = new WeakMap<object, Map<string, Set<string>>>();
  private readonly offeredAsides = new WeakMap<NonNullable<ActiveModal>, Set<string>>();
  private archivePlayback: {
    scope: string;
    title: string;
    topicIndex: number;
    turnIndex: number;
    turns: { speaker: string; line: string; actorId: string }[];
  } | null = null;
  private archiveReturnView: DisbarView = 'coalbucket';
  private phoneState: PhoneAppsState = createInitialPhoneAppsState();
  private thelemapediaHost: HTMLDivElement | null = null;
  private thelemapediaHandle: ThelemapediaOverlayHandle | null = null;
  private gameStartedAtMs = 0;
  private showPerfHud = false;
  private worldClickCount = 0;
  private mapListTab: 'venues' | 'homes' | 'parlours' | 'cinemas' | 'landmarks' | 'shops' | 'houses' | 'books' | 'produce' | 'special' = 'houses';
  private mapZoomLevel: 1 | 1.6 | 2.4 = 1;
  private showQuestMapPins = true;
  private pinnedMapBuildingId: string | null = null;
  private zenBanterCursor = 0;
  private nextPostcardAt = 0;
  private postcardIndex = Math.floor(Math.random()*shoreCards.length);
  private laycreekCursor = 0;
  private laycreekThought = Math.floor(Math.random() * laycreekMusings.length);
  private coalbucketBickerCursor = 0;
  private activeBickerId: string | null = null;
  private coalbucketRumorCursor = 0;
  private activeRumorId: string | null = null;
  private crowLoveCursor = 0;
  private crowleyWhisperEncounters = 0;
  private immaculateLadyCoalbucketCursor = 0;
  private immaculateLadyThoughtCursor = 0;
  private catWhisperCursor = 0;
  private mouseWhisperCursor = 0;
  private tramBumpCursor = 0;
  private sighCounter = 0;
  private poultryMissionCursor = 0;
  private innerThoughtCursor = 0;
  private animalCursor = 0;
  private animalGap = 0;
  private daylightThoughtCursor = 0;
  private produceVisitCounter = 0;
  private tomatoMiseryActive = false;
  private tomatoMiseryCursor = 0;
  private pendingTomatoThought: string | null = null;
  private pendingMisadventureId: MisadventureId | null = null;
  private debugNotDieCursor = 0;
  private misadventureTimer: number | null = null;
  private lastModalClosedAtMs = 0;
  private lastMisadventureShownAtMs = 0;
  private lastGambitResult: {
    key: string;
    passed: boolean;
    title: string;
    text: string;
    cashAwarded: number;
    nourishmentAwarded: number;
  } | null = null;
  private lastRadarX = 9999;
  private lastRadarZ = 9999;
  private phoneIntroShown = false;
  private tutorialDismissed = false;
  private hudQuestsCollapsed = false;
  private thelemaAnnouncement: { name: string; x: number; z: number } | null = null;
  private trackingThelema = false;
  private tutorialOpenedPhone = false;
  private tutorialSpokeToNpc = false;
  private tutorialVisitedSecretOrShop = false;
  private coalbucketTyping = false;
  private coalbucketDelayTimer: number | null = null;
  private thelemaLiveTimer: number | null = null;
  private dillonThelemaCursor = 0;
  private fallbackThelemaSim = new ThelemaGatheringSim();
  private pendingMilestones: ('tree_milestone' | 'ending_milestone')[] = [];
  private coalbucketChat: {
    id: string;
    author: 'dillon' | 'coalbucket';
    text: string;
    explanation?: string;
    hintId?: string;
    replies?: { label: string; idx: number; explanation?: string }[];
  }[] = [];
  private nearbyPrompt: string | null = null;
  private cachedLabelsSlot: HTMLElement | null = null;
  private cachedRadarSlot: HTMLElement | null = null;
  private cachedNearbySlot: HTMLElement | null = null;
  private activeLabelPills = new Map<string, HTMLButtonElement>();
  private nextLabelIdsScratch = new Set<string>();
  private readonly labelState = new WeakMap<HTMLButtonElement, {
    x: number; y: number; opacity: number; text: string; sub?: string; accent: string; tofu: boolean;
  }>();
  private toastHost: HTMLDivElement;
  private pickupHost: HTMLDivElement;
  private thoughtHost: HTMLDivElement;
  private introWelcomeHost: HTMLDivElement;
  private cinematicTourHost: HTMLDivElement;
  private lastClockTick = -1;
  private lastEnergyStatus = '';
  private lastCoffeeSecond = -1;
  private gameStartPerfMs = performance.now();
  private cinematicTourMode: 'tree' | 'daylight' | null = null;
  private cinematicBeatSubTimer: number | null = null;
  private suppressStateRender = false;
  private lastVoicemailSig = '';
  private voicemailTimers: number[] = [];
  private thoughtFadeTimer: number | null = null;
  private thoughtClearTimer: number | null = null;
  private thoughtTypeTimer: number | null = null;
  private galleryAnnounced = false;
  private zenThoughtTimer?: number;
  private zenThoughtIndex = 0;
  private scheduleZenThought(): void {
    window.clearTimeout(this.zenThoughtTimer);
    const expires = Date.now() + 60000;
    const reflect = () => {
      if (Date.now() >= expires || this.store.state.phase === 'title') return;
      if (this.modal || this.phoneOpen || this.sixxerCinematicActive || this.cinematicTourMode ||
          this.thoughtHost.children.length || Date.now() - this.lastModalClosedAtMs < 6000) {
        this.zenThoughtTimer = window.setTimeout(reflect, 3000);
        return;
      }
      this.showInnerThought(ZEN_AFTERTHOUGHTS[this.zenThoughtIndex++ % ZEN_AFTERTHOUGHTS.length]);
    };
    this.zenThoughtTimer = window.setTimeout(reflect, 10000);
  }

  private gallerySpeaking = false;
  private readonly nextReflection = newReflectionDeck();

  private readonly paintingMusings = new PaintingMusings();

  public reflectOnPainting(index:number) {
    if (this.store.state.currentBuildingId==='hemp_emporium') {
      this.showInnerThought('An ensō. One breath, one brushstroke. I have been trying to finish the same circle with a compass for twelve years.');
      return;
    }
    const room = this.store.state.currentBuildingId;
    if (!room) return;
    const name = getBuildingById(room)?.name ?? 'this place';
    this.showInnerThought(this.paintingMusings.next(index,name));
  }

  public reflectOnPortrait(index:number) {
    const photo=portraits[index];
    const room=this.store.state.currentBuildingId;
    if (!photo || !room) return;
    if (room===ORDO.id) {
      this.gallerySpeaking=true;
      this.showInnerThought(this.nextReflection());
    } else if (room===photo.house) {
      this.showInnerThought(photo.thought);
    }
  }

  private lastThoughtClearedAtMs = 0;
  private followupRevealTimers: number[] = [];
  private musingReplayIdx = 0;
  private tobleronnoMoodWasActive = false;
  private tobleronnoMusingCursor = 0;
  private tobleronnoJokeCursor = 0;
  private thoughtShuffleBag: string[] = [];
  private revealedVoiceKey: string | null = null;
  private lastTypedDisbarDillonId = '';
  private disbarTypeTimer: number | null = null;
  private pendingDisbarScrollToLatestCb = false;
  private treeOrbitActive = false;
  private sixxerCinematicActive = false;
  private introWelcomeFallbackTimer: number | null = null;
  private introWelcomeClearTimer: number | null = null;
  private lastRadarKey = '';
  private lastRadarMarkup = '';
  private openBookReaderId: string | null = null;
  private openBookReaderCloseTimer: number | null = null;
  private conversationAside: { owner: ActiveModal; content: string } | null = null;

  private showConversationAside(content: string): void {
    if (!this.modal || !content) return;
    this.conversationAside = { owner: this.modal, content };
    this.lastSpokenSignature = '';
    this.render();
  }
  private debugButtonVisible = false;
  private debugKeyPresses: number[] = [];

  constructor(root: HTMLElement, store: GameStore, scene: GameSceneController, sound: SoundEngine) {
    this.root = root;
    this.store = store;
    this.scene = scene;
    this.sound = sound;

    // Persistent message, pickup, welcome, and inner-thought layers survive UI re-renders.
    this.toastHost = document.createElement('div');
    this.toastHost.className = 'toast-stack';
    this.pickupHost = document.createElement('div');
    this.pickupHost.className = 'pickup-stack';
    this.thoughtHost = document.createElement('div');
    this.thoughtHost.className = 'inner-thought-wrap';
    this.introWelcomeHost = document.createElement('div');
    this.introWelcomeHost.className = 'intro-welcome-wrap';
    this.cinematicTourHost = document.createElement('div');
    this.cinematicTourHost.className = 'cinematic-tour-wrap';
    document.body.appendChild(this.toastHost);
    document.body.appendChild(this.pickupHost);
    document.body.appendChild(this.thoughtHost);
    document.body.appendChild(this.introWelcomeHost);
    document.body.appendChild(this.cinematicTourHost);

    this.store.subscribe((ev) => {
      if (ev.type === 'item_collected') {
        // Route poultry and relic pickup notices to the bottom-left feed.
        if (ev.item.category === 'chicken') {
          this.pushPickupNotice(
            `🍗 +1 Unfeathered Poultry (Total: ${this.store.state.chickenCount})`,
            `“${ev.item.quote.text}” (${ev.item.quote.author})`,
            'poultry'
          );
        } else {
          this.pushPickupNotice(
            `🕯️ Relic Claimed: ${ev.item.name}`,
            `“${ev.item.quote.text}” (${ev.item.quote.author})`,
            'relic'
          );
        }
      } else if (ev.type === 'winning_message') {
        this.sound.playDisbarPing?.();
        this.lastPhoneBuzzReason = 'coalbucket · Winning · ' + ev.text;
        this.notifyDisbar('Winning',ev.text,'winning');
        return;
      } else if (ev.type === 'disbar_new_message') {
        this.sound.playDisbarPing();
        this.lastPhoneBuzzReason = `New Disbar message from coalbucket: ${ev.entry.zenParadoxTitle}`;
        this.notifyDisbar('New Disbar Message',ev.entry.zenParadoxTitle,ev.entry.id);
      } else if (ev.type === 'card_unlocked') {
        this.sound.playTarotUnlocked(ev.card.kind === 'major');
        this.scene.syncProgressVisuals();
        this.modal = { kind: 'card_reveal', card: ev.card };
      } else if (ev.type === 'tree_awakened') {
        this.sound.playTreeErupt();
        this.scene.syncProgressVisuals();
        // Queue the milestone so the player can read Atu 0 before Tree Awakening opens.
        if (this.modal?.kind === 'card_reveal' || this.modal?.kind === 'ending_milestone') {
          if (!this.pendingMilestones.includes('tree_milestone')) {
            this.pendingMilestones.push('tree_milestone');
          }
        } else {
          this.modal = { kind: 'tree_milestone', step: 0 };
        }
      } else if (ev.type === 'deck_complete_scatter_ready') {
        this.scene.syncProgressVisuals();
        this.pushToast(
          '🌊 All 78 Arcana Gathered',
          'Carry the complete deck down to Lake Aleister Pier when you are ready to let them go.',
          'gold'
        );
        this.showInnerThought(
          'All seventy-eight cards are heavy in my coat now. Whenever I am ready, I can walk down to Lake Aleister Pier and scatter them into the water.'
        );
      } else if (ev.type === 'full_deck_finale') {
        if (this.modal?.kind === 'ending_milestone' && this.modal.pendingScatter) return;
        if (this.modal?.kind === 'card_reveal' || this.modal?.kind === 'tree_milestone') {
          if (!this.pendingMilestones.includes('ending_milestone')) {
            this.pendingMilestones.push('ending_milestone');
          }
        } else {
          this.modal = { kind: 'ending_milestone', step: 0, pendingScatter: this.store.isReadyToScatterArcana() };
        }
      } else if (ev.type === 'hunger_relieved') {
        this.sound.playHungerRelief?.();
        this.pushToast('Fed again', 'Dillon is back to full walking speed.', 'gold');
        return;
      } else if (ev.type === 'toast') {
        if (ev.title.startsWith('New Ward Charted:')) {
          this.pushPickupNotice(`🗺️ ${ev.title}`, ev.body, 'relic');
        } else {
          this.pushToast(ev.title, ev.body, ev.tone ?? 'gold');
        }
      } else if (ev.type === 'state_changed') {
        if (!this.suppressStateRender) {
          this.scene.syncProgressVisuals();
        }
      }
      if (!this.suppressStateRender) {
        this.render();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (this.store.state.phase === 'title') return;
      if (this.thelemapediaHandle) return;
      if (e.key === 'Escape' && (e.repeat || e.defaultPrevented)) return;
      if (e.key === 'Escape' && this.cinematicTourMode) {
        this.scene.stopCreditsReplay?.();
        return;
      }
      if (e.key === 'Escape' && this.modal?.kind === 'ending_milestone') {
        this.closeCurrentModal();
        return;
      }
      // Keep other hotkeys out of the milestone sequence.
      if (this.cinematicTourMode || this.modal?.kind === 'ending_milestone' || this.modal?.kind === 'tree_milestone') return;
      const k = e.key.toLowerCase();
      if (k === '9' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && !e.isComposing &&
          !this.modal && !this.phoneOpen && !this.openBookReaderId && !this.pendingMisadventureId &&
          !this.sixxerCinematicActive && !this.cinematicTourMode && !this.treeOrbitActive &&
          !(e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest('select')))) {
        e.preventDefault();
        this.triggerNonDeath();
        return;
      }
      if (k === 'd' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const now = Date.now();
        this.debugKeyPresses = this.debugKeyPresses.filter((t) => now - t < 900);
        this.debugKeyPresses.push(now);
        if (this.debugKeyPresses.length >= 3) {
          this.debugKeyPresses = [];
          if (!this.debugButtonVisible) {
            this.debugButtonVisible = true;
            this.pushToast('🛠️ Debug Unlocked', 'Debug button revealed on the bottom right.', 'info');
            this.render();
          }
        }
        return;
      }
      // Prevent hotkeys from overwriting card_reveal while milestones are queued
      if (this.modal?.kind === 'card_reveal' && k !== 'escape') {
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const dir: -1 | 1 = e.key === 'ArrowLeft' ? -1 : 1;
        if (this.openBookReaderId) {
          e.preventDefault();
          this.stepOpenBookReader(dir);
          return;
        }
        if (this.modal?.kind === 'grimoire' && this.modal.selectedCardId) {
          e.preventDefault();
          this.stepGrimoireSelectedCard(dir);
          return;
        }
        return;
      }
      if (e.key === ' ') {
        if (!this.modal && !this.phoneOpen && !this.openBookReaderId) {
          e.preventDefault();
          this.triggerAmbientThought(true);
        }
        return;
      }
      if (k === 'escape') {
        if (this.archivePlayback && this.root.querySelector('.conversation-playback')) {
          this.exitArchivePlayback();
          return;
        }
        if (this.openBookReaderId) {
          this.closeBookReader();
          return;
        }
        if (this.treeOrbitActive) {
          this.scene.stopTreeAerialOrbit?.();
          return;
        }
        if (this.modal) {
          this.closeCurrentModal();
        } else if (this.phoneOpen) {
          this.spawnCloseFadeGhost('.phone-shell');
          this.phoneOpen = false;
          this.render();
        } else if (!this.sixxerCinematicActive && !this.cinematicTourMode && !this.introZoomActive && !this.pendingMisadventureId && !e.isComposing) {
          this.sound.playUiOpen?.('settings');
          this.modal = {kind:'settings'};
          this.render();
        }
      } else if (k === 'p') {
        if (this.phoneOpen) {
          this.spawnCloseFadeGhost('.phone-shell');
        }
        this.phoneOpen = !this.phoneOpen;
        if (this.phoneOpen) {
          this.tutorialOpenedPhone = true;
        }
        this.render();
      } else if (k === 'q') {
        const opening = this.modal?.kind !== 'quest_log';
        this.stopThelemaLiveTimer();
        if (opening) {
          this.sound.playUiOpen?.('grimoire');
          this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
          this.modal = { kind: 'quest_log', tab: 'main', sideFilter: 'active', hintStep: 0 };
        } else {
          this.sound.playUiClose?.();
          this.modal = null;
          this.openBookReaderId = null;
        }
        this.render();
      } else if (k === 'g') {
        if (this.modal?.kind === 'grimoire') {
          this.toggleGrimoire(this.modal.tab);
        } else if (this.store.isGrimoireRevealed()) {
          this.toggleGrimoire('major');
        } else {
          this.toggleRelics();
        }
      } else if (k === 'r' || k === 'i') {
        this.toggleRelics();
      } else if (k === 'm') {
        const opening = this.modal?.kind !== 'map';
        this.stopThelemaLiveTimer();
        if (opening) {
          this.sound.playUiOpen?.('map');
          this.sound.playGothicCue?.('page_turn', { volumeScale: 0.76 });
          this.modal = { kind: 'map' };
        } else {
          this.sound.playUiClose?.();
          this.modal = null;
          this.openBookReaderId = null;
        }
        this.render();
      } else if (k === 'o') {
        const opening = this.modal?.kind !== 'settings';
        this.stopThelemaLiveTimer();
        if (opening) {
          this.sound.playUiOpen?.('settings');
          this.modal = { kind: 'settings' };
        } else {
          this.sound.playUiClose?.();
          this.modal = null;
          this.openBookReaderId = null;
        }
        this.render();
      }
    });

    // Hide the street movement hint automatically once the player has clicked the street 3 times
    window.addEventListener('pointerdown', (e) => {
      if (this.worldClickCount >= 3 || this.store.state.phase === 'title') return;
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === 'CANVAS') {
        this.worldClickCount += 1;
        if (this.worldClickCount >= 3) {
          this.render();
        }
      }
    });

    // Animate every shop / grimoire <details class="lore-disclosure"> one block at a time when clicked open!
    this.root.addEventListener(
      'toggle',
      (ev) => {
        const det = ev.target as HTMLDetailsElement | null;
        if (!det || det.tagName !== 'DETAILS' || !det.open) return;
        if (!det.classList.contains('lore-disclosure')) return;
        if (this.isHeadlessTestEnv()) return;
        this.sound.playGothicCue?.('page_turn', { volumeScale: 0.42 });
        const children = Array.from(det.children).filter(
          (c): c is HTMLElement => c.tagName !== 'SUMMARY' && (c.textContent ?? '').trim().length > 2
        );
        if (children.length === 0) return;
        const staged = children.map((c) => {
          const isLeaf = c.children.length === 0;
          const fullText = (c.textContent ?? '').trim();
          c.style.opacity = '0';
          c.style.transform = 'translateY(5px)';
          c.style.transition = 'opacity 220ms ease, transform 220ms ease';
          if (isLeaf) c.textContent = '';
          return { el: c, isLeaf, fullText };
        });
        const showStep = (idx: number) => {
          if (idx >= staged.length || !det.open || !det.isConnected) return;
          const cur = staged[idx];
          cur.el.style.opacity = '1';
          cur.el.style.transform = 'translateY(0)';
          if (!cur.isLeaf) {
            this.sound.playTextRevealTick?.('parchment');
            window.setTimeout(() => showStep(idx + 1), 260);
            return;
          }
          const words = cur.fullText.split(/\s+/);
          if (words.length <= 2) {
            cur.el.textContent = cur.fullText;
            window.setTimeout(() => showStep(idx + 1), 180);
            return;
          }
          let wIdx = 0;
          const stepMs = Math.max(20, Math.min(36, Math.round(900 / Math.max(8, words.length))));
          const iv = window.setInterval(() => {
            if (!det.open || !cur.el.isConnected) {
              window.clearInterval(iv);
              return;
            }
            wIdx++;
            cur.el.textContent = words.slice(0, wIdx).join(' ');
            if (wIdx === 1 || wIdx % 4 === 1) {
              this.sound.playTextRevealTick?.('parchment');
            }
            if (wIdx >= words.length) {
              window.clearInterval(iv);
              cur.el.textContent = cur.fullText;
              window.setTimeout(() => showStep(idx + 1), 180);
            }
          }, stepMs);
        };
        showStep(0);
      },
      true
    );

    this.render();
  }

  public openThelemapedia(): void {
    this.sound.playUiOpen?.('grimoire');
    if (this.thelemapediaHandle) {
      this.thelemapediaHandle.destroy();
      this.thelemapediaHandle = null;
    }
    if (!this.thelemapediaHost) {
      this.thelemapediaHost = document.createElement('div');
      this.thelemapediaHost.id = 'thelemapedia-overlay-host';
      document.body.appendChild(this.thelemapediaHost);
    }
    this.thelemapediaHandle = mountThelemapediaOverlay(this.thelemapediaHost, {
      onClose: () => {
        this.thelemapediaHandle?.destroy();
        this.thelemapediaHandle = null;
      }
    });
  }

  public setTreeOrbitActive(active: boolean): void {
    if (this.treeOrbitActive === active) return;
    this.treeOrbitActive = active;
    this.render();
  }

  public setSixxerCinematicActive(active: boolean): void {
    if (this.sixxerCinematicActive === active) return;
    this.sixxerCinematicActive = active;
    if (active) {
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = false;
    }
    this.render();
  }

  public setEndingWhiteout(opacity: number): void {
    this.cinematicTourHost.classList.toggle('ending-whiteout', opacity > 0);
    this.cinematicTourHost.style.opacity = opacity > 0 ? String(opacity) : '';
  }

  public setCinematicTourMode(mode: 'tree' | 'daylight' | null): void {
    this.cinematicTourMode = mode;
    this.toastHost.hidden = mode === 'daylight';
    if (mode) {
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = false;
    } else {
      this.clearCinematicTourOverlay();
    }
    this.render();
  }

  public openLakeScatterConfirmation(): void {
    if (!this.store.isReadyToScatterArcana()) {
      this.pushToast(
        'Lake Aleister Pier',
        'You have not yet bound all seventy-eight Arcana of the Thoth deck.',
        'info'
      );
      return;
    }
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('dialog');
    this.sound.playLakeShoreWaves?.(true);
    this.modal = { kind: 'lake_scatter_confirm', step: 0 };
    this.render();
  }

  private getCosmeticClock(): string {
    const elapsedSec = Math.max(0, (performance.now() - this.gameStartPerfMs) / 1000);
    return getCosmeticToronnoTime(elapsedSec, this.store.state.phase);
  }

  private clearCinematicTourOverlay(): void {
    if (this.cinematicBeatSubTimer !== null) {
      window.clearTimeout(this.cinematicBeatSubTimer);
      this.cinematicBeatSubTimer = null;
    }
    this.setEndingWhiteout(0);
    this.cinematicTourHost.innerHTML = '';
  }

  private showCinematicTourBeat(mode: 'tree' | 'daylight', beatIdx: number): void {
    if (this.cinematicBeatSubTimer !== null) {
      window.clearTimeout(this.cinematicBeatSubTimer);
      this.cinematicBeatSubTimer = null;
    }
    const treeBeats: { kicker: string; line: string; sub?: string }[] = [
      {
        kicker: 'Atu XXI → Atu 0 Complete',
        line: 'The crimson flagstones of Queen’s Pentacle Park part beneath a sudden vertical hush.'
      },
      {
        kicker: 'The Tree of Life Awakens',
        line: 'Ten radiant Sephiroth rise above the red avenues, joined by all twenty-two blazing paths.'
      },
      {
        kicker: 'Toronno Shifts',
        line: 'Streetlamps burn clearer across the wards — yet fifty-six Minor Arcana still stir in the quiet alleys.'
      },
      {
        kicker: 'Not the End — Perhaps Just the Start',
        line: 'Surely this is not the end, and perhaps only the start. Because it is all about the start and the end.'
      }
    ];
    const daylightBeats: { kicker: string; line: string; sub?: string }[] = [
      {
        kicker: 'I · Lake Aleister Pier',
        line: 'Seventy-eight cards scatter over the lake.',
        sub: 'At last, my pockets feel light.'
      },
      {
        kicker: 'II · The Red Fog Lifts',
        line: 'The first light catches the wet roofs.',
        sub: 'Only gulls behind the clouds.'
      },
      {
        kicker: 'III · Reality, Plainly Seen',
        line: 'The 501 rattles past. Someone waves.',
        sub: 'Not nearly as bad as I feared.'
      },
      {
        kicker: 'IV · A Gentle Morning',
        line: 'The Tree still hums. Your bookshop awaits.',
        sub: 'Time to turn the key.'
      }
    ];
    const list = mode === 'tree' ? treeBeats : daylightBeats;
    const beat = list[Math.max(0, Math.min(list.length - 1, beatIdx))];
    this.cinematicTourHost.innerHTML = `
      <div class="cinematic-tour-overlay ${mode === 'daylight' ? 'is-daylight' : ''}">
        ${endingSeal(mode === 'tree' ? 'tree' : beatIdx === 0 ? 'lake' : 'sun')}
        <div class="cinematic-tour-kicker">${esc(beat.kicker)}</div>
        <div class="cinematic-tour-line">${esc(beat.line)}</div>
        ${beat.sub ? `<div class="cinematic-tour-sub">${esc(beat.sub)}</div>` : ''}
      </div>
    `;
    const overlay = this.cinematicTourHost.querySelector<HTMLElement>('.cinematic-tour-overlay');
    if (overlay) {
      window.setTimeout(() => overlay.classList.add('is-visible'), 42);
      const subEl = overlay.querySelector<HTMLElement>('.cinematic-tour-sub');
      if (subEl) {
        this.cinematicBeatSubTimer = window.setTimeout(() => {
          subEl.classList.add('is-sub-visible');
        }, 2100);
      }
    }
  }

  private startTreeAwakeningAerialSequence(): void {
    this.modal = null;
    this.openBookReaderId = null;
    this.phoneOpen = false;
    this.store.state.treeAwakenedSeen = true;
    this.store.setPhase('tree_awakened');
    this.scene.syncProgressVisuals();
    this.sound.playTreeAwakeningChoir?.(20.0);
    this.render();
    if (typeof this.scene.playTreeAwakeningTour === 'function') {
      this.scene.playTreeAwakeningTour(
        (beatIdx) => this.showCinematicTourBeat('tree', beatIdx),
        () => {
          this.clearCinematicTourOverlay();
          this.cinematicTourMode = null;
          this.pushToast(
            '🌳 The Tree of Life Stands Awakened',
            'Surely this is not the end — maybe just the start. Because it is all about the start and the end.',
            'gold'
          );
          this.render();
        }
      );
    } else {
      this.scene.playTreeAwakeningCinematic?.();
    }
  }

  private startDaylightEndingAerialSequence(): void {
    this.modal = null;
    this.openBookReaderId = null;
    this.phoneOpen = false;
    this.render();
    if (typeof this.scene.playDaylightEndingTour === 'function') {
      let credits:ReturnType<typeof makeCredits> | undefined;
      this.clearInnerThoughtImmediate();
      this.scene.playDaylightEndingTour(
        (beatIdx) => this.showCinematicTourBeat('daylight', beatIdx),
        () => {
          this.clearCinematicTourOverlay();
          this.cinematicTourMode = null;
          this.store.setPhase('modern_toronto');
          this.store.state.endingSeen = true;
          this.store.saveToStorage();
          this.scene.syncProgressVisuals();
          this.pushToast(
            '☀️ Daylight Over Toronno',
            'The seventy-eight Arcana rest beneath Lake Aleister. Seeing reality plainly as it is turns out not to be too bad at all.',
            'gold'
          );
          this.render();
        },
        (seconds,duration) => {
          credits ??= makeCredits(this.cinematicTourHost);
          credits(seconds,duration);
        }
      );
    } else {
      this.scene.startBurningFinale();
    }
  }

  /** Lifts dark hex colors (e.g. Heavy Black Velvet Offcut #292433) so item titles always have crisp WCAG contrast on dark velvet cards. */
  private ensureReadableTextHex(hex: string): string {
    const clean = (hex || '').trim().replace(/^#/, '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '#f0e2c6';
    let r = parseInt(clean.slice(0, 2), 16);
    let g = parseInt(clean.slice(2, 4), 16);
    let b = parseInt(clean.slice(4, 6), 16);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (lum >= 148) return `#${clean}`;
    const targetLum = 178;
    const blend = Math.min(0.86, Math.max(0.32, (targetLum - lum) / Math.max(1, 232 - lum)));
    r = Math.round(r + (236 - r) * blend);
    g = Math.round(g + (226 - g) * blend);
    b = Math.round(b + (246 - b) * blend);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  /** Breaks longer Coalbucket or milestone passages into clean, scannable paragraphs with empty-line breathing room. */
  private formatParagraphsHtml(text: string, maxSentencesPerPara = 2): string {
    const raw = (text || '').trim();
    if (!raw) return '';
    if (raw.includes('\n\n')) {
      return raw
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p class="cinematic-para">${esc(p)}</p>`)
        .join('');
    }
    const sentences = raw.match(/[^.!?…]+(?:[.!?…]+["”’)]*)?/g)?.map((s) => s.trim()).filter(Boolean) ?? [raw];
    if (sentences.length <= maxSentencesPerPara && raw.length < 190) {
      return `<p class="cinematic-para">${esc(raw)}</p>`;
    }
    const paragraphs: string[] = [];
    let buf: string[] = [];
    let bufLen = 0;
    for (const sent of sentences) {
      if (buf.length > 0 && (buf.length >= maxSentencesPerPara || bufLen + sent.length > 220)) {
        paragraphs.push(buf.join(' '));
        buf = [sent];
        bufLen = sent.length;
      } else {
        buf.push(sent);
        bufLen += sent.length;
      }
    }
    if (buf.length > 0) paragraphs.push(buf.join(' '));
    return paragraphs.map((p) => `<p class="cinematic-para">${esc(p)}</p>`).join('');
  }

  public isBlockingWorldClicks(): boolean {
    return Boolean(this.cinematicTourMode || this.modal || this.phoneOpen || this.thelemapediaHandle);
  }

  /** True ONLY when an opaque/full-screen menu covers the 3D scene (never during bottom-docked street dialogs like payphones or chalk rings). */
  public isFullScreenMenuOpen(): boolean {
    if (this.thelemapediaHandle || this.openBookReaderId || this.phoneOpen) return true;
    if (!this.modal) return false;
    const k = this.modal.kind;
    return (
      k === 'settings' ||
      k === 'map' ||
      k === 'saves' ||
      k === 'tutorial' ||
      k === 'grimoire' ||
      k === 'relics' ||
      k === 'quest_log' ||
      k === 'debug'
    );
  }

  private getThelemaSim(): ThelemaGatheringSim {
    return this.scene.getThelemaSim?.() ?? this.fallbackThelemaSim;
  }

  private startThelemaLiveTimer(): void {
    this.stopThelemaLiveTimer();
    this.thelemaLiveTimer = window.setInterval(() => {
      if (this.modal?.kind !== 'thelema') {
        this.stopThelemaLiveTimer();
        return;
      }
      this.getThelemaSim().stepLiveChatter();
      this.render();
      const feed = this.root.querySelector<HTMLElement>('#thelema-live-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    }, 2400);
  }

  private stopThelemaLiveTimer(): void {
    if (this.thelemaLiveTimer !== null) {
      window.clearInterval(this.thelemaLiveTimer);
      this.thelemaLiveTimer = null;
    }
  }

  private syncDialogZoom(): void {
    const wantZoom = this.modal?.kind === 'npc' || this.modal?.kind === 'wanderer';
    if (wantZoom !== this.dialogZoomOn) {
      this.dialogZoomOn = wantZoom;
      this.scene.setDialogZoom?.(wantZoom);
    }
  }

  private spawnCloseFadeGhost(selector: string): void {
    if (this.isHeadlessTestEnv()) return;
    const el = this.root.querySelector<HTMLElement>(selector);
    if (!el) return;
    const ghost = el.cloneNode(true) as HTMLElement;
    ghost.removeAttribute('id');
    ghost.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    ghost.classList.remove('is-entering');
    ghost.classList.add('ui-exit-ghost');
    ghost.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ghost);
    window.setTimeout(() => {
      ghost.remove();
    }, 190);
  }

  private closeCurrentModal(): void {
    if(this.modal?.kind==='nollid'){
      const s=this.store.state;
      const f=s.patchFlags ??= {};
      const {ghost,variant}=this.modal;
      const completed = !ghost && this.modal.step >= argumentsWithNollid[variant].length;
      const parody = completed && Math.floor(Number(f.nollidVisits || 0) / argumentsWithNollid.length) % 2 === 0;
      const thought = ghost ? transmissions[variant][3] : (parody && suspectCoalbucket[variant]) || afterNollid[variant];
      const key=ghost?'uncleAlVisits':'nollidVisits';
      f[key]=(Number(f[key])||0)+1;
      this.store.saveToStorage();
      this.scene.vanishNollid?.();
      const reflect=()=>{
        if(s!==this.store.state || s.phase==='title') return;
        if(!this.modal && !this.phoneOpen) this.showInnerThought(thought);
        else if(ghost || completed) window.setTimeout(reflect,1200);
      };
      window.setTimeout(reflect,1900);
    }
    if (this.modal && this.replayModal === this.modal) {
      this.setConversationArchiveOpen(false);
      return;
    }
    this.revealedVoiceKey = null;
    this.conversationAside = null;
    this.openBookReaderId = null;
    const closingTycoonOrLandlord =
      this.modal?.kind === 'wanderer' &&
      (isBillionaireId(this.modal.wandererId) || this.modal.wandererId === ANDY_RYAN_WANDERER_ID);
    if (this.modal?.kind === 'wanderer' && zenMaster(this.modal.wandererId) && (this.modal.dialogStep ?? 0) >= 2) {
      this.scheduleZenThought();
    }
    const contactCoalbucket=this.modal?.kind==='wanderer' && zenMaster(this.modal.wandererId)
      && !this.store.state.patchFlags?.zenDisbar && ZEN_MASTERS.every(m=>this.store.hasSpokenToNpc(m.id));
    const closingMyhat =
      this.modal?.kind === 'wanderer' && this.modal.wandererId === MYHAT_MYCANDY_ID;
    const isReplacingWithMilestone =
      (this.modal?.kind === 'card_reveal' || this.modal?.kind === 'tree_milestone') &&
      this.pendingMilestones.length > 0;
    if (this.modal && !isReplacingWithMilestone) {
      this.spawnCloseFadeGhost('.modal-backdrop, .dialog-bottom-backdrop');
    }
    this.stopThelemaLiveTimer();
    this.stopNpcTypewriter();
    this.lastSpokenSignature = '';
    this.dialogZoomOn = false;
    this.scene.setDialogZoom?.(false);
    this.sound.playUiClose?.();
    if (closingTycoonOrLandlord) {
      this.sound.playTycoonDialogueSound?.('close');
    }
    if (closingMyhat) {
      const { encounterCount, nextSpot } = this.store.completeMyhatDialogueAndRelocate();
      this.scene.playMyhatDustVanish?.(nextSpot.x, nextSpot.z);
      this.store.discoverThought('thought_velvet_passive_resistance');
      const line = MYHAT_VANISH_LINES[(encounterCount - 1) % MYHAT_VANISH_LINES.length];
      this.pushToast('🕊️ Myhat Mycandy Dissolves Into Dust', line, 'gold');
    }
    this.lastModalClosedAtMs = Date.now();
    if (isReplacingWithMilestone) {
      const next = this.pendingMilestones.shift()!;
      this.modal = next === 'ending_milestone'
        ? {kind: next, step: 0, pendingScatter: this.store.isReadyToScatterArcana()}
        : {kind: next, step: 0};
    } else {
      this.modal = null;
    this.openBookReaderId = null;
    }
    if(contactCoalbucket){
      const flags=this.store.state.patchFlags??={};
      flags.zenDisbar=true;
      this.store.saveToStorage();
      this.phoneOpen=true;
      this.phoneApp='disbar';
      this.disbarView='coalbucket';
      this.pendingDisbarScrollToLatestCb=true;
      this.coalbucketChat.push({
        id:'zen-dillon',author:'dillon',
        text:'I walked the whole edge of Toronno. Five Zen Masters. I couldn’t get a single one to hear me out about Thelema. What did I miss?'
      });
      this.pushCoalbucketDelayed({id:'zen-coalbucket',author:'coalbucket',explanation:'',
        text:'You should’ve just stayed with Ewk instead.'});
      return;
    }
    this.render();
    if (!this.modal && this.pendingTomatoThought) {
      const thought = this.pendingTomatoThought;
      this.pendingTomatoThought = null;
      this.showInnerThought(thought);
    }
    if (!this.modal && this.pendingMisadventureId) {
      this.schedulePendingMisadventure(950);
    }
  }

  /**
   * Queues a comically non-fatal Toronno detour plaque without EVER overlapping an active modal,
   * phone, or cinematic. Waits a calm breathing interval after dialogs close before appearing.
   */
  public queueMisadventure(id: MisadventureId, forceEvenIfSeen = false): void {
    const spec = TORONNO_MISADVENTURE_BY_ID.get(id);
    if (!spec) return;
    const isNew = this.store.recordMisadventure(id);
    if (!isNew && !forceEvenIfSeen) return;

    const now = Date.now();
    // Keep dust-off detours rare & earned (at least 4 minutes between natural triggers!)
    if (!forceEvenIfSeen && now - this.lastMisadventureShownAtMs < 240_000 && !this.isHeadlessTestEnv()) {
      return;
    }
    if (forceEvenIfSeen && this.isHeadlessTestEnv()) {
      this.pendingMisadventureId = null;
      this.modal = { kind: 'misadventure', misadventureId: id };
      this.lastMisadventureShownAtMs = now;
      this.sound.playMisadventureChime?.(Boolean(spec.isNonDeathParody));
      this.render();
      return;
    }
    this.pendingMisadventureId = id;
    if (!this.modal && !this.phoneOpen && !this.sixxerCinematicActive && !this.cinematicTourMode) {
      this.schedulePendingMisadventure(forceEvenIfSeen ? 120 : 850);
    }
  }

  private schedulePendingMisadventure(delayMs: number): void {
    if (this.misadventureTimer !== null) {
      window.clearTimeout(this.misadventureTimer);
      this.misadventureTimer = null;
    }
    const showNow = () => {
      this.misadventureTimer = null;
      const nextId = this.pendingMisadventureId;
      if (!nextId) return;
      if (this.modal || this.phoneOpen || this.sixxerCinematicActive || this.cinematicTourMode || this.treeOrbitActive) {
        return;
      }
      const spec = TORONNO_MISADVENTURE_BY_ID.get(nextId);
      if (!spec) return;
      this.pendingMisadventureId = null;
      this.lastMisadventureShownAtMs = Date.now();
      this.modal = { kind: 'misadventure', misadventureId: nextId };
      this.sound.playMisadventureChime?.(Boolean(spec.isNonDeathParody));
      this.render();
    };
    if (this.isHeadlessTestEnv()) {
      showNow();
    } else {
      this.misadventureTimer = window.setTimeout(showNow, delayMs);
    }
  }

  private resetTransientUiState(): void {
    this.resumeThought=null;
    this.nextVisitCheck=0;
    this.quietUntil = 0;
    this.lastThoughtClearedAtMs = 0;
    this.lastModalClosedAtMs = 0;
    this.cancelPendingTimers();
    this.scene.cancelBurningFinale?.();
    this.clearInnerThoughtImmediate();
    this.clearIntroWelcomeImmediate();
    if (this.thelemapediaHandle) {
      this.thelemapediaHandle.destroy();
      this.thelemapediaHandle = null;
    }
    this.modal = null;
    this.openBookReaderId = null;
    this.dialogZoomOn = false;
    this.scene.setDialogZoom?.(false);
    this.ridingStreetcarLabel = null;
    this.lastPhoneBuzzReason = null;
    this.phoneOpen = false;
    this.phoneApp = 'home';
    this.disbarView = 'coalbucket';
    this.replayModal = null;
    this.archivePlayback = null;
    this.archiveReturnView = 'coalbucket';
    this.phoneState = createInitialPhoneAppsState();
    this.coalbucketChat = [];
    this.activeBickerId = null;
    this.activeRumorId = null;
    window.clearTimeout(this.zenThoughtTimer);
    this.gallerySpeaking=false;
    this.galleryAnnounced=false;
    this.pinnedMapBuildingId = null;
    this.tomatoMiseryActive = false;
    this.tomatoMiseryCursor = 0;
    this.pendingTomatoThought = null;
    this.worldClickCount = 0;
    this.tutorialDismissed = false;
    this.hudQuestsCollapsed = false;
    this.thelemaAnnouncement = null;
    this.stopThelemaTracking();
    this.tutorialOpenedPhone = false;
    this.tutorialSpokeToNpc = false;
    this.tutorialVisitedSecretOrShop = false;
    this.phoneIntroShown = false;
    this.crowleyWhisperEncounters = 0;
    this.payphoneCallSeq = 0;
    this.lastRadarKey = '';
    this.lastRadarMarkup = '';
    this.pendingMilestones = [];
    this.debugButtonVisible = false;
    this.debugKeyPresses = [];
  }

  private cancelPendingTimers(): void {
    this.stopThelemaLiveTimer();
    this.stopNpcTypewriter();
    this.lastSpokenSignature = '';
    if (this.coalbucketDelayTimer !== null) {
      window.clearTimeout(this.coalbucketDelayTimer);
      this.coalbucketDelayTimer = null;
      this.coalbucketTyping = false;
    }
    this.pendingMilestones = [];
  }

  private isHeadlessTestEnv(): boolean {
    return typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent || '');
  }

  private stopNpcTypewriter(): void {
    if (this.typewriterTimer !== null) {
      window.clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
    }
    if (this.followupRevealTimers.length > 0) {
      for (const tid of this.followupRevealTimers) {
        window.clearTimeout(tid);
        window.clearInterval(tid);
      }
      this.followupRevealTimers = [];
    }
    this.sound.stopNpcGibberish?.();
  }

  // Clues guide this play session only. Loading a save replaces the state object.
  private mouseClueSession = new WeakSet<GameStore['state']>();

  private displaySecretStep(id: SecretQuestId) {
    const step = this.store.getActiveSecretQuestStep(id);
    return id === MODEST_MOUSE_QUEST_ID && step === 2 && this.mouseClueSession.has(this.store.state) ? 3 : step;
  }

  private formatCompassBearing(fromX: number, fromZ: number, toX: number, toZ: number): string {
    const dx = toX - fromX;
    const dz = toZ - fromZ;
    const dist = Math.round(Math.hypot(dx, dz));
    if (dist < 3) return 'right here';
    const deg = ((Math.atan2(dx, -dz) * 180) / Math.PI + 360) % 360;
    const dirs = [
      { arrow: '↑', name: 'N' },
      { arrow: '↗', name: 'NE' },
      { arrow: '→', name: 'E' },
      { arrow: '↘', name: 'SE' },
      { arrow: '↓', name: 'S' },
      { arrow: '↙', name: 'SW' },
      { arrow: '←', name: 'W' },
      { arrow: '↖', name: 'NW' }
    ];
    const d = dirs[Math.round(deg / 45) % 8];
    return `${d.arrow} ${d.name} · ${dist}m`;
  }

  private collectSequentialFollowups(primaryEl: HTMLElement): {
    el: HTMLElement;
    textEl: HTMLElement | null;
    fullText: string;
    isRichHtml?: boolean;
  }[] {
    const scope =
      primaryEl.closest<HTMLElement>('.dialog-bottom-box') ??
      primaryEl.closest<HTMLElement>('.modal-box') ??
      this.root;
    const primaryCard = primaryEl.closest<HTMLElement>('.rpg-dialog-card, .dialogue-bubble');
    const seen = new Set<HTMLElement>();
    const out: { el: HTMLElement; textEl: HTMLElement | null; fullText: string; isRichHtml?: boolean }[] = [];

    const addCandidate = (container: HTMLElement, textEl: HTMLElement | null) => {
      if (container === primaryCard || container.closest('[data-turn-hidden]')) return;
      if (textEl && (textEl === primaryEl || primaryEl.contains(textEl) || textEl.contains(primaryEl))) return;
      if (seen.has(container) || (textEl && seen.has(textEl))) return;
      const target = textEl ?? container;
      const txt = (target.textContent ?? '').trim();
      if (txt.length <= 4) return;
      seen.add(container);
      if (textEl) seen.add(textEl);
      if (target.children.length > 0) {
        // Rich inline HTML (e.g. <strong>Quiet Counsel:</strong> or gambit outcome): smooth delayed fade-in instead of skipping!
        out.push({ el: container, textEl: null, fullText: txt, isRichHtml: true });
      } else {
        out.push({ el: container, textEl: target, fullText: txt });
      }
    };

    // Walk all cards & dialogue bubbles AFTER primaryCard in exact top-to-bottom DOM reading order
    const allBlocks = Array.from(scope.querySelectorAll<HTMLElement>('.rpg-dialog-card, .dialogue-bubble'));
    const primaryIdx = primaryCard ? allBlocks.indexOf(primaryCard) : -1;
    if (primaryIdx >= 0) {
      for (let i = primaryIdx + 1; i < allBlocks.length; i++) {
        const blk = allBlocks[i];
        const line = blk.querySelector<HTMLElement>('.rpg-dialog-line');
        addCandidate(blk, line ?? blk);
      }
    } else {
      const explicitFollowups = Array.from(scope.querySelectorAll<HTMLElement>('.dillon-followup-thought'));
      for (const f of explicitFollowups) {
        const innerLine = f.querySelector<HTMLElement>('.rpg-dialog-line') ?? f;
        addCandidate(f, innerLine);
      }
    }

    return out;
  }

  private lockElementHeightForTyping(el: HTMLElement): void {
    const h = el.getBoundingClientRect().height;
    if (h > 4) {
      el.style.minHeight = `${Math.ceil(h)}px`;
    }
    const card = el.closest<HTMLElement>('.rpg-dialog-card, .dialogue-bubble, .disbar-msg');
    if (card) {
      const ch = card.getBoundingClientRect().height;
      if (ch > 8) {
        card.style.minHeight = `${Math.ceil(ch)}px`;
      }
    }
  }

  private stageSequentialFollowups(
    followups: { el: HTMLElement; textEl: HTMLElement | null; fullText: string; isRichHtml?: boolean }[]
  ): void {
    for (const f of followups) {
      if (f.textEl) this.lockElementHeightForTyping(f.textEl);
      f.el.style.opacity = '0';
      f.el.style.transform = 'translateY(6px)';
      f.el.style.transition = 'opacity 240ms ease, transform 240ms ease';
      if (f.textEl && !f.isRichHtml) {
        f.textEl.textContent = '';
      }
    }
  }

  private finishAllFollowupsImmediately(
    followups: { el: HTMLElement; textEl: HTMLElement | null; fullText: string; isRichHtml?: boolean }[]
  ): void {
    for (const f of followups) {
      if (!f.el.isConnected) continue;
      f.el.style.opacity = '1';
      f.el.style.transform = 'translateY(0)';
      if (f.textEl && !f.isRichHtml) {
        f.textEl.textContent = f.fullText;
        f.textEl.classList.remove('is-typing');
      }
    }
  }

  private runSequentialFollowups(
    followups: { el: HTMLElement; textEl: HTMLElement | null; fullText: string; isRichHtml?: boolean }[],
    tickStyle: 'chalk' | 'parchment' | 'brass' | 'candle' | 'stone',
    npcSpeakerId?: string,
    npcIsSilentMime = false
  ): void {
    if (followups.length === 0) return;

    const revealIndex = (idx: number) => {
      if (idx >= followups.length) return;
      const item = followups[idx];
      if (!item.el.isConnected) return;

      const startTimer = window.setTimeout(() => {
        if (!item.el.isConnected) return;
        item.el.style.opacity = '1';
        item.el.style.transform = 'translateY(0)';
        if (item.isRichHtml || !item.textEl || !item.textEl.isConnected) {
          this.sound.playTextRevealTick?.(tickStyle);
          const nextT = window.setTimeout(() => revealIndex(idx + 1), 280);
          this.followupRevealTimers.push(nextT);
          return;
        }
        const speakerHeader = (item.el.querySelector('.rpg-speaker-name')?.textContent ?? '').trim();
        const isOccultVoice = speakerHeader.startsWith('✦');
        const isDillonVoice =
          !isOccultVoice &&
          (item.el.classList.contains('dillon-followup-thought') ||
            /^dillon\b/i.test(speakerHeader) ||
            /^dillon\s*:/i.test(item.fullText));
        const isNpcSpokenFollowup =
          !isDillonVoice &&
          !isOccultVoice &&
          Boolean(npcSpeakerId) &&
          item.el.classList.contains('rpg-dialog-card') &&
          speakerHeader.length > 0;
        const words = item.fullText.split(/\s+/);
        if (words.length <= 2) {
          item.textEl.textContent = item.fullText;
          revealIndex(idx + 1);
          return;
        }
        const stepMs = Math.max(24, Math.min(44, Math.round(1280 / Math.max(8, words.length))));
        const estDur = Math.min(1.65, Math.max(0.42, (words.length * stepMs) / 1000));
        if (isDillonVoice || (isNpcSpokenFollowup && npcSpeakerId && !npcIsSilentMime))
          this.scene.cueSpeech?.(isDillonVoice ? 'dillon' : npcSpeakerId!, estDur);
        if (isDillonVoice) {
          this.sound.playDillonGibberish?.(estDur);
        } else if (isNpcSpokenFollowup && npcSpeakerId && !npcIsSilentMime) {
          this.sound.playNpcGibberish?.(npcSpeakerId, estDur);
        }
        item.textEl.classList.add('is-typing');
        let wordIdx = 0;
        let pauseTicks = 0;
        const textEl = item.textEl;
        const iv = window.setInterval(() => {
          if (!textEl.isConnected) {
            window.clearInterval(iv);
            return;
          }
          if (pauseTicks > 0) {
            pauseTicks--;
            return;
          }
          wordIdx++;
          textEl.textContent = words.slice(0, wordIdx).join(' ');
          const w = words[wordIdx - 1] ?? '';
          if (
            !isDillonVoice &&
            (!isNpcSpokenFollowup || npcIsSilentMime) &&
            (wordIdx === 1 || wordIdx % 3 === 1 || /[.!?:;]$/.test(w))
          ) {
            this.sound.playTextRevealTick?.(tickStyle);
          }
          if (/[.!?]["”’]?$/.test(w) && wordIdx < words.length) {
            pauseTicks = 2;
          }
          if (wordIdx >= words.length) {
            window.clearInterval(iv);
            textEl.textContent = item.fullText;
            textEl.classList.remove('is-typing');
            if (isDillonVoice) this.sound.stopDillonGibberish?.();
            if (isNpcSpokenFollowup) this.sound.stopNpcGibberish?.();
            revealIndex(idx + 1);
          }
        }, stepMs);
        this.followupRevealTimers.push(iv);
      }, 220);
      this.followupRevealTimers.push(startTimer);
    };

    revealIndex(0);
  }

  // Pagination is local to this view. Only the original actions can advance a quest.
  // Side branches replace the body, but the parent page belongs to this
  // conversation. Neither a different NPC nor another save inherits it.
  private readonly pagesByDialog=new WeakMap<NonNullable<ActiveModal>,Map<string,number>>();
  private rememberPage(owner:ActiveModal,key:string,index:number){
    if (!owner) return;
    let pages=this.pagesByDialog.get(owner);
    if(!pages)this.pagesByDialog.set(owner,pages=new Map());
    pages.set(key,index);
  }
  private turnPage?: { owner: ActiveModal; signature: string; index: number };

  private prepareConversationTurns(): void {
    const m = this.modal;
    if (!m || m === this.replayModal) return;
    if (this.conversationAside?.owner === m) {
      this.root.querySelector('.dialog-bottom-box .modal-body')?.classList.add('conversation-panel');
      return;
    }
    if (!(m.kind === 'bookstore' && m.tab === 'shopkeeper') &&
        !(m.kind === 'produce' && m.tab === 'trade') &&
        !['npc','wanderer','secret_entity','quest_mouse','nollid','customer','payphone','cinema_director','immaculate_lady'].includes(m.kind)) return;
    const body = this.root.querySelector<HTMLElement>(':is(.dialog-bottom-box,.modal-box) .modal-body');
    if (!body) return;
    body.classList.add('conversation-panel');
    const selector = '.rpg-dialog-card, .dialogue-bubble';
    const cards = Array.from(body.querySelectorAll<HTMLElement>(selector)).filter(card =>
      !card.parentElement?.closest(selector) && !card.closest('details,[hidden]') &&
      !card.querySelector('button,input,select,[data-action]') && card.textContent?.trim());
    if (cards.length < 2) {
      this.turnPage = undefined;
      return;
    }
    const signature = JSON.stringify(cards.map(card => card.textContent));
    if (this.turnPage?.owner !== m || this.turnPage.signature !== signature) {
      const priority = cards.findIndex(card => card.dataset.speakPriority === '1');
      this.turnPage = { owner: m, signature, index: this.pagesByDialog.get(m)?.get(signature) ?? Math.max(0, priority) };
    }
    this.turnPage.index = Math.min(cards.length - 1, Math.max(0, this.turnPage.index));
    const { index } = this.turnPage;
    this.rememberPage(m,signature,index);
    const last = index === cards.length - 1;
    cards.forEach((card, i) => card.toggleAttribute('data-turn-hidden', i !== index));
    if (!last) {
      // Keep choices attached to their original handlers until the exchange is complete.
      for (const control of body.querySelectorAll<HTMLElement>('.dialog-action-deck,.dialog-actions-primary,.hairy-magg-cue-section,[data-action]')) {
        if (!control.contains(cards[index]) && !control.matches('[data-action="close-modal"],[data-action="conversation-archive"]'))
          control.toggleAttribute('data-turn-hidden', true);
      }
    }
    cards[index].insertAdjacentHTML('afterend', `<div class="conversation-pager">
      ${index ? '<button class="btn-secondary" data-action="dialog-turn-prev">← Previous</button>' : ''}
      <span>${index + 1} / ${cards.length}</span>
      ${last ? '' : '<button class="btn-primary" data-action="dialog-turn-next">Continue →</button>'}
    </div>`);
  }

  private startNpcTypewriterIfNeeded(): void {
    if (!this.modal) {
      this.stopNpcTypewriter();
      this.lastSpokenSignature = '';
      return;
    }

    // 0. DRAMATIC ANIMATED REVEAL (Tree Awakening, Real End & Lake Pier Threshold — unhurried, with subtle text sounds!)
    if (
      this.modal.kind === 'tree_milestone' ||
      this.modal.kind === 'ending_milestone' ||
      this.modal.kind === 'lake_scatter_confirm'
    ) {
      const box = this.root.querySelector<HTMLElement>('.cinematic-milestone-box');
      if (!box) return;
      const paraEls = Array.from(box.querySelectorAll<HTMLElement>('.cinematic-para')).filter(
        (el) => (el.textContent ?? '').trim().length > 2
      );
      const actionBar = box.querySelector<HTMLElement>('[data-milestone-actions]');
      if (paraEls.length === 0) return;

      const sig = `cinematic|${this.modal.kind}|${this.modal.step ?? 0}|${paraEls.map((p) => p.textContent).join('|')}`;
      if (sig === this.lastSpokenSignature) {
        // Critical fix: if a background re-render recreated the modal DOM, never leave Continue locked!
        if (actionBar) {
          actionBar.inert = false;
          actionBar.classList.remove('milestone-actions-locked');
          actionBar.classList.add('milestone-actions-ready');
        }
        return;
      }
      this.lastSpokenSignature = sig;
      this.stopNpcTypewriter();

      if (this.isHeadlessTestEnv() || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        if (actionBar) {
          actionBar.inert = false;
          actionBar.classList.remove('milestone-actions-locked');
          actionBar.classList.add('milestone-actions-ready');
        }
        return;
      }

      const fullTexts = paraEls.map((el) => (el.textContent ?? '').trim());
      for (const el of paraEls) {
        this.lockElementHeightForTyping(el);
        el.textContent = '';
        el.style.opacity = '0';
        el.style.transition = 'opacity 360ms ease';
      }
      if (actionBar) {
        actionBar.inert = true;
        actionBar.classList.add('milestone-actions-locked');
        actionBar.classList.remove('milestone-actions-ready');
      }

      const revealParagraph = (pIdx: number) => {
        if (pIdx >= paraEls.length) {
          const unlockTimer = window.setTimeout(() => {
            if (actionBar && actionBar.isConnected) {
              actionBar.inert = false;
              actionBar.classList.remove('milestone-actions-locked');
              actionBar.classList.add('milestone-actions-ready');
            }
          }, 340);
          this.followupRevealTimers.push(unlockTimer);
          return;
        }
        const el = paraEls[pIdx];
        const full = fullTexts[pIdx];
        const words = full.split(/\s+/);
        const startDelay = pIdx === 0 ? 480 : 420;
        const startTimer = window.setTimeout(() => {
          if (!el.isConnected) return;
          el.style.opacity = '1';
          el.classList.add('is-typing');
          let wIdx = 0;
          let pauseTicks = 0;
          const stepMs = 64; // solemn dramatic cadence
          const iv = window.setInterval(() => {
            if (!el.isConnected) {
              window.clearInterval(iv);
              return;
            }
            if (pauseTicks > 0) {
              pauseTicks--;
              return;
            }
            wIdx++;
            el.textContent = words.slice(0, wIdx).join(' ');
            const w = words[wIdx - 1] ?? '';
            if (wIdx === 1 || wIdx % 3 === 1 || /[.!?:;]$/.test(w)) {
              this.sound.playTextRevealTick?.('stone');
            }
            if (/[.!?…]["”’]?$/.test(w) && wIdx < words.length) {
              pauseTicks = 3;
            }
            if (wIdx >= words.length) {
              window.clearInterval(iv);
              el.textContent = full;
              el.classList.remove('is-typing');
              revealParagraph(pIdx + 1);
            }
          }, stepMs);
          this.followupRevealTimers.push(iv);
        }, startDelay);
        this.followupRevealTimers.push(startTimer);
      };

      revealParagraph(0);
      return;
    }

    // 1. SPOKEN NPC / WANDERER / SECRET ENTITY / QUEST MOUSE / PAYPHONE / SHOPKEEPER / DIRECTOR DIALOG -> brisk char-by-char + voice gibberish
    const isSpokenModal =
      this.modal.kind === 'npc' ||
      this.modal.kind === 'wanderer' ||
      this.modal.kind === 'secret_entity' ||
      this.modal.kind === 'quest_mouse' ||
      this.modal.kind === 'nollid' ||
      (this.modal.kind==='hemp' && !this.modal.browsing) ||
      this.modal.kind==='phelan' ||
      this.modal.kind === 'customer' ||
      this.modal.kind === 'payphone' ||
      this.modal.kind === 'cinema_director' ||
      (this.modal.kind === 'bookstore' && this.modal.tab === 'shopkeeper') ||
      (this.modal.kind === 'produce' && this.modal.tab === 'trade');

    if (isSpokenModal) {
      const speakerId =
        this.modal.kind==='nollid' ? (this.modal.ghost?'uncle_al':'nollid') :
        this.modal.kind==='hemp' ? 'greenparsley' :
        this.modal.kind==='phelan' ? 'phelan' :
        this.modal.kind==='customer' ? 'visitor_'+this.modal.index :
        this.modal.kind === 'npc'
          ? this.modal.npcId
          : this.modal.kind === 'wanderer'
            ? this.modal.wandererId
            : this.modal.kind === 'secret_entity'
              ? this.modal.entityId
              : this.modal.kind === 'quest_mouse'
                ? `quest_mouse_${this.modal.ratIdx}`
                : this.modal.kind === 'payphone'
                  ? `payphone_${this.modal.spotId}`
                  : this.modal.kind === 'cinema_director'
                    ? this.modal.directorId
                    : this.modal.kind === 'bookstore'
                      ? `bookstore_${this.modal.bookstoreId}`
                      : this.modal.kind === 'produce'
                        ? `produce_${this.modal.produceId}`
                        : 'narrator';
      const isSilentMimeDirector =
        this.modal.kind === 'cinema_director' &&
        Boolean(CINEMA_DIRECTOR_BY_ID.get(this.modal.directorId)?.isMime);

      const dialogCards = Array.from(
        this.root.querySelectorAll<HTMLElement>('.dialog-bottom-box .rpg-dialog-card, .modal-box .rpg-dialog-card')
      ).filter(card => !card.closest('[data-turn-hidden]'));
      let lineEl: HTMLElement | null = null;
      let primaryIsDillon = false;

      // 1a. If a freshly-triggered reply card is explicitly marked priority (e.g. rent haggle rebuttal, Workds copium reply,
      //     musician rumor reply), start animating right at the new card so previously-read text above stays calm!
      const priorityCard = this.root.querySelector<HTMLElement>(
        '.dialog-bottom-box [data-speak-priority="1"], .modal-box [data-speak-priority="1"]'
      );
      if (priorityCard && !priorityCard.closest('[data-turn-hidden]')) {
        const speakerLabel = (priorityCard.querySelector('.rpg-speaker-name')?.textContent ?? '').trim();
        const candidate = priorityCard.querySelector<HTMLElement>('.rpg-dialog-line') ?? priorityCard;
        if (candidate && candidate.children.length === 0 && (candidate.textContent ?? '').trim().length > 2) {
          lineEl = candidate;
          primaryIsDillon = /^dillon\b/i.test(speakerLabel);
        }
      }

      // 1b. Otherwise animate in exact top-to-bottom DOM reading order (including Dillon-first cards like rent pitches,
      //     Noble choices, Myhat questions, and core NPC exchanges) so nothing ever snaps onto screen ahead of speech!
      if (!lineEl) {
        for (const card of dialogCards) {
          const speakerLabel = (card.querySelector('.rpg-speaker-name')?.textContent ?? '').trim();
          const candidate = card.querySelector<HTMLElement>('.rpg-dialog-line');
          if (candidate && candidate.children.length === 0 && (candidate.textContent ?? '').trim().length > 2) {
            lineEl = candidate;
            primaryIsDillon = /^dillon\b/i.test(speakerLabel);
            break;
          }
        }
      }
      if (!lineEl) {
        this.stopNpcTypewriter();
        this.lastSpokenSignature = '';
        return;
      }

      const fullText = (lineEl.textContent ?? '').trim();
      const followups = this.collectSequentialFollowups(lineEl);
      const sig = `spoken|${this.modal.kind}|${primaryIsDillon ? 'dillon' : speakerId}|${fullText}|${followups.map((f) => f.fullText).join('|')}`;
      if (sig === this.lastSpokenSignature) return;
      this.lastSpokenSignature = sig;
      this.stopNpcTypewriter();

      // Brisk natural game speech cadence (~10-11ms/char, capped ~1.45s; slightly fuller cadence for Hairy Magg's 6-bar freestyle)
      const maxDurSec = speakerId === HAIRY_MAGG_ID ? 1.95 : 1.45;
      const durSec = Math.min(maxDurSec, Math.max(0.36, fullText.length * 0.0115));
      if (!isSilentMimeDirector) this.scene.cueSpeech?.(primaryIsDillon ? 'dillon' : speakerId, durSec);
      if (primaryIsDillon) {
        this.sound.playDillonGibberish?.(durSec);
      } else if (isSilentMimeDirector) {
        this.sound.playTextRevealTick?.('parchment');
      } else {
        this.sound.playNpcGibberish?.(speakerId, durSec);
      }

      if (this.isHeadlessTestEnv() || fullText.length <= 4) return;

      const targetEl = lineEl;
      this.lockElementHeightForTyping(targetEl);
      let idx = 0;
      // Cap typewriter DOM cadence at >= 36ms (~28Hz) so speech feels crisp without stalling WebGL over Firefox/Chrome
      const tickMs = 36;
      const stepChars = Math.max(2, Math.ceil((fullText.length * tickMs) / Math.max(360, durSec * 1000)));
      targetEl.textContent = '';
      targetEl.classList.add('is-typing');
      this.stageSequentialFollowups(followups);

      let finishedAll = false;
      const finishPrimary = (skipFollowups: boolean) => {
        if (this.typewriterTimer !== null) {
          window.clearInterval(this.typewriterTimer);
          this.typewriterTimer = null;
        }
        if (targetEl.isConnected) {
          targetEl.textContent = fullText;
          targetEl.classList.remove('is-typing');
        }
        this.sound.stopNpcGibberish?.();
        if (skipFollowups) {
          finishedAll = true;
          this.stopNpcTypewriter();
          this.finishAllFollowupsImmediately(followups);
        } else if (!finishedAll) {
          this.runSequentialFollowups(followups, 'parchment', speakerId, isSilentMimeDirector);
        }
      };

      const clickBox =
        targetEl.closest<HTMLElement>('.dialog-bottom-box') ??
        targetEl.closest<HTMLElement>('.modal-box') ??
        targetEl;
      clickBox.addEventListener(
        'click',
        (ev) => {
          if ((ev.target as HTMLElement | null)?.closest('button, a, input, select, summary')) return;
          finishPrimary(true);
        },
        { once: true }
      );

      this.typewriterTimer = window.setInterval(() => {
        if (!targetEl.isConnected) {
          this.stopNpcTypewriter();
          return;
        }
        idx = Math.min(fullText.length, idx + stepChars);
        targetEl.textContent = fullText.slice(0, idx);
        if (idx >= fullText.length) {
          finishPrimary(false);
        }
      }, tickMs);
      return;
    }

    // 2. NON-SPOKEN READING / INSCRIPTION MODALS (chalk marginalia, signposts, altar stones, reflections, milestones)
    // Exclude menus (settings, map, saves, debug, quest_log, grimoire, tutorial, bookstore, produce, thelema)
    const readableTickStyle: Partial<
      Record<NonNullable<ActiveModal>['kind'], 'chalk' | 'parchment' | 'brass' | 'candle' | 'stone'>
    > = {
      marginalia: 'chalk',
      signpost: 'brass',
      altar: 'stone',
      immaculate_lady: 'candle',
      cat_spot: 'parchment',
      dillon_bookstore: 'parchment',
      card_reveal: 'parchment',
      tree_milestone: 'stone',
      ending_milestone: 'stone',
      citadel_sealed: 'stone',
      poultry_mission: 'parchment',
      tutorial: 'parchment',
      bookstore: 'parchment',
      produce: 'parchment'
    };
    const tickStyle = readableTickStyle[this.modal.kind];
    if (!tickStyle) {
      this.stopNpcTypewriter();
      this.lastSpokenSignature = '';
      return;
    }

    const lineEl = ['[data-speak-priority="1"] .rpg-dialog-line', '.rpg-dialog-line', '.dialogue-bubble', '.modal-body p']
      .map(selector => Array.from(this.root.querySelectorAll<HTMLElement>(`:is(.dialog-bottom-box,.modal-box) ${selector}`))
        .find(node => !node.closest('[data-turn-hidden]')))
      .find(Boolean);
    if (!lineEl) {
      this.stopNpcTypewriter();
      this.lastSpokenSignature = '';
      return;
    }

    // Only animate plain-text elements (preserve rich inline HTML if any child elements exist)
    if (lineEl.children.length > 0) return;

    const fullText = (lineEl.textContent ?? '').trim();
    if (fullText.length <= 6) return;
    const followups = this.collectSequentialFollowups(lineEl);
    const sig = `read|${this.modal.kind}|${fullText}|${followups.map((f) => f.fullText).join('|')}`;
    if (sig === this.lastSpokenSignature) return;
    this.lastSpokenSignature = sig;
    this.stopNpcTypewriter();

    if (this.isHeadlessTestEnv()) return;

    const words = fullText.split(/\s+/);
    if (words.length <= 2) return;

    const targetEl = lineEl;
    this.lockElementHeightForTyping(targetEl);
    let wordIdx = 0;
    let pauseTicks = 0;
    targetEl.textContent = '';
    targetEl.classList.add('is-typing');
    this.stageSequentialFollowups(followups);
    const speakerCardLabel = (targetEl.closest('.rpg-dialog-card')?.querySelector('.rpg-speaker-name')?.textContent ?? '').trim();
    const isDillonNote = /^dillon\s*:/i.test(fullText) || /^dillon\b/i.test(speakerCardLabel);
    if (isDillonNote) {
      this.sound.playDillonGibberish?.(Math.min(1.6, Math.max(0.45, words.length * 0.042)));
    }

    let finishedAll = false;
    const finishRead = (skipFollowups: boolean) => {
      if (this.typewriterTimer !== null) {
        window.clearInterval(this.typewriterTimer);
        this.typewriterTimer = null;
      }
      if (targetEl.isConnected) {
        targetEl.textContent = fullText;
        targetEl.classList.remove('is-typing');
      }
      if (skipFollowups) {
        finishedAll = true;
        this.stopNpcTypewriter();
        this.finishAllFollowupsImmediately(followups);
      } else if (!finishedAll) {
        this.runSequentialFollowups(followups, 'parchment');
      }
    };

    const clickBox =
      targetEl.closest<HTMLElement>('.dialog-bottom-box') ??
      targetEl.closest<HTMLElement>('.modal-box') ??
      targetEl;
    clickBox.addEventListener(
      'click',
      (ev) => {
        if ((ev.target as HTMLElement | null)?.closest('button, a, input, select, summary')) return;
        finishRead(true);
      },
      { once: true }
    );

    // Reveal word-by-word with subtle tactile sound + short breath at sentence/line breaks (capped >= 40ms to keep 3D buttery smooth)
    const stepMs = Math.max(40, Math.min(56, Math.round(1450 / Math.max(8, words.length))));
    this.typewriterTimer = window.setInterval(() => {
      if (!targetEl.isConnected) {
        this.stopNpcTypewriter();
        return;
      }
      if (pauseTicks > 0) {
        pauseTicks--;
        return;
      }
      wordIdx++;
      const revealed = words.slice(0, wordIdx).join(' ');
      targetEl.textContent = revealed;
      // Play very subtle word tick
      const w = words[wordIdx - 1] ?? '';
      if (wordIdx === 1 || wordIdx % 2 === 1 || /[.!?:;]$/.test(w)) {
        this.sound.playTextRevealTick?.(tickStyle);
      }
      if (/[.!?]["”’]?$/.test(w) && wordIdx < words.length) {
        pauseTicks = 2;
      }
      if (wordIdx >= words.length) {
        finishRead(false);
      }
    }, stepMs);
  }

  private playClickForAction(action: string): void {
    // Skip actions that already play dedicated open/close/special cues
    if (
      action === 'close-modal' ||
      action === 'close-phone' ||
      action === 'open-grimoire' ||
      action === 'open-relics' ||
      action === 'open-map' ||
      action === 'open-quest-log' ||
      action === 'open-settings' ||
      action === 'open-debug' ||
      action === 'toggle-phone'
    ) {
      return;
    }
    if (
      action.includes('tab') ||
      action.includes('filter') ||
      action === 'disbar-view' ||
      action === 'fg-tab' ||
      action === 'map-list-tab'
    ) {
      this.sound.playActionClick?.('tab');
    } else if (
      action.startsWith('phone-') ||
      action.startsWith('cb-') ||
      action.startsWith('fg-') ||
      action.startsWith('y-') ||
      action.startsWith('rabbit-') ||
      action.startsWith('uber-') ||
      action.startsWith('tarot-pull')
    ) {
      this.sound.playActionClick?.('phone');
    } else if (
      action.includes('buy') ||
      action.includes('sell') ||
      action.includes('basket') ||
      action.includes('checkout') ||
      action.includes('poultry') ||
      action.includes('staple')
    ) {
      this.sound.playActionClick?.('shop');
    } else if (
      action.includes('ritual') ||
      action.includes('secret-') ||
      action.includes('miracle') ||
      action.includes('candle')
    ) {
      this.sound.playActionClick?.('ritual');
    } else if (
      action.includes('track') ||
      action.includes('travel') ||
      action.includes('guide-') ||
      action.includes('walk-secret') ||
      action.includes('teleport') ||
      action.includes('pin-building') ||
      action.endsWith('-next')
    ) {
      this.sound.playActionClick?.('nav');
    } else if (action.endsWith('-back') || action.includes('clear') || action.includes('reset') || action.includes('dismiss')) {
      this.sound.playActionClick?.('back');
    } else if (
      action.includes('toggle') ||
      action.includes('quality') ||
      action.includes('engine') ||
      action.includes('mute') ||
      action.includes('mood') ||
      action.includes('weather') ||
      action.includes('save-slot') ||
      action.includes('load-slot')
    ) {
      this.sound.playActionClick?.('toggle');
    } else if (
      action.includes('book') ||
      action.includes('thelemapedia') ||
      action.includes('lore') ||
      action.includes('stash') ||
      action.includes('card')
    ) {
      this.sound.playActionClick?.('book');
    } else if (action.startsWith('npc-') || action.startsWith('wanderer-') || action.startsWith('thelema-')) {
      this.sound.playActionClick?.('dialog');
    } else {
      this.sound.playActionClick?.('default');
    }
  }

  public setNearbyPrompt(prompt: string | null): void {
    if (this.nearbyPrompt === prompt) return;
    this.nearbyPrompt = prompt;
    if (!this.cachedNearbySlot || !this.cachedNearbySlot.isConnected) {
      this.cachedNearbySlot = this.root.querySelector<HTMLElement>('#nearby-prompt-slot');
    }
    if (this.cachedNearbySlot) {
      this.cachedNearbySlot.innerHTML = prompt ? `<div class="nearby-prompt">${esc(prompt)}</div>` : '';
    }
  }

  private nextVisitCheck=0;
  private resumeThought:string|null=null;
  private checkVisitThoughts(now:number) {
    if(this.introWelcomeHost.children.length || this.store.state.phase==='title' || this.store.state.phase==='burning_finale') return;
    if(this.resumeThought) {
      this.showInnerThought(this.resumeThought);
      this.resumeThought=null;
      return;
    }
    const event=this.store.nextVisitEvent(now);
    if(event==='cave-message'){
      this.sound.playDisbarPing?.();
      this.lastPhoneBuzzReason='coalbucket · '+caveMessage;
      this.notifyDisbar('Man Cave',caveMessage,'cave');
    } else if(event) this.showInnerThought(event);
    else if(now>=this.quietUntil && this.scene.getWayfinderTarget?.()?.buildingId!==KENNEL.id) {
      const owner=this.store.state;
      const thought=nextPhelanThought(owner,now,this.gameStartedAtMs);
      if(!thought) return;
      this.showInnerThought(thought);
      this.pushToast('🎸 Phelan’s Guitar Kennel','Visit Phelan · Directions available in the Quest Log','info',{
        label:'Track Phelan',run:()=>{
          if(owner===this.store.state && !this.modal && !this.phoneOpen) this.trackVisit(KENNEL);
        }
      });
    }
  }
  public updateOverlay(labels: FloatingWorldLabel[], playerX: number, playerZ: number): void {
    const now=Date.now();
    if(now>=this.nextVisitCheck && !this.modal && !this.phoneOpen && !this.thoughtHost.children.length &&
       !this.sixxerCinematicActive && !this.cinematicTourMode && !this.treeOrbitActive){
      this.nextVisitCheck=now+1500;
      this.checkVisitThoughts(now);
    }
    const visit=this.scene.getWayfinderTarget?.();
    if (visit?.source==='visit' && !this.store.state.currentBuildingId) {
      const label=this.root.querySelector('#hud-visit-bearing');
      const bearing=this.formatCompassBearing(playerX,playerZ,visit.x,visit.z);
      if(label && label.textContent!==bearing) label.textContent=bearing;
    }
    if (this.trackingThelema) {
      if (this.isThelemaTrackingExpired()) {
        this.stopThelemaTracking();
        this.thelemaAnnouncement = null;
        this.render();
      } else if (!this.store.state.currentBuildingId) {
        const door = this.scene.getThelemaDoorWorldPos?.() ?? this.thelemaAnnouncement!;
        const label = this.root.querySelector('#hud-thelema-bearing');
        const bearing = this.formatCompassBearing(playerX, playerZ, door.x, door.z);
        if (label && label.textContent !== bearing) label.textContent = bearing;
      }
    }
    if (this.store.state.phase === 'title') return;

    if (this.store.state.activeSecretQuestId === MODEST_MOUSE_QUEST_ID &&
        this.store.state.trackedQuestKind === 'secret' && !this.store.state.currentBuildingId) {
      const label = this.root.querySelector('#hud-secret-bearing');
      const mouse = label && this.scene.getQuestMouseWorldPos?.(MODEST_MOUSE_RAT_IDX);
      if (label && mouse) {
        const bearing = this.formatCompassBearing(playerX, playerZ, mouse.x, mouse.z);
        if (label.textContent !== bearing) label.textContent = bearing;
      }
    }

    const energy = this.store.getOrganicNourishment();
    const status = energy + ':' + this.store.coffeeBoost();
    if (this.lastEnergyStatus !== status) {
      this.lastEnergyStatus = status;
      const chip = this.root.querySelector('[data-energy]');
      if (chip) chip.textContent = energy + '%';
      const hunger = this.root.querySelector('[data-hunger]');
      if (hunger) hunger.innerHTML = this.hungerHud();
    }
    const second = Math.floor(Date.now() / 1000);
    if (this.lastCoffeeSecond !== second) {
      this.lastCoffeeSecond = second;
      const coffee = this.root.querySelector<HTMLElement>('[data-coffee]');
      if (coffee && (coffee.textContent || this.store.coffeeBoost())) coffee.textContent = this.coffeeHud();
      this.updateCoffee();
    }

    // Advance the HUD and phone without rebuilding either panel or resetting dialogue.
    const tick = Math.floor((performance.now() - this.gameStartPerfMs) / 3000);
    if (tick !== this.lastClockTick) {
      this.lastClockTick = tick;
      const time = this.getCosmeticClock();
      this.root.querySelectorAll('[data-game-clock]').forEach(el => { el.textContent = time; });
    }

    if (!this.cachedLabelsSlot || !this.cachedLabelsSlot.isConnected) {
      this.cachedLabelsSlot = this.root.querySelector<HTMLElement>('#world-labels-slot');
      this.activeLabelPills.clear();
    }
    const labelsSlot = this.cachedLabelsSlot;
    if (labelsSlot) {
      if (this.modal) {
        if (labelsSlot.childElementCount > 0) {
          labelsSlot.innerHTML = '';
          this.activeLabelPills.clear();
        }
      } else {
        // Reconcile floating world labels in place via O(1) Map lookup + orphan sweep (prevents stuck labels!)
        const nextIds = this.nextLabelIdsScratch;
        nextIds.clear();
        for (let i = 0; i < labels.length; i++) {
          nextIds.add(labels[i].id);
        }
        for (const [lid, pill] of this.activeLabelPills) {
          if (!pill.isConnected) this.activeLabelPills.delete(lid);
          else if (!nextIds.has(lid) && !pill.disabled) {
            pill.disabled=true;
            pill.style.pointerEvents='none';
            pill.style.opacity='0';
            window.setTimeout(()=>{
              if(!pill.disabled || this.activeLabelPills.get(lid)!==pill) return;
              pill.remove();
              this.activeLabelPills.delete(lid);
            },230);
          }
        }

        const tofuOn = Boolean(this.store.state.settings.removeChickenReferences);
        for (const l of labels) {
          // Reuse the orphan sweep's set to ignore duplicate IDs.
          if (!nextIds.delete(l.id)) continue;
          let btn = this.activeLabelPills.get(l.id);
          if (!btn) {
            btn = document.createElement('button');
            btn.className = `world-label-pill kind-${l.kind}`;
            btn.dataset.lid = l.id;
            btn.dataset.wkind = l.kind;
            btn.dataset.wtarget = l.targetId;
            const kind = l.kind;
            const targetId = l.targetId;
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              this.scene.interactByLabel(kind, targetId);
            });
            labelsSlot.appendChild(btn);
            this.activeLabelPills.set(l.id, btn);
          }
          let state = this.labelState.get(btn);
          if (!state || state.text !== l.text || state.sub !== l.sub || state.accent !== l.accent || state.tofu !== tofuOn) {
            const dispText = applyTofuText(l.text, tofuOn);
            const dispSub = l.sub ? applyTofuText(l.sub, tofuOn) : '';
            state = {text:l.text, sub:l.sub, accent:l.accent, tofu:tofuOn, x:NaN, y:NaN, opacity:NaN};
            this.labelState.set(btn, state);
            btn.style.borderColor = `${l.accent}99`;
            btn.innerHTML = `
              <div class="world-label-title" style="color:${esc(l.accent)}">${esc(dispText)}</div>
              ${dispSub ? `<div class="world-label-sub">${esc(dispSub)}</div>` : ''}
            `;
          }
          const x = Math.round(l.screenX * 10), y = Math.round(l.screenY * 10);
          if (state.x !== x || state.y !== y) {
            state.x = x;
            state.y = y;
            btn.style.transform = `translate3d(${x/10}px, ${y/10}px, 0) translate(-50%, -100%)`;
          }
          const opacity = l.opacity ?? 1;
          if (btn.disabled || state.opacity !== opacity) {
            if (btn.disabled) btn.disabled = false;
            btn.style.pointerEvents = opacity < .1 ? 'none' : '';
            btn.style.opacity = opacity.toFixed(2);
            state.opacity = opacity;
          }
        }
      }
    }

    if (!this.cachedRadarSlot || !this.cachedRadarSlot.isConnected) {
      this.cachedRadarSlot = this.root.querySelector<HTMLElement>('#mini-radar-slot');
    }
    const radarSlot = this.cachedRadarSlot;
    if (
      radarSlot &&
      !this.store.state.currentBuildingId &&
      ((playerX - this.lastRadarX) ** 2 + (playerZ - this.lastRadarZ) ** 2 > 1.56 ||
        radarSlot.childElementCount === 0)
    ) {
      this.renderMiniRadar(radarSlot, playerX, playerZ);
    }
  }

  private renderMiniRadar(radarSlot: HTMLElement, playerX: number, playerZ: number): void {
    this.lastRadarX = playerX;
    this.lastRadarZ = playerZ;
    const activeId = this.store.state.activeQuestCardId;
    const waypoint = this.scene.getWayfinderTarget?.();
    const treeVisible = Boolean(
      this.store.state.treeAwakenedSeen || this.store.getMajorCollectedCount() >= 22
    );
    const gathering = this.trackingThelema ? this.getAnnouncedThelemaSpot() : null;
    const gatheringDoor = gathering ? this.scene.getThelemaDoorWorldPos?.() ?? gathering : null;
    const cacheKey = `${waypoint?.x},${waypoint?.z}|${playerX.toFixed(2)}|${playerZ.toFixed(2)}|${activeId ?? ''}|${treeVisible ? 1 : 0}|${gatheringDoor?.x ?? ''}|${gatheringDoor?.z ?? ''}`;
    if (cacheKey === this.lastRadarKey && this.lastRadarMarkup) {
      radarSlot.innerHTML = this.lastRadarMarkup;
      return;
    }
    const scale = 1.15;
    const toRX = (x: number) => 74 + (x - playerX) * scale;
    const toRY = (z: number) => 74 + (z - playerZ) * scale;
    const activeCard = activeId ? this.store.cardMap.get(activeId) : null;
    let questDot = '';
    const radarTarget = gatheringDoor ?? waypoint ?? this.scene.getGuidancePosition?.() ?? (this.store.state.trackedQuestKind === 'none' ? null : activeCard?.quest);
    if (radarTarget) {
      const dx = radarTarget.x - playerX;
      const dz = radarTarget.z - playerZ;
      const d = Math.hypot(dx, dz);
      const clamped = Math.min(58, d * scale);
      const qx = d > 0.1 ? 74 + (dx / d) * clamped : 74;
      const qy = d > 0.1 ? 74 + (dz / d) * clamped : 74;
      questDot = `
        <circle cx="${qx.toFixed(1)}" cy="${qy.toFixed(1)}" r="8" fill="rgba(255,212,92,0.22)" />
        <polygon points="${qx.toFixed(1)},${(qy - 5.2).toFixed(1)} ${(qx + 4.4).toFixed(1)},${qy.toFixed(1)} ${qx.toFixed(1)},${(qy + 5.2).toFixed(1)} ${(qx - 4.4).toFixed(1)},${qy.toFixed(1)}" fill="#ffe07d" stroke="#8f182a" stroke-width="1.2" />
      `;
    }
    const lakeY = toRY(WORLD_BOUNDS.lakeStartZ);
    const nearbyWandererDots = STREET_WANDERERS.filter(
      (w) => Math.abs(w.pos.x - playerX) <= 64 && Math.abs(w.pos.z - playerZ) <= 64
    )
      .map(
        (w) =>
          `<circle cx="${toRX(w.pos.x).toFixed(1)}" cy="${toRY(w.pos.z).toFixed(1)}" r="2" fill="#d3b8ff" stroke="#120b1a" stroke-width="0.6" opacity="0.88" />`
      )
      .join('');
    const streetLines = STREETS.map((st) =>
      st.axis === 'ew'
        ? `<line x1="${toRX(st.start).toFixed(1)}" y1="${toRY(st.coord).toFixed(1)}" x2="${toRX(st.end).toFixed(1)}" y2="${toRY(st.coord).toFixed(1)}" stroke="#8f2035" stroke-width="2.4" stroke-linecap="round" opacity="0.78" />`
        : `<line x1="${toRX(st.coord).toFixed(1)}" y1="${toRY(st.start).toFixed(1)}" x2="${toRX(st.coord).toFixed(1)}" y2="${toRY(st.end).toFixed(1)}" stroke="#8f2035" stroke-width="2.4" stroke-linecap="round" opacity="0.78" />`
    ).join('');
    const buildingDots = BUILDINGS.filter(
      (b) => Math.abs(b.x - playerX) <= 68 && Math.abs(b.z - playerZ) <= 68
    )
      .map(
        (b) =>
          `<circle cx="${toRX(b.x).toFixed(1)}" cy="${toRY(b.z).toFixed(1)}" r="3.4" fill="${esc(b.accentColor)}" stroke="#0b0710" stroke-width="1.1" />`
      )
      .join('');
    const qpX = toRX(TREE_OF_LIFE_POS.x).toFixed(1);
    const qpY = toRY(TREE_OF_LIFE_POS.z).toFixed(1);
    const markup = `
      <svg viewBox="0 0 144 144" style="width:100%;height:100%;display:block">
        <defs>
          <radialGradient id="radar-vellum-bg" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stop-color="#1e1326" />
            <stop offset="68%" stop-color="#110a18" />
            <stop offset="100%" stop-color="#07040b" />
          </radialGradient>
          <linearGradient id="radar-lake-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1a345c" stop-opacity="0.88" />
            <stop offset="100%" stop-color="#091324" stop-opacity="0.96" />
          </linearGradient>
          <radialGradient id="radar-glass-sheen" cx="34%" cy="24%" r="68%">
            <stop offset="0%" stop-color="rgba(255,238,196,0.12)" />
            <stop offset="45%" stop-color="rgba(232,189,104,0.02)" />
            <stop offset="82%" stop-color="rgba(0,0,0,0.06)" />
            <stop offset="100%" stop-color="rgba(0,0,0,0.48)" />
          </radialGradient>
          <radialGradient id="radar-player-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255,214,122,0.55)" />
            <stop offset="100%" stop-color="rgba(255,214,122,0)" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="144" height="144" fill="url(#radar-vellum-bg)" />
        <g transform="translate(-2,-2)">
          <!-- Subtle astrolabe range ring & faint crosshair -->
          <circle cx="74" cy="74" r="42" fill="none" stroke="rgba(232,189,104,0.12)" stroke-width="0.7" stroke-dasharray="2.5 3.5" />
          <line x1="74" y1="6" x2="74" y2="142" stroke="rgba(232,189,104,0.07)" stroke-width="0.6" />
          <line x1="6" y1="74" x2="142" y2="74" stroke="rgba(232,189,104,0.07)" stroke-width="0.6" />

          ${
            lakeY < 148
              ? `<rect x="0" y="${Math.max(0, lakeY).toFixed(1)}" width="148" height="${Math.max(0, 148 - lakeY).toFixed(1)}" fill="url(#radar-lake-grad)" />
                 <line x1="0" y1="${lakeY.toFixed(1)}" x2="148" y2="${lakeY.toFixed(1)}" stroke="#6fa0cc" stroke-width="1.2" opacity="0.82" />`
              : ''
          }
          ${streetLines}
          <circle cx="${qpX}" cy="${qpY}" r="9" fill="${treeVisible ? 'rgba(232,189,104,0.28)' : 'rgba(34,78,56,0.34)'}" stroke="${treeVisible ? '#f0c96d' : 'rgba(110,186,138,0.45)'}" stroke-width="1" />
          ${nearbyWandererDots}
          ${buildingDots}
          ${questDot}

          <!-- Dillon lantern marker -->
          <circle cx="74" cy="74" r="11" fill="url(#radar-player-halo)" />
          <circle cx="74" cy="74" r="4" fill="#fff4d8" stroke="#c93448" stroke-width="1.8" />
          <circle cx="74" cy="74" r="1.4" fill="#c93448" />
        </g>

        <!-- Curved glass lens sheen + clean north marker -->
        <rect x="0" y="0" width="144" height="144" fill="url(#radar-glass-sheen)" />
        <polygon points="72,4 69.2,10.5 74.8,10.5" fill="#f2cf7e" />
        <text x="72" y="20.5" fill="#f5d993" font-size="9.5" font-weight="600" text-anchor="middle" font-family="Georgia, serif">N</text>
      </svg>
    `;
    this.lastRadarKey = cacheKey;
    this.lastRadarMarkup = markup;
    radarSlot.innerHTML = markup;
  }

  private getNpcExchanges(npcId: string) {
    return [
      ...(DILLON_NPC_EXCHANGES[npcId] ?? []),
      ...(EXTRA_NPC_DIALOGUES_A[npcId] ?? []),
      ...(EXTRA_NPC_DIALOGUES_B[npcId] ?? [])
    ];
  }

  public openCinemaDirector(directorId: string, cinemaId: string, reelId: string): void {
    const dir = CINEMA_DIRECTOR_BY_ID.get(directorId);
    if (!dir) return;
    this.suppressStateRender = true;
    try {
      this.store.recordSpokenNpc(dir.id);
    } finally {
      this.suppressStateRender = false;
    }
    this.stopThelemaLiveTimer();
    this.dialogZoomOn = true;
    this.scene.setDialogZoom?.(true);
    this.sound.playUiOpen?.('dialog');
    this.modal = {
      kind: 'cinema_director',
      directorId: dir.id,
      cinemaId,
      reelId,
      stageIdx: -1,
      chosenOptIdx: null,
      rewardClaimed: this.store.isDirectorCompleted(dir.id),
      rewardSummary: null
    };
    this.render();
  }

  public openNpc(npcId: string): void {
    const s=this.store.state;
    const key='topic_'+npcId;
    const topic=this.store.npcMap.get(npcId)?.dialogueTopics.find(t=>t.id===s.patchFlags?.[key]);
    if (topic && s.patchFlags) delete s.patchFlags[key];
    const memory=topic && !/beer|lager|dr[iu]nk|pub|\bale\b|wine|intox/i.test(topic.label) ? 'Last time you asked me about “'+topic.label+'”. Have you been turning that over all this time?' :
      rememberedLine(s,npcId,this.store.hasSpokenToNpc(npcId));
    this.suppressStateRender = true;
    try {
      this.store.recordSpokenNpc(npcId);
      if (npcId === 'npc_foreman') {
        this.store.discoverThought('thought_garment_dialectic');
      }
    } finally {
      this.suppressStateRender = false;
    }
    this.tutorialSpokeToNpc = true;
    this.crowleyWhisperEncounters += 1;
    this.stopThelemaLiveTimer();
    this.dialogZoomOn = true;
    this.scene.setDialogZoom?.(true);
    this.sound.playUiOpen?.('dialog');
    this.modal = {
      kind: 'npc',
      memory, npcId,
      stage: 'greeting',
      clueStep: 0,
      beatStep: 0,
      activeTopicReply: null,
      interruptedShown: false,
      exchangeIdx: Math.max(0,this.getNpcExchanges(npcId).findIndex(ex=>ex.id===s.patchFlags?.['nextInsight_'+npcId])),
      selectedQuestCardId: null,
      ritualFeedback: null
    };
    this.render();
  }

  private getEconomyProgress(): number {
    return computeEconomyProgress(this.store.state);
  }

  private pickProgressiveStock<T extends { id: string }>(
    items: T[],
    shopSeedKey: string,
    ownedIds: Set<string>,
    hideOwned = false
  ): { shown: T[]; totalCount: number; unownedCount: number } {
    const s = this.store.state;
    const progress = s.collectedCardIds.length + s.ownedBookIds.length + s.ownedProduceIds.length;
    const pool = hideOwned ? items.filter((item) => !ownedIds.has(item.id)) : items;
    // Start with very few items early (2 modest picks) and expand stock gradually as the night progresses
    const limit = Math.min(pool.length, progress < 3 ? 2 : 2 + Math.floor((progress - 1) / 2));

    let hash = 2166136261;
    for (let i = 0; i < shopSeedKey.length; i++) {
      hash = Math.imul(hash ^ shopSeedKey.charCodeAt(i), 16777619);
    }
    const fnvMix = (seed: number, id: string): number => {
      let h = seed ^ 0x811c9dc5;
      for (let i = 0; i < id.length; i++) {
        h ^= id.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    };
    const getBasePrice = (x: T): number => {
      const rec = x as unknown as { dollarDisplay?: string; priceTag?: string };
      return parseBaseDollar(rec.dollarDisplay ?? rec.priceTag ?? '$24', 24);
    };
    // Sort by price tier first (modest picks appear early, pricier luxury stock rolls out later!)
    const ordered = [...pool].sort((a, b) => {
      const aOwned = ownedIds.has(a.id) ? 1 : 0;
      const bOwned = ownedIds.has(b.id) ? 1 : 0;
      if (aOwned !== bOwned) return aOwned - bOwned;
      const aBucket = Math.floor(getBasePrice(a) / 6);
      const bBucket = Math.floor(getBasePrice(b) / 6);
      if (aBucket !== bBucket) return aBucket - bBucket;
      return fnvMix(hash, a.id) - fnvMix(hash, b.id);
    });
    const shown = ordered.slice(0, limit);
    return { shown, totalCount: items.length, unownedCount: pool.length };
  }

  public openAltar(buildingId: BuildingId): void {
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('dialog');
    this.sound.playGothicCue?.('candle_whoosh', { volumeScale: 0.85 });
    this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.72, delaySec: 0.25 });
    this.modal = { kind: 'altar', buildingId, feedback: null, noteStep: 0 };
    this.render();
  }

  public openBookstore(
    bookstoreId: string,
    initialTab: 'books' | 'shopkeeper' | 'lore' | 'errands' = 'books'
  ): void {
    this.tutorialVisitedSecretOrShop = true;
    this.store.discoverThought('thought_snooty_doctor_immunity');
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('shop');
    const charMeta = BOOKSTORE_CHARACTERS[bookstoreId];
    const pool = charMeta?.uniqueSighs?.length ? charMeta.uniqueSighs : BOOKSTORE_SIGHS;
    const sighLine = pool[this.sighCounter % pool.length];
    this.sighCounter++;
    this.sound.playBookstoreSigh();
    this.modal = {
      kind: 'bookstore',
      bookstoreId,
      tab: initialTab,
      shopStep: 0,
      loreIdx: 0,
      feedback: null,
      sighLine
    };
    this.render();
  }

  public openProduceShop(
    produceId: string,
    initialTab: 'browse' | 'basket' | 'trade' = 'browse',
    forceTomato = false,
    forceTobleronno = false
  ): void {
    this.tutorialVisitedSecretOrShop = true;
    this.store.discoverThought('thought_organic_enlightenment');
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('shop');
    this.produceVisitCounter += 1;
    const allProduce = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE];
    const owned = new Set(this.store.state.ownedProduceIds);
    const unownedTomatoes = allProduce.filter((p) => p.isTomato && !owned.has(p.id));
    let shopHash = 0;
    for (let i = 0; i < produceId.length; i++) {
      shopHash = (shopHash * 31 + produceId.charCodeAt(i)) >>> 0;
    }
    // Hold back the Red-Level Tomato joke until later in the game so early produce visits stay wholesome!
    const tomatoJokeUnlocked =
      this.store.state.collectedCardIds.length >= 4 || this.store.state.ownedProduceIds.length >= 2;
    const showTomatoSpecial =
      tomatoJokeUnlocked &&
      unownedTomatoes.length > 0 &&
      (forceTomato || (this.produceVisitCounter + shopHash) % 4 === 0);
    const tomatoSpecialId = showTomatoSpecial
      ? unownedTomatoes[(this.produceVisitCounter + shopHash) % unownedTomatoes.length].id
      : null;
    // Legendary Tobleronno appears rarely (~20% of produce shop visits) at an unusually good price!
    const tobleronnoAvailable =
      forceTobleronno || (this.produceVisitCounter + shopHash) % 5 === 2;
    this.modal = {
      kind: 'produce',
      produceId,
      tab: initialTab,
      basketIds: [],
      checkoutSummary: null,
      feedback: forceTomato
        ? tomatoJokeUnlocked
          ? 'A crimson heirloom tomato pulses beneath its glass cloche on the central pedestal. Dillon feels a cold shiver down his spine.'
          : 'The glass cloche on the central pedestal is still empty for now. A tiny chalk card reads: "Arriving later tonight: extremely overpriced heirloom nightshade." Dillon exhales in relief.'
        : null,
      tomatoSpecialId,
      coffeeAvailable: !this.store.coffeeBoost() && Math.random() < 0.1,
      tobleronnoAvailable,
      tobleronnoConsidered: false,
      tobleronnoJokeIdx: (this.produceVisitCounter + shopHash) % TOBLERONNO_CONSIDER_JOKES.length,
      tobleronnoBought: false,
      clerkStep: 0
    };
    this.render();
  }

  public openSignpost(streetLabel: string): void {
    this.tutorialVisitedSecretOrShop = true;
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('dialog');
    const jokes = getJokesForSignpost(streetLabel);
    // Pick ONE deterministic story per signpost streetLabel
    const startIdx = jokes.length > 0 ? hashStreetLabel(streetLabel) % jokes.length : 0;
    this.sound.playGothicCue?.('page_turn', { volumeScale: 0.76 });
    this.sound.playGothicCue?.('iron_chime', { volumeScale: 0.62, delaySec: 0.08, minCooldownMs: 6000 });
    this.modal = { kind: 'signpost', streetLabel, jokeIdx: startIdx, step: 0, beatStep: 0 };
    this.render();
  }

  public openWanderer(wandererId: string): void {
    const w = STREET_WANDERERS.find((x) => x.id === wandererId);
    if (!w) return;
    this.suppressStateRender = true;
    try {
      this.store.recordSpokenNpc(wandererId);
      if (wandererId === ANDY_RYAN_WANDERER_ID) {
        this.store.discoverThought('thought_atlas_shrugged_resistance');
      } else if (isBillionaireId(wandererId) || wandererId === 'wanderer_lord_regent') {
        this.store.discoverThought('thought_trickle_down_ascetic');
      } else if (w.discipline === 'musician') {
        this.store.discoverThought('thought_sixxer_skeptic');
      } else if (wandererId === NON_FISHERMAN_WANDERER_ID || wandererId === 'wanderer_esquire_carver') {
        this.store.discoverThought('thought_ghosts_lake_aleister');
      }
    } finally {
      this.suppressStateRender = false;
    }
    if(w.discipline!=='zen' && w.id !== stephen.id) this.crowleyWhisperEncounters += 1;
    this.stopThelemaLiveTimer();
    this.dialogZoomOn = true;
    this.scene.setDialogZoom?.(true);
    this.sound.playUiOpen?.('dialog');
    if (isBillionaireId(wandererId) || wandererId === ANDY_RYAN_WANDERER_ID) {
      this.sound.playTycoonDialogueSound?.('open');
    } else {
      this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.62 });
    }
    this.modal = {
      kind: 'wanderer',
      wandererId,
      stage: 'greeting',
      hintStep: 0,
      dialogStep: 0,
      beatStep: 0,
      ...(isBillionaireId(wandererId)
        ? {
            billionaireStage: 'intro' as const,
            billionaireChoiceIdx: null,
            billionaireRewardSummary: null
          }
        : {}),
      ...(wandererId === HAIRY_MAGG_ID
        ? {
            hairyMaggCues: pickRandomHairyMaggCues([], 3).map((c) => c.id),
            hairyMaggVerse: null,
            hairyMaggSeenIds: [],
            hairyMaggBarsDropped: 0
          }
        : {}),
      ...(isNobleId(wandererId)
        ? {
            nobleStageIdx: -1,
            nobleChosenOptIdx: null,
            nobleRewardSummary: null,
            nobleRewardClaimed: false
          }
        : {})
    };
    this.render();
  }

  public openImmaculateLadyBench(): void {
    this.tutorialVisitedSecretOrShop = true;
    this.sound.playImmaculateLadyCandle?.();
    this.modal = {
      kind: 'immaculate_lady',
      devotionIdx: (this.store.state.immaculateLadyDevotionIdx ?? 0) % IMMACULATE_LADY_DEVOTIONS.length,
      justLitCandle: false
    };
    this.render();
  }

  public triggerCritterEasterEgg(kind: 'cat' | 'rat', index?: number): void {
    if (this.store.state.phase === 'title') return;
    this.tutorialVisitedSecretOrShop = true;
    if (kind === 'cat') {
      const idx =
        typeof index === 'number'
          ? (index + this.catWhisperCursor) % EGYPTIAN_CAT_WHISPERS.length
          : this.catWhisperCursor % EGYPTIAN_CAT_WHISPERS.length;
      this.catWhisperCursor++;
      const w = EGYPTIAN_CAT_WHISPERS[idx];
      const catId = `street_cat_${typeof index === 'number' ? index : idx}`;
      const existing = (this.store.state.spottedCats ?? []).find((c) => c.catId === catId);
      const suggestedName = existing?.name ?? CAT_OCCULT_NAMES[(typeof index === 'number' ? index : idx) % CAT_OCCULT_NAMES.length];
      const district = getDistrictAt(this.store.state.playerX, this.store.state.playerZ);
      this.sound.playUiOpen?.('dialog');
      this.modal = {
        kind: 'cat_spot',
        catId,
        name: suggestedName,
        locationLabel: district.name,
        whisperText: `"${w.line}" (${w.deityOrMyth})`,
        feedback: null
      };
      this.render();
    } else {
      const idx =
        typeof index === 'number'
          ? (index + this.mouseWhisperCursor) % EGYPTIAN_MOUSE_WHISPERS.length
          : this.mouseWhisperCursor % EGYPTIAN_MOUSE_WHISPERS.length;
      this.mouseWhisperCursor++;
      const w = EGYPTIAN_MOUSE_WHISPERS[idx];
      this.showInnerThought(`🐭 A rain-soaked street mouse pauses on its hind paws: “${w.line}” (${w.deityOrMyth}, ${w.sourceNote})`);
    }
  }

  private guideShift() {
    const target=getNobleById(String(this.store.state.patchFlags?.shiftTarget));
    if(!target)return;
    this.selectQuestGuidance();
    this.scene.pointWayTo?.(target.pos.x,target.pos.z,target.name,0xefbc73);
    this.closeCurrentModal();
  }

  private renderShift(name:string,lines:string[],beat:number,referral:boolean){
    const last=beat===lines.length-1;
    return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box">
      <div class="modal-header"><div class="modal-title">Twelve Hours · ${esc(name)}</div>
      ${leaveButton}</div>
      <div class="modal-body"><div class="rpg-dialog-card">
        <div class="rpg-speaker-name">${beat%2?esc(name):'Dillon'} <span>${beat+1} / ${lines.length}</span></div>
        <div class="rpg-dialog-line">“${esc(lines[beat])}”</div></div>
        <div class="dialog-actions-primary"><button class="btn-primary" data-action="shift-next">${last?(referral?'Get directions →':'Finish conversation'):'Continue →'}</button>
        <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button></div>
      </div></section></div>`;
  }

  private advanceShift(m:Extract<ActiveModal,{kind:'wanderer'}>){
    const id=m.wandererId;
    const f=this.store.state.patchFlags ??= {};
    const referral=isBillionaireId(id);
    const target=NOBLE_SPECS.find(n=>n.id===f.shiftTarget);
    if(m.shiftBeat===undefined){
      if(referral){
        if(target || this.store.getBillionaireCooldownRemainingMs(id)<=0)return;
        const remaining=NOBLE_SPECS.filter(n=>!f['shift_'+n.id]);
        if(!remaining.length)return;
        m.referral=remaining[Math.floor(Math.random()*remaining.length)].id;
      }else if(target?.id!==id)return;
      m.shiftBeat=0;
    }else if(m.shiftBeat<3){
      m.shiftBeat++;
      if(id==='wanderer_marques_klingon' && m.shiftBeat%2) this.sound.playSaxBreak?.();
      if(referral && m.shiftBeat===3 && m.referral){
        f.shiftTarget=m.referral;
        this.store.saveToStorage();
        this.pushToast('Secret quest · Twelve Hours','Take your complaint to '+getNobleById(m.referral)!.name+'.','gold');
      }
    }else if(referral){
      this.guideShift();
      return;
    }else if(target?.id===id){
      const gift=id==='wanderer_esquire_carver' && !f['shift_'+id];
      if(gift) this.store.state.dollars=(this.store.state.dollars??0)+5;
      f['shift_'+id]=true;
      delete f.shiftTarget;
      if(this.scene.getWayfinderTarget?.()?.label===target.name) this.scene.clearWaypoint?.();
      this.store.saveToStorage();
      this.closeCurrentModal();
      this.pushToast('Twelve Hours', gift?'Johnny Carver presses his last $5 into your hand.':'The factory whistle will still sound at six.','gold');
      return;
    }
    this.render();
  }

  public openVisit(station:string) {
    if(station==='phelan') {
      const topic=startVisit(this.store.state,Date.now());
      this.store.saveToStorage();
      this.modal={kind:'phelan',topic,step:0,seen:[]};
    }
    else if (Object.hasOwn(exhibits,station)) {
      const flags=this.store.state.patchFlags ??= {};
      const city=Number(flags.caveCity || 0)%cities.length;
      this.modal={kind:'cave',exhibit:station as Exhibit,city};
      if(station==='sign') flags.caveCity=(city+1)%cities.length;
    } else return;
    this.render();
  }

  public openHemp(browsing = false) {
    this.modal = {kind:'hemp',feedback:'',topic:'greeting',step:0,browsing,seen:[]};
    this.render();
  }

  public openNollid(ghost=false): void {
    if(this.modal || (ghost && !ghostAvailable(this.store))) return;
    const count=Number(this.store.state.patchFlags?.[ghost?'uncleAlVisits':'nollidVisits'])||0;
    this.modal={kind:'nollid',ghost,variant:count%(ghost?transmissions:argumentsWithNollid).length,step:0};
    this.sound.playUiOpen?.('dialog');
    this.render();
  }

  public openPaper(): void {
    if (this.modal || this.phoneOpen) return;
    if (!this.store.newspaperAvailable()) {
      this.showInnerThought('Same headline, same ink stain. I’ll try again when the next edition comes out.', true);
      return;
    }
    const index=nextIssue(this.store.state);
    (this.store.state.patchFlags ??= {}).nextIssueAt = Date.now() + 120000;
    this.modal={kind:'paper',index};
    this.store.saveToStorage();
    this.sound.playGothicCue?.('page_turn');
    this.render();
  }

  public visitOwnShop(): void {
    const s=this.store.state;
    if(s.currentBuildingId!=='dillon_bookstore' || !s.dillonStoreRented || this.modal) {
      this.render();
      return;
    }
    const f=s.patchFlags ??= {};
    const visit=Number(f.shopVisits)||0;
    f.shopVisits=visit+1;
    if(visit===0 || Math.random()<.42) this.serveCustomer();
    else this.render();
    this.store.saveToStorage();
  }

  private serveCustomer() {
    const s=this.store.state;
    if(!s.dillonStoreRented || s.currentBuildingId!=='dillon_bookstore')return;
    const count=Number(s.patchFlags?.customers)||0;
    const book=[...EDGY_BOOKS,...EXTRA_EDGY_BOOKS,...LEXICON_BOOKS,...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS,...DILLON_SELF_BOOKS]
      .find(b=>s.ownedBookIds.includes(b.id))?.title ?? 'The Book of the Law';
    this.modal={kind:'customer',index:count%customers.length,book};
    this.sound.playGothicCue?.('iron_chime');
    this.render();
  }

  private renderStreetStory(m:Extract<ActiveModal,{kind:'nollid'|'customer'|'paper'}>) {
    if(m.kind==='paper'){
      const [headline,report]=stories[m.index];
      return `<div class="modal-backdrop pointer-auto press-veil">
        <article class="modal-box press-sheet" role="dialog" aria-label="Toronno Tattler">
        ${modalClose('Close newspaper')}
        <div class="press-extra">★ EXTRA ★</div>
        <header>Toronno Tattler</header>
        <div class="press-rule"><span>Vol. XCIII</span><span>City Edition</span><span>Free</span></div>
        <h2>${esc(headline)}</h2>
        <div class="press-report"><span aria-hidden="true">${['☞','✵','☾'][m.index%3]}</span><p>${esc(report)}</p></div>
        <div class="press-rule">Classifieds</div>
        <div class="press-ads">${classifieds(m.index).map(([label,copy]) =>
          `<p><b>${esc(label)}.</b> ${esc(copy)}</p>`).join('')}</div>
        <div class="press-rule">All the news that fits the box</div>
        <button class="btn-secondary" data-action="close-modal">Fold paper</button></article></div>`;
    }
    let title:string, speaker:string, line:string, controls:string;
    if(m.kind==='nollid'){
      const lines=m.ghost?transmissions[m.variant].slice(0,3):argumentsWithNollid[m.variant];
      const name=m.ghost?'The Ghost of Uncle Al':'Nollid';
      return renderTurn({title:name,subtitle:m.ghost?'A voice through the veil':'A very familiar stranger',
        accent:m.ghost?'#b8b2ef':'#dfabfa',speaker:m.step%2?'Dillon':name,
        step:m.step,total:lines.length,line:lines[m.step],
        actions:`<button class="btn-primary" data-action="nollid-next">${m.step===lines.length-1?(m.ghost?'Watch the smoke clear':'Watch him dissolve'):'Continue →'}</button>`});
    }else{
      const customer=customers[m.index];
      title='At the bookshop counter';
      speaker=customer[0];
      line=customer[m.answer===undefined?1:m.answer+2];
      const options=['Recommend “'+m.book+'”', ['Offer a timetable','Offer a blank notebook','Hand over a tram ticket','Suggest a mirror','Suggest a bridge','Show a coat hanger'][m.index],'Keep my favourite copy'];
      controls=m.answer===undefined?options.map((v,i)=>`<button class="btn-secondary" data-action="customer-answer" data-index="${i}">${esc(v)}</button>`).join(''):'';
    }
    return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box" role="dialog">
      <div class="modal-header"><div class="modal-title">${esc(title)}</div>${leaveButton}</div>
      <div class="modal-body"><div class="rpg-dialog-card"><div class="rpg-speaker-name">${esc(speaker)}</div>
      <div class="rpg-dialog-line">“${esc(line)}”</div></div>
      <div class="dialog-actions-primary">${controls}<button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button></div></div>
    </section></div>`;
  }

  public openPayphone(spotId: string): void {
    const idx = this.payphoneCallSeq % PAYPHONE_CALLS.length;
    this.payphoneCallSeq += 1;
    this.suppressStateRender = true;
    try {
      this.store.markPayphoneAnswered(spotId);
    } finally {
      this.suppressStateRender = false;
    }
    this.sound.playUiOpen?.('dialog');
    this.modal = { kind: 'payphone', relay:wireAt(this.store.state,spotId), spotId, callIdx: idx, step: 0 };
    this.render();
  }

  public openMarginalia(marginaliaId: string): void {
    this.suppressStateRender = true;
    try {
      this.store.markMarginaliaRead(marginaliaId);
    } finally {
      this.suppressStateRender = false;
    }
    this.sound.playUiOpen?.('dialog');
    this.modal = { kind: 'marginalia', marginaliaId, step: 0 };
    this.render();
  }

  public collectAndCelebrateSelfBook(bookId: string): void {
    const spec = DILLON_SELF_BOOK_BY_ID.get(bookId);
    if (!spec) return;
    const isNew = this.store.collectDillonSelfBook(bookId);
    if (isNew) {
      this.sound.playTarotUnlocked?.(false);
      this.pushPickupNotice(
        `✒️ Recovered Your Own Book: ${spec.title}`,
        `${spec.subtitle} — safely tucked back into Dillon’s Book Collection (click in Relics → Book Collection to read).`,
        'relic'
      );
      this.showInnerThought(`📖 Dillon grins warmly: “${spec.pickupJoyLine}”`, true);
    } else {
      this.showInnerThought(`📖 Already safely tucked in your collection: “${spec.title}”.`, true);
    }
  }

  public openDillonBookstoreWindow(): void {
    this.sound.playUiOpen?.('shop');
    this.modal = { kind: 'dillon_bookstore', feedback: null };
    this.render();
  }

  public openSecretEntity(entityId: SecretWorldEntityId): void {
    this.suppressStateRender = true;
    try {
      this.store.recordSpokenNpc(entityId);
    } finally {
      this.suppressStateRender = false;
    }
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('dialog');
    this.modal = { kind: 'secret_entity', entityId, step: 0, feedback: null };
    this.render();
  }

  public openQuestMouse(ratIdx: number): void {
    this.stopThelemaLiveTimer();
    this.sound.playMouseSqueak(1.0);
    this.sound.playUiOpen?.('dialog');
    this.modal = { kind: 'quest_mouse', ratIdx, step: 0 };
    this.render();
  }

  public triggerCrowEasterEgg(nearestCatHint: string): void {
    if (this.store.state.phase === 'title') return;
    this.tutorialVisitedSecretOrShop = true;
    const pool = DILLON_CROW_LOVE_LINES.length > 0
      ? DILLON_CROW_LOVE_LINES
      : ['I really love the crows in Toronno. Smartest residents in the whole city.'];
    const loveLine = pool[this.crowLoveCursor % pool.length];
    this.crowLoveCursor += 1;
    this.showInnerThought(`🐦‍⬛ ${loveLine} The crow caws softly and tilts its beak toward a black cat ${nearestCatHint}`);
  }

  public setRidingStreetcar(routeLabel: string | null): void {
    const wasRiding = this.ridingStreetcarLabel !== null;
    this.ridingStreetcarLabel = routeLabel;
    if (routeLabel) {
      if (!wasRiding) this.phoneState.streetcarRidesTaken += 1;
      this.pushToast(`Riding ${routeLabel}`, 'Click any street to step off at the curb.', 'info');
    }
    this.render();
  }

  public notifyStreetcarOverheard(routeLabel: string, line: string): void {
    if (this.modal || this.phoneOpen || this.sixxerCinematicActive || this.cinematicTourMode) return;
    if (Date.now() < this.quietUntil || (!this.isHeadlessTestEnv() && Date.now() - this.lastModalClosedAtMs < 3500)) return;
    const dynamicRumors = getDynamicWordOnTheStreet(this.store.state);
    if (dynamicRumors.length > 0 && Math.random() < 0.35) {
      const pick = dynamicRumors[Math.floor(Math.random() * dynamicRumors.length)];
      this.showInnerThought(`🚃 (${routeLabel}) ${pick}`);
      return;
    }
    this.showInnerThought(`🚃 (${routeLabel}) ${line}`);
  }

  public notifyWeatherChange(mode: ToronnoWeatherMode): void {
    this.currentWeatherMode = mode;
    if (this.store.state.phase === 'title' || this.store.state.phase === 'modern_toronto') return;
    if (this.store.state.totalStepsInBlood < 20) return;
    const pool = WEATHER_MUSINGS[mode];
    if (pool && pool.length > 0 && !this.modal) {
      this.showInnerThought(pool[Math.floor(Math.random() * pool.length)]);
    }
  }

  public triggerTramBump(tramName: string): void {
    if (this.store.state.phase === 'title') return;
    const quips = [
      `Whoa, the ${tramName} nearly flattened my dark shroud into two dimensions. Good thing I stepped onto the curb.`,
      `Easy there, ${tramName}. I am already twelve hours behind on wizard robes and do not want to become a red sidewalk decal.`,
      `Clang, clang. The ${tramName} nudged me politely off the iron rails. That was more direct perception than Coalbucket gave me all week.`,
      `Nearly traded my Astral Body for a bumper print on the ${tramName}. Steel tracks outrank Qabalistic right of way.`
    ];
    const line = quips[this.tramBumpCursor % quips.length];
    this.tramBumpCursor++;
    this.showInnerThought(line);
    this.queueMisadventure('misadv_streetcar_stubborn');
  }

  public openThelemaGathering(): void {
    this.sound.playBeerClink();
    this.sound.playUiOpen?.('dialog');
    const allTopics = [...THELEMA_NIGHT_TOPICS, ...EXTRA_THELEMA_NIGHT_TOPICS];
    this.getThelemaSim().stepLiveChatter();
    this.modal = {
      kind: 'thelema',
      mode: 'overtalk',
      variantIndex: Math.floor(Math.random() * THELEMA_OVERTALK_VARIANTS.length),
      escalationStep: 2,
      waveIndex: Math.floor(Math.random() * THELEMA_CHORUS_WAVES.length),
      topicIndex: Math.floor(Math.random() * allTopics.length),
      preachIdx: null,
      interjectShown: false,
      beerMsg: null
    };
    this.startThelemaLiveTimer();
    this.render();
    const feed = this.root.querySelector<HTMLElement>('#thelema-live-feed');
    if (feed) feed.scrollTop = feed.scrollHeight;
  }

  private coffeeHud(now = Date.now()): string {
    const boost = this.store.coffeeBoost(now);
    if (!boost) return '';
    const seconds = Math.ceil((Number(this.store.state.patchFlags?.coffeeUntil) - now) / 1000);
    return `☕ Pace +${boost * 100}% · ${boost === 0.25 ? seconds - 60 : seconds}s`;
  }

  private updateCoffee(): void {
    const flags = this.store.state.patchFlags;
    if (!flags?.coffeeUntil || flags.coffeeFaded === flags.coffeeUntil) return;
    const left = Number(flags.coffeeUntil) - Date.now();
    if (left > 60000 || left < -15000 || this.modal || this.phoneOpen ||
        this.thoughtHost.children.length || this.cinematicTourMode || this.sixxerCinematicActive) return;
    flags.coffeeFaded = flags.coffeeUntil;
    const wishes = [
      'I wish these were MAGICK mushrooms. My feet have slowed down and I’m still on the same plane.',
      'Less spring in the step already. Perhaps the MAGICK mushrooms are on a higher shelf.',
      'If only they’d put MAGICK mushrooms in the mix. I might have walked straight through the veil instead of into that door.'
    ];
    this.showInnerThought('☕ ' + wishes[(Number(flags.coffeeCups) - 1) % wishes.length]);
  }

  private hungerCursor = 0;
  private hungerHud(): string {
    if (!this.store.isHungryForProduce()) return '';
    const urgent = this.store.isVeryHungry();
    const speed = Math.round(this.store.getWalkSpeedMultiplier() * 100);
    return `<div class="hunger-warning${urgent ? ' urgent' : ''}">
      <strong>${urgent ? 'Very hungry' : 'Hungry'}</strong> · Pace ${speed}%
      <div>Buy greens at a produce shop to eat.</div>
    </div>`;
  }

  private quietUntil = 0;
  private ambient = false;

  public triggerAmbientThought(force = false): void {
    if (!force && Date.now() < this.quietUntil) return;
    this.ambient = true;
    try {
      this.pickAmbientThought(force);
    } finally {
      this.ambient = false;
    }
  }

  private pickAmbientThought(force = false): void {
    if (this.modal || this.phoneOpen || this.sixxerCinematicActive || this.cinematicTourMode || this.store.state.phase === 'title') return;
    // Calm breathing buffer: never interrupt an active musing or fire right after one fades or a dialog closes (unless player pressed Space!)
    if (!force && !this.isHeadlessTestEnv()) {
      if (this.thoughtHost.children.length > 0) return;
      if (Date.now() - this.lastModalClosedAtMs < 6000) return;
      if (this.lastThoughtClearedAtMs > 0 && Date.now() - this.lastThoughtClearedAtMs < (this.store.isVeryHungry() ? 1800 : 8500)) return;
    }
    if (force) {
      this.clearInnerThoughtImmediate();
    }
    if (this.store.state.currentBuildingId===ORDO.id) {
      if (this.gallerySpeaking || force) this.showInnerThought(this.nextReflection());
      return;
    }
    if (this.store.state.phase === 'modern_toronto') {
      this.showInnerThought(DAYLIGHT_MUSINGS[this.daylightThoughtCursor++ % DAYLIGHT_MUSINGS.length]);
      return;
    }
    if (this.store.isVeryHungry() && ++this.hungerCursor % 5 !== 0) {
      const pleas = [
        'Food. Please. Even the word “produce” is beginning to smell delicious.',
        'Was that a bell? No, my stomach again. Greens. Broth. Now.',
        'I’ve just read “Bookshop” as “Broth shop” twice. Please take me to the greengrocer.',
        'Twelve hours sewing pockets. Not one of them has a sandwich in it.',
        'I cannot walk any faster on a theory of lunch.',
        'Will. Love. Cabbage. I am quite certain of the third one.',
        'For the love of every god in every book I own, buy me some greens.',
        'My stomach has taken up chanting. Soup, soup, soup, soup.'
      ];
      this.showInnerThought('🥬 ' + pleas[(this.hungerCursor - 1) % pleas.length]);
      return;
    }
    if (this.tomatoMiseryActive) {
      const lament = TOMATO_MISERY_LAMENTS[this.tomatoMiseryCursor % TOMATO_MISERY_LAMENTS.length];
      this.tomatoMiseryCursor++;
      this.showInnerThought(`🍅 ${lament}`);
      return;
    }
    const step = this.innerThoughtCursor;
    this.innerThoughtCursor++;

    // Legendary Tobleronno alpine chocolate mood boost: upbeat, warm, & super-sugared musings that naturally fade!
    if (this.store.isTobleronnoMoodActive()) {
      this.tobleronnoMoodWasActive = true;
      const posLine =
        TOBLERONNO_POSITIVE_MUSINGS[this.tobleronnoMusingCursor % TOBLERONNO_POSITIVE_MUSINGS.length];
      this.tobleronnoMusingCursor++;
      this.showInnerThought(`🍫 ${posLine}`);
      return;
    } else if (this.tobleronnoMoodWasActive) {
      this.tobleronnoMoodWasActive = false;
      const fadeLine =
        TOBLERONNO_FADE_MUSINGS[this.tobleronnoMusingCursor % TOBLERONNO_FADE_MUSINGS.length];
      this.showInnerThought(fadeLine);
      return;
    }

    if (!this.store.state.currentBuildingId &&
        ++this.animalGap >= animalThoughtGap(this.store.state.collectedCardIds.length)) {
      this.animalGap=0;
      this.showInnerThought(animalMusings[this.animalCursor++ % animalMusings.length]);
      return;
    }

    if (!force && !this.store.state.currentBuildingId && this.store.state.playerZ >= WORLD_BOUNDS.lakeStartZ - 15 &&
        Date.now() >= this.nextPostcardAt && Math.random() < .025) {
      this.nextPostcardAt = Date.now() + 15 * 60_000;
      this.showInnerThought('✉ ' + shoreCards[this.postcardIndex++ % shoreCards.length]);
      return;
    }

    if (!this.store.state.currentBuildingId && step % 23 === 7) {
      this.showInnerThought(laycreekMusings[this.laycreekThought++ % laycreekMusings.length]);
      return;
    }

    // Reactive "Word on the Street" gossip reflecting Dillon's recent deeds in Toronno
    const dynamicRumors = getDynamicWordOnTheStreet(this.store.state);
    if (dynamicRumors.length > 0 && step > 1 && step % 5 === 3) {
      this.showInnerThought(`🗣️ ${dynamicRumors[Math.floor(step / 5) % dynamicRumors.length]}`);
      return;
    }

    // When hungry for organic vegetarian produce, Dillon laments his imaginary sewing sweatshop even more!
    if (this.store.isHungryForProduce() && step % 2 === 0) {
      this.showInnerThought(HUNGRY_SWEATSHOP_LAMENTS[Math.floor(step / 2) % HUNGRY_SWEATSHOP_LAMENTS.length]);
      return;
    }

    // If Pirate AM 930 radio is tuned on, slip in a deadpan late-night broadcast occasionally
    if (this.store.state.pirateRadioOn && step % 3 === 2) {
      const b = PIRATE_RADIO_BULLETINS[this.phoneState.pirateRadioCursor % PIRATE_RADIO_BULLETINS.length];
      this.phoneState.pirateRadioCursor += 1;
      this.showInnerThought(`📻 AM 930 (${b.timeTag}): ${b.text}`);
      return;
    }

    const DILLON_LAMENT_THOUGHTS = [
      'Honestly, billionaires should not even exist. Imagine hoarding all that wealth instead of spending every penny on rare arcane books and tiny cedar-shelved bookshops.',
      'If billionaires did not exist and all that hoarded cash went into printing annotated Hermetic editions instead, half of Toronno would have dry boots and decent tea.',
      'Why does anyone own three private jets when they could fund a public lending library of first-edition Equinox volumes? Billionaires are a complete waste of good ink.',
      'My commute is honestly brutal, even though I dwell in an endless night. Well, theoretically. If I were actually clocking in for a shift, the commute would definitely be long. Probably. Maybe.',
      'The weather in Toronno is unbelievable: always too cold or too warm, never once comfortable, and always damp enough to curl every paperback in my coat.',
      'Look at the cats in Toronno these days. Dozens of mice are literally running laps across the red bricks and not one cat even stands up. Did Aleister Crowley even know how lazy cats are?',
      'I genuinely wonder if Crowley ever met an actual modern cat. Zero hunting, zero astral dignity, just sitting on a damp curb pretending the mice do not exist.'
    ];
    const allPhoneThoughts = [...DILLON_RARE_PHONE_THOUGHTS, ...EXTRA_RARE_PHONE_THOUGHTS];
    const allThoughts = [
      ...readingNotes.map(note => note.thought),
      ...authenticityMusings,
      ...DILLON_IDEAS_SHORT_MUSINGS,
      ...DILLON_LAMENT_THOUGHTS,
      ...DILLON_INNER_MONOLOGUE,
      ...EXTRA_DILLON_THOUGHTS,
      ...DEEP_DILLON_MONOLOGUE,
      ...IMMACULATE_LADY_WALKING_THOUGHTS.slice(0, 6),
      ...allPhoneThoughts.slice(0, 3),
      ...EGYPTIAN_MYTH_FRAGMENTS.slice(0, 8).map((f) => `☥ ${f.title} (${f.deity}): ${f.reflection}`),
      ...STREET_CORNER_VIGNETTES.map((v) => `${v.vignette} (${v.inscription})`)
    ];
    // True Fisher-Yates shuffle bag so Dillon's thoughts vary wildly in random order every playthrough!
    if (this.thoughtShuffleBag.length === 0) {
      const fresh = [...new Set(allThoughts)];
      for (let i = fresh.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
      }
      this.thoughtShuffleBag = fresh;
    }
    // Revisit Dillon’s research on hypnosis — wait until Dillon is deeper into Toronno (3+ Arcana or 8+ locals met)
    const canAskHypnotistQuestion =
      this.store.state.collectedCardIds.length >= 3 || (this.store.state.spokenNpcIds?.length ?? 0) >= 8;
    if (this.isHeadlessTestEnv() ? step % 4 === 1 : canAskHypnotistQuestion && Math.random() < 0.14) {
      this.showInnerThought(this.store.getNextHypnotistDoubtThought());
      return;
    }
    const line = this.thoughtShuffleBag.pop() ?? allThoughts[Math.floor(Math.random() * allThoughts.length)];
    this.showInnerThought(line);
  }

  public triggerBookstoreSigh(bookstore: BookstoreSpec): void {
    const charMeta = BOOKSTORE_CHARACTERS[bookstore.id];
    const pool = charMeta?.uniqueSighs?.length ? charMeta.uniqueSighs : BOOKSTORE_SIGHS;
    const sighLine = pool[this.sighCounter % pool.length];
    this.sighCounter++;
    this.sound.playDillonSigh?.();
    if (!this.store.state.bookstoresSighedAt.includes(bookstore.id)) {
      this.store.state.bookstoresSighedAt.push(bookstore.id);
      this.store.saveToStorage();
    }
    this.showInnerThought(`Passing ${bookstore.name}… Dillon pauses, sighs softly: “${sighLine}”`);
  }

  public setPreloadProgress(loaded: number, total: number, done = false): void {
    this.preloadTrackingActive = true;
    this.preloadLoaded = loaded;
    this.preloadTotal = Math.max(1, total);
    this.preloadDone = done || loaded >= this.preloadTotal;
    const pct = Math.max(0, Math.min(100, Math.round((this.preloadLoaded / this.preloadTotal) * 100)));
    const readyToStart = this.preloadDone || pct >= 85;
    const bar = this.root.querySelector<HTMLElement>('#title-preload-bar');
    const txt = this.root.querySelector<HTMLElement>('#title-preload-text');
    const startBtn = this.root.querySelector<HTMLButtonElement>('#btn-start-game');
    if (bar) bar.style.width = `${pct}%`;
    if (txt) {
      txt.textContent = this.preloadDone
        ? '100% preloaded · Toronno is warmed & ready'
        : readyToStart
          ? `Preloading Toronno assets (${pct}%) · Ready to enter Toronno`
          : `Preloading Toronno streets & buildings (${pct}%) · Waiting until 85% so your first steps stay smooth`;
    }
    if (startBtn) {
      startBtn.disabled = !readyToStart;
      startBtn.textContent = readyToStart ? 'Start' : `Loading (${pct}%)…`;
    }
  }

  public showIntroWelcome(
    fallbackMs = 15500,
    holdBlackMs = 3750,
    titleSnapshotHtml?: string,
    customCaption?: string
  ): void {
    this.clearIntroWelcomeImmediate();
    this.introZoomActive = true;
    this.root.classList.add('intro-zoom-hidden');
    this.root.classList.add('intro-hint-pending');
    // 5-beat cinematic opening:
    // 1. Fade out exact title screen snapshot in place into pure black (0.95s) while title nocturne fades out
    // 2. Brief pure black pause (~0.5s)
    // 3. Welcome plate softly fades in on black (~1.35s) and stays legible (~3.1s)
    // 4. Black curtain smoothly fades into high aerial view (~4.5s) while Citadel descent begins
    // 5. On landing, welcome plate fades out and HUD + world nameplates softly appear
    const captionText =
      customCaption && customCaption.trim()
        ? customCaption.trim()
        : 'You are Dillon. This is your hometown, Toronno. But what does it all mean?';
    const fallbackTitleInner = `
        <div class="title-bg-nebula"></div>
        <div class="title-content-stack">
          <div class="title-crest">✦ 93 ✦</div>
          <div style="width:168px;height:1px;background:linear-gradient(90deg,transparent,rgba(232,189,104,0.82),transparent)"></div>
          <h1 class="title-heading" style="font-weight:300;letter-spacing:0.26em;font-size:clamp(2.3rem,5.2vw,4.2rem);margin:6px 0">Toronno Trumping</h1>
          <div style="width:230px;height:1px;background:linear-gradient(90deg,transparent,rgba(232,189,104,0.82),transparent)"></div>
        </div>
    `;
    this.introWelcomeHost.innerHTML = `
      <div class="intro-black-curtain"></div>
      <div class="intro-title-echo" aria-hidden="true">${titleSnapshotHtml && titleSnapshotHtml.trim() ? titleSnapshotHtml : fallbackTitleInner}</div>
      <div class="inner-thought-caption intro-welcome-caption pending-reveal">${esc(captionText)}</div>
    `;

    // Kick off smooth title-screen fade-out on next paint frame
    const echoEl = this.introWelcomeHost.querySelector<HTMLElement>('.intro-title-echo');
    if (echoEl) {
      window.setTimeout(() => echoEl.classList.add('fading-out'), 24);
    }

    // Beat 3: reveal welcome plate softly on pure black ONLY after title screen has completely faded out (~1.0s) + dark beat
    this.introCaptionRevealTimer = window.setTimeout(() => {
      this.introCaptionRevealTimer = null;
      echoEl?.remove();
      this.introWelcomeHost
        .querySelector<HTMLElement>('.intro-welcome-caption')
        ?.classList.remove('pending-reveal');
    }, 1550);

    // Position camera immediately at high aerial altitude (holding behind the black curtain until Beat 4!)
    const delaySec = holdBlackMs > 0 ? holdBlackMs / 1000 : 0;
    this.scene.playSpaceZoomIntro?.(760, 6.8, delaySec);

    const resolveResumeMode = (): 'daytime_toronto' | 'citadel' | 'indoor_traditional' | 'streets' => {
      if (this.store.state.phase === 'modern_toronto') return 'daytime_toronto';
      const bld = this.store.state.currentBuildingId
        ? getBuildingById(this.store.state.currentBuildingId)
        : null;
      if (bld) return bld.musicMode === 'citadel' ? 'citadel' : 'indoor_traditional';
      return 'streets';
    };

    // Beat 4: fade from black into the high aerial view as the Citadel approach zoom begins + street guitar swells
    if (holdBlackMs > 0) {
      this.introBlackHoldTimer = window.setTimeout(() => {
        this.introBlackHoldTimer = null;
        this.sound.setMode(customCaption ? resolveResumeMode() : 'streets');
        const curtain = this.introWelcomeHost.querySelector<HTMLElement>('.intro-black-curtain');
        curtain?.classList.add('revealing');
      }, holdBlackMs);
    } else {
      this.sound.setMode(customCaption ? resolveResumeMode() : 'streets');
      this.introWelcomeHost.querySelector<HTMLElement>('.intro-black-curtain')?.classList.add('revealing');
    }
    this.introWelcomeFallbackTimer = window.setTimeout(() => {
      this.introWelcomeFallbackTimer = null;
      this.dismissIntroWelcome();
    }, fallbackMs);
  }

  public dismissIntroWelcome(): void {
    if (this.introCaptionRevealTimer !== null) {
      window.clearTimeout(this.introCaptionRevealTimer);
      this.introCaptionRevealTimer = null;
    }
    if (this.introBlackHoldTimer !== null) {
      window.clearTimeout(this.introBlackHoldTimer);
      this.introBlackHoldTimer = null;
    }
    if (this.introWelcomeFallbackTimer !== null) {
      window.clearTimeout(this.introWelcomeFallbackTimer);
      this.introWelcomeFallbackTimer = null;
    }
    const wasZooming = this.introZoomActive;
    this.introZoomActive = false;
    this.root.classList.remove('intro-zoom-hidden');
    this.introWelcomeHost.querySelector<HTMLElement>('.intro-title-echo')?.remove();
    const curtain = this.introWelcomeHost.querySelector<HTMLElement>('.intro-black-curtain');
    curtain?.classList.add('revealing');
    const caption = this.introWelcomeHost.querySelector<HTMLElement>('.intro-welcome-caption');
    if (!caption) {
      this.introWelcomeHost.innerHTML = '';
      this.root.classList.remove('intro-hint-pending');
      if (wasZooming) this.render();
      return;
    }
    caption.classList.add('fading');
    if (this.introWelcomeClearTimer !== null) window.clearTimeout(this.introWelcomeClearTimer);
    this.introWelcomeClearTimer = window.setTimeout(() => {
      this.introWelcomeClearTimer = null;
      this.introWelcomeHost.innerHTML = '';
      // Reveal the movement hint ONLY after the welcome message has finished fading out!
      this.root.classList.remove('intro-hint-pending');
    }, 760);
  }

  private clearIntroWelcomeImmediate(): void {
    if (this.introCaptionRevealTimer !== null) {
      window.clearTimeout(this.introCaptionRevealTimer);
      this.introCaptionRevealTimer = null;
    }
    if (this.introBlackHoldTimer !== null) {
      window.clearTimeout(this.introBlackHoldTimer);
      this.introBlackHoldTimer = null;
    }
    if (this.introWelcomeFallbackTimer !== null) {
      window.clearTimeout(this.introWelcomeFallbackTimer);
      this.introWelcomeFallbackTimer = null;
    }
    if (this.introWelcomeClearTimer !== null) {
      window.clearTimeout(this.introWelcomeClearTimer);
      this.introWelcomeClearTimer = null;
    }
    this.introZoomActive = false;
    this.root.classList.remove('intro-zoom-hidden');
    this.root.classList.remove('intro-hint-pending');
    this.introWelcomeHost.innerHTML = '';
  }

  public clearInnerThoughtImmediate(): void {
    if (this.thoughtTypeTimer !== null) {
      window.clearInterval(this.thoughtTypeTimer);
      this.thoughtTypeTimer = null;
    }
    if (this.thoughtFadeTimer !== null) {
      window.clearTimeout(this.thoughtFadeTimer);
      this.thoughtFadeTimer = null;
    }
    if (this.thoughtClearTimer !== null) {
      window.clearTimeout(this.thoughtClearTimer);
      this.thoughtClearTimer = null;
    }
    this.thoughtHost.innerHTML = '';
  }

  public showInnerThought(text: string, skipRecord = false): void {
    const cleanText = applyTofuText(text, Boolean(this.store.state.settings.removeChickenReferences));
    if (!skipRecord) {
      const districtName = this.store.state.currentBuildingId
        ? getBuildingById(this.store.state.currentBuildingId)?.name ?? 'Indoors'
        : getDistrictAt(this.store.state.playerX, this.store.state.playerZ).name;
      this.store.recordMusing(cleanText, districtName);
      this.musingReplayIdx = 0;
    }
    // Update the subtle HUD musings counter badge in place without forcing a full DOM rebuild
    const musingCountEl = this.root.querySelector<HTMLElement>('#hud-musing-count');
    if (musingCountEl) {
      musingCountEl.textContent = String((this.store.state.musingLog ?? []).length);
    }
    // Keep the credits and dialogue free of ambient captions.
    if (this.cinematicTourMode || this.modal || this.phoneOpen) return;
    this.clearIntroWelcomeImmediate();
    if (this.thoughtTypeTimer !== null) {
      window.clearInterval(this.thoughtTypeTimer);
      this.thoughtTypeTimer = null;
    }
    if (this.thoughtFadeTimer !== null) window.clearTimeout(this.thoughtFadeTimer);
    if (this.thoughtClearTimer !== null) window.clearTimeout(this.thoughtClearTimer);
    this.thoughtHost.innerHTML = `<div class="inner-thought-caption">${esc(cleanText)}</div>`;
    const caption = this.thoughtHost.querySelector<HTMLElement>('.inner-thought-caption');
    // Write-on word-by-word animation in live browsers (instant in JSDOM tests)
    if (caption && !this.isHeadlessTestEnv()) {
      const words = cleanText.split(/\s+/).filter(Boolean);
      if (words.length > 2) {
        let wIdx = 0;
        caption.textContent = '';
        caption.classList.add('is-typing');
        const stepMs = Math.max(28, Math.min(48, Math.round(1500 / Math.max(8, words.length))));
        const dillonMusingDur = Math.min(1.15, Math.max(0.45, (words.length * stepMs) / 1000));
        this.sound.playDillonGibberish?.(dillonMusingDur);
        this.thoughtTypeTimer = window.setInterval(() => {
          if (!caption.isConnected) {
            if (this.thoughtTypeTimer !== null) {
              window.clearInterval(this.thoughtTypeTimer);
              this.thoughtTypeTimer = null;
            }
            this.sound.stopDillonGibberish?.();
            return;
          }
          wIdx++;
          caption.textContent = words.slice(0, wIdx).join(' ');
          if (wIdx >= words.length) {
            if (this.thoughtTypeTimer !== null) {
              window.clearInterval(this.thoughtTypeTimer);
              this.thoughtTypeTimer = null;
            }
            caption.textContent = cleanText;
            caption.classList.remove('is-typing');
          }
        }, stepMs);
      }
    }
    // Scale display duration generously with text length so longer musings never vanish before you finish reading!
    const holdMs = Math.max(11000, Math.min(23000, 7200 + cleanText.length * 62));
    // A scripted reflection gets twelve seconds of silence after its fade, even at low energy.
    if (!this.ambient) this.quietUntil = Date.now() + holdMs + 2700 + 12000;
    this.thoughtFadeTimer = window.setTimeout(() => {
      caption?.classList.add('fading');
    }, holdMs);
    this.thoughtClearTimer = window.setTimeout(() => {
      this.thoughtHost.innerHTML = '';
      this.lastThoughtClearedAtMs = Date.now();
      if (this.gallerySpeaking && this.store.state.currentBuildingId===ORDO.id &&
          !this.modal && !this.phoneOpen && this.store.state.phase!=='title') {
        this.showInnerThought(this.nextReflection());
      }
    }, holdMs + 2700);
  }

  private getAnnouncedThelemaSpot() {
    const announcement = this.thelemaAnnouncement;
    const active = this.scene.getActiveThelemaSpot?.();
    return announcement && active && announcement.x === active.x && announcement.z === active.z
      ? announcement
      : null;
  }

  private stopThelemaTracking(): void {
    if (!this.trackingThelema) return;
    this.trackingThelema = false;
    this.scene.setThelemaTracking?.(false);
  }

  private isThelemaTrackingExpired(): boolean {
    const { phase, currentBuildingId } = this.store.state;
    return currentBuildingId === 'thelema_lodge' || phase === 'title' || phase === 'modern_toronto' ||
      !this.getAnnouncedThelemaSpot();
  }

  private selectQuestGuidance(): void {
    this.stopThelemaTracking();
    this.pinnedMapBuildingId = null;
    this.scene.clearWaypoint?.();
    this.lastRadarKey = '';
    this.lastRadarX = Infinity;
  }

  private trackVisit(b:typeof KENNEL):void {
    this.selectQuestGuidance();
    const door=this.scene.getLiveBuildingDoorPosition?.(b.id) ?? getBuildingDoorPosition(b);
    this.scene.pointWayTo?.(door.x,door.z,b.name,parseInt(b.accentColor.slice(1),16),'visit',b.id);
    this.showQuestMapPins=true;
    this.modal=null;
    this.phoneOpen=false;
    this.render();
  }

  private guideRapFeud(): void {
    this.selectQuestGuidance();
    const status = getRapFeudStatusSummary(this.store.getRapFeudStep()).status;
    const destination = status === 'go_to_hairy' ? STREET_WANDERERS.find(w=>w.id===HAIRY_MAGG_ID)
      : status === 'go_to_drake' ? getSecretWorldEntityById('secret_drake') : null;
    if (destination) this.scene.pointWayTo?.(destination.pos.x,destination.pos.z,destination.name,0xffae42,'feud');
  }

  private trackThelemaGathering(): void {
    if (this.isThelemaTrackingExpired()) return;
    this.pinnedMapBuildingId = null;
    if(this.scene.getWayfinderTarget?.()?.source==='visit') this.scene.clearWaypoint?.();
    this.trackingThelema = true;
    this.scene.setThelemaTracking?.(true);
    this.modal = null;
    this.openBookReaderId = null;
    this.phoneOpen = false;
    this.render();
    this.root.querySelector<HTMLElement>('#hud-thelema-tracker [data-action="open-map"]')?.focus();
  }

  public notifyThelemaGathering(spotName: string, x: number, z: number, force = false): void {
    const wasTracking = this.trackingThelema;
    this.stopThelemaTracking();
    this.thelemaAnnouncement = null;
    if (wasTracking) this.render();
    if (!force) {
      const elapsedMs = this.gameStartedAtMs > 0 ? Date.now() - this.gameStartedAtMs : 0;
      const progressedEnough =
        this.store.state.totalStepsInBlood >= 24 || this.store.state.collectedCardIds.length >= 1;
      if (elapsedMs < 75_000 || !progressedEnough) {
        return;
      }
    }
    const announcement = { name: spotName, x, z };
    this.thelemaAnnouncement = announcement;
    this.sound.playBeerClink();
    this.pushToast(
      '🕯️ Unmarked Lantern-Lit Door',
      `A low hum drifts from a lit doorway near ${spotName}. ${gatheringHint(this.store.state.gatheringVisits)}`,
      'info',
      {
        label: 'Track Toronno Thelema gathering',
        run: () => {
          if (this.thelemaAnnouncement === announcement) this.trackThelemaGathering();
        }
      }
    );
  }

  public openCitadelSealedNotice(): void {
    this.stopThelemaLiveTimer();
    this.sound.playUiOpen?.('dialog');
    this.sound.playGothicCue?.('iron_gate', { volumeScale: 0.72 });
    this.modal = { kind: 'citadel_sealed' };
    this.render();
  }

  private toggleGrimoire(tab: 'major' | 'tree' | 'minor' | 'unified'): void {
    if (this.modal?.kind === 'grimoire') {
      this.sound.playUiClose?.();
      this.modal = null;
    this.openBookReaderId = null;
    } else {
      this.stopThelemaLiveTimer();
      this.sound.playUiOpen?.('grimoire');
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.84 });
      this.modal = {
        kind: 'grimoire',
        tab,
        sephirahFilter: 'all',
        suitFilter: 'all',
        selectedCardId: null,
        selectedSephirah: 10
      };
    }
    this.render();
  }

  public openBookshelf(): void {
    if (!this.modal && !this.phoneOpen) this.toggleRelics();
  }

  private toggleRelics(tab: 'relics' | 'books' | 'notes' = 'books'): void {
    this.readingNote = '';
    if (this.modal?.kind === 'relics') {
      this.sound.playUiClose?.();
      this.modal = null;
    this.openBookReaderId = null;
    } else {
      this.stopThelemaLiveTimer();
      this.sound.playUiOpen?.('grimoire');
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.78 });
      this.modal = {
        kind: 'relics',
        tab
      };
    }
    this.render();
  }

  private getOwnedReadableBookIds(): string[] {
    const unlockedSecretIds = new Set(this.store.state.unlockedSecretBookIds ?? []);
    const secretIds = [
      ...SECRET_QUESTS.filter((sq) => unlockedSecretIds.has(sq.rewardBook.id)).map((sq) => sq.rewardBook.id),
      ...(unlockedSecretIds.has(RAP_FEUD_BOOK_ID) ? [RAP_FEUD_BOOK_ID] : []),
      ...(unlockedSecretIds.has(BARRON_OBORMA_BOOK_ID) ? [BARRON_OBORMA_BOOK_ID] : []),
      ...BILLIONAIRE_RARE_BOOKS.filter((bk) => unlockedSecretIds.has(bk.id)).map((bk) => bk.id)
    ];
    const ownedSet = new Set(this.store.state.ownedBookIds);
    const selfIds = DILLON_SELF_BOOKS.filter((sb) => ownedSet.has(sb.id)).map((sb) => sb.id);
    const lexIds = LEXICON_BOOKS.filter((lb) => ownedSet.has(lb.id)).map((lb) => lb.id);
    const stdIds = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS]
      .filter((b) => ownedSet.has(b.id))
      .map((b) => b.id);
    return Array.from(new Set([...secretIds, ...selfIds, ...lexIds, ...stdIds]));
  }

  private stepOpenBookReader(dir: -1 | 1): void {
    if (!this.openBookReaderId || this.openBookReaderCloseTimer !== null) return;
    const ids = this.getOwnedReadableBookIds();
    if (ids.length <= 1) return;
    const idx = ids.indexOf(this.openBookReaderId);
    const nextIdx = idx < 0 ? 0 : (idx + dir + ids.length) % ids.length;
    this.reflectOnVolume();
    this.openBookReaderId = ids[nextIdx];
    this.sound.playGothicCue?.('page_turn', { volumeScale: 0.85 });
    this.render();
  }

  private getVisibleGrimoireCardIds(): string[] {
    if (this.modal?.kind !== 'grimoire') return [];
    const m = this.modal;
    const collected = this.store.getCollectedSet();
    if (m.tab === 'minor') {
      return this.store.minorCards
        .filter((c) => {
          if (m.suitFilter !== 'all' && c.suit !== m.suitFilter) return false;
          if (m.sephirahFilter === 'courts') return c.number >= 11;
          if (m.sephirahFilter !== 'all') return c.sephirah === m.sephirahFilter && c.number <= 10;
          return true;
        })
        .map((c) => c.id);
    }
    const nextMajor = this.store.getNextMajorArcana();
    const showAllSlots = Boolean(m.revealAllMajor) || this.store.getMajorCollectedCount() >= 10;
    const list = showAllSlots
      ? this.store.majorCards
      : this.store.majorCards.filter((c) => collected.has(c.id) || (nextMajor !== null && c.id === nextMajor.id));
    return list.map((c) => c.id);
  }

  private stepGrimoireSelectedCard(dir: -1 | 1): void {
    if (this.modal?.kind !== 'grimoire' || !this.modal.selectedCardId) return;
    const ids = this.getVisibleGrimoireCardIds();
    if (ids.length <= 1) return;
    const idx = ids.indexOf(this.modal.selectedCardId);
    const nextIdx = idx < 0 ? 0 : (idx + dir + ids.length) % ids.length;
    this.modal.selectedCardId = ids[nextIdx];
    this.sound.playGothicCue?.('page_turn', { volumeScale: 0.78 });
    this.render();
  }

  private getRelationTriggerButtons(speakerId: string): { html: string; count: number } {
    if (this.store.state.phase === 'modern_toronto') return { html: '', count: 0 };
    const ops = getRelationshipOpinionsForNpc(speakerId);
    if (ops.length === 0) return { html: '', count: 0 };
    const html = ops
      .map((op) => {
        this.offerConversationAside('relation:' + op.targetId);
        return `<button type="button" class="btn-secondary" style="font-size:0.84rem;padding:7px 12px;border-color:rgba(168,205,255,0.46);color:#dcecff" data-action="ask-npc-relation" data-speaker="${esc(speakerId)}" data-target="${esc(op.targetId)}">🗣️ Did you know about ${esc(op.targetName)}?</button>`;
      })
      .join('');
    return { html, count: ops.length };
  }

  private renderRelationOpinionCard(speakerId: string, targetId: string): string {
    const speaker = this.store.npcMap.get(speakerId) ?? STREET_WANDERERS.find(w => w.id === speakerId);
    const speakerName = speaker?.name ?? CINEMA_DIRECTORS.find(d => d.id === speakerId)?.name ?? 'The director';
    const accentColor = speaker && 'accentColor' in speaker ? speaker.accentColor : '#edc678';
    const op = getRelationshipOpinionsForNpc(speakerId).find((o) => o.targetId === targetId);
    if (!op) return '';
    const stanceTag =
      op.stance === 'warm' ? 'Old Bond' : op.stance === 'rival' ? 'Old Rivalry' : 'Complicated History';
    return `
      <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:${esc(accentColor)};margin-top:10px">
        <div class="rpg-speaker-name" style="color:${esc(accentColor)}">
          <span>${esc(speakerName)} on ${esc(op.targetName)}</span>
          <span style="font-size:0.74rem;opacity:0.82">${stanceTag}</span>
        </div>
        <div class="rpg-dialog-line">“${esc(op.opinion)}”</div>
      </div>
      <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
        <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
        <div class="rpg-dialog-line quiet">“${esc(op.dillonReply)}”</div>
      </div>
    `;
  }

  private readingNote = '';
  private readingCounts = new Map<string, number>();

  private reflectOnVolume(): void {
    const book = this.openBookReaderId && this.getReadableBookDetails(this.openBookReaderId);
    if (!book) return;
    const count = this.readingCounts.get(book.id) ?? 0;
    this.readingCounts.set(book.id, count + 1);
    this.readingNote = applyTofuText(readingThought(book, count, DILLON_SELF_BOOK_BY_ID.has(book.id)),
      Boolean(this.store.state.settings.removeChickenReferences));
    this.showInnerThought(this.readingNote);
  }

  private readingAside(): string {
    return this.readingNote ? `<aside class="reading-note" role="status"><strong>Dillon · After reading</strong> ${esc(this.readingNote)}</aside>` : '';
  }

  private openBookReader(bookId: string): void {
    if (!this.getReadableBookDetails(bookId)) return;
    if (this.openBookReaderCloseTimer !== null) {
      window.clearTimeout(this.openBookReaderCloseTimer);
      this.openBookReaderCloseTimer = null;
    }
    this.readingNote = '';
    this.openBookReaderId = bookId;
    this.sound.playGothicCue?.('page_turn', { volumeScale: 0.92 });
    this.render();
  }

  private closeBookReader(): void {
    if (!this.openBookReaderId) return;
    if (this.openBookReaderCloseTimer !== null) return;
    this.reflectOnVolume();
    this.sound.playGothicCue?.('page_turn', { volumeScale: 0.62 });
    const overlay = this.root.querySelector<HTMLElement>('.book-reader-backdrop');
    if (!overlay || this.isHeadlessTestEnv()) {
      this.openBookReaderId = null;
      this.render();
      return;
    }
    overlay.classList.add('is-closing');
    if (this.openBookReaderCloseTimer !== null) {
      window.clearTimeout(this.openBookReaderCloseTimer);
    }
    this.openBookReaderCloseTimer = window.setTimeout(() => {
      this.openBookReaderCloseTimer = null;
      this.openBookReaderId = null;
      this.render();
    }, 250);
  }

  public pushPickupNotice(title: string, subtitle: string, kind: 'poultry' | 'relic'): void {
    const tofuOn = Boolean(this.store.state.settings.removeChickenReferences);
    const el = document.createElement('div');
    el.className = `pickup-pill ${kind}`;
    el.innerHTML = `
      <div style="font-weight:600;color:${kind === 'poultry' ? '#ffb3b9' : 'var(--gold)'}">${esc(applyTofuText(title, tofuOn))}</div>
      <details class="lore-disclosure" style="margin-top:4px;padding:2px 6px">
        <summary style="font-size:0.69rem">✦ Read note</summary>
        <div style="font-size:0.71rem;color:var(--text-muted);font-style:italic">${esc(applyTofuText(subtitle, tofuOn))}</div>
      </details>
    `;
    let fadeT = 0;
    let removeT = 0;
    const schedule = (ms: number) => {
      fadeT = window.setTimeout(() => el.classList.add('fading'), ms);
      removeT = window.setTimeout(() => el.remove(), ms + 900);
    };
    el.addEventListener('mouseenter', () => {
      window.clearTimeout(fadeT);
      window.clearTimeout(removeT);
      el.classList.remove('fading');
    });
    el.addEventListener('mouseleave', () => schedule(3800));
    this.pickupHost.appendChild(el);
    while (this.pickupHost.children.length > 2) {
      this.pickupHost.firstElementChild?.remove();
    }
    schedule(5200);
  }

  public pushToast(
    title: string,
    body: string,
    tone: 'gold' | 'crimson' | 'info' = 'gold',
    action?: { label: string; run: () => void }
  ): void {
    const tofuOn = Boolean(this.store.state.settings.removeChickenReferences);
    const el = document.createElement('div');
    el.className = `toast-item ${tone}`;
    el.innerHTML = `
      <button class="toast-close-btn" title="Dismiss">✕</button>
      <div class="toast-title" style="padding-right:16px">${esc(applyTofuText(title, tofuOn))}</div>
      <div class="toast-body">${esc(applyTofuText(body, tofuOn))}</div>
      ${action ? `<button type="button" class="btn-secondary toast-action">${esc(action.label)}</button>` : ''}
    `;
    let fadeT = 0;
    let removeT = 0;
    const scheduleFade = () => {
      window.clearTimeout(fadeT);
      window.clearTimeout(removeT);
      el.classList.remove('fading');
      fadeT = window.setTimeout(() => el.classList.add('fading'), 5800);
      removeT = window.setTimeout(() => el.remove(), 6800);
    };
    el.addEventListener('mouseenter', () => {
      window.clearTimeout(fadeT);
      window.clearTimeout(removeT);
      el.classList.remove('fading');
    });
    el.addEventListener('mouseleave', scheduleFade);
    if (action) {
      el.addEventListener('focusin', () => {
        window.clearTimeout(fadeT);
        window.clearTimeout(removeT);
        el.classList.remove('fading');
      });
      el.addEventListener('focusout', scheduleFade);
      el.classList.add('toast-item-actionable');
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        window.clearTimeout(fadeT);
        window.clearTimeout(removeT);
        el.remove();
        action.run();
      });
    }
    el.querySelector('.toast-close-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      window.clearTimeout(fadeT);
      window.clearTimeout(removeT);
      el.remove();
    });
    this.toastHost.appendChild(el);
    while (this.toastHost.children.length > 2) {
      this.toastHost.firstElementChild?.remove();
    }
    scheduleFade();
  }

  public render(): void {
    if (this.trackingThelema && this.isThelemaTrackingExpired()) {
      this.stopThelemaTracking();
      this.thelemaAnnouncement = null;
    }
    this.syncDialogZoom();
    this.cachedLabelsSlot = null;
    this.cachedRadarSlot = null;
    this.cachedNearbySlot = null;
    this.activeLabelPills.clear();
    const s = this.store.state;
    const hasPhone =
      s.totalStepsInBlood >= 14 ||
      s.collectedCardIds.length > 0 ||
      Object.keys(s.inventory).length >= 3 ||
      s.currentBuildingId !== null ||
      this.phoneOpen;
    const elapsedSinceStartMs = this.gameStartedAtMs > 0 ? Date.now() - this.gameStartedAtMs : 0;
    if (
      hasPhone &&
      !this.phoneIntroShown &&
      s.phase !== 'title' &&
      s.totalStepsInBlood >= 36 &&
      elapsedSinceStartMs >= 60000 &&
      s.collectedCardIds.length === 0
    ) {
      this.phoneIntroShown = true;
      this.showInnerThought('My phone buzzed quietly in my pocket. Check the bottom bar whenever you want.');
    }
    const hasExploreTools =
      s.totalStepsInBlood >= 14 ||
      Object.keys(s.inventory).length >= 2 ||
      s.collectedCardIds.length > 0 ||
      s.ownedBookIds.length > 0 ||
      s.currentBuildingId !== null;
    // Smart progressive reveal: keep the Tarot Deck & Tree of Qabalah hidden until Dillon binds his 1st card!
    const hasGrimoire = this.store.isGrimoireRevealed();

    if (s.phase === 'title') {
      this.introZoomActive = false;
      this.root.classList.remove('intro-zoom-hidden');
      document.body.classList.toggle('modal-overlay-open', Boolean(this.modal));
      const titleModalHtml =
        this.modal?.kind === 'saves'
          ? this.renderSavesModal()
          : this.modal?.kind === 'new_game_confirm'
            ? this.renderNewGameConfirmModal()
            : '';
      this.root.innerHTML = this.renderTitleScreen() + titleModalHtml;
      this.bindTitleEvents();
      if (titleModalHtml) {
        this.bindInteractiveEvents();
      }
      return;
    }
    const overlayActive = Boolean(this.modal || this.phoneOpen);
    document.body.classList.toggle('modal-overlay-open', overlayActive);
    if (overlayActive && this.thoughtHost.childElementCount > 0) {
      this.clearInnerThoughtImmediate();
    }
    this.root.classList.toggle(
      'intro-zoom-hidden',
      this.introZoomActive || this.sixxerCinematicActive || this.cinematicTourMode !== null
    );

    const majorCount = this.store.getMajorCollectedCount();
    if (s.currentBuildingId!==ORDO.id) this.gallerySpeaking=false;
    if (majorCount<22) this.galleryAnnounced=false;
    else if (!this.galleryAnnounced && !overlayActive && !this.introZoomActive && !this.sixxerCinematicActive && !this.cinematicTourMode) {
      this.galleryAnnounced=true;
      this.pushToast('New secret quest · Ordo Templi Orientis',
        'A door has opened on the south face of the Legislature at Queen’s Park. Find it under Whispers.', 'gold');
    }
    const minorCount = this.store.getMinorCollectedCount();
    const totalCards = majorCount + minorCount;
    const unreadDisbar = this.store.getUnreadCoalbucketCount();
    const exploredPct = this.store.getExploredPercent();
    const hasQuestTracker =
      s.discoveredQuestCardIds.length > 0 ||
      s.collectedCardIds.length > 0 ||
      s.activeQuestCardId !== null ||
      Boolean(s.activeSecretQuestId);
    const curBuilding = s.currentBuildingId ? getBuildingById(s.currentBuildingId) : null;
    const district = getDistrictAt(s.playerX, s.playerZ);
    const activeCard = s.activeQuestCardId ? this.store.cardMap.get(s.activeQuestCardId) ?? null : null;

    const waypoint = this.scene.getWayfinderTarget?.();
    const activeThelema = this.trackingThelema ? this.getAnnouncedThelemaSpot() : null;
    let distText = '';
    if (activeCard && !s.currentBuildingId) {
      distText = this.formatCompassBearing(s.playerX, s.playerZ, activeCard.quest.x, activeCard.quest.z);
    }

    const compactChips: string[] = [];
    if (hasGrimoire) {
      compactChips.push(`<span class="hud-compact-chip" title="Bound Arcana (open Grimoire for full deck & Qabalah)">🃏 <strong>${totalCards}</strong></span>`);
    }
    if (s.chickenCount > 0) {
      compactChips.push(`<span class="hud-compact-chip" title="Unfeathered poultry">🍗 <strong>${s.chickenCount}</strong></span>`);
    }
    if (hasExploreTools || (s.dollars ?? 0) > 0) {
      compactChips.push(`<span class="hud-compact-chip" style="border-color:rgba(130,224,154,0.45);color:#c8f7d4" title="Dillon's Cash on Hand">💵 <strong>$${s.dollars ?? 0}</strong></span>`);
    }
    compactChips.push(`<button type="button" class="hud-compact-chip energy-chip" data-action="energy-map" data-filter="produce" title="Energy · Find produce shops" aria-label="Energy · Find produce shops">
      ⚡ <strong data-energy>${this.store.getOrganicNourishment()}%</strong></button>`);
    if (hasExploreTools && !curBuilding) {
      compactChips.push(`<button type="button" class="hud-compact-chip" style="cursor:pointer" data-action="open-map" title="Open Toronno Cartography">🗺️ <strong>${exploredPct}%</strong></button>`);
    }
    const musingCount = (s.musingLog ?? []).length;
    const musingChips: string[] = [];
    musingChips.push(
      `<button type="button" class="hud-compact-chip" style="cursor:pointer" data-action="open-musings" title="Read All Past Musings &amp; Whispers">💭 <strong id="hud-musing-count">${musingCount}</strong></button>`
    );
    if (musingCount > 0) {
      musingChips.push(
        `<button type="button" class="hud-compact-chip" style="cursor:pointer" data-action="replay-last-musing" title="Cycle through the last three musings" aria-label="Replay recent musings"><span aria-hidden="true" style="font-size:1.2em">↺</span> Replay musings</button>`
      );
    }

    const renderedHtml = `
      ${this.sixxerCinematicActive ? '<div class="drake-nameplate">6ixxer the Drake</div>' : ''}
      <div class="hud-top-left pointer-auto">
        <div class="hud-card hud-compact-card">
          <div class="hud-location-name${curBuilding ? '' : ' hud-district'}">
            ${s.phase === 'modern_toronto' ? '☀️ Daytime Toronno' : curBuilding ? `🕯️ ${esc(curBuilding.name)}` : `🌙 ${esc(district.name)}`}
          </div>
          ${compactChips.length > 0 ? `<div class="hud-compact-row">${compactChips.join('')}</div>` : ''}
          <div data-coffee>${this.coffeeHud()}</div>
          <div data-hunger role="status">${this.hungerHud()}</div>
          <div class="hud-compact-row hud-musings">
            <div class="hud-musing-actions">${musingChips.join('')}</div>
            <span class="cosmetic-clock-pill" title="Toronno Night Clock">${s.phase === 'modern_toronto' ? '☀️' : '🕛'} <span data-game-clock>${esc(this.getCosmeticClock())}</span></span>
          </div>
        </div>

        ${(() => {
          if(waypoint?.source==='visit') {
            const bearing=s.currentBuildingId?'Step outside to follow the arrow.':this.formatCompassBearing(s.playerX,s.playerZ,waypoint.x,waypoint.z);
            return `<div class="hud-card hud-compact-card quest-banner">
              <div class="quest-banner-title">${waypoint.buildingId===KENNEL.id?'🎸':'🌿'} ${esc(waypoint.label)}</div>
              <div id="hud-visit-bearing" class="quest-banner-meta">${esc(bearing)}</div>
              <div class="quest-banner-actions"><button class="btn-secondary" data-action="open-map">Map</button>
              <button class="btn-secondary" data-action="clear-waypoint">Stop tracking</button></div></div>`;
          }
          if (s.phase === 'modern_toronto') {
            return `
          <div class="hud-card quest-banner" style="border-left-color:#5bb8f5">
            <div class="quest-banner-title"><span>☀️ All 78 Arcana Exhausted</span></div>
            <div class="quest-banner-meta">The long night has burned into an ordinary Tuesday afternoon in Toronno. Roam freely, or reset to descend once more.</div>
          </div>`;
          }
          const tutorialHtml = this.renderTutorialTracker();
          if (activeThelema) {
            const door = this.scene.getThelemaDoorWorldPos?.() ?? activeThelema;
            const bearing = s.currentBuildingId
              ? 'Step outside to follow the golden arrow.'
              : this.formatCompassBearing(s.playerX, s.playerZ, door.x, door.z);
            return `
              <div id="hud-thelema-tracker" class="hud-card hud-compact-card quest-banner">
                <div class="quest-banner-title"><span>🕯️ Toronno Thelema Gathering</span></div>
                <div class="quest-banner-meta">${esc(activeThelema.name)} · Lantern-lit door</div>
                <div class="quest-banner-meta" id="hud-thelema-bearing">${esc(bearing)}</div>
                <div class="quest-banner-actions">
                  <button type="button" class="btn-secondary" data-action="open-map">Map</button>
                  <button type="button" class="btn-secondary" data-action="untrack-thelema">Stop tracking</button>
                </div>
              </div>
              ${this.hudQuestsCollapsed ? '' : tutorialHtml}`;
          }
          if (waypoint?.source === 'feud') {
            const info = getRapFeudStatusSummary(this.store.getRapFeudStep());
            return `<div class="hud-card quest-banner"><div class="quest-banner-title">🎤 ${esc(waypoint.label)} · ${info.roundNumber} / ${RAP_FEUD_ROUNDS.length}</div>
              <div class="quest-banner-meta">${esc(info.objective)}</div>
              <div class="quest-banner-actions"><button class="btn-secondary" data-action="open-map">Map</button>
              <button class="btn-secondary" data-action="clear-waypoint">Stop tracking</button></div></div>`;
          }
          const trackedKind = hasQuestTracker
            ? (s.trackedQuestKind ?? (activeCard ? 'card' : s.activeSecretQuestId ? 'secret' : 'none'))
            : 'none';
          const activeSecret =
            trackedKind === 'secret' && s.activeSecretQuestId
              ? getSecretQuestById(s.activeSecretQuestId)
              : null;
          const showSecretBanner = Boolean(
            activeSecret && this.store.getSecretQuestStatus(activeSecret.id) !== 'completed'
          );
          const showCardBanner = Boolean(trackedKind !== 'none' && !showSecretBanner && activeCard);
          const hasAnyCollapsibleCard = showSecretBanner || showCardBanner || Boolean(tutorialHtml);

          if (!hasAnyCollapsibleCard) return '';

          if (this.hudQuestsCollapsed) {
            const pillAccent = showSecretBanner
              ? activeSecret!.accentColor
              : showCardBanner
                ? 'var(--gold)'
                : '#8ad8ff';
            const pillLabel = showSecretBanner
              ? `✦ ${activeSecret!.shortTitle}`
              : showCardBanner
                ? activeCard!.kind === 'major'
                  ? '✦ Active Quest'
                  : '◈ Side Thread'
                : '🧭 Quests & Pointers';
            return `
              <button type="button" id="hud-quests-collapsed-pill" class="hud-card hud-quest-collapse-pill" style="border-left-color:${esc(pillAccent)}" data-action="toggle-hud-quests-collapse" title="Expand Quest &amp; Pointer HUD">
                <span class="hud-quest-collapse-label">${esc(pillLabel)}</span>
                <span class="hud-quest-collapse-chevron">▸ Expand</span>
              </button>
            `;
          }

          let questCardHtml = '';
          // 1. Secret Quest Tracked on HUD (exclusively 1 card at a time!)
          if (showSecretBanner && activeSecret) {
            const stepNum = this.displaySecretStep(activeSecret.id);
            const stepSpec = activeSecret.steps[stepNum - 1];
            const needsEntity =
              Boolean(activeSecret.worldEntity) &&
              !(s.metSecretEntityIds ?? []).includes(activeSecret.worldEntity!.id);
            const liveMouse = activeSecret.id === MODEST_MOUSE_QUEST_ID
              ? this.scene.getQuestMouseWorldPos?.(MODEST_MOUSE_RAT_IDX) : null;
            const targetPos = liveMouse ?? (needsEntity && activeSecret.worldEntity ? activeSecret.worldEntity.pos : activeSecret.giverPos);
            const sDist = !s.currentBuildingId
              ? this.formatCompassBearing(s.playerX, s.playerZ, targetPos.x, targetPos.z)
              : '';
            questCardHtml = `
              <div id="hud-secret-tracker" class="hud-card hud-compact-card quest-banner" style="padding:9px 12px !important;border-left-color:${esc(activeSecret.accentColor)}">
                <div class="quest-banner-title" style="font-size:0.84rem">
                  <span style="color:${esc(activeSecret.accentColor)}">✦ ${esc(activeSecret.shortTitle)} (${stepNum}/3)</span>
                  <div style="display:flex;align-items:center;gap:6px">
                    ${sDist ? `<span id="hud-secret-bearing" style="font-size:0.76rem;color:var(--gold-soft);white-space:nowrap">${esc(sDist)}</span>` : ''}
                    <button type="button" class="hud-collapse-icon-btn" data-action="toggle-hud-quests-collapse" title="Collapse Quest &amp; Pointer HUD" aria-label="Collapse Quest HUD">▾</button>
                  </div>
                </div>
                <div style="color:#fff4dc;font-size:0.84rem;line-height:1.38;margin-top:4px">▸ ${esc(stepSpec.objective)}</div>
                <div class="quest-banner-actions" style="margin-top:7px;justify-content:space-between">
                  <button class="btn-secondary" style="font-size:0.76rem;padding:4px 10px" data-action="walk-secret-active" data-secret="${esc(activeSecret.id)}">🧭 Point Way</button>
                  <button class="btn-secondary" style="font-size:0.74rem;padding:4px 8px;opacity:0.85" data-action="untrack-quest" title="Hide from HUD (stays in Quest Log)">✕ Hide</button>
                </div>
              </div>
            `;
          } else if (showCardBanner && activeCard) {
            // 2. Main or Side Quest Tracked on HUD
            const req = this.store.checkRitualRequirements(activeCard.id);
            const giver = this.store.npcMap.get(activeCard.quest.giverNpcId);
            const targetBld =
              activeCard.quest.locationType === 'building'
                ? getBuildingById(activeCard.quest.locationId)
                : null;
            const whereLabel = targetBld
              ? targetBld.name
              : getDistrictAt(activeCard.quest.x, activeCard.quest.z).name;
            const missingItemIds = (activeCard.quest.requiredItemIds ?? []).filter(
              (id) => !(s.inventory[id] > 0)
            );
            let nextStepText = `See ${giver?.name ?? 'the guardian'} (${whereLabel})`;
            if (missingItemIds.length > 0) {
              const firstMissing = this.store.itemMap.get(missingItemIds[0]);
              nextStepText = `Find ${firstMissing?.name ?? missingItemIds[0]}`;
            } else if (req.missingChicken > 0) {
              nextStepText = `Need ${req.missingChicken} more poultry`;
            } else if (req.missingAspects.length > 0) {
              const a = req.missingAspects[0];
              nextStepText = `Raise ${ASPECT_META[a.aspect].name.split(' ')[0]} ${a.have}/${a.need}`;
            }
            questCardHtml = `
              <div id="hud-quest-tracker" class="hud-card hud-compact-card quest-banner" style="padding:9px 12px !important">
                <div class="quest-banner-title" style="font-size:0.84rem">
                  <span>${activeCard.kind === 'major' ? `✦ Main Path` : `◈ Side Thread`}</span>
                  <div style="display:flex;align-items:center;gap:6px">
                    ${distText ? `<span style="font-size:0.76rem;color:var(--gold-soft);white-space:nowrap">${esc(distText)}</span>` : ''}
                    <button type="button" class="hud-collapse-icon-btn" data-action="toggle-hud-quests-collapse" title="Collapse Quest &amp; Pointer HUD" aria-label="Collapse Quest HUD">▾</button>
                  </div>
                </div>
                <div style="color:#fff4dc;font-size:0.84rem;line-height:1.38;margin-top:4px">${req.ready ? '★' : '▸'} ${esc(nextStepText)}</div>
                <div class="quest-banner-actions" style="margin-top:7px;justify-content:space-between">
                  <button class="btn-secondary" style="font-size:0.76rem;padding:4px 10px" data-action="fast-travel-active">🧭 Point Way</button>
                  <button class="btn-secondary" style="font-size:0.74rem;padding:4px 8px;opacity:0.85" data-action="untrack-quest" title="Hide from HUD (stays in Quest Log)">✕ Hide</button>
                </div>
              </div>
            `;
          }
          return `${questCardHtml}${tutorialHtml}`;
        })()}
      </div>

      ${
        this.worldClickCount < 3 && s.totalStepsInBlood < 5
          ? `<div class="controls-hint pointer-auto">
              <div><strong>Click or hold</strong> on the street to walk &nbsp;&bull;&nbsp; <strong>Click</strong> people, glowing arcana circles, building nameplates &amp; relics to interact</div>
            </div>`
          : ''
      }

      <div id="world-labels-slot" class="world-labels-layer"></div>

      ${
        !curBuilding
          ? `<button type="button" id="mini-radar-slot" class="mini-radar pointer-auto" data-action="open-map" aria-label="Open Full Toronno Map" title="Click to Open Full Toronno Map (M)"></button>`
          : ''
      }

      <div id="nearby-prompt-slot">
        ${this.nearbyPrompt ? `<div class="nearby-prompt">${esc(this.nearbyPrompt)}</div>` : ''}
      </div>

      ${
        curBuilding?.id === 'thelema_lodge' && !this.modal
          ? `<div class="thelema-inworld-bar pointer-auto">
               <strong>Dillon</strong>
               <button class="btn-primary" data-action="thelema-inworld-interject">Discuss Crowley</button>
               <button class="btn-secondary" data-action="thelema-inworld-copium-rehab">Copium rehab</button>
               <button class="btn-secondary" data-action="thelema-inworld-beer">Beer · ${this.getThelemaSim().visitDrinks ?? 0}</button>
             </div>`
          : ''
      }

      <div class="hud-dock pointer-auto">
        ${
          this.ridingStreetcarLabel && !curBuilding
            ? `<button class="dock-btn active" data-action="step-off-streetcar">🚃 Step Off ${esc(this.ridingStreetcarLabel)}</button>`
            : ''
        }
        ${
          curBuilding
            ? `<button class="dock-btn exit-btn" data-action="exit-building">🚪 Exit to Streets</button>`
            : ''
        }
        ${
          hasPhone
            ? `<button class="dock-btn ${this.phoneOpen ? 'active' : ''}" data-action="toggle-phone" title="${esc(this.lastPhoneBuzzReason || 'Open Phone (P)')}">
                📱 Phone
                ${unreadDisbar > 0 ? `<span class="badge-count">${unreadDisbar} NEW</span>` : ''}
              </button>`
            : ''
        }
        <button class="dock-btn ${this.modal?.kind === 'quest_log' ? 'active' : ''}" data-action="open-quest-log">
          📋 Quests
        </button>
        ${
          hasGrimoire
            ? `<button class="dock-btn ${this.modal?.kind === 'grimoire' ? 'active' : ''}" data-action="open-grimoire">
                🃏 Grimoire
              </button>`
            : ''
        }
        ${
          hasExploreTools
            ? `<button class="dock-btn ${this.modal?.kind === 'relics' ? 'active' : ''}" data-action="open-relics">
                📚 Relics &amp; Books
              </button>
              <button class="dock-btn ${this.modal?.kind === 'map' ? 'active' : ''}" data-action="open-map">
                🗺️ Map
              </button>`
            : ''
        }
        <button class="dock-btn ${this.modal?.kind === 'settings' || this.modal?.kind === 'tutorial' ? 'active' : ''}" data-action="open-settings">
          ⚙️ Menu
        </button>
      </div>
      ${
        this.debugButtonVisible
          ? `<button class="dock-btn debug-btn debug-dock-right pointer-auto ${this.modal?.kind === 'debug' ? 'active' : ''}" data-action="open-debug" title="Open Debug Menu (Events, Buildings, Arcana, Ending, Perf)">
          🛠️ DEBUG
        </button>`
          : ''
      }

      ${this.showPerfHud ? this.renderPerfHudPill() : ''}
      ${
        this.treeOrbitActive
          ? `<div class="tree-orbit-banner pointer-auto">
              <span>🌳 Circling the Qabalistic Tree of Life</span>
              <button class="btn-secondary" style="font-size:0.78rem;padding:4px 12px" data-action="exit-tree-orbit">↓ Return to Street Level</button>
            </div>`
          : ''
      }
      ${this.phoneOpen ? this.renderPhone() : ''}
      ${this.modal ? this.renderModal() : ''}
      ${this.openBookReaderId ? this.renderOpenBookReaderOverlay() : ''}
    `;
    const previousArchive = this.root.querySelector<HTMLElement>('[data-replay-scope]');
    const openArchiveTopics = Array.from(previousArchive?.querySelectorAll('details') ?? [], (topic) => topic.open);
    const prevPhoneScreen = this.root.querySelector<HTMLElement>('.phone-screen');
    const prevPhoneScrollTop = prevPhoneScreen ? prevPhoneScreen.scrollTop : null;
    this.root.innerHTML = applyTofuHtml(renderedHtml, Boolean(s.settings.removeChickenReferences));

    this.prepareConversationTurns();
    const nextArchive = this.root.querySelector<HTMLElement>('[data-replay-scope]');
    if (previousArchive && nextArchive && nextArchive.dataset.replayScope === previousArchive.dataset.replayScope) {
      nextArchive.querySelectorAll('details').forEach((topic, index) => {
        topic.open = Boolean(openArchiveTopics[index]);
      });
      nextArchive.scrollTop = previousArchive.scrollTop;
    }
    this.bindInteractiveEvents();
    this.startNpcTypewriterIfNeeded();

    const nextPhoneScreen = this.root.querySelector<HTMLElement>('.phone-screen');
    if (nextPhoneScreen && this.phoneOpen) {
      if (this.pendingDisbarScrollToLatestCb && this.phoneApp === 'disbar' && this.disbarView === 'coalbucket') {
        this.pendingDisbarScrollToLatestCb = false;
        const alignCb = () => {
          if (this.phoneApp !== 'disbar' || this.disbarView !== 'coalbucket') return;
          const sc = this.root.querySelector<HTMLElement>('.phone-screen');
          const cbMsgs = sc?.querySelectorAll<HTMLElement>('.disbar-msg.coalbucket');
          const latestCb = cbMsgs && cbMsgs.length > 0 ? cbMsgs[cbMsgs.length - 1] : null;
          if (sc && latestCb) {
            const topRel = latestCb.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 10;
            sc.scrollTop = Math.max(0, topRel);
          }
        };
        alignCb();
        if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(alignCb);
      } else if (prevPhoneScrollTop !== null) {
        nextPhoneScreen.scrollTop = prevPhoneScrollTop;
      }

      if (this.phoneApp === 'disbar' && this.disbarView === 'coalbucket' && !this.isHeadlessTestEnv()) {
        const lastMsg = this.coalbucketChat[this.coalbucketChat.length - 1];
        if (lastMsg && lastMsg.author === 'dillon' && lastMsg.id !== this.lastTypedDisbarDillonId) {
          this.lastTypedDisbarDillonId = lastMsg.id;
          const el = nextPhoneScreen.querySelector<HTMLElement>(`.disbar-msg[data-msgid="${lastMsg.id}"] .disbar-text`);
          if (el) {
            const fullText = (el.textContent ?? '').trim();
            const words = fullText.split(/\s+/).filter(Boolean);
            if (words.length > 1) {
              if (this.disbarTypeTimer !== null) window.clearInterval(this.disbarTypeTimer);
              el.textContent = '';
              el.classList.add('is-typing');
              let wIdx = 0;
              const stepMs = Math.max(24, Math.min(48, Math.round(920 / Math.max(6, words.length))));
              this.disbarTypeTimer = window.setInterval(() => {
                if (!el.isConnected) {
                  if (this.disbarTypeTimer !== null) window.clearInterval(this.disbarTypeTimer);
                  this.disbarTypeTimer = null;
                  return;
                }
                wIdx++;
                el.textContent = words.slice(0, wIdx).join(' ');
                if (wIdx === 1 || wIdx % 3 === 1) this.sound.playTextRevealTick?.('parchment');
                const scNow = this.root.querySelector<HTMLElement>('.phone-screen');
                if (scNow) scNow.scrollTop = scNow.scrollHeight;
                if (wIdx >= words.length) {
                  if (this.disbarTypeTimer !== null) window.clearInterval(this.disbarTypeTimer);
                  this.disbarTypeTimer = null;
                  el.textContent = fullText;
                  el.classList.remove('is-typing');
                }
              }, stepMs);
            }
          }
        }
      }
    }

    // Smoothly animate newly opened menus, dialogs, and phone (never abrupt, never re-animating on tab clicks!)
    const curModalKind = this.modal?.kind ?? '';
    if (!this.isHeadlessTestEnv()) {
      if (curModalKind && curModalKind !== this.lastRenderedModalKind) {
        const backdrop = this.root.querySelector<HTMLElement>('.modal-backdrop, .dialog-bottom-backdrop');
        backdrop?.classList.add('is-entering');
      }
      if (this.phoneOpen && !this.wasPhoneOpen) {
        this.root.querySelector<HTMLElement>('.phone-shell')?.classList.add('is-entering');
      }
    }
    this.lastRenderedModalKind = curModalKind;
    this.wasPhoneOpen = this.phoneOpen;

    // Immediately paint the live minimap SVG so it is visible from frame 0
    const radarSlot = this.root.querySelector<HTMLElement>('#mini-radar-slot');
    if (radarSlot && !this.store.state.currentBuildingId) {
      this.renderMiniRadar(radarSlot, s.playerX, s.playerZ);
    }
  }

  private renderTitleScreen(): string {
    const hasSave = this.store.hasSavedGame();
    const pct = Math.max(0, Math.min(100, Math.round((this.preloadLoaded / Math.max(1, this.preloadTotal)) * 100)));
    const startLocked = this.preloadTrackingActive && !this.preloadDone && pct < 85;
    const preloadMsg = this.preloadDone
      ? '100% preloaded · Toronno is warmed & ready'
      : startLocked
        ? `Preloading Toronno streets & buildings (${pct}%) · Waiting until 85% so your first steps stay smooth`
        : `Preloading Toronno assets (${pct}%) · Ready to enter Toronno`;
    return `
      <div class="title-overlay pointer-auto">
        <div class="title-bg-nebula" aria-hidden="true"></div>
        <div class="title-bg-sigil" aria-hidden="true">
          <svg viewBox="0 0 240 240" width="460" height="460" fill="none">
            <circle cx="120" cy="120" r="108" stroke="rgba(232,189,104,0.2)" stroke-width="1" stroke-dasharray="4 6"/>
            <circle cx="120" cy="120" r="92" stroke="rgba(217,67,82,0.22)" stroke-width="1"/>
            <polygon points="120,24 198,162 42,162" stroke="rgba(232,189,104,0.22)" stroke-width="1.2"/>
            <polygon points="120,216 42,78 198,78" stroke="rgba(217,67,82,0.2)" stroke-width="1.2"/>
            <circle cx="120" cy="120" r="24" stroke="rgba(232,189,104,0.26)" stroke-width="1"/>
          </svg>
        </div>
        <div class="title-embers" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="title-content-stack">
          <div class="title-crest">✦ 93 ✦</div>
          <div style="width:168px;height:1px;background:linear-gradient(90deg,transparent,rgba(232,189,104,0.82),transparent)"></div>
          <h1 class="title-heading" style="font-weight:300;letter-spacing:0.26em;font-size:clamp(2.3rem,5.2vw,4.2rem);margin:6px 0">Toronno Trumping</h1>
          <div style="width:230px;height:1px;background:linear-gradient(90deg,transparent,rgba(232,189,104,0.82),transparent)"></div>
          <blockquote class="title-epigraph">
            <em>“Toronto as a city carries out the idea of Canada as a country. It is a calculated crime both against the aspirations of the soul and the affections of the heart.”</em>
            <span class="title-epigraph-attr">A.C.</span>
          </blockquote>
          <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:20px">
            <button class="btn-primary" id="btn-start-game" style="min-width:168px" ${startLocked ? 'disabled' : ''}>${startLocked ? `Loading (${pct}%)…` : 'Start'}</button>
            ${hasSave ? `<button class="btn-secondary" id="btn-load-game" style="min-width:168px;font-size:1rem;padding:0.82rem 1.8rem;letter-spacing:0.1em;text-transform:uppercase">Load Game</button>` : ''}
            <button class="btn-secondary" id="btn-manage-saves" style="min-width:152px;font-size:0.9rem;padding:0.82rem 1.4rem;letter-spacing:0.08em;text-transform:uppercase">Save Slots</button>
          </div>
          <div class="title-preload-box">
            <div class="title-preload-track">
              <div class="title-preload-fill" id="title-preload-bar" style="width:${pct}%"></div>
            </div>
            <div class="title-preload-label" id="title-preload-text">${esc(preloadMsg)}</div>
          </div>
        </div>
        <div class="title-build-tag">${esc(BUILD_LABEL)}</div>
      </div>
    `;
  }

  private bindTitleEvents(): void {
    // Start lush slowed guitar music directly when the home screen is seen.
    // On Firefox (where autoplay suspends AudioContext until a trusted click/tap/keypress),
    // keep lightweight gesture listeners alive until AudioContext actually reaches 'running' —
    // never burning a one-shot listener on untrusted pointermove!
    const tryStartTitleMusic = () => {
      if (this.store.state.phase !== 'title') {
        detachTitleAudioUnlock();
        return;
      }
      try {
        this.sound.unlock();
        this.sound.setMode('streets');
      } catch {
        // Autoplay will resume on next trusted gesture
      }
      if (this.sound.isAudioRunning?.()) {
        detachTitleAudioUnlock();
        const hint = this.root.querySelector<HTMLElement>('#title-audio-hint');
        if (hint) hint.remove();
      }
    };
    const detachTitleAudioUnlock = () => {
      if (!this.titleAudioUnlockAttached) return;
      this.titleAudioUnlockAttached = false;
      window.removeEventListener('pointerdown', tryStartTitleMusic, true);
      window.removeEventListener('click', tryStartTitleMusic, true);
      window.removeEventListener('touchstart', tryStartTitleMusic, true);
      window.removeEventListener('keydown', tryStartTitleMusic, true);
    };

    tryStartTitleMusic();
    if (!this.sound.isAudioRunning?.() && !this.titleAudioUnlockAttached) {
      this.titleAudioUnlockAttached = true;
      window.addEventListener('pointerdown', tryStartTitleMusic, true);
      window.addEventListener('click', tryStartTitleMusic, true);
      window.addEventListener('touchstart', tryStartTitleMusic, true);
      window.addEventListener('keydown', tryStartTitleMusic, true);
    }

    this.root.querySelector('#btn-start-game')?.addEventListener('click', () => {
      const titleSnapshotHtml = this.root.querySelector<HTMLElement>('.title-overlay')?.innerHTML ?? '';
      this.sound.unlock();
      this.handleNewGameRequest(true, titleSnapshotHtml);
    });
    this.root.querySelector('#btn-load-game')?.addEventListener('click', () => {
      const titleSnapshotHtml = this.root.querySelector<HTMLElement>('.title-overlay')?.innerHTML ?? '';
      this.sound.unlock();
      this.cancelPendingTimers();
      if (this.store.loadSavedGame()) {
        this.sound.setMode('silent');
        this.applyLoadedStateToSceneAndAudio(titleSnapshotHtml);
      } else {
        this.pushToast('No Save Found', 'Start a new journey or pick a save slot.', 'crimson');
        this.render();
      }
    });
    this.root.querySelector('#btn-manage-saves')?.addEventListener('click', () => {
      this.sound.unlock();
      this.modal = { kind: 'saves', fromTitle: true, feedback: null };
      this.render();
    });
  }

  private handleNewGameRequest(fromTitle: boolean, titleSnapshotHtml?: string): void {
    const plan = this.store.getNewGameSlotPlan();
    if (plan.emptySlotId) {
      this.launchFreshGameInSlot(plan.emptySlotId, fromTitle, titleSnapshotHtml);
      return;
    }
    // All save slots are occupied — warn the player that the oldest will be overwritten and let them choose!
    this.modal = { kind: 'new_game_confirm', fromTitle, titleSnapshotHtml };
    this.render();
  }

  private launchFreshGameInSlot(slotId: SaveSlotId, fromTitle: boolean, titleSnapshotHtml?: string): void {
    this.sound.setMode('silent');
    this.resetTransientUiState();
    this.store.startNewGameInSlot(slotId);
    this.gameStartedAtMs = Date.now();
    this.scene.teleportExterior(PLAYER_START_POS.x, PLAYER_START_POS.z);
    if (!fromTitle) {
      this.scene.playSpaceZoomIntro?.();
      this.sound.setMode('streets');
    }
    this.scene.syncProgressVisuals();
    this.render();
    if (fromTitle) {
      this.showIntroWelcome(15500, 3750, titleSnapshotHtml ?? '');
    } else {
      this.showIntroWelcome();
    }
  }

  private renderNewGameConfirmModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'new_game_confirm' }>;
    const plan = this.store.getNewGameSlotPlan();
    const oldestSlotNum = SAVE_SLOT_IDS.indexOf(plan.oldestSlotId) + 1;
    const formatDate = (iso: string): string => {
      try {
        return new Date(iso).toLocaleString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      } catch {
        return iso;
      }
    };
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="width:min(94vw,940px);max-width:940px;border:1px solid rgba(232,189,104,0.6)">
          <div class="modal-header">
            <div>
              <div class="modal-title">💾 All Save Slots Are Full</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">Starting a new game will overwrite a slot. Choose which save to replace, or load one instead.</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="dialogue-bubble" style="border-left-color:#f0a24b;margin-bottom:12px;color:#ffe6bd">
              ⚠️ All ${SAVE_SLOT_IDS.length} save slots are currently in use. If you continue without picking another slot, the <strong>oldest save (Slot ${oldestSlotNum})</strong> will be overwritten.
            </div>
            <div class="occupied-slots">
              ${plan.occupiedSlots
                .map(({ slotId, record }) => {
                  const num = SAVE_SLOT_IDS.indexOf(slotId) + 1;
                  const isOldest = slotId === plan.oldestSlotId;
                  return `
                    <div class="item-card" style="padding:10px 12px;border-left:3px solid ${isOldest ? '#f0a24b' : 'rgba(232,189,104,0.38)'};display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                      <div>
                        <div style="font-family:var(--font-serif);color:${isOldest ? '#ffd88c' : '#fff0d4'};font-size:0.95rem">
                          Slot ${num}: ${esc(record.label)} ${isOldest ? '<span style="font-size:0.74rem;color:#f0a24b;text-transform:uppercase;letter-spacing:0.06em">(Oldest)</span>' : ''}
                        </div>
                        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px">
                          Saved ${esc(formatDate(record.savedAt))} · ${record.majorCount}/22 Major · ${record.totalCards}/78 Total · ${esc(record.districtName)}
                        </div>
                      </div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button type="button" class="btn-secondary" style="font-size:0.78rem;padding:5px 10px" data-action="load-existing-slot-instead" data-slot="${esc(slotId)}">📂 Load</button>
                        <button type="button" class="${isOldest ? 'btn-primary' : 'btn-secondary'}" style="font-size:0.78rem;padding:5px 10px" data-action="confirm-new-game-slot" data-slot="${esc(slotId)}">Overwrite Slot ${num}</button>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <button type="button" class="btn-secondary" data-action="close-modal">Cancel</button>
              <button type="button" class="btn-primary" style="border-color:#f0a24b" data-action="confirm-new-game-slot" data-slot="${esc(plan.oldestSlotId)}">⚠️ Overwrite Oldest (Slot ${oldestSlotNum}) &amp; Start New Game</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private applyLoadedStateToSceneAndAudio(titleSnapshotHtml?: string): void {
    this.resetTransientUiState();
    this.gameStartedAtMs = Date.now();
    if (typeof this.scene.syncLoadedSavePosition === 'function') {
      this.scene.syncLoadedSavePosition();
    } else {
      this.scene.teleportExterior(this.store.state.playerX, this.store.state.playerZ);
    }
    this.scene.syncProgressVisuals();
    const loadedBuilding = this.store.state.currentBuildingId
      ? getBuildingById(this.store.state.currentBuildingId)
      : null;
    if (!titleSnapshotHtml) {
      this.sound.setMode(
        this.store.state.phase === 'modern_toronto'
          ? 'daytime_toronto'
          : loadedBuilding
            ? loadedBuilding.musicMode === 'citadel'
              ? 'citadel'
              : 'indoor_traditional'
            : 'streets'
      );
    }
    this.render();
    this.resumeThought=resumeMusings[Math.floor(Math.random()*resumeMusings.length)];
    // Play the orbital aerial descent with the loaded-game seeking caption!
    this.showIntroWelcome(15500, 3750, titleSnapshotHtml, 'You are Dillon. You are still seeking, but why?');
  }

  // ===== DILLON'S SMARTPHONE (Phone Home Screen with App Icons -> Apps) =====
  private notifyDisbar(title:string,text:string,id:string){
    const owner=this.store.state;
    this.pushToast('Disbar · coalbucket · '+title,text,'info',{label:'Open message →',run:()=>{
      if(owner!==this.store.state)return;
      if(this.modal || this.cinematicTourMode || this.treeOrbitActive){
        this.pushToast('Message saved','Finish this scene, then open Phone → Disbar → Inbox.','info');
        return;
      }
      this.openDisbarMessage(id);
    }});
  }

  private openDisbarMessage(id:string){
    const s=this.store.state;
    this.phoneOpen=true;
    this.phoneApp='disbar';
    this.disbarView=id==='winning'?'winning':'coalbucket';
    this.lastPhoneBuzzReason=null;
    this.pendingDisbarScrollToLatestCb=false;
    this.archivePlayback=null;
    if(id==='cave'){
      (s.patchFlags??={}).caveRead=true;
      this.store.saveToStorage();
    }else if(id!=='winning'){
      const entry=this.store.coalbucketMap.get(id);
      if(!entry || !s.unlockedCoalbucketIds.includes(id))return;
      const previous=this.coalbucketChat.findIndex(m=>m.id==='inbox_'+id);
      if(previous>=0)this.coalbucketChat.splice(previous,1);
      this.coalbucketChat.push({id:'inbox_'+id,author:'coalbucket',hintId:id,text:entry.coalbucketRant,
        replies:entry.dillonReplies.map((r,idx)=>({label:r.label,idx}))});
      this.store.markCoalbucketRead(id);
    }
    this.render();
    const screen=this.root.querySelector<HTMLElement>('.phone-screen');
    const target=screen?.querySelector<HTMLElement>(id==='winning'?'[data-winning-next]':id==='cave'?'[data-cave-message]':`[data-msgid="inbox_${id}"]`);
    if(screen && target){
      target.classList.add('disbar-highlight');
      target.tabIndex=-1;
      target.focus({preventScroll:true});
      screen.scrollTop+=target.getBoundingClientRect().top-screen.getBoundingClientRect().top-10;
    }
  }

  private renderDisbarInbox(){
    const s=this.store.state;
    const unread=this.store.getUnreadCoalbucketCount();
    const {unread:waiting}=this.store.winningProgress();
    const row=(id:string,title:string)=>`<button class="disbar-reply-btn" data-action="disbar-open" data-message="${esc(id)}">${esc(title)} →</button>`;
    return `<section class="disbar-inbox" aria-label="Disbar inbox">
      <strong>Inbox · ${unread} new</strong>
      ${waiting?row('winning','Winning · '+waiting+' awaiting reply'):''}
      ${s.patchFlags?.caveContacted&&!s.patchFlags.caveRead?row('cave','Were you in my place?'):''}
      ${s.unlockedCoalbucketIds.filter(id=>!s.readCoalbucketIds.includes(id)).map(id=>row(id,this.store.coalbucketMap.get(id)?.zenParadoxTitle??'Message from coalbucket')).join('')}
    </section>`;
  }

  private renderPhone(): string {
    const s = this.store.state;
    const unreadDisbar = this.store.getUnreadCoalbucketCount();
    const apps: { id: Exclude<PhoneApp, 'home'>; label: string; icon: string; bg: string; badge?: number | string }[] = [
      { id: 'phone_call', label: 'Phone', icon: '📞', bg: 'linear-gradient(135deg,#259956,#125c30)', badge: 'HINT' },
      { id: 'disbar', label: 'Disbar', icon: '💬', bg: 'linear-gradient(135deg,#6f61f2,#463ab8)', badge: unreadDisbar > 0 ? `${unreadDisbar}` : undefined },
      { id: 'rabbit', label: 'Rabbit', icon: '🐇', bg: 'linear-gradient(135deg,#e04b1a,#8c1d0f)', badge: this.phoneState.rabbitActiveBan ? 'BAN' : this.phoneState.rabbitBansCollected > 0 ? `${this.phoneState.rabbitBansCollected}` : undefined },
      { id: 'finstergram', label: 'FinsterGram', icon: '🐈‍⬛', bg: 'linear-gradient(135deg,#2a1236,#9c2758)', badge: (s.spottedCats ?? []).length > 0 ? `${(s.spottedCats ?? []).length}` : undefined },
      { id: 'y_app', label: 'Y', icon: '𝐘', bg: 'linear-gradient(135deg,#191922,#050508)' },
      { id: 'tarot_pull', label: '3-Card Pull', icon: '🃏', bg: 'linear-gradient(135deg,#8f5b1e,#42260c)' },
      { id: 'geomancer', label: 'GeoMancer', icon: '⁘', bg: 'linear-gradient(135deg,#d69b3a,#7d4e16)' },
      { id: 'astralu', label: 'AstralÜber', icon: '☿', bg: 'linear-gradient(135deg,#2e75b5,#183f6b)' },
      { id: 'mesmer', label: 'MesmerMeter', icon: '🧲', bg: 'linear-gradient(135deg,#cc3b4d,#731926)' },
      { id: 'sweatshift', label: 'SweatShift', icon: '🧵', bg: 'linear-gradient(135deg,#4f4c63,#232130)' },
      { id: 'notes', label: 'Liber Notes', icon: '📜', bg: 'linear-gradient(135deg,#4e9c6b,#225436)' }
    ];
    const extraApps = [
      { id: 'thelemapedia', label: 'Thelemapedia', icon: '☀️', bg: 'linear-gradient(135deg,#99661e,#4a2c0a)', badge: '93' }
    ];

    let screenHtml = '';
    if (this.phoneApp === 'home') {
      const buzzNote =
        unreadDisbar > 0
          ? `🔔 ${unreadDisbar} new Disbar message${unreadDisbar > 1 ? 's' : ''} from coalbucket${this.lastPhoneBuzzReason ? `: ${this.lastPhoneBuzzReason}` : ''}`
          : this.lastPhoneBuzzReason;
      screenHtml = `
        <div style="text-align:center;padding-top:10px">
          <div style="font-size:2.05rem;font-weight:200;letter-spacing:0.06em;color:#f5ebd8"><span data-game-clock>${esc(this.getCosmeticClock())}</span></div>
          <div style="font-size:0.73rem;color:#a9a2bf;margin-top:2px">Toronno, ON | ${esc(this.store.getMoodLabel())}</div>
          ${
            unreadDisbar ? `<button class="disbar-reply-btn" data-action="phone-app" data-app="disbar">💬 Open Disbar inbox · ${unreadDisbar} new →</button>` :
            buzzNote
              ? `<div style="margin:7px auto 0;padding:5px 8px;border-radius:6px;background:rgba(111,97,242,0.22);border:1px solid rgba(155,140,255,0.45);font-size:0.72rem;color:#e4e0ff;line-height:1.38">
                   ${esc(buzzNote)}
                 </div>`
              : ''
          }
        </div>
        <div class="phone-home-grid">
          ${[...apps, ...extraApps]
            .map(
              (a) => `
            <button class="phone-app-icon-btn" data-action="phone-app" data-app="${a.id}">
              <div class="phone-app-tile" style="background:${a.bg}">
                <span>${a.icon}</span>
                ${a.badge ? `<span class="badge-count">${esc(String(a.badge))}</span>` : ''}
              </div>
              <span class="phone-app-label">${esc(a.label)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;
    } else if (this.phoneApp === 'disbar') {
      const channels: { id: DisbarView; label: string }[] = [
        { id: 'coalbucket', label: unreadDisbar?'Inbox · '+unreadDisbar+' NEW':'@coalbucket' },
        { id: 'general-admonition', label: '#admonition' },
        { id: 'occult-help-pls', label: '#occult-help' },
        { id: 'chicken-sightings', label: '#chickens' },
        { id: 'sweatshop-venting', label: '#sweatshop' },
        { id: 'archive', label: '#archive' }
      ];

      const { sent, answered, unread } = this.store.winningProgress();
      if (sent) channels.splice(1, 0, { id: 'winning', label: 'Winning' + (unread ? ' · ' + unread + ' NEW' : '') });
      let feedHtml = '';
      if (this.disbarView === 'winning' && sent) {
        const bubble = (speaker: string, text: string) => `<div class="disbar-msg ${speaker === 'coalbucket' ? 'coalbucket' : ''}">
          <div class="disbar-author">${speaker}</div><div class="disbar-text">${esc(text)}</div></div>`;
        feedHtml = winning.slice(0, sent).map(([opener, reply, comeback], index) => {
          const message = index===answered ? '<div data-winning-next>'+bubble('coalbucket',opener)+'</div>' : bubble('coalbucket', opener);
          if (index < answered) return message + bubble('Dillon', reply) + bubble('coalbucket', comeback);
          return message + (index === answered
            ? `<button class="disbar-reply-btn" data-action="winning-reply" data-index="${index}">↳ ${esc(reply)}</button>` : '');
        }).join('');
      } else if (this.disbarView === 'coalbucket' || this.disbarView === 'winning') {
        const activeCard = s.activeQuestCardId ? this.store.cardMap.get(s.activeQuestCardId) : this.store.getNextMajorArcana();
        feedHtml = `
          <div style="font-size:0.73rem;color:#a9a3c2;margin-bottom:8px;display:flex;align-items:center;gap:6px">
            <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#5cd68d"></span>
            <span><strong>coalbucket</strong> (online)</span>
          </div>
          ${
            s.patchFlags?.caveContacted ? `<div class="disbar-msg coalbucket" data-cave-message><div class="disbar-author">coalbucket</div><div class="disbar-text">${esc(caveMessage)}</div></div>` : ''
          }
          ${
            this.coalbucketChat.length === 0
              ? `
            <div style="padding:18px 10px;text-align:center;color:#9f98b8;font-size:0.8rem;line-height:1.5">
              Direct message with <strong>coalbucket</strong>.<br/>
              <span style="opacity:0.75">Say hello or ask about what you’re looking for.</span>
            </div>
          `
              : this.coalbucketChat
                  .map((msg) => {
                    const hint = msg.hintId ? this.store.coalbucketMap.get(msg.hintId) : undefined;
                    const card = hint && this.store.cardMap.get(hint.targetCardId);
                    const explainText = msg.explanation;
                    return `
                <div class="disbar-msg ${msg.author === 'coalbucket' ? 'coalbucket' : ''}" data-msgid="${esc(msg.id)}">
                  <div class="disbar-author"><span>${msg.author === 'coalbucket' ? 'coalbucket' : 'Dillon'}</span></div>
                  <div class="disbar-text">${msg.author === 'coalbucket' && msg.text.length > 150 ? this.formatParagraphsHtml(msg.text, 2) : esc(msg.text)}</div>
                  ${
                    hint && card && msg.author === 'coalbucket'
                      ? `<details class="lore-disclosure disbar-explain-box">
                           <summary>📍 Coalbucket’s directions · ${esc(card.quest.questTitle)}</summary>
                           <em>${esc(hint.zenParadoxTitle)}</em>
                           ${this.store.state.collectedCardIds.includes(card.id)
                             ? '✓ Card collected'
                             : `<ul>${this.buildChecklistSteps(card).join('')}</ul>`}
                         </details>`
                      : msg.author === 'coalbucket' && explainText
                      ? `<details class="lore-disclosure disbar-explain-box" style="margin-top:6px">
                           <summary>💡 Answer &amp; Reply Explanation</summary>
                           <div style="font-size:0.84rem;line-height:1.5;color:#e6dec8;margin-top:4px">${esc(explainText)}</div>
                         </details>`
                      : ''
                  }
                  ${
                    msg.replies && msg.hintId
                      ? `<div class="disbar-reply-group">
                          ${msg.replies
                            .map(
                              (r) => `
                              <button class="disbar-reply-btn" data-action="cb-reply" data-hint="${esc(msg.hintId!)}" data-idx="${r.idx}" data-msgid="${esc(msg.id)}">
                                <div>↳ ${esc(r.label)}</div>
                                ${r.explanation ? `<div class="disbar-reply-hint">${esc(r.explanation)}</div>` : ''}
                              </button>
                            `
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>
              `;
                  })
                  .join('')
          }
          ${
            this.coalbucketTyping
              ? `<div class="disbar-typing-bar"><span class="typing-dots"><span></span><span></span><span></span></span><span><strong>coalbucket</strong> is typing…</span></div>`
              : ''
          }
          ${(() => {
            const lastMsg = this.coalbucketChat[this.coalbucketChat.length - 1];
            const awaitingInlineReply = Boolean(lastMsg && lastMsg.replies && lastMsg.replies.length > 0 && lastMsg.hintId);
            const bandTopic = laycreek[this.laycreekCursor % laycreek.length];
            const activeB = this.activeBickerId
              ? laycreek.find(b => b.id === this.activeBickerId) ?? COALBUCKET_BICKERING_EXCHANGES.find((b) => b.id === this.activeBickerId)
              : null;
            const activeR = this.activeRumorId
              ? COALBUCKET_CROWLEY_RUMOR_THREADS.find((r) => r.id === this.activeRumorId)
              : null;
            const b1 = COALBUCKET_BICKERING_EXCHANGES[this.coalbucketBickerCursor % COALBUCKET_BICKERING_EXCHANGES.length];
            const b2 = COALBUCKET_BICKERING_EXCHANGES[(this.coalbucketBickerCursor + 1) % COALBUCKET_BICKERING_EXCHANGES.length];
            const nextR =
              COALBUCKET_CROWLEY_RUMOR_THREADS[
                this.coalbucketRumorCursor % COALBUCKET_CROWLEY_RUMOR_THREADS.length
              ];

            if (this.coalbucketTyping) {
              return `<div style="margin-top:8px;padding:7px 10px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.82rem;color:#9f98b8;text-align:center">Waiting for coalbucket’s reply…</div>`;
            }

            if (activeR) {
              return `
                <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08)">
                  <button class="disbar-reply-btn" style="border-color:rgba(217,67,82,0.65);background:rgba(217,67,82,0.16);color:#ffd6da" data-action="cb-rumor-probe" data-rumor="${esc(activeR.id)}">
                    👁️ ${esc(activeR.dillonInvestigateLabel)}
                  </button>
                  <button class="disbar-reply-btn" style="opacity:0.8" data-action="pester-coalbucket">
                    💬 Change subject${activeCard ? ` (${esc(activeCard.title)})` : ''}
                  </button>
                </div>
              `;
            }

            if (activeB) {
              return `
                <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08)">
                  <button class="disbar-reply-btn" style="border-color:rgba(232,189,104,0.65);background:rgba(232,189,104,0.16);color:#ffeab8" data-action="cb-bicker-continue" data-bicker="${esc(activeB.id)}">
                    ${activeB.id.startsWith('laycreek_') ? '♪ Reply about Laycreek' : `🔮 Push back on Zen (${esc(activeB.topic)})`} →
                  </button>
                  <button class="disbar-reply-btn" style="opacity:0.8" data-action="pester-coalbucket">
                    💬 Change subject${activeCard ? ` (${esc(activeCard.title)})` : ''}
                  </button>
                </div>
              `;
            }

            return `
              <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08)">
                ${
                  awaitingInlineReply
                    ? `<div style="font-size:0.8rem;color:#c9c0e8;text-align:center;margin-bottom:2px">Choose a reply above, or start another topic below.</div>`
                    : `
                  <button class="disbar-reply-btn" data-action="pester-coalbucket">
                    💬 Message coalbucket${activeCard ? ` about ${esc(activeCard.title)}` : ''}
                  </button>
                  <button class="disbar-reply-btn" style="border-color:rgba(230,126,34,0.45);background:rgba(230,126,34,0.12)" data-action="zen-scold">
                    🍵 Ask coalbucket what he sees right now
                  </button>
                `
                }
                <details class="disbar-composer-more">
                  <summary>More topics to bring up…</summary>
                  <div class="disbar-composer-more-list">
                    ${
                      awaitingInlineReply
                        ? `<button class="disbar-reply-btn" data-action="pester-coalbucket">💬 Message coalbucket${activeCard ? ` about ${esc(activeCard.title)}` : ''}</button>
                           <button class="disbar-reply-btn" style="border-color:rgba(230,126,34,0.45);background:rgba(230,126,34,0.12)" data-action="zen-scold">🍵 Ask coalbucket what he sees right now</button>`
                        : ''
                    }
                    <button class="disbar-reply-btn" data-action="disbar-channel" data-ch="archive">
                      What would Coalbucket have said...?
                    </button>
                    <button class="disbar-reply-btn" style="border-color:rgba(155,134,245,0.45);background:rgba(155,134,245,0.10);color:#dcd4ff" data-action="cb-bicker-start" data-bicker="${esc(b1.id)}">
                      ✦ ${esc(b1.triggerLabel)}
                    </button>
                    <button class="disbar-reply-btn" style="border-color:rgba(155,134,245,0.35);background:rgba(155,134,245,0.08);color:#d0c6f7" data-action="cb-bicker-start" data-bicker="${esc(b2.id)}">
                      ✦ ${esc(b2.triggerLabel)}
                    </button>
                    <button class="disbar-reply-btn" data-action="laycreek-start" data-bicker="${bandTopic.id}">
                      ♪ ${esc(bandTopic.triggerLabel)}
                    </button>
                    ${
                      this.tomatoMiseryActive
                        ? `<button class="disbar-reply-btn" style="border-color:rgba(217,56,72,0.65);background:rgba(217,56,72,0.16);color:#ffd2d6" data-action="cb-bicker-start" data-bicker="bicker_tomato_misery">
                      🍅 Vent about accidentally eating a red-level tomato
                    </button>`
                        : ''
                    }
                    <button class="disbar-reply-btn" style="border-color:rgba(242,167,184,0.45);background:rgba(242,167,184,0.10);color:#ffdce5" data-action="coalbucket-immaculate-lady">
                      🌹 Mention the immaculate Lady quietly
                    </button>
                    <button class="disbar-reply-btn" style="border-color:rgba(232,189,104,0.36);background:rgba(232,189,104,0.08);color:#f0dec0;font-style:italic" data-action="cb-rumor-start" data-rumor="${esc(nextR.id)}">
                      … ${esc(nextR.triggerLabel)}
                    </button>
                    <button class="disbar-reply-btn" style="border-color:rgba(232,189,104,0.44);background:rgba(232,189,104,0.10);color:#ffe299" data-action="cb-say-93">
                      ✦ Greet coalbucket with “93 93/93!”
                    </button>
                  </div>
                </details>
              </div>
            `;
          })()}
        `;
      } else if (this.disbarView === 'archive') {
        feedHtml = this.renderCoalbucketArchive();
      } else {
        const allPosts = [...DISBAR_CHANNEL_POSTS, ...EXTRA_DISBAR_POSTS];
        const posts = allPosts.filter((p) => p.channel === this.disbarView).slice(0, 18);
        feedHtml = posts
          .map(
            (p) => `
            <div class="disbar-msg ${p.author === 'coalbucket' ? 'coalbucket' : ''}">
              <div class="disbar-author"><span>${esc(p.author)} <small style="opacity:0.75">[${esc(p.badge)}]</small></span><span>${esc(p.timestamp)}</span></div>
              <div class="disbar-text">${esc(p.content)}</div>
            </div>
          `
          )
          .join('');
      }

      screenHtml = `
        ${unreadDisbar && this.disbarView==='coalbucket'?this.renderDisbarInbox():''}
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">
          ${channels
            .map(
              (ch) =>
                `<button class="phone-app-tab ${this.disbarView === ch.id ? 'active' : ''}" data-action="disbar-channel" data-ch="${ch.id}">${esc(ch.label)}</button>`
            )
            .join('')}
        </div>
        ${feedHtml}
      `;
    } else {
      screenHtml = renderExtendedPhoneAppScreen(this.phoneApp, this.store, this.phoneState);
    }

    const currentAppMeta = apps.find((a) => a.id === this.phoneApp);
    return `
      <div class="phone-outside-backdrop pointer-auto" data-action="close-phone" title="Click outside to put phone away"></div>
      <div class="phone-shell pointer-auto">
        <div class="phone-notch-wrap">
          <div class="phone-notch"><span class="phone-camera-dot"></span></div>
        </div>
        <div class="phone-status-bar">
          <span>ToronnoCell 5G</span>
          <span><span data-game-clock>${esc(this.getCosmeticClock())}</span> | 🔋13%</span>
          ${modalClose('Put Phone Away', 'close-phone')}
        </div>
        ${
          this.phoneApp !== 'home' && currentAppMeta
            ? `
          <div class="phone-app-topbar">
            <button class="btn-secondary" style="font-size:0.72rem;padding:3px 8px" data-action="phone-home">← Apps</button>
            <span>${currentAppMeta.id === 'y_app' ? '𝐘' : `${currentAppMeta.icon} ${esc(currentAppMeta.label)}`}</span>
            <span style="width:44px"></span>
          </div>
        `
            : ''
        }
        <div class="phone-screen${(() => {
          const pk = `${this.phoneApp}:${this.disbarView}:${this.phoneState.finstergramTab}:${this.phoneState.phoneCallView}:${this.phoneState.rabbitBanIdx}`;
          const shouldStagger = this.phoneApp !== 'home' && !this.isHeadlessTestEnv() && pk !== this.lastRenderedPhoneKey;
          this.lastRenderedPhoneKey = pk;
          return shouldStagger ? ' phone-app-stagger' : '';
        })()}" style="${this.phoneApp === 'home' ? 'background:radial-gradient(circle at 50% 25%, #241938 0%, #0f0d1a 80%)' : ''}">${
          this.phoneApp !== 'home' && !this.isHeadlessTestEnv()
            ? `<div class="phone-loading-pulse"><span class="typing-dots"><span></span><span></span><span></span></span> Syncing ${esc(currentAppMeta?.label ?? 'feed')}…</div>`
            : ''
        }${screenHtml}</div>
        <div class="phone-home-bar-wrap">
          <button class="phone-home-bar" data-action="phone-home" title="Phone Home Screen"></button>
        </div>
      </div>
    `;
  }

  private getSelectedTopics(id: string): Set<string> {
    const save = this.store.state;
    let conversations = this.selectedTopics.get(save);
    if (!conversations) {
      conversations = new Map();
      this.selectedTopics.set(save, conversations);
    }
    let topics = conversations.get(id);
    if (!topics) {
      topics = new Set();
      conversations.set(id, topics);
    }
    return topics;
  }

  private offerConversationAside(topic: string): void {
    if (!this.modal || (this.modal.kind !== 'npc' && this.modal.kind !== 'wanderer')) return;
    let offered = this.offeredAsides.get(this.modal);
    if (!offered) {
      offered = new Set();
      this.offeredAsides.set(this.modal, offered);
    }
    offered.add(topic);
  }

  private canReplayConversation(modal: Extract<ActiveModal, { kind: 'npc' | 'wanderer' }>): boolean {
    const id = modal.kind === 'npc' ? modal.npcId : modal.wandererId;
    const selected = this.getSelectedTopics(id);
    let required: string[];
    if (this.store.state.phase === 'modern_toronto' && !(modal.kind === 'wanderer' && modal.stage === 'secret')) {
      required = getDaytimeConversationForNpc(id, modal.daytimeCycle ?? 0).topics.map((topic) => 'day:' + topic.label);
    } else if (modal.kind === 'npc') {
      const npc = this.store.npcMap.get(id) ?? getIndoorResidentById(id) ?? getSalonNpcById(id);
      const exchanges = this.getNpcExchanges(id);
      required = [
        ...(npc?.dialogueTopics.map((topic) => 'topic:' + topic.id) ?? []),
        ...exchanges.map((_, index) => 'insight:' + index),
        ...(!exchanges.length && INTERRUPTED_EXPLANATIONS[id] ? ['insight:0'] : [])
      ];
    } else if (id === ANDY_RYAN_WANDERER_ID) {
      required = ANDY_RYAN_EXCHANGES.map((_, index) => 'lecture:' + index);
    } else if (id === MYHAT_MYCANDY_ID) {
      required = MYHAT_TRIBE_ORACLES.map((tribe) => 'tribe:' + tribe.id);
    } else if (id === NON_FISHERMAN_WANDERER_ID) {
      required = Object.values(NON_FISHERMAN_NODES).flatMap(
        (node) => node.choices.map((_, index) => 'fishing:' + node.id + ':' + index)
      );
    } else {
      const noble = getNobleById(id);
      required = noble?.stages.flatMap((stage, index) =>
        stage.options.map((_, option) => 'audience:' + index + ':' + option))
        ?? (isBillionaireId(id) ? ['lecture'] : id === HAIRY_MAGG_ID ? ['citadel'] : ['hint:0', 'hint:1', 'hint:2', 'challenge']);
    }
    if (this.store.state.phase !== 'modern_toronto') {
      required.push(...(this.offeredAsides.get(modal) ?? []));
    }
    return required.length > 0 && required.every((topic) => selected.has(topic));
  }

  private setConversationArchiveOpen(open: boolean): void {
    if (this.modal?.kind !== 'npc' && this.modal?.kind !== 'wanderer') return;
    if (open && !this.canReplayConversation(this.modal)) return;
    this.replayModal = open ? this.modal : null;
    this.archivePlayback = null;
    this.render();
    this.root.querySelector<HTMLElement>(
      open ? '[data-action="conversation-archive-back"]' : '[data-action="conversation-archive"]'
    )?.focus();
  }

  private renderReplayTurn(speaker: string, line: string, actorId = ''): string {
    if (!line) return '';
    return `<div class="conversation-replay-turn" data-actor-id="${esc(actorId)}">
      <strong>${esc(speaker)}</strong>
      <p>${esc(line)}</p>
    </div>`;
  }

  private renderReplayTopic(title: string, transcript: string, playable = true): string {
    return `<details class="conversation-replay-topic">
      <summary>${esc(title)}</summary>
      <div class="conversation-replay-transcript">
        ${playable ? '<button type="button" class="btn-secondary" data-action="archive-play">▶ Play conversation</button>' : ''}
        ${transcript}
      </div>
    </details>`;
  }

  private renderArchivePlayback(scope: string): string {
    const playback = this.archivePlayback;
    if (!playback || playback.scope !== scope) return '';
    const turn = playback.turns[playback.turnIndex];
    const hasNext = playback.turnIndex < playback.turns.length - 1;
    return `<section class="conversation-playback" aria-label="Conversation playback">
      <h2 tabindex="-1">${esc(playback.title)}</h2>
      <div aria-live="polite">
        <div class="conversation-playback-count">${playback.turnIndex + 1} / ${playback.turns.length}</div>
        ${this.renderReplayTurn(turn.speaker, turn.line)}
      </div>
      <div class="conversation-playback-controls">
        <button type="button" class="btn-primary" data-action="archive-next"${hasNext ? '' : ' disabled'}>Next →</button>
        <button type="button" class="btn-secondary" data-action="archive-restart">Restart</button>
        <button type="button" class="btn-secondary" data-action="archive-exit">Exit replay</button>
      </div>
    </section>`;
  }

  private startArchivePlayback(button: HTMLElement): void {
    const archive = button.closest<HTMLElement>('[data-replay-scope]');
    const topic = button.closest<HTMLElement>('.conversation-replay-topic');
    const scope = archive?.dataset.replayScope;
    if (!archive || !topic || !scope) return;
    const turns = Array.from(topic.querySelectorAll<HTMLElement>(':scope > .conversation-replay-transcript > .conversation-replay-turn'))
      .map((turn) => ({
        speaker: turn.querySelector('strong')?.textContent ?? '',
        line: turn.querySelector('p')?.textContent ?? '',
        actorId: turn.dataset.actorId ?? ''
      }));
    if (!turns.length) return;
    this.archivePlayback = {
      scope,
      title: topic.querySelector('summary')?.textContent ?? '',
      topicIndex: Array.from(archive.querySelectorAll('.conversation-replay-topic')).indexOf(topic),
      turnIndex: 0,
      turns
    };
    this.showArchiveTurn('start');
  }

  private showArchiveTurn(control: 'start' | 'archive-next' | 'archive-restart'): void {
    const playback = this.archivePlayback;
    if (!playback) return;
    const turn = playback.turns[playback.turnIndex];
    if (turn.actorId) this.scene.cueSpeech?.(turn.actorId, Math.max(1, Math.min(7, turn.line.length / 28)));
    this.render();
    const playbackRegion = this.root.querySelector<HTMLElement>('.conversation-playback');
    if (!playbackRegion) return;
    if (control === 'start') {
      playbackRegion.querySelector<HTMLElement>('h2')?.focus();
    } else {
      const currentButton = playbackRegion.querySelector<HTMLButtonElement>(`[data-action="${control}"]`);
      (currentButton?.disabled ? playbackRegion.querySelector<HTMLElement>('[data-action="archive-exit"]') : currentButton)?.focus();
    }
  }

  private exitArchivePlayback(): void {
    const playback = this.archivePlayback;
    if (!playback) return;
    this.archivePlayback = null;
    const turn = playback.turns[playback.turnIndex];
    if (turn.actorId) this.scene.cueSpeech?.(turn.actorId, 0);
    this.render();
    const archive = this.root.querySelector<HTMLElement>(`[data-replay-scope="${esc(playback.scope)}"]`);
    const topic = archive?.querySelectorAll('details')[playback.topicIndex];
    topic?.querySelector<HTMLElement>('[data-action="archive-play"]')?.focus();
  }

  private renderCoalbucketArchive(): string {
    const quests = this.store.state.collectedCardIds.flatMap((id) => {
      const card = this.store.cardMap.get(id);
      const entry = card ? this.store.coalbucketMap.get(card.quest.coalbucketHintId) : undefined;
      if (!card || !entry) return [];
      const chosenReply = this.store.state.coalbucketRepliesChosen?.[entry.id];
      const replies = entry.dillonReplies.map((reply, index) => this.renderReplayTopic(
        index === chosenReply ? `${reply.label} (previous reply)` : reply.label,
        this.renderReplayTurn('Dillon', reply.label) + this.renderReplayTurn('coalbucket', reply.coalbucketComeback)
      )).join('');
      return [this.renderReplayTopic(card.quest.questTitle,
        this.renderReplayTurn('Dillon', entry.dillonOpener) +
        this.renderReplayTurn('coalbucket', entry.coalbucketRant) + replies
      )];
    });
    const collected = this.store.getCollectedSet();
    const forumPosts = [...DISBAR_CHANNEL_POSTS, ...EXTRA_DISBAR_POSTS]
      .filter((post) => !post.relatedCardId || collected.has(post.relatedCardId));
    const channels = [...new Set(forumPosts.map((post) => post.channel))];
    const channelArchive = channels.map((channel) => this.renderReplayTopic(
      `#${channel}`,
      forumPosts.filter((post) => post.channel === channel).map((post) => `
        <div class="disbar-msg ${post.author === 'coalbucket' ? 'coalbucket' : ''}">
          <div class="disbar-author"><span>${esc(post.author)} <small>[${esc(post.badge)}]</small></span><span>${esc(post.timestamp)}</span></div>
          <div class="disbar-text">${esc(post.content)}</div>
        </div>`).join(''),
      false
    )).join('');
    return `<section class="conversation-replay" data-replay-scope="coalbucket">
      <button type="button" class="btn-secondary" data-action="disbar-channel" data-ch="${this.archiveReturnView}">← Back to chat</button>
      ${this.renderArchivePlayback('coalbucket')}
      <div class="conversation-replay-topics"${this.archivePlayback?.scope === 'coalbucket' ? ' hidden' : ''}>
      <h2>Completed quest archive</h2>
      <p>Revisit Coalbucket’s hints and see how he would answer each reply.</p>
      ${quests.length ? quests.join('') : '<p>Finish an Arcana quest to add its conversation here.</p>'}
      <h2>Channel history</h2>
      ${channelArchive}
      </div>
    </section>`;
  }

  private renderConversationArchive(modal: Extract<ActiveModal, { kind: 'npc' | 'wanderer' }>): string {
    const entityId = modal.kind === 'npc' ? modal.npcId : modal.wandererId;
    const npc = modal.kind === 'npc'
      ? this.store.npcMap.get(entityId) ?? getIndoorResidentById(entityId) ?? getSalonNpcById(entityId)
      : undefined;
    const wanderer = modal.kind === 'wanderer'
      ? EXTRA_WANDERERS.find((entry) => entry.id === entityId)
      : undefined;
    const entity = npc ?? wanderer;
    if (!entity) return '';
    const turn = (line: string) => this.renderReplayTurn(entity.name, line, entityId);
    const dillon = (line: string) => this.renderReplayTurn('Dillon', line, 'dillon');
    const topics = [this.renderReplayTopic('Greeting', turn(entity.greeting))];
    const selected = this.getSelectedTopics(entityId);
    const tip = cinemaTips[entityId];
    if (tip && selected.has('cinema')) {
      topics.push(this.renderReplayTopic('Arthouse cinema', dillon(cinemaQuestion) + turn(tip.line)));
    }
    const mouseHint = MODEST_MOUSE_PHILOSOPHER_HINTS[entityId];
    if (mouseHint && selected.has('mouse-lead')) {
      topics.push(this.renderReplayTopic('Modesty and mice', turn(mouseHint)));
    }

    if (this.store.state.phase === 'modern_toronto') {
      const daytime = getDaytimeConversationForNpc(entityId, modal.daytimeCycle ?? 0);
      topics.unshift(this.renderReplayTopic('Daytime small talk',
        turn(daytime.greeting) + daytime.topics.map((topic) =>
          this.renderReplayTopic(topic.label, turn(topic.npcLine) + dillon(topic.dillonReply))
        ).join('')
      ));
    }

    if (npc) {
      topics.push(...npc.dialogueTopics.map((topic) => this.renderReplayTopic(
        topic.label,
        turn(topic.reply) + (topic.quote ? this.renderReplayTurn(topic.quote.author, topic.quote.text) : '')
      )));
      const exchanges = this.getNpcExchanges(entityId);
      topics.push(...exchanges.map((exchange) => this.renderReplayTopic(
        exchange.topicTag,
        dillon(exchange.dillonSpeech) + turn(exchange.npcInterrupt) + dillon(exchange.dillonQuietNote)
      )));
      const fallback = INTERRUPTED_EXPLANATIONS[entityId];
      if (!exchanges.length && fallback) {
        topics.push(this.renderReplayTopic('Dillon’s explanation',
          dillon(fallback.dillonStart) + turn(fallback.npcInterrupt) + dillon(fallback.dillonAfterthought)));
      }
    }

    const noble = getNobleById(entityId);
    if (noble && (modal.kind === 'wanderer' && this.canReplayConversation(modal) || this.store.isNobleCompleted(entityId))) {
      const stages = noble.stages.map((stage) => this.renderReplayTopic(stage.topicHeading,
        turn(stage.nobleLeadIn) + stage.options.map((option) => this.renderReplayTopic(
          option.label,
          dillon(option.dillonLine) + turn(option.nobleReply) + dillon(option.dillonReaction)
        )).join('')
      )).join('');
      topics.push(this.renderReplayTopic('Completed audience',
        stages + (this.store.isNobleCompleted(entityId) ? turn(noble.rewardDialogue) + dillon(noble.rewardDillonLine) : '')));
    }

    if (isBillionaireId(entityId)) {
      const billionaire = getBillionaireById(entityId);
      if (billionaire) {
        topics.push(this.renderReplayTopic('Willpower lecture',
          turn(billionaire.willpowerLecture) + dillon(billionaire.dillonReluctance)));
        topics.push(...billionaire.rounds.slice(0, this.store.getBillionaireCompletions(entityId)).map((round) =>
          this.renderReplayTopic(round.topicLabel, turn(round.prompt) + round.choices.map((choice) =>
            this.renderReplayTopic(choice.label, turn(choice.billionaireReply) + dillon(choice.dillonAside))
          ).join(''))));
      }
    } else if (entityId === ANDY_RYAN_WANDERER_ID) {
      topics.push(...ANDY_RYAN_EXCHANGES.map((exchange) => this.renderReplayTopic(exchange.topicLabel,
        turn(exchange.andyLecture) + dillon(exchange.dillonWeaselAttempt) +
        turn(exchange.andyRelentlessCounter) + dillon(exchange.dillonOverwhelmedAside)
      )));
    } else if (entityId === MYHAT_MYCANDY_ID) {
      topics.push(...MYHAT_TRIBE_ORACLES.map((tribe) => this.renderReplayTopic(tribe.label,
        dillon(tribe.dillonQuestion) + turn(tribe.myhatOpinion) + turn(tribe.passiveResistanceTip) + dillon(tribe.dillonReaction)
      )));
    } else if (entityId === NON_FISHERMAN_WANDERER_ID) {
      topics.push(...Object.values(NON_FISHERMAN_NODES).map((node) => this.renderReplayTopic(
        node.heading, turn(node.speech) + dillon(node.dillonAside)
      )));
    } else if (wanderer && !noble) {
      topics.push(
        this.renderReplayTopic(wanderer.relatedArcanaName, turn(wanderer.questNudge)),
        this.renderReplayTopic('Their theory', turn(wanderer.ramblingTheory)),
        this.renderReplayTopic('Their maxim', this.renderReplayTurn(wanderer.quoteAuthor, wanderer.quote)),
        this.renderReplayTopic('Challenge with Crowley',
          dillon(wanderer.dillonAttempt) + turn(wanderer.interruption) + dillon(wanderer.dillonSigh))
      );
    }

    if (entityId === HAIRY_MAGG_ID && this.store.getRapFeudStep() >= RAP_FEUD_COMPLETE_STEP) {
      const drake = (line: string) => this.renderReplayTurn('6ixxer the Drake', line);
      topics.push(this.renderReplayTopic('Arcane Rap Feud', drake(RAP_FEUD_OPENING_LINE) +
        RAP_FEUD_ROUNDS.map((round) => this.renderReplayTopic(round.hairyClapbackTitle,
          drake(round.drakeWeakDiss) + dillon(round.drakeDillonNote) +
          turn(round.hairyClapbackBars.join('\n')) + dillon(round.hairyDillonNote) +
          drake(round.drakeFlusteredReaction)
        )).join('')));
    }

    topics.push(...getRelationshipOpinionsForNpc(entityId)
      .filter((op) => selected.has('relation:' + op.targetId))
      .map((op) => this.renderReplayTopic(op.targetName, turn(op.opinion) + dillon(op.dillonReply))));
    const whisper = selected.has('whisper') ? getOccasionalCrowleyWhisper(entityId, this.crowleyWhisperEncounters) : null;
    if (whisper) {
      topics.push(this.renderReplayTopic(whisper.dillonProbeLabel,
        dillon(whisper.dillonProbeLine) + turn(whisper.npcBrushOff) + dillon(whisper.dillonAfterthought)));
    }

    const secret = getSecretQuestByGiverNpcId(entityId);
    if (secret && this.store.getSecretQuestStatus(secret.id) === 'completed') {
      const oath = secret.oathChoices?.find(choice => choice.isSolemnOath);
      topics.push(this.renderReplayTopic(secret.title,
        turn(secret.introPitch) + dillon(secret.dillonAcceptLine) + turn(secret.inProgressReminder) +
        (oath ? dillon(oath.label) + turn(oath.npcReply) : '') +
        turn(secret.completionRevelation) + dillon(secret.dillonCompletionLine)));
    }

    const collected = this.store.getCollectedSet();
    for (const card of this.store.getCardsForNpc(entityId)) {
      if (!collected.has(card.id)) continue;
      const correct = card.quest.riddleChoices.find((choice) => choice.correct);
      topics.push(this.renderReplayTopic(card.quest.questTitle,
        turn(card.quest.ritualPrompt) + turn(card.quest.riddleQuestion) +
        (correct ? dillon(correct.label) + turn(correct.response) : '') + dillon(card.personalInsight)));
    }

    return `<div class="dialog-bottom-backdrop pointer-auto">
      <div class="dialog-bottom-box">
        <div class="modal-header">
          <div class="modal-title">${esc(entity.name)} · Conversation archive</div>
          <button type="button" class="btn-secondary" data-action="conversation-archive-back">← Back to conversation</button>
        </div>
        <div class="modal-body conversation-replay" data-replay-scope="${esc(entityId)}">
          ${this.renderArchivePlayback(entityId)}
          <div class="conversation-replay-topics"${this.archivePlayback?.scope === entityId ? ' hidden' : ''}>
            <p>Revisit conversation topics and completed quests.</p>
            ${topics.join('')}
          </div>
        </div>
      </div>
    </div>`;
  }

  // ===== MODALS =====
  private renderModal(): string {
    if (!this.modal) return '';
    if (this.conversationAside?.owner === this.modal) {
      return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box">
        <div class="modal-header"><div class="modal-title">Conversation · Aside</div>
          ${leaveButton}</div>
        <div class="modal-body">${this.conversationAside.content}
          <div class="dialog-actions-primary">
            <button class="btn-primary" data-action="conversation-back">← Back to conversation</button>
            <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button>
          </div>
        </div></section></div>`;
    }

    if (this.modal.kind==='cave' || this.modal.kind==='phelan') return renderVisit(this.modal,this.store.state);
    if (this.modal.kind==='hemp') return renderHemp(this.modal, this.modal.browsing && this.modal.product === undefined
      ? this.renderPlaceMicroDetailsSection('hemp_emporium') : '',this.store.state.dollars);
    if (this.modal.kind==='paper' || this.modal.kind==='customer' || this.modal.kind==='nollid') return this.renderStreetStory(this.modal);
    if (this.modal.kind === 'grimoire') return this.renderGrimoireModal();
    if (this.modal.kind === 'relics') return this.renderRelicsModal();
    if (this.modal.kind === 'citadel_sealed') return this.renderCitadelSealedModal();
    if (this.modal.kind === 'npc' || this.modal.kind === 'wanderer') {
      if(this.modal.kind==='wanderer' && (this.modal.wandererId === stephen.id || zenMaster(this.modal.wandererId))) return this.renderWandererModal();
      if (this.replayModal === this.modal) return this.renderConversationArchive(this.modal);
      const liveDialog = this.modal.kind === 'npc' ? this.renderNpcModal() : this.renderWandererModal();
      if (!this.canReplayConversation(this.modal)) return liveDialog;
      return liveDialog.replace(/<div class="modal-body(?: [^"]*)?"[^>]*>/, (bodyTag) => `${bodyTag}
        <button type="button" class="btn-secondary conversation-replay-button" data-action="conversation-archive">I forgot what we talked about...</button>`);
    }
    if (this.modal.kind === 'secret_entity') return this.renderSecretEntityModal();
    if (this.modal.kind === 'quest_mouse') return this.renderQuestMouseModal();
    if (this.modal.kind === 'immaculate_lady') return this.renderImmaculateLadyModal();
    if (this.modal.kind === 'saves') return this.renderSavesModal();
    if (this.modal.kind === 'new_game_confirm') return this.renderNewGameConfirmModal();
    if (this.modal.kind === 'tutorial') return this.renderTutorialModal();
    if (this.modal.kind === 'misadventure') return this.renderMisadventureModal();
    if (this.modal.kind === 'cinema_director') return this.renderCinemaDirectorModal();
    if (this.modal.kind === 'lake_scatter_confirm') return this.renderLakeScatterConfirmModal();
    if (this.modal.kind === 'quest_log') return this.renderQuestLogModal();
    if (this.modal.kind === 'altar') return this.renderAltarModal();
    if (this.modal.kind === 'bookstore') return this.renderBookstoreModal();
    if (this.modal.kind === 'produce') return this.renderProduceModal();
    if (this.modal.kind === 'payphone') return this.renderPayphoneModal();
    if (this.modal.kind === 'marginalia') return this.renderMarginaliaModal();
    if (this.modal.kind === 'cat_spot') return this.renderCatSpotModal();
    if (this.modal.kind === 'dillon_bookstore') return this.renderDillonBookstoreModal();
    if (this.modal.kind === 'signpost') return this.renderSignpostModal();
    if (this.modal.kind === 'poultry_mission') return this.renderPoultryMissionModal();
    if (this.modal.kind === 'thelema') return this.renderThelemaModal();
    if (this.modal.kind === 'map') return this.renderMapModal();
    if (this.modal.kind === 'settings') return this.renderSettingsModal();
    if (this.modal.kind === 'debug') return this.renderDebugModal();
    if (this.modal.kind === 'card_reveal') return this.renderCardRevealModal(this.modal.card);
    if (this.modal.kind === 'tree_milestone') return this.renderEndingPages(true, this.modal.step ?? 0);
    if (this.modal.kind === 'ending_milestone') return this.renderEndingPages(false, this.modal.step ?? 0);
    return '';
  }

  private renderMindOutcomesHtml(key: string, kind: 'voice' | 'gambit'): string {
    if (this.store.state.phase === 'modern_toronto') return '';
    const parts: string[] = [];
    if (kind === 'voice') {
      const context = key.split(':')[0] as VoiceContextTag;
      const speakerKey = key.slice(context.length + 1);
      const hit = pickOccultVoiceInterjection(context, speakerKey, this.store.getPlayerAspects());
      const outcomeTag = `${hit.difficultyLabel}: ${hit.passed ? 'Success' : 'Failure'}`;
      parts.push(`
        <div class="rpg-dialog-card dillon-followup-thought" data-speak-priority="1" style="border-left-color:${esc(hit.voice.color)};background:rgba(16,12,26,0.78);margin-top:10px;min-height:0;padding:10px 14px">
          <div class="rpg-speaker-name" style="color:${esc(hit.voice.color)};letter-spacing:0.06em">
            <span>✦ ${esc(hit.voice.label)} [${esc(outcomeTag)}]</span>
            <span style="opacity:0.78">${esc(hit.voice.tagline)}</span>
          </div>
          <div class="rpg-dialog-line quiet" style="color:#ebe3d4">${esc(hit.text)}</div>
        </div>
      `);
    }
    if (kind === 'gambit' && this.lastGambitResult?.key === key) {
      const r = this.lastGambitResult;
      const col = r.passed ? '#7be396' : '#ffcf70';
      const bonusParts: string[] = [];
      if (r.cashAwarded > 0) bonusParts.push(`+$${r.cashAwarded} CAD`);
      if (r.nourishmentAwarded > 0) bonusParts.push(`+${r.nourishmentAwarded} Nourishment`);
      parts.push(`
        <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:${col};background:rgba(24,18,34,0.76);margin-top:10px;min-height:0;padding:10px 14px;color:#f5ebd6">
          <div class="rpg-speaker-name" style="color:${col}"><span>🎲 ${esc(r.title)}</span>${bonusParts.length > 0 ? `<span>${esc(bonusParts.join(' · '))}</span>` : ''}</div>
          <div class="rpg-dialog-line" style="font-size:0.9rem;line-height:1.48">${esc(r.text)}</div>
        </div>
      `);
    }
    return parts.join('');
  }

  private getMindTriggerButtons(context: VoiceContextTag, speakerKey: string): { html: string; count: number } {
    if (this.store.state.phase === 'modern_toronto') return { html: '', count: 0 };
    const metCount = (this.store.state.spokenNpcIds ?? []).length;
    const cardCount = this.store.state.collectedCardIds.length;
    const btns: string[] = [];

    // Gently introduce Inner Thoughts after 2+ Arcana bound or 6+ locals met (never cluttering the opening hour!)
    const voiceKey = `${context}:${speakerKey}`;
    if ((cardCount >= 2 || metCount >= 6) && this.revealedVoiceKey !== voiceKey) {
      const hit = pickOccultVoiceInterjection(context, speakerKey, this.store.getPlayerAspects());
      const outcomeTag = `${hit.difficultyLabel}: ${hit.passed ? 'Success' : 'Failure'}`;
      btns.push(
        `<button type="button" class="btn-secondary" style="font-size:0.84rem;padding:7px 12px;border-color:${esc(hit.voice.color)}88;color:${esc(hit.voice.color)}" data-action="reveal-inner-voice" data-voice-key="${esc(voiceKey)}">✦ Inner Thought: ${esc(hit.voice.label)} [${esc(outcomeTag)}]</button>`
      );
    }

    // Gently introduce Bold Gambits even later (4+ Arcana bound or 10+ locals met)
    const checkKey = `${context}:${speakerKey}`;
    if (
      (cardCount >= 4 || metCount >= 10) &&
      !(this.lastGambitResult && this.lastGambitResult.key === checkKey) &&
      !this.store.hasCompletedBoldGambit(checkKey)
    ) {
      const spec = BOLD_GAMBIT_BY_CONTEXT[context];
      const voice = OCCULT_VOICE_META[spec.aspect];
      const aspects = this.store.getPlayerAspects();
      const chance = computeBoldGambitChance(
        aspects[spec.aspect] ?? 0,
        spec.difficulty,
        this.store.state.organicNourishment ?? 68
      );
      btns.push(
        `<button type="button" class="btn-secondary" style="font-size:0.82rem;padding:7px 12px;border-color:${esc(voice.color)}99;color:${esc(voice.color)}" data-action="attempt-bold-gambit" data-context="${esc(context)}" data-key="${esc(checkKey)}">🎲 [${esc(voice.label)} · ${chance}%] ${esc(spec.buttonLabel)}</button>`
      );
    }

    return { html: btns.join(''), count: btns.length };
  }

  private audienceOptions(context: 'noble' | 'billionaire', id: string): string {
    const mind = this.getMindTriggerButtons(context, id);
    const relations = this.getRelationTriggerButtons(id);
    return this.renderDialogSubmenuHtml([
      { label: 'Dillon’s Mind', buttonsHtml: mind.html, count: mind.count },
      { label: 'Ask about someone', buttonsHtml: relations.html, count: relations.count }
    ], 'Other topics');
  }

  private renderDialogSubmenuHtml(
    sections: Array<{ label: string; buttonsHtml: string; count: number }>,
    summaryLabel = 'More Options'
  ): string {
    const active = sections.filter((sec) => sec.count > 0 && sec.buttonsHtml.trim().length > 0);
    const total = active.reduce((sum, sec) => sum + sec.count, 0);
    if (total === 0) return '';
    return `
      <details class="dialog-submenu">
        <summary class="dialog-submenu-summary"><span>⋯ ${esc(summaryLabel)} (${total})</span></summary>
        <div class="dialog-submenu-body">
          ${active
            .map(
              (sec) => `
            <div class="dialog-submenu-section">
              <div class="dialog-submenu-section-title">${esc(sec.label)}</div>
              <div class="dialog-submenu-btns">${sec.buttonsHtml}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </details>
    `;
  }

  private triggerNonDeath(): void {
    const options = TORONNO_MISADVENTURES.filter(event => event.isNonDeathParody);
    this.queueMisadventure(options[this.debugNotDieCursor++ % options.length].id, true);
  }

  private renderMisadventureModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'misadventure' }>;
    const spec = TORONNO_MISADVENTURE_BY_ID.get(m.misadventureId) ?? TORONNO_MISADVENTURES[0];
    const isTriumph = Boolean(spec.isNonDeathParody);
    return `
      <div class="modal-backdrop pointer-auto fate-veil">
        <section class="modal-box fate-card ${isTriumph ? 'fate-gold' : ''}" role="dialog" aria-modal="true" aria-labelledby="fate-title">
          ${closeButton}
          <div class="modal-body">
            <svg class="fate-seal" viewBox="-50 -50 100 100" aria-hidden="true" fill="none" stroke="currentColor">
              <circle r="46"/><circle r="42" stroke-dasharray="1 3.4" stroke-width="4"/>
              <path d="M0 -37 L30 18 H-30 Z M0 37 L30 -18 H-30 Z"/>
              <path d="M-23 0 Q0 -22 23 0 Q0 22 -23 0Z" fill="#17111d"/>
              <circle r="6" fill="currentColor"/>
            </svg>
            <div class="fate-kicker">${isTriumph ? 'A narrow escape' : 'A Toronno misadventure'}</div>
            <h2 id="fate-title">${esc(spec.headline)}</h2>
            <div class="fate-copy" aria-live="polite">${m.reflection ? `
              <div class="fate-context">Dillon</div>
              <blockquote>“${esc(spec.dillonAfterthought)}”</blockquote>
              <div class="fate-keepsake">${esc(spec.badgeIcon)} ${esc(spec.badgeName)}</div>` : `
              <div class="fate-context">${esc(spec.causeOfCatastrophe)}</div>
              <div>${esc(spec.narration)}</div>`}
            </div>
          </div>
          <footer>${m.reflection
            ? '<button class="btn-primary" data-action="close-modal">Dust Yourself Off</button>'
            : '<button class="btn-primary" data-action="fate-reflect">Continue →</button>'}
          </footer>
        </section>
      </div>
    `;
  }

  private renderCitadelSealedModal(): string {
    const dest = this.store.getCurrentMajorStepDestination();
    const majorDone = this.store.getMajorCollectedCount();
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="max-width:560px;border-color:#e8bd68">
          <div class="modal-header">
            <div>
              <div class="modal-title">🔒 The Citadel Gates Are Sealed</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">Obsidian Spire · Reserved for Atu I: The Magus</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="rpg-dialog-card" style="border-left-color:#f5c542">
              <div class="rpg-speaker-name" style="color:#f5c542"><span>Inscribed Above the Bronze Doors</span></div>
              <div class="rpg-dialog-line">“The obsidian needle opens only to one who has ascended the twenty lower paths from Malkuth. Return when your next step is Atu I: The Magus.”</div>
            </div>
            <div class="rpg-dialog-card" style="border-left-color:#c9a35d">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
              <div class="rpg-dialog-line quiet">
                ${
                  dest
                    ? `“Locked tight. ${majorDone} of 20 lower steps walked so far. Right now I should go find ${esc(dest.keeperName)} at ${esc(dest.locationName)}.”`
                    : `“Locked tight until the Path climbs all the way to Atu I.”`
                }
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:12px">
              ${
                dest
                  ? `<button class="btn-primary" data-action="track-card" data-card="${esc(dest.card.id)}">🧭 Track ${esc(dest.keeperName)}</button>`
                  : ''
              }
              <button class="btn-secondary" data-action="close-modal">Step Back</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderGrimoireModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'grimoire' }>;
    const collected = this.store.getCollectedSet();

    let bodyHtml = '';

    if (m.selectedCardId) {
      const card = this.store.cardMap.get(m.selectedCardId);
      if (card) {
        const isUnlocked = collected.has(card.id);
        const npc = this.store.npcMap.get(card.quest.giverNpcId);
        const req = this.store.checkRitualRequirements(card.id);
        const visibleCardIds = this.getVisibleGrimoireCardIds();
        const cardPos = visibleCardIds.indexOf(card.id);
        const canPageCards = visibleCardIds.length > 1;
        bodyHtml = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <button class="btn-secondary" data-action="grimoire-back">← Back to Grimoire</button>
            ${
              canPageCards
                ? `<div class="book-reader-nav">
                     <button class="btn-secondary" style="font-size:0.78rem;padding:5px 11px" data-action="grimoire-card-step" data-dir="-1" title="Previous Arcana (←)">← Prev Arcana</button>
                     <span class="book-reader-counter">${cardPos >= 0 ? `${cardPos + 1} / ${visibleCardIds.length}` : `${visibleCardIds.length}`}</span>
                     <button class="btn-secondary" style="font-size:0.78rem;padding:5px 11px" data-action="grimoire-card-step" data-dir="1" title="Next Arcana (→)">Next Arcana →</button>
                   </div>`
                : ''
            }
          </div>
          <div class="card-detail-layout">
            <div>${renderTarotCardSVG(card, isUnlocked)}</div>
            <div>
              <h2 style="font-family:var(--font-serif);color:var(--gold);margin:0">${esc(card.romanOrRank)}: ${esc(card.title)}</h2>
              <div style="color:var(--text-muted);font-size:0.86rem;margin-top:3px">${esc(card.subtitle)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;font-size:0.78rem">
                ${card.hebrewLetter ? `<span class="hud-pill">Hebrew: ${esc(card.hebrewLetter)}</span>` : ''}
                ${card.pathNumber ? `<span class="hud-pill">Path ${card.pathNumber}</span>` : ''}
                ${card.sephirah ? `<span class="hud-pill">Sephirah ${card.sephirah}: ${esc(SEPHIROTH[card.sephirah].name)}</span>` : ''}
                ${card.world ? `<span class="hud-pill">${esc(QABALISTIC_WORLDS[card.world].name)}</span>` : ''}
                <span class="hud-pill">Astrology: ${esc(card.astrology)}</span>
              </div>
              <p style="font-size:0.86rem;line-height:1.55"><strong>Egyptian Correspondence:</strong> ${esc(card.egyptianCorrespondence)}</p>
              <p style="font-size:0.86rem;line-height:1.55"><strong>Occult Magnetism & Hypnotism:</strong> ${esc(card.magnetismPrinciple)}</p>

              <div class="quote-block">
                “${esc(card.crowleyQuote.text)}”
                <span class="quote-attr">— ${esc(card.crowleyQuote.author)}, <em>${esc(card.crowleyQuote.source)}</em></span>
              </div>
              <div class="quote-block">
                “${esc(card.nietzscheQuote.text)}”
                <span class="quote-attr">— ${esc(card.nietzscheQuote.author)}, <em>${esc(card.nietzscheQuote.source)}</em></span>
              </div>

              ${
                isUnlocked
                  ? `<div class="ritual-box" style="border-color:var(--gold)">
                      <strong style="color:var(--gold);font-size:1.02rem">✦ Dillon’s Personal Insight</strong>
                      <p style="font-size:1.04rem;line-height:1.62;margin:8px 0 0">${esc(card.personalInsight)}</p>
                    </div>`
                  : `<div class="ritual-box">
                      <strong style="color:var(--gold)">Quest: ${esc(card.quest.questTitle)}</strong>
                      <p style="font-size:0.85rem;margin:5px 0">${esc(card.quest.summary)}</p>
                      <div style="font-size:0.8rem;color:var(--text-muted)">
                        Keeper: <strong>${esc(npc?.name ?? card.quest.giverNpcId)}</strong> | Location: <strong>${esc(String(card.quest.locationId))}</strong>
                      </div>
                      ${
                        req.blockedByMajorOrder
                          ? `<div style="color:#e67e22;font-size:0.8rem;margin-top:6px">🔒 Main Path ascends XXI → 0. First claim ${esc(req.nextMajorTitle ?? '')}.</div>`
                          : `<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
                              <button class="btn-primary" style="font-size:0.8rem;padding:6px 14px" data-action="track-card" data-card="${esc(card.id)}">Track & Unlock Coalbucket Hint</button>
                              <button class="btn-secondary" data-action="teleport-card" data-card="${esc(card.id)}">🧭 Point Way to Quest</button>
                            </div>`
                      }
                    </div>`
              }
            </div>
          </div>
        `;
      }
    } else if (m.tab === 'major') {
      const nextMajor = this.store.getNextMajorArcana();
      const majorCollected = this.store.getMajorCollectedCount();
      const showAllSlots = Boolean(m.revealAllMajor) || majorCollected >= 10;
      const visibleMajor = showAllSlots
        ? this.store.majorCards
        : this.store.majorCards.filter((c) => collected.has(c.id) || (nextMajor !== null && c.id === nextMajor.id));
      const hiddenCount = this.store.majorCards.length - visibleMajor.length;

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <p style="font-size:0.88rem;color:var(--text-muted);margin:0;flex:1;min-width:240px">
            The Path of Return ascends strictly from <strong>XXI</strong> to <strong>0</strong>. Bound Trumps: <strong style="color:var(--gold)">${majorCollected}</strong>.
          </p>
          ${
            majorCollected >= 4
              ? `<button class="btn-secondary" style="font-size:0.78rem;padding:5px 11px" data-action="toggle-all-major">${showAllSlots ? 'Hide Veiled Slots' : `Peek Remaining (${hiddenCount})`}</button>`
              : ''
          }
        </div>
        <div class="tarot-grid">
          ${visibleMajor
            .map((c) => {
              const unlocked = collected.has(c.id);
              const isNext = this.store.isMajorUnlockedForQuest(c);
              return `
                <div class="tarot-thumb ${unlocked ? 'collected' : ''}" data-action="select-card" data-card="${esc(c.id)}">
                  ${renderTarotCardSVG(c, unlocked, true)}
                  <div class="tarot-thumb-label">
                    ${unlocked ? `${esc(c.romanOrRank)} ${esc(c.title)}` : isNext ? `Step #${c.mainOrder}: Current Path` : `Veiled Path #${c.mainOrder}`}
                    ${isNext ? `<div style="color:var(--crimson);font-size:0.7rem">✦ ACTIVE PATH</div>` : ''}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
        ${
          hiddenCount > 0 && !showAllSlots
            ? `<div style="margin-top:12px;padding:10px 14px;border:1px dashed rgba(232,189,104,0.28);border-radius:6px;font-size:0.86rem;color:var(--text-muted);font-style:italic">
                ${hiddenCount} higher paths remain veiled in nocturnal mist. Follow the current step to uncover the next card.
              </div>`
            : ''
        }
      `;
    } else if (m.tab === 'tree') {
      const nextMajor = this.store.getNextMajorArcana();
      const totalCards = this.store.getTotalCollectedCount();
      const progressiveFog = !m.revealFullTree && totalCards < 10;
      const activeSeph: SephirahId = (m.selectedSephirah ?? 10) as SephirahId;
      const sInfo = SEPHIROTH[activeSeph];
      const connectedPaths = getQabalahPathsForSephirah(activeSeph);
      const sephMinors = this.store.getMinorCardsBySephirah(activeSeph);

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div style="font-size:0.88rem;color:var(--text-muted)">
            Hermetic Tree of Qabalah (Liber 777) · Click any illuminated Sephirah or Hebrew Path to inspect its correspondences.
          </div>
          ${
            totalCards >= 5 || this.store.state.treeAwakenedSeen
              ? `<button class="btn-secondary" style="font-size:0.78rem;padding:5px 11px" data-action="toggle-full-tree">${progressiveFog ? '✦ Reveal Full Blueprint' : '🌙 Progressive Veil'}</button>`
              : ''
          }
        </div>
        <div style="display:grid;grid-template-columns:minmax(260px,330px) 1fr;gap:16px;align-items:start">
          <div style="background:rgba(0,0,0,0.4);border:1px solid var(--border-gold);border-radius:8px;padding:10px">
            ${renderTreeOfLifeSVG(collected, m.selectedCardId, {
              progressiveFog,
              nextMajorCardId: nextMajor?.id ?? null,
              selectedSephirah: activeSeph,
              showLightningFlash: !progressiveFog
            })}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div class="ritual-box" style="margin-top:0;border-color:${esc(sInfo.color)}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <h3 style="font-family:var(--font-serif);color:var(--gold);margin:0;font-size:1.15rem">
                  Sephirah ${sInfo.id}: ${esc(sInfo.name)} (${esc(sInfo.hebrew)}) — ${esc(sInfo.meaning)}
                </h3>
                <span class="hud-pill">${esc(sInfo.world)} · ${esc(sInfo.pillar)} Pillar</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:10px;font-size:0.88rem;line-height:1.48">
                <div><strong>Divine Name:</strong> ${esc(sInfo.divineName)}</div>
                <div><strong>Archangel:</strong> ${esc(sInfo.archangel)}</div>
                <div><strong>Planet / Sphere:</strong> ${esc(sInfo.planet)}</div>
                <div><strong>Egyptian Deity:</strong> ${esc(sInfo.egyptianDeity)}</div>
                <div><strong>King Scale:</strong> ${esc(sInfo.kingScale)}</div>
                <div><strong>Queen Scale:</strong> ${esc(sInfo.queenScale)}</div>
              </div>
              <p style="font-size:0.9rem;line-height:1.55;margin:10px 0 4px;color:#f4e6ca"><strong>Magical Image:</strong> ${esc(sInfo.magicalImage)}</p>
              <p style="font-size:0.88rem;line-height:1.52;margin:4px 0 0;color:var(--text-muted)"><strong>Occult Magnetism:</strong> ${esc(sInfo.magnetismNote)}</p>
            </div>

            <div class="item-card">
              <strong style="font-family:var(--font-serif);color:var(--gold);font-size:0.98rem">Connected Major Arcana Paths (${connectedPaths.length})</strong>
              <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">
                ${connectedPaths
                  .map((p) => {
                    const isDone = collected.has(p.cardId);
                    const isNext = nextMajor?.id === p.cardId;
                    const visible = !progressiveFog || isDone || isNext;
                    if (!visible) {
                      return `<div style="font-size:0.84rem;color:var(--text-muted);padding:5px 8px;border-left:2px solid #3c3252">Path ${p.pathNumber}: Veiled until climbed</div>`;
                    }
                    return `
                      <button class="btn-secondary" style="text-align:left;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-left:3px solid ${esc(p.color)}" data-action="select-card" data-card="${esc(p.cardId)}">
                        <span><strong>Path ${p.pathNumber}</strong> · ${esc(p.hebrew)} ${esc(p.hebrewName)} (${p.gematria}) · ${isDone ? `${esc(p.roman)} ${esc(p.title)}` : 'Active Thread'}</span>
                        <span style="font-size:0.78rem;color:var(--gold-soft)">${esc(p.attribution)} ${isDone ? '✓' : '✦'}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <div class="item-card">
              <strong style="font-family:var(--font-serif);color:var(--gold);font-size:0.98rem">Four Worlds Minor Arcana in ${esc(sInfo.name)}</strong>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;margin-top:8px">
                ${sephMinors
                  .map((mc) => {
                    const done = collected.has(mc.id);
                    return `
                      <button class="btn-secondary" style="text-align:left;padding:6px 10px;opacity:${done ? '1' : '0.68'}" data-action="select-card" data-card="${esc(mc.id)}">
                        <div style="font-weight:600;color:${done ? '#ffe399' : 'var(--text-muted)'}">${done ? '✓' : '◈'} ${done ? esc(mc.title) : `${esc(mc.suit.toUpperCase())} ${mc.number}`}</div>
                        <div style="font-size:0.76rem;color:var(--text-muted)">${done ? esc(mc.subtitle) : 'Unbound'}</div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (m.tab === 'minor') {
      const nextMajor = this.store.getNextMajorArcana();
      const totalCards = this.store.getTotalCollectedCount();
      const filtered = this.store.minorCards.filter((c) => {
        if (m.suitFilter !== 'all' && c.suit !== m.suitFilter) return false;
        if (m.sephirahFilter === 'courts') return c.number >= 11;
        if (m.sephirahFilter !== 'all') return c.sephirah === m.sephirahFilter && c.number <= 10;
        return true;
      });
      bodyHtml = `
        <div style="display:grid;grid-template-columns:250px 1fr;gap:14px;align-items:start">
          <div style="background:rgba(0,0,0,0.35);border:1px solid var(--border-gold);border-radius:6px;padding:8px">
            <div style="font-family:var(--font-serif);font-size:0.86rem;color:var(--gold);text-align:center;margin-bottom:6px">Qabalistic Tree of Life</div>
            ${renderTreeOfLifeSVG(collected, m.selectedCardId, {
              progressiveFog: !m.revealFullTree && totalCards < 10,
              nextMajorCardId: nextMajor?.id ?? null
            })}
            <div style="font-size:0.74rem;color:var(--text-muted);text-align:center;margin-top:6px">Filter Minor Arcana by Sephirah (10 Malkuth → 1 Kether) or Four Worlds Courts.</div>
          </div>
          <div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">
              <button class="tab-btn ${m.sephirahFilter === 'all' ? 'active' : ''}" data-action="filter-seph" data-val="all">All 56</button>
              <button class="tab-btn ${m.sephirahFilter === 'courts' ? 'active' : ''}" data-action="filter-seph" data-val="courts">16 Courts</button>
              ${SEPHIRAH_ORDER_ASCENDING.map(
                (sid) =>
                  `<button class="tab-btn ${m.sephirahFilter === sid ? 'active' : ''}" data-action="filter-seph" data-val="${sid}">${sid} ${esc(SEPHIROTH[sid].name)}</button>`
              ).join('')}
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
              ${(['all', 'wands', 'cups', 'swords', 'disks'] as const)
                .map(
                  (suit) =>
                    `<button class="tab-btn ${m.suitFilter === suit ? 'active' : ''}" data-action="filter-suit" data-val="${suit}">${suit === 'all' ? 'All Suits' : suit.toUpperCase()}</button>`
                )
                .join('')}
            </div>
            <div class="tarot-grid">
              ${filtered
                .map((c) => {
                  const unlocked = collected.has(c.id);
                  return `
                    <div class="tarot-thumb ${unlocked ? 'collected' : ''}" data-action="select-card" data-card="${esc(c.id)}">
                      ${renderTarotCardSVG(c, unlocked, true)}
                      <div class="tarot-thumb-label">${unlocked ? esc(c.title) : `${esc(c.suit.toUpperCase())} ${esc(c.romanOrRank)}`}</div>
                      <div style="font-size:0.68rem;color:var(--gold-soft)">${unlocked ? esc(c.subtitle) : 'Veiled'}</div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      `;
    } else if (m.tab === 'unified') {
      bodyHtml = `
        <div class="ritual-box" style="margin-top:0;border-color:var(--gold)">
          <h3 style="font-family:var(--font-serif);color:var(--gold);margin:0 0 4px">${esc(UNIFIED_SYSTEM_MANIFESTO.title)}</h3>
          <div style="font-size:0.8rem;color:var(--gold-soft);margin-bottom:8px">${esc(UNIFIED_SYSTEM_MANIFESTO.subtitle)}</div>
          <p style="font-size:0.84rem;line-height:1.55;margin:6px 0">${esc(UNIFIED_SYSTEM_MANIFESTO.thesis)}</p>
          <p style="font-size:0.82rem;line-height:1.5;color:#f3e0be;margin:6px 0"><strong>Dillon’s Structural Synthesis:</strong> ${esc(UNIFIED_SYSTEM_MANIFESTO.dillonRealization)}</p>
          <div class="disbar-msg coalbucket" style="margin-top:8px;margin-bottom:0">
            <div class="disbar-author"><span>coalbucket#0418 (Marginalia Footnote)</span></div>
            <div class="disbar-text">${esc(UNIFIED_SYSTEM_MANIFESTO.coalbucketFootnote)}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">
          ${UNIFIED_SYSTEM_NODES.map(
            (n) => `
            <div class="item-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <strong style="font-family:var(--font-serif);color:var(--gold);font-size:0.95rem">${n.sephirahId === 0 ? '0 = 2' : `Sephirah ${n.sephirahId}`}: ${esc(n.label)} (${esc(n.hebrew)})</strong>
                <span class="hud-pill">${esc(n.tarotAnchor)}</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px;font-size:0.76rem;line-height:1.45">
                <div><strong>Crowley / Thelema:</strong> ${esc(n.crowleyThelema)}</div>
                <div><strong>Egyptian Myth:</strong> ${esc(n.egyptianMyth)}</div>
                <div><strong>Hellenic God:</strong> ${esc(n.hellenicGod)}</div>
                <div><strong>Christian Mysticism:</strong> ${esc(n.christianMysticism)}</div>
                <div><strong>Magnetism / Hypnotism:</strong> ${esc(n.magnetismHypnotism)}</div>
                <div><strong>Knee-Ache:</strong> ${esc(n.nietzscheConcept)}</div>
                <div><strong>Semiotics:</strong> ${esc(n.semioticMirror)}</div>
                <div style="color:#ffd88a"><strong>Self-Reference Loop:</strong> ${esc(n.selfReferenceProof)}</div>
              </div>
              <div class="quote-block" style="font-size:0.76rem;margin:7px 0 0">
                “${esc(n.quote.text)}”
                <span class="quote-attr">— ${esc(n.quote.author)}, <em>${esc(n.quote.source)}</em></span>
              </div>
            </div>
          `
          ).join('')}
        </div>
        <div style="margin-top:16px;font-family:var(--font-serif);color:var(--gold);font-size:0.98rem">
          ✦ Crowley &amp; Liber 777 Correspondence Compendium (${CROWLEY_CORRESPONDENCE_COMPENDIUM.length} Notes, ${CROWLEY_THIRTY_AETHYRS.length} Aethyrs, ${BOOK_OF_LIES_CHAPTERS.length} Book of Lies Chapters)
        </div>
        <div class="item-grid" style="margin-top:8px">
          ${CROWLEY_CORRESPONDENCE_COMPENDIUM.slice(0, 12)
            .map(
              (c) => `
            <div class="item-card">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                <strong style="color:var(--gold);font-family:var(--font-serif);font-size:0.84rem">${esc(c.topic)}</strong>
                <span class="hud-pill" style="font-size:0.66rem">${esc(c.liberRef)}</span>
              </div>
              <div style="font-size:0.76rem;margin:5px 0;line-height:1.45">${esc(c.crowleyTeaching)}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);font-style:italic">Dillon: ${esc(c.dillonConnection)}</div>
            </div>
          `
            )
            .join('')}
          ${CROWLEY_THIRTY_AETHYRS.slice(0, 8)
            .map(
              (a) => `
            <div class="item-card" style="border-color:rgba(194,158,255,0.35)">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                <strong style="color:#d4b8ff;font-family:var(--font-serif);font-size:0.84rem">Aethyr ${a.number}: ${esc(a.name)}</strong>
                <span class="hud-pill" style="font-size:0.66rem">Liber 418</span>
              </div>
              <div style="font-size:0.74rem;color:var(--gold-soft);margin-top:2px">${esc(a.title)}</div>
              <div style="font-size:0.75rem;margin:5px 0;line-height:1.45">${esc(a.crowleyCore)}</div>
              <div style="font-size:0.72rem;color:var(--text-muted);font-style:italic">${esc(a.dillonReflection)}</div>
            </div>
          `
            )
            .join('')}
          ${BOOK_OF_LIES_CHAPTERS.slice(0, 8)
            .map(
              (b) => `
            <div class="item-card" style="border-color:rgba(217,67,82,0.35)">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                <strong style="color:#ffae9e;font-family:var(--font-serif);font-size:0.84rem">KEΦAΛH ${esc(b.greekNumeral)}: ${esc(b.title)}</strong>
                <span class="hud-pill" style="font-size:0.66rem">Liber 333</span>
              </div>
              <div style="font-size:0.75rem;margin:5px 0;line-height:1.45">${esc(b.gematriaOrLogic)}</div>
              <div style="font-size:0.72rem;color:var(--text-muted);font-style:italic">Dillon: ${esc(b.dillonComment)}</div>
            </div>
          `
            )
            .join('')}
          ${HERMETIC_SEMIOTIC_AXIOMS.slice(0, 8)
            .map(
              (ax) => `
            <div class="item-card">
              <strong style="color:var(--gold);font-family:var(--font-serif);font-size:0.82rem">${esc(ax.axiom)}</strong>
              <div style="font-size:0.72rem;color:var(--gold-soft);margin-top:2px">${esc(ax.tradition)} | ${esc(ax.crowleyLink)}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);margin-top:4px;font-style:italic">${esc(ax.dillonNote)}</div>
            </div>
          `
            )
            .join('')}
          ${GEMATRIA_EQUATIONS.slice(0, 12)
            .map(
              (g) => `
            <div class="item-card" style="border-color:rgba(232,189,104,0.42)">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                <strong style="color:var(--gold);font-family:var(--font-serif);font-size:0.86rem">${g.value}: ${esc(g.hebrewOrGreek)} (${esc(g.transliteration)})</strong>
                <span class="hud-pill" style="font-size:0.66rem">Liber 500</span>
              </div>
              <div style="font-size:0.74rem;margin:4px 0">${esc(g.crowleyNote)}</div>
              <div style="font-size:0.72rem;color:#ffe4a8;font-style:italic">Dillon: ${esc(g.dillonSpark)}</div>
              <div style="font-size:0.71rem;color:#f3b562;margin-top:3px">coalbucket: ${esc(g.coalbucketDeadpan)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    const showDeckTabs = this.store.isGrimoireRevealed();
    const showTreeTab = this.store.isTreeOfQabalahRevealed();
    const showMinorTab = this.store.isMinorArcanaTabRevealed();
    const showUnifiedTab = this.store.isUnifiedSystemRevealed();

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box fixed-tabbed-modal">
          <div class="modal-header">
            <div class="modal-title">✦ Liber Toronno — Grimoire</div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="tabs-row">
              ${showDeckTabs ? `<button class="tab-btn ${m.tab === 'major' ? 'active' : ''}" data-action="grimoire-tab" data-tab="major">Major Arcana (${this.store.getMajorCollectedCount()})</button>` : ''}
              ${showTreeTab ? `<button class="tab-btn ${m.tab === 'tree' ? 'active' : ''}" data-action="grimoire-tab" data-tab="tree">🌳 Tree of Qabalah</button>` : ''}
              ${showMinorTab ? `<button class="tab-btn ${m.tab === 'minor' ? 'active' : ''}" data-action="grimoire-tab" data-tab="minor">Minor Arcana (${this.store.getMinorCollectedCount()})</button>` : ''}
              ${showUnifiedTab ? `<button class="tab-btn ${m.tab === 'unified' ? 'active' : ''}" data-action="grimoire-tab" data-tab="unified">✦ Unified System (0 = 2)</button>` : ''}
            </div>
            <div class="tab-panel-animated" data-tab-key="${esc(m.tab)}">
              ${bodyHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private getReadableBookDetails(bookId: string): {
    id: string;
    title: string;
    subtitle: string;
    author: string;
    topic: string;
    rarityLabel: string;
    rarityColor: string;
    rarityBg: string;
    mainText: string;
    extraNotes?: string;
    quotes: { text: string; author: string; source: string }[];
    marginNote: string;
    provenance: string;
  } | null {
    const secretList = [
      ...SECRET_QUESTS.map((sq) => ({ book: sq.rewardBook, provenance: `Rare Folio · ${sq.title}` })),
      { book: RAP_FEUD_BOOK, provenance: 'Legendary Folio · 6ixxer the Drake vs. Hairy Magg' },
      { book: BARRON_OBORMA_BOOK, provenance: 'Rare Folio · Barron O’Borma' },
      ...BILLIONAIRE_RARE_BOOKS.map((bk) => ({ book: bk, provenance: 'Rare Folio · Toronno Billionaire Collection' }))
    ];
    const secHit = secretList.find((x) => x.book.id === bookId);
    if (secHit) {
      const rarity = getBookRarity(secHit.book.id);
      const rMeta = BOOK_RARITY_META[rarity];
      return {
        id: secHit.book.id,
        title: secHit.book.title,
        subtitle: secHit.book.subtitle,
        author: secHit.book.author,
        topic: 'Secret & Rare Folio',
        rarityLabel: rMeta.label,
        rarityColor: rMeta.color,
        rarityBg: rMeta.bg,
        mainText: secHit.book.synopsis,
        quotes: secHit.book.crowleyQuotes,
        marginNote: secHit.book.dillonMarginNote,
        provenance: secHit.provenance
      };
    }

    const selfHit = DILLON_SELF_BOOK_BY_ID.get(bookId);
    if (selfHit) {
      const rarity = getBookRarity(selfHit.id);
      const rMeta = BOOK_RARITY_META[rarity];
      return {
        id: selfHit.id,
        title: selfHit.title,
        subtitle: selfHit.subtitle,
        author: selfHit.author,
        topic: selfHit.topic,
        rarityLabel: rMeta.label,
        rarityColor: rMeta.color,
        rarityBg: rMeta.bg,
        mainText: selfHit.introText,
        extraNotes: selfHit.synopsis,
        quotes: [selfHit.quote],
        marginNote: selfHit.dillonComment,
        provenance: `Author’s Own Manuscript · Found at ${selfHit.locationLabel}`
      };
    }

    const lexHit = LEXICON_BOOKS.find((lb) => lb.id === bookId);
    if (lexHit) {
      const rarity = getBookRarity(lexHit.id, parseBaseDollar(lexHit.dollarDisplay));
      const rMeta = BOOK_RARITY_META[rarity];
      return {
        id: lexHit.id,
        title: lexHit.title,
        subtitle: lexHit.topic,
        author: lexHit.author,
        topic: lexHit.topic,
        rarityLabel: rMeta.label,
        rarityColor: rMeta.color,
        rarityBg: rMeta.bg,
        mainText: lexHit.introText,
        extraNotes: lexHit.synopsis && lexHit.synopsis !== lexHit.introText ? lexHit.synopsis : undefined,
        quotes: [lexHit.quote],
        marginNote: lexHit.dillonComment,
        provenance: `Toronno Lexicon Imprint · ${lexHit.dollarDisplay}`
      };
    }

    const stdList = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS];
    const stdHit = stdList.find((b) => b.id === bookId);
    if (stdHit) {
      const rarity = getBookRarity(stdHit.id, parseBaseDollar(stdHit.dollarDisplay));
      const rMeta = BOOK_RARITY_META[rarity];
      return {
        id: stdHit.id,
        title: stdHit.title,
        subtitle: stdHit.topic,
        author: stdHit.author,
        topic: stdHit.topic,
        rarityLabel: rMeta.label,
        rarityColor: rMeta.color,
        rarityBg: rMeta.bg,
        mainText: stdHit.synopsis,
        quotes: [stdHit.quote],
        marginNote: stdHit.dillonComment,
        provenance: stdHit.id === GUIDE.id ? 'A gift from Phelan' : stdHit.id === RIDDLES.id ? "GreenParsley’s parting gift" : `Spad-Aina Acquisition · ${stdHit.dollarDisplay}`
      };
    }
    return null;
  }

  private renderOpenBookReaderOverlay(): string {
    if (!this.openBookReaderId) return '';
    const book = this.getReadableBookDetails(this.openBookReaderId);
    if (!book) return '';
    const ownedIds = this.getOwnedReadableBookIds();
    const curIdx = ownedIds.indexOf(book.id);
    const canPage = ownedIds.length > 1;
    return `
      <div class="book-reader-backdrop pointer-auto" data-book-reader-backdrop="1" role="dialog" aria-modal="true" aria-label="${esc(book.title)}">
        <div class="book-spread">
          <div class="book-spread-topbar">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <span style="font-family:var(--font-serif);color:var(--gold);font-size:0.96rem;letter-spacing:0.06em">📖 Open Volume</span>
              <span class="book-rarity-badge" style="color:${esc(book.rarityColor)};background:${esc(book.rarityBg)}">${esc(book.rarityLabel)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              ${
                canPage
                  ? `<div class="book-reader-nav">
                       <button class="btn-secondary" style="font-size:0.78rem;padding:5px 11px" data-action="book-reader-step" data-dir="-1" title="Previous Book (←)">← Prev</button>
                       <span class="book-reader-counter">Book ${curIdx >= 0 ? curIdx + 1 : 1} / ${ownedIds.length}</span>
                       <button class="btn-secondary" style="font-size:0.78rem;padding:5px 11px" data-action="book-reader-step" data-dir="1" title="Next Book (→)">Next →</button>
                     </div>`
                  : ''
              }
              <button class="btn-secondary" style="font-size:0.78rem;padding:5px 12px" data-action="close-book-reader">✕ Close Book (Esc)</button>
            </div>
          </div>
          <div class="book-spread-pages">
            <div class="book-page book-page-left">
              <div class="book-running-head">
                <span>${esc(book.topic)}</span>
                <span>Folio I</span>
              </div>
              <h2 class="book-title-display">${esc(book.title)}</h2>
              <div class="book-subtitle-display">${esc(book.subtitle)}</div>
              <div class="book-meta-row">
                <span class="book-meta-pill">Author: <strong>${esc(book.author)}</strong></span>
                <span class="book-meta-pill">${esc(book.rarityLabel)} Edition</span>
              </div>
              <p class="book-body-prose">${esc(book.mainText)}</p>
              ${
                book.extraNotes
                  ? `<p style="font-size:0.98rem;line-height:1.68;color:#3a2819;margin:0 0 14px">${esc(book.extraNotes)}</p>`
                  : ''
              }
              <div class="book-colophon">
                <span>${esc(book.provenance)}</span>
                <span>✦ 93 ✦</span>
              </div>
            </div>
            <div class="book-page book-page-right">
              <div class="book-running-head">
                <span>Selected Passages &amp; Marginalia</span>
                <span>Folio II</span>
              </div>
              ${book.quotes
                .map(
                  (q) => `
                <blockquote class="book-quote-leaf">
                  “${esc(q.text)}”
                  <span class="book-quote-leaf-attr">— ${esc(q.author)}${q.source ? `, <em>${esc(q.source)}</em>` : ''}</span>
                </blockquote>
              `
                )
                .join('')}
              <div class="book-margin-note-box">
                <div class="book-margin-note-label">✒️ Dillon’s Pencilled Margin Note</div>
                ${this.readingAside()}<div class="book-margin-note-text">“${esc(book.marginNote)}”</div>
              </div>
              <div class="book-colophon">
                <span>${this.store.state.dillonStoreRented ? 'Shelved in Dillon’s Spad-Aina Bookshop' : 'Carried in Dillon’s Overcoat Pocket'}</span>
                <span>Ex Libris Dillon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderRelicsModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'relics' }>;
    const allBooks = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...LEXICON_BOOKS, ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS, ...DILLON_SELF_BOOKS];
    const allProduce = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE];
    const owned = COLLECTIBLES.filter((i) => (this.store.state.inventory[i.id] ?? 0) > 0);
    const ownedBooks = allBooks.filter((b) => this.store.state.ownedBookIds.includes(b.id));
    const ownedProduce = allProduce.filter((p) => this.store.state.ownedProduceIds.includes(p.id));
    const unlockedSecretIds = new Set(this.store.state.unlockedSecretBookIds ?? []);
    const unlockedSecretBooks = [
      ...SECRET_QUESTS.filter((sq) => unlockedSecretIds.has(sq.rewardBook.id)).map((sq) => sq.rewardBook),
      ...(unlockedSecretIds.has(RAP_FEUD_BOOK_ID) ? [RAP_FEUD_BOOK] : []),
      ...(unlockedSecretIds.has(BARRON_OBORMA_BOOK_ID) ? [BARRON_OBORMA_BOOK] : []),
      ...BILLIONAIRE_RARE_BOOKS.filter((bk) => unlockedSecretIds.has(bk.id))
    ];
    const totalBooksOwned = ownedBooks.length + unlockedSecretBooks.length;

    let bodyHtml = '';
    if (m.tab === 'relics') {
      const aspects = this.store.getPlayerAspects();
      bodyHtml = `
        <div class="ritual-box" style="margin-top:0;margin-bottom:12px">
          <div style="font-family:var(--font-serif);color:var(--gold);font-size:0.96rem;margin-bottom:8px">✦ Dillon’s Occult Aspects &amp; Provisions</div>
          <div class="aspect-bar" style="margin-bottom:8px">
            ${(['will', 'fluid', 'fascination', 'matter', 'silence'] as OccultAspect[])
              .map(
                (asp) => `
              <span class="aspect-chip" title="${esc(ASPECT_META[asp].name)}: ${esc(ASPECT_META[asp].description)}" style="border-color:${ASPECT_META[asp].color}88">
                <span style="color:${ASPECT_META[asp].color}">${ASPECT_META[asp].glyph}</span>
                <span>${ASPECT_META[asp].name.split(' ')[0]}</span>
                <strong>${aspects[asp]}</strong>
              </span>
            `
              )
              .join('')}
          </div>
          <div style="font-size:0.84rem;color:var(--text-muted)">
            Poultry: <strong style="color:var(--gold)">🍗 ${this.store.state.chickenCount}</strong> · Cash: <strong style="color:var(--gold)">$${this.store.state.dollars ?? 0}</strong> · Relics: <strong>${owned.length}/${COLLECTIBLES.length}</strong> · Books: <strong>${totalBooksOwned}</strong> · Produce: <strong>${ownedProduce.length}/${allProduce.length}</strong>
          </div>
        </div>
        <div class="item-grid">
          ${
            owned.length === 0 && ownedProduce.length === 0
              ? `<div class="item-card">Your dark shroud pockets hold only lint and one damp lunchbox drumstick. Walk across glowing street relics, visit produce stands, or check the <strong>Book Collection</strong> tab for your volumes.</div>`
              : [
                  ...owned.map(
                    (i) => `
                <div class="item-card">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <strong style="color:${esc(this.ensureReadableTextHex(i.color))};font-family:var(--font-serif)">${esc(i.iconSymbol)} ${esc(i.name)}</strong>
                    <span class="hud-pill">×${this.store.state.inventory[i.id]}</span>
                  </div>
                  <div style="font-size:0.78rem;color:var(--text-muted);margin:5px 0">${esc(i.description)}</div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;margin:5px 0">
                    ${(Object.entries(i.aspects) as [OccultAspect, number][])
                      .map(
                        ([asp, val]) =>
                          `<span class="aspect-chip">${ASPECT_META[asp].glyph} +${val} ${ASPECT_META[asp].name.split(' ')[0]}</span>`
                      )
                      .join('')}
                  </div>
                  <div class="quote-block" style="font-size:0.78rem;margin:6px 0 0">
                    “${esc(i.quote.text)}”
                    <span class="quote-attr">— ${esc(i.quote.author)}, <em>${esc(i.quote.source)}</em></span>
                  </div>
                </div>
              `
                  ),
                  ...ownedProduce.map(
                    (p) => `
                <div class="item-card" style="border-color:#7be39688">
                  <strong style="color:#7be396;font-family:var(--font-serif)">🥬 ${esc(p.name)} (${esc(p.priceTag)})</strong>
                  <div style="font-size:0.78rem;margin:5px 0">${esc(p.dillonOutrage)}</div>
                  <div class="quote-block" style="font-size:0.76rem;margin:6px 0 0">“${esc(p.quote.text)}”<span class="quote-attr">— ${esc(p.quote.author)}</span></div>
                </div>
              `
                  )
                ].join('')
          }
        </div>
      `;
    } else if (m.tab === 'books') {
      const ownedSelfBooks = DILLON_SELF_BOOKS.filter((sb) => this.store.state.ownedBookIds.includes(sb.id));
      const ownedLexiconBooks = LEXICON_BOOKS.filter((lb) => this.store.state.ownedBookIds.includes(lb.id));
      const ownedRegularBooks = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS].filter((b) =>
        this.store.state.ownedBookIds.includes(b.id)
      );
      bodyHtml = `
        <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;line-height:1.5">
          ${this.store.state.dillonStoreRented ? 'On your Spad-Aina bookshop shelves' : 'Tucked in Dillon’s overcoat pockets'}:
          <strong style="color:var(--gold)">${totalBooksOwned}</strong> volume${totalBooksOwned === 1 ? '' : 's'}${
            ownedSelfBooks.length > 0
              ? ` · Dillon’s Manuscripts: <strong style="color:#f5cc72">${ownedSelfBooks.length}</strong>`
              : ''
          }${
            unlockedSecretBooks.length > 0
              ? ` · Rare Folios: <strong style="color:#f5b841">${unlockedSecretBooks.length}</strong>`
              : ''
          }. <span style="color:var(--gold-soft)">Select any volume to read it.</span>
        </p>
        ${
          totalBooksOwned === 0
            ? `<div class="item-card" style="padding:18px;text-align:center;color:var(--text-muted);font-style:italic">No volumes acquired yet. Browse Toronno’s late-night bookstores, recover your own misplaced manuscripts in the streets, outwit billionaires, or speak with art-house cinema directors to build your library.</div>`
            : ''
        }
        ${
          ownedSelfBooks.length > 0
            ? `
          <details class="lore-disclosure" open>
          <summary style="color:#f5cc72">✒️ Dillon’s Self-Written Manuscripts (${ownedSelfBooks.length})</summary>
          <div class="item-grid" style="margin-bottom:14px">
            ${ownedSelfBooks
              .map((sb) => {
                const rarity = getBookRarity(sb.id);
                const rMeta = BOOK_RARITY_META[rarity];
                return `
              <div class="item-card book-card-interactive" data-open-book="${esc(sb.id)}" title="Click to open ${esc(sb.title)}" style="border-color:${esc(rMeta.color)}88;border-left:4px solid ${esc(rMeta.color)}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                  <div style="font-family:var(--font-serif);font-size:1.02rem;color:${esc(rMeta.color)};font-weight:700">${esc(sb.title)}</div>
                  <span class="book-rarity-badge" style="color:${esc(rMeta.color)};background:${esc(rMeta.bg)}">${esc(rMeta.label)}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px">${esc(sb.subtitle)} | ${esc(sb.topic)}</div>
                <div style="font-size:0.88rem;line-height:1.5;margin-bottom:8px">${esc(sb.introText)}</div>
                <div style="font-size:0.86rem;color:#f2e4c8;font-style:italic;margin-top:4px">Dillon’s margin note: ${esc(sb.dillonComment)}</div>
                <div class="book-card-open-hint">
                  <span>Click to open spread</span>
                  <button class="btn-secondary" style="font-size:0.72rem;padding:3px 9px" data-action="open-book-reader" data-book="${esc(sb.id)}">📖 Read</button>
                </div>
              </div>
            `;
              })
              .join('')}
          </div>
          </details>
        `
            : ''
        }
        ${
          unlockedSecretBooks.length > 0
            ? `
          <details class="lore-disclosure" open>
          <summary style="color:#f5b841">✦ Rare &amp; Legendary Folios (${unlockedSecretBooks.length})</summary>
          <div class="item-grid" style="margin-bottom:14px">
            ${unlockedSecretBooks
              .map((bk) => {
                const rarity = getBookRarity(bk.id);
                const rMeta = BOOK_RARITY_META[rarity];
                return `
              <div class="item-card book-card-interactive" data-open-book="${esc(bk.id)}" title="Click to open ${esc(bk.title)}" style="border-color:${esc(rMeta.color)}88;border-left:4px solid ${esc(rMeta.color)}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                  <div style="font-family:var(--font-serif);font-size:1.02rem;color:${esc(rMeta.color)};font-weight:700">${esc(bk.title)}</div>
                  <span class="book-rarity-badge" style="color:${esc(rMeta.color)};background:${esc(rMeta.bg)}">${esc(rMeta.label)}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px">${esc(bk.subtitle)} | ${esc(bk.author)}</div>
                <div style="font-size:0.88rem;line-height:1.5;margin-bottom:8px">${esc(bk.synopsis)}</div>
                <div style="font-size:0.86rem;color:#f2e4c8;font-style:italic;margin-top:4px">Dillon’s margin note: ${esc(bk.dillonMarginNote)}</div>
                <div class="book-card-open-hint">
                  <span>Click to open spread</span>
                  <button class="btn-secondary" style="font-size:0.72rem;padding:3px 9px" data-action="open-book-reader" data-book="${esc(bk.id)}">📖 Read</button>
                </div>
              </div>
            `;
              })
              .join('')}
          </div>
          </details>
        `
            : ''
        }
        ${
          ownedLexiconBooks.length > 0
            ? `
          <details class="lore-disclosure" open>
          <summary style="color:var(--gold)">📖 Collected Lexicon Volumes (${ownedLexiconBooks.length})</summary>
          <div class="item-grid" style="margin-bottom:14px">
            ${ownedLexiconBooks
              .map((lb) => {
                const rarity = getBookRarity(lb.id);
                const rMeta = BOOK_RARITY_META[rarity];
                return `
              <div class="item-card book-card-interactive" data-open-book="${esc(lb.id)}" title="Click to open ${esc(lb.title)}" style="border-color:${esc(rMeta.color)}88;border-left:4px solid ${esc(rMeta.color)}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                  <div style="font-family:var(--font-serif);font-size:1.02rem;color:${esc(rMeta.color)};font-weight:700">${esc(lb.title)}</div>
                  <span class="book-rarity-badge" style="color:${esc(rMeta.color)};background:${esc(rMeta.bg)}">${esc(rMeta.label)}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px">${esc(lb.author)} | ${esc(lb.topic)}</div>
                <div style="font-size:0.88rem;line-height:1.5;margin-bottom:8px">${esc(lb.introText)}</div>
                <div style="font-size:0.86rem;color:#f2e4c8;font-style:italic;margin-top:4px">Dillon’s margin note: ${esc(lb.dillonComment)}</div>
                <div class="book-card-open-hint">
                  <span>Click to open spread</span>
                  <button class="btn-secondary" style="font-size:0.72rem;padding:3px 9px" data-action="open-book-reader" data-book="${esc(lb.id)}">📖 Read</button>
                </div>
              </div>
            `;
              })
              .join('')}
          </div>
          </details>
        `
            : ''
        }
        ${
          ownedRegularBooks.length > 0
            ? `
          <details class="lore-disclosure" open>
          <summary style="color:var(--gold)">📚 Acquired Books &amp; Monographs (${ownedRegularBooks.length})</summary>
          <div class="item-grid" style="margin-bottom:14px">
            ${ownedRegularBooks
              .map((b) => {
                const rarity = getBookRarity(b.id, parseBaseDollar(b.dollarDisplay));
                const rMeta = BOOK_RARITY_META[rarity];
                return `
              <div class="item-card book-card-interactive" data-open-book="${esc(b.id)}" title="Click to open ${esc(b.title)}" style="border-color:${esc(rMeta.color)}88;border-left:3px solid ${esc(rMeta.color)}">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;flex-wrap:wrap">
                  <strong style="color:${esc(rMeta.color)};font-family:var(--font-serif)">📚 ${esc(b.title)}</strong>
                  <span class="book-rarity-badge" style="color:${esc(rMeta.color)};background:${esc(rMeta.bg)}">${esc(rMeta.label)}</span>
                </div>
                <div style="font-size:0.76rem;color:var(--text-muted);margin-top:2px">${esc(b.author)} | ${esc(b.topic)}</div>
                <div style="font-size:0.84rem;margin:6px 0">${esc(b.synopsis)}</div>
                <div style="font-size:0.82rem;color:#f2e4c8;font-style:italic;margin:4px 0">Dillon’s margin note: ${esc(b.dillonComment)}</div>
                <div class="book-card-open-hint">
                  <span>Click to open spread</span>
                  <button class="btn-secondary" style="font-size:0.72rem;padding:3px 9px" data-action="open-book-reader" data-book="${esc(b.id)}">📖 Read</button>
                </div>
              </div>
            `;
              })
              .join('')}
          </div>
          </details>
        `
            : ''
        }
      `;
    } else {
      const ownedBooksCount = this.store.state.ownedBookIds.length;
      const collectedCount = this.store.state.collectedCardIds.length;
      const readChalkCount = (this.store.state.readMarginaliaIds ?? []).length;
      const unlockedQuoteCount = Math.min(
        DILLON_BOOK_STASH_QUOTATIONS.length,
        1 + ownedBooksCount * 2 + Math.floor(collectedCount / 2)
      );
      const unlockedFootnoteCount = Math.min(
        CROWLEY_SCHOLARLY_FOOTNOTES.length,
        1 + ownedBooksCount + Math.floor((readChalkCount + collectedCount) / 2)
      );
      const archiveById = new Map(CROWLEY_PRIMARY_ARCHIVES.map((a) => [a.id, a]));
      bodyHtml = `
        <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;line-height:1.5">
          Passages: <strong style="color:var(--gold)">${unlockedQuoteCount}</strong> ·
          Scholarly Footnotes: <strong style="color:var(--gold)">${unlockedFootnoteCount}</strong>.
        </p>
        <details class="lore-disclosure" style="margin-bottom:10px">
          <summary>🏛️ Authoritative Primary Source Archives</summary>
          <div class="item-grid" style="margin-top:8px">
            ${CROWLEY_PRIMARY_ARCHIVES.map(
              (a) => `
              <div class="item-card">
                <a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-weight:600;text-decoration:none">${esc(a.name)} ↗</a>
                <div style="font-size:0.75rem;color:var(--text-muted);margin-top:3px">${esc(a.scope)}</div>
              </div>
            `
            ).join('')}
          </div>
        </details>
        <div style="font-size:0.84rem;color:var(--gold);margin:10px 0 6px;font-weight:600">📖 Dillon’s Pencilled Quotations (${unlockedQuoteCount})</div>
        <div class="item-grid" style="margin-bottom:14px">
          ${DILLON_BOOK_STASH_QUOTATIONS.slice(0, unlockedQuoteCount)
            .map((q) => {
              const arch = archiveById.get(q.archiveId);
              return `
                <div class="item-card" style="border-color:rgba(232,189,104,0.34)">
                  <div class="quote-block" style="font-size:0.92rem;margin:0 0 8px">
                    “${esc(q.quote)}”
                    <span class="quote-attr">${esc(q.workTitle)} (${esc(q.citation)})</span>
                  </div>
                  <div style="font-size:0.9rem;color:#f0e4c8;font-style:italic;margin-bottom:6px;line-height:1.54">Dillon’s margin note: ${esc(q.dillonMarginNote)}</div>
                  <details class="lore-disclosure">
                    <summary>▸ Footnote (${esc(arch?.shortName ?? q.archiveId)})</summary>
                    <div style="font-size:0.86rem;line-height:1.52;margin-top:4px">${esc(q.footnote)}</div>
                  </details>
                </div>
              `;
            })
            .join('')}
        </div>
        <details class="lore-disclosure">
          <summary>📑 Scholarly Footnotes &amp; Cross-References (${unlockedFootnoteCount} unlocked)</summary>
          <div class="item-grid" style="margin-top:8px">
            ${CROWLEY_SCHOLARLY_FOOTNOTES.slice(0, unlockedFootnoteCount)
              .map(
                (fn) => `
              <div class="item-card">
                <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                  <strong style="color:var(--gold);font-size:0.86rem">${esc(fn.title)}</strong>
                  <span class="hud-pill" style="font-size:0.74rem">${esc(fn.category)}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--gold-soft);margin-top:2px">${esc(fn.primarySource)}</div>
                <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;line-height:1.48">${esc(fn.note)}</div>
              </div>
            `
              )
              .join('')}
          </div>
          ${
            unlockedFootnoteCount < CROWLEY_SCHOLARLY_FOOTNOTES.length
              ? `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:8px;font-style:italic">Buy books, read chalk marginalia, and bind Arcana to uncover more footnotes as you explore.</div>`
              : ''
          }
        </details>
      `;
    }

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box fixed-tabbed-modal">
          <div class="modal-header">
            <div class="modal-title">🕯️ Relics, Provisions &amp; Book Collection</div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="tabs-row">
              <button class="tab-btn ${m.tab === 'books' ? 'active' : ''}" data-action="relics-tab" data-tab="books">📚 Book Collection (${totalBooksOwned})</button>
              <button class="tab-btn ${m.tab === 'relics' ? 'active' : ''}" data-action="relics-tab" data-tab="relics">🕯️ Relics &amp; Provisions (${owned.length})</button>
              <button class="tab-btn ${m.tab === 'notes' ? 'active' : ''}" data-action="relics-tab" data-tab="notes">📑 Passages &amp; Footnotes</button>
            </div>
            <div class="tab-panel-animated" data-tab-key="relics-${esc(m.tab)}">
              ${m.tab === 'books' && !this.openBookReaderId ? this.readingAside() : ''}
              ${bodyHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderDaytimeMundaneDialog(
    entityId: string,
    _nightName: string,
    cycle: number,
    selectedTopicIdx: number | null,
    isWanderer: boolean
  ): string {
    const name = getGenericDaytimeName(entityId);
    const conv = getDaytimeConversationForNpc(entityId, cycle);
    const catBadge: Record<string, { label: string; color: string }> = {
      work: { label: '💼 Work', color: '#8ab8f5' },
      business: { label: '📈 Business', color: '#7be396' },
      politics: { label: '🏛️ Politics', color: '#f5b864' },
      sports: { label: '🏒 Sports', color: '#ff8a8a' }
    };
    const meta = catBadge[conv.category] ?? { label: '☀️ Daytime', color: '#ffe085' };
    const chosen =
      typeof selectedTopicIdx === 'number' && conv.topics[selectedTopicIdx]
        ? conv.topics[selectedTopicIdx]
        : null;
    const prefix = isWanderer ? 'wanderer' : 'npc';
    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:#78bce8">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:#d6f0ff">☀️ ${esc(name)}</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">${esc(conv.daytimeTitle)} | <span style="color:${meta.color}">${meta.label}</span></div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${
              chosen
                ? `
              <div class="rpg-dialog-card" style="border-left-color:${meta.color}">
                <div class="rpg-speaker-name" style="color:${meta.color}"><span>${esc(name)}</span></div>
                <div class="rpg-dialog-line">“${esc(chosen.npcLine)}”</div>
              </div>
              <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
                <div class="rpg-speaker-name"><span>Dillon</span></div>
                <div class="rpg-dialog-line">“${esc(chosen.dillonReply)}”</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                <button class="btn-primary" data-action="${prefix}-daytime-next">💬 Chat About Something Else →</button>
                <button class="btn-secondary" data-action="${prefix}-daytime-back">← Other Topics</button>
                <button class="btn-secondary" data-action="close-modal">Have a Good Afternoon</button>
              </div>
            `
                : `
              <div class="rpg-dialog-card" style="border-left-color:${meta.color}">
                <div class="rpg-speaker-name" style="color:${meta.color}"><span>${esc(name)}</span></div>
                <div class="rpg-dialog-line">“${esc(conv.greeting)}”</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:7px;margin-top:10px">
                ${conv.topics
                  .map(
                    (t, idx) =>
                      `<button class="riddle-choice" style="margin-top:0" data-action="${prefix}-daytime-topic" data-tidx="${idx}">💬 ${esc(t.label)}</button>`
                  )
                  .join('')}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                <button class="btn-secondary" data-action="${prefix}-daytime-next">↻ Different Small Talk</button>
                <button class="btn-secondary" data-action="close-modal">Walk On</button>
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderNpcModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'npc' }>;
    const npc = this.store.npcMap.get(m.npcId) ?? getIndoorResidentById(m.npcId) ?? getSalonNpcById(m.npcId);
    if (!npc) return '';
    // After the Hard Ending (daytime modern Toronno), ALL NPCs switch to menial everyday work/business/politics/sports talk!
    if (this.store.state.phase === 'modern_toronto') {
      return this.renderDaytimeMundaneDialog(
        npc.id,
        npc.name,
        m.daytimeCycle ?? 0,
        m.daytimeTopicIdx ?? null,
        false
      );
    }
    const cards = this.store.getCardsForNpc(npc.id);
    const unownedNpcLexicon = getLexiconBooksForCharacter(npc.id).filter(
      (lb) => !this.store.state.ownedBookIds.includes(lb.id)
    );
    const npcLexiconButtonsHtml = unownedNpcLexicon
      .map((lb) => {
        const rMeta = BOOK_RARITY_META[getBookRarity(lb.id)];
        return `<button class="btn-secondary" style="font-size:0.86rem;padding:9px 14px;border-color:${esc(rMeta.color)}99;color:${esc(rMeta.color)}" data-action="claim-lexicon-book" data-book="${esc(lb.id)}">📖 Claim “${esc(lb.title)}” (${esc(rMeta.label)})</button>`;
      })
      .join('');
    const collected = this.store.getCollectedSet();
    const selectedCard = m.selectedQuestCardId ? this.store.cardMap.get(m.selectedQuestCardId) ?? null : null;
    const whisper =
      collected.size >= 2 || this.crowleyWhisperEncounters >= 6
        ? getOccasionalCrowleyWhisper(npc.id, this.crowleyWhisperEncounters)
        : null;
    const nextMajorDest = this.store.getCurrentMajorStepDestination();
    const lockedMajorCard = cards.find(
      (c) => c.kind === 'major' && !collected.has(c.id) && !this.store.isMajorUnlockedForQuest(c)
    );
    const buildMajorRedirectLine = (): string => {
      if (!nextMajorDest) {
        return 'Come back later, Dillon. The Path of Return has not yet turned toward this threshold.';
      }
      const variants = [
        `Not yet, Dillon. The Path ascends strictly from XXI to 0. Go find ${nextMajorDest.keeperName} at ${nextMajorDest.locationName} first, then return to me.`,
        `You are running ahead of the Lightning Flash. Come back later, once you have settled matters with ${nextMajorDest.keeperName} at ${nextMajorDest.locationName}.`,
        `My seal stays shut until the lower steps are walked. Right now your thread leads to ${nextMajorDest.keeperName} over at ${nextMajorDest.locationName}.`,
        `Patience, tailor. Come back later when the higher paths open. Your current step belongs to ${nextMajorDest.keeperName} at ${nextMajorDest.locationName}.`,
        `Do not skip rungs on the ladder from Malkuth. Seek out ${nextMajorDest.keeperName} at ${nextMajorDest.locationName} first.`,
        `I cannot hand this card out early. Go speak with ${nextMajorDest.keeperName} in ${nextMajorDest.locationName}, and come back when your step climbs here.`,
        `Come back later, Dillon. Someone else is waiting for you right now: ${nextMajorDest.keeperName} at ${nextMajorDest.locationName}.`,
        `One path at a time, XXI down to 0. Head to ${nextMajorDest.locationName} and talk to ${nextMajorDest.keeperName} before troubling me again.`
      ];
      let h = (nextMajorDest.stepNumber * 31) >>> 0;
      for (let i = 0; i < npc.id.length; i++) h = (h * 33 + npc.id.charCodeAt(i)) >>> 0;
      return variants[h % variants.length];
    };

    // 8 subtle hints about the hidden Tree of Life beneath Queen's Pentacle Park (shown occasionally before awakening)
    const TREE_OF_LIFE_DIALOG_HINTS = [
      'Strange thing about Queen’s Pentacle Park tonight: the ground in the middle feels warm through your boots, as if huge roots are waiting to break through.',
      'Someone told me an old diagram of ten glowing spheres sleeps right under the lawn at Queen’s Pentacle Park. Nobody has seen it rise yet.',
      'Have you noticed how all the compasses in Toronno twitch slightly toward Queen’s Pentacle Park? Like a hidden tree is pulling iron from below.',
      'The crows keep circling over Queen’s Pentacle Park even though there is nothing tall standing in the centre yet. They know something is coming up.',
      'A groundsman swore he heard sap humming beneath the cobblestones of Queen’s Pentacle Park at 3:33 AM. Ten distinct notes, rising from bottom to top.',
      'People keep asking why the middle of Queen’s Pentacle Park is completely bare. Give it twenty-two steps on the Path and see if it stays bare.',
      'If you ever finish climbing from XXI to 0, walk straight to Queen’s Pentacle Park. That empty circle in the grass was left open on purpose.',
      'Old maps of Toronno mark ten brass rings buried in Queen’s Pentacle Park, linked by twenty-two copper wires. Nothing grows there until the deck wakes it.'
    ];
    let treeHintLine = '';
    if (!this.store.state.treeAwakenedSeen && !whisper) {
      let h = (this.crowleyWhisperEncounters * 17) >>> 0;
      for (let i = 0; i < npc.id.length; i++) h = (h * 31 + npc.id.charCodeAt(i)) >>> 0;
      if (h % 4 === 0) {
        treeHintLine = TREE_OF_LIFE_DIALOG_HINTS[h % TREE_OF_LIFE_DIALOG_HINTS.length];
      }
    }

    // Step 1: Calm Greeting ONLY (step-by-step 1–2 short sentences per beat, never a wall of text!)
    let stageHtml = '';
    if (m.whisperStep === 1 && whisper) {
      stageHtml = `
        <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
          <div class="rpg-speaker-name"><span>Dillon</span></div>
          <div class="rpg-dialog-line">“${esc(whisper.dillonProbeLine)}”</div>
        </div>
        <div class="rpg-dialog-card" style="border-left-color:${esc(npc.accentColor)}">
          <div class="rpg-speaker-name" style="color:${esc(npc.accentColor)}"><span>${esc(npc.name)} (looking away)</span></div>
          <div class="rpg-dialog-line">“${esc(whisper.npcBrushOff)}”</div>
        </div>
        <div class="rpg-dialog-card" style="border-left-color:#8a7f9e">
          <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (quietly)</span></div>
          <div class="rpg-dialog-line quiet">${esc(whisper.dillonAfterthought)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
          <button class="btn-secondary" data-action="npc-whisper-clear">← Back</button>
          <button class="btn-secondary" data-action="close-modal">Leave</button>
        </div>
      `;
    } else if (m.stage === 'greeting') {
      const rawBeats = splitIntoCalmBeats(npc.greeting, 160);
      if(m.memory) rawBeats.unshift(m.memory);
      const greetingBeats: { text: string; isWhisper?: boolean; isAside?: boolean }[] = rawBeats.map((text) => ({ text }));
      if (whisper) {
        greetingBeats.push({ text: whisper.hesitantSlip, isWhisper: true });
      } else if (treeHintLine) {
        greetingBeats.push({ text: treeHintLine, isAside: true });
      }
      const beatIdx = Math.max(0, Math.min(greetingBeats.length - 1, m.beatStep ?? 0));
      const curBeat = greetingBeats[beatIdx];
      const hasMoreGreeting = beatIdx < greetingBeats.length - 1;
      const cardCls = curBeat.isWhisper ? 'rpg-dialog-card rpg-whisper-card' : 'rpg-dialog-card';
      const speakerPrefix = curBeat.isWhisper
        ? `${esc(npc.name)} (mutters hesitantly)`
        : curBeat.isAside
          ? `${esc(npc.name)} (quiet aside)`
          : esc(npc.name);
      const borderCol = curBeat.isWhisper ? 'rgba(232,189,104,0.85)' : curBeat.isAside ? 'rgba(124,230,164,0.72)' : esc(npc.accentColor);
      const speakerCol = curBeat.isWhisper ? '#ffd882' : curBeat.isAside ? '#8cebb0' : esc(npc.accentColor);
      const npcExtraBtns: string[] = [];
      if (npcLexiconButtonsHtml) npcExtraBtns.push(npcLexiconButtonsHtml);
      if (!hasMoreGreeting && whisper) {
        this.offerConversationAside('whisper');
        npcExtraBtns.push(
          `<button class="btn-secondary" style="font-size:0.84rem;padding:8px 13px;border-color:rgba(232,189,104,0.5);color:#f3dca8" data-action="npc-whisper-probe">… ${esc(whisper.dillonProbeLabel)}</button>`
        );
      }
      const npcRelBtns = this.getRelationTriggerButtons(npc.id);
      const npcSubmenuHtml = this.renderDialogSubmenuHtml(
        [
          { label: 'Asides & Volumes', buttonsHtml: npcExtraBtns.join(''), count: npcExtraBtns.length },
          { label: 'Did You Know About…', buttonsHtml: npcRelBtns.html, count: npcRelBtns.count }
        ],
        'More Options'
      );
      stageHtml = `
        <div class="${cardCls}" style="border-left-color:${borderCol}">
          <div class="rpg-speaker-name" style="color:${speakerCol}"><span>${speakerPrefix}</span>${greetingBeats.length > 1 ? `<span style="font-size:0.78rem;opacity:0.75">${beatIdx + 1} / ${greetingBeats.length}</span>` : ''}</div>
          <div class="rpg-dialog-line">“${esc(curBeat.text)}”</div>
          ${greetingBeats.length > 1 ? `<span hidden style="display:none" aria-hidden="true">“${esc(npc.greeting)}”</span>` : ''}
        </div>
        <div class="dialog-action-deck">
          <div class="dialog-actions-primary">
            ${hasMoreGreeting ? `<button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="npc-beat-next">Continue →</button>` : ''}
            ${cards.length > 0 ? `<button class="${hasMoreGreeting ? 'btn-secondary' : 'btn-primary'}" style="font-size:0.9rem;padding:9px 18px" data-action="npc-stage" data-stage="cards">🃏 Ask about the Arcana</button>` : ''}
            <button class="${!hasMoreGreeting && cards.length === 0 ? 'btn-primary' : 'btn-secondary'}" style="font-size:0.9rem;padding:9px 18px" data-action="npc-stage" data-stage="talk">💬 Conversation topics</button>
            <button class="btn-secondary dialog-leave-btn" style="font-size:0.88rem;padding:9px 16px" data-action="close-modal">Leave</button>
          </div>
          ${npcSubmenuHtml}
        </div>
      `;
    } else if (m.stage === 'talk') {
      const exchanges = this.getNpcExchanges(npc.id);
      const fallback = INTERRUPTED_EXPLANATIONS[npc.id];
      const exIdx = (m.exchangeIdx ?? 0) % Math.max(1, exchanges.length);
      const curEx = exchanges[exIdx];
      const dillonLine = curEx?.dillonSpeech ?? fallback?.dillonStart ?? '';
      const interruptLine = curEx?.npcInterrupt ?? fallback?.npcInterrupt ?? '';
      const quietNote = curEx?.dillonQuietNote ?? fallback?.dillonAfterthought ?? '';
      const step = m.interruptStep ?? 0;

      if (m.interruptedShown && dillonLine) {
        // True back-and-forth click-to-advance RPG dialog (1 speaker at a time, large font!)
        let beatCard = '';
        if (step === 0) {
          beatCard = `
            <div class="rpg-dialog-card" style="border-left-color:#e8bd68">
              <div class="rpg-speaker-name"><span>Dillon</span><span style="font-size:0.78rem;opacity:0.75">1 / 3</span></div>
              <div class="rpg-dialog-line">“${esc(dillonLine)}”</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <button class="btn-secondary" data-action="npc-stage" data-stage="greeting">← Back</button>
              <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="npc-interrupt-next">Continue →</button>
            </div>
          `;
        } else if (step === 1) {
          beatCard = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(npc.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(npc.accentColor)}"><span>${esc(npc.name)} (Interrupting)</span><span style="font-size:0.78rem;opacity:0.75">2 / 3</span></div>
              <div class="rpg-dialog-line">“${esc(interruptLine)}”</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <button class="btn-secondary" data-action="npc-stage" data-stage="greeting">← Back</button>
              <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="npc-interrupt-next">Continue →</button>
            </div>
          `;
        } else {
          beatCard = `
            <div class="rpg-dialog-card" style="border-left-color:#c9a35d">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (quietly)</span><span style="font-size:0.78rem;opacity:0.75">3 / 3</span></div>
              <div class="rpg-dialog-line quiet">Dillon, quietly: ${esc(quietNote)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-primary" style="font-size:0.88rem;padding:8px 16px" data-action="npc-interrupt">💡 Try Explaining Another Connection</button>
              <button class="btn-secondary" data-action="npc-interrupt-back">← Back to Topics</button>
              <button class="btn-secondary" data-action="close-modal">Leave</button>
            </div>
          `;
        }
        stageHtml = beatCard;
      } else {
        const replyText = m.activeTopicReply ?? 'What would you like to ask me?';
        const replyBeats = splitIntoCalmBeats(replyText, 165);
        const beatIdx = Math.max(0, Math.min(replyBeats.length - 1, m.beatStep ?? 0));
        const hasMoreReply = beatIdx < replyBeats.length - 1;
        stageHtml = `
          <button class="btn-secondary" style="margin-bottom:10px;font-size:0.82rem" data-action="npc-stage" data-stage="greeting">← Back</button>
          <div class="rpg-dialog-card" style="border-left-color:${esc(npc.accentColor)}">
            <div class="rpg-speaker-name" style="color:${esc(npc.accentColor)}"><span>${esc(npc.name)}</span>${replyBeats.length > 1 ? `<span style="font-size:0.78rem;opacity:0.75">${beatIdx + 1} / ${replyBeats.length}</span>` : ''}</div>
            <div class="rpg-dialog-line">“${esc(replyBeats[beatIdx])}”</div>
            ${replyBeats.length > 1 ? `<span hidden style="display:none" aria-hidden="true">“${esc(replyText)}”</span>` : ''}
            ${
              hasMoreReply
                ? `<div style="margin-top:12px"><button class="btn-primary" style="font-size:0.88rem;padding:8px 18px" data-action="npc-beat-next">Continue →</button></div>`
                : m.activeTopicQuote
                  ? `<details class="lore-disclosure" style="margin-top:10px"><summary>📜 Citation (${esc(m.activeTopicQuote.author)})</summary><div style="font-size:0.88rem;line-height:1.52;margin-top:6px">“${esc(m.activeTopicQuote.text)}” — <em>${esc(m.activeTopicQuote.source)}</em></div></details>`
                  : ''
            }
          </div>
          <div class="dialog-action-deck">
            <div class="dialog-action-group">
              <div class="dialog-action-group-label">Conversation topics</div>
              <div class="dialog-action-row">
              ${npc.dialogueTopics
                .map(
                  (t) =>
                    `<button class="btn-secondary" data-action="npc-topic" data-topic="${esc(t.id)}">💬 ${esc(t.label)}${this.getSelectedTopics(npc.id).has('topic:' + t.id) ? ' ✓' : ''}</button>`
                )
                .join('')}
              ${dillonLine ? '<button class="btn-secondary" data-action="npc-interrupt">💡 Share an Insight about Crowley</button>' : ''}
              </div>
            </div>
            ${npcLexiconButtonsHtml ? `<div class="dialog-action-row">${npcLexiconButtonsHtml}</div>` : ''}
          </div>
        `;
      }
    } else if (m.stage === 'cards') {
      let previewHtml = '';
      if (selectedCard) {
        const isDone = collected.has(selectedCard.id);
        const req = this.store.checkRitualRequirements(selectedCard.id);
        previewHtml = `
          <div class="ritual-box" style="margin-top:12px">
            <div style="font-family:var(--font-serif);color:var(--gold);font-size:1rem">
              ${esc(selectedCard.romanOrRank)}: ${esc(selectedCard.title)}
            </div>
            <p style="font-size:0.86rem;line-height:1.55;margin:8px 0">${esc(selectedCard.quest.summary)}</p>
            ${
              isDone
                ? `<div style="color:#69d494;font-size:0.85rem">✦ Bound in your Grimoire. <em>${esc(selectedCard.personalInsight)}</em></div>`
                : req.blockedByMajorOrder
                  ? `<div style="color:#ffdfad;font-size:1.02rem;line-height:1.56;margin-top:6px">
                       🔒 “${esc(buildMajorRedirectLine())}”
                     </div>
                     ${
                       nextMajorDest
                         ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                              <button class="btn-primary" style="font-size:0.84rem;padding:7px 14px" data-action="track-card" data-card="${esc(nextMajorDest.card.id)}">🧭 Track ${esc(nextMajorDest.keeperName)} (${esc(nextMajorDest.locationName)})</button>
                            </div>`
                         : ''
                     }`
                  : `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                      <button class="btn-primary" style="font-size:0.84rem;padding:7px 16px" data-action="npc-stage" data-stage="ritual">✦ Begin Ritual</button>
                      <button class="btn-secondary" style="font-size:0.78rem" data-action="ask-coalbucket-card" data-card="${esc(selectedCard.id)}">💬 Message Coalbucket</button>
                    </div>`
            }
          </div>
        `;
      }
      stageHtml = `
        <button class="btn-secondary" style="margin-bottom:10px;font-size:0.76rem" data-action="npc-stage" data-stage="greeting">← Back</button>
        <div style="font-family:var(--font-serif);color:var(--gold);font-size:0.95rem;margin-bottom:8px">
          Select a card guarded by ${esc(npc.name)} (${cards.filter((c) => collected.has(c.id)).length}/${cards.length})
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${cards
            .map((c) => {
              const done = collected.has(c.id);
              const active = m.selectedQuestCardId === c.id;
              return `<button class="tab-btn ${active ? 'active' : ''}" data-action="npc-select-quest" data-card="${esc(c.id)}">
                ${done ? '✓' : c.kind === 'major' ? '✦' : '◈'} ${esc(c.romanOrRank)} ${esc(c.title)}
              </button>`;
            })
            .join('')}
        </div>
        ${previewHtml}
      `;
    } else if (m.stage === 'ritual' && selectedCard) {
      const req = this.store.checkRitualRequirements(selectedCard.id);
      const aspects = this.store.getPlayerAspects();
      const ritualTab = m.ritualTab ?? 'riddle';
      const clueStep = Math.max(0, Math.min(2, m.clueStep ?? 0));
      const clueAspectHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
          ${(Object.entries(selectedCard.quest.requiredAspects) as [OccultAspect, number][])
            .map(([asp, need]) => {
              const have = aspects[asp] ?? 0;
              const met = have >= need;
              return `<span class="aspect-chip" style="border-color:${met ? '#4fa876' : '#d94352'}">${ASPECT_META[asp].glyph} ${ASPECT_META[asp].name.split(' ')[0]}: <strong>${have}/${need}</strong> ${met ? '✓' : '✗'}</span>`;
            })
            .join('')}
          ${
            selectedCard.quest.chickenCost
              ? `<span class="aspect-chip" style="border-color:${this.store.state.chickenCount >= selectedCard.quest.chickenCost ? '#4fa876' : '#d94352'}">🍗 Poultry: <strong>${this.store.state.chickenCount}/${selectedCard.quest.chickenCost}</strong></span>`
              : ''
          }
        </div>
      `;
      let activeClueHtml = '';
      if (clueStep === 0) {
        activeClueHtml = `<div style="font-size:0.9rem;color:var(--text-main);line-height:1.58;margin-bottom:10px">${esc(selectedCard.quest.ritualPrompt)}</div>`;
      } else if (clueStep === 1) {
        activeClueHtml = `<div style="font-size:0.9rem;color:#e7dcc8;line-height:1.58;margin-bottom:10px">${esc(selectedCard.quest.summary)}</div>`;
      } else {
        activeClueHtml = clueAspectHtml;
      }
      stageHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <button class="btn-secondary" style="font-size:0.76rem" data-action="npc-stage" data-stage="cards">← Back to Cards</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="tab-btn ${ritualTab === 'riddle' ? 'active' : ''}" style="font-size:0.8rem;padding:5px 11px" data-action="npc-ritual-tab" data-tab="riddle">🧩 Crowley Lore Check</button>
            <button class="tab-btn ${ritualTab === 'clues' ? 'active' : ''}" style="font-size:0.8rem;padding:5px 11px" data-action="npc-ritual-tab" data-tab="clues">📖 Notes &amp; Hint</button>
            <button class="btn-secondary" style="font-size:0.8rem;padding:5px 11px;border-color:rgba(232,189,104,0.55);color:#ffe4a8" data-action="open-thelemapedia">📚 Look up in Thelemapedia</button>
          </div>
        </div>
        <div class="ritual-box" style="margin-top:0">
          <div style="font-family:var(--font-serif);color:var(--gold);font-size:1rem;margin-bottom:8px">
            ${esc(selectedCard.quest.ritualName)}
          </div>
          ${
            ritualTab === 'clues'
              ? `
            <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:6px">Hint ${clueStep + 1} of 3</div>
            ${activeClueHtml}
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${
                clueStep < 2
                  ? `<button class="btn-primary" style="font-size:0.8rem;padding:6px 14px" data-action="npc-clue-next">Reveal next hint →</button>`
                  : `<button class="btn-secondary" style="font-size:0.78rem" data-action="npc-clue-reset">↺ First Hint</button>`
              }
              <button class="btn-secondary" style="font-size:0.78rem" data-action="ask-coalbucket-card" data-card="${esc(selectedCard.id)}">💬 Message Coalbucket for a Hint</button>
              <button class="btn-secondary" style="font-size:0.78rem;padding:6px 12px" data-action="npc-ritual-tab" data-tab="riddle">Return to Riddle →</button>
            </div>
          `
              : `
            ${
              !req.ready
                ? `
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
                    ${(Object.entries(selectedCard.quest.requiredAspects) as [OccultAspect, number][])
                      .map(([asp, need]) => {
                        const have = aspects[asp] ?? 0;
                        const met = have >= need;
                        return `<span class="aspect-chip" style="border-color:${met ? '#4fa876' : '#d94352'}">${ASPECT_META[asp].glyph} ${ASPECT_META[asp].name.split(' ')[0]}: <strong>${have}/${need}</strong> ${met ? '✓' : '✗'}</span>`;
                      })
                      .join('')}
                    ${
                      selectedCard.quest.chickenCost && selectedCard.quest.chickenCost > 0
                        ? `<span class="aspect-chip" style="border-color:${this.store.state.chickenCount >= selectedCard.quest.chickenCost ? '#4fa876' : '#d94352'}">🍗 Poultry: <strong>${this.store.state.chickenCount}/${selectedCard.quest.chickenCost}</strong> ${this.store.state.chickenCount >= selectedCard.quest.chickenCost ? '✓' : '✗'}</span>`
                        : ''
                    }
                  </div>
                  <div style="color:#f08080;font-size:0.84rem">Gather more relics or poultry across Toronno to meet the requirements above.</div>
                `
                : `
                  <div style="font-family:var(--font-serif);color:#ffe4a8;font-size:0.95rem;margin-bottom:8px">${esc(selectedCard.quest.riddleQuestion)}</div>
                  ${selectedCard.quest.riddleChoices
                    .map(
                      (ch, idx) =>
                        `<button class="riddle-choice" data-action="attempt-ritual" data-card="${esc(selectedCard.id)}" data-idx="${idx}">${esc(ch.label)}</button>`
                    )
                    .join('')}
                `
            }
          `
          }
          ${m.ritualFeedback ? `<div style="margin-top:9px;padding:8px 10px;background:rgba(217,67,82,0.16);border-left:3px solid var(--crimson);font-size:0.84rem">${esc(m.ritualFeedback)}</div>` : ''}
        </div>
      `;
    }

    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box">
          <div class="modal-header">
            <div>
              <div class="modal-title">${esc(npc.name)}</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">${esc(npc.title)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">${stageHtml}</div>
        </div>
      </div>
    `;
  }

  private renderAltarModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'altar' }>;
    const b = getBuildingById(m.buildingId);
    if (!b) return '';
    const doneMiracle = this.store.state.miraclesPerformed.includes(b.id);
    const unownedPlaceLexicon = getLexiconBooksForPlace(b.id).filter(
      (lb) => !this.store.state.ownedBookIds.includes(lb.id)
    );
    const placeLexiconHtml = unownedPlaceLexicon
      .map((lb) => {
        const rMeta = BOOK_RARITY_META[getBookRarity(lb.id)];
        return `
          <div class="item-card" style="border-left:4px solid ${esc(rMeta.color)};margin:12px 0">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
              <strong style="color:${esc(rMeta.color)};font-family:var(--font-serif)">📚 Shelved Volume Found: “${esc(lb.title)}”</strong>
              <span class="book-rarity-badge" style="color:${esc(rMeta.color)};background:${esc(rMeta.bg)}">${esc(rMeta.label)}</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px">${esc(lb.author)} · ${esc(lb.topic)}</div>
            <div style="font-size:0.86rem;line-height:1.5;margin-bottom:8px">${esc(lb.introText)}</div>
            <button class="btn-primary" style="font-size:0.84rem;padding:7px 14px;border-color:${esc(rMeta.color)}" data-action="claim-lexicon-book" data-book="${esc(lb.id)}">📖 Take Volume into Book Stash</button>
          </div>
        `;
      })
      .join('');
    const ownedInv = new Set(Object.keys(this.store.state.inventory).filter((k) => (this.store.state.inventory[k] ?? 0) > 0));
    const shopStock = b.isShop ? this.pickProgressiveStock(this.store.getShopItems(), `altar_${b.id}`, ownedInv) : null;
    const plaque = BUILDING_PLAQUES[b.id];
    const inscription = plaque?.carvedInscription ?? CITY_INSCRIPTIONS[b.name.length % CITY_INSCRIPTIONS.length];
    const noteStep = Math.max(0, Math.min(2, m.noteStep ?? 0));

    let noteCardHtml = '';
    if (noteStep === 0) {
      noteCardHtml = `
        <div class="rpg-dialog-card" style="border-left-color:var(--gold);margin-bottom:10px;min-height:112px">
          <div class="rpg-speaker-name"><span>Sanctuary Note</span><span style="font-size:0.76rem;opacity:0.75">1 / 3</span></div>
          <div class="rpg-dialog-line" style="font-size:0.96rem">${esc(plaque?.architecturalDetail ?? b.purpose)}</div>
        </div>
      `;
    } else if (noteStep === 1) {
      noteCardHtml = `
        <div class="rpg-dialog-card" style="border-left-color:var(--gold);margin-bottom:10px;min-height:112px">
          <div class="rpg-speaker-name"><span>Carved Into the Stone</span><span style="font-size:0.76rem;opacity:0.75">2 / 3</span></div>
          <div class="rpg-dialog-line" style="font-size:0.96rem;font-style:italic">“${esc(inscription)}”</div>
          ${plaque?.dillonNote ? `<div class="dillon-followup-thought" style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,215,140,0.16);font-size:0.88rem;color:var(--text-muted)">Dillon: ${esc(plaque.dillonNote)}</div>` : ''}
        </div>
      `;
    } else {
      noteCardHtml = `
        <div class="quote-block" style="margin-top:0;margin-bottom:10px;min-height:112px">
          <div style="font-size:0.72rem;color:var(--text-muted);font-style:normal;margin-bottom:4px">Reading 3 / 3</div>
          “${esc(b.ambientQuote.text)}”
          <span class="quote-attr">— ${esc(b.ambientQuote.author)}, <em>${esc(b.ambientQuote.source)}</em></span>
        </div>
      `;
    }

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="max-width:680px">
          <div class="modal-header">
            <div class="modal-title">🕯️ ${esc(b.name)}</div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${noteCardHtml}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
              ${
                noteStep < 2
                  ? `<button class="btn-secondary" style="font-size:0.8rem;padding:6px 12px" data-action="altar-note-next">Continue →</button>`
                  : `<button class="btn-secondary" style="font-size:0.8rem;padding:6px 12px" data-action="altar-note-reset">↺ Read Again</button>`
              }
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
              <button class="btn-primary" style="font-size:0.85rem;padding:8px 16px" data-action="perform-miracle" data-building="${esc(b.id)}" ${doneMiracle ? 'disabled' : ''}>
                ${doneMiracle ? '✦ Alignment Completed' : '🧲 Perform Mesmeric Alignment'}
              </button>
              ${
                b.id === 'sweatshop'
                  ? `<button class="btn-secondary" data-action="clock-sweatshop">🧵 Watch Coworkers Sew (+1 Poultry)</button>`
                  : ''
              }
            </div>

            ${m.feedback ? `<div class="disbar-msg coalbucket"><div class="disbar-text">${esc(m.feedback)}</div></div>` : ''}
            ${placeLexiconHtml}

            ${
              shopStock
                ? `
              <h3 style="font-family:var(--font-serif);color:var(--gold);margin:14px 0 8px">Tonight’s Counter (${shopStock.shown.length} of ${shopStock.totalCount} curios | Poultry: 🍗 ${this.store.state.chickenCount})</h3>
              <div class="item-grid">
                ${shopStock.shown
                  .map((item) => {
                    const owned = this.store.state.inventory[item.id] ?? 0;
                    const price = item.chickenPrice ?? 1;
                    return `
                      <div class="item-card">
                        <strong style="color:${esc(this.ensureReadableTextHex(item.color))};font-family:var(--font-serif)">${esc(item.iconSymbol)} ${esc(item.name)}</strong>
                        <div style="font-size:0.78rem;color:var(--text-muted);margin:4px 0">${esc(item.description)}</div>
                        <button class="btn-secondary" style="width:100%;margin-top:6px" data-action="buy-item" data-item="${esc(item.id)}" ${owned > 0 ? 'disabled' : ''}>
                          ${owned > 0 ? '✓ Owned' : `Barter (🍗 ${price})`}
                        </button>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
                : ''
            }
            ${this.renderPlaceMicroDetailsSection(b.id)}
          </div>
        </div>
      </div>
    `;
  }

  private renderPlaceMicroDetailsSection(placeId: string): string {
    const details = getDowntownDetailsForPlace(placeId);
    if (details.length === 0) return '';
    return `
      <div style="margin-top:14px;padding-top:10px;border-top:1px solid rgba(232,189,104,0.22)">
        <div style="font-size:0.76rem;letter-spacing:0.06em;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px">🔍 Look Closer Around Here</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${details
            .map(
              (d) =>
                `<button class="btn-secondary" style="font-size:0.78rem;padding:6px 10px" data-action="inspect-place-detail" data-place="${esc(placeId)}" data-detail="${esc(d.id)}">🕯️ ${esc(d.buttonLabel)}</button>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private renderBookstoreModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'bookstore' }>;
    const allStores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
    const bs = allStores.find((b) => b.id === m.bookstoreId) ?? allStores[0];
    const charMeta = BOOKSTORE_CHARACTERS[bs.id];
    const allBooks = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS, ...getBookstoreLexiconBooks()];
    const owned = new Set(this.store.state.ownedBookIds);
    const storeLexiconUnowned = getLexiconBooksForBookstore(bs.id).filter((b) => !owned.has(b.id));
    const storeLexiconIds = new Set(storeLexiconUnowned.map((b) => b.id));
    const regularPool = allBooks.filter((b) => !storeLexiconIds.has(b.id));
    const basePick = this.pickProgressiveStock(regularPool, bs.id, owned, true);
    const fullPick = this.pickProgressiveStock(allBooks, bs.id, owned, true);
    const targetLimit = fullPick.shown.length;
    const lexSlots =
      storeLexiconUnowned.length > 0 && targetLimit > 0
        ? Math.min(storeLexiconUnowned.length, Math.max(1, targetLimit - 1))
        : 0;
    const regSlots = Math.max(0, targetLimit - lexSlots);
    const shown = [
      ...basePick.shown.slice(0, regSlots),
      ...storeLexiconUnowned.slice(0, lexSlots)
    ];
    const totalCount = allBooks.length;
    const unownedCount = fullPick.unownedCount;
    const econProgress = this.getEconomyProgress();
    const econTier = getEconomyTier(econProgress);
    const econTierLabel = getEconomyTierLabel(econProgress);
    const activeTab = m.tab ?? 'books';
    const shopStep = m.shopStep ?? 0;
    const lorePool = shown.length > 0 ? shown : allBooks;
    const loreIdx = (m.loreIdx ?? 0) % Math.max(1, lorePool.length);
    const blueprint = DILLON_BOOKSTORE_BLUEPRINTS[this.sighCounter % DILLON_BOOKSTORE_BLUEPRINTS.length];

    let tabBody = '';
    if (activeTab === 'books') {
      const totalStamps = this.store.state.ownedBookIds.length + this.store.state.ownedProduceIds.length;
      const multiplierTag = `${econTier.multiplier.toFixed(2)}x`;
      tabBody = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:2px 0 8px">
          <span style="font-size:0.88rem;color:var(--gold)">
            Buy a book to read it in Relics → Books.
          </span>
          <span class="hud-pill" style="border-color:${esc(econTier.accentColor)};color:${esc(econTier.accentColor)}" title="${esc(econTier.description)}">
            🏷️ ${esc(econTierLabel)} (${multiplierTag})
          </span>
        </div>
        <details class="lore-disclosure"><summary>Stamp card · ${totalStamps} purchases</summary>${renderNightStampCardHtml(totalStamps, true)}</details>
        ${
          unownedCount === 0
            ? `
          <div class="item-card" style="border-color:#ffcf80;padding:18px 16px;text-align:center;margin-top:8px">
            <strong style="color:#ffcf80;font-family:var(--font-serif);font-size:1.1rem">📚 You own every volume in Toronno's midnight print runs!</strong>
            <div style="font-size:0.9rem;color:var(--text-main);margin-top:8px;line-height:1.55">
              Every shelf in the city is bare because your apartment stacks hold the entire occult canon. Open your Grimoire Stash any time to re-read your library.
            </div>
          </div>
        `
            : `
        <div class="item-grid">
          ${shown
            .map((book, bIdx) => {
              const price = getDynamicBookPrice(book.dollarDisplay, book.chickenPrice, econProgress);
              const rarity = getBookRarity(book.id, parseBaseDollar(book.dollarDisplay) || bIdx);
              const rMeta = BOOK_RARITY_META[rarity];
              const cash = this.store.state.dollars >= price.dollarCost;
              const barter = this.store.state.chickenCount >= price.chickenCost;
              return `
              <div class="item-card" style="border-left:3px solid ${esc(rMeta.color)}">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;flex-wrap:wrap">
                  <strong style="color:${esc(rMeta.color)};font-family:var(--font-serif);font-size:1.02rem">${esc(book.title)}</strong>
                  <span class="book-rarity-badge" style="color:${esc(rMeta.color)};background:${esc(rMeta.bg)}">${esc(rMeta.label)}</span>
                </div>
                <div style="font-size:0.84rem;color:var(--text-muted);margin:3px 0 8px">${esc(book.author)}</div>
                <details class="lore-disclosure" style="margin-bottom:8px">
                  <summary>📖 Synopsis &amp; Excerpt</summary>
                  <div style="font-size:0.86rem;line-height:1.5;margin-top:6px">${esc(book.synopsis)}</div>
                  <div class="quote-block" style="font-size:0.84rem;margin:6px 0 0">“${esc(book.quote.text)}”<span class="quote-attr">— ${esc(book.quote.author)}</span></div>
                </details>
                <button class="btn-primary" data-action="buy-book" data-book="${esc(book.id)}"
                  data-mode="${cash ? 'cash' : 'barter'}" ${cash || barter ? '' : 'disabled'}>
                  ${cash ? `Buy · ${esc(price.dollarDisplay)}` : barter ? `Trade · 🍗 ${price.chickenCost}` : `Need ${esc(price.dollarDisplay)} or 🍗 ${price.chickenCost}`}
                </button>
              </div>
            `;
            })
            .join('')}
        </div>
        ${
          shown.length < unownedCount
            ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:10px;text-align:center;font-style:italic">More unbought editions rotate onto the shelves as the night deepens…</div>`
            : ''
        }
        `
        }
      `;
    } else if (activeTab === 'shopkeeper') {
      // Present ONE calm moment at a time (step 0: greeting -> step 1: Dillon's sigh -> step 2: bookstore dream)
      const totalSteps = 3;
      const clampedStep = Math.max(0, Math.min(totalSteps - 1, shopStep));
      let stepCard = '';
      if (clampedStep === 0) {
        stepCard = charMeta
          ? `
            <div class="rpg-dialog-card" style="border-left-color:#ffbe6b;margin-bottom:10px">
              <div class="rpg-speaker-name"><span>${esc(charMeta.ownerName)}</span><span style="font-size:0.74rem;opacity:0.82">${esc(charMeta.ownerTitle)}</span></div>
              <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px">${esc(charMeta.shopkeeper)}</div>
              <div class="rpg-dialog-line" style="font-family:var(--font-serif);font-size:1.05rem;line-height:1.6">“${esc(charMeta.greeting)}”</div>
              <div style="font-size:0.84rem;color:var(--text-muted);margin-top:10px;font-style:italic">${esc(charMeta.scent)}</div>
            </div>
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#9fc9ff;background:rgba(20,30,48,0.52)">
              <div class="rpg-speaker-name"><span>Dillon (quietly to himself)</span></div>
              <div class="rpg-dialog-line" style="font-size:0.94rem;font-style:italic;color:#dbe9ff">“${esc(charMeta.dillonVow)}”</div>
            </div>
          `
          : `<div class="rpg-dialog-card"><div class="rpg-dialog-line" style="font-size:1rem">Warm dust, brass lamps, and quiet shelves welcome you in from the wet street.</div></div>`;
      } else if (clampedStep === 1) {
        stepCard = `
          <div class="rpg-dialog-card" style="border-left-color:#ffbe6b;background:rgba(255,190,107,0.08)">
            <div class="rpg-speaker-name"><span>Dillon pauses by the candlelit table</span></div>
            <div class="rpg-dialog-line" style="font-family:var(--font-serif);font-size:1.02rem;line-height:1.62">“${esc(m.sighLine)}”</div>
          </div>
        `;
      } else {
        stepCard = `
          <div class="rpg-dialog-card" style="border-left-color:#ffcf80">
            <div class="rpg-speaker-name"><span>📖 Dillon’s Own Bookstore Plan</span><span style="font-size:0.76rem;opacity:0.8">${esc(blueprint.sectionName)}</span></div>
            <div class="rpg-dialog-line" style="font-size:0.95rem;line-height:1.6;color:var(--text-main)">${esc(blueprint.dillonDream)}</div>
          </div>
        `;
      }
      tabBody = `
        <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px">Moment ${clampedStep + 1} of ${totalSteps}</div>
        ${stepCard}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px">
          ${clampedStep > 0 ? `<button class="btn-secondary" data-action="bookstore-shop-step" data-step="${clampedStep - 1}">← Previous</button>` : '<span></span>'}
          ${clampedStep < totalSteps - 1 ? `<button class="btn-primary" style="font-size:0.86rem;padding:8px 18px" data-action="bookstore-shop-step" data-step="${clampedStep + 1}">Continue →</button>` : `<button class="btn-secondary" data-action="bookstore-shop-step" data-step="0">↺ Back to Greeting</button>`}
        </div>
      `;
    } else if (activeTab === 'lore') {
      const book = lorePool[loreIdx];
      tabBody = book
        ? `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span style="font-size:0.84rem;color:var(--text-muted)">Curated Volume</span>
            <span style="font-size:0.84rem;color:var(--gold-soft)">${esc(book.topic)}</span>
          </div>
          <div class="item-card" style="padding:14px 16px">
            <strong style="color:#ffcf80;font-family:var(--font-serif);font-size:1.08rem">${esc(book.title)}</strong>
            <div style="font-size:0.86rem;color:var(--text-muted);margin:3px 0 8px">${esc(book.author)}</div>
            <div style="font-size:0.94rem;line-height:1.58;margin-bottom:10px">${esc(book.synopsis)}</div>
            <div class="quote-block" style="font-size:0.92rem;margin:6px 0">
              “${esc(book.quote.text)}”
              <span class="quote-attr">— ${esc(book.quote.author)}</span>
            </div>
          </div>
          <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold-soft);margin-top:8px;margin-bottom:0;padding:10px 14px;min-height:0">
            <div class="rpg-speaker-name" style="color:var(--gold-soft);margin-bottom:4px"><span>Dillon’s Margin Note</span></div>
            <div class="rpg-dialog-line quiet" style="font-size:0.92rem">${esc(book.dillonComment)}</div>
          </div>
          ${
            lorePool.length > 1
              ? `
            <div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px">
              <button class="btn-secondary" data-action="bookstore-lore-step" data-idx="${(loreIdx - 1 + lorePool.length) % lorePool.length}">← Previous Book</button>
              <button class="btn-primary" style="font-size:0.84rem;padding:7px 16px" data-action="bookstore-lore-step" data-idx="${(loreIdx + 1) % lorePool.length}">Next Book →</button>
            </div>
          `
              : ''
          }
        `
        : `<div class="item-card">No editions on the table right now.</div>`;
    } else {
      tabBody = `
        <div class="item-card" style="border-color:rgba(217,67,82,0.45);padding:14px 16px">
          <strong style="color:#ffcf80;font-family:var(--font-serif);font-size:1.04rem">🍗 Selling Picked-Up Poultry (Vegetarian Policy)</strong>
          <div style="font-size:0.92rem;line-height:1.58;color:var(--text-main);margin:8px 0 12px">
            Dillon buys <strong>vegetarian food</strong> and rare books instead of meat. He sells the unfeathered poultry he picks up on the streets for <strong>$14 CAD</strong> each.
            <div style="margin-top:6px;color:var(--gold)">Carrying: <strong>$${this.store.state.dollars ?? 0}</strong> and <strong>🍗 ${this.store.state.chickenCount}</strong> poultry.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${this.store.state.chickenCount > 0 ? `<button class="btn-primary" style="font-size:0.86rem;padding:8px 16px" data-action="sell-poultry">💵 Sell 1 Poultry (+$14)</button>` : '<span style="font-size:0.88rem;color:var(--text-muted)">No picked-up poultry in your shroud right now.</span>'}
            <button class="btn-secondary" style="font-size:0.84rem;padding:8px 14px" data-action="open-poultry-mission">🍗 Take a Midnight Poultry Errand</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box steady-shop-modal" style="border-color:#ffbe6b">
          <div class="modal-header">
            <div>
              <div class="modal-title">📚 ${esc(bs.name)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted)">${esc(bs.streetLabel)}: ${esc(charMeta?.tagline ?? bs.specialty)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div style="flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 13px;margin-bottom:10px;border-radius:8px;border:1px solid rgba(232,189,104,0.45);background:linear-gradient(135deg,rgba(42,28,16,0.72),rgba(18,14,24,0.88))">
              <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
                <span style="font-size:0.96rem;color:#b8f7c8">💵 Cash: <strong style="font-size:1.08rem;color:#e4ffea">$${this.store.state.dollars ?? 0}</strong></span>
                <span style="font-size:0.92rem;color:#ffd8a6">🍗 Poultry: <strong style="color:#fff0d4">${this.store.state.chickenCount}</strong></span>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${this.store.state.chickenCount > 0 ? `<button class="btn-secondary" style="font-size:0.78rem;padding:5px 10px" data-action="sell-poultry">💵 Sell 1 Poultry (+$14)</button>` : ''}
                <button class="btn-secondary" style="font-size:0.78rem;padding:5px 10px" data-action="open-poultry-mission">🍗 Earn Poultry</button>
              </div>
            </div>
            <div class="tabs-row" style="margin-bottom:10px">
              <button class="tab-btn ${activeTab === 'books' ? 'active' : ''}" data-action="bookstore-tab" data-tab="books">Books</button>
              <button class="tab-btn ${activeTab === 'shopkeeper' ? 'active' : ''}" data-action="bookstore-tab" data-tab="shopkeeper">Shopkeeper</button>
              <button class="tab-btn ${activeTab === 'lore' ? 'active' : ''}" data-action="bookstore-tab" data-tab="lore">Lore</button>
              <button class="tab-btn ${activeTab === 'errands' ? 'active' : ''}" data-action="bookstore-tab" data-tab="errands">Trade</button>
            </div>
            <div class="tab-panel-animated" data-tab-key="${esc(activeTab)}">
              ${m.feedback ? `<div class="shop-notice" role="status">${esc(m.feedback)}</div>` : ''}
              ${tabBody}
              ${activeTab === 'lore' ? this.renderPlaceMicroDetailsSection(bs.id) : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderProduceModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'produce' }>;
    const ps = PRODUCE_SHOPS.find((p) => p.id === m.produceId) ?? PRODUCE_SHOPS[0];
    const allProduce = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE];
    const regularProduce = allProduce.filter((p) => !p.isTomato);
    const owned = new Set(this.store.state.ownedProduceIds);
    const { shown, totalCount, unownedCount } = this.pickProgressiveStock(regularProduce, ps.id, owned, true);
    const econProgress = this.getEconomyProgress();
    const econTier = getEconomyTier(econProgress);
    const econTierLabel = getEconomyTierLabel(econProgress);
    const multiplierTag = `${econTier.multiplier.toFixed(2)}x`;
    const tomatoSpecial = m.tomatoSpecialId
      ? allProduce.find((p) => p.id === m.tomatoSpecialId && p.isTomato && !owned.has(p.id)) ?? null
      : null;
    const basketIds = (m.basketIds ?? []).filter((id) => id === '__staple_greens__' || !owned.has(id));
    const curDollars = this.store.state.dollars ?? 0;
    const curChicken = this.store.state.chickenCount;
    const activeTab = m.tab ?? 'browse';

    let basketCashTotal = 0;
    let basketPoultryTotal = 0;
    const basketEntries = basketIds
      .map((id) => {
        if (id === '__staple_greens__') {
          basketCashTotal += 14;
          basketPoultryTotal += 1;
          return {
            id,
            name: 'Spadina Staple Greens & Broth',
            dollarCost: 14,
            dollarDisplay: '$14.00',
            chickenCost: 1,
            isTomato: false
          };
        }
        const item = allProduce.find((p) => p.id === id);
        if (!item) return null;
        const pr = getDynamicProducePrice(item.priceTag, item.chickenPrice, econProgress);
        basketCashTotal += pr.dollarCost;
        basketPoultryTotal += pr.chickenCost;
        return {
          id: item.id,
          name: item.name,
          dollarCost: pr.dollarCost,
          dollarDisplay: pr.dollarDisplay,
          chickenCost: pr.chickenCost,
          isTomato: Boolean(item.isTomato)
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    let tabBody = '';
    if (activeTab === 'browse') {
      const showStapleCard =
        unownedCount === 0 || this.tomatoMiseryActive || this.store.isHungryForProduce();
      const stapleInBasket = basketIds.includes('__staple_greens__');
      tabBody = `
        ${m.coffeeAvailable ? `<div class="item-card coffee-special">
          <div><strong>☕ Mushroom Coffee Mix · Rare</strong>
            <div>Walk 25% faster for 30 seconds, then 10% faster for one minute.</div></div>
          <button class="btn-primary" data-action="produce-coffee" ${this.store.state.dollars < 5 ? 'disabled' : ''}>Drink · $5</button>
        </div>` : ''}
        ${
          this.tomatoMiseryActive
            ? `<div class="item-card" style="border:1.5px solid #e04858;background:rgba(140,18,30,0.28);padding:8px 12px;margin-bottom:10px;color:#ffd0d4;font-size:0.86rem">
                <strong>🍅 Tomato Misery Active:</strong> Add any green produce below (or Staple Greens) and check out to recover.
              </div>`
            : ''
        }
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
          <span style="font-size:0.84rem;color:#8ee8a6">Add to your basket, then check out to eat.</span>
          <span style="font-size:0.8rem;color:${esc(econTier.accentColor)}">🏷️ ${esc(econTierLabel)} (${multiplierTag})</span>
        </div>
        ${
          shown.length === 0
            ? `<div class="item-card" style="padding:12px;margin-bottom:10px;color:#d6f5df;font-size:0.88rem">✓ Dillon has tasted every specialty crate across Toronno! You can always grab fresh Staple Greens below.</div>`
            : `<div class="item-grid">
                ${shown
                  .map((p) => {
                    const price = getDynamicProducePrice(p.priceTag, p.chickenPrice, econProgress);
                    const inBasket = basketIds.includes(p.id);
                    return `
                    <div class="item-card" style="display:flex;flex-direction:column;justify-content:space-between;${inBasket ? 'border-color:#7be396;background:rgba(28,64,42,0.42)' : ''}">
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                          <strong style="color:#8ee8a6;font-family:var(--font-serif);font-size:1rem">${esc(p.name)}</strong>
                          <span class="hud-pill" style="border-color:${esc(econTier.accentColor)};color:${esc(econTier.accentColor)};white-space:nowrap">${esc(price.dollarDisplay)}</span>
                        </div>
                        <div style="color:#a8f5be;font-size:.84rem">Eat at checkout · ${p.isTomato ? 'Tomato Misery' : '+38 energy'}</div>
                        <div style="font-size:0.84rem;color:var(--text-muted);margin:6px 0 10px;line-height:1.45">${esc(p.description)}</div>
                      </div>
                      <div style="display:flex;gap:6px">
                        <button class="${inBasket ? 'btn-secondary' : 'btn-primary'}" style="flex:1;font-size:0.82rem;padding:7px 10px" data-action="produce-toggle-basket" data-produce="${esc(p.id)}">
                          ${inBasket ? 'Remove from basket' : `Add · ${esc(price.dollarDisplay)} or 🍗 ${price.chickenCost}`}
                        </button>
                      </div>
                    </div>
                  `;
                  })
                  .join('')}
              </div>`
        }
        ${
          showStapleCard
            ? `<div class="item-card" style="margin-top:10px;border-color:rgba(123,227,150,0.55);background:rgba(20,52,34,0.34)">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <div>
                    <strong style="color:#a8f5be;font-family:var(--font-serif);font-size:0.98rem">🌿 Spadina Staple Greens &amp; Broth</strong>
                    <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px">Eat at checkout · +38 energy · Clears Tomato Misery.</div>
                  </div>
                  <button class="${stapleInBasket ? 'btn-secondary' : 'btn-primary'}" style="font-size:0.82rem;padding:7px 12px" data-action="produce-toggle-basket" data-produce="__staple_greens__">
                    ${stapleInBasket ? '✓ In Basket' : '+ Add ($14 / 🍗 1)'}
                  </button>
                </div>
              </div>`
            : ''
        }
        ${
          m.tobleronnoAvailable && !m.tobleronnoBought
            ? (() => {
                const joke =
                  TOBLERONNO_CONSIDER_JOKES[
                    (m.tobleronnoJokeIdx ?? 0) % TOBLERONNO_CONSIDER_JOKES.length
                  ];
                const canAffordTobl = curDollars >= TOBLERONNO_SPEC.goodPriceDollars;
                return `
              <div class="item-card" style="margin-top:12px;border:2px solid #f0c35a;background:linear-gradient(135deg, rgba(118,84,22,0.42), rgba(28,18,8,0.74));box-shadow:0 0 18px rgba(240,195,90,0.22);padding:12px 14px">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                  <span style="font-size:0.78rem;letter-spacing:0.06em;font-weight:700;color:#ffe28a">🍫 COUNTER SPECIAL</span>
                  <span class="hud-pill" style="border-color:#f0c35a;color:#ffe9a6"><s style="opacity:0.65;margin-right:4px">${esc(TOBLERONNO_SPEC.usualPriceDisplay)}</s> ${esc(TOBLERONNO_SPEC.goodPriceDisplay)}</span>
                </div>
                <strong style="color:#fff0c2;font-family:var(--font-serif);font-size:1.04rem">${esc(TOBLERONNO_SPEC.name)}</strong>
                <div style="font-size:0.84rem;color:#ead9b2;margin:6px 0 8px;line-height:1.48">${esc(TOBLERONNO_SPEC.description)}</div>
                ${
                  m.tobleronnoConsidered
                    ? `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#f0c35a;margin:8px 0;padding:8px 11px;background:rgba(16,12,8,0.68)">
                         <div class="rpg-speaker-name" style="color:#ffe28a"><span>Dillon (considering the Swiss triangles)</span></div>
                         <div class="rpg-dialog-line" style="font-size:0.88rem">${esc(joke)}</div>
                       </div>
                       <div style="display:flex;gap:8px;flex-wrap:wrap">
                         <button class="btn-primary" style="flex:1;border-color:#f0c35a;color:#fff6dc" data-action="produce-buy-tobleronno" ${canAffordTobl ? '' : 'disabled'}>
                           🍫 Sigh, Give In &amp; Eat Tobleronno (${esc(TOBLERONNO_SPEC.goodPriceDisplay)})
                         </button>
                         <button class="btn-secondary" style="font-size:0.8rem" data-action="produce-consider-tobleronno">
                           🤨 Complain About Swiss Prices Again
                         </button>
                       </div>`
                    : `<button class="btn-primary" style="width:100%;border-color:#f0c35a;background:linear-gradient(135deg, rgba(168,120,30,0.45), rgba(62,40,12,0.55));color:#fff4d2" data-action="produce-consider-tobleronno">
                         🍫 Consider the Tobleronno (${esc(TOBLERONNO_SPEC.goodPriceDisplay)})
                       </button>`
                }
              </div>
            `;
              })()
            : ''
        }
        ${
          tomatoSpecial
            ? (() => {
                const tPrice = getDynamicProducePrice(tomatoSpecial.priceTag, tomatoSpecial.chickenPrice, econProgress);
                const tInBasket = basketIds.includes(tomatoSpecial.id);
                return `
              <div class="item-card tomato-special-card" style="margin-top:12px;border:2px solid #d93848;background:linear-gradient(135deg, rgba(128,16,28,0.42), rgba(34,6,12,0.72));box-shadow:0 0 18px rgba(217,56,72,0.28);padding:12px 14px">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                  <span style="font-size:0.8rem;letter-spacing:0.05em;font-weight:700;color:#ff808e">🔴 RED-LEVEL TOMATO SPECIAL</span>
                  <span class="hud-pill" style="border-color:#ff5468;color:#ffb4bc">${esc(tPrice.dollarDisplay)}</span>
                </div>
                <strong style="color:#ffd2d6;font-family:var(--font-serif);font-size:1.02rem">${esc(tomatoSpecial.name)}</strong>
                <div style="font-size:0.84rem;color:#f0c2c8;margin:6px 0">${esc(tomatoSpecial.description)}</div>
                <div style="font-size:0.8rem;color:#ff9ba6;margin-bottom:8px;font-style:italic">Rare glowing counter temptation. Dillon genuinely despises watery, seedy tomatoes.</div>
                <button class="btn-secondary" style="width:100%;border-color:#e04858;background:rgba(165,24,38,0.34);color:#ffd8dc" data-action="produce-toggle-basket" data-produce="${esc(tomatoSpecial.id)}">
                  ${tInBasket ? '✓ Tomato In Basket (Remove)' : `🍅 Risk Adding Red-Level Tomato (${esc(tPrice.dollarDisplay)} / 🍗 ${tPrice.chickenCost})`}
                </button>
              </div>
            `;
              })()
            : ''
        }
        <div class="item-card" style="border-color:rgba(123,227,150,0.42);background:rgba(16,32,22,0.58);padding:9px 12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div style="font-size:0.84rem;line-height:1.45;color:#d6f5df">
            <strong style="color:#8ee8a6">🧑‍🌾 ${esc(ps.clerkName)}</strong> <span style="color:var(--text-muted)">(${esc(ps.clerkTitle)})</span>: “We sell healthy organic food here, NOT fast food.”
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn-secondary" style="font-size:0.78rem;padding:4px 10px" data-action="produce-object-price">🤨 Object to Prices</button>
            <button class="btn-secondary" style="font-size:0.78rem;padding:4px 10px" data-action="produce-tab" data-tab="trade">💬 Talk to Clerk</button>
          </div>
        </div>
        ${
          basketEntries.length > 0
            ? `<div style="margin-top:12px;display:flex;justify-content:flex-end">
                <button class="btn-primary" style="padding:9px 18px;font-size:0.88rem" data-action="produce-tab" data-tab="basket">
                  Step 2: Review Basket &amp; Checkout (${basketEntries.length}) →
                </button>
              </div>`
            : ''
        }
      `;
    } else if (activeTab === 'basket') {
      if (m.checkoutSummary) {
        tabBody = `
          <div class="item-card" style="border-color:${m.checkoutSummary.hadTomato ? '#e04858' : '#7be396'};padding:14px">
            <div style="font-family:var(--font-serif);font-size:1.08rem;color:${m.checkoutSummary.hadTomato ? '#ffb4bc' : '#a8f5be'};margin-bottom:6px">
              ${m.checkoutSummary.hadTomato ? '🍅 Checkout Complete (Regrettable)' : '✓ Checkout Complete'}
            </div>
            <div style="font-size:0.88rem;color:var(--text-main);margin-bottom:8px">
              Picked up: <strong>${esc(m.checkoutSummary.items.join(', '))}</strong>
            </div>
            <div style="font-size:0.88rem;line-height:1.5;color:#e8dfce;margin-bottom:12px">${esc(m.checkoutSummary.note)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-primary" data-action="produce-tab" data-tab="browse">🛒 Browse More Crates</button>
              <button class="btn-secondary" data-action="close-modal">Leave Shop</button>
            </div>
          </div>
        `;
      } else if (basketEntries.length === 0) {
        tabBody = `
          <div class="item-card" style="padding:18px;text-align:center;color:var(--text-muted)">
            <div style="font-size:0.94rem;margin-bottom:10px">Your produce basket is empty.</div>
            <button class="btn-primary" data-action="produce-tab" data-tab="browse">← Browse Crates</button>
          </div>
        `;
      } else {
        const canCash = curDollars >= basketCashTotal;
        const canBarter = curChicken >= basketPoultryTotal;
        tabBody = `
          <div style="font-size:0.86rem;color:#8ee8a6;margin-bottom:8px">Choose one payment method to eat everything in your basket.</div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
            ${basketEntries
              .map(
                (it) => `
              <div class="item-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px">
                <div>
                  <strong style="color:${it.isTomato ? '#ff9ba6' : '#d6f5df'};font-size:0.92rem">${it.isTomato ? '🍅 ' : '🥬 '}${esc(it.name)}</strong>
                  <div style="font-size:0.8rem;color:var(--text-muted)">${esc(it.dollarDisplay)} or 🍗 ${it.chickenCost}</div>
                </div>
                <button class="btn-secondary" style="font-size:0.78rem;padding:4px 10px" data-action="produce-toggle-basket" data-produce="${esc(it.id)}">Remove</button>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="item-card" style="border-color:rgba(123,227,150,0.45);padding:12px;margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <span style="font-size:0.9rem;color:#d6f5df">Basket Total:</span>
              <span style="font-size:0.96rem;color:#fff4dc"><strong>$${basketCashTotal} CAD</strong> <span style="color:var(--text-muted)">or</span> <strong>🍗 ${basketPoultryTotal} Poultry</strong></span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="${canCash ? 'btn-primary' : 'btn-secondary'}" style="flex:1;padding:9px 12px" data-action="produce-checkout" data-mode="cash" ${canCash ? '' : 'disabled'}>
                💵 Pay $${basketCashTotal} Cash${canCash ? '' : ` (Have $${curDollars})`}
              </button>
              <button class="${canBarter ? 'btn-primary' : 'btn-secondary'}" style="flex:1;padding:9px 12px" data-action="produce-checkout" data-mode="barter" ${canBarter ? '' : 'disabled'}>
                🍗 Barter ${basketPoultryTotal} Poultry${canBarter ? '' : ` (Have ${curChicken})`}
              </button>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <button class="btn-secondary" data-action="produce-tab" data-tab="browse">← Back to Crates</button>
            ${!canCash && !canBarter ? `<button class="btn-secondary" data-action="produce-tab" data-tab="trade">💱 Sell Poultry / Earn More →</button>` : ''}
          </div>
        `;
      }
    } else {
      // Natural step-by-step conversation with the grumpy anti-capitalist organic produce clerk (1 calm beat at a time!)
      const clerkStep: 0 | 1 | 2 = m.clerkStep ?? (m.objectedToPrice ? 2 : 0);
      let dialogHtml = '';
      if (clerkStep === 0) {
        dialogHtml = `
          <div class="rpg-dialog-card" style="border-left-color:#7be396;margin-bottom:10px">
            <div class="rpg-speaker-name"><span>🧑‍🌾 ${esc(ps.clerkName)}</span><span style="font-size:0.74rem;opacity:0.84">${esc(ps.clerkTitle)}</span></div>
            <div class="rpg-dialog-line" style="font-family:var(--font-serif);font-size:1.02rem;line-height:1.58">“${esc(ps.clerkGreeting)}”</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <button class="btn-primary" style="font-size:0.84rem;padding:7px 14px" data-action="produce-clerk-step" data-step="1">💬 "Rough shift tonight?"</button>
              <button class="btn-secondary" style="font-size:0.84rem;padding:7px 14px" data-action="produce-object-price">🤨 "Why is this so expensive?"</button>
            </div>
          </div>
        `;
      } else if (clerkStep === 1) {
        dialogHtml = `
          <div class="rpg-dialog-card" style="border-left-color:#7be396;margin-bottom:10px">
            <div class="rpg-speaker-name"><span>🧑‍🌾 ${esc(ps.clerkName)}</span><span style="font-size:0.74rem;opacity:0.84">Sighs Heavily</span></div>
            <div class="rpg-dialog-line" style="font-family:var(--font-serif);font-size:1.02rem;line-height:1.58">“${esc(ps.clerkAntiCapitalistLament)}”</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <button class="btn-primary" style="font-size:0.84rem;padding:7px 14px" data-action="produce-object-price">🤨 "Wait—if you hate capitalism, why these prices?"</button>
              <button class="btn-secondary" style="font-size:0.84rem;padding:7px 14px" data-action="produce-clerk-step" data-step="0">← Back</button>
            </div>
          </div>
        `;
      } else {
        dialogHtml = `
          <div class="rpg-dialog-card" style="border-left-color:#7be396;margin-bottom:10px">
            <div class="rpg-speaker-name"><span>🧑‍🌾 ${esc(ps.clerkName)}</span><span style="font-size:0.74rem;opacity:0.84">Condescending Glare</span></div>
            <div class="rpg-dialog-line" style="font-family:var(--font-serif);font-size:1.02rem;line-height:1.58">${esc(ps.clerkPriceObjectionGlare)}</div>
          </div>
          <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#a8f5be;background:rgba(16,38,24,0.52);margin-bottom:10px">
            <div class="rpg-speaker-name"><span>Dillon</span><span style="font-size:0.74rem;opacity:0.8">Healthy Organic Food, Overpriced</span></div>
            <div class="rpg-dialog-line" style="font-size:0.93rem;font-style:italic;color:#dcfae4">“${esc(ps.dillonAdmirationNote)}”</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <button class="btn-primary" style="font-size:0.84rem;padding:7px 14px" data-action="produce-tab" data-tab="browse">🥬 Browse Organic Crates</button>
            <button class="btn-secondary" style="font-size:0.84rem;padding:7px 14px" data-action="produce-clerk-step" data-step="0">↺ Chat Again</button>
          </div>
        `;
      }

      tabBody = `
        ${dialogHtml}
        <details class="lore-disclosure" style="margin-top:8px">
          <summary>💱 Poultry Barter, Pricing Tier (${esc(econTierLabel)} ${multiplierTag}) &amp; Stamp Card</summary>
          <div style="margin-top:10px">
            <div class="item-card" style="padding:10px 12px;margin-bottom:10px">
              <div style="font-size:0.86rem;color:#d6f5df;margin-bottom:8px">Need cash for greens? Sell collected poultry for <strong>+$14 CAD</strong> each or run a quick midnight errand.</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${curChicken > 0 ? `<button class="btn-primary" style="font-size:0.82rem;padding:6px 12px" data-action="sell-poultry">💵 Sell 1 Poultry (+$14)</button>` : ''}
                <button class="btn-secondary" style="font-size:0.82rem;padding:6px 12px" data-action="open-poultry-mission">🍗 Midnight Poultry Errand</button>
              </div>
            </div>
            ${renderNightStampCardHtml(this.store.state.ownedBookIds.length + this.store.state.ownedProduceIds.length, true)}
          </div>
        </details>
      `;
    }

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box steady-shop-modal" style="border-color:#7be396">
          <div class="modal-header">
            <div>
              <div class="modal-title">🥬 ${esc(ps.name)}</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">${esc(ps.streetLabel)} | Vegetarian Organic Produce</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div style="flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 12px;margin-bottom:10px;border-radius:8px;border:1px solid rgba(123,227,150,0.42);background:linear-gradient(135deg,rgba(18,42,28,0.74),rgba(12,18,16,0.9))">
              <span style="font-size:0.94rem;color:#b8f7c8">💵 Cash: <strong style="color:#e6ffec">$${curDollars}</strong></span>
              <span style="font-size:0.9rem;color:#ffd8a6">🍗 Poultry: <strong style="color:#fff0d4">${curChicken}</strong></span>
              <span style="font-size:0.88rem;color:#9de8bc">🌿 Energy: <strong>${this.store.getOrganicNourishment()}%</strong></span>
            </div>
            <div class="tabs-row" style="margin-bottom:10px">
              <button class="tab-btn ${activeTab === 'browse' ? 'active' : ''}" data-action="produce-tab" data-tab="browse">Produce</button>
              <button class="tab-btn ${activeTab === 'basket' ? 'active' : ''}" data-action="produce-tab" data-tab="basket">${basketEntries.length ? `Checkout (${basketEntries.length}) · $${basketCashTotal}` : 'Basket'}</button>
              <button class="tab-btn ${activeTab === 'trade' ? 'active' : ''}" data-action="produce-tab" data-tab="trade">Clerk &amp; Trade</button>
            </div>
            <div class="tab-panel-animated" data-tab-key="${esc(activeTab)}">
              ${m.feedback ? `<div class="shop-notice" role="status">${esc(m.feedback)}</div>` : ''}
              ${tabBody}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderSignpostModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'signpost' }>;
    const jokes = getJokesForSignpost(m.streetLabel);
    const idx = jokes.length > 0 ? m.jokeIdx % jokes.length : 0;
    const joke = jokes[idx];
    if (!joke) return '';

    const plaqueBeats = splitIntoCalmBeats(joke.occultRetelling, 165);
    const beatIdx = Math.max(0, Math.min(plaqueBeats.length - 1, m.beatStep ?? 0));

    let bodyHtml = '';
    if (m.step === 0) {
      // Step 1: ONLY the brass plaque (calm 1–2 short sentences per beat; NEVER Dillon's reaction yet!)
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
          <div class="rpg-speaker-name"><span>${esc(joke.headline)}</span><span>${esc(joke.year)}${plaqueBeats.length > 1 ? ` · ${beatIdx + 1}/${plaqueBeats.length}` : ''}</span></div>
          <div class="rpg-dialog-line">${esc(plaqueBeats[beatIdx])}</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <button class="btn-secondary" data-action="close-modal">Walk On</button>
          <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="signpost-step">Continue →</button>
        </div>
      `;
    } else {
      // Step 2: ONLY Dillon's reaction + optional collapsible Hermetic Footnote + Nearby Exploration Rumor!
      const px = this.store.state.playerX;
      const pz = this.store.state.playerZ;
      const dirName = (dx: number, dz: number): string => {
        const ns = dz < -10 ? 'north' : dz > 10 ? 'south' : '';
        const ew = dx > 10 ? 'east' : dx < -10 ? 'west' : '';
        return `${ns}${ew}` || 'nearby';
      };
      const allHouses = [...BUILDINGS, ...PARLOUR_BUILDINGS, ...NEIGHBOURHOOD_HOUSES];
      let nearestUnchartedHouse: { name: string; d: number; dir: string } | null = null;
      for (const h of allHouses) {
        if (this.store.isPositionExplored(h.x, h.z)) continue;
        const d = Math.hypot(h.x - px, h.z - pz);
        if (!nearestUnchartedHouse || d < nearestUnchartedHouse.d) {
          nearestUnchartedHouse = { name: h.name, d: Math.round(d), dir: dirName(h.x - px, h.z - pz) };
        }
      }
      const readChalk = new Set(this.store.state.readMarginaliaIds ?? []);
      let nearestUnreadChalk: { d: number; dir: string } | null = null;
      for (const am of ALLEY_MARGINALIA) {
        if (readChalk.has(am.id)) continue;
        const d = Math.hypot(am.x - px, am.z - pz);
        if (!nearestUnreadChalk || d < nearestUnreadChalk.d) {
          nearestUnreadChalk = { d: Math.round(d), dir: dirName(am.x - px, am.z - pz) };
        }
      }
      const rumorParts: string[] = [];
      if (nearestUnchartedHouse) {
        rumorParts.push(`An uncharted threshold (${nearestUnchartedHouse.name}) lies roughly ${nearestUnchartedHouse.d}m ${nearestUnchartedHouse.dir}.`);
      }
      if (nearestUnreadChalk) {
        rumorParts.push(`Fresh alley chalk waits about ${nearestUnreadChalk.d}m ${nearestUnreadChalk.dir}.`);
      }

      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:#c9a35d;padding:14px 18px">
          <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
          <div class="rpg-dialog-line quiet" style="font-size:1.06rem">“${esc(joke.dillonComment)}”</div>
        </div>
        ${
          rumorParts.length > 0
            ? `<div class="rpg-dialog-card" style="border-left-color:rgba(138,216,255,0.72);background:rgba(20,34,54,0.48);margin:8px 0 12px;padding:10px 14px;min-height:82px">
                 <div class="rpg-speaker-name" style="color:#9ad8ff"><span>🧭 Street Rumor</span></div>
                 <div class="rpg-dialog-line" style="font-size:0.96rem;color:#dceeff;line-height:1.5">${esc(rumorParts.join(' '))}</div>
               </div>`
            : ''
        }
        <details class="lore-disclosure" style="margin-bottom:14px">
          <summary>📜 Hermetic Footnote</summary>
          <div style="font-size:0.9rem;line-height:1.55;margin-top:6px;color:#f5e4c2">${esc(joke.crowleyReference)}</div>
        </details>
        <div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;flex-wrap:wrap">
          <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="close-modal">Walk On</button>
        </div>
      `;
    }

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="max-width:600px;border-color:var(--gold)">
          <div class="modal-header">
            <div>
              <div class="modal-title">🪧 ${esc(m.streetLabel)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted)">Toronno Historical Brass Plaque | ${esc(joke.year)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${bodyHtml}
          </div>
        </div>
      </div>
    `;
  }

  private renderPoultryMissionModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'poultry_mission' }>;
    const allMissions = [...POULTRY_SIDE_MISSIONS, ...EXTRA_POULTRY_MISSIONS];
    const mission = allMissions[m.missionIdx % allMissions.length];
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="max-width:560px;border-color:#d94352">
          <div class="modal-header">
            <div>
              <div class="modal-title">🍗 ${esc(mission.title)}</div>
              <div style="font-size:0.76rem;color:var(--text-muted)">${esc(mission.neighborhood)} | ${esc(mission.client)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <p style="font-size:0.9rem;line-height:1.58;margin-top:0">${esc(mission.prompt)}</p>
            ${
              m.resultText
                ? `
              <div class="disbar-msg coalbucket" style="margin:12px 0"><div class="disbar-text">${esc(m.resultText)}</div></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn-primary" style="font-size:0.84rem;padding:7px 16px" data-action="poultry-mission-return">Return to Shop (🍗 ${this.store.state.chickenCount})</button>
                <button class="btn-secondary" data-action="open-poultry-mission">Another Midnight Errand</button>
              </div>
            `
                : `
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">
                ${mission.choices
                  .map(
                    (ch, idx) =>
                      `<button class="riddle-choice" data-action="do-poultry-mission" data-mid="${esc(mission.id)}" data-idx="${idx}">${esc(ch.label)}</button>`
                  )
                  .join('')}
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderQuestMouseModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'quest_mouse' }>;
    const qm = getQuestNamedMouseByRatIdx(m.ratIdx);
    if (!qm) return '';
    const accent = qm.accentColor;
    const modestPos = this.scene.getQuestMouseWorldPos?.(MODEST_MOUSE_RAT_IDX);
    const bearingToModest =
      modestPos && !qm.isModestMouse
        ? this.formatCompassBearing(this.store.state.playerX, this.store.state.playerZ, modestPos.x, modestPos.z)
        : '';
    const alreadyDone = (this.store.state.completedSecretQuestIds ?? []).includes(MODEST_MOUSE_QUEST_ID);

    let bodyHtml = '';
    if (m.step === 0) {
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:${accent}">
          <div class="rpg-speaker-name" style="color:${accent}"><span>🐭 ${esc(qm.name)}</span><span>1 / 3</span></div>
          <div class="rpg-dialog-line">“${esc(qm.openingLine)}”</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <button class="btn-primary" data-action="quest-mouse-next">${qm.isModestMouse ? '💬 Wait, YOU are the Modest Mouse?! →' : '💬 Ask about the "Modest Mouse" →'}</button>
          <button class="btn-secondary" data-action="close-modal">Leave Mouse Alone</button>
        </div>
      `;
    } else if (m.step === 1) {
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
          <div class="rpg-speaker-name"><span>Dillon</span><span>2 / 3</span></div>
          <div class="rpg-dialog-line quiet">“${esc(qm.dillonAskLine)}”</div>
        </div>
        <div class="rpg-dialog-card" style="border-left-color:${accent}">
          <div class="rpg-speaker-name" style="color:${accent}"><span>🐭 ${esc(qm.name)}</span></div>
          <div class="rpg-dialog-line">“${esc(qm.whereaboutsReply)}”</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <button class="btn-primary" data-action="quest-mouse-next">${qm.isModestMouse ? '💬 Endure Its Tirade →' : '💬 Where did you last see it? →'}</button>
          <button class="btn-secondary" data-action="close-modal">Walk Away</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:${accent}">
          <div class="rpg-speaker-name" style="color:${accent}"><span>🐭 ${esc(qm.name)}</span><span>3 / 3</span></div>
          <div class="rpg-dialog-line">“${esc(qm.followupReply)}”</div>
        </div>
        <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e">
          <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (quietly)</span></div>
          <div class="rpg-dialog-line quiet">${esc(qm.dillonReaction)}</div>
        </div>
        ${
          bearingToModest
            ? `<div class="dialogue-bubble" style="border-left-color:#ff7c5c;margin-top:8px">🧭 Rumored bearing to The "Modest" Mouse right now: <strong>${esc(bearingToModest)}</strong></div>`
            : ''
        }
        ${
          qm.isModestMouse && (m.rewarded || alreadyDone)
            ? `<div class="dialogue-bubble" style="border-left-color:#7ce6a4;margin-top:8px">📖 Super Rare Book Claimed: <strong>The Pan-Dimensional Mouse Ledger: Project Earth</strong> (saved permanently in Grimoire → Book Stash).</div>`
            : ''
        }
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          ${
            qm.isModestMouse && !alreadyDone && !m.rewarded
              ? `<button class="btn-primary" style="border-color:#ff7c5c" data-action="quest-mouse-claim">📖 Pick Up the Rare Earth-Computer Ledger</button>`
              : !qm.isModestMouse
                ? `<button class="btn-primary" data-action="walk-secret-active" data-secret="${MODEST_MOUSE_QUEST_ID}">🧭 Point Way Toward the Modest Mouse</button>`
                : ''
          }
          <button class="btn-secondary" data-action="close-modal">Walk On</button>
        </div>
      `;
    }

    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:${accent}">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:${accent}">🐭 ${esc(qm.name)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted)">${esc(qm.subtitle)} | Toronno Street Mouse</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">${bodyHtml}</div>
        </div>
      </div>
    `;
  }

  private renderSecretEntityModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'secret_entity' }>;
    const entity = getSecretWorldEntityById(m.entityId);
    if (!entity) return '';
    const displayName =
      this.store.state.phase === 'modern_toronto' ? getGenericDaytimeName(entity.id) : entity.name;
    const displaySub =
      this.store.state.phase === 'modern_toronto' ? 'Toronno Local' : entity.subtitle;
    const accent = `#${entity.accentHex.toString(16).padStart(6, '0')}`;
    const alreadyMet = (this.store.state.metSecretEntityIds ?? []).includes(entity.id);
    const isSixxer = entity.id === 'secret_drake';
    const sixxerNormalDone =
      alreadyMet || this.store.getSecretQuestStatus(entity.questId) === 'completed';
    const feudStep = isSixxer ? this.store.getRapFeudStep() : 0;
    const feudSummary = isSixxer ? getRapFeudStatusSummary(feudStep) : null;
    // Only reveal the Hairy Magg diss quest AFTER 6ixxer's normal conversation has been finished!
    const showSixxerFeudView =
      isSixxer && (sixxerNormalDone || feudStep > 0) && this.store.state.phase !== 'modern_toronto';
    let rapFeudHtml = '';
    if (showSixxerFeudView) {
      if (feudStep === 0) {
        rapFeudHtml = `
          <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#f5b841;background:rgba(36,24,18,0.62)">
            <div class="rpg-speaker-name" style="color:#ffd878"><span>🐉 6ixxer the Drake (Side-Eyeing Runes-Valles)</span><span>Arcane Rap Feud</span></div>
            <div class="rpg-dialog-line">“${esc(RAP_FEUD_OPENING_LINE)}”</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn-primary" style="border-color:#f5b841" data-action="rap-feud-advance">🎤 Carry 6ixxer’s Diss to Hairy Magg</button>
            <button class="btn-secondary" data-action="secret-entity-next">Revisit Earlier Talk</button>
            <button class="btn-secondary" style="margin-left:auto" data-action="close-modal">Step Back</button>
          </div>
        `;
      } else if (feudStep >= RAP_FEUD_COMPLETE_STEP) {
        rapFeudHtml = `
          ${
            m.rapFeudReaction
              ? `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#e86b6b;background:rgba(42,18,22,0.62)">
                   <div class="rpg-speaker-name" style="color:#ffb3b3"><span>🐉 6ixxer the Drake (Conceding)</span><span>Truce</span></div>
                   <div class="rpg-dialog-line">“${esc(m.rapFeudReaction)}”</div>
                 </div>`
              : ''
          }
          <div class="dialogue-bubble" style="margin-top:10px;border-left-color:#ffae42;background:rgba(46,32,14,0.58);color:#ffe9b5">
            <strong>🏆 Truce Declared &amp; Legendary Folio Gifted:</strong> 6ixxer has officially conceded the battle and placed <em>“${esc(RAP_FEUD_BOOK.title)}”</em> (featuring KRS-Zero, Rom DMC, and LL Liber J) into Dillon’s Book Stash.
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn-secondary" data-action="secret-entity-next">Revisit Earlier Talk</button>
            <button class="btn-secondary" style="margin-left:auto" data-action="close-modal">Leave</button>
          </div>
        `;
      } else if (feudSummary?.activeRound && feudStep % 2 === 1) {
        const rd = feudSummary.activeRound;
        rapFeudHtml = `
          ${
            m.rapFeudReaction
              ? `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#e86b6b;background:rgba(42,18,22,0.62)">
                   <div class="rpg-speaker-name" style="color:#ffb3b3"><span>🐉 6ixxer the Drake (Flustered)</span><span>Reaction</span></div>
                   <div class="rpg-dialog-line">“${esc(m.rapFeudReaction)}”</div>
                 </div>`
              : ''
          }
          <div class="rpg-dialog-card" ${!m.rapFeudReaction ? 'data-speak-priority="1"' : ''} style="border-left-color:#f5b841;margin-top:${m.rapFeudReaction ? '8px' : '0'};background:rgba(36,24,18,0.62)">
            <div class="rpg-speaker-name" style="color:#ffd878"><span>🐉 6ixxer’s Weak Diss for Hairy Magg</span><span>Carry West</span></div>
            <div class="rpg-dialog-line">“${esc(rd.drakeWeakDiss)}”</div>
          </div>
          <div style="font-size:0.84rem;color:#ffd88c;margin-top:8px">
            🧭 Deliver this remarkably underwhelming diss to <strong>Hairy Magg</strong> in Runes-Valles West.
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:10px">
            <button class="btn-secondary" data-action="close-modal">Head West</button>
          </div>
        `;
      } else if (feudSummary?.activeRound && feudStep % 2 === 0) {
        const isFinalDelivery = feudStep === RAP_FEUD_COMPLETE_STEP - 1;
        rapFeudHtml = `
          <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#f5b841;background:rgba(36,24,18,0.62)">
            <div class="rpg-speaker-name" style="color:#ffd878"><span>Dillon</span><span>Carrying Hairy’s Bars</span></div>
            <div class="rpg-dialog-line quiet">Dillon has Hairy Magg’s fresh rhyming clapback memorized word for word.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn-primary" style="border-color:#ffae42" data-action="rap-feud-advance">
              ${isFinalDelivery ? '🏆 Recite Hairy Magg’s Final Clapback to 6ixxer' : '🔥 Recite Hairy Magg’s Clapback to 6ixxer'}
            </button>
            <button class="btn-secondary" style="margin-left:auto" data-action="close-modal">Step Back</button>
          </div>
        `;
      }
    }
    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:${accent}">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:${accent}">✦ ${esc(displayName)}</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">${esc(displaySub)} | ${esc(entity.locationLabel)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${
              m.step === 0 && showSixxerFeudView
                ? rapFeudHtml
                : m.step === 0
                  ? `
              <div class="rpg-dialog-card" style="border-left-color:${accent}">
                <div class="rpg-speaker-name" style="color:${accent}"><span>${esc(displayName)}</span><span>1 / 2</span></div>
                <div class="rpg-dialog-line">“${esc(entity.greeting)}”</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                <button class="btn-primary" data-action="secret-entity-next">Listen Closer →</button>
                <button class="btn-secondary" data-action="close-modal">Step Back</button>
              </div>
            `
                  : `
              <div class="rpg-dialog-card" style="border-left-color:${accent}">
                <div class="rpg-speaker-name" style="color:${accent}"><span>${esc(displayName)}</span><span>2 / 2</span></div>
                <div class="rpg-dialog-line">“${esc(entity.monologue)}”</div>
              </div>
              <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold)">
                <div class="rpg-speaker-name"><span>Dillon</span></div>
                <div class="rpg-dialog-line quiet">“${esc(entity.dillonReaction)}”</div>
              </div>
              ${m.feedback ? `<div class="dialogue-bubble" style="margin-top:8px;border-left-color:${accent}">${esc(m.feedback)}</div>` : ''}
              ${rapFeudHtml}
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                ${
                  alreadyMet
                    ? `<span class="hud-pill" style="border-color:#7be396;color:#a8f5be">✓ Encounter Logged — Return to Quest Giver</span>`
                    : `<button class="btn-primary" style="border-color:${accent}" data-action="secret-entity-offer" data-entity="${esc(entity.id)}">✦ ${esc(entity.offerButtonLabel)}</button>`
                }
                <button class="btn-secondary" data-action="close-modal">Walk On</button>
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderWandererModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'wanderer' }>;
    if (m.wandererId === stephen.id) {
      const i = m.dialogStep ?? 0;
      return `<div class="dialog-bottom-backdrop pointer-auto"><section class="dialog-bottom-box">
        <div class="modal-header"><div class="modal-title">${stephen.name}</div>
          ${leaveButton}</div>
        <div class="modal-body">
          <div class="rpg-dialog-card ${i % 2 ? 'dillon-followup-thought' : ''}">
            <div class="rpg-speaker-name">${i % 2 ? 'Dillon' : stephen.name}<span>${i+1} / ${stephenLines.length}</span></div>
            <div class="rpg-dialog-line">“${esc(stephenLines[i])}”</div>
          </div>
          <div class="dialog-actions-primary">
            ${i + 1 < stephenLines.length ? '<button class="btn-primary" data-action="stephen-next">Continue →</button>' : ''}
            <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button>
          </div>
        </div></section></div>`;
    }
    const master=zenMaster(m.wandererId);
    if(master) return zenDialogue(master,m.dialogStep??0,m.zenChoice);
    const w = EXTRA_WANDERERS.find((x) => x.id === m.wandererId);
    if (!w) return '';
    const flags=this.store.state.patchFlags;
    const count=NOBLE_SPECS.filter(n=>flags?.['shift_'+n.id]).length;
    const complaint=petitions[count%petitions.length];
    if(m.shiftBeat!==undefined){
      if(isBillionaireId(w.id) && m.referral){
        const [excuse,reply,deflect]=evasions[w.id];
        return this.renderShift(w.name,[complaint,excuse,reply,deflect+' '+getNobleById(m.referral)!.name+'.'],m.shiftBeat,true);
      }
      if(isNobleId(w.id))return this.renderShift(w.name,[complaint,...audiences[w.id]],m.shiftBeat,false);
    }
    // After the Hard Ending (daytime modern Toronno), wanderers switch to everyday talk
    // EXCEPT if the player explicitly entered an unfinished Secret Quest thread!
    if (this.store.state.phase === 'modern_toronto' && m.stage !== 'secret' && flags?.shiftTarget!==w.id) {
      return this.renderDaytimeMundaneDialog(
        w.id,
        w.name,
        m.daytimeCycle ?? 0,
        m.daytimeTopicIdx ?? null,
        true
      );
    }
    const accent = `#${w.accentHex.toString(16).padStart(6, '0')}`;
    if (w.id === HAIRY_MAGG_ID) {
      const cueById = new Map(HAIRY_MAGG_WORD_CUES.map((c) => [c.id, c]));
      const activeCues = (m.hairyMaggCues ?? [])
        .map((id) => cueById.get(id))
        .filter((c): c is (typeof HAIRY_MAGG_WORD_CUES)[number] => Boolean(c));
      const cuesToShow = activeCues.length === 3 ? activeCues : pickRandomHairyMaggCues([], 3);
      const verse = m.hairyMaggVerse ?? null;
      const barsDropped = m.hairyMaggBarsDropped ?? 0;
      const feudStep = this.store.getRapFeudStep();
      const feudSummary = getRapFeudStatusSummary(feudStep);
      const modestActive = this.store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID) === 'active';
      const activeBarsText = m.musicianRumorReply
        ? m.musicianRumorReply
        : verse
          ? verse.bars.join('\n')
          : HAIRY_MAGG_OPENING_BARS.join('\n');
      const isCitadelRumor = Boolean(m.musicianRumorReply && m.musicianRumorReply.includes('6ixxer'));
      const verseHeaderTag = m.musicianRumorReply
        ? isCitadelRumor
          ? '🗼 Perched on The Citadel'
          : '🐭 Modest Mouse Freestyle'
        : verse
          ? verse.cueId === 'drake_diss'
            ? '🔥 6ixxer the Drake Diss'
            : verse.cueId === 'rap_feud_clapback'
              ? '🎤 Clapback for 6ixxer the Drake'
              : `🎤 Cue Word: “${verse.cueWord}”`
          : '🎙️ Live Curbside Cipher';
      const dillonReactionText = m.musicianRumorReply
        ? isCitadelRumor
          ? 'So THAT is who sits perched atop The Citadel in the midnight floodlights—6ixxer the Drake.'
          : (MUSICIAN_MODEST_MOUSE_HINTS[w.id]?.dillonNote ??
              'Even his street-mouse directions came out in clean double-time rhymes.')
        : verse
          ? verse.dillonReaction
          : null;
      const dillonReactionMood =
        HAIRY_MAGG_DILLON_REACTIONS[
          (barsDropped + (verse?.id.length ?? 0)) % HAIRY_MAGG_DILLON_REACTIONS.length
        ] ?? 'genuinely impressed';

      const rapFeudBannerHtml =
        feudStep > 0 && feudStep < RAP_FEUD_COMPLETE_STEP && feudSummary.activeRound
          ? feudStep % 2 === 1
            ? `
              <div class="dialogue-bubble" style="border-left-color:#ffae42;background:rgba(44,24,18,0.68);margin-bottom:10px;color:#ffe6b0">
                <div style="font-size:0.82rem;color:#ffd275;font-weight:700;margin-bottom:4px">🐉 Incoming Message from 6ixxer the Drake:</div>
                <div style="font-style:italic;margin-bottom:8px">“${esc(feudSummary.activeRound.drakeWeakDiss)}”</div>
                <button type="button" class="btn-primary" style="font-size:0.82rem;padding:7px 14px;border-color:#ffae42" data-action="rap-feud-advance">🔥 Tell Hairy What 6ixxer Said — Hear His Clapback!</button>
              </div>
            `
            : `
              <div class="dialogue-bubble" style="border-left-color:#7be396;background:rgba(18,38,24,0.62);margin-bottom:10px;color:#d8ffe4;font-size:0.86rem">
                🧭 Carry Hairy Magg’s clapback right back to <strong>6ixxer the Drake</strong> beside The Citadel!
              </div>
            `
          : feudStep >= RAP_FEUD_COMPLETE_STEP
            ? `<div class="dialogue-bubble" style="border-left-color:#ffae42;margin-bottom:10px;font-size:0.84rem;color:#ffe9b5">🏆 6ixxer the Drake conceded the rap feud and gifted Dillon <em>“${esc(RAP_FEUD_BOOK.title)}”</em>.</div>`
            : '';

      return `
        <div class="dialog-bottom-backdrop pointer-auto">
          <div class="dialog-bottom-box hairy-magg-dialog-box">
            <div class="modal-header hairy-magg-header">
              <div>
                <div class="modal-title" style="color:#ffe299">🎤 ${esc(w.name)}</div>
                <div class="hairy-magg-badge-row">
                  <span style="font-size:0.84rem;color:#f0dec2">${esc(w.title)}</span>
                  <span class="hairy-magg-counter-pill">🔥 ${barsDropped === 0 ? 'Open Mic Ready' : 'Live Cipher Flowing'}</span>
                </div>
              </div>
              ${closeButton}
            </div>
            <div class="modal-body">
              <div class="rpg-dialog-card hairy-magg-bars-card">
                <div class="rpg-speaker-name" style="color:#ffd878">
                  <span>🎤 ${esc(w.name)}</span>
                  <span style="font-size:0.76rem;opacity:0.9">${esc(verseHeaderTag)}</span>
                </div>
                <div class="rpg-dialog-line hairy-magg-bars-line">${esc(activeBarsText)}</div>
                ${
                  !m.musicianRumorReply && verse?.hintTag
                    ? `<div class="hairy-magg-hint-pill">✦ Cipher Tip · ${esc(verse.hintTag)}</div>`
                    : ''
                }
              </div>
              ${rapFeudBannerHtml}
              ${
                dillonReactionText
                  ? `<div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);background:rgba(30,18,32,0.72);min-height:0;padding:11px 15px;margin-bottom:10px">
                       <div class="rpg-speaker-name" style="color:var(--gold-soft);margin-bottom:4px"><span>Dillon (${esc(dillonReactionMood)})</span></div>
                       <div class="rpg-dialog-line quiet" style="font-size:1.02rem">${esc(dillonReactionText)}</div>
                     </div>`
                  : ''
              }
              <div class="hairy-magg-cue-section">
                <div class="hairy-magg-cue-heading">✨ Inspiration for Hairy — Pick a Cue Word:</div>
                <div class="hairy-magg-cue-grid">
                  ${cuesToShow
                    .map(
                      (cue) => `
                        <button type="button" class="hairy-magg-cue-btn" data-action="hairy-magg-cue" data-cue="${esc(cue.id)}">
                          <span class="hairy-magg-cue-word">“${esc(cue.word)}”</span>
                          <span class="hairy-magg-cue-gloss">${esc(cue.subtitle)}</span>
                        </button>
                      `
                    )
                    .join('')}
                </div>
                <div class="hairy-magg-action-bar">
                  <button type="button" class="btn-secondary" style="font-size:0.8rem;padding:7px 12px" data-action="hairy-magg-shuffle">🎲 Fresh Cue Words</button>
                  <button type="button" class="btn-primary hairy-magg-diss-btn" style="font-size:0.8rem;padding:7px 14px" data-action="hairy-magg-diss-drake">🔥 Diss 6ixxer the Drake</button>
                  <button type="button" class="btn-secondary" style="font-size:0.8rem;padding:7px 12px;border-color:#f0c35a88;color:#ffe4a8" data-action="ask-musician-citadel">🗼 Who is sitting on the Citadel?</button>
                  ${
                    modestActive
                      ? `<button type="button" class="btn-primary" style="font-size:0.8rem;padding:7px 13px;border-color:#ff7c5c;background:linear-gradient(135deg,rgba(255,124,92,0.38),rgba(255,124,92,0.16))" data-action="wanderer-modest-hint">🐭 Ask about the "Modest Mouse"</button>`
                      : ''
                  }
                  <button type="button" class="btn-secondary" style="margin-left:auto;font-size:0.8rem;padding:7px 12px" data-action="close-modal">Leave Cipher</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (w.id === MYHAT_MYCANDY_ID) {
      const encounterCount = this.store.state.myhatEncounterCount ?? 0;
      const curSpot = this.store.getMyhatCurrentSpot();
      const greeting = getMyhatGreeting(encounterCount);
      const selectedTribe = m.myhatSelectedTribe
        ? MYHAT_TRIBE_ORACLES.find((t) => t.id === m.myhatSelectedTribe) ?? null
        : null;
      return `
        <div class="dialog-bottom-backdrop pointer-auto">
          <div class="dialog-bottom-box" style="border-color:#f2d194">
            <div class="modal-header">
              <div>
                <div class="modal-title" style="color:#f7dfb0">🕊️ ${esc(w.name)}</div>
                <div style="font-size:0.84rem;color:var(--text-muted)">${esc(w.title)} · ${esc(curSpot.label)}</div>
              </div>
              ${closeButton}
            </div>
            <div class="modal-body">
              ${
                selectedTribe
                  ? `
                <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#f2d194">
                  <div class="rpg-speaker-name" style="color:#f7dfb0"><span>🕊️ Myhat Mycandy</span><span>${esc(selectedTribe.icon)} ${esc(selectedTribe.label)}</span></div>
                  <div class="rpg-dialog-line">“${esc(selectedTribe.myhatOpinion)}”</div>
                </div>
                <div class="dialogue-bubble" style="border-left-color:#a8e6c2;margin-top:10px;color:#dfffe9">
                  🌿 <strong>Quiet Counsel:</strong> ${esc(selectedTribe.passiveResistanceTip)}
                </div>
                <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e;margin-top:10px">
                  <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
                  <div class="rpg-dialog-line quiet">${esc(selectedTribe.dillonReaction)}</div>
                </div>
              `
                  : `
                <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#f2d194">
                  <div class="rpg-speaker-name" style="color:#f7dfb0"><span>🕊️ Myhat Mycandy</span><span>${encounterCount > 0 ? 'Totally Unfamiliar Stranger' : 'Wandering Oracle'}</span></div>
                  <div class="rpg-dialog-line">“${esc(greeting)}”</div>
                </div>
              `
              }
              <div style="font-size:0.82rem;color:var(--gold-soft);margin:12px 0 7px">Ask the Oracle about any tribe in Toronno:</div>
              <div style="display:flex;gap:7px;flex-wrap:wrap">
                ${MYHAT_TRIBE_ORACLES.map(
                  (tr) => `
                  <button type="button" class="btn-secondary ${m.myhatSelectedTribe === tr.id ? 'active' : ''}" style="font-size:0.8rem;padding:6px 11px;border-color:${m.myhatSelectedTribe === tr.id ? '#f2d194' : 'rgba(242,209,148,0.42)'}" data-action="myhat-ask-tribe" data-tribe="${esc(tr.id)}">${esc(tr.icon)} ${esc(tr.label)}</button>
                `
                ).join('')}
              </div>
              <div class="dialog-action-deck">
                ${(() => {
                  const mind = this.getMindTriggerButtons('myhat', MYHAT_MYCANDY_ID);
                  return this.renderDialogSubmenuHtml(
                    [{ label: 'Dillon’s Mind', buttonsHtml: mind.html, count: mind.count }],
                    'Dillon’s Mind'
                  );
                })()}
                <div class="dialog-actions-primary">
                  <button type="button" class="btn-primary dialog-leave-btn" style="border-color:#f2d194" data-action="close-modal">🕊️ Bow &amp; Leave Him to the Mist</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (isNobleId(w.id)) {
      const spec = getNobleById(w.id);
      if (spec) {
        const alreadyDone = this.store.isNobleCompleted(spec.id);
        const carverCooldownMs = spec.revisitable ? this.store.getEsquireCarverCooldownRemainingMs() : 0;
        const stageIdx = m.nobleStageIdx ?? -1;
        const beat = m.nobleBeat ?? 0;
        const chosenOptIdx = m.nobleChosenOptIdx ?? null;
        const tofuOn = Boolean(this.store.state.settings.removeChickenReferences);
        const poultryLabel = tofuOn ? 'Organic Tofu' : 'Poultry';
        let bodyHtml = '';

        let topics = stageIdx === -1 && !m.nobleRewardClaimed ? this.audienceOptions('noble', spec.id) : '';
        const shiftButton = flags?.shiftTarget === w.id
          ? '<button class="btn-primary" data-action="shift-next">Tell him about my twelve-hour shift</button>' : '';
        if (alreadyDone && !spec.revisitable && !m.nobleRewardClaimed) {
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>👑 ${esc(spec.name)}</span><span>Audience Concluded</span></div>
              <div class="rpg-dialog-line">“${esc(applyTofuText(spec.postCompleteLine, tofuOn))}”</div>
            </div>
            <div class="dialog-actions-primary">${shiftButton}
              <button class="btn-secondary" data-action="close-modal">Take Your Leave</button>
            </div>
          `;
        } else if (alreadyDone && spec.revisitable && carverCooldownMs > 0 && !m.nobleRewardClaimed) {
          const secs = Math.max(1, Math.ceil(carverCooldownMs / 1000));
          const mins = Math.floor(secs / 60);
          const rem = secs % 60;
          const waitLabel = mins > 0 ? `${mins}m ${rem}s` : `${secs}s`;
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>👑 ${esc(spec.name)}</span><span>Revisit in ${esc(waitLabel)}</span></div>
              <div class="rpg-dialog-line">“${esc(spec.cooldownLine ?? spec.postCompleteLine)}”</div>
            </div>
            <div class="dialog-actions-primary">${shiftButton}
              <button class="btn-secondary" data-action="close-modal">Wave Goodbye Warmly</button>
            </div>
          `;
        } else if (alreadyDone && spec.revisitable && stageIdx === -1 && !m.nobleRewardClaimed) {
          // Revisiting Esquire Johnny Carver after cooldown!
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>👑 ${esc(spec.name)}</span><span>Warm Welcome Back</span></div>
              <div class="rpg-dialog-line">“${esc(spec.revisitGreeting ?? spec.greeting)}”</div>
            </div>
            <div style="font-size:0.84rem;color:var(--gold-soft);margin:10px 0 6px">Esquire Johnny Carver insists on helping you once again — choose a gift:</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${shiftButton}
              <button class="btn-primary" data-action="noble-claim-reward" data-choice="cash">💵 Accept $20 CAD</button>
              <button class="btn-primary" data-action="noble-claim-reward" data-choice="book">📖 Accept a Missing Book</button>
              <button class="btn-primary" data-action="noble-claim-reward" data-choice="poultry">${tofuOn ? '🧊' : '🍗'} Accept 10 ${esc(poultryLabel)}</button>
              <button class="btn-secondary" data-action="noble-next-stage">💬 Chat Again Instead</button>
            </div>
          `;
        } else if (m.nobleRewardClaimed) {
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:#7be396">
              <div class="rpg-speaker-name" style="color:#7be396"><span>👑 ${esc(spec.name)}</span><span>Audience Complete</span></div>
              <div class="rpg-dialog-line">“${esc(applyTofuText(spec.postCompleteLine, tofuOn))}”</div>
            </div>
            ${
              m.nobleRewardSummary
                ? `<div class="dialogue-bubble" style="border-left-color:#ffcf70;margin-top:8px;color:#fff0d4">${esc(applyTofuText(m.nobleRewardSummary, tofuOn))}</div>`
                : ''
            }
            <div class="dialog-actions-primary">${shiftButton}
              <button class="btn-primary" data-action="close-modal">Take Your Leave</button>
            </div>
          `;
        } else if (stageIdx < 0) {
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>👑 ${esc(spec.name)}</span><span>${esc(spec.district)}</span></div>
              <div class="rpg-dialog-line">“${esc(applyTofuText(spec.greeting, tofuOn))}”</div>
            </div>
            <div class="dialog-action-deck">
              <div class="dialog-actions-primary noble-greeting">
                ${shiftButton}<button class="btn-primary" data-action="noble-next-stage">Speak →</button>
                ${topics}
                <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Step Back</button>
              </div>
            </div>
          `;
          topics = '';
        } else if (stageIdx < spec.stages.length) {
          const st = spec.stages[stageIdx];
          if (chosenOptIdx === null) {
            bodyHtml = `
              <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
                <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>👑 ${esc(spec.name)}</span><span>${esc(st.topicHeading)}</span></div>
                <div class="rpg-dialog-line">“${esc(applyTofuText(st.nobleLeadIn, tofuOn))}”</div>
              </div>
              ${beat === 0 ? '' : `
              <div style="display:flex;flex-direction:column;gap:7px;margin-top:10px">
                ${st.options
                  .map(
                    (opt, idx) =>
                      `<button class="riddle-choice" style="margin-top:0;border-color:${esc(spec.accentColor)}88" data-action="noble-choose-option" data-opt="${idx}">💬 ${esc(applyTofuText(opt.label, tofuOn))}</button>`
                  )
                  .join('')}
              </div>
              `}
              <div class="dialog-actions-primary">
                ${beat === 0 ? '<button class="btn-primary" data-action="noble-beat">Continue →</button>' : ''}
                <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Step Away</button>
              </div>
            `;
          } else {
            const opt = st.options[chosenOptIdx] ?? st.options[0];
            const line = [opt.dillonLine, opt.nobleReply, opt.dillonReaction][beat];
            const speaker = beat === 1 ? '👑 ' + esc(spec.name) : beat === 0 ? 'Dillon' : 'Dillon (aside)';
            const accent = beat === 1 ? esc(spec.accentColor) : 'var(--gold-soft)';
            bodyHtml = `
              <div class="rpg-dialog-card" style="border-left-color:${accent}">
                <div class="rpg-speaker-name" style="color:${accent}"><span>${speaker}</span><span>${esc(st.topicHeading)}</span></div>
                <div class="rpg-dialog-line${beat === 2 ? ' quiet' : ''}">${esc(applyTofuText(line, tofuOn))}</div>
              </div>
              <div class="dialog-actions-primary">
                <button class="btn-primary" data-action="${beat === 2 ? 'noble-next-stage' : 'noble-beat'}">Continue →</button>
                <button class="btn-secondary" data-action="noble-other-replies">← Other replies</button>
                <button class="btn-secondary" data-action="close-modal">Step Away</button>
              </div>
            `;
          }
        } else {
          // Final Reward / Conclusion Stage
          bodyHtml = beat === 0 ? `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>👑 ${esc(spec.name)}</span><span>Parting Gesture</span></div>
              <div class="rpg-dialog-line">“${esc(applyTofuText(spec.rewardDialogue, tofuOn))}”</div>
            </div>
            <div class="dialog-actions-primary">
              <button class="btn-primary" data-action="noble-beat">Continue →</button>
              <button class="btn-secondary" data-action="close-modal">Step Away</button>
            </div>
          ` : `
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
              <div class="rpg-dialog-line quiet">${esc(applyTofuText(spec.rewardDillonLine, tofuOn))}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              ${
                spec.rewardKind === 'carver_choice'
                  ? `
                    <button class="btn-primary" data-action="noble-claim-reward" data-choice="cash">💵 Accept $20 CAD</button>
                    <button class="btn-primary" data-action="noble-claim-reward" data-choice="book">📖 Accept a Missing Book</button>
                    <button class="btn-primary" data-action="noble-claim-reward" data-choice="poultry">${tofuOn ? '🧊' : '🍗'} Accept 10 ${esc(poultryLabel)}</button>
                  `
                  : spec.rewardKind === 'declined_painting_sigh'
                    ? `<button class="btn-primary" data-action="noble-claim-reward">😮‍💨 Kindly Decline the Painting &amp; Sigh</button>`
                    : spec.rewardKind === 'hint_only'
                      ? `<button class="btn-primary" data-action="noble-claim-reward">🧭 Note His Deflection</button>`
                      : `<button class="btn-primary" data-action="noble-claim-reward">👑 ${esc(applyTofuText(spec.rewardHeadline, tofuOn))}</button>`
              }
            </div>
          `;
        }

        return `
          <div class="dialog-bottom-backdrop pointer-auto">
            <div class="dialog-bottom-box" style="border-color:${esc(spec.accentColor)}">
              <div class="modal-header">
                <div>
                  <div class="modal-title" style="color:${esc(spec.accentColor)}">👑 ${esc(spec.name)}</div>
                  <div style="font-size:0.84rem;color:var(--text-muted)">${esc(spec.title)} · ${esc(spec.locationLabel)}</div>
                </div>
                ${closeButton}
              </div>
              <div class="modal-body">
                ${bodyHtml}
                ${topics}</div>
            </div>
          </div>
        `;
      }
    }
    if (isBillionaireId(w.id)) {
      const spec = getBillionaireById(w.id);
      if (spec) {
        const completedCount = (this.store.state.billionaireCompletions ?? {})[w.id] ?? 0;
        const cooldownMs = this.store.getBillionaireCooldownRemainingMs(w.id);
        const activeTest = getBillionaireActiveTest(spec, completedCount);
        const stage = m.billionaireStage ?? 'intro';
        const challengeLabel = activeTest.isRepeatBonus
          ? 'Bonus Challenge'
          : `Pitch #${activeTest.round.roundNumber}`;

        let bodyHtml = '';
        if (cooldownMs > 0 && stage !== 'won') {
          const secs = Math.max(1, Math.ceil(cooldownMs / 1000));
          const mins = Math.floor(secs / 60);
          const rem = secs % 60;
          const waitLabel = mins > 0 ? `${mins}m ${rem}s` : `${secs}s`;
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>💼 ${esc(spec.name)}</span><span>Re-approach in ${esc(waitLabel)}</span></div>
              <div class="rpg-dialog-line">“${esc(spec.cooldownLine)}”</div>
            </div>
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (relieved for once)</span></div>
              <div class="rpg-dialog-line quiet">${esc(spec.dillonReluctance)}</div>
            </div>
            <div class="dialog-actions-primary">
              ${flags?.shiftTarget ? '<button class="btn-secondary" data-action="shift-guide">Who did you send me to?</button>' : count<NOBLE_SPECS.length ? '<button class="btn-primary" data-action="shift-next">Tell him about my twelve-hour shift</button>' : ''}
              <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button>
            </div>
            ${this.audienceOptions('billionaire', spec.id)}
          `;
        } else if (stage === 'intro') {
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>💼 ${esc(spec.name)}</span><span>${esc(challengeLabel)}</span></div>
              <div class="rpg-dialog-line">“${esc(spec.greeting)}”</div>
            </div>
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e;margin-top:8px">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (grimacing)</span></div>
              <div class="rpg-dialog-line quiet">${esc(spec.dillonReluctance)}</div>
            </div>
            <div class="dialog-action-deck">
              <div class="dialog-actions-primary">
                <button class="btn-primary" data-action="billionaire-start-test">💼 Endure His Test — ${esc(activeTest.round.topicLabel)}</button>
                <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Walk Away Quietly</button>
              </div>
              ${this.audienceOptions('billionaire', spec.id)}
            </div>
          `;
        } else if (stage === 'test') {
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:${esc(spec.accentColor)}">
              <div class="rpg-speaker-name" style="color:${esc(spec.accentColor)}"><span>💼 ${esc(spec.name)}</span><span>${esc(activeTest.round.topicLabel)}</span></div>
              <div class="rpg-dialog-line">“${esc(activeTest.round.prompt)}”</div>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin:8px 0 6px">Give the answer his ego wants to hear:</div>
            <div style="display:flex;flex-direction:column;gap:7px">
              ${activeTest.round.choices
                .map(
                  (ch, idx) =>
                    `<button class="riddle-choice" style="margin-top:0;border-color:${esc(spec.accentColor)}88" data-action="billionaire-choice" data-cidx="${idx}">💬 ${esc(ch.label)}</button>`
                )
                .join('')}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:10px">
              <button class="btn-secondary" data-action="close-modal">Abandon Interview</button>
            </div>
          `;
        } else if (stage === 'wrong') {
          const picked = activeTest.round.choices[m.billionaireChoiceIdx ?? 0] ?? activeTest.round.choices[0];
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:#e86b6b">
              <div class="rpg-speaker-name" style="color:#ff9c9c"><span>💼 ${esc(spec.name)} (Unimpressed)</span><span>Endurance Failed</span></div>
              <div class="rpg-dialog-line">“${esc(picked.billionaireReply)}”</div>
            </div>
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (mutters)</span></div>
              <div class="rpg-dialog-line quiet">${esc(picked.dillonAside)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <button class="btn-primary" data-action="billionaire-retry">↺ Swallow Your Pride &amp; Try Again</button>
              <button class="btn-secondary" data-action="close-modal">Escape Down the Street</button>
            </div>
          `;
        } else {
          // Won stage! Note: completedCount already incremented, so look up the just-completed round at completedCount - 1!
          const prevTest = getBillionaireActiveTest(spec, Math.max(0, completedCount - 1));
          const picked = prevTest.round.choices[m.billionaireChoiceIdx ?? 0] ?? prevTest.round.choices.find((c) => c.isRight) ?? prevTest.round.choices[0];
          bodyHtml = `
            <div class="rpg-dialog-card" style="border-left-color:#7be396">
              <div class="rpg-speaker-name" style="color:#7be396"><span>💼 ${esc(spec.name)} (Beaming Smugly)</span><span>Test Passed</span></div>
              <div class="rpg-dialog-line">“${esc(picked.billionaireReply)}”</div>
            </div>
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (pocketing it reluctantly)</span></div>
              <div class="rpg-dialog-line quiet">${esc(picked.dillonAside)}</div>
            </div>
            ${
              m.billionaireRewardSummary
                ? `<div class="dialogue-bubble" style="border-left-color:#7be396;margin-top:8px;color:#d6ffe0">💰 Received: <strong>${esc(m.billionaireRewardSummary)}</strong> (Re-approachable in 3 min)</div>`
                : ''
            }
            <div style="display:flex;justify-content:flex-end;margin-top:12px">
              <button class="btn-primary" data-action="close-modal">Pocket It &amp; Walk Away</button>
            </div>
          `;
        }

        return `
          <div class="dialog-bottom-backdrop pointer-auto">
            <div class="dialog-bottom-box" style="border-color:${esc(spec.accentColor)}">
              <div class="modal-header">
                <div>
                  <div class="modal-title" style="color:${esc(spec.accentColor)}">💰 ${esc(spec.name)}</div>
                  <div style="font-size:0.84rem;color:var(--text-muted)">${esc(spec.title)} · ${esc(spec.locationLabel)}</div>
                </div>
                ${closeButton}
              </div>
              <div class="modal-body">${bodyHtml}</div>
            </div>
          </div>
        `;
      }
    }
    if (w.id === ANDY_RYAN_WANDERER_ID) {
      const exIdx = (m.andyExchangeIdx ?? 0) % ANDY_RYAN_EXCHANGES.length;
      const ex = ANDY_RYAN_EXCHANGES[exIdx];
      const step = m.andyStep ?? 0;
      const isRented = Boolean(this.store.state.dillonStoreRented);
      const cash = this.store.state.dollars ?? 0;
      const currentRent = this.store.getCurrentStoreRent();
      const rentDueCount = this.store.state.rentDueCount ?? 0;
      const hasRecurringDue = isRented && rentDueCount > 0;
      const canPay = (!isRented || hasRecurringDue) && cash >= currentRent;
      const negAttempts = this.store.state.andyRyanNegotiationAttempts ?? 0;
      let andyBody = '';
      if (step === 3) {
        const negRound = getAndyRyanNegotiationRound(m.andyNegotiateRound ?? negAttempts);
        const chosenIdx = m.andyNegotiateChoiceIdx ?? null;
        const chosen = chosenIdx !== null ? negRound.choices[chosenIdx] : null;
        andyBody = `
          ${
            !chosen
              ? `<div class="rpg-dialog-card" style="border-left-color:var(--gold);padding:10px 14px;min-height:0">
                   <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (Negotiating Rent)</span><span>${esc(negRound.title)}</span></div>
                   <div class="rpg-dialog-line quiet">“${esc(negRound.dillonOpeningPitch)}”</div>
                 </div>`
              : ''
          }
          <div class="rpg-dialog-card" ${chosen ? 'data-speak-priority="1"' : ''} style="border-left-color:${accent};margin-top:${chosen ? '0' : '8px'}">
            <div class="rpg-speaker-name" style="color:${accent}"><span>💼 Andy Ryan (Threatening $${negRound.quotedRentThreatCad} CAD)</span><span>Titans: ${esc(negRound.featuredBillionaires.join(', '))}</span></div>
            <div class="rpg-dialog-line">“${esc(chosen ? chosen.andyRebuttal : negRound.andyEscalationRant)}”</div>
          </div>
          ${
            chosen
              ? `
            <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e;margin-top:8px">
              <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (exhausted)</span></div>
              <div class="rpg-dialog-line quiet">${esc(chosen.dillonInternalSigh)}</div>
            </div>
            <div class="rpg-dialog-card" style="border-left-color:${accent};margin-top:8px;padding:9px 13px;min-height:0;background:rgba(232,189,104,0.08)">
              <div class="rpg-speaker-name" style="color:#ffe299"><span>💼 Andy Ryan</span></div>
              <div class="rpg-dialog-line" style="font-size:0.9rem;color:#ffe299">“${esc(negRound.andyClosingGoad)}”</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              ${
                !isRented || hasRecurringDue
                  ? `<button class="${canPay ? 'btn-primary' : 'btn-secondary'}" data-action="pay-dillon-rent">🔑 Pay $${currentRent} ${hasRecurringDue ? 'Overdue Rent' : 'Rent'} (Cash: $${cash})</button>`
                  : ''
              }
              <button class="btn-primary" data-action="andy-negotiate-next">💼 Try Negotiating Again →</button>
              <button class="btn-secondary" data-action="close-modal">Retreat Down Spad-Aina</button>
            </div>
          `
              : `
            <div style="display:flex;flex-direction:column;gap:7px;margin-top:10px">
              ${negRound.choices
                .map(
                  (ch, idx) =>
                    `<button class="riddle-choice" style="margin-top:0;border-color:${accent}88" data-action="andy-negotiate-choice" data-cidx="${idx}">💬 ${esc(ch.label)}</button>`
                )
                .join('')}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:8px">
              <button class="btn-secondary" data-action="close-modal">Give Up For Now</button>
            </div>
          `
          }
        `;
      } else if (step === 0) {
        const opener = hasRecurringDue && this.store.state.lastRentThreatText
          ? this.store.state.lastRentThreatText
          : isRented
            ? ANDY_RYAN_RENT_PAID_GREETING
            : ANDY_RYAN_GREETINGS[exIdx % ANDY_RYAN_GREETINGS.length];
        andyBody = `
          <div class="rpg-dialog-card" style="border-left-color:${hasRecurringDue ? '#e85d5d' : accent}">
            <div class="rpg-speaker-name" style="color:${hasRecurringDue ? '#ff9696' : accent}"><span>💼 Andy Ryan (Landlord Extraordinaire)</span><span>${hasRecurringDue ? `RENT OVERDUE (${rentDueCount})` : 'Lease &amp; Objectivism'}</span></div>
            <div class="rpg-dialog-line">“${esc(opener)}”</div>
          </div>
          ${
            !isRented && cash < currentRent
              ? `<div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px;min-height:0;padding:10px 14px">
                   <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>💡 Landlord Tip</span></div>
                   <div class="rpg-dialog-line quiet">${esc(ANDY_RYAN_BILLIONAIRE_CASH_TIP)}</div>
                 </div>`
              : ''
          }
          ${
            m.andyFeedback
              ? `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:${accent};margin-top:8px;min-height:0;padding:10px 14px">
                   <div class="rpg-speaker-name" style="color:${accent}"><span>💼 Andy Ryan</span></div>
                   <div class="rpg-dialog-line">“${esc(m.andyFeedback)}”</div>
                 </div>`
              : ''
          }
          <div class="dialog-action-deck">
            <div class="dialog-actions-primary">
              ${
                !isRented
                  ? `<button class="${canPay ? 'btn-primary' : 'btn-secondary'}" style="border-color:${canPay ? '#7be396' : 'rgba(232,189,104,0.45)'}" data-action="pay-dillon-rent">🔑 Pay Initial Rent ($${currentRent} CAD · You have $${cash})</button>
                     <button class="btn-primary" style="background:linear-gradient(135deg,rgba(232,189,104,0.28),rgba(232,189,104,0.12))" data-action="andy-negotiate-start">💼 Negotiate the Rent${negAttempts > 0 ? ` (Attempt #${negAttempts + 1})` : ''}</button>`
                  : hasRecurringDue
                    ? `<button class="${canPay ? 'btn-primary' : 'btn-secondary'}" style="border-color:${canPay ? '#7be396' : '#ff8a8a'}" data-action="pay-dillon-rent">🔑 Pay Next Rent ($${currentRent} CAD · Cash: $${cash})</button>
                       <button class="btn-secondary" data-action="enter-dillon-store-now">🚪 Duck Into Your Bookshop</button>`
                    : `<button class="btn-primary" data-action="enter-dillon-store-now">🚪 Step Into Your Leased Bookshop</button>`
              }
              <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Try to Edge Away</button>
            </div>
            ${(() => {
              const andyMind = this.getMindTriggerButtons('andy_ryan', ANDY_RYAN_WANDERER_ID);
              const lectureBtn = `<button class="btn-secondary" data-action="andy-next-lecture">💬 ${esc(ex.topicLabel)}</button>`;
              return this.renderDialogSubmenuHtml(
                [
                  { label: 'Landlord Banter', buttonsHtml: lectureBtn, count: 1 },
                  { label: 'Dillon’s Mind', buttonsHtml: andyMind.html, count: andyMind.count }
                ],
                'More Options'
              );
            })()}
          </div>
        `;
      } else if (step === 1) {
        andyBody = `
          <div class="rpg-dialog-card" style="border-left-color:${accent}">
            <div class="rpg-speaker-name" style="color:${accent}"><span>💼 Andy Ryan (Lecturing)</span><span>1 / 2</span></div>
            <div class="rpg-dialog-line">“${esc(ex.andyLecture)}”</div>
          </div>
          <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
            <div class="rpg-speaker-name"><span>Dillon (trying to weasel out)</span></div>
            <div class="rpg-dialog-line quiet">“${esc(ex.dillonWeaselAttempt)}”</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
            <button class="btn-primary" data-action="andy-step-next">😬 Try to Slip Past Him →</button>
            <button class="btn-secondary" data-action="close-modal">Flee Down Spad-Aina</button>
          </div>
        `;
      } else {
        const nextEx = ANDY_RYAN_EXCHANGES[(exIdx + 1) % ANDY_RYAN_EXCHANGES.length];
        andyBody = `
          <div class="rpg-dialog-card" style="border-left-color:${accent}">
            <div class="rpg-speaker-name" style="color:${accent}"><span>💼 Andy Ryan (Blocking Your Exit)</span><span>2 / 2</span></div>
            <div class="rpg-dialog-line">“${esc(ex.andyRelentlessCounter)}”</div>
          </div>
          <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e;margin-top:8px">
            <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (overwhelmed &amp; annoyed)</span></div>
            <div class="rpg-dialog-line quiet">${esc(ex.dillonOverwhelmedAside)}</div>
          </div>
          ${m.andyFeedback ? `<div class="dialogue-bubble" style="border-left-color:${accent};margin-top:8px">${esc(m.andyFeedback)}</div>` : ''}
          <div class="dialog-action-deck">
            <div class="dialog-actions-primary">
              ${
                !isRented || hasRecurringDue
                  ? `<button class="${canPay ? 'btn-primary' : 'btn-secondary'}" data-action="pay-dillon-rent">🔑 Pay $${currentRent} Rent Just to End This (Cash: $${cash})</button>
                     ${!isRented ? `<button class="btn-secondary" data-action="andy-negotiate-start">💼 Negotiate Rent Again</button>` : ''}`
                  : ''
              }
              <button class="btn-secondary" data-action="andy-next-lecture">💬 ${esc(nextEx.topicLabel)} →</button>
              <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Finally Escape</button>
            </div>
            ${(() => {
              const andyMind = this.getMindTriggerButtons('andy_ryan', ANDY_RYAN_WANDERER_ID);
              return this.renderDialogSubmenuHtml(
                [{ label: 'Dillon’s Mind', buttonsHtml: andyMind.html, count: andyMind.count }],
                'Dillon’s Mind'
              );
            })()}
          </div>
        `;
      }
      return `
        <div class="dialog-bottom-backdrop pointer-auto">
          <div class="dialog-bottom-box" style="border-color:${accent}">
            <div class="modal-header">
              <div>
                <div class="modal-title" style="color:${accent}">💼 ${esc(w.name)}</div>
                <div style="font-size:0.86rem;color:var(--text-muted)">${esc(w.title)} | ${hasRecurringDue ? `Next Rent Due: $${currentRent} CAD` : isRented ? 'Tenant in Good Standing' : `Current Lease Asking: $${currentRent} CAD`}</div>
              </div>
              ${closeButton}
            </div>
            <div class="modal-body">${andyBody}</div>
          </div>
        </div>
      `;
    }
    if (w.id === NON_FISHERMAN_WANDERER_ID) {
      const nodeId = m.nonFishermanNodeId && NON_FISHERMAN_NODES[m.nonFishermanNodeId]
        ? m.nonFishermanNodeId
        : NON_FISHERMAN_START_NODE;
      const node = NON_FISHERMAN_NODES[nodeId];
      const beats = [
        ...(m.nonFishermanLeadIn ? [{ speaker: 'Dillon', line: m.nonFishermanLeadIn, color: 'var(--gold)' }] : []),
        ...splitIntoCalmBeats(node.speech, 160).map(line => ({ speaker: w.name, line, color: accent })),
        { speaker: 'Dillon (quietly)', line: node.dillonAside, color: 'var(--gold-soft)' }
      ];
      const step = m.beatStep ?? 0;
      const beat = beats[step];
      const quiet = step === beats.length - 1;
      return `
        <div class="dialog-bottom-backdrop pointer-auto">
          <div class="dialog-bottom-box pier-dialog" style="border-color:${accent}">
            <div class="modal-header">
              <div>
                <div class="modal-title" style="color:${accent}">🎣 ${esc(w.name)}</div>
                <div style="font-size:0.86rem;color:var(--text-muted)">${esc(w.title)} | ${esc(node.heading)}</div>
              </div>
              ${closeButton}
            </div>
            <div class="modal-body">
              ${beat ? `
                <div class="rpg-dialog-card" style="border-left-color:${beat.color}">
                  <div class="rpg-speaker-name" style="color:${beat.color}">
                    <span>${esc(beat.speaker)}</span><span>${step+1} / ${beats.length}</span>
                  </div>
                  <div class="rpg-dialog-line${quiet ? ' quiet' : ''}">${quiet ? esc(beat.line) : '“'+esc(beat.line)+'”'}</div>
                </div>` : node.choices.map((ch,idx) => `
                <button class="riddle-choice" style="border-color:${accent}88" data-action="non-fisherman-choice" data-node="${esc(ch.nextNodeId)}" data-cidx="${idx}">💬 ${esc(ch.label)}</button>`).join('')}
            </div>
            <div class="pier-actions">
              ${beat ? '<button class="btn-primary" data-action="wanderer-beat-next">Continue →</button>' : ''}
              <button class="btn-secondary" data-action="close-modal">Step Away</button>
            </div>
          </div>
        </div>
      `;
    }
    const secretQuest = getSecretQuestByGiverNpcId(w.id);
    const secretStatus = secretQuest ? this.store.getSecretQuestStatus(secretQuest.id) : null;
    const unownedWandererLexicon = getLexiconBooksForCharacter(w.id).filter(
      (lb) => !this.store.state.ownedBookIds.includes(lb.id)
    );
    const wandererLexiconButtonsHtml = unownedWandererLexicon
      .map((lb) => {
        const rMeta = BOOK_RARITY_META[getBookRarity(lb.id)];
        return `<button class="btn-secondary" style="font-size:0.86rem;padding:9px 14px;border-color:${esc(rMeta.color)}99;color:${esc(rMeta.color)}" data-action="claim-lexicon-book" data-book="${esc(lb.id)}">📖 Claim “${esc(lb.title)}” (${esc(rMeta.label)})</button>`;
      })
      .join('');
    const whisper =
      this.store.state.collectedCardIds.length >= 2 || this.crowleyWhisperEncounters >= 6
        ? getOccasionalCrowleyWhisper(w.id, this.crowleyWhisperEncounters)
        : null;
    const discLabel =
      w.discipline === 'musician'
        ? 'Nocturnal Toronno Musician'
        : w.discipline === 'hypnotist'
          ? 'Nocturnal Hypnotist & Magnetist'
          : w.discipline === 'psychologist'
            ? 'Street-Corner Psychologist'
            : 'Wandering Philosopher';
    const dStep = m.dialogStep ?? 0;

    let bodyHtml = '';
    const tip = cinemaTips[w.id];
    const cinema = tip && getCinemaBuildingById(tip.id);
    if (m.cinemaTip && tip && cinema) {
      bodyHtml = `
        <div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:${accent}">
          <div class="rpg-speaker-name"><span>${esc(w.name)}</span></div>
          <div class="rpg-dialog-line">“${esc(tip.line)}”</div>
        </div>
        <p>${esc(cinema.name)}</p>
        <div class="dialog-actions-primary">
          ${tip.directions ? '<button class="btn-primary" data-action="wanderer-cinema-way">Show me the way</button>' : ''}
          <button class="btn-secondary" data-action="wanderer-cinema-back">← Back</button>
          <button class="btn-secondary" data-action="close-modal">Leave</button>
        </div>`;
    } else if (m.whisperStep === 1 && whisper) {
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
          <div class="rpg-speaker-name"><span>Dillon</span></div>
          <div class="rpg-dialog-line">“${esc(whisper.dillonProbeLine)}”</div>
        </div>
        <div class="rpg-dialog-card" style="border-left-color:${accent}">
          <div class="rpg-speaker-name" style="color:${accent}"><span>${esc(w.name)} (hurriedly changing the subject)</span></div>
          <div class="rpg-dialog-line">“${esc(whisper.npcBrushOff)}”</div>
        </div>
        <div class="rpg-dialog-card" style="border-left-color:#8a7f9e">
          <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (quietly)</span></div>
          <div class="rpg-dialog-line quiet">${esc(whisper.dillonAfterthought)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
          <button class="btn-secondary" data-action="wanderer-whisper-clear">← Back</button>
          <button class="btn-secondary" data-action="close-modal">Leave</button>
        </div>
      `;
    } else if (m.stage === 'secret' && secretQuest) {
      const readyCheck = this.store.checkSecretQuestReady(secretQuest.id);
      const book = secretQuest.rewardBook;
      if (secretStatus === 'not_started') {
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:${esc(secretQuest.accentColor)}">
            <div class="rpg-speaker-name" style="color:${esc(secretQuest.accentColor)}"><span>✦ Secret Quest: ${esc(secretQuest.title)}</span><span>Step 1 / 3</span></div>
            <div class="rpg-dialog-line">“${esc(secretQuest.introPitch)}”</div>
          </div>
          <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
            <div class="rpg-speaker-name"><span>Dillon</span></div>
            <div class="rpg-dialog-line quiet">“${esc(secretQuest.dillonAcceptLine)}”</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn-primary" style="border-color:${esc(secretQuest.accentColor)}" data-action="secret-accept" data-secret="${esc(secretQuest.id)}">✦ Start Secret Quest: ${esc(secretQuest.shortTitle)}</button>
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="greeting">← Back</button>
          </div>
        `;
      } else if (secretStatus === 'active') {
        const needsOath = Boolean(secretQuest.errand.requiresOathChoice && !m.oathPassed && readyCheck.ready);
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:${esc(secretQuest.accentColor)}">
            <div class="rpg-speaker-name" style="color:${esc(secretQuest.accentColor)}"><span>✦ Secret Quest: ${esc(secretQuest.title)}</span><span>Step ${this.displaySecretStep(secretQuest.id)} / 3</span></div>
            <div class="rpg-dialog-line">“${esc(secretQuest.inProgressReminder)}”</div>
          </div>
          ${m.oathFeedback ? `<div class="dialogue-bubble" style="margin-top:8px;border-left-color:${esc(secretQuest.accentColor)}">${esc(m.oathFeedback)}</div>` : ''}
          ${m.secretFeedback ? `<div class="dialogue-bubble" style="margin-top:8px;border-left-color:#ff9e9e">${esc(m.secretFeedback)}</div>` : ''}
          ${
            needsOath && secretQuest.oathChoices
              ? `
            <div style="margin-top:10px;font-size:0.9rem;color:#ffe6b5;font-weight:600">${esc(secretQuest.oathPrompt ?? 'Give your solemn word:')}</div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">
              ${secretQuest.oathChoices
                .map(
                  (ch, idx) =>
                    `<button class="riddle-choice" style="margin-top:0;border-color:${esc(secretQuest.accentColor)}88" data-action="secret-oath-choice" data-secret="${esc(secretQuest.id)}" data-oidx="${idx}">${esc(ch.label)}</button>`
                )
                .join('')}
            </div>
          `
              : `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <button class="btn-primary" style="border-color:${esc(secretQuest.accentColor)}" data-action="secret-complete" data-secret="${esc(secretQuest.id)}">✦ ${esc(secretQuest.completionButtonLabel)}</button>
              ${
                secretQuest.worldEntity && !(this.store.state.metSecretEntityIds ?? []).includes(secretQuest.worldEntity.id)
                  ? `<button class="btn-secondary" data-action="walk-secret-active" data-secret="${esc(secretQuest.id)}">🧭 Point Way to ${esc(secretQuest.worldEntity.name)}</button>`
                  : ''
              }
              <button class="btn-secondary" data-action="wanderer-stage" data-stage="greeting">← Back</button>
            </div>
            ${!readyCheck.ready && readyCheck.missingReason ? `<div style="margin-top:8px;font-size:0.84rem;color:#ffd08a">▸ Needed: ${esc(readyCheck.missingReason)}</div>` : ''}
          `
          }
        `;
      } else {
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:${esc(secretQuest.accentColor)}">
            <div class="rpg-speaker-name" style="color:${esc(secretQuest.accentColor)}"><span>✓ Secret Quest Complete: ${esc(secretQuest.title)}</span></div>
            ${m.oathPassed && m.oathFeedback ? `<div class="dialogue-bubble">${esc(m.oathFeedback)}</div>` : ''}
            <div class="rpg-dialog-line">“${esc(secretQuest.completionRevelation)}”</div>
          </div>
          <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
            <div class="rpg-speaker-name"><span>📖 Reward Book: ${esc(book.title)}</span></div>
            <div class="rpg-dialog-line quiet" style="margin-bottom:8px">Dillon: “${esc(secretQuest.dillonCompletionLine)}”</div>
            ${book.crowleyQuotes
              .map(
                (cq) =>
                  `<div class="quote-block" style="font-size:0.88rem;margin:6px 0">“${esc(cq.text)}”<span class="quote-attr">${esc(cq.author)}, <em>${esc(cq.source)}</em></span></div>`
              )
              .join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="greeting">← Back</button>
            <button class="btn-secondary" data-action="close-modal">Walk On</button>
          </div>
        `;
      }
    } else if (m.stage === 'greeting') {
      const rawBeats = splitIntoCalmBeats(w.greeting, 160);
      const greetingBeats: { text: string; isWhisper?: boolean }[] = rawBeats.map((text) => ({ text }));
      if (whisper) {
        greetingBeats.push({ text: whisper.hesitantSlip, isWhisper: true });
      }
      const beatIdx = Math.max(0, Math.min(greetingBeats.length - 1, m.beatStep ?? 0));
      const curBeat = greetingBeats[beatIdx];
      const hasMore = beatIdx < greetingBeats.length - 1;
      const cardCls = curBeat.isWhisper ? 'rpg-dialog-card rpg-whisper-card' : 'rpg-dialog-card';
      const speakerName = curBeat.isWhisper ? `${esc(w.name)} (mutters under their breath)` : esc(w.name);
      const speakerCol = curBeat.isWhisper ? '#ffd882' : accent;
      bodyHtml = `
        <div class="${cardCls}" style="border-left-color:${speakerCol}">
          <div class="rpg-speaker-name" style="color:${speakerCol}"><span>${speakerName}</span>${greetingBeats.length > 1 ? `<span style="font-size:0.78rem;opacity:0.75">${beatIdx + 1} / ${greetingBeats.length}</span>` : ''}</div>
          <div class="rpg-dialog-line">“${esc(curBeat.text)}”</div>
          ${greetingBeats.length > 1 ? `<span hidden style="display:none" aria-hidden="true">“${esc(w.greeting)}”</span>` : ''}
        </div>
        ${
          hasMore
            ? `
          <div class="dialog-action-deck">
            <div class="dialog-actions-primary">
              <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="wanderer-beat-next">Continue →</button>
              <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button>
            </div>
          </div>
        `
            : (() => {
                const voiceCtx: VoiceContextTag = w.discipline === 'musician' ? 'musician' : 'wanderer';
                const mindBtns = this.getMindTriggerButtons(voiceCtx, w.id);
                const metCount = (this.store.state.spokenNpcIds ?? []).length;
                const cardCount = this.store.state.collectedCardIds.length;

                // 1) Quest & Leads group (only rendered when this character actually carries a quest / clue / rare volume!)
                const questBtns: string[] = [];
                if (secretQuest) {
                  questBtns.push(
                    `<button class="btn-primary secret-quest-option-btn" style="font-size:0.9rem;padding:9px 16px;border-color:${esc(secretQuest.accentColor)};background:linear-gradient(135deg,${esc(secretQuest.accentColor)}55,${esc(secretQuest.accentColor)}22);color:#fff8e6" data-action="wanderer-stage" data-stage="secret">✦ ${secretStatus === 'completed' ? `Revisit ${esc(secretQuest.shortTitle)} Book` : secretStatus === 'active' ? `Secret Quest: ${esc(secretQuest.shortTitle)}` : esc(secretQuest.dialogButtonLabel)}</button>`
                  );
                }
                if (
                  MUSICIAN_MODEST_MOUSE_HINTS[w.id] &&
                  this.store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID) === 'active'
                ) {
                  questBtns.push(
                    `<button class="btn-primary" style="font-size:0.9rem;padding:9px 16px;border-color:#ff7c5c;background:linear-gradient(135deg,rgba(255,124,92,0.34),rgba(255,124,92,0.14))" data-action="wanderer-modest-hint">🐭 ${esc(MUSICIAN_MODEST_MOUSE_HINTS[w.id].buttonLabel)}</button>`
                  );
                }
                if (w.discipline === 'musician') {
                  questBtns.push(
                    `<button class="btn-secondary" style="font-size:0.86rem;padding:8px 14px;border-color:#f0c35a99;color:#ffe4a8" data-action="ask-musician-citadel">🗼 Who is sitting on the Citadel?</button>`
                  );
                }
                const mouseHint = MODEST_MOUSE_PHILOSOPHER_HINTS[w.id];
                if (mouseHint && this.store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID) === 'not_started') {
                  this.offerConversationAside('mouse-lead');
                  questBtns.push('<button type="button" class="btn-secondary" data-action="philosopher-mouse-hint">🐭 Ask about modesty and mice</button>');
                }
                if (wandererLexiconButtonsHtml) {
                  questBtns.push(wandererLexiconButtonsHtml);
                }

                const selected = this.getSelectedTopics(w.id);
                const conversationActions = [
                  { stage: 'theory', mode: 'hint', key: 'hint:0', label: '🧭 Ask for an Arcana Hint' },
                  { stage: 'theory', mode: 'theory', key: 'hint:1', label: '💬 Ask about their theory' },
                  { stage: 'theory', mode: 'maxim', key: 'hint:2', label: '📜 Hear their maxim' },
                  { stage: 'interrupted', mode: '', key: 'challenge', label: '💡 Challenge them with Crowley' }
                ];
                const convoBtns: string[] = [];
                if (tip && cinema) {
                  this.offerConversationAside('cinema');
                  convoBtns.push(`<button class="btn-secondary" data-action="wanderer-cinema">${esc(cinemaQuestion)}</button>`);
                }
                if (w.id === 'wanderer_the_workds') {
                  this.offerConversationAside('copium');
                  convoBtns.push(
                    `<button class="btn-secondary" style="font-size:0.84rem;padding:8px 13px;border-color:#d9385a99;color:#ffb4c4" data-action="workds-copium-habit">💉 Ask About Copium &amp; Herojuice</button>`
                  );
                }
                if (
                  !this.getSelectedTopics(w.id).has('93') &&
                  this.store.state.phase !== 'modern_toronto' &&
                  (cardCount >= 2 || metCount >= 6) &&
                  (() => {
                    let h = 0;
                    for (let i = 0; i < w.id.length; i++) h = (h * 31 + w.id.charCodeAt(i)) >>> 0;
                    return h % 5 === 1;
                  })()
                ) {
                  this.offerConversationAside('93');
                  convoBtns.push(
                    `<button class="btn-secondary" style="font-size:0.84rem;padding:8px 13px;border-color:rgba(232,189,104,0.52);color:#ffe4a8" data-action="say-93-greeting">✦ Say “93!”</button>`
                  );
                }
                if (whisper) {
                  this.offerConversationAside('whisper');
                  convoBtns.push(
                    `<button class="btn-secondary" style="font-size:0.84rem;padding:8px 13px;border-color:rgba(232,189,104,0.5);color:#f3dca8" data-action="wanderer-whisper-probe">… ${esc(whisper.dillonProbeLabel)}</button>`
                  );
                }

                const wandererRels = this.getRelationTriggerButtons(w.id);
                const submenuHtml = this.renderDialogSubmenuHtml(
                  [
                    { label: 'Conversation & Asides', buttonsHtml: convoBtns.join(''), count: convoBtns.length },
                    { label: 'Did You Know About…', buttonsHtml: wandererRels.html, count: wandererRels.count },
                    { label: 'Dillon’s Mind', buttonsHtml: mindBtns.html, count: mindBtns.count }
                  ],
                  mindBtns.count > 0 ? 'More Topics & Inner Mind' : 'More Topics'
                );

                return `
                  <div class="dialog-action-deck">
                    ${
                      questBtns.length > 0
                        ? `<div class="dialog-action-group">
                             <div class="dialog-action-group-label">✦ Quest &amp; Leads</div>
                             <div class="dialog-action-row">${questBtns.join('')}</div>
                           </div>`
                        : ''
                    }
                    <div class="dialog-action-group">
                      <div class="dialog-action-group-label">Conversation topics</div>
                      <div class="dialog-action-row">
                        ${conversationActions.map((option) => `<button type="button" class="btn-secondary" data-action="wanderer-stage" data-stage="${option.stage}" data-mode="${option.mode}">
                          ${esc(option.label)}${selected.has(option.key) ? ' ✓' : ''}
                        </button>`).join('')}
                      </div>
                    </div>
                    <div class="dialog-actions-primary">
                      <button class="btn-secondary dialog-leave-btn" style="font-size:0.9rem;padding:9px 18px" data-action="close-modal">Leave</button>
                    </div>
                    ${submenuHtml}
                  </div>
                `;
              })()
        }
      `;
      // Build the normal topics first so the archive still tracks every available lead.
      const mouseHint = MODEST_MOUSE_PHILOSOPHER_HINTS[w.id];
      const sideReply = `
        ${
          !hasMore && m.musicianRumorReply
            ? (() => {
                const isCitadel = m.musicianRumorReply.includes('6ixxer');
                const col = isCitadel ? '#f0c35a' : '#ff7c5c';
                const heading = isCitadel
                  ? `🗼 ${esc(w.name)} on 6ixxer the Drake`
                  : `🐭 ${esc(w.name)} on the "Modest Mouse"`;
                return `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:${col};margin-top:8px">
                 <div class="rpg-speaker-name" style="color:${col}"><span>${heading}</span></div>
                 <div class="rpg-dialog-line">“${esc(m.musicianRumorReply)}”</div>
               </div>`;
              })()
            : ''
        }
        ${
          !hasMore && m.said93Reply
            ? `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:var(--gold);margin-top:8px">
                 <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
                 <div class="rpg-dialog-line">“${esc(m.said93Reply.dillonLine)}”</div>
               </div>
               <div class="rpg-dialog-card" style="border-left-color:${accent};margin-top:8px">
                 <div class="rpg-speaker-name" style="color:${accent}"><span>${esc(w.name)} (baffled)</span></div>
                 <div class="rpg-dialog-line">“${esc(m.said93Reply.confusedNpcLine)}”</div>
               </div>`
            : ''
        }
        ${
          !hasMore && m.workdsCopiumAsked && w.id === 'wanderer_the_workds'
            ? `<div class="rpg-dialog-card" data-speak-priority="1" style="border-left-color:#d9385a;margin-top:8px">
                 <div class="rpg-speaker-name" style="color:#ff8ea6"><span>💉 ${esc(w.name)} on Copium &amp; Herojuice</span></div>
                 <div class="rpg-dialog-line">“Look, tailor, I won’t lie—back in the dark mixtape years I was injecting copium and herojuice like it was studio espresso. Thought it kept the falsetto hovering over Queen West. Dropped the whole habit clean, though—zero needles, zero copium, just peppermint tea and overpriced vintage reverb now.”</div>
               </div>
               <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e;margin-top:8px">
                 <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
                 <div class="rpg-dialog-line quiet">Good for him. Half the goofy paperbacks in town try to claim Aleister Crowley was addicted to copium and herojuice too—I don’t believe it and I genuinely don’t care.</div>
               </div>`
            : ''
        }
                  ${m.modestMouseLead && mouseHint ? `<div class="rpg-dialog-card">
                    <div class="rpg-speaker-name"><span>${esc(w.name)}</span></div>
                    <div class="rpg-dialog-line">“${esc(mouseHint)}”</div>
                    <button type="button" class="btn-secondary" data-action="point-way-neil-old">🧭 Point the way to Neil Old</button>
                  </div>` : ''}
      `.trim();
      if (sideReply) bodyHtml = sideReply + `
        <div class="dialog-actions-primary">
          <button class="btn-primary" data-action="wanderer-aside-back">← Back to conversation</button>
          <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Leave</button>
        </div>`;
    } else if (m.stage === 'theory') {
      const hintStep = Math.max(0, Math.min(2, m.hintStep ?? 0));
      const activeText =
        hintStep === 0 ? w.questNudge : hintStep === 1 ? w.ramblingTheory : w.quote;
      const beats = splitIntoCalmBeats(activeText, hintStep === 2 ? 175 : 160);
      const beatIdx = Math.max(0, Math.min(beats.length - 1, m.beatStep ?? 0));
      const hasMoreBeats = beatIdx < beats.length - 1;
      const beatBadge =
        beats.length > 1 ? `<span style="font-size:0.78rem;opacity:0.75">${beatIdx + 1} / ${beats.length}</span>` : '';

      let activeCardHtml = '';
      if (hintStep === 0) {
        activeCardHtml = `
          <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
            <div class="rpg-speaker-name"><span>✦ Arcana Hint: ${esc(w.relatedArcanaName)}</span>${beatBadge}</div>
            <div class="rpg-dialog-line">${esc(beats[beatIdx])}</div>
          </div>
        `;
      } else if (hintStep === 1) {
        activeCardHtml = `
          <div class="rpg-dialog-card" style="border-left-color:${accent}">
            <div class="rpg-speaker-name" style="color:${accent}"><span>🗣️ ${esc(w.name)}’s Theory</span>${beatBadge}</div>
            <div class="rpg-dialog-line">“${esc(beats[beatIdx])}”</div>
          </div>
        `;
      } else {
        activeCardHtml = `
          <div class="quote-block" style="margin:0 0 12px;font-size:0.98rem">
            “${esc(beats[beatIdx])}”
            ${!hasMoreBeats ? `<span class="quote-attr">— ${esc(w.quoteAuthor)}</span>` : ''}
          </div>
        `;
      }

      const controlsHtml = hasMoreBeats
        ? `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="greeting">← Back</button>
            <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="wanderer-beat-next">Continue →</button>
          </div>
        `
        : `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            ${
              hintStep === 0
                ? `<button class="btn-primary" style="font-size:0.88rem;padding:8px 16px" data-action="track-card" data-card="${esc(w.relatedArcanaId)}">🧭 Track ${esc(w.relatedArcanaName)}</button>
                   <button class="btn-secondary" style="font-size:0.88rem;padding:8px 16px" data-action="wanderer-hint-next">🗣️ Ask about their theory →</button>`
                : hintStep === 1
                  ? `<button class="btn-primary" style="font-size:0.88rem;padding:8px 16px" data-action="wanderer-hint-next">📜 Hear their maxim →</button>
                     <button class="btn-secondary" style="font-size:0.88rem;padding:8px 16px" data-action="wanderer-hint-reset">🧭 Ask for Arcana hint</button>`
                  : `<button class="btn-primary" style="font-size:0.88rem;padding:8px 16px" data-action="track-card" data-card="${esc(w.relatedArcanaId)}">🧭 Track ${esc(w.relatedArcanaName)}</button>
                     <button class="btn-secondary" style="font-size:0.84rem" data-action="wanderer-hint-reset">↺ Back to Hint</button>`
            }
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="interrupted">💡 Challenge with Crowley</button>
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="greeting">← Conversation topics</button>
            <button class="btn-secondary" data-action="close-modal">Leave</button>
          </div>
        `;

      bodyHtml = `
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px">Step ${hintStep + 1} of 3</div>
        ${activeCardHtml}
        ${controlsHtml}
      `;
    } else {
      const speakerLine = dStep === 0 ? w.dillonAttempt : dStep === 1 ? w.interruption : w.dillonSigh;
      const beats = splitIntoCalmBeats(speakerLine, 175);
      const beatIdx = Math.max(0, Math.min(beats.length - 1, m.beatStep ?? 0));
      const hasMoreSubBeats = beatIdx < beats.length - 1;
      const subBadge = beats.length > 1 ? ` · ${beatIdx + 1}/${beats.length}` : '';

      if (dStep === 0) {
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:#e8bd68">
            <div class="rpg-speaker-name"><span>Dillon</span><span style="font-size:0.78rem;opacity:0.75">1 / 3${subBadge}</span></div>
            <div class="rpg-dialog-line">“${esc(beats[beatIdx])}”</div>
            ${beats.length > 1 ? `<span hidden style="display:none" aria-hidden="true">${esc(w.dillonAttempt)}</span>` : ''}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="theory" data-mode="hint">← Back</button>
            <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="wanderer-dialog-next">Continue →</button>
          </div>
        `;
      } else if (dStep === 1) {
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:${accent}">
            <div class="rpg-speaker-name" style="color:${accent}"><span>${esc(w.name)} (Interrupting)</span><span style="font-size:0.78rem;opacity:0.75">2 / 3${subBadge}</span></div>
            <div class="rpg-dialog-line">“${esc(beats[beatIdx])}”</div>
            ${beats.length > 1 ? `<span hidden style="display:none" aria-hidden="true">${esc(w.interruption)}</span>` : ''}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <button class="btn-secondary" data-action="wanderer-stage" data-stage="theory" data-mode="hint">← Back</button>
            <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="wanderer-dialog-next">Continue →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:#c9a35d">
            <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon (quietly)</span><span style="font-size:0.78rem;opacity:0.75">3 / 3${subBadge}</span></div>
            <div class="rpg-dialog-line quiet">${esc(beats[beatIdx])}</div>
            ${beats.length > 1 ? `<span hidden style="display:none" aria-hidden="true">${esc(w.dillonSigh)}</span>` : ''}
          </div>
          ${
            hasMoreSubBeats
              ? `
            <div style="display:flex;justify-content:flex-end">
              <button class="btn-primary" style="font-size:0.9rem;padding:9px 20px" data-action="wanderer-dialog-next">Continue →</button>
            </div>
          `
              : `
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-secondary" data-action="wanderer-stage" data-stage="theory" data-mode="hint">← Back to Hint (${esc(w.relatedArcanaName)})</button>
              <button class="btn-secondary" data-action="track-card" data-card="${esc(w.relatedArcanaId)}">🧭 Track ${esc(w.relatedArcanaName)}</button>
              <button class="btn-primary" style="font-size:0.88rem;padding:8px 16px" data-action="close-modal">Walk Away</button>
            </div>
          `
          }
        `;
      }
    }

    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:${accent}">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:${accent}">${esc(w.name)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted)">${esc(w.title)} | ${discLabel}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${bodyHtml}
          </div>
        </div>
      </div>
    `;
  }

  private renderImmaculateLadyModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'immaculate_lady' }>;
    const dev = IMMACULATE_LADY_DEVOTIONS[m.devotionIdx % IMMACULATE_LADY_DEVOTIONS.length];
    const lit = this.store.state.candlesLitForImmaculateLady ?? 0;
    const moment = benchMoment(lit);
    const keepsake=candleKeepsakes.find(k=>k.count===lit);
    const title = m.witnessed ? (keepsake?.title ?? 'By the lantern') : m.justLitCandle ? 'Quiet Vow' : dev.title;
    const line = m.witnessed ? moment.event : m.justLitCandle ? dev.candleVow : dev.reflection;
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box lantern-bench">
          <div class="modal-header">
            <div>
              <div class="modal-title">🌹 ${esc(IMMACULATE_LADY_BENCH_POS.label)}</div>
              <div class="bench-count">${esc(IMMACULATE_LADY_BENCH_POS.districtHint)} · ${lit} steady candle${lit === 1 ? '' : 's'} lit</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="rpg-dialog-card">
              <div class="rpg-speaker-name"><span>${esc(title)}</span></div>
              <div class="rpg-dialog-line">${esc(line)}</div>
            </div>
            ${m.witnessed ? `<blockquote>“${esc(moment.thought)}” <small>— Dillon</small></blockquote>` :
              m.justLitCandle ? '<div class="bench-count">A warm beeswax flame catches beside the rose glass lantern, casting just steady, honest light for the immaculate Lady.</div>' : ''}
          </div>
          <footer class="dialog-actions-primary">
            ${!m.justLitCandle ? '<button class="btn-primary" data-action="light-immaculate-lady-candle">Light a Candle</button>' :
              !m.witnessed ? '<button class="btn-primary" data-action="bench-moment">Stay a Moment</button>' : ''}
            ${!m.justLitCandle || m.witnessed ? '<button class="btn-secondary" data-action="immaculate-lady-next">Sit a Little Longer</button>' : ''}
            <button class="btn-secondary dialog-leave-btn" data-action="close-modal">Rise Quietly</button>
          </footer>
        </div>
      </div>
    `;
  }

  private renderSavesModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'saves' }>;
    const slots = this.store.listSaveSlots();
    const canSave = !m.fromTitle && this.store.state.phase !== 'title';
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="max-width:660px">
          <div class="modal-header">
            <div>
              <div class="modal-title">💾 Savegames — Multiple Slots &amp; Local File</div>
              <div style="font-size:0.76rem;color:var(--text-muted)">Save across 6 browser slots or export/import a local .json savegame file</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${
              m.feedback
                ? `<div class="disbar-msg" style="border-left-color:var(--gold);margin-bottom:10px"><div class="disbar-text">${esc(m.feedback)}</div></div>`
                : ''
            }
            ${(() => {
              const preDawn = this.store.getPreDawnBackupSlot();
              if (!preDawn) return '';
              return `
                <div style="padding:11px 13px;border:1px solid rgba(255,210,90,0.62);border-radius:7px;background:linear-gradient(135deg,rgba(78,44,24,0.34),rgba(26,18,40,0.62));margin-bottom:12px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                    <strong style="font-size:0.86rem;color:#ffe299">🌊 Safety Save — Lake Aleister Pier</strong>
                    <span style="font-size:0.7rem;color:#e6cfa2">${esc(new Date(preDawn.savedAt).toLocaleString())}</span>
                  </div>
                  <div style="font-size:0.76rem;color:#f4e8d2;margin:4px 0 8px">
                    Created automatically before letting go at Lake Aleister Pier (${preDawn.totalCards}/78 cards).
                  </div>
                  <button class="btn-primary" style="font-size:0.76rem;padding:5px 12px" data-action="load-pre-dawn-backup">↩️ Return to Lake Aleister Pier</button>
                </div>
              `;
            })()}
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(275px,1fr));gap:8px;margin-bottom:14px">
              ${slots
                .map(({ slotId, record }, idx) => {
                  const slotNum = idx + 1;
                  const savedDate = record ? new Date(record.savedAt).toLocaleString() : 'Empty Slot';
                  return `
                    <div style="padding:10px 12px;border:1px solid ${record ? 'rgba(232,189,104,0.38)' : 'rgba(255,255,255,0.12)'};border-radius:6px;background:rgba(255,255,255,0.03)">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                        <strong style="font-size:0.84rem;color:${record ? 'var(--gold)' : 'var(--text-muted)'}">Slot ${slotNum}${record ? ` (${record.totalCards}/78)` : ''}</strong>
                        <span style="font-size:0.68rem;color:var(--text-muted)">${esc(savedDate)}</span>
                      </div>
                      <div style="font-size:0.75rem;color:${record ? '#f0e4d2' : 'var(--text-muted)'};margin:4px 0 8px">
                        ${record ? `${esc(record.districtName)} (${record.majorCount}/22 Major)` : 'No saved journey yet.'}
                      </div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap">
                        ${canSave ? `<button class="btn-primary" style="font-size:0.72rem;padding:4px 10px" data-action="save-slot" data-slot="${slotId}">${record ? 'Overwrite' : 'Save Here'}</button>` : ''}
                        ${record ? `<button class="btn-secondary" style="font-size:0.72rem;padding:4px 10px" data-action="load-slot" data-slot="${slotId}">Load</button>` : ''}
                        ${record ? `<button class="btn-secondary" style="font-size:0.72rem;padding:4px 8px;opacity:0.8" data-action="delete-slot" data-slot="${slotId}">Delete</button>` : ''}
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <div style="padding:12px;border:1px solid rgba(232,189,104,0.28);border-radius:6px;background:rgba(232,189,104,0.06)">
              <div style="font-size:0.82rem;color:var(--gold);margin-bottom:8px">📁 Local File Backup (JSON Savegame)</div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
                ${
                  canSave
                    ? `<button class="btn-primary" style="font-size:0.78rem;padding:6px 14px" data-action="export-save-file">⬇️ Save to Local File (.json)</button>`
                    : ''
                }
                <label style="font-size:0.76rem;color:var(--text-muted);display:flex;align-items:center;gap:6px">
                  <span>⬆️ Upload Save (.json):</span>
                  <input type="file" id="import-save-file" accept=".json,application/json" style="font-size:0.74rem;color:var(--text-muted);max-width:220px" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderThelemaModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'thelema' }>;
    const sim = this.getThelemaSim();
    const lines = sim.getFeedLines();
    const spot = this.scene.getActiveThelemaSpot?.();
    const spotLabel = spot?.name ?? 'Toronno Street Corner';

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="border-color:#f5c542;max-width:780px">
          <div class="modal-header">
            <div>
              <div class="modal-title">🍺 Toronno Thelema Gathering</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">${esc(spotLabel)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div id="thelema-live-feed" style="display:flex;flex-direction:column;gap:8px;height:clamp(110px,35vh,360px);overflow-y:auto;padding-right:4px">
              ${lines
                .map(
                  (line) => `
                <div class="disbar-msg" style="margin:0;border-left-color:${esc(line.accentHex)};background:${line.isDillon ? 'rgba(232,189,104,0.12)' : 'rgba(255,255,255,0.03)'}">
                  <div class="disbar-author">
                    <span style="color:${esc(line.accentHex)}"><strong>${esc(line.speaker)}</strong></span>
                  </div>
                  <div class="disbar-text" style="font-size:0.9rem;line-height:1.5">${esc(line.text)}</div>
                </div>
              `
                )
                .join('')}
            </div>
            ${m.beerMsg ? `<div class="disbar-msg coalbucket" style="margin-top:10px"><div class="disbar-text">${esc(m.beerMsg)}</div></div>` : ''}
            <div class="gathering-actions">
              <button class="btn-primary" style="font-size:0.84rem;padding:8px 14px" data-action="thelema-step-live">Listen</button>
              <button class="btn-secondary" data-action="thelema-dillon-say">Discuss Crowley</button>
              <button class="btn-secondary" data-action="thelema-say-93">Greet “93 93/93!”</button>
              <button class="btn-secondary" data-action="thelema-copium-rehab">Copium rehab</button>
              <button class="btn-secondary" data-action="thelema-beer">Have a beer (${sim.visitDrinks})</button>
              <button class="btn-secondary" data-action="close-modal">Walk Away</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private visibleSpecialBuildings() {
    return SPECIAL_BUILDINGS.filter(b => b.id !== ORDO.id || this.store.getMajorCollectedCount() >= 22);
  }

  private renderMapModal(): string {
    const s = this.store.state;
    const mapPad = 8;
    const mapMinX = WORLD_BOUNDS.minX - mapPad;
    const mapSpanX = WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX + mapPad * 2;
    const mapMinZ = WORLD_BOUNDS.minZ - mapPad;
    const mapSpanZ = WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ + mapPad * 2;
    const toMapX = (x: number) => ((x - mapMinX) / mapSpanX) * 520;
    const toMapY = (z: number) => ((z - mapMinZ) / mapSpanZ) * 460;
    const lakeLineY = toMapY(WORLD_BOUNDS.lakeStartZ);
    const osmTiles = getTorontoOsmTiles(520, 460);
    const thelemaSpot = this.scene.getActiveThelemaSpot();
    const trackedThelemaSpot = this.showQuestMapPins && this.trackingThelema ? this.getAnnouncedThelemaSpot() : null;
    const trackedThelemaDoor = trackedThelemaSpot
      ? this.scene.getThelemaDoorWorldPos?.() ?? trackedThelemaSpot
      : null;
    // Fog reveals the street plan. Place names require a visit to the block.
    const passed = new Set(s.exploredCells ?? []);
    passed.add(Math.floor(s.playerX / 32) + ',' + Math.floor(s.playerZ / 32));
    const isExplored = (x: number, z: number) => passed.has(Math.floor(x / 32) + ',' + Math.floor(z / 32));
    const fogRevealed = Boolean(s.mapFogRevealed);
    const exploredPct = this.store.getExploredPercent();
    const exploredCells = s.exploredCells ?? [];
    const venues = this.visibleSpecialBuildings()
      .filter(b => b.id !== 'thelema_lodge' || thelemaSpot)
      .map(b => {
        if (b.id === 'thelema_lodge' && thelemaSpot) return {...b, x:thelemaSpot.x, z:thelemaSpot.z, name:thelemaSpot.name};
        if (b.id === 'dillon_bookstore') return {...b, name:s.dillonStoreRented ? s.dreamBookstoreName || b.name : 'Vacant bookshop'};
        return b;
      });
    const mapDoor = (b: typeof BUILDINGS[number]) => b.id === 'thelema_lodge' && thelemaSpot
      ? this.scene.getThelemaDoorWorldPos?.() ?? thelemaSpot
      : this.scene.getLiveBuildingDoorPosition?.(b.id) ?? getBuildingDoorPosition(b);
    const landmarks = [...BUILDINGS,...venues];
    const allEnterableHouses = [...landmarks, ...PARLOUR_BUILDINGS, ...NEIGHBOURHOOD_HOUSES, ...CINEMA_BUILDINGS];
    const discoveredHouses = allEnterableHouses.filter(b => {
      const door = mapDoor(b);
      return isExplored(b.x,b.z) || isExplored(door.x,door.z);
    });
    const buildingFilters = [
      ['homes','Homes',NEIGHBOURHOOD_HOUSES],
      ['parlours','Parlours',PARLOUR_BUILDINGS],
      ['cinemas','Cinemas',CINEMA_BUILDINGS],
      ['shops','Shops',BUILDINGS.filter(b => b.isShop || b.interiorTheme === 'dillon_shop')],
      ['venues','Special buildings',venues],
      ['landmarks','Landmarks',BUILDINGS.filter(b => !b.isShop && b.interiorTheme !== 'dillon_shop')]
    ] as const;
    const matches = buildingFilters.find(([id]) => id === this.mapListTab);
    const visibleHouses = this.mapListTab === 'houses' ? discoveredHouses :
      discoveredHouses.filter(b => matches?.[2].some(place => place.id === b.id));
    const visibleIds = new Set(visibleHouses.map(b => b.id));
    const discoveredBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES].filter((bs) => isExplored(bs.x, bs.z));
    const discoveredProduce = PRODUCE_SHOPS.filter((ps) => isExplored(ps.x, ps.z));
    const discoveredWanderers = STREET_WANDERERS.filter((w) => isExplored(w.pos.x, w.pos.z));

    const special = this.mapListTab === 'special';
    const pulse = (x:number,y:number) => `<g class="atlas-target" transform="translate(${x} ${y})" pointer-events="none" fill="none">
      <circle r="13" stroke="#1b0b22" stroke-width="3"/>
      <circle r="13" stroke="#ffdf81" stroke-width="1.6"/>
      <circle class="atlas-ripple" r="13" stroke="#fff3b3" stroke-width="2"/>
      <path d="M0 -19v5 M0 19v-5 M-19 0h5 M19 0h-5" stroke="#fff5c3" stroke-width="2"/>
    </g>`;
    const discoveredWardsCount = (s.discoveredDistrictIds ?? []).length;
    const isTreeVisibleOnMap = Boolean(s.treeAwakenedSeen || this.store.getMajorCollectedCount() >= 22);
    const zoom = this.mapZoomLevel;
    const vbW = 520 / zoom;
    const vbH = 460 / zoom;
    const playerSvgX = toMapX(s.playerX);
    const playerSvgY = toMapY(s.playerZ);
    const vbX = Math.max(0, Math.min(520 - vbW, playerSvgX - vbW / 2));
    const vbY = Math.max(0, Math.min(460 - vbH, playerSvgY - vbH / 2));
    const svgViewBox = `${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`;

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box map-modal-wide">
          <div class="modal-header">
            <div>
              <div class="modal-title">🗺️ Toronno Cartography</div>
              <small>Map and tower heights © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" style="color:var(--gold-soft)" aria-label="OpenStreetMap contributors">OSM contributors</a> · ODbL</small>
              <div style="font-size:0.86rem;color:var(--text-muted)">
                Fog of Unknowing: <strong style="color:var(--gold)">${exploredPct}% charted</strong>
                · Wards <strong>${discoveredWardsCount}</strong>
                · Houses <strong>${discoveredHouses.length}</strong>
                · Chalk <strong>${(s.readMarginaliaIds ?? []).length}</strong>
                · Payphones <strong>${(s.answeredPayphoneIds ?? []).length}</strong>
                · Cats <strong>${(s.spottedCats ?? []).length}</strong>
              </div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="toronno-map-toolbar">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span style="font-size:0.78rem;color:var(--gold-soft);letter-spacing:0.06em;text-transform:uppercase">Zoom:</span>
                <button class="tab-btn ${zoom === 1 ? 'active' : ''}" style="font-size:0.76rem;padding:4px 10px" data-action="map-zoom" data-zoom="1">1× Full City</button>
                <button class="tab-btn ${zoom === 1.6 ? 'active' : ''}" style="font-size:0.76rem;padding:4px 10px" data-action="map-zoom" data-zoom="1.6">1.6× Ward</button>
                <button class="tab-btn ${zoom === 2.4 ? 'active' : ''}" style="font-size:0.76rem;padding:4px 10px" data-action="map-zoom" data-zoom="2.4">2.4× Close-Up</button>
              </div>
              <div class="toronno-map-legend">
                <span><strong style="color:#fff5da">●</strong> Dillon</span>
                <span><strong style="color:#ffd45c">◎</strong> Sanctuary</span>
                <span><strong style="color:#ffbe6b">■</strong> Bookstore</span>
                <span><strong style="color:#7be396">●</strong> Produce</span>
                <span><strong style="color:#c9a0ff">△</strong> Parlour</span>
                <span><strong style="color:#8cd4ff">◆</strong> House</span>
              </div>
            </div>
            <div class="toronno-map-wrap">
              <div class="toronno-map-canvas-shell">
              <svg viewBox="${svgViewBox}" class="toronno-atlas-svg">
                <defs>
                  <radialGradient id="atlas-bg-grad" cx="50%" cy="44%" r="64%">
                    <stop offset="0%" stop-color="#171022" />
                    <stop offset="68%" stop-color="#0d0814" />
                    <stop offset="100%" stop-color="#06040a" />
                  </radialGradient>
                  <linearGradient id="atlas-lake-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#19335c" stop-opacity="0.86" />
                    <stop offset="48%" stop-color="#10213d" stop-opacity="0.94" />
                    <stop offset="100%" stop-color="#07101f" stop-opacity="0.98" />
                  </linearGradient>
                  <radialGradient id="atlas-player-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="rgba(255,222,130,0.72)" />
                    <stop offset="100%" stop-color="rgba(255,222,130,0)" />
                  </radialGradient>
                  <filter id="fog-blur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                  <filter id="atlas-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.4" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <mask id="fog-of-unknowing-mask">
                    <rect x="0" y="0" width="520" height="460" fill="white" />
                    ${exploredCells
                      .map((cell) => {
                        const sep = cell.indexOf(',');
                        if (sep < 0) return '';
                        const wx = Number(cell.slice(0, sep)) * 32 + 16;
                        const wz = Number(cell.slice(sep + 1)) * 32 + 16;
                        return `<circle cx="${toMapX(wx).toFixed(1)}" cy="${toMapY(wz).toFixed(1)}" r="35" fill="black" filter="url(#fog-blur)" />`;
                      })
                      .join('')}
                    <circle cx="${toMapX(s.playerX).toFixed(1)}" cy="${toMapY(s.playerZ).toFixed(1)}" r="38" fill="black" filter="url(#fog-blur)" />
                  </mask>
                </defs>

                <!-- Illuminated Obsidian Atlas Base -->
                <rect x="0" y="0" width="520" height="460" fill="url(#atlas-bg-grad)" />

                <!-- Delicate Engraved Cartographic Graticule -->
                <g stroke="rgba(232,189,104,0.065)" stroke-width="0.6">
                  <line x1="86" y1="10" x2="86" y2="450" />
                  <line x1="173" y1="10" x2="173" y2="450" />
                  <line x1="260" y1="10" x2="260" y2="450" />
                  <line x1="347" y1="10" x2="347" y2="450" />
                  <line x1="434" y1="10" x2="434" y2="450" />
                  <line x1="10" y1="92" x2="510" y2="92" />
                  <line x1="10" y1="184" x2="510" y2="184" />
                  <line x1="10" y1="276" x2="510" y2="276" />
                  <line x1="10" y1="368" x2="510" y2="368" />
                </g>

                <!-- Nocturnal Cartography Tile Layer -->
                <g opacity="0.46">
                  ${osmTiles
                    .map(
                      (t) =>
                        `<image href="${esc(t.url)}" x="${t.svgX.toFixed(1)}" y="${t.svgY.toFixed(1)}" width="${t.svgW.toFixed(1)}" height="${t.svgH.toFixed(1)}" preserveAspectRatio="none" />`
                    )
                    .join('')}
                </g>

                <!-- Lake Aleister Southern Shoreline & Engraved Water Contours -->
                <rect x="0" y="${lakeLineY.toFixed(1)}" width="520" height="${Math.max(0, 460 - lakeLineY).toFixed(1)}" fill="url(#atlas-lake-grad)" />
                <line x1="0" y1="${lakeLineY.toFixed(1)}" x2="520" y2="${lakeLineY.toFixed(1)}" stroke="#7bb2e0" stroke-width="1.6" opacity="0.88" />
                <line x1="0" y1="${(lakeLineY + 4.5).toFixed(1)}" x2="520" y2="${(lakeLineY + 4.5).toFixed(1)}" stroke="rgba(123,178,224,0.34)" stroke-width="0.9" stroke-dasharray="10 6" />
                <line x1="0" y1="${(lakeLineY + 11).toFixed(1)}" x2="520" y2="${(lakeLineY + 11).toFixed(1)}" stroke="rgba(232,189,104,0.16)" stroke-width="0.7" stroke-dasharray="5 9" />
                <text x="275" y="${Math.min(448, lakeLineY + 26).toFixed(1)}" fill="rgba(196,216,242,0.52)" font-family="Georgia, serif" font-style="italic" font-size="11" letter-spacing="4.2" text-anchor="middle">LAKE ALEISTER</text>

                <!-- Park Groves (Queen's Pentacle Park, Trinity Bellwoods, Allan Gardens) -->
                <g opacity="0.55" style="pointer-events:none">
                  <ellipse cx="${toMapX(-20).toFixed(1)}" cy="${toMapY(-34).toFixed(1)}" rx="15" ry="18" fill="rgba(24,62,44,0.75)" stroke="rgba(116,188,142,0.42)" stroke-width="0.9" />
                  <ellipse cx="${toMapX(-96).toFixed(1)}" cy="${toMapY(24).toFixed(1)}" rx="12" ry="14" fill="rgba(24,62,44,0.68)" stroke="rgba(116,188,142,0.35)" stroke-width="0.8" />
                  <ellipse cx="${toMapX(82).toFixed(1)}" cy="${toMapY(-24).toFixed(1)}" rx="11" ry="11" fill="rgba(24,62,44,0.68)" stroke="rgba(116,188,142,0.35)" stroke-width="0.8" />
                </g>

                <!-- Clean Orthogonal Toronno Street Grid (zero tilted double-line crisscross!) -->
                <g stroke-linecap="round">
                  ${STREETS.map((st) =>
                    st.axis === 'ew'
                      ? `<line x1="${toMapX(st.start).toFixed(1)}" y1="${toMapY(st.coord).toFixed(1)}" x2="${toMapX(st.end).toFixed(1)}" y2="${toMapY(st.coord).toFixed(1)}" stroke="#240812" stroke-width="3.2" opacity="0.62" />
                         <line x1="${toMapX(st.start).toFixed(1)}" y1="${toMapY(st.coord).toFixed(1)}" x2="${toMapX(st.end).toFixed(1)}" y2="${toMapY(st.coord).toFixed(1)}" stroke="#9c243a" stroke-width="1.35" opacity="0.82" />`
                      : `<line x1="${toMapX(st.coord).toFixed(1)}" y1="${toMapY(st.start).toFixed(1)}" x2="${toMapX(st.coord).toFixed(1)}" y2="${toMapY(st.end).toFixed(1)}" stroke="#240812" stroke-width="3.2" opacity="0.62" />
                         <line x1="${toMapX(st.coord).toFixed(1)}" y1="${toMapY(st.start).toFixed(1)}" x2="${toMapX(st.coord).toFixed(1)}" y2="${toMapY(st.end).toFixed(1)}" stroke="#9c243a" stroke-width="1.35" opacity="0.82" />`
                  ).join('')}
                </g>

                <!-- Fog of Unknowing Veil over Unexplored Territory (base map remains faintly visible) -->
                ${
                  !fogRevealed
                    ? `<rect x="0" y="0" width="520" height="460" fill="rgba(7, 4, 14, 0.80)" mask="url(#fog-of-unknowing-mask)" style="pointer-events:none" />`
                    : ''
                }

                <!-- Queen's Pentacle Park Tree of Life Circle (HIDDEN until the Tree has actually awakened!) -->
                ${
                  special && isTreeVisibleOnMap && isExplored(TREE_OF_LIFE_POS.x,TREE_OF_LIFE_POS.z)
                    ? `<circle cx="${toMapX(TREE_OF_LIFE_POS.x)}" cy="${toMapY(TREE_OF_LIFE_POS.z)}" r="13" fill="rgba(232,189,104,0.28)" stroke="#e8bd68" stroke-width="1.6" />
                       <text x="${toMapX(TREE_OF_LIFE_POS.x)}" y="${toMapY(TREE_OF_LIFE_POS.z) + 3}" fill="#ffe49e" font-size="7.5" text-anchor="middle">TREE</text>`
                    : ''
                }

                <!-- Discovered Wandering Philosophers, Psychologists & Hypnotists -->
                ${(special ? discoveredWanderers : []).map((w) => {
                  const wx = toMapX(w.pos.x);
                  const wy = toMapY(w.pos.z);
                  const col = `#${w.accentHex.toString(16).padStart(6, '0')}`;
                  return `<circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="2.6" fill="${col}" stroke="#09070d" stroke-width="0.7" opacity="0.88"><title>${esc(w.discipline==='zen' && !this.store.hasSpokenToNpc(w.id)?'Zen Master':w.name)} (${esc(w.district)})</title></circle>`;
                }).join('')}

                <!-- Discovered Bookstores (Amber Squares) -->
                ${(this.mapListTab === 'books' ? discoveredBookstores : []).map((bs) => {
                  const bx = toMapX(bs.x);
                  const by = toMapY(bs.z);
                  return `<rect x="${bx - 3.5}" y="${by - 3.5}" width="7" height="7" fill="#ffbe6b" stroke="#09070d" stroke-width="1" style="cursor:pointer" data-action="teleport-coords" data-label="${esc(bs.name)}" data-x="${bs.x}" data-z="${bs.z + 4}"><title>📚 ${esc(bs.name)}</title></rect>`;
                }).join('')}

                <!-- Discovered Organic Produce Shops (Green Circles) -->
                ${(this.mapListTab === 'produce' ? discoveredProduce : []).map((ps) => {
                  const px = toMapX(ps.x);
                  const py = toMapY(ps.z);
                  return `<circle cx="${px}" cy="${py}" r="4" fill="#7be396" stroke="#09070d" stroke-width="1" style="cursor:pointer" data-action="teleport-coords" data-x="${ps.x}" data-z="${ps.z + 4}"><title>🥬 ${esc(ps.name)}</title></circle>`;
                }).join('')}

                <!-- Active Random Toronno Thelema Gathering (if discovered) -->
                ${
                  trackedThelemaDoor
                    ? `<g id="map-tracked-thelema" aria-label="Tracked Toronno Thelema gathering">
                        <title>${esc(trackedThelemaSpot!.name)} · Lantern-lit door</title>
                        <circle cx="${toMapX(trackedThelemaDoor.x)}" cy="${toMapY(trackedThelemaDoor.z)}" r="10" fill="rgba(245,197,66,0.3)" stroke="#f5c542" stroke-width="2.2" />
                        <text x="${toMapX(trackedThelemaDoor.x)}" y="${toMapY(trackedThelemaDoor.z) + 3}" fill="#fff" font-size="9" text-anchor="middle">🕯️</text>
                      </g>`
                    : special && thelemaSpot && isExplored(thelemaSpot.x, thelemaSpot.z)
                    ? `<g style="cursor:pointer" data-action="teleport-coords" data-x="${thelemaSpot.x}" data-z="${thelemaSpot.z + 4}">
                        <circle cx="${toMapX(thelemaSpot.x)}" cy="${toMapY(thelemaSpot.z)}" r="9" fill="rgba(245,197,66,0.3)" stroke="#f5c542" stroke-width="1.8" />
                        <text x="${toMapX(thelemaSpot.x)}" y="${toMapY(thelemaSpot.z) + 3}" fill="#fff" font-size="8.5" text-anchor="middle">🍺</text>
                      </g>`
                    : ''
                }

                <!-- The Immaculate Lady's Quiet Lantern Bench (if discovered) -->
                ${
                  special && isExplored(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z)
                    ? `<g style="cursor:pointer" data-action="teleport-coords" data-label="${esc(IMMACULATE_LADY_BENCH_POS.label)}" data-x="${IMMACULATE_LADY_BENCH_POS.x}" data-z="${IMMACULATE_LADY_BENCH_POS.z + 3}">
                        <circle cx="${toMapX(IMMACULATE_LADY_BENCH_POS.x)}" cy="${toMapY(IMMACULATE_LADY_BENCH_POS.z)}" r="6.5" fill="rgba(242,167,184,0.28)" stroke="#f2a7b8" stroke-width="1.5" />
                        <text x="${toMapX(IMMACULATE_LADY_BENCH_POS.x)}" y="${toMapY(IMMACULATE_LADY_BENCH_POS.z) + 3}" fill="#ffd4df" font-size="8" text-anchor="middle">🌹</text>
                      </g>`
                    : ''
                }

                ${special && isExplored(-14,118) ? `<text x="${toMapX(-14)}" y="${toMapY(118)}" data-action="teleport-coords" data-label="Lake Aleister Esplanade" data-x="-14" data-z="118" style="cursor:pointer" text-anchor="middle" font-size="12">⛵</text>` : ''}
                <!-- Discovered Enterable Buildings (Double-Ringed Illuminated Sanctuary Seals) -->
                ${[...landmarks,...CINEMA_BUILDINGS].filter(b => visibleIds.has(b.id)).map((b) => {
                  const bx = toMapX(b.x);
                  const by = toMapY(b.z);
                  return `<g style="cursor:pointer" data-action="teleport-coords" data-x="${mapDoor(b).x}" data-z="${mapDoor(b).z}">
                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="7.2" fill="${esc(b.accentColor)}22" stroke="${esc(b.accentColor)}" stroke-width="0.9" opacity="0.85" />
                    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.6" fill="${esc(b.accentColor)}" stroke="#0b0712" stroke-width="1.3" />
                    <text x="${bx.toFixed(1)}" y="${(by - 9.5).toFixed(1)}" fill="#f6ead6" stroke="#08050d" stroke-width="2.4" paint-order="stroke" font-family="Georgia, serif" font-size="8.2" text-anchor="middle">${esc(b.name.split(' ')[0])}</text>
                  </g>`;
                }).join('')}

                <!-- Discovered Historical Parlours (Triangles) -->
                ${PARLOUR_BUILDINGS.filter(pb => visibleIds.has(pb.id)).map((pb) => {
                  const bx = toMapX(pb.x);
                  const by = toMapY(pb.z);
                  const pDoor = getBuildingDoorPosition(pb);
                  return `<g style="cursor:pointer" data-action="teleport-coords" data-label="${esc(pb.name)}" data-x="${pDoor.x}" data-z="${pDoor.z}">
                    <polygon points="${bx},${by - 5.5} ${bx - 5},${by + 4} ${bx + 5},${by + 4}" fill="${esc(pb.accentColor)}" stroke="#09070d" stroke-width="1.2"><title>△ ${esc(pb.name)}</title></polygon>
                  </g>`;
                }).join('')}

                <!-- Discovered Neighbourhood Houses (Diamonds) -->
                ${NEIGHBOURHOOD_HOUSES.filter(nh => visibleIds.has(nh.id)).map((nh) => {
                  const bx = toMapX(nh.x);
                  const by = toMapY(nh.z);
                  const hDoor = getBuildingDoorPosition(nh);
                  return `<g style="cursor:pointer" data-action="teleport-coords" data-label="${esc(nh.name)}" data-x="${hDoor.x}" data-z="${hDoor.z}">
                    <polygon points="${bx},${by - 4.8} ${bx + 4.8},${by} ${bx},${by + 4.8} ${bx - 4.8},${by}" fill="${esc(nh.accentColor)}" stroke="#09070d" stroke-width="1.1"><title>🏠 ${esc(nh.name)}</title></polygon>
                  </g>`;
                }).join('')}

                <!-- Active Quest, Secret Quest & Pinned Building Map Markers (Toggleable!) -->
                ${(() => {
                  if (!this.showQuestMapPins) return '';
                  const pins: string[] = [];
                  const actCard = s.activeQuestCardId ? this.store.cardMap.get(s.activeQuestCardId) : null;
                  const kind=s.trackedQuestKind ?? (actCard ? 'card' : 'secret');
                  const activeSec = kind==='secret' && s.activeSecretQuestId ? getSecretQuestById(s.activeSecretQuestId) : null;
                  const secretTracked = activeSec && this.store.getSecretQuestStatus(activeSec.id) !== 'completed';
                  const waypoint = this.scene.getWayfinderTarget?.();
                  const pinned = this.pinnedMapBuildingId ? getBuildingById(this.pinnedMapBuildingId) : null;
                  if (pinned) {
                    const door=getBuildingDoorPosition(pinned);
                    pins.push(pulse(toMapX(door.x),toMapY(door.z)));
                  } else if (trackedThelemaDoor) {
                    pins.push(pulse(toMapX(trackedThelemaDoor.x),toMapY(trackedThelemaDoor.z)));
                  } else if (waypoint) {
                    pins.push(pulse(toMapX(waypoint.x),toMapY(waypoint.z)));
                    if(waypoint.source==='visit') pins.push(`<text x="${toMapX(waypoint.x)}" y="${toMapY(waypoint.z)+3}" text-anchor="middle" font-size="10"><title>${esc(waypoint.label)}</title>${waypoint.buildingId===KENNEL.id?'🎸':'🌿'}</text>`);
                  } else if (actCard && !secretTracked && kind!=='none') {
                    const bld = actCard.quest.locationType === 'building' ? getBuildingById(actCard.quest.locationId) : null;
                    const target = bld ? getBuildingDoorPosition(bld) : actCard.quest;
                    const qx = toMapX(target.x);
                    const qy = toMapY(target.z);
                    pins.push(pulse(qx,qy));
                    pins.push(`
                      <g>
                        <circle cx="${qx.toFixed(1)}" cy="${qy.toFixed(1)}" r="12" fill="rgba(255,212,92,0.22)" stroke="#ffd45c" stroke-width="2" />
                        <text x="${qx.toFixed(1)}" y="${(qy - 14).toFixed(1)}" fill="#ffe89e" font-size="8.2" font-weight="700" text-anchor="middle">✦ ${esc(bld ? bld.name : actCard.title)}</text>
                      </g>
                    `);
                  }
                  if (pinned) {
                    const door=getBuildingDoorPosition(pinned);
                    pins.push(`<text x="${toMapX(door.x)}" y="${toMapY(door.z)+25}" fill="#a6e6ff" font-size="8.2" font-weight="700" text-anchor="middle">📍 ${esc(pinned.name)}</text>`);
                  } else if (!trackedThelemaDoor && !waypoint && secretTracked) {
                    const needsEnt =
                      Boolean(activeSec.worldEntity) &&
                      !(s.metSecretEntityIds ?? []).includes(activeSec.worldEntity!.id);
                    const mouse = activeSec.id === MODEST_MOUSE_QUEST_ID ? this.scene.getQuestMouseWorldPos?.(MODEST_MOUSE_RAT_IDX) : null;
                    const pos = mouse ?? (needsEnt && activeSec.worldEntity ? activeSec.worldEntity.pos : activeSec.giverPos);
                    const lbl = needsEnt && activeSec.worldEntity ? activeSec.worldEntity.name : activeSec.giverNpcName;
                    const sx = toMapX(pos.x);
                    const sy = toMapY(pos.z);
                    pins.push(pulse(sx,sy));
                    pins.push(`
                      <g style="cursor:pointer" data-action="teleport-coords" data-label="${esc(lbl)}" data-x="${pos.x}" data-z="${pos.z + 3}">
                        <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="11" fill="${esc(activeSec.accentColor)}33" stroke="${esc(activeSec.accentColor)}" stroke-width="2" />
                        <text x="${sx.toFixed(1)}" y="${(sy - 13).toFixed(1)}" fill="${esc(activeSec.accentColor)}" font-size="8" font-weight="700" text-anchor="middle">✦ ${esc(activeSec.shortTitle)}: ${esc(lbl)}</text>
                      </g>
                    `);
                  }
                  return pins.join('');
                })()}

                <!-- Dillon's Live Position (Illuminated Lantern Marker) -->
                <g filter="url(#atlas-soft-glow)" style="pointer-events:none">
                  <circle cx="${toMapX(s.playerX).toFixed(1)}" cy="${toMapY(s.playerZ).toFixed(1)}" r="15" fill="url(#atlas-player-glow)" />
                  <circle cx="${toMapX(s.playerX).toFixed(1)}" cy="${toMapY(s.playerZ).toFixed(1)}" r="8.2" fill="none" stroke="#f5d380" stroke-width="1.1" stroke-dasharray="2.5 2.5" opacity="0.85" />
                  <circle cx="${toMapX(s.playerX).toFixed(1)}" cy="${toMapY(s.playerZ).toFixed(1)}" r="5.2" fill="#fff5da" stroke="#c92e44" stroke-width="2.2" />
                </g>

                <!-- Engraved 8-Point Golden Compass Rose (Bottom-Left) -->
                <g transform="translate(44,414)" opacity="0.88" style="pointer-events:none">
                  <circle cx="0" cy="0" r="22" fill="rgba(8,6,14,0.68)" stroke="rgba(232,189,104,0.48)" stroke-width="0.9" />
                  <circle cx="0" cy="0" r="18.5" fill="none" stroke="rgba(232,189,104,0.25)" stroke-width="0.6" stroke-dasharray="2 2.5" />
                  <polygon points="0,-16 3,-3 16,0 3,3 0,16 -3,3 -16,0 -3,-3" fill="rgba(232,189,104,0.22)" stroke="#e8bd68" stroke-width="0.8" />
                  <polygon points="0,-16 2.6,-2.6 0,0" fill="#ffe49c" />
                  <polygon points="0,16 -2.6,2.6 0,0" fill="#a87636" />
                  <circle cx="0" cy="0" r="2.2" fill="#fff2d2" stroke="#9e2438" stroke-width="0.9" />
                  <text x="0" y="-19.5" fill="#f7da92" font-family="Georgia, serif" font-size="7.5" font-weight="700" text-anchor="middle">N</text>
                  <text x="0" y="27" fill="rgba(232,189,104,0.72)" font-family="Georgia, serif" font-size="6.4" text-anchor="middle">S</text>
                  <text x="23" y="2.4" fill="rgba(232,189,104,0.72)" font-family="Georgia, serif" font-size="6.4" text-anchor="middle">E</text>
                  <text x="-23" y="2.4" fill="rgba(232,189,104,0.72)" font-family="Georgia, serif" font-size="6.4" text-anchor="middle">W</text>
                </g>

                <!-- Ornate Double Brass Filigree Border & Corner Brackets -->
                <g fill="none" style="pointer-events:none">
                  <rect x="3" y="3" width="514" height="454" rx="5" stroke="rgba(232,189,104,0.44)" stroke-width="1" />
                  <rect x="7" y="7" width="506" height="446" rx="3" stroke="rgba(232,189,104,0.18)" stroke-width="0.7" />
                  <path d="M 7 24 L 7 7 L 24 7 M 496 7 L 513 7 L 513 24 M 7 436 L 7 453 L 24 453 M 496 453 L 513 453 L 513 436" stroke="#e8bd68" stroke-width="1.6" />
                </g>
              </svg>
              </div>

              <div class="toronno-map-sidebar">
                <div class="map-pin-row">
                  <span>Places passed</span>
                  <button class="tab-btn ${this.showQuestMapPins ? 'active' : ''}" aria-pressed="${this.showQuestMapPins}" data-action="toggle-map-quest-pins">📍 Quest Pins: ${this.showQuestMapPins ? 'ON' : 'OFF'}</button>
                </div>
                <div class="map-place-filters">
                  <button class="tab-btn ${this.mapListTab === 'houses' ? 'active' : ''}" style="font-size:0.74rem;padding:5px 6px" data-action="map-list-tab" data-tab="houses">All buildings (${discoveredHouses.length})</button>
                  ${buildingFilters.map(([id,label,places]) => `<button class="tab-btn ${this.mapListTab === id ? 'active' : ''}" style="font-size:0.74rem;padding:5px 6px" data-action="map-list-tab" data-tab="${id}">${label} (${discoveredHouses.filter(b => places.some(p => p.id === b.id)).length})</button>`).join('')}
                  <button class="tab-btn ${this.mapListTab === 'books' ? 'active' : ''}" style="font-size:0.74rem;padding:5px 6px" data-action="map-list-tab" data-tab="books">📚 Books (${discoveredBookstores.length})</button>
                  <button class="tab-btn ${this.mapListTab === 'produce' ? 'active' : ''}" style="font-size:0.74rem;padding:5px 6px" data-action="map-list-tab" data-tab="produce">🥬 Produce (${discoveredProduce.length})</button>
                  <button class="tab-btn ${this.mapListTab === 'special' ? 'active' : ''}" style="font-size:0.74rem;padding:5px 6px" data-action="map-list-tab" data-tab="special">✦ People &amp; places</button>
                </div>
                <div style="flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding:2px 6px 18px 2px">
                  ${(() => {
                    const rowStyle =
                      'text-align:left;text-transform:none;letter-spacing:0.01em;font-size:0.82rem;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;line-height:1.3';
                    if (this.mapListTab === 'houses' || matches) {
                      const sorted = [...visibleHouses].sort(
                        (a, b) => Math.hypot(a.x - s.playerX, a.z - s.playerZ) - Math.hypot(b.x - s.playerX, b.z - s.playerZ)
                      );
                      const hintNote = `<div style="font-size:0.78rem;color:var(--text-muted);padding:4px 2px 6px">${visibleHouses.length} ${matches?.[1].toLowerCase() ?? "buildings"} found. Pass more doorways to reveal them here.</div>`;
                      return (
                        hintNote +
                        sorted
                          .map((b) => {
                            const door = mapDoor(b);
                            const dist = Math.round(Math.hypot(b.x - s.playerX, b.z - s.playerZ));
                            const distName = DISTRICTS.find((d) => d.id === b.districtId)?.name ?? '';
                            return `<button class="btn-secondary" style="${rowStyle};border-left:3px solid ${esc(b.accentColor)}" data-action="teleport-coords" data-label="${esc(b.name)}" data-x="${door.x}" data-z="${door.z}">
                              <span><strong>${esc(b.name)}</strong><br/><span style="font-size:0.72rem;color:var(--text-muted)">${esc(distName)}</span></span>
                              <span style="font-size:0.72rem;color:var(--gold-soft);white-space:nowrap">${dist}m</span>
                            </button>`;
                          })
                          .join('')
                      );
                    }
                    if (this.mapListTab === 'books') {
                      const allBs = [...discoveredBookstores].sort(
                        (a, b) => Math.hypot(a.x - s.playerX, a.z - s.playerZ) - Math.hypot(b.x - s.playerX, b.z - s.playerZ)
                      );
                      if (allBs.length === 0) {
                        return `<div class="item-card" style="font-size:0.82rem;color:var(--text-muted)">No bookstores discovered yet. Wander nearby avenues to uncover them.</div>`;
                      }
                      return allBs
                        .map((bs) => {
                          const dist = Math.round(Math.hypot(bs.x - s.playerX, bs.z - s.playerZ));
                          return `<button class="btn-secondary" style="${rowStyle}" data-action="teleport-coords" data-label="${esc(bs.name)}" data-x="${bs.x}" data-z="${bs.z + 4}">
                            <span>📚 <strong>${esc(bs.name)}</strong><br/><span style="font-size:0.72rem;color:var(--text-muted)">${esc(bs.streetLabel)}</span></span>
                            <span style="font-size:0.72rem;color:var(--gold-soft);white-space:nowrap">${dist}m</span>
                          </button>`;
                        })
                        .join('');
                    }
                    if (this.mapListTab === 'produce') {
                      const sorted = [...discoveredProduce].sort(
                        (a, b) => Math.hypot(a.x - s.playerX, a.z - s.playerZ) - Math.hypot(b.x - s.playerX, b.z - s.playerZ)
                      );
                      if (sorted.length === 0) {
                        return `<div class="item-card" style="font-size:0.82rem;color:var(--text-muted)">No produce stands discovered yet. Explore Kensing-Tome and nearby lanes.</div>`;
                      }
                      return sorted
                        .map((ps) => {
                          const dist = Math.round(Math.hypot(ps.x - s.playerX, ps.z - s.playerZ));
                          return `<button class="btn-secondary" style="${rowStyle}" data-action="teleport-coords" data-label="${esc(ps.name)}" data-x="${ps.x}" data-z="${ps.z + 4}">
                            <span>🥬 <strong>${esc(ps.name)}</strong><br/><span style="font-size:0.72rem;color:var(--text-muted)">${esc(ps.streetLabel)}</span></span>
                            <span style="font-size:0.72rem;color:var(--gold-soft);white-space:nowrap">${dist}m</span>
                          </button>`;
                        })
                        .join('');
                    }
                    // Discovered landmarks only!
                    const ladyFound = isExplored(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z);
                    const treeFound = isExplored(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z);
                    const lakeFound = isExplored(-14, 118);
                    const ladyDist = Math.round(Math.hypot(IMMACULATE_LADY_BENCH_POS.x - s.playerX, IMMACULATE_LADY_BENCH_POS.z - s.playerZ));
                    const treeDist = Math.round(Math.hypot(TREE_OF_LIFE_POS.x - s.playerX, TREE_OF_LIFE_POS.z - s.playerZ));
                    const rows: string[] = [];
                    if (thelemaSpot && isExplored(thelemaSpot.x, thelemaSpot.z)) {
                      rows.push(`<button class="btn-primary" style="${rowStyle}" data-action="teleport-coords" data-label="Toronno Thelema Gathering" data-x="${thelemaSpot.x}" data-z="${thelemaSpot.z + 4}">
                        <span>🍺 <strong>Toronno Thelema Gathering</strong><br/><span style="font-size:0.72rem;opacity:0.85">${esc(thelemaSpot.name)}</span></span>
                        <span style="font-size:0.72rem;white-space:nowrap">${Math.round(Math.hypot(thelemaSpot.x - s.playerX, thelemaSpot.z - s.playerZ))}m</span>
                      </button>`);
                    }
                    if (ladyFound) {
                      rows.push(`<button class="btn-secondary" style="${rowStyle};border-color:rgba(242,167,184,0.45);color:#ffdce5" data-action="teleport-coords" data-label="${esc(IMMACULATE_LADY_BENCH_POS.label)}" data-x="${IMMACULATE_LADY_BENCH_POS.x}" data-z="${IMMACULATE_LADY_BENCH_POS.z + 3}">
                        <span>🌹 <strong>${esc(IMMACULATE_LADY_BENCH_POS.label)}</strong><br/><span style="font-size:0.72rem;opacity:0.78">Quiet Alcove</span></span>
                        <span style="font-size:0.72rem;white-space:nowrap">${ladyDist}m</span>
                      </button>`);
                    }
                    if (treeFound) {
                      rows.push(`<button class="btn-secondary" style="${rowStyle}" data-action="teleport-coords" data-label="Queen's Pentacle Park" data-x="${TREE_OF_LIFE_POS.x}" data-z="${TREE_OF_LIFE_POS.z + 12}">
                        <span>🌳 <strong>Queen's Pentacle Park</strong><br/><span style="font-size:0.72rem;color:var(--text-muted)">Tree of Life Plaza</span></span>
                        <span style="font-size:0.72rem;color:var(--gold-soft);white-space:nowrap">${treeDist}m</span>
                      </button>`);
                    }
                    if (lakeFound) {
                      rows.push(`<button class="btn-secondary" style="${rowStyle}" data-action="teleport-coords" data-label="Lake Aleister Esplanade" data-x="-14" data-z="118">
                        <span>⛵ <strong>Lake Aleister Esplanade</strong><br/><span style="font-size:0.72rem;color:var(--text-muted)">Southern Waterfront</span></span>
                        <span style="font-size:0.72rem;color:var(--gold-soft);white-space:nowrap">${Math.round(Math.hypot(-14 - s.playerX, 118 - s.playerZ))}m</span>
                      </button>`);
                    }
                    if (rows.length === 0) {
                      return `<div class="item-card" style="font-size:0.82rem;color:var(--text-muted)">Walk outward through Toronno to uncover parks, piers, alcoves, and gatherings.</div>`;
                    }
                    return rows.join('');
                  })()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderTutorialTracker(): string {
    const s = this.store.state;
    if (this.tutorialDismissed || s.phase === 'title' || s.phase === 'modern_toronto') return '';
    // Keep opening minutes serene and unhurried: wait until Dillon has walked a bit before offering gentle guidance.
    if (s.totalStepsInBlood < 10) return '';

    const hasPhone =
      s.totalStepsInBlood >= 14 ||
      s.collectedCardIds.length > 0 ||
      Object.keys(s.inventory).length >= 3 ||
      s.currentBuildingId !== null ||
      this.phoneOpen;
    const steps: { label: string; done: boolean }[] = [
      {
        label: 'Stroll the wet cobblestones and pick up 1 glowing relic or poultry on the street',
        done: s.collectedWorldSpawnKeys.length >= 1
      },
      {
        label: 'Step through a glowing doorway or speak with a robed Keeper',
        done: this.tutorialSpokeToNpc || s.currentBuildingId !== null
      }
    ];
    // Never mention the Phone until it has actually unlocked in Dillon's pocket!
    if (hasPhone) {
      steps.push({
        label: 'Check your Phone and say hello to @coalbucket in Disbar',
        done: this.tutorialOpenedPhone || s.readCoalbucketIds.length >= 1
      });
    }
    steps.push(
      {
        label: 'Claim Atu XXI: The Universe (first rung of the XXI to 0 Path)',
        done: s.collectedCardIds.includes('major_21')
      },
      {
        label: 'Browse a bookstore, visit the immaculate Lady’s bench, or click a passing cat, mouse, or crow',
        done:
          this.tutorialVisitedSecretOrShop ||
          s.ownedBookIds.length >= 1 ||
          (s.candlesLitForImmaculateLady ?? 0) >= 1
      }
    );

    const doneCount = steps.filter((st) => st.done).length;
    if (doneCount >= steps.length) return '';
    const nextStep = steps.find((st) => !st.done)!;
    const pct = Math.round((doneCount / steps.length) * 100);

    return `
      <div id="tutorial-tracker" class="hud-card quest-banner" style="border-left-color:#8ad8ff;margin-top:6px">
        <div class="quest-banner-title">
          <span>📖 Quiet Suggestion (${doneCount + 1}/${steps.length})</span>
          <div style="display:flex;gap:5px;align-items:center">
            <button class="btn-secondary" style="font-size:0.76rem;padding:3px 8px" data-action="open-tutorial">Guide</button>
            <button type="button" class="hud-collapse-icon-btn" data-action="toggle-hud-quests-collapse" title="Collapse Quest &amp; Pointer HUD" aria-label="Collapse Guide HUD">▾</button>
            ${modalClose('Hide Guide', 'dismiss-tutorial')}
          </div>
        </div>
        <div style="height:4px;background:rgba(255,255,255,0.08);border-radius:3px;overflow:hidden;margin:5px 0 6px">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#8ad8ff,#e8bd68)"></div>
        </div>
        <div class="quest-banner-meta" style="color:#eef6ff;font-size:0.76rem">
          <strong>Next:</strong> ${esc(nextStep.label)}
        </div>
      </div>
    `;
  }

  private buildChecklistSteps(card: TarotCard): string[] {
    const s=this.store.state;
    const req = this.store.checkRitualRequirements(card.id);
    const giver = this.store.npcMap.get(card.quest.giverNpcId);
    const bld =
      card.quest.locationType === 'building' ? getBuildingById(card.quest.locationId) : null;
    const where = bld ? bld.name : getDistrictAt(card.quest.x, card.quest.z).name;

    const steps: string[] = [];
    for (const itemId of card.quest.requiredItemIds ?? []) {
      const item = this.store.itemMap.get(itemId);
      if (!item) continue;
      const have = (s.inventory[itemId] ?? 0) > 0;
      const loc = item.spawnLocations[0]?.locationLabel ?? 'the streets';
      steps.push(
        `<li style="margin:4px 0;color:${have ? '#7ce6a4' : '#ffe3a8'}">${have ? '✓' : '○'} <strong>${esc(item.name)}</strong> ${have ? '(Collected)' : `(Find at <em>${esc(loc)}</em>)`}</li>`
      );
    }
    if ((card.quest.chickenCost ?? 0) > 0) {
      const need = card.quest.chickenCost ?? 0;
      const have = s.chickenCount >= need;
      steps.push(
        `<li style="margin:4px 0;color:${have ? '#7ce6a4' : '#ffe3a8'}">${have ? '✓' : '○'} <strong>Poultry (${Math.min(s.chickenCount, need)}/${need})</strong> ${have ? '(Ready)' : '(Pick up on streets or take a Midnight Poultry Errand)'}</li>`
      );
    }
    for (const a of req.missingAspects) {
      steps.push(
        `<li style="margin:4px 0;color:#ffbe85">○ <strong>${esc(ASPECT_META[a.aspect].name.split(' ')[0])} ${a.have}/${a.need}</strong> (Collect street relics or perform a sanctuary alignment)</li>`
      );
    }
    steps.push(
      `<li style="margin:4px 0;color:${req.ready ? '#7ce6a4' : 'var(--text-main)'}">${req.ready ? '★' : '○'} Speak with <strong>${esc(giver?.name ?? 'Guardian')}</strong> at <strong>${esc(where)}</strong> and complete the ritual</li>`
    );
    return steps;
  }

  private renderQuestLogModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'quest_log' }>;
    const s = this.store.state;
    const collected = this.store.getCollectedSet();
    const majorCount = this.store.getMajorCollectedCount();
    const minorCount = this.store.getMinorCollectedCount();
    const nextMajor = this.store.getNextMajorArcana();
    const announcedThelema = this.getAnnouncedThelemaSpot();

    const shift=getNobleById(String(s.patchFlags?.shiftTarget));
    const phone=PAYPHONE_SPOTS.find(p=>p.id===s.patchFlags?.wireTarget);
    const discoveredSet = new Set(s.discoveredQuestCardIds ?? []);
    const formatSideStepsForCard = (card: TarotCard): string => {
      const hasDiscovered =
        discoveredSet.has(card.id) || this.store.hasSpokenToNpc(card.quest.giverNpcId);
      const bld =
        card.quest.locationType === 'building' ? getBuildingById(card.quest.locationId) : null;
      const ward = getDistrictAt(card.quest.x, card.quest.z).name;
      const suitHint =
        card.suit === 'wands'
          ? 'a thread of ember and Will'
          : card.suit === 'cups'
            ? 'a hush of dark water and Cup'
            : card.suit === 'swords'
              ? 'a sharp breath of Air and Blade'
              : 'a heavy weight of stone and Disk';

      // Keep Smaller Arcana opaque & atmospheric: never spoil exact items/guardians up front!
      if (!hasDiscovered) {
        return `
          <div style="margin:6px 0 4px;font-size:0.88rem;line-height:1.5;color:#e6d9c2;font-style:italic">
            Rumour ties ${suitHint} to somewhere in <strong>${esc(ward)}</strong>. Listen to the ward's strangers and inspect its doorways — its true price only reveals itself in person.
          </div>
        `;
      }

      const steps = this.buildChecklistSteps(card);
      return `
        <div style="margin:6px 0 4px;font-size:0.88rem;line-height:1.48;color:#e6d9c2">
          A keeper in <strong>${esc(bld ? bld.name : ward)}</strong> hinted at ${suitHint}.
        </div>
        <details class="lore-disclosure" style="margin:4px 0 6px">
          <summary style="font-size:0.78rem">Optional: Review notes from what you heard (${steps.length})</summary>
          <ul style="margin:6px 0 4px 18px;padding:0;font-size:0.86rem;line-height:1.48">${steps.join('')}</ul>
        </details>
      `;
    };

    let tabBody = '';
    if (m.tab === 'main') {
      const mainSteps = nextMajor ? this.buildChecklistSteps(nextMajor) : [];
      const revealedCount = Math.max(1, Math.min(mainSteps.length, (m.hintStep ?? 0) + 1));
      const hasMoreHints = mainSteps.length > revealedCount;
      const isMainTracked =
        Boolean(nextMajor) &&
        s.activeQuestCardId === nextMajor!.id &&
        (s.trackedQuestKind ?? 'card') === 'card';
      const isMainAbandoned = Boolean(nextMajor && (s.abandonedQuestCardIds ?? []).includes(nextMajor.id));
      const nextCardHtml = nextMajor
        ? `
          <div class="rpg-dialog-card" style="border-left-color:var(--gold)">
            <div class="rpg-speaker-name">
              <span>✦ Current Main Thread (Step #${nextMajor.mainOrder} of 22)</span>
              <span style="font-size:0.8rem">${isMainTracked ? '★ TRACKED ON HUD' : isMainAbandoned ? 'ABANDONED (RE-PICKABLE)' : 'UNTRACKED'}</span>
            </div>
            <div style="font-size:0.96rem;color:var(--text-main);margin-bottom:6px">${esc(nextMajor.quest.summary)}</div>
            <ul style="margin:8px 0 10px 18px;padding:0;font-size:0.9rem;line-height:1.5">${mainSteps.slice(0, revealedCount).join('')}</ul>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${
                hasMoreHints
                  ? `<button class="btn-secondary" style="font-size:0.84rem;padding:7px 14px" data-action="quest-log-hint-next">Reveal next hint (${revealedCount}/${mainSteps.length}) →</button>`
                  : ''
              }
              ${
                isMainTracked
                  ? `<button class="btn-secondary" style="font-size:0.84rem;padding:7px 14px" data-action="untrack-quest">✕ Untrack from HUD</button>`
                  : `<button class="btn-primary" style="font-size:0.86rem;padding:8px 16px" data-action="track-card" data-card="${esc(nextMajor.id)}">${isMainAbandoned ? '↻ Pick Up & Track' : '🧭 Track on HUD & Map'}</button>`
              }
              ${
                !isMainAbandoned
                  ? `<button class="btn-secondary" style="font-size:0.8rem;padding:6px 12px;opacity:0.86" data-action="abandon-card" data-card="${esc(nextMajor.id)}">Abandon</button>`
                  : ''
              }
              ${
                nextMajor.quest.locationType === 'building'
                  ? `<button class="btn-secondary" data-action="pin-building-on-map" data-building="${esc(nextMajor.quest.locationId)}">📍 Show on Map</button>`
                  : ''
              }
              <button class="btn-secondary" data-action="fast-travel-active">🧭 Point Way</button>
            </div>
          </div>
        `
        : `
          <div class="rpg-dialog-card" style="border-left-color:#7ce6a4">
            <div class="rpg-speaker-name" style="color:#7ce6a4"><span>✦ All 22 Main Steps Complete</span></div>
            <div class="rpg-dialog-line">The Qabalistic Tree of Life has risen in Toronno. Follow the remaining Side Threads (${minorCount}/56) to see what lies past the long night.</div>
          </div>
        `;

      const roadmapHtml = this.store.majorCards
        .map((c) => {
          const done = collected.has(c.id);
          const isCurrent = nextMajor?.id === c.id;
          const giver = this.store.npcMap.get(c.quest.giverNpcId);
          return `
            <div class="item-card" style="padding:9px 12px;border-color:${isCurrent ? 'var(--gold)' : done ? 'rgba(124,230,164,0.4)' : 'rgba(232,189,104,0.18)'};opacity:${done || isCurrent ? '1' : '0.72'}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <strong style="color:${isCurrent ? 'var(--gold)' : done ? '#7ce6a4' : 'var(--text-main)'}">
                  ${done ? `✓ #${c.mainOrder} ${esc(c.romanOrRank)} ${esc(c.title)}` : isCurrent ? `▶ Step #${c.mainOrder}: Active Thread` : `🔒 Step #${c.mainOrder}: Unrevealed`}
                </strong>
                <span style="font-size:0.82rem;color:var(--text-muted)">${done || isCurrent ? `${esc(giver?.name ?? '')} | ${esc(c.quest.locationType === 'building' ? (getBuildingById(c.quest.locationId)?.name ?? '') : getDistrictAt(c.quest.x, c.quest.z).name)}` : '???'}</span>
              </div>
            </div>
          `;
        })
        .join('');

      tabBody = `
        ${nextCardHtml}
        <div style="font-size:0.86rem;color:var(--gold-soft);margin:12px 0 8px">Ascending Path of the 22 Trumps (XXI The Universe to 0 The Fool):</div>
        <div style="display:flex;flex-direction:column;gap:6px;padding-right:4px">
          ${roadmapHtml}
        </div>
      `;
    } else if (m.tab === 'side') {
      const sideCards = this.store.minorCards.filter((c) => {
        const done = collected.has(c.id);
        if (m.sideFilter === 'done') return done;
        if (done) return false;
        if (m.sideFilter === 'ready') return this.store.checkRitualRequirements(c.id).ready;
        return true;
      });
      const readyCount = this.store.minorCards.filter(
        (c) => !collected.has(c.id) && this.store.checkRitualRequirements(c.id).ready
      ).length;

      tabBody = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
          <button class="tab-btn ${m.sideFilter === 'ready' ? 'active' : ''}" data-action="quest-log-filter" data-filter="ready">★ Ready Now (${readyCount})</button>
          <button class="tab-btn ${m.sideFilter === 'active' ? 'active' : ''}" data-action="quest-log-filter" data-filter="active">○ Remaining (${56 - minorCount})</button>
          <button class="tab-btn ${m.sideFilter === 'done' ? 'active' : ''}" data-action="quest-log-filter" data-filter="done">✓ Completed (${minorCount})</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-right:4px">
          ${
            sideCards.length === 0
              ? `<div class="item-card">No Minor Arcana quests in this filter right now. Switch to <strong>Remaining</strong> to browse open threads.</div>`
              : sideCards
                  .map((c) => {
                    const done = collected.has(c.id);
                    const isTracked = s.activeQuestCardId === c.id && (s.trackedQuestKind ?? 'card') === 'card';
                    const isAbandoned = (s.abandonedQuestCardIds ?? []).includes(c.id);
                    return `
                      <div class="item-card" style="border-color:${isTracked ? 'var(--gold)' : 'rgba(232,189,104,0.26)'}">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                          <strong style="color:#ffd88c;font-family:var(--font-serif);font-size:1rem">
                            ${done ? `✓ ${esc(c.romanOrRank)}: ${esc(c.title)}` : `◈ Side Thread (${esc(c.suit.toUpperCase())})${isAbandoned ? ' · Abandoned' : ''}`}
                          </strong>
                          ${
                            !done
                              ? `<div style="display:flex;gap:6px;flex-wrap:wrap">
                                   ${
                                     isTracked
                                       ? `<button class="btn-secondary" style="font-size:0.76rem;padding:4px 10px" data-action="untrack-quest">✕ Untrack</button>`
                                       : `<button class="btn-secondary" style="font-size:0.78rem;padding:4px 10px" data-action="track-card" data-card="${esc(c.id)}">${isAbandoned ? '↻ Pick Up & Track' : '🧭 Track'}</button>`
                                   }
                                   ${!isAbandoned ? `<button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px;opacity:0.84" data-action="abandon-card" data-card="${esc(c.id)}">Abandon</button>` : ''}
                                   ${c.quest.locationType === 'building' ? `<button class="btn-secondary" style="font-size:0.76rem;padding:4px 9px" data-action="pin-building-on-map" data-building="${esc(c.quest.locationId)}">📍 Map</button>` : ''}
                                 </div>`
                              : `<span style="color:#7ce6a4;font-size:0.84rem">Bound</span>`
                          }
                        </div>
                        ${done ? `<div style="font-size:0.86rem;color:var(--text-muted);margin-top:4px">${esc(c.personalInsight)}</div>` : formatSideStepsForCard(c)}
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
      `;
    } else if (m.tab === 'secret') {
      const abandonedSecretSet = new Set(s.abandonedSecretQuestIds ?? []);
      const discovered = SECRET_QUESTS.filter(
        (sq) => this.store.getSecretQuestStatus(sq.id) !== 'not_started' || abandonedSecretSet.has(sq.id)
      );
      const rapFeudStep = this.store.getRapFeudStep();
      const rapFeudInfo = getRapFeudStatusSummary(rapFeudStep);
      const rapFeudCardHtml =
        rapFeudStep > 0
          ? `
            <div class="item-card" style="border-left:4px solid #ffae42;border-color:#ffae4277">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <strong style="color:#ffcf70;font-family:var(--font-serif);font-size:1rem">
                  ${rapFeudStep >= RAP_FEUD_COMPLETE_STEP ? '✓' : '🎤'} Arcane Rap Feud: 6ixxer the Drake vs. Hairy Magg
                </strong>
                ${
                  rapFeudStep >= RAP_FEUD_COMPLETE_STEP
                    ? `<span style="color:#7be396;font-size:0.82rem">📖 ${esc(RAP_FEUD_BOOK.title)}</span>`
                    : `<span style="color:#ffd88c;font-size:0.82rem">In Progress</span>`
                }
              </div>
              <div style="font-size:0.86rem;color:#ffe6a8;margin-top:5px">
                ${esc(rapFeudInfo.objective)}
                ${rapFeudStep < RAP_FEUD_COMPLETE_STEP ? `<button class="btn-secondary" data-action="guide-feud">🧭 Round ${rapFeudInfo.roundNumber} / ${RAP_FEUD_ROUNDS.length} · Find ${rapFeudInfo.status==='go_to_hairy'?'Hairy Magg':'6ixxer'}</button>` : ''}
              </div>
            </div>
          `
          : '';
      tabBody =
        discovered.length === 0 && rapFeudStep === 0 && this.store.getMajorCollectedCount()<22
          ? `<div class="item-card" style="color:var(--text-muted);font-style:italic;padding:18px;text-align:center">Nothing recorded yet. Some things in Toronno are only found by listening.</div>`
          : `
        <div style="display:flex;flex-direction:column;gap:8px;padding-right:4px">
          ${this.store.getMajorCollectedCount()>=22 ? `<div class="item-card" style="border-left:3px solid #efb667">
            <strong>Ordo Templi Orientis</strong>
            <p>Queen’s Park · South door of the Legislature. Six portraits hang in an empty hall. Touch a frame and let Dillon think aloud.</p>
            <button class="btn-secondary" data-action="guide-ordo">Show the way</button>
          </div>` : ''}
          ${rapFeudCardHtml}
          ${discovered
            .map((sq) => {
              const st = this.store.getSecretQuestStatus(sq.id);
              const isAbandoned = st === 'not_started' && abandonedSecretSet.has(sq.id);
              const stepNum = this.displaySecretStep(sq.id);
              const isTracked = s.activeSecretQuestId === sq.id && (s.trackedQuestKind ?? 'card') === 'secret';
              const visibleSteps =
                st === 'completed'
                  ? sq.steps
                  : sq.steps.filter((step) => step.stepNumber <= stepNum);
              return `
              <div class="item-card" style="border-left:4px solid ${esc(sq.accentColor)};border-color:${esc(sq.accentColor)}77">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <strong style="color:${esc(sq.accentColor)};font-family:var(--font-serif);font-size:1rem">
                    ${st === 'completed' ? '✓' : '✦'} ${esc(sq.title)}${isAbandoned ? ' (Abandoned)' : ''}
                  </strong>
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    ${
                      st === 'active'
                        ? `${
                            isTracked
                              ? `<button class="btn-secondary" style="font-size:0.76rem;padding:4px 10px" data-action="untrack-quest">✕ Untrack</button>`
                              : `<button class="btn-secondary" style="font-size:0.76rem;padding:4px 10px" data-action="track-secret-quest" data-secret="${esc(sq.id)}">🧭 Track</button>`
                          }
                           <button class="btn-secondary" style="font-size:0.78rem;padding:4px 10px" data-action="walk-secret-active" data-secret="${esc(sq.id)}">🧭 Point Way</button>
                           <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px;opacity:0.84" data-action="abandon-secret-quest" data-secret="${esc(sq.id)}">Abandon</button>`
                        : isAbandoned
                          ? `<button class="btn-primary" style="font-size:0.78rem;padding:5px 12px" data-action="track-secret-quest" data-secret="${esc(sq.id)}">↻ Pick Up Again</button>`
                          : `<span style="color:#7be396;font-size:0.82rem">📖 ${esc(sq.rewardBook.title)}</span>`
                    }
                  </div>
                </div>
                <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px">${esc(sq.tagline)}</div>
                <ul style="margin:6px 0 2px 18px;padding:0;font-size:0.86rem;line-height:1.45">
                  ${visibleSteps
                    .map((step) => {
                      const done = st === 'completed' || step.stepNumber < stepNum;
                      return `<li style="color:${done ? '#7be396' : '#ffe6a8'}">${done ? '✓' : '▸'} ${esc(step.objective)}</li>`;
                    })
                    .join('')}
                </ul>
              </div>
            `;
            })
            .join('')}
        </div>
      `;
    } else if (m.tab === 'met') {
      const metList = this.getMetPeopleEntries();

      if (metList.length === 0) {
        tabBody = `<div class="item-card" style="color:var(--text-muted);font-style:italic;padding:18px;text-align:center">You have not learned anyone's name yet. Strangers keep their names to themselves until Dillon actually speaks with them.</div>`;
      } else {
        const groups = Array.from(new Set(metList.map((e) => e.group)));
        tabBody = `
          <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:8px">
            People Dillon has spoken with (<strong style="color:var(--gold)">${metList.length}</strong>).
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;padding-right:4px">
            ${groups
              .map((grp) => {
                const members = metList.filter((e) => e.group === grp);
                return `
                  <div style="font-size:0.78rem;color:var(--gold-soft);text-transform:uppercase;letter-spacing:0.06em;margin-top:4px">${esc(grp)} (${members.length})</div>
                  ${members
                    .map(
                      (entry) => `
                      <div class="item-card" style="padding:8px 11px;border-left:3px solid rgba(232,189,104,0.55)">
                        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                          <strong style="color:#ffe4a8">${esc(entry.name)}</strong>
                          <span style="font-size:0.78rem;color:var(--text-muted)">📍 ${esc(entry.where)}</span>
                        </div>
                        <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px">${esc(entry.role)}</div>
                      </div>
                    `
                    )
                    .join('')}
                `;
              })
              .join('')}
          </div>
        `;
      }
    } else if (m.tab === 'musings') {
      const musings = [...(s.musingLog ?? [])].reverse();
      tabBody =
        musings.length === 0
          ? `<div class="item-card" style="color:var(--text-muted);font-style:italic;padding:18px;text-align:center">No walking musings recorded yet. Wander the streets of Toronno or click crows, cats, and mice to hear Dillon's passing thoughts.</div>`
          : `
            <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:8px">Every passing thought, crow whisper, bookstore sigh, and late-night observation is saved here (${musings.length} recorded).</div>
            <div style="display:flex;flex-direction:column;gap:8px;padding-right:4px">
              ${musings
                .map(
                  (entry) => `
                    <div class="item-card" style="border-left:3px solid rgba(232,189,104,0.62)">
                      <div style="display:flex;justify-content:space-between;gap:8px;font-size:0.8rem;color:var(--gold-soft);margin-bottom:4px">
                        <span>📍 ${esc(entry.district)}</span>
                        <span>${esc(entry.at)}</span>
                      </div>
                      <div style="font-family:var(--font-serif);font-style:italic;font-size:0.98rem;line-height:1.52;color:#f8e8c8">${esc(entry.text)}</div>
                    </div>
                  `
                )
                .join('')}
            </div>
          `;
    } else {
      const remainingMiracles = BUILDINGS.filter((b) => !s.miraclesPerformed.includes(b.id));
      tabBody = `
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="item-card" style="border-color:rgba(217,67,82,0.5)">
            <strong style="color:#ffd88c;font-family:var(--font-serif);font-size:1.02rem">🍗 Midnight Poultry Errands &amp; Vegetarian Economy</strong>
            <div style="font-size:0.9rem;line-height:1.52;margin:6px 0 10px">
              Pick up unfeathered poultry on the streets or run errands, then <strong>sell it for $14 CAD each</strong> at any bookstore or produce stand. Dillon buys vegetarian food and rare books rather than meat.
              <div style="color:var(--gold);margin-top:4px">Cash: <strong>$${s.dollars ?? 0}</strong> | Poultry: <strong>🍗 ${s.chickenCount}</strong> | Books: <strong>${s.ownedBookIds.length}</strong> | Produce: <strong>${s.ownedProduceIds.length}</strong></div>
            </div>
            <button class="btn-primary" style="font-size:0.86rem;padding:7px 14px" data-action="open-poultry-mission">🍗 Start a Midnight Poultry Errand</button>
          </div>
          <div class="item-card">
            <strong style="color:#ffd88c;font-family:var(--font-serif);font-size:1.02rem">🕯️ Sanctuary Alignments (${s.miraclesPerformed.length} aligned)</strong>
            <div style="font-size:0.88rem;color:var(--text-muted);margin-top:4px">
              Enter buildings and click the glowing altar inside to gain Occult Aspect bonuses and relics.
              ${
                remainingMiracles.length > 0
                  ? `<div style="margin-top:6px;color:var(--text-main)">Nearby unaligned sanctuaries: ${remainingMiracles
                      .slice(0, 4)
                      .map((b) => `<strong>${esc(b.name)}</strong>`)
                      .join(', ')}</div>`
                  : `<div style="margin-top:6px;color:#7ce6a4">✓ Every sanctuary in Toronno is aligned.</div>`
              }
            </div>
          </div>
          <div class="item-card" style="border-color:rgba(242,167,184,0.45)">
            <strong style="color:#ffd4df;font-family:var(--font-serif);font-size:1.02rem">🌹 Quiet Devotion &amp; Street Encounters</strong>
            <div style="font-size:0.88rem;color:var(--text-muted);margin-top:4px;line-height:1.5">
              Candles lit for the immaculate Lady: <strong>${s.candlesLitForImmaculateLady ?? 0}</strong> (visit her rose-lit bench)<br/>
              Lantern memories · ${candleKeepsakes.filter(k=>k.count<=(s.candlesLitForImmaculateLady??0)).length} / ${candleKeepsakes.length}<br/>
              ${candleKeepsakes.filter(k=>k.count<=(s.candlesLitForImmaculateLady??0)).map(k=>
                `<details><summary>🕯️ ${k.count} · ${esc(k.title)}</summary><p>${esc(k.event)}</p><em>“${esc(k.thought)}”</em></details>`).join('')}
              Toronno Thelema · ${s.gatheringVisits} visits · ${s.thelemaBeersDrunk} beers<br/>
              Click unlabeled black cats, mice, and crows for Egyptian whispers.
            </div>
          </div>
        </div>
      `;
    }

    const audit = this.store.getQuestCompletionAudit();
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box fixed-tabbed-modal">
          <div class="modal-header">
            <div>
              <div class="modal-title">📋 Quest Log &amp; Objective Tracker</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">
                Main (${audit.majorDone}/22) · Side (${audit.minorDone}/56)${audit.secretDone > 0 ? ` · Secrets (${audit.secretDone} solved)` : ''}
              </div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="tabs-row" style="margin-bottom:12px">
              <button class="tab-btn ${m.tab === 'main' ? 'active' : ''}" data-action="quest-log-tab" data-tab="main">✦ Main (${majorCount}/22)</button>
              <button class="tab-btn ${m.tab === 'side' ? 'active' : ''}" data-action="quest-log-tab" data-tab="side">◈ Side (${minorCount}/56)</button>
              <button class="tab-btn ${m.tab === 'secret' ? 'active' : ''}" data-action="quest-log-tab" data-tab="secret">🔮 Whispers${(s.startedSecretQuestIds ?? []).length > 0 ? ` (${(s.startedSecretQuestIds ?? []).length})` : ''}</button>
              <button class="tab-btn ${m.tab === 'met' ? 'active' : ''}" data-action="quest-log-tab" data-tab="met">👥 Met (${this.getMetPeopleEntries().length})</button>
              <button class="tab-btn ${m.tab === 'activities' ? 'active' : ''}" data-action="quest-log-tab" data-tab="activities">🍗 Errands</button>
              <button class="tab-btn ${m.tab === 'musings' ? 'active' : ''}" data-action="quest-log-tab" data-tab="musings">💭 Musings (${(s.musingLog ?? []).length})</button>
            </div>
            ${shift ? `<div class="item-card thelema-quest-log"><div><strong>Secret quest · Twelve Hours</strong><br>Tell ${esc(shift.name)} about the factory · ${esc(shift.locationLabel)}</div><button class="btn-secondary" data-action="shift-guide">Track</button></div>` : ''}
            ${phone ? `<div class="item-card thelema-quest-log"><div><strong>Unfinished call</strong><br>${esc(phone.label)}</div><button class="btn-secondary" data-action="wire-track">Track</button></div>` : ''}
            ${[KENNEL,EMPORIUM].map(b=>{
              const kennel=b.id===KENNEL.id;
              if(kennel?!knowsKennel(s):!s.patchFlags?.phelanReferral) return '';
              const tracking=this.scene.getWayfinderTarget?.()?.buildingId===b.id;
              const fresh=kennel?availableReadings(s).filter(id=>!discussed(s,id)).length:0;
              return `<div class="item-card thelema-quest-log">
                <div><strong>${kennel?'🎸':'🌿'} ${esc(b.name)}</strong><br>${kennel?(fresh?fresh+' new card '+(fresh===1?'discussion':'discussions'):'Visit Phelan'):'Ask GreenParsley about Zen'}</div>
                <button class="btn-secondary" data-action="${tracking?'clear-waypoint':kennel?'guide-phelan':'guide-hemp'}">${tracking?'Stop tracking':kennel?'Track Phelan':'Track GreenParsley'}</button>
              </div>`;
            }).join('')}
            ${announcedThelema && !this.isThelemaTrackingExpired() ? `
              <div class="item-card thelema-quest-log">
                <div><strong>🕯️ Toronno Thelema Gathering</strong><br>${esc(announcedThelema.name)}</div>
                <button type="button" class="btn-secondary" data-action="${this.trackingThelema ? 'untrack-thelema' : 'guide-thelema'}">${this.trackingThelema ? 'Stop tracking' : 'Track gathering'}</button>
              </div>
            ` : ''}
            <div class="tab-panel-animated" data-tab-key="${esc(m.tab)}">
              ${tabBody}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderPayphoneModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'payphone' }>;
    const spot = PAYPHONE_SPOTS.find((p) => p.id === m.spotId) ?? PAYPHONE_SPOTS[0];
    const call = m.relay ?? PAYPHONE_CALLS[m.callIdx % PAYPHONE_CALLS.length];
    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:#72b8eb">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:#8ed0ff">☎️ ${esc(spot.label)}</div>
              <div style="font-size:0.82rem;color:var(--text-muted)">${esc(call.callerLabel)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${
              m.step === 0
                ? `<div class="rpg-dialog-card" style="border-left-color:#72b8eb">
                     <div class="rpg-speaker-name" style="color:#8ed0ff"><span>Voice on the line</span><span>1 / 3</span></div>
                     <div class="rpg-dialog-line">“${esc(call.line1)}”</div>
                   </div>
                   <div style="margin-top:10px;display:flex;gap:8px">
                     <button class="btn-primary" data-action="payphone-next">Reply →</button>
                     <button class="btn-secondary" data-action="close-modal">Hang Up</button>
                   </div>`
                : m.step === 1
                  ? `<div class="rpg-dialog-card" style="border-left-color:#72b8eb">
                       <div class="rpg-speaker-name" style="color:#8ed0ff"><span>Voice on the line</span><span>2 / 3</span></div>
                       <div class="rpg-dialog-line">“${esc(call.line2)}”</div>
                     </div>
                     <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:var(--gold);margin-top:8px">
                       <div class="rpg-speaker-name" style="color:var(--gold)"><span>Dillon</span></div>
                       <div class="rpg-dialog-line">“${esc(call.dillonReply)}”</div>
                     </div>
                     <div style="margin-top:10px;display:flex;gap:8px">
                       <button class="btn-primary" data-action="payphone-next">Set Receiver Down →</button>
                     </div>`
                  : `<div class="rpg-dialog-card" style="border-left-color:var(--gold)">
                       <div class="rpg-speaker-name" style="color:var(--gold)"><span>Dillon</span><span>3 / 3</span></div>
                       <div class="rpg-dialog-line">${esc(call.dillonAfterthought)}</div>
                     </div>
                     <div style="margin-top:10px;display:flex;gap:8px">
                       ${this.store.state.patchFlags?.wireTarget ? '<button class="btn-primary" data-action="wire-track">Point me to the next phone</button>' : ''}
                       <button class="btn-secondary" data-action="close-modal">Walk On</button>
                     </div>`
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderMarginaliaModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'marginalia' }>;
    const item = ALLEY_MARGINALIA.find((a) => a.id === m.marginaliaId) ?? ALLEY_MARGINALIA[0];
    const variants = MARGINALIA_VARIANT_TEXTS.filter((v) => v.linkedMarginaliaId === item.id);
    const readCount = (this.store.state.readMarginaliaIds ?? []).length;
    const alt = variants.length > 0 && readCount > 1 ? variants[readCount % variants.length] : null;
    const title = alt ? alt.title : item.title;
    const glyph = alt ? alt.glyph : item.glyph;
    const chalkText = alt ? alt.chalkText : item.chalkText;
    const dillonReaction = alt ? alt.dillonReaction : item.dillonReaction;
    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:#d8d0be">
          <div class="modal-header">
            <div>
              <div class="modal-title">✏️ ${esc(title)}</div>
              <div style="font-size:0.82rem;color:var(--text-muted)">${esc(item.locationLabel)} | Chalk mark: ${esc(glyph)} | ${m.step === 0 ? '1 / 2' : '2 / 2'}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            ${
              m.step === 0
                ? `<div class="dialogue-bubble dillon-note-large">"${esc(chalkText)}"</div>
                   <div style="margin-top:10px;display:flex;gap:8px">
                     <button class="btn-primary" data-action="marginalia-next">Continue →</button>
                     <button class="btn-secondary" data-action="close-modal">Leave</button>
                   </div>`
                : `<div class="dialogue-bubble dillon-note-large" style="border-left-color:var(--gold);font-style:italic">Dillon: "${esc(dillonReaction)}"</div>
                   <div style="margin-top:10px;display:flex;gap:8px">
                     <button class="btn-secondary" data-action="close-modal">Walk On</button>
                   </div>`
            }
          </div>
        </div>
      </div>
    `;
  }

  private renderCatSpotModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'cat_spot' }>;
    const chickenCount = this.store.state.chickenCount;
    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:#c96d98">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:#f5c2da">🐈‍⬛ ${esc(m.name)}</div>
              <div style="font-size:0.82rem;color:var(--text-muted)">Black cat near ${esc(m.locationLabel)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="dialogue-bubble">${esc(m.whisperText)}</div>
            ${m.feedback ? `<div class="dialogue-bubble" data-speak-priority="1" style="margin-top:8px;border-left-color:#68d69a;color:#d6ffe8">${esc(m.feedback)}</div>` : ''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <button class="btn-primary" data-action="cat-snap">📸 Snap for FinsterGram</button>
              ${
                m.feedback && m.feedback.includes('FinsterGram')
                  ? `<button class="btn-secondary" style="border-color:#c87cff;color:#f0d8ff" data-action="open-finstergram-spotted">📱 View on FinsterGram</button>`
                  : ''
              }
              <button class="btn-secondary" data-action="cat-feed">🍗 Share Poultry Scrap (${chickenCount})</button>
              <button class="btn-secondary" data-action="close-modal">Leave</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderDillonBookstoreModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'dillon_bookstore' }>;
    const booksOwned = this.store.state.ownedBookIds.length;
    const isInside = this.store.state.currentBuildingId === 'dillon_bookstore';
    const isDay = this.store.state.phase === 'modern_toronto';
    const isRented = Boolean(this.store.state.dillonStoreRented) || isDay;
    const cash = this.store.state.dollars ?? 0;
    const currentRent = this.store.getCurrentStoreRent();
    const rentDueCount = this.store.state.rentDueCount ?? 0;
    const hasRecurringDue = isRented && !isDay && rentDueCount > 0;
    const canPay = (!isRented || hasRecurringDue) && cash >= currentRent;
    const shopName = isRented
      ? this.store.state.dreamBookstoreName || "Dillon's Quiet Pages"
      : 'Vacant Spad-Aina Storefront (For Lease)';
    const whatItIs = isRented
      ? hasRecurringDue && this.store.state.lastRentThreatText
        ? `⚠️ Landlord Notice: ${this.store.state.lastRentThreatText}`
        : 'Your own leased arcane bookshop on Spad-Aina! Every strange volume you collect around Toronno gradually fills these warm oak shelves, and you can step inside anytime.'
      : `An empty narrow retail storefront on Spad-Aina with a yellowed FOR LEASE sign taped inside the glass. Landlord Andy Ryan currently demands $${currentRent} CAD initial rent before handing over the brass key.`;
    const stageDesc = isInside
      ? `Warm light falls across tall oak bookshelves stocked with your ${booksOwned} collected books, a worn leather reading armchair, a velvet settee, a ticking grandfather clock, a brass counter with a copper peppermint bowl, and a black cat curled calmly on the cushion.`
      : isRented
        ? `The brass key turns smoothly in the oak door of ${shopName}. Your ${booksOwned} collected books wait inside beneath warm lamps.`
        : `Dusty floorboards, bare brick walls, and a sternly worded lease flyer signed by "Andy Ryan, Landlord Extraordinaire." Currently asking $${currentRent} CAD initial rent.`;
    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:#f2c16b">
          <div class="modal-header">
            <div>
              <div class="modal-title">${isInside ? '📚' : isRented ? '🔑' : '🪟'} ${esc(shopName)}</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">${isInside ? 'Your Leased Spad-Aina Bookshop' : isRented ? (hasRecurringDue ? `Next Rent Due: $${currentRent} CAD | ` : 'Leased Storefront (Open!) | ') + 'Books collected: ' + booksOwned : 'For Lease ($' + currentRent + ' CAD Initial Rent) | Cash on hand: $' + cash}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="dialogue-bubble dillon-note-large">${esc(stageDesc)}</div>
            <div class="dialogue-bubble dillon-followup-thought" style="margin-top:8px;border-left-color:${hasRecurringDue ? '#e85d5d' : '#98c4a0'};font-size:0.96rem;color:#e6efe8">
              ${esc(whatItIs)}
            </div>
            ${m.feedback ? `<div class="dialogue-bubble" style="margin-top:8px;border-left-color:var(--gold)">${esc(m.feedback)}</div>` : ''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              ${
                !isRented
                  ? `<button class="${canPay ? 'btn-primary' : 'btn-secondary'}" data-action="pay-dillon-rent">🔑 Pay Initial Rent ($${currentRent} CAD)</button>
                     <button class="btn-secondary" data-action="open-andy-ryan">💼 Speak to Landlord Andy Ryan</button>`
                  : !isInside
                    ? `${hasRecurringDue ? `<button class="${canPay ? 'btn-primary' : 'btn-secondary'}" data-action="pay-dillon-rent">🔑 Pay Next Rent ($${currentRent} CAD)</button>` : ''}
                       <button class="btn-primary" data-action="enter-dillon-store-now">🚪 Enter Your Bookshop</button>
                       <button class="btn-secondary" data-action="cycle-bookstore-name">🏷️ Try Another Shop Name</button>`
                    : `<button class="btn-primary" data-action="cycle-bookstore-name">🏷️ Try Another Shop Name</button>`
              }
              ${isInside && isRented ? '<button class="btn-secondary" data-action="serve-customer">Ring the counter bell</button>' : ''}
              <button class="btn-secondary" data-action="close-modal">${isInside ? 'Stay in the Shop' : 'Step Back'}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderCinemaDirectorModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'cinema_director' }>;
    const dir = CINEMA_DIRECTOR_BY_ID.get(m.directorId);
    if (!dir) return '';
    const cinema = getCinemaBuildingById(m.cinemaId);
    const reel = CINEMA_CARTOON_REELS.find((r) => r.id === m.reelId) ?? CINEMA_CARTOON_REELS[0];
    const alreadyDone = this.store.isDirectorCompleted(dir.id);
    const accent = dir.accentColor;

    let bodyHtml = '';
    if (alreadyDone && !m.rewardSummary) {
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:${esc(accent)}">
          <div class="rpg-speaker-name" style="color:${esc(accent)}"><span>🎬 ${esc(dir.name)}</span><span>Between Reels</span></div>
          <div class="rpg-dialog-line">“${esc(dir.postCompletionLine)}”</div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
          <button type="button" class="btn-secondary" data-action="cinema-dir-replay">🎞️ Chat Again</button>
          <button type="button" class="btn-primary" data-action="close-modal">Return to the Darkened Aisle</button>
        </div>
      `;
    } else if (m.rewardSummary) {
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:${esc(accent)}">
          <div class="rpg-speaker-name" style="color:${esc(accent)}"><span>🎬 ${esc(dir.name)}</span><span>Fin!</span></div>
          <div class="rpg-dialog-line">“${esc(dir.rewardSpeech)}”</div>
        </div>
        <div class="dialogue-bubble" style="border-left-color:#c98cf2;margin-top:8px;color:#f4e8ff">
          ✨ ${esc(m.rewardSummary)}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px">
          <button type="button" class="btn-primary" style="border-color:${esc(accent)}" data-action="close-modal">📚 Tuck Rare Cinema Book Into Coat</button>
        </div>
      `;
    } else if (m.stageIdx < 0) {
      const dirRels = this.getRelationTriggerButtons(dir.id);
      bodyHtml = `
        <div class="rpg-dialog-card" style="border-left-color:${esc(accent)}">
          <div class="rpg-speaker-name" style="color:${esc(accent)}"><span>🎬 ${esc(dir.name)}</span><span>${dir.isMime ? 'Silent Pantomime' : 'Candlelit Screening'}</span></div>
          <div class="rpg-dialog-line">${dir.isMime ? esc(dir.greeting) : `“${esc(dir.greeting)}”`}</div>
        </div>
        <div class="dialog-action-deck">
          <div class="dialog-actions-primary">
            <button type="button" class="btn-primary" style="border-color:${esc(accent)}" data-action="cinema-dir-start">🎬 Sit Beside Him &amp; Talk Cinema →</button>
            <button type="button" class="btn-secondary dialog-leave-btn" data-action="close-modal">Step Back to the Seats</button>
          </div>
          ${this.renderDialogSubmenuHtml([{ label: 'Did You Know About…', buttonsHtml: dirRels.html, count: dirRels.count }], 'Ask About Other Directors')}
        </div>
      `;
    } else {
      const stage = dir.stages[Math.min(m.stageIdx, dir.stages.length - 1)];
      const isLast = m.stageIdx >= dir.stages.length - 1;
      if (m.chosenOptIdx === null) {
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:${esc(accent)}">
            <div class="rpg-speaker-name" style="color:${esc(accent)}"><span>🎬 ${esc(dir.name)}</span><span>Reel ${stage.stageNumber} / ${dir.stages.length} · ${esc(stage.topicHeading)}</span></div>
            <div class="rpg-dialog-line">${dir.isMime ? esc(stage.leadIn) : `“${esc(stage.leadIn)}”`}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;margin-top:10px">
            ${stage.options
              .map(
                (opt, idx) =>
                  `<button type="button" class="riddle-choice" style="margin-top:0;border-color:${esc(accent)}88" data-action="cinema-dir-choice" data-cidx="${idx}">💬 ${esc(opt.label)}</button>`
              )
              .join('')}
          </div>
        `;
      } else {
        const opt = stage.options[Math.min(m.chosenOptIdx, stage.options.length - 1)];
        bodyHtml = `
          <div class="rpg-dialog-card" style="border-left-color:var(--gold);padding:9px 14px;min-height:0">
            <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span><span>Reel ${stage.stageNumber} / ${dir.stages.length}</span></div>
            <div class="rpg-dialog-line quiet">${dir.isMime && opt.dillonLine.startsWith('*') ? esc(opt.dillonLine) : `“${esc(opt.dillonLine)}”`}</div>
          </div>
          <div class="rpg-dialog-card" style="border-left-color:${esc(accent)};margin-top:8px">
            <div class="rpg-speaker-name" style="color:${esc(accent)}"><span>🎬 ${esc(dir.name)}</span><span>${esc(stage.topicHeading)}</span></div>
            <div class="rpg-dialog-line">${dir.isMime ? esc(opt.directorReply) : `“${esc(opt.directorReply)}”`}</div>
          </div>
          <div class="rpg-dialog-card dillon-followup-thought" style="border-left-color:#8a7f9e;margin-top:8px">
            <div class="rpg-speaker-name" style="color:var(--gold-soft)"><span>Dillon</span></div>
            <div class="rpg-dialog-line quiet">${esc(opt.dillonReaction)}</div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
            <button type="button" class="btn-primary" style="border-color:${esc(accent)}" data-action="cinema-dir-next">
              ${isLast ? '📚 Accept Rare Cinema Book →' : '🎞️ Next Reel →'}
            </button>
          </div>
        `;
      }
    }

    return `
      <div class="dialog-bottom-backdrop pointer-auto">
        <div class="dialog-bottom-box" style="border-color:${esc(accent)}">
          <div class="modal-header">
            <div>
              <div class="modal-title" style="color:${esc(accent)}">🎬 ${esc(dir.name)}</div>
              <div style="font-size:0.82rem;color:var(--text-muted)">${esc(dir.title)} · ${esc(cinema?.name ?? 'Art-House Cinema')}</div>
              <div style="font-size:0.74rem;color:#ffd882;margin-top:2px">🎞️ Silver Screen Loop: ${esc(reel.title)} (${reel.year}) · archive.org</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">${bodyHtml}</div>
        </div>
      </div>
    `;
  }

  private renderLakeScatterConfirmModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'lake_scatter_confirm' }>;
    const step = Math.max(0, Math.min(2, m.step ?? 0));

    if (!this.store.state.dillonStoreRented) {
      const rent = this.store.getCurrentStoreRent();
      return this.endingPage('Lake Aleister Pier', 'One last signature', 'lake', 0, 1,
        `<p class="cinematic-para">In the pocket beside the deck, Dillon finds Andy Ryan’s last offer for the empty bookshop on Spad-Aina.</p>
         <p class="cinematic-para">“${rent ? 'One dollar' : 'First rent waived'}. Sign here. The brass key’s in the envelope.”</p>
         <p class="cinematic-para">I’d like to have a door of my own to come back to.</p>`,
        `<button class="btn-secondary" data-action="close-modal">Step away</button>
         <button class="btn-primary" data-action="sign-pier-lease">Sign the lease · ${rent ? '$1' : 'Free'}</button>`);
    }

    let speaker = 'Lake Aleister Pier';
    let paras: string[] = [];
    let actionsHtml = '';

    if (step === 0) {
      speaker = 'At the Water’s Edge';
      paras = [
        'Dark water laps quietly against the timber pier.',
        'All seventy-eight cards feel strangely light inside your coat.'
      ];
      actionsHtml = `
        <button class="btn-secondary" data-action="close-modal">Step Back</button>
        <button class="btn-primary" data-action="lake-scatter-next">Look Down at the Water →</button>
      `;
    } else if (step === 1) {
      speaker = 'Dillon';
      paras = [
        'You have carried every last one of them across Toronno.',
        'What happens if you finally stop holding on?'
      ];
      actionsHtml = `
        <button class="btn-secondary" data-action="lake-scatter-prev">← Back</button>
        <button class="btn-primary" data-action="lake-scatter-next">Take Them Out →</button>
      `;
    } else {
      speaker = 'Before Letting Go';
      paras = [
        'You can still step away. Scattering the cards at the final choice cannot be undone.',
        'A savegame is created automatically beforehand.'
      ];
      actionsHtml = `
        <button class="btn-secondary" data-action="close-modal">Maybe later…</button>
        <button class="btn-primary" style="background:linear-gradient(135deg,#8f2a1d,#d98a2e)" data-action="confirm-lake-scatter">Read the warning →</button>
      `;
    }

    return this.endingPage('Lake Aleister Pier', speaker, 'lake', step, 3,
      paras.map(p => `<p class="cinematic-para">${esc(p)}</p>`).join(''), actionsHtml);
  }

  private getMetPeopleEntries(): Array<{ id: string; name: string; role: string; group: string; where: string }> {
    const s = this.store.state;
    const spokenSet = new Set(s.spokenNpcIds ?? []);
    const phase = s.phase;
    const metList: Array<{ id: string; name: string; role: string; group: string; where: string }> = [];
    const seen = new Set<string>();
    const allNamedNpcs = [...this.store.npcMap.values(), ...CROWLEY_SALON_NPCS, ...INDOOR_RESIDENTS];
    for (const n of allNamedNpcs) {
      if (!spokenSet.has(n.id) || seen.has(n.id)) continue;
      seen.add(n.id);
      const isSalon = CROWLEY_SALON_NPCS.some((sn) => sn.id === n.id);
      const isRes = INDOOR_RESIDENTS.some((r) => r.id === n.id);
      const where = n.buildingId
        ? (getBuildingById(n.buildingId)?.name ?? n.buildingId)
        : getDistrictAt(n.x, n.z).name;
      metList.push({
        id: n.id,
        name: phase === 'modern_toronto' ? getGenericDaytimeName(n.id) : n.name,
        role: n.title,
        group: isSalon ? 'Historical Salon Guests' : isRes ? 'House Residents' : 'Arcana Keepers',
        where
      });
    }
    for (const w of STREET_WANDERERS) {
      if (!spokenSet.has(w.id) || seen.has(w.id)) continue;
      seen.add(w.id);
      const group = w.id === stephen.id ? 'Toronno Locals' : w.discipline==='zen'?'Zen Masters':isBillionaireId(w.id)
        ? 'Billionaires'
        : w.id === MYHAT_MYCANDY_ID
          ? 'Super-Rare Oracle'
          : isNobleId(w.id) || w.discipline === 'noble'
            ? 'Nobles'
            : w.id === ANDY_RYAN_WANDERER_ID || w.id === NON_FISHERMAN_WANDERER_ID
              ? 'Toronno Locals'
              : w.discipline === 'musician'
                ? 'Musicians'
                : w.discipline === 'philosopher'
                  ? 'Philosophers'
                  : w.discipline === 'psychologist'
                    ? 'Psychologists'
                    : 'Hypnotists';
      metList.push({
        id: w.id,
        name: phase === 'modern_toronto' && w.discipline!=='zen' ? getGenericDaytimeName(w.id) : w.name,
        role: w.title,
        group,
        where: w.district
      });
    }
    for (const se of SECRET_WORLD_ENTITIES) {
      if (!spokenSet.has(se.id) || seen.has(se.id)) continue;
      seen.add(se.id);
      metList.push({
        id: se.id,
        name: phase === 'modern_toronto' ? getGenericDaytimeName(se.id) : se.name,
        role: se.subtitle,
        group: 'Rare Encounters',
        where: getDistrictAt(se.pos.x, se.pos.z).name
      });
    }
    for (const dir of CINEMA_DIRECTORS) {
      if (!spokenSet.has(dir.id) || seen.has(dir.id)) continue;
      seen.add(dir.id);
      metList.push({
        id: dir.id,
        name: phase === 'modern_toronto' ? getGenericDaytimeName(dir.id) : dir.name,
        role: dir.title,
        group: 'Film Directors',
        where: 'Art-House Cinemas'
      });
    }
    return metList;
  }

  private renderTutorialModal(): string {
    const m = this.modal as Extract<ActiveModal, { kind: 'tutorial' }>;
    const s = this.store.state;
    const tab = m.tab ?? (m.page === 1 ? 'occult' : m.page === 2 ? 'world' : 'basics');
    const metEntries = this.getMetPeopleEntries();
    const totalBooks = s.ownedBookIds.length + (s.unlockedSecretBookIds ?? []).length;

    let tabBody = '';
    if (tab === 'basics') {
      tabBody = `
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="item-card" style="border-left:3px solid #8ad8ff">
            <strong style="color:var(--gold);font-family:var(--font-serif)">🧭 Walking &amp; Interaction</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">Click or hold on the street to walk. Click people, shops, signposts, or street relics and Dillon walks straight over.</p>
          </div>
          <div class="item-card" style="border-left:3px solid #f0c35a">
            <strong style="color:var(--gold);font-family:var(--font-serif)">✦ Entering Buildings</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">To enter any building or shop, <strong>click the glowing arcana circle in front of it or click the building's floating nameplate</strong>. Inside, click people, altars, shelves, or the glowing exit ring to step back out.</p>
          </div>
          <div class="item-card" style="border-left:3px solid #9be6b2">
            <strong style="color:var(--gold);font-family:var(--font-serif)">🗺️ Map &amp; AstralÜber Transit</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">Press <strong>M</strong> or click the minimap to inspect districts and landmarks. To fast-travel across Toronno, open <strong>📱 Phone → AstralÜber</strong> for a small CAD fare.</p>
          </div>
          <div class="item-card" style="border-left:3px solid #d4a8ff">
            <strong style="color:var(--gold);font-family:var(--font-serif)">⌨️ Keyboard Shortcuts</strong>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px 14px;margin-top:7px;font-size:0.86rem;line-height:1.48;color:var(--text-main)">
              <div><strong>P</strong> — Toggle Phone</div>
              <div><strong>Q</strong> — Toggle Quests</div>
              <div><strong>G</strong> — Toggle Grimoire</div>
              <div><strong>R</strong> — Toggle Relics &amp; Books</div>
              <div><strong>M</strong> — Toggle Map</div>
              <div><strong>O</strong> — Toggle Menu &amp; Options</div>
              <div><strong>Space</strong> — New Walking Musing</div>
              <div><strong>T</strong> — Toggle Orbiting Camera</div>
              <div><strong>+ / - / 0</strong> — Zoom In / Out / Reset</div>
              <div><strong>← / →</strong> — Page Open Books &amp; Arcana</div>
              <div><strong>Esc</strong> — Close Window / Stop Orbit</div>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'world') {
      tabBody = `
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="item-card" style="border-left:3px solid #ffae42">
            <strong style="color:#ffcf80;font-family:var(--font-serif)">📚 Books, Rarities &amp; Overcoat Carrying</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">Books are color-coded from <span style="color:#c8c3bc">Common</span> and <span style="color:#63e28b">Uncommon</span> to <span style="color:#5cb3ff">Rare</span>, <span style="color:#c87cff">Epic</span>, and <span style="color:#ffae42">Legendary</span>. Collected volumes stay tucked in Dillon’s coat pockets (${totalBooks} so far) until he opens his Spad-Aina bookshop.</p>
          </div>
          <div class="item-card" style="border-left:3px solid #f08a6c">
            <strong style="color:#ffb89e;font-family:var(--font-serif)">💼 Spad-Aina Rent &amp; Economy</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">Sell street poultry (or organic tofu) for CAD, eat organic produce to stay nimble, and keep an eye on Landlord Andy Ryan — initial rent starts out of reach early on, and recurring rent comes due as you progress.</p>
          </div>
          <div class="item-card" style="border-left:3px solid #a896ff">
            <strong style="color:#d2c8ff;font-family:var(--font-serif)">📱 Phone &amp; Saving</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">Press <strong>P</strong> for your phone (click outside it or ✕ to close). Open <strong>Menu</strong> for audio, graphics, clock (<span data-game-clock>${esc(this.getCosmeticClock())}</span>), and 6 save slots + JSON backup.</p>
          </div>
        </div>
      `;
    } else if (tab === 'occult') {
      tabBody = `
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="item-card" style="border-left:3px solid var(--gold)">
            <strong style="color:var(--gold);font-family:var(--font-serif)">🃏 The 78 Thoth Arcana</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">Twenty-two Major Arcana ascend in order from Atu XXI (The Universe) to Atu 0 (The Fool). Fifty-six Minor Arcana unfold quietly across the wards and sanctuaries.</p>
          </div>
          <div class="item-card" style="border-left:3px solid #7ce6a4">
            <strong style="color:#9ef2bc;font-family:var(--font-serif)">🌳 No Failure State</strong>
            <p style="margin:5px 0 0;font-size:0.92rem;line-height:1.56">You can never lock yourself out of finishing the game. Abandon or re-pick quests anytime and explore Toronno at your own rhythm.</p>
          </div>
        </div>
      `;
    } else if (tab === 'thoughts') {
      const discoveredSet = new Set(s.discoveredThoughtIds ?? []);
      const internalizedSet = new Set(s.internalizedThoughtIds ?? []);
      const equippedList = s.equippedThoughtIds ?? [];
      const visibleThoughts = OVERCOAT_THOUGHTS.filter(
        (t) => discoveredSet.has(t.id) || internalizedSet.has(t.id) || equippedList.includes(t.id)
      );
      const seenMisadvIds = new Set(s.seenMisadventureIds ?? []);
      const earnedBadges = TORONNO_MISADVENTURES.filter((ma) => seenMisadvIds.has(ma.id));

      tabBody = `
        <div style="display:flex;flex-direction:column;gap:10px;max-height:350px;overflow-y:auto;padding-right:4px">
          <div style="font-size:0.84rem;color:var(--text-muted)">
            Equip up to <strong style="color:var(--gold)">${MAX_EQUIPPED_THOUGHTS}</strong> Overcoat Thoughts and walk Toronno’s wet streets to internalize them into permanent nocturnal habits (${equippedList.length}/${MAX_EQUIPPED_THOUGHTS} active).
          </div>
          ${
            visibleThoughts.length === 0
              ? `<div class="item-card" style="color:var(--text-muted);font-style:italic;padding:16px;text-align:center">No Overcoat Thoughts yet. Explore shops, talk to landlords, musicians, nobles, or wanderers—ideas arrive quietly on their own.</div>`
              : visibleThoughts
                  .map((t) => {
                    const prog = this.store.getThoughtProgress(t.id);
                    const pct = Math.min(100, Math.round((prog.stepsDone / Math.max(1, prog.stepsRequired)) * 100));
                    return `
                      <div class="item-card" style="border-left:3px solid ${esc(t.accentColor)};padding:10px 12px">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                          <strong style="color:${esc(t.accentColor)};font-family:var(--font-serif)">${esc(t.icon)} ${esc(t.title)}</strong>
                          ${
                            prog.status === 'internalized'
                              ? `<span class="hud-pill" style="border-color:#7be396;color:#a8f5be;font-size:0.74rem">✓ Internalized</span>`
                              : prog.status === 'researching'
                                ? `<div style="display:flex;align-items:center;gap:6px">
                                     <span style="font-size:0.76rem;color:#ffe299">Brewing ${pct}% (${prog.stepsDone}/${prog.stepsRequired} steps)</span>
                                     <button type="button" class="btn-secondary" style="font-size:0.72rem;padding:3px 8px" data-action="thought-unequip" data-thought="${esc(t.id)}">Pause</button>
                                   </div>`
                                : `<button type="button" class="btn-primary" style="font-size:0.74rem;padding:4px 10px" data-action="thought-equip" data-thought="${esc(t.id)}">🧠 Equip &amp; Mull</button>`
                          }
                        </div>
                        <div style="font-size:0.84rem;color:var(--text-main);margin-top:5px;line-height:1.48">
                          ${esc(prog.status === 'internalized' ? t.internalizedSolution : t.researchProblem)}
                        </div>
                        ${
                          prog.status === 'internalized'
                            ? `<div style="font-size:0.78rem;color:#7be396;margin-top:4px">✦ ${esc(t.effectSummary)}</div>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')
          }
          ${
            earnedBadges.length > 0
              ? `
            <div style="font-size:0.78rem;color:var(--gold-soft);text-transform:uppercase;letter-spacing:0.08em;margin-top:6px">🏅 Mildly Catastrophic Detour Keepsakes</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              ${earnedBadges
                .map(
                  (b) =>
                    `<span class="hud-pill" style="font-size:0.82rem;color:#ffe6b5;border-color:rgba(242,201,107,0.45)">${esc(b.badgeIcon)} ${esc(b.badgeName)}</span>`
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>
      `;
    } else {
      // Categorized People Met log — strictly names & categories, ZERO hints!
      const rows = metEntries;

      if (rows.length === 0) {
        tabBody = `<div class="item-card" style="color:var(--text-muted);font-style:italic;padding:22px;text-align:center">No names recorded yet. Strangers appear here only after Dillon speaks with them.</div>`;
      } else {
        const categories = Array.from(new Set(rows.map((r) => r.group)));
        tabBody = `
          <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px">
            People Dillon has spoken with (<strong style="color:var(--gold)">${rows.length}</strong> recorded).
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;max-height:330px;overflow-y:auto;padding-right:4px">
            ${categories
              .map((cat) => {
                const members = rows.filter((r) => r.group === cat);
                return `
                  <div>
                    <div style="font-size:0.78rem;color:var(--gold-soft);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:5px">${esc(cat)} (${members.length})</div>
                    <div style="display:flex;flex-wrap:wrap;gap:6px">
                      ${members
                        .map(
                          (mb) =>
                            `<span class="hud-pill" style="font-size:0.84rem;color:#fff0d4;border-color:rgba(232,189,104,0.34)">${esc(mb.name)}</span>`
                        )
                        .join('')}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      }
    }

    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box fixed-tabbed-modal" style="border-color:#8ad8ff">
          <div class="modal-header">
            <div>
              <div class="modal-title">📖 Toronno Field Guide</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">Controls, Economy, Occult Reference &amp; Acquaintances</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="tabs-row" style="margin-bottom:12px">
              <button class="tab-btn ${tab === 'basics' ? 'active' : ''}" data-action="tutorial-tab" data-tab="basics">🧭 How to Play</button>
              <button class="tab-btn ${tab === 'world' ? 'active' : ''}" data-action="tutorial-tab" data-tab="world">📚 Economy &amp; Transit</button>
              <button class="tab-btn ${tab === 'occult' ? 'active' : ''}" data-action="tutorial-tab" data-tab="occult">🃏 Occult Basics</button>
              <button class="tab-btn ${tab === 'thoughts' ? 'active' : ''}" data-action="tutorial-tab" data-tab="thoughts">🧠 Thoughts${(s.discoveredThoughtIds?.length ?? 0) + (s.internalizedThoughtIds?.length ?? 0) > 0 ? ` (${(s.internalizedThoughtIds?.length ?? 0)})` : ''}</button>
              <button class="tab-btn ${tab === 'people' ? 'active' : ''}" data-action="tutorial-tab" data-tab="people">👥 People Met (${metEntries.length})</button>
            </div>
            <div class="tab-panel-animated" data-tab-key="${esc(tab)}">
              ${tabBody}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:14px">
              <button class="btn-secondary" data-action="close-modal">Back to Toronno</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderSettingsModal(): string {
    const { musicVolume, sfxVolume, muted, detailQuality = 'high' } = this.store.state.settings;
    const activeMode = this.store.visualExtras.bloom ? 'very-high' : detailQuality;
    const modes = [
      ['low-end', 'low', 'Low', 'Shorter views, lighter textures and no shadows. Turns off reflections.'],
      ['balanced', 'medium', 'Medium', 'Balanced detail and soft contact shadows. Recommended for smoother play.'],
      ['high-gothic', 'high', 'High', 'Full textures, longer views, detailed water and soft contact shadows.'],
      ['very-high', 'very-high', 'Very High', 'High with surface relief, bloom and depth of field.']
    ] as const;
    const fps = typeof this.scene.getFps === 'function' ? this.scene.getFps() : 60;
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box settings-modal-wide">
          <div class="modal-header">
            <div>
              <div class="modal-title">⚙️ Menu &amp; Options</div>
              <div style="font-size:0.74rem;color:var(--text-muted);letter-spacing:0.08em;margin-top:2px">${esc(BUILD_LABEL)}</div>
            </div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="settings-two-col">
              <div class="settings-col">
                <div class="settings-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
                    <div>
                      <div style="font-size:0.84rem;color:var(--gold)">🎸 Audio &amp; Atmosphere</div>
                      <div style="font-size:0.71rem;color:var(--text-muted)">Slow acoustic guitar &amp; hushed gothic interludes</div>
                    </div>
                    <button class="btn-secondary" style="font-size:0.74rem" data-action="toggle-mute">${muted ? '🔇 Unmute' : '🔊 Mute'}</button>
                  </div>
                  <div style="margin-bottom:10px">
                    <label style="display:block;font-size:0.8rem;margin-bottom:4px">Music: ${Math.round(musicVolume * 100)}%</label>
                    <input type="range" id="vol-music" min="0" max="1" step="0.05" value="${musicVolume}" style="width:100%" />
                  </div>
                  <div>
                    <label style="display:block;font-size:0.8rem;margin-bottom:4px">Sound Effects: ${Math.round(sfxVolume * 100)}%</label>
                    <input type="range" id="vol-sfx" min="0" max="1" step="0.05" value="${sfxVolume}" style="width:100%" />
                  </div>
                  ${this.store.state.phase==='modern_toronto' ? '<button class="btn-secondary replay-credits" data-action="replay-credits">✦ Replay final credits</button>' : ''}
                </div>
                <div class="settings-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <div>
                      <div style="font-size:0.82rem;color:var(--gold)">🌱 Remove chicken references</div>
                      <div style="font-size:0.72rem;color:var(--text-muted)">Replace poultry references with Tofu across the UI</div>
                    </div>
                    <button class="btn-secondary" style="font-size:0.76rem;min-width:74px" data-action="toggle-remove-chicken">${this.store.state.settings.removeChickenReferences ? '✓ ON' : 'OFF'}</button>
                  </div>
                </div>
                <div class="settings-card">
                  <div style="font-size:0.82rem;color:var(--gold);margin-bottom:8px">🧭 Game, Saves &amp; Guide</div>
                  <div class="settings-actions-grid">
                    <button class="btn-primary" style="font-size:0.8rem;padding:8px 10px" data-action="open-saves">💾 Savegames (6 Slots)</button>
                    <button class="btn-secondary" style="font-size:0.8rem;padding:8px 10px" data-action="open-tutorial">📖 Field Guide</button>
                    <button class="btn-secondary" style="font-size:0.8rem;padding:8px 10px" data-action="save-game-now">⚡ Quick Save</button>
                    <button class="btn-secondary" style="font-size:0.8rem;padding:8px 10px" data-action="return-main-menu">🏠 Main Menu</button>
                  </div>
                </div>
              </div>
              <div class="settings-col">
                <div class="settings-card">
                  <div class="visual-settings">
                    <div class="visual-heading">Graphics <small>~${fps} FPS</small></div>
                    <div role="group" aria-label="Graphics quality">
                      ${modes.map(([preset,tier,label,description]) => `
                        <button class="visual-mode" data-action="graphics-preset" data-preset="${preset}" aria-pressed="${activeMode===tier}">
                          <strong>${label}</strong><span>${description}</span>
                        </button>`).join('')}
                    </div>
                    <div class="effect-list" role="group" aria-label="Optional effects">
                      <div class="effect-row">
                        <div><span id="worldReflections-label">World reflections</span><small id="reflections-warning">⚠ May significantly reduce frame rate.</small></div>
                        <button type="button" class="effect-switch" data-action="worldReflections"
                          aria-labelledby="worldReflections-label" aria-describedby="reflections-warning"
                          aria-pressed="${this.store.worldReflections}">${this.store.worldReflections ? 'ON' : 'OFF'}</button>
                      </div>
                    </div>
                    <small>Each launch starts on Very High with reflections off.</small>
                    ${(() => {
                      const diag = typeof this.scene.getEngineDiagnostics === 'function' ? this.scene.getEngineDiagnostics() : null;
                      const activeEngineMode: BrowserEngineMode = this.store.state.settings.browserEngineMode ?? diag?.mode ?? 'auto';
                      const modes: { id: BrowserEngineMode; label: string }[] = [
                        { id: 'auto', label: 'Auto' },
                        { id: 'chromium', label: 'Chrome' },
                        { id: 'firefox', label: 'Firefox' },
                        { id: 'webkit', label: 'Safari' },
                        { id: 'electron', label: 'Electron' }
                      ];
                      return `
                      <div style="margin-top:2px;border-top:1px solid rgba(232,189,104,0.14);padding-top:8px">
                        <div style="font-size:0.78rem;color:var(--gold);margin-bottom:3px">🧭 Three.js Browser Engine Profile</div>
                        ${diag ? `<div style="font-family:var(--font-sans);font-size:0.72rem;line-height:1.42;color:var(--text-muted);margin-bottom:7px">${esc(diag.profileLabel)} (Detected: ${esc(diag.detectedEngine)})</div>` : ''}
                        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px">
                          ${modes
                            .map(
                              (mo) =>
                                `<button class="${activeEngineMode === mo.id ? 'btn-primary' : 'btn-secondary'}" style="font-family:var(--font-sans);font-size:0.71rem;letter-spacing:0.03em;padding:5px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:none" data-action="set-browser-engine" data-engine="${mo.id}">${esc(mo.label)}</button>`
                            )
                            .join('')}
                        </div>
                      </div>`;
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderPerfHudPill(): string {
    const stats =
      typeof this.scene.getPerformanceStats === 'function'
        ? this.scene.getPerformanceStats()
        : {
            fps: typeof this.scene.getFps === 'function' ? this.scene.getFps() : 60,
            frameMs: 16.7,
            drawCalls: 0,
            triangles: 0,
            geometries: 0,
            textures: 0,
            programs: 0,
            pixelRatio: 1,
            heapMb: null as number | null,
            textureQuality: 'medium' as QualityTier,
            detailQuality: 'medium' as QualityTier,
            location: 'Toronno'
          };
    const heapText = stats.heapMb !== null ? ` | Heap ${stats.heapMb} MB` : '';
    return `
      <div class="perf-hud-pill">
        ⚡ ${stats.fps} FPS (${stats.frameMs}ms) | Calls ${stats.drawCalls} | Tris ${stats.triangles.toLocaleString()} | Geo ${stats.geometries} | Tex ${stats.textures}${heapText}
      </div>
    `;
  }

  private startFullWalkthrough(): void {
    const owner: Extract<ActiveModal, {kind:'debug'}> = {kind:'debug', tab:'arcana', feedback:null};
    this.modal = owner;
    const run = fullWalkthrough(this.scene.getQuestMouseWorldPos?.());
    const advance = () => {
      if (this.modal !== owner || owner.tab !== 'arcana') return;
      try {
        const next = run.next();
        if (next.done) return;
        owner.progress = next.value;
        if (!next.value.finished) window.setTimeout(advance, 55);
      } catch (error) {
        owner.feedback = 'Walkthrough stopped · ' + String(error);
      }
      this.render();
    };
    advance();
  }

  private renderWalkthrough(step: WalkthroughStep, stopped: boolean): string {
    const {audit, x, z, label, finished} = step;
    const {minX,minZ,maxX,maxZ} = WORLD_BOUNDS;
    return `<div class="item-card" aria-label="Full walkthrough">
      <strong>FULL WALKTHROUGH · ${audit.totalDone} / ${audit.totalQuests}</strong>
      <p>Major ${audit.majorDone}/${audit.majorTotal} · Minor ${audit.minorDone}/${audit.minorTotal} · Secret ${audit.secretDone}/${audit.secretTotal}</p>
      <svg viewBox="${minX} ${minZ} ${maxX-minX} ${maxZ-minZ}" style="width:100%;height:30vh;background:#100d19" aria-hidden="true">
        ${STREETS.map(st => `<path stroke="#504159" stroke-width="${st.width}" d="${st.axis === 'ew' ? `M${st.start} ${st.coord}H${st.end}` : `M${st.coord} ${st.start}V${st.end}`}"/>`).join('')}
        <circle cx="${x}" cy="${z}" r="16" stroke="#ffe0a0" stroke-width="3" fill="#ff3750"/>
      </svg>
      <p>${esc(label)}</p>
      <button class="btn-secondary" data-action="debug-walkthrough-stop">${finished || stopped ? 'Back to Debug' : 'Stop walkthrough'}</button>
    </div>`;
  }

  private renderDebugModal(): string {
    const roleIcon = (symbol: string, roster=true) => `<span class="${roster?'debug-role-icon':'debug-action-icon'}" aria-hidden="true">${symbol}</span>`;
    const wandererIcon = (w: typeof STREET_WANDERERS[number]) => {
      if (w.id === MYHAT_MYCANDY_ID) return '🕊️';
      if (w.id === ANDY_RYAN_WANDERER_ID) return '🔑';
      if (w.id === NON_FISHERMAN_WANDERER_ID) return '🎣';
      if (isBillionaireId(w.id)) return '💰';
      if (isNobleId(w.id)) return '👑';
      return { local:'🌭', zen:'🧘', philosopher:'🦉', psychologist:'🧠', hypnotist:'🌀', musician:'🎸', noble:'👑' }[w.discipline];
    };
    const secretIcon = (id: string) => id === 'secret_drake' ? '🐉' : id === 'secret_ice_prince' ? '⛸️' : '🐗';

    const m = this.modal as Extract<ActiveModal, { kind: 'debug' }>;
    const s = this.store.state;
    const spot=this.scene.getActiveThelemaSpot?.();
    const specialBuildings = this.visibleSpecialBuildings().map(b=>b.id==='thelema_lodge' && spot?{...b,x:spot.x,z:spot.z,name:spot.name}:b);
    const rareEncounters=`<details class="lore-disclosure" open>
      <summary style="color:#ceb4ff">✦ Rare encounters (4)</summary>
      ${[['Nollid','A very familiar stranger','debug-nollid'],['The Ghost of Uncle Al','Liber 777 · Requires the Tree of Life','debug-ghost'],
        ['Myhat Mycandy','Wandering oracle','debug-summon-hidden-npc'],['Drone flyby','Brief aerial formation','debug-drones']].map(([name,note,action])=>
        `<div class="item-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 10px;margin-top:5px">
          <div><strong style="color:#ceb4ff">${roleIcon(action==='debug-ghost'?'☽':action==='debug-drones'?'✧':action==='debug-summon-hidden-npc'?'🕊️':'✦',action!=='debug-drones'&&action!=='debug-summon-hidden-npc')}${name}</strong>
          <div style="font-size:.76rem;color:var(--text-muted)">${note}</div></div>
          <button class="btn-secondary" data-action="${action}" ${action==='debug-ghost'&&!ghostAvailable(this.store)?'disabled':''}>${action==='debug-drones'?'Launch here':'Summon here'}</button></div>`).join('')}
    </details>`;
    const majorCount = this.store.getMajorCollectedCount();
    const minorCount = this.store.getMinorCollectedCount();
    const stats =
      typeof this.scene.getPerformanceStats === 'function'
        ? this.scene.getPerformanceStats()
        : {
            fps: typeof this.scene.getFps === 'function' ? this.scene.getFps() : 60,
            frameMs: 16.7,
            drawCalls: 0,
            triangles: 0,
            geometries: 0,
            textures: 0,
            programs: 0,
            pixelRatio: 1,
            heapMb: null as number | null,
            textureQuality: 'medium' as QualityTier,
            detailQuality: 'medium' as QualityTier,
            location: s.currentBuildingId ? `Interior: ${s.currentBuildingId}` : 'Toronno Streets'
          };
    const district = getDistrictAt(s.playerX, s.playerZ);

    let bodyHtml = '';
    if (m.tab === 'perf') {
      bodyHtml = `
        <div class="debug-stat-grid">
          <div class="debug-stat-card"><div class="debug-stat-label">FPS</div><div class="debug-stat-value">${stats.fps}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Frame Time</div><div class="debug-stat-value">${stats.frameMs} ms</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Draw Calls</div><div class="debug-stat-value">${stats.drawCalls}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Triangles</div><div class="debug-stat-value">${stats.triangles.toLocaleString()}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Geometries</div><div class="debug-stat-value">${stats.geometries}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Textures</div><div class="debug-stat-value">${stats.textures}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Pixel Ratio</div><div class="debug-stat-value">${stats.pixelRatio}x</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">JS Heap</div><div class="debug-stat-value">${stats.heapMb !== null ? `${stats.heapMb} MB` : 'n/a'}</div></div>
        </div>
        <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:10px;line-height:1.55">
          Location: <strong style="color:#f5ebd8">${esc(stats.location)}</strong> |
          District: <strong style="color:var(--gold)">${esc(district.name)}</strong> |
          Pos: (${Math.round(s.playerX)}, ${Math.round(s.playerZ)}) |
          Phase: <strong>${s.phase === 'modern_toronto' ? 'Modern Toronno' : esc(s.phase)}</strong> |
          Quality: ${esc(stats.textureQuality)}/${esc(stats.detailQuality)}<br/>
          GPU: <strong style="color:${(stats as { isSoftwareWebGL?: boolean }).isSoftwareWebGL ? '#ff8a8a' : '#7be396'}">${esc((stats as { gpuRenderer?: string }).gpuRenderer ?? 'WebGL GPU')}</strong>
          ${(stats as { isSoftwareWebGL?: boolean }).isSoftwareWebGL ? ' — ⚠️ Software WebGL detected! Enable Hardware Acceleration in Firefox Settings -> General -> Performance.' : ' (Hardware Accelerated)'}
        </div>
        ${(() => {
          const diag = typeof this.scene.getEngineDiagnostics === 'function' ? this.scene.getEngineDiagnostics() : null;
          const activeEngineMode: BrowserEngineMode = this.store.state.settings.browserEngineMode ?? diag?.mode ?? 'auto';
          const modes: { id: BrowserEngineMode; label: string }[] = [
            { id: 'auto', label: diag ? `Auto (${diag.detectedEngine})` : 'Auto' },
            { id: 'chromium', label: 'Chrome' },
            { id: 'firefox', label: 'Firefox' },
            { id: 'webkit', label: 'Safari' },
            { id: 'electron', label: 'Electron' }
          ];
          return `
            <div style="margin-bottom:10px;padding:8px 10px;border:1px solid rgba(232,189,104,0.22);border-radius:6px;background:rgba(255,255,255,0.03)">
              <div style="font-size:0.8rem;color:var(--gold);margin-bottom:4px">🧭 Three.js Engine Mode: <strong>${esc(diag?.profileLabel ?? activeEngineMode)}</strong></div>
              ${diag ? `<div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px">DPR Cap ${diag.pixelRatioCap}x · House Cull ${diag.houseCullDist}m · Decor Cull ${diag.decorCullDist}m · Critter Cull ${diag.critterCullDist}m · Ambient ${diag.ambientHz}Hz · Aniso ${diag.maxTextureAnisotropy}x</div>` : ''}
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${modes
                  .map(
                    (mo) =>
                      `<button class="${activeEngineMode === mo.id ? 'btn-primary' : 'btn-secondary'}" style="font-size:0.74rem;padding:5px 10px" data-action="set-browser-engine" data-engine="${mo.id}">${esc(mo.label)}</button>`
                  )
                  .join('')}
              </div>
            </div>
          `;
        })()}
        <div class="debug-camera-keys-note">
          <strong>Debug Camera Keys:</strong> [+] Zoom In | [-] Zoom Out | [0] Reset Default
        </div>
        <div class="debug-grid">
          <button class="btn-primary" data-action="debug-refresh">↻ Refresh Stats</button>
          <button class="btn-secondary" data-action="debug-toggle-perf-hud">${this.showPerfHud ? '✓ Live Top Perf Bar: ON' : '📊 Show Live Top Perf Bar'}</button>
          <button class="btn-secondary" data-action="debug-space-zoom">🚀 Replay Space Zoom-In (Lake Aleister)</button>
          <button class="btn-secondary" data-action="debug-boost-resources">🍗 +25 Poultry, +$250 &amp; Max Aspects</button>
        </div>
      `;
    } else if (m.tab === 'buildings') {
      bodyHtml = `
        <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:10px">
          Click any house to enter it directly. Every house has its own color palette, items, and resident NPCs.
        </div>
        <div class="debug-grid">
          ${BUILDINGS.map(
            (b) => `
            <button class="btn-secondary" style="text-align:left;border-left:4px solid ${esc(b.accentColor)};padding:8px 10px" data-action="debug-enter-building" data-building="${esc(b.id)}">
              <div style="font-weight:600;color:#f8efe0;font-size:0.86rem">${esc(b.name)}</div>
              <div style="font-size:0.74rem;color:var(--text-muted)">Enter directly (${esc(b.interiorTheme)})</div>
            </button>
          `
          ).join('')}
        </div>
        <div style="font-size:.8rem;color:#ceb4ff;margin:12px 0 6px;text-transform:uppercase;letter-spacing:.06em">✦ Special buildings (${specialBuildings.length})</div>
        <div class="debug-grid">
          ${specialBuildings.map(b => `<button class="btn-secondary" style="text-align:left;border-left:4px solid ${esc(b.accentColor)};padding:8px 10px" data-action="debug-enter-building" data-building="${esc(b.id)}">
            <div style="font-weight:600;color:#f8efe0;font-size:.86rem">✦ ${esc(b.name)}</div>
            <div style="font-size:.74rem;color:var(--text-muted)">(${b.x}, ${b.z}) ${esc(getDistrictAt(b.x,b.z).name)}</div></button>`).join('')}
        </div>
        <div style="font-size:0.8rem;color:#ff9ab5;margin:12px 0 6px;text-transform:uppercase;letter-spacing:0.06em">🎬 Art-House Cinemas (${CINEMA_BUILDINGS.length})</div>
        <div class="debug-grid">
          ${CINEMA_BUILDINGS.map(
            (cb) => `
            <button class="btn-secondary" style="text-align:left;border-left:4px solid ${esc(cb.accentColor)};padding:8px 10px" data-action="debug-enter-building" data-building="${esc(cb.id)}">
              <div style="font-weight:600;color:#ffe6ee;font-size:0.86rem">🎬 ${esc(cb.name)}</div>
              <div style="font-size:0.74rem;color:var(--text-muted)">(${cb.x}, ${cb.z}) ${esc(cb.torontoCounterpart)}</div>
            </button>
          `
          ).join('')}
        </div>
        <div style="font-size:0.8rem;color:#ffd882;margin:12px 0 6px;text-transform:uppercase;letter-spacing:0.06em">📚 Bookstores (${BOOKSTORES.length + EXTRA_BOOKSTORES.length})</div>
        <div class="debug-grid">
          ${[...BOOKSTORES, ...EXTRA_BOOKSTORES].map(
            (bs) => `
            <div class="item-card" style="padding:7px 10px;border-left:3px solid #f2b866;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <div>
                <div style="font-weight:600;color:#ffe8b8;font-size:0.84rem">📚 ${esc(bs.name)}</div>
                <div style="font-size:0.72rem;color:var(--text-muted)">(${bs.x}, ${bs.z}) ${esc(getDistrictAt(bs.x, bs.z).name)}</div>
              </div>
              <div style="display:flex;gap:5px">
                <button class="btn-secondary" style="font-size:0.72rem;padding:4px 8px" data-action="debug-jump-shop" data-x="${bs.x}" data-z="${bs.z + 6}">🧭 Jump</button>
                <button class="btn-secondary" style="font-size:0.72rem;padding:4px 8px" data-action="debug-open-bookstore" data-bookstore="${esc(bs.id)}">Open</button>
              </div>
            </div>
          `
          ).join('')}
        </div>
        <div style="font-size:0.8rem;color:#8be8a8;margin:12px 0 6px;text-transform:uppercase;letter-spacing:0.06em">🥬 Vegetarian Produce Shops (${PRODUCE_SHOPS.length})</div>
        <div class="debug-grid">
          ${PRODUCE_SHOPS.map(
            (ps) => `
            <div class="item-card" style="padding:7px 10px;border-left:3px solid #7be396;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <div>
                <div style="font-weight:600;color:#c8f7d4;font-size:0.84rem">🥬 ${esc(ps.name)}</div>
                <div style="font-size:0.72rem;color:var(--text-muted)">(${ps.x}, ${ps.z}) ${esc(getDistrictAt(ps.x, ps.z).name)}</div>
              </div>
              <div style="display:flex;gap:5px">
                <button class="btn-secondary" style="font-size:0.72rem;padding:4px 8px" data-action="debug-jump-shop" data-x="${ps.x}" data-z="${ps.z + 6}">🧭 Jump</button>
                <button class="btn-secondary" style="font-size:0.72rem;padding:4px 8px" data-action="debug-open-produce" data-produce="${esc(ps.id)}">Open</button>
              </div>
            </div>
          `
          ).join('')}
        </div>
        <div style="font-size:0.8rem;color:#7fd4c8;margin:12px 0 6px;text-transform:uppercase;letter-spacing:0.06em">Historical Parlours (${PARLOUR_BUILDINGS.length})</div>
        <div class="debug-grid">
          ${PARLOUR_BUILDINGS.map(
            (pb) => `
            <button class="btn-secondary" style="text-align:left;border-left:4px solid ${esc(pb.accentColor)};padding:8px 10px" data-action="debug-enter-building" data-building="${esc(pb.id)}">
              <div style="font-weight:600;color:#e6f7f5;font-size:0.86rem">△ ${esc(pb.name)}</div>
              <div style="font-size:0.74rem;color:var(--text-muted)">${esc(pb.torontoCounterpart)}</div>
            </button>
          `
          ).join('')}
        </div>
        <div style="font-size:0.8rem;color:#e6c280;margin:12px 0 6px;text-transform:uppercase;letter-spacing:0.06em">Neighbourhood Houses (${NEIGHBOURHOOD_HOUSES.length})</div>
        <div class="debug-grid" style="padding-right:4px">
          ${NEIGHBOURHOOD_HOUSES.map(
            (nh) => `
            <button class="btn-secondary" style="text-align:left;border-left:4px solid ${esc(nh.accentColor)};padding:8px 10px" data-action="debug-enter-building" data-building="${esc(nh.id)}">
              <div style="font-weight:600;color:#fff0d4;font-size:0.86rem">🏠 ${esc(nh.name)}</div>
              <div style="font-size:0.74rem;color:var(--text-muted)">(${nh.x}, ${nh.z}) ${esc(nh.torontoCounterpart)}</div>
            </button>
          `
          ).join('')}
        </div>
        <div style="font-size:0.8rem;color:var(--gold);margin:10px 0 6px;text-transform:uppercase;letter-spacing:0.06em">Exterior Landmarks &amp; Map Edges</div>
        <div class="debug-grid">
          <button class="btn-secondary" data-action="debug-exit-street">🚪 Exit to Streets (Start Area)</button>
          <button class="btn-secondary" data-action="debug-port-tree">🌳 Port to Queen's Park Tree</button>
          <button class="btn-secondary" data-action="debug-port-edge" data-edge="west">🌲 West Edge (Humber &amp; High Park)</button>
          <button class="btn-secondary" data-action="debug-port-edge" data-edge="north">🏛️ North Edge (Eglinton &amp; Forest Hill)</button>
          <button class="btn-secondary" data-action="debug-port-edge" data-edge="east">🌊 East Edge (Scarborough Bluffs)</button>
          <button class="btn-secondary" data-action="debug-port-edge" data-edge="south">⛵ South Edge (Lake Aleister Esplanade)</button>
        </div>
      `;
    } else if (m.tab === 'quests') {
      bodyHtml = `
        <div style="font-size:0.84rem;color:var(--gold);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.06em">✦ ${SECRET_QUESTS.length} Secret Questlines &amp; Assigned NPCs</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px">
          ${SECRET_QUESTS.map((sq) => {
            const st = this.store.getSecretQuestStatus(sq.id);
            return `
              <div class="item-card" style="padding:9px 11px;border-left:4px solid ${esc(sq.accentColor)}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <strong style="color:${esc(sq.accentColor)}">${esc(sq.title)}</strong>
                  <span class="hud-pill" style="font-size:0.72rem">${st === 'completed' ? '✓ Completed' : st === 'active' ? `Active (Step ${this.displaySecretStep(sq.id)}/3)` : 'Not Started'}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin:3px 0 6px">
                  NPC Giver: <strong style="color:#f5ebd8">${esc(sq.giverNpcName)}</strong> (${esc(sq.giverDistrict)}, ${sq.giverPos.x}, ${sq.giverPos.z})
                  ${sq.worldEntity ? ` | Target: <strong style="color:#ffe299">${esc(sq.worldEntity.name)}</strong> (${sq.worldEntity.pos.x}, ${sq.worldEntity.pos.z})` : ''}
                  | Book: <em>${esc(sq.rewardBook.title)}</em>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button class="btn-secondary" style="font-size:0.75rem;padding:4px 9px" data-action="debug-jump-secret-npc" data-secret="${esc(sq.id)}">🧭 Jump &amp; Talk to ${esc(sq.giverNpcName)}</button>
                  ${
                    sq.worldEntity
                      ? `<button class="btn-secondary" style="font-size:0.75rem;padding:4px 9px" data-action="debug-jump-secret-entity" data-secret="${esc(sq.id)}">✨ Spawn &amp; Jump to ${esc(sq.worldEntity.name)}</button>`
                      : ''
                  }
                  <button class="btn-primary" style="font-size:0.75rem;padding:4px 9px" data-action="debug-complete-secret" data-secret="${esc(sq.id)}">📖 Complete &amp; Grant Book</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div style="font-size:0.84rem;color:var(--gold);margin:10px 0 6px;text-transform:uppercase;letter-spacing:0.06em">🃏 Full 22-Step Main Arcana Questline &amp; Included NPCs</div>
        <div style="display:flex;flex-direction:column;gap:5px;padding-right:4px">
          ${this.store.majorCards
            .map((c) => {
              const done = s.collectedCardIds.includes(c.id);
              const giver = this.store.npcMap.get(c.quest.giverNpcId);
              const bld = c.quest.locationType === 'building' ? getBuildingById(c.quest.locationId) : null;
              return `
                <div class="item-card" style="padding:7px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <div>
                    <strong style="color:${done ? '#7be396' : '#ffe299'};font-size:0.84rem">${done ? '✓' : `#${c.mainOrder}`} ${esc(c.romanOrRank)} ${esc(c.title)}</strong>
                    <div style="font-size:0.75rem;color:var(--text-muted)">NPC: ${esc(giver?.name ?? c.quest.giverNpcId)} | ${esc(bld ? bld.name : getDistrictAt(c.quest.x, c.quest.z).name)}</div>
                  </div>
                  <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-jump-card-npc" data-card="${esc(c.id)}">⚡ Jump Here</button>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    } else if (m.tab === 'npcs') {
      const spokenSet = new Set(s.spokenNpcIds ?? []);
      const metBadge = (id: string) =>
        spokenSet.has(id)
          ? '<span style="color:#7be396;font-size:0.72rem;margin-left:6px">✓ Met</span>'
          : '<span style="color:var(--text-muted);font-size:0.72rem;margin-left:6px">Unmet</span>';
      const realNameBadge = (id: string) => {
        const real = zenMaster(id)?.model ?? getDebugNpcRealName(id);
        return real
          ? `<span style="color:#9ad8ff;font-size:0.72rem;margin-left:6px;padding:1px 6px;border-radius:4px;background:rgba(120,185,255,0.12);border:1px solid rgba(120,185,255,0.26)">Real: ${esc(real)}</span>`
          : '';
      };
      const allCoreNpcs = Array.from(this.store.npcMap.values()).filter(
        (n) => !INDOOR_RESIDENTS.some((r) => r.id === n.id) && !CROWLEY_SALON_NPCS.some((sn) => sn.id === n.id)
      );
      const billionaires = EXTRA_WANDERERS.filter((w) => isBillionaireId(w.id));
      const nobles = EXTRA_WANDERERS.filter((w) => isNobleId(w.id) || w.discipline === 'noble');
      const oracles = EXTRA_WANDERERS.filter((w) => w.id === MYHAT_MYCANDY_ID);
      const musicians = EXTRA_WANDERERS.filter((w) => w.discipline === 'musician');
      const locals = STREET_WANDERERS.filter((w) => w.id === stephen.id || w.id === ANDY_RYAN_WANDERER_ID || w.id === NON_FISHERMAN_WANDERER_ID);
      const philosophers = EXTRA_WANDERERS.filter(
        (w) =>
          w.discipline === 'philosopher' &&
          !isBillionaireId(w.id) &&
          w.id !== MYHAT_MYCANDY_ID &&
          w.id !== ANDY_RYAN_WANDERER_ID &&
          w.id !== NON_FISHERMAN_WANDERER_ID
      );
      const psychologists = EXTRA_WANDERERS.filter((w) => w.discipline === 'psychologist');
      const hypnotists = EXTRA_WANDERERS.filter((w) => w.discipline === 'hypnotist');
      const allBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];

      const renderWandererGroup = (title: string, color: string, list: typeof STREET_WANDERERS, openByDefault = false) => `
        <details class="lore-disclosure" ${openByDefault ? 'open' : ''} style="margin-bottom:8px">
          <summary style="color:${color};font-weight:600">${title} (${list.length})</summary>
          <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;padding-right:4px">
            ${list
              .map(
                (w) => `
              <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <div>
                  <strong style="color:#f8ebd2;font-size:0.84rem">${roleIcon(wandererIcon(w))}${esc(w.name)}</strong>${realNameBadge(w.id)}${metBadge(w.id)}
                  <div style="font-size:0.74rem;color:var(--text-muted)">${esc(w.title)} · ${esc(w.district)} (${w.pos.x}, ${w.pos.z})</div>
                </div>
                <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-jump-wanderer" data-wanderer="${esc(w.id)}">🧭 Jump &amp; Talk</button>
              </div>
            `
              )
              .join('')}
          </div>
        </details>
      `;

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <div style="font-size:0.84rem;color:var(--text-muted)">
            All Toronno NPCs grouped by role &amp; archetype. Met so far: <strong style="color:#7be396">${spokenSet.size}</strong>.
          </div>

        </div>
        <div style="padding-right:4px">
          <details class="lore-disclosure" open><summary>Special encounters</summary>
            <div class="item-card"><strong>${roleIcon('🎸')}Phelan the Failing Felon · ${availableReadings(this.store.state).length}/${readingIds.length} card discussions unlocked</strong>
              <button class="btn-secondary" data-action="debug-enter-building" data-building="guitar_kennel">Visit Kennel</button>
            </div>
            <div class="item-card"><strong>${roleIcon('🌿')}GreenParsley</strong>
              <button class="btn-secondary" data-action="debug-enter-building" data-building="hemp_emporium">Visit Emporium</button>
            </div>
          </details>
          ${rareEncounters}
          ${renderWandererGroup('🕊️ Oracle', '#f2d194', oracles, true)}
          <details class="lore-disclosure" style="margin-bottom:8px" open>
            <summary style="color:#ff9ab5;font-weight:600">🎬 Film Directors (${CINEMA_DIRECTORS.length})</summary>
            <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px">
              ${CINEMA_DIRECTORS.map(
                (dir) => `
                <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <div>
                    <strong style="color:${esc(dir.accentColor)};font-size:0.84rem">${roleIcon('🎬')}${esc(dir.name)}</strong>${realNameBadge(dir.id)}${metBadge(dir.id)}
                    <div style="font-size:0.74rem;color:var(--text-muted)">${esc(dir.title)}</div>
                  </div>
                  <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-enter-cinema-director" data-cinema="${esc(dir.homeCinemaId)}" data-director="${esc(dir.id)}">🎬 Enter Cinema</button>
                </div>
              `
              ).join('')}
            </div>
          </details>
          ${renderWandererGroup('👑 Nobles', '#e2b8ff', nobles, true)}
          ${renderWandererGroup('💰 Billionaires', '#ffd878', billionaires, true)}
          ${renderWandererGroup('🎸 Musicians (incl. Hairy Magg)', '#ff9ec8', musicians, true)}
          <details class="lore-disclosure" style="margin-bottom:8px" open>
            <summary style="color:#ffcf78;font-weight:600">🐉 Secret Entities (${SECRET_WORLD_ENTITIES.length})</summary>
            <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px">
              ${SECRET_WORLD_ENTITIES.map(
                (se) => `
                <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <div>
                    <strong style="color:#ffe4a8;font-size:0.84rem">${roleIcon(secretIcon(se.id))}${esc(se.name)}</strong>${realNameBadge(se.id)}${metBadge(se.id)}
                    <div style="font-size:0.74rem;color:var(--text-muted)">${esc(se.subtitle)} · ${esc(se.locationLabel)} (${se.pos.x}, ${se.pos.z})</div>
                  </div>
                  <div>
                    <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-teleport-secret-entity" data-entity="${esc(se.id)}">🧭 Jump</button>
                    <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-jump-secret-entity" data-secret="${esc(se.questId)}">✨ Spawn &amp; Jump</button>
                  </div>
                </div>
              `
              ).join('')}
            </div>
          </details>
          ${renderWandererGroup('🔑 Landlord & Locals', '#f2b872', locals, true)}

          <details class="lore-disclosure" style="margin-bottom:8px">
            <summary style="color:#a8e6b8;font-weight:600">🏪 Bookstore &amp; Produce Clerks (${allBookstores.length + PRODUCE_SHOPS.length})</summary>
            <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;padding-right:4px">
              ${allBookstores
                .map(
                  (bs) => `
                <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <div>
                    <strong style="color:#ffe4a8;font-size:0.84rem">${roleIcon('📚')}${esc(bs.name)}</strong>
                    <div style="font-size:0.74rem;color:var(--text-muted)">${esc(BOOKSTORE_CHARACTERS[bs.id]?.ownerName ?? "Bookshop Clerk")} · ${esc(getDistrictAt(bs.x, bs.z).name)} (${bs.x}, ${bs.z})</div>
                  </div>
                  <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-open-bookstore" data-bookstore="${esc(bs.id)}">📚 Open Shop</button>
                </div>
              `
                )
                .join('')}
              ${PRODUCE_SHOPS.map(
                (ps) => `
                <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <div>
                    <strong style="color:#b8f0c0;font-size:0.84rem">${roleIcon('🥬')}${esc(ps.name)}</strong>
                    <div style="font-size:0.74rem;color:var(--text-muted)">${esc(ps.clerkName)} · ${esc(getDistrictAt(ps.x, ps.z).name)} (${ps.x}, ${ps.z})</div>
                  </div>
                  <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-open-produce" data-produce="${esc(ps.id)}">🥬 Open Shop</button>
                </div>
              `
              ).join('')}
            </div>
          </details>

          ${renderWandererGroup('🧘 Zen Masters','#b8cdbb',STREET_WANDERERS.filter(w=>w.discipline==='zen'))}
          ${renderWandererGroup('🦉 Philosophers', '#d5c2ff', philosophers)}
          ${renderWandererGroup('🧠 Psychologists', '#9ad4ff', psychologists)}
          ${renderWandererGroup('🌀 Hypnotists & Magnetists', '#8fe8e0', hypnotists)}

          <details class="lore-disclosure" style="margin-bottom:8px">
            <summary style="color:#ffd882;font-weight:600">🃏 Core Arcana Keepers (${allCoreNpcs.length})</summary>
            <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;padding-right:4px">
              ${allCoreNpcs
                .map((n) => {
                  const loc = n.buildingId ? (getBuildingById(n.buildingId)?.name ?? n.buildingId) : `${getDistrictAt(n.x, n.z).name} (${n.x}, ${n.z})`;
                  return `
                    <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                      <div>
                        <strong style="color:#ffe4a8;font-size:0.84rem">${roleIcon('🃏')}${esc(n.name)}</strong>${realNameBadge(n.id)}${metBadge(n.id)}
                        <div style="font-size:0.74rem;color:var(--text-muted)">${esc(n.archetype)} · ${esc(loc)}</div>
                      </div>
                      <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-open-npc" data-npc="${esc(n.id)}">💬 Talk</button>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </details>

          <details class="lore-disclosure" style="margin-bottom:8px">
            <summary style="color:#7fd4c8;font-weight:600">🏛️ Historical Salon &amp; Indoor Residents (${CROWLEY_SALON_NPCS.length + INDOOR_RESIDENTS.length})</summary>
            <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;padding-right:4px">
              ${[...CROWLEY_SALON_NPCS, ...INDOOR_RESIDENTS]
                .map((r) => {
                  const bName = getBuildingById(r.buildingId)?.name ?? r.buildingId;
                  return `
                    <div class="item-card" style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                      <div>
                        <strong style="color:#e6f7f5;font-size:0.84rem">${roleIcon(CROWLEY_SALON_NPCS.some(sn=>sn.id===r.id) ? '🏛️' : '🏠')}${esc(r.name)}</strong>${realNameBadge(r.id)}${metBadge(r.id)}
                        <div style="font-size:0.74rem;color:var(--text-muted)">${esc(bName)}</div>
                      </div>
                      <button class="btn-secondary" style="font-size:0.74rem;padding:4px 9px" data-action="debug-enter-building" data-building="${esc(r.buildingId)}">🏠 Enter</button>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </details>

          <details class="lore-disclosure" style="margin-bottom:4px">
            <summary style="color:#ffb878;font-weight:600">🍺 Toronno Thelema (${THELEMA_WIZARDS.length})</summary>
            ${THELEMA_WIZARDS.map(w => `<div class="item-card"><strong>${roleIcon('🍺')}${esc(w.name)}</strong></div>`).join('')}
            <button class="btn-secondary" data-action="debug-thelema-port">Enter Gathering</button>
          </details>
        </div>
      `;
    } else if (m.tab === 'stats') {
      const sfxEntries = Object.entries(GOTHIC_SUBTLE_SFX) as [GothicSubtleCue, (typeof GOTHIC_SUBTLE_SFX)[GothicSubtleCue]][];
      const allCoreNpcs = Array.from(this.store.npcMap.values()).filter(
        (n) => !INDOOR_RESIDENTS.some((r) => r.id === n.id) && !CROWLEY_SALON_NPCS.some((sn) => sn.id === n.id)
      );
      const allBookstoresList = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
      const totalDialogEntries = [...this.store.npcMap.values()].reduce((sum, npc) => sum + npc.dialogueTopics.length, 0);
      const totalHouses = new Set([...BUILDINGS, ...PARLOUR_BUILDINGS, ...NEIGHBOURHOOD_HOUSES,
        ...CINEMA_BUILDINGS, ...allBookstoresList, ...PRODUCE_SHOPS, ...specialBuildings].map(b => b.id)).size;
      // Count persistent roles once. Special wanderer groups already belong to STREET_WANDERERS.
      const totalChars = new Set([
        ...allCoreNpcs, ...INDOOR_RESIDENTS, ...CROWLEY_SALON_NPCS, ...STREET_WANDERERS,
        ...CINEMA_DIRECTORS, ...SECRET_WORLD_ENTITIES, ...THELEMA_WIZARDS,
        ...allBookstoresList, ...PRODUCE_SHOPS, {id:'nollid'}, {id:'uncle_al'}, {id:'greenparsley'}, {id:'phelan'}
      ].map(person => person.id)).size;

      // Exact live book census by rarity across all bookstore, lexicon, director, Dillon self-written, billionaire & secret collections
      const allShopBooks = [
        ...EDGY_BOOKS,
        ...EXTRA_EDGY_BOOKS,
        ...LEXICON_BOOKS,
        ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS,
        ...DILLON_SELF_BOOKS
      ];
      const folios = [...SECRET_QUESTS.map(q => q.rewardBook), ...BILLIONAIRE_RARE_BOOKS, RAP_FEUD_BOOK, BARRON_OBORMA_BOOK];
      const catalog = new Map([...allShopBooks, ...folios].map(b => [b.id, b]));
      const rarityCounts: Record<BookRarity, number> = {
        common: 0,
        uncommon: 0,
        rare: 0,
        epic: 0,
        legendary: 0
      };
      for (const bk of catalog.values()) {
        const r = getBookRarity(bk.id, 'dollarDisplay' in bk ? parseBaseDollar(bk.dollarDisplay) : undefined);
        rarityCounts[r] = (rarityCounts[r] ?? 0) + 1;
      }
      const secretFolioCount = new Set(folios.map(b => b.id)).size;
      const totalBooksAll = catalog.size;
      const billionaireRoundCount = BILLIONAIRE_SPECS.reduce((sum, b) => sum + b.rounds.length, 0);
      const totalQuestArcs =
        this.store.allCards.length +
        SECRET_QUESTS.length +
        billionaireRoundCount +
        NOBLE_SPECS.length +
        CINEMA_DIRECTORS.length +
        2; // Arcane Rap Feud and Twelve Hours
      const totalMusings =
        DAYLIGHT_MUSINGS.length + animalMusings.length +
        DILLON_IDEAS_SHORT_MUSINGS.length + readingNotes.length + authenticityMusings.length + resumeMusings.length + friendlyThoughts.length + 2 + CROWLEY_HYPNOTIST_THOUGHTS.length + Object.keys(suspectCoalbucket).length +
        DILLON_HYPNOTISM_CROWLEY_MUSINGS.length +
        TOBLERONNO_POSITIVE_MUSINGS.length +
        TOBLERONNO_SUPER_SUGARED_INDULGENCE_MUSINGS.length +
        TOBLERONNO_FADE_MUSINGS.length;

      bodyHtml = `
        <div class="debug-stat-grid" style="margin-bottom:12px">
          <div class="debug-stat-card"><div class="debug-stat-label">Named World NPCs</div><div class="debug-stat-value">${totalChars}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Total Quests &amp; Arcs</div><div class="debug-stat-value">${totalQuestArcs}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Buildings &amp; Shops</div><div class="debug-stat-value">${totalHouses}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Total Books &amp; Folios</div><div class="debug-stat-value">${totalBooksAll}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">NPC dialogue topics</div><div class="debug-stat-value">${totalDialogEntries.toLocaleString()}</div></div>
          <div class="debug-stat-card"><div class="debug-stat-label">Guitar tracks / sampled cues</div><div class="debug-stat-value">${GUITAR_SAMPLE_TRACKS.length} / ${sfxEntries.length + CROW_CAW_SAMPLE_URLS.length}</div></div>
        </div>

        <details class="lore-disclosure" open style="margin-bottom:10px">
          <summary style="color:#ffd882;font-weight:600">📊 Complete World Content Breakdown (NPCs, Quests, Buildings, Books by Rarity &amp; Lines)</summary>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px;margin-top:8px;font-size:0.82rem;line-height:1.55">
            <div class="item-card" style="padding:8px 10px">
              <strong style="color:#ffd882">👥 Characters (${totalChars})</strong>
              <div>• Core Arcana Keepers: <strong>${allCoreNpcs.length}</strong></div>
              <div>• House Residents &amp; Salon: <strong>${INDOOR_RESIDENTS.length}</strong> + <strong>${CROWLEY_SALON_NPCS.length}</strong></div>
              <div>• Special encounters: Nollid, Uncle Al (${transmissions.length} transmissions), GreenParsley and Phelan</div>
              <div>• Street Wanderers: <strong>${STREET_WANDERERS.length}</strong> (includes ${ZEN_MASTERS.length} Zen Masters, nobles, billionaires and the Oracle)</div>
              <div>• Film Directors: <strong>${CINEMA_DIRECTORS.length}</strong></div>
              <div>• Rare Entities: <strong>${SECRET_WORLD_ENTITIES.length}</strong></div>
              <div>• Shopkeepers: <strong>${allBookstoresList.length + PRODUCE_SHOPS.length}</strong></div>
              <div>• Toronno Thelema: <strong>${THELEMA_WIZARDS.length}</strong></div>
              <small>Excludes random pedestrians and phone-only contacts.</small>
            </div>
            <div class="item-card" style="padding:8px 10px">
              <strong style="color:#9ad4ff">🗺️ Quests &amp; Arcs (${totalQuestArcs})</strong>
              <div>• Major / Minor Arcana: <strong>${this.store.majorCards.length}</strong> / <strong>${this.store.minorCards.length}</strong> (${this.store.allCards.length} Deck)</div>
              <div>• Secret Quests + Rap Feud: <strong>${SECRET_QUESTS.length}</strong> + <strong>1</strong> (${RAP_FEUD_ROUNDS.length} rounds) + Twelve Hours</div>
              <div>• Billionaire Challenges: <strong>${billionaireRoundCount}</strong></div>
              <div>• Noble &amp; Director Storylines: <strong>${NOBLE_SPECS.length}</strong> + <strong>${CINEMA_DIRECTORS.length}</strong></div>
            </div>
            <div class="item-card" style="padding:8px 10px">
              <strong style="color:#8be8a8">🏛️ Buildings &amp; Shops (${totalHouses})</strong>
              <div>• Core Sanctuaries: <strong>${BUILDINGS.length}</strong> (+ ${specialBuildings.length} special venues)</div>
              <div>• Bookstores / Produce Shops: <strong>${allBookstoresList.length}</strong> / <strong>${PRODUCE_SHOPS.length}</strong></div>
              <div>• Parlours / Houses / Cinemas: <strong>${PARLOUR_BUILDINGS.length}</strong> / <strong>${NEIGHBOURHOOD_HOUSES.length}</strong> / <strong>${CINEMA_BUILDINGS.length}</strong></div>
            </div>
            <div class="item-card" style="padding:8px 10px">
              <strong style="color:#e2b8ff">📚 Books by Rarity (${totalBooksAll})</strong>
              <div>• <span style="color:${BOOK_RARITY_META.common.color}">Common</span>: <strong>${rarityCounts.common}</strong> · <span style="color:${BOOK_RARITY_META.uncommon.color}">Uncommon</span>: <strong>${rarityCounts.uncommon}</strong></div>
              <div>• <span style="color:${BOOK_RARITY_META.rare.color}">Rare</span>: <strong>${rarityCounts.rare}</strong> · <span style="color:${BOOK_RARITY_META.epic.color}">Epic</span>: <strong>${rarityCounts.epic}</strong></div>
              <div>• <span style="color:${BOOK_RARITY_META.legendary.color}">Legendary</span>: <strong>${rarityCounts.legendary}</strong></div>
              <div>• Secret / Quest Folios: <strong>${secretFolioCount}</strong></div>
            </div>
            <div class="item-card" style="padding:8px 10px">
              <strong style="color:#ffb878">💬 Conversations &amp; World Text</strong>
              <div>• NPC dialogue topics: <strong>${totalDialogEntries.toLocaleString()}</strong></div>
              <div>• Selected ambient musing pools: <strong>${totalMusings}</strong></div>
              <div>• Alley Chalk / Payphones: <strong>${ALLEY_MARGINALIA.length}</strong> / <strong>${PAYPHONE_SPOTS.length}</strong></div>
              <div>• Winning / Nollid / Customers: ${winning.length} / ${argumentsWithNollid.length} / ${customers.length}</div>
              <div>• Newspaper stories: ${stories.length}</div>
              <div>• Phone Feeds (Y / Finster / Disbar): <strong>${Y_APP_BARKS.length}</strong> / <strong>${FINSTERGRAM_POSTS.length}</strong> / <strong>${COALBUCKET_ENTRIES.length}</strong></div>
            </div>
          </div>
        </details>

        <div id="debug-media-now-playing" style="margin-bottom:10px;padding:8px 12px;border-left:3px solid var(--gold);border-radius:5px;background:rgba(232,189,104,0.1);font-size:0.88rem;color:#fff0d4">
          Click any guitar track or sound effect below to audition it immediately without closing this list.
        </div>

        <details class="lore-disclosure" open style="margin-bottom:10px">
          <summary style="color:#ffd882;font-weight:600">🎸 Music Samples (${GUITAR_SAMPLE_TRACKS.length} Guitar Tracks — click original name to play)</summary>
          <div style="display:flex;flex-direction:column;gap:4px;margin-top:8px;padding-right:4px">
            ${GUITAR_SAMPLE_TRACKS.map((t, idx) => {
              const fname = t.url.split('/').pop() ?? t.url;
              return `
                <button class="btn-secondary debug-track" data-action="debug-play-guitar" data-idx="${idx}">
                  <strong>▶ ${idx + 1} · ${esc(t.title)}</strong>
                  <span>${esc(t.source)} · ${esc(fname)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </details>

        <details class="lore-disclosure" style="margin-bottom:10px">
          <summary style="color:#ffd882;font-weight:600">🔊 Sound Effects (${sfxEntries.length} Gothic Cues + ${CROW_CAW_SAMPLE_URLS.length} Crow Caws — click to play)</summary>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-right:4px">
            ${sfxEntries
              .map(([cue, spec]) => {
                const fname = spec.url.split('/').pop() ?? spec.url;
                return `<button class="btn-secondary" style="font-size:0.8rem;padding:5px 9px" data-action="debug-play-sfx" data-cue="${esc(cue)}" title="${esc(spec.url)}">▶ ${esc(cue)} <span style="opacity:0.65">(${esc(fname)})</span></button>`;
              })
              .join('')}
            <button class="btn-secondary" style="font-size:0.8rem;padding:5px 9px;border-color:#9fc5e8" data-action="debug-play-crow">▶ crow_caw (${CROW_CAW_SAMPLE_URLS.length} real samples)</button>
          </div>
        </details>

        <details class="lore-disclosure" style="margin-bottom:8px">
          <summary style="color:#ffd882;font-weight:600">💬 Dialogue Samples by Character</summary>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;padding-right:4px">
            <div style="font-size:0.82rem;color:#7fd4c8;text-transform:uppercase;letter-spacing:0.06em">Core Arcana NPCs (${allCoreNpcs.length})</div>
            ${allCoreNpcs
              .map((n) => {
                const exs = this.getNpcExchanges(n.id);
                const loc = n.buildingId ? (getBuildingById(n.buildingId)?.name ?? n.buildingId) : `${getDistrictAt(n.x, n.z).name} (${n.x}, ${n.z})`;
                return `
                  <details class="item-card" style="padding:7px 10px">
                    <summary style="cursor:pointer;font-size:0.88rem;color:#ffe4a8"><strong>${roleIcon('🃏')}${esc(n.name)}</strong> — <span style="color:var(--text-muted)">${esc(loc)} (${n.dialogueTopics.length} topics, ${exs.length} exchanges)</span></summary>
                    <div style="font-size:0.84rem;margin-top:6px;line-height:1.5">
                      <div><strong>Greeting:</strong> ${esc(n.greeting)}</div>
                      ${n.dialogueTopics.map((tp) => `<div style="margin-top:4px"><em>• ${esc(tp.label)}:</em> ${esc(tp.reply)}</div>`).join('')}
                      <div style="margin-top:6px"><button class="btn-secondary" style="font-size:0.76rem;padding:4px 9px" data-action="debug-open-npc" data-npc="${esc(n.id)}">💬 Open Live Dialog</button></div>
                    </div>
                  </details>
                `;
              })
              .join('')}

            <div style="font-size:0.82rem;color:#e6c280;text-transform:uppercase;letter-spacing:0.06em;margin-top:6px">Indoor House Residents (${INDOOR_RESIDENTS.length})</div>
            ${INDOOR_RESIDENTS.map((r) => {
              const bName = getBuildingById(r.buildingId)?.name ?? r.buildingId;
              return `
                <details class="item-card" style="padding:7px 10px">
                  <summary style="cursor:pointer;font-size:0.88rem;color:#f5e4c4"><strong>${roleIcon(CROWLEY_SALON_NPCS.some(sn=>sn.id===r.id) ? '🏛️' : '🏠')}${esc(r.name)}</strong> — <span style="color:var(--text-muted)">${esc(bName)} (${r.dialogueTopics.length} topics)</span></summary>
                  <div style="font-size:0.84rem;margin-top:6px;line-height:1.5">
                    <div><strong>Greeting:</strong> ${esc(r.greeting)}</div>
                    ${r.dialogueTopics.map((tp) => `<div style="margin-top:4px"><em>• ${esc(tp.label)}:</em> ${esc(tp.reply)}</div>`).join('')}
                    <div style="margin-top:6px"><button class="btn-secondary" style="font-size:0.76rem;padding:4px 9px" data-action="debug-enter-building" data-building="${esc(r.buildingId)}">🏠 Enter ${esc(bName)}</button></div>
                  </div>
                </details>
              `;
            }).join('')}

            <div style="font-size:0.82rem;color:#7fd4c8;text-transform:uppercase;letter-spacing:0.06em;margin-top:6px">Historical Salon Thinkers (${CROWLEY_SALON_NPCS.length})</div>
            ${CROWLEY_SALON_NPCS.map((sn) => {
              const bName = getBuildingById(sn.buildingId)?.name ?? sn.buildingId;
              return `
                <details class="item-card" style="padding:7px 10px">
                  <summary style="cursor:pointer;font-size:0.88rem;color:#d6f5ef"><strong>${roleIcon('🏛️')}${esc(sn.name)}</strong> (${esc(sn.historicalName)}) — <span style="color:var(--text-muted)">${esc(bName)}</span></summary>
                  <div style="font-size:0.84rem;margin-top:6px;line-height:1.5">
                    <div><strong>Greeting:</strong> ${esc(sn.greeting)}</div>
                    ${sn.dialogueTopics.map((tp) => `<div style="margin-top:4px"><em>• ${esc(tp.label)}:</em> ${esc(tp.reply)}</div>`).join('')}
                    <div style="margin-top:6px"><button class="btn-secondary" style="font-size:0.76rem;padding:4px 9px" data-action="debug-enter-building" data-building="${esc(sn.buildingId)}">△ Enter ${esc(bName)}</button></div>
                  </div>
                </details>
              `;
            }).join('')}

            <div style="font-size:0.82rem;color:#c9b4f5;text-transform:uppercase;letter-spacing:0.06em;margin-top:6px">Street Wanderers (${STREET_WANDERERS.length})</div>
            ${STREET_WANDERERS.map((w) => `
              <details class="item-card" style="padding:7px 10px">
                <summary style="cursor:pointer;font-size:0.88rem;color:#e4d9ff"><strong>${roleIcon(wandererIcon(w))}${esc(w.name)}</strong> — <span style="color:var(--text-muted)">${esc(w.district)} (${w.pos.x}, ${w.pos.z})</span></summary>
                <div style="font-size:0.84rem;margin-top:6px;line-height:1.5">
                  <div><strong>Greeting:</strong> ${esc(w.greeting)}</div>
                  ${w.discipline === 'zen'
                    ? `<div>Zen Master · ${esc(w.model)}</div>`
                    : `<div style="margin-top:4px"><strong>Hint:</strong> ${esc(w.questNudge)}</div>
                       <div style="margin-top:4px"><strong>Theory:</strong> ${esc(w.ramblingTheory)}</div>`}
                  <div style="margin-top:6px"><button class="btn-secondary" style="font-size:0.76rem;padding:4px 9px" data-action="debug-jump-wanderer" data-wanderer="${esc(w.id)}">🧭 Jump to ${esc(w.name)}</button></div>
                </div>
              </details>
            `).join('')}

            <div style="font-size:0.82rem;color:#ffd099;text-transform:uppercase;letter-spacing:0.06em;margin-top:6px">coalbucket (Disbar)</div>
            <details class="item-card" style="padding:7px 10px">
              <summary style="cursor:pointer;font-size:0.88rem;color:#ffd8a8"><strong>coalbucket</strong> — ${COALBUCKET_ENTRIES.length} quest hints, ${COALBUCKET_BICKERING_EXCHANGES.length} bickering threads, ${COALBUCKET_CROWLEY_RUMOR_THREADS.length} Crowley-identity rumors, ${winning.length} Winning exchanges, ${laycreek.length} Laycreek chats and ${laycreekMusings.length} band musings</summary>
              <div style="font-size:0.84rem;margin-top:6px;line-height:1.5">
                ${COALBUCKET_BICKERING_EXCHANGES.slice(0, 12).map((b) => `<div style="margin-top:4px"><strong>${esc(b.topic)}:</strong> ${esc(b.turns[0].text)} → <em>${esc(b.turns[1].text)}</em></div>`).join('')}
              </div>
            </details>
          </div>
        </details>
      `;
    } else if (m.tab === 'arcana') {
      bodyHtml = `
        <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px">
          Current Deck: <strong style="color:var(--gold)">${majorCount}/${this.store.majorCards.length} Major</strong> &amp; <strong style="color:#c8d8ff">${minorCount}/${this.store.minorCards.length} Minor</strong> (${majorCount + minorCount}/${this.store.allCards.length} total)
        </div>
        <div class="debug-grid">
          <button class="btn-primary" data-action="debug-grant-all-arcana">🃏 Grant All ${this.store.allCards.length} Arcana</button>
          <button class="btn-primary" style="background:linear-gradient(135deg,#4f2e78,#c48b3b)" data-action="debug-unlock-citadel">🗼 Unlock &amp; Open The Citadel (Bypass 20 Cards)</button>
          <button class="btn-primary" style="background:linear-gradient(135deg,#664212,#c98a2e)" data-action="debug-all-22-majors">🌟 Trigger All ${this.store.majorCards.length} Greater Arcana (Tree Awakens!)</button>
          <button class="btn-primary" style="background:linear-gradient(135deg,#2a4f6d,#d98a2e)" data-action="debug-before-daytime-scatter">🌊 Lake Pier — Final Choice (${this.store.allCards.length}/${this.store.allCards.length})</button>
          <button class="btn-primary" style="background:linear-gradient(135deg,#8f2618,#e37c2d)" data-action="debug-ending-burn">✦ Play True Ending</button>
          <button class="btn-secondary" data-action="debug-ending-light">⏩ Jump to Epilogue</button>
          <button class="btn-secondary" data-action="debug-boost-resources">🍗 +25 Poultry, +$250 &amp; All ${BUILDINGS.length} Miracles</button>
          <button class="btn-secondary" data-action="debug-add-all-books">📚 Add All Books in Game to Collection</button>
          <button class="btn-secondary" data-action="reset-save">🧹 Reset Progress to Fresh Night</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <h3>Travel and world</h3>
        <div class="debug-grid">
          <button class="btn-primary" data-action="debug-thelema-port">🔥 Enter Toronno Thelema Meetup Hall</button>
          <button class="btn-primary" style="background:linear-gradient(135deg,#664c22,#b5893a)" data-action="debug-enter-bookstore">📚 Enter Dillon’s Bookshop</button>
          <button class="btn-secondary" data-action="debug-toggle-idle-orbit">🌀 Toggle Idle Orbit Camera (T)</button>
          <button class="btn-secondary" data-action="debug-toggle-map-fog">🗺️ Fog of Unknowing: ${s.mapFogRevealed ? 'LIFTED (All Visible)' : 'ACTIVE (Explore to Reveal)'}</button>
          <button class="btn-secondary" data-action="debug-cycle-weather">🌧️ Crossfade Weather (${esc(this.currentWeatherMode)})</button>
          <button class="btn-secondary" data-action="debug-board-streetcar">🚃 Board Nearest Streetcar</button>
          <button class="btn-secondary" data-action="debug-jump-pier">🌊 Jump to Lake Aleister Boardwalk &amp; Pier</button>
          <button class="btn-secondary" data-action="debug-jump-turing">🧮 Jump to Alan Tur-Ring (Forest Hill)</button>
        </div>
        <h3>Street encounters</h3>
        <div class="debug-grid">
          <button class="btn-secondary" data-action="debug-event-payphone">☎️ Answer Random Payphone</button>
          <button class="btn-secondary" data-action="debug-event-marginalia">✏️ Read Random Chalk Marginalia</button>
          <button class="btn-secondary" data-action="debug-toggle-hungry">🥬 Toggle Hungry Mood (${this.store.getOrganicNourishment()}%)</button>
          <button class="btn-secondary" data-action="debug-event-lady">👑 Trigger Immaculate Lady Apparition</button>
          <button class="btn-secondary" data-action="debug-event-poultry">🍗 Trigger Midnight Poultry Errand</button>
          <button class="btn-secondary" data-action="debug-event-signpost">🪧 Open Random Street Signpost Joke</button>
          <button class="btn-secondary" data-action="debug-event-coalbucket">💬 Force Coalbucket Disbar DM</button>
          <button class="btn-secondary" data-action="debug-event-thought">💭 Trigger Inner Thought</button>
          <button class="btn-secondary" data-action="debug-trigger-misadventure" data-misadventure="misadv_atlas_shrugged">🧱 Atlas Shrugged Detour</button>
          <button class="btn-secondary" data-action="debug-trigger-not-die">🛡️ Trigger "YOU DID NOT DIE" Parody</button>
          ${rareEncounters}
          <button class="btn-secondary" data-action="debug-unlock-citadel">🗼 Unlock &amp; Open The Citadel (Bypass 20 Cards)</button>
          <button class="btn-secondary" data-action="debug-discover-all-thoughts">🧠 Discover All Overcoat Thoughts</button>
        </div>
        <h3>Apps and shops</h3>
        <div class="debug-grid">
          <button class="btn-secondary" data-action="debug-event-finstergram">🐈‍⬛ Open FinsterGram (${FINSTERGRAM_POSTS.length} Black Cats)</button>
          <button class="btn-secondary" data-action="debug-event-rabbit">🐇 Open Rabbit (r/zen Bans)</button>
          <button class="btn-secondary" data-action="debug-event-y">𝐘 Open Y App (${Y_APP_BARKS.length} Conspiracies)</button>
          <button class="btn-secondary" data-action="debug-event-bookstore">📚 Open Random Bookstore</button>
          <button class="btn-secondary" data-action="debug-event-produce">🥬 Open Random Vegetarian Produce Shop</button>
          <button class="btn-secondary" data-action="debug-event-wanderer">🦉 Talk to Random Outer-Edge Philosopher</button>
          <button class="btn-secondary" data-action="debug-space-zoom">🚀 Replay Space Zoom-In</button>
        </div>
        <h3>Collection and progress</h3>
        <div class="debug-grid">
          <button class="btn-secondary" data-action="debug-add-all-books">📚 Add All Books in Game to Collection</button>
          <button class="btn-secondary" data-action="debug-unlock-all-books">📖 Unlock All Books &amp; Produce</button>
          <button class="btn-secondary" data-action="debug-spawn-all-secrets">✨ Start All ${SECRET_QUESTS.length} Secret Quests</button>
          <button class="btn-secondary" data-action="debug-complete-all-secrets">🔮 Complete All ${SECRET_QUESTS.length} Secret Quests</button>
        </div>
        <div style="font-size:0.82rem;color:var(--gold);margin:12px 0 6px;text-transform:uppercase;letter-spacing:0.06em">🔮 Quick Jump to Secret Quests</div>
        <div class="debug-grid">
          ${SECRET_QUESTS.map(
            (sq) => `
            <button class="btn-secondary" style="border-left:4px solid ${esc(sq.accentColor)};text-align:left;padding:7px 10px" data-action="debug-jump-secret-npc" data-secret="${esc(sq.id)}">
              ✦ ${esc(sq.shortTitle)} <span style="opacity:0.75">(${esc(sq.giverNpcName)})</span>
            </button>
          `
          ).join('')}
        </div>
      `;
    }

    const tabs = [
      ['events','Events'], ['npcs','NPCs'], ['quests','Quests'], ['buildings','Buildings'],
      ['stats','Stats'], ['arcana','Arcana'], ['perf','Perf']
    ] as const;
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box debug-panel">
          <div class="modal-header">
            <div class="modal-title">Debug</div>
            ${m.progress ? '' : `<button type="button" class="btn-primary" data-action="debug-walkthrough"
              title="Run a fresh temporary game without changing your saves">FULL WALKTHROUGH</button>`}
            ${modalClose('Close Debug')}
          </div>
          ${m.progress ? '' : `<nav class="debug-tabs" aria-label="Debug sections">
            ${tabs.map(([id,label]) => `<button class="tab-btn ${m.tab === id ? 'active' : ''}"
              aria-pressed="${m.tab === id}" data-action="debug-tab" data-tab="${id}">${label}</button>`).join('')}
          </nav>`}
          <div class="modal-body">
            ${m.feedback ? `<div class="debug-feedback" role="status">${esc(m.feedback)}</div>` : ''}
            ${m.progress ? this.renderWalkthrough(m.progress, !!m.feedback) : bodyHtml}
          </div>
        </div>
      </div>
    `;
  }

  private renderCardRevealModal(card: TarotCard): string {
    return `
      <div class="modal-backdrop pointer-auto">
        <div class="modal-box" style="max-width:740px">
          <div class="modal-header">
            <div class="modal-title">✦ Arcana Bound: ${esc(card.romanOrRank)} — ${esc(card.title)}</div>
            ${closeButton}
          </div>
          <div class="modal-body">
            <div class="card-detail-layout">
              <div>${renderTarotCardSVG(card, true)}</div>
              <div>
                <div style="color:var(--gold-soft);font-size:0.84rem">${esc(card.subtitle)} | ${esc(card.astrology)}</div>
                <p style="font-family:var(--font-serif);font-size:0.96rem;line-height:1.58;color:#fff2d6;margin:10px 0">
                  ${esc(card.personalInsight)}
                </p>
                <details class="lore-disclosure">
                  <summary>📜 Read Crowley &amp; Knee-Ache Citations</summary>
                  <div class="quote-block" style="margin:6px 0">
                    “${esc(card.crowleyQuote.text)}”
                    <span class="quote-attr">— ${esc(card.crowleyQuote.author)}, <em>${esc(card.crowleyQuote.source)}</em></span>
                  </div>
                  <div class="quote-block" style="margin:6px 0">
                    “${esc(card.nietzscheQuote.text)}”
                    <span class="quote-attr">— ${esc(card.nietzscheQuote.author)}, <em>${esc(card.nietzscheQuote.source)}</em></span>
                  </div>
                </details>
                <details class="lore-disclosure">
                  <summary>🧲 Occult Magnetism Note</summary>
                  <div style="font-size:0.79rem;color:var(--text-muted)">${esc(card.magnetismPrinciple)}</div>
                </details>
                <button class="btn-primary" style="margin-top:14px;font-size:0.86rem;padding:8px 20px" data-action="close-modal">
                  ${this.pendingMilestones[0] === 'tree_milestone' ? '🌳 Behold the Awakening Tree →' : this.pendingMilestones[0] === 'ending_milestone' ? '🔥 Face the Final Admonition →' : 'Return to Toronno'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private endingPage(title: string, speaker: string, seal: Parameters<typeof endingSeal>[0],
    step: number, count: number, copy: string, actions: string): string {
    return `
      <div class="modal-backdrop pointer-auto fate-veil">
        <section class="modal-box cinematic-milestone-box fate-card ending-card ending-${seal}"
          role="dialog" aria-modal="true" aria-labelledby="ending-heading">
          ${seal === 'lake' || this.modal?.kind === 'ending_milestone' ? closeButton : ''}
          <div class="modal-body">
            ${endingSeal(seal)}
            <div class="fate-kicker">${esc(title)}</div>
            <h2 id="ending-heading">${esc(speaker)}</h2>
            <div class="fate-copy">${copy}</div>
          </div>
          <div class="ending-progress">
            <span>${step+1} / ${count}</span> ·
            ${Array.from({length:count}, (_,i) => i===step ? '✦' : '◇').join('　')}
          </div>
          <footer>
            ${this.modal?.kind === 'ending_milestone' ? '<button class="btn-secondary" data-action="close-modal">Maybe later…</button>' : ''}
            <div data-milestone-actions class="milestone-actions-locked">${actions}</div>
          </footer>
        </section>
      </div>`;
  }

  private renderEndingPages(tree: boolean, step: number): string {
    const pages = tree ? [
      ['Queen’s Park', "With all twenty-two Great Arcana ascended from Atu XXI (The Universe) to Atu 0 (The Fool), the red flagstones of Queen's Park split apart.", "A tall, luminous Tree of Life rises beside The Citadel — ten radiant Sephiroth joined by twenty-two blazing paths."],
      ['Dillon', "Dillon looks down at his wet wool socks, the blisters from sewing black wizard sleeves on Spadina, and the raw drumstick still in his pocket.", "The Great Arcana light the sky, yet they do not mend a mortal life. To settle ordinary days, fifty-six Minor Arcana still wait across the Sephiroth.", "Surely this is not the end — perhaps it is only the start. Because it is all about the start and the end."],
      ['coalbucket#0418 · Disbar', COALBUCKET_MILESTONE_MESSAGES.after22Majors]
    ] : [
      ['An Admonition', "You gathered all seventy-eight of them.", "Every Trump from XXI to 0, every decan of Ruin and Worry, every Knight and Princess, and every lukewarm unfeathered chicken drumstick in Toronno."],
      ['The Warning', "You know every card in the pack. What will you do with the rest of the night?", "Knee-Ache asked you not to turn self-overcoming into a stamp collection. Coalbucket told you hours ago to stop staring at candles and step back into the world."],
      ['coalbucket#0418 · Final Disbar DM', COALBUCKET_MILESTONE_MESSAGES.after78All],
      ['The Final Veil', "Very well. The crimson night has nothing left to hide from you.", "Stand still, let the last spell catch fire, and see what remains when the smoke clears."]
    ];
    const [speaker, ...paragraphs] = pages[step];
    const letter = step === 2;
    const actions = (step ? '<button class="btn-secondary" data-action="milestone-prev">← Back</button>' : '') +
      (step < pages.length - 1 ? '<button class="btn-primary" data-action="milestone-next">Continue →</button>'
        : tree ? '<button class="btn-primary" data-action="visit-tree">Watch the Tree Awaken</button><button class="btn-secondary" data-action="visit-tree">Continue Seeking the 56 Minors</button>'
        : '<button class="btn-primary" data-action="trigger-burn-ending">Scatter the cards</button>');
    return this.endingPage(tree ? "THE TREE OF LIFE AWAKENS IN QUEEN'S PARK" : 'ALL SEVENTY-EIGHT ARCANA COLLECTED',
      speaker, letter ? 'letter' : tree ? 'tree' : 'fire', step, pages.length,
      paragraphs.map(p => this.formatParagraphsHtml(p, 2)).join(''), actions);
  }

  // ===== EVENT DELEGATION =====
  private bindInteractiveEvents(): void {
    this.root.querySelectorAll<HTMLElement>('[data-action]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = el.dataset.action!;
        this.playClickForAction(act);
        this.handleAction(act, el);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-open-book]').forEach((card) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const bookId = card.dataset.openBook;
        if (bookId) this.openBookReader(bookId);
      });
    });

    // Keep dismissal local to this render. The X can synchronously mount a
    // queued dialog, which must receive its own distinct click.
    this.root.querySelectorAll<HTMLElement>('.modal-backdrop, .dialog-bottom-backdrop').forEach(backdrop => {
      const close = backdrop.querySelector<HTMLButtonElement>('button.modal-close[data-action="close-modal"]');
      if (!close) return;
      let outsideClick = true;
      backdrop.addEventListener('pointerdown', e => {
        outsideClick = e.target === backdrop;
        if (outsideClick) e.stopPropagation();
      }, true);
      backdrop.addEventListener('pointerup', e => {
        if (e.target !== backdrop) outsideClick = false;
      }, true);
      backdrop.addEventListener('pointercancel', () => { outsideClick = false; });
      backdrop.addEventListener('click', e => {
        if (e.target !== backdrop) return;
        e.stopPropagation();
        // Browsers can target the common ancestor when dragging out of a panel.
        if (!outsideClick || e.detail > 1 || !this.root.contains(backdrop)) return;
        if (close.disabled || close.hidden || !backdrop.contains(close)) return;
        close.click();
      });
    });

    const bookBackdrop = this.root.querySelector<HTMLElement>('[data-book-reader-backdrop]');
    if (bookBackdrop) {
      bookBackdrop.addEventListener('click', (e) => {
        if (e.target === bookBackdrop) {
          e.stopPropagation();
          this.closeBookReader();
        }
      });
    }

    // Ensure clicking the live minimap NEVER leaks pointerdown to the 3D street canvas
    const radarBtn = this.root.querySelector<HTMLElement>('#mini-radar-slot');
    if (radarBtn) {
      radarBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      radarBtn.addEventListener('mousedown', (e) => e.stopPropagation());
    }

    // Interactive Tree of Life SVG nodes & paths
    this.root.querySelectorAll<SVGElement>('.tree-sephirah[data-sephirah]').forEach((el) => {
      if (el.classList.contains('is-veiled')) return;
      el.style.cursor = 'pointer';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.modal?.kind === 'grimoire') {
          const sid = parseInt(el.getAttribute('data-sephirah') ?? '10', 10) as SephirahId;
          this.modal.selectedSephirah = sid;
          this.modal.sephirahFilter = sid;
          this.modal.selectedCardId = null;
          this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.56 });
          this.render();
        }
      });
    });
    this.root.querySelectorAll<SVGElement>('.tree-path[data-card-id], .tree-suit-jewel[data-card-id]').forEach((el) => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.modal?.kind === 'grimoire') {
          const cid = el.getAttribute('data-card-id');
          if (cid && this.store.cardMap.has(cid)) {
            this.modal.selectedCardId = cid;
            this.render();
          }
        }
      });
    });

    const musicSlider = this.root.querySelector<HTMLInputElement>('#vol-music');
    musicSlider?.addEventListener('input', () => {
      const s = this.store.state.settings;
      const v = parseFloat(musicSlider.value);
      this.store.updateAudioSettings(v, s.sfxVolume, s.muted);
      this.sound.setVolumes(v, s.sfxVolume, s.muted);
    });

    const sfxSlider = this.root.querySelector<HTMLInputElement>('#vol-sfx');
    sfxSlider?.addEventListener('input', () => {
      const s = this.store.state.settings;
      const v = parseFloat(sfxSlider.value);
      this.store.updateAudioSettings(s.musicVolume, v, s.muted);
      this.sound.setVolumes(s.musicVolume, v, s.muted);
    });

    const importSaveInput = this.root.querySelector<HTMLInputElement>('#import-save-file');
    importSaveInput?.addEventListener('change', () => {
      const f = importSaveInput.files?.[0];
      if (!f) return;
      const onText = (txt: string) => {
        const titleSnapshotHtml = this.root.querySelector<HTMLElement>('.title-overlay')?.innerHTML ?? '';
        const res = this.store.importSaveFromJson(txt);
        if (res.ok) {
          this.cancelPendingTimers();
          if (titleSnapshotHtml) this.sound.setMode('silent');
          this.pushToast('Savegame Imported', res.message, 'gold');
          this.applyLoadedStateToSceneAndAudio(titleSnapshotHtml || undefined);
        } else {
          if (this.modal?.kind === 'saves') {
            this.modal.feedback = res.message;
            this.render();
          } else {
            this.pushToast('Import Failed', res.message, 'crimson');
          }
        }
      };
      if (typeof f.text === 'function') {
        void f.text().then(onText);
      } else {
        const reader = new FileReader();
        reader.onload = () => onText(String(reader.result ?? ''));
        reader.readAsText(f);
      }
    });

    // Infinite doomscrolling for Y and FinsterGram feeds
    const doomScrollEl = this.root.querySelector<HTMLElement>('[data-doomscroll]');
    if (doomScrollEl) {
      const kind = doomScrollEl.dataset.doomscroll;
      let loadingMore = false;
      const scrollHost = doomScrollEl.closest<HTMLElement>('.phone-screen') ?? doomScrollEl;
      const onScroll = () => {
        if (loadingMore) return;
        const remaining = scrollHost.scrollHeight - scrollHost.scrollTop - scrollHost.clientHeight;
        if (remaining < 72) {
          loadingMore = true;
          const prevScrollTop = scrollHost.scrollTop;
          if (kind === 'y') {
            this.phoneState.yVisibleCount = Math.min(180, (this.phoneState.yVisibleCount ?? 6) + 6);
          } else if (kind === 'finstergram') {
            this.phoneState.finsterVisibleCount = Math.min(180, (this.phoneState.finsterVisibleCount ?? 6) + 6);
          }
          this.render();
          const nextHost = this.root.querySelector<HTMLElement>('.phone-screen');
          if (nextHost) nextHost.scrollTop = prevScrollTop;
        }
      };
      scrollHost.addEventListener('scroll', onScroll, { passive: true });
    }

    // Word-by-word voice-message reveal + gibberish audio for the Phone Call hint app!
    const vmTextEl = this.root.querySelector<HTMLElement>('[data-phone-voicemail-text]');
    const vmPrepEl = this.root.querySelector<HTMLElement>('[data-phone-voicemail-prep]');
    if (vmTextEl && this.phoneOpen && this.phoneApp === 'phone_call') {
      const fullGuidance = (vmTextEl.textContent ?? '').trim();
      const fullPrep = vmPrepEl ? (vmPrepEl.textContent ?? '').trim() : '';
      const vmSig = `${this.phoneState.professorHintCount}|${fullGuidance}`;
      if (vmSig !== this.lastVoicemailSig && !this.isHeadlessTestEnv() && fullGuidance.length > 0) {
        this.lastVoicemailSig = vmSig;
        for (const t of this.voicemailTimers) window.clearTimeout(t);
        this.voicemailTimers = [];
        vmTextEl.textContent = '';
        if (vmPrepEl) vmPrepEl.style.opacity = '0';
        const words = fullGuidance.split(/\s+/);
        const estMs = Math.min(3600, Math.max(1500, words.length * 75));
        this.sound.playVoiceMessageGibberish?.(estMs);
        let idx = 0;
        const step = () => {
          if (!vmTextEl.isConnected) return;
          idx++;
          vmTextEl.textContent = words.slice(0, idx).join(' ');
          if (idx < words.length) {
            this.voicemailTimers.push(window.setTimeout(step, 58));
          } else if (vmPrepEl && vmPrepEl.isConnected && fullPrep) {
            vmPrepEl.style.transition = 'opacity 360ms ease';
            vmPrepEl.style.opacity = '1';
          }
        };
        this.voicemailTimers.push(window.setTimeout(step, 340));
      }
    } else if (!this.phoneOpen || this.phoneApp !== 'phone_call') {
      this.lastVoicemailSig = '';
      for (const t of this.voicemailTimers) window.clearTimeout(t);
      this.voicemailTimers = [];
    }
  }

  private pushCoalbucketDelayed(msg: {
    id: string;
    author: 'coalbucket';
    text: string;
    explanation?: string;
    hintId?: string;
    replies?: { label: string; idx: number; explanation?: string }[];
  }): void {
    this.coalbucketTyping = true;
    this.render();
    const scStart = this.root.querySelector<HTMLElement>('.phone-screen');
    if (scStart) scStart.scrollTop = scStart.scrollHeight;
    if (this.coalbucketDelayTimer !== null) window.clearTimeout(this.coalbucketDelayTimer);
    // Deliberate Disbar typing pause proportional to Coalbucket's message length (~2.8s - 5.8s in browsers; compact in JSDOM tests)
    const delayMs = this.isHeadlessTestEnv()
      ? Math.max(450, Math.min(950, 420 + Math.round(msg.text.length * 1.8)))
      : Math.max(2800, Math.min(5800, 2100 + Math.round(msg.text.length * 18)));
    this.coalbucketDelayTimer = window.setTimeout(() => {
      this.coalbucketDelayTimer = null;
      this.coalbucketTyping = false;
      const flags=this.store.state.patchFlags ??= {};
      const count=Number(flags.coalAsides || 0)+1;
      flags.coalAsides=count;
      if(count%3===0){
        const asides=[
          'GreenParsley reviewed a Zen book I lent him. Still in the envelope. You can both stop consulting the stars about supper. Tap your energy to find a produce shop.',
          'Phelan stayed up all night with a stray so it wouldn’t wake up alone. Best man in Toronno.',
          'GreenParsley says his tea understands emptiness. The cup certainly does.',
          'Thelema has two speeds. Footnotes and more footnotes. Take your cards back to Phelan every few finds. He’ll sit with you till it makes sense, and he makes good tea.'
        ];
        const text=asides[(count/3-1)%asides.length];
        if(!text.includes('Phelan') || knowsKennel(this.store.state)) this.coalbucketChat.push({id:'aside_'+count,author:'coalbucket',explanation:'',text});
      }
      this.coalbucketChat.push(msg);
      if (this.coalbucketChat.length > 16) {
        this.coalbucketChat.splice(0, this.coalbucketChat.length - 16);
      }
      this.sound.playDisbarPing();
      this.pendingDisbarScrollToLatestCb = true;
      this.render();
    }, delayMs);
  }

  private handleAction(action: string, el: HTMLElement): void {
    if (action === 'archive-play') {
      this.startArchivePlayback(el);
      return;
    }
    if (action === 'archive-exit') {
      this.exitArchivePlayback();
      return;
    }
    if (action === 'archive-next' || action === 'archive-restart') {
      const playback = this.archivePlayback;
      if (!playback) return;
      const previousTurn = playback.turns[playback.turnIndex];
      playback.turnIndex = action === 'archive-restart'
        ? 0
        : Math.min(playback.turnIndex + 1, playback.turns.length - 1);
      if (previousTurn.actorId && !playback.turns[playback.turnIndex].actorId) {
        this.scene.cueSpeech?.(previousTurn.actorId, 0);
      }
      this.showArchiveTurn(action);
      return;
    }
    if (action === 'conversation-archive' || action === 'conversation-archive-back') {
      this.setConversationArchiveOpen(action === 'conversation-archive');
      return;
    }
    this.sound.unlock();

    if (action === 'close-phone' || action === 'dismiss-tutorial') {
      this.sound.playUiClose?.();
    } else if (
      action.endsWith('-tab') ||
      action.endsWith('-filter') ||
      action === 'filter-seph' ||
      action === 'filter-suit' ||
      action === 'npc-topic' ||
      action === 'npc-select-quest' ||
      action === 'select-card' ||
      action === 'disbar-channel' ||
      action === 'phone-app' ||
      action === 'phone-home' ||
      action === 'tutorial-page' ||
      action === 'graphics-preset'
    ) {
      this.sound.playUiSelect?.();
    } else if (
      action !== 'close-modal' &&
      action !== 'toggle-phone' &&
      action !== 'open-grimoire' &&
      action !== 'open-relics' &&
      action !== 'open-map' &&
      action !== 'open-quest-log' &&
      action !== 'open-settings' &&
      action !== 'open-debug' &&
      action !== 'open-tutorial' &&
      action !== 'open-saves'
    ) {
      this.sound.playUiClick?.();
    }

    if (action === 'toggle-phone') {
      if (this.phoneOpen) {
        this.spawnCloseFadeGhost('.phone-shell');
      }
      this.phoneOpen = !this.phoneOpen;
      if (this.phoneOpen) {
        this.sound.playUiOpen?.('phone');
        this.tutorialOpenedPhone = true;
        this.phoneApp = 'home';
      } else {
        this.sound.playUiClose?.();
      }
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'open-tutorial') {
      this.stopThelemaLiveTimer();
      this.sound.playUiOpen?.('dialog');
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.76 });
      this.modal = { kind: 'tutorial', page: 0, tipStep: 0 };
      this.render();
    } else if (action === 'open-quest-log') {
      const opening = this.modal?.kind !== 'quest_log';
      this.stopThelemaLiveTimer();
      if (opening) {
        this.sound.playUiOpen?.('quests');
        this.sound.playGothicCue?.('page_turn', { volumeScale: 0.82 });
      } else {
        this.sound.playUiClose?.();
      }
      this.modal = opening ? { kind: 'quest_log', tab: 'main', sideFilter: 'ready', hintStep: 0 } : null;
      this.render();
    } else if (action === 'open-musings') {
      this.stopThelemaLiveTimer();
      this.sound.playUiOpen?.('quests');
      this.modal = { kind: 'quest_log', tab: 'musings', sideFilter: 'ready', hintStep: 0 };
      this.render();
    } else if (action === 'replay-last-musing') {
      const log = this.store.state.musingLog ?? [];
      if (log.length > 0) {
        const recent = log.slice(-3).reverse();
        const entry = recent[this.musingReplayIdx % recent.length];
        this.musingReplayIdx = (this.musingReplayIdx + 1) % recent.length;
        this.showInnerThought(entry.text, true);
      }
    } else if (action === 'toggle-hud-quests-collapse') {
      this.hudQuestsCollapsed = !this.hudQuestsCollapsed;
      this.sound.playUiSelect?.();
      this.render();
    } else if (action === 'hairy-magg-cue' && this.modal?.kind === 'wanderer') {
      const cueId = el.dataset.cue ?? '';
      const seen = this.modal.hairyMaggSeenIds ?? [];
      const verse = pickVerseForHairyMaggCue(cueId, seen);
      this.modal.hairyMaggVerse = verse;
      this.modal.musicianRumorReply = null;
      this.modal.hairyMaggSeenIds = seen.includes(verse.id) ? seen : [...seen, verse.id];
      this.modal.hairyMaggBarsDropped = (this.modal.hairyMaggBarsDropped ?? 0) + 1;
      const exclude = [...(this.modal.hairyMaggCues ?? []), cueId];
      this.modal.hairyMaggCues = pickRandomHairyMaggCues(exclude, 3).map((c) => c.id);
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'hairy-magg-diss-drake' && this.modal?.kind === 'wanderer') {
      const seen = this.modal.hairyMaggSeenIds ?? [];
      const verse = pickDrakeDissVerse(seen);
      this.modal.hairyMaggVerse = verse;
      this.modal.musicianRumorReply = null;
      this.modal.hairyMaggSeenIds = seen.includes(verse.id) ? seen : [...seen, verse.id];
      this.modal.hairyMaggBarsDropped = (this.modal.hairyMaggBarsDropped ?? 0) + 1;
      this.modal.hairyMaggCues = pickRandomHairyMaggCues(this.modal.hairyMaggCues ?? [], 3).map((c) => c.id);
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'hairy-magg-shuffle' && this.modal?.kind === 'wanderer') {
      this.modal.hairyMaggCues = pickRandomHairyMaggCues(this.modal.hairyMaggCues ?? [], 3).map((c) => c.id);
      this.sound.playUiSelect?.();
      this.render();
    } else if (action === 'ask-musician-citadel' && this.modal?.kind === 'wanderer') {
      this.getSelectedTopics(this.modal.wandererId).add('citadel');
      const musicianId = this.modal.wandererId;
      const replies: Record<string, string> = {
        wanderer_hairy_magg:
          'That’s 6ixxer the Drake perched up on The Citadel’s foggy rim!\n' +
          'Nobody in Toronno likes that guy — his ghostwritten hooks are way too dim!\n' +
          'All the street musicians roll their eyes whenever his skylight flares bright,\n' +
          'And honestly, only Hairy Magg’s got the freestyle breath to battle him right!',
        wanderer_neil_old:
          'Up on top of The Citadel? That’s 6ixxer the Drake, soaking up the spotlight while the rest of us freeze in the rain. Nobody in Toronno really likes 6ixxer the Drake—too much ego, too little soul—and between you and me, only Hairy Magg over on Runes-Valles West is strong enough to battle him.',
        wanderer_glenn_ghoul:
          'Ah, that dreadful silhouette dangling its feet from The Citadel’s upper rim is 6ixxer the Drake. Nobody in Toronno likes 6ixxer the Drake—his counterpoint is atrocious and his temperament unbearable. If anyone is strong enough to battle him verbally, it is solely that astonishing freestyler Hairy Magg.',
        wanderer_hurry:
          'Look straight up at the observation deck—that’s 6ixxer the Drake hogging the whole skyline. Honestly, nobody in Toronno likes 6ixxer the Drake, not even in 7/8 time. Only Hairy Magg out on Runes-Valles has the lyrical stamina to battle him head-to-head!',
        wanderer_the_workds:
          'Yeah, that’s 6ixxer the Drake brooding on top of The Citadel like he invented midnight mist. Nobody in Toronno actually likes 6ixxer the Drake, man—too loud, too petty—and if anyone’s strong enough to battle him, it’s definitely Hairy Magg.'
      };
      const answerText =
        replies[musicianId] ??
        'That’s 6ixxer the Drake up on The Citadel. Nobody in Toronno really likes 6ixxer the Drake, and only Hairy Magg is strong enough to battle him.';
      const resumeWithAnswer = () => {
        this.openWanderer(musicianId);
        if (this.modal?.kind === 'wanderer') {
          this.modal.beatStep = 99;
          this.modal.musicianRumorReply = answerText;
          this.lastSpokenSignature = '';
          this.render();
        }
      };
      if (typeof this.scene.playSixxerRimCinematic === 'function') {
        this.scene.playSixxerRimCinematic(resumeWithAnswer);
      } else {
        resumeWithAnswer();
      }
    } else if (action === 'philosopher-mouse-hint' && this.modal?.kind === 'wanderer') {
      if (!MODEST_MOUSE_PHILOSOPHER_HINTS[this.modal.wandererId] ||
          this.store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID) !== 'not_started') return;
      this.getSelectedTopics(this.modal.wandererId).add('mouse-lead');
      this.modal.modestMouseLead = true;
      this.render();
    } else if (action === 'point-way-neil-old' && this.modal?.kind === 'wanderer' && this.modal.modestMouseLead) {
      const quest = getSecretQuestById(MODEST_MOUSE_QUEST_ID);
      if (!quest || this.store.getSecretQuestStatus(quest.id) !== 'not_started') return;
      this.stopThelemaTracking();
      this.modal = null;
      this.scene.pointWayTo?.(quest.giverPos.x, quest.giverPos.z, 'Neil Old', 0xf4cc70);
      this.render();
    } else if (action === 'wanderer-modest-hint' && this.modal?.kind === 'wanderer') {
      const hint = MUSICIAN_MODEST_MOUSE_HINTS[this.modal.wandererId];
      if (hint || this.modal.wandererId === HAIRY_MAGG_ID) this.mouseClueSession.add(this.store.state);
      if (hint) {
        this.modal.musicianRumorReply = hint.reply;
        this.lastSpokenSignature = '';
        this.render();
      } else if (this.modal.wandererId === HAIRY_MAGG_ID) {
        this.modal.musicianRumorReply =
          'Yo, that tiny "Modest" Mouse? Zero modesty inside his squeak!\n' +
          'Walked right past my cipher braggin’ louder than 6ixxer’s wildest streak!\n' +
          'Chat up the named street mice scurrying along the rain-slick brick —\n' +
          'They’ll point you to his ego and his ledger mighty quick!';
        this.lastSpokenSignature = '';
        this.render();
      }
    } else if (action === 'quest-mouse-next' && this.modal?.kind === 'quest_mouse') {
      this.mouseClueSession.add(this.store.state);
      this.modal.step = Math.min(2, this.modal.step + 1) as 0 | 1 | 2;
      this.sound.playMouseSqueak(1.05);
      this.render();
    } else if (action === 'quest-mouse-claim' && this.modal?.kind === 'quest_mouse') {
      const res = this.store.interactSecretWorldEntity(MODEST_MOUSE_ENTITY_ID);
      this.scene.syncProgressVisuals();
      if (res.ok) {
        this.modal.rewarded = true;
        this.sound.playTarotUnlocked(false);
        this.pushToast(
          '📖 Rare Secret Folio Claimed',
          'The Pan-Dimensional Mouse Ledger: Project Earth added to your Book Stash!',
          'gold'
        );
      }
      this.render();
    } else if (action === 'pay-dillon-rent') {
      const res = this.store.payDillonStoreRent();
      this.scene.syncProgressVisuals();
      if (res.ok) {
        this.sound.playTarotUnlocked(false);
      } else {
        this.sound.playDillonSigh?.();
        // Arguing or falling short on rent with Andy Ryan queues the Atlas Shrugged detour after closing dialog!
        this.queueMisadventure('misadv_atlas_shrugged');
      }
      if (this.modal?.kind === 'wanderer') {
        this.modal.andyFeedback = res.message;
      } else if (this.modal?.kind === 'dillon_bookstore') {
        this.modal.feedback = res.message;
      }
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'enter-dillon-store-now') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.enterBuildingScene('dillon_bookstore', true, () => this.visitOwnShop());
    } else if (action === 'open-andy-ryan') {
      this.openWanderer(ANDY_RYAN_WANDERER_ID);
    } else if (action === 'andy-next-lecture' && this.modal?.kind === 'wanderer') {
      const cur = this.modal.andyExchangeIdx ?? -1;
      const step = this.modal.andyStep ?? 0;
      this.modal.andyExchangeIdx = step === 0 && cur >= 0 ? cur : (cur + 1) % ANDY_RYAN_EXCHANGES.length;
      this.modal.andyStep = 1;
      this.modal.andyFeedback = null;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'andy-step-next' && this.modal?.kind === 'wanderer') {
      this.modal.andyStep = 2;
      this.getSelectedTopics(this.modal.wandererId).add('lecture:' + (this.modal.andyExchangeIdx ?? 0));
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'andy-negotiate-start' && this.modal?.kind === 'wanderer') {
      const attemptIdx = this.store.state.andyRyanNegotiationAttempts ?? 0;
      this.modal.andyStep = 3;
      this.modal.andyNegotiateRound = attemptIdx;
      this.modal.andyNegotiateChoiceIdx = null;
      this.modal.andyFeedback = null;
      this.sound.playUiSelect?.();
      this.queueMisadventure('misadv_atlas_shrugged');
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'andy-negotiate-choice' && this.modal?.kind === 'wanderer') {
      const cidx = Number(el.dataset.cidx ?? '0');
      this.modal.andyNegotiateChoiceIdx = Number.isFinite(cidx) ? cidx : 0;
      this.store.recordAndyRyanNegotiationAttempt();
      this.sound.playUiSelect?.();
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'andy-negotiate-next' && this.modal?.kind === 'wanderer') {
      const nextRound = (this.modal.andyNegotiateRound ?? 0) + 1;
      this.modal.andyStep = 3;
      this.modal.andyNegotiateRound = nextRound;
      this.modal.andyNegotiateChoiceIdx = null;
      this.sound.playUiSelect?.();
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'billionaire-start-test' && this.modal?.kind === 'wanderer') {
      this.getSelectedTopics(this.modal.wandererId).add('lecture');
      this.modal.billionaireStage = 'test';
      this.modal.billionaireChoiceIdx = null;
      this.sound.playUiSelect?.();
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'billionaire-retry' && this.modal?.kind === 'wanderer') {
      this.modal.billionaireStage = 'test';
      this.modal.billionaireChoiceIdx = null;
      this.sound.playUiSelect?.();
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'billionaire-choice' && this.modal?.kind === 'wanderer') {
      const spec = getBillionaireById(this.modal.wandererId);
      if (spec) {
        const completedCount = (this.store.state.billionaireCompletions ?? {})[spec.id] ?? 0;
        const activeTest = getBillionaireActiveTest(spec, completedCount);
        const cidx = Math.max(0, Math.min(2, Number(el.dataset.cidx ?? '0') || 0));
        const picked = activeTest.round.choices[cidx];
        this.modal.billionaireChoiceIdx = cidx;
        if (picked?.isRight) {
          const reward = this.store.completeBillionaireRound(spec.id);
          this.modal.billionaireStage = 'won';
          this.modal.billionaireRewardSummary = reward.summary;
          this.sound.playTarotUnlocked?.(false);
          if (reward.isSuperRareBook) {
            this.sound.playDillonSigh?.();
          }
        } else {
          this.modal.billionaireStage = 'wrong';
          this.sound.playUiSelect?.();
          this.sound.playDillonSigh?.();
        }
        this.lastSpokenSignature = '';
        this.render();
      }
    } else if (action === 'non-fisherman-choice' && this.modal?.kind === 'wanderer') {
      const curNodeId =
        this.modal.nonFishermanNodeId && NON_FISHERMAN_NODES[this.modal.nonFishermanNodeId]
          ? this.modal.nonFishermanNodeId
          : NON_FISHERMAN_START_NODE;
      const curNode = NON_FISHERMAN_NODES[curNodeId];
      const cidx = Number(el.dataset.cidx ?? '0');
      const choice = curNode?.choices[cidx];
      if (choice) this.getSelectedTopics(this.modal.wandererId).add('fishing:' + curNodeId + ':' + cidx);
      const nextId = el.dataset.node || choice?.nextNodeId || NON_FISHERMAN_START_NODE;
      this.modal.nonFishermanNodeId = NON_FISHERMAN_NODES[nextId] ? nextId : NON_FISHERMAN_START_NODE;
      this.modal.nonFishermanLeadIn = choice?.dillonLeadIn ?? null;
      this.modal.beatStep = 0;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'quest-log-tab' && this.modal?.kind === 'quest_log') {
      this.modal.tab = (el.dataset.tab as 'main' | 'side' | 'secret' | 'met' | 'activities' | 'musings') ?? 'main';
      this.modal.hintStep = 0;
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'quest-log-filter' && this.modal?.kind === 'quest_log') {
      this.modal.sideFilter = (el.dataset.filter as 'ready' | 'active' | 'done') ?? 'ready';
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.68 });
      this.render();
    } else if (action === 'quest-log-hint-next' && this.modal?.kind === 'quest_log') {
      this.modal.hintStep = (this.modal.hintStep ?? 0) + 1;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.68 });
      this.render();
    } else if (action === 'tutorial-tab' && this.modal?.kind === 'tutorial') {
      this.modal.tab = (el.dataset.tab as 'basics' | 'world' | 'occult' | 'people' | 'thoughts') ?? 'basics';
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'thought-equip') {
      const tid = el.dataset.thought as ThoughtId | undefined;
      if (tid) {
        const res = this.store.equipThought(tid);
        this.pushToast(res.ok ? '🧠 Overcoat Thought Equipped' : '🧠 Thought Cabinet', res.message, res.ok ? 'gold' : 'info');
        this.render();
      }
    } else if (action === 'thought-unequip') {
      const tid = el.dataset.thought as ThoughtId | undefined;
      if (tid) {
        this.store.unequipThought(tid);
        this.render();
      }
    } else if (action === 'attempt-bold-gambit') {
      const ctx = el.dataset.context as VoiceContextTag | undefined;
      const key = el.dataset.key ?? '';
      if (ctx && key) {
        const res = this.store.attemptBoldGambit(key, ctx);
        if (res.ok) {
          this.lastGambitResult = {
            key,
            passed: res.passed,
            title: res.title,
            text: res.text,
            cashAwarded: res.cashAwarded,
            nourishmentAwarded: res.nourishmentAwarded
          };
          this.sound.playGambitRoll?.(res.passed);
          this.showConversationAside(this.renderMindOutcomesHtml(key, 'gambit'));
        }
      }
    } else if (action === 'debug-trigger-misadventure') {
      const mid = (el.dataset.misadventure as MisadventureId | undefined) ?? 'misadv_atlas_shrugged';
      this.modal = null;
    this.openBookReaderId = null;
      this.queueMisadventure(mid, true);
    } else if (action === 'fate-reflect' && this.modal?.kind === 'misadventure') {
      this.modal.reflection = true;
      this.render();
    } else if (action === 'debug-trigger-not-die') {
      this.modal = null;
      this.openBookReaderId = null;
      this.triggerNonDeath();
    } else if (action === 'debug-discover-all-thoughts') {
      for (const th of OVERCOAT_THOUGHTS) {
        this.store.discoverThought(th.id);
      }
      this.render();
    } else if (action === 'tutorial-page') {
      const parsedPage = Number(el.dataset.page ?? 0);
      const nextPage = Math.max(0, Math.min(2, Number.isFinite(parsedPage) ? Math.floor(parsedPage) : 0));
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.76 });
      this.modal = { kind: 'tutorial', page: nextPage, tipStep: 0 };
      this.render();
    } else if (action === 'tutorial-tip-next' && this.modal?.kind === 'tutorial') {
      const curTip = this.modal.tipStep ?? 0;
      if (curTip < 2) {
        this.modal.tipStep = curTip + 1;
      } else if (this.modal.page < 2) {
        this.modal.page += 1;
        this.modal.tipStep = 0;
      }
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'tutorial-tip-prev' && this.modal?.kind === 'tutorial') {
      const curTip = this.modal.tipStep ?? 0;
      if (curTip > 0) {
        this.modal.tipStep = curTip - 1;
      } else if (this.modal.page > 0) {
        this.modal.page -= 1;
        this.modal.tipStep = 2;
      }
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'npc-ritual-tab' && this.modal?.kind === 'npc') {
      this.modal.ritualTab = el.dataset.tab === 'clues' ? 'clues' : 'riddle';
      this.modal.clueStep = 0;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'npc-clue-next' && this.modal?.kind === 'npc') {
      this.modal.clueStep = Math.min(2, (this.modal.clueStep ?? 0) + 1);
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.68 });
      this.render();
    } else if (action === 'npc-clue-reset' && this.modal?.kind === 'npc') {
      this.modal.clueStep = 0;
      this.render();
    } else if (action === 'altar-note-next' && this.modal?.kind === 'altar') {
      this.modal.noteStep = Math.min(2, (this.modal.noteStep ?? 0) + 1);
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.7 });
      this.render();
    } else if (action === 'altar-note-reset' && this.modal?.kind === 'altar') {
      this.modal.noteStep = 0;
      this.render();
    } else if (
      action === 'milestone-next' &&
      (this.modal?.kind === 'tree_milestone' || this.modal?.kind === 'ending_milestone')
    ) {
      const maxStep = this.modal.kind === 'tree_milestone' ? 2 : 3;
      this.modal.step = Math.min(maxStep, (this.modal.step ?? 0) + 1);
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (
      action === 'milestone-prev' &&
      (this.modal?.kind === 'tree_milestone' || this.modal?.kind === 'ending_milestone')
    ) {
      this.modal.step = Math.max(0, (this.modal.step ?? 0) - 1);
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'dismiss-tutorial') {
      this.tutorialDismissed = true;
      this.render();
    } else if (action === 'close-phone') {
      this.spawnCloseFadeGhost('.phone-shell');
      this.phoneOpen = false;
      this.sound.playPhoneAppSound?.('close');
      this.render();
    } else if (action === 'phone-home') {
      this.phoneApp = 'home';
      this.sound.playPhoneAppSound?.('home');
      this.render();
    } else if (action === 'phone-app') {
      const requested = el.dataset.app ?? 'disbar';
      const soundMap: Record<string, PhoneAppSoundKey> = {
        disbar: 'disbar',
        finstergram: 'finstergram',
        rabbit: 'rabbit',
        y_app: 'y',
        astralu: 'uber',
        phone_call: 'phone_call',
        thelemapedia: 'thelemapedia'
      };
      this.sound.playPhoneAppSound?.(soundMap[requested] ?? 'home');
      if (requested === 'thelemapedia') {
        this.openThelemapedia();
        return;
      }
      this.phoneApp = requested as PhoneApp;
      if (this.phoneApp === 'phone_call') {
        this.phoneState.phoneCallView = 'contacts';
      } else if (this.phoneApp === 'disbar') {
        this.disbarView='coalbucket';
        this.pendingDisbarScrollToLatestCb=false;
        this.lastPhoneBuzzReason = null;
      } else if (this.phoneApp === 'rabbit') {
        // Starts ban-free; each fresh opening when no ban is active drops in the NEXT ban!
        if (!this.phoneState.rabbitActiveBan) {
          this.advanceRabbitBan(false);
        }
      }
      this.render();
      if(requested==='disbar') this.root.querySelector('.phone-screen')?.scrollTo?.(0,0);
    } else if(action==='disbar-open'){
      this.openDisbarMessage(el.dataset.message!);
    } else if (action === 'y-load-more') {
      this.phoneState.yVisibleCount = Math.min(180, (this.phoneState.yVisibleCount ?? 6) + 6);
      this.sound.playPhoneAppSound?.('y');
      this.render();
    } else if (action === 'finstergram-load-more') {
      this.phoneState.finsterVisibleCount = Math.min(180, (this.phoneState.finsterVisibleCount ?? 6) + 6);
      this.sound.playPhoneAppSound?.('finstergram');
      this.render();
    } else if (action === 'astral-uber-ride') {
      const destX = parseFloat(el.dataset.x ?? '0');
      const destZ = parseFloat(el.dataset.z ?? '0');
      const cost = parseInt(el.dataset.cost ?? '15', 10) || 15;
      const destLabel = el.dataset.dest || 'Toronno';
      const paid = this.store.payForAstralUber(cost, destLabel);
      if (!paid.ok) {
        this.pushToast('🚕 AstralÜber Declined', paid.message, 'crimson');
        this.sound.playDillonSigh?.();
        this.render();
        return;
      }
      // Close the mobile phone FIRST, then play the golden-violet astral teleportation animation!
      this.phoneOpen = false;
      this.modal = null;
      this.openBookReaderId = null;
      if (this.store.state.trackedQuestKind !== 'none') this.hudQuestsCollapsed = false;
      this.render();
      this.sound.playPhoneAppSound?.('astral_teleport');
      if (typeof this.scene.playAstralUberTeleport === 'function') {
        this.scene.playAstralUberTeleport(destX, destZ, () => {
          this.pushToast('🚕 AstralÜber Arrived', `Arrived at ${destLabel} (-$${cost} CAD).`, 'gold');
          this.render();
        });
      } else {
        this.scene.teleportExterior(destX, destZ);
        this.pushToast('🚕 AstralÜber Arrived', `Arrived at ${destLabel} (-$${cost} CAD).`, 'gold');
        this.render();
      }
    } else if (action === 'rabbit-delete-ban') {
      this.phoneState.rabbitActiveBan = false;
      this.phoneState.rabbitLastAppealDenialIdx = null;
      this.phoneState.rabbitShowRemovedPost = false;
      this.sound.playUiClose?.();
      this.render();
    } else if (action === 'rabbit-check-status' || action === 'rabbit-refresh') {
      this.advanceRabbitBan(false);
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'rabbit-appeal') {
      this.advanceRabbitBan(true);
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.78 });
      this.render();
    } else if (action === 'rabbit-toggle-post') {
      this.phoneState.rabbitShowRemovedPost = !this.phoneState.rabbitShowRemovedPost;
      this.render();
    } else if (action === 'fg-filter') {
      const f = el.dataset.filter as FinstergramFilterId | undefined;
      if (f) this.phoneState.finstergramFilter = f;
      this.render();
    } else if (action === 'finstergram-prev') {
      this.phoneState.finstergramIdx =
        (this.phoneState.finstergramIdx - 1 + FINSTERGRAM_POSTS.length) % FINSTERGRAM_POSTS.length;
      this.sound.playCatMeow(0.28);
      this.render();
    } else if (action === 'y-filter-tag') {
      const tag = (el.dataset.tag as YTrendingHashtag | 'all') ?? 'all';
      this.phoneState.yBarkFilter = tag;
      this.phoneState.yBarkOffset = 0;
      this.render();
    } else if (action === 'y-quote-bark') {
      const bid = el.dataset.bark ?? '';
      if (bid) {
        const cur = this.phoneState.yBarkQuotedMap.get(bid);
        const next =
          typeof cur === 'number'
            ? (cur + 1) % DILLON_QUOTE_BARK_REPLIES.length
            : Math.floor(Math.random() * DILLON_QUOTE_BARK_REPLIES.length);
        this.phoneState.yBarkQuotedMap.set(bid, next);
      }
      this.render();
    } else if (action === 'y-mute-handle') {
      const handle = el.dataset.handle ?? '';
      if (handle) {
        this.phoneState.yBarkMutedHandles.add(handle);
        this.pushToast('Prophet Muted', `Silenced ${handle} on Y.`, 'info');
      }
      this.render();
    } else if (action === 'y-unmute-all') {
      this.phoneState.yBarkMutedHandles.clear();
      this.render();
    } else if (action === 'astral-next-driver') {
      this.phoneState.astralDriverIdx = (this.phoneState.astralDriverIdx + 1) % ASTRAL_UBER_DRIVERS.length;
      this.phoneState.astralSurgeIdx = (this.phoneState.astralSurgeIdx + 1) % ASTRAL_SURGE_JOKES.length;
      this.render();
    } else if (action === 'astral-cat') {
      const cat = el.dataset.cat as 'sanctuaries' | 'bookstores' | 'landmarks' | undefined;
      if (cat) this.phoneState.astralCategory = cat;
      this.render();
    } else if (action === 'mesmer-calibrate') {
      const idx = this.phoneState.mesmerCalibrationCount % MESMER_CALIBRATION_NOTES.length;
      this.phoneState.mesmerCalibrationCount += 1;
      this.phoneState.mesmerLastReadout = MESMER_CALIBRATION_NOTES[idx];
      this.sound.playRitualHum();
      this.render();
    } else if (action === 'sweatshift-pto') {
      const idx = this.phoneState.sweatshiftPtoCount % FOREMAN_MALACHI_PTO_EXCUSES.length;
      this.phoneState.sweatshiftPtoCount += 1;
      this.phoneState.sweatshiftLastExcuseIdx = idx;
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.74 });
      this.render();
    } else if (action === 'notes-tab') {
      const tab = el.dataset.tab as 'ref' | 'margins' | 'journal' | undefined;
      if (tab) this.phoneState.notesTab = tab;
      this.render();
    } else if (action === 'notes-ref-sec') {
      const sec = el.dataset.sec as 'atus' | 'sephiroth' | 'liberal' | undefined;
      if (sec) this.phoneState.notesRefSection = sec;
      this.render();
    } else if (action === 'tarot-pull-save') {
      const s = this.store.state;
      const collectedCards = s.collectedCardIds
        .map((id) => this.store.cardMap.get(id))
        .filter((c): c is TarotCard => Boolean(c));
      const pool = collectedCards.length >= 3 ? collectedCards : this.store.allCards.slice(0, 22);
      const seed = this.phoneState.tarotPullSeed;
      const c1 = pool[seed % pool.length];
      const c2 = pool[(seed + 5) % pool.length];
      const c3 = pool[(seed + 11) % pool.length];
      const bkLine = TAROT_PULL_DOMAINS.bookstore[(seed + 7) % TAROT_PULL_DOMAINS.bookstore.length];
      this.phoneState.tarotPullHistory.push({
        seed,
        titles: [c1.title, c2.title, c3.title],
        summary: bkLine
      });
      if (this.phoneState.tarotPullHistory.length > 10) {
        this.phoneState.tarotPullHistory.shift();
      }
      this.pushToast('Spread Saved', `${c1.title} / ${c2.title} / ${c3.title}`, 'gold');
      this.render();
    } else if (action === 'am-tune') {
      const delta = parseInt(el.dataset.delta ?? '0', 10) || 0;
      this.phoneState.amRadioFreqKhz = Math.max(920, Math.min(940, this.phoneState.amRadioFreqKhz + delta));
      this.render();
    } else if (action === 'am-tune-lock') {
      this.phoneState.amRadioFreqKhz = 930;
      this.render();
    } else if (action === 'zen-scold') {
      if (this.coalbucketTyping) return;
      const allZen = [...COALBUCKET_ZEN_BANTER, ...EXTRA_COALBUCKET_ZEN_POOL];
      const item = allZen[this.zenBanterCursor % allZen.length];
      this.zenBanterCursor++;
      this.coalbucketChat.push({
        id: `d_zen_${Date.now()}`,
        author: 'dillon',
        text: 'What are you looking at right now, coalbucket?'
      });
      // Zen is ALWAYS delivered bare, without explanation!
      this.pushCoalbucketDelayed({
        id: `cb_zen_${Date.now()}`,
        author: 'coalbucket',
        text: `“${item.zenQuote}” — ${item.master}`
      });
    } else if (action === 'coalbucket-immaculate-lady') {
      if (this.coalbucketTyping) return;
      const moment =
        IMMACULATE_LADY_COALBUCKET_MOMENTS[
          this.immaculateLadyCoalbucketCursor % IMMACULATE_LADY_COALBUCKET_MOMENTS.length
        ];
      this.immaculateLadyCoalbucketCursor++;
      this.coalbucketChat.push({
        id: `d_lady_${Date.now()}`,
        author: 'dillon',
        text: moment.dillonLine
      });
      // Here Coalbucket drops all mockery out of quiet, genuine respect
      this.pushCoalbucketDelayed({
        id: `cb_lady_${Date.now()}`,
        author: 'coalbucket',
        text: moment.coalbucketGentleReply
      });
    } else if (action === 'cb-bicker-start' || action === 'laycreek-start') {
      if (this.coalbucketTyping) return;
      const bid = el.dataset.bicker ?? '';
      const band = laycreek.find(b => b.id === bid);
      const ex = band ??
        COALBUCKET_BICKERING_EXCHANGES.find((b) => b.id === bid) ??
        COALBUCKET_BICKERING_EXCHANGES[this.coalbucketBickerCursor % COALBUCKET_BICKERING_EXCHANGES.length];
      if (band) this.laycreekCursor++;
      else this.coalbucketBickerCursor = (this.coalbucketBickerCursor + 2) % COALBUCKET_BICKERING_EXCHANGES.length;
      this.activeBickerId = ex.id;
      this.coalbucketChat.push({
        id: `d_bk1_${Date.now()}`,
        author: 'dillon',
        text: ex.turns[0].text
      });
      this.pushCoalbucketDelayed({
        id: `cb_bk2_${Date.now()}`,
        author: 'coalbucket',
        text: ex.turns[1].text
      });
    } else if (action === 'cb-bicker-continue') {
      if (this.coalbucketTyping) return;
      const bid = el.dataset.bicker ?? this.activeBickerId ?? '';
      const ex = laycreek.find(b => b.id === bid) ?? COALBUCKET_BICKERING_EXCHANGES.find((b) => b.id === bid);
      this.activeBickerId = null;
      if (ex) {
        this.coalbucketChat.push({
          id: `d_bk3_${Date.now()}`,
          author: 'dillon',
          text: ex.turns[2].text
        });
        this.pushCoalbucketDelayed({
          id: `cb_bk4_${Date.now()}`,
          author: 'coalbucket',
          text: ex.turns[3].text
        });
      } else {
        this.render();
      }
    } else if (action === 'open-immaculate-lady-modal') {
      this.phoneOpen = false;
      this.openImmaculateLadyBench();
    } else if (action === 'light-immaculate-lady-candle' && this.modal?.kind === 'immaculate_lady') {
      if (this.modal.justLitCandle) return;
      const {count}=this.store.lightCandleForImmaculateLady();
      const gift=candleKeepsakes.find(k=>k.count===count);
      if(gift) {
        this.store.recordMusing(gift.thought,IMMACULATE_LADY_BENCH_POS.label);
        this.pushToast('🕯️ '+gift.title,'A new memory in the quest log under Errands.','gold');
      }
      this.sound.playImmaculateLadyCandle?.();
      this.scene.syncProgressVisuals();
      this.modal.justLitCandle = true;
      this.render();
    } else if (action === 'bench-moment' && this.modal?.kind === 'immaculate_lady') {
      if (!this.modal.justLitCandle || this.modal.witnessed) return;
      this.modal.witnessed = true;
      const count=this.store.state.candlesLitForImmaculateLady ?? 0;
      if(!candleKeepsakes.some(k=>k.count===count))
        this.store.recordMusing(benchMoment(count).thought, IMMACULATE_LADY_BENCH_POS.label);
      this.render();
    } else if (action === 'immaculate-lady-next' && this.modal?.kind === 'immaculate_lady') {
      this.modal.devotionIdx = (this.modal.devotionIdx + 1) % IMMACULATE_LADY_DEVOTIONS.length;
      this.modal.justLitCandle = false;
      this.modal.witnessed = false;
      this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.68 });
      this.render();
    } else if (action === 'egyptian-next') {
      this.phoneState.egyptianMythCursor = (this.phoneState.egyptianMythCursor + 1) % EGYPTIAN_MYTH_FRAGMENTS.length;
      this.render();
    } else if (action === 'open-saves') {
      this.stopThelemaLiveTimer();
      this.sound.playUiOpen?.('settings');
      this.modal = { kind: 'saves', fromTitle: this.store.state.phase === 'title', feedback: null };
      this.render();
    } else if (action === 'save-slot') {
      const slotId = el.dataset.slot as SaveSlotId;
      const rec = this.store.saveToSlot(slotId);
      if (this.modal?.kind === 'saves') {
        this.modal.feedback = `Saved to ${rec.label} (${rec.totalCards}/78 Arcana).`;
      }
      this.pushToast('Saved to Slot', rec.label, 'gold');
      this.render();
    } else if (action === 'load-slot') {
      const slotId = el.dataset.slot as SaveSlotId;
      const titleSnapshotHtml = this.root.querySelector<HTMLElement>('.title-overlay')?.innerHTML ?? '';
      if (this.store.loadFromSlot(slotId)) {
        this.cancelPendingTimers();
        if (titleSnapshotHtml) this.sound.setMode('silent');
        this.pushToast('Savegame Loaded', `Loaded ${slotId.replace('_', ' ')} cleanly.`, 'gold');
        this.applyLoadedStateToSceneAndAudio(titleSnapshotHtml || undefined);
      }
    } else if (action === 'load-pre-dawn-backup') {
      const titleSnapshotHtml = this.root.querySelector<HTMLElement>('.title-overlay')?.innerHTML ?? '';
      if (this.store.loadPreDawnBackupSlot()) {
        this.cancelPendingTimers();
        if (titleSnapshotHtml) this.sound.setMode('silent');
        this.pushToast('🌙 Returned to Last Midnight', 'Loaded the automatic save from Lake Aleister Pier.', 'gold');
        this.applyLoadedStateToSceneAndAudio(titleSnapshotHtml || undefined);
      }
    } else if (action === 'delete-slot') {
      const slotId = el.dataset.slot as SaveSlotId;
      this.store.deleteSaveSlot(slotId);
      if (this.modal?.kind === 'saves') {
        this.modal.feedback = `Cleared ${slotId.replace('_', ' ')}.`;
      }
      this.render();
    } else if (action === 'export-save-file') {
      const json = this.store.exportSaveToJson();
      const dateStamp = new Date().toISOString().slice(0, 10);
      const filename = `toronno-trumping-save-${dateStamp}.json`;
      try {
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      } catch {
        // Headless/jsdom environment fallback
      }
      if (this.modal?.kind === 'saves') {
        this.modal.feedback = `Exported ${filename} (${this.store.getTotalCollectedCount()}/78 Arcana).`;
      }
      this.pushToast('Savegame Exported', `Downloaded ${filename}`, 'gold');
      this.render();
    } else if (action === 'hypnotist-ponder') {
      const thought = this.store.getNextHypnotistDoubtThought();
      this.showInnerThought(thought);
      this.render();
    } else if ((action==='zen-next'||action==='zen-choice') && this.modal?.kind==='wanderer'){
      const m=this.modal;
      const master=zenMaster(m.wandererId);
      const step=m.dialogStep??0;
      if(!master || step>=master.turns.length*2+3) return;
      if(step===choiceBeat){
        const index=Number(el.dataset.choice);
        if(action!=='zen-choice'||!master.choices[index]) return;
        m.zenChoice=index;
      }else if(action!=='zen-next') return;
      m.dialogStep=step+1;
      this.render();
    } else if (action === 'wanderer-stage' && this.modal?.kind === 'wanderer') {
      const nextStage = (el.dataset.stage as 'greeting' | 'theory' | 'interrupted' | 'secret') ?? 'theory';
      const mode = el.dataset.mode;
      const leaving=this.modal;
      if(leaving.stage==='greeting') this.rememberPage(leaving,'greeting',leaving.beatStep??0);
      this.modal.stage = nextStage;
      this.modal.hintStep = nextStage === 'theory' ? (mode === 'theory' ? 1 : mode === 'maxim' ? 2 : 0) : 0;
      const topics = this.getSelectedTopics(this.modal.wandererId);
      if (nextStage === 'theory') topics.add('hint:' + this.modal.hintStep);
      if (nextStage === 'interrupted') topics.add('challenge');
      this.modal.dialogStep = 0;
      this.modal.beatStep = nextStage==='greeting'?this.pagesByDialog.get(leaving)?.get('greeting')??0:0;
      this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.56 });
      this.render();
    } else if (action === 'wanderer-beat-next' && this.modal?.kind === 'wanderer') {
      this.modal.beatStep = (this.modal.beatStep ?? 0) + 1;
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.58 });
      this.render();
    } else if (action === 'wanderer-hint-next' && this.modal?.kind === 'wanderer') {
      this.modal.hintStep = Math.min(2, (this.modal.hintStep ?? 0) + 1);
      this.getSelectedTopics(this.modal.wandererId).add('hint:' + this.modal.hintStep);
      this.modal.beatStep = 0;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.66 });
      this.render();
    } else if (action === 'wanderer-hint-reset' && this.modal?.kind === 'wanderer') {
      this.getSelectedTopics(this.modal.wandererId).add('hint:0');
      this.modal.hintStep = 0;
      this.modal.beatStep = 0;
      this.render();
    } else if (action === 'wanderer-dialog-next' && this.modal?.kind === 'wanderer') {
      const wId = this.modal.wandererId;
      const w = EXTRA_WANDERERS.find((x) => x.id === wId);
      const dStep = this.modal.dialogStep ?? 0;
      const speakerLine = w
        ? dStep === 0
          ? w.dillonAttempt
          : dStep === 1
            ? w.interruption
            : w.dillonSigh
        : '';
      const beats = splitIntoCalmBeats(speakerLine, 175);
      const curBeat = this.modal.beatStep ?? 0;
      if (curBeat < beats.length - 1) {
        this.modal.beatStep = curBeat + 1;
      } else {
        this.modal.dialogStep = Math.min(2, dStep + 1);
        this.modal.beatStep = 0;
      }
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.64 });
      this.render();
    } else if (action === 'winning-reply') {
      this.store.replyToWinning(Number(el.dataset.index));
      this.root.querySelector('[data-action="winning-reply"]')?.scrollIntoView?.({ block: 'nearest' });
    } else if (action === 'disbar-channel') {
      const nextView = (el.dataset.ch as DisbarView) ?? 'coalbucket';
      if (nextView !== this.disbarView) this.archivePlayback = null;
      if (nextView === 'archive' && this.disbarView !== 'archive') this.archiveReturnView = this.disbarView;
      const archiveChanged = (nextView === 'archive') !== (this.disbarView === 'archive');
      this.disbarView = nextView;
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.68 });
      this.render();
      if (archiveChanged || nextView === 'winning' || nextView==='coalbucket') {
        const screen = this.root.querySelector<HTMLElement>('.phone-screen');
        if (screen) screen.scrollTop = 0;
        screen?.querySelector<HTMLElement>(`[data-action="disbar-channel"][data-ch="${nextView}"]`)?.focus();
      }
    } else if (action === 'pester-coalbucket') {
      if (this.coalbucketTyping) return;
      const targetId = this.store.state.activeQuestCardId ?? this.store.getNextMajorArcana()?.id;
      const card = targetId ? this.store.cardMap.get(targetId) : null;
      const entry = card ? this.store.coalbucketMap.get(card.quest.coalbucketHintId) : null;
      if (entry) {
        this.store.unlockCoalbucketHint(entry.id,true);
        this.store.markCoalbucketRead(entry.id);
        this.coalbucketChat.push({
          id: `d_q_${Date.now()}`,
          author: 'dillon',
          text: entry.dillonOpener
        });
        this.pushCoalbucketDelayed({
          id: `cb_q_${Date.now()}`,
          author: 'coalbucket',
          text: entry.coalbucketRant,
          hintId: entry.id,
          replies: entry.dillonReplies.map((r, idx) => ({label:r.label,idx}))
        });
      }
    } else if (action === 'cb-reply') {
      if (this.coalbucketTyping) return;
      const hintId = el.dataset.hint!;
      const idx = parseInt(el.dataset.idx ?? '0', 10);
      const msgId = el.dataset.msgid;
      const entry = this.store.coalbucketMap.get(hintId);
      const replyObj = entry?.dillonReplies[idx];
      this.store.chooseCoalbucketReply(hintId, idx);
      const targetMsg = this.coalbucketChat.find((m) => m.id === msgId);
      if (targetMsg) delete targetMsg.replies;
      if (replyObj) {
        this.coalbucketChat.push({
          id: `d_r_${Date.now()}`,
          author: 'dillon',
          text: replyObj.label
        });
        this.pushCoalbucketDelayed({
          id: `cb_r_${Date.now()}`,
          author: 'coalbucket',
          text: replyObj.coalbucketComeback
        });
      } else {
        this.render();
      }
    } else if (action === 'cast-geomancy') {
      this.phoneState.geomancySeed += 1 + Math.floor(Math.random() * 97);
      this.sound.playRitualHum();
      this.render();
    } else if (action === 'open-grimoire') {
      this.toggleGrimoire('major');
    } else if (action === 'open-relics') {
      this.toggleRelics();
    } else if (action === 'relics-tab' && this.modal?.kind === 'relics') {
      this.modal.tab = (el.dataset.tab as 'relics' | 'books' | 'notes') ?? 'relics';
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'open-book-reader') {
      const bookId = el.dataset.book ?? '';
      if (bookId) this.openBookReader(bookId);
    } else if (action === 'close-book-reader') {
      this.closeBookReader();
    } else if (action === 'book-reader-step') {
      const dir: -1 | 1 = Number(el.dataset.dir) < 0 ? -1 : 1;
      this.stepOpenBookReader(dir);
    } else if (action === 'grimoire-card-step') {
      const dir: -1 | 1 = Number(el.dataset.dir) < 0 ? -1 : 1;
      this.stepGrimoireSelectedCard(dir);
    } else if ((action === 'dialog-turn-next' || action === 'dialog-turn-prev') && this.turnPage && this.turnPage.owner === this.modal) {
      this.turnPage.index += action === 'dialog-turn-next' ? 1 : -1;
      this.render();
    } else if (action === 'wanderer-aside-back' && this.modal?.kind === 'wanderer') {
      this.modal.said93Reply = null;
      this.modal.modestMouseLead = false;
      this.modal.workdsCopiumAsked = false;
      this.modal.musicianRumorReply = null;
      this.render();
    } else if (action === 'conversation-back') {
      this.conversationAside = null;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'ask-npc-relation') {
      const spk = el.dataset.speaker ?? '';
      const tgt = el.dataset.target ?? '';
      if (spk && tgt) {
        this.getSelectedTopics(spk).add('relation:' + tgt);
        this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.6 });
        this.showConversationAside(this.renderRelationOpinionCard(spk, tgt));
      }
    } else if (action === 'debug-teleport-secret-entity') {
      const entityId = el.dataset.entity ?? '';
      const se = SECRET_WORLD_ENTITIES.find((x) => x.id === entityId);
      if (se) {
        this.modal = null;
        this.openBookReaderId = null;
        this.store.exitBuilding();
        this.store.setPlayerPosition(se.pos.x, se.pos.z + 2.4);
        this.scene.teleportExterior(se.pos.x, se.pos.z + 2.4);
        this.openSecretEntity(se.id);
      }
    } else if (action === 'open-map' || action === 'energy-map') {
      if (el.dataset.filter === 'produce') this.mapListTab = 'produce';
      const opening = this.modal?.kind !== 'map' || el.dataset.filter === 'produce';
      this.stopThelemaLiveTimer();
      if (opening) {
        this.sound.playUiOpen?.('map');
        this.sound.playGothicCue?.('page_turn', { volumeScale: 0.8 });
      } else {
        this.sound.playUiClose?.();
      }
      this.modal = opening ? { kind: 'map' } : null;
      this.render();
    } else if (action === 'map-list-tab') {
      this.mapListTab = (el.dataset.tab as typeof this.mapListTab) ?? 'houses';
      this.sound.playUiSelect?.();
      this.render();
    } else if (action === 'open-settings') {
      const opening = this.modal?.kind !== 'settings';
      this.stopThelemaLiveTimer();
      if (opening) this.sound.playUiOpen?.('settings');
      else this.sound.playUiClose?.();
      this.modal = opening ? { kind: 'settings' } : null;
      this.render();
    } else if (action === 'open-debug') {
      const opening = this.modal?.kind !== 'debug';
      this.stopThelemaLiveTimer();
      if (opening) this.sound.playUiOpen?.('debug');
      else this.sound.playUiClose?.();
      this.modal = opening ? { kind: 'debug', tab: 'events', feedback: null } : null;
      this.render();
    } else if (action === 'debug-walkthrough' && this.modal?.kind === 'debug') {
      this.startFullWalkthrough();
    } else if (action === 'debug-walkthrough-stop' && this.modal?.kind === 'debug') {
      this.modal = {kind:'debug', tab:'arcana', feedback:null};
      this.render();
    } else if (action === 'debug-tab' && this.modal?.kind === 'debug') {
      this.modal.tab = (el.dataset.tab as 'perf' | 'buildings' | 'arcana' | 'quests' | 'npcs' | 'stats' | 'events') ?? 'events';
      this.modal.feedback = null;
      this.render();
    } else if (action === 'debug-jump-shop') {
      const sx = Number(el.dataset.x ?? 0);
      const sz = Number(el.dataset.z ?? 0);
      if (Number.isFinite(sx) && Number.isFinite(sz)) {
        this.modal = null;
    this.openBookReaderId = null;
        this.scene.teleportExterior(sx, sz);
        this.render();
      }
    } else if (action === 'debug-open-bookstore') {
      const bsid = el.dataset.bookstore ?? '';
      if (bsid) this.openBookstore(bsid, 'shopkeeper');
    } else if (action === 'debug-open-produce') {
      const psid = el.dataset.produce ?? '';
      if (psid) this.openProduceShop(psid, 'browse');
    } else if (action === 'debug-refresh' && this.modal?.kind === 'debug') {
      this.modal.feedback = 'Performance telemetry refreshed.';
      this.render();
    } else if (action === 'debug-toggle-perf-hud') {
      this.showPerfHud = !this.showPerfHud;
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = this.showPerfHud ? 'Live top Performance bar turned ON.' : 'Live top Performance bar turned OFF.';
      }
      this.render();
    } else if (action === 'debug-space-zoom') {
      this.modal = null;
    this.openBookReaderId = null;
      if (this.store.state.currentBuildingId) this.scene.exitBuildingScene();
      this.scene.playSpaceZoomIntro?.(620, 4.4);
      this.render();
      this.showIntroWelcome(5200);
    } else if (action === 'debug-boost-resources') {
      this.store.debugBoostResources();
      this.sound.playRegisterChime();
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = `Added +25 poultry, +$250, and completed all ${BUILDINGS.length} building miracles.`;
      }
      this.render();
    } else if (action === 'debug-enter-building') {
      const bid = el.dataset.building as BuildingId;
      if (bid) {
        this.modal = null;
    this.openBookReaderId = null;
        this.phoneOpen = false;
        this.scene.enterBuildingScene(bid, true, undefined, true);
        this.render();
      }
    } else if (action === 'debug-exit-street') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(PLAYER_START_POS.x, PLAYER_START_POS.z);
      this.render();
    } else if (action === 'debug-port-tree') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z + 14);
      this.scene.playSpaceZoomIntro?.(225, 2.5);
      this.render();
    } else if (action === 'debug-port-edge') {
      const edge = el.dataset.edge ?? 'west';
      const targets: Record<string, [number, number]> = {
        west: [-265, -18],
        north: [-10, -210],
        east: [265, 24],
        south: [-12, 118]
      };
      const [tx, tz] = targets[edge] ?? [-265, -18];
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(tx, tz);
      this.scene.playSpaceZoomIntro?.(225, 2.5);
      this.render();
    } else if (action === 'debug-grant-all-arcana') {
      this.store.debugGrantAllArcana();
      this.scene.syncProgressVisuals();
      this.sound.playRitualHum();
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = 'All 78 Arcana (22 Major + 56 Minor) granted into your Grimoire!';
      }
      this.render();
    } else if (action === 'debug-summon-hidden-npc') {
      const pos = this.scene.summonHiddenNpcNearPlayer?.();
      if(pos===null){
        this.pushToast('Myhat Mycandy','Wait for the current encounter to finish.','info');
        return;
      }
      this.modal = null;
      this.openBookReaderId = null;
      this.scene.syncProgressVisuals();
      this.pushToast(
        '🕊️ Hidden Oracle Summoned',
        pos
          ? `Myhat Mycandy materialized nearby (${Math.round(pos.x)}, ${Math.round(pos.z)}).`
          : 'Myhat Mycandy is in Toronno.',
        'gold'
      );
      this.render();
    } else if (action === 'debug-unlock-citadel') {
      this.store.unlockCitadelDebug();
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.syncProgressVisuals();
      this.sound.playRitualHum();
      this.scene.enterBuildingScene('citadel', true);
      this.pushToast(
        '🗼 The Citadel Unlocked',
        'Citadel seal bypassed via Debug (no 20 Major Arcana required).',
        'gold'
      );
      this.render();
    } else if (action === 'debug-before-daytime-scatter') {
      this.stopThelemaLiveTimer();
      this.modal = null;
    this.openBookReaderId = null;
      if (this.store.state.currentBuildingId) {
        this.scene.exitBuildingScene();
      }
      this.store.state.endingSeen = false;
      this.store.state.phase = 'tree_awakened';
      this.store.debugGrantAllArcana();
      this.scene.teleportExterior(14, 118);
      this.scene.syncProgressVisuals();
      this.openLakeScatterConfirmation();
    } else if (action === 'debug-all-22-majors') {
      this.stopThelemaLiveTimer();
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z + 16);
      this.store.debugTriggerAll22Majors();
      this.scene.syncProgressVisuals();
      this.sound.playRitualHum();
      this.modal = { kind: 'tree_milestone', step: 0 };
      this.render();
    } else if (action === 'replay-credits' && this.modal?.kind==='settings' && this.store.state.phase==='modern_toronto') {
      this.clearInnerThoughtImmediate();
      this.clearCinematicTourOverlay();
      const roll=makeCredits(this.cinematicTourHost);
      this.scene.playCreditsReplay(roll);
    } else if (action === 'debug-ending-burn') {
      this.modal = null;
    this.openBookReaderId = null;
      this.store.debugTriggerTrueEnding(false);
      this.scene.syncProgressVisuals();
      this.render();
    } else if (action === 'debug-ending-light') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.cancelBurningFinale?.();
      if (this.store.state.currentBuildingId) this.scene.exitBuildingScene();
      this.store.debugTriggerTrueEnding(true);
      this.scene.syncProgressVisuals();
      this.sound.setMode('daytime_toronto');
      this.pushToast('City of Light', 'Toronno has turned into bright modern daylight.', 'gold');
      this.render();
    } else if (action === 'debug-thelema-port') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.triggerThelemaGatheringNow();
      this.scene.enterBuildingScene('thelema_lodge', true, () => {
        this.sound.setMode('indoor_traditional');
        this.render();
      });
    } else if (action === 'debug-enter-bookstore') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.enterBuildingScene('dillon_bookstore', true, () => {
        this.sound.setMode('daytime_toronto');
        this.render();
      });
    } else if (action === 'debug-cycle-weather') {
      const order: ToronnoWeatherMode[] = ['clear', 'mist', 'drizzle', 'snow'];
      const next = order[(order.indexOf(this.currentWeatherMode) + 1) % order.length];
      this.scene.setWeatherMode?.(next);
      this.currentWeatherMode = next;
      this.pushToast('Lake Aleister Weather', `Switched to ${next}.`, 'info');
      this.render();
    } else if (action === 'debug-board-streetcar') {
      this.modal = null;
    this.openBookReaderId = null;
      if (this.store.state.currentBuildingId) this.scene.exitBuildingScene(false);
      const name = this.scene.boardNearestStreetcar?.();
      if (!name) this.pushToast('Streetcar', 'Step outside onto the street to board a streetcar.', 'info');
      this.render();
    } else if (action === 'debug-event-payphone') {
      const sp = PAYPHONE_SPOTS[Math.floor(Math.random() * PAYPHONE_SPOTS.length)];
      if (sp) this.openPayphone(sp.id);
    } else if (action === 'debug-event-marginalia') {
      const mg = ALLEY_MARGINALIA[Math.floor(Math.random() * ALLEY_MARGINALIA.length)];
      if (mg) this.openMarginalia(mg.id);
    } else if (action === 'debug-toggle-hungry') {
      const nextVal = this.store.isHungryForProduce() ? 88 : 16;
      this.store.debugSetNourishment(nextVal);
      this.pushToast('Organic Produce Mood', `Nourishment set to ${nextVal}% (${this.store.getMoodLabel()}).`, 'info');
      this.render();
    } else if (action === 'step-off-streetcar') {
      this.scene.dismountStreetcar?.();
      this.render();
    } else if (action === 'fg-tab') {
      this.phoneState.finstergramTab = el.dataset.tab === 'spotted' ? 'spotted' : 'feed';
      this.render();
    } else if (action === 'tarot-pull-draw') {
      this.phoneState.tarotPullSeed += 1;
      this.sound.playUiSelect?.();
      this.render();
    } else if (action === 'toggle-pirate-radio') {
      const on = this.store.togglePirateRadio();
      this.pushToast('AM 930 Toronno', on ? 'Tuned in to late-night broadcasts.' : 'Radio muted.', 'info');
      this.render();
    } else if (action === 'next-pirate-bulletin') {
      this.phoneState.pirateRadioCursor += 1;
      this.render();
    } else if(action==='shift-next' && this.modal?.kind==='wanderer'){
      this.advanceShift(this.modal);
    } else if(action==='shift-guide'){
      this.guideShift();
    } else if (action === 'debug-drones' && this.modal?.kind === 'debug') {
      if (this.scene.launchDrones()) this.modal = null;
      else this.modal.feedback = 'Try again on foot outdoors after the current event.';
      this.render();
    } else if (action === 'debug-nollid' || action==='debug-ghost') {
      const ghost=action==='debug-ghost';
      if(ghost && !ghostAvailable(this.store)) return;
      this.modal=null;
      if(!this.scene.summonNollid(true,ghost)) this.pushToast(ghost?'Uncle Al':'Nollid','Wait for the encounter to clear or try another street.','info');
      this.render();
    } else if (action === 'stephen-next' && this.modal?.kind === 'wanderer' && this.modal.wandererId === stephen.id) {
      this.modal.dialogStep = Math.min(stephenLines.length - 1, (this.modal.dialogStep ?? 0) + 1);
      this.render();
    } else if (action === 'nollid-next' && this.modal?.kind==='nollid'){
      if(++this.modal.step>=(this.modal.ghost?3:argumentsWithNollid[this.modal.variant].length)) this.closeCurrentModal();
      else this.render();
    } else if (action==='cave-sign' && this.modal?.kind==='cave') {
      this.openVisit('sign');
    } else if (action==='guide-phelan' && knowsKennel(this.store.state)) {
      this.trackVisit(KENNEL);
    } else if (action==='guide-hemp' && this.store.state.patchFlags?.phelanReferral) {
      this.trackVisit(EMPORIUM);
    } else if (action==='phelan-library' && this.modal?.kind==='phelan') {
      this.modal.library=!this.modal.library;
      this.render();
    } else if (action==='phelan-topic' && this.modal?.kind==='phelan') {
      const id=el.dataset.value as Topic;
      const m=this.modal;
      if(isReading(id) ? !availableReadings(this.store.state).includes(id) : !subjects.some(([k])=>k===id)) return;
      m.topic=id;
      m.step=isReading(id)?bookmark(this.store.state,id):0;
      m.gift=m.library=m.notes=false;
      this.render();
    } else if ((action==='phelan-next'||action==='phelan-prev') && this.modal?.kind==='phelan') {
      const m=this.modal;
      const lines=linesFor(m.topic);
      const step=m.step+(action==='phelan-next'?1:-1);
      if (step<0 || step>=lines.length) return;
      m.step=step;
      m.notes=Boolean(this.root.querySelector('.phelan-notes[open]'));
      const speaker=lines[step][0];
      if(speaker==='Dogs') this.sound.playBark?.();
      if(speaker==='Guitar') this.sound.playPhelan?.();
      const last=step===lines.length-1;
      const f=this.store.state.patchFlags ??= {};
      if(isReading(m.topic)){
        f['phelanPage_'+m.topic]=last?0:step;
        if(last) f['phelanRead_'+m.topic]=true;
        this.store.saveToStorage();
      }
      if(last){
        if(!m.seen.includes(m.topic))m.seen.push(m.topic);
        if(m.topic==='gift')m.gift=this.store.receiveVisitBook(GUIDE.id);
        if(m.topic==='referral') {
          f.phelanReferral=true;
          this.store.saveToStorage();
        }
      }
      this.render();
    } else if (action.startsWith('hemp-') && this.modal?.kind === 'hemp') {
      const m = this.modal;
      if (action === 'hemp-browse' || action === 'hemp-talk') {
        m.browsing = action === 'hemp-browse';
        m.product = undefined;
      } else if (action === 'hemp-buy') {
        m.product = Number(el.dataset.value);
      } else if (action === 'hemp-topic') {
        m.topic = el.dataset.value as Talk;
        m.step = 0;
        m.gift = false;
      } else if (action === 'hemp-next' && m.step+1 < talks[m.topic].length) {
        m.step++;
        if (m.step === talks[m.topic].length-1) {
          if (!m.seen.includes(m.topic) && m.topic !== 'greeting') m.seen.push(m.topic);
          if (m.topic === 'farewell') m.gift=this.store.receiveVisitBook(RIDDLES.id);
        }
      }
      this.render();
    } else if(action==='serve-customer') {
      this.serveCustomer();
    } else if(action==='customer-answer' && this.modal?.kind==='customer' && this.modal.answer===undefined){
      const f=this.store.state.patchFlags ??= {};
      this.modal.answer=Number(el.dataset.index);
      f.shopChoice=choices[this.modal.answer];
      f.customers=(Number(f.customers)||0)+1;
      this.store.saveToStorage();
      this.render();
    } else if(action==='wire-track'){
      const next=PAYPHONE_SPOTS.find(p=>p.id===this.store.state.patchFlags?.wireTarget);
      if(next){
        this.selectQuestGuidance();
        this.scene.pointWayTo?.(next.x,next.z,next.label,0x82c4f5);
      }
      this.closeCurrentModal();
    } else if (action === 'payphone-next' && this.modal?.kind === 'payphone') {
      const relay=this.modal.relay;
      if(relay && this.modal.step===1){
        const f=this.store.state.patchFlags ??= {};
        if(relay.ending){
          delete f.wireTarget;
          f['wire_'+relay.wire.from]=true;
          f.wireDone=true;
        }else f.wireTarget=relay.wire.to;
        this.store.saveToStorage();
      }
      this.modal.step = (Math.min(2, this.modal.step + 1) as 0 | 1 | 2);
      this.render();
    } else if (action === 'marginalia-next' && this.modal?.kind === 'marginalia') {
      this.modal.step = 1;
      this.render();
    } else if (action === 'cat-snap' && this.modal?.kind === 'cat_spot') {
      this.store.spotCatOnFinstergram(this.modal.catId, this.modal.name, this.modal.locationLabel, this.modal.whisperText);
      this.sound.playPhoneAppSound?.('finstergram');
      const totalSnapped = (this.store.state.spottedCats ?? []).length;
      this.modal.feedback = `📸 Snapshot captured! Saved ${this.modal.name} to FinsterGram → Spotted Tonight (${totalSnapped} cat${totalSnapped === 1 ? '' : 's'} photographed tonight).`;
      this.render();
    } else if (action === 'open-finstergram-spotted') {
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = true;
      this.phoneApp = 'finstergram';
      this.sound.playPhoneAppSound?.('finstergram');
      this.render();
    } else if (action === 'reveal-inner-voice') {
      const vk = el.dataset.voiceKey ?? null;
      this.revealedVoiceKey = vk;
      this.sound.playTextRevealTick?.('parchment');
      if (vk) this.showConversationAside(this.renderMindOutcomesHtml(vk, 'voice'));
    } else if (action === 'say-93-greeting' && this.modal?.kind === 'wanderer') {
      this.getSelectedTopics(this.modal.wandererId).add('93');
      const salutations = [
        {
          dillonLine: '93! Do what thou wilt shall be the whole of the Law.',
          confusedNpcLine: 'Ninety-three? Wait—ninety-three dollars? Are you quoting me an invoice or a TTC bus number? Who talks like that at three in the morning?'
        },
        {
          dillonLine: '93, 93/93 — Love is the law, love under will.',
          confusedNpcLine: 'Hold on… ninety-three divided by ninety-three is literally just ONE. Why didn’t you just say “one”? Are you feeling alright, buddy?'
        },
        {
          dillonLine: '93! (Wait—sorry, informal Thelemic greeting.)',
          confusedNpcLine: 'Ninety-three exclamation mark?! Is that a discount code? Look, pal, I have no idea what club you’re in, just watch out for the wet streetcar tracks.'
        }
      ];
      let h = 0;
      for (let i = 0; i < this.modal.wandererId.length; i++) h = (h * 31 + this.modal.wandererId.charCodeAt(i)) >>> 0;
      this.modal.said93Reply = salutations[h % salutations.length];
      this.render();
    } else if (action === 'thelema-say-93' && this.modal?.kind === 'thelema') {
      const sim = this.getThelemaSim();
      sim.addDillonLine(sim.supperReply('93! Do what thou wilt shall be the whole of the Law. 93 93/93!',this.dillonThelemaCursor++));
      this.modal.beerMsg=null;
      this.sound.playBeerClink();
      this.render();
      const feed = this.root.querySelector<HTMLElement>('#thelema-live-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    } else if (action === 'cb-say-93') {
      const dillon93 = '93! Do what thou wilt shall be the whole of the Law. 93 93/93!';
      const cbMocks = [
        '93/93 is literally 1, Dillon. You wrote a whole Victorian fraction on a cracked phone just to say 1. Go wash your bowl.',
        'Oh good, math cosplay. Ninety-three over ninety-three reduces to one, which is coincidentally the exact number of people in Toronno impressed by it.',
        '93! Congratulations, you just texted me the room temperature in Fahrenheit of a broken sauna. Put the numerology down and look at the street.'
      ];
      const pick = cbMocks[this.coalbucketChat.length % cbMocks.length];
      this.coalbucketChat.push({ id: `d_93_${Date.now()}`, author: 'dillon', text: dillon93 });
      this.pushCoalbucketDelayed({
        id: `cb_93_${Date.now()}`,
        author: 'coalbucket',
        text: pick,
        explanation: 'Coalbucket has zero patience for Thelemic shorthand or fractions that simplify to 1.'
      });
    } else if (action === 'cat-rename' && this.modal?.kind === 'cat_spot') {
      const idx = CAT_OCCULT_NAMES.indexOf(this.modal.name);
      this.modal.name = CAT_OCCULT_NAMES[(idx + 1) % CAT_OCCULT_NAMES.length];
      this.render();
    } else if (action === 'cat-feed' && this.modal?.kind === 'cat_spot') {
      const note = CAT_FEED_NOTES[Math.floor(Math.random() * CAT_FEED_NOTES.length)];
      const res = this.store.feedSpottedCat(this.modal.catId, this.modal.name, this.modal.locationLabel, note);
      this.modal.feedback = res.message;
      this.render();
    } else if (action === 'cycle-bookstore-name' && this.modal?.kind === 'dillon_bookstore') {
      const cur = this.store.state.dreamBookstoreName || BOOKSTORE_DREAM_NAMES[0];
      const idx = BOOKSTORE_DREAM_NAMES.indexOf(cur);
      const nextName = BOOKSTORE_DREAM_NAMES[(idx + 1) % BOOKSTORE_DREAM_NAMES.length];
      this.store.setDreamBookstoreName(nextName);
      this.modal.feedback = `Painted sign updated to "${nextName}".`;
      this.render();
    } else if (action === 'debug-event-lady') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z + 5);
      this.openImmaculateLadyBench();
    } else if (action === 'debug-event-poultry') {
      const idx = this.poultryMissionCursor % POULTRY_SIDE_MISSIONS.length;
      this.poultryMissionCursor += 1;
      this.modal = { kind: 'poultry_mission', missionIdx: idx, resultText: null };
      this.render();
    } else if (action === 'debug-event-signpost') {
      const streets = ['Spadina Ave', 'Queen St', 'Yonge St', 'Bay St', 'Bloor St', 'King St', 'Harbourfront Quay'];
      this.openSignpost(streets[Math.floor(Math.random() * streets.length)]);
    } else if (action === 'debug-event-coalbucket') {
      const entry = this.store.debugForceCoalbucketMessage();
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = true;
      this.phoneApp = 'disbar';
      this.disbarView = 'coalbucket';
      if (entry) {
        this.pushToast('Coalbucket DM', entry.zenParadoxTitle, 'gold');
      }
      this.render();
    } else if (action === 'debug-event-thought') {
      this.modal = null;
    this.openBookReaderId = null;
      this.triggerAmbientThought();
      this.render();
    } else if (action === 'debug-event-finstergram') {
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = true;
      this.phoneApp = 'finstergram';
      this.render();
    } else if (action === 'debug-event-rabbit') {
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = true;
      this.phoneApp = 'rabbit';
      this.advanceRabbitBan(false);
      this.render();
    } else if (action === 'debug-event-y') {
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = true;
      this.phoneApp = 'y_app';
      this.phoneState.yBarkSeed = Math.floor(Math.random() * 10000);
      this.render();
    } else if (action === 'debug-event-bookstore') {
      const allBooks = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
      const pick = allBooks[Math.floor(Math.random() * allBooks.length)];
      if (pick) this.openBookstore(pick.id);
    } else if (action === 'debug-event-produce') {
      const pick = PRODUCE_SHOPS[Math.floor(Math.random() * PRODUCE_SHOPS.length)];
      if (pick) this.openProduceShop(pick.id);
    } else if (action === 'debug-event-wanderer') {
      const outer = EXTRA_WANDERERS.filter((w) => Math.hypot(w.pos.x + 36, w.pos.z - 38) > 130);
      const pool = outer.length > 0 ? outer : EXTRA_WANDERERS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) {
        this.scene.teleportExterior(pick.pos.x, pick.pos.z + 4);
        this.openWanderer(pick.id);
      }
    } else if (action === 'close-modal') {
      this.closeCurrentModal();
    } else if (action === 'exit-building') {
      this.scene.exitBuildingScene();
      this.render();
    } else if (action === 'grimoire-tab' && this.modal?.kind === 'grimoire') {
      this.modal.tab = (el.dataset.tab as 'major' | 'tree' | 'minor' | 'unified') ?? 'major';
      this.modal.selectedCardId = null;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.78 });
      this.render();
    } else if (action === 'toggle-full-tree' && this.modal?.kind === 'grimoire') {
      this.modal.revealFullTree = !this.modal.revealFullTree;
      this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.6 });
      this.render();
    } else if (action === 'toggle-all-major' && this.modal?.kind === 'grimoire') {
      this.modal.revealAllMajor = !this.modal.revealAllMajor;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.7 });
      this.render();
    } else if (action === 'grimoire-back' && this.modal?.kind === 'grimoire') {
      this.modal.selectedCardId = null;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'select-card' && this.modal?.kind === 'grimoire') {
      this.modal.selectedCardId = el.dataset.card ?? null;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.76 });
      this.render();
    } else if (action === 'filter-seph' && this.modal?.kind === 'grimoire') {
      const v = el.dataset.val!;
      this.modal.sephirahFilter = v === 'all' || v === 'courts' ? v : (parseInt(v, 10) as SephirahId);
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.68 });
      this.render();
    } else if (action === 'filter-suit' && this.modal?.kind === 'grimoire') {
      this.modal.suitFilter = (el.dataset.val as TarotSuit | 'all') ?? 'all';
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.68 });
      this.render();
    } else if (action === 'track-card') {
      this.selectQuestGuidance();
      const cid = el.dataset.card!;
      const card = this.store.cardMap.get(cid);
      const req = this.store.checkRitualRequirements(cid);
      const wasFirst = this.store.state.discoveredQuestCardIds.length === 0;
      if (req.blockedByMajorOrder && card) {
        const nextMajor = this.store.getNextMajorArcana();
        if (nextMajor) {
          this.store.discoverQuest(nextMajor.id);
        }
        this.pushToast(
          'Main Path Ascends XXI to 0',
          `${card.romanOrRank} ${card.title} opens after ${req.nextMajorTitle ?? 'earlier Trumps'}.${nextMajor ? ` Beacon set to ${nextMajor.romanOrRank} ${nextMajor.title}.` : ''}`,
          'info'
        );
      } else {
        this.store.discoverQuest(cid);
        this.pushToast(
          wasFirst ? '✦ Quest Tracker Unlocked' : 'Quest Tracked',
          wasFirst
            ? 'You picked up your first Arcana quest! Check the Quest Tracker or 📋 Quests anytime.'
            : 'Golden beacon & Quest Tracker updated.',
          'gold'
        );
      }
      this.render();
    } else if (action === 'teleport-card') {
      this.selectQuestGuidance();
      const cid = el.dataset.card!;
      const card = this.store.cardMap.get(cid);
      if (card) {
        this.travelToCardLocation(card);
        this.modal = null;
    this.openBookReaderId = null;
        this.render();
      }
    } else if (action === 'fast-travel-active') {
      this.selectQuestGuidance();
      const cid = this.store.state.activeQuestCardId;
      const card = cid ? this.store.cardMap.get(cid) : null;
      if (card) {
        this.travelToCardLocation(card);
        this.phoneOpen = false;
        this.render();
      }
    } else if (action === 'ask-coalbucket-active') {
      const cid = this.store.state.activeQuestCardId;
      const card = cid ? this.store.cardMap.get(cid) : null;
      if (card) {
        this.phoneOpen = true;
        this.phoneApp = 'disbar';
        this.disbarView = 'coalbucket';
        this.render();
      }
    } else if (action === 'ask-coalbucket-card') {
      const cid = el.dataset.card!;
      const card = this.store.cardMap.get(cid);
      if (card) {
        if (this.store.checkRitualRequirements(card.id).blockedByMajorOrder) {
          this.store.unlockCoalbucketHint(card.quest.coalbucketHintId, true);
          this.store.saveToStorage();
        } else {
          this.selectQuestGuidance();
          this.store.discoverQuest(card.id);
        }
        this.phoneOpen = true;
        this.phoneApp = 'disbar';
        this.disbarView = 'coalbucket';
        this.modal = null;
    this.openBookReaderId = null;
        this.render();
      }
    } else if (action === 'teleport-coords') {
      const x = parseFloat(el.dataset.x ?? '0');
      const z = parseFloat(el.dataset.z ?? '0');
      const lbl = el.dataset.label;
      if (!this.debugButtonVisible) {
        this.pushToast(
          '🚕 Use AstralÜber for Fast Travel',
          `Open 📱 Phone → AstralÜber to ride to ${lbl ?? 'your destination'} for a small CAD fare.`,
          'info'
        );
        return;
      }
      this.scene.teleportExterior(x, z);
      this.scene.playSpaceZoomIntro?.(225, 2.5);
      this.sound.playRitualHum();
      this.modal = null;
    this.openBookReaderId = null;
      this.phoneOpen = false;
      this.render();
      if (lbl) {
        this.showInnerThought(`Stepped out of the mist near ${lbl}.`);
      }
    } else if (action === 'npc-beat-next' && this.modal?.kind === 'npc') {
      this.modal.beatStep = (this.modal.beatStep ?? 0) + 1;
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.58 });
      this.render();
    } else if (action === 'npc-stage' && this.modal?.kind === 'npc') {
      const nextStage = (el.dataset.stage as 'greeting' | 'talk' | 'cards' | 'ritual') ?? 'greeting';
      const current=this.modal;
      this.rememberPage(current,current.stage,current.beatStep??0);
      this.modal.stage = nextStage;
      this.modal.clueStep = 0;
      this.modal.beatStep = this.pagesByDialog.get(current)?.get(nextStage) ?? 0;
      this.modal.ritualFeedback = null;
      if (nextStage === 'cards') {
        if (!this.modal.selectedQuestCardId) {
          const cards = this.store.getCardsForNpc(this.modal.npcId);
          const firstUnlocked = cards.find(
            (c) =>
              !this.store.state.collectedCardIds.includes(c.id) &&
              !this.store.checkRitualRequirements(c.id).blockedByMajorOrder
          );
          const firstUncollected =
            firstUnlocked ??
            cards.find((c) => !this.store.state.collectedCardIds.includes(c.id)) ??
            cards[0] ??
            null;
          this.modal.selectedQuestCardId = firstUncollected ? firstUncollected.id : null;
        }
        if (
          this.modal.selectedQuestCardId &&
          !this.store.checkRitualRequirements(this.modal.selectedQuestCardId).blockedByMajorOrder
        ) {
          const wasFirst = this.store.state.discoveredQuestCardIds.length === 0;
          this.selectQuestGuidance();
          this.store.discoverQuest(this.modal.selectedQuestCardId);
          if (wasFirst) {
            this.pushToast(
              '✦ Quest Tracker Unlocked',
              'You discovered your first Arcana quest! Open 📋 Quests anytime for clear next steps.',
              'gold'
            );
          }
        }
      }
      this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.56 });
      this.render();
    } else if (action === 'npc-topic' && this.modal?.kind === 'npc') {
      const npc =
        this.store.npcMap.get(this.modal.npcId) ??
        getIndoorResidentById(this.modal.npcId) ??
        getSalonNpcById(this.modal.npcId);
      const topic = npc?.dialogueTopics.find((t) => t.id === el.dataset.topic);
      if (topic) {
        (this.store.state.patchFlags ??= {})['topic_'+this.modal.npcId]=topic.id;
        this.store.saveToStorage();
        this.modal.activeTopicReply = topic.reply;
        this.getSelectedTopics(this.modal.npcId).add('topic:' + topic.id);
        this.modal.activeTopicQuote = topic.quote;
        this.modal.interruptedShown = false;
        this.modal.beatStep = 0;
        this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.64 });
        this.render();
      }
    } else if (action === 'npc-select-quest' && this.modal?.kind === 'npc') {
      this.modal.selectedQuestCardId = el.dataset.card ?? null;
      this.modal.clueStep = 0;
      this.modal.ritualFeedback = null;
      if (
        this.modal.selectedQuestCardId &&
        !this.store.checkRitualRequirements(this.modal.selectedQuestCardId).blockedByMajorOrder
      ) {
        this.selectQuestGuidance();
        this.store.discoverQuest(this.modal.selectedQuestCardId);
      }
      this.render();
    } else if (action === 'attempt-ritual' && this.modal?.kind === 'npc') {
      const cid = el.dataset.card!;
      const idx = parseInt(el.dataset.idx ?? '0', 10);
      this.sound.playRitualHum();
      const res = this.store.attemptCardRitual(cid, idx);
      if (!res.ok) {
        this.modal.ritualFeedback = res.response;
        this.render();
      }
    } else if (action === 'perform-miracle' && this.modal?.kind === 'altar') {
      const bid = el.dataset.building as BuildingId;
      const res = this.store.performBuildingMiracle(bid);
      if (res.ok) {
        this.sound.playRitualHum();
        this.sound.playGothicCue?.('candle_whoosh', { volumeScale: 0.88, delaySec: 0.04 });
        this.sound.playGothicCue?.('glass_harmonic', { volumeScale: 0.84, delaySec: 0.22 });
        this.sound.playGothicCue?.('organ_breath', { volumeScale: 0.72, delaySec: 0.42 });
      }
      this.modal.feedback = res.message;
      this.render();
    } else if (action === 'buy-item' && this.modal?.kind === 'altar') {
      const iid = el.dataset.item!;
      const res = this.store.buyShopItem(iid);
      if (res.ok) this.sound.playItemPickup();
      this.modal.feedback = res.message;
      this.render();
    } else if (action === 'npc-interrupt' && this.modal?.kind === 'npc') {
      const exchanges = this.getNpcExchanges(this.modal.npcId);
      if (this.modal.interruptedShown && exchanges.length > 0) {
        this.modal.exchangeIdx = ((this.modal.exchangeIdx ?? 0) + 1) % exchanges.length;
      } else {
        this.modal.interruptedShown = true;
      }
      this.modal.interruptStep = 0;
      this.render();
    } else if (action === 'npc-interrupt-next' && this.modal?.kind === 'npc') {
      this.modal.interruptStep = Math.min(2, (this.modal.interruptStep ?? 0) + 1);
      if (this.modal.interruptStep === 2) {
        const {npcId,exchangeIdx=0}=this.modal;
        this.getSelectedTopics(npcId).add('insight:'+exchangeIdx);
        const pool=this.getNpcExchanges(npcId);
        if(pool.length){
          (this.store.state.patchFlags??={})['nextInsight_'+npcId]=pool[(exchangeIdx+1)%pool.length].id;
          this.store.saveToStorage();
        }
      }
      this.render();
    } else if (action === 'npc-interrupt-back' && this.modal?.kind === 'npc') {
      const pool=this.getNpcExchanges(this.modal.npcId);
      if(this.modal.interruptStep===2 && pool.length)this.modal.exchangeIdx=((this.modal.exchangeIdx??0)+1)%pool.length;
      this.modal.interruptedShown = false;
      this.modal.interruptStep = 0;
      this.render();
    } else if (action === 'sell-poultry') {
      const res = this.store.sellPoultryForCash(1);
      if (res.ok) this.sound.playRegisterChime();
      if (this.modal?.kind === 'bookstore' || this.modal?.kind === 'produce') {
        this.modal.feedback = res.message;
      }
      this.render();
    } else if (action === 'toggle-remove-chicken') {
      const next = !this.store.state.settings.removeChickenReferences;
      this.store.setRemoveChickenReferences(next);
      this.pushToast(
        next ? '🌱 Tofu Mode Enabled' : '🍗 Standard Mode Restored',
        next
          ? 'All chicken & poultry references are now replaced with tofu.'
          : 'Restored standard Toronno text.',
        'info'
      );
      this.render();
    } else if (action === 'call-professor') {
      this.phoneState.phoneCallView = 'professor';
      this.phoneState.professorHintCount += 1;
      this.sound.playProfessorGibberish?.();
      this.render();
    } else if (action === 'call-immaculate-lady') {
      const wasHesitating = this.phoneState.phoneCallView === 'immaculate_hesitate';
      this.phoneState.phoneCallView = 'immaculate_hesitate';
      this.phoneState.immaculateExcuseIdx = wasHesitating
        ? (this.phoneState.immaculateExcuseIdx + 1) % 12
        : this.phoneState.immaculateExcuseIdx % 12;
      this.sound.playUiClose?.();
      this.render();
    } else if (action === 'phone-call-back') {
      this.phoneState.phoneCallView = 'contacts';
      this.sound.playUiOpen?.('phone');
      this.render();
    } else if (action === 'phone-hint-walk') {
      const tx = parseFloat(el.dataset.x ?? 'NaN');
      const tz = parseFloat(el.dataset.z ?? 'NaN');
      const lbl = el.dataset.label ?? 'hint destination';
      if (Number.isFinite(tx) && Number.isFinite(tz)) {
        this.phoneOpen = false;
        this.scene.walkToPoint?.(tx, tz);
        this.pushToast('🧭 Following Professor Com-Pleted', `Walking toward ${lbl}.`, 'gold');
        this.render();
      }
    } else if (action === 'worldReflections') {
      this.store.setWorldReflections(!this.store.worldReflections);
      this.render();
    } else if (action === 'graphics-preset') {
      const veryHigh = el.dataset.preset === 'very-high';
      const tier: QualityTier = el.dataset.preset === 'low-end' ? 'low'
        : veryHigh || el.dataset.preset === 'high-gothic' ? 'high' : 'medium';
      this.store.updateGraphicsQuality(tier, tier, tier === 'low', veryHigh);
      this.scene.applyGraphicsQuality(tier, tier);
      this.render();
    } else if (action === 'set-browser-engine') {
      const mode = (el.dataset.engine as BrowserEngineMode) || 'auto';
      this.store.setBrowserEngineMode(mode);
      this.scene.setBrowserEngineMode?.(mode);
      this.pushToast('Engine Profile Updated', `Three.js engine mode set to ${mode.toUpperCase()}.`, 'info');
      this.render();
    } else if (action === 'open-poultry-mission') {
      const returnTo = this.modal && this.modal.kind !== 'poultry_mission' ? this.modal : undefined;
      const total = POULTRY_SIDE_MISSIONS.length + EXTRA_POULTRY_MISSIONS.length;
      const idx = this.poultryMissionCursor % total;
      this.poultryMissionCursor++;
      this.modal = { kind: 'poultry_mission', missionIdx: idx, resultText: null, returnTo };
      this.render();
    } else if (action === 'do-poultry-mission' && this.modal?.kind === 'poultry_mission') {
      const mid = el.dataset.mid!;
      const idx = parseInt(el.dataset.idx ?? '0', 10);
      const res = this.store.completePoultryMission(mid, idx);
      if (res.ok) this.sound.playChickenPickup();
      this.modal.resultText = res.message;
      this.render();
    } else if (action === 'poultry-mission-return' && this.modal?.kind === 'poultry_mission') {
      this.modal = this.modal.returnTo ?? null;
      this.render();
    } else if (action === 'inspect-place-detail') {
      const placeId = el.dataset.place ?? '';
      const detailId = el.dataset.detail ?? '';
      const detail = getDowntownDetailsForPlace(placeId).find((d) => d.id === detailId);
      if (detail && this.modal && 'feedback' in this.modal) {
        this.modal.feedback = `${detail.observation} | Dillon: "${detail.dillonComment}"`;
        this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
        this.render();
      }
    } else if (action === 'bookstore-tab' && this.modal?.kind === 'bookstore') {
      this.modal.tab = (el.dataset.tab as 'books' | 'shopkeeper' | 'lore' | 'errands') ?? 'books';
      this.modal.shopStep = 0;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.78 });
      this.render();
    } else if (action === 'bookstore-shop-step' && this.modal?.kind === 'bookstore') {
      this.modal.shopStep = parseInt(el.dataset.step ?? '0', 10) || 0;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'bookstore-lore-step' && this.modal?.kind === 'bookstore') {
      this.modal.loreIdx = parseInt(el.dataset.idx ?? '0', 10) || 0;
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.76 });
      this.render();
    } else if (action === 'finstergram-next') {
      let nextIdx = Math.floor(Math.random() * FINSTERGRAM_POSTS.length);
      if (FINSTERGRAM_POSTS.length > 1 && nextIdx === this.phoneState.finstergramIdx) {
        nextIdx = (nextIdx + 1) % FINSTERGRAM_POSTS.length;
      }
      this.phoneState.finstergramIdx = nextIdx;
      this.sound.playCatMeow(0.32);
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.65 });
      this.render();
    } else if (action === 'finstergram-like') {
      const pid = el.dataset.post ?? '';
      if (pid) {
        if (this.phoneState.finstergramLikedIds.has(pid)) this.phoneState.finstergramLikedIds.delete(pid);
        else this.phoneState.finstergramLikedIds.add(pid);
      }
      this.sound.playCatMeow(0.24);
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.6 });
      this.render();
    } else if (action === 'y-next-barks') {
      this.phoneState.yBarkOffset = (this.phoneState.yBarkOffset + 3) % Y_APP_BARKS.length;
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'y-like-bark') {
      const bid = el.dataset.bark ?? '';
      if (bid) {
        if (this.phoneState.yBarkLikedIds.has(bid)) this.phoneState.yBarkLikedIds.delete(bid);
        else this.phoneState.yBarkLikedIds.add(bid);
      }
      this.sound.playGothicCue?.('clock_tick', { volumeScale: 0.64 });
      this.render();
    } else if (action === 'signpost-step' && this.modal?.kind === 'signpost') {
      const jokes = getJokesForSignpost(this.modal.streetLabel);
      const joke = jokes.length > 0 ? jokes[this.modal.jokeIdx % jokes.length] : null;
      const plaqueBeats = joke ? splitIntoCalmBeats(joke.occultRetelling, 165) : [''];
      const curBeat = this.modal.beatStep ?? 0;
      if (this.modal.step === 0 && curBeat < plaqueBeats.length - 1) {
        this.modal.beatStep = curBeat + 1;
      } else {
        this.modal.step = 1;
        this.modal.beatStep = 0;
      }
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.72 });
      this.render();
    } else if (action === 'buy-book' && this.modal?.kind === 'bookstore') {
      const bid = el.dataset.book!;
      const mode = (el.dataset.mode as 'auto' | 'cash' | 'barter' | undefined) ?? 'auto';
      const res = this.store.buyEdgyBook(bid, mode);
      if (res.ok) {
        this.sound.playRegisterChime();
        if (BOOK_RARITY_META[getBookRarity(bid)].isSuperRare) {
          this.sound.playDillonSigh?.();
        }
        if (res.sigh) this.showInnerThought(res.sigh);
        this.checkNightStampRewardToast();
      }
      this.modal.feedback = res.message;
      this.render();
    } else if (action === 'claim-lexicon-book') {
      const bid = el.dataset.book!;
      const res = this.store.acquireLexiconBook(bid);
      if (res.ok) {
        this.sound.playGothicCue?.('page_turn', { volumeScale: 0.78 });
        const rarity = getBookRarity(bid);
        if (rarity === 'rare' || rarity === 'epic' || rarity === 'legendary') {
          this.sound.playDillonSigh?.();
        }
        this.scene.syncProgressVisuals();
        if (this.modal && 'feedback' in this.modal) {
          (this.modal as { feedback?: string | null }).feedback = res.message;
        }
        this.render();
      }
    } else if (action === 'produce-tab' && this.modal?.kind === 'produce') {
      const nextTab = (el.dataset.tab as 'browse' | 'basket' | 'trade') ?? 'browse';
      this.modal.tab = nextTab;
      if (nextTab === 'browse') this.modal.checkoutSummary = null;
      this.modal.feedback = null;
      this.render();
    } else if (action === 'produce-clerk-step' && this.modal?.kind === 'produce') {
      const nextStep = Math.max(0, Math.min(2, parseInt(el.dataset.step ?? '0', 10) || 0)) as 0 | 1 | 2;
      this.modal.tab = 'trade';
      this.modal.clerkStep = nextStep;
      this.modal.objectedToPrice = nextStep === 2;
      this.modal.feedback = null;
      this.render();
    } else if (action === 'produce-object-price' && this.modal?.kind === 'produce') {
      this.modal.tab = 'trade';
      this.modal.clerkStep = 2;
      this.modal.objectedToPrice = true;
      this.modal.feedback = null;
      this.sound.playNpcGibberish?.(`produce_${this.modal.produceId}`, 1.15);
      this.render();
    } else if (action === 'produce-toggle-basket' && this.modal?.kind === 'produce') {
      const pid = el.dataset.produce!;
      const idx = this.modal.basketIds.indexOf(pid);
      if (idx >= 0) {
        this.modal.basketIds.splice(idx, 1);
      } else {
        this.modal.basketIds.push(pid);
      }
      this.modal.checkoutSummary = null;
      this.modal.feedback = null;
      this.render();
    } else if (action === 'produce-checkout' && this.modal?.kind === 'produce') {
      const mode = (el.dataset.mode as 'cash' | 'barter') ?? 'cash';
      const items = [...this.modal.basketIds];
      if (items.length === 0) return;
      const boughtNames: string[] = [];
      const notes: string[] = [];
      let hadTomato = false;
      const allProduce = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE];
      for (const pid of items) {
        if (pid === '__staple_greens__') {
          const res = this.store.buyStapleGreens(mode);
          if (!res.ok) {
            this.modal.feedback = res.message;
            break;
          }
          boughtNames.push('Spadina Staple Greens & Broth');
          if (this.tomatoMiseryActive) {
            this.tomatoMiseryActive = false;
            this.pendingTomatoThought = null;
            notes.push('🌿 Tomato Misery cleared!');
          }
          notes.push(res.message);
          continue;
        }
        const prod = allProduce.find((p) => p.id === pid);
        const res = this.store.buyOrganicProduce(pid, mode);
        if (!res.ok) {
          this.modal.feedback = res.message;
          break;
        }
        boughtNames.push(prod?.name ?? pid);
        if (res.isTomato) {
          hadTomato = true;
          this.tomatoMiseryActive = true;
          const lament = TOMATO_MISERY_LAMENTS[this.tomatoMiseryCursor % TOMATO_MISERY_LAMENTS.length];
          this.tomatoMiseryCursor++;
          this.pendingTomatoThought = `🍅 ${lament}`;
          this.modal.tomatoSpecialId = null;
          notes.push(`${res.message} ${lament}`);
          this.queueMisadventure('misadv_cursed_tomato');
        } else if (this.tomatoMiseryActive) {
          this.tomatoMiseryActive = false;
          this.pendingTomatoThought = null;
          notes.push(`🌿 Tomato Misery cleared! ${res.message}`);
        } else {
          notes.push(res.message);
        }
      }
      if (boughtNames.length > 0) {
        this.sound.playRegisterChime();
        this.checkNightStampRewardToast();
        this.modal.basketIds = [];
        this.modal.checkoutSummary = {
          items: boughtNames,
          note: notes.join(' '),
          hadTomato
        };
        this.modal.feedback = null;
      }
      this.render();
    } else if (action === 'buy-produce' && this.modal?.kind === 'produce') {
      const pid = el.dataset.produce!;
      const mode = (el.dataset.mode as 'auto' | 'cash' | 'barter' | undefined) ?? 'auto';
      const res = pid === '__staple_greens__'
        ? this.store.buyStapleGreens(mode)
        : this.store.buyOrganicProduce(pid, mode);
      if (res.ok) {
        this.sound.playRegisterChime();
        this.checkNightStampRewardToast();
        if ('isTomato' in res && res.isTomato) {
          this.tomatoMiseryActive = true;
          const lament = TOMATO_MISERY_LAMENTS[this.tomatoMiseryCursor % TOMATO_MISERY_LAMENTS.length];
          this.tomatoMiseryCursor++;
          this.pendingTomatoThought = `🍅 ${lament}`;
          this.modal.tomatoSpecialId = null;
          this.modal.feedback = `${res.message} ${lament}`;
          this.queueMisadventure('misadv_cursed_tomato');
        } else if (this.tomatoMiseryActive) {
          this.tomatoMiseryActive = false;
          this.pendingTomatoThought = null;
          this.modal.feedback = `🌿 Tomato Misery cleared! Proper non-tomato greens wash away the watery nightshade trauma. ${res.message}`;
        } else {
          this.modal.feedback = res.message;
        }
      } else {
        this.modal.feedback = res.message;
      }
      this.render();
    } else if (action === 'produce-consider-tobleronno' && this.modal?.kind === 'produce') {
      this.modal.tobleronnoConsidered = true;
      this.modal.tobleronnoJokeIdx = this.tobleronnoJokeCursor % TOBLERONNO_CONSIDER_JOKES.length;
      this.tobleronnoJokeCursor += 1;
      this.sound.playDillonSigh?.();
      this.render();
    } else if (action === 'produce-coffee' && this.modal?.kind === 'produce' && this.modal.coffeeAvailable) {
      if (!this.store.buyMushroomCoffee()) return;
      this.modal.coffeeAvailable = false;
      this.sound.playRegisterChime();
      const praise = [
        'Oh, I love this stuff. Coffee, a little forest floor, and suddenly my boots have discovered their True Will.',
        'Mushroom coffee! I’d trade my best edition of Liber AL for a second cup. Well, my second-best edition.'
      ];
      this.modal.feedback = '☕ ' + praise[(Number(this.store.state.patchFlags?.coffeeCups) - 1) % praise.length];
      this.showInnerThought(this.modal.feedback);
      this.render();
    } else if (action === 'produce-buy-tobleronno' && this.modal?.kind === 'produce') {
      const res = this.store.buyAndEatTobleronno();
      if (res.ok) {
        this.modal.tobleronnoBought = true;
        this.modal.feedback = res.message;
        this.tobleronnoMoodWasActive = true;
        this.sound.playRegisterChime();
        this.sound.playDillonSigh?.();
        const sugarMusing =
          TOBLERONNO_SUPER_SUGARED_INDULGENCE_MUSINGS[
            this.tobleronnoMusingCursor % TOBLERONNO_SUPER_SUGARED_INDULGENCE_MUSINGS.length
          ];
        this.tobleronnoMusingCursor += 1;
        this.showInnerThought(`🍫 ${sugarMusing}`);
      } else {
        this.modal.feedback = res.message;
      }
      this.render();
    } else if (action === 'workds-copium-habit' && this.modal?.kind === 'wanderer') {
      this.getSelectedTopics(this.modal.wandererId).add('copium');
      this.modal.workdsCopiumAsked = true;
      this.render();
    } else if (action === 'thelema-step-live' && this.modal?.kind === 'thelema') {
      this.getThelemaSim().stepLiveChatter();
      this.sound.playBeerClink();
      this.render();
      const feed = this.root.querySelector<HTMLElement>('#thelema-live-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    } else if (action === 'thelema-dillon-say' && this.modal?.kind === 'thelema') {
      const preach = DILLON_THELEMA_PREACHING[this.dillonThelemaCursor % DILLON_THELEMA_PREACHING.length];
      this.dillonThelemaCursor++;
      const sim=this.getThelemaSim();
      sim.addDillonLine(sim.supperReply(preach.dillonPreach,this.dillonThelemaCursor-1));
      this.sound.playBeerClink();
      this.render();
      const feed = this.root.querySelector<HTMLElement>('#thelema-live-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    } else if (action === 'thelema-copium-rehab' && this.modal?.kind === 'thelema') {
      const sim=this.getThelemaSim();
      if(sim.visitDrinks>=3){
        sim.addDillonLine(sim.supperReply('',this.dillonThelemaCursor++));
        this.modal.beerMsg=null;
        this.render();
        const feed=this.root.querySelector('#thelema-live-feed');
        if(feed) feed.scrollTop=feed.scrollHeight;
        return;
      }
      const ex = sim.askCopiumRehab();
      this.modal.beerMsg = `Dillon (aside): ${ex.dillonAside}`;
      this.sound.playBeerClink();
      this.sound.playNpcGibberish?.(`thelema_${ex.acolyteSpeaker}`, 1.0);
      this.render();
      const feed = this.root.querySelector<HTMLElement>('#thelema-live-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    } else if (action === 'thelema-escalate' && this.modal?.kind === 'thelema') {
      const variant = THELEMA_OVERTALK_VARIANTS[this.modal.variantIndex % THELEMA_OVERTALK_VARIANTS.length];
      this.modal.escalationStep = Math.min(variant.cascade.length, this.modal.escalationStep + 2);
      this.sound.playBeerClink();
      this.render();
    } else if (action === 'thelema-interject' && this.modal?.kind === 'thelema') {
      this.modal.interjectShown = true;
      this.sound.playBeerClink();
      this.render();
    } else if (action === 'thelema-next-variant' && this.modal?.kind === 'thelema') {
      this.modal.mode = 'overtalk';
      this.modal.preachIdx = null;
      this.modal.interjectShown = false;
      this.modal.escalationStep = 2;
      this.modal.variantIndex = (this.modal.variantIndex + 1) % THELEMA_OVERTALK_VARIANTS.length;
      this.sound.playBeerClink();
      this.render();
    } else if (action === 'thelema-preach' && this.modal?.kind === 'thelema') {
      this.modal.preachIdx =
        this.modal.preachIdx === null ? 0 : (this.modal.preachIdx + 1) % DILLON_THELEMA_PREACHING.length;
      this.sound.playBeerClink();
      this.render();
    } else if (action === 'thelema-next-wave' && this.modal?.kind === 'thelema') {
      const allTopics = [...THELEMA_NIGHT_TOPICS, ...EXTRA_THELEMA_NIGHT_TOPICS];
      this.modal.mode = 'topic';
      this.modal.preachIdx = null;
      this.modal.topicIndex = (this.modal.topicIndex + 1) % allTopics.length;
      this.modal.waveIndex = (this.modal.waveIndex + 1) % THELEMA_CHORUS_WAVES.length;
      this.sound.playBeerClink();
      this.render();
    } else if (action === 'thelema-beer' && this.modal?.kind === 'thelema') {
      const res = this.store.drinkThelemaBeer();
      const retort=this.getThelemaSim().raiseGlass();
      this.sound.playBeerClink();
      if(retort) this.getThelemaSim().addDillonLine(retort);
      this.modal.beerMsg=retort?null:res.message;
      this.render();
      const feed=this.root.querySelector('#thelema-live-feed');
      if(feed) feed.scrollTop=feed.scrollHeight;
    } else if (action === 'open-thelemapedia') {
      this.openThelemapedia();
    } else if (action === 'thelema-inworld-interject') {
      const preach = DILLON_THELEMA_PREACHING[this.dillonThelemaCursor % DILLON_THELEMA_PREACHING.length];
      this.dillonThelemaCursor++;
      const sim = this.getThelemaSim();
      const nowSec = typeof performance !== 'undefined' ? performance.now() * 0.001 : Date.now() * 0.001;
      const reply=sim.supperReply(preach.dillonPreach,this.dillonThelemaCursor-1);
      sim.triggerDillonInterjection(reply, nowSec);
      this.sound.playBeerClink();
      if(reply===preach.dillonPreach) this.pushToast('🗣️ Dillon Speaks Up', preach.dillonSigh, 'info');
      this.render();
    } else if (action === 'thelema-inworld-copium-rehab') {
      const sim = this.getThelemaSim();
      const nowSec = typeof performance !== 'undefined' ? performance.now() * 0.001 : Date.now() * 0.001;
      if(sim.visitDrinks>=3){
        sim.triggerDillonInterjection(sim.supperReply('',this.dillonThelemaCursor++),nowSec);
        return;
      }
      const ex = sim.askCopiumRehab(nowSec);
      this.sound.playBeerClink();
      this.sound.playNpcGibberish?.(`thelema_${ex.acolyteSpeaker}`, 1.0);
      this.pushToast(`💊 ${ex.acolyteSpeaker} (Totally Cured)`, ex.dillonAside, 'info');
      this.render();
    } else if (action === 'thelema-inworld-beer') {
      const res = this.store.drinkThelemaBeer();
      const retort=this.getThelemaSim().raiseGlass();
      this.sound.playBeerClink();
      if(retort) this.getThelemaSim().triggerDillonInterjection(retort,performance.now()*.001);
      else this.pushToast('🍺 Toronno Lager', res.message, 'gold');
      this.render();
    } else if (action === 'guide-thelema') {
      this.trackThelemaGathering();
    } else if (action === 'untrack-thelema') {
      this.stopThelemaTracking();
      this.render();
    } else if (action === 'spawn-thelema-now') {
      const spot = this.scene.triggerThelemaGatheringNow();
      this.modal = null;
    this.openBookReaderId = null;
      this.notifyThelemaGathering(spot.name, spot.x, spot.z, true);
      this.render();
    } else if (action === 'prev-mood') {
      const mood =
        typeof this.sound.prevStreetMood === 'function'
          ? this.sound.prevStreetMood()
          : this.sound.cycleStreetMood();
      this.pushToast('Musical Movement Shifted', `Now playing: ${mood}`, 'gold');
      this.render();
    } else if (action === 'cycle-mood') {
      const mood = this.sound.cycleStreetMood();
      this.pushToast('Musical Movement Shifted', `Now playing: ${mood}`, 'gold');
      this.render();
    } else if (action === 'clock-sweatshop') {
      const res = this.store.logSweatshopShift();
      this.sound.playChickenPickup();
      if (this.modal?.kind === 'altar') this.modal.feedback = res.message;
      this.showInnerThought(res.message);
      this.render();
    } else if (action === 'toggle-mute') {
      const s = this.store.state.settings;
      this.store.updateAudioSettings(s.musicVolume, s.sfxVolume, !s.muted);
      this.sound.setVolumes(s.musicVolume, s.sfxVolume, !s.muted);
      this.render();
    } else if (action === 'save-game-now') {
      this.store.saveToStorage();
      this.pushToast('Game Saved', 'Progress saved locally.', 'gold');
      this.render();
    } else if (action === 'return-main-menu') {
      this.store.saveToStorage();
      this.store.returnToMainMenu();
      this.resetTransientUiState();
      this.sound.setMode('streets');
      this.render();
    } else if (action === 'reset-save') {
      this.handleNewGameRequest(false);
    } else if (action === 'confirm-new-game-slot') {
      const slotId = el.dataset.slot as SaveSlotId | undefined;
      const fromTitle = this.modal?.kind === 'new_game_confirm' ? Boolean(this.modal.fromTitle) : false;
      const snap = this.modal?.kind === 'new_game_confirm' ? this.modal.titleSnapshotHtml : undefined;
      if (slotId) {
        this.launchFreshGameInSlot(slotId, fromTitle, snap);
      }
    } else if (action === 'load-existing-slot-instead') {
      const slotId = el.dataset.slot as SaveSlotId | undefined;
      const snap = this.modal?.kind === 'new_game_confirm' ? this.modal.titleSnapshotHtml : undefined;
      if (slotId && this.store.loadFromSlot(slotId)) {
        this.sound.setMode('silent');
        this.applyLoadedStateToSceneAndAudio(snap);
      }
    } else if (action === 'exit-tree-orbit') {
      this.scene.stopTreeAerialOrbit?.();
      this.treeOrbitActive = false;
      this.render();
    } else if (action === 'map-zoom') {
      const z = Number(el.dataset.zoom ?? '1');
      this.mapZoomLevel = z === 2.4 ? 2.4 : z === 1.6 ? 1.6 : 1;
      this.render();
    } else if (action === 'clear-waypoint') {
      this.selectQuestGuidance();
      this.render();
    } else if (action === 'untrack-quest') {
      this.selectQuestGuidance();
      this.store.untrackCurrentQuest();
      this.pushToast('📋 Quest Untracked', 'Hidden from HUD. You can re-track it anytime in the Quest Log.', 'info');
      this.render();
    } else if (action === 'abandon-card') {
      const cardId = el.dataset.card ?? '';
      if (cardId && this.store.abandonQuestCard(cardId)) {
        this.pushToast('📋 Quest Abandoned', 'Abandoned cleanly — you can always pick it up again from the Quest Log or NPC.', 'info');
        this.render();
      }
    } else if (action === 'abandon-secret-quest') {
      const sqId = el.dataset.secret as SecretQuestId | undefined;
      if (sqId && this.store.abandonSecretQuest(sqId)) {
        if (sqId === MODEST_MOUSE_QUEST_ID) this.mouseClueSession.delete(this.store.state);
        this.pushToast('🔮 Secret Quest Abandoned', 'Abandoned cleanly — you can always pick it up again anytime.', 'info');
        this.render();
      }
    } else if (action === 'lake-scatter-next' && this.modal?.kind === 'lake_scatter_confirm') {
      this.modal.step = Math.min(2, (this.modal.step ?? 0) + 1);
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.58 });
      this.render();
    } else if (action === 'lake-scatter-prev' && this.modal?.kind === 'lake_scatter_confirm') {
      this.modal.step = Math.max(0, (this.modal.step ?? 0) - 1);
      this.sound.playGothicCue?.('page_turn', { volumeScale: 0.48 });
      this.render();
    } else if (action === 'sign-pier-lease' && this.modal?.kind === 'lake_scatter_confirm' &&
        this.store.isReadyToScatterArcana() && !this.store.state.dillonStoreRented) {
      const result = this.store.payDillonStoreRent();
      if (result.ok) this.scene.syncProgressVisuals();
      else this.pushToast('Bookshop lease', result.message, 'info');
      this.render();
    } else if (action === 'confirm-lake-scatter' && this.modal?.kind === 'lake_scatter_confirm' &&
        this.modal.step === 2 && this.store.state.dillonStoreRented) {
      this.modal = { kind: 'ending_milestone', step: 0, pendingScatter: true };
      this.render();
    } else if (action === 'visit-tree') {
      this.modal = null;
    this.openBookReaderId = null;
      if (typeof this.scene.playTreeAwakeningTour === 'function') {
        this.startTreeAwakeningAerialSequence();
      } else if (this.scene.playTreeAwakeningCinematic) {
        this.scene.playTreeAwakeningCinematic();
      } else {
        this.scene.teleportExterior(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z + 14);
        this.scene.playSpaceZoomIntro?.(225, 2.5);
      }
      this.render();
    } else if (action === 'trigger-burn-ending' && this.modal?.kind === 'ending_milestone' && this.modal.step === 3) {
      if (this.modal.pendingScatter) {
        const result = this.store.confirmScatterArcanaIntoLakeAleister();
        if (!result.ok) {
          this.pushToast('Lake Aleister Pier', result.message, 'info');
          return;
        }
      }
      this.modal = null;
      this.openBookReaderId = null;
      if (typeof this.scene.playDaylightEndingTour === 'function') {
        this.startDaylightEndingAerialSequence();
      } else {
        this.scene.startBurningFinale();
        this.render();
      }
    } else if (action === 'preview-tree') {
      this.scene.teleportExterior(TREE_OF_LIFE_POS.x, TREE_OF_LIFE_POS.z + 14);
      this.store.state.treeAwakenedSeen = true;
      this.store.setPhase('tree_awakened');
      this.scene.syncProgressVisuals();
      // Force full visual tree growth for preview
      this.modal = { kind: 'tree_milestone' };
      this.sound.playTreeErupt();
      this.render();
    } else if (action === 'preview-finale') {
      this.modal = { kind: 'ending_milestone' };
      this.render();
    } else if (action === 'npc-daytime-topic' && this.modal?.kind === 'npc') {
      const parsedTopic = Number(el.dataset.tidx ?? el.dataset.idx ?? '0');
      this.modal.daytimeTopicIdx = Number.isFinite(parsedTopic) ? parsedTopic : 0;
      const daytimeTopic = getDaytimeConversationForNpc(this.modal.npcId, this.modal.daytimeCycle ?? 0).topics[this.modal.daytimeTopicIdx];
      if (daytimeTopic) this.getSelectedTopics(this.modal.npcId).add('day:' + daytimeTopic.label);
      this.render();
    } else if (action === 'npc-daytime-next' && this.modal?.kind === 'npc') {
      this.modal.daytimeTopicIdx = null;
      this.modal.daytimeCycle = (this.modal.daytimeCycle ?? 0) + 1;
      this.render();
    } else if (action === 'npc-daytime-back' && this.modal?.kind === 'npc') {
      this.modal.daytimeTopicIdx = null;
      this.render();
    } else if (action === 'wanderer-daytime-topic' && this.modal?.kind === 'wanderer') {
      const parsedTopic = Number(el.dataset.tidx ?? el.dataset.idx ?? '0');
      this.modal.daytimeTopicIdx = Number.isFinite(parsedTopic) ? parsedTopic : 0;
      const daytimeTopic = getDaytimeConversationForNpc(this.modal.wandererId, this.modal.daytimeCycle ?? 0).topics[this.modal.daytimeTopicIdx];
      if (daytimeTopic) this.getSelectedTopics(this.modal.wandererId).add('day:' + daytimeTopic.label);
      this.render();
    } else if (action === 'wanderer-daytime-next' && this.modal?.kind === 'wanderer') {
      this.modal.daytimeTopicIdx = null;
      this.modal.daytimeCycle = (this.modal.daytimeCycle ?? 0) + 1;
      this.render();
    } else if (action === 'wanderer-daytime-back' && this.modal?.kind === 'wanderer') {
      this.modal.daytimeTopicIdx = null;
      this.render();
    } else if (action === 'npc-whisper-probe' && this.modal?.kind === 'npc') {
      this.getSelectedTopics(this.modal.npcId).add('whisper');
      this.modal.whisperStep = this.modal.whisperStep === 1 ? 2 : 1;
      this.render();
    } else if (action === 'npc-whisper-clear' && this.modal?.kind === 'npc') {
      this.modal.whisperStep = 0;
      this.render();
    } else if (action === 'wanderer-cinema-way' && this.modal?.kind === 'wanderer' && this.modal.cinemaTip) {
      const tip = cinemaTips[this.modal.wandererId];
      const cinema = tip?.directions && getCinemaBuildingById(tip.id);
      if (cinema) {
        const door = this.scene.getLiveBuildingDoorPosition?.(cinema.id) ?? getBuildingDoorPosition(cinema);
        this.stopThelemaTracking();
        this.scene.pointWayTo?.(door.x, door.z, cinema.name);
        this.closeCurrentModal();
      }
    } else if ((action === 'wanderer-cinema' || action === 'wanderer-cinema-back') && this.modal?.kind === 'wanderer') {
      this.modal.cinemaTip = action === 'wanderer-cinema';
      if (this.modal.cinemaTip) this.getSelectedTopics(this.modal.wandererId).add('cinema');
      this.render();
    } else if (action === 'wanderer-whisper-probe' && this.modal?.kind === 'wanderer') {
      this.getSelectedTopics(this.modal.wandererId).add('whisper');
      this.modal.whisperStep = this.modal.whisperStep === 1 ? 2 : 1;
      this.render();
    } else if (action === 'wanderer-whisper-clear' && this.modal?.kind === 'wanderer') {
      this.modal.whisperStep = 0;
      this.render();
    } else if (action === 'cb-rumor-start') {
      if (this.coalbucketTyping) return;
      const rumorId = el.dataset.rumor ?? '';
      const rumor =
        COALBUCKET_CROWLEY_RUMOR_THREADS.find((r) => r.id === rumorId) ??
        COALBUCKET_CROWLEY_RUMOR_THREADS[this.coalbucketRumorCursor % COALBUCKET_CROWLEY_RUMOR_THREADS.length];
      this.coalbucketRumorCursor++;
      this.activeBickerId = null;
      this.activeRumorId = rumor.id;
      this.coalbucketChat.push({
        id: `d_rum_${Date.now()}`,
        author: 'dillon',
        text: 'Hey coalbucket, you were about to say something?'
      });
      this.pushCoalbucketDelayed({
        id: `cb_rum_${Date.now()}`,
        author: 'coalbucket',
        text: rumor.coalbucketOpener,
        explanation: rumor.explanation
      });
    } else if (action === 'cb-rumor-probe') {
      if (this.coalbucketTyping) return;
      const rumorId = el.dataset.rumor ?? this.activeRumorId ?? '';
      const rumor = COALBUCKET_CROWLEY_RUMOR_THREADS.find((r) => r.id === rumorId);
      if (!rumor) return;
      this.activeRumorId = null;
      this.coalbucketChat.push({
        id: `d_rump_${Date.now()}`,
        author: 'dillon',
        text: rumor.dillonInvestigateLine
      });
      this.pushCoalbucketDelayed({
        id: `cb_rump_${Date.now()}`,
        author: 'coalbucket',
        text: rumor.coalbucketDeflection,
        explanation: 'Whenever Dillon tries to follow up on the rumor, coalbucket immediately brushes it off and changes the subject.'
      });
    } else if (action === 'secret-accept') {
      const secretId = (el.dataset.secret ?? '') as SecretQuestId;
      if (secretId) {
        this.store.startSecretQuest(secretId);
        const sq = getSecretQuestById(secretId);
        // When starting Sixxer the Drake's quest ("secret_the_six"), close all panes,
        // hide all text, swoop the camera up to The Citadel rim to show Sixxer perched there,
        // then glide back down as Sixxer descends beside The Citadel and resume dialogue!
        if (
          secretId === 'secret_the_six' &&
          !this.isHeadlessTestEnv() &&
          typeof this.scene.playSixxerRimCinematic === 'function'
        ) {
          this.modal = null;
    this.openBookReaderId = null;
          this.phoneOpen = false;
          this.render();
          this.scene.playSixxerRimCinematic(() => {
            this.scene.syncProgressVisuals();
            if (sq) {
              this.pushToast(`🔮 Secret Quest Started: ${sq.shortTitle}`, sq.steps[0]?.objective ?? sq.tagline, 'gold');
              this.openWanderer(sq.giverNpcId);
              if (this.modal?.kind === 'wanderer') {
                this.modal.stage = 'secret';
                this.render();
              }
            }
          });
        } else {
          this.scene.syncProgressVisuals();
          if (sq) {
            this.pushToast(`🔮 Secret Quest Started: ${sq.shortTitle}`, sq.steps[0]?.objective ?? sq.tagline, 'gold');
          }
          this.render();
        }
      }
    } else if (action === 'secret-oath-choice' && this.modal?.kind === 'wanderer') {
      const secretId = (el.dataset.secret ?? '') as SecretQuestId;
      const rawChoice = Number(el.dataset.oidx ?? el.dataset.idx ?? '0');
      const choiceIdx = Number.isFinite(rawChoice) ? rawChoice : 0;
      const sq = getSecretQuestById(secretId);
      const choice = sq?.oathChoices?.[choiceIdx];
      if (sq && choice) {
        this.modal.oathFeedback = choice.npcReply;
        this.modal.secretFeedback = null;
        if (choice.isSolemnOath) {
          this.modal.oathPassed = true;
          const res = this.store.completeSecretQuest(secretId, false);
          this.scene.syncProgressVisuals();
          if (res.ok) {
            this.sound.playTarotUnlocked(false);
            this.pushToast(`📖 Secret Folio Awarded`, res.message, 'gold');
          } else {
            this.modal.oathPassed = false;
            this.modal.secretFeedback = res.message;
          }
        }
        this.render();
      }
    } else if (action === 'secret-complete') {
      const secretId = (el.dataset.secret ?? '') as SecretQuestId;
      const sq = getSecretQuestById(secretId);
      if (
        sq?.errand.requiresOathChoice &&
        this.modal?.kind === 'wanderer' &&
        !this.modal.oathPassed &&
        this.store.checkSecretQuestReady(secretId).ready
      ) {
        this.modal.secretFeedback = null;
        this.render();
        return;
      }
      const res = this.store.completeSecretQuest(secretId, false);
      if (res.ok) {
        this.scene.syncProgressVisuals();
        this.sound.playTarotUnlocked(false);
        this.pushToast(`📖 Secret Folio Awarded`, res.message, 'gold');
      } else if (this.modal?.kind === 'wanderer') {
        this.modal.secretFeedback = res.message;
      }
      this.render();
    } else if (action === 'myhat-ask-tribe' && this.modal?.kind === 'wanderer' && this.modal.wandererId === MYHAT_MYCANDY_ID) {
      if (el.dataset.tribe) this.getSelectedTopics(this.modal.wandererId).add('tribe:' + el.dataset.tribe);
      const tribe = el.dataset.tribe as ToronnoTribeId | undefined;
      if (tribe) {
        this.modal.myhatSelectedTribe = tribe;
        this.lastSpokenSignature = '';
        this.render();
      }
    } else if (action === 'noble-beat' && this.modal?.kind === 'wanderer' && isNobleId(this.modal.wandererId)) {
      this.modal.nobleBeat = (this.modal.nobleBeat ?? 0) + 1;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'noble-next-stage' && this.modal?.kind === 'wanderer' && isNobleId(this.modal.wandererId)) {
      const cur = this.modal.nobleStageIdx ?? -1;
      this.modal.nobleBeat = 0;
      this.modal.nobleStageIdx = cur + 1;
      this.modal.nobleChosenOptIdx = null;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'noble-other-replies' && this.modal?.kind === 'wanderer' && isNobleId(this.modal.wandererId)) {
      this.modal.nobleBeat = 1;
      this.modal.nobleChosenOptIdx = null;
      this.render();
    } else if (action === 'noble-choose-option' && this.modal?.kind === 'wanderer' && isNobleId(this.modal.wandererId)) {
      this.getSelectedTopics(this.modal.wandererId).add('audience:' + (this.modal.nobleStageIdx ?? -1) + ':' + (el.dataset.opt ?? '0'));
      const optIdx = Number(el.dataset.opt ?? 0);
      this.modal.nobleBeat = 0;
      this.modal.nobleChosenOptIdx = Number.isFinite(optIdx) ? optIdx : 0;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'noble-claim-reward' && this.modal?.kind === 'wanderer' && isNobleId(this.modal.wandererId)) {
      const choice = el.dataset.choice as 'cash' | 'book' | 'poultry' | undefined;
      const res = this.store.completeNobleQuest(this.modal.wandererId, choice);
      this.modal.nobleRewardSummary = res.summary;
      this.modal.nobleRewardClaimed = true;
      this.scene.syncProgressVisuals();
      if (res.ok) {
        if (res.awardedBookTitle) {
          this.sound.playTarotUnlocked?.(false);
        } else if ((res.cashAwarded ?? 0) > 0 || (res.poultryAwarded ?? 0) > 0) {
          this.sound.playChickenPickup?.();
        }
        if (res.playSigh) {
          this.sound.playDillonSigh?.();
        }
        if (this.modal.wandererId === 'wanderer_earl_hedge') {
          this.queueMisadventure('misadv_two_towers_painting');
        } else if (this.modal.wandererId === 'wanderer_count_tromped') {
          this.queueMisadventure('misadv_tremendous_loan');
        }
      }
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'guide-feud') {
      this.guideRapFeud();
      this.closeCurrentModal();
    } else if (action === 'rap-feud-advance') {
      const prevStep = this.store.getRapFeudStep();
      const res = this.store.advanceRapFeud();
      if (res.ok) this.guideRapFeud();
      this.scene.syncProgressVisuals();
      if (res.ok) {
        if (this.modal?.kind === 'secret_entity' && this.modal.entityId === 'secret_drake') {
          this.modal.step = 0;
          if (res.step >= RAP_FEUD_COMPLETE_STEP) {
            const finalRd = RAP_FEUD_ROUNDS[RAP_FEUD_ROUNDS.length - 1];
            this.modal.rapFeudReaction = finalRd.drakeFlusteredReaction;
            this.modal.feedback = res.message;
            this.sound.playTarotUnlocked?.(false);
            this.sound.playDillonSigh?.();
          } else {
            const prevRoundIdx = prevStep > 0 ? Math.min(RAP_FEUD_ROUNDS.length - 1, Math.floor((prevStep - 1) / 2)) : -1;
            this.modal.rapFeudReaction = prevRoundIdx >= 0 ? RAP_FEUD_ROUNDS[prevRoundIdx].drakeFlusteredReaction : null;
            this.modal.feedback = null;
          }
          this.lastSpokenSignature = '';
        } else if (this.modal?.kind === 'wanderer' && this.modal.wandererId === HAIRY_MAGG_ID) {
          const rdIdx = Math.max(0, Math.min(RAP_FEUD_ROUNDS.length - 1, Math.floor((prevStep - 1) / 2)));
          const rd = RAP_FEUD_ROUNDS[rdIdx];
          this.modal.musicianRumorReply = null;
          this.modal.hairyMaggVerse = {
            id: `rap_feud_clapback_${rd.round}`,
            cueId: 'rap_feud_clapback',
            cueWord: '6ixxer the Drake',
            bars: [...rd.hairyClapbackBars],
            dillonReaction: rd.hairyDillonNote
          };
          this.modal.hairyMaggBarsDropped = (this.modal.hairyMaggBarsDropped ?? 0) + 1;
          this.lastSpokenSignature = '';
        }
      }
      this.render();
    } else if (action === 'secret-entity-next' && this.modal?.kind === 'secret_entity') {
      this.modal.step = 1;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'secret-entity-offer' && this.modal?.kind === 'secret_entity') {
      const entity = getSecretWorldEntityById(this.modal.entityId);
      if (entity) {
        const res = this.store.interactSecretWorldEntity(entity.id);
        this.scene.syncProgressVisuals();
        this.modal.feedback = res.message;
        if (res.ok) {
          this.sound.playChickenPickup();
          this.pushToast(`🔮 Secret Step Complete`, res.message, 'gold');
        }
        this.lastSpokenSignature = '';
        this.render();
      }
    } else if (action === 'guide-ordo' && this.store.getMajorCollectedCount()>=22) {
      const door=getBuildingDoorPosition(ORDO);
      this.scene.pointWayTo?.(door.x,door.z,ORDO.name,0xefb667);
      this.modal=null;
      this.render();
    } else if (action === 'track-secret-quest') {
      this.selectQuestGuidance();
      const secretId = (el.dataset.secret || null) as SecretQuestId | null;
      this.store.setActiveSecretQuest(secretId);
      this.render();
    } else if (action === 'walk-secret-active') {
      this.selectQuestGuidance();
      const secretId = (el.dataset.secret || this.store.state.activeSecretQuestId || '') as SecretQuestId;
      const sq = getSecretQuestById(secretId);
      if (sq) {
        const interacted = sq.worldEntity
          ? (this.store.state.metSecretEntityIds ?? []).includes(sq.worldEntity.id)
          : true;
        this.modal = null;
    this.openBookReaderId = null;
        this.phoneOpen = false;
        let target = sq.worldEntity && !interacted ? sq.worldEntity.pos : sq.giverPos;
        let label = sq.worldEntity && !interacted ? sq.worldEntity.name : sq.shortTitle;
        if (secretId === MODEST_MOUSE_QUEST_ID) {
          const liveMouse = this.scene.getQuestMouseWorldPos?.(MODEST_MOUSE_RAT_IDX);
          if (liveMouse) {
            target = { x: liveMouse.x, z: liveMouse.z };
            label = liveMouse.name;
          }
        }
        const hex = Number.parseInt(sq.accentColor.replace('#', ''), 16) || 0xf4cc70;
        this.scene.pointWayTo?.(target.x, target.z, label, hex);
        const bearing = this.formatCompassBearing(
          this.store.state.playerX,
          this.store.state.playerZ,
          target.x,
          target.z
        );
        this.pushToast(
          `🧭 Wayfinder Set: ${label}`,
          this.store.state.currentBuildingId
            ? `Step back onto the streets and follow the golden arrow (${bearing}).`
            : `Follow the golden arrow at Dillon's feet (${bearing}).`,
          'gold'
        );
        this.render();
      }
    } else if (action === 'open-secret-log') {
      this.modal = { kind: 'quest_log', tab: 'secret', sideFilter: 'ready', hintStep: 0 };
      this.render();
    } else if (action === 'toggle-map-quest-pins') {
      this.showQuestMapPins = !this.showQuestMapPins;
      this.render();
    } else if (action === 'pin-building-on-map') {
      const bid = el.dataset.building ?? '';
      if (bid) {
        this.pinnedMapBuildingId = bid;
        this.showQuestMapPins = true;
        this.modal = { kind: 'map' };
        this.sound.playUiOpen?.('map');
        this.render();
      }
    } else if (action === 'debug-jump-secret-npc') {
      const sid = (el.dataset.secret ?? '') as SecretQuestId;
      const sq = getSecretQuestById(sid);
      if (sq) {
        this.modal = null;
    this.openBookReaderId = null;
        this.scene.teleportExterior(sq.giverPos.x, sq.giverPos.z + 2.8);
        this.openWanderer(sq.giverNpcId);
      }
    } else if (action === 'debug-jump-secret-entity') {
      const sid = (el.dataset.secret ?? '') as SecretQuestId;
      const sq = getSecretQuestById(sid);
      if (sq?.worldEntity) {
        if (this.store.getSecretQuestStatus(sq.id) === 'not_started') {
          this.store.startSecretQuest(sq.id);
          this.scene.syncProgressVisuals();
        }
        this.modal = null;
    this.openBookReaderId = null;
        this.scene.teleportExterior(sq.worldEntity.pos.x, sq.worldEntity.pos.z + 3.4);
        this.render();
      }
    } else if (action === 'debug-complete-secret') {
      const sid = (el.dataset.secret ?? '') as SecretQuestId;
      if (sid) {
        if (this.store.getSecretQuestStatus(sid) === 'not_started') {
          this.store.startSecretQuest(sid);
        }
        const sq = getSecretQuestById(sid);
        if (sq?.worldEntity && !(this.store.state.metSecretEntityIds ?? []).includes(sq.worldEntity.id)) {
          this.store.state.metSecretEntityIds = [...(this.store.state.metSecretEntityIds ?? []), sq.worldEntity.id];
        }
        if ((sq?.errand.minOwnedBooks ?? 0) > this.store.state.ownedBookIds.length && EDGY_BOOKS[0]) {
          if (!this.store.state.ownedBookIds.includes(EDGY_BOOKS[0].id)) {
            this.store.state.ownedBookIds.push(EDGY_BOOKS[0].id);
          }
        }
        if ((sq?.errand.produceCost ?? 0) > this.store.state.ownedProduceIds.length && ORGANIC_PRODUCE[0]) {
          if (!this.store.state.ownedProduceIds.includes(ORGANIC_PRODUCE[0].id)) {
            this.store.state.ownedProduceIds.push(ORGANIC_PRODUCE[0].id);
          }
        }
        if ((sq?.errand.poultryCost ?? 0) > this.store.state.chickenCount) {
          this.store.state.chickenCount = sq?.errand.poultryCost ?? 1;
        }
        const res = this.store.completeSecretQuest(sid, true);
        this.scene.syncProgressVisuals();
        if (this.modal?.kind === 'debug') this.modal.feedback = res.message;
        this.render();
      }
    } else if (action === 'debug-jump-card-npc') {
      const cid = el.dataset.card ?? '';
      const card = this.store.cardMap.get(cid);
      if (card) {
        this.modal = null;
    this.openBookReaderId = null;
        if (card.quest.locationType === 'building') {
          const b = getBuildingById(card.quest.locationId);
          if (b) {
            const door = getBuildingDoorPosition(b);
            this.scene.teleportExterior(door.x, door.z + 2.5);
          }
        } else {
          this.scene.teleportExterior(card.quest.x, card.quest.z + 2.8);
        }
        this.render();
      }
    } else if (action === 'debug-play-guitar') {
      const idx = Number(el.dataset.idx ?? '0');
      const played = this.sound.playGuitarTrackByIndex?.(idx);
      const tr = GUITAR_SAMPLE_TRACKS[idx];
      const msg = played
        ? `🎸 Playing #${idx + 1}: ${tr?.source ?? played} (${tr?.url.split('/').pop() ?? ''})`
        : `🎸 Queued #${idx + 1}: ${tr?.source ?? 'Track'}`;
      const bar = this.root.querySelector<HTMLElement>('#debug-media-now-playing');
      if (bar) bar.textContent = msg;
      else if (this.modal?.kind === 'debug') {
        this.modal.feedback = msg;
        this.render();
      }
    } else if (action === 'debug-play-sfx') {
      const cue = (el.dataset.cue ?? '') as GothicSubtleCue;
      if (cue) {
        this.sound.playGothicCue?.(cue, { minCooldownMs: 0, volumeScale: 1.75 });
        const msg = `🔊 Played sound cue: ${cue} (${GOTHIC_SUBTLE_SFX[cue]?.url.split('/').pop() ?? ''})`;
        const bar = this.root.querySelector<HTMLElement>('#debug-media-now-playing');
        if (bar) bar.textContent = msg;
        else if (this.modal?.kind === 'debug') {
          this.modal.feedback = msg;
          this.render();
        }
      }
    } else if (action === 'debug-play-crow') {
      this.sound.playCrowCaw?.(1.15);
      const msg = '🐦‍⬛ Played real public-domain crow caw sample.';
      const bar = this.root.querySelector<HTMLElement>('#debug-media-now-playing');
      if (bar) bar.textContent = msg;
      else if (this.modal?.kind === 'debug') {
        this.modal.feedback = msg;
        this.render();
      }
    } else if (action === 'debug-toggle-idle-orbit') {
      this.modal = null;
    this.openBookReaderId = null;
      this.render();
      this.scene.toggleIdleOrbitCamera?.();
    } else if (action === 'debug-toggle-map-fog') {
      const lifted = this.store.toggleMapFogRevealed();
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = lifted
          ? '🗺️ Fog of Unknowing lifted: all places and thinkers are now visible on the Map.'
          : '🌫️ Fog of Unknowing restored: only explored areas appear on the Map.';
      }
      this.render();
    } else if (action === 'debug-jump-pier') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(0, 136.5);
      this.render();
    } else if (action === 'debug-jump-turing') {
      this.modal = null;
    this.openBookReaderId = null;
      this.scene.teleportExterior(-154, -187);
      this.render();
    } else if (action === 'debug-enter-cinema-director') {
      const cinemaId = el.dataset.cinema as BuildingId | undefined;
      const directorId = el.dataset.director;
      if (cinemaId && directorId) {
        this.modal = null;
    this.openBookReaderId = null;
        this.scene.enterCinemaWithDirector?.(cinemaId, directorId);
        this.render();
      }
    } else if (action === 'cinema-dir-start' && this.modal?.kind === 'cinema_director') {
      this.modal.stageIdx = 0;
      this.modal.chosenOptIdx = null;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'cinema-dir-replay' && this.modal?.kind === 'cinema_director') {
      this.modal.stageIdx = 0;
      this.modal.chosenOptIdx = null;
      this.modal.rewardSummary = null;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'cinema-dir-choice' && this.modal?.kind === 'cinema_director') {
      const cidx = Number(el.dataset.cidx ?? 0);
      this.modal.chosenOptIdx = Number.isFinite(cidx) ? cidx : 0;
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'cinema-dir-next' && this.modal?.kind === 'cinema_director') {
      const dir = CINEMA_DIRECTOR_BY_ID.get(this.modal.directorId);
      if (!dir) return;
      if (this.modal.stageIdx < dir.stages.length - 1) {
        this.modal.stageIdx += 1;
        this.modal.chosenOptIdx = null;
      } else {
        const res = this.store.completeDirectorDialog(dir.id);
        this.modal.rewardClaimed = true;
        this.modal.rewardSummary = res.summary;
        if (!res.alreadyDone) {
          this.sound.playDillonSigh?.();
        }
      }
      this.lastSpokenSignature = '';
      this.render();
    } else if (action === 'debug-add-all-books') {
      const storeBooks = [
        ...EDGY_BOOKS,
        ...EXTRA_EDGY_BOOKS,
        ...LEXICON_BOOKS,
        ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS,
        ...DILLON_SELF_BOOKS
      ];
      for (const b of storeBooks) {
        if (!this.store.state.ownedBookIds.includes(b.id)) this.store.state.ownedBookIds.push(b.id);
      }
      const unlockedFolios = new Set(this.store.state.unlockedSecretBookIds ?? []);
      for (const sq of SECRET_QUESTS) unlockedFolios.add(sq.rewardBook.id);
      unlockedFolios.add(RAP_FEUD_BOOK_ID);
      unlockedFolios.add(BARRON_OBORMA_BOOK_ID);
      for (const bb of BILLIONAIRE_RARE_BOOKS) unlockedFolios.add(bb.id);
      this.store.state.unlockedSecretBookIds = Array.from(unlockedFolios);
      this.store.saveToStorage();
      this.scene.syncProgressVisuals();
      this.sound.playTarotUnlocked?.(false);
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = `Added ALL ${storeBooks.length} bookstore, lexicon & self-written books + ${this.store.state.unlockedSecretBookIds.length} rare/legendary folios (${storeBooks.length + this.store.state.unlockedSecretBookIds.length} total) to Dillon's collection!`;
      }
      this.render();
    } else if (action === 'debug-unlock-all-books') {
      for (const b of [
        ...EDGY_BOOKS,
        ...EXTRA_EDGY_BOOKS,
        ...LEXICON_BOOKS,
        ...CINEMA_DIRECTOR_BOOKS, ...GIFT_BOOKS,
        ...DILLON_SELF_BOOKS
      ]) {
        if (!this.store.state.ownedBookIds.includes(b.id)) this.store.state.ownedBookIds.push(b.id);
      }
      const unlockedFolios = new Set(this.store.state.unlockedSecretBookIds ?? []);
      for (const sq of SECRET_QUESTS) unlockedFolios.add(sq.rewardBook.id);
      unlockedFolios.add(RAP_FEUD_BOOK_ID);
      unlockedFolios.add(BARRON_OBORMA_BOOK_ID);
      for (const bb of BILLIONAIRE_RARE_BOOKS) unlockedFolios.add(bb.id);
      this.store.state.unlockedSecretBookIds = Array.from(unlockedFolios);
      for (const p of [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE]) {
        if (!this.store.state.ownedProduceIds.includes(p.id)) this.store.state.ownedProduceIds.push(p.id);
      }
      this.store.saveToStorage();
      this.scene.syncProgressVisuals();
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = `📖 Unlocked all ${this.store.state.ownedBookIds.length} books and ${this.store.state.ownedProduceIds.length} produce items.`;
      }
      this.render();
    } else if (action === 'debug-spawn-all-secrets') {
      for (const sq of SECRET_QUESTS) {
        if (this.store.getSecretQuestStatus(sq.id) === 'not_started') {
          this.store.startSecretQuest(sq.id);
        }
      }
      this.scene.syncProgressVisuals();
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = `Started all ${SECRET_QUESTS.length} secret quests.`;
      }
      this.render();
    } else if (action === 'debug-complete-all-secrets') {
      for (const sq of SECRET_QUESTS) {
        if (this.store.getSecretQuestStatus(sq.id) === 'not_started') this.store.startSecretQuest(sq.id);
        if (sq.worldEntity && !(this.store.state.metSecretEntityIds ?? []).includes(sq.worldEntity.id)) {
          this.store.state.metSecretEntityIds = [...(this.store.state.metSecretEntityIds ?? []), sq.worldEntity.id];
        }
        if (this.store.state.chickenCount < 5) this.store.state.chickenCount = 5;
        if (this.store.state.ownedBookIds.length === 0 && EDGY_BOOKS[0]) this.store.state.ownedBookIds.push(EDGY_BOOKS[0].id);
        if (this.store.state.ownedProduceIds.length === 0 && ORGANIC_PRODUCE[0]) this.store.state.ownedProduceIds.push(ORGANIC_PRODUCE[0].id);
        this.store.completeSecretQuest(sq.id, true);
      }
      this.scene.syncProgressVisuals();
      if (this.modal?.kind === 'debug') {
        this.modal.feedback = `Completed all ${SECRET_QUESTS.length} secret quests and granted their folios.`;
      }
      this.render();
    } else if (action === 'debug-open-npc') {
      const nid = el.dataset.npc ?? '';
      if (nid) {
        this.openNpc(nid);
      }
    } else if (action === 'debug-jump-wanderer') {
      const wid = el.dataset.wanderer ?? '';
      const w = STREET_WANDERERS.find((x) => x.id === wid);
      if (w) {
        this.modal = null;
        this.openBookReaderId = null;
        const targetPos = wid === MYHAT_MYCANDY_ID ? this.store.getMyhatCurrentSpot() : w.pos;
        this.scene.teleportExterior(targetPos.x, targetPos.z + 2.8);
        this.openWanderer(w.id);
      }
    }
  }

  private advanceRabbitBan(includeAppealDenial: boolean): void {
    const nextIdx = pickNextRabbitBanIndex(this.phoneState.rabbitBanIdx);
    this.phoneState.rabbitActiveBan = true;
    this.phoneState.rabbitBanIdx = nextIdx;
    this.phoneState.rabbitBansCollected += 1;
    this.phoneState.rabbitBanHistory.push(nextIdx);
    if (this.phoneState.rabbitBanHistory.length > 24) {
      this.phoneState.rabbitBanHistory.shift();
    }
    this.phoneState.rabbitRemovedPostIdx =
      (this.phoneState.rabbitRemovedPostIdx + 1) % RABBIT_REMOVED_POSTS.length;
    if (includeAppealDenial) {
      const curDenial = this.phoneState.rabbitLastAppealDenialIdx ?? -1;
      let nextDenial = Math.floor(Math.random() * RABBIT_APPEAL_DENIALS.length);
      if (nextDenial === curDenial && RABBIT_APPEAL_DENIALS.length > 1) {
        nextDenial = (nextDenial + 1) % RABBIT_APPEAL_DENIALS.length;
      }
      this.phoneState.rabbitLastAppealDenialIdx = nextDenial;
    } else {
      this.phoneState.rabbitLastAppealDenialIdx = null;
    }
  }

  private checkNightStampRewardToast(): void {
    const total = this.store.state.ownedBookIds.length + this.store.state.ownedProduceIds.length;
    if (total > 0 && total % 3 === 0) {
      const info = getNightStampCardInfo(total);
      if (info.latestReward) {
        this.pushToast(
          `🎟️ Night Stamp Card: ${info.latestReward.daydreamTitle}`,
          info.latestReward.peppermintNote,
          'gold'
        );
      }
    }
  }

  private travelToCardLocation(card: TarotCard): void {
    this.sound.playRitualHum();
    this.store.discoverQuest(card.id);
    let tx = card.quest.x;
    let tz = card.quest.z;
    let targetName = getDistrictAt(tx, tz).name;
    if (card.quest.locationType === 'building') {
      const b = getBuildingById(card.quest.locationId);
      if (b) {
        const door = this.scene.getGuidancePosition?.() ?? getBuildingDoorPosition(b);
        tx = door.x;
        tz = door.z;
        targetName = b.name;
      }
    }
    // The persistent quest already drives the arrow. A second waypoint would mask future selections.
    const bearing = this.formatCompassBearing(this.store.state.playerX, this.store.state.playerZ, tx, tz);
    this.pushToast(
      `🧭 Wayfinder Set: ${targetName}`,
      this.store.state.currentBuildingId
        ? `Step outside and follow the golden arrow at Dillon's feet (${bearing}).`
        : `Follow the golden arrow at Dillon's feet (${bearing}).`,
      'gold'
    );
  }
}

void DISTRICTS;
void COALBUCKET_ENTRIES;
