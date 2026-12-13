'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const APP_NAME = 'Toronno Trumping';
const APP_SCHEME = 'app';
const APP_HOST = 'toronno';
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PKG_PATH = path.resolve(__dirname, '..', 'package.json');
const WINDOW_BG_COLOR = '#08060d';
const DEFAULT_WINDOW_STATE = Object.freeze({
  width: 1366,
  height: 860,
  x: undefined,
  y: undefined,
  isMaximized: false,
  isFullScreen: false
});
const MIN_WINDOW_WIDTH = 960;
const MIN_WINDOW_HEIGHT = 620;
const MAX_WINDOW_WIDTH = 7680;
const MAX_WINDOW_HEIGHT = 4320;

const ALLOWED_IFRAME_HOSTS = Object.freeze([
  'thelemapedia.org',
  'www.thelemapedia.org',
  'en.wikipedia.org',
  'en.m.wikipedia.org'
]);

const ALLOWED_PERMISSIONS = Object.freeze(new Set(['pointerLock', 'fullscreen']));

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.cjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.wasm': 'application/wasm',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
});

function readAppVersion(pkgPath = PKG_PATH) {
  try {
    const raw = fs.readFileSync(pkgPath, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.version === 'string' && parsed.version.trim()) {
      return parsed.version.trim();
    }
  } catch {
    // Fall back to default version if package metadata is unreadable.
  }
  return '1.0.0';
}

function getMimeType(filePath) {
  const ext = path.extname(String(filePath || '')).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function resolveDistFile(distRoot, rawPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(String(rawPathname || '/'));
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;

  const cleanRel = decoded.replace(/^\/+/, '') || 'index.html';
  const normalizedRoot = path.resolve(distRoot);
  const candidate = path.resolve(normalizedRoot, cleanRel);

  if (candidate !== normalizedRoot && !candidate.startsWith(normalizedRoot + path.sep)) {
    return null;
  }
  return candidate;
}

function resolveElectronAssetUrl(assetPath, baseHref) {
  const clean = String(assetPath || '').replace(/^\/+/, '');
  return new URL(clean, baseHref).toString();
}

function isSafeExternalUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isAllowedIframeUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_IFRAME_HOSTS.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isAllowedAppNavigation(rawUrl, devUrl = process.env.ELECTRON_DEV_URL) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (parsed.protocol === `${APP_SCHEME}:` && parsed.hostname === APP_HOST) {
      return true;
    }
    if (devUrl) {
      const devParsed = new URL(devUrl);
      if (parsed.origin === devParsed.origin) {
        return true;
      }
    }
    if (parsed.protocol === 'file:') {
      const distUrlPrefix = pathToFileURL(DIST_DIR + path.sep).toString();
      return parsed.toString().startsWith(distUrlPrefix);
    }
    return false;
  } catch {
    return false;
  }
}

function getGpuSwitches(platform = process.platform) {
  const switches = [
    ['enable-gpu-rasterization'],
    ['enable-zero-copy'],
    ['ignore-gpu-blocklist'],
    ['enable-accelerated-2d-canvas'],
    ['enable-webgl']
  ];

  if (platform === 'darwin') {
    switches.push(['use-angle', 'metal']);
    switches.push(['enable-features', 'Metal,CanvasOopRasterization']);
  } else if (platform === 'win32') {
    switches.push(['use-angle', 'd3d11']);
    switches.push(['enable-features', 'D3D11VideoDecoder,CanvasOopRasterization']);
  } else {
    switches.push(['use-angle', 'gl']);
    switches.push(['enable-features', 'CanvasOopRasterization']);
  }

  return switches;
}

function applyGpuFlags(app, platform = process.platform) {
  if (!app || !app.commandLine || typeof app.commandLine.appendSwitch !== 'function') {
    return [];
  }
  const switches = getGpuSwitches(platform);
  for (const entry of switches) {
    if (entry.length === 2) {
      app.commandLine.appendSwitch(entry[0], entry[1]);
    } else {
      app.commandLine.appendSwitch(entry[0]);
    }
  }
  return switches;
}

