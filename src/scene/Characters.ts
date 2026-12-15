import { makeActor, type GothicActor } from './GothicActor';
import * as THREE from 'three';
import type { CollectibleItem, NpcSpec } from '../types/game';
import type { ExtraWanderer } from '../data/extraWanderers';
import { tryAttachGlbModel } from './ModelRegistry';
import { batchStaticSubtreeByMaterial } from './MeshBatcher';
import { createBillionaireTreasurePile } from './BillionaireProps';
import { getBillionaireById, isBillionaireId } from '../data/billionairesNpcs';
import { MODEST_MOUSE_RAT_IDX, getQuestNamedMouseByRatIdx } from '../data/modestMouseQuest';

export interface PlayerAvatar {
  group: THREE.Group;
  actor: GothicActor;
  lanternLight: THREE.PointLight;
  lanternFlame: THREE.Mesh;
  haloSprite: THREE.Sprite;

  setDaytimeMode: (daytime: boolean) => void;
  update: (dt: number, isMoving: boolean, time: number, talk?: number) => void;
}

// ===== SHARED GEOMETRY & MATERIAL POOLS (Slashes GPU VAO/VBO & shader program overhead!) =====
function createSoftShadowTexture(): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 31);
  g.addColorStop(0, 'rgba(5, 2, 10, 0.52)');
  g.addColorStop(0.55, 'rgba(5, 2, 10, 0.22)');
  g.addColorStop(1, 'rgba(5, 2, 10, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
const sharedShadowTex = createSoftShadowTexture();
const sharedShadowGeo = new THREE.PlaneGeometry(1.38, 1.38);
const sharedShadowMat = new THREE.MeshBasicMaterial({
  map: sharedShadowTex ?? undefined,
  color: 0x050208,
  transparent: true,
  opacity: sharedShadowTex ? 0.85 : 0.28,
  depthWrite: false
});

// Skip GPU rendering for invisible raycast-only hit spheres while keeping Mesh.raycast() 100% intact!
// Eliminates 50-70+ wasted transparent draw calls per frame across cats, mice, crows, and gulls.
const sharedInvisibleHitMat = new THREE.MeshBasicMaterial({
  visible: false
});

// Shared NPC geometries
const sharedNpcRobeGeo = new THREE.ConeGeometry(0.64, 1.65, 10);
const sharedNpcTorsoGeo = new THREE.CylinderGeometry(0.31, 0.42, 0.72, 10);
const sharedNpcSashGeo = new THREE.TorusGeometry(0.36, 0.055, 5, 12);
const sharedNpcShoulderGeo = new THREE.CylinderGeometry(0.36, 0.54, 0.34, 10);
const sharedNpcArmGeo = new THREE.CylinderGeometry(0.095, 0.13, 0.65, 7);
const sharedNpcStaffGeo = new THREE.CylinderGeometry(0.035, 0.04, 2.25, 6);
const sharedNpcHeadGeo = new THREE.SphereGeometry(0.28, 9, 7);
const sharedNpcSkinMat = new THREE.MeshLambertMaterial({ color: 0xd9c2a6 });
// Zero-vertex geometry for invisible compatibility beacon stub (overhead floating diamonds removed!)
const sharedEmptyBeaconGeo = new THREE.BufferGeometry();

// Shared Wanderer geometries & discipline materials
const sharedWandererRobeGeo = new THREE.ConeGeometry(0.58, 1.9, 8);
const sharedWandererShoulderGeo = new THREE.CylinderGeometry(0.32, 0.46, 0.28, 8);
const sharedWandererHeadGeo = new THREE.SphereGeometry(0.24, 8, 6);
const sharedWandererHatGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.42, 7);
const sharedWandererFaceMat = new THREE.MeshBasicMaterial({ color: 0xe6d4be });
const sharedWandererRobeMats = {
  hypnotist: new THREE.MeshLambertMaterial({ color: 0x1a1528 }),
  psychologist: new THREE.MeshLambertMaterial({ color: 0x1e1820 }),
  philosopher: new THREE.MeshLambertMaterial({ color: 0x171d26 })
};

// Shared Collectible geometries & cached materials
const sharedChickenMeatGeo = new THREE.SphereGeometry(0.26, 8, 6);
const sharedChickenBoneGeo = new THREE.CylinderGeometry(0.05, 0.06, 0.42, 6);
const sharedChickenKnobGeo = new THREE.SphereGeometry(0.08, 6, 5);
const sharedChickenFleshMat = new THREE.MeshStandardMaterial({
  color: 0xe6b8a2,
  roughness: 0.42,
  metalness: 0.05,
  emissive: 0x3a1812,
  emissiveIntensity: 0.25
});
const sharedChickenBoneMat = new THREE.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.6 });
const sharedRelicVesselGeo = new THREE.CylinderGeometry(0.18, 0.13, 0.34, 10);
const sharedRelicFinialGeo = new THREE.SphereGeometry(0.11, 8, 6);

// Shared Critter (Cat & Mouse) geometries & materials
const sharedCatHitGeo = new THREE.SphereGeometry(0.9, 6, 5);
const sharedRatHitGeo = new THREE.SphereGeometry(0.78, 6, 5);
const sharedCatBodyGeo = new THREE.SphereGeometry(1, 10, 7);
const sharedCatHeadGeo = new THREE.SphereGeometry(0.16, 7, 6);
const sharedCatEarGeo = new THREE.ConeGeometry(0.055, 0.14, 4);
const sharedCatEyeGeo = new THREE.SphereGeometry(0.025, 4, 4);
const sharedCatTailGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.12, -0.22),
  new THREE.Vector3(0.22, 0.07, -0.18),
  new THREE.Vector3(0.3, 0.052, 0.02),
  new THREE.Vector3(0.27, 0.055, 0.25),
  new THREE.Vector3(0.14, 0.09, 0.33)
]), 10, 0.027, 5, false);
const sharedRatBodyGeo = new THREE.SphereGeometry(0.15, 7, 6);
const sharedRatTailGeo = new THREE.CylinderGeometry(0.014, 0.022, 0.38, 4);
const sharedCatFurMats = [
  new THREE.MeshLambertMaterial({ color: 0x111116 }),
  new THREE.MeshLambertMaterial({ color: 0x17141d }),
  new THREE.MeshLambertMaterial({ color: 0x1d1c26 })
];
const sharedCatEyeMat = new THREE.MeshBasicMaterial({ color: 0xffd24c });
const sharedRatFurMat = new THREE.MeshLambertMaterial({ color: 0x3d3533 });
const sharedRatTailMat = new THREE.MeshLambertMaterial({ color: 0x8f6b6b });

// Shared Crow geometries & materials
const crowFeatherMat = new THREE.MeshLambertMaterial({ color: 0x0c0c14 });
const crowBeakMat = new THREE.MeshLambertMaterial({ color: 0x3b3640 });
const crowEyeMat = new THREE.MeshBasicMaterial({ color: 0xffd275 });
const sharedCrowBodyGeo = new THREE.SphereGeometry(0.24, 7, 5);
const sharedCrowHeadGeo = new THREE.SphereGeometry(0.14, 6, 5);
const sharedCrowBeakGeo = new THREE.ConeGeometry(0.05, 0.24, 5);
const sharedCrowEyeGeo = new THREE.SphereGeometry(0.022, 4, 4);
const sharedCrowTailGeo = new THREE.BoxGeometry(0.22, 0.04, 0.44);
const sharedCrowWingGeo = new THREE.BoxGeometry(0.72, 0.04, 0.32);
const sharedCrowHitGeo = new THREE.SphereGeometry(1.45, 6, 5);

// Shared foot-ring geometries (reused across all NPCs & wanderers -> saves 80+ geometries!)
const sharedNpcFootRingGeo = new THREE.RingGeometry(0.46, 0.62, 18);
const sharedDragonFootRingGeo = new THREE.RingGeometry(0.95, 1.14, 20);
const sharedWandererFootRingGeo = new THREE.RingGeometry(0.42, 0.56, 16);

