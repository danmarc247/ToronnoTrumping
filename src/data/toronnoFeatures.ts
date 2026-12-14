export interface PayphoneSpot {
  id: string;
  label: string;
  x: number;
  z: number;
}

export interface PayphoneCall {
  id: string;
  callerLabel: string;
  line1: string;
  dillonReply: string;
  line2: string;
  dillonAfterthought: string;
}

export interface AlleyMarginalia {
  id: string;
  title: string;
  locationLabel: string;
  x: number;
  z: number;
  glyph: string;
  chalkText: string;
  dillonReaction: string;
}

export interface AlleyMarginaliaVariant {
  id: string;
  linkedMarginaliaId: string;
  title: string;
  locationLabel: string;
  glyph: string;
  chalkText: string;
  dillonReaction: string;
}

export interface PirateRadioBulletin {
  id: string;
  timeTag: string;
  text: string;
}

export interface WeatherMusings {
  clear: string[];
  mist: string[];
  drizzle: string[];
  snow: string[];
}

export interface TarotPullDomains {
  sweatshop: string[];
  mood: string[];
  bookstore: string[];
  coalbucketDismissals: string[];
}

export const PAYPHONE_SPOTS: PayphoneSpot[] = [
  {
    id: 'pp_spadina_dundas',
    label: "Spad-Aina & Dun-Da'ath Payphone",
    x: -50,
    z: 1.5
  },
  {
    id: 'pp_queen_bathurst',
    label: 'Queen of Disks & Bath-Thirst Payphone',
    x: -73,
    z: 34
  },
  {
    id: 'pp_bay_adelaide',
    label: 'Bay of Binah & Adel-Aiwass Payphone',
    x: 17,
    z: 32.5
  },
  {
    id: 'pp_yonge_college',
    label: 'Yonge-Aeon & Collegium Payphone',
    x: 45.5,
    z: -29
  },
  {
    id: 'pp_parliament_king',
    label: 'Parley-Ment & King Sol Payphone',
    x: 109,
    z: 55.5
  },
  {
    id: 'pp_harbourfront_pier',
    label: 'Harbour-Veil Pier Payphone',
    x: -28,
    z: 118
  }
];

