import type { OccultAspect, Quote } from '../types/game';
import { MODEST_MOUSE_REWARD_BOOK } from './modestMouseQuest';

export type SecretQuestId =
  | 'secret_tdot'
  | 'secret_the_six'
  | 'secret_leaflet'
  | 'secret_hogtown'
  | 'secret_yorkie'
  | 'secret_modest_mouse';

export type SecretWorldEntityId =
  | 'secret_drake'
  | 'secret_ice_prince'
  | 'secret_black_pig'
  | 'secret_modest_mouse';

export interface SecretQuestStep {
  stepNumber: 1 | 2 | 3;
  title: string;
  objective: string;
  hint: string;
}

export interface SecretQuestErrandRequirement {
  minOwnedBooks?: number;
  poultryCost?: number;
  produceCost?: number;
  requiresWorldEntity?: SecretWorldEntityId;
  requiresOathChoice?: boolean;
}

export interface SecretWorldEntitySpec {
  id: SecretWorldEntityId;
  questId: SecretQuestId;
  name: string;
  subtitle: string;
  locationLabel: string;
  pos: { x: number; z: number };
  accentHex: number;
  visualKind: 'drake' | 'ice_prince' | 'black_pig';
  ambientBark: string;
  greeting: string;
  monologue: string;
  dillonReaction: string;
  offerButtonLabel: string;
  completedReply: string;
  poultryCost?: number;
  produceCost?: number;
}

export interface SecretOathChoice {
  label: string;
  isSolemnOath: boolean;
  npcReply: string;
}

export interface SecretQuestRewardBook {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  accentHex: string;
  synopsis: string;
  dillonMarginNote: string;
  crowleyQuotes: [Quote, Quote, Quote];
  aspectBonus: Partial<Record<OccultAspect, number>>;
}

export interface SecretQuestSpec {
  id: SecretQuestId;
  title: string;
  shortTitle: string;
  tagline: string;
  giverNpcId: string;
  giverNpcName: string;
  giverDistrict: string;
  giverPos: { x: number; z: number };
  accentColor: string;
  accentHex: number;
  dialogButtonLabel: string;
  introPitch: string;
  dillonAcceptLine: string;
  inProgressReminder: string;
  errand: SecretQuestErrandRequirement;
  worldEntity?: SecretWorldEntitySpec;
  oathPrompt?: string;
  oathChoices?: SecretOathChoice[];
  completionButtonLabel: string;
  completionRevelation: string;
  dillonCompletionLine: string;
  steps: [SecretQuestStep, SecretQuestStep, SecretQuestStep];
  rewardBook: SecretQuestRewardBook;
}