// Material caches keyed by hex color to avoid duplicating identical Lambert/Basic/Sprite materials
const lambertByColor = new Map<string, THREE.MeshLambertMaterial>();
const accentLambertByColor = new Map<string, THREE.MeshLambertMaterial>();
const basicByColor = new Map<string, THREE.MeshBasicMaterial>();
const footRingMatCache = new Map<string, THREE.MeshBasicMaterial>();
const relicMatByColor = new Map<string, THREE.MeshLambertMaterial>();
const spriteMatCache = new Map<string, THREE.SpriteMaterial>();

function getCachedLambert(color: string | number): THREE.MeshLambertMaterial {
  const key = typeof color === 'number' ? `#${color.toString(16)}` : color;
  let m = lambertByColor.get(key);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: new THREE.Color(color) });
    lambertByColor.set(key, m);
  }
  return m;
}

function getCachedAccentLambert(color: string | number): THREE.MeshLambertMaterial {
  const key = typeof color === 'number' ? `#${color.toString(16)}` : color;
  let m = accentLambertByColor.get(key);
  if (!m) {
    const col = new THREE.Color(color);
    m = new THREE.MeshLambertMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.3
    });
    accentLambertByColor.set(key, m);
  }
  return m;
}

function getCachedFootRingMat(color: string | number, opacity: number): THREE.MeshBasicMaterial {
  const cKey = typeof color === 'number' ? `#${color.toString(16)}` : color;
  const key = `${cKey}|${Math.round(opacity * 100)}`;
  let m = footRingMatCache.get(key);
  if (!m) {
    m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    footRingMatCache.set(key, m);
  }
  return m;
}

function getCachedBasic(color: string | number): THREE.MeshBasicMaterial {
  const key = typeof color === 'number' ? `#${color.toString(16)}` : color;
  let m = basicByColor.get(key);
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color) });
    basicByColor.set(key, m);
  }
  return m;
}

function getCachedRelicMat(color: string): THREE.MeshLambertMaterial {
  let m = relicMatByColor.get(color);
  if (!m) {
    m = new THREE.MeshLambertMaterial({
      color: new THREE.Color(color),
      emissive: new THREE.Color(color),
      emissiveIntensity: 0.55
    });
    relicMatByColor.set(color, m);
  }
  return m;
}

function getCachedGlowSpriteMat(
  glowTex: THREE.Texture | undefined,
  color: string | number,
  opacity: number
): THREE.SpriteMaterial {
  const cKey = typeof color === 'number' ? `#${color.toString(16)}` : color;
  const key = `${glowTex?.uuid ?? 'none'}|${cKey}|${Math.round(opacity * 100)}`;
  let m = spriteMatCache.get(key);
  if (!m) {
    const params: THREE.SpriteMaterialParameters = {
      color: new THREE.Color(color),
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    };
    if (glowTex) {
      params.map = glowTex;
    }
    m = new THREE.SpriteMaterial(params);
    spriteMatCache.set(key, m);
  }
  return m;
}

function createContactShadow(scale = 1.0): THREE.Mesh {
  const m = new THREE.Mesh(sharedShadowGeo, sharedShadowMat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.015;
  m.scale.setScalar(scale);
  m.matrixAutoUpdate = false;
  m.updateMatrix();
  return m;
}

export function createDillonAvatar(glowTex?: THREE.Texture): PlayerAvatar {
  const group = new THREE.Group();
  group.add(createContactShadow(1.05));

  const actor = makeActor({id:'dillon', gender:'male', accent:0xffc367});
  group.add(actor.mesh);

  // Handheld brass candle-lantern (automatically upgraded to PolyHaven CC0 prop_lantern.glb!)
  const lanternGroup = new THREE.Group();
  lanternGroup.position.set(0, -.352, -.197);

  const lanternBody = new THREE.Group();
  lanternBody.userData.noBatch = true;
  const lanternCage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.09, 0.28, 6),
    new THREE.MeshStandardMaterial({ color: 0x7c5a28, metalness: 0.7, roughness: 0.35 })
  );
  lanternBody.add(lanternCage);
  void tryAttachGlbModel('prop_lantern', lanternBody, {
    targetHeight: 0.36,
    maxExtent: 0.36,
    yOffset: -0.18,
    hideFallbackChildren: true
  });
  lanternGroup.add(lanternBody);

  const lanternFlameGeo = new THREE.SphereGeometry(0.056, 7, 6);
  lanternFlameGeo.scale(0.85, 1.5, 0.85);
  const lanternFlame = new THREE.Mesh(
    lanternFlameGeo,
    getCachedBasic(0xffd275)
  );
  lanternFlame.position.y = 0.02;
  lanternGroup.add(lanternFlame);

  const haloSprite = new THREE.Sprite(getCachedGlowSpriteMat(glowTex, 0xffb44c, 0.75));
  haloSprite.scale.set(2.2, 2.2, 1);
  lanternGroup.add(haloSprite);

  const lanternLight = new THREE.PointLight(0xffa63d, 6.2, 22, 1.5);
  lanternLight.position.set(0, 0.3, 0);
  lanternGroup.add(lanternLight);

  actor.hand.add(lanternGroup);
  return {
    group,
    actor,
    lanternLight,
    lanternFlame,
    haloSprite,

    setDaytimeMode(daytime: boolean) {
      lanternLight.intensity = daytime ? 0.5 : 6.2;
      haloSprite.visible = !daytime;
    },
    update(dt: number, isMoving: boolean, time: number, talk?: number) {
      group.position.y = 0;
      actor.pose(time, dt, isMoving, talk);
      lanternGroup.rotation.x = 1.53 + .06 * Math.sin(time * (isMoving ? 10 : 2));
      const flicker = 0.92 + Math.sin(time * 11.3) * 0.05 + Math.sin(time * 23.7) * 0.03;
      lanternFlame.scale.setScalar(flicker);
      if (haloSprite.visible) {
        lanternLight.intensity = 6.2 * flicker;
      }
    }
  };
}

export interface NpcMeshEntry {
  spec: NpcSpec;
  group: THREE.Group;
  beacon: THREE.Mesh;
  footRing?: THREE.Mesh;
  actor?: GothicActor;
}

type CharacterGender = 'female' | 'male' | 'neutral';

const EXPLICIT_FEMALE_IDS = new Set<string>([
  // Main NPCs
  'npc_babalon',
  'babalon',
  'npc_brenda',
  'npc_maat',
  'npc_vespera',
  'npc_daleth',
  'npc_nuit_keeper',
  // Indoor residents
  'resident_sweatshop_clara',
  'resident_citadel_lyra',
  'resident_crypt_marta',
  'resident_osgoode_nadia',
  'resident_salon_celeste',
  'resident_wax_mira',
  'resident_crucible_vespa',
  'resident_cistern_thalassa',
  'resident_nave_genevieve',
  'resident_glasshouse_flora',
  'resident_casaloma_elspeth',
  'resident_rom_selene',
  'resident_cloister_diotima',
  'resident_chapel_marina',
  'resident_salon_sappho',
  'resident_wax_hildegard',
  // Parlour salon guests
  'salon_fortune',
  // Extra & expanded street wanderers
  'wanderer_melanie_cline_line',
  'wanderer_hypatia_high_path',
  'wanderer_hannah_ar_endt',
  'wanderer_simone_de_bow_voir',
  'wanderer_helena_blab_at_sky',
  'wanderer_mary_shell_key',
  'wanderer_ada_love_lattice',
  'wanderer_marie_cur_eye',
  'wanderer_virginia_woof',
  'wanderer_frida_kah_lo',
  'wanderer_emily_dick_in_son',
]);

const EXPLICIT_NEUTRAL_IDS = new Set<string>([
  'npc_alchemist_twins',
  'npc_kether_child',
]);

