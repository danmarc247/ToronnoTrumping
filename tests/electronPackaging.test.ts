// @vitest-environment node
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import fs from 'node:fs';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import os from 'node:os';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import path from 'node:path';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import vm from 'node:vm';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import { execFileSync } from 'node:child_process';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import { createRequire } from 'node:module';
// @ts-expect-error Node built-in module used in Vitest environment without @types/node
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ELECTRON_DIR = path.join(ROOT_DIR, 'electron');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const NODE_BIN = (globalThis as unknown as { process: { execPath: string } }).process.execPath;

const electronMain = require(path.join(ELECTRON_DIR, 'main.cjs'));

function createEmitter() {
  const listeners = new Map<string, Array<(...args: unknown[]) => void>>();
  return {
    on(event: string, fn: (...args: unknown[]) => void) {
      const list = listeners.get(event) ?? [];
      list.push(fn);
      listeners.set(event, list);
    },
    once(event: string, fn: (...args: unknown[]) => void) {
      const wrapped = (...args: unknown[]) => {
        const list = listeners.get(event) ?? [];
        listeners.set(
          event,
          list.filter((item) => item !== wrapped)
        );
        fn(...args);
      };
      this.on(event, wrapped);
    },
    emit(event: string, ...args: unknown[]) {
      for (const fn of [...(listeners.get(event) ?? [])]) {
        fn(...args);
      }
    }
  };
}

