/**
 * Myhat Mycandy — Super-Rare Wandering Ascetic Oracle of Toronno
 *
 * A playful, affectionate Mahatma Gandhi parody who appears at one quiet corner of
 * Toronno at a time, speaks with serene vagueness of calm independence, inner freedom,
 * and gentle passive resistance against the crimson fog, knows *everything* about all
 * eight tribes of Toronno while refusing to take a hurried stance, and—upon every
 * subsequent encounter—deadpan pretends he has never laid eyes on Dillon in his life
 * before drifting softly away into golden dust.
 */

export const MYHAT_MYCANDY_ID = 'wanderer_myhat_mycandy' as const;

export interface MyhatSpawnSpot {
  id: string;
  label: string;
  district: string;
  x: number;
  z: number;
}

/**
 * Ten quiet, atmospheric corners across Toronno, each strictly verified clear of all
 * 8 streetcar rail corridors (>= 12 units), all buildings, shops, gothic spires,
 * wanderers, and outdoor NPCs, and inside x in [-310, 310], z in [-240, 130].
 */
export const MYHAT_SPAWN_SPOTS: MyhatSpawnSpot[] = [
  {
    id: 'queens_pentacle_alcove',
    label: "Quiet Cedar Alcove by Queen's Pentacle Park",
    district: "Queen's Pentacle Park",
    x: -30,
    z: -26
  },
  {
    id: 'harbour_seawall_pier',
    label: 'Lake Aleister Seawall Meditating Pier',
    district: 'Harbour-Veil Black Quay',
    x: -6,
    z: 126
  },
  {
    id: 'trinity_birch_glade',
    label: 'White Birch Glade of Trinitarian Hollow',
    district: 'Trinitarian Birch Hollow',
    x: -94,
    z: 36
  },
  {
    id: 'philosophers_cloister_nook',
    label: "Flagstone Nook of Philosopher's Cloister",
    district: "Philosopher's Cloister & Old Collegium",
    x: -34,
    z: -64
  },
  {
    id: 'alembic_brick_archway',
    label: 'Warm Brick Archway of the Alembic Ward',
    district: 'Alembic Alchemical Ward',
    x: 114,
    z: 64
  },
  {
    id: 'high_path_oak_clearing',
    label: 'Mossy Oak Clearing of High Path Canopy',
    district: 'High Path Oak Canopy',
    x: -222,
    z: -26
  },
  {
    id: 'casa_lumina_balustrade',
    label: 'Fog-Balustrade below Casa Lumina Ridge',
    district: 'Casa Lumina Obsidian Bastion',
    x: -82,
    z: -104
  },
  {
    id: 'rosicrucian_ravine_bridge',
    label: 'Lantern Footbridge of Rosicrucian-Dale Ravine',
    district: 'Rosicrucian-Dale Valley Shadows',
    x: 162,
    z: -212
  },
  {
    id: 'lesser_veil_kiln_verge',
    label: 'Quiet Ash-Kiln Herb Verge',
    district: 'Lesser-Veil Ash Kilns',
    x: 238,
    z: 10
  },
  {
    id: 'bleaches_driftwood_shore',
    label: 'Misty Driftwood Verge of The Bleaches',
    district: 'The Bleaches & Ash-Bridges Boardwalk',
    x: 298,
    z: 88
  }
];

export const MYHAT_FIRST_GREETING: string =
  'Peace to your soaked boots, gentle tailor. I am Myhat Mycandy—merely a quiet walker who declined to hurry when the crimson fog rolled off Lake Aleister. They tell me every tower in Toronno demands your haste, your rent, or your allegiance, yet notice how softly the drizzle falls when one simply refuses to argue with a cloud. True independence begins the moment a citizen declines to jog after a streetcar that is already late. Ask me of any tribe in this damp metropolis, if you wish, and we shall consider them without raising our voices.';