export const PAYPHONE_CALLS: PayphoneCall[] = [
  {
    id: 'call_01_bay_astrologer',
    callerLabel: 'Insomniac Bay of Binah Astrologer',
    line1: 'Saturn just squared my fourth coffee, so sell all copper futures before 2 AM.',
    dillonReply: 'You reached a payphone on the sidewalk. I own three mugs and zero copper.',
    line2: 'Hold onto the mugs, then. Ceramic holds steady under a waning Moon.',
    dillonAfterthought: 'Honestly, that is the calmest financial advice I have heard on Bay of Binah.'
  },
  {
    id: 'call_02_mesmerist_1924',
    callerLabel: 'Polite 1920s Mesmerist',
    line1: 'Good evening, madam. Have your parlour guests finished gripping the iron rods?',
    dillonReply: 'Wrong number, sir. I am just holding a cold receiver in the mist.',
    line2: 'Splendid conductivity, either way. Keep your elbows dry and breathe evenly.',
    dillonAfterthought: 'He sounded so courteous I almost stood up straighter in the booth.'
  },
  {
    id: 'call_03_definitely_not_coalbucket',
    callerLabel: 'Definitely Not Coalbucket',
    line1: 'Guten Abend. This is a neutral Toronno citizen asking if you ate actual vegetables tonight.',
    dillonReply: 'Coalbucket, I can hear the kettle whistling behind your voice.',
    line2: 'A neutral kettle! Buy some beets in Kensington and stop chewing your scarf.',
    dillonAfterthought: 'He hung up before I could tell him I already bought turnips.'
  },
  {
    id: 'call_04_bookstore_hours',
    callerLabel: 'Midnight Book Browser',
    line1: 'Hi, are you the quiet Spadina bookstore with the tea kettle and the secondhand Knee-Ache shelf?',
    dillonReply: 'Not yet. I am still working out the lease math in my head.',
    line2: 'Well, keep the kettle hot when you open. I need a clean copy of The Gay Science.',
    dillonAfterthought: 'One future customer already. That practically counts as a business plan.'
  },
  {
    id: 'call_05_streetcar_dispatch',
    callerLabel: '501 Queen of Disks Night Dispatcher',
    line1: 'Car 4193, confirm whether a man in a velvet cloak is trying to pay fare with beeswax.',
    dillonReply: 'I am not driving a streetcar. I am standing beside a puddle.',
    line2: 'Copy that. If he gets off near Bath-Thirst, remind him exact change only.',
    dillonAfterthought: 'Good to know the transit authority still has firm monetary standards.'
  },
  {
    id: 'call_06_owl_return',
    callerLabel: 'Apologetic Owl Borrower',
    line1: 'Listen, the barn owl you lent me refuses to eat croutons and keeps judging my bookshelves.',
    dillonReply: 'I have never owned an owl, though I respect its editorial instincts.',
    line2: 'Great. Now I owe somebody else an apology and a mouse.',
    dillonAfterthought: 'If I ever get a shop mascot, I am sticking with a black cat.'
  },
  {
    id: 'call_07_sweatshop_hr',
    callerLabel: 'Spad-Aina Garment Loft Night Clerk',
    line1: 'Calling to confirm your shift sewing purple astrakhan sleeves starts at 4 AM sharp.',
    dillonReply: 'Wait, I think I made up that job to explain why my shoulders hurt.',
    line2: 'Imaginary overtime still requires a signed timecard, Dillon. Bring chalk.',
    dillonAfterthought: 'Even my own daydream has a strict payroll department.'
  },
  {
    id: 'call_08_lake_foghorn',
    callerLabel: 'Harbourmaster on Lake Aleister',
    line1: 'Can you see the amber ring on The Citadel from where you are standing?',
    dillonReply: 'Barely. It looks like a brass coin dropped in black tea.',
    line2: 'Then the fog is three blocks thick. Tell the island ferry to drink another pot of soup.',
    dillonAfterthought: 'It feels nice to be consulted on municipal fog thickness.'
  },
  {
    id: 'call_09_gematria_helpdesk',
    callerLabel: 'Late Night Gematria Hotline',
    line1: 'Press one if your street address adds up to 93. Press two if you counted wrong.',
    dillonReply: 'Hello? My apartment number adds up to 418 if I include the buzzer code.',
    line2: 'Sir, do not include the buzzer code. That is how people misplace their keys.',
    dillonAfterthought: 'Fair point. My landlord already changed the front lock twice.'
  },
  {
    id: 'call_10_soup_delivery',
    callerLabel: 'Kensing-Tome Broth Bicycle',
    line1: 'I am downstairs with two quarts of garlic parsnip soup and zero meat anywhere near it.',
    dillonReply: 'Wrong booth, friend, though you just made my stomach echo.',
    line2: 'Stay hungry on purpose and the wind off Lake Aleister wins. Grab a bowl soon.',
    dillonAfterthought: 'That bicyclist understands Toronno winter better than most philosophers.'
  },
  {
    id: 'call_11_raccoon_union',
    callerLabel: 'Alleyway Green Bin Committee',
    line1: 'We heard heavy boots near the compost latch on Augur-Sta. State your business.',
    dillonReply: 'Are you a raccoon using a payphone, or a very tired bylaws officer?',
    line2: 'No comment. Leave the carrot peels on the top step and walk away slowly.',
    dillonAfterthought: 'I am definitely leaving my carrot tops neatly bagged from now on.'
  },
  {
    id: 'call_12_wrong_seance',
    callerLabel: 'Rosicrucian-Dale Parlour Hostess',
    line1: 'Arthur, is that you? Knock twice on the mahogany if you approve of the new drapes.',
    dillonReply: 'Not Arthur. Just Dillon. The drapes sound lovely, though.',
    line2: 'Oh, bother. Tell Arthur the plum velvet arrived if you pass him on Yonge-Aeon.',
    dillonAfterthought: 'Toronno spirits always seem weirdly invested in upholstery.'
  },
  {
    id: 'call_13_lost_umbrella',
    callerLabel: 'Unio Mystica Crypt Lost and Found',
    line1: 'We have a black umbrella with a brass duck handle and three tarot notes taped inside.',
    dillonReply: 'Mine has a plain wooden handle and zero ducks, sorry.',
    line2: 'Pity. The duck has very polite eyes. Let us know if you hear anyone ask.',
    dillonAfterthought: 'Whoever lost that umbrella probably reads Oswald Wirth on the train.'
  },
  {
    id: 'call_14_library_overdue',
    callerLabel: 'Old Collegium Reference Desk',
    line1: 'Your copy of Magick Without Tears is forty years overdue, Mr. Crowley.',
    dillonReply: 'Wrong person, and I think he left town long before I was born.',
    line2: 'The fine is capped at four dollars and two chicken scraps regardless.',
    dillonAfterthought: 'Four dollars for forty years is honestly a generous late policy.'
  },
  {
    id: 'call_15_tax_dragon',
    callerLabel: 'Alembic Distillery Bookkeeper',
    line1: 'Tell Ignis the furnace charcoal counts as heating, not a charitable donation.',
    dillonReply: 'I am not telling a dragon what counts as a deductible expense.',
    line2: 'Sensible choice. Have a quiet night and keep your receipts flat.',
    dillonAfterthought: 'Filing taxes in Toronno sounds harder than crossing the Abyss.'
  },
  {
    id: 'call_16_poetry_reading',
    callerLabel: 'Queen-Hex West Basement Open Mic',
    line1: 'You are up in five minutes. Did you bring the poem about wet mittens and silence?',
    dillonReply: 'No, though now I kind of wish I had written one.',
    line2: 'Come by anyway. The radiator hisses louder than the poets.',
    dillonAfterthought: 'A warm radiator and a five minute poem sounds like a fair Tuesday.'
  },
  {
    id: 'call_17_chess_partner',
    callerLabel: 'St. Law-Rence Bench Regular',
    line1: 'Knight to F6. Tell me your reply before my tea goes cold.',
    dillonReply: 'I do not have a board here, so I will guess bishop to C4.',
    line2: 'Bold for a man standing in the rain. Same corner tomorrow night.',
    dillonAfterthought: 'I might have just blundered a pawn to a stranger over copper wire.'
  },
  {
    id: 'call_18_quiet_dialtone',
    callerLabel: 'Lake Aleister Weather Line',
    line1: 'Midnight conditions in Toronno: damp pavement, low mist, and no rush at all.',
    dillonReply: 'Wait, is this a recorded message or an actual person?',
    line2: 'Recorded, mostly. Still, zip your collar before crossing Spadina.',
    dillonAfterthought: 'Even the automated lines in this city mother you a little.'
  },
  {
    id: 'call_19_hypnotism_skeptic',
    callerLabel: 'Bloo-Ur Street Insomnia Clinic',
    line1: 'Good evening. Did the swinging brass watch help you fall asleep, or are you still reading Crowley?',
    dillonReply: 'Neither. I am standing in a damp phone booth wondering if I hypnotized myself.',
    line2: 'Classic symptom. Drink warm chamomile and stop staring at glowing tram wires.',
    dillonAfterthought: 'Honestly, diagnosing myself over a wet receiver is still cheaper than therapy.'
  },
  {
    id: 'call_20_ewk_drycleaners',
    callerLabel: 'Spad-Aina Steam & Press',
    line1: 'Ticket 093 is ready for pickup. One dark green knit cardigan with cedar needles in the pocket.',
    dillonReply: 'Wait, whose name is written on the claim tag? Is it Ewk?',
    line2: 'Tag is smudged by steam. Come look before Friday or the mothballs win.',
    dillonAfterthought: 'My pulse jumped for three seconds. I should check Spad-Aina tomorrow morning.'
  },
  {
    id: 'call_21_ferry_bell',
    callerLabel: 'Lake Aleister Island Dock',
    line1: 'Did you hear the brass bell ring twice out past the eastern gap just now?',
    dillonReply: 'I heard a low hum through the mist, though it could have been the 504 brakes.',
    line2: 'Not brakes. That means the dark water is calm enough to mirror every cloud.',
    dillonAfterthought: 'People near the lake always talk about water like an old moody neighbour.'
  },
  {
    id: 'call_22_tarot_printer',
    callerLabel: 'Osiris-Ton Letterpress Shop',
    line1: 'Your proof sheets for Atu VIII Adjustment came out crisp. Are you sure you do not want Justice printed instead?',
    dillonReply: 'Wrong number, though please keep it as Adjustment. Crowley was particular about Libra.',
    line2: 'Fair enough, stranger. Tell whoever ordered these that the gold ink dries by dawn.',
    dillonAfterthought: 'At least somebody in Toronno still checks their Thoth titles before going to press.'
  },
  {
    id: 'call_23_landlord_chalk',
    callerLabel: 'Kensing-Tome Property Manager',
    line1: 'Hello, is this the tenant who chalked Atu XVI The Tower over the broken hallway radiator?',
    dillonReply: 'Not me, sir, though a radiator that bangs at 3 AM does invite Martian commentary.',
    line2: 'Fine. Tell your friends in hooded coats that plumbers do not accept Hebrew letters.',
    dillonAfterthought: 'To be fair, Mars in Peh has never fixed a single cast iron valve.'
  },
  {
    id: 'call_24_tea_kettle_shop',
    callerLabel: 'Queen-Hex West Tinware Repair',
    line1: 'Your copper shop kettle is soldered tight and ready to whistle again.',
    dillonReply: 'I do not own a bookstore yet, so I think you misdialed.',
    line2: 'Keep the number anyway. Every honest bookroom starts with one reliable kettle.',
    dillonAfterthought: 'That might be the warmest wrong number I have answered all year.'
  },
  {
    id: 'call_25_am930_caller',
    callerLabel: 'AM 930 Request Line',
    line1: 'You are live on pirate radio Toronno. Name your favourite midnight walk and your current wet sock level.',
    dillonReply: 'Uh, Spad-Aina to Harbour-Veil, and my left heel has surrendered completely.',
    line2: 'Honest answer. Dedicating the next foghorn solo to dry cotton everywhere.',
    dillonAfterthought: 'I just gave a live radio interview while holding an unfeathered drumstick.'
  },
  {
    id: 'call_26_cat_census',
    callerLabel: 'Qabalah-Town Alley Cat Registry',
    line1: 'Confirming one tuxedo cat answering to Harpocrates II was sighted near Parley-Ment.',
    dillonReply: 'If he put one paw over his nose and ignored you, that sounds right.',
    line2: 'Logged under calm indifference. Thank you for assisting civic feline records.',
    dillonAfterthought: 'Toronno runs better when the cats keep their own quiet ledger.'
  },
  {
    id: 'call_27_velvet_supplier',
    callerLabel: 'King Sol Textile Wholesale',
    line1: 'Six bolts of midnight plum velvet are waiting at the loading bay. Sign for Foreman Malachi.',
    dillonReply: 'Tell the bay clerk Malachi can haul his own velvet tonight. I am off the clock.',
    line2: 'Bold tone for a Tuesday. Honestly, good for you, kid.',
    dillonAfterthought: 'Even the textile warehouse thinks twelve hour shifts are unreasonable.'
  },
  {
    id: 'call_28_chess_rematch',
    callerLabel: 'St. Law-Rence Bench Regular',
    line1: 'Queen to D7. You never answered my rook move from last Thursday.',
    dillonReply: 'Wait, I think I played bishop to C4 on a completely different payphone.',
    line2: 'Even better. Two games across two wet booths keeps the mind limber.',
    dillonAfterthought: 'I am definitely losing at least one postal chess match I never joined.'
  },
  {
    id: 'call_29_vegetable_coop',
    callerLabel: 'Augur-Sta Midnight Produce Co-op',
    line1: 'We have three crates of heirloom purple turnips left before frost hits.',
    dillonReply: 'Are they twenty nine dollars each, or normal human grocery prices?',
    line2: 'Four dollars a bunch if you bring your own cloth bag and zero lectures.',
    dillonAfterthought: 'Four dollar turnips in Kensing-Tome. That qualifies as a genuine minor miracle.'
  },
  {
    id: 'call_30_museum_guard',
    callerLabel: 'Bloo-Ur Limestone Night Watch',
    line1: 'Brenda, did you leave a small saucer of oat milk beside the 26th Dynasty gallery door?',
    dillonReply: 'Wrong line, officer, though I would not disturb a tidy museum offering.',
    line2: 'Copy that. The cat by the east stairs already finished half of it anyway.',
    dillonAfterthought: 'Curator Brenda runs a remarkably civil shift up on Bloo-Ur.'
  },
  {
    id: 'call_31_secondhand_estate',
    callerLabel: 'Ankh-Ex Basement Book Scout',
    line1: 'I found two boxes of Oswald Wirth monographs and a clean copy of Liber 777 in dry linen.',
    dillonReply: 'Please tell me you dialed the wrong booth by fate and not by mistake.',
    line2: 'Bring forty dollars and a dry canvas tote to Brim-Wick before noon.',
    dillonAfterthought: 'My bookstore inventory just grew by two boxes over a payphone wire.'
  },
  {
    id: 'call_32_bylaw_dragon',
    callerLabel: 'Municipal Chimney Inspector',
    line1: 'Is this the legal counsel for a large brass reptile claiming Subsection 149 tax immunity?',
    dillonReply: 'No, I only hem his autumn cloak when the lake wind turns sharp.',
    line2: 'Smart tailor. Tell him his copper flue passed inspection by half an inch.',
    dillonAfterthought: 'Ignis will be insufferably smug about passing by half an inch.'
  },
  {
    id: 'call_33_puddle_hydrologist',
    callerLabel: 'Lower Dawn Water Gauge',
    line1: 'Confirming crimson runoff at Astral Front Street stands steady at two inches above the laces.',
    dillonReply: 'My left boot confirms two and a quarter inches, give or take a curb.',
    line2: 'Noted in the logbook. Walk along the high stone steps until morning.',
    dillonAfterthought: 'Nice to know my soggy ankles are contributing to local hydrology.'
  },
  {
    id: 'call_34_organ_tuner',
    callerLabel: 'St. Jachin Reed & Pipe Service',
    line1: 'Tell Friar Vau the thirty two foot sub bass pipe rattled two teacups off my shelf on King Sol.',
    dillonReply: 'I will pass it on, though he considers rattling teacups a sign of good tuning.',
    line2: 'Then tell him to pay for my stoneware saucer before Vespers.',
    dillonAfterthought: 'Taurus harmony always comes with a minor crockery surcharge.'
  },
  {
    id: 'call_35_bar_tab_bros',
    callerLabel: 'Queen of Disks Patio Barkeep',
    line1: 'Six guys in damp hoods left a tab under the name "418 Collective." Do you know them?',
    dillonReply: 'Unfortunately yes. Check under the coaster for three warm coins and a napkin drawing.',
    line2: 'Found four dollars and a bad sketch of a camel. Sigh. Good night, pal.',
    dillonAfterthought: 'At least Dollon drew the camel with decent legs this time.'
  },
  {
    id: 'call_36_night_baker',
    callerLabel: 'Runes-Valles Rye Oven',
    line1: 'First caraway rye loaves just hit the cooling rack. Do you want two set aside?',
    dillonReply: 'You reached a street corner on Bay of Binah, though my stomach just voted yes.',
    line2: 'Hop the 504 west before three. Warm crust cures half of Toronno melancholy.',
    dillonAfterthought: 'Caraway rye at 2 AM might outrank every single chapter of Liber 777.'
  },
  {
    id: 'call_37_pocket_watch',
    callerLabel: 'Yonge-Aeon Pawn & Horology',
    line1: 'Your silver pocket watch stopped ticking at 03:33 again, even after we cleaned the mainspring.',
    dillonReply: 'Not my watch, friend. Mine is a cracked phone with four percent battery.',
    line2: 'Even worse. Keep your eyes on the streetlamps and leave clocks alone tonight.',
    dillonAfterthought: 'Three thirty three shows up so often in Toronno it should have its own postal code.'
  },
  {
    id: 'call_38_lake_swimmer',
    callerLabel: 'Harbour-Veil Cold Plunge Club',
    line1: 'Meeting at Pier Four at dawn. Lake Aleister is six degrees and glassy black.',
    dillonReply: 'I am already ankle deep in chilled puddle water and that is plenty of plunge for me.',
    line2: 'Your loss. Nothing clears stale philosophy out of your ears like October lake water.',
    dillonAfterthought: 'Coalbucket would probably join that club just to lecture them from the dock.'
  },
  {
    id: 'call_39_notebook_finder',
    callerLabel: 'Trinitarian Bell-Woods Park Bench',
    line1: 'Did you drop a narrow blue notebook full of neat notes on Atu IV Tzaddi and tea prices?',
    dillonReply: 'Wait, check the inside back cover. Does it have a tiny pressed birch leaf?',
    line2: 'No leaf, just three sketches of a black cat. Guess another insomniac lives nearby.',
    dillonAfterthought: 'Kind of comforting to know other sleepless notebook hoarders walk these same blocks.'
  },
  {
    id: 'call_40_parlor_chair',
    callerLabel: "Dun-Da'ath Antique Upholstery",
    line1: 'We re-stuffed that plum reading armchair with quiet springs and dry horsehair.',
    dillonReply: 'Wrong customer, though you just described the exact chair I want for my bookshop.',
    line2: 'Save your poultry tokens, then. Good chairs wait longer than bad landlords.',
    dillonAfterthought: 'Good chairs wait longer than bad landlords. I am framing that sentence.'
  },
  {
    id: 'call_41_static_whisper',
    callerLabel: 'Unlisted Harbour Extension',
    line1: 'Just checking whether the fog broke past Bathurst yet.',
    dillonReply: 'Still thick enough to hide the tops of the lampposts, though the drizzle paused.',
    line2: 'Good. Tell your boots to take the dry side of the avenue home.',
    dillonAfterthought: 'Whoever runs these quiet late lines keeps the whole city feeling less alone.'
  },
  {
    id: 'call_42_quiet_coalbucket_again',
    callerLabel: 'Definitely Still Not Coalbucket',
    line1: 'Hallo. A second neutral citizen is calling to remind you that celery alone is not supper.',
    dillonReply: 'Coalbucket, I can hear you rinsing a stoneware mug right next to the mouthpiece.',
    line2: 'Clean mugs are a civic virtue! Eat warm lentil soup and stop answering random payphones.',
    dillonAfterthought: 'He hung up before I could thank him. Typical.'
  }
];