const EXPLICIT_MALE_IDS = new Set<string>([
  'npc_foreman',
  'npc_tahuti',
  'npc_mesmer',
  'npc_zarathustra',
  'npc_quack',
  'npc_barnaby',
  'npc_friar_vau',
  'npc_tzaddi',
  'npc_hanged_porter',
  'npc_shiva_broker',
  'npc_charioteer',
  'salon_adler',
  'salon_maudsley',
  'salon_regardie',
  'salon_feilding',
  'salon_carrington',
  'salon_gurdjieff',
  'salon_orage',
  'salon_russell',
  'salon_joad',
  'salon_coomaraswamy',
  'salon_carus',
  'salon_huxley',
  'salon_sullivan',
  'salon_pessoa',
  'salon_powys',
  // Aristocratic Noble NPCs (standing idle pose only)
  'wanderer_barron_oborma',
  'wanderer_count_tromped',
  'wanderer_knight_cannydie',
  'wanderer_viscount_nixxit',
  'wanderer_earl_hedge',
  'wanderer_lord_regent',
  'wanderer_marques_klingon',
  'wanderer_esquire_carver',
  'wanderer_myhat_mycandy',
]);

const FEMALE_NAME_PATTERN =
  /\b(madame|lady|sister|mother|soror|priestess|abbess|witch|hostess|dion|simone|hannah|hypatia|melanie|helena|sappho|mary|marie|hildegard|karen|anna|virginia|frida|ada|clara|brenda|vespera|daleth|c[eé]leste|lyra|marta|nadia|mira|vespa|thalassa|genevieve|flora|elspeth|selene|diotima|marina|emily|ma[’']at)\b/i;

const MALE_NAME_PATTERN =
  /\b(brother|friar|sir|herr|foreman|lord|baron|marquis|abb[eé]|frater|darron|dirron|duroon|dollon|dellon|dorron|alfred|henry|israel|everard|hereward|bertrand|aldous|fernando|john|paul|alan|friedrich|sigmund|carl|julian|othello|cassian|silas|percival|barnabas|balthazar|orion|augustine|linnaeus|roland|khnum|erasmus|jonah|charles|leonardo|dante|confucius|antoine|johannes|gregor|ludwig|jean|michel|pythagoras|franz|james|hippolyte|[eé]mile|milton|dave|jacques|donald|wilhelm|william|viktor|diogenes|heraclitus|plotinus|baruch|immanuel|david|arthur|s[oø]ren|plato|aristotle|lao|giordano|gottfried|[eé]liphas|martin|paracelsus|marcus|ren[eé]|albert|socrates|karl|ivan|abraham|thomas|niccol[oò]|voltaire|oscar|edgar|nikola|fyodor|herman|jorge|salvador|marcel|samuel|walt|isaac|galileo)\b/i;

function inferCharacterGender(
  id: string,
  name: string,
  title = '',
  archetype = ''
): CharacterGender {
  if (EXPLICIT_FEMALE_IDS.has(id)) return 'female';
  if (EXPLICIT_NEUTRAL_IDS.has(id)) return 'neutral';
  if (EXPLICIT_MALE_IDS.has(id)) return 'male';
  if (archetype === 'witch' || archetype === 'priestess') return 'female';
  const combined = `${name} ${title}`;
  if (FEMALE_NAME_PATTERN.test(combined)) return 'female';
  if (MALE_NAME_PATTERN.test(combined)) return 'male';
  return 'male';
}

function createDetachedBeaconStub(): THREE.Mesh {
  const stub = new THREE.Mesh(sharedEmptyBeaconGeo, sharedInvisibleHitMat);
  stub.visible = false;
  return stub;
}

export function createNpcMesh(spec: NpcSpec, glowTex?: THREE.Texture): NpcMeshEntry {
  const group = new THREE.Group();
  group.add(createContactShadow(spec.hatStyle === 'dragon' ? 1.65 : 1.05));
  const robeMat = getCachedLambert(spec.robeColor);
  const accentMat = getCachedAccentLambert(spec.accentColor);

  let footRing: THREE.Mesh;
  let actor: GothicActor | undefined;

  if (spec.hatStyle === 'dragon') {
    const dragonRoot = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.5, 8), robeMat);
    body.position.y = 1.25;
    dragonRoot.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.55, 1.3, 8), robeMat);
    neck.position.set(0, 2.6, 0.25);
    neck.rotation.x = 0.3;
    dragonRoot.add(neck);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.95), accentMat);
    snout.position.set(0, 3.15, 0.72);
    dragonRoot.add(snout);
    const wingGeo = new THREE.ConeGeometry(0.9, 2.2, 4);
    const leftWing = new THREE.Mesh(wingGeo, accentMat);
    leftWing.position.set(-1.1, 1.9, -0.35);
    leftWing.rotation.z = 0.75;
    const rightWing = new THREE.Mesh(wingGeo, accentMat);
    rightWing.position.set(1.1, 1.9, -0.35);
    rightWing.rotation.z = -0.75;
    dragonRoot.add(leftWing, rightWing);
    batchStaticSubtreeByMaterial(dragonRoot);
    void tryAttachGlbModel('dragon', dragonRoot, { targetHeight: 4.05, hideFallbackChildren: true });
    group.add(dragonRoot);

    footRing = new THREE.Mesh(
      sharedDragonFootRingGeo,
      getCachedFootRingMat(spec.accentColor, 0.38)
    );
    footRing.rotation.x = -Math.PI / 2;
    footRing.position.y = 0.04;
    footRing.matrixAutoUpdate = false;
    footRing.updateMatrix();
    group.add(footRing);
  } else {
    actor = makeActor({
      id: spec.id, gender: inferCharacterGender(spec.id, spec.name, spec.title, spec.archetype),
      accent: spec.accentColor, coat: spec.robeColor, hat: spec.hatStyle
    });
    group.add(actor.mesh);
    // Subtle colored ground aura ring matching this NPC's robe/accent color (replaces clunky overhead diamond!)
    footRing = new THREE.Mesh(
      sharedNpcFootRingGeo,
      getCachedFootRingMat(spec.accentColor, 0.44)
    );
    footRing.rotation.x = -Math.PI / 2;
    footRing.position.y = 0.04;
    footRing.matrixAutoUpdate = false;
    footRing.updateMatrix();
    group.add(footRing);
  }

  // Subtle ambient warm halo around NPC
  const halo = new THREE.Sprite(getCachedGlowSpriteMat(glowTex, spec.accentColor, 0.36));
  halo.position.y = 1.5;
  halo.scale.set(2.4, 2.4, 1);
  halo.matrixAutoUpdate = false;
  halo.updateMatrix();
  group.add(halo);

  // Detached invisible beacon stub (keeps GameSceneController/InteriorScene signatures intact with zero floating overhead diamonds!)
  const beacon = createDetachedBeaconStub();

  group.userData = { interactType: 'npc', npcId: spec.id };
  return { spec, group, beacon, footRing, actor };
}

export interface WandererMeshEntry {
  spec: ExtraWanderer;
  group: THREE.Group;
  beacon: THREE.Mesh;
  footRing?: THREE.Mesh;
  actor?: GothicActor;
  ensureGlbAttached?: () => void;
}

