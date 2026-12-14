export interface EgyptianCritterWhisper {
  id: string;
  deityOrMyth: string;
  line: string;
  sourceNote: string;
}

export interface EgyptianMythFragment {
  id: string;
  title: string;
  deity: string;
  hieroglyphicConcept: string;
  reflection: string;
  primarySource: string;
}

export const EGYPTIAN_CAT_WHISPERS: EgyptianCritterWhisper[] = [
  {
    id: 'cat_mau_heliopolis',
    deityOrMyth: 'Mau of Heliopolis & Apophis',
    line: 'Yes, I am the Great Tomcat beneath the persea-tree of Iunu, and yes, I still slice coiled serpents before breakfast—though around Spadina it is mostly wet shoelaces and unfeathered chicken.',
    sourceNote: 'Book of the Dead (Pert em Hru), Spell 17',
  },
  {
    id: 'cat_bastet_bubastis',
    deityOrMyth: 'Bastet of Bubastis (Per-Bastet)',
    line: 'Shake a brass sistrum if you have one, tailor; seven hundred thousand pilgrims once danced down the river for me with wine and tambourines, whereas you lot shuffle ankle-deep in mystery fluid.',
    sourceNote: 'Herodotus, Histories II.60 & Bubastis Temple Inscriptions',
  },
  {
    id: 'cat_sekhmet_red_beer',
    deityOrMyth: 'Sekhmet, Eye of Ra & the Red Flood',
    line: 'Seven thousand jars of pomegranate-dyed barley beer once flooded the fields to make me sleep off my slaughter. Frankly, your Spadina puddle smells less appetizing and lacks malt.',
    sourceNote: 'Book of the Heavenly Cow (Tomb of Seti I)',
  },
  {
    id: 'cat_mafdet_executioner',
    deityOrMyth: 'Mafdet, First-Dynasty Serpent-Slayer',
    line: 'Before Bastet ever purred at a hearth, I leapt along the Pharaoh’s execution rod to sever viper throats. Step lively over the storm grates, or let me take first bite.',
    sourceNote: 'Palermo Stone & Pyramid Texts, Utterance 295',
  },
  {
    id: 'cat_pakhet_speos',
    deityOrMyth: 'Pakhet ("She Who Scratches")',
    line: 'I patrol the dry desert wadis where rain only falls in rumours and flash-floods. Your Toronno alleyways are merely limestone canyons with worse lighting and cheaper robes.',
    sourceNote: 'Speos Artemidos Inscription of Hatshepsut (Beni Hasan)',
  },
  {
    id: 'cat_tefnut_wandering',
    deityOrMyth: 'Tefnut, the Wandering Lioness of Nubia',
    line: 'When I stormed south in fury, the Nile shrank to dust until Djehuty talked me home with fables and spiced wine. Bring me a saucer of warm broth before you ask for moisture.',
    sourceNote: 'Myth of the Sun’s Eye (Demotic Papyrus Leiden I 384)',
  },
  {
    id: 'cat_nuit_azure',
    deityOrMyth: 'Nuit, Star-Goddess of Infinite Space',
    line: '"Every man and every woman is a star"—even the exhausted apprentice stitched into an ill-fitting wizard cloak at three in the morning. Look up past the smog, kitten.',
    sourceNote: 'Liber AL vel Legis I:3 & I:24 ("my word is six and fifty")',
  },
  {
    id: 'cat_hadit_core',
    deityOrMyth: 'Hadit, the Winged Globe at the Center',
    line: '"I am the flame that burns in every heart of man, and in the core of every star." Mostly, in this neighbourhood, I burn behind unwashed dumpster lids waiting for mackerel.',
    sourceNote: 'Liber AL vel Legis II:6',
  },
  {
    id: 'cat_ra_hoor_khuit',
    deityOrMyth: 'Ra-Hoor-Khuit, Lord of the New Aeon',
    line: 'The hawk-crowned child sits on the eastern throne with fire in his double wand, and you’re worried about clocking twelve hours at a sewing machine? "Abrahadabra!"—cut the thread.',
    sourceNote: 'Liber AL vel Legis III:1 & Stele of Revealing',
  },
  {
    id: 'cat_hoor_paar_kraat',
    deityOrMyth: 'Hoor-paar-kraat (Harpocrates), Lord of Silence',
    line: 'One finger on the lip, perched upon the lotus above two crocodiles: that is how Atu 0 The Fool walks across a sewer grate without looking down.',
    sourceNote: 'Crowley, The Book of Thoth (Atu 0) & Metternich Stele',
  },
  {
    id: 'cat_ankh_af_na_khonsu',
    deityOrMyth: 'Ankh-af-na-khonsu & the Stele of Revealing',
    line: 'A Theban priest of Montu wrote his heart’s plea on painted wood, and two millennia later a plump Englishman in Cairo found it already catalogued 666 and overturned the Old Aeon. Cats notice these ironies.',
    sourceNote: 'Stele of Revealing (Cairo Museum Bulaq 666 / A 9422)',
  },
  {
    id: 'cat_anubis_scales',
    deityOrMyth: 'Anubis (Inpu), Lord of the Sacred Land',
    line: 'My jackal cousin steadies the bronze plummet while the feather of Ma’at ticks like a pocket watch. Don’t grease the scale with chicken fat; he hates fingerprints.',
    sourceNote: 'Book of the Dead, Spell 125 (Papyrus of Ani)',
  },
  {
    id: 'cat_thoth_tahuti',
    deityOrMyth: 'Thoth (Djehuty / Tahuti), Scribe of Two Horizons',
    line: 'Ibis-headed Tahuti dips his reed pen at the balance and cries the tally; in your tarot he holds the caduceus of Atu I The Magus, though here he mostly edits bad bylaws.',
    sourceNote: 'Book of the Dead, Spell 125 & Liber 777 (Path 12, Beth)',
  },
  {
    id: 'cat_isis_weret_hekau',
    deityOrMyth: 'Isis (Aset), Great of Magic',
    line: 'I gathered thirteen scattered pieces from the reeds and sang breath back into dead cedar. Stitching twenty-two Major Trumps together across Toronno is light embroidery by comparison.',
    sourceNote: 'Plutarch, De Iside et Osiride 18 & Coffin Texts Spell 148',
  },
  {
    id: 'cat_nephthys_twilight',
    deityOrMyth: 'Nephthys (Nebet-Het), Lady of the House',
    line: 'Where my sister Isis weeps in the bright courtyard, I guard the damp doorway after dusk. Every deserted stairwell in Queen West has my pawprint in the dust.',
    sourceNote: 'Pyramid Texts, Utterance 593 & Bremner-Rhind Papyrus',
  },
  {
    id: 'cat_osiris_wennefer',
    deityOrMyth: 'Osiris (Asar), Foremost of the Westerners',
    line: 'The green-faced Slain King gave you bread, barley, and two thousand years of pious guilt. The Aeon has turned, boy; even the grain-mummies in the museum are stretching.',
    sourceNote: 'Book of the Dead, Spell 1 & Liber AL vel Legis III:34',
  },
  {
    id: 'cat_hathor_turquoise',
    deityOrMyth: 'Hathor, Lady of Turquoise & the Fig-Tree',
    line: 'Once I poured cool water from the nehet-fig branches for thirsty souls in the necropolis. Now I crouch on a rusted fire escape watching you drink lukewarm coffee.',
    sourceNote: 'Dendera Crypt Inscriptions & Book of the Dead, Spell 52',
  },
  {
    id: 'cat_maat_feather',
    deityOrMyth: 'Ma’at, Feather of Cosmic Adjustment',
    line: 'Truth is not an opinion, nor an apology to your foreman; it is an ostrich plume balanced so cleanly that Atu VIII Adjustment hangs dead still in the draft.',
    sourceNote: 'Book of the Dead, Spell 125 & Crowley, The Book of Thoth (Atu VIII)',
  },
  {
    id: 'cat_khepri_scarab',
    deityOrMyth: 'Khepri, the Dawn-Scarab of Becoming',
    line: 'All night a black beetle rolls the dead sun through the mud of the Duat so morning doesn’t cancel itself. Keep pushing your cart of rags, little scarab.',
    sourceNote: 'Amduat, 12th Hour & Pyramid Texts, Utterance 600',
  },
  {
    id: 'cat_ptah_memphis',
    deityOrMyth: 'Ptah of Memphis, Architect by Tongue',
    line: 'First the thought forms in the heart, then the tongue speaks it into stone and sinew. Watch what you mutter under your breath when you step in the red puddle.',
    sourceNote: 'Memphite Theology (Shabaka Stone, British Museum EA 498)',
  },
  {
    id: 'cat_sobek_shedet',
    deityOrMyth: 'Sobek of Shedet, Lord of the Dark Waters',
    line: 'He rises green-scaled from the primordial Nun and snaps at every careless ankle in the marsh. Why do you think nobody swims off Harbourfront after midnight?',
    sourceNote: 'Pyramid Texts, Utterance 317 (Hymn to Sobek)',
  },
  {
    id: 'cat_khonsu_traveller',
    deityOrMyth: 'Khonsu, the Lunar Traveller of Thebes',
    line: 'Silver crescent upon his brow, crossing the sky to heal a princess by three passes of the hand—if Baron du Pot-Kettle had whiskers, he’d claim Khonsu as his thesis advisor.',
    sourceNote: 'Bentresh Stele (Louvre C 284) & Karnak Khonsu Temple',
  },
  {
    id: 'cat_wepwawet_opener',
    deityOrMyth: 'Wepwawet, Opener of the Ways',
    line: 'A grey wolf-standard marches ahead of the procession to clear the crossroads of ambush. Follow a stray down Spadina if you want the true shortcut past Osgoode.',
    sourceNote: 'Abydos Stela of Ikhernofret & Pyramid Texts, Utterance 126',
  },
  {
    id: 'cat_ammit_devourer',
    deityOrMyth: 'Ammit, Devourer Beneath the Scales',
    line: 'Part crocodile, part lioness, part hippopotamus—and utterly bored when nobody’s heart weighs heavier than a feather. At least throw her a gristly chicken wing.',
    sourceNote: 'Book of the Dead, Spell 125 Vignette (Papyrus of Hunefer)',
  },
];

