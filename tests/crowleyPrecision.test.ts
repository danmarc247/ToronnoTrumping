import { describe, expect, it } from 'vitest';

import * as bookstoreExpanded from '../src/data/bookstoreExpanded';
import * as coalbucketMajor from '../src/data/coalbucketMajor';
import * as coalbucketMinorA from '../src/data/coalbucketMinorA';
import * as coalbucketMinorB from '../src/data/coalbucketMinorB';
import * as coalbucketZenPool from '../src/data/coalbucketZenPool';
import * as collectibles from '../src/data/collectibles';
import * as crowleyAethyrsArchive from '../src/data/crowleyAethyrsArchive';
import * as crowleyGematriaVault from '../src/data/crowleyGematriaVault';
import * as crowleyHypnotistLoop from '../src/data/crowleyHypnotistLoop';
import * as crowleyLoreExpandedA from '../src/data/crowleyLoreExpandedA';
import * as crowleyLoreExpandedB from '../src/data/crowleyLoreExpandedB';
import * as crowleyScholarlyArchive from '../src/data/crowleyScholarlyArchive';
import * as dillonDialogues from '../src/data/dillonDialogues';
import * as disbarExpanded from '../src/data/disbarExpanded';
import * as extraWanderers from '../src/data/extraWanderers';
import * as immaculateLady from '../src/data/immaculateLady';
import * as egyptianMythology from '../src/data/egyptianMythology';
import * as indoorResidents from '../src/data/indoorResidents';
import * as majorArcana from '../src/data/majorArcana';
import * as minorArcana from '../src/data/minorArcana';
import * as npcs from '../src/data/npcs';
import * as qabalah from '../src/data/qabalah';
import * as shopsAndEvents from '../src/data/shopsAndEvents';
import * as streetVignettesExpanded from '../src/data/streetVignettesExpanded';
import * as thelemaExpanded from '../src/data/thelemaExpanded';
import * as thelemapediaIndex from '../src/data/thelemapediaIndex';
import * as thelemaTopics from '../src/data/thelemaTopics';
import * as thelemaVariants from '../src/data/thelemaVariants';
import * as toronnoDetails from '../src/data/toronnoDetails';
import * as unifiedSystem from '../src/data/unifiedSystem';
import * as worldMap from '../src/data/worldMap';
import type { QabalisticWorld, SephirahId, TarotCard, TarotSuit } from '../src/types/game';
import { renderTarotCardSVG, renderTreeOfLifeSVG } from '../src/ui/tarotRenderer';

const { MAJOR_ARCANA } = majorArcana;
const { MINOR_ARCANA } = minorArcana;
const { SEPHIROTH, QABALISTIC_WORLDS, GEOMANTIC_FIGURES } = qabalah;
const { UNIFIED_SYSTEM_NODES, UNIFIED_SYSTEM_MANIFESTO } = unifiedSystem;
const { CROWLEY_THIRTY_AETHYRS, BOOK_OF_LIES_CHAPTERS, HERMETIC_SEMIOTIC_AXIOMS } =
  crowleyAethyrsArchive;
const { GEMATRIA_EQUATIONS, DILLON_BOOKSTORE_BLUEPRINTS } = crowleyGematriaVault;
const { EXTRA_NPC_DIALOGUES_A, CROWLEY_CORRESPONDENCE_COMPENDIUM } = crowleyLoreExpandedA;
const { EXTRA_NPC_DIALOGUES_B, EXTRA_COALBUCKET_ZEN_POOL } = crowleyLoreExpandedB;
const { IMMACULATE_LADY_DEVOTIONS, IMMACULATE_LADY_WALKING_THOUGHTS, IMMACULATE_LADY_COALBUCKET_MOMENTS } =
  immaculateLady;
const { EGYPTIAN_CAT_WHISPERS, EGYPTIAN_MOUSE_WHISPERS, EGYPTIAN_MYTH_FRAGMENTS } = egyptianMythology;
const { EXTRA_WANDERERS } = extraWanderers;
const { THELEMA_OVERTALK_VARIANTS } = thelemaVariants;
const { CROWLEY_HYPNOTIST_QUESTIONS, CROWLEY_HYPNOTIST_THOUGHTS, getNextCrowleyHypnotistThought } =
  crowleyHypnotistLoop;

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

function sortedPair(pair: [SephirahId, SephirahId]): [number, number] {
  return [...pair].sort((a, b) => a - b) as [number, number];
}

