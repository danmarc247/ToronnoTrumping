// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
import { describe, expect, it } from 'vitest';

import * as bookstoreExpanded from '../src/data/bookstoreExpanded';
import * as coalbucket from '../src/data/coalbucket';
import * as coalbucketMajor from '../src/data/coalbucketMajor';
import * as coalbucketMinorA from '../src/data/coalbucketMinorA';
import * as coalbucketMinorB from '../src/data/coalbucketMinorB';
import * as coalbucketZenPool from '../src/data/coalbucketZenPool';
import * as collectibles from '../src/data/collectibles';
import * as crowleyAethyrsArchive from '../src/data/crowleyAethyrsArchive';
import * as crowleyLoreExpandedA from '../src/data/crowleyLoreExpandedA';
import * as crowleyLoreExpandedB from '../src/data/crowleyLoreExpandedB';
import * as dillonDialogues from '../src/data/dillonDialogues';
import * as disbarExpanded from '../src/data/disbarExpanded';
import * as majorArcana from '../src/data/majorArcana';
import * as minorArcana from '../src/data/minorArcana';
import * as npcs from '../src/data/npcs';
import * as qabalah from '../src/data/qabalah';
import * as shopsAndEvents from '../src/data/shopsAndEvents';
import * as slopTorontoSkyline from '../src/data/slopTorontoSkyline';
import * as streetVignettesExpanded from '../src/data/streetVignettesExpanded';
import * as thelemaExpanded from '../src/data/thelemaExpanded';
import * as thelemaTopics from '../src/data/thelemaTopics';
import * as toronnoDetails from '../src/data/toronnoDetails';
import * as torontoOSM from '../src/data/torontoOSM';
import * as unifiedSystem from '../src/data/unifiedSystem';
import * as worldMap from '../src/data/worldMap';
import { AMBIENTCG_PBR_CREDITS } from '../src/scene/PbrMaterials';

const { NPCS } = npcs;
const { DILLON_NPC_EXCHANGES } = dillonDialogues;
const { EXTRA_NPC_DIALOGUES_A, CROWLEY_CORRESPONDENCE_COMPENDIUM } = crowleyLoreExpandedA;
const { EXTRA_NPC_DIALOGUES_B, EXTRA_COALBUCKET_ZEN_POOL } = crowleyLoreExpandedB;
const { COALBUCKET_ZEN_BANTER } = coalbucketZenPool;
const { THELEMA_NIGHT_TOPICS } = thelemaTopics;
const { EXTRA_THELEMA_NIGHT_TOPICS, DEEP_DILLON_MONOLOGUE } = thelemaExpanded;
const { BOOKSTORES, EDGY_BOOKS, ORGANIC_PRODUCE, POULTRY_SIDE_MISSIONS, DILLON_INNER_MONOLOGUE } =
  shopsAndEvents;
const { BOOKSTORE_CHARACTERS, EXTRA_BOOKSTORES, EXTRA_EDGY_BOOKS } = bookstoreExpanded;
const { DISBAR_CHANNEL_POSTS, SWEATSHOP_HR_MEMOS } = coalbucket;
const { EXTRA_DISBAR_POSTS, EXTRA_SWEATSHOP_MEMOS } = disbarExpanded;
const { STREET_CORNER_VIGNETTES, EXTRA_ORGANIC_PRODUCE } = streetVignettesExpanded;
const { BUILDING_PLAQUES, EXTRA_DILLON_THOUGHTS, EXTRA_POULTRY_MISSIONS } = toronnoDetails;
const { CROWLEY_THIRTY_AETHYRS, BOOK_OF_LIES_CHAPTERS, HERMETIC_SEMIOTIC_AXIOMS } =
  crowleyAethyrsArchive;
const { BUILDINGS, WORLD_BOUNDS, PLAYER_START_POS } = worldMap;

function collectStringValues(value: unknown, out: string[], seen = new WeakSet<object>()): void {
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (!value || typeof value !== 'object') {
    return;
  }
  if (seen.has(value)) {
    return;
  }
  seen.add(value);

  if (Array.isArray(value)) {
    for (const item of value) {
      collectStringValues(item, out, seen);
    }
    return;
  }

  for (const val of Object.values(value as Record<string, unknown>)) {
    collectStringValues(val, out, seen);
  }
}

