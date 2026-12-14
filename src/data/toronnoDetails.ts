import type { PoultrySideMission } from './shopsAndEvents';

export interface BuildingPlaqueSpec {
  carvedInscription: string;
  architecturalDetail: string;
  dillonNote: string;
}

/**
 * Bespoke architectural plaques, masonry details, and Dillon's fond nocturnal notes
 * for all 14 enterable buildings of Toronno (keyed by canonical BuildingId in worldMap.ts).
 */
export const BUILDING_PLAQUES: Record<string, BuildingPlaqueSpec> = {
  sweatshop: {
    carvedInscription:
      'IN SILENTIO TEXTURA — TWELVE HOURS OF SATURN, ONE THREAD OF GOLD. (BOULEMA CLOCKS IN; THELEMA SLIPS OUT AT 03:33.)',
    architecturalDetail:
      'Heavy-timber Spadina garment-loft brickwork stained dark by a century of pressing-steam. Cast-iron fire escapes zig-zag past tall arched factory windows frosted with beeswax lint, while brass treadles hum like a subterranean loom beneath the red pavement.',
    dillonNote:
      'Honestly, the timber beams in here smell like cedar chests and honest exhaustion. I complain about twelve-hour shifts sewing velvet wizard-overgarments, yet my coworkers on Row Two have the kindest eyes in Toronno. When I finally open my bookstore, I’m hanging one of these brass bobbins over the counter so I never forget them.'
  },

  citadel: {
    carvedInscription:
      'BETH — THE WORD THAT CREATES, PLAYS, AND UNWRITES THE SKYLINE. NO SIGN STANDS OUTSIDE THE SEMIOSPHERE.',
    architecturalDetail:
      'A soaring monolithic obsidian needle ribbed with vertical copper lightning-conductors and crowned by an amber-lit Observation Sanctum suspended in low cloud. At its base, grooved basalt buttresses drink the crimson harbour mist like an inkwell turned skyward.',
    dillonNote:
      'From three blocks north it looks intimidating, like a giant fountain pen poised to grade the entire city. Up close, though, the warm amber ring in the mist feels strangely comforting—almost like a lighthouse keeping track of everyone who couldn’t sleep. Even Brother Tahuti’s baboon looks fond of the view.'
  },

  union_crypt: {
    carvedInscription:
      'MEM — WHAT HANGS INVERTED SEES THE WATER CLEARLY. BETWEEN PLATFORM AND ABYSS: NON-OBSTRUCTION BETWEEN PHENOMENA.',
    architecturalDetail:
      'Monumental Indiana limestone colonnades and Guastavino herringbone tile vaults arching over sunken concourses where crimson rainwater mirrors the brass departures board upside down. Bronze grilles exhale warm railway steam that smells faintly of ozone and wet wool.',
    dillonNote:
      'I’ve spent half my life hurrying through these limestone arches thinking about missed connections, and only tonight noticed how peaceful the vaulted ceiling looks reflected in the puddle at my feet. Huayan Buddhism calls it shishi wu’ai—every passing boot and tiled arch sharing one calm space without colliding.'
  },

  osgoode_hall: {
    carvedInscription:
      'LAMED — ADJUSTMENT, NOT VENGEANCE. THE FEATHER WEIGHS BOTH THE LAWYER AND THE GREAT BOOK OF NATURE.',
    architecturalDetail:
      'Palladian limestone wings framed by celebrated wrought-iron Victorian gates bent into serpentine cow-barriers, now slick with midnight sheen. Inside, coffered plaster ceilings and checkerboard marble floors ring cleanly whenever a gavel or dry heel touches stone.',
    dillonNote:
      'Even the iron fence outside has a sense of humour—built to keep nineteenth-century cows out of the law library, and still winding like a polite riddle around the courtyard. If I ever face an audit for buying too many secondhand folios, I hope Justice Ma’at is the one holding the ostrich feather.'
  },

  velvet_salon: {
    carvedInscription:
      'TETH — PARLOR RAPPORT, LUCID TRANCE, AND THE COURAGE TO BE FASCINATED. AMOR FATI IN CRIMSON VELVET.',
    architecturalDetail:
      'A narrow Queen West Victorian rowhouse dressed in tarnished brass sconces, burgundy bay-window drapery, and tin-stamped ceilings darkened by clove smoke. Beneath the front steps, an inlaid crescent of powdered charcoal catches streetcar sparks from the avenue.',
    dillonNote:
      'Standing under these burgundy curtains, it’s easy to picture Aleister Crowley holding public parlor hypnosis demonstrations or Oswald Wirth quietly steadying a trembling pulse with magnetic rapport. Madame Babalon never lets me finish my footnotes, yet the espresso here warms my hands right down to the knuckles.'
  },

  wax_foundry: {
    carvedInscription:
      'THE LIFE OF SIGNS SMELLS OF BEESWAX AND POULTRY. WHAT ENTERS THE BOUNDARY IS TRANSLATED INTO WONDER.',
    architecturalDetail:
      'Crooked Kensington cedar siding patched with hand-hammered copper flashing and hung with brass astrolabes, dripping yellow tapers, and hand-painted enamel placards. Every timber shelf tilts three degrees toward Augusta Avenue under the weight of lodestones and bottled curiosity.',
    dillonNote:
      'Dr. Jung-Quack’s diploma is definitely sealed with a turnip stamp, and his calipers are suspiciously theatrical, yet I adore this crooked little shop. Yuri Lotman wrote that culture lives at its messy translation-boundaries—and if Kensington Wax-Foundry isn’t the beating semiotic border of Toronno, nothing is.'
  },

  distillery_crucible: {
    carvedInscription:
      'SAMEKH — V.I.T.R.I.O.L. MARRY FIRE TO WATER, SOLVE TO COAGULA, AND KEEP ALL RECEIPTS FOR SUBSECTION 149.',
    architecturalDetail:
      'Nineteenth-century limestone malt-houses and tall Victorian brick chimneys banded with iron tension rods, glowing orange through arched iron-mullioned casements. Copper swan-neck alembics hiss softly over cobblestone lanes slick with warm alchemical vapour.',
    dillonNote:
      'The brickwork down here holds the heat of the furnaces even when the lake wind bites. Ignis roars whenever I mention ontology near his tax ledgers, yet he once gave me genuine small-business advice for my dream bookstore. Beneath all the sulfur, this whole yard feels like an old craftsman’s hearth.'
  },

  star_cistern: {
    carvedInscription:
      'HEH IS THE WINDOW OF AQUARIUS; TZADDI IS NOT THE STAR (AL I:57). GAZE IN SILENTIO UNTIL THE MIRROR BREATHES.',
    architecturalDetail:
      'Red-brick market arcades descending into a circular sunken basin of black granite ringed by fluted iron columns. Star-shaped brass perforations in the vaulted roof drip slow silver beads onto water so still it doubles constellations unseen above the cloud deck.',
    dillonNote:
      'Whenever my head gets too noisy—twelve-hour shifts, creative Gematria sums, rent math—coming down these stone steps resets my breathing immediately. Oswald Wirth said silence is golden because emblems speak to what wakes beneath chatter. Down here, even my own footsteps learn to whisper.'
  },

  st_james_nave: {
    carvedInscription:
      'VAU — THE NAIL THAT JOINS HEAVEN TO STONE. WU AND AGAPE MEET WHERE THE THIRTY-TWO-FOOT PIPE FALLS STILL.',
    architecturalDetail:
      'Soaring Gothic Revival Ohio sandstone piers, lancet stained glass glowing faint amber from interior tapers, and a black spire stabbing upward through drifting mist. Inside, oak choir stalls hum with the lingering sympathetic vibration of subterranean organ pipes.',
    dillonNote:
      'Friar Vau’s thirty-two-foot bass pedal rattles the dust straight out of my coat pockets, and then the silence afterward feels wide enough to park a streetcar in. Chan Buddhism’s sudden Wu and Thelema’s Love under Will seem miles apart on paper, yet inside this sandstone nave they sound like the same chord.'
  },

  allan_glasshouse: {
    carvedInscription:
      'ZAIN — DIVIDED FOR LOVE’S SAKE. EVEN THE UROBOROS PARTED THE WORLD PARENTS SO LEAVES COULD FIND THE LIGHT.',
    architecturalDetail:
      'A luminous Victorian palm-house of curved wrought-iron ribs and beaded glass panes steaming gently into the midnight chill. Inside, towering night-ferns, wet terracotta pots, and hanging amber lanterns turn winter air into a soft, mossy twilight.',
    dillonNote:
      'My glasses fog up the second I push open the iron door, and for five happy seconds I can’t read a single signifier—just smell wet cedar bark and warm loam. Erich Neumann described consciousness emerging when the Uroboros opens into sky and earth; under this glass dome, the whole night feels tenderly awake.'
  },

  casa_loma: {
    carvedInscription:
      'TZADDI — ARIES, SULFUR, AND SOVEREIGN WILL (AL I:57). COMMAND YOURSELF FIRST; ALL LESSER TRUMPS ARE MERELY PAINT.',
    architecturalDetail:
      'Crenellated Credit Valley sandstone ramparts, conical copper-verdigris turrets, and subterranean stone passages crowning the ancient glacial shoreline of Davenport Ridge. Iron braziers flicker along the battlements, casting long horned shadows across the escarpment.',
    dillonNote:
      'Only in Toronno could a bankrupted Edwardian romantic build a full medieval fortress on a glacial ridge and leave it for an Aries archon to lecture tailors about posture. Still, looking south from these sandstone battlements over all the candlelit rooftops, I get a sudden, gentle surge of hope.'
  },

  rom_vault: {
    carvedInscription:
      'GIMEL — ACROSS THE ABYSS OF DA’ATH TO THE STELE OF 666. ANOMALOUS SIGHT BEGINS WHERE HABIT STOPS BLINKING.',
    architecturalDetail:
      'Sharp cantilevered planes of faceted obsidian glass colliding dramatically with honey-coloured neo-Byzantine limestone carved with owls, bison, and ancient scripts. Inside the hushed Egyptian gallery, velvet-draped vitrines glow like amber lanterns in deep desert dark.',
    dillonNote:
      'Half ancient limestone sanctuary, half geometric lightning-bolt crashed onto Bloor Street—it shouldn’t work, and somehow it’s magnificent. Brenda always scolds me for smudging the glass when I stare at the Stele of Revealing, yet every visit feels like a quiet remote-viewing session across three thousand years.'
  },

  philosopher_cloister: {
    carvedInscription:
      'YOD — CARRY ONE SMALL LANTERN, SOUND EVERY HOLLOW IDOL, AND KILL THE BUDDHA IF HE BLOCKS THE FOOTPATH.',
    architecturalDetail:
      'Romanesque sandstone archways, ivy-gripped gargoyles, and narrow flagged walkways winding along a buried creek-bed beneath gnarled chestnuts. Wrought-iron bracket lamps cast warm honey pools across rain-dark flagstones where solitary scholars pace.',
    dillonNote:
      'I swear this little ravine remembers every unfinished thought ever muttered by a tired student at 2 a.m. Herr Zarathustra teases me for loving footnotes, and Linji would tell me to knock over every sacred statue on the path—yet walking these flagstones still makes me grin like a hopeful apprentice.'
  },

  miracle_chapel: {
    carvedInscription:
      'MAGNETISM IS ATTENTION MADE LIQUID. BELIEVE, WANT, AND LET THE UNIVERSAL FLUID RING LIKE WET GLASS.',
    architecturalDetail:
      'A weathered cedar-and-iron pier house perched above the dark slap of Lake Aleister, its dormer windows brimming with brass cones, icosahedrons, and beeswax candles. Inside, a polished oak baquet encircled by bent iron rods hums softly with glass-armonica overtones.',
    dillonNote:
      'Standing on the timber pilings above the black lake while Dr. Mesmer-Eyes’s glass armonica rings feels like stepping inside a pocket watch made of tidewater. Whether you call it Mesmer-Eyes’s Universal Fluid, Wirth’s therapeutic magnetism, or simply paying loving attention, my tired ankles genuinely feel lighter every time I leave.'
  }
};

