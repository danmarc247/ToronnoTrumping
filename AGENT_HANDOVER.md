# Agent Handover & Bug-Checking Runbook

This handover document is structured for automated coding and QA agents inspecting, debugging, or extending **Toronno Trumping**. Follow the invariants, verification commands, and targeted bug-checklists below before making edits.

## 1. Environment & Commands

- **Workspace root**: `/Users/daniel/Documents/ToronnoTrumping`
- **Git**: Initialized and tracked at workspace root (`git status` / `git diff` available for clean rollback and review). Commit logical bug-fix batches cleanly; never commit `node_modules/`, `dist/`, `electron-dist/`, or raw `MODELS/`.
- **Node/npm PATH on macOS**: Prefix shell calls with `export PATH="/opt/homebrew/bin:$PATH" &&` if `node`/`npm` is not on the default shell PATH.
- **Dev server**: `npm run dev -- --port 5173 --host 127.0.0.1` (do not break browser debugging).
- **Mandatory verification pipeline**:
  ```bash
  npx tsc --noEmit && npm run build && npx vitest run && node electron/verify-electron-bundle.mjs
  ```
- **Package policy**: Never run `npm install`, `pip install`, or `npx <uninstalled-package>` without explicit user consent. `electron` and `electron-builder` are intentionally not installed by default.
- **Model & Subagent Cost Policy**: Use lightweight/cheap models (`flash` / `flash_lite`) for routine, repetitive, or mechanical subtasks (audits, bulk copy/data edits, simple lookups), and reserve high-capability models (`pro` / `inherit`) for complex architecture, Three.js shader/rendering work, and tricky root-cause debugging.

## 2. Critical Invariants (Do Not Break)

### Gameplay & Progression
1. **Strict Major Arcana order (`XXI -> 0`)**: Main progression runs from `Atu XXI: The Universe` (Step 1) up to `Atu I: The Magus` (Step 21, inside The Citadel) and `Atu 0: The Fool` (Step 22).
2. **Citadel seal**: `store.isCitadelUnlocked()` must remain `false` until the player reaches the Arcana #1 step.
3. **Step-by-step dialogue pacing**: Keepers must greet first and only show redirect or Arcana lock notices on the explicit Arcana step, never dumped on initial greeting.
4. **Progressive UI reveal**: Grimoire stays hidden until the 1st card is bound; Tree of Qabalah reveals progressively as cards accumulate; Map hides undiscovered places/people under fog of unknowing; Tree of Life stays hidden on the Map until awakened.
5. **Post-ending daytime replacement**: After the ending (`phase === 'modern_toronto'`), street NPC dialogues switch to mundane everyday conversations while Coalbucket and Dillon's books remain available.
6. **Economy & Tomato Misery**: Dynamic pricing (`src/data/economyPricing.ts`) scales `1.75x -> 0.70x` with progression. Bought books are hidden from bookstore shelves. Rare red-level tomato specials trigger Tomato Misery laments and Disbar venting until cleared by eating non-tomato produce.
7. **Tofu Mode ("Remove chicken references")**: `SaveState.settings.removeChickenReferences` routes UI HTML, floating labels, toasts, pickups, and inner thoughts through `src/utils/tofuFilter.ts` without mutating HTML attributes, `data-action` hooks, or save keys.
8. **Phone Hint System (`phone_call`)**: Must contain exactly two contacts: **Professor Mark S. Com-Pleted** (next-step hint + `SoundEngine.playProfessorGibberish()`) and **The Immaculate Lady ❤️** (Dillon hesitates without calling, cycling excuses).

### Content & Copy Rules
1. **Place-name puns**: Use mystical Toronno puns everywhere in player copy (never literal `"Toronto"` except casual jokes explicitly allowed inside `src/data/secretQuests.ts`).
2. **Writing style**: Follow `.agents/skills/unsloppify/SKILL.md` (no em-dashes or en-dashes in user-facing copy, no AI filler phrasing).
3. **Nameplates**: Hide NPC titles on floating street nameplates; show titles only inside dialogue modals.
4. **Rabbit r/zen gag**: Start clean; first ban arrives on opening Rabbit; deleting the ban restores peace until the next open.
5. **Debug button**: Keep `🛠️ DEBUG` visible in the dock.

