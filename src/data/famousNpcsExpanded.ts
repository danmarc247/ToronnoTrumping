import type { ExtraWanderer } from './extraWanderers';

export const FAMOUS_NPCS_EXPANDED: ExtraWanderer[] = [
  {
    id: 'wanderer_oscar_wild_card',
    name: 'Oscar Wild-Card',
    title: 'Velvet Epigrammatist of High Park',
    discipline: 'philosopher',
    parodyOf: 'Oscar Wilde',
    district: 'High Park Oak Canopy',
    pos: { x: -172, z: -48 },
    accentHex: 0xd94b78,
    relatedArcanaId: 'wands_queen',
    relatedArcanaName: 'Queen of Wands',
    greeting:
      'My dear tailor, I can resist anything except an unpaid espresso tab and this ghastly Queen West mist. Tell me, is your damp green cardigan a bold statement of Atu XI Lust, or did your laundry line break?',
    ramblingTheory:
      'Every dreary moralist in Toronno blames the red puddles on clogged drains. Nonsense! Liber AL I:41 states that the word of Sin is Restriction, which proves that wearing sensible galoshes is an offense against Leo and Water of Fire. Even the Queen of Wands rules from 21 degrees Pisces to 20 degrees Aries with a leopard at her heel, and I only got barred from three cafes for bringing a very damp alley cat.',
    questNudge:
      'Stroll southeast to the Queen West Velvet Salon and call on Madame Babalon for the Queen of Wands, Water of Fire, where bright nerve outshines every gloomy bylaw.',
    dillonAttempt:
      'Actually, Mr. Wilde, Crowley assigned the Queen of Wands to Water of Fire in Briah, where fierce poise meets steady self-command rather than skipping the bill...',
    interruption:
      'Skipping the bill! How dreadfully bourgeois, Dillon! I paid the barista in three sparkling paradoxes and a slightly damp carnation. If he wanted silver, he should have opened a bank on Bay Street.',
    dillonSigh:
      'I tried explaining Briah to a man in a lilac cape, and somehow I ended up feeling underdressed for a puddle.',
    dillonReply:
      'Mr. Wilde, Water of Fire in the Thoth deck is calm mastery of passion in Briah, not charming your way out of a four-dollar coffee receipt.',
    interruptedByNpc:
      'Four dollars and fifty cents, dear boy, plus oat milk! Do keep your Qabalistic accounting tidy, or I shall put your crooked lapel into Act Two.',
    dillonInnerThought:
      'Next time I hem a green velvet coat on Spadina, I am definitely hiding from theatrical critics.',
    targetNpcHint: {
      npcId: 'npc_babalon',
      npcName: 'Madame Babalon',
      locationLabel: 'Queen West Velvet Salon',
      buildingId: 'velvet_salon',
      districtId: 'queen_west'
    },
    quote: 'We are all in the gutter, but some of us are looking at the stars.',
    quoteAuthor: 'Oscar Wilde (Lady Windermere’s Fan, Act III)'
  },
  {
    id: 'wanderer_mary_shell_key',
    name: 'Mary Shell-Key',
    title: 'Galvanic Stitch-Scribe of The Annex',
    discipline: 'philosopher',
    parodyOf: 'Mary Shelley',
    district: 'The Annex Book-Ward',
    pos: { x: -110, z: -138 },
    accentHex: 0x7a9ee6,
    relatedArcanaId: 'major_16',
    relatedArcanaName: 'The Tower',
    greeting:
      'Step away from that buzzing streetcar pole, tailor! A blue spark jumped straight off the copper wire into my damp knitted scarf, and I am half convinced the fringe just blinked at me.',
    ramblingTheory:
      'People think my poor creature was assembled in Geneva, yet look at Toronno after midnight! Path 27 is Peh, value 80, ruled by Mars, Atu XVI The Tower, where the Eye of Shiva splits proud masonry with raw lightning. Every time a 510 tram arcs across the slush, Lake Aleister fog tries to knit itself into an eight-foot apprentice who only wants warm soup and a dry coat.',
    questNudge:
      'Head southeast to Bay Street Obsidian Necropolis and find Broker Peh of the Ruined Ticker for Atu XVI, The Tower, where Martian lightning clears false walls.',
    dillonAttempt:
      'Miss Shelley, in The Book of Thoth Atu XVI shows the Eye of Shiva shattering stale ego structures so the dove and serpent emerge, not a knitted scarf waking up...',
    interruption:
      'Quiet! Look closely at the third tassel on my sleeve! It just leaned toward your sewing kit. If it asks for a name, do NOT call it "Dillon Junior," we will never hear the end of it.',
    dillonSigh:
      'Twelve hours stitching cloaks, and now I am checking a Victorian novelist’s scarf for signs of independent life.',
    dillonReply:
      'Peh means Mouth, Miss Shelley, and Path 27 joins Netzach to Hod through Martian fire. Static from a winter wool scarf is probably just dry air.',
    interruptedByNpc:
      'That is exactly what Victor said right before his spare overcoat walked down the stairs and ate all the porridge! Stand back with your brass thimble!',
    dillonInnerThought:
      'Honestly, if a scarf can walk out of the Annex on its own, it is doing better with transit delays than I am.',
    targetNpcHint: {
      npcId: 'npc_shiva_broker',
      npcName: 'Broker Peh of the Ruined Ticker',
      locationLabel: 'Bay Street Obsidian Necropolis',
      districtId: 'financial'
    },
    quote: 'Beware; for I am fearless, and therefore powerful.',
    quoteAuthor: 'Mary Shelley (Frankenstein, Chapter 20)'
  },
  {
    id: 'wanderer_edgar_allan_crow',
    name: 'Edgar Allan Crow',
    title: 'Midnight Pigeon-Translator of Cabbagetown',
    discipline: 'psychologist',
    parodyOf: 'Edgar Allan Poe',
    district: 'Cabbagetown Gables',
    pos: { x: 124, z: -78 },
    accentHex: 0x8d6ec4,
    relatedArcanaId: 'major_18',
    relatedArcanaName: 'The Moon',
    greeting:
      'Hush, tailor! Observe that plump grey bird perched atop the recycling bin. I asked it whether the 506 streetcar will arrive before dawn, and it coughed up a stale blueberry crumb and whispered "Nevermore."',
    ramblingTheory:
      'Any clear scholar knows Cabbagetown is trapped under Path 29, Qoph, value 100, Pisces, Atu XVIII The Moon! Beneath the twin stone towers, Khephra pushes the midnight scarab while jackals watch every damp porch. Naturally a Toronno pigeon pecking a paper muffin box is an emissary of the Duat warning me that my rent cheque bounced in three astral worlds.',
    questNudge:
      'Walk south to the Lower Don Crimson Canal and speak with Vespera of the Crimson Canal for Atu XVIII, The Moon, where Khephra guides clear minds past dark illusion.',
    dillonAttempt:
      'Mr. Poe, Qoph really does guard the twilight passage of Pisces in Atu XVIII, though that bird looks much more like a regular Parliament Street pigeon than a raven...',
    interruption:
      'Do NOT insult the bird’s plumage! It is molting from metaphysical dread! Look at its tiny round eye: pure lunar melancholy, plus a bit of sesame seed on the beak.',
    dillonSigh:
      'A gloomy poet in Cabbagetown has adopted a plump pigeon as his astral omen, and the pigeon looks frankly unimpressed.',
    dillonReply:
      'Wait, Mr. Poe, Khephra in The Moon carries the hidden sun safely through the dark. You do not need to panic every time a bird stares at a pastry wrapper.',
    interruptedByNpc:
      'Easy for you to say, Dillon! You did not hear the radiator in my basement flat tap out three beats like a guilty conscience all through Tuesday!',
    dillonInnerThought:
      'I should tell him that bleeding the radiator valve with a brass key fixes most gothic hauntings, though he might write a poem about the wrench.',
    targetNpcHint: {
      npcId: 'npc_vespera',
      npcName: 'Vespera of the Crimson Canal',
      locationLabel: 'Lower Don Crimson Canal',
      districtId: 'lower_don'
    },
    quote: 'All that we see or seem is but a dream within a dream.',
    quoteAuthor: 'Edgar Allan Poe (A Dream Within a Dream)'
  },
  {
    id: 'wanderer_nikola_tesl_aether',
    name: 'Nikola Tesl-Aether',
    title: 'Hydro-Meter Resonator of Corktown',
    discipline: 'hypnotist',
    parodyOf: 'Nikola Tesla',
    district: 'Corktown Gasworks',
    pos: { x: 168, z: 62 },
    accentHex: 0x4fc3f7,
    relatedArcanaId: 'wands_8',
    relatedArcanaName: 'Eight of Wands',
    greeting:
      'Do not touch that damp lamppost with bare fingers, tailor! I have tuned the Corktown transformer hum to exactly 93 cycles per second, and my monthly hydro bill just arrived reading ninety-three dollars flat!',
    ramblingTheory:
      'People pay Toronno Hydro for copper wires when the Eight of Wands, Swiftness, Mercury in Sagittarius, already broadcasts pure alternating fire across Hod in Atziluth! In Greek gematria, Thelema is 93 and Agape is 93, which divides cleanly by three, just like my three-phase induction coil. Why else do the 504 streetcar sparks smell like ozone and toasted chestnuts?',
    questNudge:
      'Head northwest to the Lower Don Crimson Canal and meet Conductor Cheth of the 504 Astral for the Eight of Wands, Swiftness, where pure electric speech flashes straight.',
    dillonAttempt:
      'Mr. Tesla, Mercury in Sagittarius does capture lightning velocity in the Eight of Wands, and 93 really is Thelema and Agape, though your bill is probably high because you left six coils plugged in...',
    interruption:
      'Impossible! I unplugged the big coil after the neighbour’s spoons began floating toward Parliament Street! Clearly the municipal meter is jealous of wireless resonance!',
    dillonSigh:
      'I just got lectured on three-phase Qabalah by a man whose coat pockets are audibly humming in B-flat.',
    dillonReply:
      'If your spoons are floating down Corktown, Mr. Tesla, maybe turn down the voltage before Toronno Hydro sends an inspector with rubber boots.',
    interruptedByNpc:
      'Let them send three inspectors! Three, six, nine! I will dazzle their clipboards with a pocket rainbow and pay them in alternating sympathy!',
    dillonInnerThought:
      'Honestly, if he figures out free heating for my Spadina bedroom, I will happily agree that my hydro meter is a Solar cipher.',
    targetNpcHint: {
      npcId: 'npc_charioteer',
      npcName: 'Conductor Cheth of the 504 Astral',
      locationLabel: 'Lower Don Crimson Canal',
      districtId: 'lower_don'
    },
    quote: 'If you want to find the secrets of the universe, think in terms of energy, frequency and vibration.',
    quoteAuthor: 'Nikola Tesla (attributed aphorism)'
  },
  {
    id: 'wanderer_ada_love_lattice',
    name: 'Ada Love-Lattice',
    title: 'Analytical Punch-Card Loomist of St. Clair',
    discipline: 'philosopher',
    parodyOf: 'Ada Lovelace',
    district: 'St. Clair Escarpment Terrace',
    pos: { x: -40, z: -144 },
    accentHex: 0x69b8e8,
    relatedArcanaId: 'swords_6',
    relatedArcanaName: 'Six of Swords',
    greeting:
      'Hold up your streetcar transfer, tailor! Look at the little triangular holes punched along the paper margin. That is no ordinary transit validation. It is a Jacquard loom weaving a Six of Swords algorithm!',
    ramblingTheory:
      'Consider the math! Twenty-two Hebrew letters taken two at a time yield 231 Gates in Sefer Yetzirah, which Crowley mapped in Liber CCXXXI. And the Six of Swords is Science, Mercury in Aquarius, seated in Tiphareth of Yetzirah, where six blades meet at a calm rose-cross center. Every punched Toronno transfer slip is clearly a tiny Analytical Engine calculating when the next snowstorm hits Bloor.',
    questNudge:
      'Travel south to Harbourfront and climb The Citadel to meet Brother Tahuti for the Six of Swords, Science, where clear Mercury-ruled structure turns confusion into exact sight.',
    dillonAttempt:
      'Lady Lovelace, the Six of Swords really is Tiphareth of Yetzirah, Mercury in Aquarius, balancing crisp analytical poise, though my transfer just says "Valid Two Hours Westbound"...',
    interruption:
      'Precisely! A two-hour recursive loop with a westbound boundary condition! Give me three brass gears and a clean napkin, and I will make your transfer compose a sonnet about dry socks!',
    dillonSigh:
      'She turned my soggy paper bus transfer into a formal proof, and now I am scared to throw it in the bin.',
    dillonReply:
      'You know, Lady Lovelace, my Spadina sewing machine jams on simple wool seams. An Analytical Engine might struggle with Toronno slush.',
    interruptedByNpc:
      'Nonsense! A machine only jams when the programmer forgets the slush subroutine! Hand me your chalk pencil and hold my umbrella still.',
    dillonInnerThought:
      'If she rewrites the 510 streetcar timetable on the back of my receipt, half of Spadina will build her a statue.',
    targetNpcHint: {
      npcId: 'npc_tahuti',
      npcName: 'Brother Tahuti & Cynocephalus',
      locationLabel: 'The Citadel',
      buildingId: 'citadel',
      districtId: 'harbourfront'
    },
    quote: 'The Analytical Engine weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves.',
    quoteAuthor: 'Ada Lovelace (Notes on the Analytical Engine, Note A)'
  },
  {
    id: 'wanderer_charles_dar_win',
    name: 'Charles Dar-Win',
    title: 'Midnight Raccoon Naturalist of High Park',
    discipline: 'psychologist',
    parodyOf: 'Charles Darwin',
    district: 'High Park Outer Labyrinth',
    pos: { x: -222, z: -78 },
    accentHex: 0x68b87a,
    relatedArcanaId: 'major_13',
    relatedArcanaName: 'Death',
    greeting:
      'Quietly, tailor! Crouch behind this wet oak tree and watch the green compost bin. That ringed-tail marsupial-looking bandit just unlocked a triple latch with two thumbs and a smug expression.',
    ramblingTheory:
      'On the Galapagos I watched finch beaks adapt over millennia. Here in High Park, Toronno raccoons adapt to new municipal bin locks inside forty-eight hours! Clearly they embody Path 24, Nun, value 50, Scorpio, Atu XIII Death, the tireless alchemical transmutation where old forms break down so sharper life springs forth. Even the eagle and scorpion on the Thoth card look tame beside a raccoon holding a bagel.',
    questNudge:
      'Journey east to the Lower Don Crimson Canal and speak with Vespera of the Crimson Canal for Atu XIII, Death, where Scorpio turns decay into fresh dancing life.',
    dillonAttempt:
      'Mr. Darwin, Nun does govern Scorpio and putrefaction into rebirth in Atu XIII Death, though those raccoons are mostly evolving to steal garlic crusts off Bloor West...',
    interruption:
      'Shh! Look! The largest one just untied a double knot and politely passed a crust to its cousin! Remarkable cooperative selection! Quick, lend me your measuring tape to log its tail stripes!',
    dillonSigh:
      'I am not putting my good Spadina tailoring tape anywhere near a High Park raccoon’s paws.',
    dillonReply:
      'Mr. Darwin, in Liber 777 Nun means Fish and joins Tiphareth to Netzach. That raccoon is just very determined about leftover sourdough.',
    interruptedByNpc:
      'And what is sourdough if not living fermentation under Scorpio, Dillon? Observe how it washes the crust in the crimson puddle first! Pure empirical elegance!',
    dillonInnerThought:
      'He has filled twelve pages of field notes on one fat raccoon, and honestly I respect the commitment.',
    targetNpcHint: {
      npcId: 'npc_vespera',
      npcName: 'Vespera of the Crimson Canal',
      locationLabel: 'Lower Don Crimson Canal',
      districtId: 'lower_don'
    },
    quote: 'There is grandeur in this view of life, with its several powers, having been originally breathed into a few forms or into one.',
    quoteAuthor: 'Charles Darwin (On the Origin of Species, Chapter 14)'
  },
  {
    id: 'wanderer_albert_ein_sign',
    name: 'Albert Ein-Sign',
    title: 'Streetcar Relativity Checker of Eglinton',
    discipline: 'philosopher',
    parodyOf: 'Albert Einstein',
    district: 'Eglinton Astral Observatory',
    pos: { x: -38, z: -214 },
    accentHex: 0xf2c95c,
    relatedArcanaId: 'major_20',
    relatedArcanaName: 'The Aeon',
    greeting:
      'Aha, a tailor with a pocket watch! Tell me honestly: when you wait in cold slush for the 510 tram, five minutes stretch into a century, yet when you sit by a warm soup bowl, an hour vanishes in a blink. Relativity!',
    ramblingTheory:
      'Everyone stares at equations and misses the obvious Toronno proof! Path 31 is Shin, value 300, Fire and Spirit, Atu XX The Aeon, where Nuit arches over Hadit and Ra-Hoor-Khuit announces a fresh measure of time. And Crowley’s formula 0 = 2 is practically a conservation law: matter and negative gravitational energy balance to zero, which explains why my umbrella always turns inside out right when the wind stops!',
    questNudge:
      'Walk straight south down University to Queen’s Park and consult the Silent Busker (Hoor-paar-kraat) for Atu XX, The Aeon, where Shin wakes a new solar horizon.',
    dillonAttempt:
      'Professor Einstein, comparing 0 = 2 to zero-sum cosmic balance and Atu XX The Aeon is genuinely clever, though the 510 streetcar is usually just stuck behind a delivery van...',
    interruption:
      'A delivery van moving in an accelerated frame of reference, Dillon! Imagine riding on a beam of neon light past Dundas Square! You would look down and see Foreman Malachi waving his yardstick in slow motion!',
    dillonSigh:
      'Even thought experiments about the speed of light cannot keep Foreman Malachi out of my evening.',
    dillonReply:
      'Professor, Shin equals 300, the same value as Ruach Elohim, Spirit of the Gods. Does spacetime also explain why my socks get wet before I even step outside?',
    interruptedByNpc:
      'That is simple quantum tunneling of damp wool! Do not worry, I stopped wearing socks years ago because my big toe always pokes a hole in them anyway!',
    dillonInnerThought:
      'A Nobel physicist just gave me permission to stop worrying about my socks. Tonight might actually be looking up.',
    targetNpcHint: {
      npcId: 'npc_kether_child',
      npcName: 'The Silent Busker (Hoor-paar-kraat)',
      locationLabel: "Queen's Park (The Sephirotic Circle)",
      districtId: 'queens_park'
    },
    quote: 'Imagination is more important than knowledge.',
    quoteAuthor: 'Albert Einstein (Saturday Evening Post interview, 1929)'
  },
  {
    id: 'wanderer_marie_cur_eye',
    name: 'Marie Cur-Eye',
    title: 'Luminous Kiln-Assayer of Leslieville',
    discipline: 'philosopher',
    parodyOf: 'Marie Curie',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 218, z: 10 },
    accentHex: 0x6ef0b4,
    relatedArcanaId: 'major_14',
    relatedArcanaName: 'Art',
    greeting:
      'Stand two paces back from that green subway exit sign, tailor! Notice the faint pale shimmer in the brick mist? I have been scraping soot off Leslieville kilns all night hunting for a milligram of pure luminescence.',
    ramblingTheory:
      'Alchemists muttered about turning lead into gold without ever weighing their pitchblende! Look at Path 25, Samekh, value 60, Sagittarius, Atu XIV Art, where Fire and Water marry inside the cauldron under V.I.T.R.I.O.L. True transmutation happens for real as atoms rearrange their hearts and glow in the dark, much like my tea thermos after I set it beside a stray lump of ore.',
    questNudge:
      'Head southwest to the Distillery Alchemical Crucible and visit Ignis the Tax-Exempt Dragon for Atu XIV, Art, where disciplined heat marries stubborn opposites.',
    dillonAttempt:
      'Madame Curie, linking Atu XIV Art and V.I.T.R.I.O.L. to real atomic transmutation fits Crowley’s motto "The Method of Science, the Aim of Religion," though please do not drink from a glowing thermos...',
    interruption:
      'Do not fuss, Dillon! It is merely chamomile tea with a dash of honey! Though I admit the tin cup warms itself nicely without needing a stove in this dreadful lake wind.',
    dillonSigh:
      'I just begged a double Nobel laureate not to store glowing rocks next to her chamomile tea.',
    dillonReply:
      'Madame Curie, Samekh means Prop and links Tiphareth to Yesod. Still, a regular lantern from Kensington is much safer than glowing kiln dust.',
    interruptedByNpc:
      'Safe things rarely teach us anything new, young tailor. Now hold this glass vial while I measure the brick rain! Wait, why are you tucking your hands behind your back?',
    dillonInnerThought:
      'My hands already ache from twelve hours of needlework. I do not need them glowing mint green in the dark.',
    targetNpcHint: {
      npcId: 'npc_ignis',
      npcName: 'Ignis the Tax-Exempt Dragon',
      locationLabel: 'Distillery Alchemical Crucible',
      buildingId: 'distillery_crucible',
      districtId: 'distillery'
    },
    quote: 'Nothing in life is to be feared, it is only to be understood.',
    quoteAuthor: 'Marie Curie (quoted in Our Precarious Habitat)'
  },
  {
    id: 'wanderer_virginia_woof',
    name: 'Virginia Woof',
    title: 'Stream-of-Consciousness Tenant of Rosedale',
    discipline: 'psychologist',
    parodyOf: 'Virginia Woolf',
    district: 'Rosedale Ravine Shadows',
    pos: { x: 124, z: -180 },
    accentHex: 0x7cb9e8,
    relatedArcanaId: 'cups_queen',
    relatedArcanaName: 'Queen of Cups',
    greeting:
      'Five hundred pounds a year and a room with a lock on the door, tailor! In Toronno that barely rents a damp closet above a bakery whose radiator clanks like a melancholy lighthouse.',
    ramblingTheory:
      'Watch how a single chime of a distant streetcar ripples through a person’s whole memory! That is the Queen of Cups, Water of Water, ruling from 21 degrees Gemini to 20 degrees Cancer in Briah, where Binah’s still surface mirrors every passing cloud without speaking a word. Meanwhile, my landlord thinks a leaky skylight counts as "private access to Nuit’s starry firmament" and raised my rent forty dollars.',
    questNudge:
      'Walk south to St. Lawrence Star-Cistern and meet Keeper Heh of the Star-Cistern for the Queen of Cups, Water of Water, whose calm mirror reveals what lies beneath surface noise.',
    dillonAttempt:
      'Mrs. Woolf, the Queen of Cups in Binah really does reflect every ripple like stream-of-consciousness prose, and honestly a quiet room with a brass lock is my whole dream too...',
    interruption:
      'Then guard your inkpot and your kettle fiercely, Dillon! Wait, did that owl in Rosedale Ravine just hoot in three-quarter time? Hold still, I must jot down the exact shade of violet in that puddle before a cab splashes it!',
    dillonSigh:
      'She wrote six lyrical sentences about a puddle and somehow made my wet boots sound deeply poetic.',
    dillonReply:
      'Binah equals 67 in Hebrew, Mrs. Woolf, the Great Sea of Understanding. Though I agree a working radiator valve helps understanding along.',
    interruptedByNpc:
      'A working radiator valve, a teapot, and nobody barging in to ask where their mismatched socks went! That is the true Supernal Triad, Dillon.',
    dillonInnerThought:
      'When I finally open my own little bookshop on Spadina, I am definitely putting a solid brass lock on the reading room door.',
    targetNpcHint: {
      npcId: 'npc_nuit_keeper',
      npcName: 'Keeper Heh of the Star-Cistern',
      locationLabel: 'St. Lawrence Star-Cistern',
      buildingId: 'star_cistern',
      districtId: 'st_lawrence'
    },
    quote: 'A woman must have money and a room of her own if she is to write fiction.',
    quoteAuthor: 'Virginia Woolf (A Room of One’s Own, Chapter 1)'
  },
  {
    id: 'wanderer_franz_kaf_car',
    name: 'Franz Kaf-Car',
    title: 'Midnight Bylaw Petitioner of Fort York',
    discipline: 'psychologist',
    parodyOf: 'Franz Kafka',
    district: 'Fort York Obsidian Ramparts',
    pos: { x: -172, z: 88 },
    accentHex: 0xa68966,
    relatedArcanaId: 'wands_10',
    relatedArcanaName: 'Ten of Wands',
    greeting:
      'Excuse me, tailor, do you know which office stamps Form 418-B for walking with damp heels after midnight? I woke up this morning feeling suspiciously like an oversized beetle, and City Hall still mailed me a parking ticket!',
    ramblingTheory:
      'Consider the Ten of Wands, Oppression, Saturn in Sagittarius, seated down in Malkuth of Atziluth! Ten heavy staves crush the spark of Will beneath endless rules, just like a clerk telling me my appeal can only be heard at Casa Loma on Tuesdays that fall on a leap year. Even Atu IV The Emperor, Tzaddi, value 90, NOT The Star, would weep at Toronno’s zoning binder.',
    questNudge:
      'Head northeast to the Spadina Wizard-Overgarment Sweatshop and confront Foreman Malachi for the Ten of Wands, Oppression, learning how to break dead weight without losing your fire.',
    dillonAttempt:
      'Herr Kafka, Saturn in Sagittarius in the Ten of Wands really does show fire suffocated by blind force, and you do not even own a car so why keep that ticket...',
    interruption:
      'Because if I throw the ticket away, an unseen committee at Fort York will declare me in contempt of sidewalk! Look, there is a footnote in four-point font requiring three witnesses and a dry handkerchief!',
    dillonSigh:
      'A man without a car is agonizing over a Toronno parking ticket at two in the morning, and somehow I feel guilty on his behalf.',
    dillonReply:
      'Liber AL I:41 says the word of Sin is Restriction, Herr Kafka. Maybe crumble up Form 418-B and go get a warm roll.',
    interruptedByNpc:
      'Crumble an official yellow slip?! Heavens, Dillon, what if the Clerk of the Gate inspects my pockets at dawn? Please stop rustling your coat because it sounds like an audit!',
    dillonInnerThought:
      'Between him and Ignis the tax-exempt dragon, Toronno bureaucracy has clearly achieved its own minor Sephirah.',
    targetNpcHint: {
      npcId: 'npc_foreman',
      npcName: 'Foreman Malachi',
      locationLabel: 'Spadina Wizard-Overgarment Sweatshop',
      buildingId: 'sweatshop',
      districtId: 'spadina'
    },
    quote: 'A book must be the axe for the frozen sea within us.',
    quoteAuthor: 'Franz Kafka (Letter to Oskar Pollak, January 1904)'
  },
  {
    id: 'wanderer_fyodor_dosto_yev',
    name: 'Fyodor Dosto-Yev',
    title: 'Feverish Soup-Debtor of Humber Pier',
    discipline: 'psychologist',
    parodyOf: 'Fyodor Dostoevsky',
    district: 'Humber Mist Pier',
    pos: { x: -270, z: 62 },
    accentHex: 0xc95a4b,
    relatedArcanaId: 'swords_9',
    relatedArcanaName: 'Nine of Swords',
    greeting:
      'Stop, brother tailor! Gaze into my feverish eyes! Yesterday I borrowed four dollars from my landlady for a bowl of red lentil soup, and all night I paced Humber Pier wondering whether my conscience is an abyss!',
    ramblingTheory:
      'Look at the Nine of Swords, Cruelty, Mars in Gemini, Yesod of Yetzirah! Nine jagged blades drip anguish onto an anxious skull because the mind turns every small debt into a courtroom drama! Only when you hang inverted in Atu XII The Hanged Man, Mem, value 40, Path 23, do you realize that self-torment is just vanity wearing a hair shirt.',
    questNudge:
      'Journey east to Union Crypt and speak with Porter Mem the Inverted for the Nine of Swords, Cruelty, where clear surrender silences the mind’s endless self-trial.',
    dillonAttempt:
      'Mr. Dostoevsky, Mars in Gemini in Yesod really does capture sleepless mental cruelty, though four dollars for lentil soup is hardly a metaphysical catastrophe...',
    interruption:
      'Four dollars! Plus seventy-five cents for an extra rye roll I ate with trembling pride! Tell me honestly, Dillon: if everything were permitted, would a man still return the soup spoon?!',
    dillonSigh:
      'He turned a four-dollar bowl of soup into a six-hundred-page moral crisis on a wet pier.',
    dillonReply:
      'Just pay your landlady back tomorrow, Mr. Dostoevsky, and wash the spoon. Even Yesod appreciates simple errands.',
    interruptedByNpc:
      'Ah, you speak with saintly simplicity, Alyosha! Wait, your name is Dillon? Even better! Walk with me twelve paces and let us confess our worst tailoring sins to Lake Aleister!',
    dillonInnerThought:
      'My worst tailoring sin is sewing one pocket slightly crooked on Tuesday, and I am definitely not confessing it to a lake.',
    targetNpcHint: {
      npcId: 'npc_hanged_porter',
      npcName: 'Porter Mem the Inverted',
      locationLabel: 'Union Crypt',
      buildingId: 'union_crypt',
      districtId: 'financial'
    },
    quote: 'Beauty will save the world.',
    quoteAuthor: 'Fyodor Dostoevsky (The Idiot, Part III, Chapter 5)'
  },
  {
    id: 'wanderer_herman_mel_veil',
    name: 'Herman Mel-Veil',
    title: 'Ferry-Fog Harpooner of Eastern Esplanade',
    discipline: 'philosopher',
    parodyOf: 'Herman Melville',
    district: 'Eastern Ferry Esplanade',
    pos: { x: 88, z: 120 },
    accentHex: 0x4b7ea8,
    relatedArcanaId: 'major_21',
    relatedArcanaName: 'The Universe',
    greeting:
      'Call me Ish-Mail, tailor! Look out past the iron mooring bollards into the Lake Aleister fog! There she blows, a colossal white vessel breaching the mist with two flashing amber headlights!',
    ramblingTheory:
      'Landlubbers claim it is merely the 1:15 Toronno Island ferry returning empty from Ward’s Island. Blind fools! In Hebrew gematria, Malkuth equals 496 and Leviathan equals 496, the exact third Perfect Number! And Path 32 is Tau, value 400, Saturn and Earth, Atu XXI The Universe, where the dancer weaves matter inside the great coiled serpent. Every ferry horn on this pier is Leviathan clearing its throat!',
    questNudge:
      'Head northwest to the Spadina Wizard-Overgarment Sweatshop and meet Foreman Malachi for Atu XXI, The Universe, where Malkuth grounds the entire Tree in sturdy craft.',
    dillonAttempt:
      'Mr. Melville, Malkuth really does equal Leviathan at 496, and Tau is Path 32, Atu XXI The Universe, though you can literally read "TRILLIUM FERRY" painted on the hull...',
    interruption:
      'A clever painted mask worn by the white leviathan of the deep! Hand me that damp broomstick by the ticket booth! No, wait, the deckhand just waved at me and offered a paper cup of tea. Even Ahab pauses for hot tea.',
    dillonSigh:
      'He nearly harpooned the municipal island ferry, and then settled down immediately for a paper cup of pekoe.',
    dillonReply:
      'Atu XXI is the starting door of the whole ascent from Malkuth, Mr. Melville. Plus the ferry deckhand looks tired enough without dodging broomsticks.',
    interruptedByNpc:
      'Aye, lad, every sailor on a damp night shift carries a bit of Saturn in his knees. Share a dry biscuit with me and watch the fog lift!',
    dillonInnerThought:
      'Honestly, standing by the harbour lights with a sea captain who respects a good tea break is not the worst part of my night.',
    targetNpcHint: {
      npcId: 'npc_foreman',
      npcName: 'Foreman Malachi',
      locationLabel: 'Spadina Wizard-Overgarment Sweatshop',
      buildingId: 'sweatshop',
      districtId: 'spadina'
    },
    quote: 'It is not down on any map; true places never are.',
    quoteAuthor: 'Herman Melville (Moby-Dick, Chapter 12)'
  },
  {
    id: 'wanderer_william_blakey',
    name: 'William Blakey',
    title: 'Prophetic Pylon-Engraver of Danforth',
    discipline: 'hypnotist',
    parodyOf: 'William Blake',
    district: 'Danforth Lantern Row',
    pos: { x: 170, z: -78 },
    accentHex: 0xffa73b,
    relatedArcanaId: 'major_19',
    relatedArcanaName: 'The Sun',
    greeting:
      'Halt, bright tailor of the looms! Do not walk blindly past that glowing orange construction cone on Danforth! Look with fourfold vision: a choir of blazing seraphs is warming its wings around that plastic spire!',
    ramblingTheory:
      'Single vision sees a municipal roadblock and a damp pothole. Fourfold vision beholds Path 30, Resh, value 200, Sol, Atu XIX The Sun, where twin children dance free beyond the garden wall! Crowley himself praised my Marriage of Heaven and Hell because Energy is Eternal Delight, and that flickering yellow barricade lamp is practically a miniature sunrise on Pape!',
    questNudge:
      'Travel west to Kensington Wax-Foundry and seek Dr. Sigmund Jung-Quack for Atu XIX, The Sun, where Resh burns away gloomy single-vision cobwebs.',
    dillonAttempt:
      'Mr. Blake, Path 30 Resh links Hod to Yesod as Atu XIX The Sun, and your Marriage of Heaven and Hell deeply shaped Crowley, though that really is a city sewer cone...',
    interruption:
      'Aha! You look WITH the eye instead of THROUGH the eye, Dillon! Cleanse the doors of perception right now! Wait, mind your boot, the city crew really did leave wet cement beside the seraphs.',
    dillonSigh:
      'A visionary engraver just saved my boots from wet cement while insisting angels live inside a traffic pylon.',
    dillonReply:
      'I appreciate the warning about the cement, Mr. Blake. Resh equals 200, and wet ankles do tend to dim fourfold vision.',
    interruptedByNpc:
      'Then walk lightly, brother of the needle! Every stitch sewn with honest joy builds Jerusalem right here between Danforth and Spadina!',
    dillonInnerThought:
      'Honestly, calling my cramped sweatshop work "building Jerusalem" almost makes my aching fingers feel proud.',
    targetNpcHint: {
      npcId: 'npc_quack',
      npcName: 'Dr. Sigmund Jung-Quack',
      locationLabel: 'Kensington Wax-Foundry & Arcane Supplies',
      buildingId: 'wax_foundry',
      districtId: 'kensington'
    },
    quote: 'If the doors of perception were cleansed every thing would appear to man as it is, Infinite.',
    quoteAuthor: 'William Blake (The Marriage of Heaven and Hell, Plate 14)'
  },
  {
    id: 'wanderer_alan_tur_ring',
    name: 'Alan Tur-Ring',
    title: 'Crosswalk Tape-Decoder of Forest Hill',
    discipline: 'philosopher',
    parodyOf: 'Alan Turing',
    district: 'Forest Hill Ravensgate',
    pos: { x: -154, z: -191 },
    accentHex: 0x5cd6b8,
    relatedArcanaId: 'major_1',
    relatedArcanaName: 'The Magus',
    greeting:
      'Listen to the pedestrian crosswalk signal clicking at the corner, tailor! Click, pause, click, click. I have been standing in the drizzle for twenty minutes trying to decide whether it passes the Imitation Game.',
    ramblingTheory:
      'Every computation reduces to a tape of discrete marks read step by step, which maps cleanly onto Path 12, Beth, value 2, Mercury, Atu I The Magus! In Liber I vel Magi, the Magus utters a Word that encodes an entire universe out of binary polarity, 0 = 2. If I can crack the cycle timing of Toronno’s traffic lights, nobody will ever stand shivering on a red corner again!',
    questNudge:
      'Head far southeast to Harbourfront and ascend The Citadel to face Brother Tahuti for Atu I, The Magus, Master of the Logos and exact symbolic code.',
    dillonAttempt:
      'Dr. Turing, Beth links Kether to Binah as the Word of Mercury, and your universal tape really does echo the Magus juggling symbols, though that crosswalk button only resets if you actually press it...',
    interruption:
      'Wait, you mean the metal button on the pole is an input register?! I assumed the signal was running an autonomous halting test! No wonder the red hand has been staring at me since midnight!',
    dillonSigh:
      'One of the greatest mathematical minds of the twentieth century got outsmarted by a Toronno push-to-walk button.',
    dillonReply:
      'Press it firmly once, Dr. Turing. Twice does not speed up Mercury, even in Forest Hill.',
    interruptedByNpc:
      'Brilliant! Look, the white walking figure appeared instantly! I shall note that in my margin right beside my equation for pinecone spirals!',
    dillonInnerThought:
      'Teaching Alan Turing how to cross a Toronno street is definitely going into my notebook tonight.',
    targetNpcHint: {
      npcId: 'npc_tahuti',
      npcName: 'Brother Tahuti & Cynocephalus',
      locationLabel: 'The Citadel',
      buildingId: 'citadel',
      districtId: 'harbourfront'
    },
    quote: 'We can only see a short distance ahead, but we can see plenty there that needs to be done.',
    quoteAuthor: 'Alan Turing (Computing Machinery and Intelligence, 1950)'
  },
  {
    id: 'wanderer_jorge_luis_barge',
    name: 'Jorge Luis Barge',
    title: 'Infinite Transit-Map Librarian of the Bluffs',
    discipline: 'philosopher',
    parodyOf: 'Jorge Luis Borges',
    district: 'Scarborough Bluffs Overlook',
    pos: { x: 268, z: -78 },
    accentHex: 0xc299f2,
    relatedArcanaId: 'major_2',
    relatedArcanaName: 'The Priestess',
    greeting:
      'Good evening, tailor. I folded this damp Toronno transit map inside out three times, and now every single bus route converges on a tiny glowing point beneath the nineteenth cellar step of a Bloor Street bookshop.',
    ramblingTheory:
      'In Hebrew, Aleph spelled in full equals 111, the hidden point containing every angle of space at once. Meanwhile Path 13 is Gimel, value 3, the Camel of Atu II The Priestess, linking Tiphareth straight across the Abyss to Kether! What is a hexagonal library of all possible books except a slightly drier version of Toronno’s secondhand alleys, where every volume quotes an earlier volume that was never printed?',
    questNudge:
      'Travel west to the Bloor Crystal Precinct and enter the ROM Crystal Vault to meet Curator-Priestess Brenda for Atu II, The Priestess, guardian of the veiled bridge.',
    dillonAttempt:
      'Senor Borges, Path 13 Gimel does bridge the Abyss in Atu II The Priestess, and Aleph equals 111 just like Wonder, though I think you just folded the East End bus panel over West End...',
    interruption:
      'Ah, symmetry! East mirrors West, the Bluffs mirror High Park, and perhaps I am only a footnote being dreamed by a tired garment worker on Spadina! Wait, do you feel fictional, Dillon?',
    dillonSigh:
      'My soggy heels feel painfully real, which is more than I can say for this folded transit map.',
    dillonReply:
      'If I am dreaming you up, Senor Borges, could you kindly dream a dry bus shelter onto this cliff edge?',
    interruptedByNpc:
      'Alas, in my labyrinths there are infinite mirrors and tigers, but rarely a heated bench. Still, take this bookmark. It lists three books that do not exist yet.',
    dillonInnerThought:
      'I tucked the bookmark into my coat anyway. Knowing Toronno, one of those imaginary books is already on sale in Kensington.',
    targetNpcHint: {
      npcId: 'npc_brenda',
      npcName: 'Curator-Priestess Brenda',
      locationLabel: 'ROM Crystal Vault',
      buildingId: 'rom_vault',
      districtId: 'bloor_yorkville'
    },
    quote: 'I have always imagined that Paradise will be a kind of library.',
    quoteAuthor: 'Jorge Luis Borges (Poem of the Gifts)'
  },
  {
    id: 'wanderer_frida_kah_lo',
    name: 'Frida Kah-Lo',
    title: 'Cobalt-Shawl Painter of Roncesvalles',
    discipline: 'philosopher',
    parodyOf: 'Frida Kahlo',
    district: 'Roncesvalles Ridge',
    pos: { x: -172, z: 10 },
    accentHex: 0xe83b5c,
    relatedArcanaId: 'major_11',
    relatedArcanaName: 'Lust',
    greeting:
      'Look at the color of this street, tailor! Half of Toronno wears funeral grey to hide from the drizzle, so I brought cobalt blue, marigold yellow, and vermilion red to wake up Roncesvalles!',
    ramblingTheory:
      'People think pain means shrinking into a polite whisper. Nonsense! Path 19 is Teth, value 9, Leo, Atu XI Lust, where Babalon rides the solar-serpent Beast without flinching! And in Greek gematria Babalon sums to 156, the exact number of Zion and fierce zeal. When my spine aches in this damp wind, I paint louder flowers until the grey mist surrenders.',
    questNudge:
      'Walk east to the Queen West Velvet Salon and meet Madame Babalon for Atu XI, Lust, where fearless Leo vitality turns hardship into living flame.',
    dillonAttempt:
      'Senora Kahlo, Crowley explicitly renamed Atu XI from Strength to Lust because Teth and Leo mean ecstatic union with life rather than polite endurance...',
    interruption:
      'Exactly! And look at your cloak, Dillon! Good stitching, terrible color! Stand still for two minutes while I pin a bright scarlet ribbon to your collar so the streetlamps can actually see you!',
    dillonSigh:
      'Foreman Malachi is going to have a fit over this scarlet ribbon, and honestly I am keeping it pinned anyway.',
    dillonReply:
      'Thank you, Senora Kahlo. Nobody on Spadina ever compliments my seamwork and adds marigold flair at the same time.',
    interruptedByNpc:
      'Tailors and painters are cousins, amigo! We both hold the world together with steady hands and stubborn pigment. Now walk tall through that red puddle!',
    dillonInnerThought:
      'For the first time all night, my patched black coat looks like something worth wearing.',
    targetNpcHint: {
      npcId: 'npc_babalon',
      npcName: 'Madame Babalon',
      locationLabel: 'Queen West Velvet Salon',
      buildingId: 'velvet_salon',
      districtId: 'queen_west'
    },
    quote: 'Feet, what do I need you for when I have wings to fly?',
    quoteAuthor: 'Frida Kahlo (Diary entry, 1953)'
  },
  {
    id: 'wanderer_salvador_dal_key',
    name: 'Salvador Dal-Key',
    title: 'Soft-Mozzarella Surrealist of Yorkville',
    discipline: 'hypnotist',
    parodyOf: 'Salvador Dali',
    district: 'Yorkville Cloister',
    pos: { x: 26, z: -108 },
    accentHex: 0xf0b842,
    relatedArcanaId: 'major_12',
    relatedArcanaName: 'The Hanged Man',
    greeting:
      'Behold, tailor! Do not blink! I sat on a warm mozzarella bun on a Yorkville stone bench, and it melted into a flawless soft pocket watch suspended across Path 23!',
    ramblingTheory:
      'Dull realists call it a ruined snack. My paranoiac-critical method immediately reveals Path 23, Mem, value 40, Water, Atu XII The Hanged Man! When you invert ordinary gravity, cheese turns into liquid chronology, my waxed moustache receives radio signals straight from Lake Aleister, and every overpriced Yorkville awning melts gently onto the cobblestones.',
    questNudge:
      'Head straight south down Bay Street to Union Crypt and visit Porter Mem the Inverted for Atu XII, The Hanged Man, where inverted sight frees you from stiff habit.',
    dillonAttempt:
      'Senor Dali, Atu XII The Hanged Man really does invert perception in the waters of Mem between Geburah and Hod, though your coat pocket is dripping melted provolone...',
    interruption:
      'Magnificent! Liquid marble flowing from my wool lapel! Quick, Dillon, hold a tin key in your left hand over a brass plate! The exact microsecond you nod off and drop the key, you will dream up seventy-eight flawless velvet patterns!',
    dillonSigh:
      'If I fall asleep holding a metal key in Yorkville, someone is going to call security before I finish dreaming.',
    dillonReply:
      'Wait, Senor Dali, dropping a key into a tin plate really is a clever hypnagogic trick, though maybe wipe the cheese off your cuff first.',
    interruptedByNpc:
      'Never wipe away a masterpiece of accidental dairy! The sole difference between me and a madman is that I am not mad, and I bring extra napkins!',
    dillonInnerThought:
      'He actually does have a stack of monogrammed napkins in his other pocket. Surrealism is weirdly organized.',
    targetNpcHint: {
      npcId: 'npc_hanged_porter',
      npcName: 'Porter Mem the Inverted',
      locationLabel: 'Union Crypt',
      buildingId: 'union_crypt',
      districtId: 'financial'
    },
    quote: 'The only difference between me and a madman is that I am not mad.',
    quoteAuthor: 'Salvador Dali (attributed remark)'
  },
  {
    id: 'wanderer_marcel_proost',
    name: 'Marcel Proost',
    title: 'Bakery-Vent Memory Chronicler of Forest Hill',
    discipline: 'psychologist',
    parodyOf: 'Marcel Proust',
    district: 'Forest Hill Ravensgate',
    pos: { x: -110, z: -178 },
    accentHex: 0xd9a87e,
    relatedArcanaId: 'cups_6',
    relatedArcanaName: 'Six of Cups',
    greeting:
      'Pardon me, tailor, do not step in front of that warm basement vent! A tiny puff of cinnamon toast just drifted up from a kitchen below, and I am currently trapped in Volume Four of a memory from 1907.',
    ramblingTheory:
      'Voluntary memory is a clumsy filing cabinet, yet one accidental whiff of warm butter unlocks the Six of Cups, Pleasure, Sun in Scorpio, Tiphareth of Briah! Notice how the solar flame dives straight into deep Scorpio water and blooms into radiant remembrance. If I stand over this exhaust grate ten more minutes, I shall recall the exact thread count of my aunt’s tea cozy.',
    questNudge:
      'Head south to the Queen West Velvet Salon and speak with Madame Babalon for the Six of Cups, Pleasure, where Sun in Scorpio wakes warm, unforced joy.',
    dillonAttempt:
      'Monsieur Proust, Sun in Scorpio in Tiphareth of Briah really is the deep golden root of Pleasure in the Six of Cups, though you might catch a chill standing in a damp alley...',
    interruption:
      'I have lined my wool overcoat with cork strips against drafts and streetcar noise, Dillon! Wait, why does your sleeve smell faintly of cedar chalk and peppermint tea? Stop moving, because you just triggered a three-hundred-page digression about a quiet haberdasher!',
    dillonSigh:
      'My sleeve lint just accidentally became a minor character in a French literary masterpiece.',
    dillonReply:
      'It is peppermint tea from the Spadina sweatshop kettle, Monsieur Proust. Nothing grand, just what keeps our hands warm.',
    interruptedByNpc:
      'Nothing grand?! Mon dieu, the humblest teacup holds an entire cathedral of lost afternoons! Promise me you will write down the smell of that kettle before dawn!',
    dillonInnerThought:
      'Maybe keeping my little notebook of Toronno odds and ends is not so silly after all.',
    targetNpcHint: {
      npcId: 'npc_babalon',
      npcName: 'Madame Babalon',
      locationLabel: 'Queen West Velvet Salon',
      buildingId: 'velvet_salon',
      districtId: 'queen_west'
    },
    quote: 'The real voyage of discovery consists not in seeking new landscapes, but in having new eyes.',
    quoteAuthor: 'Marcel Proust (In Search of Lost Time, Vol. V)'
  },
  {
    id: 'wanderer_samuel_beck_it',
    name: 'Samuel Beck-It',
    title: 'Night-Bus Bench Minimalist of Humber Pier',
    discipline: 'philosopher',
    parodyOf: 'Samuel Beckett',
    district: 'Humber Mist Pier',
    pos: { x: -270, z: 120 },
    accentHex: 0x8a9aa8,
    relatedArcanaId: 'swords_7',
    relatedArcanaName: 'Seven of Swords',
    greeting:
      'We are waiting for the 501 Godot night bus, tailor. A small boy in a yellow vest came by an hour ago and swore the bus would definitely arrive tomorrow instead. Sit on the wet bench.',
    ramblingTheory:
      'Look at the Seven of Swords, Futility, Moon in Aquarius, Netzach of Yetzirah! Six tiny blades try to outsmart one giant central sword and accomplish nothing at all, much like checking the transit arrival app every forty seconds in Lake Aleister fog. In Liber 500, Ain is zero, nothing, the first veil before existence, which is also the exact number of streetcars visible on Humber Promenade.',
    questNudge:
      'Walk east along the waterfront to Union Crypt and meet Porter Mem the Inverted for the Seven of Swords, Futility, learning when clever schemes fail and plain presence begins.',
    dillonAttempt:
      'Mr. Beckett, Moon in Aquarius in Netzach of Yetzirah really does show scattered intellect undermining itself in the Seven of Swords, though the 501 actually detours two blocks north at midnight...',
    interruption:
      'Two blocks north! Ah. Well. Let us go then. ...Wait. Neither of us moved. Shall we check my left boot for a pebble first? No, nothing to be done.',
    dillonSigh:
      'I just gave clear transit directions and somehow ended up starring in a two-act tragicomedy beside a bus pole.',
    dillonReply:
      'Honestly, Mr. Beckett, if we walk two blocks north right now we will catch the heated streetcar in five minutes.',
    interruptedByNpc:
      'A heated streetcar! Sounds suspiciously optimistic, Dillon. Try again. Fail again. Fail slightly warmer. Take this dried turnip for the road.',
    dillonInnerThought:
      'I politely declined the pocket turnip, though his deadpan patience makes Toronno transit delays feel almost philosophical.',
    targetNpcHint: {
      npcId: 'npc_hanged_porter',
      npcName: 'Porter Mem the Inverted',
      locationLabel: 'Union Crypt',
      buildingId: 'union_crypt',
      districtId: 'financial'
    },
    quote: 'Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.',
    quoteAuthor: 'Samuel Beckett (Worstward Ho, 1983)'
  },
  {
    id: 'wanderer_emily_dick_in_son',
    name: 'Emily Dick-In-Son',
    title: 'White-Shawl Intercom Hermit of Cabbagetown',
    discipline: 'philosopher',
    parodyOf: 'Emily Dickinson',
    district: 'Cabbagetown Gables',
    pos: { x: 88, z: -108 },
    accentHex: 0xe6e0f0,
    relatedArcanaId: 'major_9',
    relatedArcanaName: 'The Hermit',
    greeting:
      'Do not ring my apartment buzzer, tailor! I only stepped onto the porch because a moth tapped twice on the glass, and honestly it is far politer than the building superintendent.',
    ramblingTheory:
      'Why cross seven loud avenues when an entire universe fits inside a quiet kitchen window? Path 20 is Yod, value 10, Virgo, Atu IX The Hermit, carrying one hidden lantern seed from Chesed to Tiphareth! In Hebrew gematria, Has ("Hush! Silence!") equals 65, the exact same sum as Adonai and Hekal ("Palace"). So ignoring an intercom buzzer at 1 a.m. is practically high ceremonial magick.',
    questNudge:
      'Head west to Philosopher’s Walk Cloister and call on Herr Zarathustra for Atu IX, The Hermit, where solitary Yod kindles a steady inward lamp.',
    dillonAttempt:
      'Miss Dickinson, 65 really does unite Adonai, Palace, and Silence, and Yod is the solitary seed of Atu IX The Hermit, though you might miss a package delivery if you never answer the buzzer...',
    interruption:
      'I lower a wicker basket from the second-floor railing on twine, Dillon! Zero small talk, warm ginger cake lowered down in return! Tell me, are you Nobody too? How dreary to be Somebody on Yonge Street!',
    dillonSigh:
      'A basket on a string with ginger cake and zero awkward elevator chatter actually sounds like pure paradise.',
    dillonReply:
      'Honestly, Miss Dickinson, after twelve hours of Foreman Malachi yelling over sewing machines, your twine-basket system sounds brilliant.',
    interruptedByNpc:
      'Then take this little envelope of pressed clover and a four-line stanza stitched with linen thread. Keep your lantern low and your heart quiet, friend.',
    dillonInnerThought:
      'She is the first person all night who did not yell at me, hand me a parking ticket, or criticize my coat. Cabbagetown has hidden gems.',
    targetNpcHint: {
      npcId: 'npc_zarathustra',
      npcName: 'Herr Zarathustra',
      locationLabel: "Philosopher's Walk Cloister",
      buildingId: 'philosopher_cloister',
      districtId: 'uoft'
    },
    quote: 'Hope is the thing with feathers that perches in the soul.',
    quoteAuthor: 'Emily Dickinson (Poem 314)'
  },
  {
    id: 'wanderer_walt_wit_man',
    name: 'Walt Wit-Man',
    title: 'Lamppost-Hugging Bard of Riverdale Viaduct',
    discipline: 'hypnotist',
    parodyOf: 'Walt Whitman',
    district: 'Riverdale Viaduct',
    pos: { x: 170, z: -48 },
    accentHex: 0x76d4a0,
    relatedArcanaId: 'major_17',
    relatedArcanaName: 'The Star',
    greeting:
      'Comrade tailor! Come embrace this fine cast-iron Riverdale lamppost with me! I sing the body electric, the damp wool sock, the clanging 506 tram, and every honest seam stitched on Spadina!',
    ramblingTheory:
      'Liber AL I:3 proclaims that every man and every woman is a star, and I say every blade of wet grass pushing through a Broadview curb crack is a star too! Path 28 is Heh, value 5, Aquarius, Atu XVII The Star, and remember Liber AL I:57: Tzaddi is NOT the Star! Nuit pours silver spirals out of two cups straight over the Don Ravine, and I contain multitudes, including two damp sandwiches in my beard-scarf!',
    questNudge:
      'Stroll southwest to St. Lawrence Star-Cistern and speak with Keeper Heh of the Star-Cistern for Atu XVII, The Star, where Heh pours clear Aquarian radiance.',
    dillonAttempt:
      'Mr. Whitman, your exuberant democratic vision actually chimes cleanly with Liber AL I:3 and Heh as Atu XVII The Star, though hugging a wet iron pole in November might freeze your gloves to the paint...',
    interruption:
      'Do I contradict myself about winter mittens? Very well then, I contradict myself! Look out across the viaduct lights, camerado! Feel the magnetic camaraderie humming in every brick!',
    dillonSigh:
      'He clapped me on the back so cheerfully that my brass thimble jumped three inches in my pocket.',
    dillonReply:
      'I have to admit, Mr. Whitman, hearing someone cheer for damp socks and Spadina tailors beats Coalbucket’s usual lectures.',
    interruptedByNpc:
      'Bring your grumpy German pot out to Broadview sometime! I will recite forty lines in praise of cast iron until even he grins!',
    dillonInnerThought:
      'Coalbucket meeting Walt Whitman would either heal the world or crack Lake Aleister in half.',
    targetNpcHint: {
      npcId: 'npc_nuit_keeper',
      npcName: 'Keeper Heh of the Star-Cistern',
      locationLabel: 'St. Lawrence Star-Cistern',
      buildingId: 'star_cistern',
      districtId: 'st_lawrence'
    },
    quote: 'Do I contradict myself? Very well then I contradict myself, (I am large, I contain multitudes.)',
    quoteAuthor: 'Walt Whitman (Song of Myself, Section 51)'
  },
  {
    id: 'wanderer_isaac_new_tone',
    name: 'Isaac New-Tone',
    title: 'Apple-Weighing Optician of Eglinton',
    discipline: 'philosopher',
    parodyOf: 'Isaac Newton',
    district: 'Eglinton Astral Observatory',
    pos: { x: 26, z: -214 },
    accentHex: 0x62c98e,
    relatedArcanaId: 'major_8',
    relatedArcanaName: 'Adjustment',
    greeting:
      'Do not touch that bruised Macintosh apple resting beside my shoe, tailor! It rolled right off a Kensington fruit crate three hours ago and confirmed my third law of nocturnal clumsiness!',
    ramblingTheory:
      'Every action triggers an equal and opposite reaction! That is terrestrial mechanics and also Path 22, Lamed, value 30, Libra, ruled by Venus with Saturn exalted, Atu VIII Adjustment! Crowley wrote that Nature is not kindly, Nature is exact. Why else does stepping briskly into a crimson puddle send an equal crimson arc straight up the back of your own coat?',
    questNudge:
      'Head straight south to Osgoode Hall of Ma’at and consult Justice Ma’at for Atu VIII, Adjustment, where Libra weighs every force to the exact grain.',
    dillonAttempt:
      'Sir Isaac, your third law really is the physical twin of Atu VIII Adjustment under Lamed and Libra, where Saturn is exalted in Venus’s house, though you could probably just pick up the apple...',
    interruption:
      'Pick it up before I finish measuring the prism refraction in the frost on its skin?! Absurd! Stand aside, because I am also quietly translating the Emerald Tablet on the back of my grocery receipt, and Leibniz must not hear a word!',
    dillonSigh:
      'Isaac Newton is guarding a bruised apple on Eglinton while muttering about alchemy and his rival up the road.',
    dillonReply:
      'Did you know you wrote more words on alchemy and Hermeticism than on physics, Sir Isaac? You and Crowley would argue for days.',
    interruptedByNpc:
      'Keep your voice down! The Royal Society thinks I only polish telescopes! Now step six inches left, because your pointed shadow is spoiling my indigo spectrum!',
    dillonInnerThought:
      'Even the founder of classical mechanics treats Toronno’s midnight puddles like an optics lab.',
    targetNpcHint: {
      npcId: 'npc_maat',
      npcName: 'Justice Ma’at',
      locationLabel: 'Osgoode Hall of Ma’at',
      buildingId: 'osgoode_hall',
      districtId: 'financial'
    },
    quote: 'If I have seen further it is by standing on the shoulders of Giants.',
    quoteAuthor: 'Isaac Newton (Letter to Robert Hooke, 1675)'
  },
  {
    id: 'wanderer_galileo_gali_lay',
    name: 'Galileo Gali-Lay',
    title: 'Spyglass Roof-Watcher of Scarborough Bluffs',
    discipline: 'philosopher',
    parodyOf: 'Galileo Galilei',
    district: 'Scarborough Bluffs Overlook',
    pos: { x: 268, z: -144 },
    accentHex: 0x739ef5,
    relatedArcanaId: 'major_10',
    relatedArcanaName: 'Fortune',
    greeting:
      'Quick, tailor, put your eye to this brass tube! Look straight across the clouds at the flashing red beacon atop The Citadel! Four tiny orange sparks are circling it just like the moons of Jupiter!',
    ramblingTheory:
      'The old professors swore nothing moves around a moving centre, yet Path 21 is Kaph, value 20, Jupiter, Atu X Fortune, linking Chesed to Netzach in an endless turning wheel of Salt, Sulfur, and Mercury! Even when the city bylaw officers told me to stop aiming a three-foot telescope off the eastern cliffs at 2 a.m., I whispered under my breath: "And yet the streetcar still moves!"',
    questNudge:
      'Journey southwest to Bay Street Obsidian Necropolis and find Broker Peh of the Ruined Ticker for Atu X, Fortune, where Jupiter turns the Wheel cleanly around a still hub.',
    dillonAttempt:
      'Signor Galileo, Path 21 Kaph is indeed Jupiter and Atu X Fortune, turning the three alchemical gunas around a steady axle, though those four orange dots look like Lake Aleister seagulls...',
    interruption:
      'Seagulls do not maintain Keplerian orbital ratios at three hundred feet, Dillon! Wait, one of the moons just swooped down and stole a french fry off the guardrail. Hmm. Recalibrating lens.',
    dillonSigh:
      'He discovered four brand-new Jovian moons, and one of them just turned out to be a hungry gull.',
    dillonReply:
      'Still, Signor Galileo, Kaph means grasping palm, and watching the sky from the Bluffs beats staring at fluorescent looms on Spadina.',
    interruptedByNpc:
      'Bravo! Never trust a scholar who refuses to look through the brass tube! Here, wipe the mist off the eyepiece and look again, because Saturn’s ears are peeking through the clouds!',
    dillonInnerThought:
      'For one second through his scratched glass, even cold Lake Aleister felt like the edge of the solar system.',
    targetNpcHint: {
      npcId: 'npc_shiva_broker',
      npcName: 'Broker Peh of the Ruined Ticker',
      locationLabel: 'Bay Street Obsidian Necropolis',
      districtId: 'financial'
    },
    quote: 'And yet it moves.',
    quoteAuthor: 'Galileo Galilei (Eppur si muove, traditional attribution)'
  },
  {
    id: 'wanderer_john_dee_tour',
    name: 'John Dee-Tour',
    title: 'Enochian Detour-Scryer of Leslieville',
    discipline: 'hypnotist',
    parodyOf: 'John Dee',
    district: 'Leslieville Ash-Kilns',
    pos: { x: 268, z: 62 },
    accentHex: 0xa77ef2,
    relatedArcanaId: 'major_0',
    relatedArcanaName: 'The Fool',
    greeting:
      'Hold! Step clear of that yellow TTC detour sign, tailor! I laid my black Aztec obsidian mirror right beside the orange arrow, and three Enochian angels just spelled out a bus reroute via Queen East!',
    ramblingTheory:
      'Everyone forgets that Aleister Crowley scryed my thirty Enochian Aethyrs, starting with 30 TEX and 29 RII in Mexico in 1900, and completing 28 BAG all the way up to 1 LIL across Algeria to Biskra in 1909! And where does every angelic call begin? In Path 11, Aleph, value 1, Air, Atu 0 The Fool, pure zero stepping off the edge into 0 = 2! Edward Kelley swore the spirits hated rain, yet here in Leslieville they cheerfully annotate every construction detour in crisp Enochian.',
    questNudge:
      'Walk west to Queen’s Park and stand beside the Silent Busker (Hoor-paar-kraat) for Atu 0, The Fool, the final innocent leap once XXI through I wake the Tree.',
    dillonAttempt:
      'Dr. Dee, Crowley’s Liber 418 really did build directly on your thirty Enochian Aethyrs, and Atu 0 The Fool links Kether to Chokmah on Path 11 Aleph, though "DETOUR AHEAD" is painted in plain English...',
    interruption:
      'Read it backwards from right to left while squinting through green glass, Dillon! "DAEHA RUOTED"! Clearly the Governor of the East-End Streetcar Watchtower! Quick, jot it down before Kelley claims he saw a treasure chest behind the kiln!',
    dillonSigh:
      'Queen Elizabeth’s court astrologer is currently scrying a municipal detour sign in Leslieville.',
    dillonReply:
      'Dr. Dee, in Liber 418 the 10th Aethyr ZAX warns against chasing scattered noise. Maybe just walk two blocks west to catch the open road.',
    interruptedByNpc:
      'Sensible counsel, tailor! Though do keep your eyes open for a fellow wearing a velvet skullcap claiming he can turn streetcar tokens into Spanish gold. Do NOT lend him five shillings!',
    dillonInnerThought:
      'Honestly, warning me about Edward Kelley is probably the most practical occult advice I have heard all night.',
    targetNpcHint: {
      npcId: 'npc_kether_child',
      npcName: 'The Silent Busker (Hoor-paar-kraat)',
      locationLabel: "Queen's Park (The Sephirotic Circle)",
      districtId: 'queens_park'
    },
    quote: 'The greatest treasure of all is the clear understanding of number, weight, and measure.',
    quoteAuthor: 'John Dee (Mathematicall Praeface to Euclid, 1570)'
  }
];
