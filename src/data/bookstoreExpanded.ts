import type { BookstoreSpec, EdgyBookItem } from './shopsAndEvents';

export interface BookstoreCharacterSpec {
  tagline: string;
  shopkeeper: string;
  scent: string;
  greeting: string;
  uniqueSighs: string[];
}

export const BOOKSTORE_CHARACTERS: Record<string, BookstoreCharacterSpec> = {
  book_queen: {
    tagline: 'Where Aiwass meets battered French paperbacks and everyone is mildly under-slept.',
    shopkeeper: 'Mireille Koster wears mismatched velvet cuffs, drinks lukewarm lapsang souchong, and knows every Thoth plate by heart.',
    scent: 'Smoked pine tea, beeswax polish, damp cotton paper, and the faint ozone of the Queen of Disks streetcar overhead wire.',
    greeting:
      'Step out of the crimson drizzle, friend. Wipe your boots on the rug and browse as long as you like. If a commentary on Atu XIV Art falls off the top shelf onto your head, that counts as an initiation.',
    uniqueSighs: [
      'I wish I had my own bookstore... I would hang a brass pendulum over the Queen-Hex West counter just like Mireille does, except mine would swing politely toward whichever book you actually needed.',
      'I wish I had my own bookstore... imagine spending a whole Tuesday night recommending Thoth essays to shy insomniacs instead of stitching starched collars on Spad-Aina.',
      'I wish I had my own bookstore... there is something about Queen of Disks lamp glow on clothbound spines that makes even wet ankles feel forgivable.'
    ]
  },
  book_spadina: {
    tagline: 'Garment-district semiotics, stapled zines, and margin notes left behind by midnight shift workers.',
    shopkeeper: 'Arjun "Footnotes" Patel, an ex-patternmaker who catalogues books by structural binary rather than author.',
    scent: 'Fresh mimeograph ink, steamed wool from two doors down, cardamom pods, and warm radiator dust.',
    greeting:
      'Welcome in! Do not mind the leaning tower of Barthes by the door, because it is load-bearing now. Take your time. Around here a signifier gets to rest its feet before pointing at anything else.',
    uniqueSighs: [
      'I wish I had my own bookstore... right here on Spad-Aina, maybe two floors below the garment lofts, so my coworkers could slip downstairs on breaks for hot tea and dry chairs.',
      'I wish I had my own bookstore... Arjun organizes his shelves by structural affinity and somehow it makes total sense. Mine would have a whole section just for books rescued from rain-soaked totes.',
      'I wish I had my own bookstore... funny how walking twenty steps from the wizard-robe sweatshop into a room of paperbacks feels like crossing from Assiah straight into Briah.'
    ]
  },
  book_bloor: {
    tagline: 'Clothbound Neoplatonism, Eleusinian philology, and lamps turned low enough to see the stars.',
    shopkeeper: 'Dr. Theodora Halcyon speaks in Attic Greek when startled and keeps a sleeping tortoiseshell cat named Plotinus on the cash register.',
    scent: 'Aged vellum, wild Greek oregano, cedar shelving, and the crisp mineral hush of late-night Bloo-Ur stone.',
    greeting:
      'Ah, a seeker with good manners! Mind the step, because Plotinus is napping across the receipt book again. Every folio on the oak table is open for reading, since beauty prefers curious hands to locked glass.',
    uniqueSighs: [
      'I wish I had my own bookstore... with a sleeping cat on the counter and an Attic lexicon chained to a reading lectern, just so people would feel warmly welcome to stay past midnight.',
      'I wish I had my own bookstore... I am pretty sure Ewk and I once stood under an awning near Bloo-Ur debating Plotinus’s Enneads, though I still cannot remember the color of their coat.',
      'I wish I had my own bookstore... a place where the dust motes drift slowly through golden lamp cones and nobody checks a punch-clock for a single hour.'
    ]
  },
  book_yonge: {
    tagline: 'Neon-lit occult paperbacks, Mesmeric pamphlets, and ecstatic Rosicrucian bargains.',
    shopkeeper: 'Barnaby "Baquet" Vance sports a brass pocket watch on a velvet waistcoat and claims he learned bookbinding from a hypnotist.',
    scent: 'Yellowed pulp paper, clove cigarettes from 1978, copper wire, and the sweet toasted hum of vintage neon transformers.',
    greeting:
      'Come right in out of the Yonge-Aeon Street spectacle! Half these paperbacks cost less than a fancy beet, and every single one promises to reorganize your nervous system before breakfast.',
    uniqueSighs: [
      'I wish I had my own bookstore... even a tiny neon-lit slip of a shop off Yonge-Aeon where battered esoteric paperbacks get a second chance to change someone’s whole Tuesday.',
      'I wish I had my own bookstore... Barnaby’s baquet-iron paperweights are weirdly charming. I would keep a copper bowl of peppermint candies beside mine for anyone who walked all the way up from Harbour-Veil.',
      'I wish I had my own bookstore... somehow the buzzing neon outside makes the quiet spines inside feel doubly brave, like little glowing boats in a busy current.'
    ]
  },
  book_kensington: {
    tagline: 'Crooked ladders, wax-stained grimoires, and anthropology rescued from eccentric attics.',
    shopkeeper: 'Nadia "Belladonna" Kowalski wears three woolen shawls simultaneously and trades rare footnotes for neighborhood gossip.',
    scent: 'Frankincense resin, dried lavender bundles, toasted cumin drifting from Augur-Sta, and honeyed candle tallow.',
    greeting:
      'Oh, lovely, another night owl! Climb the ladder carefully, because the third rung squeaks in B-flat whenever someone reaches for the Crowley shelf. Pour yourself a mug from the enamel kettle if your hands are cold.',
    uniqueSighs: [
      'I wish I had my own bookstore... crooked wooden shelves like Kensing-Tome’s, with an enamel kettle humming behind the counter and frankincense curling gently around the doorway.',
      'I wish I had my own bookstore... I would let the floor slant slightly to the west just like Nadia’s does, so every visitor gently drifts toward the Qabalah corner without even noticing.',
      'I wish I had my own bookstore... selling a couple of unfeathered poultry pieces to buy a wax-dripped grimoire is honestly the most Toronno errand imaginable, and I kind of adore it.'
    ]
  },
  book_stlawrence: {
    tagline: 'Rhineland sermons, apophatic theology, and brass-clasped lexicons older than the street grid.',
    shopkeeper: 'Brother Clement O’Malley, a retired archivist with ink-stained thumbs and an uncanny knack for quoting Meister Eckhart while wrapping parcels.',
    scent: 'Oak-gall ink, old calfskin bindings, damp limestone masonry, and warm cinnamon-peel tea.',
    greeting:
      'Peace to you, traveler! Leave your umbrella in the copper tub and let your eyes adjust. The quietest shelves are at the back, where Meister Eckhart and St. John of the Cross get along splendidly in the corner.',
    uniqueSighs: [
      'I wish I had my own bookstore... quiet as a cloister on King Sol and Jar-Vis, where wrapping a hardcover in brown kraft paper and twine feels like a tiny, gentle sacrament.',
      'I wish I had my own bookstore... Brother Clement’s brass desk lamps cast the kindest amber light I have ever seen. A room like this could cure ten hours of fluorescent sweatshop glare in five minutes.',
      'I wish I had my own bookstore... I would keep a guestbook on the counter where visitors could leave one anonymous paradox before stepping back into the rain.'
    ]
  },
  book_harbour: {
    tagline: 'Lake-mist metaphysics, discounted Qabalistic tables, and maritime almanacs that smell of fog.',
    shopkeeper: 'Captain Evelyn Marlowe, an ex-hydrographer who charts the Thirty Aethyrs on nautical soundings paper.',
    scent: 'Freshwater lake breeze, damp linen rag paper, tarred hemp cord, and saltless Ontar-Aeon rain.',
    greeting:
      'Ahoy there, shake the lake mist off your sleeves! Everything in the remainder bins washed ashore in pristine condition, more or less. Grab a compass and have a look at the Qabalah crates.',
    uniqueSighs: [
      'I wish I had my own bookstore... maybe with a tall window facing Lake Aleister, where you could hear the foghorns answer back every time someone turned a page of Liber 777.',
      'I wish I had my own bookstore... Evelyn’s remainder bins are proof that miraculous books do not need marble pedestals, only a dry crate and somebody who cares enough to dust them.',
      'I wish I had my own bookstore... standing down here by Queen’s Key Quay with a tote full of damp metaphysics feels strangely hopeful, like waiting for a ferry that always arrives right on time.'
    ]
  },
  book_uoft: {
    tagline: 'Fiercely polite marginalia, Nietzschean philology, and monographs stapled by insomniac fellows.',
    shopkeeper: 'Prof. Gideon Marsh (Emeritus) balances two pairs of spectacles on his nose and greets every customer as though they are defending a brilliant thesis.',
    scent: 'Chalk dust, sweet pipe vanilla from a bygone century, fresh laser toner, and autumn ginkgo leaves pressed in folios.',
    greeting:
      'Splendid timing! I was just arguing with a footnote from 1887 and losing gracefully. Browse the seminar stacks freely. If you find a pencilled "cf. p. 418!" in the margin, that was probably me in 1994.',
    uniqueSighs: [
      'I wish I had my own bookstore... I would definitely keep a wooden pencil cup by the register so readers could borrow a soft 2B for polite marginalia, though maybe only in their own copies.',
      'I wish I had my own bookstore... walking past these tall collegiate arches always makes me think I was not meant to spend my whole life steaming synthetic wizard lapels.',
      'I wish I had my own bookstore... Gideon always lets me finish a whole sentence about Lotman and Crowley without once interrupting. Honestly, that alone is worth the walk up Univers-Aethyr.'
    ]
  },
  bs_annex: {
    tagline: 'Porch-light mysticism, battered Aethyr notebooks, and radical book-club pamphlets under Victorian gables.',
    shopkeeper: 'Saffron Bellamy wears a knitted saffron cardigan, plays quiet cello records on vinyl, and keeps a chalkboard of daily Gematria sums on the porch.',
    scent: 'Warm vinyl crackle, chamomile blossoms, damp red brick, and well-thumbed trade paperbacks.',
    greeting:
      'Hey there, come on up the creaky steps! Mind the stack of Enochian dictionaries by the radiator, because they are drying out nicely. There is peppermint tea in the green carafe if you want a cup while you wander.',
    uniqueSighs: [
      'I wish I had my own bookstore... an old red-brick house in the Ankh-Ex with a glowing front porch, cello records spinning softly, and a chalkboard out front with a fresh Heraclitus fragment.',
      'I wish I had my own bookstore... wait, did Ewk once live in a third-floor walkup right around this corner? I can almost hear them laughing about a crooked bookshelf, then it fades like steam.',
      'I wish I had my own bookstore... Saffron makes running an Ankh-Ex shop look so warm and unhurried, like the whole neighborhood is just an extended living room.'
    ]
  },
  bs_cabbagetown: {
    tagline: 'Victorian parlor magnetism, hypnotic broadsides, and quiet sanctuary beneath tall maples.',
    shopkeeper: 'Dr. Tobias Wren, a gentle retired hypnotist who speaks in soothing cadences and brews ginger-honey tisane in a silver samovar.',
    scent: 'Ginger root, polished mahogany, dry bay leaves, and the soft metallic hush of an antique compass needle.',
    greeting:
      'Good evening, my dear fellow. Breathe out and let the shoulders drop. Here in Qabalah-Town the clocks tick half as fast as downtown. Browse the Mesmeric parlor shelves whenever the spirit moves you.',
    uniqueSighs: [
      'I wish I had my own bookstore... tucked behind a Qabalah-Town bay window with ginger tea steaming in a samovar and zero loud bros yelling across the counter.',
      'I wish I had my own bookstore... Dr. Wren’s voice alone lowers my blood pressure by twenty points. I would love to build a room where tired Toronno souls feel that instantly safe.',
      'I wish I had my own bookstore... funny how walking east into these quiet brick lanes makes even my twelve-hour Spad-Aina shifts shrink down to a manageable footnote.'
    ]
  },
  bs_roncesvalles: {
    tagline: 'Amber streetcar-window calm, Slavic semiotics, Zen notebooks, and midnight consolation.',
    shopkeeper: 'Katarzyna Zielińska knits woolen bookmarks behind the counter and pairs every Lotman essay with a dry, affectionate smile.',
    scent: 'Poppyseed pastry from the bakery next door, birch-bark incense, old Polish cloth bindings, and crisp west-end rain.',
    greeting:
      'Dobry wieczór, friend! Shake out your coat by the heater, because the west-end wind bites tonight. Whether you are hunting Yuri Lotman, Dōgen, or a stubborn Crowley monograph, it is probably hiding behind the amber lamp.',
    uniqueSighs: [
      'I wish I had my own bookstore... somewhere warm along Runes-Valles where the 504 streetcar bell drifts softly past the glass and every book comes with a knitted bookmark.',
      'I wish I had my own bookstore... Katarzyna stocks Tartu semiotics right beside Zen koans and treats them like old cousins at a family dinner. That is peak curatorial grace.',
      'I wish I had my own bookstore... walking all the way out to the west end reminds me how huge and tender Toronno really is beneath all the crimson puddles.'
    ]
  },
  bs_riverdale: {
    tagline: 'Overlooking the valley mists: comparative cosmogonies, depth psychology, and luminous sky-watching.',
    shopkeeper: 'Ezra Lin-Khoury, an amateur astronomer who keeps a brass telescope beside the Zen shelves and tracks the phases of the Moon on a paper wall scroll.',
    scent: 'Cedar shavings, roasted oolong, valley pine mist from across the viaduct, and crisp acid-free archival paper.',
    greeting:
      'Welcome across the bridge! You can still see The Citadel spires glowing back west through the mist, can you not? Pull up a stool. Between Erich Neumann, Huayan Buddhism, and Liber Resh, we have plenty to keep the night bright.',
    uniqueSighs: [
      'I wish I had my own bookstore... high on the east ridge by River-Veil, with a brass telescope by the window so customers could check the constellations right after reading Liber Resh.',
      'I wish I had my own bookstore... from over here across the viaduct, the whole glowing skyline of Toronno looks like a diagram from the Tree of Life, and somehow I feel ready to forgive it everything.',
      'I wish I had my own bookstore... Ezra’s roasted oolong and quiet valley breeze feel like a gentle postcard from the future I keep walking toward.'
    ]
  }
};

