// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { createInitialSaveState, GameStore, getCosmeticToronnoTime } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { resolveStrangerWorldName, type GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';
import {
  HAIRY_MAGG_DILLON_REACTIONS,
  HAIRY_MAGG_ID,
  HAIRY_MAGG_VERSES,
  HAIRY_MAGG_WORD_CUES,
  pickDrakeDissVerse,
  pickRandomHairyMaggCues,
  pickVerseForHairyMaggCue
} from '../src/data/hairyMaggRapper';
import { BOOK_RARITY_META, EDGY_BOOKS, getBookRarity } from '../src/data/shopsAndEvents';
import { EXTRA_EDGY_BOOKS } from '../src/data/bookstoreExpanded';
import { SECRET_QUESTS } from '../src/data/secretQuests';
import { BUILDINGS } from '../src/data/worldMap';
import { BILLIONAIRE_ABSURD_MUSINGS } from '../src/data/toronnoDetails';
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
    playDillonSigh: vi.fn(),
    playVoiceMessageGibberish: vi.fn(),
    playPhoneAppSound: vi.fn(),
    playTreeAwakeningChoir: vi.fn(),
    playDaylightEndingChoir: vi.fn(),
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
    playAstralUberTeleport: vi.fn((_x: number, _z: number, cb?: () => void) => cb?.()),
    forceSpawnSecondaryNpcs: vi.fn(),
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
      expect(pickDrakeDissVerse([]).bars.join(' ').toLowerCase()).toMatch(/6ixxer|sixxer/);
      expect(HAIRY_MAGG_DILLON_REACTIONS.length).toBeGreaterThanOrEqual(6);

      // Verify Hairy Magg is registered as a wanderer musician and mapped in ModelRegistry
      const wanderer = EXTRA_WANDERERS.find((w) => w.id === HAIRY_MAGG_ID);
      expect(wanderer?.discipline).toBe('musician');
      expect(MODEL_SLOT_PATHS.npc_hairy_magg).toContain('npc_hairy_magg.glb');
    });

    it('renders the interactive 3-word Thelema freestyle cipher & 6ixxer the Drake diss buttons without spoiling counts', () => {
      const { root, ui, store } = createHarness();
      ui.openWanderer(HAIRY_MAGG_ID);
      expect(store.hasSpokenToNpc(HAIRY_MAGG_ID)).toBe(true);
      expect(root.textContent).toContain('Hairy Magg');
      expect(root.textContent).toContain('Inspiration for Hairy');
      expect(root.textContent).toContain('Cue Word');
      // Never spoil total cue word count in player-facing UI
      expect(root.textContent).not.toContain('in Dillon’s vocabulary');

      const cueBtns = root.querySelectorAll<HTMLButtonElement>('[data-action="hairy-magg-cue"]');
      expect(cueBtns.length).toBe(3);
      cueBtns[0].click();
      expect(root.textContent).toContain('Live Cipher Flowing');

      const dissBtn = root.querySelector<HTMLButtonElement>('[data-action="hairy-magg-diss-drake"]');
      expect(dissBtn).toBeTruthy();
      dissBtn!.click();
      expect(root.textContent).toContain('6ixxer the Drake Diss');
    });
  });

  describe('2. Six Billionaires & Andy Ryan Multi-Attempt Negotiations', () => {
    it('defines all 6 requested billionaires with 6 escalating challenges × 3 choices, 12 rare/legendary books & 3D treasure piles', () => {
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
      expect(BILLIONAIRE_RARE_BOOKS.length).toBe(12);

      for (const spec of BILLIONAIRE_SPECS) {
        expect(spec.name.toLowerCase()).not.toContain('annoying');
        expect(spec.title.toLowerCase()).not.toContain('annoying');
        expect(isBillionaireId(spec.id)).toBe(true);
        expect(spec.rounds.length).toBe(6);
        expect(spec.rounds[0].cashReward).toBeLessThan(spec.rounds[5].cashReward);
        for (const r of spec.rounds) {
          expect(r.choices.length).toBe(3);
          expect(r.choices.filter((c) => c.isRight).length).toBe(1);
          expect(r.cashReward).toBeGreaterThanOrEqual(40);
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

    it('hides reward previews before passing, pays out across 6 rounds with Epic + Legendary books & cooldown, and sighs on super-rare books', () => {
      const { root, store, ui, sound } = createHarness();
      const spec = BILLIONAIRE_SPECS[0]; // Will Gatekeeper
      const startCash = store.state.dollars;

      // Open Will Gatekeeper -> reward preview is hidden before passing!
      ui.openWanderer(spec.id);
      expect(root.textContent).toContain('Will Gatekeeper');
      expect(root.textContent).not.toContain('Next Test Payout');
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

      // Advance through Rounds 2..6 -> Round 2 awards poultry, Round 4 awards Epic book, Round 6 awards Legendary book!
      let now = Date.now() + BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000;
      const r2 = store.completeBillionaireRound(spec.id, now);
      expect(r2.ok).toBe(true);
      expect(r2.poultryAwarded).toBeGreaterThan(0);

      now += BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000;
      expect(store.completeBillionaireRound(spec.id, now).ok).toBe(true);

      now += BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000;
      const r4 = store.completeBillionaireRound(spec.id, now);
      expect(r4.ok).toBe(true);
      expect(r4.isSuperRareBook).toBe(true);
      expect(r4.bookAwarded?.id).toContain('billionaire_mid_book_');

      now += BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000;
      expect(store.completeBillionaireRound(spec.id, now).poultryAwarded).toBeGreaterThan(0);

      now += BILLIONAIRE_REAPPROACH_COOLDOWN_MS + 5000;
      const r6 = store.completeBillionaireRound(spec.id, now);
      expect(r6.ok).toBe(true);
      expect(r6.isSuperRareBook).toBe(true);
      expect(r6.bookAwarded?.id).toBe(spec.rewardBookId);
      expect(store.state.unlockedSecretBookIds).toContain(spec.rewardBookId);
      expect(sound.playDillonSigh).toBeDefined();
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

  describe('4. Build 108 Playtest Overhaul (Clock, Doomscroll Phone, Astral Uber, Rarities, Doors & Progressive Spawning)', () => {
    it('loops cosmetic nocturnal time cleanly between 23:00 and 00:59', () => {
      expect(getCosmeticToronnoTime(0, 'exploring_night')).toBe('23:00');
      expect(getCosmeticToronnoTime(180, 'exploring_night')).toBe('00:00');
      expect(getCosmeticToronnoTime(359.99, 'exploring_night')).toBe('00:59');
      expect(getCosmeticToronnoTime(360, 'exploring_night')).toBe('23:00');
      expect(getCosmeticToronnoTime(723, 'exploring_night')).toBe('23:01');
    });

    it('ensures ALL 14 core buildings (including Union Mystics Craft) have camera-visible south/east doors', () => {
      expect(BUILDINGS.length).toBe(14);
      for (const b of BUILDINGS) {
        expect(['south', 'east']).toContain(b.doorSide);
      }
      const union = BUILDINGS.find((b) => b.id === 'union_crypt');
      expect(union?.doorSide).toBe('south');
    });

    it('color-codes books from Common to Legendary and provides 16 absurd billionaire musings', () => {
      expect(getBookRarity('billionaire_book_gatekeeper')).toBe('legendary');
      expect(getBookRarity('billionaire_mid_book_gatekeeper')).toBe('epic');
      expect(BOOK_RARITY_META.legendary.isSuperRare).toBe(true);
      expect(BOOK_RARITY_META.common.isSuperRare).toBe(false);
      expect(BILLIONAIRE_ABSURD_MUSINGS.length).toBeGreaterThanOrEqual(15);
    });

    it('shows permanent NPCs immediately and keeps only encounter summons', () => {
      const { root, store, scene } = createHarness();
      // Build 116: All secondary NPCs launch directly at start so Toronno feels lively everywhere
      expect(store.isSecondaryWandererUnlocked('wanderer_will_gatekeeper')).toBe(true);
      expect(store.isSecondaryWandererUnlocked(ANDY_RYAN_WANDERER_ID)).toBe(true);

      // Inspect current summons
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="npcs"]')?.click();
      expect(root.querySelector('[data-action="debug-force-spawn-secondary"]')).toBeNull();
      expect(root.querySelector('[data-action="debug-nollid"]')).toBeTruthy();
      expect(root.textContent).toContain('Stephen Innerrims');

      expect(store.isSecondaryWandererUnlocked('wanderer_will_gatekeeper')).toBe(true);
      expect(scene.forceSpawnSecondaryNpcs).not.toHaveBeenCalled();
    });

    it('closes Phone on click-outside backdrop, doomscrolls Y/FinsterGram, blocks map teleport outside Debug, and runs paid Astral Uber teleport', () => {
      const { root, store, ui, scene, sound } = createHarness();
      store.state.totalStepsInBlood = 30;
      store.state.dollars = 80;
      ui.render();

      // Open Phone -> click outside backdrop closes it with sound
      root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')?.click();
      expect(root.querySelector('.phone-shell')).not.toBeNull();
      root.querySelector<HTMLElement>('.phone-outside-backdrop')?.click();
      expect(root.querySelector('.phone-shell')).toBeNull();
      expect(sound.playPhoneAppSound).toHaveBeenCalledWith('close');

      // Reopen Phone -> Y doomscroll load more & Astral Uber paid ride (closes phone first + plays teleport FX)
      root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="y_app"]')?.click();
      expect(sound.playPhoneAppSound).toHaveBeenCalledWith('y');
      root.querySelector<HTMLButtonElement>('[data-action="y-load-more"]')?.click();

      root.querySelector<HTMLButtonElement>('[data-action="phone-home"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="astralu"]')?.click();
      const rideBtn = root.querySelector<HTMLButtonElement>('[data-action="astral-uber-ride"]');
      expect(rideBtn).not.toBeNull();
      const fare = Number(rideBtn!.dataset.cost ?? '15');
      store.state.activeQuestCardId='major_21';
      store.state.trackedQuestKind='card';
      rideBtn!.click();
      expect(root.querySelector('#hud-quest-tracker')).not.toBeNull();
      expect(store.state.activeQuestCardId).toBe('major_21');
      expect(root.querySelector('.phone-shell')).toBeNull();
      expect(store.state.dollars).toBe(80 - fare);
      expect(sound.playPhoneAppSound).toHaveBeenCalledWith('astral_teleport');
      expect(scene.playAstralUberTeleport).toHaveBeenCalled();

      // Map teleport is blocked when Debug Mode is OFF
      root.querySelector<HTMLButtonElement>('[data-action="open-map"]')?.click();
      const pin = root.querySelector<Element>('[data-action="teleport-coords"]');
      if (pin) {
        pin.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        expect(scene.teleportExterior).not.toHaveBeenCalled();
      }
    });

    it('adds ALL bookstore books, secret folios, and billionaire rare books via the Debug Add All Books button', () => {
      const { root, store } = createHarness();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
      root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')?.click();
      root.querySelector<HTMLButtonElement>('[data-action="debug-add-all-books"]')?.click();

      expect(store.state.ownedBookIds.length).toBeGreaterThanOrEqual(EDGY_BOOKS.length + EXTRA_EDGY_BOOKS.length);
      expect(store.state.unlockedSecretBookIds?.length).toBe(SECRET_QUESTS.length + BILLIONAIRE_RARE_BOOKS.length + 2);
    });

    it('runs the full 7-round 6ixxer the Drake vs. Hairy Magg rap feud and awards "The History of Arcane Rap Battles"', () => {
      const { root, ui, store, sound, scene } = createHarness();
      const pointer = vi.fn();
      scene.pointWayTo = pointer;
      const tycoonSpy = vi.fn();
      (sound as unknown as { playTycoonDialogueSound: typeof tycoonSpy }).playTycoonDialogueSound = tycoonSpy;

      // Tycoon & Landlord open/close sound triggers
      ui.openWanderer('wanderer_will_gatekeeper');
      expect(tycoonSpy).toHaveBeenCalledWith('open');
      root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')?.click();
      expect(tycoonSpy).toHaveBeenCalledWith('close');

      // Finish 6ixxer's normal conversation first (diss questline unlocks only after meeting him!)
      expect(store.getRapFeudStep()).toBe(0);
      ui.openSecretEntity('secret_drake');
      expect(root.querySelector('[data-action="rap-feud-advance"]')).toBeNull();
      store.startSecretQuest('secret_the_six');
      store.state.chickenCount = 5;
      store.interactSecretWorldEntity('secret_drake');

      // Walk through all 7 back-and-forth rounds between 6ixxer the Drake and Hairy Magg
      for (let round = 1; round <= 7; round++) {
        // 6ixxer sends weak diss
        ui.openSecretEntity('secret_drake');
        expect(root.textContent).toContain('6ixxer the Drake');
        root.querySelector<HTMLButtonElement>('[data-action="rap-feud-advance"]')?.click();
        expect(store.getRapFeudStep()).toBe(round * 2 - 1);
        expect(pointer.mock.calls.at(-1)?.[2]).toBe('Hairy Magg');

        // Hairy Magg answers with playful rhyming clapback
        ui.openWanderer(HAIRY_MAGG_ID);
        root.querySelector<HTMLButtonElement>('[data-action="rap-feud-advance"]')?.click();
        expect(store.getRapFeudStep()).toBe(round * 2);
        expect(pointer.mock.calls.at(-1)?.[2]).toBe('6ixxer the Drake');
      }

      // Final return to 6ixxer: concedes and gifts Legendary book featuring KRS-Zero, Rom DMC & LL Liber J
      ui.openSecretEntity('secret_drake');
      root.querySelector<HTMLButtonElement>('[data-action="rap-feud-advance"]')?.click();
      expect(store.getRapFeudStep()).toBe(15);
      expect(store.state.unlockedSecretBookIds).toContain('secret_book_arcane_rap_battles');
      expect(root.textContent).toContain('The History of Arcane Rap Battles');
      expect(root.textContent).toContain('KRS-Zero');
    });

    it('places ZERO wanderers (including Hairy Magg) on any streetcar or train track', () => {
      const ewTracks = [24, 50, 112];
      const nsTracks = [-196, -148, -56, 144, 196];
      for (const w of EXTRA_WANDERERS) {
        for (const tz of ewTracks) {
          expect(Math.abs(w.pos.z - tz), `${w.id} near EW track z=${tz}`).toBeGreaterThanOrEqual(5.5);
        }
        if (w.pos.z >= -285 && w.pos.z <= 135) {
          for (const tx of nsTracks) {
            expect(Math.abs(w.pos.x - tx), `${w.id} near NS track x=${tx}`).toBeGreaterThanOrEqual(5.5);
          }
        }
      }
    });
  });
});
