import { gatheringThought } from './data/gatheringNights';
import './styles.css';
import { GameStore } from './engine/gameState';
import { SoundEngine } from './audio/SoundEngine';
import { GameSceneController, type SceneCallbacks } from './scene/GameSceneController';
import { Fallback2DSceneController } from './scene/Fallback2DScene';
import { ESSENTIAL_PRELOAD_SLOTS, preloadEssentialModels } from './scene/ModelRegistry';
import { GameUI } from './ui/GameUI';

// Mark module boot so the index.html cache-bust watchdog knows the fresh bundle loaded cleanly.
(window as unknown as { __toronnoAppBooted?: boolean }).__toronnoAppBooted = true;

function updatePreloader(pct: number, statusText: string): void {
  const bar = document.getElementById('preloader-bar');
  const status = document.getElementById('preloader-status');
  if (bar) bar.style.width = `${Math.max(5, Math.min(100, Math.round(pct)))}%`;
  if (status) status.textContent = statusText;
}

function dismissPreloader(): void {
  const overlay = document.getElementById('preloader-overlay');
  if (!overlay) return;
  updatePreloader(100, 'Loading…');
  overlay.classList.add('done');
  window.setTimeout(() => {
    overlay.remove();
  }, 550);
}

function showFatalError(err: unknown): void {
  document.getElementById('preloader-overlay')?.remove();
  const uiRoot = document.getElementById('ui-root') || document.body;
  const msg = err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err);
  uiRoot.innerHTML = `
    <div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#120c18;color:#f5e6cc;padding:24px;font-family:Georgia,serif;z-index:9999">
      <div style="max-width:640px;border:1px solid #e8bd68;border-radius:8px;padding:20px;background:#1a1324">
        <h2 style="margin-top:0;color:#e8bd68">Toronno Trumping — Startup Diagnostic</h2>
        <pre style="white-space:pre-wrap;font-size:12px;color:#ffb4a8">${msg.replace(/</g, '&lt;')}</pre>
      </div>
    </div>
  `;
}

