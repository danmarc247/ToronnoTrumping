#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const require = createRequire(import.meta.url);

const failures = [];
const checks = [];

function pass(name, detail = '') {
  checks.push({ ok: true, name, detail });
}

function fail(name, detail) {
  checks.push({ ok: false, name, detail });
  failures.push(`${name}: ${detail}`);
}

function assert(condition, name, okDetail, failDetail) {
  if (condition) {
    pass(name, okDetail);
  } else {
    fail(name, failDetail);
  }
}

function walkFiles(dir, ext = null) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ext));
    } else if (!ext || entry.name.toLowerCase().endsWith(ext)) {
      results.push(full);
    }
  }
  return results.sort();
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(sig)) return null;
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bytes: buf.length
  };
}

function inspectIco(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 22) return null;
  const reserved = buf.readUInt16LE(0);
  const type = buf.readUInt16LE(2);
  const count = buf.readUInt16LE(4);
  if (reserved !== 0 || type !== 1 || count < 1) return null;
  const sizes = [];
  for (let i = 0; i < count; i += 1) {
    const off = 6 + i * 16;
    if (off + 16 > buf.length) return null;
    const w = buf[off] === 0 ? 256 : buf[off];
    const h = buf[off + 1] === 0 ? 256 : buf[off + 1];
    sizes.push(`${w}x${h}`);
  }
  return { count, sizes, bytes: buf.length };
}

function inspectIcns(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 16) return null;
  if (buf.toString('ascii', 0, 4) !== 'icns') return null;
  const declaredLen = buf.readUInt32BE(4);
  if (declaredLen !== buf.length) return null;
  return { bytes: buf.length };
}

