import type { BuildingSpec, OccultAspect } from '../types/game';
import type { EdgyBookItem } from './shopsAndEvents';

export interface CinemaCartoonReel {
  id: string;
  videoPath: string;
  title: string;
  year: number;
  archiveId: string;
  caption: string;
}

/**
 * Short looping Public Domain classic cartoons sourced from archive.org
 * (trimmed to tiny low-res vintage silver-screen loops in public/videos/).
 */
export const CINEMA_CARTOON_REELS: CinemaCartoonReel[] = [
  {
    id: 'reel_1',
    videoPath: '/videos/cinema_cartoon_1.mp4',
    title: 'Gertie the Dinosaur (Winsor McCay)',
    year: 1914,
    archiveId: 'Gertie',
    caption: 'Gertie chomping down a whole tree on flickering 1914 hand-drawn celluloid (archive.org/details/Gertie).'
  },
  {
    id: 'reel_2',
    videoPath: '/videos/cinema_cartoon_2.mp4',
    title: 'Betty Boop: Minnie the Moocher (Fleischer Studios)',
    year: 1932,
    archiveId: 'bb_minnie_the_moocher',
    caption: 'Cab Calloway’s ghostly walrus cave dance looping by candlelight (archive.org/details/bb_minnie_the_moocher).'
  },
  {
    id: 'reel_3',
    videoPath: '/videos/cinema_cartoon_3.mp4',
    title: 'Betty Boop: Snow White (Fleischer Studios)',
    year: 1933,
    archiveId: 'bb_snow_white',
    caption: 'Koko the Clown’s spectral snowy moonwalk on silver cloth (archive.org/details/bb_snow_white).'
  },
  {
    id: 'reel_4',
    videoPath: '/videos/cinema_cartoon_4.mp4',
    title: 'Jack Frost (Ub Iwerks ComiColor)',
    year: 1934,
    archiveId: 'JackFrost_',
    caption: 'Vintage ComiColor woodland bears in falling autumn leaves (archive.org/details/JackFrost_).'
  },
  {
    id: 'reel_5',
    videoPath: '/videos/cinema_cartoon_5.mp4',
    title: 'Popeye the Sailor Meets Sindbad the Sailor (Fleischer)',
    year: 1936,
    archiveId: 'Popeye_meetsSinbadtheSailor',
    caption: 'Two-headed giant Boola flexing in glorious 1936 Technicolor (archive.org/details/Popeye_meetsSinbadtheSailor).'
  },
  {
    id: 'reel_6',
    videoPath: '/videos/cinema_cartoon_6.mp4',
    title: 'Felix the Cat in Bold King Cole (Van Beuren)',
    year: 1936,
    archiveId: 'Felix_BoldKingCole',
    caption: 'Felix’s glowing lightbulb idea flickering over velvet seats (archive.org/details/Felix_BoldKingCole).'
  },
  {
    id: 'reel_7',
    videoPath: '/videos/cinema_cartoon_7.mp4',
    title: 'Superman (Fleischer Studios)',
    year: 1941,
    archiveId: 'superman_1941',
    caption: 'Vintage 1941 art-deco ray-beam spectacle looping in silent glory (archive.org/details/superman_1941).'
  }
];

export const CINEMA_BUILDINGS: BuildingSpec[] = [
  {
    id: 'cinema_obscura',
    name: 'Cinéma Obscura & Buttered Abyss',
    torontoCounterpart: 'Revue Art-House Cinema (Runes-Valles West)',
    districtId: 'queen_west',
    x: -172,
    z: -16,
    width: 11.2,
    depth: 9.2,
    height: 8.6,
    doorSide: 'south',
    purpose: 'Candlelit Rep Cinema screening looping public-domain cartoons & harbouring eccentric French/Franco-Canadian auteurs',
    interiorTheme: 'cinema',
    accentColor: '#e0607e',
    ambientQuote: {
      text: 'Cinema is truth at twenty-four frames a second—and stale organic popcorn at twelve dollars a bucket.',
      author: 'Projection Booth Placard',
      source: 'Cinéma Obscura & Buttered Abyss'
    },
    musicMode: 'indoor_traditional'
  },
  {
    id: 'cinema_poutine',
    name: 'Le Palace du Projectionniste Mouillé',
    torontoCounterpart: 'Fox Screening Hall (River-Veil & Danforth East)',
    districtId: 'lower_don',
    x: 172,
    z: -22,
    width: 11.2,
    depth: 9.2,
    height: 8.6,
    doorSide: 'south',
    purpose: 'Velvet East-End Cinema lit by tall candles, looping vintage archive cartoons while an auteur broods in the aisle',
    interiorTheme: 'cinema',
    accentColor: '#f0b85a',
    ambientQuote: {
      text: 'Please extinguish all astral lanterns before the 1920s cartoon begins; the candles are strictly for ambiance.',
      author: 'Usher’s Chalkboard',
      source: 'Le Palace du Projectionniste Mouillé'
    },
    musicMode: 'indoor_traditional'
  }
];

export const CINEMA_BUILDING_IDS = new Set<string>(CINEMA_BUILDINGS.map((b) => b.id));

export interface DirectorDialogOption {
  label: string;
  dillonLine: string;
  directorReply: string;
  dillonReaction: string;
}

export interface DirectorDialogStage {
  stageNumber: number;
  topicHeading: string;
  leadIn: string;
  options: [DirectorDialogOption, DirectorDialogOption, DirectorDialogOption];
}

export interface CinemaDirectorSpec {
  id: string;
  name: string;
  parodyOf: string;
  title: string;
  meshSlot: 'npc_director_1' | 'npc_director_2' | 'npc_director_3';
  accentColor: string;
  accentHex: number;
  homeCinemaId: 'cinema_obscura' | 'cinema_poutine';
  isMime?: boolean;
  greeting: string;
  stages: DirectorDialogStage[];
  rewardBookId: string;
  rewardSpeech: string;
  postCompletionLine: string;
}