function getWindowIconPath(platform = process.platform, electronDir = __dirname) {
  const candidates =
    platform === 'win32'
      ? ['icon.ico', 'icon.png']
      : platform === 'darwin'
        ? ['icon.png', 'icon.icns']
        : ['icon.png'];

  for (const filename of candidates) {
    const full = path.join(electronDir, filename);
    if (fs.existsSync(full)) {
      return full;
    }
  }
  return undefined;
}

function clampNumber(value, min, max, fallback) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function loadWindowState(statePath) {
  const fallback = { ...DEFAULT_WINDOW_STATE };
  if (!statePath) return fallback;
  try {
    if (!fs.existsSync(statePath)) return fallback;
    const raw = fs.readFileSync(statePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;

    const width = clampNumber(parsed.width, MIN_WINDOW_WIDTH, MAX_WINDOW_WIDTH, fallback.width);
    const height = clampNumber(parsed.height, MIN_WINDOW_HEIGHT, MAX_WINDOW_HEIGHT, fallback.height);
    const x =
      typeof parsed.x === 'number' && Number.isFinite(parsed.x) && Math.abs(parsed.x) <= 16384
        ? Math.round(parsed.x)
        : undefined;
    const y =
      typeof parsed.y === 'number' && Number.isFinite(parsed.y) && Math.abs(parsed.y) <= 16384
        ? Math.round(parsed.y)
        : undefined;

    return {
      width,
      height,
      x,
      y,
      isMaximized: Boolean(parsed.isMaximized),
      isFullScreen: Boolean(parsed.isFullScreen)
    };
  } catch {
    return fallback;
  }
}

function saveWindowState(statePath, state) {
  if (!statePath || !state || typeof state !== 'object') return false;
  try {
    const dir = path.dirname(statePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const payload = {
      width: clampNumber(state.width, MIN_WINDOW_WIDTH, MAX_WINDOW_WIDTH, DEFAULT_WINDOW_STATE.width),
      height: clampNumber(state.height, MIN_WINDOW_HEIGHT, MAX_WINDOW_HEIGHT, DEFAULT_WINDOW_STATE.height),
      x: typeof state.x === 'number' && Number.isFinite(state.x) ? Math.round(state.x) : undefined,
      y: typeof state.y === 'number' && Number.isFinite(state.y) ? Math.round(state.y) : undefined,
      isMaximized: Boolean(state.isMaximized),
      isFullScreen: Boolean(state.isFullScreen)
    };
    fs.writeFileSync(statePath, JSON.stringify(payload, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

function buildApplicationMenuTemplate(platform = process.platform, targetWindow = null, options = {}) {
  const isMac = platform === 'darwin';
  const allowDevTools = Boolean(options.allowDevTools);
  const openExternal =
    typeof options.openExternal === 'function' ? options.openExternal : () => undefined;

  const toggleFullScreen = () => {
    if (!targetWindow || targetWindow.isDestroyed?.()) return;
    targetWindow.setFullScreen(!targetWindow.isFullScreen());
  };

  const resetWindowSize = () => {
    if (!targetWindow || targetWindow.isDestroyed?.()) return;
    if (targetWindow.isFullScreen()) targetWindow.setFullScreen(false);
    if (targetWindow.isMaximized?.()) targetWindow.unmaximize();
    targetWindow.setSize(DEFAULT_WINDOW_STATE.width, DEFAULT_WINDOW_STATE.height);
    targetWindow.center?.();
  };

  const viewSubmenu = [
    {
      label: 'Toggle Full Screen',
      accelerator: isMac ? 'Ctrl+Command+F' : 'F11',
      click: toggleFullScreen
    },
    {
      label: 'Reset Window Size',
      accelerator: isMac ? 'Command+0' : 'Control+0',
      click: resetWindowSize
    }
  ];

  if (allowDevTools) {
    viewSubmenu.push(
      { type: 'separator' },
      { role: 'reload' },
      { role: 'forceReload' },
      { role: 'toggleDevTools' }
    );
  }

  const template = [];

  if (isMac) {
    template.push({
      label: APP_NAME,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    });
  } else {
    template.push({
      label: 'File',
      submenu: [{ role: 'quit' }]
    });
  }

  template.push(
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: viewSubmenu
    },
    {
      label: 'Window',
      submenu: isMac
        ? [{ role: 'minimize' }, { role: 'zoom' }, { type: 'separator' }, { role: 'close' }]
        : [{ role: 'minimize' }, { role: 'close' }]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'Thelemapedia Reference',
          click: () => {
            openExternal('https://thelemapedia.org/index.php/Main_Page');
          }
        }
      ]
    }
  );

  return template;
}

function parseByteRange(rangeHeader, totalSize) {
  if (typeof rangeHeader !== 'string') return null;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) return null;

  const rawStart = match[1];
  const rawEnd = match[2];
  let start;
  let end;

  if (rawStart === '' && rawEnd === '') return null;
  if (rawStart === '') {
    const suffixLength = Number.parseInt(rawEnd, 10);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) return null;
    start = Math.max(0, totalSize - suffixLength);
    end = totalSize - 1;
  } else {
    start = Number.parseInt(rawStart, 10);
    end = rawEnd === '' ? totalSize - 1 : Math.min(totalSize - 1, Number.parseInt(rawEnd, 10));
  }

  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start > end || start >= totalSize) {
    return null;
  }
  return { start, end };
}

