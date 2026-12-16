// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SoundEngine } from '../src/audio/SoundEngine';
import { DISBAR_CHANNEL_POSTS } from '../src/data/coalbucketMajor';
import { EXTRA_DISBAR_POSTS } from '../src/data/disbarExpanded';
import { DILLON_NPC_EXCHANGES } from '../src/data/dillonDialogues';
import { EXTRA_NPC_DIALOGUES_A } from '../src/data/crowleyLoreExpandedA';
import { EXTRA_NPC_DIALOGUES_B } from '../src/data/crowleyLoreExpandedB';
import { getSecretQuestById } from '../src/data/secretQuests';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { GameStore, createInitialSaveState } from '../src/engine/gameState';
import type { GameSceneController } from '../src/scene/GameSceneController';
import { GameUI } from '../src/ui/GameUI';

function setup(...collectedCardIds: string[]) {
  const root = document.createElement('div');
  document.body.appendChild(root);
  const state = createInitialSaveState();
  state.phase = 'exploring_night';
  state.collectedCardIds = collectedCardIds;
  delete state.spokenNpcIds;
  const store = new GameStore(state);
  const cueSpeech = vi.fn();
  const pointWayTo = vi.fn();
  const ui = new GameUI(
    root,
    store,
    { getActiveThelemaSpot: () => null, syncProgressVisuals: vi.fn(), cueSpeech, pointWayTo } as unknown as GameSceneController,
    { unlock: vi.fn(), setMode: vi.fn(), playDisbarPing: vi.fn() } as unknown as SoundEngine
  );
  const click = (selector: string) => {
    const control = root.querySelector<HTMLElement>(selector);
    expect(control, selector).not.toBeNull();
    control!.click();
  };
  return { root, store, ui, click, cueSpeech, pointWayTo };
}

function selectConversationAsides(root: HTMLElement, click: (selector: string) => void) {
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-action="ask-npc-relation"]'), (button) => button.dataset.target);
  for (const target of targets) {
    click(`[data-action="ask-npc-relation"][data-target="${target}"]`);
    click('[data-action="conversation-back"]');
  }
  if (root.querySelector('[data-action="wanderer-cinema"]')) {
    click('[data-action="wanderer-cinema"]');
    click('[data-action="wanderer-cinema-back"]');
  }
  if (root.querySelector('[data-action="say-93-greeting"]')) {
    click('[data-action="say-93-greeting"]');
    click('[data-action="dialog-turn-next"]');
    click('[data-action="wanderer-aside-back"]');
  }
  for (const prefix of ['npc', 'wanderer']) {
    if (root.querySelector(`[data-action="${prefix}-whisper-probe"]`)) {
      click(`[data-action="${prefix}-whisper-probe"]`);
      click(`[data-action="${prefix}-whisper-clear"]`);
    }
  }
}

function unlockWandererArchive(root: HTMLElement, click: (selector: string) => void) {
  expect(root.querySelector('[data-action="conversation-archive"]')).toBeNull();
  while (root.querySelector('[data-action="wanderer-beat-next"]')) click('[data-action="wanderer-beat-next"]');
  selectConversationAsides(root, click);
  click('[data-action="wanderer-stage"][data-mode="hint"]');
  for (let topic = 0; topic < 2; topic++) {
    while (root.querySelector('[data-action="wanderer-beat-next"]')) click('[data-action="wanderer-beat-next"]');
    click('[data-action="wanderer-hint-next"]');
  }
  expect(root.querySelector('[data-action="conversation-archive"]')).toBeNull();
  while (root.querySelector('[data-action="wanderer-beat-next"]')) click('[data-action="wanderer-beat-next"]');
  click('[data-action="wanderer-stage"][data-stage="interrupted"]');
}

beforeEach(() => {
  vi.stubGlobal('localStorage', {
    getItem: vi.fn(() => null),
    setItem: vi.fn(),
    removeItem: vi.fn()
  });
});

