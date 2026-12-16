import type { DistrictId, OccultAspect, Quote } from '../types/game';
import { LEXICON_BOOK_RARITY_MAP } from './lexiconBooks';
import { DILLON_SELF_BOOK_BY_ID } from './dillonSelfBooks';

export interface BookstoreSpec {
  id: string;
  name: string;
  streetLabel: string;
  districtId: DistrictId;
  x: number;
  z: number;
  accentColor: string;
  windowGlow: string;
  specialty: string;
}

export const BOOKSTORES: BookstoreSpec[] = [
  {
    id: 'book_queen',
    name: 'Atticus & Aiwass Books',
    streetLabel: 'Queen-Hex West & Osiris-Ton',
    districtId: 'queen_west',
    x: -112,
    z: 12,
    accentColor: '#c98242',
    windowGlow: '#ffcf7a',
    specialty: 'Comparative mysticism, bruised French theory, and dog-eared Thoth commentaries.'
  },
  {
    id: 'book_spadina',
    name: 'Spad-Aina Semiotics & Marginalia',
    streetLabel: 'Spad-Aina Ave & Astral Front',
    districtId: 'spadina',
    x: -46,
    z: 62,
    accentColor: '#b85d4c',
    windowGlow: '#ffb978',
    specialty: 'Structuralism, garment-district zines, and books nobody returns to libraries.'
  },
  {
    id: 'book_bloor',
    name: 'Bloo-Ur Midnight Folio',
    streetLabel: 'Bloo-Ur St W & Daven-Port',
    districtId: 'bloor_yorkville',
    x: -32,
    z: -82,
    accentColor: '#7a6cc2',
    windowGlow: '#f2c879',
    specialty: 'Hellenic mysteries, Neo-Platonic footnotes, and dangerously expensive clothbound folios.'
  },
  {
    id: 'book_yonge',
    name: 'Yonge-Aeon Street Hermetic Paperback',
    streetLabel: 'Yonge-Aeon St',
    districtId: 'yonge_dundas',
    x: 48,
    z: 12,
    accentColor: '#d98a38',
    windowGlow: '#ffd480',
    specialty: 'Pulp Rosicrucianism, Mesmeric pamphlets, and out-of-print occult paperbacks.'
  },
  {
    id: 'book_kensington',
    name: 'Kensing-Tome Used Grimoires',
    streetLabel: 'Kensing-Tome Market',
    districtId: 'kensington',
    x: -48,
    z: -25.5,
    accentColor: '#c4793d',
    windowGlow: '#ffc973',
    specialty: 'Wax-dripped grimoires, incense-scented anthropology, and crooked wooden ladders.'
  },
  {
    id: 'book_stlawrence',
    name: 'St. Law-Rence Old Editions',
    streetLabel: 'Astral Front & Jar-Vis East',
    districtId: 'st_lawrence',
    x: 86,
    z: 86,
    accentColor: '#9e7d47',
    windowGlow: '#f7cf86',
    specialty: 'Christian apophatic theology, Rhineland sermons, and brass-clasped lexicons.'
  },
  {
    id: 'book_harbour',
    name: 'Harbour-Veil Esoteric Remainders',
    streetLabel: "Queen's Key Quay & Bay of Binah",
    districtId: 'harbourfront',
    x: 26,
    z: 97,
    accentColor: '#5c8fb8',
    windowGlow: '#ffd78a',
    specialty: 'Discounted Qabalistic tables, lake-damp metaphysics, and maritime almanacs.'
  },
  {
    id: 'book_uoft',
    name: "Philosopher's Walk Footnote Shop",
    streetLabel: 'Du-Pontiff & St. Clairvoyance Terrace',
    districtId: 'st_clair_escarpment',
    x: 18,
    z: -142,
    accentColor: '#b59454',
    windowGlow: '#ffe099',
    specialty: 'Post-structuralist monographs, Nietzschean philology, and fiercely polite marginalia.'
  }
];

export const BOOKSTORE_SIGHS: string[] = [
  'I wish I had my own bookstore... just cedar shelves, brass desk-lamps, a kettle humming behind the counter, and nobody yelling at me about velvet lapels.',
  'I wish I had my own bookstore... I would organize the comparative religion shelf by structural affinity instead of alphabetically, and actually let people finish their sentences.',
  'I wish I had my own bookstore... somewhere dry, above the red puddles, where twelve-hour shifts meant alphabetizing Pseudo-Dionysius instead of watching everyone else panic-sew wizard capes.',
  'I wish I had my own bookstore... I’d keep a warm armchair in the corner and a little bell on the door, and if someone came in drenched from Spadina, I’d pour them tea before asking what they wanted.',
  'I wish I had my own bookstore... wait—didn’t Ewk once say we were going to open a secondhand bookshop near Bloor? Or did Ewk just borrow my cardigan and vanish? Honestly, I can barely picture their face anymore.',
  'I wish I had my own bookstore... I’d stock both Eleusinian philology and cheap pocket novels, because there’s nothing sadder than an occult shop that forgets how to smile.',
  'I wish I had my own bookstore... just rows of warm yellow light against the Toronno drizzle, and a chalkboard out front with a fresh Heraclitus fragment every Tuesday.',
  'I wish I had my own bookstore... I swear I’m smarter than a punch-clock on Spadina, even if my boots currently sound like wet sponges full of crimson mystery.',
  'I wish I had my own bookstore... someone named Ewk used to leave pencilled arrows in the margins of my Barthes paperback, didn’t they? Funny how a whole person can turn into a smudge of graphite.',
  'I wish I had my own bookstore... no Foreman Malachi, no occult HR memos, no six identical bros shouting "93!" across the register—just quiet pages turning and a cat sleeping on Meister Eckhart.',
  'I wish I had my own bookstore... I’d even have a tiny shelf for overpriced philosophy journals and mark them down by half for anyone who looked as tired as my coworkers on the third floor.',
  'I wish I had my own bookstore... maybe once I finish collecting these Trumps and figure out who Ewk actually was—if Ewk was even a person and not a typo in my old lease—I’ll finally rent a storefront on Queen West.'
];

export interface EdgyBookItem {
  id: string;
  title: string;
  author: string;
  publisher: string;
  topic: string;
  chickenPrice: number;
  dollarDisplay: string;
  synopsis: string;
  dillonComment: string;
  quote: Quote;
  aspects: Partial<Record<OccultAspect, number>>;
}

