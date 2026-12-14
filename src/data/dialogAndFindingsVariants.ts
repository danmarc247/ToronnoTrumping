export type OccultFindingCategory =
  | 'receipt'
  | 'liber_777_page'
  | 'ttc_transfer'
  | 'hypnosis_handbill';

export interface OccultFindingVariant {
  id: string;
  category: OccultFindingCategory;
  title: string;
  district: string;
  locationHint: string;
  artifactHeader: string;
  artifactBody: string;
  occultKey: string;
  dillonBeats: [string, string, string];
}

export const CRYPTIC_RECEIPTS: OccultFindingVariant[] = [
  {
    id: 'find_rec_01_spadina_velvet',
    category: 'receipt',
    title: 'Midnight Velvet Invoice #093',
    district: 'Spadina',
    locationHint: 'Tucked beneath a brass loading dock hinge off Spadina',
    artifactHeader: 'SPADINA TEXTILE & DRAPERY SUPPLY / 02:14 AM',
    artifactBody:
      '4 bolts midnight wool, 1 gross obsidian buttons, 2 cakes white tailor chalk. Total: 93.00 CAD. Paid by: Foreman Malachi (zero tip). Note at bottom: extra wingspan for Distillery reptile.',
    occultKey: '93 (Thelema / Agape) & Malkuth Wool',
    dillonBeats: [
      'A damp receipt from our own wholesale supplier on Spadina, rolled tight like a tiny scroll.',
      'Ninety three dollars exact for four bolts of black wool and zero tip from Foreman Malachi. Even his stinginess follows gematria.',
      'I will tuck this in my pocket next to my thimble. Proof that the reptile wingspan really was on the official books.'
    ]
  },
  {
    id: 'find_rec_02_kensington_turnip',
    category: 'receipt',
    title: 'Augusta Heirloom Root Slip',
    district: 'Kensington',
    locationHint: 'Pinned under a cedar produce crate on Augusta Avenue',
    artifactHeader: 'AUGUSTA BIODYNAMIC ROOT & LEAF / 01:41 AM',
    artifactBody:
      '1 lunar washed turnip (19.00), 1 sprig acoustically calm parsley (12.00). Subtotal: 31.00 CAD. Customer left a pencilled note: LA = AL = still highway robbery.',
    occultKey: '31 (LA / AL, Key of Liber AL)',
    dillonBeats: [
      'Someone actually paid thirty one dollars for one turnip and a single sprig of parsley.',
      'Look at the pencil note along the tear edge: LA equals AL equals highway robbery. That looks suspiciously like my own handwriting from last Thursday.',
      'At least whoever bought that turnip remembered the numerical key of Liber AL while weeping at the register.'
    ]
  },
  {
    id: 'find_rec_03_distillery_charcoal',
    category: 'receipt',
    title: 'Subsection 149 Charcoal Voucher',
    district: 'Distillery',
    locationHint: 'Singe marked slip resting beside a brick kiln arch',
    artifactHeader: 'OLD TOWN FURNACE & COPPER WORKS / 00:48 AM',
    artifactBody:
      '14 sacks hardwood charcoal, 1 lb sulfur flowers, 1 fireproof ledger cover. Marked: TAX EXEMPT EDUCATIONAL CRUCIBLE. Signed with a clean claw print.',
    occultKey: 'Atu XIV Art (Samekh, Sagittarius)',
    dillonBeats: [
      'The edges of this paper are toasted brown like rye crust, yet the ink is spotless.',
      'Fourteen sacks of charcoal for Atu XIV Art, signed with a single neat dragon claw right above the exemption box.',
      'Honestly, Ignis keeps cleaner accounting records than half the towers on Bay Street.'
    ]
  },
  {
    id: 'find_rec_04_ewk_tea_bill',
    category: 'receipt',
    title: 'Two Mugs of Cedar Tea',
    district: 'Queen West',
    locationHint: 'Folded neatly inside an empty matchbook near Rush Lane',
    artifactHeader: 'QUEEN WEST LATE COUNTER / NOV 14 / 03:09 AM',
    artifactBody:
      '2 pots bergamot cedar tea, 1 plate toasted rye with sharp cheddar. Back of slip in faded green ink: Ewk owes Dillon one dry paperback.',
    occultKey: 'Memory Trace (Ewk & Two of Cups)',
    dillonBeats: [
      'Wait. Two pots of cedar tea and rye toast at three in the morning on Queen West.',
      'Flipping it over stopped my boots cold. Green ink, neat small letters: Ewk owes Dillon one dry paperback.',
      'I still cannot picture Ewk’s face, yet my fingers remember how warm those stoneware mugs felt.'
    ]
  },
  {
    id: 'find_rec_05_bay_umbrella',
    category: 'receipt',
    title: 'Obsidian Lobby Umbrella Claim',
    district: 'Bay',
    locationHint: 'Wedged under a granite bench south of King Street',
    artifactHeader: 'BAY TOWER CONCIERGE CHECK / TICKET #016',
    artifactBody:
      '1 black silk umbrella (bent rib, smells of ozone). Owner departed briskly when ticker tape caught Martian spark. Unclaimed since 00:16.',
    occultKey: 'Atu XVI The Tower (Peh, Mars, Eye of Shiva)',
    dillonBeats: [
      'Ticket sixteen from a Bay Street concierge desk, smelling faintly of rain and electrical spark.',
      'Broker Peh’s lightning probably startled some senior vice president straight out of his silk umbrella.',
      'Honestly, a good rainstorm does more for Bay Street humility than fifty sermons.'
    ]
  },
  {
    id: 'find_rec_06_bloor_folio',
    category: 'receipt',
    title: 'Acid Free Bookshop Slip',
    district: 'Bloor',
    locationHint: 'Lying dry under a Bloor Street leaded glass transom',
    artifactHeader: 'BLOOR MIDNIGHT FOLIO / SALE #418',
    artifactBody:
      '1 used paperback: Magick Without Tears (spine intact, pencil notes only). 1 cedar bookmark. Paid in 2 unfeathered poultry tokens + 2.00 CAD change.',
    occultKey: '418 (ABRAHADABRA, Word of the Aeon)',
    dillonBeats: [
      'Sale number four hundred eighteen at Bloor Midnight Folio, paid mostly in unfeathered poultry.',
      'Notice the clerk wrote "pencil notes only" right on the receipt like a point of civic pride.',
      'When I open my own bookshop, I am stealing that exact stamp for my front counter.'
    ]
  },
  {
    id: 'find_rec_07_mesmer_glass',
    category: 'receipt',
    title: 'Pier Four Glass Rim Repair',
    district: 'Harbourfront',
    locationHint: 'Tucked under a damp rope coil along Queens Quay',
    artifactHeader: 'LAKE ALEISTER INSTRUMENT MAKERS / 23:52 PM',
    artifactBody:
      '3 blown crystal bowls tuned to B flat, F sharp, and C. 1 bottle distilled lake mist. Customer note: do not let tailor knock over oak tub.',
    occultKey: 'Mesmer-Eyes Prop. 16 (Acoustic Magnetism)',
    dillonBeats: [
      'Dr. Mesmer-Eyes’s repair invoice for his glass armonica bowls, tuned right down to the lake foghorn note.',
      'Wait, he actually wrote "do not let tailor knock over oak tub" on a formal merchant receipt.',
      'My elbows bumped that barrel exactly once, and he is never going to let me forget it.'
    ]
  },
  {
    id: 'find_rec_08_osgoode_fine',
    category: 'receipt',
    title: 'Osgoode Hall Contempt Receipt',
    district: 'Financial',
    locationHint: 'Caught on a curved iron cow gate outside Osgoode Hall',
    artifactHeader: 'COURT OF THE TWO TRUTHS / DOCKET VIII',
    artifactBody:
      'Fine levied for calling Atu VIII "Justice" inside the east gallery. Penalty: 1 dry cotton sock and 1 sincere bow to the ostrich feather. PAID IN FULL.',
    occultKey: 'Atu VIII Adjustment (Lamed, Libra, Saturn Exalted)',
    dillonBeats: [
      'Someone actually got fined one dry cotton sock inside Osgoode Hall for using the wrong Tarot title.',
      'Venus rules Libra and Saturn sits exalted there, which apparently translates to strict courtroom footwear penalties.',
      'Good thing I memorized Adjustment back in undergrad.'
    ]
  },
  {
    id: 'find_rec_09_thelema_patio',
    category: 'receipt',
    title: 'Six Tallboys & One Napkin',
    district: 'Yonge',
    locationHint: 'Stuck under a damp beer coaster near Yonge and Dundas',
    artifactHeader: 'YONGE CORNER PATIO / TABLE 93',
    artifactBody:
      '6 lukewarm lagers, 1 basket onion rings, 0 books read. Tip line reads: "Every man is a star, keep the coin." Waiter wrote below: "Still short two dollars, Darron."',
    occultKey: 'Liber AL I:3 (Every Man and Every Woman Is a Star)',
    dillonBeats: [
      'This receipt smells strongly of spilled lager and misplaced confidence.',
      'Only Darron and his five lookalike brothers would quote Liber AL I:3 on the tip line while leaving the waiter short two dollars.',
      'Next time I pass this patio, I am slipping the waiter two bucks out of sheer embarrassment.'
    ]
  },
  {
    id: 'find_rec_10_st_lawrence_wax',
    category: 'receipt',
    title: 'Beeswax Taper Order',
    district: 'St. Lawrence',
    locationHint: 'Resting beside a red brick market arch off Front Street',
    artifactHeader: 'FRONT STREET CHANDLERY / 01:05 AM',
    artifactBody:
      '12 dipped beeswax tapers, 1 brass snuffer, 0 scent of smoke. Delivery note: leave on top dry stone step of Star Cistern. Do not drip on water.',
    occultKey: 'Atu XVII The Star (Heh, Aquarius)',
    dillonBeats: [
      'A neat chandler’s slip headed straight for Keeper Heh’s sunken cistern.',
      'Twelve pure beeswax tapers and a stern reminder not to drip wax into the black mirror water.',
      'Even Toronno candle deliveries sound like minor ceremonial instructions after midnight.'
    ]
  },
  {
    id: 'find_rec_11_allan_fern',
    category: 'receipt',
    title: 'Conservatory Loam & Twine',
    district: 'Yonge',
    locationHint: 'Folded beside the wrought iron fence at Allan Gardens',
    artifactHeader: 'GERRARD SEED & TERRACOTTA / 02:27 AM',
    artifactBody:
      '2 sacks dark cedar loam, 1 copper misting can, 1 pair thick gloves for handling noisy mandrakes. Signed: Zain & Solve (both columns filled identically).',
    occultKey: 'Atu VI The Lovers (Zayin, Gemini)',
    dillonBeats: [
      'Zain and Solve signed both the buyer and witness lines in identical slanted pencil.',
      'Thick gloves for handling noisy mandrakes. Now I understand why that potted root hissed at my shin.',
      'Still, the cedar loam scent on this slip beats wet Spadina wool any hour.'
    ]
  },
  {
    id: 'find_rec_12_roncesvalles_rye',
    category: 'receipt',
    title: 'Pre Dawn Caraway Rye Ticket',
    district: 'Roncesvalles',
    locationHint: 'Tucked under a dry wooden milk box on Roncesvalles',
    artifactHeader: 'RONCESVALLES HEARTH BAKERY / 03:33 AM',
    artifactBody:
      '2 loaves dark caraway rye, 1 jar wildflower honey. Baker note in flour smudge: leave one loaf dry for the quiet tailor with wet boots.',
    occultKey: 'Nine of Disks (Gain, Venus in Virgo)',
    dillonBeats: [
      'A flour dusted bakery ticket stamped right at three thirty three in the morning.',
      'Wait. "Leave one loaf dry for the quiet tailor with wet boots." Somebody on Roncesvalles has been watching out for me.',
      'Suddenly walking six miles in harbour drizzle feels like an absolute bargain.'
    ]
  }
];

