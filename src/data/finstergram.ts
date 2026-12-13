export interface FinstergramPost {
  id: string;
  handle: string;
  location: string;
  postedAgo: string;
  likes: number;
  caption: string;
  hashtags: string;
  topCommentAuthor: string;
  topComment: string;
  /** Inline nocturnal SVG illustration parameters for a unique black cat photo */
  scene: {
    bgTop: string;
    bgBottom: string;
    moonColor: string;
    eyeColor: string;
    pose: 'sitting' | 'loaf' | 'peeking' | 'perched' | 'stretching' | 'candle';
    prop: 'books' | 'candle' | 'rain' | 'window' | 'coffee' | 'tarot' | 'rooftop' | 'velvet';
    collarColor?: string;
    headTilt?: number;
  };
}

export const FINSTERGRAM_POSTS: readonly FinstergramPost[] = [
  {
    id: 'fg_01',
    handle: '@void_on_spadina',
    location: 'Spadina Bookstack, 3:14 AM',
    postedAgo: '4m ago',
    likes: 93,
    caption: 'Knocked three paperback editions of Nietzsche off the table. Felt cute, might stare into the Abyss later.',
    hashtags: '#VoidLife #DoWhatMeowWilt #BlackCatEnergy',
    topCommentAuthor: 'coalbucket',
    topComment: 'Notice the cat did not need a 400-page commentary to knock the book down.'
  ,
    scene: { bgTop: '#160d24', bgBottom: '#2b1224', moonColor: '#f5dfaa', eyeColor: '#ffd24c', pose: 'sitting', prop: 'books', collarColor: '#b82a3b', headTilt: -4 }
  },
  {
    id: 'fg_02',
    handle: '@bastet_of_queen_west',
    location: 'Wet Cobblestone Alley',
    postedAgo: '11m ago',
    likes: 156,
    caption: 'Refused to step in the crimson puddle. Demanded to be carried across the astral plane like an Egyptian deity.',
    hashtags: '#BastetApproved #NoWetPaws #NocturnalLoaf',
    topCommentAuthor: 'dillon_m',
    topComment: 'Honestly smarter than me. My boots are ruined.'
  ,
    scene: { bgTop: '#110b1c', bgBottom: '#3c0f1b', moonColor: '#ffd699', eyeColor: '#7be396', pose: 'loaf', prop: 'rain', collarColor: '#e8bd68', headTilt: 3 }
  },
  {
    id: 'fg_03',
    handle: '@kensington_midnight_loaf',
    location: 'Overpriced Organic Crate',
    postedAgo: '19m ago',
    likes: 418,
    caption: 'Sleeping directly on top of the $24 biodynamic kale. Security tried to move me. Security blinked first.',
    hashtags: '#LoafOfTheAeon #KalePillow #ZeroRemorse',
    topCommentAuthor: 'finster_kater_93',
    topComment: 'The kale is worth $38 now. Artisanal cat hair.'
  ,
    scene: { bgTop: '#0d141c', bgBottom: '#1c2924', moonColor: '#dce8ff', eyeColor: '#ffbe4f', pose: 'loaf', prop: 'velvet', headTilt: 0 }
  },
  {
    id: 'fg_04',
    handle: '@abyss_purrs_back',
    location: 'Candlelit Windowsill',
    postedAgo: '27m ago',
    likes: 210,
    caption: 'If you gaze long into a black cat, the black cat gazes also into you, and expects wet food at 4 AM.',
    hashtags: '#StareIntoTheVoid #FinsterGram #MidnightSnack',
    topCommentAuthor: 'immanual_cant',
    topComment: 'The feline-in-itself remains noumenal until the tin opener clicks.'
  ,
    scene: { bgTop: '#1a0e22', bgBottom: '#311a14', moonColor: '#ffcf75', eyeColor: '#ffe066', pose: 'candle', prop: 'candle', collarColor: '#d9a441', headTilt: 5 }
  },
  {
    id: 'fg_05',
    handle: '@dark_matter_beans',
    location: 'Velvet Armchair of Doom',
    postedAgo: '36m ago',
    likes: 333,
    caption: 'Everyone says I am a shadow until I open two giant yellow lanterns in the dark hallway.',
    hashtags: '#EyesInTheDark #ToeBeans #GothicPurr',
    topCommentAuthor: 'void_on_spadina',
    topComment: 'Classic jump-scare technique. 10/10.'
  ,
    scene: { bgTop: '#0c0916', bgBottom: '#261028', moonColor: '#e8d8ff', eyeColor: '#ffdd44', pose: 'peeking', prop: 'velvet', headTilt: -6 }
  },
  {
    id: 'fg_06',
    handle: '@finster_kater_93',
    location: 'Toronno Thelema Coaster Table',
    postedAgo: '48m ago',
    likes: 93,
    caption: 'Six guys named Darron and Dorron argued about the Aeon for two hours. I sat on the only clean tarot cloth.',
    hashtags: '#EveryCatIsAStar #93Meow #VelvetCloth',
    topCommentAuthor: 'darron_not_dorron',
    topComment: 'Actually the cat sitting on Atu XVI proves my thesis about verticality!'
  ,
    scene: { bgTop: '#140c1f', bgBottom: '#2e1620', moonColor: '#f2c882', eyeColor: '#76e8b8', pose: 'sitting', prop: 'tarot', collarColor: '#9b59b6', headTilt: 2 }
  },
  {
    id: 'fg_07',
    handle: '@gargoyle_intern',
    location: 'Gothic Spire Ledge',
    postedAgo: '1h ago',
    likes: 512,
    caption: 'Day 14 pretending to be a carved limestone gargoyle. Nobody has noticed. Rent is $0.',
    hashtags: '#GargoyleCore #CathedralCat #NocturnalVibes',
    topCommentAuthor: 'spadina_pigeon',
    topComment: 'I noticed. I am keeping my distance.'
  ,
    scene: { bgTop: '#0b0c1c', bgBottom: '#1c1830', moonColor: '#fff0c2', eyeColor: '#ffaa33', pose: 'perched', prop: 'rooftop', headTilt: 0 }
  },
  {
    id: 'fg_08',
    handle: '@wizard_sleeve_napper',
    location: 'Spadina Overgarment Pile',
    postedAgo: '1h ago',
    likes: 184,
    caption: 'Found 40 freshly sewn black wizard robes. Covered every single one in one mysterious white whisker.',
    hashtags: '#TailorNightmare #BlackOnBlack #NapMagick',
    topCommentAuthor: 'dillon_m',
    topComment: 'So THAT is why the supervisor glared at me on Tuesday.'
  ,
    scene: { bgTop: '#130d1e', bgBottom: '#21152b', moonColor: '#e0c7ff', eyeColor: '#ffd95e', pose: 'stretching', prop: 'velvet', collarColor: '#d94352', headTilt: -3 }
  },
  {
    id: 'fg_09',
    handle: '@espresso_hex_cat',
    location: 'Queen West Late Cafe',
    postedAgo: '2h ago',
    likes: 277,
    caption: 'Sniffed the oat-milk cortado. Judged the barista. Left a single muddy pawprint on an unpaid poetry zine.',
    hashtags: '#CafeVoid #JudgementalFeline #MidnightRoast',
    topCommentAuthor: 'barista_at_3am',
    topComment: 'He comes in every night and never tips.'
  ,
    scene: { bgTop: '#19101a', bgBottom: '#331c18', moonColor: '#ffe2a8', eyeColor: '#8df0a8', pose: 'sitting', prop: 'coffee', collarColor: '#c9a35d', headTilt: 6 }
  },
  {
    id: 'fg_10',
    handle: '@sephirah_meowkuth',
    location: 'Tree of Life Lower Branch',
    postedAgo: '2h ago',
    likes: 666,
    caption: 'Climbed from Malkuth to Yesod. Got bored. Demanded to be rescued by fire department.',
    hashtags: '#TreeOfLife #MalkuthLoaf #QabalisticZoomies',
    topCommentAuthor: 'coalbucket',
    topComment: 'Finally, an honest ascent of the Tree.'
  ,
    scene: { bgTop: '#0f1022', bgBottom: '#23142d', moonColor: '#ffe9b3', eyeColor: '#ffcf40', pose: 'perched', prop: 'window', collarColor: '#e8bd68', headTilt: -5 }
  },
  {
    id: 'fg_11',
    handle: '@obsidian_biscuits',
    location: 'Annex Porch Rain',
    postedAgo: '3h ago',
    likes: 204,
    caption: 'Making nocturnal biscuits on a damp wool coat. Zero thoughts, only quiet thunder and purring.',
    hashtags: '#BiscuitAlchemy #RainyNightCat #SoftVoid',
    topCommentAuthor: 'void_on_spadina',
    topComment: 'Certified master baker.'
  ,
    scene: { bgTop: '#0d1120', bgBottom: '#1c182c', moonColor: '#d4e2ff', eyeColor: '#ffdd66', pose: 'loaf', prop: 'rain', headTilt: 2 }
  },
  {
    id: 'fg_12',
    handle: '@librarian_of_shadows',
    location: 'Secondhand Esoterica Shelf',
    postedAgo: '4h ago',
    likes: 389,
    caption: 'Curled up inside the "Rare Occult First Editions" crate. If you want the book, you must solve my purr riddle.',
    hashtags: '#BookstoreCat #StillNoOwnBookstore #ShelfGuardian',
    topCommentAuthor: 'dillon_m',
    topComment: 'One day my own bookstore will have three of you.'
  ,
    scene: { bgTop: '#170e1d', bgBottom: '#2c1b18', moonColor: '#f5d48c', eyeColor: '#7be396', pose: 'peeking', prop: 'books', collarColor: '#e8bd68', headTilt: 4 }
  },
  {
    id: 'fg_13',
    handle: '@mesmer_whiskers',
    location: 'Hypnotist Parlour Rug',
    postedAgo: '5h ago',
    likes: 142,
    caption: 'Humans argue whether Crowley was a hypnotist. Meanwhile I stare at a closed door for 4 seconds and a human opens it.',
    hashtags: '#AnimalMagnetism #FelineHypnosis #OpenTheDoor',
    topCommentAuthor: 'franz_mesmer_fan',
    topComment: 'Undeniable magnetic fluid.'
  ,
    scene: { bgTop: '#120a1f', bgBottom: '#2b1024', moonColor: '#f7dfa8', eyeColor: '#ffe04a', pose: 'sitting', prop: 'candle', collarColor: '#b82a3b', headTilt: -2 }
  },
  {
    id: 'fg_14',
    handle: '@midnight_drumstick_thief',
    location: 'Back Alley Behind Produce',
    postedAgo: '6h ago',
    likes: 491,
    caption: 'Found an unfeathered chicken piece sitting in the fog. Did not question the economy. Ate it.',
    hashtags: '#PrimaMateria #MidnightPoultry #AlleyRoyalty',
    topCommentAuthor: 'kensington_midnight_loaf',
    topComment: 'That was worth $14 CAD!!'
  ,
    scene: { bgTop: '#0d0c18', bgBottom: '#2a131c', moonColor: '#ffe0a3', eyeColor: '#ffbe3d', pose: 'stretching', prop: 'rooftop', headTilt: 5 }
  },
  {
    id: 'fg_15',
    handle: '@spadina_510_stowaway',
    location: '510 Streetcar Warm Vent',
    postedAgo: '7h ago',
    likes: 348,
    caption: 'Boarded the 510 at Dundas without tapping a fare card. The driver nodded once and turned the floor heater up.',
    hashtags: '#TransitVoid #WarmPaws #NoFarePaid',
    topCommentAuthor: '501_night_driver',
    topComment: 'He sits nicer than half the Bay Street commuters.'
  ,
    scene: { bgTop: '#120e21', bgBottom: '#2b1420', moonColor: '#ffe3a8', eyeColor: '#ffd24c', pose: 'loaf', prop: 'window', collarColor: '#d94352', headTilt: -3 }
  },
  {
    id: 'fg_16',
    handle: '@lake_aleister_sentinel',
    location: 'Harbourfront Mist Pier',
    postedAgo: '7h ago',
    likes: 294,
    caption: 'Staring across black water into the fog until a small fish voluntarily reconsiders its life choices.',
    hashtags: '#LakeAleister #PierLoaf #HarbourMist',
    topCommentAuthor: 'dillon_m',
    topComment: 'That cat has better posture in harbour fog than I do.'
  ,
    scene: { bgTop: '#091420', bgBottom: '#162738', moonColor: '#d6ecff', eyeColor: '#78e6b4', pose: 'perched', prop: 'rain', headTilt: 2 }
  },
  {
    id: 'fg_17',
    handle: '@chalk_smudge_magus',
    location: 'Rush Lane Brick Wall',
    postedAgo: '8h ago',
    likes: 412,
    caption: 'Rolled through someone’s freshly chalked 0 = 2 equation. I am now grey on one side and mathematically undefined.',
    hashtags: '#AlleyChalk #ZeroEqualsMeow #DustyVoid',
    topCommentAuthor: 'void_on_spadina',
    topComment: 'Dusty shoulders are high fashion on Queen West.'
  ,
    scene: { bgTop: '#15101e', bgBottom: '#2c1c28', moonColor: '#f5e1b8', eyeColor: '#ffcf48', pose: 'stretching', prop: 'rooftop', collarColor: '#e8bd68', headTilt: -5 }
  },
  {
    id: 'fg_18',
    handle: '@malachi_bobbin_inspector',
    location: 'Spadina Garment Cutting Table',
    postedAgo: '8h ago',
    likes: 231,
    caption: 'Sat directly on Foreman Malachi’s midnight shift clipboard. Production of black wizard cuffs fell to zero. You are welcome.',
    hashtags: '#SolidarityLoaf #ZeroHoursSewed #SpadinaCat',
    topCommentAuthor: 'dillon_m',
    topComment: 'Hero of the garment district.'
  ,
    scene: { bgTop: '#140c1a', bgBottom: '#2d1522', moonColor: '#f2d6a2', eyeColor: '#ffe066', pose: 'loaf', prop: 'velvet', collarColor: '#9c2758', headTilt: 1 }
  },
  {
    id: 'fg_19',
    handle: '@osgoode_pillar_judge',
    location: 'Osgoode Iron Fence',
    postedAgo: '9h ago',
    likes: 509,
    caption: 'Weighed a passing lawyer’s briefcase against a pigeon feather. Verdict: briefcase too heavy, feather dismissed.',
    hashtags: '#AtuVIII #OsgoodeCat #BalancedBeans',
    topCommentAuthor: 'gargoyle_intern',
    topComment: 'Clean ruling. No notes.'
  ,
    scene: { bgTop: '#0f101d', bgBottom: '#201a30', moonColor: '#fff0cc', eyeColor: '#7be396', pose: 'perched', prop: 'window', headTilt: 0 }
  },
  {
    id: 'fg_20',
    handle: '@turnip_crate_sovereign',
    location: 'Augusta Organic Awning',
    postedAgo: '9h ago',
    likes: 318,
    caption: 'Guarding $19 heirloom turnips from raccoons. My hourly fee is two chin scratches and one respectful bow.',
    hashtags: '#KensingtonWatch #OrganicSecurity #MidnightPaw',
    topCommentAuthor: 'kensington_midnight_loaf',
    topComment: 'Union rate is three chin scratches after 2 AM.'
  ,
    scene: { bgTop: '#0e161a', bgBottom: '#1c2b22', moonColor: '#e4f0d8', eyeColor: '#ffd452', pose: 'sitting', prop: 'rain', collarColor: '#68b892', headTilt: 4 }
  },
  {
    id: 'fg_21',
    handle: '@payphone_booth_phantom',
    location: 'Queen & Bathurst Booth',
    postedAgo: '10h ago',
    likes: 267,
    caption: 'The payphone rang at 3:03 AM. I tapped the receiver off the hook, stared into the mouthpiece, and breathed loudly.',
    hashtags: '#WrongNumberVoid #PayphoneCat #MidnightCall',
    topCommentAuthor: 'coalbucket',
    topComment: 'Still a more coherent phone call than most of Toronno.'
  ,
    scene: { bgTop: '#0c1220', bgBottom: '#1b2436', moonColor: '#cfe4ff', eyeColor: '#ffe04a', pose: 'peeking', prop: 'window', headTilt: -4 }
  },
  {
    id: 'fg_22',
    handle: '@radiator_toast_club',
    location: 'Annex Cast-Iron Heater',
    postedAgo: '10h ago',
    likes: 615,
    caption: 'Flattened myself across three radiator fins until my fur smelled like hot library dust and roasted chestnuts.',
    hashtags: '#CastIronNap #WarmVoid #AnnexNights',
    topCommentAuthor: 'obsidian_biscuits',
    topComment: 'Peak thermal alchemy.'
  ,
    scene: { bgTop: '#1c1018', bgBottom: '#381b14', moonColor: '#ffcf86', eyeColor: '#ffaa33', pose: 'loaf', prop: 'candle', collarColor: '#d9a441', headTilt: 3 }
  },
  {
    id: 'fg_23',
    handle: '@liber_777_napper',
    location: 'Open Reference Table',
    postedAgo: '11h ago',
    likes: 393,
    caption: 'Humans keep looking up Hebrew letters in Column II. I simply lie across Columns I through XL until everyone gives up.',
    hashtags: '#Liber777 #TableCat #CorrespondenceNap',
    topCommentAuthor: 'librarian_of_shadows',
    topComment: 'Valid method of study.'
  ,
    scene: { bgTop: '#150d20', bgBottom: '#2d1822', moonColor: '#f5dfaa', eyeColor: '#8df0a8', pose: 'loaf', prop: 'books', headTilt: -2 }
  },
  {
    id: 'fg_24',
    handle: '@distillery_kiln_ember',
    location: 'Warm Cobblestone Kiln',
    postedAgo: '11h ago',
    likes: 444,
    caption: 'Shared a brick ledge with a mild-mannered dragon who smelled of clove smoke. Neither of us spoke. Best evening all month.',
    hashtags: '#DistilleryCat #WarmBricks #SilentFriends',
    topCommentAuthor: 'abyss_purrs_back',
    topComment: 'Dragons make terrific space heaters.'
  ,
    scene: { bgTop: '#1d0d16', bgBottom: '#3d1912', moonColor: '#ffd480', eyeColor: '#ffe055', pose: 'sitting', prop: 'candle', collarColor: '#d94352', headTilt: 2 }
  },
  {
    id: 'fg_25',
    handle: '@peppermint_counter_cat',
    location: 'Spadina Bookshop Register',
    postedAgo: '12h ago',
    likes: 528,
    caption: 'Supervised four book purchases and batted one complimentary peppermint neatly across the oak counter.',
    hashtags: '#BookshopBoss #PeppermintDuty #QuietPages',
    topCommentAuthor: 'dillon_m',
    topComment: 'Saving a stool by the window for you when my lease works out.'
  ,
    scene: { bgTop: '#16101c', bgBottom: '#2f1e18', moonColor: '#f8e0a4', eyeColor: '#7be396', pose: 'sitting', prop: 'books', collarColor: '#e8bd68', headTilt: -3 }
  },
  {
    id: 'fg_26',
    handle: '@union_crypt_commuter',
    location: 'Union Vault Archway',
    postedAgo: '12h ago',
    likes: 289,
    caption: 'Missed the 12:40 train on purpose so I could inspect an echo under Platform 4. Echo checked out fine.',
    hashtags: '#UnionVault #PlatformCat #NoRush',
    topCommentAuthor: 'spadina_510_stowaway',
    topComment: 'Never run for steel. Another one always comes.'
  ,
    scene: { bgTop: '#0d0e1a', bgBottom: '#201829', moonColor: '#e2d8ff', eyeColor: '#ffd24c', pose: 'perched', prop: 'rooftop', headTilt: 5 }
  },
  {
    id: 'fg_27',
    handle: '@velvet_curtain_climber',
    location: 'Parlour Drape Rod',
    postedAgo: '13h ago',
    likes: 374,
    caption: 'Ascended the plum velvet drapes during a very serious hypnosis demonstration. Everyone immediately forgot the pendulum and watched me.',
    hashtags: '#TrueFascination #CurtainAscent #MesmerCat',
    topCommentAuthor: 'mesmer_whiskers',
    topComment: 'Higher magnetism than any brass rod.'
  ,
    scene: { bgTop: '#180c24', bgBottom: '#33122b', moonColor: '#f0d4ff', eyeColor: '#ffdd44', pose: 'perched', prop: 'velvet', collarColor: '#b82a3b', headTilt: -6 }
  },
  {
    id: 'fg_28',
    handle: '@am930_antenna_void',
    location: 'Tin Shed Roofline',
    postedAgo: '13h ago',
    likes: 256,
    caption: 'Whenever I twitch my left ear toward Lake Aleister, the pirate radio signal clears up by 40 percent.',
    hashtags: '#AM930 #CatAntenna #MidnightStatic',
    topCommentAuthor: 'espresso_hex_cat',
    topComment: 'Please point toward Kensington, the soup report was breaking up.'
  ,
    scene: { bgTop: '#0b101c', bgBottom: '#1c2432', moonColor: '#d9ecff', eyeColor: '#8df0a8', pose: 'sitting', prop: 'rooftop', headTilt: 6 }
  },
  {
    id: 'fg_29',
    handle: '@rabbit_mod_nemesis',
    location: 'Glowing Phone Screen',
    postedAgo: '14h ago',
    likes: 602,
    caption: 'Walked once across Dillon’s phone and somehow got him banned from r/zen three additional times in 0.002 seconds.',
    hashtags: '#CodeOfMisconduct #PawPost #BannedFromZen',
    topCommentAuthor: 'dillon_m',
    topComment: 'Honestly your post was clearer than mine.'
  ,
    scene: { bgTop: '#160c1d', bgBottom: '#30141c', moonColor: '#ffd699', eyeColor: '#ffbe4f', pose: 'peeking', prop: 'tarot', collarColor: '#e85d3f', headTilt: 3 }
  },
  {
    id: 'fg_30',
    handle: '@queens_park_acorn_lord',
    location: 'Sephirotic Elm Branch',
    postedAgo: '14h ago',
    likes: 341,
    caption: 'Watched ten luminous spheres flicker over Queen’s Park. Decided a falling oak leaf was still more urgent.',
    hashtags: '#QueensParkVoid #Priorities #LeafHunter',
    topCommentAuthor: 'sephirah_meowkuth',
    topComment: 'Leaves move. Spheres just glow.'
  ,
    scene: { bgTop: '#0f1322', bgBottom: '#1d2722', moonColor: '#fff2be', eyeColor: '#ffd24c', pose: 'stretching', prop: 'window', headTilt: -4 }
  },
  {
    id: 'fg_31',
    handle: '@cortado_foam_critic',
    location: 'Dundas West Marble Table',
    postedAgo: '15h ago',
    likes: 218,
    caption: 'Batted a ceramic spoon onto the tile solely to test whether the acoustics matched a 19th century parlour. Result: adequate.',
    hashtags: '#SpoonTest #CafeCat #DryCritic',
    topCommentAuthor: 'espresso_hex_cat',
    topComment: 'Try the sugar bowl next.'
  ,
    scene: { bgTop: '#1a111a', bgBottom: '#331d19', moonColor: '#ffe0a8', eyeColor: '#76e8b8', pose: 'sitting', prop: 'coffee', collarColor: '#c9a35d', headTilt: 5 }
  },
  {
    id: 'fg_32',
    handle: '@tarot_cloth_napper',
    location: 'Candlelit Reading Table',
    postedAgo: '15h ago',
    likes: 477,
    caption: 'Someone laid out a grand 10-card spread to discover their destiny. I curled directly over Future Outcome and fell asleep.',
    hashtags: '#DestinyBlocked #TarotLoaf #PurrOracle',
    topCommentAuthor: 'finster_kater_93',
    topComment: 'The real future outcome is always a nap.'
  ,
    scene: { bgTop: '#130b1e', bgBottom: '#291529', moonColor: '#f5d48c', eyeColor: '#ffe066', pose: 'loaf', prop: 'tarot', collarColor: '#9b59b6', headTilt: 0 }
  },
  {
    id: 'fg_33',
    handle: '@bay_street_puddle_monarch',
    location: 'King & Bay Stone Step',
    postedAgo: '16h ago',
    likes: 389,
    caption: 'Reflected in a crimson rain puddle outside a closed bank. My market cap is infinite and my overhead is zero.',
    hashtags: '#BayStreetVoid #ZeroDebtCat #NightReflection',
    topCommentAuthor: 'bastet_of_queen_west',
    topComment: 'Do not step in it, though.'
  ,
    scene: { bgTop: '#0e0b1a', bgBottom: '#35101b', moonColor: '#ffe4b5', eyeColor: '#ffcf40', pose: 'sitting', prop: 'rain', headTilt: -2 }
  },
  {
    id: 'fg_34',
    handle: '@riverdale_bridge_shadow',
    location: 'Don Ravine Parapet',
    postedAgo: '16h ago',
    likes: 312,
    caption: 'Counting passing streetcars from the stone viaduct while smelling wet cedar drift up from the valley.',
    hashtags: '#RiverdaleCat #CedarMist #ViaductWatch',
    topCommentAuthor: 'gargoyle_intern',
    topComment: 'Prime stonework over there.'
  ,
    scene: { bgTop: '#0b121c', bgBottom: '#1a252a', moonColor: '#dceeff', eyeColor: '#7be396', pose: 'perched', prop: 'rooftop', collarColor: '#4ea3d9', headTilt: 4 }
  },
  {
    id: 'fg_35',
    handle: '@pencil_margin_thief',
    location: 'Secondhand Folio Bin',
    postedAgo: '17h ago',
    likes: 274,
    caption: 'Stole a sharpened cedar pencil from a nervous occultist and hid it behind Volume II of The Equinox. Let him search.',
    hashtags: '#PencilBandit #QuietMischief #ShelfCat',
    topCommentAuthor: 'librarian_of_shadows',
    topComment: 'Good. He was underlining way too heavily.'
  ,
    scene: { bgTop: '#160e1c', bgBottom: '#2d1c17', moonColor: '#f7dfa8', eyeColor: '#ffbe3d', pose: 'peeking', prop: 'books', headTilt: -5 }
  },
  {
    id: 'fg_36',
    handle: '@beeswax_drip_watcher',
    location: 'Kensington Foundry Sill',
    postedAgo: '17h ago',
    likes: 365,
    caption: 'Mesmerized by a single brass candlestick for twenty minutes. Not hypnotized, simply conducting peer review.',
    hashtags: '#BeeswaxGlow #PeerReview #CandleCat',
    topCommentAuthor: 'abyss_purrs_back',
    topComment: 'Keep your whiskers three inches back.'
  ,
    scene: { bgTop: '#1a0f1f', bgBottom: '#331c12', moonColor: '#ffcf75', eyeColor: '#ffe04a', pose: 'candle', prop: 'candle', collarColor: '#e8bd68', headTilt: 2 }
  },
  {
    id: 'fg_37',
    handle: '@umbrella_awning_duke',
    location: 'Bloor Street Canvas Awning',
    postedAgo: '18h ago',
    likes: 298,
    caption: 'Drizzle tapping the canvas overhead while my paws stay completely dry. Humans pay $2,400 a month for less peace than this.',
    hashtags: '#DryPaws #AwningLife #MidnightRain',
    topCommentAuthor: 'obsidian_biscuits',
    topComment: 'Rent-controlled shelter.'
  ,
    scene: { bgTop: '#0c101e', bgBottom: '#1e192e', moonColor: '#d4e2ff', eyeColor: '#8df0a8', pose: 'loaf', prop: 'rain', headTilt: 1 }
  },
  {
    id: 'fg_38',
    handle: '@rooftop_hexagram_nap',
    location: 'Chinatown Slate Ledge',
    postedAgo: '18h ago',
    likes: 451,
    caption: 'Stretched into an acute triangle on warm slate tiles. Three astrologers below immediately began arguing about what aspect it formed.',
    hashtags: '#FelineGeometry #SlateNap #NightSky',
    topCommentAuthor: 'finster_kater_93',
    topComment: 'Clearly a grand trine in nap.'
  ,
    scene: { bgTop: '#0e0c1e', bgBottom: '#221730', moonColor: '#fff0c2', eyeColor: '#ffdd44', pose: 'stretching', prop: 'rooftop', collarColor: '#b82a3b', headTilt: -3 }
  },
  {
    id: 'fg_39',
    handle: '@chamomile_steam_ghost',
    location: 'Kitchen Windowsill',
    postedAgo: '19h ago',
    likes: 243,
    caption: 'Sniffed a mug of chamomile tea, recoiled dramatically, and sat next to it anyway for the warmth.',
    hashtags: '#TeaSkeptic #WarmMug #MidnightCat',
    topCommentAuthor: 'espresso_hex_cat',
    topComment: 'The cup is fine. The leaf water is questionable.'
  ,
    scene: { bgTop: '#15101c', bgBottom: '#2b1b1c', moonColor: '#f5dfaa', eyeColor: '#7be396', pose: 'sitting', prop: 'coffee', headTilt: 6 }
  },
  {
    id: 'fg_40',
    handle: '@rose_lantern_companion',
    location: 'Quiet Park Bench',
    postedAgo: '20h ago',
    likes: 588,
    caption: 'Sat quietly beside a warm rose-tinted lantern for an hour. Nobody lectured, nobody rushed, and the night felt light.',
    hashtags: '#QuietLantern #PeacefulVoid #ToronnoNight',
    topCommentAuthor: 'dillon_m',
    topComment: 'Best bench in the whole city.'
  ,
    scene: { bgTop: '#180d1d', bgBottom: '#331524', moonColor: '#ffdce5', eyeColor: '#ffe066', pose: 'loaf', prop: 'candle', collarColor: '#f2a7b8', headTilt: 0 }
  },
  {
    id: 'fg_41',
    handle: '@bathurst_viaduct_ears',
    location: 'Iron Bridge Girder',
    postedAgo: '21h ago',
    likes: 330,
    caption: 'Only my ears are visible above the stone parapet. Passersby think I am two small iron finials until I yawn.',
    hashtags: '#StealthVoid #BathurstBridge #TinyFinials',
    topCommentAuthor: 'dark_matter_beans',
    topComment: 'Impeccable camouflage.'
  ,
    scene: { bgTop: '#0a0c18', bgBottom: '#1c182c', moonColor: '#dce8ff', eyeColor: '#ffaa33', pose: 'peeking', prop: 'rooftop', headTilt: -2 }
  },
  {
    id: 'fg_42',
    handle: '@midnight_chapter_bookmark',
    location: 'Velvet Reading Chair',
    postedAgo: '22h ago',
    likes: 493,
    caption: 'Fell asleep with my chin resting on page 93. The reader is legally prohibited from turning the page until dawn.',
    hashtags: '#Page93 #BookmarkCat #DoNotDisturb',
    topCommentAuthor: 'coalbucket',
    topComment: 'Best excuse to close a book I have ever seen.'
  ,
    scene: { bgTop: '#140c1f', bgBottom: '#2d1424', moonColor: '#ffe6ad', eyeColor: '#ffd24c', pose: 'loaf', prop: 'books', collarColor: '#e8bd68', headTilt: 3 }
  }
] as const;

