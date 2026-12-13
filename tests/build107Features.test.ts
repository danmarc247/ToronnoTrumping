// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { createInitialSaveState, GameStore } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { resolveStrangerWorldName, type GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';
import {
  HAIRY_MAGG_ID,
  HAIRY_MAGG_VERSES,
  HAIRY_MAGG_WORD_CUES,
  pickDrakeDissVerse,
  pickRandomHairyMaggCues,
  pickVerseForHairyMaggCue
} from '../src/data/hairyMaggRapper';
import {
  BILLIONAIRE_RARE_BOOKS,
  BILLIONAIRE_REAPPROACH_COOLDOWN_MS,
  BILLIONAIRE_SPECS,
  BILLIONAIRE_WANDERERS,
  getBillionaireActiveTest,
  isBillionaireId
} from '../src/data/billionairesNpcs';
import {
  ANDY_RYAN_NEGOTIATION_ROUNDS,
  ANDY_RYAN_WANDERER_ID
} from '../src/data/andyRyanLandlord';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { MODEL_SLOT_PATHS } from '../src/scene/ModelRegistry';
import { createBillionaireTreasurePile } from '../src/scene/BillionaireProps';

function createHarness() {
  const root = document.createElement('div');
  document.body.innerHTML = '';
  document.body.appendChild(root);

  const state = createInitialSaveState();
  state.phase = 'exploring_night';
  const store = new GameStore(state);
  const sound = {
    unlock: vi.fn(),
    setMuted: vi.fn(),
    setMusicVolume: vi.fn(),
    setSfxVolume: vi.fn(),
    setMode: vi.fn(),
    playUiOpen: vi.fn(),
    playUiClose: vi.fn(),
    playUiSelect: vi.fn(),
    playTarotUnlocked: vi.fn(),
    playGothicCue: vi.fn(),
    playNpcGibberish: vi.fn(),
    stopNpcGibberish: vi.fn(),
    playRapGibberish: vi.fn(),
    stopRapGibberish: vi.fn(),
    playDillonGibberish: vi.fn(),
    playMouseSqueak: vi.fn(),
    playImmaculateLadyCandle: vi.fn(),
    getCurrentGuitarTrack: vi.fn(() => null)
  } as unknown as SoundEngine;

  const scene = {
    syncProgressVisuals: vi.fn(),
    setDialogZoom: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    playSixxerRimCinematic: vi.fn((cb?: () => void) => cb?.()),
    getActiveThelemaSpot: vi.fn(() => null),
    getPerformanceStats: vi.fn(() => ({
      fps: 60,
      frameMs: 16.6,
      drawCalls: 42,
      triangles: 24000,
      geometries: 80,
      textures: 24,
      programs: 8,
      pixelRatio: 1.25,
      heapMb: null,
      textureQuality: 'medium',
      detailQuality: 'medium',
      location: 'Toronno Streets'
    })),
    getFps: vi.fn(() => 60)
  } as unknown as GameSceneController;

  const ui = new GameUI(root, store, scene, sound);
  return { root, store, scene, sound, ui };
}