function registerDistProtocol(electronApi, distRoot = DIST_DIR) {
  const { protocol, net } = electronApi;
  protocol.handle(APP_SCHEME, async (request) => {
    const reqUrl = new URL(request.url);
    const targetPath = resolveDistFile(distRoot, reqUrl.pathname);
    if (!targetPath || !fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      return new Response('Not Found', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8' }
      });
    }

    const mime = getMimeType(targetPath);
    const stat = fs.statSync(targetPath);
    const baseHeaders = {
      'content-type': mime,
      'accept-ranges': 'bytes',
      'cache-control': 'public, max-age=3600'
    };

    if (request.method === 'HEAD') {
      return new Response(null, {
        status: 200,
        headers: {
          ...baseHeaders,
          'content-length': String(stat.size)
        }
      });
    }

    const rangeHeader = request.headers && typeof request.headers.get === 'function'
      ? request.headers.get('range')
      : null;

    if (rangeHeader) {
      const parsedRange = parseByteRange(rangeHeader, stat.size);
      if (!parsedRange) {
        return new Response('Range Not Satisfiable', {
          status: 416,
          headers: { 'content-range': `bytes */${stat.size}` }
        });
      }
      const { start, end } = parsedRange;
      const chunkLen = end - start + 1;
      const buf = Buffer.alloc(chunkLen);
      const fd = fs.openSync(targetPath, 'r');
      try {
        fs.readSync(fd, buf, 0, chunkLen, start);
      } finally {
        fs.closeSync(fd);
      }
      return new Response(buf, {
        status: 206,
        headers: {
          ...baseHeaders,
          'content-length': String(chunkLen),
          'content-range': `bytes ${start}-${end}/${stat.size}`
        }
      });
    }

    if (net && typeof net.fetch === 'function') {
      try {
        const fileResp = await net.fetch(pathToFileURL(targetPath).toString());
        const headers = new Headers(fileResp.headers);
        headers.set('content-type', mime);
        headers.set('accept-ranges', 'bytes');
        return new Response(fileResp.body, {
          status: fileResp.status,
          statusText: fileResp.statusText,
          headers
        });
      } catch {
        // Fall through to direct fs read if net.fetch cannot read inside an archive.
      }
    }

    const content = await fs.promises.readFile(targetPath);
    return new Response(content, {
      status: 200,
      headers: {
        ...baseHeaders,
        'content-length': String(content.byteLength)
      }
    });
  });
}

