// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import {
  MODEST_MOUSE_QUEST_ID,
  MODEST_MOUSE_ENTITY_ID,
  MODEST_MOUSE_RAT_IDX,
  QUEST_NAMED_MICE,
  MUSICIAN_MODEST_MOUSE_HINTS,
  MODEST_MOUSE_REWARD_BOOK,
  getQuestNamedMouseByRatIdx
} from '../src/data/modestMouseQuest';
import { getSecretQuestById, SECRET_QUESTS } from '../src/data/secretQuests';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { getGenericDaytimeName, getDisplayNameForPhase } from '../src/data/daytimeMundaneDialogues';
import { THELEMAPEDIA_ENTRIES, filterThelemapediaEntries } from '../src/data/thelemapediaIndex';
import { renderThelemapediaOverlay } from '../src/ui/ThelemapediaOverlay';
import { SLOP_TORONTO_LANDMARKS } from '../src/data/slopTorontoSkyline';

describe('Modest Mouse Secret Questline, Quest Tracking/Abandonment & Build 106 Regressions', () => {
  let store: GameStore;

  beforeEach(() => {
    store = new GameStore(createInitialSaveState());
  });

  it('defines the Modest Mouse secret quest with Neil Old as giver, 4 informant mice, 1 rude Modest Mouse, and the Planet-Earth-Computer book reward', () => {
    const sq = getSecretQuestById(MODEST_MOUSE_QUEST_ID);
    expect(sq).toBeTruthy();
    expect(sq!.giverNpcId).toBe('wanderer_neil_old');
    expect(sq!.steps).toHaveLength(3);
    expect(sq!.rewardBook.id).toBe(MODEST_MOUSE_REWARD_BOOK.id);
    expect(sq!.rewardBook.synopsis.toLowerCase()).toContain('computer');
    expect(sq!.rewardBook.synopsis.toLowerCase()).toContain('ultimate question');

    expect(QUEST_NAMED_MICE).toHaveLength(5);
    const informants = QUEST_NAMED_MICE.filter((m) => !m.isModestMouse);
    const modestOnes = QUEST_NAMED_MICE.filter((m) => m.isModestMouse);
    expect(informants).toHaveLength(4);
    expect(modestOnes).toHaveLength(1);
    expect(modestOnes[0].ratIdx).toBe(MODEST_MOUSE_RAT_IDX);
    expect(getQuestNamedMouseByRatIdx(MODEST_MOUSE_RAT_IDX)?.isModestMouse).toBe(true);
    // Rude & annoying personality verified
    expect(modestOnes[0].openingLine.toLowerCase()).toMatch(/soggy boots|superior|exhausting/);

    // Other musicians have hints pointing toward the named street mice
    const musicianHintIds = Object.keys(MUSICIAN_MODEST_MOUSE_HINTS);
    expect(musicianHintIds.length).toBeGreaterThanOrEqual(3);
    for (const id of musicianHintIds) {
      expect(EXTRA_WANDERERS.some((w) => w.id === id)).toBe(true);
      expect(MUSICIAN_MODEST_MOUSE_HINTS[id].reply.length).toBeGreaterThan(40);
    }
  });

  it('completes the full Modest Mouse quest flow from start -> confronting the rude mouse -> receiving the rare Planet Earth Computer book', () => {
    expect(store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID)).toBe('not_started');
    expect(store.getActiveSecretQuestStep(MODEST_MOUSE_QUEST_ID)).toBe(1);

    // 1. Accept quest from Neil Old
    expect(store.startSecretQuest(MODEST_MOUSE_QUEST_ID)).toBe(true);
    expect(store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID)).toBe('active');
    expect(store.getActiveSecretQuestStep(MODEST_MOUSE_QUEST_ID)).toBe(2);
    expect(store.state.activeSecretQuestId).toBe(MODEST_MOUSE_QUEST_ID);
    expect(store.state.trackedQuestKind).toBe('secret');

    // Cannot complete before confronting the rude Modest Mouse
    const premature = store.completeSecretQuest(MODEST_MOUSE_QUEST_ID);
    expect(premature.ok).toBe(false);

    // 2. Confront the rude "Modest" Mouse in Toronno -> completes quest & grants the rare Planet-Earth-Computer book!
    const done = store.interactSecretWorldEntity(MODEST_MOUSE_ENTITY_ID);
    expect(done.ok).toBe(true);
    expect(store.getActiveSecretQuestStep(MODEST_MOUSE_QUEST_ID)).toBe(3);
    expect(store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID)).toBe('completed');
    expect(store.state.unlockedSecretBookIds).toContain(MODEST_MOUSE_REWARD_BOOK.id);

    // Interacting again is cleanly idempotent
    const repeat = store.interactSecretWorldEntity(MODEST_MOUSE_ENTITY_ID);
    expect(repeat.ok).toBe(true);

    // Quest completion audit verifies secret completion & reward book integrity
    const audit = store.getQuestCompletionAudit();
    expect(audit.secretDone).toBe(1);
    expect(audit.secretTotal).toBe(SECRET_QUESTS.length);
    expect(audit.allSecretsValid).toBe(true);
  });

  it('supports tracking, untracking, abandoning, and ALWAYS re-picking Main, Side, and Secret quests cleanly', () => {
    const firstMajor = store.majorCards[0];
    const firstMinor = store.minorCards[0];

    // Track Main -> Untrack -> Re-track Side -> Abandon Side -> Re-pick Side
    expect(store.trackQuestCard(firstMajor.id)).toBe(true);
    expect(store.state.trackedQuestKind).toBe('card');
    expect(store.state.activeQuestCardId).toBe(firstMajor.id);

    store.untrackCurrentQuest();
    expect(store.state.trackedQuestKind).toBe('none');

    expect(store.trackQuestCard(firstMinor.id)).toBe(true);
    expect(store.state.trackedQuestKind).toBe('card');
    expect(store.state.activeQuestCardId).toBe(firstMinor.id);

    expect(store.abandonQuestCard(firstMinor.id)).toBe(true);
    expect(store.state.abandonedQuestCardIds).toContain(firstMinor.id);
    expect(store.state.activeQuestCardId).toBeNull();

    // Always possible to pick up abandoned quest again!
    expect(store.trackQuestCard(firstMinor.id)).toBe(true);
    expect(store.state.abandonedQuestCardIds).not.toContain(firstMinor.id);
    expect(store.state.activeQuestCardId).toBe(firstMinor.id);

    // Secret quest: Start -> Abandon -> Re-pick!
    expect(store.startSecretQuest(MODEST_MOUSE_QUEST_ID)).toBe(true);
    expect(store.abandonSecretQuest(MODEST_MOUSE_QUEST_ID)).toBe(true);
    expect(store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID)).toBe('not_started');
    expect(store.state.abandonedSecretQuestIds).toContain(MODEST_MOUSE_QUEST_ID);

    expect(store.trackSecretQuest(MODEST_MOUSE_QUEST_ID)).toBe(true);
    expect(store.getSecretQuestStatus(MODEST_MOUSE_QUEST_ID)).toBe('active');
    expect(store.state.abandonedSecretQuestIds).not.toContain(MODEST_MOUSE_QUEST_ID);
    expect(store.state.trackedQuestKind).toBe('secret');
  });

  it('generates generic ordinary First+Last daytime names for every NPC after the Real End', () => {
    const n1 = getGenericDaytimeName('npc_crowley_librarian');
    const n2 = getGenericDaytimeName('wanderer_neil_old');
    expect(n1).toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+$/);
    expect(n2).toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+$/);
    expect(getDisplayNameForPhase('npc_crowley_librarian', 'Brother Malachi', 'exploring_night')).toBe('Brother Malachi');
    expect(getDisplayNameForPhase('npc_crowley_librarian', 'Brother Malachi', 'modern_toronto')).toBe(n1);
  });

  it('defaults Thelemapedia to the LIVE web view while keeping the full built-in offline archive toggleable', () => {
    expect(THELEMAPEDIA_ENTRIES.length).toBeGreaterThanOrEqual(30);
    expect(filterThelemapediaEntries('418').length).toBeGreaterThan(0);
    expect(filterThelemapediaEntries('Tzaddi').length).toBeGreaterThan(0);
    const html = renderThelemapediaOverlay('', 'main-page', '');
    expect(html).toContain('Built-In Offline Archive');
    expect(html).toContain('thelemapedia-reader-wrap is-hidden');
    expect(html).toContain('data-thelemapedia-iframe');
  });

  it('sizes New City Hall collider depth to cover the full curved towers, podium, and TORONNO sign', () => {
    const cityHall = SLOP_TORONTO_LANDMARKS.find((lm) => lm.id === 'new_city_hall');
    expect(cityHall).toBeTruthy();
    // The sign projects 5.4 plus half its thickness from the 12.2-unit podium.
    const scale = cityHall!.width / 12.2;
    expect(cityHall!.depth / 2).toBeGreaterThanOrEqual((5.4 + .175) * scale);
  });
});
