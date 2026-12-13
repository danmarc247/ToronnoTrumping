#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const WATCH_DIR = process.argv[2] || '/Users/daniel/Desktop/MODELS';
const OUT_DIR = path.resolve(process.cwd(), 'public/models');
const TEXTURES_OUT_DIR = path.resolve(process.cwd(), 'public/textures/user');
const BLENDER_SCRIPT = path.resolve(process.cwd(), 'scripts/convert_desktop_models.py');
const BLENDER_BIN = fs.existsSync('/opt/homebrew/bin/blender') ? '/opt/homebrew/bin/blender' : 'blender';
const SUPPORTED_EXT = new Set(['.glb', '.gltf', '.fbx', '.blend', '.obj']);
const TEXTURE_IMG_EXT = new Set(['.png', '.jpg', '.jpeg', '.tga', '.tif', '.tiff', '.bmp', '.webp']);

const processedMtimes = new Map();

function classifyByFilename(fullPath) {
  const rel = path.relative(WATCH_DIR, fullPath).toLowerCase();
  const base = path.basename(fullPath).toLowerCase();

  // Ignore old rejected dillon/ & dillon2/ folders completely; use NEWDILLON instead!
  if (rel.startsWith('dillon/') || rel.startsWith('dillon2/')) return null;
  if (rel.includes('crowrigconjay.fbx')) return null;

  if (base.includes('newdillon')) return { out: 'dillon.glb', maxTris: 12000, maxTex: 512 };
  if (base.includes('tram') || base.includes('subway') || base.includes('train')) {
    return { out: 'tram_car.glb', maxTris: 4500, maxTex: 512 };
  }
  if (base.includes('wizard') || base.includes('acolyte') || base.includes('mage')) {
    return { out: 'acolyte_wizard.glb', maxTris: 6500, maxTex: 512 };
  }
  if (base.includes('countess') || base.includes('vampire') || base.includes('witch')) {
    return { out: 'npc_countess.glb', maxTris: 6500, maxTex: 512 };
  }
  if (base.includes('npc') || base.includes('character') || base.includes('cultist') || base.includes('monk') || base.includes('priest')) {
    if (base.includes('2')) return { out: 'npc_gothic_2.glb', maxTris: 6500, maxTex: 512 };
    if (base.includes('3')) return { out: 'npc_gothic_3.glb', maxTris: 6500, maxTex: 512 };
    return { out: 'npc_gothic_1.glb', maxTris: 6500, maxTex: 512 };
  }
  if (base.includes('mouse') || base.includes('rat')) return { out: 'mouse.glb', maxTris: 1800, maxTex: 256 };
  if (base.includes('cat')) {
    if (base.includes('2')) return { out: 'cat_2.glb', maxTris: 1800, maxTex: 256 };
    if (base.includes('1')) return { out: 'cat_1.glb', maxTris: 1800, maxTex: 256 };
    return { out: 'cat.glb', maxTris: 1800, maxTex: 256 };
  }
  if (base.includes('crow') || base.includes('raven')) return { out: 'crow.glb', maxTris: 1800, maxTex: 256 };
  if (base.includes('tower') || base.includes('citadel') || base.includes('spire')) {
    return { out: 'citadel_tower.glb', maxTris: 9000, maxTex: 512 };
  }
  if (base.includes('lamp') || base.includes('lantern')) return { out: 'streetlamp.glb', maxTris: 1200, maxTex: 256 };
  if (base.includes('interior2')) return { out: 'interior_props_2.glb', maxTris: 4500, maxTex: 512 };
  if (base.includes('furniture') || base.includes('interior')) return { out: 'interior_furniture.glb', maxTris: 4500, maxTex: 512 };
  if (base.includes('haunted')) return { out: 'building_haunted_house.glb', maxTris: 5500, maxTex: 512 };
  if (base.includes('spirit')) return { out: 'building_house_for_spirits.glb', maxTris: 5500, maxTex: 512 };
  if (base.includes('two storey') || base.includes('two_storey')) {
    return { out: 'building_two_storey_house.glb', maxTris: 6000, maxTex: 512 };
  }
  if (base.includes('wooden')) return { out: 'building_wooden_house.glb', maxTris: 6000, maxTex: 512 };
  if (base.includes('medieval_house_low_poly')) return { out: 'building_medieval_lowpoly.glb', maxTris: 5500, maxTex: 512 };
  if (base.includes('medieval')) return { out: 'building_medieval_1.glb', maxTris: 5500, maxTex: 512 };
  if (base.includes('gothic') && base.includes('2')) return { out: 'building_gothic_2.glb', maxTris: 5500, maxTex: 512 };
  if (base.includes('gothic') || base.includes('house') || base.includes('building') || base.includes('church')) {
    return { out: 'building_gothic_1.glb', maxTris: 5500, maxTex: 512 };
  }
  return null;
}

function extractTexturePackName(zipPath) {
  let stem = path.basename(zipPath, path.extname(zipPath)).toLowerCase();
  stem = stem.replace(/^texture_+/, '');
  // Strip Quixel/Fab ID + resolution suffixes (e.g. _tkogehsi_2k_ue_mid or _4k_pbr)
  stem = stem.replace(/_[a-z0-9]{6,10}_(?:1k|2k|4k|8k)(?:_.*)?$/, '');
  stem = stem.replace(/_(?:1k|2k|4k|8k)(?:_.*)?$/, '');
  stem = stem.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return stem || 'custom_pack';
}