afterEach(() => {
  document.body.replaceChildren();
  vi.unstubAllGlobals();
});

describe('conversation archives', () => {
  it('lets an NPC and a wanderer replay dialogue without changing their live conversation or the save', () => {
    const { root, store, ui, click } = setup('major_21');
    const card = store.cardMap.get('major_21')!;
    const npc = store.npcMap.get(card.quest.giverNpcId)!;
    const wanderer = EXTRA_WANDERERS.find((entry) => entry.id === 'wanderer_mesmer_eyes')!;
    ui.openNpc(npc.id);
    expect(root.querySelector('[data-action="conversation-archive"]')).toBeNull();
    while (root.querySelector('[data-action="npc-beat-next"]')) click('[data-action="npc-beat-next"]');
    selectConversationAsides(root, click);
    click('[data-action="npc-stage"][data-stage="talk"]');
    for (const topic of npc.dialogueTopics) {
      click(`[data-action="npc-topic"][data-topic="${topic.id}"]`);
    }
    const insightCount = [DILLON_NPC_EXCHANGES, EXTRA_NPC_DIALOGUES_A, EXTRA_NPC_DIALOGUES_B]
      .reduce((count, pool) => count + (pool[npc.id]?.length ?? 0), 0);
    for (let index = 0; index < insightCount; index++) {
      expect(root.querySelector('[data-action="conversation-archive"]')).toBeNull();
      click('[data-action="npc-interrupt"]');
      click('[data-action="npc-interrupt-next"]');
      click('[data-action="npc-interrupt-next"]');
    }
    if (insightCount) click('[data-action="npc-interrupt-back"]');
    const beforeNpc = structuredClone(store.state);
    const save = vi.mocked(localStorage.setItem);
    save.mockClear();

    click('[data-action="conversation-archive"]');
    expect(root.querySelector('.conversation-replay')?.textContent).toContain(card.quest.questTitle);
    expect(root.querySelector('.conversation-replay')?.textContent).toContain(npc.dialogueTopics[0].reply);
    expect(root.querySelector('.conversation-replay [data-action^="npc-"]')).toBeNull();
    click('[data-action="conversation-archive-back"]');
    expect(root.querySelector('[data-action="npc-topic"]')).not.toBeNull();
    expect(store.state).toEqual(beforeNpc);
    expect(save).not.toHaveBeenCalled();

    ui.openWanderer(wanderer.id);
    unlockWandererArchive(root, click);
    const beforeWanderer = structuredClone(store.state);
    save.mockClear();
    click('[data-action="conversation-archive"]');
    expect(root.querySelector('.conversation-replay')?.textContent).toContain(wanderer.relatedArcanaName);
    click('[data-action="conversation-archive-back"]');
    expect(store.state).toEqual(beforeWanderer);
    expect(save).not.toHaveBeenCalled();
  });

  it('plays one spoken turn at a time with actor cues, restart, and exit', () => {
    const { root, ui, click, cueSpeech } = setup();
    const wanderer = EXTRA_WANDERERS.find((entry) => entry.id === 'wanderer_mesmer_eyes')!;
    ui.openWanderer(wanderer.id);
    unlockWandererArchive(root, click);
    click('[data-action="conversation-archive"]');
    const topic = Array.from(root.querySelectorAll('details')).find((entry) =>
      entry.querySelector('summary')?.textContent === 'Challenge with Crowley'
    )!;
    topic.open = true;
    topic.querySelector<HTMLElement>('[data-action="archive-play"]')!.click();
    expect(root.querySelector('.conversation-playback')?.textContent).toContain(wanderer.dillonAttempt);
    expect(root.querySelector('.conversation-playback')?.textContent).not.toContain(wanderer.interruption);
    expect(cueSpeech).toHaveBeenLastCalledWith('dillon', expect.any(Number));
    click('[data-action="archive-next"]');
    expect(root.querySelector('.conversation-playback')?.textContent).toContain(wanderer.interruption);
    expect(cueSpeech).toHaveBeenLastCalledWith(wanderer.id, expect.any(Number));
    click('[data-action="archive-restart"]');
    expect(root.querySelector('.conversation-playback')?.textContent).toContain(wanderer.dillonAttempt);
    click('[data-action="archive-exit"]');
    expect(root.querySelector('.conversation-playback')).toBeNull();
    expect(root.querySelectorAll('details[open]')).toHaveLength(1);
  });

  it('offers the philosopher hint and points only to Neil Old without starting the quest', () => {
    const { root, store, ui, click, pointWayTo } = setup();
    const quest = getSecretQuestById('secret_modest_mouse')!;
    ui.openWanderer('wanderer_diogenes_di_no_genes');
    unlockWandererArchive(root, click);
    expect(root.querySelector('[data-action="conversation-archive"]')).toBeNull();
    ui.openWanderer('wanderer_diogenes_di_no_genes');
    while (root.querySelector('[data-action="wanderer-beat-next"]')) click('[data-action="wanderer-beat-next"]');
    const before = structuredClone(store.state);
    click('[data-action="philosopher-mouse-hint"]');
    expect(root.querySelector('[data-action="conversation-archive"]')).not.toBeNull();
    expect(root.textContent).toContain('Why aren’t more animals modest');
    expect(root.textContent).toContain('Neil Old');
    click('[data-action="point-way-neil-old"]');
    expect(pointWayTo).toHaveBeenLastCalledWith(quest.giverPos.x, quest.giverPos.z, 'Neil Old', expect.any(Number));
    expect(store.getSecretQuestStatus(quest.id)).toBe('not_started');
    expect(store.state).toEqual(before);
  });

  it('archives completed Coalbucket exchanges and offers every reply without writing a live message', () => {
    const { root, store, click } = setup('major_21');
    const card = store.cardMap.get('major_21')!;
    const entry = store.coalbucketMap.get(card.quest.coalbucketHintId)!;
    const unfinished = store.cardMap.get('major_20')!;
    store.state.coalbucketRepliesChosen[entry.id] = 1;
    store.discoverQuest(unfinished.id);
    click('[data-action="toggle-phone"]');
    click('[data-action="phone-app"][data-app="disbar"]');
    const before = structuredClone(store.state);
    const save = vi.mocked(localStorage.setItem);
    save.mockClear();

    click('.disbar-composer-more [data-ch="archive"]');
    const archive = root.querySelector('.conversation-replay')!;
    expect(archive.textContent).toContain(card.quest.questTitle);
    expect(archive.textContent).not.toContain(unfinished.quest.questTitle);
    expect(archive.textContent).toContain(entry.dillonOpener);
    expect(archive.textContent).toContain('(previous reply)');
    expect(archive.querySelector('[data-action="cb-reply"]')).toBeNull();
    for (const reply of entry.dillonReplies) {
      expect(archive.textContent).toContain(reply.label);
      expect(archive.textContent).toContain(reply.coalbucketComeback.slice(0, 40));
    }
    const topic = archive.querySelector('details')!;
    click('.conversation-replay-topics > details > summary');
    expect(topic.open).toBe(true);
    const allPosts = [...DISBAR_CHANNEL_POSTS, ...EXTRA_DISBAR_POSTS];
    const visiblePosts = allPosts.filter((post) => !post.relatedCardId || post.relatedCardId === card.id);
    expect(archive.querySelectorAll('.disbar-msg')).toHaveLength(visiblePosts.length);
    expect(archive.textContent).toContain(visiblePosts.at(-1)!.content);
    expect(archive.textContent).not.toContain(allPosts.find((post) => post.relatedCardId === unfinished.id)!.content);
    click('.conversation-replay [data-ch="coalbucket"]');
    expect(root.querySelector('.disbar-msg')).toBeNull();
    expect(store.state).toEqual(before);
    expect(save).not.toHaveBeenCalled();
  });
});