### 3D World, Models & Spatial Rules
1. **`BUILDINGS.length === 14`**: Core enterable major buildings stay at 14; additional enterable buildings live in `PARLOUR_BUILDINGS` (`src/data/crowleySalonNpcs.ts`) and `NEIGHBOURHOOD_HOUSES` (`src/data/extraEnterableBuildings.ts`).
2. **Protected GLB models (never overwrite or break)**:
   `dillon.glb`, `tram_car.glb`, `cat_animated.glb`, `crow.glb`, `mouse.glb`, `prop_gothic_torch.glb`, `secret_drake.glb`, `secret_black_pig.glb`.
3. **Clear transit & waterfront corridors**:
   - Gardiner elevated viaduct runs at `gardinerZ = 106.5` (`width = 4.4`, clear of all buildings and chalk decals).
   - Union Rail GO Train runs at `unionRailZ = 112`.
   - `510 Spadina` streetcar is bounded `z = -56..70`.
   - Procedural city blocks stop at `z <= 88` so Harbourfront, Gardiner, Union Rail, and boardwalk piers remain unobstructed.
4. **No overlaps**: Every collectible, chalk decal (`ALLEY_MARGINALIA`), payphone, signpost, NPC, and building placement must avoid clipping buildings, trees, or bridges.
5. **Dark Gothic aesthetic**: Building GLB wall materials must be `alphaMode = "OPAQUE"`, `doubleSided = true`, grounded at `minY = 0`, with dark stone/brick diffuse (no bright white/cream emissive plaster). Warm glow belongs strictly on windows/lanterns.
6. **Camera**: Mouse drag camera rotation is intentionally disabled. Idle 20s or `T` key triggers orbital vista; any click or `T` snaps back quickly.

## 3. Performance Budgets & Pitfalls

### Hard Automated Gates (`tests/performanceOptimization.test.ts`)
- `worldRegularMeshes <= 520` (currently ~242)
- `estimatedDrawCalls <= 1050` (currently ~1031 pre-culling; runtime visible draw calls are far lower due to distance culling)
- `uniqueGeometries <= 700` (currently ~405)
- `uniqueMaterials <= 320` (currently ~264)
- `lights <= 3` (currently 2)

### Known Performance Traps (Do Not Re-Introduce)
1. **Never reallocate the WebGL canvas inside `animate()`**: Calling `renderer.setPixelRatio()` or `renderer.setSize()` dynamically per frame causes severe GPU stalls and visual jitter.
2. **Never drop `overlayActiveHz` below 60 while moving**: Throttling floating HTML nameplates to 18-24Hz while WebGL renders at 60Hz causes visible caption/nameplate jitter. Keep `overlayActiveHz = 60` with sub-pixel `translate3d(x.toFixed(1)px, y.toFixed(1)px, 0)`.
3. **Never add fragment `discard` to building cutaway shaders**: Breaks Early-Z on Chrome ANGLE/Metal. Keep CPU per-instance vertical cutaway in `ToronnoWorld.setCameraSightline()`.
4. **Keep `RedLiquidShader.ts` fast path (`uQuality < 0.5`) intact**: `tests/firefoxAndElectronCompat.test.ts` asserts `if (uQuality < 0.5)` exists and uses zero `pow()`. Default browser profiles (`chromium`, `firefox`, `webkit`) cap `liquidShaderQualityCap: 0` so ground fill stays at 3 texture fetches without per-pixel normal maps.
5. **Retina MSAA**: `GameSceneController` disables WebGL MSAA when `devicePixelRatio >= 1.9` to avoid 4x MSAA full-screen resolve passes on Retina ANGLE/Metal.
6. **Lazy GLB streaming**: `ToronnoWorld.ts` throttles `outerDistrictGlbNodes` attachment to at most 2 GLBs per cull tick to prevent walk-in texture-decode hitches.
7. **Title Screen GPU pause**: `GameSceneController.animate()` returns early while `phase === 'title'` so the opaque animated Title Screen gives 100% CPU/GPU to the concurrency-4 preloader.

## 4. Bug-Hunting Checklist for Follow-Up Agents

When asked to run a bug-finding or QA pass, inspect these areas in order:

