import { describe, expect, it } from 'vitest';
import { MAJOR_ARCANA } from '../src/data/majorArcana';
import { MINOR_ARCANA } from '../src/data/minorArcana';
import { COLLECTIBLES } from '../src/data/collectibles';
import { NPCS } from '../src/data/npcs';
import { COALBUCKET_ENTRIES, DISBAR_CHANNEL_POSTS } from '../src/data/coalbucket';
import {
  BUILDINGS,
  DISTRICTS,
  WORLD_BOUNDS,
  getBuildingDoorPosition
} from '../src/data/worldMap';
import { SLOP_TORONTO_LANDMARKS } from '../src/data/slopTorontoSkyline';
import {
  BOOKSTORES,
  EDGY_BOOKS,
  INTERRUPTED_EXPLANATIONS,
  ORGANIC_PRODUCE,
  POULTRY_SIDE_MISSIONS,
  PRODUCE_SHOPS,
  SWEATSHOP_LAMENTS,
  THELEMA_GATHERING_SPOTS
} from '../src/data/shopsAndEvents';
import {
  BOOKSTORE_CHARACTERS,
  EXTRA_BOOKSTORES,
  EXTRA_EDGY_BOOKS
} from '../src/data/bookstoreExpanded';
import { EXTRA_ORGANIC_PRODUCE } from '../src/data/streetVignettesExpanded';
import { BUILDING_PLAQUES, EXTRA_POULTRY_MISSIONS } from '../src/data/toronnoDetails';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { THELEMA_OVERTALK_VARIANTS } from '../src/data/thelemaVariants';
import { THELEMA_NIGHT_TOPICS } from '../src/data/thelemaTopics';
import { EXTRA_THELEMA_NIGHT_TOPICS } from '../src/data/thelemaExpanded';
import {
  IMMACULATE_LADY_BENCH_POS,
  IMMACULATE_LADY_DEVOTIONS
} from '../src/data/immaculateLady';
import { computeEconomyProgress, getDynamicBookPrice, getDynamicProducePrice } from '../src/data/economyPricing';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import type { OccultAspect } from '../src/types/game';

interface StaticBox {
  label: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

function getStaticColliders(): StaticBox[] {
  const list: StaticBox[] = [];
  for (const b of BUILDINGS) {
    list.push({
      label: `building:${b.id}`,
      minX: b.x - b.width / 2 - 0.8,
      maxX: b.x + b.width / 2 + 0.8,
      minZ: b.z - b.depth / 2 - 0.8,
      maxZ: b.z + b.depth / 2 + 0.8
    });
  }
  for (const lm of SLOP_TORONTO_LANDMARKS) {
    if (lm.style === 'island_lighthouse') continue;
    list.push({
      label: `landmark:${lm.id}`,
      minX: lm.x - lm.width / 2 - 0.5,
      maxX: lm.x + lm.width / 2 + 0.5,
      minZ: lm.z - lm.depth / 2 - 0.5,
      maxZ: lm.z + lm.depth / 2 + 0.5
    });
  }
  list.push({ label: 'landmark:flatiron', minX: 41.5, maxX: 50.5, minZ: 58, maxZ: 66 });
  list.push({ label: 'landmark:skydome', minX: -67, maxX: -49, minZ: 78, maxZ: 94 });
  list.push({ label: 'landmark:legislature', minX: -28.5, maxX: -11.5, minZ: -56.5, maxZ: -47.5 });
  return list;
}

function isInsideAny(x: number, z: number, boxes: StaticBox[]): string | null {
  for (const c of boxes) {
    if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) {
      return c.label;
    }
  }
  return null;
}