it.each([
  ['plato_play_dough', 'Obscura', true], ['glenn_ghoul', 'Palace', true],
  ['albert_cam_moose', 'Obscura', true], ['mesmer_eyes', 'Palace', true],
  ['sigmund_frayed', 'Obscura', false], ['ivan_pav_loaf', 'Palace', false]
] as const)('offers optional cinema advice from %s without changing progress', (speaker, cinema, directions) => {
  const {root, store, ui, click, pointWayTo} = setup();
  ui.openWanderer('wanderer_' + speaker);
  for (let i=0; i<12 && root.querySelector('[data-action="wanderer-beat-next"]'); i++) {
    click('[data-action="wanderer-beat-next"]');
  }
  const before = JSON.stringify(store.state);
  vi.mocked(localStorage.setItem).mockClear();
  click('[data-action="wanderer-cinema"]');
  expect(root.textContent).toContain(cinema);
  click('[data-action="wanderer-cinema-back"]');
  expect(pointWayTo).not.toHaveBeenCalled();
  click('[data-action="wanderer-cinema"]');
  const way = '[data-action="wanderer-cinema-way"]';
  if (directions) {
    click(way);
    expect(pointWayTo).toHaveBeenCalledWith(cinema === 'Palace' ? 172 : -172, expect.any(Number), expect.stringContaining(cinema));
  } else expect(root.querySelector(way)).toBeNull();
  expect(JSON.stringify(store.state)).toBe(before);
  expect(localStorage.setItem).not.toHaveBeenCalled();
});

