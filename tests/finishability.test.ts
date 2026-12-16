import { describe, expect, it } from 'vitest';
import { MAJOR_ARCANA } from '../src/data/majorArcana';
import { MINOR_ARCANA } from '../src/data/minorArcana';
import { COLLECTIBLES } from '../src/data/collectibles';
import { BUILDINGS } from '../src/data/worldMap';
import { NPCS } from '../src/data/npcs';
import { POULTRY_SIDE_MISSIONS } from '../src/data/shopsAndEvents';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';

describe('Toronno Trumping — Natural 0 → 22 → 78 Finishability Audit (ZERO CHEATS)', () => {
  it('completes all 22 Major Arcana (XXI → 0) and all 56 Minor Arcana naturally without buying a single shop item', () => {
    const store = new GameStore(createInitialSaveState());
    expect(store.state.chickenCount).toBe(0);
    expect(store.state.dollars).toBe(42);
    expect(store.state.collectedCardIds).toHaveLength(0);
    expect(store.state.ownedBookIds).toHaveLength(0);
    expect(store.state.ownedProduceIds).toHaveLength(0);

    store.startGame();
    expect(store.state.phase).toBe('exploring_night');

    // Atu I The Magus MUST live inside The Citadel at mainOrder 21
    const magus = store.cardMap.get('major_1')!;
    expect(magus.title).toBe('The Magus');
    expect(magus.mainOrder).toBe(21);
    expect(magus.quest.locationId).toBe('citadel');
    expect(magus.quest.locationType).toBe('building');

    // Gather all world collectibles naturally (ZERO shop purchases!)
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((_, idx) => {
        store.collectWorldItem(`${item.id}@${idx}`, item.id);
      });
    }

    // Perform Sanctuary Altar miracles naturally across all 14 buildings
    for (const b of BUILDINGS) {
      const mRes = store.performBuildingMiracle(b.id);
      expect(mRes.ok).toBe(true);
    }

    // Out-of-order Major Arcana attempts MUST be rejected!
    for (const blockedId of ['major_20', 'major_11', 'major_1', 'major_0']) {
      const req = store.checkRitualRequirements(blockedId);
      expect(req.blockedByMajorOrder).toBe(true);
      expect(req.ready).toBe(false);
      const card = store.cardMap.get(blockedId)!;
      const correctIdx = card.quest.riddleChoices.findIndex((r) => r.correct);
      const res = store.attemptCardRitual(blockedId, correctIdx);
      expect(res.ok).toBe(false);
      expect(res.response).toContain('XXI');
    }

    // Complete every Major Arcana strictly in order: XXI (mainOrder 1) -> 0 (mainOrder 22)
    let treeTriggered = false;
    for (let i = 0; i < store.majorCards.length; i++) {
      const card = store.majorCards[i];
      expect(card.mainOrder).toBe(i + 1);
      expect(card.number).toBe(21 - i);

      // Next Major after this one (if any) must still be blocked until this one is claimed
      if (i + 1 < store.majorCards.length) {
        const nextMajor = store.majorCards[i + 1];
        expect(store.checkRitualRequirements(nextMajor.id).blockedByMajorOrder).toBe(true);
      }

      const req = store.checkRitualRequirements(card.id);
      expect(req.blockedByMajorOrder).toBe(false);
      expect(req.missingAspects).toEqual([]);
      expect(req.missingChicken).toBe(0);
      expect(req.ready).toBe(true);

      const correctIdx = card.quest.riddleChoices.findIndex((r) => r.correct);
      const res = store.attemptCardRitual(card.id, correctIdx);
      expect(res.ok).toBe(true);
      if (res.triggeredTree) treeTriggered = true;
    }

    // Milestone 1: Tree of Life Awakened at 22 Major Arcana
    expect(store.getMajorCollectedCount()).toBe(22);
    expect(treeTriggered).toBe(true);
    expect(store.state.treeAwakenedSeen).toBe(true);
    expect(store.state.phase).toBe('tree_awakened');

    // Continue naturally solving all 56 Minor Arcana across all 20 NPCs WITHOUT buying any shop items!
    // (When poultry offerings run low after world spawns are spent, Dillon naturally runs Midnight Poultry Errands.)
    const minorNpcsCovered = new Set<string>();
    let endingTriggered = false;
    let errandIdx = 0;
    for (const card of store.minorCards) {
      minorNpcsCovered.add(card.quest.giverNpcId);
      let req = store.checkRitualRequirements(card.id);
      expect(req.missingAspects).toEqual([]);
      while (req.missingChicken > 0) {
        const mission = POULTRY_SIDE_MISSIONS[errandIdx % POULTRY_SIDE_MISSIONS.length];
        errandIdx++;
        const errRes = store.completePoultryMission(mission.id, 0);
        expect(errRes.ok).toBe(true);
        req = store.checkRitualRequirements(card.id);
      }
      expect(req.missingAspects).toEqual([]);
      expect(req.missingChicken).toBe(0);
      expect(req.ready).toBe(true);

      const correctIdx = card.quest.riddleChoices.findIndex((r) => r.correct);
      const res = store.attemptCardRitual(card.id, correctIdx);
      expect(res.ok).toBe(true);
      if (res.triggeredEnding) endingTriggered = true;
    }

    // Confirm all 20 NPCs participate across the 78 cards and ZERO shop items were bought
    const allQuestNpcs = new Set([...MAJOR_ARCANA, ...MINOR_ARCANA].map((c) => c.quest.giverNpcId));
    expect(allQuestNpcs.size).toBe(NPCS.length);
    expect(NPCS).toHaveLength(20);
    expect(minorNpcsCovered.size).toBeGreaterThanOrEqual(15);

    expect(store.state.ownedBookIds).toHaveLength(0);
    expect(store.state.ownedProduceIds).toHaveLength(0);
    expect(store.state.collectedCardIds).toHaveLength(78);
    expect(endingTriggered).toBe(false);
    expect(store.isReadyToScatterArcana()).toBe(true);

    // Confirm scattering all 78 Arcana into Lake Aleister -> triggers burning finale!
    expect(store.confirmScatterArcanaIntoLakeAleister().ok).toBe(false);
    expect(store.state.endingSeen).toBe(false);
    expect(store.payDillonStoreRent().ok).toBe(true);
    expect(store.state.dillonStoreRented).toBe(true);
    const scatterRes = store.confirmScatterArcanaIntoLakeAleister();
    expect(scatterRes.ok).toBe(true);
    expect(store.state.endingSeen).toBe(true);
    expect(store.state.phase).toBe('burning_finale');
  });
});

