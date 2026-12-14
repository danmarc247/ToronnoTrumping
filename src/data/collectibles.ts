import type { CollectibleItem } from '../types/game';

export const COLLECTIBLES: CollectibleItem[] = [
  // =========================================================================
  // 1. UNFEATHERED CHICKEN PIECES (9 varieties — abundant across Toronno)
  // =========================================================================
  {
    id: 'chicken_drumstick_malkuth',
    name: 'Unfeathered Drumstick of Malkuth',
    category: 'chicken',
    description:
      'A pale, thoroughly plucked poultry leg bobbing serenely beside the curb in ankle-deep crimson liquid. Legal tender in Kensington and weirdly comforting to hold.',
    quote: {
      text: 'Remember all ye that existence is pure joy; that all the sorrows are but as shadows; they pass & are done; but there is that which remains.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:9'
    },
    aspects: { matter: 2 },
    iconSymbol: '🍗',
    color: '#e6b89c',
    spawnLocations: [
      { x: -55, z: 51, locationLabel: 'King & Spadina Curb, outside the Sweatshop' },
      { x: -40, z: 23, locationLabel: 'Queen & Spadina Red-Puddle Crosswalk' },
      { x: -20, z: 50, locationLabel: 'King & University Tram-Track Gutter' },
      { x: 17, z: 73, locationLabel: 'Front & Bay outside Union Crypt' },
      { x: 40, z: 24, locationLabel: 'Yonge & Queen Obsidian Hydrant' },
      { x: -104, z: 31, locationLabel: 'Trinity Bellwoods Gate on Queen' }
    ]
  },
  {
    id: 'chicken_wing_tahuti',
    name: 'Plucked Wing of Tahuti',
    category: 'chicken',
    description:
      'An aerodynamic, completely featherless wingtip that points stubbornly toward The Citadel whenever you drop it into a puddle. No ibis feathers remain, only goosebumps.',
    quote: {
      text: 'The Magus is the Word, the Logos, the creator of illusion and the master of the four implements of Magick.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu I)'
    },
    aspects: { matter: 1, fascination: 1 },
    iconSymbol: '🪽',
    color: '#f0cbb1',
    spawnLocations: [
      { x: -25, z: 63, locationLabel: 'Front Street Approach to The Citadel' },
      { x: -20, z: 102, locationLabel: 'Harbourfront Black Quay Pier' },
      { x: -56, z: -15, locationLabel: 'Spadina & Dundas Dragon-Gate Corner' },
      { x: 31, z: 4, locationLabel: 'Yonge-Dundas Pan-Crossroads' },
      { x: 71, z: 48, locationLabel: 'King & Church Spire Shadow' },
      { x: -10, z: -37, locationLabel: "Queen's Park South Walkway" }
    ]
  },
  {
    id: 'chicken_gizzard_saturn',
    name: 'Cold Gizzard of Saturn',
    category: 'chicken',
    description:
      'Dense, rubbery, and philosophically heavy—like a three-hour lecture on Binah delivered in a damp basement. Exchanges briskly for beeswax shapes.',
    quote: {
      text: 'He who has a why to live for can bear almost any how.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §12'
    },
    aspects: { matter: 2, silence: 1 },
    iconSymbol: '🪨',
    color: '#c9937e',
    spawnLocations: [
      { x: 3, z: 48, locationLabel: 'Bay & King Ruined Bank Steps' },
      { x: 6, z: 13, locationLabel: 'Bay & Queen Wet Tram Island' },
      { x: -58, z: -59, locationLabel: 'Spadina & Bloor North Curb' },
      { x: 40, z: -62, locationLabel: 'Yonge & Bloor Obsidian Arcade' },
      { x: 78, z: 81, locationLabel: 'Front & Jarvis Old Brick Arch' },
      { x: 8, z: 83, locationLabel: 'Union Crypt Platform Bench', buildingId: 'union_crypt' }
    ]
  },
  {
    id: 'chicken_wishbone_abyss',
    name: 'Wishbone of the Abyss',
    category: 'chicken',
    description:
      'A translucent V-shaped collarbone rinsed clean by Toronno’s scarlet tide. Snap it only if you are prepared to cross Choronzon without a raincoat.',
    quote: {
      text: 'And if you gaze long enough into an abyss, the abyss will gaze back into you.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §146'
    },
    aspects: { matter: 1, silence: 1 },
    iconSymbol: '⑂',
    color: '#efe1ce',
    spawnLocations: [
      { x: -28, z: -70, locationLabel: 'University & Bloor Crystal Edge' },
      { x: -56, z: -92, locationLabel: 'Spadina & Davenport Ridge Steps' },
      { x: 12, z: -34, locationLabel: 'Bay & College Lantern Post' },
      { x: 70, z: -41, locationLabel: 'Jarvis & Carlton Conservatory Fence' },
      { x: 97, z: -10, locationLabel: 'Parliament & Dundas Canal Bridge' },
      { x: -96, z: -34, locationLabel: 'Ossington & College Red Gutter' }
    ]
  },
  {
    id: 'chicken_breast_assiah',
    name: 'Raw Breast of Assiah',
    category: 'chicken',
    description:
      'An alarmingly neat, boneless cut of metaphysical poultry wrapped in wax paper stamped "PROPERTY OF ASSIAH MUNICIPAL PROVISIONS." Cold to the touch.',
    quote: {
      text: 'Every intentional act is a Magical Act.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice, Introduction'
    },
    aspects: { matter: 2 },
    iconSymbol: '🥩',
    color: '#e8b4a6',
    spawnLocations: [
      { x: -52, z: -12, locationLabel: 'Kensington Wax-Bazaar Alley' },
      { x: -35, z: -8, locationLabel: 'Dundas Street outside Kensington' },
      { x: -66, z: 15, locationLabel: 'Queen West Velvet Quarter Curb' },
      { x: 72, z: 24, locationLabel: 'Queen & Jarvis Gutter Grate' },
      { x: 103, z: 63, locationLabel: 'Parliament & King Distillery Gate' },
      { x: -43, z: -13, locationLabel: 'Kensington Wax-Foundry Counter', buildingId: 'wax_foundry' }
    ]
  },
  {
    id: 'chicken_crimson_thigh',
    name: 'Crimson-Soaked Thigh',
    category: 'chicken',
    description:
      'Marinated indefinitely in Toronno’s ankle-deep scarlet street-fluid. Local mesmerists claim it conducts the Universal Magnetic Tide better than copper.',
    quote: {
      text: 'A fluid universally diffused, so continuous as not to admit of a vacuum, incomparably subtle, and naturally susceptible of receiving, propagating, and communicating all motor impressions, is the medium of this influence.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 2'
    },
    aspects: { matter: 1, fluid: 1 },
    iconSymbol: '🍖',
    color: '#c84b4b',
    spawnLocations: [
      { x: -54, z: 76, locationLabel: 'Spadina & Front Flooded Crossing' },
      { x: -56, z: 102, locationLabel: 'Spadina Quay Red Tide' },
      { x: 40, z: 102, locationLabel: 'Yonge Quay Ferry Slip' },
      { x: 97, z: 18, locationLabel: 'Queen & Parliament East Viaduct' },
      { x: 104, z: -34, locationLabel: 'Lower Don Crimson Canal Footbridge' },
      { x: -96, z: 50, locationLabel: 'Ossington & King Stone Bollard' }
    ]
  },
  {
    id: 'chicken_neck_putrefactio',
    name: 'Damp Neck of Putrefactio',
    category: 'chicken',
    description:
      'A modest, lugubrious neck-piece in the earliest stage of the nigredo. Dragons consider it an hors d’oeuvre; Coalbucket calls it "typical Toronno gastronomy."',
    quote: {
      text: 'You must be ready to burn yourself in your own flame: how could you become new, if you had not first become ashes?',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On the Way of the Creator'
    },
    aspects: { matter: 1, will: 1 },
    iconSymbol: '🦴',
    color: '#b88572',
    spawnLocations: [
      { x: 98, z: 43, locationLabel: 'Distillery Brick Lane at King' },
      { x: 102, z: 85, locationLabel: 'Parliament & Front Kiln Shadow' },
      { x: 72, z: 102, locationLabel: 'Jarvis Quay Slipway' },
      { x: 33, z: 70, locationLabel: 'Yonge & Front Rain-Spout' },
      { x: -24, z: 21, locationLabel: 'Queen & University Court Steps' }
    ]
  },
  {
    id: 'chicken_carcass_lunchbox',
    name: 'Bare Carcass of the Sweatshop Lunchbox',
    category: 'chicken',
    description:
      'Dillon’s own forgotten midnight shift supper—plucked naked, stripped of dignity, yet rich in stubborn terrestrial endurance. Worth a full poultry credit anywhere in town.',
    quote: {
      text: 'The word of Sin is Restriction.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:41'
    },
    aspects: { matter: 2 },
    iconSymbol: '🧺',
    color: '#d9b59a',
    spawnLocations: [
      { x: -65, z: 43, locationLabel: 'Sweatshop Cutting Table #4', buildingId: 'sweatshop' },
      { x: -42, z: 36, locationLabel: 'Spadina Alley beside the Sweatshop' },
      { x: -72, z: 59, locationLabel: 'King West Loom-Dock' },
      { x: -96, z: -4, locationLabel: 'Ossington & Dundas Corner' },
      { x: -20, z: -4, locationLabel: 'University & Dundas Median' }
    ]
  },
  {
    id: 'chicken_liver_haruspex',
    name: 'Haruspex’s Pale Chicken Liver',
    category: 'chicken',
    description:
      'Diviners in Kensington read tomorrow’s streetcar delays from its lobes. Unfeathered by definition, glistening in the neon drizzle.',
    quote: {
      text: 'There are no facts, only interpretations.',
      author: 'Friedrich Knee-Ache',
      source: 'Nachlass / The Will to Power §481'
    },
    aspects: { matter: 1, fluid: 1 },
    iconSymbol: '🫀',
    color: '#a85652',
    spawnLocations: [
      { x: -56, z: -33, locationLabel: 'Spadina & College Circle' },
      { x: 38, z: -35, locationLabel: 'Yonge & Carlton Subway Grate' },
      { x: 10, z: -61, locationLabel: 'Bay & Bloor Midnight Kiosk' },
      { x: 65, z: -68, locationLabel: 'Jarvis & Bloor Ravine Edge' },
      { x: 40, z: -104, locationLabel: 'Yonge & Davenport Escarpment' }
    ]
  },

  // =========================================================================
  // 2. OCCULT MAGNETISM & HYPNOTISM (9 items)
  // =========================================================================
  {
    id: 'mag_baquet_rod',
    name: 'Mesmer-Eyes’s Baquet Iron Rod',
    category: 'magnetism',
    description:
      'A bent bar of magnetized iron pried from an oak tub filled with ground glass, iron filings, and dark water. Vibrates faintly whenever Lake Aleister shifts.',
    quote: {
      text: 'Properties are manifested, particularly in the human body, analogous to those of the magnet; one distinguishes in it poles that are equally different and opposite, which can be communicated, changed, destroyed, and reinforced.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 9'
    },
    aspects: { fluid: 3, will: 1 },
    iconSymbol: '🧲',
    color: '#5fa8d3',
    spawnLocations: [
      { x: -5, z: 95, locationLabel: 'Miracle Chapel Oak Baquet', buildingId: 'miracle_chapel' },
      { x: -12, z: 106, locationLabel: 'Harbourfront Quay Pier Bollard' }
    ]
  },
  {
    id: 'mag_du_potet_mirror',
    name: 'Baron du Pot-Kettle’s Magic Mirror',
    category: 'magnetism',
    description:
      'A portable slate square dusted with finely sifted wood charcoal. Stare into its negative blackness too long and your own nervous impressions crawl out wearing hats.',
    quote: {
      text: 'He assists the vital projection of this light by means of an absorbent apparatus which he calls the Magic Mirror—a circle or square covered with powdered charcoal, finely sifted.',
      author: 'Éliphas Lévi (on Baron du Pot-Kettle)',
      source: 'The History of Magic, Book VII'
    },
    aspects: { fascination: 3, silence: 2 },
    iconSymbol: '◼',
    color: '#3f3d56',
    spawnLocations: [
      { x: -73, z: 17, locationLabel: 'Velvet Salon Back Alcove', buildingId: 'velvet_salon' },
      { x: -82, z: 17, locationLabel: 'Queen Street West Mirror-Peddler Stoop' }
    ]
  },
  {
    id: 'mag_puysegur_pendulum',
    name: 'Puysé-Gourd’s Somnambulic Pendulum',
    category: 'magnetism',
    description:
      'A brass plumb suspended from braided horsehair. Swings in calm, lucid arcs that persuade exhausted garment workers to diagnose their own souls.',
    quote: {
      text: 'The entire doctrine of Animal Magnetism is contained in the two words: Believe and Want. I believe that I have the power to set into action the vital principle of my fellow-men; I want to make use of it; this is all my science and all my means.',
      author: 'Marquis de Puysé-Gourd',
      source: 'Address to the Société Harmonique des Amis Réunis, Strasbourg (1785)'
    },
    aspects: { fascination: 3, fluid: 1 },
    iconSymbol: '⧖',
    color: '#d9b44a',
    spawnLocations: [
      { x: -43, z: -47, locationLabel: "Philosopher's Cloister Reading Desk", buildingId: 'philosopher_cloister' },
      { x: -30, z: -27, locationLabel: "Queen's Park West Bench" }
    ]
  },
  {
    id: 'mag_lodestone_polarity',
    name: 'Lodestone of Dual Polarity',
    category: 'magnetism',
    description:
      'A rough lump of magnetite bound in bruised brass. Attracts iron filings, stray needles from Dillon’s coat, and the wandering gaze of Bay Street brokers.',
    quote: {
      text: 'The property of the animal body which renders it susceptible to the influence of heavenly bodies, and to the reciprocal action of those which surround it, manifested by its analogy with the magnet, has led me to call it Animal Magnetism.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 10'
    },
    aspects: { fluid: 2, matter: 2 },
    iconSymbol: '◈',
    color: '#6b7a8f',
    spawnLocations: [
      { x: -36, z: -18, locationLabel: 'Kensington & Dundas Ironmonger Crate' },
      { x: 7, z: 33, locationLabel: 'Bay Street Granite Plinth' }
    ]
  },
  {
    id: 'mag_fascination_monocle',
    name: 'Monocle of Fixed Fascination',
    category: 'magnetism',
    description:
      'Smoked Bohemian glass ground for unblinking hypnotic passes. Wearing it makes Toronno’s billboards read aloud in polite 19th-century French.',
    quote: {
      text: 'It is, like light, augmented and reflected by mirrors.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 15'
    },
    aspects: { fascination: 3 },
    iconSymbol: '◎',
    color: '#e3c16f',
    spawnLocations: [
      { x: 40, z: 8, locationLabel: 'Yonge Street Arcade Threshold' },
      { x: -33, z: 85, locationLabel: 'The Citadel Observation Rail', buildingId: 'citadel' }
    ]
  },
  {
    id: 'mag_copper_fluid_wire',
    name: 'Copper Fluid-Conducting Wire',
    category: 'magnetism',
    description:
      'Coiled verdigris wire meant to link sufferers into a magnetic chain. Smells faintly of ozone, wet pennies, and municipal bureaucracy.',
    quote: {
      text: 'This magnetic virtue may be accumulated, concentrated, and transported.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 17'
    },
    aspects: { fluid: 2, fascination: 1 },
    iconSymbol: '∿',
    color: '#c87544',
    spawnLocations: [
      { x: 12, z: 95, locationLabel: 'Bay Street Underpass South of Union' },
      { x: 63, z: 67, locationLabel: 'Star-Cistern Rim Conduit', buildingId: 'star_cistern' }
    ]
  },
  {
    id: 'mag_magnetized_elm_leaf',
    name: 'Magnetized Leaf of Buzancy’s Elm',
    category: 'magnetism',
    description:
      'A pressed, silver-veined elm leaf said to descend from the great tree Puysé-Gourd magnetized in 1784. Still hums when held near Trinity Bellwoods’ white birches.',
    quote: {
      text: 'Its action takes place at a distance, without the aid of any intermediate body.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 14'
    },
    aspects: { fluid: 2, silence: 2 },
    iconSymbol: '🍃',
    color: '#6fb384',
    spawnLocations: [
      { x: -96, z: 11, locationLabel: 'Trinity Birch-Hollow North Edge' },
      { x: 81, z: -23, locationLabel: 'Allan Gardens Conservatory Fern-Bed', buildingId: 'allan_glasshouse' }
    ]
  },
  {
    id: 'mag_astral_glass_harmonica',
    name: 'Cracked Glass Armonica Bowl',
    category: 'magnetism',
    description:
      'A rim of blown lead crystal from Mesmer-Eyes’s own salon instrument. Wet a finger in Toronno’s red puddle and it sings an unearthly B-flat that stills restless nerves.',
    quote: {
      text: 'It is communicated, propagated, and augmented by sound.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 16'
    },
    aspects: { fluid: 2, fascination: 2 },
    iconSymbol: '🔔',
    color: '#88c5e8',
    spawnLocations: [
      { x: 61, z: 41, locationLabel: 'St. James Organ Loft Step', buildingId: 'st_james_nave' },
      { x: -73, z: 9, locationLabel: 'Queen West Acoustic Alley' }
    ]
  },
  {
    id: 'mag_cord_of_rapport',
    name: 'Silken Cord of Magnetic Rapport',
    category: 'magnetism',
    description:
      'A crimson-dyed hemp cord used to bind patients around a baquet without restricting their circulation—or their Will.',
    quote: {
      text: 'The empire of will over the Astral Light, which is the physical soul of the four elements, is represented in Magic, by the Pentagram.',
      author: 'Éliphas Lévi',
      source: 'Transcendental Magic: Its Doctrine and Ritual'
    },
    aspects: { will: 2, fluid: 2 },
    iconSymbol: '➰',
    color: '#b83b5e',
    spawnLocations: [
      { x: -75, z: 15, locationLabel: 'Velvet Salon Curtain Tassel', buildingId: 'velvet_salon' },
      { x: -7, z: 97, locationLabel: 'Miracle Chapel Side Pew', buildingId: 'miracle_chapel' }
    ]
  },

  // =========================================================================
  // 3. EGYPTIAN ARTIFACTS & KEMETIC MYSTERIES (9 items)
  // =========================================================================
  {
    id: 'egy_ushabti_khonsu',
    name: 'Ushabti of Ankh-af-na-Khonsu',
    category: 'egyptian',
    description:
      'A blue-glazed faience funerary servant carrying tiny hoes. Dillon briefly hoped it would cover his Spadina sweatshop shift, but it only answers in Middle Egyptian.',
    quote: {
      text: "'Here I am' you shall say, when you are counted off at any time to serve there, to cultivate the fields, to water the banks, to ferry the sand of the west to the east.",
      author: 'Ancient Egyptian Funerary Text',
      source: 'The Book of the Dead (Pert em Hru), Chapter 6'
    },
    aspects: { matter: 2, silence: 2 },
    iconSymbol: '🗿',
    color: '#3d99b8',
    spawnLocations: [
      { x: -9, z: -73, locationLabel: 'ROM Crystal Vault Display Pedestal', buildingId: 'rom_vault' },
      { x: -5, z: -57, locationLabel: 'Bloor Street Crystal Plaza' }
    ]
  },
  {
    id: 'egy_scarab_khephra',
    name: 'Obsidian Scarab of Khephra',
    category: 'egyptian',
    description:
      'A heavy black basalt heart-scarab inscribed on its underside against self-betrayal. Warm as noon sun even in Toronno’s endless midnight.',
    quote: {
      text: 'O my heart which I had from my mother! Do not stand up against me as a witness, do not be opposed to me in the tribunal, do not be hostile to me in the presence of the Keeper of the Balance.',
      author: 'Ancient Egyptian Funerary Text',
      source: 'The Book of the Dead (Papyrus of Ani), Chapter 30B'
    },
    aspects: { will: 3, silence: 1 },
    iconSymbol: '🪲',
    color: '#2e3847',
    spawnLocations: [
      { x: 104, z: -20, locationLabel: 'Lower Don Canal Retaining Wall' },
      { x: 94, z: -59, locationLabel: 'Bloor Viaduct Eastern Pier' }
    ]
  },
  {
    id: 'egy_feather_maat',
    name: 'Ostrich Feather of Ma’at',
    category: 'egyptian',
    description:
      'Impossibly dry despite the crimson mist. The sole standard by which hearts, court filings, and overdue wizard-cloak invoices are weighed at Osgoode Hall.',
    quote: {
      text: 'I have not added to the weights of the scales; I have not misread the pointer of the scales.',
      author: 'Ancient Egyptian Funerary Text',
      source: 'The Book of the Dead, Chapter 125 (Declaration of Innocence)'
    },
    aspects: { silence: 3, fascination: 1 },
    iconSymbol: '🪶',
    color: '#f2e8cf',
    spawnLocations: [
      { x: -9, z: 15, locationLabel: 'Osgoode Hall Clerk’s Lectern', buildingId: 'osgoode_hall' },
      { x: -20, z: 10, locationLabel: 'University Avenue Courthouse Fence' }
    ]
  },
  {
    id: 'egy_ankh_wet_bronze',
    name: 'Ankh of Wet Bronze',
    category: 'egyptian',
    description:
      'A heavy green-patinated key of life dredged from the Harbourfront piers. Drips an amber condensation that refuses to mix with the red street-liquid.',
    quote: {
      text: 'Homage to thee, O thou who hast come as Khepera, Khepera the creator of the gods, Thou art seated on thy throne, thou risest up in the sky.',
      author: 'Ancient Egyptian Hymn',
      source: 'The Book of the Dead (Papyrus of Ani), Hymn to Ra'
    },
    aspects: { fluid: 2, will: 2 },
    iconSymbol: '☥',
    color: '#52997a',
    spawnLocations: [
      { x: -40, z: 102, locationLabel: 'Harbourfront Quay Bronze Mooring' },
      { x: 63, z: 69, locationLabel: 'Star-Cistern Lower Step', buildingId: 'star_cistern' }
    ]
  },
  {
    id: 'egy_canopic_stopper',
    name: 'Jackal-Headed Canopic Stopper',
    category: 'egyptian',
    description:
      'Carved alabaster lid of Duamutef, smelling faintly of natron, myrrh, and damp Ontario limestone. Keep away from unfeathered chicken gizzards lest they swap places.',
    quote: {
      text: 'There is no part of me that is not of the Gods.',
      author: 'Ancient Egyptian Text / Aleister Crowley',
      source: 'The Book of the Dead, Ch. 42 (adopted in Magick in Theory and Practice)'
    },
    aspects: { silence: 2, matter: 2 },
    iconSymbol: '⚱',
    color: '#d8ccb8',
    spawnLocations: [
      { x: -12, z: -75, locationLabel: 'ROM Crystal Vault North Sarcophagus', buildingId: 'rom_vault' },
      { x: 88, z: -34, locationLabel: 'Carlton Street Ravine Overlook' }
    ]
  },
  {
    id: 'egy_stele_rubbing',
    name: 'Charcoal Rubbing of Stele 666',
    category: 'egyptian',
    description:
      'A folded linen sheet bearing the winged globe of Hadit, the arched starry body of Nuit, and Ra-Hoor-Khuit enthroned. Taken hurriedly before ROM security noticed.',
    quote: {
      text: 'A Ka dua, Tuf ur biu, Bi a’a chefu, Dudu nur af an nuteru!',
      author: 'Stele of Ankh-af-na-Khonsu (666)',
      source: 'Stele of Revealing (Crowley transliteration, Liber AL Appendix / Book 4)'
    },
    aspects: { will: 2, fascination: 2, silence: 1 },
    iconSymbol: '📜',
    color: '#d9a441',
    spawnLocations: [
      { x: -10, z: -72, locationLabel: 'ROM Crystal Vault Inner Alcove', buildingId: 'rom_vault' },
      { x: -35, z: 83, locationLabel: 'The Citadel Archive Table', buildingId: 'citadel' }
    ]
  },
  {
    id: 'egy_sistrum_hathor',
    name: 'Tarnished Sistrum of Hathor',
    category: 'egyptian',
    description:
      'A looped brass rattle whose loose bronze bars chime whenever Venus rises behind Toronno’s storm clouds. Scares away bad advice and anxious pigeons.',
    quote: {
      text: 'Beauty and strength, leaping laughter and delicious languor, force and fire, are of us.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:20'
    },
    aspects: { fluid: 2, fascination: 2 },
    iconSymbol: '☤',
    color: '#d49a4a',
    spawnLocations: [
      { x: -96, z: 36, locationLabel: 'Ossington Birch-Hollow South Path' },
      { x: -73, z: 15, locationLabel: 'Velvet Salon Harp Stand', buildingId: 'velvet_salon' }
    ]
  },
  {
    id: 'egy_eye_udjat',
    name: 'Faience Eye of Heru-ra-ha',
    category: 'egyptian',
    description:
      'A turquoise amulet uniting the active gaze of Ra-Hoor-Khuit with the silent vigil of Hoor-paar-kraat. Sees cleanly through fluorescent office lighting.',
    quote: {
      text: 'The Khabs is in the Khu, not the Khu in the Khabs. Worship then the Khabs, and behold my light shed over you!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:8–9'
    },
    aspects: { will: 2, silence: 2 },
    iconSymbol: '𓂀',
    color: '#3cb4c4',
    spawnLocations: [
      { x: -26, z: -45, locationLabel: "Queen's Park Northern Monument" },
      { x: -65, z: -101, locationLabel: 'Casa Loma Watchtower Sill', buildingId: 'casa_loma' }
    ]
  },
  {
    id: 'egy_papyrus_ani',
    name: 'Damp Fragment of the Papyrus of Ani',
    category: 'egyptian',
    description:
      'A water-spotted strip of reed-paper asserting dominion over yesterday and tomorrow alike. Slight red splash marks along the margin.',
    quote: {
      text: 'I am Yesterday; I know To-morrow.',
      author: 'Ancient Egyptian Funerary Text',
      source: 'The Book of the Dead (Papyrus of Ani), Chapter 17'
    },
    aspects: { fascination: 2, silence: 2 },
    iconSymbol: '𓆣',
    color: '#c9b37e',
    spawnLocations: [
      { x: -38, z: -71, locationLabel: 'Bloor & St. George Bookstall Curb' },
      { x: 53, z: 48, locationLabel: 'King & Church Cloister Corner' }
    ]
  },

  // =========================================================================
  // 4. NIETZSCHEAN & PHILOSOPHICAL ARTIFACTS (8 items)
  // =========================================================================
  {
    id: 'phil_wet_zarathustra',
    name: 'Pocket Zarathustra Soaked in Red Liquid',
    category: 'philosophical',
    description:
      'A battered Reclam paperback dropped into University Avenue’s crimson tide. Every aphorism about mountain air now squelches slightly when turned.',
    quote: {
      text: 'I would believe only in a god who could dance.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On Reading and Writing'
    },
    aspects: { will: 2, fascination: 2 },
    iconSymbol: '📕',
    color: '#b83232',
    spawnLocations: [
      { x: -45, z: -49, locationLabel: "Philosopher's Cloister Archway", buildingId: 'philosopher_cloister' },
      { x: -47, z: -56, locationLabel: 'University of Toronno Front Campus Path' }
    ]
  },
  {
    id: 'phil_tuning_hammer',
    name: 'Tuning-Fork Hammer for Hollow Idols',
    category: 'philosophical',
    description:
      'Not a sledgehammer, as philistines suppose, but a resonant steel auscultation mallet for tapping inflated statues, solemn bishops, and Bay Street debt covenants.',
    quote: {
      text: 'To sound out idols... this time idols are not merely idols of the age, but eternal idols, which are here touched with a hammer as with a tuning fork.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Preface'
    },
    aspects: { will: 3, fascination: 1 },
    iconSymbol: '🔨',
    color: '#b3bac4',
    spawnLocations: [
      { x: 12, z: 58, locationLabel: 'Bay Street Fallen Pedestal' },
      { x: -67, z: -101, locationLabel: 'Casa Loma Armoury Rack', buildingId: 'casa_loma' }
    ]
  },
  {
    id: 'phil_alpine_salt',
    name: 'Vial of Sils-Maria Alpine Salt',
    category: 'philosophical',
    description:
      'Six thousand feet beyond man and time, bottled in clear apothecary glass. Keeps one’s perspective sharp during humid Toronno nights.',
    quote: {
      text: 'In the mountains the shortest way is from peak to peak: but for that one must have long legs.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On Reading and Writing'
    },
    aspects: { silence: 2, will: 2 },
    iconSymbol: '🧂',
    color: '#e8eef5',
    spawnLocations: [
      { x: -56, z: -78, locationLabel: 'Spadina Escarpment Stairs' },
      { x: -80, z: -92, locationLabel: 'Davenport Ridge Overlook' }
    ]
  },
  {
    id: 'phil_recurrence_metronome',
    name: 'Eternal Recurrence Metronome',
    category: 'philosophical',
    description:
      'A mahogany clockwork tick-box whose pendulum never winds down. Each click asks whether you would cheerfully sew wizard sleeves again for eternity.',
    quote: {
      text: 'The eternal hourglass of existence is turned upside down again and again, and you with it, speck of dust!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §341'
    },
    aspects: { silence: 3, will: 1 },
    iconSymbol: '⏳',
    color: '#a87c4f',
    spawnLocations: [
      { x: -43, z: -49, locationLabel: "Philosopher's Cloister Sundial", buildingId: 'philosopher_cloister' },
      { x: 7, z: 85, locationLabel: 'Union Crypt Stopped Clock', buildingId: 'union_crypt' }
    ]
  },
  {
    id: 'phil_tightrope_chalk',
    name: 'Tightrope Walker’s Balance Chalk',
    category: 'philosophical',
    description:
      'Pressed magnesium carbonate for gripping high cables strung between Beast and Overman—or between Spadina and Bay.',
    quote: {
      text: 'Man is a rope, tied between beast and overman—a rope over an abyss.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §4'
    },
    aspects: { will: 2, silence: 1 },
    iconSymbol: '⟋',
    color: '#e8e5dc',
    spawnLocations: [
      { x: 40, z: -18, locationLabel: 'Yonge Street Tightrope Billboard' },
      { x: 97, z: -68, locationLabel: 'Bloor & Parliament Viaduct Rail' }
    ]
  },
  {
    id: 'phil_dancing_star_prism',
    name: 'Chaos-Glass of the Dancing Star',
    category: 'philosophical',
    description:
      'A flawed optical prism that refracts sodium streetlights into unstable constellations. Refuses to project straight lines.',
    quote: {
      text: 'One must still have chaos in oneself to be able to give birth to a dancing star.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §5'
    },
    aspects: { fascination: 2, will: 2 },
    iconSymbol: '✦',
    color: '#f2c94c',
    spawnLocations: [
      { x: -20, z: -22, locationLabel: "Queen's Park Southern Rim" },
      { x: 61, z: 69, locationLabel: 'Star-Cistern Mirror Edge', buildingId: 'star_cistern' }
    ]
  },
  {
    id: 'phil_amor_fati_coin',
    name: 'Lead Medallion of Amor Fati',
    category: 'philosophical',
    description:
      'Stamped with a smiling skull wading calmly through puddles. Reminds its bearer to want nothing different—not even soggy boots.',
    quote: {
      text: 'My formula for greatness in a human being is amor fati: that one wants nothing to be different, not forward, not backward, not in all eternity.',
      author: 'Friedrich Knee-Ache',
      source: 'Ecce Homo, Why I Am So Clever §10'
    },
    aspects: { fluid: 2, silence: 2 },
    iconSymbol: '🪙',
    color: '#8f96a3',
    spawnLocations: [
      { x: -16, z: 71, locationLabel: 'University & Front Storm Drain' },
      { x: 40, z: 50, locationLabel: 'Yonge & King Midnight Crossing' }
    ]
  },
  {
    id: 'phil_hermit_lantern',
    name: 'Diogenes-at-UofT Tin Lantern',
    category: 'philosophical',
    description:
      'Smells of whale oil, wet wool, and disappointed epistemology. Still searching Queen’s Park for one honest bureaucrat.',
    quote: {
      text: 'All truly great thoughts are conceived while walking.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §34'
    },
    aspects: { fascination: 2, silence: 1 },
    iconSymbol: '🏮',
    color: '#e0a94f',
    spawnLocations: [
      { x: -41, z: -34, locationLabel: 'College Street by U of T Gate' },
      { x: -45, z: -47, locationLabel: "Philosopher's Cloister Gatepost", buildingId: 'philosopher_cloister' }
    ]
  },

  // =========================================================================
  // 5. SPADINA SWEATSHOP ARTIFACTS (7 items)
  // =========================================================================
  {
    id: 'sweat_midnight_thread',
    name: 'Spool of Midnight Shroud Thread',
    category: 'sweatshop',
    description:
      'Triple-ply waxed black linen strong enough to hem an Archmage’s mantle against Lake Aleister gales—or stitch a minor tear in the Veil of Paroketh.',
    quote: {
      text: 'I am divided for love’s sake, for the chance of union.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:29'
    },
    aspects: { matter: 2, fascination: 1 },
    iconSymbol: '🧵',
    color: '#3b354a',
    spawnLocations: [
      { x: -67, z: 41, locationLabel: 'Sweatshop Thread-Rack', buildingId: 'sweatshop' },
      { x: -34, z: 31, locationLabel: 'Spadina Garment Loading Dock' }
    ]
  },
  {
    id: 'sweat_velvet_offcut',
    name: 'Heavy Black Velvet Offcut',
    category: 'sweatshop',
    description:
      'A triangular remnant from an order of forty-four ceremonial wizard-overgarments. Absorbs light, moonlight, and Foreman Malachi’s passive-aggressive sighs.',
    quote: {
      text: 'My colour is black to the blind, but the blue & gold are seen of the seeing.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:60'
    },
    aspects: { matter: 2, silence: 1 },
    iconSymbol: '🖤',
    color: '#292433',
    spawnLocations: [
      { x: -65, z: 41, locationLabel: 'Sweatshop Floor Scrap-Bin', buildingId: 'sweatshop' },
      { x: -68, z: 50, locationLabel: 'King Street West Freight Alley' }
    ]
  },
  {
    id: 'sweat_admonition_thimble',
    name: 'Brass Thimble of HR Admonition',
    category: 'sweatshop',
    description:
      'Engraved with the Spadina Guild motto: "NO EXISTENTIAL DREAD ON COMPANY TIME." Protects Dillon’s thumb from needles and premature enlightenment.',
    quote: {
      text: 'Thou hast no right but to do thy will. Do that, and no other shall say nay.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:42–43'
    },
    aspects: { matter: 2, will: 1 },
    iconSymbol: '🪖',
    color: '#c99b44',
    spawnLocations: [
      { x: -66, z: 43, locationLabel: 'Sweatshop Foreman’s Desk', buildingId: 'sweatshop' },
      { x: -56, z: 62, locationLabel: 'Spadina Streetcar Shelter' }
    ]
  },
  {
    id: 'sweat_twelve_hour_card',
    name: 'Stamped 12-Hour Timecard',
    category: 'sweatshop',
    description:
      'Punched in indigo ink at 18:00 and again at 06:00, though the sun never actually rose in between. Counts as legal evidence of Saturnian endurance.',
    quote: {
      text: 'Was that life? Well then! Once more!',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part III: On the Vision and the Riddle §1'
    },
    aspects: { matter: 2, silence: 1 },
    iconSymbol: '🎫',
    color: '#d4c8a9',
    spawnLocations: [
      { x: -64, z: 42, locationLabel: 'Sweatshop Punch-Clock Wall', buildingId: 'sweatshop' },
      { x: -42, z: 50, locationLabel: 'King & Peter Red-Liquid Curb' }
    ]
  },
  {
    id: 'sweat_chalk_tailor',
    name: 'Tailor’s Chalk of Unpaid Overtime',
    category: 'sweatshop',
    description:
      'Flat wax-clay wedge used for drafting pointed wizard sleeves and emergency protective circles around spilled soup.',
    quote: {
      text: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:44'
    },
    aspects: { fascination: 2, matter: 1 },
    iconSymbol: '◇',
    color: '#d8e3e7',
    spawnLocations: [
      { x: -67, z: 43, locationLabel: 'Sweatshop Drafting Chalkboard', buildingId: 'sweatshop' },
      { x: -56, z: 12, locationLabel: 'Spadina & Richmond Corner' }
    ]
  },
  {
    id: 'sweat_bobbin_lead',
    name: 'Lead-Weighted Loom Bobbin',
    category: 'sweatshop',
    description:
      'Spun down to its last three inches of thread. Heavy enough to anchor a floating astral body or silence a chattering sewing pedal.',
    quote: {
      text: 'What does not destroy me, makes me stronger.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §8'
    },
    aspects: { matter: 3 },
    iconSymbol: '⚙',
    color: '#6e737b',
    spawnLocations: [
      { x: -65, z: 40, locationLabel: 'Sweatshop Treadle Machine #7', buildingId: 'sweatshop' },
      { x: -33, z: 46, locationLabel: 'King Street Sewer Grate' }
    ]
  },
  {
    id: 'sweat_collar_pattern',
    name: 'Stiff Wizard-Collar Pattern',
    category: 'sweatshop',
    description:
      'Manila oaktag template for a dramatic stand-up necromancer collar. Annotated in pencil: "Customer requests extra brooding silhouette; paid in gizzards."',
    quote: {
      text: 'The Universe is the Practical Joke of the General at the Expense of the Particular.',
      author: 'Aleister Crowley',
      source: 'The Book of Lies'
    },
    aspects: { fascination: 1, matter: 2 },
    iconSymbol: '📐',
    color: '#c7a977',
    spawnLocations: [
      { x: -68, z: 42, locationLabel: 'Sweatshop Pattern Hook', buildingId: 'sweatshop' },
      { x: -77, z: 43, locationLabel: 'Spadina West Garment Alley' }
    ]
  },

  // =========================================================================
  // 6. ARCANE SUPPLIES (8 items — 7 Shop Items for Kensington Wax-Foundry)
  // =========================================================================
  {
    id: 'arc_wax_dodecahedron',
    name: 'Beeswax Dodecahedron of Assiah',
    category: 'arcane_supply',
    description:
      'Twelve pentagonal facets hand-poured in Kensington Market from dark Ontario comb. Plato’s fifth solid, smelling faintly of clover and thunder.',
    quote: {
      text: 'That which is below is like that which is above, and that which is above is like that which is below, to accomplish the miracles of the one thing.',
      author: 'Hermes Trismegistus',
      source: 'Tabula Smaragdina (The Emerald Tablet)'
    },
    aspects: { matter: 2, silence: 2 },
    iconSymbol: '⬠',
    color: '#e0a938',
    isShopItem: true,
    chickenPrice: 2,
    spawnLocations: [
      { x: -45, z: -15, locationLabel: 'Kensington Wax-Foundry Shelf', buildingId: 'wax_foundry' }
    ]
  },
  {
    id: 'arc_unicursal_chalk',
    name: 'Box of Unicursal Hexagram Chalk',
    category: 'arcane_supply',
    description:
      'Six sticks of silver-dusted chalk engineered to draw the six-pointed planetary star in one unbroken stroke without smudging in red rain.',
    quote: {
      text: 'Magick is the Science and Art of causing Change to occur in conformity with Will.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice, Introduction'
    },
    aspects: { will: 2, fascination: 1 },
    iconSymbol: '✶',
    color: '#d9d9e8',
    isShopItem: true,
    chickenPrice: 1,
    spawnLocations: [
      { x: -43, z: -15, locationLabel: 'Kensington Wax-Foundry Bin', buildingId: 'wax_foundry' },
      { x: -56, z: 13, locationLabel: 'Dundas & Augusta Chalk Curb' }
    ]
  },
  {
    id: 'arc_tallow_taper',
    name: 'Black Tallow Taper of Saturn',
    category: 'arcane_supply',
    description:
      'A soot-black candle dipped seven times in silence. Burns with a tiny violet halo that makes even unpaid utility bills look ceremonial.',
    quote: {
      text: 'TO KNOW, TO DARE, TO WILL, TO KEEP SILENCE—such are the four words of the Magus, inscribed upon the four symbolical forms of the sphinx.',
      author: 'Éliphas Lévi',
      source: 'Transcendental Magic: Its Doctrine and Ritual'
    },
    aspects: { silence: 2, will: 1 },
    iconSymbol: '🕯',
    color: '#4a4054',
    isShopItem: true,
    chickenPrice: 1,
    spawnLocations: [
      { x: -44, z: -13, locationLabel: 'Kensington Wax-Foundry Candle Rack', buildingId: 'wax_foundry' },
      { x: 63, z: 39, locationLabel: 'St. James Secret Nave Votive Tray', buildingId: 'st_james_nave' }
    ]
  },
  {
    id: 'arc_geomantic_dice',
    name: 'Carved Geomantic Bone Dice',
    category: 'arcane_supply',
    description:
      'Four octahedral bones notched with single and double dots to cast Via, Rubeus, and Fortuna Major on damp cafe tables.',
    quote: {
      text: 'Divide, add, multiply, and understand.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:25'
    },
    aspects: { fascination: 2, matter: 2 },
    iconSymbol: '⚄',
    color: '#e5dac3',
    isShopItem: true,
    chickenPrice: 2,
    spawnLocations: [
      { x: -45, z: -13, locationLabel: 'Kensington Wax-Foundry Tray', buildingId: 'wax_foundry' },
      { x: 55, z: 6, locationLabel: 'Yonge-Dundas Geomancer Crate' }
    ]
  },
  {
    id: 'arc_abramelin_oil',
    name: 'Phial of Abramelin-Grade Cinnamon Oil',
    category: 'arcane_supply',
    description:
      'Myrrh, cinnamon, galangal, and olive oil macerated behind a Kensington cheese shop. Burns the nostrils with sudden solar clarity.',
    quote: {
      text: 'Inflame thyself in praying.',
      author: 'Chaldean Oracles (quoted by Aleister Crowley)',
      source: 'Magick in Theory and Practice'
    },
    aspects: { will: 3, fluid: 1 },
    iconSymbol: '🧪',
    color: '#d96b27',
    isShopItem: true,
    chickenPrice: 3,
    spawnLocations: [
      { x: -43, z: -14, locationLabel: 'Kensington Wax-Foundry Apothecary Case', buildingId: 'wax_foundry' },
      { x: 93, z: 59, locationLabel: 'Distillery Crucible Spice Shelf', buildingId: 'distillery_crucible' }
    ]
  },
  {
    id: 'arc_vervain_bundle',
    name: 'Dried Vervain & Rue Smudge',
    category: 'arcane_supply',
    description:
      'Bitter green herbs tied with hemp twine. Clears stagnant astral projections, lingering mesmeric migraines, and the smell of wet poultry.',
    quote: {
      text: 'The Method of Science, the Aim of Religion.',
      author: 'Aleister Crowley',
      source: 'The Equinox, Vol. I, No. 1 (1909)'
    },
    aspects: { fluid: 1, silence: 2 },
    iconSymbol: '🌿',
    color: '#5b8f64',
    isShopItem: true,
    chickenPrice: 1,
    spawnLocations: [
      { x: -44, z: -15, locationLabel: 'Kensington Wax-Foundry Herb Hook', buildingId: 'wax_foundry' },
      { x: 83, z: -25, locationLabel: 'Allan Gardens Drying Rack', buildingId: 'allan_glasshouse' }
    ]
  },
  {
    id: 'arc_cinnabar_ink',
    name: 'Pot of Lunar Cinnabar Ink',
    category: 'arcane_supply',
    description:
      'Mercuric sulfide ground with gum arabic and Lake Aleister rainwater. Writes gleaming scarlet sigils that refuse to run even underwater.',
    quote: {
      text: 'All words are sacred and all prophets true; save only that they understand a little.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:56'
    },
    aspects: { fascination: 2, fluid: 2 },
    iconSymbol: '🖋',
    color: '#d13438',
    isShopItem: true,
    chickenPrice: 2,
    spawnLocations: [
      { x: -42, z: -14, locationLabel: 'Kensington Wax-Foundry Ink Stand', buildingId: 'wax_foundry' }
    ]
  },
  {
    id: 'arc_silver_stylus',
    name: 'Qabalistic Pointing Stylus',
    category: 'arcane_supply',
    description:
      'A slender silver yad engraved with the twenty-two Hebrew mother, double, and simple letters—making sure Tzaddi points to The Emperor and Heh to The Star.',
    quote: {
      text: 'All these old letters of my Book are aright; but צ is not the Star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:57'
    },
    aspects: { fascination: 3, silence: 1 },
    iconSymbol: '⚚',
    color: '#cfd8e3',
    spawnLocations: [
      { x: -33, z: 83, locationLabel: 'The Citadel Reading Stand', buildingId: 'citadel' },
      { x: -7, z: -47, locationLabel: "Queen's Park Sephirotic Curb" }
    ]
  },

  // =========================================================================
  // 7. SHAPES & SMALL MIRACLES (7 items — 6 Shop Items for Miracle Chapel)
  // =========================================================================
  {
    id: 'mir_icosahedron_vessel',
    name: 'Glass Icosahedron of Still Tide',
    category: 'miracle',
    description:
      'Twenty equilateral panes containing a single teardrop of calm water that remains level no matter how wildly Toronno tilts.',
    quote: {
      text: 'There exists a mutual influence between the heavenly bodies, the earth, and animated bodies.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 1'
    },
    aspects: { fluid: 3, silence: 1 },
    iconSymbol: '⬡',
    color: '#5cc4e8',
    isShopItem: true,
    chickenPrice: 3,
    spawnLocations: [
      { x: -7, z: 95, locationLabel: 'Miracle Chapel Geometry Altar', buildingId: 'miracle_chapel' }
    ]
  },
  {
    id: 'mir_vesica_piscis_frame',
    name: 'Brass Vesica Piscis Aperture',
    category: 'miracle',
    description:
      'Two intersecting brass circles cast at Harbourfront. Peer through the almond overlap and opposites cease quarrelling for eleven seconds.',
    quote: {
      text: 'This is the harmony of the Universe, that Love unites the Will to create with the Understanding of that Creation: understand thou thine own Will.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu III: The Empress)'
    },
    aspects: { fascination: 2, fluid: 2 },
    iconSymbol: '⏣',
    color: '#e0b354',
    isShopItem: true,
    chickenPrice: 2,
    spawnLocations: [
      { x: -5, z: 97, locationLabel: 'Miracle Chapel Brass Rack', buildingId: 'miracle_chapel' }
    ]
  },
  {
    id: 'mir_tesseract_sigil',
    name: 'Folded Paper Shadow of a Hypercube',
    category: 'miracle',
    description:
      'An origami four-dimensional net sealed in gold leaf. Causes minor vertigo in geometers and deep satisfaction in Harpocrates.',
    quote: {
      text: 'If then you do not make yourself equal to God, you cannot apprehend God; for like is known by like.',
      author: 'Hermes Trismegistus',
      source: 'Corpus Hermeticum XI.20'
    },
    aspects: { silence: 3, fascination: 2, will: 1 },
    iconSymbol: '❖',
    color: '#a87df2',
    isShopItem: true,
    chickenPrice: 4,
    spawnLocations: [
      { x: -6, z: 95, locationLabel: 'Miracle Chapel Reliquary Niche', buildingId: 'miracle_chapel' }
    ]
  },
  {
    id: 'mir_votive_lung',
    name: 'Tin Ex-Voto of Calm Breath',
    category: 'miracle',
    description:
      'A stamped silvered-tin charm hung by cured somnambulists. Quietens nervous palpitations, pranayama cramps, and Foreman Malachi’s deadlines.',
    quote: {
      text: 'These facts will show, in accordance with the practical rules I shall establish, that this principle can cure nervous disorders immediately, and other disorders mediately.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 23'
    },
    aspects: { fluid: 2, silence: 2 },
    iconSymbol: '🫁',
    color: '#c4d4e0',
    isShopItem: true,
    chickenPrice: 2,
    spawnLocations: [
      { x: -5, z: 96, locationLabel: 'Miracle Chapel Votive Wall', buildingId: 'miracle_chapel' }
    ]
  },
  {
    id: 'mir_merkaba_plummet',
    name: 'Octahedral Spirit Plummet',
    category: 'miracle',
    description:
      'Two star-tetrahedra locked in tarnished pewter. Hangs dead-straight even when the wind screams off Lake Aleister.',
    quote: {
      text: 'In the sphere I am everywhere the centre, as she, the circumference, is nowhere found.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:3'
    },
    aspects: { will: 2, silence: 2 },
    iconSymbol: '✡',
    color: '#e8c468',
    isShopItem: true,
    chickenPrice: 3,
    spawnLocations: [
      { x: -7, z: 96, locationLabel: 'Miracle Chapel Hanging Chain', buildingId: 'miracle_chapel' }
    ]
  },
  {
    id: 'mir_dry_socks_blessing',
    name: 'Minor Miracle of Temporarily Dry Socks',
    category: 'miracle',
    description:
      'A folded linen blessing stamped at Harbourfront Pier. Keeps the crimson street-liquid from soaking past Dillon’s ankles for roughly forty-five glorious minutes.',
    quote: {
      text: 'I give unimaginable joys on earth: certainty, not faith, while in life, upon death; peace unutterable, rest, ecstasy; nor do I demand aught in sacrifice.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:58'
    },
    aspects: { matter: 1, fluid: 2 },
    iconSymbol: '🧦',
    color: '#f2d388',
    isShopItem: true,
    chickenPrice: 1,
    spawnLocations: [
      { x: -6, z: 97, locationLabel: 'Miracle Chapel Donation Basket', buildingId: 'miracle_chapel' }
    ]
  },
  {
    id: 'mir_vitriol_salt',
    name: 'Distilled Salt of V.I.T.R.I.O.L.',
    category: 'miracle',
    description:
      'Crystalline green-gold vitriol scraped from Ignis’s copper alembics. Tastes like rectified fire, cold water, and tax-exempt triumph.',
    quote: {
      text: 'A feast for fire and a feast for water; a feast for life and a greater feast for death!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:41'
    },
    aspects: { will: 2, fluid: 2, matter: 1 },
    iconSymbol: '⚗',
    color: '#6ec47e',
    spawnLocations: [
      { x: 95, z: 61, locationLabel: 'Distillery Crucible Alembic Hearth', buildingId: 'distillery_crucible' },
      { x: 95, z: 78, locationLabel: 'Front & Parliament Kiln Yard' }
    ]
  }
];