export type FinstergramFilterId = 'none' | 'noir_333' | 'velvet_crimson' | 'aleister_fog';

export interface FinstergramFilterMeta {
  id: FinstergramFilterId;
  label: string;
  cssFilter: string;
  tintOverlay: string;
}

export const FINSTERGRAM_FILTERS: readonly FinstergramFilterMeta[] = [
  {
    id: 'none',
    label: 'Raw Night',
    cssFilter: 'none',
    tintOverlay: ''
  },
  {
    id: 'noir_333',
    label: '3:33 AM Noir',
    cssFilter: 'grayscale(0.92) contrast(1.22) brightness(0.92)',
    tintOverlay: '<rect width="200" height="156" fill="rgba(16,20,38,0.22)"/>'
  },
  {
    id: 'velvet_crimson',
    label: 'Velvet Crimson',
    cssFilter: 'saturate(1.28) contrast(1.08)',
    tintOverlay: '<rect width="200" height="156" fill="rgba(148,22,48,0.28)"/>'
  },
  {
    id: 'aleister_fog',
    label: 'Lake Aleister Fog',
    cssFilter: 'saturate(0.75) brightness(1.04) contrast(0.92)',
    tintOverlay: '<rect width="200" height="156" fill="rgba(72,118,136,0.24)"/><ellipse cx="100" cy="148" rx="118" ry="26" fill="rgba(190,224,238,0.16)"/>'
  }
] as const;