/**
 * 16 dry, slightly absurd musings where Dillon marvels at how Toronno's six billionaires
 * lecture tirelessly about "willpower" while failing to comprehend the simplest mysteries
 * of the universe.
 */
export const BILLIONAIRE_ABSURD_MUSINGS: string[] = [
  'Imagine hoarding burlap sacks of gold bullion right on top of a living Qabalistic grid and still thinking "Kether" is an enterprise SaaS tier.',
  'These Toronno billionaires lecture me for twenty minutes about 4 AM willpower, yet not one of them can explain why Zero equals Two without asking for a $30 billion seed round.',
  'Will Gatekeeper wants to put a per-seat license on the Book of Nature. Somewhere in the dark, Oswald Wirth is quietly shaking his head and keeping his finger over his lips.',
  'Allen Mask keeps trying to rocket away to Mars on first principles while completely missing that the entire universe is already humming inside an ankle-deep puddle on Spad-Aina.',
  'Simp Oldguy thinks boiling Lake Aleister to cool a server rack will summon enlightenment, when a stray alley cat attains Atu IX The Hermit for free on a warm radiator.',
  'Mario Amadeus mistook crossing the Abyss of Da’ath for a Q3 valuation dip and immediately published a nineteen-thousand-word footnote addendum warning investors about Tuesday.',
  'Jack Benzos times every warehouse step to the millisecond, and still hasn’t noticed that nobody can drone-deliver True Will inside a cardboard box full of air pillows.',
  'Mike Sugarmountain built a shiny plaza where nobody has legs, then wondered why authentic human connection feels slightly less alive than two neighbours sharing tea in the drizzle.',
  'Every billionaire in Toronno is trying to A/B-test their own mortality, as if Atu XIII Death will pause the reaping to review their retention cohort metrics.',
  'Funny how men who own fleets of yachts and rockets still confuse screaming louder about "grit" with actual Will—Crowley called that lust of result and laughed it straight off the Tree.',
  'If Choronzon walked up to a Bay Street tycoon shouting "I am I!" in ten thousand voices, they would immediately offer him a board seat and call it high-engagement discourse.',
  'They stand beside glittering piles of rubies explaining endurance to a twelve-hour garment tailor, yet cannot sit in five minutes of quiet Harpocratic silence without checking their phone.',
  'One of these moguls genuinely asked whether Nuit’s infinite starry sky comes with exclusive territorial air-rights. Honestly, it is almost sweet how tiny their cosmos is.',
  'They spend billions trying to optimize human attention into ad clicks, completely baffled by the fact that one lit candle in a quiet bookshop does the job with zero venture capital.',
  'You can stack every burlap sack of bullion from Forest Seal to Scarab-Borough Bluffs and still fail the simplest mystery in Assiah: noticing the wet cedar smell when the drizzle pauses.',
  'Six self-proclaimed titans of unstoppable willpower, and not a single one can comprehend why a dry chair, a warm kettle, and an unbothered mind outrank an empire.'
];