export const MYHAT_AMNESIA_GREETINGS: string[] = [
  'Ah, a completely unfamiliar gentleman in a drenched velvet hat—surely we have never spoken before in this lifetime, nor ten minutes ago near the harbour! Welcome, total stranger; your brass thimble has a remarkably original glint.',
  'Forgive me, brand-new acquaintance, you look remarkably like no one I have ever met, though your coat does smell faintly of someone I definitely did not just vanish from in a puff of saffron dust.',
  'Oh! A fresh face entirely unknown to my spectacles! How delightful to meet a tailor for the very first time today—again—without any prior acquaintance whatsoever. Do not mind the gold dust on my shoulder; it is merely atmospheric pollen.',
  'Namaste, mysterious pedestrian whom I am encountering for the inaugural occasion in all of Toronno history. Why do you look at me as though I left you standing by a damp curb three blocks ago? Surely that was some other serenely bald sage in ivory khadi.',
  'Welcome, utterly novel citizen! I have an impeccable memory for every faction, price, and secret across all forty districts of Toronno, yet curiously I possess zero recollection of ever having seen your exact damp lapel before. How liberating!',
  'Good evening, unintroduced traveller! Do people often tell you that you resemble a tired apprentice I have never spoken to? Never mind—freedom from expectation begins with pretending every conversation is our first.',
  'Blessings upon this wholly unprecedented meeting, dear stranger. You seem about to say we spoke near the birch trees, which is fascinating, because I practice strict non-attachment to appointments I dissolved out of.',
  'Ah—someone I certainly do not recognize from any earlier street corner! Let us greet one another with the crisp innocence of two strangers who have never discussed Toronno’s billionaires, nobles, or radish prices in our lives.',
  'Peace to you, enigmatic newcomer with suspiciously familiar wet shoes. My spectacles are terribly fogged by Lake Aleister, and besides, remembering a friend too firmly is only a step away from scheduling a meeting.',
  'What a rare coincidence to meet a completely unknown tailor at this exact tranquil spot! If you feel a faint déjà vu, simply sit peacefully with it until it realizes it has no legal authority over your evening.'
];

export const MYHAT_VANISH_LINES: string[] = [
  'Now, if you will excuse me, I hear a bench in another district needing nobody to sit on it in a hurry. Remain calmly independent, dear stranger—and watch how gently I decline to remain here.',
  'A wise guest leaves before the crimson drizzle learns his forwarding address. Walk softly, tailor; I shall now disperse into polite golden dust.',
  'Our words have ripened like quiet figs. Do not rush after the next lantern—simply let me drift into the mist as though we were never properly introduced.',
  'Remember: no fog, no foreman, and no streetcar schedule can hurry a soul that declines to check its watch. Farewell, wholly unfamiliar friend.',
  'The breeze from Lake Aleister is calling me elsewhere—perhaps nowhere in particular, which is my favourite borough. Keep your thread unknotted and your spirit unbothered.',
  'I must go practice sitting undisturbed beside a different lamppost. Should you ever meet a bespectacled sage who looks just like me, do introduce yourself from scratch.'
];

export type ToronnoTribeId =
  | 'philosophers'
  | 'psychologists'
  | 'musicians'
  | 'clerks'
  | 'billionaires'
  | 'nobles'
  | 'keepers'
  | 'locals';

export interface MyhatTribeOracle {
  id: ToronnoTribeId;
  label: string;
  icon: string;
  dillonQuestion: string;
  myhatOpinion: string;
  passiveResistanceTip: string;
  dillonReaction: string;
}