export const CINEMA_DIRECTOR_BOOKS: EdgyBookItem[] = [
  {
    id: 'book_cinema_seventh_element',
    title: 'Ze Seventh Element: A Professional’s Confused Manifesto',
    author: 'Duc Croissant',
    publisher: 'Éditions Pellicule & Croissant',
    topic: 'High-Velocity Cinema & Cosmological Confusion',
    chickenPrice: 4,
    dollarDisplay: '$78.00',
    synopsis:
      'A wildly enthusiastic treatise on cinema that starts with four elements, adds a fifth, misplaces the sixth inside a hovering Parisian taxi, and insists every protagonist must wear a tiny beanie like a true professional.',
    dillonComment:
      'Seven elements, zero coherent taxonomy, yet somehow his enthusiasm for neon corridors is weirdly contagious.',
    quote: {
      text: 'A true professional adds elements until the projection booth glows.',
      author: 'Duc Croissant',
      source: 'Ze Seventh Element (Ch. 7, formerly Ch. 5)'
    },
    aspects: { fascination: 2, will: 1 }
  },
  {
    id: 'book_cinema_400_truffes',
    title: 'Les 400 Truffes: Nouvelle Vague Gastronomy & Camera Work',
    author: 'François Truffe',
    publisher: 'Cahiers de la Truffe Press',
    topic: 'Nouvelle Vague Cinema & Subterranean Fungi',
    chickenPrice: 4,
    dollarDisplay: '$82.00',
    synopsis:
      'Part impassioned film criticism, part 600-page recipe compendium explaining why jump-cuts pair exquisitely with shaved Périgord black truffles folded into warm butter, brioche, risotto, and cinema popcorn.',
    dillonComment:
      'Half the footnotes are about camera dollies and the other half are poaching temperatures. I am both enlightened and terribly hungry.',
    quote: {
      text: 'One slices time with a camera; the other slices black truffle with a Japanese mandoline.',
      author: 'François Truffe',
      source: 'Les 400 Truffes, p. 400'
    },
    aspects: { fluid: 2, matter: 1 }
  },
  {
    id: 'book_cinema_silent_gadgets',
    title: 'Mon Oncle’s Silent Blueprint of Modern Gadgets',
    author: 'Jacques Taxi',
    publisher: 'Atelier du Silence Absurde',
    topic: 'Silent-Film Architecture & Polite Catastrophes',
    chickenPrice: 5,
    dollarDisplay: '$94.00',
    synopsis:
      'Contains precisely twelve printed words and two hundred exquisitely drawn mechanical diagrams of revolving doors, whistling kettles, folding chairs, and over-engineered kitchen faucets.',
    dillonComment:
      'Not a single spoken sentence, yet it explains modern Toronno architecture better than every philosopher on Bloor.',
    quote: {
      text: '...Hmph. *politely bows to a folding chair*',
      author: 'Jacques Taxi',
      source: 'Mon Oncle’s Silent Blueprint, Plate XIV'
    },
    aspects: { silence: 2, fluid: 1 }
  },
  {
    id: 'book_cinema_arrival_2049',
    title: 'Arrival 2049: Why Sand Ruins Perfectly Good Lenses',
    author: 'Dani Vieille-Neuf',
    publisher: 'Presses Brutalistes de Montréal',
    topic: 'Monumental Acoustics & Anti-Sand Cinematography',
    chickenPrice: 5,
    dollarDisplay: '$96.00',
    synopsis:
      'An austere Franco-Canadian production diary detailing monumental brutalist acoustics, circular heptapod calligraphy, and forty-seven impassioned chapters cursing desert sand for ruining 70mm shutters.',
    dillonComment:
      'Reading this makes me deeply grateful for Toronno’s soaking crimson drizzle. At least rain doesn’t grind into shutter gears.',
    quote: {
      text: 'Rain wipes cleanly off glass. Sand stays inside your shutter ring until 2049.',
      author: 'Dani Vieille-Neuf',
      source: 'Arrival 2049: Production Diary'
    },
    aspects: { will: 2, silence: 1 }
  },
  {
    id: 'book_cinema_not_a_painter',
    title: 'Not a Painter: Rules of the Grand Celluloid Game',
    author: 'Jean Reblanc',
    publisher: 'Cinémathèque de la Règle',
    topic: 'Poetic Realism & Deep-Focus Camera Blocking',
    chickenPrice: 4,
    dollarDisplay: '$88.00',
    synopsis:
      'On every single page header, underlined twice in furious red grease pencil, appear the words "I DO NOT PAINT WATER LILIES OR BOATING PARTIES—THAT WAS MY FATHER!" alongside luminous essays on deep-focus cinema.',
    dillonComment:
      'Honestly, the sheer conviction of his denial makes the camera-blocking diagrams shine even brighter.',
    quote: {
      text: 'Everyone has their reasons—except people who hand me a paintbrush.',
      author: 'Jean Reblanc',
      source: 'Not a Painter, Preface'
    },
    aspects: { fascination: 1, matter: 2 }
  }
];

export const CINEMA_DIRECTOR_BOOK_IDS = new Set<string>(CINEMA_DIRECTOR_BOOKS.map((b) => b.id));

