import type { BuildingId, NpcSpec } from '../types/game';
import type { ModelSlotId } from '../scene/ModelRegistry';

export interface IndoorResidentSpec extends NpcSpec {
  buildingId: BuildingId;
  modelSlot: ModelSlotId;
  indoorX: number;
  indoorZ: number;
  indoorRotY: number;
}

/**
 * 28 unique, colorful indoor resident NPCs — 2 distinct inhabitants for EVERY
 * ONE of Toronno's 14 enterable buildings. Each resident uses a different
 * low-poly 3D model variant and color scheme from the building's main NPC,
 * giving every house a distinct cast and atmosphere.
 */
export const INDOOR_RESIDENTS: IndoorResidentSpec[] = [
  // 1. Spadina Wizard-Overgarment Sweatshop
  {
    id: 'resident_sweatshop_clara',
    name: 'Clara Spindle-Stitch',
    title: 'Midnight Hem-Cutter of Row Four',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_humber_mill',
    districtId: 'spadina',
    x: -66,
    z: 42,
    robeColor: '#6e2c26',
    accentColor: '#e6a84c',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_9',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.65,
    greeting:
      'Keep your scissors tucked, Dillon—Malachi just counted the brass thimbles twice and accused the steam-iron of unionizing.',
    ambientLines: [
      'Thirty-six velvet hoods sewn since dusk, and not one mage left a tip in actual silver.',
      'If I have to embroider one more tiny unicursal hexagram on a size-XXL cape collar, I am switching to knitting socks.'
    ],
    dialogueTopics: [
      {
        id: 'clara_cloaks',
        label: 'Ask whose cloak she is hemming right now',
        reply:
          'Some self-important astral broker from Bay Street who wanted pockets deep enough to smuggle an owl, three ledgers, and an unfeathered drumstick. I lined the left lapel with amber thread so it catches the streetlamp mist.',
        quote: {
          text: 'Every man and every woman is a star.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:3'
        }
      },
      {
        id: 'clara_dillon',
        label: 'Ask how she survives the twelve-hour shifts',
        reply:
          'Peppermint tea, quiet gossip, and pretending the clacking bobbins are a slow folk guitar. Honestly, Dillon, you look like you have bigger mysteries waiting outside this brick loft.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_sweatshop_othello',
    name: 'Othello Chalk-Mark',
    title: 'Pattern-Chalk Apprentice & Bobbin Philosopher',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_humber_mill',
    districtId: 'spadina',
    x: -66,
    z: 42,
    robeColor: '#26424a',
    accentColor: '#d9984a',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_8',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.8,
    greeting:
      'Look at this tailoring chalk, Dillon—pure gypsum from the northern ridge. Draw a cloak shoulder too wide and you accidentally summon a minor breeze.',
    ambientLines: [
      'Measure twice, banish once. That is what my grandmother told me on Spadina.',
      'Notice how the orange floor-lamps make the raw linen look almost royal.'
    ],
    dialogueTopics: [
      {
        id: 'othello_geometry',
        label: 'Ask about sacred geometry in coat patterns',
        reply:
          'Every gusset is a triangle, every cuff is a circle, and every collar is a solar yoke. Half the wizards in Toronno think their power comes from Latin, when it is actually our bias-cut drape doing the heavy lifting.'
      },
      {
        id: 'othello_rumors',
        label: 'Ask what he heard from the couriers',
        reply:
          'A courier from Casa Loma swore the northern escarpment is humming louder tonight, and somebody left brass candlesticks burning all down Queen West.'
      }
    ],
    assignedCardIds: []
  },

  // 2. The Citadel
  {
    id: 'resident_citadel_lyra',
    name: 'Lyra Astrolabe',
    title: 'Sky-Deck Meridian Watcher',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_humber_landing',
    districtId: 'harbourfront',
    x: -34,
    z: 84,
    robeColor: '#1f3666',
    accentColor: '#f5d25c',
    hatStyle: 'crown',
    modelSlot: 'npc_variant_10',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.72,
    greeting:
      'From up here the whole crimson grid of Toronno reads like a brass astrolabe laid flat on black velvet. Even the streetcars look like tiny red planets.',
    ambientLines: [
      'Keep your lantern steady near the glass; the lake wind hums right through the steel ribs.',
      'Cynocephalus stole my brass dividers again and used them to measure his own tail.'
    ],
    dialogueTopics: [
      {
        id: 'lyra_skyline',
        label: 'Ask what she sees across the distant edges of the city',
        reply:
          'Lanterns all the way out past High Park to the west and the Scarborough Bluffs to the east. Old philosophers keep pacing the outer edges like moths circling the rim of a saucer.'
      },
      {
        id: 'lyra_tahuti',
        label: 'Ask what it is like working under Brother Tahuti',
        reply:
          'He speaks in dazzling riddles until midnight, then forgets where he put his reading spectacles. Mercury rules brilliance and misplaced keys in equal measure.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_citadel_cassian',
    name: 'Cassian Elevator-Bell',
    title: 'Brass Lift Attendant of the 114th Floor',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_humber_landing',
    districtId: 'harbourfront',
    x: -34,
    z: 84,
    robeColor: '#362754',
    accentColor: '#e0b04f',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_4',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.95,
    greeting:
      'Going up to Kether or back down to damp cobblestones, friend? Mind the bronze gate—it swings left whenever Mercury goes retrograde.',
    ambientLines: [
      'One hundred and fourteen storeys of obsidian elevator shaft, and the muzak is still just wind whistling in D minor.',
      'I polish the gold rail every hour so the initiates can see their own eyebrows before facing the Magus.'
    ],
    dialogueTopics: [
      {
        id: 'cassian_lift',
        label: 'Ask why the Citadel feels taller inside than out',
        reply:
          'Optical mesmerism and deep cobalt marble. Architects in Toronno discovered years ago that dark indigo walls add three invisible storeys to anyone’s humility.'
      }
    ],
    assignedCardIds: []
  },

  // 3. Union Crypt
  {
    id: 'resident_crypt_silas',
    name: 'Silas Punch-Ticket',
    title: 'Subterranean Conductor of Platform Minus-Nine',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_high_park_lodge',
    districtId: 'financial',
    x: 8,
    z: 84,
    robeColor: '#1b3f52',
    accentColor: '#69c2e8',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_6',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.55,
    greeting:
      'Tickets, talismans, or unfinished regrets—hold them under the cyan gaslamp so I can punch a tidy crescent right through the center.',
    ambientLines: [
      'The 00:47 express to Oblivion is delayed four minutes due to mystical leaf-mulch on the rails.',
      'Mind the puddles near the marble benches; Lake Aleister leaks straight through the foundation mortar.'
    ],
    dialogueTopics: [
      {
        id: 'silas_trains',
        label: 'Ask where the midnight trains beneath Union Crypt go',
        reply:
          'Half of them loop out to the Humber Mist Promenade and the eastern bluffs; the other half circle quietly beneath Queen’s Park waiting for somebody to finish the Major Trumps.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_crypt_marta',
    name: 'Marta Lost-Luggage',
    title: 'Archivist of Unclaimed Trunks & Wet Umbrellas',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_high_park_lodge',
    districtId: 'financial',
    x: 8,
    z: 84,
    robeColor: '#28364a',
    accentColor: '#90d4e6',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_5',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.75,
    greeting:
      'Careful around those steamer trunks, tailor—one of them contains seventeen brass pendulums left behind by a hurried Viennese hypnotist in 1923.',
    ambientLines: [
      'Everyone forgets their umbrella when descending into an inverted railway cathedral.',
      'Blue lantern-light keeps the damp velvet from turning moody.'
    ],
    dialogueTopics: [
      {
        id: 'marta_trunks',
        label: 'Ask what strange things turn up in lost luggage',
        reply:
          'Pocket editions of Liber 777, velvet blindfolds, three silver pocket-watches stopped at 4:18, and once an entire crate of spotless vegetarian turnips addressed to "The Abyss, c/o Bay Street."'
      }
    ],
    assignedCardIds: []
  },

  // 4. Osgoode Hall of Ma'at
  {
    id: 'resident_osgoode_percival',
    name: 'Percival Quill-Weigher',
    title: 'Junior Bailiff of the Ostrich Feather',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_high_park_south',
    districtId: 'financial',
    x: -10,
    z: 14,
    robeColor: '#1d4d3e',
    accentColor: '#7be3a8',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_8',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.7,
    greeting:
      'Hush, please—do not rattle your keys near the emerald bench. Justice Ma’at is calibrating the brass balance-pan to the ten-thousandth of a scruple.',
    ambientLines: [
      'A heavy conscience tips the scale; a well-pressed tunic does not, though green wool helps.',
      'We have ninety-four pending appeals from Bay Street brokers claiming gravity is unconstitutional.'
    ],
    dialogueTopics: [
      {
        id: 'percival_feather',
        label: 'Ask how the Ostrich Feather stays so crisp',
        reply:
          'Pure mathematical exactness and zero sentimentality. As Crowley wrote of Atu VIII, Nature is not kindly—Nature is exact. Also we keep it in a cedar drawer with dry lavender.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_osgoode_nadia',
    name: 'Nadia Parchment-Seal',
    title: 'Notary of Equitable Covenants',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_high_park_south',
    districtId: 'financial',
    x: -10,
    z: 14,
    robeColor: '#2c5448',
    accentColor: '#d9c566',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_10',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.75,
    greeting:
      'Welcome to the jade-marble chamber, Dillon. Every lamp here burns pale verdigris so nobody can smuggle crimson melodrama into a courtroom.',
    ambientLines: [
      'Sign in duplicate, breathe in equilibrium, and never promise a daemon compound interest.',
      'The emerald runner carpet was woven to calm litigants before their cross-examination.'
    ],
    dialogueTopics: [
      {
        id: 'nadia_cases',
        label: 'Ask about the strangest docket tonight',
        reply:
          'Ignis the Dragon filed a three-hundred-page brief arguing that sulfur fumes count as municipal heating. Ma’at adjourned the hearing until he produces a receipt.'
      }
    ],
    assignedCardIds: []
  },

  // 5. Queen West Velvet Salon
  {
    id: 'resident_salon_celeste',
    name: 'Céleste Bow-String',
    title: 'Nocturnal Cellist of the Crimson Parlor',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_roncesvalles_parlor',
    districtId: 'queen_west',
    x: -74,
    z: 16,
    robeColor: '#6b162a',
    accentColor: '#ff708d',
    hatStyle: 'crown',
    modelSlot: 'npc_variant_9',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.72,
    greeting:
      'Step softly across the rose-crimson carpet, sweet tailor. One slow drone on the C-string makes every decanter in this salon shimmer like ruby wine.',
    ambientLines: [
      'Velvet absorbs fear and amplifies laughter—Madame Babalon chose the burgundy drapes herself.',
      'Do you smell clove, rosewater, and warm beeswax? That is how a parlor ought to breathe.'
    ],
    dialogueTopics: [
      {
        id: 'celeste_music',
        label: 'Ask why the salon feels warmer than the streets outside',
        reply:
          'Because nobody here apologizes for being alive. Outside on Queen West everyone clutches their collar against the mist; inside, the scarlet candles remind your pulse to dance.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_salon_julian',
    name: 'Julian Baquet-Tuner',
    title: 'Mesmeric Harpist & Rose-Velvet Host',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_roncesvalles_parlor',
    districtId: 'queen_west',
    x: -74,
    z: 16,
    robeColor: '#4f142e',
    accentColor: '#f2b866',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_4',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.82,
    greeting:
      'A splendid evening for Animal Magnetism, Dillon! Care to admire the gilt mirror? It only flatters people who have stopped lying to themselves.',
    ambientLines: [
      'Our rosewood armchairs were upholstered in plum velvet specifically for dramatic sighs.',
      'Tell Dr. Mesmer-Eyes his magnetic rods are still humming in the coat-check.'
    ],
    dialogueTopics: [
      {
        id: 'julian_hypnosis',
        label: 'Ask whether Mesmerism and Magick are the same art',
        reply:
          'Half the philosophers out on the city edges argue themselves hoarse over that very question. Here in the salon, we just pour hibiscus tea and watch whose eyes dilate first.'
      }
    ],
    assignedCardIds: []
  },

  // 6. Kensington Wax-Foundry & Arcane Supplies
  {
    id: 'resident_wax_barnabas',
    name: 'Barnabas Tallow-Dip',
    title: 'Master Beeswax Chandler & Wick-Braider',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_parkdale_garret',
    districtId: 'kensington',
    x: -44,
    z: -14,
    robeColor: '#5c3b1a',
    accentColor: '#ffbe4f',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_5',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.62,
    greeting:
      'Mind the warm dipping-vats, Dillon! Golden Kensington beeswax smells ten times sweeter than Bay Street sulfur and burns cleanly through any banishing.',
    ambientLines: [
      'A crooked wick ruins a serene meditation; braid three cotton strands clockwise for steady flame.',
      'We do not cook meat in this apothecary—only pure amber wax, cedar resin, and saffron ink.'
    ],
    dialogueTopics: [
      {
        id: 'barnabas_candles',
        label: 'Ask what kind of candles sell fastest in Toronno',
        reply:
          'Honey-gold tapers for concentration, violet cones for dreaming, and thick ochre pillars for people who keep losing their housekeys in the red puddles.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_wax_mira',
    name: 'Mira Lodestone',
    title: 'Curiosities Clerk & Compass-Calibrator',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_parkdale_garret',
    districtId: 'kensington',
    x: -44,
    z: -14,
    robeColor: '#3d4a28',
    accentColor: '#f2c15a',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_7',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.78,
    greeting:
      'Do not hold any lodestones near your phone, Dillon—it scrambles FinsterGram into pure static and makes every black cat photo face magnetic north.',
    ambientLines: [
      'Shelves stacked with amber jars, brass scales, and dried rosemary from Kensington.',
      'Dr. Jung-Quack keeps labeling every drawer "Archetype Pending."'
    ],
    dialogueTopics: [
      {
        id: 'mira_curios',
        label: 'Ask about the oddest item on the back shelf',
        reply:
          'A pocket compass whose needle ignores the Arctic and points straight at whichever bookstore in Toronno currently has a marked-down copy of The Book of Lies.'
      }
    ],
    assignedCardIds: []
  },

  // 7. Distillery Alchemical Crucible
  {
    id: 'resident_crucible_balthazar',
    name: 'Balthazar Bellows',
    title: 'Copper-Alembic Stoker & Soot-Apprentice',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_forest_hill_study',
    districtId: 'distillery',
    x: 94,
    z: 60,
    robeColor: '#5c2416',
    accentColor: '#ff7d3b',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_7',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.6,
    greeting:
      'Watch your hems around the copper stills, tailor! Ignis just sneezed a turquoise spark and caramelized three barrels of alchemical dew.',
    ambientLines: [
      'Solve et Coagula—dissolve the stubborn crust, then polish the copper until it glows orange.',
      'Working beside a tax-exempt dragon means you never pay a winter heating bill.'
    ],
    dialogueTopics: [
      {
        id: 'balthazar_alembic',
        label: 'Ask what is bubbling inside the copper crucibles',
        reply:
          'First distillation: rainwater off the Distillery bricks. Second: rose-ash and cardamom. Third: whatever turns raw leaden exhaustion into golden stubbornness.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_crucible_vespa',
    name: 'Vespa Retort',
    title: 'Glassblower of the Hermetic Furnaces',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_forest_hill_study',
    districtId: 'distillery',
    x: 94,
    z: 60,
    robeColor: '#3d2820',
    accentColor: '#f5a142',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_1',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.7,
    greeting:
      'Molten amber glass listens to calm breath, Dillon. Panic for half a second and your pelican-flask turns into a lumpy potato.',
    ambientLines: [
      'Every flask here is blown to withstand both fiery Mars and watery Scorpio.',
      'The terracotta brick glow makes this the coziest forge east of Yonge.'
    ],
    dialogueTopics: [
      {
        id: 'vespa_vitriol',
        label: 'Ask what V.I.T.R.I.O.L. means to a glassblower',
        reply:
          'Visit the interior of the kiln, rectify the bubble, and you find a clear vessel that won’t crack when you pour starlight into it.'
      }
    ],
    assignedCardIds: []
  },

  // 8. St. Lawrence Star-Cistern
  {
    id: 'resident_cistern_thalassa',
    name: 'Thalassa Mirror-Pool',
    title: 'Constellation Reader of the Sunken Basin',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_dupont_atelier',
    districtId: 'st_lawrence',
    x: 62,
    z: 68,
    robeColor: '#19355c',
    accentColor: '#78c6ff',
    hatStyle: 'crown',
    modelSlot: 'npc_variant_3',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.65,
    greeting:
      'Do not toss copper pennies into the cistern, Dillon—the ripples bend Orion’s belt into a question mark and confuse Keeper Heh.',
    ambientLines: [
      'Look into the cobalt basin: it shows the sky as it looked three hundred years before Toronno had streetlamps.',
      'Silver-blue lanterns reflect cleanest off still limestone.'
    ],
    dialogueTopics: [
      {
        id: 'thalassa_stars',
        label: 'Ask why stars appear underwater here',
        reply:
          'Because Nuit is infinite space, and infinite space does not mind being inverted beneath a market hall roof. What is above ripples gently below.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_cistern_orion',
    name: 'Orion Echo-Well',
    title: 'Acoustician of the Subterranean Arches',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_dupont_atelier',
    districtId: 'st_lawrence',
    x: 62,
    z: 68,
    robeColor: '#212b4d',
    accentColor: '#a6d8ff',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_2',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.82,
    greeting:
      'Whisper a single note toward the azure urns and count to four—the cistern answers back in a chord no choir could ever rehearse.',
    ambientLines: [
      'A single water-drop here rings for nearly seven seconds.',
      'Cold stone, sapphire tiles, and peaceful quiet—my favorite room in St. Lawrence.'
    ],
    dialogueTopics: [
      {
        id: 'orion_echo',
        label: 'Ask what echoes linger longest in the vault',
        reply:
          'Honest sighs and gentle guitar harmonics. Pompous speeches collapse into muddy splashes before they even reach the far pillar.'
      }
    ],
    assignedCardIds: []
  },

  // 9. St. James Secret Nave
  {
    id: 'resident_nave_augustine',
    name: 'Brother Augustine Pipe-Reed',
    title: 'Organ-Tuner of the Violet Transept',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_lawrence_observatory',
    districtId: 'st_lawrence',
    x: 62,
    z: 40,
    robeColor: '#3a224f',
    accentColor: '#e0b35a',
    hatStyle: 'mitre',
    modelSlot: 'npc_variant_6',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.58,
    greeting:
      'Tread lightly past the third oak pew, Dillon. The thirty-two-foot bass pipe vibrates even when nobody touches the pedals—pure Harpocratic resonance.',
    ambientLines: [
      'Purple stained glass turns even midnight moonlight into warm amethyst.',
      'Friar Vau communicates mostly by tapping a single brass tuning-fork.'
    ],
    dialogueTopics: [
      {
        id: 'augustine_organ',
        label: 'Ask why the secret nave plays no loud hymns',
        reply:
          'Because Silence is the equilibrium of Perfection. Our finest stop on the console is called Vox Silentii—pull it out and the whole nave grows calm enough to hear your own True Will.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_nave_genevieve',
    name: 'Sister Genevieve Censer',
    title: 'Keeper of Frankincense & Gilded Reliquaries',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_lawrence_observatory',
    districtId: 'st_lawrence',
    x: 62,
    z: 40,
    robeColor: '#2c1f40',
    accentColor: '#d499f0',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_10',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.78,
    greeting:
      'A curl of olibanum, a lavender taper, and a carved oak bench—rest your feet as long as you wish, wanderer of Spadina.',
    ambientLines: [
      'The violet-gold tapestries were dyed with wild indigo and crushed marigold.',
      'Even the stray cats sit politely on the back pew when the incense rises.'
    ],
    dialogueTopics: [
      {
        id: 'genevieve_incense',
        label: 'Ask about the blend burning in the censers',
        reply:
          'Three parts frankincense, one part myrrh, and a pinch of dried cedar leaf from the ravine—just enough to clear the damp streetcar fog out of your lungs.'
      }
    ],
    assignedCardIds: []
  },

  // 10. Allan Gardens Hermetic Glass-House
  {
    id: 'resident_glasshouse_flora',
    name: 'Flora Nightshade',
    title: 'Nocturnal Botanist of the Emerald Dome',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_st_clair_manse',
    districtId: 'yonge_dundas',
    x: 82,
    z: -24,
    robeColor: '#1b4a32',
    accentColor: '#82eb9e',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_9',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.68,
    greeting:
      'Breathe deeply, Dillon! Warm fern-mist, damp loam, and night-blooming jasmine—the only building in Toronno where the air smells green instead of iron.',
    ambientLines: [
      'The mandrakes hum softly in F major whenever someone compliments their leaves.',
      'Keep your sleeves clear of the pitcher-plants; they adore black wool.'
    ],
    dialogueTopics: [
      {
        id: 'flora_plants',
        label: 'Ask what rare specimens grow under the glass dome',
        reply:
          'Moon-lotus, silver sage, wild fennel, and a potted bay laurel that leans toward whichever initiate tells the fewest lies. All strictly vegetarian, of course!'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_glasshouse_linnaeus',
    name: 'Linnaeus Dew-Catcher',
    title: 'Conservatory Pruner & Herbarium Scribe',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_st_clair_manse',
    districtId: 'yonge_dundas',
    x: 82,
    z: -24,
    robeColor: '#254229',
    accentColor: '#c9e876',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_8',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.75,
    greeting:
      'Look at the jade-green light filtering through the cast-iron ribs. Zain and Solve argue alchemical polarity all night while I quietly water the palms.',
    ambientLines: [
      'Moss grows faster on the north planters because of the harmonic drizzle.',
      'Pressed eucalyptus between tarot cards keeps the edges crisp.'
    ],
    dialogueTopics: [
      {
        id: 'linnaeus_wedding',
        label: 'Ask about the Chemical Wedding of the conservatory',
        reply:
          'Red rose and white lily rooted in the same dark soil—fire and water shaking hands quietly inside a clay pot while the city argues outside.'
      }
    ],
    assignedCardIds: []
  },

  // 11. Casa Loma Obsidian Bastion
  {
    id: 'resident_casaloma_roland',
    name: 'Sir Roland Halberd-Dust',
    title: 'Castellan of the Crimson Tapestry Hall',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_eglinton_conservatory',
    districtId: 'casa_loma_ridge',
    x: -66,
    z: -102,
    robeColor: '#4f1818',
    accentColor: '#e85a4f',
    hatStyle: 'crown',
    modelSlot: 'npc_variant_1',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.62,
    greeting:
      'Stand straight on the basalt flagstones, tailor! You have climbed Davenport Ridge to the Obsidian Bastion, where scarlet banners never droop.',
    ambientLines: [
      'Ninety-eight rooms in this fortress, and Archon Tzaddi still insists on pacing the draughtiest gallery.',
      'The heavy oak banquet table was carved from a single storm-felled cedar.'
    ],
    dialogueTopics: [
      {
        id: 'roland_fortress',
        label: 'Ask about the secret tunnels beneath Casa Loma',
        reply:
          'One tunnel runs to the stables, one runs to the Annex bookshelves, and the third allegedly emerges right behind a vegetarian beet stand in Kensington.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_casaloma_elspeth',
    name: 'Lady Elspeth Rampart',
    title: 'Heraldic Banner-Weaver of the Escarpment',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_eglinton_conservatory',
    districtId: 'casa_loma_ridge',
    x: -66,
    z: -102,
    robeColor: '#361a24',
    accentColor: '#f2b84b',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_10',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.8,
    greeting:
      'Ah, a fellow weaver of Spadina! Admire the gold-and-scarlet standards hanging from our rafters—double-stitched against northern ridge gales.',
    ambientLines: [
      'A sovereign fortress deserves iron chandeliers and bold vermilion wool.',
      'From the upper parapet you can spot philosophers wandering all the way along Eglinton.'
    ],
    dialogueTopics: [
      {
        id: 'elspeth_will',
        label: 'Ask what Sovereign Will looks like up on the ridge',
        reply:
          'Not shouting at servants, Dillon—merely refusing to shrink when the wind slams the oak doors shut.'
      }
    ],
    assignedCardIds: []
  },

  // 12. ROM Crystal Vault
  {
    id: 'resident_rom_khnum',
    name: 'Dr. Khnum Cartouche',
    title: 'Epigrapher of the Amethyst Vitrines',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_yorkville_mews',
    districtId: 'bloor_yorkville',
    x: -10,
    z: -74,
    robeColor: '#34265c',
    accentColor: '#b494ff',
    hatStyle: 'nemes',
    modelSlot: 'npc_variant_3',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.66,
    greeting:
      'Please do not press your nose against the violet display glass, Dillon—the Faience scarabs get terribly self-conscious when stared at.',
    ambientLines: [
      'Amethyst uplighting preserves the painted gesso on Dynasty XXVI cedar steles.',
      'Curator-Priestess Brenda insists every plinth be aligned to the equinoctial sunrise.'
    ],
    dialogueTopics: [
      {
        id: 'khnum_stele',
        label: 'Ask about the Stele of Revealing in this vault',
        reply:
          'Wood, painted plaster, Nuit arching overhead in starry azure, Ra-Hoor-Khuit enthroned, and Ankh-af-na-Khonsu raising his hands—small enough to carry under one arm, heavy enough to tilt a whole century.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_rom_selene',
    name: 'Selene Vitrine-Guard',
    title: 'Night Docent of the Crystal Prism',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_yorkville_mews',
    districtId: 'bloor_yorkville',
    x: -10,
    z: -74,
    robeColor: '#252147',
    accentColor: '#e3a6ff',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_4',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.78,
    greeting:
      'Good evening! Museum admission after midnight is one quiet question and zero flash photography.',
    ambientLines: [
      'The lavender-and-gold marble reflects the faceted crystal walls like an inside-out geode.',
      'Whenever the Bloor streetcar passes outside, the bronze sistrum in Case 4 chimes once.'
    ],
    dialogueTopics: [
      {
        id: 'selene_paroketh',
        label: 'Ask about the Veil of Paroketh',
        reply:
          'We hang violet velvet behind the central gallery to symbolize it—a thin curtain between tidy daylight scholarship and whatever makes your hair stand up at 3 a.m.'
      }
    ],
    assignedCardIds: []
  },

  // 13. Philosopher's Walk Cloister
  {
    id: 'resident_cloister_diotima',
    name: 'Diotima Margin-Note',
    title: 'Folio-Annotator of the Amber Reading Room',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_rosedale_vicarage',
    districtId: 'uoft',
    x: -44,
    z: -48,
    robeColor: '#3f3622',
    accentColor: '#e8cc7a',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_10',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.7,
    greeting:
      'Pull up a leather armchair beneath the parchment lamps, Dillon. Out on the street the philosophers shout; in here we only underline passages aggressively in pencil.',
    ambientLines: [
      'Warm ochre lamplight and cedar bookshelves—what else does a solitary scholar need?',
      'Herr Zarathustra keeps leaving alpine edelweiss pressed inside our Spin-Oozer volumes.'
    ],
    dialogueTopics: [
      {
        id: 'diotima_library',
        label: 'Ask why so many philosophers left the downtown core',
        reply:
          'Too many clanging streetcars near Spadina! Half of them packed their tweed scarves and wandered out to the far edges of Toronno—High Park, Forest Hill, and the Bluffs—where a thinker can pace undisturbed.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_cloister_erasmus',
    name: 'Erasmus Footnote',
    title: 'Keeper of the Warm Green Bankers’ Lamps',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_rosedale_vicarage',
    districtId: 'uoft',
    x: -44,
    z: -48,
    robeColor: '#29382c',
    accentColor: '#d9c275',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_2',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.76,
    greeting:
      'Shh—listen to the oak floorboards creak. Every shelf here holds commentaries on commentaries on dreams somebody had in 1894.',
    ambientLines: [
      'Olive-slate stone, honey oak, and a teapot that never quite goes cold.',
      'If you ever open your own bookstore, Dillon, promise me you will keep a quiet reading corner like this.'
    ],
    dialogueTopics: [
      {
        id: 'erasmus_truth',
        label: 'Ask if the Truth is hidden on one of these shelves',
        reply:
          'Truth—maybe! Though every time a graduate student thinks they found it on page 418, someone discovers a witty footnote on page 419 overturning the whole thesis.'
      }
    ],
    assignedCardIds: []
  },

  // 14. Harbourfront Chapel of Shapes & Miracles
  {
    id: 'resident_chapel_marina',
    name: 'Marina Votive-Flame',
    title: 'Pier-Chapel Candle-Keeper & Geometrician',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_danforth_lantern',
    districtId: 'harbourfront',
    x: -14,
    z: 95,
    robeColor: '#23425c',
    accentColor: '#ffd470',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_5',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.65,
    greeting:
      'Step in out of the lake-spray, Dillon! Warm golden wax, cerulean pier-wood, and three hundred little votive cups humming like harbour buoys.',
    ambientLines: [
      'Sailors leave brass polyhedra on the sill for calm water and dry boots.',
      'Dr. Mesmer-Eyes insists the lake breeze carries twice the vital fluid after midnight.'
    ],
    dialogueTopics: [
      {
        id: 'marina_shapes',
        label: 'Ask why this chapel collects sacred geometric shapes',
        reply:
          'A clean dodecahedron or golden spiral settles a restless mind faster than any sermon. Look at the warm ochre-and-cerulean light here—even wet socks feel forgivable.'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'resident_chapel_jonah',
    name: 'Jonah Ferry-Bell',
    title: 'Retired Harbour Bell-Ringer & Tea-Brewer',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_danforth_lantern',
    districtId: 'harbourfront',
    x: -14,
    z: 95,
    robeColor: '#3b3222',
    accentColor: '#7dc9e8',
    hatStyle: 'tophat',
    modelSlot: 'npc_gothic_2',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: -0.78,
    greeting:
      'Ahoy, tailor! Warm your knuckles near the brass brazier. If you hear a distant foghorn, that is just the midnight barge rounding the island shoals.',
    ambientLines: [
      'A tiny chapel on the black quay—warm amber inside, endless indigo water outside.',
      'Small miracles happen best when nobody announces them with trumpets.'
    ],
    dialogueTopics: [
      {
        id: 'jonah_harbour',
        label: 'Ask about the southern waterfront beyond the chapel',
        reply:
          'Walk further south along the new Islands Ferry Esplanade when you have a moment—a couple of wonderfully stubborn ancient philosophers have set up camp right by the pier lamps.'
      }
    ],
    assignedCardIds: []
  },

  // =========================================================================
  // FAMOUS HISTORICAL, LITERARY, ART & SCIENCE PARODY RESIDENTS (1 PER BUILDING)
  // =========================================================================

  // 1. Spadina Wizard-Overgarment Sweatshop
  {
    id: 'resident_sweatshop_dick_hems',
    name: 'Charles Dick-Hems',
    title: 'Midnight Overtime Chronicler of Spadina',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_riverdale_manse',
    districtId: 'spadina',
    x: -66,
    z: 42,
    robeColor: '#3b2420',
    accentColor: '#e8b45a',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_4',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.45,
    greeting:
      'It was the wettest of shifts, it was the velvetiest of shifts! Please, Dillon, hold your thimble still while I sketch Foreman Malachi as an allegory of Saturn in Malkuth.',
    ambientLines: [
      'Tau equals 400 and spells Saq, meaning sackcloth. Clearly my tailor ledger is a work of high Qabalah.',
      'Please sir, may I have some more beeswax for this stubborn cuff seam?',
      'Three ghosts visited Row Four last night, and all three complained about the lukewarm kettle.'
    ],
    dialogueTopics: [
      {
        id: 'dick_hems_universe',
        label: 'Ask why he calls the sweatshop Atu XXI, The Universe',
        reply:
          'Path 32 is Tau, Saturn and Earth, Atu XXI The Universe, where every stitch grounds the Tree in Malkuth. Dillon: "Or maybe Malachi just forgot to turn up the radiator." Dick-Hems: "Nonsense! A cold radiator is pure Saturnian discipline, and I am putting your damp collar in Chapter Nine!"',
        quote: {
          text: 'Every intentional act is a Magical Act.',
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice, Introduction'
        }
      },
      {
        id: 'dick_hems_malachi',
        label: 'Ask about his novel starring Foreman Malachi',
        reply:
          'I am calling it Great Expectorations of Velvet, featuring a clerk who weighs overtime in Ten of Wands, Saturn in Sagittarius. Dillon: "If Malachi reads that, he will dock both of our breaks." Dick-Hems: "Splendid! Nothing sells serialized chapters like an angry foreman waving wool shears!"'
      },
      {
        id: 'dick_hems_soup',
        label: 'Ask what he keeps scribbling on his cuff',
        reply:
          'A recipe for parsnip soup paired with the 400 Worlds of Glory! Dillon: "Wait, you are writing a soup recipe in Hebrew gematria?" Dick-Hems: "Naturally. Malkuth equals 496, and good soup is the sole miracle keeping Spadina knees from rattling!"'
      }
    ],
    assignedCardIds: []
  },

  // 2. The Citadel
  {
    id: 'resident_citadel_da_vinkey',
    name: 'Leonardo da Vin-Key',
    title: 'Mirror-Script Lift Mechanic of The Citadel',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_riverdale_manse',
    districtId: 'harbourfront',
    x: -34,
    z: 84,
    robeColor: '#243554',
    accentColor: '#f2c85b',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_2',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: 0.75,
    greeting:
      'Hold this brass mirror beside my notebook so you can read my backwards handwriting, tailor! I just sketched a flapping glider to leap straight from this glass deck to the Toronno Islands!',
    ambientLines: [
      'Path 12 is Beth, Mercury, Atu I The Magus. Notice how the brass elevator cable hums in exact harmonic thirds.',
      'Cynocephalus chewed the left wing off my ornithopter blueprint, which frankly improved its aerodynamics.',
      'One pulley for Kether, one counterweight for Binah, and zero grease on my velvet sleeves.'
    ],
    dialogueTopics: [
      {
        id: 'da_vinkey_magus',
        label: 'Ask how an elevator pulley relates to Atu I, The Magus',
        reply:
          'Beth means House and carries Mercury between Kether and Binah, juggling Wand, Cup, Sword, and Disk like four brass gears. Dillon: "Wait, did you just unscrew the elevator brake to build a wooden wing?" Da Vin-Key: "Relax! I only borrowed two tiny bolts, and Brother Tahuti prefers taking the stairs anyway!"',
        quote: {
          text: 'Simplicity is the ultimate sophistication.',
          author: 'Leonardo da Vinci',
          source: 'Attributed notebook maxim'
        }
      },
      {
        id: 'da_vinkey_paint',
        label: 'Ask why he is mixing Lake Aleister mist with egg yolk',
        reply:
          'I am testing a new tempera varnish for portraits of mysterious smiling tailors! Dillon: "That mist smells faintly like wet streetcar iron." Da Vin-Key: "Precisely! In Liber 777, Mercury blends every contrary pigment until the smile looks different from every angle!"'
      },
      {
        id: 'da_vinkey_baboon',
        label: 'Ask whether Cynocephalus helps with his sketches',
        reply:
          'The sacred baboon insists on adding crooked ears to my Vitruvian Man! Dillon: "Maybe he is illustrating how the Ape of Thoth echoes every grand design." Da Vin-Key: "Wise observation! Still, hide your chalk pencil before he eats the lead."'
      }
    ],
    assignedCardIds: []
  },

  // 3. Union Crypt
  {
    id: 'resident_crypt_dante',
    name: 'Dante Alley-Gieri',
    title: 'Nine-Turnstile Pilgrim of Platform Minus-Nine',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_pape_bindery',
    districtId: 'financial',
    x: 8,
    z: 84,
    robeColor: '#5c1e24',
    accentColor: '#7dc9e8',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_1',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.48,
    greeting:
      'Midway along the journey of my midnight commute, I found myself inside Union Crypt with an expired fare card! Tell me, good tailor, which of these nine rusted turnstiles leads out to the stars?',
    ambientLines: [
      'Abandon all dry socks, ye who enter the subterranean concourse.',
      'Path 23 is Mem, value 40, Atu XII The Hanged Man. Hanging upside down makes the departure board far easier to read.',
      'Virgil went upstairs to buy an espresso twenty minutes ago and never came back.'
    ],
    dialogueTopics: [
      {
        id: 'dante_turnstiles',
        label: 'Ask why he mapped nine circles onto the subway gates',
        reply:
          'Circle One is commuters standing still on the left side of the escalator, and Circle Nine is frozen Lake Aleister runoff! Dillon: "In Qabalah there are ten Sephiroth, not nine circles." Dante: "Aha! Yesod is number nine, and Platform Ten is where the express train finally lets us rise into starlight!"',
        quote: {
          text: 'And thence we came forth to see again the stars.',
          author: 'Dante Alighieri',
          source: 'Inferno, Canto XXXIV'
        }
      },
      {
        id: 'dante_hanged',
        label: 'Ask what he thinks of Porter Mem hanging from the rafters',
        reply:
          'When we climbed past the center of the earth, down flipped straight into up, just like Atu XII The Hanged Man on the Path of Mem! Dillon: "So Porter Mem is basically your travel guide?" Dante: "He would be, if he stopped dropping nickels onto my laurel wreath!"'
      },
      {
        id: 'dante_beatrice',
        label: 'Ask who he is waiting for at the ticket window',
        reply:
          'Lady Beatrice promised to wave from the upper concourse whenever Binah clears the mist! Dillon: "Wait, I think that is Marta from Lost Luggage waving a blue umbrella." Dante: "Hush! A poet works with whatever luminous beacon Union Station provides!"'
      }
    ],
    assignedCardIds: []
  },

  // 4. Osgoode Hall of Ma'at
  {
    id: 'resident_osgoode_confucius',
    name: 'Confucius Con-Fuses',
    title: 'Master of Rectified Thermostats & Etiquette',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_pape_bindery',
    districtId: 'financial',
    x: -10,
    z: 14,
    robeColor: '#1f4539',
    accentColor: '#e8d47a',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_3',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: 0.45,
    greeting:
      'Ah, young tailor! Before approaching the emerald bench, straighten your collar two millimeters. When names are not rectified, the brass scales of Ma’at wobble and nobody knows who broke the courthouse thermostat.',
    ambientLines: [
      'Path 22 is Lamed, Libra, ruled by Venus with Saturn exalted, Atu VIII Adjustment. Exactness begins with tidy shoes.',
      'Do not impose on a coworker’s sewing bench what you would not wish upon your own.',
      'A sage weighs his words like an ostrich feather, then quietly brews green tea.'
    ],
    dialogueTopics: [
      {
        id: 'confucius_names',
        label: 'Ask what Rectification of Names means in Toronno',
        reply:
          'If City Hall calls an ankle-deep crimson flood "seasonal mist," then every citizen walks out in slippers and catches a cold! Dillon: "That sounds just like Atu VIII Adjustment, where Nature is exact instead of polite." Confucius: "Precisely! Call a puddle a puddle, call Atu VIII Adjustment instead of Justice, and harmony returns!"',
        quote: {
          text: 'The beginning of wisdom is to call things by their proper name.',
          author: 'Confucius',
          source: 'Analects XIII:3 (Rectification of Names)'
        }
      },
      {
        id: 'confucius_thermostat',
        label: 'Ask why he is guarding the courthouse radiator dial',
        reply:
          'Two Bay Street barristers tried turning the heat to eighty degrees while wearing wool wigs! Dillon: "That would tip the equilibrium of Libra straight into sweating." Confucius: "Indeed. The Superior Person maintains sixty-eight degrees and wears a sensible cardigan."'
      },
      {
        id: 'confucius_crowley',
        label: 'Ask whether he agrees with Aleister Crowley’s Liber AL',
        reply:
          'Crowley translated the I Ching and praised equilibrium under Will! Dillon: "Though he was a bit louder than the Analects." Confucius: "True. Still, when every star keeps its proper orbit without shoving its neighbor, Love under Will looks remarkably like good manners."'
      }
    ],
    assignedCardIds: []
  },

  // 5. Queen West Velvet Salon
  {
    id: 'resident_salon_sappho',
    name: 'Sappho of Sap-Flow',
    title: 'Fragmentary Lyre-Poet of the Crimson Divan',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_leslieville_kiln',
    districtId: 'queen_west',
    x: -74,
    z: 16,
    robeColor: '#781d38',
    accentColor: '#f5b8c8',
    hatStyle: 'crown',
    modelSlot: 'npc_variant_10',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.5,
    greeting:
      'Come sit by the rose candle, sweet tailor! I wrote a blazing lyric about Queen West on this espresso napkin, spilled hibiscus tea across the middle, and now scholars will argue over the missing adjectives for two thousand years.',
    ambientLines: [
      'Path 19 is Teth, Leo, Atu XI Lust. A warm pulse needs no permission from damp weather.',
      'Someone tell the cellist that tuning a seven-string lyre in November mist is a heroic rite.',
      'In Greek gematria, Agape equals 93, the exact weight of Thelema.'
    ],
    dialogueTopics: [
      {
        id: 'sappho_fragments',
        label: 'Ask why she only writes on torn cocktail napkins',
        reply:
          'Complete parchment scrolls make people stiff and pompous, whereas a torn corner with three bright words stays alive forever! Dillon: "Wait, you are ripping the bottom off your poem on purpose?" Sappho: "Only the boring lines about streetcar delays, darling. Leave room for Nuit’s stars!"',
        quote: {
          text: 'Someone, I tell you, will remember us, even in another time.',
          author: 'Sappho',
          source: 'Fragment 147'
        }
      },
      {
        id: 'sappho_babalon',
        label: 'Ask how she gets along with Madame Babalon',
        reply:
          'Babalon equals 156 and rides Leo’s lion with an open cup, which is practically my old hymn to Aphrodite set to cello! Dillon: "Does Aphrodite also charge six dollars for cardamom espresso?" Sappho: "Only to Bay Street brokers. Poets and tired tailors drink on the house!"'
      },
      {
        id: 'sappho_love',
        label: 'Ask about Greek Agape equaling 93',
        reply:
          'Alpha 1, Gamma 3, Alpha 1, Pi 80, Eta 8 makes 93, exact twin to Thelema! Dillon: "That means love and true will balance each other cleanly." Sappho: "Exactly. Now stop frowning at your cuff thread and let the music warm your ears."'
      }
    ],
    assignedCardIds: []
  },

  // 6. Kensington Wax-Foundry & Arcane Supplies
  {
    id: 'resident_wax_hildegard',
    name: 'Hildegard von Bling',
    title: 'Beeswax-Green Abbess of Viriditas',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_leslieville_kiln',
    districtId: 'kensington',
    x: -44,
    z: -14,
    robeColor: '#3a4f22',
    accentColor: '#f5cf5b',
    hatStyle: 'mitre',
    modelSlot: 'npc_variant_9',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: 0.44,
    greeting:
      'Peace and living greenness upon your needles, tailor! Smell these dried Kensington lavender bundles and golden beeswax cones: pure Viriditas glowing right through the November damp!',
    ambientLines: [
      'A pinch of fennel seed, a clean beeswax taper, and three sung vowels chase away Spadina gloom.',
      'Path 30 is Resh, Sol, Atu XIX The Sun. Light hides inside every ordinary herb jar.',
      'Dr. Jung-Quack tried to diagnose my illuminated mandalas as "archetypal dazzle," so I prescribed him ginger tea.'
    ],
    dialogueTopics: [
      {
        id: 'hildegard_viriditas',
        label: 'Ask what Viriditas has to do with Kensington beeswax',
        reply:
          'Viriditas is the greening sap of creation, matching Daleth, Path 14, Atu III The Empress, and Resh, Path 30, Atu XIX The Sun! Dillon: "So these rosemary candles are medicinal and Qabalistic?" Hildegard: "And they smell ten times better than wet wool, Dillon. Take a tiny sprig for your coat pocket!"',
        quote: {
          text: 'The soul is symphonic.',
          author: 'Hildegard of Bingen',
          source: 'Letter 23 to the Prelates at Mainz'
        }
      },
      {
        id: 'hildegard_music',
        label: 'Ask about her secret alphabet and nocturnal chants',
        reply:
          'I invented my own twenty-three-letter Lingua Ignota centuries before Dr. Dee ever touched an obsidian stone! Dillon: "Does your secret language have a word for overdue rent?" Hildegard: "No, only words for sweet herbs, bright stars, and telling grumpy foremen to sit quietly!"'
      },
      {
        id: 'hildegard_quack',
        label: 'Ask what she thinks of Dr. Sigmund Jung-Quack',
        reply:
          'He means well beneath all those brass calipers, though he confuses indigestion with the collective unconscious! Dillon: "He did offer me half off hexagram chalk." Hildegard: "Take the chalk, skip the calipers, and drink warm broth before midnight."'
      }
    ],
    assignedCardIds: []
  },

  // 7. Distillery Alchemical Crucible
  {
    id: 'resident_crucible_lavoisier',
    name: 'Antoine Lavoi-Seer',
    title: 'Precision Scale-Weigher of the Copper Stills',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_bluffs_beacon',
    districtId: 'distillery',
    x: 94,
    z: 60,
    robeColor: '#4f281a',
    accentColor: '#f5b04f',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_6',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.46,
    greeting:
      'Hold your breath near my glass bell-jar, tailor! I am weighing every gram of smoke Ignis exhales to prove that even dragon fire obeys strict conservation of mass!',
    ambientLines: [
      'Nothing is lost, nothing is created, everything is transformed. Practically Crowley’s 0 = 2 with a brass balance!',
      'Path 25 is Samekh, Sagittarius, Atu XIV Art. Measure the oxygen before lighting the alembic.',
      'Ignis insists his sulfur fumes are "phlogiston exempt from provincial levy." Outrageous chemistry!'
    ],
    dialogueTopics: [
      {
        id: 'lavoisier_mass',
        label: 'Ask how conservation of mass connects to 0 = 2 and Art',
        reply:
          'In Atu XIV Art, Samekh marries Fire and Water inside the crucible without losing a single grain of weight, echoing 0 = 2 where opposite terms sum cleanly to balance! Dillon: "Does Ignis let you weigh his sneezes?" Lavoisier: "Only when I promise not to report the exact tonnage to City Hall!"',
        quote: {
          text: 'Nothing is lost, nothing is created, everything is transformed.',
          author: 'Antoine Lavoisier',
          source: 'Traite Elementaire de Chimie (1789)'
        }
      },
      {
        id: 'lavoisier_oxygen',
        label: 'Ask why he keeps glaring at the copper bellows',
        reply:
          'Balthazar told me the furnace runs on mystical phlogiston! Dillon: "Wait, isn’t phlogiston the debunked fire fluid?" Lavoisier: "Thank you! Finally someone in Toronno reads an actual laboratory table! It is plain oxygen, plus a dash of cardamom!"'
      },
      {
        id: 'lavoisier_taxes',
        label: 'Ask whether he helps Ignis with his tax paperwork',
        reply:
          'Listen, my history with tax collecting did not end cheerfully for my neck, Dillon! Dillon: "Fair point. Probably stick to weighing distilled dew." Lavoisier: "Wisest advice I have heard since 1789!"'
      }
    ],
    assignedCardIds: []
  },

  // 8. St. Lawrence Star-Cistern
  {
    id: 'resident_cistern_kepler',
    name: 'Johannes Kep-Lure',
    title: 'Elliptical Ripple-Surveyor of the Star Basin',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_bluffs_beacon',
    districtId: 'st_lawrence',
    x: 62,
    z: 68,
    robeColor: '#1a2e52',
    accentColor: '#8ad4ff',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_8',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: 0.48,
    greeting:
      'Look down into the black basin, tailor! Notice how the water ripples stretch into crisp ellipses instead of stubborn circles? Every planet in Nuit’s sky sweeps equal areas in equal times!',
    ambientLines: [
      'Path 28 is Heh, value 5, Aquarius, Atu XVII The Star. Never Tzaddi! Even Mars respects exact orbital tables.',
      'I nested five brass Platonic solids beside the cistern rim, and a stray cat batted the icosahedron into the water.',
      'Equal areas in equal times explains why the 504 tram speeds up whenever I am still tying my shoe.'
    ],
    dialogueTopics: [
      {
        id: 'kepler_star',
        label: 'Ask about ellipses and Atu XVII, The Star',
        reply:
          'Liber AL I:57 states plainly that Tzaddi is not the Star, placing Heh on Path 28 in Aquarius where Nuit’s twin cups swirl in spiral geometry! Dillon: "Just like your elliptical orbits around two foci." Kepler: "Yes! Two foci, Nuit and Hadit, dancing cleanly without a single clumsy epicycle!"',
        quote: {
          text: 'Geometry is one and eternal shining in the mind of God.',
          author: 'Johannes Kepler',
          source: 'Harmonices Mundi (1619)'
        }
      },
      {
        id: 'kepler_harmonies',
        label: 'Ask what melody the cistern water is humming',
        reply:
          'Earth sings Mi-Fa-Mi, while Jupiter hums a warm bass fifth against the limestone pillars! Dillon: "And what note does Toronno’s winter fog sing?" Kepler: "A slightly flat B-natural, right until somebody opens a warm teapot!"'
      },
      {
        id: 'kepler_tycho',
        label: 'Ask where he got his brass astrolabe',
        reply:
          'Borrowed it from Tycho Brahe’s ghost before he could guard the Mars ledger again! Dillon: "Does he know you took it to St. Lawrence Market?" Kepler: "Do not tell him, Dillon! If he finds out, he will spend three hours lecturing us on his brass nose!"'
      }
    ],
    assignedCardIds: []
  },

  // 9. St. James Secret Nave
  {
    id: 'resident_nave_bach',
    name: 'Johannes Bach-Ward',
    title: 'Four-Voice Counterpoint Cantor of the Pipes',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_bluffs_north',
    districtId: 'st_lawrence',
    x: 62,
    z: 40,
    robeColor: '#362247',
    accentColor: '#f0c462',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_4',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.44,
    greeting:
      'Hush, tailor! Count along with the thirty-two-foot bass pedal! Four independent voices weaving upside down and backwards, and not a single parallel fifth anywhere in the nave!',
    ambientLines: [
      'Path 16 is Vau, value 6, Taurus, Atu V The Hierophant. Vau is the Nail holding counterpoint together.',
      'My own surname sums to 14 in Latin order, matching Yad (Hand) and Zahab (Gold) in Hebrew gematria.',
      'Twenty children to feed and still the parish board complains when I add one tasteful diminished seventh!'
    ],
    dialogueTopics: [
      {
        id: 'bach_paths',
        label: 'Ask how thirty-two organ pipes connect to Qabalah',
        reply:
          'Sefer Yetzirah opens with the 32 Paths of Wisdom, ten Sephiroth plus twenty-two Hebrew letters, which equals Leb, Heart, and Kabod, Glory! Dillon: "So every fugue is a small Tree of Life made out of air." Bach-Ward: "Exact! And when Friar Vau taps the Taurus pedal, even the pew cushions learn proper voice-leading!"',
        quote: {
          text: 'The aim and final end of all music should be none other than the glory of God and the refreshment of the soul.',
          author: 'Johann Sebastian Bach',
          source: 'Precepts and Principles for Playing the Thorough-Bass (1738)'
        }
      },
      {
        id: 'bach_coffee',
        label: 'Ask why he is clutching a porcelain coffee cup in a cathedral',
        reply:
          'I wrote an entire cantata praising hot coffee, Dillon, and I am certainly not giving it up in a chilly nave! Dillon: "Does coffee count as an alchemical elixir?" Bach-Ward: "Three cups before matins turns leaden fingers into pure Tiphareth gold!"'
      },
      {
        id: 'bach_streetcar',
        label: 'Ask what key the King Street tram passes in',
        reply:
          'D minor when the rails are dry, and an agonizing tritone when slush coats the switch! Dillon: "That sounds hard on a composer’s ears." Bach-Ward: "Not at all! I just resolve the streetcar screech into a neat tierce de Picardie on the organ!"'
      }
    ],
    assignedCardIds: []
  },

  // 10. Allan Gardens Hermetic Glass-House
  {
    id: 'resident_glasshouse_mendel',
    name: 'Gregor Men-Dell',
    title: 'Recessive-Pea Botanist of the Palm Dome',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_bluffs_north',
    districtId: 'yonge_dundas',
    x: 82,
    z: -24,
    robeColor: '#24472c',
    accentColor: '#98eb86',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_5',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: 0.45,
    greeting:
      'Step carefully around Row Seven, tailor! I crossed a tall crimson rose with a short white lily under this glass dome, and now the seedlings are blooming in an exact three-to-one Hermetic ratio!',
    ambientLines: [
      'Path 17 is Zayin, value 7, Gemini, Atu VI The Lovers. Division into two traits is what lets clean inheritance dance.',
      'Twenty-eight thousand pea plants counted by hand, and still nobody reads my monastery reprint.',
      'Tall dominant, wrinkled recessive, and strictly vegetarian soup from the spare pods!'
    ],
    dialogueTopics: [
      {
        id: 'mendel_lovers',
        label: 'Ask how pea genetics links to Atu VI, The Lovers',
        reply:
          'Zayin is the Sword of Gemini dividing unity into paired traits so opposites can recombine in the Chemical Wedding! Dillon: "Wait, are you breeding alchemical peas behind the palm ferns?" Mendel: "Purely scientific! Though one tall pod did sprout tiny golden speckles after Zain and Solve sang near the soil."'
      },
      {
        id: 'mendel_bees',
        label: 'Ask why he keeps peeking at the glass dome roof',
        reply:
          'I tried keeping honeybees beside the ferns, yet the conservatory bees turned fiercely territorial over the jasmine! Dillon: "Maybe bees dislike wet November glass." Mendel: "Fair enough. Peas never sting your knuckles when you tally their petals!"',
        quote: {
          text: 'My scientific studies have afforded me great gratification, and I am convinced that it will not be long before the whole world acknowledges the results.',
          author: 'Gregor Mendel',
          source: 'Letter to Carl Nageli'
        }
      },
      {
        id: 'mendel_twins',
        label: 'Ask what Zain and Solve think of his Punnett squares',
        reply:
          'They keep insisting my four-box Punnett square is actually the Tetragrammaton IHVH, value 26! Dillon: "Fire, Water, Air, Earth mapped onto wrinkled and smooth peas." Mendel: "Honestly, as long as they stop watering my control pots with rosewater, they can call it whatever Sephirah they wish!"'
      }
    ],
    assignedCardIds: []
  },

  // 11. Casa Loma Obsidian Bastion
  {
    id: 'resident_casaloma_beethoven',
    name: 'Ludwig van Beat-Oven',
    title: 'Radiator-Pounding Symphonist of the Ridge',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_beaches_boathouse',
    districtId: 'casa_loma_ridge',
    x: -66,
    z: -102,
    robeColor: '#521b1e',
    accentColor: '#f2c154',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_7',
    indoorX: -4.2,
    indoorZ: -1.6,
    indoorRotY: 0.42,
    greeting:
      'SHORT-SHORT-SHORT-LONG! Do you hear that iron radiator clanking in the bastion wall, tailor?! Fate is knocking on Davenport Ridge in C minor, and Archon Tzaddi refuses to bleed the steam pipe!',
    ambientLines: [
      'Path 15 is Tzaddi, value 90, Aries, Atu IV The Emperor! Never call it The Star, or I will snap this baton in half!',
      'Sixty coffee beans counted into every single morning cup! Not fifty-nine, not sixty-one!',
      'Who cares about polite salon whispers when you have a fortress full of stone acoustics?'
    ],
    dialogueTopics: [
      {
        id: 'beethoven_emperor',
        label: 'Ask why he stays in Casa Loma Obsidian Bastion',
        reply:
          'I wrote the Emperor Concerto, so naturally I moved straight into Path 15, Tzaddi, Aries, Atu IV The Emperor! Dillon: "Plus nobody complains when you pound out fortissimo chords up on Davenport Ridge." Beat-Oven: "Exactly! My last three landlords on Bloor did not appreciate my stomping the tempo at 3 a.m.!"',
        quote: {
          text: 'Music is a higher revelation than all wisdom and philosophy.',
          author: 'Ludwig van Beethoven',
          source: 'Attributed via Bettina von Arnim'
        }
      },
      {
        id: 'beethoven_beans',
        label: 'Ask why he counts exactly sixty coffee beans',
        reply:
          'Sixty is Samekh, the prop holding up the alchemical cauldron of Atu XIV Art! Dillon: "Wait, you use Qabalah to brew morning coffee?" Beat-Oven: "Fifty-nine beans tastes thin and cowardly! Sixty beans launches a symphony straight through stone walls!"'
      },
      {
        id: 'beethoven_joy',
        label: 'Ask whether he gets along with Archon Tzaddi',
        reply:
          'We both shout about sovereign self-command, then argue over who left wet boots near the hearth! Dillon: "Sounds lively up here." Beat-Oven: "Keep your chin up, tailor! Every honest craft conquers gloom when you strike the seam with joy!"'
      }
    ],
    assignedCardIds: []
  },

  // 12. ROM Crystal Vault
  {
    id: 'resident_rom_champollion',
    name: 'Jean-Francois Cham-Polly-On',
    title: 'Cartouche-Cracker of the Amethyst Gallery',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'house_beaches_boathouse',
    districtId: 'bloor_yorkville',
    x: -10,
    z: -74,
    robeColor: '#2d2359',
    accentColor: '#d4a6ff',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_8',
    indoorX: 4.2,
    indoorZ: -1.4,
    indoorRotY: 0.45,
    greeting:
      'I have got it! Wait, catch me before I faint from sheer joy, tailor! I just cracked the hieroglyphic cartouche on this museum clipboard, and it turns out to be the Tuesday night mop schedule!',
    ambientLines: [
      'Look at the Stele of Revealing: Dynasty XXVI, Boulak 666, Ankh-af-na-Khonsu raising his hands before Ra-Hoor-Khuit!',
      'Path 13 is Gimel, value 3, Atu II The Priestess. Even silent stone speaks once you hear the vowels.',
      'Please do not lean on the Rosetta cast because the plaster is still damp from Bloor fog.'
    ],
    dialogueTopics: [
      {
        id: 'champollion_stele',
        label: 'Ask about the hieroglyphs on the Stele of Revealing',
        reply:
          'Crowley had Egyptologists translate Boulak 666 in Cairo in March 1904, revealing Nuit, Hadit, and Ra-Hoor-Khuit right above the priest of Montu! Dillon: "And the museum catalogue here still labels it Misc. Painted Wood." Cham-Polly-On: "Tragic! Wait until the curators read my forty-page margin note!"',
        quote: {
          text: 'It is a complex system, writing figurative, symbolic, and phonetic all at once, in the same text, the same phrase, I would almost say in the same word.',
          author: 'Jean-Francois Champollion',
          source: 'Precis du systeme hieroglyphique (1824)'
        }
      },
      {
        id: 'champollion_mop',
        label: 'Ask how he mistook a janitor’s checklist for Egyptian script',
        reply:
          'The custodian drew a bucket, a wavy water line, and three tall reeds! Dillon: "That literally reads: mop the wet lobby three times." Cham-Polly-On: "And in Middle Egyptian it ALSO reads: purify the shrine of Mem! Clearly your Toronno janitors are initiates!"'
      },
      {
        id: 'champollion_brenda',
        label: 'Ask whether Curator-Priestess Brenda approves of his notes',
        reply:
          'She appreciates my Coptic grammar, though she hid my red ink pen after I corrected two brass plaques! Dillon: "Path 13 Gimel teaches silence across the Abyss." Cham-Polly-On: "Fair! I shall whisper my translations politely into my scarf."'
      }
    ],
    assignedCardIds: []
  },

  // 13. Philosopher's Walk Cloister
  {
    id: 'resident_cloister_montaigne',
    name: 'Michel de Mon-Stain',
    title: 'Coffee-Ring Essayist of the Quiet Tower',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'rom_vault',
    districtId: 'uoft',
    x: -44,
    z: -48,
    robeColor: '#3b3020',
    accentColor: '#e8c468',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_6',
    indoorX: -4.0,
    indoorZ: -3.2,
    indoorRotY: 0.46,
    greeting:
      'Pull up a stool, tailor! Look at this crisp brown coffee ring right across page twelve of my manuscript. Que sais-je? What do I know? Mostly that warm tea improves every shaky certainty.',
    ambientLines: [
      'Path 20 is Yod, value 10, Virgo, Atu IX The Hermit. A quiet tower room and a stubborn cat beat every grand parade.',
      'When I play with the cloister tabby, who knows if she is amusing herself with me more than I with her?',
      'Half the wizards outside claim absolute truth while forgetting where they parked their umbrella.'
    ],
    dialogueTopics: [
      {
        id: 'montaigne_doubt',
        label: 'Ask how "What do I know?" fits Crowley’s Hermit',
        reply:
          'Yod in Atu IX The Hermit holds one small lamp inside the fog instead of bragging that he owns the sun, and Crowley’s Book of Lies Chapter 51 urges us to doubt even our own doubt! Dillon: "That sounds much kinder than yelling in the street." Mon-Stain: "Kindness and curiosity make far better traveling companions than dogma, friend."',
        quote: {
          text: 'Que sais-je? (What do I know?)',
          author: 'Michel de Montaigne',
          source: 'Essais, Book II, Chapter 12 (Apology for Raymond Sebond)'
        }
      },
      {
        id: 'montaigne_cat',
        label: 'Ask about his observations on Toronno’s stray cats',
        reply:
          'A tuxedo cat sat outside the cloister glass for ten minutes evaluating my posture! Dillon: "Did you pass her inspection?" Mon-Stain: "Unclear. She blinked slowly once and walked toward Kensington, which I take as provisional approval."'
      },
      {
        id: 'montaigne_zarathustra',
        label: 'Ask what it is like sharing a reading room with Herr Zarathustra',
        reply:
          'He thunders about mountain peaks and hammers while I quietly jot down notes on kidney stones and good pears! Dillon: "Knee-Ache actually adored your essays." Mon-Stain: "Splendid fellow! He even lent me a dry wool blanket when the cloister draft kicked up."'
      }
    ],
    assignedCardIds: []
  },

  // 14. Harbourfront Chapel of Shapes & Miracles
  {
    id: 'resident_chapel_pythagoras',
    name: 'Pythagoras Pi-Thag',
    title: 'Bean-Fearing Tetractys Tuner of the Pier',
    archetype: 'resident',
    locationType: 'building',
    buildingId: 'casa_loma',
    districtId: 'harbourfront',
    x: -14,
    z: 95,
    robeColor: '#293e5c',
    accentColor: '#ffd466',
    hatStyle: 'crown',
    modelSlot: 'npc_variant_3',
    indoorX: -3.9,
    indoorZ: -2.9,
    indoorRotY: 0.45,
    greeting:
      'First things first, tailor: are you carrying any fava beans in your pockets? Good! Step beside the brass dodecahedron and listen to how a stretched string divides the cosmos into clean whole ratios!',
    ambientLines: [
      'One plus two plus three plus four equals ten: the sacred Tetractys matching all ten Sephiroth on the Tree!',
      'Ace of Cups is Kether of Briah, Root of the Powers of Water, shimmering right off Lake Aleister.',
      'Never speak of the square root of two near the votive candles because it upsets the pier acoustics.'
    ],
    dialogueTopics: [
      {
        id: 'pythagoras_tetractys',
        label: 'Ask how the Tetractys connects to the Tree of Life',
        reply:
          'Stack one pebble, then two, then three, then four, and you build ten, the exact blueprint of Kether through Malkuth! Dillon: "And in Greek isopsephy, Thelema and Agape both hit 93." Pi-Thag: "Three times thirty-one! Number governs every chord, every tarot suit, and every sturdy step on this wet quay!"',
        quote: {
          text: 'All things are numbers.',
          author: 'Pythagoras',
          source: 'Traditional Pythagorean maxim (via Aristotle, Metaphysics)'
        }
      },
      {
        id: 'pythagoras_beans',
        label: 'Ask why he is terrified of broad beans',
        reply:
          'A fava bean has a hollow stem that forms a ladder for wandering souls, AND it ruins quiet meditation after supper! Dillon: "So vegetarian Kensington soup needs to be lentil or squash around you." Pi-Thag: "Squash soup is geometric perfection! Round, golden, and utterly free of fava mischief!"'
      },
      {
        id: 'pythagoras_mesmer',
        label: 'Ask what he thinks of Dr. Mesmer-Eyes’s glass armonica',
        reply:
          'Wet fingers rubbing tuned glass bowls in exact 2:1 octaves and 3:2 fifths! Dillon: "So Mesmer-Eyes is basically doing Pythagorean acoustics in a lilac coat." Pi-Thag: "Precisely! Though I told him to tune his baquet rods to a clean fourth before the lake wind knocks them out of pitch."'
      }
    ],
    assignedCardIds: []
  }
];

export function getIndoorResidentsForBuilding(buildingId: BuildingId): IndoorResidentSpec[] {
  return INDOOR_RESIDENTS.filter((r) => r.buildingId === buildingId);
}

export function getIndoorResidentById(id: string): IndoorResidentSpec | undefined {
  return INDOOR_RESIDENTS.find((r) => r.id === id);
}