export const EGYPTIAN_MOUSE_WHISPERS: EgyptianCritterWhisper[] = [
  {
    id: 'mouse_letopolis_shrew',
    deityOrMyth: 'Shrew-Mouse of Letopolis (Khem)',
    line: 'In Letopolis they cast bronze shrines for us shrews because Horus Khenty-en-irty is blind in the light and sees best in pitch dark. Turn off your lantern and ask me for directions.',
    sourceNote: 'Votive Shrew Bronzes of Letopolis & Horus Merty Cult',
  },
  {
    id: 'mouse_herodotus_ptah',
    deityOrMyth: 'Herodotus II.141 — Field-Mice of Ptah',
    line: 'When Sennacherib marched on Pelusium, Ptah sent my grand-uncles overnight to chew every Assyrian bowstring, quiver, and shield-strap to lint. Never mock a rodent near a loom.',
    sourceNote: 'Herodotus, Histories II.141 (Temple of Hephaestus/Ptah at Memphis)',
  },
  {
    id: 'mouse_pert_em_hru',
    deityOrMyth: 'Pert em Hru — "Coming Forth by Day"',
    line: 'You call it the Book of the Dead, which shows how morbid Toronno is; the scribes called it Coming Forth by Day, mostly so they wouldn’t walk upside down eating filth.',
    sourceNote: 'Book of the Dead, Spells 51–53 & Rubric of Spell 1',
  },
  {
    id: 'mouse_forty_two_confessions',
    deityOrMyth: 'The 42 Negative Confessions in Ma’aty',
    line: '"I have not falsified the grain-measure; I have not stolen milk from the mouths of babes." Try reciting all forty-two to the landlord on King Street without blinking.',
    sourceNote: 'Book of the Dead, Spell 125 (Hall of Two Truths)',
  },
  {
    id: 'mouse_amduat_hours',
    deityOrMyth: 'Amduat — The Twelve Hours of the Night',
    line: 'At dusk Ra enters the western mountain as flesh-wrapped Auf-Ra, towed past sandbanks and boiling pits until dawn. Your night shift on Spadina ends around the Eighth Hour.',
    sourceNote: 'Amduat (Book of the Hidden Chamber, Tomb of Thutmose III)',
  },
  {
    id: 'mouse_book_of_gates',
    deityOrMyth: 'Book of Gates — Fire-Spitting Portals',
    line: 'Twelve massive gates, each guarded by a serpent named things like Scorcher-of-Faces. Unless you know the keeper’s name, the hinge won’t budge—ask at the Union Crypt turnstile.',
    sourceNote: 'Book of Gates (Alabaster Sarcophagus of Seti I)',
  },
  {
    id: 'mouse_book_of_caverns',
    deityOrMyth: 'Book of Caverns — Subterranean Cauldrons',
    line: 'Six black caverns beneath the granite where the sun lights up Osiris’s oval mound while traitors simmer upside down. Frankly, it reminds me of the steam-pipes under Bay Street.',
    sourceNote: 'Book of Caverns (Osireion at Abydos & Tomb of Ramesses VI)',
  },
  {
    id: 'mouse_ogdoad_hermopolis',
    deityOrMyth: 'The Ogdoad of Hermopolis (Khemenu)',
    line: 'Four frog-fathers and four serpent-mothers—Nun, Heh, Kek, and Amun with their consorts—paddling in primordial mud before light existed. Just like Kensington after thaw.',
    sourceNote: 'Hermopolitan Cosmogony & Coffin Texts, Spell 76',
  },
  {
    id: 'mouse_ennead_heliopolis',
    deityOrMyth: 'The Great Ennead of Heliopolis (Pesedjet)',
    line: 'Nine gods on one family tree, and half of them sue each other over inheritance for eighty years. Wait until you read the bylaws at Osgoode Hall.',
    sourceNote: 'Pyramid Texts, Utterance 600 & Papyrus Chester Beatty I',
  },
  {
    id: 'mouse_benben_bennu',
    deityOrMyth: 'The Benben Stone & Bennu Heron',
    line: 'A grey heron alighted on the first dry hillock out of the abyss and cried out, setting time in motion. Around here the first dry hillock is usually a streetcar island.',
    sourceNote: 'Book of the Dead, Spells 17 & 83 & Pyramid Texts Utterance 600',
  },
  {
    id: 'mouse_ushabti_spell6',
    deityOrMyth: 'Ushabti Figurines — Spell 6 ("Here Am I!")',
    line: 'They buried three hundred sixty-five little clay workers in a box so the noble wouldn’t have to haul silt in the hereafter. Twelve hours stitching wizard coats? You’re somebody’s ushabti.',
    sourceNote: 'Book of the Dead, Spell 6 (Faience Shabti Inscriptions)',
  },
  {
    id: 'mouse_four_sons_horus',
    deityOrMyth: 'The Four Canopic Sons of Horus',
    line: 'Imsety keeps the liver, Hapi the lungs, Duamutef the stomach, Qebehsenuef the guts—leaving only the heart inside the chest. Never carry all four organs in one soggy tote bag.',
    sourceNote: 'Pyramid Texts, Utterance 573 & Book of the Dead, Spell 151',
  },
  {
    id: 'mouse_seshat_books',
    deityOrMyth: 'Seshat, Mistress of the House of Books',
    line: 'Leopard-skinned Seshat wears the seven-rayed star and stretches the measuring cord before the first stone is laid. She hates crooked margins and miscounted minor trumps.',
    sourceNote: 'Palermo Stone & Reliefs of Abydos Temple of Seti I',
  },
  {
    id: 'mouse_khnum_potter',
    deityOrMyth: 'Khnum, Potter of Elephantine',
    line: 'On his spinning wheel at the First Cataract, the ram-god throws both your bones and your invisible double out of wet Nile clay. Mind the seam down your spine.',
    sourceNote: 'Famine Stele (Sehel Island) & Esna Temple Cosmology',
  },
  {
    id: 'mouse_bes_threshold',
    deityOrMyth: 'Bes, Bandy-Legged Guardian of Thresholds',
    line: 'Stick out your tongue, clash a copper pan, and look monstrous: that’s how Bes scares off night-terrors from the cradle. Frankly, it works on Toronno bailiffs too.',
    sourceNote: 'Magic Ivory Wands (Middle Kingdom) & Dendera Mammisi',
  },
  {
    id: 'mouse_taweret_mooring',
    deityOrMyth: 'Taweret, Hippopotamus of the Northern Sky',
    line: 'Down below she guards mothers in labour; up above in the circumpolar dark she leans on the crocodile-knife and holds Set’s Great Bear chained to the mooring post.',
    sourceNote: 'Astronomical Ceiling of Senenmut (TT353) & Papyrus Jumilhac',
  },
  {
    id: 'mouse_neith_veil',
    deityOrMyth: 'Neith of Sais, Weaver of the World',
    line: '"I am all that has been, and is, and shall be, and no mortal has ever lifted my veil." Take it from a mouse who lives behind the baseboard: leave her loom alone.',
    sourceNote: 'Plutarch, De Iside et Osiride 9 (Temple of Sais)',
  },
  {
    id: 'mouse_serqet_scorpion',
    deityOrMyth: 'Serqet, She Who Causes the Throat to Breathe',
    line: 'Keep a scorpion goddess as friend, not landlord; she ties the knots that choke Apophis, and opens the windpipe of anyone smothering under velvet curtains.',
    sourceNote: 'Book of the Dead, Spell 148 & Tomb of Tutankhamun Canopic Shrine',
  },
  {
    id: 'mouse_atum_complete',
    deityOrMyth: 'Atum, the Self-Begotten Complete One',
    line: 'Before there was anywhere to stand, Atum stood upon himself in the dark waters and sneezed out Air and Moisture. A sneeze with better cosmological follow-through than most.',
    sourceNote: 'Pyramid Texts, Utterance 527 & Coffin Texts, Spell 80',
  },
  {
    id: 'mouse_geb_nut',
    deityOrMyth: 'Geb & Nut, Separated by Shu',
    line: 'Every evening the sky-mother swallows the sun and every dawn she births it fresh between her thighs, while Earth lies laughing beneath. Try remembering that at the foot of Spadina.',
    sourceNote: 'Book of Nut (Cenotaph of Seti I at Abydos)',
  },
  {
    id: 'mouse_aaru_reeds',
    deityOrMyth: 'Sekhet-Aaru — The Field of Reeds',
    line: 'Barley seven cubits tall, iron walls glinting in the east, and cool canals where you’re still expected to plough unless you brought your ushabtis. Paradise always has paperwork.',
    sourceNote: 'Book of the Dead, Spell 110 (Vignette of Aaru)',
  },
  {
    id: 'mouse_ren_true_name',
    deityOrMyth: 'Ren — The Secret & True Name',
    line: 'Isis kneaded Ra’s spittle into clay, slipped a serpent under his heel, and wouldn’t heal him until he whispered his true Ren. Never give your real name to a stranger in a cloak.',
    sourceNote: 'Turin Papyrus 1993 (Legend of Isis and Ra)',
  },
  {
    id: 'mouse_five_parts_soul',
    deityOrMyth: 'Ib, Ka, Ba, Akh, & Sheut (Five Parts of the Soul)',
    line: 'You aren’t one thing: you’re a heart-ledger, a vital double, a wandering bird, a bright star-spark, and a shadow. When all five agree, you finally get a good night’s sleep.',
    sourceNote: 'Book of the Dead, Spells 30B, 89, 92 & Pyramid Texts',
  },
  {
    id: 'mouse_sokar_rosetau',
    deityOrMyth: 'Sokar of Rosetau, Lord of the Sandy Cavern',
    line: 'Deep in the Fifth Hour, where the solar boat turns into a double-headed serpent and glides over dry grit, Sokar grips the wings of hidden transformation. Mind the gravel in your boots.',
    sourceNote: 'Amduat, 4th & 5th Hours (Cavern of Sokar)',
  },
];

