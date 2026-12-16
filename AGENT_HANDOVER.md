# Agent Handover & Bug-Checking Runbook

This handover document is structured for automated coding and QA agents inspecting, debugging, or extending **Toronno Trumping**. Follow the invariants, verification commands, and targeted bug-checklists below before making edits.

## Build 254

Daniel authorized publishing through Build 254. Get fresh approval before the next release. Pushing main starts GitHub Pages.

- Keep Phelan optional. His twenty readings use existing cards XXI through II. Visitors can resume a reading, revisit a finished one, or skip the kennel and finish every quest. The Magus and the Fool also come up in the Priestess and Adjustment readings.
- Keep the existing save schema. The optional entries in `patchFlags` include visit timing, referral, and per-card `phelanPage_` and `phelanRead_` keys. Preserve turn order when extending a reading. The existing gift book counts as a prior meeting. Leave the main quest selected while following a visit waypoint.
- The first invitation requires four minutes and either a collected card or 24 steps. Subsequent reminders wait twelve minutes, or at least two minutes for a new card. A return visit can introduce GreenParsley. Avoid naming Phelan in unsolicited Disbar asides before the invitation or meeting.
- Coalbucket mocks the symbols and helps Dillon. His directions and the quest log share one live checklist. Preserve each message title and both replies. Keep the final interruption marker on Dillon’s cut-off speeches, which the dialogue tests check.
- Read [the source notes and counts](docs/phelan-readings.md) before revising the dialogue. Run `node scripts/count-lore.mjs` after the production build.
- The local release check passed 511 tests and 20 Electron bundle checks. Firefox and Chrome each loaded 20 archived fixtures, checked the backup and named slot, showed all 20 readings and completed the walkthrough. Builds 253 and 254 add fixtures. Keep them immutable.

## Build 252 · GitHub Pages release

Daniel authorized this release. Future deployments require fresh approval. The production build passed locally with 502 tests and all 20 Electron checks. Build 252 adds a synthetic fixture without changing the save schema or old fixtures.

- Special buildings include the moving lodge, Dillon’s storefront and the gallery. Keep the gallery out of map markers, lists, public clues, Debug and totals before all 22 Major Arcana. Passing the block still controls map discovery. The street plan alone does not grant discovery.
- Granola uses a single instanced batch. Only nearby bars animate. Walk over one to consume it once.
- For common interiors, compare all 20 homes and eight parlours with a fixed camera. Nighttime plank and parquet floors have separate tint adjustments. Keep the existing art and cinema lighting.
- Run shopInteractions, extendedUiFlows and sideQuestsAudit together to cover payments, conversation controls, counter replies and catalogue coverage. Run the full suite including archived saves before release.

- GreenParsley, Phelan and Coalbucket have optional interiors. Keep the two gift books outside progression checks. Art and sound attribution lives in public/kennel-credits.txt and public/textures/cave/credits.txt. Check all three storefronts and interiors, the entry cough, dog barks and studio sign rotation.
- Check the Tree gate for Uncle Al. Nollid, Uncle Al, Myhat and drones share exclusion rules in GameSceneController. Debug may bypass the waiting period but must respect an active encounter. Only a completed Nollid parody gets a game-aware thought. Keep scripted thoughts ahead of ambient chatter with 12 seconds of quiet after fading.
- Conversation pagination belongs to its modal. Completed insights use optional nextInsight_<npcId> entries in patchFlags with stable exchange IDs. A missing or retired ID starts at the first exchange. Disbar should focus one selected unread item without clearing the rest. Do not mark the entire inbox read on entry.
- See [Dillon’s sources](docs/dillon-reading.md) for all 30 published post mappings and the limits of the lore review. Preserve the existing hypnosis rotation IDs. Keep readingNotes in the same Vite chunk as dillonSelfBooks. A circular chunk can pass unit tests and fail before the title screen. Verify production output in both Firefox and Chrome, check the console, and run FULL WALKTHROUGH in a disposable profile.