export function renderFinstergramCatSVG(post: FinstergramPost, filterId: FinstergramFilterId = 'none'): string {
  const { bgTop, bgBottom, moonColor, eyeColor, pose, prop, collarColor, headTilt = 0 } = post.scene;
  const gradId = `fg_bg_${post.id}_${filterId}`;
  const filterMeta = FINSTERGRAM_FILTERS.find((f) => f.id === filterId) ?? FINSTERGRAM_FILTERS[0];

  let propSvg = '';
  if (prop === 'books') {
    propSvg = `
      <rect x="18" y="138" width="164" height="16" rx="2" fill="#3a1c28" stroke="#6d3a49" stroke-width="1"/>
      <rect x="26" y="122" width="148" height="16" rx="2" fill="#232c3d" stroke="#4d5d7a" stroke-width="1"/>
      <line x1="36" y1="130" x2="120" y2="130" stroke="#c9a35d" stroke-width="1" opacity="0.55"/>
    `;
  } else if (prop === 'candle') {
    propSvg = `
      <rect x="150" y="96" width="14" height="58" rx="2" fill="#d8cbb2"/>
      <ellipse cx="157" cy="86" rx="6" ry="11" fill="#ffae42" opacity="0.9"/>
      <ellipse cx="157" cy="88" rx="3" ry="6" fill="#fff6cc"/>
      <circle cx="157" cy="86" r="24" fill="#ffaa33" opacity="0.16"/>
    `;
  } else if (prop === 'rain') {
    propSvg = `
      <g stroke="#d94352" stroke-width="1.2" opacity="0.45">
        <line x1="25" y1="18" x2="18" y2="42"/><line x1="60" y1="10" x2="53" y2="34"/>
        <line x1="145" y1="16" x2="138" y2="40"/><line x1="176" y1="28" x2="169" y2="52"/>
        <line x1="38" y1="68" x2="31" y2="92"/><line x1="168" y1="74" x2="161" y2="98"/>
      </g>
      <ellipse cx="100" cy="148" rx="74" ry="12" fill="#5e1220" opacity="0.65"/>
    `;
  } else if (prop === 'tarot') {
    propSvg = `
      <rect x="22" y="132" width="32" height="20" rx="2" fill="#20142a" stroke="#e8bd68" stroke-width="1" transform="rotate(-12 38 142)"/>
      <rect x="144" y="130" width="32" height="20" rx="2" fill="#20142a" stroke="#e8bd68" stroke-width="1" transform="rotate(14 160 140)"/>
    `;
  } else if (prop === 'coffee') {
    propSvg = `
      <rect x="144" y="122" width="24" height="28" rx="4" fill="#d8cbb8"/>
      <path d="M168 128 C176 128 176 142 168 142" fill="none" stroke="#d8cbb8" stroke-width="3"/>
      <path d="M150 116 Q153 108 150 102 M158 114 Q161 106 158 99" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.45"/>
    `;
  } else if (prop === 'rooftop') {
    propSvg = `
      <polygon points="0,156 0,136 28,136 28,144 56,144 56,136 144,136 144,144 172,144 172,136 200,136 200,156" fill="#181524"/>
    `;
  } else if (prop === 'window') {
    propSvg = `
      <path d="M32 156 L32 62 Q100 10 168 62 L168 156" fill="none" stroke="#3c2f4d" stroke-width="5"/>
      <line x1="100" y1="22" x2="100" y2="156" stroke="#3c2f4d" stroke-width="2" opacity="0.5"/>
    `;
  } else {
    propSvg = `
      <rect x="0" y="132" width="200" height="28" fill="#3a1222" opacity="0.82"/>
      <line x1="0" y1="132" x2="200" y2="132" stroke="#9e3a52" stroke-width="1.5" opacity="0.6"/>
    `;
  }

  let bodySvg = '';
  let headX = 100;
  let headY = 76;
  if (pose === 'loaf') {
    headX = 96;
    headY = 92;
    bodySvg = `
      <ellipse cx="104" cy="122" rx="48" ry="24" fill="#09080e"/>
      <path d="M148 124 Q166 112 156 96" fill="none" stroke="#09080e" stroke-width="7" stroke-linecap="round"/>
    `;
  } else if (pose === 'peeking') {
    headX = 100;
    headY = 104;
    bodySvg = `
      <ellipse cx="100" cy="136" rx="34" ry="22" fill="#09080e"/>
      <ellipse cx="74" cy="132" rx="9" ry="6" fill="#0d0b14"/>
      <ellipse cx="126" cy="132" rx="9" ry="6" fill="#0d0b14"/>
    `;
  } else if (pose === 'stretching') {
    headX = 72;
    headY = 98;
    bodySvg = `
      <path d="M72 110 Q108 88 134 118 L142 142 L126 142 L118 126 Q95 124 72 138 Z" fill="#09080e"/>
      <path d="M134 114 Q158 92 152 68" fill="none" stroke="#09080e" stroke-width="6.5" stroke-linecap="round"/>
    `;
  } else if (pose === 'perched') {
    headX = 100;
    headY = 66;
    bodySvg = `
      <ellipse cx="100" cy="108" rx="26" ry="34" fill="#09080e"/>
      <path d="M122 130 Q148 136 142 112 Q138 96 154 90" fill="none" stroke="#09080e" stroke-width="6.5" stroke-linecap="round"/>
    `;
  } else {
    bodySvg = `
      <ellipse cx="100" cy="116" rx="30" ry="32" fill="#09080e"/>
      <path d="M126 134 Q154 128 148 100" fill="none" stroke="#09080e" stroke-width="7" stroke-linecap="round"/>
    `;
  }

  const collarSvg = collarColor
    ? `<path d="M${headX - 18} ${headY + 19} Q${headX} ${headY + 26} ${headX + 18} ${headY + 19}" fill="none" stroke="${collarColor}" stroke-width="4" stroke-linecap="round"/>
       <circle cx="${headX}" cy="${headY + 24}" r="3.2" fill="#f7d572"/>`
    : '';

  return `
    <svg viewBox="0 0 200 156" width="100%" style="display:block;border-radius:6px;border:1px solid rgba(232,189,104,0.22);filter:${filterMeta.cssFilter}">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="100%" stop-color="${bgBottom}"/>
        </linearGradient>
      </defs>
      <rect width="200" height="156" fill="url(#${gradId})"/>
      <circle cx="158" cy="34" r="18" fill="${moonColor}" opacity="0.22"/>
      <circle cx="158" cy="34" r="13" fill="${moonColor}" opacity="0.88"/>
      <circle cx="164" cy="31" r="11" fill="${bgTop}" opacity="0.85"/>
      <circle cx="34" cy="24" r="1.3" fill="#fff3d1" opacity="0.7"/>
      <circle cx="62" cy="40" r="1" fill="#fff3d1" opacity="0.5"/>
      <circle cx="118" cy="20" r="1.4" fill="#fff3d1" opacity="0.65"/>
      ${propSvg}
      ${bodySvg}
      <g transform="rotate(${headTilt} ${headX} ${headY})">
        <polygon points="${headX - 22},${headY - 8} ${headX - 27},${headY - 31} ${headX - 6},${headY - 18}" fill="#09080e"/>
        <polygon points="${headX + 22},${headY - 8} ${headX + 27},${headY - 31} ${headX + 6},${headY - 18}" fill="#09080e"/>
        <polygon points="${headX - 20},${headY - 11} ${headX - 23},${headY - 24} ${headX - 10},${headY - 17}" fill="#2b1724"/>
        <polygon points="${headX + 20},${headY - 11} ${headX + 23},${headY - 24} ${headX + 10},${headY - 17}" fill="#2b1724"/>
        <ellipse cx="${headX}" cy="${headY}" rx="24" ry="20" fill="#09080e"/>
        <ellipse cx="${headX - 9}" cy="${headY - 1}" rx="5.4" ry="4.4" fill="${eyeColor}"/>
        <ellipse cx="${headX + 9}" cy="${headY - 1}" rx="5.4" ry="4.4" fill="${eyeColor}"/>
        <ellipse cx="${headX - 9}" cy="${headY - 1}" rx="1.6" ry="3.8" fill="#08060c"/>
        <ellipse cx="${headX + 9}" cy="${headY - 1}" rx="1.6" ry="3.8" fill="#08060c"/>
        <circle cx="${headX - 10.6}" cy="${headY - 2.6}" r="1.1" fill="#fff"/>
        <circle cx="${headX + 7.4}" cy="${headY - 2.6}" r="1.1" fill="#fff"/>
        <polygon points="${headX - 3},${headY + 6} ${headX + 3},${headY + 6} ${headX},${headY + 9}" fill="#3d2834"/>
        <g stroke="#443c52" stroke-width="0.9" opacity="0.8">
          <line x1="${headX - 14}" y1="${headY + 6}" x2="${headX - 33}" y2="${headY + 3}"/>
          <line x1="${headX - 14}" y1="${headY + 9}" x2="${headX - 34}" y2="${headY + 10}"/>
          <line x1="${headX + 14}" y1="${headY + 6}" x2="${headX + 33}" y2="${headY + 3}"/>
          <line x1="${headX + 14}" y1="${headY + 9}" x2="${headX + 34}" y2="${headY + 10}"/>
        </g>
      </g>
      ${collarSvg}
      ${filterMeta.tintOverlay}
    </svg>
  `;
}