describe('Strict Crowley / Liber 777 / Book of Thoth Precision Audit', () => {
  it('verifies all 22 Major Arcana Hebrew letters, paths 11–32, AL I:57 Tzaddi/Heh swap, and Thoth titles', () => {
    expect(MAJOR_ARCANA).toHaveLength(22);

    const expectedMajors: Record<
      string,
      { number: number; mainOrder: number; title: string; letterGlyph: string; path: number }
    > = {
      major_0: { number: 0, mainOrder: 22, title: 'The Fool', letterGlyph: 'א', path: 11 },
      major_1: { number: 1, mainOrder: 21, title: 'The Magus', letterGlyph: 'ב', path: 12 },
      major_2: { number: 2, mainOrder: 20, title: 'The Priestess', letterGlyph: 'ג', path: 13 },
      major_3: { number: 3, mainOrder: 19, title: 'The Empress', letterGlyph: 'ד', path: 14 },
      major_4: { number: 4, mainOrder: 18, title: 'The Emperor', letterGlyph: 'צ', path: 15 }, // AL I:57!
      major_5: { number: 5, mainOrder: 17, title: 'The Hierophant', letterGlyph: 'ו', path: 16 },
      major_6: { number: 6, mainOrder: 16, title: 'The Lovers', letterGlyph: 'ז', path: 17 },
      major_7: { number: 7, mainOrder: 15, title: 'The Chariot', letterGlyph: 'ח', path: 18 },
      major_8: { number: 8, mainOrder: 14, title: 'Adjustment', letterGlyph: 'ל', path: 22 },
      major_9: { number: 9, mainOrder: 13, title: 'The Hermit', letterGlyph: 'י', path: 20 },
      major_10: { number: 10, mainOrder: 12, title: 'Fortune', letterGlyph: 'כ', path: 21 },
      major_11: { number: 11, mainOrder: 11, title: 'Lust', letterGlyph: 'ט', path: 19 },
      major_12: { number: 12, mainOrder: 10, title: 'The Hanged Man', letterGlyph: 'מ', path: 23 },
      major_13: { number: 13, mainOrder: 9, title: 'Death', letterGlyph: 'נ', path: 24 },
      major_14: { number: 14, mainOrder: 8, title: 'Art', letterGlyph: 'ס', path: 25 },
      major_15: { number: 15, mainOrder: 7, title: 'The Devil', letterGlyph: 'ע', path: 26 },
      major_16: { number: 16, mainOrder: 6, title: 'The Tower', letterGlyph: 'פ', path: 27 },
      major_17: { number: 17, mainOrder: 5, title: 'The Star', letterGlyph: 'ה', path: 28 }, // AL I:57!
      major_18: { number: 18, mainOrder: 4, title: 'The Moon', letterGlyph: 'ק', path: 29 },
      major_19: { number: 19, mainOrder: 3, title: 'The Sun', letterGlyph: 'ר', path: 30 },
      major_20: { number: 20, mainOrder: 2, title: 'The Aeon', letterGlyph: 'ש', path: 31 },
      major_21: { number: 21, mainOrder: 1, title: 'The Universe', letterGlyph: 'ת', path: 32 }
    };

    const byId = new Map(MAJOR_ARCANA.map((c) => [c.id, c]));
    const seenPaths = new Set<number>();

    for (const [id, exp] of Object.entries(expectedMajors)) {
      const card = byId.get(id);
      expect(card, `Missing Major Arcana ${id}`).toBeDefined();
      expect(card!.number).toBe(exp.number);
      expect(card!.mainOrder).toBe(exp.mainOrder);
      expect(card!.title).toBe(exp.title);
      expect(card!.hebrewLetter).toContain(exp.letterGlyph);
      expect(card!.pathNumber).toBe(exp.path);
      seenPaths.add(card!.pathNumber!);
    }

    // All 22 Tree of Life paths 11..32 uniquely covered
    expect(seenPaths.size).toBe(22);
    for (let p = 11; p <= 32; p++) {
      expect(seenPaths.has(p)).toBe(true);
    }
  });

  it('verifies all 56 Minor Arcana use Disks (never Pentacles), Thoth courts (Knight/Queen/Prince/Princess), and all collectibles carry quotes', () => {
    expect(MINOR_ARCANA).toHaveLength(56);

    const suitCounts = { wands: 0, cups: 0, swords: 0, disks: 0 };
    for (const card of MINOR_ARCANA) {
      expect(card.suit).not.toBe('pentacles');
      expect(card.title).not.toMatch(/pentacle/i);
      expect(card.subtitle).not.toMatch(/pentacle/i);
      if (card.suit in suitCounts) {
        suitCounts[card.suit as keyof typeof suitCounts]++;
      }

      if (card.number >= 11) {
        expect(card.title).not.toMatch(/\b(King|Page)\b/i);
        expect(card.title).toMatch(/\b(Knight|Queen|Prince|Princess)\b/);
      }
    }

    expect(suitCounts).toEqual({ wands: 14, cups: 14, swords: 14, disks: 14 });

    // Every single collectible item must carry a non-empty quotation
    expect(COLLECTIBLES.length).toBeGreaterThanOrEqual(50);
    for (const item of COLLECTIBLES) {
      expect(item.quote.text.trim().length).toBeGreaterThan(0);
      expect(item.quote.author.trim().length).toBeGreaterThan(0);
      expect(item.quote.source.trim().length).toBeGreaterThan(0);
    }
  });
});