export function createWandererMesh(spec: ExtraWanderer, glowTex?: THREE.Texture): WandererMeshEntry {
  const group = new THREE.Group();
  group.add(createContactShadow(0.95));

  const robeMat =
    spec.discipline === 'hypnotist'
      ? sharedWandererRobeMats.hypnotist
      : spec.discipline === 'psychologist'
        ? sharedWandererRobeMats.psychologist
        : sharedWandererRobeMats.philosopher;
  const accentMat = getCachedLambert(spec.accentHex);

  const bodyVisual = new THREE.Group();
  // Compact 1-mesh silhouette placeholder until the real CC0 GLB attaches (cuts ~178 draw calls across 89 wanderers!)
  const robe = new THREE.Mesh(sharedWandererRobeGeo, robeMat);
  robe.position.y = 0.96;
  bodyVisual.add(robe);

  const billionaireSpec = isBillionaireId(spec.id) ? getBillionaireById(spec.id) : undefined;
  const entry: WandererMeshEntry = { spec, group, beacon: createDetachedBeaconStub() };
  entry.ensureGlbAttached = () => {
    if (entry.actor) return;
    if (spec.id === 'wanderer_non_fisherman') {
      void tryAttachGlbModel('npc_non_fisherman', bodyVisual, {targetHeight:1.96, hideFallbackChildren:true});
      return;
    }
    entry.actor = makeActor({
      id:spec.id, gender:inferCharacterGender(spec.id, spec.name, spec.title),
      accent:spec.accentHex, hat:spec.discipline==='noble' ? 'tophat' : undefined
    });
    bodyVisual.remove(robe);
    bodyVisual.add(entry.actor.mesh);
  };

  // Position Barnaby the Lakeside Non-Fisherman right on the southern lip of the cedar boardwalk
  // (boardwalk edge z = 138.7; boots at z = 138.54) so his rod tip & hookless line drop straight IN Lake Aleister!
  if (spec.id === 'wanderer_non_fisherman') {
    bodyVisual.position.set(0, 0.36, 0.94);
    bodyVisual.rotation.y = 0;

    // Visible shimmering monofilament line dropping from GLB rod tip (local z ≈ 1.26 -> world z ≈ 139.8) directly into Lake Aleister
    const lineMat = new THREE.MeshBasicMaterial({
      color: 0xd8f0ff,
      transparent: true,
      opacity: 0.84
    });
    const fishingLine = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.85, 5), lineMat);
    fishingLine.position.set(-0.14, 0.62, 1.26);
    const waterRipple = new THREE.Mesh(
      new THREE.RingGeometry(0.14, 0.32, 20),
      new THREE.MeshBasicMaterial({
        color: 0x9ed8ff,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    waterRipple.rotation.x = -Math.PI / 2;
    waterRipple.position.set(-0.14, -0.32, 1.26);
    bodyVisual.add(fishingLine, waterRipple);
  }

  // Subtle grounded floor aura ring instead of an overhead floating polygon diamond (zero redundant halo Sprite draw call!)
  const footRing = new THREE.Mesh(
    sharedWandererFootRingGeo,
    getCachedFootRingMat(spec.accentHex, 0.36)
  );
  footRing.rotation.x = -Math.PI / 2;
  footRing.position.y = 0.035;
  footRing.matrixAutoUpdate = false;
  footRing.updateMatrix();

  entry.footRing = footRing;

  group.add(bodyVisual, footRing);
  void glowTex;
  if (billionaireSpec) {
    // Large overflowing burlap money sack, gold bullion bars, coins & sparkling jewels right beside every billionaire!
    const treasurePile = createBillionaireTreasurePile(billionaireSpec.accentHex);
    group.add(treasurePile);
  }
  group.position.set(spec.pos.x, 0, spec.pos.z);
  group.userData = { interactType: 'wanderer', wandererId: spec.id };
  return entry;
}

export interface WorldCollectibleMesh {
  spawnKey: string;
  item: CollectibleItem;
  mesh: THREE.Group;
  baseY: number;
  x: number;
  z: number;
}

export function createCollectibleMesh(
  item: CollectibleItem,
  spawnKey: string,
  x: number,
  z: number,
  glowTex?: THREE.Texture
): WorldCollectibleMesh {
  const group = new THREE.Group();
  const baseY = item.category === 'chicken' ? 0.18 : 0.45;

  if (item.category === 'chicken') {
    const chickenVisual = new THREE.Group();
    chickenVisual.userData.noBatch = true;
    const meat = new THREE.Mesh(sharedChickenMeatGeo, sharedChickenFleshMat);
    meat.scale.set(2.1, 1.35, 1.45);
    const bone = new THREE.Mesh(sharedChickenBoneGeo, sharedChickenBoneMat);
    bone.rotation.z = Math.PI / 2;
    bone.scale.set(1.5, 1.5, 1.5);
    bone.position.x = 0.54;
    const knob = new THREE.Mesh(sharedChickenKnobGeo, sharedChickenBoneMat);
    knob.scale.set(1.5, 1.5, 1.5);
    knob.position.set(0.86, 0.06, 0);
    chickenVisual.add(meat, bone, knob);
    batchStaticSubtreeByMaterial(chickenVisual);
    void tryAttachGlbModel('chicken_drumstick', chickenVisual, {
      targetHeight: 0.72,
      maxExtent: 1.05,
      hideFallbackChildren: true
    });
    group.add(chickenVisual);

    const glint = new THREE.Sprite(getCachedGlowSpriteMat(glowTex, 0xffc978, 0.44));
    glint.scale.set(1.55, 1.55, 1);
    glint.position.y = 0.52;
    group.add(glint);
  } else {
    const relicVisual = new THREE.Group();
    relicVisual.userData.noBatch = true;
    const relicMat = getCachedRelicMat(item.color);
    const vessel = new THREE.Mesh(sharedRelicVesselGeo, relicMat);
    vessel.position.y = 0.18;
    const finial = new THREE.Mesh(sharedRelicFinialGeo, relicMat);
    finial.position.y = 0.4;
    relicVisual.add(vessel, finial);
    batchStaticSubtreeByMaterial(relicVisual);
    void tryAttachGlbModel('arcane_relic', relicVisual, {
      targetHeight: 0.48,
      maxExtent: 0.64,
      hideFallbackChildren: true
    });
    group.add(relicVisual);

    const glint = new THREE.Sprite(getCachedGlowSpriteMat(glowTex, item.color, 0.42));
    glint.position.y = 0.25;
    glint.scale.set(1.4, 1.4, 1);
    glint.matrixAutoUpdate = false;
    glint.updateMatrix();
    group.add(glint);
  }

  group.position.set(x, baseY, z);
  group.userData = { interactType: 'collectible', spawnKey, itemId: item.id };
  return { spawnKey, item, mesh: group, baseY, x, z };
}

export interface AmbientCritter {
  kind: 'cat' | 'rat';
  index: number;
  group: THREE.Group;
  homeX: number;
  homeZ: number;
  targetX: number;
  targetZ: number;
  speed: number;
  pauseTimer: number;
  tail: THREE.Mesh;
  neck?: THREE.Group;
  eyelids?: THREE.Group;
}

export function createAmbientCritters(countCats: number, countRats: number): AmbientCritter[] {
  const critters: AmbientCritter[] = [];
  const streetAnchors: [number, number][] = [
    [-56, 48], [-56, 20], [-56, -12], [-20, 48], [-20, 12], [-20, -28],
    [12, 50], [12, 24], [40, -4], [40, 36], [40, 72], [68, 56],
    [98, 48], [94, -18], [-88, 24], [-40, -56], [-60, -88], [-12, 96],
    [-34, 62], [-44, 34], [-22, 68], [26, 42], [58, 24], [82, 68],
    [-112, 24], [-146, 20], [-96, -26], [-56, -64], [18, -56], [68, -28],
    [126, 48], [144, 24], [176, 48], [218, 24], [-186, 24], [-228, -56],
    [40, -118], [-16, -118], [96, -58], [16, 118], [-48, 122], [78, 120],
    // Outer wards (far west, north, east, and waterfront) so remote streets teem with cats & mice!
    [-256, 42], [-274, -18], [-248, -118], [-212, -182], [-152, -196], [-88, -176],
    [-18, -198], [58, -186], [134, -192], [204, -168], [254, -112], [276, -34],
    [264, 38], [238, 86], [178, 92], [124, 96], [-134, 88], [-196, 82],
    [-262, 86], [-168, -94], [168, -92], [216, -42], [-216, 14], [148, -142]
  ];
  // Clones share the baked buffers, but each face and tail can move independently.
  const catModels = new Map<THREE.Material, THREE.Group>();
  const mouseModels = new Map<number, THREE.Group>();
  for (let i = 0; i < countCats + countRats; i++) {
    const isCat = i < countCats;
    const [hx, hz] = streetAnchors[i % streetAnchors.length];
    const group = new THREE.Group();
    const visualRoot = new THREE.Group();

    const hitSphere = new THREE.Mesh(
      isCat ? sharedCatHitGeo : sharedRatHitGeo,
      sharedInvisibleHitMat
    );
    hitSphere.position.y = isCat ? 0.42 : 0.25;
    hitSphere.matrixAutoUpdate = false;
    hitSphere.updateMatrix();
    group.add(hitSphere);
    const kindIdx = isCat ? i : i - countCats;
    group.userData = { interactType: 'critter', critterKind: isCat ? 'cat' : 'rat', critterIdx: kindIdx };

    if (isCat) {
      const mat = sharedCatFurMats[i % sharedCatFurMats.length];
      const cached = catModels.get(mat);
      if (cached) visualRoot.copy(cached);
      else {
        const body = new THREE.Mesh(sharedCatBodyGeo, mat);
        body.position.set(0, 0.25, -0.09);
        body.scale.set(0.22, 0.25, 0.24);
        const chest = new THREE.Mesh(sharedCatBodyGeo, mat);
        chest.position.set(0, 0.34, 0.12);
        chest.scale.set(0.14, 0.25, 0.13);
        chest.rotation.x = 0.19;
        const paws = [-1, 1].map(side => {
          const paw = new THREE.Mesh(sharedCatHeadGeo, mat);
          paw.position.set(side * 0.08, 0.056, 0.22);
          paw.scale.set(0.42, 0.35, 0.75);
          return paw;
        });
        const head = new THREE.Mesh(sharedCatHeadGeo, mat);
        head.position.set(0, 0.57, 0.17);
        head.scale.set(1, 0.9, 0.85);
        const le = new THREE.Mesh(sharedCatEarGeo, mat);
        le.position.set(-0.098, 0.72, 0.15);
        le.rotation.z = 0.22;
        const re = new THREE.Mesh(sharedCatEarGeo, mat);
        re.position.set(0.098, 0.72, 0.15);
        re.rotation.z = -0.22;
        const ey1 = new THREE.Mesh(sharedCatEyeGeo, sharedCatEyeMat);
        ey1.position.set(-0.058, 0.588, 0.285);
        const ey2 = new THREE.Mesh(sharedCatEyeGeo, sharedCatEyeMat);
        ey2.position.set(0.058, 0.588, 0.285);
        const tail = new THREE.Mesh(sharedCatTailGeo, mat);
        tail.userData.dynamic = true;

        const neck = new THREE.Group();
        neck.name='Neck';
        neck.position.copy(head.position);
        for (const part of [head,le,re]) {
          part.position.sub(neck.position);
          neck.add(part);
        }
        const eyes = new THREE.Group();
        eyes.name='Eyes';
        eyes.position.set(0,.018,.115);
        ey1.position.set(-.058,0,0);
        ey2.position.set(.058,0,0);
        eyes.add(ey1,ey2);
        tail.name='Tail';
        visualRoot.add(body, chest, ...paws);
        batchStaticSubtreeByMaterial(visualRoot);
        batchStaticSubtreeByMaterial(neck);
        batchStaticSubtreeByMaterial(eyes);
        neck.add(eyes);
        visualRoot.add(neck,tail);
        catModels.set(mat,visualRoot);
      }
      const tail = visualRoot.getObjectByName('Tail') as THREE.Mesh;
      const neck = visualRoot.getObjectByName('Neck') as THREE.Group;
      const eyelids = visualRoot.getObjectByName('Eyes') as THREE.Group;
      group.add(visualRoot);

      const startX = hx + (Math.random() - 0.5) * 12;
      const startZ = hz + (Math.random() - 0.5) * 12;
      group.position.set(startX, 0, startZ);
      group.rotation.y = Math.random() * Math.PI * 2;
      group.matrixAutoUpdate = false;
      group.updateMatrix();

      const critter: AmbientCritter = {
        kind: 'cat', index: kindIdx, group, homeX: hx, homeZ: hz,
        targetX: startX, targetZ: startZ, speed: 0, pauseTimer: 0, tail, neck, eyelids
      };
      critters.push(critter);
    } else {
      const isModestMouse = kindIdx === MODEST_MOUSE_RAT_IDX;
      const isNamedQuestMouse = !isModestMouse && Boolean(getQuestNamedMouseByRatIdx(kindIdx));
      const fallbackScale = isModestMouse ? 1.85 : isNamedQuestMouse ? 1.35 : 1.15;
      const cached = mouseModels.get(fallbackScale);
      if (cached) visualRoot.copy(cached);
      else {
        const body = new THREE.Mesh(sharedRatBodyGeo, sharedRatFurMat);
        body.scale.set(0.85 * fallbackScale, 0.72 * fallbackScale, 1.55 * fallbackScale);
        body.position.y = 0.14 * fallbackScale;
        const tail = new THREE.Mesh(sharedRatTailGeo, sharedRatTailMat);
        tail.rotation.x = Math.PI / 2 - 0.15;
        tail.scale.setScalar(fallbackScale);
        tail.position.set(0, 0.11 * fallbackScale, -0.34 * fallbackScale);
        tail.userData.dynamic = true;

        const snout = new THREE.Mesh(sharedRatBodyGeo, sharedRatFurMat);
        snout.position.set(0, 0.15 * fallbackScale, 0.18 * fallbackScale);
        snout.scale.set(0.58 * fallbackScale, 0.51 * fallbackScale, 0.91 * fallbackScale);
        visualRoot.add(body, snout, tail);
        for (const side of [-1, 1]) {
          const ear = new THREE.Mesh(sharedRatBodyGeo, sharedRatTailMat);
          ear.position.set(side * 0.075 * fallbackScale, 0.245 * fallbackScale, 0.105 * fallbackScale);
          ear.scale.set(0.33 * fallbackScale, 0.36 * fallbackScale, 0.15 * fallbackScale);
          ear.rotation.z = -side * 0.4;
          const eye = new THREE.Mesh(sharedCatEyeGeo, sharedCatFurMats[0]);
          eye.position.set(side * 0.065 * fallbackScale, 0.185 * fallbackScale, 0.231 * fallbackScale);
          eye.scale.setScalar(0.5 * fallbackScale);
          visualRoot.add(ear, eye);
        }
        batchStaticSubtreeByMaterial(visualRoot, { skipObject: (o) => o === tail });
        tail.name='Tail';
        mouseModels.set(fallbackScale,visualRoot);
      }
      const tail = visualRoot.getObjectByName('Tail') as THREE.Mesh;
      group.add(visualRoot);

      group.position.set(hx + (Math.random() - 0.5) * 14, 0, hz + (Math.random() - 0.5) * 14);
      critters.push({
        kind: 'rat',
        index: kindIdx,
        group,
        homeX: hx,
        homeZ: hz,
        targetX: hx - 5,
        targetZ: hz + 3,
        speed: 4.5 + Math.random() * 2.2,
        pauseTimer: Math.random() * 1.5,
        tail
      });
    }
  }
  return critters;
}

export function updateAmbientCritters(critters: AmbientCritter[], dt: number, time: number): void {
  for (let i = 0; i < critters.length; i++) {
    const c = critters[i];
    if (!c.group.visible) continue;
    if (c.kind === 'cat') {
      const t = time + c.index * 1.71;
      c.tail.rotation.y = Math.sin(t * .85) * .17;
      if (c.neck && c.eyelids) {
        c.neck.rotation.y = .37 * Math.sin(t * .78) * Math.max(0, Math.sin(t * .41));
        c.neck.rotation.x = .055 + .07 * Math.cos(t * 1.13);
        c.neck.position.y = .57 + .009 * Math.sin(t * 2.45);
        c.eyelids.scale.y = .82 - .78 * Math.max(0, 1 - Math.abs(t % 5.2 - 2.6) * 4);
      }
      continue;
    }
    c.tail.rotation.z = Math.sin(time * 14 + c.homeX) * 0.32;
    if (c.pauseTimer > 0) {
      c.pauseTimer -= dt;
      continue;
    }
    const dx = c.targetX - c.group.position.x;
    const dz = c.targetZ - c.group.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.4) {
      c.pauseTimer = 0.4 + Math.random() * 1.4;
      const angle = Math.random() * Math.PI * 2;
      const r = 4 + Math.random() * 14;
      c.targetX = c.homeX + Math.cos(angle) * r;
      c.targetZ = c.homeZ + Math.sin(angle) * r;
    } else {
      const step = Math.min(dist, c.speed * dt);
      c.group.position.x += (dx / dist) * step;
      c.group.position.z += (dz / dist) * step;
      c.group.rotation.y = Math.atan2(dx, dz);
      c.group.position.y = Math.abs(Math.sin(time * 18)) * 0.05;
    }
  }
}