export const ALLEY_MARGINALIA: AlleyMarginalia[] = [
  {
    id: 'am_01_spadina_garment',
    title: 'Loading Dock Chalk Ledger',
    locationLabel: 'Outer Spad-Aina Garment Alley',
    x: -148,
    z: 62,
    glyph: '0=2',
    chalkText: '0 = 2 bolts of midnight wool. Whoever borrowed the brass shears, return them before Saturn rises.',
    dillonReaction: 'Someone mixed Qabalistic cosmogony with a tailoring complaint. That feels right at home out here.'
  },
  {
    id: 'am_02_rush_lane',
    title: 'Velvet Quarter Chalk Equation',
    locationLabel: 'Runes-Valles Outer Graffiti Wall',
    x: -214,
    z: 34,
    glyph: '93',
    chalkText: '93 = Love = Will = Two cups of oat milk at the corner grocer.',
    dillonReaction: 'Finally, a gematria equivalence I can check against a grocery receipt.'
  },
  {
    id: 'am_outer_highpark_oak',
    title: 'Umbra-Humber Trail Chalk Circle',
    locationLabel: 'Umbra-Humber Western Woods',
    x: -252,
    z: -124,
    glyph: '0',
    chalkText: 'The Fool walked past the last streetlamp and found the owls had better manners than landlords.',
    dillonReaction: 'Out on the western edge even the chalk feels quieter.'
  },
  {
    id: 'am_outer_forest_seal',
    title: 'Ravensgate Stone Postscript',
    locationLabel: 'Forest Seal North Ridge',
    x: -144,
    z: -194,
    glyph: 'IX',
    chalkText: '93! Carry your own lantern north of Du-Pontiff. The hedges remember every whispered footstep.',
    dillonReaction: 'A northern Hermit warning scrawled right onto wet limestone.'
  },
  {
    id: 'am_outer_rosicrucian_ravine',
    title: 'Ravine Footbridge Chalk Glyph',
    locationLabel: 'Rosicrucian-Dale North Bridge',
    x: 146,
    z: -188,
    glyph: 'XIV',
    chalkText: 'Mix cold lake fog with warm tea. Neither rush nor hesitate.',
    dillonReaction: 'Practical alchemy written beside a mossy bridge railing.'
  },
  {
    id: 'am_outer_scarab_bluffs',
    title: 'Scarab-Borough Bluffs Chalk Mark',
    locationLabel: 'Scarab-Borough Eastern Overlook',
    x: 248,
    z: -98,
    glyph: 'XIX',
    chalkText: 'Even at the far eastern edge of the map, someone still owes the library two volumes of Equinox.',
    dillonReaction: 'Honestly, whoever chalked that on the eastern bluffs deserves free coffee.'
  },
  {
    id: 'am_outer_eastern_quay',
    title: 'Eastern Quay Pier Chalk Notice',
    locationLabel: 'Chalk-Town Far Eastern Quay',
    x: 246,
    z: 58,
    glyph: 'XVII',
    chalkText: '93 93/93. Feed the shoreline gulls nothing but silence and decent rhymes.',
    dillonReaction: 'Good advice. The gulls down on the eastern quay already look suspiciously organized.'
  },
  {
    id: 'am_03_kensington_tin',
    title: 'Kensing-Tome Tenant Notice',
    locationLabel: 'Kensing-Tome Tin Roof Alley',
    x: -64,
    z: -24,
    glyph: 'NO',
    chalkText: 'LANDLORD NOTICE: Do not chalk planetary squares on the recycling shed. The raccoons learned Saturnian patience.',
    dillonReaction: 'No wonder the raccoons down here wait so calmly for someone to forget the latch.'
  },
  {
    id: 'am_04_osgoode_wall',
    title: 'Courtyard Balance Mark',
    locationLabel: 'Os-Goode North-East Arcade Wall',
    x: 54,
    z: -32,
    glyph: 'VIII',
    chalkText: 'Adjust your posture before entering. The feather weighs both briefs and excuses.',
    dillonReaction: 'My back straightened immediately. Os-Goode stone has that effect on people.'
  },
  {
    id: 'am_05_bay_underpass',
    title: 'Bay of Binah Chalk Footnote',
    locationLabel: 'Bay of Binah South Rail Underpass',
    x: 42,
    z: 96,
    glyph: 'XVI',
    chalkText: 'Every tower looks permanent until the mortgage adjusts. Bring a dry umbrella.',
    dillonReaction: 'Compact, bleak, and practical. Whoever wrote this clearly survived a Bay of Binah drizzle.'
  },
  {
    id: 'am_06_union_pillar',
    title: 'Inverted Commuter Maxim',
    locationLabel: 'Unio Mystica West Pillar',
    x: -5,
    z: 84,
    glyph: 'XII',
    chalkText: 'Missed the 12:10 train? Stand still and watch the ceiling float in the puddle.',
    dillonReaction: 'Good advice. Half the grief of commuting is rushing toward a closed door.'
  },
  {
    id: 'am_07_yonge_gerrard',
    title: 'Lantern Walk Margin Note',
    locationLabel: 'Yonge-Aeon & Ger-Ward Backwall',
    x: 31,
    z: -12,
    glyph: 'I',
    chalkText: 'All signs translate at the border. Also, the upstairs radiator bangs at 1:15 AM.',
    dillonReaction: 'Yuri Lotman meets Toronno apartment plumbing. I would subscribe to this newsletter.'
  },
  {
    id: 'am_08_st_lawrence_arch',
    title: 'Market Arcade Chalk Star',
    locationLabel: 'St. Law-Rence Brick Arch',
    x: 62,
    z: 60,
    glyph: 'XVII',
    chalkText: 'Tzaddi is not the Star, and Tuesday is not garbage day. Put the bins out Wednesday.',
    dillonReaction: 'Thelemic scripture paired with municipal pickup rules. Clear and helpful.'
  },
  {
    id: 'am_09_distillery_kiln',
    title: 'Kiln Wall Receipt Reminder',
    locationLabel: 'Alembic Distillery Kiln Wall',
    x: 94,
    z: 68,
    glyph: 'XIV',
    chalkText: 'Solve et Coagula. Keep carbon copies of all sulfur purchases for the auditor.',
    dillonReaction: 'Ignis definitely wrote this with a piece of soapstone after a long afternoon with forms.'
  },
  {
    id: 'am_10_bathurst_viaduct',
    title: 'Viaduct Pillar Chalk Sigil',
    locationLabel: 'Bath-Thirst Viaduct Pillar',
    x: -81.5,
    z: 56,
    glyph: '0',
    chalkText: 'Zero equals two when the eastbound streetcar splits into two buses.',
    dillonReaction: 'I have lived through that exact miracle on Bath-Thirst in January.'
  },
  {
    id: 'am_11_riverdale_arch',
    title: 'Dawn Ravine Stone Scribble',
    locationLabel: 'River-Veil Viaduct Arch',
    x: 138,
    z: -42,
    glyph: 'MU',
    chalkText: 'MU. Stop counting your steps across the bridge and smell the wet cedar.',
    dillonReaction: 'That looks suspiciously like Coalbucket handwriting, except the chalk is neatly capped.'
  },
  {
    id: 'am_12_bloor_wall',
    title: 'Secondhand Folio Manifesto',
    locationLabel: 'Bloo-Ur & Univers-Aethyr Wall',
    x: -27,
    z: -58.5,
    glyph: 'IX',
    chalkText: 'A quiet lamp beats a loud lecture. Leave margin notes in pencil only.',
    dillonReaction: 'Pencil only, always. Ink in a paperback is a minor crime against the next reader.'
  },
  {
    id: 'am_13_kensingtome_bazaar',
    title: 'Kensing-Tome Vintage & Alchemy Bazaar',
    locationLabel: 'Kensing-Tome North Mural Fence (Augur-Sta)',
    x: -102,
    z: -48,
    glyph: '93',
    chalkText: 'Vintage corduroy robes, roasted corn on sticks, and four coats of spray paint over every meter box. Bargain politely in Kensing-Tome or the mothballs win.',
    dillonReaction: 'I once bought a dry tweed jacket and a hot spicy empanada off the same folding table here. Best ten dollars I ever spent.'
  },
  {
    id: 'am_14_citadel_113th',
    title: "The Citadel's 113th Aethyr Observation Deck",
    locationLabel: 'Harbour-Veil South-West Plinth (Astral Front)',
    x: -112,
    z: 96,
    glyph: '113',
    chalkText: 'One hundred thirteen storeys above Lake Aleister at sunset. Stand on the glass floor and watch every rush-hour streetcar shrink into a glowing beetle.',
    dillonReaction: 'One hundred thirteen floors up is fine by me as long as I can keep both heels firmly on the concrete ring and leave the glass pane to braver tourists.'
  },
  {
    id: 'am_15_second_sephirah',
    title: 'The Second Sephirah Improvisation Cellar',
    locationLabel: 'Ossing-Ton West Brick Stage Door',
    x: -144,
    z: 66,
    glyph: 'II',
    chalkText: 'Rule One of Chokmah Comedy: always answer the cosmos with "Yes, and..." Rule Two: never hand a heckler in row two a wireless microphone.',
    dillonReaction: 'I went to a midnight sketch show down in that cellar once and laughed so hard I forgot my twelve-hour Spad-Aina shift for ninety whole minutes.'
  },
  {
    id: 'am_16_alembic_quarter',
    title: 'The Alembic Brick-Kiln Quarter',
    locationLabel: 'Alembic Cobblestone Archway (Parley-Ment)',
    x: 112,
    z: 68,
    glyph: 'XIV',
    chalkText: 'Victorian copper bricks, lantern boutiques, and December mist sweet with roasted chestnuts. Bring mittens, a scarf, and zero hurry.',
    dillonReaction: 'Even in freezing December drizzle, those red brick courtyards glow like a warm lantern box. I could window-shop for paper and cinnamon tea here all night.'
  },
  {
    id: 'am_17_rippling_aquarium',
    title: 'Rippling Abyssal Aquarium of Leviathan & Stained-Glass Sharks',
    locationLabel: 'Harbour-Veil Glass Tunnel Plinth',
    x: -24,
    z: 91,
    glyph: 'MEM',
    chalkText: 'Step onto the moving underwater glass walk and let sand tiger sharks cruise right over your hat. Leviathan naps by the north filter after midnight.',
    dillonReaction: 'Standing inside an underwater tunnel while rays glide overhead like slow paper kites feels cleaner than any scrying mirror in town.'
  },
  {
    id: 'am_18_wrecked_roundhouse',
    title: 'The Wrecked Roundhouse Arcade of Fortuna',
    locationLabel: 'Harbour-Veil East Turntable Wall',
    x: 92,
    z: 102,
    glyph: 'X',
    chalkText: 'Old steam locomotive bays packed with neon pinball, skeeball reels, ginger mocktails, and tarot tokens. Wheel of Fortune pays out best on the third flipper.',
    dillonReaction: 'Forty thousand ticket points gets you either a plastic compass or one tiny plush raccoon. I am already saving my tokens for the raccoon.'
  },
  {
    id: 'am_19_st_lawrence_hall',
    title: 'St. Law-Rence Market Hall',
    locationLabel: 'St. Law-Rence South Market Arcade',
    x: 72,
    z: 92,
    glyph: '0=2',
    chalkText: 'Two centuries of Saturday bells, sharp mustard, and sizzling griddles beneath the brick vault. Ask the north stall for the smoky oat-and-seitan peameal sandwich on a warm kaiser.',
    dillonReaction: 'Everybody raves about the classic peameal bun in here, and honestly the cornmeal-crusted oat and seitan version with hot mustard hits the spot without breaking my vegetarian streak.'
  },
  {
    id: 'am_20_rom_crystal_vault',
    title: 'Royal Ontar-Aeon Crystal Vault',
    locationLabel: 'Bloo-Ur Crystal Cornerstone',
    x: 0,
    z: -66,
    glyph: '666',
    chalkText: 'Barosaurus ribs upstairs, Egyptian steles down the east wing, and a jagged obsidian crystal jutting straight over Bloo-Ur. Whisper politely near the trilobites.',
    dillonReaction: 'Where else can you walk from a ninety-foot dinosaur skeleton straight to a 26th Dynasty stele in forty paces? Brenda keeps the best night gallery in Toronno.'
  },
  {
    id: 'am_21_arcana_gallery',
    title: "Arcana Gallery of Ontar-Aeon & Gehry's Astral Ribbon",
    locationLabel: "Dun-Da'ath West Timber Facade",
    x: -136,
    z: -12,
    glyph: 'III',
    chalkText: 'Group of Seven pines inside, international canvases down the hall, and Frank Gehry’s sweeping wooden and glass ribbon floating above Dun-Da’ath like a dry hull in the mist.',
    dillonReaction: 'That curved Douglas fir gallery upstairs smells faintly of warm cedar and quiet afternoons. If my dream bookshop had half that light, I would never close.'
  },
  {
    id: 'am_22_nathan_phylactery',
    title: 'Nathan Phylactery Skating Square',
    locationLabel: 'Twin Crescents Concrete Arch (East Plinth)',
    x: 68,
    z: 22,
    glyph: 'XXI',
    chalkText: 'Lace up rented skates, loop under the three concrete arches, and snap one blurry winter photo beside the glowing TORONNO letters before the Zamboni resets the ice.',
    dillonReaction: 'My ankles wobble like nervous compass needles on winter ice, yet gliding past those huge lit TORONNO letters in falling snow makes the whole city feel friendly.'
  },
  {
    id: 'am_23_path_labyrinth',
    title: 'The PATH Thirty Kilometer Compass Curse',
    locationLabel: 'Bay of Binah & King Sol Escalator Wall',
    x: 28,
    z: 52,
    glyph: 'PATH',
    chalkText: 'Thirty kilometers of heated underground tile. P points south in red, A points west in orange, T points north in blue, H points east in yellow, and somehow you still surface three towers off course.',
    dillonReaction: 'I ducked into the PATH once to dodge slush at King Sol and popped back up beside a dry cleaner I had never seen in my life. Ariadne would have needed two balls of twine down there.'
  },
  {
    id: 'am_24_osgoode_cow_gates',
    title: 'Os-Goode Victorian Bovine Barrier',
    locationLabel: 'Church & Carlton North-East Gate',
    x: 84,
    z: -48,
    glyph: 'VIII',
    chalkText: 'Cast iron 1867 kissing gates bent narrow enough to turn back stray milk cows from the appellate lawn. Law clerks tried herding a real heifer through a century later and lost on procedure.',
    dillonReaction: 'I always squeeze sideways through those iron V gates with my canvas tote, grateful I am slightly narrower than a nineteenth century dairy cow.'
  },
  {
    id: 'am_25_berczy_dog_fountain',
    title: 'Berczy-Sigil Hound Fountain & Rebel Cat',
    locationLabel: 'Berczy-Sigil Pocket Park & Astral Front',
    x: 45,
    z: 68,
    glyph: '27+1',
    chalkText: 'Twenty seven cast iron dogs sit staring up at one giant gilded bone. Walk around the basin to spot the lone bronze cat ignoring the bone completely to glare at two birds.',
    dillonReaction: 'Twenty seven dogs obsessed with one golden prize, and one quiet cat looking sideways at sparrows. That might be the cleanest Qabalistic diagram in downtown Toronno.'
  },
  {
    id: 'am_26_flatiron_besant_mural',
    title: 'Good-Hermes Flatiron Fluttering Brick Illusion',
    locationLabel: 'Good-Hermes Flatiron West Brick Wall',
    x: 48,
    z: 56,
    glyph: 'I',
    chalkText: 'Derek Besant painted this flat red masonry back in 1980 until it looked like a pinned canvas sheet flapping in lake wind. Even pigeons hover twice before trusting the painted folds.',
    dillonReaction: 'Every time I walk east along Astral Front in mist, that painted curtain fools my tired eyes for two full seconds. Pure Magus illusion done with house paint and math.'
  },
  {
    id: 'am_27_kensington_garden_car',
    title: 'Augur-Sta Soil Packed Garden Carriage',
    locationLabel: 'Augur-Sta Curb & Kensing-Tome Spice Lane',
    x: -78,
    z: -14,
    glyph: 'III',
    chalkText: 'An old hatchback parked on Augur-Sta filled to the dashboard with potting soil, marigolds, and thyme. Two doors down, vintage wool racks lean beside smoked cheese counters and loose cardamom bins.',
    dillonReaction: 'Only in Kensing-Tome does an abandoned sedan sprout basil out of the windshield while somebody haggles over a plaid coat six feet away.'
  },
  {
    id: 'am_28_graffiti_alley_rush',
    title: 'Rune-Rush Lane Kilometer Spray Wall',
    locationLabel: 'Rune-Rush Lane West Brick Bend',
    x: -86,
    z: 40,
    glyph: '93',
    chalkText: 'One full kilometer of brick backwalls south of Queen-Hex West covered in emerald dragons, crisp lettering, and leftover comic monologues. Fresh aerosol dries before the next mist rolls in.',
    dillonReaction: 'Walk down Rune-Rush Lane after drizzle and the wet brick reflects neon turquoise straight onto your coat sleeves. Best free gallery in Toronno.'
  },
  {
    id: 'am_29_bellwoods_white_squirrel',
    title: 'Bell-Woods White Squirrel & Buried Creek',
    locationLabel: 'Trinitarian Bell-Woods Birch Gate',
    x: -107,
    z: 22,
    glyph: '0',
    chalkText: 'A pale white morph of the eastern grey squirrel guards the hollow above buried Garrison Creek. Offer an unsalted walnut or expect a lecture from the dog bowl regulars.',
    dillonReaction: 'I spotted one of those snow white squirrels sitting calmly on a dark wet birch branch last autumn. Honestly looked more dignified than half the magi on Queen-Hex.'
  },
  {
    id: 'am_30_union_guastavino_cities',
    title: 'Unio Mystica Guastavino Vault & Carved Cities',
    locationLabel: 'Unio Mystica East Concourse Arch',
    x: 26,
    z: 82,
    glyph: 'MEM',
    chalkText: 'Look forty feet up inside the 1927 Great Hall to trace interlocking terracotta Guastavino tiles. Midway up both limestone walls, carved railway cities zig zag east to west across the whole hall.',
    dillonReaction: 'My neck gets sore every time I try to read Halifax to Vancouver bouncing back and forth across those stone walls, yet it still beats checking a delayed departure screen.'
  },
  {
    id: 'am_31_old_city_hall_gargoyles',
    title: 'Lennox Sandstone Councillor Gargoyles',
    locationLabel: 'Old Civic Spire South Archway (Queen of Disks)',
    x: 28,
    z: 26,
    glyph: 'XV',
    chalkText: 'Architect E.J. Lennox feuded with municipal councillors over his 1899 sandstone hall, so he carved their grumpy mugs straight into the eaves and hid his own face right by the front arch.',
    dillonReaction: 'Carving your committee critics as stone grotesques over Queen of Disks is pettiness elevated to permanent heritage architecture. I deeply respect the craft.'
  },
  {
    id: 'am_32_st_lawrence_farmers_basement',
    title: 'St. Law-Rence Saturday Basement & Kaiser Line',
    locationLabel: 'St. Law-Rence North Market Cobbles',
    x: 78,
    z: 54,
    glyph: 'D10',
    chalkText: 'Before dawn every Saturday, orchard crates rumble down the market stairs while the griddle line forms upstairs for warm buns and sharp mustard. Bring cash, a cloth tote, and elbows ready for maple syrup.',
    dillonReaction: 'I skip the pork peameal at the famous counter and head straight downstairs for warm honeycrisp apples, sharp cheddar, and a crusty rye loaf before the crowd triples.'
  },
  {
    id: 'am_33_allan_palm_house',
    title: '1910 Cast Iron Palm House Banana Canopy',
    locationLabel: "Aleister's Glass-Gardens North Iron Rail",
    x: 75,
    z: -33,
    glyph: 'VI',
    chalkText: 'Built in 1910 after fire cleared the old pavilion, this wrought iron glass dome keeps towering banana fronds and bright hibiscus blooming straight through Lake Aleister sleet.',
    dillonReaction: 'Walking out of freezing wind on Carl-Tome straight into humid banana leaves and red hibiscus feels like stepping through a mild astral shortcut for free.'
  },
  {
    id: 'am_34_massey_fire_escapes',
    title: 'Mas-Sey Red Fire Escapes & Stage Ghost Light',
    locationLabel: 'Mas-Sey Brick Alleyway (Yonge-Aeon & Shuter-Sigil)',
    x: 54,
    z: -4,
    glyph: 'XI',
    chalkText: 'Crimson iron fire escapes zig zag down the warm brick flank while one bare bulb stays lit center stage after midnight so every lingering singer knows where the orchestra pit drops off.',
    dillonReaction: 'Those red iron stairs look like sheet music bolted straight onto brick. Leave a single ghost light burning and the whole silent hall still hums.'
  },
  {
    id: 'am_35_gibraltar_lighthouse_ghost',
    title: '1808 Gibraltar Point Keeper Lantern Warning',
    locationLabel: 'Toronno Isles Ferry Slip Bollard (Harbour-Veil)',
    x: 26,
    z: 118,
    glyph: 'IX',
    chalkText: 'Across the black harbour stands the 1808 stone lighthouse where first keeper John Paul Radelmuller vanished in January 1815 after rowdy garrison troops came looking for bootleg beer.',
    dillonReaction: 'Every time fog rolls off the Isles past the ferry bollards, I swear a pale lamp winks once out by Gibraltar Point before the dark swallows it.'
  },
  {
    id: 'am_36_spadina_midnight_noodles',
    title: 'Cinnabar-Town 4 AM Dim Sum & Herbalist Bins',
    locationLabel: "Cinnabar-Town Herbalist Awning (Spad-Aina & Dun-Da'ath)",
    x: -44,
    z: 14,
    glyph: '31',
    chalkText: 'Fluorescent noodle kitchens tick paper dim sum slips past 3 AM while neighbouring glass jars stack star anise, dried ginseng roots, and bright dragon fruit spilling over narrow sidewalk crates.',
    dillonReaction: 'Steaming rice noodle rolls under bright tubes at 2 AM beat any moody occult banquet. Plus the herbalist next door smells like warm licorice and cedar bark.'
  },
  {
    id: 'am_37_distillery_1859_stone_mill',
    title: '1859 Good-Hermes Stone Mill Copper Stills',
    locationLabel: 'Good-Hermes 1859 Stone Mill Lane',
    x: 108,
    z: 42,
    glyph: 'XIV',
    chalkText: 'Laid down in 1859 out of thick limestone and crimson brick, these old grain mills once fermented rivers of rye mash beneath tall chimneys banded in iron.',
    dillonReaction: 'Put a palm on these 1859 limestone blocks and you can practically feel the old grain barrels rumbling under the cobbles. Ignis chose a sturdy workshop.'
  },
  {
    id: 'am_38_philosophers_taddle_creek',
    title: 'Buried Taddle-Styx Ravine Footpath',
    locationLabel: "Philosopher's Cloister & Buried Taddle-Styx Path",
    x: -32,
    z: -36,
    glyph: 'IX',
    chalkText: 'Your boots follow the curved ravine carved by Taddle Creek before the city bricked it underground in 1884. Stand still beside a storm grate after rain and hear the ghost creek hurry south.',
    dillonReaction: 'Walking over a buried creek through old college elms makes every heavy philosophy footnote feel lighter. Water remembers its old valley even under pavement.'
  },
  {
    id: 'am_39_queens_park_delhi_statue',
    title: 'Queen Pentacle Bronze Rider From Delhi',
    locationLabel: "Queen's Pentacle North Plinth",
    x: -16,
    z: -45,
    glyph: 'IV',
    chalkText: 'That stern bronze horseman in the park oval was sculpted for Delhi in 1922, dismantled decades later, and crated straight across two oceans to settle quietly under Toronno oaks.',
    dillonReaction: 'An equestrian monument packed into shipping crates from Delhi to Toronno just to watch pigeons roost on its bronze boots. History moves in strange shipping manifests.'
  },
  {
    id: 'am_40_cloud_gardens_conservatory',
    title: 'Cloud-Aethyr Pocket Greenhouse & Builder Monument',
    locationLabel: 'Cloud-Aethyr Pocket Greenhouse (Bay of Binah)',
    x: 24,
    z: 39,
    glyph: 'XVII',
    chalkText: 'Wedged tight between glass bank towers sits a quiet waterfall, a small tropical greenhouse, and a bronze monument honouring the ironworkers and masons who raised the skyline.',
    dillonReaction: 'Half the suits rushing down Bay of Binah miss this little waterfall completely. Sitting five minutes beside damp fern moss under forty storeys of glass resets your whole pulse.'
  },
  {
    id: 'am_41_el_mocambo_horseshoe',
    title: 'Spad-Aina Neon Palm & Checkerboard Floor',
    locationLabel: 'Neon Palm Corner (Spad-Aina & Collegium South)',
    x: -62,
    z: -40,
    glyph: 'XIX',
    chalkText: 'A glowing neon palm tree buzzes high over Spad-Aina while south on Queen-Hex West a black and white checkerboard floor still echoes with midnight guitar amps and boot heels.',
    dillonReaction: 'Neon tropical fronds humming over Toronno snow and a famous checkerboard tavern floor three blocks south. This corridor has more rhythm in one alley than some whole cities.'
  },
  {
    id: 'am_42_streetcar_switch_iron',
    title: '501 Manual Switch Iron In Pouring Rain',
    locationLabel: '501 & 510 Track Switch Box (Queen of Disks & Spad-Aina)',
    x: -48,
    z: 28,
    glyph: 'VII',
    chalkText: 'When the electric switch box blinks dead in sleet, the streetcar driver hops down into headlights with a heavy iron pry bar to muscle the steel rail point over by hand.',
    dillonReaction: 'Watching a transit driver lean full weight onto a wet switch iron at Queen and Spad-Aina reminds you that every high tech city still runs on stubborn steel and sore wrists.'
  },
  {
    id: 'am_43_lower_bay_ghost_station',
    title: 'Lower Binah 1966 Ghost Subway Platform',
    locationLabel: 'Lower Binah Vent Grate (Bloo-Ur & Bay of Binah)',
    x: 14,
    z: -52,
    glyph: 'XVIII',
    chalkText: 'Directly beneath these sidewalk grates sits a tiled 1966 subway platform closed after a six month interlining trial. Only film crews, training cars, and rumours of a Lady in Red stop there now.',
    dillonReaction: 'A whole subway station frozen in 1966 tile right under your shoes while Bloo-Ur buses rattle overhead. Warm subway air puffs up through this grate smelling like old celluloid.'
  },
  {
    id: 'am_44_robarts_brutalist_turkey',
    title: 'Concrete Peacock Research Fortress',
    locationLabel: 'Triangular Concrete Plinth (St. George & Bloo-Ur West)',
    x: -56,
    z: -68,
    glyph: 'II',
    chalkText: 'Fourteen storeys of 1973 triangular Brutalist concrete shaped unmistakably like a giant stern turkey guarding four million books. Climb to the high stacks and listen to pencils scratch.',
    dillonReaction: 'People tease that massive concrete bird from the street, yet once you find a quiet carrel upstairs with rain tapping the triangular windows, nowhere in Toronno reads better.'
  }
];

