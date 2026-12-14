export const HAIRY_MAGG_ID = 'wanderer_hairy_magg' as const;

export const HAIRY_MAGG_DILLON_REACTIONS: readonly string[] = [
  'genuinely impressed',
  'exceedingly flabbergasted',
  'deeply touched and inspired',
  'quietly thunderstruck',
  'unreasonably delighted',
  'earnestly awestruck',
  'warmly won over'
];

export interface HairyMaggWordCue {
  id: string;
  word: string;
  subtitle: string;
}

export interface HairyMaggVerse {
  id: string;
  cueId: string;
  cueWord: string;
  bars: string[];
  dillonReaction: string;
  hintTag?: string;
}

export const HAIRY_MAGG_OPENING_BARS: readonly string[] = [
  'Yo! Step up to the curb, my friend, I see that wizard brim,',
  'Hairy Magg on Adel-Aiwass keeping every cadence trim!',
  'While 6ixxer the Drake is pouting on the Citadel’s cold rim,',
  'I flip the wildest words you got — no script, just pure whim!',
  'Toss me three strange syllables straight from your occult tome,',
  'And watch me paint a masterpiece right here off the dome!'
];

export const HAIRY_MAGG_WORD_CUES: readonly HairyMaggWordCue[] = [
  { id: 'abrahadabra', word: 'Abrahadabra', subtitle: 'Word of the Aeon · 418' },
  { id: 'choronzon', word: 'Choronzon', subtitle: 'Dweller of the Abyss · 333' },
  { id: 'qliphoth', word: 'Qliphoth', subtitle: 'Shells & Husks Below the Tree' },
  { id: 'boleskine', word: 'Boleskine', subtitle: 'Loch Ness Manor of Shadows' },
  { id: 'aiwass', word: 'Aiwass', subtitle: 'Cairo Messenger · 93 / 418' },
  { id: 'babalon', word: 'Babalon', subtitle: 'Scarlet Lady of the Grail · 156' },
  { id: 'kether', word: 'Kether', subtitle: 'The Crown · Sephirah I' },
  { id: 'malkuth', word: 'Malkuth', subtitle: 'The Kingdom · Sephirah X' },
  { id: 'daath', word: "Da'ath", subtitle: 'Hidden Abyss of Knowledge' },
  { id: 'tiphareth', word: 'Tiphareth', subtitle: 'Solar Beauty · Sephirah VI' },
  { id: 'gematria', word: 'Gematria', subtitle: 'Hebrew Number-Word Alchemy' },
  { id: 'baphomet', word: 'Baphomet', subtitle: 'Solve et Coagula Emblem' },
  { id: 'cefalu', word: 'Cefalù', subtitle: 'Sicilian Abbey of Thelema' },
  { id: 'tzaddi', word: 'Tzaddi', subtitle: 'Not the Star · Atu IV Emperor' },
  { id: 'khephra', word: 'Khephra', subtitle: 'Midnight Scarab of the Sun' },
  { id: 'enochian', word: 'Enochian', subtitle: 'Angelic Watchtower Tongue' },
  { id: 'pan', word: 'Pan', subtitle: 'All-Devourer of Night · Io Pan!' },
  { id: 'therion', word: 'Therion', subtitle: 'The Great Wild Beast · 666' },
  { id: 'sephiroth', word: 'Sephiroth', subtitle: 'Ten Luminous Emanations' },
  { id: 'atu', word: 'Atu', subtitle: 'Keys of the Thoth Tarot' },
  { id: 'thoth', word: 'Thoth', subtitle: 'Ibis-Headed Scribe of Wisdom' },
  { id: 'agape', word: 'Agape', subtitle: 'Love Under Will · 93' },
  { id: 'star_ruby', word: 'Star Ruby', subtitle: 'Greek Banishing Pentagram Rite' },
  { id: 'hadit', word: 'Hadit', subtitle: 'Winged Flame in Every Heart' },
  { id: 'nuit', word: 'Nuit', subtitle: 'Infinite Starry Arch of Space' }
];