function configureWebContentsSecurity(win, electronApi, devUrl = process.env.ELECTRON_DEV_URL) {
  const { shell } = electronApi;
  const wc = win.webContents;

  if (typeof wc.setWindowOpenHandler === 'function') {
    wc.setWindowOpenHandler(({ url }) => {
      if (isSafeExternalUrl(url)) {
        void shell.openExternal(url);
      }
      return { action: 'deny' };
    });
  }

  if (typeof wc.on === 'function') {
    wc.on('will-navigate', (event, url) => {
      if (isAllowedAppNavigation(url, devUrl)) return;
      event.preventDefault();
      if (isSafeExternalUrl(url)) {
        void shell.openExternal(url);
      }
    });

    wc.on('will-frame-navigate', (event) => {
      const targetUrl = event && typeof event.url === 'string' ? event.url : '';
      if (!targetUrl || isAllowedAppNavigation(targetUrl, devUrl) || isAllowedIframeUrl(targetUrl)) {
        return;
      }
      event.preventDefault();
    });

    wc.on('will-attach-webview', (event) => {
      event.preventDefault();
    });

    wc.on('before-input-event', (event, input) => {
      if (!input || input.type !== 'keyDown') return;
      if (input.key === 'F11' && !input.control && !input.alt && !input.meta) {
        event.preventDefault();
        win.setFullScreen(!win.isFullScreen());
      }
    });
  }
}

function bindBackgroundThrottling(win) {
  const wc = win.webContents;
  if (!wc || typeof wc.setBackgroundThrottling !== 'function' || typeof win.on !== 'function') {
    return;
  }

  const enableThrottle = () => {
    if (!win.isDestroyed?.()) {
      wc.setBackgroundThrottling(true);
    }
  };

  const disableThrottle = () => {
    if (!win.isDestroyed?.() && !win.isMinimized?.()) {
      wc.setBackgroundThrottling(false);
    }
  };

  win.on('minimize', enableThrottle);
  win.on('hide', enableThrottle);
  win.on('restore', disableThrottle);
  win.on('show', disableThrottle);
  win.on('focus', disableThrottle);
}

function createWindow(electronApi, options = {}) {
  const { app, BrowserWindow, Menu, shell } = electronApi;
  const platform = options.platform || process.platform;
  const distRoot = options.distRoot || DIST_DIR;
  const devUrl = options.devUrl !== undefined ? options.devUrl : process.env.ELECTRON_DEV_URL;
  const useFileProtocol = Boolean(
    options.useFileProtocol !== undefined ? options.useFileProtocol : process.env.ELECTRON_LOAD_FILE === '1'
  );
  const statePath =
    options.windowStatePath ||
    (app && typeof app.getPath === 'function' ? path.join(app.getPath('userData'), 'window-state.json') : null);
  const savedState = loadWindowState(statePath);
  const appVersion =
    (app && typeof app.getVersion === 'function' && app.getVersion()) || readAppVersion();
  const iconPath = getWindowIconPath(platform);

  const windowOptions = {
    width: savedState.width,
    height: savedState.height,
    minWidth: MIN_WINDOW_WIDTH,
    minHeight: MIN_WINDOW_HEIGHT,
    backgroundColor: WINDOW_BG_COLOR,
    title: APP_NAME,
    show: false,
    autoHideMenuBar: platform !== 'darwin',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      additionalArguments: [`--toronno-version=${appVersion}`],
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      backgroundThrottling: true,
      autoplayPolicy: 'user-gesture-required',
      spellcheck: false
    }
  };

  if (typeof savedState.x === 'number' && typeof savedState.y === 'number') {
    windowOptions.x = savedState.x;
    windowOptions.y = savedState.y;
  }
  if (iconPath) {
    windowOptions.icon = iconPath;
  }

  const win = new BrowserWindow(windowOptions);

  configureWebContentsSecurity(win, electronApi, devUrl);
  bindBackgroundThrottling(win);

  if (Menu && typeof Menu.buildFromTemplate === 'function' && typeof Menu.setApplicationMenu === 'function') {
    const allowDevTools = Boolean(devUrl || process.env.TORONNO_DEBUG === '1' || (app && !app.isPackaged));
    const menuTemplate = buildApplicationMenuTemplate(platform, win, {
      allowDevTools,
      openExternal: (url) => {
        if (isSafeExternalUrl(url)) {
          void shell.openExternal(url);
        }
      }
    });
    Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate));
  }

  if (statePath && typeof win.on === 'function') {
    let lastNormalBounds = {
      width: savedState.width,
      height: savedState.height,
      x: savedState.x,
      y: savedState.y
    };
    let saveTimer = null;

    const snapshotBounds = () => {
      if (win.isDestroyed?.()) return;
      if (!win.isMaximized?.() && !win.isFullScreen?.() && typeof win.getBounds === 'function') {
        const b = win.getBounds();
        if (b && typeof b.width === 'number' && typeof b.height === 'number') {
          lastNormalBounds = { width: b.width, height: b.height, x: b.x, y: b.y };
        }
      }
    };

    const persistNow = () => {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (win.isDestroyed?.()) return;
      snapshotBounds();
      saveWindowState(statePath, {
        ...lastNormalBounds,
        isMaximized: Boolean(win.isMaximized?.()),
        isFullScreen: Boolean(win.isFullScreen?.())
      });
    };

    const schedulePersist = () => {
      snapshotBounds();
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(persistNow, 300);
    };

    win.on('resize', schedulePersist);
    win.on('move', schedulePersist);
    win.on('maximize', persistNow);
    win.on('unmaximize', persistNow);
    win.on('enter-full-screen', persistNow);
    win.on('leave-full-screen', persistNow);
    win.on('close', persistNow);
  }

  let shown = false;
  const revealWindow = () => {
    if (shown || win.isDestroyed?.()) return;
    shown = true;
    if (savedState.isMaximized && typeof win.maximize === 'function') {
      win.maximize();
    }
    if (savedState.isFullScreen && typeof win.setFullScreen === 'function') {
      win.setFullScreen(true);
    }
    if (typeof win.show === 'function') {
      win.show();
    }
    if (win.webContents && typeof win.webContents.setBackgroundThrottling === 'function') {
      win.webContents.setBackgroundThrottling(false);
    }
  };

  if (typeof win.once === 'function') {
    win.once('ready-to-show', revealWindow);
    const fallbackReveal = setTimeout(revealWindow, 3500);
    if (typeof fallbackReveal.unref === 'function') {
      fallbackReveal.unref();
    }
    win.once('closed', () => clearTimeout(fallbackReveal));
  }

  if (devUrl) {
    void win.loadURL(devUrl);
  } else if (useFileProtocol && typeof win.loadFile === 'function') {
    void win.loadFile(path.join(distRoot, 'index.html'));
  } else {
    void win.loadURL(`${APP_SCHEME}://${APP_HOST}/index.html`);
  }

  return win;
}

