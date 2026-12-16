# Toronno Trumping

A nocturnal gothic 3D WebGL action-adventure built with Three.js, TypeScript, and Vite. Play as Dillon the Acolyte wandering blood-slick cobblestones beside Lake Aleister, binding the 22 Major Arcana in ascending Qabalistic order (`XXI -> 0`), collecting 56 Minor Arcana, browsing midnight bookstores, debating Coalbucket on Disbar, and exploring a punned mystical downtown Toronno.

## Save compatibility

**Never break an existing save.** Extend saves with optional fields and defaults. Preserve old keys, types, settings, meanings, content IDs, indexed spawns and unknown data. If a migration is unavoidable, archive the untouched original first, migrate a copy by version and verify repeated loads, named slots and recovery. Keep every historical fixture immutable. Follow the [save compatibility runbook](AGENT_HANDOVER.md#permanent-save-rules) before editing or releasing.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in Chrome, Firefox, or Safari.

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite HMR development server for browser debugging |
| `npm run build` | Run TypeScript typecheck (`tsc --noEmit`) and build `dist/` |
| `npm run preview` | Preview the production `dist/` bundle locally |
| `npm test` | Run the full Vitest regression suite (`vitest run`) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run electron:verify` | Verify offline `dist/` assets, security config, and Electron metadata |
| `npm run electron:dev` | Launch the Electron desktop wrapper (requires `electron` installed) |
| `npm run electron:pack:mac` | Build macOS `.dmg`/`.zip` (requires `electron` + `electron-builder`) |
| `npm run electron:pack:win` | Build Windows NSIS/portable `.exe` (requires `electron` + `electron-builder`) |

## Controls & Core Features

- **Click / Hold-Click**: Diablo-style click-to-move and object interaction on streets and interiors.
- **T key (or 20s idle)**: Enter high-altitude orbital vista camera; press `T` or click to return.
- **Phone (`📱`)**:
  - **Phone (`📞`)**: Two contacts only: **Professor Mark S. Com-Pleted** (gives clear next-step hints with synthesized academic gibberish audio) and **The Immaculate Lady ❤️** (Dillon hesitates with rotating excuses).
  - **Disbar (`💬`)**: Live simulated typing chat with `@coalbucket`, lore debates, and city channels.
  - **Rabbit, FinsterGram, Y, 3-Card Pull, GeoMancer, AstralUber, MesmerMeter, SweatShift, Liber Notes, Thelemapedia**.
- **Grimoire (`🃏`)**: Progressive Tarot deck & Liber 777 Tree of Qabalah viewer.
- **Settings (`⚙️`)**: Audio levels, Low Performance Mode, Texture/Detail tiers, Three.js Browser Engine Profile (`Auto`, `Chrome`, `Firefox`, `Safari`, `Electron`), and **Remove chicken references** (replaces chicken/poultry references with tofu across all UI text).
- **Debug (`🛠️ DEBUG`)**: Live performance stats, audio/media player, quest & secret-quest jump tools, dialog viewer, weather controls, and ending triggers.

## Architecture Overview

```text
src/
├── main.ts                    # Bootstrap, preloader stream, WebGL / 2D fallback wiring
├── styles.css                 # Full UI theme, title screen animations, modals, HUD
├── types/game.ts              # Core SaveState, TarotCard, BuildingSpec, NPC interfaces
├── engine/gameState.ts        # Authoritative GameStore, persistence, progression rules
├── utils/
│   ├── assetUrl.ts            # Relative URL resolver (Vite dev, preview, Electron file://)
│   └── tofuFilter.ts          # Tag-safe HTML/text filter for "Remove chicken references"
├── audio/
│   ├── SoundEngine.ts         # Web Audio mixer, calm guitar deck, gothic SFX, gibberish
│   ├── GuitarSampleDeck.ts    # CC0 acoustic guitar stems
│   └── EerieSfxBank.ts        # 52 license-free gothic & crow SFX cues
├── scene/
│   ├── GameSceneController.ts # Three.js loop, camera, culling, raycasting, occluder fades
│   ├── ToronnoWorld.ts        # Procedural + GLB downtown Toronno, landmarks, transit, sigils
│   ├── InteriorScene.ts       # Enterable building interiors & altars
│   ├── Characters.ts          # Dillon, NPCs, wanderers, lazy cats, scurrying mice, crows
│   ├── ModelRegistry.ts       # GLB caching, simplification, Lambert conversion, submesh batching
│   ├── RedLiquidShader.ts     # Custom cobblestone, flagstone sidewalk, curb & blood shader
│   ├── CrowleyFloorSigils.ts  # 12 authentic Crowley / Hermetic floor line-art textures
│   ├── PbrMaterials.ts        # Shared CC0 PBR material loader & procedural fallbacks
│   ├── BrowserEngineProfile.ts# Per-engine (Chrome/Firefox/Safari/Electron) perf profiles
│   └── MeshBatcher.ts         # Static geometry batching & matrix freezing helpers
├── ui/
│   ├── GameUI.ts              # HUD, modals, title screen, intro sequence, Debug console
│   ├── PhoneAppsRenderer.ts   # Phone dialer/hints and secondary smartphone apps
│   └── tarotRenderer.ts       # SVG Tarot plates and Tree of Life Qabalah diagram
└── data/                      # World map, 78 Tarot cards, NPCs, secret quests, economy, lore

electron/                      # Optional parallel desktop wrapper (macOS & Windows)
public/                        # 125 GLB models, 21 JPEG textures, 183 MP3 audio/SFX files
tests/                         # 18 Vitest suites (170+ automated checks)
```

## Verification & Quality Gates

Before shipping changes, run:

```bash
npx tsc --noEmit
npm run build
npx vitest run
node electron/verify-electron-bundle.mjs
```

See [AGENT_HANDOVER.md](./AGENT_HANDOVER.md) for detailed invariants, performance budgets, and bug-checking playbooks for automated agents.