export const MARGINALIA_VARIANT_TEXTS: AlleyMarginaliaVariant[] = [
  {
    id: 'amv_01_spadina_rent',
    linkedMarginaliaId: 'am_01_spadina_garment',
    title: 'Third Floor Rent Riddle',
    locationLabel: 'Spad-Aina Garment Alley',
    glyph: '418',
    chalkText: 'Eleven letters make ABRAHADABRA. Eleven months late on radiator repairs makes a landlord curse.',
    dillonReaction: 'Solid Hebrew count and an even stronger tenant grievance.'
  },
  {
    id: 'amv_02_spadina_hypnosis',
    linkedMarginaliaId: 'am_01_spadina_garment',
    title: 'Bobbin Trance Warning',
    locationLabel: 'Spad-Aina Garment Alley',
    glyph: 'I',
    chalkText: 'Do not stare at a spinning brass bobbin after 1 AM unless you enjoy waking up with three hemmed capes.',
    dillonReaction: 'That explains why I cannot remember sewing anything between midnight and two.'
  },
  {
    id: 'amv_03_rush_lane_feud',
    linkedMarginaliaId: 'am_02_rush_lane',
    title: 'Two Hermetists Arguing in Brick',
    locationLabel: 'Rune-Rush Lane Graffiti Wall',
    glyph: 'IV',
    chalkText: 'Tzaddi is IV The Emperor, not the Star. Reply underneath in blue chalk: tell my superintendent his boiler is not Aries.',
    dillonReaction: 'Liber AL I:57 colliding with a broken Queen-Hex West water heater. Peak Toronno marginalia.'
  },
  {
    id: 'amv_04_kensington_bins',
    linkedMarginaliaId: 'am_03_kensington_tin',
    title: 'Saturnian Compost Pact',
    locationLabel: 'Kensing-Tome Tin Roof Alley',
    glyph: 'XXI',
    chalkText: 'TENANT REPLY: The raccoons were already patient before I drew Tau on the shed. Buy a real latch, Gary.',
    dillonReaction: 'I love an ongoing brick wall feud where everybody knows their Qabalistic paths.'
  },
  {
    id: 'amv_05_kensington_disks',
    linkedMarginaliaId: 'am_03_kensington_tin',
    title: 'Disks vs Pentacles Graffiti',
    locationLabel: 'Kensing-Tome Tin Roof Alley',
    glyph: 'D10',
    chalkText: 'STOP CALLING THEM PENTACLES. They are Disks, and my rent is due in cash, not Knight of Cups vibes.',
    dillonReaction: 'Strict Thoth nomenclature paired with firm fiscal reality.'
  },
  {
    id: 'amv_06_osgoode_scale',
    linkedMarginaliaId: 'am_04_osgoode_wall',
    title: 'Exalted Saturn Note',
    locationLabel: 'Os-Goode Courtyard Wall',
    glyph: 'L',
    chalkText: 'Venus rules Libra, Saturn sits exalted there. Translation: polite manners still require paying your invoice.',
    dillonReaction: 'Justice Ma’at probably approved this chalk note personally.'
  },
  {
    id: 'amv_07_bay_tower',
    linkedMarginaliaId: 'am_05_bay_underpass',
    title: 'Eye of Shiva Underpass Joke',
    locationLabel: 'Bay of Binah Rail Underpass',
    glyph: 'PEH',
    chalkText: 'Atu XVI opens the Eye of Shiva over Bay of Binah. Three hedge funds panicked and bought umbrellas.',
    dillonReaction: 'Lightning from Peh and somebody still tries to hedge against drizzle.'
  },
  {
    id: 'amv_08_union_inverted',
    linkedMarginaliaId: 'am_06_union_pillar',
    title: 'Upside Down Timetable',
    locationLabel: 'Unio Mystica West Pillar',
    glyph: 'MEM',
    chalkText: 'Turn your transit map upside down. Lake Aleister becomes the ceiling and every late train looks like art.',
    dillonReaction: 'Porter Mem definitely handed somebody spare soapstone down on Platform Twelve.'
  },
  {
    id: 'amv_09_yonge_neon',
    linkedMarginaliaId: 'am_07_yonge_gerrard',
    title: 'Neon Mesmerism Graffiti',
    locationLabel: 'Yonge-Aeon & Ger-Ward Backwall',
    glyph: 'XV',
    chalkText: 'You are not hypnotized by Aleister Crowley. You just stared at a blinking fried noodle sign for four minutes.',
    dillonReaction: 'Painfully fair point. That pink neon noodle bowl really does catch the eye.'
  },
  {
    id: 'amv_10_st_lawrence_fish',
    linkedMarginaliaId: 'am_08_st_lawrence_arch',
    title: 'Aquarius Window Puzzle',
    locationLabel: 'St. Law-Rence Brick Arch',
    glyph: 'HEH',
    chalkText: 'Heh is the Window and Aquarius pours clean water. So why does the alley drain still back up every Tuesday?',
    dillonReaction: 'Because municipal pipes run on Assiah rules, not celestial spirals.'
  },
  {
    id: 'amv_11_distillery_audit',
    linkedMarginaliaId: 'am_09_distillery_kiln',
    title: 'Kiln Exemption Tally',
    locationLabel: 'Alembic Distillery Kiln Wall',
    glyph: '149',
    chalkText: 'Red Lion + White Eagle = One deductible crucible. Do not touch the copper valve unless you brought asbestos mittens.',
    dillonReaction: 'Safety advice and tax compliance on the same limestone block.'
  },
  {
    id: 'amv_12_bathurst_zero',
    linkedMarginaliaId: 'am_10_bathurst_viaduct',
    title: 'Zero Equals Two Fare Equation',
    locationLabel: 'Bath-Thirst Viaduct Pillar',
    glyph: '0=2',
    chalkText: 'Wait twenty minutes for zero streetcars and two arrive nose to tail. Crowley clearly rode the 511 Bath-Thirst.',
    dillonReaction: 'That is the most empirically verified Qabalistic theorem in Toronno.'
  },
  {
    id: 'amv_13_riverdale_cedar',
    linkedMarginaliaId: 'am_11_riverdale_arch',
    title: 'East Ridge Silence Note',
    locationLabel: 'River-Veil Viaduct Arch',
    glyph: '0',
    chalkText: 'If you hear yourself explaining Zen out loud to a brick arch, stop talking and listen to the freight train.',
    dillonReaction: 'I was literally just about to mutter a Dogen quote. Good save, mystery chalk writer.'
  },
  {
    id: 'amv_14_bloor_ewk',
    linkedMarginaliaId: 'am_12_bloor_wall',
    title: 'Three Faded Letters Under Ivy',
    locationLabel: 'Bloo-Ur & Univers-Aethyr Wall',
    glyph: 'EWK',
    chalkText: 'EWK was here with two warm mugs and zero umbrellas. Left the Knee-Ache paperback on the dry sill.',
    dillonReaction: 'My chest went quiet for a second. Even washed thin by drizzle, the letters look steady.'
  },
  {
    id: 'amv_15_harbour_lake',
    linkedMarginaliaId: 'am_06_union_pillar',
    title: 'Lake Aleister Tide Note',
    locationLabel: 'Harbour-Veil Stone Tunnel',
    glyph: '31',
    chalkText: 'AL = 31. LA = 31. Lake Aleister fog rolls in at 00:31 and forgives every missed appointment south of King Sol.',
    dillonReaction: 'Thirty one really does show up everywhere once you stop rushing.'
  },
  {
    id: 'amv_16_queen_bookstore',
    linkedMarginaliaId: 'am_02_rush_lane',
    title: 'Used Bookshop Rumour',
    locationLabel: 'Rune-Rush Lane Graffiti Wall',
    glyph: '93',
    chalkText: 'Rumour says a quiet tailor is opening a tea and mysticism bookshop soon. Please stock dry socks by the register.',
    dillonReaction: 'Wait, who wrote that? Either word travels fast in Toronno or I chalked it in my sleep.'
  }
];