function configureSessionPermissions(electronApi) {
  const { session } = electronApi;
  if (!session || !session.defaultSession || typeof session.defaultSession.setPermissionRequestHandler !== 'function') {
    return;
  }
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(ALLOWED_PERMISSIONS.has(permission));
  });
}

function startElectronApp() {
  const electronApi = require('electron');
  const { app, BrowserWindow, protocol } = electronApi;

  applyGpuFlags(app, process.platform);

  if (typeof app.requestSingleInstanceLock === 'function' && !app.requestSingleInstanceLock()) {
    app.quit();
    return;
  }

  protocol.registerSchemesAsPrivileged([
    {
      scheme: APP_SCHEME,
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        corsEnabled: true,
        stream: true
      }
    }
  ]);

  let mainWindow = null;

  app.on('second-instance', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.whenReady().then(() => {
    configureSessionPermissions(electronApi);

    if (!process.env.ELECTRON_DEV_URL && process.env.ELECTRON_LOAD_FILE !== '1') {
      registerDistProtocol(electronApi, DIST_DIR);
    }

    mainWindow = createWindow(electronApi);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        mainWindow = createWindow(electronApi);
      }
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
}

if (require.main === module) {
  startElectronApp();
}

module.exports = {
  APP_NAME,
  APP_SCHEME,
  APP_HOST,
  DIST_DIR,
  WINDOW_BG_COLOR,
  DEFAULT_WINDOW_STATE,
  ALLOWED_IFRAME_HOSTS,
  MIME_TYPES,
  readAppVersion,
  getMimeType,
  resolveDistFile,
  resolveElectronAssetUrl,
  isSafeExternalUrl,
  isAllowedIframeUrl,
  isAllowedAppNavigation,
  getGpuSwitches,
  applyGpuFlags,
  getWindowIconPath,
  loadWindowState,
  saveWindowState,
  buildApplicationMenuTemplate,
  parseByteRange,
  registerDistProtocol,
  configureWebContentsSecurity,
  bindBackgroundThrottling,
  configureSessionPermissions,
  createWindow,
  startElectronApp
};