export const DILLON_CROW_LOVE_LINES: string[] = [
  'Honestly, crows are the only honest citizens left in Toronno. Look at those glossy black feathers and tell me I am wrong.',
  'I keep a handful of unsalted peanuts in my coat pocket strictly for the Spadina murder. Do not tell Coalbucket, he gets jealous.',
  'Look at that sleek little genius up there. A crow remembers faces for years, which already puts it ahead of every foreman on Queen Street.',
  'You hear that caw? That is the sound of a bird that refuses to pay rent and still owns every rooftop from Kensington to the lake.',
  'Good evening, my shiny friend. If you spot any dropped buttons, brass pins, or stray Tarot trumps, you know where to bring them.',
  'People always ask why I wear black wool at three in the morning. Look up at the streetlight wires. I am clearly trying to blend in with the crows.',
  'Wait, did that one just tilt its head at me? I think we are officially acquaintances now. Next week I bring walnuts.',
  'Every time a crow lands near me, my whole night gets better. They have the posture of tiny gothic professors who skipped the lecture to eat fries.',
  'Coalbucket calls them noisy sky rats, which is rich coming from a talking tin pail. Crows are scholars in velvet suits.',
  'You know a crow can solve a multistep puzzle faster than half the wizards in Osgoode Hall, and it does not even charge a consultation fee.',
  "Hello there, little wing. Take a lap over Queen's Park for me and tell the rest of the flock Dillon says hi.",
  'I swear that crow just winked. If it drops a bottle cap at my boots, I am keeping it on my workbench forever.',
  'Cats are ancient temple royalty, sure, but crows? Crows are my actual neighbours. Loud, nosy, dressed in ink, and always awake past midnight.',
  'Listen to that crisp, raspy caw echoing off the brick. Beats the streetcar brakes by a mile.',
  'If I ever get out of the garment sweatshop for good, I am retiring to a bench in Trinity Bellwoods with a bag of cashews and thirty crow friends.',
  'Look at those wings cutting through the fog. Pure velvet, zero wasted motion, and twice the dignity of any alderman at City Hall.',
  'Stay warm up on the eaves, buddy. If you see any unfeathered chicken sitting in a puddle, leave that one alone, trust me.',
  'My favourite part of walking Toronno at twilight is knowing at least six crows are quietly grading my cloak from the rooftops.',
];