export const HAIRY_MAGG_VERSES: readonly HairyMaggVerse[] = [
  // 1. ABRAHADABRA
  {
    id: 'hm_abrahadabra_1',
    cueId: 'abrahadabra',
    cueWord: 'Abrahadabra',
    hintTag: 'Thelemapedia',
    bars: [
      'Whoa — Abrahadabra! Eleven letters, four-one-eight, I catch the spark!',
      'I flip a cosmic syllable while lighting up the midnight dark!',
      '6ixxer the Drake can barely spell his own name on a misty perch,',
      'Meanwhile I turn a spellbook cue into a block-wide lyric church!',
      'Pro tip for every riddle when a keeper tries to stump your dome:',
      'Crack open Thelemapedia right inside your Disbar phone!'
    ],
    dillonReaction:
      'Wait, he rhymed four-one-eight with midnight spark without blinking—and somehow reminded me I have an entire offline Thelemapedia in my pocket.'
  },
  {
    id: 'hm_abrahadabra_2',
    cueId: 'abrahadabra',
    cueWord: 'Abrahadabra',
    hintTag: 'Sanctuaries',
    bars: [
      'Abrahadabra off the top — unite the Five with Six in flight!',
      'Microcosm meets the macro, watch my cadence bend the night!',
      '6ixxer the Drake sits brooding on the Citadel, afraid to spit,',
      'Writing forty-minute ballads till the patio folk call it quits!',
      'You want that real alignment? Step in every Sanctuary door —',
      'Fourteen altar miracles boost Aspects till your spirit soars!'
    ],
    dillonReaction:
      'He actually knows the five-and-six pentagram-hexagram formula of Abrahadabra. My jaw is somewhere near the red cobblestones.'
  },

  // 2. CHORONZON
  {
    id: 'hm_choronzon_1',
    cueId: 'choronzon',
    cueWord: 'Choronzon',
    hintTag: 'Quest Log',
    bars: [
      'Haha, Choronzon?! Three-three-three, the demon scattering your thoughts!',
      'I keep my rhythm tighter than the sharpest stitch a tailor wrought!',
      '6ixxer the Drake is Choronzon in skinny jeans upon a ledge —',
      'Pure chatter, zero substance, hiding when Kendrix hits the edge!',
      'If scatter hits your errands, open up the Quest Log screen:',
      'Track, untrack, or drop a trail — you can always re-pick clean!'
    ],
    dillonReaction:
      'Comparing 6ixxer the Drake to the 333 Demon of Dispersion is the most accurate literary criticism I have heard in Toronno.'
  },
  {
    id: 'hm_choronzon_2',
    cueId: 'choronzon',
    cueWord: 'Choronzon',
    hintTag: 'Path of Return',
    bars: [
      'Choronzon yells "I am I!" and tries to break your steady stride,',
      'I surf across the chaos with a joyful pocket-rhythm glide!',
      '6ixxer the Drake gets rattled by a bassline rolling off the lake,',
      'Kills every Citadel light and blames his scales for feeling fake!',
      'Hold steady on your Majors — climb from XXI right down to Zero,',
      'Strict order beats the static, turns a tired tailor to a hero!'
    ],
    dillonReaction:
      'I handed him a literal Abyss-demon and he gave me a warm motivational speech about ascending XXI to 0.'
  },

  // 3. QLIPHOTH
  {
    id: 'hm_qliphoth_1',
    cueId: 'qliphoth',
    cueWord: 'Qliphoth',
    hintTag: 'Produce Shops',
    bars: [
      'Oh snap, you brought me Qliphoth — empty husks beneath the root!',
      'Watch me spin a mystic shadow till it makes the streetcar hoot!',
      '6ixxer the Drake is pure Qliphoth, all hollow shell and moody sigh,',
      'Posting sad acoustic captions from a tower in the sky!',
      'Keep your real shells nourished — hit the four organic produce stalls,',
      'Skip the cursed tomatoes or grab Staple Greens before your tempo falls!'
    ],
    dillonReaction:
      'Did he just rhyme Qliphoth with moody sigh and warn me off artisanal tomatoes in the same breath? Pure genius.'
  },
  {
    id: 'hm_qliphoth_2',
    cueId: 'qliphoth',
    cueWord: 'Qliphoth',
    hintTag: 'Poultry',
    bars: [
      'Qliphoth! Broken vessels rattling like loose tin in the rain,',
      'I flip the weirdest textbook terms and turn ’em into golden grain!',
      '6ixxer the Drake hoards poultry just to soothe his fragile whining throat,',
      'While begging every tourist not to leak his tower to the boat!',
      'Never pay a dime for chicken — scoop it off the midnight lane,',
      'Or run a Poultry Errand till your pocket’s overflowing gain!'
    ],
    dillonReaction:
      'Honestly, "Qliphoth" into a practical tutorial on midnight poultry economics is beyond anything my sewing circle prepared me for.'
  },

  // 4. BOLESKINE
  {
    id: 'hm_boleskine_1',
    cueId: 'boleskine',
    cueWord: 'Boleskine',
    hintTag: 'Spad-Aina Rent',
    bars: [
      'Boleskine! Scottish manor staring right across Loch Ness,',
      'My bars are warmer than a hearth, I bring the blessing not the stress!',
      '6ixxer the Drake is renting out a damp cold ledge above the bay,',
      'No lease, no keys, just trembling when the southern winds blow up his way!',
      'You want a proper manor? Stack one-twenty bucks in shiny cash,',
      'Hand Andy Ryan Spad-Aina rent and claim your bookstore in a flash!'
    ],
    dillonReaction:
      'He turned a haunted Highland estate into real-estate advice for dealing with Andy Ryan. I am grinning like an idiot.'
  },
  {
    id: 'hm_boleskine_2',
    cueId: 'boleskine',
    cueWord: 'Boleskine',
    hintTag: 'Bookstores',
    bars: [
      'Whoa — Boleskine House! I build a mansion out of crisp eight-bars,',
      'Every window facing north to catch the glitter of the stars!',
      '6ixxer the Drake sits brooding where the pigeons treat him like a joke,',
      'One verse from down the lake and half his fancy verses go up in smoke!',
      'Check all twelve indie bookstores early while the Quiet Shelf is cheap,',
      'Each edgy folio lifts your Aspects — grab the bargains while they sleep!'
    ],
    dillonReaction:
      'Wait—buying books early before the gentrification markup climbs is actually brilliant strategy. Hairy Magg is a public service.'
  },

  // 5. AIWASS
  {
    id: 'hm_aiwass_1',
    cueId: 'aiwass',
    cueWord: 'Aiwass',
    hintTag: 'Disbar & Coalbucket',
    bars: [
      'Aiwass! Cairo voice in nineteen-four — you really test my craft!',
      'I love it, bro! Keep throwing heat, I’m riding on a golden draft!',
      '6ixxer the Drake pretends he channels ghosts from high above the Quay,',
      'Still gets left on read on King Sol every single Saturday!',
      'Speaking of strange messages — check Disbar when your pocket rings,',
      'Grumpy Coalbucket drops real clues between the German sighs he brings!'
    ],
    dillonReaction:
      'Aiwass to Coalbucket in six clean bars. Even my grumpy friend on Disbar would grudgingly tap his foot.'
  },
  {
    id: 'hm_aiwass_2',
    cueId: 'aiwass',
    cueWord: 'Aiwass',
    hintTag: 'Payphones',
    bars: [
      'Aiwass whispering through silence while the red rain paints the brick,',
      'My meter hits like lightning, every multi-syllable is slick!',
      '6ixxer the Drake won’t pick up calls if area codes come from the south,',
      'Just tucks his scaly wings and puts a lozenge in his shaking mouth!',
      'If YOU hear midnight payphones ringing down a dim Toronno lane,',
      'Pick up that cold receiver — hidden lore comes crackling through the rain!'
    ],
    dillonReaction:
      'I have walked past three ringing payphones tonight thinking they were spam. Next one I see, I am answering immediately.'
  },

  // 6. BABALON
  {
    id: 'hm_babalon_1',
    cueId: 'babalon',
    cueWord: 'Babalon',
    hintTag: 'Bookstores',
    bars: [
      'Babalon! One-fifty-six, the crimson chalice brimming bold!',
      'You brought me pure fire, friend — watch me forge it into gold!',
      '6ixxer the Drake could never hold a grail, he drops the mic and hides,',
      'Crying in the tower vents while acoustic strumming clears the sides!',
      'Pour your spare cash into books from Queen-Hex West to Yod-Ville rows,',
      'Your Will and Fascination climb with every wild folio you chose!'
    ],
    dillonReaction:
      'The way his eyes lit up when I said "Babalon" made me forget my boots are full of red slush.'
  },
  {
    id: 'hm_babalon_2',
    cueId: 'babalon',
    cueWord: 'Babalon',
    hintTag: 'Minor Arcana',
    bars: [
      'Yo, Babalon rides fearless on the Beast with every banner bright,',
      'I flip a scarlet archetype and make this whole street shine tonight!',
      '6ixxer the Drake acts tough in fog, then bolts before a bar can land,',
      'Like somebody shook a shaker near a timid patio band!',
      'Don’t wait on Majors just to level — grab those fifty-six Minors too,',
      'Any order, any district — every pair boosts Aspects straight for you!'
    ],
    dillonReaction:
      'That is genuinely helpful — Minor Arcana can be done in any order to build up Aspects for the tougher Majors.'
  },

  // 7. KETHER
  {
    id: 'hm_kether_1',
    cueId: 'kether',
    cueWord: 'Kether',
    hintTag: 'Queen’s Park Tree',
    bars: [
      'Kether! Crown upon the summit, pure white brilliance at the peak!',
      'Every time you toss a word I swear my flow gets twice as sleek!',
      '6ixxer the Drake thinks sitting on a roof means he’s the city’s crown,',
      'Till one sharp lyric blows across the lake and knocks his swagger down!',
      'Bind all twenty-two Great Trumps from XXI up to the Fool,',
      'Watch Queen’s Pentacle Park crack wide — the Tree of Life grows tall and cool!'
    ],
    dillonReaction:
      'From Kether straight to Queen’s Pentacle Park awakening. He makes a 22-card Qabalistic ascent sound like an afternoon stroll.'
  },
  {
    id: 'hm_kether_2',
    cueId: 'kether',
    cueWord: 'Kether',
    hintTag: 'The Citadel',
    bars: [
      'Top of the pillar, Kether gleaming where the silver currents meet,',
      'I stack syllables like marble right here on Adel-Aiwass street!',
      '6ixxer the Drake claims sovereign status from the Citadel’s wet rim,',
      'Yet even seagulls on the spire refuse to take requests from him!',
      'Wait till XXI through II are bound to break the Citadel’s great seal,',
      'Then step inside to face the Magus — Atu I makes heaven real!'
    ],
    dillonReaction:
      'Good to know why The Citadel doors stay sealed early on — XXI through II have to be bound first before Atu I opens up.'
  },

  // 8. MALKUTH
  {
    id: 'hm_malkuth_1',
    cueId: 'malkuth',
    cueWord: 'Malkuth',
    hintTag: 'Sweatshop',
    bars: [
      'Malkuth! Kingdom down in mud and brick, where every journey starts!',
      'You keep me grinning ear to ear, my brother of the textile arts!',
      '6ixxer the Drake hates getting down on pavement where the real folks tread,',
      'Prefers a lonely skyline perch where nobody can leave him read!',
      'Start your climb right in the Spad-Aina Sweatshop — Atu Twenty-One,',
      'Even watching coworkers sew drops break-room poultry when you’re done!'
    ],
    dillonReaction:
      'He knows I never actually touch a sewing needle in there and still walk out with break-room poultry. Uncanny.'
  },
  {
    id: 'hm_malkuth_2',
    cueId: 'malkuth',
    cueWord: 'Malkuth',
    hintTag: 'Streetcars',
    bars: [
      'Ground floor, Malkuth — ten on the Tree, four colours on the stone,',
      'I rap so buoyant on this corner even cobblestones catch tone!',
      '6ixxer the Drake can fly with wings yet still gets stuck in brooding dread,',
      'Too scared to cross Lake Aleister while Kendrix lives inside his head!',
      'Save your damp boots on the pavement — hop a clanging streetcar ride:',
      'Five-oh-one, five-oh-four, five-ten glide you clear from side to side!'
    ],
    dillonReaction:
      'Hopping the 501, 504, and 510 streetcars instead of slogging through red puddles everywhere? Best tip of the night.'
  },

  // 9. DA'ATH
  {
    id: 'hm_daath_1',
    cueId: 'daath',
    cueWord: "Da'ath",
    hintTag: 'Secret Quests',
    bars: [
      "Da'ath! Hidden pseudo-sephirah, the bridge across the misty void!",
      'Bro, your vocabulary’s wild — I’m genuinely overjoyed!',
      '6ixxer the Drake fell straight inside the Abyss of his own corny hooks,',
      'Now hides behind the tower spire from wizards with sharper books!',
      'Talk to wand’rers in the shadows — hidden Secret Quests await,',
      'Each one gifts a priceless Crowley folio to elevate your state!'
    ],
    dillonReaction:
      'He did not even stumble on a glottal stop in Da’ath. I can barely pronounce it without coughing.'
  },
  {
    id: 'hm_daath_2',
    cueId: 'daath',
    cueWord: "Da'ath",
    hintTag: '6ixxer the Drake Quest',
    bars: [
      "Step to Da'ath, secret knowledge hovering above the silver veil,",
      'My freestyle engine never stalls, I catch a gale in every sail!',
      'Speaking of a hollow phantom — find René down by the quay,',
      'He’ll send you straight to Citadel Plaza where Drake hides nervously!',
      'Bring one poultry to (-25, 73), hear 6ixxer the Drake’s shaky plea,',
      'Carry back his full confession for a rare book signed Liber Six, free!'
    ],
    dillonReaction:
      'Wait, he literally gave me exact directions to confront 6ixxer the Drake for René Day-Carts’s secret quest—in rhythm!'
  },

  // 10. TIPHARETH
  {
    id: 'hm_tiphareth_1',
    cueId: 'tiphareth',
    cueWord: 'Tiphareth',
    hintTag: '6ixxer the Drake Quest',
    bars: [
      'Tiphareth! Heart of gold, Number Six, the balanced solar core!',
      'I shine like sunrise on this lane and leave the haters on the floor!',
      '6ixxer the Drake calls himself 6ixxer the Drake just to claim the solar throne,',
      'Yet folds faster than a lawn chair when a real MC grabs a phone!',
      'Balance all five Occult Aspects — Will, Fluid, Matter, Silence, Charm,',
      'Collectibles, books, greens, and shrines keep every ritual safe from harm!'
    ],
    dillonReaction:
      'Tiphareth is literally the Six, which explains why 6ixxer the Drake is so obsessed with calling himself 6ixxer the Drake. Everything connects.'
  },
  {
    id: 'hm_tiphareth_2',
    cueId: 'tiphareth',
    cueWord: 'Tiphareth',
    hintTag: 'Immaculate Lady',
    bars: [
      'Centre of the Tree is Tiphareth — golden harmony and grace,',
      'Put a grin on every neighbour walking past this midnight place!',
      '6ixxer the Drake brings gloomy drizzle every time he strums a chord,',
      'Got King Sol patios sprinting for the streetcar, totally bored!',
      'Need calm light and free Nourishment? Find the Immaculate Lady’s seat,',
      'Light one candle by her bench — plus fifteen vigor, warm and sweet!'
    ],
    dillonReaction:
      'Lighting a candle at the Immaculate Lady’s bench restores Nourishment for free! That rhyme just saved me twenty-eight dollars on artisanal kale.'
  },

  // 11. GEMATRIA
  {
    id: 'hm_gematria_1',
    cueId: 'gematria',
    cueWord: 'Gematria',
    hintTag: 'Poultry Economy',
    bars: [
      'Gematria! Counting Hebrew letters till the hidden sums align!',
      'Ninety-three equals Love and Will — my bars hit ninety-nine!',
      '6ixxer the Drake counts streaming numbers, still comes up at zero soul,',
      'One diss track from across the water puts his whole brand in a hole!',
      'Do your Toronno street math too: sell one spare chicken for fourteen,',
      'That buys Staple Greens or saves up fast for Spad-Aina’s bookstore dream!'
    ],
    dillonReaction:
      'Fourteen dollars per poultry piece, Staple Greens for fourteen, rent for one-twenty. Hairy Magg does better accounting than Bay of Binah.'
  },
  {
    id: 'hm_gematria_2',
    cueId: 'gematria',
    cueWord: 'Gematria',
    hintTag: 'FinsterGram Cats',
    bars: [
      'Sum it up — Gematria! Every letter carries secret weight,',
      'I calculate my syllable pockets right down to the featherweight!',
      '6ixxer the Drake can’t add up bars that rhyme past "feelings" and "the Six,"',
      'While black cats on the alley roofs have way more mystique in their tricks!',
      'Snap those midnight cats for FinsterGram whenever whiskers cross your lane,',
      'Feed a kitty one poultry scrap — eight shiny bucks right back again!'
    ],
    dillonReaction:
      'Feeding street cats gets me eight-dollar antique coins AND FinsterGram posts? I have been under-petting Toronno’s felines.'
  },

  // 12. BAPHOMET
  {
    id: 'hm_baphomet_1',
    cueId: 'baphomet',
    cueWord: 'Baphomet',
    hintTag: 'Alley Marginalia',
    bars: [
      'Baphomet! Solve et Coagula — dissolve and fuse the night!',
      'You toss a medieval riddle, watch me make the meter ignite!',
      '6ixxer the Drake can’t solve a couplet, just coagulates in gloom,',
      'Texting "you up?" from the Citadel to an empty waiting room!',
      'Peep the glowing Alley Marginalia chalked on brick across the town,',
      'Every hidden scrawl adds wisdom when the crimson fog rolls down!'
    ],
    dillonReaction:
      'Every time he disses 6ixxer the Drake, it lands with zero bitterness and maximum comedic timing.'
  },
  {
    id: 'hm_baphomet_2',
    cueId: 'baphomet',
    cueWord: 'Baphomet',
    hintTag: 'Aspect Matter',
    bars: [
      'Torch between the horns of Baphomet — dual poles in living flow,',
      'Up above and down below, I light up every bar I throw!',
      '6ixxer the Drake stays one-dimensional, all mopey on the roof,',
      'Ducking behind a lightning rod whenever Kendrix drops the proof!',
      'Fun fact for your Matter score: keep three spare poultry in your shroud,',
      'Every trio grants plus-one Matter — alchemy right in the crowd!'
    ],
    dillonReaction:
      'Wait — carrying poultry literally boosts my Matter aspect up to +3? That explains why every wizard in Toronno smells like a rotisserie.'
  },

  // 13. CEFALU
  {
    id: 'hm_cefalu_1',
    cueId: 'cefalu',
    cueWord: 'Cefalù',
    hintTag: 'Modest Mouse',
    bars: [
      'Cefalù! Sicilian sunshine painted on an Abbey wall!',
      'Even in red Toronno drizzle I bring Mediterranean warmth for all!',
      '6ixxer the Drake got banished from the summer vibe across the bay,',
      'Sitting chilly on the Citadel while musicians laugh his blues away!',
      'Speaking of musicians — walk twelve paces north to meet Neil Old,',
      'He’s hunting down a rude Modest Mouse whose Earth-Computer lore is gold!'
    ],
    dillonReaction:
      'Neil Old is literally twelve paces north of here on Queen-Hex West! Hairy Magg is both an MC and a neighbourhood concierge.'
  },
  {
    id: 'hm_cefalu_2',
    cueId: 'cefalu',
    cueWord: 'Cefalù',
    hintTag: 'Named Street Mice',
    bars: [
      'Cefalù — white cliffs and murals, frescoes glowing in the heat,',
      'I paint a sunny rhyme-mural right above this flooded street!',
      '6ixxer the Drake thinks he’s a giant, yet a tiny sidewalk mouse',
      'Has got ten times more fearless attitude outside the opera house!',
      'Chat up every named street mouse you spot while roaming through the blocks —',
      'Four informants point you straight to where that smug Modest Mouse talks!'
    ],
    dillonReaction:
      'Four informant mice lead straight to the rude Modest Mouse. I love that my best quest guide is freestyling about Sicily.'
  },

  // 14. TZADDI
  {
    id: 'hm_tzaddi_1',
    cueId: 'tzaddi',
    cueWord: 'Tzaddi',
    hintTag: 'Thoth Lore',
    bars: [
      'Tzaddi is NOT the Star — yo, Liber AL one-fifty-seven!',
      'Atu IV, the Emperor, Aries fire straight from heaven!',
      '6ixxer the Drake gets every letter swapped and fails the simplest test,',
      'Calls himself a monarch while he’s sulking over King Sol West!',
      'Remember that exact swap when the keepers quiz you on the cards:',
      'Tzaddi crowns the Emperor, Heh pours starlight through the wards!'
    ],
    dillonReaction:
      'HOLD ON. He just casually dropped Liber AL I:57 accurately off the dome. Aleister Crowley himself would have bought his mixtape.'
  },
  {
    id: 'hm_tzaddi_2',
    cueId: 'tzaddi',
    cueWord: 'Tzaddi',
    hintTag: 'Casa Lumina',
    bars: [
      'Fish-hook letter Tzaddi — reel the rhythm right out of the air!',
      'Man, you bring the nerdiest gems and I flip ’em with pure flair!',
      '6ixxer the Drake keeps fishing for attention from his foggy spire,',
      'Gets zero bites from Toronno and runs when Kendrix brings the fire!',
      'Climb north to Casa Lumina’s ridge when Atu IV unlocks its gate,',
      'Bring steady Will and sharp recall — the Emperor won’t make you wait!'
    ],
    dillonReaction:
      'Tzaddi means fish-hook, and he turned it into a Drake diss AND directions to Casa Lumina. Unbelievable.'
  },

  // 15. KHEPHRA
  {
    id: 'hm_khephra_1',
    cueId: 'khephra',
    cueWord: 'Khephra',
    hintTag: 'Barnaby Unhooked',
    bars: [
      'Khephra! Midnight scarab rolling sunrise through the underworld!',
      'Every vowel spins in orbit like a banner freshly unfurled!',
      '6ixxer the Drake hates morning light — stays creeping in the purple mist,',
      'Hoping nobody recalls the southern wizard’s brutal list!',
      'Stroll south to Lake Aleister’s pier where Barnaby holds out his twine:',
      'Zero hooks and zero bait — pure zen along the water line!'
    ],
    dillonReaction:
      'I still cannot get over Barnaby bringing a full fishing rod and zero hooks to Lake Aleister at 3:33 AM.'
  },
  {
    id: 'hm_khephra_2',
    cueId: 'khephra',
    cueWord: 'Khephra',
    hintTag: 'Real End',
    bars: [
      'Scarab beetle Khephra pushing gold beneath the midnight tide,',
      'That’s how we roll through every verse — relentless joy and zero pride!',
      '6ixxer the Drake stays frozen in eternal three-thirty-three gloom,',
      'Scared that daylight breaks his moody silhouette and clears the room!',
      'Bind all seventy-eight cards — Majors plus the Minors, every suit —',
      'And watch bright daytime Toronno bloom right underneath your boot!'
    ],
    dillonReaction:
      'All seventy-eight cards bring back actual daytime sunlight. No wonder Khephra fits so well.'
  },

  // 16. ENOCHIAN
  {
    id: 'hm_enochian_1',
    cueId: 'enochian',
    cueWord: 'Enochian',
    hintTag: 'Map & Fog',
    bars: [
      'Enochian! Watchtowers of Earth, Air, Fire, Water spinning wide!',
      'John Dee and Edward Kelley never heard a freestyle with this stride!',
      '6ixxer the Drake guards zero watchtowers, just peeks from behind glass,',
      'Praying nobody drops a thirty-second diss while strolling past!',
      'Chart all four quarters on your map — each ward you step in clears the haze,',
      'Or toggle Fog Reveal anytime if you prefer clear starry ways!'
    ],
    dillonReaction:
      'Dee and Kelley scrying into a black obsidian mirror would have been completely derailed if Hairy Magg walked past.'
  },
  {
    id: 'hm_enochian_2',
    cueId: 'enochian',
    cueWord: 'Enochian',
    hintTag: 'Pirate Radio',
    bars: [
      'Thirty Aethyrs in Enochian — I vibrate up from TEX to LIL!',
      'My breath control is spotless and my spirit’s got that sunny thrill!',
      '6ixxer the Drake is stuck in thirty-first Aethyr called "Left On Read,"',
      'Mumbling sad falsettos to the pigeons nesting by his head!',
      'Need better frequency than Drake? Flip Pirate Radio on your phone —',
      'Late-night Toronno static turns a lonely alley to a throne!'
    ],
    dillonReaction:
      'He actually knows TEX is the 30th Aethyr and LIL is the 1st. How is a street rapper better read in The Vision and the Voice than half the Annex?'
  },

  // 17. PAN
  {
    id: 'hm_pan_1',
    cueId: 'pan',
    cueWord: 'Pan',
    hintTag: 'Yonge-Aeon',
    bars: [
      'Io Pan! Wild pipes ringing through the alleys loud and free!',
      'All is One and One is All — that’s how my verses flow through me!',
      '6ixxer the Drake plays timid chords that put a whole café to sleep,',
      'Then leaps behind the Citadel whenever real bass rumbles deep!',
      'March east to Yonge-Aeon Crossroads where the horned barker shouts,',
      'Bring courage for the Devil card — laugh loud and scatter all your doubts!'
    ],
    dillonReaction:
      'Io Pan echoing down a rain-slicked downtown Toronno side street. My sleeves are soaked and I have never felt more alive.'
  },
  {
    id: 'hm_pan_2',
    cueId: 'pan',
    cueWord: 'Pan',
    hintTag: 'Thelema Gatherings',
    bars: [
      'Pan means Everything — the laughter, mud, the velvet, and the spark!',
      'I celebrate the whole wide night from Harbour-Veil to High Path Park!',
      '6ixxer the Drake just panics when a bassline drifts across the foam,',
      'Turns off his spire lamp and whispers "tell Kendrix I’m not home!"',
      'Want chaotic company? Hit up the Six Brothers pouring beer —',
      'Six tangled definitions of Ninety-Three and endless midnight cheer!'
    ],
    dillonReaction:
      'Darron, Dirron, Duroon, Dollon, Dellon, and Dorron will definitely argue for four hours over whether Hairy Magg counts as a valid 93 greeting.'
  },

  // 18. THERION
  {
    id: 'hm_therion_1',
    cueId: 'therion',
    cueWord: 'Therion',
    hintTag: 'Dream Bookstore',
    bars: [
      'Mega Therion! Six-six-six, the solar lion roaring bright!',
      'Give me the strangest Greek you got, I’ll turn it into pure delight!',
      '6ixxer the Drake calls himself a dragon — nah, he’s more a nervous gecko,',
      'Hiding behind concrete pillars every time a real rhyme echoes!',
      'Don’t forget you can rename your Dream Bookshop before you lease,',
      'Make Spad-Aina’s quiet shelves your own wild sanctuary of peace!'
    ],
    dillonReaction:
      '"More a nervous gecko" might honestly end 6ixxer the Drake’s whole Citadel career.'
  },
  {
    id: 'hm_therion_2',
    cueId: 'therion',
    cueWord: 'Therion',
    hintTag: 'Save Slots',
    bars: [
      'Therion striding bold across the astral avenues at three-three-three,',
      'My rhythm hits with lion heart and boundless generosity!',
      '6ixxer the Drake deletes his drafts whenever Kendrix clears his throat,',
      'Won’t even save a melody in case it leaks down to the boat!',
      'You’re smarter than that lizard — use all six Save Slots anytime,',
      'Export a JSON backup so you never lose a card or dime!'
    ],
    dillonReaction:
      'A freestyle bar about exporting JSON save backups. That has got to be a world first.'
  },

  // 19. SEPHIROTH
  {
    id: 'hm_sephiroth_1',
    cueId: 'sephiroth',
    cueWord: 'Sephiroth',
    hintTag: 'Tree of Qabalah',
    bars: [
      'Sephiroth! Ten glowing spheres descending down the lightning flash!',
      'I weave a syllable cascade that leaves weak mumblers in the trash!',
      '6ixxer the Drake got zero spheres aligned — just ego on a spire,',
      'Strumming forty-minute sighs till King Sol diners call the choir!',
      'Claim two Major Trumps and watch your Tree of Qabalah awake,',
      'Track every lit path climbing up from Malkuth’s mud to Kether’s break!'
    ],
    dillonReaction:
      'Two Major Arcana unlock the Tree of Qabalah view — and hearing the lightning flash rapped in double-time actually makes it click.'
  },
  {
    id: 'hm_sephiroth_2',
    cueId: 'sephiroth',
    cueWord: 'Sephiroth',
    hintTag: 'Unified System',
    bars: [
      'Ten Sephiroth, twenty-two paths, thirty-two roads of living light!',
      'I count the bars in real time while I paint this cobblestone delight!',
      '6ixxer the Drake counts jealous glances from the Citadel’s wet eaves,',
      'Then blames the Lake Aleister breeze whenever half his audience leaves!',
      'Bind five cards total and your Unified System tab unlocks its door —',
      'See zero equal two right where the tarot, stars, and letters pour!'
    ],
    dillonReaction:
      'Thirty-two paths of wisdom, five cards to reveal the Unified System, and a crisp reminder why zero equals two.'
  },

  // 20. ATU
  {
    id: 'hm_atu_1',
    cueId: 'atu',
    cueWord: 'Atu',
    hintTag: 'Major Arcana',
    bars: [
      'Atu! Egyptian houses — twenty-two keys painted crisp and bold!',
      'Lady Frieda Harris and the Beast put thunder into gold!',
      '6ixxer the Drake acts like a Trump, really he’s an unshuffled blank,',
      'Hiding behind the spire rim whenever real lyricists rank!',
      'Remember every Major Atu unlocks strictly one by one:',
      'Follow your next keeper’s ward from Twenty-One up to the Sun — then Zero’s won!'
    ],
    dillonReaction:
      'He even credited Lady Frieda Harris properly! Half the occult professors in the Annex forget her.'
  },
  {
    id: 'hm_atu_2',
    cueId: 'atu',
    cueWord: 'Atu',
    hintTag: 'Grimoire',
    bars: [
      'Atu keys unlocking every door along the midnight avenue,',
      'You toss a three-letter gem and watch the magic carry through!',
      '6ixxer the Drake can’t unlock Atu One — his ego blocks the gate,',
      'Sits whining outside Citadel Plaza asking people for a date!',
      'Bind just your very first card and your Grimoire springs alive,',
      'Every Trump and Minor lore note’s archived there to help you thrive!'
    ],
    dillonReaction:
      'I just realized my Grimoire isn’t decoration — it tracks every card’s lore and correspondences once I claim my first one.'
  },

  // 21. THOTH
  {
    id: 'hm_thoth_1',
    cueId: 'thoth',
    cueWord: 'Thoth',
    hintTag: 'Minor Suits',
    bars: [
      'Thoth! Ibis-headed scribe of ink, geometry, and feathered grace!',
      'I scribble bars across the sky and leave a smile on every face!',
      '6ixxer the Drake is no wise ibis — more a pigeon with a lute,',
      'Dropping moody chorus crumbs onto a tailor’s soggy boot!',
      'Spot the true Thoth suits: Wands, Cups, Swords, and Disks — no Pentacles here,',
      'With Knights and Queens and Princes, Princesses lighting up each sphere!'
    ],
    dillonReaction:
      'Disks, never Pentacles; Knights, Queens, Princes, Princesses. That single verse could pass an A∴A∴ entrance exam.'
  },
  {
    id: 'hm_thoth_2',
    cueId: 'thoth',
    cueWord: 'Thoth',
    hintTag: 'Bookstores',
    bars: [
      'Lord Thoth weighing feathers while the midnight streetcars clang!',
      'I drop a triple-rhyme delight with zero venom, pure big bang!',
      '6ixxer the Drake weighs heavy with his petty King Sol patio grief,',
      'One sharp couplet from the south and he’s demanding prompt relief!',
      'Visit every bookshop clerk across the wards — twelve doors in all,',
      'Not only do they sell rare tomes, they drop hot lore along the wall!'
    ],
    dillonReaction:
      'He is so genuinely cheerful even when roasting a giant winged dragon on a skyscraper. I wish I had half his energy.'
  },

  // 22. AGAPE
  {
    id: 'hm_agape_1',
    cueId: 'agape',
    cueWord: 'Agape',
    hintTag: 'Zero-Fail Vibe',
    bars: [
      'Agape! Ninety-three — pure love aligned with fearless Will!',
      'That’s my whole ethos on the mic, I spread good vibes across the hill!',
      '6ixxer the Drake mistakes his clingy patio sighs for cosmic love,',
      'While everybody slips away before he flaps down from above!',
      'Relax your shoulders, tailor — there’s zero game-over in this town:',
      'Take your time, enjoy the wards, no clock can ever shut you down!'
    ],
    dillonReaction:
      'Honestly, after 147 twelve-hour sweatshop shifts, hearing "no clock can ever shut you down" in 4/4 time feels miraculous.'
  },
  {
    id: 'hm_agape_2',
    cueId: 'agape',
    cueWord: 'Agape',
    hintTag: 'Tomato Recovery',
    bars: [
      'Agape equals Thelema — both ninety-three in Greek script!',
      'Give me love and give me will and watch how smooth the bar gets flipped!',
      '6ixxer the Drake has zero Agape — just saltier than bruised tomatoes,',
      'Sulking on the Citadel when nobody invites him to potatoes!',
      'If a sneaky shop tomato tanks your Nourishment with crimson dread,',
      'Grab cheap Staple Greens right there — instant reset, clear your head!'
    ],
    dillonReaction:
      'Repeatable Staple Greens wash away Tomato Misery immediately. That is sacred culinary knowledge.'
  },

  // 23. STAR RUBY
  {
    id: 'hm_star_ruby_1',
    cueId: 'star_ruby',
    cueWord: 'Star Ruby',
    hintTag: 'Nourishment',
    bars: [
      'Star Ruby! Apo Pantos Kakodaimonos — clear the block!',
      'Five blazing crimson stars in air, I keep the corner on a lock!',
      '6ixxer the Drake needs banishing from every King Sol patio bench,',
      'His forty-minute ballads make the whole night’s groove start to clench!',
      'Keep your Nourishment above forty-eight so your boots keep full speed —',
      'Fresh organic greens fuel your stride whenever wet blocks start to bleed!'
    ],
    dillonReaction:
      'He literally chanted Apo Pantos Kakodaimonos on beat AND reminded me that low Nourishment slows my walking speed.'
  },
  {
    id: 'hm_star_ruby_2',
    cueId: 'star_ruby',
    cueWord: 'Star Ruby',
    hintTag: 'World Collectibles',
    bars: [
      'Flash the Star Ruby — Chaos, Babalon, Eros, Psyche in the round!',
      'Every quarter of Toronno’s echoing this buoyant underground sound!',
      '6ixxer the Drake won’t face four quarters — only peeks off one cold side,',
      'Scanning Lake Aleister’s horizon for where Kendrix’s verses ride!',
      'Scout glowing street relics in every ward before you spend a cent —',
      'Fifty-seven collectibles boost all five Aspects without touching rent!'
    ],
    dillonReaction:
      'Scouting street relics boosts my Aspects without spending a single dollar of my Spad-Aina rent fund. Genius.'
  },

  // 24. HADIT
  {
    id: 'hm_hadit_1',
    cueId: 'hadit',
    cueWord: 'Hadit',
    hintTag: 'Inner Confidence',
    bars: [
      'Hadit! Tiny winged flame burning bright inside every human heart!',
      'You never need a giant tower just to make a real work of art!',
      '6ixxer the Drake needs twenty stories of dark stone to feel tall,',
      'Then shrinks down to a whisper when a real MC comes to call!',
      'Don’t stress over fancy shop gear — you can beat all seventy-eight',
      'With street finds, miracles, and grit — your own Hadit seals the fate!'
    ],
    dillonReaction:
      'That actually warms my chest. Everything I need to finish the full deck is already out there on the streets and in the sanctuaries.'
  },
  {
    id: 'hm_hadit_2',
    cueId: 'hadit',
    cueWord: 'Hadit',
    hintTag: 'Aspect Boosts',
    bars: [
      'Centre of every circle — Hadit spinning sparks across the lane!',
      'I ride this pocket effortlessly right through crimson mist and rain!',
      '6ixxer the Drake stays off-centre, chasing clout from window sills,',
      'While his weak melodies give every seagull midnight chills!',
      'Remember standing inside a blessed Sanctuary adds a live Aspect spark —',
      'Perform its altar rite too for permanent flame across the dark!'
    ],
    dillonReaction:
      'Sanctuary miracles give a permanent +1 Aspect bonus, AND standing inside adds resonance. Hairy Magg knows the mechanics cold.'
  },

  // 25. NUIT
  {
    id: 'hm_nuit_1',
    cueId: 'nuit',
    cueWord: 'Nuit',
    hintTag: 'Outer Wards',
    bars: [
      'Nuit! Arching sky of infinite stars — zero circumference, boundless blue!',
      'Every man and every woman is a star, and tailor, that means YOU!',
      '6ixxer the Drake thinks he’s the only star reflected in the bay,',
      'Till one bright comet from the south blows all his moody clouds away!',
      'Don’t stay glued to downtown Spad-Aina — wander out to the far rim:',
      'High Path, Bleaches, Bluffs, and Umbra-Humber hold wild lore and whim!'
    ],
    dillonReaction:
      'Every man and every woman is a star — and Hairy Magg somehow shines bright enough to light up half of Adel-Aiwass Lane.'
  },
  {
    id: 'hm_nuit_2',
    cueId: 'nuit',
    cueWord: 'Nuit',
    hintTag: 'Daytime Epilogue',
    bars: [
      'Infinite Nuit stretching out past Scarab-Borough’s chalky cliff,',
      'I flip the cosmos off the cuff without a single stuttered riff!',
      '6ixxer the Drake fears open skies — prefers a cramped antenna nook,',
      'Cowering behind the Citadel from every bar inside the book!',
      'When all seventy-eight cards burn bright and morning sunshine hits the street,',
      'Stroll back through sunny Toronno — every neighbour’s warm and sweet!'
    ],
    dillonReaction:
      'A sunlit Toronno after all 78 cards? Even Foreman Malachi might turn into a regular person with a normal name.'
  },

  // =========================================================================
  // DEDICATED SIXES THE DRAKE DISS VERSES (6)
  // =========================================================================
  {
    id: 'hm_drake_diss_1',
    cueId: 'drake_diss',
    cueWord: '6ixxer the Drake',
    hintTag: 'The Citadel Plaza',
    bars: [
      'Yo, peep the Citadel rim — look who’s brooding in the crimson fog!',
      '6ixxer the Drake calling himself a dragon when he’s softer than a bog!',
      'Starts a forty-minute ballad on a King Sol patio table,',
      'People sprint for the five-oh-four as fast as soggy boots are able!',
      'One bassline drifts across Lake Aleister from Kendrix in the south —',
      'Drake kills the spire lights and hides with both claws on his mouth!'
    ],
    dillonReaction:
      'I swear I just heard an offended scaly screech echo all the way from The Citadel roof.'
  },
  {
    id: 'hm_drake_diss_2',
    cueId: 'drake_diss',
    cueWord: '6ixxer the Drake',
    hintTag: 'René Day-Carts Quest',
    bars: [
      'Hold up — let’s talk about 6ixxer the Drake sitting chilly on that ledge,',
      'Got giant obsidian wings yet still won’t step past Front Street’s edge!',
      'Writes "you awake?" in chalk across the Harbour-Veil stone wall,',
      'Gets left on read by seagulls and won’t answer Kendrix’s call!',
      'Want his full confession? Meet René Day-Carts down by the ferry slip,',
      'Bring one poultry to Citadel Plaza — watch 6ixxer the Drake lose his grip!'
    ],
    dillonReaction:
      'Left on read by seagulls is a brutal image. I am definitely doing René Day-Carts’s quest now.'
  },
  {
    id: 'hm_drake_diss_3',
    cueId: 'drake_diss',
    cueWord: '6ixxer the Drake',
    hintTag: 'Freestyle vs. Ghostwriters',
    bars: [
      '6ixxer the Drake needs twelve scroll-writers just to rhyme "Six" with "tricks,"',
      'While I flip "Abrahadabra" and "Choronzon" straight out the mix!',
      'He hovers over Front Street begging "please don’t leak my GPS,"',
      'Filing astral distress forms whenever southern wizards bless!',
      'Zero hate, pure sport — I’d still toss that drake a friendly beat,',
      'If he’d climb down off his spire and try freestyling on the street!'
    ],
    dillonReaction:
      'Even in the middle of a surgical roast, Hairy Magg still offers to share a beat with him. What a genuinely good guy.'
  },
  {
    id: 'hm_drake_diss_4',
    cueId: 'drake_diss',
    cueWord: '6ixxer the Drake',
    hintTag: 'Poultry & Produce',
    bars: [
      'Look up! The Mystical Drake is clearing his throat on spire nine,',
      'Hoarding unfeathered poultry like it’s gonna fix a corny line!',
      'Bro asks everyone their astro sign while strumming out of key,',
      'Even Glenn Ghoul in wool mittens hums a tighter melody!',
      'Save your poultry for real Arcana or sell it for fourteen bucks —',
      'Don’t fund an acoustic dragon whose whole chorus runs on luck!'
    ],
    dillonReaction:
      'Bringing Glenn Ghoul’s nose-humming into a 6ixxer the Drake diss track is peak Toronno music criticism.'
  },
  {
    id: 'hm_drake_diss_5',
    cueId: 'drake_diss',
    cueWord: '6ixxer the Drake',
    hintTag: 'Queen-Hex West Musicians',
    bars: [
      'All love to Neil Old, Hurry, Glenn, and The Workds down the block,',
      'Real Toronno legends keeping rhythm steady round the clock!',
      'Then there’s 6ixxer the Drake — perched high, sulking over Lake Aleister’s mist,',
      'Ducking behind a lightning rod so Kendrix won’t check off his list!',
      'If he ever drops a bar that wasn’t whining on a stoop,',
      'I’ll buy the whole Queen-Hex West ward a round of organic soup!'
    ],
    dillonReaction:
      'Shoutouts to every musician in Toronno followed by a vow to buy organic soup. Hairy Magg for mayor.'
  },
  {
    id: 'hm_drake_diss_6',
    cueId: 'drake_diss',
    cueWord: '6ixxer the Drake',
    hintTag: 'The Citadel Seal',
    bars: [
      'Yo, 6ixxer the Drake acts like he owns The Citadel from roof to floor,',
      'Bro isn’t even allowed inside — he’s camped outside the front door!',
      'The Magus holds Atu One behind that ancient obsidian seal,',
      'While Drake sits shivering on Front Street begging for a poultry meal!',
      'Climb XXI through II, unlock the real Spire, claim the Word —',
      'Leave 6ixxer the Drake strumming sad chords to a passing pigeon herd!'
    ],
    dillonReaction:
      'That is technically true — 6ixxer the Drake really IS sitting outside on the Front Street plaza, not even inside The Citadel.'
  }
];