export const EXTRA_BOOKSTORES: BookstoreSpec[] = [
  {
    id: 'bs_annex',
    name: 'Ankh-Ex Aethyr & Porchlight Books',
    streetLabel: 'Du-Pontiff & Dusk-Erin',
    districtId: 'annex',
    x: -116,
    z: -108,
    accentColor: '#c97c4b',
    windowGlow: '#ffd88a',
    specialty: 'Enochian Aethyr notebooks, Liber AL commentaries, and warm red-brick porchlight paperbacks.'
  },
  {
    id: 'bs_cabbagetown',
    name: 'Qabalah-Town Parlor & Magnetism Books',
    streetLabel: 'Parley-Ment & Carl-Tome',
    districtId: 'cabbagetown',
    x: 122,
    z: -24,
    accentColor: '#7f9c6b',
    windowGlow: '#ffe29c',
    specialty: 'Animal magnetism, Oswald Wirth emblems, parlor hypnosis pamphlets, and Victorian occult folios.'
  },
  {
    id: 'bs_roncesvalles',
    name: 'Runes-Valles Amber Lamp & Semiotics',
    streetLabel: 'Runes-Valles & Paroketh-Side',
    districtId: 'roncesvalles',
    x: -176,
    z: 36,
    accentColor: '#b56e5c',
    windowGlow: '#ffcf86',
    specialty: 'Tartu semiotics, Yuri Lotman translations, Zen koan journals, and west-end nocturnal philosophy.'
  },
  {
    id: 'bs_riverdale',
    name: 'River-Veil Viaduct & Valley Editions',
    streetLabel: 'Dan-Fourth & Papyrus',
    districtId: 'danforth_lantern_row',
    x: 182,
    z: -76,
    accentColor: '#698fb5',
    windowGlow: '#ffe099',
    specialty: 'Huayan non-obstruction, depth psychology, solar adorations, and luminous comparative mysticism.'
  }
];