export const EGYPTIAN_MYTH_FRAGMENTS: EgyptianMythFragment[] = [
  {
    id: 'frag_memphite_theology',
    title: 'Heart & Tongue on the Shabaka Stone',
    deity: 'Ptah of Memphis',
    hieroglyphicConcept: 'Sia & Hu (Perception & Creative Utterance)',
    reflection:
      'On the granite slab of King Shabaka, Ptah does not haul mud like Khnum or sneeze like Atum; he conceives the world inside the ib-heart and issues it across the teeth as Hu, creative speech. Walking past the sweatshop loading bay on Spadina, I feel the tawdry inversion of Memphis: twelve hours of scissors cutting wizard-overgarments out of synthetic serge so dull clerks can mutter borrowed spells they barely believe. Yet Crowley’s Atu I The Magus still stands over every workbench—Beth, the House of Mercury, reminding me that when heart and tongue actually align, cloth, streetcar wire, and cold ink become instruments of Will.',
    primarySource: 'Memphite Theology (Shabaka Stone, British Museum EA 498)',
  },
  {
    id: 'frag_heavenly_cow_sekhmet',
    title: 'Seven Thousand Jars Along Spadina',
    deity: 'Sekhmet / Hathor',
    hieroglyphicConcept: 'Sekhem (Overwhelming Power)',
    reflection:
      'In the Book of the Heavenly Cow, Ra unleashes Hathor-Sekhmet to punish rebellious mortals, then panics as she licks up blood across the fields. His remedy is wonderfully Toronno: crush red ochre from Elephantine into barley beer, flood the meadows three palms deep before dawn, and let the lioness drink herself into stupor at her own reflection. Tonight I slosh ankle-deep through crimson liquid on Spadina and wonder whether someone poured seven thousand jars to sedate the city—or whether the liquor simply seeped out of Atu XI Lust, where Babalon rides the Beast and drinks the cup of abominations until fear dissolves.',
    primarySource: 'Book of the Heavenly Cow (Tombs of Seti I & Tutankhamun)',
  },
  {
    id: 'frag_contendings_horus_set',
    title: 'Eighty Years in Osgoode’s Courtyard',
    deity: 'Horus & Set',
    hieroglyphicConcept: 'Kheper & Isfet (Lawful Succession vs. Chaos)',
    reflection:
      'Eighty years Horus and Set dragged their dispute before the Ennead—holding their breath as hippopotami beneath the Nile, racing stone boats smeared with plaster, slipping poisoned lettuce onto breakfast plates while Ra sulked on his back in a pavilion. Stepping up to Osgoode Hall’s iron fence tonight, I recognize the exact procedural exhaustion: two cosmic forces locked in endless cross-examination while the clerks file motions in triple ink. Coalbucket sneers that only fools sue for a throne, yet Qabalah insists Geburah and Chesed need that endless friction just to keep Tiphareth balanced in the middle.',
    primarySource: 'Papyrus Chester Beatty I (Contendings of Horus and Set)',
  },
  {
    id: 'frag_isis_secret_name',
    title: 'The Serpent Made of Spittle & Clay',
    deity: 'Isis & Ra',
    hieroglyphicConcept: 'Ren (The True & Secret Name)',
    reflection:
      'Aging Ra drooled along the path, and Isis—Weret-Hekau, Great of Magic—kneaded that royal spittle with dust into a venomous worm that struck his heel until his jaw chattered with fire. No priest could cure him; only by surrendering his hidden Ren from breast to breast did the poison relent. Baron du Pot-Kettle wrote that the true hypnotist never fights the subject’s outer pride, only uncovers the secret name humming behind the pulse. Tonight in Toronno every wet curbstone glistens like a test of whether I know my own Ren—or only the payroll number stitched on my overgarment tag.',
    primarySource: 'Turin Papyrus 1993 (Legend of Isis and the Secret Name of Ra)',
  },
  {
    id: 'frag_solar_barques',
    title: 'Mandjet & Mesektet in Harbourfront Fog',
    deity: 'Ra & Khepri',
    hieroglyphicConcept: 'Mandjet (Day-Barque) & Mesektet (Night-Barque)',
    reflection:
      'By day Ra rides the Mandjet boat from the turquoise sycomores of the east; by dusk he steps aboard the Mesektet barque and sinks into the western ridge of Manu as a ram-headed corpse. Watching Lake Aleister’s black swell slap the concrete piers at Harbourfront, I can almost see the tow-rope vanishing into the fog. Mesmer-Eyes insisted the human frame mirrors the earth as a two-poled magnet: waking tension at one end, nocturnal somnambulism at the other. Toronno after midnight belongs entirely to the Mesektet—passengers staring straight ahead, ferried through dark hours they will swear by morning never happened.',
    primarySource: 'Pyramid Texts & Coffin Texts, Spells 1030–1035',
  },
  {
    id: 'frag_opening_of_mouth',
    title: 'Meteoric Iron Against Dead Wax',
    deity: 'Anubis & Sem-Priest',
    hieroglyphicConcept: 'Wep-er (Opening of the Mouth)',
    reflection:
      'Before a funerary statue could eat bread or speak its spell in the Duat, priests touched its stone lips with an adze forged from bja-n-pet—iron fallen from heaven—alongside the foreleg of a calf and a forked pesesh-kef blade. In the Wax Foundry off Queen West, melting tallow smells eerily like cedar resin and natron. Puysé-Gourd discovered at Buzancy that under magnetic passes a mute peasant’s voice suddenly opened into lucidity, speaking diagnoses no waking doctor knew. Half the citizens of Toronno walk around with their mouths still shut like unpainted limestone, waiting for iron from the sky to crack the seal.',
    primarySource: 'Ritual of the Opening of the Mouth (Tomb of Rekhmire, TT100)',
  },
  {
    id: 'frag_stele_of_revealing',
    title: 'Cairo 666 Behind Glass in the Vault',
    deity: 'Ankh-af-na-khonsu & Ra-Hoor-Khuit',
    hieroglyphicConcept: 'Kheper (Solar Rebirth in the East)',
    reflection:
      'In March 1904 Rose Kelly pointed through the Bulaq Museum at painted wood catalogued as 666: Ankh-af-na-khonsu lifting incense to hawk-headed Ra-Hoor-Khuit beneath Hadit’s winged disk and Nuit’s star-arched belly. Standing in the cold basement of the ROM Vault, I feel that wooden plaque humming across a century of snow and brick. Crowley’s verse—"Above, the gemmed azure is / The naked splendour of Nuit"—sounds absurd beside Toronno’s yellow sodium lamps, yet the Stele remains an engine: it says the age of begging a slain god for scraps is finished, and every star must steer its own orbit.',
    primarySource: 'Stele of Revealing (Cairo Bulaq 666) & Liber AL vel Legis I:14',
  },
  {
    id: 'frag_amduat_hours_1_3',
    title: 'The Baboons of Wernes at Dusk',
    deity: 'Auf-Ra & the Watchful Baboons',
    hieroglyphicConcept: 'Duat (The Threshold of Night)',
    reflection:
      'In the First Hour of the Amduat, nine baboons open the western gate and sing to Ra as his solar flesh crosses the waters of Wernes—three hundred leagues of twilight river where the dead wake only when the barque passes their bank. At the Lower Don viaduct tonight, raccoons and night-hawks chatter from the concrete pilings with the exact sarcastic fidelity of Hermopolitan apes. Knee-Ache asked how long we can bear staring into the abyss before the abyss stares back; the Egyptians answered more practically: bring a flashlight, know the gatekeeper’s title, and keep paddling before the beam moves on.',
    primarySource: 'Amduat, Hours 1–3 (Tomb of Seti I, Valley of the Kings)',
  },
  {
    id: 'frag_amduat_rosetau_sokar',
    title: 'Dragging the Serpent Over Dry Sand',
    deity: 'Sokar & Auf-Ra',
    hieroglyphicConcept: 'Rosetau (Land of Dragging)',
    reflection:
      'Through the Fourth and Fifth Hours of the night there is no water left at all—only Rosetau, steep zigzag ramps of parched sand where the boat morphs into a fiery serpent and drags itself across Sokar’s sealed cavern. Beneath Union Station’s crypt-arches, the wind whistles through dry salt-grit left from winter streetcars, and I feel every ounce of Atu IX The Hermit: Yod, the solitary spark folded inside a brown cloak, carrying his own tiny lamp where no outside sun reaches. Coalbucket complains my boots squeak; I tell him even Ra’s hull scraped gravel in the Fifth Hour.',
    primarySource: 'Amduat, Hours 4–5 (Cavern of Sokar at Rosetau)',
  },
  {
    id: 'frag_amduat_hour_7_apophis',
    title: 'The Four-Hundred-Forty-Cubit Sandbank',
    deity: 'Apophis (Apep), Isis & Set',
    hieroglyphicConcept: 'Heka (Spellcraft Against Uncreation)',
    reflection:
      'At the Seventh Hour lies the most perilous bend in all the Duat: Apophis—Nehaher, "Dread of Face"—drinks the river dry across a sandbank four hundred and forty cubits long, and only Isis’s spoken heka and Set’s brass spear at the prow keep the sun from choking before midnight. Tonight, kicking past an unfeathered chicken carcass near a storm sewer, I realize chaos in Toronno rarely looks like a roaring dragon; it looks like inertia, damp wool, and twelve-hour shifts that eat tomorrow before it hatches. Yet even Set, the rowdy outsider, earns his berth at the prow when the serpent coils.',
    primarySource: 'Amduat, Hour 7 & Book of Overthrowing Apophis (Bremner-Rhind Papyrus)',
  },
  {
    id: 'frag_amduat_hour_12_serpent',
    title: 'Entering the Tail, Exiting the Jaws',
    deity: 'Khepri & Mehen',
    hieroglyphicConcept: 'Kheper (Self-Transformation at Dawn)',
    reflection:
      'In the Twelfth Hour of the Amduat, twelve gods pull the sun-barque backward through the giant serpent called Life-of-the-Gods: Ra goes in at the tail as an exhausted ram and bursts out of the mouth at sunrise as Khepri, the green scarab, leaving Osiris’s mummy coiled safely behind in the dark. Knee-Ache’s Eternal Recurrence feels suddenly less like a German headache and more like a night boat: you do not escape the tunnel by wishing it straight; you shed your stale corpse at the far wall and crawl out damp into dawn. Even Spadina looks forgivable at five a.m. if you enter tail-first.',
    primarySource: 'Amduat, Hour 12 & Knee-Ache, Thus Spoke Zarathustra III ("The Convalescent")',
  },
  {
    id: 'frag_weighing_heart_ani',
    title: 'Do Not Stand Against Me as a Witness',
    deity: 'Ma’at, Thoth & Ammit',
    hieroglyphicConcept: 'Ib (The Conscience-Heart on the Scales)',
    reflection:
      'In Spell 30B of Pert em Hru, the dead scribe doesn’t brag about perfection—he whispers urgently to his own scarab-shaped heart: "My heart of my mother, stand not up against me as a witness in the presence of the Lords of the Balance!" That terrified candour always moves me more than the forty-two denials of Spell 125. Walking past the cold marble porticoes of the Financial District, I picture bay-street chests rattling with unspoken confessions while Thoth’s ibis nib hovers over the ledger. In Atu VIII Adjustment, the sword hangs straight down between black and white; no bribe shifts a feather by a grain.',
    primarySource: 'Book of the Dead, Spells 30B & 125 (Papyrus of Ani, EA 10470)',
  },
  {
    id: 'frag_myth_distant_eye',
    title: 'The Lion, the Mouse & the Fable in the Glasshouse',
    deity: 'Tefnut & Thoth',
    hieroglyphicConcept: 'Sefekh (Pacification of Fury)',
    reflection:
      'When raging Tefnut stalked off to Nubia, Thoth tracked her down disguised as an ape and didn’t dare fight her claws; instead he told her the fable of a tiny mouse gnawing a hunter’s rope net free from around a trapped lion. Inside Allan Gardens’ steamy glasshouse, under palms fogged with tropical condensation, the lesson lands with quiet comedy: brute force snaps against iron, whereas patience and a sharp tooth undo the snare. Mesmer-Eyes observed the exact same law at his oak baquet—you never wrestle a convulsion; you tune the fluid until the lioness remembers she wanted to go home.',
    primarySource: 'Myth of the Sun’s Eye (Demotic Papyrus Leiden I 384)',
  },
  {
    id: 'frag_cannibal_hymn',
    title: 'Boiling the Gods at the Distillery',
    deity: 'Unas & Shesmu',
    hieroglyphicConcept: 'Akh & Heka (Assimilating Divine Potency)',
    reflection:
      'In Utterances 273–274 of the Pyramid Texts, King Unas steps onto the sky while stars darken, lassoes the gods, and boils their limbs in copper cauldrons so their heka settles straight into his belly before dawn. Looking up at the brick chimneys and copper stills of the Distillery Crucible, I can almost smell that ancient steam—not cannibalism of flesh, of course, though Toronno’s unfeathered chicken scraps raise questions, but the fierce alchemical hunger of Atu XIV Art. You dissolve what you worship inside the alembic until crown and dregs fuse into a single incorruptible gold.',
    primarySource: 'Pyramid Texts, Utterances 273–274 (Pyramid of Unas at Saqqara)',
  },
  {
    id: 'frag_tale_two_brothers',
    title: 'A Heart Hidden in a Cedar Blossom',
    deity: 'Bata & Anpu',
    hieroglyphicConcept: 'Ib vs. Ka (Externalized Vitality)',
    reflection:
      'In the Tale of Two Brothers, betrayed Bata cuts away his own heart and hides it atop a cedar blossom in the Valley of the Pine; whenever that tree is felled, he drops dead until Anpu sifts seven years through dust and drops the berry-heart into cold water. Walking Kensington’s narrow brick lanes after midnight, I meet dozens of people who clearly left their hearts on a shelf years ago—one in an office tower, another under a sewing table—running purely on habit until someone hands them a cup of rainwater. Qabalah places Yesod’s dream-moon right above Malkuth for a reason: what you hide in image still governs the pulse.',
    primarySource: 'Papyrus d’Orbiney (Tale of Two Brothers, British Museum EA 10183)',
  },
  {
    id: 'frag_bentresh_stele',
    title: 'Khonsu’s Three Passes Over Bakhtan',
    deity: 'Khonsu the Plan-Maker',
    hieroglyphicConcept: 'Sa (Protective Magnetic Fluid)',
    reflection:
      'According to the Bentresh Stele, Pharaoh sent the portable shrine of Khonsu-pa-ir-sekher seventeen months eastward to heal a possessed princess; the statue simply made a sa-protection pass over her head, and the stubborn spirit bowed politely and departed after demanding a banquet. Franz Mesmer-Eyes would have framed that granite slab in walnut! What ancient Thebans called sa—the vital current poured from crown to spine by the fingertips—Mesmer-Eyes called animal magnetism, and Puysé-Gourd proved it required neither brass bells nor incense, only quiet attention and unhurried hands in a dark room.',
    primarySource: 'Bentresh Stele (Louvre C 284) & Mesmer-Eyes, Mémoire sur la Découverte du Magnétisme Animal',
  },
  {
    id: 'frag_eloquent_peasant',
    title: 'Nine Speeches Over Stolen Donkeys',
    deity: 'Thoth & Ma’at',
    hieroglyphicConcept: 'Ma’at (Righteous Balance in Speech)',
    reflection:
      'A humble salt-trader named Khun-Anup lost his donkeys to a greedy landowner’s linen trick, marched to the magistrate, and delivered nine speeches so piercing on the nature of Ma’at that the king secretly ordered the scribe to keep him talking just to record every sentence. Near Queen’s Park tonight, watching damp flyers peel off lampposts, I admire that stubborn Egyptian conviction that crooked politics hates nothing worse than well-crafted prose. Knee-Ache mocked pious moralizers, yet even Zarathustra demanded speech that strikes like a hammer—never whining, always aiming straight at the false balance.',
    primarySource: 'The Eloquent Peasant (Papyrus Berlin 3023 & 3025)',
  },
  {
    id: 'frag_litany_of_ra',
    title: 'Seventy-Five Names Sinking into One Body',
    deity: 'Ra-Osiris',
    hieroglyphicConcept: 'Ba & Khat (Union of Solar Spirit and Corpse)',
    reflection:
      'In the tomb corridors of the Valley of the Kings, the Litany of Ra invokes seventy-five separate forms of the sun—the Shining One, the Hidden Lion, the Lord of the Cavern—before pronouncing the supreme secret of the Duat: "Ra rests in Osiris; Osiris rests in Ra." That single embrace is the whole mystery of Tiphareth meeting Yesod, or Sol and Luna clasped inside the glass egg of Atu VI The Lovers. Even here in Toronno, between an ankle-deep gutter and a grumpy German kettle named Coalbucket, light only turns real when it agrees to climb down into the mud.',
    primarySource: 'The Litany of Ra (Tomb of Thutmose III & Seti I)',
  },
  {
    id: 'frag_book_of_nut_decans',
    title: 'Seventy Days Beneath the Horizon',
    deity: 'Nut & the Thirty-Six Decans',
    hieroglyphicConcept: 'Bakhtiu (Star-Decans Dying & Rising)',
    reflection:
      'The Book of Nut carved into Seti I’s cenotaph explains why the thirty-six decan stars vanish for seventy days each year before rising cleanly at dawn: they have entered the Duat to be embalmed, purified in natron, and reborn just like an initiate. Standing over the cold brickwork of the Star Cistern, I count off the thirty-six Minor Arcana small cards—numbered Twos through Tens across Wands, Cups, Swords, and Disks—each ruled by a ten-degree slice of zodiacal sky. When a whole winter in Toronno drags by without sunlight, it helps to remember even Sirius spends seventy nights underground.',
    primarySource: 'Book of Nut (Cenotaph of Seti I at Abydos) & Crowley, Liber 777',
  },
  {
    id: 'frag_heb_sed_jubilee',
    title: 'The Thirty-Year Sprint Between Cairns',
    deity: 'Horus & Wepwawet',
    hieroglyphicConcept: 'Heb-Sed (Jubilee Renewal of the Ka)',
    reflection:
      'After thirty years on the throne, an aging pharaoh had to tie a bull’s tail to his kilt and sprint barefoot between limestone boundary cairns before the gathered nomes, proving his ka had not gone stale or bureaucratic. In the Philosopher’s Cloister at U of T, half the tenured wizards haven’t broken a sweat since 1987, yet they guard dusty robes as if tenure were immortality. Crowley’s Atu IV The Emperor—Tzaddi, the ram-crowned ruler—demands raw fire and decisive motion, not cushions; if the king can’t outrun his own shadow, someone younger takes the double crown.',
    primarySource: 'Step Pyramid Heb-Sed Reliefs of Djoser (Saqqara) & Liber AL I:57',
  },
  {
    id: 'frag_edfu_horus_harpoon',
    title: 'The Red Hippopotamus at Fort York',
    deity: 'Horus Behdety & Isis',
    hieroglyphicConcept: 'Mesen (Harpoon-Craft of the Horizon)',
    reflection:
      'Along the inner walls of Edfu Temple, Horus of Behdet hunts Set across the marshes as a huge red hippopotamus, pinning nose, snout, and flank with copper harpoons while Isis stands behind the reed skiff chanting courage. Out by Fort York’s damp ramparts, where wind off the lake cuts straight through wool, I catch myself gripping a cardboard cup like a bronze shaft. The battle isn’t out on the water; it’s inside the sternum, where lethargy balloons into a red beast and dares you to stop walking. Only one thing settles a hippopotamus in the dark: aim for the snout and don’t drop the line.',
    primarySource: 'Edfu Myth of Horus (Temple of Horus at Edfu, Ptolemaic Pylon Reliefs)',
  },
  {
    id: 'frag_ogdoad_island_flame',
    title: 'Frog-Fathers on the Island of Flame',
    deity: 'The Ogdoad of Hermopolis',
    hieroglyphicConcept: 'Nun & Kek (Infinite Waters & Primordial Night)',
    reflection:
      'Before Heliopolis drew neat lines in the sand, Hermopolis worshipped four pairs of amphibians and snakes churning blind infinity—Nun, Heh, Kek, and Amun—until a mound called the Island of Flame nudged up through the black tide and cracked open the cosmic egg. At Trinity Bellwoods at two in the morning, beneath bare maples dripping over wet gravel, the city feels much closer to Khemenu’s swamp than to polished marble. Atu XX The Aeon announces a child crowned on a blazing throne, yet every dawn still hatches out of frog-pond silence where nobody knows the first word.',
    primarySource: 'Coffin Texts, Spell 76 & Hermopolitan Temple Inscriptions',
  },
  {
    id: 'frag_ba_sheut_false_door',
    title: 'A Painted Door for the Bird & the Shadow',
    deity: 'Osiris & the Ba-Bird',
    hieroglyphicConcept: 'Ba (Mobile Soul) & Sheut (Shadow)',
    reflection:
      'Egyptian tomb-chapels always carved a false door on the west wall—never meant to swing on hinges, only to let the human-headed ba-bird slip out at sunrise and perch among palm tops before flying back down the shaft to warm its mummy at night. Along the Annex’s crooked front porches, watching curtains stir behind dark bay windows, I think of Baron du Pot-Kettle peering into his charcoal-ink magnetic mirror until consciousness detached from the chair. We carry a falcon inside a ribcage and a shadow pinned to our heels; Toronno only looks cramped to people who never check the false door.',
    primarySource: 'Book of the Dead, Spell 89 & Spell 92 ("Opening the Tomb to the Soul and Shadow")',
  },
  {
    id: 'frag_ushabti_sweatshop',
    title: 'Twelve Hours as Somebody’s Clay Answerer',
    deity: 'Osiris & the Ushabti',
    hieroglyphicConcept: 'Ushabti ("The Answerer")',
    reflection:
      'Spell 6 inscribed across blue-glazed shabtis commands the figurine to spring awake if the deceased is ever drafted to clear ditches, haul sand from west to east, or plant barley in the Field of Reeds: "Here am I! You shall say!" Sitting at a treadle machine in the Spadina sweatshop sewing forty-dollar velvet wizard-overgarments for suburban warlocks, I feel like an ushabti whose owner died too cheap to supply lunch. Yet even a clay figurine wakes up the instant it stops answering the foreman’s call and pockets its needle for the Great Work.',
    primarySource: 'Book of the Dead, Spell 6 (New Kingdom Shabti Formula)',
  },
  {
    id: 'frag_isfet_vs_maat',
    title: 'Rust & Crookedness Creeping Over the Bank',
    deity: 'Ma’at & Isfet',
    hieroglyphicConcept: 'Ma’at (Harmony) vs. Isfet (Unraveling)',
    reflection:
      'Isfet never meant "sin" in the nervous Sunday-school sense; it meant the river breaking its dyke, the plumb-line leaning half an inch left, the lie told to save an afternoon’s inconvenience. Riding past Riverdale Viaduct above the dark valley, I see how easily Toronno slips toward Isfet—not with brimstone, just damp neglect, broken bulbs, and the cynical shrug of people too tired to mend a hinge. Knee-Ache wrote that one must still have chaos in oneself to give birth to a dancing star; Egypt added the counterweight: you still have to keep the irrigation canal straight.',
    primarySource: 'Admonitions of Ipuwer (Papyrus Leiden I 344) & Prophecies of Neferti',
  },
  {
    id: 'frag_heka_eldest_force',
    title: 'Elder Than the Gods Themselves',
    deity: 'Heka',
    hieroglyphicConcept: 'Heka (Primordial Magical Force)',
    reflection:
      'In Coffin Texts Spell 261, Heka—personified Magick—speaks bluntly to the older gods: "To me belonged the universe before you gods had come into being; you came afterward because I am the eldest." Crowley echoes that exact arrogance when defining Magick as the Science and Art of causing Change in conformity with Will. Under the quiet eaves of St. James Nave, where stained glass stays black from outside, I realize prayer without Heka is just begging the ceiling, whereas Heka without Ma’at is a drunk wielding a blowtorch. Both sit side by side in the solar boat.',
    primarySource: 'Coffin Texts, Spell 261 & Crowley, Magick in Theory and Practice',
  },
  {
    id: 'frag_sistrum_harmonica',
    title: 'Brass Rattles & Glass Bowls in the Salon',
    deity: 'Bastet & Hathor',
    hieroglyphicConcept: 'Sesheshet (The Pacifying Sistrum)',
    reflection:
      'Temple priestesses shook the arched sesheshet-sistrum so its loose metal crossbars hissed like wind through papyrus reeds, soothing the fiery Eye of Ra before it scorched the floor. Inside the Velvet Salon off Queen West, Franz Mesmer-Eyes’s own glass harmonica hums with damp fingertips circling crystal rims until guests slump sideways in tearful release. Whether you call it Hathor’s rattle or magnetic resonance, the nerve-strings of Toronno are wound tight as piano wire tonight; a single clear ring can undo ten hours of clenching.',
    primarySource: 'Dendera Sistrum Hymns & Mesmer-Eyes, Précis Historique des Faits Relatifs au Magnétisme Animal',
  },
  {
    id: 'frag_nemes_uraeus',
    title: 'Two Ladies Coiled Above the Brow',
    deity: 'Wadjet & Nekhbet',
    hieroglyphicConcept: 'Nebty (Vulture of Upper & Cobra of Lower Egypt)',
    reflection:
      'Between the striped pleats of the royal nemes headdress crouch Wadjet the cobra and Nekhbet the white vulture—not ornaments, but living spitfire guarding the third eye against illusion. Crowley maps that coiled serpent to Hadit’s central spark rising up the Tree’s spinal column toward Kether, Atu 0 crowned by pure flame. Even my battered coalbucket seems to sprout two grumpy eyebrows whenever I pass a shop mirror on Queen West; perhaps every Toronno pedestrian wears an invisible uraeus, waiting for something worthy to hiss at.',
    primarySource: 'Pyramid Texts, Utterance 220 (Hymn to the Crowns) & Liber 777',
  },
  {
    id: 'frag_seventy_days_natron',
    title: 'Salt, Resin & the Fear of Forgetting',
    deity: 'Anubis',
    hieroglyphicConcept: 'Wadj (Enduring Greenness Through Preservation)',
    reflection:
      'Seventy days in dry desert natron, followed by fifteen days wrapping every single toe in linen strips inscribed with protective spells—all so the ba-bird wouldn’t return from the sky and fail to recognize its own house. Modern Toronno builds glass towers over demolished brickworks in seven months and forgets what stood there by Tuesday. In Casa Loma’s stone shadow, smelling candle grease and wet cedar, I side with Anubis: memory is an art of careful salting, and a city without tombs soon loses track of why it bothered waking up.',
    primarySource: 'Herodotus, Histories II.86–88 & Apis Embalming Ritual (Papyrus Vindobonensis 3873)',
  },
  {
    id: 'frag_four_sons_worlds',
    title: 'Four Alabaster Jars & Four Worlds',
    deity: 'Imsety, Hapi, Duamutef & Qebehsenuef',
    hieroglyphicConcept: 'Four Pillars of Shu & Four Canopic Guardians',
    reflection:
      'Egyptian embalmers sorted the soft internal organs into four jars—human, baboon, jackal, falcon—matched to four cardinal winds and four goddess-protectors: Isis, Nephthys, Neith, and Serqet. In Hermetic Qabalah those four quarters bloom into Atziluth, Briah, Yetzirah, and Assiah—Wands, Cups, Swords, and Disks—leaving only the heart at Tiphareth’s center to face the scale alone. Carrying a satchel heavy with copper wire, dried soup, and battered tarot proofs down Danforth Lantern Row, I check my own four jars: fire in the gut, cold wind in the lungs, and the heart still ticking.',
    primarySource: 'Book of the Dead, Spell 151 & Crowley, The Book of Thoth (Four Worlds)',
  },
  {
    id: 'frag_book_two_ways',
    title: 'Water Road, Fire Road & the Lake Between',
    deity: 'Osiris & Thoth',
    hieroglyphicConcept: 'Rosetau (Map of the Twin Paths)',
    reflection:
      'Painted across the cedar floors of Middle Kingdom coffins from el-Bersha, the Book of Two Ways traces two crooked roads toward Rosetau—one blue canal of cold water, one red lane of leaping flame—separated by an impassable Lake of Fire. On the Qabalistic Tree of Life, the adept chooses between the lightning-zig-zag of the Serpent of Wisdom and the straight Arrow of the Middle Pillar. Standing at Yonge and Dundas with neon buzzing over red-soaked asphalt, both roads look oddly local: wet boots to the left, burning neon to the right, and Rosetau somewhere beneath the subway grates.',
    primarySource: 'Coffin Texts, Spells 1029–1130 (Book of Two Ways, el-Bersha)',
  },
  {
    id: 'frag_tyet_and_djed',
    title: 'Blood-Knot & Cedar Backbone on the Ridge',
    deity: 'Isis & Osiris',
    hieroglyphicConcept: 'Tyet (Knot of Isis) & Djed (Pillar of Stability)',
    reflection:
      'Paired in almost every tomb wall stand the Tyet—a crimson loop of Isis’s menstrual linen tied in Spell 156—and the four-tiered Djed pillar, spine of Osiris raised upright by ropes at Memphis’s new year. That red-and-white marriage is pure Atu XIV Art: the Lion and the Eagle poured together in the cauldron until stability and passion stop fighting. Climbing St. Clair Escarpment above Toronno’s blinking grid, I finally feel both glyphs lock into place inside my ribs—the red fluid in my cuffs, the steady backbone beneath my coat, and one last card waiting to be trumped.',
    primarySource: 'Book of the Dead, Spells 155–156 (Gold Djed & Red Jasper Tyet)',
  },
];
