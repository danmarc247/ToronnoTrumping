import type { TarotCard } from '../types/game';

export const MINOR_ARCANA: TarotCard[] = [
  // =========================================================================
  // SUIT OF WANDS — FIRE / ATZILUTH (Sephiroth 10 -> 1, then Four Worlds)
  // =========================================================================
  {
    id: 'wands_10',
    kind: 'minor',
    suit: 'wands',
    number: 10,
    romanOrRank: 'X',
    title: 'Ten of Wands',
    subtitle: 'Oppression',
    sephirah: 10,
    world: 'atziluth',
    astrology: 'Saturn in Sagittarius (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Set binding the solar flame under heavy desert stone in Malkuth',
    magnetismPrinciple: 'Congested Mesmeric Fluid: force severed from spiritual circulation clots into nervous fatigue',
    crowleyQuote: {
      text: 'Here is Fire in its most destructive aspect; the Will has not understood anything beyond its dull lust of result.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ten of Wands)'
    },
    nietzscheQuote: {
      text: 'What is heaviest, O heroes? Thus asks the weight-bearing spirit, that I may kneel down like a camel and want to be well loaded.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On the Three Metamorphoses'
    },
    personalInsight:
      'Eight crossed Dorje-bars prisoned behind two gigantic clubs—basically my Friday shift at the Spadina Wizard-Overgarment Sweatshop when someone orders hooded cloaks in bulk.',
    primaryAspect: 'will',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Ten-Bolt Overtime Curse',
      giverNpcId: 'npc_foreman',
      locationId: 'sweatshop',
      locationType: 'building',
      x: -66,
      z: 42,
      summary:
        'The Sweatshop Foreman has stacked ten iron-stitched bolts of wool over Dillon’s cutting table, turning pure creative Fire into backbreaking bureaucratic oppression.',
      steps: [
        {
          id: 'wands_10_s1',
          description: 'Report to the Foreman inside the Spadina Wizard-Overgarment Sweatshop.',
          hint: 'Walk through the east door on Spadina Avenue before the sewing machines unionize.'
        },
        {
          id: 'wands_10_s2',
          description: 'Vent the Saturnian backlog from the ten crossed loom-rods without snapping your spine.',
          hint: 'Bring Will and Prima Materia—and answer why blind force suffocates itself.'
        }
      ],
      requiredAspects: { will: 1, matter: 1 },
      chickenCost: 0,
      ritualName: 'Release of the Ten Crossed Bars',
      ritualPrompt: 'Unbuckle the twin Dorje clamps and let the trapped fire breathe above the Spadina looms.',
      riddleQuestion:
        'Foreman Malachi taps his yardstick. "Thelemapedia check before your break: In what year did Crowley issue the one-page Thelemic charter of rights Liber OZ (sub figura LXXVII), and what does the Hebrew word OZ (עז) mean?"',
      riddleChoices: [
        {
          label: '1941, and OZ (77) means "Strength" or "Goat"',
          correct: true,
          response:
            'Exact. The twin clubs drop to the floor with a wet thud, and the Foreman grants you a four-minute break.'
        },
        {
          label: '1904, and OZ (77) means "Silence" or "Veil"',
          correct: false,
          response:
            'The Foreman glares over his ledger. "Not 1904, Dillon! Check Thelemapedia and try again."'
        },
        {
          label: '1925, and OZ (77) means "Crown" or "Wheel"',
          correct: false,
          response:
            'A sewing machine hisses in disapproval. "Check Liber OZ on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_10'
    }
  },
  {
    id: 'wands_9',
    kind: 'minor',
    suit: 'wands',
    number: 9,
    romanOrRank: 'IX',
    title: 'Nine of Wands',
    subtitle: 'Strength',
    sephirah: 9,
    world: 'atziluth',
    astrology: 'Moon in Sagittarius (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Khonsu bearing the crescent bow alongside the solar arrow of Horus',
    magnetismPrinciple: 'Puysé-Gourd’s Somnambulistic Rapport: conscious Will backed effortlessly by the lunar unconscious',
    crowleyQuote: {
      text: 'Change is stability; stability is change. The master arrow is headed by the Sun and Moon united.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Nine of Wands)'
    },
    nietzscheQuote: {
      text: 'Out of life’s school of war: what does not kill me makes me stronger.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §8'
    },
    personalInsight:
      'Eight crescent-tipped arrows guarding one solar-lunar shaft—the exact posture required to wait for a GO train in an ankle-deep crimson crypt without losing your mind.',
    primaryAspect: 'will',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'The Midnight Arrow of Track Nine',
      giverNpcId: 'npc_hanged_porter',
      locationId: 'union_crypt',
      locationType: 'building',
      x: 8,
      z: 84,
      summary:
        'Inside Union Crypt, the Hanged Porter guards nine glowing signal-arrows whose lunar steadiness keeps the submerged concourse from collapsing.',
      steps: [
        {
          id: 'wands_9_s1',
          description: 'Descend into Union Crypt and speak with the inverted Porter.',
          hint: 'Enter the north doors on Front Street near Bay.'
        },
        {
          id: 'wands_9_s2',
          description: 'Align the lunar unconscious with the solar arrow to stabilize the platform.',
          hint: 'Bring Will and Magnetic Fluid to steady the nine arrows.'
        }
      ],
      requiredAspects: { will: 1, fluid: 1 },
      chickenCost: 0,
      ritualName: 'Alignment of Sun and Moon in Yesod',
      ritualPrompt: 'Steady the central shaft until the eight background arrows stop trembling in the red mist.',
      riddleQuestion:
        'The Hanged Porter swings gently upside-down. "Thelemapedia check on The Book of the Law: How many total verses appear across the three chapters of Liber AL vel Legis (66 in Chapter I, 79 in Chapter II, and 75 in Chapter III)?"',
      riddleChoices: [
        {
          label: '156 verses',
          correct: false,
          response:
            'The Porter shakes his head upside-down. "156 is Babalon! Add 66 + 79 + 75 and try again."'
        },
        {
          label: '220 verses',
          correct: true,
          response:
            'The inverted lanterns flare silver-gold. "Exact arithmetic, 22 Paths times 10 Sephiroth," the Porter murmurs.'
        },
        {
          label: '333 verses',
          correct: false,
          response:
            '"333 is Choronzon and The Book of Lies! Check The Book of the Law on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_9'
    }
  },
  {
    id: 'wands_8',
    kind: 'minor',
    suit: 'wands',
    number: 8,
    romanOrRank: 'VIII',
    title: 'Eight of Wands',
    subtitle: 'Swiftness',
    sephirah: 8,
    world: 'atziluth',
    astrology: 'Mercury in Sagittarius (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Tahuti’s electric speech flashing across the sky-bow of Neith',
    magnetismPrinciple: 'Instantaneous Telepathic Transmission: Mesmeric signal travelling faster than conscious doubt',
    crowleyQuote: {
      text: 'Here the energy is of high velocity; it is speech, light, electricity—Fire translated into pure radiant vibration.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Eight of Wands)'
    },
    nietzscheQuote: {
      text: 'Thoughts that come on doves’ feet guide the world.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: The Stillest Hour'
    },
    personalInsight:
      'Eight lightning-bolts leaping through a rainbow above the Lower Don viaduct—faster than a Queen streetcar realizing you are sprinting toward its doors.',
    primaryAspect: 'will',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'Lightning Across the Viaduct',
      giverNpcId: 'npc_charioteer',
      locationId: 'lower_don',
      locationType: 'district',
      x: 84,
      z: -58,
      summary:
        'The Charioteer is trying to catch eight Mercurial light-bolts arcing over the Lower Don before they fry the pigeons’ metaphysics.',
      steps: [
        {
          id: 'wands_8_s1',
          description: 'Find the Charioteer patrolling the northern Lower Don viaduct.',
          hint: 'Head east past Jarvis toward the crimson canal bends.'
        },
        {
          id: 'wands_8_s2',
          description: 'Channel Mercury in Sagittarius to focus the eight electric rays into one clean message.',
          hint: 'Combine Will and Fascination without blinking.'
        }
      ],
      requiredAspects: { will: 1, fascination: 1 },
      chickenCost: 0,
      ritualName: 'Prism of the Eight Light-Bolts',
      ritualPrompt: 'Catch the Mercurial flash before your sceptical brain finishes clearing its throat.',
      riddleQuestion:
        'The Charioteer steadies his spinning amethyst Sangraal without touching a single rein. "Thelemapedia check under Enochian: Which two Elizabethan occultists originally recorded the 30 Aethyrs and Enochian Watchtowers in the 1580s that Crowley later scryed for Liber 418?"',
      riddleChoices: [
        {
          label: 'Heinrich Cornelius Agrippa and Paracelsus',
          correct: false,
          response:
            'The Charioteer shakes his head. "Continental Renaissance authors, not the Elizabethan Enochian scryers! Check Enochian on Thelemapedia and try again."'
        },
        {
          label: 'Eliphas Levi and Alphonse Louis Constant',
          correct: false,
          response:
            '"Those are two names for the same nineteenth-century French mage! Check Enochian on Thelemapedia and try again."'
        },
        {
          label: 'Dr. John Dee and Edward Kelley',
          correct: true,
          response:
            'A spectral rainbow snaps across the Don mist, imprinting the Eight of Wands right into your wet sleeve.'
        }
      ],
      coalbucketHintId: 'cb_wands_8'
    }
  },
  {
    id: 'wands_7',
    kind: 'minor',
    suit: 'wands',
    number: 7,
    romanOrRank: 'VII',
    title: 'Seven of Wands',
    subtitle: 'Valour',
    sephirah: 7,
    world: 'atziluth',
    astrology: 'Mars in Leo (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Sekhmet and Horus-Behdety holding the breach with a crude desert club',
    magnetismPrinciple: 'Counter-Fascination: one stubborn unhypnotized Will holding off six uniform suggestions',
    crowleyQuote: {
      text: 'The army has been thrown into disorder; if victory is to be won, it will be by dint of individual valour—a soldiers’ battle.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Seven of Wands)'
    },
    nietzscheQuote: {
      text: 'Courage is the best slayer: courage also slays pity. Pity, however, is the deepest abyss.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part III: On the Vision and the Riddle'
    },
    personalInsight:
      'Six neat ceremonial wands attacking one gnarled stick—like bringing an unfeathered drumstick to a formal Bay Street occult duel and winning out of sheer stubbornness.',
    primaryAspect: 'will',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Lone Club on Davenport Ridge',
      giverNpcId: 'npc_tzaddi',
      locationId: 'casa_loma',
      locationType: 'building',
      x: -66,
      z: -102,
      summary:
        'At Casa Loma Obsidian Bastion, Lord Tzaddi tests whether Dillon’s rough sweatshop club can withstand six pristine ceremonial wands.',
      steps: [
        {
          id: 'wands_7_s1',
          description: 'Climb Davenport Ridge and enter Casa Loma Obsidian Bastion.',
          hint: 'Walk north up Spadina until the crenellated towers loom overhead.'
        },
        {
          id: 'wands_7_s2',
          description: 'Hold the breach in Netzach’s unruly melee using raw individual courage.',
          hint: 'Bring strong Will and stand your ground.'
        }
      ],
      requiredAspects: { will: 2 },
      chickenCost: 1,
      ritualName: 'Stand of the Rough Club',
      ritualPrompt: 'Plant both red-soaked boots and refuse to yield an inch to six polished adversaries.',
      riddleQuestion:
        'Why is the central weapon of the Seven of Wands an unpolished wooden club opposing six balanced wands?',
      riddleChoices: [
        {
          label: 'Because Netzach weakens formal order: victory here depends on gritty personal valour rather than tidy hierarchy.',
          correct: true,
          response:
            'Lord Tzaddi salutes with a spark of Aries fire. "Messy, defiant, unbeatable. Take the card."'
        },
        {
          label: 'Because Lady Frieda Harris ran out of straight rulers while painting.',
          correct: false,
          response:
            'Tzaddi frowns. "Never slander Frieda Harris’s projective geometry in my fortress."'
        },
        {
          label: 'Because Mars in Leo forbids anyone from fighting back.',
          correct: false,
          response:
            'Mars in Leo is practically allergic to surrender. Try again!'
        }
      ],
      coalbucketHintId: 'cb_wands_7'
    }
  },
  {
    id: 'wands_6',
    kind: 'minor',
    suit: 'wands',
    number: 6,
    romanOrRank: 'VI',
    title: 'Six of Wands',
    subtitle: 'Victory',
    sephirah: 6,
    world: 'atziluth',
    astrology: 'Jupiter in Leo (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Ra-Hoor-Khuit crowned in solar splendour upon the lion-throne of Tiphareth',
    magnetismPrinciple: 'Radiant Solar Rapport: effortless magnetic authority born of equilibrium, not coercion',
    crowleyQuote: {
      text: 'Jupiter in Leo in Tiphareth: energy in balanced manifestation, the royal son of the Sun triumphant without effort.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Six of Wands)'
    },
    nietzscheQuote: {
      text: 'The secret for harvesting from existence the greatest fruitfulness and the greatest enjoyment is: to live dangerously!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §283'
    },
    personalInsight:
      'Six lotus-and-phoenix wands blazing in symmetrical harmony—finally a card that feels less like an eviction notice and more like a brass band.',
    primaryAspect: 'will',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Triumph of the Nine-Tongued Flame',
      giverNpcId: 'npc_charioteer',
      locationId: 'lower_don',
      locationType: 'district',
      x: 84,
      z: -58,
      summary:
        'The Charioteer invites Dillon to kindle nine steady flames where six wands intersect—transforming chaotic hustle into Tipharethic victory.',
      steps: [
        {
          id: 'wands_6_s1',
          description: 'Meet the Charioteer beside the Lower Don bridge.',
          hint: 'Look for the armoured silhouette gleaming above the dark canal.'
        },
        {
          id: 'wands_6_s2',
          description: 'Balance Jupiter’s generosity with Leo’s solar flame in Tiphareth.',
          hint: 'Will joined with Silence yields effortless victory.'
        }
      ],
      requiredAspects: { will: 2, silence: 1 },
      chickenCost: 0,
      ritualName: 'Crowning of the Six Balanced Wands',
      ritualPrompt: 'Ignite the nine lamp-flames without boasting; let the Sun speak for itself.',
      riddleQuestion:
        'The Charioteer pauses his bronze lance. "Thoth Tarot check: Starting with Mars in the 1st decan of Aries (Two of Wands), in what traditional planetary sequence do the seven classical planets cycle through the 36 pip cards?"',
      riddleChoices: [
        {
          label: 'Chaldean descending order (Mars, Sun, Venus, Mercury, Moon, Saturn, Jupiter), starting at Mars in Aries',
          correct: true,
          response:
            'Nine golden tongues of flame blossom above the crimson water. The Charioteer salutes and hands over the Six of Wands.'
        },
        {
          label: 'Weekday order (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn)',
          correct: false,
          response:
            'The Charioteer rattles his lance. "Not weekday order! Check the Chaldean decan cycle and try again."'
        },
        {
          label: 'Alphabetical order (Jupiter, Mars, Mercury, Moon, Saturn, Sun, Venus)',
          correct: false,
          response:
            '"Qabalists do not sort planets by English spelling, Dillon! Try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_6'
    }
  },
  {
    id: 'wands_5',
    kind: 'minor',
    suit: 'wands',
    number: 5,
    romanOrRank: 'V',
    title: 'Five of Wands',
    subtitle: 'Strife',
    sephirah: 5,
    world: 'atziluth',
    astrology: 'Saturn in Leo (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Geburah’s war-club of Horus clashing against the heavy shield of Sebek',
    magnetismPrinciple: 'Bipolar Friction: opposing mesmeric currents sparking volcanic heat until clarified by Will',
    crowleyQuote: {
      text: 'Geburah is fiery; Saturn in Leo resists the solar flame, producing volcanic turbulence and fierce creative conflict.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Five of Wands)'
    },
    nietzscheQuote: {
      text: 'You should seek your enemy, you should wage your war—for your thoughts! And if your thought be vanquished, then your honesty should still find cause for triumph in that!',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On War and Warriors'
    },
    personalInsight:
      'The chief wand of the Adept flanked by twin Phoenix and Lotus staves—basically five occultists arguing loudly over loudspeaker feedback at Yonge-Dundas.',
    primaryAspect: 'will',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Yonge-Dundas Volcanic Debate',
      giverNpcId: 'npc_barnaby',
      locationId: 'yonge_dundas',
      locationType: 'district',
      x: 44,
      z: -8,
      summary:
        'Barnaby’s crossroads pulpit has erupted into a five-way magical shouting match between Saturnian traditionalists and Leonine hotheads.',
      steps: [
        {
          id: 'wands_5_s1',
          description: 'Walk into the neon mist of Yonge-Dundas Pan-Crossroads and hail Barnaby.',
          hint: 'Head east along Dundas Street to Yonge.'
        },
        {
          id: 'wands_5_s2',
          description: 'Step into the friction of Geburah without fleeing the sparks.',
          hint: 'Bring Will and a sharp Fascination for paradox.'
        }
      ],
      requiredAspects: { will: 1, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Tempering the Five Crossed Staves',
      ritualPrompt: 'Let the Saturnian hammer strike the Leonine anvil until only true metal remains.',
      riddleQuestion:
        'Barnaby raises his bullhorn. "Thelemapedia check on The Book of the Law: After Crowley rediscovered the Cairo manuscript at Boleskine House, in which two publications was Liber AL vel Legis first printed in 1909 and 1912?"',
      riddleChoices: [
        {
          label: 'Konx Om Pax (1907) and The Book of Lies (1913)',
          correct: false,
          response:
            'Barnaby shakes his megaphone. "Neither of those! Check The Book of the Law on Thelemapedia and try again."'
        },
        {
          label: 'The three-volume collection ΘΕΛΗΜΑ (1909) and The Equinox Vol. I No. 7 (1912)',
          correct: true,
          response:
            'Barnaby bangs his megaphone approvingly. "Hear that, Toronno?! Accurate bibliography!"'
        },
        {
          label: 'The Blue Equinox (1919) and Magick in Theory and Practice (1929)',
          correct: false,
          response:
            '"Both came years later! Check 1909 and 1912 on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_5'
    }
  },
  {
    id: 'wands_4',
    kind: 'minor',
    suit: 'wands',
    number: 4,
    romanOrRank: 'IV',
    title: 'Four of Wands',
    subtitle: 'Completion',
    sephirah: 4,
    world: 'atziluth',
    astrology: 'Venus in Aries (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Amoun-Ra enthroned within the four-pillared sanctuary of Chesed',
    magnetismPrinciple: 'Stabilized Harmonic Circuit: four balanced poles enclosing a peaceful mesmeric field',
    crowleyQuote: {
      text: 'Venus in Aries in Chesed: the original Will of the Two has been transmitted through Three and is now built up into a solid system—order, law, government.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Four of Wands)'
    },
    nietzscheQuote: {
      text: 'One thing is needful.— To "give style" to one’s character—a great and rare art!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §290'
    },
    personalInsight:
      'Four ram-headed and dove-tipped wands locking a fiery wheel—rare proof that even in Toronno, a project can occasionally finish before the heat death of the universe.',
    primaryAspect: 'will',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Four-Cornered Nave Lock',
      giverNpcId: 'npc_friar_vau',
      locationId: 'st_james_nave',
      locationType: 'building',
      x: 62,
      z: 40,
      summary:
        'Friar Vau needs four ceremonial staves squared inside St. James Secret Nave so the pipe-organ stops vibrating in unfinished sevenths.',
      steps: [
        {
          id: 'wands_4_s1',
          description: 'Enter St. James Secret Nave near King and Church.',
          hint: 'Step through the south portal beneath the black spire.'
        },
        {
          id: 'wands_4_s2',
          description: 'Square the circle of Chesed by balancing Aries fire with Venusian tact.',
          hint: 'Bring Will and Prima Materia to anchor the four wands.'
        }
      ],
      requiredAspects: { will: 1, matter: 1 },
      chickenCost: 0,
      ritualName: 'Sealing the Four-Spoked Wheel',
      ritualPrompt: 'Set the ram-headed ends inward and the doves outward until the cathedral chord resolves.',
      riddleQuestion:
        'Friar Vau rests his hands on the organ bench. "Check Thelemapedia under The Book of Lies: What is the Liber number of The Book of Lies (1913), and how many chapters does it actually contain?"',
      riddleChoices: [
        {
          label: 'Liber 777, containing 77 numbered chapters',
          correct: false,
          response:
            'Friar Vau coughs softly. "777 is the correspondence table, not The Book of Lies! Check Thelemapedia and try again."'
        },
        {
          label: 'Liber 418, containing 30 numbered chapters',
          correct: false,
          response:
            '"Liber 418 is The Vision and the Voice of the 30 Aethyrs! Check The Book of Lies on Thelemapedia and try again."'
        },
        {
          label: 'Liber CCCXXXIII (333), containing 91 numbered chapters plus Chapter 0 (92 total)',
          correct: true,
          response:
            'The pipe-organ resolves into a warm golden fifth. Friar Vau bows and hands over the Four of Wands.'
        }
      ],
      coalbucketHintId: 'cb_wands_4'
    }
  },
  {
    id: 'wands_3',
    kind: 'minor',
    suit: 'wands',
    number: 3,
    romanOrRank: 'III',
    title: 'Three of Wands',
    subtitle: 'Virtue',
    sephirah: 3,
    world: 'atziluth',
    astrology: 'Sun in Aries (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Isis-Binah conceiving the exalted spring Sun of Khephra',
    magnetismPrinciple: 'Established Radiance: Baron du Pot-Kettle’s steady solar efflux warming the room without strain',
    crowleyQuote: {
      text: 'The Sun is exalted in Aries; the Will has been understood by the Mother (Binah) and now blooms as established strength and spring.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Three of Wands)'
    },
    nietzscheQuote: {
      text: 'When power becomes gracious and descends into the visible—such descent I call beauty.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On Those Who Are Sublime'
    },
    personalInsight:
      'Three lotus-tipped wands blooming in steady flame—the exact feeling of stepping near the Distillery kilns after four hours wading through cold red slush.',
    primaryAspect: 'will',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Exalted Kiln of Spring',
      giverNpcId: 'npc_ignis',
      locationId: 'distillery_crucible',
      locationType: 'building',
      x: 94,
      z: 60,
      summary:
        'Ignis the Tax-Exempt Dragon is coaxing three lotus-flames to stay exalted inside the Distillery Crucible without scorching his tax receipts.',
      steps: [
        {
          id: 'wands_3_s1',
          description: 'Visit Ignis inside the Distillery Alchemical Crucible.',
          hint: 'Follow King Street all the way east into the Distillery Ward.'
        },
        {
          id: 'wands_3_s2',
          description: 'Stabilize the exalted Sun in Aries within the dark womb of Binah.',
          hint: 'Bring Will and Silence so the lotus buds open cleanly.'
        }
      ],
      requiredAspects: { will: 2, silence: 1 },
      chickenCost: 0,
      ritualName: 'Blooming of the Three Lotus Staves',
      ritualPrompt: 'Feed the crucible steady breath rather than anxious panic; watch the three wands burst into lotus fire.',
      riddleQuestion:
        'Ignis stirs the copper alembic. "Thelemapedia check on Liber 418: Which two outermost Enochian Aethyrs did Crowley scry in Mexico in 1900 before resuming the full sequence from 28 BAG to 1 LIL in Algeria in 1909?"',
      riddleChoices: [
        {
          label: '30 TEX and 29 RII',
          correct: true,
          response:
            'Ignis exhales a polite golden ring of smoke. "Exact Aethyr sequence! Even the CRA respects accurate Enochian scholarship."'
        },
        {
          label: '10 ZAX and 1 LIL',
          correct: false,
          response:
            'Ignis snorts sparks across the brick floor. "Those were scryed in Algeria in December 1909! Check Enochian on Thelemapedia and try again."'
        },
        {
          label: '19 POP and 9 ZIP',
          correct: false,
          response:
            '"Both belong to the 1909 Algerian working! Look back to the first two Aethyrs from 1900 and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_3'
    }
  },
  {
    id: 'wands_2',
    kind: 'minor',
    suit: 'wands',
    number: 2,
    romanOrRank: 'II',
    title: 'Two of Wands',
    subtitle: 'Dominion',
    sephirah: 2,
    world: 'atziluth',
    astrology: 'Mars in Aries (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Amoun-Tahuti releasing the twin thunderbolts of Horus from Chokmah',
    magnetismPrinciple: 'Positive Polarity Ignition: the first decisive projection of the Magnetizer’s Will',
    crowleyQuote: {
      text: 'This card represents the Will in its most exalted form—Mars in his own sign of Aries, in Chokmah, the seat of pure dynamic energy.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Two of Wands)'
    },
    nietzscheQuote: {
      text: 'Where I found the living, there I found will to power; and even in the will of those who serve I found the will to be master.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On Self-Overcoming'
    },
    personalInsight:
      'Two crossed Tibetan Dorjes radiating six flames—the exact cosmic blueprint of deciding you are finally quitting the 12-hour wizard-overgarment shift for good.',
    primaryAspect: 'will',
    quest: {
      questTitle: 'Twin Dorjes of the Ridge',
      giverNpcId: 'npc_tzaddi',
      locationId: 'casa_loma',
      locationType: 'building',
      x: -66,
      z: -102,
      summary:
        'Lord Tzaddi challenges Dillon to cross two crackling Dorje-thunderbolts inside Casa Loma without flinching from Mars in Aries.',
      steps: [
        {
          id: 'wands_2_s1',
          description: 'Ascend to Casa Loma Obsidian Bastion and confront Lord Tzaddi.',
          hint: 'Head to the far northwest ridge above Davenport.'
        },
        {
          id: 'wands_2_s2',
          description: 'Assert clean, unapologetic Chokmah Will without collapsing into petty tyranny.',
          hint: 'Pure Will is the key to Dominion.'
        }
      ],
      requiredAspects: { will: 2 },
      chickenCost: 1,
      ritualName: 'Crossing of the Twin Dorjes',
      ritualPrompt: 'Strike the two thunderbolt-wands together once—decisively, with zero apology.',
      riddleQuestion:
        'Lord Tzaddi taps his iron gauntlet. "Crowley lore check (consult Thelemapedia if needed): Which early disciple proposed the Hebrew key AL = 31 (matching LA = Not = 31) in 1918 to unlock the cipher grid of Liber AL II:76?"',
      riddleChoices: [
        {
          label: 'Allan Bennett (Frater Iehi Aour)',
          correct: false,
          response:
            'Tzaddi shakes his gauntleted hand. "Bennett co-compiled Sepher Sephiroth, not Key 31! Check The Book of the Law and try again."'
        },
        {
          label: 'Charles Stansfeld Jones (Frater Achad)',
          correct: true,
          response:
            'Six sharp flames crackle from the crossed Dorjes. Lord Tzaddi nods: "AL equals 31. Take the Two of Wands."'
        },
        {
          label: 'Israel Regardie',
          correct: false,
          response:
            '"Regardie served as Crowley’s secretary later in the 1920s and 1930s! Look to 1918 and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_2'
    }
  },
  {
    id: 'wands_1',
    kind: 'minor',
    suit: 'wands',
    number: 1,
    romanOrRank: 'Ace',
    title: 'Ace of Wands',
    subtitle: 'Root of the Powers of Fire',
    sephirah: 1,
    world: 'atziluth',
    astrology: 'Root of Fire (Kether of Atziluth)',
    egyptianCorrespondence: 'The Solar-Phallic Torch of Ptah-Hadit igniting the ten tongues of Yod',
    magnetismPrinciple: 'The Primal Spark of Animal Magnetism: undivided radiant Will before polarization',
    crowleyQuote: {
      text: 'This card represents the essence of the element of Fire in its inception. It is a solar-phallic outburst of flame from which spring lightnings in every direction.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ace of Wands)'
    },
    nietzscheQuote: {
      text: 'Yes! I know from whence I came! Insatiable as a flame, I burn and consume myself. Light grows all that I grasp, ashes all that I leave: flame I am assuredly.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science, Prelude in German Rhymes §62 (Ecce Homo)'
    },
    personalInsight:
      'A club of ten Yod-flames arranged like the Tree of Life—the primordial spark that makes me believe Toronno really can burn away its own night.',
    primaryAspect: 'will',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Ten-Yod Primordial Torch',
      giverNpcId: 'npc_ignis',
      locationId: 'distillery_crucible',
      locationType: 'building',
      x: 94,
      z: 60,
      summary:
        'At the heart of the Distillery Crucible, Ignis guards the raw Root of Fire—ten leaping Yod-flames awaiting a bearer with enough nerve to hold Kether.',
      steps: [
        {
          id: 'wands_1_s1',
          description: 'Approach the central hearth of the Distillery Alchemical Crucible.',
          hint: 'Ignis sits among the copper alembics at the east end of Toronno.'
        },
        {
          id: 'wands_1_s2',
          description: 'Receive the undivided spark of Atziluth without trying to pocket it as mere ego.',
          hint: 'Bring high Will and Silence to hold the Ace of Wands.'
        }
      ],
      requiredAspects: { will: 2, silence: 1 },
      chickenCost: 1,
      ritualName: 'Ignition of the Ten Yods',
      ritualPrompt: 'Step close to the furnace mouth and let the ten tongues of Fire mirror the Tree of Life.',
      riddleQuestion:
        'What are the ten fiery tongues springing from the torch of the Thoth Ace of Wands?',
      riddleChoices: [
        {
          label: 'Ten Hebrew Yods arranged in the pattern of the Tree of Life, signifying Fire’s primordial seed descending from Kether.',
          correct: true,
          response:
            'The crucible roars in pure gold. Ignis bows his horned snout: "Take the Root of Fire, weaver. Burn wisely."'
        },
        {
          label: 'Ten flaming chicken wings celebrating a Distillery happy hour.',
          correct: false,
          response:
            'Ignis blinks. "Flattering, Dillon, and delicious, yet entirely un-Qabalistic."'
        },
        {
          label: 'Ten drops of lukewarm Lake Aleister water.',
          correct: false,
          response:
            'Not a chance: this is the Root of the Powers of Fire!'
        }
      ],
      coalbucketHintId: 'cb_wands_1'
    }
  },
  {
    id: 'wands_knight',
    kind: 'minor',
    suit: 'wands',
    number: 11,
    romanOrRank: 'Knight',
    title: 'Knight of Wands',
    subtitle: 'Fire of Fire',
    sephirah: 2,
    world: 'atziluth',
    astrology: '21° Scorpio to 20° Sagittarius (Fire of Fire)',
    egyptianCorrespondence: 'Ra-Hoor-Khuit riding the black stallion of lightning with a blazing torch',
    magnetismPrinciple: 'Sudden Mesmeric Crisis: violent, blinding discharge of positive magnetic fire',
    crowleyQuote: {
      text: 'He represents the fiery part of Fire: swift, strong, impetuous, generous, yet prone to act without forethought like a flash of lightning.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Knight of Wands)'
    },
    nietzscheQuote: {
      text: 'Behold, I teach you the Overman: he is this lightning, he is this frenzy!',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §3'
    },
    personalInsight:
      'Black armour, rearing horse, leaping flames, zero brakes—basically anyone on a fixed-gear bike bombing down Spadina in the rain, except with a winged steed.',
    primaryAspect: 'will',
    quest: {
      questTitle: 'Rider of the Black Lightning',
      giverNpcId: 'npc_ignis',
      locationId: 'distillery_crucible',
      locationType: 'building',
      x: 94,
      z: 60,
      summary:
        'Ignis has trapped a streak of Fire-of-Fire inside an iron alembic; it keeps kicking the walls like a black horse made of sparks.',
      steps: [
        {
          id: 'wands_knight_s1',
          description: 'Confer with Ignis inside the Distillery Alchemical Crucible.',
          hint: 'Follow the smell of ozone and scorched tax forms.'
        },
        {
          id: 'wands_knight_s2',
          description: 'Ride the Knight’s impulsive lightning without trying to leash it with cowardice.',
          hint: 'Pure Will—three parts nerve, zero parts hesitation.'
        }
      ],
      requiredAspects: { will: 3 },
      chickenCost: 1,
      ritualName: 'Mounting the Lightning Steed',
      ritualPrompt: 'Unlatch the alembic and grasp the blazing torch before the flash vanishes.',
      riddleQuestion:
        'Ignis lowers his brass tongs. "Thoth Tarot check (consult Thelemapedia if needed): Crowley abolished traditional Kings and Pages for what four court ranks mapped to Tetragrammaton (Yod, Heh, Vau, Heh-final)?"',
      riddleChoices: [
        {
          label: 'Emperor, Empress, Hierophant, and Hermit',
          correct: false,
          response:
            'Ignis laughs smoke out both nostrils. "Those are Major Arcana, not the minor court ranks! Check Thoth Tarot on Thelemapedia and try again."'
        },
        {
          label: 'Baron, Viscount, Earl, and Duke',
          correct: false,
          response:
            '"British peerage titles do not map to Tetragrammaton, Dillon! Check Thoth Tarot on Thelemapedia and try again."'
        },
        {
          label: 'Knight (Yod), Queen (Heh), Prince (Vau), and Princess (Heh-final)',
          correct: true,
          response:
            'A miniature black stallion of sparks leaps straight into your palm, settling into the Knight of Wands.'
        }
      ],
      coalbucketHintId: 'cb_wands_knight'
    }
  },
  {
    id: 'wands_queen',
    kind: 'minor',
    suit: 'wands',
    number: 12,
    romanOrRank: 'Queen',
    title: 'Queen of Wands',
    subtitle: 'Water of Fire',
    sephirah: 3,
    world: 'briah',
    astrology: '21° Pisces to 20° Aries (Water of Fire)',
    egyptianCorrespondence: 'Babalon-Sekhmet enthroned upon flame with her hand resting on a leopard’s head',
    magnetismPrinciple: 'Fluidic Seduction of Will: Water’s adaptability guiding Fire’s relentless magnetism',
    crowleyQuote: {
      text: 'She represents the watery part of Fire, its fluidity and colour. Her crown is topped by the winged globe and rayed with flame; beside her sits a leopard.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Queen of Wands)'
    },
    nietzscheQuote: {
      text: 'There is always some madness in love. But there is also always some reason in madness.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On Reading and Writing'
    },
    personalInsight:
      'Enthroned in roaring flame while casually petting a leopard—she makes everyone in the Queen West Velvet Salon look underdressed.',
    primaryAspect: 'will',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'The Leopard’s Velvet Collar',
      giverNpcId: 'npc_babalon',
      locationId: 'velvet_salon',
      locationType: 'building',
      x: -74,
      z: 16,
      summary:
        'Lady Babalon’s astral leopard refuses to purr in the Velvet Salon until Dillon balances fiery sovereignty with watery poise.',
      steps: [
        {
          id: 'wands_queen_s1',
          description: 'Enter the Queen West Velvet Salon and greet Lady Babalon.',
          hint: 'Look for the crimson curtains west of Spadina on Queen Street.'
        },
        {
          id: 'wands_queen_s2',
          description: 'Offer calm, unafraid devotion to the Water of Fire.',
          hint: 'Bring Will and Magnetic Fluid—and do not flinch from the leopard.'
        }
      ],
      requiredAspects: { will: 2, fluid: 1 },
      chickenCost: 1,
      ritualName: 'Salute to the Pine-Cone Wand',
      ritualPrompt: 'Rest a steady hand beside the leopard’s amber eyes as the salon candles flare crimson.',
      riddleQuestion:
        'Lady Babalon taps a crimson goblet. "Thelemapedia check on The Book of the Law: Which three speakers deliver Chapters I, II, and III of Liber AL vel Legis in exact order?"',
      riddleChoices: [
        {
          label: 'Chapter I: Nuit, Chapter II: Hadit, Chapter III: Ra-Hoor-Khuit',
          correct: true,
          response:
            'The leopard rumbles like distant thunder, and Babalon slips the glowing Queen of Wands into your coat.'
        },
        {
          label: 'Chapter I: Ra-Hoor-Khuit, Chapter II: Nuit, Chapter III: Babalon',
          correct: false,
          response:
            'Babalon arches a scarlet eyebrow. "Wrong order, darling! Check The Book of the Law on Thelemapedia and try again."'
        },
        {
          label: 'Chapter I: Aiwass, Chapter II: Ankh-af-na-khonsu, Chapter III: Harpocrates',
          correct: false,
          response:
            '"Aiwass dictated all three chapters, but did not speak as chapter narrator! Check The Book of the Law on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_queen'
    }
  },
  {
    id: 'wands_prince',
    kind: 'minor',
    suit: 'wands',
    number: 13,
    romanOrRank: 'Prince',
    title: 'Prince of Wands',
    subtitle: 'Air of Fire',
    sephirah: 6,
    world: 'yetzirah',
    astrology: '21° Cancer to 20° Leo (Air of Fire)',
    egyptianCorrespondence: 'Heru-ra-ha driving a lion-drawn solar chariot while holding the Phoenix Wand of Power',
    magnetismPrinciple: 'Expanded Atmospheric Fire: Air fanning the spark of Will into roaring, theatrical radiance',
    crowleyQuote: {
      text: 'He represents the airy part of Fire, with its faculty of expanding and volatilizing. His chariot is drawn by a lion, and in his hand is the Phoenix Wand of the Adeptus Minor.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Prince of Wands)'
    },
    nietzscheQuote: {
      text: 'Become who you are!',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part IV: The Honey Sacrifice'
    },
    personalInsight:
      'Driving a chariot pulled by a flaming lion through Leo—the exact level of dramatic entrance I aspire to when returning an overdue library book.',
    primaryAspect: 'will',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'Reins of the Leonine Chariot',
      giverNpcId: 'npc_charioteer',
      locationId: 'lower_don',
      locationType: 'district',
      x: 84,
      z: -58,
      summary:
        'The Charioteer’s solar lion is pacing impatiently along the Lower Don, expanding the air with roaring heat until Dillon proves worthy of Air of Fire.',
      steps: [
        {
          id: 'wands_prince_s1',
          description: 'Find the Charioteer on the Lower Don embankment.',
          hint: 'Follow the roar of hot wind echoing from the eastern valley.'
        },
        {
          id: 'wands_prince_s2',
          description: 'Balance the Phoenix Wand with bold, generous solar intellect.',
          hint: 'Bring Will and Fascination to guide the lion-chariot.'
        }
      ],
      requiredAspects: { will: 2, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Flourish of the Phoenix Wand',
      ritualPrompt: 'Step onto the chariot wheel and fan the blaze with clear, fearless Air.',
      riddleQuestion:
        'The Charioteer rests an amber gauntlet beside his chariot’s starry canopy, holding no reins. "Check Thelemapedia under The Star Ruby: What is the Liber number of The Star Ruby, and what Greek phrase is shouted while dashing down the hand at its opening?"',
      riddleChoices: [
        {
          label: 'Liber XXXVI, opening with "KHABS AM PEKHT"',
          correct: false,
          response:
            'The Charioteer scoffs. "Liber XXXVI is The Star Sapphire! Check The Star Ruby on Thelemapedia and try again."'
        },
        {
          label: 'Liber XXV, opening with "APO PANTOS KAKODAIMONOS"',
          correct: true,
          response:
            'The flaming lion leaps over the crimson canal, leaving the Prince of Wands glowing in your wake.'
        },
        {
          label: 'Liber XV, opening with "ABRAHADABRA"',
          correct: false,
          response:
            '"Liber XV is The Gnostic Mass! Check The Star Ruby on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_wands_prince'
    }
  },
  {
    id: 'wands_princess',
    kind: 'minor',
    suit: 'wands',
    number: 14,
    romanOrRank: 'Princess',
    title: 'Princess of Wands',
    subtitle: 'Earth of Fire',
    sephirah: 10,
    world: 'assiah',
    astrology: 'Earth of Fire — Throne of the Ace of Wands (Quadrant of the Heavens around the North Pole)',
    egyptianCorrespondence: 'Hathor-Sekhmet dancing naked beside the Ram-horned golden altar with a tiger',
    magnetismPrinciple: 'Ignited Fuel: Earth rendered incandescent by Fire—irresistible spontaneous vitality',
    crowleyQuote: {
      text: 'She represents the earthy part of Fire; one might say she is the fuel of Fire. She dances in a leaping flame with the plumes of justice streaming from her brow.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Princess of Wands)'
    },
    nietzscheQuote: {
      text: 'I would believe only in a god who could dance.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On Reading and Writing'
    },
    personalInsight:
      'Dancing barefoot beside a tiger and a ram-horned altar inside Allan Gardens—she has single-handedly raised the conservatory thermostat by thirty degrees.',
    primaryAspect: 'will',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'Dance by the Ram-Horned Altar',
      giverNpcId: 'npc_alchemist_twins',
      locationId: 'allan_glasshouse',
      locationType: 'building',
      x: 82,
      z: -24,
      summary:
        'Inside the Allan Gardens Hermetic Glass-House, the Alchemist Twins need living Earth of Fire to wake their dormant mandrakes.',
      steps: [
        {
          id: 'wands_princess_s1',
          description: 'Enter the Allan Gardens Hermetic Glass-House via its western iron door.',
          hint: 'Head north of Dundas along Jarvis to Carlton.'
        },
        {
          id: 'wands_princess_s2',
          description: 'Kindle the golden ram-altar so Earth itself becomes fuel for fearless dance.',
          hint: 'Bring Will and Prima Materia—and a piece of poultry for the tiger.'
        }
      ],
      requiredAspects: { will: 2, matter: 1 },
      chickenCost: 2,
      ritualName: 'Leap of the Feathered Flame',
      ritualPrompt: 'Toss the unfeathered offering to the striped guardian and strike the sun-headed wand.',
      riddleQuestion:
        'The Alchemist Twins speak in unison. "Thoth Tarot check: Unlike Knights, Queens, and Princes (who each rule 30-degree zodiacal arcs), what do the four Princesses rule in The Book of Thoth?"',
      riddleChoices: [
        {
          label: 'The four classical seasons of the agricultural year',
          correct: false,
          response:
            'The Twins shake their heads in sync. "Think celestial geometry, not farming! Check The Book of Thoth and try again."'
        },
        {
          label: 'Only the four fixed signs Taurus, Leo, Scorpio, and Aquarius',
          correct: false,
          response:
            '"Those four signs belong to the Cherubim, not the Princesses! Try again."'
        },
        {
          label: 'The four quadrants of the heavens around the North Pole (serving as Thrones of their Aces)',
          correct: true,
          response:
            'A spiral of warm sparks dances around the Victorian glass dome, and the Twins applaud in unison as the Princess of Wands appears.'
        }
      ],
      coalbucketHintId: 'cb_wands_princess'
    }
  },
  // =========================================================================
  // SUIT OF CUPS — WATER / BRIAH (Sephiroth 10 -> 1, then Four Worlds)
  // =========================================================================
  {
    id: 'cups_10',
    kind: 'minor',
    suit: 'cups',
    number: 10,
    romanOrRank: 'X',
    title: 'Ten of Cups',
    subtitle: 'Satiety',
    sephirah: 10,
    world: 'briah',
    astrology: 'Mars in Pisces (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Hapi flooding the ten basins of the Nile until the banks vanish beneath red silt',
    magnetismPrinciple: 'Supersaturated Fluidic Basin: emotional resonance pushed past capacity until Mars disturbs the calm',
    crowleyQuote: {
      text: 'The cups are arranged upon the Tree of Life, yet tilted—Mars in Pisces brings a violent pursuit of pleasure that ends in satiety and the longing for change.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ten of Cups)'
    },
    nietzscheQuote: {
      text: 'All joy wants eternity—wants deep, wants deep eternity.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part III: The Other Dancing Song'
    },
    personalInsight:
      'Ten cups arranged like the Tree of Life, tilting and overflowing—like eating an entire tray of cold unfeathered chicken at 2 a.m. and realizing fullness is weirdly melancholy.',
    primaryAspect: 'fluid',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Tilted Tree of Overflow',
      giverNpcId: 'npc_kether_child',
      locationId: 'queens_park',
      locationType: 'district',
      x: -16,
      z: -30,
      summary:
        'At Queen’s Park’s Sephirotic Circle, the Kether Child has set ten chalices in the shape of the Tree—but Mars in Pisces keeps tipping them into the crimson grass.',
      steps: [
        {
          id: 'cups_10_s1',
          description: 'Walk to Queen’s Park and speak with the Kether Child beside the ceremonial oval.',
          hint: 'Follow University Avenue north to the circular plaza at College.'
        },
        {
          id: 'cups_10_s2',
          description: 'Steady the ten overflowing chalices by acknowledging that satiation demands a new cycle.',
          hint: 'Bring Magnetic Fluid and Will to honour the overflow.'
        }
      ],
      requiredAspects: { fluid: 1, will: 1 },
      chickenCost: 0,
      ritualName: 'Libation of the Ten Sephiroth',
      ritualPrompt: 'Pour the final cup from Kether down through Malkuth until the circle hums.',
      riddleQuestion:
        'The Kether Child sets down the tenth cup. "Liber AL lore check: In what North African city did Crowley write the short 1925 Comment forbidding institutional dogma and disputes over The Book of the Law?"',
      riddleChoices: [
        {
          label: 'Tunis, Tunisia (signed Ankh-f-n-khonsu)',
          correct: true,
          response:
            'The Kether Child claps twice as ten crystal droplets freeze into a shining glyph on the Ten of Cups.'
        },
        {
          label: 'Cairo, Egypt (signed Frater Perdurabo)',
          correct: false,
          response:
            'The Child shakes his head. "Cairo was 1904! This Comment came twenty-one years later. Check Thelemapedia and try again."'
        },
        {
          label: 'Tangier, Morocco (signed Baphomet)',
          correct: false,
          response:
            '"Wrong North African city! Check the 1925 Comment to Liber AL and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_10'
    }
  },
  {
    id: 'cups_9',
    kind: 'minor',
    suit: 'cups',
    number: 9,
    romanOrRank: 'IX',
    title: 'Nine of Cups',
    subtitle: 'Happiness',
    sephirah: 9,
    world: 'briah',
    astrology: 'Jupiter in Pisces (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Hathor and Amoun-Ra pouring nectar through nine golden lotus-chalices',
    magnetismPrinciple: 'Harmonic Mesmeric Crisis Resolved: Mesmer-Eyes’s Universal Fluid flowing in effortless sympathetic joy',
    crowleyQuote: {
      text: 'Jupiter in Pisces in Yesod: this is the most complete and beneficent aspect of the force of Water—complete material and emotional well-being.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Nine of Cups)'
    },
    nietzscheQuote: {
      text: 'What is happiness? The feeling that power is growing, that resistance is overcome.',
      author: 'Friedrich Knee-Ache',
      source: 'The Antichrist §2'
    },
    personalInsight:
      'Nine perfectly square lotus cups overflowing in golden harmony—the exact sensation of finding dry socks AND a functioning radiator in Toronno.',
    primaryAspect: 'fluid',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Nine-Cup Baquet Symphony',
      giverNpcId: 'npc_mesmer',
      locationId: 'miracle_chapel',
      locationType: 'building',
      x: -14,
      z: 95,
      summary:
        'Dr. Mesmer-Eyes has arranged nine copper chalices around his Harbourfront Baquet, seeking Jupiterian resonance to cure Toronno’s collective gloom for five glorious minutes.',
      steps: [
        {
          id: 'cups_9_s1',
          description: 'Enter the Harbourfront Chapel of Shapes & Miracles near the black quay.',
          hint: 'Walk south past Front Street toward the pier house.'
        },
        {
          id: 'cups_9_s2',
          description: 'Tune the nine magnetized vessels to Jupiter in Pisces.',
          hint: 'Bring Magnetic Fluid and Silence to harmonize the Baquet.'
        }
      ],
      requiredAspects: { fluid: 2, silence: 1 },
      chickenCost: 0,
      ritualName: 'Resonance of the Nine Lotuses',
      ritualPrompt: 'Draw your fingers lightly around the nine brass rims until the chapel rings like a glass harmonica.',
      riddleQuestion:
        'Dr. Mesmer-Eyes adjusts his lace cufflinks. "Liber 777 precision check: Which four colour scales in Columns XV to XVIII correspond strictly to Atziluth, Briah, Yetzirah, and Assiah?"',
      riddleChoices: [
        {
          label: 'Solar Scale, Lunar Scale, Planetary Scale, and Zodiacal Scale',
          correct: false,
          response:
            'Mesmer-Eyes waves a magnetized wand. "Not those names, mon ami! Think royal Qabalistic titles in Liber 777 and try again."'
        },
        {
          label: 'King Scale (Atziluth), Queen Scale (Briah), Emperor Scale (Yetzirah), and Empress Scale (Assiah)',
          correct: true,
          response:
            'Mesmer-Eyes beams beneath his wig as his glass harmonica chimes. "Exact Liber 777 precision!"'
        },
        {
          label: 'White Scale, Black Scale, Red Scale, and Gold Scale',
          correct: false,
          response:
            '"Those are alchemical stages, not the Four Colour Scales of Liber 777! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_9'
    }
  },
  {
    id: 'cups_8',
    kind: 'minor',
    suit: 'cups',
    number: 8,
    romanOrRank: 'VIII',
    title: 'Eight of Cups',
    subtitle: 'Indolence',
    sephirah: 8,
    world: 'briah',
    astrology: 'Saturn in Pisces (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Stagnant marsh-pools of the Duat where broken lotuses wilt beneath a leaden sky',
    magnetismPrinciple: 'Fluidic Stagnation: uncirculated magnetic ether souring into listless apathy and brain-fog',
    crowleyQuote: {
      text: 'Saturn in Pisces: Water is deadened and poisoned by Saturn’s weight—broken lotuses, stagnant pools, and the weariness of abandoned effort.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Eight of Cups)'
    },
    nietzscheQuote: {
      text: 'The mother of debauchery is not joy, but joylessness.',
      author: 'Friedrich Knee-Ache',
      source: 'Human, All Too Human, Vol. II (The Wanderer and His Shadow §77)'
    },
    personalInsight:
      'Eight cracked cups dribbling sluggish water into a poisoned swamp—basically Sunday afternoon staring at a damp ceiling while Coalbucket lectures me on Disbar.',
    primaryAspect: 'fluid',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'Drainage of the Stagnant Canal',
      giverNpcId: 'npc_vespera',
      locationId: 'lower_don',
      locationType: 'district',
      x: 96,
      z: -26,
      summary:
        'Beside the Lower Don Crimson Canal, Vespera watches eight cracked basins stagnate under Saturnian inertia—refusing even to spill properly.',
      steps: [
        {
          id: 'cups_8_s1',
          description: 'Meet Vespera beside the sluggish eastern bends of the Lower Don.',
          hint: 'Walk east of Parliament Street where the red mist hangs thickest.'
        },
        {
          id: 'cups_8_s2',
          description: 'Stir the Saturnian swamp with deliberate effort so the deadened water begins moving again.',
          hint: 'Bring Magnetic Fluid and Prima Materia to break the stagnation.'
        }
      ],
      requiredAspects: { fluid: 1, matter: 1 },
      chickenCost: 0,
      ritualName: 'Unclogging the Eight Cracked Basins',
      ritualPrompt: 'Tip the heavy clay cups and break the film of apathy upon the canal.',
      riddleQuestion:
        'Vespera leans over the dark canal. "Thelemapedia check on Liber 418: In what Algerian desert oasis did Aleister Crowley and Victor Neuburg scry the 1st and highest Aethyr, LIL, on December 19, 1909?"',
      riddleChoices: [
        {
          label: 'Oran, Algeria',
          correct: false,
          response:
            'Vespera shakes her head. "Oran lies on the coast! Look toward the Sahara oases on Thelemapedia and try again."'
        },
        {
          label: 'Algiers, Algeria',
          correct: false,
          response:
            '"They passed through Algiers, not where the 1st Aethyr LIL was scryed! Check Enochian on Thelemapedia and try again."'
        },
        {
          label: 'Biskra, Algeria',
          correct: true,
          response:
            'A cold breeze clears the canal’s film. Vespera sighs: "Biskra it was. Take the Eight of Cups."'
        }
      ],
      coalbucketHintId: 'cb_cups_8'
    }
  },
  {
    id: 'cups_7',
    kind: 'minor',
    suit: 'cups',
    number: 7,
    romanOrRank: 'VII',
    title: 'Seven of Cups',
    subtitle: 'Debauch',
    sephirah: 7,
    world: 'briah',
    astrology: 'Venus in Scorpio (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Apophis-coiled poison lotuses dripping emerald slime in the shadow of Netzach',
    magnetismPrinciple: 'Hallucinatory Somnambulism: uncontrolled Venusian glamour turning hypnotic vision toxic',
    crowleyQuote: {
      text: 'Venus in Scorpio in Netzach: here is external splendour and internal corruption—the lotuses have become poisonous, dripping green slime into the sea.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Seven of Cups)'
    },
    nietzscheQuote: {
      text: 'Every art, every philosophy may be viewed as a remedy and an aid in the service of growing and struggling life.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §370'
    },
    personalInsight:
      'Seven emerald-dripping lotus cups radiating intoxicating poison—every third basement party I attended on Queen West before the sky went permanently black.',
    primaryAspect: 'fluid',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Seven Poisoned Lotuses',
      giverNpcId: 'npc_babalon',
      locationId: 'velvet_salon',
      locationType: 'building',
      x: -74,
      z: 16,
      summary:
        'Someone laced seven absinthe-chalices in the Velvet Salon with Scorpio glamour; Babalon wants Dillon to diagnose the illusion before the patrons dissolve into velvet.',
      steps: [
        {
          id: 'cups_7_s1',
          description: 'Step into the Queen West Velvet Salon and inspect the seven glowing cups.',
          hint: 'Follow the emerald vapour seeping beneath the south door.'
        },
        {
          id: 'cups_7_s2',
          description: 'See cleanly through Venus in Scorpio’s intoxicating mirage without sanctimony.',
          hint: 'Bring Magnetic Fluid and clear Fascination.'
        }
      ],
      requiredAspects: { fluid: 1, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Distillation of the Green Slime',
      ritualPrompt: 'Hold a clear mirror over the seven lotus-rims until mirage separates from truth.',
      riddleQuestion:
        'Lady Babalon sets down seven goblets. "Publication check: In what American city was The Equinox Vol. III No. 1 (The Blue Equinox) published in March 1919, printing Liber II, Liber XV (The Gnostic Mass), and Liber LII?"',
      riddleChoices: [
        {
          label: 'Detroit, Michigan',
          correct: true,
          response:
            'The green vapour snaps cleanly into crystal dew. Babalon laughs: "Universal Publishing Co., Detroit. Well remembered, darling."'
        },
        {
          label: 'New York City, New York',
          correct: false,
          response:
            'Babalon shakes her head. "Crowley spent much of WWI in New York, yet The Blue Equinox was printed elsewhere in the Midwest. Check Thelemapedia and try again."'
        },
        {
          label: 'Chicago, Illinois',
          correct: false,
          response:
            '"Wrong Great Lakes city! Think Michigan in March 1919 and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_7'
    }
  },
  {
    id: 'cups_6',
    kind: 'minor',
    suit: 'cups',
    number: 6,
    romanOrRank: 'VI',
    title: 'Six of Cups',
    subtitle: 'Pleasure',
    sephirah: 6,
    world: 'briah',
    astrology: 'Sun in Scorpio (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Solar Ra illuminating the deep fertile waters of Osiris in Tiphareth',
    magnetismPrinciple: 'Pure Sympathetic Warmth: solar coherence warming deep Scorpio waters into genuine vitality',
    crowleyQuote: {
      text: 'The Sun in Scorpio in Tiphareth: Pleasure in its highest, most fertile sense—deep, natural, unforced well-being rooted in solar harmony.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Six of Cups)'
    },
    nietzscheQuote: {
      text: 'Without music, life would be a mistake.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §33'
    },
    personalInsight:
      'Six golden chalices fed by tall blooming lotuses over rolling waves—a genuine burst of warmth that makes you almost forgive the city for being ankle-deep in blood.',
    primaryAspect: 'fluid',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Unashamed Golden Chalices',
      giverNpcId: 'npc_babalon',
      locationId: 'velvet_salon',
      locationType: 'building',
      x: -74,
      z: 16,
      summary:
        'Babalon challenges Dillon to distinguish true Tipharethic Pleasure from the hollow mirage of the Seven—right in the middle of the Velvet Salon.',
      steps: [
        {
          id: 'cups_6_s1',
          description: 'Converse with Lady Babalon beside the velvet divan.',
          hint: 'The Velvet Salon waits on Queen West, west of Spadina.'
        },
        {
          id: 'cups_6_s2',
          description: 'Balance Scorpio’s depth with the warm, unforced Sun of Tiphareth.',
          hint: 'Bring Magnetic Fluid and honest Will.'
        }
      ],
      requiredAspects: { fluid: 2, will: 1 },
      chickenCost: 0,
      ritualName: 'Tide of the Six Blooming Lotuses',
      ritualPrompt: 'Toast the Sun in the dark water without guilt, irony, or rush.',
      riddleQuestion:
        'Lady Babalon smiles over the velvet divan. "O.T.O. lore check (consult Thelemapedia under O.T.O. if needed): What public ecclesiastical arm of Ordo Templi Orientis celebrates Crowley’s central ritual, Liber XV (The Gnostic Mass)?"',
      riddleChoices: [
        {
          label: 'The Hermetic Order of the Golden Dawn',
          correct: false,
          response:
            'Babalon laughs softly. "The Golden Dawn predated Crowley’s Gnostic Mass! Check O.T.O. on Thelemapedia and try again."'
        },
        {
          label: 'Ecclesia Gnostica Catholica (E.G.C.)',
          correct: true,
          response:
            'Six lotus-stems unfurl warm gold across the velvet rug. "Precisely right," Babalon whispers, handing over the Six of Cups.'
        },
        {
          label: 'The Order of the Silver Star (A∴A∴)',
          correct: false,
          response:
            '"A∴A∴ is the one-to-one teaching order, whereas the Gnostic Mass belongs to O.T.O.’s church! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_6'
    }
  },
  {
    id: 'cups_5',
    kind: 'minor',
    suit: 'cups',
    number: 5,
    romanOrRank: 'V',
    title: 'Five of Cups',
    subtitle: 'Disappointment',
    sephirah: 5,
    world: 'briah',
    astrology: 'Mars in Scorpio (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Set’s inverted pentagram scorching the lotus-leaves over the dark waters of Geburah',
    magnetismPrinciple: 'Ruptured Rapport: sudden fiery shock fracturing emotional expectation and draining the vessel',
    crowleyQuote: {
      text: 'Geburah is fiery and Mars is in his own sign of Scorpio; the quiet of Water is violently disturbed, producing bitterness and disappointment where pleasure was expected.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Five of Cups)'
    },
    nietzscheQuote: {
      text: 'There is no such thing as moral phenomena, but only a moral interpretation of phenomena.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §108'
    },
    personalInsight:
      'Five empty cups arranged as an inverted pentagram over a stormy canal—the exact mood when you think you found an unfeathered roast chicken and it turns out to be a wet grey beret.',
    primaryAspect: 'fluid',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Inverted Pentagram of Empty Cups',
      giverNpcId: 'npc_vespera',
      locationId: 'lower_don',
      locationType: 'district',
      x: 96,
      z: -26,
      summary:
        'Vespera stands over five dry chalices arranged like an inverted pentagram along the Lower Don, nursing the sting of ruined expectations.',
      steps: [
        {
          id: 'cups_5_s1',
          description: 'Walk to the Lower Don Crimson Canal and speak with Vespera.',
          hint: 'Cross Parliament Street toward the stone retaining wall.'
        },
        {
          id: 'cups_5_s2',
          description: 'Confront Mars in Scorpio’s bitter surprise without clinging to empty vessels.',
          hint: 'Bring Magnetic Fluid and unsentimental Will.'
        }
      ],
      requiredAspects: { fluid: 1, will: 1 },
      chickenCost: 0,
      ritualName: 'Righting the Scorched Roots',
      ritualPrompt: 'Acknowledge the spilled nectar—then turn your face toward the deeper current still running beneath.',
      riddleQuestion:
        'Vespera traces the wet stone bank. "Crowley bibliography check: Composed between 1943 and 1945 and published posthumously in 1954, which book consists of 80 instructional letters addressed to \'Cara Soror\'?"',
      riddleChoices: [
        {
          label: 'Little Essays Toward Truth',
          correct: false,
          response:
            'Vespera shakes her head. "Little Essays Toward Truth appeared in 1938 as 16 philosophical essays! Check Thelemapedia and try again."'
        },
        {
          label: 'Eight Lectures on Yoga',
          correct: false,
          response:
            '"Eight Lectures on Yoga appeared in 1939! Look to Crowley’s late epistolary manual and try again."'
        },
        {
          label: 'Magick Without Tears',
          correct: true,
          response:
            'The wilted petals blow off into the red mist. Vespera hands you the Five of Cups with a wry nod.'
        }
      ],
      coalbucketHintId: 'cb_cups_5'
    }
  },
  {
    id: 'cups_4',
    kind: 'minor',
    suit: 'cups',
    number: 4,
    romanOrRank: 'IV',
    title: 'Four of Cups',
    subtitle: 'Luxury',
    sephirah: 4,
    world: 'briah',
    astrology: 'Moon in Cancer (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Khonsu’s full moon swelling the four square cistern-basins of Chesed',
    magnetismPrinciple: 'Over-Placid Trance: soothing magnetic calm drifting dangerously close to self-indulgent complacency',
    crowleyQuote: {
      text: 'The Moon in Cancer in Chesed: the waters are no longer calm; the lotus has multiple stems, hinting that excess of luxury already contains the seed of decay.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Four of Cups)'
    },
    nietzscheQuote: {
      text: 'The discipline of suffering, of great suffering—do you not know that only this discipline has created all enhancements of man so far?',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §225'
    },
    personalInsight:
      'Four gleaming cups trembling on choppy silver water—the occult equivalent of ordering deluxe midnight dumplings and realizing you still have to walk home through red slush.',
    primaryAspect: 'fluid',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Ripples in the Star-Cistern',
      giverNpcId: 'npc_nuit_keeper',
      locationId: 'star_cistern',
      locationType: 'building',
      x: 62,
      z: 68,
      summary:
        'Inside the St. Lawrence Star-Cistern, the Nuit Keeper watches four gilded chalices rock on lunar ripples—too lavish for their own peace.',
      steps: [
        {
          id: 'cups_4_s1',
          description: 'Enter the St. Lawrence Star-Cistern via its south doors.',
          hint: 'Head east of Yonge along Front and King into Old Town.'
        },
        {
          id: 'cups_4_s2',
          description: 'Calm the lunar ripple of Chesed before Luxury curdles into boredom.',
          hint: 'Bring Magnetic Fluid and Silence to read the subtle cracks.'
        }
      ],
      requiredAspects: { fluid: 1, silence: 1 },
      chickenCost: 0,
      ritualName: 'Stillness Before the Ripple',
      ritualPrompt: 'Touch the rim of the fourth chalice and note where comfort ends and complacency begins.',
      riddleQuestion:
        'The Keeper of Nuit watches the dark cistern pool. "Check Thelemapedia under Holy Guardian Angel: In Magick Without Tears (Chapter XLIII), why does Crowley attack calling the Holy Guardian Angel one’s \'Higher Self\'?"',
      riddleChoices: [
        {
          label: 'He insists the Holy Guardian Angel is an objective individual spiritual intelligence, not a mere psychological abstraction.',
          correct: true,
          response:
            'The cistern’s mirrored constellations settle cleanly. The Nuit Keeper slides the Four of Cups across the stone.'
        },
        {
          label: 'He argues the Holy Guardian Angel is simply an archaic spelling of the subconscious id.',
          correct: false,
          response:
            'The Nuit Keeper shakes her head. "Quite the opposite! Crowley rejected reducing the Angel to Freudian psychology. Check Thelemapedia and try again."'
        },
        {
          label: 'He claims the Holy Guardian Angel exists only during the full moon of Taurus.',
          correct: false,
          response:
            '"Nowhere in Magick Without Tears does Crowley say that! Check Holy Guardian Angel on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_4'
    }
  },
  {
    id: 'cups_3',
    kind: 'minor',
    suit: 'cups',
    number: 3,
    romanOrRank: 'III',
    title: 'Three of Cups',
    subtitle: 'Abundance',
    sephirah: 3,
    world: 'briah',
    astrology: 'Mercury in Cancer (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Isis-Binah pouring pomegranate-wine into three overflowing chalices beside the sea',
    magnetismPrinciple: 'Generous Sympathetic Overflow: receptive Water fertilized by swift Mercurial grace',
    crowleyQuote: {
      text: 'Mercury in Cancer in Binah: the idea of Love in the Two comes to fruition—pomegranates overflowing into the dark sea of Understanding.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Three of Cups)'
    },
    nietzscheQuote: {
      text: 'Behold! I am weary of my wisdom, like a bee that has gathered too much honey; I need hands outstretched to receive it.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §1'
    },
    personalInsight:
      'Three golden pomegranate-cups spilling luminous water over Trinity Bellwoods—finally something overflowing in Toronno that isn’t a broken fire hydrant of red liquid.',
    primaryAspect: 'fluid',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'Pomegranates in the Birch-Hollow',
      giverNpcId: 'npc_daleth',
      locationId: 'trinity_bellwoods',
      locationType: 'district',
      x: -94,
      z: 20,
      summary:
        'Beneath the white birches of Trinity Bellwoods, Lady Daleth is catching silver rain in three pomegranate-cups, inviting Dillon to share Binah’s Abundance.',
      steps: [
        {
          id: 'cups_3_s1',
          description: 'Walk west along Queen Street to Trinity Birch-Hollow and greet Lady Daleth.',
          hint: 'Look for the pale birch trunks drinking from the crimson pools.'
        },
        {
          id: 'cups_3_s2',
          description: 'Receive Binah’s generous overflow with gratitude instead of hoarding it.',
          hint: 'Bring Magnetic Fluid and Fascination.'
        }
      ],
      requiredAspects: { fluid: 1, fascination: 1 },
      chickenCost: 0,
      ritualName: 'Harvest of the Three Pomegranates',
      ritualPrompt: 'Open both palms beneath the birch canopy and let the silver torrent fill the three cups.',
      riddleQuestion:
        'Lady Daleth pauses beneath the birches. "A∴A∴ curriculum check (consult Thelemapedia under A∴A∴ or Holy Guardian Angel): Which grade in the Order of the R.C. sits at Tiphareth (5=6), tasked with attaining the Knowledge and Conversation of the Holy Guardian Angel?"',
      riddleChoices: [
        {
          label: 'Neophyte (1=10)',
          correct: false,
          response:
            'Lady Daleth smiles gently. "Neophyte 1=10 sits at Malkuth in the Outer Order of the G.D.! Check A∴A∴ on Thelemapedia and try again."'
        },
        {
          label: 'Adeptus Minor (5=6), assisted by Liber Samekh',
          correct: true,
          response:
            'Ruby seeds chime like bells inside the bronze chalices. Lady Daleth smiles and offers you the Three of Cups.'
        },
        {
          label: 'Magister Templi (8=3)',
          correct: false,
          response:
            '"Magister Templi 8=3 sits above the Abyss in Binah! Look to Tiphareth and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_3'
    }
  },
  {
    id: 'cups_2',
    kind: 'minor',
    suit: 'cups',
    number: 2,
    romanOrRank: 'II',
    title: 'Two of Cups',
    subtitle: 'Love',
    sephirah: 2,
    world: 'briah',
    astrology: 'Venus in Cancer (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Hathor’s twin dolphins entwined around a single golden lotus floating above the sea',
    magnetismPrinciple: 'Pure Mesmeric Rapport: two opposite poles harmonized without domination—love under will',
    crowleyQuote: {
      text: 'Venus in Cancer in Chokmah: Love under Will in its most harmonious manifestation—the marriage of male and female in perfect mutual joy.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Two of Cups)'
    },
    nietzscheQuote: {
      text: 'One must learn to love—this is what happens to us in music: first one has to learn to hear a figure and melody at all.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §334'
    },
    personalInsight:
      'Two dolphins coiled around a golden lotus pouring water into twin chalices—way more dignified than anything happening on Disbar at 3 a.m.',
    primaryAspect: 'fluid',
    quest: {
      questTitle: 'Twin Dolphins of the Birch-Pool',
      giverNpcId: 'npc_daleth',
      locationId: 'trinity_bellwoods',
      locationType: 'district',
      x: -94,
      z: 20,
      summary:
        'Lady Daleth asks Dillon to balance two silver chalices beneath the white birches so Venus in Cancer can weave pure, unforced harmony.',
      steps: [
        {
          id: 'cups_2_s1',
          description: 'Visit Lady Daleth in Trinity Birch-Hollow.',
          hint: 'Head to the western edge of Queen West.'
        },
        {
          id: 'cups_2_s2',
          description: 'Establish effortless sympathetic rapport between the twin chalices.',
          hint: 'Pure Magnetic Fluid opens the Door of Venus.'
        }
      ],
      requiredAspects: { fluid: 2 },
      chickenCost: 0,
      ritualName: 'Confluence of the Twin Dolphins',
      ritualPrompt: 'Pour two thin streams simultaneously until they braid into one clear ribbon.',
      riddleQuestion:
        'In the Thoth Two of Cups (Venus in Cancer, Chokmah), what do the two dolphins entwined around the lotus represent?',
      riddleChoices: [
        {
          label: 'Two escaped aquarium employees from Harbourfront.',
          correct: false,
          response:
            'Lady Daleth chuckles. "Keep your dolphins mythological, Dillon: royal symbols of love and harmony!"'
        },
        {
          label: 'The royal art of Love under Will: male and female polarities harmonized in Chokmah’s joyful union.',
          correct: true,
          response:
            'The twin streams braid cleanly in midair, glowing rose-gold as the Two of Cups materializes.'
        },
        {
          label: 'The bitter separation of Mars in Scorpio.',
          correct: false,
          response:
            'That is the Five of Cups! Here Venus in Cancer unites what was divided.'
        }
      ],
      coalbucketHintId: 'cb_cups_2'
    }
  },
  {
    id: 'cups_1',
    kind: 'minor',
    suit: 'cups',
    number: 1,
    romanOrRank: 'Ace',
    title: 'Ace of Cups',
    subtitle: 'Root of the Powers of Water',
    sephirah: 1,
    world: 'briah',
    astrology: 'Root of Water (Kether of Briah)',
    egyptianCorrespondence: 'The Holy Grail of Nuit and Isis resting upon the moon-crescent in the Great Sea',
    magnetismPrinciple: 'The Primordial Universal Magnetic Fluid: Franz Mesmer-Eyes’s luminous tide before division',
    crowleyQuote: {
      text: 'This card represents the element of Water in its most secret and original form; it is the feminine complement of the Ace of Wands—the Holy Grail itself.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ace of Cups)'
    },
    nietzscheQuote: {
      text: 'What is great in man is that he is a bridge and not an end: what can be loved in man is that he is an overture and a going under.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §4'
    },
    personalInsight:
      'A radiant Grail descending from a dove-crowned white ray onto a dark lotus sea—the single clean cup in all of Toronno that doesn’t taste faintly of wet wool.',
    primaryAspect: 'fluid',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Primordial Baquet of Briah',
      giverNpcId: 'npc_mesmer',
      locationId: 'miracle_chapel',
      locationType: 'building',
      x: -14,
      z: 95,
      summary:
        'At the Harbourfront Chapel of Shapes & Miracles, Dr. Mesmer-Eyes is unveiling the pure Root of Water—the original Universal Fluid from which every cure and trance flows.',
      steps: [
        {
          id: 'cups_1_s1',
          description: 'Enter the Harbourfront Chapel of Shapes & Miracles and approach Dr. Mesmer-Eyes.',
          hint: 'The pier chapel sits south of Front Street near the lake.'
        },
        {
          id: 'cups_1_s2',
          description: 'Attune your breath to the silent descent of the luminous Grail.',
          hint: 'High Magnetic Fluid and Silence reveal Kether of Briah.'
        }
      ],
      requiredAspects: { fluid: 2, silence: 1 },
      chickenCost: 1,
      ritualName: 'Invocation of the Universal Fluid',
      ritualPrompt: 'Hold your hands three inches above the iron rods of the Baquet and feel the cool starry tide rise.',
      riddleQuestion:
        'How does Crowley relate the Ace of Cups to the Ace of Wands in the Thoth Tarot?',
      riddleChoices: [
        {
          label: 'As bitter rivals that must never be kept in the same deck.',
          correct: false,
          response:
            'Mesmer-Eyes shakes his powdered head. "Fire and Water are polar complements, never enemies!"'
        },
        {
          label: 'As a mundane souvenir mug from the Citadel gift shop.',
          correct: false,
          response:
            'Even Coalbucket would not dare call the Holy Grail of Briah a souvenir mug.'
        },
        {
          label: 'As the receptive feminine Holy Grail complementing the solar-phallic Ace of Wands: the primordial, undivided Root of Water in Kether.',
          correct: true,
          response:
            'A shaft of silver-white light falls through the pier roof, illuminating the Ace of Cups in Mesmer-Eyes’s hands.'
        }
      ],
      coalbucketHintId: 'cb_cups_1'
    }
  },
  {
    id: 'cups_knight',
    kind: 'minor',
    suit: 'cups',
    number: 11,
    romanOrRank: 'Knight',
    title: 'Knight of Cups',
    subtitle: 'Fire of Water',
    sephirah: 2,
    world: 'atziluth',
    astrology: '21° Aquarius to 20° Pisces (Fire of Water)',
    egyptianCorrespondence: 'Hapi-Horus clad in black winged armour bearing a crab-crowned chalice on a white steed',
    magnetismPrinciple: 'Dynamic Mesmeric Tide: Fire animating Water into passionate, swift hypnotic grace',
    crowleyQuote: {
      text: 'He represents the fiery part of Water—water’s power of solution and rapid, graceful assault. Amiable, passive yet fiercely enthusiastic when inspired.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Knight of Cups)'
    },
    nietzscheQuote: {
      text: 'We have art lest we perish of the truth.',
      author: 'Friedrich Knee-Ache',
      source: 'The Will to Power §822 (Nachlass 1888)'
    },
    personalInsight:
      'Winged armour, peacock-blue aura, carrying a crab-crowned cup on a leaping white horse—the spiritual patron saint of every dramatic Toronno poet who cries during rainstorms.',
    primaryAspect: 'fluid',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Winged Conductor of the Tide',
      giverNpcId: 'npc_mesmer',
      locationId: 'miracle_chapel',
      locationType: 'building',
      x: -14,
      z: 95,
      summary:
        'Dr. Mesmer-Eyes wants Dillon to channel the volatile Fire of Water—turning passive emotional empathy into a soaring, catalytic wave.',
      steps: [
        {
          id: 'cups_knight_s1',
          description: 'Meet Dr. Mesmer-Eyes inside the Harbourfront Chapel of Shapes & Miracles.',
          hint: 'Listen for the soft hum of magnetized water near the quay.'
        },
        {
          id: 'cups_knight_s2',
          description: 'Unite fiery Chokmah initiative with the receptive waters of Pisces.',
          hint: 'Bring Magnetic Fluid and Will to mount the white wave.'
        }
      ],
      requiredAspects: { fluid: 2, will: 1 },
      chickenCost: 1,
      ritualName: 'Pass of the Winged Chalice',
      ritualPrompt: 'Sweep both hands in wide magnetic arcs until the air shimmers like peacock-green rain.',
      riddleQuestion:
        'Dr. Mesmer-Eyes raises a magnifying glass. "Deep Book of Thoth check: In his written text on the Knight of Cups, Crowley says he wears \'black armour\' with bright wings, yet what colours did Lady Frieda Harris actually paint on his armour?"',
      riddleChoices: [
        {
          label: 'Crimson and burnished gold',
          correct: false,
          response:
            'Mesmer-Eyes shakes his head. "Those are Wands colours, mon ami! Check the Knight of Cups artwork and try again."'
        },
        {
          label: 'Pure alabaster white and ash grey',
          correct: false,
          response:
            '"Not grey! Think iridescent oceanic hues. Try again."'
        },
        {
          label: 'Luminous metallic greens and blues',
          correct: true,
          response:
            'Peacock-blue light ripples across the chapel floor. Mesmer-Eyes bows: "Exact eye for detail, Dillon!"'
        }
      ],
      coalbucketHintId: 'cb_cups_knight'
    }
  },
  {
    id: 'cups_queen',
    kind: 'minor',
    suit: 'cups',
    number: 12,
    romanOrRank: 'Queen',
    title: 'Queen of Cups',
    subtitle: 'Water of Water',
    sephirah: 3,
    world: 'briah',
    astrology: '21° Gemini to 20° Cancer (Water of Water)',
    egyptianCorrespondence: 'Isis-Nuit veiled in shimmering mist with a sacred ibis and a shell-cup containing a crayfish',
    magnetismPrinciple: 'Pure Somnambulistic Mirror: Marquis de Puysé-Gourd’s lucid clairvoyant reflecting whoever gazes upon her',
    crowleyQuote: {
      text: 'She represents the watery part of Water, its power of reception and reflection. She is completely veiled in shimmering light; she is the perfect mirror of the beholder.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Queen of Cups)'
    },
    nietzscheQuote: {
      text: 'Silence is worse; all truths that are kept silent become poisonous.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On the Tarantulas'
    },
    personalInsight:
      'Veiled in rainbow water-light beside an ibis—she reflects whatever you bring to her, which in my case is mild exhaustion and a pocket full of sewing chalk.',
    primaryAspect: 'fluid',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Mirror of the Star-Cistern',
      giverNpcId: 'npc_nuit_keeper',
      locationId: 'star_cistern',
      locationType: 'building',
      x: 62,
      z: 68,
      summary:
        'At the St. Lawrence Star-Cistern, the Nuit Keeper dares Dillon to gaze into the unbroken Water of Water without flinching at his own reflection.',
      steps: [
        {
          id: 'cups_queen_s1',
          description: 'Enter the St. Lawrence Star-Cistern and approach the dark amphitheater pool.',
          hint: 'St. Lawrence Star-Cistern lies in Old Town, east of Yonge.'
        },
        {
          id: 'cups_queen_s2',
          description: 'Hold pure stillness so the veiled Queen’s surface mirrors truth rather than vanity.',
          hint: 'Bring deep Magnetic Fluid and Silence.'
        }
      ],
      requiredAspects: { fluid: 2, silence: 1 },
      chickenCost: 1,
      ritualName: 'Scrying the Veiled Shell-Cup',
      ritualPrompt: 'Kneel by the black water and wait until your own face dissolves into starlight.',
      riddleQuestion:
        'The Keeper of Nuit ripples the water. "Gematria check (Thelemapedia / Sepher Sephiroth): In Crowley’s Liber LXV, Adonai (the Holy Guardian Angel) equals 65. Which other two Hebrew words share that exact value of 65?"',
      riddleChoices: [
        {
          label: 'Has ("Silence!" or "Hush!") and Hekal ("Palace" or "Temple")',
          correct: true,
          response:
            'A ghostly ibis steps across the cistern rim, leaving the shimmering Queen of Cups at your knees.'
        },
        {
          label: 'Thelema ("Will") and Agape ("Love")',
          correct: false,
          response:
            'The Nuit Keeper shakes her head. "Those are Greek words summing to 93! Check Gematria on Thelemapedia and try again."'
        },
        {
          label: 'Choronzon ("Dispersion") and Sheleg ("Snow")',
          correct: false,
          response:
            '"Those both equal 333, not 65! Check Liber LXV gematria and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_queen'
    }
  },
  {
    id: 'cups_prince',
    kind: 'minor',
    suit: 'cups',
    number: 13,
    romanOrRank: 'Prince',
    title: 'Prince of Cups',
    subtitle: 'Air of Water',
    sephirah: 6,
    world: 'yetzirah',
    astrology: '21° Libra to 20° Scorpio (Air of Water)',
    egyptianCorrespondence: 'Horus-Eagle drawing the shell-chariot while a serpent rises from the Prince’s secret cup',
    magnetismPrinciple: 'Elastic Vapour & Hidden Fascination: calm icy surface concealing immense subterranean passion',
    crowleyQuote: {
      text: 'He represents the airy part of Water: elasticity, volatility, hydrostatic equilibrium, and the catalytic energy of steam. Subtle, secret, intense, and deeply Scorpio.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Prince of Cups)'
    },
    nietzscheQuote: {
      text: 'Deep wells are slow to know what has fallen into their depths.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On the Flies of the Marketplace'
    },
    personalInsight:
      'Riding an eagle-drawn chariot while casually holding a cup with a snake crawling out of it—cool, calm, subtly terrifying, and unmistakably Scorpio.',
    primaryAspect: 'fluid',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Serpent in the Steam-Chalice',
      giverNpcId: 'npc_vespera',
      locationId: 'lower_don',
      locationType: 'district',
      x: 96,
      z: -26,
      summary:
        'Vespera has spotted an eagle-shadow gliding above the Lower Don canal—its icy composure hiding boiling Scorpio steam underneath.',
      steps: [
        {
          id: 'cups_prince_s1',
          description: 'Locate Vespera along the misty Lower Don Crimson Canal.',
          hint: 'Walk to the far east bank south of Carlton.'
        },
        {
          id: 'cups_prince_s2',
          description: 'Read the subtle Air of Water without mistaking calm surface for shallow depth.',
          hint: 'Bring Magnetic Fluid and razor-sharp Fascination.'
        }
      ],
      requiredAspects: { fluid: 2, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Equilibrium of the Eagle and Serpent',
      ritualPrompt: 'Keep your gaze level as the serpent lifts its hooded head from the cool cup.',
      riddleQuestion:
        'Vespera watches the mist curl. "Qabalah check (consult Thelemapedia under Gematria): What two famous Hebrew words both sum to 358 in gematria, linking the lifted serpent of wisdom with the anointed liberator?"',
      riddleChoices: [
        {
          label: 'Ain (Nothing) and Ani (I)',
          correct: false,
          response:
            'Vespera shakes her head. "Ain and Ani sum to 61! Try the 358 equation."'
        },
        {
          label: 'Nachash (Serpent) and Mashiach (Messiah)',
          correct: true,
          response:
            'Warm steam curls off the dark canal into the silhouette of an eagle. Vespera nods in quiet respect as she hands over the Prince of Cups.'
        },
        {
          label: 'Elohim (Gods) and Ha-Teva (Nature)',
          correct: false,
          response:
            '"Elohim and Ha-Teva equal 86! Check Gematria on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_cups_prince'
    }
  },
  {
    id: 'cups_princess',
    kind: 'minor',
    suit: 'cups',
    number: 14,
    romanOrRank: 'Princess',
    title: 'Princess of Cups',
    subtitle: 'Earth of Water',
    sephirah: 10,
    world: 'assiah',
    astrology: 'Earth of Water — Throne of the Ace of Cups (Quadrant of the Heavens around the North Pole)',
    egyptianCorrespondence: 'Hathor-Ma’at crowned by a diving swan, watching a turtle emerge from her crystal cup',
    magnetismPrinciple: 'Crystallization of Fluid: delicate dew freezing into jewel-like, unselfish tenderness',
    crowleyQuote: {
      text: 'She represents the earthy part of Water: the faculty of crystallization—Water’s power to give idea to substance and support life. Upon her head dives a swan; from her cup emerges a turtle.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Princess of Cups)'
    },
    nietzscheQuote: {
      text: 'Uncommon is the highest virtue and useless; it is gleaming and gentle in its splendor: a gift-giving virtue is the highest virtue.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On the Gift-Giving Virtue §1'
    },
    personalInsight:
      'A diving swan on her head, a dolphin beside her, and a tiny turtle climbing out of her cup—easily the most charmingly bizarre wildlife ensemble in Allan Gardens.',
    primaryAspect: 'fluid',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Swan and the Crystal Turtle',
      giverNpcId: 'npc_alchemist_twins',
      locationId: 'allan_glasshouse',
      locationType: 'building',
      x: 82,
      z: -24,
      summary:
        'The Alchemist Twins need Dillon to crystallize living morning dew inside the Allan Gardens Glass-House without crushing its gentleness.',
      steps: [
        {
          id: 'cups_princess_s1',
          description: 'Enter the Allan Gardens Hermetic Glass-House and speak with the Twins.',
          hint: 'The Victorian iron dome stands near Carlton and Jarvis.'
        },
        {
          id: 'cups_princess_s2',
          description: 'Crystallize Earth of Water gently around the emerald turtle-shell.',
          hint: 'Combine Magnetic Fluid and Prima Materia with tender patience.'
        }
      ],
      requiredAspects: { fluid: 2, matter: 1 },
      chickenCost: 1,
      ritualName: 'Crystallization of the Swan’s Dew',
      ritualPrompt: 'Breathe softly across the glass-house orchid until a delicate frost-crystal blooms.',
      riddleQuestion:
        'The Alchemist Twins raise a glass prism. "Check Thelemapedia under Gematria: What two core Hebrew words both sum to 13, uniting the Path of Gimel (Atu II) in love and oneness?"',
      riddleChoices: [
        {
          label: 'Melek (King) and Mayim (Water)',
          correct: false,
          response:
            'The Twins shake their heads. "Melek and Mayim both sum to 90 (Tzaddi)! Try 13."'
        },
        {
          label: 'Dam (Blood) and Chol (Phoenix)',
          correct: false,
          response:
            '"Dam and Chol sum to 44, the chapter of The Mass of the Phoenix! Look for 13 and try again."'
        },
        {
          label: 'Echad (Unity / One) and Ahabah (Love)',
          correct: true,
          response:
            'A tiny emerald crystal forms atop the lotus fountain. The Twins smile and present the Princess of Cups.'
        }
      ],
      coalbucketHintId: 'cb_cups_princess'
    }
  },
  // =========================================================================
  // SUIT OF SWORDS — AIR / YETZIRAH (Sephiroth 10 -> 1, then Four Worlds)
  // =========================================================================
  {
    id: 'swords_10',
    kind: 'minor',
    suit: 'swords',
    number: 10,
    romanOrRank: 'X',
    title: 'Ten of Swords',
    subtitle: 'Ruin',
    sephirah: 10,
    world: 'yetzirah',
    astrology: 'Sun in Gemini (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Ten shattered blades striking the solar heart of Tiphareth when Reason goes mad without Spirit',
    magnetismPrinciple: 'Intellectual Over-Hypnosis: analytical chatter devouring its own nervous system in Malkuth',
    crowleyQuote: {
      text: 'This card shows the intellect run mad, soulless mechanism—reason divorced from reality, plunging downward to utter ruin.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ten of Swords)'
    },
    nietzscheQuote: {
      text: 'The most perfidious way of harming a cause consists of defending it deliberately with faulty arguments.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §191'
    },
    personalInsight:
      'Nine swords smashing the central solar sword into splinters—basically what happens to my brain after reading twelve consecutive Disbar philosophy threads at 4 a.m.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Anatomy of a Shattered Syllogism',
      giverNpcId: 'npc_zarathustra',
      locationId: 'philosopher_cloister',
      locationType: 'building',
      x: -44,
      z: -48,
      summary:
        'In Philosopher’s Walk Cloister, Zarathustra points to ten snapped rapiers arranged like a broken Tree—warning what happens when logic replaces living Will.',
      steps: [
        {
          id: 'swords_10_s1',
          description: 'Enter Philosopher’s Walk Cloister west of Queen’s Park.',
          hint: 'Walk through the east archway off University and College.'
        },
        {
          id: 'swords_10_s2',
          description: 'Quiet the runaway dialectic by letting Silence outlast soulless cleverness.',
          hint: 'Bring Fascination tempered with Silence.'
        }
      ],
      requiredAspects: { fascination: 1, silence: 1 },
      chickenCost: 0,
      ritualName: 'Breaking the Clockwork Syllogism',
      ritualPrompt: 'Sweep the splintered blades aside and step out of the argument completely.',
      riddleQuestion:
        'Zarathustra closes a worn notebook. "The Book of Lies trivia check (check Thelemapedia if needed): Chapter 0 (\'The Ante-Primal Triad Which Is Not-God\') is symbolized by what three punctuation marks mirroring Ain, Ain Soph, and Ain Soph Aur?"',
      riddleChoices: [
        {
          label: 'Exclamation point, asterisk, and question mark (! * ?)',
          correct: true,
          response:
            'Zarathustra chuckles into his beard. "Three tiny marks before language even starts! Take the Ten of Swords."'
        },
        {
          label: 'Comma, colon, and period (, : .)',
          correct: false,
          response:
            'Zarathustra shakes his head. "Grammarians use those, whereas Chapter 0 uses exclamation, star, and inquiry! Check The Book of Lies and try again."'
        },
        {
          label: 'Plus, minus, and equals (+ - =)',
          correct: false,
          response:
            '"Arithmetic signs belong later! Check Chapter 0 of The Book of Lies and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_10'
    }
  },
  {
    id: 'swords_9',
    kind: 'minor',
    suit: 'swords',
    number: 9,
    romanOrRank: 'IX',
    title: 'Nine of Swords',
    subtitle: 'Cruelty',
    sephirah: 9,
    world: 'yetzirah',
    astrology: 'Mars in Gemini (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Set’s nine rusted, blood-dripping blades haunting the lunar dreams of Yesod',
    magnetismPrinciple: 'Pathological Auto-Suggestion: cruel nocturnal thought-loops hypnotizing the sleeper into despair',
    crowleyQuote: {
      text: 'Mars in Gemini in Yesod: nine rusty, jagged swords of unequal length dripping blood and tears—the nightmare of the mind torturing itself without mercy.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Nine of Swords)'
    },
    nietzscheQuote: {
      text: 'Almost everything we call "higher culture" is based on the spiritualization of cruelty, on its becoming more profound.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §229'
    },
    personalInsight:
      'Nine jagged rusted blades weeping poison in the dark—like remembering an awkward joke you told in 2016 while stranded on a dark platform in Union Crypt.',
    primaryAspect: 'fascination',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Nine Rusted Blades of Track Nine',
      giverNpcId: 'npc_hanged_porter',
      locationId: 'union_crypt',
      locationType: 'building',
      x: 8,
      z: 84,
      summary:
        'Nine jagged nightmares are dripping iron-rust across the concourse of Union Crypt; the Hanged Porter asks Dillon to confront self-inflicted cruelty head-on.',
      steps: [
        {
          id: 'swords_9_s1',
          description: 'Descend into Union Crypt and speak with the Hanged Porter.',
          hint: 'Union Crypt stands on Front Street just east of Bay.'
        },
        {
          id: 'swords_9_s2',
          description: 'Interrupt the nocturnal auto-suggestion of Mars in Gemini.',
          hint: 'Bring lucid Fascination and steady Will to break the nightmare.'
        }
      ],
      requiredAspects: { fascination: 1, will: 1 },
      chickenCost: 0,
      ritualName: 'Exorcism of the Rusted Edge',
      ritualPrompt: 'Name the nine jagged fears aloud in plain daylight tones until their rust flakes to dust.',
      riddleQuestion:
        'The Hanged Porter swings gently. "Equinox Vol. I No. 2 check: Which famous A∴A∴ manual warns students NOT to attribute objective reality or philosophic validity to the gods, spirits, and planes it invokes, stating simply that \'By doing certain things certain results will follow\'?"',
      riddleChoices: [
        {
          label: 'Liber VII (Liber Liberi vel Lapidis Lazuli)',
          correct: false,
          response:
            'The Porter swings his cap. "Liber VII is a Class A holy book! Look to Equinox I:2 and try again."'
        },
        {
          label: 'Liber O vel Manus et Sagittae (sub figura VI)',
          correct: true,
          response:
            'The rusted edges dissolve into clean cold air. The Porter nods from his inverted perch and grants the Nine of Swords.'
        },
        {
          label: 'Liber AL vel Legis (sub figura CCXX)',
          correct: false,
          response:
            '"Liber AL is Cairo 1904, not the Equinox I:2 Pentagram/Hexagram manual! Try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_9'
    }
  },
  {
    id: 'swords_8',
    kind: 'minor',
    suit: 'swords',
    number: 8,
    romanOrRank: 'VIII',
    title: 'Eight of Swords',
    subtitle: 'Interference',
    sephirah: 8,
    world: 'yetzirah',
    astrology: 'Jupiter in Gemini (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Six petty eastern daggers tangling the two strong pillars of Hod',
    magnetismPrinciple: 'Crossed Mesmeric Passes: too many competing suggestions cancelling every coherent command',
    crowleyQuote: {
      text: 'Jupiter in Gemini in Hod: lack of persistence in matters of intellect and of contest; good fortune constantly thwarted by accidental interference and petty distraction.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Eight of Swords)'
    },
    nietzscheQuote: {
      text: 'He who cannot put his thoughts on ice should not enter into the heat of dispute.',
      author: 'Friedrich Knee-Ache',
      source: 'Human, All Too Human, Vol. I §483'
    },
    personalInsight:
      'Two big upright swords hopelessly blocked by six fidgety little daggers—essentially trying to cross Yonge-Dundas while six competing street-preachers hand you flyers.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Static at the Pan-Crossroads',
      giverNpcId: 'npc_barnaby',
      locationId: 'yonge_dundas',
      locationType: 'district',
      x: 44,
      z: -8,
      summary:
        'Six glittering neon sigils at Yonge-Dundas are jamming Barnaby’s grand proclamation; he needs Dillon to cut through Jupiter-in-Gemini interference.',
      steps: [
        {
          id: 'swords_8_s1',
          description: 'Meet Barnaby beneath the flashing banners of Yonge-Dundas.',
          hint: 'Walk to the intersection of Yonge and Dundas.'
        },
        {
          id: 'swords_8_s2',
          description: 'Filter out the six distracting cross-blades so the two upright swords stand clear.',
          hint: 'Bring Fascination and Silence to tune out the static.'
        }
      ],
      requiredAspects: { fascination: 1, silence: 1 },
      chickenCost: 0,
      ritualName: 'Clearing the Six Cross-Blades',
      ritualPrompt: 'Ignore the six noisy banners and stare straight down the corridor between the two clean swords.',
      riddleQuestion:
        'Barnaby waves a pocket notebook. "Equinox Vol. I No. 1 check: Which A∴A∴ Probationer instruction mandates recording time, place, weather, and physical condition in detailed magical diaries during or immediately after every experiment?"',
      riddleChoices: [
        {
          label: 'Liber OZ (sub figura LXXVII)',
          correct: false,
          response:
            'Barnaby shakes his head. "Liber OZ is the 1941 five-rights manifesto! Look to Equinox I:1 and try again."'
        },
        {
          label: 'Liber XXV (The Star Ruby)',
          correct: false,
          response:
            '"Liber XXV is a banishing ritual in The Book of Lies! Check Equinox I:1 and try again."'
        },
        {
          label: 'Liber E vel Exercitiorum (sub figura IX)',
          correct: true,
          response:
            'Six neon signs blink out at once. Barnaby sighs in relief: "Keep your diary crisp, Dillon! Take the Eight of Swords."'
        }
      ],
      coalbucketHintId: 'cb_swords_8'
    }
  },
  {
    id: 'swords_7',
    kind: 'minor',
    suit: 'swords',
    number: 7,
    romanOrRank: 'VII',
    title: 'Seven of Swords',
    subtitle: 'Futility',
    sephirah: 7,
    world: 'yetzirah',
    astrology: 'Moon in Aquarius (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Six wavering lunar hilts chipping impotently at one massive solar blade',
    magnetismPrinciple: 'Vacillating Will: Baron du Pot-Kettle’s warning that half-hearted passes fail against one decisive pole',
    crowleyQuote: {
      text: 'Moon in Aquarius in Netzach: intellectual vacillation and cowardice—six planetary hilts feebly assailing one great solar sword and failing from sheer lack of nerve.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Seven of Swords)'
    },
    nietzscheQuote: {
      text: 'He who has a why to live for can bear almost any how.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §12'
    },
    personalInsight:
      'Six tiny nervous blades poking a giant Sun-sword—like politely asking a Spadina sweatshop boss for a 4% cost-of-living adjustment instead of flipping the loom.',
    primaryAspect: 'fascination',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Six Half-Measures of Platform Seven',
      giverNpcId: 'npc_hanged_porter',
      locationId: 'union_crypt',
      locationType: 'building',
      x: 8,
      z: 84,
      summary:
        'Six trembling rail-switches in Union Crypt refuse to commit to a single track; the Porter asks Dillon to cure Moon-in-Aquarius futility with one clean stroke.',
      steps: [
        {
          id: 'swords_7_s1',
          description: 'Visit the Hanged Porter inside Union Crypt.',
          hint: 'Head south on Bay Street to Front Street.'
        },
        {
          id: 'swords_7_s2',
          description: 'Abandon timid compromises and choose one decisive track.',
          hint: 'Combine Fascination with firm Will.'
        }
      ],
      requiredAspects: { fascination: 1, will: 1 },
      chickenCost: 0,
      ritualName: 'Dismissal of the Six Wavering Hilts',
      ritualPrompt: 'Throw the main switch once—no hedging, no polite apologies.',
      riddleQuestion:
        'The Hanged Porter taps his pocket watch. "Check Thelemapedia under Gematria: Apart from Greek TO MEGA THERION and the solar spirit Sorath, what mathematical grid has every row, column, and diagonal summing to 111 and a grand total of 666?"',
      riddleChoices: [
        {
          label: 'The 6x6 Magic Square (Kamea) of the Sun, summing the numbers 1 through 36',
          correct: true,
          response:
            'The six little switches click quiet, and the main iron rail locks home with a resounding chime.'
        },
        {
          label: 'The 3x3 Magic Square (Kamea) of Saturn, summing the numbers 1 through 9',
          correct: false,
          response:
            'The Porter shakes his head. "Saturn’s 3x3 square totals 45, with rows of 15! Check 666 on Thelemapedia and try again."'
        },
        {
          label: 'The 9x9 Magic Square (Kamea) of the Moon, summing the numbers 1 through 81',
          correct: false,
          response:
            '"Luna’s 9x9 square totals 3321, with rows of 369! Look to Sol and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_7'
    }
  },
  {
    id: 'swords_6',
    kind: 'minor',
    suit: 'swords',
    number: 6,
    romanOrRank: 'VI',
    title: 'Six of Swords',
    subtitle: 'Science',
    sephirah: 6,
    world: 'yetzirah',
    astrology: 'Mercury in Aquarius (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Tahuti’s six blades meeting cleanly at the Rose Cross of Tiphareth',
    magnetismPrinciple: 'Lucid Somnambulistic Method: exact scientific observation freed from prejudice and superstition',
    crowleyQuote: {
      text: 'Mercury in Aquarius in Tiphareth: the perfect balance of all mental and moral faculties—the six swords unite their points at the centre of the Rose Cross, the very symbol of scientific truth.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Six of Swords)'
    },
    nietzscheQuote: {
      text: 'Convictions are more dangerous enemies of truth than lies.',
      author: 'Friedrich Knee-Ache',
      source: 'Human, All Too Human, Vol. I §483'
    },
    personalInsight:
      'Six clean blades converging on a scarlet Rose Cross in a pinwheel of geometric perfection—Tahuti’s favourite card, and the only orderly corner of Toronno.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Geometry of the Citadel Rose Cross',
      giverNpcId: 'npc_tahuti',
      locationId: 'citadel',
      locationType: 'building',
      x: -34,
      z: 84,
      summary:
        'High inside The Citadel, Tahuti calibrates six silver pointers onto a glowing Rose Cross, inviting Dillon to test pure Mercurial Science.',
      steps: [
        {
          id: 'swords_6_s1',
          description: 'Enter The Citadel on the Harbourfront precinct and consult Tahuti.',
          hint: 'Look up—you literally cannot miss the sixty-eight-unit obsidian needle.'
        },
        {
          id: 'swords_6_s2',
          description: 'Align all six planetary hilts to the single focal centre of Tiphareth.',
          hint: 'Bring sharp Fascination and objective Silence.'
        }
      ],
      requiredAspects: { fascination: 2, silence: 1 },
      chickenCost: 0,
      ritualName: 'Convergence upon the Rose Cross',
      ritualPrompt: 'Set aside every dogma and let the six points meet at the living ruby centre.',
      riddleQuestion:
        'Why is the Six of Swords (Mercury in Aquarius, Tiphareth) the supreme card of "Science" in the Thoth deck?',
      riddleChoices: [
        {
          label: 'Because it depicts six scientists rowing a leaky canoe across Lake Aleister.',
          correct: false,
          response:
            'Wrong deck! That is Rider-Waite’s ferryman, whereas Crowley’s Thoth Six of Swords is the geometric Rose Cross of Science.'
        },
        {
          label: 'Because Mercury hates Air signs and hides in Earth.',
          correct: false,
          response:
            'Mercury thrives in Aquarius: fixed, lucid, objective Air!'
        },
        {
          label: 'Because Mercury is powerfully dignified in Fixed Air (Aquarius) and balanced in Tiphareth, uniting all six blades impartially at the Rose Cross of exact, unprejudiced truth.',
          correct: true,
          response:
            'Tahuti’s ibis-stylus traces a luminous hexagram in midair. "Method of Science, Aim of Religion."'
        }
      ],
      coalbucketHintId: 'cb_swords_6'
    }
  },
  {
    id: 'swords_5',
    kind: 'minor',
    suit: 'swords',
    number: 5,
    romanOrRank: 'V',
    title: 'Five of Swords',
    subtitle: 'Defeat',
    sephirah: 5,
    world: 'yetzirah',
    astrology: 'Venus in Aquarius (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Five mismatched, chipped blades forming an inverted pentagram of wounded malice',
    magnetismPrinciple: 'Inverted Polarity & Ressentiment: intellect poisoned by petty spite and passive bitterness',
    crowleyQuote: {
      text: 'Venus in Aquarius in Geburah: intellect enfeebled by sentiment, turning into cowardly spite, malice, and the inverted pentagram of ignoble defeat.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Five of Swords)'
    },
    nietzscheQuote: {
      text: 'Distrust all in whom the impulse to punish is powerful.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On the Tarantulas'
    },
    personalInsight:
      'Five mismatched swords pointing down in bitter spite—like winning an argument on Disbar by nitpicking someone’s typo while nobody invites you to dinner.',
    primaryAspect: 'fascination',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'The Petty Spite of Yonge Street',
      giverNpcId: 'npc_barnaby',
      locationId: 'yonge_dundas',
      locationType: 'district',
      x: 44,
      z: -8,
      summary:
        'A bruised pamphleteer left five spiteful pamphlets shaped like an inverted star at Yonge-Dundas; Barnaby needs Dillon to neutralize their toxic ressentiment.',
      steps: [
        {
          id: 'swords_5_s1',
          description: 'Find Barnaby preaching amid the red haze of Yonge-Dundas.',
          hint: 'Head east along Dundas Street to Yonge.'
        },
        {
          id: 'swords_5_s2',
          description: 'Recognize cowardly intellectual spite without catching the contagion yourself.',
          hint: 'Bring Fascination and grounded Prima Materia.'
        }
      ],
      requiredAspects: { fascination: 1, matter: 1 },
      chickenCost: 0,
      ritualName: 'Disarming the Inverted Star',
      ritualPrompt: 'Refuse to trade petty insults; drop the five crooked hilts flat into the gutter.',
      riddleQuestion:
        'Barnaby adjusts his collar. "The Book of Lies check (consult Thelemapedia if needed): Chapter 25 is The Star Ruby (New Aeon Pentagram ritual). What ritual appears in Chapter 36 of The Book of Lies as the New Aeon Hexagram ritual?"',
      riddleChoices: [
        {
          label: 'The Mass of the Phoenix (Liber XLIV)',
          correct: false,
          response:
            'Barnaby shakes his head. "The Mass of the Phoenix is Chapter 44! Check The Book of Lies and try again."'
        },
        {
          label: 'The Star Sapphire (Liber XXXVI)',
          correct: true,
          response:
            'Barnaby laughs out loud. "Chapter 36, Liber XXXVI, exact! Take the Five of Swords."'
        },
        {
          label: 'The Bornless Ritual (Liber Samekh)',
          correct: false,
          response:
            '"Liber Samekh is Liber DCCC, not Chapter 36 of The Book of Lies! Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_5'
    }
  },
  {
    id: 'swords_4',
    kind: 'minor',
    suit: 'swords',
    number: 4,
    romanOrRank: 'IV',
    title: 'Four of Swords',
    subtitle: 'Truce',
    sephirah: 4,
    world: 'yetzirah',
    astrology: 'Jupiter in Libra (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Four hilts anchored at the corners of St. Andrew’s Cross sheathing their points in the forty-nine-petal Rose of Ma’at',
    magnetismPrinciple: 'Constructive Rest: deliberate suspension of hypnotic tension to restore equilibrium',
    crowleyQuote: {
      text: 'Jupiter in Libra in Chesed: a refuge from mental chaos—four swords sheathed in a great forty-nine-petalled Rose, signifying diplomatic convention and temporary truce.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Four of Swords)'
    },
    nietzscheQuote: {
      text: 'What is good? Everything that heightens the feeling of power in man, the will to power, power itself.',
      author: 'Friedrich Knee-Ache',
      source: 'The Antichrist §2'
    },
    personalInsight:
      'Four swords resting tip-to-tip inside a giant calm green rose—the sacred five-minute truce when Coalbucket steps away from his keyboard to refill his lukewarm tea.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Armistice of the Forty-Nine Petals',
      giverNpcId: 'npc_maat',
      locationId: 'osgoode_hall',
      locationType: 'building',
      x: -10,
      z: 14,
      summary:
        'Inside Osgoode Hall of Ma’at, two rival barrister-mages refuse to stop cross-examining each other until Dillon invokes the Four of Swords’ temporary Truce.',
      steps: [
        {
          id: 'swords_4_s1',
          description: 'Enter Osgoode Hall of Ma’at near Queen and University.',
          hint: 'Walk through the south portico beneath the green bronze glow.'
        },
        {
          id: 'swords_4_s2',
          description: 'Sheathe the four contending blades inside the Rose of Chesed so weary minds can recover.',
          hint: 'Bring Fascination and Silence to broker the armistice.'
        }
      ],
      requiredAspects: { fascination: 1, silence: 1 },
      chickenCost: 0,
      ritualName: 'Sheathing in the Rose of Chesed',
      ritualPrompt: 'Lay the four judicial blades gently around the forty-nine petals and call a recess.',
      riddleQuestion:
        'Lady Ma’at lowers her emerald sword tip. "Crowley bibliography check: Under what ironic Indian-sounding pseudonym did Crowley publish Eight Lectures on Yoga (Equinox Vol. III No. 4, 1939), divided into \'Yoga for Yahoos\' and \'Yoga for Yellowbellies\'?"',
      riddleChoices: [
        {
          label: 'Frater Perdurabo',
          correct: false,
          response:
            'Ma’at shakes her head. "Frater Perdurabo was his Golden Dawn Neophyte motto from 1898! Check his 1939 yoga lectures and try again."'
        },
        {
          label: 'Baphomet X°',
          correct: false,
          response:
            '"Baphomet was his O.T.O. title! Look for the comedic Sanskrit-style pseudonym from 1939 and try again."'
        },
        {
          label: 'Mahatma Guru Sri Paramahansa Shivaji',
          correct: true,
          response:
            'Ma’at taps her feather-gavel once. The courtroom falls blissfully silent, and the Four of Swords slides into your palm.'
        }
      ],
      coalbucketHintId: 'cb_swords_4'
    }
  },
  {
    id: 'swords_3',
    kind: 'minor',
    suit: 'swords',
    number: 3,
    romanOrRank: 'III',
    title: 'Three of Swords',
    subtitle: 'Sorrow',
    sephirah: 3,
    world: 'yetzirah',
    astrology: 'Saturn in Libra (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Binah’s Dark Sea of Isis-Nephthys pierced by the Great Sword of the Magician through a shattered rose',
    magnetismPrinciple: 'Severe Lucid Awakening: the painful tearing away of comforting hypnotic illusion',
    crowleyQuote: {
      text: 'Saturn in Libra in Binah: this is the dark, profound womb of Understanding—the Great Sea of Tears where the Rose of joy is pierced by the Great Sword of the Magician.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Three of Swords)'
    },
    nietzscheQuote: {
      text: 'Whoever fights monsters should see to it that in the process he does not become a monster. And if you gaze long enough into an abyss, the abyss will gaze back into you.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §146'
    },
    personalInsight:
      'Three sharp swords tearing open a crimson rose beneath storm clouds—melancholic, devastating, and somehow the most honest postcard ever printed about February in Toronno.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Pierced Rose of Binah',
      giverNpcId: 'npc_zarathustra',
      locationId: 'philosopher_cloister',
      locationType: 'building',
      x: -44,
      z: -48,
      summary:
        'Under the gothic arches of Philosopher’s Walk Cloister, Zarathustra meditates upon Saturn exalted in Libra—where existential Sorrow births true Understanding.',
      steps: [
        {
          id: 'swords_3_s1',
          description: 'Visit Zarathustra inside Philosopher’s Walk Cloister.',
          hint: 'Follow the lantern glow west of Queen’s Park.'
        },
        {
          id: 'swords_3_s2',
          description: 'Endure Binah’s sharp lucidity without fleeing into sentimental lies.',
          hint: 'Bring clear Fascination and deep Silence.'
        }
      ],
      requiredAspects: { fascination: 2, silence: 1 },
      chickenCost: 0,
      ritualName: 'Vigil of the Shattered Rose',
      ritualPrompt: 'Stand beneath the cloister rain and accept the clean cut that ends false comfort.',
      riddleQuestion:
        'Zarathustra checks his chalkboard. "Check Thelemapedia under A∴A∴: In Crowley’s One Star in Sight, what is the highest grade of the Order of the S.S. (Silver Star), attributed to Kether (10=1) above Magus (9=2) and Magister Templi (8=3)?"',
      riddleChoices: [
        {
          label: 'Ipsissimus (10=1)',
          correct: true,
          response:
            'Zarathustra lowers his hooded lantern. "10=1, the Crown of Kether! Take the Three of Swords."'
        },
        {
          label: 'Adeptus Exemptus (7=4)',
          correct: false,
          response:
            'Zarathustra shakes his head. "7=4 is the highest grade of the Second Order (R.C.) at Chesed! Check A∴A∴ on Thelemapedia and try again."'
        },
        {
          label: 'Philosophus (4=7)',
          correct: false,
          response:
            '"4=7 sits in Netzach in the Outer Order (G.D.)! Check A∴A∴ on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_3'
    }
  },
  {
    id: 'swords_2',
    kind: 'minor',
    suit: 'swords',
    number: 2,
    romanOrRank: 'II',
    title: 'Two of Swords',
    subtitle: 'Peace',
    sephirah: 2,
    world: 'yetzirah',
    astrology: 'Moon in Libra (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Twin blades of Ma’at crossing harmoniously through a five-petalled blue rose of geometric calm',
    magnetismPrinciple: 'Equilibrated Dual Polarity: opposing intellectual currents balanced into luminous stillness',
    crowleyQuote: {
      text: 'Moon in Libra in Chokmah: the violent energy of Swords is temporarily balanced—two equal blades crossed through a blue rose of five petals emitting pure geometric white light.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Two of Swords)'
    },
    nietzscheQuote: {
      text: 'It is not a lack of love, but a lack of friendship that makes unhappy marriages.',
      author: 'Friedrich Knee-Ache',
      source: 'Human, All Too Human, Vol. I §378'
    },
    personalInsight:
      'Two symmetrical blades resting cleanly across a radiant blue rose—rare proof that two opposing thoughts can share one skull without starting a fire.',
    primaryAspect: 'fascination',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'Equilibrium of the Blue Rose',
      giverNpcId: 'npc_maat',
      locationId: 'osgoode_hall',
      locationType: 'building',
      x: -10,
      z: 14,
      summary:
        'At Osgoode Hall of Ma’at, the scales have hovered within a millimetre of perfection; Ma’at asks Dillon to cross two equal blades through the blue rose of Peace.',
      steps: [
        {
          id: 'swords_2_s1',
          description: 'Step into Osgoode Hall of Ma’at and approach the emerald bench.',
          hint: 'Osgoode Hall sits just north of Queen Street along University.'
        },
        {
          id: 'swords_2_s2',
          description: 'Weigh thesis against antithesis until both blades glow with white Chokmah calm.',
          hint: 'Bring Fascination and Silence in equal measure.'
        }
      ],
      requiredAspects: { fascination: 1, silence: 1 },
      chickenCost: 0,
      ritualName: 'Crossing of the Twin Blades',
      ritualPrompt: 'Lay both edges cleanly across the blue rose without leaning a hair toward either side.',
      riddleQuestion:
        'Lady Ma’at balances both scales. "Hermetic Qabalah check (Liber 777): Which four suits of the Thoth Tarot correspond in exact order to Atziluth, Briah, Yetzirah, and Assiah?"',
      riddleChoices: [
        {
          label: 'Swords (Atziluth), Wands (Briah), Disks (Yetzirah), Cups (Assiah)',
          correct: false,
          response:
            'Ma’at shakes her head. "Check your Four Worlds and Elements on Thelemapedia and try again!"'
        },
        {
          label: 'Wands (Atziluth), Cups (Briah), Swords (Yetzirah), Disks (Assiah)',
          correct: true,
          response:
            'White pinwheel rays bloom across the marble courtroom. Ma’at inclines her feathered brow and awards the Two of Swords.'
        },
        {
          label: 'Cups (Atziluth), Swords (Briah), Wands (Yetzirah), Disks (Assiah)',
          correct: false,
          response:
            '"Atziluth is Fire (Wands), not Water! Check Qabalah on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_2'
    }
  },
  {
    id: 'swords_1',
    kind: 'minor',
    suit: 'swords',
    number: 1,
    romanOrRank: 'Ace',
    title: 'Ace of Swords',
    subtitle: 'Root of the Powers of Air',
    sephirah: 1,
    world: 'yetzirah',
    astrology: 'Root of Air (Kether of Yetzirah)',
    egyptianCorrespondence: 'The Crowned Emerald Sword of Tahuti piercing the 22-rayed diadem of the Logos inscribed ΘΕΛΗΜΑ',
    magnetismPrinciple: 'The Invoked Logos: pure penetrating clarity slicing every false trance in one stroke',
    crowleyQuote: {
      text: 'This card represents the invoked force of Air—the Sword of the Magus piercing the twenty-two-rayed Crown, inscribed with the Word of the Law: Thelema.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ace of Swords)'
    },
    nietzscheQuote: {
      text: 'The snake which cannot cast its skin has to die. As well the minds which are prevented from changing their opinions; they cease to be mind.',
      author: 'Friedrich Knee-Ache',
      source: 'Daybreak §573'
    },
    personalInsight:
      'A blazing emerald blade piercing a twenty-two-rayed golden crown with ΘΕΛΗΜΑ etched down the steel—literally the sharpest object in Toronno, including the Citadel spire.',
    primaryAspect: 'fascination',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Blade Inscribed Thelema',
      giverNpcId: 'npc_tahuti',
      locationId: 'citadel',
      locationType: 'building',
      x: -34,
      z: 84,
      summary:
        'At the base of The Citadel’s obsidian shaft, Tahuti holds forth the invoked Root of Air—a crowned emerald blade awaiting a mind sharp enough to cut illusion clean.',
      steps: [
        {
          id: 'swords_1_s1',
          description: 'Enter The Citadel on Harbourfront and greet Tahuti.',
          hint: 'Walk south down Spadina or University toward the colossal spire.'
        },
        {
          id: 'swords_1_s2',
          description: 'Pierce the clouds of Toronno’s false sleep with one clear stroke of the Logos.',
          hint: 'Bring strong Fascination and Will to claim Kether of Yetzirah.'
        }
      ],
      requiredAspects: { fascination: 2, will: 1 },
      chickenCost: 1,
      ritualName: 'Piercing the Twenty-Two-Rayed Crown',
      ritualPrompt: 'Speak a single true sentence free of self-deception and watch the emerald blade ignite.',
      riddleQuestion:
        'What Greek word is inscribed along the blade of Crowley’s Thoth Ace of Swords, and what do the 22 rays of its crown signify?',
      riddleChoices: [
        {
          label: 'TORONNO, piercing 22 delayed streetcars.',
          correct: false,
          response:
            'Funny, yet deeply inaccurate. Try the Greek word for Will and the 22 Atus!'
        },
        {
          label: 'THELEMA (ΘΕΛΗΜΑ, Will), piercing a 22-rayed crown corresponding to the 22 Hebrew letters and Major Arcana: invoked Air cutting away all illusion.',
          correct: true,
          response:
            'Green lightning leaps up the Citadel elevator shaft. Tahuti nods: "Cut cleanly, Dillon, never cruelly."'
        },
        {
          label: 'APATHY, piercing 10 leaden weights.',
          correct: false,
          response:
            'Not even close! The Ace of Swords blazes with ΘΕΛΗΜΑ and 22 luminous rays.'
        }
      ],
      coalbucketHintId: 'cb_swords_1'
    }
  },
  {
    id: 'swords_knight',
    kind: 'minor',
    suit: 'swords',
    number: 11,
    romanOrRank: 'Knight',
    title: 'Knight of Swords',
    subtitle: 'Fire of Air',
    sephirah: 2,
    world: 'atziluth',
    astrology: '21° Taurus to 20° Gemini (Fire of Air)',
    egyptianCorrespondence: 'Shu-Horus hurtling through spinning cloud-vortices with sword, poniard, and whirling propeller-crest',
    magnetismPrinciple: 'Tempestuous Suggestion: lightning-fast ideation sweeping every obstacle before it can object',
    crowleyQuote: {
      text: 'He represents the fiery part of Air: the wind, the storm—swift, fierce, clever, and relentless in pursuit of an idea, though apt to overlook the consequence of his speed.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Knight of Swords)'
    },
    nietzscheQuote: {
      text: 'Whoever climbs the highest mountains laughs at all tragic plays and tragic realities.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I: On Reading and Writing'
    },
    personalInsight:
      'Diving headlong on a maddened steed with a whirling wing-crest and two blades—the exact vibe of an espresso-fuelled cyclist cutting across Bay Street against a red light.',
    primaryAspect: 'fascination',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'Whirlwind Around the Obsidian Spire',
      giverNpcId: 'npc_tahuti',
      locationId: 'citadel',
      locationType: 'building',
      x: -34,
      z: 84,
      summary:
        'A gale of Fire-of-Air is spinning furiously around The Citadel’s upper decks; Tahuti challenges Dillon to catch its lightning logic mid-flight.',
      steps: [
        {
          id: 'swords_knight_s1',
          description: 'Confer with Tahuti inside The Citadel.',
          hint: 'Follow the howling drafts inside the Harbourfront tower.'
        },
        {
          id: 'swords_knight_s2',
          description: 'Match the Knight’s furious mental velocity without losing your footing.',
          hint: 'Bring high Fascination and Will.'
        }
      ],
      requiredAspects: { fascination: 2, will: 1 },
      chickenCost: 1,
      ritualName: 'Taming the Spinning Wing-Crest',
      ritualPrompt: 'Step into the draft and parry two rapid paradoxes without blinking.',
      riddleQuestion:
        'Tahuti spins his golden stylus. "Liber 777 arithmetic check: Beyond the 3 Mother Letters (Elements), how are the remaining 19 Hebrew letters divided between the Classical Planets and Zodiac Signs?"',
      riddleChoices: [
        {
          label: '10 Sephiroth Letters and 9 Elemental Letters',
          correct: false,
          response:
            'Tahuti shakes his ibis crest. "7 plus 12 equals 19! Check Qabalah on Thelemapedia and try again."'
        },
        {
          label: '12 Double Letters (Planets) and 7 Simple Letters (Zodiac)',
          correct: false,
          response:
            '"You swapped the counts! There are 7 Classical Planets and 12 Zodiac Signs. Try again."'
        },
        {
          label: '7 Double Letters (Classical Planets) and 12 Simple Letters (Zodiac Signs)',
          correct: true,
          response:
            'The Citadel wind snaps into a crisp salute, dropping the Knight of Swords right into your open hand.'
        }
      ],
      coalbucketHintId: 'cb_swords_knight'
    }
  },
  {
    id: 'swords_queen',
    kind: 'minor',
    suit: 'swords',
    number: 12,
    romanOrRank: 'Queen',
    title: 'Queen of Swords',
    subtitle: 'Water of Air',
    sephirah: 3,
    world: 'briah',
    astrology: '21° Virgo to 20° Libra (Water of Air)',
    egyptianCorrespondence: 'Ma’at-Nut enthroned on crystal clouds, holding aloft the severed bearded mask of stale convention',
    magnetismPrinciple: 'Crystalline Discernment: cool, unclouded lucidity severing sentimental glamour in one stroke',
    crowleyQuote: {
      text: 'She represents the watery part of Air—elasticity and power of transmission. She is the liberator of the mind, severing the mask of dead convention with crystal-clear perception.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Queen of Swords)'
    },
    nietzscheQuote: {
      text: 'The surest way to corrupt a youth is to instruct him to hold in higher esteem those who think alike than those who think differently.',
      author: 'Friedrich Knee-Ache',
      source: 'Daybreak §297'
    },
    personalInsight:
      'Sitting on clouds calmly holding a sword in one hand and a severed bearded mask in the other—basically Ma’at after someone tries to cite a fake bylaw in Osgoode Hall.',
    primaryAspect: 'fascination',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'Severance of the Bearded Mask',
      giverNpcId: 'npc_maat',
      locationId: 'osgoode_hall',
      locationType: 'building',
      x: -10,
      z: 14,
      summary:
        'Inside Osgoode Hall of Ma’at, a hollow bearded mask of bureaucratic hypocrisy keeps reciting endless disclaimers; Ma’at hands Dillon the blade of Water-of-Air.',
      steps: [
        {
          id: 'swords_queen_s1',
          description: 'Enter Osgoode Hall of Ma’at and inspect the floating crystal scales.',
          hint: 'Find Osgoode Hall at Queen and University.'
        },
        {
          id: 'swords_queen_s2',
          description: 'Slice cleanly through the hollow mask of dead convention without malice.',
          hint: 'Bring Fascination and cool Magnetic Fluid.'
        }
      ],
      requiredAspects: { fascination: 2, fluid: 1 },
      chickenCost: 1,
      ritualName: 'Stroke of the Crystal Crown',
      ritualPrompt: 'Draw one cold, precise line through the illusion and let the hollow mask fall away.',
      riddleQuestion:
        'Lady Ma’at sets down the crystal mask. "Crowley bibliography check: What are the four parts comprising Liber ABA (Book Four), Crowley’s magnum opus on Mysticism and Magick?"',
      riddleChoices: [
        {
          label: 'Part I Mysticism (Yoga), Part II Magick (Weapons), Part III Magick in Theory and Practice, Part IV The Law (The Equinox of the Gods)',
          correct: true,
          response:
            'The hollow mask shatters like frost-glass. Ma’at smiles coolly and presents the Queen of Swords.'
        },
        {
          label: 'Part I Liber AL, Part II Liber 777, Part III The Book of Lies, Part IV The Book of Thoth',
          correct: false,
          response:
            'Ma’at shakes her head. "Those are four separate books, not the four parts of Liber ABA! Check Thelemapedia and try again."'
        },
        {
          label: 'Part I Geomancy, Part II Enochian, Part III Alchemy, Part IV Astrology',
          correct: false,
          response:
            '"Wrong breakdown! Check Book Four / Liber ABA and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_queen'
    }
  },
  {
    id: 'swords_prince',
    kind: 'minor',
    suit: 'swords',
    number: 13,
    romanOrRank: 'Prince',
    title: 'Prince of Swords',
    subtitle: 'Air of Air',
    sephirah: 6,
    world: 'yetzirah',
    astrology: '21° Capricorn to 20° Aquarius (Air of Air)',
    egyptianCorrespondence: 'Shu’s airy chariot pulled by three unruly winged fairies while the Prince slices his own geometric webs',
    magnetismPrinciple: 'Pure Hyper-Lucid Ideation: brilliant intellect building and destroying theories faster than light',
    crowleyQuote: {
      text: 'He represents the airy part of Air—purely intellectual, full of brilliant ideas and designs, yet so restless that he destroys his own creations with a sickle almost as soon as he builds them.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Prince of Swords)'
    },
    nietzscheQuote: {
      text: 'A thinker sees his own actions as experiments and questions—as attempts to find out something. Success and failure are for him answers above all.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §41'
    },
    personalInsight:
      'Building geometric diagrams with one hand and immediately slashing them up with a sickle in the other—honestly feels like a live webcam feed of my own brain.',
    primaryAspect: 'fascination',
    quest: {
      questTitle: 'The Sickle of Self-Refutation',
      giverNpcId: 'npc_zarathustra',
      locationId: 'philosopher_cloister',
      locationType: 'building',
      x: -44,
      z: -48,
      summary:
        'Three unruly winged spirits are pulling Zarathustra’s chalkboard in opposite directions; only pure Air-of-Air can harness their brilliant chaos.',
      steps: [
        {
          id: 'swords_prince_s1',
          description: 'Enter Philosopher’s Walk Cloister and greet Zarathustra.',
          hint: 'Walk west of Queen’s Park into the gothic stone cloister.'
        },
        {
          id: 'swords_prince_s2',
          description: 'Hold pure Aquarian intellect steady long enough to finish one single thought.',
          hint: 'Three points of pure Fascination are required.'
        }
      ],
      requiredAspects: { fascination: 3 },
      chickenCost: 1,
      ritualName: 'Reining the Three Winged Fancies',
      ritualPrompt: 'Sheathe the sickle for ten seconds and let one brilliant theorem actually survive.',
      riddleQuestion:
        'Zarathustra pauses beside the stone pillar. "Thoth Tarot trivia check: How many distinct versions of Atu I (The Magus) did Lady Frieda Harris paint for Crowley before he selected the acrobatic golden Tahuti in the caduceus?"',
      riddleChoices: [
        {
          label: 'One single version painted in 1938',
          correct: false,
          response:
            'Zarathustra shakes his head. "She painted multiple variants of Atu I! Check Thoth Tarot lore and try again."'
        },
        {
          label: 'Three distinct versions',
          correct: true,
          response:
            'The three chalk-diagrams snap into one radiant star. Zarathustra laughs: "Three versions, and only one chosen for the deck! Take the Prince of Swords."'
        },
        {
          label: 'Twelve versions, one for each zodiac sign',
          correct: false,
          response:
            '"Too many! Look for a smaller number of Atu I variants and try again."'
        }
      ],
      coalbucketHintId: 'cb_swords_prince'
    }
  },
  {
    id: 'swords_princess',
    kind: 'minor',
    suit: 'swords',
    number: 14,
    romanOrRank: 'Princess',
    title: 'Princess of Swords',
    subtitle: 'Earth of Air',
    sephirah: 10,
    world: 'assiah',
    astrology: 'Earth of Air — Throne of the Ace of Swords (Quadrant of the Heavens around the North Pole)',
    egyptianCorrespondence: 'Medusa-crowned Valkyrie of Ma’at hacking through smoky altars with grounded, rebellious wit',
    magnetismPrinciple: 'Iconoclastic Realism: Earth anchoring Air so abstract theories are forced to survive real-world impact',
    crowleyQuote: {
      text: 'She represents the earthy part of Air, the fixation of the volatile; she brings ideas down into matter, fiercely smashing the smoky altars of superstition and hypocrisy.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Princess of Swords)'
    },
    nietzscheQuote: {
      text: 'There are more idols in the world than there are realities: that is my "evil eye" for this world; that is also my "evil ear."',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Preface'
    },
    personalInsight:
      'Wearing a Medusa helmet and hacking apart a smoky museum altar—basically Brenda in the ROM Vault whenever an academic tries to mislabel an Egyptian stele.',
    primaryAspect: 'fascination',
    secondaryAspect: 'matter',
    quest: {
      questTitle: 'Iconoclast of the Crystal Vault',
      giverNpcId: 'npc_brenda',
      locationId: 'rom_vault',
      locationType: 'building',
      x: -10,
      z: -74,
      summary:
        'Inside the ROM Crystal Vault, Brenda has caught a fraudulent Victorian display case pumping fake mystical smoke; she invites Dillon to smash it with Earth-of-Air precision.',
      steps: [
        {
          id: 'swords_princess_s1',
          description: 'Enter the ROM Crystal Vault on Bloor Street and speak with Brenda.',
          hint: 'Walk north up University Avenue to the jagged black crystal prism.'
        },
        {
          id: 'swords_princess_s2',
          description: 'Bring sharp Air down into solid Earth to cut away bogus academic smoke.',
          hint: 'Combine Fascination with solid Prima Materia.'
        }
      ],
      requiredAspects: { fascination: 2, matter: 1 },
      chickenCost: 1,
      ritualName: 'Shattering the Smoky Altar',
      ritualPrompt: 'Strike the bogus glass placard once and watch the counterfeit fog evaporate.',
      riddleQuestion:
        'Priestess Brenda taps a glass vitrine. "Thoth Tarot precision check: Crowley replaced six traditional Major Arcana titles in The Book of Thoth. Which list gives his exact six replacements for High Priestess, Justice, Strength, Temperance, Judgement, and World?"',
      riddleChoices: [
        {
          label: 'Sibyl, Law, Fortitude, Alchemy, Resurrection, and Cosmos',
          correct: false,
          response:
            'Brenda shakes her head. "None of those are Crowley’s Atu titles! Check Thoth Tarot on Thelemapedia and try again."'
        },
        {
          label: 'Priestess, Equity, Power, Synthesis, Awakening, and Earth',
          correct: false,
          response:
            '"Close on Priestess, wrong on the other five! Check Thoth Tarot on Thelemapedia and try again."'
        },
        {
          label: 'Priestess, Adjustment, Lust, Art, The Aeon, and The Universe',
          correct: true,
          response:
            'Brenda fist-bumps the air as the bogus museum plaque crumbles. "No fake Thoth nomenclature on my watch!"'
        }
      ],
      coalbucketHintId: 'cb_swords_princess'
    }
  },
  // =========================================================================
  // SUIT OF DISKS — EARTH / ASSIAH (Sephiroth 10 -> 1, then Four Worlds)
  // =========================================================================
  {
    id: 'disks_10',
    kind: 'minor',
    suit: 'disks',
    number: 10,
    romanOrRank: 'X',
    title: 'Ten of Disks',
    subtitle: 'Wealth',
    sephirah: 10,
    world: 'assiah',
    astrology: 'Mercury in Virgo (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Ten engraved coins of Seb arranged upon the Tree of Life, with Mercury’s great golden Disk shining at Malkuth',
    magnetismPrinciple: 'Coagulated Circulation: material energy saved from stagnation only by Mercurial intelligence and free exchange',
    crowleyQuote: {
      text: 'Mercury in Virgo in Malkuth: the last of all the small cards—wealth accumulated to its utmost limit, yet warned by Mercury that hoarded gold turns to dead mud unless kept in intelligent circulation.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ten of Disks)'
    },
    nietzscheQuote: {
      text: 'That which is great in man is that he is a bridge and not an end.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §4'
    },
    personalInsight:
      'Ten elaborate alchemical coins arranged as the Tree of Life—the exact wealth Bay Street bankers dream about while stepping over ankle-deep crimson puddles in Italian loafers.',
    primaryAspect: 'matter',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Ten Obsidian Bullion Coins',
      giverNpcId: 'npc_shiva_broker',
      locationId: 'financial',
      locationType: 'district',
      x: 16,
      z: 46,
      summary:
        'In the Bay Street Obsidian Necropolis, the Shiva Broker has stacked ten inscribed Disks into the Tree of Life, daring Dillon to circulate Wealth before it petrifies.',
      steps: [
        {
          id: 'disks_10_s1',
          description: 'Walk to Bay Street south of King and meet the Shiva Broker.',
          hint: 'Look among the black granite financial spires east of University.'
        },
        {
          id: 'disks_10_s2',
          description: 'Prove that Mercury’s circulation—not stagnant hoarding—keeps Malkuth Wealth alive.',
          hint: 'Bring Prima Materia and Mercurial Fascination.'
        }
      ],
      requiredAspects: { matter: 1, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Circulation of the Ten Engraved Disks',
      ritualPrompt: 'Flip the great Mercurial coin at Malkuth so the entire Tree of bullion chimes.',
      riddleQuestion:
        'The Shiva-Broker holds up ten coins. "Liber 777 check (consult Thelemapedia under Liber 777): On its title page, what two Hebrew phrases from Sefer Yetzirah and Qabalah both sum to 777, equating the Spirit of the Living Gods with the World of Shells?"',
      riddleChoices: [
        {
          label: 'Achath Ruach Elohim Chayyim ("One is the Spirit of the Living Gods") and Olam ha-Qelippoth ("World of Shells")',
          correct: true,
          response:
            'Ten golden glyphs chime across the granite plaza. "777 balanced cleanly to the last Hebrew letter," smirks the Broker.'
        },
        {
          label: 'Eheieh Asher Eheieh ("I Am That I Am") and Adonai ha-Aretz',
          correct: false,
          response:
            'The Broker shakes his head. "Eheieh Asher Eheieh equals 543! Check Liber 777 on Thelemapedia and try again."'
        },
        {
          label: 'Bereshit Elohim ("In the Beginning, Elohim") and Shemhamphorasch',
          correct: false,
          response:
            '"Bereshit Elohim equals 999! Look up 777 and try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_10'
    }
  },
  {
    id: 'disks_9',
    kind: 'minor',
    suit: 'disks',
    number: 9,
    romanOrRank: 'IX',
    title: 'Nine of Disks',
    subtitle: 'Gain',
    sephirah: 9,
    world: 'assiah',
    astrology: 'Venus in Virgo (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Hathor’s three central magical Disks surrounded by six fruitful spheres of Yesod',
    magnetismPrinciple: 'Magnetic Attraction of Fortune: gracious Venusian sympathy drawing material reward without strain',
    crowleyQuote: {
      text: 'Venus in Virgo in Yesod: good luck attending material affairs, favour and popularity—three central Disks ringed by six orbiting spheres in graceful equilibrium.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Nine of Disks)'
    },
    nietzscheQuote: {
      text: 'I want to learn more and more to see as beautiful what is necessary in things; then I shall be one of those who make things beautiful.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §276'
    },
    personalInsight:
      'Nine spinning golden spheres floating inside an equilateral triangle—like checking your coat pocket on Bay Street and discovering two crisp bills and a completely dry napkin.',
    primaryAspect: 'matter',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'Dividends of the Three-Fold Triangle',
      giverNpcId: 'npc_shiva_broker',
      locationId: 'financial',
      locationType: 'district',
      x: 16,
      z: 46,
      summary:
        'The Shiva Broker is auditing a sudden windfall of nine orbiting Disks on Bay Street, inviting Dillon to accept Gain with Venusian elegance.',
      steps: [
        {
          id: 'disks_9_s1',
          description: 'Find the Shiva Broker amid the obsidian towers of the Financial District.',
          hint: 'Walk along Bay Street between King and Front.'
        },
        {
          id: 'disks_9_s2',
          description: 'Attract Yesod’s material fortune through gracious symmetry rather than anxious grasping.',
          hint: 'Combine Prima Materia with smooth Magnetic Fluid.'
        }
      ],
      requiredAspects: { matter: 1, fluid: 1 },
      chickenCost: 0,
      ritualName: 'Orbit of the Nine Golden Spheres',
      ritualPrompt: 'Set the three central Disks spinning inside the triangle until the outer six fall effortlessly into orbit.',
      riddleQuestion:
        'The Shiva-Broker spins a golden disk. "A∴A∴ bibliography check (check Thelemapedia under A∴A∴ or Equinox I:1): In which official publication class are immutable Thelemic Holy Books like Liber AL vel Legis and Liber VII placed, forbidden to be altered even in punctuation?"',
      riddleChoices: [
        {
          label: 'Class E (public announcements)',
          correct: false,
          response:
            'The Broker sighs. "Class E covers public manifests and announcements! Check the A∴A∴ publication classes and try again."'
        },
        {
          label: 'Class A',
          correct: true,
          response:
            'The Broker flicks a luminous brass Disk cleanly through the mist into your palm.'
        },
        {
          label: 'Class D (official instructions)',
          correct: false,
          response:
            '"Class D contains official rituals and instructions, not immutable Class A scripture! Try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_9'
    }
  },
  {
    id: 'disks_8',
    kind: 'minor',
    suit: 'disks',
    number: 8,
    romanOrRank: 'VIII',
    title: 'Eight of Disks',
    subtitle: 'Prudence',
    sephirah: 8,
    world: 'assiah',
    astrology: 'Sun in Virgo (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Eight flower-buds arranged in the geomantic figure Populus upon a tree tended under the quiet autumn Sun of Hod',
    magnetismPrinciple: 'Patient Germination: steady, unhurried attention allowing buried seeds to mature undisturbed',
    crowleyQuote: {
      text: 'The Sun in Virgo in Hod: the card signifies intelligence lovingly applied to material matters—patient husbandry, craftsmanship, and the quiet prudence that knows when to wait.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Eight of Disks)'
    },
    nietzscheQuote: {
      text: 'The great epochs of our life come when we gain the courage to rechristen our evil as what is best in us.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §116'
    },
    personalInsight:
      'Eight delicate Disk-flowers tucked neatly inside protective leaves—basically the Foreman inspecting every single black hood-stitch with a brass magnifying glass.',
    primaryAspect: 'matter',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Eight Carefully Stitched Disks',
      giverNpcId: 'npc_foreman',
      locationId: 'sweatshop',
      locationType: 'building',
      x: -66,
      z: 42,
      summary:
        'Inside the Spadina Sweatshop, the Foreman refuses to let Dillon rush a single hem until he masters the patient craft of Sun in Virgo.',
      steps: [
        {
          id: 'disks_8_s1',
          description: 'Report to the Foreman inside the Spadina Wizard-Overgarment Sweatshop.',
          hint: 'Step back through the east doorway on Spadina Avenue.'
        },
        {
          id: 'disks_8_s2',
          description: 'Apply patient Hod-intelligence to eight tiny golden button-disks without rushing.',
          hint: 'Bring Prima Materia and patient Silence.'
        }
      ],
      requiredAspects: { matter: 1, silence: 1 },
      chickenCost: 0,
      ritualName: 'Hemming the Eight Buds of Populus',
      ritualPrompt: 'Thread the needle slowly—eight exact stitches, zero panic, zero sloppy knots.',
      riddleQuestion:
        'Why is the Eight of Disks (Sun in Virgo, Hod) illustrated as a quiet tree protecting eight budding flowers?',
      riddleChoices: [
        {
          label: 'Because Virgo loves reckless gambling and sudden explosions.',
          correct: false,
          response:
            'Virgo is the polar opposite of reckless gambling! Think quiet, meticulous prudence.'
        },
        {
          label: 'Because trees do not grow in Earth signs.',
          correct: false,
          response:
            'Earth signs practically invented trees! Look closer at Sun in Virgo.'
        },
        {
          label: 'Because Hod’s precision and the Sun in Virgo signify patient Prudence: careful craftsmanship and wise husbandry waiting for the right harvest.',
          correct: true,
          response:
            'The Foreman inspects your stitches, grunts in rare approval, and slides the Eight of Disks onto the cutting bench.'
        }
      ],
      coalbucketHintId: 'cb_disks_8'
    }
  },
  {
    id: 'disks_7',
    kind: 'minor',
    suit: 'disks',
    number: 7,
    romanOrRank: 'VII',
    title: 'Seven of Disks',
    subtitle: 'Failure',
    sephirah: 7,
    world: 'assiah',
    astrology: 'Saturn in Taurus (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Seven leaden Geomantic disks of Rubeus hanging dead upon a withered vine in Netzach',
    magnetismPrinciple: 'Inertia of Lead: fearful passivity smothering earthly vitality before action even begins',
    crowleyQuote: {
      text: 'Saturn in Taurus in Netzach: everything is sunk in sloth and gloom—seven heavy leaden coins arranged like the geomantic figure Rubeus, signifying labour abandoned and fear of effort.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Seven of Disks)'
    },
    nietzscheQuote: {
      text: 'The poison of which weaker natures perish strengthens the strong—nor do they call it poison.',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §19'
    },
    personalInsight:
      'Seven dull lead coins dangling off a sickly indigo vine—like the shelf of expired "Guaranteed Instant Levitation Wax" gathering dust behind the Kensington Quack’s counter.',
    primaryAspect: 'matter',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Seven Leaden Refunds',
      giverNpcId: 'npc_quack',
      locationId: 'wax_foundry',
      locationType: 'building',
      x: -44,
      z: -14,
      summary:
        'At the Kensington Wax-Foundry, the Quack’s seven patented leaden "Prosperity Disks" have corroded into textbook Saturn-in-Taurus Failure.',
      steps: [
        {
          id: 'disks_7_s1',
          description: 'Enter the Kensington Wax-Foundry & Arcane Supplies north of Dundas.',
          hint: 'Look for the glowing amber shopfront in Kensington Market.'
        },
        {
          id: 'disks_7_s2',
          description: 'Break Saturn’s leaden inertia by refusing to worship sunk costs.',
          hint: 'Bring Prima Materia and decisive Will to scrap the seven dead coins.'
        }
      ],
      requiredAspects: { matter: 1, will: 1 },
      chickenCost: 1,
      ritualName: 'Melting the Seven Leaden Disks',
      ritualPrompt: 'Toss the corroded coins back into the wax-kettle and laugh at yesterday’s failure.',
      riddleQuestion:
        'Why do the seven tarnished Disks of the Thoth Seven of Disks (Saturn in Taurus, Netzach) signify "Failure"?',
      riddleChoices: [
        {
          label: 'Because Saturn’s leaden weight in slow Taurus inside passive Netzach freezes labour into hopeless sloth, expecting defeat before striking a blow.',
          correct: true,
          response:
            'The Quack sighs and sweeps the lead filings away. "Alright, alright, the levitation wax was mostly lard. Take the card."'
        },
        {
          label: 'Because seven is universally unlucky in every Tarot suit.',
          correct: false,
          response:
            'Not true: the Seven of Wands is Valour! Here it is specifically Saturn bogging down Taurus in Netzach.'
        },
        {
          label: 'Because Jupiter in Capricorn is too generous.',
          correct: false,
          response:
            'Jupiter in Capricorn is the Two of Disks (Change), not Saturn in Taurus!'
        }
      ],
      coalbucketHintId: 'cb_disks_7'
    }
  },
  {
    id: 'disks_6',
    kind: 'minor',
    suit: 'disks',
    number: 6,
    romanOrRank: 'VI',
    title: 'Six of Disks',
    subtitle: 'Success',
    sephirah: 6,
    world: 'assiah',
    astrology: 'Moon in Taurus (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'Six planetary Disks orbiting the central Rose Cross of Tiphareth under the exalted Moon of Hathor',
    magnetismPrinciple: 'Solar-Lunar Equilibrium in Matter: harmonious circulation of earthly gifts without arrogance or scarcity',
    crowleyQuote: {
      text: 'The Moon is exalted in Taurus in Tiphareth: the six planetary Disks revolve in perfect harmony around the central Rose Cross—material success balanced and transient, never permanent unless kept flowing.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Six of Disks)'
    },
    nietzscheQuote: {
      text: 'The noble soul has reverence for itself.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §287'
    },
    personalInsight:
      'Six glowing planetary coins ringing a forty-nine-petal Rose Cross—a rare moment of Tipharethic Success where every bill is paid and the chicken is still warm.',
    primaryAspect: 'matter',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'The Six Planetary Offerings',
      giverNpcId: 'npc_friar_vau',
      locationId: 'st_james_nave',
      locationType: 'building',
      x: 62,
      z: 40,
      summary:
        'Inside St. James Secret Nave, Friar Vau aligns six planetary bronze Disks around the golden floor-cross, celebrating the Moon’s exaltation in Taurus.',
      steps: [
        {
          id: 'disks_6_s1',
          description: 'Enter St. James Secret Nave at King and Church and greet Friar Vau.',
          hint: 'Look for the towering dark spire east of Yonge.'
        },
        {
          id: 'disks_6_s2',
          description: 'Harmonize the exalted Moon in Taurus with Tiphareth’s central sun-cross.',
          hint: 'Bring Prima Materia and gentle Magnetic Fluid.'
        }
      ],
      requiredAspects: { matter: 2, fluid: 1 },
      chickenCost: 0,
      ritualName: 'Orbit of the Six Planetary Disks',
      ritualPrompt: 'Place the six bronze spheres in a clean ring around the rose and let the nave’s chord bloom.',
      riddleQuestion:
        'Friar Vau traces the golden floor-cross. "Thoth Tarot detail check: How many petals does the central Rose Cross have on both the Four of Swords and the Six of Disks (representing seven times seven)?"',
      riddleChoices: [
        {
          label: '22 petals',
          correct: false,
          response:
            'Friar Vau shakes his head. "22 is the Hebrew alphabet! Multiply 7 by 7 and try again."'
        },
        {
          label: '32 petals',
          correct: false,
          response:
            '"32 is the sum of Sephiroth and Paths! Check the Seven-by-Seven Rose Cross in The Book of Thoth and try again."'
        },
        {
          label: '49 petals',
          correct: true,
          response:
            'Six warm bronze reflections dance up the cathedral pillars. Friar Vau blesses your shroud-pocket with the Six of Disks.'
        }
      ],
      coalbucketHintId: 'cb_disks_6'
    }
  },
  {
    id: 'disks_5',
    kind: 'minor',
    suit: 'disks',
    number: 5,
    romanOrRank: 'V',
    title: 'Five of Disks',
    subtitle: 'Worry',
    sephirah: 5,
    world: 'assiah',
    astrology: 'Mercury in Taurus (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'Five interlocked cog-disks of the Hindu Tattvas jammed in an inverted pentagram of earthy strain',
    magnetismPrinciple: 'Nervous Mechanical Friction: rapid Mercurial anxiety grinding against heavy Taurean inertia',
    crowleyQuote: {
      text: 'Mercury in Taurus in Geburah: intellect applied to heavy material labour—five cog-wheeled Disks arranged as an inverted pentagram, producing intense strain, paralysis, and grinding worry.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Five of Disks)'
    },
    nietzscheQuote: {
      text: 'All truly great thoughts are conceived while walking.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, Maxims and Arrows §34'
    },
    personalInsight:
      'Five heavy gear-wheels grinding to a halt in an inverted pentagram—precisely the sound of my rent calculation running on three hours of sleep.',
    primaryAspect: 'matter',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Five Jammed Wax-Gears',
      giverNpcId: 'npc_quack',
      locationId: 'wax_foundry',
      locationType: 'building',
      x: -44,
      z: -14,
      summary:
        'Five brass Tattva-gears inside the Kensington Wax-Foundry have locked up under overdue invoices, radiating Mercury-in-Taurus Worry all down Kensington Avenue.',
      steps: [
        {
          id: 'disks_5_s1',
          description: 'Visit the Quack inside the Kensington Wax-Foundry.',
          hint: 'Step into the crooked wax-bazaar west of Spadina and north of Dundas.'
        },
        {
          id: 'disks_5_s2',
          description: 'Unjam the five grinding cog-disks by stepping back from frantic mental accounting.',
          hint: 'Bring Prima Materia and clear Fascination.'
        }
      ],
      requiredAspects: { matter: 1, fascination: 1 },
      chickenCost: 0,
      ritualName: 'Unjamming the Five Tattva Wheels',
      ritualPrompt: 'Stop forcing the frozen brass teeth; grease the axle and let slow Earth move at Earth’s pace.',
      riddleQuestion:
        'The Quack taps a jammed wax-gear. "Liber 777 check (consult Thelemapedia under Liber 777): Because 22 Hebrew letters already assign Shin to Fire and Tau to Saturn, what two supplemental rows does Liber 777 add so pure Spirit and pure Earth stay distinct?"',
      riddleChoices: [
        {
          label: 'Paths 31-bis (Spirit) and 32-bis (Earth)',
          correct: true,
          response:
            'With a sharp metallic clunk, the five wax-gears spin freely again. The Quack exhales and tosses you the Five of Disks.'
        },
        {
          label: 'Paths 0-bis (Air) and 1-bis (Water)',
          correct: false,
          response:
            'The Quack shakes his head. "Air already has Path 11 (Aleph) and Water already has Path 23 (Mem)! Check Liber 777 and try again."'
        },
        {
          label: 'Paths 11-bis (Da’ath) and 22-bis (Malkuth)',
          correct: false,
          response:
            '"Not 11-bis or 22-bis! Look at the bottom two paths (31 and 32) on Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_5'
    }
  },
  {
    id: 'disks_4',
    kind: 'minor',
    suit: 'disks',
    number: 4,
    romanOrRank: 'IV',
    title: 'Four of Disks',
    subtitle: 'Power',
    sephirah: 4,
    world: 'assiah',
    astrology: 'Sun in Capricorn (3rd Decan, 20°–30°)',
    egyptianCorrespondence: 'Four crenellated square fortress-turrets guarding the central elemental stronghold of Chesed',
    magnetismPrinciple: 'Fortified Material Base: solid, law-bound consolidation of Earthly sovereignty',
    crowleyQuote: {
      text: 'The Sun in Capricorn in Chesed: a mighty fortress of four square Disks inscribed with the four elements—law, order, consolidated earthly power, solid yet strictly bounded.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Four of Disks)'
    },
    nietzscheQuote: {
      text: 'He who cannot obey himself will be commanded. That is the nature of living creatures.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On Self-Overcoming'
    },
    personalInsight:
      'A literal top-down blueprint of a four-towered stone castle—Casa Loma might as well have sued Lady Frieda Harris for copyright infringement.',
    primaryAspect: 'matter',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'Keystone of the Four Square Turrets',
      giverNpcId: 'npc_tzaddi',
      locationId: 'casa_loma',
      locationType: 'building',
      x: -66,
      z: -102,
      summary:
        'Lord Tzaddi’s obsidian fortress mirrors the Four of Disks down to its last parapet; he asks Dillon to lock the four elemental corners of Capricorn Power.',
      steps: [
        {
          id: 'disks_4_s1',
          description: 'Climb Davenport Ridge and enter Casa Loma Obsidian Bastion.',
          hint: 'Walk north of Bloor along Spadina to the crenellated summit.'
        },
        {
          id: 'disks_4_s2',
          description: 'Anchor the four square elemental turrets of Chesed without letting fortress walls become a prison.',
          hint: 'Bring Prima Materia and firm Will.'
        }
      ],
      requiredAspects: { matter: 2, will: 1 },
      chickenCost: 0,
      ritualName: 'Locking the Four Elemental Turrets',
      ritualPrompt: 'Set Fire, Water, Air, and Earth squarely into the four corner bastions of stone.',
      riddleQuestion:
        'Lord Tzaddi taps the obsidian parapet. "Stele of Revealing check (consult Thelemapedia under The Book of the Law): Which two Egyptologists prepared the canonical English translation of the Stele of Ankh-af-na-khonsu printed by Crowley in The Equinox Vol. I No. 7 (1912)?"',
      riddleChoices: [
        {
          label: 'Howard Carter and Lord Carnarvon',
          correct: false,
          response:
            'Tzaddi frowns. "Carter and Carnarvon opened Tutankhamun’s tomb in 1922! Check the Stele translation of 1912 and try again."'
        },
        {
          label: 'Alan Gardiner and Battiscombe Gunn',
          correct: true,
          response:
            'The obsidian battlements rumble solidly beneath your feet. Lord Tzaddi salutes and hands over the Four of Disks.'
        },
        {
          label: 'E. A. Wallis Budge and Flinders Petrie',
          correct: false,
          response:
            '"Famous Victorian Egyptologists, yes, but not the pair who translated the Stele for Equinox I:7! Try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_4'
    }
  },
  {
    id: 'disks_3',
    kind: 'minor',
    suit: 'disks',
    number: 3,
    romanOrRank: 'III',
    title: 'Three of Disks',
    subtitle: 'Works',
    sephirah: 3,
    world: 'assiah',
    astrology: 'Mars in Capricorn (2nd Decan, 10°–20°)',
    egyptianCorrespondence: 'The Three-Sided Pyramid of Binah resting upon the three alchemical wheels of Sulfur, Mercury, and Salt',
    magnetismPrinciple: 'Constructive Crystallization: exalted Martian drive forged into durable Binah craftsmanship',
    crowleyQuote: {
      text: 'Mars is exalted in Capricorn in Binah: the constructive force of Mars directed into solid material creation—a great pyramid resting upon the three wheels of Sulfur, Mercury, and Salt.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Three of Disks)'
    },
    nietzscheQuote: {
      text: 'The secret of realizing the greatest fruitfulness and the greatest enjoyment of existence is: to live dangerously! Build your cities on the slopes of Vesuvius!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science §283'
    },
    personalInsight:
      'A glowing three-sided pyramid forged over Sulfur, Mercury, and Salt—even a twelve-hour shift stitching wizard overgarments feels noble when Mars is exalted in Capricorn.',
    primaryAspect: 'matter',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Alchemical Loom of Spadina',
      giverNpcId: 'npc_foreman',
      locationId: 'sweatshop',
      locationType: 'building',
      x: -66,
      z: 42,
      summary:
        'The Foreman’s three industrial treadle-wheels—stamped Sulfur, Mercury, and Salt—are finally turning in rhythm; he challenges Dillon to finish one true Work of art.',
      steps: [
        {
          id: 'disks_3_s1',
          description: 'Enter the Spadina Wizard-Overgarment Sweatshop and inspect the three brass treadle-wheels.',
          hint: 'Walk into the loft west of Spadina Avenue.'
        },
        {
          id: 'disks_3_s2',
          description: 'Channel Mars exalted in Capricorn into disciplined, constructive material craft.',
          hint: 'Bring Prima Materia and focused Will.'
        }
      ],
      requiredAspects: { matter: 1, will: 1 },
      chickenCost: 0,
      ritualName: 'Raising the Three-Wheeled Pyramid',
      ritualPrompt: 'Press the Sulfur, Mercury, and Salt pedals in clean threefold time until the cloak stitches itself in gold.',
      riddleQuestion:
        'Foreman Malachi taps his ruler. "Book of Thoth alchemy check: Crowley assigns the three classical alchemical principles (Mercury, Salt, and Sulfur) to which three Major Arcana?"',
      riddleChoices: [
        {
          label: 'Mercury = The Fool (0), Salt = The Hermit (IX), Sulfur = The Tower (XVI)',
          correct: false,
          response:
            'The Foreman shakes his head. "Look at the early Major trumps crowned with eagles and planetary titles! Try again."'
        },
        {
          label: 'Mercury = The Chariot (VII), Salt = Adjustment (VIII), Sulfur = Art (XIV)',
          correct: false,
          response:
            '"Art fuses alchemy in Sagittarius, yet the three principles belong to I, III, and IV! Try again."'
        },
        {
          label: 'Mercury = The Magus (I), Salt = The Empress (III), Sulfur = The Emperor (IV)',
          correct: true,
          response:
            'The three treadle-wheels hum in flawless harmony. The Foreman actually smiles for half a second and hands you the Three of Disks.'
        }
      ],
      coalbucketHintId: 'cb_disks_3'
    }
  },
  {
    id: 'disks_2',
    kind: 'minor',
    suit: 'disks',
    number: 2,
    romanOrRank: 'II',
    title: 'Two of Disks',
    subtitle: 'Change',
    sephirah: 2,
    world: 'assiah',
    astrology: 'Jupiter in Capricorn (1st Decan, 0°–10°)',
    egyptianCorrespondence: 'The Crowned Green Ouroboros Serpent looping in a figure-eight around two Yin-Yang elemental wheels',
    magnetismPrinciple: 'Perpetual Polar Alternation: harmonious oscillation proving that Change is the sole support of stability',
    crowleyQuote: {
      text: 'Jupiter in Capricorn in Chokmah: Change is the support of stability! The crowned serpent bites its own tail in a figure of eight around two Taoist wheels of the four elements.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Two of Disks)'
    },
    nietzscheQuote: {
      text: 'Everything goes, everything comes back; eternally rolls the wheel of being.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part III: The Convalescent §2'
    },
    personalInsight:
      'A crowned green snake juggling two spinning Yin-Yang wheels—pretty much how the Kensington Quack juggles beeswax, lodestones, and suspiciously warm unfeathered drumsticks.',
    primaryAspect: 'matter',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'Juggling the Crowned Ouroboros',
      giverNpcId: 'npc_quack',
      locationId: 'wax_foundry',
      locationType: 'building',
      x: -44,
      z: -14,
      summary:
        'A green wax serpent inside the Kensington Wax-Foundry has swallowed its own tail and begun spinning two Yin-Yang medallions; the Quack wants Dillon to keep the rhythm alive.',
      steps: [
        {
          id: 'disks_2_s1',
          description: 'Enter the Kensington Wax-Foundry & Arcane Supplies and greet the Quack.',
          hint: 'Head to Kensington Market north of Dundas.'
        },
        {
          id: 'disks_2_s2',
          description: 'Embrace Chokmah’s perpetual alternation so Earth stays supple instead of brittle.',
          hint: 'Bring Prima Materia and adaptable Magnetic Fluid.'
        }
      ],
      requiredAspects: { matter: 1, fluid: 1 },
      chickenCost: 1,
      ritualName: 'Dance of the Figure-Eight Serpent',
      ritualPrompt: 'Toss the two painted medallions in a smooth infinity loop without freezing up.',
      riddleQuestion:
        'The Quack tosses two brass medallions. "The Book of Lies gematria check: What is the Hebrew numerical value of NOX (Nun-Ayin-Tzaddi, the Night of Pan), symbolizing the dissolution of the Dyad into Zero?"',
      riddleChoices: [
        {
          label: '210',
          correct: true,
          response:
            'The green serpent winks and coils cleanly into the gold-rimmed Two of Disks.'
        },
        {
          label: '93',
          correct: false,
          response:
            'The Quack protests: "93 is Thelema and Agape! Add Nun (50) + Ayin (70) + Tzaddi (90) and try again."'
        },
        {
          label: '418',
          correct: false,
          response:
            '"418 is Abrahadabra! Sum Nun (50), Ayin (70), and Tzaddi (90) and try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_2'
    }
  },
  {
    id: 'disks_1',
    kind: 'minor',
    suit: 'disks',
    number: 1,
    romanOrRank: 'Ace',
    title: 'Ace of Disks',
    subtitle: 'Root of the Powers of Earth',
    sephirah: 1,
    world: 'assiah',
    astrology: 'Root of Earth (Kether of Assiah)',
    egyptianCorrespondence: 'The Great Revolving Winged Disk of Seb-Hadit bearing the personal Sigil of the Beast (TO MEGA THERION, 666)',
    magnetismPrinciple: 'Living Whirling Matter: Einsteinian-Hermetic union of Energy and Matter—the physical world recognized as a shining star',
    crowleyQuote: {
      text: 'This card represents the new realization of Earth—not dead, inert mud, but a whirling, winged, living star bearing the seal of TO MEGA THERION: matter itself as condensed light and joy.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Ace of Disks)'
    },
    nietzscheQuote: {
      text: 'I beseech you, my brothers, remain faithful to the earth, and do not believe those who speak to you of otherworldly hopes!',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §3'
    },
    personalInsight:
      'A colossal winged green-and-gold solar Disk engraved TO MEGA THERION hovering above Queen’s Park—proof that even soaked in red liquid, this stubborn earth is sacred.',
    primaryAspect: 'matter',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Winged Disk of Queen’s Park',
      giverNpcId: 'npc_kether_child',
      locationId: 'queens_park',
      locationType: 'district',
      x: -16,
      z: -30,
      summary:
        'At the centre of Queen’s Park’s Sephirotic Circle, the Kether Child holds up the spinning Root of Earth—waiting for Dillon to see dead matter awaken as a living star.',
      steps: [
        {
          id: 'disks_1_s1',
          description: 'Walk to Queen’s Park—The Sephirotic Circle—and speak with the Kether Child.',
          hint: 'Head north up University Avenue to the circular oval.'
        },
        {
          id: 'disks_1_s2',
          description: 'Affirm the holiness of living Earth so Kether of Assiah locks into the city’s heart.',
          hint: 'Bring deep Prima Materia and Silence.'
        }
      ],
      requiredAspects: { matter: 2, silence: 1 },
      chickenCost: 1,
      ritualName: 'Sealing the Revolving Earth-Star',
      ritualPrompt: 'Press both palms to the red-slicked oval stones and feel the entire planet spinning underneath.',
      riddleQuestion:
        'Why did Aleister Crowley design the Thoth Ace of Disks as a winged, spinning wheel inscribed TO MEGA THERION rather than a static gold coin?',
      riddleChoices: [
        {
          label: 'To proclaim that in the New Aeon, Earth is not dead, sinful mud, but a living, whirling, luminous vehicle of the Great Work and joy.',
          correct: true,
          response:
            'Emerald light pulses beneath Queen’s Park’s flagstones as the Ace of Disks locks into your deck.'
        },
        {
          label: 'Because he wanted to design a commemorative Toronno streetcar token.',
          correct: false,
          response:
            'The Kether Child giggles. "Even better than a streetcar token: it is the living Root of the Powers of Earth!"'
        },
        {
          label: 'Because the Ace of Disks belongs to the Suit of Cups.',
          correct: false,
          response:
            'Impossible: this is pure Kether of Assiah, the Root of Earth!'
        }
      ],
      coalbucketHintId: 'cb_disks_1'
    }
  },
  {
    id: 'disks_knight',
    kind: 'minor',
    suit: 'disks',
    number: 11,
    romanOrRank: 'Knight',
    title: 'Knight of Disks',
    subtitle: 'Fire of Earth',
    sephirah: 2,
    world: 'atziluth',
    astrology: '21° Leo to 20° Virgo (Fire of Earth)',
    egyptianCorrespondence: 'Heavy-armoured Horus of the Harvest riding a massive shire-horse across golden wheat with a stag-crested helm and flail',
    magnetismPrinciple: 'Slow Volcanic Persistence: Fire buried inside Earth—patient, unhurried, unstoppable labour',
    crowleyQuote: {
      text: 'He represents the fiery part of Earth—the slow, enduring, patient labour of the farmer who clears the soil, sows the grain, and yields only when the harvest is complete.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Knight of Disks)'
    },
    nietzscheQuote: {
      text: 'The essential thing "in heaven and earth" seems to be that there should be obedience over a long period of time and in a single direction.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §188'
    },
    personalInsight:
      'Stag-horned helmet lifted to wipe his brow, holding a golden bread-disk and a flail on a massive draft horse—the quiet backbone keeping Toronno standing while flashier mages monologue.',
    primaryAspect: 'matter',
    secondaryAspect: 'will',
    quest: {
      questTitle: 'The Heavy Ploughman of Bay Street',
      giverNpcId: 'npc_shiva_broker',
      locationId: 'financial',
      locationType: 'district',
      x: 16,
      z: 46,
      summary:
        'Even the Shiva Broker respects the quiet, unglamorous Fire-of-Earth beneath Bay Street’s granite; he challenges Dillon to show patient, stubborn endurance.',
      steps: [
        {
          id: 'disks_knight_s1',
          description: 'Meet the Shiva Broker in the Bay Street Obsidian Necropolis.',
          hint: 'Walk to the granite financial district east of University.'
        },
        {
          id: 'disks_knight_s2',
          description: 'Channel Fire buried in Earth: steady, practical willpower with zero flashiness.',
          hint: 'Bring strong Prima Materia and patient Will.'
        }
      ],
      requiredAspects: { matter: 2, will: 1 },
      chickenCost: 1,
      ritualName: 'Tread of the Heavy Shire-Steed',
      ritualPrompt: 'Set your shoulder against the granite cornerstone and push steadily until it shifts an inch.',
      riddleQuestion:
        'The Shiva-Broker leans on his umbrella. "Crowley biography check: Only Volumes I and II of Crowley’s autobiography appeared during his lifetime (1929) under the title The Spirit of Solitude. What Greek-coined subtitle did Crowley give the work?"',
      riddleChoices: [
        {
          label: 'A Hermetic Chronicle',
          correct: false,
          response:
            'The Broker shakes his head. "Too modest for Crowley! Check The Confessions on Thelemapedia and try again."'
        },
        {
          label: 'An Autohagiography',
          correct: true,
          response:
            'The Broker tips his dark umbrella. "A self-written saint’s life! Take the Knight of Disks."'
        },
        {
          label: 'A Confessional of the Beast',
          correct: false,
          response:
            '"Not that title! Think of a playful pun on \'autobiography\' and \'hagiography\' and try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_knight'
    }
  },
  {
    id: 'disks_queen',
    kind: 'minor',
    suit: 'disks',
    number: 12,
    romanOrRank: 'Queen',
    title: 'Queen of Disks',
    subtitle: 'Water of Earth',
    sephirah: 3,
    world: 'briah',
    astrology: '21° Sagittarius to 20° Capricorn (Water of Earth)',
    egyptianCorrespondence: 'Isis-Hathor crowned with spiral goat-horns gazing across a desert blossoming into rivers beside a great mountain goat',
    magnetismPrinciple: 'Nurturing Fertility: quiet Water seeping through arid Earth until ancient stone blooms',
    crowleyQuote: {
      text: 'She represents the watery part of Earth, the function of that element as Mother—contemplating the barren desert now blooming with rivers, bearing the great sphere of loops and a goat beside her throne.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Queen of Disks)'
    },
    nietzscheQuote: {
      text: 'The earth has a skin; and this skin has diseases. One of these diseases, for example, is called "man."',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part II: On Great Events'
    },
    personalInsight:
      'Spiral markhor goat-horns, a crystal cube sceptre, and a mountain goat watching a desert turn green, matching Brenda’s energy inside the ROM Vault when she brings ancient dust back to life.',
    primaryAspect: 'matter',
    secondaryAspect: 'fluid',
    quest: {
      questTitle: 'Rivers Across the Obsidian Sand',
      giverNpcId: 'npc_brenda',
      locationId: 'rom_vault',
      locationType: 'building',
      x: -10,
      z: -74,
      summary:
        'Inside the ROM Crystal Vault, Brenda guards a dry desert diorama from Old Kingdom Egypt that awaits the nurturing Water-of-Earth to bloom again.',
      steps: [
        {
          id: 'disks_queen_s1',
          description: 'Enter the ROM Crystal Vault on Bloor Street and speak with Brenda.',
          hint: 'Walk north past Queen’s Park to the jagged black crystal facade.'
        },
        {
          id: 'disks_queen_s2',
          description: 'Pour patient, practical tenderness into ancient stone until green shoots appear.',
          hint: 'Combine Prima Materia with nurturing Magnetic Fluid.'
        }
      ],
      requiredAspects: { matter: 2, fluid: 1 },
      chickenCost: 1,
      ritualName: 'Watering the Capricorn Desert',
      ritualPrompt: 'Rest the cubed crystal sceptre against the dry sand and feel living streams stir beneath.',
      riddleQuestion:
        'Priestess Brenda taps the glass vitrine. "Thoth Tarot zoology check: In The Book of Thoth, Crowley explicitly identifies the great spiral horns crowning the Queen of Disks as belonging to what wild mountain goat?"',
      riddleChoices: [
        {
          label: 'The Chamois',
          correct: false,
          response:
            'Brenda shakes her head. "Chamois horns are short and hooked! Check The Book of Thoth and try again."'
        },
        {
          label: 'The Alpine Ibex',
          correct: false,
          response:
            '"Wrong species! Crowley names a Himalayan corkscrew-horned goat. Try again."'
        },
        {
          label: 'The Markhor',
          correct: true,
          response:
            'Tiny emerald shoots pierce the museum sand beneath the glass. Brenda beams and awards the Queen of Disks.'
        }
      ],
      coalbucketHintId: 'cb_disks_queen'
    }
  },
  {
    id: 'disks_prince',
    kind: 'minor',
    suit: 'disks',
    number: 13,
    romanOrRank: 'Prince',
    title: 'Prince of Disks',
    subtitle: 'Air of Earth',
    sephirah: 6,
    world: 'yetzirah',
    astrology: '21° Aries to 20° Taurus (Air of Earth)',
    egyptianCorrespondence: 'Bull-helmed Osiris-Apis driving a heavy chariot across blooming hills, holding a globe of mathematical lines and an orb-cross sceptre',
    magnetismPrinciple: 'Structured Material Intelligence: Air’s geometry designing durable Earthly architecture',
    crowleyQuote: {
      text: 'He represents the airy part of Earth, the flowering and fructification of that element—a bull-drawn chariot bringing mathematical order, architecture, and slow, unstoppable energy into matter.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Prince of Disks)'
    },
    nietzscheQuote: {
      text: 'In the end one loves one’s desire and not what is desired.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §175'
    },
    personalInsight:
      'Bull-headed helmet, bull-drawn chariot, holding a sphere covered in crisp geometric coordinates—slow to start, impossible to stop, and thoroughly unimpressed by shortcuts.',
    primaryAspect: 'matter',
    secondaryAspect: 'fascination',
    quest: {
      questTitle: 'The Bull-Drawn Blueprint of Vau',
      giverNpcId: 'npc_friar_vau',
      locationId: 'st_james_nave',
      locationType: 'building',
      x: 62,
      z: 40,
      summary:
        'Friar Vau—himself a devotee of Taurus—asks Dillon to calibrate the Prince of Disks’ geometric globe inside St. James Secret Nave.',
      steps: [
        {
          id: 'disks_prince_s1',
          description: 'Enter St. James Secret Nave near King and Church.',
          hint: 'Walk east from Yonge toward St. Lawrence Quarter.'
        },
        {
          id: 'disks_prince_s2',
          description: 'Apply Air’s exact architectural mathematics to heavy Taurean stone.',
          hint: 'Bring Prima Materia and lucid Fascination.'
        }
      ],
      requiredAspects: { matter: 2, fascination: 1 },
      chickenCost: 1,
      ritualName: 'Drafting the Mathematical Globe',
      ritualPrompt: 'Trace the meridians across the heavy bronze sphere until the bull-chariot rolls cleanly forward.',
      riddleQuestion:
        'Friar Vau points to a gilded Hebrew alphabet chart. "Liber 777 memorization check: What are the exact standard gematria values of Yod (י), Kaph (כ), Lamed (ל), Mem (מ), and Nun (נ) in order?"',
      riddleChoices: [
        {
          label: '10, 20, 30, 40, and 50',
          correct: true,
          response:
            'The nave’s stone ribs glow with golden Euclidean lines. Friar Vau nods solemnly and hands you the Prince of Disks.'
        },
        {
          label: '10, 11, 12, 13, and 14',
          correct: false,
          response:
            'Friar Vau shakes his head. "Hebrew gematria jumps by tens after Yod! Check Gematria on Thelemapedia and try again."'
        },
        {
          label: '20, 30, 40, 50, and 60',
          correct: false,
          response:
            '"You shifted every letter up by ten! Yod begins at 10. Check Thelemapedia and try again."'
        }
      ],
      coalbucketHintId: 'cb_disks_prince'
    }
  },
  {
    id: 'disks_princess',
    kind: 'minor',
    suit: 'disks',
    number: 14,
    romanOrRank: 'Princess',
    title: 'Princess of Disks',
    subtitle: 'Earth of Earth',
    sephirah: 10,
    world: 'assiah',
    astrology: 'Earth of Earth — Throne of the Ace of Disks (Quadrant of the Heavens around the North Pole)',
    egyptianCorrespondence: 'Ram-horned Isis-Persephone standing pregnant within the sacred birch-grove, holding the diamond-tipped lance downward into the Earth',
    magnetismPrinciple: 'The Ultimate Coagulation & Turning Point: Earth’s densest womb already pregnant with the returning Fire of Kether',
    crowleyQuote: {
      text: 'She represents the earthy part of Earth; she is therefore on the brink of transfiguration—pregnant with the secret future, bearing the Yin-Yang Disk of the Great Work amidst the sacred grove.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Princess of Disks)'
    },
    nietzscheQuote: {
      text: 'I say unto you: one must still have chaos in oneself to be able to give birth to a dancing star.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §5'
    },
    personalInsight:
      'Ram-horned crest, diamond lance aimed straight down into the soil of Trinity Bellwoods, carrying the secret seed of dawn—the very last Court Card, where the darkest Earth flips back into sunlight.',
    primaryAspect: 'matter',
    secondaryAspect: 'silence',
    quest: {
      questTitle: 'The Pregnant Seed of the Birch-Hollow',
      giverNpcId: 'npc_daleth',
      locationId: 'trinity_bellwoods',
      locationType: 'district',
      x: -94,
      z: 20,
      summary:
        'Beneath the white birches of Trinity Bellwoods, Lady Daleth points to the deepest Earth-of-Earth—already trembling with the hidden dawn that will transform Toronno.',
      steps: [
        {
          id: 'disks_princess_s1',
          description: 'Journey west to Trinity Birch-Hollow and meet Lady Daleth.',
          hint: 'Walk west along Queen Street past Spadina into the birch park.'
        },
        {
          id: 'disks_princess_s2',
          description: 'Plant the diamond-tipped lance straight into the red-soaked soil to wake the hidden seed.',
          hint: 'Bring heavy Prima Materia and quiet Silence—plus two poultry offerings for the grove’s stray guardians.'
        }
      ],
      requiredAspects: { matter: 2, silence: 1 },
      chickenCost: 2,
      ritualName: 'Planting the Diamond-Tipped Lance',
      ritualPrompt: 'Drive the downward lance gently between the birch roots and listen to tomorrow waking beneath the mud.',
      riddleQuestion:
        'Why is the Princess of Disks (Earth of Earth, Malkuth of Assiah) depicted as pregnant and crowned with the horns of Aries?',
      riddleChoices: [
        {
          label: 'Because Earth of Earth means everything turns permanently to concrete.',
          correct: false,
          response:
            'Look at the ram-horns of Aries and the blossoming grove: the end of Earth is the secret womb of rebirth!'
        },
        {
          label: 'Because at the absolute limit of Earth, the cycle turns back to Fire: Malkuth becomes pregnant with Kether, heralding renewal and transfiguration.',
          correct: true,
          response:
            'A warm golden tremor runs beneath Trinity Bellwoods’ birch roots. Lady Daleth places the Princess of Disks gently in your palm.'
        },
        {
          label: 'Because she wandered in from the Suit of Swords by accident.',
          correct: false,
          response:
            'No accident: she is the sovereign Princess of Disks, Throne of the Ace of Disks!'
        }
      ],
      coalbucketHintId: 'cb_disks_princess'
    }
  }
];
