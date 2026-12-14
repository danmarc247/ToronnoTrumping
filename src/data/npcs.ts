import type { NpcSpec } from '../types/game';
import { MAJOR_ARCANA } from './majorArcana';
import { MINOR_ARCANA } from './minorArcana';

export const NPCS: NpcSpec[] = [
  {
    id: 'npc_foreman',
    name: 'Foreman Malachi',
    title: 'Overseer of the 12-Hour Wizard-Overgarment Sweatshop',
    archetype: 'foreman',
    locationType: 'building',
    buildingId: 'sweatshop',
    districtId: 'spadina',
    x: -66,
    z: 42,
    robeColor: '#2c252b',
    accentColor: '#c98a3a',
    hatStyle: 'glasses',
    greeting:
      'Back from wading through the red puddles, Dillon? Forty-two pointed necromancer cloaks are still unhemmed, and the client from Casa Loma wants extra brooding drape by midnight.',
    ambientLines: [
      'A wizard who cannot stitch a straight lining has no business summoning intelligences from Kether.',
      'Please refrain from keeping unfeathered drumsticks inside the bobbin drawers. Health & Safety is already suspicious.',
      'Twelve hours is barely an aeon, Dillon. Put your back into the velvet.',
      'Close the loading-bay door when you come in, Dillon. That damp wind off Lake Aleister curls every cape hem on the rack.'
    ],
    dialogueTopics: [
      {
        id: 'foreman_quota',
        label: 'Ask about tonight’s overgarment quota',
        reply:
          'Three dozen midnight shrouds for Harbourfront, six reversible alchemical ponchos for the Distillery, and one unusually wide cloak for a dragon who insists he is tax-exempt. Do not expect overtime pay; expect character.',
        quote: {
          text: 'The word of Sin is Restriction.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:41'
        }
      },
      {
        id: 'foreman_red_liquid',
        label: 'Why is Spadina ankle-deep in red liquid?',
        reply:
          'City Hall calls it "seasonal alchemical seepage." I call it an unexcused excuse for arriving with damp hems. Buy dry socks at the Harbourfront Chapel if you must, though personally I believe wet ankles build Saturnian resolve.',
        quote: {
          text: 'He who has a why to live for can bear almost any how.',
          author: 'Friedrich Knee-Ache',
          source: 'Twilight of the Idols, Maxims and Arrows §12'
        }
      },
      {
        id: 'foreman_cards',
        label: 'Ask about the strange Tarot cards scattered across Toronno',
        reply:
          'Old occultists leave their Thoth Trumps everywhere instead of tipping. Begin at the bottom—Atu XXI, The Universe, right down here in Malkuth’s damp wool—and climb upward if you intend to escape my punch-clock.',
        quote: {
          text: 'Every intentional act is a Magical Act.',
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice, Introduction'
        }
      },
      {
        id: 'foreman_cinemas',
        label: 'Ask about the flickering cinema marquees on the outer avenues',
        reply:
          'Oh, you mean Cinéma Obscura & Buttered Abyss out west and Le Palace du Projectionniste Mouillé over east? A bunch of eccentric French and Québécois film directors camp inside by candlelight watching 1920s cartoons on loop! One of them nearly threw a beret at my cousin for calling him a painter. Still, they hand out super rare movie books if you humour their rants!'
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_tahuti',
    name: 'Brother Tahuti & Cynocephalus',
    title: 'Keeper of Atu I: The Magus in The Citadel',
    archetype: 'magus',
    locationType: 'building',
    buildingId: 'citadel',
    districtId: 'harbourfront',
    x: -34,
    z: 84,
    robeColor: '#1f2338',
    accentColor: '#f5c542',
    hatStyle: 'nemes',
    greeting:
      'You have climbed the obsidian needle while the city sleeps in crimson brine. Mind the baboon—Cynocephalus repeats every grand formula I utter, only slightly wrong, which is the exact price of speech.',
    ambientLines: [
      'Cynocephalus just swallowed a golden stylus and regurgitated a downtown transit schedule. Mercury works in mysterious ways.',
      'Wand, Cup, Sword, Disk—four toys juggled above an abyss while the wind rattles the observation glass.',
      'To speak a Word is already to lie; therefore speak with exquisite precision.',
      'From this height Lake Aleister looks like black glass spilled across the southern rim of the world.'
    ],
    dialogueTopics: [
      {
        id: 'tahuti_magus',
        label: 'Ask about Atu I: The Magus and the Logos',
        reply:
          'Beth is the house of Mercury, perched between Kether and Binah. The Magus does not hoard truth in a safe; he spins illusion so cleanly that the awakened mind sees the seams and laughs.',
        quote: {
          text: 'The True Self is the meaning of the True Will: Know Thyself through Thy Way. Calculate well the Formula of Thy Way. Create freely; absorb joyously; divide intently; consolidate completely.',
          author: 'Aleister Crowley',
          source: 'The Book of Thoth (Atu I: The Magus)'
        }
      },
      {
        id: 'tahuti_cynocephalus',
        label: 'Why is there a sacred baboon in the CN Tower?',
        reply:
          'Because every prophet needs an Ape of Thoth to distort his sermon into comedy! Without Cynocephalus shrieking in the elevator shaft, initiates begin taking themselves as seriously as Bay Street lawyers.',
        quote: {
          text: 'All words are sacred and all prophets true; save only that they understand a little.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:56'
        }
      },
      {
        id: 'tahuti_citadel',
        label: 'What happens once the Trumps are gathered?',
        reply:
          'From XXI The Universe up through I The Magus, the Tree of Life in Queen’s Park wakes root by root. Only after mastering speech here in The Citadel can you step into 0 The Fool—and let Toronno burn bright into morning.',
        quote: {
          text: 'That which is below is like that which is above, and that which is above is like that which is below, to accomplish the miracles of the one thing.',
          author: 'Hermes Trismegistus',
          source: 'Tabula Smaragdina (The Emerald Tablet)'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_mesmer',
    name: 'Dr. Franz-Anton Mesmer-Eyes',
    title: 'Wonder Doctor & Master of Animal Magnetism',
    archetype: 'wonder_doctor',
    locationType: 'building',
    buildingId: 'miracle_chapel',
    districtId: 'harbourfront',
    x: -14,
    z: 95,
    robeColor: '#4a2b4f',
    accentColor: '#e6b85c',
    hatStyle: 'tophat',
    greeting:
      'Step softly around the oak baquet, young tailor! The Universal Fluid is running briskly off Lake Aleister tonight. Have you brought unfeathered poultry to barter for a minor miracle or a crisp Platonic solid?',
    ambientLines: [
      'The Academy of Sciences in Paris called me a charlatan, yet here I am curing wet-ankle melancholy on Toronno’s waterfront.',
      'Hold the iron rod loosely; do not clench. The tide enters the nerves best when the tailor stops thinking about his foreman.',
      'A glass armonica in B-flat is worth forty municipal committees.'
    ],
    dialogueTopics: [
      {
        id: 'mesmer_fluid',
        label: 'Ask about the Universal Magnetic Fluid',
        reply:
          'People stare at the red liquid in Toronno’s streets and see a plumbing failure. I see a visible metaphor for the subtle medium binding planets, oceans, and shivering garment-workers into a single sympathetic circuit!',
        quote: {
          text: 'There exists a mutual influence between the heavenly bodies, the earth, and animated bodies; a fluid universally diffused is the medium of this influence.',
          author: 'Franz Anton Mesmer-Eyes',
          source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 1–2'
        }
      },
      {
        id: 'mesmer_puysegur',
        label: 'Ask about Puysé-Gourd and hypnotic lucidity',
        reply:
          'My pupil Puysé-Gourd dispensed with dramatic convulsions and discovered calm, lucid somnambulism beneath an elm at Buzancy. Splendid fellow—though frankly my violet silk coat and glass armonica had far better theatre.',
        quote: {
          text: 'The entire doctrine of Animal Magnetism is contained in the two words: Believe and Want.',
          author: 'Marquis de Puysé-Gourd',
          source: 'Address to the Société Harmonique des Amis Réunis, Strasbourg (1785)'
        }
      },
      {
        id: 'mesmer_miracles',
        label: 'Why sell sacred shapes and miracles for chicken?',
        reply:
          'Gold coins are vulgar and soggy in this weather. An unfeathered drumstick, however, is honest Prima Materia—humble, tangible, and marvelously conductive after ten minutes beside the baquet.',
        quote: {
          text: 'This magnetic virtue may be accumulated, concentrated, and transported.',
          author: 'Franz Anton Mesmer-Eyes',
          source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 17'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_babalon',
    name: 'Madame Babalon',
    title: 'Scarlet Hostess of the Queen West Velvet Salon',
    archetype: 'witch',
    locationType: 'building',
    buildingId: 'velvet_salon',
    districtId: 'queen_west',
    x: -74,
    z: 16,
    robeColor: '#7a1628',
    accentColor: '#f0b849',
    hatStyle: 'crown',
    greeting:
      'Come in out of the gloomy drizzle, darling. Leave your moral scruples in the umbrella stand—and do not spill espresso on Baron du Pot-Kettle’s charcoal mirror.',
    ambientLines: [
      'A lion purrs loudest when you stop pretending to tame him with etiquette.',
      'Toronno fears rapture almost as much as it fears streetcar detours. That is why my salon stays open until dawn.',
      'Pour everything into the Cup—every grief, every joke, every stitch of midnight wool.'
    ],
    dialogueTopics: [
      {
        id: 'babalon_lust',
        label: 'Ask about Atu XI: Lust and the Scarlet Woman',
        reply:
          'Timid decks called her "Strength" and drew a polite maiden shutting a lion’s jaw. Nonsense! In the Thoth Tarot it is Lust—Teth, the Serpent, Leo’s fierce joy of existence ridden without hesitation or apology.',
        quote: {
          text: 'Be strong, o man! lust, enjoy all things of sense and rapture: fear not that any God shall deny thee for this.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis II:22'
        }
      },
      {
        id: 'babalon_du_potet',
        label: 'Ask about Baron du Pot-Kettle’s Magic Mirror',
        reply:
          'We sift charcoal inside a chalk circle on the parquet right behind the velvet divan. Look calmly into the black negative space and your hidden Will stares back wearing rouge and antlers.',
        quote: {
          text: 'He assists the vital projection of this light by means of an absorbent apparatus which he calls the Magic Mirror—a circle or square covered with powdered charcoal, finely sifted.',
          author: 'Éliphas Lévi (on Baron du Pot-Kettle)',
          source: 'The History of Magic, Book VII'
        }
      },
      {
        id: 'babalon_joy',
        label: 'How do you stay cheerful in a flooded gothic city?',
        reply:
          'By refusing to treat suffering as a credential. Existence is an extravagant crimson banquet; dance in the puddles before the waiters clear the tables.',
        quote: {
          text: 'Amor fati: let that be my love henceforth! I do not want to wage war against what is ugly.',
          author: 'Friedrich Knee-Ache',
          source: 'The Gay Science §276'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_zarathustra',
    name: 'Herr Zarathustra',
    title: 'Nietzschean Hermit of Philosopher’s Walk',
    archetype: 'philosopher',
    locationType: 'building',
    buildingId: 'philosopher_cloister',
    districtId: 'uoft',
    x: -44,
    z: -48,
    robeColor: '#3d362c',
    accentColor: '#d4b46a',
    hatStyle: 'hood',
    greeting:
      'I descended from ten years on the mountain expecting eagles and serpents, and instead found Toronno graduate students debating footnotes in damp cloisters. Sit, tailor; your boots smell of honest work.',
    ambientLines: [
      'A hermit’s lantern illuminates only one pace ahead—quite enough to avoid stepping on a sleeping metaphysician.',
      'Sound the idol gently with a tuning-fork hammer. If it rings hollow, buy it a coffee and walk on.',
      'My eagle refuses to fly south of Bloor Street because of the crows.'
    ],
    dialogueTopics: [
      {
        id: 'zara_hermit',
        label: 'Ask about solitude and Atu IX: The Hermit',
        reply:
          'Yod is the solitary seed of light carried inside a hooded cloak. Do not confuse loneliness with resentment; one withdraws to the cloister to kindle a sun, not to nurse grievances.',
        quote: {
          text: 'One must still have chaos in oneself to be able to give birth to a dancing star.',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Prologue §5'
        }
      },
      {
        id: 'zara_recurrence',
        label: 'Ask about Eternal Recurrence and the 12-hour shift',
        reply:
          'Imagine a demon creeping into your Spadina loft and whispering: "This exact red night, this exact cold drumstick, this exact Foreman Malachi shall return to you countless times." Can you laugh and cry: Once more?',
        quote: {
          text: 'Was that life? Well then! Once more!',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Part III: On the Vision and the Riddle §1'
        }
      },
      {
        id: 'zara_coalbucket',
        label: 'Mention your grumpy German friend Coalbucket',
        reply:
          'Ah, a cantankerous German on your telephone dispensing Zen slaps! Excellent! Never trust a friend who flatters your sleepiness; a real philosopher throws cold water and hands you a towel.',
        quote: {
          text: 'And we should consider every day lost on which we have not danced at least once.',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Part III: On Old and New Tablets §23'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_ignis',
    name: 'Ignis the Tax-Exempt Dragon',
    title: 'Alchemical Reptile of the Distillery Crucible',
    archetype: 'dragon',
    locationType: 'building',
    buildingId: 'distillery_crucible',
    districtId: 'distillery',
    x: 94,
    z: 60,
    robeColor: '#782618',
    accentColor: '#f29938',
    hatStyle: 'dragon',
    greeting:
      'HALT! Before you ask—YES, my hearth is registered as a Non-Profit Alchemical Distillation Facility under Subsection 149(1)(l), and NO, I am not paying municipal chimney-smoke tariffs! Now, have you brought unfeathered poultry?',
    ambientLines: [
      'Fire plus Water equals Steam, Gold, and an exasperated letter from the Revenue Agency.',
      'V.I.T.R.I.O.L., Dillon! Visit the interior of the earth—preferably after filing your quarterly exemptions.',
      'Do not lean against the copper alembic; it is currently consummating the marriage of the Red Lion and the White Eagle.'
    ],
    dialogueTopics: [
      {
        id: 'ignis_art',
        label: 'Ask about Atu XIV: Art and the Great Work',
        reply:
          'Samekh, Sagittarius, the Cauldron of Transformation! Amateurs call it "Temperance" as if alchemy were about sipping weak tea. Art is violent, precise reconciliation: pouring flame into water until both sing!',
        quote: {
          text: 'This is the harmony of the Universe, that Love unites the Will to create with the Understanding of that Creation: understand thou thine own Will.',
          author: 'Aleister Crowley',
          source: 'The Book of Thoth (Atu III: The Empress)'
        }
      },
      {
        id: 'ignis_taxes',
        label: 'Why is an immortal dragon obsessed with tax law?',
        reply:
          'Because heroes with swords are easy to roast, whereas an Ontario auditor with a clipboard regenerates every fiscal year! Read Osgoode Hall’s bylaws sometime—that is true black magick.',
        quote: {
          text: 'Success is thy proof: argue not; convert not; talk not overmuch!',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis III:42'
        }
      },
      {
        id: 'ignis_ash',
        label: 'Ask about the burning transformation of Toronno',
        reply:
          'Nothing rots forever. Even this damp Victorian brick ward dreams of calcination—burning away the soot so clean morning glass can rise in its place. Just make sure my exemption certificate is fireproof.',
        quote: {
          text: 'You must be ready to burn yourself in your own flame: how could you become new, if you had not first become ashes?',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Part I: On the Way of the Creator'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_quack',
    name: 'Dr. Sigmund Jung-Quack',
    title: 'Archetypal Psychologist & Kensington Wax-Monger',
    archetype: 'psychologist',
    locationType: 'building',
    buildingId: 'wax_foundry',
    districtId: 'kensington',
    x: -44,
    z: -14,
    robeColor: '#3a3228',
    accentColor: '#e8a23a',
    hatStyle: 'glasses',
    greeting:
      'Ah, Dillon! Your posture radiates repressed Disk-anxiety and an acute shortage of beeswax dodecahedra. Lay down on the crate of tallow tapers, or simply trade me unfeathered chicken for genuine arcane supplies.',
    ambientLines: [
      'A plucked chicken drumstick in a dream always symbolizes the Shadow—or an empty stomach in Kensington Market.',
      'Half-price on Unicursal Hexagram Chalk if you let me measure your cranial magnetism with brass calipers.',
      'My diploma is completely authentic; I signed it myself during a lucid somnambulic trance.'
    ],
    dialogueTopics: [
      {
        id: 'quack_supplies',
        label: 'Ask what arcane supplies he stocks',
        reply:
          'Beeswax dodecahedra, black Saturnian tapers, bone geomantic dice, Abramelin-grade cinnamon oil, and vervain bundles. Every item is vetted by dubious Viennese footnotes and priced fairly in unfeathered poultry.',
        quote: {
          text: 'The Method of Science, the Aim of Religion.',
          author: 'Aleister Crowley',
          source: 'The Equinox, Vol. I, No. 1 (1909)'
        }
      },
      {
        id: 'quack_hypnosis',
        label: 'Ask about hypnotism and the Astral Light',
        reply:
          'Between Mesmer-Eyes’s fluid, Puysé-Gourd’s lucid sleep, and Lévi’s Astral Light lies the whole comic theatre of the human unconscious. Keep your Will upright, lest you chase reflections until Tuesday.',
        quote: {
          text: 'Those who abdicate the empire of reason and permit their wills to wander in pursuit of reflections in the Astral Light, are subject to alternations of mania and melancholy.',
          author: 'Éliphas Lévi',
          source: 'Transcendental Magic: Its Doctrine and Ritual'
        }
      },
      {
        id: 'quack_dillon',
        label: 'Ask for a psychological diagnosis of Dillon',
        reply:
          'Classic Spadina Complex: twelve hours sewing wizard robes for men less wise than yourself, sublimated into collecting seventy-eight esoteric cards while chatting with a rude German on Disbar. Prognosis: astonishingly promising.',
        quote: {
          text: 'Become who you are!',
          author: 'Friedrich Knee-Ache',
          source: 'The Gay Science §270'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_brenda',
    name: 'Curator-Priestess Brenda',
    title: 'Keeper of the Stele in the ROM Crystal Vault',
    archetype: 'priestess',
    locationType: 'building',
    buildingId: 'rom_vault',
    districtId: 'bloor_yorkville',
    x: -10,
    z: -74,
    robeColor: '#29224d',
    accentColor: '#8d7ae6',
    hatStyle: 'nemes',
    greeting:
      'Lower your voice beneath the crystal angles, Dillon. The museum board thinks this gallery holds "Late Dynastic Funerary Relics," and I prefer not to inform them that the Stele of Revealing hums at midnight.',
    ambientLines: [
      'Do not touch the Veil of Paroketh without white cotton archival gloves.',
      'Ankh-af-na-Khonsu’s accession number was 666 in Boulak; here on Bloor Street the catalogue insists on calling it "Misc. Painted Wood."',
      'The Moon crosses the Abyss silently, like a camel carrying silver across obsidian glass.'
    ],
    dialogueTopics: [
      {
        id: 'brenda_stele',
        label: 'Ask about the Stele of Revealing and Egypt',
        reply:
          'Nuit arches as the midnight sky, Hadit burns as the winged solar globe, and Ra-Hoor-Khuit sits enthroned while the priest Ankh-af-na-Khonsu offers his adoration. Every true card in your deck remembers Thebes.',
        quote: {
          text: 'Above, the gemmed azure is the naked splendour of Nuit; she bends in ecstasy to kiss the secret ardours of Hadit.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:14 (The Stele of Revealing)'
        }
      },
      {
        id: 'brenda_priestess',
        label: 'Ask about Atu II: The Priestess and the Abyss',
        reply:
          'Gimel, the Camel—the sole high path spanning the Abyss straight from Tiphareth to Kether. She sits behind her shimmering veil of light with bow and crystal, refusing to gossip about what she sees.',
        quote: {
          text: 'I am Yesterday; I know To-morrow.',
          author: 'Ancient Egyptian Funerary Text',
          source: 'The Book of the Dead (Papyrus of Ani), Chapter 17'
        }
      },
      {
        id: 'brenda_ushabti',
        label: 'Can an Egyptian ushabti work my sweatshop shift?',
        reply:
          'Technically Chapter 6 compels the figurine to answer "Here I am!" for agricultural toil in the Field of Reeds. Spadina garment quotas, alas, fall outside Osiris’s labour jurisdiction.',
        quote: {
          text: "'Here I am' you shall say, when you are counted off at any time to serve there, to cultivate the fields, to water the banks, to ferry the sand of the west to the east.",
          author: 'Ancient Egyptian Funerary Text',
          source: 'The Book of the Dead (Pert em Hru), Chapter 6'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_maat',
    name: 'Justice Ma’at',
    title: 'Legal-Occult Magistrate of Osgoode Hall',
    archetype: 'occultist',
    locationType: 'building',
    buildingId: 'osgoode_hall',
    districtId: 'financial',
    x: -10,
    z: 14,
    robeColor: '#1e382b',
    accentColor: '#4fa876',
    hatStyle: 'mitre',
    greeting:
      'Order in the Hall of the Two Truths! Wipe the crimson puddle from your boots on the wrought-iron cow-gates before approaching the Bench, Counselor Dillon.',
    ambientLines: [
      'A feather weighs nothing, which is precisely why inflated egos tip the pan with a deafening clang.',
      'In Crowley’s deck, Atu VIII is Adjustment—not blindfolded human "Justice," which confuses vengeance with cosmic poise.',
      'The Court notes forty-two negative confessions and zero valid excuses for crooked seamwork.'
    ],
    dialogueTopics: [
      {
        id: 'maat_adjustment',
        label: 'Ask why Atu VIII is called Adjustment',
        reply:
          'Lamed, Libra, ruled by Venus with Saturn exalted! Nature is not moralistic; she is exquisitely exact. Every force balances its counter-force on the point of a sword—that is Adjustment, the feminine partner of The Fool.',
        quote: {
          text: 'Nature is not just, according to any theological or ethical idea; but Nature is exact.',
          author: 'Aleister Crowley',
          source: 'The Book of Thoth (Atu VIII: Adjustment)'
        }
      },
      {
        id: 'maat_weighing',
        label: 'Ask about the Weighing of the Heart',
        reply:
          'When Amemit sits yawning beside the docket, no lawyerly rhetoric helps. Speak cleanly before the forty-two assessors: do not falsify the pointer of the scales, and do not testify against your own soul.',
        quote: {
          text: 'I have not added to the weights of the scales; I have not misread the pointer of the scales.',
          author: 'Ancient Egyptian Funerary Text',
          source: 'The Book of the Dead, Chapter 125 (Declaration of Innocence)'
        }
      },
      {
        id: 'maat_dragon',
        label: 'Ask about Ignis the Dragon’s tax-exempt status',
        reply:
          'His paperwork is maddeningly airtight. Every time the Crown attempts an audit, he submits a notarized crucible affidavit citing Hermetic Equilibrium. Frankly, I admire his nerve.',
        quote: {
          text: 'Do what thou wilt shall be the whole of the Law.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:40'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_vespera',
    name: 'Vespera of the Crimson Canal',
    title: 'Rat-Whispering Witch of the Lower Don',
    archetype: 'witch',
    locationType: 'street',
    districtId: 'lower_don',
    x: 96,
    z: -26,
    robeColor: '#2a1f36',
    accentColor: '#9c7fd9',
    hatStyle: 'pointed',
    greeting:
      'Hush, tailor—my river-rats are listening to the midnight tide under the bridge. Down here the red liquid runs slow and black as the Duat, and Khephra pushes the hidden sun through mud.',
    ambientLines: [
      'Two jackals sit on the storm-drain towers whenever Pisces rises over Parliament Street.',
      'Do not be frightened of the dark canal; the scarab carries dawn inside a ball of river-silt.',
      'My whiskered informants report an unusual abundance of unfeathered chicken thighs near the viaduct.'
    ],
    dialogueTopics: [
      {
        id: 'vespera_moon',
        label: 'Ask about Atu XVIII: The Moon and the Lower Don',
        reply:
          'Qoph, Pisces, the midnight doorway where the sun journeys beneath the world as Khephra the beetle. Illusions swarm thick as canal fog—walk straight between the twin towers without blinking at your own shadow.',
        quote: {
          text: 'Homage to thee, O thou who hast come as Khepera, Khepera the creator of the gods, Thou art seated on thy throne, thou risest up in the sky.',
          author: 'Ancient Egyptian Hymn',
          source: 'The Book of the Dead (Papyrus of Ani), Hymn to Ra'
        }
      },
      {
        id: 'vespera_magnetism',
        label: 'Ask how the canal conducts the Magnetic Fluid',
        reply:
          'Water remembers every dream dropped into it from Bloor down to the harbour. Mesmer-Eyes felt the moon tug the human nervous system just as it tugs this crimson ditch.',
        quote: {
          text: 'The animal body experiences the alternative effects of this agent; and it is by insinuating itself into the substance of the nerves that it immediately affects them.',
          author: 'Franz Anton Mesmer-Eyes',
          source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 8'
        }
      },
      {
        id: 'vespera_rats',
        label: 'What do the Lower Don rats whisper about Toronno?',
        reply:
          'They say the Tree of Life in Queen’s Park is twitching beneath the wet asphalt, and that one very tired garment-worker is carrying far more gods in his pockets than municipal zoning permits.',
        quote: {
          text: 'There is no part of me that is not of the Gods.',
          author: 'Ancient Egyptian Text / Aleister Crowley',
          source: 'The Book of the Dead, Ch. 42'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_barnaby',
    name: 'Barnaby the Pan-Barker',
    title: 'Horned Geomancer Quack of Yonge-Dundas',
    archetype: 'quack',
    locationType: 'street',
    districtId: 'yonge_dundas',
    x: 44,
    z: -8,
    robeColor: '#4d2b1d',
    accentColor: '#e88b35',
    hatStyle: 'horns',
    greeting:
      'STEP RIGHT UP, O SOMNAMBULIST OF SPADINA! Cast the geomantic bones under the blazing neon sigils! Io Pan! Two chicken wings for a prophecy, or one honest laugh for free!',
    ambientLines: [
      'Capricorn climbs the steepest obsidian cliff without a safety harness—and without a permit from the BIA!',
      'Rubeus! Every time I toss the dice on Yonge Street they come up Rubeus! Possibly because the street is literally red!',
      'People think Ayin means "fear the goat." Nonsense—Ayin means the Eye that laughs at solemn hypocrites!'
    ],
    dialogueTopics: [
      {
        id: 'barnaby_devil',
        label: 'Ask about Atu XV: The Devil and Pan',
        reply:
          'Ayin, the Eye, Capricorn the leaping mountain goat! Not some gloomy moralist’s bogeyman, Dillon—creative energy leaping straight up out of dark earth into electric neon ecstasy!',
        quote: {
          text: 'I am the Snake that giveth Knowledge & Delight and bright glory, and stir the hearts of men with drunkenness.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis II:22'
        }
      },
      {
        id: 'barnaby_geomancy',
        label: 'Ask how geomancy works in a paved city',
        reply:
          'No sand? Tap your boot in the red slush or rattle four bone dice on a newspaper box! Sixteen figures from Via to Cauda Draconis—each one more reliable than the weather forecast.',
        quote: {
          text: 'The secret for harvesting from existence the greatest fruitfulness and the greatest enjoyment is: to live dangerously!',
          author: 'Friedrich Knee-Ache',
          source: 'The Gay Science §283'
        }
      },
      {
        id: 'barnaby_quackery',
        label: 'Are you actually a wizard or just a very loud quack?',
        reply:
          'Why choose?! Every true Magus wears a bit of the carnival barker’s greasepaint. If my brass horns jolt one sleepy commuter out of his trance, Mesmer-Eyes himself owes me a drink!',
        quote: {
          text: 'We have art in order not to die of the truth.',
          author: 'Friedrich Knee-Ache',
          source: 'Nachlass (1888) / The Will to Power §822'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_friar_vau',
    name: 'Friar Vau of the Secret Pipes',
    title: 'Hierophant Organist of St. James Secret Nave',
    archetype: 'wizard',
    locationType: 'building',
    buildingId: 'st_james_nave',
    districtId: 'st_lawrence',
    x: 62,
    z: 40,
    robeColor: '#422c1b',
    accentColor: '#c99846',
    hatStyle: 'mitre',
    greeting:
      'Enter the Nave, my son, and mind the thirty-two-foot sub-bass pipes. When I strike a chord in Taurus, the candle wax trembles all the way down to Front Street.',
    ambientLines: [
      'Vau is the Nail that joins Macrocosm to Microcosm—and keeps the hymnbook open in a draft.',
      'Listen closely to the silence after the final chord; that is where the real sermon hides.',
      'Even stubborn bulls bow their necks when the harmony is tuned to the Aeon.'
    ],
    dialogueTopics: [
      {
        id: 'vau_hierophant',
        label: 'Ask about Atu V: The Hierophant',
        reply:
          'Taurus, Vau, the bridge between Chesed and Chokmah—no dusty dogma-peddler, but the stubborn initiator who nails heaven to earth and whispers the secret meaning inside the outer rite.',
        quote: {
          text: 'Without music, life would be a mistake.',
          author: 'Friedrich Knee-Ache',
          source: 'Twilight of the Idols, Maxims and Arrows §33'
        }
      },
      {
        id: 'vau_sound',
        label: 'Ask how pipe-organ sound affects Animal Magnetism',
        reply:
          'Mesmer-Eyes’s sixteenth proposition states plainly that magnetic force is propagated and augmented by sound. Three sustained pedals in D minor will align a reluctant Chakric spine faster than six lectures.',
        quote: {
          text: 'It is communicated, propagated, and augmented by sound.',
          author: 'Franz Anton Mesmer-Eyes',
          source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 16'
        }
      },
      {
        id: 'vau_silence',
        label: 'Ask about the Child inside the Pentagram',
        reply:
          'Look closely at the Thoth Hierophant: inside the central pentagram dances the golden child of the new Aeon. Tradition exists only to cradle what outgrows it.',
        quote: {
          text: 'Silence is the equilibrium of Perfection; so that Harpocrates is the omniform, universal Key to every mystery soever.',
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_tzaddi',
    name: 'Archon Tzaddi',
    title: 'Emperor Wizard of Casa Loma Obsidian Bastion',
    archetype: 'wizard',
    locationType: 'building',
    buildingId: 'casa_loma',
    districtId: 'casa_loma_ridge',
    x: -66,
    z: -102,
    robeColor: '#691b18',
    accentColor: '#e8b343',
    hatStyle: 'crown',
    greeting:
      'You have climbed Davenport Ridge to my obsidian battlements! Stand straight, tailor—crossed legs forming the alchemical Sulfur cross, spine like an iron standard—and NEVER call my letter The Star!',
    ambientLines: [
      'Tzaddi is The Emperor! Heh is The Star! How many times must Liber AL I:57 be chiseled into the battlements?!',
      'From this ridge I survey all of Toronno—mostly crimson mist and tiny wizards arguing over streetcar transfers.',
      'A sovereign who cannot govern his own tailor-needle has no business wearing an Aries ram-crown.'
    ],
    dialogueTopics: [
      {
        id: 'tzaddi_letter',
        label: 'Ask why Tzaddi belongs to Atu IV: The Emperor',
        reply:
          'In the old Golden Dawn order they got the loop backwards, until Liber AL declared: "All these old letters of my Book are aright; but Tzaddi is not the Star." Swap Tzaddi to IV The Emperor and Heh to XVII The Star, and the whole Zodiacal double-loop locks into perfection!',
        quote: {
          text: 'All these old letters of my Book are aright; but צ is not the Star.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:57'
        }
      },
      {
        id: 'tzaddi_will',
        label: 'Ask about Sovereign Will and Self-Overcoming',
        reply:
          'Tyranny is merely frightened weakness waving a sceptre. True Aries sovereignty begins inside one’s own chest: command yourself cleanly, and neither foreman nor fate can enslave you.',
        quote: {
          text: 'He who cannot obey himself will be commanded. That is the nature of living creatures.',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Part II: On Self-Overcoming'
        }
      },
      {
        id: 'tzaddi_bastion',
        label: 'Why hold court in a faux-medieval Toronno castle?',
        reply:
          'Because a millionaire built secret tunnels and stone crenellations on a northern cliff and then went spectacularly broke—an impeccable monument to Martial ambition and Sulfur!',
        quote: {
          text: 'I am not a man, I am dynamite.',
          author: 'Friedrich Knee-Ache',
          source: 'Ecce Homo, Why I Am a Destiny §1'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_daleth',
    name: 'Sister Daleth of the White Birches',
    title: 'Venusian Witch of Trinity Birch-Hollow',
    archetype: 'witch',
    locationType: 'street',
    districtId: 'trinity_bellwoods',
    x: -94,
    z: 20,
    robeColor: '#1f4d36',
    accentColor: '#e68ab8',
    hatStyle: 'pointed',
    greeting:
      'Careful where you step among the white birches, Dillon—the roots drink the red liquid and turn it into green sap and white roses. Welcome to the Door of Venus.',
    ambientLines: [
      'Daleth is a Door, and every door opens two ways: inward to the garden, outward to the street.',
      'Even a single white pelican feeding her young in the mist outshines ten obsidian skyscrapers.',
      'Do not mind the albino squirrels; they are minor familiars of Netzach.'
    ],
    dialogueTopics: [
      {
        id: 'daleth_empress',
        label: 'Ask about Atu III: The Empress',
        reply:
          'Daleth, Venus, uniting Chokmah and Binah across the highest horizontal path of the Tree! Where the Emperor brings sharp Martian fire, the Empress brings Salt, lush generation, and the effortless rhythm of beauty.',
        quote: {
          text: 'Come forth, o children, under the stars, & take your fill of love!',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:12'
        }
      },
      {
        id: 'daleth_birches',
        label: 'Ask about the magnetized trees of the park',
        reply:
          'Puysé-Gourd magnetized a village elm in Buzancy so the weary could sit beneath its shade and recover their calm. Here in Trinity Bellwoods I do the same with white birches—though mostly for exhausted artists and tailors.',
        quote: {
          text: 'Its action takes place at a distance, without the aid of any intermediate body.',
          author: 'Franz Anton Mesmer-Eyes',
          source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 14'
        }
      },
      {
        id: 'daleth_love',
        label: 'Ask about Love under Will',
        reply:
          'Not syrupy sentimentality, mind you! Love is the magnetic attraction by which divided things rush back into union—without surrendering the star that each of them is.',
        quote: {
          text: 'There is no bond that can unite the divided but love: all else is a curse.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:41'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_hanged_porter',
    name: 'Porter Mem the Inverted',
    title: 'Upside-Down Ticket-Keeper of Union Crypt',
    archetype: 'occultist',
    locationType: 'building',
    buildingId: 'union_crypt',
    districtId: 'financial',
    x: 8,
    z: 84,
    robeColor: '#1d3647',
    accentColor: '#4c8ca8',
    hatStyle: 'hood',
    greeting:
      'Evening from the ceiling beam, Dillon! All trains to the Old Aeon are indefinitely cancelled. Hang upside down by one ankle for five minutes and you’ll notice Toronno actually makes much more sense.',
    ambientLines: [
      'My pocket change fell into the Abyss three hours ago, which finally freed me from worrying about transit fares.',
      'Mem is Water—calm, drowned, suspended between Geburah and Hod while the ceiling becomes the floor.',
      'Next departure on Track 12: nowhere in particular, arriving precisely when you stop struggling.'
    ],
    dialogueTopics: [
      {
        id: 'porter_hanged',
        label: 'Ask about Atu XII: The Hanged Man',
        reply:
          'Everyone pities the fellow hanging by his foot over dark water! Yet look at the Thoth card: he is nailed to the Ankh of Life, suspended in serene lucidity until the drowned self surrenders its stubborn panic.',
        quote: {
          text: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:44'
        }
      },
      {
        id: 'porter_trains',
        label: 'Where do the midnight trains in Union Crypt go?',
        reply:
          'Nowhere on the commuter map. One rolls through Yesod’s dream-tunnels; another loops eternally through Brampton until the passengers achieve detachment.',
        quote: {
          text: 'The eternal hourglass of existence is turned upside down again and again, and you with it, speck of dust!',
          author: 'Friedrich Knee-Ache',
          source: 'The Gay Science §341'
        }
      },
      {
        id: 'porter_sacrifice',
        label: 'What must be surrendered to climb the Tree?',
        reply:
          'Only the heavy conviction that your old misery is your identity. Let your hat drop into the dark water, Dillon—your head feels lighter without it.',
        quote: {
          text: 'What is great in man is that he is a bridge and not an end.',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Prologue §4'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_nuit_keeper',
    name: 'Keeper Heh of the Star-Cistern',
    title: 'Priestess of Nuit at St. Lawrence Star-Cistern',
    archetype: 'priestess',
    locationType: 'building',
    buildingId: 'star_cistern',
    districtId: 'st_lawrence',
    x: 62,
    z: 68,
    robeColor: '#192a4d',
    accentColor: '#69a8e8',
    hatStyle: 'crown',
    greeting:
      'Kneel by the black basin, tailor. Above the cloud-lid Toronno looks starless, yet down here in the cistern Nuit pours silver and gold spirals straight out of Aquarius.',
    ambientLines: [
      'Heh is the Window—and Heh is The Star, however loudly the old textbooks grumble.',
      'Every man and every woman is a star, even when their socks are soaked through with red street-water.',
      'Two cups: one pours down into the sea of matter, the other spirals back to infinite space.'
    ],
    dialogueTopics: [
      {
        id: 'nuit_star',
        label: 'Ask about Atu XVII: The Star and Nuit',
        reply:
          'Aquarius, Heh—the crystal spiral of energy pouring freely from Nuit’s outstretched hands. Hope is too small a word for it; The Star is clear vision of the boundless sky inside every atom.',
        quote: {
          text: 'Every man and every woman is a star.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:3'
        }
      },
      {
        id: 'nuit_circumference',
        label: 'Ask about the relation of Nuit and Hadit',
        reply:
          'Nuit is infinite space and the infinite stars thereof; Hadit is the invisible flame at the core of every single point. Neither exists without the other—endless circumference kissing the zero-point centre.',
        quote: {
          text: 'In the sphere I am everywhere the centre, as she, the circumference, is nowhere found.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis II:3'
        }
      },
      {
        id: 'nuit_reflection',
        label: 'Why gaze down into a cistern to see the stars?',
        reply:
          'Because looking straight up in Toronno only fills your eyes with drizzle! Still water mirrors the firmament cleanly, just as a calm mind reflects the higher Sephiroth.',
        quote: {
          text: 'Invoke me under my stars! Love is the law, love under will.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:57'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_alchemist_twins',
    name: 'Zain & Solve, the Orphic Twins',
    title: 'Alchemical Twins of Allan Gardens Glass-House',
    archetype: 'occultist',
    locationType: 'building',
    buildingId: 'allan_glasshouse',
    districtId: 'yonge_dundas',
    x: 82,
    z: -24,
    robeColor: '#244736',
    accentColor: '#76c48a',
    hatStyle: 'turban',
    greeting:
      'Zain: "Welcome beneath the black-iron dome!" — Solve: "Mind the night-blooming mandrakes; they shriek if you mention Spadina rent." — Together: "We are two so that we may celebrate becoming one!"',
    ambientLines: [
      'Solve et Coagula: dissolve the stale grief, coagulate the golden orchid.',
      'The White King and the Black Queen are currently sharing a watering can behind the palm ferns.',
      'Division is not a tragedy, Dillon—it is the sole excuse for a wedding!'
    ],
    dialogueTopics: [
      {
        id: 'twins_lovers',
        label: 'Ask about Atu VI: The Lovers and the Chemical Wedding',
        reply:
          'Zain is the Sword of Gemini that divides unity into twins—not to wound them, but so that opposite poles may rush together beneath the Hermit’s hooded blessing and hatch the Orphic Egg!',
        quote: {
          text: 'For I am divided for love’s sake, for the chance of union.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis I:29'
        }
      },
      {
        id: 'twins_polarity',
        label: 'Ask about Magnetic Polarity in the Glass-House',
        reply:
          'Every fern, every magnet, every human nervous system lives by positive and negative poles in graceful tension. Kill the polarity and the current dies; marry the poles and the glasshouse glows!',
        quote: {
          text: 'Properties are manifested, particularly in the human body, analogous to those of the magnet; one distinguishes in it poles that are equally different and opposite, which can be communicated, changed, destroyed, and reinforced.',
          author: 'Franz Anton Mesmer-Eyes',
          source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 9'
        }
      },
      {
        id: 'twins_art',
        label: 'How does Atu VI: The Lovers connect to Atu XIV: Art?',
        reply:
          'Atu VI is the wedding ceremony here in the conservatory; Atu XIV down in the Distillery Crucible is the consummation, where the twins fuse into one radiant alchemical vessel!',
        quote: {
          text: 'A feast for fire and a feast for water; a feast for life and a greater feast for death!',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis II:41'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_shiva_broker',
    name: 'Broker Peh of the Ruined Ticker',
    title: 'Lightning-Struck Bay Street Quack-Broker',
    archetype: 'quack',
    locationType: 'street',
    districtId: 'financial',
    x: 12,
    z: 48,
    robeColor: '#2e2933',
    accentColor: '#e04836',
    hatStyle: 'tophat',
    greeting:
      'BUY LIGHTNING! SHORT OBSIDIAN! The Eye of Shiva just opened above Bay & King and liquidated three centuries of pompous stone facades—my finest quarterly report yet!',
    ambientLines: [
      'My silk top hat has been struck by Martian lightning twice tonight; remarkably good for scalp circulation!',
      'Every granite tower that pretends to be eternal is just begging Peh’s fire-mouth to belch.',
      'Do you know what survives a total market apocalypse, Dillon? Unfeathered chicken and genuine Will!'
    ],
    dialogueTopics: [
      {
        id: 'shiva_tower',
        label: 'Ask about Atu XVI: The Tower and the Eye of Shiva',
        reply:
          'Peh, the Mouth, ruled by Mars! Cowards weep when the false fortress shatters, yet watch the dove and serpent emerging from the smoke: destruction is mercy when the prison walls were crushing your lungs!',
        quote: {
          text: 'That which is falling should also be pushed.',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Part III: On Old and New Tablets §20'
        }
      },
      {
        id: 'shiva_bay_street',
        label: 'Ask why Bay Street is an Obsidian Necropolis',
        reply:
          'We traded souls for paper derivatives and built black glass mausoleums to store them in. No wonder the crimson tide rose up through the subway grates to remind us we still had pulses!',
        quote: {
          text: 'To sound out idols... this time idols are not merely idols of the age, but eternal idols, which are here touched with a hammer as with a tuning fork.',
          author: 'Friedrich Knee-Ache',
          source: 'Twilight of the Idols, Preface'
        }
      },
      {
        id: 'shiva_fire',
        label: 'Ask what remains after the Tower burns',
        reply:
          'Open sky! Fresh wind! And a tailor who finally realizes he does not have to stay inside the burning counting-house!',
        quote: {
          text: 'I am the flame that burns in every heart of man, and in the core of every star.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis II:6'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_charioteer',
    name: 'Conductor Cheth of the 504 Astral',
    title: 'Bloor Viaduct Streetcar Wizard',
    archetype: 'wizard',
    locationType: 'street',
    districtId: 'lower_don',
    x: 84,
    z: -58,
    robeColor: '#3d301e',
    accentColor: '#e8b948',
    hatStyle: 'pointed',
    greeting:
      'All aboard the 504 Astral Express! Exact fare in Will or Silence only—mind the four kerubic sphinxes pulling the chassis, and do NOT spill the Sangraal on the vinyl seats!',
    ambientLines: [
      'A Cancerian crab sits atop my brass helmet so I never forget to carry my sanctuary wherever I steer.',
      'Bull, Lion, Eagle, Man—four sphinxes in harness, and still we get delayed behind a left-turning carriage on King Street.',
      'Cheth is the Fence, the Armour, the vessel that holds the spinning Graal steady over the viaduct.'
    ],
    dialogueTopics: [
      {
        id: 'charioteer_card',
        label: 'Ask about Atu VII: The Chariot',
        reply:
          'Cheth, Cancer, linking Binah to Geburah! Notice the Charioteer does not whip the four sphinxes or yank their reins; he sits completely motionless in golden amber armour, holding the spinning Sangraal in silent concentration.',
        quote: {
          text: 'TO KNOW, TO DARE, TO WILL, TO KEEP SILENCE—such are the four words of the Magus, inscribed upon the four symbolical forms of the sphinx.',
          author: 'Éliphas Lévi',
          source: 'Transcendental Magic: Its Doctrine and Ritual'
        }
      },
      {
        id: 'charioteer_viaduct',
        label: 'Ask about driving across the Bloor Viaduct at midnight',
        reply:
          'Below us flows the Don’s scarlet canal; ahead lies the Crystal Vault and Queen’s Park. A good conductor neither rushes the curve nor freezes on the bridge—pure forward momentum under Will.',
        quote: {
          text: 'Man is a rope, tied between beast and overman—a rope over an abyss.',
          author: 'Friedrich Knee-Ache',
          source: 'Thus Spoke Zarathustra, Prologue §4'
        }
      },
      {
        id: 'charioteer_graal',
        label: 'Ask what is inside the spinning Sangraal',
        reply:
          'Radiant amethyst fire—the blood of the saints, or the distilled courage of every sleepless soul who kept walking across Toronno without giving up.',
        quote: {
          text: 'The empire of will over the Astral Light, which is the physical soul of the four elements, is represented in Magic, by the Pentagram.',
          author: 'Éliphas Lévi',
          source: 'Transcendental Magic: Its Doctrine and Ritual'
        }
      }
    ],
    assignedCardIds: []
  },
  {
    id: 'npc_kether_child',
    name: 'The Silent Busker (Hoor-paar-kraat)',
    title: 'Harpocrates Child beside the Tree of Life',
    archetype: 'occultist',
    locationType: 'street',
    districtId: 'queens_park',
    x: -16,
    z: -30,
    robeColor: '#d9d4e8',
    accentColor: '#b894f6',
    hatStyle: 'nemes',
    greeting:
      'The hooded child standing beside Queen’s Park’s cracked stone oval lifts one small finger to his lips. An open velvet violin case at his feet holds no coins—only a single blue lotus floating in crimson water.',
    ambientLines: [
      '[He taps his finger gently against his lips; the distant hum of Toronno’s storm softens to a heartbeat.]',
      '[He draws the number 0 = 2 in the red puddle with a reed, then smiles as the ripples erase it.]',
      '[A faint golden spiral rises from the pavement beneath Queen’s Park whenever you hold a newly won Trump near him.]'
    ],
    dialogueTopics: [
      {
        id: 'kether_fool',
        label: 'Ask silently about Atu 0: The Fool and Kether',
        reply:
          'He does not speak aloud, yet a crisp, laughing clarity rings directly behind your ribs—green spring air breaking through obsidian glass, pure innocence stepping off the edge of the completed Tree.',
        quote: {
          text: 'KNOW NAUGHT! ALL WAYS ARE LAWFUL TO INNOCENCE. PURE FOLLY IS THE KEY TO INITIATION. SILENCE BREAKS INTO RAPTURE.',
          author: 'Aleister Crowley',
          source: 'The Book of Thoth (Atu 0: The Fool)'
        }
      },
      {
        id: 'kether_tree',
        label: 'Look down at the sleeping Sephirotic Circle in Queen’s Park',
        reply:
          'He points downward to Malkuth, then traces ten glowing stations upward toward the clouds. When the Major Trumps ascend from XXI The Universe through I The Magus, the Tree of Life will split the wet pavement and tower into the sky.',
        quote: {
          text: 'If then you do not make yourself equal to God, you cannot apprehend God; for like is known by like.',
          author: 'Hermes Trismegistus',
          source: 'Corpus Hermeticum XI.20'
        }
      },
      {
        id: 'kether_morning',
        label: 'Ask what waits beyond this endless red night',
        reply:
          'He tilts his chin upward, opens both small hands, and lets a single feather-light spark drift out of the blue lotus. Modern morning—bright steel, blue lake, dry socks, and an unbothered heart.',
        quote: {
          text: 'I am the Heart; and the Snake is entwined About the invisible core of the mind.',
          author: 'Aleister Crowley',
          source: 'Liber LXV: Liber Cordis Cincti Serpente, I:1'
        }
      }
    ],
    assignedCardIds: []
  }
];

// Hydrate each NPC's assignedCardIds deterministically from the 78 canonical Tarot quests
const npcById = new Map(NPCS.map((n) => [n.id, n]));
for (const card of [...MAJOR_ARCANA, ...MINOR_ARCANA]) {
  const giver = npcById.get(card.quest.giverNpcId);
  if (giver && !giver.assignedCardIds.includes(card.id)) {
    giver.assignedCardIds.push(card.id);
  }
}
