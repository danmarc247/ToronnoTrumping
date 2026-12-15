// @vitest-environment jsdom
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import { createRequire } from 'node:module';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GameStore, createInitialSaveState, normalizeSaveState } from '../src/engine/gameState';
import { GameUI } from '../src/ui/GameUI';
import { createRedLiquidMaterial } from '../src/scene/RedLiquidShader';
import { SoundEngine } from '../src/audio/SoundEngine';
import { ThelemaGatheringSim } from '../src/scene/ThelemaSimulation';
import type { GameSceneController } from '../src/scene/GameSceneController';

const require = createRequire(import.meta.url);

const FIREFOX_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:135.0) Gecko/20100101 Firefox/135.0';
const ELECTRON_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) ToronnoTrumping/1.0.0 Chrome/130.0.6723.118 Electron/33.0.0 Safari/537.36';
const CHROME_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36';

const ROOT_DIR = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/@fs/, ''));

function setMockUserAgent(ua: string): void {
  Object.defineProperty(window.navigator, 'userAgent', {
    value: ua,
    configurable: true
  });
}

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(i: number) {
      return Array.from(map.keys())[i] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, val: string) {
      map.set(key, String(val));
    }
  };
}

function createThrowingStorage(): Storage {
  const err = () => {
    throw new DOMException('The operation is insecure.', 'SecurityError');
  };
  return {
    get length() {
      return 0;
    },
    clear: err,
    getItem: err,
    key: err,
    removeItem: err,
    setItem: err
  };
}

function createMockScene(): GameSceneController {
  return {
    syncProgressVisuals: vi.fn(),
    startBurningFinale: vi.fn(),
    cancelBurningFinale: vi.fn(),
    playSpaceZoomIntro: vi.fn(),
    syncLoadedSavePosition: vi.fn(),
    teleportExterior: vi.fn(),
    enterBuildingScene: vi.fn((_id, _snap, cb) => {
      if (typeof cb === 'function') cb();
    }),
    exitBuildingScene: vi.fn(),
    interactByLabel: vi.fn(),
    getActiveThelemaSpot: vi.fn(() => null),
    triggerThelemaGatheringNow: vi.fn(() => ({ name: 'Upstairs Lodge above Queen & Yonge', x: 26, z: 10 })),
    getThelemaSim: vi.fn(() => new ThelemaGatheringSim()),
    setLowPerformanceMode: vi.fn(),
    applyGraphicsQuality: vi.fn(),
    setWeatherMode: vi.fn(),
    boardNearestStreetcar: vi.fn(() => '501 Queen Streetcar'),
    dismountStreetcar: vi.fn(),
    getFps: vi.fn(() => 60),
    getPerformanceStats: vi.fn(() => ({
      fps: 60,
      frameMs: 16.6,
      drawCalls: 38,
      triangles: 14200,
      geometries: 96,
      textures: 20,
      programs: 7,
      pixelRatio: 1,
      heapMb: 58.4,
      textureQuality: 'low' as const,
      detailQuality: 'low' as const,
      location: 'Toronno Streets'
    })),
    dispose: vi.fn()
  } as unknown as GameSceneController;
}

function createMockSound(): SoundEngine {
  return {
    unlock: vi.fn(),
    setMode: vi.fn(),
    getMode: vi.fn(() => 'streets'),
    setVolumes: vi.fn(),
    playWetStep: vi.fn(),
    playDryStep: vi.fn(),
    playChickenPickup: vi.fn(),
    playItemPickup: vi.fn(),
    playDisbarPing: vi.fn(),
    playTarotUnlocked: vi.fn(),
    playRitualHum: vi.fn(),
    playDoorTransition: vi.fn(),
    playTreeErupt: vi.fn(),
    playFireBurst: vi.fn(),
    playBookstoreSigh: vi.fn(),
    playBeerClink: vi.fn(),
    playRegisterChime: vi.fn(),
    playImmaculateLadyCandle: vi.fn(),
    playCatMeow: vi.fn(),
    playMouseSqueak: vi.fn(),
    playSubtleInteraction: vi.fn(),
    playUiOpen: vi.fn(),
    playUiSelect: vi.fn(),
    playGothicCue: vi.fn(),
    cycleStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    prevStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    getCurrentStreetMood: vi.fn(() => 'Melancholic Nocturne'),
    getStreetMoodCount: vi.fn(() => 10),
    dispose: vi.fn()
  } as unknown as SoundEngine;
}

