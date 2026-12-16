import { stephen } from './stephen';
import {ZEN_MASTERS} from './zenMasters';
import { FAMOUS_NPCS_EXPANDED } from './famousNpcsExpanded';
import { BILLIONAIRE_WANDERERS } from './billionairesNpcs';
import { NOBLE_WANDERERS } from './noblesNpcs';
import { MYHAT_FIRST_GREETING, MYHAT_MYCANDY_ID, MYHAT_SPAWN_SPOTS } from './myhatMycandy';

export interface TargetNpcHint {
  npcId: string;
  npcName: string;
  locationLabel: string;
  buildingId?: string;
  districtId: string;
}

export interface ExtraWanderer {
  id: string;
  name: string;
  title: string;
  discipline: 'psychologist' | 'philosopher' | 'hypnotist' | 'musician' | 'noble';
  parodyOf: string;
  district: string;
  pos: { x: number; z: number };
  accentHex: number;
  relatedArcanaId: string;
  relatedArcanaName: string;
  greeting: string;
  ramblingTheory: string;
  questNudge: string;
  dillonAttempt: string;
  interruption: string;
  dillonSigh: string;
  dillonReply?: string;
  interruptedByNpc?: string;
  dillonInnerThought?: string;
  targetNpcHint?: TargetNpcHint;
  quote: string;
  quoteAuthor: string;
}