export const EXTRA_EDGY_BOOKS: EdgyBookItem[] = [
  {
    id: 'book_ex_liber_al_hadit',
    title: 'Stele 666 & The Point of View: A Pocket Commentary on Liber AL vel Legis',
    author: 'Frater Heliopolis 93',
    publisher: 'Cairo–Annex Esoteric Paperbacks',
    topic: 'Thelema & Liber AL vel Legis',
    chickenPrice: 2,
    dollarDisplay: '$29.00',
    synopsis:
      'Unpacks the three voices of Aleister Crowley’s 1904 Cairo reception—Nuit as infinite circumference, Hadit as the invisible burning point of experience, and Ra-Hoor-Khuit as the crowned and conquering child—linking the Stele of Revealing directly to the Law of 93.',
    dillonComment:
      'If Hadit is the flame burning in every heart and in the core of every star, then even a slightly damp Toronno tailor counting unfeathered drumsticks is secretly a tiny portable sun. Honestly, that cheers me right up.',
    quote: {
      text: 'I am the flame that burns in every heart of man, and in the core of every star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis II:6'
    },
    aspects: { will: 2 }
  },
  {
    id: 'book_ex_liber_al_pure_will',
    title: 'Unassuaged of Purpose: Pure Will, Lust of Result, and Nuit’s Star-Field',
    author: 'Dr. Vivianne O’Shea',
    publisher: 'Queen West Aeon Press',
    topic: 'Thelemic Ethics & Liber AL vel Legis',
    chickenPrice: 2,
    dollarDisplay: '$27.50',
    synopsis:
      'A luminous close reading of Liber AL I:44, demonstrating why Crowley’s doctrine of "delivered from the lust of result" dismantles frantic ego-grasping and aligns True Will with effortless orbital motion.',
    dillonComment:
      'Delivered from the lust of result! Maybe that’s why my favorite nights in Toronno are the ones where I stop frantically trying to fix my life and just follow the warm glow from one bookshop window to the next.',
    quote: {
      text: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:44'
    },
    aspects: { will: 1, silence: 1 }
  },
  {
    id: 'book_ex_liber_777_scales',
    title: 'The Four Scales of Liber 777: Colour, Sephiroth, and the Thirty-Two Paths',
    author: 'Soror Kroma 333',
    publisher: 'Spadina Tabular Editions',
    topic: 'Hermetic Qabalah & Liber 777',
    chickenPrice: 2,
    dollarDisplay: '$34.00',
    synopsis:
      'Guides readers through Crowley’s monumental correspondence tables—King, Queen, Emperor, and Empress colour scales across Atziluth, Briah, Yetzirah, and Assiah—while gently explaining why memorising Egyptian godforms beats doomscrolling.',
    dillonComment:
      'Every time I open Liber 777 I want to paint my future bookstore shelves in the Queen Scale of Briah—velvet black for Binah, radiant gold-yellow for Tiphareth, and a cozy citrine-olive-russet-black rug for Malkuth.',
    quote: {
      text: 'Every number is infinite; there is no difference.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:4'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'book_ex_mitp_intentional_act',
    title: 'Magick in Theory and Practice for Tired Commuters: The Formula of IAO',
    author: 'Prof. Malcolm Greaves',
    publisher: 'Yonge Street Equinox Reprints',
    topic: 'Ceremonial Magick & Will',
    chickenPrice: 2,
    dollarDisplay: '$31.50',
    synopsis:
      'Translates Crowley’s magisterial Book 4, Part III—from the Magical Weapons and the Tetragrammaton to the Formula of IAO (Isis, Apophis, Osiris)—into lucid essays for readers who have twelve hours of day-job before the banishing ritual.',
    dillonComment:
      'If every intentional act is a Magical Act, then carefully steeping chamomile tea after a twelve-hour wizard-robe shift counts as high theurgy. Foreman Malachi can’t take that away from me.',
    quote: {
      text: 'Every intentional act is a Magical Act.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice (1929), Introduction, Theorem 1'
    },
    aspects: { will: 2 }
  },
  {
    id: 'book_ex_book_of_lies_doubt',
    title: 'Terrier-Work & Windmill-Words: Reading The Book of Lies Without Losing Your Hat',
    author: 'Anselm V. Crowe',
    publisher: 'Kensington Paradox Press',
    topic: 'Thelemic Paradox & The Book of Lies',
    chickenPrice: 1,
    dollarDisplay: '$22.00',
    synopsis:
      'Dissects Aleister Crowley’s ninety-one numbered chapters (plus Chapter 0) of Liber 333—from "The Sabbath of the Goat" to "Terrier-Work"—showing how relentless radical doubt clears away puffed-up certainty until only quiet clarity remains.',
    dillonComment:
      'Crowley telling you to doubt even whether you doubt yourself sounds exactly like Coalbucket at 3 a.m., except Coalbucket would throw an actual shoe at you for emphasis.',
    quote: {
      text: 'Doubt. Doubt thyself. Doubt even if thou doubtest thyself. Doubt all. Doubt even if thou doubtest all.',
      author: 'Aleister Crowley',
      source: 'The Book of Lies (1913), Ch. 51 ("Terrier-Work")'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'book_ex_book_of_lies_faith',
    title: 'The Virgin Doubt: Paradox, N.O.X., and the Star Ruby in Late-Night Toronno',
    author: 'Lydia Moreau-Sable',
    publisher: 'Bloor Midnight Pamphlets',
    topic: 'The Book of Lies & Apophatic Wit',
    chickenPrice: 1,
    dollarDisplay: '$21.00',
    synopsis:
      'Pairs the wicked humor of Crowley’s Book of Lies with the Night of Pan (N.O.X.) and the Star Ruby ritual, celebrating the liberating laughter that arrives the moment pompous dogmatism collapses.',
    dillonComment:
      'Dancing all night with Doubt and finding her fresh as morning! That might be the healthiest intellectual attitude anyone has ever tucked inside a mischievous occult book.',
    quote: {
      text: 'I slept with Faith and found a corpse in my arms on awaking; I drank and danced all night with Doubt and found her a virgin in the morning.',
      author: 'Aleister Crowley',
      source: 'The Book of Lies (1913), Ch. 45 ("Chinese Music")'
    },
    aspects: { fascination: 1, silence: 1 }
  },
  {
    id: 'book_ex_vision_and_voice',
    title: 'Thirty Aethyrs Above Lake Aleister: Scrying TEX to LIL in The Vision and the Voice',
    author: 'Dr. Imogen Vane',
    publisher: 'Annex Aethyr Monographs',
    topic: 'Enochian Magick & The 30 Aethyrs',
    chickenPrice: 2,
    dollarDisplay: '$33.00',
    synopsis:
      'Traces Aleister Crowley and Victor Neuburg’s 1909 Algerian desert scrying through all thirty Enochian Aethyrs—from earthy TEX through the howling Abyss of ZAX (Choronzon) to the silent crown of LIL.',
    dillonComment:
      'Crossing the tenth Aethyr ZAX where Choronzon chatters endless nonsense honestly sounds a bit like the Yonge–Bloor transfer platform during a signal delay—except with better poetry.',
    quote: {
      text: 'There is no grace: there is no guilt: this is the Law: DO WHAT THOU WILT!',
      author: 'Aleister Crowley',
      source: 'The Vision and the Voice (Liber 418), 14th Aethyr (VTA)'
    },
    aspects: { will: 1, fluid: 1 }
  },
  {
    id: 'book_ex_konx_om_pax',
    title: 'Konx Om Pax: Light in Extension, The Wake World, and Scientific Illuminism',
    author: 'Arthur G. Halstead',
    publisher: 'St. Lawrence Illuminist Press',
    topic: 'Konx Om Pax & Scientific Illuminism',
    chickenPrice: 1,
    dollarDisplay: '$24.50',
    synopsis:
      'Revisits Crowley’s glittering 1907 miscellany—including Lola’s fairy-tale ascent through the Ten Sephiroth in "The Wake World" and the Daoist dialogues of "Thien Tao"—as the playful overture to Scientific Illuminism.',
    dillonComment:
      '"The Wake World" turns the entire Qabalistic Tree of Life into a sweet fairy-tale walk through ten enchanted houses! If I ever open my bookstore, I’m shelving Konx Om Pax right beside Alice in Wonderland.',
    quote: {
      text: 'The Method of Science—the Aim of Religion.',
      author: 'Aleister Crowley',
      source: 'The Equinox, Vol. I, No. 1 (1909)'
    },
    aspects: { fascination: 1, matter: 1 }
  },
  {
    id: 'book_ex_liber_samekh',
    title: 'Congressus cum Daemone: Liber Samekh and the Bornless One in an Annex Basement',
    author: 'Frater Akephalos 80',
    publisher: 'Philosopher’s Walk Occult Editions',
    topic: 'Liber Samekh & Holy Guardian Angel',
    chickenPrice: 2,
    dollarDisplay: '$29.50',
    synopsis:
      'Examines Crowley’s masterful adaptation of the Greco-Egyptian Headless One papyrus (PGM V) into Liber Samekh—the ritual for attaining Knowledge and Conversation of the Holy Guardian Angel through elemental exaltation and barbarous names.',
    dillonComment:
      'Calling upon the Bornless One in a narrow Annex basement while the upstairs radiator clanks in 5/4 time—somehow I feel like the Angel would appreciate the cozy acoustics.',
    quote: {
      text: 'Thee I invoke, the Bornless One.',
      author: 'Aleister Crowley',
      source: 'Liber Samekh, Section A (Preliminary Invocation)'
    },
    aspects: { will: 2 }
  },
  {
    id: 'book_ex_liber_e_diary',
    title: 'Asana, Pranayama & The Magical Record: Liber E for Twelve-Hour Shift Workers',
    author: 'Sonia Al-Mansoor',
    publisher: 'Spadina Empirical Yoga Press',
    topic: 'Liber E & Experimental Discipline',
    chickenPrice: 1,
    dollarDisplay: '$19.50',
    synopsis:
      'Highlights Crowley’s refreshingly dry, empirical handbook Liber E vel Exercitiorum—steady posture (Asana), rhythmic breath (Pranayama), single-pointed concentration (Dharana), and keeping a brutally honest notebook.',
    dillonComment:
      'Crowley insisting you write down the weather, your mood, and what you ate for dinner right beside your astral visions is weirdly comforting. My magical diary would just read: "Tuesday: crimson puddles, great kale, back hurts."',
    quote: {
      text: 'It is absolutely necessary that all experiments should be recorded in detail during, or immediately after, their performance.',
      author: 'Aleister Crowley',
      source: 'Liber E vel Exercitiorum, Section I'
    },
    aspects: { matter: 1, silence: 1 }
  },
  {
    id: 'book_ex_liber_o_pragmatism',
    title: 'Immaterial Whether They Exist: Liber O, Godforms, and Astral Pragmatism',
    author: 'Dr. Julianna Mercer',
    publisher: 'U of T Pragmatist Occultism',
    topic: 'Liber O & Ritual Skepticism',
    chickenPrice: 2,
    dollarDisplay: '$26.00',
    synopsis:
      'Celebrates the astonishing epistemic humility of Liber O vel Manus et Sagittae—Pentagram and Hexagram rituals, Rising on the Planes, and the Assumption of Godforms practiced without clinging to literalist metaphysics.',
    dillonComment:
      'Honestly, Liber O’s opening disclaimer is my favorite sentence in Western esotericism. You don’t have to argue with anyone at the pub about whether archangels are "real"—just try the experiment and watch what shifts.',
    quote: {
      text: 'It is immaterial whether these exist or not. By doing certain things certain results will follow; students are most earnestly warned against attributing objective reality or philosophic validity to any of them.',
      author: 'Aleister Crowley',
      source: 'Liber O vel Manus et Sagittae, Section I.2'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_ex_liber_resh_sun',
    title: 'Four Adorations on the Streetcar Line: Liber Resh from Ra to Khephra',
    author: 'Tariq Haddad',
    publisher: 'Riverdale Solar Press',
    topic: 'Liber Resh & Egyptian Solar Devotion',
    chickenPrice: 1,
    dollarDisplay: '$20.00',
    synopsis:
      'Maps the four daily solar adorations of Liber Resh vel Helios—Ra at dawn (East), Ahathoor at noon (South), Tum at sunset (West), and Khephra the midnight beetle (North)—onto the shifting light of urban intersections.',
    dillonComment:
      'Whispering the midnight adoration to Khephra while waiting for the Blue Night bus in Toronno makes the whole dark avenue feel like a sacred solar barge gliding across the underworld.',
    quote: {
      text: 'Hail unto Thee who art Ra in Thy rising, even unto Thee who art Ra in Thy strength, who travellest over the Heavens in Thy bark at the Uprising of the Sun.',
      author: 'Aleister Crowley',
      source: 'Liber Resh vel Helios (Sub Figura CC), Dawn Adoration'
    },
    aspects: { will: 1, matter: 1 }
  },
  {
    id: 'book_ex_liber_tzaddi_hook',
    title: 'The Hermetic Hook: Liber Tzaddi Between the Abyss of Height and Depth',
    author: 'Soror Hamus 90',
    publisher: 'Harbourfront A∴A∴ Monographs',
    topic: 'Liber Tzaddi & Initiation',
    chickenPrice: 1,
    dollarDisplay: '$23.50',
    synopsis:
      'Reads Crowley’s poetic Class A text Liber Tzaddi vel Hamus Hermeticus alongside Atu IV The Emperor (Tzaddi per Liber AL I:57), exploring how the initiatory "hook" draws consciousness cleanly out of mechanical sleep.',
    dillonComment:
      'Standing between the abyss of height and the abyss of depth—which is basically how it feels looking up at the Citadel spires and then straight down at your own soaked shoes.',
    quote: {
      text: 'I reveal unto you a great mystery. Ye stand between the abyss of height and the abyss of depth.',
      author: 'Aleister Crowley',
      source: 'Liber Tzaddi vel Hamus Hermeticus (Sub Figura XC), v. 33'
    },
    aspects: { silence: 1, fluid: 1 }
  },
  {
    id: 'book_ex_little_essays_truth',
    title: 'Little Essays Toward Truth: Mastery, Wonder, and Extending the Inner Empire',
    author: 'Prof. Alistair Finch',
    publisher: 'Bloor Contemplative Editions',
    topic: 'Little Essays Toward Truth & Philosophy',
    chickenPrice: 2,
    dollarDisplay: '$28.00',
    synopsis:
      'Introduces Crowley’s mature 1938 philosophical essays—Man, Memory, Sorrow, Wonder, Beatitude, and Truth—where late-period Thelema speaks in calm, crystalline prose stripped of theatrical fireworks.',
    dillonComment:
      'Wait—I love how gentle and luminous late Crowley gets in Little Essays Toward Truth! The idea that our sense of limitation is just habit from yesterday makes opening my own bookstore feel genuinely possible.',
    quote: {
      text: 'Man is ignorant of the nature of his own being and powers. Even his idea of his limitations is based on experience of the past, and every step in his progress extends his empire.',
      author: 'Aleister Crowley',
      source: 'Little Essays Toward Truth (1938), "Man"'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'book_ex_magick_without_tears',
    title: 'Magick Without Tears: Epistolary Qabalah, True Orbit, and Avoiding Ceremonial Pomp',
    author: 'Beatrice L. Sterling',
    publisher: 'Cabbagetown Epistolary Books',
    topic: 'Magick Without Tears & Practical Thelema',
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    synopsis:
      'Walks through Crowley’s famously witty late-life letters—answering bewildered students on Qabalah, astral hygiene, Tarot spreads, and why discovering one’s natural orbit requires humor more than solemn robes.',
    dillonComment:
      'Every time those six loud Thelema bros at the pub try to turn True Will into an excuse for shouting, I want to quietly slip a copy of Magick Without Tears beside their pints and pat them on the shoulder.',
    quote: {
      text: 'Every man and every woman has a course, depending partly on the self, and partly on the environment which is natural and necessary for each.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice (1929), Introduction'
    },
    aspects: { fluid: 1, will: 1 }
  },
  {
    id: 'book_ex_book_of_thoth_fact',
    title: 'The Fact in Itself: Lady Frieda Harris, The Book of Thoth, and the Court of Disks',
    author: 'Dr. Clara Montfort',
    publisher: 'Queen West Visual Hermetica',
    topic: 'The Book of Thoth & Court Cards',
    chickenPrice: 2,
    dollarDisplay: '$35.00',
    synopsis:
      'Honors Lady Frieda Harris’s projective geometry and Crowley’s exact Thoth architecture: Knights, Queens, Princes, and Princesses across Wands, Cups, Swords, and Disks, crowned by Adjustment (VIII), Lust (XI), Art (XIV), The Aeon (XX), and The Universe (XXI).',
    dillonComment:
      'Lady Frieda Harris painted some of those cards eight times over while Crowley kept nudging the geometry—that kind of patience makes my heart ache in the best way. Definitely a centerpiece book for my future front window.',
    quote: {
      text: 'The origin of the Tarot is quite irrelevant, even if it were certain. It must stand or fall as a fact in itself.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (1944), Part I, Ch. 1'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_ex_confessions_devil',
    title: 'Autohagiography in Crimson Ink: The Confessions of Aleister Crowley',
    author: 'Rupert St. Clair',
    publisher: 'Yonge Street Biographia',
    topic: 'The Confessions & Occult History',
    chickenPrice: 2,
    dollarDisplay: '$30.00',
    synopsis:
      'An affectionate, clear-eyed guide to Crowley’s sprawling "autohagiography"—mountaineering on K2, chess marathons, Golden Dawn feuds, Cairo revelations, and his incurable habit of trolling Victorian propriety.',
    dillonComment:
      'Becoming the devil’s "chief of staff" is objectively a hilarious boyhood ambition—though honestly, after twelve hours under Foreman Malachi, I’d settle for just being my own store manager.',
    quote: {
      text: 'I was not content to believe in a personal devil and serve him, in the ordinary sense of the word. I wanted to get hold of him personally and become his chief of staff.',
      author: 'Aleister Crowley',
      source: 'The Confessions of Aleister Crowley, Ch. 5'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'book_ex_liber_lxv_heart',
    title: 'The Heart and the Snake: Liber LXV and the Ineffable Flower of Tiphareth',
    author: 'Maren Solberg',
    publisher: 'St. Lawrence Mystic Verse',
    topic: 'Holy Books of Thelema & Tiphareth',
    chickenPrice: 1,
    dollarDisplay: '$21.50',
    synopsis:
      'Contemplates Liber Cordis Cincti Serpente (Liber LXV) as the tender lyrical twin to the stern geometry of the Tree of Life, tracing the coiled kundalini-serpent around the solar heart of Tiphareth.',
    dillonComment:
      'People forget how lyrical and tender Crowley’s Holy Books can be! Reading Liber LXV under a streetlamp on Jarvis feels like finding a warm golden thread woven right through heavy winter wool.',
    quote: {
      text: 'I am the Heart; and the Snake is entwined about the invisible core of the mind.',
      author: 'Aleister Crowley',
      source: 'Liber LXV (Liber Cordis Cincti Serpente), I:1'
    },
    aspects: { silence: 1, will: 1 }
  },
  {
    id: 'book_ex_wirth_laying_hands',
    title: 'In Silentio & The Magnetic Hand: Oswald Wirth’s Therapeutic Passes',
    author: 'Henriette Delacroix',
    publisher: 'Cabbagetown Magnetic Press',
    topic: 'Oswald Wirth & Therapeutic Magnetism',
    chickenPrice: 2,
    dollarDisplay: '$26.50',
    synopsis:
      'Recovers Oswald Wirth’s early career as a compassionate lay magnetizer in Paris—where quiet presence, rhythmic hand-passes, and the motto "In Silentio" preceded his iconic 1889 Major Arcana paintings.',
    dillonComment:
      'Before Oswald Wirth ever painted a single Tarot card, he was just quietly trying to soothe aching people with stillness and warm hands. No wonder his emblems feel so merciful.',
    quote: {
      text: 'Symbolism is the language of the initiated, because it addresses itself not to the surface intellect alone, but to the whole living being.',
      author: 'Oswald Wirth',
      source: 'Le Symbolisme Hermétique (1910)'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'book_ex_mesmer_universal_fluid',
    title: 'Twenty-Seven Propositions in Candlelight: Franz Mesmer’s Universal Fluid',
    author: 'Dr. Lukas Lindner',
    publisher: 'Cabbagetown Parlor Monographs',
    topic: 'Animal Magnetism & Mesmerism',
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    synopsis:
      'Reprints Franz Anton Mesmer’s landmark 1779 propositions alongside copper-rod diagrams of the Parisian baquet, examining how eighteenth-century medicine briefly imagined gravity, stars, and human nerves swimming in one continuous tide.',
    dillonComment:
      'A mutual tidal influence linking the stars, the earth, and tired night-shift workers—Mesmer might not have passed peer review in Vienna, yet walking past Lake Aleister at 3 a.m., his metaphor still sings.',
    quote: {
      text: 'There exists a mutual influence between the heavenly bodies, the earth, and animated bodies.',
      author: 'Franz Anton Mesmer',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 1'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'book_ex_puysegur_elm',
    title: 'Believe and Will: The Marquis de Puységur, Artificial Somnambulism & the Buzancy Elm',
    author: 'Claire Beaulieu',
    publisher: 'Harbourfront Somnambulist Press',
    topic: 'Hypnotic History & Rapport',
    chickenPrice: 1,
    dollarDisplay: '$22.50',
    synopsis:
      'Chronicles how Armand-Marie-Jacques de Chastenet, Marquis de Puységur, magnetized a giant elm tree at Buzancy in 1784 and discovered lucid magnetic sleep—shifting the focus from dramatic convulsions to calm, attentive rapport.',
    dillonComment:
      'Puységur magnetized an entire elm tree so villagers could sit quietly beneath its branches and rest. If I ever get a patio behind my bookstore, I’m planting an elm and hanging a little sign: "Believe and Will (also Free Tea)."',
    quote: {
      text: 'Believe and will.',
      author: 'Marquis de Puységur',
      source: 'Mémoires pour servir à l’histoire et à l’établissement du magnétisme animal (1784)'
    },
    aspects: { fluid: 1, will: 1 }
  },
  {
    id: 'book_ex_du_potet_charcoal',
    title: 'Magic Unveiled: Baron du Potet’s Charcoal Mirrors and Magnetic Rapport',
    author: 'Étienne Marchand',
    publisher: 'Yonge Street Fluidic Reprints',
    topic: 'Baron du Potet & Occult Magnetism',
    chickenPrice: 2,
    dollarDisplay: '$27.00',
    synopsis:
      'Explores Baron Jules du Potet’s fearless 1852 treatise La Magie Dévoilée—charcoal circles drawn on floorboards, magnetic mirrors, and the bold claim that ancient ceremonial fascination and modern animal magnetism share one living current.',
    dillonComment:
      'Baron du Potet drawing a black charcoal circle on the parlor floor to awaken hidden perception sounds wildly dramatic—though my landlord would definitely keep my security deposit if I tried it.',
    quote: {
      text: 'Magnetism is the magic of the ancients, stripped of its veil of mystery.',
      author: 'Baron Jules du Potet de Sennevoy',
      source: 'La Magie Dévoilée (1852)'
    },
    aspects: { fluid: 1, fascination: 1 }
  },
  {
    id: 'book_ex_crowley_braid_hypnosis',
    title: 'Fixed Eye, Abstracted Will: Crowley’s Parlor Hypnosis & James Braid’s Neurypnology',
    author: 'Dr. Rosalind Carver',
    publisher: 'Annex Psychological History',
    topic: 'Public Hypnosis & Fascination',
    chickenPrice: 2,
    dollarDisplay: '$25.50',
    synopsis:
      'Bridges Scottish surgeon James Braid’s coinage of "hypnotism" with eyewitness accounts of Aleister Crowley’s public parlor demonstrations—revealing how fixed attention, breath, and rhythmic voice bend ordinary consensus reality.',
    dillonComment:
      'Braid noticed that fixing the eye on one bright point relaxes the whole chattering mind—which explains why staring at a warm yellow bookstore window in the rain practically puts me into a happy trance every single night.',
    quote: {
      text: 'A peculiar condition of the nervous system, induced by a fixed and abstracted attention of the mental and visual eye on one object.',
      author: 'James Braid',
      source: 'Neurypnology (1843), Introduction'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_ex_levi_four_words',
    title: 'Savoir, Oser, Vouloir, Se Taire: Éliphas Lévi and the Tarot of the Imprisoned Sage',
    author: 'Prof. Gabriel Rochefort',
    publisher: 'Kensington Haute Magie Press',
    topic: 'Éliphas Lévi & Qabalistic Tarot',
    chickenPrice: 2,
    dollarDisplay: '$28.50',
    synopsis:
      'Re-examines Éliphas Lévi’s nineteenth-century synthesis of the twenty-two Hebrew letters with the Tarot Trumps, the Astral Light, and the four-fold maxim of the Magus: To Know, To Dare, To Will, To Keep Silence.',
    dillonComment:
      'Lévi saying a prisoner with nothing but a Tarot deck could reconstruct universal knowledge makes me feel slightly better about owning eighty paperbacks and zero furniture.',
    quote: {
      text: 'An imprisoned man with no other book than the Tarot, if he knew how to use it, could in a few years acquire universal knowledge.',
      author: 'Éliphas Lévi',
      source: 'Dogme et Rituel de la Haute Magie (1856), Rituel Ch. 22'
    },
    aspects: { silence: 1, fascination: 1 }
  },
  {
    id: 'book_ex_lotman_boundary',
    title: 'Membranes of Meaning: Yuri Lotman’s Semiosphere and the Boundary of Toronno',
    author: 'Dr. Aneta Kowalczyk',
    publisher: 'Roncesvalles Semiotic Press',
    topic: 'Yuri Lotman & Cultural Semiotics',
    chickenPrice: 2,
    dollarDisplay: '$27.00',
    synopsis:
      'Applies the Tartu–Moscow semiotician Yuri Lotman’s model of the semiosphere to nocturnal urban borders—showing how the permeable membrane between "inside" and "outside" is where every new metaphor, street-myth, and Tarot reading is born.',
    dillonComment:
      'Lotman says the liveliest place in any culture is its boundary, where strange outside signals get translated into meaning! No wonder walking along the edge of Roncesvalles and the lake gives me my best ideas.',
    quote: {
      text: 'The boundary of semiotic space is the most important functional and structural position, giving substance to its semiotic mechanism.',
      author: 'Yuri Lotman',
      source: 'Universe of the Mind: A Semiotic Theory of Culture (1990), Part II'
    },
    aspects: { fascination: 1, matter: 1 }
  },
  {
    id: 'book_ex_peirce_life_of_signs',
    title: 'The Living Representamen: C. S. Peirce, Lotman, and the Ecology of Urban Signs',
    author: 'Prof. Samuel Okafor',
    publisher: 'Spadina Life-of-Signs Collective',
    topic: 'Semiotics & The Life of Signs',
    chickenPrice: 1,
    dollarDisplay: '$23.50',
    synopsis:
      'Traces the "life of signs" from Charles Sanders Peirce’s triadic semiosis (sign, object, interpretant) to Yuri Lotman’s dialogue of texts, arguing that every streetcar chime, puddle reflection, and Tarot card is an active conversation.',
    dillonComment:
      'A sign only lives when it stands to somebody for something—which means Toronno’s flickering streetlamps and lost grocery lists are literally waiting for someone curious to walk by and notice them.',
    quote: {
      text: 'A sign, or representamen, is something which stands to somebody for something in some respect or capacity.',
      author: 'Charles Sanders Peirce',
      source: 'Collected Papers (CP 2.228)'
    },
    aspects: { fascination: 1, silence: 1 }
  },
  {
    id: 'book_ex_wu_agape_joshu',
    title: 'Mu Meets 93: Joshu’s Dog, Wu, and the Unclinging Fire of Agape',
    author: 'Kenji Watanabe',
    publisher: 'Roncesvalles Lotus & Will Books',
    topic: 'Wu and Agape / Zen & Thelema',
    chickenPrice: 2,
    dollarDisplay: '$26.00',
    synopsis:
      'Places the razor-cut of Chan "Wu" (Japanese "Mu"—neither yes nor no, shattering dualistic clinging) alongside Thelemic "Agape" (93, Love under Will), revealing how emptiness and fierce affection are two faces of one open palm.',
    dillonComment:
      'Wait—if you ask Coalbucket whether a chicken piece has Buddha-nature, he’d definitely yell "MU!" and slam the Disbar window shut. And somehow, he’d be completely right.',
    quote: {
      text: 'A monk asked Joshu, "Does a dog have Buddha-nature or not?" Joshu said, "Mu!"',
      author: 'Wumen Huikai (Mumon)',
      source: 'The Gateless Gate (Mumonkan, 1228), Case 1'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'book_ex_linji_no_rank',
    title: 'The True Man of No Rank on Spadina Avenue: Linji’s Shout and Sovereign Will',
    author: 'Hana Choi-Berger',
    publisher: 'Spadina Chan & Thelema Editions',
    topic: 'Zen Buddhism & Sovereign Presence',
    chickenPrice: 1,
    dollarDisplay: '$21.00',
    synopsis:
      'Reads Ninth-Century master Linji Yixuan’s fierce humanism—"the True Man of No Rank" stepping freely in and out of the senses—beside Crowley’s star-sovereignty, stripping spiritual freedom of all hierarchy and costume.',
    dillonComment:
      'The True Man of No Rank doesn’t need a pointed hat, a grand title, or even a velvet overgarment—just an awake face walking down Spadina in the rain. That’s weirdly encouraging.',
    quote: {
      text: 'The True Man of No Rank is always going in and out through the portals of your face.',
      author: 'Linji Yixuan (Rinzai)',
      source: 'The Record of Linji (9th century)'
    },
    aspects: { will: 1, silence: 1 }
  },
  {
    id: 'book_ex_huayan_golden_lion',
    title: 'Non-Obstruction Between Phenomena: Fazang’s Golden Lion and the Wet Cobblestone',
    author: 'Dr. Mei-Ling Zhou',
    publisher: 'Riverdale Huayan Press',
    topic: 'Huayan Buddhism & Non-Obstruction',
    chickenPrice: 2,
    dollarDisplay: '$28.00',
    synopsis:
      'Unfolds Patriarch Fazang’s dazzling Huayan doctrine of shishi wu’ai—the total mutual interpenetration and non-obstruction between every particular phenomenon—where each hair of the golden lion contains the entire lion without crowding a single speck.',
    dillonComment:
      'Every raindrop on Broadview containing the whole skyline without jostling its neighbor—non-obstruction between phenomena might be the kindest metaphysical picture of a crowded city ever painted.',
    quote: {
      text: 'In each of the lion’s eyes, ears, limbs, joints, and in each and every hair, there is the golden lion.',
      author: 'Fazang (Fa-tsang)',
      source: 'Treatise on the Golden Lion (7th century)'
    },
    aspects: { matter: 1, silence: 1 }
  },
  {
    id: 'book_ex_dogen_uji_boulema',
    title: 'Being-Time, Boulema, and Thelema: Dōgen’s Peak and the Tide of Unforced Action',
    author: 'Dr. Nikos Papadopoulos & Yumi Sato',
    publisher: 'Riverdale Comparative Philosophy',
    topic: 'Boulema vs. Thelema & Dōgen',
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    synopsis:
      'Compares classical Greek boulema (deliberate, calculating wish) and thelema (organic sovereign impulse) with Eihei Dōgen’s Uji ("Being-Time"), showing how true volition acts from inside the living moment rather than bullying it from outside.',
    dillonComment:
      'My boulema says "save every penny and buy sensible waterproof boots." My thelema—and apparently Being-Time itself—says "buy this Dōgen paperback right now and smile all the way home."',
    quote: {
      text: 'For the time being stand on top of the highest peak. For the time being proceed along the bottom of the deepest ocean.',
      author: 'Eihei Dōgen',
      source: 'Shōbōgenzō, Uji ("Being-Time", 1240)'
    },
    aspects: { fluid: 1, silence: 1 }
  },
  {
    id: 'book_ex_neumann_great_round',
    title: 'The Great Round and the Tail-Eater: Erich Neumann’s Uroboros & Solar Separation',
    author: 'Dr. Sabine Lindemann',
    publisher: 'Annex Analytical Psychology Press',
    topic: 'Erich Neumann & The Uroboros',
    chickenPrice: 2,
    dollarDisplay: '$29.00',
    synopsis:
      'Follows Erich Neumann’s archetypal map of consciousness—from the enveloping Great Round of the Uroboros through the mythic separation of Heaven and Earth to creative ego-maturation—paired with Atu XXI The Universe and Atu XIX The Sun.',
    dillonComment:
      'Neumann’s Great Round holds everything together before opposites split apart—sort of like a cozy secondhand bookshop before anyone tries to separate "Serious Philosophy" from "Weird Midnight Pamphlets."',
    quote: {
      text: 'The Great Round, in which positive and negative, male and female, elements of consciousness, elements hostile to consciousness, and unconscious elements are intermingled.',
      author: 'Erich Neumann',
      source: 'The Great Mother (1955), Ch. 2'
    },
    aspects: { fluid: 1, matter: 1 }
  },
  {
    id: 'book_ex_gematria_remote_view',
    title: 'Number as Periscope: Creative Gematria, Coordinate Remote Viewing, and Non-Local Sight',
    author: 'R. A. Carmichael',
    publisher: 'Kensington Anomalous Studies',
    topic: 'Creative Gematria & Remote Viewing',
    chickenPrice: 2,
    dollarDisplay: '$25.00',
    synopsis:
      'Treats Qabalistic Gematria (Notariqon, Temurah, and 777 sums) alongside experimental remote-viewing sketching protocols as twin arts of loosening analytical noise so subtle correspondences can surface cleanly.',
    dillonComment:
      'Using Gematria and remote-viewing sketches like a periscope to peek over the wall of stale habit! I tried sketching a hidden target last night and drew a very clear chicken wing, which honestly might just mean I skipped dinner.',
    quote: {
      text: 'That which is below is like that which is above, and that which is above is like that which is below, to accomplish the miracles of one thing.',
      author: 'Hermes Trismegistus',
      source: 'The Emerald Tablet (Tabula Smaragdina)'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'book_ex_nietzsche_amor_fati',
    title: 'Amor Fati & The Three Metamorphoses: Nietzsche’s Sacred Yes in an Overcast City',
    author: 'Prof. Katrin Vogler',
    publisher: 'U of T Philological Paperbacks',
    topic: 'Friedrich Nietzsche & Amor Fati',
    chickenPrice: 2,
    dollarDisplay: '$27.50',
    synopsis:
      'Reads Nietzsche’s amor fati ("love of fate") not as passive resignation, but as fierce, warm-blooded gratitude capable of turning twelve-hour shifts, rainy crosswalks, and missed streetcars into raw gold.',
    dillonComment:
      'Amor fati—loving your strange fate down to the last wet shoelace! Still, Nietzsche never had to iron thirty velvet wizard hoods in a row, so I think he’d allow me one affectionate sigh before saying yes.',
    quote: {
      text: 'My formula for greatness in a human being is amor fati: that one wants nothing to be different, not forward, not backward, not in all eternity.',
      author: 'Friedrich Nietzsche',
      source: 'Ecce Homo (1888), "Why I Am So Clever" §10'
    },
    aspects: { will: 2 }
  },
  {
    id: 'book_ex_nietzsche_abyss_child',
    title: 'Gazing Back at the Abyss: Zarathustra’s Dancing Child Beside Atu 0 The Fool',
    author: 'Henrik Solvang',
    publisher: 'Philosopher’s Walk Editions',
    topic: 'Nietzsche & Thoth Atu 0',
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    synopsis:
      'Places Zarathustra’s progression from burden-bearing Camel through roaring Lion to playful Child directly beside Crowley’s Atu 0 The Fool (Air / Aleph / Harpocrates), arguing that supreme seriousness always ripens back into play.',
    dillonComment:
      'Camel, Lion, Child! Right now I feel roughly seventy percent overburdened Spadina Camel, twenty percent grumpy Lion, and ten percent delighted Child whenever a bookstore door-bell chimes.',
    quote: {
      text: 'The child is innocence and forgetting, a new beginning, a game, a self-propelled wheel, a first movement, a sacred "Yes."',
      author: 'Friedrich Nietzsche',
      source: 'Thus Spoke Zarathustra (1883), Part I, "On the Three Metamorphoses"'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'book_ex_christian_mystics_cloud',
    title: 'One Eye, One Cloud, One Crystal Castle: Eckhart, Julian & The Cloud of Unknowing',
    author: 'Sister Magdalena Wren',
    publisher: 'St. Lawrence Apophatic Editions',
    topic: 'Christian Mysticism',
    chickenPrice: 2,
    dollarDisplay: '$28.50',
    synopsis:
      'Weaves together Meister Eckhart’s non-dual eye, the anonymous fourteenth-century Cloud of Unknowing, Julian of Norwich’s tender assurance, and St. Teresa of Ávila’s diamond Interior Castle into one radiant manual of quiet attention.',
    dillonComment:
      'Eckhart’s single seeing eye, Julian promising that all manner of thing shall be well, and Teresa picturing the soul as a crystal castle—honestly, Christian mystics had the coziest architecture in all of metaphysics.',
    quote: {
      text: 'The eye through which I see God is the same eye through which God sees me; my eye and God’s eye are one eye, one seeing, one knowing, one love.',
      author: 'Meister Eckhart',
      source: 'Sermon 12 (Qui audit me)'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'book_ex_hellenic_gods_theurgy',
    title: 'Never Happened, Always Are: Hellenic Gods, Iamblichus’s Theurgy & the Sunlike Eye',
    author: 'Dr. Demetrios Korais',
    publisher: 'Bloor Classical & Theurgic Press',
    topic: 'Hellenic Gods & Neoplatonic Theurgy',
    chickenPrice: 2,
    dollarDisplay: '$31.00',
    synopsis:
      'Restores the living gods of Hellas—Apollo of the golden measure, Dionysus of ecstatic boundary-breaking, Hermes Psychopompos, and Persephone of the underworld return—through Sallustius’s luminous mythography, Iamblichus’s theurgy, and Plotinus’s sunlike eye.',
    dillonComment:
      '"These things never happened, but always are." That single line from Sallustius explains Greek myth, the Thoth Tarot, and half of my conversations in Toronno better than a thousand footnotes.',
    quote: {
      text: 'These things never happened, but always are.',
      author: 'Sallustius',
      source: 'On the Gods and the World (4th century CE), IV'
    },
    aspects: { fluid: 1, fascination: 1 }
  },
  {
    id: 'book_ex_tmf_path_labyrinth',
    title: 'Twelve Hundred Fluorescent Vaults: A Subterranean Guide to the PATH and Qoph',
    author: 'Dr. Cedric Mallow',
    publisher: 'Bay Street Sub-Basement Editions',
    topic: 'Toronno Subterranean Geomancy & Atu XVIII',
    chickenPrice: 2,
    dollarDisplay: '$26.00',
    synopsis:
      'Maps North America’s largest underground shopping labyrinth beneath downtown Toronno, decoding its twelve hundred storefronts and apocryphal nine hundred eighty-three Vitamin D dispensaries as a literal enactment of Path 29, Qoph, and Atu XVIII The Moon.',
    dillonComment:
      'Finally, a field guide that admits nobody actually knows where the PATH exit to King Street went. The fold-out map smells faintly of dry-cleaning steam and wet wool.',
    quote: {
      text: 'The Moon is the path of illusion, where the traveller must keep steady footing between twin towers without losing the thread of the Sun.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth, Atu XVIII (paraphrase of Qoph symbolism)'
    },
    aspects: { silence: 1, fascination: 1 }
  },
  {
    id: 'book_ex_tmf_cn_tower_32',
    title: 'Thirty-Two Years of Concrete Kether: The CN Tower, EdgeWalk, and the Fall Radius',
    author: 'Eleanor Vance-Vau',
    publisher: 'Harbourfront Obelisk Press',
    topic: 'Sacred Architecture & 32 Paths of Wisdom',
    chickenPrice: 2,
    dollarDisplay: '$29.00',
    synopsis:
      'Explores how Toronno’s concrete needle held the world height record for thirty-two exact years matching the 32 Paths of Wisdom, why clipped walkers pace its three hundred fifty metre rim as Atu 0 The Fool, and which concert halls sit inside its hypothetical topple shadow.',
    dillonComment:
      'Thirty-two years on top of the planet matches the ten Sephiroth plus twenty-two Paths to the exact digit. I still prefer reading about the three hundred fifty metre ledge from a solid armchair.',
    quote: {
      text: 'In thirty-two mysterious paths of wisdom did the Eternal engrave His universe.',
      author: 'Sepher Yetzirah',
      source: 'Chapter I, Mishnah 1'
    },
    aspects: { will: 1, matter: 1 }
  },
  {
    id: 'book_ex_tmf_king_chicken_velocity',
    title: 'Half the Speed of a Hen: Heretical Rail Gauges and Saturnian Commutes on King Street',
    author: 'Prof. Tobias Quince',
    publisher: 'Queen West Transit Mystics',
    topic: 'Urban Chronomancy & Atu VII The Chariot',
    chickenPrice: 1,
    dollarDisplay: '$22.00',
    synopsis:
      'Documents how Toronno widened its streetcar track gauge to defy foreign rail invaders, only for rush-hour King Street cars to crawl at half the top running speed of an ordinary chicken, turning daily transit into an involuntary mastery of Saturnian stillness.',
    dillonComment:
      'A city that widened its rails by two stubborn inches and then lost a footrace to poultry deserves its own chapter in Liber 777.',
    quote: {
      text: 'Stability is change, and the Charioteer holds fast his reins though the road crawl beneath the iron wheels.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth, Atu VII Commentary'
    },
    aspects: { matter: 1, silence: 1 }
  },
  {
    id: 'book_ex_tmf_scarborough_shin',
    title: 'Three Hundred Feet of Shin: Scarborough Bluffs and the Alluvial Islands of Lake Aleister',
    author: 'Nadia Halcyon-Marsh',
    publisher: 'Eastern Escarpment Folios',
    topic: 'Hydrological Alchemy & Atu XX The Aeon',
    chickenPrice: 2,
    dollarDisplay: '$27.00',
    synopsis:
      'Traces how Lake Aleister’s counter-clockwise current carved three hundred feet of glacial Scarborough Bluffs clay, matching Hebrew Shin (300), and carried that sediment westward into a nine-kilometre car-free island sand spit sheltering the harbour.',
    dillonComment:
      'Three hundred feet equals Shin, and the lake literally built a whole car-free island sanctuary out of cliff dust. Lake Aleister is a better alchemist than half the wizards on Bloor.',
    quote: {
      text: 'All things flow, and nothing abides in the same shape, yet the river keeps its name.',
      author: 'Heraclitus of Ephesus',
      source: 'Fragment B12 (River Fragment)'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'book_ex_tmf_yonge_86_elohim',
    title: 'Eighty-Six Kilometres of Elohim: Busting the Highway 11 Glamour on Yonge Street',
    author: 'Barnaby K. Tahuti',
    publisher: 'Yonge Neon Monograph Series',
    topic: 'Cartographic Illusion & Hebrew Gematria',
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    synopsis:
      'Dismantles the famed nineteen hundred kilometre "longest street" myth as a classic trick of Atu I The Magus, revealing Yonge’s actual eighty-six kilometre span as the exact Hebrew gematria of Elohim while decoding why war minister George Yonge is pronounced "Young."',
    dillonComment:
      'Wait until Yonge Street tourists learn that eighty-six kilometres equals Elohim. We never needed Highway 11 to look impressive.',
    quote: {
      text: 'Speech is the shadow of wisdom, and every map is a spell cast upon the earth.',
      author: 'Aleister Crowley',
      source: 'Liber I vel Magi (Commentary on Beth)'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_ex_tmf_1793_1993_93',
    title: 'From 1793 to 1993: The Ninety-Three Current and the Retractable Vault of Nuit',
    author: 'Frater York-93',
    publisher: 'Fort York Solar Press',
    topic: 'Thelemic Chronology & Civic History',
    chickenPrice: 2,
    dollarDisplay: '$28.00',
    synopsis:
      'Links John Graves Simcoe’s 1793 founding of York to the Blue Jays’ 1993 championship under the world’s first motorized retractable stadium roof, arguing that both dates stamp the 93 current of Thelema and Agape straight onto the harbourfront.',
    dillonComment:
      '1793 for the founding, 1993 for the title, and a stadium roof that slides open directly to the stars of Nuit. Somebody in city planning definitely knew Greek isopsephy.',
    quote: {
      text: 'Do what thou wilt shall be the whole of the Law. Love is the law, love under will.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:40 and I:57'
    },
    aspects: { will: 2 }
  },
  {
    id: 'book_ex_tmf_casa_loma_century',
    title: 'A Century-Old Bastion of Aries: Casa Loma and the Secret Tunnels of Davenport Ridge',
    author: 'Archibald Pellatt-Stern',
    publisher: 'Dupont Escarpment Press',
    topic: 'Atu IV The Emperor & Civic Eccentricity',
    chickenPrice: 2,
    dollarDisplay: '$30.00',
    synopsis:
      'Examines how North America’s sole full-sized authentic castle sprang up barely a century ago complete with stone towers and hidden subterranean passages, reading Sir Henry Pellatt’s hill fortress through Path 15, Tzaddi, and Atu IV The Emperor.',
    dillonComment:
      'Building a complete medieval stone castle with secret stairways in the middle of the streetcar era takes genuine Path 15 audacity. Remember, Tzaddi is not the Star.',
    quote: {
      text: 'Tzaddi is not the Star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:57'
    },
    aspects: { will: 1, matter: 1 }
  },
  {
    id: 'book_ex_tmf_ten_million_trees',
    title: 'Ten Million Etz Chaim: Public Canopies and the 18.1 Percent Emerald Commons',
    author: 'Sylva Green-Daleth',
    publisher: 'High Park Ravine Editions',
    topic: 'Botanical Qabalah & Atu III The Empress',
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    synopsis:
      'Catalogues Toronno’s ten million trees, four million of them held in public trust alongside 18.1 percent parkland matching Hebrew Chai (18, Life), proving the brick grid breathes inside a living Tree of Life tended by Chesed and Venus.',
    dillonComment:
      'Four million trees owned by nobody and shared by everybody. Reading this book actually made my damp sweatshop boots feel lighter.',
    quote: {
      text: 'Nature is the living garment of the unseen, and every leaf repeats the pattern of the whole tree.',
      author: 'Johann Wolfgang von Goethe',
      source: 'Metamorphosis of Plants (paraphrase)'
    },
    aspects: { fluid: 1, silence: 1 }
  },
  {
    id: 'book_ex_tmf_ice_under_hardwood',
    title: 'Glaciers Beneath Hardwood: Arena Alchemy and the 1967 Etobicoke Pizza Conjunction',
    author: 'Dr. Gwendolyn Puck',
    publisher: 'Humber Sports Hermetica',
    topic: 'Elemental Transmutation & Atu XIV Art',
    chickenPrice: 2,
    dollarDisplay: '$25.00',
    synopsis:
      'Reveals the nightly Briah-under-Assiah ritual that hides a frozen hockey rink right below polished basketball planks, alongside the 1967 conjunction when Pizza Pizza opened in Etobicoke and swelled to five hundred ovens while the Maple Leafs waited for another cup.',
    dillonComment:
      'Basketball played on top of hidden arctic ice while five hundred orange pizza ovens outpace hockey glory since 1967. Toronno sports lore is pure Atu X Fortune.',
    quote: {
      text: 'Visitas interiora terrae rectificando invenies occultum lapidem.',
      author: 'Basilius Valentinus',
      source: 'V.I.T.R.I.O.L. Alchemical Motto (Atu XIV Art)'
    },
    aspects: { fluid: 1, fascination: 1 }
  },
  {
    id: 'book_ex_tmf_st_lawrence_1803',
    title: 'Twenty-Two Years of Supper: St. Lawrence Market Since 1803 and Eight Thousand Kitchens',
    author: 'Brother Clement O’Malley',
    publisher: 'St. Lawrence Apophatic Editions',
    topic: 'Material Abundance & the 22 Trumps',
    chickenPrice: 2,
    dollarDisplay: '$26.50',
    synopsis:
      'Celebrates St. Lawrence Market’s continuous Saturday bells since 1803 with over one hundred twenty stalls, paired with Toronno’s eight thousand eateries requiring twenty-two full years to sample one per night, mirroring the twenty-two Major Arcana.',
    dillonComment:
      'Twenty-two years to dine at every vegetarian kitchen in the city, one year per Major Trump. I am currently stuck on year one, mostly lentil soup and sesame bagels.',
    quote: {
      text: 'The earth is the throne of the Ace, and daily bread is no mean sacrament.',
      author: 'Meister Eckhart',
      source: 'German Sermons (on daily attention)'
    },
    aspects: { matter: 2 }
  },
  {
    id: 'book_ex_tmf_milan_bogota_meridian',
    title: 'South of Milan, West of Bogota: Impossible Latitudes and Three Hundred One Days of Aesh',
    author: 'Prof. Lorenzo Meridiano',
    publisher: 'Little Italy Celestial Press',
    topic: 'Astral Cartography & Atu XIX The Sun',
    chickenPrice: 1,
    dollarDisplay: '$24.50',
    synopsis:
      'Explodes casual assumptions about Toronno’s coordinates by showing the city rests further south than Milan and further west than Bogota, ticks an hour ahead of its own western province, swings from minus thirty-one to plus forty-one degrees, and still logs 301 sunny days matching Hebrew Aesh.',
    dillonComment:
      'South of Milan, west of Bogota, and three hundred one days of measurable sun that somehow all occur while I am indoors steaming wizard hems.',
    quote: {
      text: 'Hail unto Thee who art Ra in Thy rising, even unto Thee who art Ra in Thy strength.',
      author: 'Aleister Crowley',
      source: 'Liber Resh vel Helios, Dawn Adoration'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'book_ex_tmf_polyglot_semiosphere',
    title: 'Forty-Six Percent Starlight: Polyglot Streetcars and the Ten Thousand Masks of Caribana',
    author: 'Dr. Mireille Lotman-Koster',
    publisher: 'Kensington Semiotic Collective',
    topic: 'Comparative Linguistics & Atu VIII Adjustment',
    chickenPrice: 2,
    dollarDisplay: '$27.50',
    synopsis:
      'Applies Yuri Lotman’s semiosphere to a city where forty-six percent of residents were born abroad, over thirty percent speak tongues beyond English and French matching Lamed (30), and Caribana summons ten thousand plumed dancers to the lakeshore.',
    dillonComment:
      'Forty-six percent global starlight plus thirty percent polyglot speech makes every streetcar stop feel like an accidental Congress of Alexandria.',
    quote: {
      text: 'Every man and every woman is a star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:3'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'book_ex_tmf_torus_donut_coffee',
    title: 'The Glazed Torus of Ain Soph: Sixty Percent Coffee Monopolies and the Ten-Metre Rodent Law',
    author: 'Vespera of the Canal',
    publisher: 'Lower Don Pulp Press',
    topic: 'Folk Urbanism & 0 = 2',
    chickenPrice: 1,
    dollarDisplay: '$21.50',
    synopsis:
      'Examines Canada’s world-leading donut consumption as devotional torus geometry, traces Tim Hortons from forty shops to three thousand requiring three whole stadiums to seat its staff, and tests the ten-metre proximity rule of corporate coffee and city rats.',
    dillonComment:
      'Vespera actually wrote the appendix on polite Lower Don rodents herself. A honey cruller really does look like the cosmic ring of Atu XXI.',
    quote: {
      text: 'Nothing is a secret key of this law. Sixty-one the Jews call it, and I call it eight, eighty, four hundred and eighteen.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:46'
    },
    aspects: { fluid: 1, matter: 1 }
  },
  {
    id: 'book_ex_tmf_cd_case_condo',
    title: 'Compact Disc Real Estate: One Hundred Sixty Glass Pillars and the Seventh Vault of Bay Street',
    author: 'Magister Marcus Ledger',
    publisher: 'Financial Necropolis Monographs',
    topic: 'Occult Economics & Ten of Disks',
    chickenPrice: 2,
    dollarDisplay: '$31.00',
    synopsis:
      'Audits the lunar glamour of downtown Toronno housing where one hundred dollars once bought a condo floor square the size of a compact disc case, shadowed by one hundred sixty skyscrapers (= Hebrew Etz) and the seventh largest stock exchange on earth.',
    dillonComment:
      'At a hundred dollars per compact disc case of floor space, my entire dream bookstore would cost roughly nine million unfeathered drumsticks.',
    quote: {
      text: 'Measure the square of earth well, lest gilded numbers devour the house they promise to build.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth, Four of Disks Commentary'
    },
    aspects: { matter: 2 }
  },
  {
    id: 'book_ex_tmf_hollywood_double',
    title: 'The Shape-Shifting Metropolis: Film Doubles, Festival Oracles, and Rush Lane Hypersigils',
    author: 'Saffron Bellamy',
    publisher: 'Annex Porch-Light Editions',
    topic: 'Cinematic Illusion & Atu I The Magus',
    chickenPrice: 2,
    dollarDisplay: '$25.50',
    synopsis:
      'Charts how Toronno effortlessly doubles for a quarter of American-set films, how its autumn film festival People’s Choice ballots repeatedly prophesy Best Picture Oscars, and how sanctioned murals in Graffiti Alley operate as an evolving street-level grimoire.',
    dillonComment:
      'A city that pretends to be Chicago before noon, predicts the Oscars in September, and paints living sigils behind Queen West all year.',
    quote: {
      text: 'All art is magic, and all magic is the deliberate projection of a symbol into living perception.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice, Introduction (paraphrase)'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_ex_tmf_sky_clad_hanlan',
    title: 'Sky-Clad Sands and Copper Stills: Hanlan Point, Babe Ruth, and the 1860s Whisky Alembics',
    author: 'Captain Evelyn Marlowe',
    publisher: 'Queens Quay Fog Press',
    topic: 'Lake Aleister Mysteries & Atu XIV Art',
    chickenPrice: 2,
    dollarDisplay: '$28.50',
    synopsis:
      'Pairs Hanlan Point’s sky-clad shoreline and Babe Ruth’s legendary first professional home run into Lake Aleister with the Gooderham and Worts distillery that stood as the world’s largest whisky alembic by the 1860s, linking lake breeze to copper fire.',
    dillonComment:
      'Between a clothing-optional island beach, a left-handed home run into the crimson waves, and Victorian whisky stills, Lake Aleister never has a dull century.',
    quote: {
      text: 'Eat rich foods and drink sweet wines and wines that foam! Also, take your fill and will of love as ye will, when, where and with whom ye will!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:51'
    },
    aspects: { fluid: 1, will: 1 }
  }
];

export const EXTRA_BOOK_PURCHASE_SIGHS: string[] = [
  'More books, still no bookstore of my own... though at this rate my apartment floor is basically an unlicensed annex.',
  'Another rare volume in my tote bag, zero commercial lease in my name—someday these spines will stand on real cedar shelves, I promise.',
  'I walked in just to "look at the table" and walked out carrying a whole Neoplatonic seminar. Still no storefront of my own, yet my heart feels oddly rich.',
  'More books, still no bookstore of my own... if I stack them carefully beside the radiator, they almost form a cozy reading nook.',
  'Look at the typography on this cover—how could I leave it behind? My bookstore savings jar sighs softly, while my curiosity grins ear to ear.',
  'Another treasure rescued from the midnight shelves! One day I’ll be the one wrapping these in brown twine and telling tired strangers to stay as long as they like.',
  'More books, still no bookstore of my own... honestly, I’m just pre-stocking inventory five years ahead of schedule. That’s practically visionary business planning.',
  'My tote strap is groaning like a wooden galleon, and I still haven’t rented a single square foot on Queen West—yet I can’t stop smiling.',
  'Bought another book about silence, Magnetism, and Will while standing in red liquid at 3:33 a.m. Boulema weeps gently; Thelema claps its hands.',
  'More books, still no bookstore of my own... maybe every book I carry home tonight is just a warm brick for the little shop I’ll build someday.',
  'I really meant to save this poultry for rent, and somehow I’m holding a clothbound commentary on Liber 777 instead. Worth every feather.',
  'Every time a shopkeeper hands me a paper bag smelling of cedar and old ink, I think: yes, this is the exact quiet miracle I want to offer Toronno.',
  'More books, still no bookstore of my own... at least my bedside tower of unread essays is starting to resemble a very friendly miniature Citadel.',
  'Coalbucket would say I’m hoarding paper to avoid the Abyss, and he’d be half-right—except this paper has gorgeous woodblock diagrams.',
  'Wait—didn’t Ewk once joke that I’d own ten thousand books before I ever owned a single bookshelf? Whoever Ewk was, they nailed my biography.',
  'More books, still no bookstore of my own... still, there are far worse habits in a nocturnal city than adopting lonely paperbacks.',
  'One more volume tucked safely under my coat against the crimson drizzle. Someday a brass bell over my own door will chime for readers just like me.',
  'My Spadina shoulders ache, my boots squish, and yet clutching a fresh occult paperback makes the walk home feel half as long.',
  'More books, still no bookstore of my own... if I ever open "Dillon’s Quiet Lamp & Arcana," half the opening-day stock is already riding in my backpack.',
  'I love how heavy a good book feels in your hand—like a small, steady anchor against twelve hours of flying velvet lint.',
  'Another brilliant title I couldn’t bear to let a loud occult bro buy for the aesthetic! I’m performing a gentle civic service, really.',
  'More books, still no bookstore of my own... though honestly, wandering Toronno’s bookshops like this feels like an apprenticeship I wouldn’t trade for gold.',
  'Look how cleanly the pages open—not even a cracked spine. I’m going to brew ginger tea, read two chapters, and dream about oak shelving.',
  'More books, still no bookstore of my own... yet every single page brings that warm little yellow-lit shopfront a few footsteps closer.'
];