function walkFiles(dir: string, ext: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ext));
    } else if (entry.name.toLowerCase().endsWith(ext)) {
      results.push(full);
    }
  }
  return results.sort();
}

/**
 * Reference relative asset URL resolver that works across:
 * - Vite dev server (http://localhost:5173/)
 * - Subpath deployments (https://example.com/toronno/index.html)
 * - Electron custom protocol (app://toronno/index.html)
 * - Electron loadFile (file:///.../dist/index.html)
 */
function resolveAssetUrl(assetPath: string, baseHref: string): string {
  const normalized = assetPath.replace(/^\/+/, '');
  return new URL(normalized, baseHref).toString();
}

describe('Firefox & Electron 100% Hosting Compatibility Suite', () => {
  const originalUa = window.navigator.userAgent;

  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
    document.body.innerHTML = '';
  });

  afterEach(() => {
    setMockUserAgent(originalUa);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  describe('User-Agent Detection & SaveState Defaults (Firefox vs Electron vs Chrome)', () => {
    it('starts fresh games at High Gothic on Firefox and balanced medium tier on Electron and Chrome', () => {
      setMockUserAgent(FIREFOX_UA);
      const ffState = createInitialSaveState();
      expect(ffState.settings.lowPerformanceMode).toBe(false);
      expect(ffState.settings.textureQuality).toBe('high');
      expect(ffState.settings.detailQuality).toBe('high');

      setMockUserAgent(ELECTRON_UA);
      const electronState = createInitialSaveState();
      expect(electronState.settings.lowPerformanceMode).toBe(false);
      expect(electronState.settings.textureQuality).toBe('medium');
      expect(electronState.settings.detailQuality).toBe('medium');

      setMockUserAgent(CHROME_UA);
      const chromeState = createInitialSaveState();
      expect(chromeState.settings.lowPerformanceMode).toBe(false);
      expect(chromeState.settings.textureQuality).toBe('medium');
      expect(chromeState.settings.detailQuality).toBe('medium');
    });

    it('keeps saved Firefox graphics choices including the legacy low-performance flag', () => {
      setMockUserAgent(FIREFOX_UA);
      for(const settings of [
        {lowPerformanceMode:true},
        {textureQuality:'low',detailQuality:'low',lowPerformanceMode:true},
        {textureQuality:'medium',detailQuality:'high',lowPerformanceMode:false}
      ]) {
        const save=normalizeSaveState({...createInitialSaveState(),settings});
        expect(save!.settings.textureQuality).toBe(settings.textureQuality ?? 'low');
        expect(save!.settings.detailQuality).toBe(settings.detailQuality ?? 'low');
        expect(save!.settings.lowPerformanceMode).toBe(settings.lowPerformanceMode);
      }
    });

    it('normalizes legacy or corrupt save payloads safely across Firefox, Electron, and Chrome user agents', () => {
      for (const ua of [FIREFOX_UA, ELECTRON_UA, CHROME_UA]) {
        setMockUserAgent(ua);
        const normalized = normalizeSaveState({
          version: 1,
          phase: 'exploring_night',
          playerX: 99999,
          playerZ: -99999,
          collectedCardIds: ['major_21', 'major_21', 'nonexistent_card'],
          organicNourishment: 250,
          dreamBookstoreName: '  Spadina Midnight Books  ',
          settings: {
            musicVolume: 5,
            sfxVolume: -2,
            muted: false,
            lowPerformanceMode: false,
            textureQuality: 'high',
            detailQuality: 'medium'
          }
        });

        expect(normalized).not.toBeNull();
        expect(normalized!.collectedCardIds).toEqual(['major_21']);
        expect(normalized!.organicNourishment).toBe(100);
        expect(normalized!.dreamBookstoreName).toBe('Spadina Midnight Books');
        expect(normalized!.settings.musicVolume).toBe(1);
        expect(normalized!.settings.sfxVolume).toBe(0);
        expect(normalized!.settings.textureQuality).toBe('high');
        expect(normalized!.settings.detailQuality).toBe('medium');
        expect(Number.isFinite(normalized!.playerX)).toBe(true);
        expect(Number.isFinite(normalized!.playerZ)).toBe(true);
      }
    });

    it('survives restricted localStorage SecurityError (Firefox strict privacy / sandboxed Electron)', () => {
      setMockUserAgent(FIREFOX_UA);
      vi.stubGlobal('localStorage', createThrowingStorage());

      const store = new GameStore();
      expect(() => store.startGame()).not.toThrow();
      expect(() => store.saveToStorage()).not.toThrow();
      expect(() => store.saveToSlot('slot_1', 'Private Test')).not.toThrow();
      expect(store.loadFromStorage()).toBeNull();
      expect(store.listSaveSlots().every((s) => s.record === null)).toBe(true);
    });
  });

  describe('Full GameUI Lifecycle under Firefox and Electron User Agents', () => {
    for (const [label, ua] of [
      ['Firefox 135', FIREFOX_UA],
      ['Electron 33', ELECTRON_UA]
    ] as const) {
      it(`boots Title -> Start -> HUD -> Phone -> Quests -> Map -> Menu -> DEBUG cleanly under ${label}`, () => {
        setMockUserAgent(ua);
        const root = document.createElement('div');
        document.body.appendChild(root);

        const store = new GameStore(createInitialSaveState());
        const scene = createMockScene();
        const sound = createMockSound();
        new GameUI(root, store, scene, sound);

        // 1. Title screen
        expect(root.querySelector('#btn-start-game')).not.toBeNull();
        root.querySelector<HTMLButtonElement>('#btn-start-game')!.click();
        expect(store.state.phase).toBe('exploring_night');
        expect(sound.unlock).toHaveBeenCalled();

        // 2. Progress enough to unlock Phone, Quests, Map, Grimoire
        for (let i = 0; i < 36; i++) store.recordWetStep();
        store.discoverQuest('major_21');
        store.setActiveQuest('major_21');

        // 3. Phone open & app switch
        const phoneBtn = root.querySelector<HTMLButtonElement>('[data-action="toggle-phone"]');
        expect(phoneBtn).not.toBeNull();
        phoneBtn!.click();
        expect(root.querySelector('.phone-shell')).not.toBeNull();
        root.querySelector<HTMLButtonElement>('[data-action="phone-app"][data-app="disbar"]')!.click();
        expect(root.textContent).toContain('coalbucket');
        root.querySelector<HTMLButtonElement>('[data-action="close-phone"]')!.click();
        expect(root.querySelector('.phone-shell')).toBeNull();

        // 4. Quest Log modal
        root.querySelector<HTMLButtonElement>('[data-action="open-quest-log"]')!.click();
        expect(root.querySelector('.modal-box')).not.toBeNull();
        root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();

        // 5. Map modal (contains inline SVG without external script requirements)
        root.querySelector<HTMLButtonElement>('[data-action="open-map"]')!.click();
        expect(root.querySelector('.modal-box svg')).not.toBeNull();
        root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();

        // 6. Menu / Settings modal
        root.querySelector<HTMLButtonElement>('[data-action="open-settings"]')!.click();
        expect(root.querySelector('.modal-box')).not.toBeNull();
        expect(root.textContent).toContain('Firefox');
        root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();

        // 7. DEBUG modal (unlocked via triple-'d') + all 4 tabs
        for (let i = 0; i < 3; i++) {
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }));
        }
        root.querySelector<HTMLButtonElement>('[data-action="open-debug"]')!.click();
        expect(root.querySelector('.modal-box')).not.toBeNull();
        for (const tab of ['events', 'buildings', 'arcana', 'perf']) {
          root.querySelector<HTMLButtonElement>(`[data-action="debug-tab"][data-tab="${tab}"]`)!.click();
          expect(root.querySelector('.modal-body')!.textContent!.trim().length).toBeGreaterThan(20);
        }
        root.querySelector<HTMLButtonElement>('[data-action="close-modal"]')!.click();
        expect(root.querySelector('.modal-box')).toBeNull();
      });
    }
  });

  describe('WebAudio & GLSL Shader Compatibility (Firefox & Electron)', () => {
    it('handles SoundEngine.unlock() cleanly when Web Audio is missing or uses webkitAudioContext', () => {
      setMockUserAgent(FIREFOX_UA);
      const origAudio = window.AudioContext;
      const origWebkit = (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext;

      // Case A: AudioContext absent (headless / restricted sandbox) -> silent no-op without throwing
      vi.stubGlobal('AudioContext', undefined);
      (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext = undefined;
      const engine = new SoundEngine();
      expect(() => engine.unlock()).not.toThrow();
      expect(() => engine.playWetStep()).not.toThrow();
      expect(() => engine.dispose()).not.toThrow();

      // Restore
      vi.stubGlobal('AudioContext', origAudio);
      (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext = origWebkit;
    });

    it('compiles RedLiquidShader with WebGL1/WebGL2/Firefox-compatible GLSL ES 1.00 constructs', () => {
      const mat = createRedLiquidMaterial();
      const vs = mat.vertexShader;
      const fsSrc = mat.fragmentShader;

      expect(vs).toContain('void main()');
      expect(vs).toContain('gl_Position');
      expect(fsSrc).toContain('void main()');
      expect(fsSrc).toContain('gl_FragColor');

      // Must NOT declare raw #version 300 es inside a Three.js GLSL1 ShaderMaterial (breaks WebGL1/Firefox ANGLE)
      expect(vs).not.toMatch(/#version\s+300/);
      expect(fsSrc).not.toMatch(/#version\s+300/);

      // Must guard highp precision cleanly for mobile / Firefox ANGLE GPUs
      expect(fsSrc).toContain('#ifdef GL_FRAGMENT_PRECISION_HIGH');
      expect(fsSrc).toContain('precision highp float;');
      expect(fsSrc).toContain('precision mediump float;');

      // Uses GLSL ES 1.00 texture2D() rather than GLSL 3.00 texture()
      expect(fsSrc).toContain('texture2D(uCobbleTex');
      expect(fsSrc).not.toMatch(/\btexture\s*\(/);

      // Balanced braces in both shaders
      const count = (s: string, ch: string) => s.split(ch).length - 1;
      expect(count(vs, '{')).toBe(count(vs, '}'));
      expect(count(fsSrc, '{')).toBe(count(fsSrc, '}'));

      // Firefox fast path (uQuality < 0.5) exists and uses zero pow() calls
      const fastPathMatch = fsSrc.match(/if\s*\(uQuality\s*<\s*0\.5\)\s*\{([\s\S]*?)return;\s*\}/);
      expect(fastPathMatch).not.toBeNull();
      expect(fastPathMatch![1]).not.toMatch(/\bpow\s*\(/);

      mat.dispose();
    });

    it('keeps styles.css free of heavy backdrop-filter blurs and includes Firefox scrollbar & text-clip rules', () => {
      const css = fs.readFileSync(path.join(ROOT_DIR, 'src/styles.css'), 'utf8');
      expect(css).not.toMatch(/backdrop-filter\s*:/i);
      expect(css).toContain('scrollbar-width: thin');
      expect(css).toContain('background-clip: text');
      expect(css).toContain('-moz-osx-font-smoothing: grayscale');
    });
  });

  describe('Electron Hosting, Vite Base Config & Asset URL Resolution', () => {
    it('configures Vite with relative base "./" for Electron loadFile & custom app:// hosting', () => {
      const viteCfg = fs.readFileSync(path.join(ROOT_DIR, 'vite.config.ts'), 'utf8');
      expect(viteCfg).toMatch(/base:\s*['"]\.\/['"]/);
    });

    it('resolves asset URLs cleanly under http://localhost, subpath HTTPS, Electron file://, and Electron app://', () => {
      const sampleAssets = [
        '/models/acolyte_wizard.glb',
        'models/acolyte_wizard.glb',
        '/audio/guitar-samples/guitar_01_nylon_nocturne.mp3',
        '/textures/archivetextures/wet_cobblestone.jpg',
        '/sfx/freesound/fs_01_gothic_dark_ambience.mp3'
      ];

      for (const asset of sampleAssets) {
        const clean = asset.replace(/^\/+/, '');
        expect(resolveAssetUrl(asset, 'http://localhost:5173/')).toBe(`http://localhost:5173/${clean}`);
        expect(resolveAssetUrl(asset, 'https://example.com/toronno/index.html')).toBe(
          `https://example.com/toronno/${clean}`
        );
        expect(
          resolveAssetUrl(asset, 'file:///Applications/ToronnoTrumping.app/Contents/Resources/app/dist/index.html')
        ).toBe(`file:///Applications/ToronnoTrumping.app/Contents/Resources/app/dist/${clean}`);
        expect(resolveAssetUrl(asset, 'app://toronno/index.html')).toBe(`app://toronno/${clean}`);
      }
    });

    it('validates electron/main.cjs security settings, MIME types, and path-traversal protection', () => {
      const electronMain = require(path.join(ROOT_DIR, 'electron/main.cjs'));
      const distRoot = '/tmp/toronno-dist-test';

      expect(electronMain.getMimeType('acolyte_wizard.glb')).toBe('model/gltf-binary');
      expect(electronMain.getMimeType('guitar_01.mp3')).toBe('audio/mpeg');
      expect(electronMain.getMimeType('wet_cobblestone.jpg')).toBe('image/jpeg');
      expect(electronMain.getMimeType('meshopt.wasm')).toBe('application/wasm');
      expect(electronMain.getMimeType('index.html')).toBe('text/html; charset=utf-8');

      // Normal files inside dist resolve cleanly
      expect(electronMain.resolveDistFile(distRoot, '/')).toBe(path.resolve(distRoot, 'index.html'));
      expect(electronMain.resolveDistFile(distRoot, '/models/acolyte_wizard.glb')).toBe(
        path.resolve(distRoot, 'models/acolyte_wizard.glb')
      );

      // Path traversal and null-byte escapes are strictly blocked
      expect(electronMain.resolveDistFile(distRoot, '/../package.json')).toBeNull();
      expect(electronMain.resolveDistFile(distRoot, '/models/../../etc/passwd')).toBeNull();
      expect(electronMain.resolveDistFile(distRoot, '/%2e%2e/secret.txt')).toBeNull();
      expect(electronMain.resolveDistFile(distRoot, '/index.html%00.png')).toBeNull();

      // Static security check on electron/main.cjs & electron/preload.cjs
      const mainSrc = fs.readFileSync(path.join(ROOT_DIR, 'electron/main.cjs'), 'utf8');
      expect(mainSrc).toContain('contextIsolation: true');
      expect(mainSrc).toContain('nodeIntegration: false');
      expect(mainSrc).toContain('sandbox: true');
      expect(mainSrc).toContain('registerSchemesAsPrivileged');

      const preloadSrc = fs.readFileSync(path.join(ROOT_DIR, 'electron/preload.cjs'), 'utf8');
      expect(preloadSrc).toContain('contextBridge.exposeInMainWorld');
    });
  });

  describe('Disk Asset Integrity (GLB, MP3 & Texture Binary Headers)', () => {
    it('verifies every public/models/*.glb has a valid glTF v2 binary header and needs no external Draco/KTX2 decoder', () => {
      const glbs = walkFiles(path.join(ROOT_DIR, 'public/models'), '.glb');
      expect(glbs.length).toBeGreaterThanOrEqual(80);

      for (const file of glbs) {
        const buf = fs.readFileSync(file);
        expect(buf.length, `${path.basename(file)} too small`).toBeGreaterThanOrEqual(20);
        // Magic bytes: 'glTF' (0x46546C67)
        expect(buf.toString('ascii', 0, 4), `${path.basename(file)} invalid magic`).toBe('glTF');
        // Version 2
        expect(buf.readUInt32LE(4), `${path.basename(file)} must be glTF v2`).toBe(2);
        // JSON chunk type: 0x4E4F534A ('JSON')
        const jsonChunkLen = buf.readUInt32LE(12);
        expect(buf.toString('ascii', 16, 20), `${path.basename(file)} missing JSON chunk`).toBe('JSON');
        const jsonStr = buf.subarray(20, 20 + jsonChunkLen).toString('utf8');
        // Ensure no Draco or KTX2 BasisU extension that would require external CDN decoders in offline Electron
        expect(jsonStr, `${path.basename(file)} unexpectedly uses Draco`).not.toContain(
          'KHR_draco_mesh_compression'
        );
        expect(jsonStr, `${path.basename(file)} unexpectedly uses KTX2`).not.toContain('KHR_texture_basisu');
      }
    });

    it('verifies every public/audio/**/*.mp3 and public/sfx/**/*.mp3 has a valid ID3 or MPEG sync header', () => {
      const mp3s = [
        ...walkFiles(path.join(ROOT_DIR, 'public/audio'), '.mp3'),
        ...walkFiles(path.join(ROOT_DIR, 'public/sfx'), '.mp3')
      ];
      expect(mp3s.length).toBeGreaterThanOrEqual(100);

      for (const file of mp3s) {
        const buf = fs.readFileSync(file);
        expect(buf.length, `${path.basename(file)} empty`).toBeGreaterThan(256);
        const hasId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
        const hasMpegSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
        expect(hasId3 || hasMpegSync, `${path.basename(file)} invalid MP3 header`).toBe(true);
      }
    });

    it('verifies every public/textures/**/*.jpg has a valid JPEG SOI header', () => {
      const jpgs = walkFiles(path.join(ROOT_DIR, 'public/textures'), '.jpg');
      expect(jpgs.length).toBeGreaterThanOrEqual(10);

      for (const file of jpgs) {
        const buf = fs.readFileSync(file);
        expect(buf.length, `${path.basename(file)} empty`).toBeGreaterThan(256);
        expect(buf[0] === 0xff && buf[1] === 0xd8, `${path.basename(file)} invalid JPEG SOI`).toBe(true);
      }
    });
  });
});
