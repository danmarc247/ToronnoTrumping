import type { TarotCard } from '../types/game';

export const MAJOR_ARCANA: TarotCard[] = [
  // =========================================================================
  // 1. ATU XXI — THE UNIVERSE (Path 32: Malkuth [10] -> Yesod [9])
  // =========================================================================
  {
    id: 'major_21',
    kind: 'major',
    suit: 'major',
    number: 21,
    romanOrRank: 'XXI',
    title: 'The Universe',
    subtitle: 'The Great One of the Night of Time — Malkuth Coagulated',
    mainOrder: 1,
    hebrewLetter: 'ת (Tau)',
    pathNumber: 32,
    sephirothLink: [10, 9],
    astrology: 'Saturn / Earth',
    egyptianCorrespondence:
      'Seb (Earth) and Sebek the Crocodile guarding the Four Kerubic Sons of Horus around the Dancing Virgin of Malkuth.',
    magnetismPrinciple:
      'Mesmer-Eyes’s First Proposition made terribly literal: the universal magnetic fluid has condensed into wet crimson sludge and heavy black wool. Until the somnambulist recognizes the leaden prison of habit, no magnetic polarity can lift the soul from Malkuth.',
    crowleyQuote: {
      text: 'Remember all ye that existence is pure joy; that all the sorrows are but as shadows; they pass & are done; but there is that which remains.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:9'
    },
    nietzscheQuote: {
      text: 'My formula for greatness in a human being is amor fati: that one wants nothing to be different, not forward, not backward, not in all eternity.',
      author: 'Friedrich Knee-Ache',
      source: 'Ecce Homo, "Why I Am So Clever" §10'
    },
    personalInsight:
      'Dillon spent four years thinking The Universe was an astral palace, only to discover it starts at a squeaking Singer sewing machine on Spadina Avenue. Saturn’s lead weighs down every wizard-overgarment hem he stitches, and the red liquid outside his boots is not a curse—it is the Prima Materia waiting to be noticed.',
    primaryAspect: 'matter',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Lead Hem of Malkuth',
      giverNpcId: 'npc_foreman',
      locationId: 'sweatshop',
      locationType: 'building',
      x: -66,
      z: 42,
      summary:
        'Foreman Malachi refuses to clock Dillon out of his twelve-hour Spadina shift until he proves he understands the final letter Tau and the heavy Saturnian knot binding Earth to the Astral Foundation.',
      steps: [
        {
          id: 'm21_s1',
          description: 'Enter the Spadina Wizard-Overgarment Sweatshop and confront Foreman Malachi beside the chanting looms.',
          hint: 'The sweatshop sits directly west of Spadina Avenue at (-66, 42), smelling of damp wool and managerial admonition.'
        },
        {
          id: 'm21_s2',
          description: 'Gather at least 1 point of Prima Materia from the red streets or workshop detritus to anchor the ritual of Tau.',
          hint: 'Pick up sweatshop scraps, lead tokens, or poultry fragments in Spadina or Kensington to reach Matter 1.'
        },
        {
          id: 'm21_s3',
          description: 'Answer Malachi’s Saturnian examination to break the trance of the twelve-hour shift and claim Atu XXI: The Universe.',
          hint: 'Recall the Hebrew letter Tau, the planet Saturn, and the path climbing from Malkuth (10) to Yesod (9).'
        }
      ],
      requiredAspects: { matter: 1 },
      chickenCost: 0,
      ritualName: 'Unstitching the Cross of Tau',
      ritualPrompt:
        'Lay the chalk-line across the black wool bolt and name the true nature of the thirty-second path from Malkuth.',
      riddleQuestion:
        'Foreman Malachi snaps his brass yardstick. "Before I clock you out of Malkuth, pass this Thelemapedia check: On what exact date was Aleister Crowley initiated into the Hermetic Order of the Golden Dawn in London, taking the motto Frater Perdurabo?"',
      riddleChoices: [
        {
          label: 'November 18, 1898, in the Isis-Urania Temple',
          correct: true,
          response:
            'Malachi’s monocle fogs over. The loom needles halt in unison, and Atu XXI: The Universe slides out from beneath a stack of unfinished sleeves.'
        },
        {
          label: 'April 8, 1904, in the Boulaq Museum',
          correct: false,
          response:
            'Malachi snaps his ruler. "That is Cairo and Liber AL, not his Golden Dawn initiation. Check Thelemapedia and try again."'
        },
        {
          label: 'October 12, 1907, at Boleskine House',
          correct: false,
          response:
            '"October 12 was his birthday (1875), and 1907 was the A∴A∴! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_21'
    }
  },

  // =========================================================================
  // 2. ATU XX — THE AEON (Path 31: Malkuth [10] -> Hod [8])
  // =========================================================================
  {
    id: 'major_20',
    kind: 'major',
    suit: 'major',
    number: 20,
    romanOrRank: 'XX',
    title: 'The Aeon',
    subtitle: 'The Spirit of the Primal Fire — Horus Enthroned',
    mainOrder: 2,
    hebrewLetter: 'ש (Shin)',
    pathNumber: 31,
    sephirothLink: [10, 8],
    astrology: 'Fire / Spirit',
    egyptianCorrespondence:
      'Heru-ra-ha in twin aspect: Ra-Hoor-Khuit (active Solar-Phallic Horus) and Hoor-pa-kraat (Silent Harpocrates) beneath Nuit’s starry arch and Hadit’s winged globe.',
    magnetismPrinciple:
      'Puysé-Gourd’s maxim "Croyez et veuillez" ("Believe and Will") ignited into a planetary crisis: the hypnotic sleep of the dying Osirian Aeon snaps awake as the fiery fluid of Shin discharges through the spine.',
    crowleyQuote: {
      text: 'Abrogate are all rituals, all ordeals, all words and signs. Ra-Hoor-Khuit hath taken his seat in the East at the Equinox of the Gods.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:49'
    },
    nietzscheQuote: {
      text: 'The child is innocence and forgetting, a new beginning, a game, a self-propelled wheel, a first movement, a sacred "Yes."',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On the Three Metamorphoses"'
    },
    personalInsight:
      'Standing beside the black arches of the Nathan Phillips Flame-Court, Dillon realizes he has been apologizing for existing since 2019. The Aeon of the Dying God made suffering look virtuous; the Crowned Child simply kicks a tin can through the red slush and laughs.',
    primaryAspect: 'will',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Equinox at the Sephirotic Circle',
      giverNpcId: 'npc_kether_child',
      locationId: 'queens_park',
      locationType: 'district',
      x: -16,
      z: -30,
      summary:
        'Beside the stone circle of Queen’s Park, the Crowned Child chalks fiery Shin-tridents across the wet granite and dares Dillon to abandon the dying gods of guilt.',
      steps: [
        {
          id: 'm20_s1',
          description: 'Walk north to Queen’s Park (-16, -30) where the Crowned Child plays beside the Sephirotic Circle.',
          hint: 'Follow University Avenue north to the circular plaza of Queen’s Park.'
        },
        {
          id: 'm20_s2',
          description: 'Kindle at least 1 point of Will (Thelema) to endure the primal Fire of Shin.',
          hint: 'Seek wax candles, sulfur, or solar tokens in Kensington or the streets to build Will 1.'
        },
        {
          id: 'm20_s3',
          description: 'Recognize the twin-child mystery of the New Aeon to receive Atu XX: The Aeon.',
          hint: 'In Crowley’s Thoth Tarot, The Aeon replaces the medieval Judgement card with the Stele of Revealing and Horus.'
        }
      ],
      requiredAspects: { will: 1 },
      chickenCost: 0,
      ritualName: 'Ignition of the Three-Tongued Shin',
      ritualPrompt:
        'Step into the red reflection of the arches and proclaim the Aeon that succeeds the slain Osiris.',
      riddleQuestion:
        'The Crowned Child balances a burning matchstick on one finger. "Thelemapedia quiz before you claim Atu XX: In what city and on what exact three days was Liber AL vel Legis (The Book of the Law) dictated to Aleister Crowley by Aiwass?"',
      riddleChoices: [
        {
          label: 'London, England, from March 21 to 23, 1909',
          correct: false,
          response:
            'The Child blows sparks into the mist. "March 1909 was the first issue of The Equinox! Check Thelemapedia under The Book of the Law and try again."'
        },
        {
          label: 'Cairo, Egypt, from April 8 to 10, 1904',
          correct: true,
          response:
            'The crimson pool flashes white-gold like a solar eclipse. The Child tosses Atu XX: The Aeon straight into Dillon’s chest like a frisbee of fire.'
        },
        {
          label: 'Cefalu, Sicily, from June 12 to 14, 1920',
          correct: false,
          response:
            '"Cefalu was the Abbey of Thelema years later! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_20'
    }
  },

  // =========================================================================
  // 3. ATU XIX — THE SUN (Path 30: Yesod [9] -> Hod [8])
  // =========================================================================
  {
    id: 'major_19',
    kind: 'major',
    suit: 'major',
    number: 19,
    romanOrRank: 'XIX',
    title: 'The Sun',
    subtitle: 'The Lord of the Fire of the World — Heru-ra-ha Liberated',
    mainOrder: 3,
    hebrewLetter: 'ר (Resh)',
    pathNumber: 30,
    sephirothLink: [9, 8],
    astrology: 'Sol',
    egyptianCorrespondence:
      'Ra-Hoor-Khuit and the winged twins Horus and Harpocrates dancing freely atop the green mound of the Sun, beyond the low wall of old shame.',
    magnetismPrinciple:
      'Mesmer-Eyes’s Proposition 10: the celestial sun directly modulates the ebb and flow of the animal-magnetic tide in human nerves. A radiant solar current breaks depressive catalepsy and turns pale wax into living warmth.',
    crowleyQuote: {
      text: 'Unity uttermost showed! I adore the might of Thy breath, Supreme and terrible God, Who makest the gods and death To tremble before Thee:— I, I adore thee! Appear on the throne of Ra!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis III:37-38 (The Stele of Revealing)'
    },
    nietzscheQuote: {
      text: 'You great star, what would your happiness be had you not those for whom you shine?',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §1'
    },
    personalInsight:
      'Kensington’s eternal night hasn’t seen daylight since the city drowned in crimson mist, yet Dr. Caligari-Pym’s Wax-Foundry glows with bootleg beeswax suns. Dillon realizes joy is not a prize for surviving Toronno—it is the fuel that makes survival bearable.',
    primaryAspect: 'will',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'Counterfeit Dawn in Kensington',
      giverNpcId: 'npc_quack',
      locationId: 'wax_foundry',
      locationType: 'building',
      x: -44,
      z: -14,
      summary:
        'Inside the Kensington Wax-Foundry, the flamboyant Quack-Apothecary offers to cast a genuine solar talisman of Resh—provided Dillon pays in poultry and proves he can distinguish true solar freedom from theatrical quackery.',
      steps: [
        {
          id: 'm19_s1',
          description: 'Visit the Kensington Wax-Foundry & Arcane Supplies at (-44, -14) and speak with the resident Quack.',
          hint: 'Head north up Spadina past Dundas and cut slightly east into Kensington Market.'
        },
        {
          id: 'm19_s2',
          description: 'Attain Will 1, Prima Materia 1, and bring 1 Unfeathered Chicken Piece for the solar wax-bath.',
          hint: 'Unfeathered chicken pieces shimmer along the streets and alleys; collect one before performing the ritual.'
        },
        {
          id: 'm19_s3',
          description: 'Answer the Quack’s riddle on Liber Resh and the liberated twins of Atu XIX to earn The Sun.',
          hint: 'Remember the twelve zodiacal rays of the Thoth Sun and the winged children leaping free of the walled garden.'
        }
      ],
      requiredAspects: { will: 1, matter: 1 },
      chickenCost: 1,
      ritualName: 'Adoration of the Fourfold Resh',
      ritualPrompt:
        'Anoint the beeswax disk with chicken fat and turn toward the four quarters of the solar day.',
      riddleQuestion:
        'The Quack waves a magnifying glass over a smoking candle. "Quick Thelemapedia check on Liber Resh vel Helios (Liber CC): Which four Egyptian solar god-forms are adored at Dawn (East), Noon (South), Sunset (West), and Midnight (North)?"',
      riddleChoices: [
        {
          label: 'Thoth, Ma’at, Anubis, and Sobek',
          correct: false,
          response:
            'The Quack shakes his head. "Those are not the four solar stations of Liber Resh! Check Thelemapedia and try again."'
        },
        {
          label: 'Nuit, Hadit, Ra-Hoor-Khuit, and Babalon',
          correct: false,
          response:
            '"Core Thelemic deities, yes, but not the four hourly stations of Liber Resh! Check Thelemapedia and try again."'
        },
        {
          label: 'Ra, Ahathoor, Tum, and Khephra',
          correct: true,
          response:
            'The beeswax bursts into harmless golden light, warming Dillon’s damp socks for the first time all night. Atu XIX: The Sun gleams upon the counter.'
        }
      ],
      coalbucketHintId: 'cb_major_19'
    }
  },

  // =========================================================================
  // 4. ATU XVIII — THE MOON (Path 29: Malkuth [10] -> Netzach [7])
  // =========================================================================
  {
    id: 'major_18',
    kind: 'major',
    suit: 'major',
    number: 18,
    romanOrRank: 'XVIII',
    title: 'The Moon',
    subtitle: 'The Ruler of Flux and Reflux — Khephra in the Midnight Tide',
    mainOrder: 4,
    hebrewLetter: 'ק (Qoph)',
    pathNumber: 29,
    sephirothLink: [10, 7],
    astrology: 'Pisces',
    egyptianCorrespondence:
      'Khephra, the sacred Scarab pushing the Midnight Sun through the dark waters of the Duat, flanked by twin jackals of Anubis before the obsidian pylons.',
    magnetismPrinciple:
      'Éliphas Lévi’s Astral Light in its lowest, dream-drunk refraction: the fluidic swamp of hallucination, hysterical somnambulism, and ancestral terrors where the unguarded hypnotist mistakes mirages for prophecy.',
    crowleyQuote: {
      text: 'There is great danger in me; for who doth not understand these runes shall make a great miss. He shall fall down into the pit called Because, and there he shall perish with the dogs of Reason.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:27'
    },
    nietzscheQuote: {
      text: 'In sleep and in dreams we pass through the whole thought of earlier humanity.',
      author: 'Friedrich Knee-Ache',
      source: 'Human, All Too Human, Vol. I §13'
    },
    personalInsight:
      'Along the Lower Don Crimson Canal, the water moves slower than Dillon’s worst three-a.m. anxieties. Every reflection shows a jackal wearing his supervisor’s lanyard—yet beneath the murky Pisces tide, Khephra’s beetle claws are already rolling tomorrow’s sun.',
    primaryAspect: 'fluid',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Jackals of the Lower Don',
      giverNpcId: 'npc_vespera',
      locationId: 'lower_don',
      locationType: 'district',
      x: 96,
      z: -26,
      summary:
        'Beside the sluggish crimson bends of the Lower Don, Vespera listens to the nocturnal hounds of Qoph and tests whether Dillon can carry the Midnight Sun past illusion without surrendering to panic.',
      steps: [
        {
          id: 'm18_s1',
          description: 'Wade eastward to the Lower Don Crimson Canal at (96, -26) to meet Vespera by the dark water.',
          hint: 'Cross Parliament Street toward the far eastern canal where crimson mist clings thickest.'
        },
        {
          id: 'm18_s2',
          description: 'Channel Magnetic Fluid 1, Prima Materia 1, and offer 1 Unfeathered Chicken Piece to pacify the twin jackals.',
          hint: 'Collect magnetic vials or river-curios to raise Fluid 1, and keep a chicken piece ready for Anubis’s hounds.'
        },
        {
          id: 'm18_s3',
          description: 'Name the Egyptian bearer of the Midnight Sun concealed within Atu XVIII to secure The Moon.',
          hint: 'Think of the scarab beetle navigating the underworld waters of Pisces beneath the twin towers.'
        }
      ],
      requiredAspects: { fluid: 1, matter: 1 },
      chickenCost: 1,
      ritualName: 'Passage Between the Obsidian Pylons',
      ritualPrompt:
        'Toss the pale poultry to the jackal shadows and gaze steadily into the back-of-the-head mirror of Qoph.',
      riddleQuestion:
        'Vespera dips her lantern close to the red canal. "Before crossing the pylons, pass this Thelemapedia check: Who identified the wooden funerary Stele of Ankh-af-na-khonsu in the Boulaq Museum in Cairo, already catalogued as Exhibit 666?"',
      riddleChoices: [
        {
          label: 'Rose Edith Kelly (Ouarda the Seer), Crowley’s first wife',
          correct: true,
          response:
            'A metallic-blue beetle skims across the red ripples, leaving a silver wake. Vespera lifts Atu XVIII: The Moon from the canal and presses it into Dillon’s palm.'
        },
        {
          label: 'Lady Frieda Harris, painter of the Thoth Tarot',
          correct: false,
          response:
            'Vespera shakes her head. "Lady Frieda Harris painted the Thoth deck decades later in 1938 to 1943! Check Thelemapedia and try again."'
        },
        {
          label: 'Leila Waddell (Laylah), violinist of the Rites of Eleusis',
          correct: false,
          response:
            '"Laylah inspired The Book of Lies in 1913, not the Cairo working of 1904! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_18'
    }
  },

  // =========================================================================
  // 5. ATU XVII — THE STAR (Path 28: Yesod [9] -> Netzach [7])
  // =========================================================================
  {
    id: 'major_17',
    kind: 'major',
    suit: 'major',
    number: 17,
    romanOrRank: 'XVII',
    title: 'The Star',
    subtitle: 'The Daughter of the Firmament — Nuit’s Undying Pour',
    mainOrder: 5,
    hebrewLetter: 'ה (Heh)',
    pathNumber: 28,
    sephirothLink: [9, 7],
    astrology: 'Aquarius',
    egyptianCorrespondence:
      'Nuit, Goddess of Infinite Space and the Starry Heaven, kneeling beside the cosmic sea to pour golden solar oil and silver lunar water across the spirals of creation.',
    magnetismPrinciple:
      'Mesmer-Eyes’s cosmic sympathy in its purest luminous state: the subtle fluid circulates unimpeded between heaven and earth through the twin chalices of positive gold and negative silver, healing exhaustion without coercion.',
    crowleyQuote: {
      text: 'All these old letters of my Book are aright; but צ is not the Star. This also is secret: my prophet shall reveal it to the wise.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:57'
    },
    nietzscheQuote: {
      text: 'Night has come; now all fountains speak more loudly. And my soul too is a fountain.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: "The Night Song"'
    },
    personalInsight:
      'In the vaulted gloom of the St. Lawrence Star-Cistern, Dillon sees constellations reflecting in black water that the overcast Toronno sky has kept hidden. Even a corrected Hebrew letter can undo a century of bad astrology—perhaps his own life isn’t misfiled after all.',
    primaryAspect: 'fluid',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Secret of the Swapped Letter',
      giverNpcId: 'npc_nuit_keeper',
      locationId: 'star_cistern',
      locationType: 'building',
      x: 62,
      z: 68,
      summary:
        'Within the sunken amphitheater of the St. Lawrence Star-Cistern, the Keeper of Nuit guards the twin Aquarian pitchers—and refuses to grant Atu XVII to anyone still repeating the Golden Dawn’s obsolete attribution.',
      steps: [
        {
          id: 'm17_s1',
          description: 'Descend into the St. Lawrence Star-Cistern at (62, 68) and speak with the Keeper of Nuit.',
          hint: 'Head east along Front or King Street into the St. Lawrence Star-Quarter.'
        },
        {
          id: 'm17_s2',
          description: 'Accumulate Magnetic Fluid 2 and bring 1 Unfeathered Chicken Piece as humble Malkuth tribute to the subterranean well.',
          hint: 'Combine watery/mesmeric finds from Harbourfront, the cistern precinct, or Kensington to reach Fluid 2.'
        },
        {
          id: 'm17_s3',
          description: 'Correctly recite the Liber AL I:57 attribution of The Star to earn Atu XVII.',
          hint: 'Remember: "Tzaddi (צ) is not the Star"—Crowley exchanged Tzaddi and Heh between The Emperor and The Star.'
        }
      ],
      requiredAspects: { fluid: 2 },
      chickenCost: 1,
      ritualName: 'Libation of the Twin Spirals',
      ritualPrompt:
        'Pour clear water from the silver cup into the cistern’s dark reflection and speak the true letter of The Star.',
      riddleQuestion:
        'The Keeper of Nuit ripples the starlit pool. "Every Victorian textbook swore Tzaddi belonged to Atu XVII. Yet Liber AL vel Legis I:57 shattered that error: \'צ is not the Star.\' Which Hebrew letter truly crowns Aquarius and The Star in Crowley’s Thoth Tarot?"',
      riddleChoices: [
        {
          label: 'Heh (ה), the Window of Nuit, exchanged with Tzaddi (צ), which ascends to Atu IV: The Emperor.',
          correct: true,
          response:
            'Seven-pointed stars flare across the cistern ceiling. The Keeper pours silver water over a sapphire card and hands Dillon Atu XVII: The Star.'
        },
        {
          label: 'Tzaddi (צ), because Liber AL was merely being sarcastic for comedic effect.',
          correct: false,
          response:
            'The cistern ripples turn frosty. "Aiwass did not dictate a sacred Cairo transmission to pull a prank on Qabalists. Check Thelemapedia and try again."'
        },
        {
          label: 'Mem (מ), because water belongs everywhere and nobody checks the index.',
          correct: false,
          response:
            '"Mem hangs suspended down in Union Crypt, Acolyte. Aquarius is Fixed Air bearing the celestial waters of Heh."'
        }
      ],
      coalbucketHintId: 'cb_major_17'
    }
  },

  // =========================================================================
  // 6. ATU XVI — THE TOWER (Path 27: Hod [8] -> Netzach [7])
  // =========================================================================
  {
    id: 'major_16',
    kind: 'major',
    suit: 'major',
    number: 16,
    romanOrRank: 'XVI',
    title: 'The Tower',
    subtitle: 'The Lord of the Hosts of the Mighty — War & Shattered Masonry',
    mainOrder: 6,
    hebrewLetter: 'פ (Peh)',
    pathNumber: 27,
    sephirothLink: [8, 7],
    astrology: 'Mars',
    egyptianCorrespondence:
      'Horus the Avenger and the Blazing Eye of Shiva-Ra shattering the hollow fortress of ego, while the Dove of Venus and the Lion-Serpent emerge unharmed from the smoke.',
    magnetismPrinciple:
      'Mesmer-Eyes’s violent "magnetic crisis" (la crise salutaire): when obstructed fluid builds intolerable pressure inside calcified walls, only a sudden electrical discharge can shatter the blockage and restore circulation.',
    crowleyQuote: {
      text: 'I am the warrior Lord of the Forties: the Eighties cower before me, & are abased. I will bring you to victory & joy: I will be at your arms in battle & ye shall delight to slay.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis III:46'
    },
    nietzscheQuote: {
      text: 'If a temple is to be erected a temple must be destroyed: that is the law.',
      author: 'Friedrich Knee-Ache',
      source: 'On the Genealogy of Morality, Second Essay §24'
    },
    personalInsight:
      'Looking up at Bay Street’s obsidian bank towers spitting blue lightning, Dillon understands why Coalbucket never stops insulting him: some walls only open when struck by a Martian bolt. Better a smoking ruin than an airtight cubicle.',
    primaryAspect: 'will',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'Foreclosure of the Ego-Spire',
      giverNpcId: 'npc_shiva_broker',
      locationId: 'financial',
      locationType: 'district',
      x: 16,
      z: 46,
      summary:
        'Amid the crackling black skyscrapers of Bay Street, the Shiva-Broker liquidates spiritual mortgages with Martian lightning and challenges Dillon to welcome the destruction of his false fortifications.',
      steps: [
        {
          id: 'm16_s1',
          description: 'Walk to the Bay Street Obsidian Necropolis at (16, 46) and locate the Shiva-Broker under the sparking awnings.',
          hint: 'Head south down Bay Street toward King Street in the heart of the Financial District.'
        },
        {
          id: 'm16_s2',
          description: 'Build Will 2 and carry 1 Unfeathered Chicken Piece to bribe the falling gargoyles of Peh.',
          hint: 'Gather fiery or willful items from Kensington, Distillery, or Queen West to hit Will 2.'
        },
        {
          id: 'm16_s3',
          description: 'Decode the Martian symbolism of Peh (80) and the Eye of Destruction to win Atu XVI: The Tower.',
          hint: 'Peh means "Mouth"—in Atu XVI the fiery mouth of Dis belches flame from the base while the Eye of Shiva opens above.'
        }
      ],
      requiredAspects: { will: 2 },
      chickenCost: 1,
      ritualName: 'Opening the Martian Mouth of Peh',
      ritualPrompt:
        'Strike the black granite cornerstone with an iron nail and name the hidden mercy inside catastrophic ruin.',
      riddleQuestion:
        'The Shiva-Broker taps a smoking briefcase. "Quick Crowley biography check (consult Thelemapedia under Aleister Crowley): Which two colossal Karakoram and Himalayan peaks did Crowley attempt on major expeditions in 1902 and 1905?"',
      riddleChoices: [
        {
          label: 'Mount Everest in 1902 and Annapurna in 1905',
          correct: false,
          response:
            'The Broker winces. "Wrong mountains! Check Thelemapedia under Aleister Crowley and try again."'
        },
        {
          label: 'K2 (Chogo Ri) in 1902 and Kangchenjunga in 1905',
          correct: true,
          response:
            'A thunderclap rattles every glass facade on Bay Street. Charred ticker-tape rains down, and Atu XVI: The Tower lands squarely in Dillon’s gloved hand.'
        },
        {
          label: 'Nanga Parbat in 1902 and Makalu in 1905',
          correct: false,
          response:
            '"Not those peaks! Check Crowley’s early mountaineering record on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_16'
    }
  },

  // =========================================================================
  // 7. ATU XV — THE DEVIL (Path 26: Hod [8] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_15',
    kind: 'major',
    suit: 'major',
    number: 15,
    romanOrRank: 'XV',
    title: 'The Devil',
    subtitle: 'The Lord of the Gates of Matter — Pan the All-Begetter',
    mainOrder: 7,
    hebrewLetter: 'ע (Ayin)',
    pathNumber: 26,
    sephirothLink: [8, 6],
    astrology: 'Capricorn',
    egyptianCorrespondence:
      'Khem (Min of Panopolis) and Set in the wild mountain peaks of Capricorn: the creative Goat-God with the Third Eye of Ayin blazing in mirthful material power.',
    magnetismPrinciple:
      'Baron du Pot-Kettle’s Fascination Magnétique in its raw, chthonic voltage: the hypnotic glare of the Eye (Ayin) that binds appetite to flesh—enslaving the terrified puritan, yet empowering the initiate who laughs with Pan.',
    crowleyQuote: {
      text: 'I am the Snake that giveth Knowledge & Delight and bright glory, and stir the hearts of men with drunkenness.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:22'
    },
    nietzscheQuote: {
      text: 'I would believe only in a god who could dance.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On Reading and Writing"'
    },
    personalInsight:
      'At Yonge-Dundas Square, Barnaby’s neon sigil-banners advertise eternal damnation right beside half-price unfeathered poultry. Dillon realizes he wasn’t chained to the Devil by demons—he was chained by taking every anxious voice in his head too seriously.',
    primaryAspect: 'matter',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Third Eye of Yonge-Dundas',
      giverNpcId: 'npc_barnaby',
      locationId: 'yonge_dundas',
      locationType: 'district',
      x: 44,
      z: -8,
      summary:
        'Beneath the blazing crimson billboards of Yonge-Dundas Pan-Crossroads, horned street-preacher Barnaby invites Dillon to stare straight into the Goat’s Third Eye without flinching into moral panic.',
      steps: [
        {
          id: 'm15_s1',
          description: 'Walk to Yonge-Dundas Pan-Crossroads at (44, -8) where Barnaby preaches beneath the flickering sigils.',
          hint: 'Follow Dundas Street east past Bay to Yonge Street.'
        },
        {
          id: 'm15_s2',
          description: 'Gather Prima Materia 2, Will 1, and 1 Unfeathered Chicken Piece for Barnaby’s goat-altar.',
          hint: 'Combine earthly items (Sweatshop/Kensington) with a spark of Will, plus one chicken piece.'
        },
        {
          id: 'm15_s3',
          description: 'Recognize the true Qabalistic meaning of Ayin and Capricorn to claim Atu XV: The Devil.',
          hint: 'Ayin means "Eye"—and Capricorn is the climbing mountain-goat of creative vitality, not medieval gloom.'
        }
      ],
      requiredAspects: { matter: 2, will: 1 },
      chickenCost: 1,
      ritualName: 'Gaze of the Mountain Goat',
      ritualPrompt:
        'Look straight through the horned shadow without blinking, and laugh at the chains that were never locked.',
      riddleQuestion:
        'Barnaby rattles two tin bells. "Before I hand over Atu XV, pass a pure biography test (check Thelemapedia if needed): Where was Aleister Crowley born on October 12, 1875, and where did he die on December 1, 1947?"',
      riddleChoices: [
        {
          label: 'Born in Edinburgh, Scotland, and died in Cairo, Egypt',
          correct: false,
          response:
            'Barnaby snorts. "Incorrect cities! Check Aleister Crowley on Thelemapedia and try again."'
        },
        {
          label: 'Born in Oxford, England, and died in Cefalu, Sicily',
          correct: false,
          response:
            '"He stayed at Cefalu in the 1920s, not at his death in 1947! Check Thelemapedia and try again."'
        },
        {
          label: 'Born in Royal Leamington Spa, England, and died in Hastings, Sussex',
          correct: true,
          response:
            'Every neon billboard in Yonge-Dundas flashes "IO PAN!" for two seconds. Barnaby bows low and hands over Atu XV: The Devil.'
        }
      ],
      coalbucketHintId: 'cb_major_15'
    }
  },

  // =========================================================================
  // 8. ATU XIV — ART (Path 25: Yesod [9] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_14',
    kind: 'major',
    suit: 'major',
    number: 14,
    romanOrRank: 'XIV',
    title: 'Art',
    subtitle: 'The Daughter of the Reconcilers — Solve et Coagula',
    mainOrder: 8,
    hebrewLetter: 'ס (Samekh)',
    pathNumber: 25,
    sephirothLink: [9, 6],
    astrology: 'Sagittarius',
    egyptianCorrespondence:
      'The Double-Headed Alchemical Figure uniting Isis and Nephthys (or the Red Lion of Ra-Sekhmet and the White Eagle of Thoth-Hathor) over the Golden Cauldron of transmutation.',
    magnetismPrinciple:
      'Equilibrium of opposing magnetic poles (Mesmer-Eyes’s Proposition 12 & Lévi’s Hermetic synthesis): fire and water cease to annihilate one another when held inside a disciplined magnetic vessel, distilling the Stone of the Wise.',
    crowleyQuote: {
      text: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:44'
    },
    nietzscheQuote: {
      text: 'It is only as an aesthetic phenomenon that existence and the world are eternally justified.',
      author: 'Friedrich Knee-Ache',
      source: 'The Birth of Tragedy §5'
    },
    personalInsight:
      'Inside the copper-reeking Distillery Crucible, Ignis the Tax-Exempt Dragon argues that fire and water only hiss because they haven’t been properly introduced. Dillon realizes his melancholy and his ambition aren’t enemies—they are the two ingredients of his own elixir.',
    primaryAspect: 'will',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'The Distillery Cauldron of V.I.T.R.I.O.L.',
      giverNpcId: 'npc_ignis',
      locationId: 'distillery_crucible',
      locationType: 'building',
      x: 94,
      z: 60,
      summary:
        'Ignis the Tax-Exempt Dragon presides over the Victorian kilns of the Distillery Alchemical Crucible, demanding a true synthesis of Fire (Will) and Water (Fluid) before bestowing Atu XIV: Art.',
      steps: [
        {
          id: 'm14_s1',
          description: 'Enter the Distillery Alchemical Crucible at (94, 60) and approach Ignis beside the glowing copper alembics.',
          hint: 'Travel southeast past St. Lawrence Market into the brick lanes of the Distillery District.'
        },
        {
          id: 'm14_s2',
          description: 'Balance Will 2 with Magnetic Fluid 1 and bring 1 Unfeathered Chicken Piece for the Hermetic broth.',
          hint: 'Combine fiery and fluid curios—Art requires the marriage of contraries.'
        },
        {
          id: 'm14_s3',
          description: 'Interpret the alchemical inscription V.I.T.R.I.O.L. and the Sagittarian Arrow of Samekh to claim Atu XIV: Art.',
          hint: 'Remember the Latin Hermetic maxim inscribed behind the alchemical rainbow on the Thoth Art card.'
        }
      ],
      requiredAspects: { will: 2, fluid: 1 },
      chickenCost: 1,
      ritualName: 'Marriage of the Red Lion and White Eagle',
      ritualPrompt:
        'Pour water into the blazing retort without flinching, and read the rainbow rising from the steam.',
      riddleQuestion:
        'Ignis exhales a courteous curl of emerald smoke. "Thelemapedia check on Thoth Tarot: Between what years did Lady Frieda Harris paint all 78 cards under Crowley’s direction, and in what year was The Book of Thoth first published?"',
      riddleChoices: [
        {
          label: 'Painted 1938 to 1943, and The Book of Thoth was published in 1944 (Equinox Vol. III No. 5)',
          correct: true,
          response:
            'Fire and water swirl together in the copper cauldron without extinguishing, condensing into an iridescent rainbow and Atu XIV: Art.'
        },
        {
          label: 'Painted 1909 to 1913, and The Book of Thoth was published in 1919 (The Blue Equinox)',
          correct: false,
          response:
            'Ignis snorts sparks. "That was The Equinox Volume I era! Check Thoth Tarot on Thelemapedia and try again."'
        },
        {
          label: 'Painted 1920 to 1923, and The Book of Thoth was published in 1929 (with Liber ABA Part III)',
          correct: false,
          response:
            '"1920 to 1923 was the Abbey of Thelema in Sicily! Check Thoth Tarot on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_14'
    }
  },

  // =========================================================================
  // 9. ATU XIII — DEATH (Path 24: Netzach [7] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_13',
    kind: 'major',
    suit: 'major',
    number: 13,
    romanOrRank: 'XIII',
    title: 'Death',
    subtitle: 'The Child of the Great Transformers — Putrefaction & Rebirth',
    mainOrder: 9,
    hebrewLetter: 'נ (Nun)',
    pathNumber: 24,
    sephirothLink: [7, 6],
    astrology: 'Scorpio',
    egyptianCorrespondence:
      'Osiris-Asar crowned with the Atef in the dark ferment of the Duat, accompanied by the three Scorpio totems: Scorpion (putrefaction), Serpent (energy), and Eagle (sublimation).',
    magnetismPrinciple:
      'The magnetic "dissolution" of stale nervous patterns: just as Baron du Pot-Kettle showed that an old obsession must undergo total cataleptic collapse before a healthier will can arise, Scorpio decomposes dead habit into fertile fluid.',
    crowleyQuote: {
      text: 'I am the flame that burns in every heart of man, and in the core of every star. I am Life, and the giver of Life, yet therefore is the knowledge of me the knowledge of death.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:6'
    },
    nietzscheQuote: {
      text: 'Many die too late, and a few die too early. The doctrine still sounds strange: "Die at the right time!"',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On Free Death"'
    },
    personalInsight:
      'Further north up the Lower Don, Vespera’s scythe sweeps bubbles out of the crimson silt and births shimmering soap-galaxies. Dillon realizes he has been clinging to an expired version of himself—the timid apprentice who hoped somebody else would hand him permission to live.',
    primaryAspect: 'fluid',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Three Forms of the Scorpion',
      giverNpcId: 'npc_vespera',
      locationId: 'lower_don',
      locationType: 'district',
      x: 96,
      z: -26,
      summary:
        'At the northern bend of the Lower Don Crimson Canal, Vespera conducts the alchemy of Nun—the Fish swimming through subterranean waters—asking Dillon to let his stale sweatshop identity decompose into wings.',
      steps: [
        {
          id: 'm13_s1',
          description: 'Follow the Lower Don canal north to (100, -46) where Vespera waits beneath the black iron bridge.',
          hint: 'Walk north along the eastern Lower Don bank past the Moon threshold toward the Bloor ravine.'
        },
        {
          id: 'm13_s2',
          description: 'Attain Magnetic Fluid 2, Prima Materia 1, and bring 1 Unfeathered Chicken Piece for the compost of Nun.',
          hint: 'Gather fluidic and earthly relics from the eastern districts to satisfy Scorpio’s putrefaction.'
        },
        {
          id: 'm13_s3',
          description: 'Name the threefold transformation of Scorpio in Atu XIII to receive Death.',
          hint: 'In Crowley’s Book of Thoth, Scorpio progresses from crawling Scorpion to coiled Serpent to soaring Eagle.'
        }
      ],
      requiredAspects: { fluid: 2, matter: 1 },
      chickenCost: 1,
      ritualName: 'Dance of the Scythe and Bubbles',
      ritualPrompt:
        'Drop your old Spadina punch-card into the red current and watch what rises from the foam.',
      riddleQuestion:
        'Vespera traces a bone scythe through the crimson mist. "Check Thelemapedia under Enochian or Liber 418: In December 1909 near Bou-Saada in the Algerian desert, who guarded the magic circle while Crowley entered the triangle to face Choronzon (333) in the 10th Aethyr ZAX?"',
      riddleChoices: [
        {
          label: 'George Cecil Jones (Frater Volo Noscere)',
          correct: false,
          response:
            'Vespera shakes her head. "Jones co-founded the A∴A∴ with Crowley in 1907, not the Algerian desert working. Check Thelemapedia and try again."'
        },
        {
          label: 'Victor Neuburg (Frater Omnia Vincam)',
          correct: true,
          response:
            'Iridescent bubbles rise from the canal and burst into faint ozone. Vespera bows as Atu XIII: Death settles weightlessly into Dillon’s fingers.'
        },
        {
          label: 'Allan Bennett (Frater Iehi Aour)',
          correct: false,
          response:
            '"Allan Bennett was Crowley’s early Golden Dawn mentor who later became a Buddhist monk in Burma. Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_13'
    }
  },

  // =========================================================================
  // 10. ATU XII — THE HANGED MAN (Path 23: Hod [8] -> Geburah [5])
  // =========================================================================
  {
    id: 'major_12',
    kind: 'major',
    suit: 'major',
    number: 12,
    romanOrRank: 'XII',
    title: 'The Hanged Man',
    subtitle: 'The Spirit of the Mighty Waters — The Inverted Horizon',
    mainOrder: 10,
    hebrewLetter: 'מ (Mem)',
    pathNumber: 23,
    sephirothLink: [8, 5],
    astrology: 'Water',
    egyptianCorrespondence:
      'Osiris suspended in the Abyssal Waters of Nun, flanked by the Serpent of Redemption coiled beneath his inverted head—bridging the dying Old Aeon and the stillness of surrender.',
    magnetismPrinciple:
      'Puysé-Gourd’s deep somnambulistic suspension: when the frantic surface intellect (Hod) is inverted and submerged in the cool waters of Mem, ordinary gravity reverses and hidden clairvoyant currents become legible.',
    crowleyQuote: {
      text: 'Hear me, ye people of sighing! The sorrows of pain and regret are left to the dead and the dying, the folk that not know me as yet.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:17'
    },
    nietzscheQuote: {
      text: 'Man is a rope, tied between beast and overman—a rope over an abyss. A dangerous across, a dangerous on-the-way, a dangerous looking-back, a dangerous shuddering and stopping.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §4'
    },
    personalInsight:
      'Down in Union Crypt, where phantom commuter trains idle upside down beneath arched granite vaults, Dillon learns the hardest lesson of his night: fighting the current drowns you faster than hanging still and seeing the room from the ceiling.',
    primaryAspect: 'fluid',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Inverted Platform of Mem',
      giverNpcId: 'npc_hanged_porter',
      locationId: 'union_crypt',
      locationType: 'building',
      x: 8,
      z: 84,
      summary:
        'Inside the submerged neoclassical halls of Union Crypt, the Hanged Porter swings cheerfully from an iron chandelier, testing whether Dillon can surrender his stiff ego to the primal Waters of Mem without glorifying misery.',
      steps: [
        {
          id: 'm12_s1',
          description: 'Enter Union Crypt at (8, 84) along Front Street and speak with the Hanged Porter beneath the vaulted concourse.',
          hint: 'Union Crypt lies on the south side of Front Street near Bay, east of The Citadel.'
        },
        {
          id: 'm12_s2',
          description: 'Gather Magnetic Fluid 2, Silence 1, and 1 Unfeathered Chicken Piece for the inverted timetable.',
          hint: 'Visit the Harbourfront Chapel or ROM area for Silence relics alongside your Fluid items.'
        },
        {
          id: 'm12_s3',
          description: 'Resolve the paradox of Crowley’s Hanged Man—why sacrifice in the Old Aeon became obsolete—to claim Atu XII.',
          hint: 'Recall the Mother Letter Mem (Water) and how Crowley saw the Hanged Man as the drowned Osirian formula transcended by the New Aeon.'
        }
      ],
      requiredAspects: { fluid: 2, silence: 1 },
      chickenCost: 1,
      ritualName: 'Suspension Above the Midnight Rails',
      ritualPrompt:
        'Hold your breath for three beats of the station clock and view the grid of Toronno upside down.',
      riddleQuestion:
        'The Hanged Porter tips his brass cap while dangling by one ankle. "Hermetic Qabalah memorization check (Liber 777): Which three Hebrew Mother Letters correspond to the primal elements Air, Water, and Fire?"',
      riddleChoices: [
        {
          label: 'Beth (Air), Gimel (Water), and Daleth (Fire)',
          correct: false,
          response:
            'The Porter swings gently. "Those are three Double Letters (Mercury, Luna, Venus)! Check Qabalah on Thelemapedia and try again."'
        },
        {
          label: 'Yod (Air), Heh (Water), and Vau (Fire)',
          correct: false,
          response:
            '"Those are letters of Tetragrammaton, not the three Mother Letters of Sefer Yetzirah! Check Thelemapedia and try again."'
        },
        {
          label: 'Aleph (א, Air), Mem (מ, Water), and Shin (ש, Fire)',
          correct: true,
          response:
            'The chandelier chimes like a sunken buoy. A cool wave ripples across the marble floor, leaving Atu XII: The Hanged Man dry at Dillon’s feet.'
        }
      ],
      coalbucketHintId: 'cb_major_12'
    }
  },

  // =========================================================================
  // 11. ATU XI — LUST (Path 19: Geburah [5] -> Chesed [4])
  // =========================================================================
  {
    id: 'major_11',
    kind: 'major',
    suit: 'major',
    number: 11,
    romanOrRank: 'XI',
    title: 'Lust',
    subtitle: 'The Daughter of the Flaming Sword — Babalon & The Beast',
    mainOrder: 11,
    hebrewLetter: 'ט (Teth)',
    pathNumber: 19,
    sephirothLink: [5, 4],
    astrology: 'Leo',
    egyptianCorrespondence:
      'Sekhmet the Lioness of the Blazing Sun fused with Babalon-Hathor, riding the Seven-Headed Solar Beast and raising the blazing Grail of pure Thelemic rapture.',
    magnetismPrinciple:
      'The magnetic Baquet of Mesmer-Eyes overflowing with Dionysian radiance: Baron du Pot-Kettle observed that true magnetic mastery never suppresses animal passion—it rides the lion-current with fearless, intoxicated grace.',
    crowleyQuote: {
      text: 'Be goodly therefore: dress ye all in fine apparel; eat rich foods and drink sweet wines and wines that foam! Also, take your fill and will of love as ye will, when, where and with whom ye will! but always unto me.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:51'
    },
    nietzscheQuote: {
      text: 'Whatever is done for love always occurs beyond good and evil.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §153'
    },
    personalInsight:
      'Inside Queen West’s Velvet Salon, Babalon laughs at Dillon’s crumpled Spadina smock and pours him a goblet that tastes like cinnamon lightning. Strength is not clenching your jaw to hold a lion’s mouth shut—it is becoming so joyous the lion begs to carry you.',
    primaryAspect: 'will',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Cup of the Scarlet Salon',
      giverNpcId: 'npc_babalon',
      locationId: 'velvet_salon',
      locationType: 'building',
      x: -74,
      z: 16,
      summary:
        'In the crimson-draped Queen West Velvet Salon, Lady Babalon presides over a humming Mesmeric Baquet and challenges Dillon to abandon timid "Strength" for the solar ecstasy of Atu XI: Lust.',
      steps: [
        {
          id: 'm11_s1',
          description: 'Enter the Queen West Velvet Salon at (-74, 16) and meet Lady Babalon beside the velvet baquet.',
          hint: 'Walk west along Queen Street past Spadina into the Queen West Velvet Quarter.'
        },
        {
          id: 'm11_s2',
          description: 'Build Will 2, Fascination 1, and offer 2 Unfeathered Chicken Pieces for the salon’s midnight feast.',
          hint: 'Gather fiery Will items and mesmeric/hypnotic Fascination curios before drinking from the chalice.'
        },
        {
          id: 'm11_s3',
          description: 'Explain why Crowley renamed Strength to Lust—and numbered it XI—to receive Atu XI.',
          hint: 'Remember Teth (the Serpent), Leo (the Lion), and how Babalon rides the Beast in ecstasy rather than wrestling it.'
        }
      ],
      requiredAspects: { will: 2, fascination: 1 },
      chickenCost: 2,
      ritualName: 'Toast to the Lion-Serpent',
      ritualPrompt:
        'Raise the crimson cup beside the iron rods of the Baquet and let fear burn away in solar mirth.',
      riddleQuestion:
        'Lady Babalon swirls a chalice glowing like molten amber. "Thelemapedia check under Babalon and Gematria: In Greek isopsephy, what is the exact numerical value of BABALON (ΒΑΒΑΛΟΝ), matching Hebrew Zion (City of the Pyramids) and 12 times 13?"',
      riddleChoices: [
        {
          label: '156',
          correct: true,
          response:
            'A leonine purr vibrates through the floorboards of Queen West. Babalon kisses the rim of Atu XI: Lust and slips it into Dillon’s breast pocket.'
        },
        {
          label: '418',
          correct: false,
          response:
            'Babalon laughs softly. "418 is ABRAHADABRA, the Word of the Aeon! Check Babalon on Thelemapedia and try again."'
        },
        {
          label: '666',
          correct: false,
          response:
            '"666 belongs to To Mega Therion, my beast! Babalon’s own number is smaller. Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_11'
    }
  },

  // =========================================================================
  // 12. ATU X — FORTUNE (Path 21: Netzach [7] -> Chesed [4])
  // =========================================================================
  {
    id: 'major_10',
    kind: 'major',
    suit: 'major',
    number: 10,
    romanOrRank: 'X',
    title: 'Fortune',
    subtitle: 'The Lord of the Forces of Life — The Three Gunas Turning',
    mainOrder: 12,
    hebrewLetter: 'כ (Kaph)',
    pathNumber: 21,
    sephirothLink: [7, 4],
    astrology: 'Jupiter',
    egyptianCorrespondence:
      'The Ten-Spoked Wheel of Destiny encircled by Hermanubis (Rajas, ascending intellect), the Sword-Bearing Sphinx Heru-em-akhet (Sattva, calm equilibrium at the summit), and Typhon-Set (Tamas, descending inertia).',
    magnetismPrinciple:
      'Mesmer-Eyes’s rhythmic reciprocity of tides: fortune swings between positive expansion and negative contraction. Only the hypnotist anchored at the motionless axle avoids being flung off the rim of circumstance.',
    crowleyQuote: {
      text: 'I am the Magician and the Exorcist. I am the axle of the wheel, and the cube in the circle. "Come unto me" is a foolish word: for it is I that go.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:7'
    },
    nietzscheQuote: {
      text: 'The eternal hourglass of existence is turned upside down again and again, and you with it, speck of dust!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §341'
    },
    personalInsight:
      'Back on Bay Street, the Shiva-Broker spins a brass roulette wheel inlaid with Sphinxes and Crocodiles. Dillon used to beg luck to stop turning; now he sees the trick is climbing off the wet rim and standing dead center in the hub.',
    primaryAspect: 'fascination',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Motionless Hub of Bay Street',
      giverNpcId: 'npc_shiva_broker',
      locationId: 'financial',
      locationType: 'district',
      x: 14,
      z: 52,
      summary:
        'Beside the brass ticker-plaza of the Financial District, the Shiva-Broker invites Dillon to wager on the Jovian Wheel of Kaph—not by predicting the spin, but by naming the three alchemical currents that turn it.',
      steps: [
        {
          id: 'm10_s1',
          description: 'Meet the Shiva-Broker at the Bay & King obsidian wheel plaza (14, 52).',
          hint: 'Walk just south of the Tower crossroads along Bay Street toward King.'
        },
        {
          id: 'm10_s2',
          description: 'Acquire Fascination 2, Prima Materia 1, and 2 Unfeathered Chicken Pieces as your table stake.',
          hint: 'Combine hypnotic/philosophical curios (Fascination) with grounded Matter relics.'
        },
        {
          id: 'm10_s3',
          description: 'Identify the three Egyptian figures and Hindu Gunas revolving on Atu X to claim Fortune.',
          hint: 'Recall the Sphinx (Sattva), Hermanubis (Rajas), and Typhon (Tamas) turning around the hub of Jupiter.'
        }
      ],
      requiredAspects: { fascination: 2, matter: 1 },
      chickenCost: 2,
      ritualName: 'Centering the Ten-Spoked Wheel',
      ritualPrompt:
        'Place your palm flat on the spinning brass axle of Kaph and balance the three Gunas.',
      riddleQuestion:
        'The Shiva-Broker halts a spinning brass wheel. "Check Thelemapedia under A∴A∴: In what year did Aleister Crowley and George Cecil Jones found the A∴A∴, and what motto appeared on all ten issues of The Equinox Vol. I (1909 to 1913)?"',
      riddleChoices: [
        {
          label: 'Founded in 1898 with the motto "Solve et Coagula"',
          correct: false,
          response:
            'The Broker sighs. "1898 was Crowley’s Golden Dawn initiation! Check A∴A∴ on Thelemapedia and try again."'
        },
        {
          label: 'Founded in 1907 with the motto "The Method of Science, the Aim of Religion"',
          correct: true,
          response:
            'The spinning wheel locks into stillness for one heartbeat. A violet-and-gold bolt drops Atu X: Fortune straight into Dillon’s open palm.'
        },
        {
          label: 'Founded in 1912 with the motto "Every Man and Every Woman Is a Star"',
          correct: false,
          response:
            '"1912 was Crowley’s O.T.O. British charter, not the founding of the A∴A∴! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_10'
    }
  },

  // =========================================================================
  // 13. ATU IX — THE HERMIT (Path 20: Tiphareth [6] -> Chesed [4])
  // =========================================================================
  {
    id: 'major_9',
    kind: 'major',
    suit: 'major',
    number: 9,
    romanOrRank: 'IX',
    title: 'The Hermit',
    subtitle: 'The Prophet of the Eternal — The Secret Seed of Yod',
    mainOrder: 13,
    hebrewLetter: 'י (Yod)',
    pathNumber: 20,
    sephirothLink: [6, 4],
    astrology: 'Virgo',
    egyptianCorrespondence:
      'Thoth-Hermes and Osiris-Un-Nefer as the hooded Psychopomp carrying the veiled Solar Lamp (the Orphic Egg) through the wheat-fields of Virgo, trailed by the three-headed hound of the underworld.',
    magnetismPrinciple:
      'Abbé Faria’s "concentration interne" and James Braid-Knot’s monoideism: withdrawing every stray beam of attention from the marketplace crowd until the mind condenses into a single, incandescent point of silent self-command.',
    crowleyQuote: {
      text: 'In the sphere I am everywhere the centre, as she, the circumference, is nowhere found.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:3'
    },
    nietzscheQuote: {
      text: 'Flee, my friend, into your solitude! I see you dazed by the noise of the great men and stung all over by the stings of the little men.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On the Flies of the Market Place"'
    },
    personalInsight:
      'Under the gothic cloister arches of Philosopher’s Walk, Zarathustra doesn’t lecture Dillon—he merely hands him a match and asks what remains when nobody in Toronno is watching. For once, solitude feels spacious instead of lonely.',
    primaryAspect: 'silence',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'Lantern in the Gothic Cloister',
      giverNpcId: 'npc_zarathustra',
      locationId: 'philosopher_cloister',
      locationType: 'building',
      x: -44,
      z: -48,
      summary:
        'Inside Philosopher’s Walk Cloister, the bearded hermit Zarathustra tends a hooded solar lamp and tests whether Dillon grasps the secret creative potency hidden inside Virgo and the smallest Hebrew letter, Yod.',
      steps: [
        {
          id: 'm9_s1',
          description: 'Enter Philosopher’s Walk Cloister at (-44, -48) in the Old College precinct.',
          hint: 'Walk north up Spadina or University toward College and Bloor; the stone cloister lies west of Queen’s Park.'
        },
        {
          id: 'm9_s2',
          description: 'Cultivate Silence 2, Fascination 1, and bring 1 Unfeathered Chicken Piece for the cloister’s three-headed hound.',
          hint: 'Collect philosophical and silent relics around U of T, ROM, and the Harbourfront Chapel.'
        },
        {
          id: 'm9_s3',
          description: 'Unlock the paradox of Yod (Hand/Seed) and Virgo’s fertile solitude to receive Atu IX: The Hermit.',
          hint: 'Yod is the first letter of IHVH (Tetragrammaton) and the tiny flame from which every other Hebrew letter is formed.'
        }
      ],
      requiredAspects: { silence: 2, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Veiling the Lamp of Yod',
      ritualPrompt:
        'Cup your hand around the solitary flame so only the stone floor ahead—and your own pulse—is visible.',
      riddleQuestion:
        'Zarathustra lowers his hooded lantern. "Crowley biography test (check Thelemapedia if needed): What house on the southeastern shore of Loch Ness did Crowley acquire in 1899 specifically to perform the six-month Abramelin operation?"',
      riddleChoices: [
        {
          label: 'Netherwood House in Hastings',
          correct: false,
          response:
            'Zarathustra chuckles into his beard. "Netherwood was the boarding house where Crowley died in 1947! Check Thelemapedia and try again."'
        },
        {
          label: 'The Abbey of Telepylus in Cefalu',
          correct: false,
          response:
            '"Telepylus is the fictionalized Sicilian abbey in Diary of a Drug Fiend! Look to Scotland on Thelemapedia and try again."'
        },
        {
          label: 'Boleskine House near Foyers, Scotland',
          correct: true,
          response:
            'The cloister shadows part around a golden grain of wheat. Zarathustra nods once and lays Atu IX: The Hermit beside the lamp.'
        }
      ],
      coalbucketHintId: 'cb_major_9'
    }
  },

  // =========================================================================
  // 14. ATU VIII — ADJUSTMENT (Path 22: Geburah [5] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_8',
    kind: 'major',
    suit: 'major',
    number: 8,
    romanOrRank: 'VIII',
    title: 'Adjustment',
    subtitle: 'The Daughter of the Lords of Truth — The Feather of Ma’at',
    mainOrder: 14,
    hebrewLetter: 'ל (Lamed)',
    pathNumber: 22,
    sephirothLink: [5, 6],
    astrology: 'Libra',
    egyptianCorrespondence:
      'Ma’at, Goddess of Cosmic Equilibrium and Truth, crowned with the Ostrich Feather, balanced on tiptoe upon the point of her sword between the scales of Alpha and Omega.',
    magnetismPrinciple:
      'Éliphas Lévi’s supreme Law of Magnetic Equilibrium: every action in the Astral Light produces an exact, automatic counter-current. True adjustment is not courtroom moralizing—it is physical poise at the razor’s edge.',
    crowleyQuote: {
      text: 'Equilibrium is the basis of the Work. If thou thyself hast not a sure foundation, whereon wilt thou stand to direct the forces of Nature?',
      author: 'Aleister Crowley',
      source: 'Liber Librae sub figura XXX, v. 0'
    },
    nietzscheQuote: {
      text: 'Distrust all in whom the impulse to punish is powerful.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: "On the Tarantulas"'
    },
    personalInsight:
      'In Osgoode Hall of Ma’at, the scales don’t measure whether Dillon was a "good boy"—they weigh whether his heart is lighter than an ostrich feather. Guilt is heavy as wet concrete; honesty weighs almost nothing at all.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Weighing the Heart at Osgoode Hall',
      giverNpcId: 'npc_maat',
      locationId: 'osgoode_hall',
      locationType: 'building',
      x: -10,
      z: 14,
      summary:
        'Beneath the emerald colonnades of Osgoode Hall, Lady Ma’at corrects the common mistake of calling Card VIII "Justice," demanding that Dillon grasp the cold, luminous precision of Cosmic Adjustment.',
      steps: [
        {
          id: 'm8_s1',
          description: 'Enter Osgoode Hall of Ma’at at (-10, 14) near Queen and University and stand before the emerald scales.',
          hint: 'Osgoode Hall sits just west of Bay Street along Queen, opposite the velvet chaos of Queen West.'
        },
        {
          id: 'm8_s2',
          description: 'Gather Fascination 2, Silence 1, and bring 2 Unfeathered Chicken Pieces to test the counterweight of Ma’at.',
          hint: 'Raise your Fascination and Silence aspects through books, prisms, and Egyptian relics.'
        },
        {
          id: 'm8_s3',
          description: 'Explain why Crowley named Atu VIII Adjustment—and balanced Libra with Venus and Saturn—to win the card.',
          hint: 'Nature does not "punish" like a petty judge; it restores dynamic equilibrium automatically.'
        }
      ],
      requiredAspects: { fascination: 2, silence: 1 },
      chickenCost: 2,
      ritualName: 'Equilibrium of Alpha and Omega',
      ritualPrompt:
        'Place the ostrich feather on the left pan, your unspoken confession on the right, and wait until the beam stills.',
      riddleQuestion:
        'Lady Ma’at balances effortlessly on the tip of her emerald sword. "Crowley abolished the title \'Justice\' for Atu VIII, renaming it Adjustment, and paired it with Atu XI Lust. Why is Adjustment truer to Libra, Lamed (ל), and the Hall of Ma’at?"',
      riddleChoices: [
        {
          label: 'Because "Adjustment" sounds more impressive on a Toronno law-firm invoice.',
          correct: false,
          response:
            'The ostrich feather trembles disapprovingly. "Lawyers bill by the hour, whereas Ma’at balances by eternity."'
        },
        {
          label: 'Because cosmic law is not sentimental human revenge or courtroom morality, but impersonal, perpetual balance: Nature automatically restoring equilibrium between every force and its opposite.',
          correct: true,
          response:
            'Both bronze pans stop dead level in mid-air. The feather glows emerald, and Atu VIII: Adjustment glides cleanly across the marble bench to Dillon.'
        },
        {
          label: 'Because Libra is ruled by Mars and demands harsh military tribunals.',
          correct: false,
          response:
            '"Libra is ruled by Venus and exalts Saturn! Beauty and exact limitation dance together here, not blind warfare."'
        }
      ],
      coalbucketHintId: 'cb_major_8'
    }
  },

  // =========================================================================
  // 15. ATU VII — THE CHARIOT (Path 18: Binah [3] -> Geburah [5])
  // =========================================================================
  {
    id: 'major_7',
    kind: 'major',
    suit: 'major',
    number: 7,
    romanOrRank: 'VII',
    title: 'The Chariot',
    subtitle: 'The Child of the Powers of the Waters — Bearer of the Sangraal',
    mainOrder: 15,
    hebrewLetter: 'ח (Cheth)',
    pathNumber: 18,
    sephirothLink: [3, 5],
    astrology: 'Cancer',
    egyptianCorrespondence:
      'Heru-Behutet (Horus of the Winged Solar Disk) armored in amber and topped with the Cancerian Crab, driving four Kerubic Sphinxes while cradling the spinning amethyst Sangraal.',
    magnetismPrinciple:
      'Containment of the Mesmeric Vortex: Cheth ("Fence" or enclosure) acts as the insulated magnetic armor allowing the operator to carry a white-hot fluidic charge across hostile territory without leaking power.',
    crowleyQuote: {
      text: 'The ordeals thou shalt oversee thyself, save only the blind ones. Refuse none, but thou shalt know & destroy the traitors. I am Ra-Hoor-Khuit; and I am powerful to protect my servant. Success is thy proof: argue not; convert not; talk not overmuch!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis III:42'
    },
    nietzscheQuote: {
      text: 'For believe me: the secret for harvesting from existence the greatest fruitfulness and the greatest enjoyment is—to live dangerously! Build your cities on the slopes of Vesuvius!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §283'
    },
    personalInsight:
      'High atop the Bloor Viaduct spanning the crimson ravine, Dillon notices the Charioteer holds no reins at all—just the spinning Grail. You don’t steer four contradictory instincts by panicking; you steer them by knowing what treasure you refuse to spill.',
    primaryAspect: 'will',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'Crossing the Bloor Viaduct',
      giverNpcId: 'npc_charioteer',
      locationId: 'lower_don',
      locationType: 'district',
      x: 84,
      z: -58,
      summary:
        'Atop the wind-scoured arches of the Bloor Viaduct overlooking the Lower Don, the Amber Charioteer halts his four black-and-white sphinxes and demands that Dillon prove he knows the supreme secret spelled by Cheth (418).',
      steps: [
        {
          id: 'm7_s1',
          description: 'Ascend to the Bloor Viaduct overlook in the northern Lower Don at (84, -58) to meet the Charioteer.',
          hint: 'Follow Bloor Street far east until it crosses the crimson ravine above the Lower Don.'
        },
        {
          id: 'm7_s2',
          description: 'Marshal Will 2, Magnetic Fluid 2, and 2 Unfeathered Chicken Pieces to feed the four Kerubic Sphinxes.',
          hint: 'The Chariot unites fiery Will (Geburah) with watery containment (Cancer/Binah).'
        },
        {
          id: 'm7_s3',
          description: 'Name the sacred vessel held in the Charioteer’s hands and the Qabalistic value of Cheth spelled in full (418) to claim Atu VII.',
          hint: 'Cheth spelled in full (Ch-I-Th) equals 418—the exact number of ABRAHADABRA, the Word of the Great Work!'
        }
      ],
      requiredAspects: { will: 2, fluid: 2 },
      chickenCost: 2,
      ritualName: 'Cradling the Spinning Sangraal',
      ritualPrompt:
        'Release the imaginary reins, steady your breathing against the viaduct gale, and keep the cup level.',
      riddleQuestion:
        'The Amber Charioteer rests one gauntlet beside a rotating violet chalice. "Thelemapedia check on 418: How many Hebrew letters form ABRAHADABRA, the Word of the Aeon in Liber AL Chapter III, and what Hebrew letter of Atu VII spelled in full also sums to 418?"',
      riddleChoices: [
        {
          label: '11 letters, equal to Cheth spelled in full (Cheth-Yod-Tav = 8 + 10 + 400 = 418)',
          correct: true,
          response:
            'The four sphinxes bow their crests as amber sparks whirl down the viaduct. The Charioteer salutes and grants Dillon Atu VII: The Chariot.'
        },
        {
          label: '9 letters, equal to Teth spelled in full (Teth-Yod-Tav = 9 + 10 + 400 = 419)',
          correct: false,
          response:
            'All four sphinxes groan. "Check the letter count and arithmetic under 418 on Thelemapedia and try again!"'
        },
        {
          label: '7 letters, equal to Zayin spelled in full (Zayin-Yod-Nun = 7 + 10 + 50 = 67)',
          correct: false,
          response:
            '"67 is Binah, nowhere near 418! Check 418 on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_7'
    }
  },

  // =========================================================================
  // 16. ATU VI — THE LOVERS (Path 17: Binah [3] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_6',
    kind: 'major',
    suit: 'major',
    number: 6,
    romanOrRank: 'VI',
    title: 'The Lovers',
    subtitle: 'The Children of the Voice — The Oracles of the Mighty Gods',
    mainOrder: 16,
    hebrewLetter: 'ז (Zayin)',
    pathNumber: 17,
    sephirothLink: [3, 6],
    astrology: 'Gemini',
    egyptianCorrespondence:
      'Shu and Tefnut wedded beneath the hooded Hermetic Priest, uniting the Black King (Osiris-Moor) and White Queen (Isis-Lilith) with the winged Orphic Egg and the Twin Children of Cain and Abel.',
    magnetismPrinciple:
      'Polar induction (Mesmer-Eyes’s Proposition 11): attraction requires difference. Only after the analytical Sword of Zayin divides a thing into positive and negative poles can true magnetic rapport fuse them into a third, higher synthesis.',
    crowleyQuote: {
      text: 'This is the creation of the world, that the pain of division is as nothing, and the joy of dissolution all.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:30'
    },
    nietzscheQuote: {
      text: 'Marriage: thus I name the will of two to create the one that is more than those who created it.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On Child and Marriage"'
    },
    personalInsight:
      'Beneath the steamy iron dome of Allan Gardens Glass-House, the Alchemist Twins finish each other’s sentences and argue over orchids. Dillon realizes the mind splits everything in two—night and day, sweatshop and freedom—precisely so they can fall in love and reconcile.',
    primaryAspect: 'fascination',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'The Chemical Wedding of Allan Gardens',
      giverNpcId: 'npc_alchemist_twins',
      locationId: 'allan_glasshouse',
      locationType: 'building',
      x: 82,
      z: -24,
      summary:
        'Inside the black-iron dome of the Allan Gardens Hermetic Glass-House, the Alchemist Twins tend luminous mandrakes and test whether Dillon understands why the Sword of Zayin presides over Atu VI: The Lovers.',
      steps: [
        {
          id: 'm6_s1',
          description: 'Enter the Allan Gardens Hermetic Glass-House at (82, -24) near Carlton and Jarvis.',
          hint: 'Walk east along College/Carlton past Yonge and Church to the gleaming Victorian glass dome.'
        },
        {
          id: 'm6_s2',
          description: 'Bring Fascination 2, Magnetic Fluid 2, and 2 Unfeathered Chicken Pieces for the twin bridal vessels.',
          hint: 'Pair lucid Air/Fascination finds with magnetic Fluid curios to mirror the Royal Wedding.'
        },
        {
          id: 'm6_s3',
          description: 'Resolve the paradox of Zayin ("Sword") governing love and Gemini to receive Atu VI: The Lovers.',
          hint: 'Analysis (Solve / division by the Sword) is the necessary first half of the Hermetic Wedding (Coagula / union in Art).'
        }
      ],
      requiredAspects: { fascination: 2, fluid: 2 },
      chickenCost: 2,
      ritualName: 'Crowning the Orphic Egg',
      ritualPrompt:
        'Touch the white petal and the black root simultaneously beneath the vaulted iron ribs of the conservatory.',
      riddleQuestion:
        'The Alchemist Twins speak in unison through orchid steam. "Check Thelemapedia under 93: In Greek isopsephy, which pair of central concepts from Liber AL vel Legis both sum to 93, inspiring the customary Thelemic greeting?"',
      riddleChoices: [
        {
          label: 'Logos (Word) and Sophia (Wisdom)',
          correct: false,
          response:
            'The Black Twin shakes his head. "Those are Gnostic terms, not the 93 equation! Check 93 on Thelemapedia and try again."'
        },
        {
          label: 'Thelema (ΘΕΛΗΜΑ, Will) and Agape (ΑΓΑΠΗ, Love)',
          correct: true,
          response:
            'A night-blooming lotus unfurls with a soft chime, revealing a glowing emerald-and-rose parchment: Atu VI: The Lovers.'
        },
        {
          label: 'Gnosis (Knowledge) and Pistis (Faith)',
          correct: false,
          response:
            'The White Twin sighs. "Incorrect Greek nouns! Look up 93 on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_6'
    }
  },

  // =========================================================================
  // 17. ATU V — THE HIEROPHANT (Path 16: Chokmah [2] -> Chesed [4])
  // =========================================================================
  {
    id: 'major_5',
    kind: 'major',
    suit: 'major',
    number: 5,
    romanOrRank: 'V',
    title: 'The Hierophant',
    subtitle: 'The Magus of the Eternal — The Nail of Vau',
    mainOrder: 17,
    hebrewLetter: 'ו (Vau)',
    pathNumber: 16,
    sephirothLink: [2, 4],
    astrology: 'Taurus',
    egyptianCorrespondence:
      'Apis the Sacred Bull of Memphis (avatar of Ptah and Osiris) bearing the Pentagram-Crowned Initiator and the Child Horus within the five-pointed star.',
    magnetismPrinciple:
      'Lineage of the Magnetizer: just as Vau ("Nail") pins heaven to earth, Puysé-Gourd’s magnetized elm at Buzancy anchored an invisible rapport through which direct, wordless transmission passes from teacher to pupil.',
    crowleyQuote: {
      text: 'Behold! the rituals of the old time are black. Let the evil ones be cast away; let the good ones be purged by the prophet! Then shall this Knowledge go aright.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:5'
    },
    nietzscheQuote: {
      text: 'One repays a teacher badly if one always remains nothing but a pupil.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On the Gift-Giving Virtue" §3'
    },
    personalInsight:
      'In the resonant shadows of St. James Secret Nave, Friar Vau plays a single subterranean organ pedal that rattles Dillon’s ribcage. Real initiation isn’t memorizing somebody else’s catechism—it is hearing the low bull-throated chord vibrating inside your own bones.',
    primaryAspect: 'matter',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Subterranean Chord of Apis',
      giverNpcId: 'npc_friar_vau',
      locationId: 'st_james_nave',
      locationType: 'building',
      x: 62,
      z: 40,
      summary:
        'Beneath the towering black spire of St. James Secret Nave, Friar Vau guards the Taurus sanctuary of the Nail—testing whether Dillon has outgrown passive obedience enough to receive the true Hierophantic key.',
      steps: [
        {
          id: 'm5_s1',
          description: 'Enter St. James Secret Nave at (62, 40) near King and Church and listen to Friar Vau’s whisper.',
          hint: 'Walk north from the St. Lawrence Star-Cistern toward King Street; look for the tall black gothic spire.'
        },
        {
          id: 'm5_s2',
          description: 'Accumulate Prima Materia 2, Silence 2, and 2 Unfeathered Chicken Pieces for the cathedral’s bronze bull-censer.',
          hint: 'Taurus is Fixed Earth—pair solid Matter relics with the contemplative stillness of Silence.'
        },
        {
          id: 'm5_s3',
          description: 'Explain the meaning of Vau ("Nail") and the Woman with the Sword standing before the Thoth Hierophant to claim Atu V.',
          hint: 'In Crowley’s Atu V, the Scarlet Woman/Venus stands before the Hierophant wielding a sword, replacing kneeling supplicants.'
        }
      ],
      requiredAspects: { matter: 2, silence: 2 },
      chickenCost: 2,
      ritualName: 'Driving the Nail of Vau',
      ritualPrompt:
        'Rest both palms against the vibrating organ pipe and receive the wordless transmission of Taurus.',
      riddleQuestion:
        'Friar Vau lets the organ chord fade into silence. "Thelemapedia check on O.T.O.: Which German occultist chartered Crowley in 1912 as National Grand Master General X° for Great Britain and Ireland, before Crowley later became Outer Head of the Order (O.H.O.)?"',
      riddleChoices: [
        {
          label: 'S. L. MacGregor Mathers',
          correct: false,
          response:
            'Friar Vau shakes his head. "Mathers led the Hermetic Order of the Golden Dawn, not O.T.O.! Check O.T.O. on Thelemapedia and try again."'
        },
        {
          label: 'Karl Germer',
          correct: false,
          response:
            '"Karl Germer succeeded Crowley as O.H.O. after 1947! Look back to 1912 on Thelemapedia and try again."'
        },
        {
          label: 'Theodor Reuss',
          correct: true,
          response:
            'A deep, warm golden chord swells from the unplayed organ pipes. Friar Vau draws Atu V: The Hierophant from a hollowed hymnal and bows as an equal.'
        }
      ],
      coalbucketHintId: 'cb_major_5'
    }
  },

  // =========================================================================
  // 18. ATU IV — THE EMPEROR (Path 15: Chokmah [2] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_4',
    kind: 'major',
    suit: 'major',
    number: 4,
    romanOrRank: 'IV',
    title: 'The Emperor',
    subtitle: 'The Son of the Morning, Chief Among the Mighty — Sovereign Sulfur',
    mainOrder: 18,
    hebrewLetter: 'צ (Tzaddi)',
    pathNumber: 15,
    sephirothLink: [2, 6],
    astrology: 'Aries',
    egyptianCorrespondence:
      'Amoun-Ra (the Ram-Headed Sovereign of Thebes) and Mentu the Solar War-God, seated in crimson authority with the Ram of Aries, the Lamb and Flag, and the Two-Headed Eagle of Sulfur.',
    magnetismPrinciple:
      'The radiant Positive Pole of Animal Magnetism (Alchemical Sulfur): Baron du Pot-Kettle’s sovereign projection of Will, by which the magnetizer commands chaos without raising his voice.',
    crowleyQuote: {
      text: 'Fear not at all; fear neither men nor Fates, nor gods, nor anything. Money fear not, nor laughter of the folk folly, nor any other power in heaven or upon the earth or under the earth.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis III:17'
    },
    nietzscheQuote: {
      text: 'A tablet of the good hangs over every people. Behold, it is the tablet of their overcomings; behold, it is the voice of their will to power.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: "On the Thousand and One Goals"'
    },
    personalInsight:
      'Climbing the northern escarpment to Casa Loma’s obsidian ramparts, Dillon sees all of crimson Toronno spread out like a chessboard of wet asphalt. He wasn’t born to be a subject of Foreman Malachi—every citizen of the New Aeon is a sovereign sitting on their own cube of stone.',
    primaryAspect: 'will',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Ram-Throne of Davenport Ridge',
      giverNpcId: 'npc_tzaddi',
      locationId: 'casa_loma',
      locationType: 'building',
      x: -66,
      z: -102,
      summary:
        'High on the northern ridge inside Casa Loma Obsidian Bastion, Sovereign Tzaddi guards the fiery throne of Aries and demands Dillon prove both his courage and his command of Crowley’s swapped-letter mystery.',
      steps: [
        {
          id: 'm4_s1',
          description: 'Climb Davenport Ridge in the northwest and enter Casa Loma Obsidian Bastion at (-66, -102).',
          hint: 'Head north up Spadina Avenue all the way past Bloor and Davenport to the crenellated castle.'
        },
        {
          id: 'm4_s2',
          description: 'Build Will 3, Prima Materia 2, and bring 2 Unfeathered Chicken Pieces as royal tribute.',
          hint: 'Aries demands fierce Will (3) grounded in tangible structure (Matter 2).'
        },
        {
          id: 'm4_s3',
          description: 'Confirm why Tzaddi (צ) belongs to Atu IV: The Emperor per Liber AL I:57 to claim the crimson card.',
          hint: 'Tzaddi ("Fish-hook", cognate with Tsar/Caesar) replaced Heh on The Emperor, completing the Double Loop of the Zodiac.'
        }
      ],
      requiredAspects: { will: 3, matter: 2 },
      chickenCost: 2,
      ritualName: 'Enthronement of Alchemical Sulfur',
      ritualPrompt:
        'Cross your ankles into the alchemical glyph of Sulfur before the ram-headed throne and claim self-rule.',
      riddleQuestion:
        'Sovereign Tzaddi leans forward upon his scarlet cube. "Crowley history check (consult Thelemapedia if needed): In what Sicilian coastal town did Aleister Crowley establish the Abbey of Thelema from 1920 to 1923 before Mussolini’s government expelled him?"',
      riddleChoices: [
        {
          label: 'Cefalu (Cefalù), Sicily',
          correct: true,
          response:
            'Crimson banners unfurl along Casa Loma’s battlements. Tzaddi strikes his ram-headed orb once against the stone, and Atu IV: The Emperor blazes into Dillon’s hand.'
        },
        {
          label: 'Taormina, Sicily',
          correct: false,
          response:
            'Sovereign Tzaddi frowns beneath his iron crown. "Wrong Sicilian town! Check Aleister Crowley on Thelemapedia and try again."'
        },
        {
          label: 'Syracuse, Sicily',
          correct: false,
          response:
            '"Syracuse is famous for Archimedes, not the Abbey of Thelema! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_4'
    }
  },

  // =========================================================================
  // 19. ATU III — THE EMPRESS (Path 14: Binah [3] -> Chokmah [2])
  // =========================================================================
  {
    id: 'major_3',
    kind: 'major',
    suit: 'major',
    number: 3,
    romanOrRank: 'III',
    title: 'The Empress',
    subtitle: 'The Daughter of the Mighty Ones — The Door of Venus',
    mainOrder: 19,
    hebrewLetter: 'ד (Daleth)',
    pathNumber: 14,
    sephirothLink: [3, 2],
    astrology: 'Venus',
    egyptianCorrespondence:
      'Isis-Hathor, Lady of the Sycamore and Queen of Heaven, holding the Lotus of generative power while the White Pelican feeds its young, the White Two-Headed Eagle of Salt gleams on her shield, and royal bees pattern her robe.',
    magnetismPrinciple:
      'The radiant Negative/Receptive Pole (Alchemical Salt): Mesmer-Eyes’s organic sympathy by which living warmth nurtures, heals, and multiplies life through the open Door (Daleth) of Venusian attraction.',
    crowleyQuote: {
      text: 'But to love me is better than all things: if under the night-stars in the desert thou presently burnest mine incense before me, invoking me with a pure heart, and the Serpent flame therein, thou shalt come a little to lie in my bosom.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:61'
    },
    nietzscheQuote: {
      text: 'Creation—that is the great redemption from suffering, and life’s growing light.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: "Upon the Blessed Isles"'
    },
    personalInsight:
      'Among the white birches of Trinity Bellwoods drinking calmly from the crimson pools, Lady Daleth reminds Dillon that power without tenderness is just another sweatshop. The Door of Venus doesn’t demand that he conquer the world—only that he love it fiercely enough to remake it.',
    primaryAspect: 'fluid',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The White Birches of Daleth',
      giverNpcId: 'npc_daleth',
      locationId: 'trinity_bellwoods',
      locationType: 'district',
      x: -94,
      z: 20,
      summary:
        'In the luminous grove of Trinity Birch-Hollow, Lady Daleth tends the Door of Venus spanning the Supernal Triad between Chokmah and Binah, asking Dillon to harmonize creative Salt with Sulfur.',
      steps: [
        {
          id: 'm3_s1',
          description: 'Walk far west along Queen Street into Trinity Birch-Hollow at (-94, 20) to find Lady Daleth.',
          hint: 'Cross Ossington & Trinity Way on the western rim of Toronno where white birches glow above the red mist.'
        },
        {
          id: 'm3_s2',
          description: 'Gather Magnetic Fluid 3, Fascination 2, and 2 Unfeathered Chicken Pieces for the grove’s white sparrows.',
          hint: 'The Empress unites abundant Magnetic Fluid (3) with graceful Venusian Fascination (2).'
        },
        {
          id: 'm3_s3',
          description: 'Name the alchemical principle of The Empress and the symbolism of her Pelican to receive Atu III.',
          hint: 'Emperor is Sulfur, Magus is Mercury, and Empress is Salt—the maternal principle of fertile form and self-giving love.'
        }
      ],
      requiredAspects: { fluid: 3, fascination: 2 },
      chickenCost: 2,
      ritualName: 'Opening the Door of Venus',
      ritualPrompt:
        'Lay a sprig of birch bark across the red pool and welcome the emerald light of Daleth.',
      riddleQuestion:
        'Lady Daleth gestures toward the white birches. "Check Thelemapedia under Magick: How does Crowley famously define \'Magick\' in the opening sentence of Magick in Theory and Practice (Liber ABA Part III, 1929)?"',
      riddleChoices: [
        {
          label: '"The art of commanding invisible elementals through Latin conjurations alone"',
          correct: false,
          response:
            'Lady Daleth smiles gently. "Too narrow and medieval! Check Magick on Thelemapedia and try again."'
        },
        {
          label: '"The Science and Art of causing Change to occur in conformity with Will"',
          correct: true,
          response:
            'The white birches shiver with emerald light and shed fragrant blossoms into the red puddles. Lady Daleth presses Atu III: The Empress into Dillon’s hands.'
        },
        {
          label: '"The passive contemplation of astral dreams without earthly action"',
          correct: false,
          response:
            '"Crowley always insisted on active Will and empirical results! Check Magick on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_major_3'
    }
  },

  // =========================================================================
  // 20. ATU II — THE PRIESTESS (Path 13: Kether [1] -> Tiphareth [6])
  // =========================================================================
  {
    id: 'major_2',
    kind: 'major',
    suit: 'major',
    number: 2,
    romanOrRank: 'II',
    title: 'The Priestess',
    subtitle: 'The Priestess of the Silver Star — Crossing the Abyss',
    mainOrder: 20,
    hebrewLetter: 'ג (Gimel)',
    pathNumber: 13,
    sephirothLink: [1, 6],
    astrology: 'Luna',
    egyptianCorrespondence:
      'Isis Unveiled as Artemis-Isis of the Silver Bow, weaving the crystalline Veil of Light across the desert of the Abyss (Gimel = Camel) directly from Tiphareth to Kether.',
    magnetismPrinciple:
      'The supreme lucid clairvoyance of Puysé-Gourd and Lévi’s pure Astral Mirror: stripped of all earthly distortion, the lunar fluid reflects the undivided brilliance of Kether across the silent Abyss without a single ripple of ego.',
    crowleyQuote: {
      text: 'Thou knowest! And the sign shall be my ecstasy, the consciousness of the continuity of existence, the omnipresence of my body.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:26'
    },
    nietzscheQuote: {
      text: 'Perhaps truth is a woman who has reasons for not letting us see her reasons? Perhaps her name is—to speak Greek—Baubo?',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science, Preface for the Second Edition §4'
    },
    personalInsight:
      'Inside the jagged obsidian prism of the ROM Crystal Vault, Brenda the Archivist-Priestess doesn’t guard dead museum artifacts—she guards the sheer silence between thoughts. Dillon realizes that to cross the Abyss to The Citadel, he must travel lighter than a camel crossing midnight dunes.',
    primaryAspect: 'silence',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'The Veil of the Crystal Vault',
      giverNpcId: 'npc_brenda',
      locationId: 'rom_vault',
      locationType: 'building',
      x: -10,
      z: -74,
      summary:
        'Within the angular black prisms of the ROM Crystal Vault, Priestess Brenda watches over the Stele of Revealing and challenges Dillon to traverse Path 13—the longest, starkest crossing on the Tree of Life.',
      steps: [
        {
          id: 'm2_s1',
          description: 'Enter the ROM Crystal Vault at (-10, -74) on Bloor Street and meet Priestess Brenda beside the Egyptian stele.',
          hint: 'Walk north up University Avenue past Queen’s Park to Bloor Street’s jagged obsidian crystal museum.'
        },
        {
          id: 'm2_s2',
          description: 'Attain Silence 3, Magnetic Fluid 2, and offer 3 Unfeathered Chicken Pieces at the museum’s lunar basin.',
          hint: 'Crossing the Abyss requires profound Silence (3) paired with lucid lunar Fluid (2).'
        },
        {
          id: 'm2_s3',
          description: 'Answer Brenda’s riddle on Gimel ("Camel"), Luna, and the Abyss between Tiphareth and Kether to earn Atu II: The Priestess.',
          hint: 'Gimel is the only vertical path piercing directly across the Abyss from Tiphareth (6) straight to Kether (1).'
        }
      ],
      requiredAspects: { silence: 3, fluid: 2 },
      chickenCost: 3,
      ritualName: 'Parting the Geometric Veil of Light',
      ritualPrompt:
        'Stand motionless before the Stele of Revealing until your reflection dissolves into pure silver blue.',
      riddleQuestion:
        'Priestess Brenda taps the obsidian plinth. "Check Thelemapedia under Liber 777: In what year was Crowley’s correspondence table Liber 777 first published privately (500 copies), and what numerical Hebrew dictionary later accompanied it in The Equinox Vol. I No. 8 (1912)?"',
      riddleChoices: [
        {
          label: 'Published in 1904 alongside Liber O',
          correct: false,
          response:
            'Brenda’s lunar veil flickers. "1904 was Liber AL in Cairo, and Liber O appeared in 1909! Check Liber 777 on Thelemapedia and try again."'
        },
        {
          label: 'Published in 1919 alongside The Blue Equinox',
          correct: false,
          response:
            '"The Blue Equinox came ten years after the first edition of 777! Check Liber 777 on Thelemapedia and try again."'
        },
        {
          label: 'Published in 1909, paired with Sepher Sephiroth (Liber D) in Equinox I:8',
          correct: true,
          response:
            'The crystalline walls of the ROM hum with an azure silver chord. Brenda parts the shimmering veil and hands Dillon Atu II: The Priestess.'
        }
      ],
      coalbucketHintId: 'cb_major_2'
    }
  },

  // =========================================================================
  // 21. ATU I — THE MAGUS (Path 12: Kether [1] -> Binah [3]) — THE CITADEL!
  // =========================================================================
  {
    id: 'major_1',
    kind: 'major',
    suit: 'major',
    number: 1,
    romanOrRank: 'I',
    title: 'The Magus',
    subtitle: 'The Magus of Power — Tahuti at the Summit of The Citadel',
    mainOrder: 21,
    hebrewLetter: 'ב (Beth)',
    pathNumber: 12,
    sephirothLink: [1, 3],
    astrology: 'Mercury',
    egyptianCorrespondence:
      'Tahuti (Thoth), the Lord of Speech, Writing, Wisdom, and Magick, balancing on tiptoe in the Caduceus juggling the four elemental weapons while his Cynocephalus ape mocks and twists every word into maya.',
    magnetismPrinciple:
      'The Supreme Logos of Hypnotic Suggestion (Alchemical Mercury): as Abbé Faria, Puysé-Gourd, and Lévi all discovered, the spoken Word creates the very trance we call reality—the Magus is both the supreme deceiver and the sole liberator.',
    crowleyQuote: {
      text: 'In the beginning doth the Magus speak Truth, and send forth Illusion and Falsehood to enslave the soul. Yet therein is the Mystery of Redemption.',
      author: 'Aleister Crowley',
      source: 'Liber B vel Magi (sub figurâ I), verse 1'
    },
    nietzscheQuote: {
      text: 'What then is truth? A movable host of metaphors, metonymies, and anthropomorphisms: in short, a sum of human relations which have been poetically and rhetorically intensified, transferred, and embellished.',
      author: 'Friedrich Knee-Ache',
      source: 'On Truth and Lies in a Nonmoral Sense (1873)'
    },
    personalInsight:
      'At the vertiginous glass Sanctum of The Citadel—hundreds of feet above the crimson grid of Toronno—Dillon meets Tahuti grinning behind a caduceus of lightning. Every rule of the sweatshop, every haunted street, every pompous wizard was a spell made of language. Once you see the trick, you become the author.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Word in the Citadel Sanctum',
      giverNpcId: 'npc_tahuti',
      locationId: 'citadel',
      locationType: 'building',
      x: -34,
      z: 84,
      summary:
        'Ascending the colossal obsidian needle of The Citadel, Dillon confronts Tahuti—Lord of Mercury, Beth, and Illusion—to claim Atu I: The Magus and awaken the Tree of Life in Queen’s Park.',
      steps: [
        {
          id: 'm1_s1',
          description: 'Enter The Citadel at (-34, 84) in the Harbourfront Black Quay and ascend to the Observation Sanctum.',
          hint: 'The Citadel pierces the midnight clouds south of Front Street, west of Union Crypt.'
        },
        {
          id: 'm1_s2',
          description: 'Master Fascination 3, Silence 3, Will 2, and bring 3 Unfeathered Chicken Pieces to amuse Tahuti’s Cynocephalus ape.',
          hint: 'You need high Fascination (3), Silence (3), and Will (2)—explore shrines, shops, and minor relics across Toronno.'
        },
        {
          id: 'm1_s3',
          description: 'Solve Tahuti’s paradox of the Magus, Mercury, and the Mocking Ape to claim Atu I and shake Toronno to its roots.',
          hint: 'Why is the Magus inevitably the creator of Illusion as well as Truth? Because any Word spoken into duality casts a shadow.'
        }
      ],
      requiredAspects: { fascination: 3, silence: 3, will: 2 },
      chickenCost: 3,
      ritualName: 'Juggling the Four Weapons of Beth',
      ritualPrompt:
        'Balance Wand, Cup, Sword, and Disk in one continuous arc of air—and laugh when the Ape steals your shadow.',
      riddleQuestion:
        'Tahuti spins a golden stylus between two fingers while the crimson city curves below the Citadel glass. "Beth (ב) means House, ruled by Mercury, the Logos that speaks worlds into being. Why does Crowley’s Book of Thoth declare that the Magus is eternally trailed by the Cynocephalus Ape of Thoth, distorting his sacred Word into falsehood?"',
      riddleChoices: [
        {
          label: 'Because the moment pure Truth is translated into language, speech, and dualistic form, it becomes metaphor and illusion, yet mastering that very illusion is the art of Magick.',
          correct: true,
          response:
            'The Citadel spire rings like a tuning fork struck by lightning. Across the midnight city to the north, Queen’s Park trembles as the Tree of Life prepares to bloom. Tahuti bows deeply and places Atu I: The Magus into Dillon’s hand.'
        },
        {
          label: 'Because Tahuti forgot to hire a competent proofreader before publishing Liber 777.',
          correct: false,
          response:
            'The Cynocephalus ape claps wildly, but Tahuti shakes his ibis-crowned head. "Look deeper into the paradox of Speech and Truth, Acolyte!"'
        },
        {
          label: 'Because Mercury is a slow Earth planet that hates communication and riddles.',
          correct: false,
          response:
            '"Mercury is quicksilver thought itself, alchemical Mercury uniting Sulfur and Salt! Try once more at the summit."'
        }
      ],
      coalbucketHintId: 'cb_major_1'
    }
  },

  // =========================================================================
  // 22. ATU 0 — THE FOOL (Path 11: Kether [1] -> Chokmah [2]) — QUEEN'S PARK!
  // =========================================================================
  {
    id: 'major_0',
    kind: 'major',
    suit: 'major',
    number: 0,
    romanOrRank: '0',
    title: 'The Fool',
    subtitle: 'The Spirit of Aether — 0 = 2 and the Burning of Old Toronno',
    mainOrder: 22,
    hebrewLetter: 'א (Aleph)',
    pathNumber: 11,
    sephirothLink: [1, 2],
    astrology: 'Air',
    egyptianCorrespondence:
      'Harpocrates (Hoor-pa-kraat, the Silent Babe in the Blue Egg of Spirit) and Amoun the Hidden Breath, crowned with the verdant horns of Dionysus-Zagreus, dancing effortlessly above Sebek the Crocodile.',
    magnetismPrinciple:
      'The Zero-Point of the Universal Fluid: beyond Mesmer-Eyes’s poles, beyond Puysé-Gourd’s trance, beyond du Pot-Kettle’s mirror—when +1 and -1 cancel into radiant Zero (0 = 2), every hypnotic spell dissolves and morning breaks over the city.',
    crowleyQuote: {
      text: 'None, breathed the light, faint & faery, of the stars, and two.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:28'
    },
    nietzscheQuote: {
      text: 'He who would learn to fly one day must first learn to stand and walk and run and climb and dance: one cannot fly into flying.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part III: "On the Spirit of Gravity"'
    },
    personalInsight:
      'At the Sephirotic Circle of Queen’s Park, where the luminous Tree of Life splits the crimson pavement, Dillon finally drops his sewing shears, his fear, and even his dignity. He started the night trying to become a grand wizard—and ends it realizing the highest crown is laughing like a sunlit fool as the old Toronno burns to dawn.',
    primaryAspect: 'silence',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Equation of Zero at Queen’s Park',
      giverNpcId: 'npc_kether_child',
      locationId: 'queens_park',
      locationType: 'district',
      x: -20,
      z: -34,
      summary:
        'At the center of the awakened Tree of Life in Queen’s Park, the Crowned Child waits at the final path—Aleph, Air, and the radiant Zero of Atu 0: The Fool—to ignite the dawn of daylight Toronno.',
      steps: [
        {
          id: 'm0_s1',
          description: 'Return to Queen’s Park — The Sephirotic Circle at (-20, -34) beneath the towering awakened Tree of Life.',
          hint: 'Walk north up University Avenue straight into the circular plaza of Queen’s Park.'
        },
        {
          id: 'm0_s2',
          description: 'Hold Silence 3, Fascination 3, Will 2, and bring 3 Unfeathered Chicken Pieces for one last absurd offering to the Abyss.',
          hint: 'Your combined mastery from The Citadel carries you directly into the final ritual of Aleph.'
        },
        {
          id: 'm0_s3',
          description: 'Speak the ultimate Qabalistic formula of The Fool (0 = 2) to claim Atu 0 and kindle the sunrise.',
          hint: 'In Crowley’s cosmology, Zero (Ain Soph / Nuit & Hadit) divides into two equal and opposite halves (+1 and -1) without ever losing its perfection.'
        }
      ],
      requiredAspects: { silence: 3, fascination: 3, will: 2 },
      chickenCost: 3,
      ritualName: 'The Leap into Radiant Zero',
      ritualPrompt:
        'Step lightly off the edge of the crimson night, drop every solemn mask, and breathe the clean Air of Aleph.',
      riddleQuestion:
        'The Crowned Child stands amidst golden roots bursting through the red pavement of Queen’s Park. "You climbed from XXI The Universe all the way to Path 11, Aleph (א), Air, Kether to Chokmah. What is the supreme Qabalistic equation of Atu 0: The Fool, by which Nothingness births the entire living universe?"',
      riddleChoices: [
        {
          label: '0 = 2: Nothingness dividing into equal and opposite polarities (+1 and -1, Nuit and Hadit) for the sheer joy of union, so the whole cosmos sums back to pure, fearless Zero.',
          correct: true,
          response:
            'The sky above Queen’s Park cracks into blinding morning gold! The crimson puddles evaporate into steam, the Spadina looms fall silent forever, and Atu 0: The Fool floats gently into Dillon’s open hands.'
        },
        {
          label: '0 = 0, meaning nothing ever changes, and Dillon must report back to the sweatshop at 6:00 a.m.',
          correct: false,
          response:
            'The Child laughs so brightly the red mist recoils. "If zero stayed asleep, there would be no stars, no coffee, and no Toronno! Look again at Liber AL I:28."'
        },
        {
          label: '0 = 99, the exact number of chicken pieces required to bribe Foreman Malachi.',
          correct: false,
          response:
            '"Deliciously absurd, Acolyte, almost Fool-worthy! Yet seek the true equation of Nuit and Hadit: None, and Two."'
        }
      ],
      coalbucketHintId: 'cb_major_0'
    }
  }
];