export interface AmbientCrow {
  group: THREE.Group;
  visualRoot?: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  flying: boolean;
  centerX: number;
  centerZ: number;
  radius: number;
  altitude: number;
  speed: number;
  phase: number;
  orbitDir?: 1 | -1;
  orbitEccentricity?: number;
  orbitWobble?: number;
  glidePhase?: number;
  glideCyclePeriod?: number;
  baseWingSpeed?: number;
  flyAction?: THREE.AnimationAction | null;
  glideAction?: THREE.AnimationAction | null;
  idleAction?: THREE.AnimationAction | null;
  glideBlend?: number;
}

function pickCrowAnimActions(actions: THREE.AnimationAction[]): {
  flyAction: THREE.AnimationAction | null;
  glideAction: THREE.AnimationAction | null;
  idleAction: THREE.AnimationAction | null;
} {
  let flyAction: THREE.AnimationAction | null = null;
  let glideAction: THREE.AnimationAction | null = null;
  let idleAction: THREE.AnimationAction | null = null;
  for (const act of actions) {
    const name = act.getClip().name.toLowerCase();
    if (!flyAction && (name.includes('fly') || name.includes('flap'))) {
      flyAction = act;
    } else if (!glideAction && (name.includes('glide') || name.includes('soar'))) {
      glideAction = act;
    } else if (!idleAction && (name.includes('idle') || name.includes('perch') || name.includes('stand'))) {
      idleAction = act;
    }
  }
  if (!flyAction && actions.length > 0) {
    flyAction = actions[0];
  }
  if (!idleAction && actions.length > 1) {
    idleAction = actions[actions.length - 1];
  }
  return { flyAction, glideAction, idleAction };
}

