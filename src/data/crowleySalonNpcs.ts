import type { BuildingSpec, NpcSpec } from '../types/game';
import type { ModelSlotId } from '../scene/ModelRegistry';

export type ParlourBuildingId =
  | 'parlour_clinical'
  | 'parlour_clinic_london'
  | 'parlour_psychical'
  | 'parlour_prieure'
  | 'parlour_letters'
  | 'parlour_monist'
  | 'parlour_heteronyms'
  | 'parlour_berlin';

export interface SalonNpcSpec extends NpcSpec {
  buildingId: ParlourBuildingId;
  historicalName: string;
  crowleyEncounter: string;
  modelSlot: ModelSlotId;
  indoorX: number;
  indoorZ: number;
  indoorRotY: number;
  seatGroup: 'left' | 'right';
}

export const PARLOUR_BUILDINGS: BuildingSpec[] = [
  {
    id: 'parlour_clinical',
    name: 'The Velvet Couch & Common Sense Parlour',
    torontoCounterpart: 'Runes-Valles Drawing Room (Paroketh-Side & Queen-Hex West)',
    districtId: 'roncesvalles',
    x: -184,
    z: 8,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    purpose:
      'A warm mahogany drawing room where two clinical veterans drink chamomile, inspect cranial ridges, and recall meeting Aleister Crowley.',
    interiorTheme: 'parlour',
    accentColor: '#c96f53',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Meanings are not determined by situations, but we determine ourselves by the meanings we give to situations.',
      author: 'Alfred Adler',
      source: 'What Life Could Mean to You (1931)'
    }
  },
  {
    id: 'parlour_clinic_london',
    name: 'The Lay Analyst’s Chamomile Study',
    torontoCounterpart: 'High Path Ridge Brownstone (Paroketh-Side & Forest Seal)',
    districtId: 'high_park_canopy',
    x: -222,
    z: -178,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    purpose:
      'A lamplit consulting room filled with intake forms, breathing charts, and two London esoteric analysts who corresponded with Crowley.',
    interiorTheme: 'parlour',
    accentColor: '#b8785c',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Psychic self-defense begins with good tea, a tidy clipboard, and unclenching both shoulders.',
      author: 'Dion Misfortune',
      source: 'Notes from Brunswick Square'
    }
  },
  {
    id: 'parlour_psychical',
    name: 'Society for Psychical Misdirection Drawing Room',
    torontoCounterpart: 'Forest Seal Tea Parlour (St. Clairvoyance & Dusk-Erin)',
    districtId: 'forest_hill_ravensgate',
    x: -136,
    z: -184,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    purpose:
      'A teal-carpeted salon for committee minutes, brass kitchen scales, and polite disputes between two psychical researchers who knew Crowley.',
    interiorTheme: 'parlour',
    accentColor: '#3d9991',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'The trouble with investigating the marvellous is that the tea always goes cold before the table finishes floating.',
      author: 'Everard Fiddling',
      source: 'Minutes of the Sub-Committee on Wobbling Furniture'
    }
  },
  {
    id: 'parlour_prieure',
    name: 'The Prieuré Armagnac & Stop-Exercise Lounge',
    torontoCounterpart: 'Rosicrucian-Dale Ridge Brick Study (Egg-Linton & Broad-Veil)',
    districtId: 'rosedale_ravine_shadows',
    x: 124,
    z: -216,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    purpose:
      'A cedar-panelled sitting room smelling of French brandy, red editorial pencils, and sudden shouts of STOP.',
    interiorTheme: 'parlour',
    accentColor: '#4f8fa6',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'If you freeze mid-step holding hot tea, you learn far more about yourself than from three shelves of pamphlets.',
      author: 'G.I. Gurgle-Jeff',
      source: 'Fontainebleau Table Remarks'
    }
  },
  {
    id: 'parlour_letters',
    name: 'Salon of Worthless Journalism & Cant',
    torontoCounterpart: 'Lesser-Veil Reading Parlour (King Sol East & Papyrus)',
    districtId: 'leslieville_ash_kilns',
    x: 220,
    z: 62,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'west',
    purpose:
      'A plum-draped reading room where a logician and a radio broadcaster argue over Crowley letters, bad newspapers, and biscuits.',
    interiorTheme: 'parlour',
    accentColor: '#a65284',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'The whole problem with the world is that fools and fanatics are always so certain of themselves, and wiser people so full of doubts.',
      author: 'Bertrand Russell',
      source: 'The Triumph of Stupidity (1933)'
    }
  },
  {
    id: 'parlour_monist',
    name: 'The Open Court & Raga Tea Room',
    torontoCounterpart: 'Scarab-Borough Bluffs Tea Parlour (Scarab-Borough & Daven-Port)',
    districtId: 'scarborough_bluffs_overlook',
    x: 314,
    z: -108,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    purpose:
      'An amethyst-trimmed library parlour where an art historian and a pedantic monist editor recall Crowley’s chaotic 1916 American visits.',
    interiorTheme: 'parlour',
    accentColor: '#9c6bb0',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'A misplaced comma in a quarterly journal is practically dualism.',
      author: 'Paul Care-Us',
      source: 'Editorial Circular No. 1916'
    }
  },
  {
    id: 'parlour_heteronyms',
    name: 'The Lisbon-Berlin Cafe of Heteronyms',
    torontoCounterpart: 'Umbra-Humber Pier Coffee Salon (Lake Aleister Shore & High Path)',
    districtId: 'humber_mist_pier',
    x: -272,
    z: 88,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'north',
    purpose:
      'An ochre-lit literary cafe where a Portuguese poet with three alter egos and an ecstatic Welsh orator debate fake cliffside suicides and mossy puddles.',
    interiorTheme: 'parlour',
    accentColor: '#d49a3a',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'Literature is the most agreeable way of ignoring life.',
      author: 'Fernando Pessoa',
      source: 'The Book of Disquiet'
    }
  },
  {
    id: 'parlour_berlin',
    name: 'The Berlin Wallpaper & Relativity Lounge',
    torontoCounterpart: 'Dan-Fourth Espresso Salon (Broad-Veil & Bloo-Ur East)',
    districtId: 'danforth_lantern_row',
    x: 158,
    z: -80,
    width: 11,
    depth: 10,
    height: 11,
    doorSide: 'south',
    purpose:
      'A warm brass-lit espresso room where two October 1930 Berlin companions debate wallpaper geometry, Beethoven, and debunked mescaline rumours.',
    interiorTheme: 'parlour',
    accentColor: '#c78c48',
    musicMode: 'indoor_traditional',
    ambientQuote: {
      text: 'In a rotating reference frame, the sugar tongs are actually borrowing you.',
      author: 'J.W.N. Sully-Van',
      source: 'Napkin Sketches from Berlin (1930)'
    }
  }
];