function bootstrap(): void {
  try {
    const canvasContainer = document.getElementById('canvas-container');
    const uiRoot = document.getElementById('ui-root');
    if (!canvasContainer || !uiRoot) {
      throw new Error('Missing #canvas-container or #ui-root in index.html');
    }

    updatePreloader(20, 'Loading…');
    const store = new GameStore();
    store.startHighGraphics();
    const sound = new SoundEngine();
    sound.setVolumes(
      store.state.settings.musicVolume,
      store.state.settings.sfxVolume,
      store.state.settings.muted
    );

    let ui: GameUI | null = null;
    const callbacks: SceneCallbacks = {
      onInteractNpc(npcId) {
        ui?.openNpc(npcId);
      },
      onInteractWanderer(wandererId) {
        ui?.openWanderer(wandererId);
      },
      onInteractCinemaDirector(directorId, cinemaId, reelId) {
        ui?.openCinemaDirector(directorId, cinemaId, reelId);
      },
      onInteractImmaculateLady() {
        ui?.openImmaculateLadyBench();
      },
      onInteractCritter(kind, index) {
        ui?.triggerCritterEasterEgg(kind, index);
      },
      onInteractGull(musing) {
        ui?.showInnerThought(musing);
      },
      onInteractCrow(nearestCatHint) {
        ui?.triggerCrowEasterEgg(nearestCatHint);
      },
      onInteractSecretEntity(entityId) {
        ui?.openSecretEntity(entityId);
      },
      onInteractQuestMouse(ratIdx) {
        ui?.openQuestMouse(ratIdx);
      },
      onVisit(station) { ui?.openVisit(station); },
      onHemp(browse) { ui?.openHemp(browse); },
      onHempEntry() { ui?.showInnerThought('Cough, cough! I can see the air. I should rather like to see the door.'); },
      onInteractAltar(buildingId) {
        ui?.openAltar(buildingId);
      },
      onInteractBookstore(bookstoreId, initialTab) {
        ui?.openBookstore(bookstoreId, initialTab);
      },
      onInteractProduce(produceId, initialTab, forceTomato) {
        ui?.openProduceShop(produceId, initialTab, forceTomato);
      },
      onInteractSignpost(streetLabel) {
        ui?.openSignpost(streetLabel);
      },
      onInteractThelema() {
        ui?.openThelemaGathering();
      },
      onBookshelf() { ui?.openBookshelf(); },
      onNollid(ghost) { ui?.openNollid(ghost); },
      onReadPaper() { ui?.openPaper(); },
      onInteractPayphone(spotId) {
        ui?.openPayphone(spotId);
      },
      onInteractMarginalia(marginaliaId) {
        ui?.openMarginalia(marginaliaId);
      },
      onPainting(index) {
        ui?.reflectOnPainting(index);
      },
      onPortrait(index) {
        ui?.reflectOnPortrait(index);
      },
      onInteractSelfBook(bookId) {
        ui?.collectAndCelebrateSelfBook(bookId);
      },
      onInteractDillonBookstore() {
        ui?.openDillonBookstoreWindow();
      },
      onStreetcarRideChange(routeLabel) {
        ui?.setRidingStreetcar(routeLabel);
      },
      onStreetcarOverheard(routeLabel, line) {
        ui?.notifyStreetcarOverheard(routeLabel, line);
      },
      onWeatherChanged(mode) {
        ui?.notifyWeatherChange(mode);
      },
      onSpaceZoomComplete() {
        ui?.dismissIntroWelcome();
      },
      onTreeOrbitChange(active) {
        ui?.setTreeOrbitActive(active);
      },
      onSixxerCinematicChange(active) {
        ui?.setSixxerCinematicActive(active);
      },
      onWaypointReached() {
        if (ui && !ui.isBlockingWorldClicks()) ui.render();
      },
      onWhiteout(opacity) {
        ui?.setEndingWhiteout(opacity);
      },
      onCinematicTourChange(mode) {
        ui?.setCinematicTourMode(mode);
      },
      onInteractLakeScatter() {
        ui?.openLakeScatterConfirmation();
      },
      onBookstoreSigh(bookstore) {
        ui?.triggerBookstoreSigh(bookstore);
      },
      onTramBump(tramName) {
        ui?.triggerTramBump(tramName);
      },
      onDroneThought(text) { ui?.showInnerThought(text); },
      onAmbientThought() {
        ui?.triggerAmbientThought();
      },
      onThelemaGatheringSpawned(spotName, x, z) {
        ui?.notifyThelemaGathering(spotName, x, z);
      },
      onEnterBuilding(id) {
        if (id === 'dillon_bookstore') ui?.visitOwnShop();
        else ui?.render();
      },
      onCitadelSealed() {
        ui?.openCitadelSealedNotice();
      },
      onGatheringExit(){
        const thought=gatheringThought(store.state.gatheringVisits);
        if(thought) ui?.showInnerThought(thought);
      },
      onExitBuilding() {
        ui?.render();
      },
      onNearbyPrompt(prompt) {
        ui?.setNearbyPrompt(prompt);
      },
      onOverlayTick(labels, px, pz) {
        ui?.updateOverlay(labels, px, pz);
      },
      isUiBlockingWorld() {
        return ui ? ui.isBlockingWorldClicks() : false;
      },
      isFullScreenMenuOpen() {
        return ui ? ui.isFullScreenMenuOpen() : false;
      }
    };

    let scene: GameSceneController;
    try {
      scene = new GameSceneController(canvasContainer, store, sound, callbacks);
    } catch (webglErr) {
      console.warn('WebGL unavailable, activating 2D Toronno canvas fallback:', webglErr);
      scene = new Fallback2DSceneController(
        canvasContainer,
        store,
        sound,
        callbacks
      ) as unknown as GameSceneController;
    }

    ui = new GameUI(uiRoot, store, scene, sound);
    // Engage preload Start gate immediately before streaming essential assets
    ui.setPreloadProgress(0, ESSENTIAL_PRELOAD_SLOTS.length, false);
    // Dismiss bare HTML boot curtain immediately so the player enters the animated Title Screen
    // with live preload progress while essential assets stream cleanly in a concurrency-6 pool!
    dismissPreloader();

    void preloadEssentialModels((loaded, total) => {
      ui?.setPreloadProgress(loaded, total, loaded >= total);
    }, 34000).then(({ loaded, total }) => {
      ui?.setPreloadProgress(loaded, total, true);
      scene.warmupStartingArea?.();
    });

    (
      window as unknown as {
        __TORONNO__: { store: GameStore; scene: GameSceneController; sound: SoundEngine; ui: GameUI };
      }
    ).__TORONNO__ = {
      store,
      scene,
      sound,
      ui
    };
  } catch (err) {
    showFatalError(err);
  }
}

window.addEventListener('error', (e) => {
  if (!document.querySelector('#ui-root > *')) {
    showFatalError(e.error || e.message);
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