export const SECRET_QUESTS: SecretQuestSpec[] = [
  {
    id: 'secret_tdot',
    title: 'T-Dot: The Solar Bubble',
    shortTitle: 'T-Dot',
    tagline: 'Why the year 2000 crash belonged to Tiphareth, the central dot on the Tree of Life.',
    giverNpcId: 'wanderer_carl_hung_up',
    giverNpcName: 'Carl Hung-Up',
    giverDistrict: 'Bloor Crystal Precinct',
    giverPos: { x: -40, z: -62 },
    accentColor: '#f5b841',
    accentHex: 0xf5b841,
    dialogButtonLabel: 'Ask about the real meaning of "T-Dot"',
    introPitch:
      'Listen closely, tailor. Every broker on Bay Street still calls the year 2000 crash a "dotcom bubble" because their charts ran out of ink. Nonsense! That collapse was a solar Qabalistic discharge straight out of Tiphareth, the central T-dot on the Tree of Life. Bring me 1 poultry to bribe a midnight typesetter and keep at least 1 Toronno bookstore volume in your satchel so I can prove how the city earned the name T-Dot.',
    dillonAcceptLine:
      'Wait, you are telling me the NASDAQ blew up because Bay Street accidentally invoked the sixth Sephirah? Fine, let me make sure I have a book and a chicken.',
    inProgressReminder:
      'To decode the Solar Bubble I need you carrying at least 1 book from any Toronno bookstore, plus 1 unfeathered poultry for my printer on Bloor.',
    errand: {
      minOwnedBooks: 1,
      poultryCost: 1
    },
    completionButtonLabel: 'Hand over 1 poultry & check the T-Dot proof',
    completionRevelation:
      'Look at the central dot on the Tree of Life! Six, Tiphareth, the Sun, pinned right where every path crosses. In March 2000, six thousand stock tickers tried to inflate an artificial sun out of vapour and popped the moment the real solar point shone through. The brokers blamed modems, yet the street poets knew immediately: this spot is forever T-Dot, the Solar Point! Take my privately bound folio before the ROM curators confiscate it.',
    dillonCompletionLine:
      'Honestly, "Tiphareth burst the tech bubble" makes about as much sense as anything else I have heard on Bloor Street after midnight.',
    steps: [
      {
        stepNumber: 1,
        title: 'Hear the T-Dot Hypothesis',
        objective: 'Start the secret quest with Carl Hung-Up in Bloor Crystal Precinct.',
        hint: 'Find Carl Hung-Up along Bloor Street West near (-40, -62).'
      },
      {
        stepNumber: 2,
        title: 'Gather Book & Poultry Proof',
        objective: 'Own at least 1 bookstore book and carry 1 poultry.',
        hint: 'Buy any book at a glowing Toronno bookstore and pick up 1 poultry.'
      },
      {
        stepNumber: 3,
        title: 'Claim Liber T-Dot',
        objective: 'Return to Carl Hung-Up to hear the T-Dot revelation and claim the reward book.',
        hint: 'Speak with Carl Hung-Up at (-40, -62) once you have a book and 1 poultry.'
      }
    ],
    rewardBook: {
      id: 'secret_book_tdot',
      title: 'Liber T-Dot: The Solar Point of the Bubble',
      subtitle: 'Tiphareth, the Year 2000 Discharge, and the True Name of Toronno',
      author: 'Carl Hung-Up (Marginalia by Dillon)',
      accentHex: '#f5b841',
      synopsis:
        'A slim yellow pamphlet arguing that every financial bubble pops whenever mortal vanity counterfeits Tiphareth, the central solar point of equilibrium on the Tree of Life.',
      dillonMarginNote:
        'I checked my bank balance after reading this and confirmed my savings account is safely insulated from both Tiphareth and the NASDAQ.',
      crowleyQuotes: [
        {
          text: 'There is a splendour in my name hidden and glorious, as the sun of midnight is ever the son.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis, Chapter III, verse 74'
        },
        {
          text: 'Hail unto Thee who art Ahathoor in Thy triumphing, even unto Thee who art Ahathoor in Thy beauty, who travellest over the Heavens in Thy bark at the Mid-course of the Sun.',
          author: 'Aleister Crowley',
          source: 'Liber Resh vel Helios (sub figura CC), Noon Adoration'
        },
        {
          text: "Man's sense of himself as separate from, and opposed to, the Universe is a bar to his conducting its currents. It insulates him.",
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction, Theorem 19'
        }
      ],
      aspectBonus: { fascination: 1, will: 1 }
    }
  },
  {
    id: 'secret_the_six',
    title: 'The Six: 6ixxer the Drake on the Spire',
    shortTitle: 'The Six',
    tagline: 'Track down 6ixxer the Drake boasting from the ledge of The Citadel.',
    giverNpcId: 'wanderer_rene_day_carts',
    giverNpcName: 'René Day-Carts',
    giverDistrict: 'Eastern Ferry Esplanade',
    giverPos: { x: 12, z: 120 },
    accentColor: '#e87a48',
    accentHex: 0xe87a48,
    dialogButtonLabel: 'Ask about "6ixxer the Drake" perched on The Citadel',
    introPitch:
      'Wait, tailor! Either my pineal gland has sprung a leak or a theatrical winged creature keeps perching right on the rim of The Citadel! Everyone along the quay calls him 6ixxer the Drake because six is Vau, Tiphareth, the Six! Walk up to the Citadel plaza on Front Street, see if 6ixxer the Drake is really there, and bring me back his confession so I can stop doubting my own spectacles.',
    dillonAcceptLine:
      'A mystical drake sitting on the edge of The Citadel and calling himself 6ixxer the Drake? Sure, let me walk over to Front Street and hear him out.',
    inProgressReminder:
      'Have you spoken with 6ixxer the Drake at the base of The Citadel yet? Look for him on the open Front Street plaza just northeast of the Citadel door, around (-25, 73).',
    errand: {
      poultryCost: 1,
      requiresWorldEntity: 'secret_drake'
    },
    worldEntity: {
      id: 'secret_drake',
      questId: 'secret_the_six',
      name: '6ixxer the Drake',
      subtitle: 'Self-Proclaimed Ruler of The Citadel Ledge',
      locationLabel: 'The Citadel Plaza (Front & University)',
      pos: { x: -25, z: 73 },
      accentHex: 0xe87a48,
      visualKind: 'drake',
      ambientBark:
        'Started on the spire now I run the whole Six! Wait, who is that down south? Tell me that is not Kendrix!',
      greeting:
        'Yo, pause by the tower, tailor, peep the silhouette: both claws off the Citadel, the coldest posture yet. I brood above Toronno with my feelings on my sleeve, watching Lake Aleister while I pray the south will leave.',
      monologue:
        'Look, six is the Hexagram, six is the Sun, six is the city where my moody hooks begun. I sit up on the ledge in the midnight glow, dropping melancholy verses on the patios below. Forty minutes of acoustic feels, asking for their sign, till their friends grab their coats for the 504 line. But lean in real close, keep your voice way down low: there is a Southern Wizard, Kendrix, who can wreck my whole flow. One triple-entendre spell and my whole aura sinks, every bard from Queens Quay starts to clown how I think. When a bassline rolls north across the lake in the night, I tuck behind the spire and turn off every light. So toss me 1 poultry for my trembling throat, and carry back my bars to that Frenchman by the boat.',
      dillonReaction:
        'He just confessed in couplets to both swooping off the Citadel for unrequested acoustic ballads AND hiding behind the spire antenna whenever a Southern Wizard named Kendrix clears his throat.',
      offerButtonLabel: 'Toss 1 poultry & take 6ixxer the Drake’s confession',
      completedReply:
        'Grade-A poultry, respect, now my chorus feels blessed! Tell René Day-Carts I am real, I was not left on read on King West. Keep my spire off the map, do not leak my GPS; if Kendrix drops a verse tonight I am filing for distress!',
      poultryCost: 1
    },
    completionButtonLabel: 'Report 6ixxer the Drake’s confession',
    completionRevelation:
      'Mon Dieu! So 6ixxer the Drake really is perched on The Citadel edge, boasting of the Six, troubling twilight patios with acoustic ballads, and quaking in his scales at the mere verbal craftsmanship of a Southern Wizard called Kendrix! Doubt vanishes before sheer theatrical panic. Here, take this bound monograph on Number Six before 6ixxer the Drake flies down here asking if I have heard any new dispatches from the south.',
    dillonCompletionLine:
      'I think, therefore I am never getting into a rhyming duel with a Southern Wizard named Kendrix.',
    steps: [
      {
        stepNumber: 1,
        title: 'Hear the 6ixxer the Drake Rumour',
        objective: 'Start the secret quest with René Day-Carts on Eastern Ferry Esplanade.',
        hint: 'Find René Day-Carts down by the southern ferry slip at (12, 120).'
      },
      {
        stepNumber: 2,
        title: 'Confront 6ixxer the Drake',
        objective: 'Meet 6ixxer the Drake at The Citadel plaza (-25, 73) with 1 poultry.',
        hint: 'Walk to Front & University just northeast of The Citadel door and offer 1 poultry.'
      },
      {
        stepNumber: 3,
        title: 'Claim Liber VI',
        objective: 'Return to René Day-Carts with the Drake confession to receive the reward book.',
        hint: 'Report back to René Day-Carts at (12, 120).'
      }
    ],
    rewardBook: {
      id: 'secret_book_the_six',
      title: 'Liber VI: 6ixxer the Drake on the Citadel Ledge',
      subtitle: 'Vau, the Hexagram, and the Hazards of Twilight Serenades',
      author: 'René Day-Carts (Marginalia by Dillon)',
      accentHex: '#e87a48',
      synopsis:
        'A dry philosophical field report on the occult number Six, tower ledges, and why theatrical spirits should never bring acoustic instruments to patio tables.',
      dillonMarginNote:
        'Crowley says to be firm and courteous with spirits, which is polite code for nodding twice and backing away before the second chorus starts.',
      crowleyQuotes: [
        {
          text: 'Every individual is essentially sufficient to himself. But he is unsatisfactory to himself until he has established himself in his right relation with the universe.',
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction, Theorem 22'
        },
        {
          text: 'Therefore fear not the Spirits, but be firm and courteous with them; for thou hast no right to despise or revile them; and this too may lead thee astray.',
          author: 'Aleister Crowley',
          source: 'Liber Librae (sub figura XXX), Section 8'
        },
        {
          text: 'In either awaits you a Companion; and that Companion is Yourself. Ye can have no other Companion.',
          author: 'Aleister Crowley',
          source: 'Liber Tzaddi vel Hamus Hermeticus (sub figura XC), verses 34 to 35'
        }
      ],
      aspectBonus: { will: 1, silence: 1 }
    }
  },
  {
    id: 'secret_leaflet',
    title: 'The Leaflet: Curse of the Ice Prince',
    shortTitle: 'The Leaflet',
    tagline: 'Calm the translucent 3:33 AM phantom skater haunting the Nathan Phillips rink.',
    giverNpcId: 'wanderer_soren_kierke_gourd',
    giverNpcName: 'Søren Kierke-Gourd',
    giverDistrict: 'St. Lawrence Star-Quarter',
    giverPos: { x: 56, z: 22 },
    accentColor: '#66b8ff',
    accentHex: 0x66b8ff,
    dialogButtonLabel: 'Ask about the phantom skater at 3:33 AM',
    introPitch:
      'Have you beheld the true face of Toronno despair, Dillon? At 3:33 AM a translucent Ice Prince in tattered blue and white robes skates frantic figure eights across the Nathan Phillips rink, firing cursed birch slapshots into the red mist! He insists his ghostly knees are seizing up from waiting since 1967. Bring 1 organic produce to the Ice Prince at Nathan Phillips Square so he can rest his spectral ankles, then return to me.',
    dillonAcceptLine:
      'An undead blue and white hockey prince firing ritual pucks at Nathan Phillips Square? Honestly, that is the most normal thing I have heard all night.',
    inProgressReminder:
      'Buy 1 organic produce from any Toronno produce shop and bring it to the Ice Prince skating at Nathan Phillips Square around (15, 16), right below the glowing TORONNO sign.',
    errand: {
      produceCost: 1,
      requiresWorldEntity: 'secret_ice_prince'
    },
    worldEntity: {
      id: 'secret_ice_prince',
      questId: 'secret_leaflet',
      name: 'The Ice Prince',
      subtitle: 'Phantom Skater of the Eternal First Round',
      locationLabel: 'Nathan Phillips Square Rink',
      pos: { x: 15, z: 16 },
      accentHex: 0x66b8ff,
      visualKind: 'ice_prince',
      ambientBark: 'NEXT AEON IS OUR YEAR! 1967 WAS MERELY THE EQUINOX OF THE GODS!',
      greeting:
        'WHOOSH! Keep your head up in the neutral zone, tailor! Do you smell ozone and frozen Zamboni exhaust? That is pure championship destiny warming up!',
      monologue:
        'Watch this wrist shot straight into the crimson fog! Every night at 3:33 AM I lace my astral blades, tape my cursed birch stick, and rehearse the victory parade down Yonge Street! Next Aeon is Our Year! 1967 Was Merely the Equinox of the Gods! Every game seven heartbreak was simply a Qabalistic ordeal purifying our defensive zone coverage! Wait, is that organic produce in your coat? Hand over 1 crisp organic item for my phantom knees before my third period cramps return!',
      dillonReaction:
        'He just called a fifty-nine-year championship drought a "Qabalistic ordeal purifying defensive zone coverage." Toronno really builds them differently.',
      offerButtonLabel: 'Give 1 organic produce for his phantom knees',
      completedReply:
        'Oh, marvellous electrolytes! My spectral hamstrings feel like 1967 all over again! Tell Søren Kierke-Gourd that this summer we are definitely signing a top pair defenceman in the Astral Plane!',
      produceCost: 1
    },
    completionButtonLabel: 'Tell Søren about the Ice Prince',
    completionRevelation:
      'Remarkable! To witness fifty-nine winters of collapse and still shout "Next Aeon is Our Year" on wet slush at 3:33 AM is the purest leap of absurd faith I have ever encountered outside Copenhagen! Take this blue and white leaflet I compiled in his honour. May your own hopes survive the first round of Malkuth.',
    dillonCompletionLine:
      'If I ever open my bookstore, I am putting this leaflet right beside Kierke-Gourd under "Optimism Against All Empirical Evidence."',
    steps: [
      {
        stepNumber: 1,
        title: 'Learn of the Ice Prince',
        objective: 'Start the secret quest with Søren Kierke-Gourd on Church Spire Row.',
        hint: 'Speak with Søren Kierke-Gourd at (56, 22) near Church & Queen.'
      },
      {
        stepNumber: 2,
        title: 'Soothe the Ice Prince',
        objective: 'Bring 1 organic produce to the Ice Prince at Nathan Phillips Square (15, 16).',
        hint: 'Pick up 1 organic produce at a grocer, then skate over to (15, 16) in front of the TORONNO sign.'
      },
      {
        stepNumber: 3,
        title: 'Claim Liber LXVII',
        objective: 'Return to Søren Kierke-Gourd to claim the reward book.',
        hint: 'Visit Søren Kierke-Gourd back at (56, 22).'
      }
    ],
    rewardBook: {
      id: 'secret_book_leaflet',
      title: 'Liber LXVII: The Leaflet of Eternal Next Year',
      subtitle: 'Skating Through the Equinox of 1967 Without Losing Nerve',
      author: 'Søren Kierke-Gourd (Marginalia by Dillon)',
      accentHex: '#66b8ff',
      synopsis:
        'An existential pamphlet meditating on blue and white loyalty, birch hockey sticks, and the strange cheerfulness required to keep believing after midnight.',
      dillonMarginNote:
        'The Ice Prince dropped a frozen puck in my pocket as a souvenir. It smells faintly of birch resin and misplaced spring optimism.',
      crowleyQuotes: [
        {
          text: 'Yea! deem not of change: ye shall be as ye are, & not other.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis, Chapter II, verse 58'
        },
        {
          text: 'There is help & hope in other spells. Wisdom says: be strong! Then canst thou bear more joy.',
          author: 'Aleister Crowley',
          source: 'Liber AL vel Legis, Chapter II, verse 70'
        },
        {
          text: 'Hail unto Thee who art Tum in Thy setting, even unto Thee who art Tum in Thy joy, who travellest over the Heavens in Thy bark at the Down-going of the Sun.',
          author: 'Aleister Crowley',
          source: 'Liber Resh vel Helios (sub figura CC), Sunset Adoration'
        }
      ],
      aspectBonus: { fluid: 1, will: 1 }
    }
  },
  {
    id: 'secret_hogtown',
    title: 'Hogtown: The Lost Black Pig',
    shortTitle: 'Hogtown',
    tagline: "Track down Diogenes's prized obsidian hog loose in the Corktown lanes.",
    giverNpcId: 'wanderer_diogenes_di_no_genes',
    giverNpcName: 'Diogenes Di-No-Genes',
    giverDistrict: 'Distillery Alchemical Ward',
    giverPos: { x: 104, z: 24 },
    accentColor: '#c9789e',
    accentHex: 0xc9789e,
    dialogButtonLabel: 'Ask why his lantern is aimed down Parliament Street',
    introPitch:
      'Forget honest citizens for five minutes, tailor! My prized obsidian hog bolted straight out of my cedar barrel and trotted south toward Corktown! People sneer and call Toronno "Hogtown" like an insult, yet that black pig has cleaner philosophical manners than half the Bay Street brokerage desks. Take 1 organic produce down Parliament Street to Front, coax my pig home, and I will hand you a grimoire worth ten silk cloaks.',
    dillonAcceptLine:
      'I have chased Tarot archetypes across half the city, so tracking a runaway black pig through Corktown feels surprisingly grounded.',
    inProgressReminder:
      'My lost black pig was last seen trotting south down Parliament Street toward Front Street around (104, 76). Bring 1 organic produce to win his trust.',
    errand: {
      produceCost: 1,
      requiresWorldEntity: 'secret_black_pig'
    },
    worldEntity: {
      id: 'secret_black_pig',
      questId: 'secret_hogtown',
      name: 'The Lost Black Pig',
      subtitle: 'Sovereign Obsidian Hog of Corktown',
      locationLabel: 'Front & Parliament (Corktown Crossroads)',
      pos: { x: 104, z: 76 },
      accentHex: 0xc9789e,
      visualKind: 'black_pig',
      ambientBark: 'OINK! (Suspiciously scholarly snorting in the mist)',
      greeting:
        'A sleek jet-black pig stands calmly at the Front & Parliament intersection, sniffing a damp brick curb as though grading its masonry.',
      monologue:
        'OINK! The obsidian hog tilts one glossy ear toward your pocket, clearly unimpressed by streetcar clangs, Bay Street slogans, or empty promises. He snorts twice at the crimson puddle and plants all four hooves firmly on the cobblestones until he catches the crisp green scent of overpriced organic produce.',
      dillonReaction:
        'This pig has better taste in groceries than I do, and significantly better posture than most wizards on Spadina.',
      offerButtonLabel: 'Offer 1 organic produce & guide him back',
      completedReply:
        "SNORT! With one delighted crunch, the Lost Black Pig trots briskly north up Parliament Street straight toward Diogenes's barrel, tail curled like a victorious Qabalistic glyph.",
      produceCost: 1
    },
    completionButtonLabel: 'Tell Diogenes his black pig is safe',
    completionRevelation:
      'Ha! Look at him curled right behind my barrel, snoring in total contempt of municipal real estate! Hogtown was never a slur, Dillon. A pig knows mud is mud, food is food, and pretentious wizards are just louder turnips. Take this little black leather chronicle of Hogtown before I use it to prop up my barrel lid.',
    dillonCompletionLine:
      'Crowley really did quote "you cannot make a silk purse out of a sow\'s ear" in Magick in Theory and Practice. Everything in this city connects.',
    steps: [
      {
        stepNumber: 1,
        title: 'Take the Hogtown Search',
        objective: 'Start the secret quest with Diogenes Di-No-Genes at Queen & Parliament.',
        hint: 'Find Diogenes beside his barrel at (104, 24).'
      },
      {
        stepNumber: 2,
        title: 'Find the Lost Black Pig',
        objective: 'Locate the Lost Black Pig in Corktown (104, 76) and coax it with 1 organic produce.',
        hint: 'Carry 1 organic produce and head south down Parliament Street to Front Street at (104, 76).'
      },
      {
        stepNumber: 3,
        title: 'Claim Liber Porcus Niger',
        objective: 'Return to Diogenes Di-No-Genes to claim the reward book.',
        hint: 'Walk back north along Parliament to Diogenes at (104, 24).'
      }
    ],
    rewardBook: {
      id: 'secret_book_hogtown',
      title: 'Liber Porcus Niger: Chronicles of Hogtown',
      subtitle: 'Earthy Pragmatism, Corktown Mud, and Unvarnished Nature',
      author: 'Diogenes Di-No-Genes (Marginalia by Dillon)',
      accentHex: '#c9789e',
      synopsis:
        'A plainspoken tract defending Hogtown against pompous mystics, proving that honest earth and stubborn pigs see through hypocrisy faster than any gilded temple.',
      dillonMarginNote:
        'Next time someone on Yonge Street calls Toronno "Hogtown" with a sneer, I am quoting Theorem 20 and nodding solemnly.',
      crowleyQuotes: [
        {
          text: 'Man can only attract and employ the forces for which he is really fitted.',
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction, Theorem 20'
        },
        {
          text: "You cannot make a silk purse out of a sow's ear. A true man of science learns from every phenomenon. But Nature is dumb to the hypocrite; for in her there is nothing false.",
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction, Theorem 20 Commentary'
        },
        {
          text: "Magick is the Science of understanding oneself and one's conditions. It is the Art of applying that understanding in action.",
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction, Theorem 23'
        }
      ],
      aspectBonus: { matter: 2 }
    }
  },
  {
    id: 'secret_yorkie',
    title: 'Yorkie: Oath Against the Beep Beep',
    shortTitle: 'Yorkie',
    tagline: 'Prove your good heart in Yorkville and swear to guard a tiny terrier from the Beep Beep.',
    giverNpcId: 'wanderer_donald_winni_cot',
    giverNpcName: 'Donald Winni-Cot',
    giverDistrict: 'Yorkville Cloister',
    giverPos: { x: 40, z: -92 },
    accentColor: '#7fd6a6',
    accentHex: 0x7fd6a6,
    dialogButtonLabel: 'Ask about adopting the little Yorkshire terrier',
    introPitch:
      'Ah, Dillon, you spotted the tiny Yorkshire terrier tucked inside my wool muffler! I know you long for a bright little companion beside your sewing chair, yet I am deeply reluctant to hand over a three-pound creature to just any nocturnal wanderer. First, prove your good heart by bringing 1 wholesome organic produce snack for the pup. Then you must stand before me and swear a solemn oath against the Beep Beep!',
    dillonAcceptLine:
      'Wait, what is the "Beep Beep"? Actually, do not answer yet, look at those little furry ears. I will get the nicest organic snack in Toronno right now.',
    inProgressReminder:
      'Before we discuss adopting this Yorkshire terrier, bring me 1 wholesome organic produce from any Toronno grocer so I know you have a gentle heart.',
    errand: {
      produceCost: 1,
      requiresOathChoice: true
    },
    oathPrompt:
      'Excellent, crisp organic produce! The little terrier is already wagging his tiny tuft of a tail. One final test remains, Dillon. Out there along Yonge, Bloor, and Spadina stalks the dreaded mechanical and astral menace known as the Beep Beep: impatient horns, lunging bumpers, and careless curbs! Will you swear the solemn Yorkie Guardian Oath?',
    oathChoices: [
      {
        label:
          'I solemnly swear by the Tree of Life and every dry sidewalk in Toronno to scoop this little Yorkie into my coat and shield him forever from the dreaded Beep Beep!',
        isSolemnOath: true,
        npcReply:
          'Spoken like a truly good-enough holding environment! The little terrier gives your thumb one decisive lick of approval. He is yours in spirit until dawn dries the streets, and I bestow upon you my protective grimoire against the Beep Beep!'
      },
      {
        label: 'Maybe he can just dodge the bumpers on his own? Terriers are pretty quick.',
        isSolemnOath: false,
        npcReply:
          'Absolutely not! A three-pound Yorkie does not negotiate with a 510 bumper or an impatient Beep Beep! Take a breath, look at his tiny bow, and swear the real oath.'
      },
      {
        label: 'What if I just yell "93!" loudly at the Beep Beep until it stops honking?',
        isSolemnOath: false,
        npcReply:
          'Shouting Qabalistic numbers at a speeding fender is terrible attachment parenting, Dillon! Swear to keep him safe in your arms from the Beep Beep.'
      }
    ],
    completionButtonLabel: 'Deliver 1 organic produce & swear the Yorkie Oath',
    completionRevelation:
      'A true guardian of small creatures! Every street in Toronno roars with impatient Beep Beeps, yet courage and steady attention keep a tiny friend safe through the darkest hour. Keep this protective booklet tucked beside your thimble, and remember your oath whenever a horn echoes down Yonge Street.',
    dillonCompletionLine:
      'No Beep Beep in Toronno is getting anywhere near my future bookstore terrier. I am putting a little velvet cushion right on the front counter for him.',
    steps: [
      {
        stepNumber: 1,
        title: 'Meet the Yorkville Terrier',
        objective: 'Ask Donald Winni-Cot in Yorkville Cloister about adopting the Yorkshire terrier.',
        hint: 'Find Donald Winni-Cot at (40, -92) near Yonge & Davenport.'
      },
      {
        stepNumber: 2,
        title: 'Prove Your Good Heart',
        objective: 'Bring 1 organic produce snack back to Donald Winni-Cot.',
        hint: 'Buy 1 organic produce at any Toronno produce grocer and return to (40, -92).'
      },
      {
        stepNumber: 3,
        title: 'Swear the Oath Against the Beep Beep',
        objective: 'Choose the solemn oath protecting the Yorkie from the Beep Beep to claim the reward book.',
        hint: "Commit fully to shielding the little terrier from the Beep Beep in Donald Winni-Cot's dialog."
      }
    ],
    rewardBook: {
      id: 'secret_book_yorkie',
      title: 'Liber Terrior: Ward Against the Beep Beep',
      subtitle: 'Courage, Curbside Vigilance, and the Protection of Small Friends',
      author: 'Donald Winni-Cot (Marginalia by Dillon)',
      accentHex: '#7fd6a6',
      synopsis:
        'A surprisingly fierce pocket manual combining balanced guardianship with practical curbside bravery against mechanical noise, bumpers, and the dreaded Beep Beep.',
      dillonMarginNote:
        'Honestly the best book I have picked up all night. The Yorkie chewed one corner of the dust jacket and improved the binding immediately.',
      crowleyQuotes: [
        {
          text: 'Humble thyself before thy Self, yet fear neither man nor spirit. Fear is failure, and the forerunner of failure: and courage is the beginning of virtue.',
          author: 'Aleister Crowley',
          source: 'Liber Librae (sub figura XXX), Section 7'
        },
        {
          text: 'Remember that unbalanced force is evil; that unbalanced severity is but cruelty and oppression; but that also unbalanced mercy is but weakness which would allow and abet Evil. Act passionately; think rationally; be Thyself.',
          author: 'Aleister Crowley',
          source: 'Liber Librae (sub figura XXX), Section 12'
        },
        {
          text: 'Every man has a right, the right of self-preservation, to fulfil himself to the utmost.',
          author: 'Aleister Crowley',
          source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction, Theorem 26'
        }
      ],
      aspectBonus: { silence: 1, matter: 1 }
    }
  },
  {
    id: 'secret_modest_mouse',
    title: 'The Modest Mouse of Toronno',
    shortTitle: 'Modest Mouse',
    tagline: 'A whispered musician legend about a supposedly humble street mouse hiding in plain sight.',
    giverNpcId: 'wanderer_neil_old',
    giverNpcName: 'Neil Old',
    giverDistrict: 'Queen-Hex West',
    giverPos: { x: -134, z: 26 },
    accentColor: '#ff7c5c',
    accentHex: 0xff7c5c,
    dialogButtonLabel: 'Ask about the legendary "Modest Mouse"',
    introPitch:
      'Keep your voice down, tailor. Between us old musicians on the strip, there is a famous street mouse running around Toronno that folks call the "Modest Mouse." Word is that Hurry, Glenn Ghoul, and The Workds have all crossed paths with it lately, and the other mice in the gutters know exactly where it scurries. Go ask the musicians and the named street mice around town and track that Modest Mouse down.',
    dillonAcceptLine:
      'Wait, you want me to interview Toronno street mice to track down a famous modest rodent? Honestly, after tonight, why not.',
    inProgressReminder:
      'Check with the other musicians (Hurry, Glenn Ghoul, The Workds) for rumors, and watch for street mice with nameplates now. Ask them where the "Modest Mouse" is hiding!',
    errand: {
      requiresWorldEntity: 'secret_modest_mouse'
    },
    completionButtonLabel: 'Tell Neil Old about the "Modest" Mouse',
    completionRevelation:
      'Ha! Told you it was unforgettable! Nobody who meets that arrogant three-inch diva ever forgets getting lectured about wet boots and planetary supercomputers. Keep that Pan-Dimensional Mouse Ledger safe in your satchel, kid.',
    dillonCompletionLine:
      'Not one single modest syllable came out of that rodent, though the Earth-as-a-supercomputer plumbing invoice is weirdly compelling.',
    steps: [
      {
        stepNumber: 1,
        title: 'Hear the Musician Rumor',
        objective: 'Accept the search for the "Modest Mouse" from Neil Old on Queen-Hex West.',
        hint: 'Speak with Neil Old along Queen-Hex West at (-134, 26).'
      },
      {
        stepNumber: 2,
        title: 'Question Musicians & Named Street Mice',
        objective: 'Ask the other musicians or the newly named street mice across Toronno where the Modest Mouse is.',
        hint: 'Hurry, Glenn Ghoul, The Workds, and four named street mice (Bartholomew, Gwendolyn, Percival, Toby) now share clues.'
      },
      {
        stepNumber: 3,
        title: 'Confront the "Modest" Mouse',
        objective: 'Find and speak with The "Modest" Mouse itself to receive its rare cosmological ledger.',
        hint: 'Look for the named mouse labeled The "Modest" Mouse scurrying along the downtown streets, or click Point Way.'
      }
    ],
    rewardBook: MODEST_MOUSE_REWARD_BOOK
  }
];

export const SECRET_WORLD_ENTITIES: SecretWorldEntitySpec[] = SECRET_QUESTS.flatMap((q) =>
  q.worldEntity ? [q.worldEntity] : []
);

export function getSecretQuestById(id: SecretQuestId | string): SecretQuestSpec | undefined {
  return SECRET_QUESTS.find((q) => q.id === id);
}

export function getSecretQuestByGiverNpcId(npcId: string): SecretQuestSpec | undefined {
  return SECRET_QUESTS.find((q) => q.giverNpcId === npcId);
}

export function getSecretWorldEntityById(
  entityId: SecretWorldEntityId | string
): SecretWorldEntitySpec | undefined {
  return SECRET_WORLD_ENTITIES.find((e) => e.id === entityId);
}

export function getSecretRewardBookById(bookId: string): SecretQuestRewardBook | undefined {
  return SECRET_QUESTS.find((q) => q.rewardBook.id === bookId)?.rewardBook;
}
