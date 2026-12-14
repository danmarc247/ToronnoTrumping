// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
import {
  CINEMA_BUILDINGS,
  CINEMA_CARTOON_REELS,
  CINEMA_DIRECTORS,
  CINEMA_DIRECTOR_BOOKS,
  pickCartoonReelForVisit,
  pickDirectorForCinemaVisit
} from '../src/data/cinemaDirectors';
import { getBuildingById } from '../src/data/worldMap';
import { getBookRarity } from '../src/data/shopsAndEvents';
import { NPCS } from '../src/data/npcs';
import { Y_APP_BARKS } from '../src/data/yAppBarks';
import { STREETCAR_OVERHEARD_LINES } from '../src/data/toronnoFeatures';
import { GameStore } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import type { GameSceneController } from '../src/scene/GameSceneController';
import type { SoundEngine } from '../src/audio/SoundEngine';

const ROOT_DIR = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));

function createHarness() {
  document.body.innerHTML = '<div id="ui-root"></div>';
  const root = document.getElementById('ui-root')!;
  const store = new GameStore();
  store.state.phase = 'exploring_night';
  const sound = {
    unlock: vi.fn(),
    playUiOpen: vi.fn(),
    playUiClose: vi.fn(),
    playUiClick: vi.fn(),
    playNpcGibberish: vi.fn(),
    stopNpcGibberish: vi.fn(),
    playDillonGibberish: vi.fn(),
    stopDillonGibberish: vi.fn(),
    playDillonSigh: vi.fn(),
    playGothicCue: vi.fn(),
    playRitualHum: vi.fn(),
    setMode: vi.fn(),
    setVolumes: vi.fn(),
    isMuted: () => false
  } as unknown as SoundEngine;
  const scene = {
    enterBuildingScene: vi.fn(),
    exitBuildingScene: vi.fn(),
    enterCinemaWithDirector: vi.fn(),
    teleportExterior: vi.fn(),
    syncProgressVisuals: vi.fn(),
    setDialogZoom: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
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

describe('Outer Art-House Cinemas, 5 French/Franco-Canadian Directors & Andy Ryan Name Fix', () => {
  it('1) Defines 2 enterable outer cinemas with ironic names & verifies all 7 archive.org cartoon MP4s + 3 artist GLBs + gull assets on disk', () => {
    expect(CINEMA_BUILDINGS).toHaveLength(2);
    for (const cb of CINEMA_BUILDINGS) {
      expect(cb.interiorTheme).toBe('cinema');
      expect(getBuildingById(cb.id)?.name).toBe(cb.name);
      expect(Math.hypot(cb.x, cb.z)).toBeGreaterThan(140);
    }

    expect(CINEMA_CARTOON_REELS.length).toBeGreaterThanOrEqual(5);
    for (const reel of CINEMA_CARTOON_REELS) {
      const full = path.join(ROOT_DIR, 'public', reel.videoPath.replace(/^\//, ''));
      expect(fs.existsSync(full), `Missing video ${full}`).toBe(true);
      expect(fs.statSync(full).size).toBeGreaterThan(15_000);
    }

    for (const rel of [
      'public/models/npc_director_1.glb',
      'public/models/npc_director_2.glb',
      'public/models/npc_director_3.glb',
      'public/models/shoreline_gull.glb',
      'public/audio/sfx/lake_gulls.mp3'
    ]) {
      const full = path.join(ROOT_DIR, rel);
      expect(fs.existsSync(full), `Missing asset ${rel}`).toBe(true);
      expect(fs.statSync(full).size).toBeGreaterThan(10_000);
    }
  });

  it('2) Defines all 5 requested French/Franco-Canadian directors with authentic themes, mock accents / silent mime, and 5 epic cinema books', () => {
    expect(CINEMA_DIRECTORS).toHaveLength(5);
    expect(CINEMA_DIRECTOR_BOOKS).toHaveLength(5);

    const byId = new Map(CINEMA_DIRECTORS.map((d) => [d.id, d]));

    // 1. Duc Croissant (Luc Besson): 5th/6th/7th element + PROFESSIONAL
    const duc = JSON.stringify(byId.get('dir_duc_croissant'));
    expect(duc.toLowerCase()).toContain('fifth');
    expect(duc.toLowerCase()).toContain('sixth');
    expect(duc.toLowerCase()).toContain('seventh');
    expect(duc).toContain('PROFESSIONAL');

    // 2. François Truffe (Truffaut): elaborate truffle cooking recipes
    const truffe = JSON.stringify(byId.get('dir_francois_truffe'));
    expect(truffe.toLowerCase()).toContain('truffle');
    expect(truffe.toLowerCase()).toContain('recipe');

    // 3. Jacques Taxi (Tati): mostly mimes without spoken dialogue
    const taxi = byId.get('dir_jacques_taxi')!;
    expect(taxi.isMime).toBe(true);
    expect(taxi.greeting).toContain('*');

    // 4. Dani Vieille-Neuf (Denis Villeneuve): hates sand/desert, Mexico not better, Arrival 2049, sand in camera
    const dani = JSON.stringify(byId.get('dir_dani_vieille_neuf'));
    expect(dani.toLowerCase()).toContain('sand');
    expect(dani.toLowerCase()).toContain('desert');
    expect(dani).toContain('Mexico');
    expect(dani).toContain('2049');
    expect(dani.toLowerCase()).toContain('arrival');
    expect(dani.toLowerCase()).toContain('camera');

    // 5. Jean Reblanc (Jean Renoir): annoyed to be mistaken for a PAINTER
    const reblanc = JSON.stringify(byId.get('dir_jean_reblanc'));
    expect(reblanc).toContain('PAINTER');

    for (const book of CINEMA_DIRECTOR_BOOKS) {
      expect(getBookRarity(book.id)).toBe('epic');
    }
  });

  it('3) Completes an interactive multi-stage Director dialog in GameUI and awards their rare cinema book + Dillon sigh', () => {
    const { root, store, sound, ui } = createHarness();
    const dir = pickDirectorForCinemaVisit('cinema_obscura', [], 1);
    const reel = pickCartoonReelForVisit('cinema_obscura', 1);

    ui.openCinemaDirector(dir.id, 'cinema_obscura', reel.id);
    expect(root.innerHTML).toContain(dir.name);
    expect(root.innerHTML).toContain('archive.org');

    root.querySelector<HTMLButtonElement>('[data-action="cinema-dir-start"]')!.click();
    for (let s = 0; s < dir.stages.length; s++) {
      const choices = root.querySelectorAll<HTMLButtonElement>('[data-action="cinema-dir-choice"]');
      expect(choices.length).toBe(3);
      choices[0].click();
      root.querySelector<HTMLButtonElement>('[data-action="cinema-dir-next"]')!.click();
    }

    expect(store.isDirectorCompleted(dir.id)).toBe(true);
    expect(store.state.ownedBookIds).toContain(dir.rewardBookId);
    expect(sound.playDillonSigh).toHaveBeenCalledTimes(1);
  });

  it('4) Other people and feeds across Toronno mention both outer cinemas', () => {
    const foreman = NPCS.find((n) => n.id === 'npc_foreman');
    expect(JSON.stringify(foreman)).toContain('Cinéma Obscura');
    expect(JSON.stringify(Y_APP_BARKS)).toContain('Projectionniste Mouillé');
    expect(STREETCAR_OVERHEARD_LINES.some((l) => l.includes('Cinéma Obscura'))).toBe(true);
  });

  it('5) Andy Ryan is ALWAYS "Andy Ryan" — zero mixed-up "Ryan Andy" strings anywhere in src/', () => {
    const srcRoot = path.join(ROOT_DIR, 'src');
    const offenders: string[] = [];
    const walk = (d: string) => {
      for (const e of fs.readdirSync(d)) {
        const full = path.join(d, e);
        if (fs.statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(e)) {
          if (/\bRyan\s+Andy\b/.test(fs.readFileSync(full, 'utf8'))) offenders.push(full);
        }
      }
    };
    walk(srcRoot);
    expect(offenders).toEqual([]);
  });
});