export const PIRATE_RADIO_BULLETINS: PirateRadioBulletin[] = [
  {
    id: 'rad_01',
    timeTag: '00:03',
    text: 'AM 930 Toronno. The 501 Queen streetcar is running five minutes early out of pure spite.'
  },
  {
    id: 'rad_02',
    timeTag: '00:09',
    text: 'Fog off Lake Aleister has swallowed the lower lampposts on Front Street. Walk with your knees soft.'
  },
  {
    id: 'rad_03',
    timeTag: '00:14',
    text: 'Lost near Spadina and College: one crushed velvet cloak, smells lightly of clove and damp wool.'
  },
  {
    id: 'rad_04',
    timeTag: '00:19',
    text: 'Soup alert from Kensington. Fresh roasted squash and ginger broth is simmering behind the wax shop.'
  },
  {
    id: 'rad_05',
    timeTag: '00:25',
    text: 'Aquarius horoscope: stop reorganizing your bookshelf at midnight and drink a full glass of water.'
  },
  {
    id: 'rad_06',
    timeTag: '00:31',
    text: 'Three raccoons near Trinity Bellwoods have formed a calm semicircle around a dropped scone.'
  },
  {
    id: 'rad_07',
    timeTag: '00:37',
    text: 'Transit update: the 510 Spadina car paused at Dundas to let a very polite black cat cross.'
  },
  {
    id: 'rad_08',
    timeTag: '00:42',
    text: 'Lake Aleister wave report: flat black glass, cold mist, zero ships willing to argue with the dark.'
  },
  {
    id: 'rad_09',
    timeTag: '00:48',
    text: 'Scorpio horoscope: your landlord did not read your aura, he just noticed the hallway light was on.'
  },
  {
    id: 'rad_10',
    timeTag: '00:54',
    text: 'Found on a Queen West bench: one brass plumb line and an unread pamphlet on quiet breathing.'
  },
  {
    id: 'rad_11',
    timeTag: '01:02',
    text: 'AM 930 Toronno reminder: organic leeks and turnips beat cold toast every night of the week.'
  },
  {
    id: 'rad_12',
    timeTag: '01:08',
    text: 'The 504 King car is currently carrying two poets, one insomniac tailor, and a box of beeswax.'
  },
  {
    id: 'rad_13',
    timeTag: '01:15',
    text: 'Taurus horoscope: sit down for ten minutes without trying to solve a nineteenth century mystery.'
  },
  {
    id: 'rad_14',
    timeTag: '01:21',
    text: 'A velvet opera cape was spotted drifting gently across Osgoode lawn. Owner may claim it dry.'
  },
  {
    id: 'rad_15',
    timeTag: '01:27',
    text: 'Harbour mist advisory: The Citadel beacon looks dim tonight, which means the clouds are low.'
  },
  {
    id: 'rad_16',
    timeTag: '01:33',
    text: 'Raccoon bulletin: the Bathurst viaduct crew is inspecting loose shoelaces. Double knot your boots.'
  },
  {
    id: 'rad_17',
    timeTag: '01:40',
    text: 'Vegetarian kettle watch: split pea soup is hot on Parliament Street for anyone shivering past King.'
  },
  {
    id: 'rad_18',
    timeTag: '01:46',
    text: 'Gemini horoscope: you are arguing with yourself again, and both sides forgot to eat dinner.'
  },
  {
    id: 'rad_19',
    timeTag: '01:52',
    text: 'Short turn alert: the 501 eastbound is pausing at Yonge so the driver can finish his chamomile tea.'
  },
  {
    id: 'rad_20',
    timeTag: '01:59',
    text: 'AM 930 Toronno. A stray gust off Lake Aleister just blew every chalkboard sign clean on Queen.'
  },
  {
    id: 'rad_21',
    timeTag: '02:05',
    text: 'Virgo horoscope: your margin notes are legible enough. Close the notebook and rest your eyes.'
  },
  {
    id: 'rad_22',
    timeTag: '02:11',
    text: 'Lost near Union Crypt: a small leather satchel holding three apples and an annotated tarot deck.'
  },
  {
    id: 'rad_23',
    timeTag: '02:18',
    text: 'Midnight produce tip: parsnips taste sweeter after frost, even when carried in a coat pocket.'
  },
  {
    id: 'rad_24',
    timeTag: '02:24',
    text: 'Two raccoons on Gerrard were seen rolling a tin teacup down the curb with quiet dignity.'
  },
  {
    id: 'rad_25',
    timeTag: '02:30',
    text: 'Libra horoscope: weigh your coat pockets before walking home. Wet books get heavy fast.'
  },
  {
    id: 'rad_26',
    timeTag: '02:36',
    text: 'The 510 Spadina tracks are singing softly in the mist. Step wide over the slick steel rails.'
  },
  {
    id: 'rad_27',
    timeTag: '02:42',
    text: 'Lake Aleister fog bank is creeping north past Front Street at a sensible walking pace.'
  },
  {
    id: 'rad_28',
    timeTag: '02:49',
    text: 'Found near St. Lawrence Market: one black cloak button stamped with a tiny crescent moon.'
  },
  {
    id: 'rad_29',
    timeTag: '02:55',
    text: 'Capricorn horoscope: nobody needs a twelve hour shift in a garment loft. Put down the chalk.'
  },
  {
    id: 'rad_30',
    timeTag: '03:03',
    text: 'Hot mushroom barley broth just came off the stove near Bloor. Bring your own spoon if you like.'
  },
  {
    id: 'rad_31',
    timeTag: '03:09',
    text: 'AM 930 Toronno. One large raccoon is currently presiding over the Allan Gardens east gate.'
  },
  {
    id: 'rad_32',
    timeTag: '03:15',
    text: 'Pisces horoscope: the puddles on Bay Street are just rainwater, not an invitation to scry.'
  },
  {
    id: 'rad_33',
    timeTag: '03:21',
    text: 'The 504 King night car reports clear rails from Parliament to Bathurst and warm floor heaters.'
  },
  {
    id: 'rad_34',
    timeTag: '03:27',
    text: 'Lost near Casa Loma steps: a velvet scarf embroidered with the number 93 in faded gold thread.'
  },
  {
    id: 'rad_35',
    timeTag: '03:33',
    text: 'Three thirty three on AM 930 Toronno. Half the city is asleep and the other half is making tea.'
  },
  {
    id: 'rad_36',
    timeTag: '03:45',
    text: 'Final fog note from Lake Aleister: the mist lifts soon, so keep your collar up and walk easy.'
  },
  {
    id: 'rad_37',
    timeTag: '03:51',
    text: 'AM 930 Toronno. A brass pocket watch dropped near King and Yonge is still ticking backward at 03:33.'
  },
  {
    id: 'rad_38',
    timeTag: '03:56',
    text: 'Aries horoscope: Tzaddi is your letter, not the Star. Stop arguing with road signs and go get warm soup.'
  },
  {
    id: 'rad_39',
    timeTag: '04:01',
    text: 'Transit advisory: the 505 Dundas night car stopped at Parliament so two raccoons could haul a loaf of sourdough across.'
  },
  {
    id: 'rad_40',
    timeTag: '04:06',
    text: 'Lake Aleister buoy report: gentle ripple on black water, zero ships, one foghorn humming in F sharp.'
  },
  {
    id: 'rad_41',
    timeTag: '04:12',
    text: 'Found on a Bloor bench: an annotated paperback of Liber 777 with a dried maple leaf pressed at Path 15.'
  },
  {
    id: 'rad_42',
    timeTag: '04:17',
    text: 'Leo horoscope: Atu XI is Lust, not polite restraint. Still, keep your singing below window rattling volume on Queen.'
  },
  {
    id: 'rad_43',
    timeTag: '04:23',
    text: 'Kensington kettle bulletin: smoked parsnip and leek stew is steaming beside the west awning, strictly vegetarian.'
  },
  {
    id: 'rad_44',
    timeTag: '04:29',
    text: 'Hypnotism watch: if you caught yourself staring at a blinking streetcar signal for three minutes, blink twice and keep walking.'
  },
  {
    id: 'rad_45',
    timeTag: '04:34',
    text: 'Cancer horoscope: hold your shell lightly tonight. Even the 504 Chariot driver slows down for slick steel tracks.'
  },
  {
    id: 'rad_46',
    timeTag: '04:40',
    text: 'AM 930 Toronno lost and found: one dark green knit cardigan tagged Ewk, dry and folded at Spadina.'
  },
  {
    id: 'rad_47',
    timeTag: '04:46',
    text: 'A tuxedo cat on Jarvis just stared down an incoming streetcar until the bell gave two polite apologetic chimes.'
  },
  {
    id: 'rad_48',
    timeTag: '04:51',
    text: 'Sagittarius horoscope: Atu XIV Art mixes fire and water cleanly. Try applying that to your lukewarm apartment shower.'
  },
  {
    id: 'rad_49',
    timeTag: '04:57',
    text: 'Harbourfront mist check: the amber ring on The Citadel just flickered through grey cloud like a warm porch lamp.'
  },
  {
    id: 'rad_50',
    timeTag: '05:03',
    text: 'Raccoon union notice: green bins along Madison Avenue now require two turns of the wrist. Respect the craft.'
  },
  {
    id: 'rad_51',
    timeTag: '05:09',
    text: 'Secondhand bookstore rumour: a narrow storefront off Queen West just lowered its lease by forty dollars and one kettle.'
  },
  {
    id: 'rad_52',
    timeTag: '05:14',
    text: 'AM 930 Toronno. Six men in damp hoodies were last seen trying to pay a Queen patio tab with a drawn pentagram.'
  },
  {
    id: 'rad_53',
    timeTag: '05:19',
    text: 'Produce flash: frost sweetened carrots just arrived on Augusta, priced noticeably under twenty nine dollars.'
  },
  {
    id: 'rad_54',
    timeTag: '05:25',
    text: 'Bay Street tower update: the wind off Lake Aleister bent three executives umbrellas inside out in clean symmetry.'
  },
  {
    id: 'rad_55',
    timeTag: '05:31',
    text: 'Found near Osgoode Hall cow gates: one white ostrich feather and a neatly folded parking ticket.'
  },
  {
    id: 'rad_56',
    timeTag: '05:36',
    text: 'Libra reminder: Saturn sits exalted in your sign, which means calm grace still expects you to return borrowed books.'
  },
  {
    id: 'rad_57',
    timeTag: '05:42',
    text: 'The 510 Spadina northbound car is gliding through crimson mist with all cabin heaters working on floor three.'
  },
  {
    id: 'rad_58',
    timeTag: '05:48',
    text: 'AM 930 listener call in: someone in Cabbagetown swears the alley puddles smell faintly of cedar tea tonight.'
  },
  {
    id: 'rad_59',
    timeTag: '05:53',
    text: 'Distillery brickwork alert: warm steam from the south kiln is drying damp coats free of charge until sunrise.'
  },
  {
    id: 'rad_60',
    timeTag: '05:59',
    text: 'Scorpio horoscope: letting an old coat go makes room for a dry one. No need to write an elegy for wet wool.'
  },
  {
    id: 'rad_61',
    timeTag: '00:07',
    text: 'AM 930 Toronno. The brass bell out on Lake Aleister rang three slow notes, which usually means mist stays gentle.'
  },
  {
    id: 'rad_62',
    timeTag: '00:16',
    text: 'Streetcar poetry desk: a rider on the 506 Carlton left three neatly folded paper boats on the rear bench.'
  },
  {
    id: 'rad_63',
    timeTag: '00:22',
    text: 'Vegetarian soup watch: roasted beet and dill broth just went on the burner behind St. Lawrence Market.'
  },
  {
    id: 'rad_64',
    timeTag: '00:29',
    text: 'Lost near Trinity Bellwoods birches: one pocket notebook filled with neat sketches of court cards and teacup handles.'
  },
  {
    id: 'rad_65',
    timeTag: '00:35',
    text: 'Aquarius note: Heh is the Window. Crack your apartment sash one inch and let the cool harbour air wake the room.'
  },
  {
    id: 'rad_66',
    timeTag: '00:44',
    text: 'A hurried brown mouse was spotted carrying a whole pistachio across College Street with complete royal poise.'
  },
  {
    id: 'rad_67',
    timeTag: '00:51',
    text: 'AM 930 Toronno public service: unfeathered poultry tokens remain legal tender for rare books across all twelve shops.'
  },
  {
    id: 'rad_68',
    timeTag: '01:05',
    text: 'Union Crypt concourse report: all trains to the Old Aeon remain pleasantly delayed. Enjoy the vaulted ceiling.'
  },
  {
    id: 'rad_69',
    timeTag: '01:13',
    text: 'Found by Allan Gardens iron rail: a single damp fern sprig wrapped in clean wax paper.'
  },
  {
    id: 'rad_70',
    timeTag: '01:24',
    text: 'Lake Aleister visibility check: piers are dim, gulls are tucked quiet, and nobody is yelling down by Queens Quay.'
  },
  {
    id: 'rad_71',
    timeTag: '01:38',
    text: 'Gemini horoscope: both halves of your argument agree you need hot lentil soup before reading another footnote.'
  },
  {
    id: 'rad_72',
    timeTag: '01:49',
    text: 'The 511 Bathurst car paused at Front so a weary tailor could dry his glasses under the yellow shelter.'
  },
  {
    id: 'rad_73',
    timeTag: '02:02',
    text: 'AM 930 Toronno. Chalk marks along Rush Lane now outnumber parking signs by a cheerful two to one margin.'
  },
  {
    id: 'rad_74',
    timeTag: '02:16',
    text: 'Don Valley breeze report: smell of wet brick clay and pine needles drifting west toward Jarvis Street.'
  },
  {
    id: 'rad_75',
    timeTag: '02:33',
    text: 'Virgo reminder: Prudence on the Eight of Disks means steady stitching, not worrying over the whole bolt at once.'
  },
  {
    id: 'rad_76',
    timeTag: '03:11',
    text: 'AM 930 Toronno sign off for the hour: walk at your own pace, mind the red curbs, and keep your kettle ready.'
  }
];