/**
 * 80+ additional positive, warm-hearted, witty, gently melancholic walking thoughts for Dillon
 * (including his 16 absurd billionaire universe-mystery musings).
 * Combined with DILLON_INNER_MONOLOGUE in shopsAndEvents.ts, Dillon carries 125+ living thoughts.
 */
export const EXTRA_DILLON_THOUGHTS: string[] = [
  ...BILLIONAIRE_ABSURD_MUSINGS,
  'Oswald Wirth was a therapeutic magnetizer before he ever drew a single Tarot emblem—he treated the cards like quiet tuning forks for healing attention. I like that way better than fortune-telling.',
  'Funny how the loudest people in history boast about holding "all the trumps," when in the old Italian trionfi a Trump was simply an allegory reminding kings that Time and the Star outlast brass.',
  'A tiny grey mouse just peeked out from under a Spadina newspaper box, twitching its whiskers at my red-soaked cuff. Good evening, little scholar. Watch the puddles.',
  'Yuri Lotman says every culture lives inside a semiosphere—a breathing membrane that translates outside noise into meaning. Toronno’s membrane just happens to run on wet streetcar tracks and unfeathered poultry.',
  'Wait—why did the warm draft from that bakery vent remind me of Ewk? I remember Ewk tapping the rim of a chipped mug and saying, "Read the margins, Dillon, that’s where the author gets honest."',
  'If I ever get my own bookstore, I’m naming the basement cat "Harpocrates" so whenever somebody asks a pretentious question, he just blinks slowly and keeps his paw over his nose.',
  'In Silentio… Oswald Wirth’s motto keeps looping softly through my head. Silence isn’t sulking; it’s opening the Great Book of Nature wide enough to hear the page turn.',
  'People forget Aleister Crowley actually held public parlor hypnosis demonstrations! Half high Qabalah, half velvet-curtain stagecraft—which honestly describes half of Queen Street West at midnight.',
  'Boulema is me writing a sensible three-year savings plan on lined notebook paper; Thelema is my feet steering themselves straight toward the used-book window on Bloor before my brain even votes.',
  'Wait—Erich Neumann’s Origins and History of Consciousness talks about the Uroboros as both cradle and circle. Walking loops around downtown Toronno at 3:33 a.m. feels strangely protective in the exact same way.',
  'Reality as it is: non-obstruction between phenomena. Huayan shishi wu’ai means this damp sleeve, that neon sign, and the black lake beyond Front Street are quietly holding each other up.',
  'Linji said, "If you meet the Buddha on the road, kill him"—meaning don’t mistake a shiny statue for waking up. Though if I meet him on Dundas tonight, I’m still sharing my umbrella first.',
  'Wu and Agape… Chan sudden emptiness holding hands with Thelemic Love under Will. Coalbucket would groan if I typed that on Disbar, and then secretly write three paragraphs about it anyway.',
  'Creative Gematria shouldn’t be paranoid numerology—it’s supposed to be playful poetry with numbers, rattling stale thought-loops loose until something fresh falls out.',
  'Sometimes walking past dark office towers feels like anomalous remote viewing: you squint at a blank pane of glass and suddenly picture the exact warm lamp glowing three streets away.',
  'The 501 Queen streetcar just clanged two blocks south like an old brass church bell on steel wheels. I swear I could fall asleep to that sound if I weren’t standing in red liquid.',
  'More books on my nightstand, still no bookstore of my own… and yet every paperback feels like a tiny brick I’m quietly laying for the day the lease finally says my name.',
  'Wait—did Ewk once leave a pressed maple leaf inside my copy of The Book of Thoth? I remember the crinkle of the dry leaf, and the warmth of their laugh, and then pure soft fog.',
  'A ginger street-cat just rubbed against a sandstone stoop on Jarvis without getting a single drop of red liquid on its paws. Truly, the highest grade of Adeptus Exemptus.',
  'I love how Knee-Ache’s sharpest maxims read like crisp winter air—even when he’s swinging a tuning-fork hammer at hollow idols, you can hear him rooting for life to dance.',
  'Emblematic silence: Wirth noticed that an image says six contradictory truths at once without starting an argument. If only every occult roundtable on Yonge Street worked like that.',
  'My boots squelch in exact three-quarter waltz time tonight. At least if I’m going to wade through a mystical flood, I’m keeping decent rhythm.',
  'Crowley’s Thoth Tarot experimentation wasn’t about freezing dead rules in wax—it was a laboratory for watching symbols rearrange the observer. Honestly, walking Toronno does the same thing.',
  'There’s a little window box on Baldwin Street still holding one stubborn sprig of rosemary in the mist. I gave it a quiet nod. We’re both doing our best.',
  'Everyone talks about "trumping" rivals as if winning meant shouting louder, when Atu 0 The Fool trumps the whole deck simply by stepping lightly with zero armor.',
  'In my dream bookstore, there won’t be any fluorescent tubes buzzing like angry hornets—just green banker’s lamps, creaky floorboards, and a kettle whistling behind a stack of Plotinus.',
  'Lotman’s "life of signs" hits differently at three in the morning: a peeling poster, a chalk sigil, a lost glove on a fencepost—everything in Toronno is mid-conversation with everything else.',
  'Wait—when Erich Neumann describes separating the World Parents so human sight can stand on its own feet, isn’t that just waking up from a twelve-hour shift and noticing the sky is still huge?',
  'I wonder if Ewk moved to a town with dry sidewalks and normal poultry prices. Wherever they are, I hope somebody pours them good tea and lets them keep the window seat.',
  'Coalbucket grumbles like a cast-iron radiator from 1912, yet he radiates more genuine warmth than half the smiling gurus in the financial district.',
  'My coworkers on the Spadina sewing floor stitched forty-six velvet cowls today and still passed around mandarin oranges at break. Good people make even Saturn’s loft bearable.',
  'Dōgen wrote that to forget the self is to be actualized by myriad things. Tonight I am being actualized by wet cobblestones, distant tram bells, and an inexplicably polite wharf-mouse.',
  'Funny how Baron du Pot-Kettle’s charcoal mirror and a rain-slicked manhole cover on King Street do almost the exact same optical trick—absorb the glare until your own quiet thought shines back.',
  'I just realized my pocket holds two unfeathered chicken tokens, a bent tailor’s pin, and a receipt for nineteenth-century magnetism essays. Peak Toronno inventory.',
  'People act like melancholy and joy are enemies, yet walking beneath these wet gothic arches makes them taste like dark chocolate and warm cedar tea—better together than apart.',
  'If anomalous remote viewing really works, maybe my future bookstore self is already sitting behind a cedar counter, remote-viewing me right now and whispering, "Hang in there, kid."',
  'The Great Book of Nature isn’t locked in some dusty vault; it’s right here in the way mist curls around an iron lamppost and turns an ordinary brick wall into an engraving.',
  'I’ve walked past five locked bookshops tonight and pressed my nose to the glass of four of them. The fifth had a sleeping tabby in the window, so I didn’t want to wake the manager.',
  'Notice how boundary-translation in Lotman’s semiosphere works both ways: the street translates my tired footsteps into rhythm, and I translate the city’s strange symbols into hope.',
  'Someone on Queen West chalked "BOULEMA PLANS; THELEMA SINGS" beside a storm drain. Whoever you are, thank you—you just improved my whole Tuesday.',
  'Wait—why do I remember Ewk wearing mismatched wool mittens on the 510 Spadina streetcar? Mismatched burgundy and mustard! One tiny vivid detail floating out of the mist like a lighthouse.',
  'You don’t actually have to "kill the Buddha" aggressively; sometimes just smiling at your own solemnity lets the idol crumble gently into useful road-gravel.',
  'A gilded tower can brag all night about having the biggest Trumps, yet a single honest candle in a Kensington cellar sees further through the fog.',
  'If Franz Mesmer-Eyes could magnetize an oak barrel and Puysé-Gourd could magnetize an elm tree, surely I can magnetize one small corner bookstore with enough quiet enthusiasm.',
  'Two alley cats were sitting symmetrically on either side of a doorway on Church Street, like miniature Egyptian lions guarding Atu XVIII. I bowed politely and they let me pass.',
  'Creative Gematria thought of the night: maybe the real hidden sum of Toronno isn’t 93 or 418, just the exact number of steps it takes to go from exhausted back to curious.',
  'Sometimes I think my phone’s terrible battery is secretly a kindness—forces me to look up at the limestone gargoyles instead of staring at glowing notifications.',
  'Oswald Wirth insisted the Tarot apprentice must draw the cards with their own hand so the emblem passes through nerve and ink alike. Maybe sewing robes trained my fingers for something gentler after all.',
  'Even the Toronno Thelema boys made me smile tonight—six identical guys in damp hoods mangling Liber AL with total sincerity. Honestly, the city would feel quieter in the wrong way without them.',
  'Non-obstruction between phenomena means a sixteen-dollar heirloom beet and a three-dollar used paperback can coexist peacefully inside one bewildering metropolis.',
  'Every time a streetcar spark flashes blue overhead against the dark clouds, it looks like a tiny spark of Hadit winking down from the copper wire.',
  'I wonder what Crowley’s parlor hypnosis audiences talked about on their walk home afterward—probably whether they’d been enchanted by the hypnotist or simply reminded how strange being awake already is.',
  'In my bookstore I’ll keep a free "Borrow a Chair and Catch Your Breath" corner right by the radiator. No purchase necessary, especially if you just got off a twelve-hour shift.',
  'A little brown mouse just carried a sesame seed across the crosswalk at College like it was bearing the Orb of Malkuth. Safe travels, tiny monarch.',
  'Wait—Wu (no-clinging) and Agape (overflowing love) aren’t opposites at all! You can only really love a city like Toronno once you stop demanding it behave like a brochure.',
  'Neumann’s Uroboros looks ominous in textbooks, yet tonight it feels reassuring: even when I circle back past Spadina at 4 a.m., I’m never quite the same person who left.',
  'My heels are soaked, my coat smells like beeswax and steam, and yet seeing the warm gold glow inside Allan Gardens through the iron ribs made my chest feel twice as big.',
  'I bet Ewk would have loved that little footnote shop off Philosopher’s Walk. Funny how you can miss someone whose face you can’t recall, simply because the space beside you remembers laughing.',
  'The life of signs isn’t cold theory—it’s the warmth of realizing a stranger carved a motto into a cornice a hundred years ago hoping some sleepless tailor might smile at it tonight.',
  'If you listen closely down by Front Street, the lake laps against the stone piers in the exact slow rhythm of a sleeping chest. Goodnight, Ontario. See you at sunrise.',
  'Every time somebody cuts me off mid-explanation, I silently save the second half of the sentence for my future bookstore newsletter. Issue One is already forty pages long.',
  'Therapeutic magnetism, as Wirth practiced it, began with simply calming one’s own breath before touching another soul. Honestly, best life advice I’ve read all month.',
  'I love how the twin curved towers of City Hall look like open parentheses hugging the plaza—like Toronno itself is a gentle aside in the middle of a much grander poem.',
  'One more midnight poultry errand, one more rare book tucked under my arm, one step closer to a real brass bell over my own wooden door. Slow magic is still magic.',
  'Knee-Ache wrote that we have art in order not to die of the truth—and sometimes "art" is just a warm paper lantern reflected in a streetcar track at 3:33 in the morning.',
  'Even on the dampest night in Assiah, there’s something quietly invincible about walking home with a curious heart and a fresh paperback tucked dry inside your coat.',
  'Wait, what if Aleister Crowley never hypnotized Toronno at all, and I am just walking off three straight nights of strong tea and bad fluorescent lighting?',
  'If I really am stuck inside a parlor trance from 1919, whoever snapped their fingers clearly forgot to hypnotize away my wet ankles.',
  'Lake Aleister lies dark and flat four blocks south. Somehow knowing that huge quiet basin is right there makes downtown rent feel smaller.',
  'Every time I hear a foghorn off Lake Aleister, my shoulders drop an inch before my brain even registers the note.',
  'I keep sketching floor plans for my bookstore on the backs of tram transfers. Cedar shelves along the brick wall, tea kettle on the east counter, zero velvet drapes.',
  'In my dream bookshop, nobody gets charged extra for standing by the radiator for twenty minutes just reading the first chapter of Liber 777.',
  'Wait, why did the smell of wet cedar and bergamot just remind me of Ewk? I remember two chipped mugs on a radiator sill, then pure grey mist.',
  'Maybe Ewk was the one who first told me Tzaddi is not the Star. Funny how the lesson survived cleanly while the voice dissolved into rain.',
  'Crowley’s parlor hypnosis tricks depended on fixing a guest’s attention on one shiny point. Half of Bay Street does the same thing with gilded glass lobbies.',
  'Lady Frieda Harris painted Atu VIII Adjustment on the tip of a sword because real poise never leans back on a cushion.',
  'Look how honest Atu XXI The Universe feels when your boots splash through Spadina slush. Saturn rules restriction, yet the dancer inside the oval still moves freely.',
  'Whenever I doubt whether my own attention is awake, I touch the cold wet brick beside me. Brick never pretends to be a trance.',
  'Lake Aleister mist tastes faintly of cold limestone and pine needles if you walk past Front Street with your scarf loose.',
  'Sometimes I think my future bookstore already exists three doors down from a closed laundry, just waiting for me to finish this walk and pick up the key.',
  'I remember Ewk folding paper boats out of used grocery receipts whenever the 501 Queen stalled at Bathurst. Why can I see the paper folds so clearly and never the fingers?',
  'Crowley called the Eight of Disks Prudence, Sun in Virgo. Honest daily stitching beats theatrical robes every single night of the week.',
  'Wait, if I snap my own fingers under this streetlamp and nothing changes, does that prove I am awake or just terrible at stage hypnotism?',
  'Even Coalbucket admits a small secondhand bookroom with hot ginger tea would do more good for Queen West than six occult lodges.',
  'Lake Aleister looks like polished black slate tonight. No waves arguing with the pier, just slow breath under low cloud.',
  'I wonder if Ewk kept my spare copy of The Book of Thoth with the green underline on Atu XIV Art. If so, I hope the pages stayed dry.',
  'Atu XI Lust in Leo is not about shouting over everyone in a tavern. It is enjoying a wet midnight walk without apologizing to the weather.',
  'My bookstore window will carry one plain brass lamp and a handwritten sign that says Come In, Your Boots Can Drip Here.',
  'Hypnotism works best on people who desperately want someone else to choose their next corner. Good thing my own boots are stubborn.',
  'Crowley placed Heh on Atu XVII The Star and Tzaddi on Atu IV The Emperor so the whole Zodiacal loop locks without forcing a single hinge.',
  'Three gulls are sleeping lined up on the Harbourfront railing facing Lake Aleister like tiny grey statues guarding an empty pier.',
  'I caught myself smiling at a puddle reflection of a lit upstairs kitchen on Baldwin. Maybe my dream shop only needs one warm lamp like that.',
  'Did Ewk wear that dark green knit cardigan to the St. Lawrence Market in November, or am I mixing two separate winters into one jacket?',
  'If Crowley really did leave a hypnotic postscript tucked into Toronno brickwork, he clearly added a clause requiring polite streetcar bells.',
  'Atu XX The Aeon trades grim graveyard guilt for Shin and open fire. Hard not to feel lighter walking north under clear stars.',
  'In my future bookshop I will keep a narrow shelf titled Books I Meant to Lend Ewk, priced at two dollars or one honest story.',
  'The cold air drifting off Lake Aleister slices straight through stale Spadina sweatshop wool and reminds me my lungs work fine.',
  'Sometimes skepticism is the cleanest magick in the room. Ask whether the ghost is real, check your pockets, then laugh either way.',
  'Crowley’s Court Cards run Knight, Queen, Prince, Princess across Fire, Water, Air, Earth. Meanwhile my own court is mostly wet wool and pocket change.',
  'Wait, a warm bakery light just clicked on behind a shuttered Queen West alley. Dawn cannot be far past the harbour clouds now.',
  'If I ever open Margin & Kettle Books, I am putting two sturdy wooden chairs by the window so nobody has to read standing up.',
  'Ewk used to tap a pencil twice against the saucer whenever I talked past the punchline. Honestly, I still hear that quiet double tap on Spadina.',
  'Whether Toronno is under a 1919 hypnotic spell or simply damp and eccentric, walking it calmly beats hiding under a blanket.',
  'Lake Aleister mist curls softly around the streetlamp posts like white thread spooling off a quiet cosmic bobbin.',
  'One cup of black tea, one dry paperback of Liber 777, and zero twelve hour quotas. That is my entire definition of paradise tonight.',
  'I checked my sleeve cuff in the lamp glow. Still damp, still smelling faintly of cedar smoke, still heading toward morning.'
];