### A. Static & Automated Checks
1. Run `npx tsc --noEmit && npm run build && npx vitest run && node electron/verify-electron-bundle.mjs`.
2. Scan `src/` for any accidental `console.log`, broken `file://` or root-anchored `/...` asset paths missing `resolveAssetUrl()`, or literal `"Toronto"` outside `secretQuests.ts` / code comments.
3. Verify every `ModelSlotId` in `src/scene/ModelRegistry.ts` points to an existing `.glb` under `public/models/`.

### B. Startup, Title & Intro Sequence
1. Title screen is 100% opaque (no city visible behind it), displays animated background + live preload bar (`0% -> 100%`), and starts `title_nocturne` audio on interaction.
2. Clicking **Start** fades out title music, holds the opening caption on solid black (~3.4s) with all HUD hidden, then smoothly fades out the black curtain into the high aerial Citadel zoom and swells street guitar.
3. HUD and world labels appear cleanly once the zoom finishes.

### C. Spatial & Visual Audit
1. Walk along Harbourfront (`z = 90..130`), Queen West, Spadina, Citadel plaza, Queen's Pentacle Park, and Distillery District: confirm zero buildings intersect the Gardiner (`z = 106.5`), Union Rail (`z = 112`), or streetcar paths.
2. Verify all 44 `ALLEY_MARGINALIA` chalk decals sit outside colliders and are clearly visible on the dark blood-red cobblestones.
3. Verify building sightline transparency works when Dillon walks behind both instanced blocks and hero/GLB houses.
4. Check `queen_west` (`building_extra_15.glb`) and all `building_extra_25..32.glb` for dark gothic masonry (no bright white walls or alpha-sorting holes).

### D. UI, Accessibility & Edge-Case Flows
1. **Settings**: Toggle **Remove chicken references** ON and OFF; confirm HUD pills, pickup notices, toasts, bookstores, errands, Disbar `#chickens -> #tofu`, and world labels update cleanly while all click actions (`buy-item`, `sell-chicken`, etc.) still function.
2. **Phone Hint System**: Open `Phone -> 📞 Phone`; call **Professor Mark S. Com-Pleted** (confirm gibberish audio plays and hint matches current Major Arcana step + distance/direction); click **The Immaculate Lady ❤️** repeatedly (confirm no call connects and excuses cycle cleanly).
3. **Browser Engine Profile buttons**: Confirm all 5 buttons (`Auto`, `Chrome`, `Firefox`, `Safari`, `Electron`) fit cleanly inside Settings with zero text clipping or overflow.
4. **Minimap**: Confirm radar displays north (`N`) and markers without the word `"MAP"`.
5. **Save / Load & Resets**: Test saving to a slot, reloading, toggling settings, and starting a new game to ensure timers (`introBlackHoldTimer`, `introWelcomeFallbackTimer`, Thelema live timer) never leak across resets.

## 5. File Ownership Quick Map

| Subsystem | Primary Files |
|---|---|
| Core state & save schema | `src/types/game.ts`, `src/engine/gameState.ts` |
| Scene loop, camera, culling, input | `src/scene/GameSceneController.ts`, `src/scene/BrowserEngineProfile.ts` |
| Exterior world, transit, chalks, sigils | `src/scene/ToronnoWorld.ts`, `src/scene/CrowleyFloorSigils.ts`, `src/scene/RedLiquidShader.ts` |
| Interiors | `src/scene/InteriorScene.ts` |
| Characters, critters, crows | `src/scene/Characters.ts` |
| GLB loading & optimization | `src/scene/ModelRegistry.ts`, `src/scene/MeshBatcher.ts`, `src/scene/PbrMaterials.ts` |
| UI, modals, settings, debug | `src/ui/GameUI.ts`, `src/ui/PhoneAppsRenderer.ts`, `src/ui/tarotRenderer.ts`, `src/styles.css` |
| Audio & SFX | `src/audio/SoundEngine.ts`, `src/audio/GuitarSampleDeck.ts`, `src/audio/EerieSfxBank.ts` |
| Tofu filter & URLs | `src/utils/tofuFilter.ts`, `src/utils/assetUrl.ts` |
| Electron packaging | `electron/main.cjs`, `electron/preload.cjs`, `electron-builder.yml`, `electron/verify-electron-bundle.mjs` |