describe('Comprehensive Side Quests & Optional Activities Audit', () => {
  const staticColliders = getStaticColliders();
  const npcMap = new Map(NPCS.map((n) => [n.id, n]));
  const itemMap = new Map(COLLECTIBLES.map((i) => [i.id, i]));
  const coalMap = new Map(COALBUCKET_ENTRIES.map((e) => [e.id, e]));
  const buildingIds = new Set(BUILDINGS.map((b) => b.id));
  const districtIds = new Set(DISTRICTS.map((d) => d.id));
  const validAspects = new Set<OccultAspect>(['will', 'fluid', 'fascination', 'matter', 'silence']);

  it('1. Audits ALL 56 Minor Arcana side quests (structure, NPCs, items, hints, riddles, standalone finishability)', () => {
    const issues: string[] = [];

    expect(MINOR_ARCANA).toHaveLength(56);
    const ids = new Set(MINOR_ARCANA.map((c) => c.id));
    if (ids.size !== 56) issues.push(`Duplicate Minor Arcana IDs: unique=${ids.size}`);

    const suitCounts = { wands: 0, cups: 0, swords: 0, disks: 0 };
    let cardsWithRequiredItems = 0;
    let totalChickenCost = 0;
    const maxAspectReq: Record<OccultAspect, number> = {
      will: 0,
      fluid: 0,
      fascination: 0,
      matter: 0,
      silence: 0
    };

    for (const card of MINOR_ARCANA) {
      if (card.suit in suitCounts) {
        suitCounts[card.suit as keyof typeof suitCounts]++;
      } else {
        issues.push(`${card.id}: invalid suit ${card.suit}`);
      }

      const npc = npcMap.get(card.quest.giverNpcId);
      if (!npc) {
        issues.push(`${card.id}: invalid giverNpcId "${card.quest.giverNpcId}"`);
      } else {
        if (!npc.assignedCardIds.includes(card.id)) {
          issues.push(`${card.id}: giver NPC "${npc.id}" assignedCardIds missing card`);
        }
        if (npc.locationType === 'building') {
          if (card.quest.locationType !== 'building' || card.quest.locationId !== npc.buildingId) {
            issues.push(
              `${card.id}: quest location (${card.quest.locationType}:${card.quest.locationId}) mismatches building NPC ${npc.id} (${npc.buildingId})`
            );
          }
        } else {
          if (card.quest.locationType === 'building') {
            issues.push(`${card.id}: quest locationType=building but giver NPC ${npc.id} is on street`);
          }
          const dist = Math.hypot(card.quest.x - npc.x, card.quest.z - npc.z);
          if (dist > 12) {
            issues.push(
              `${card.id}: quest coords (${card.quest.x},${card.quest.z}) far (${dist.toFixed(1)}m) from street NPC ${npc.id} (${npc.x},${npc.z})`
            );
          }
        }
      }

      if (card.quest.locationType === 'building' && !buildingIds.has(card.quest.locationId as any)) {
        issues.push(`${card.id}: invalid building locationId "${card.quest.locationId}"`);
      }
      if (card.quest.locationType === 'district' && !districtIds.has(card.quest.locationId as any)) {
        issues.push(`${card.id}: invalid district locationId "${card.quest.locationId}"`);
      }

      const choices = card.quest.riddleChoices;
      if (!Array.isArray(choices) || choices.length < 2) {
        issues.push(`${card.id}: fewer than 2 riddleChoices`);
      } else {
        const correctCount = choices.filter((c) => c.correct).length;
        if (correctCount !== 1) {
          issues.push(`${card.id}: expected 1 correct riddle choice, found ${correctCount}`);
        }
        for (let i = 0; i < choices.length; i++) {
          if (!choices[i].label?.trim()) issues.push(`${card.id}: empty riddle choice[${i}].label`);
          if (!choices[i].response?.trim()) issues.push(`${card.id}: empty riddle choice[${i}].response`);
        }
      }

      if (card.quest.requiredItemIds && card.quest.requiredItemIds.length > 0) {
        cardsWithRequiredItems++;
        for (const itemId of card.quest.requiredItemIds) {
          const item = itemMap.get(itemId);
          if (!item) {
            issues.push(`${card.id}: requiredItemId "${itemId}" does not exist in COLLECTIBLES`);
          } else if (item.spawnLocations.length === 0) {
            issues.push(`${card.id}: requiredItemId "${itemId}" has 0 world spawns`);
          }
        }
      }

      if (!coalMap.has(card.quest.coalbucketHintId)) {
        issues.push(`${card.id}: missing coalbucketHintId "${card.quest.coalbucketHintId}"`);
      }

      for (const [asp, need] of Object.entries(card.quest.requiredAspects)) {
        if (!validAspects.has(asp as OccultAspect)) {
          issues.push(`${card.id}: invalid aspect "${asp}"`);
        } else if (typeof need !== 'number' || !Number.isFinite(need) || need < 0) {
          issues.push(`${card.id}: invalid aspect value ${asp}=${need}`);
        } else {
          maxAspectReq[asp as OccultAspect] = Math.max(maxAspectReq[asp as OccultAspect], need);
        }
      }

      totalChickenCost += card.quest.chickenCost ?? 0;
    }

    // Solve ALL 56 Minor Arcana standalone (0 Majors collected)
    const store = new GameStore(createInitialSaveState());
    store.startGame();
    for (const item of COLLECTIBLES) {
      item.spawnLocations.forEach((_, idx) => {
        store.collectWorldItem(`${item.id}@${idx}`, item.id);
      });
    }
    for (const b of BUILDINGS) {
      store.performBuildingMiracle(b.id);
    }

    const allMissions = [...POULTRY_SIDE_MISSIONS, ...EXTRA_POULTRY_MISSIONS];
    let missionCursor = 0;

    for (const card of store.minorCards) {
      let req = store.checkRitualRequirements(card.id);
      if (req.blockedByMajorOrder) {
        issues.push(`${card.id}: unexpectedly blockedByMajorOrder`);
      }
      if (req.missingAspects.length > 0) {
        issues.push(`${card.id}: unachievable aspects before Majors: ${JSON.stringify(req.missingAspects)}`);
        continue;
      }
      while (req.missingChicken > 0) {
        const m = allMissions[missionCursor % allMissions.length];
        missionCursor++;
        store.completePoultryMission(m.id, 0);
        req = store.checkRitualRequirements(card.id);
      }

      const wrongIdx = card.quest.riddleChoices.findIndex((c) => !c.correct);
      const chickenBeforeWrong = store.state.chickenCount;
      const wrongRes = store.attemptCardRitual(card.id, wrongIdx);
      if (wrongRes.ok) issues.push(`${card.id}: wrong choice index ${wrongIdx} succeeded!`);
      if (store.state.chickenCount !== chickenBeforeWrong) {
        issues.push(`${card.id}: wrong choice consumed chicken!`);
      }

      const correctIdx = card.quest.riddleChoices.findIndex((c) => c.correct);
      const res = store.attemptCardRitual(card.id, correctIdx);
      if (!res.ok) {
        issues.push(`${card.id}: correct choice failed: ${res.response}`);
      }

      const dup = store.attemptCardRitual(card.id, correctIdx);
      if (dup.ok) issues.push(`${card.id}: allowed double completion!`);
    }

    expect(suitCounts).toEqual({ wands: 14, cups: 14, swords: 14, disks: 14 });
    expect(store.getMinorCollectedCount()).toBe(56);
    expect(issues).toEqual([]);
  });

  it('2. Audits ALL Midnight Poultry Errands & $14 CAD Poultry Sales', () => {
    const issues: string[] = [];
    const allMissions = [...POULTRY_SIDE_MISSIONS, ...EXTRA_POULTRY_MISSIONS];
    const idSet = new Set<string>();

    const store = new GameStore(createInitialSaveState());
    store.startGame();

    for (const m of allMissions) {
      if (idSet.has(m.id)) issues.push(`Duplicate poultry mission ID: ${m.id}`);
      idSet.add(m.id);
      if (!m.title?.trim()) issues.push(`${m.id}: empty title`);
      if (!m.prompt?.trim()) issues.push(`${m.id}: empty prompt`);
      if (!m.choices || m.choices.length === 0) {
        issues.push(`${m.id}: no choices`);
        continue;
      }

      for (let idx = 0; idx < m.choices.length; idx++) {
        const ch = m.choices[idx];
        if (!ch.label?.trim()) issues.push(`${m.id}[${idx}]: empty label`);
        if (!ch.outcome?.trim()) issues.push(`${m.id}[${idx}]: empty outcome`);
        if (!Number.isInteger(ch.rewardChicken) || ch.rewardChicken <= 0) {
          issues.push(`${m.id}[${idx}]: invalid rewardChicken=${ch.rewardChicken}`);
        }
        const before = store.state.chickenCount;
        const res = store.completePoultryMission(m.id, idx);
        if (!res.ok) issues.push(`${m.id}[${idx}]: completePoultryMission failed: ${res.message}`);
        if (res.reward !== ch.rewardChicken) {
          issues.push(`${m.id}[${idx}]: reward mismatch ${res.reward} vs ${ch.rewardChicken}`);
        }
        if (store.state.chickenCount !== before + ch.rewardChicken) {
          issues.push(`${m.id}[${idx}]: chickenCount did not increase by ${ch.rewardChicken}`);
        }
      }
    }

    expect(store.completePoultryMission('nonexistent_errand_999', 0).ok).toBe(false);

    const earnedChicken = store.state.chickenCount;
    const sellOne = store.sellPoultryForCash(1);
    expect(sellOne.ok).toBe(true);
    expect(sellOne.earned).toBe(14);
    expect(store.state.dollars).toBe(56);

    const remaining = store.state.chickenCount;
    const sellRest = store.sellPoultryForCash(remaining);
    expect(sellRest.ok).toBe(true);
    expect(sellRest.earned).toBe(remaining * 14);
    expect(store.state.chickenCount).toBe(0);
    expect(store.state.dollars).toBe(42 + earnedChicken * 14);

    const chickenItem = COLLECTIBLES.find((i) => i.category === 'chicken')!;
    const pickupStore = new GameStore(createInitialSaveState());
    pickupStore.collectWorldItem(`${chickenItem.id}@0`, chickenItem.id);
    const sellPicked = pickupStore.sellPoultryForCash(1);
    expect(sellPicked.ok).toBe(true);
    expect(sellPicked.earned).toBe(14);
    expect(pickupStore.state.dollars).toBe(56);

    expect(issues).toEqual([]);
  });

  it('3. Audits ALL 14 Building Miracles, doors, resonance bonuses, and plaques', () => {
    const issues: string[] = [];

    expect(BUILDINGS).toHaveLength(14);
    const idSet = new Set(BUILDINGS.map((b) => b.id));
    if (idSet.size !== 14) issues.push(`Duplicate building IDs: ${idSet.size}`);

    const store = new GameStore(createInitialSaveState());
    store.startGame();

    for (const b of BUILDINGS) {
      if (!districtIds.has(b.districtId)) {
        issues.push(`Building ${b.id}: invalid districtId ${b.districtId}`);
      }
      const door = getBuildingDoorPosition(b);
      const hit = isInsideAny(door.x, door.z, staticColliders);
      if (hit) issues.push(`Building ${b.id} door (${door.x},${door.z}) inside ${hit}`);
      if (!BUILDING_PLAQUES[b.id]) {
        issues.push(`Building ${b.id} missing BUILDING_PLAQUES entry`);
      }

      if (!b.miracleBonus) {
        issues.push(`Building ${b.id} missing miracleBonus`);
      }

      const aspectsOutsideBefore = store.getPlayerAspects();
      store.enterBuilding(b.id);
      expect(store.state.currentBuildingId).toBe(b.id);

      if (b.miracleBonus) {
        const aspectsInsideBefore = store.getPlayerAspects();
        if (aspectsInsideBefore[b.miracleBonus] !== aspectsOutsideBefore[b.miracleBonus] + 1) {
          issues.push(`Building ${b.id}: entering did not grant +1 ${b.miracleBonus} sanctuary resonance`);
        }
      }

      const m1 = store.performBuildingMiracle(b.id);
      if (!m1.ok) issues.push(`Building ${b.id} performBuildingMiracle failed: ${m1.message}`);
      const m2 = store.performBuildingMiracle(b.id);
      if (m2.ok) issues.push(`Building ${b.id} allowed performing miracle twice!`);

      store.exitBuilding();
      expect(store.state.currentBuildingId).toBeNull();

      if (b.miracleBonus) {
        const aspectsOutsideAfter = store.getPlayerAspects();
        if (aspectsOutsideAfter[b.miracleBonus] < aspectsOutsideBefore[b.miracleBonus] + 1) {
          issues.push(`Building ${b.id}: performing miracle did not grant permanent +1 ${b.miracleBonus} resonance`);
        }
      }
    }

    expect(store.state.miraclesPerformed).toHaveLength(14);
    expect(issues).toEqual([]);
  });

  it('4. Audits ALL Bookstores, Edgy Books, Produce Shops, Organic Produce (100% Vegetarian!) & Altar Shop Curios', () => {
    const issues: string[] = [];
    const allBookstores = [...BOOKSTORES, ...EXTRA_BOOKSTORES];
    const allBooks = [...EDGY_BOOKS, ...EXTRA_EDGY_BOOKS];
    const allProduce = [...ORGANIC_PRODUCE, ...EXTRA_ORGANIC_PRODUCE];

    const bsIds = new Set<string>();
    for (const bs of allBookstores) {
      if (bsIds.has(bs.id)) issues.push(`Duplicate bookstore ID: ${bs.id}`);
      bsIds.add(bs.id);
      const hit = isInsideAny(bs.x, bs.z, staticColliders);
      if (hit) issues.push(`Bookstore ${bs.id} (${bs.x},${bs.z}) inside ${hit}`);
      if (!BOOKSTORE_CHARACTERS[bs.id]) issues.push(`Bookstore ${bs.id} missing BOOKSTORE_CHARACTERS`);
    }
    for (const key of Object.keys(BOOKSTORE_CHARACTERS)) {
      if (!bsIds.has(key)) issues.push(`Orphan BOOKSTORE_CHARACTERS key: ${key}`);
    }

    const psIds = new Set<string>();
    for (const ps of PRODUCE_SHOPS) {
      if (psIds.has(ps.id)) issues.push(`Duplicate produce shop ID: ${ps.id}`);
      psIds.add(ps.id);
      const hit = isInsideAny(ps.x, ps.z, staticColliders);
      if (hit) issues.push(`Produce shop ${ps.id} (${ps.x},${ps.z}) inside ${hit}`);
    }

    // Check ALL 58 Books purchasable with poultry-earned cash
    const bookIds = new Set<string>();
    let totalBookCostCad = 0;
    const bookStore = new GameStore(createInitialSaveState());
    for (const book of allBooks) {
      if (bookIds.has(book.id)) issues.push(`Duplicate book ID: ${book.id}`);
      bookIds.add(book.id);
      const parsed = Math.round(parseFloat(book.dollarDisplay.replace(/[^0-9.]/g, '')));
      if (!Number.isFinite(parsed) || parsed <= 0) {
        issues.push(`Book ${book.id}: invalid dollarDisplay "${book.dollarDisplay}"`);
      }
      if (!Number.isInteger(book.chickenPrice) || book.chickenPrice <= 0) {
        issues.push(`Book ${book.id}: invalid chickenPrice=${book.chickenPrice}`);
      }
      totalBookCostCad += parsed;
    }
    const chickensNeededForBooks = Math.ceil((totalBookCostCad * 1.8) / 14);
    while (bookStore.state.chickenCount < chickensNeededForBooks) {
      bookStore.completePoultryMission(POULTRY_SIDE_MISSIONS[0].id, 0);
    }
    expect(bookStore.sellPoultryForCash(bookStore.state.chickenCount).ok).toBe(true);
    for (const book of allBooks) {
      const beforeCash = bookStore.state.dollars;
      const expectedCost = getDynamicBookPrice(book.dollarDisplay, book.chickenPrice, computeEconomyProgress(bookStore.state)).dollarCost;
      const res = bookStore.buyEdgyBook(book.id, 'cash');
      if (!res.ok) issues.push(`Book ${book.id} purchase failed: ${res.message}`);
      if (bookStore.state.dollars !== beforeCash - expectedCost) {
        issues.push(`Book ${book.id} wrong CAD deducted`);
      }
      if (bookStore.buyEdgyBook(book.id).ok) issues.push(`Book ${book.id} allowed double purchase!`);
    }

    // Check ALL 30 Produce items: 100% vegetarian food (names + descriptions) & purchasable with poultry-earned cash
    const nonVegFoodRegex =
      /\b(beef|pork|bacon|ham|sausage|steak|veal|lamb|mutton|venison|chicken|poultry|turkey|duck|goose|fish|salmon|tuna|trout|cod|sardine|anchov\w*|shrimp|prawn|lobster|crab|oyster|clam|mussel|squid|octopus|calamari|meat|bone\s*broth|gelatin|lard|tallow|suet|prosciutto|salami|chorizo|pepperoni|foie\s*gras|caviar|jerky|brisket|pastrami|bologna|oxtail|tripe|gizzard|pancetta)\b/i;

    const prodIds = new Set<string>();
    let totalProduceCostCad = 0;
    const prodStore = new GameStore(createInitialSaveState());

    for (const ps of PRODUCE_SHOPS) {
      const text = `${ps.name} ${ps.streetLabel}`;
      const m = text.match(nonVegFoodRegex);
      if (m) issues.push(`ProduceShop ${ps.id} non-vegetarian match "${m[0]}"`);
    }

    for (const prod of allProduce) {
      if (prodIds.has(prod.id)) issues.push(`Duplicate produce ID: ${prod.id}`);
      prodIds.add(prod.id);
      const parsed = Math.round(parseFloat(prod.priceTag.replace(/[^0-9.]/g, '')));
      if (!Number.isFinite(parsed) || parsed <= 0) {
        issues.push(`Produce ${prod.id}: invalid priceTag "${prod.priceTag}"`);
      }
      if (!Number.isInteger(prod.chickenPrice) || prod.chickenPrice <= 0) {
        issues.push(`Produce ${prod.id}: invalid chickenPrice=${prod.chickenPrice}`);
      }
      totalProduceCostCad += parsed;

      // Food item name & description must have ZERO non-vegetarian foods/ingredients
      const foodText = `${prod.name} ${prod.description}`;
      const m = foodText.match(nonVegFoodRegex);
      if (m) issues.push(`Produce ${prod.id} (${prod.name}) non-vegetarian item/ingredient "${m[0]}"`);
    }

    const chickensNeededForProd = Math.ceil((totalProduceCostCad * 1.8) / 14);
    while (prodStore.state.chickenCount < chickensNeededForProd) {
      prodStore.completePoultryMission(POULTRY_SIDE_MISSIONS[0].id, 0);
    }
    expect(prodStore.sellPoultryForCash(prodStore.state.chickenCount).ok).toBe(true);
    for (const prod of allProduce) {
      const beforeCash = prodStore.state.dollars;
      const expectedCost = getDynamicProducePrice(prod.priceTag, prod.chickenPrice, computeEconomyProgress(prodStore.state)).dollarCost;
      const res = prodStore.buyOrganicProduce(prod.id, 'cash');
      if (!res.ok) issues.push(`Produce ${prod.id} purchase failed: ${res.message}`);
      if (prodStore.state.dollars !== beforeCash - expectedCost) {
        issues.push(`Produce ${prod.id} wrong CAD deducted`);
      }
      if (prodStore.buyOrganicProduce(prod.id).ok) issues.push(`Produce ${prod.id} allowed double purchase!`);
    }

    // Also audit ALL altar shop items (COLLECTIBLES with isShopItem: true) — zero meat/chicken sold!
    const shopStore = new GameStore(createInitialSaveState());
    const shopItems = shopStore.getShopItems();
    for (const si of shopItems) {
      if (si.category === 'chicken') issues.push(`Shop item ${si.id} is chicken — Dillon never buys poultry!`);
      const price = si.chickenPrice ?? 1;
      while (shopStore.state.chickenCount < price) {
        shopStore.completePoultryMission(POULTRY_SIDE_MISSIONS[0].id, 0);
      }
      const res = shopStore.buyShopItem(si.id);
      if (!res.ok) issues.push(`Shop item ${si.id} failed buyShopItem: ${res.message}`);
      if (shopStore.buyShopItem(si.id).ok) issues.push(`Shop item ${si.id} allowed double buy!`);
    }

    expect(issues).toEqual([]);
  });

  it('5. Audits ALL 34 Extra Wanderers, 48 Thelema Overtalk Variants, Sweatshop Shift Laments, & Immaculate Lady Devotions', () => {
    const issues: string[] = [];
    const allCardIds = new Set([...MAJOR_ARCANA, ...MINOR_ARCANA].map((c) => c.id));

    expect(EXTRA_WANDERERS.length).toBeGreaterThanOrEqual(30);
    const wIds = new Set<string>();
    for (const w of EXTRA_WANDERERS) {
      if (wIds.has(w.id)) issues.push(`Duplicate wanderer ID: ${w.id}`);
      wIds.add(w.id);
      if (!allCardIds.has(w.relatedArcanaId)) {
        issues.push(`Wanderer ${w.id}: invalid relatedArcanaId "${w.relatedArcanaId}"`);
      }
      const maxLakeZ = w.id === 'wanderer_non_fisherman' ? WORLD_BOUNDS.lakeStartZ + 0.2 : WORLD_BOUNDS.lakeStartZ - 3;
      if (
        w.pos.x < WORLD_BOUNDS.minX ||
        w.pos.x > WORLD_BOUNDS.maxX ||
        w.pos.z < WORLD_BOUNDS.minZ ||
        w.pos.z >= maxLakeZ
      ) {
        issues.push(`Wanderer ${w.id}: out of bounds (${w.pos.x},${w.pos.z})`);
      }
      const hit = isInsideAny(w.pos.x, w.pos.z, staticColliders);
      if (hit) issues.push(`Wanderer ${w.id} (${w.pos.x},${w.pos.z}) inside ${hit}`);
      for (const field of [
        'name',
        'title',
        'greeting',
        'ramblingTheory',
        'questNudge',
        'dillonAttempt',
        'interruption',
        'dillonSigh',
        'quote',
        'quoteAuthor'
      ] as const) {
        if (!w[field]?.trim()) issues.push(`Wanderer ${w.id}: empty ${field}`);
      }
    }

    // 48 Thelema Overtalk Variants + Topics + Spots
    expect(THELEMA_OVERTALK_VARIANTS).toHaveLength(48);
    const tvIds = new Set<string>();
    for (const v of THELEMA_OVERTALK_VARIANTS) {
      if (tvIds.has(v.id)) issues.push(`Duplicate Thelema variant ID: ${v.id}`);
      tvIds.add(v.id);
      if (v.cascade.length !== 6) issues.push(`Thelema variant ${v.id}: cascade length ${v.cascade.length}`);
      if (!v.eventTitle?.trim() || !v.mundaneSpark?.trim() || !v.dillonAttempt?.trim() || !v.cutOffBy?.trim() || !v.realCrowleyContrast?.trim()) {
        issues.push(`Thelema variant ${v.id}: empty required field`);
      }
    }
    const allThelemaTopics = [...THELEMA_NIGHT_TOPICS, ...EXTRA_THELEMA_NIGHT_TOPICS];
    const topicIds = new Set<string>();
    for (const t of allThelemaTopics) {
      if (topicIds.has(t.id)) issues.push(`Duplicate Thelema topic ID: ${t.id}`);
      topicIds.add(t.id);
    }
    for (const spot of THELEMA_GATHERING_SPOTS) {
      const hit = isInsideAny(spot.x, spot.z, staticColliders);
      if (hit) issues.push(`Thelema spot ${spot.name} (${spot.x},${spot.z}) inside ${hit}`);
    }

    // Sweatshop Shift Laments
    const store = new GameStore(createInitialSaveState());
    const initialShifts = store.state.sweatshopShiftsLogged;
    for (let i = 0; i < SWEATSHOP_LAMENTS.length + 3; i++) {
      const beforeChicken = store.state.chickenCount;
      const res = store.logSweatshopShift();
      if (!res.bonusChicken || !res.message?.trim() || store.state.chickenCount !== beforeChicken + 1) {
        issues.push(`logSweatshopShift() failed on iteration ${i}`);
      }
    }
    expect(store.state.sweatshopShiftsLogged).toBe(initialShifts + SWEATSHOP_LAMENTS.length + 3);

    // Immaculate Lady Candle Devotions
    const benchHit = isInsideAny(IMMACULATE_LADY_BENCH_POS.x, IMMACULATE_LADY_BENCH_POS.z, staticColliders);
    if (benchHit) issues.push(`Immaculate Lady bench inside ${benchHit}`);
    const seenDevotions = new Set<string>();
    for (let i = 0; i < IMMACULATE_LADY_DEVOTIONS.length * 2; i++) {
      const res = store.lightCandleForImmaculateLady();
      if (res.count !== i + 1) issues.push(`lightCandleForImmaculateLady count mismatch at ${i}`);
      if (!res.devotion?.id || !res.devotion.title?.trim() || !res.devotion.reflection?.trim() || !res.devotion.candleVow?.trim()) {
        issues.push(`lightCandleForImmaculateLady empty devotion at ${i}`);
      }
      seenDevotions.add(res.devotion.id);
    }
    if (seenDevotions.size !== IMMACULATE_LADY_DEVOTIONS.length) {
      issues.push(`Immaculate Lady devotions visited ${seenDevotions.size}/${IMMACULATE_LADY_DEVOTIONS.length}`);
    }

    expect(issues).toEqual([]);
  });

  it('6. Deep cross-reference audit: interior NPC counts, collectible spawns, NPC hints, Disbar posts, spatial overlaps', () => {
    const issues: string[] = [];
    const warnings: string[] = [];
    const allCardIds = new Set([...MAJOR_ARCANA, ...MINOR_ARCANA].map((c) => c.id));

    // Check interior NPC count per building (InteriorScene uses roomW=24 -> max 2 NPCs safely inside [-10.5, 10.5])
    const npcsPerBuilding = new Map<string, string[]>();
    for (const npc of NPCS) {
      if (npc.locationType === 'building') {
        if (!npc.buildingId || !buildingIds.has(npc.buildingId)) {
          issues.push(`NPC ${npc.id}: invalid buildingId ${npc.buildingId}`);
        } else {
          const list = npcsPerBuilding.get(npc.buildingId) ?? [];
          list.push(npc.id);
          npcsPerBuilding.set(npc.buildingId, list);
        }
      } else {
        const hit = isInsideAny(npc.x, npc.z, staticColliders);
        if (hit) issues.push(`Street NPC ${npc.id} (${npc.x},${npc.z}) inside ${hit}`);
      }
      for (const topic of npc.dialogueTopics) {
        if (topic.unlocksHintId && !coalMap.has(topic.unlocksHintId)) {
          issues.push(`NPC ${npc.id} topic ${topic.id}: invalid unlocksHintId "${topic.unlocksHintId}"`);
        }
      }
    }
    for (const [bid, list] of npcsPerBuilding) {
      if (list.length > 2) {
        issues.push(`Building ${bid} has ${list.length} NPCs (${list.join(', ')}) — exceeds InteriorScene 2-NPC layout!`);
      }
    }

    // Check all COLLECTIBLES IDs & spawnLocations
    const cIds = new Set<string>();
    for (const item of COLLECTIBLES) {
      if (cIds.has(item.id)) issues.push(`Duplicate collectible ID: ${item.id}`);
      cIds.add(item.id);
      if (item.spawnLocations.length === 0 && !item.isShopItem) {
        issues.push(`Collectible ${item.id} has 0 spawns and is not a shop item!`);
      }
      for (const sp of item.spawnLocations) {
        if (sp.buildingId) {
          if (!buildingIds.has(sp.buildingId)) {
            issues.push(`Collectible ${item.id} spawn has invalid buildingId "${sp.buildingId}"`);
          }
        } else {
          const hit = isInsideAny(sp.x, sp.z, staticColliders);
          if (hit) issues.push(`Collectible ${item.id} street spawn (${sp.x},${sp.z}) inside ${hit}`);
        }
      }
    }

    // Check DISBAR_CHANNEL_POSTS relatedCardId
    for (const post of DISBAR_CHANNEL_POSTS) {
      if (post.relatedCardId && !allCardIds.has(post.relatedCardId)) {
        issues.push(`Disbar post by ${post.author} has invalid relatedCardId "${post.relatedCardId}"`);
      }
    }

    // Check INTERRUPTED_EXPLANATIONS keys
    for (const npcId of Object.keys(INTERRUPTED_EXPLANATIONS)) {
      if (!npcMap.has(npcId)) {
        issues.push(`INTERRUPTED_EXPLANATIONS has unknown npcId "${npcId}"`);
      }
    }

    // Check spatial overlaps between wanderers, street NPCs, bookstores, produce shops (< 2.0m)
    const points: { label: string; x: number; z: number }[] = [];
    for (const npc of NPCS) {
      if (npc.locationType === 'street') points.push({ label: `npc:${npc.id}`, x: npc.x, z: npc.z });
    }
    for (const w of EXTRA_WANDERERS) {
      points.push({ label: `wanderer:${w.id}`, x: w.pos.x, z: w.pos.z });
    }
    for (const bs of [...BOOKSTORES, ...EXTRA_BOOKSTORES]) {
      points.push({ label: `bookstore:${bs.id}`, x: bs.x, z: bs.z });
    }
    for (const ps of PRODUCE_SHOPS) {
      points.push({ label: `produce:${ps.id}`, x: ps.x, z: ps.z });
    }
    points.push({ label: 'immaculate_lady_bench', x: IMMACULATE_LADY_BENCH_POS.x, z: IMMACULATE_LADY_BENCH_POS.z });

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = Math.hypot(points[i].x - points[j].x, points[i].z - points[j].z);
        if (d < 2.2) {
          warnings.push(`Tight overlap (${d.toFixed(2)}m): ${points[i].label} vs ${points[j].label}`);
        }
      }
    }

    expect(COLLECTIBLES).toHaveLength(57);
    expect(COLLECTIBLES.filter((i) => i.isShopItem).length).toBeGreaterThanOrEqual(8);
    expect(warnings).toEqual([]);
    expect(issues).toEqual([]);
  });
});