/**
 * 12 additional hilarious midnight poultry errands across Toronno's neighborhoods,
 * matching PoultrySideMission from src/data/shopsAndEvents.ts so Dillon can earn
 * unfeathered poultry tokens to sell ($14 CAD each) and buy more books.
 */
export const EXTRA_POULTRY_MISSIONS: PoultrySideMission[] = [
  {
    id: 'pm_wirth_silent_coop',
    title: 'In Silentio: The Emblematic Poultry Critique',
    neighborhood: 'Philosopher’s Walk & Annex',
    client: 'Swiss-Trained Tarot Engraver',
    prompt:
      'An earnest engraver trying to recreate Oswald Wirth’s twenty-two emblems keeps arguing with a stubbornly loud unfeathered rooster that refuses to sit still beside his copperplate press.',
    choices: [
      {
        label: 'Practice Wirth’s therapeutic silence (In Silentio) and steady your breath beside the bird',
        rewardChicken: 3,
        outcome:
          'Within ten seconds the room hushes and the bird poses like a medieval woodcut. Delighted, the engraver gifts you 3 unfeathered poultry tokens for your bookstore fund.'
      },
      {
        label: 'Sketch the bird’s silhouette on blotting paper so it feels properly seen',
        rewardChicken: 2,
        outcome:
          'Flattered by the portrait, the rooster hops off the press. The engraver slips 2 pristine poultry pieces into your satchel.'
      }
    ]
  },
  {
    id: 'pm_crowley_parlor_hen',
    title: 'Parlor Hypnosis for an Anxious Capon',
    neighborhood: 'Queen West Velvet Quarter',
    client: 'Victorian Salon Impresario',
    prompt:
      'A dramatic parlor-hypnotist reenacting Aleister Crowley’s drawing-room demonstrations accidentally hypnotized a raw supper-capon into believing it is Atu IV: The Emperor—now it refuses to leave the velvet armchair.',
    choices: [
      {
        label: 'Bow formally to Tzaddi and Aries, then gently escort His Majesty back to the basket',
        rewardChicken: 3,
        outcome:
          'Satisfied that proper Liber AL I:57 protocol was observed, the capon steps down with dignity. The impresario applauds and awards 3 poultry tokens.'
      },
      {
        label: 'Snap two fingers softly and murmur "Awake into Assiah"',
        rewardChicken: 2,
        outcome:
          'The parlor guests gasp as the trance lifts cleanly. You collect 2 fresh poultry pieces and a tiny paper cup of espresso.'
      }
    ]
  },
  {
    id: 'pm_lotman_customs',
    title: 'Semiosphere Border Inspection on Spadina',
    neighborhood: 'Spadina & Dundas',
    client: 'Sleepless Semiotics Postdoc',
    prompt:
      'A postdoc has drawn a chalk "Semiosphere Boundary" across the crosswalk to study Yuri Lotman’s boundary-translation, and four unfeathered drumsticks are stuck halfway across refusing to choose between inside and outside.',
    choices: [
      {
        label: 'Translate them cleanly across the chalk line by assigning each piece a poetic street-sign',
        rewardChicken: 3,
        outcome:
          '“Brilliant boundary-work! The life of signs lives!” She beams and pays you 3 unfeathered poultry tokens—nearly enough for a fresh monograph.'
      },
      {
        label: 'Quote a crisp Nietzschean maxim about dancing over chalk lines and scoop them up',
        rewardChicken: 2,
        outcome:
          'She scribbles the aphorism in her margin and hands you 2 clean poultry pieces with warm gratitude.'
      }
    ]
  },
  {
    id: 'pm_wu_agape_soup',
    title: 'Wu & Agape Midnight Noodle Stand',
    neighborhood: 'Harbourfront Quay',
    client: 'Zen-Thelemite Broth Peddler',
    prompt:
      'A cheerful harbourfront broth-seller cannot decide whether to label tonight’s unfeathered poultry stock "Chan Wu (No-Thingness)" or "Thelemic Agape (93)" while a line of chilled ferry-watchers shivers in the mist.',
    choices: [
      {
        label: 'Write "WU & AGAPE — HOT BROTH, ZERO CLINGING" on the chalkboard and help ladle bowls',
        rewardChicken: 4,
        outcome:
          'The whole pier cheers and lines up twice! Overjoyed, the peddler wraps 4 gleaming poultry tokens in butcher paper for your book fund.'
      },
      {
        label: 'Tell him to drop both labels and just ring the soup bell',
        rewardChicken: 2,
        outcome:
          '“Direct pointing! Coalbucket would approve!” He laughs and tosses 2 warm poultry pieces into your coat pocket.'
      }
    ]
  },
  {
    id: 'pm_shishi_wuai_puddle',
    title: 'Non-Obstruction on the 510 Streetcar Platform',
    neighborhood: 'Spadina & College',
    client: 'Huayan Commuter Monk',
    prompt:
      'A gentle commuter reading Dōgen dropped a wax-paper bundle of ceremonial poultry across two wet tracks, insisting the streetcar and the drumsticks must practice Huayan non-obstruction (shishi wu’ai) before the bell rings.',
    choices: [
      {
        label: 'Retrieve the bundle gracefully while reminding him that Reality As It Is includes steel brakes',
        rewardChicken: 3,
        outcome:
          'He bows deeply—“True non-obstruction respects the 510 schedule!”—and insists you accept 3 unfeathered poultry tokens.'
      },
      {
        label: 'Flag the smiling driver to pause three seconds while you gather the parcel dry',
        rewardChicken: 2,
        outcome:
          'Even the streetcar driver gives a friendly chime. You earn 2 crisp poultry pieces and a warm sense of neighbourliness.'
      }
    ]
  },
  {
    id: 'pm_kill_the_buddha_statue',
    title: 'The Lawn-Ornament Koan of Trinity Bellwoods',
    neighborhood: 'Trinity Bellwoods Park',
    client: 'Perplexed Sculptor',
    prompt:
      'Someone left a giant gilded papier-mâché Buddha blocking the birch-hollow footpath beside a crate of unfeathered broilers, with a note quoting Linji: "If you meet the Buddha on the road, kill him."',
    choices: [
      {
        label: 'Gently lift the hollow statue onto a park bench so walkers can pass without melodrama',
        rewardChicken: 3,
        outcome:
          'The sculptor claps—“Compassionate iconoclasm! Not even a scratch on the birch bark!”—and rewards you with 3 poultry tokens.'
      },
      {
        label: 'Hang a tiny sign reading "PLEASE DO NOT BLOCK THE WAY" around its neck and carry the crate',
        rewardChicken: 2,
        outcome:
          'Two passing joggers chuckle in the drizzle. The sculptor hands you 2 unfeathered poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_neumann_uroboros_rotisserie',
    title: 'The Uroboros Basket of Casa Loma Ridge',
    neighborhood: 'Davenport Ridge & Casa Loma',
    client: 'Depth-Psychology Night-Watchman',
    prompt:
      'A watchman reading Erich Neumann’s Origins and History of Consciousness arranged twelve unfeathered drumsticks head-to-tail in a giant Uroboros ring on the sandstone steps and now cannot figure out how to break the circle to deliver them.',
    choices: [
      {
        label: 'Separate the World Parents cleanly—top six in the brass hamper, bottom six in the cedar crate',
        rewardChicken: 3,
        outcome:
          '“Aha! Differentiation of consciousness—and my knees are saved!” He awards you 3 poultry tokens for the bookstore jar.'
      },
      {
        label: 'Lift one single piece gently so the whole circle uncoils without a fuss',
        rewardChicken: 2,
        outcome:
          'The ring opens smoothly into a tidy stack. You walk downhill with 2 unfeathered poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_remote_viewing_distillery',
    title: 'Blind-Target Viewing Behind the Kilns',
    neighborhood: 'Distillery Alchemical Ward',
    client: 'Nocturnal Perception Researcher',
    prompt:
      'A friendly researcher tucked a brass coordinates card inside a sealed tin and offers a poultry bounty if you use anomalous remote viewing to describe what sits behind the third brick arch without peeking.',
    choices: [
      {
        label: 'Quiet your chatter, picture warm copper vapour, and sketch three wings beside a tax ledger',
        rewardChicken: 4,
        outcome:
          'She opens the arch—three unfeathered wings really ARE resting right on Ignis’s spare ledger! Astounded, she pays you 4 poultry tokens.'
      },
      {
        label: 'Describe the smell of wet Victorian brick and cedar bookshelves you wish were there',
        rewardChicken: 2,
        outcome:
          '“Half accurate, half heartfelt—still counts as a signal!” She smiles and gives you 2 poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_creative_gematria_bakery',
    title: 'Creative Gematria at the All-Night Oven',
    neighborhood: 'St. James & Old Town',
    client: 'Esoteric Night-Baker',
    prompt:
      'A cheerful baker wants to price a tray of rosemary poultry-pies using creative Gematria so the digits playfully break his regulars out of their 3 a.m. gloom—without turning into gloomy superstition.',
    choices: [
      {
        label: 'Pair 31 (AL / LA) with a warm handwritten pun reminding customers that Zero equals Two',
        rewardChicken: 3,
        outcome:
          '“Oh, that’s delightful—light as puff pastry!” He slips 3 unfeathered poultry tokens into your bag alongside a warm crust.'
      },
      {
        label: 'Suggest pricing them by the exact minute the St. James organ last shook the windows',
        rewardChicken: 2,
        outcome:
          'He laughs as the flour puffs off his apron and hands you 2 crisp poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_boulema_book_cart',
    title: 'The Runaway Rain-Slicked Book Cart',
    neighborhood: 'Bloor & Avenue (ROM Precinct)',
    client: 'Harried Rare-Book Scout',
    prompt:
      'A book scout’s brass rolling cart broke free down Bloor Street carrying both rare Wirth prints and his payment crate of unfeathered poultry. His boulema says "walk calmly," while gravity clearly votes otherwise.',
    choices: [
      {
        label: 'Intercept the handle with graceful tailor-footwork and shelter the Wirth folios under your coat',
        rewardChicken: 3,
        outcome:
          'Not a single engraving gets damp! Overwhelmed with relief, the scout awards you 3 poultry tokens and whispers a bookstore-lease tip.'
      },
      {
        label: 'Wedge a stray wooden shim under the front caster right before the red puddle',
        rewardChicken: 2,
        outcome:
          'The cart halts an inch from the crimson kerb. He grins and hands you 2 unfeathered poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_great_book_glasshouse',
    title: 'Great Book of Nature Inventory',
    neighborhood: 'Allan Gardens Conservatory',
    client: 'Nocturnal Botanist-Magnetist',
    prompt:
      'Inside the steamy glasshouse, a botanist comparing the fronds of night-ferns to the Great Book of Nature misplaced her wax-wrapped poultry fee somewhere between the mandrakes and the warm iron pipes.',
    choices: [
      {
        label: 'Follow the gentle warmth of the steam pipes without rushing—letting emblematic attention guide you',
        rewardChicken: 3,
        outcome:
          'There it sits, dry as parchment on a terracotta saucer! She beams and insists you keep 3 poultry tokens for your collection.'
      },
      {
        label: 'Hum a steady F-major chord so the mandrakes point politely with their leaves',
        rewardChicken: 2,
        outcome:
          'The potted roots tilt left in charming unison. You recover the bundle and earn 2 poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_don_viaduct_trumps',
    title: 'Bridge of Twenty-Two Trumps',
    neighborhood: 'Lower Don Crimson Canal',
    client: 'Street-Corner Card Historian',
    prompt:
      'A wet wind scattered a historian’s reproduction set of Renaissance trionfi and Thoth study cards across the viaduct stones—alongside the unfeathered poultry he promised the night ferryman.',
    choices: [
      {
        label: 'Gather all twenty-two Trumps in exact Path order from XXI Universe down to 0 Fool',
        rewardChicken: 4,
        outcome:
          '“Wait—you even put Tzaddi on IV and Heh on XVII?! You’re a miracle!” He presses 4 poultry tokens into your hands. More books ahead!'
      },
      {
        label: 'Rescue the windblown poultry first before two polite canal-rats claim salvage rights',
        rewardChicken: 2,
        outcome:
          'The rats tip an imaginary cap and retreat. The historian chuckles and hands you 2 clean poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_lake_aleister_ferry_bell',
    title: 'The Submerged Bell Tally at Pier Four',
    neighborhood: 'Harbourfront & Lake Aleister',
    client: 'Sleepless Harbour Bell Keeper',
    prompt:
      'A bundled bell keeper on the timber pier dropped his waxed poultry parcel beside a wet iron cleat while counting echoes off Lake Aleister. Thick fog makes the dock pilings look twice as far away.',
    choices: [
      {
        label: 'Walk slow by the steady three beat slap of the lake water and lift the dry parcel cleanly',
        rewardChicken: 3,
        outcome:
          'The parcel stays bone dry! Grateful, the keeper presses 3 crisp poultry tokens into your glove along with a warm nod.'
      },
      {
        label: 'Ring the small brass pier bell once so the harbour mist parts for five clear seconds',
        rewardChicken: 2,
        outcome:
          'A clean F sharp ripples over the black water and reveals the package by your boot. You earn 2 unfeathered poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_hypnosis_pocket_watch',
    title: 'The Swinging Watch on Queen West',
    neighborhood: 'Queen West & Rush Lane',
    client: 'Doubtful Stage Mesmerist',
    prompt:
      'A nervous parlor hypnotist accidentally swung his brass pocket watch too close to his own supper basket and now cannot convince himself whether the four unfeathered drumsticks inside are real or merely suggested.',
    choices: [
      {
        label: 'Hand him a cool drumstick and tell him plain cold weight settles every trance',
        rewardChicken: 3,
        outcome:
          'He blinks twice and bursts out laughing at his own nerves. Relieved, he pays you 3 poultry tokens for snapping him awake.'
      },
      {
        label: 'Snap two fingers softly beside his ear and remind him the 501 car is approaching',
        rewardChicken: 2,
        outcome:
          'Nothing breaks a Victorian trance faster than hearing the 501 bell. He slips 2 clean poultry pieces into your satchel.'
      }
    ]
  },
  {
    id: 'pm_frieda_geometry_crate',
    title: 'Projective Geometry Crate on Bloor',
    neighborhood: 'Bloor & St. George',
    client: 'Thoth Geometry Drafter',
    prompt:
      'An architecture student tracing Lady Frieda Harris’s curved arcs in chalk stacked her unfeathered poultry delivery atop a precarious triangle of drafting stools right in the wind off Bloor.',
    choices: [
      {
        label: 'Anchor the base cleanly like Atu VIII Adjustment and carry the crate inside the vestibule',
        rewardChicken: 3,
        outcome:
          'Every chalk curve and every parcel survives intact. She beams and rewards you with 3 poultry tokens for your bookstore fund.'
      },
      {
        label: 'Weight the stool legs with two heavy hardcover dictionaries until she finishes the sketch',
        rewardChicken: 2,
        outcome:
          'Not a single wobble in the breeze. She thanks you warmly and hands over 2 fresh poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_ewk_cardigan_claim',
    title: 'Ticket 093 at the Midnight Press',
    neighborhood: 'Spadina & Baldwin',
    client: 'All Night Garment Clerk',
    prompt:
      'A sleepy cleaner behind a fogged Spadina counter found an unclaimed crate of unfeathered poultry sitting next to a dark green cardigan tagged 093, and needs someone steady to sort the midnight slips.',
    choices: [
      {
        label: 'Sort the numbered tickets neatly in pencil and set the green cardigan safely on the top cedar shelf',
        rewardChicken: 4,
        outcome:
          'The whole rack looks tidy within three minutes. Impressed by your calm hands, the clerk awards you 4 poultry tokens.'
      },
      {
        label: 'Check the pocket for an address card before moving the poultry crate off the damp step',
        rewardChicken: 2,
        outcome:
          'You find only a dry cedar needle, though the crate stays completely clean. The clerk slips 2 poultry pieces into your bag.'
      }
    ]
  },
  {
    id: 'pm_kensington_raccoon_truce',
    title: 'The Augusta Padlock Negotiation',
    neighborhood: 'Kensington Market',
    client: 'Exhausted Organic Grocer',
    prompt:
      'Three dignified raccoons have formed a calm semicircle around a grocer’s unfeathered poultry delivery outside Augusta Avenue, refusing to budge until someone acknowledges their Saturnian seniority.',
    choices: [
      {
        label: 'Offer them two crisp bruised apples from the compost box and bow politely before lifting the crate',
        rewardChicken: 3,
        outcome:
          'The senior raccoon inspects an apple, nods once, and leads the council down the lane. The grocer cheers and gives you 3 poultry tokens.'
      },
      {
        label: 'Tap a wooden yardstick twice on the curb like Justice Ma’at’s gavel to adjourn the meeting',
        rewardChicken: 2,
        outcome:
          'Respecting proper Osgoode procedure, the raccoons disperse cleanly. You collect 2 fresh poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_am930_antenna_coil',
    title: 'Pirate AM 930 Roof Aerial Errand',
    neighborhood: 'Cabbagetown & Parliament',
    client: 'Midnight Pirate Broadcaster',
    prompt:
      'A pirate radio host broadcasting fog alerts on AM 930 twisted his copper roof wire in the breeze and promises a poultry bounty if you steady the wooden reel while he finishes reading the Aquarius horoscope.',
    choices: [
      {
        label: 'Hold the copper tension steady in quiet silence until the whole broadcast clears static',
        rewardChicken: 3,
        outcome:
          'His voice booms crystal clear down to Lake Aleister! He signs off with a shoutout to dry socks and pays you 3 poultry tokens.'
      },
      {
        label: 'Wedge a cedar shim beneath the antenna bracket so the mist stops rattling the wire',
        rewardChicken: 2,
        outcome:
          'The static drops immediately. He tosses 2 wrapped poultry pieces down in a canvas tote.'
      }
    ]
  },
  {
    id: 'pm_osgoode_cow_gate_parcel',
    title: 'Stuck Between the Osgoode Cow Gates',
    neighborhood: 'Osgoode Hall & Queen',
    client: 'Late Night Law Articling Clerk',
    prompt:
      'A frazzled clerk tried to squeeze a wide wicker hamper of unfeathered drumsticks sideways through Osgoode Hall’s winding Victorian cow barriers and jammed the whole wicker rim fast between cast iron curls.',
    choices: [
      {
        label: 'Tilt the hamper gently forty five degrees along the curve of the gate without forcing the iron',
        rewardChicken: 3,
        outcome:
          'The wicker slides free without a single snapped reed! Relieved, the clerk hands you 3 unfeathered poultry tokens.'
      },
      {
        label: 'Lift the wrapped parcels out two at a time so the empty hamper slips clear effortlessly',
        rewardChicken: 2,
        outcome:
          'Simple common sense beats panic every time. He thanks you twice and gives you 2 crisp poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_510_transfer_puzzle',
    title: 'The 03:33 Transfer Slip Audit',
    neighborhood: 'Spadina & Dundas',
    client: 'Night Shift Fare Collector',
    prompt:
      'A collector in a glowing Spadina booth received twelve cryptic paper transfers punched with Hebrew path numbers instead of route stamps, pinned right atop his supper box of unfeathered wings.',
    choices: [
      {
        label: 'Match each punched number cleanly to its Liber 777 path so his shift sheet balances to zero',
        rewardChicken: 4,
        outcome:
          'His ledger closes cleanly to the penny! Amazed, he slides 4 spotless poultry tokens under the brass grille.'
      },
      {
        label: 'Stamp them all valid for mist travel and tidy his paper stack out of the draft',
        rewardChicken: 2,
        outcome:
          'He chuckles and stamps your notebook margin for luck before handing over 2 poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_st_james_sub_bass_tea',
    title: 'Sub Bass Vibration on King East',
    neighborhood: 'St. James & St. Lawrence',
    client: 'Baffled Tea Merchant',
    prompt:
      'Every time Friar Vau leans on the thirty two foot organ pedal, a nearby merchant’s stack of poultry tins dances half an inch closer to the edge of his oak counter.',
    choices: [
      {
        label: 'Slip folded felt tailor pads under the tins so the Taurus sub bass hums harmlessly underneath',
        rewardChicken: 3,
        outcome:
          'Total stability even through a full D minor chord! Delighted, the merchant awards you 3 poultry tokens.'
      },
      {
        label: 'Arrange the tins in a low balanced pyramid along the back shelf away from the glass',
        rewardChicken: 2,
        outcome:
          'Not a single rattle survives the next cadence. You walk out with 2 clean poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_bay_street_umbrella_drift',
    title: 'Windblown Parcels on Bay Canyon',
    neighborhood: 'Bay & Adelaide',
    client: 'Escaping Junior Analyst',
    prompt:
      'A sudden funnel gust between the black obsidian towers flipped a tired analyst’s umbrella inside out and sent his butcher paper poultry parcels sliding down the wet granite slope.',
    choices: [
      {
        label: 'Intercept the sliding parcels calmly before they hit the crimson street drain',
        rewardChicken: 3,
        outcome:
          'You catch every last parcel dry! Grateful beyond words, he insists you keep 3 poultry tokens for your bookstore jar.'
      },
      {
        label: 'Fix his bent umbrella rib with a spare brass tailor pin while gathering the nearest bundle',
        rewardChicken: 2,
        outcome:
          'His umbrella pops right back into shape. He laughs in disbelief and hands you 2 unfeathered poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_roncesvalles_rye_barter',
    title: 'Caraway Rye & Poultry Ledger',
    neighborhood: 'Roncesvalles Village',
    client: 'Pre Dawn Polish Baker',
    prompt:
      'A baker pulling dark rye loaves out of a brick oven mixed up two identical wax parcels and needs someone with a sharp eye to deliver the unfeathered poultry crate two doors south before his dough over proofs.',
    choices: [
      {
        label: 'Carry the heavy wax crate briskly down the dry brick lane and bring back a signed pencil slip',
        rewardChicken: 3,
        outcome:
          'Back in under two minutes with zero damp corners! He grins through a cloud of flour and gives you 3 poultry tokens.'
      },
      {
        label: 'Label both crates clearly in bold chalk so nobody mixes loaves and poultry again before sunrise',
        rewardChicken: 2,
        outcome:
          'He admires your crisp lettering and sends you east with 2 fresh poultry pieces.'
      }
    ]
  },
  {
    id: 'pm_high_park_owl_basket',
    title: 'The Quiet Sand Trail Basket',
    neighborhood: 'High Park Black Oaks',
    client: 'Nocturnal Owl Counter',
    prompt:
      'A naturalist counting owl calls beneath the black oaks accidentally left her wicker poultry payment basket beside the wrong sand fork and refuses to shine a bright flashlight that might spook the birds.',
    choices: [
      {
        label: 'Walk softly in the dark without speaking, letting your eyes adjust until the pale wicker glows beside the oak',
        rewardChicken: 4,
        outcome:
          'Not a single owl stirs, and you retrieve the basket intact! Thrilled by your quiet footwork, she rewards you with 4 poultry tokens.'
      },
      {
        label: 'Follow the faint scent of cedar twine along the north bench until your boot bumps the dry handle',
        rewardChicken: 2,
        outcome:
          'Clean recovery in total hush. She whispers thanks and slips 2 crisp poultry pieces into your coat pocket.'
      }
    ]
  }
];