export const CROWLEY_SALON_NPCS: SalonNpcSpec[] = [
  // =========================================================================
  // PARLOUR 1: The Velvet Couch & Common Sense Parlour (parlour_clinical)
  // =========================================================================
  {
    id: 'salon_adler',
    name: 'Dr. Alfred Addle-er',
    historicalName: 'Alfred Adler',
    crowleyEncounter:
      'Met Crowley in 1930 in Vienna and Berlin. Crowley praised Adler as the one psychoanalyst who kept his common sense.',
    title: 'Dean of the Inferiority Complex & Short Footstools',
    archetype: 'psychologist',
    locationType: 'building',
    buildingId: 'parlour_clinical',
    districtId: 'annex',
    x: -110,
    z: -78,
    robeColor: '#5c2c24',
    accentColor: '#e3a668',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_8',
    indoorX: -5.6,
    indoorZ: -3.1,
    indoorRotY: 0.2,
    seatGroup: 'left',
    greeting:
      'Sit down, sit down! Notice how you hesitated by the rug? Classic inferiority complex. Even this teacup is overcompensating by having a slightly taller saucer.',
    ambientLines: [
      'My kettle only whistles loudly because it feels inferior to the samovar.',
      'Second-born teacups always strive harder for superiority on the tray.'
    ],
    dialogueTopics: [
      {
        id: 'adler_crowley_1930',
        label: 'Ask about meeting Crowley in 1930',
        reply:
          'We met in 1930 in Vienna and Berlin, and Aleister called me the one psychoanalyst who kept his common sense. Clearly a desperate inferiority complex drove him to flatter me so accurately. Dillon: "Or maybe he just liked that you did not blame his tea habit on his mother." Dr. Addle-er: "Aha! Defensive wit! Another classic striving for superiority, my boy, have a biscuit."'
      },
      {
        id: 'adler_complex_everywhere',
        label: 'Ask if everything really is an inferiority complex',
        reply:
          'Everything! Tall hats, short stools, loud clocks, quiet librarians, even my own moustache is compensating for my chin. Dillon: "What about a normal person just ordering soup?" Dr. Addle-er: "Soup is liquid submission to a spoon, Dillon. Order a thicker stew and face the social interest like a grownup."'
      },
      {
        id: 'adler_freud_gossip',
        label: 'Ask why he left the Vienna Wednesday circle',
        reply:
          'Sigmund kept insisting my umbrella meant something lurid, when clearly it only meant I felt inferior to the rain. Dillon: "That sounds like a fair reason to start your own clinic." Dr. Addle-er: "Indeed! I built a whole new school just to prove my umbrella was feeling inadequate, not romantic."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_maudsley',
    name: 'Dr. Henry Mudsley',
    historicalName: 'Henry Maudsley',
    crowleyEncounter:
      'Met Crowley aboard a steamship returning from Ceylon toward Suez/Egypt in early 1904 to discuss the brain physiology of dhyana.',
    title: 'Victorian Alienist of Skull Bumps & Warm Broth',
    archetype: 'psychologist',
    locationType: 'building',
    buildingId: 'parlour_clinical',
    districtId: 'annex',
    x: -110,
    z: -78,
    robeColor: '#3a302c',
    accentColor: '#c9935b',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_6',
    indoorX: -3.6,
    indoorZ: -0.7,
    indoorRotY: -2.2,
    seatGroup: 'left',
    greeting:
      'Hold still while I check your cranial ridge. People come in here babbling about cosmic trance when nine times out of ten they merely skipped mutton broth and sat in a draft.',
    ambientLines: [
      'A proper Victorian cerebrum requires plain porridge and zero poetry after seven.',
      'Mystical bliss is merely an under-ventilated parietal lobe.'
    ],
    dialogueTopics: [
      {
        id: 'maudsley_dhyana_1904',
        label: 'Ask about his February 1904 talk with Crowley on dhyana',
        reply:
          'Aboard the steamship heading toward Suez in early 1904, young Crowley cornered me on deck asking about the brain physiology of dhyana. I told him an empty stomach and a damp cranium will make any gentleman see golden suns. Dillon: "Did he take your prescription for warm broth?" Dr. Mudsley: "Not a spoonful! The fellow marched straight into Cairo instead of eating a sensible chop."'
      },
      {
        id: 'maudsley_materialism',
        label: 'Ask how he explains dreams and visions',
        reply:
          'Simple nerve-fat, congested blood vessels, and that suspiciously lumpy bump behind the left ear. Every lofty philosophy in London boils down to an upset liver. Dillon: "Does that include your own six hundred page medical textbooks?" Dr. Mudsley: "Especially those. Written entirely on boiled turnips and grim civic duty."'
      },
      {
        id: 'maudsley_parlour_tea',
        label: 'Ask why he stays in a parlour full of analysts',
        reply:
          'Mainly to glare at Dr. Addle-er whenever he blames a teacup for feeling small. The teacup has no cerebral cortex, sir, only stoneware. Dillon: "Still, the armchair looks comfortable." Dr. Mudsley: "Purely orthopedic support for the lumbar ganglia. Do not mistake posture for pleasure."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_regardie',
    name: 'Israel Regret-ie',
    historicalName: 'Israel Regardie',
    crowleyEncounter:
      'Served as Crowley’s secretary from 1928 to 1932 before becoming a psychotherapist and Reichian bodyworker.',
    title: 'Former Secretary & Aggressive Diaphragm Coach',
    archetype: 'psychologist',
    locationType: 'building',
    buildingId: 'parlour_clinic_london',
    districtId: 'little_italy',
    x: -136,
    z: -48,
    robeColor: '#4a352c',
    accentColor: '#d98a5f',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_11',
    indoorX: -4.2,
    indoorZ: -2.4,
    indoorRotY: 0.25,
    seatGroup: 'left',
    greeting:
      'Stop talking and drop your shoulders! Your ribcage is armored like a filing cabinet. Take a slow breath into your diaphragm while I rub the typewriter cramps out of my thumbs.',
    ambientLines: [
      'Four years of carbon paper and not one thank-you note on fresh stationery.',
      'Exhale through the belly, people, stop hoarding tension in your jaw.'
    ],
    dialogueTopics: [
      {
        id: 'regardie_secretary_years',
        label: 'Ask about being Crowley’s secretary from 1928 to 1932',
        reply:
          'Four solid years typing his furious manuscripts, chasing missing hotel bills, and trying to decipher his margin doodles in Paris and London. My fingers still twitch at the sound of a carriage return. Dillon: "Sounds like an intense apprenticeship." Regret-ie: "Intense? I developed a chiropractic career just to untangle my own spine from 1931."'
      },
      {
        id: 'regardie_breathing',
        label: 'Ask why he keeps telling everyone to breathe',
        reply:
          'Because half the people in this city walk around holding their breath like they owe the lungs back rent! Breathe down to your boots, relax the pelvis, unclench the collarbones. Dillon: "I literally only asked where the sugar bowl went." Regret-ie: "Your left shoulder rose two millimeters when you said sugar, Dillon. Breathe through the sweetness."'
      },
      {
        id: 'regardie_publishing',
        label: 'Ask if he regrets publishing old lodge manuals',
        reply:
          'Everybody screamed about broken oaths, then quietly bought two copies so they would not have to hand-copy forty notebooks in dim light. Dillon: "That sounds practical for a former typist." Regret-ie: "Exactly. Nothing loosens muscular armor faster than a clean index and decent margins."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_fortune',
    name: 'Dion Misfortune',
    historicalName: 'Dion Fortune',
    crowleyEncounter:
      'Worked as a lay psychoanalyst at the London Medico-Psychological Clinic and received a cordial March 1945 letter from Crowley.',
    title: 'Lay Analyst of Clinic Intake Forms & Astral Locks',
    archetype: 'psychologist',
    locationType: 'building',
    buildingId: 'parlour_clinic_london',
    districtId: 'little_italy',
    x: -136,
    z: -48,
    robeColor: '#522638',
    accentColor: '#e69f8a',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_10',
    indoorX: 4.2,
    indoorZ: -2.4,
    indoorRotY: -0.25,
    seatGroup: 'right',
    greeting:
      'Before you sit down, kindly sign Form 4B certifying you are not projecting an unauthorized thought-form into my scones. Proper psychic hygiene starts with neat paperwork.',
    ambientLines: [
      'A tidy intake clipboard banishes ninety percent of astral nonsense.',
      'Never leave your aura unlatched in a busy London clinic.'
    ],
    dialogueTopics: [
      {
        id: 'fortune_march_1945',
        label: 'Ask about Crowley’s March 1945 letter',
        reply:
          'He wrote to me in March 1945 from Hastings, surprisingly polite for a man who spent decades frightening vicarages. Naturally I read the envelope with a brass letter opener and a firm grounding exercise first. Dillon: "Just in case the postage stamp had opinions?" Dion Misfortune: "Always check the glue, dear. Psychic self-defense is mostly common courtesy and good stationery."'
      },
      {
        id: 'fortune_clinic_forms',
        label: 'Ask about her work as a lay psychoanalyst in London',
        reply:
          'At the Brunswick Square clinic I saw shell-shocked clerks, nervous poets, and one gentleman terrified of his own teapot. Half needed patient listening and the other half needed a three-page intake chart with checkboxes. Dillon: "Which box covers existential dread in a raincoat?" Dion Misfortune: "Box Seven, right under mild astral draft. Initial at the bottom, please."'
      },
      {
        id: 'fortune_self_defense',
        label: 'Ask if psychic self-defense ever gets out of hand',
        reply:
          'Constantly! Last Tuesday I drew a protective circle around my umbrella stand only to realize I had locked my own overshoes inside it. Dillon: "Did you banish the galoshes?" Dion Misfortune: "I wrote myself a stern clinical memo about over-vigilance and had a cup of Earl Grey instead."'
      }
    ],
    assignedCardIds: []
  },

  // =========================================================================
  // PARLOUR 2: Society for Psychical Misdirection Drawing Room (parlour_psychical)
  // =========================================================================
  {
    id: 'salon_feilding',
    name: 'Everard Fiddling',
    historicalName: 'Everard Feilding',
    crowleyEncounter:
      'Honorary Secretary of the Society for Psychical Research (1903 to 1920) and longtime friend of Crowley.',
    title: 'Honorary Secretary of Solemn Committee Minutes',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_psychical',
    districtId: 'cabbagetown',
    x: 88,
    z: -78,
    robeColor: '#1d4a4d',
    accentColor: '#e3c078',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_12',
    indoorX: -5.6,
    indoorZ: -3.1,
    indoorRotY: 0.2,
    seatGroup: 'left',
    greeting:
      'Let the minutes reflect that at 9:14 PM a visitor entered from the south carpet and neither levitated nor tipped the tea tray. Move to adjourn? Seconded!',
    ambientLines: [
      'Item Four on the agenda: whether the parlor table wobbled by two millimeters or three.',
      'A proper séance requires three stenographers and a suspiciously squeaky chair.'
    ],
    dialogueTopics: [
      {
        id: 'feilding_crowley_friend',
        label: 'Ask about his friendship with Crowley during his SPR years',
        reply:
          'I served as Secretary of the Society for Psychical Research from 1903 to 1920, and Aleister was endlessly entertaining company when our committees grew too dusty. He hated solemnity almost as much as I loved drafting footnotes about it. Dillon: "Did you ever get him to sit still for a committee report?" Fiddling: "Once, for eleven minutes. Then he wrote a limerick in the margin and stole my pencil."'
      },
      {
        id: 'feilding_floating_tables',
        label: 'Ask about investigating floating tables',
        reply:
          'We spent six evenings in Naples lying under a wooden table with pocket torches to check the medium’s boots. When the table finally rose four inches, our committee spent nine months arguing over the punctuation of the report. Dillon: "So the mystery was less the table and more the grammar." Fiddling: "Precisely. Never trust an unexplained levitation without a clean sub-clause."'
      },
      {
        id: 'feilding_tea_protocol',
        label: 'Ask why he takes notes while drinking tea',
        reply:
          'Habit! If a biscuit disappears from the plate while nobody is looking, I want signed witness statements from both armrests before anyone blames an invisible entity. Dillon: "What if Hereward just ate it?" Fiddling: "Then we enter Hereward into Appendix C under probable mundane appetites."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_carrington',
    name: 'Hereward Carrying-Ton',
    historicalName: 'Hereward Carrington',
    crowleyEncounter:
      'Psychical researcher who recalled in his 1949 memoir Crowley arriving at his door carrying an introduction from Everard Feilding.',
    title: 'Chief Weigher of Ectoplasm on Brass Kitchen Scales',
    archetype: 'psychologist',
    locationType: 'building',
    buildingId: 'parlour_psychical',
    districtId: 'cabbagetown',
    x: 88,
    z: -78,
    robeColor: '#23424f',
    accentColor: '#7fd1c9',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_13',
    indoorX: -3.6,
    indoorZ: -0.7,
    indoorRotY: -2.2,
    seatGroup: 'left',
    greeting:
      'Ah, splendid! Before we chat, could you set your hat on my brass kitchen scale? I am calibrating the exact ounce-weight of a mild psychic breeze.',
    ambientLines: [
      'Three quarters of an ounce of ectoplasm, or possibly damp butter muslin.',
      'Always zero the grocer scale before inviting an apparition to sit down.'
    ],
    dialogueTopics: [
      {
        id: 'carrington_1949_memoir',
        label: 'Ask about Crowley arriving with Feilding’s letter',
        reply:
          'I wrote it all down in my 1949 memoir! Crowley turned up on my doorstep waving a letter of introduction from Everard Feilding, brimming with tall tales and enough theatrical swagger to tip a freight balance. Dillon: "Did you try weighing his ego on the kitchen scale?" Carrying-Ton: "I tried, Dillon. The brass spring pinged right across the pantry and knocked over my jar of nutmeg."'
      },
      {
        id: 'carrington_ectoplasm_scales',
        label: 'Ask why he uses brass kitchen scales for psychical research',
        reply:
          'How else can you tell genuine ectoplasm from a clever parlor conjurer stuffing cheesecloth up his sleeve? You weigh the medium, you weigh the chair, and if the sugar bowl drops two grams you ring the bell! Dillon: "Has the scale ever caught a real ghost?" Carrying-Ton: "Mostly it catches my own pocket watch and one very dishonest pound of turnips."'
      },
      {
        id: 'carrington_diet_fads',
        label: 'Ask about his famous fasting and nutrition pamphlets',
        reply:
          'I wrote fifty books on everything from astral projection to chewing your walnuts forty times. Turns out an empty stomach makes you lighter on the brass scale AND twice as cranky during committee meetings. Dillon: "So you are skipping the parlor biscuits?" Carrying-Ton: "Heavens no. I weigh the biscuit first, call it an empirical control sample, and eat it for science."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_gurdjieff',
    name: 'G.I. Gurgle-Jeff',
    historicalName: 'G.I. Gurdjieff',
    crowleyEncounter:
      'Crowley toured Gurdjieff\'s Prieure at Fontainebleau on February 10, 1924 while Gurdjieff was lecturing in New York, and later sought an introduction via C.S. Nott in Paris.',
    title: 'Taskmaster of Ditch-Digging, Armagnac & Mechanical Sleep',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_prieure',
    districtId: 'riverdale_viaduct',
    x: 174,
    z: -48,
    robeColor: '#3d3024',
    accentColor: '#e6b15c',
    hatStyle: 'turban',
    modelSlot: 'npc_variant_14',
    indoorX: -4.2,
    indoorZ: -2.4,
    indoorRotY: 0.25,
    seatGroup: 'left',
    greeting:
      'You are asleep! Look at your eyebrows, completely mechanical! Drink this tiny glass of Armagnac, go dig a trench behind the lilac bush, and then fill it back in until you wake up!',
    ambientLines: [
      'Man is a sleepy machine until he hauls six wheelbarrows of gravel before lunch.',
      'To the Idiots! Raise your glass and stop blinking like a clockwork duck.'
    ],
    dialogueTopics: [
      {
        id: 'gurdjieff_prieure_1924',
        label: 'Ask about Crowley touring the Prieure in February 1924',
        reply:
          'On February 10, 1924, Aleister strolled around my Prieure at Fontainebleau while I was away lecturing in New York and my pupils sawed logs! Later he even asked C.S. Nott in Paris for an introduction, though Nott politely turned him down. Dillon: "Would you have made Crowley dig a ditch if you had been home?" Gurgle-Jeff: "I would have handed him a shovel and he would have asked if it was a ceremonial wand. Clearly a very stubborn machine, so I would have poured him Armagnac instead."'
      },
      {
        id: 'gurdjieff_ditches_armagnac',
        label: 'Ask why waking up requires digging ditches and Armagnac',
        reply:
          'Because reading philosophy in a velvet chair only puts the brain into a fancier nap! Blisters on the palms wake the body, strong French brandy wakes the stomach, and my terrible piano chords wake the neighbors. Dillon: "Wait, you are sitting in a velvet chair right now." Gurgle-Jeff: "I am resting consciously, which looks identical to lounging but costs three times as much in tuition."'
      },
      {
        id: 'gurdjieff_sacred_dances',
        label: 'Ask about his stop-exercise movements',
        reply:
          'I shout STOP and everyone freezes mid-stride, even if they are holding hot soup! That is how you catch your mechanical habits red-handed. Dillon: "Has anyone ever spilled the soup?" Gurgle-Jeff: "Every single Thursday. That is why we keep seven extra mops and a very thick rug."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_orage',
    name: 'A.R. Outrage',
    historicalName: 'A.R. Orage',
    crowleyEncounter:
      'Editor of The New Age who first met Crowley in 1906 at a Society for Psychical Research meeting.',
    title: 'Gatekeeping Editor of Earnest Guild Essays',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_prieure',
    districtId: 'riverdale_viaduct',
    x: 174,
    z: -48,
    robeColor: '#243d36',
    accentColor: '#a3d9b5',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_15',
    indoorX: 4.2,
    indoorZ: -2.4,
    indoorRotY: -0.25,
    seatGroup: 'right',
    greeting:
      'Your opening sentence is thirty percent too breezy and lacks a single reference to Guild Socialism. Hand me your conversational draft so I can slash the adjectives with a blue pencil.',
    ambientLines: [
      'Every decent conversation deserves a stern 1,200-word editorial footnote.',
      'I rejected three poets before breakfast and still had time to reorganize the sugar cubes.'
    ],
    dialogueTopics: [
      {
        id: 'orage_1906_spr',
        label: 'Ask about meeting Crowley in 1906 at the SPR',
        reply:
          'We first crossed paths in 1906 at a Society for Psychical Research gathering in London. Aleister delivered remarks with enough exclamation marks to sink a weekly magazine, and I immediately wanted to blue-pencil his entire waistcoat. Dillon: "Did you publish him in The New Age?" Outrage: "Oh, we argued in print for years. Nothing sells a serious literary paper like two stubborn men insulting each other’s syntax."'
      },
      {
        id: 'orage_editorial_gatekeeping',
        label: 'Ask about running an earnest literary weekly',
        reply:
          'At The New Age I paid almost nothing, demanded prose of granite clarity, and expected every essayist to solve banking reform before page six. Half of London thanked me and the other half hid behind lampposts when I walked by. Dillon: "Do you ever just read a book for fun?" Outrage: "Only if I can silently rewrite the third chapter to improve its economic morality."'
      },
      {
        id: 'orage_gurdjieff_table',
        label: 'Ask how he gets along with Gurgle-Jeff across the tea table',
        reply:
          'I left my beloved editor’s desk to scrub floors and chop onions at his Fontainebleau institute! Look at me now, a former arbiter of Edwardian letters reduced to fetching napkins whenever he shouts STOP. Dillon: "Did it improve your prose?" Outrage: "Tremendously. An onion makes you weep much faster than a bad sonnet."'
      }
    ],
    assignedCardIds: []
  },

  // =========================================================================
  // PARLOUR 3: Salon of Worthless Journalism & Cant (parlour_letters)
  // =========================================================================
  {
    id: 'salon_russell',
    name: 'Bertrand Rustle',
    historicalName: 'Bertrand Russell',
    crowleyEncounter:
      'Exchanged letters with Crowley in September 1924 after Norman Mudd sent a pamphlet, with Crowley writing back on the worthlessness of journalism.',
    title: 'Logician of Teacups, Quantifiers & Bad Newspapers',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_letters',
    districtId: 'corktown',
    x: 124,
    z: 89,
    robeColor: '#4a223b',
    accentColor: '#e8c07d',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_3',
    indoorX: -5.6,
    indoorZ: -3.1,
    indoorRotY: 0.2,
    seatGroup: 'left',
    greeting:
      'There exists a unique x such that x is this lukewarm teacup and for all y, if y is a biscuit on my saucer, y has gone slightly stale. Do sit down, provided your chair does not contain itself as a member.',
    ambientLines: [
      'It took three hundred pages to prove one scone plus one scone equals two scones.',
      'The present King of Toronno is bald, and yet somehow still writes angry editorials.'
    ],
    dialogueTopics: [
      {
        id: 'russell_sept_1924',
        label: 'Ask about his September 1924 letters with Crowley',
        reply:
          'In September 1924, Norman Mudd sent me a passionate pamphlet defending Crowley against the tabloid press, so I wrote a civil reply. Crowley wrote straight back agreeing heartily on the utter worthlessness of journalism. Dillon: "A rare meeting of minds over bad newspapers." Rustle: "Quite! Let P(x) stand for printed gossip and Q(x) for basic accuracy. The intersection of P and Q remains the empty set."'
      },
      {
        id: 'russell_symbolic_tea',
        label: 'Ask why he turns ordinary parlor chat into symbolic logic',
        reply:
          'Because plain English is a swamp of sloppy sentiment! If I tell someone I enjoy their company, they get misty-eyed. If I write that an ordered pair of speakers satisfies a symmetric non-tedious relation, nobody cries into the milk jug. Dillon: "Does that make dinner parties easier?" Rustle: "Not remotely. People keep leaving before I finish defining the domain of the soup."'
      },
      {
        id: 'russell_barber_paradox',
        label: 'Ask if he still worries about sets containing themselves',
        reply:
          'Only when I tidy the reading table! If this parlour keeps a catalog of all catalogs that do not list themselves, where do we put the tea menu? Dillon: "Under the sugar bowl, probably." Rustle: "A scandalously pragmatic solution, Dillon. Whitehead would have needed four more appendices."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_joad',
    name: 'C.E.M. Joad-Block',
    historicalName: 'C.E.M. Joad',
    crowleyEncounter:
      'Praised Crowley’s wartime poem "Thumbs Up!" in 1941 and remained in correspondence with him as late as 1946.',
    title: 'Broadcaster of Endless Preambles & Clarifying Clauses',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_letters',
    districtId: 'corktown',
    x: 124,
    z: 89,
    robeColor: '#3d2438',
    accentColor: '#d98fb3',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_16',
    indoorX: -3.6,
    indoorZ: -0.7,
    indoorRotY: -2.2,
    seatGroup: 'left',
    greeting:
      'It depends entirely what you mean by "good evening." Are we referring to the chronological hour after dusk, or to an ethical evaluation of the weather outside this window?',
    ambientLines: [
      'It all depends what you mean by a biscuit, and whether a cracker qualifies.',
      'Before answering yes or no, allow me to define the word "chair" for twelve minutes.'
    ],
    dialogueTopics: [
      {
        id: 'joad_thumbs_up_1941',
        label: 'Ask about praising Crowley’s "Thumbs Up!" in 1941',
        reply:
          'It depends what you mean by praise! In 1941 I wrote warmly of Aleister’s wartime poem "Thumbs Up!", and we were still exchanging brisk letters in 1946. The man had tremendous gusto, even when his rhymes stomped like hobnailed boots. Dillon: "So you liked the poem?" Joad-Block: "Ah, well, it depends what you mean by liked, and indeed what you mean by a thumb."'
      },
      {
        id: 'joad_brains_trust',
        label: 'Ask if he ever answers a question directly',
        reply:
          'Never on the first try! On the radio I discovered that saying "it all depends what you mean by" buys you forty golden seconds to think of an actual point while sounding terribly learned. Dillon: "What if someone asks if your coat is on fire?" Joad-Block: "First I would clarify whether we mean literal combustion or a vivid metaphor for tweed."'
      },
      {
        id: 'joad_train_ticket',
        label: 'Ask how he arrived at the Lesser-Veil parlour tonight',
        reply:
          'Let us simply say my transit arrangements were philosophically flexible and leave the streetcar conductor out of it. Dillon: "Did you try debating the fare box?" Joad-Block: "It depends what you mean by a fare, Dillon. The driver seemed unusually literal-minded about two coins."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_coomaraswamy',
    name: 'Ananda Cooma-Swervy',
    historicalName: 'Ananda Coomaraswamy',
    crowleyEncounter:
      'Met Crowley in New York in 1916, sought his advice on launching his wife Ratan Devi’s career, and dined with him before Crowley’s affair with her.',
    title: 'Sage of Eternal Tradition & Regretted Dinner Invitations',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_monist',
    districtId: 'corktown',
    x: 88,
    z: 10,
    robeColor: '#542a30',
    accentColor: '#f0b86e',
    hatStyle: 'turban',
    modelSlot: 'npc_variant_17',
    indoorX: -4.2,
    indoorZ: -2.4,
    indoorRotY: 0.25,
    seatGroup: 'left',
    greeting:
      'Peace to you, traveler. All true art reflects the timeless, impersonal, eternal order, EXCEPT my 1916 dinner guest list in New York, which was a catastrophic lapse in mortal judgment.',
    ambientLines: [
      'Never ask a flamboyant British poet for career publicity tips over supper.',
      'Traditional metaphysics counsels serene detachment, yet I still grind my teeth about that roast.'
    ],
    dialogueTopics: [
      {
        id: 'coomaraswamy_ny_1916',
        label: 'Ask about dining with Crowley in New York in 1916',
        reply:
          'In 1916 I asked Aleister’s advice on launching my wife Ratan Devi’s recital career and invited him to dine with us like a civilized scholar. One polite supper later, he was having an affair with her! Dillon: "That is a steep consulting fee." Cooma-Swervy: "From the standpoint of eternity, all attachments pass like smoke. From the standpoint of my dining room, he owed me an apology and half a decanter."'
      },
      {
        id: 'coomaraswamy_perennialism',
        label: 'Ask how his serene traditionalist metaphysics holds up',
        reply:
          'Wonderfully, right up until somebody modernizes a teacup handle or invites a self-proclaimed prophet for curry. The ancient guild craftsman surrendered his ego entirely to the work. Dillon: "And yet you remember every detail of 1916." Cooma-Swervy: "Purely as a scholarly footnote on the collapse of modern hospitality, I assure you."'
      },
      {
        id: 'coomaraswamy_museum_curating',
        label: 'Ask what he recommends for a quiet evening',
        reply:
          'Catalogue three fourteenth-century bronzes, drink plain darjeeling, and screen every dinner guest through at least two medieval guilds before unlocking the front latch. Dillon: "What about a harmless guy from Spad-Aina?" Cooma-Swervy: "You do not own a cape lined with purple silk, so you may have the last ginger snap."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_carus',
    name: 'Paul Care-Us',
    historicalName: 'Paul Carus',
    crowleyEncounter:
      'Editor of The Open Court and The Monist who published Crowley’s essay "An Orgy of Cant" in 1916.',
    title: 'Pedantic Monist Editor & Comma Enforcement Officer',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_monist',
    districtId: 'corktown',
    x: 88,
    z: 10,
    robeColor: '#36223d',
    accentColor: '#c9a3e0',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_18',
    indoorX: 4.2,
    indoorZ: -2.4,
    indoorRotY: -0.25,
    seatGroup: 'right',
    greeting:
      'Welcome to the parlour, comma, friend! Please enunciate your subordinate clauses clearly, because sloppy punctuation fractures the unified monist harmony of the cosmos.',
    ambientLines: [
      'A misplaced comma in a quarterly journal is practically dualism.',
      'All reality is one seamless substance, neatly typeset in ten-point serif.'
    ],
    dialogueTopics: [
      {
        id: 'carus_orgy_of_cant',
        label: 'Ask about publishing Crowley’s "An Orgy of Cant" in 1916',
        reply:
          'I edited The Open Court and The Monist, and in 1916 I ran Crowley’s lively tirade "An Orgy of Cant." The man wrote like a runaway brass band, and my red fountain pen nearly caught fire fixing his punctuation! Dillon: "Why publish him if he drove your copy desk mad?" Care-Us: "Because a monist universe contains both serene German philosophy and noisy British polemics, provided the commas are correctly placed."'
      },
      {
        id: 'carus_monist_editing',
        label: 'Ask what monist editing actually means',
        reply:
          'It means mind, matter, religion, and science are all one unified order, and therefore every guest in this room must agree on whether "parlour" takes a u! Dillon: "Wait, you are arguing with Ananda Cooma-Swervy about spelling?" Care-Us: "I am harmonizing him! And Bertrand Rustle keeps mailing me postcards with missing Oxford commas too."'
      },
      {
        id: 'carus_punctuation_police',
        label: 'Ask if he ever stops proofreading spoken dialogue',
        reply:
          'Impossible. You just ended a sentence with a trailing upward inflection that desperately needed a crisp period and a paragraph break. Dillon: "Fine. Tea is hot. Period." Care-Us: "Magnificent! Crisp, unified, monist prose. I shall print that in the spring issue."'
      }
    ],
    assignedCardIds: []
  },

  // =========================================================================
  // PARLOUR 4: The Lisbon-Berlin Cafe of Heteronyms (parlour_heteronyms)
  // =========================================================================
  {
    id: 'salon_huxley',
    name: 'Aldous Hux-Leaf',
    historicalName: 'Aldous Huxley',
    crowleyEncounter:
      'Met Crowley in Berlin in October 1930. The Huxley Estate explicitly debunked the popular myth that Crowley introduced him to mescaline.',
    title: 'Over-Intellectualizer of Wallpaper & Myth Debunker',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_berlin',
    districtId: 'yorkville_cloister',
    x: 26,
    z: -108,
    robeColor: '#59411f',
    accentColor: '#f2c974',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_1',
    indoorX: -4.2,
    indoorZ: -2.4,
    indoorRotY: 0.25,
    seatGroup: 'left',
    greeting:
      'Observe the ochre stripe on this wallpaper! In its quiet verticality one perceives the entire Baroque dialectic of wool, light, and mild municipal dampness. Also, no, Crowley did NOT give me mescaline.',
    ambientLines: [
      'A single fold of my trouser cuff contains three centuries of Renaissance drapery.',
      'If one more stranger asks about cactus buttons in 1930 Berlin, I am moving to the kitchen.'
    ],
    dialogueTopics: [
      {
        id: 'huxley_berlin_1930_myth',
        label: 'Ask about meeting Crowley in Berlin in October 1930',
        reply:
          'Yes, I met Crowley in Berlin in October 1930, and we had a bizarre, talkative evening. No, he did NOT introduce me to mescaline! My own Estate had to debunk that silly legend because people love a tidy rumour more than a calendar. Dillon: "So what did you actually share in Berlin?" Hux-Leaf: "Stale café air, loud German brass, and my deep regret at sitting downwind of his cigars."'
      },
      {
        id: 'huxley_wallpaper',
        label: 'Ask why he is staring so intently at the cafe wallpaper',
        reply:
          'Look at the way the lamp hits that ochre seam! It ceases to be mere paste and paper and becomes pure Is-ness, a shimmering symphony of beige geometry. Dillon: "It is literally water-stained plaster from last April." Hux-Leaf: "Ah, yes, the perennial dampness of the Absolute. Pass the espresso before I write a forty-page essay on the wainscoting."'
      },
      {
        id: 'huxley_cafe_company',
        label: 'Ask how he finds the rest of the cafe table',
        reply:
          'Sully-Van is humming Beethoven while sketching four-dimensional spacetime on a napkin, and rumor says Fernando Per-Sona across town has ordered four coffees for himself under different names. Dillon: "Sounds like a normal night in Toronno." Hux-Leaf: "Precisely. A brave old parlour with astonishingly decent scones."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_sullivan',
    name: 'J.W.N. Sully-Van',
    historicalName: 'J.W.N. Sullivan',
    crowleyEncounter:
      'Science writer and philosopher of science shown around Berlin by Crowley in October 1930.',
    title: 'Explainer of Beethoven & Relativity Over One Espresso',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_berlin',
    districtId: 'yorkville_cloister',
    x: 26,
    z: -108,
    robeColor: '#3d3326',
    accentColor: '#d9a452',
    hatStyle: 'glasses',
    modelSlot: 'npc_variant_5',
    indoorX: 4.2,
    indoorZ: -2.4,
    indoorRotY: -0.25,
    seatGroup: 'right',
    greeting:
      'Sit right here! If you bend this spoon slightly, it illustrates both Einstein’s curved spacetime AND the modulation in Beethoven’s Opus 131 string quartet. Watch closely!',
    ambientLines: [
      'A late Beethoven fugue is basically general relativity with cellos.',
      'Hold my saucer at forty degrees so I can demonstrate the Michelson-Morley null result.'
    ],
    dialogueTopics: [
      {
        id: 'sullivan_berlin_1930',
        label: 'Ask about Crowley showing him around Berlin in October 1930',
        reply:
          'In October 1930 Aleister acted as our enthusiastic tour guide across Berlin, marching Aldous and me from bookshops to late-night tables. Half the time he lectured on poetry, and the other half I tried to explain non-Euclidean geometry over sausages. Dillon: "Who won the lecture war?" Sully-Van: "Nobody. The waiter won by bringing the bill before either of us finished a proof."'
      },
      {
        id: 'sullivan_beethoven_relativity',
        label: 'Ask how Beethoven and relativity belong on the same napkin',
        reply:
          'Both abolish rigid absolute frames! Newton gives you a stiff metronome, Einstein bends the clock, and Beethoven’s late quartets leap straight into spiritual geometry. Dillon: "I only wanted to borrow the sugar tongs." Sully-Van: "Ah, but in a rotating reference frame, the sugar tongs are actually borrowing you! Fascinating, is it not?"'
      },
      {
        id: 'sullivan_popular_science',
        label: 'Ask if people follow his cafe physics diagrams',
        reply:
          'Rarely past the third espresso ring on the tablecloth. Still, if you draw a geodesic next to a treble clef, everybody nods respectfully and stops asking you to pay for the strudel. Dillon: "That is a useful survival skill." Sully-Van: "Applied mathematics at its finest, my friend."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_pessoa',
    name: 'Fernando Per-Sona',
    historicalName: 'Fernando Pessoa',
    crowleyEncounter:
      'Met Crowley in Lisbon in September 1930 and helped stage Crowley’s famous fake suicide at Boca do Inferno.',
    title: 'Poet Arguing With Three Imaginary Selves Over Coffee',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_heteronyms',
    districtId: 'queen_west',
    x: -38,
    z: 10,
    robeColor: '#2c2724',
    accentColor: '#e8b95b',
    hatStyle: 'tophat',
    modelSlot: 'npc_variant_4',
    indoorX: 5.6,
    indoorZ: -3.1,
    indoorRotY: -0.2,
    seatGroup: 'right',
    greeting:
      'Good evening, though Alberto insists I am not actually in this room, Ricardo disapproves of my posture, and Alvaro is loudly demanding a stronger brandy. Please address whichever of us looks least tired.',
    ambientLines: [
      'I brought four chairs to this small table, and all three of my heteronyms are still complaining.',
      'To be nobody in four distinct handwriting styles is a full-time Lisbon profession.'
    ],
    dialogueTopics: [
      {
        id: 'pessoa_lisbon_1930',
        label: 'Ask about staging Crowley’s fake suicide at Boca do Inferno',
        reply:
          'In September 1930 Aleister sailed into Lisbon, and together we cooked up his grand fake suicide at the cliffs of Boca do Inferno, complete with a dramatic note left under a cigarette case! The Portuguese police were baffled and I gave utterly serious newspaper interviews. Dillon: "You helped fake a guy’s disappearance for laughs?" Per-Sona: "Alvaro thought it was hilarious, Ricardo called it vulgar, and I merely typed the press release with a straight face."'
      },
      {
        id: 'pessoa_heteronyms_arguing',
        label: 'Ask which of his heteronyms is currently talking',
        reply:
          'That is the trouble! Alberto Caeiro says a teacup is only a teacup, Ricardo Reis writes a serene ode about how brief the tea is, and Alvaro de Campos wants to hurl the saucer into a steam engine. Meanwhile Fernando sits in the corner wondering if he forgot to lock his trunk. Dillon: "Do you pay one cafe tab or four?" Per-Sona: "One tab, thankfully, though all three of them argue over the tip."'
      },
      {
        id: 'pessoa_disquiet',
        label: 'Ask if he is writing anything tonight',
        reply:
          'Three melancholy fragments on the back of a bill of lading, plus an astrological chart for a cat I saw near Spad-Aina. Dillon: "Sounds like my notebook." Per-Sona: "Splendid! If you ever feel like vanishing dramatically from your own day job, I know a lovely cliffside postcard you can borrow."'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'salon_powys',
    name: 'John Cowper Pow-Yes',
    historicalName: 'John Cowper Powys',
    crowleyEncounter:
      'Novelist and popular philosopher who praised Crowley’s wartime poem "Thumbs Up!" in 1941.',
    title: 'Ecstatic Cosmic Orator of Puddles, Bricks & Moss',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'parlour_heteronyms',
    districtId: 'queen_west',
    x: -38,
    z: 10,
    robeColor: '#4f3a20',
    accentColor: '#c9a64c',
    hatStyle: 'hood',
    modelSlot: 'npc_variant_2',
    indoorX: 3.6,
    indoorZ: -0.7,
    indoorRotY: 2.2,
    seatGroup: 'right',
    greeting:
      'BEHOLD! Even the damp smudge of moss outside this threshold quivers with primeval Celtic rapture! I nearly wept into my shoelaces just crossing the curb!',
    ambientLines: [
      'A single wet cobblestone holds more elemental ecstasy than six respectable parliaments!',
      'Press your forehead gently to a damp brick and salute the multiverse!'
    ],
    dialogueTopics: [
      {
        id: 'powys_thumbs_up_1941',
        label: 'Ask about praising Crowley’s "Thumbs Up!" in 1941',
        reply:
          'In 1941 I read Aleister’s defiant "Thumbs Up!" and cheered it straight to the Welsh hills! Whatever his theatrical follies, the old roaring bard knew how to hurl a loud, stubborn verse at a dark sky. Dillon: "You and Joad-Block both liked that poem." Pow-Yes: "Joad hedged it with twelve definitions! I simply banged my walking stick on the hearthstone and shouted YES to the clouds!"'
      },
      {
        id: 'powys_puddles_moss',
        label: 'Ask why he delivers grand cosmic speeches about puddles',
        reply:
          'Because the multiverse hides its finest magic in a cold rain-puddle and a tuft of green gutter-moss! Stare at a damp brick long enough and you feel the vast ancient hum of Saturn and Wales colliding in your coat pockets. Dillon: "My boots have been standing in puddles all night and mostly they just squeak." Pow-Yes: "A sacred primordial squeak, my dear fellow! Treasure every squelch!"'
      },
      {
        id: 'powys_cafe_tea',
        label: 'Ask if he ever dials down the cosmic rapture for tea',
        reply:
          'Never! Even this humble ginger biscuit is a golden planetary disk forged in the ovens of elemental memory! Dillon: "It came out of a cardboard tin from Kensing-Tome." Pow-Yes: "A mystic tin of boundless joy! Pass me two more before I start addressing the sugar spoon in blank verse!"'
      }
    ],
    assignedCardIds: []
  }
];

export function getSalonNpcsForBuilding(buildingId: string): SalonNpcSpec[] {
  return CROWLEY_SALON_NPCS.filter((n) => n.buildingId === buildingId);
}

export function getSalonNpcById(id: string): SalonNpcSpec | undefined {
  return CROWLEY_SALON_NPCS.find((n) => n.id === id);
}