const BASE_EXTRA_WANDERERS: ExtraWanderer[] = [
  // =========================================================================
  // I. ANIMAL MAGNETISTS & CLASSICAL HYPNOTISTS (10)
  // =========================================================================
  {
    id: 'wanderer_mesmer_eyes',
    name: 'Franz Anton Mesmer-Eyes',
    title: 'Harbourfront Baquet Conductor & Glass-Armonica Enthusiast',
    discipline: 'hypnotist',
    parodyOf: 'Franz Anton Mesmer-Eyes',
    district: 'Eastern Ferry Esplanade',
    pos: { x: 56, z: 120 },
    accentHex: 0x69a8e8,
    relatedArcanaId: 'cups_1',
    relatedArcanaName: 'Ace of Cups',
    greeting:
      'Careful with your brass thimble, tailor—you are standing right inside my invisible magnetic meridian! Stand shoulder-to-shoulder with that damp bollard so the Lake Aleister tide enters your left kidney properly.',
    ramblingTheory:
      'Every fool in Toronno thinks this ankle-deep red liquid is backed-up storm sewage, whereas any student of Vienna knows it is the Universal Fluid made crudely visible by municipal neglect! Notice how the 510 Spadina streetcars decelerate precisely at high tide, and why unfeathered chicken drumsticks conduct twice the vital current when marinated near an oak baquet.',
    questNudge:
      'Seek the primordial vessel of Briah down by the Miracle Chapel pier—where the Root of the Powers of Water fills the oak baquet until every nerve hums in sympathetic harmony.',
    dillonAttempt:
      'Actually, Doctor, your Universal Fluid maps remarkably onto the Astral Light of Éliphas Lévi and the flowing lotus-chalice of the Ace of Cups in Briah, where Mesmer-Eyes’s seventeenth proposition—',
    interruption:
      'SHH! Do you hear that? Your left boot just squeaked in F-sharp! You are throwing my entire glass armonica resonance out of alignment—stand on one foot until the ferry horn stops!',
    dillonSigh:
      'Twelve hours hemming velvet robes on Spadina, and now I am balancing like a soggy heron on Harbourfront Quay so a man in a lilac cape won’t scold my footwear.',
    quote:
      'There exists a mutual influence between the heavenly bodies, the earth, and animated bodies; a fluid universally diffused is the medium of this influence.',
    quoteAuthor: 'Franz Anton Mesmer-Eyes'
  },
  {
    id: 'wanderer_puysegourd',
    name: 'Marquis de Puysé-Gourd',
    title: 'Aristocratic Tree-Magnetizer of Trinity Hollow',
    discipline: 'hypnotist',
    parodyOf: 'Marquis de Puysé-Gourd',
    district: 'High Park Oak Canopy',
    pos: { x: -190, z: 30 },
    accentHex: 0x76c48a,
    relatedArcanaId: 'major_3',
    relatedArcanaName: 'The Empress',
    greeting:
      'Pray do not lean violently against the white birches, good tailor! I have spent all evening binding hemp cords from their upper boughs down to the red slush for the relief of overworked artisans.',
    ramblingTheory:
      'Mesmer-Eyes insisted upon theatrical convulsions and lilac silk; tedious Parisian fuss! At Buzancy I magnetized a humble village elm and induced calm, lucid somnambulism. Here in Toronno I attempted the same with a weeping birch, only for three streetcar conductors to fall serenely asleep and wake up insisting they were plump winter squashes.',
    questNudge:
      'Walk eastward to Trinity Birch-Hollow and seek Sister Daleth among the white birches—where Atu III, The Empress (Daleth), turns dark street-slush into living green sap.',
    dillonAttempt:
      'It is extraordinary how your calm somnambulism bridges Mesmer-Eyes’s fluid and Crowley’s Atu III, The Empress, where Daleth’s gentle Venusian receptivity—',
    interruption:
      'Excuse me—is that wool thread clinging to your lapel Cheviot or cheap tweed? Never mind, don’t answer; it is upsetting the birch’s delicate magnetic polarity!',
    dillonSigh:
      'My sleeves are damp to the elbow and a French aristocrat has just insulted my lapel lint on behalf of a tree. I suppose I deserved that.',
    quote:
      'The entire doctrine of Animal Magnetism is contained in the two words: Believe and Want.',
    quoteAuthor: 'Marquis de Puysé-Gourd'
  },
  {
    id: 'wanderer_du_pot_kettle',
    name: 'Baron du Pot-Kettle',
    title: 'Charcoal-Mirror Scryer of Queen West',
    discipline: 'hypnotist',
    parodyOf: 'Baron Jules Denis du Pot-Kettle',
    district: 'High Park Oak Canopy',
    pos: { x: -190, z: -18 },
    accentHex: 0xd9384a,
    relatedArcanaId: 'major_11',
    relatedArcanaName: 'Lust',
    greeting:
      'Do not scuff the chalk circle, tailor! I have just sifted three pounds of finest willow charcoal across the asphalt and one stray streetcar splash will ruin my Magic Mirror.',
    ramblingTheory:
      'Doctors pretend animal magnetism is merely polite neurology—nonsense, it is the ancient fire of antiquity! Look into a disk of finely sifted black charcoal under Queen West’s red mist and your secret Will leaps straight out of the blackness like a lion—unless someone drops an unfeathered chicken bone onto the mirror, in which case you only foresee Tuesday’s lunch.',
    questNudge:
      'Slip southeast toward the Queen West Velvet Salon to meet Madame Babalon, where Teth’s scarlet serpent and unashamed rapture turn a dark charcoal mirror into Atu XI, Lust.',
    dillonAttempt:
      'Baron, Éliphas Lévi himself admired your absorbent charcoal apparatus, and in the Thoth system that fierce vital projection corresponds cleanly to Atu XI Lust, where—',
    interruption:
      'Wait—were you planning to step across that chalk circumference with muddy heels? Back up two paces! Charcoal is fourteen dollars a tin in Kensington!',
    dillonSigh:
      'Every occultist in this city charges me emotional rent just for standing near their floor dust.',
    quote:
      'He claimed to have discovered in animal magnetism "the magic of antiquity."',
    quoteAuthor: 'Encyclopaedia of Occultism (on Baron du Pot-Kettle)'
  },
  {
    id: 'wanderer_abbe_far_near',
    name: 'Abbé Far-Near',
    title: 'Goan-Parisian Shouter of Lucid Sleep',
    discipline: 'hypnotist',
    parodyOf: 'Abbé José Custódio de Faria',
    district: 'Little Italy Lantern Arcade',
    pos: { x: -118, z: -34 },
    accentHex: 0xe6b85c,
    relatedArcanaId: 'major_12',
    relatedArcanaName: 'The Hanged Man',
    greeting:
      'STOP! Look straight between my eyebrows—NOW SLEEP! ...No? Well, keep walking then, your blood-sugar is evidently too low on account of Spadina’s miserable supper breaks.',
    ramblingTheory:
      'Mesmer-Eyes’s invisible fluid is pure superstition! Nothing leaves my fingers; the trance lives entirely inside the listener’s own concentrated will—provided I shout "DORMEZ!" loudly enough to rattle the espresso cups along College Street. Why do you think the red liquid puddles around our boots? Because nobody in Toronno concentrates hard enough to command the storm-drains to close!',
    questNudge:
      'Look toward Union Crypt, where Mem—the suspended water of Atu XII—teaches that surrender comes from inner lucid stillness rather than external coercion.',
    dillonAttempt:
      'Your break from Mesmer-Eyes’s fluid theory anticipates both modern suggestion and the Thoth Hanged Man—suspended in the waters of Mem without external chains, where—',
    interruption:
      'Hold on, you blinked twice while I was speaking! That breaks ocular fixation! Go eat an unfeathered drumstick and return when your eyelids aren’t fluttering like cheap moths!',
    dillonSigh:
      'All day Foreman Malachi yells at me to keep my eyes on the sewing needle, and after midnight a priest yells at me for blinking.',
    quote:
      'Induced lucid sleep is a concentration of the senses produced at will and limited only by internal freedom, but caused by the external influence of the concentrator’s suggestion.',
    quoteAuthor: 'Abbé Faria'
  },
  {
    id: 'wanderer_james_braid_knot',
    name: 'James Braid-Knot',
    title: 'Manchester Surgeon of Neurypnology & Ocular Fixation',
    discipline: 'hypnotist',
    parodyOf: 'James Braid-Knot',
    district: 'Liberty Foundry',
    pos: { x: -154, z: 44 },
    accentHex: 0xc98a3a,
    relatedArcanaId: 'major_7',
    relatedArcanaName: 'The Chariot',
    greeting:
      'Hold still, young man! Fix both eyes upon this shiny brass tailoring button held twelve inches above the bridge of your nose—do not blink until the 510 tram passes!',
    ramblingTheory:
      'I coined the word "hypnotism" to rescue these phenomena from French magnetic romance, though frankly I prefer "monoideism"—the nervous system captured by one dominant idea! Why do Spadina garment-workers stumble straight into red puddles after a twelve-hour shift? Because staring at a bobbing sewing-machine needle induces involuntary Scottish neurypnology!',
    questNudge:
      'Head across to the Lower Don viaduct, where Cheth’s motionless Charioteer practices supreme single-pointed concentration—holding the Sangraal without jerking the reins.',
    dillonAttempt:
      'Dr. Braid-Knot, monoideism is practically Crowley’s definition of Dharana in Yoga and the silent inward focus of Atu VII, The Chariot—',
    interruption:
      'Good heavens, man, your left buttonhole is stitched three millimetres off-plumb! How can anyone induce respectable monoideism while wearing asymmetrical haberdashery?!',
    dillonSigh:
      'Even in a city drowned in crimson mystery, someone still notices my crooked buttonhole.',
    quote:
      'By the term "Neuro-Hypnotism," then, is to be understood "nervous sleep," a peculiar state of the nervous system, induced by a fixed and abstracted attention of the mental and visual eye, on one object, not of an exciting nature.',
    quoteAuthor: 'James Braid-Knot'
  },
  {
    id: 'wanderer_jean_martin_char_coat',
    name: 'Jean-Martin Char-Coat',
    title: 'Chief Neurologist of the Corktown Gasworks Amphitheatre',
    discipline: 'hypnotist',
    parodyOf: 'Jean-Martin Char-Coat',
    district: 'Corktown Gasworks',
    pos: { x: 150, z: 56 },
    accentHex: 0x8d7ae6,
    relatedArcanaId: 'swords_8',
    relatedArcanaName: 'Eight of Swords',
    greeting:
      'Ah, a nocturnal subject from the garment quarter! Step beneath the iron gasholder while I strike this giant brass tuning fork beside your left ear—let us observe whether your ankles lock into catalepsy!',
    ramblingTheory:
      'Every Tuesday at the Salpêtrière I demonstrated three crisp neurological stages: lethargy, catalepsy, and somnambulism! Here in Corktown the red liquid proves that Toronno itself suffers from a civic grande hystérie—triggered whenever a 504 streetcar clangs past an iron gas tank with insufficient philosophical dignity.',
    questNudge:
      'Head northwest to Yonge-Dundas Pan-Crossroads and challenge Barnaby the Pan-Barker for the Eight of Swords—Interference, Jupiter in Gemini—before over-clever diagnosis traps your will.',
    dillonAttempt:
      'Professor, your Salpêtrière demonstrations taught Frayed himself to take psychic conflict seriously, much like the crossed blades of Hod in Eight of Swords—',
    interruption:
      'Quiet! You are standing directly in the dramatic gaslight beam meant for my silhouette! Take two steps left so my frock coat casts an appropriately magisterial shadow!',
    dillonSigh:
      'I have become an unpaid stagehand in Corktown. At least Ignis the dragon only yells about tax law.',
    quote:
      'Theory is good; but it doesn’t prevent things from existing.',
    quoteAuthor: 'Jean-Martin Char-Coat'
  },
  {
    id: 'wanderer_hippolyte_bern_hum',
    name: 'Hippolyte Bern-Hum',
    title: 'Nancy School Debater of Pure Suggestion',
    discipline: 'hypnotist',
    parodyOf: 'Hippolyte Bern-Hum',
    district: 'Cabbagetown Gables',
    pos: { x: 104, z: -62 },
    accentHex: 0x4fa876,
    relatedArcanaId: 'major_1',
    relatedArcanaName: 'The Magus',
    greeting:
      'Do not listen to Char-Coat down in Corktown—he is an incorrigible theatrical neurologist! There are no fixed "stages" of hypnosis; there is only suggestion, suggestion, and more suggestion!',
    ramblingTheory:
      'Why does everyone in Toronno complain that the puddles are ankle-deep when, strictly speaking, they are barely shin-deep? Because City Hall posted a placard calling them "Ankle-Deep Alchemical Seepage," and the entire populace accepted the verbal suggestion! Even your unfeathered poultry tastes twice as succulent if I hum soothingly and call it pheasant.',
    questNudge:
      'Look high above Harbourfront toward The Citadel, where Beth—The Magus, Master of the Logos—fashions persuasive reality out of pure spoken Word.',
    dillonAttempt:
      'And in Crowley’s Book of Thoth, Doctor, Atu I The Magus literally represents Mercury as the Word that plants an idea directly into the world’s—',
    interruption:
      'Did you hear a frog croak over by Parliament Street, or was that your stomach? Honestly, Dillon, don’t suggest hunger to my digestive tract at this hour!',
    dillonSigh:
      'Even my empty stomach is apparently a hostile hypnotic induction in Cabbagetown.',
    quote:
      'Suggestion: every process by which an idea is made to enter a mind.',
    quoteAuthor: 'Hippolyte Bern-Hum'
  },
  {
    id: 'wanderer_emile_coue_wait',
    name: 'Émile Coué-Wait',
    title: 'Apostle of Conscious Autosuggestion on Broadview',
    discipline: 'hypnotist',
    parodyOf: 'Émile Coué',
    district: 'Danforth & Broadview Overlook',
    pos: { x: 150, z: -92 },
    accentHex: 0xf29938,
    relatedArcanaId: 'wands_6',
    relatedArcanaName: 'Six of Wands',
    greeting:
      'Every day, in every way, my socks are getting drier and drier! Repeat it twenty times swiftly while knotting this piece of twine—and NEVER strain your conscious Will!',
    ramblingTheory:
      'When Will and Imagination fight, Imagination always wins by the square of the distance! Tell yourself "I must NOT step in that crimson pothole" while crossing Broadview, and your imagination locks onto the pothole and splashes you to the knees! Instead, murmur gently that the red tide is merely warm rosewater, and let the Six of Wands carry you across.',
    questNudge:
      'Head toward the Lower Don, where Victory—Jupiter in Leo, Six of Wands—crowns solar confidence that moves effortlessly without grim self-doubt.',
    dillonAttempt:
      'Wait—your Law of Reversed Effort is identical to Crowley’s warning against "lust of result" in Liber AL I:44, and solar triumph in Tiphareth—',
    interruption:
      'Ah-ah-ah! You furrowed your brow while saying "effort"! Never furrow! Soften the jaw and count twenty knots—slowly, you’re rushing knot number seven!',
    dillonSigh:
      'I just wanted to cite Liber AL vel Legis, and instead I am failing remedial string-counting on Broadview Avenue.',
    quote:
      'Every day, in every way, I am getting better and better.',
    quoteAuthor: 'Émile Coué'
  },
  {
    id: 'wanderer_milton_errick_spin',
    name: 'Dr. Milton Errick-Spin',
    title: 'Indirect Parable-Weaver of Roncesvalles Ridge',
    discipline: 'hypnotist',
    parodyOf: 'Dr. Milton Errick-Spin',
    district: 'Roncesvalles Ridge',
    pos: { x: -142, z: -4 },
    accentHex: 0xb894f6,
    relatedArcanaId: 'disks_2',
    relatedArcanaName: 'Two of Disks',
    greeting:
      'Now, you don’t have to listen to my purple shirt right away—in fact, you might notice your left boot feels slightly heavier than your right boot, or perhaps it was the other way around last Tuesday in Phoenix.',
    ramblingTheory:
      'If a tired tailor walks down Roncesvalles clutching three raw drumsticks and muttering about Foreman Malachi, I never tell him to relax—I utilize his very fidgeting! I tell a long, winding story about an uncle who learned to hem trousers backwards during a flood until his conscious mind wanders off for coffee, leaving his unconscious free to solve the whole Tarot.',
    questNudge:
      'Visit Kensington’s Wax-Foundry for the Two of Disks—Change, Jupiter in Capricorn—where the spinning Ouroboros turns every interruption into seamless motion.',
    dillonAttempt:
      'Ericksonian utilization is pure Qabalistic alchemy, Doctor—turning resistance into fuel, just like the crowned serpent of Change in Two of Disks—',
    interruption:
      'Wait a moment—did you just shift your weight from your heel to your toe, or were you already wondering what colour my spare shoelaces are? Never mind, you noticed it already.',
    dillonSigh:
      'I walked all the way out to Roncesvalles and now I am suspicious of my own ankles.',
    quote:
      'The unconscious mind works without your knowledge and that is the way it prefers.',
    quoteAuthor: 'Dr. Milton Errick-Spin'
  },
  {
    id: 'wanderer_dave_el_manic',
    name: 'Dave El-Manic',
    title: 'Rapid-Induction Showman of Yonge & Gerrard',
    discipline: 'hypnotist',
    parodyOf: 'Dave Elman',
    district: 'Yonge-Dundas Pan-Crossroads',
    pos: { x: 56, z: -18 },
    accentHex: 0xff7b4d,
    relatedArcanaId: 'wands_8',
    relatedArcanaName: 'Eight of Wands',
    greeting:
      'Take one deep breath—close your eyes—pretend they won’t open! Good! Now forget the number seven while we talk, and tell me why Yonge Street smells like burnt ozone!',
    ramblingTheory:
      'Mesmer-Eyes took an hour with glass bowls; I take ninety seconds on a street corner! Hypnosis is simply bypassing the conscious mind’s critical faculty so selective thinking snaps shut like a mousetrap. Why do Toronno’s neon sigils keep everybody trudging to twelve-hour shifts? Because the critical faculty goes numb somewhere around Dundas Square!',
    questNudge:
      'Race eastward toward the Lower Don for the Eight of Wands—Swiftness, Mercury in Sagittarius—where electric rods streak straight past hesitation like lightning.',
    dillonAttempt:
      'Bypassing the critical faculty resembles how Crowley’s Eight of Wands dissolves stagnant thought into pure Mercury-ruled velocity—',
    interruption:
      'Whoa, whoa, hold up—you didn’t relax your eyelids all the way! If they’re twitching like that, you’re still balancing your sweatshop ledger in your head! Try again—deeper!',
    dillonSigh:
      'Nobody has ever failed an eye-relaxation test quite as publicly as I just did on Church Street.',
    quote:
      'Hypnosis is a state of mind in which the critical faculty of the human is bypassed and selective thinking established.',
    quoteAuthor: 'Dave Elman'
  },

  // =========================================================================
  // II. PSYCHOLOGISTS, PSYCHOANALYSTS & BEHAVIORISTS (10)
  // =========================================================================
  {
    id: 'wanderer_sigmund_frayed',
    name: 'Sigmund Frayed',
    title: 'Cigar-Chomping Analyst of The Annex Book-Ward',
    discipline: 'psychologist',
    parodyOf: 'Sigmund Frayed',
    district: 'The Annex Book-Ward',
    pos: { x: -48, z: -124 },
    accentHex: 0xd4a853,
    relatedArcanaId: 'major_15',
    relatedArcanaName: 'The Devil',
    greeting:
      'Do not sit behind me where I cannot see your cigar, Dillon—wait, you are carrying unfeathered poultry and a giant pointed hat? Fascinating. Lie down immediately on that wet elm bench.',
    ramblingTheory:
      'Notice the topography of Toronno: towering obsidian Citadel needle above, subterranean Union Crypt below, and twelve-hour garment foremen repressing every spontaneous impulse with wool shears! Clearly the crimson liquid rising through the grates is the Return of the Repressed—and sometimes, alas, an unfeathered drumstick is NOT just a drumstick.',
    questNudge:
      'Head down to Yonge-Dundas Pan-Crossroads to confront Atu XV, The Devil—Ayin, the laughing mountain-goat of untamed instinctual energy.',
    dillonAttempt:
      'Herr Professor, Crowley actually reimagined Pan and Atu XV not as neurotic guilt, but as liberated creative libido—uniting the id’s subterranean fire with—',
    interruption:
      'Tell me—when you said "subterranean fire," did you deliberately mispronounce "father," or is that cigar ash on your cuff a Freudian slip from Spadina?',
    dillonSigh:
      'I don’t even smoke cigars. It is soot from Liberty Foundry, and somehow I still feel vaguely guilty about it.',
    quote:
      'The interpretation of dreams is the royal road to a knowledge of the unconscious activities of the mind.',
    quoteAuthor: 'Sigmund Frayed'
  },
  {
    id: 'wanderer_carl_hung_up',
    name: 'Carl Hung-Up',
    title: 'Synchronicity Chronicler of the Bloor Crystal Precinct',
    discipline: 'psychologist',
    parodyOf: 'Carl Hung-Up',
    district: 'Bloor Crystal Precinct',
    pos: { x: -6, z: -62 },
    accentHex: 0x9c7fd9,
    relatedArcanaId: 'major_2',
    relatedArcanaName: 'The Priestess',
    greeting:
      'Remarkable! Just as I finished sketching a scarab in my leather notebook, you stepped off Bloor Street carrying a bronze Egyptian amulet and damp crimson cuffs—pure acausal synchronicity!',
    ramblingTheory:
      'Toronno is not suffering from a flood; it is undergoing collective individuation! The obsidian ROM crystal is an eruption of the Self, the red tide is the alchemical rubedo leaking onto the sidewalk, and every grumpy Coalbucket message on your Disbar phone is obviously an eruption of your unintegrated Shadow—wearing German spectacles.',
    questNudge:
      'Enter the ROM Crystal Vault nearby to meet Atu II, The Priestess—Gimel, the silver-veiled bridge of the anima crossing the Abyss.',
    dillonAttempt:
      'Dr. Hung-Up’s alchemical studies align astonishingly with Crowley’s Thoth Tarot—especially Atu II The Priestess carrying the pure archetypal reflection across Da’ath—',
    interruption:
      'Wait—why did you tap your foot three times just now? Three is an incomplete quaternity! Tap once more immediately or we’ll be stuck in an unintegrated triad until dawn!',
    dillonSigh:
      'I tapped my foot to shake water out of my sock, and now I owe Bloor Street a fourth tap for cosmic wholeness.',
    quote:
      'One does not become enlightened by imagining figures of light, but by making the darkness conscious.',
    quoteAuthor: 'Carl Hung-Up'
  },
  {
    id: 'wanderer_alfred_addler_pate',
    name: 'Alfred Addler-Pate',
    title: 'Chronicler of Heights & Overcompensation on Davenport Ridge',
    discipline: 'psychologist',
    parodyOf: 'Alfred Adler',
    district: 'Casa Loma Escarpment',
    pos: { x: -96, z: -92 },
    accentHex: 0xc73a32,
    relatedArcanaId: 'major_4',
    relatedArcanaName: 'The Emperor',
    greeting:
      'Look up at Casa Loma crowning the ridge, tailor! Tell me honestly—does a secure, socially cooperative soul build a faux-medieval obsidian fortress with secret tunnels just to overlook Spadina?',
    ramblingTheory:
      'A textbook masculine protest against an acute inferiority complex! Every time a Bay Street financier feels small inside a twelve-hour red drizzle, he builds a taller stone turret or buys a taller pointed wizard hat. Only when social interest triumphs over fragile pride does a tailor walk upright without needing crenellations.',
    questNudge:
      'Ascend to Casa Loma Obsidian Bastion to confront Atu IV, The Emperor—Tzaddi, Aries, where true self-command replaces anxious tyranny.',
    dillonAttempt:
      'Notice how Knee-Ache’s self-overcoming and Crowley’s Tzaddi—Atu IV The Emperor, NOT The Star—distinguish genuine Solar-Martial sovereignty from insecure bluster—',
    interruption:
      'Aha! Did you notice how you stood up two inches straighter just to prove you aren’t intimidated by my height? Classic compensatory posture, Dillon—relax your shoulders!',
    dillonSigh:
      'If I slouch, I am oppressed; if I stand straight, I am overcompensating. Davenport Ridge is an impossible neighborhood.',
    quote:
      'To be a human being means to possess a feeling of inferiority which constantly presses towards its own conquest.',
    quoteAuthor: 'Alfred Adler'
  },
  {
    id: 'wanderer_jacques_la_cant',
    name: 'Jacques La-Can’t',
    title: 'Mirror-Stage Structuralist of St. Lawrence Quay',
    discipline: 'psychologist',
    parodyOf: 'Jacques La-Can’t',
    district: 'St. Lawrence Star-Quarter',
    pos: { x: 72, z: 90 },
    accentHex: 0x69a8e8,
    relatedArcanaId: 'cups_queen',
    relatedArcanaName: 'Queen of Cups',
    greeting:
      'Do not look at me, tailor—look at your fractured reflection inside that red puddle! That misrecognition is the very birth of your ego, stitched together out of crooked signifiers!',
    ramblingTheory:
      'The unconscious is structured like a Spadina garment invoice! What you call "the Tarot" is merely the Symbolic Order chasing the lost objet petit a—which in Toronno happens to resemble an unfeathered chicken drumstick that slips through your fingers every time you try to name it. Meanwhile, the Real is simply the cold water seeping into your socks!',
    questNudge:
      'Peer into the St. Lawrence Star-Cistern, where the Queen of Cups—Water of Water—mirrors every illusion in veiled, shimmering stillness.',
    dillonAttempt:
      'Monsieur, in the Thoth Queen of Cups—water reflecting water beneath lotus veils—we see precisely how the mirror-image dissolves when one stops clinging to the ego’s—',
    interruption:
      'Stop! You just used the word "when" as if time weren’t merely retroaction in the chain of signifiers! Also, you are blocking the puddle’s reflection of my cravat—step aside!',
    dillonSigh:
      'Not only is my ego an imaginary misrecognition, it is apparently obstructing a Frenchman’s cravat.',
    quote:
      'The unconscious is structured like a language.',
    quoteAuthor: 'Jacques La-Can’t'
  },
  {
    id: 'wanderer_melanie_cline_line',
    name: 'Melanie Cline-Line',
    title: 'Object-Relations Diagnostician of Kensington Bazaar',
    discipline: 'psychologist',
    parodyOf: 'Melanie Cline-Line',
    district: 'The Annex Book-Ward',
    pos: { x: -124, z: -62 },
    accentHex: 0xe8a23a,
    relatedArcanaId: 'cups_7',
    relatedArcanaName: 'Seven of Cups',
    greeting:
      'Look at these two Kensington market crates, Dillon—one holds warm roasted chicken, the other holds soggy turnips! Tell me immediately which one you feel is persecuting you!',
    ramblingTheory:
      'Until Toronno grows out of the paranoid-schizoid position, it will keep splitting the city into "Good Wizard" and "Bad Foreman"! Every night the inhabitants project their furious unconscious phantasy into the red street-slush, hallucinating seven poisoned chalices where there is really only a mildly damp municipal alley.',
    questNudge:
      'Seek the Queen West Velvet Salon for the Seven of Cups—Debauch, Venus in Scorpio—where projected phantasy turns intoxicating gifts into poisoned illusions.',
    dillonAttempt:
      'Dr. Klein, your distinction between paranoid-schizoid splitting and the depressive position mirrors how Crowley’s Seven of Cups exposes—',
    interruption:
      'Wait—why are you eyeing that turnip crate with such suspicious hostility?! Don’t project your unintegrated envy onto innocent Kensington root vegetables!',
    dillonSigh:
      'I was literally just trying to avoid tripping over the crate in the dark, and now I owe a turnip an apology.',
    quote:
      'I have come to the conclusion that unconscious phantasy is the fundamental activity of the mind. It underlies every mental process and accompanies every mental act.',
    quoteAuthor: 'Melanie Cline-Line'
  },
  {
    id: 'wanderer_donald_winni_cot',
    name: 'Donald Winni-Cot',
    title: 'Keeper of Transitional Objects by Queen’s Park',
    discipline: 'psychologist',
    parodyOf: 'Donald Winnicott',
    district: 'Yorkville Cloister',
    pos: { x: 64, z: -92 },
    accentHex: 0xb894f6,
    relatedArcanaId: 'major_21',
    relatedArcanaName: 'The Universe',
    greeting:
      'Good evening, young tailor! You may keep that scuffed brass sewing thimble in your pocket—neither purely inside your mind nor merely a piece of Toronno scrap, it is your transitional object!',
    ramblingTheory:
      'A city does not need a perfect sky—it only needs a "good-enough" holding environment! When Queen’s Park fails just slightly—drizzling red mist instead of sunny morning—it gives weary tailors room to play, draw Tarot diagrams, and grow real skin without collapsing into false compliance beneath Foreman Malachi’s clock.',
    questNudge:
      'Begin at the base of the Tree inside the Sweatshop with Atu XXI, The Universe—Tau, Malkuth—the good-enough material world where every initiation takes root.',
    dillonAttempt:
      'That "good-enough" transitional space between inner dream and outer stone is exactly Malkuth in Atu XXI The Universe—where Tau seals the—',
    interruption:
      'Hold on—did you just polish that thimble on your trouser leg? Don’t alter its familiar smell! Destroying the patina ruins the whole transitional continuity!',
    dillonSigh:
      'First time in my life anyone has defended the dirt on my sewing thimble as sacred psychological infrastructure.',
    quote:
      'The good-enough mother, as I have stated, starts off with an almost complete adaptation to her infant’s needs, and as time proceeds she adapts less and less completely, gradually, according to the infant’s growing ability to deal with her failure.',
    quoteAuthor: 'Donald W. Winnicott'
  },
  {
    id: 'wanderer_bf_skinned_knee',
    name: 'B.F. Skinned-Knee',
    title: 'Radical Behaviorist of the Liberty Rail Siding',
    discipline: 'psychologist',
    parodyOf: 'B.F. Skinned-Knee',
    district: 'Liberty Foundry',
    pos: { x: -142, z: 76 },
    accentHex: 0x4fa876,
    relatedArcanaId: 'disks_8',
    relatedArcanaName: 'Eight of Disks',
    greeting:
      'Do not mention "astral fluids" or "inner archetypes" to me, young man! I observe only visible pecking behavior, unfeathered poultry pellets, and variable-ratio reinforcement schedules!',
    ramblingTheory:
      'Why do you keep trudging across soot-blackened Liberty Foundry collecting weird Tarot cards? Simple operant conditioning! Every eighteenth street-corner drops a gleaming Trump or a cold drumstick—the exact irregular schedule that keeps pigeons pecking levers for twelve hours straight, just like Spadina’s garment floor!',
    questNudge:
      'Return to the Spadina Sweatshop for the Eight of Disks—Prudence, Sun in Virgo—where methodical habit and patient craftsmanship turn repetition into steady mastery.',
    dillonAttempt:
      'Even if habit shapes the outer hand in Eight of Disks, surely Crowley’s True Will implies something subtler than mere stimulus-response—',
    interruption:
      'Ah—notice how whenever I rattle this tin of dry corn, you glance downward? Classical superstition conditioning! Never mind, keep walking, my pigeon subject on Gate 4 is outperforming you.',
    dillonSigh:
      'Outscored by a Liberty Foundry pigeon on a Tuesday midnight. At least the pigeon doesn’t owe Foreman Malachi forty-two cloaks.',
    quote:
      'But the real question is not whether machines think but whether men do. The mystery which surrounds a thinking machine already surrounds a thinking man.',
    quoteAuthor: 'B.F. Skinned-Knee'
  },
  {
    id: 'wanderer_wilhelm_wundt_wait',
    name: 'Wilhelm Wundt-Wait',
    title: 'Leipzig Chronoscope Introspectionist of Old College',
    discipline: 'psychologist',
    parodyOf: 'Wilhelm Wundt',
    district: 'St. Clair Escarpment Terrace',
    pos: { x: -50, z: -162 },
    accentHex: 0x7a9cc6,
    relatedArcanaId: 'swords_6',
    relatedArcanaName: 'Six of Swords',
    greeting:
      'Wait—do not speak until the pendulum strikes! I am measuring, to the thousandth of a second, the interval between your boot touching red slush and your conscious apperception of misery!',
    ramblingTheory:
      'Before my Leipzig laboratory in 1879, psychologists merely sat in armchairs guessing! Now, with a brass Hipp chronoscope and rigorous trained introspection, I have proven that "melancholic Toronno garment-worker sigh" consists of three discrete sensory qualities: cold ankle, wool itch, and mild resentment at Yonge Street.',
    questNudge:
      'Climb to The Citadel for the Six of Swords—Science, Mercury in Aquarius—where six balanced blades converge on the Rosy Cross of clear, disciplined inquiry.',
    dillonAttempt:
      'Professor Wundt, your structural clarity matches Tiphareth’s Six of Swords—the Rose Cross of Science unifying observation and reason—',
    interruption:
      'Wait! Stop! You tilted your chin before the bell! That invalidates Trial 418! Reset your posture and wait another twelve seconds in complete silence!',
    dillonSigh:
      'I have waited three hours in sweatshop soup lines that moved faster than experimental introspection on College Street.',
    quote:
      'The task of psychology is to investigate the facts of consciousness, its combinations and relations, so that it may ultimately discover the laws which govern these relations.',
    quoteAuthor: 'Wilhelm Wundt'
  },
  {
    id: 'wanderer_william_jams',
    name: 'William Jams',
    title: 'Pragmatist of the Lower Don Stream of Consciousness',
    discipline: 'psychologist',
    parodyOf: 'William James',
    district: 'Lower Don Crimson Canal',
    pos: { x: 104, z: -4 },
    accentHex: 0x9c7fd9,
    relatedArcanaId: 'major_18',
    relatedArcanaName: 'The Moon',
    greeting:
      'Splendid night by the canal, isn’t it? Watch how the crimson current slides under Parliament Street—not chopped into neat wooden dominoes, mind you, but flowing like one unbroken stream of thought!',
    ramblingTheory:
      'Too many philosophers treat consciousness like a railway timetable! Look at the Lower Don: substantive pools, transitive ripples, and a vast twilight fringe of religious experience where Khephra’s scarab rolls dawn through mud. If an occult card helps a tailor bear a twelve-hour shift with courage, by Pragmatism’s cash-value test it is true enough to earn respect!',
    questNudge:
      'Follow the Lower Don Crimson Canal toward Atu XVIII, The Moon—Qoph, Pisces—walking steadily between the twin towers through the flowing twilight fringe.',
    dillonAttempt:
      'Professor James, your "stream of consciousness" and Varieties of Religious Experience echo Crowley’s scientific illuminism—testing mystical states by their real fruit—',
    interruption:
      'Hold everything—did my brother Henry send you out here to critique my comma placement?! Tell Henry my sentences flow just fine and his coat lapels are way too narrow!',
    dillonSigh:
      'Even in the middle of an alchemical apocalypse, the James brothers are still settling literary scores across the Don Valley.',
    quote:
      'Consciousness, then, does not appear to itself chopped up in bits. Such words as "chain" or "train" do not describe it fitly as it presents itself in the first instance. It is nothing jointed; it flows.',
    quoteAuthor: 'William James'
  },
  {
    id: 'wanderer_viktor_frankl_stein',
    name: 'Viktor Frankl-Stein',
    title: 'Logotherapist of the Spadina Overtime Shift',
    discipline: 'psychologist',
    parodyOf: 'Viktor Frankl-Stein',
    district: 'Fort York Obsidian Ramparts',
    pos: { x: -190, z: 68 },
    accentHex: 0xe0642c,
    relatedArcanaId: 'wands_10',
    relatedArcanaName: 'Ten of Wands',
    greeting:
      'Twelve hours on the cutting floor, damp boots, and forty-two unhemmed wizard shrouds—yet look at you, Dillon: you still pause to pet a stray alley-rat and read poetry by candlelight.',
    ramblingTheory:
      'Frayed saw only pleasure-seeking; Adler saw only power-striving; neither explains why a sleepy Spadina tailor refuses to grow cruel inside an oppressive machine! Between Malachi’s bell and your own needle-stroke lies a tiny space—and inside that space lives your freedom to choose dignity, humor, and paradoxical intention.',
    questNudge:
      'Face the burden inside the Sweatshop itself for the Ten of Wands—Oppression, Saturn in Sagittarius—where heavy external weight cannot crush inner purpose.',
    dillonAttempt:
      'Doctor, that unbreakable inner freedom under heavy Saturnian pressure is the hidden gold beneath the Ten of Wands—and Crowley’s "Every intentional act is a Magical Act"—',
    interruption:
      'Wait—why are you clutching your ribs like you want to fall asleep on Front Street? Use paradoxical intention: try as hard as you can NOT to yawn for thirty seconds! Watch what happens!',
    dillonSigh:
      'Now I can’t yawn even though I’ve been awake since Tuesday, which feels both therapeutic and mildly infuriating.',
    quote:
      'Everything can be taken from a man but one thing: the last of the human freedoms—to choose one’s attitude in any given set of circumstances, to choose one’s own way.',
    quoteAuthor: 'Viktor E. Frankl-Stein'
  },

  // =========================================================================
  // III. PHILOSOPHERS — ANCIENT, ENLIGHTENMENT / 19TH C., MODERN (14)
  // =========================================================================
  {
    id: 'wanderer_diogenes_di_no_genes',
    name: 'Diogenes Di-No-Genes',
    title: 'Lantern-Bearing Barrel Cynic of Bay & Front',
    discipline: 'philosopher',
    parodyOf: 'Diogenes of Sinope',
    district: 'Distillery Alchemical Ward',
    pos: { x: 104, z: 30 },
    accentHex: 0xf5c542,
    relatedArcanaId: 'major_0',
    relatedArcanaName: 'The Fool',
    greeting:
      'Step out of my lamplight, tailor! Unless you’re here to explain why Bay Street bankers buy three-hundred-dollar leather shoes only to wade through the exact same red puddle as my cedar barrel.',
    ramblingTheory:
      'Plato defined "human" as a featherless biped, so I plucked a chicken and tossed it into his Academy! Tonight Kensington Market is overflowing with unfeathered poultry and pompous wizards in silk robes, yet I carry this brass lantern through the financial necropolis looking for a single honest person who isn’t trying to sell me an occult subscription!',
    questNudge:
      'Keep that fearless Cynic laughter ready for Queen’s Park and Atu 0, The Fool—Aleph, pure innocence that sheds every pompous costume at 0 = 2.',
    dillonAttempt:
      'Wait—your plucked chicken is literally Toronno’s prime currency! And in the Thoth Fool, Crowley invokes the pure shameless joy of Harpocrates—',
    interruption:
      'Aha! You own TWO wooden bowls—one for soup and one for buttons! Throw away the button bowl, you bloated Bay Street sybarite, and learn to store buttons in your teeth!',
    dillonSigh:
      'Shamed as a luxury-loving oligarch by a man inside a damp oak barrel because I carry a spare button tin.',
    quote:
      'Stand out of my light.',
    quoteAuthor: 'Diogenes of Sinope (recorded by Diogenes Laërtius, Lives 6.38)'
  },
  {
    id: 'wanderer_heraclitus_here_a_light',
    name: 'Heraclitus Here-A-Light',
    title: 'Weeping Sage of Flux by the Distillery Kilns',
    discipline: 'philosopher',
    parodyOf: 'Heraclitus of Ephesus',
    district: 'Distillery Alchemical Ward',
    pos: { x: 118, z: 56 },
    accentHex: 0xf29938,
    relatedArcanaId: 'major_14',
    relatedArcanaName: 'Art',
    greeting:
      'You cannot step twice into the same King Street puddle, tailor—for fresh crimson liquid is forever flowing past your boots, even while Ignis’s chimney flames lick the mist!',
    ramblingTheory:
      'Mortals beg for permanence in brick and mortar, blind to the truth that this entire cosmos is an ever-living Fire kindling in measures and quenching in measures! Look at the Distillery Crucible: fire becomes steam, steam becomes red rain, rain feeds the Don, and the way up Parliament Street and the way down to Harbourfront are one and the same.',
    questNudge:
      'Step inside the Distillery Alchemical Crucible for Atu XIV, Art—Samekh, Sagittarius—where fire and water dissolve and coagulate into one living current.',
    dillonAttempt:
      'Your panta rhei and hidden harmony of opposites are the very soul of Solve et Coagula in Atu XIV Art—the Arrow shot straight through—',
    interruption:
      'Hush! You tried to pronounce "Ephesus" while stepping over a curb! One must speak in dark riddles by copper kilns, not sound like an enthusiastic tour guide!',
    dillonSigh:
      'Apparently my diction is far too cheerful for a pre-Socratic weeping philosopher.',
    quote:
      'This world, which is the same for all, no one of gods or men has made; but it was ever, is now, and ever shall be an ever-living Fire, with measures of it kindling, and measures going out.',
    quoteAuthor: 'Heraclitus of Ephesus (Fragment B30)'
  },
  {
    id: 'wanderer_plotinus_plod',
    name: 'Plotinus Plod',
    title: 'Neoplatonic Emanation Walker of Yorkville Cloister',
    discipline: 'philosopher',
    parodyOf: 'Plotinus',
    district: 'Yorkville Cloister',
    pos: { x: 34, z: -124 },
    accentHex: 0xb894f6,
    relatedArcanaId: 'major_17',
    relatedArcanaName: 'The Star',
    greeting:
      'Pardon my slow pace along Dupont—I am tracing the downward overflow from The One through Nous and World-Soul all the way down to this damp Yorkville limestone.',
    ramblingTheory:
      'People think the One loses something when it pours light outward, yet look at a lantern or a cistern of stars: it overflows simply by being full! Toronno’s misery is only matter sitting farthest from the light—like a wet coat-hem forgotten in a cellar—waiting for the soul to turn around and climb back upward.',
    questNudge:
      'Seek the St. Lawrence Star-Cistern for Atu XVII, The Star—Heh, Aquarius—where Nuit pours unbroken radiance outward without ever diminishing her source.',
    dillonAttempt:
      'Your Neoplatonic emanations map directly onto the Qabalistic Four Worlds descending from Kether to Malkuth—and Heh’s undying pour in Atu XVII—',
    interruption:
      'Wait—you are wearing mud on your ankles! How can the eye become sunlike when you dragged Bay Street grime straight onto my clean meditation flagstone?!',
    dillonSigh:
      'A Neoplatonist who claims the material world is mere shadow still gets remarkably cross about footprints on his flagstone.',
    quote:
      'Never did eye see the sun unless it had first become sunlike, and never can the soul have vision of the First Beauty unless itself be beautiful.',
    quoteAuthor: 'Plotinus (Enneads I.6.9)'
  },
  {
    id: 'wanderer_hypatia_high_path',
    name: 'Hypatia High-Path',
    title: 'Nocturnal Astrolabe Mathematician of Harbourfront',
    discipline: 'philosopher',
    parodyOf: 'Hypatia of Alexandria',
    district: 'Fort York Obsidian Ramparts',
    pos: { x: -142, z: 120 },
    accentHex: 0xf5c542,
    relatedArcanaId: 'major_19',
    relatedArcanaName: 'The Sun',
    greeting:
      'Hand me that brass plumb-bob for a second, tailor—I am calibrating my planispheric astrolabe against the peak of The Citadel while the storm clouds thin over Lake Aleister.',
    ramblingTheory:
      'Superstitious street-preachers blame demons for every shadow, when a half-decent conic section and an honest brass sighting-rule explain half the sky! Even beneath Toronno’s perpetual midnight cloud-lid, geometry stays faithful: triangles keep their angles, ellipses keep their foci, and every eclipse eventually clears to solar gold.',
    questNudge:
      'Visit Kensington’s Wax-Foundry to recover Atu XIX, The Sun—Resh, Heru-ra-ha—where lucid mathematical clarity breaks open counterfeit darkness.',
    dillonAttempt:
      'Lady Hypatia, Crowley himself insisted on "The Method of Science, the Aim of Religion," and Atu XIX The Sun celebrates that exact marriage of geometry and—',
    interruption:
      'Excuse me—you just held your lantern three inches too close to my brass rete! Your warm breath is fogging the zodiacal graduations of Gemini!',
    dillonSigh:
      'First time I’ve ever been scolded for breathing near Gemini.',
    quote:
      'If then you do not make yourself equal to God, you cannot apprehend God; for like is known by like.',
    quoteAuthor: 'Hermes Trismegistus (Corpus Hermeticum XI.20)'
  },
  {
    id: 'wanderer_baruch_spin_oozer',
    name: 'Baruch Spin-Oozer',
    title: 'Lens-Grinding Pantheist of Chinatown & Spadina',
    discipline: 'philosopher',
    parodyOf: 'Baruch Spin-Oozer',
    district: 'Little Italy Lantern Arcade',
    pos: { x: -124, z: -4 },
    accentHex: 0x76c48a,
    relatedArcanaId: 'major_6',
    relatedArcanaName: 'The Lovers',
    greeting:
      'Careful of the glass dust on my workbench, friend—it is bad for the lungs, though splendid for polishing telescope lenses in the red mist off Dundas.',
    ramblingTheory:
      'People curse the red liquid in the street or pray to jealous sky-monarchs to drain it! Demonstrate it more geometrico: there is only one infinite Substance—Deus sive Natura—expressed under Thought and Extension. That noodle steam drifting out of Chinatown, that wet cobblestone, and your aching tailor-back are all necessary modes of the same divine architecture!',
    questNudge:
      'Walk east to Allan Gardens Glass-House for Atu VI, The Lovers—Zain—where divided polarities rush back into geometric, intellectual love of the One.',
    dillonAttempt:
      'Master Baruch, your amor Dei intellectualis resolves dualism in the exact spirit of Liber AL I:29—"For I am divided for love’s sake, for the chance of union"—',
    interruption:
      'Wait—are those reading spectacles on your nose?! Good grief, who ground that concave bevel—a blacksmith?! Take them off before my professional pride suffers an affective passion!',
    dillonSigh:
      'They were two dollars from Kensington Market, and I didn’t realize they constituted an ontological affront.',
    quote:
      'All things excellent are as difficult as they are rare.',
    quoteAuthor: 'Baruch Spin-Oozer (Ethics, Part V, Prop. 42 Scholium)'
  },
  {
    id: 'wanderer_immanuel_cant',
    name: 'Immanuel Can’t',
    title: 'Punctual Critique-Walker of Osgoode & Civic Square',
    discipline: 'philosopher',
    parodyOf: 'Immanuel Kant',
    district: 'Cabbagetown Gables',
    pos: { x: 72, z: -62 },
    accentHex: 0x4fa876,
    relatedArcanaId: 'major_8',
    relatedArcanaName: 'Adjustment',
    greeting:
      'Fourteen minutes past midnight—precisely on schedule as I round Osgoode Hall’s wrought-iron cow-gates! Set your pocket watch by my gait, young tailor.',
    ramblingTheory:
      'You hold a drumstick and ask what it is in itself? We can NEVER know the noumenal Chicken-in-Itself! We know only phenomenal poultry filtered through the a priori forms of Space, Time, and twelve Categories—plus a fair bit of Spadina grease! Yet never compromise universal duty: act only on that maxim whereby you can will every tailor to keep dry socks!',
    questNudge:
      'Step inside Osgoode Hall of Ma’at for Atu VIII, Adjustment—Lamed, Libra—where cosmic law weighs every deed with uncompromising crystalline exactness.',
    dillonAttempt:
      'Herr Kant, the boundary between phenomenal illusion and the unknowable noumenon evokes the Veil of Paroketh, and Ma’at’s scales in Atu VIII Adjustment—',
    interruption:
      'Stop talking! You made me lose count at pace 412 of my evening constitutional! Now I shall have to walk back to Queen Street and begin the whole circuit from zero!',
    dillonSigh:
      'I disrupted Königsberg’s finest clockwork walk and now Osgoode Hall owes me forty-five seconds of transcendental silence.',
    quote:
      'Two things fill the mind with ever new and increasing admiration and awe, the more often and steadily we reflect upon them: the starry heavens above me and the moral law within me.',
    quoteAuthor: 'Immanuel Kant (Critique of Practical Reason)'
  },
  {
    id: 'wanderer_david_hum_drum',
    name: 'David Hum-Drum',
    title: 'Skeptical Empiricist of Bay & Adelaide',
    discipline: 'philosopher',
    parodyOf: 'David Hume',
    district: 'Corktown Gasworks',
    pos: { x: 104, z: 94 },
    accentHex: 0xe8b948,
    relatedArcanaId: 'major_10',
    relatedArcanaName: 'Fortune',
    greeting:
      'Splendid velvet cloak—though kindly show me the sensory impression corresponding to this mysterious "Self" you claim is wearing it! All I see is a bundle of damp perceptions.',
    ramblingTheory:
      'Every time the 504 streetcar splashes past Adelaide, you suppose one event necessarily causes wet trousers! Nonsense—you only observe constant conjunction and let habit fill in the glue! Tomorrow the puddle could leap upward and sing Scottish ballads—unlikely, perhaps, yet logic cannot forbid Fortune’s wheel from spinning backward.',
    questNudge:
      'Stroll northwest to Bay Street’s Obsidian Necropolis and find Broker Peh for Atu X, Fortune—Kaph, Jupiter—the spinning wheel of probability, custom, and sudden turning.',
    dillonAttempt:
      'Your critique of necessary causation clears away stale superstition cleanly—leaving room for the pure Wheel of Gunas in Crowley’s Atu X Fortune—',
    interruption:
      'Wait—why are you clenching your fist like Dr. Johnson kicking a stone?! Don’t you dare kick a cobblestone to "refute" me; my shins are already bruised from Bay Street!',
    dillonSigh:
      'I was only trying to pull my cuff out of a pothole, yet everyone on Bay Street suspects me of aggressive philosophical realism.',
    quote:
      'Reason is, and ought only to be the slave of the passions, and can never pretend to any other office than to serve and obey them.',
    quoteAuthor: 'David Hume (A Treatise of Human Nature)'
  },
  {
    id: 'wanderer_arthur_schopen_sigher',
    name: 'Arthur Schopen-Sigher',
    title: 'Pessimist of Dupont Escarpment & Poodle-Walker',
    discipline: 'philosopher',
    parodyOf: 'Arthur Schopen-Sigher',
    district: 'Dupont Escarpment Way',
    pos: { x: -20, z: -124 },
    accentHex: 0x8d7ae6,
    relatedArcanaId: 'swords_3',
    relatedArcanaName: 'Three of Swords',
    greeting:
      'Sigh... Another eager tailor trudging up toward Davenport Ridge hoping the universe has a cheerful reward tucked behind its clouds. My poodle Atma and I know better.',
    ramblingTheory:
      'Behind Maya’s veil of gothic spires and streetcar bells pulses one blind, hungry, irrational Will-to-Live! Whenever a Toronno resident finishes paying off his rent, boredom immediately replaces pain until he invents a fresh problem—like hunting seventy-eight esoteric Tarot cards in red slush! Only music and compassion pierce the illusion.',
    questNudge:
      'Look toward Philosopher’s Walk Cloister for the Three of Swords—Sorrow, Saturn in Libra—the piercing lucidity that sees straight through Maya’s sweet consolations.',
    dillonAttempt:
      'Even Knee-Ache began as your devoted pupil, Herr Schopen-Sigher—and in Three of Swords we confront that bitter lucidity before transmuting sorrow into—',
    interruption:
      'HUSH! Do NOT utter the name of that wretched optimist Haggle—wait, you didn’t? Good, because Atma bites ankles whenever anyone whispers Hegelian dialectics near Dupont!',
    dillonSigh:
      'I have been pre-emptively warned by a poodle against a German idealist I hadn’t even mentioned.',
    quote:
      'Thus life swings like a pendulum backward and forward between pain and boredom.',
    quoteAuthor: 'Arthur Schopen-Sigher (The World as Will and Representation, Vol. I §57)'
  },
  {
    id: 'wanderer_soren_kierke_gourd',
    name: 'Søren Kierke-Gourd',
    title: 'Knight of Faith Pacing Church Spire Row',
    discipline: 'philosopher',
    parodyOf: 'Søren Kierke-Gourd',
    district: 'St. Lawrence Star-Quarter',
    pos: { x: 64, z: 14 },
    accentHex: 0xc99846,
    relatedArcanaId: 'major_5',
    relatedArcanaName: 'The Hierophant',
    greeting:
      'Should I step over this Church Street puddle, or stand still until morning? Step over it, you will regret it; stay dry, you will also regret it—both lead to melancholy!',
    ramblingTheory:
      'The Hegelian professors at Old College think life is a tidy system of footnotes, forgetting that existence is lived forward in trembling subjectivity! Look at St. James’s black spire: dead habit attends Sunday pews out of aesthetic boredom, while the true individual leaps straight into the absurd—and still manages to look like an ordinary tax-collector buying groceries.',
    questNudge:
      'Step inside St. James Secret Nave for Atu V, The Hierophant—Vau—where living inward initiation breathes inside the ancient stone nail of tradition.',
    dillonAttempt:
      'Magister Søren, that tension between external church form and the solitary inner leap mirrors Crowley’s Hierophant—the dancing Child hidden inside the outer—',
    interruption:
      'Wait—are my trouser legs uneven lengths again?! Don’t look at my shins! That satirical Copenhagen pamphlet has followed me all the way across the Atlantic!',
    dillonSigh:
      'His trousers look completely fine, though I wisely kept that empirical observation to myself.',
    quote:
      'Philosophy is perfectly right in saying that life must be understood backwards. But then one forgets the other clause—that it must be lived forwards.',
    quoteAuthor: 'Søren Kierke-Gourd (Journals, 1843)'
  },
  {
    id: 'wanderer_friedrich_knee_ache',
    name: 'Friedrich Knee-Ache',
    title: 'Damp-Jointed Dynamite Philosopher of High Park Gate',
    discipline: 'philosopher',
    parodyOf: 'Friedrich Knee-Ache',
    district: 'Roncesvalles & High Park Boundary',
    pos: { x: -170, z: -62 },
    accentHex: 0xe04836,
    relatedArcanaId: 'major_20',
    relatedArcanaName: 'The Aeon',
    greeting:
      'Ha! Welcome to the western woods, tailor! My alpine knees ache abominably in this Lake Aleister damp, yet I forbid myself a single whine—Amor fati, even for soggy patellas!',
    ramblingTheory:
      'What is Toronno’s endless midnight but an Old Aeon corpse refusing to admit the clock has struck dawn? Weak spirits beg for dry weather; tragic creators dance in the crimson slush until new stars rattle loose from the oak boughs! First the Camel carries twelve-hour bolts of wool, then the Lion roars at Foreman Malachi, and finally the Child plays upon the burning floor!',
    questNudge:
      'Walk southeast to Queen’s Park and seek the Silent Busker (Hoor-paar-kraat) for Atu XX, The Aeon—Shin—where the crowned Child proclaims the transvaluation of all worn-out values.',
    dillonAttempt:
      'Herr Knee-Ache, your Three Metamorphoses—Camel, Lion, Child—echo the New Aeon of Crowley’s Liber AL and Atu XX, where Shin’s primal fire—',
    interruption:
      'Hold on—did you bring any hot mustard plaster for a philosopher’s left kneecap?! No?! Then stop lecturing me about the Overman and help me locate a dry log to lean on!',
    dillonSigh:
      'Even dynamite philosophers occasionally need an ibuprofen and a dry bench by High Park Gate.',
    quote:
      'One must still have chaos in oneself to be able to give birth to a dancing star.',
    quoteAuthor: 'Friedrich Knee-Ache (Thus Spoke Zarathustra, Prologue §5)'
  },
  {
    id: 'wanderer_ludwig_wit_end_stein',
    name: 'Ludwig Wit-End-Stein',
    title: 'Tractarian Chalk-Logician of University & Dundas',
    discipline: 'philosopher',
    parodyOf: 'Ludwig Wit-End-Stein',
    district: 'Yorkville Cloister',
    pos: { x: 20, z: -92 },
    accentHex: 0xd4b46a,
    relatedArcanaId: 'swords_1',
    relatedArcanaName: 'Ace of Swords',
    greeting:
      'Do not utter a vague metaphysical noun near my chalk diagram, tailor! The world is everything that is the case—and right now the case is wet red pavement at Dundas & University.',
    ramblingTheory:
      'Ninety percent of occult confusion comes from bewitchment of our intelligence by means of language! Wizards treat "The Abyss" like a municipal subway stop instead of a grammatical limit. My Tractatus cuts clean through nonsense like a steel sword—and once you climb the ladder of propositions, kick the ladder away and keep silent!',
    questNudge:
      'Climb The Citadel for the Ace of Swords—Root of the Powers of Air—the razor blade inscribed with Thelema that severs false grammar from crystalline Silence.',
    dillonAttempt:
      'Wit-End-Stein’s mystical silence beyond Proposition 7 is remarkably close to Harpocrates in Magick—where the Ace of Swords cuts clear to what cannot be—',
    interruption:
      'STOP! You just said "close to" as if logical space had soft suburbs! And put away that greasy paper bag—you’re dripping chicken oil straight onto Proposition 6.54!',
    dillonSigh:
      'I have ruined Proposition 6.54 with Kensington poultry grease. My ladder has officially slipped.',
    quote:
      'Whereof one cannot speak, thereof one must be silent.',
    quoteAuthor: 'Ludwig Wit-End-Stein (Tractatus Logico-Philosophicus §7)'
  },
  {
    id: 'wanderer_jean_paul_sar_tram',
    name: 'Jean-Paul Sar-Tram',
    title: 'Radical-Freedom Cafe Sitter of Riverdale Viaduct',
    discipline: 'philosopher',
    parodyOf: 'Jean-Paul Sar-Tram',
    district: 'Riverdale Viaduct',
    pos: { x: 150, z: -34 },
    accentHex: 0x4c8ca8,
    relatedArcanaId: 'swords_prince',
    relatedArcanaName: 'Prince of Swords',
    greeting:
      'Look at that phantom subway gliding across the Don Ravine—every commuter pretending he "has no choice" except to ride back to the office! Pure Bad Faith, my friend!',
    ramblingTheory:
      'Existence precedes essence! Neither Foreman Malachi nor the zodiac wrote a cosmic sewing-pattern dictating what you must become. You are condemned to be free—even ankle-deep in red liquid on Broadview! Of course, Hell is other people crowding onto the 504 streetcar with dripping umbrellas and unsolicited life advice.',
    questNudge:
      'Head to Philosopher’s Walk Cloister for the Prince of Swords—Air of Air—the keen intellectual sword that slashes cleanly through every cowardly alibi.',
    dillonAttempt:
      'Monsieur Sar-Tram, that terrifying responsibility of radical choice parallels Crowley’s True Will—you cannot blame the stars or the foreman when—',
    interruption:
      'Wait—is the café across Broadview still out of apricot nectar?! Forget existential dread for thirty seconds; a man cannot contemplate Nothingness with an empty espresso cup!',
    dillonSigh:
      'Even existentialism softens dramatically when Broadview runs out of apricot nectar at 1 a.m.',
    quote:
      'Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.',
    quoteAuthor: 'Jean-Paul Sar-Tram (Existentialism Is a Humanism)'
  },
  {
    id: 'wanderer_hannah_ar_endt',
    name: 'Hannah Ar-Endt',
    title: 'Theorist of the Public Square at Fort York Quay',
    discipline: 'philosopher',
    parodyOf: 'Hannah Arendt',
    district: 'Harbourfront Black Quay',
    pos: { x: -116, z: 94 },
    accentHex: 0xc98a3a,
    relatedArcanaId: 'disks_3',
    relatedArcanaName: 'Three of Disks',
    greeting:
      'Notice the difference between labour, work, and action, young tailor: stitching endless shrouds for Malachi is mere labour, whereas building a free city square where citizens actually speak is political action.',
    ramblingTheory:
      'Most people expect cosmic evil to wear horns and breathe sulphur like that dragon in the Distillery—yet the real danger in Spadina’s twelve-hour sweatshop is sheer thoughtlessness! Clerks following memos without ever pausing to think what they are doing to another human’s midnight. True natality—the miracle of beginning something genuinely new—happens only when we refuse to stop thinking.',
    questNudge:
      'Return to Spadina’s looming workhouse for the Three of Disks—Works, Mars in Capricorn—where disciplined constructive craft replaces blind, thoughtless toil.',
    dillonAttempt:
      'Dr. Arendt, your concept of natality—every newcomer bearing the power to begin anew—resonates deeply with both Knee-Ache’s Child and Crowley’s Three of Disks—',
    interruption:
      'Hold on—did you seriously let a Harbourfront gull steal half a pickled herring off your coat pocket while we were discussing the vita activa?! Guard your pockets, Dillon!',
    dillonSigh:
      'I lost a pocket snack to a gull during a seminar on civic responsibility. Toronno humbles everyone equally.',
    quote:
      'It was sheer thoughtlessness—something by no means identical with stupidity—that predisposed him to become one of the greatest criminals of that period.',
    quoteAuthor: 'Hannah Arendt (Eichmann in Jerusalem)'
  },
  {
    id: 'wanderer_michel_fou_coat',
    name: 'Michel Fou-Coat',
    title: 'Panoptic Collar-Inspector of Spadina & Queen',
    discipline: 'philosopher',
    parodyOf: 'Michel Fou-Coat',
    district: 'Roncesvalles Ridge',
    pos: { x: -142, z: 30 },
    accentHex: 0xd9384a,
    relatedArcanaId: 'swords_9',
    relatedArcanaName: 'Nine of Swords',
    greeting:
      'Do not turn away—hold your collar open! Notice how Foreman Malachi’s pointed wizard-overgarment stiffens the neck and angles the chin toward the central watch-clock!',
    ramblingTheory:
      'Power does not merely prohibit from a throne; it weaves itself straight into your Spadina lining, your streetcar schedule, and your Disbar notifications! The Citadel’s beam sweeps across Toronno like Bentham’s Panopticon—visibility is a trap, tailor! Soon you police your own stitch-count at three in the morning even when Malachi isn’t looking.',
    questNudge:
      'Descend into Union Crypt for the Nine of Swords—Cruelty, Mars in Gemini—where internalized torment and sleepless self-surveillance rattle like rusted blades.',
    dillonAttempt:
      'Professor Fou-Coat, that internalized panoptic gaze is precisely why Atu XVI and the Nine of Swords must shatter inherited mental cages before—',
    interruption:
      'WAIT—is that a cashmere-blend turtleneck beneath your wizard cloak?! How delightfully bourgeois-disciplinary! Hold still while I sketch the seam geometry for my next Paris lecture!',
    dillonSigh:
      'It is acrylic from a bargain bin on Queen Street, yet somehow my neckwear has become a footnote at the Collège de France.',
    quote:
      'Visibility is a trap.',
    quoteAuthor: 'Michel Fou-Coat (Discipline and Punish: The Birth of the Prison)'
  },

  // =========================================================================
  // IV. OUTER-EDGE PHILOSOPHERS, MYSTICS & HYPNOTISTS (16 — FAR BORDERS)
  // =========================================================================
  {
    id: 'wanderer_plato_play_dough',
    name: 'Plato Play-Dough',
    title: 'Shadow-Cave Lecturer of the Humber Mist',
    discipline: 'philosopher',
    parodyOf: 'Plato',
    district: 'High Park Outer Labyrinth',
    pos: { x: -294, z: -62 },
    accentHex: 0x9c7fd9,
    relatedArcanaId: 'major_9',
    relatedArcanaName: 'The Hermit',
    greeting:
      'Do not wave your brass lantern near that wet cedar trunk, tailor—you are ruining the crisp raccoon silhouettes dancing across the Humber fog-wall!',
    ramblingTheory:
      'Every commuter trapped downtown stares at neon sigils and calls them Reality, like prisoners chained inside a subway tunnel mistaking shadows for Forms! Out here on the western edge, I sculpt pure archetypes out of damp oak-clay: somewhere beyond the clouds shines the Ideal Unfeathered Chicken, of which Kensington poultry is merely a soggy, greasy shadow.',
    questNudge:
      'Walk quietly toward Philosopher’s Walk Cloister for Atu IX, The Hermit—Yod, Virgo—carrying a lone inner lamp past every wall of counterfeit shadows.',
    dillonAttempt:
      'Master Plato, your ascent out of the Cave toward the Sun of the Good mirrors Crowley’s Yod-lamp in Atu IX The Hermit, turning away from—',
    interruption:
      'Wait—are you carrying a notebook of poetry in your coat pocket?! Out! Out of my ideal western republic immediately! Poets stir up the irrational appetites and smudge my wet clay!',
    dillonSigh:
      'Exiled from the Humber borderlands for carrying a damp pocket sonnet. At least Foreman Malachi never banned meter.',
    quote:
      'Wonder is the feeling of a philosopher, and philosophy begins in wonder.',
    quoteAuthor: 'Plato (Theaetetus 155d)'
  },
  {
    id: 'wanderer_aristotle_airy_stroll',
    name: 'Aristotle Airy-Stroll',
    title: 'Peripatetic Taxonomist of High Park Labyrinth Walk',
    discipline: 'philosopher',
    parodyOf: 'Aristotle',
    district: 'High Park Outer Labyrinth',
    pos: { x: -248, z: -124 },
    accentHex: 0xe6b85c,
    relatedArcanaId: 'disks_6',
    relatedArcanaName: 'Six of Disks',
    greeting:
      'Keep walking alongside me, young artisan—my Lyceum refuses to philosophize standing still! Now hand me that brass thimble so I may classify its Four Causes.',
    ramblingTheory:
      'Plato floats off into cloud-forms while neglecting actual Toronno boots! Virtue is a Golden Mean between reckless excess and cowardly deficiency: neither wading chin-deep into Lake Aleister nor whining indoors about damp ankles. Every phenomenon has a Material, Formal, Efficient, and Final Cause—and the Final Cause of a Spadina cloak is clearly to keep midnight mist off a thoughtful neck.',
    questNudge:
      'Walk southeast to St. James Secret Nave and speak with Friar Vau for the Six of Disks—Success, Moon in Taurus—where measured balance turns noble craft into earthly harmony.',
    dillonAttempt:
      'Your eudaimonia through habitual craft fits Tiphareth in Assiah—Six of Disks—where golden equilibrium expresses itself in concrete—',
    interruption:
      'Hold on, slow down half a pace! Your stride is 0.74 metres while mine is 0.68—how can we establish a proper peripatetic Golden Mean if you keep loping ahead like an undisciplined colt?!',
    dillonSigh:
      'Even my walking speed in High Park has failed a Greek ethical treatise.',
    quote:
      'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
    quoteAuthor: 'Will Durant (paraphrasing Aristotle, Nicomachean Ethics II.1)'
  },
  {
    id: 'wanderer_simone_de_bow_voir',
    name: 'Simone de Bow-Voir',
    title: 'Café Existentialist of Humber Mist Pier',
    discipline: 'philosopher',
    parodyOf: 'Simone de Bow-Voir',
    district: 'Humber Mist Pier',
    pos: { x: -294, z: 56 },
    accentHex: 0xd9384a,
    relatedArcanaId: 'wands_queen',
    relatedArcanaName: 'Queen of Wands',
    greeting:
      'Look out across the black western surf, tailor—not a single guild foreman, not a single neon billboard, just honest wind and the freedom to define yourself before sunrise.',
    ramblingTheory:
      'One is not born a Spadina wizard’s tailor; one becomes one through endless memos, pointed hats, and polite obedience! Society hands every dreamer a pre-cut costume and calls it "destiny." Refuse the role, claim ambiguity without flinching, and notice how quickly the red mist parts when you stop apologizing for wanting a life outside the cutting-room.',
    questNudge:
      'Head northeast to the Queen West Velvet Salon and meet Madame Babalon for the Queen of Wands—Water of Fire—who crowns her own flame without asking anyone’s permission.',
    dillonAttempt:
      'Madame, that refusal to live as someone else’s passive object echoes the radiant sovereignty of the Queen of Wands and Thelema’s call to—',
    interruption:
      'Wait—did Jean-Paul send you all the way from Riverdale Viaduct to borrow my spare fountain pen again?! Tell him he left his last two pens in a Café de Flore saucer in 1947!',
    dillonSigh:
      'I trekked three hundred metres west to the Humber pier and somehow inherited a Parisian stationery dispute.',
    quote:
      'One is not born, but rather becomes, a woman.',
    quoteAuthor: 'Simone de Bow-Voir (The Second Sex)'
  },
  {
    id: 'wanderer_franz_gall_bladder',
    name: 'Franz Gall-Bladder',
    title: 'Cranioscopic Mesmer-Mapper of Western Quay',
    discipline: 'hypnotist',
    parodyOf: 'Franz Joseph Gall',
    district: 'Humber Mist Pier',
    pos: { x: -248, z: 94 },
    accentHex: 0x69a8e8,
    relatedArcanaId: 'swords_7',
    relatedArcanaName: 'Seven of Swords',
    greeting:
      'Doff that pointed black hood at once, tailor! My brass calipers are twitching wildly—I suspect you possess an astonishingly swollen Organ of Nocturnal Haberdashery behind the left ear!',
    ramblingTheory:
      'Mesmer-Eyes waved magnets at kidneys while ignoring the twenty-seven unmistakable bumps crowning the human skull! Right above your eyebrow sits the Faculty of Tarot Gematria, and just behind the crown lies the unmistakable ridge of Unfeathered Poultry Appreciation—though I admit half of Vienna laughed until my brass calipers pinched a councillor’s wig.',
    questNudge:
      'Head east to Union Crypt and find Porter Mem the Inverted for the Seven of Swords—Futility, Moon in Aquarius—where over-clever theories scatter effort instead of striking straight.',
    dillonAttempt:
      'Doctor, while modern neuroscience abandoned cranial bumps, your intuition about localized brain functions—and the warning of Seven of Swords against over-clever traps—',
    interruption:
      'Hold still! Stop tilting your head away from the calipers! Is that an enormous bump of Metaphysical Stubbornness, or did you merely walk into a low oak branch in High Park?!',
    dillonSigh:
      'It was a low oak branch, and now it has been solemnly recorded as a phrenological faculty.',
    quote:
      'The brain is the organ of all the propensities, sentiments, and faculties.',
    quoteAuthor: 'Franz Joseph Gall (On the Functions of the Brain)'
  },
  {
    id: 'wanderer_lao_tzu_too',
    name: 'Lao Tzu-Too',
    title: 'Effortless Gate-Keeper of Forest Hill Ravensgate',
    discipline: 'philosopher',
    parodyOf: 'Laozi',
    district: 'Forest Hill Ravensgate',
    pos: { x: -248, z: -196 },
    accentHex: 0x76c48a,
    relatedArcanaId: 'cups_9',
    relatedArcanaName: 'Nine of Cups',
    greeting:
      'Why sprint up the northern escarpment sweating wool and worrying about seventy-eight cards, friend? The water flows downhill without a single committee meeting, and still fills Lake Aleister.',
    ramblingTheory:
      'The Toronno that can be mapped on a clipboard is not the eternal Toronno! Foreman Malachi shouts for twelve hours and produces only torn hems; the sage practices wu wei—unforced action—letting the mist curl, the lantern burn, and the Nine of Cups fill by itself until nothing is left undone.',
    questNudge:
      'Drift southeast down to the Harbourfront Chapel of Shapes & Miracles and visit Dr. Franz-Anton Mesmer-Eyes for the Nine of Cups—Happiness, Jupiter in Pisces—where every chalice overflows effortlessly.',
    dillonAttempt:
      'Master Laozi, Aleister Crowley actually translated the Tao Teh King himself and linked wu wei directly to True Will moving without friction—',
    interruption:
      'Shh! Look—my water-buffalo just sat down squarely across Forest Hill Ravensgate and refuses to budge! Help me coax him off the cobblestones, and stop reciting chapters—he gets drowsy after Verse 12!',
    dillonSigh:
      'Nothing humbles a seeker of enlightenment faster than trying to steer a philosophical buffalo out of an intersection.',
    quote:
      'Nature does not hurry, yet everything is accomplished.',
    quoteAuthor: 'Laozi (Tao Te Ching, traditional rendering)'
  },
  {
    id: 'wanderer_giordano_brew_no',
    name: 'Giordano Brew-No',
    title: 'Infinite-Worlds Cosmologist of Eglinton Astral Terrace',
    discipline: 'philosopher',
    parodyOf: 'Giordano Bruno',
    district: 'Eglinton Astral Observatory',
    pos: { x: -76, z: -236 },
    accentHex: 0xf5c542,
    relatedArcanaId: 'wands_1',
    relatedArcanaName: 'Ace of Wands',
    greeting:
      'Look straight up past the watchtower braziers, tailor! Every pale spark above Eglinton is another sun with its own nocturnal city—perhaps an infinite number of Toronnos, each with slightly drier streets!',
    ramblingTheory:
      'Small-minded scholars lock the universe inside neat crystal shells because infinity terrifies their bookkeeping! With my Ars Memoriae—rotating memory wheels studded with thirty-six decanic images—I hold the entire cosmos inside my skull, and let the Ace of Wands strike like living solar fire through every cramped dogma.',
    questNudge:
      'Travel southeast to the Distillery Alchemical Crucible and visit Ignis the Tax-Exempt Dragon for the Ace of Wands—Root of the Powers of Fire—where Kether’s flame kindles infinite worlds.',
    dillonAttempt:
      'Nolano, your Hermetic memory wheels and fiery cosmological daring foreshadowed both the Golden Dawn and Crowley’s lightning-club in Ace of Wands—',
    interruption:
      'Wait—smell that?! My tin pot of midnight chicory just boiled over onto the brass sextant! Hand me your scarf—no, never mind, it’s covered in red street-slush, I’ll use my sleeve!',
    dillonSigh:
      'A prophet of infinite universes has just scorched his own cuff with burnt chicory on Eglinton Terrace.',
    quote:
      'Thus is the excellence of God magnified and the greatness of his kingdom made manifest; he is glorified not in one, but in countless suns.',
    quoteAuthor: 'Giordano Bruno (On the Infinite Universe and Worlds)'
  },
  {
    id: 'wanderer_gottfried_live_knits',
    name: 'Gottfried Live-Knits',
    title: 'Monadologist & Calculus Duelist of North Yonge',
    discipline: 'philosopher',
    parodyOf: 'Gottfried Wilhelm Leibniz',
    district: 'Eglinton Astral Observatory',
    pos: { x: 40, z: -236 },
    accentHex: 0xb894f6,
    relatedArcanaId: 'disks_10',
    relatedArcanaName: 'Ten of Disks',
    greeting:
      'Cheer up, soaked tailor! By the Principle of Sufficient Reason, this exact ankle-deep crimson Toronno is mathematically proven to be the Best of All Possible Worlds!',
    ramblingTheory:
      'Reality is stitched from countless windowless Monads, each silently mirroring the whole cosmos in pre-established harmony—just like ten glowing coins arranged in the Tree of Life! Even your missed 510 streetcar and cold drumstick are indispensable variables optimizing the grand universal differential equation!',
    questNudge:
      'Walk south to Bay Street’s Obsidian Necropolis and find Broker Peh for the Ten of Disks—Wealth, Mercury in Virgo—where every earthly coin mirrors the Sephirotic harmony of Malkuth.',
    dillonAttempt:
      'Herr Leibniz, your windowless Monads reflecting the entire cosmos recall Crowley’s "Every man and every woman is a star" and the geometric perfection of Ten of Disks—',
    interruption:
      'HOLD EVERYTHING! Did you just mutter "fluxions" under your breath?! No?! Good! Tell Isaac Newton if you spot him near the observatory that my dy/dx notation is vastly cleaner and my wig is objectively grander!',
    dillonSigh:
      'I am freezing at the northernmost edge of the map, and I have been drafted into a seventeenth-century calculus feud.',
    quote:
      'The monads have no windows through which anything may come in or go out.',
    quoteAuthor: 'Gottfried Wilhelm Leibniz (Monadology §7)'
  },
  {
    id: 'wanderer_eliphas_levy_tax',
    name: 'Éliphas Lévy-Tax',
    title: 'Ceremonial Magus of Rosedale Ravine Shadows',
    discipline: 'hypnotist',
    parodyOf: 'Éliphas Lévi',
    district: 'Rosedale Ravine Shadows',
    pos: { x: 202, z: -196 },
    accentHex: 0xe0642c,
    relatedArcanaId: 'major_13',
    relatedArcanaName: 'Death',
    greeting:
      'Halt beside the ravine balustrade, initiate! Observe how the Astral Light pools like dark mercury beneath Rosedale’s stone bridge—ready to obey any sovereign Will that dares command it!',
    ramblingTheory:
      'Before my Dogme et Rituel de la Haute Magie, half of Europe treated the Tarot like a tavern pastime! I revealed the twenty-two Hebrew letters binding the Trumps to the Tree of Life, and explained how Mesmer-Eyes’s fluid is none other than the Azoth—the universal magnetic agent. Remember the fourfold Sphinx: To Know, To Will, To Dare, and To Keep Silent!',
    questNudge:
      'Head southwest to the Lower Don Crimson Canal and speak with Vespera for Atu XIII, Death—Nun, Scorpio—where stale forms shed their husks so new life can rise.',
    dillonAttempt:
      'Abbé Constant, Aleister Crowley literally claimed to be your reincarnation—and refined your Hebrew attributions while keeping your synthesis of Mesmerism and Qabalah—',
    interruption:
      'WAIT—did that brash young Englishman swap my Tzaddi and Heh attributions?! Sacrebleu! Never mind, don’t tell me—my beard is already bristling with Astral Light and the Rosedale owls are staring!',
    dillonSigh:
      'I accidentally sparked a nineteenth-century Tarot attribution scandal on a dark ravine bridge.',
    quote:
      'To attain the Sanctum Regnum, in other words, the knowledge and power of the Magi, there are four indispensable conditions—an intelligence illuminated by study, an intrepidity which nothing can check, a will which cannot be broken, and a prudence which nothing can corrupt and nothing intoxicate. To Know, to Dare, to Will, to Keep Silence.',
    quoteAuthor: 'Éliphas Lévi (Transcendental Magic)'
  },
  {
    id: 'wanderer_gwf_haggle',
    name: 'G.W.F. Haggle',
    title: 'Dialectical Spirit-Watcher of Scarborough Bluffs',
    discipline: 'philosopher',
    parodyOf: 'Georg Wilhelm Friedrich Haggle',
    district: 'Scarborough Bluffs Overlook',
    pos: { x: 294, z: -162 },
    accentHex: 0x7a9cc6,
    relatedArcanaId: 'swords_2',
    relatedArcanaName: 'Two of Swords',
    greeting:
      'Behold the eastern viaduct glowing through the fog, tailor! You are witnessing the World-Spirit (Weltgeist) riding a nocturnal subway car from abstract immediacy into concrete self-consciousness!',
    ramblingTheory:
      'Every contradiction in Toronno sublates itself into a higher unity! Thesis: dry socks. Antithesis: ankle-deep crimson street slush. Synthesis: a philosophically fortified boot that comprehends moisture as a necessary moment of Absolute Spirit! The Owl of Minerva spreads its wings only with the falling of the dusk—which explains why this city has been dusk since 1998.',
    questNudge:
      'Travel southwest to Osgoode Hall of Ma’at and consult Justice Ma’at for the Two of Swords—Peace, Moon in Libra—where opposing blades resolve into higher synthesis.',
    dillonAttempt:
      'Professor Haggle, the reconciliation of opposites into higher equilibrium is the core engine of both Hermetic alchemy and Crowley’s Two of Swords—',
    interruption:
      'Hold on—did you hear barking down by Dupont earlier?! Tell me truthfully: has Schopen-Sigher’s insufferable poodle crossed the Don Ravine?! Look over the parapet and check!',
    dillonSigh:
      'The architect of Absolute Spirit is hiding behind a bluffs lamppost because of a philosophical poodle.',
    quote:
      'The owl of Minerva spreads its wings only with the falling of the dusk.',
    quoteAuthor: 'G.W.F. Haggle (Elements of the Philosophy of Right, Preface)'
  },
  {
    id: 'wanderer_martin_hide_digger',
    name: 'Martin Hide-Digger',
    title: 'Cliff-Edge Ontologist of the Eastern Bluffs',
    discipline: 'philosopher',
    parodyOf: 'Martin Hide-Digger',
    district: 'Scarborough Bluffs Overlook',
    pos: { x: 294, z: -62 },
    accentHex: 0x8d7ae6,
    relatedArcanaId: 'major_16',
    relatedArcanaName: 'The Tower',
    greeting:
      'You stand upon the easternmost clearing of the Bluffs, tailor—thrown into Toronno without having asked to be thrown—yet still gossiping about ordinary beings while forgetting the Question of Being itself!',
    ramblingTheory:
      'When your Spadina sewing needle works smoothly, it is quietly ready-to-hand; only when the thread snaps at 2 a.m. does the needle leap out as starkly present-at-hand and shatter your sleepy absorption in "the They"! So too does this endless red midnight smash our cosy small-talk like Atu XVI, forcing Dasein to face its own authentic horizon.',
    questNudge:
      'Walk southwest to Bay Street’s Obsidian Necropolis and find Broker Peh for Atu XVI, The Tower—Peh, Mars—where the lightning of Shiva’s Eye shatters false shelter.',
    dillonAttempt:
      'Herr Professor, that jarring breakdown of everyday illusion when the false tower collapses mirrors Atu XVI’s fierce awakening—',
    interruption:
      'Stop hyphenating my German nouns with a Canadian accent! You said "Being-in-the-slush" far too casually—one must pause dramatically for four full seconds between every hyphen!',
    dillonSigh:
      'I failed dramatic hyphenation etiquette on the edge of Scarborough Bluffs.',
    quote:
      'Language is the house of Being. In its home human beings dwell.',
    quoteAuthor: 'Martin Hide-Digger (Letter on Humanism)'
  },
  {
    id: 'wanderer_emile_durk_hem',
    name: 'Émile Durk-Hem',
    title: 'Field-Researcher of Collective Effervescence in Leslieville',
    discipline: 'psychologist',
    parodyOf: 'Émile Durkheim',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 244, z: 30 },
    accentHex: 0xc98a3a,
    relatedArcanaId: 'disks_4',
    relatedArcanaName: 'Four of Disks',
    greeting:
      'Stand beside this warm brick kiln for one minute, tailor—I am recording social facts! Notice how even six loud acolytes arguing over lager generate measurable collective effervescence!',
    ramblingTheory:
      'Psychologists blame everything on private neuroses, missing how a city’s shared rituals hold fragile mortals together! When twelve-hour garment shifts tear apart neighbourly solidarity, modern anomie floods the avenues faster than crimson slush—whereas shared sacred symbols fortify the civic square like the four sturdy towers of the Four of Disks.',
    questNudge:
      'Climb northwest to Casa Loma Obsidian Bastion and speak with Archon Tzaddi for the Four of Disks—Power, Sun in Capricorn—where structured order anchors earthly stability.',
    dillonAttempt:
      'Monsieur Durkheim, your distinction between the Sacred and the Profane helps explain why Toronno’s midnight rituals feel so electric inside Chesed’s Four of Disks—',
    interruption:
      'Wait—do not lean on that damp brick wall! I was using those exact chalk tallies to chart eastern-ward solidarity rates, and your wool elbow just erased twelve percent of Leslieville!',
    dillonSigh:
      'I accidentally destabilized an entire sociological dataset with my wet left sleeve.',
    quote:
      'A society is not simply constituted by the mass of individuals who compose it, but above all by the idea which it forms of itself.',
    quoteAuthor: 'Émile Durkheim (The Elementary Forms of the Religious Life)'
  },
  {
    id: 'wanderer_paracelsus_pair_o_cells',
    name: 'Paracelsus Pair-o’-Cells',
    title: 'Loud Alchemical Magnet-Healer of the Ash-Kilns',
    discipline: 'hypnotist',
    parodyOf: 'Paracelsus',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 294, z: 76 },
    accentHex: 0xf29938,
    relatedArcanaId: 'wands_knight',
    relatedArcanaName: 'Knight of Wands',
    greeting:
      'STAND BACK, TAILOR! I just tossed three pompous Galenic medical manuals straight into the Leslieville ash-kiln, and the sparks are leaping like a Knight of Wands!',
    ramblingTheory:
      'Before Mesmer-Eyes ever touched a French salon, I taught Basel that lodestones and human imagination transmit invisible sidereal virtue across distance! Everything is Salt, Sulphur, and Mercury—and remember my golden rule of spagyric medicine: solely the dose determines whether a thing is poison or remedy! One unfeathered drumstick cures midnight gloom; forty-two drumsticks summon gout!',
    questNudge:
      'Head west to the Distillery Alchemical Crucible and visit Ignis the Tax-Exempt Dragon for the Knight of Wands—Fire of Fire—whose alchemical furnace burns stale dogma to ash.',
    dillonAttempt:
      'Doctor Bombastus, your Tria Prima of Salt, Sulphur, and Mercury underpins the entire Hermetic Qabalah and the roaring Fire of Fire in Knight of Wands—',
    interruption:
      'HA! Never call me merely "Doctor"—it is Philippus Aureolus Theophrastus Bombastus von Hohenheim! Say the whole name in one breath without coughing up kiln smoke, lad!',
    dillonSigh:
      'I ran out of oxygen somewhere around "Theophrastus" and now I smell faintly like burnt basil.',
    quote:
      'All things are poison, and nothing is without poison; the dosage alone makes it so a thing is not a poison.',
    quoteAuthor: 'Paracelsus (Third Defense, 1538)'
  },
  {
    id: 'wanderer_marcus_or_really_us',
    name: 'Marcus Or-Really-Us',
    title: 'Stoic Night-Watch Emperor of the Ferry Esplanade',
    discipline: 'philosopher',
    parodyOf: 'Marcus Aurelius',
    district: 'Eastern Ferry Esplanade',
    pos: { x: 202, z: 120 },
    accentHex: 0xd4b46a,
    relatedArcanaId: 'swords_4',
    relatedArcanaName: 'Four of Swords',
    greeting:
      'Steady your lantern against the lake wind, citizen. When you wake before midnight in Toronno, tell yourself: the people I meet tonight will be meddling, loud, damp, and eager to sell me questionable poultry.',
    ramblingTheory:
      'You have power over your mind—not over Lake Aleister’s tide, nor over Foreman Malachi’s overtime bell! Realize this, and you will find calm strength even at the end of a long wet esplanade. The crimson slush impeding your march does not ruin the journey; the impediment to action advances action—what stands in the way becomes the way.',
    questNudge:
      'Walk northwest to Osgoode Hall of Ma’at and consult Justice Ma’at for the Four of Swords—Truce, Jupiter in Libra—where four quiet hilts rest in refuge.',
    dillonAttempt:
      'Emperor Marcus, that inner citadel untouched by external chaos echoes Crowley’s silent stillness in Four of Swords—Jupiter bringing lucid order to—',
    interruption:
      'Wait—please do not read over my shoulder! These Meditations were private journal notes to myself; I never intended half of Toronno’s ferry commuters to quote them on coffee mugs!',
    dillonSigh:
      'Even a Roman emperor gets embarrassed when you peek at his midnight notebook.',
    quote:
      'You have power over your mind—not outside events. Realize this, and you will find strength.',
    quoteAuthor: 'Marcus Aurelius (Meditations)'
  },
  {
    id: 'wanderer_rene_day_carts',
    name: 'René Day-Carts',
    title: 'Methodical Doubter of the Southern Ferry Slip',
    discipline: 'philosopher',
    parodyOf: 'René Day-Carts',
    district: 'Eastern Ferry Esplanade',
    pos: { x: 12, z: 120 },
    accentHex: 0x4c8ca8,
    relatedArcanaId: 'swords_10',
    relatedArcanaName: 'Ten of Swords',
    greeting:
      'Stay right there—wait, ARE you actually standing on the ferry esplanade, or has a mischievous Evil Demon merely painted a damp pointed-hat tailor directly onto my pineal gland?!',
    ramblingTheory:
      'Our senses deceive us constantly—one minute a dark street looks solid, the next minute it is ankle-deep red liquid! Therefore I doubt Lake Aleister, I doubt the Citadel, and I seriously doubt Spadina’s payroll ledger. One solitary bedrock remains indubitable: I doubt, therefore I think, therefore I am—though my toes feel remarkably cold for a purely thinking substance!',
    questNudge:
      'Walk northwest to Philosopher’s Walk Cloister and speak with Herr Zarathustra for the Ten of Swords—Ruin, Sun in Gemini—where relentless doubt cuts every bridge until dawn.',
    dillonAttempt:
      'Monsieur Day-Carts, pushing rational doubt to its absolute razor edge exposes the exact crisis of Ten of Swords—before clear intuition rebuilds—',
    interruption:
      'Hold on! Did the southern ferry bell just clang, or is that the Evil Demon trying to make me miss the 1:15 boat to Centre Island?! Pinch my elbow—no, wait, a demon could fake a pinch too!',
    dillonSigh:
      'I cannot even help a rationalist catch a ferry without getting bogged down in radical skepticism.',
    quote:
      'I think, therefore I am.',
    quoteAuthor: 'René Day-Carts (Discourse on the Method, Part IV)'
  },
  {
    id: 'wanderer_helena_blab_at_sky',
    name: 'Helena Blab-at-Sky',
    title: 'Theosophical Seance-Magnetist of Humber Ferry Pier',
    discipline: 'hypnotist',
    parodyOf: 'Helena Blab-at-Sky',
    district: 'Humber Mist Pier',
    pos: { x: -248, z: 120 },
    accentHex: 0xe8a23a,
    relatedArcanaId: 'cups_princess',
    relatedArcanaName: 'Princess of Cups',
    greeting:
      'Listen! Did you hear that tiny silver bell chime inside the ferry shelter? That is an astral telegram precipitated straight from the Himalayas onto the Humber pier—pay no attention to the loose tram wire overhead!',
    ramblingTheory:
      'Materialist doctors scoff at Mesmer-Eyes’s fluid and call the Akashic Ether a fairy tale! Yet open Isis Unveiled beside Lake Aleister at midnight and you will see one unbroken Secret Doctrine running from ancient Alexandria straight through the Tarot’s Princess of Cups—turning mist into visionary crystal before the skeptics can finish lighting their spectacles.',
    questNudge:
      'Journey northeast to Allan Gardens Hermetic Glass-House and visit Zain & Solve for the Princess of Cups—Earth of Water—drawing clear crystalline forms out of twilight fog.',
    dillonAttempt:
      'Madame Blab-at-Sky, your monumental comparative occultism opened the door for the entire modern Hermetic revival—and the dreamy crystallization of Princess of Cups—',
    interruption:
      'HUSH! Hand me a dry match at once—my rolled cigarette went out in this infernal Lake Aleister breeze, and no Mahatma will precipitate decent commentary while I am out of matches!',
    dillonSigh:
      'I walked to the far southwestern edge of Toronno to meet a grand occult matriarch and ended up acting as a windbreak for her cigarette.',
    quote:
      'There is no religion higher than Truth.',
    quoteAuthor: 'Helena Petrovna Blab-at-Sky (Theosophical Motto)'
  },
  {
    id: 'wanderer_albert_cam_moose',
    name: 'Albert Cam-Moose',
    title: 'Trench-Coated Absurdist of the Southeastern Bluff',
    discipline: 'philosopher',
    parodyOf: 'Albert Cam-Moose',
    district: 'Scarborough Bluffs Overlook',
    pos: { x: 294, z: 120 },
    accentHex: 0x4fa876,
    relatedArcanaId: 'disks_9',
    relatedArcanaName: 'Nine of Disks',
    greeting:
      'You made it all the way to the farthest southeastern corner of Toronno, tailor. No grand cosmic sign waiting here—just black water, wet collar, and the absurd dignity of having walked the whole way.',
    ramblingTheory:
      'The human heart begs the silent midnight sky for tidy explanations, and the sky answers only with drizzle and a passing gull! That collision is the Absurd. Do not surrender to despair or comforting fairy tales; rebel with clear eyes, savour a warm coffee, and recognize that the struggle itself toward the heights is enough to fill a tailor’s heart!',
    questNudge:
      'Walk northwest to Bay Street’s Obsidian Necropolis and find Broker Peh for the Nine of Disks—Gain, Venus in Virgo—where lucid craft harvests real beauty.',
    dillonAttempt:
      'Monsieur Cam-Moose, that defiant lucid joy in the midst of an indifferent cosmos harmonizes unexpectedly with Crowley’s "Existence is pure joy" and Nine of Disks—',
    interruption:
      'Wait—look at your watch, mon ami: is that sunrise peeking past the eastern bluff, or merely a streetcar headlight? Either way, turn up your collar; we must imagine Dillon happy.',
    dillonSigh:
      'Standing at the farthest edge of a massive midnight city with damp ankles—and strangely, I do feel a little happier.',
    quote:
      'The struggle itself toward the heights is enough to fill a man’s heart. One must imagine Sisyphus happy.',
    quoteAuthor: 'Albert Cam-Moose (The Myth of Sisyphus)'
  },

  // =========================================================================
  // V. HOUSEHOLD-NAME PHILOSOPHERS & PSYCHOLOGISTS (10 — OUTER & MID AVENUES)
  // =========================================================================
  {
    id: 'wanderer_socrates_sock_rates',
    name: 'Socrates Sock-Rates',
    title: 'Barefoot Gadfly of Eglinton Astral Terrace',
    discipline: 'philosopher',
    parodyOf: 'Socrates',
    district: 'Eglinton Astral Observatory',
    pos: { x: -20, z: -236 },
    accentHex: 0xe6b85c,
    relatedArcanaId: 'swords_queen',
    relatedArcanaName: 'Queen of Swords',
    greeting:
      'Wait, tailor! Before you wade one step further into this crimson mist, tell me: what IS a dry sock, truly? I claim to know nothing—except that your ankles look thoroughly unexamined.',
    ramblingTheory:
      'Every guild foreman on Spadina boasts that he understands justice, overtime, and wizard tailoring—until I ask three polite questions and he starts waving wool shears! An unexamined midnight is not worth shivering through, yet once we clear away false definitions, the sharp clarity of the Queen of Swords slices clean through every pompous pretense.',
    questNudge:
      'Walk straight south down University to Osgoode Hall of Ma’at and consult Justice Ma’at for the Queen of Swords—Water of Air—whose keen blade strips away every sloppy illusion.',
    dillonAttempt:
      'Master Socrates, your elenchus method of stripping false certainties down to clear vision is practically identical to Crowley’s Queen of Swords removing the mask of—',
    interruption:
      'Hold on—by "mask," do you mean a linen disguise, a theatrical persona, or merely the red mud drying on your chin? Let us define "chin" for the next forty minutes!',
    dillonSigh:
      'I walked all the way up to Eglinton and somehow lost a debate about whether my own chin exists.',
    quote:
      'The unexamined life is not worth living.',
    quoteAuthor: 'Socrates (Plato, Apology 38a)'
  },
  {
    id: 'wanderer_karl_marx_down',
    name: 'Karl Marx-Down',
    title: 'Midnight Garment-Union Agitator of Leslieville',
    discipline: 'philosopher',
    parodyOf: 'Karl Marx',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 244, z: -34 },
    accentHex: 0xd9384a,
    relatedArcanaId: 'disks_7',
    relatedArcanaName: 'Seven of Disks',
    greeting:
      'A spectre is haunting Toronno—the spectre of twelve-hour unpaid wizard-cloak overtime! Put down your brass thimble, comrade Dillon, and inspect who owns the sewing machines!',
    ramblingTheory:
      'Foreman Malachi pays you in damp compliments while selling your midnight velvet shrouds to Bay Street occultists at a four-hundred-percent markup! That is textbook surplus value extraction—turning living tailor-labour into fetishized commodities until every worker stares at the Seven of Disks wondering why the harvest never fills his own bowl.',
    questNudge:
      'Head west to Kensington Wax-Foundry and speak with Dr. Sigmund Jung-Quack for the Seven of Disks—Failure, Saturn in Taurus—learning when stalled labour demands a sharper revolt.',
    dillonAttempt:
      'Herr Marx, your critique of alienated labour hits painfully close to Spadina’s third-floor cutting tables, and in Crowley’s Seven of Disks that Saturnian exhaustion—',
    interruption:
      'Never mind Crowley—have you read Volume Three of my treatise on velvet-cape exchange rates? Wait, why are you backing toward the kiln? Friedrich Engels promised to reimburse my tram fare!',
    dillonSigh:
      'Even in the middle of a mystical apocalypse, somebody in Leslieville wants me to proofread a six-hundred-page pamphlet on cloak economics.',
    quote:
      'The philosophers have only interpreted the world, in various ways; the point, however, is to change it.',
    quoteAuthor: 'Karl Marx (Theses on Feuerbach XI)'
  },
  {
    id: 'wanderer_ivan_pav_loaf',
    name: 'Ivan Pav-Loaf',
    title: 'Streetcar-Bell Conditioning Researcher of Humber Pier',
    discipline: 'psychologist',
    parodyOf: 'Ivan Pav-Loaf',
    district: 'Humber Mist Pier',
    pos: { x: -248, z: 37 },
    accentHex: 0x69a8e8,
    relatedArcanaId: 'cups_6',
    relatedArcanaName: 'Six of Cups',
    greeting:
      'DING-DING! Ah—fascinating! The instant I tapped this salvaged 501 streetcar bell, your shoulders twitched and you glanced around for roasted Kensington poultry!',
    ramblingTheory:
      'People imagine their midnight cravings are grand mystical omens, when ninety percent of Toronno runs on classical conditioning! Pair a distant tram clang with warm gravy scent twelve nights in a row, and soon every soaked pedestrian salivates whenever a church clock strikes—pure reflex arcs masquerading as nostalgia in the Six of Cups.',
    questNudge:
      'Walk east to the Queen West Velvet Salon and meet Madame Babalon for the Six of Cups—Pleasure, Sun in Scorpio—where warm delight wakes deeper than mere reflex.',
    dillonAttempt:
      'Professor Pav-Loaf, distinguishing conditioned reflexes from genuine conscious Will is the exact first hurdle in Crowley’s Yoga and in the radiant warmth of Six of Cups—',
    interruption:
      'DING! Wait—did you just reach for your pocket chicken again?! Don’t move! Let me jot down your exact latency in milliseconds before my fountain pen freezes!',
    dillonSigh:
      'My dignity on Adelaide West has officially been reduced to a salivary latency chart.',
    quote:
      'Do not become a mere recorder of facts, but try to penetrate the mystery of their origin.',
    quoteAuthor: 'Ivan Pav-Loaf'
  },
  {
    id: 'wanderer_abraham_mas_low',
    name: 'Abraham Mas-Low',
    title: 'Pyramid-Builder of Rosedale Ravine Shadows',
    discipline: 'psychologist',
    parodyOf: 'Abraham Maslow',
    district: 'Rosedale Ravine Shadows',
    pos: { x: 104, z: -162 },
    accentHex: 0x76c48a,
    relatedArcanaId: 'cups_10',
    relatedArcanaName: 'Ten of Cups',
    greeting:
      'Hold on, tired tailor—before chasing cosmic self-actualization across Toronno, let us check the bottom tier of your pyramid! Dry socks? No. Warm supper? Barely. Eight hours of sleep? Absolutely not!',
    ramblingTheory:
      'Half the occultists in this city lecture about peak experiences in Kether while forgetting that a shivering garment-worker needs basic physiological shelter and warm tea first! Climb the hierarchy step by step—safety, belonging, esteem—and only then does the Ten of Cups pour out genuine peak fulfillment without collapsing back into soggy misery.',
    questNudge:
      'Head southwest to Queen’s Park and seek the Silent Busker (Hoor-paar-kraat) for the Ten of Cups—Satiety, Mars in Pisces—where every tier of the heart fills to quiet overflow.',
    dillonAttempt:
      'Dr. Maslow, climbing from grounded survival up to self-actualization mirrors the exact ascent from Malkuth to Kether on the Tree of Life, culminating in—',
    interruption:
      'Wait—if the only tool you own is a pointed sewing needle, every cosmic mystery starts looking like an unhemmed cloak! Sit down and eat a snack before you self-actualize into a puddle!',
    dillonSigh:
      'A humanist psychologist in Rosedale just diagnosed my spiritual quest as low blood sugar, and honestly he might be right.',
    quote:
      'What a man can be, he must be. This need we may call self-actualization.',
    quoteAuthor: 'Abraham H. Maslow (A Theory of Human Motivation, 1943)'
  },
  {
    id: 'wanderer_john_lock_smith',
    name: 'John Lock-Smith',
    title: 'Tabula-Rasa Key-Cutter of the Eastern Bluffs',
    discipline: 'philosopher',
    parodyOf: 'John Locke',
    district: 'Scarborough Bluffs Overlook',
    pos: { x: 244, z: -124 },
    accentHex: 0x4fa876,
    relatedArcanaId: 'disks_1',
    relatedArcanaName: 'Ace of Disks',
    greeting:
      'Inspect this fresh sheet of blank chalk-slate, tailor! Nobody is born with innate occult diagrams stamped inside his skull—every single idea enters honestly through soggy boots and open eyes!',
    ramblingTheory:
      'Cartesian dreamers invent innate ideas out of thin air, whereas simple empirical observation settles the matter: primary qualities like puddle depth, secondary qualities like crimson shimmer, and clear personal consent! Mix your honest Spadina labour with a bit of earth, and you earn natural dignity—the very solid root of the Ace of Disks.',
    questNudge:
      'Walk southwest to Queen’s Park and visit the Silent Busker (Hoor-paar-kraat) for the Ace of Disks—Root of the Powers of Earth—where grounded reality takes tangible, unshakeable form.',
    dillonAttempt:
      'Mr. Locke, starting with a clean tabula rasa before inscribing one’s own True Will echoes Crowley’s "Method of Science" and the living disk of the Ace of Disks—',
    interruption:
      'Excuse me—did you lock your sweatshop door before wandering all the way out to Dupont East? No property consent without a sturdy latch, young man—here, buy a brass deadbolt!',
    dillonSigh:
      'An Enlightenment empiricist just tried to sell me a brass deadbolt at one in the morning.',
    quote:
      'No man’s knowledge here can go beyond his experience.',
    quoteAuthor: 'John Locke (An Essay Concerning Human Understanding, Book II)'
  },
  {
    id: 'wanderer_thomas_hob_goblin',
    name: 'Thomas Hob-Goblin',
    title: 'Leviathan-Watcher of the Far Eastern Kilns',
    discipline: 'philosopher',
    parodyOf: 'Thomas Hobbes',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 294, z: -4 },
    accentHex: 0x8d7ae6,
    relatedArcanaId: 'wands_5',
    relatedArcanaName: 'Five of Wands',
    greeting:
      'Look around these dark eastern kilns, tailor: without a mighty civic Leviathan keeping the streetcar schedules, life in midnight Toronno is solitary, poor, nasty, damp, and short!',
    ramblingTheory:
      'Every rival wizard guild thinks it can summon daemons on Dundas without a social contract—pure war of all against all! Watch five hot-tempered magi waving blazing staffs in the Five of Wands, and tell me honestly whether a little sovereign order wouldn’t keep the lampposts upright until sunrise.',
    questNudge:
      'Head straight west along Dundas to Yonge-Dundas Pan-Crossroads and find Barnaby the Pan-Barker for the Five of Wands—Strife, Saturn in Leo—where clashing wills test raw discipline.',
    dillonAttempt:
      'Master Hobbes, while Crowley’s Law of Thelema rejects tyranny, he also warns in the Five of Wands that undisciplined fiery strife burns itself out unless—',
    interruption:
      'AHA! You heard that raccoon hiss behind the brick pile! Without a sovereign covenant, even Leslieville wildlife descends into a state of nature! Stand behind my umbrella!',
    dillonSigh:
      'The author of Leviathan is currently negotiating a social contract with an unimpressed Leslieville raccoon.',
    quote:
      'And the life of man, solitary, poor, nasty, brutish, and short.',
    quoteAuthor: 'Thomas Hobbes (Leviathan, Chapter XIII)'
  },
  {
    id: 'wanderer_niccolo_machi_velvet',
    name: 'Niccolò Machi-Velvet',
    title: 'Florentine Cloak-Strategist of Eastern Harbour',
    discipline: 'philosopher',
    parodyOf: 'Niccolò Machiavelli',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 244, z: 94 },
    accentHex: 0xc73a32,
    relatedArcanaId: 'swords_5',
    relatedArcanaName: 'Five of Swords',
    greeting:
      'Ah, a Spadina tailor with dust on his knees and seventy-eight cards to claim! Tell me, young prince: is it better for an initiate to be loved by Foreman Malachi, or feared by Bay Street?',
    ramblingTheory:
      'Naive idealists study how Toronno ought to behave and immediately lose their boots in a storm-drain! A shrewd strategist watches how fortune actually shifts—combining the lion’s nerve with the fox’s cunning—so he never falls into the hollow, spiteful trap of the Five of Swords.',
    questNudge:
      'Travel northwest to Yonge-Dundas Pan-Crossroads and challenge Barnaby the Pan-Barker for the Five of Swords—Defeat, Venus in Aquarius—outsmarting spiteful games before they trap you.',
    dillonAttempt:
      'Signor Machiavelli, your pairing of virtù and fortuna resembles how an adept meets Venus in Aquarius—Five of Swords—with cold realism rather than self-pity—',
    interruption:
      'Hush! Never explain your stratagem aloud within earshot of harbour gulls! One of those birds works for the Medici—or possibly City Hall licensing!',
    dillonSigh:
      'Now I have to wonder whether the seagulls on Eastern Harbourfront are Florentine informants.',
    quote:
      'It is much safer to be feared than loved, if one of the two must be wanting.',
    quoteAuthor: 'Niccolò Machiavelli (The Prince, Chapter XVII)'
  },
  {
    id: 'wanderer_jean_jacques_rou_socks',
    name: 'Jean-Jacques Rou-Socks',
    title: 'Noble-Wanderer of the Outer Humber Woods',
    discipline: 'philosopher',
    parodyOf: 'Jean-Jacques Rousseau',
    district: 'High Park Outer Labyrinth',
    pos: { x: -294, z: -162 },
    accentHex: 0x76c48a,
    relatedArcanaId: 'cups_2',
    relatedArcanaName: 'Two of Cups',
    greeting:
      'Man is born barefoot and free—and everywhere in Toronno he is stuffed into damp velvet wizard-overgarments! Come smell the wet pine needles out here past High Park!',
    ramblingTheory:
      'The moment the first Bay Street broker fenced off a dry sidewalk and shouted "This puddle is mine!" civilization went sideways! Return to honest feeling, simple fellowship, and the General Will—where two unpretentious chalices meet without vanity in the Two of Cups.',
    questNudge:
      'Walk southeast to Trinity Birch-Hollow and meet Sister Daleth of the White Birches for the Two of Cups—Love, Venus in Cancer—where unforced harmony unites two open hearts.',
    dillonAttempt:
      'Monsieur Rousseau, that unspoiled natural union under Venus in Cancer matches Crowley’s Two of Cups—pure harmonic attraction before civic pride—',
    interruption:
      'Wait—why are you wearing a pocket watch?! Toss that tyrannical brass contraption into the Humber mist! Natural human beings tell time strictly by how hungry their stomach feels!',
    dillonSigh:
      'If I throw away my pocket watch, Foreman Malachi will dock my pay until the next glacial epoch.',
    quote:
      'Man is born free, and everywhere he is in chains.',
    quoteAuthor: 'Jean-Jacques Rousseau (The Social Contract, Book I, Ch. 1)'
  },
  {
    id: 'wanderer_voltaire_volt_air',
    name: 'Voltaire Volt-Air',
    title: 'Razor-Tongued Coffee Satirist of Humber Promenade',
    discipline: 'philosopher',
    parodyOf: 'Voltaire',
    district: 'High Park Outer Labyrinth',
    pos: { x: -294, z: -4 },
    accentHex: 0xf5c542,
    relatedArcanaId: 'swords_knight',
    relatedArcanaName: 'Knight of Swords',
    greeting:
      'Good evening, my damp friend! Have you met that fellow Leibniz up on Eglinton claiming this ankle-deep crimson flood is the "Best of All Possible Worlds"? I laughed so hard I spilled my fortieth espresso!',
    ramblingTheory:
      'Pompous metaphysicians build paper castles while real tailors ruin their shoes! Give me clear satire, swift wit like the Knight of Swords, and practical sanity: stop worshiping every solemn occult brochure on Bay Street and remember to cultivate your own little garden.',
    questNudge:
      'Head southeast to Harbourfront and ascend The Citadel to meet Brother Tahuti for the Knight of Swords—Fire of Air—whose swift, fearless wit slices straight through solemn nonsense.',
    dillonAttempt:
      'Monsieur Voltaire, Crowley actually loved puncturing pompous occultists with razor satire too—especially in The Book of Lies, matching the lightning rush of Knight of Swords—',
    interruption:
      'Splendid! Though if you quote one more Latin motto before fetching me a forty-first cup of black coffee, I shall publish a devastating three-act farce starring your pointed hat!',
    dillonSigh:
      'Threatened with immortal French theatrical mockery on Dundas West before two in the morning.',
    quote:
      'We must cultivate our garden.',
    quoteAuthor: 'Voltaire (Candide, Chapter 30)'
  },
  {
    id: 'wanderer_jean_pia_jet',
    name: 'Jean Pia-Jet',
    title: 'Developmental Stage-Mapper of Rosedale Ridge',
    discipline: 'psychologist',
    parodyOf: 'Jean Piaget',
    district: 'Rosedale Ravine Shadows',
    pos: { x: 244, z: -196 },
    accentHex: 0xf29938,
    relatedArcanaId: 'wands_princess',
    relatedArcanaName: 'Princess of Wands',
    greeting:
      'Aha! Watch closely, tailor: I am pouring this crimson rainwater from a wide tin bucket into a tall glass vial—tell me, does the tall vial now hold MORE liquid, or the exact same amount?',
    ramblingTheory:
      'Every apprentice mind grows in distinct stages—sensorimotor, preoperational, concrete, and formal operational—by assimilating surprises and accommodating new patterns! Watch how the Princess of Wands leaps out of stale habits into bright, fearless discovery whenever an old mental schema cracks open.',
    questNudge:
      'Head southwest to Allan Gardens Hermetic Glass-House and visit Zain & Solve for the Princess of Wands—Earth of Fire—where fresh, fearless curiosity sparks new mastery.',
    dillonAttempt:
      'Professor Piaget, your cycle of assimilation and accommodation is basically how an initiate integrates each Tarot Atu—turning raw wonder in the Princess of Wands into—',
    interruption:
      'Wait—I just tucked your brass thimble behind my scarf! Do you still believe the thimble exists even though you can’t see it? Excellent—object permanence confirmed at age twenty-something!',
    dillonSigh:
      'Congratulations to me: I just passed an infant object-permanence test in Rosedale.',
    quote:
      'Intelligence is what you use when you don’t know what to do.',
    quoteAuthor: 'Jean Piaget'
  },
  {
    id: 'wanderer_neil_old',
    name: 'Neil Old',
    title: 'Nostalgic Flannel Folk-Bard of High Path West',
    discipline: 'musician',
    parodyOf: 'Neil Young',
    district: 'High Path Oak Canopy',
    pos: { x: -214, z: 30 },
    accentHex: 0xd99b43,
    relatedArcanaId: 'major_18',
    relatedArcanaName: 'The Moon',
    greeting:
      'Old man, take a look at this street, tailor. Back in the old days before every kid stared at glowing glass, you walked down by the river under a proper Harvest Moon and nobody compressed the chords into tin cans!',
    ramblingTheory:
      'Everything was better After the Gold Rush, I tell you! People had a Heart of Gold, guitars actually rattled the drywall, and you could stay Rockin’ in the Free World till your harmonica rack rusted shut. Now? Every Cinnamon Girl on Queen-Hex listens to flat digital streams! Hey Hey, My My, rust never sleeps, and neither do the kids yelling outside my porch at 3:33 AM.',
    questNudge:
      'I do not care about your Tarot errands, kid, though if you are wandering out into the black you might as well keep your boots dry.',
    dillonAttempt:
      'Wait, Neil Old, you actually sound like you have forty years of great analog guitar stories, and speaking of Harvest Moon...',
    interruption:
      'Keep on rockin’ somewhere quieter, kid! Back in seventy-two you could hear a single acoustic chord echo all the way from Massey Hall to Lake Aleister without a single streetcar squeaking over the bridge!',
    dillonSigh:
      'He just complained about digital compression for three minutes straight using nine of his own song titles and refused to let me finish a single sentence.',
    quote: 'It is better to burn out than to fade away.',
    quoteAuthor: 'Neil Old (Queen-Hex West Porch Commentary)'
  },
  {
    id: 'wanderer_hurry',
    name: 'Hurry (Geddy Ley-Line)',
    title: 'Prog-Rock 7/8 Time-Keeper of River-Veil & Dan-Fourth',
    discipline: 'musician',
    parodyOf: 'Rush',
    district: 'River-Veil & Dan-Fourth Overlook',
    pos: { x: 150, z: -60.4 },
    accentHex: 0xe85a4f,
    relatedArcanaId: 'major_10',
    relatedArcanaName: 'Fortune',
    greeting:
      'Hold it, Working Man! Do you realize how much better the Spirit of Radio used to be back in 2112, I mean back in seventy-six?! Nowadays nobody even has the patience for a nineteen-minute bass solo in seven-eight time!',
    ramblingTheory:
      'Look around these Subdivisions, tailor! Used to be a modern-day warrior like Tom Sawyer could Fly by Night out of YYZ with a wall of analog synthesizers and Moving Pictures on the tour bus! Everyone back then was Closer to the Heart and respected real Freewill! Now you step into the Limelight on Yonge-Aeon for five seconds and people ask why your intro is longer than twelve bars!',
    questNudge:
      'No mystical riddles from me, friend. Just go appreciate a decent snare drum before the young folks replace it with a metronome app.',
    dillonAttempt:
      'Honestly, Hurry, odd time signatures and a twenty-minute epic about temples of Syrinx sound right up Toronno’s alley...',
    interruption:
      'Shh! Hear that streetcar clattering down Yonge? Da-da-DUM, da-da-DUM-da-DUM! That is Morse code for YYZ! Even the old streetcars had better rhythm in the eighties!',
    dillonSigh:
      'He is now air-drumming a triple-meter polyrhythm against a damp mailbox and muttering about luggage tags.',
    quote: 'If you choose not to decide, you still have made a choice.',
    quoteAuthor: 'Hurry (Yonge-Aeon Acoustic Nostalgia)'
  },
  {
    id: 'wanderer_glenn_ghoul',
    name: 'Glenn Ghoul',
    title: 'Mittened Counterpoint Hermit of The Ankh-Ex',
    discipline: 'musician',
    parodyOf: 'Glenn Gould',
    district: 'The Ankh-Ex & Du-Pontiff Ridge',
    pos: { x: -124, z: -124 },
    accentHex: 0x8fb4d8,
    relatedArcanaId: 'major_9',
    relatedArcanaName: 'The Hermit',
    greeting:
      'Brrr! Do NOT shake my hand, tailor, my wool mittens stay on even in July! Everything was infinitely better back in 1955 when a civilized fellow could record the Goldberg Variations in absolute silence without coughing audiences ruining the counterpoint!',
    ramblingTheory:
      'Back in the old days, we understood The Idea of North and the Solitude Trilogy! You sawed four inches off a folding chair, hunched over a Well-Tempered Clavier, hummed happily through your nose, and spliced magnetic tape by hand until the Art of Fugue shone like frost! Today? Dreadful live concerts everywhere! Not one soul respects a proper Italian Concerto or a crisp Partita played at 2:00 AM over the telephone!',
    questNudge:
      'Do not mind my humming, tailor. If you value acoustic sanity, stay out of drafty concert halls and cherish a warm wool scarf.',
    dillonAttempt:
      'Maestro Ghoul, your 1981 Goldberg Variations actually sound incredible when walking through quiet Bloo-Ur drizzle...',
    interruption:
      'Hmph! The 1955 tempo was brisker, the 1981 tempo was wiser, and NEITHER required standing outdoors in a damp breeze listening to modern streetcars clatter out of tune in B-flat! Good night!',
    dillonSigh:
      'He just sat down on an invisible fourteen-inch chair in two wool coats and started humming a four-voice fugue through his nose.',
    quote: 'The purpose of art is not the release of a momentary ejection of adrenaline but rather the gradual, lifelong construction of a state of wonder and serenity.',
    quoteAuthor: 'Glenn Ghoul (Bloo-Ur Midnight Tape Splice)'
  },
  {
    id: 'wanderer_the_workds',
    name: 'The Workds',
    title: 'Crimson-Shaded After-Hours Crooner of Eastern Quay',
    discipline: 'musician',
    parodyOf: 'The Weeknd',
    district: 'Chalk-Town & Eastern Quay',
    pos: { x: 150, z: 76 },
    accentHex: 0xd9385a,
    relatedArcanaId: 'major_17',
    relatedArcanaName: 'The Star',
    greeting:
      'Ooh, tailor, Save Your Tears for another block. Back in the old House of Balloons days, this city knew how to do After Hours right—before I finally dropped my whole dark habit of injecting copium and herojuice! Look at these Blinding Lights now, half the streetlamps are flickering in the wrong shade of crimson!',
    ramblingTheory:
      'I swear, we are Out of Time and nobody remembers how smooth Toronno used to feel! Back then I was injecting copium and herojuice between studio sessions just to chase that 3:33 AM fog—dropped the habit clean, though, strictly herbal tea and reverb now! Used to be a Starboy could drift down from The Hills playing Wicked Games until you Can’t Feel My Face from the Lake Aleister wind, spinning Dawn FM with real analog echo. Now everybody just complains about damp socks and forgets the vibe!',
    questNudge:
      'I got zero advice for your quest, man. I am just standing under this red glow reminiscing about better mixtapes.',
    dillonAttempt:
      'Wait, The Workds, wearing dark sunglasses at 3:33 AM in eternal crimson night is honestly a bold commitment...',
    interruption:
      'Shades stay on even in the mist, baby! I would Die For You if you could bring back that 2011 Queen West synth haze. Until then, let me brood by this puddle in peace!',
    dillonSigh:
      'I think he just hit a crisp falsetto note at a parked streetcar and blamed modern Toronno for ruining his reverb.',
    quote: 'I said, ooh, I am blinded by the lights.',
    quoteAuthor: 'The Workds (Astral Front 3:33 AM Lament)'
  },
  {
    id: 'wanderer_hairy_magg',
    name: 'Hairy Magg',
    title: 'Off-the-Dome Freestyle Virtuoso of Runes-Valles West',
    discipline: 'musician',
    parodyOf: 'Harry Mack',
    district: 'Runes-Valles & Western Junction',
    pos: { x: -168, z: 56 },
    accentHex: 0xf5b841,
    relatedArcanaId: 'major_1',
    relatedArcanaName: 'The Magus',
    greeting:
      'Yo! Step up to the streetlight, tailor, love that pointed brim! Hairy Magg on Runes-Valles keeping every cadence trim! While 6ixxer the Drake sits pouting on the Citadel’s wet rim, toss me any wild word you got — I’ll flip it on a whim!',
    ramblingTheory:
      'Listen, bro, I never write a single line ahead of time — I catch the crimson raindrops and I weave ’em into rhyme! 6ixxer the Drake plays forty-minute ballads on King Sol patios until the crowd bolts for the five-oh-four and leaves him in the snow! One bassline rolls from Kendrix off Lake Aleister’s foam, and 6ixxer shuts off the Citadel lights and hides inside the dome! Me? Pure love, pure joy, no ego on the lane — give me your strangest occult nouns and watch me spark the rain!',
    questNudge:
      'Keep your phone’s Thelemapedia ready when the riddles bite, visit all twelve bookstores while the Quiet Shelf is light, ascend XXI to Zero till the Queen’s Park Tree burns bright — and grab some Staple Greens if curst tomatoes dim your stride tonight!',
    dillonAttempt:
      'Wait — you really want ANY word from my strange Thelema stack? Like Abrahadabra, Qliphoth, or Choronzon right off the back?',
    interruption:
      'OH! You brought me Qliphoth, Choronzon, and Abrahadabra too?! My man, your vocabulary’s wild, I’m hyping up for you! Don’t stop now — toss a cue and let the endless freestyle flow, I got fifty-plus fresh verses ready right here in the glow!',
    dillonSigh:
      'For the first time all night, somebody actually got excited about my esoteric vocabulary — and turned it into a joy-filled masterclass without missing a single beat.',
    quote: 'Toss me three strange syllables straight from your occult tome, and watch me paint a masterpiece right here off the dome!',
    quoteAuthor: 'Hairy Magg (Adel-Aiwass Midnight Cypher)'
  },
  {
    id: 'wanderer_non_fisherman',
    name: 'Barnaby Unhooked',
    title: 'Dedicated Non-Fisherman of Lake Aleister Pier',
    discipline: 'philosopher',
    parodyOf: 'The Non-Fishing Angler',
    district: 'Harbour-Veil Black Quay',
    pos: { x: 12, z: 137.6 },
    accentHex: 0x7cb8d6,
    relatedArcanaId: 'major_12',
    relatedArcanaName: 'The Hanged Man',
    greeting:
      'Evening, neighbour. Careful near the planks, you will disturb the slack in my line. Oh, do not worry about the fish down there, I am strictly non-fishing. No hook, no bait, just plain string in Lake Aleister so nobody gets hurt.',
    ramblingTheory:
      'Non-fishing requires the complete apparatus of fishing so that the absence of the hook carries genuine structural weight.',
    questNudge:
      'Just watch the dark water off the pier and appreciate a line with zero hooks attached.',
    dillonAttempt:
      'Wait, so why bring the entire rod, reel, and twelve-pocket vest out here at 3:33 AM?',
    interruption:
      'Without the rod it would merely be loitering! With the rod and no hook, it is principled non-fishing!',
    dillonSigh:
      'He is holding sixteen feet of empty nylon into Lake Aleister and keeping a written ledger of zero bites per hour.',
    quote: 'No bribes, no barbs, no hidden terms and conditions.',
    quoteAuthor: 'Barnaby Unhooked (Lake Aleister Central Pier)'
  },
  {
    id: 'wanderer_andy_ryan',
    name: 'Andy Ryan',
    title: 'Landlord Extraordinaire & Hardcore Objectivist of Spad-Aina',
    discipline: 'philosopher',
    parodyOf: 'Anny Rant',
    district: 'Spad-Aina Garment Abyss',
    pos: { x: -62, z: 56.5 },
    accentHex: 0xd8a84c,
    relatedArcanaId: 'major_15',
    relatedArcanaName: 'The Devil',
    greeting:
      'Do not lean on my brick facade unless you are signing a commercial lease, kid! I am Andy Ryan, Landlord Extraordinaire. Show me $120 in cold, rational self-interest if you want the brass key to that vacant Spad-Aina storefront!',
    ramblingTheory:
      'Manners are a collective scam invented by second-handers to shrink prime movers down to teacup size!',
    questNudge:
      'Earn $120 CAD with zero handouts and pay the initial rent on the vacant Spad-Aina storefront.',
    dillonAttempt:
      'Look, Mr. Ryan, I really just wanted to ask if the radiator works and then walk down Queen Street...',
    interruption:
      'Oh no you do not! "Utilities included" is the battle cry of looters! Stand right here while I explain why A equals A!',
    dillonSigh:
      'I cannot escape this man. Every polite goodbye triggers another twenty-minute lecture about railroads and bad manners.',
    quote: 'A is A, rent is $120, and politeness is a second-hander tax.',
    quoteAuthor: 'Andy Ryan (Spad-Aina Sidewalk Sermon)'
  }
];

