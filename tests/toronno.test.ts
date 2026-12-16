import { describe, expect, it } from 'vitest';
import { MAJOR_ARCANA } from '../src/data/majorArcana';
import { MINOR_ARCANA } from '../src/data/minorArcana';
import { COLLECTIBLES } from '../src/data/collectibles';
import { NPCS } from '../src/data/npcs';
import {
  COALBUCKET_ENTRIES,
  COALBUCKET_MILESTONE_MESSAGES,
  DISBAR_CHANNEL_POSTS,
  SWEATSHOP_HR_MEMOS
} from '../src/data/coalbucket';
import { BUILDINGS, STREETS } from '../src/data/worldMap';
import { SEPHIROTH } from '../src/data/qabalah';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import { renderTarotCardSVG, renderTreeOfLifeSVG } from '../src/ui/tarotRenderer';

describe('Toronno Trumping — Esoteric Crowley / Thoth / Qabalah Precision', () => {
  it('contains exact 78-card Thoth Tarot deck (22 Major + 56 Minor)', () => {
    expect(MAJOR_ARCANA).toHaveLength(22);
    expect(MINOR_ARCANA).toHaveLength(56);

    const all = [...MAJOR_ARCANA, ...MINOR_ARCANA];
    const uniqueIds = new Set(all.map((c) => c.id));
    expect(uniqueIds.size).toBe(78);
  });

  it('orders the main questline strictly XXI (The Universe) -> 0 (The Fool) with Atu I (The Magus) in The Citadel', () => {
    const sorted = [...MAJOR_ARCANA].sort((a, b) => (a.mainOrder ?? 0) - (b.mainOrder ?? 0));
    expect(sorted[0].id).toBe('major_21');
    expect(sorted[0].title).toBe('The Universe');
    expect(sorted[0].mainOrder).toBe(1);

    expect(sorted[20].id).toBe('major_1');
    expect(sorted[20].title).toBe('The Magus');
    expect(sorted[20].mainOrder).toBe(21);
    expect(sorted[20].quest.locationId).toBe('citadel');
    expect(sorted[20].quest.locationType).toBe('building');

    expect(sorted[21].id).toBe('major_0');
    expect(sorted[21].title).toBe('The Fool');
    expect(sorted[21].mainOrder).toBe(22);

    // Strictly descending Atu numbers 21..0
    sorted.forEach((card, idx) => {
      expect(card.mainOrder).toBe(idx + 1);
      expect(card.number).toBe(21 - idx);
    });
  });

  it('enforces exact Crowley Thoth attributions (AL I:57 Tzaddi/Heh swap, VIII Adjustment Path 22, XI Lust Path 19, Disks, Knight/Queen/Prince/Princess)', () => {
    const byId = new Map([...MAJOR_ARCANA, ...MINOR_ARCANA].map((c) => [c.id, c]));

    // AL I:57 Tzaddi is not the Star
    expect(byId.get('major_4')?.title).toBe('The Emperor');
    expect(byId.get('major_4')?.hebrewLetter).toContain('צ');
    expect(byId.get('major_4')?.pathNumber).toBe(15);

    expect(byId.get('major_17')?.title).toBe('The Star');
    expect(byId.get('major_17')?.hebrewLetter).toContain('ה');
    expect(byId.get('major_17')?.pathNumber).toBe(28);

    // VIII Adjustment (Lamed, Path 22) & XI Lust (Teth, Path 19)
    expect(byId.get('major_8')?.title).toBe('Adjustment');
    expect(byId.get('major_8')?.hebrewLetter).toContain('ל');
    expect(byId.get('major_8')?.pathNumber).toBe(22);

    expect(byId.get('major_11')?.title).toBe('Lust');
    expect(byId.get('major_11')?.hebrewLetter).toContain('ט');
    expect(byId.get('major_11')?.pathNumber).toBe(19);

    // Thoth Trump renames
    expect(byId.get('major_14')?.title).toBe('Art');
    expect(byId.get('major_20')?.title).toBe('The Aeon');
    expect(byId.get('major_21')?.title).toBe('The Universe');

    // Disks suit (not Pentacles) & Thoth Court ranks (Knight/Queen/Prince/Princess)
    const disks = MINOR_ARCANA.filter((c) => c.suit === 'disks');
    expect(disks).toHaveLength(14);
    expect(byId.get('disks_10')?.subtitle).toContain('Wealth');
    expect(byId.get('swords_10')?.subtitle).toContain('Ruin');
    expect(byId.get('wands_2')?.subtitle).toContain('Dominion');
    expect(byId.get('cups_2')?.subtitle).toContain('Love');
    expect(byId.get('wands_10')?.subtitle).toContain('Oppression');
    expect(byId.get('cups_7')?.subtitle).toContain('Debauch');
    expect(byId.get('swords_6')?.subtitle).toContain('Science');
    expect(byId.get('disks_8')?.subtitle).toContain('Prudence');

    const courts = MINOR_ARCANA.filter((c) => c.number >= 11);
    expect(courts).toHaveLength(16);
    for (const c of courts) {
      expect(c.title).not.toMatch(/\b(King|Page)\b/i);
      expect(c.title).toMatch(/\b(Knight|Queen|Prince|Princess)\b/);
    }
  });

  it('gives every single one of the 78 cards authentic quotes, Egyptian/Magnetism lore, valid NPC, and exactly 1 correct riddle answer', () => {
    const npcIds = new Set(NPCS.map((n) => n.id));
    for (const card of [...MAJOR_ARCANA, ...MINOR_ARCANA]) {
      expect(card.crowleyQuote.text.length).toBeGreaterThan(10);
      expect(card.crowleyQuote.author.length).toBeGreaterThan(2);
      expect(card.nietzscheQuote.text.length).toBeGreaterThan(10);
      expect(card.egyptianCorrespondence.length).toBeGreaterThan(10);
      expect(card.magnetismPrinciple.length).toBeGreaterThan(10);
      expect(card.personalInsight.length).toBeGreaterThan(10);
      expect(npcIds.has(card.quest.giverNpcId)).toBe(true);
      expect(card.quest.riddleChoices.length).toBeGreaterThanOrEqual(2);
      const correctCount = card.quest.riddleChoices.filter((r) => r.correct).length;
      expect(correctCount).toBe(1);
    }
  });
});