export const MYHAT_TRIBE_ORACLES: MyhatTribeOracle[] = [
  {
    id: 'philosophers',
    label: 'The Philosophers',
    icon: '📜',
    dillonQuestion:
      'What do you make of all these philosophers—Diogenes, Immanuel Can’t, Friedrich Knee-Ache, Jean-Paul Sar-Tram—arguing on every wet corner of Toronno?',
    myhatOpinion:
      'Ah, the dear dialecticians of Philosopher’s Cloister and Bloo-Ur. They carry entire libraries inside their damp coats and can prove in fourteen syllogisms that a puddle both exists and is a bourgeois illusion, yet they still step squarely into it. Some say they are deeply wise; others say they are merely pacing in circles until supper—and both views possess a soothing half-truth.',
    passiveResistanceTip:
      'When a philosopher corners you with a three-hour critique of Pure Reason, simply nod with serene warmth, offer him a silent pause, and decline to supply a counter-premise. Without an opponent, even the fiercest dialectic gently sits down on a curb and rests.',
    dillonReaction:
      'That is somehow both the vaguest and the most useful advice anyone has ever given me about escaping Immanuel Can’t on Bloo-Ur Street.'
  },
  {
    id: 'psychologists',
    label: 'The Psychologists & Hypnotists',
    icon: '🌀',
    dillonQuestion:
      'Every second alleyway has a hypnotist or psychologist—Mesmer-Eyes, Sigmund Frayed, Carl Hung-Up—trying to magnetize my left kidney or diagnose my hat. What is their deal?',
    myhatOpinion:
      'Such earnest cartographers of the invisible mind! One waves a lilac cape by the ferry pier to align your Universal Fluid; another gazes at your wet velvet brim and mutters softly about archetypes and repressed laundry. Whether they cure the soul or merely give the crimson fog a Latin nickname is a delicate question best left pleasantly unanswered.',
    passiveResistanceTip:
      'Practice calm cognitive independence: do not fight the pendulum, and do not stare into it either—merely admire the brass chain as an ordinary piece of hardware until the hypnotist grows sleepy himself.',
    dillonReaction:
      'I just realized I could have ended four separate lectures from Dr. Mesmer-Eyes simply by asking where he buys his lamp oil.'
  },
  {
    id: 'musicians',
    label: 'The Musicians & Rappers',
    icon: '🎵',
    dillonQuestion:
      'Between Neil Old, Glenn Ghoul, Hurry, Hairy Magg freestyling in the mist, and 6ixxer the Drake perched up on the Citadel rim—what do you hear in Toronno’s music?',
    myhatOpinion:
      'Toronno hums with many tempos, friend. One notices the unhurried joy of Hairy Magg’s steady eighty-seven-beat cadence—a man who rhymes cleanly from the heart without asking the whole skyline to bow—alongside Glenn Ghoul humming gently to himself in his overcoat, and, far overhead on the Citadel rim, 6ixxer the Drake polishing a remarkably loud opinion of his own echo. Music is neither triumph nor feud; it is merely breath refusing to stay indoors.',
    passiveResistanceTip:
      'Honour the joyful beat by tapping one unhurried heel in peace, while passively allowing boastful rooftop egos to shout into the clouds until the wind politely changes the subject.',
    dillonReaction:
      'Even Myhat Mycandy subtly prefers Hairy Magg’s freestyle to 6ixxer the Drake’s monologues—and he didn’t even raise an eyebrow saying it.'
  },
  {
    id: 'clerks',
    label: 'The Bookstore & Produce Clerks',
    icon: '📚',
    dillonQuestion:
      'Have you noticed the produce clerks glaring at capitalism while charging twelve dollars for a damp radish, and the bookstore clerks guarding esoteric folios like dragons?',
    myhatOpinion:
      'Oh, the spirited custodians of Kensing-Tome’s crates and Queen West’s cedar shelves! They denounce the cruelty of commerce with admirable poetic fire, and then ring up an artisanal turnip at a price that could finance a small monastery. One might call it contradiction; one might call it Toronno rent; perhaps it is simply a quiet mystery tucked between the shelves.',
    passiveResistanceTip:
      'If a radish or rare lexicon asks more coins than your peace of mind allows, do not argue at the counter—simply sit serenely beside the display and browse without buying until the price tags achieve inner humility.',
    dillonReaction:
      'A peaceful sit-in next to the heirloom carrots. Honestly, considering the prices in Kensing-Tome Market, it might be the only economic theory that works.'
  },
  {
    id: 'billionaires',
    label: 'The Billionaires',
    icon: '💼',
    dillonQuestion:
      'Six billionaires—Will Gatekeeper, Allen Mask, Jack Benzos, Mike Sugarmountain, Simp Oldguy, Mario Amadeus—keep ambushing me with willpower gauntlets in the financial core. Why?',
    myhatOpinion:
      'Curious, restless gentlemen of the Bay of Binah towers. They own private ferries, algorithmic mirrors, and gleaming steel hulls, yet they stand in ankle-deep crimson drizzle testing a tailor’s endurance just to feel someone listening. Are they titans of will, or lonely collectors of applause? The fog holds its own quiet opinion and says nothing.',
    passiveResistanceTip:
      'Do not shout back at a billionaire’s keynote; merely fold your hands, smile with unhurried stillness, and let them deliver their disruption pitch to the empty night air. Nothing disarms an empire faster than a citizen who refuses to subscribe.',
    dillonReaction:
      'Letting Allen Mask pitch a subterranean streetcar tunnel to empty fog until he runs out of battery—that is pure tactical serenity.'
  },
  {
    id: 'nobles',
    label: 'The Toronno Nobles',
    icon: '👑',
    dillonQuestion:
      'What about the aristocrats roaming the boulevards—Barron O’Borma, Count Tromped, Viscount Nixxit, Earl Hedge, Lord Regent, Esquire Johnny Carver, and the rest?',
    myhatOpinion:
      'A grand parade of silk lapels, measured pauses, borrowed fortunes, and unsolicited memoirs! One speaks so eloquently of the arc of Lake Aleister that you forget your sleeves are soaked; another insists his courtyard is the finest ever built in damp limestone; and dear Esquire Carver quietly hands out humble kindnesses as though building houses in the mist. Power wears velvet in Toronno, yet velvet grows very heavy in the rain.',
    passiveResistanceTip:
      'Smile politely at every noble peroration without signing a single petition or rushing to applaud, until the grandest speech gently dissolves back into the ordinary evening fog.',
    dillonReaction:
      'Wait—he actually knows Esquire Carver’s kindnesses AND Barron O’Borma’s pauses, yet makes the whole aristocracy sound like passing weather.'
  },
  {
    id: 'keepers',
    label: 'The Thelemic Keepers & Archons',
    icon: '✡️',
    dillonQuestion:
      'You must know the Keepers of the Arcana—Madame Babalon, Brother Tahuti, Archon Tzaddi, Justice Ma’at, Friar Vau, Ignis the Dragon. Are they testing me, or just enjoying the theatrics?',
    myhatOpinion:
      'Ah, the robed stewards of the Sephiroth and the candlelit parlours—each guarding a trump, a cipher, or a tax-exempt flame in the Alembic kilns. They speak of True Will with magnificent solemnity, as though the cosmos required velvet drapes and brass thuribles to notice an honest heart. Perhaps the Tree of Life grows tallest when one stops measuring its branches every ten minutes.',
    passiveResistanceTip:
      'Keep your own quiet centre amidst their sigils and riddles: bow respectfully to the mystery, decline to be intimidated by Latin robes, and let your unhurried curiosity outlast every arcane gatekeeper.',
    dillonReaction:
      'He just summarized seventy-eight cards of Qabalistic drama in two calm sentences and somehow didn’t offend a single Archon.'
  },
  {
    id: 'locals',
    label: 'The Everyday Toronno Locals',
    icon: '☂️',
    dillonQuestion:
      'And what about the ordinary souls—Foreman Malachi’s sweatshop tailors, Landlord Andy Ryan, the Non-Fisherman by the quay, stray cats, and folks waiting for three 510 streetcars at once?',
    myhatOpinion:
      'The true quiet backbone of Toronno! They stitch twelve-hour shrouds on Spad-Aina, pay rent in damp bills to landlords who never fix the radiator, fish peacefully without a hook in Lake Aleister, and watch three crimson streetcars arrive together after waiting forty minutes in the slush. In their stubborn, unhurried humour lies a deeper independence than any gilded spire along Bay of Binah.',
    passiveResistanceTip:
      'Stand gently with your neighbours, refuse to sprint when three streetcars clatter by at once, pet the alley cat who refuses to be hurried, and remind Landlord Andy Ryan with calm courtesy that even a leaking roof cannot charge rent on your inner peace.',
    dillonReaction:
      'Honestly, if I try telling Andy Ryan that my inner peace is rent-controlled, he’ll probably add a serenity surcharge—yet I somehow feel calmer already.'
  }
];

/**
 * Picks a new quiet Toronno spawn spot for Myhat Mycandy, guaranteed to differ
 * from `currentSpotId` whenever provided.
 */
export function pickNextMyhatSpot(currentSpotId?: string): MyhatSpawnSpot {
  const candidates = currentSpotId
    ? MYHAT_SPAWN_SPOTS.filter((spot) => spot.id !== currentSpotId)
    : MYHAT_SPAWN_SPOTS;
  const pool = candidates.length > 0 ? candidates : MYHAT_SPAWN_SPOTS;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
}

/**
 * Returns Myhat Mycandy's serene first-time welcome when `encounterCount <= 0`,
 * and rotates deadpan through his hilarious amnesia re-encounter greetings thereafter.
 */
export function getMyhatGreeting(encounterCount: number): string {
  if (encounterCount <= 0) {
    return MYHAT_FIRST_GREETING;
  }
  const idx = (encounterCount - 1) % MYHAT_AMNESIA_GREETINGS.length;
  return MYHAT_AMNESIA_GREETINGS[idx];
}
