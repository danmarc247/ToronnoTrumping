#!/usr/bin/env node
/**
 * Offline GLB Poly-Reduction & Texture Optimization CLI for Toronno Trumping.
 *
 * Usage:
 *   node scripts/optimize-models.mjs [--dry-run] [--no-npx]
 *
 * Scans `public/models/*.glb`, parses GLB headers/JSON chunks natively with zero
 * dependencies to inspect byte sizes & triangle counts, and applies offline
 * simplification, texture resizing, deduplication, and quantization/meshopt
 * compression when `@gltf-transform/cli` or `gltfpack` is available.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const MODELS_DIR = path.join(REPO_ROOT, 'public', 'models');

const GLB_MAGIC = 0x46546c67; // 'glTF'
const GLB_JSON_CHUNK = 0x4e4f534a; // 'JSON'

const SLOT_BUDGETS = new Map([
  ['dillon.glb', { maxTriangles: 6500, maxTextureSize: 512 }],
  ['acolyte_wizard.glb', { maxTriangles: 6500, maxTextureSize: 512 }],
  ['npc_countess.glb', { maxTriangles: 6500, maxTextureSize: 512 }],
  ['npc_gothic_1.glb', { maxTriangles: 6500, maxTextureSize: 512 }],
  ['npc_gothic_2.glb', { maxTriangles: 6500, maxTextureSize: 512 }],
  ['npc_gothic_3.glb', { maxTriangles: 6500, maxTextureSize: 512 }],
  ['cat.glb', { maxTriangles: 1800, maxTextureSize: 256 }],
  ['cat_1.glb', { maxTriangles: 1800, maxTextureSize: 256 }],
  ['cat_2.glb', { maxTriangles: 1800, maxTextureSize: 256 }],
  ['mouse.glb', { maxTriangles: 1800, maxTextureSize: 256 }],
  ['crow.glb', { maxTriangles: 1800, maxTextureSize: 256 }],
  ['building_gothic_1.glb', { maxTriangles: 5000, maxTextureSize: 512 }],
  ['building_gothic_2.glb', { maxTriangles: 5000, maxTextureSize: 512 }],
]);

const DEFAULT_BUDGET = { maxTriangles: 6500, maxTextureSize: 512 };

function getBudgetForFilename(filename) {
  if (SLOT_BUDGETS.has(filename)) {
    return SLOT_BUDGETS.get(filename);
  }
  if (filename.startsWith('npc_')) {
    return { maxTriangles: 6500, maxTextureSize: 512 };
  }
  if (filename.startsWith('building_')) {
    return { maxTriangles: 5000, maxTextureSize: 512 };
  }
  if (filename.startsWith('cat')) {
    return { maxTriangles: 1800, maxTextureSize: 256 };
  }
  return DEFAULT_BUDGET;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function formatInt(n) {
  return Number(n).toLocaleString('en-US');
}

/**
 * Parses a binary GLB file header and JSON chunk natively (zero dependencies)
 * to compute exact triangle count, mesh count, texture count, and skinning status.
 */
export function inspectGlbFile(filePath) {
  const buf = fs.readFileSync(filePath);
  const bytes = buf.byteLength;

  if (bytes < 20) {
    throw new Error(`File too small to be a valid GLB (${bytes} bytes)`);
  }

  const magic = buf.readUInt32LE(0);
  const version = buf.readUInt32LE(4);
  if (magic !== GLB_MAGIC || version !== 2) {
    throw new Error(`Invalid GLB header (magic=0x${magic.toString(16)}, version=${version})`);
  }

  const chunkLength = buf.readUInt32LE(12);
  const chunkType = buf.readUInt32LE(16);
  if (chunkType !== GLB_JSON_CHUNK || 20 + chunkLength > bytes) {
    throw new Error('Missing or truncated GLB JSON chunk');
  }

  const jsonStr = buf.toString('utf8', 20, 20 + chunkLength);
  const gltf = JSON.parse(jsonStr);

  const accessors = Array.isArray(gltf.accessors) ? gltf.accessors : [];
  const meshes = Array.isArray(gltf.meshes) ? gltf.meshes : [];
  const textures = Array.isArray(gltf.textures) ? gltf.textures : [];
  const skins = Array.isArray(gltf.skins) ? gltf.skins : [];

  let triangles = 0;
  let hasSkinnedPrimitives = skins.length > 0;

  for (const mesh of meshes) {
    const primitives = Array.isArray(mesh?.primitives) ? mesh.primitives : [];
    for (const prim of primitives) {
      if (prim?.attributes?.JOINTS_0 !== undefined) {
        hasSkinnedPrimitives = true;
      }
      const mode = prim?.mode ?? 4; // 4 = TRIANGLES
      let count = 0;

      if (prim?.indices !== undefined && accessors[prim.indices]) {
        count = Number(accessors[prim.indices].count) || 0;
      } else if (prim?.attributes?.POSITION !== undefined && accessors[prim.attributes.POSITION]) {
        count = Number(accessors[prim.attributes.POSITION].count) || 0;
      }

      if (mode === 4) {
        triangles += Math.floor(count / 3);
      } else if (mode === 5 || mode === 6) {
        triangles += count >= 3 ? count - 2 : 0;
      }
    }
  }

  return {
    bytes,
    triangles,
    meshes: meshes.length,
    textures: textures.length,
    skinned: hasSkinnedPrimitives,
  };
}

