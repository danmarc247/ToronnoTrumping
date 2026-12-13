# Optional GLB/glTF 3D Models (`public/models/`)

Drop downloaded `.glb` files (exported from Fab.com as **GLB / glTF**) into this folder using the exact filenames below. **No code edits are required** — `ModelRegistry.ts` detects, caches, optimizes, clones, and attaches any present models automatically, while falling back cleanly to the procedural Three.js geometry for any missing slots.

## Model Slot Filenames & Fab.com Sources

### Protagonist & Toronno Thelema Acolytes
- `dillon.glb` — **Dillon the Acolyte** (Budget: `6,500` tris / `512px` textures)  
  Source: https://www.fab.com/listings/d78f79e8-6e93-4310-9523-cfb8fc54ba24
- `acolyte_wizard.glb` — **Toronno Thelema Black-Robed Acolyte** (Wizard model automatically re-shaded black at runtime; Budget: `6,500` tris / `512px` textures)  
  Source: https://www.fab.com/listings/fd57e5f9-cf0f-4e16-a1b8-8f8e8d2aca62

### Nocturnal Critters
- `crow.glb` — **Nocturnal Toronno Crows** (Budget: `1,800` tris / `256px` textures)  
  Source: https://www.fab.com/listings/21cd62fa-246d-41e6-a94f-55b8a8d962c7
- `mouse.glb` — **Street Mice** (Budget: `1,800` tris / `256px` textures)  
  Source: https://www.fab.com/listings/b1ae92f9-7ac8-449a-8fdb-1893ac9f3a77
- `cat.glb`, `cat_1.glb`, `cat_2.glb` — **Alley & Occult Cats** (Budget: `1,800` tris / `256px` textures)  
  Source: https://www.fab.com/listings/d63172ad-658e-4d33-b4ae-f83d9f35d640

### Gothic NPCs
- `npc_countess.glb` — **Gothic Character (Countess / Primary Gothic NPC)** (Budget: `6,500` tris / `512px` textures)  
  Source: https://www.fab.com/listings/0bf014eb-f2ed-4029-adda-81a855eb5220
- `npc_gothic_1.glb`, `npc_gothic_2.glb`, `npc_gothic_3.glb` — **Additional Gothic Characters** (Budget: `6,500` tris / `512px` textures)

### Gothic Buildings, Citadel Spire & Materials
- `citadel_tower.glb` — **The Citadel Spire** (Budget: `8,500` tris / `512px` textures)  
  Source: https://www.fab.com/listings/f7d608b0-c159-4d36-9f42-536cf5baaca4
- `building_gothic_1.glb`, `building_gothic_2.glb` — **Gothic Buildings & Stone/Trim Materials** (Budget: `5,000` tris / `512px` textures)

## Automatic Runtime Optimization & Black-Robe Acolyte Tinting

Every loaded `.glb` template is optimized **once** in `ModelRegistry.ts` (`optimizeLoadedModel`) before any instances are cloned:

- **Automatic Poly-Count Reduction**: Non-skinned meshes exceeding their slot's triangle budget (and `> 400` tris) are welded via `mergeVertices` and decimated cleanly via `SimplifyModifier` to fit the slot's budget, disposing replaced high-poly geometries to keep RAM low.
- **Attribute Stripping**: Unused `uv1`/`uv2` and `tangent` vertex attributes are removed when no `aoMap`/`lightMap` or `normalMap` uses them.
- **4K/2K Texture Downscaling**: `MeshStandardMaterial` / `MeshPhysicalMaterial` textures (`map`, `normalMap`, `roughnessMap`, `metalnessMap`, `emissiveMap`) larger than the slot's `maxTextureSize` (`512px` for characters/buildings, `256px` for critters) are downscaled onto power-of-two canvases with `anisotropy = 1` to drastically reduce VRAM usage (especially on Firefox).
- **Automatic Black-Robe Acolyte Tinting (`acolyte_wizard.glb`)**: When `acolyte_wizard.glb` is loaded (or when `tintMode: 'black_acolyte'` is passed), materials are cloned and re-shaded into deep obsidian-ebony cloth (`RGB(0.08, 0.06, 0.11)`, `roughness >= 0.72`, `metalness <= 0.25`, subtle `#160a14` occult sheen) while preserving normal and detail maps.
- **Auto-Scaled, Grounded & Animated**: Models are uniformly scaled to `targetHeight`, grounded at `y = 0`, configured with `frustumCulled = true` (and `castShadow = false` / `receiveShadow = false`), and decoded with `MeshoptDecoder` when meshopt-compressed.

## Offline High-Poly Decimation (`scripts/optimize-models.mjs`)

For very large Fab.com exports (e.g. 50k–250k+ tris or 4K embedded textures), run the offline optimizer CLI before shipping so browsers download tiny `.glb` files:

```bash
# Inspect all public/models/*.glb triangle counts & byte sizes (no changes)
node scripts/optimize-models.mjs --dry-run

# Decimate high-poly meshes, resize 4K/2K textures, deduplicate & compress (quantize/meshopt)
node scripts/optimize-models.mjs
```

The script natively parses GLB headers with zero dependencies to report a before/after table, and automatically uses `@gltf-transform/cli` (local, global, or via `npx --yes @gltf-transform/cli`) or `gltfpack` when available.
