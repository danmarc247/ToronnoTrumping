// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import type { SoundEngine } from '../src/audio/SoundEngine';
import { getSecretQuestById } from '../src/data/secretQuests';
import { createInitialSaveState, GameStore } from '../src/engine/gameState';
import type { GameSceneController } from '../src/scene/GameSceneController';
import { GameUI } from '../src/ui/GameUI';

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function setup(id: 'secret_yorkie' | 'secret_modest_mouse') {
  vi.useFakeTimers();
  vi.stubGlobal('localStorage', { getItem: vi.fn(() => null), setItem: vi.fn() });
  const root = document.createElement('div');
  document.body.appendChild(root);
  const initial = createInitialSaveState();
  initial.phase = 'exploring_night';
  initial.startedSecretQuestIds = [id];
  initial.activeSecretQuestId = id;
  initial.trackedQuestKind = 'secret';
  initial.ownedProduceIds = ['carrot'];
  const store = new GameStore(initial);
  const mouse = { x: initial.playerX + 30, z: initial.playerZ, name: 'Mouse' };
  const pointWayTo = vi.fn();
  const ui = new GameUI(root, store, {
    getQuestMouseWorldPos: () => mouse, pointWayTo, syncProgressVisuals: vi.fn()
  } as unknown as GameSceneController, {
    unlock: vi.fn(), playMouseSqueak: vi.fn(), playTarotUnlocked: vi.fn()
  } as unknown as SoundEngine);
  const click = (selector: string) => root.querySelector<HTMLElement>(selector)!.click();
  vi.mocked(localStorage.setItem).mockClear();
  return { root, ui, store, mouse, pointWayTo, click };
}

it('keeps the active HUD bearing aligned with Point Way as the mouse moves', () => {
  const {root, store, mouse, ui, pointWayTo, click} = setup('secret_modest_mouse');
  const before = structuredClone(store.state);
  expect(root.querySelector('#hud-secret-bearing')?.textContent).toContain('30m');
  mouse.x += 8;
  ui.updateOverlay([], store.state.playerX, store.state.playerZ);
  expect(root.querySelector('#hud-secret-bearing')?.textContent).toContain('38m');
  click('[data-action="walk-secret-active"]');
  expect(pointWayTo).toHaveBeenCalledWith(mouse.x, mouse.z, mouse.name, expect.any(Number));
  expect(store.state).toEqual(before);
  expect(localStorage.setItem).not.toHaveBeenCalled();
});

it('shows the last objective after hearing a clue without changing progress', () => {
  const {root, store, ui, click} = setup('secret_modest_mouse');
  const before = structuredClone(store.state);
  expect(root.querySelector('#hud-secret-tracker')?.textContent).toContain('2/3');
  ui.openQuestMouse(2);
  click('[data-action="quest-mouse-next"]');
  click('[data-action="close-modal"]');
  expect(root.querySelector('#hud-secret-tracker')?.textContent).toContain('3/3');
  expect(store.state).toEqual(before);
  expect(localStorage.setItem).not.toHaveBeenCalled();
});

it('shows the successful oath immediately and in replay without re-awarding the book', () => {
  const {root, store, ui, click} = setup('secret_yorkie');
  const quest = getSecretQuestById('secret_yorkie')!;
  const oath = quest.oathChoices!.findIndex(choice => choice.isSolemnOath);
  const reply = quest.oathChoices![oath].npcReply;
  ui.openWanderer(quest.giverNpcId);
  const next = '[data-action="wanderer-beat-next"]';
  const finishBeats = () => {
    for (let i = 0; i < 10 && root.querySelector(next); i++) click(next);
  };
  finishBeats();
  expect(root.querySelector('[data-action="conversation-archive"]')).toBeNull();
  const relations = Array.from(root.querySelectorAll<HTMLElement>('[data-action="ask-npc-relation"]'), (option) => option.dataset.target);
  for (const target of relations) {
    click(`[data-action="ask-npc-relation"][data-target="${target}"]`);
    click('[data-action="conversation-back"]');
  }
  if (root.querySelector('[data-action="wanderer-whisper-probe"]')) {
    click('[data-action="wanderer-whisper-probe"]');
    click('[data-action="wanderer-whisper-clear"]');
  }
  if (root.querySelector('[data-action="say-93-greeting"]')) {
    click('[data-action="say-93-greeting"]');
    click('[data-action="dialog-turn-next"]');
    click('[data-action="wanderer-aside-back"]');
  }
  click('[data-action="wanderer-stage"][data-mode="hint"]');
  finishBeats();
  click('[data-action="wanderer-hint-next"]');
  finishBeats();
  click('[data-action="wanderer-hint-next"]');
  finishBeats();
  click('[data-action="wanderer-stage"][data-stage="interrupted"]');
  ui.openWanderer(quest.giverNpcId);
  finishBeats();
  click('[data-stage="secret"]');
  click(`[data-oidx="${oath}"]`);
  expect(root.textContent).toContain(reply);
  expect(store.getSecretQuestStatus(quest.id)).toBe('completed');
  const before = structuredClone(store.state);
  vi.mocked(localStorage.setItem).mockClear();
  click('[data-action="conversation-archive"]');
  expect(root.querySelector('.conversation-replay')?.textContent).toContain(reply);
  expect(store.state).toEqual(before);
  expect(localStorage.setItem).not.toHaveBeenCalled();
});