it('stages the pier exchange before the choices and keeps Step Away outside the scrolling text',()=>{
  const {root,ui,click}=setup();
  ui.openWanderer('wanderer_non_fisherman');
  const next='[data-action="wanderer-beat-next"]', choice='[data-action="non-fisherman-choice"]';
  expect(root.querySelector('.rpg-dialog-line')?.textContent).toContain('Evening, neighbour');
  let quiet=0;
  for(let i=0;i<10 && root.querySelector(next);i++){
    expect(root.querySelectorAll('.rpg-dialog-line')).toHaveLength(1);
    expect(root.querySelector(choice)).toBeNull();
    expect(root.querySelector('.pier-actions [data-action="close-modal"]')?.closest('.modal-body')).toBeNull();
    if(root.querySelector('.rpg-dialog-line.quiet')) quiet++;
    click(next);
  }
  expect(quiet).toBe(1);
  expect(root.querySelectorAll(choice)).toHaveLength(3);
  click(choice);
  expect(root.querySelector('.rpg-speaker-name')?.textContent).toContain('Dillon');
  expect(root.querySelector(choice)).toBeNull();
  click(next);
  expect(root.querySelector('.rpg-speaker-name')?.textContent).toContain('Barnaby');
  click('.pier-actions [data-action="close-modal"]');
  expect(root.querySelector('.pier-dialog')).toBeNull();
});

it('waits for input between the escape, reflection and return to play',()=>{
  const {root,store,click}=setup('major_21');
  const press=(repeat=false)=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'9',repeat}));
  press(true);
  expect(root.querySelector('.fate-card')).toBeNull();
  press();
  const title=root.querySelector('#fate-title')!.textContent;
  expect(title).toContain('YOU DID NOT DIE');
  expect(root.querySelector('.fate-copy blockquote')).toBeNull();
  press();
  expect(root.querySelector('#fate-title')!.textContent).toBe(title);
  click('[data-action="fate-reflect"]');
  expect(root.querySelector('.fate-copy blockquote')).toBeTruthy();
  expect(root.querySelector('.fate-keepsake')).toBeTruthy();
  click('.fate-card footer button');
  expect(root.querySelector('.fate-card')).toBeNull();
  expect(store.state.collectedCardIds).toEqual(['major_21']);
  press();
  expect(root.querySelector('#fate-title')!.textContent).not.toBe(title);
});