describe('Electron Desktop Runtime & Cross-Platform Packaging Suite', () => {
  describe('Required Files & Node Syntax Checks', () => {
    it('contains all runtime, icon, builder, verification, and documentation files', () => {
      const required = [
        'electron/main.cjs',
        'electron/preload.cjs',
        'electron/icon.svg',
        'electron/icon.png',
        'electron/icon-512.png',
        'electron/icon.icns',
        'electron/icon.ico',
        'electron/verify-electron-bundle.mjs',
        'electron/README.md',
        'electron-builder.yml'
      ];
      for (const rel of required) {
        const full = path.join(ROOT_DIR, rel);
        expect(fs.existsSync(full), `Missing ${rel}`).toBe(true);
      }
    });

    it('passes node --check on electron/main.cjs and electron/preload.cjs', () => {
      for (const rel of ['electron/main.cjs', 'electron/preload.cjs']) {
        expect(() =>
          execFileSync(NODE_BIN, ['--check', path.join(ROOT_DIR, rel)], { stdio: 'pipe' })
        ).not.toThrow();
      }
    });
  });

  describe('Cross-Platform Chromium WebGL & GPU Optimization Flags', () => {
    it('configures core GPU rasterization switches and ANGLE Metal on macOS', () => {
      const switches: string[][] = electronMain.getGpuSwitches('darwin');
      expect(switches).toContainEqual(['enable-gpu-rasterization']);
      expect(switches).toContainEqual(['enable-zero-copy']);
      expect(switches).toContainEqual(['ignore-gpu-blocklist']);
      expect(switches).toContainEqual(['enable-accelerated-2d-canvas']);
      expect(switches).toContainEqual(['use-angle', 'metal']);
    });

    it('configures core GPU rasterization switches and ANGLE D3D11 on Windows', () => {
      const switches: string[][] = electronMain.getGpuSwitches('win32');
      expect(switches).toContainEqual(['enable-gpu-rasterization']);
      expect(switches).toContainEqual(['enable-zero-copy']);
      expect(switches).toContainEqual(['ignore-gpu-blocklist']);
      expect(switches).toContainEqual(['enable-accelerated-2d-canvas']);
      expect(switches).toContainEqual(['use-angle', 'd3d11']);
    });

    it('applies every switch to app.commandLine.appendSwitch before ready', () => {
      const appendSwitch = vi.fn();
      const mockApp = { commandLine: { appendSwitch } };
      const applied = electronMain.applyGpuFlags(mockApp, 'darwin');
      expect(applied.length).toBeGreaterThanOrEqual(6);
      expect(appendSwitch).toHaveBeenCalledWith('enable-gpu-rasterization');
      expect(appendSwitch).toHaveBeenCalledWith('enable-zero-copy');
      expect(appendSwitch).toHaveBeenCalledWith('ignore-gpu-blocklist');
      expect(appendSwitch).toHaveBeenCalledWith('enable-accelerated-2d-canvas');
      expect(appendSwitch).toHaveBeenCalledWith('use-angle', 'metal');
    });
  });

  describe('Window Security, Background Throttling, Menus & Navigation Guards', () => {
    it('creates BrowserWindow with dark #08060d background, strict sandbox, and dynamic throttling', () => {
      const winEmitter = createEmitter();
      const wcEmitter = createEmitter();
      let capturedOptions: Record<string, unknown> = {};
      let windowOpenHandler: ((details: { url: string }) => { action: string }) | null = null;
      let fullScreen = false;
      let minimized = false;

      const setBackgroundThrottling = vi.fn();
      const loadURL = vi.fn();
      const show = vi.fn();
      const setFullScreen = vi.fn((val: boolean) => {
        fullScreen = val;
      });
      const openExternal = vi.fn();
      const setApplicationMenu = vi.fn();

      const mockWin = {
        on: winEmitter.on.bind(winEmitter),
        once: winEmitter.once.bind(winEmitter),
        show,
        maximize: vi.fn(),
        unmaximize: vi.fn(),
        setSize: vi.fn(),
        center: vi.fn(),
        setFullScreen,
        isFullScreen: () => fullScreen,
        isMaximized: () => false,
        isMinimized: () => minimized,
        isDestroyed: () => false,
        getBounds: () => ({ width: 1366, height: 860, x: 40, y: 40 }),
        loadURL,
        loadFile: vi.fn(),
        webContents: {
          on: wcEmitter.on.bind(wcEmitter),
          setBackgroundThrottling,
          setWindowOpenHandler: (fn: (details: { url: string }) => { action: string }) => {
            windowOpenHandler = fn;
          }
        }
      };

      const BrowserWindow = vi.fn(function (opts: Record<string, unknown>) {
        capturedOptions = opts;
        return mockWin;
      });

      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toronno-win-'));
      const statePath = path.join(tmpDir, 'window-state.json');

      try {
        electronMain.createWindow(
          {
            app: { getPath: () => tmpDir, getVersion: () => '1.0.0', isPackaged: true },
            BrowserWindow,
            Menu: { buildFromTemplate: (t: unknown) => t, setApplicationMenu },
            shell: { openExternal }
          },
          { platform: 'win32', windowStatePath: statePath, devUrl: '' }
        );

        expect(capturedOptions.backgroundColor).toBe('#08060d');
        expect(capturedOptions.show).toBe(false);
        expect(capturedOptions.icon).toBe(path.join(ELECTRON_DIR, 'icon.ico'));

        const wp = capturedOptions.webPreferences as Record<string, unknown>;
        expect(wp.contextIsolation).toBe(true);
        expect(wp.nodeIntegration).toBe(false);
        expect(wp.sandbox).toBe(true);
        expect(wp.webSecurity).toBe(true);
        expect(wp.backgroundThrottling).toBe(true);
        expect(wp.preload).toBe(path.join(ELECTRON_DIR, 'preload.cjs'));
        expect(wp.additionalArguments).toContain('--toronno-version=1.0.0');

        expect(loadURL).toHaveBeenCalledWith('app://toronno/index.html');
        expect(setApplicationMenu).toHaveBeenCalledTimes(1);

        // Reveal on ready-to-show disables throttling for uncapped native refresh
        winEmitter.emit('ready-to-show');
        expect(show).toHaveBeenCalledTimes(1);
        expect(setBackgroundThrottling).toHaveBeenCalledWith(false);

        // Minimize re-enables background throttling; restore uncapped again
        minimized = true;
        winEmitter.emit('minimize');
        expect(setBackgroundThrottling).toHaveBeenLastCalledWith(true);

        minimized = false;
        winEmitter.emit('restore');
        expect(setBackgroundThrottling).toHaveBeenLastCalledWith(false);

        // External link handling denies popup and opens only safe https/http externally
        expect(windowOpenHandler).not.toBeNull();
        expect(windowOpenHandler!({ url: 'https://thelemapedia.org/index.php/Thelema' })).toEqual({
          action: 'deny'
        });
        expect(openExternal).toHaveBeenCalledWith('https://thelemapedia.org/index.php/Thelema');

        openExternal.mockClear();
        expect(windowOpenHandler!({ url: 'javascript:alert(1)' })).toEqual({ action: 'deny' });
        expect(windowOpenHandler!({ url: 'file:///etc/passwd' })).toEqual({ action: 'deny' });
        expect(openExternal).not.toHaveBeenCalled();

        // Top-level navigation guard
        const navEvtAllowed = { preventDefault: vi.fn() };
        wcEmitter.emit('will-navigate', navEvtAllowed, 'app://toronno/index.html');
        expect(navEvtAllowed.preventDefault).not.toHaveBeenCalled();

        const navEvtExternal = { preventDefault: vi.fn() };
        wcEmitter.emit('will-navigate', navEvtExternal, 'https://en.wikipedia.org/wiki/Toronto');
        expect(navEvtExternal.preventDefault).toHaveBeenCalledTimes(1);
        expect(openExternal).toHaveBeenCalledWith('https://en.wikipedia.org/wiki/Toronto');

        // Subframe iframe guard allows Thelemapedia/Wikipedia and blocks unknown origins
        const frameAllowed = { url: 'https://thelemapedia.org/index.php/Main_Page', preventDefault: vi.fn() };
        wcEmitter.emit('will-frame-navigate', frameAllowed);
        expect(frameAllowed.preventDefault).not.toHaveBeenCalled();

        const frameBlocked = { url: 'https://evil.example.com/phish', preventDefault: vi.fn() };
        wcEmitter.emit('will-frame-navigate', frameBlocked);
        expect(frameBlocked.preventDefault).toHaveBeenCalledTimes(1);

        // Webview attachment blocked
        const webviewEvt = { preventDefault: vi.fn() };
        wcEmitter.emit('will-attach-webview', webviewEvt);
        expect(webviewEvt.preventDefault).toHaveBeenCalledTimes(1);

        // F11 toggles full screen
        const f11Evt = { preventDefault: vi.fn() };
        wcEmitter.emit('before-input-event', f11Evt, {
          type: 'keyDown',
          key: 'F11',
          control: false,
          alt: false,
          meta: false
        });
        expect(f11Evt.preventDefault).toHaveBeenCalledTimes(1);
        expect(setFullScreen).toHaveBeenCalledWith(true);

        // Close persists window state cleanly
        winEmitter.emit('close');
        expect(fs.existsSync(statePath)).toBe(true);
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    });

    it('builds native macOS and Windows application menus with fullscreen accelerators', () => {
      const macMenu = electronMain.buildApplicationMenuTemplate('darwin', null, { allowDevTools: false });
      const winMenu = electronMain.buildApplicationMenuTemplate('win32', null, { allowDevTools: false });

      expect(macMenu[0].label).toBe('Toronno Trumping');
      expect(winMenu[0].label).toBe('File');

      const macView = macMenu.find((m: { label: string }) => m.label === 'View');
      const winView = winMenu.find((m: { label: string }) => m.label === 'View');
      expect(macView.submenu[0].accelerator).toBe('Ctrl+Command+F');
      expect(winView.submenu[0].accelerator).toBe('F11');
    });

    it('restricts session permission requests to pointerLock and fullscreen only', () => {
      let handler: ((wc: unknown, perm: string, cb: (allowed: boolean) => void) => void) | null = null;
      electronMain.configureSessionPermissions({
        session: {
          defaultSession: {
            setPermissionRequestHandler: (fn: typeof handler) => {
              handler = fn;
            }
          }
        }
      });
      expect(handler).not.toBeNull();
      const check = (perm: string) => {
        let allowed = false;
        handler!(null, perm, (res) => {
          allowed = res;
        });
        return allowed;
      };
      expect(check('pointerLock')).toBe(true);
      expect(check('fullscreen')).toBe(true);
      expect(check('media')).toBe(false);
      expect(check('geolocation')).toBe(false);
      expect(check('notifications')).toBe(false);
    });
  });

  describe('Window State Persistence & Offline Protocol Handler', () => {
    it('saves, loads, and clamps window bounds safely and recovers from corrupt JSON', () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toronno-state-'));
      const statePath = path.join(tmpDir, 'window-state.json');

      try {
        expect(electronMain.loadWindowState(statePath)).toEqual(electronMain.DEFAULT_WINDOW_STATE);

        expect(
          electronMain.saveWindowState(statePath, {
            width: 1600,
            height: 920,
            x: 120,
            y: 80,
            isMaximized: true,
            isFullScreen: false
          })
        ).toBe(true);

        expect(electronMain.loadWindowState(statePath)).toEqual({
          width: 1600,
          height: 920,
          x: 120,
          y: 80,
          isMaximized: true,
          isFullScreen: false
        });

        // Extreme values are clamped to safe bounds
        fs.writeFileSync(statePath, JSON.stringify({ width: 50, height: 99999, x: 10, y: 20 }), 'utf8');
        const clamped = electronMain.loadWindowState(statePath);
        expect(clamped.width).toBe(960);
        expect(clamped.height).toBe(4320);

        // Corrupt JSON falls back cleanly
        fs.writeFileSync(statePath, '{not valid json', 'utf8');
        expect(electronMain.loadWindowState(statePath)).toEqual(electronMain.DEFAULT_WINDOW_STATE);
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    });

    it('serves dist/ offline via registerDistProtocol including HEAD, 206 Range, and 404 traversal blocks', async () => {
      let registeredHandler: ((req: Request) => Promise<Response>) | null = null;
      electronMain.registerDistProtocol(
        {
          protocol: {
            handle: (_scheme: string, fn: (req: Request) => Promise<Response>) => {
              registeredHandler = fn;
            }
          },
          net: null
        },
        DIST_DIR
      );

      expect(registeredHandler).not.toBeNull();

      const indexResp = await registeredHandler!(new Request('app://toronno/index.html'));
      expect(indexResp.status).toBe(200);
      expect(indexResp.headers.get('content-type')).toBe('text/html; charset=utf-8');
      const indexText = await indexResp.text();
      expect(indexText).toContain('TORONNO TRUMPING');

      const headResp = await registeredHandler!(new Request('app://toronno/favicon.svg', { method: 'HEAD' }));
      expect(headResp.status).toBe(200);
      expect(headResp.headers.get('content-type')).toBe('image/svg+xml');
      expect(Number(headResp.headers.get('content-length'))).toBeGreaterThan(100);

      const rangeResp = await registeredHandler!(
        new Request('app://toronno/index.html', { headers: { range: 'bytes=0-14' } })
      );
      expect(rangeResp.status).toBe(206);
      expect(rangeResp.headers.get('content-range')).toMatch(/^bytes 0-14\/\d+$/);
      expect(await rangeResp.text()).toBe('<!DOCTYPE html>');

      const traversalResp = await registeredHandler!(new Request('app://toronno/%2e%2e/package.json'));
      expect(traversalResp.status).toBe(404);
    });
  });

  describe('Preload Sandbox Isolation', () => {
    it('runs cleanly inside a restricted sandbox exposing frozen window.toronnoDesktop', () => {
      const preloadSrc = fs.readFileSync(path.join(ELECTRON_DIR, 'preload.cjs'), 'utf8');
      const exposed: Record<string, unknown> = {};

      const sandboxedRequire = (id: string) => {
        if (id === 'electron') {
          return {
            contextBridge: {
              exposeInMainWorld: (key: string, value: unknown) => {
                exposed[key] = value;
              }
            }
          };
        }
        throw new Error(`Disallowed sandbox import: ${id}`);
      };

      const context = vm.createContext({
        require: sandboxedRequire,
        process: {
          platform: 'darwin',
          arch: 'arm64',
          argv: ['electron', '--toronno-version=1.2.3'],
          versions: { electron: '35.0.0', chrome: '134.0.0.0', node: '22.0.0' }
        }
      });

      vm.runInContext(preloadSrc, context, { filename: 'electron/preload.cjs' });

      const desktop = exposed.toronnoDesktop as Record<string, unknown>;
      expect(desktop).toBeDefined();
      expect(Object.isFrozen(desktop)).toBe(true);
      expect(desktop.isElectron).toBe(true);
      expect(desktop.platform).toBe('darwin');
      expect(desktop.arch).toBe('arm64');
      expect(desktop.version).toBe('1.2.3');
      expect(Object.isFrozen(desktop.versions)).toBe(true);
      expect(exposed.__ELECTRON_HOST__).toBe(desktop);
    });
  });

  describe('Native Icon Binaries & electron-builder.yml Configuration', () => {
    it('provides valid 1024x1024 PNG, 512x512 PNG, macOS ICNS, and multi-size Windows ICO icons', () => {
      const checkPng = (rel: string, expectedSize: number) => {
        const raw: Uint8Array = fs.readFileSync(path.join(ROOT_DIR, rel));
        const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
        expect(Array.from(raw.slice(0, 8))).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
        expect(view.getUint32(16, false)).toBe(expectedSize);
        expect(view.getUint32(20, false)).toBe(expectedSize);
      };

      checkPng('electron/icon.png', 1024);
      checkPng('electron/icon-512.png', 512);

      const icns: Uint8Array = fs.readFileSync(path.join(ROOT_DIR, 'electron/icon.icns'));
      const icnsView = new DataView(icns.buffer, icns.byteOffset, icns.byteLength);
      const magic = String.fromCharCode(icns[0], icns[1], icns[2], icns[3]);
      expect(magic).toBe('icns');
      expect(icnsView.getUint32(4, false)).toBe(icns.byteLength);

      const ico: Uint8Array = fs.readFileSync(path.join(ROOT_DIR, 'electron/icon.ico'));
      const icoView = new DataView(ico.buffer, ico.byteOffset, ico.byteLength);
      expect(icoView.getUint16(0, true)).toBe(0);
      expect(icoView.getUint16(2, true)).toBe(1);
      const count = icoView.getUint16(4, true);
      expect(count).toBeGreaterThanOrEqual(5);
      const sizes: number[] = [];
      for (let i = 0; i < count; i += 1) {
        const w = ico[6 + i * 16];
        sizes.push(w === 0 ? 256 : w);
      }
      expect(sizes).toContain(16);
      expect(sizes).toContain(32);
      expect(sizes).toContain(48);
      expect(sizes).toContain(256);
    });

    it('configures electron-builder.yml for macOS and Windows into electron-dist/ without touching browser dev', () => {
      const yml = fs.readFileSync(path.join(ROOT_DIR, 'electron-builder.yml'), 'utf8');
      expect(yml).toContain('output: electron-dist');
      expect(yml).toContain('main: electron/main.cjs');
      expect(yml).toContain('category: public.app-category.adventure-games');
      expect(yml).toContain('icon: electron/icon.icns');
      expect(yml).toContain('target: dmg');
      expect(yml).toContain('target: zip');
      expect(yml).toContain('- arm64');
      expect(yml).toContain('- x64');
      expect(yml).toContain('icon: electron/icon.ico');
      expect(yml).toContain('target: nsis');
      expect(yml).toContain('target: portable');
      expect(yml).toContain('perMachine: false');

      // Browser dev workflow stays untouched
      const viteCfg = fs.readFileSync(path.join(ROOT_DIR, 'vite.config.ts'), 'utf8');
      expect(viteCfg).toMatch(/base:\s*['"]\.\/['"]/);
      expect(viteCfg).toContain('port: 5173');

      const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
      expect(pkg.scripts.dev).toBe('vite');
      expect(pkg.scripts.build).toBe('tsc --noEmit && vite build');
    });

    it('passes the standalone electron/verify-electron-bundle.mjs triple-check script', () => {
      const output = execFileSync(NODE_BIN, [path.join(ELECTRON_DIR, 'verify-electron-bundle.mjs')], {
        cwd: ROOT_DIR,
        encoding: 'utf8'
      });
      expect(output).toContain('Verification PASSED');
      expect(output).not.toContain('[FAIL]');
    });
  });
});