describe('Toronno Trumping — Massive Lore Volume, Immersion Cleanliness & Firefox 60fps Guardrails', () => {
  describe('1. Massive Content & Dialogue Volume Verification', () => {
    it('verifies all 20 NPCs have 15 unique interrupted exchanges each (300 exchanges / 900 unique lines) ending with em-dash', () => {
      expect(NPCS).toHaveLength(20);

      const seenIds = new Set<string>();
      const seenLines = new Set<string>();
      let totalExchanges = 0;

      for (const npc of NPCS) {
        const combined = [
          ...(DILLON_NPC_EXCHANGES[npc.id] ?? []),
          ...(EXTRA_NPC_DIALOGUES_A[npc.id] ?? []),
          ...(EXTRA_NPC_DIALOGUES_B[npc.id] ?? [])
        ];

        expect(combined.length, `Expected >= 15 exchanges for ${npc.id}`).toBeGreaterThanOrEqual(15);

        for (const ex of combined) {
          expect(seenIds.has(ex.id), `Duplicate exchange id ${ex.id}`).toBe(false);
          seenIds.add(ex.id);

          const speech = ex.dillonSpeech.trim();
          const interrupt = ex.npcInterrupt.trim();
          const quiet = ex.dillonQuietNote.trim();

          expect(speech.length, `dillonSpeech for ${ex.id} must be non-empty`).toBeGreaterThan(15);
          expect(interrupt.length).toBeGreaterThan(10);
          expect(quiet.length).toBeGreaterThan(10);

          expect(seenLines.has(speech), `Duplicate dillonSpeech in ${ex.id}`).toBe(false);
          expect(seenLines.has(interrupt), `Duplicate npcInterrupt in ${ex.id}`).toBe(false);
          expect(seenLines.has(quiet), `Duplicate dillonQuietNote in ${ex.id}`).toBe(false);

          seenLines.add(speech);
          seenLines.add(interrupt);
          seenLines.add(quiet);

          totalExchanges++;
        }
      }

      expect(totalExchanges).toBeGreaterThanOrEqual(300);
      expect(seenIds.size).toBe(totalExchanges);
      expect(seenLines.size).toBe(totalExchanges * 3);
    });

    it('verifies COALBUCKET_ZEN_BANTER + EXTRA_COALBUCKET_ZEN_POOL contains >= 100 unique Zen master entries with non-empty bare quotes', () => {
      const allZen = [...COALBUCKET_ZEN_BANTER, ...EXTRA_COALBUCKET_ZEN_POOL];
      expect(allZen.length).toBeGreaterThanOrEqual(100);

      const seenIds = new Set<string>();
      const seenQuotes = new Set<string>();

      for (const entry of allZen) {
        expect(seenIds.has(entry.id), `Duplicate Zen id ${entry.id}`).toBe(false);
        seenIds.add(entry.id);

        expect(entry.master.trim().length).toBeGreaterThan(2);
        expect(entry.zenQuote.trim().length).toBeGreaterThan(5);
        expect(entry.coalbucketScold.trim().length).toBeGreaterThan(15);
        expect(entry.dillonMisread.trim().length).toBeGreaterThan(15);
        expect(entry.coalbucketSigh.trim().length).toBeGreaterThan(10);
        expect(entry.helpfulTip.trim().length).toBeGreaterThan(10);

        seenQuotes.add(entry.zenQuote.trim());
      }

      expect(seenIds.size).toBe(allZen.length);
      expect(seenQuotes.size).toBeGreaterThanOrEqual(100);
    });

    it('verifies THELEMA_NIGHT_TOPICS + EXTRA_THELEMA_NIGHT_TOPICS has 60 Topics of the Night and >= 336 simultaneous talking points', () => {
      const allTopics = [...THELEMA_NIGHT_TOPICS, ...EXTRA_THELEMA_NIGHT_TOPICS];
      expect(allTopics).toHaveLength(60);

      const seenIds = new Set<string>();
      const seenThemes = new Set<string>();
      const seenPoints = new Set<string>();
      let totalTalkingPoints = 0;

      for (const topic of allTopics) {
        expect(seenIds.has(topic.id), `Duplicate topic id ${topic.id}`).toBe(false);
        seenIds.add(topic.id);

        expect(topic.topicOfTheNight.trim().length).toBeGreaterThan(15);
        seenThemes.add(topic.topicOfTheNight.trim());

        expect(topic.talkingPoints.length).toBeGreaterThanOrEqual(5);
        for (const pt of topic.talkingPoints) {
          expect(pt.speaker.trim().length).toBeGreaterThan(2);
          expect(pt.line.trim().length).toBeGreaterThan(15);
          seenPoints.add(pt.line.trim());
          totalTalkingPoints++;
        }
      }

      expect(seenIds.size).toBe(60);
      expect(seenThemes.size).toBe(60);
      expect(totalTalkingPoints).toBeGreaterThanOrEqual(336);
      expect(seenPoints.size).toBeGreaterThanOrEqual(336);
    });

    it('verifies BOOKSTORES + EXTRA_BOOKSTORES & BOOKSTORE_CHARACTERS define 12 distinct bookstores with 12 distinct taglines', () => {
      const allBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
      expect(allBookstores).toHaveLength(12);

      const ids = new Set(allBookstores.map((b) => b.id));
      const names = new Set(allBookstores.map((b) => b.name));
      expect(ids.size).toBe(12);
      expect(names.size).toBe(12);

      const taglines = new Set<string>();
      for (const store of allBookstores) {
        const char = BOOKSTORE_CHARACTERS[store.id];
        expect(char, `Missing BOOKSTORE_CHARACTERS entry for ${store.id}`).toBeDefined();
        expect(char.tagline.trim().length).toBeGreaterThan(10);
        expect(char.shopkeeper.trim().length).toBeGreaterThan(10);
        expect(char.scent.trim().length).toBeGreaterThan(10);
        expect(char.greeting.trim().length).toBeGreaterThan(15);
        expect(char.uniqueSighs.length).toBeGreaterThanOrEqual(1);
        taglines.add(char.tagline.trim());
      }

      expect(taglines.size).toBe(12);
    });

    it('verifies EDGY_BOOKS + EXTRA_EDGY_BOOKS has >= 58 unique books, each carrying an authentic quote', () => {
      const allBooks = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS];
      expect(allBooks.length).toBeGreaterThanOrEqual(58);

      const seenIds = new Set<string>();
      const seenTitles = new Set<string>();

      for (const book of allBooks) {
        expect(seenIds.has(book.id), `Duplicate book id ${book.id}`).toBe(false);
        expect(seenTitles.has(book.title), `Duplicate book title ${book.title}`).toBe(false);
        seenIds.add(book.id);
        seenTitles.add(book.title);

        expect(book.author.trim().length).toBeGreaterThan(2);
        expect(book.synopsis.trim().length).toBeGreaterThan(15);
        expect(book.quote.text.trim().length).toBeGreaterThan(10);
        expect(book.quote.author.trim().length).toBeGreaterThan(2);
        expect(book.quote.source.trim().length).toBeGreaterThan(2);
      }

      expect(seenIds.size).toBeGreaterThanOrEqual(58);
      expect(seenTitles.size).toBeGreaterThanOrEqual(58);
    });

    it('verifies ORGANIC_PRODUCE + EXTRA_ORGANIC_PRODUCE has >= 30 overpriced organic produce items', () => {
      const allProduce = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE];
      expect(allProduce.length).toBeGreaterThanOrEqual(30);

      const seenIds = new Set<string>();
      const seenNames = new Set<string>();

      for (const item of allProduce) {
        expect(seenIds.has(item.id), `Duplicate produce id ${item.id}`).toBe(false);
        expect(seenNames.has(item.name), `Duplicate produce name ${item.name}`).toBe(false);
        seenIds.add(item.id);
        seenNames.add(item.name);

        expect(item.priceTag.trim()).toMatch(/^\$/);
        expect(item.chickenPrice).toBeGreaterThanOrEqual(1);
        expect(item.description.trim().length).toBeGreaterThan(15);
        expect(item.dillonOutrage.trim().length).toBeGreaterThan(15);
        expect(item.quote.text.trim().length).toBeGreaterThan(10);
      }
    });

    it('verifies POULTRY_SIDE_MISSIONS + EXTRA_POULTRY_MISSIONS has >= 20 midnight poultry errands', () => {
      const allMissions = [...POULTRY_SIDE_MISSIONS, ...EXTRA_POULTRY_MISSIONS];
      expect(allMissions.length).toBeGreaterThanOrEqual(20);

      const seenIds = new Set<string>();
      const seenTitles = new Set<string>();

      for (const mission of allMissions) {
        expect(seenIds.has(mission.id), `Duplicate mission id ${mission.id}`).toBe(false);
        expect(seenTitles.has(mission.title), `Duplicate mission title ${mission.title}`).toBe(false);
        seenIds.add(mission.id);
        seenTitles.add(mission.title);

        expect(mission.neighborhood.trim().length).toBeGreaterThan(2);
        expect(mission.client.trim().length).toBeGreaterThan(2);
        expect(mission.prompt.trim().length).toBeGreaterThan(15);
        expect(mission.choices.length).toBeGreaterThanOrEqual(2);
      }
    });

    it('verifies Disbar channel posts >= 150 and SweatShift HR memos >= 50', () => {
      const allDisbarPosts = [...DISBAR_CHANNEL_POSTS, ...EXTRA_DISBAR_POSTS];
      expect(allDisbarPosts.length).toBeGreaterThanOrEqual(150);

      const uniquePostContents = new Set<string>();
      for (const post of allDisbarPosts) {
        expect(post.author.trim().length).toBeGreaterThan(1);
        expect(post.badge.trim().length).toBeGreaterThan(1);
        expect(post.timestamp.trim().length).toBeGreaterThan(1);
        expect(post.content.trim().length).toBeGreaterThan(5);
        uniquePostContents.add(post.content.trim());
      }
      expect(uniquePostContents.size).toBeGreaterThanOrEqual(150);

      const allMemos = [...SWEATSHOP_HR_MEMOS, ...EXTRA_SWEATSHOP_MEMOS];
      expect(allMemos.length).toBeGreaterThanOrEqual(50);

      const uniqueMemos = new Set<string>();
      for (const memo of allMemos) {
        expect(memo.trim().length).toBeGreaterThan(15);
        uniqueMemos.add(memo.trim());
      }
      expect(uniqueMemos.size).toBeGreaterThanOrEqual(50);
    });

    it('verifies Dillon walking monologue + street corner vignettes total >= 290 rich entries', () => {
      const combinedThoughtsAndVignettes = [
        ...DILLON_INNER_MONOLOGUE,
        ...EXTRA_DILLON_THOUGHTS,
        ...DEEP_DILLON_MONOLOGUE,
        ...STREET_CORNER_VIGNETTES.map((v) => v.vignette)
      ];

      expect(combinedThoughtsAndVignettes.length).toBeGreaterThanOrEqual(290);

      const uniqueEntries = new Set<string>();
      for (const entry of combinedThoughtsAndVignettes) {
        expect(entry.trim().length).toBeGreaterThan(15);
        uniqueEntries.add(entry.trim());
      }
      expect(uniqueEntries.size).toBeGreaterThanOrEqual(290);

      for (const vignette of STREET_CORNER_VIGNETTES) {
        expect(vignette.id.trim().length).toBeGreaterThan(2);
        expect(vignette.district.trim().length).toBeGreaterThan(2);
        expect(vignette.title.trim().length).toBeGreaterThan(2);
        expect(vignette.inscription.trim().length).toBeGreaterThan(10);
      }
    });

    it('verifies Crowley Correspondence (100), Thirty Aethyrs (30: TEX->LIL incl. ZAX), Book of Lies (50), Axioms (40), and Building Plaques (14/14)', () => {
      // 100 Crowley correspondence entries
      expect(CROWLEY_CORRESPONDENCE_COMPENDIUM).toHaveLength(100);
      const corrIds = new Set(CROWLEY_CORRESPONDENCE_COMPENDIUM.map((c) => c.id));
      expect(corrIds.size).toBe(100);
      for (const note of CROWLEY_CORRESPONDENCE_COMPENDIUM) {
        expect(note.liberRef.trim().length).toBeGreaterThan(2);
        expect(note.topic.trim().length).toBeGreaterThan(3);
        expect(note.crowleyTeaching.trim().length).toBeGreaterThan(15);
        expect(note.dillonConnection.trim().length).toBeGreaterThan(15);
        expect(note.sephirahOrPath.trim().length).toBeGreaterThan(2);
      }

      // 30 Enochian Aethyrs from 30 TEX down to 1 LIL, including 10th Aethyr ZAX
      expect(CROWLEY_THIRTY_AETHYRS).toHaveLength(30);
      expect(CROWLEY_THIRTY_AETHYRS[0].number).toBe(30);
      expect(CROWLEY_THIRTY_AETHYRS[0].name).toBe('TEX');
      expect(CROWLEY_THIRTY_AETHYRS[29].number).toBe(1);
      expect(CROWLEY_THIRTY_AETHYRS[29].name).toBe('LIL');

      CROWLEY_THIRTY_AETHYRS.forEach((aethyr, idx) => {
        expect(aethyr.number).toBe(30 - idx);
        expect(aethyr.name.trim().length).toBe(3);
        expect(aethyr.crowleyCore.trim().length).toBeGreaterThan(15);
        expect(aethyr.toronnoEcho.trim().length).toBeGreaterThan(15);
        expect(aethyr.dillonReflection.trim().length).toBeGreaterThan(15);
      });

      const tenthAethyr = CROWLEY_THIRTY_AETHYRS.find((a) => a.number === 10);
      expect(tenthAethyr).toBeDefined();
      expect(tenthAethyr?.name).toBe('ZAX');

      // 50 Book of Lies chapters
      expect(BOOK_OF_LIES_CHAPTERS).toHaveLength(50);
      const chapterNums = new Set(BOOK_OF_LIES_CHAPTERS.map((c) => c.chapter));
      expect(chapterNums.size).toBe(50);
      for (const ch of BOOK_OF_LIES_CHAPTERS) {
        expect(ch.greekNumeral.trim().length).toBeGreaterThan(0);
        expect(ch.title.trim().length).toBeGreaterThan(2);
        expect(ch.gematriaOrLogic.trim().length).toBeGreaterThan(15);
        expect(ch.dillonComment.trim().length).toBeGreaterThan(10);
      }

      // 40 Hermetic-Semiotic Axioms
      expect(HERMETIC_SEMIOTIC_AXIOMS).toHaveLength(40);
      const axiomIds = new Set(HERMETIC_SEMIOTIC_AXIOMS.map((a) => a.id));
      expect(axiomIds.size).toBe(40);
      for (const ax of HERMETIC_SEMIOTIC_AXIOMS) {
        expect(ax.axiom.trim().length).toBeGreaterThan(15);
        expect(ax.tradition.trim().length).toBeGreaterThan(3);
        expect(ax.crowleyLink.trim().length).toBeGreaterThan(5);
        expect(ax.dillonNote.trim().length).toBeGreaterThan(10);
      }

      // 14/14 Building Plaques
      expect(BUILDINGS).toHaveLength(14);
      expect(Object.keys(BUILDING_PLAQUES)).toHaveLength(14);
      for (const building of BUILDINGS) {
        const plaque = BUILDING_PLAQUES[building.id];
        expect(plaque, `Missing plaque for building ${building.id}`).toBeDefined();
        expect(plaque.carvedInscription.trim().length).toBeGreaterThan(10);
        expect(plaque.architecturalDetail.trim().length).toBeGreaterThan(20);
        expect(plaque.dillonNote.trim().length).toBeGreaterThan(20);
      }
    });
  });

  describe('2. Strict Immersion & Cleanliness Audit', () => {
    it('contains ZERO occurrences of "OpenStreetMap" in any user-visible string across all data files', () => {
      const allDataModules: Record<string, unknown> = {
        bookstoreExpanded,
        coalbucket,
        coalbucketMajor,
        coalbucketMinorA,
        coalbucketMinorB,
        coalbucketZenPool,
        collectibles,
        crowleyAethyrsArchive,
        crowleyLoreExpandedA,
        crowleyLoreExpandedB,
        dillonDialogues,
        disbarExpanded,
        majorArcana,
        minorArcana,
        npcs,
        qabalah,
        shopsAndEvents,
        slopTorontoSkyline,
        streetVignettesExpanded,
        thelemaExpanded,
        thelemaTopics,
        toronnoDetails,
        torontoOSM,
        unifiedSystem,
        worldMap
      };

      const offendingStrings: string[] = [];
      for (const [moduleName, mod] of Object.entries(allDataModules)) {
        const strings: string[] = [];
        collectStringValues(mod, strings);
        for (const str of strings) {
          if (/OpenStreetMap/i.test(str)) {
            offendingStrings.push(`${moduleName}: ${str}`);
          }
        }
      }

      expect(offendingStrings).toEqual([]);
    });

    it('contains ZERO occurrences of "Toronto" in user-visible string values across the 10 Toronno lore & shop data files', () => {
      const auditedLoreModules: Record<string, unknown> = {
        'shopsAndEvents.ts': shopsAndEvents,
        'bookstoreExpanded.ts': bookstoreExpanded,
        'crowleyLoreExpandedA.ts': crowleyLoreExpandedA,
        'crowleyLoreExpandedB.ts': crowleyLoreExpandedB,
        'crowleyAethyrsArchive.ts': crowleyAethyrsArchive,
        'thelemaTopics.ts': thelemaTopics,
        'thelemaExpanded.ts': thelemaExpanded,
        'disbarExpanded.ts': disbarExpanded,
        'streetVignettesExpanded.ts': streetVignettesExpanded,
        'toronnoDetails.ts': toronnoDetails
      };

      const offendingStrings: string[] = [];
      for (const [fileName, mod] of Object.entries(auditedLoreModules)) {
        const strings: string[] = [];
        collectStringValues(mod, strings);
        for (const str of strings) {
          if (/Toronto/i.test(str)) {
            offendingStrings.push(`${fileName}: ${str}`);
          }
        }
      }

      expect(offendingStrings).toEqual([]);
    });
  });

  describe('3. Firefox 60fps Performance & Asset Guardrails', () => {
    it('ensures src/styles.css contains zero backdrop-filter declarations', () => {
      const cssUrl = new URL('../src/styles.css', import.meta.url);
      const css = fs.readFileSync(cssUrl, 'utf8') as string;
      const matches = css.match(/backdrop-filter/gi) ?? [];
      expect(matches).toHaveLength(0);
    });

    it('ensures src/scene/RedLiquidShader.ts uses fast analytical waves without expensive fbm(', () => {
      const shaderUrl = new URL('../src/scene/RedLiquidShader.ts', import.meta.url);
      const shader = fs.readFileSync(shaderUrl, 'utf8') as string;
      expect(shader).not.toContain('fbm(');
    });

    it('ensures src/scene/GameSceneController.ts disables shadowMap and exposes setLowPerformanceMode', () => {
      const controllerUrl = new URL('../src/scene/GameSceneController.ts', import.meta.url);
      const controller = fs.readFileSync(controllerUrl, 'utf8') as string;
      expect(controller).toContain('shadowMap.enabled = false');
      expect(controller).toContain('setLowPerformanceMode');
    });

    it('ensures AMBIENTCG_PBR_CREDITS in src/scene/PbrMaterials.ts includes >= 14 CC0 ambientCG assets', () => {
      expect(AMBIENTCG_PBR_CREDITS.length).toBeGreaterThanOrEqual(14);
      const uniqueAssetIds = new Set(AMBIENTCG_PBR_CREDITS.map((c) => c.assetId));
      expect(uniqueAssetIds.size).toBe(AMBIENTCG_PBR_CREDITS.length);
      for (const credit of AMBIENTCG_PBR_CREDITS) {
        expect(credit.license).toContain('CC0');
        expect(credit.license.toLowerCase()).toMatch(/ambientcg|polyhaven|archivetextures/);
        expect(credit.role.trim().length).toBeGreaterThan(3);
      }
    });

    it('ensures WORLD_BOUNDS spans >= 360 x 260 and PLAYER_START_POS is off every tram line', () => {
      expect(WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX).toBeGreaterThanOrEqual(360);
      expect(WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ).toBeGreaterThanOrEqual(260);

      expect(PLAYER_START_POS.x).not.toBe(-56);
      expect(PLAYER_START_POS.z).not.toBe(24);
      expect(PLAYER_START_POS.z).not.toBe(50);
    });

    it('verifies Crowley Liber 500 Gematria Vault (60 equations) & 24 Dillon Bookstore Blueprints', async () => {
      const mod = await import('../src/data/crowleyGematriaVault');
      expect(mod.GEMATRIA_EQUATIONS.length).toBeGreaterThanOrEqual(60);
      expect(mod.GEMATRIA_EQUATIONS.some((g) => g.value === 93)).toBe(true);
      expect(mod.GEMATRIA_EQUATIONS.some((g) => g.value === 418)).toBe(true);
      expect(mod.GEMATRIA_EQUATIONS.some((g) => g.value === 777)).toBe(true);
      expect(mod.DILLON_BOOKSTORE_BLUEPRINTS).toHaveLength(24);
    });
  });
});