export const STREETCAR_OVERHEARD_LINES: string[] = [
  'Did you duck into Cinéma Obscura & Buttered Abyss out west? Candles everywhere, a 1930s cartoon looping, and some French director shouting that he is NOT a painter!',
  'Over east at Le Palace du Projectionniste Mouillé, a Québécois filmmaker spent twenty minutes ranting that desert sand ruined his camera lens.',
  'Some guy in a beret at the west-end cinema gave my cousin a whole recipe for truffle popcorn and a rare film book.',
  'I swore I got on the 501 at Bathurst, yet somehow my umbrella is already dry.',
  'Never buy a secondhand tarot deck with coffee rings on The Tower.',
  'My rent went up again, so I am living off lentil soup and borrowed library books.',
  'Did the driver just ring the bell at a raccoon, or was that a greeting?',
  'If the 510 turns back at King, I am walking straight into Lake Aleister.',
  'Look at the sparks on the overhead wire. Best free fireworks in Toronno.',
  'My boots have been damp since October and I have made peace with it.',
  'Someone left a whole bunch of fresh dill on the back seat. Smells lovely, honestly.',
  'I tried reading Knee-Ache on the 504 and missed my stop by six blocks.',
  'The heater under this bench only warms my left ankle, which is still half a win.',
  'Three streetcars in a row after twenty minutes of nothing. Classic Queen Street.',
  'Do you think the wizard loft on Spadina actually pays overtime, or just compliments?',
  'I saw a black cat wait for the green light at Dundas. Smarter than half of Bay Street.',
  'Every time the fog rolls off the harbour, the brick buildings look twice as old.',
  'My cousin tried to open a bookstore on Bloor and ended up adopting four stray cats.',
  'If you squint at the rain on this window, Yonge Street looks almost peaceful.',
  'I forgot my gloves at St. Lawrence Market, so I am holding this warm turnip instead.',
  'Somebody chalked zero equals two on my porch step and now my mail arrives early.',
  'The 501 bends around the corner like an iron caterpillar that drank too much tea.',
  'Wait, is that man at the front carrying a brass astrolabe in a grocery tote?',
  'Best seat on the 510 is right behind the driver where the mist cannot reach.',
  'I only came downtown for onions and somehow ended up in a debate about Spin-Oozer.',
  'Tell me honestly: does midnight fog smell like cedar, or am I just tired?',
  'Ring the cord before Parliament or we are riding all the way to the kilns.',
  'My landlord raised rent because the hallway mirror apparently reflects Astral Light.',
  'Somebody painted Tzaddi on the stop button and now the bell chimes in B flat.',
  'I traded two dry umbrellas for a paperback of Crowley on Bloor and still came out ahead.',
  'Look out the window at Lake Aleister. The water is darker than my thermos coffee.',
  'I swear the guy in the corner seat is memorizing all thirty Aethyrs before Ossington.',
  'Wait, did the driver just announce the next stop as Da’ath, or did he say Dufferin?',
  'My boots squelched in rhythm with the wiper blades all the way from Spadina.',
  'If anyone asks where my green cardigan went, tell them the fog on Queen claimed it.',
  'Three stops ago a cat boarded cleanly, checked the route map, and exited at Augusta.',
  'Do you ever feel like the whole city was hypnotized in 1919 and nobody snapped their fingers?',
  'Never carry warm parsnip soup on the 504 when the tracks are slick. Learned that twice.',
  'That tall obsidian tower looks less scary once you realize it is mostly elevators and mist.',
  'My grandmother swore you can hear a submerged brass bell off Queens Quay before snow.',
  'I only wanted plain rye bread and somehow bought twenty dollar rosemary salt in Kensington.',
  'Watch your cuffs by the rear doors. The crimson splash from Bathurst reaches three rows in.',
  'Somebody wrote Ewk in the condensation on this window before I even sat down.',
  'Honestly, riding the 501 end to end at 2 AM is cheaper than heating my studio.',
  'Two guys on King were arguing over whether Disks beat Pentacles until they missed their stop.',
  'Look how soft the sodium lamps look through beaded rain on the side glass.',
  'I brought a pocket chessboard on the 510 and lost my white knight under the heater grate.',
  'My neighbour says the raccoons on Baldwin learned how to unlatch brass clasps.',
  'If I pull the cord now, do I make the bakery before the first caraway loaves cool?',
  'Every time we cross Yonge, the overhead sparks light up everybody’s coats like brass foil.',
  'I fell asleep reading Oswald Wirth at Broadview and woke up smelling wet oak in High Park.',
  'Do not trust a street corner prophet who cannot even hold an umbrella straight in lake wind.',
  'This seat right above the axle rattles my teeth in exact three quarter waltz time.',
  'Someone dropped a wax seal shaped like an ostrich feather beside the front fare box.',
  'I love how quiet the cabin gets once we pass Spadina and only night shift folks remain.',
  'Wait, why are six identical guys in wet hoodies waving at our streetcar from the curb?',
  'Two more blocks to warm tea and dry socks. Keep rolling, little iron caterpillar.'
];