describe('Crowley, Thelema, Liber 777, Liber AL, Liber 418 & Liber 500 Scholarly Precision Audit', () => {
  describe('1. All 22 Major Arcana (MAJOR_ARCANA — Book of Thoth & Liber AL I:57)', () => {
    it('contains exactly 22 Major Arcana ordered 1..22 from XXI Universe down to I Magus (citadel) and 0 Fool', () => {
      expect(MAJOR_ARCANA).toHaveLength(22);

      const seenIds = new Set<string>();
      const seenNumbers = new Set<number>();
      const seenOrders = new Set<number>();

      for (const card of MAJOR_ARCANA) {
        expect(card.kind).toBe('major');
        expect(card.suit).toBe('major');
        expect(seenIds.has(card.id)).toBe(false);
        expect(seenNumbers.has(card.number)).toBe(false);
        expect(card.mainOrder).toBeDefined();
        expect(seenOrders.has(card.mainOrder!)).toBe(false);

        seenIds.add(card.id);
        seenNumbers.add(card.number);
        seenOrders.add(card.mainOrder!);
      }

      expect(seenNumbers.size).toBe(22);
      for (let n = 0; n <= 21; n++) {
        expect(seenNumbers.has(n)).toBe(true);
      }
      for (let order = 1; order <= 22; order++) {
        expect(seenOrders.has(order)).toBe(true);
      }

      const universe = MAJOR_ARCANA.find((c) => c.id === 'major_21');
      const magus = MAJOR_ARCANA.find((c) => c.id === 'major_1');
      const fool = MAJOR_ARCANA.find((c) => c.id === 'major_0');

      expect(universe?.mainOrder).toBe(1);
      expect(universe?.romanOrRank).toBe('XXI');
      expect(universe?.title).toBe('The Universe');

      expect(magus?.mainOrder).toBe(21);
      expect(magus?.romanOrRank).toBe('I');
      expect(magus?.title).toBe('The Magus');
      expect(magus?.quest.locationId).toBe('citadel');

      expect(fool?.mainOrder).toBe(22);
      expect(fool?.romanOrRank).toBe('0');
      expect(fool?.title).toBe('The Fool');

      for (let order = 1; order <= 21; order++) {
        const expectedAtu = 22 - order;
        const card = MAJOR_ARCANA.find((c) => c.mainOrder === order);
        expect(card?.number).toBe(expectedAtu);
      }
    });

    it('uses exact Book of Thoth titles for all 22 Atu (never RWS substitutes)', () => {
      const expectedTitles: Record<string, string> = {
        major_0: 'The Fool',
        major_1: 'The Magus',
        major_2: 'The Priestess',
        major_3: 'The Empress',
        major_4: 'The Emperor',
        major_5: 'The Hierophant',
        major_6: 'The Lovers',
        major_7: 'The Chariot',
        major_8: 'Adjustment',
        major_9: 'The Hermit',
        major_10: 'Fortune',
        major_11: 'Lust',
        major_12: 'The Hanged Man',
        major_13: 'Death',
        major_14: 'Art',
        major_15: 'The Devil',
        major_16: 'The Tower',
        major_17: 'The Star',
        major_18: 'The Moon',
        major_19: 'The Sun',
        major_20: 'The Aeon',
        major_21: 'The Universe'
      };

      for (const [id, title] of Object.entries(expectedTitles)) {
        const card = MAJOR_ARCANA.find((c) => c.id === id);
        expect(card, `Missing ${id}`).toBeDefined();
        expect(card?.title).toBe(title);
      }

      const allTitles = MAJOR_ARCANA.map((c) => c.title);
      for (const forbidden of [
        'The High Priestess',
        'Justice',
        'Strength',
        'Temperance',
        'Judgement',
        'The World'
      ]) {
        expect(allTitles).not.toContain(forbidden);
      }
    });

    it('enforces the Liber AL I:57 Tzaddi/Heh attribution swap on Atu IV The Emperor and Atu XVII The Star', () => {
      const emperor = MAJOR_ARCANA.find((c) => c.id === 'major_4');
      expect(emperor).toBeDefined();
      expect(emperor?.title).toBe('The Emperor');
      expect(emperor?.pathNumber).toBe(15);
      expect(emperor?.hebrewLetter).toContain('צ');
      expect(sortedPair(emperor!.sephirothLink!)).toEqual([2, 6]);
      expect(emperor?.astrology).toContain('Aries');
      expect(emperor?.egyptianCorrespondence).toContain('Lamb and Flag');
      expect(emperor?.egyptianCorrespondence).not.toMatch(/\bthe Bee\b/i);

      const star = MAJOR_ARCANA.find((c) => c.id === 'major_17');
      expect(star).toBeDefined();
      expect(star?.title).toBe('The Star');
      expect(star?.pathNumber).toBe(28);
      expect(star?.hebrewLetter).toContain('ה');
      expect(sortedPair(star!.sephirothLink!)).toEqual([7, 9]);
      expect(star?.astrology).toContain('Aquarius');
    });

    it('maps every Tree of Life Path 11..32 exactly once to its textbook Liber 777 + AL I:57 Sephiroth endpoints, letter, and astrology', () => {
      const expectedPaths: Array<{
        path: number;
        cardId: string;
        letter: string;
        letterName: string;
        letterValue: number;
        astrology: string;
        endpoints: [number, number];
      }> = [
        { path: 11, cardId: 'major_0', letter: 'א', letterName: 'Aleph', letterValue: 1, astrology: 'Air', endpoints: [1, 2] },
        { path: 12, cardId: 'major_1', letter: 'ב', letterName: 'Beth', letterValue: 2, astrology: 'Mercury', endpoints: [1, 3] },
        { path: 13, cardId: 'major_2', letter: 'ג', letterName: 'Gimel', letterValue: 3, astrology: 'Luna', endpoints: [1, 6] },
        { path: 14, cardId: 'major_3', letter: 'ד', letterName: 'Daleth', letterValue: 4, astrology: 'Venus', endpoints: [2, 3] },
        { path: 15, cardId: 'major_4', letter: 'צ', letterName: 'Tzaddi', letterValue: 90, astrology: 'Aries', endpoints: [2, 6] },
        { path: 16, cardId: 'major_5', letter: 'ו', letterName: 'Vau', letterValue: 6, astrology: 'Taurus', endpoints: [2, 4] },
        { path: 17, cardId: 'major_6', letter: 'ז', letterName: 'Zayin', letterValue: 7, astrology: 'Gemini', endpoints: [3, 6] },
        { path: 18, cardId: 'major_7', letter: 'ח', letterName: 'Cheth', letterValue: 8, astrology: 'Cancer', endpoints: [3, 5] },
        { path: 19, cardId: 'major_11', letter: 'ט', letterName: 'Teth', letterValue: 9, astrology: 'Leo', endpoints: [4, 5] },
        { path: 20, cardId: 'major_9', letter: 'י', letterName: 'Yod', letterValue: 10, astrology: 'Virgo', endpoints: [4, 6] },
        { path: 21, cardId: 'major_10', letter: 'כ', letterName: 'Kaph', letterValue: 20, astrology: 'Jupiter', endpoints: [4, 7] },
        { path: 22, cardId: 'major_8', letter: 'ל', letterName: 'Lamed', letterValue: 30, astrology: 'Libra', endpoints: [5, 6] },
        { path: 23, cardId: 'major_12', letter: 'מ', letterName: 'Mem', letterValue: 40, astrology: 'Water', endpoints: [5, 8] },
        { path: 24, cardId: 'major_13', letter: 'נ', letterName: 'Nun', letterValue: 50, astrology: 'Scorpio', endpoints: [6, 7] },
        { path: 25, cardId: 'major_14', letter: 'ס', letterName: 'Samekh', letterValue: 60, astrology: 'Sagittarius', endpoints: [6, 9] },
        { path: 26, cardId: 'major_15', letter: 'ע', letterName: 'Ayin', letterValue: 70, astrology: 'Capricorn', endpoints: [6, 8] },
        { path: 27, cardId: 'major_16', letter: 'פ', letterName: 'Peh', letterValue: 80, astrology: 'Mars', endpoints: [7, 8] },
        { path: 28, cardId: 'major_17', letter: 'ה', letterName: 'Heh', letterValue: 5, astrology: 'Aquarius', endpoints: [7, 9] },
        { path: 29, cardId: 'major_18', letter: 'ק', letterName: 'Qoph', letterValue: 100, astrology: 'Pisces', endpoints: [7, 10] },
        { path: 30, cardId: 'major_19', letter: 'ר', letterName: 'Resh', letterValue: 200, astrology: 'Sol', endpoints: [8, 9] },
        { path: 31, cardId: 'major_20', letter: 'ש', letterName: 'Shin', letterValue: 300, astrology: 'Fire / Spirit', endpoints: [8, 10] },
        { path: 32, cardId: 'major_21', letter: 'ת', letterName: 'Tau', letterValue: 400, astrology: 'Saturn / Earth', endpoints: [9, 10] }
      ];

      const hebrewValues: Record<string, number> = {
        א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9, י: 10,
        כ: 20, ל: 30, מ: 40, נ: 50, ס: 60, ע: 70, פ: 80, צ: 90, ק: 100,
        ר: 200, ש: 300, ת: 400
      };

      const seenPaths = new Set<number>();
      for (const card of MAJOR_ARCANA) {
        expect(card.pathNumber).toBeGreaterThanOrEqual(11);
        expect(card.pathNumber).toBeLessThanOrEqual(32);
        expect(seenPaths.has(card.pathNumber!)).toBe(false);
        seenPaths.add(card.pathNumber!);
      }
      expect(seenPaths.size).toBe(22);

      for (const spec of expectedPaths) {
        const matches = MAJOR_ARCANA.filter((c) => c.pathNumber === spec.path);
        expect(matches, `Expected exactly 1 card on path ${spec.path}`).toHaveLength(1);
        const card = matches[0];
        expect(card.id).toBe(spec.cardId);
        expect(card.hebrewLetter).toContain(spec.letter);
        expect(card.hebrewLetter).toContain(spec.letterName);
        expect(hebrewValues[spec.letter]).toBe(spec.letterValue);
        expect(card.astrology).toBe(spec.astrology);
        expect(card.sephirothLink).toBeDefined();
        expect(sortedPair(card.sephirothLink!)).toEqual(spec.endpoints);
      }
    });

    it('verifies exact scriptural citations on Hierophant (II:5, not II:35) and Magus (Liber B vel Magi sub figurâ I, verse 1, not verse 0)', () => {
      const hierophant = MAJOR_ARCANA.find((c) => c.id === 'major_5');
      expect(hierophant).toBeDefined();
      expect(hierophant?.crowleyQuote.source).toContain('II:5');
      expect(hierophant?.crowleyQuote.source).not.toContain('II:35');

      const magus = MAJOR_ARCANA.find((c) => c.id === 'major_1');
      expect(magus).toBeDefined();
      expect(magus?.crowleyQuote.source).toContain('Liber B vel Magi (sub figurâ I), verse 1');
      expect(magus?.crowleyQuote.source).not.toMatch(/verse 0\b/);
    });
  });

  describe('2. All 56 Minor Arcana (MINOR_ARCANA — Thoth Nomenclature, Pips, Decans & Four Worlds)', () => {
    it('contains exactly 56 cards across Wands, Cups, Swords, and Disks with Knight/Queen/Prince/Princess (never King/Page/Pentacles)', () => {
      expect(MINOR_ARCANA).toHaveLength(56);

      const suits: Array<Exclude<TarotSuit, 'major'>> = ['wands', 'cups', 'swords', 'disks'];
      for (const suit of suits) {
        const cards = MINOR_ARCANA.filter((c) => c.suit === suit);
        expect(cards, `Expected 14 cards for ${suit}`).toHaveLength(14);

        const numbers = new Set(cards.map((c) => c.number));
        expect(numbers.size).toBe(14);
        for (let n = 1; n <= 14; n++) {
          expect(numbers.has(n)).toBe(true);
        }

        const expectedRanks: Record<number, string> = {
          1: 'Ace',
          11: 'Knight',
          12: 'Queen',
          13: 'Prince',
          14: 'Princess'
        };
        for (const [numStr, rank] of Object.entries(expectedRanks)) {
          const card = cards.find((c) => c.number === Number(numStr));
          expect(card?.romanOrRank).toBe(rank);
        }
      }

      for (const card of MINOR_ARCANA) {
        expect(card.kind).toBe('minor');
        expect(card.suit).not.toMatch(/pentacle/i);
        expect(card.title).not.toMatch(/\b(King|Page|Pentacles?)\b/i);
        expect(card.romanOrRank).not.toMatch(/\b(King|Page)\b/i);
        expect(card.subtitle).not.toMatch(/\b(King|Page|Pentacles?)\b/i);
      }
    });

    it('verifies exact Book of Thoth titles and Chaldean decan planetary rulers + zodiac signs for ALL 36 pip cards', () => {
      const pipSpecs: Array<{
        id: string;
        suit: Exclude<TarotSuit, 'major'>;
        number: number;
        subtitle: string;
        planet: string;
        sign: string;
        decan: string;
      }> = [
        // WANDS (Aries, Leo, Sagittarius)
        { id: 'wands_2', suit: 'wands', number: 2, subtitle: 'Dominion', planet: 'Mars', sign: 'Aries', decan: '1st Decan' },
        { id: 'wands_3', suit: 'wands', number: 3, subtitle: 'Virtue', planet: 'Sun', sign: 'Aries', decan: '2nd Decan' },
        { id: 'wands_4', suit: 'wands', number: 4, subtitle: 'Completion', planet: 'Venus', sign: 'Aries', decan: '3rd Decan' },
        { id: 'wands_5', suit: 'wands', number: 5, subtitle: 'Strife', planet: 'Saturn', sign: 'Leo', decan: '1st Decan' },
        { id: 'wands_6', suit: 'wands', number: 6, subtitle: 'Victory', planet: 'Jupiter', sign: 'Leo', decan: '2nd Decan' },
        { id: 'wands_7', suit: 'wands', number: 7, subtitle: 'Valour', planet: 'Mars', sign: 'Leo', decan: '3rd Decan' },
        { id: 'wands_8', suit: 'wands', number: 8, subtitle: 'Swiftness', planet: 'Mercury', sign: 'Sagittarius', decan: '1st Decan' },
        { id: 'wands_9', suit: 'wands', number: 9, subtitle: 'Strength', planet: 'Moon', sign: 'Sagittarius', decan: '2nd Decan' },
        { id: 'wands_10', suit: 'wands', number: 10, subtitle: 'Oppression', planet: 'Saturn', sign: 'Sagittarius', decan: '3rd Decan' },

        // CUPS (Cancer, Scorpio, Pisces)
        { id: 'cups_2', suit: 'cups', number: 2, subtitle: 'Love', planet: 'Venus', sign: 'Cancer', decan: '1st Decan' },
        { id: 'cups_3', suit: 'cups', number: 3, subtitle: 'Abundance', planet: 'Mercury', sign: 'Cancer', decan: '2nd Decan' },
        { id: 'cups_4', suit: 'cups', number: 4, subtitle: 'Luxury', planet: 'Moon', sign: 'Cancer', decan: '3rd Decan' },
        { id: 'cups_5', suit: 'cups', number: 5, subtitle: 'Disappointment', planet: 'Mars', sign: 'Scorpio', decan: '1st Decan' },
        { id: 'cups_6', suit: 'cups', number: 6, subtitle: 'Pleasure', planet: 'Sun', sign: 'Scorpio', decan: '2nd Decan' },
        { id: 'cups_7', suit: 'cups', number: 7, subtitle: 'Debauch', planet: 'Venus', sign: 'Scorpio', decan: '3rd Decan' },
        { id: 'cups_8', suit: 'cups', number: 8, subtitle: 'Indolence', planet: 'Saturn', sign: 'Pisces', decan: '1st Decan' },
        { id: 'cups_9', suit: 'cups', number: 9, subtitle: 'Happiness', planet: 'Jupiter', sign: 'Pisces', decan: '2nd Decan' },
        { id: 'cups_10', suit: 'cups', number: 10, subtitle: 'Satiety', planet: 'Mars', sign: 'Pisces', decan: '3rd Decan' },

        // SWORDS (Libra, Aquarius, Gemini)
        { id: 'swords_2', suit: 'swords', number: 2, subtitle: 'Peace', planet: 'Moon', sign: 'Libra', decan: '1st Decan' },
        { id: 'swords_3', suit: 'swords', number: 3, subtitle: 'Sorrow', planet: 'Saturn', sign: 'Libra', decan: '2nd Decan' },
        { id: 'swords_4', suit: 'swords', number: 4, subtitle: 'Truce', planet: 'Jupiter', sign: 'Libra', decan: '3rd Decan' },
        { id: 'swords_5', suit: 'swords', number: 5, subtitle: 'Defeat', planet: 'Venus', sign: 'Aquarius', decan: '1st Decan' },
        { id: 'swords_6', suit: 'swords', number: 6, subtitle: 'Science', planet: 'Mercury', sign: 'Aquarius', decan: '2nd Decan' },
        { id: 'swords_7', suit: 'swords', number: 7, subtitle: 'Futility', planet: 'Moon', sign: 'Aquarius', decan: '3rd Decan' },
        { id: 'swords_8', suit: 'swords', number: 8, subtitle: 'Interference', planet: 'Jupiter', sign: 'Gemini', decan: '1st Decan' },
        { id: 'swords_9', suit: 'swords', number: 9, subtitle: 'Cruelty', planet: 'Mars', sign: 'Gemini', decan: '2nd Decan' },
        { id: 'swords_10', suit: 'swords', number: 10, subtitle: 'Ruin', planet: 'Sun', sign: 'Gemini', decan: '3rd Decan' },

        // DISKS (Capricorn, Taurus, Virgo)
        { id: 'disks_2', suit: 'disks', number: 2, subtitle: 'Change', planet: 'Jupiter', sign: 'Capricorn', decan: '1st Decan' },
        { id: 'disks_3', suit: 'disks', number: 3, subtitle: 'Works', planet: 'Mars', sign: 'Capricorn', decan: '2nd Decan' },
        { id: 'disks_4', suit: 'disks', number: 4, subtitle: 'Power', planet: 'Sun', sign: 'Capricorn', decan: '3rd Decan' },
        { id: 'disks_5', suit: 'disks', number: 5, subtitle: 'Worry', planet: 'Mercury', sign: 'Taurus', decan: '1st Decan' },
        { id: 'disks_6', suit: 'disks', number: 6, subtitle: 'Success', planet: 'Moon', sign: 'Taurus', decan: '2nd Decan' },
        { id: 'disks_7', suit: 'disks', number: 7, subtitle: 'Failure', planet: 'Saturn', sign: 'Taurus', decan: '3rd Decan' },
        { id: 'disks_8', suit: 'disks', number: 8, subtitle: 'Prudence', planet: 'Sun', sign: 'Virgo', decan: '1st Decan' },
        { id: 'disks_9', suit: 'disks', number: 9, subtitle: 'Gain', planet: 'Venus', sign: 'Virgo', decan: '2nd Decan' },
        { id: 'disks_10', suit: 'disks', number: 10, subtitle: 'Wealth', planet: 'Mercury', sign: 'Virgo', decan: '3rd Decan' }
      ];

      expect(pipSpecs).toHaveLength(36);

      for (const spec of pipSpecs) {
        const card = MINOR_ARCANA.find((c) => c.id === spec.id);
        expect(card, `Missing pip card ${spec.id}`).toBeDefined();
        expect(card?.suit).toBe(spec.suit);
        expect(card?.number).toBe(spec.number);
        expect(card?.sephirah).toBe(spec.number);
        expect(card?.subtitle).toBe(spec.subtitle);
        expect(card?.astrology).toContain(`${spec.planet} in ${spec.sign}`);
        expect(card?.astrology).toContain(spec.decan);
      }
    });

    it('guards swords_6 (no false Mercury exaltation in Aquarius) and disks_8 (geomantic Populus, not Populus tree)', () => {
      const swords6 = MINOR_ARCANA.find((c) => c.id === 'swords_6');
      expect(swords6).toBeDefined();
      const s6Strings: string[] = [];
      collectStringValues(swords6, s6Strings);
      expect(s6Strings.join(' ')).not.toMatch(/exalt(ed|ation)\s+in\s+Aquarius/i);

      const disks8 = MINOR_ARCANA.find((c) => c.id === 'disks_8');
      expect(disks8).toBeDefined();
      const d8Strings: string[] = [];
      collectStringValues(disks8, d8Strings);
      const d8Text = d8Strings.join(' ');
      expect(d8Text).toContain('Populus');
      expect(d8Text).not.toMatch(/Populus\s+tree/i);
    });

    it('verifies all 4 Aces (Kether Roots) and all 16 Court Cards (Knight/Queen/Prince/Princess ranks, Sephiroth, Worlds, and exact zodiacal spans)', () => {
      const aceSpecs: Array<{
        id: string;
        suit: Exclude<TarotSuit, 'major'>;
        element: string;
        world: QabalisticWorld;
        title: string;
      }> = [
        { id: 'wands_1', suit: 'wands', element: 'Fire', world: 'atziluth', title: 'Ace of Wands' },
        { id: 'cups_1', suit: 'cups', element: 'Water', world: 'briah', title: 'Ace of Cups' },
        { id: 'swords_1', suit: 'swords', element: 'Air', world: 'yetzirah', title: 'Ace of Swords' },
        { id: 'disks_1', suit: 'disks', element: 'Earth', world: 'assiah', title: 'Ace of Disks' }
      ];

      for (const spec of aceSpecs) {
        const card = MINOR_ARCANA.find((c) => c.id === spec.id);
        expect(card, `Missing Ace ${spec.id}`).toBeDefined();
        expect(card?.number).toBe(1);
        expect(card?.romanOrRank).toBe('Ace');
        expect(card?.title).toBe(spec.title);
        expect(card?.subtitle).toBe(`Root of the Powers of ${spec.element}`);
        expect(card?.sephirah).toBe(1);
        expect(card?.world).toBe(spec.world);
        expect(card?.astrology).toContain(`Root of ${spec.element}`);
      }

      const courtSpecs: Array<{
        id: string;
        suit: Exclude<TarotSuit, 'major'>;
        number: number;
        rank: string;
        sephirah: SephirahId;
        world: QabalisticWorld;
        subtitle: string;
        astrologyNeedle: string;
      }> = [
        // WANDS (Fire)
        { id: 'wands_knight', suit: 'wands', number: 11, rank: 'Knight', sephirah: 2, world: 'atziluth', subtitle: 'Fire of Fire', astrologyNeedle: '21° Scorpio to 20° Sagittarius' },
        { id: 'wands_queen', suit: 'wands', number: 12, rank: 'Queen', sephirah: 3, world: 'briah', subtitle: 'Water of Fire', astrologyNeedle: '21° Pisces to 20° Aries' },
        { id: 'wands_prince', suit: 'wands', number: 13, rank: 'Prince', sephirah: 6, world: 'yetzirah', subtitle: 'Air of Fire', astrologyNeedle: '21° Cancer to 20° Leo' },
        { id: 'wands_princess', suit: 'wands', number: 14, rank: 'Princess', sephirah: 10, world: 'assiah', subtitle: 'Earth of Fire', astrologyNeedle: 'Throne of the Ace of Wands' },
        // CUPS (Water)
        { id: 'cups_knight', suit: 'cups', number: 11, rank: 'Knight', sephirah: 2, world: 'atziluth', subtitle: 'Fire of Water', astrologyNeedle: '21° Aquarius to 20° Pisces' },
        { id: 'cups_queen', suit: 'cups', number: 12, rank: 'Queen', sephirah: 3, world: 'briah', subtitle: 'Water of Water', astrologyNeedle: '21° Gemini to 20° Cancer' },
        { id: 'cups_prince', suit: 'cups', number: 13, rank: 'Prince', sephirah: 6, world: 'yetzirah', subtitle: 'Air of Water', astrologyNeedle: '21° Libra to 20° Scorpio' },
        { id: 'cups_princess', suit: 'cups', number: 14, rank: 'Princess', sephirah: 10, world: 'assiah', subtitle: 'Earth of Water', astrologyNeedle: 'Throne of the Ace of Cups' },
        // SWORDS (Air)
        { id: 'swords_knight', suit: 'swords', number: 11, rank: 'Knight', sephirah: 2, world: 'atziluth', subtitle: 'Fire of Air', astrologyNeedle: '21° Taurus to 20° Gemini' },
        { id: 'swords_queen', suit: 'swords', number: 12, rank: 'Queen', sephirah: 3, world: 'briah', subtitle: 'Water of Air', astrologyNeedle: '21° Virgo to 20° Libra' },
        { id: 'swords_prince', suit: 'swords', number: 13, rank: 'Prince', sephirah: 6, world: 'yetzirah', subtitle: 'Air of Air', astrologyNeedle: '21° Capricorn to 20° Aquarius' },
        { id: 'swords_princess', suit: 'swords', number: 14, rank: 'Princess', sephirah: 10, world: 'assiah', subtitle: 'Earth of Air', astrologyNeedle: 'Throne of the Ace of Swords' },
        // DISKS (Earth)
        { id: 'disks_knight', suit: 'disks', number: 11, rank: 'Knight', sephirah: 2, world: 'atziluth', subtitle: 'Fire of Earth', astrologyNeedle: '21° Leo to 20° Virgo' },
        { id: 'disks_queen', suit: 'disks', number: 12, rank: 'Queen', sephirah: 3, world: 'briah', subtitle: 'Water of Earth', astrologyNeedle: '21° Sagittarius to 20° Capricorn' },
        { id: 'disks_prince', suit: 'disks', number: 13, rank: 'Prince', sephirah: 6, world: 'yetzirah', subtitle: 'Air of Earth', astrologyNeedle: '21° Aries to 20° Taurus' },
        { id: 'disks_princess', suit: 'disks', number: 14, rank: 'Princess', sephirah: 10, world: 'assiah', subtitle: 'Earth of Earth', astrologyNeedle: 'Throne of the Ace of Disks' }
      ];

      expect(courtSpecs).toHaveLength(16);
      for (const spec of courtSpecs) {
        const card = MINOR_ARCANA.find((c) => c.id === spec.id);
        expect(card, `Missing court card ${spec.id}`).toBeDefined();
        expect(card?.suit).toBe(spec.suit);
        expect(card?.number).toBe(spec.number);
        expect(card?.romanOrRank).toBe(spec.rank);
        expect(card?.sephirah).toBe(spec.sephirah);
        expect(card?.world).toBe(spec.world);
        expect(card?.subtitle).toBe(spec.subtitle);
        expect(card?.astrology).toContain(spec.astrologyNeedle);
        if (spec.number === 14) {
          expect(card?.astrology).toContain('Quadrant');
        }
      }

      const suitWorld: Record<Exclude<TarotSuit, 'major'>, QabalisticWorld> = {
        wands: 'atziluth',
        cups: 'briah',
        swords: 'yetzirah',
        disks: 'assiah'
      };

      expect(QABALISTIC_WORLDS.atziluth.suit).toBe('Wands');
      expect(QABALISTIC_WORLDS.briah.suit).toBe('Cups');
      expect(QABALISTIC_WORLDS.yetzirah.suit).toBe('Swords');
      expect(QABALISTIC_WORLDS.assiah.suit).toBe('Disks');

      const courtWorld: Record<number, QabalisticWorld> = {
        11: 'atziluth',
        12: 'briah',
        13: 'yetzirah',
        14: 'assiah'
      };

      for (const card of MINOR_ARCANA) {
        if (card.number <= 10) {
          expect(card.world).toBe(suitWorld[card.suit as Exclude<TarotSuit, 'major'>]);
        } else {
          expect(card.world).toBe(courtWorld[card.number]);
        }
      }

      expect(GEOMANTIC_FIGURES).toHaveLength(16);
      const uniqueRows = new Set(GEOMANTIC_FIGURES.map((g) => g.rows.join(',')));
      expect(uniqueRows.size).toBe(16);
      const puella = GEOMANTIC_FIGURES.find((g) => g.name === 'Puella');
      expect(puella?.element).toBe('Air');

      expect(UNIFIED_SYSTEM_NODES).toHaveLength(11);
      expect(UNIFIED_SYSTEM_MANIFESTO.title.length).toBeGreaterThan(10);
      const binah = UNIFIED_SYSTEM_NODES.find((n) => n.sephirahId === 3);
      const chokmah = UNIFIED_SYSTEM_NODES.find((n) => n.sephirahId === 2);
      const netzach = UNIFIED_SYSTEM_NODES.find((n) => n.sephirahId === 7);
      const malkuth = UNIFIED_SYSTEM_NODES.find((n) => n.sephirahId === 10);
      expect(binah?.tarotAnchor).toContain('Atu I (The Magus');
      expect(chokmah?.tarotAnchor).toContain('Tzaddi');
      expect(netzach?.tarotAnchor).toContain('Heh');
      expect(malkuth?.selfReferenceProof).toContain('Ace of Disks');
    });
  });

  describe('3. 30 Enochian Aethyrs (Liber 418), Book of Lies (Liber 333) & Liber 500 Gematria', () => {
    it('lists all 30 Aethyrs in exact canonical Liber 418 order from 30 TEX down to 1 LIL, with 9 ZIP = 97 and 1 LIL citing Biskra', () => {
      const canonicalOrder = [
        'TEX', 'RII', 'BAG', 'ZAA', 'DES', 'VTI', 'NIA', 'TOR', 'LIN', 'ASP',
        'KHR', 'POP', 'ZEN', 'TAN', 'LEA', 'OXO', 'VTA', 'ZIM', 'LOE', 'ICH',
        'ZAX', 'ZIP', 'ZID', 'DEO', 'MAZ', 'LIT', 'PAZ', 'ZOM', 'ARN', 'LIL'
      ];

      expect(CROWLEY_THIRTY_AETHYRS).toHaveLength(30);
      CROWLEY_THIRTY_AETHYRS.forEach((entry, idx) => {
        expect(entry.number).toBe(30 - idx);
        expect(entry.name).toBe(canonicalOrder[idx]);
      });

      const zip = CROWLEY_THIRTY_AETHYRS.find((a) => a.number === 9 && a.name === 'ZIP');
      expect(zip).toBeDefined();
      expect(zip?.crowleyCore).toContain('97');
      expect(zip?.crowleyCore).toContain('האניאל');

      const lil = CROWLEY_THIRTY_AETHYRS.find((a) => a.number === 1 && a.name === 'LIL');
      expect(lil).toBeDefined();
      expect(lil?.crowleyCore).toContain('Biskra');

      expect(BOOK_OF_LIES_CHAPTERS).toHaveLength(50);
      expect(HERMETIC_SEMIOTIC_AXIOMS).toHaveLength(40);
    });

    it('arithmetically verifies Hebrew & Greek gematria for EVERY entry in GEMATRIA_EQUATIONS and audits Crowley lore compendia', () => {
      expect(GEMATRIA_EQUATIONS.length).toBeGreaterThanOrEqual(60);
      expect(DILLON_BOOKSTORE_BLUEPRINTS).toHaveLength(24);

      const gematriaMap: Record<string, number> = {
        א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9, י: 10,
        כ: 20, ך: 20, ל: 30, מ: 40, ם: 40, נ: 50, ן: 50, ס: 60, ע: 70,
        פ: 80, ף: 80, צ: 90, ץ: 90, ק: 100, ר: 200, ש: 300, ת: 400,
        Α: 1, Β: 2, Γ: 3, Δ: 4, Ε: 5, Ϛ: 6, Ζ: 7, Η: 8, Θ: 9, Ι: 10,
        Κ: 20, Λ: 30, Μ: 40, Ν: 50, Ξ: 60, Ο: 70, Π: 80, Ϙ: 90, Ρ: 100,
        Σ: 200, Τ: 300, Υ: 400, Φ: 500, Χ: 600, Ψ: 700, Ω: 800
      };
      const sumGlyphs = (s: string): number =>
        [...s].reduce((acc, ch) => acc + (gematriaMap[ch] ?? 0), 0);

      for (const entry of GEMATRIA_EQUATIONS) {
        if (entry.value === 0) continue;
        // Split on '=' or '/' to verify each side of the equation sums to entry.value
        const sides = entry.hebrewOrGreek
          .split(/[=/]/)
          .map((s) => s.replace(/["'()\s]/g, ''))
          .filter((s) => /[\u05d0-\u05ea\u0391-\u03a9\u03da\u03d8]/.test(s));
        expect(sides.length, `No Hebrew/Greek sides found for ${entry.value}`).toBeGreaterThan(0);
        for (const side of sides) {
          // Handle "+" expression like "Α + Ω"
          const sum = sumGlyphs(side);
          expect(sum, `Gematria mismatch on "${side}" for value ${entry.value}`).toBe(entry.value);
        }
      }

      const entry418 = GEMATRIA_EQUATIONS.find((g) => g.value === 418);
      expect(entry418).toBeDefined();
      expect(entry418?.hebrewOrGreek).toContain('אבראהאדאברא');
      expect('אבראהאדאברא').toHaveLength(11);
      expect(entry418?.crowleyNote).toContain('III:1');
      expect(entry418?.crowleyNote).toContain('III:75');
      expect(entry418?.crowleyNote).not.toContain('III:47');

      const entry0 = GEMATRIA_EQUATIONS.find((g) => g.value === 0);
      expect(entry0).toBeDefined();
      expect(entry0?.transliteration).toContain('Ain');
      expect(entry0?.crowleyNote).toContain('I:27–28');
      expect(entry0?.crowleyNote).toContain('None, breathed the light, faint & faery, of the stars, and two');

      // Audit crowleyLoreExpandedA & B fixes
      const loreAStrings: string[] = [];
      collectStringValues({ EXTRA_NPC_DIALOGUES_A, CROWLEY_CORRESPONDENCE_COMPENDIUM }, loreAStrings);
      expect(loreAStrings.join(' ')).not.toContain('High Priestess');

      const litEntry = CROWLEY_CORRESPONDENCE_COMPENDIUM.find((c) => c.id === 'cc_058');
      expect(litEntry?.crowleyTeaching).toContain('diamond pylons');
      expect(litEntry?.crowleyTeaching).not.toContain('Sagittarius');

      const divLoveEntry = CROWLEY_CORRESPONDENCE_COMPENDIUM.find((c) => c.id === 'cc_076');
      expect(divLoveEntry?.liberRef).toContain('I:29');

      const dalethB6 = EXTRA_NPC_DIALOGUES_B.npc_daleth?.find((d) => d.id === 'daleth_ex_b6');
      expect(dalethB6?.dillonSpeech).toContain('Two of Cups (Venus in Cancer');
    });
  });

  describe('4. Tree of Life SVG (renderTreeOfLifeSVG) & Ten of Disks SVG', () => {
    it('renders all 10 Sephiroth and all 22 Paths without clipping full Hebrew strings in card badges', () => {
      const allCardIds = new Set([
        ...MAJOR_ARCANA.map((c) => c.id),
        ...MINOR_ARCANA.map((c) => c.id)
      ]);
      const treeSvg = renderTreeOfLifeSVG(allCardIds, 'major_4');

      expect(treeSvg).toContain('<svg');
      expect(treeSvg).toContain('PATHS 22/22');
      expect(treeSvg).toContain('SEPHIROTH SPARKS 40/40');
      expect(treeSvg).toContain('TOTAL 78/78');

      for (let s = 1; s <= 10; s++) {
        const info = SEPHIROTH[s as SephirahId];
        expect(treeSvg).toContain(`data-sephirah="${s}"`);
        expect(treeSvg).toContain(info.hebrew);
        expect(treeSvg).toContain(info.name.toUpperCase());
      }

      for (let path = 11; path <= 32; path++) {
        expect(treeSvg).toContain(`data-path-number="${path}"`);
      }

      // Path 15 (Emperor, Tzaddi) and Path 28 (Star, Heh) render single-letter medallions
      expect(treeSvg).toMatch(/data-card-id="major_4" data-path-number="15"[\s\S]*?>צ<\/text>/);
      expect(treeSvg).toMatch(/data-card-id="major_17" data-path-number="28"[\s\S]*?>ה<\/text>/);

      // Unlocked Major card top-left corner badge renders the single Hebrew glyph (not unclipped "(Tzaddi)" / "(Heh)")
      for (const card of MAJOR_ARCANA) {
        const openSvg = renderTarotCardSVG(card, true);
        const badgeMatch = openSvg.match(/<text x="27" y="28"[^>]*>([^<]+)<\/text>/);
        expect(badgeMatch, `Missing corner Hebrew badge for ${card.id}`).not.toBeNull();
        const badgeGlyph = badgeMatch![1];
        expect(badgeGlyph).toHaveLength(1);
        expect(card.hebrewLetter?.trim().startsWith(badgeGlyph)).toBe(true);

        // Locked card centers the full Hebrew attribution cleanly at x=120
        const lockedSvg = renderTarotCardSVG(card, false);
        expect(lockedSvg).toContain(`<text x="120" y="328" text-anchor="middle"`);
        expect(lockedSvg).toContain(card.hebrewLetter!);
      }
    });

    it('renders the Ten of Disks SVG with the 10-Sephiroth Tree of Life coin lattice and 22 path lines', () => {
      const disks10 = MINOR_ARCANA.find((c) => c.id === 'disks_10') as TarotCard;
      expect(disks10).toBeDefined();

      const svg = renderTarotCardSVG(disks10, true);
      expect(svg).toContain('TEN OF DISKS');
      expect(svg).toContain('Wealth');
      expect(svg).toContain('☿');

      // 22 Tree of Life path lines inside the art window (stroke="#d4af5e")
      const edgeGroupMatch = svg.match(/<g stroke="#d4af5e" stroke-width="1" opacity="0\.55">([\s\S]*?)<\/g>/);
      expect(edgeGroupMatch).not.toBeNull();
      const lineCount = (edgeGroupMatch![1].match(/<line /g) ?? []).length;
      expect(lineCount).toBe(22);

      // 10 Sephiroth coin nodes inside the art window
      const diskCircles = svg.match(/fill="#164532" stroke="#f2c95c"/g) ?? [];
      expect(diskCircles).toHaveLength(10);
    });
  });

  describe('5. Strict Immersion Scrub & Scholarly Consistency Across ALL 28 Lore Modules', () => {
    const dynamicThoughts = [
      getNextCrowleyHypnotistThought(0, 0),
      getNextCrowleyHypnotistThought(0, 22),
      getNextCrowleyHypnotistThought(1, 78),
      getNextCrowleyHypnotistThought(29, 78)
    ];

    const allLoreModules: Record<string, unknown> = {
      'bookstoreExpanded.ts': bookstoreExpanded,
      'coalbucketMajor.ts': coalbucketMajor,
      'coalbucketMinorA.ts': coalbucketMinorA,
      'coalbucketMinorB.ts': coalbucketMinorB,
      'coalbucketZenPool.ts': coalbucketZenPool,
      'collectibles.ts': collectibles,
      'crowleyAethyrsArchive.ts': {
        CROWLEY_THIRTY_AETHYRS,
        BOOK_OF_LIES_CHAPTERS,
        HERMETIC_SEMIOTIC_AXIOMS
      },
      'crowleyGematriaVault.ts': {
        GEMATRIA_EQUATIONS,
        DILLON_BOOKSTORE_BLUEPRINTS
      },
      'crowleyHypnotistLoop.ts': {
        CROWLEY_HYPNOTIST_QUESTIONS,
        CROWLEY_HYPNOTIST_THOUGHTS,
        dynamicThoughts
      },
      'crowleyLoreExpandedA.ts': {
        EXTRA_NPC_DIALOGUES_A,
        CROWLEY_CORRESPONDENCE_COMPENDIUM
      },
      'crowleyLoreExpandedB.ts': {
        EXTRA_NPC_DIALOGUES_B,
        EXTRA_COALBUCKET_ZEN_POOL
      },
      'dillonDialogues.ts': dillonDialogues,
      'disbarExpanded.ts': disbarExpanded,
      'egyptianMythology.ts': {
        EGYPTIAN_CAT_WHISPERS,
        EGYPTIAN_MOUSE_WHISPERS,
        EGYPTIAN_MYTH_FRAGMENTS
      },
      'extraWanderers.ts': EXTRA_WANDERERS,
      'immaculateLady.ts': {
        IMMACULATE_LADY_DEVOTIONS,
        IMMACULATE_LADY_WALKING_THOUGHTS,
        IMMACULATE_LADY_COALBUCKET_MOMENTS
      },
      'majorArcana.ts': MAJOR_ARCANA,
      'minorArcana.ts': MINOR_ARCANA,
      'npcs.ts': npcs,
      'qabalah.ts': { SEPHIROTH, QABALISTIC_WORLDS, GEOMANTIC_FIGURES },
      'shopsAndEvents.ts': shopsAndEvents,
      'streetVignettesExpanded.ts': streetVignettesExpanded,
      'thelemaExpanded.ts': thelemaExpanded,
      'thelemaTopics.ts': thelemaTopics,
      'thelemaVariants.ts': THELEMA_OVERTALK_VARIANTS,
      'toronnoDetails.ts': toronnoDetails,
      'unifiedSystem.ts': { UNIFIED_SYSTEM_NODES, UNIFIED_SYSTEM_MANIFESTO },
      'worldMap.ts': worldMap
    };

    it('contains ZERO occurrences of "Toronto" (case-insensitive), "OpenStreetMap", or "Sy" across all player-facing text in all 28 lore modules', () => {
      const offending: string[] = [];
      for (const [fileName, mod] of Object.entries(allLoreModules)) {
        const strings: string[] = [];
        collectStringValues(mod, strings);
        for (const str of strings) {
          if (/Toronto/i.test(str) || /OpenStreetMap/i.test(str) || /\bSy\b/.test(str)) {
            offending.push(`${fileName}: ${str}`);
          }
        }
      }

      expect(offending).toEqual([]);
    });

    it('enforces exact Book of Thoth planetary dignities, Tower iconography, Frieda Harris spelling, Book of Lies Ch. 3, Liber 777 scales, and historical Cairo/du Potet accuracy across the entire corpus', () => {
      const allStrings: string[] = [];
      for (const [fileName, mod] of Object.entries(allLoreModules)) {
        const strs: string[] = [];
        collectStringValues(mod, strs);
        for (const s of strs) {
          allStrings.push(`[${fileName}] ${s}`);
        }
      }
      const corpus = allStrings.join('\n');

      // 1. Libra is ruled by Venus with SATURN exalted — never "Venus exalted in Saturn/Libra"
      expect(corpus).not.toMatch(/Venus\s+(is\s+)?exalted\s+in\s+(Saturn|Libra)/i);

      // 2. Atu XVI The Tower depicts the Eye of Shiva — never Eye of Horus
      expect(corpus).not.toMatch(/Tower[^.\n]{0,120}Eye of Horus/i);
      expect(corpus).not.toMatch(/Atu XVI[^.\n]{0,120}Eye of Horus/i);

      // 3. Correct spelling of Lady Frieda Harris (never "Frida Harris")
      expect(corpus).not.toMatch(/Frida\s+Harris/);

      // 4. Never misattribute "Balance every thought with its opposition" to The Book of Lies Ch. 3
      expect(corpus).not.toContain('The Book of Lies, Ch. 3');
      expect(corpus).not.toContain('Balance every thought with its opposition');

      // 5. Verify specific scholarly fixes
      const cc065 = CROWLEY_CORRESPONDENCE_COMPENDIUM.find((c) => c.id === 'cc_065');
      expect(cc065?.crowleyTeaching).toContain('The Many is as adorable to the One');
      expect(cc065?.sephirahOrPath).toContain('Binah');

      const cc072 = CROWLEY_CORRESPONDENCE_COMPENDIUM.find((c) => c.id === 'cc_072');
      expect(cc072?.sephirahOrPath).toContain('Netzach');

      const cc100 = CROWLEY_CORRESPONDENCE_COMPENDIUM.find((c) => c.id === 'cc_100');
      expect(cc100?.liberRef).toContain('I:40');
      expect(cc100?.liberRef).toContain('I:57');
      expect(cc100?.liberRef).not.toContain('III:42');

      const dalethB6 = EXTRA_NPC_DIALOGUES_B.npc_daleth?.find((d) => d.id === 'daleth_ex_b6');
      expect(dalethB6?.topicTag).toContain('Two of Cups');
      expect(dalethB6?.topicTag).not.toContain('Three of Cups');

      // 6. Verify Bookstore & Hypnotist & Stele precision fixes
      const bookstoreText = (() => {
        const s: string[] = [];
        collectStringValues(bookstoreExpanded, s);
        return s.join('\n');
      })();
      expect(bookstoreText).toContain('Liber Tzaddi vel Hamus Hermeticus (Sub Figura XC), v. 33');
      expect(bookstoreText).toContain('The Book of Lies (1913), Ch. 45 ("Chinese Music")');
      expect(bookstoreText).toContain('ninety-one numbered chapters (plus Chapter 0)');
      expect(bookstoreText).toContain('velvet black for Binah, radiant gold-yellow for Tiphareth');
      expect(bookstoreText).not.toContain('Kephra');

      const hypText = CROWLEY_HYPNOTIST_THOUGHTS.join('\n');
      expect(hypText).toContain('March 1904');
      expect(hypText).toContain('charcoal mirrors');
      expect(hypText).not.toContain('chalk mirrors');

      const steleCat = EGYPTIAN_CAT_WHISPERS.find((c) => c.id === 'cat_ankh_af_na_khonsu');
      expect(steleCat?.line).toContain('already catalogued 666');
      expect(steleCat?.line).not.toContain('numbered it 666');

      // 7. Verify thelemaVariants fixes (Magister Templi, 19th Aethyr POP, Hod Queen Scale Orange)
      const tvText = (() => {
        const s: string[] = [];
        collectStringValues(THELEMA_OVERTALK_VARIANTS, s);
        return s.join('\n');
      })();
      expect(tvText).toContain('Magister Templi, 8°=3□');
      expect(tvText).toContain('Queen Scale (Briah) really IS orange');
      expect(tvText).not.toContain('Hod in Yetzirah really IS orange');
      expect(tvText).toContain('19th Aethyr (POP) explores dizzying paradoxes');
    });
  });

  describe('6. Deep Scholarly Precision: QABALAH_PATHS, Pillars, A∴A∴ Grades, Thelemapedia, Star Ruby, Liber Resh & Trivia Integrity', () => {
    it('keeps QABALAH_PATHS in 100% lockstep with MAJOR_ARCANA across all 22 paths, gematria values, letter classes, and Sephiroth endpoints', () => {
      const { QABALAH_PATHS } = qabalah;
      expect(QABALAH_PATHS).toHaveLength(22);

      const mothers = QABALAH_PATHS.filter((p) => p.letterClass === 'Mother');
      const doubles = QABALAH_PATHS.filter((p) => p.letterClass === 'Double');
      const simples = QABALAH_PATHS.filter((p) => p.letterClass === 'Simple');
      expect(mothers).toHaveLength(3);
      expect(doubles).toHaveLength(7);
      expect(simples).toHaveLength(12);

      const hebrewValues: Record<string, number> = {
        א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9, י: 10,
        כ: 20, ל: 30, מ: 40, נ: 50, ס: 60, ע: 70, פ: 80, צ: 90, ק: 100,
        ר: 200, ש: 300, ת: 400
      };

      for (const p of QABALAH_PATHS) {
        const card = MAJOR_ARCANA.find((c) => c.id === p.cardId);
        expect(card, `Missing card ${p.cardId}`).toBeDefined();
        expect(card?.number).toBe(p.atuNumber);
        expect(card?.title).toBe(p.title);
        expect(card?.pathNumber).toBe(p.pathNumber);
        expect(card?.astrology).toBe(p.attribution);
        expect(card?.hebrewLetter).toContain(p.hebrew);
        expect(hebrewValues[p.hebrew]).toBe(p.gematria);
        expect(sortedPair([p.from, p.to])).toEqual(sortedPair(card!.sephirothLink!));
      }
    });

    it('verifies all 10 Sephiroth Pillars, Planets, Archangels, and A∴A∴ Grades in qabalah.ts & thelemapediaIndex.ts', () => {
      // Pillar of Severity (Left): Binah (3), Geburah (5), Hod (8)
      expect([3, 5, 8].map((id) => SEPHIROTH[id as SephirahId].pillar)).toEqual([
        'Severity', 'Severity', 'Severity'
      ]);
      // Pillar of Mercy (Right): Chokmah (2), Chesed (4), Netzach (7)
      expect([2, 4, 7].map((id) => SEPHIROTH[id as SephirahId].pillar)).toEqual([
        'Mercy', 'Mercy', 'Mercy'
      ]);
      // Pillar of Equilibrium (Middle): Kether (1), Tiphareth (6), Yesod (9), Malkuth (10)
      expect([1, 6, 9, 10].map((id) => SEPHIROTH[id as SephirahId].pillar)).toEqual([
        'Equilibrium', 'Equilibrium', 'Equilibrium', 'Equilibrium'
      ]);

      const expectedArchangels: Record<SephirahId, string> = {
        1: 'Metatron',
        2: 'Ratziel',
        3: 'Tzaphkiel',
        4: 'Tzadkiel',
        5: 'Khamael',
        6: 'Raphael',
        7: 'Haniel',
        8: 'Michael',
        9: 'Gabriel',
        10: 'Sandalphon'
      };
      for (const [idStr, archangel] of Object.entries(expectedArchangels)) {
        expect(SEPHIROTH[Number(idStr) as SephirahId].archangel).toBe(archangel);
      }

      const sephEntry = thelemapediaIndex.getThelemapediaEntryById('sephiroth-table');
      expect(sephEntry).toBeDefined();
      const sephText = JSON.stringify(sephEntry);
      for (const grade of [
        '10°=1□ Ipsissimus',
        '9°=2□ Magus',
        '8°=3□ Magister Templi',
        '7°=4□ Adeptus Exemptus',
        '6°=5□ Adeptus Major',
        '5°=6□ Adeptus Minor',
        '4°=7□ Philosophus',
        '3°=8□ Practicus',
        '2°=9□ Zelator',
        '1°=10□ Neophyte',
        '0°=0□ Probationer'
      ]) {
        expect(sephText).toContain(grade);
      }
    });

    it('verifies all 78 Tarot quests have exactly 1 correct trivia choice out of 3 and enforces Thoth Charioteer no-reins iconography', () => {
      const allCards = [...MAJOR_ARCANA, ...MINOR_ARCANA];
      expect(allCards).toHaveLength(78);

      for (const card of allCards) {
        expect(card.quest.riddleQuestion.trim().length).toBeGreaterThan(15);
        expect(card.quest.riddleChoices).toHaveLength(3);
        const correctChoices = card.quest.riddleChoices.filter((c) => c.correct);
        expect(correctChoices, `Card ${card.id} must have exactly 1 correct choice`).toHaveLength(1);
        for (const ch of card.quest.riddleChoices) {
          expect(ch.label.trim().length).toBeGreaterThan(0);
          expect(ch.response.trim().length).toBeGreaterThan(0);
        }
      }

      // Thoth Charioteer (Atu VII) holds NO reins or bridle
      const minorText: string[] = [];
      collectStringValues(MINOR_ARCANA, minorText);
      const joinedMinor = minorText.join('\n');
      expect(joinedMinor).not.toMatch(/Charioteer\s+checks\s+his\s+(reins|silver\s+bridle)/i);
    });

    it('enforces precision across Thelemapedia, Scholarly Archive, Lore Expanded A/B, Indoor Residents, and Thelema Expanded', () => {
      const tpStrings: string[] = [];
      collectStringValues(thelemapediaIndex.THELEMAPEDIA_ENTRIES, tpStrings);
      const tpText = tpStrings.join('\n');

      // Star Ruby (Liber XXV) precision: no NOFX, no SOY, proper SOI & both 1913/MITP quarter names
      expect(tpText).not.toContain('NOFX');
      expect(tpText).not.toMatch(/\bSOY,\s*O PHALLE/);
      expect(tpText).toContain('SOI');
      expect(tpText).toContain('Mater Triumphans');
      expect(tpText).toContain('THERION');

      // 418 ABRAHADABRA is Liber AL III:1 and III:75, never III:47
      const entry418 = thelemapediaIndex.getThelemapediaEntryById('418');
      expect(JSON.stringify(entry418)).toContain('verses 1 and 75');
      expect(JSON.stringify(entry418)).not.toContain('verse 47');

      // 156 is each 12x13 Watchtower Tablet, NEVER the 5x4 Tablet of Union
      expect(tpText).not.toMatch(/12×13\s+Enochian\s+Tablet\s+of\s+Union/i);
      expect(tpText).toContain('12×13 Enochian Elemental Watchtower Tablet');

      // 777 is Achath Ruach Elohim Chayyim (not truncated "Achas")
      expect(tpText).not.toContain('"Achas"');
      expect(tpText).toContain('Achath Ruach Elohim Chayyim');

      // Scholarly Archive fixes: fn_08 (no III:47), fn_12 (Golden Dawn swapped VIII/XI; Crowley restored Marseille), dq_42 (authentic Mass of the Phoenix)
      const fn08 = crowleyScholarlyArchive.CROWLEY_SCHOLARLY_FOOTNOTES.find((f) => f.id === 'fn_08');
      expect(fn08?.primarySource).not.toContain('III:47');

      const fn12 = crowleyScholarlyArchive.CROWLEY_SCHOLARLY_FOOTNOTES.find((f) => f.id === 'fn_12');
      expect(fn12?.note).toContain('Crowley departed from the Golden Dawn');
      expect(fn12?.note).not.toContain('Following the Golden Dawn, Crowley retained');

      const dq42 = crowleyScholarlyArchive.DILLON_BOOK_STASH_QUOTATIONS.find((q) => q.id === 'dq_42');
      expect(dq42?.quote).toContain('There is no grace: there is no guilt: This is the Law: DO WHAT THOU WILT!');
      expect(dq42?.quote).not.toContain('slain the lion');

      // crowleyLoreExpandedA: Book of Lies Ch. 0 & Ch. 21 accuracy
      const tahutiCl2 = EXTRA_NPC_DIALOGUES_A.npc_tahuti?.find((d) => d.id === 'tahuti_cl_2');
      expect(tahutiCl2?.dillonSpeech).toContain('Nothing is. Nothing becomes. Nothing is not.');
      expect(tahutiCl2?.dillonSpeech).not.toContain('Naught is the word');

      const cc068 = CROWLEY_CORRESPONDENCE_COMPENDIUM.find((c) => c.id === 'cc_068');
      expect(cc068?.crowleyTeaching).toContain('It is not necessary to understand; it is enough to adore');
      expect(cc068?.sephirahOrPath).toContain('Atu XXI');

      // crowleyLoreExpandedB: Empress has two-headed white eagle on her shield (pelican at her feet)
      const dalethB4 = EXTRA_NPC_DIALOGUES_B.npc_daleth?.find((d) => d.id === 'daleth_ex_b4');
      expect(dalethB4?.dillonSpeech).toContain('two-headed white eagle shield');
      expect(dalethB4?.dillonSpeech).not.toContain('white pelican shield');

      // thelemaExpanded: Liber Resh stations (Ra=Dawn, Ahathoor=Noon, Tum=Sunset, Khephra=Midnight)
      const teStrings: string[] = [];
      collectStringValues(thelemaExpanded, teStrings);
      const teText = teStrings.join('\n');
      expect(teText).not.toMatch(/Ra\s+at\s+noon/i);
      expect(teText).not.toMatch(/Khephra\s+at\s+dawn/i);

      // indoorResidents: sanity check zero RWS slips or Kephra typos
      const irStrings: string[] = [];
      collectStringValues(indoorResidents.INDOOR_RESIDENTS, irStrings);
      const irText = irStrings.join('\n');
      expect(irText).not.toContain('Kephra');
      expect(irText).not.toContain('Frida Harris');
    });

    it('arithmetically verifies core Thelemic constants (93, 418, 156, 210, 333, 666, 31, 777) independently', () => {
      const g = (s: string): number => {
        const m: Record<string, number> = {
          א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9, י: 10,
          כ: 20, ך: 20, ל: 30, מ: 40, ם: 40, נ: 50, ן: 50, ס: 60, ע: 70,
          פ: 80, ף: 80, צ: 90, ץ: 90, ק: 100, ר: 200, ש: 300, ת: 400,
          Α: 1, Β: 2, Γ: 3, Δ: 4, Ε: 5, Ϛ: 6, Ζ: 7, Η: 8, Θ: 9, Ι: 10,
          Κ: 20, Λ: 30, Μ: 40, Ν: 50, Ξ: 60, Ο: 70, Π: 80, Ϙ: 90, Ρ: 100,
          Σ: 200, Τ: 300, Υ: 400, Φ: 500, Χ: 600, Ψ: 700, Ω: 800
        };
        return [...s].reduce((acc, ch) => acc + (m[ch] ?? 0), 0);
      };

      expect(g('ΘΕΛΗΜΑ')).toBe(93);
      expect(g('ΑΓΑΠΗ')).toBe(93);
      expect(g('עיוז')).toBe(93);
      expect(g('אבראהאדאברא')).toBe(418);
      expect(g('חית')).toBe(418);
      expect(g('בולשכין')).toBe(418);
      expect(g('ΒΑΒΑΛΟΝ')).toBe(156);
      expect(g('ציון')).toBe(156);
      expect(12 * 13).toBe(156);
      expect(g('נעצ')).toBe(210);
      expect(g('חורונזון')).toBe(333);
      expect(g('ΤΟΜΕΓΑΘΗΡΙΟΝ')).toBe(666);
      expect((36 * 37) / 2).toBe(666); // 6x6 Sun Kamea (sum 1..36)
      expect(g('אל')).toBe(31);
      expect(g('לא')).toBe(31);
      expect(g('אחתרוחאלהיםחיים')).toBe(777);
      expect(g('עולםהקליפות')).toBe(777);
    });
  });
});