// 1. Check dist/index.html relative asset paths & file:// resolution
const indexHtmlPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  fail('dist/index.html exists', 'Missing dist/index.html (run npm run build first)');
} else {
  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  const attrRe = /(?:src|href)=["']([^"']+)["']/gi;
  const localRefs = [];
  const brokenRootRefs = [];
  const missingHtmlRefs = [];

  for (const match of html.matchAll(attrRe)) {
    const raw = match[1].trim();
    if (/^(?:https?:|data:|blob:|mailto:|#)/i.test(raw)) continue;
    localRefs.push(raw);
    if (raw.startsWith('/')) {
      brokenRootRefs.push(raw);
    }
    const baseFileUrl = pathToFileURL(indexHtmlPath).toString();
    const resolvedFilePath = fileURLToPath(new URL(raw, baseFileUrl));
    if (!fs.existsSync(resolvedFilePath)) {
      missingHtmlRefs.push(raw);
    }
  }

  assert(
    localRefs.length > 0 && brokenRootRefs.length === 0,
    'dist/index.html relative URLs',
    `${localRefs.length} local asset links, 0 root-anchored paths`,
    `Found root-anchored paths in dist/index.html: ${brokenRootRefs.join(', ')}`
  );
  assert(
    missingHtmlRefs.length === 0,
    'dist/index.html linked files exist',
    `All ${localRefs.length} file:// links resolve inside dist/`,
    `Missing files linked from dist/index.html: ${missingHtmlRefs.join(', ')}`
  );
}

// 2. Scan dist/assets/*.js & *.css for referenced runtime assets and verify binary integrity
const distAssetsDir = path.join(DIST_DIR, 'assets');
const bundleFiles = [
  ...walkFiles(distAssetsDir, '.js'),
  ...walkFiles(distAssetsDir, '.css')
];
const assetRefRe = /["'`]((?:\.?\/)?(?:models|textures|audio|sfx)\/[^"'`\s\\)]+\.(?:glb|gltf|mp3|wav|ogg|jpg|jpeg|png|webp|svg))["'`]/gi;
const referencedAssets = new Set();
for (const file of bundleFiles) {
  const src = fs.readFileSync(file, 'utf8');
  for (const match of src.matchAll(assetRefRe)) {
    referencedAssets.add(match[1]);
  }
}

const missingBundleAssets = [];
const fileBaseUrl = pathToFileURL(indexHtmlPath).toString();
for (const ref of referencedAssets) {
  const normalized = ref.replace(/^\.?\//, '');
  const resolved = fileURLToPath(new URL(`./${normalized}`, fileBaseUrl));
  if (!fs.existsSync(resolved)) {
    missingBundleAssets.push(ref);
  }
}

assert(
  referencedAssets.size > 0 && missingBundleAssets.length === 0,
  'dist/ referenced assets exist',
  `${referencedAssets.size} referenced GLB/texture/audio/SFX assets verified in dist/`,
  `Missing ${missingBundleAssets.length} referenced assets: ${missingBundleAssets.slice(0, 8).join(', ')}`
);

const distFavicon = path.join(DIST_DIR, 'favicon.svg');
assert(fs.existsSync(distFavicon), 'dist/favicon.svg exists', 'dist/favicon.svg present', 'Missing dist/favicon.svg');

// Binary header checks across dist/models, dist/audio, dist/sfx, dist/textures
const distGlbs = walkFiles(path.join(DIST_DIR, 'models'), '.glb');
const badGlbs = [];
for (const file of distGlbs) {
  const buf = fs.readFileSync(file);
  if (buf.length < 20 || buf.toString('ascii', 0, 4) !== 'glTF' || buf.readUInt32LE(4) !== 2) {
    badGlbs.push(path.basename(file));
    continue;
  }
  const jsonLen = buf.readUInt32LE(12);
  const jsonStr = buf.subarray(20, 20 + jsonLen).toString('utf8');
  if (jsonStr.includes('KHR_draco_mesh_compression') || jsonStr.includes('KHR_texture_basisu')) {
    badGlbs.push(`${path.basename(file)} (external decoder)`);
  }
}
assert(
  distGlbs.length > 0 && badGlbs.length === 0,
  'dist/models/*.glb offline glTF v2 headers',
  `${distGlbs.length} GLB models verified (zero external Draco/KTX2 decoders)`,
  `Invalid GLBs: ${badGlbs.join(', ')}`
);

const distMp3s = [
  ...walkFiles(path.join(DIST_DIR, 'audio'), '.mp3'),
  ...walkFiles(path.join(DIST_DIR, 'sfx'), '.mp3')
];
const badMp3s = [];
for (const file of distMp3s) {
  const buf = fs.readFileSync(file);
  const hasId3 = buf.length > 256 && buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
  const hasSync = buf.length > 256 && buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
  if (!hasId3 && !hasSync) badMp3s.push(path.basename(file));
}
assert(
  distMp3s.length > 0 && badMp3s.length === 0,
  'dist/ audio & sfx MP3 headers',
  `${distMp3s.length} MP3 files verified`,
  `Invalid MP3s: ${badMp3s.join(', ')}`
);

const distJpgs = walkFiles(path.join(DIST_DIR, 'textures'), '.jpg');
const badJpgs = [];
for (const file of distJpgs) {
  const buf = fs.readFileSync(file);
  if (buf.length <= 256 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    badJpgs.push(path.basename(file));
  }
}
assert(
  distJpgs.length > 0 && badJpgs.length === 0,
  'dist/textures JPEG headers',
  `${distJpgs.length} JPEG textures verified`,
  `Invalid JPEGs: ${badJpgs.join(', ')}`
);

// 3. Check Electron files exist & syntax-check via node --check
const requiredElectronFiles = [
  'electron/main.cjs',
  'electron/preload.cjs',
  'electron/icon.svg',
  'electron/icon.png',
  'electron/icon-512.png',
  'electron/icon.icns',
  'electron/icon.ico',
  'electron/README.md',
  'electron-builder.yml'
];
const missingElectronFiles = requiredElectronFiles.filter((rel) => !fs.existsSync(path.join(ROOT_DIR, rel)));
assert(
  missingElectronFiles.length === 0,
  'Required Electron files present',
  `All ${requiredElectronFiles.length} runtime, icon, and packaging files exist`,
  `Missing files: ${missingElectronFiles.join(', ')}`
);

for (const scriptRel of ['electron/main.cjs', 'electron/preload.cjs']) {
  const scriptPath = path.join(ROOT_DIR, scriptRel);
  if (!fs.existsSync(scriptPath)) continue;
  try {
    execFileSync(process.execPath, ['--check', scriptPath], { stdio: 'pipe' });
    pass(`node --check ${scriptRel}`, 'Syntax valid');
  } catch (err) {
    fail(`node --check ${scriptRel}`, String(err.stderr || err.message));
  }
}

// 4. Icon binary checks
const png1024 = readPngDimensions(path.join(ROOT_DIR, 'electron/icon.png'));
assert(
  Boolean(png1024 && png1024.width === 1024 && png1024.height === 1024),
  'electron/icon.png (1024x1024)',
  png1024 ? `${png1024.width}x${png1024.height} PNG (${png1024.bytes} bytes)` : '',
  'electron/icon.png is missing or not 1024x1024 PNG'
);

const png512 = readPngDimensions(path.join(ROOT_DIR, 'electron/icon-512.png'));
assert(
  Boolean(png512 && png512.width === 512 && png512.height === 512),
  'electron/icon-512.png (512x512)',
  png512 ? `${png512.width}x${png512.height} PNG (${png512.bytes} bytes)` : '',
  'electron/icon-512.png is missing or not 512x512 PNG'
);

const icnsInfo = inspectIcns(path.join(ROOT_DIR, 'electron/icon.icns'));
assert(
  Boolean(icnsInfo && icnsInfo.bytes > 10000),
  'electron/icon.icns (macOS)',
  icnsInfo ? `Valid icns container (${icnsInfo.bytes} bytes)` : '',
  'electron/icon.icns is missing or invalid'
);

const icoInfo = inspectIco(path.join(ROOT_DIR, 'electron/icon.ico'));
assert(
  Boolean(icoInfo && icoInfo.count >= 5),
  'electron/icon.ico (Windows)',
  icoInfo ? `${icoInfo.count} embedded sizes (${icoInfo.sizes.join(', ')})` : '',
  'electron/icon.ico is missing or invalid'
);

// 5. Security, GPU flags, preload sandbox compliance, and anti-pattern audit
const mainSrc = fs.readFileSync(path.join(ROOT_DIR, 'electron/main.cjs'), 'utf8');
const preloadSrc = fs.readFileSync(path.join(ROOT_DIR, 'electron/preload.cjs'), 'utf8');
const builderYml = fs.readFileSync(path.join(ROOT_DIR, 'electron-builder.yml'), 'utf8');

const forbiddenPatterns = [
  /nodeIntegration\s*:\s*true/,
  /contextIsolation\s*:\s*false/,
  /sandbox\s*:\s*false/,
  /webSecurity\s*:\s*false/,
  /allowRunningInsecureContent\s*:\s*true/,
  /enableRemoteModule\s*:\s*true/,
  /\beval\s*\(/,
  /\bnew\s+Function\s*\(/
];
const hitAntiPatterns = forbiddenPatterns.filter((re) => re.test(mainSrc) || re.test(preloadSrc));
assert(
  hitAntiPatterns.length === 0,
  'Zero Electron security anti-patterns',
  'No insecure webPreferences, eval, or remote module usage',
  `Found forbidden patterns: ${hitAntiPatterns.map(String).join(', ')}`
);

const requiredMainTokens = [
  'contextIsolation: true',
  'nodeIntegration: false',
  'sandbox: true',
  'webSecurity: true',
  'backgroundThrottling: true',
  '#08060d',
  'registerSchemesAsPrivileged',
  'enable-gpu-rasterization',
  'enable-zero-copy',
  'ignore-gpu-blocklist',
  'enable-accelerated-2d-canvas'
];
const missingMainTokens = requiredMainTokens.filter((token) => !mainSrc.includes(token));
assert(
  missingMainTokens.length === 0,
  'electron/main.cjs security & GPU flags',
  'All mandatory security flags, #08060d background, and GPU switches present',
  `Missing tokens in electron/main.cjs: ${missingMainTokens.join(', ')}`
);

const preloadForbiddenImports = /require\s*\(\s*['"](?:node:)?(?:fs|path|os|child_process|net|http|https|crypto)['"]\s*\)/;
assert(
  preloadSrc.includes('contextBridge.exposeInMainWorld') &&
    preloadSrc.includes("'toronnoDesktop'") &&
    !preloadForbiddenImports.test(preloadSrc),
  'electron/preload.cjs sandbox safety',
  'Exposes frozen toronnoDesktop via contextBridge with zero Node module imports',
  'preload.cjs missing toronnoDesktop bridge or imports Node built-ins disallowed in sandbox'
);

// Runtime check of electron/main.cjs exported helpers
const electronMain = require(path.join(ROOT_DIR, 'electron/main.cjs'));
const macSwitches = electronMain.getGpuSwitches('darwin');
const winSwitches = electronMain.getGpuSwitches('win32');
assert(
  macSwitches.some(([k, v]) => k === 'use-angle' && v === 'metal') &&
    winSwitches.some(([k, v]) => k === 'use-angle' && v === 'd3d11'),
  'Cross-platform ANGLE GPU switches',
  'macOS -> metal, Windows -> d3d11',
  'Missing platform-specific use-angle switch for macOS or Windows'
);

const traversalBlocked =
  electronMain.resolveDistFile(DIST_DIR, '/../package.json') === null &&
  electronMain.resolveDistFile(DIST_DIR, '/%2e%2e/secret') === null &&
  electronMain.resolveDistFile(DIST_DIR, '/index.html%00.png') === null &&
  electronMain.resolveDistFile(DIST_DIR, '/') === path.join(DIST_DIR, 'index.html');
assert(
  traversalBlocked,
  'Offline dist protocol path-traversal guard',
  'Blocks ../, %2e%2e, and null-byte escapes while resolving dist/index.html',
  'resolveDistFile failed traversal or root resolution check'
);

// 6. electron-builder.yml checks
const requiredBuilderTokens = [
  'output: electron-dist',
  'main: electron/main.cjs',
  'category: public.app-category.adventure-games',
  'icon: electron/icon.icns',
  'target: dmg',
  'target: zip',
  '- arm64',
  '- x64',
  'icon: electron/icon.ico',
  'target: nsis',
  'target: portable',
  'perMachine: false'
];
const missingBuilderTokens = requiredBuilderTokens.filter((token) => !builderYml.includes(token));
assert(
  missingBuilderTokens.length === 0,
  'electron-builder.yml macOS & Windows targets',
  'Configured for macOS (dmg/zip arm64+x64) and Windows (nsis/portable x64) into electron-dist/',
  `Missing entries in electron-builder.yml: ${missingBuilderTokens.join(', ')}`
);

// 7. Report local Electron binary status (informational)
const hasLocalElectron = fs.existsSync(path.join(ROOT_DIR, 'node_modules/electron'));
const hasLocalBuilder = fs.existsSync(path.join(ROOT_DIR, 'node_modules/electron-builder'));
const electronCacheDir = path.join(os.homedir(), 'Library', 'Caches', 'electron');
const hasElectronCache = fs.existsSync(electronCacheDir) && fs.readdirSync(electronCacheDir).length > 0;

console.log('=== Toronno Trumping Electron Bundle Verification ===');
for (const c of checks) {
  const mark = c.ok ? 'PASS' : 'FAIL';
  console.log(`[${mark}] ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
}
console.log('--- Local Binary Status ---');
console.log(`node_modules/electron:         ${hasLocalElectron ? 'installed' : 'not installed'}`);
console.log(`node_modules/electron-builder: ${hasLocalBuilder ? 'installed' : 'not installed'}`);
console.log(`~/Library/Caches/electron:     ${hasElectronCache ? 'cached' : 'not cached'}`);

if (failures.length > 0) {
  console.error(`\nVerification FAILED (${failures.length} issue(s)).`);
  process.exit(1);
}

console.log(`\nVerification PASSED (${checks.length}/${checks.length} checks).`);