- The real ending gives each of four lake captions nine seconds before the song. Keep “Maybe later…” outside the locked typewriter controls. The Debug warning also leaves all 78 cards unscattered until final confirmation. Options replay is exclusive to modern_toronto, starts at the tree and must never commit a second ending, move Dillon or overwrite the backup. Escape stops replay. Hold the original camera, sightlines and night materials until ClosingTour has rendered full white. Keep the vertical lift and descent over the avenue clear of the corner townhouse. Coalbucket’s smaller credit follows the three production entries. ClosingTour runs the subsequent camera path against FinaleScore’s Web Audio clock. Keep public/audio/endsong.mp3 out of ordinary playback. The exclusive song lasts about 210.106 s. Show one cast column from 15 s, then production and stack, and restore the world bus only at the end. Cancellation must dispose the score. The cast shares the NPC identity table, with explicit overrides in src/ui/endingCast.ts. Keep the final Crowley reveal last. Run tests/closingTour.test.ts and check the actual ending separately from the automated quest walkthrough.

## Release 251

The user approved production deployment through 251. Future pushes to main require fresh approval. Builds 248–251 preserve the save schema and existing fixture files.

- Use the shared modalClose SVG for every dialog header. Noble greetings use the native Other Topics disclosure next to Speak.
- TreeJewels builds sockets from the same coordinates as the ten orbs. Test the upper and lower edges as well as the centres. Keep the animated halos out of static matrix freezing.
- Nollid has 15 paired encounters and thoughts. Preserve their order and the existing nollidVisits counter. The ten new parodies draw on Liber AL I.2, 6, 10, 13, 34, 35 and II.24, 26, 28, 42.
- Seven room tints follow interior themes. The gallery keeps its fire. Granola uses one instanced batch of up to 14 temporary pickups. Each restores five points through the existing nourishment system. Do not assign persistent collectible IDs.
- Newspaper classifieds and rare shore postcards carry no quest state. The postcard cooldown is session-only. Book buttons display the actual payment method. Produce is eaten at checkout.
- Verify the Very High lens after a rendered frame. Settings menus throttle rendering, so two animation callbacks can occur before a draw. Run browser checks separately from Vitest on busy machines.

## Local build 248

Each launch starts on Very High with world reflections off. Very High uses High for both saved quality tiers and enables surface relief, bloom and depth of field together. Lower presets clear those three effects. Selecting Low also clears reflections. Preserve the existing local graphics keys and save tiers. Firefox and Chrome verified all four presets, slot loading, 224 NPCs and 84 walkthrough steps. Deployment remains on hold.

## Build 247

The user explicitly authorized publishing through build 247. Future deployments still require approval. Build 246 enlarged Nollid’s close icon. Build 247 reuses frozen city transforms, skips distant label lookups and passes null for missing decal maps. Moving a frozen object requires calling updateMatrix(). Keep actor re-entry and parent movement covered in sceneLifecycle.test.ts.

Local checks passed for 434 tests, 20 Electron bundle checks and both Firefox and Chrome walkthroughs (84 completed, live deck unchanged). Both browsers reported 224 NPCs and no overflow in the seven Debug panels. No save format changes.

## Local build 245

Keep deployment paused. Five Laycreek exchanges rotate independently under Disbar → Coalbucket → More topics. Eight occasional outdoor musings share the existing ambient thought cadence. Both cursors are session-only. Keep the two standard bickering choices and the quest hint queue independent. No new save keys.

## Local build 244

Keep deployment paused. Build 244 adds no save fields. Keep its synthetic fixture alongside all older versions.