describe('Collectibles, Quotations, NPCs & Disbar / Coalbucket Integrity', () => {
  it('populates abundant collectibles including unfeathered chickens, every single item carrying a quotation', () => {
    expect(COLLECTIBLES.length).toBeGreaterThanOrEqual(50);
    const chickens = COLLECTIBLES.filter((i) => i.category === 'chicken');
    expect(chickens.length).toBeGreaterThanOrEqual(6);
    const chickenSpawns = chickens.reduce((acc, c) => acc + c.spawnLocations.length, 0);
    expect(chickenSpawns).toBeGreaterThanOrEqual(25);

    const buildingIds = new Set(BUILDINGS.map((b) => b.id));
    for (const item of COLLECTIBLES) {
      expect(item.quote.text.length).toBeGreaterThan(8);
      expect(item.quote.author.length).toBeGreaterThan(2);
      expect(item.quote.source.length).toBeGreaterThan(2);
      for (const sp of item.spawnLocations) {
        if (sp.buildingId) {
          expect(buildingIds.has(sp.buildingId)).toBe(true);
        }
      }
    }
  });

  it('maps every single one of the 78 cards to a unique Coalbucket Disbar entry with Zen paradox and replies', () => {
    expect(COALBUCKET_ENTRIES).toHaveLength(78);
    const cbMap = new Map(COALBUCKET_ENTRIES.map((e) => [e.id, e]));
    for (const card of [...MAJOR_ARCANA, ...MINOR_ARCANA]) {
      const entry = cbMap.get(card.quest.coalbucketHintId);
      expect(entry).toBeDefined();
      expect(entry!.targetCardId).toBe(card.id);
      expect(entry!.zenParadoxTitle.length).toBeGreaterThan(3);
      expect(entry!.coalbucketRant.length).toBeGreaterThan(20);
      expect(entry!.dillonReplies.length).toBeGreaterThanOrEqual(2);
    }
    expect(DISBAR_CHANNEL_POSTS.length).toBeGreaterThanOrEqual(20);
    expect(SWEATSHOP_HR_MEMOS.length).toBeGreaterThanOrEqual(8);
    expect(COALBUCKET_MILESTONE_MESSAGES.after22Majors.length).toBeGreaterThan(20);
    expect(COALBUCKET_MILESTONE_MESSAGES.after78All.length).toBeGreaterThan(20);
  });

  it('includes Toronto street grid and all 14 enterable buildings', () => {
    expect(STREETS.length).toBeGreaterThanOrEqual(14);
    expect(BUILDINGS).toHaveLength(14);
    expect(BUILDINGS.some((b) => b.id === 'citadel')).toBe(true);
    expect(BUILDINGS.some((b) => b.id === 'sweatshop')).toBe(true);
    expect(Object.keys(SEPHIROTH)).toHaveLength(10);
  });
});