function classifyTextureMapFilename(imgPath) {
  const stem = path.basename(imgPath, path.extname(imgPath)).toLowerCase();
  if (/(?:^|[_-])(base_?color|albedo|color|diffuse|diff|col|b)(?:$|[_-])/.test(stem)) return 'color.jpg';
  if (/(?:^|[_-])(normal(?:gl|dx)?|nrm|nor|n)(?:$|[_-])/.test(stem)) return 'normal.jpg';
  if (/(?:^|[_-])(roughness|rough|orm|arm|r)(?:$|[_-])/.test(stem)) return 'roughness.jpg';
  if (/(?:^|[_-])(metallic|metalness|metal|met|m)(?:$|[_-])/.test(stem)) return 'metalness.jpg';
  if (/(?:^|[_-])(ambient_?occlusion|occlusion|ao)(?:$|[_-])/.test(stem)) return 'ao.jpg';
  if (/(?:^|[_-])(displacement|height|bump|disp)(?:$|[_-])/.test(stem)) return 'displacement.jpg';
  const clean = stem.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return `${clean || 'map'}.jpg`;
}

function walkAny(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === '__MACOSX') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkAny(p, predicate, out);
    else if (predicate(entry.name, p)) out.push(p);
  }
  return out;
}

function processTexturePackZip(zipPath, initialSeedOnly) {
  let st;
  try {
    st = fs.statSync(zipPath);
  } catch {
    return;
  }
  const prev = processedMtimes.get(zipPath);
  if (prev === st.mtimeMs) return;
  processedMtimes.set(zipPath, st.mtimeMs);

  const packName = extractTexturePackName(zipPath);
  const outPackDir = path.join(TEXTURES_OUT_DIR, packName);
  if (initialSeedOnly && fs.existsSync(outPackDir)) {
    const existingJpgs = fs.readdirSync(outPackDir).filter((f) => f.toLowerCase().endsWith('.jpg'));
    if (existingJpgs.length > 0 && fs.statSync(outPackDir).mtimeMs >= st.mtimeMs) {
      return;
    }
  }

  console.log(`[TEXTURE WATCHER] Detected "${path.relative(WATCH_DIR, zipPath)}" -> public/textures/user/${packName}/`);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toronno-tex-'));
  try {
    execFileSync('unzip', ['-q', '-o', zipPath, '-d', tmpDir], { stdio: 'pipe', timeout: 60000 });
    const imgs = walkAny(tmpDir, (name) => TEXTURE_IMG_EXT.has(path.extname(name).toLowerCase()));
    if (imgs.length === 0) {
      console.warn(`[TEXTURE WATCHER] No texture images found in ${path.basename(zipPath)}`);
      return;
    }
    fs.mkdirSync(outPackDir, { recursive: true });
    const usedTargets = new Set();
    let converted = 0;
    for (const srcImg of imgs) {
      let targetName = classifyTextureMapFilename(srcImg);
      if (usedTargets.has(targetName)) {
        const stem = path.basename(srcImg, path.extname(srcImg)).toLowerCase().replace(/[^a-z0-9]+/g, '_');
        targetName = `${stem || `map_${converted}`}.jpg`;
      }
      usedTargets.add(targetName);
      const dstImg = path.join(outPackDir, targetName);
      execFileSync(
        'sips',
        ['-Z', '512', '-s', 'format', 'jpeg', '-s', 'formatOptions', '82', srcImg, '--out', dstImg],
        { stdio: 'pipe', timeout: 30000 }
      );
      converted++;
    }
    console.log(`[TEXTURE WATCHER] Ready: public/textures/user/${packName}/ (${converted} 512px JPEGs)`);
  } catch (err) {
    console.error(`[TEXTURE WATCHER] Failed processing ${zipPath}:`, err.message);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function walkFiles(dir, out = []) {
  return walkAny(dir, (name) => SUPPORTED_EXT.has(path.extname(name).toLowerCase()), out);
}

function scanOnce(initialSeedOnly = false) {
  const texZips = walkAny(WATCH_DIR, (name) => /^texture_.*\.zip$/i.test(name));
  for (const zipPath of texZips) {
    processTexturePackZip(zipPath, initialSeedOnly);
  }

  const files = walkFiles(WATCH_DIR);
  for (const file of files) {
    let st;
    try {
      st = fs.statSync(file);
    } catch {
      continue;
    }
    const prev = processedMtimes.get(file);
    if (prev === st.mtimeMs) continue;

    const spec = classifyByFilename(file);
    processedMtimes.set(file, st.mtimeMs);
    if (!spec) continue;

    const outPath = path.join(OUT_DIR, spec.out);
    if (initialSeedOnly && fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs >= st.mtimeMs) {
      continue;
    }

    console.log(`[MODEL WATCHER] Detected "${path.relative(WATCH_DIR, file)}" -> public/models/${spec.out}`);
    try {
      execFileSync(
        BLENDER_BIN,
        [
          '-b',
          '--python',
          BLENDER_SCRIPT,
          '--',
          '--input',
          file,
          '--output',
          outPath,
          '--max_tris',
          String(spec.maxTris),
          '--max_tex',
          String(spec.maxTex)
        ],
        { stdio: 'inherit', timeout: 240000 }
      );
      console.log(`[MODEL WATCHER] Ready: public/models/${spec.out}`);
    } catch (err) {
      console.error(`[MODEL WATCHER] Failed converting ${file}:`, err.message);
    }
  }
}

console.log(`[MODEL WATCHER] Watching ${WATCH_DIR} -> ${OUT_DIR}`);
scanOnce(true);
setInterval(() => scanOnce(false), 4000);