const MYHAT_MYCANDY_WANDERER: ExtraWanderer = {
  id: MYHAT_MYCANDY_ID,
  name: 'Myhat Mycandy',
  title: 'Super-Rare Wandering Oracle of Stillness & Independence',
  discipline: 'philosopher',
  parodyOf: 'Mahatma Gandhi',
  district: MYHAT_SPAWN_SPOTS[5].district,
  pos: { x: MYHAT_SPAWN_SPOTS[5].x, z: MYHAT_SPAWN_SPOTS[5].z },
  accentHex: 0xf2d194,
  relatedArcanaId: 'major_9',
  relatedArcanaName: 'The Hermit',
  greeting: MYHAT_FIRST_GREETING,
  ramblingTheory:
    'True independence begins the instant you decline to hurry through another person’s storm. Sit quietly beside the crimson rain and watch how quickly empires lose their balance.',
  questNudge:
    'Ask not where the next card hides—stand completely still and let the city forget it was chasing you.',
  dillonAttempt:
    'Wait—your serenity feels eerily like Crowley’s Harpocrates, the Lord of Silence in Atu 0, except far calmer...',
  interruption:
    'Quiet, dear stranger—perhaps we have never met, and perhaps silence itself is the finest form of passive resistance.',
  dillonSigh:
    'He somehow answered every question I asked without answering a single one, and now I feel weirdly peaceful.',
  quote: 'True freedom arrives quietly, one unhurried footstep at a time.',
  quoteAuthor: 'Myhat Mycandy (Drifting Oracle of Toronno)'
};

export const EXTRA_WANDERERS: ExtraWanderer[] = [
  ...BASE_EXTRA_WANDERERS,
  ...FAMOUS_NPCS_EXPANDED,
  ...BILLIONAIRE_WANDERERS,
  ...NOBLE_WANDERERS,
  MYHAT_MYCANDY_WANDERER
];

// These passers-by have no card, quest or reward. Only the street roster
// includes them, so old hint pools and archive indices retain their order.
export const STREET_WANDERERS = [
  ...EXTRA_WANDERERS,
  ...ZEN_MASTERS.map(m=>({...m,title:'Zen Master',discipline:'zen' as const})),
  stephen
];
export type StreetWanderer = typeof STREET_WANDERERS[number];