export const TORN_LIBER_777_PAGES: OccultFindingVariant[] = [
  {
    id: 'find_777_01_path11',
    category: 'liber_777_page',
    title: 'Torn Table: Path 11 (Aleph)',
    district: 'Queen\'s Park',
    locationHint: 'Pressed flat beneath a wet chestnut leaf on Queen’s Park Crescent',
    artifactHeader: 'LIBER 777 / ROW 11 / ALEPH (א = 1)',
    artifactBody:
      'Path 11 joins Kether (1) to Chokmah (2). Element: Air. Tarot: Atu 0 The Fool. Colour in Atziluth: Bright pale yellow. Margin scribble: zero equals two when your pocket holds empty space and calm breath.',
    occultKey: 'Path 11: Aleph, Air, Atu 0 The Fool (1-2)',
    dillonBeats: [
      'A genuine torn leaf from Liber 777, miraculously dry beneath a wide chestnut leaf.',
      'Row eleven, Aleph, Air, linking Kether to Chokmah. Whoever tore this out drew a tiny grinning gull beside Atu 0 The Fool.',
      'Bright pale yellow over wet dark grass. Almost looks like morning slipped out of the table early.'
    ]
  },
  {
    id: 'find_777_02_path12',
    category: 'liber_777_page',
    title: 'Torn Table: Path 12 (Beth)',
    district: 'Harbourfront',
    locationHint: 'Caught in an iron bench slat facing The Citadel needle',
    artifactHeader: 'LIBER 777 / ROW 12 / BETH (ב = 2)',
    artifactBody:
      'Path 12 joins Kether (1) to Binah (3). Planet: Mercury. Tarot: Atu I The Magus. Egyptian god: Tahuti. Pencil note: mind the baboon if you speak too fast.',
    occultKey: 'Path 12: Beth, Mercury, Atu I The Magus (1-3)',
    dillonBeats: [
      'Row twelve, Beth, Mercury, right within sight of The Citadel’s amber ring.',
      'Someone underlined "Tahuti" twice and added a warning about Cynocephalus right in the gutter margin.',
      'Mercury governs both clever speech and lost shoelaces. I have experienced both tonight.'
    ]
  },
  {
    id: 'find_777_03_path15',
    category: 'liber_777_page',
    title: 'Torn Table: Path 15 (Tzaddi)',
    district: 'Bloor',
    locationHint: 'Tucked into a sandstone crack near Davenport stairs',
    artifactHeader: 'LIBER 777 (REVISED PER AL I:57) / ROW 15 / TZADDI (צ = 90)',
    artifactBody:
      'Path 15 joins Chokmah (2) to Tiphareth (6). Sign: Aries. Tarot: Atu IV The Emperor. Note underlined in red ink: Tzaddi is not the Star. Swap cleanly with Path 28 Heh.',
    occultKey: 'Path 15: Tzaddi, Aries, Atu IV The Emperor (2-6)',
    dillonBeats: [
      'Somebody corrected an old pre-1904 edition of Liber 777 in crisp red fountain ink.',
      'Path fifteen, Tzaddi, Aries, Atu IV The Emperor. Archon Tzaddi would frame this scrap over his fireplace at Casa Loma.',
      'Amazing how one nine word line in Liber AL I:57 rewired an entire century of tables.'
    ]
  },
  {
    id: 'find_777_04_path19',
    category: 'liber_777_page',
    title: 'Torn Table: Path 19 (Teth)',
    district: 'Queen West',
    locationHint: 'Slipping out from under a burgundy velvet threshold on Queen West',
    artifactHeader: 'LIBER 777 / ROW 19 / TETH (ט = 9)',
    artifactBody:
      'Path 19 joins Chesed (4) to Geburah (5). Sign: Leo. Tarot: Atu XI Lust. Colour: Yellow greenish to deep purple. Margin note: courage is louder when it laughs.',
    occultKey: 'Path 19: Teth, Leo, Atu XI Lust (4-5)',
    dillonBeats: [
      'This torn column smells faintly of clove smoke and Queen West espresso.',
      'Row nineteen, Teth, Leo, Atu XI Lust, crossing horizontally between Chesed and Geburah. Never timid Strength.',
      'Madame Babalon probably drops these in the rain just to see who bends down to read.'
    ]
  },
  {
    id: 'find_777_05_path22',
    category: 'liber_777_page',
    title: 'Torn Table: Path 22 (Lamed)',
    district: 'Financial',
    locationHint: 'Held flat under a brass pebble near Osgoode Hall steps',
    artifactHeader: 'LIBER 777 / ROW 22 / LAMED (ל = 30)',
    artifactBody:
      'Path 22 joins Geburah (5) to Tiphareth (6). Sign: Libra (Venus rules, Saturn exalted). Tarot: Atu VIII Adjustment. Margin note: paired with Aleph (1), 30 + 1 = 31.',
    occultKey: 'Path 22: Lamed, Libra, Atu VIII Adjustment (5-6)',
    dillonBeats: [
      'Neatly torn along the column rule, weighted down by a smooth harbour pebble outside Osgoode Hall.',
      'Lamed, thirty, Venus ruling Libra with Saturn exalted. Plus Aleph makes thirty one, balancing the Fool cleanly.',
      'No sloppy hand wrote that margin math. That is genuine library discipline.'
    ]
  },
  {
    id: 'find_777_06_path23',
    category: 'liber_777_page',
    title: 'Torn Table: Path 23 (Mem)',
    district: 'Financial',
    locationHint: 'Pinned dry inside a Union Station limestone alcove',
    artifactHeader: 'LIBER 777 / ROW 23 / MEM (מ = 40)',
    artifactBody:
      'Path 23 joins Geburah (5) to Hod (8). Element: Water. Tarot: Atu XII The Hanged Man. Colour: Deep blue to sea green. Margin note: turn this slip upside down if your train is late.',
    occultKey: 'Path 23: Mem, Water, Atu XII The Hanged Man (5-8)',
    dillonBeats: [
      'Row twenty three, Mem, Water, tucked right where railway steam drifts past Union limestone.',
      'I actually turned the slip upside down like the margin suggested. Suddenly the Hebrew glyph looks like a quiet roof over dark water.',
      'Porter Mem would approve, though my neck prefers reading right side up.'
    ]
  },
  {
    id: 'find_777_07_path25',
    category: 'liber_777_page',
    title: 'Torn Table: Path 25 (Samekh)',
    district: 'Distillery',
    locationHint: 'Folded under a warm copper downspout in the Distillery yard',
    artifactHeader: 'LIBER 777 / ROW 25 / SAMEKH (ס = 60)',
    artifactBody:
      'Path 25 joins Tiphareth (6) to Yesod (9). Sign: Sagittarius. Tarot: Atu XIV Art. Meaning: Prop. Margin note: fire and water agree once the crucible stops rattling.',
    occultKey: 'Path 25: Samekh, Sagittarius, Atu XIV Art (6-9)',
    dillonBeats: [
      'A dry table strip tucked right beneath warm copper in the Distillery courtyard.',
      'Path twenty five, Samekh, Sagittarius, Atu XIV Art, rising straight up the middle pillar from Yesod into Tiphareth.',
      'Every time I walk down here I realize alchemy is mostly patience and decent brickwork.'
    ]
  },
  {
    id: 'find_777_08_path27',
    category: 'liber_777_page',
    title: 'Torn Table: Path 27 (Peh)',
    district: 'Bay',
    locationHint: 'Caught against a dark steel grate on Bay Street',
    artifactHeader: 'LIBER 777 / ROW 27 / PEH (פ = 80)',
    artifactBody:
      'Path 27 joins Netzach (7) to Hod (8). Planet: Mars. Tarot: Atu XVI The Tower. Emblem: The Eye of Shiva blazing open. Margin note: rent stays high until the roof lifts.',
    occultKey: 'Path 27: Peh, Mars, Atu XVI The Tower (7-8)',
    dillonBeats: [
      'Row twenty seven, Peh, Mars, Atu XVI The Tower, pressed flat against a Bay Street wind grate.',
      'Eye of Shiva blazing clear over Netzach and Hod, clearing out stiff stone rooms so fresh air enters.',
      'I wonder which exhausted Bay Street clerk tore this page out and left it on purpose.'
    ]
  },
  {
    id: 'find_777_09_path28',
    category: 'liber_777_page',
    title: 'Torn Table: Path 28 (Heh)',
    district: 'St. Lawrence',
    locationHint: 'Resting on the dry stone balustrade above the Star Cistern',
    artifactHeader: 'LIBER 777 (REVISED PER AL I:57) / ROW 28 / HEH (ה = 5)',
    artifactBody:
      'Path 28 joins Netzach (7) to Yesod (9). Sign: Aquarius. Tarot: Atu XVII The Star. Meaning: Window. Margin note: open the window toward Lake Aleister.',
    occultKey: 'Path 28: Heh, Aquarius, Atu XVII The Star (7-9)',
    dillonBeats: [
      'The matching twin to that red-inked Emperor page up on Davenport Ridge.',
      'Row twenty eight, Heh, Aquarius, Atu XVII The Star, meaning Window. One open sill over black water.',
      'Feels oddly comforting to hold both halves of Liber AL I:57 in my coat pocket.'
    ]
  },
  {
    id: 'find_777_10_path29',
    category: 'liber_777_page',
    title: 'Torn Table: Path 29 (Qoph)',
    district: 'Don Valley',
    locationHint: 'Wedged dry under a bridge rivet above the Lower Don canal',
    artifactHeader: 'LIBER 777 / ROW 29 / QOPH (ק = 100)',
    artifactBody:
      'Path 29 joins Netzach (7) to Malkuth (10). Sign: Pisces. Tarot: Atu XVIII The Moon. Godform: Khephra the midnight scarab. Margin note: watch the culvert left of the pier.',
    occultKey: 'Path 29: Qoph, Pisces, Atu XVIII The Moon (7-10)',
    dillonBeats: [
      'Row twenty nine, Qoph, Pisces, Atu XVIII The Moon, linking Netzach straight down into Malkuth mud.',
      'Look at the practical warning pencilled below Khephra: watch the culvert left of the pier.',
      'Mysticism that keeps your boots dry is the only mysticism worth carrying after midnight.'
    ]
  },
  {
    id: 'find_777_11_path31',
    category: 'liber_777_page',
    title: 'Torn Table: Path 31 (Shin)',
    district: 'Riverdale',
    locationHint: 'Folded inside a tin rail post overlooking Riverdale Park',
    artifactHeader: 'LIBER 777 / ROW 31 / SHIN (ש = 300)',
    artifactBody:
      'Path 31 joins Hod (8) to Malkuth (10). Element: Fire and Spirit. Tarot: Atu XX The Aeon. Colour: Glowing orange scarlet. Margin note: morning arrives west over the ravine.',
    occultKey: 'Path 31: Shin, Fire/Spirit, Atu XX The Aeon (8-10)',
    dillonBeats: [
      'Row thirty one, Shin, Fire and Spirit, Atu XX The Aeon.',
      'Whoever hid this in the Riverdale fence post watched the exact same amber horizon over downtown that I am staring at now.',
      'Glowing orange scarlet across the dark park. Feels less like judgment and more like a clean sunrise.'
    ]
  },
  {
    id: 'find_777_12_path32',
    category: 'liber_777_page',
    title: 'Torn Table: Path 32 (Tau)',
    district: 'Spadina',
    locationHint: 'Slipped beneath the third floor Spadina cutting table leg',
    artifactHeader: 'LIBER 777 / ROW 32 / TAU (ת = 400)',
    artifactBody:
      'Path 32 joins Yesod (9) to Malkuth (10). Planet: Saturn / Earth. Tarot: Atu XXI The Universe. Margin note in Ewk’s hand: start at the wet boots, Dillon, the rest opens from there.',
    occultKey: 'Path 32: Tau, Saturn/Earth, Atu XXI The Universe (9-10)',
    dillonBeats: [
      'Row thirty two, Tau, Saturn, Atu XXI The Universe, folded thick to level a wobbly Spadina cutting table.',
      'Wait. Look at the tiny pencil line in the corner: "Start at the wet boots, Dillon, the rest opens from there."',
      'I folded it flat and placed it gently inside my breast pocket. Even Malkuth feels less heavy now.'
    ]
  }
];