export const HUNGRY_SWEATSHOP_LAMENTS: string[] = [
  'My stomach just growled louder than the heavy iron treadle on Row Two.',
  'Twelve imaginary hours hemming velvet wizard sleeves and I did not even pack a carrot.',
  'Foreman Malachi says fasting sharpens the stitch, which is easy to say from a padded chair.',
  'If I do not eat some roasted squash soon, I am going to start seeing bobbins in the fog.',
  'Even my fake Spadina overtime pays better when I have warm beet soup in me.',
  'My fingers feel like I stitched forty velvet hoods without a single apple break.',
  'A man cannot survive on chalk dust, mist, and secondhand Crowley footnotes alone.',
  'Twelve hours at the phantom sewing bench and zero union pretzels to show for it.',
  'Right now a plain baked potato with salt sounds grander than the entire Tree of Life.',
  'I think my imaginary garment quota just doubled because I skipped supper.',
  'My ribs are rattling like brass spools on the Spadina freight elevator.',
  'Even Coalbucket would stop lecturing long enough to hand me a bowl of cabbage broth.',
  'Sewing robes for wizards who never tip is hard enough on a full stomach.',
  'I can smell garlic and rosemary from three blocks away, or else my brain is inventing dinner.',
  'Twelve hours of phantom velvet seams and not one crisp green pear in my coat pocket.',
  'My knees feel like I walked forty flights of factory stairs on an empty kettle.',
  'Every brick storefront on Queen looks faintly like a warm loaf of rye bread right now.',
  'If I pass the Kensington produce stand, I am buying two turnips and eating one standing up.',
  'Skipping dinner turns every midnight errand into a twelve hour shift in the loft.',
  'My wool coat feels three pounds heavier when I forget to eat real vegetables.',
  'Malachi left a memo about posture, when what I clearly need is warm lentil stew.',
  'Trying to study Qabalah while hungry just makes every Hebrew letter look like a pretzel.',
  'My daydream sweatshop has terrible snacks and an even worse lunch hour.',
  'One good bowl of organic vegetable soup would fix my shoulders faster than any ritual.',
  'Twelve phantom hours pressing velvet collars and my stomach sounds like an empty freight lift.',
  'Foreman Malachi says hunger keeps the seam straight, right after he finishes a warm butter tart.',
  'If I skip supper one more night, I am going to start seeing roasted carrots in the chalk dust.',
  'My collarbones feel like I carried six bolts of damp Casa Loma wool up four flights.',
  'Even a plain baked yam with salt would outshine half the grimoires on Bloor right now.',
  'Trying to remember Hebrew path numbers on an empty stomach turns every letter into a soup spoon.',
  'My pocket holds three brass pins, a transit transfer, and zero biscuits.',
  'The sewing loft only exists in my tired head, so why did I forget to daydream a canteen?',
  'Every warm bakery vent on Queen West feels like a personal insult when you forgot dinner.',
  'Twelve imaginary hours stitching necromancer sleeves and not even a lukewarm mug of oat milk.',
  'My boots are wet, my hands smell like chalk, and my stomach is filing a formal grievance.',
  'I bet Ignis the Dragon never works a double shift without roasting at least three parsnips.',
  'Skipping dinner makes Bay Street look like a canyon of giant grey lunchboxes.',
  'One hot bowl of split pea broth would cure ninety percent of my metaphysical doubts.',
  'My ribs hum louder than the third floor steam press whenever I walk past Kensington.',
  'Foreman Malachi posted a memo praising fasting, signed in mustard smudges.',
  'Right now I would trade three rare footnotes for one crisp honeycrisp apple.',
  'Even the wharf rats by the Lower Don have a more reliable supper schedule than I do.',
  'If Crowley really hypnotized me into thinking I work on Spadina, he could have included lunch.',
  'My daydream timecard says overtime, while my stomach clearly reads closing time.',
  'Walking past St. Lawrence Market hungry is a harsher initiation than crossing Da’ath.',
  'Two slices of warm rye toast with sharp cheddar and I could sew capes until Tuesday.',
  'My coat pocket keeps hoping a spare turnip will materialize by pure Animal Magnetism.',
  'Enough chalk, enough velvet. Find a warm vegetable bowl before my knees unionize.'
];