function commandExists(cmd, args = ['--version']) {
  const res = spawnSync(cmd, args, { encoding: 'utf8', stdio: 'pipe' });
  return res.status === 0;
}

function detectOptimizer({ allowNpx }) {
  const localGltfTransform = path.join(REPO_ROOT, 'node_modules', '.bin', 'gltf-transform');
  if (fs.existsSync(localGltfTransform) && commandExists(localGltfTransform, ['--version'])) {
    return { kind: 'gltf-transform', cmd: localGltfTransform, baseArgs: [] };
  }
  if (commandExists('gltf-transform', ['--version'])) {
    return { kind: 'gltf-transform', cmd: 'gltf-transform', baseArgs: [] };
  }
  if (commandExists('gltfpack', ['-h'])) {
    return { kind: 'gltfpack', cmd: 'gltfpack', baseArgs: [] };
  }
  if (allowNpx && commandExists('npx', ['--version'])) {
    return {
      kind: 'gltf-transform',
      cmd: 'npx',
      baseArgs: ['--yes', '@gltf-transform/cli'],
    };
  }
  return null;
}

function runTool(cmd, args) {
  const res = spawnSync(cmd, args, {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    stdio: 'pipe',
  });
  return res;
}

function optimizeWithGltfTransform(optimizer, inputPath, outputPath, before, budget) {
  const workA = `${outputPath}.stepA.glb`;
  const workB = `${outputPath}.stepB.glb`;

  const cleanup = () => {
    for (const f of [workA, workB]) {
      if (fs.existsSync(f)) {
        try {
          fs.unlinkSync(f);
        } catch {
          // Ignore cleanup errors
        }
      }
    }
  };

  try {
    const exec = (subArgs) => runTool(optimizer.cmd, [...optimizer.baseArgs, ...subArgs]);

    // Step 1: Deduplicate accessors/materials/textures
    let res = exec(['dedup', inputPath, workA]);
    if (res.status !== 0 || !fs.existsSync(workA)) {
      return { ok: false, error: res.stderr?.trim() || 'dedup failed' };
    }
    let current = workA;
    let next = workB;

    // Step 2: Downscale embedded textures to slot budget (e.g. 512x512 or 256x256)
    const texSize = String(budget.maxTextureSize);
    res = exec(['resize', current, next, '--width', texSize, '--height', texSize]);
    if (res.status === 0 && fs.existsSync(next)) {
      [current, next] = [next, current];
    }

    // Step 3: Mesh simplification if triangles exceed slot budget
    if (before.triangles > budget.maxTriangles) {
      const ratio = Math.max(0.02, Math.min(1, budget.maxTriangles / before.triangles));
      res = exec(['simplify', current, next, '--ratio', ratio.toFixed(3), '--error', '0.01']);
      if (res.status === 0 && fs.existsSync(next)) {
        [current, next] = [next, current];
      }
    }

    // Step 4: Try meshopt compression first, falling back to quantize
    res = exec(['meshopt', current, outputPath]);
    if (res.status !== 0 || !fs.existsSync(outputPath)) {
      res = exec(['quantize', current, outputPath]);
      if (res.status !== 0 || !fs.existsSync(outputPath)) {
        fs.copyFileSync(current, outputPath);
      }
    }

    cleanup();
    return { ok: true };
  } catch (err) {
    cleanup();
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

function optimizeWithGltfpack(optimizer, inputPath, outputPath, before, budget) {
  const args = ['-i', inputPath, '-o', outputPath, '-c'];
  if (before.triangles > budget.maxTriangles) {
    const ratio = Math.max(0.02, Math.min(1, budget.maxTriangles / before.triangles));
    args.push('-si', ratio.toFixed(3));
  }
  const res = runTool(optimizer.cmd, args);
  if (res.status !== 0 || !fs.existsSync(outputPath)) {
    return { ok: false, error: res.stderr?.trim() || 'gltfpack failed' };
  }
  return { ok: true };
}

function printTable(rows) {
  const headers = ['Model File', 'Budget', 'Before', 'After', 'Status'];
  const widths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => String(r[i]).length)),
  );

  const line = (cols) =>
    cols.map((c, i) => String(c).padEnd(widths[i])).join('  |  ');
  const sep = widths.map((w) => '-'.repeat(w)).join('--+--');

  console.log(line(headers));
  console.log(sep);
  for (const row of rows) {
    console.log(line(row));
  }
}