export function createAmbientCrows(flyingCount = 14, perchedCount = 10): AmbientCrow[] {
  const crows: AmbientCrow[] = [];

  // First 4 flying anchors circle right around Spadina, Queen West, Queen's Park, and The Citadel
  // so the player spots flapping crows overhead immediately upon entering Toronno.
  const flyingAnchors: [number, number, number, number][] = [
    [-36, 38, 11.5, 5.2],   // Spadina & University courtyard (player start)
    [-54, 24, 13.5, 6.3],   // Spadina & Queen West Velvet Quarter
    [-20, -34, 15.5, 7.2],  // Queen's Park Sephirotic Circle
    [-34, 82, 16.5, 8.6],   // The Citadel spire
    [-12, 16, 13.0, 5.8],   // Osgoode Hall of Ma'at
    [-64, 46, 14.0, 7.6],   // Spadina Sweatshop & Kensington edge
    [8, 84, 15.0, 6.8],     // Union Crypt & Front St
    [40, -4, 16.0, 8.1],    // Downtown / Yonge corridor
    [-96, 24, 17.0, 6.5],   // Trinity Bellwoods Park
    [62, 40, 15.5, 7.4],    // Old Town / St. James
    [-66, -102, 16.5, 8.9], // Annex & Casa Loma ridge
    [82, -24, 17.5, 7.9],   // Allan Gardens & Carlton
    [104, 54, 16.0, 6.2],   // Distillery Crucible
    [26, 97, 15.0, 5.4],    // Harbourfront piers
    [-148, 24, 18.0, 8.4],  // West Queen West
    [144, -42, 18.0, 9.2],  // Riverdale Viaduct
    [-116, -108, 17.0, 7.8],// Bloor West
    [18, -142, 17.5, 8.8],  // Northern Escarpment
  ];

  const perchedAnchors: [number, number][] = [
    [-30, 34],   // Near Spadina courtyard start
    [-49, 26],   // Queen West sidewalk
    [-18, 22],   // Osgoode Hall fence
    [-24, -26],  // Queen's Park edge
    [-38, 72],   // Approach to The Citadel
    [-58, 44],   // Outside Spadina Sweatshop
    [12, 74],    // Union Crypt steps
    [-86, 24],   // Trinity Bellwoods gate
    [54, 34],    // St. James plaza
    [36, -10],   // Yonge & Queen
    [-62, -94],  // Annex stoop
    [96, 48],    // Distillery lane
  ];

  const total = flyingCount + perchedCount;
  for (let i = 0; i < total; i++) {
    const flying = i < flyingCount;
    let cx: number;
    let cz: number;
    let radius: number;
    let altitude: number;

    if (flying) {
      const [ax, az, ar, ay] = flyingAnchors[i % flyingAnchors.length];
      cx = ax;
      cz = az;
      radius = ar;
      altitude = Math.max(4.4, Math.min(9.4, ay));
    } else {
      const pIdx = i - flyingCount;
      const [px, pz] = perchedAnchors[pIdx % perchedAnchors.length];
      cx = px;
      cz = pz;
      radius = 0;
      altitude = 0.02;
    }

    const group = new THREE.Group();
    const visualRoot = new THREE.Group();

    const body = new THREE.Mesh(sharedCrowBodyGeo, crowFeatherMat);
    body.scale.set(0.75, 0.72, 1.55);
    const head = new THREE.Mesh(sharedCrowHeadGeo, crowFeatherMat);
    head.position.set(0, 0.14, 0.34);
    const beak = new THREE.Mesh(sharedCrowBeakGeo, crowBeakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.12, 0.54);
    const eyeL = new THREE.Mesh(sharedCrowEyeGeo, crowEyeMat);
    eyeL.position.set(-0.08, 0.17, 0.42);
    const eyeR = new THREE.Mesh(sharedCrowEyeGeo, crowEyeMat);
    eyeR.position.set(0.08, 0.17, 0.42);
    const tail = new THREE.Mesh(sharedCrowTailGeo, crowFeatherMat);
    tail.position.set(0, 0.02, -0.46);
    tail.rotation.x = 0.15;

    const leftWing = new THREE.Mesh(sharedCrowWingGeo, crowFeatherMat);
    leftWing.position.set(-0.38, 0.08, 0.02);
    leftWing.userData.dynamic = true;
    const rightWing = new THREE.Mesh(sharedCrowWingGeo, crowFeatherMat);
    rightWing.position.set(0.38, 0.08, 0.02);
    rightWing.userData.dynamic = true;

    visualRoot.add(body, head, beak, eyeL, eyeR, tail, leftWing, rightWing);
    batchStaticSubtreeByMaterial(visualRoot, {
      skipObject: (o) => o === leftWing || o === rightWing
    });
    group.add(visualRoot);

    const hit = new THREE.Mesh(sharedCrowHitGeo, sharedInvisibleHitMat);
    hit.position.y = flying ? 0.35 : 0.42;
    hit.matrixAutoUpdate = false;
    hit.updateMatrix();
    group.add(hit);
    group.userData = { interactType: 'critter', critterKind: 'cat', critterIdx: 12 + i, isCrow: true };

    const orbitDir: 1 | -1 = i % 2 === 0 ? 1 : -1;
    const phase = i * 1.618034 + (i % 5) * 0.43;
    const orbitEccentricity = 0.72 + ((i * 37) % 10) * 0.036; // 0.72..1.04 varied ellipses
    const orbitWobble = 0.08 + ((i * 19) % 7) * 0.025;        // subtle organic thermal path bend
    const glidePhase = i * 2.39996;                           // golden-angle desync across flock
    const glideCyclePeriod = 5.4 + ((i * 29) % 9) * 0.42;     // 5.4s..8.76s individual flap+glide rhythm
    const baseWingSpeed = 0.88 + ((i * 17) % 8) * 0.042;      // 0.88..1.17 unique beat cadence
    const speed = flying ? 0.27 + ((i * 23) % 7) * 0.036 : 0;

    group.position.set(
      cx + Math.cos(phase) * radius,
      altitude,
      cz + Math.sin(phase) * radius * orbitEccentricity
    );
    if (!flying) {
      group.rotation.y = phase;
    }

    const crowEntry: AmbientCrow = {
      group,
      visualRoot,
      leftWing,
      rightWing,
      flying,
      centerX: cx,
      centerZ: cz,
      radius,
      altitude,
      speed,
      phase,
      orbitDir,
      orbitEccentricity,
      orbitWobble,
      glidePhase,
      glideCyclePeriod,
      baseWingSpeed,
      flyAction: null,
      glideAction: null,
      idleAction: null,
      glideBlend: 0
    };
    crows.push(crowEntry);

    // Attach rigged animated /models/crow.glb (Fly + Glide + Idle clips) at readable isometric scale
    void tryAttachGlbModel('crow', visualRoot, {
      targetHeight: flying ? 1.2 : 0.96,
      maxExtent: flying ? 2.15 : 1.6,
      hideFallbackChildren: true
    }).then((attached) => {
      if (!attached || attached.actions.length === 0) return;
      const { flyAction, glideAction, idleAction } = pickCrowAnimActions(attached.actions);
      crowEntry.flyAction = flyAction;
      crowEntry.glideAction = glideAction;
      crowEntry.idleAction = idleAction;

      if (flying) {
        const primary = flyAction ?? attached.actions[0];
        for (const act of attached.actions) {
          if (act !== primary && act !== glideAction) {
            act.stop();
          }
        }
        const flyDur = primary.getClip().duration;
        primary.reset();
        if (flyDur > 0) {
          primary.time = ((i * 0.371 + Math.random() * 0.25) % 1) * flyDur;
        }
        primary.setEffectiveTimeScale(baseWingSpeed);
        primary.setEffectiveWeight(1);
        primary.play();

        if (glideAction && glideAction !== primary) {
          const glideDur = glideAction.getClip().duration;
          glideAction.reset();
          if (glideDur > 0) {
            glideAction.time = ((i * 0.517 + Math.random() * 0.25) % 1) * glideDur;
          }
          glideAction.setEffectiveTimeScale(0.88 + (i % 4) * 0.08);
          glideAction.setEffectiveWeight(0);
          glideAction.play();
        }
      } else {
        const perched = idleAction ?? attached.actions[0];
        for (const act of attached.actions) {
          if (act !== perched) {
            act.stop();
          }
        }
        const idleDur = perched.getClip().duration;
        perched.reset();
        if (idleDur > 0) {
          perched.time = ((i * 0.413 + Math.random() * 0.3) % 1) * idleDur;
        }
        perched.setEffectiveTimeScale(0.76 + (i % 5) * 0.09);
        perched.setEffectiveWeight(1);
        perched.play();
      }
    });
  }
  return crows;
}