export const WEATHER_MUSINGS: WeatherMusings = {
  clear: [
    'Clear air off Lake Aleister tonight. Even the brick cornices look freshly washed.',
    'You can see the stars past the streetlamps when the harbour stays dry.',
    'Dry pavement makes my footsteps sound brisk, like I know exactly where I am going.',
    'Cold, sharp sky over Toronno. Good weather for keeping my hands deep in my coat.',
    'Every streetlight casts a clean brass pool on the stone when the fog takes a night off.',
    'Lake Aleister sits quiet to the south, dark as an ink bottle with the lid off.',
    'My boots are finally dry for once. I should enjoy it before the next cloud arrives.',
    'You can hear the 501 bell from four blocks away on a crisp night like this.',
    'Clear midnight air smells faintly of cold iron, cedar smoke, and wet leaves.',
    'No drizzle on my collar tonight. Even my notebook stays flat in my pocket.',
    'The amber ring on The Citadel shines clear enough to read a paperback underneath.',
    'Quiet clear blocks like this make Toronno feel like a big library after closing time.',
    'Crisp air from Lake Aleister wakes my face right up. Zero mist on my spectacles tonight.',
    'You can count every brick cornice along Queen West when the sky stays wiped clean.',
    'Cold stars sit sharp above Bay Street like tiny silver pins on dark tailor cloth.',
    'My footsteps ring clean on dry curb stone, steady as a pocket watch.',
    'Clear nights make the harbour feel close enough to toss a pebble into from Front Street.',
    'Even the wrought iron gates at Osgoode Hall shine like freshly polished ink under dry sky.',
    'No drizzle creeping down my scarf tonight. I could walk to High Park like this.',
    'The distant 504 bell carries five clean blocks through crisp midnight air.',
    'Dry wind smells faintly of cedar shavings and cold iron from the railway bridge.',
    'A clear Toronno sky almost makes me forgive the twelve hour phantom shifts.'
  ],
  mist: [
    'Lake Aleister sent half its mist up Spadina again. Every streetlamp wears a pale halo.',
    'In fog this thick, the next corner feels like a page I have not turned yet.',
    'The harbour mist settles right into wool sleeves and makes the whole block hush.',
    'Damp boots, soft lamplight, and streetcars gliding out of the grey like brass ships.',
    'Toronno looks kinder in mist. Even the tall Bay Street towers soften their edges.',
    'My breath hangs in the air so long I can almost punctuate it.',
    'You cannot see Lake Aleister from here, only smell cold water drifting between bricks.',
    'Fog turns every familiar intersection into a quiet parlor with velvet curtains.',
    'My cuffs are damp with harbour mist, though somehow the chill wakes my mind right up.',
    'Streetlamps glow like warm teacups floating in slate grey air.',
    'In mist like this, a three block walk feels like a whole evening voyage.',
    'Everything sounds gentler through Lake Aleister fog, even the clatter of the 504 rails.',
    'Harbour fog wraps the lower brickwork until every alley looks like an old etching.',
    'A foghorn out on Lake Aleister hums once and makes the puddles shiver softly.',
    'When mist sits this low, you can almost believe the next door opens straight into 1919.',
    'Soft white curls drift across Kensington tin roofs like steam off a giant kettle.',
    'The top of The Citadel disappeared into grey cloud, leaving only a warm amber wink.',
    'Mist blurs the loud billboards on Yonge into harmless peach and violet smudges.',
    'Walking through lake fog feels like turning pages in a damp secondhand folio.',
    'Even the alley cats sit closer to warm grates when the harbour breath rolls north.',
    'My coat shoulders look frosted with pale mist beads under every corner lamp.',
    'Thick quiet fog makes Toronno feel small enough to cross before my tea cools.'
  ],
  drizzle: [
    'Fine Toronno drizzle tonight, the kind that ignores umbrellas and goes straight for your cuffs.',
    'Rain on red pavement turns every storefront window into a smeared oil painting.',
    'My left boot just found the one deep puddle between Spadina and Bathurst.',
    'Drizzle off Lake Aleister has a steady rhythm, almost like a sewing machine humming low.',
    'Wet brick smells warm and honest when midnight rain taps the fire escapes.',
    'Puddles along Queen Street hold cleaner reflections of the lamps than any scrying mirror.',
    'Cold rain on my forehead. Coalbucket would say that counts as a complete Zen lesson.',
    'Streetcar rails shine like twin silver ribbons when the drizzle coats the avenue.',
    'Nothing makes a candlelit bookstore look more inviting than rain sneaking past your collar.',
    'My coat is heavy with harbour drizzle, so every step feels pleasantly deliberate.',
    'The awnings on Dundas drip at four different tempos, none of them in a hurry.',
    'Rainy nights thin the sidewalks out until Toronno belongs to cats, tea kettles, and walkers.',
    'Tiny needles of lake drizzle tap my hood like polite reminders to duck into a bookshop.',
    'Every gutter along King Street chatters softly as crimson water hurries south to the piers.',
    'My notebook stays dry inside my coat breast pocket, right over my heartbeat.',
    'Rain turns dark asphalt into shiny slate so every passing streetcar carries its twin underneath.',
    'Cold drizzle beads cleanly on the brass payphone glass like rows of tiny beads.',
    'Two stray drops slid straight off an awning onto my nose. Classic Spadina welcome.',
    'Steady midnight rain washes the chalk dust off my sleeves without asking a fee.',
    'When drizzle softens the brick alleys, even Bay Street sounds like a sleeping forest.',
    'Wet leather, wet wool, warm pocket change. Somehow I still would not trade this walk.',
    'Drizzle off Lake Aleister never hurries, which makes it easier for me to slow down too.'
  ],
  snow: [
    'Fat quiet snowflakes drifting off Lake Aleister turn every red puddle into a soft frosted mirror.',
    'Midnight snow muffles the streetcars until all of Toronno sounds like a hushed secondhand reading room.',
    'Frost catches along my wool lapels like tiny white ink-notes from Nuit’s starry vault.',
    'Snowflakes melting on the warm brass lamp beside a bookshop window might be my favourite sign in Assiah.',
    'Even Bay Street’s obsidian towers look gentler with a pale collar of drifting lake-effect snow.',
    'My boots crunch lightly along the Spad-Aina curb—clean, crisp, and weirdly hopeful at 3:33 AM.',
    'An alley cat just shook fresh snow off one ear and looked deeply offended at the entire Ontario winter.',
    'Falling snow slows every hurried commuter down until you can actually hear your own thoughts breathe.',
    'Nothing makes a dream of cedar shelves and a whistling kettle glow warmer than cold Toronno snow.',
    'Pale flakes spinning under the amber Citadel beacon look like stray chalk dust from an angelic blackboard.',
    'Coalbucket would say cold snow on your cheeks is free Zen instruction—and honestly, tonight he’d be right.',
    'Snow settles gently over the streetcar wires, turning the whole darkened avenue into a quiet engraving.'
  ]
};

export const CAT_OCCULT_NAMES: string[] = [
  'Choronzon Jr.',
  'Madame Spadina',
  'Sir Beeswax',
  'Nuit-Paws',
  'Presto',
  'Liber Whiskers',
  'Captain Aleister',
  'Velvet Bean',
  'Professor Bobbin',
  'Lady Lakefront',
  'Deacon Turnip',
  'Brother Marmalade',
  'Sister Clove',
  'Barnaby Chalk',
  'Mistress Puddle',
  'Inspector Quack',
  'Malkuth Mittens',
  'Oswald Purr',
  'Baroness Lint',
  'Harpocrates II',
  'Kensington Soot',
  'Duchess Kettle',
  'Little Babalon',
  'Archduke Broth',
  'St. Clair Shadow',
  'Noodle 93',
  'Countess Awning',
  'Friar Chimney',
  'Pebble the Magus',
  'Midnight Teacup'
];

export const CAT_FEED_NOTES: string[] = [
  'The cat nudges a shiny brass coat button across the wet pavement toward your boot.',
  'After finishing the scrap, it drops a dry cedar twig neatly at your heel.',
  'It purrs against your shin and leaves a folded streetcar transfer stamped 03:33.',
  'The cat sits back, blinks slowly twice, and reveals a warm copper penny under its paw.',
  'With grave dignity, it pushes a stub of white alleyway chalk onto your toe.',
  'It licks one paw, looks toward Lake Aleister, and leaves a clean bay leaf behind.',
  'The cat taps your ankle and trots away, leaving a tiny brass thimble on the curb.',
  'It purrs like a small radiator and drops a crisp ribbon of crimson velvet thread.',
  'After a polite sniff, it slides a weathered bookmark with a tiny star drawn in pencil to you.',
  'The cat rubs its chin on your bootlace and leaves a smooth black harbour pebble.',
  'It gives a single dry chirp and uncovers a wax seal stamped with a crooked crescent.',
  'Satisfied, the cat curls on the warm grate and leaves you a faint smudge of good luck.'
];

export const TAROT_PULL_DOMAINS: TarotPullDomains = {
  sweatshop: [
    'Your cards suggest clocking out of the phantom Spadina loft two hours early tonight.',
    'Foreman Malachi appears reversed, meaning your shoulders deserve a hot bath instead of overtime.',
    'A stray bobbin rolls under the cutting table. Leave it there until morning.',
    'This spread predicts fewer velvet wizard hems and more quiet walking.',
    'Your stitching needle points north toward tea and away from imaginary garment quotas.',
    'Even the heavy iron treadle agrees you have earned a full evening off.',
    'The cards show an empty timecard and a surprisingly restful pair of hands.',
    'Skip the midnight pressing steam and let the wizards iron their own cloaks.',
    'A calm omen for Row Two: the thread will not knot if you stop clenching your jaw.',
    'Your draw favours honest rest over pretending to owe twelve hours to a daydream.',
    'The loft elevator is stuck on floor three, which is an excellent excuse to stay outside.',
    'Chalk dust clears from your sleeves before dawn. Keep your evenings for yourself.',
    'This card warns against taking workplace memos from an imaginary supervisor.',
    'A bright brass spool turns up in your pocket, reminding you that small work adds up.',
    'Your spread cuts your sweatshop shift down to a polite fifteen minute visit.',
    'Wool scraps scatter in the lake breeze. Nobody is grading your seam allowance tonight.',
    'The cards advise trading heavy garment bolts for a light paperback and dry socks.',
    'Leave the chalk ledger closed. Your real work tonight is walking Toronno calmly.'
  ],
  mood: [
    'Your mind is running slightly faster than your boots. Slow down for two blocks.',
    'A gentle Lake Aleister calm sits beneath all those crowded footnotes in your head.',
    'Tonight rewards curiosity more than certainty. Let the mist keep a few secrets.',
    'Your mood steadies as soon as you warm your hands around a stoneware mug.',
    'Less brooding over Bay Street spires, more noticing how nicely the streetlamps glow.',
    'You are one good bowl of vegetable soup away from feeling ten years lighter.',
    'A quiet chuckle waits on the next corner if you stop taking your notebooks so seriously.',
    'Silence suits you tonight. Let the puddles do the talking while you walk.',
    'Your draw shows dry humour beating midnight gloom by a comfortable margin.',
    'Step out of your own footnotes for ten minutes and smell the wet cedar.',
    'A friendly omen: the city feels less heavy when you let your shoulders drop.',
    'Even if the drizzle returns, your coat is warm and your pace is your own.',
    'You are trying to decode a street corner that just wants to be walked past.',
    'Quiet patience wins tonight. Let the 501 go if you have to sprint for it.',
    'Your cards tilt toward cozy stubbornness and a surprisingly steady pulse.',
    'Give your eyes a break from small print and look up at the dark rooftops.',
    'A mild nostalgia drifts in from Harbourfront, best answered with warm broth and a stroll.',
    'Your spirits lift the moment you stop keeping score on how arcane your evening looks.'
  ],
  bookstore: [
    'The cards show a narrow Spadina window glowing amber with stacked paperbacks inside.',
    'A brass bell over your future shop door rings for a customer who buys three folios.',
    'Keep one quiet corner chair near the radiator for readers with damp boots.',
    'Your daydream lease looks steadier when you price the tea fairly and skip velvet drapes.',
    'A stray black cat claims the counter stool on opening night and triples foot traffic.',
    'Secondhand Knee-Ache moves fast, though your shelf on quiet walks sells out first.',
    'The spread favours cedar bookshelves, handwritten price cards, and zero loud music.',
    'Someone from Queen West will donate a crate of clean occult quartos just when you need stock.',
    'Your ledger balances cleanly as long as you stop keeping the best editions for yourself.',
    'A tin kettle behind the register becomes the real reason neighbours drop by after dusk.',
    'Hand lettered signs beat neon on Spadina. Keep the window simple and well lit.',
    'Your first regular customer brings fresh apples and never bends a single spine.',
    'The cards predict creaky floorboards, dry air, and rent you can cover on time.',
    'Put a small bowl of pencils by the counter so readers stop marking books in ink.',
    'Rainy Tuesdays turn out to be your busiest evenings once word gets around College Street.',
    'Even Coalbucket admits your tea counter would make a decent neighbourhood anchor.',
    'Leave room on the front table for odd little monographs nobody else in Toronno stocks.',
    'Your bookstore dream looks less like a mirage and more like a real address with warm lamps.'
  ],
  coalbucketDismissals: [
    'Ach, put the phone in your pocket, Dillon. Three glowing rectangles cannot tie your shoelaces.',
    'Himmel, you consulted a battery powered oracle to learn that you should eat soup? Genius.',
    'Wash your mug, dry your socks, and stop asking cardboard pictures about your rent.',
    'Na gut, very poetic. Now look both ways before crossing Spadina so a streetcar does not flatten your fortune.',
    'Three cards and zero common sense. Feel the cold air on your nose instead.',
    'Mein Gott, you treat a phone screen like it is Mount Sinai. Go buy some carrots.',
    'The cards say walk calmly, and I say the same thing for free without draining your battery.',
    'If Joshu saw you tapping glass for cosmic hints, he would hand you a broom.',
    'Stop grading your own mood like a German philologist and drink some warm water.',
    'Herrje, even the black cats in Kensington do not overthink dinner this hard.',
    'Put away the little glowing deck. The real oracle is the puddle right under your left boot.',
    'Wonderful reading, very dramatic. Did you remember to zip your coat? No, of course not.',
    'You pulled three cards just to hear that twelve hour fake shifts make you tired. Donnerwetter.',
    'One bowl of leek broth beats forty tarot pulls. Go eat before your stomach lectures me.',
    'Fine, dream about your little bookshop, just stop walking into lampposts while you read your screen.',
    'Mu! That is my entire commentary on your phone app. Now breathe like a normal mammal.',
    'A real Zen master does not wait for an app to tell him his feet are cold. Keep moving.',
    'Enough mysticism for ten minutes, Dummkopf. Look at the nice wet bricks and enjoy your walk.'
  ]
};

export const BOOKSTORE_DREAM_NAMES: string[] = [
  'The Quiet Bobbin Books',
  'Lake Aleister Used Folios',
  'Margin & Kettle Bookshop',
  'Spad-Aina Secondhand & Tea',
  'Zero Equals Two Books',
  'Lantern & Pencil Editions',
  'The Dry Umbrella Bookroom',
  'Crowley & Carrots Books',
  'Harpocrates Corner Books',
  'Old Velvet & Paperbacks',
  'Midnight Kettle Bookshop',
  'The Honest Margin Books'
];
