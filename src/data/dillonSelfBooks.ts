import { readingNotes } from './readingNotes';
import type { BookRarity } from './shopsAndEvents';

export interface DillonSelfBookSpec {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  topic: string;
  rarity: BookRarity;
  dollarDisplay: string;
  synopsis: string;
  introText: string;
  quote: { text: string; author: string; source: string };
  dillonComment: string;
  /** Joyful reaction Dillon mutters when recovering his own misplaced manuscript in Toronno */
  pickupJoyLine: string;
  pos: { x: number; z: number };
  locationLabel: string;
}

/**
 * 15 self-written occult & autobiographical manuscripts by Dillon himself —
 * chronicling his spiritual toils with Ewk (sharp, unsparing exasperation),
 * Coalbucket (wry, affectionate frustration), and the bellends at Toronno Thelema
 * (exasperated good humour). Scattered across Toronno for Dillon to recover!
 */
export const DILLON_SELF_BOOKS: DillonSelfBookSpec[] = [
  {
    id: 'dillon_self_01',
    title: 'Notes Toward a Book Ewk Will Never Read (Because He Banned Me First)',
    subtitle: 'Tractate I on r/zen Gatekeeping & Circular Pedantry',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Ewk',
    rarity: 'rare',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'A hand-stitched quarto cataloguing forty-seven times Dillon cited a primary Zen text word-for-word only for Ewk to tell him to "read a book" and slam the modmail shutter.',
    introText:
      'I started this notebook in genuine goodwill, thinking a sharp debate about Linji and Huangbo might knock the dust off my Crowley annotations. Instead I spent four months watching Ewk accuse every historical Buddhist on earth of running a secret church while he stood guard over an internet forum like an unpaid customs inspector with a megaphone.',
    quote: {
      text: 'When a man shouts "read a book!" at someone holding three editions of the exact book in his hands, the book was never the point.',
      author: 'Dillon',
      source: 'Unbound Notebook I, Spad-Aina Desk, 2:14 AM'
    },
    dillonComment:
      'Honestly, re-reading this makes my shoulders drop. I wasn’t crazy—Ewk really did argue like a haunted turnstile.',
    pickupJoyLine:
      'Oh! There it is! My very first Ewk notebook—still dry inside its oilcloth wrapper! Finding my own pages feels better than finding fifty dollars.',
    pos: { x: -248, z: 122 },
    locationLabel: 'Humber West Shoreline Pier'
  },
  {
    id: 'dillon_self_02',
    title: 'Wet Socks and Empty Bowls: Letters to a Stubborn German Coalbucket',
    subtitle: 'An Affectionate Rebuttal in Twelve Damp Chapters',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Coalbucket',
    rarity: 'uncommon',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon’s fond, slightly exasperated chronicle of trying to discuss Qabalistic gematria with Coalbucket while Coalbucket insists on boiling water and inspecting Dillon’s boots.',
    introText:
      'Every time I bring Coalbucket a hard-won correspondence from Liber 777, he sighs in German, calls me a Dummkopf, and asks whether I have eaten anything warm since Tuesday. Infuriating? Yes. Secretly the sanest friend I have in this entire crimson night? Also yes—though I will never admit it on Disbar.',
    quote: {
      text: 'A friend who hands you dry socks while mocking your Tarot chart has already out-initiated half the secret orders in Europe.',
      author: 'Dillon',
      source: 'Wet Socks and Empty Bowls, Preface'
    },
    dillonComment:
      'I should probably lend Coalbucket a copy once I figure out who on earth still binds books.',
    pickupJoyLine:
      'Ha! My Coalbucket essays! I thought a streetcar splashed these into oblivion last week—glad to have them back in my coat!',
    pos: { x: -136, z: 126 },
    locationLabel: 'Exhibition Waterfront Breakwater'
  },
  {
    id: 'dillon_self_03',
    title: 'Minutes of the Toronno Thelema Meetup (None of Which Anyone Agreed On)',
    subtitle: 'A Field Study of Enthusiastic Bellends & Lukewarm Lager',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Toronno Thelema',
    rarity: 'uncommon',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon’s remarkably patient log of nineteen lodge nights where six acolytes talked simultaneously over Aleister Crowley’s simplest sentences while insisting they had quit copium.',
    introText:
      'God bless the bellends at Toronno Thelema—truly, they mean well—but if you ask them what "Do what thou wilt" means, one guy cites a bumper sticker, another spills cheap pilsner on Liber AL, and three others start arguing about whether the patio heater counts as an astral temple. Somehow I still keep going back.',
    quote: {
      text: 'Every man and every woman is a star, though several stars in Toronno could really stand to let somebody else finish a sentence.',
      author: 'Dillon',
      source: 'Lodge Minutes, Beer-Stained Copy'
    },
    dillonComment:
      'Total bellends, every last one of them—and yet I’d miss their racket if the lodge ever went quiet.',
    pickupJoyLine:
      'Yes! My Toronno Thelema minutes! Even the beer rings on page four are intact—what a lovely little rescue.',
    pos: { x: 48, z: 128 },
    locationLabel: 'Harbourfront East Cedar Slip'
  },
  {
    id: 'dillon_self_04',
    title: 'The Code of Misconduct: A Forensic Autopsy of Ewk’s High Horse',
    subtitle: 'Why Arguing with a Brick Wall Leaves Only Scraped Knuckles',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Ewk',
    rarity: 'epic',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'A blistering, meticulously cross-referenced takedown of Ewk’s rhetorical sleight-of-hand—part logical diagram, part exorcism of wasted midnight hours.',
    introText:
      'I tried politeness. I tried citations. I tried humour. With Ewk, politeness is "dishonesty," citations are "off-topic," and humour is "harassment." Writing this monograph was the only way to stop letting a petty online schoolmaster live rent-free next to my Liber 777 tables.',
    quote: {
      text: 'Beware the man who preaches "no authority" from a self-built wooden podium with a ban button bolted to the armrest.',
      author: 'Dillon',
      source: 'Forensic Autopsy, Ch. IV'
    },
    dillonComment:
      'Still stands up on every single page. Zero nostalgia for Ewk—just sheer relief that I finally closed that browser tab.',
    pickupJoyLine:
      'Oh, brilliant! My Forensic Autopsy manuscript! I wrote the sharpest paragraphs of my life in this thing—so glad I found it!',
    pos: { x: 178, z: 124 },
    locationLabel: 'Port Lands Eastern Quay'
  },
  {
    id: 'dillon_self_05',
    title: 'Ninety-Three Ways Coalbucket Ruined My Best Metaphysical Epiphany',
    subtitle: 'And Why He Was Annoyingly Right About Seventy of Them',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Coalbucket',
    rarity: 'rare',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'A pocket collection of Dillon’s grandest nocturnal breakthroughs immediately punctured by Coalbucket’s dry one-liners about soup, cold ears, and washing teacups.',
    introText:
      'Example #14: I spent three hours aligning the 501 streetcar schedule with the thirty Aethyrs of Liber 418. Coalbucket replied: "Ach, Dillon, the tram is simply late because it is snowing." I sulked for twenty minutes, drank some oolong, and wrote it down anyway because he made me laugh.',
    quote: {
      text: 'The highest grade of practical Qabalah may simply be having one honest German friend who refuses to let you float off the floorboards.',
      author: 'Dillon',
      source: 'Ninety-Three Ways, Entry #70'
    },
    dillonComment:
      'Frustrating man. Wonderful friend. Still refuses to admit the 501 tram has a distinct Saturnian vibration, though.',
    pickupJoyLine:
      'Aha! Ninety-Three Ways! I was wondering where this chapbook slipped out of my satchel—really happy to have this one back.',
    pos: { x: 288, z: 118 },
    locationLabel: 'Ashbridge’s Misty Beaches Boardwalk'
  },
  {
    id: 'dillon_self_06',
    title: 'Beer Foam on the Pentagram: Surviving Twelve Acolytes at Once',
    subtitle: 'Practical Etiquette for Loud Esoteric Basements',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Toronno Thelema',
    rarity: 'uncommon',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'A warm-hearted survival guide to nodding politely while Toronno Thelema regulars debate whether Crowley would have preferred craft IPA or cheap tallboys.',
    introText:
      'You sit down hoping to ask one serious question about the Book of Thoth, and suddenly Darron is explaining astrology via hockey playoffs while two guys in crooked robes insist they only took copium "for astral calibration." You laugh, order another pint, and save your real reading for the walk home.',
    quote: {
      text: 'Never expect silence in a room full of self-declared mages who just discovered a twelve-pack on sale.',
      author: 'Dillon',
      source: 'Beer Foam on the Pentagram, Rule 2'
    },
    dillonComment:
      'Ridiculous bunch, honestly—but at least nobody at the meetup ever pretended to be a solemn billionaire.',
    pickupJoyLine:
      'Look at that—Beer Foam on the Pentagram! Right where I dropped it after last Thursday’s meetup. What a good find!',
    pos: { x: -296, z: 36 },
    locationLabel: 'Swansea West End Ravine'
  },
  {
    id: 'dillon_self_07',
    title: 'Against the Cult of "Read a Book!": Notes on Ewk’s Paper Fortress',
    subtitle: 'How Not to Study Zen, Crowley, or Anything Else Alive',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Ewk',
    rarity: 'rare',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon’s crisp polemic against turning liberating Zen dialogues into a miserable courtroom where Ewk plays judge, bailiff, and stenographer simultaneously.',
    introText:
      'Actual Zen Masters pointed at oak trees, laughed at themselves, and shared tea with fools. Ewk treats every Zen record like a legal deposition designed to prove that everyone else in the room is illiterate. No wonder the whole subreddit feels like a fluorescent DMV at midnight.',
    quote: {
      text: 'If your reading of Joshu makes you meaner, louder, and lonelier every year, you have read the ink and missed the tree.',
      author: 'Dillon',
      source: 'Ewk’s Paper Fortress, Conclusion'
    },
    dillonComment:
      'Not a shred of charity wasted here, and frankly none deserved. Writing this cleared my head for a whole week.',
    pickupJoyLine:
      'Oh, thank goodness! My Paper Fortress draft—not a single smudge on the ink. I’m genuinely thrilled to recover this one!',
    pos: { x: -224, z: -76 },
    locationLabel: 'High Park Western Clearing'
  },
  {
    id: 'dillon_self_08',
    title: 'Why Coalbucket Won’t Admit Uncle Al Had a Sense of Humour',
    subtitle: 'A Friendly Debate Across Seven Hundred Disbar Messages',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Coalbucket',
    rarity: 'uncommon',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon gathers his funniest Crowley passages solely to prove to Coalbucket that Uncle Al wasn’t always brooding in velvet drapery.',
    introText:
      'Coalbucket pictures Aleister Crowley permanently glowering on a mountain crag, so I compiled every self-mocking joke from The Book of Lies and Confessions to prove Uncle Al laughed at himself constantly. Coalbucket read three pages and said, "Na gut, he was a funny Rascal, now eat your soup." Progress!',
    quote: {
      text: 'Half of spiritual maturity is noticing when your teacher—and your best friend—are grinning behind a stern moustache.',
      author: 'Dillon',
      source: 'Disbar Marginalia, Vol. III'
    },
    dillonComment:
      'Still counts as a victory in my ledger, even if Coalbucket immediately pivoted back to lentil stew.',
    pickupJoyLine:
      'Hey! My Uncle Al humour anthology! I’d completely forgotten I left this wrapped in twine over here—makes my whole night!',
    pos: { x: -282, z: -186 },
    locationLabel: 'Junction North Rail Siding'
  },
  {
    id: 'dillon_self_09',
    title: 'Copium Rehab & Other Myths of the Toronno Lodge',
    subtitle: 'Compassionate Satire from the Back Bench',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Toronno Thelema',
    rarity: 'rare',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'An affectionate, lightly exasperated chronicle of the Toronno Thelema crew swearing they’ve "completely quit copium" while passionately defending five contradictory theories per minute.',
    introText:
      'Whenever someone at the lodge announces they have achieved total astral detachment, you know they are thirty seconds away from a forty-minute monologue about their ex-roommate’s Tarot spread. Frustrating? A little. Human and oddly endearing in the freezing Toronno drizzle? Completely.',
    quote: {
      text: 'The first sign someone is still deep in denial about copium is a laminated certificate proving they beat it.',
      author: 'Dillon',
      source: 'Back Bench Chronicles, Ch. VI'
    },
    dillonComment:
      'I teased them mercilessly here, yet I hope they all find peace—and slightly better lager.',
    pickupJoyLine:
      'Oh, wonderful—my Back Bench Chronicles! Always cheers me up to get my own notebooks safely back into my coat.',
    pos: { x: -146, z: -242 },
    locationLabel: 'Egg-Linton West Astral Terrace'
  },
  {
    id: 'dillon_self_10',
    title: 'Unbound Signatures: On Writing Occult Books Nobody Can Bind Anymore',
    subtitle: 'A Quiet Elegy with Waxed Linen Thread & Tea Stains',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Bookbinding & Craft',
    rarity: 'epic',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon’s personal reflections on filling drawer after drawer with self-written esoteric treatises while mourning the vanished art of hand bookbinding—with Coalbucket’s practical encouragement pencilled at the back.',
    introText:
      'Between sweatshop shifts and late-night walks, I have written enough pages to fill half a cedar bookcase, yet every craft binder I ever knew closed shop years ago. Still, Coalbucket told me to stop moping and buy a bone folder myself—which is annoyingly sensible advice.',
    quote: {
      text: 'Even an unbound manuscript stitched crookedly by candlelight holds truer magick than ten thousand glossy corporate manifestos.',
      author: 'Dillon',
      source: 'Unbound Signatures, Folio 9'
    },
    dillonComment:
      'One day every single one of my notebooks is going to sit on a real cedar shelf in my own Spad-Aina shop.',
    pickupJoyLine:
      'My Unbound Signatures! I was genuinely heartbroken thinking I’d lost this one—finding it feels like a small miracle!',
    pos: { x: -22, z: -266 },
    locationLabel: 'Law-Rence Northern Crestway'
  },
  {
    id: 'dillon_self_11',
    title: 'Ewk vs. Basic Reading Comprehension: Selected Transcripts',
    subtitle: 'Annotated with Extreme Exhaustion',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Ewk',
    rarity: 'rare',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Verbatim transcripts of circular arguments in which Ewk demands definitions, rejects dictionary definitions, and then declares victory because Dillon stepped away to make tea.',
    introText:
      'Looking at these transcripts printed on actual paper cures any lingering urge to argue online ever again. Ewk does not want truth, conversation, or Zen; Ewk wants an endless loop where everyone else gets tired first. Congratulations, Ewk—you win the empty parking lot.',
    quote: {
      text: 'The cleanest way to defeat an inexhaustible sophist is to close the laptop and walk outside into real weather.',
      author: 'Dillon',
      source: 'Selected Transcripts, Postscript'
    },
    dillonComment:
      'Zero soft feelings for Ewk here—just pure satisfaction that my feet are on real cobblestones instead of his forum.',
    pickupJoyLine:
      'Ha! My Ewk transcripts! Better in my pocket as comic relief than haunting my head—happy to snag this back!',
    pos: { x: 128, z: -232 },
    locationLabel: 'Forest Seal Upper Escarpment'
  },
  {
    id: 'dillon_self_12',
    title: 'Kettle Steam as Qabalistic Pillar: My Apology to Coalbucket',
    subtitle: 'Short Meditations After Losing an Argument at 3 AM',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Coalbucket',
    rarity: 'rare',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'A surprisingly tender little pamphlet in which Dillon concedes—grudgingly, with jokes—that Coalbucket’s plain Zen attention actually sharpens his Crowley studies instead of wrecking them.',
    introText:
      'I grumbled all week when Coalbucket told me to stop over-symbolizing the rain and just listen to the kettle boil. Then one freezing night on Dundas I actually tried it, and for thirty seconds the whole city stopped clenching its teeth. Damn it, Coalbucket—don’t let this go to your head.',
    quote: {
      text: 'First listen to the kettle; only afterward draw the hexagram. Otherwise you just scorch the saucepan.',
      author: 'Dillon',
      source: 'Kettle Steam as Qabalistic Pillar, p. 11'
    },
    dillonComment:
      'If Coalbucket ever finds out I wrote an apology pamphlet, he will frame it above his sink forever.',
    pickupJoyLine:
      'Oh, my Kettle Steam pamphlet! I love this little book—so glad it didn’t blow into Lake Aleister!',
    pos: { x: 248, z: -184 },
    locationLabel: 'St. Clairvoyance East Overlook'
  },
  {
    id: 'dillon_self_13',
    title: 'How to Preach Crowley to Twelve Bellends Without Losing Your Voice',
    subtitle: 'Lessons from the Toronno Thelema Table',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Toronno Thelema',
    rarity: 'uncommon',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'A good-humoured tactical manual for sneaking one accurate historical fact about Uncle Al into a loud Toronno Thelema meetup before someone changes the subject to UFOs.',
    introText:
      'Step one: wait for everyone to take a sip of beer simultaneously. Step two: deliver one crystal-clear sentence about Liber 777 in under four seconds. Step three: smile warmly as they immediately start arguing about whether Atlantis had streetcars. Honestly, you can’t stay mad at them for long.',
    quote: {
      text: 'If you cannot chuckle at your fellow seekers—and at yourself—the occult will turn you sour in six months.',
      author: 'Dillon',
      source: 'Toronno Thelema Table Manual, Ch. II'
    },
    dillonComment:
      'Bless those glorious bellends. At least they show up in the rain.',
    pickupJoyLine:
      'Brilliant! My Toronno Thelema voice-saving manual! Nothing beats rescuing one of my own manuscripts from the night.',
    pos: { x: 212, z: -64 },
    locationLabel: 'Dan-Fourth Outer Lantern Walk'
  },
  {
    id: 'dillon_self_14',
    title: 'The Quiet Ledger of Unanswered Questions (No Thanks to Ewk)',
    subtitle: 'What Survived After Leaving the Noise Behind',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Ewk & Solitude',
    rarity: 'epic',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon contrasts the mean-spirited noise of Ewk’s Endless-Ban Kingdom with the genuine quiet curiosity he discovered walking Toronno’s back alleys alone.',
    introText:
      'Ewk made studying feel like being interrogated under a buzzing strip light by somebody who hates books almost as much as he hates people. Once I stepped away from that bitter circus and carried my own notebooks through Toronno, every page started breathing again.',
    quote: {
      text: 'Real inquiry feels like opening a window at midnight, never like signing a confession for an angry hall monitor.',
      author: 'Dillon',
      source: 'Quiet Ledger, Entry 41'
    },
    dillonComment:
      'Glad I kept writing even when Ewk tried to turn the whole tradition into a barbed-wire fence.',
    pickupJoyLine:
      'Yes! My Quiet Ledger! I’m genuinely smiling—having my own writing safely back in my coat feels wonderful.',
    pos: { x: 286, z: 18 },
    locationLabel: 'Leslieville Outer Brickyard'
  },
  {
    id: 'dillon_self_15',
    title: 'Liber Spad-Aina: Collected Toils of a Midnight Apprentice',
    subtitle: 'Crowley, Coalbucket, Thelema Bellends & The Long Way Home',
    author: 'Dillon (Self-Written Manuscript)',
    topic: 'Spiritual Toils · Collected Works',
    rarity: 'legendary',
    dollarDisplay: '$0 CAD (Author’s Copy)',
    synopsis:
      'Dillon’s magnum opus manuscript binding together his finest essays on Uncle Al, his affectionate clashes with Coalbucket, his exasperated love for Toronno’s chaotic mystics, and his clean final goodbye to Ewk’s petty tyranny.',
    introText:
      'If I ever open my own little bookshop on Spad-Aina, this is the one manuscript I’ll keep behind the counter—not to sell, just to remember how much laughter, exasperation, wet wool, and stubborn wonder it took to finally see the ordinary morning clearly.',
    quote: {
      text: 'Forget the gatekeepers, pour a cup for the stubborn friends, laugh with the noisy lodge, and keep walking until the light comes.',
      author: 'Dillon',
      source: 'Liber Spad-Aina, Final Colophon'
    },
    dillonComment:
      'My own finest book. Even unbound, it feels heavy with everything I actually lived through.',
    pickupJoyLine:
      'Liber Spad-Aina! My own magnum opus! Oh, I am SO glad I found this—straight into the safest inner pocket of my coat!',
    pos: { x: -184, z: 68 },
    locationLabel: 'Liberty West Foundry Margin'
  }
];

for (const book of DILLON_SELF_BOOKS) {
  const notes = readingNotes.filter(note => note.book === book.id);
  book.introText = [book.introText, ...notes.map(note => note.thought)].join('\n\n');
}

export const DILLON_SELF_BOOK_BY_ID = new Map<string, DillonSelfBookSpec>(
  DILLON_SELF_BOOKS.map((b) => [b.id, b])
);
