// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import {
  BARRON_OBORMA_BOOK,
  BARRON_OBORMA_BOOK_ID,
  ESQUIRE_CARVER_COOLDOWN_MS,
  NOBLE_IDS,
  NOBLE_SPECS,
  getNobleById,
  isNobleId
} from '../src/data/noblesNpcs';
import { EXTRA_WANDERERS } from '../src/data/extraWanderers';
import { BILLIONAIRE_SPECS } from '../src/data/billionairesNpcs';
import { MYHAT_MYCANDY_ID, MYHAT_SPAWN_SPOTS, MYHAT_TRIBE_ORACLES } from '../src/data/myhatMycandy';
import { getBookRarity } from '../src/data/shopsAndEvents';
import { GameStore } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import type { GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';

function createHarness() {
  document.body.innerHTML = '<div id="ui-root"></div>';
  const root = document.getElementById('ui-root')!;
  const store = new GameStore();
  store.state.phase = 'exploring_night';
  const sound = {
    playUiClick: vi.fn(),
    playUiOpen: vi.fn(),
    playUiClose: vi.fn(),
    playTarotUnlocked: vi.fn(),
    playChickenPickup: vi.fn(),
    playDillonSigh: vi.fn(),
    playNpcGibberish: vi.fn(),
    stopNpcGibberish: vi.fn(),
    playDillonGibberish: vi.fn(),
    stopDillonGibberish: vi.fn(),
    playGothicCue: vi.fn(),
    playPhoneAppSound: vi.fn(),
    playTycoonDialogueSound: vi.fn(),
    unlock: vi.fn(),
    setMusicMode: vi.fn(),
    setVolumes: vi.fn(),
    isMuted: () => false
  } as unknown as SoundEngine;
  const scene = {
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    teleportExterior: vi.fn(),
    syncProgressVisuals: vi.fn(),
    setDialogZoom: vi.fn(),
    pointWayTo: vi.fn(),
    applyPerformanceSettings: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    forceSpawnSecondaryNpcs: vi.fn(),
    playSixxerRimCinematic: vi.fn((cb?: () => void) => cb?.()),
    playMyhatDustVanish: vi.fn(),
    getPerformanceStats: () => ({
      fps: 60,
      frameMs: 16,
      drawCalls: 20,
      triangles: 1000,
      geometries: 10,
      textures: 10,
      gpuRenderer: 'mock',
      isSoftwareWebGL: false
    })
  } as unknown as GameSceneController;
  const ui = new GameUI(root, store, scene, sound);
  return { root, store, sound, scene, ui };
}

describe('Noble Characters Line (8 Map-Edge & Waterside Nobles)', () => {
  it('registers all 8 Nobles on the outer edges / waterside, completely clear of all 8 rail tracks', () => {
    expect(NOBLE_SPECS).toHaveLength(8);
    expect(NOBLE_IDS).toHaveLength(8);

    const ewTracks = [24, 50, 112];
    const nsTracks = [-196, -148, -56, 144, 196];
    for (const spec of NOBLE_SPECS) {
      expect(isNobleId(spec.id)).toBe(true);
      expect(spec.stages.length).toBeGreaterThanOrEqual(5);
      expect(spec.stages.length).toBeLessThanOrEqual(7);
      for (const st of spec.stages) {
        expect(st.options.length).toBeGreaterThanOrEqual(2);
      }

      // Every noble is at the outer edges (|x| >= 300 or z <= -250) or Lake Aleister waterside (z >= 125)
      const isEdgeOrWaterside = Math.abs(spec.pos.x) >= 300 || spec.pos.z <= -250 || spec.pos.z >= 125;
      expect(isEdgeOrWaterside, `${spec.id} must be at map edge or waterside`).toBe(true);

      for (const tz of ewTracks) {
        expect(Math.abs(spec.pos.z - tz)).toBeGreaterThanOrEqual(5.5);
      }
      for (const tx of nsTracks) {
        expect(Math.abs(spec.pos.x - tx)).toBeGreaterThanOrEqual(5.5);
      }

      // Registered in EXTRA_WANDERERS with discipline 'noble'
      const w = EXTRA_WANDERERS.find((x) => x.id === spec.id);
      expect(w?.discipline).toBe('noble');
    }

    // ONLY Esquire Johnny Carver is revisitable
    const revisitable = NOBLE_SPECS.filter((n) => n.revisitable);
    expect(revisitable.map((n) => n.id)).toEqual(['wanderer_esquire_carver']);
  });

  it('enforces every signature rhetorical & gag invariant across all 8 Nobles', () => {
    // 1. Barron O'Borma: every reply includes "Yes, we can!" & rewards "A Poisoned Land"
    const oborma = getNobleById('wanderer_barron_oborma')!;
    for (const st of oborma.stages) {
      for (const opt of st.options) {
        expect(opt.nobleReply).toContain('Yes, we can!');
      }
    }
    expect(BARRON_OBORMA_BOOK.title).toBe('A Poisoned Land');

    // 2. Count Daniel Tromped: every statement contains "no-one could know" or "everyone knows", plus heavy "bigly" & "tremendous"
    const tromped = getNobleById('wanderer_count_tromped')!;
    const trompedLines = [
      tromped.greeting,
      tromped.rewardDialogue,
      tromped.postCompleteLine,
      ...tromped.stages.flatMap((s) => [s.nobleLeadIn, ...s.options.map((o) => o.nobleReply)])
    ];
    for (const line of trompedLines) {
      expect(line.toLowerCase()).toMatch(/no-one could know|everyone knows/);
    }
    const trompedAll = trompedLines.join(' ').toLowerCase();
    expect(trompedAll.match(/bigly/g)?.length ?? 0).toBeGreaterThanOrEqual(8);
    expect(trompedAll.match(/tremendous/g)?.length ?? 0).toBeGreaterThanOrEqual(8);

    // 3. High-Knight Jack F. Cannydie: every reply uses "Ask not ... but what ..."
    const cannydie = getNobleById('wanderer_knight_cannydie')!;
    for (const st of cannydie.stages) {
      for (const opt of st.options) {
        expect(opt.nobleReply).toMatch(/ask not[\s\S]+but what/i);
      }
    }

    // 4. Viscount Robert Nixxit: ends every statement with "BTW: I am not a crook." & denies "Tricky Dick!"
    const nixxit = getNobleById('wanderer_viscount_nixxit')!;
    const nixxitLines = [
      nixxit.greeting,
      nixxit.rewardDialogue,
      nixxit.postCompleteLine,
      ...nixxit.stages.flatMap((s) => [s.nobleLeadIn, ...s.options.map((o) => o.nobleReply)])
    ];
    for (const line of nixxitLines) {
      expect(line.trim().endsWith('BTW: I am not a crook.')).toBe(true);
    }
    expect(nixxitLines.join(' ')).toContain('Tricky Dick');

    // 5. Earl George Double-You Hedge: "misunderestimate", shoe-throwing fear, two-towers painting declined
    const hedge = getNobleById('wanderer_earl_hedge')!;
    const hedgeBlob = [
      hedge.greeting,
      hedge.rewardDialogue,
      hedge.rewardDillonLine,
      ...hedge.stages.flatMap((s) => [s.nobleLeadIn, ...s.options.map((o) => o.nobleReply)])
    ].join(' ');
    expect(hedgeBlob.toLowerCase()).toContain('misunderestimate');
    expect(hedgeBlob.toLowerCase()).toContain('shoe');
    expect(hedge.rewardDialogue.toLowerCase()).toContain('two towers');

    // 6. Lord Reginald Regent: trickle-down, Andy Ryan, Gorba chef, mortgage -> welfare
    const regent = getNobleById('wanderer_lord_regent')!;
    const regentBlob = [
      regent.greeting,
      regent.rewardDialogue,
      ...regent.stages.flatMap((s) => [s.nobleLeadIn, ...s.options.flatMap((o) => [o.dillonLine, o.nobleReply])])
    ].join(' ');
    expect(regentBlob.toLowerCase()).toMatch(/trickle[- ]down/);
    expect(regentBlob).toContain('Andy Ryan');
    expect(regentBlob.toLowerCase()).toContain('gorba');
    expect(regent.rewardDialogue.toLowerCase()).toContain('welfare');

    // 7. Marques Will Klingon: 7 stages, saxophone, Melinda Lovinsky BBQ/chewed meat, "is" debate
    const klingon = getNobleById('wanderer_marques_klingon')!;
    expect(klingon.stages.length).toBe(7);
    const klingonBlob = [
      klingon.greeting,
      klingon.rewardDialogue,
      ...klingon.stages.flatMap((s) => [s.nobleLeadIn, ...s.options.flatMap((o) => [o.dillonLine, o.nobleReply])])
    ].join(' ');
    expect(klingonBlob.toLowerCase()).toContain('saxophon');
    expect(klingonBlob).toContain('Melinda Lovinsky');
    expect(klingonBlob.toLowerCase()).toContain('bbq');
    expect(klingonBlob.toLowerCase()).toContain('is');

    // 8. Esquire Johnny Carver: banana plantation regret & revisitable
    const carver = getNobleById('wanderer_esquire_carver')!;
    const carverBlob = [
      carver.greeting,
      carver.rewardDialogue,
      ...carver.stages.flatMap((s) => [s.nobleLeadIn, ...s.options.map((o) => o.nobleReply)])
    ].join(' ');
    expect(carverBlob.toLowerCase()).toContain('banana');
    expect(carver.revisitable).toBe(true);
  });

  it('plays through all 8 Noble dialogue arcs in GameUI, grants exact rewards, and lets only Esquire Johnny Carver be revisited', () => {
    const { root, ui, store, sound } = createHarness();

    const walkNobleToReward = (id: (typeof NOBLE_IDS)[number], choice?: 'cash' | 'book' | 'poultry') => {
      const spec = getNobleById(id)!;
      ui.openWanderer(id);
      expect(root.textContent).toContain(spec.name);
      expect(root.querySelector('.modal-close svg')?.getAttribute('width')).toBe('26');
      expect(root.querySelector('[data-action="noble-next-stage"] + details summary')?.textContent).toContain('Other topics');
      // Greeting -> Stage 0
      root.querySelector<HTMLButtonElement>('[data-action="noble-next-stage"]')!.click();
      for (let i = 0; i < spec.stages.length; i++) {
        expect(root.querySelector('[data-action="noble-choose-option"]')).toBeNull();
        root.querySelector<HTMLButtonElement>('[data-action="noble-beat"]')!.click();
        const optBtn = root.querySelector<HTMLButtonElement>('[data-action="noble-choose-option"]');
        expect(optBtn, `${id} stage ${i} option button`).toBeTruthy();
        optBtn!.click();
        for (let beat=0; beat<2; beat++) {
          expect(root.querySelectorAll('.dialog-bottom-box .rpg-dialog-card')).toHaveLength(1);
          root.querySelector<HTMLButtonElement>('[data-action="noble-beat"]')!.click();
        }
        root.querySelector<HTMLButtonElement>('[data-action="noble-next-stage"]')!.click();
      }
      expect(root.querySelector('[data-action="noble-claim-reward"]')).toBeNull();
      root.querySelector<HTMLButtonElement>('[data-action="noble-beat"]')!.click();
      const selector = choice
        ? `[data-action="noble-claim-reward"][data-choice="${choice}"]`
        : '[data-action="noble-claim-reward"]';
      const claimBtn = root.querySelector<HTMLButtonElement>(selector);
      expect(claimBtn, `${id} claim reward button`).toBeTruthy();
      claimBtn!.click();
    };

    // 1. Barron O'Borma -> "A Poisoned Land"
    walkNobleToReward('wanderer_barron_oborma');
    expect(store.state.unlockedSecretBookIds).toContain(BARRON_OBORMA_BOOK_ID);

    // 2. Count Daniel Tromped -> +$500 CAD ("loan")
    const cashBeforeTromped = store.state.dollars;
    walkNobleToReward('wanderer_count_tromped');
    expect(store.state.dollars).toBe(cashBeforeTromped + 500);

    // 3. High-Knight Jack F. Cannydie -> +62 poultry
    const poultryBeforeJfk = store.state.chickenCount;
    walkNobleToReward('wanderer_knight_cannydie');
    expect(store.state.chickenCount).toBe(poultryBeforeJfk + 62);

    // 4. Viscount Robert Nixxit -> hint only (0 cash, 0 poultry)
    const cashBeforeNix = store.state.dollars;
    const poultryBeforeNix = store.state.chickenCount;
    walkNobleToReward('wanderer_viscount_nixxit');
    expect(store.state.dollars).toBe(cashBeforeNix);
    expect(store.state.chickenCount).toBe(poultryBeforeNix);

    // 5. Earl George Double-You Hedge -> politely declines painting & sighs
    const sighsBefore = (sound.playDillonSigh as ReturnType<typeof vi.fn>).mock.calls.length;
    walkNobleToReward('wanderer_earl_hedge');
    expect((sound.playDillonSigh as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThan(sighsBefore);

    // 6. Lord Reginald Regent -> $75 CAD "welfare" money
    const cashBeforeRegent = store.state.dollars;
    walkNobleToReward('wanderer_lord_regent');
    expect(store.state.dollars).toBe(cashBeforeRegent + 75);

    // 7. Marques Will Klingon -> +3 BBQ leftovers
    const poultryBeforeKlingon = store.state.chickenCount;
    walkNobleToReward('wanderer_marques_klingon');
    expect(store.state.chickenCount).toBe(poultryBeforeKlingon + 3);

    // Non-revisitable noble cannot be re-completed
    expect(store.completeNobleQuest('wanderer_count_tromped').ok).toBe(false);

    // 8. Esquire Johnny Carver -> choose $20, then revisit after cooldown for a non-rare missing book, then 10 poultry!
    const cashBeforeCarver = store.state.dollars;
    walkNobleToReward('wanderer_esquire_carver', 'cash');
    expect(store.state.dollars).toBe(cashBeforeCarver + 20);
    expect(store.getEsquireCarverCooldownRemainingMs()).toBeGreaterThan(0);

    // Simulate cooldown expiry -> revisit Johnny Carver for a random missing non-rare book!
    store.state.esquireCarverCooldownUntil = Date.now() - ESQUIRE_CARVER_COOLDOWN_MS;
    const booksBefore = store.state.ownedBookIds.length;
    ui.openWanderer('wanderer_esquire_carver');
    root.querySelector<HTMLButtonElement>('[data-action="noble-claim-reward"][data-choice="book"]')!.click();
    expect(store.state.ownedBookIds.length).toBe(booksBefore + 1);
    const giftedBookId = store.state.ownedBookIds[store.state.ownedBookIds.length - 1];
    expect(['common', 'uncommon']).toContain(getBookRarity(giftedBookId));

    // Simulate cooldown expiry again -> revisit Johnny Carver for 10 poultry!
    store.state.esquireCarverCooldownUntil = Date.now() - ESQUIRE_CARVER_COOLDOWN_MS;
    const poultryBeforeCarver = store.state.chickenCount;
    ui.openWanderer('wanderer_esquire_carver');
    root.querySelector<HTMLButtonElement>('[data-action="noble-claim-reward"][data-choice="poultry"]')!.click();
    expect(store.state.chickenCount).toBe(poultryBeforeCarver + 10);

    // Verify Nobles group appears in Debug NPCs tab
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
    root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="debug-tab"][data-tab="npcs"]')?.click();
    expect(root.textContent).toContain('Nobles');
    expect(root.textContent).toContain('Barron O’Borma');
    expect(root.textContent).toContain('Esquire Johnny Carver');
  });

  it('spawns musicians early, triggers illuminated Citadel swoop on "Who is sitting on the Citadel?", and weaves Noble mentions into all 6 Billionaires', () => {
    const { root, ui, store, scene } = createHarness();
    // Musicians appear early (0 cards)
    expect(store.isSecondaryWandererUnlocked('wanderer_neil_old')).toBe(true);
    expect(store.isSecondaryWandererUnlocked('wanderer_hairy_magg')).toBe(true);

    // Asking a musician "Who is sitting on the Citadel?" launches the Citadel swoop & reveals 6ixxer + Hairy Magg
    ui.openWanderer('wanderer_neil_old');
    // Advance multi-beat greeting if present
    for (let b = 0; b < 4; b++) {
      const nextBeat = root.querySelector<HTMLButtonElement>('[data-action="wanderer-beat-next"]');
      if (!nextBeat) break;
      nextBeat.click();
    }
    const citadelBtn = root.querySelector<HTMLButtonElement>('[data-action="ask-musician-citadel"]');
    expect(citadelBtn).toBeTruthy();
    citadelBtn!.click();
    expect(scene.playSixxerRimCinematic).toHaveBeenCalled();
    expect(root.textContent).toContain('6ixxer the Drake');
    expect(root.textContent).toContain('Hairy Magg');

    // Every single one of the 6 Billionaires mentions an era-matched Noble in passing
    const nobleNames = NOBLE_SPECS.map((n) => n.name);
    for (const b of BILLIONAIRE_SPECS) {
      const mentionsNoble = nobleNames.some((nm) => b.greeting.includes(nm));
      expect(mentionsNoble, `${b.name} should mention a Noble in passing`).toBe(true);
    }
  });

  it('runs super-rare Oracle Myhat Mycandy across all 8 tribes, vanishes into dust on close, relocates, and pretends not to know Dillon', () => {
    const { root, ui, store, scene } = createHarness();
    expect(MYHAT_SPAWN_SPOTS.length).toBeGreaterThanOrEqual(8);
    expect(MYHAT_TRIBE_ORACLES).toHaveLength(8);

    const firstSpot = store.getMyhatCurrentSpot();
    ui.openWanderer(MYHAT_MYCANDY_ID);
    expect(root.textContent).toContain('Myhat Mycandy');
    expect(root.textContent).toContain('Wandering Oracle');

    // Ask about tribes (e.g., Billionaires & Nobles)
    root.querySelector<HTMLButtonElement>('[data-action="myhat-ask-tribe"][data-tribe="billionaires"]')!.click();
    expect(root.textContent).toContain('Quiet Counsel');
    root.querySelector<HTMLButtonElement>('[data-action="myhat-ask-tribe"][data-tribe="nobles"]')!.click();
    expect(root.textContent).toContain('Nobles');

    // Closing dialogue vanishes Myhat into dust and relocates him to a DIFFERENT spot
    root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
    expect(scene.playMyhatDustVanish).toHaveBeenCalled();
    const secondSpot = store.getMyhatCurrentSpot();
    expect(secondSpot.id).not.toBe(firstSpot.id);
    expect(store.state.myhatEncounterCount).toBe(1);

    // Re-encountering Myhat triggers his funny deadpan "pretending not to know Dillon" greeting!
    ui.openWanderer(MYHAT_MYCANDY_ID);
    expect(root.textContent).toContain('Totally Unfamiliar Stranger');
  });
});