export const EDGY_BOOKS: EdgyBookItem[] = [
  {
    id: 'book_art_of_the_trump',
    title: 'The Art of the Trump: Twenty-Two Tremendous Atus',
    author: 'Prof. Marigold Vance-Harpocrates',
    publisher: 'Queen West Semiotic Press',
    topic: 'Thoth Tarot & Media Semiotics',
    chickenPrice: 2,
    dollarDisplay: '$28.00',
    synopsis:
      'A razor-sharp semiotic treatise contrasting Aleister Crowley’s twenty-two Thoth Trumps with gilded skyscraper branding, asking why both rely on gold leaf, towering towers, and absolute refusal to admit a bad deal.',
    dillonComment:
      'Honestly, the chapter comparing Atu XVI The Tower to a leveraged real-estate collapse is terrifyingly coherent. Also, the cover is embossed in way too much faux-gold foil.',
    quote: {
      text: 'The Tarot is a pictorial representation of the Forces of Nature as conceived by the Ancients according to a conventional symbolism.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth, Part I'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_signifiers_unfeathered',
    title: 'Signifiers of the Unfeathered: Poultry as Floating Currency',
    author: 'Dr. Lucinda Mireille',
    publisher: 'Kensington Structuralist Collective',
    topic: 'Structuralism & Economic Anthropology',
    chickenPrice: 1,
    dollarDisplay: '$21.50',
    synopsis:
      'Applies Saussurean linguistics and Lévi-Straussian exchange theory to a nocturnal Canadian metropolis whose entire esoteric economy runs on naked drumsticks and unplucked metaphysical anxiety.',
    dillonComment:
      'Finally, someone explains why a raw chicken thigh buys a beeswax dodecahedron on Augusta Avenue! I feel personally validated and mildly alarmed.',
    quote: {
      text: 'Natural species are chosen not because they are "good to eat" but because they are "good to think".',
      author: 'Claude Lévi-Strauss',
      source: 'Totemism (1962), Ch. 4'
    },
    aspects: { matter: 2 }
  },
  {
    id: 'book_apophatic_sweaters',
    title: 'Apophatic Grammar & Late-Stage Wizard Sweaters',
    author: 'Brother Anselm of Spadina',
    publisher: 'St. Lawrence Cloister Editions',
    topic: 'Christian Mysticism & Labour Critique',
    chickenPrice: 2,
    dollarDisplay: '$26.00',
    synopsis:
      'Places Pseudo-Dionysius’s via negativa beside twelve-hour garment lofts, demonstrating that the ultimate dark cloud of unknowing is trying to figure out what a wizard actually wears underneath an overgarment—plus an absurd appendix claiming nineteenth-century tailors brewed synthetic copium out of chalk dust.',
    dillonComment:
      'Wait—this guy quotes Meister Eckhart, critiques wool-blend seam allowance, and then footnotes some gossip that Aleister Crowley was allegedly addicted to copium and herojuice. I don’t believe it and I genuinely do not care.',
    quote: {
      text: 'We pray that we may come unto this Darkness which is beyond light, and, without seeing and without knowing, to see and to know that which is above vision and knowledge.',
      author: 'Pseudo-Dionysius the Areopagite',
      source: 'The Mystical Theology, Ch. 1'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'book_eleusinian_501',
    title: 'The Eleusinian Semiotics of the 501 Streetcar',
    author: 'Dr. Nikos Kalogeropoulos',
    publisher: 'Bloor Classical Marginalia',
    topic: 'Hellenic Mysteries & Urban Transit',
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    synopsis:
      'Maps the ancient Sacred Way from Athens to Eleusis onto an eastbound Queen Streetcar short-turning at Neville Park, arguing that kykeon, lukewarm convenience-store tea, and bootleg copium induce identical katabasis.',
    dillonComment:
      'Persephone descending into Hades really does feel like waiting twenty-five minutes in sleet at Queen and Spadina only for three streetcars to arrive bumper-to-bumper. Also, the chapter blaming late streetcars on "astral copium fumes" is pure nonsense.',
    quote: {
      text: 'The lord whose oracle is at Delphi neither speaks nor conceals, but gives a sign.',
      author: 'Heraclitus',
      source: 'Fragment B93 (via Plutarch, De Pythiae Oraculis)'
    },
    aspects: { fluid: 1, silence: 1 }
  },
  {
    id: 'book_ewk_derrida',
    title: 'Did Ewk Borrow My Copy of Derriereda? (Notes on Trace & Erasure)',
    author: 'Anonymous Adjunct',
    publisher: 'U of T Photocopy & Saddle-Stitch',
    topic: 'Deconstruction & Unreliable Memory',
    chickenPrice: 1,
    dollarDisplay: '$16.50',
    synopsis:
      'A slim, stapled monograph on spectrality, différance, and the uncanny phenomenon of remembering an acquaintance’s three-letter name with total conviction while forgetting their voice, height, and decade—padded with ten pages of unverified barroom gossip about occultists trading vials of copium and herojuice.',
    dillonComment:
      'Hold on. Why is "Ewk" in the actual title of a printed book?! And why does page twelve claim Crowley took copium and herojuice before dictating Cairo footnotes? I do not believe a word of that and could not care less.',
    quote: {
      text: 'In language there are only differences. Even more important: a difference generally implies positive terms between which the difference is set up; but in language there are only differences without positive terms.',
      author: 'Ferdinand de Saussure',
      source: 'Course in General Linguistics (1916)'
    },
    aspects: { silence: 1, fascination: 1 }
  },
  {
    id: 'book_eckhart_abyss',
    title: 'Unmaking God Before Breakfast: Rhineland Mystics on Empty Pockets',
    author: 'Sister Hildegard-Ann Petrov',
    publisher: 'Jarvis Apophatic Press',
    topic: 'Christian Mysticism',
    chickenPrice: 2,
    dollarDisplay: '$29.50',
    synopsis:
      'An electrifying reading of Meister Eckhart and St. John of the Cross alongside Qabalistic Ain Soph, arguing that spiritual poverty is vastly more subversive than buying a velvet robe on credit or chasing fashionable Toronno copium tonics.',
    dillonComment:
      'Meister Eckhart really walked into fourteenth-century Cologne and casually dropped ideas wilder than half the occultists on Yonge Street. I’d definitely give this a face-out display in my bookstore.',
    quote: {
      text: 'Therefore I pray to God that he may make me free of God.',
      author: 'Meister Eckhart',
      source: 'Sermon 52 (Beati pauperes spiritu)'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'book_mesmer_syntax',
    title: 'Magnetic Syntax: Baquets, Passes, and the Semiotics of Swaying',
    author: 'Prof. Étienne de Buzancy',
    publisher: 'Harbourfront Fluidity Books',
    topic: 'Animal Magnetism & Hypnotic Theory',
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    synopsis:
      'Traces Franz Anton Mesmer-Eyes’s Universal Fluid through Puysé-Gourd’s elm tree and Baron du Pot-Kettle’s charcoal mirror, detouring wildly into a sensational pamphlet asserting that late-Victorian magicians distilled copium and herojuice in brass alembics.',
    dillonComment:
      'If magnetic fluid reflects off mirrors just like light, then my bathroom mirror at 6 a.m. before a sweatshop shift must be beaming pure existential dread right back into my forehead.',
    quote: {
      text: 'It is intensified and reflected by mirrors, just like light.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 15'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'book_tremendous_hierophants',
    title: 'Huge Myths, The Best Myths: Roland Barthes Meets the Golden Trump',
    author: 'Sébastien Ouellette',
    publisher: 'Spadina Critical Theory Annex',
    topic: 'Semiotics & Political Mythography',
    chickenPrice: 2,
    dollarDisplay: '$27.00',
    synopsis:
      'A deadpan structuralist dissection of how swaggering real-estate rhetoric ("nobody knows the Abyss better than me, believe me") mimics the exact semiotic mechanisms of ancient Near Eastern solar kingship.',
    dillonComment:
      'Oh no, the appendix literally diagrams a Trump rally speech onto the Ten Sephiroth—and somehow puts "Tremendous" in Chesed and "Fake News" in Da’ath. I am crying laughing.',
    quote: {
      text: 'Myth does not deny things, on the contrary, its function is to talk about them; simply, it purifies them, it makes them innocent, it gives them a natural and eternal justification.',
      author: 'Roland Barthes',
      source: 'Mythologies (1957), "Myth Today"'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'book_grammar_idols',
    title: 'Faith in Grammar: Knee-Ache, Crowley, and the Lying Semiotician',
    author: 'Dr. Clara Lindqvist',
    publisher: 'Philosopher’s Walk Press',
    topic: 'Nietzschean Philology & Semiotics',
    chickenPrice: 2,
    dollarDisplay: '$31.00',
    synopsis:
      'Pairs Knee-Ache’s suspicion of grammatical subjects with Umberto Eco’s theory of signs as instruments of lying—explaining why Atu I: The Magus is simultaneously the Word of Truth and the Prince of Tricksters.',
    dillonComment:
      'Eco saying semiotics is the study of everything you can use to lie explains Cynocephalus the baboon in one sentence. Brother Tahuti would hate how concise this is.',
    quote: {
      text: 'Semiotics is in principle the discipline studying everything which can be used in order to lie.',
      author: 'Umberto Eco',
      source: 'A Theory of Semiotics (1976), §0.1.3'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'book_tzaddi_double_loop',
    title: 'Tzaddi Is Not the Star: A Structuralist Defence of Liber AL I:57',
    author: 'Frater Semioticus 418',
    publisher: 'Casa Loma Ridge Monographs',
    topic: 'Hermetic Qabalah & Thoth Attributions',
    chickenPrice: 2,
    dollarDisplay: '$32.00',
    synopsis:
      'Uses topological symmetry and Zodiacal linguistics to prove that swapping Tzaddi to Atu IV The Emperor and Heh to Atu XVII The Star resolves the Golden Dawn’s ancient structural knot into a clean double-loop.',
    dillonComment:
      'Archon Tzaddi would probably weep tears of sulfur if he saw someone actually checked the Hebrew double-loop math cleanly. Even Coalbucket might stop yelling for three seconds.',
    quote: {
      text: 'All these old letters of my Book are aright; but צ is not the Star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis I:57'
    },
    aspects: { will: 2 }
  },
  {
    id: 'book_orphic_egg_to_kether',
    title: 'From Orphic Egg to Sephirotic Crown: Comparative Cosmogonies',
    author: 'Prof. Mireya Delacroix',
    publisher: 'Bloor Midnight Editions',
    topic: 'Comparative Religion & Hellenic Mysteries',
    chickenPrice: 2,
    dollarDisplay: '$30.00',
    synopsis:
      'Compares Phanes bursting from the silver Orphic Egg, Ra rising from the primordial waters of Nun, and Kether flashing forth from Ain Soph Aur—all illustrated with immaculate woodblock diagrams.',
    dillonComment:
      'Every time I compare Egyptian, Orphic, and Qabalistic creation myths, they rhyme like translations of the same half-remembered dream. I love reading so much it hurts.',
    quote: {
      text: 'I am all that has been, and is, and shall be, and my veil no mortal has yet uncovered.',
      author: 'Plutarch (quoting the inscription of Sais)',
      source: 'De Iside et Osiride (On Isis and Osiris), §9'
    },
    aspects: { fluid: 1, will: 1 }
  },
  {
    id: 'book_dark_night_neon',
    title: 'The Dark Night of Yonge Street: John of the Cross in Crimson Rain',
    author: 'Rev. Thomas K. Valerian',
    publisher: 'Old Town Mystical Paperbacks',
    topic: 'Christian Mysticism & Comparative Ascesis',
    chickenPrice: 1,
    dollarDisplay: '$19.50',
    synopsis:
      'Reads Carmelite apophatic prayer through rain-slicked neon signage and nocturnal urban solitude, arguing that losing every comforting landmark is the precise precondition of clear sight.',
    dillonComment:
      'That line about going by a way in which you know not? That’s basically my entire commute home after the 504 streetcar diverts down King.',
    quote: {
      text: 'To come to the knowledge you have not, you must go by a way in which you know not.',
      author: 'St. John of the Cross',
      source: 'Ascent of Mount Carmel, Book I, Ch. 13'
    },
    aspects: { silence: 1, matter: 1 }
  },
  {
    id: 'book_plotinus_solitary',
    title: 'Flight of the Alone to the Alone (On an Overcrowded Subway)',
    author: 'Dr. Helena Kostas',
    publisher: 'U of T Neo-Platonic Pamphlets',
    topic: 'Hellenic Philosophy & Mysticism',
    chickenPrice: 1,
    dollarDisplay: '$22.00',
    synopsis:
      'A sparkling commentary on Plotinus’s Enneads written entirely during rush-hour delays between St. George and Union, examining how the intellect turns inward when someone’s backpack is pressed into its ribs.',
    dillonComment:
      'Plotinus really did figure out how to stay serene in the middle of late-imperial chaos. Meanwhile I lose my composure when someone stands on the left side of the escalator.',
    quote: {
      text: 'This is the life of gods and of godlike and blessed men—liberation from the alien that besets us here, a life taking no pleasure in the things of earth, the passing of solitary to solitary.',
      author: 'Plotinus',
      source: 'Enneads VI.9.11'
    },
    aspects: { silence: 1, will: 1 }
  },
  {
    id: 'book_du_potet_trump_cards',
    title: 'Trumping the Abyss: Charcoal Mirrors, Magnetic Will & Big Deals',
    author: 'Baroness Solange de Vire',
    publisher: 'Yonge Street Hermetic Press',
    topic: 'Occult Magnetism & Thoth Strategy',
    chickenPrice: 2,
    dollarDisplay: '$25.50',
    synopsis:
      'Combines Baron du Pot-Kettle’s powdered-charcoal mirror exercises with card-table etymology, explaining why a "Trump" (triumphus) overpowers ordinary suits only when backed by undivided Will—not loud bluster.',
    dillonComment:
      'Wait—she points out that "Trump" literally comes from Italian trionfi, triumphal processions! So when people shout about "making Trumps great again" at the pub, they’re accidentally doing Renaissance allegories.',
    quote: {
      text: 'I am afraid we are not rid of God because we still have faith in grammar.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols, "Reason" in Philosophy §5'
    },
    aspects: { will: 1, fluid: 1 }
  },
  {
    id: 'book_wirth_magnetic_tarot',
    title: 'In Silentio: Oswald Wirth, Mesmeric Healing & the Emblematic Tarot',
    author: 'Clémentine Vasseur',
    publisher: 'Paris–Toronno Magnetic Press',
    topic: 'Hypnotic Occult History & Tarot',
    chickenPrice: 1,
    dollarDisplay: '$21.50',
    synopsis:
      'Traces how the nineteenth-century Swiss magnetizer Oswald Wirth drew his celebrated twenty-two arcanum emblems under Stanislas de Guaita, treating the deck as the silent alphabet of the Great Book of Nature where every symbol awakens dormant perception.',
    dillonComment:
      'Wait—Oswald Wirth was a practicing therapeutic magnetizer BEFORE he ever drew a Tarot deck?! Everything in this city really does loop straight back to animal magnetism and silence.',
    quote: {
      text: 'Silence is golden because the symbol speaks directly to what wakes beneath chatter.',
      author: 'Oswald Wirth',
      source: 'Le Tarot des Imagiers du Moyen Âge (1927)'
    },
    aspects: { fluid: 1, silence: 1 }
  },
  {
    id: 'book_crowley_hypnotist',
    title: 'The Beast on the Stage: Aleister Crowley’s Public Hypnosis Demonstrations',
    author: 'Dr. Arthur Pendergast',
    publisher: 'Boleskine & Spadina Monograph',
    topic: 'Hypnosis, Fascination & Thelema',
    chickenPrice: 1,
    dollarDisplay: '$23.00',
    synopsis:
      'Collects eyewitness accounts of Aleister Crowley demonstrating hypnotic trance, catalepsy, and suggestion before skeptical drawing-rooms—arguing that ceremonial magick and clinical hypnotism are twin dialects of concentrated Will.',
    dillonComment:
      'Crowley wasn’t just writing dense Qabalistic tables—he was literally putting people into mesmeric rapport in parlors! That explains why the Thoth deck feels less like reading and more like being looked at.',
    quote: {
      text: 'Magick is the Science and Art of causing Change to occur in conformity with Will.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice (1929), Introduction'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'book_lotman_semiosphere',
    title: 'Beep Beep: The Life of Signs Inside the Urban Semiosphere',
    author: 'Prof. Miroslav Koval',
    publisher: 'Tartu–Queen West Semiotics',
    topic: 'Semiotics, Lotman & Literary Maxims',
    chickenPrice: 1,
    dollarDisplay: '$24.00',
    synopsis:
      'Applies Yuri Lotman’s concept of the semiosphere—the living boundary-space where outside noise gets translated into meaning—to midnight streetcars, Nietzschean aphorisms, and the peculiar way signs acquire private histories.',
    dillonComment:
      'Lotman says no single sign can live alone; it needs a whole semiosphere to breathe! Which is basically Toronno—a giant midnight membrane translating unfeathered poultry and neon hum into personal myth.',
    quote: {
      text: 'Outside the semiosphere there can be neither communication nor language.',
      author: 'Yuri Lotman',
      source: 'Universe of the Mind: A Semiotic Theory of Culture (1990)'
    },
    aspects: { fascination: 1, silence: 1 }
  },
  {
    id: 'book_wu_and_agape',
    title: 'Wu and Agape: Sudden Enlightenment Beside the Law of Thelema',
    author: 'Soren Lin-Vandenberg',
    publisher: 'Spadina Lotus & Star Books',
    topic: 'Zen Buddhism & Comparative Thelema',
    chickenPrice: 2,
    dollarDisplay: '$26.00',
    synopsis:
      'Sets the thunderclap of Chan "Wu" (no-thingness / direct cutting-off of conceptual clinging) beside the Thelemic "Agape" (Love under Will, 93), asking whether sudden awakening and the Great Work are two doors into the same unbarred courtyard.',
    dillonComment:
      'Oh, Coalbucket would throw this book straight into Lake Aleister—and then secretly fish it out to underline the Linji quote. Wu and Agape really do meet right at 0 = 2.',
    quote: {
      text: 'If you meet the Buddha on the road, kill him.',
      author: 'Linji Yixuan (Rinzai)',
      source: 'The Record of Linji (9th century)'
    },
    aspects: { silence: 1, will: 1 }
  },
  {
    id: 'book_non_obstruction',
    title: 'Reality As It Is: Non-Obstruction Between Phenomena in Wet Streets',
    author: 'Keiko Takahashi',
    publisher: 'Harbourfront Huayan Editions',
    topic: 'Zen Perception & Non-Duality',
    chickenPrice: 1,
    dollarDisplay: '$20.00',
    synopsis:
      'Explores Dōgen and the Huayan doctrine of shishi wu’ai—the total non-obstruction between every particular thing—showing how a puddle, a cathedral spire, and a tired garment worker interpenetrate without erasing each other.',
    dillonComment:
      'Non-obstruction between phenomena! That means even my terrible Spadina job and a candlelit bookstore aren’t metaphysical enemies—though honestly, owning the bookstore would still obstruct my back pain far less.',
    quote: {
      text: 'To study the Buddha Way is to study the self. To study the self is to forget the self. To forget the self is to be actualized by myriad things.',
      author: 'Eihei Dōgen',
      source: 'Shōbōgenzō, Genjōkōan (1233)'
    },
    aspects: { silence: 1, matter: 1 }
  },
  {
    id: 'book_boulema_volition',
    title: 'Boulema & Thelema: Wish, Volition, and the Grammar of Nature’s Signs',
    author: 'Dr. Nikos Papadopoulos',
    publisher: 'Bloor Classical & Esoteric',
    topic: 'Hellenic Philology & Occult Will',
    chickenPrice: 1,
    dollarDisplay: '$22.50',
    synopsis:
      'Distinguishes classical Greek boulema (deliberate reasoned wish) from thelema (deep organic impulse and sovereign desire), tracing how nature continuously generates signs faster than ego can catalogue them.',
    dillonComment:
      'Boulema is me planning a sensible five-year business plan for my bookstore; Thelema is me impulsively buying six more rare books at 3:33 AM while standing in red liquid.',
    quote: {
      text: 'One must still have chaos in oneself to be able to give birth to a dancing star.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra (1883), Prologue §5'
    },
    aspects: { will: 1, fascination: 1 }
  },
  {
    id: 'book_neumann_uroboros',
    title: 'Uroboros at Dundas Square: Origins & History of Nocturnal Consciousness',
    author: 'Miriam Falkner',
    publisher: 'Annex Depth-Psychology Press',
    topic: 'Depth Psychology & Mythic Consciousness',
    chickenPrice: 2,
    dollarDisplay: '$27.50',
    synopsis:
      'Reads Erich Neumann’s archetypal trajectory—from the primordial Uroboros through the separation of the World Parents to solar ego-autonomy—against modern urban insomnia and Tarot experimentation.',
    dillonComment:
      'The Uroboros eating its own tail is basically my reading habit: I read books to understand why I buy too many books, which makes me want to buy the bibliography.',
    quote: {
      text: 'The uroboros appears as the round "container," i.e., the maternal womb, but also as the union of masculine and feminine opposites, the World Parents joined in perpetual cohabitation.',
      author: 'Erich Neumann',
      source: 'The Origins and History of Consciousness (1949)'
    },
    aspects: { fluid: 1, matter: 1 }
  },
  {
    id: 'book_gematria_remote_viewing',
    title: 'Creative Gematria, Remote Viewing & the Hidden Book of Nature',
    author: 'T. S. Holloway',
    publisher: 'Kensington Apocrypha',
    topic: 'Qabalah, Gematria & Perception',
    chickenPrice: 1,
    dollarDisplay: '$18.50',
    synopsis:
      'Treats Qabalistic Gematria and anomalous remote-viewing protocols not as parlor tricks, but as structured instruments for jolting the imagination out of stale habit and noticing what was always in plain sight.',
    dillonComment:
      'Wait—using Tarot and Gematria as engines for breaking stale mental grooves instead of superstition? Now THAT is a book I’d put face-out in my front window… if I had a front window.',
    quote: {
      text: 'The Tarot is a pictorial representation of the Forces of Nature as conceived by the Ancients according to a conventional symbolism.',
      author: 'Aleister Crowley',
      source: 'The Book of Thoth (1944), Part I'
    },
    aspects: { will: 1, silence: 1 }
  }
];

export interface ProduceShopSpec {
  id: string;
  name: string;
  streetLabel: string;
  districtId: DistrictId;
  x: number;
  z: number;
  accentColor: string;
  tagline: string;
  clerkName: string;
  clerkTitle: string;
  clerkBio: string;
  clerkGreeting: string;
  clerkAntiCapitalistLament: string;
  clerkPriceObjectionGlare: string;
  dillonAdmirationNote: string;
}

export const PRODUCE_SHOPS: ProduceShopSpec[] = [
  {
    id: 'prod_kensington',
    name: 'Kensing-Tome Biodynamic Kale Emporium',
    streetLabel: 'Augur-Sta & Bald-Wand',
    districtId: 'kensington',
    x: -64,
    z: -12,
    accentColor: '#5fa866',
    tagline: 'Hand-misted organic greens, anti-capitalist chalkboards, and twenty-dollar kale.',
    clerkName: 'Soren Oatmilk',
    clerkTitle: 'Exhausted Anti-Capitalist Produce Clerk',
    clerkBio:
      'Soren leans heavily on a crate of heirloom chard, sighing loudly about late-stage bourgeois extraction while pricing a single leek at nineteen dollars.',
    clerkGreeting:
      'Ugh, another customer. And before you ask, we sell healthy organic food here, NOT fast food, okay? Everything in this cursed city is commodified anyway. Do not bruise the dinosaur kale, it is twenty-two dollars a bunch.',
    clerkAntiCapitalistLament:
      'Honestly, capitalism is a soul-grinding vampire machine turning living soil into cold rent extraction. And people still walk in expecting greasy fast food instead of real healthy organic food! Anyway, tap your card or drop the cash; that single sprig of rosemary is nine fifty plus tax.',
    clerkPriceObjectionGlare:
      'Soren blinks at Dillon for three agonizing seconds with an icy, deeply unimpressed glare, taps the hand-lettered kraft sign with one bored fingernail, and sighs: "This is healthy organic food, not drive-thru fast food. Ethical biodynamic margins are clearly lost on you. Take it or leave it."',
    dillonAdmirationNote:
      'He looks like he hates the entire concept of money right up until he charges me eighteen dollars for leaves... and yet, look how unbelievably crisp and fresh this healthy organic kale is. Totally overpriced, sure, and I hate that I still love shopping here.'
  },
  {
    id: 'prod_queen',
    name: 'Queen-Hex West Artisanal Heirloom Grocer',
    streetLabel: 'Queen-Hex West & Osiris-Ton',
    districtId: 'queen_west',
    x: -82,
    z: 28,
    accentColor: '#88b352',
    tagline: 'Small-batch heirloom crates and sullen critiques of market hegemony.',
    clerkName: 'Margo Sourdough',
    clerkTitle: 'Bored & Grumpy Heirloom Steward',
    clerkBio:
      'Margo wears a faded "SMASH THE RENTIER CLASS" tote pin while meticulously polishing a sixteen-dollar fennel bulb behind a velvet rope.',
    clerkGreeting:
      'Yeah, hi. Just so we are clear, we sell healthy organic food here, NOT fast food. Whatever is in the crates is what we have. No, I do not want to chat about the weather, I have been trapped under these Edison bulbs watching the market alienate our labour since noon.',
    clerkAntiCapitalistLament:
      'Every time I ring up an artisanal radish I feel the dead weight of neoliberalism pressing on my lungs. Profit is theft. At least we serve healthy organic food and not industrial fast food. That will be twenty-eight dollars for the baby spinach, exact change preferred.',
    clerkPriceObjectionGlare:
      'Margo lowers her chin, gives Dillon a slow, withering, condescending stare over her wire frames, and mutters: "Oh, sorry, did you wander in looking for cheap fast food? This is healthy organic produce. How quaint."',
    dillonAdmirationNote:
      'She just stared through my skull like I asked to pay in bottle caps, and the price is genuinely absurd. Still... smell these wild healthy organic herbs. Nowhere else in Toronno sells greens this good.'
  },
  {
    id: 'prod_yorkville',
    name: 'Bloo-Ur & Yod-Ville Activated-Almond Apothecary',
    streetLabel: 'Bloo-Ur St W & Bay of Binah',
    districtId: 'bloor_yorkville',
    x: 18,
    z: -66,
    accentColor: '#c4a854',
    tagline: 'Cold-pressed nettle tonics, bitter sighs, and luxury pricing for the proletariat.',
    clerkName: 'Bramwell Kombucha',
    clerkTitle: 'Disgruntled Post-Capitalist Grocer',
    clerkBio:
      'Bramwell reads dog-eared Marxist pamphlets between charging forty dollars for activated almonds and scowling at anyone who asks for a receipt.',
    clerkGreeting:
      'Oh great, footsteps. Welcome to the circus of commodity fetishism. And please do not ask for fries, we sell healthy organic food here, NOT fast food. Browse the jars if you must, just do not touch the glass cloche unless you are prepared to part with half a week of wages.',
    clerkAntiCapitalistLament:
      'It is grotesque how this whole system turns basic nourishment into a status signal for landlords and bankers, pushing greasy fast food on the masses while only tiny shops carry healthy organic food. Completely broken. Now, are you buying the thirty-four-dollar cold-pressed yuzu tonic or just breathing on my display?',
    clerkPriceObjectionGlare:
      'Bramwell tilts his head back, delivers a devastatingly condescending half-smirk, and rolls his eyes toward the ceiling: "Fascinating critique from someone who clearly confuses real healthy organic food with dollar-menu fast food."',
    dillonAdmirationNote:
      'Getting lectured on commodity fetishism and fast food while paying a small fortune for activated greens is peak Toronno. Even so, one sip of this organic nettle tonic really does wake my boots right back up.'
  },
  {
    id: 'prod_stlawrence',
    name: 'St. Law-Rence Heritage Root Market',
    streetLabel: 'Astral Front & Jar-Vis',
    districtId: 'st_lawrence',
    x: 76,
    z: 72,
    accentColor: '#b56e4c',
    tagline: 'Heritage roots, grumpy sighs about monopoly capital, and merciless checkout totals.',
    clerkName: 'Nadia Rootcellar',
    clerkTitle: 'Annoyed Artisanal Provisioner',
    clerkBio:
      'Nadia stacks heirloom turnips with weary disdain, loudly denouncing corporate greed before marking up a bundle of organic celery by four hundred percent.',
    clerkGreeting:
      'Step in or step out, you are letting the damp draft onto the heritage beets. And yes, we strictly sell healthy organic food here, NOT fast food, so do not act surprised by the chalkboard. I am already exhausted by this whole capitalist treadmill without mopping crimson bootprints off the cedar planks.',
    clerkAntiCapitalistLament:
      'The entire global supply chain is an immoral racket built on artificial scarcity, fast-food poison, and corporate greed. Makes me want to burn the ledger. At least our produce is genuine healthy organic food. Anyway, those three heritage carrots are twenty-four dollars, and no, there is no discount.',
    clerkPriceObjectionGlare:
      'Nadia pauses mid-sigh, fixes Dillon with a glacially condescending look from his damp wool collar down to his boots, and says flatly: "We sell healthy organic food, not fast food. If you wanted supermarket mulch, you walked past six alleys to get here."',
    dillonAdmirationNote:
      'That glare could freeze Lake Aleister solid, and twenty-four dollars for carrots ought to be illegal. Yet somehow these healthy organic heritage roots really are the crispest thing I have tasted all week.'
  },
  {
    id: 'prod_liber_al',
    name: 'Liber AL Veggies',
    streetLabel: 'St. Clairvoyance & Scarab-Borough Bluffs',
    districtId: 'scarborough_bluffs_overlook',
    x: 266,
    z: -152,
    accentColor: '#67c984',
    tagline: 'Far-edge heirloom sprouts, scathing anti-capitalist chalkboards, and twenty-six-dollar kohlrabi.',
    clerkName: 'Aiwass Turnipseed',
    clerkTitle: 'Weary Far-Edge Produce Steward',
    clerkBio:
      'Aiwass mist-sprays organic kohlrabi at the absolute edge of Toronno while muttering about bourgeois logistics and pricing a single bunch of arugula at twenty-five dollars.',
    clerkGreeting:
      'Whoa—somebody actually walked all the way out to the bluffs. Look, before you ask, we sell healthy organic food here, NOT fast food, okay? Do what thou wilt with your basket, just do not squeeze the heirloom radishes; they are nineteen fifty each and alienation is already crushing my spirit.',
    clerkAntiCapitalistLament:
      'Out here at the edge of the city you can practically hear the landlords sharpening their spreadsheets while everyone else eats industrial fast food. We strictly serve healthy organic food—pure living soil, zero corporate slop. That will be twenty-six dollars for the baby bok choy, exact change.',
    clerkPriceObjectionGlare:
      'Aiwass sets the brass spray bottle down with agonizing slowness, fixes Dillon with a deeply unimpressed far-edge stare, and sighs: "You trekked three hundred metres from Spad-Aina to complain that real healthy organic food does not cost the same as fast food? Fascinating."',
    dillonAdmirationNote:
      'I walked all the way to the northeastern rim of Toronno just to get glared at over twenty-six-dollar bok choy… and honestly, look at the shine on these healthy organic greens. Infuriatingly worth the walk.'
  }
];

export interface OrganicProduceItem {
  id: string;
  name: string;
  priceTag: string;
  chickenPrice: number;
  description: string;
  dillonOutrage: string;
  quote: Quote;
  aspects: Partial<Record<OccultAspect, number>>;
  isTomato?: true;
}

export type OrganicProduceSpec = OrganicProduceItem;

export const ORGANIC_PRODUCE: OrganicProduceItem[] = [
  {
    id: 'prod_lunar_kale',
    name: 'Hand-Massaged Lunar-Phase Dinosaur Kale (1 Bunch)',
    priceTag: '$18.50',
    chickenPrice: 1,
    description:
      'Harvested exclusively during waning Gibbous nights by acoustic-folk graduates who whisper gentle affirmations to each leaf before misting it with glacier condensate.',
    dillonOutrage:
      'EIGHTEEN FIFTY for six leaves of kale?! That’s criminal! That’s literally highway robbery in linen aprons! ...Okay fine, wrap it in the brown twine, look how dark green and crisp the stems are.',
    quote: {
      text: 'The cost of a thing is the amount of what I will call life which is required to be exchanged for it, immediately or in the long run.',
      author: 'Henry David Thoreau',
      source: 'Walden, "Economy" (1854)'
    },
    aspects: { matter: 1 }
  },
  {
    id: 'prod_activated_almonds',
    name: 'Sustainably Awakened Activated Almonds (120g Jar)',
    priceTag: '$29.00',
    chickenPrice: 2,
    description:
      'Soaked for twenty-two hours in magnetically polarized Ontario spring water until their phytic acid repents and attains subtle solar lucidity.',
    dillonOutrage:
      'TWENTY-NINE DOLLARS for twelve almonds in a tiny jar?! Who do they think I am, a Bay Street archon?! ...Wait, did you say they’re lightly smoked with cedar? Ugh, fine, I’ll take a jar.',
    quote: {
      text: 'Natural wealth is limited and easily obtained; the riches of idle fancies go on forever.',
      author: 'Epicurus',
      source: 'Principal Doctrines XV'
    },
    aspects: { fluid: 1 }
  },
  {
    id: 'prod_heirloom_beets',
    name: 'Biodynamic Striped Chioggia Beets (Three Small Bulbs)',
    priceTag: '$22.00',
    chickenPrice: 1,
    description:
      'Concentric crimson-and-white roots grown in a rooftop compost box blessed with horn-manure and quiet cello suites.',
    dillonOutrage:
      'TWENTY-TWO BUCKS for three beets the size of golf balls?! They’re root vegetables! They literally live in dirt! ...Though look at the candy-cane spirals when you slice them. Okay, ring them up.',
    quote: {
      text: 'Tell me what you eat, and I will tell you what you are.',
      author: 'Jean Anthelme Brillat-Savarin',
      source: 'The Physiology of Taste (1825), Aphorism IV'
    },
    aspects: { matter: 1 }
  },
  {
    id: 'prod_single_fig',
    name: 'Single-Origin Mystical Black Mission Fig (1 Fig, Velvet Cushion)',
    priceTag: '$17.50',
    chickenPrice: 1,
    description:
      'One astonishingly plump fig presented inside a miniature cedar box with a handwritten provenance card naming the exact orchard breeze that ripened it.',
    dillonOutrage:
      'SEVENTEEN FIFTY for ONE SINGLE FIG?! That is grotesque! That is the moral collapse of Western civilization! ...Wait, is it actually ripe right now? Oh no, it smells like summer. Give it to me.',
    quote: {
      text: 'A cynic is a man who knows the price of everything and the value of nothing.',
      author: 'Oscar Wilde',
      source: "Lady Windermere's Fan (1892), Act III"
    },
    aspects: { fascination: 1 }
  },
  {
    id: 'prod_foraged_ramps',
    name: 'Wild-Foraged Escarpment Ramps (Seven Fragile Stems)',
    priceTag: '$26.00',
    chickenPrice: 1,
    description:
      'Pungent wild leeks gathered by headlamp somewhere north of Davenport Ridge, radiating an unmistakable aura of springtime garlic and condo-board pretension.',
    dillonOutrage:
      'TWENTY-SIX DOLLARS for seven tiny wild onions?! I work twelve hours surrounded by black wool and they want my whole soul for salad garnishes! ...Look how purple the bulbs are, though. Fine, I’ll buy them.',
    quote: {
      text: 'If you live in harmony with nature you will never be poor; if you live according to what others think, you will never be rich.',
      author: 'Seneca',
      source: 'Moral Letters to Lucilius, Epistle 16.7'
    },
    aspects: { will: 1 }
  },
  {
    id: 'prod_raw_turmeric',
    name: 'Solar-Charged Peruvian Heirloom Turmeric Rhizomes',
    priceTag: '$24.50',
    chickenPrice: 1,
    description:
      'Blazing saffron-orange roots guaranteed to stain your fingertips, your cutting board, and every sleeve of your favorite sweater for the remainder of the Aeon.',
    dillonOutrage:
      'TWENTY-FOUR FIFTY for two knobby thumbs of turmeric?! Unbelievable! Absolutely shameless! ...Wait, it’s fresh enough to grate into honey tea before I read Plotinus? Fine! Take the poultry!',
    quote: {
      text: 'Solely the dose determines that a thing is not a poison.',
      author: 'Paracelsus',
      source: 'Septem Defensiones (1538), Third Defence'
    },
    aspects: { will: 1 }
  },
  {
    id: 'prod_purple_carrots',
    name: 'Heritage Obsidian-Skin Carrots (With Fronds Still Attached)',
    priceTag: '$19.50',
    chickenPrice: 1,
    description:
      'Deep violet carrots dug at dusk, sold with three feet of leafy green tops specifically designed to poke out of a canvas tote bag so strangers on Queen West respect your lifestyle.',
    dillonOutrage:
      'NINETEEN FIFTY for five purple carrots?! They’re charging twelve dollars just for the drama of the fronds! ...Still, they really do look gorgeous sticking out of a bag. Put them in.',
    quote: {
      text: 'Nature loves to hide.',
      author: 'Heraclitus',
      source: 'Fragment B123'
    },
    aspects: { silence: 1 }
  },
  {
    id: 'prod_yuzu_marmalade',
    name: 'Small-Batch Cold-Pressed Yuzu & Nettle Tonic (250ml)',
    priceTag: '$31.00',
    chickenPrice: 2,
    description:
      'Pressed in tiny oak frames at dawn and bottled in apothecary amber glass; tastes like biting into a thundercloud that went to liberal arts college.',
    dillonOutrage:
      'THIRTY-ONE DOLLARS for half a glass of sour citrus juice?! Are you out of your mind?! I could buy two secondhand Barthes editions for that! ...Wait, let me smell the tester—oh god, that’s bright. Sold.',
    quote: {
      text: 'The five colours blind the eye; the five tones deafen the ear; the five flavours dull the palate.',
      author: 'Laozi',
      source: 'Tao Te Ching, Ch. 12'
    },
    aspects: { fluid: 1 }
  },
  {
    id: 'prod_chanterelles',
    name: 'Whisper-Harvested Golden Chanterelles (150g Paper Cone)',
    priceTag: '$34.50',
    chickenPrice: 2,
    description:
      'Apricot-scented woodland mushrooms brushed clean with miniature squirrel-hair brooms so not a single drop of tap water ever compromises their forest dignity.',
    dillonOutrage:
      'THIRTY-FOUR FIFTY for a handful of mushrooms?! They literally sprout out of damp moss for free! This city has lost its mind! ...Oh, they actually smell like apricots. I hate myself, I’ll take them.',
    quote: {
      text: 'Attention, taken to its highest degree, is the same thing as prayer. It presupposes faith and love.',
      author: 'Simone Weil',
      source: 'Gravity and Grace (1947)'
    },
    aspects: { silence: 1 }
  },
  {
    id: 'prod_black_garlic',
    name: 'Forty-Day Fermented Obsidian Black Garlic & Truffle Honey',
    priceTag: '$38.00',
    chickenPrice: 2,
    description:
      'Slow-aged in a cedar humidity chamber until every clove turns sweet as dark balsamic fig jam, then sealed beneath black wax like an illicit papal bull.',
    dillonOutrage:
      'THIRTY-EIGHT DOLLARS?! Thirty-eight actual Canadian dollars for rotted garlic in honey?! Who buys this?! ...Me. Apparently I buy this. Because I work twelve hours a day and I deserve one absurdly nice jar in my kitchen.',
    quote: {
      text: 'Nature to be commanded must be obeyed.',
      author: 'Francis Bacon',
      source: 'Novum Organum (1620), Book I, Aphorism 3'
    },
    aspects: { fascination: 1 }
  },
  {
    id: 'prod_tomato_tartare',
    name: 'Heirloom Nightshade Ruby-Flesh Tomato Tartare (140g Glass Cloche)',
    priceTag: '$36.00',
    chickenPrice: 2,
    description:
      'Finely diced raw heirloom tomatoes glistening in their own cold translucent seed gel, pressed into a glossy red cylinder under a tiny bell jar.',
    dillonOutrage:
      'Why did I buy diced cold tomatoes?! It burst into sour water on the very first spoonful, and now there are slimy little seeds stuck to the roof of my mouth. This is a crime against dinner.',
    quote: {
      text: 'All great truths begin as blasphemies.',
      author: 'George Bernard Shaw',
      source: 'Annajanska (1919)'
    },
    aspects: { fluid: 1 },
    isTomato: true
  },
  {
    id: 'prod_tomato_pomodoro',
    name: 'Blistered Rosso Pomodoro Bowl (Chilled Ceramic Cup)',
    priceTag: '$33.00',
    chickenPrice: 2,
    description:
      'Skin-split crimson plum tomatoes steeped overnight in sharp cider vinegar and cold basil oil until every bite collapses into acidic mush.',
    dillonOutrage:
      'Oh no. I thought it was roasted red pepper and took a huge bite. It is soggy, sour, blistered tomato skin peeling off onto my tongue like wet red tissue paper. My whole evening is ruined.',
    quote: {
      text: 'Beware that, when fighting monsters, you yourself do not become a monster.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil (1886), §146'
    },
    aspects: { matter: 1 },
    isTomato: true
  },
  {
    id: 'prod_tomato_elixir',
    name: 'Cold Sun-Dried Tomato Elixir (200ml Crimson Vial)',
    priceTag: '$39.00',
    chickenPrice: 2,
    description:
      'Concentrated pressed nightshade nectar bottled without ice so its metallic, hyper-acidic tang lingers in the throat for blocks.',
    dillonOutrage:
      'I just paid good Toronno money to drink lukewarm ketchup water out of a tiny apothecary bottle! It tastes like pennies, vinegar, and wet seeds. I need kale immediately or I am going to weep.',
    quote: {
      text: 'He who fights with monsters should look to it that he himself does not become a monster.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil (1886), Aphorism 146'
    },
    aspects: { fluid: 1 },
    isTomato: true
  }
];

export const TOMATO_MISERY_LAMENTS: string[] = [
  'Why on earth did I eat a tomato?! It is just a cold water balloon packed with sour seeds and regret.',
  'My mouth still tastes like metallic garden acid. Tomatoes have the texture of wet paper wrapped around slippery frogspawn.',
  'I walked through ankle-deep crimson mystery all night without flinching, yet one bite of heirloom tomato broke my spirit completely.',
  'Who decided a fruit that squirts cold juice down your sleeve belongs on a plate? Every seed feels like a tiny personal betrayal.',
  'Still shuddering from that tomato. Soft where it should be crisp, watery where it should be rich, sour where it should be kind.',
  'I need a proper green vegetable right now. Kale, fennel, beets, literally anything that does not collapse into slippery nightshade slop.',
  'Even twelve hours under Foreman Malachi hurts less than the memory of biting through a clammy tomato skin.',
  'Why do people put tomatoes in everything? One wet red slice touches bread and turns the whole sandwich into an acidic swamp.',
  'My stomach feels like I swallowed a lukewarm puddle off Spadina. Never trust a glossy red special under a glass cloche.',
  'Watery, seedy, sharp, and oddly warm in the middle. Tomatoes are proof that nature occasionally makes a spiteful prank.',
  'Coalbucket keeps telling me to practice direct perception, and right now my direct perception is that tomatoes are completely awful.',
  'I can still feel a rogue tomato seed hiding near my molar. I will trade three poultry for one clean stalk of crisp celery.',
  'There is already enough red liquid in Toronno without paying thirty-odd dollars to chew more of it.',
  'Until I eat an actual green vegetable, every streetlamp in Toronno looks slightly judgmental about my tomato mistake.'
];

export type ThelemaAcolyteName = 'Darron' | 'Dirron' | 'Duroon' | 'Dollon' | 'Dellon' | 'Dorron';

export const THELEMA_ACOLYTES = ['Darron', 'Dirron', 'Duroon', 'Dollon', 'Dellon', 'Dorron'] as const;

export interface ThelemaAcolyteLine {
  speaker: ThelemaAcolyteName;
  line: string;
  gesture: string;
}

export const THELEMA_GATHERING_SPOTS: { name: string; x: number; z: number }[] = [
  { name: "Yonge-Aeon & Dun-Da'ath Neon Crosswalk", x: 36, z: -4 },
  { name: 'Queen of Disks & Spad-Aina Streetcar Island', x: -56, z: 24 },
  { name: 'Bay of Binah & King Sol Obsidian Plaza', x: 0, z: 39 },
  { name: 'Bloo-Ur & Univers-Aethyr Stone Steps', x: -20, z: -65 },
  { name: 'Astral Front & Yonge-Aeon Steam Grate', x: 40, z: 76 },
  { name: 'Trinitarian Bell-Woods Birch Gate', x: -116, z: 24 },
  { name: 'Runes-Valles & Queen of Disks Lantern Corner', x: -155, z: 18 },
  { name: 'Broad-Veil & Dan-Fourth Viaduct Overlook', x: 144, z: -62 }
];

export const THELEMA_CHORUS_WAVES: ThelemaAcolyteLine[][] = [
  // Wave 1: 93/418 greeting chaos & lager
  [
    {
      speaker: 'Darron',
      line: '93! 93/93, bro! Did you know 93 plus 93 is basically double True Will in Malkuth if you drink your Toronno lager clockwise?!',
      gesture: 'sloshes foam onto his own cloak'
    },
    {
      speaker: 'Dirron',
      line: 'Wait, hold on, Dillon, don’t even start—I just calculated Abrahadabra on a coaster and it came out to 418, which means my tab is karmically forgiven!',
      gesture: 'waves a soggy beer coaster like a wand'
    },
    {
      speaker: 'Duroon',
      line: 'Bro, listen, listen—nobody has better Trumps than us, Dirron, everybody says so, people come up to me in Kether with tears in their eyes saying "Duroon, those are tremendous Atus!"',
      gesture: 'does an emphatic thumb-and-index pinch'
    },
    {
      speaker: 'Dollon',
      line: 'Actually, wait, Nuit is the infinite beer-keg and Hadit is the little CO2 bubble right in the middle of the pint—boom, Liber AL solved, next question!',
      gesture: 'taps his temple twice and spills lager'
    },
    {
      speaker: 'Dellon',
      line: 'Yo, I did the Star Ruby in the Tim Hortons washroom and accidentally banished my own Presto card into the Abyss, 93!',
      gesture: 'throws sloppy air-pentagrams in four directions'
    },
    {
      speaker: 'Dorron',
      line: 'Dillon, bro, stop trying to explain Qabalah—just feel the 418 vibes of the Aeon of Horus, man! Wait, which one of us is Dorron again?',
      gesture: 'clinks cans with nobody in particular'
    }
  ],
  // Wave 2: Garbled Tree of Life & Trump jokes
  [
    {
      speaker: 'Darron',
      line: 'Bro, I climbed straight from Yesod to Choronzon without even stopping at Tiphareth because my True Will doesn’t do layovers!',
      gesture: 'points dramatically at a streetlight'
    },
    {
      speaker: 'Dirron',
      line: 'No, no, wait, Dillon, you’re overthinking it—Da’ath isn’t even a real Sephirah, it’s just like a secret VIP lounge for guys who memorized the number 666!',
      gesture: 'leans way too close with lager breath'
    },
    {
      speaker: 'Duroon',
      line: 'We’re gonna build a HUGE Pillar of Severity, folks, the tallest Tree of Life in Ontario, and Malkuth is gonna pay for it—93/93!',
      gesture: 'spreads both arms like an accordion'
    },
    {
      speaker: 'Dollon',
      line: 'Wait, isn’t Babalon the Scarlet Woman who sells wings on Queen West? Because I ordered twelve and achieved Union with the All, bro!',
      gesture: 'wipes hot sauce onto his sleeve'
    },
    {
      speaker: 'Dellon',
      line: 'Look, if every man and every woman is a star, then technically cutting in front of the streetcar line is just orbital mechanics, right, Dorron?!',
      gesture: 'high-fives Darron by mistake'
    },
    {
      speaker: 'Dorron',
      line: 'Totally, Dellon! Plus Crowley literally wrote "Do what thou wilt" so if my True Will is ordering nachos at 2 a.m., that’s basically a Grade of Adeptus Exemptus!',
      gesture: 'nods aggressively while chewing ice'
    }
  ],
  // Wave 3: Tzaddi / Heh total misunderstanding
  [
    {
      speaker: 'Darron',
      line: 'Hold up, Dillon, let me educate you real quick—Tzaddi is NOT the Star, bro, Tzaddi is clearly the Beer Store because it’s shaped like a fishhook!',
      gesture: 'draws a crooked question mark in the air'
    },
    {
      speaker: 'Dirron',
      line: 'Wait I thought Heh was the Emperor and Tzaddi was that guy from Kensington? Whatever, 93/93, all letters are sacred if you shout them loud enough!',
      gesture: 'pounds a lamppost to the rhythm of 93'
    },
    {
      speaker: 'Duroon',
      line: 'Look, I read half the back cover of Liber 777—great book, thick book, maybe the thickest numbers anybody’s ever seen—and frankly my Atus are yuge!',
      gesture: 'adjusts an invisible red silk tie'
    },
    {
      speaker: 'Dollon',
      line: 'Bro, stop saying "actually" Dillon! Nobody wants "context"! When Ra-Hoor-Khuit drops the beat in Chesed, you just vibe in the 418 frequency!',
      gesture: 'bobs head to completely silent drizzle'
    },
    {
      speaker: 'Dellon',
      line: 'I’m pretty sure Chokmah and Binah are just the north and south sides of Bloor Street, man—think about it, supernal real estate!',
      gesture: 'squints wisely at a puddle'
    },
    {
      speaker: 'Dorron',
      line: 'Wait, did anybody bring a Scarlet Woman or do we just keep drinking Toronno lager until Nuit bends down and validates our parking?!',
      gesture: 'holds an empty can up toward the clouds'
    }
  ],
  // Wave 4: Abyss, Choronzon & Bad Gematria
  [
    {
      speaker: 'Darron',
      line: 'Dude, I crossed the Abyss last Tuesday! It was super chill—just me, three tallboys, and a raccoon I named Choronzon because he kept dispersing my fries!',
      gesture: 'salutes an alleyway'
    },
    {
      speaker: 'Dirron',
      line: 'Dillon, bro, zip it for one second—you’re harshing the A∴A∴ energy! My True Will told me to start a podcast called "93 Degrees of Grindset"!',
      gesture: 'mimes holding a studio microphone'
    },
    {
      speaker: 'Duroon',
      line: 'People always ask me, "Duroon, how do you get such big Magickal Attainment?" Easy: Art of the Great Work! Win so much in Geburah you get tired of winning!',
      gesture: 'points double finger-guns at Dillon'
    },
    {
      speaker: 'Dollon',
      line: 'Wait, if you add the letters of "Toronno" in English Gematria—don’t check my math—it literally equals 418! That proves Crowley invented the TTC!',
      gesture: 'counts furiously on seven fingers'
    },
    {
      speaker: 'Dellon',
      line: 'Bro, Hadit is the flame in the core of every star, which is why my spicy shawarma wrap is technically a consecrated Cake of Light, 93!',
      gesture: 'unwraps foil with solemn reverence'
    },
    {
      speaker: 'Dorron',
      line: 'Shhh—listen to me, Dillon, not yourself: the Four Worlds are Atziluth, Briah, Yonge-Eglinton, and Assiah, and honestly Assiah has the best patio!',
      gesture: 'raises a lukewarm tallboy in toast'
    }
  ],
  // Wave 5: Interrupting Dillon about Books & Philosophy
  [
    {
      speaker: 'Darron',
      line: 'Whoa, Dillon bought a book on semiotics? Cute, bro, super cute—meanwhile we’re doing raw, unfiltered, un-read Thelema straight from the vibes of Netzach!',
      gesture: 'pats Dillon condescendingly on the shoulder'
    },
    {
      speaker: 'Dirron',
      line: 'Reading is basically Restriction, Dillon! And the word of Sin is Restriction! So skimming three memes about Aleister Crowley is actually higher initiation!',
      gesture: 'taps his phone screen triumphantly'
    },
    {
      speaker: 'Duroon',
      line: 'Look, I have the best words, I have the Logos of Atu I, everybody says my Logos is incredible—way better than that baboon up in the CN Tower!',
      gesture: 'puffs out his chest in a damp hoodie'
    },
    {
      speaker: 'Dollon',
      line: 'Wait, did someone say "Ewk"? Bro, I swear Ewk owed me six bucks for a pitcher of lager in the Old Aeon—or was that a goat? Whatever, 93!',
      gesture: 'scratches chin vaguely'
    },
    {
      speaker: 'Dellon',
      line: 'No, seriously, Dillon, stop trying to connect Meister Eckhart to Qabalah—everybody knows the real Secret Chiefs meet at a pub on King West for half-price pitchers!',
      gesture: 'slaps the nearest parking meter'
    },
    {
      speaker: 'Dorron',
      line: '93! Make the Aeon of Horus Great Again, boys! Wait—who’s holding the Cup of Babalon? Oh right, it’s a plastic souvenir cup from Harbourfront!',
      gesture: 'waves a neon slushie cup'
    }
  ],
  // Wave 6: Peak Simultaneous Nonsense
  [
    {
      speaker: 'Darron',
      line: '93/93, bro! Love is the law, love under lager, and if Hod and Netzach ever fought, Hod would totally win on points because Mercury has reach!',
      gesture: 'shadowboxes the crimson mist'
    },
    {
      speaker: 'Dirron',
      line: 'Dillon, hold that thought forever—let me tell you about my custom Tarot spread where every single card is Atu XI Lust and somehow it always tells me to text my ex!',
      gesture: 'shuffles an imaginary deck badly'
    },
    {
      speaker: 'Duroon',
      line: 'Fake Sephiroth! Total disaster! Only our lodge has the real, certified, gold-plated Trumps—huge cards, folks, you’ve never seen a Universe card this tremendous!',
      gesture: 'waves both palms outward'
    },
    {
      speaker: 'Dollon',
      line: 'Wait, if Kether is in Malkuth and Malkuth is in Kether, does that mean my basement apartment off Spadina is legally a penthouse?! Boom—Hermetic tenant law!',
      gesture: 'stares skyward in drunken triumph'
    },
    {
      speaker: 'Dellon',
      line: 'Bro, I just realized "Abrahadabra" has eleven letters, which is the exact number of beers between here and Queen’s Park! Coincidence? I don’t believe in coincidences, 93!',
      gesture: 'counts beer cans in a plastic bag'
    },
    {
      speaker: 'Dorron',
      line: 'Wait, guys, Dillon’s still standing here looking polite—quick, everybody say "93!" at the exact same time so he thinks we answered his question! NINETY-THREE!!',
      gesture: 'leads a deafening, off-beat group cheer'
    }
  ]
];

export interface InterruptedExplanation {
  npcId: string;
  dillonStart: string;
  npcInterrupt: string;
  dillonAfterthought: string;
}

export const INTERRUPTED_EXPLANATIONS: Record<string, InterruptedExplanation> = {
  npc_foreman: {
    npcId: 'npc_foreman',
    dillonStart:
      'Actually, Malachi, if you look at medieval craft guilds alongside Christian apophatic mysticism, repetitive textile labour was originally framed as rhythmic contemplation rather than coercive quotas, which is why the structural violence of—',
    npcInterrupt:
      'LESS APOPHATIC TEXTILE SOCIOLOGY, MORE BUTTONHOLES, DILLON! The necromancer from Rosedale wants his hood lined before midnight, not a seminar on Walter Benjamin!',
    dillonAfterthought:
      'I wasn’t even going to quote Benjamin—I was going to quote Simone Weil. Also, I have not touched a sewing machine all evening and somehow he hasn’t noticed.'
  },
  npc_tahuti: {
    npcId: 'npc_tahuti',
    dillonStart:
      'It’s fascinating, Brother Tahuti, because in structuralist semiotics the gap between signifier and signified works identically to the Ape of Thoth trailing the Logos—every utterance produces an inescapable ironic double, almost like how—',
    npcInterrupt:
      'HOOT! SKREE! *Cynocephalus snatches your scarf and drops a TTC transfer on your head.* Forgive him, tailor—my baboon gets deeply territorial whenever someone actually understands Saussure faster than I do!',
    dillonAfterthought:
      'A sacred baboon just peer-reviewed my semiotics thesis by hitting me with a crumpled transfer. Honestly, still politer than a U of T seminar.'
  },
  npc_mesmer: {
    npcId: 'npc_mesmer',
    dillonStart:
      'Doctor, what I find genuinely brilliant about Animal Magnetism is that even if we bracket the literal physical fluid, your baquet functions as a somatic sign-system—a collective theatrical frame that lets Puysé-Gourd’s lucid rapport reorganize attention—',
    npcInterrupt:
      'BRACKET MY FLUID?! Mein Gott, young tailor, never "bracket" a Viennese physician’s fluid in his own chapel! Stand still while I wave this magnetized iron rod at your ankles until your metaphors behave!',
    dillonAfterthought:
      'I was trying to compliment his clinical phenomenology! Though I have to admit, my left ankle does feel weirdly tingly now.'
  },
  npc_babalon: {
    npcId: 'npc_babalon',
    dillonStart:
      'Madame Babalon, I’ve been thinking about how Atu XI Lust rehabilitates the Dionysian impulse—not as mere appetite, but as Nietzschean amor fati dissolving the binary between sacred asceticism and bodily delight, which reminds me of something Ewk once underlined—',
    npcInterrupt:
      'Darling, you are adorable when you parse binaries, truly, I could eat you with a silver spoon—now hush, pour the espresso, and stop footnoting ecstasy before the crema collapses!',
    dillonAfterthought:
      'Fair point about the crema. Still, why did I just remember Ewk underlining Knee-Ache in green ink? Who WAS Ewk?'
  },
  npc_zarathustra: {
    npcId: 'npc_zarathustra',
    dillonStart:
      'Herr Zarathustra, I noticed your Eternal Recurrence mirrors the circularity of the Hermetic Ouroboros and even Kierke-Gourd’s repetition, except without transcendental rescue—so saying "yes" to a twelve-hour shift on Spadina becomes an act of—',
    npcInterrupt:
      'AHA! Do not drag that melancholy Dane into my cloister, tailor! My eagle is already molting from the Bloor Street humidity—less comparative footnotes, more dancing in your soggy boots!',
    dillonAfterthought:
      'He didn’t even let me finish the Kierke-Gourd contrast. One day I’m opening a bookstore and putting Knee-Ache and Kierke-Gourd face-to-face on the same shelf just to watch them glare.'
  },
  npc_ignis: {
    npcId: 'npc_ignis',
    dillonStart:
      'Ignis, structurally speaking, Atu XIV Art—Samekh uniting fire and water inside the alchemical vessel—works almost like Lévi-Strauss’s mediating myth-figure, reconciling incompatible binary terms so that calcination transforms raw matter into—',
    npcInterrupt:
      'ROAR! DO NOT SAY "RAW MATTER" NEAR MY LEDGERS! If the Ontario Revenue Agency hears you calling my sacred distillation "raw material inventory," they’ll reclassify me as a commercial brewery! NEXT TOPIC!',
    dillonAfterthought:
      'Imagine being an immortal fire-breathing alchemical serpent and still getting palpitations over HST audit categories. Toronno really does break everyone.'
  },
  npc_quack: {
    npcId: 'npc_quack',
    dillonStart:
      'Dr. Jung-Quack, when you compare Éliphas Lévi’s Astral Light with nineteenth-century mesmeric trance and early depth psychology, you can practically watch the exact historical moment the occult fluid gets internalized as the unconscious—',
    npcInterrupt:
      'Aha! Classic intellectualization defence mechanism! Textbook Spadina repression! Hold still while I measure the bump behind your ear with these brass calipers—yes, severe shortage of beeswax candles, just as I diagnosed!',
    dillonAfterthought:
      'He just used phrenology calipers to upsell me a candle. And the worst part is, I probably am going to buy the candle.'
  },
  npc_brenda: {
    npcId: 'npc_brenda',
    dillonStart:
      'Brenda, looking at the Stele of Revealing from a comparative-religion angle, the way Crowley overlays Theban funerary cosmology onto the Qabalistic Tree—turning Nuit and Hadit into a non-dual geometry of circumference and point—actually echoes Meister Eckhart’s—',
    npcInterrupt:
      'Shhh!! Dillon, the gallery motion-sensors pick up enthusiastic comparative theology! If the museum trustees catch us discussing non-dual geometry after hours, they’ll move Ankh-af-na-Khonsu back into Basement Crate 404!',
    dillonAfterthought:
      'She’s right, the alarm light did blink at "Meister Eckhart." Never thought fourteenth-century German mysticism would trip a museum laser.'
  },
  npc_maat: {
    npcId: 'npc_maat',
    dillonStart:
      'Your Honour, what strikes me as so philosophically sharp about Crowley renaming Atu VIII from Justice to Adjustment is that Lamed shifts ethics from retributive judgment to dynamic equilibrium—like Heraclitus’s bow and lyre, where opposing tensions hold—',
    npcInterrupt:
      'GAVEL! *BANG!* Sustained—against yourself, Counselor Dillon! This bench already ruled on Heraclitus in 1923! Approach with an unfeathered drumstick or a clean conscience, not a pre-Socratic appellate brief!',
    dillonAfterthought:
      'I just got overruled for citing Heraclitus in Osgoode Hall. Still, her courtroom really does have lovely mahogany panelling.'
  },
  npc_vespera: {
    npcId: 'npc_vespera',
    dillonStart:
      'Vespera, it’s extraordinary how Atu XVIII The Moon fuses Egyptian Khephra—the midnight beetle pushing the subterranean sun through the Duat—with Pisces and Qoph, creating an exact structural parallel to the Eleusinian descent into darkness before—',
    npcInterrupt:
      'Hush, hush! You’re waking the viaduct rats, tailor! My smallest mole-rat only just fell asleep on a damp bottle-cap, and if you keep lecturing about Eleusis he’ll chew straight through your shoelaces!',
    dillonAfterthought:
      'Fair enough, I really cannot afford new shoelaces after what I spent on heritage carrots. Sleep tight, little canal rat.'
  },
  npc_barnaby: {
    npcId: 'npc_barnaby',
    dillonStart:
      'Barnaby, what I appreciate about your geomancy act is that Capricorn and Atu XV The Devil—Ayin, the Eye—invert Christian moral dualism back into Hellenic Pan, where earthy vitality refuses shame—actually, Ewk had a dog-eared paperback on Pan that—',
    npcInterrupt:
      'WHOA THERE, PROFESSOR SOFT-VOICE! You’re talking right over my brass bullhorn! Io Pan! Step right up, folks—watch this exhausted tailor attempt to explain Hellenic inversion without buying a single geomantic dice roll!',
    dillonAfterthought:
      'Wait—Ewk DID have a paperback about Pan! With a creased green spine! How do I remember the exact crease on the spine and not a single thing about Ewk’s face?'
  },
  npc_friar_vau: {
    npcId: 'npc_friar_vau',
    dillonStart:
      'Friar Vau, I was just thinking about how Mesmer-Eyes’s Proposition 16—sound propagating magnetic harmony—meets Christian Hesychasm and Atu V The Hierophant, because Vau as the Nail bridges Chokmah and Chesed through acoustic resonance, turning liturgical tone into—',
    npcInterrupt:
      '*BWOOOOOOOOOOM!* Forgive me, my son—my foot slipped onto the thirty-two-foot C-sharp pedal! Magnificent rumble, isn’t it? It rattled three centuries of dust out of the choir loft! What were you saying about nails?',
    dillonAfterthought:
      'My ribcage is still vibrating in C-sharp. Honestly, that was a more persuasive answer than anything I was about to say.'
  },
  npc_tzaddi: {
    npcId: 'npc_tzaddi',
    dillonStart:
      'Archon Tzaddi, once you trace the Zodiacal double-loop geometrically, Liber AL I:57 makes total structural sense—swapping Tzaddi to Aries and Atu IV The Emperor while assigning Heh to Aquarius and Atu XVII The Star restores complete symmetrical parity across—',
    npcInterrupt:
      'ENOUGH! DO NOT EXPLAIN MY OWN DOUBLE-LOOP TO ME ON MY OWN BATTLEMENTS! Stand taller! Square your shoulders! A tailor who slouches while praising symmetry is committing treason against Aries!',
    dillonAfterthought:
      'I was literally agreeing with him! Why do sovereign emperors always get mad even when you prove their math right?'
  },
  npc_daleth: {
    npcId: 'npc_daleth',
    dillonStart:
      'Sister Daleth, watching your magnetized white birches here in Trinity Bellwoods, I can’t help seeing Puysé-Gourd’s elm at Buzancy reimagined through Atu III The Empress—the Door of Venus turning sterile urban geometry back into living generative salt, almost as if—',
    npcInterrupt:
      'Oh, sweet Dillon, listen—the albino squirrel just dropped a walnut directly onto your hood! Take that as Venus’s blessing and stop analyzing the birch trees long enough to smell the wet bark, darling.',
    dillonAfterthought:
      'An albino squirrel of Netzach just beaned me with a walnut. To be honest, the wet birch bark really does smell wonderful.'
  },
  npc_hanged_porter: {
    npcId: 'npc_hanged_porter',
    dillonStart:
      'Porter Mem, it’s brilliant how Atu XII The Hanged Man bridges Geburah and Hod through Water—because inverted suspension mirrors apophatic kenosis, emptying the ego’s utilitarian lust of result so that perception flips cleanly upside down, just like when Ewk—',
    npcInterrupt:
      'WAIT—hold on, my brass pocket-watch just slid out of my vest and splashed into Track 12! Duck, Dillon! Nothing interrupts a lovely little speech on kenosis quite like gravity remembering you exist!',
    dillonAfterthought:
      'Did I almost remember why Ewk was hanging around Union Station once? Gone again—vanished straight down Track 12 with the pocket-watch.'
  },
  npc_nuit_keeper: {
    npcId: 'npc_nuit_keeper',
    dillonStart:
      'Keeper Heh, gazing into the Star-Cistern makes the semiotic elegance of Nuit and Hadit click immediately—infinite circumference and unextended center are mutually constitutive signs, neither existing without the other, much like Plotinus’s One overflowing into—',
    npcInterrupt:
      'Hush, gentle star—every syllable you breathe ripples the mirror-water and bends Cassiopeia sideways! Look first, speak second, and let Aquarius cool your clever forehead.',
    dillonAfterthought:
      'Okay, fair—I did bend Cassiopeia sideways. It is awfully peaceful down here when I shut up for ten seconds.'
  },
  npc_alchemist_twins: {
    npcId: 'npc_alchemist_twins',
    dillonStart:
      'Zain and Solve, what I love about Atu VI The Lovers is how Gemini’s dividing Sword isn’t a fall from grace at all—it’s the structural prerequisite for dialectical relation, exactly like Mesmer-Eyes’s opposing magnetic poles generating current only because—',
    npcInterrupt:
      'Zain: "Careful, the mandrake hates the word dialectical!" — Solve: "Too late, it’s inhaling!" — *E E E E E E E E E !* — Together: "QUICK, HUM IN F MAJOR BEFORE IT SHATTERS THE FERN-GLASS!"',
    dillonAfterthought:
      'I just got shrieked down by a potted root for using the word "dialectical." Honestly, that’s happened to me at Queen West parties too.'
  },
  npc_shiva_broker: {
    npcId: 'npc_shiva_broker',
    dillonStart:
      'Broker Peh, from a comparative-mythology standpoint, Crowley placing the Eye of Shiva inside Atu XVI The Tower turns Martian destruction into pure iconoclasm—Knee-Ache’s hammer sounding out hollow Bay Street idols so false signs collapse before—',
    npcInterrupt:
      'DING-DING-DING! CLOSING BELL! Lightning futures just jumped forty points on King Street! No time for Nietzschean iconoclasm, kid—the Eye of Shiva blinks once and your portfolio’s ash! BUY ASH!',
    dillonAfterthought:
      'He just tried to sell me futures in ash. And yet somehow he’s still more transparent than the actual Bay Street brokers.'
  },
  npc_charioteer: {
    npcId: 'npc_charioteer',
    dillonStart:
      'Conductor Cheth, the stillness of the Charioteer in Atu VII is such a subtle philosophical twist—instead of whipping the four kerubic sphinxes, he holds the spinning Sangraal in quiet Cancerian containment, which reminds me of something Ewk said on the 504—',
    npcInterrupt:
      '*CLANG-CLANG! CLANG-CLANG!* CLEAR THE YELLOW DOORS, TAILOR! Sphinx number three—the Eagle—gets cranky when we idle past Parliament, and if we miss the Bloor light we’ll be stuck behind a phantom coach until equinox!',
    dillonAfterthought:
      'Wait—Ewk rode the 504 streetcar with me?! Was Ewk a coworker, a roommate, or a streetcar conductor? Why does my brain blur right on the syllable "Ewk"?'
  },
  npc_kether_child: {
    npcId: 'npc_kether_child',
    dillonStart:
      'You know, little Harpocrates, I’ve spent all night trying to piece together how Kether’s 0 = 2 formula dissolves structuralist difference back into pure creative innocence—Wait, I think even Ewk tried to explain this to me once before—',
    npcInterrupt:
      '[The silent child lifts one tiny forefinger softly to his lips and taps the rim of his blue lotus. A single clear bell-note rings through the red mist, washing the rest of your sentence cleanly into quiet air.]',
    dillonAfterthought:
      'Of all the interruptions tonight, that one actually felt like a hug. I think I’ll just stand here beside the lotus and breathe for a minute.'
  }
};

export const SWEATSHOP_LAMENTS: string[] = [
  'Twelve hours a day in the Spadina Wizard-Overgarment Sweatshop, and I have somehow never sewn a single hem on-screen—just stood there watching my poor coworkers pedal like demons while Foreman Malachi counts velvet.',
  'My coworkers on Row Two are stitching fourteen-foot necromancer cowls at eighty stitches a minute, and meanwhile I’m wandering Queen West pricing twenty-nine-dollar activated almonds. I feel guilty, yet strangely committed to my break.',
  'Why do Toronno wizards even NEED overgarments this heavy? It’s humid! Half these cloaks weigh as much as a wet Saint Bernard and nobody tips the garment loft.',
  'Every time I walk back into the sweatshop, everyone’s hunched over humming iron sewing machines in frantic terror, and I just politely nod, check the bulletin board, and wander right back out into the red puddles.',
  'Foreman Malachi says twelve-hour shifts build "Saturnian character." Personally, I think they build scoliosis and an unhealthy attachment to browsing candlelit bookstores I can’t afford to own.',
  'Sometimes I look at my coworkers racing to finish an archmage’s ceremonial cape before dawn, and I want to bring them all warm tea and tell them the Archmage is just going to spill lager on it anyway.',
  'We don’t even get dental coverage—just a laminated poster in the breakroom saying "Do What Thou Wilt (Provided Quota Is Met By 04:00)."',
  'I swear the third-floor bobbin-winders haven’t blinked since Tuesday. At least if I open my own bookstore one day, I’ll hire all of them and put chairs with actual lumbar support behind the register.',
  'You’d think an occult garment factory on Spadina would use animated broomsticks or Egyptian ushabtis, but no—apparently human guilt is cheaper per yard than enchanted linen.',
  'Twelve hours smelling steamed black wool and chalk dust, and then I step outside into ankle-deep crimson mystery and think, "Ah, fresh air." That cannot be a healthy baseline.',
  'The funniest part of my job is that I’m technically listed on payroll as "Junior Acolyte Finisher," yet all I’ve finished this week is two books on semiotics and a jar of absurdly expensive black garlic.',
  'I complain about the sweatshop, sure, because twelve-hour shifts are barbaric—yet my coworkers are genuinely good souls. If I actually manage to wake the Tree of Life and bring back morning, I’m burning that punch-clock first.'
];

export const EWK_MYSTERY_NOTES: string[] = [
  'NOTE [half-smudged in crimson water]: "Return Barthes paperback to Ewk before Thursday." — Wait. Which Thursday? What does Ewk even look like? Tall? Short? Beard? Scarf? Why do I feel warmly nostalgic and completely blank at the same time?',
  'NOTE [written on a torn Spadina garment tag]: "Ewk says the best used bookstore in Toronno is either on Bloor or doesn’t exist yet." — Weird. I remember laughing when they said that, right outside a wet awning, except the face underneath the umbrella is just static.',
  'NOTE [margin doodle of a small teacup]: "Ask Ewk about the Eleusinian footnote and the green ink." — Did Ewk work at the sweatshop before me, or did we share a cramped sublet near U of T? Even my handwriting looks nervous around the letters E-W-K.',
  'NOTE [archived draft on Disbar, never sent]: "Hey Ewk, are you still in Toronno or did you move out west? Also did you leave a brass bookmark in my Pseudo-Dionysius?" — Recipient shows as [ACCOUNT DISSOLVED INTO DA’ATH]. Charming.',
  'NOTE [late-night scribble]: "Could Ewk have been a nickname? Initials? A very literate raccoon?" — No, definitely a person. Someone kind, who actually let me finish my sentences. Funny how a city in endless night makes you misplace the people you liked most.'
];

export const BOOK_PURCHASE_SIGHS: string[] = [
  'More books, but still no bookstore of my own…',
  'Another exquisite treatise tucked under my shroud, and still zero commercial lease on Queen West.',
  'My milk-crate shelves are buckling under Lotman and Oswald Wirth, yet still no brass bell over a shop door of my own.',
  'More books, still no bookstore. At this rate I’m just running an unpaid library inside a studio apartment.',
  'I bought it. Of course I bought it. One step closer to total erudition, zero steps closer to owning my own mysticism shop.',
  'More books, still no bookstore of my own—though at least the margin notes will keep me warm until morning.',
  'Every time I trade poultry for another semiotics paperback, my future bookstore shrinks by three square feet in spirit and grows by four inches on my nightstand.',
  'Another volume on In Silentio and non-obstruction—now if only the rent on Bloor Street were equally non-obstructive.',
  'More books, still no bookstore. Even Ewk told me—wait, did Ewk tell me I’d make a terrible capitalist? Probably.',
  'I now own enough occult paperbacks to open a modest kiosk, yet here I am still clocking midnight melancholy on Spadina.',
  'More books, still no bookstore of my own… still, smell that ink and old glue. Worth every drumstick.',
  'Someday someone will walk into MY shop looking for Wirth and Knee-Ache and I’ll brew them oolong. Until then: one more paperback for the stack.'
];

export interface PoultrySideMission {
  id: string;
  title: string;
  neighborhood: string;
  client: string;
  prompt: string;
  choices: {
    label: string;
    rewardChicken: number;
    outcome: string;
  }[];
}

export const POULTRY_SIDE_MISSIONS: PoultrySideMission[] = [
  {
    id: 'pm_streetcar_thigh',
    title: 'Lost Drumstick on the 504 King Sol Streetcar',
    neighborhood: 'King Sol & Spad-Aina',
    client: 'Sleepless TTC Inspector',
    prompt:
      'A spectral passenger left a gleaming unfeathered capon on the back bench of the 504 King, beside a dog-eared essay on Yuri Lotman’s semiosphere. How do you reclaim it?',
    choices: [
      {
        label: 'Wait politely for the boundary-translation between seat and shroud',
        rewardChicken: 3,
        outcome:
          'The inspector salutes your semiotic composure and hands you 3 fresh unfeathered poultry tokens. “Buy yourself a book, kid.”'
      },
      {
        label: 'Grab it quickly before a raccoon from Trinitarian Bell-Woods boards',
        rewardChicken: 2,
        outcome:
          'You snatch 2 pristine poultry pieces right as the doors chime. The raccoon nods with grudging respect.'
      }
    ]
  },
  {
    id: 'pm_wirth_magnetism',
    title: 'Magnetic Poultry Calibration',
    neighborhood: 'Bloo-Ur & St. Ge-Urge',
    client: 'Nervous Mesmerist Student',
    prompt:
      'A graduate student is trying to repeat Oswald Wirth’s therapeutic magnetic passes over a crate of raw broilers—only the broilers keep floating two inches off the table.',
    choices: [
      {
        label: 'Ground the basin in silence (In Silentio) until the birds settle',
        rewardChicken: 3,
        outcome:
          'Total stillness lowers the poultry cleanly onto the cedar bench. The grateful student pays you 3 unfeathered poultry pieces.'
      },
      {
        label: 'Reverse the polarity with a copper thimble from Spad-Aina',
        rewardChicken: 2,
        outcome:
          'A tiny violet spark drops the crate gently. You pocket 2 poultry tokens—enough for another semiotics monograph.'
      }
    ]
  },
  {
    id: 'pm_boulema_delivery',
    title: 'Boulema vs. Thelema Midnight Errand',
    neighborhood: 'Kensing-Tome Alley',
    client: 'Nocturnal Butcher-Philosopher',
    prompt:
      'The Kensington butcher argues he has a deliberate wish (boulema) to close early, yet an overwhelming impulse (thelema) to keep sorting unfeathered wings by astrological decan.',
    choices: [
      {
        label: 'Help sort three trays by Fire, Water, Air, and Earth',
        rewardChicken: 3,
        outcome:
          '“Finally, someone who knows their decans from their giblets!” He wraps 3 unfeathered poultry tokens in wax paper for your bookstore fund.'
      },
      {
        label: 'Quote Knee-Ache on dancing stars and haul the empty crates',
        rewardChicken: 2,
        outcome:
          'He laughs hard enough to rattle the meat hooks and tosses you 2 clean poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_remote_viewing_roost',
    title: 'Anomalous Remote-Viewing Stakeout',
    neighborhood: 'Queen of Disks & Bath-Thirst',
    client: 'Parapsychology Archivist',
    prompt:
      'An archivist sealed a drawing inside a manila envelope and asks you to sketch whatever flashes into your mind before the streetcar passes.',
    choices: [
      {
        label: 'Draw an unfeathered chicken sitting inside a tiny bookstore window',
        rewardChicken: 4,
        outcome:
          'She tears open the envelope—it really IS an unfeathered hen beside a stack of paperbacks! Stunned, she pays you 4 poultry tokens.'
      },
      {
        label: 'Draw a blank circle and write "Wu" in the corner',
        rewardChicken: 2,
        outcome:
          '“Suspiciously Zen, yet strangely accurate.” She awards 2 poultry pieces for non-obstruction.'
      }
    ]
  },
  {
    id: 'pm_old_city_hall_pigeons',
    title: 'Clocktower Chime Counting',
    neighborhood: 'Old Sigil Hall (Queen of Disks & Bay of Binah)',
    client: 'Tardy Watchmaker',
    prompt:
      'Old City Hall’s Romanesque clock struck thirteen times and scattered a basket of ceremonial poultry across the wet cobblestones.',
    choices: [
      {
        label: 'Gather the birds calmly without disturbing the puddle reflections',
        rewardChicken: 3,
        outcome:
          'Every piece returns unbruised. The watchmaker insists you keep 3 poultry tokens for your trouble.'
      },
      {
        label: 'Trade him a spare brass needle to reset the escapement',
        rewardChicken: 2,
        outcome:
          'The clock returns to 03:33 and he slips 2 poultry tokens into your sleeve.'
      }
    ]
  },
  {
    id: 'pm_hypnosis_heckler',
    title: 'Parlor Hypnosis Volunteer',
    neighborhood: 'Yod-Ville Salon',
    client: 'Stage Magnetizer',
    prompt:
      'A velvet-caped hypnotist wants to recreate a famous 1910s parlor demonstration of arm-catalepsy, and needs a steady volunteer who won’t giggle.',
    choices: [
      {
        label: 'Enter quiet trance with effortless poise (12-hour shifts trained you for this)',
        rewardChicken: 3,
        outcome:
          'The parlor gasps as your arm hovers rigid as obsidian. The impresario pays you 3 prime poultry tokens.'
      },
      {
        label: 'Snap out early to ask whether he remembers someone named Ewk',
        rewardChicken: 2,
        outcome:
          'He blinks—“Ewk? Didn’t they sit in the front row last winter?”—and pays you 2 poultry pieces anyway.'
      }
    ]
  },
  {
    id: 'pm_gematria_inventory',
    title: 'Gematria Stocktake on Astral Front Street',
    neighborhood: 'St. Law-Rence Market',
    client: 'Gematria Greengrocer',
    prompt:
      'A stallkeeper refuses to price his crates until the Hebrew numerical sum of tonight’s poultry inventory equals 93 or 418.',
    choices: [
      {
        label: 'Rebalance the ledger cleanly to 93 (Agape = Thelema)',
        rewardChicken: 3,
        outcome:
          '“Pure poetry!” He hands you 3 poultry tokens—more than enough for a rare book down on Queen West.'
      },
      {
        label: 'Tell him numbers are signs, not chickens, and stack the boxes anyway',
        rewardChicken: 2,
        outcome:
          'Coalbucket would be proud. The grocer shrugs and hands you 2 poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_gardiner_echo',
    title: 'Echo Harvest Beneath the Gard-Inner Viaduct',
    neighborhood: 'Lake Aleister Shore & Bay of Binah',
    client: 'Acoustic Cartographer',
    prompt:
      'Beneath the gothic arches of the Gardiner Expressway, the midnight drizzle hums in D minor. Help hold the brass condenser horn while the GO Train rolls past.',
    choices: [
      {
        label: 'Hold the horn perfectly still until the last emerald car fades east',
        rewardChicken: 3,
        outcome:
          'A haunting tape recording! The cartographer rewards you with 3 poultry tokens and a warm thermos sip.'
      },
      {
        label: 'Hum a harmony fifth with the passing iron wheels',
        rewardChicken: 2,
        outcome:
          'It sounds like an indie-rock B-side. You earn 2 poultry pieces for your bookstore fund.'
      }
    ]
  }
];

export const CITY_INSCRIPTIONS: string[] = [
  'IN SILENTIO — The Great Book of Nature opens only when the commentator pauses.',
  'SHISHI WU’AI — Non-obstruction between phenomena: spire, puddle, and weary tailor share one night.',
  'SEMIOSPHERE BOUNDARY — Every foreign roar becomes a sign the moment it crosses the skin of the city.',
  'WU & AGAPE — Where clinging drops away, Love under Will walks barefoot through the street.',
  'BOULEMA IS THE PLAN — THELEMA IS THE TIDE THAT CARRIES IT.',
  'KILL THE BUDDHA ON QUEEN STREET — KEEP THE RECEIPT.',
  'THE UROBOROS BITES ITS OWN FOOTNOTE — 0 = 2.',
  'MAGNETISM IS ATTENTION MADE LIQUID — OSWALD WIRTH’S QUIET LAMP.'
];

/**
 * Rich, positive-yet-melancholic internal monologue for Dillon as he walks Toronno.
 * Includes occasional rare phone laments ("I wish I had a better phone."), bookstore dreams,
 * gentle affection for his strange city, Ewk fragments, and deep semiotics/magnetism/Zen musings.
 */
export const DILLON_INNER_MONOLOGUE: string[] = [
  'I heard the two outer cinemas—Cinéma Obscura & Buttered Abyss out west and Le Palace du Projectionniste Mouillé out east—screen ancient looping cartoons by candlelight while French directors hand out rare film books.',
  'The red liquid on Spadina looks alarming to strangers, sure, yet the way it holds the candlelight makes the whole avenue feel weirdly tender.',
  'Twelve hours of black wizard robes tomorrow, and still—walking home past warm windows like these makes my heart lift a little.',
  'I really do like this town. Even the unfeathered chickens seem oddly polite, just resting by the curbs like shy punctuation marks.',
  'Someday I’ll open a small mysticism bookstore with crooked oak shelves, warm lamps, and a kettle that never quite goes cold.',
  'Funny how every sign in Toronno points to another sign—Lotman would call this whole wet downtown a living semiosphere.',
  'Oswald Wirth wrote that silence is golden because emblems speak underneath chatter. Maybe that’s why walking at 3:33 AM feels so honest.',
  'Wait—why did the smell of damp wool just remind me of Ewk? I still can’t picture their face, only the feeling that they listened.',
  'Coalbucket mocks every diagram I send him, yet he always answers at three in the morning. That counts for a lot.',
  'Non-obstruction between phenomena… Even a soaked boot and a gothic spire share the same quiet night without fighting over space.',
  'I’m tired, yes, and my shoulders ache from the garment loft, yet I still believe something bright is hiding inside these streets.',
  'That alley cat by Queen Street just blinked slowly at me. Honestly, that might be the warmest approval I’ve received all week.',
  'Boulema is making a sensible budget; Thelema is buying another used paperback on magnetism with my last fourteen dollars.',
  'Sometimes I think the whole Tree of Life is just a polite diagram for learning how to forgive yourself on a wet Tuesday.',
  'My coworkers on Row Two sew like heroes. When I finally open my bookstore, every single one of them gets a lifetime tab and a cushioned chair.',
  'Funny how people talk about “trumps” like loud bragging, when in the old decks a Trump was simply a moment that sees further than the rest.',
  'If Crowley really held parlor hypnosis demonstrations, I wonder if the audience felt this exact hush—awake, softened, oddly hopeful.',
  'Wu and Agape… letting go with one hand, loving the world with the other. Easier to admire in a book than at a wet crosswalk, still worth trying.',
  'The 504 streetcar bell sounds so lonely from two blocks away, yet somehow it makes me glad to be right here in Toronno.',
  'I passed three bookstores already tonight and sighed at all three. At least I’m consistent.',
  'Erich Neumann’s Uroboros keeps circling in my head—everything beginning where it ends, like walking from Spadina to Yonge and back.',
  'Why are heirloom carrots nineteen dollars fifty? Still, whoever grew them clearly cared, and there’s something sweet about that.',
  'Every time I try to connect two symbols out loud, somebody interrupts me. Maybe it’s a kindness—keeps me from turning into a lecture.',
  'The Citadel looks so gentle from down here, like a tall dark compass needle keeping watch over everyone who couldn’t sleep.',
  'Could Ewk have lived near the Annex? I remember a yellow umbrella and a joke about Plotinus, and then the memory goes soft like fog.',
  'Even the rats around St. Lawrence seem less menacing than hurried, like tiny scholars late for a midnight seminar.',
  'If you meet the Buddha on Queen Street, offer him dry socks before you do anything drastic.',
  'I love how the Gardiner arches hum softly when a train crosses the corridor—like a giant cello bowed by the city itself.',
  'One day I’ll put a little brass bell over my own bookstore door. Every chime will mean someone curious just wandered in from the rain.',
  'The stars above the lake are faint tonight, yet enough light gets through to find your footing.',
  'Maybe salvation isn’t a thunderbolt from Kether at all—maybe it’s noticing how warm a candle looks on wet stone.',
  'I should really stop buying books I have nowhere to shelve… right after I check the front table at the next corner.',
  'Mesmer-Eyes thought a single subtle fluid linked every person in the room. Walking past lit windows at night, it’s hard to say he was wrong.',
  'My sleeves smell like ironed wool and cedar incense. Not the worst signature scent in the world.',
  'The Toronno Thelema boys never listen for half a second, yet they’re harmless enough—just six guys in robes yelling over lukewarm lager.',
  'Every puddle holds a tiny upside-down cathedral. You just have to slow down long enough to see it.',
  'There’s a quiet kind of joy in being small beneath tall gothic spires—like you don’t have to solve the cosmos before sunrise.',
  'Gematria is supposed to crack habit open, not build a new cage. Good reminder, Dillon.',
  'I wonder if anyone else in Toronno lies awake wondering whether a Tarot card can really mend an ordinary Tuesday.',
  'Old City Hall’s clocktower always looks like it’s trying to remember an appointment from 1899. Same, honestly.',
  'A little melancholy isn’t the enemy of hope; sometimes it’s just the dark velvet that lets the gold thread show.',
  'When the red liquid ripples around my heels, it almost sounds like the city answering back.',
  'If I sell a few more unfeathered poultry pieces at the market, I can pick up that Oswald Wirth monograph before someone else grabs it.',
  'Somewhere between Spadina and Lake Aleister there’s a version of my life with softer lighting and shorter shifts. I think I’m walking toward it.',
  'Even when my head is full of Hebrew letters and Greek roots, the simplest warmth—a cat, a lamp, a friend’s grumpy text—still wins.',
  'Beep beep—every streetcar horn, every sign on Dundas, another small pulse inside the semiosphere.',
  'I don’t think I’m lost anymore. Just taking the scenic, slightly damp route home.'
];

export const DILLON_RARE_PHONE_THOUGHTS: string[] = [
  'I wish I had a better phone.',
  'Thirteen percent battery again and the screen flickers when it’s damp… I wish I had a better phone.',
  'Look at this hairline crack right across the signal bar. I really wish I had a better phone.'
];

/**
 * Legendary rare Swiss alpine confection — Tobleronno (spoof of Toblerone).
 * Appears rarely at produce shops for an unusually good price ($11 CAD instead of absurd alpine markup).
 */
export const TOBLERONNO_SPEC = {
  id: 'legendary_tobleronno',
  name: 'Tobleronno (Alpine Honey-Nougat Pyramid Bar)',
  usualPriceDisplay: '$29.50',
  goodPriceDollars: 11,
  goodPriceDisplay: '$11.00',
  durationMs: 210_000, // 3.5 minutes of glowing good mood
  description:
    'A triangular yellow prism of outrageously rich Swiss milk chocolate, toasted almond nougat, and alpine honey—miraculously marked down to $11.00 instead of the usual $29.50 airport-boutique ransom.'
} as const;

export const TOBLERONNO_CONSIDER_JOKES: string[] = [
  'Swiss chocolate pricing is honestly a criminal enterprise: they carve empty air gaps between the triangles and still charge you like you are importing alpine bullion. I should definitely NOT buy this—I could save those eleven dollars for a used Qabalah book instead… *sigh*… except it really IS Tobleronno at a good price.',
  'Look at that jaunty yellow pyramid sitting there like a miniature Matterhorn of questionable financial decisions. Overpriced Swiss confectionery is a trap for tired minds—I would much rather buy two battered Hermetic pamphlets than eat my book budget… *sigh*… why do I love honey-almond nougat so ridiculously much?',
  'Normally a single bar of Swiss chocolate in Toronno costs the same as a first-edition Rosicrucian monograph, mostly because of the smug mountain bear hidden in the logo. I really, truly ought to walk away and save for books… *sigh*… my willpower is dissolving faster than cocoa butter.',
  'Every prudent cell in my body says: "Dillon, do not spend eleven dollars on geometric alpine sugar when Kensing-Tome has clothbound philosophy on the front table." And yet here I am staring at those smug little triangles like a moth at a cathedral window… *sigh*.'
];

/**
 * Two super-sugared musings celebrating pure indulgence, followed by upbeat warm Tobleronno-mood musings.
 */
export const TOBLERONNO_SUPER_SUGARED_INDULGENCE_MUSINGS: string[] = [
  'Oh, THANK GOODNESS for pure, shameless indulgence! Forget austerity, forget grim ascetic spreadsheets—melting Swiss honey-almond nougat on your tongue at midnight proves that treating yourself is the highest secret of the entire cosmos!',
  'Indulgence is genuinely underrated by every single mystic in history! Right now, glowing with Tobleronno honey and toasted almond bliss, I feel like every triangle of that bar was an act of pure cosmic mercy—sometimes spoiling yourself rotten is the wisest ritual of all!'
];

export const TOBLERONNO_POSITIVE_MUSINGS: string[] = [
  ...TOBLERONNO_SUPER_SUGARED_INDULGENCE_MUSINGS,
  'You know what? The crimson sky over Toronno actually looks wonderfully cozy tonight—like a velvet reading lamp over the whole city!',
  'Even the damp streetcar tracks are shimmering like ribbons of spun gold! I am definitely going to open that warm little bookstore, and every single shelf is going to smell like cedar and victory.',
  'Honestly, my coworkers on Row Two are wonderful, the alley cats have adorable little ears, and even Lake Aleister sounds cheerful tonight. What a splendid city!',
  'Maybe saving eleven dollars for a dry monograph is overrated when a single triangular miracle of Swiss honey-nougat can turn an endless midnight into a festival of pure delight!',
  'Every brick on Queen Street feels friendly under my boots right now. Truly, life in Toronno has a sweetness you only notice when you let yourself enjoy it!'
];

export const TOBLERONNO_FADE_MUSINGS: string[] = [
  'Hmm… the glorious Tobleronno honey-nougat euphoria is gently fading back into my usual midnight drizzle. Still—worth every single overpriced Swiss triangle.',
  'And there goes the last warm glow of the Tobleronno sugar rush. Back to damp wool, empty pockets, and dreaming of bookshelves… though I am still smiling a tiny bit.'
];

/**
 * 32 fresh, punchy, often shorter thoughts about Dillon's ideas:
 * his bookstore concepts, Crowley/Qabalah hunches, mesmerism, Toronno quirks, and stray midnight notions.
 */
export const DILLON_IDEAS_SHORT_MUSINGS: string[] = [
  'Idea: shelve Crowley right beside baking manuals so nobody feels intimidated.',
  'What if the 501 streetcar route is secretly a horizontal Tree of Life?',
  'When I open my bookshop, the front window gets one armchair and a kettle.',
  'Maybe hypnotism is just listening to someone without interrupting them once.',
  'Idea for a pamphlet: "Why Nobody Needs Three Billion Dollars When Used Paperbacks Exist."',
  'I should put a "Books I Haven’t Finished Either" table right near the door.',
  'Crowley’s best joke was hiding plain common sense inside scary Latin titles.',
  'Half of occultism is just breathing slowly and noticing the room you are already in.',
  'Idea: rent a cat for the bookstore. Wait—Toronno cats don’t even work for free.',
  'What if Mesmer-Eyes’s fluid was just good lighting and a dry pair of socks?',
  'Someday I’m going to alphabetize a shelf purely by how damp the cover smells.',
  'Every billionaire I meet makes me want to lower my future book prices by five dollars.',
  'Note to self: stock zero self-help books that use the word "disrupt."',
  'I wonder if Liber 777 has a column for lukewarm corner-store oolong.',
  'Idea: a "No Lecturing Customers" plaque nailed right over my register.',
  'The Citadel looks less ominous once you picture 6ixxer sulking in a puffer jacket up there.',
  'If I ever write a book on Qabalah, Chapter One is just "Sit down and exhale."',
  'Funny idea: what if the whole endless night only ends when I stop hoarding cards?',
  'I should keep a jar of spare bookmarks cut from scrap Spad-Aina velvet.',
  'Maybe "True Will" is just knowing which corner you actually want to turn down.',
  'Idea: host a silent reading night where nobody is allowed to pronounce Greek aloud.',
  'If you stack enough used paperbacks, they probably qualify as structural insulation.',
  'I bet Aleister Crowley never once paid nineteen dollars for six artisanal carrots.',
  'A good bookstore should feel slightly warmer than the street and twice as forgiving.',
  'What if every chalk note in these alleys was written by somebody who couldn’t sleep either?',
  'Idea: trade Andy Ryan one unread copy of Atlas Shrugged for six months of free rent. He’d probably weep.',
  'Sometimes the smartest thing to do with a mysterious rumor is just shrug and walk on.',
  'Wait—could a whole neighbourhood be hypnotized just by one flickering neon sign?',
  'Idea: a tiny shelf labeled "Absurdly Rare, Actually Very Silly."',
  'I’d rather carry twelve damp paperbacks in my coat than one briefcase of corporate jargon.',
  'If a street mouse knows Egyptian theology, I definitely have no excuse to skip reading tonight.',
  'Small mercy: you don’t have to solve the universe before your next cup of tea.',
  // 15 additional reflections drawn from Crowley's scientific illuminism, mesmerism, and Toronno nights
  'Crowley’s motto was "the method of science, the aim of religion"—meaning keep a notebook and stop fooling yourself.',
  'Mesmer-Eyes’s salon tubs sound absurd until you realize half of Toronno stands in identical trance circles waiting for a streetcar.',
  'Note to self: if a guru refuses to laugh at himself, put his hardcover back on the bottom shelf.',
  'Funny how every "secret doctrine" boils down to paying attention to the wet brick right under your boots.',
  'Between Spad-Aina sweatshops and twenty-six-dollar kohlrabi, Toronno is basically a live Zen koan.',
  'I still think Puysé-Gourd’s elm tree was just the eighteenth-century version of sitting quietly in Queen’s Park.',
  'If Andy Ryan actually resurrects Anny Rant over late rent, I am moving my paperback crates onto the ferry.',
  'People whisper about Aleister Crowley and copium like it’s scandal—meanwhile I’m just trying to keep my cuffs dry.',
  'One good Swiss honey-almond triangle does more for my morale than six hours of billionaire "endurance" lectures.',
  'Hairy Magg rhyming "Kether" with "wet weather" off the dome is genuinely the closest thing to real magick on Queen West.',
  '6ixxer brooding on top of The Citadel while refusing to battle Hairy Magg is peak Toronno theatre.',
  'Those candlelit outer art-house cinemas smell like old celluloid and warm butter—exactly how a bookstore back room should feel.',
  'Sometimes the wisest thing in Liber 777 is simply realizing two completely different symbols can point to the same quiet room.',
  'I like that nobody in Toronno agrees on what time it is between 23:00 and 01:00. Takes the pressure off.',
  'Every time I say "93!" to a regular person and they ask if that’s a bus route, I remember why I keep my thoughts mostly to myself.',
  // Bookbinding despair (2 variants)
  'Sometimes a quiet dread catches me in the ribs: I have stacks of my own hand-written occult manuscripts sitting in loose signatures at home, and not a single person I know anymore even remembers how to sew linen tape and bind a real book.',
  'Who is ever going to bind my own self-written occult books? Every craft binder I ever heard of vanished years ago, and the thought of my life’s marginalia living forever in rubber-banded stacks genuinely sinks my heart.',
  // "Uncle Al" musings
  'Uncle Al would have taken one look at Toronno’s midnight slush, ordered two pots of strong tea, and still insisted on writing three footnotes before dawn.',
  'Whenever someone acts terrified of Uncle Al’s reputation, I just remember the man mostly wanted people to keep honest diaries and stop lying to themselves.',
  'Honestly, Uncle Al had terrible luck with landlords too—maybe that is the one magical grade I have genuinely mastered.'
];

export type BookRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export const BOOK_RARITY_META: Record<
  BookRarity,
  { label: string; color: string; bg: string; isSuperRare: boolean }
> = {
  common: { label: 'Common', color: '#c8c3bc', bg: 'rgba(200,195,188,0.12)', isSuperRare: false },
  uncommon: { label: 'Uncommon', color: '#63e28b', bg: 'rgba(99,226,139,0.13)', isSuperRare: false },
  rare: { label: 'Rare', color: '#5cb3ff', bg: 'rgba(92,179,255,0.14)', isSuperRare: false },
  epic: { label: 'Epic', color: '#c87cff', bg: 'rgba(200,124,255,0.15)', isSuperRare: true },
  legendary: { label: 'Legendary', color: '#ffae42', bg: 'rgba(255,174,66,0.18)', isSuperRare: true }
};

const LEGENDARY_BOOKSTORE_IDS = new Set<string>([
  'book_tzaddi_double_loop',
  'book_ex_liber_777_scales',
  'book_ex_vision_and_voice',
  'book_ex_book_of_thoth_fact'
]);

const EPIC_BOOKSTORE_IDS = new Set<string>([
  'book_eckhart_abyss',
  'book_grammar_idols',
  'book_orphic_egg_to_kether',
  'book_ex_liber_al_hadit',
  'book_ex_mitp_intentional_act',
  'book_ex_liber_samekh',
  'book_ex_confessions_devil',
  'book_ex_neumann_great_round',
  'book_ex_hellenic_gods_theurgy',
  'book_ex_tmf_cn_tower_32',
  'book_ex_tmf_casa_loma_century',
  'book_ex_tmf_cd_case_condo'
]);

const EDGY_BOOK_BASE_PRICE_BY_ID: Record<string, number> = Object.fromEntries(
  EDGY_BOOKS.map((b) => [b.id, parseFloat(b.dollarDisplay.replace(/[^0-9.]/g, '')) || 24])
);

function hashBookId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic classic-RPG rarity tier for every collectible folio in Toronno:
 * - Secret Quest folios (`secret_book_*`) -> 'legendary'
 * - Billionaire Round 6 super-rare folios (`billionaire_book_*`) -> 'legendary'
 * - Billionaire Round 4 mid-tier folios (`billionaire_mid_book_*`) -> 'epic'
 * - Bookstore books (`EDGY_BOOKS`, `EXTRA_EDGY_BOOKS`): spread across all 5 tiers
 *   by base dollar price (or deterministic ID lookup/hash).
 */
export function getBookRarity(bookId: string, priceOrIndex?: number): BookRarity {
  if (bookId === 'book_phelan') return 'legendary';
  if (bookId === 'book_greenparsley') return 'uncommon';
  if (bookId in LEXICON_BOOK_RARITY_MAP) return LEXICON_BOOK_RARITY_MAP[bookId];
  const selfBk = DILLON_SELF_BOOK_BY_ID.get(bookId);
  if (selfBk) return selfBk.rarity;
  if (bookId.startsWith('secret_book_')) return 'legendary';
  if (bookId.startsWith('book_cinema_')) return 'epic';
  if (bookId.startsWith('billionaire_book_')) return 'legendary';
  if (bookId.startsWith('billionaire_mid_book_')) return 'epic';
  if (LEGENDARY_BOOKSTORE_IDS.has(bookId)) return 'legendary';
  if (EPIC_BOOKSTORE_IDS.has(bookId)) return 'epic';

  let basePrice: number | undefined;
  if (typeof priceOrIndex === 'number' && Number.isFinite(priceOrIndex) && priceOrIndex >= 12) {
    basePrice = priceOrIndex;
  } else if (bookId in EDGY_BOOK_BASE_PRICE_BY_ID) {
    basePrice = EDGY_BOOK_BASE_PRICE_BY_ID[bookId];
  }

  if (basePrice !== undefined) {
    if (basePrice >= 32) return 'legendary';
    if (basePrice >= 29) return 'epic';
    if (basePrice >= 25) return 'rare';
    if (basePrice >= 22) return 'uncommon';
    return 'common';
  }

  const slot = (hashBookId(bookId) + (typeof priceOrIndex === 'number' && Number.isFinite(priceOrIndex) ? Math.abs(Math.floor(priceOrIndex)) : 0)) % 10;
  if (slot < 2) return 'common';
  if (slot < 5) return 'uncommon';
  return 'rare';
}