export const TTC_TRANSFER_SLIPS: OccultFindingVariant[] = [
  {
    id: 'find_ttc_01_501_queen',
    category: 'ttc_transfer',
    title: '501 Queen Short Turn Transfer',
    district: 'Queen West',
    locationHint: 'Stuck dry inside a Queen and Bathurst shelter timetable frame',
    artifactHeader: '501 QUEEN EASTBOUND / ISSUED 03:33 AM / SHORT TURN AT BATHURST',
    artifactBody:
      'Three neat star punches line the margin instead of date holes. Back stamped in purple ink: VALID FOR ONE QUIET DETOUR PAST BOOKSHOP WINDOWS.',
    occultKey: '333 (Choronzon / Book of Lies) & Queen West Transit',
    dillonBeats: [
      'A classic 501 Queen short turn transfer, stamped right at three thirty three in the morning.',
      'Look closely at the punch holes. Three crisp little five pointed stars, plus a purple stamp approving bookshop detours.',
      'Whoever runs the night depot clearly reads Crowley between coffee breaks.'
    ]
  },
  {
    id: 'find_ttc_02_510_spadina',
    category: 'ttc_transfer',
    title: '510 Spadina Mist Pass',
    district: 'Spadina',
    locationHint: 'Pinned beneath a red newspaper box corner at Spadina and Dundas',
    artifactHeader: '510 SPADINA SOUTHBOUND / ISSUED 00:93 AM (SIC)',
    artifactBody:
      'Destination line reads: LAKE ALEISTER PIER OR GARMENT LOFT. Handwritten in neat pencil across the route map: DO NOT GET OFF AT ROW TWO.',
    occultKey: '93 & Spadina Southbound Release',
    dillonBeats: [
      'Zero ninety three AM. Somebody hacked the mechanical brass punch clock on the 510 car.',
      'And right across Spadina Avenue in firm pencil: "Do not get off at Row Two."',
      'Honestly, that is the best transit advice I have received all winter.'
    ]
  },
  {
    id: 'find_ttc_03_504_king',
    category: 'ttc_transfer',
    title: '504 Astral Chariot Transfer',
    district: 'King',
    locationHint: 'Resting on a dry iron rail at King and Yonge',
    artifactHeader: '504 KING EXPRESS / DRIVER: C. CHETH / CAR 0777',
    artifactBody:
      'Transfer valid across Viaduct mist. Note printed along tear bar: FOUR SPHINXES IN HARNESS. PLEASE KEEP UMBRELLAS CLEAR OF THE SANGRAAL.',
    occultKey: 'Atu VII The Chariot (Cheth, Cancer)',
    dillonBeats: [
      'Car zero seven seven seven, signed cleanly by Conductor Cheth.',
      'Even an astral streetcar pulled by kerubic sphinxes still has to remind riders not to drip umbrella water on the seats.',
      'Toronno etiquette truly outlives every Aeon.'
    ]
  },
  {
    id: 'find_ttc_04_505_dundas',
    category: 'ttc_transfer',
    title: '505 Dundas Raccoon Delay Slip',
    district: 'Yonge',
    locationHint: 'Tucked into a damp telephone booth coin return at Yonge and Dundas',
    artifactHeader: '505 DUNDAS WESTBOUND / ISSUED 01:44 AM',
    artifactBody:
      'Handwritten delay code on reverse: PAUSED FOUR MINUTES AT PARLIAMENT FOR POLITE RACCOON CARRYING RYE BREAD. TRANSFER EXTENDED UNTIL DAWN.',
    occultKey: 'Liber AL I:44 (Pure Will Unassuaged of Purpose)',
    dillonBeats: [
      'A genuine midnight delay slip extending fare all the way until sunrise because of a raccoon with a loaf of rye.',
      'One forty four AM, unhurried and completely delivered from the lust of rushing.',
      'You could never explain this city to someone who lives somewhere dry.'
    ]
  },
  {
    id: 'find_ttc_05_506_carlton',
    category: 'ttc_transfer',
    title: '506 Carlton Glasshouse Transfer',
    district: 'Cabbagetown',
    locationHint: 'Dry beneath a stone pillar outside Allan Gardens',
    artifactHeader: '506 CARLTON EASTBOUND / ISSUED 02:06 AM',
    artifactBody:
      'Punched twice in exact symmetry along the left and right edges. Back reads: DIVIDED FOR LOVE’S SAKE. STAY WARM BY THE PALM FERNS.',
    occultKey: 'Atu VI The Lovers (Zayin, Gemini) & Liber AL I:29',
    dillonBeats: [
      'Two symmetrical punch holes right opposite each other like twin halves of the 506 line.',
      'Look at the fine print: "Divided for love’s sake. Stay warm by the palm ferns."',
      'Zain and Solve clearly ride the Carlton streetcar whenever the conservatory stove runs low.'
    ]
  },
  {
    id: 'find_ttc_06_511_bathurst',
    category: 'ttc_transfer',
    title: '511 Bathurst Zero Equals Two Slip',
    district: 'Queen West',
    locationHint: 'Folded under a viaduct bolt at Bathurst and Front',
    artifactHeader: '511 BATHURST SOUTHBOUND / ISSUED 00:02 AM',
    artifactBody:
      'Two identical paper transfers stuck together cleanly at the perforated edge. Pencil note: WAITED FOR ZERO CARS, TWO ARRIVED AT ONCE. Q.E.D.',
    occultKey: '0 = 2 (Formula of Atu 0 The Fool)',
    dillonBeats: [
      'Two transfers still fused at the perforated teeth, dated two minutes past midnight.',
      'Waiting for zero streetcars on Bathurst until two show up bumper to bumper really is Toronno’s working proof of zero equals two.',
      'I am keeping both halves together so I do not break the theorem.'
    ]
  },
  {
    id: 'find_ttc_07_union_sub',
    category: 'ttc_transfer',
    title: 'Union Crypt Inverted Platform Pass',
    district: 'Financial',
    locationHint: 'Caught behind a bronze radiator grate in Union concourse',
    artifactHeader: 'UNION STATION CRYPT / TRACK 12 / VALID UPSIDE DOWN ONLY',
    artifactBody:
      'Printed completely inverted from top to bottom. Fine print at bottom reads: ALL TRAINS TO YESTERDAY CANCELLED. ENJOY THE CEILING REFLECTION.',
    occultKey: 'Atu XII The Hanged Man (Mem, Water)',
    dillonBeats: [
      'Every single line on this ticket is printed upside down, right down to the tiny serial number.',
      '"All trains to yesterday cancelled." That sounds less like a service disruption and more like genuine mercy.',
      'Porter Mem really commits to his typography.'
    ]
  },
  {
    id: 'find_ttc_08_bloor_line2',
    category: 'ttc_transfer',
    title: 'Line 2 Museum Platform Transfer',
    district: 'Bloor',
    locationHint: 'Resting dry on a Bloor subway stairwell brass rail',
    artifactHeader: 'LINE 2 BLOOR / MUSEUM STATION / ISSUED 02:22 AM',
    artifactBody:
      'Punched with a neat crescent moon. Back carries one pencilled museum reminder: EXHIBIT 666 HUMS SOFTEST AFTER TWO. DO NOT SMUDGE GLASS.',
    occultKey: 'Atu II The Priestess (Gimel, Moon) & Stele 666',
    dillonBeats: [
      'Issued at two twenty two from Museum Station with a crisp crescent punch.',
      '"Do not smudge glass." Curator Brenda’s archival discipline apparently extends right down onto the subway platform.',
      'I wiped my thumbs on my coat out of pure reflex.'
    ]
  },
  {
    id: 'find_ttc_09_harbour_509',
    category: 'ttc_transfer',
    title: '509 Harbourfront Fog Pass',
    district: 'Harbourfront',
    locationHint: 'Weighted by a black pebble beside Queens Quay pier',
    artifactHeader: '509 HARBOURFRONT / LAKE ALEISTER LOOP / ISSUED 01:17 AM',
    artifactBody:
      'Ink slightly blurred by clean harbour mist. Reverse stamped: LISTEN FOR THE SUBMERGED FERRY BELL. EXACT FARE IN CALM BREATHING.',
    occultKey: 'Atu XVII The Star (Heh, Aquarius) & Lake Aleister',
    dillonBeats: [
      'A 509 Harbourfront slip smelling cleanly of cold wet timber and Lake Aleister mist.',
      'Exact fare in calm breathing. Finally a transit fare I can afford without selling another poultry token.',
      'The pier looks twice as peaceful with this in my hand.'
    ]
  },
  {
    id: 'find_ttc_10_ewk_504_old',
    category: 'ttc_transfer',
    title: 'Faded November Transfer',
    district: 'Annex',
    locationHint: 'Tucked inside a porch library copy of Knee-Ache on Brunswick',
    artifactHeader: '504 KING WESTBOUND / NOV 19 / ISSUED 23:41 PM',
    artifactBody:
      'Yellowed paper crease where it served as a bookmark for years. Along the blank tear edge sits a tiny drawn teacup and three light letters: EWK.',
    occultKey: 'Ewk Bookmark Trace & Amor Fati',
    dillonBeats: [
      'A faded westbound transfer from an older November, soft at the fold like cloth.',
      'Right along the bottom strip sits that tiny drawn teacup with Ewk written lightly beside the handle.',
      'Funny how a two cent transit slip can outlast a whole winter and still warm your fingers.'
    ]
  },
  {
    id: 'find_ttc_11_st_clair_512',
    category: 'ttc_transfer',
    title: '512 Ridge Escarpment Slip',
    district: 'Bloor',
    locationHint: 'Caught in iron ivy near Davenport and Spadina',
    artifactHeader: '512 ST CLAIR / ESCARPMENT RIDGE / ISSUED 00:15 AM',
    artifactBody:
      'Punched squarely in the top corner like a ram’s horn mark. Note in bold ink: TZADDI RIDES THE HIGH RIDGE. STRAIGHTEN YOUR SPINE WHILE STANDING.',
    occultKey: 'Path 15: Tzaddi, Atu IV The Emperor (Aries)',
    dillonBeats: [
      'Issued right at fifteen past midnight along the escarpment ridge below Casa Loma.',
      'Even the streetcar transfer up here lectures commuters about posture and Aries discipline.',
      'I straightened my shoulders immediately. Archon Tzaddi’s reach is absurd.'
    ]
  },
  {
    id: 'find_ttc_12_night_301',
    category: 'ttc_transfer',
    title: '301 Blue Night Owl Slip',
    district: 'Roncesvalles',
    locationHint: 'Tucked under a shelter bench bolt at Queen and Roncesvalles',
    artifactHeader: '301 QUEEN BLUE NIGHT / ISSUED 04:00 AM',
    artifactBody:
      'Clean blue paper with zero punches and one calm handwritten line: IF YOU MADE IT THIS FAR WEST WITHOUT HURRYING, THE MORNING IS ALREADY YOURS.',
    occultKey: 'Atu XXI The Universe & Pre Dawn Calm',
    dillonBeats: [
      'A crisp 301 Blue Night slip from four in the morning, completely dry under the bench.',
      'No riddles, no Hebrew footnotes. Just a quiet line saying morning belongs to anyone who stopped hurrying.',
      'I am keeping this one right beside my future bookstore floor plan.'
    ]
  }
];

