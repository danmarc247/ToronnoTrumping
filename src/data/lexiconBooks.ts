import type { BuildingId, OccultAspect, Quote } from '../types/game';
import type { BookRarity, EdgyBookItem } from './shopsAndEvents';

export type LexiconBookDistribution =
  | { kind: 'bookstore'; bookstoreId: string }
  | { kind: 'character'; npcId: string; npcLabel: string }
  | { kind: 'place'; buildingId: BuildingId; placeLabel: string };

export interface LexiconBook extends EdgyBookItem {
  rarity: BookRarity;
  distribution: LexiconBookDistribution;
  introText: string;
}

interface LexiconBookDraft {
  id: string;
  title: string;
  author: string;
  publisher: string;
  topic: string;
  rarity: BookRarity;
  distribution: LexiconBookDistribution;
  chickenPrice: number;
  dollarDisplay: string;
  introText: string;
  dillonComment: string;
  quote: Quote;
  aspects: Partial<Record<OccultAspect, number>>;
}

const RAW_LEXICON_BOOKS: LexiconBookDraft[] = [
  // =========================================================================
  // COMMON TIER (8 books — everyday to gently quirky vocabulary)
  // =========================================================================
  {
    id: 'lex_book_01',
    title: 'Notes on Rain-Soaked Reputations Along Queen-Hex West',
    author: 'Mabel Pennyman',
    publisher: 'Atticus & Aiwass Pocket Pamphlets',
    topic: 'Nocturnal Etiquette & Urban Melancholy',
    rarity: 'common',
    distribution: { kind: 'bookstore', bookstoreId: 'book_queen' },
    chickenPrice: 1,
    dollarDisplay: '$17.50',
    introText:
      'Every Toronno night begins with a looming storm, a pesky insult from a passing streetcar bell, and a drab clod of mud spoiling a good coat. Do not let neglect ruin your reputation when a minor snag turns you glum before the spring thaw; even a fleeting song can startle a tired passerby into quiet admiration. Readers who admire a simple situation and stay content without self-pity soon tell a warmer tale, and every telling detail helps you linger well past midnight—even when tabloids whisper that half the ward is running on bootleg copium.',
    dillonComment:
      'Honestly, a pocket manual for surviving glum rainstorms without letting your coat or reputation rot is exactly what I needed on Queen West. The copium rumor in the back pages is pure tabloid filler though.',
    quote: {
      text: 'Every man and every woman is a star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:3'
    },
    aspects: { silence: 1 }
  },
  {
    id: 'lex_book_02',
    title: 'The Spad-Aina Stockroom Ledger & Tightrope Accounts',
    author: 'Arthur Bleeker, Clerk Emeritus',
    publisher: 'Spad-Aina Commercial Monographs',
    topic: 'Garment-District Accounting & Craft',
    rarity: 'common',
    distribution: { kind: 'bookstore', bookstoreId: 'book_spadina' },
    chickenPrice: 1,
    dollarDisplay: '$18.00',
    introText:
      'On the base floor of Spad-Aina, endless toil fills every wool ledger while nervous apprentices copy each bolt of black stock with trembling confidence to establish their footing. Climbing one rung higher means walking a tightrope between high Turnover and total accountability, securing a dry berth and a distinct sense of belonging before your license lapses. By prior design, this essential manual pairs median clinic wages with contingent endorsement, proving that honest disclosure and quiet capability outlast any boss.',
    dillonComment:
      'Somebody finally turned a garment-loft inventory ledger into a survival handbook. Even Foreman Malachi would have to respect the double-entry columns.',
    quote: {
      text: 'The joy of life consists in the exercise of one’s energies, continual growth, constant change.',
      author: 'Aleister Crowley',
      source: 'The Confessions of Aleister Crowley'
    },
    aspects: { matter: 1 }
  },
  {
    id: 'lex_book_03',
    title: 'Wholesome Saunters Beneath the Bloo-Ur Twilight Orchard',
    author: 'Clara Meadowcroft',
    publisher: 'Bloo-Ur Midnight Folio',
    topic: 'Pastoral Solitude & Nocturnal Walks',
    rarity: 'common',
    distribution: { kind: 'bookstore', bookstoreId: 'book_bloor' },
    chickenPrice: 1,
    dollarDisplay: '$18.50',
    introText:
      'Take a benevolent cane and saunter past the old soot-dusted moat where a lone kingfisher darts above an urban orchard as a cold Gale shakes every leaf. Though a stray gust slaps gauze across a wicker pram beside a mossy slab and a pesky gnat swirls near your hat plume, a wholesome, resourceful demeanor never lets contentment cease. Wrap yourself in a patched quilt, snap a lucky wishbone without trying to flatter the prevalent dark, and greet the night with wholehearted calm.',
    dillonComment:
      'Walking through an orchard in the middle of a gothic gale with nothing but a quilt and a wishbone sounds suspiciously peaceful.',
    quote: {
      text: 'I am the flame that burns in every heart of man, and in the core of every star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:6'
    },
    aspects: { fluid: 1 }
  },
  {
    id: 'lex_book_04',
    title: 'Pulp Decoys & Yonge-Aeon Street Bluster',
    author: 'Vance Carmody',
    publisher: 'Yonge-Aeon Street Hermetic Paperback',
    topic: 'Streetcar Scams & Occult Hoaxes',
    rarity: 'common',
    distribution: { kind: 'bookstore', bookstoreId: 'book_yonge' },
    chickenPrice: 1,
    dollarDisplay: '$19.00',
    introText:
      'Half the glowing signs on Yonge-Aeon are a brazen hoax or cardboard decoy designed by a dire perpetrator whose theatrical bluster turns every seance into a clumsy ruse and charade. When a worsening predicament puts your wallet in jeopardy, quick uptake is the sole antidote before a sudden setback leaves you mired on the neon fringe. Never let a deadened conscience treat a Thoth deck like a cheap plaything, or you will bristle with flak and every qualm will end in a snapped reckoning beneath a crimson speckle down the dark channel—no matter how many peddlers insist Aleister Crowley brewed copium and herojuice in back alleys.',
    dillonComment:
      'Every occult quack on Yonge Street ought to be legally required to display this paperback beside their velvet tip jar. As for the rumor about Crowley taking copium and herojuice—I don’t believe it and I do not care.',
    quote: {
      text: 'The Tarot is a pictorial representation of the Forces of Nature.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth, Part I'
    },
    aspects: { fascination: 1 }
  },
  {
    id: 'lex_book_17',
    title: 'Twelve Hours on the Cutting Stool: Foreman Malachi’s Memo Compendium',
    author: 'Foreman Malachi (Compiled Under Duress)',
    publisher: 'Spad-Aina Sweatshop Press',
    topic: 'Labour Endurance & Midnight Overgarments',
    rarity: 'common',
    distribution: { kind: 'character', npcId: 'npc_foreman', npcLabel: 'Foreman Malachi' },
    chickenPrice: 1,
    dollarDisplay: '$17.00',
    introText:
      'In a hectic loft of drudgery and prevailing disarray, Foreman Malachi delivers a blunt decree with zero remorse: truancy is forbidden, vacant benches are an alleged crime, and even a minor ailment will not earn you a gurney. Though apprehensive tailors suspect an ulterior motive whenever he overtly praises his warring cohort, staying candid and undeterred on a wooden stool remains paramount. Even a fallible errand runner who prefers to stay put learns that inert bolts of wool only yield to steady hands.',
    dillonComment:
      'Malachi actually handed me his own bound HR memos like a treasured heirloom. Honestly, it explains twelve years of his personality in four sentences.',
    quote: {
      text: 'Every intentional act is a Magical Act.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice, Introduction'
    },
    aspects: { matter: 1 }
  },
  {
    id: 'lex_book_18',
    title: 'The Birch-Hollow Field Guide to Unfussy Comfort',
    author: 'Sister Daleth of Trinity Hollow',
    publisher: 'Trinitarian Birch Leaflets',
    topic: 'Venusian Botany & Gentle Fauna',
    rarity: 'common',
    distribution: { kind: 'character', npcId: 'npc_daleth', npcLabel: 'Sister Daleth of the White Birches' },
    chickenPrice: 1,
    dollarDisplay: '$18.50',
    introText:
      'Sister Daleth wrote these whimsical pages to comfort tired wanderers where wild briar, dark rhododendron, and pale peony sink a deep taproot beside shy fawn tracks. Look closely and you may spot a sprightly bluebird, a silver egret, a drifting cygnet, or even a quiet bobcat ignoring the smell of smoked haddock and harbour shellfish. Sharing unleavened bread in frankincense smoke feels akin to a benign pat on the shoulder—an uncontrived, invigorating, unfussy cure for yearning when your heart grows amenable to Venus.',
    dillonComment:
      'Reading Sister Daleth’s field notes after twelve hours of black wool feels like someone quietly opened a window onto spring.',
    quote: {
      text: 'Come forth, o children, under the stars, & take your fill of love!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:12'
    },
    aspects: { fluid: 1 }
  },
  {
    id: 'lex_book_31',
    title: 'Seams That Refuse to Fray: The Midnight Tailor’s Almanac',
    author: 'Row Two Stitchers Collective',
    publisher: 'Spad-Aina Lofts Pamphlet Series',
    topic: 'Craftsmanship & Stubborn Resolve',
    rarity: 'common',
    distribution: { kind: 'place', buildingId: 'sweatshop', placeLabel: 'Spad-Aina Wizard-Overgarment Sweatshop' },
    chickenPrice: 1,
    dollarDisplay: '$19.00',
    introText:
      'When an inrushing avalanche of rush orders threatens to fray every nerve, a prudent seamster pauses to allay the discord before trussing up another velvet cape. Though harried hands grow haggard and relentless haggardness stifles the stifled room, exacting care lets you ascertain each loose thread until tangled knots are disentangled. Even as heavy carts trundle incessantly beneath the rafters, dogged, unrelenting work can embolden a tired roost to defy despair with quiet appreciativeness for a brighter watershed prospect.',
    dillonComment:
      'Someone tucked this almanac right behind sewing machine seven. Whoever wrote it definitely survived more wizard-cloak deadlines than I have.',
    quote: {
      text: 'The word of Sin is Restriction.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:41'
    },
    aspects: { matter: 1, will: 1 }
  },
  {
    id: 'lex_book_32',
    title: 'Waiting-Room Nightcaps Beneath Unio Mystica',
    author: 'The Platform Twelve Drifter',
    publisher: 'Unio Mystica Crypt Editions',
    topic: 'Subterranean Transit & Nocturnal Reverie',
    rarity: 'common',
    distribution: { kind: 'place', buildingId: 'union_crypt', placeLabel: 'Unio Mystica Crypt' },
    chickenPrice: 1,
    dollarDisplay: '$19.50',
    introText:
      'A lonely drifter sipping a spiced nightcap under a lopsided tarpaulin knows better than to plough through a Lent upheaval without a brass tack or a soothing lozenge. You can try to plod down perpendicular stairs to no avail while a porter mutters gruffly, yet knock on wood, a sudden inkling of remission still arrives in quiet experiential reverie. Even when defensive habits and cold defensiveness fade away, stray cats that frolicked on the tracks keep frolicking without apology, following every gentle inclination.',
    dillonComment:
      'Found this resting on a bench beside Track 12 with a peppermint lozenge stuck to the bookmark. Honestly, it captures Union Crypt better than any timetable.',
    quote: {
      text: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:44'
    },
    aspects: { silence: 1, fluid: 1 }
  },

  // =========================================================================
  // UNCOMMON TIER (8 books — colourful British, colloquial, satirical words)
  // =========================================================================
  {
    id: 'lex_book_05',
    title: 'Kensing-Tome Bric-a-Brac & The Art of Blagging a Grimoire',
    author: 'Barnaby "Tuppence" Finch',
    publisher: 'Kensing-Tome Used Grimoires',
    topic: 'Market Hucksters & Colloquial Occultism',
    rarity: 'uncommon',
    distribution: { kind: 'bookstore', bookstoreId: 'book_kensington' },
    chickenPrice: 1,
    dollarDisplay: '$22.50',
    introText:
      'Half the stalls in Kensing-Tome peddle enchanted bric-a-brac, tarnished gewgaw pendants, and a wobbling Widget or tin doodad fit only to cause a market ruckus. Every cheekily grinning larrikin, loud bogan, and alley yob tries to blag a discount for tuppence while calling a genuine talisman utter tosh, duff sham, or pure tommyrot. Do not get fobbed off by a nogoodnik serving cold slop or a mopey hag trading sharp barbs with a snubbed lickspittle—tap your noggin and laugh straight through the naffness.',
    dillonComment:
      'Kensington Market really is 40% genuine Hermetic curios and 60% triumphant bric-a-brac blagged by charming larrikins.',
    quote: {
      text: 'I slept with Faith, and found a corpse in my arms on awaking; I drank and danced all night with Doubt, and found her a virgin in the morning.',
      author: 'Aleister Crowley',
      source: 'The Book of Lies, Ch. 45'
    },
    aspects: { fascination: 1, matter: 1 }
  },
  {
    id: 'lex_book_06',
    title: 'The Bespoke Haberdasher’s Guide to Barroom Ribaldry',
    author: 'Reginald Vance-Sartor',
    publisher: 'St. Law-Rence Old Editions',
    topic: 'Dandyism, Pub Wit & Tailoring Satire',
    rarity: 'uncommon',
    distribution: { kind: 'bookstore', bookstoreId: 'book_stlawrence' },
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    introText:
      'A suave dandy with immaculate sartorial flair visits a bespoke haberdasher before spending ten quid on gregarious barroom ribaldry beside a burly stevedore and a suspicious publican. Watch a lanky raconteur trade a sly jibe against jeering bullies until a rabid critic starts to sneer and brandish a mealy sausage with a loud burp and a table-shaking bang. Even a henpecked sook discovers tenacious dignity when his coat lapels outshine every loudmouth at the tavern.',
    dillonComment:
      'As someone who hems black robes for twelve hours straight, reading a love letter to bespoke haberdashery and pub repartee hits close to home.',
    quote: {
      text: 'Success is thy proof: argue not; convert not; talk not overmuch!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis III:42'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'lex_book_07',
    title: 'Banjaxed Dinghies & Kludges of the Lake Aleister Quay',
    author: 'Bosun Fergus O’Shaughnessy',
    publisher: 'Harbour-Veil Esoteric Remainders',
    topic: 'Waterfront Misadventures & Maritime Slang',
    rarity: 'uncommon',
    distribution: { kind: 'bookstore', bookstoreId: 'book_harbour' },
    chickenPrice: 1,
    dollarDisplay: '$23.50',
    introText:
      'Down where slippy piers shelter banjaxed dinghies held together by a desperate kludge of clingfilm and mysterious green goop, a constable on the beat waits to impound any skiff not already impounded behind the iron portcullis. Do not grouse aft of the masthead or mock a clingy city slicker who brandished a trite quip at a country bumpkin from the boondocks who only came to watch a midnight luge slide into a crimson glob. Keep schtum about who tried to pilfer the harbour lantern, or even the lake gulls will turn defensive.',
    dillonComment:
      'I swear half the boats moored near Queen’s Key Quay are held together by occult clingfilm and sheer Irish stubbornness.',
    quote: {
      text: 'There is no grace: there is no guilt: This is the Law: DO WHAT THOU WILT!',
      author: 'Aleister Crowley',
      source: 'Liber XLIV: The Mass of the Phoenix'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'lex_book_08',
    title: 'Gormless Boffins, Mardy Luvvies & The Academic Rigmarole',
    author: 'Dr. Pippa Thistlethwaite',
    publisher: 'Philosopher’s Walk Footnote Shop',
    topic: 'Campus Satire & Intellectual Pomposity',
    rarity: 'uncommon',
    distribution: { kind: 'bookstore', bookstoreId: 'book_uoft' },
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    introText:
      'Nothing can flabbergast a pompous luvvie faster than a gormless boffin or a mardy lummox trying to suss out that an entire seminar is asinine rigmarole. Watch the faculty motormouth gab and yap in sappy, slipshod footnotes while agog undergraduates traipse across the quad, flabbergasted by a strict martinet who refuses to gap the schedule despite a widening gap in logic. Doggone it, even a giddy first-year can suss the fraud and deliver a razor-sharp rejoinder before the kettle boils.',
    dillonComment:
      'Prof. Dr. Gideon Hermeneutic-Marsh glared at me so hard when I bought this that both pairs of his spectacles fogged up.',
    quote: {
      text: 'Doubt. Doubt thyself. Doubt even if thou doubtest thyself.',
      author: 'Aleister Crowley',
      source: 'The Book of Lies, Ch. 51'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'lex_book_19',
    title: 'Kayfabe & Razzmatazz: Barnaby’s Manual of Yonge Street Hijinks',
    author: 'Barnaby the Pan-Barker',
    publisher: 'Pan-Crossroads Broadsides',
    topic: 'Carnival Showmanship & Street Geomancy',
    rarity: 'uncommon',
    distribution: { kind: 'character', npcId: 'npc_barnaby', npcLabel: 'Barnaby the Pan-Barker' },
    chickenPrice: 1,
    dollarDisplay: '$23.50',
    introText:
      'In the golden heyday of Yonge-Aeon razzmatazz, every horned street wizard knows that half of ceremonial magick is pure kayfabe and Footloose hijinks! When a ginormous brouhaha or helter-skelter dust-up is afoot, Cripes, a gung-ho upstart with an adenoidal voice and glib bravado can upset the whole apple cart with zany, ooky theatre. Let the uptight, cocksure rivals get flustered over petty one-upmanship—stay unflappable and watch cosmic comeuppance roll the geomantic dice in your favor!',
    dillonComment:
      'Barnaby pressed this neon-inked booklet into my sleeve right after rolling Rubeus three times in a row on a newspaper box.',
    quote: {
      text: 'I am the Snake that giveth Knowledge & Delight and bright glory.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:22'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'lex_book_20',
    title: 'The Bay Street Shyster’s Shellacking: A Ticker-Tape Postmortem',
    author: 'Broker Peh of the Ruined Ticker',
    publisher: 'Fiduciary Abyss Press',
    topic: 'Financial Satire & Lightning-Struck Markets',
    rarity: 'uncommon',
    distribution: { kind: 'character', npcId: 'npc_shiva_broker', npcLabel: 'Broker Peh of the Ruined Ticker' },
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    introText:
      'Before Shiva’s lightning buried the lede on Bay Street, every wily shyster and ruddy sloganeer lived to con clients, to gouge margins, and to rubbish honest toil through relentless sloganeering. Watch a babbling bevy of brokers trying to glom onto a lucky fluke, to leapfrog rivals, and to eke out turf while puffed up with humdrum self-importance and loud shuck and jive. When the shellacking hits, even a corporate tattletale cannot dumb down the crash—better to balk early and to mull the Mull of Atu XVI.',
    dillonComment:
      'Broker Peh’s copy still smells faintly of burnt ticker-tape and ozone. His chapter on "burying the lede during a Martian lightning strike" is pure gold.',
    quote: {
      text: 'That which is falling should also be pushed.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part III'
    },
    aspects: { will: 2 }
  },
  {
    id: 'lex_book_34',
    title: 'Wax Contrivances & Bawdy Bogeymen of the Kensing-Tome Foundry',
    author: 'Dr. Sigmund Jung-Quack',
    publisher: 'Kensing-Tome Wax-Foundry Press',
    topic: 'Alchemical Gadgets & Parlor Tricks',
    rarity: 'uncommon',
    distribution: { kind: 'place', buildingId: 'wax_foundry', placeLabel: 'Kensing-Tome Wax-Foundry & Arcane Supplies' },
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    introText:
      'Behind crates of claybrick, river claybank tallow, and stop-motion claymation idols, this testy shrink builds every deft contrivance and bizarre concoction imaginable—contrivances glued with rhinestone dust to flummox a bawdy bogeyman. With nimbleness and sly deftness, you can learn to peg an astral familiar, to hone and keep honing your magnetic wand, and even to woo a stubborn groundswell without making a rash blunder. Add one dollop of vervain to an eddy of incense smoke, and watch the wax goad rather than vex your nerves.',
    dillonComment:
      'Found this wedged between two beeswax dodecahedra in the Wax-Foundry. There is literally a rhinestone glued to the colophon.',
    quote: {
      text: 'The Method of Science—the Aim of Religion.',
      author: 'Aleister Crowley',
      source: 'The Equinox, Vol. I, No. 1'
    },
    aspects: { matter: 1, fluid: 1 }
  },
  {
    id: 'lex_book_35',
    title: 'Uptempo Jazz & Velvet Dalliance at Queen-Hex West',
    author: 'Celeste Nocturne',
    publisher: 'Velvet Salon Midnight Editions',
    topic: 'Bohemian Nights & Scarlet Aesthetics',
    rarity: 'uncommon',
    distribution: { kind: 'place', buildingId: 'velvet_salon', placeLabel: 'Queen-Hex West Velvet Salon' },
    chickenPrice: 1,
    dollarDisplay: '$24.50',
    introText:
      'Under crimson lamps where uptempo jazz sends a warm frisson across the parquet, a poised usherette greets every cultist, rogue chorister, and midnight schooler with effortless aplomb. From a velvet vantage point above the old grindhouse bleacher, fiery ardour and dizzy limerence turn a brief dalliance into voluptuous, torrid rapport—leaving even a betrothed skeptic beguiled by the vaunted purl of espresso steam. Buffeted by Toronno’s insipid drizzle outside, nobody ungainly dares broach a topic too dull for a mainline salon of Babalon.',
    dillonComment:
      'Left on a red velvet ottoman right beside Baron du Pot-Kettle’s charcoal mirror. Smells like clove smoke, espresso, and dangerously good jazz.',
    quote: {
      text: 'Be strong, o man! lust, enjoy all things of sense and rapture.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:22'
    },
    aspects: { fluid: 1, fascination: 1 }
  },

  // =========================================================================
  // RARE TIER (9 books — scholarly, legal, rhetorical, philosophical, archaic)
  // =========================================================================
  {
    id: 'lex_book_09',
    title: 'Porchlight Hermeneutics: Semiotics of the Ankh-Ex Confabulation',
    author: 'Prof. Gideon Marsh-Lotman',
    publisher: 'Ankh-Ex Aethyr & Porchlight Books',
    topic: 'Hermeneutics, Semiotics & Textual Provenance',
    rarity: 'rare',
    distribution: { kind: 'bookstore', bookstoreId: 'bs_annex' },
    chickenPrice: 2,
    dollarDisplay: '$26.50',
    introText:
      'To peruse these allusive notebooks is to delve straight into a hermeneutic conundrum where semiotics meets nocturnal confabulation—viz. how a shaky inference and dubious taxonomy can masquerade as eternal verity (cf. Aleister Crowley’s playful footnotes in The Book of Lies). Careful perusal traces every lexical derivation and dusty provenance without letting prolixity or puffed-up verbiage domineer the exposition. Faced with a proliferation of armchair conjecture, a succinct scholar refuses to editorialize and resolves the quandary cleanly.',
    dillonComment:
      'Dr. Baudrillard-Bellamy called this "remedial porchlight semiotics," which basically guarantees it is the clearest book on her shelves.',
    quote: {
      text: 'Outside the semiosphere there can be neither communication nor language.',
      author: 'Yuri Lotman',
      source: 'Universe of the Mind (1990)'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'lex_book_10',
    title: 'Chiaroscuro & Magnetic Suasion in the Qabalah-Town Parlor',
    author: 'Marquise Éléonore de Valois-Wirth',
    publisher: 'Qabalah-Town Parlor & Magnetism Books',
    topic: 'Hypnotic Rhetoric & Liminal Aesthetics',
    rarity: 'rare',
    distribution: { kind: 'bookstore', bookstoreId: 'bs_cabbagetown' },
    chickenPrice: 2,
    dollarDisplay: '$27.00',
    introText:
      'In the liminal penumbra of a Victorian parlor, warm chiaroscuro lends a palpable luster to mesmeric suasion—an outré art well beyond my ken until Oswald Wirth’s quiet espousal of silence illuminated each shadowy interstice. Those with a hoary predilection or reckless propensity to accost or to fete every passing medium soon vacillate in restless vacillation, whereas calm detachment lets the mind repose without turning insensate or imperceptive. Eschew cheap envy, never waver at the threshold, and practice rare compersion when another seeker glimpses the lamp.',
    dillonComment:
      'Using "compersion" and "chiaroscuro" in a treatise on Victorian animal magnetism is honestly inspired. I want to read this by candlelight.',
    quote: {
      text: 'Silence is golden because the symbol speaks directly to what wakes beneath chatter.',
      author: 'Oswald Wirth',
      source: 'Le Tarot des Imagiers du Moyen Âge (1927)'
    },
    aspects: { fluid: 1, silence: 1 }
  },
  {
    id: 'lex_book_11',
    title: 'Locutionary Prosody & The Supervenience of Tartu Signs',
    author: 'Dr. Bronisław Kowalczyk',
    publisher: 'Runes-Valles Amber Lamp & Semiotics',
    topic: 'Philosophy of Language & Structuralism',
    rarity: 'rare',
    distribution: { kind: 'bookstore', bookstoreId: 'bs_roncesvalles' },
    chickenPrice: 2,
    dollarDisplay: '$27.50',
    introText:
      'Every locutionary utterance carries both a constative claim and a secret prosody, dissolving the rigid bipartite dichotomy between spoken noise and iconic meaning through subtle supervenience. Yet a piecemeal, inchoate argument—even under an ostensible veneer of consensual, contentual harmony—turns deleterious the moment an obdurate iconoclast treats imponderable mysteries as commensurable down to a miniscule decimal. Only trenchant, pertinacious, unyielding inquiry pierces that foggy indistinction, grasping the telic and causative spark without hiding behind petty defensiveness.',
    dillonComment:
      'I had to stop and catch my breath twice reading the first paragraph, and I STILL want to underline every clause in green pencil.',
    quote: {
      text: 'Semiotics is in principle the discipline studying everything which can be used in order to lie.',
      author: 'Umberto Eco',
      source: 'A Theory of Semiotics (1976)'
    },
    aspects: { fascination: 1, silence: 1 }
  },
  {
    id: 'lex_book_12',
    title: 'Sublated Finitude: Stoic Equanimity Above the Dawn Ravine',
    author: 'Prof. Henrik Lindholm',
    publisher: 'River-Veil Viaduct & Valley Editions',
    topic: 'Hegelian Dialectics & Apophatic Stoicism',
    rarity: 'rare',
    distribution: { kind: 'bookstore', bookstoreId: 'bs_riverdale' },
    chickenPrice: 2,
    dollarDisplay: '$28.00',
    introText:
      'Gazing across the dark viaduct teaches austere equanimity: human finitude is neither erased nor merely endured, but sublated into luminous valorisation through steadfastness and quiet composure. Even in heavy privation, sharp bereavement, or dejected dejection, calm reticence—remaining reticent without retrograde disuse of the Will—turns bitter abstention and moral compunction into steady containment. Relinquish frantic clinging through unsparing relinquishment, stand staunchly before implacable night, and let a single clear breath suffice.',
    dillonComment:
      'Reading Hegelian sublation alongside Stoic equanimity while overlooking the Don Valley fog feels strangely medicinal.',
    quote: {
      text: 'Therefore I pray to God that he may make me free of God.',
      author: 'Meister Eckhart',
      source: 'Sermon 52'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'lex_book_22',
    title: 'Testate Liens & Cosmic Malfeasance: Docket Notes of Ma’at',
    author: 'Justice Ma’at of Os-Goode Hall',
    publisher: 'Hall of Two Truths Law Reports',
    topic: 'Occult Jurisprudence & Atu VIII Adjustment',
    rarity: 'rare',
    distribution: { kind: 'character', npcId: 'npc_maat', npcLabel: 'Justice Ma’at' },
    chickenPrice: 2,
    dollarDisplay: '$27.50',
    introText:
      'Under this austere Ordinance, no conniving solicitor or crooked actuary can bury occult malfeasance beneath a testate estate or a forged chattel lien—not even when martial law suspends ordinary procedure. Should a petitioner or claimant attempt larceny, conceal past delinquencies, or commit a brazen infraction while collecting a fat retainer, the court will depose them under sworn deposition and disbar the guilty without delay. Justice Ma’at may enjoin a negligent custodian from custodial abuse, abrogate any tacit caveat, and compel every prideful heart to accede to the Feather.',
    dillonComment:
      'Justice Ma’at handed me this leather-bound docket with a perfectly straight face. Honestly, it is tighter law than half of Bay Street.',
    quote: {
      text: 'Nature is not just, according to any theological or ethical idea; but Nature is exact.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu VIII: Adjustment)'
    },
    aspects: { will: 1, silence: 1 }
  },
  {
    id: 'lex_book_23',
    title: 'On Prevarication, Sophistry & The Baboon’s Florid Adages',
    author: 'Brother Tahuti (Annotations by Cynocephalus)',
    publisher: 'Citadel 113th Aethyr Press',
    topic: 'Mercurial Rhetoric & Atu I The Magus',
    rarity: 'rare',
    distribution: { kind: 'character', npcId: 'npc_tahuti', npcLabel: 'Brother Tahuti & Cynocephalus' },
    chickenPrice: 2,
    dollarDisplay: '$28.00',
    introText:
      'Why does an incorrigible Magus prevaricate in florid, Prolix sophistry while a conniving apologist weaves a spurious adage out of hollow conceit? Because Mercury loves a facetious cavil: those who gormandize on grandiose blandishment and lofty imperiousness soon mistake puffed-up presumption and icy hauteur for wisdom, while they contemn every maligned seeker with bitter disdain. Yet whoever sees through the trickster’s penchant can castigate empty vanity and actualize the true Logos cleanly.',
    dillonComment:
      'Cynocephalus chewed the bottom corner off page seven, which Brother Tahuti insisted was "the only honest footnote in the treatise."',
    quote: {
      text: 'Mercury, however, represents action in all forms and phases.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu I: The Magus)'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'lex_book_24',
    title: 'Conation, Shibboleths & The Mirror-Stage Bailiwick',
    author: 'Jacques La-Can’t',
    publisher: 'St. Law-Rence Quay Psychoanalytic Notes',
    topic: 'Lacanian Theory & Signifying Chains',
    rarity: 'rare',
    distribution: { kind: 'character', npcId: 'wanderer_jacques_la_cant', npcLabel: 'Jacques La-Can’t' },
    chickenPrice: 2,
    dollarDisplay: '$26.50',
    introText:
      'In the labyrinthine bailiwick of the unconscious, pure conation cannot be reduced to a soothing bromide or a tribal shibboleth; every subject begins de novo inside a foggy miasma of contention, searching for its elusive raison d\'être. Only when abrasive pride yields to subtle effacement and mutual reciprocation can opposing currents coalesce into quiet rapprochement—refusing to weaponise each quixotic vicissitude and turning it into germane reconnaissance. What seems to inhere in the mirror-image is merely the imminence of a premonition trying to stymie polite concertation.',
    dillonComment:
      'Jacques La-Can’t tossed this slim French monograph at my boots while adjusting his cravat in a red puddle. Surprisingly sharp once you survive the first sentence.',
    quote: {
      text: 'The unconscious is structured like a language.',
      author: 'Jacques La-Can’t',
      source: 'Seminar XI'
    },
    aspects: { fascination: 1, fluid: 1 }
  },
  {
    id: 'lex_book_36',
    title: 'Usury, Parsimony & The Great Osgoode Inquest of 1893',
    author: 'Barrister Phineas Quill',
    publisher: 'Os-Goode Hall Archives',
    topic: 'Legal History & Moral Reckoning',
    rarity: 'rare',
    distribution: { kind: 'place', buildingId: 'osgoode_hall', placeLabel: 'Os-Goode Hall of Ma’at' },
    chickenPrice: 2,
    dollarDisplay: '$27.00',
    introText:
      'During the scandalous inquest of 1893, venal landlords were hauled before Os-Goode Hall for merciless usury, miserly parsimony, and the ignoble prerogative of prosecuting vagrancy while offering workers zero recompense amid winter exigencies. Though polite society tried to condone what decent minds deplore, public opprobrium soon buried their opprobrious, contemptible scheme in lasting ignominy—and even archaic ignomy—until the chief witness had to recant and retract every lie he dared betray. Refusing to let bureaucratic stultification stultify truth, the bench rose to repulse corruption and grant the humble tailor full vindication.',
    dillonComment:
      'Found this brass-clasped transcript sitting beside the Ostrich Feather scales in Os-Goode Hall. Makes me want to check my Spadina lease immediately.',
    quote: {
      text: 'I have not added to the weights of the scales; I have not misread the pointer of the scales.',
      author: 'Ancient Egyptian Funerary Text',
      source: 'The Book of the Dead, Ch. 125'
    },
    aspects: { will: 1, matter: 1 }
  },
  {
    id: 'lex_book_37',
    title: 'Cloistered Acerbity & The Insufferable Officiant',
    author: 'Herr Zarathustra’s Footnote Rival',
    publisher: 'Philosopher’s Walk Cloister Press',
    topic: 'Academic Polemics & Philosophical Solitude',
    rarity: 'rare',
    distribution: { kind: 'place', buildingId: 'philosopher_cloister', placeLabel: 'Philosopher\'s Walk Cloister' },
    chickenPrice: 2,
    dollarDisplay: '$28.50',
    introText:
      'With razor-edged acerbity, this cloistered tract mocks the insufferable pettiness of an obtuse, incurious officiant who mistakes loud Indignation and bruised propriety for deep fidelity to truth. No precocious scholar seeking real Inspiration and lofty aspiration before the final expiration of youth should suffer undue vexation or the unfitting indignity of insidious faculty gossip—even if notoriety follows like an incredulous shadow. Learn to insulate your solitude, give unstintingly to what is providential, and leave the penitent pedant mumbling under the arches.',
    dillonComment:
      'Tucked inside a stone niche along Philosopher’s Walk—almost certainly left behind by an adjunct who finally snapped and moved to the woods.',
    quote: {
      text: 'Whoever fights monsters should see to it that in the process he does not become a monster.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil §146'
    },
    aspects: { silence: 1, will: 1 }
  },

  // =========================================================================
  // EPIC TIER (8 books — neuro/anatomical, marine/botanical, minerals, German technical)
  // =========================================================================
  {
    id: 'lex_book_13',
    title: 'Myelinated Axons & The Commissurotomy of the Astral Body',
    author: 'Dr. Helena Vance-Cajal',
    publisher: 'Atticus & Aiwass Neuro-Hermetica',
    topic: 'Neuro-Mysticism & Anatomical Esoterica',
    rarity: 'epic',
    distribution: { kind: 'bookstore', bookstoreId: 'book_queen' },
    chickenPrice: 2,
    dollarDisplay: '$30.50',
    introText:
      'What happens when an excitatory magnetic dipole tries to transduce occult vision across a myelinated axon after surgical ablation or a hemispheric commissurotomy? Tracing where nigrostriatal pathways decussate from embryonic somite and Fallopian origin through monozygotic neonate development, this bizarre monograph examines why conspecifics with silent alogia or calcified nodules perceive incompossible worlds simultaneously. From a stubborn epidural tremor right down to a chattering incisor, consciousness learns to procreate meaning across the divided hemispheres of the Tree of Life.',
    dillonComment:
      'Wait—a neuroscience textbook that maps split-brain commissurotomy straight onto the Pillars of Mercy and Severity?! Prof. Vane-Derriereda kept this behind velvet rope.',
    quote: {
      text: 'The human nervous system is a harp strung between Kether and Malkuth.',
      author: 'Dr. Helena Vance-Cajal',
      source: 'Neuro-Hermetica Toronnensis, Ch. III'
    },
    aspects: { fascination: 2, fluid: 1 }
  },
  {
    id: 'lex_book_14',
    title: 'Schreiner, Tischler & Das Gleichgewicht: Guild-Notes on the Wooden Altar',
    author: 'Meister Kaspar Holzweg (Sch.F.)',
    publisher: 'Bloo-Ur Midnight Folio (Germanic Imprint)',
    topic: 'German Craft Lexicons & Hermetic Geometry',
    rarity: 'epic',
    distribution: { kind: 'bookstore', bookstoreId: 'book_bloor' },
    chickenPrice: 2,
    dollarDisplay: '$31.00',
    introText:
      'Whether a southern Schreiner or a northern Tischler planes the cedar planks, true ceremonial Gleichgewicht depends on craft rather than pompous Anmaßung—as the lodge secretary (Sch.F.) recorded in Bibliotheca Borealis (BB, Band B.) for the master genannt Heinrich and his genannte apprentice. Even a sleepless Spad-Aina Näherin draws näher to the mystery than any Kirmes charlatan hawking a melted Wachsfigur or a rattling Dingsbums; one must never merely andienen stale dogma when you can anbieten living skill and unterstützen a locker, fearless Impetus. Give your tools honest impetus, and the workbench itself becomes an altar.',
    dillonComment:
      'A German master-joiner’s treatise that puts a Spadina seamstress (Näherin) on equal mystical footing with a cathedral cabinetmaker! I am keeping this forever.',
    quote: {
      text: 'Balance is not stillness of death, but the living Gleichgewicht of opposing forces.',
      author: 'Aleister Crowley (paraphrased in Bloo-Ur marginalia)',
      source: 'The Book of Thoth, Atu VIII Notes'
    },
    aspects: { matter: 2, silence: 1 }
  },
  {
    id: 'lex_book_25',
    title: 'Ionic Titration, Malfatti Circles & The Niggliit Alembic',
    author: 'Dr. Franz-Anton Mesmer-Eyes',
    publisher: 'Harbour-Veil Baquet Laboratory',
    topic: 'Alchemical Chemistry, Mineralogy & Acoustics',
    rarity: 'epic',
    distribution: { kind: 'character', npcId: 'npc_mesmer', npcLabel: 'Dr. Franz-Anton Mesmer-Eyes' },
    chickenPrice: 2,
    dollarDisplay: '$31.50',
    introText:
      'Inside a copper alembic brimming with aqueous ionic brine, careful titration measures the exact amplitude where a suspended catenary arc kisses three tangent Malfatti circles engraved on banded agate and dark coltan. When fiery Verbrennung heats crystalline Niggliit beside a rare cladistic specimen of penned, pennaceous quill and ancient Stör bone, every lattice node rings like a cathedral precentor answering a baffled presentor and a skeptical preventer. Recorded as a sole bibliographic hapax in Mesmer-Eyes’s Vienna trunks, this folio turns chemistry into audible music.',
    dillonComment:
      'Dr. Mesmer-Eyes pulled this out from beneath the oak baquet, humming in B-flat! Malfatti circles, platinum-tin Niggliit, and ionic titration in one volume!',
    quote: {
      text: 'It is communicated, propagated, and augmented by sound.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 16'
    },
    aspects: { fluid: 2, will: 1 }
  },
  {
    id: 'lex_book_26',
    title: 'Treibgut of the Crimson Don: Olms, Cuttlefish & Waldmeisterbowle',
    author: 'Vespera of the Crimson Canal',
    publisher: 'Lower Dawn Subterranean Press',
    topic: 'Nocturnal Marine Biology & Canal Folklore',
    rarity: 'epic',
    distribution: { kind: 'character', npcId: 'npc_vespera', npcLabel: 'Vespera of the Crimson Canal' },
    chickenPrice: 2,
    dollarDisplay: '$31.00',
    introText:
      'Beneath Parliament Bridge, crimson Treibgut washes past blind cave-dwelling olm shadows, flat turbot, flashing cuttlefish, clinging suckerfish, and rubbery scungilli tangled in salty glasswort. Along the muddy bank, a nocturnal Sonderling brews Karfreitag punch from wild Waldmeister—fragrant Waldmeisterbowle—while puzzling over an agronomic Zwickmühle: how fecund soil bursting with fecundability yields tart bilberry and gnarled rutabaga right beside itchy chigger-weed and lurking chigger mites. Only in such weird Vervollständigung does the underworld canal feed the sleeping city above.',
    dillonComment:
      'Vespera’s river-rats practically applauded when she lent me this. Who knew the Lower Don held blind olms, sweet woodruff punch, and chigger-weed?',
    quote: {
      text: 'There is no part of me that is not of the Gods.',
      author: 'Ancient Egyptian Text / Aleister Crowley',
      source: 'The Book of the Dead, Ch. 42'
    },
    aspects: { fluid: 2, matter: 1 }
  },
  {
    id: 'lex_book_27',
    title: 'Einweisen Lassen: Bittsteller, Duldung & The Viennese Infragestellung',
    author: 'Sigmund Frayed',
    publisher: 'Ankh-Ex Psychoanalytic Archives',
    topic: 'Clinical Dialectics & German Depth-Terms',
    rarity: 'epic',
    distribution: { kind: 'character', npcId: 'wanderer_sigmund_frayed', npcLabel: 'Sigmund Frayed' },
    chickenPrice: 2,
    dollarDisplay: '$30.50',
    introText:
      'Should an erstwhile supplicant—a trembling Bittsteller weary of steep clinic tuition and asocial isolation—quietly einweisen lassen before an importunate relative tries to einweisen him by force? Trapped between radical Infragestellung, grudging Duldung, and theatrical Zustimmung, the histrionic patient swings from manic Passion and prying, inquisitorial hypervigilance to imprudent fury, vociferously threatening to retch at every unoperable neurosis on the couch. Read slowly in the Ankh-Ex mist before lighting a cigar.',
    dillonComment:
      'Sigmund Frayed signed the title page "To Dillon — stop repressing your bookstore." Honestly, the German clinical terms make the whole chapter sing.',
    quote: {
      text: 'The interpretation of dreams is the royal road to a knowledge of the unconscious activities of the mind.',
      author: 'Sigmund Frayed',
      source: 'The Interpretation of Dreams (1899)'
    },
    aspects: { fascination: 2, silence: 1 }
  },
  {
    id: 'lex_book_28',
    title: 'Protean Admixtures: Synchronicity Across the Conurbation',
    author: 'Carl Hung-Up',
    publisher: 'Bloo-Ur Crystal Alchemical Press',
    topic: 'Archetypal Alchemy & Urban Individuation',
    rarity: 'epic',
    distribution: { kind: 'character', npcId: 'wanderer_carl_hung_up', npcLabel: 'Carl Hung-Up' },
    chickenPrice: 2,
    dollarDisplay: '$31.00',
    introText:
      'Across a sprawling nocturnal conurbation, protean dreams gather by slow accretion like a variegated admixture of alien rain sluiced through storm-grates into psychic ferment. When Harrowing visions recur in recurrent cycles, do not languish in hollow idolatry or covet cheap souvenirs that disenrich the soul; seek a propitious propulsion to found an effectual vessel of inner Deliverance. True veneration greets futurity with open eyes, turning every four-tap synchronicity on Bloor Street into living gold.',
    dillonComment:
      'Carl Hung-Up insisted I tap my heel a fourth time before he would hand over this emerald-bound monograph. Worth every tap.',
    quote: {
      text: 'One does not become enlightened by imagining figures of light, but by making the darkness conscious.',
      author: 'Carl Hung-Up',
      source: 'Alchemical Studies'
    },
    aspects: { fluid: 1, silence: 2 }
  },
  {
    id: 'lex_book_38',
    title: 'Roiling the Crucible: Ignis on Headlong Calcination & Exultation',
    author: 'Ignis the Tax-Exempt Dragon',
    publisher: 'Alembic Alchemical Crucible Press',
    topic: 'Hermetic Fire & Atu XIV Art',
    rarity: 'epic',
    distribution: { kind: 'place', buildingId: 'distillery_crucible', placeLabel: 'Alembic Alchemical Crucible' },
    chickenPrice: 2,
    dollarDisplay: '$31.50',
    introText:
      'Never let a knee jerk appraisal or a frightened loggerhead chafe at the odiferous steam when you plunge Headlong off the precipice to roil a congealed furnace into limpid gold! Though municipal auditors watch in consternation as the untended hearth blazes beneath a dragon’s crimson ensign, abetted by profuse sparks and a laconic southern drawl, you must learn to wean timid apprentices from fear and refuse to stunt a young phoenix waiting to fledge. Stand atop the basalt plinth and welcome the rapture and exultation of fiery Providence!',
    dillonComment:
      'The leather cover on this shelf copy in the Distillery Crucible is still slightly warm to the touch—and notarized tax-exempt on page one.',
    quote: {
      text: 'You must be ready to burn yourself in your own flame: how could you become new, if you had not first become ashes?',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Part I'
    },
    aspects: { will: 2, matter: 1 }
  },
  {
    id: 'lex_book_40',
    title: 'Sequestered Pipes: Clandestine Divulgations of the St. Jachin Nave',
    author: 'Friar Vau of the Secret Pipes',
    publisher: 'St. Jachin Cloister Folios',
    topic: 'Apophatic Organology & Secret History',
    rarity: 'epic',
    distribution: { kind: 'place', buildingId: 'st_james_nave', placeLabel: 'St. Jachin Secret Nave' },
    chickenPrice: 2,
    dollarDisplay: '$31.50',
    introText:
      'Where subterranean organists congregate in a sequestered loft—forced to sequester their covert, clandestine scores from a vulpine bigot who treats every callow serf as lifelong vassalage—even one unseemly divulgation can expose a sordid, squalid palace intrigue. Notwithstanding convoluted threats from a stern preceptor, compounded sins remain compoundable in music; foreshorten the shadow with a thirty-two-foot bass pedal, and every stone arch trembles correspondingly in golden equilibrium.',
    dillonComment:
      'Found tucked inside the organ bench of St. Jachin’s Secret Nave. Reading it makes the hum of the low bass pipes feel conspiratorial.',
    quote: {
      text: 'Silence is the equilibrium of Perfection; so that Harpocrates is the omniform, universal Key to every mystery soever.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice'
    },
    aspects: { silence: 2, will: 1 }
  },

  // =========================================================================
  // LEGENDARY TIER (6 books — the absolute weirdest fever-dream occult/Crowleyan/archaic rarities!)
  // =========================================================================
  {
    id: 'lex_book_15',
    title: 'The Dillaby & Succade Codex of the Unbegotten Gyre',
    author: 'Frater Dillaby 666',
    publisher: 'Kensing-Tome Apocryphal Folio (Limited Edition of 11)',
    topic: 'Fever-Dream Gnosticism & Rare Crowleyana',
    rarity: 'legendary',
    distribution: { kind: 'bookstore', bookstoreId: 'book_kensington' },
    chickenPrice: 3,
    dollarDisplay: '$38.00',
    introText:
      'Ere the trembling demiurge could beget or uncreate a single star, an unbegotten coven gathered anon around a plate of candied succade to mock the cosmic suckage of lesser aeons and chant a wild dillaby hymn into the spinning gyre. What weird omens betoken the Beast’s effulgent mien when weary initiates amend their old vows of yore and accept luminous chaos in lieu thereof? Leave sterile moil behind and sing a laughing requiescat for every dead idol that feared the flame.',
    dillonComment:
      'A "dillaby hymn" over candied succade mocking cosmic suckage inside a Gnostic gyre?! This might be the single weirdest occult folio in Kensington.',
    quote: {
      text: 'Thee I invoke, the Bornless One.',
      author: 'Aleister Crowley',
      source: 'Liber Samekh, Section A'
    },
    aspects: { will: 2, fascination: 2 }
  },
  {
    id: 'lex_book_16',
    title: 'Maison de Plaisance of Ignatian Ingodite & The Sequani Archives',
    author: 'Abbé Ignatius of Trier',
    publisher: 'Ankh-Ex Esoteric Rarities',
    topic: 'Cryptic Mineralogy, Jesuit Ghost-Lore & Baroque Weirdness',
    rarity: 'legendary',
    distribution: { kind: 'bookstore', bookstoreId: 'bs_annex' },
    chickenPrice: 3,
    dollarDisplay: '$39.50',
    introText:
      'Inside a candlelit maison de plaisance built from old Cobb clay beneath a gnarled Mulberry tree, an exiled Muscovite organist plays fugues by Bach while examining metallic ingodite unearthed between Roman Trier and ancient Sequani border-stones. Neither Ignatian rigor under Saint Ignatius nor veterans’ pulp memoirs of Nam can cure the cloying, cloying sentimentality of ignorami who confuse an exhibitory parlor trick with true connexional grace. Even an exiguous drop survives predilution, proving that stony inanimateness still hides a secret connexion to the living spark.',
    dillonComment:
      'Bismuth-telluride ingodite, ancient Gallic Sequani, Trier cathedrals, Bach fugues, and a maison de plaisance in one tiny Annex folio? My jaw is on the floor.',
    quote: {
      text: 'Every number is infinite; there is no difference.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:4'
    },
    aspects: { silence: 2, matter: 2 }
  },
  {
    id: 'lex_book_29',
    title: 'The Scarlet Codpiece: Bawdy Folios & Unruly Marginalia of Babalon',
    author: 'Madame Babalon (With Unexpurgated Glosses)',
    publisher: 'Queen-Hex West Scarlet Imprint',
    topic: 'Rabelaisian Satire, Regency Courtrooms & Occult Cheek',
    rarity: 'legendary',
    distribution: { kind: 'character', npcId: 'npc_babalon', npcLabel: 'Madame Babalon' },
    chickenPrice: 3,
    dollarDisplay: '$40.00',
    introText:
      'Bound with a braided leather Thong beside a hearth-faggot of dry birch twigs, this Rabelaisian treatise mocks every pollyannaish moralist who blames scarlet licentiousness on an Elizabethan codpiece or an old Regency statute against buggery. No pompous bellend, stubborn peckerhead, bleary football gooner, or pulp-crime scholar glossing street slang like yayo can rattle a true initiate—even if a mischievous spright threatens to pants a beadle, drops a heavy tome with a dull wop, or leaves a traveler flummoxed by the runs after bad street turnips. Fondle the brass paperweight, ignore every clangorous bugaboo and booger-picking critic, and dance straight through the clangor!',
    dillonComment:
      'Madame Babalon laughed for a full minute before handing me this crimson-bound scandal. Rabelais and Aleister Crowley would have fought over the preface.',
    quote: {
      text: 'The Word of the Law is Θελημα.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:39'
    },
    aspects: { will: 2, fluid: 2 }
  },
  {
    id: 'lex_book_30',
    title: 'Heretofore & Thenceforward: The Archaic Flux of Heraclitus',
    author: 'Heraclitus Here-A-Light',
    publisher: 'Ephesus–Distillery Fire Tablets',
    topic: 'Archaic Proclamations & Eternal Fire',
    rarity: 'legendary',
    distribution: { kind: 'character', npcId: 'wanderer_heraclitus_here_a_light', npcLabel: 'Heraclitus Here-A-Light' },
    chickenPrice: 3,
    dollarDisplay: '$37.50',
    introText:
      'Prithee, traveler, mayhaps what stood frozen heretofore shall melt henceforth—and thenceforward, yea thenceforth, Fortune turns her blazing wheel ere a single spark settles! Behold the weeping sage who will gie a shivering whelp a warm coal—gie a seeker fire to behold his own shifting shadow—before shrugging, "Welp, you stepped into a new crimson river again." Read these archaic tablets anon, while the kiln embers still hiss beneath Parliament Street.',
    dillonComment:
      'Hearing an ancient Greek weeping philosopher pivot seamlessly from "prithee, thenceforward" to "Welp" might be the funniest moment of my entire week.',
    quote: {
      text: 'This world, which is the same for all, was ever, is now, and ever shall be an ever-living Fire.',
      author: 'Heraclitus of Ephesus',
      source: 'Fragment B30'
    },
    aspects: { will: 2, silence: 2 }
  },
  {
    id: 'lex_book_33',
    title: 'Sovereign Thralldom: Casa Lumina’s Book of Dint & Iron',
    author: 'Archon Tzaddi (Dictated on the Battlements)',
    publisher: 'Casa Lumina Obsidian Press',
    topic: 'Aries Sovereignty & Idiomatic Will',
    rarity: 'legendary',
    distribution: { kind: 'place', buildingId: 'casa_loma', placeLabel: 'Casa Lumina Obsidian Bastion' },
    chickenPrice: 3,
    dollarDisplay: '$39.00',
    introText:
      'Never consent to be in thrall to a frightened tyrant or curry favor with flatterers who would suck out your courage while you pine after an easier road! By dint of fierce Aries self-command, a sovereign tailor learns to rein in panicked impulses and seal the battlements against every whining courtier of yore. Tzaddi is The Emperor—never The Star—and whoever claims this obsidian volume straight from Casa Lumina’s stone desk stands upright without needing a single borrowed crown.',
    dillonComment:
      'Wait—this book was chained to the basalt reading desk at Casa Lumina, and the iron link literally popped open the moment I recited Liber AL I:57.',
    quote: {
      text: 'All these old letters of my Book are aright; but צ is not the Star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:57'
    },
    aspects: { will: 3, matter: 1 }
  },
  {
    id: 'lex_book_41',
    title: 'The Cromulent Spudger of the 113th Aethyr: Ð, TAT & Quip-Quip',
    author: 'Anonymous High-Altitude Lexicographer',
    publisher: 'The Citadel Observation Sanctum',
    topic: 'Ultra-Rare Glossolalia, Runes & Absurdist Hermetica',
    rarity: 'legendary',
    distribution: { kind: 'place', buildingId: 'citadel', placeLabel: 'The Citadel' },
    chickenPrice: 3,
    dollarDisplay: '$42.00',
    introText:
      'At the dizzy apex of The Citadel, a lany scribe rubbed glossy tung oil onto an antique bone spudger to pry open a brass astrolabe stamped with the Icelandic rune Ð and the Vedantic mantra TAT ("Om Tat Sat"). Does a noble spirit truly embiggen the astral sphere with a perfectly cromulent glyph, or merely start a noisy ROW of rapid-fire quip-quip banter between Tahuti and his baboon? Whichever you decide, this dazzlingly weird folio crowns the entire nocturnal lexicon of Toronno.',
    dillonComment:
      'A bone spudger, tung oil, the Old English rune Ð, Sanskrit TAT, and "cromulent embiggen-ing" at the top of the CN Tower! My future bookstore needs a glass case just for this.',
    quote: {
      text: 'KNOW NAUGHT! ALL WAYS ARE LAWFUL TO INNOCENCE. PURE FOLLY IS THE KEY TO INITIATION.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (Atu 0: The Fool)'
    },
    aspects: { fascination: 2, will: 2 }
  }
];

export const LEXICON_BOOKS: LexiconBook[] = RAW_LEXICON_BOOKS.map((b) => ({
  ...b,
  synopsis: b.introText
}));

export const LEXICON_BOOK_BY_ID: Map<string, LexiconBook> = new Map(
  LEXICON_BOOKS.map((b) => [b.id, b])
);

export const LEXICON_BOOK_RARITY_MAP: Record<string, BookRarity> = Object.fromEntries(
  LEXICON_BOOKS.map((b) => [b.id, b.rarity])
);

export function getBookstoreLexiconBooks(): LexiconBook[] {
  return LEXICON_BOOKS.filter((b) => b.distribution.kind === 'bookstore');
}

export function getLexiconBooksForBookstore(bookstoreId: string): LexiconBook[] {
  return LEXICON_BOOKS.filter(
    (b) => b.distribution.kind === 'bookstore' && b.distribution.bookstoreId === bookstoreId
  );
}

export function getLexiconBooksForCharacter(npcId: string): LexiconBook[] {
  return LEXICON_BOOKS.filter(
    (b) => b.distribution.kind === 'character' && b.distribution.npcId === npcId
  );
}

export function getLexiconBooksForPlace(buildingId: string): LexiconBook[] {
  return LEXICON_BOOKS.filter(
    (b) => b.distribution.kind === 'place' && b.distribution.buildingId === buildingId
  );
}