describe('Thoth SVG Card & Tree of Life Renderer', () => {
  it('renders crisp valid SVG for all 78 cards (unlocked & locked) and the Tree of Life', () => {
    for (const card of [...MAJOR_ARCANA, ...MINOR_ARCANA]) {
      const svgOpen = renderTarotCardSVG(card, true);
      const svgLocked = renderTarotCardSVG(card, false, true);
      expect(svgOpen.startsWith('<svg')).toBe(true);
      expect(svgOpen.endsWith('</svg>')).toBe(true);
      expect(svgOpen).not.toContain('undefined');
      expect(svgOpen).not.toContain('NaN');
      expect(svgLocked.startsWith('<svg')).toBe(true);
    }
    const treeSvg = renderTreeOfLifeSVG(new Set(['major_21', 'major_1', 'wands_1']), 'major_1');
    expect(treeSvg.startsWith('<svg')).toBe(true);
    expect(treeSvg).not.toContain('NaN');
  });
});

describe('Full End-to-End 78-Card Game Progression & Milestones', () => {
  it('enforces XXI -> 0 main order, triggers Tree of Life at 22 Majors, and triggers Conflagration Finale at 78 Cards', () => {
    const store = new GameStore(createInitialSaveState());
    store.startGame();

    // Verify Atu I cannot be claimed before Atu XXI
    const blockedRes = store.attemptCardRitual('major_1', 0);
    expect(blockedRes.ok).toBe(false);
    expect(blockedRes.response).toContain('XXI');

    // Collect world items & sweatshop shifts so Dillon has abundant aspects and chicken offerings
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((_, idx) => {
        store.collectWorldItem(`${item.id}@${idx}`, item.id);
      });
    }
    for (let i = 0; i < 60; i++) store.logSweatshopShift();

    const aspects = store.getPlayerAspects();
    expect(aspects.will).toBeGreaterThanOrEqual(5);
    expect(aspects.fluid).toBeGreaterThanOrEqual(5);
    expect(aspects.fascination).toBeGreaterThanOrEqual(5);
    expect(aspects.matter).toBeGreaterThanOrEqual(5);
    expect(aspects.silence).toBeGreaterThanOrEqual(5);

    // Complete all 22 Major Arcana strictly from XXI -> 0
    let treeTriggered = false;
    for (const card of store.majorCards) {
      const correctIdx = card.quest.riddleChoices.findIndex((c) => c.correct);
      const wrongIdx = card.quest.riddleChoices.findIndex((c) => !c.correct);

      // Wrong answer should fail gracefully without consuming card
      const wrongRes = store.attemptCardRitual(card.id, wrongIdx);
      expect(wrongRes.ok).toBe(false);

      // Correct answer should bind the card!
      const okRes = store.attemptCardRitual(card.id, correctIdx);
      expect(okRes.ok).toBe(true);
      if (okRes.triggeredTree) treeTriggered = true;
    }

    expect(store.getMajorCollectedCount()).toBe(22);
    expect(treeTriggered).toBe(true);
    expect(store.state.phase).toBe('tree_awakened');
    expect(store.state.treeAwakenedSeen).toBe(true);

    // Complete all 56 Minor Arcana -> triggers full 78-card burning finale!
    let endingTriggered = false;
    for (const card of store.minorCards) {
      const correctIdx = card.quest.riddleChoices.findIndex((c) => c.correct);
      const okRes = store.attemptCardRitual(card.id, correctIdx);
      expect(okRes.ok).toBe(true);
      if (okRes.triggeredEnding) endingTriggered = true;
    }

    expect(store.getTotalCollectedCount()).toBe(78);
    expect(endingTriggered).toBe(false);
    expect(store.isReadyToScatterArcana()).toBe(true);
    expect(store.confirmScatterArcanaIntoLakeAleister().ok).toBe(false);
    expect(store.state.endingSeen).toBe(false);
    expect(store.payDillonStoreRent().ok).toBe(true);
    expect(store.state.dillonStoreRented).toBe(true);
    const scatterRes = store.confirmScatterArcanaIntoLakeAleister();
    expect(scatterRes.ok).toBe(true);
    expect(store.state.phase).toBe('burning_finale');
    expect(store.state.endingSeen).toBe(true);
  });

  it('supports chicken bartering in shops, poultry selling (+$14), midnight errands, sanctuary miracles, and Coalbucket Disbar reply tracking', () => {
    const store = new GameStore(createInitialSaveState());
    store.startGame();

    const shopItems = store.getShopItems();
    expect(shopItems.length).toBeGreaterThanOrEqual(8);

    // Midnight Poultry Errand awards unfeathered poultry organically
    expect(store.state.chickenCount).toBe(0);
    const missionRes = store.completePoultryMission('pm_streetcar_thigh', 0);
    expect(missionRes.ok).toBe(true);
    expect(missionRes.reward).toBe(3);
    expect(store.state.chickenCount).toBe(3);

    // Selling 1 poultry yields +$14 CAD
    const sellRes = store.sellPoultryForCash(1);
    expect(sellRes.ok).toBe(true);
    expect(sellRes.earned).toBe(14);
    expect(store.state.dollars).toBe(56);
    expect(store.state.chickenCount).toBe(2);

    // Give Dillon additional chicken offerings via sweatshop laments and barter at an altar shop
    for (let i = 0; i < 4; i++) store.logSweatshopShift();
    const beforeChicken = store.state.chickenCount;
    const item = shopItems[0];
    const buyRes = store.buyShopItem(item.id);
    expect(buyRes.ok).toBe(true);
    expect(store.state.inventory[item.id]).toBe(1);
    expect(store.state.chickenCount).toBe(beforeChicken - (item.chickenPrice ?? 1));

    // Building miracle
    const miracleRes = store.performBuildingMiracle('miracle_chapel');
    expect(miracleRes.ok).toBe(true);
    expect(store.performBuildingMiracle('miracle_chapel').ok).toBe(false);

    // Coalbucket Disbar starts empty (organic discovery) -> discover quest unlocks silently (no spam) -> milestone ping -> unread -> reply -> read
    expect(store.getUnreadCoalbucketCount()).toBe(0);
    store.discoverQuest('major_21');
    expect(store.getUnreadCoalbucketCount()).toBe(0);
    const firstHint = store.state.unlockedCoalbucketIds[0];
    expect(firstHint).toBe('cb_major_21');
    store.unlockCoalbucketHint('cb_major_20', false);
    expect(store.getUnreadCoalbucketCount()).toBe(1);
    store.chooseCoalbucketReply('cb_major_20', 0);
    expect(store.state.coalbucketRepliesChosen['cb_major_20']).toBe(0);
    expect(store.state.readCoalbucketIds).toContain('cb_major_20');
    expect(store.getUnreadCoalbucketCount()).toBe(0);
  });
});
