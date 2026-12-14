import type { OrganicProduceItem } from './shopsAndEvents';

export interface StreetCornerVignette {
  id: string;
  district: string;
  title: string;
  vignette: string;
  inscription: string;
}

export const STREET_CORNER_VIGNETTES: StreetCornerVignette[] = [
  // =========================================================================
  // SPADINA (5)
  // =========================================================================
  {
    id: 'vig_spadina_bobbin_light',
    district: 'Spadina',
    title: 'Third-Floor Bobbin Light',
    vignette:
      'High above the ankle-deep crimson puddle at Spadina and Baldwin, sewing machines hum through frosted glass while Dillon’s coworkers race another twelve-hour quota of velvet wizard overgarments. Down by the iron doorstep, a hurried mouse inspects a dropped obsidian button, then darts back into the brick like a scholar late for tea. Dillon exhales a pale plume of breath and silently sends every weary seamstress a little therapeutic magnetism *In Silentio*.',
    inscription:
      'IN SILENTIO — Oswald Wirth’s quiet lamp burns steadier than Foreman Malachi’s stopwatch.'
  },
  {
    id: 'vig_spadina_510_semiosphere',
    district: 'Spadina',
    title: 'The 510 Streetcar Semiosphere',
    vignette:
      'A southbound 510 tram hisses past, throwing blue-green arcs off the overhead wire that briefly turn the red liquid around Dillon’s boots into hammered copper. Inside Yuri Lotman’s semiosphere, even the screech of steel flanges and the smell of wet wool get translated at the border into city language. Dillon smiles at his soaked cuffs—funny how a lonely street can feel like a sentence that almost understands you.',
    inscription:
      'SEMIOSPHERE BOUNDARY — Every unassimilated clang outside the skin becomes a living sign the moment it crosses.'
  },
  {
    id: 'vig_spadina_unfeathered_crate',
    district: 'Spadina',
    title: 'Unfeathered Poultry on a Milk Crate',
    vignette:
      'Two spotless, unfeathered drumsticks rest side by side atop an upturned plastic milk crate beneath a shuttered awning, gleaming gently like ivory chess pieces. A striped alley cat hops up, sniffs them with sovereign poise, and declines to touch legal tender in front of a tired tailor. Nearby, a soggy flyer promises "THE BEST TRUMPS, TREMENDOUS ATUS"—which Dillon suspects was printed by six brothers in damp hoodies.',
    inscription:
      'SIGNUM NON EST RES — Even a Renaissance trionfo begins as ink before someone tries to brag about the deal.'
  },
  {
    id: 'vig_spadina_ewk_chalk',
    district: 'Spadina',
    title: 'Ewk’s Chalk Arrow on Red Brick',
    vignette:
      'Low on the corner brickwork near Nassau, three washed-out chalk letters—"EWK"—point toward a narrow staircase that now leads only to padlocked storage. For half a heartbeat Dillon remembers laughing under a shared umbrella while steam rose from a dim-sum vent, though the face beneath the hood blurs instantly into warm static. Gently melancholic, he pats the damp brick anyway, grateful the city still keeps small margins for vanished friends.',
    inscription:
      'THE LIFE OF SIGNS — Names outlive our clear pictures of the people who once borrowed our pens.'
  },
  {
    id: 'vig_spadina_boulema_thelema',
    district: 'Spadina',
    title: 'Boulema at the Garment Loft Door',
    vignette:
      'On a torn receipt in his pocket sits Dillon’s sensible *boulema*: save forty dollars, mend two pairs of socks, sleep before sunrise. Yet the moment he steps out of the Spadina sweatshop, an unmistakable *thelema* pulls him east toward a candlelit bookshop window instead. Even *Magick Without Tears* admits that true Will rarely checks a tidy spreadsheet before calling your name.',
    inscription:
      'BOULEMA IS THE TIMETABLE — THELEMA IS THE CURRENT THAT SENDS YOU DOWN THE SIDE STREET ANYWAY.'
  },

  // =========================================================================
  // QUEEN WEST (5)
  // =========================================================================
  {
    id: 'vig_queen_bookshop_glow',
    district: 'Queen West',
    title: 'Amber Pane on Queen West',
    vignette:
      'Behind leaded glass, a narrow Queen West bookshop cradles *The Book of Thoth* beside a brass candlestick and three saucers for stray marmalade cats. Dillon leans close without smudging the window, picturing the modest shop he might someday keep—tea on a hotplate, chairs with lumbar cushions for his Spadina friends, and nobody yelling about velvet lapels. The red puddle around his heels reflects the warm yellow rectangle like a small promise.',
    inscription:
      'GREAT BOOK OF NATURE — A warm window at 3:33 AM is already half a sanctuary.'
  },
  {
    id: 'vig_queen_501_nonobstruction',
    district: 'Queen West',
    title: 'The 501 Short-Turn at Bathurst',
    vignette:
      'The 501 streetcar brakes in a sigh of compressed air, announcing a sudden short-turn while crimson mist curls peacefully over the tracks. Watching headlight, puddle, tired tailor, and sleepy rider occupy the same wet intersection without jostling each other’s reality, Dillon thinks of Dōgen and Huayan *non-obstruction between phenomena*. Nothing here has to cancel anything else out in order to belong.',
    inscription:
      'SHISHI WU’AI — Rail, raindrop, crimson reflection, and unfeathered wing interpenetrate without collision.'
  },
  {
    id: 'vig_queen_crowley_hypnosis',
    district: 'Queen West',
    title: 'Parlor Hypnosis Handbill',
    vignette:
      'Pinned beneath a rusty staple on a cedar utility pole, a damp handbill advertises "EVENING OF FASCINATION: PUBLIC HYPNOTISM & MESMERIC RAPPORT AFTER THE MANNER OF MR. CROWLEY." Dillon chuckles, imagining bewildered Toronno skeptics watching their own raised forearms stiffen like obsidian while a solemn magician calmly pours tea. Sometimes concentrated attention looks indistinguishable from theatrical mischief.',
    inscription:
      'MAGNETIC RAPPORT — Crowley’s drawing-room catalepsy proved how quickly a focused gaze outranks polite doubt.'
  },
  {
    id: 'vig_queen_gematria_laundromat',
    district: 'Queen West',
    title: 'Condensation Gematria on Laundromat Glass',
    vignette:
      'Through the fogged pane of an all-night laundromat, a spinning dryer tumbles three black wizard cloaks while someone has traced "93 = AGAPE = THELEMA" and "418 = ABRAHADABRA" in the condensation. Dillon smiles, remembering that creative Gematria is meant to crack stiff habits open like walnuts—not lock you inside a new superstition. Even a dryer cycle can be an exercise in breaking stale mental grooves.',
    inscription:
      'CREATIVE GEMATRIA — Numbers are playful crowbars for prying open tired habits, never padlocks.'
  },
  {
    id: 'vig_queen_wu_and_agape',
    district: 'Queen West',
    title: 'Wu & Agape Under the Bicycle Awning',
    vignette:
      'Tucked dry beneath a chained bicycle’s leather saddle sits a dog-eared Linji pamphlet right beside a scarlet wax seal stamped with a seven-pointed star. Chan *Wu* drops every concept into clear open air; Thelemic *Agape* loves every particular spark without clinging. Dillon straightens the saddle cover kindly so the mist won’t ruin the pages.',
    inscription:
      'WU & AGAPE — Empty your fists with one breath; embrace the whole noisy street with the next.'
  },

  // =========================================================================
  // KING (4)
  // =========================================================================
  {
    id: 'vig_king_504_chariot',
    district: 'King',
    title: 'The 504 Chariot Through Crimson Fog',
    vignette:
      'Rolling east along King, the 504 streetcar glides like Atu VII The Chariot—not whipping sphinxes forward, merely holding bright stillness inside moving steel. At the crosswalk, a solitary unfeathered chicken pauses politely until the signal turns white, then trots across toward a warm bakery grate. Dillon tips his hood in mutual respect.',
    inscription:
      'ATU VII THE CHARIOT — True containment steers without shouting at the horses.'
  },
  {
    id: 'vig_king_trionfi_marquee',
    district: 'King',
    title: 'Gilded Marquee & Renaissance Trionfi',
    vignette:
      'Beneath chipped gold bulbs on a heritage theatre marquee, an eccentric poster reads: "NOBODY HAS BIGGER TRIONFI THAN KING STREET—MAKE TRUMPS GREAT AGAIN!" Dillon bursts out laughing in the empty block, remembering how *trionfi* began as Renaissance allegorical processions before cardsharpers and loudmouths borrowed the word. History really does repeat itself as slightly damp comedy.',
    inscription:
      'TRIONFI — Long before anyone boasted of tremendous deals, a Trump was a quiet procession of the soul.'
  },
  {
    id: 'vig_king_remote_viewing',
    district: 'King',
    title: 'Remote Viewing at the Tram Shelter',
    vignette:
      'Two night-shift librarians sit on a bench inside the King shelter, passing a sealed kraft envelope back and forth while waiting for an eastbound car. One sketches a copper samovar on a scrap of receipt paper—then grins triumphantly when the envelope opens to reveal a brass teapot drawn three streets away. Dillon wonders if noticing what was always in plain sight is really the oldest secret in town.',
    inscription:
      'ANOMALOUS PERCEPTION — Half of remote viewing is simply quieting the chatter loud enough to notice.'
  },
  {
    id: 'vig_king_ledger_mice',
    district: 'King',
    title: 'Mice in the Ledger Gutter',
    vignette:
      'Beside a stone counting-house steps away from Yonge, three hurried mice scurry along the curb carrying bits of foil that catch the amber streetlight. They move with the frantic seriousness of junior adepts trying to memorize all thirty-two paths of *Liber 777* before a surprise oral exam. Dillon steps softly around their route so none of them drop their tiny shiny treasures.',
    inscription:
      'LIBER 777 — Even the smallest hurried scholar checks the column of correspondences twice.'
  },

  // =========================================================================
  // BAY (4)
  // =========================================================================
  {
    id: 'vig_bay_obsidian_atu_xvi',
    district: 'Bay',
    title: 'Obsidian Towers & the Eye of Shiva',
    vignette:
      'Looking straight up the sheer black-glass canyon of Bay Street, Dillon watches low red clouds drift past the penthouse spires like embers over Atu XVI The Tower. In *The Book of Thoth*, Crowley’s Eye of Shiva blinks once and every gilded, over-leveraged monument discovers how light-footed laughter really is. Strangely, the towers look kinder once you stop taking their balance sheets personally.',
    inscription:
      'ATU XVI THE TOWER — Lightning only looks cruel to structures that forgot they were temporary.'
  },
  {
    id: 'vig_bay_uroboros_planter',
    district: 'Bay',
    title: 'The 3:33 AM Uroboros Roundabout',
    vignette:
      'A nocturnal bicycle courier loops endlessly around a granite Bay Street plaza, headlights drawing a clean ring across the wet stone. It looks unmistakably like Erich Neumann’s Uroboros—the ancient circular container biting its own tail before waking ego steps into linear daylight. Dillon resists shouting a Knee-Ache footnote and simply waves as the headlight sweeps past again.',
    inscription:
      'NEUMANN’S UROBOROS — Everything circular comforts the sleeper until consciousness dares to step off the rim.'
  },
  {
    id: 'vig_bay_in_silentio_lobby',
    district: 'Bay',
    title: 'Revolving Doors *In Silentio*',
    vignette:
      'Through the tall revolving glass of a deserted bank atrium, brass uplights illuminate veins of green marble like giant magnified pages of Oswald Wirth’s *Great Book of Nature*. Inside, not a typewriter clicks and not a ticker blinks, leaving silence heavier and gentler than gold bullion. Dillon rests his forehead against the cool brass mullion for three slow breaths.',
    inscription:
      'OSWALD WIRTH — Where commentators finally close their notebooks, the emblem begins to speak.'
  },
  {
    id: 'vig_bay_book_of_lies',
    district: 'Bay',
    title: 'Liber CCCXXXIII on a Granite Bench',
    vignette:
      'Resting beside an untouched thermos on a granite bench lies a pocket copy of Crowley’s *The Book of Lies*, propped open to a chapter winking straight at solemn self-appointed mystics. Someone has pencilled "0 = 2" in the margin next to a dry joke about breakfast eggs and cosmic equilibrium. Dillon leaves it dry beneath the bench overhang for whoever returns at dawn.',
    inscription:
      'LIBER CCCXXXIII — Never trust an occultist who refuses to laugh at their own ceremonial robe.'
  },

  // =========================================================================
  // YONGE (4)
  // =========================================================================
  {
    id: 'vig_yonge_dundas_static',
    district: 'Yonge',
    title: 'Semiotic Static at Dundas',
    vignette:
      'Neon tubes buzz in pink and sulfur above the slick asphalt of Yonge Street, while six distant voices shout "93!" over sloshing cans of lukewarm lager. Yet right on the corner curb, a sleek black alley cat washes one paw with serene indifference, reminding Dillon how Lotman’s semiosphere turns loud garbage into quiet comedy at its edges. Nothing can spoil a night if you refuse to lose your tenderness.',
    inscription:
      'LOTMAN’S SEMIOSPHERE — No single sign breathes alone; even neon static belongs to the city’s grammar.'
  },
  {
    id: 'vig_yonge_du_potet_mirrors',
    district: 'Yonge',
    title: 'Charcoal Mirrors in the Pawn Window',
    vignette:
      'Behind iron grilles on Yonge, an antique shop displays tarnished silver-backed hand mirrors, brass pendulums, and one framed print of Baron du Pot-Kettle beside a Viennese baquet. Dillon catches his own sleepy reflection—dark smudges under warm eyes, wool lint on his collar—and remembers Crowley’s parlor demonstrations of fixed gaze and quiet fascination. Even a tired reflection looks weirdly luminous after midnight.',
    inscription:
      'DU POTET & MESMER — Magnetic fluid intensifies and reflects in mirrors, just like unspoken attention.'
  },
  {
    id: 'vig_yonge_tzaddi_handrail',
    district: 'Yonge',
    title: 'Tzaddi & Heh on the Subway Brass',
    vignette:
      'Someone with a steady pocketknife has etched two tiny Hebrew notes onto the brass rail leading down toward Dundas platform: "צ = IV (EMPEROR)" and "ה = XVII (STAR) — AL I:57." Dillon’s heart warms—somebody else in Toronno actually checked the Zodiacal double-loop instead of yelling nonsense over cheap beer. He touches the cool engraved letters gently before moving on.',
    inscription:
      'LIBER AL I:57 — Tzaddi is not the Star; symmetry heals the deck the moment pride yields.'
  },
  {
    id: 'vig_yonge_ewk_paperback',
    district: 'Yonge',
    title: 'The Green-Ink Margin Under Rain-Glass',
    vignette:
      'Inside a locked outdoor paperback rack along Yonge, a worn copy of *The Gay Science* lies open behind rain-beaded plexiglass with a faded green-ink underline under *amor fati*. Instantly Dillon recalls Ewk’s habit of holding tea mugs with both hands—only to find the memory slip sideways like wet soap when he tries to picture Ewk’s smile. Still, the green ink makes the whole block feel oddly companionable.',
    inscription:
      'AMOR FATI — Even an unremembered face leaves warmth behind in the margins of an old book.'
  },

  // =========================================================================
  // BLOOR (4)
  // =========================================================================
  {
    id: 'vig_bloor_velvet_folio',
    district: 'Bloor',
    title: 'Clothbound Folios Behind Leaded Glass',
    vignette:
      'Along Bloor’s stone storefronts, a silent rare-book window holds gilt-edged copies of *The Vision and the Voice* (*30 Aethyrs*) and *Liber 777* nestled on plum velvet. Dillon peers in at the neat hand-lettered price cards and sighs fondly—not bitter, just wistful for a wooden counter and a little brass shop-bell of his very own. Maybe after this endless night finally cracks toward morning.',
    inscription:
      'BOOKSTORE WISH — Cedar shelves, a humming kettle, and zero quotas on velvet cowls.'
  },
  {
    id: 'vig_bloor_magus_cat',
    district: 'Bloor',
    title: 'Tortoiseshell Magus on the Limestone Wall',
    vignette:
      'A plump tortoiseshell alley cat balances along a rain-darkened limestone ledge off Bloor, flicking one ear toward every passing phantom breeze like Atu I: The Magus juggling four invisible elements. In *The Book of Thoth*, Tahuti’s Logos always trails an ironic ape; out here, the cat simply bats a wet maple seed off the parapet and watches it spin. Pure mastery, zero commentary.',
    inscription:
      'ATU I: THE MAGUS — Every true signifier leaves room for one clever cat to knock it off the sill.'
  },
  {
    id: 'vig_bloor_magnetized_elm',
    district: 'Bloor',
    title: 'Shadow of the Magnetized Elm',
    vignette:
      'A gnarled sidewalk elm near St. George drips dark water over red pavement, humming faintly as if remembering Puysé-Gourd’s magnetized tree at Buzancy. Oswald Wirth insisted that therapeutic magnetism works best without theatrical waving—just steady presence, calm hands, and listening beneath words. Standing under the wet branches, Dillon feels the ache between his shoulder blades soften by half.',
    inscription:
      'THERAPEUTIC MAGNETISM — Steady rapport asks nothing louder than quiet breathing beneath wet leaves.'
  },
  {
    id: 'vig_bloor_disks_grate',
    district: 'Bloor',
    title: 'Cast-Iron Disks, Not Pentacles',
    vignette:
      'Set into the Bloor sidewalk beside a scholar’s doorway, an ornate bronze coal-chute lid bears four crisp Thoth emblems: Wand, Cup, Sword, and Disk—with an irritable hand-punched postscript reading "KNIGHT, QUEEN, PRINCE, PRINCESS." Dillon laughs softly; clearly some pedantic Qabalist got tired of hearing "King of Pentacles" shouted by intoxicated tavern adepts. Good craftsmanship deserves precise titles.',
    inscription:
      'THOTH COURT — Wands, Cups, Swords, Disks; Knight, Queen, Prince, Princess. Mind the royal etiquette.'
  },

  // =========================================================================
  // QUEEN'S PARK (3)
  // =========================================================================
  {
    id: 'vig_queenspark_bronze_charioteer',
    district: "Queen's Park",
    title: 'Wet Bronze Beneath the Park Lamps',
    vignette:
      'Mist wraps the high iron fence and equestrian bronzes of Queen’s Park while the red puddles reflect gas-blue streetlamps between old chestnuts. Everything looks majestic and slightly absurd at three in the morning, like an imperial *trionfo* waiting politely for morning commuters who forgot to wake up. Dillon bows slightly to a stone lion, just to keep civic manners alive.',
    inscription:
      'ROYAL EQUILIBRIUM — Bronze hooves never gallop faster than the quiet eye holding the reins.'
  },
  {
    id: 'vig_queenspark_acorn_alphabet',
    district: "Queen's Park",
    title: 'Acorn Geomancy on Wet Gravel',
    vignette:
      'Scattered across the dark gravel path through Queen’s Park, wet oak leaves and acorn caps arrange themselves into neat dots that almost spell out geomantic figures from *Liber 777*. Oswald Wirth called the visible world the *Great Book of Nature*, open on every bench for anyone willing to pause their inner monologue. A tiny mouse dashes across the path, scrambling the oracle into something infinitely livelier.',
    inscription:
      'THE GREAT BOOK OF NATURE — Every oak leaf writes a syllable; every hurried mouse edits the page.'
  },
  {
    id: 'vig_queenspark_ewk_bench',
    district: "Queen's Park",
    title: 'Ewk’s Bench Beneath the Chestnut',
    vignette:
      'Halfway up the crescent path sits a damp cast-iron bench with green slats peeling at one corner, and a sudden tenderness stops Dillon in his tracks. Didn’t Ewk sit right here once, swinging two mismatched boots and claiming that melancholy was just affection wearing a wool coat? Dillon touches the cold slat gently, half smiling at a memory whose edges refuse to sharpen.',
    inscription:
      'FRAGMENTS OF EWK — Melancholy is only fondness that has not yet found its morning address.'
  },

  // =========================================================================
  // KENSINGTON (4)
  // =========================================================================
  {
    id: 'vig_kensington_poultry_scale',
    district: 'Kensington',
    title: 'Augusta Poultry & Biodynamic Twine',
    vignette:
      'Outside a shuttered Kensington storefront, a weathered wooden crate holds immaculate unfeathered chicken thighs beside a hand-lettered chalkboard advertising twenty-nine-dollar lunar radishes. Dillon shakes his head in affectionate disbelief at the gentrified price tag, yet pauses to admire how neatly the butcher tied the brown twine. Even absurd commerce in Toronno has a weird kind of craft.',
    inscription:
      'MALKUTH MARKET — An unfeathered drumstick buys more wisdom here than a fistful of pompous degrees.'
  },
  {
    id: 'vig_kensington_spice_mice',
    district: 'Kensington',
    title: 'Mice Behind the Cardamom Crates',
    vignette:
      'Between burlap sacks under a Kensington porch, two tiny gray mice tug energetically at a dried star-anise pod like miniature editors debating a footnote in *Magick Without Tears*. Crowley loved reminding anxious students that common sense outranks theatrical solemnity every single time. Dillon leaves a crumb of sesame cracker by the step and walks on softly.',
    inscription:
      'MAGICK WITHOUT TEARS — Common sense is rarer than astral travel, and twice as nourishing.'
  },
  {
    id: 'vig_kensington_lust_mural',
    district: 'Kensington',
    title: 'Crimson Lion in Alley Brick',
    vignette:
      'Down a narrow Kensington graffiti lane, peeling brick blooms with a fierce seven-headed lion crowned in faded gold paint—an unmistakable homage to Atu XI Lust. Far from menacing, the painted beast looks jubilant under the sodium alley light, reminding Dillon that Babalon’s *Agape* refuses to apologize for warmth, appetite, or courage. Even damp cinderblock can glow when someone paints with wholeheartedness.',
    inscription:
      'ATU XI LUST — Courage and delight are not opposites of holiness; they are its red pulse.'
  },
  {
    id: 'vig_kensington_cellar_books',
    district: 'Kensington',
    title: 'Crooked Steps to Used Grimoires',
    vignette:
      'Warm beeswax-scented light leaks up the crooked wooden steps of a Kensington cellar bookshop whose bell has been propped quiet for the night. Through the basement transom Dillon spots leaning stacks of *The Book of Thoth*, structural linguistics, and dusty herbalism—every spine crooked with love. One day, he promises himself, his own shop will smell half this welcoming.',
    inscription:
      'THE HIDDEN SHELF — A slightly crooked ladder reaches higher than a marble staircase.'
  },

  // =========================================================================
  // DISTILLERY (4)
  // =========================================================================
  {
    id: 'vig_distillery_copper_art',
    district: 'Distillery',
    title: 'Copper Stills & Atu XIV Art',
    vignette:
      'Sweet malted steam drifts out across the wet Victorian brick of the Distillery courtyards, turning copper pipes into glowing veins beneath the dark sky. Here Atu XIV Art—Samekh uniting fire and water inside one patient vessel—feels entirely practical rather than lofty. Even an exhausted garment finisher can recognize careful alchemy when something sharp mellows into warmth.',
    inscription:
      'ATU XIV ART — Fire and water stop fighting the instant someone gives them a worthy vessel.'
  },
  {
    id: 'vig_distillery_cobble_nonobstruction',
    district: 'Distillery',
    title: 'Gaslamp & Cobblestone Non-Obstruction',
    vignette:
      'Across the Distillery’s uneven cobblestones, ankle-deep red water holds the crisp upside-down flame of an iron lantern without blurring the wet stone beneath. Dōgen’s *Genjōkōan* calls this forgetting the self to be actualized by myriad things—flame, stone, crimson puddle, and tired boots sharing one uncrowded moment. Dillon stands still long enough to watch a single droplet ripple across the reflected spire.',
    inscription:
      'GENJŌKŌAN — To forget yourself for five quiet seconds is to let the whole street lamp shine unobstructed.'
  },
  {
    id: 'vig_distillery_lantern_plate',
    district: 'Distillery',
    title: 'Flour Dust on Brass Solve et Coagula',
    vignette:
      'Bolted beneath a flickering Distillery wall sconce, a small tarnished plate reads "SOLVE ET COAGULA," though somebody from the dawn bakery has accidentally smudged it with warm rye flour. Dillon grins—dissolving and coagulating bread dough might actually be the most humane alchemical operation left in Toronno. He brushes the corners clean without disturbing the flour thumbprint.',
    inscription:
      'SOLVE ET COAGULA — Break down stale habit; bake something warm enough to share before dawn.'
  },
  {
    id: 'vig_distillery_barrel_uroboros',
    district: 'Distillery',
    title: 'Charred Oak Hoops in the Barrel Yard',
    vignette:
      'Stacked neatly against a Distillery loading arch, iron-banded oak barrel hoops form nested dark circles glistening in the drizzle. Erich Neumann traced consciousness emerging slowly out of the circular Uroboros, like a sleepy spark wondering if morning exists beyond the ring. Dillon taps one iron band lightly; it rings with a low, patient hum.',
    inscription:
      'ORIGINS OF CONSCIOUSNESS — Every ring remembers the tree before it became a circle.'
  },

  // =========================================================================
  // ST. LAWRENCE (4)
  // =========================================================================
  {
    id: 'vig_stlawrence_gematria_chalk',
    district: 'St. Lawrence',
    title: 'Front Street Gematria Blackboard',
    vignette:
      'Inside the dim arcade of St. Lawrence Market, a vendor’s slate lists heirloom leeks at "$18 + $75 = 93" beside an unfeathered capon marked "418 SPECIAL." Beneath the counter, a tiny mouse carries off a roasted chestnut nearly the size of its head. Dillon admires the sheer Toronno commitment to treating root vegetables like *Liber 777* footnotes.',
    inscription:
      '93 & 418 — Even on a slate price-board, Love and the Great Word keep awkward company with leeks.'
  },
  {
    id: 'vig_stlawrence_adjustment_scales',
    district: 'St. Lawrence',
    title: 'Empty Brass Scales at Atu VIII',
    vignette:
      'Moonlight slips through the tall market clerestory onto a row of hanging brass butcher scales swaying slowly in zero breeze. Crowley’s Atu VIII Adjustment replaces stiff courtroom vengeance with Lamed’s living balance—Maat’s feather resting calmly opposite every honest effort. Dillon watches the needles settle cleanly to center and feels oddly absolved.',
    inscription:
      'ATU VIII ADJUSTMENT — Balance is not a stiff decree; it is the quiet poise after the tremor passes.'
  },
  {
    id: 'vig_stlawrence_jarvis_books',
    district: 'St. Lawrence',
    title: 'Old Editions Behind Jarvis Mullions',
    vignette:
      'At King and Jarvis, iron-mullioned windows glow softly over leatherbound sermons of Meister Eckhart nestled right beside Crowley’s *Aethyrs* and Oswald Wirth’s *Tarot*. No clerk sits inside, only a brass desk-lamp glowing faithfully for passersby who read titles through wet glass. Dillon makes a silent promise that his future bookshop will keep a lamp lit all night too.',
    inscription:
      'JARVIS CLOISTER — Between Eckhart’s unmaking and Crowley’s star sits one warm reading lamp.'
  },
  {
    id: 'vig_stlawrence_aeon_delivery',
    district: 'St. Lawrence',
    title: 'Bakery Rumble & Atu XX',
    vignette:
      'An early flour truck rumbles east down Front Street, headlights cutting amber tunnels through the red mist while brass church bells overhead chime three slow quarters. It feels less like a noisy delivery and more like a modest *trionfo* announcing Atu XX The Aeon—Horus waking gently inside an ordinary working morning. Dillon waves to the sleepy driver, who taps his horn twice.',
    inscription:
      'ATU XX THE AEON — Every new age arrives wearing work boots and carrying warm loaves before sunrise.'
  },

  // =========================================================================
  // HARBOURFRONT (4)
  // =========================================================================
  {
    id: 'vig_harbourfront_lake_border',
    district: 'Harbourfront',
    title: 'Outer Border of the Semiosphere',
    vignette:
      'At the timber edge of Harbourfront, dark Lake Aleister swells slap rhythmically against wet pilings, meeting the crimson runoff from downtown streets in quiet swirls. Yuri Lotman noted how every culture’s semiosphere hums loudest along its outer shoreline where raw nature rubs against human signs. Out here, even Dillon’s twelve-hour garment-loft exhaustion dissolves into clean, cold wind.',
    inscription:
      'WATER’S EDGE — Beyond the last neon sign, Lake Aleister translates silence back into tide.'
  },
  {
    id: 'vig_harbourfront_universe_wreath',
    district: 'Harbourfront',
    title: 'Ferry Lights & Atu XXI The Universe',
    vignette:
      'Far across the black basin, an island ferry’s mast lights curve slowly like the oval wreath around the dancer of Atu XXI The Universe. The Princess of Disks keeps patient watch over tangible matter down here, turning wet concrete and harbour fog into a complete world. Dillon leans on the cold railing, suddenly convinced that small lives are still part of the dance.',
    inscription:
      'ATU XXI THE UNIVERSE — What begins in the Fool’s step finishes in calm, tangible joy.'
  },
  {
    id: 'vig_harbourfront_remote_hen',
    district: 'Harbourfront',
    title: 'Remote Viewing the Queens Quay Pier',
    vignette:
      'Sitting on a damp mooring bollard, Dillon shuts his eyes just to test an old remote-viewing exercise—and distinctly pictures an unfeathered hen sitting beside a green thermos on the wooden bench behind him. He turns slowly; sure enough, a wicker basket rests there, radiating unmistakable poultry warmth next to a forgotten thermos. Either the city’s psychic boundary is paper-thin, or Toronno just likes proving itself right.',
    inscription:
      'REMOTE VIEWING — Close your chatter long enough and the harbour answers before you turn your head.'
  },
  {
    id: 'vig_harbourfront_mesmer_baquet',
    district: 'Harbourfront',
    title: 'Harbour Basin as Mesmeric Baquet',
    vignette:
      'Under a faint smear of high stars, the sheltered slip at Queens Quay breathes up and down like a vast iron-ringed Mesmeric baquet filled with dark silver fluid. Even the sleeping ring-billed gulls tuck their beaks under one wing *In Silentio*, refusing to argue over tomorrow. Watching them, Dillon feels the tight knot in his neck finally let go.',
    inscription:
      'UNIVERSAL FLUID — Mesmer-Eyes’s subtle tide rocks every harbour sleeper without asking for a fee.'
  },

  // =========================================================================
  // ANNEX (3)
  // =========================================================================
  {
    id: 'vig_annex_little_library',
    district: 'Annex',
    title: 'Glass Porch-Box on Madison',
    vignette:
      'Beneath Annex gables dripping soft crimson rain, a little wooden porch-library glows like a lantern, packed with bruised French theory and a coverless *Book of Lies*. Inside the front flyleaf of a slim Knee-Ache volume, Dillon spots "Ewk" pencilled lightly above a tiny doodle of a teacup. His chest tightens warmly—even vanished friends leave generous bread-crumbs along quiet streets.',
    inscription:
      'EWK’S FLY-LEAF — Some people stay in a city as half-erased pencil notes that still cheer you up.'
  },
  {
    id: 'vig_annex_brunswick_umbrella',
    district: 'Annex',
    title: 'Boulema vs. Thelema Under One Umbrella',
    vignette:
      'Two sleepless students pause beneath one crooked umbrella at Brunswick and Bloor, debating Greek *boulema* (calculated wish) against *thelema* (sovereign organic drive) with gentle academic intensity. Just as one reaches the climax of their distinction, a distant tram bell cuts the sentence cleanly in half and both burst out laughing. Dillon knows that exact conversational fate better than anyone in Toronno.',
    inscription:
      'INTERRUPTED THESIS — The city always chimes right before you finish uniting Aristotle and Crowley.'
  },
  {
    id: 'vig_annex_fool_hopscotch',
    district: 'Annex',
    title: 'Atu 0 Chalk Squares in Crimson Mist',
    vignette:
      'Along a quiet Annex lane, faded pastel hopscotch squares lead straight to a puddle reflecting a high attic skylight, like Atu 0 The Fool stepping happily off zero without waiting for permission. *Liber AL* promises every man and every woman is a star, though most of us still look both ways before stepping over a wet curb. Dillon hops two squares anyway, splashing gentle red arcs.',
    inscription:
      'ATU 0 THE FOOL — Zero needs no credentials to cross the threshold into morning.'
  },

  // =========================================================================
  // CABBAGETOWN (3)
  // =========================================================================
  {
    id: 'vig_cabbagetown_ginger_fascination',
    district: 'Cabbagetown',
    title: 'Marmalade Cat on Gingerbread Trim',
    vignette:
      'High on Victorian scrollwork along Sackville, a solemn ginger cat locks yellow eyes onto a damp moth, practicing pure mesmeric fascination without blinking once. Crowley’s stage demonstrations never achieved half such effortless authority over a parlor audience. Dillon whispers "93, little adept," and the cat slow-blinks back with royal mercy.',
    inscription:
      'SILENT FASCINATION — One steady feline blink carries more magnetism than six shouting brothers.'
  },
  {
    id: 'vig_cabbagetown_wu_soup',
    district: 'Cabbagetown',
    title: 'Apophatic Fog & Late Broth',
    vignette:
      'From a basement kitchen window in Cabbagetown, warm ginger-and-onion steam rises gently to mingle with the nocturnal crimson fog over the cedar fence. Here Chan *Wu*—dropping rigid boundaries—smells suspiciously like hot broth shared after a double shift. Even melancholy tastes sweeter when somebody nearby remembered to put the kettle on.',
    inscription:
      'EVERYDAY WU — Cutting off delusion does not forbid warming your hands above a kitchen vent.'
  },
  {
    id: 'vig_cabbagetown_rainbarrel',
    district: 'Cabbagetown',
    title: 'The Princess of Cups’ Rain-Barrel',
    vignette:
      'A painted copper downspout empties with crisp, musical plinks into an overflowing wooden rain-barrel beside a rowhouse lilac bush. It feels entirely like the Princess of Cups—fluid attention gathering drop by patient drop until brittle knots in the fingers soften. Dillon rinses a smudge of tailor’s chalk off his thumb and watches the ripples settle.',
    inscription:
      'PRINCESS OF CUPS — Gentle water repairs what iron willpower only bends.'
  },

  // =========================================================================
  // RIVERDALE (3)
  // =========================================================================
  {
    id: 'vig_riverdale_30_aethyrs',
    district: 'Riverdale',
    title: 'The Ridge of Thirty Luminous Aethyrs',
    vignette:
      'From the grassy crest of Riverdale Park, all downtown Toronno shimmers west across the mist, each lit tower window glowing like one of Crowley’s thirty Aethyrs from TEX up toward LIL. Even from a mile away, the Spadina sweatshop’s little third-floor orange bulb sits modestly among the constellations. Distance makes even twelve-hour shifts look strangely tender.',
    inscription:
      'THE 30 AETHYRS — Seen from the east ridge, even sleepless office bulbs spell out a crooked firmament.'
  },
  {
    id: 'vig_riverdale_505_sparks',
    district: 'Riverdale',
    title: 'Broadview Sparks & Myriad Things',
    vignette:
      'Climbing Broadview Avenue, a lone 505 streetcar showers pale violet sparks along the wet trolley wire, illuminating three damp chestnut trees for half a second. Dōgen wrote that enlightenment is being actualized by myriad things—a tram bell, wet gravel, and a lone passenger nodding off against the glass. Dillon watches the red taillights shrink south toward Gerrard.',
    inscription:
      'ACTUALIZED BY MYRIAD THINGS — Even a sleepy commuter under violet sparks completes the night.'
  },
  {
    id: 'vig_riverdale_crescent_wings',
    district: 'Riverdale',
    title: 'Three Unfeathered Wings in Crescent Formation',
    vignette:
      'Halfway down the Riverdale granite steps, three clean unfeathered chicken wings lie arranged in a crisp lunar crescent beside an empty paper espresso cup. Clearly some methodical practitioner celebrated a midnight working without leaving a single receipt behind. Dillon steps neatly around the crescent so the geometry stays intact until morning.',
    inscription:
      'LUNAR OFFERING — Never kick apart a tidy poultry crescent left by a stranger in good faith.'
  },

  // =========================================================================
  // RONCESVALLES (2)
  // =========================================================================
  {
    id: 'vig_roncesvalles_bakery_stall',
    district: 'Roncesvalles',
    title: 'Flour & Used Paperbacks on Roncesvalles',
    vignette:
      'Beneath a striped awning on Roncesvalles, a late bakery window steams warmly right next to a wooden crate of discounted poetry and comparative mysticism left out on the honour system. Dillon drops a shiny poultry token into the brass tin—wait, why do books and warm bread always feel like cousins? Someday his own little shop will keep a loaf tray right beside the Oswald Wirth shelf.',
    inscription:
      'HONOUR SYSTEM — Bread and paperbacks belong together; both feed people who walked too far.'
  },
  {
    id: 'vig_roncesvalles_prince_disks',
    district: 'Roncesvalles',
    title: 'Prince of Disks on the Westbound 504',
    vignette:
      'Heavy chestnut limbs arch over Roncesvalles brick storefronts as the westbound 504 rumbles past with the patient dignity of the Prince of Disks. There are no lightning bolts out here—only steady wood, honest rails, and warm porch bulbs glowing behind lace curtains. Even the ankle-deep red liquid along the curb ripples more quietly this far west.',
    inscription:
      'PRINCE OF DISKS — Patient craft moves whole neighbourhoods forward without asking for applause.'
  },

  // =========================================================================
  // HIGH PARK (2)
  // =========================================================================
  {
    id: 'vig_highpark_oak_book',
    district: 'High Park',
    title: 'Black Oaks & the Alphabet of Bark',
    vignette:
      'Beneath High Park’s towering black oaks, mist clings low to the sand trails while somewhere overhead an unseen owl clicks twice like a sleepy metronome. Oswald Wirth’s *Great Book of Nature* doesn’t need Latin footnotes out here; every deep bark furrow reads plainly to anyone who slows down. Dillon leans against an ancient trunk, letting his breathing fall in step with the quiet woods.',
    inscription:
      'GREAT BOOK OF NATURE — An old oak knows more about *In Silentio* than half the loud lounges downtown.'
  },
  {
    id: 'vig_highpark_grenadier_uroboros',
    district: 'High Park',
    title: 'Grenadier Uroboros Before Dawn',
    vignette:
      'Black water in Grenadier Pond lies encircled by frost-tipped reeds like a vast tranquil Uroboros cradling the sleeping city’s dreams inside its ring. Erich Neumann saw that even when darkness feels total, the circular container quietly gestates the next solar spark. Dillon tosses no pebbles, unwilling to disturb such courteous stillness.',
    inscription:
      'NEUMANN’S CONTAINER — Every unbroken night secretly warms the first pale rim of dawn.'
  },

  // =========================================================================
  // DON VALLEY (2)
  // =========================================================================
  {
    id: 'vig_donvalley_brickworks_fox',
    district: 'Don Valley',
    title: 'Kiln Chimneys & the Dignified Fox',
    vignette:
      'Down beside the old Brickworks kilns in the Don Valley, pale fog drifts between red chimneys like incense escaping a forgotten temple. A slender red fox trots past Dillon’s boots carrying a single unfeathered drumstick with the composed poise of an Adeptus Minor from *Magick Without Tears*. Neither starves, neither hurries, and both nod before parting into the reeds.',
    inscription:
      'DON VALLEY ADEPT — Carry your modest prize lightly and never sneer at red mud on your hem.'
  },
  {
    id: 'vig_donvalley_trestle_echo',
    district: 'Don Valley',
    title: 'The Steel Trestle of Vanished Laughter',
    vignette:
      'High above the winding Don River, a distant freight train hums along the steel trestle, sending a gentle bass chord shivering down through the valley mist. Lotman’s semiosphere, Chan *Wu*, and a faint memory of Ewk laughing on some forgotten walk all braid together in the damp ravine air. Dillon turns his collar up, oddly buoyant, and begins the warm walk back toward Spadina’s lights.',
    inscription:
      'THE LIVING SIGN — Even a steel bridge in the mist remembers who once walked across it smiling.'
  },
  {
    id: 'vig_spadina_brass_thimble',
    district: 'Spadina',
    title: 'Lost Brass Thimble on Baldwin',
    vignette:
      'Near a dark doorway off Baldwin, a dented brass thimble sits upright on the wet curb catching amber streetlamp glow. Dillon bends down, brushes off a smear of white chalk, and wonders which exhausted apprentice dropped it rushing for the 510 car. He sets it high on the dry stone sill where morning walkers can spot it easily.',
    inscription:
      'EIGHT OF DISKS: Prudence begins with noticing the small tools left behind in the mist.'
  },
  {
    id: 'vig_spadina_kettle_vent',
    district: 'Spadina',
    title: 'Midnight Steam Over Spadina Brick',
    vignette:
      'A cellar laundry vent breathes warm eucalyptus steam straight into the cold harbour air off Lake Aleister. For ten seconds the grey mist parts around Dillon’s shoulders, drying the cuffs of his coat without a sound. Even the loudest garment avenue keeps hidden pockets of kindness after midnight.',
    inscription:
      'QUIET MAGNETISM: Warm air rising from brick stone cures more gloom than a grand invocation.'
  },
  {
    id: 'vig_spadina_hypnosis_clock',
    district: 'Spadina',
    title: 'Stopped Clock Above the Tailor Loft',
    vignette:
      'High over a Spadina millinery window, a rusted iron clock has pointed to 03:33 since last autumn. Dillon stares at the frozen hands, half wondering if Crowley’s parlor hypnosis lingered in the gears, then laughs at himself and keeps walking. Tired minds turn every broken spring into a plot.',
    inscription:
      'LIBER CCCXXXIII: Check the battery before blaming an invisible magician for a stuck hour hand.'
  },
  {
    id: 'vig_queen_tea_tin',
    district: 'Queen West',
    title: 'Empty Earl Grey Tin on the Stoop',
    vignette:
      'Outside a shuttered Queen West frame shop, a blue tin of bergamot tea holds three dry cedar twigs and a folded tram transfer. It looks so deliberate Dillon suspects a neighbourhood cat curated the display. He taps the lid lightly and walks east with his hands warmer in his pockets.',
    inscription:
      'EVERYDAY EMBLEM: One tin box on wet stone holds more poise than a gilt lobby.'
  },
  {
    id: 'vig_queen_radiator_song',
    district: 'Queen West',
    title: 'Basement Radiator Nocturne',
    vignette:
      'Through a cracked sidewalk transom on Queen West, an iron radiator knocks in steady syncopated rhythm like an amateur jazz drummer. Dillon pauses beside the railing, realizing how much he wants that exact dull clank inside his own future bookroom. Warmth always sounds slightly imperfect.',
    inscription:
      'BOOKSHOP PROMISE: Crooked shelves and a rattling pipe beat quiet marble every winter.'
  },
  {
    id: 'vig_queen_ewk_umbrella',
    district: 'Queen West',
    title: 'Crooked Ribs Under the Awning',
    vignette:
      'Leaning dry against a green iron drainpipe sits a maroon umbrella with one bent brass rib. A quick flash hits Dillon: Ewk laughing while wrestling that exact kind of stubborn clasp in a Lake Aleister gust, though the memory drops the face before it lands. Dillon straightens the handle gently and moves on.',
    inscription:
      'MEMORY TRACE: A bent umbrella rib can carry an entire forgotten winter afternoon.'
  },
  {
    id: 'vig_king_puddle_mirror',
    district: 'King',
    title: 'Inverted Cornice in Crimson Rain',
    vignette:
      'At King and John, rainwater settles flat as dark glass over the granite curb, showing the carved sandstone cornice upside down in razor focus. Looking down makes Dillon feel briefly suspended like Porter Mem on Union rafters, free from rushing toward the next green light. Five calm seconds cost nothing.',
    inscription:
      'ATU XII THE HANGED MAN: Let the street flip over once in a while so your shoulders can drop.'
  },
  {
    id: 'vig_king_504_bell',
    district: 'King',
    title: 'Two Polite Chimes at Simcoe',
    vignette:
      'The eastbound 504 streetcar slows near Simcoe and rings two gentle brass notes for a tabby crossing the rail groove. Inside the glowing yellow windows, three night riders nod softly in unison over paperbacks and thermoses. Toronno belongs to its quietest citizens after 2 AM.',
    inscription:
      'ATU VII THE CHARIOT: Steady wheels yield politely to small creatures on slick steel.'
  },
  {
    id: 'vig_bay_ticker_snow',
    district: 'Bay',
    title: 'Paper Receipts Along the Granite',
    vignette:
      'A gust off Lake Aleister sends three narrow coffee receipts skittering across the dark granite plaza on Bay Street. Under the black obsidian towers, the little white slips dance like Atu 0 The Fool mocking every serious brass plaque bolted to the wall. Dillon steps aside so the wind can finish its joke.',
    inscription:
      'ATU 0 THE FOOL: Paper slips dance higher than stone towers whenever the lake breeze wakes.'
  },
  {
    id: 'vig_bay_shiva_cloud',
    district: 'Bay',
    title: 'Amber Cloud Over Bay Canyon',
    vignette:
      'Low harbour cloud slips between two black skyscrapers on Bay, glowing dull copper from the streetlamps below. Watching stone giants vanish into soft grey mist reminds Dillon that Atu XVI The Tower never even needs a thunderbolt to humble concrete. Plain weather does the work cleanly.',
    inscription:
      'ATU XVI THE TOWER: The Eye of Shiva blinks once and forty granite floors disappear into fog.'
  },
  {
    id: 'vig_bay_brass_revolving',
    district: 'Bay',
    title: 'Tarnished Handle on Temperance Lane',
    vignette:
      'Tucked behind a Bay Street office block, a quiet brick lane smells of damp cedar instead of glass polish. Somebody chalked "Atu XIV is Art, never timid pouring" beside a rusted loading door. Dillon grins, grateful that even downtown back alleys respect Crowley’s exact titles.',
    inscription:
      'ATU XIV ART: True alchemy belongs in smoky brick lanes, never in polite waiting rooms.'
  },
  {
    id: 'vig_yonge_neon_cat',
    district: 'Yonge',
    title: 'Sulfur Glow on a Black Coat',
    vignette:
      'Beneath a buzzing noodle sign near Yonge and Wellesley, a black cat sits bolt upright bathing in pink and gold neon like a tiny desert god. Pedestrians hurry past hunched against the mist while the cat blinks once with absolute royal calm. Dillon tips his collar and takes the hint.',
    inscription:
      'ATU XI LUST: Quiet poise under loud neon outshines every braggart on the avenue.'
  },
  {
    id: 'vig_yonge_record_crate',
    district: 'Yonge',
    title: 'Rain Wrapped Vinyl Crate',
    vignette:
      'A plastic tarp lashed over an outdoor bargain bin on Yonge shelters sleeves of 1970s pipe organ music and forgotten German lectures. Dillon spots one corner peeking dry through clear vinyl and imagines spinning quiet cello records behind his own future bookshop register. Even soaked curbs offer blueprints.',
    inscription:
      'THREE OF DISKS: Honest craft grows from small saved corners kept out of the drizzle.'
  },
  {
    id: 'vig_yonge_hypnotist_poster',
    district: 'Yonge',
    title: 'Peeling Mesmerism Handbill',
    vignette:
      'Half torn off a grey steel lamp post on Yonge, a faded poster promises "LUCID SLEEP WITHOUT CONVULSIONS" above a crooked ink drawing of an elm tree. Dillon touches the damp paper edge, wondering whether Puysé-Gourd ever imagined his calm 1784 tree surviving beside a Toronno subway entrance.',
    inscription:
      'PUYSEGUR AT YONGE: Calm attention survives loud centuries better than velvet theatre.'
  },
  {
    id: 'vig_bloor_limestone_owl',
    district: 'Bloor',
    title: 'Carved Owl Above the Arch',
    vignette:
      'High above a Bloor Street limestone doorway, a weathered stone owl stares south through the mist with zero urgency. Drip by drip, harbour rain slips off its stone beak onto the brass handrail below. Dillon slows his step to match the patient tempo of the stone.',
    inscription:
      'ATU II THE PRIESTESS: Gimel crosses the dark calmly without explaining its route.'
  },
  {
    id: 'vig_bloor_index_card',
    district: 'Bloor',
    title: 'Stray Catalogue Card in the Gutter',
    vignette:
      'Dry beneath a Bloor storefront awning lies a single cream library card typed in neat faded violet ink: "Wirth, Oswald. Le Tarot des Imagiers du Moyen Age." Dillon slips it carefully into his dry coat pocket like a tiny diplomatic passport for his future bookstore.',
    inscription:
      'ARCHIVAL GRACE: One dry index card carries more lineage than a noisy seminar.'
  },
  {
    id: 'vig_bloor_frieda_curve',
    district: 'Bloor',
    title: 'Iron Arch Curves in Mist',
    vignette:
      'Looking through a wet wrought iron gate off Bloor, the overlapping black arches mirror Lady Frieda Harris’s projective geometry in the Thoth deck. Every line bends cleanly without crowding its neighbour. Dillon realizes how little visual noise a city needs when the curves are honest.',
    inscription:
      'PROJECTIVE GEOMETRY: Clean arcs hold tension without bruising the eye.'
  },
  {
    id: 'vig_queenspark_chestnut_circle',
    district: 'Queen\'s Park',
    title: 'Wet Chestnuts on the Stone Rim',
    vignette:
      'Nine shiny dark chestnuts sit lined along the damp stone rim encircling Queen’s Park, arranged too evenly to be windfall. Dillon counts them twice and smiles, half suspecting Harpocrates left a small counting game for sleepless tailors. He adds a tenth chestnut for Malkuth and keeps walking.',
    inscription:
      'TEN SEPHIROTH: From Kether’s crown down to Malkuth’s mud, every shiny seed belongs.'
  },
  {
    id: 'vig_queenspark_lamp_halo',
    district: 'Queen\'s Park',
    title: 'Moth Orbiting the Park Globe',
    vignette:
      'One late autumn moth circles a warm glass globe along the Queen’s Park footpath in clean unbroken ellipses. Dillon watches three loops without blinking, noticing how Liber AL’s "every star in its orbit" feels peaceful once nobody tries to steer the sky.',
    inscription:
      'LIBER AL I:3: An unhurried orbit asks neither applause nor permission.'
  },
  {
    id: 'vig_kensington_turnip_crate',
    district: 'Kensington',
    title: 'Purple Turnips Under Canvas',
    vignette:
      'Beneath a striped Augusta awning, a slatted wooden crate of purple topped turnips smells sharply of cold garden loam and damp leaves. No mystical price tag hangs above them tonight, only plain white chalk reading "Fresh Roots." Dillon takes a slow grateful breath.',
    inscription:
      'PRINCESS OF DISKS: Real soil needs zero gilded adjectives to feed a hungry walker.'
  },
  {
    id: 'vig_kensington_wax_drip',
    district: 'Kensington',
    title: 'Yellow Beeswax on Red Brick',
    vignette:
      'Outside a crooked Kensington shed, golden beeswax drips form tiny stalactites along the cedar windowsill. The sweet warm scent cuts cleanly through wet asphalt and harbour mist, reminding Dillon why he forgives Dr. Jung-Quack every outrageous diagnosis.',
    inscription:
      'SIX OF DISKS: Humble craft smells sweeter than half the perfumes on Bloor.'
  },
  {
    id: 'vig_kensington_raccoon_council',
    district: 'Kensington',
    title: 'Two Raccoons Inspecting a Lock',
    vignette:
      'Beside a Kensington alley bin, two plump raccoons examine a heavy brass padlock with the sober concentration of senior Qabalists weighing a Hebrew spelling. One taps the clasp twice, glances calmly at Dillon, and trots off toward Baldwin with quiet dignity.',
    inscription:
      'SATURNIAN PATIENCE: Even midnight alleys respect a clean knot and a calm retreat.'
  },
  {
    id: 'vig_distillery_warm_mortar',
    district: 'Distillery',
    title: 'Warm Brick After Midnight',
    vignette:
      'Pressing one cold palm against an old Distillery warehouse wall, Dillon feels a faint steady pulse of kiln warmth left over from evening firing. The rough Victorian mortar holds heat the way a good friend holds a secret, asking nothing back.',
    inscription:
      'SAMEKH HEARTH: Patient stone remembers warmth long after the blaze drops to embers.'
  },
  {
    id: 'vig_distillery_copper_drip',
    district: 'Distillery',
    title: 'Verdigris Valve in Alley Mist',
    vignette:
      'Under a low brick arch in the Distillery, a green oxidized copper pipe drips single silver beads into a shallow stone trough in even four second intervals. Dillon counts four slow breaths along with the drops until his restless thoughts smooth flat.',
    inscription:
      'SOLVE ET COAGULA: Four slow breaths dissolve ten hours of stiff shoulders.'
  },
  {
    id: 'vig_distillery_audit_chalk',
    district: 'Distillery',
    title: 'Chalk Ledger Near the Kiln Door',
    vignette:
      'Beside a heavy oak door in the Distillery yard, neat soapstone numbers tally charcoal sacks next to a tiny drawn dragon wing. Dillon smiles, thinking how rare it is to meet an immortal creature who still keeps tidy quarterly receipts.',
    inscription:
      'FOUR OF DISKS: Orderly ledgers protect creative fire better than loud boasts.'
  },
  {
    id: 'vig_stlawrence_onion_sacks',
    district: 'St. Lawrence',
    title: 'Burlap Sacks Along the Arcade',
    vignette:
      'Stacked dry inside a locked St. Lawrence loading bay, tall burlap sacks of yellow onions smell clean and papery through the wrought iron bars. Standing there in crimson mist, Dillon remembers how simple honest supper used to feel before every carrot acquired a manifesto.',
    inscription:
      'TEN OF DISKS: Plain wealth looks like dry onions, sound walls, and warm broth.'
  },
  {
    id: 'vig_stlawrence_feather_step',
    district: 'St. Lawrence',
    title: 'White Feather on Limestone',
    vignette:
      'On the wet stone step facing Front Street sits a single clean white gull feather pointing straight west toward Osgoode Hall. Dillon leaves it untouched, remembering how Atu VIII Adjustment balances light things and heavy things without raising its voice.',
    inscription:
      'ATU VIII ADJUSTMENT: Equilibrium never shouts to prove its scales are true.'
  },
  {
    id: 'vig_harbourfront_foghorn_pier',
    district: 'Harbourfront',
    title: 'Iron Cleat Over Black Water',
    vignette:
      'Out on the timber pier overlooking Lake Aleister, a thick cast iron mooring cleat glistens cold beneath a single sodium globe. Far over the black flat water, a distant horn murmurs once and settles into hush. Dillon feels the whole noisy downtown drop two miles behind him.',
    inscription:
      'LAKE ALEISTER RIM: Black water holds silence wider than every tower north of Front.'
  },
  {
    id: 'vig_harbourfront_paper_boat',
    district: 'Harbourfront',
    title: 'Folded Page in the Slip',
    vignette:
      'Floating slowly beside the wooden pilings at Queens Quay drifts a neat paper boat folded from a torn catalog page. It turns gently once in the dark swell without sinking, like a small proof that fragile things still navigate deep water.',
    inscription:
      'TWO OF CUPS: Light hulls cross dark basins when nobody loads them with panic.'
  },
  {
    id: 'vig_harbourfront_bell_buoy',
    district: 'Harbourfront',
    title: 'Submerged Bell Rumour',
    vignette:
      'Leaning close to the harbour railing, Dillon listens for the old Lake Aleister ferry bell locals swear rings under heavy mist. All he hears is cold water lapping wet timber in a clean three beat cadence, which turns out to be plenty.',
    inscription:
      'MEM ON THE QUAY: Real water sings quieter and truer than any legend about it.'
  },
  {
    id: 'vig_annex_cedar_porch',
    district: 'Annex',
    title: 'Warm Porch Lamp on Howland',
    vignette:
      'Along a quiet Annex side street, one amber porch bulb glows behind frosted glass over two clay pots of hardy thyme. Someone left a clothbound copy of Plutarch dry under the milk box lid. Dillon walks past softly so he will not wake the street.',
    inscription:
      'ATU IX THE HERMIT: One modest lamp on a wet porch guides ten unseen walkers.'
  },
  {
    id: 'vig_annex_ewk_margin',
    district: 'Annex',
    title: 'Pencil Arrow on a Wooden Post',
    vignette:
      'Scratched lightly beside a tiny porch library hinge in the Annex sits a neat pencil arrow pointing north toward Bloor with the initials Ewk underneath. Dillon traces the wood grain gently, feeling that familiar warm ache without trying to force a clear picture.',
    inscription:
      'VANISHED READER: Kind marks stay behind on quiet streets long after the footsteps fade.'
  },
  {
    id: 'vig_cabbagetown_gingerbread_rain',
    district: 'Cabbagetown',
    title: 'Dripping Fretwork on Amelia',
    vignette:
      'Raindrops collect along Victorian wooden lace above a Cabbagetown porch, falling one by one into a stone birdbath in crisp silver rings. Watching concentric ripples cross without clashing reminds Dillon of Huayan non obstruction right in a front garden.',
    inscription:
      'SHISHI WU AI: Two ripples cross cleanly on dark water and neither cancels the other.'
  },
  {
    id: 'vig_cabbagetown_soup_steam',
    district: 'Cabbagetown',
    title: 'Garlic & Parsnip Vent',
    vignette:
      'A lit basement window along Parliament releases a steady ribbon of warm garlic and parsnip steam into the cold drizzle. Dillon stands on the brick sidewalk for three deep breaths, feeling his imaginary sweatshop fatigue melt clean off his collar.',
    inscription:
      'PLAIN MERCY: Good soup steam drifting past brick stairs outranks ten solemn sermons.'
  },
  {
    id: 'vig_riverdale_skyline_amber',
    district: 'Riverdale',
    title: 'Westward Amber Over the Ravine',
    vignette:
      'From the wet railing above Riverdale Park, downtown Toronno glows like a row of warm brass lanterns laid along the edge of Lake Aleister. Up on this east ridge the air smells cleanly of damp grass and pine needles, making every rent ledger look tiny.',
    inscription:
      'THIRTY AETHYRS: Step back half a mile and even heavy brick glows like calm amber.'
  },
  {
    id: 'vig_riverdale_viaduct_steps',
    district: 'Riverdale',
    title: 'Granite Steps in Soft Fog',
    vignette:
      'Halfway down the stone staircase toward the Don Valley, mist pools around Dillon’s boots like pale milk while an unseen owl hoots twice in the oaks. Nobody is hurrying here, and nobody is asking for a velvet hem before sunrise.',
    inscription:
      'ATU XXI THE UNIVERSE: Slow boots on wet stone finish the whole circle cleanly.'
  },
  {
    id: 'vig_roncesvalles_rye_window',
    district: 'Roncesvalles',
    title: 'Fogged Bakery Pane at 3 AM',
    vignette:
      'Inside a dim Roncesvalles bakery window, rows of scored rye dough rest under linen cloths waiting for the first oven glow. Dillon presses his cold palms against the warm exterior brick and smiles at how patient honest work looks.',
    inscription:
      'NINE OF DISKS: Steady dough rises best in warm dark before the street wakes.'
  },
  {
    id: 'vig_roncesvalles_cat_sill',
    district: 'Roncesvalles',
    title: 'Grey Cat Behind Lace Curtains',
    vignette:
      'High in a second floor bay window on Roncesvalles, a stout grey cat sits framed by white lace watching the empty streetcar tracks below. When Dillon raises two fingers in greeting, the cat dips its chin once like an emperor granting safe passage.',
    inscription:
      'ATU IV THE EMPEROR: Quiet authority sits warm behind clean glass and watches the rails.'
  },
  {
    id: 'vig_highpark_oak_mist',
    district: 'High Park',
    title: 'Wet Sand Trail Under Black Oaks',
    vignette:
      'Far from the crimson streetcars, High Park’s sandy paths turn dark rust in the drizzle while tall black oaks creak softly overhead. Dillon realizes his head has been completely quiet for two full minutes, which might be the rarest treasure in Toronno.',
    inscription:
      'IN SILENTIO: Two silent minutes beneath old oaks repair twelve loud hours downtown.'
  },
  {
    id: 'vig_donvalley_brick_kiln',
    district: 'Don Valley',
    title: 'Red Clay & Mist at the Brickworks',
    vignette:
      'Standing beside the old clay stacks in the Don Valley, Dillon watches pale fog curl out of the cold chimney mouths toward Lake Aleister. Half of Toronno’s brick walls were baked right out of this ravine mud, proving that even heavy clay learns how to stand warm against winter.',
    inscription:
      'ATU XX THE AEON: Plain river clay fired with patience builds a whole waking city.'
  }
];