describe('Build 107 — Hairy Magg, 6 Billionaires, Withheld Names, Opaque Minors & Grouped Debug', () => {
  describe('1. Hairy Magg (Freestyle Rapper Musician NPC)', () => {
    it('defines 20+ weird Thelema word cues, 50+ rhyming verses, Drake disses, and a real GLB mesh', () => {
      expect(HAIRY_MAGG_WORD_CUES.length).toBeGreaterThanOrEqual(20);
      expect(HAIRY_MAGG_VERSES.length).toBeGreaterThanOrEqual(50);
      const drakeDisses = HAIRY_MAGG_VERSES.filter((v) => v.cueId === 'drake_diss');
      expect(drakeDisses.length).toBeGreaterThanOrEqual(5);

      const picked = pickRandomHairyMaggCues([], 3);
      expect(picked.length).toBe(3);
      expect(new Set(picked.map((c) => c.id)).size).toBe(3);

      for (const cue of HAIRY_MAGG_WORD_CUES) {
        const v = pickVerseForHairyMaggCue(cue.id, []);
        expect(v.bars.length).toBeGreaterThanOrEqual(4);
      }
      expect(pickDrakeDissVerse([]).bars.join(' ').toLowerCase()).toContain('drake');

      // Verify Hairy Magg is registered as a wanderer musician and mapped in ModelRegistry
      const wanderer = EXTRA_WANDERERS.find((w) => w.id === HAIRY_MAGG_ID);
      expect(wanderer?.discipline).toBe('musician');
      expect(MODEL_SLOT_PATHS.npc_hairy_magg).toContain('npc_hairy_magg.glb');
    });

    it('renders the interactive 3-word Thelema freestyle cipher & Drake diss buttons in GameUI', () => {
      const { root, ui, store } = createHarness();
      ui.openWanderer(HAIRY_MAGG_ID);
      expect(store.hasSpokenToNpc(HAIRY_MAGG_ID)).toBe(true);
      expect(root.textContent).toContain('Hairy Magg');

      const cueBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="hairy-magg-cue"]');
      expect(cueBtns.length).toBe(3);
      cueBtns[0].click();
      expect(root.textContent).toContain('1 Verse Dropped');

      const dissBtn = root.querySelector<HTMLButtonElement>('[data-action="hairy-magg-diss-drake"]');
      expect(dissBtn).toBeTruthy();
      dissBtn!.click();
      expect(root.textContent).toContain('Drake the Drake Diss');
    });
  });

  describe('2. Six Billionaires & Andy Ryan Multi-Attempt Negotiations', () => {
    it('defines all 6 requested billionaires with 3 rounds × 3 choices, $100+ rewards, rare books & 3D treasure piles', () => {
      const expectedNames = [
        'Will Gatekeeper',
        'Allen Mask',
        'Simp Oldguy',
        'Mario Amadeus',
        'Jack Benzos',
        'Mike Sugarmountain'
      ];
      expect(BILLIONAIRE_SPECS.map((b) => b.name)).toEqual(expectedNames);
      expect(BILLIONAIRE_WANDERERS.length).toBe(6);
      expect(BILLIONAIRE_RARE_BOOKS.length).toBe(6);

      for (const spec of BILLIONAIRE_SPECS) {
        expect(spec.name.toLowerCase()).not.toContain('annoying');
        expect(spec.title.toLowerCase()).not.toContain('annoying');
        expect(isBillionaireId(spec.id)).toBe(true);
        expect(spec.rounds.length).toBe(3);
        for (const r of spec.rounds) {
          expect(r.choices.length).toBe(3);
          expect(r.choices.filter((c) => c.isRight).length).toBe(1);
          expect(r.cashReward).toBeGreaterThanOrEqual(100);
        }
        const pile = createBillionaireTreasurePile(spec.accentHex);
        expect(pile.children.length).toBeGreaterThanOrEqual(4);
      }

      // Andy Ryan negotiation rounds must mention all 6 billionaires by name
      const allNegotiationText = ANDY_RYAN_NEGOTIATION_ROUNDS.map(
        (r) => `${r.andyEscalationRant} ${r.andyClosingGoad} ${r.featuredBillionaires.join(' ')}`
      ).join(' ');
      for (const name of expectedNames) {
        expect(allNegotiationText).toContain(name);
      }
    });

    it('pays out cash, poultry/tofu, and super-rare books across rounds with re-approach cooldown', () => {
      const { root, store, ui } = createHarness();
      const spec = BILLIONAIRE_SPECS[0]; // Will Gatekeeper
      const startCash = store.state.dollars;

      // Open Will Gatekeeper & complete Round 1 via UI
      ui.openWanderer(spec.id);
      expect(root.textContent).toContain('Will Gatekeeper');
      root.querySelector<HTMLButtonElement>('[data-action="billionaire-start-test"]')?.click();
      const choiceBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="billionaire-choice"]');
      expect(choiceBtns.length).toBe(3);

      const round1 = getBillionaireActiveTest(spec, 0).round;
      const rightIdx = round1.choices.findIndex((c) => c.isRight);
      choiceBtns[rightIdx].click();
      expect(store.state.dollars).toBe(startCash + round1.cashReward);
      expect(store.getBillionaireCooldownRemainingMs(spec.id)).toBeGreaterThan(0);

      // Re-opening during cooldown shows cooldown notice instead of instant double payout
      ui.openWanderer(spec.id);
      expect(root.textContent).toContain('Re-approach in');

      // Advance past cooldown -> Rounds 2 & 3 award poultry and the super-rare book!
      const future = Date.now() + BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000;
      const r2 = store.completeBillionaireRound(spec.id, future);
      expect(r2.ok).toBe(true);
      expect(r2.poultryAwarded).toBeGreaterThan(0);

      const r3 = store.completeBillionaireRound(spec.id, future + BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000);
      expect(r3.ok).toBe(true);
      expect(r3.bookAwarded?.id).toBe(spec.rewardBookId);
      expect(store.state.unlockedSecretBookIds).toContain(spec.rewardBookId);
    });

    it('lets Dillon negotiate rent with Andy Ryan across multiple rounds referencing the billionaires', () => {
      const { root, store, ui } = createHarness();
      ui.openWanderer(ANDY_RYAN_WANDERER_ID);
      const negBtn = root.querySelector<HTMLButtonElement>('[data-action="andy-negotiate-start"]');
      expect(negBtn).toBeTruthy();
      negBtn!.click();
      expect(root.textContent).toContain('Will Gatekeeper');

      root.querySelector<HTMLButtonElement>('[data-action="andy-negotiate-choice"]')?.click();
      expect(store.state.andyRyanNegotiationAttempts).toBe(1);
      root.querySelector<HTMLButtonElement>('[data-action="andy-negotiate-next"]')?.click();
      expect(root.textContent).toContain('Allen Mask');
    });
  });

  describe('3. Withheld Stranger Names, Acquaintances ("Met") Log, Opaque Minor Arcana & Grouped Debug Menu', () => {
    it('withholds nocturnal NPC names until spoken to and reveals generic daytime names after the finale', () => {
      expect(resolveStrangerWorldName('wanderer_allen_mask', 'Allen Mask', 'exploring_night', false, 'philosopher')).toBe(
        'Well-Dressed Tycoon'
      );
      expect(resolveStrangerWorldName('wanderer_allen_mask', 'Allen Mask', 'exploring_night', true, 'philosopher')).toBe(
        'Allen Mask'
      );
      expect(resolveStrangerWorldName(HAIRY_MAGG_ID, 'Hairy Magg', 'exploring_night', false, 'musician')).toBe(
        'Street Freestyler'
      );
      expect(resolveStrangerWorldName('npc_kether_child', 'Child of Kether', 'exploring_night', false, 'magus')).toBe(
        'Masked Magus'
      );
      // Daytime switches to generic everyday name regardless
      const daytime = resolveStrangerWorldName('wanderer_allen_mask', 'Allen Mask', 'modern_toronto', true, 'philosopher');
      expect(daytime).not.toBe('Allen Mask');
    });

    it('tracks ONLY spoken NPCs in the Quest Log Met tab without leaking unmet strangers', () => {
      const { root, ui, store } = createHarness();
      store.state.totalStepsInBlood = 20;
      store.state.activeQuestCardId = 'major_21';
      ui.render();
      root.querySelector<HTMLButtonElement>('[data-action="open-quest-log"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="quest-log-tab"][data-tab="met"]')?.click();
      expect(root.textContent).toContain("have not learned anyone's name yet");
      expect(root.textContent).not.toContain('Allen Mask');

      ui.openWanderer('wanderer_allen_mask');
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="open-quest-log"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="quest-log-tab"][data-tab="met"]')?.click();
      expect(root.textContent).toContain('Allen Mask');
      expect(root.textContent).not.toContain('Jack Benzos');
    });

    it('keeps undiscovered Minor Arcana opaque in the Side Quests tab', () => {
      const { root, ui, store } = createHarness();
      store.state.totalStepsInBlood = 20;
      store.state.activeQuestCardId = 'major_21';
      ui.render();
      const firstMinor = store.minorCards[0];
      const firstReqItem = firstMinor.quest.requiredItemIds?.[0]
        ? store.itemMap.get(firstMinor.quest.requiredItemIds[0])
        : null;

      root.querySelector<HTMLButtonElement>('[data-action="open-quest-log"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="quest-log-tab"][data-tab="side"]')?.click();
      // Switch to Remaining filter
      root.querySelector<HTMLButtonElement>('[data-action="quest-log-filter"][data-filter="active"]')?.click();
      expect(root.textContent).toContain('its true price only reveals itself in person');
      if (firstReqItem) {
        expect(root.textContent).not.toContain(firstReqItem.name);
      }
    });

    it('groups all NPCs by category in the Debug Menu NPCs tab', () => {
      const { root } = createHarness();
      // Unlock debug button via triple-D keypress just like a player
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="npcs"]')?.click();
      expect(root.textContent).toContain('Billionaires');
      expect(root.textContent).toContain('Musicians (incl. Hairy Magg)');
      expect(root.textContent).toContain('Bookstore & Produce Clerks');
      expect(root.textContent).toContain('Philosophers');
      expect(root.textContent).toContain('Psychologists');
      expect(root.textContent).toContain('Hypnotists');
      expect(root.textContent).toContain('Core Arcana Keepers');
      expect(root.textContent).toContain('Will Gatekeeper');
      expect(root.textContent).toContain('Hairy Magg');
    });

    it('supports the custom loaded-game orbital descent caption without altering new game intro', () => {
      const { ui } = createHarness();
      ui.showIntroWelcome(15500, 3750, undefined, 'You are Dillon. You are still seeking, but why?');
      const el = document.querySelector('.intro-welcome-caption');
      expect(el?.textContent).toContain('You are Dillon. You are still seeking, but why?');
      ui.dismissIntroWelcome();
    });
  });
});