- Debug → Events → Street encounters → Launch drone flyby. On foot outdoors, three quadcopters loop twice and climb over 5.2 seconds. They share a lazily loaded [Mint CC0 quadcopter](https://mint.gg/free-3d-models/quadcopter-drone), stay out of picking and use the SFX bus. The scheduler favors the shoreline and outskirts. Interrupt on modal, travel or interior entry. Check for a single musing on completion and none on interruption.
- Rotate the district roof geometry before scaling it to the footprint. A rotation after nonuniform instance scaling leaves corners exposed. Check pitched, hipped and mansard buildings on long narrow lots.
- Keep the 44px dialog controls, fixed Debug navigation and single scrolling body. Expand all seven Debug panels at narrow widths and verify filenames wrap.

## Local build 243

The release hold still applies. Never push to main or deploy without explicit permission. Keep the serialized saves compatible and all older fixtures immutable. Build 243 uses optional patchFlags for new progression, timestamps and dialogue counters. Preserve stable IDs, including the legacy force-spawn setting whose Debug control is retired. Never seed new rewards from old quest completions.

- FULL WALKTHROUGH starts a fresh memory-only GameStore. It teleports between objectives on the Debug map, uses ordinary game rules for ingredients, miracles, errands, rituals, six secret quests, lease and final confirmation. No card grants or requirement overrides. It does not exercise navigation, animations or every dialogue choice. Stop, close or reopen to discard it. Never pass the live store into the iterator. Keep all storage writes guarded, including backup, graphics and slot records. Run tests/fullWalkthrough.test.ts and the historic fixture suite on changes.
- Dialogue turns and side replies are transient. Test forward and backward navigation, archive replay, relationships, the mouse clue, 93 and Copium. Preserve the active quest, topic list and NPC stage. The live group conversation keeps its chat format.
- Check all Debug tabs for stale counters on every update. Recheck Nollid, Stephen, the six tycoon referrals to eight nobles, Coalbucket's Winning messages, news cadence, customer visits, phone relays, first-click book reading, hunger and timed coffee. Keep the shared phone cooldown and separate follow-up target. Use Toronno for player-facing city text except Crowley's original opening quote.
- Bloom, depth of field and surface relief are local preferences, initially off. Low quality clears them. The lens pass uses Three's display-target path to retain the original tone mapping on mixed lit and unlit materials. Recheck output on Three upgrades, including turning both passes off, resize, reflections and interior transitions. Compare Firefox first, then Chrome. Check the original street exposure and visible signs before increasing bloom.
- The bookshop uses CC0 Poly Haven tables from [Wooden Table 02](https://polyhaven.com/a/wooden_table_02) and [Round Wooden Table 01](https://polyhaven.com/a/round_wooden_table_01). Keep the cinema and produce lighting exceptions.

## Local build 242

Deployment remains paused. A full deck unlocks the pier. A missing shop lease can be signed there before the warning, including on an older save with no cash. Late rent caps at 56, 66, 72 and 78 cards are $25, $10, $5 and $1 respectively, waived at 78 with an empty wallet. Use the existing dillonStoreRented field. The lease persists independently of the ending.

Keep pendingScatter transient. The warning pages must be cancellable even during text reveal. Only the final confirmation calls confirmScatterArcanaIntoLakeAleister, which validates the lease and writes the safety backup before changing phase. Test both cancellation and backup recovery. The map pin control shares the filter grid dimensions.

## Local builds 240 and 241

Deployment remains paused. Builds 240 and 241 add synthetic fixtures without changing the save schema. Build 241 passed the production build, all 403 Vitest tests in 64 files and 20 Electron bundle checks. Electron binaries were unavailable. Headless Firefox and Chrome exercised WebGL startup, HUD layout, Drake voice routing, interior light map bindings and the white transition before the first ending caption. Review appearance, audio and physical routes manually before release.

- Keep the quest beacon and player arrow on the same resolved guidance target. Explicit quest changes clear temporary directions. A feud waypoint persists on approach until dialogue advances or the player switches tracking. Verify all seven exchanges and gathering expiry.
- Check the locked future shop, noble dialogue steps, delayed Zen thoughts, HUD history and clock rollover, Barnaby's feet, Royal York silhouette and dimmer eastern railway. The ending tour applies its environment swap under opaque white. Preserve the surprise in player-facing guides.
- RoomLightMap derives the three wall strips and floor from local fixture positions on entry, excluding cinema. Preserve UV1 in MeshBatcher and release the room-owned atlas and materials on exit. Only the supporting posts cast computed wall shadows. This is not a full scene bake. Eight sources took about 1.2 ms per warm bake in isolated browser tests.
- GameUI avoids redundant label writes. The 24-label benchmark measured DOM work only. Vite warmup and chunk grouping reduced the largest JS file from 832130 to 673519 bytes while total compressed JS grew about 0.3%. Recheck cold loads in both browsers when changing chunk boundaries.

## Release hold and compatibility contract from build 239

**Keep work local until Daniel explicitly authorizes deployment.** Pushing to `main` automatically starts GitHub Pages. Do not push, dispatch the workflow, or publish during the hold. Local builds and tests are safe. The existing production preview at `http://127.0.0.1:5186/` serves `dist` when running. Preserve any active development session on 5173.

### Permanent save rules

**Never ship a change that breaks an existing save.** Compatibility takes precedence over cleanup. This applies to every contributor and agent.

- Use the open/closed principle for every extension. Add optional fields to `SaveState` with defaults for absent data in `normalizeSaveState`. Preserve existing keys, types, settings, meaning, stable quest/card/building IDs and spawn keys. Never reuse an ID or reorder indexed spawns. Keep unknown fields on round trips. Machine graphics preferences remain in `toronno.graphics.v1`.
- Retain the primary `toronno_trumping_save_v1` key, backup and named slots. Never overwrite an original during migration. If additive changes cannot express a change, preserve a separate copy of the exact source payload before writing, migrate a copy by version, validate and test a second load. A rotating backup alone cannot preserve history. Test the original data and failure recovery. This release adds no save fields or migration.
- Increment `BUILD_NUMBER` in `src/buildInfo.ts` before making a new release. Run `npm run build` with npm lifecycle scripts enabled. Its `postbuild` calls `npm run archive:save` via the installed vite-node. This runs the actual serializer with isolated in-memory storage and synthetic progress. No browser data is read. Raw `vite build` bypasses this step.
- Commit the generated `tests/fixtures/saves/build-N.json` with the release. Never edit, regenerate or delete an old sample. Rebuilding an existing number keeps its first sample. If a serializer changes after a sample has been captured, assign a new build number. The archive is regression data, separate from player backups. See `tests/fixtures/saves/README.md`.
- `tests/historicalSaves.ts` discovers build fixtures. `saveCompatibility.test.ts` checks primary and named-slot round trips. `dialogFlow.test.ts` continues unfinished two-card samples through actual rituals, errands and both ending dialogs, with mocked audiovisual tours, then reloads. Completed samples such as 217 retain their ending. Preserve the two-card starting scenario for automatic samples. Cover other scenarios in separate migration tests. `finishability.test.ts` covers a fresh game. These tests exercise game logic and the DOM. Check real walking routes separately.
- The Pages workflow now runs the suite and Electron checks before upload and rejects a missing tracked release sample. Run these checks locally even while publishing is paused.

### Last local verification for build 239

TypeScript and the production build passed. Vitest passed 393 tests in 64 files. All 20 Electron bundle checks passed. The local preview matched the compiled HTML, UI and scene bundles. The geometry checks covered 360 collider boxes, 69 entrance targets and all six lodge sites. Builds 121, 122, 125 and 239 passed the ending playthroughs. Build 217 passed its post-ending round trip. No release was pushed or deployed.

Vite still reports large chunks. JSDOM can log unsupported canvas calls during headless scene construction. No GPU frame-rate measurements, browser visual review or native Electron launch were performed. Electron binaries are absent. Review the lodge, gallery, floor shading and plinth visually when hardware testing is available.

### Technical changes and regression checks

1. **Districts and rooms.** `DistrictStream.ts` prioritizes houses, shops and outer lots together by distance. Initial warmup uses 72 m then 96 m near the player. Runtime builds at most two per streaming tick with a 15 m load margin. Keep door anchors and collision footprints available before meshes load. Interior construction stays on entry. `prepareRoomArt` requests only the chosen room’s assigned art during the door fade. The six-texture museum cache evicts the least recently used entry. Gallery photos belong to the room.
2. **Spatial queries.** Use `queryCollidersNear` for local movement and walk planning. Its result is a borrowed array, invalidated on the next query. Reindex any changed collider. `StreetPicking.ts` indexes stationary interaction anchors in 32 m cells. It checks visibility at query time and retains invisible hit proxies. Keep moving entities on the live path. Rebuild the index if static anchors change.
3. **Walkable surfaces.** `WalkSurface.ts` owns the plinth slope, boardwalk and pier elevations for Dillon, keepers, wanderers and pedestrians. Keep it aligned with the actual meshes. Load older positions inside moved landmarks at a clear edge. The original serialized position stays intact until normal play updates it.
4. **Buildings.** `districtStreaming.test.ts` checks every collider pair and 0.42 m door clearance before and after full streaming. `performanceOptimization.test.ts` flood-fills from spawn. `civicAudit.test.ts` checks rendered lodge bounds at all six locations, O.T.O. clearance and the Silent Busker. City Hall belongs west of Bay, Old City Hall near Queen and Bay, the temporary lodge toward Yonge. Keep the special landmarks. Use the meetup data as the authoritative lodge position.
5. **Interior rendering.** `SurfaceLight.ts` uses furniture footprints to bake soft occlusion into floor vertex colors once per visit. Overlapping footprints use the strongest contribution. Cinema lighting is preserved. Pilasters and sconce supports each use a single instanced mesh in non-parlour rooms. Do not merge instance buffers into static geometry. Preserve clickable picture groups and the aspect-preserving gallery crops.
6. **Resource ownership.** Dispose room-local textures, materials, geometry and instance buffers once. Protect shared actor and PBR caches. Retire pending model loads on exit. `roomResources.test.ts` counts disposal events over eight visits and checks art eviction. `sceneLifecycle.test.ts` covers late attachments. For GPU verification, alternate the gallery and parlours repeatedly on hardware, allow loads to settle and compare `renderer.info.memory` at the same viewpoint after warmup. Look for sustained growth. Headless checks cannot measure driver memory or frame rate.
7. **Module boundaries.** Keep picking, surface math and district scheduling independent of `GameSceneController`. `PaintingMusings.ts` owns per-picture session rotation. `GameUI` displays the result. Add future features in small focused modules and keep these controllers responsible for orchestration.

## 1. Environment & Commands

- **Workspace root**: `/Users/daniel/Documents/ToronnoTrumping`
- **Git**: Initialized and tracked at workspace root (`git status` / `git diff` available for clean rollback and review). Commit logical bug-fix batches cleanly; never commit `node_modules/`, `dist/`, `electron-dist/`, or raw `MODELS/`.
- **Node/npm PATH on macOS**: Prefix shell calls with `export PATH="/opt/homebrew/bin:$PATH" &&` if `node`/`npm` is not on the default shell PATH.
- **Dev server**: `npm run dev -- --port 5173 --host 127.0.0.1` (do not break browser debugging).
- **Mandatory verification pipeline**:
  ```bash
  npx tsc --noEmit && npm run build && npx vitest run --maxWorkers=3 && node electron/verify-electron-bundle.mjs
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
   - Union Rail train, elevated deck and tracks share `z = 106.5`. The promenade clearance is at 112. See `TORONTO_TRANSIT_CORRIDORS`.
   - `510 Spadina` streetcar is bounded `z = -64..82`.
   - Procedural city blocks stop at `z <= 88` so Harbourfront, Gardiner, Union Rail, and boardwalk piers remain unobstructed.
4. **No overlaps**: Every collectible, chalk decal (`ALLEY_MARGINALIA`), payphone, signpost, NPC, and building placement must avoid clipping buildings, trees, or bridges.
5. **Dark Gothic aesthetic**: Building GLB wall materials must be `alphaMode = "OPAQUE"`, `doubleSided = true`, grounded at `minY = 0`, with dark stone/brick diffuse (no bright white/cream emissive plaster). Warm glow belongs strictly on windows/lanterns.
6. **Camera**: Mouse drag camera rotation is intentionally disabled. Idle 20s or `T` key triggers orbital vista; any click or `T` snaps back quickly.

## 3. Performance Budgets & Pitfalls

### Hard Automated Gates (`tests/performanceOptimization.test.ts`)
- `worldRegularMeshes <= 520` (build 239 measured 252)
- `estimatedDrawCalls <= 1050` (build 239 estimated 787 before runtime culling)
- `uniqueGeometries <= 700` (build 239 measured 311)
- `uniqueMaterials <= 320` (build 239 measured 223)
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
1. Run `npx tsc --noEmit && npm run build && npx vitest run --maxWorkers=3 && node electron/verify-electron-bundle.mjs`.
2. Scan `src/` for any accidental `console.log`, broken `file://` or root-anchored `/...` asset paths missing `resolveAssetUrl()`, or literal `"Toronto"` outside `secretQuests.ts` / code comments.
3. Verify every `ModelSlotId` in `src/scene/ModelRegistry.ts` points to an existing `.glb` under `public/models/`.

### B. Startup, Title & Intro Sequence
1. Title screen is 100% opaque (no city visible behind it), displays animated background + live preload bar (`0% -> 100%`), and starts `title_nocturne` audio on interaction.
2. Clicking **Start** fades out title music, holds the opening caption on solid black (~3.4s) with all HUD hidden, then smoothly fades out the black curtain into the high aerial Citadel zoom and swells street guitar.
3. HUD and world labels appear cleanly once the zoom finishes.

### C. Spatial & Visual Audit
1. Walk along Harbourfront (`z = 90..130`), Queen West, Spadina, Citadel plaza, Queen's Pentacle Park, and Distillery District: confirm zero buildings intersect the Gardiner (`z = 106.5`), promenade (`z = 112`), or streetcar paths.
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