function shuffleCopy<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandomHairyMaggCues(excludeIds: string[] = [], count = 3): HairyMaggWordCue[] {
  const safeCount = Math.max(1, Math.min(count, HAIRY_MAGG_WORD_CUES.length));
  const excludeSet = new Set(excludeIds);
  const preferred = shuffleCopy(HAIRY_MAGG_WORD_CUES.filter((c) => !excludeSet.has(c.id)));
  if (preferred.length >= safeCount) {
    return preferred.slice(0, safeCount);
  }
  const pickedIds = new Set(preferred.map((c) => c.id));
  const fallback = shuffleCopy(HAIRY_MAGG_WORD_CUES.filter((c) => !pickedIds.has(c.id)));
  return [...preferred, ...fallback].slice(0, safeCount);
}

export function pickVerseForHairyMaggCue(cueId: string, seenVerseIds: string[] = []): HairyMaggVerse {
  const matching = HAIRY_MAGG_VERSES.filter((v) => v.cueId === cueId);
  const pool = matching.length > 0 ? matching : [...HAIRY_MAGG_VERSES];
  const seenSet = new Set(seenVerseIds);
  const unseen = pool.filter((v) => !seenSet.has(v.id));
  const candidates = unseen.length > 0 ? unseen : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function pickDrakeDissVerse(seenVerseIds: string[] = []): HairyMaggVerse {
  return pickVerseForHairyMaggCue('drake_diss', seenVerseIds);
}