export const CINEMA_DIRECTORS: CinemaDirectorSpec[] = [
  {
    id: 'dir_duc_croissant',
    name: 'Duc Croissant',
    parodyOf: 'Luc Besson',
    title: 'Auteur of Ze Fifth, Sixth & Seventh Elements (A True Professional)',
    meshSlot: 'npc_director_1',
    accentColor: '#ff8a5c',
    accentHex: 0xff8a5c,
    homeCinemaId: 'cinema_obscura',
    greeting:
      'Ah, bonsoir, mon ami! Sit down, sit down near ze candles—do NOT trip on ze cables! I am Duc Croissant, and I tell you straight away: I am a PROFESSIONAL! Right now I am planning my grand masterpiece about ze fifth... wait, non, ze sixth... or perhaps ze SEVENTH element!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'Ze Fifth, Sixth & Seventh Element',
        leadIn:
          'Listen closely, mon petit sorcier! Everyone knows ze four boring elements—fire, water, wind, earth—très classique, oui? So I invent ZE FIFTH ELEMENT! Brilliant! Except last Tuesday I think: "Duc, why stop at five when you are a professional? What about ze SIXTH element? And ze SEVENTH?!" Only now I have completely forgotten what five, six, and seven actually ARE!',
        options: [
          {
            label: 'Suggest that in Thelema, the Fifth Element is Spirit (Atu XXI)',
            dillonLine:
              'In Crowley’s Qabalah, the fifth element crowning the pentagram is Spirit—Shin—uniting the four elemental quarters.',
            directorReply:
              'Sacrebleu! Spirit?! Wait—I thought ze fifth element was love! Or a flying taxi cab with very loud opera singing! Zen if Spirit is five and opera is six... zen ze SEVENTH element must be a perfectly flaky butter croissant at 3 AM! Oui! Write zat down!',
            dillonReaction:
              'He just promoted Viennoiserie to a cosmological pillar of the Tree of Life.'
          },
          {
            label: 'Ask whether six and seven might just be too many elements',
            dillonLine:
              'Don’t six and seven elements make the script a little hard for the audience to track?',
            directorReply:
              'Pffft! Mon ami, you sound like ze studio accountants in Paris! Nobody counts ze elements when ze spaceships are neon blue and ze villain has a very strange haircut! A true PROFESSIONAL adds elements until ze screen glows!',
            dillonReaction:
              'That explains a surprising amount about late-nineties sci-fi cinema.'
          },
          {
            label: 'Offer a bewildered nod about neon-haired protagonists',
            dillonLine:
              'Honestly, as long as there’s dramatic lighting and candles, people will probably roll with seven elements.',
            directorReply:
              'EXACTEMENT! You see?! Fire, water, wind, earth, love, haute-couture bandages, AND dramatic espresso! Seven! Wait... zat is eight if you count ze flying noodle cart. Sacrebleu, I need a bigger whiteboard!',
            dillonReaction:
              'He is now gesturing at the looping cartoon as though it holds the eighth element.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Being a True PROFESSIONAL',
        leadIn:
          'You understand, Dillon—ze secret of cinema is to be a PROFESSIONAL! Like my quiet hitman who drinks warm milk and waters his little potted houseplant! Always clean! Always disciplined! Except when I lose my reading glasses and accidentally splice two car chases into a medieval drama.',
        options: [
          {
            label: 'Ask if a professional really loses track of his own plot',
            dillonLine:
              'Isn’t keeping track of how many elements exist sort of... part of being a professional?',
            directorReply:
              'Hah! Amateur thinking, mon ami! A true PROFESSIONAL radiates total confidence EVEN WHEN he has no idea whether ze glowing crystal is Element Five or Element Seven! Look at my beret—does zis beret look uncertain to you?! NON!',
            dillonReaction:
              'The beret is tilted at an aggressively confident forty-five degrees.'
          },
          {
            label: 'Admire his dedication to potted houseplants & warm milk',
            dillonLine:
              'Honestly, carrying a small houseplant through a chaotic city sounds very grounding. I mostly carry damp occult folios.',
            directorReply:
              'Ah, magnifique! You have ze soul of a professional, Dillon! A houseplant, a velvet wizard hat, zero hesitation—even if we still do not know what ze sixth element does, we shoot it in CinemaScope!',
            dillonReaction:
              'He patted my shoulder so hard a candle flickered.'
          },
          {
            label: 'Ask why he is screening an ancient cartoon instead of his epic',
            dillonLine:
              'Wait—if you’re a high-budget action professional, why is a 1920s public-domain cartoon looping on the silver screen?',
            directorReply:
              'Chut! Listen to ze rhythm of zat little rubber-hose cartoon, mon ami! Pure velocity! Pure chaos! Zero studio notes! Every true PROFESSIONAL studies ze classic cartoons between planning Element Six and Element Seven!',
            dillonReaction:
              'Actually, watching a vintage cartoon by candlelight does feel weirdly hypnotic.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'Ze Grand Premiere in Toronno',
        leadIn:
          'Before you vanish back into ze crimson drizzle, mon ami, help a professional decide! For ze climax of my film—should ze hero unlock ze Seventh Element by singing an alien aria, driving a streetcar vertically up ze Citadel, or simply drinking a glass of milk with intense eye contact?',
        options: [
          {
            label: 'Vote for the vertical streetcar up The Citadel',
            dillonLine:
              'Definitely the TTC streetcar climbing vertically up The Citadel. Every Toronno commuter will weep with catharsis.',
            directorReply:
              'OH! GÉNIAL! A crimson 501 streetcar roaring straight past 6ixxer ze Drake on ze spire while opera blasts from ze loudspeakers! Zat is PURE cinema! Pure professionalism!',
            dillonReaction:
              'I may have just greenlit the wildest movie in Canadian history.'
          },
          {
            label: 'Vote for the intense milk-drinking eye contact',
            dillonLine:
              'Go with the quiet glass of milk and unbearable eye contact. Way cheaper on the special-effects budget.',
            directorReply:
              'Ah, très subtil! A slow zoom on ze glass of milk while six—non, seven!—elements spin invisibly in ze air! You truly understand ze art of ze PROFESSIONAL!',
            dillonReaction:
              'He is already scribbling "ELEMENT 7 = WHOLE MILK?" on his cuff.'
          },
          {
            label: 'Vote for the alien opera aria by candlelight',
            dillonLine:
              'Give the alien diva a spotlight right here among the candles. Let the aria shatter every wineglass in Queen West.',
            directorReply:
              'MAGNIFIQUE! Ze candles tremble, ze aria hits high F, and NOBODY asks what happened to Element Six! Mon ami, you have earned my rarest printed manifesto on ze craft!',
            dillonReaction:
              'He bows with theatrical flair and pulls a thick, glossy cinema volume from beneath his seat.'
          }
        ]
      }
    ],
    rewardBookId: 'book_cinema_seventh_element',
    rewardSpeech:
      'Voilà, mon ami! Take zis rare volume—my own treatise on ze Seventh Element and ze code of ze PROFESSIONAL! Guard it with your life, or at least keep it dry inside your coat!',
    postCompletionLine:
      'Bonsoir encore, mon ami! Wait—did we decide ze sixth element is magnetism or brioche? Never mind, a PROFESSIONAL improvises!'
  },
  {
    id: 'dir_francois_truffe',
    name: 'François Truffe',
    parodyOf: 'François Truffaut',
    title: 'Nouvelle Vague Auteur & Obsessive Truffle Gastronome',
    meshSlot: 'npc_director_1',
    accentColor: '#e8b86d',
    accentHex: 0xe8b86d,
    homeCinemaId: 'cinema_poutine',
    greeting:
      'Ah, bonsoir, cher ami! Welcome into ze warm dark of ze cinema! I am François Truffe—yes, "Truffe" like ze divine subterranean mushroom! People always ask me about ze Nouvelle Vague, yet what truly moves my heart is where one may lovingly shave fresh black truffles!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'Ze Philosophy of Ze Truffle',
        leadIn:
          'You see, mon ami, making a film and cooking wiz truffles are ze EXACT same art! Everyone thinks you merely toss a truffle into scrambled eggs and call it lunch—NON, NON, NON! Ze truffle requires patience, gentle butter at sixty-two degrees, and a handheld tracking shot down ze hallway!',
        options: [
          {
            label: 'Ask what unusual dishes he puts truffles into',
            dillonLine:
              'Wait—besides scrambled eggs and pasta, where else are you putting truffles?',
            directorReply:
              'Oh, mon Dieu, where do I NOT put zem?! Into warm brioche dough! Beneath ze skin of roast poultry—or seared organic tofu if one is gentle! Shaved thinly into potato velouté, folded into compound butter wiz shallots, whisked into a midnight beurre blanc, AND dusted lightly over cinema popcorn wiz flaky sea salt!',
            dillonReaction:
              'My stomach just growled loud enough to compete with the projector.'
          },
          {
            label: 'Ask whether his name inspired the recipes or vice versa',
            dillonLine:
              'Be honest, François—did you get into truffle cooking just because your last name is Truffe?',
            directorReply:
              'Heh-heh! Destin, mon ami—pure cinematic destiny! When a boy is born named François Truffe, ze universe hands him two sacred tools: a 35mm Arriflex camera AND a razor-sharp Japanese truffle mandoline! One slices time, ze ozzer slices fungus!',
            dillonReaction:
              'He holds up an imaginary mandoline with solemn Parisian reverence.'
          },
          {
            label: 'Mention Toronno’s overpriced organic produce stands',
            dillonLine:
              'You’d probably love the produce clerks around here—though they’d charge $110 for a single heirloom tomato.',
            directorReply:
              'Ah, $110 for a tomato?! Sacrebleu, zat is robbery! Now $110 for thirty grams of aromatic Périgord black truffle infused into warm crème fraîche wiz a whisper of nutmeg and chervil—ZAT is cinema! ZAT is poetry!',
            dillonReaction:
              'He kisses his fingertips while gazing rapturously at the flickering cartoon.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Les 400 Coups de Beurre (Elaborate Recipes)',
        leadIn:
          'Wait, wait—let me give you my personal midnight recipe for ze editing room! First, you sweat minced echalotes in Normandy butter until translucent like a bittersweet freeze-frame. Zen you deglaze wiz dry white Jura wine, reduce by half, fold in mascarpone, roasted chestnuts, AND three millimeters of freshly shaved winter truffle!',
        options: [
          {
            label: 'Ask what you actually pour that sauce onto',
            dillonLine:
              'That sounds astonishing, François, truly—but what are we pouring it over?',
            directorReply:
              'ANYTHING, mon cher Dillon! Hand-cut tagliatelle! Crispy seared gnocchi! A humble baked celeriac! Even warm sourdough torn wiz your bare hands while debating André Bazin at 2 AM! You can even tuck a tiny sliver of truffle inside a grilled cheese wiz Comté and watch grown critics weep!',
            dillonReaction:
              'Truffle and Comté grilled cheese might legitimately solve half the melancholy in Toronno.'
          },
          {
            label: 'Ask if he puts truffles in desserts too',
            dillonLine:
              'Please tell me you draw the line before dessert.',
            directorReply:
              'NEVER! Have you never tasted dark chocolate ganache infused overnight wiz black truffle honey and a pinch of fleur de sel?! Or poached autumn pear drizzled wiz white-truffle sabayon?! Mon ami, ze Nouvelle Vague has NO culinary borders!',
            dillonReaction:
              'I am never eating plain pocket drumsticks the same way again.'
          },
          {
            label: 'Connect truffles to Crowley’s hidden earth mysteries',
            dillonLine:
              'Growing silently underground in the dark beneath oak roots—a truffle is basically a Malkuth talisman you can eat.',
            directorReply:
              'OH! Magnifique! "A Malkuth talisman you can eat!" You speak like a true Cahiers du Cinéma essayist, Dillon! Yes! Hidden beneath ze dark soil, discovered only by patient noses and luminous intuition—just like a great film shot!',
            dillonReaction:
              'His eyes actually misted over at the phrase "Malkuth talisman."'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'Cinema, Appetite & Farewell',
        leadIn:
          'One final question before ze reel loops again, mon ami: when you finally open your sunlit bookshop on Spad-Aina, will you serve your readers plain tap water like a joyless ascetic, or will you hide a tiny jar of truffle salt behind ze counter for special evenings?',
        options: [
          {
            label: 'Promise to keep a secret jar of truffle buttered toast ready',
            dillonLine:
              'Deal. Warm tea, dry chairs, and a secret plate of truffle-buttered brioche for anyone soaked by the rain.',
            directorReply:
              'Bravo! BRAVO! Zat is ze cinema of real human tenderness! Here—take my rarest hardcover on Nouvelle Vague framing and truffle gastronomy for your future shelves!',
            dillonReaction:
              'The pages smell faintly of warm cedar and roasted hazelnuts.'
          },
          {
            label: 'Confess you can barely afford kale, let alone Périgord truffles',
            dillonLine:
              'Right now Landlord Andy Ryan wants my whole wallet, so truffle butter might have to wait until after the bookshop opens.',
            directorReply:
              'Ah, ze cruel landlords—always villains in every great French drama! Zen take my rarest cinema-and-truffle monograph as a free gift! When your bookshop shines, cook one humble omelette wiz love and remember François Truffe!',
            dillonReaction:
              'Warmest auteur in the entire ward.'
          },
          {
            label: 'Ask if he has a truffle recipe specifically for movie popcorn',
            dillonLine:
              'Before I go—what’s the exact ratio for truffle cinema popcorn?',
            directorReply:
              'Pop ze kernels in clarified butter, toss immediately in a warm steel bowl wiz finely grated aged Comté, cracked white pepper, and two drops—NEVER more!—of true truffle infusion! Here, take my rare book; ze full recipe is on page 400!',
            dillonReaction:
              'Page 400. Of course it is on page 400.'
          }
        ]
      }
    ],
    rewardBookId: 'book_cinema_400_truffes',
    rewardSpeech:
      'Tiens, mon ami! Take "Les 400 Truffes"—my rarest volume marrying camera pans and sublime truffle cookery! Never rush a tracking shot, and never scorch your butter!',
    postCompletionLine:
      'Bonsoir, cher Dillon! Remember—even a humble midnight soup becomes cinema wiz a whisper of shaved black truffle!'
  },
  {
    id: 'dir_jacques_taxi',
    name: 'Jacques Taxi',
    parodyOf: 'Jacques Tati',
    title: 'Silent-Film Absurdist & Master of Polite Catastrophes',
    meshSlot: 'npc_director_2',
    accentColor: '#86d1c6',
    accentHex: 0x86d1c6,
    homeCinemaId: 'cinema_obscura',
    isMime: true,
    greeting:
      '*A tall gentleman in a slightly-too-short raincoat tips his hat, accidentally hooks his umbrella onto an empty velvet cinema seat, untangles it with grave geometric dignity, puffs an unlit pipe, and gestures silently toward the flickering silver screen.* "...Hmph."',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'A Polite Pantomime in Row Four',
        leadIn:
          '*Jacques Taxi leans forward at a perilous 35-degree angle to inspect Dillon’s pointed wizard hat, then mimes pushing an invisible revolving glass door that spins him completely around three times until he somehow ends up sitting one row behind where he started. He raises a single approving eyebrow.*',
        options: [
          {
            label: 'Mime opening an invisible umbrella against the crimson drizzle',
            dillonLine:
              '*Dillon solemnly mimes popping open an invisible umbrella, gets blown slightly sideways by imaginary wind, and tips his velvet brim.*',
            directorReply:
              '*Jacques’s face lights up! He taps the bowl of his unlit pipe twice in silent applause, then mimes stepping neatly over an invisible puddle—only to pantomime his imaginary left shoe getting stuck with an exaggerated "plop!"* "...Tiens!"',
            dillonReaction:
              'We haven’t exchanged a single full sentence and I somehow feel more understood than with any Bay Street philosopher.'
          },
          {
            label: 'Try asking him aloud what his latest film is about',
            dillonLine:
              'Excuse me, Monsieur Taxi—are you filming a new movie here in Toronno?',
            directorReply:
              '*He politely holds up one gloved finger ("shh!"), points to a wobbling cinema candle, mimes a sleek futuristic glass skyscraper whose automatic doors refuse to open for anyone wearing a normal hat, and lets out a tiny, musical sigh.* "...Pff."',
            dillonReaction:
              'That was an entire ninety-minute critique of modern urban architecture performed in four seconds.'
          },
          {
            label: 'Point at the looping vintage cartoon on the silver screen',
            dillonLine:
              'That looping archive cartoon up there actually has terrific physical timing, doesn’t it?',
            directorReply:
              '*Jacques nods enthusiastically, stands on tiptoe to mimic the exact rubber-hose wobble of the cartoon character, accidentally bumps his elbow against the velvet armrest, bows politely to the chair to apologize, and adjusts his scarf.* "...Mmm!"',
            dillonReaction:
              'He just apologized to a folding chair with genuine French courtesy.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Ze Absurd Choreography of Modern Life',
        leadIn:
          '*Jacques Taxi beckons Dillon into the candlelit aisle and mimes operating an ultra-modern espresso machine with fourteen blinking invisible buttons. Every invisible button makes him hop slightly backward, check his wristwatch, dodge an imaginary jet of steam, and finally receive one microscopic thimble of coffee.*',
        options: [
          {
            label: 'Mime sipping the microscopic thimble with pinky raised',
            dillonLine:
              '*Dillon carefully accepts the invisible thimble, takes a tiny dignified sip, and nods gravely at the imaginary barista.*',
            directorReply:
              '*Jacques beams silently! He mimes dropping a single imaginary coin into a sleek parking meter, which immediately causes an invisible fountain to squirt his shoe while an imaginary streetcar dings right behind him.* "...Ah-ha!"',
            dillonReaction:
              'I am now 100% fluent in Jacques Taxi’s silent vocabulary.'
          },
          {
            label: 'Mime sewing pointed velvet sleeves at a midnight sweatshop',
            dillonLine:
              '*Dillon mimes pedaling a frantic sewing machine, pricking his thumb, and tossing a giant black wizard hat over his shoulder.*',
            directorReply:
              '*Jacques watches with deep, compassionate comedy. He mimes picking up the invisible fallen hat, brushing invisible lint off it, balancing it briefly on the tip of his umbrella like a circus seal, and placing it gently back on Dillon’s head.* "...Voilà."',
            dillonReaction:
              'Somehow that silent mime healed two weeks of Spad-Aina sweatshop exhaustion.'
          },
          {
            label: 'Ask if he ever actually uses spoken dialogue in his movies',
            dillonLine:
              'Do you really never need words at all to tell a whole story?',
            directorReply:
              '*He tilts his head, mimes a room full of chattering cocktail-party guests opening and closing their mouths like goldfish while nobody listens, then points to a single squeaking shoe in the quiet aisle that tells the whole human drama.* "...Shh-clack."',
            dillonReaction:
              '"Shh-clack." Truer words were never un-spoken.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'A Silent Gift by Candlelight',
        leadIn:
          '*Jacques Taxi checks his pocket watch, realizes the minute hand is apparently pointing at the ceiling, shrugs cheerfully, and mimes pulling an enormous invisible rope from the projection booth until a very real, slender hardcover book slides neatly out of his raincoat pocket into his hand.*',
        options: [
          {
            label: 'Accept the book with a deep silent theatrical bow',
            dillonLine:
              '*Dillon sweeps off his velvet hat, executes a crisp silent bow, and receives the rare cinema blueprint with both hands.*',
            directorReply:
              '*Jacques taps his pipe gently against his heel, gives a crisp two-finger salute toward the silver screen, and glides silently sideways between two rows of velvet seats without knocking over a single candle.* "...Au revoir."',
            dillonReaction:
              'Three spoken words in the entire conversation, and it felt like a masterpiece.'
          },
          {
            label: 'Mime stamping a cinema ticket and handing it back to him',
            dillonLine:
              '*Dillon mimes punching an imaginary stub with dramatic precision and slips it cleanly into Jacques’s breast pocket.*',
            directorReply:
              '*Jacques pats his pocket with delighted surprise, bows three degrees lower than Dillon, and presses the real hardcover gently into Dillon’s hands while smiling around his unlit pipe.* "...Merci."',
            dillonReaction:
              'I will treasure this absurd, nearly wordless blueprint forever.'
          },
          {
            label: 'Whisper a quiet thank-you so you don’t break the spell',
            dillonLine:
              'Thank you, Monsieur Taxi. Truly.',
            directorReply:
              '*He nods once, adjusts his raincoat collar, and politely tips his hat toward the flickering archive cartoon as the projector clicks softly overhead.* "...Hmph!"',
            dillonReaction:
              'Pure golden silence. Harpocrates himself would applaud.'
          }
        ]
      }
    ],
    rewardBookId: 'book_cinema_silent_gadgets',
    rewardSpeech:
      '*With a graceful tip of his umbrella and a tiny contented "...Voilà," Jacques Taxi presents his rarest nearly-wordless monograph on absurd modern architecture and silent cinema.*',
    postCompletionLine:
      '*Jacques Taxi tips his hat silently, pantomimes politely yielding right-of-way to a flickering candle flame, and offers a cheerful "...Hmph!"*'
  },
  {
    id: 'dir_dani_vieille_neuf',
    name: 'Dani Vieille-Neuf',
    parodyOf: 'Denis Villeneuve',
    title: 'Franco-Canadian Auteur of Monumental Gloom & Anti-Sand Activist',
    meshSlot: 'npc_director_3',
    accentColor: '#e6a65c',
    accentHex: 0xe6a65c,
    homeCinemaId: 'cinema_poutine',
    greeting:
      'Ah, salut, mon chum! Come in from ze rain—thank goodness it is RAIN and not SAND! I am Dani Vieille-Neuf, from Montréal! Listen to me, Dillon: I HATE ze desert! I HATE ze sand! And let me tell you right now, Mexico is ALSO not better!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'Ze Absolute Horror of Sand',
        leadIn:
          'You have NO idea what I have suffered for cinema, mon ami! Months—MONTHS!—standing in ze scorching desert! Ze sand gets EVERYWHERE! Inside my 70mm IMAX lens! Inside ze camera shutter! Inside my boots, my scarf, my thermos of café au lait! Crunch, crunch, crunch—every single frame sounds like chewing gravel!',
        options: [
          {
            label: 'Ask why he filmed in the desert if he hates sand so much',
            dillonLine:
              'Wait—if you hate sand this intensely, why on earth did you shoot two enormous desert epics?',
            directorReply:
              'Parce que ze cinema demands suffering, tabarnak! You read one book about giant worms and suddenly you are vacuuming fine beige dust out of a $400,000 lens at four in ze morning! And when I tried filming near ze border in Mexico? Still dust! Still blazing sun! Mexico was ALSO not better, mon ami!',
            dillonReaction:
              'He shudders visibly just remembering the lens-cleaning bill.'
          },
          {
            label: 'Point out that Toronno’s crimson drizzle is 100% sand-free',
            dillonLine:
              'Well, you’re safe in Toronno tonight—nothing here but damp cobblestones, crimson fog, and wet wool socks.',
            directorReply:
              'OH, MERCI CIEL! Give me soggy Québécois snow, give me crimson Toronno mist, give me candlelit rep cinemas ANY day! Rain you can wipe off a lens wiz one silk cloth! Sand?! Sand stays inside your focus ring until ze year 2049!',
            dillonReaction:
              'He wipes his viewfinder affectionately with a velvet handkerchief.'
          },
          {
            label: 'Ask about his obsession with monumental booming soundtracks',
            dillonLine:
              'Do you at least enjoy shaking the cinema seats with those enormous bass horns?',
            directorReply:
              'BWAAAAAHM! Oui, zat part I love! When ze low brass rattles every loose tooth in Row G, zat is pure Québécois poetry! Except when ze bass vibrates even MORE sand out of my camera tripod onto my sweater!',
            dillonReaction:
              'Even the cinema candles seemed to quiver when he said "BWAAAAAHM."'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Waiting for an Arrival by 2049',
        leadIn:
          'Look at zis endless midnight in Toronno, Dillon. Ze towering brutalist monoliths, ze drifting fog, ze strange circular glyphs chalked in alleys... honestly, it feels like time for an ARRIVAL! At ze very least by ze year 2049! Hopefully somewhere damp, overcast, and completely free of sand dunes!',
        options: [
          {
            label: 'Ask what kind of Arrival he is expecting',
            dillonLine:
              'An Arrival? Like giant obsidian shells hovering silently over Queen’s Pentacle Park?',
            directorReply:
              'Oui! Exactement! Imagine a gigantic matte-black pebble hovering quietly over Lake Aleister while a linguist deciphers circular ink-rings—ZERO sand, ZERO desert wind, ZERO gritty tripods! Just misty Canadian fields and profound melancholic silence until 2049!',
            dillonReaction:
              'Honestly, an alien linguist deciphering circular ink-rings fits right in next to Crowley’s Enochian tablets.'
          },
          {
            label: 'Ask if 2049 has any desert scenes he should worry about',
            dillonLine:
              'Wait—doesn’t 2049 famously have a huge orange dusty wasteland sequence too?',
            directorReply:
              'ARGH! Do NOT remind me, mon ami! Even when I tried to make a rainy neon future in 2049, somehow we STILL ended up in an orange dust-storm! I cannot escape ze sand! It follows me like a curse! Even Mexico could not save me!',
            dillonReaction:
              'The man has legitimate sand-related trauma.'
          },
          {
            label: 'Note how much he resembles a moody nocturnal Toronno local',
            dillonLine:
              'Between the overcoat, the existential dread, and hating dry heat, you fit right into Toronno.',
            directorReply:
              'Heh! A Montréal guy admitting Toronno has good gloomy weather—do NOT tell my cousins back home! Still, zis darkened candlelit screening room wiz a tiny looping vintage cartoon? Pure refuge from ze desert!',
            dillonReaction:
              'High praise indeed from a Montréal filmmaker.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'Protecting Ze Camera Lenses',
        leadIn:
          'Listen, Dillon—you are hunting seventy-eight mystic cards across zis misty city, oui? Promise me one thing as a fellow Canadian artist: if ANY of your Tarot cards depicts a scorching desert dune, handle it wiz gloves and do NOT open it near my camera bag!',
        options: [
          {
            label: 'Promise to keep desert cards sealed far from his lenses',
            dillonLine:
              'I solemnly swear: zero desert dust anywhere near your 70mm shutters. Only damp Spadina velvet.',
            directorReply:
              'Ah, merci beaucoup, mon chum! You are a gentleman and a true scholar of overcast cinema! Take zis rare production volume—it has all my notes on Arrival, 2049, and why sand is ze sworn enemy of art!',
            dillonReaction:
              'The book is sealed in a weatherproof archival slipcase—just in case of stray grains.'
          },
          {
            label: 'Warn him gently about Atu XIX (The Sun) and Egyptian dunes',
            dillonLine:
              'Uh... Crowley’s Thoth deck does have quite a lot of Egyptian symbolism, so maybe stay indoors until dawn.',
            directorReply:
              'Sacrebleu—Egyptian dunes?! Good! I am NOT leaving zis candlelit cinema until ze weather report guarantees 100% humidity! Here—take my rare cinema book before you step back out, and stay wet, mon ami!',
            dillonReaction:
              '"Stay wet" is possibly the strangest blessing I have received all night.'
          },
          {
            label: 'Suggest filming his next movie right on Lake Aleister Pier',
            dillonLine:
              'You should shoot your next Arrival right on Lake Aleister Pier—white gulls, dark water, zero desert.',
            directorReply:
              'OUI! Dark waves, white gulls, fog rolling off ze pier, an enormous slow cello note, and NOT ONE GRAIN OF SAND! Brilliant! Take my rarest volume for your collection, Dillon—we make cinema in ze mist!',
            dillonReaction:
              'He is already framing Lake Aleister through his thumb and forefinger.'
          }
        ]
      }
    ],
    rewardBookId: 'book_cinema_arrival_2049',
    rewardSpeech:
      'Tiens, mon chum! Take "Arrival 2049: Why Sand Ruins Perfectly Good Lenses"—a rare Franco-Canadian auteur edition! May your lenses stay clear and your skies stay pleasantly gloomy!',
    postCompletionLine:
      'Salut encore, Dillon! Still zero sand in zis cinema—and still waiting calmly for an Arrival by 2049!'
  },
  {
    id: 'dir_jean_reblanc',
    name: 'Jean Reblanc',
    parodyOf: 'Jean Renoir',
    title: 'Master of Poetic Realism (DECIDEDLY NOT A PAINTER!)',
    meshSlot: 'npc_director_2',
    accentColor: '#c98cf2',
    accentHex: 0xc98cf2,
    homeCinemaId: 'cinema_obscura',
    greeting:
      'Bonsoir, monsieur—and BEFORE you open your mouth, let me make ONE thing crystal clear: I am Jean Reblanc! I make ZE FILMS! I am NOT—repeat, NOT!—a PAINTER! Put away any questions about oil brushes immediately!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'NOT a Painter! (Never Was!)',
        leadIn:
          'Every single week in zis city, somebody walks past ze cinema marquee, squints at my scarf, and says: "Oh! Monsieur Reblanc! I LOVED your lovely pastel paintings of rosy ladies at a luncheon boating party!" SACREBLEU! Zat was my FAZZER! I direct MOTION PICTURES! Cameras, actors, deep focus—ZERO paintbrushes!',
        options: [
          {
            label: 'Innocently ask: "So you prefer watercolours instead of oils?"',
            dillonLine:
              'Oh, I apologize! So you’re more of a watercolour or pastel Impressionist?',
            directorReply:
              'MON DIEU!! NON!! NOT oils, NOT watercolours, NOT pastels, NOT charcoal sketches of sunny gardens! I do NOT paint AT ALL! Look at my hands—is zere linseed oil on my fingers?! NO! Only 35mm celluloid and candle wax! I am a FILM DIRECTOR!',
            dillonReaction:
              'His mustache is trembling with pure cinematic indignation.'
          },
          {
            label: 'Reassure him immediately that you love his films',
            dillonLine:
              'Of course, Monsieur Reblanc—Rules of the Game and Grand Illusion are towering masterpieces of cinema, not painting.',
            directorReply:
              'AH! Enfin!! A civilized human being in Toronno! Thank you, mon ami! You have NO idea how exhausting it is when bookstore clerks ask me to autograph museum postcards of sun-dappled parasols! I shoot CELLULOID, not canvas!',
            dillonReaction:
              'He exhales with theatrical relief and offers me a warm handshake.'
          },
          {
            label: 'Gently mention that his camera framing IS very painterly',
            dillonLine:
              'To be fair, the luminous lighting in your river scenes does look almost like a living Impressionist painting...',
            directorReply:
              'GAH!! Ze P-word again!! "Painterly"! Why can nobody simply say "splendid deep-focus choreography through three doorways" without dragging an easel into ze conversation?! I am a CINÉASTE, mon ami, NOT a Sunday sketcher!',
            dillonReaction:
              'Note to self: NEVER use the word "canvas," "palette," or "brushstroke" near Jean Reblanc.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Everyone Has Their Reasons',
        leadIn:
          'You know my famous rule of cinema, Dillon: "Ze terrible thing about zis world is zat everyone has zair reasons." Ze landlords have zair reasons, ze billionaires have zair reasons, even ze snooty museum tourists who hand me a palette knife and ask me to paint zair poodle have zair reasons—terrible, maddening reasons!',
        options: [
          {
            label: 'Ask how he deals with Toronno’s eccentric characters',
            dillonLine:
              'Out there in the drizzle, everyone from philosophers to rappers has their own wild logic. How do you frame a city like this?',
            directorReply:
              'Wiz empathy AND a wide moving camera, mon ami! Never judge ze poor fools from a stiff pedestal—follow zem through hallways, through candlelit rooms, through ridiculous dinner parties! Just... keep ze art-supply store brochures OUT of my dressing room!',
            dillonReaction:
              'Honestly, "follow them with empathy and a moving camera" is wonderful advice for surviving Toronno.'
          },
          {
            label: 'Joke that at least nobody confuses him with a magician',
            dillonLine:
              'Well, look on the bright side: half the town keeps mistaking ME for Aleister Crowley.',
            directorReply:
              'Heh-heh! Oh, mon pauvre ami! Now ZAT I understand! You walk down Spad-Aina minding your own business and people shout about pyramids, while I step out of a cinema and people ask why I stopped painting girls at ze piano! We are brothers in misidentification!',
            dillonReaction:
              'He laughs warmly—a booming, generous sound that fills the little theatre.'
          },
          {
            label: 'Ask what he thinks of the looping cartoon on the screen',
            dillonLine:
              'Wait—isn’t an animated cartoon technically made of thousands of tiny drawings and paintings?',
            directorReply:
              'WAIT A SECOND—STOP! Do NOT trap me wiz technicalities, mon ami! When drawings MOVE at twenty-four frames a second through a projector beam, zey transcend painting and become CINEMA! Pure moving light! Zero gilded gallery frames!',
            dillonReaction:
              'A razor-sharp loophole delivered at full volume.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'Ze Rules of Ze Celluloid Game',
        leadIn:
          'You have been a splendid companion in ze dark, Dillon. Before I return to my script notes—and before some passerby asks me to sketch Lake Aleister in pastels—tell me you will remember my true profession when you place my rare book on your shelves!',
        options: [
          {
            label: 'Swear to file it strictly under FILM, far from the Art History aisle',
            dillonLine:
              'I promise: top shelf under "Grand Cinema," three whole bookcases away from Impressionist Painting.',
            directorReply:
              'MAGNIFIQUE! Bless you, Dillon! You are ze finest future bookseller in all of Toronno! Take zis rare volume on ze Rules of ze Celluloid Game—and read ze header on every single page!',
            dillonReaction:
              'Every single page header says "NOT A PAINTER!" in bold crimson ink.'
          },
          {
            label: 'Tease him gently one last time about rosy boating parties',
            dillonLine:
              'Deal, Monsieur Reblanc—I won’t mention a single boating party or sun-dappled parasol ever again.',
            directorReply:
              'Hmph! Cheeky tailor! Yet you made me laugh—and laughter is ze heartbeat of cinema! Take my rarest cinema monograph anyway, mon ami, and tell everyone on Spad-Aina zat Jean Reblanc directs FILMS!',
            dillonReaction:
              'He wags a dramatic finger while grinning ear to ear.'
          },
          {
            label: 'Ask for one golden rule of cinema to carry back into the night',
            dillonLine:
              'Give me one director’s rule to remember out there in the red streets.',
            directorReply:
              'Always leave ze door open to reality, mon ami—let ze unexpected walk straight through ze frame! Now take my rare film treatise, and if anyone offers you a box of oil paints, run ze ozzer way!',
            dillonReaction:
              'Sage advice. I tuck the precious cinema book safely into my coat.'
          }
        ]
      }
    ],
    rewardBookId: 'book_cinema_not_a_painter',
    rewardSpeech:
      'Voilà, mon ami! Take "Not a Painter: Rules of the Grand Celluloid Game"! Remember: FILM DIRECTOR! Never a painter! Bon voyage dans la nuit!',
    postCompletionLine:
      'Bonsoir, Dillon! Still directing cinema, still ZERO oil brushes anywhere near my coat!'
  }
];

export const CINEMA_DIRECTOR_BY_ID = new Map(CINEMA_DIRECTORS.map((d) => [d.id, d]));

export function getCinemaBuildingById(id: string): BuildingSpec | undefined {
  return CINEMA_BUILDINGS.find((b) => b.id === id);
}

export function isCinemaBuildingId(id: string): boolean {
  return CINEMA_BUILDING_IDS.has(id);
}

/**
 * Picks ONE French/Franco-Canadian director to greet Dillon inside the entered cinema,
 * prioritizing directors Dillon hasn't finished yet (and preferring that cinema's regulars first).
 */
export function pickDirectorForCinemaVisit(
  cinemaId: string,
  completedDirectorIds: string[],
  visitCount: number
): CinemaDirectorSpec {
  const done = new Set(completedDirectorIds);
  const homePool = CINEMA_DIRECTORS.filter((d) => d.homeCinemaId === cinemaId);
  const homeUnfinished = homePool.filter((d) => !done.has(d.id));
  if (homeUnfinished.length > 0) {
    return homeUnfinished[Math.abs(visitCount) % homeUnfinished.length];
  }
  const anyUnfinished = CINEMA_DIRECTORS.filter((d) => !done.has(d.id));
  if (anyUnfinished.length > 0) {
    return anyUnfinished[Math.abs(visitCount) % anyUnfinished.length];
  }
  return CINEMA_DIRECTORS[Math.abs(visitCount) % CINEMA_DIRECTORS.length];
}

export function pickCartoonReelForVisit(cinemaId: string, visitCount: number): CinemaCartoonReel {
  const offset = cinemaId === 'cinema_poutine' ? 3 : 0;
  return CINEMA_CARTOON_REELS[(Math.abs(visitCount) + offset) % CINEMA_CARTOON_REELS.length];
}

export function getDirectorBookAspectBonus(bookId: string): OccultAspect | null {
  const b = CINEMA_DIRECTOR_BOOKS.find((x) => x.id === bookId);
  if (!b) return null;
  const key = Object.keys(b.aspects)[0] as OccultAspect | undefined;
  return key ?? null;
}
