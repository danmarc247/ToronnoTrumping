import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  test: {
    testTimeout: 20000
  },
  esbuild: {
    legalComments: 'none',
    drop: ['debugger']
  },
  build: {
    target: 'es2022',
    reportCompressedSize: false,
    sourcemap: false,
    cssMinify: 'esbuild',
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('/src/audio/')) return 'audio';
          // Cache large, infrequently edited artwork and dialogue independently.
          if (/\/src\/ui\/(tarotRenderer|PhoneAppsRenderer|ThelemapediaOverlay)\.ts$/.test(id)) return 'readers';
          if (/\/src\/scene\/(CrowleyFloorSigils|ArcaneTextures|OrbitalLakeAleister|LakeWaves)\.ts$/.test(id)) return 'artwork';
          if (id.endsWith('/src/data/noblesNpcs.ts') || id.endsWith('/src/data/billionairesNpcs.ts')) return 'lore-audiences';
          if (id.includes('/src/ui/')) return 'ui';
          if (id.includes('/src/scene/')) return 'scene';
          if (id.includes('/src/data/minorArcana')) return 'lore-minor';
          if (id.includes('/src/data/majorArcana') || id.includes('/src/data/coalbucket')) return 'lore-major';
          if (id.includes('/src/data/crowleySalonNpcs')) return 'lore-world';
          if (id.includes('/src/data/crowley')) return 'lore-crowley';
          if (id.includes('/src/data/dillonDialogues') || id.includes('/src/data/thelema') || id.includes('/src/data/disbar')) return 'lore-dialogues';
          if (
            id.includes('/src/data/extraWanderers') ||
            id.includes('/src/data/indoorResidents') ||
            id.includes('/src/data/streetVignettes') ||
            id.includes('/src/data/famousNpcsExpanded') ||
            id.includes('/src/data/npcs')
          ) return 'lore-npcs';
          if (
            id.includes('/src/data/yAppBarks') ||
            id.includes('/src/data/rabbitAppBans') ||
            id.includes('/src/data/finstergram') ||
            id.includes('/src/data/daytimeMundaneDialogues') ||
            id.includes('/src/data/dillonHypnotismMusings') ||
            id.includes('/src/data/dillonIsCrowleyHints') ||
            id.includes('/src/data/dialogAndFindingsVariants') ||
            id.includes('/src/data/nonFishermanDialog')
          ) return 'lore-social';
          if (
            id.includes('/src/data/shopsAndEvents') ||
            id.includes('/src/data/bookstoreExpanded') ||
            id.includes('/src/data/lexiconBooks') ||
            id.includes('/src/data/dillonSelfBooks') ||
            id.includes('/src/data/readingNotes') ||
            id.includes('/src/data/phelan') ||
            id.includes('/src/data/economyPricing') ||
            id.includes('/src/data/secretQuests') ||
            id.includes('/src/data/modestMouseQuest') ||
            id.includes('/src/data/collectibles') ||
            id.includes('/src/data/egyptianMythology') ||
            id.includes('/src/data/unifiedSystem') ||
            id.includes('/src/data/qabalah') ||
            id.includes('/src/data/immaculateLady')
          ) return 'lore-esoteric';
          if (id.includes('/src/data/')) return 'lore-world';
        }
      }
    }
  },
  server: {
    warmup: {
      clientFiles: ['./src/main.ts', './src/ui/GameUI.ts', './src/scene/GameSceneController.ts', './src/scene/ToronnoWorld.ts']
    },
    port: 5173,
    strictPort: false
  }
});