function smoothstep01(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

export function updateAmbientCrows(crows: AmbientCrow[], time: number): void {
  for (let i = 0; i < crows.length; i++) {
    const c = crows[i];
    if (!c.group.visible) continue;
    if (c.flying) {
      const dir = c.orbitDir ?? 1;
      const ecc = c.orbitEccentricity ?? 0.85;
      const wobble = c.orbitWobble ?? 0.12;
      const omega = c.speed * dir;
      const ang = time * omega + c.phase;

      // Smooth organic thermal flight curve: ellipse + subtle harmonic lobe for varying curvature
      const rx = c.radius;
      const rz = c.radius * ecc;
      const lobe = 1 + wobble * Math.sin(2 * ang + c.phase * 0.5);
      const dLobe = 2 * wobble * Math.cos(2 * ang + c.phase * 0.5);
      const ddLobe = -4 * wobble * Math.sin(2 * ang + c.phase * 0.5);

      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const nx = c.centerX + rx * lobe * cosA;
      const nz = c.centerZ + rz * lobe * sinA;

      // Exact first & second derivatives w.r.t. ang for heading and instantaneous curvature
      const dxDa = rx * (dLobe * cosA - lobe * sinA);
      const dzDa = rz * (dLobe * sinA + lobe * cosA);
      const d2xDa2 = rx * ((ddLobe - lobe) * cosA - 2 * dLobe * sinA);
      const d2zDa2 = rz * ((ddLobe - lobe) * sinA + 2 * dLobe * cosA);

      // Velocity in world time (multiply by omega)
      const vx = dxDa * omega;
      const vz = dzDa * omega;
      const ax = d2xDa2 * omega * omega;
      const az = d2zDa2 * omega * omega;
      const horizSpeed = Math.hypot(vx, vz) || 1;

      // Signed turn curvature kappa (positive = turning right/-X, negative = turning left/+X)
      const cross = vx * az - vz * ax;
      const signedCurvature = cross / (horizSpeed * horizSpeed * horizSpeed);

      // Flap-then-glide natural rhythm: ~58% energetic 3-4 wingbeats, ~42% graceful outstretched glide
      const cyclePeriod = c.glideCyclePeriod ?? 6.8;
      const cycleU = (((time + (c.glidePhase ?? c.phase)) % cyclePeriod) + cyclePeriod) % cyclePeriod / cyclePeriod;
      // Smoothly ramp into glide over [0.54..0.64] and back into flapping over [0.90..1.00]
      let targetGlide = 0;
      if (cycleU >= 0.54 && cycleU < 0.64) {
        targetGlide = smoothstep01((cycleU - 0.54) / 0.10);
      } else if (cycleU >= 0.64 && cycleU < 0.90) {
        targetGlide = 1;
      } else if (cycleU >= 0.90) {
        targetGlide = 1 - smoothstep01((cycleU - 0.90) / 0.10);
      }
      const prevBlend = c.glideBlend ?? targetGlide;
      const glideBlend = prevBlend + (targetGlide - prevBlend) * 0.18;
      c.glideBlend = glideBlend;

      // Altitude undulation synced directly to the flap-glide cycle:
      // climbs steadily during energetic wingbeats (0..0.58), glides smoothly down during soaring (0.58..1.0)
      const cycleArc = Math.sin(cycleU * Math.PI * 2 - 0.85);
      const climbDerivative = Math.cos(cycleU * Math.PI * 2 - 0.85);
      const beatFreq = (c.baseWingSpeed ?? 1.0) * Math.PI * 2;
      const beatHeave = (1 - glideBlend) * Math.sin(time * beatFreq + c.phase * 2.0) * 0.14;
      const thermalDrift = Math.sin(time * 0.45 + c.phase) * 0.32;
      const y = Math.max(4.2, Math.min(9.8, c.altitude + cycleArc * 0.68 + thermalDrift + beatHeave));

      c.group.position.set(nx, y, nz);
      c.group.rotation.y = Math.atan2(vx, vz);

      if (c.visualRoot) {
        // Bank roll proportional to actual path curvature (deeper graceful bank while gliding!)
        const glideBankBoost = 1 + glideBlend * 0.35;
        const targetBank = THREE.MathUtils.clamp(signedCurvature * 4.4 * glideBankBoost, -0.52, 0.52);
        const microThermalRoll = glideBlend * Math.sin(time * 1.9 + c.phase) * 0.045;
        c.visualRoot.rotation.z = THREE.MathUtils.lerp(
          c.visualRoot.rotation.z,
          targetBank + microThermalRoll,
          0.16
        );

        // Smooth aerodynamic pitch synced to climb/glide slope + subtle wingbeat counter-pitch
        const beatPitch = (1 - glideBlend) * Math.cos(time * beatFreq + c.phase * 2.0) * 0.04;
        const targetPitch = THREE.MathUtils.clamp(-climbDerivative * 0.15 + beatPitch, -0.24, 0.24);
        c.visualRoot.rotation.x = THREE.MathUtils.lerp(c.visualRoot.rotation.x, targetPitch, 0.16);
      }

      // Cross-fade skeletal Fly and Glide clips smoothly
      if (c.flyAction && c.glideAction && c.glideAction !== c.flyAction) {
        const baseSpeed = c.baseWingSpeed ?? 1.0;
        // Slightly brisker beats while climbing, calmer as transitioning to soar
        const climbBoost = 0.96 + Math.max(0, climbDerivative) * 0.16;
        c.flyAction.setEffectiveTimeScale(baseSpeed * climbBoost);
        c.flyAction.setEffectiveWeight(1 - glideBlend);
        c.glideAction.setEffectiveWeight(glideBlend);
      } else if (c.flyAction) {
        const baseSpeed = c.baseWingSpeed ?? 1.0;
        c.flyAction.setEffectiveTimeScale(baseSpeed * (1 - glideBlend * 0.68));
      }

      // Procedural fallback wings (visible only if GLB unavailable)
      const flapAmp = THREE.MathUtils.lerp(0.58, 0.09, glideBlend);
      const flap = Math.sin(time * beatFreq + c.phase * 2.0) * flapAmp + glideBlend * 0.14;
      c.leftWing.rotation.z = flap;
      c.rightWing.rotation.z = -flap;
    } else {
      // Lively perched crow: occasional crisp hop + alert head/body reorientation between calm pauses
      const hopCycle = ((time * 0.42 + c.phase * 0.7) % 1 + 1) % 1;
      const hop = hopCycle > 0.86 ? Math.sin(((hopCycle - 0.86) / 0.14) * Math.PI) : 0;
      const lookStep = Math.sin(time * 0.58 + c.phase) * 0.48 + Math.sin(time * 1.45 + c.phase * 1.7) * 0.22;
      c.group.position.y = c.altitude + hop * 0.26;
      c.group.rotation.y = c.phase + lookStep;
      if (c.visualRoot) {
        // Subtle curious body lean and crisp hop tilt
        c.visualRoot.rotation.x = -hop * 0.18 + Math.sin(time * 1.2 + c.phase) * 0.03;
        c.visualRoot.rotation.z = Math.sin(time * 0.95 + c.phase * 1.3) * 0.045;
      }
      c.leftWing.rotation.z = 0.45 - hop * 0.55;
      c.rightWing.rotation.z = -0.45 + hop * 0.55;
    }
  }
}

const gullWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.58, metalness: 0.04 });
const gullMantleMat = new THREE.MeshStandardMaterial({ color: 0xcbd2dc, roughness: 0.62, metalness: 0.04 });
const gullBeakMat = new THREE.MeshStandardMaterial({ color: 0xe8b53a, roughness: 0.48, metalness: 0.08 });

