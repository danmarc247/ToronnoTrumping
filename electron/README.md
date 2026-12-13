# Toronno Trumping Desktop Packaging

Package the Vite production bundle in `dist/` as an offline desktop application for macOS and Windows. Browser debugging stays unchanged on `http://127.0.0.1:5173/`.

## Keep browser debugging running

Start the Vite dev server as usual:

```bash
npm run dev
```

Build the browser bundle in `dist/` and verify desktop compatibility:

```bash
npm run build
node electron/verify-electron-bundle.mjs
```

## Install Electron tooling

Install `electron` and `electron-builder` as development dependencies before running or packaging desktop binaries:

```bash
npm install --save-dev electron electron-builder
```

Add these scripts to `package.json` if you want npm shortcuts:

```json
"electron:verify": "node electron/verify-electron-bundle.mjs",
"electron:start": "npm run build && electron electron/main.cjs",
"electron:build:mac": "npm run build && electron-builder --mac --config electron-builder.yml",
"electron:build:win": "npm run build && electron-builder --win --config electron-builder.yml"
```

## Build macOS and Windows packages

Run from the repository root after `npm run build`:

```bash
npx electron-builder --mac --config electron-builder.yml
npx electron-builder --win --config electron-builder.yml
```

Packaged installers and archives land in `electron-dist/`:

- macOS: `dmg` and `zip` for both `arm64` (Apple Silicon) and `x64` (Intel)
- Windows: `nsis` per user installer (`perMachine: false`, no administrator prompt) and a portable `x64` executable

To build an unsigned macOS binary locally without an Apple Developer certificate, prefix the command with `CSC_IDENTITY_AUTO_DISCOVERY=false`.

## Runtime behavior

- Serves `dist/` offline through the privileged `app://toronno/` protocol with byte range support for audio files and traversal checks on every path. Set `ELECTRON_LOAD_FILE=1` to load `dist/index.html` directly over `file://`, or set `ELECTRON_DEV_URL=http://127.0.0.1:5173` to attach Electron to a running Vite server.
- Applies Chromium WebGL and raster switches before `app.whenReady()`: `enable-gpu-rasterization`, `enable-zero-copy`, `ignore-gpu-blocklist`, `enable-accelerated-2d-canvas`, `use-angle=metal` on macOS, and `use-angle=d3d11` on Windows.
- Keeps `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, and `webSecurity: true`. The preload script exposes only a frozen `window.toronnoDesktop` metadata object (`isElectron`, `platform`, `arch`, `version`, `versions`).
- Starts hidden with `#08060d` background color until `ready-to-show`, throttles background tabs when minimized or hidden, and uncaps refresh rate while focused.
- Saves window size, position, maximized state, and full screen state (`F11` on Windows, `Ctrl+Cmd+F` on macOS) to `window-state.json` inside Electron `userData`.
- Opens external `http:` and `https:` links in the system browser while allowing embedded iframes only for Thelemapedia and Wikipedia over `https:`.