export const HYPNOSIS_HANDBILLS: OccultFindingVariant[] = [
  {
    id: 'find_hyp_01_crowley_parlor',
    category: 'hypnosis_handbill',
    title: 'Evening of Parlor Fascination (1918)',
    district: 'Queen West',
    locationHint: 'Peeling beneath three newer concert posters on a Queen West pole',
    artifactHeader: 'PUBLIC DEMONSTRATION OF PARLOR HYPNOTISM / MR. A. CROWLEY',
    artifactBody:
      'Observe rigid catalepsy of the raised arm and silent fascination without bells or mirrors. Skeptics invited to sit in Row One and test whether their own gaze blinks first.',
    occultKey: 'Crowley Parlor Hypnosis & Fixed Attention',
    dillonBeats: [
      'An old cream handbill advertising Aleister Crowley’s parlor hypnosis demonstrations, stubbornly surviving under layers of gig posters.',
      'Every time I see one of these, the doubt creeps back: did he really hypnotize Toronno into this endless red night, or did we all just blink at the wrong moment?',
      'Wait. My own arm bends completely fine when I lift it. Good sign.'
    ]
  },
  {
    id: 'find_hyp_02_mesmer_baquet',
    category: 'hypnosis_handbill',
    title: 'Twenty Seven Propositions Broadsheet',
    district: 'Harbourfront',
    locationHint: 'Folded neatly beneath a brass lantern ring near Pier Four',
    artifactHeader: 'DR. FRANZ ANTON MESMER / HARBOURFRONT BAQUET HOURS',
    artifactBody:
      'Iron rods polished nightly. Universal Magnetic Fluid running brisk off Lake Aleister. Bring dry cuffs, calm breath, and zero municipal committee inspectors.',
    occultKey: 'Mesmer-Eyes 1779 Propositions (Universal Fluid)',
    dillonBeats: [
      'A broadsheet printed on heavy rag stock announcing Dr. Mesmer-Eyes’s midnight harbour hours.',
      'Half of me calls it theatrical eighteenth century showmanship, and the other half remembers how my sore ankles genuinely warmed up beside his oak tub.',
      'Maybe honest rest does not care whether you call it magnetic fluid or a good chair.'
    ]
  },
  {
    id: 'find_hyp_03_puysegur_elm',
    category: 'hypnosis_handbill',
    title: 'Buzancy Elm Notice',
    district: 'Queen West',
    locationHint: 'Pinned gently with cedar twine to a Trinity Bellwoods birch',
    artifactHeader: 'AFTER THE MANNER OF THE MARQUIS DE PUYSEGUR (1784)',
    artifactBody:
      'No convulsions. No velvet curtains. Simply lean against quiet white bark and remember two plain words: Believe and Want.',
    occultKey: 'Puysé-Gourd Lucid Somnambulism',
    dillonBeats: [
      'Tied respectfully to a white birch with plain twine instead of a rusty nail.',
      'Puysé-Gourd threw out Mesmer-Eyes’s loud theatrics and noticed people heal faster in quiet shade. Sister Daleth clearly agrees.',
      'Believe and Want. Simple enough to fit on a bookshop sign.'
    ]
  },
  {
    id: 'find_hyp_04_du_potet_charcoal',
    category: 'hypnosis_handbill',
    title: 'Baron du Pot-Kettle’s Charcoal Circle',
    district: 'Yonge',
    locationHint: 'Tucked inside a pawn shop window latch along Yonge Street',
    artifactHeader: 'THE MAGIC MIRROR OF BARON DU POTET',
    artifactBody:
      'Sift fine wood charcoal inside a chalk circle on dark parquet. Stare without strain until your own unasked question steps back out of the soot.',
    occultKey: 'Du Potet Magic Mirror & Astral Light',
    dillonBeats: [
      'A stiff engraving of Baron du Pot-Kettle’s charcoal circle, still smelling faintly of dry paper and wood ash.',
      'Éliphas Lévi warned that people who stare too hungrily into Astral Light lose their footing between mania and gloom.',
      'Good reminder to look at real wet brick every five minutes.'
    ]
  },
  {
    id: 'find_hyp_05_wirth_silentio',
    category: 'hypnosis_handbill',
    title: 'Oswald Wirth Therapeutic Pamphlet',
    district: 'Bloor',
    locationHint: 'Pressed dry inside an outdoor book crate near St. George',
    artifactHeader: 'IN SILENTIO / THERAPEUTIC MAGNETISM & THE EMBLEMS',
    artifactBody:
      'Before laying hands near a weary friend, quiet your own pulse first. An emblem heals attention only when the commentator stops shouting over it.',
    occultKey: 'Oswald Wirth (In Silentio & Therapeutic Magnetism)',
    dillonBeats: [
      'A slim stitched pamphlet summarizing Oswald Wirth’s quiet magnetizer training.',
      'That feels miles away from stage hypnotists snapping fingers at bored audiences. No dominance, just steadying your own breath first.',
      'I am definitely stocking this beside my tea counter someday.'
    ]
  },
  {
    id: 'find_hyp_06_skeptic_society',
    category: 'hypnosis_handbill',
    title: 'Toronno Anti-Hypnotism Flyer',
    district: 'Spadina',
    locationHint: 'Stapled crookedly beside a Spadina coffee shop drainpipe',
    artifactHeader: 'ARE YOU HYPNOTIZED OR JUST EXHAUSTED? A PLAIN CHECKLIST',
    artifactBody:
      '1. Did you skip supper again? 2. Have you worked twelve hours under humming tubes? 3. Are your socks damp? If yes to all three, eat soup before blaming occult magnetism.',
    occultKey: 'Common Sense vs Hypnotic Paranoia',
    dillonBeats: [
      'Somebody printed a dry three point checklist right across from the garment loft.',
      'Skipped supper, humming tubes, damp socks. Three out of three. Ouch.',
      'Honestly, Coalbucket could have printed five hundred of these himself.'
    ]
  },
  {
    id: 'find_hyp_07_neon_trance',
    category: 'hypnosis_handbill',
    title: 'Yonge Street Billboard Warning',
    district: 'Yonge',
    locationHint: 'Folded under a metal newspaper box lip near Gerrard',
    artifactHeader: 'NOTICE TO LATE COMMUTERS / ELECTRONIC FASCINATION',
    artifactBody:
      'Blinking neon towers use the exact visual fixation tricks of nineteenth century parlor hypnotists, except they sell mortgages instead of calm sleep. Look down at a cat instead.',
    occultKey: 'Modern Semiotic Hypnosis & Ayin',
    dillonBeats: [
      'A crisp handbill comparing giant Yonge Street billboards to Victorian parlor fascination.',
      'Look down at a cat instead. That might be the wisest urban guideline published in Ontario.',
      'Even Barnaby would applaud the nerve of whoever printed this.'
    ]
  },
  {
    id: 'find_hyp_08_spadina_loom_trance',
    category: 'hypnosis_handbill',
    title: 'Garment Loft Treadle Rhythm Notice',
    district: 'Spadina',
    locationHint: 'Slipped behind a Spadina radiator pipe on the ground stairwell',
    artifactHeader: 'ATTENTION ROW TWO APPRENTICES / MONOTONOUS RHYTHM',
    artifactBody:
      'Twelve hours listening to cast iron treadles induces mild waking somnambulism. Break the spell by eating an apple outside and remembering you do not actually owe Malachi your evening.',
    occultKey: 'Sweatshop Trance & Waking Will',
    dillonBeats: [
      'Hold on. Someone slipped this anonymous leaflet right inside our own Spadina stairwell.',
      'Reading "you do not actually owe Malachi your evening" makes my shoulders unlock with an audible pop.',
      'Maybe the whole Spadina sweatshop really is half daydream, half bad habit.'
    ]
  },
  {
    id: 'find_hyp_09_mirror_stage',
    category: 'hypnosis_handbill',
    title: 'Lecture Flyer: Mirrors & Mesmer-Eyes',
    district: 'Annex',
    locationHint: 'Pinned to a cedar bulletin board along Bloor near Brunswick',
    artifactHeader: 'FRIDAY NIGHT COLLOQUIUM / CHARCOAL MIRRORS TO SEMIOTICS',
    artifactBody:
      'Tracing the quiet line from Mesmer-Eyes’s Prop. 15 mirrors to Baron du Pot-Kettle, Crowley’s parlor experiments, and Yuri Lotman’s semiosphere. Tea served. Zero jargon tolerated after 11 PM.',
    occultKey: 'Mesmer-Eyes Prop. 15 & Lotman Semiosphere',
    dillonBeats: [
      'A yellowed Annex lecture flyer connecting Mesmer-Eyes’s fifteenth proposition straight to Lotman’s semiosphere.',
      'Zero jargon tolerated after eleven. I would have gotten kicked out in the first twenty minutes, and still enjoyed the tea.',
      'Wait. Look at the tiny green checkmark next to "Tea served." Ewk definitely went to this talk.'
    ]
  },
  {
    id: 'find_hyp_10_clock_pendulum',
    category: 'hypnosis_handbill',
    title: 'Brass Watch Repair & Trance Caution',
    district: 'King',
    locationHint: 'Tucked under a brass mail slot on King Street East',
    artifactHeader: 'KING STREET HOROLOGY / POCKET WATCH ADVISORY',
    artifactBody:
      'Please stop swinging heirloom pocket watches in front of tired clerks to test whether Aleister Crowley left a suggestion in the spring. It wears out the chain link.',
    occultKey: 'Hypnotic Doubt & Mechanical Craft',
    dillonBeats: [
      'Apparently enough Toronno insomniacs tried swinging watches in shops that the watchmaker printed a polite flyer.',
      'It wears out the chain link. Pure practical Malkuth wisdom.',
      'I will keep my hands in my pockets next time I pass a jeweller.'
    ]
  },
  {
    id: 'find_hyp_11_lake_hypnosis',
    category: 'hypnosis_handbill',
    title: 'Harbour Tide Cadence Card',
    district: 'Harbourfront',
    locationHint: 'Dry inside a pier bollard cap overlooking Lake Aleister',
    artifactHeader: 'LAKE ALEISTER NOCTURNAL LISTENING SOCIETY',
    artifactBody:
      'Not hypnosis. Simply stand still for three minutes while black water strikes timber at twelve beats a minute. Your racing thoughts will drop into the basin without being pushed.',
    occultKey: 'Lake Aleister Calm & Mem',
    dillonBeats: [
      'Twelve slow water beats a minute against timber pilings.',
      'You do not need a mesmerist in violet silk when a whole dark lake sits four blocks south doing the work for free.',
      'I listened for ten quiet seconds and felt my jaw unclench completely.'
    ]
  },
  {
    id: 'find_hyp_12_waking_snap',
    category: 'hypnosis_handbill',
    title: 'The Plain Awakening Card',
    district: 'Queen\'s Park',
    locationHint: 'Resting flat beside a dry park bench facing the Tree oval',
    artifactHeader: 'HOW TO TELL WHEN THE TRANCE ENDS',
    artifactBody:
      'When the rain feels plain cold on your wrist, when a warm bowl of broth sounds better than a mystery, and when you laugh at your own grim diary, congratulations. You are awake.',
    occultKey: 'Atu 0 The Fool & Ordinary Awakening',
    dillonBeats: [
      'A plain index card with three lines of neat dark type and zero occult flourishes.',
      'Cold rain on the wrist, warm broth, laughing at my own grim diary. Honestly, that checks out better than any grimoire test.',
      'I slipped the card beside my bookstore notes and kept walking with dry eyes.'
    ]
  }
];

export const ALL_OCCULT_FINDINGS: OccultFindingVariant[] = [
  ...CRYPTIC_RECEIPTS,
  ...TORN_LIBER_777_PAGES,
  ...TTC_TRANSFER_SLIPS,
  ...HYPNOSIS_HANDBILLS
];

export const OCCULT_FINDINGS_BY_ID: Record<string, OccultFindingVariant> = Object.fromEntries(
  ALL_OCCULT_FINDINGS.map((finding) => [finding.id, finding])
);

export function getOccultFindingById(id: string): OccultFindingVariant | undefined {
  return OCCULT_FINDINGS_BY_ID[id];
}

export function getOccultFindingsByCategory(category: OccultFindingCategory): OccultFindingVariant[] {
  return ALL_OCCULT_FINDINGS.filter((finding) => finding.category === category);
}

export function getOccultFindingsByDistrict(district: string): OccultFindingVariant[] {
  const needle = district.trim().toLowerCase();
  return ALL_OCCULT_FINDINGS.filter((finding) => finding.district.toLowerCase() === needle);
}