/**
 * Spawns animated white Ring-billed Gulls gliding along the Lake Aleister shoreline,
 * boardwalk, and wooden pier (`public/models/shoreline_gull.glb` with `Fly` skeletal clip).
 */
export function createShorelineGulls(count = 7): AmbientCrow[] {
  const gulls: AmbientCrow[] = [];
  const shorelineAnchors: [number, number, number, number][] = [
    [14, 128, 17.5, 6.4],   // Lake Aleister Pier & Barnaby's fishing line
    [-26, 124, 19.0, 7.6],  // Central Harbourfront Quay
    [62, 126, 20.5, 7.1],   // Eastern Promenade & Esplanade
    [-86, 122, 18.5, 8.2],  // Western Waterfront & Esquire Carver's boardwalk
    [132, 128, 21.0, 8.8],  // Eastern Portlands & Bluffs rim
    [-156, 124, 19.5, 7.9], // Humber Bay Western Pier
    [198, 126, 18.0, 8.4],  // Scarborough Bluffs Shoreline
    [-212, 122, 17.5, 7.4]  // Far West Breakwater
  ];

  for (let i = 0; i < count; i++) {
    const [cx, cz, radius, altitude] = shorelineAnchors[i % shorelineAnchors.length];
    const group = new THREE.Group();
    const visualRoot = new THREE.Group();

    // Crisp white low-poly gull fallback (hidden as soon as shoreline_gull.glb attaches)
    const body = new THREE.Mesh(sharedCrowBodyGeo, gullWhiteMat);
    body.scale.set(0.82, 0.72, 1.72);
    const head = new THREE.Mesh(sharedCrowHeadGeo, gullWhiteMat);
    head.position.set(0, 0.14, 0.36);
    const beak = new THREE.Mesh(sharedCrowBeakGeo, gullBeakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.12, 0.56);
    const tail = new THREE.Mesh(sharedCrowTailGeo, gullWhiteMat);
    tail.position.set(0, 0.02, -0.48);
    const leftWing = new THREE.Mesh(sharedCrowWingGeo, gullMantleMat);
    leftWing.position.set(-0.48, 0.08, 0.02);
    leftWing.scale.set(1.25, 1, 1.08);
    leftWing.userData.dynamic = true;
    const rightWing = new THREE.Mesh(sharedCrowWingGeo, gullMantleMat);
    rightWing.position.set(0.48, 0.08, 0.02);
    rightWing.scale.set(1.25, 1, 1.08);
    rightWing.userData.dynamic = true;

    const fallbackParts = new THREE.Group();
    fallbackParts.add(body, head, beak, tail, leftWing, rightWing);
    visualRoot.add(fallbackParts);
    group.add(visualRoot);

    const hit = new THREE.Mesh(sharedCrowHitGeo, sharedInvisibleHitMat);
    hit.scale.set(0.9, 0.48, 0.62);
    group.add(hit);
    group.userData.interactType = 'shoreline_gull';

    const phase = i * 1.37 + 0.4;
    group.position.set(cx + Math.cos(phase) * radius, altitude, cz + Math.sin(phase) * radius * 0.52);

    const gull: AmbientCrow = {
      group,
      visualRoot,
      leftWing,
      rightWing,
      flying: true,
      centerX: cx,
      centerZ: cz,
      radius,
      altitude,
      speed: 0.22 + (i % 4) * 0.045,
      phase,
      orbitDir: i % 2 === 0 ? 1 : -1,
      orbitEccentricity: 0.44 + (i % 3) * 0.08, // Wider east-west sweeps right along the shoreline
      orbitWobble: 0.09 + (i % 3) * 0.025,
      glideCyclePeriod: 6.4 + (i % 4) * 1.15,
      glidePhase: i * 1.9,
      baseWingSpeed: 0.88 + (i % 3) * 0.11,
      glideBlend: 0
    };
    gulls.push(gull);

    void tryAttachGlbModel('shoreline_gull', visualRoot, {
      targetHeight: 0.56,
      maxExtent: 2.35,
      hideFallbackChildren: true
    }).then((attached) => {
      if (!attached || attached.actions.length === 0) return;
      const flyClip =
        attached.actions.find((a) => /fly|flap|wing/i.test(a.getClip().name)) ?? attached.actions[0];
      gull.flyAction = flyClip;
      const dur = flyClip.getClip().duration;
      flyClip.reset();
      if (dur > 0) flyClip.time = ((i * 0.37) % 1) * dur;
      flyClip.setEffectiveTimeScale(gull.baseWingSpeed ?? 0.92);
      flyClip.setEffectiveWeight(1);
      flyClip.play();
    });
  }

  return gulls;
}