export const EXTRA_ORGANIC_PRODUCE: OrganicProduceItem[] = [
  {
    id: 'prod_moonstone_fennel',
    name: 'Moonstone-Watered Baby Fennel Bulbs (Two Bulbs, Ribbon-Tied)',
    priceTag: '$16.50',
    chickenPrice: 1,
    description:
      'Raised in cedar troughs irrigated strictly with water rested beside polished feldspar until the fronds develop subtle anise enlightenment.',
    dillonOutrage:
      'SIXTEEN FIFTY for two feathery bulbs of fennel?! That’s eight dollars a bulb before I even find a cutting board! ...Wait—listen to how crisp the stalks snap, and it smells like summer liquorice. Fine, wrap them up.',
    quote: {
      text: 'Plain fare gives as much pleasure as a costly diet, once the pain of want has been removed.',
      author: 'Epicurus',
      source: 'Letter to Menoeceus, §130'
    },
    aspects: { matter: 2 }
  },
  {
    id: 'prod_solstice_dandelion',
    name: 'Solstice-Picked Bitter Dandelion Greens (12 Leaves)',
    priceTag: '$17.00',
    chickenPrice: 1,
    description:
      'Clipped by brass shears from an undisturbed lawn slope before dawn so not a drop of urban haste enters their noble bitterness.',
    dillonOutrage:
      'SEVENTEEN DOLLARS for twelve dandelion leaves?! They literally crack sidewalks for free across Queen West! ...Oh, they come with tiny toasted walnut oil instructions? Ugh, fine—my liver probably deserves an apology anyway.',
    quote: {
      text: 'A free man thinks of nothing less than of death, and his wisdom is a meditation not of death, but of life.',
      author: 'Baruch Spin-Oozer',
      source: 'Ethics (1677), Part IV, Prop. 67'
    },
    aspects: { matter: 1, will: 1 }
  },
  {
    id: 'prod_dew_pea_shoots',
    name: 'Morning-Dew-Misted Tendril Pea Shoots (45g Parchment Envelope)',
    priceTag: '$19.00',
    chickenPrice: 1,
    description:
      'Delicate curly tendrils coaxed upward to soft lute recordings and sealed inside wax-lined parchment like love letters from a greenhouse.',
    dillonOutrage:
      'NINETEEN BUCKS for forty-five grams of baby pea stems?! That’s forty-five grams! A strong breeze could steal half my dinner! ...Look at the little curly tendrils though—they’re practically smiling at me. Sold.',
    quote: {
      text: 'Thirty spokes share the wheel’s hub; it is the center hole that makes it useful.',
      author: 'Laozi',
      source: 'Tao Te Ching, Ch. 11'
    },
    aspects: { silence: 1 }
  },
  {
    id: 'prod_astral_radishes',
    name: 'Hand-Turned Watermelon Radishes (Four Sliced Rounds in Moss)',
    priceTag: '$21.50',
    chickenPrice: 1,
    description:
      'Pale green globes concealing startling magenta interiors, nestled atop damp sphagnum moss as though awaiting coronation.',
    dillonOutrage:
      'TWENTY-ONE FIFTY for four pre-sliced radishes resting on moss?! Who eats moss?! Nobody eats moss! ...Okay, the magenta inside against the pale green rind really does look like an Atu colour scale. Put them in my basket.',
    quote: {
      text: 'Every intentional act is a Magical Act.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice (1929), Introduction'
    },
    aspects: { will: 1 }
  },
  {
    id: 'prod_velvet_parsley',
    name: 'Acoustically Balanced Flat-Leaf Parsley (One Polite Sprig Bundle)',
    priceTag: '$23.00',
    chickenPrice: 1,
    description:
      'Grown beside vibrating copper tuning forks tuned to 432 Hz so every chlorophyllic vein hums with mild herbal serenity.',
    dillonOutrage:
      'TWENTY-THREE DOLLARS FOR PARSLEY?! It’s parsley!! People leave parsley untouched on diner plates! ...Wait—why does it actually smell like rain on warm limestone? Oh no, I’m buying twenty-three-dollar garnish.',
    quote: {
      text: 'An unapparent harmony is stronger than an apparent one.',
      author: 'Heraclitus',
      source: 'Fragment B54'
    },
    aspects: { silence: 1, fluid: 1 }
  },
  {
    id: 'prod_fermented_honey_pear',
    name: 'Wild-Fermented Niagara Bartlett Pear in Pine-Needle Syrup',
    priceTag: '$24.00',
    chickenPrice: 1,
    description:
      'One orchard pear poached gently in spiced conifer honey until translucent as old amber glass.',
    dillonOutrage:
      'TWENTY-FOUR DOLLARS for a single pear swimming in tree-needle syrup?! I sew twelve-hour velvet robes and they want a day’s sanity for boiled fruit! ...Hold on, let me smell the lid—oh, that’s unfair, it smells like childhood winter. Sold.',
    quote: {
      text: 'For I am divided for love’s sake, for the chance of union.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:29'
    },
    aspects: { fluid: 1 }
  },
  {
    id: 'prod_indigo_cauliflower',
    name: 'Twilight-Shaded Indigo Cauliflower Florets (Mini Head)',
    priceTag: '$25.50',
    chickenPrice: 1,
    description:
      'Deep violet curds shielded beneath linen parasols from harsh noon glare so its anthocyanins stay brooding and poetic.',
    dillonOutrage:
      'TWENTY-FIVE FIFTY for a purple cauliflower the size of my fist?! They put tiny parasols over a cabbage cousin and billed me for resort fees! ...Wait, look at that indigo colour though—it matches my favorite ink bottle. Fine!',
    quote: {
      text: 'I would believe only in a god who could dance.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra (1883), "On Reading and Writing"'
    },
    aspects: { fascination: 1 }
  },
  {
    id: 'prod_sun_cured_sumac',
    name: 'Escarpment-Foraged Crimson Sumac Berries (Small Glass Vial)',
    priceTag: '$27.00',
    chickenPrice: 2,
    description:
      'Velvet-fuzzy ruby clusters dried on cedar slats over late-summer wind, bright enough to wake half a pot of lentil soup.',
    dillonOutrage:
      'TWENTY-SEVEN BUCKS for sumac dust in a corked test tube?! That grows beside every highway off-ramp in Ontario! ...Okay, one pinch on the fingertip tastes like lemon lightning. Wrap the vial carefully, please.',
    quote: {
      text: 'Every day is a good day.',
      author: 'Yunmen Wenyan',
      source: 'The Blue Cliff Record, Case 6'
    },
    aspects: { silence: 1 }
  },
  {
    id: 'prod_magnetic_celery',
    name: 'Mesmerically Irrigated Heirloom Pink Celery (Three Ribs)',
    priceTag: '$28.50',
    chickenPrice: 2,
    description:
      'Rosy-stalked celery fed spring water rotated clockwise in copper basins, crisp enough to double as a conductor’s baton.',
    dillonOutrage:
      'TWENTY-EIGHT FIFTY for three sticks of pink celery?! Celery is literally crunchy water with posture! ...Wait, why are the stalks glowing rose-gold under the shop lamp? Oh, bother—take my poultry.',
    quote: {
      text: 'There exists a mutual influence between the Heavenly Bodies, the Earth, and Animated Bodies.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal (1779), Prop. 1'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'prod_lotus_root_chips',
    name: 'Hand-Lacquered Heritage Lotus Root Medallions (80g Tin)',
    priceTag: '$30.00',
    chickenPrice: 2,
    description:
      'Paper-thin wagon-wheel slices dusted with smoked sea salt and sesame, revealing neat starry geometry in every bite.',
    dillonOutrage:
      'THIRTY DOLLARS for eighty grams of sliced pond-root in a tin?! That’s almost forty cents a hole! ...Though look at those tiny symmetrical wheel-chambers—it’s basically edible Huayan philosophy. Give me two.',
    quote: {
      text: 'There is not the slightest difference between cyclic existence and nirvana.',
      author: 'Nāgārjuna',
      source: 'Mūlamadhyamakakārikā, Ch. 25, v. 19'
    },
    aspects: { silence: 1, fluid: 1 }
  },
  {
    id: 'prod_goldleaf_quince',
    name: 'Orchard-Blessed Golden Quince Paste (100g Wooden Box)',
    priceTag: '$32.00',
    chickenPrice: 2,
    description:
      'Slow-simmered rosy quince set firm inside a dovetailed pine box, fragrant enough to make stale toast feel aristocratic.',
    dillonOutrage:
      'THIRTY-TWO DOLLARS for fruit leather in a tiny pine coffin?! Who authorized luxury marmalade pricing in a recession?! ...Wait, it pairs with sharp aged cheddar at three in the morning? Okay, yes, obviously I’m buying it.',
    quote: {
      text: 'Amor fati: let that be my love henceforth!',
      author: 'Friedrich Knee-Ache',
      source: 'The Gay Science (1882), §276'
    },
    aspects: { will: 1, matter: 1 }
  },
  {
    id: 'prod_black_sesame_tahini',
    name: 'Stone-Ground Midnight Black Sesame Paste (150ml Jar)',
    priceTag: '$33.50',
    chickenPrice: 2,
    description:
      'Milled at three revolutions per minute between basalt stones so zero friction warmth ever dulls its obsidian nuttiness.',
    dillonOutrage:
      'THIRTY-THREE FIFTY for a tiny jar of black sesame sludge?! Three revolutions a minute?! I pedal faster than that for minimum wage! ...Still, swirled over warm oats after midnight it looks like edible night sky. Sold.',
    quote: {
      text: 'Before I had studied Zen for thirty years, I saw mountains as mountains, and waters as waters.',
      author: 'Qingyuan Weixin',
      source: 'Compendium of Five Lamps (Wudeng Huiyuan)'
    },
    aspects: { silence: 1, matter: 1 }
  },
  {
    id: 'prod_saffron_pearls',
    name: 'Cultivated Ontario Saffron Threads (Half a Gram in Amber Glass)',
    priceTag: '$35.00',
    chickenPrice: 2,
    description:
      'Forty crimson crocus stigmas plucked with ivory tweezers before morning mist evaporates, packaged like sovereign seals.',
    dillonOutrage:
      'THIRTY-FIVE DOLLARS for half a gram of dried flower whiskers?! It weighs less than a postcard stamp! ...Yet one pinch turns rice straight into Kether’s sunlight. Fine, my kitchen deserves a tiny miracle.',
    quote: {
      text: 'Never did the eye see the sun unless it had first become sunlike.',
      author: 'Plotinus',
      source: 'Enneads, I.6.9'
    },
    aspects: { fascination: 1, silence: 1 }
  },
  {
    id: 'prod_spruce_tip_oxymel',
    name: 'Wild Algonquin Spruce-Tip & Raw Apple Oxymel (200ml)',
    priceTag: '$36.50',
    chickenPrice: 2,
    description:
      'Bright spring evergreen shoots macerated in raw orchard cider vinegar and wildflower honey until sharp as mountain wind.',
    dillonOutrage:
      'THIRTY-SIX FIFTY for pickled pine needles in vinegar?! My ancestors survived winter on boiled turnips and nobody charged apothecary rates! ...Wait—one spoonful clears three days of wool dust from my throat? Hand it over.',
    quote: {
      text: 'Every day is a journey, and the journey itself is home.',
      author: 'Matsuo Bashō',
      source: 'Oku no Hosomichi (1702)'
    },
    aspects: { fluid: 1, fascination: 1 }
  },
  {
    id: 'prod_cloud_ear_truffle',
    name: 'Oak-Log Cloud-Ear & Morel Broth Medley (90g Linen Sack)',
    priceTag: '$39.00',
    chickenPrice: 2,
    description:
      'Velvety dark woodland mushrooms air-dried over birch embers and tied inside unbleached linen with a hand-stamped lotus seal.',
    dillonOutrage:
      'THIRTY-NINE DOLLARS for ninety grams of dried tree-ears in a miniature pillowcase?! This city is completely unhinged! ...Wait—if I soak two in hot water with ginger while reading Oswald Wirth, that’s basically heaven. Ring it up.',
    quote: {
      text: 'Have you eaten your rice gruel? Then go wash your bowl.',
      author: 'Zhaozhou Congshen (Jōshū)',
      source: 'The Gateless Gate (Mumonkan), Case 7'
    },
    aspects: { matter: 1, silence: 1 }
  },
  {
    id: 'prod_blood_orange_confit',
    name: 'Etna-Soil Blood Orange Marmalade (180g Wax-Dipped Jar)',
    priceTag: '$41.50',
    chickenPrice: 3,
    description:
      'Ruby citrus slices cooked slowly with whole cardamom pods until every spoonful glows like stained glass in St. James Nave.',
    dillonOutrage:
      'FORTY-ONE FIFTY for marmalade?! We are already walking through ankle-deep red liquid for free outside and they’re charging forty-one fifty for red jam?! ...Wait, there’s whole cardamom pods floating inside? Oh, damn it. Sold.',
    quote: {
      text: 'I am the flame that burns in every heart of man, and in the core of every star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, II:6'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'prod_solar_pistachio_butter',
    name: 'Cold-Pressed Emerald Bronte Pistachio Spread (140g Jar)',
    priceTag: '$43.00',
    chickenPrice: 3,
    description:
      'Vivid green nuts ground slowly under marble rollers into silky emerald cream that makes ordinary peanut butter look ashamed.',
    dillonOutrage:
      'FORTY-THREE DOLLARS for nut paste?! Who spends forty-three bucks on emerald toast spread?! That’s two hardcover books! ...Wait—did you say zero palm oil, purely toasted green nuts? Don’t look at me, just take the drumsticks.',
    quote: {
      text: '‘I have done that,’ says my memory. ‘I cannot have done that,’ says my pride, and remains inexorable. Eventually—memory yields.',
      author: 'Friedrich Knee-Ache',
      source: 'Beyond Good and Evil (1886), §68'
    },
    aspects: { fascination: 2 }
  },
  {
    id: 'prod_hermetic_raw_cacao',
    name: 'Single-Estate Stone-Tempered Ceremonial Cacao Disks (200g)',
    priceTag: '$44.50',
    chickenPrice: 3,
    description:
      'Dark, unroasted cacao tablets stamped with solar concentric rings, ready to melt into hot oat milk before dawn.',
    dillonOutrage:
      'FORTY-FOUR FIFTY for unsweetened chocolate pucks?! They didn’t even put sugar in it! I’m paying luxury surcharge for bitterness! ...Though whipped hot with a pinch of cayenne at 3:33 AM it does feel like a solar sacrament. Sold.',
    quote: {
      text: 'That which is below is like that which is above, and that which is above is like that which is below, to accomplish the miracles of the one thing.',
      author: 'Hermes Trismegistus',
      source: 'Tabula Smaragdina (The Emerald Tablet)'
    },
    aspects: { fluid: 1, fascination: 1 }
  },
  {
    id: 'prod_aged_white_tea_cake',
    name: 'Moonlight-Withered Seven-Year White Tea Mini-Cake (100g)',
    priceTag: '$46.00',
    chickenPrice: 3,
    description:
      'Silver-bud tea leaves compressed softly without steaming and aged seven winters until their brew tastes of wildflower honey and dry cedar.',
    dillonOutrage:
      'FORTY-SIX DOLLARS for a hockey puck of dried leaves?! Forty-six dollars!! I don’t even own a teapot that isn’t chipped! ...Wait—this would be the exact tea I’d brew customers in my bookstore one day. Fine. Consider it business research.',
    quote: {
      text: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:44'
    },
    aspects: { will: 2 }
  },
  {
    id: 'prod_ambergris_buckwheat_honey',
    name: 'Unfiltered Midnight Buckwheat & Wild Thyme Comb Honey (250g)',
    priceTag: '$48.00',
    chickenPrice: 3,
    description:
      'Heavy, molasses-dark comb honey harvested once at late-autumn frost, thick enough to hold a silver spoon upright.',
    dillonOutrage:
      'FORTY-EIGHT DOLLARS?! FORTY-EIGHT ACTUAL DOLLARS FOR BEE SPIT?! That is pure moral decadence! That is the fall of the Old Aeon in a hexagon! ...Look how dark and velvety the comb is though. Give me the jar before I regain my senses.',
    quote: {
      text: 'If we have our own why of life, we shall get along with almost any how.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols (1889), "Maxims and Arrows" §12'
    },
    aspects: { matter: 1, will: 1 }
  },
  {
    id: 'prod_candlelit_kohlrabi',
    name: 'Candlelit Purple Kohlrabi Globes (Two Bulbs in Wax Twine)',
    priceTag: '$18.00',
    chickenPrice: 1,
    description:
      'Crisp violet stem bulbs grown in quiet cedar cold frames so every slice crunches like fresh autumn frost.',
    dillonOutrage:
      'EIGHTEEN DOLLARS for two purple turnip spaceships?! They literally look like Victorian doorknobs! ...Okay, sliced raw with salt they actually snap like green apples. Put them in my tote.',
    quote: {
      text: 'The obstacle to action advances action. What stands in the way becomes the way.',
      author: 'Marcus Aurelius',
      source: 'Meditations, Book V.20'
    },
    aspects: { matter: 1, will: 1 }
  },
  {
    id: 'prod_mist_fed_watercress',
    name: 'Lake Mist Harvested Peppery Watercress (60g Linen Wrap)',
    priceTag: '$19.50',
    chickenPrice: 1,
    description:
      'Bright emerald leaves rinsed in cold limestone spring water and wrapped in unbleached damp cloth for sharp midnight clarity.',
    dillonOutrage:
      'NINETEEN FIFTY for a damp handkerchief full of peppery pond leaves?! Sixty grams barely fills a teacup! ...Wait, one bite wakes up my whole nose faster than cold harbour wind. Sold.',
    quote: {
      text: 'Silence is the equilibrium of Perfection.',
      author: 'Aleister Crowley',
      source: 'Magick in Theory and Practice'
    },
    aspects: { silence: 1, fluid: 1 }
  },
  {
    id: 'prod_heirloom_sunchokes',
    name: 'Escarpment Clay Jerusalem Artichokes (Five Knobby Roots)',
    priceTag: '$21.00',
    chickenPrice: 1,
    description:
      'Nutty golden tubers dug after the first October chill so their starches turn sweet as roasted chestnuts.',
    dillonOutrage:
      'TWENTY ONE DOLLARS for five lumpy roots still wearing Ontario clay?! They look like tiny angry ginger fists! ...Fine, roasted with thyme and olive oil they do taste like autumn heaven.',
    quote: {
      text: 'Nature loves to hide.',
      author: 'Heraclitus',
      source: 'Fragment B123'
    },
    aspects: { matter: 2 }
  },
  {
    id: 'prod_smoked_dulse_flakes',
    name: 'Driftwood Smoked Atlantic Dulse Flakes (55g Cork Jar)',
    priceTag: '$22.50',
    chickenPrice: 1,
    description:
      'Burgundy sea vegetables dried gently over cedar embers until savory enough to turn plain oat broth into coastal comfort.',
    dillonOutrage:
      'TWENTY TWO FIFTY for smoky purple seaweed in a spice bottle?! Fifty five grams of dried tide! ...Wait, a pinch over hot potato soup really does taste like a warm harbour fire. Sold.',
    quote: {
      text: 'All things flow, nothing abides.',
      author: 'Heraclitus',
      source: 'Plato, Cratylus 402a'
    },
    aspects: { fluid: 2 }
  },
  {
    id: 'prod_violet_artichoke',
    name: 'Dew Brushed Violet Globe Artichokes (Two Stems)',
    priceTag: '$24.50',
    chickenPrice: 1,
    description:
      'Tightly petalled purple thistles trimmed by hand and tied with hemp cord for slow contemplative steaming.',
    dillonOutrage:
      'TWENTY FOUR FIFTY for two giant ornamental thistles?! Half the weight is tough leaves you scrape with your teeth! ...Still, peeling down to the warm tender heart feels strangely Qabalistic. Wrap them up.',
    quote: {
      text: 'Know thyself.',
      author: 'Delphic Maxim',
      source: 'Temple of Apollo at Delphi'
    },
    aspects: { silence: 1, matter: 1 }
  },
  {
    id: 'prod_roasted_chestnut_flour',
    name: 'Stone Milled Sweet Chestnut Flour (250g Paper Sack)',
    priceTag: '$26.00',
    chickenPrice: 2,
    description:
      'Pale caramel woodland nut flour ground cool and slow for tender midnight griddle cakes and warm porridge.',
    dillonOutrage:
      'TWENTY SIX DOLLARS for a tiny sack of nut dust?! I can buy four paperbacks on Spadina for twenty six dollars! ...Hold on, it smells like warm toasted waffles inside a cedar forest. Give me the sack.',
    quote: {
      text: 'He who has a why to live for can bear almost any how.',
      author: 'Friedrich Knee-Ache',
      source: 'Twilight of the Idols (1889), "Maxims and Arrows" §12'
    },
    aspects: { matter: 1, will: 1 }
  },
  {
    id: 'prod_pickled_walnuts',
    name: 'Spiced Black Green Walnut Preserve (220g Amber Jar)',
    priceTag: '$29.00',
    chickenPrice: 2,
    description:
      'Whole June walnuts brined with clove, allspice, and dark malt vinegar until velvety black and sharp enough for aged cheddar.',
    dillonOutrage:
      'TWENTY NINE DOLLARS for pickled unripe tree nuts?! Who even decides to brine a whole shell in June?! ...Wait, one slice beside sharp cheese and rye bread is pure Victorian mystery. Ring it up.',
    quote: {
      text: 'The word of Sin is Restriction.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:41'
    },
    aspects: { fascination: 1, matter: 1 }
  },
  {
    id: 'prod_white_pine_tea',
    name: 'Hand Snipped Northern White Pine Needle Tea (70g Tin)',
    priceTag: '$31.00',
    chickenPrice: 2,
    description:
      'Bright citrus green needles dried in cedar trays so every steeped cup smells cleanly of frost and dry northern ridges.',
    dillonOutrage:
      'THIRTY ONE DOLLARS for dried evergreen needles in a tin?! There are pine trees outside High Park handing these out for free! ...Okay, steeped hot it tastes like lemon snow and quiet mornings. Sold.',
    quote: {
      text: 'The pine tree is green on the north side and green on the south side.',
      author: 'Chan Saying',
      source: 'Zenrin Kushu'
    },
    aspects: { silence: 2 }
  },
  {
    id: 'prod_fermented_black_garlic',
    name: 'Sixty Day Cellar Aged Black Garlic Bulbs (Three Heads)',
    priceTag: '$34.00',
    chickenPrice: 2,
    description:
      'Slowly caramelized heirloom garlic bulbs mellowed inside warm stoneware crocks until soft, balsamic, and sweet as figs.',
    dillonOutrage:
      'THIRTY FOUR DOLLARS for three bulbs of burnt looking garlic?! That is over eleven dollars a head! ...Wait, one clove melts on warm toast like savory plum jam. Take my poultry tokens immediately.',
    quote: {
      text: 'Success is thy proof.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, III:42'
    },
    aspects: { fascination: 1, will: 1 }
  },
  {
    id: 'prod_rosehip_molasses',
    name: 'Wild Hedgerow Rosehip & Cardamom Syrup (180ml Bottle)',
    priceTag: '$37.00',
    chickenPrice: 2,
    description:
      'Tart ruby autumn berries simmered patiently with crushed green cardamom pods for stirring into hot evening tea.',
    dillonOutrage:
      'THIRTY SEVEN DOLLARS for a tiny bottle of tart shrub syrup?! I swear Kensington puts a brass cork in anything and triples the decimal! ...Still, one spoonful in black tea would make my future bookstore famous. Sold.',
    quote: {
      text: 'Love is the law, love under will.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:57'
    },
    aspects: { fluid: 1, fascination: 1 }
  },
  {
    id: 'prod_heirloom_chanterelles',
    name: 'Moss Brushed Golden Chanterelle Basket (120g Birch Box)',
    priceTag: '$40.00',
    chickenPrice: 3,
    description:
      'Apricot scented wild woodland mushrooms packed dry inside woven birch bark so not one delicate gill bruises on the walk home.',
    dillonOutrage:
      'FORTY DOLLARS for a handful of yellow forest umbrellas?! Forty actual dollars for fungi in a tiny birch basket! ...Wait, they genuinely smell like ripe apricots and wet pine moss. Fine, I surrender.',
    quote: {
      text: 'One must still have chaos in oneself to be able to give birth to a dancing star.',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §5'
    },
    aspects: { fascination: 1, silence: 1 }
  },
  {
    id: 'prod_cedar_smoked_maple',
    name: 'Late Run Dark Amber Maple & Smoked Ginger Nectar (250ml)',
    priceTag: '$45.00',
    chickenPrice: 3,
    description:
      'Deep final-week maple sap reduced over cedar coals and infused with candied root ginger until thick as dark amber varnish.',
    dillonOutrage:
      'FORTY FIVE DOLLARS for fancy maple syrup?! We live in Ontario, trees practically leak this into buckets! ...Hold on, warm ginger and cedar smoke in dark syrup over midnight oats? Wrap it tight so I do not drop it.',
    quote: {
      text: 'Every man and every woman is a star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:3'
    },
    aspects: { will: 2 }
  },
  {
    id: 'prod_tomato_consomme',
    name: 'Spadina Velvet Tomato Consomme (Clear Nightshade Broth)',
    priceTag: '$35.00',
    chickenPrice: 2,
    description:
      'Clarified tomato drip strained overnight through linen cheesecloth until every drop turns pale amber and fiercely sour.',
    dillonOutrage:
      'They strained all the colour out of a tomato and left behind pure concentrated sour tomato ghost! It looks like tea and tastes like an ambush. My morale just fell through the floorboards.',
    quote: {
      text: 'What is bitter to stand against today may be sweet to remember tomorrow, though not if it was tomato water.',
      author: 'Seneca (adapted)',
      source: 'Moral Epistles, Marginalia'
    },
    aspects: { silence: 1 },
    isTomato: true
  },
  {
    id: 'prod_tomato_focaccia',
    name: 'Charred Cherry-Tomato Focaccia Slab (Soggy Center Edition)',
    priceTag: '$31.00',
    chickenPrice: 2,
    description:
      'Thick olive oil flatbread studded with burst cherry tomatoes whose scalding watery cores have soaked the crumb from top to bottom.',
    dillonOutrage:
      'Poor innocent focaccia ruined by exploding little red water bombs! Every pocket of bread is soggy with tangy seed juice. I cannot believe I fell for the rosemary smell.',
    quote: {
      text: 'The belly has no ears, nor is it to be filled with fair words.',
      author: 'Plutarch',
      source: 'Life of Marcus Cato, Ch. 8'
    },
    aspects: { matter: 1 },
    isTomato: true
  },
  {
    id: 'prod_tomato_carpaccio',
    name: 'Crimson Heirloom Tomato Carpaccio (Thin Wet Rounds)',
    priceTag: '$42.00',
    chickenPrice: 3,
    description:
      'Paper-thin raw crimson tomato slices fanned over a chilled slate tile with flaky salt and glistening pools of seed liquid.',
    dillonOutrage:
      'FORTY-TWO DOLLARS for wet raw tomato coins on a cold rock?! It slid straight off the fork, slapped my chin with sour juice, and left me utterly miserable. Someone bring me a plain carrot right now.',
    quote: {
      text: 'Vanity of vanities, all is vanity.',
      author: 'Ecclesiastes',
      source: 'Ecclesiastes 1:2'
    },
    aspects: { fascination: 1 },
    isTomato: true
  }
];