function printEmptyInstructions() {
  console.log('No .glb files found in public/models/.');
  console.log('');
  console.log('To add custom Fab.com / glTF 3D models:');
  console.log('  1. Export or convert your models to binary .glb format.');
  console.log('  2. Place them into public/models/ using these slot filenames:');
  console.log('     - dillon.glb, acolyte_wizard.glb, npc_countess.glb, npc_gothic_1..3.glb');
  console.log('     - cat.glb, cat_1.glb, cat_2.glb, mouse.glb, crow.glb');
  console.log('     - building_gothic_1.glb, building_gothic_2.glb');
  console.log('  3. Re-run `node scripts/optimize-models.mjs` to decimate high-poly meshes,');
  console.log('     resize 4K/2K textures, and apply quantization/meshopt compression.');
}

function main() {
  const argv = new Set(process.argv.slice(2));
  if (argv.has('--help') || argv.has('-h')) {
    console.log('Usage: node scripts/optimize-models.mjs [--dry-run] [--no-npx]');
    process.exit(0);
  }

  const dryRun = argv.has('--dry-run') || argv.has('--inspect');
  const allowNpx = !argv.has('--no-npx');

  if (!fs.existsSync(MODELS_DIR)) {
    printEmptyInstructions();
    process.exit(0);
  }

  const glbFiles = fs
    .readdirSync(MODELS_DIR)
    .filter((name) => name.toLowerCase().endsWith('.glb'))
    .sort();

  if (glbFiles.length === 0) {
    printEmptyInstructions();
    process.exit(0);
  }

  const optimizer = dryRun ? null : detectOptimizer({ allowNpx });
  if (!dryRun && !optimizer) {
    console.log(
      'Note: Neither @gltf-transform/cli nor gltfpack was found; reporting inspection stats only.',
    );
    console.log(
      'Install one globally (`npm i -g @gltf-transform/cli` or `brew install meshoptimizer`) to optimize offline.',
    );
    console.log('');
  } else if (optimizer) {
    console.log(`Using offline optimizer: ${optimizer.kind} (${optimizer.cmd})`);
    console.log('');
  }

  const rows = [];

  for (const filename of glbFiles) {
    const filePath = path.join(MODELS_DIR, filename);
    const budget = getBudgetForFilename(filename);

    let before;
    try {
      before = inspectGlbFile(filePath);
    } catch (err) {
      rows.push([
        filename,
        `${formatInt(budget.maxTriangles)} / ${budget.maxTextureSize}px`,
        'invalid GLB',
        '-',
        `ERROR: ${err instanceof Error ? err.message : String(err)}`,
      ]);
      continue;
    }

    const beforeStr = `${formatInt(before.triangles)} tris (${formatBytes(before.bytes)})`;
    const budgetStr = `${formatInt(budget.maxTriangles)} / ${budget.maxTextureSize}px`;

    if (dryRun || !optimizer) {
      const over = before.triangles > budget.maxTriangles ? 'OVER BUDGET (runtime will decimate)' : 'OK';
      rows.push([filename, budgetStr, beforeStr, '-', over]);
      continue;
    }

    const tmpOut = `${filePath}.opt.tmp.glb`;
    const result =
      optimizer.kind === 'gltfpack'
        ? optimizeWithGltfpack(optimizer, filePath, tmpOut, before, budget)
        : optimizeWithGltfTransform(optimizer, filePath, tmpOut, before, budget);

    if (!result.ok || !fs.existsSync(tmpOut)) {
      if (fs.existsSync(tmpOut)) {
        fs.unlinkSync(tmpOut);
      }
      rows.push([filename, budgetStr, beforeStr, '-', `SKIPPED (${result.error ?? 'failed'})`]);
      continue;
    }

    try {
      const after = inspectGlbFile(tmpOut);
      fs.renameSync(tmpOut, filePath);
      const afterStr = `${formatInt(after.triangles)} tris (${formatBytes(after.bytes)})`;
      const sizeDelta =
        before.bytes > 0
          ? `${Math.round(((before.bytes - after.bytes) / before.bytes) * 100)}% smaller`
          : 'optimized';
      rows.push([filename, budgetStr, beforeStr, afterStr, sizeDelta]);
    } catch (err) {
      if (fs.existsSync(tmpOut)) {
        fs.unlinkSync(tmpOut);
      }
      rows.push([
        filename,
        budgetStr,
        beforeStr,
        '-',
        `KEEP ORIGINAL (${err instanceof Error ? err.message : String(err)})`,
      ]);
    }
  }

  printTable(rows);
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectExecution) {
  main();
}
