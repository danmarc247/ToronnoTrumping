import { GameStore } from './gameState';
import { COLLECTIBLES } from '../data/collectibles';
import { BUILDINGS } from '../data/worldMap';
import { BOOKSTORES, EDGY_BOOKS, ORGANIC_PRODUCE, POULTRY_SIDE_MISSIONS, PRODUCE_SHOPS } from '../data/shopsAndEvents';
import { SECRET_QUESTS } from '../data/secretQuests';
import { STREET_WANDERERS } from '../data/extraWanderers';
import { ANDY_RYAN_WANDERER_ID } from '../data/andyRyanLandlord';

type Position = { x: number; z: number };
export type WalkthroughStep = Position & {
  label: string;
  audit: ReturnType<GameStore['getQuestCompletionAudit']>;
  finished: boolean;
};

function requireSuccess(result: { ok: boolean; message: string }) {
  if (!result.ok) throw new Error(result.message);
}

// No live store, scene, save slots or callbacks. Dropping this iterator cancels the run.
export function* fullWalkthrough(mouse?: Position | null): Generator<WalkthroughStep> {
  const game = new GameStore(undefined, 'memory');
  game.startGame();
  const port = ({x,z}: Position) => game.setPlayerPosition(x,z);
  const step = (label: string): WalkthroughStep => ({
    label, x: game.state.playerX, z: game.state.playerZ,
    audit: game.getQuestCompletionAudit(), finished: game.state.endingSeen
  });
  let errand = 0;
  function stock(count: number) {
    while (game.state.chickenCount < count) {
      const mission = POULTRY_SIDE_MISSIONS[errand++ % POULTRY_SIDE_MISSIONS.length];
      const before = game.state.chickenCount;
      const result = game.completePoultryMission(mission.id, 0);
      if (!result.ok || game.state.chickenCount <= before) throw new Error(mission.title);
    }
  }
  yield step('Fresh game');
  for (const item of COLLECTIBLES) {
    for (const [index, pos] of item.spawnLocations.entries()) {
      port(pos);
      if (!game.collectWorldItem(`${item.id}@${index}`, item.id)) throw new Error(item.id);
    }
    if (item.spawnLocations.length) yield step(`Collect · ${item.name}`);
  }
  const visit = (building: typeof BUILDINGS[number]) => {
    port(building);
    game.enterBuilding(building.id);
    requireSuccess(game.performBuildingMiracle(building.id));
    game.exitBuilding();
  };
  for (const building of BUILDINGS) {
    if (building.id === 'citadel') continue;
    visit(building);
    yield step(building.name);
  }
  for (const card of [...game.majorCards, ...game.minorCards]) {
    const quest = card.quest;
    const giver = game.npcMap.get(quest.giverNpcId);
    if (!giver) throw new Error(quest.giverNpcId);
    if (giver.buildingId === 'citadel' && !game.state.miraclesPerformed.includes('citadel')) {
      if (!game.isCitadelUnlocked()) throw new Error('Citadel locked');
      visit(BUILDINGS.find(b => b.id === 'citadel')!);
    }
    port(quest);
    if (giver.buildingId) game.enterBuilding(giver.buildingId);
    game.recordSpokenNpc(giver.id);
    game.discoverQuest(card.id);
    game.trackQuestCard(card.id);
    stock(quest.chickenCost ?? 0);
    const answer = quest.riddleChoices.findIndex(choice => choice.correct);
    const result = game.attemptCardRitual(card.id, answer);
    if (!result.ok) throw new Error(`${card.title} · ${result.response}`);
    if (giver.buildingId) game.exitBuilding();
    yield step(`${giver.name} · ${card.title}`);
  }
  if (!game.state.treeAwakenedSeen || !game.isReadyToScatterArcana()) throw new Error('Deck milestones incomplete');
  for (const quest of SECRET_QUESTS) {
    port(quest.giverPos);
    game.recordSpokenNpc(quest.giverNpcId);
    if (!game.startSecretQuest(quest.id)) throw new Error(quest.title);
    yield step(`${quest.giverNpcName} · ${quest.shortTitle}`);
    const req = quest.errand;
    stock(req.poultryCost ?? 0);
    for (const book of EDGY_BOOKS) {
      if (game.state.ownedBookIds.length >= (req.minOwnedBooks ?? 0)) break;
      if (game.state.ownedBookIds.includes(book.id)) continue;
      port(BOOKSTORES[0]);
      stock(12);
      requireSuccess(game.buyEdgyBook(book.id, 'barter'));
      yield step(book.title);
    }
    for (const food of ORGANIC_PRODUCE) {
      if (game.getWholesomeProduceCount() >= (req.produceCost ?? 0)) break;
      if (food.isTomato || game.state.ownedProduceIds.includes(food.id)) continue;
      port(PRODUCE_SHOPS[0]);
      stock(6);
      requireSuccess(game.buyOrganicProduce(food.id, 'barter'));
      yield step(food.name);
    }
    if (req.requiresWorldEntity) {
      const target = quest.worldEntity?.pos ?? (quest.id === 'secret_modest_mouse' ? mouse : null);
      if (!target) throw new Error(`Missing target · ${quest.title}`);
      port(target);
      requireSuccess(game.interactSecretWorldEntity(req.requiresWorldEntity));
      yield step(quest.worldEntity?.name ?? 'The Modest Mouse');
    }
    if (game.getSecretQuestStatus(quest.id) !== 'completed') {
      port(quest.giverPos);
      if (req.requiresOathChoice) {
        const oath = quest.oathChoices?.find(c => c.isSolemnOath);
        if (!oath) throw new Error(quest.title);
        yield step(oath.label);
      }
      requireSuccess(game.completeSecretQuest(quest.id));
    }
    yield step(quest.rewardBook.title);
  }
  if (!game.getQuestCompletionAudit().allComplete) throw new Error('Incomplete quest audit');
  const landlord = STREET_WANDERERS.find(w => w.id === ANDY_RYAN_WANDERER_ID)!;
  port(landlord.pos);
  game.recordSpokenNpc(landlord.id);
  requireSuccess(game.payDillonStoreRent());
  yield step('Bookshop lease signed');
  port({x: -36, z: 126});
  requireSuccess(game.confirmScatterArcanaIntoLakeAleister());
  yield step('Lake Aleister · Complete');
}
