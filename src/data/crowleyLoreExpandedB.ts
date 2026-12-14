import type { DillonNpcExchange } from './dillonDialogues';
import type { ZenBanterEntry } from './coalbucketZenPool';

/**
 * Crowley & Thelema Deep Dialogue Compendium II (NPCs 10..19)
 * 100 new interrupted exchanges (10 per NPC × 10 NPCs = 300 unique lines).
 */
export const EXTRA_NPC_DIALOGUES_B: Record<string, DillonNpcExchange[]> = {
  // =========================================================================
  // 10. BARNABY THE PAN-BARKER (Yonge-Dundas, Atu XV The Devil / Ayin / Pan)
  // =========================================================================
  npc_barnaby: [
    {
      id: 'barnaby_ex_b1',
      topicTag: 'Oswald Wirth’s Baphomet vs. Crowley’s Leaping Pan',
      dillonSpeech:
        'Barnaby, comparing Oswald Wirth’s Le Tarot des imagiers du Moyen Âge with Crowley’s Atu XV is fascinating—Wirth keeps the didactic Masonic torch-bearer warning against instinctual slavery, whereas Crowley’s Thoth Devil turns Ayin and Capricorn into pure Dionysian Pan leaping straight up the cliff of Assiah with zero shame—',
      npcInterrupt:
        'OH, MERCY ON YONGE STREET, STOP WAVING FRENCH MONOGRAPHS AT MY GOAT HORNS! Wirth never stood ankle-deep in crimson slush hawking four-bit prophecies under a flickering dumpling marquee! IO PAN!',
      dillonQuietNote:
        'He tapped my forehead with a painted bone die and yelled "LAETITIA!" Honestly, Oswald Wirth would probably faint if he ever visited Yonge-Dundas at 2 a.m.'
    },
    {
      id: 'barnaby_ex_b2',
      topicTag: 'Thelema vs. Boulema in the Neon Crowd',
      dillonSpeech:
        'You know what separates true Thelema from ordinary Greek boulema? Boulema is the tight, calculating spreadsheet-plan of an anxious ego trying to control outcomes, while Thelema—mathematically 93, identical to Agape—is the spontaneous, joyful orbit of Capricorn’s mountain goat leaping without a safety harness—',
      npcInterrupt:
        'SOLD TO THE SAD TAILOR IN THE WET WOOL COAT! One spontaneous leap into the Dundas crosswalk, zero spreadsheets! Step right up, folks, watch Dillon calculate his own joy into a coma!',
      dillonQuietNote:
        'Okay, "calculating his own joy into a coma" stung just accurately enough to make me laugh. Maybe I should stop grading my own spontaneity.'
    },
    {
      id: 'barnaby_ex_b3',
      topicTag: 'Yuri Lotman’s Semiosphere & the Carnival Periphery',
      dillonSpeech:
        'Yuri Lotman argued that every cultural semiosphere renews itself along its chaotic, rowdy periphery rather than its stiff institutional centre—which makes Yonge-Dundas and your brass kazoo the exact translation boundary where stuffy Toronno respectability cracks open into live esoteric voltage—',
      npcInterrupt:
        'BWAAP! HEAR THAT, CITIZENS OF THE PERIPHERY?! The Spadina scholar just certified my kazoo as a bilingual semiotic boundary! Two unfeathered wings for a reading, half-price for heretics!',
      dillonQuietNote:
        'Three passing night-owls actually applauded. Lotman never dreamed his semiosphere theory would double a horned quack’s foot traffic.'
    },
    {
      id: 'barnaby_ex_b4',
      topicTag: 'Baron du Pot-Kettle’s Fascination & Street-Corner Hypnosis',
      dillonSpeech:
        'Wait—when you rattle those bone dice in rhythm under the pulsing LED towers, you’re practically running Baron du Pot-Kettle’s magnetic fascination outdoors: arresting the commuter’s scattered attention long enough for James Braid-Knot’s neuro-hypnotic trance to snap awake in reverse—',
      npcInterrupt:
        'HEY! Don’t reveal the trade secrets in front of the bylaw inspector! It’s pure organic Capricorn charisma, Dillon—strictly non-taxable and one hundred percent street-legal!',
      dillonQuietNote:
        'A bylaw officer genuinely walked right past us staring serenely at a floating neon noodle bowl. Barnaby’s eye-fixation game is terrifyingly effective.'
    },
    {
      id: 'barnaby_ex_b5',
      topicTag: 'Liber 777 Four Colour Scales of Ayin',
      dillonSpeech:
        'In Liber 777, Path 26—Ayin, linking Tiphareth to Hod—shifts from Indigo in the King Scale of Atziluth down to Black in the Queen Scale and Cold Dark Grey in the Empress Scale of Assiah, proving that what looks grimy on wet asphalt is actually ultra-violet solar fire condensed—',
      npcInterrupt:
        'PUER! ROLLED PUER ON A NEWSPAPER BOX! Quit reciting colour charts at midnight, tailor—even Indigo turns muddy when a streetcar splashes red brine across your shins!',
      dillonQuietNote:
        'My shins are indeed Cold Dark Grey mixed with crimson. Still, knowing there’s Indigo hiding inside Assiah makes the puddle feel slightly less hostile.'
    },
    {
      id: 'barnaby_ex_b6',
      topicTag: 'Erich Neumann’s Phallic-Chthonic Vitality & Pan',
      dillonSpeech:
        'Erich Neumann describes how repressed chthonic earth-energy turns monstrous only when consciousness tries to wall it out—so Atu XV’s horned goat isn’t an enemy of Kether at all, it’s the earthy root of vitality keeping the whole Tree of Life from drying into brittle ivory—',
      npcInterrupt:
        'AMEN AND PASS THE DRUMSTICK! Tell that to the sourpusses up on Bloor who think enlightenment means never laughing loud enough to scare a pigeon! IO PAN, IO POULTRY!',
      dillonQuietNote:
        'A pigeon actually landed on his left brass horn and refused to budge. Maybe chthonic earth-energy just smells like salted popcorn.'
    },
    {
      id: 'barnaby_ex_b7',
      topicTag: 'Trionfi Parades & Gilded Deal-Makers',
      dillonSpeech:
        'In fifteenth-century Italy, Tarot Trumps were called trionfi—allegorical carnival floats mocking mortal vanity one parade-wagon after another—which makes watching loud real-estate moguls brag about having "the hugest, most winning Trumps" an unintentional medieval satire—',
      npcInterrupt:
        'STEP RIGHT UP TO BARNABY’S PARADE FLOAT, FOLKS! Zero gold-plated condos, zero fake deals—just honest bone dice and a goat who knows every billboard eventually blows a fuse!',
      dillonQuietNote:
        'Right on cue, one gigantic illuminated letter on the tower above us buzzed and went dark. The medieval trionfi really do always get the last word.'
    },
    {
      id: 'barnaby_ex_b8',
      topicTag: 'Liber XV Gnostic Mass & Hymn to Pan',
      dillonSpeech:
        'Crowley’s Hymn to Pan—"Thrill with lissome lust of the light, O man! My man!"—sounds wild on the page, yet paired with the Wu-Wei simplicity of Taoism it’s really asking us to stop strangling our own aliveness under twelve-hour fluorescent sewing lamps—',
      npcInterrupt:
        'WHOA, QUIET DOWN WITH THE SENSUAL POETRY, KID—you’re making the fire hydrant blush! Shake out those cramped Spadina wrists and rattle my cup instead!',
      dillonQuietNote:
        'I actually shook out my wrists and heard three knuckles pop. Maybe a little Dionysian noise really is better medicine than brooding.'
    },
    {
      id: 'barnaby_ex_b9',
      topicTag: 'Ewk & the Rainy Street-Corner Busker',
      dillonSpeech:
        'Wait—hearing your brass kazoo over the hiss of Dundas traffic just shook loose the sharpest half-memory: standing under a leaking cinema marquee right around here with Ewk, laughing so hard at a terrible street magician that we missed two streetcars, except when I picture Ewk’s smile—',
      npcInterrupt:
        'ALBUS! Rolled Albus—clear white light, lad! Don’t squeeze a good laugh till it cries, Dillon; tip your hat to whoever stood under that marquee with you and keep dancing!',
      dillonQuietNote:
        'Barnaby actually lowered his voice for a whole sentence. Weird how a carnival barker knows exactly when to put down the megaphone.'
    },
    {
      id: 'barnaby_ex_b10',
      topicTag: 'The Ten of Disks & Honest Street Value',
      dillonSpeech:
        'In the Thoth deck, the Ten of Disks—Mercury in Virgo, Lord of Wealth—shows coins arranged as the Tree of Life itself, reminding us that even Malkuth currency is only meaningful when it circulates like blood instead of hoarding itself inside dead obsidian vaults—',
      npcInterrupt:
        'CIRCULATE A DRUMSTICK INTO MY TIN CUP THEN, SCHOLAR! Mercury in Virgo says generosity buys dry socks, and hoarding buys nothing but mildew! IO PAN!',
      dillonQuietNote:
        'Hard to argue with Mercury in Virgo when the man is grinning through brass horns in a midnight downpour. I tossed him a spare wing for luck.'
    }
  ],

  // =========================================================================
  // 11. FRIAR VAU OF THE SECRET PIPES (St. James Nave, Atu V Hierophant / Vau)
  // =========================================================================
  npc_friar_vau: [
    {
      id: 'vau_ex_b1',
      topicTag: 'Vau as Tetragrammaton’s Son & Tiphareth Bridge',
      dillonSpeech:
        'Friar Vau, what makes your letter so pivotal in Qabalah is that Vau—numerical value six—is the Son in YHVH, binding Chokmah and Chesed on Path 16 while echoing Tiphareth’s six-fold hexagram, meaning the Hierophant’s true job isn’t barking rules from a pulpit, it’s tuning—',
      npcInterrupt:
        '[F-SHARP PEDAL ROARS THROUGH THE STONE FLOOR!] Bless your six-fold hexagram, my son, and forgive the sub-octave coupler—the stone piers love a firm Taurus fifth far better than theology!',
      dillonQuietNote:
        'Every candle flame in the nave dipped two inches in unison. Honestly, a cathedral organ is the most polite way imaginable to be cut off mid-clause.'
    },
    {
      id: 'vau_ex_b2',
      topicTag: 'Oswald Wirth’s Pope vs. Crowley’s Child in the Pentagram',
      dillonSpeech:
        'Look at the contrast between Oswald Wirth’s Atu V—a solemn bearded Pope blessing two kneeling clerics in traditional French occultism—and Lady Frieda Harris’s Thoth Hierophant, where the golden dancing Child of Horus stands right inside the central pentagram while Isis faces forward—',
      npcInterrupt:
        'Careful, Dillon—the verger still thinks our stained glass depicts a polite nineteenth-century bishop! If you announce Horus inside the pentagram above mezzopiano, the vestry committee will audit my organ-blower!',
      dillonQuietNote:
        'He winked and pulled the Vox Humana stop. Watching a Toronno church organist smuggle the Aeon of Horus into Evensong is genuinely thrilling.'
    },
    {
      id: 'vau_ex_b3',
      topicTag: 'Abbé Faria’s Lucid Sleep vs. Mesmer-Eyes’s Acoustic Fluid',
      dillonSpeech:
        'You always cite Mesmer-Eyes’s Proposition 16 on sound propagating the Universal Fluid, yet Abbé Faria argued in 1814 that hypnotic lucidity comes entirely from within the listener’s own concentrated calm—meaning your organ chords don’t inject trance from outside, they just silence the street noise so—',
      npcInterrupt:
        '[THREE SHARP CHIMES ON THE CHOIR MANUAL.] Splendid distinction, scholar—now let your own concentrated calm absorb that dying D-minor triad before you footnote the reverberation to death!',
      dillonQuietNote:
        'He caught me red-handed talking over the silence I was praising. That reverberation really does hang in the vaulted oak like cool silver mist.'
    },
    {
      id: 'vau_ex_b4',
      topicTag: 'Peirce’s Iconic Sign & Liturgical Acoustics',
      dillonSpeech:
        'Charles Sanders Peirce divided signs into icons, indices, and symbols—and pipe-organ music is astonishing because a thirty-two-foot bass note isn’t merely a conventional symbol of earth, it’s a direct physical index vibrating right through the soles of my damp Spadina boots—',
      npcInterrupt:
        'Mind the brass pedals, boy! Your damp Spadina boots are dripping crimson onto my low C-sharp, and Saint Cecilia herself cannot tune a wet tracker-action lever!',
      dillonQuietNote:
        'I hopped backward off the pedalboard just in time. Note to self: Peirce’s indexical signs do not enjoy puddles inside pipe organs.'
    },
    {
      id: 'vau_ex_b5',
      topicTag: 'Liber Samekh & Invoking the Holy Guardian Angel',
      dillonSpeech:
        'In Crowley’s Liber Samekh—adapted from the Greek Magical Papyri’s Headless Rite—barbarous names of evocation work precisely because they bypass the chatty analytical intellect and vibrate directly as pure tonal cadence, almost like Gregorian plainsong stripped of anxious boulema—',
      npcInterrupt:
        'A-E-I-O-U! [A WARM, RESONANT CHORD FILLS THE NAVE.] Listen to the seven planetary vowels ring off the clerestory, Dillon—not a single anxious footnote among them!',
      dillonQuietNote:
        'My chest actually felt lighter during those five seconds of vowel resonance. Maybe my brain really does talk too much when it could just hum.'
    },
    {
      id: 'vau_ex_b6',
      topicTag: 'Erich Neumann’s Patriarchal Canon vs. Living Symbol',
      dillonSpeech:
        'Erich Neumann warned that when a cultural canon fossilizes, its once-living symbols harden into empty shells—which is why the Thoth Hierophant keeps the four Kerubim guarding the outer frame while fresh fiery intuition burns right at the bull’s golden heart—',
      npcInterrupt:
        'Hush now—the bellows boy is falling asleep behind the oak screen, and if you say "fossilized canon" once more he’ll drop the wind-pressure right in the middle of my Bach fugue!',
      dillonQuietNote:
        'I heard a faint snore from behind the carved wooden screen, instantly answered by a stern squeak of leather bellows. Even sacred music needs lung-power.'
    },
    {
      id: 'vau_ex_b7',
      topicTag: 'Wu-Wei & the Nail That Does Not Force',
      dillonSpeech:
        'There’s a gorgeous Taoist Wu-Wei paradox hidden inside Vau: a nail joins two beams cleanly only when driven straight along the grain without splitting the timber—just as true Agape-Thelema unites macrocosm and microcosm without the loud coercive bluster of fake gilded Trumps—',
      npcInterrupt:
        '[SOFT CELESTE STOP SHIMMERS LIKE RAIN.] Well struck along the grain, my son—now cease hammering the metaphor before you bend the nail!',
      dillonQuietNote:
        'Okay, "cease hammering the metaphor before you bend the nail" belongs framed right behind the checkout counter of my someday mysticism bookstore.'
    },
    {
      id: 'vau_ex_b8',
      topicTag: 'Liber 777 & the Red-Orange Fire of Taurus',
      dillonSpeech:
        'People forget that in Liber 777, Taurus on Path 16 flashes Red-Orange in the King Scale—deep earthy stubbornness glowing like an ember inside a forge—which explains why the Five, Six, and Seven of Disks (Worry, Success, Failure) all test whether steady craft outlasts panic—',
      npcInterrupt:
        'Steady craft outlasts everything, Dillon—including twelve-hour wizard hems and wet Toronno midnights! Now hand me that beeswax taper; my score of Buxtehude is slipping into shadow.',
      dillonQuietNote:
        'I held the warm taper beside his yellow sheet music. Standing quietly in candlelight while someone plays Buxtehude makes the whole red storm feel miles away.'
    },
    {
      id: 'vau_ex_b9',
      topicTag: 'Ewk & the Choir Loft Echo',
      dillonSpeech:
        'Every time the nave goes silent between chords, I get that tug behind my collar—like sitting up in a balcony pew beside Ewk sharing one frayed hymnbook while snow hit the stained glass, though whenever I try to read the page number Ewk pointed to—',
      npcInterrupt:
        '[A SINGLE, WARM G-MAJOR OPEN FIFTH SWELLS AND FADES.] Some page numbers belong to the ear and not the eye, Dillon. Sit on the bench a moment; the oak is dry.',
      dillonQuietNote:
        'I sat down for a whole minute without saying a word. The oak bench really was dry, and for once the ache felt almost friendly.'
    },
    {
      id: 'vau_ex_b10',
      topicTag: 'Bookstore Silence vs. Cathedral Reverb',
      dillonSpeech:
        'You know, my ideal secondhand mysticism bookstore would have the exact same acoustic hush as this nave between hymns—creaking pine floorboards, a kettle ticking softly near the apophatic theology shelf, and zero brass megaphones shouting about discounts—',
      npcInterrupt:
        'And a small positive organ beside the tea counter, surely?! No? Well, at least hang a brass sanctuary bell above the lintel so I know when you open, lad!',
      dillonQuietNote:
        'A brass bell above the lintel, tuned to D minor. Deal, Friar Vau—first cup of cedar tea is on the house.'
    }
  ],

  // =========================================================================
  // 12. ARCHON TZADDI (Casa Loma Bastion, Atu IV The Emperor / Tzaddi / Aries)
  // =========================================================================
  npc_tzaddi: [
    {
      id: 'tzaddi_ex_b1',
      topicTag: 'The Double Loop of the Zodiac (Liber AL I:57)',
      dillonSpeech:
        'Archon Tzaddi, what truly clinches Crowley’s proof in The Book of Thoth for Liber AL I:57 is that Tzaddi—the Fish-Hook, literally meaning Emperor in roots like Caesar and Tsar—swaps cleanly with Heh so Aries (IV) and Aquarius (XVII) form an interlocking mathematical double-loop across the—',
      npcInterrupt:
        'CEASE THE ETYMOLOGICAL PARADE, TAILOR! Caesar, Tsar, Kaiser, Tzaddi—my ram-horned battlements already know their own pedigree! Report your Will Aspect instead of reciting philology!',
      dillonQuietNote:
        'He actually looked faintly pleased when I mentioned Caesar and Tsar, even while barking at me. Never underestimate an Aries monarch’s appetite for footnotes.'
    },
    {
      id: 'tzaddi_ex_b2',
      topicTag: 'Knight of Wands & Cardinal Fire of Aries',
      dillonSpeech:
        'Notice how the Thoth Court Cards clarify your Aries dominion: the Knight of Wands—never King!—is Fire of Fire, blazing swift and furious across Atziluth, whereas Atu IV, The Emperor, sits enthroned in cardinal fire tempered by Chokmah’s wisdom so energy builds an empire instead of—',
      npcInterrupt:
        'ENOUGH ABOUT IMPETUOUS KNIGHTS! One reckless Knight of Wands singed my velvet tapestry in the Conservatory last Tuesday! Sovereignty demands containment, boy—square those Spadina shoulders!',
      dillonQuietNote:
        'I did spot a scorched patch shaped suspiciously like a flaming lance behind the oak panelling. Cardinal fire really does need stone walls.'
    },
    {
      id: 'tzaddi_ex_b3',
      topicTag: 'Thelema vs. Boulema in Martial Command',
      dillonSpeech:
        'People mistake Thelema for bullying willpower because they confuse Greek thelema with tight-fisted boulema—boulema tries to boss the universe around like an insecure landlord, whereas true Thelema in Atu IV aligns so purely with one’s star that authority flows without—',
      npcInterrupt:
        'SILENCE! An insecure landlord waves eviction notices; a true Archon commands himself first and lets Davenport Ridge obey by gravity! Now stop slouching against my obsidian parapet!',
      dillonQuietNote:
        'I wasn’t even slouching—well, maybe two inches. Honestly, Archon Tzaddi’s posture standards are stricter than Foreman Malachi’s seam inspections.'
    },
    {
      id: 'tzaddi_ex_b4',
      topicTag: 'Oswald Wirth’s Cubic Stone vs. Crowley’s Ram-Headed Orb',
      dillonSpeech:
        'Comparing Oswald Wirth’s Emperor—seated on a plain ashlar cube symbolizing disciplined Masonic matter—with Crowley’s scarlet Thoth Emperor holding the ram-headed sceptre and Maltese orb shows how the New Aeon replaces cautious stone-masonry with blazing Martian Sulfur—',
      npcInterrupt:
        'A PLAIN CUBE?! Dreadfully dull furniture! Give me crimson fire, golden rams, and a double-headed alchemical eagle at my feet—and take your muddy footprints off my carpet!',
      dillonQuietNote:
        'To be fair, Henry Pellatt’s Casa Loma marble floors really would make a plain stone cube look underdressed.'
    },
    {
      id: 'tzaddi_ex_b5',
      topicTag: 'Liber E Asana & Sovereign Stillness',
      dillonSpeech:
        'In Liber E vel Exercitiorum, Crowley insists the magician master Asana—holding one steady posture until physical twitching surrenders to calm Will—which explains why the Emperor’s crossed-leg Sulfur pose isn’t arrogant stiffness at all, it’s neuro-muscular sovereignty over—',
      npcInterrupt:
        'HOLD STILL THEN, APPRENTICE! You’ve shifted weight from your left boot to your right boot four times since climbing my stairs! Stand like an oak pillar for ten seconds!',
      dillonQuietNote:
        'I froze dead still for ten seconds and—oddly enough—the cold wind off Davenport Ridge stopped bothering my ears. Crowley’s Liber E exercises are annoyingly effective.'
    },
    {
      id: 'tzaddi_ex_b6',
      topicTag: 'Yuri Lotman’s Rigid Centre & Dying Empires',
      dillonSpeech:
        'Yuri Lotman showed that when the sovereign centre of a semiosphere becomes too rigid to absorb new meaning from the margins, it ossifies and cracks—which is why even a fortress as grand as Casa Loma needs the quiet green dialogue of Queen’s Park and Trinity Bellwoods—',
      npcInterrupt:
        'WATCH YOUR TONGUE, GARMENT-WORKER! My fortress does NOT ossify—it merely maintains crisp architectural boundaries against soggy bohemian drift from Queen West!',
      dillonQuietNote:
        'And yet I swear I heard a white birch leaf rustle inside his coat pocket when he folded his arms. Strict boundaries indeed.'
    },
    {
      id: 'tzaddi_ex_b7',
      topicTag: 'Trionfi Emperors & Paper-Thin Braggarts',
      dillonSpeech:
        'It’s darkly hilarious watching pompous real-estate barons boast that they hold "all the Trumps" like an undefeated Emperor card, forgetting that in Renaissance trionfi games even the Emperor bows before Atu 0, The Fool, and Atu XIII, Death—',
      npcInterrupt:
        'HA! A paper-thin braggart could not survive five minutes in my secret Casa Loma tunnel without crying for a valet! Real nobility laughs at Death and tips its crown to the Fool!',
      dillonQuietNote:
        'Wait—Archon Tzaddi laughing at fake gold-plated moguls is actually magnificent. Aries pride looks infinitely better when it has a sense of humour.'
    },
    {
      id: 'tzaddi_ex_b8',
      topicTag: 'Erich Neumann’s Solar Hero & Breaking the Inertia',
      dillonSpeech:
        'Erich Neumann’s Origins and History of Consciousness describes the solar hero separating cleanly from passive slumber—which is basically what waking up from a twelve-hour Spadina trance requires: not hating the dark night, just refusing to stay asleep inside someone else’s clock—',
      npcInterrupt:
        'PRECISELY! Break the punch-clock, tailor! Forge your own schedule in crimson Sulfur instead of begging Malachi for permission to read a book before noon!',
      dillonQuietNote:
        'Every visit to Casa Loma makes me want to stride straight back to Spadina, hand in my brass shears, and sign a lease on a tiny brick bookshop.'
    },
    {
      id: 'tzaddi_ex_b9',
      topicTag: 'Two, Three & Four of Wands — Aries Decans',
      dillonSpeech:
        'All three Aries decans in the Thoth Minor Arcana tell a complete heroic arc: Two of Wands is Dominion (Mars in Aries), Three of Wands is Virtue (Sun in Aries), and Four of Wands is Completion (Venus in Aries)—proving martial fire matures into radiant harmony rather than—',
      npcInterrupt:
        'VIRTUE AND COMPLETION! Now stop lecturing the throne on its own decans and go collect those three fiery Wands before midnight turns stale!',
      dillonQuietNote:
        'Mars, Sun, Venus in Aries: Dominion, Virtue, Completion. Even his barking inadvertently reviews my Liber 777 flashcards.'
    },
    {
      id: 'tzaddi_ex_b10',
      topicTag: 'Mesmer-Eyes’s Iron Rod & Directed Polarity',
      dillonSpeech:
        'When Mesmer-Eyes arranged curved iron rods radiating from his oak baquet, each rod channelled the diffuse Universal Fluid into crisp directional focus—exact physical proof of how Atu IV’s scarlet ray focuses Binah’s ocean and Chokmah’s lightning straight down toward Tiphareth—',
      npcInterrupt:
        'DISMISSED, ENGINEER OF IRON RODS! Go warm your freezing fingers at the Hearth before your magnetic polarity drops to zero—and keep your chin level down the ridge!',
      dillonQuietNote:
        'He actually gestured toward a steaming brazier by the arch before turning away. Grumpy Aries monarchs really do care in their own loud, bristly way.'
    }
  ],

  // =========================================================================
  // 13. SISTER DALETH OF THE WHITE BIRCHES (Trinity Bellwoods, Atu III Empress)
  // =========================================================================
  npc_daleth: [
    {
      id: 'daleth_ex_b1',
      topicTag: 'Agape = 93 & Venus Bridging the Supernals',
      dillonSpeech:
        'Sister Daleth, the gematria of Liber AL never stops giving me chills: Agape—Love—equals 93, the exact number of Thelema, and on the Tree of Life your Path 14, Daleth, Venus, sits higher than any other horizontal bridge, uniting Father Chokmah and Mother Binah right below Kether—',
      npcInterrupt:
        'Oh, Dillon, breathe! You recite numbers so fast you’re fogging up the midnight dew on my white roses! Feel how warm the birch bark is tonight instead of adding up Greek letters.',
      dillonQuietNote:
        'I touched the papery white bark and it genuinely felt three degrees warmer than the air. Maybe Venus doesn’t need a calculator to prove 93.'
    },
    {
      id: 'daleth_ex_b2',
      topicTag: 'Erich Neumann’s Great Mother & Transformative Feminine',
      dillonSpeech:
        'Erich Neumann distinguishes the Elementary Character of the Great Mother—which holds and shelters—from the Transformative Character, which sparks growth, longing, and artistic rebirth; and Atu III’s bees, sparrows, white pelican, and lotus unite both poles effortlessly—',
      npcInterrupt:
        'Careful, darling—the albino squirrel just dropped an acorn on your collar because you forgot to greet him before lecturing on Erich Neumann! Say hello properly!',
      dillonQuietNote:
        'I solemnly tipped my hood to the albino squirrel, who flicked his tail in crisp approval. Trinity Bellwoods etiquette is non-negotiable.'
    },
    {
      id: 'daleth_ex_b3',
      topicTag: 'Yuri Lotman’s Boundary-Door & Daleth',
      dillonSpeech:
        'In Hebrew, Daleth literally means Door—which matches Yuri Lotman’s concept of the semiotic boundary as a living porous membrane that translates outer chaos into inner nourishment, just like these birch roots turning Toronno’s crimson floodwater into clean green sap—',
      npcInterrupt:
        'What a lovely thought, sweet tailor—now stop hovering in the doorway and step all the way onto the dry moss! Standing halfway across a threshold only gives you damp heels.',
      dillonQuietNote:
        'She’s right; I spend half my life hovering in doorways—between Spadina and Queen West, between sweatshop and bookstore. Dry moss feels much better.'
    },
    {
      id: 'daleth_ex_b4',
      topicTag: 'Oswald Wirth’s Winged Shield vs. Crowley’s Double Eagle',
      dillonSpeech:
        'In Oswald Wirth’s Empress, she holds a heraldic eagle shield representing elevated intellect in harmony with nature, whereas Crowley pairs her two-headed white eagle shield—with the white pelican feeding its young at her feet—directly opposite the Emperor’s crimson-crowned eagle—Alchemical Salt answering fiery Sulfur across the—',
      npcInterrupt:
        'Oh, do not bring up that noisy red eagle up on Davenport Ridge! Archon Tzaddi pretends he hates my birch-hollow, yet he still sends his crows down every solstice to steal my white roses!',
      dillonQuietNote:
        'Aha! So THAT’S where the pressed white rose under Tzaddi’s brass sextant came from. High Qabalistic gossip is unexpectedly heartwarming.'
    },
    {
      id: 'daleth_ex_b5',
      topicTag: 'Puysé-Gourd’s Rapport & Non-Coercive Magnetism',
      dillonSpeech:
        'What moves me about the Marquis de Puysé-Gourd’s experiments beneath his magnetized elm at Buzancy in 1784 is how gentle his method was—no theatrical convulsions, just quiet sympathetic rapport and calm benevolence awakening the sleeper’s own clear insight—',
      npcInterrupt:
        'Close your eyes for three heartbeats then, Dillon. No notes, no Latin—just listen to the wind comb through the birch twigs above your tired head.',
      dillonQuietNote:
        'Three heartbeats stretched into twenty quiet seconds. For a brief spell, I forgot what time my next Spadina shift even started.'
    },
    {
      id: 'daleth_ex_b6',
      topicTag: 'Wu-Wei Growth & Venus’s Two of Cups (Love)',
      dillonSpeech:
        'In the Thoth Minor Arcana, Venus rules the Two of Cups (Venus in Cancer, Lord of Love), the Four of Wands (Venus in Aries, Lord of Completion), and the Nine of Disks (Venus in Virgo, Lord of Gain); all of them mirror Taoist Wu-Wei, where flowers open cleanly without forcing a single petal—',
      npcInterrupt:
        'You see? Not one rose in this hollow ever worked a twelve-hour shift or filled out a productivity chart! Sit down and eat this warm chestnut before it cools.',
      dillonQuietNote:
        'A warm roasted chestnut out of nowhere in the middle of a flooded gothic park. Sister Daleth’s pockets defy every law of Assiah.'
    },
    {
      id: 'daleth_ex_b7',
      topicTag: 'Liber 777 Emerald Green & Sky-Blue of Daleth',
      dillonSpeech:
        'Look at the four Colour Scales of Path 14 in Liber 777: Emerald Green in the King Scale of Atziluth, Sky Blue in Briah, Early Spring Green in Yetzirah, and Bright Rose or Cerise in Assiah—every single tint right here in your birch bark, white roses, and crimson puddles—',
      npcInterrupt:
        'Look at you turning red street-slush into Bright Rose and Cerise! Honestly, Dillon, your heart is far too generous for that gloomy Spadina loft.',
      dillonQuietNote:
        'Wait—did I just accidentally reframe ankle-deep blood-rain as "Assiah Cerise"? Coalbucket is going to scold me so hard for that one.'
    },
    {
      id: 'daleth_ex_b8',
      topicTag: 'Bookstore Window-Boxes & Netzach Hospitality',
      dillonSpeech:
        'If I ever open my little mysticism bookstore on Queen West—just three blocks south of your birches—I want tall terracotta pots of rosemary and white birch boughs right inside the front window so anyone escaping the drizzle feels Daleth’s hospitality before they even touch a shelf—',
      npcInterrupt:
        'Promise me you’ll keep a saucer of unsalted almonds by the radiator for my albino familiars, and I’ll personally bless your shop-door with Emerald Green sap!',
      dillonQuietNote:
        'Unsalted almonds by the radiator, birch twigs in a stoneware jug, and a brass bell tuned to D minor. My imaginary shop is practically furnished.'
    },
    {
      id: 'daleth_ex_b9',
      topicTag: 'Ewk & the Pressed Birch Leaf',
      dillonSpeech:
        'Wait—just smelling damp birch bark made me remember finding a flat, dry birch leaf pressed inside my worn copy of The Book of Thoth last autumn, with a tiny pencil note in the margin from Ewk that I swore I memorized, except tonight the handwriting blurs—',
      npcInterrupt:
        'Hush, gentle soul. Keep the leaf where it is; ink fades in damp air, yet what made you smile when you first opened that page is still breathing right behind your ribs.',
      dillonQuietNote:
        'I actually patted my coat pocket where my dog-eared pocket notebook sits. She’s right—the warmth stayed even when the ink went shy.'
    },
    {
      id: 'daleth_ex_b10',
      topicTag: 'Trionfi Gardens vs. Loud Concrete Towers',
      dillonSpeech:
        'In old Italian trionfi decks, Love and Beauty always outlast brassy monuments—which makes all the loud Bay Street boasts about "huge, winning Trumps" sound extra hollow when one quiet Venusian birch tree outlives fifty glass towers—',
      npcInterrupt:
        'Shhh—don’t let the birch tree hear you flattering it, or it’ll start demanding gilded signage! Walk softly, Dillon, and dry your cuffs by a warm lamp soon.',
      dillonQuietNote:
        'A white birch tree with gilded real-estate signage is a hilarious mental image. Thank goodness Trinity Bellwoods still belongs to the squirrels and Venus.'
    }
  ],

  // =========================================================================
  // 14. PORTER MEM THE INVERTED (Union Crypt, Atu XII The Hanged Man / Mem)
  // =========================================================================
  npc_hanged_porter: [
    {
      id: 'porter_ex_b1',
      topicTag: 'Atu XII & Crowley’s Dying God Formula Superseded',
      dillonSpeech:
        'Porter Mem, Crowley’s commentary on Atu XII in The Book of Thoth is razor-sharp: Path 23, Mem, Water between Geburah and Hod, represents the Old-Aeon Osirian formula of the Dying God and passive martyrdom—which in the Aeon of Horus we honour only to outgrow—',
      npcInterrupt:
        'ATTENTION PASSENGERS! The Osirian Martyrdom Local on Track 12 has been permanently discontinued due to solar upgrades! Stop lecturing my upside-down earlobes and watch your step by the sump-pump!',
      dillonQuietNote:
        'His lantern swung lazily from the girder like a brass pendulum. Outgrowing martyrdom is definitely harder when you’re still working twelve-hour Spadina shifts.'
    },
    {
      id: 'porter_ex_b2',
      topicTag: 'Wu (Emptiness) & Surrendering Boulema',
      dillonSpeech:
        'That’s why hanging upside down bridges Liber AL I:44—"delivered from the lust of result"—straight into Taoist Wu: you let go of tight, scheming Greek boulema, flip your whole perceptual coordinate system 180 degrees, and discover that surrender isn’t defeat, it’s—',
      npcInterrupt:
        'DING-DONG! Pocket change just fell out of your metaphor and rolled onto the third rail, Dillon! Flip your shoulders loose—you’re still gripping that invisible briefcase!',
      dillonQuietNote:
        'I looked down and realized my right fist really was clenched around nothing. Why does an upside-down railway porter notice my posture faster than I do?'
    },
    {
      id: 'porter_ex_b3',
      topicTag: 'Oswald Wirth’s Coins Falling vs. Thoth’s Underwater Grid',
      dillonSpeech:
        'In Oswald Wirth’s Hanged Man, golden coins spill harmlessly from his pockets while his legs form a quiet cross of voluntary initiation; Crowley goes even deeper, submerging him in green-blue Briah water gridded like a mathematical matrix with the serpent coiled beneath—',
      npcInterrupt:
        'NO COINS ON MY PLATFORM—ONLY UNFEATHERED POULTRY AND VALIDATED TRANSFERS! And don’t stare too long at the underwater serpent under Track 12; he gets shy when scholars annotate him!',
      dillonQuietNote:
        'I glanced down into the dark flooded pit below the tracks and definitely saw a pale green ripple blink back. Maybe I’ll keep my notes to myself.'
    },
    {
      id: 'porter_ex_b4',
      topicTag: 'Liber 777 & the Deep Blue-Sea-Green of Mem',
      dillonSpeech:
        'Path 23 is one of the three Mother Letters—Mem, primal Water, shifting from Deep Blue in Atziluth to Sea-Green in Briah and Deep Olive-Green in Yetzirah—connecting Geburah’s stern severity straight down to Hod’s analytical mind so clever intellect finally learns humility—',
      npcInterrupt:
        'LAST CALL FOR HUMILITY EXPRESS TO HOD! Honestly, tailor, your analytical mind has been idling at the signal box for three hours—drop the brake and float!',
      dillonQuietNote:
        'He tapped his brass ticket-punch right near my nose. Fair enough—Hod’s intellect really does love stalling at red signals.'
    },
    {
      id: 'porter_ex_b5',
      topicTag: 'Erich Neumann’s Night-Sea Journey & Jonah’s Belly',
      dillonSpeech:
        'Erich Neumann calls this exact descent the Night-Sea Journey: the ego stops trying to outrun the dark ocean, drops peacefully beneath Union Station’s limestone vaults, and lets the subterranean waters dissolve every brittle habit before dawn—',
      npcInterrupt:
        'NEXT STATION: WHALE’S BELLY WEST, CONNECTING TO BAY CONCOURSE! Hold your breath, Dillon—you’re going to swallow a mouthful of Briah mist if you keep opening your jaw in mid-plunge!',
      dillonQuietNote:
        'A cold draft smelling faintly of Lake Aleister and old limestone rolled straight down the tunnel. Union Crypt really is Toronno’s cleanest Night-Sea Journey.'
    },
    {
      id: 'porter_ex_b6',
      topicTag: 'James Braid-Knot’s Fixed Gaze & Pendulum Lucidity',
      dillonSpeech:
        'When James Braid-Knot coined "hypnotism" in 1843, he noticed that calm upward eye-fixation quiets restless motor impulses—basically what happens down here watching your brass lantern swing upside down over dark water until ordinary downtown panic melts—',
      npcInterrupt:
        'EYES OFF THE LANTERN, TICKET-HOLDER! If you drift into neuro-hypnotic somnambulism on my platform, I’ll have to stamp "RETURN TO SPADINA" right across your forehead!',
      dillonQuietNote:
        'I blinked rapidly and snapped out of it. Somehow "RETURN TO SPADINA" stamped on my forehead sounds genuinely alarming.'
    },
    {
      id: 'porter_ex_b7',
      topicTag: 'Yuri Lotman’s Inverted Carnival World',
      dillonSpeech:
        'Yuri Lotman wrote about inverted mirror-codes in culture—spaces where high becomes low and serious becomes comical so hidden assumptions pop into view—making Union Crypt’s upside-down timetable the single clearest semiotic mirror in Toronno—',
      npcInterrupt:
        'MIRROR-CODE ALERT! Your left boot is currently untied in both worlds, Professor—tie a double bow before you trip over your own inversion!',
      dillonQuietNote:
        'Sure enough, my left lace was trailing straight into the crimson puddle. Semiotic mirrors are great until you step on your own shoestring.'
    },
    {
      id: 'porter_ex_b8',
      topicTag: 'Five of Cups (Disappointment) & Eight of Cups (Indolence)',
      dillonSpeech:
        'In the Thoth Cups pips, Five of Cups (Mars in Scorpio, Disappointment) and Eight of Cups (Saturn in Pisces, Indolence) show what happens when Water stagnates instead of flowing—just like clinging to stale resentment about working a sewing treadle instead of letting Mem wash it—',
      npcInterrupt:
        'NO STAGNANT WATER ON TRACK TWELVE! Keep moving, keep bailing, keep laughing—the eight-o’clock gloom train doesn’t deserve a single minute of your fare!',
      dillonQuietNote:
        'Honestly, refusing to buy a ticket for the gloom train is the smartest transit advice in the entire city.'
    },
    {
      id: 'porter_ex_b9',
      topicTag: 'Trionfi Reversals & the Upside-Down Boast',
      dillonSpeech:
        'In Renaissance trionfi games, the Hanged Man is the ultimate prank on loud tyrants bragging about "massive, invincible Trumps"—turn the card upside down and the whole gilded scoreboard dumps straight out of their trouser pockets—',
      npcInterrupt:
        'HAHAHA! EMPTY POCKETS BOARD FIRST! Watch those gilded cufflinks roll straight down the drain into Lake Aleister! Mind the gap, Dillon!',
      dillonQuietNote:
        'Porter Mem laughing upside down makes his brass buttons jingle like wind chimes. Definitely better company than Bay Street upstairs.'
    },
    {
      id: 'porter_ex_b10',
      topicTag: 'Ewk & the Unstamped Return Ticket',
      dillonSpeech:
        'Wait—seeing your brass ticket-punch just brought back a small, quiet ache: keeping an old paper commuter stub folded inside my jacket pocket because Ewk drew a tiny upside-down stick figure on the back while we waited for a delayed train, except I lost the jacket—',
      npcInterrupt:
        'Click-clack! [He punches a tiny crescent moon into a dry transfer slip and drops it neatly into Dillon’s palm.] Keep a fresh stub for the morning train, lad. Nothing good gets permanently mislaid in Mem.',
      dillonQuietNote:
        'A crisp paper transfer with a tiny crescent moon punched right through the middle. I tucked it carefully beside my notebook.'
    }
  ],

  // =========================================================================
  // 15. KEEPER HEH OF THE STAR-CISTERN (St. Lawrence, Atu XVII The Star / Heh)
  // =========================================================================
  npc_nuit_keeper: [
    {
      id: 'nuit_ex_b1',
      topicTag: 'Liber AL I:57 & Heh Restored to Aquarius',
      dillonSpeech:
        'Keeper Heh, when Crowley obeyed Liber AL I:57—"Tzaddi is not the Star"—and placed Heh, the Window, onto Path 28 between Netzach and Yesod, Atu XVII suddenly unlocked its whole Aquarian cosmology: infinite Nuit pouring spiral energy straight from the Mother of Heaven into—',
      npcInterrupt:
        'Gently, star-tailor—your excited elbows nearly tipped my copper ewer into the basin! Heh is a calm windowpane, not a lecture podium on Jarvis Street.',
      dillonQuietNote:
        'I froze half an inch from the copper ewer. Its surface smelled faintly of rain, ozone, and cold cedar.'
    },
    {
      id: 'nuit_ex_b2',
      topicTag: 'Liber 777 Violet & Sky-Blue of Path 28',
      dillonSpeech:
        'Look at the four Colour Scales of Path 28 in Liber 777: Violet in Atziluth, Sky Blue in Briah, Bluish Mauve in Yetzirah, and White tinged with Purple in Assiah—almost like watching midnight starlight cool down step by step until it lands gently inside your black stone cistern—',
      npcInterrupt:
        'See how the ripples already paint all four scales without needing a textbook, Dillon? Lean closer and let the violet reflection rest your tired eyes.',
      dillonQuietNote:
        'She’s right—after twelve hours squinting under harsh Spadina sewing lamps, gazing into violet-silver water feels like dipping my eyelids in cool spring air.'
    },
    {
      id: 'nuit_ex_b3',
      topicTag: 'Wu, Ain Soph & Nuit’s Infinite Circumference',
      dillonSpeech:
        'Pairing Taoist Wu—boundless, generative emptiness—with Nuit’s declaration in Liber AL I:22, "I am Infinite Space, and the Infinite Stars thereof," dissolves the whole dreary Western fear of the void: emptiness isn’t a barren pit at all, it’s the wide dark velvet letting every star—',
      npcInterrupt:
        'Hush now, little astronomer—if you explain the velvet too loudly, you forget to rest beneath it! Let your own breath widen like the cistern rim.',
      dillonQuietNote:
        'My chest actually expanded on the next inhale. Nuit’s infinite space feels a lot less lonely when someone reminds you to breathe inside it.'
    },
    {
      id: 'nuit_ex_b4',
      topicTag: 'Oswald Wirth’s Eight-Pointed Star vs. Crowley’s Spiral',
      dillonSpeech:
        'Oswald Wirth drew Atu XVII with serene medieval seven-star symmetry framing a great eight-pointed Venusian star above a kneeling maiden, whereas Lady Frieda Harris’s Thoth Star turns the entire sky into swirling relativistic spiral galaxies radiating straight from Babalon-Nuit’s—',
      npcInterrupt:
        'Both artists looked into the same dark bowl, Dillon—one saw steady lanterns, the other saw spinning nebulae! Quit pitting painters against each other and dip your chilled fingertips in the edge.',
      dillonQuietNote:
        'I dipped two fingers into the stone basin—ice-cold, silky, and completely clear, not a trace of downtown red slush anywhere inside it.'
    },
    {
      id: 'nuit_ex_b5',
      topicTag: 'Agape = 93 & Non-Possessive Orbit',
      dillonSpeech:
        'People forget that Agape—93, Love under Will—in Nuit’s chapter means loving every star precisely by NOT yanking it out of its own orbit: "Every man and every woman is a star" leaves zero room for tight-fisted boulema or petty jealousy—',
      npcInterrupt:
        'Well spoken, bright spark—now apply that generous rule to yourself! Stop yanking your own tired heart out of its orbit just because Foreman Malachi wants extra hems by midnight.',
      dillonQuietNote:
        'Whoa—turning "every star deserves its own orbit" back on myself caught me completely off guard. Keeper Heh aims straight for the sternum.'
    },
    {
      id: 'nuit_ex_b6',
      topicTag: 'Erich Neumann’s Celestial Great Round',
      dillonSpeech:
        'Erich Neumann’s Great Mother traces how the starry night-sky womb—Egyptian Nut arched over Geb—represents consciousness resting safely inside cosmic immensity without losing its individual Hadit flame, uniting ego and infinity in—',
      npcInterrupt:
        'Silence, my eager footnote-collector! Arch your shoulders back, look at the silver drops clinging to the stone vault, and let Nut hold you for five whole seconds without a bibliography.',
      dillonQuietNote:
        'Five seconds without a bibliography. Honestly, it felt like setting down a fifty-pound rucksack of overdue library books.'
    },
    {
      id: 'nuit_ex_b7',
      topicTag: 'Yuri Lotman’s Outer Horizon of the Semiosphere',
      dillonSpeech:
        'In Yuri Lotman’s semiotics, every cultural text floats inside a larger untranslated sky that keeps meaning open and alive—so your Star-Cistern acts like the exact outer horizon of Toronno’s semiosphere, keeping St. Lawrence from suffocating under its own stone arches—',
      npcInterrupt:
        'Tell that to the damp limestone drips hitting your hood, Dillon! Even a semiosphere needs a dry towel—here, wipe your brow before you catch a Harbourfront chill.',
      dillonQuietNote:
        'She handed me a clean indigo linen cloth smelling of lavender and rain. Hospitality in St. Lawrence Quarter is undefeated.'
    },
    {
      id: 'nuit_ex_b8',
      topicTag: 'Five, Six & Seven of Swords — Aquarius Decans',
      dillonSpeech:
        'What’s sobering about Aquarius in the Thoth Minor Arcana is how tricky its three decans are—Five of Swords (Defeat, Venus in Aquarius), Six of Swords (Science, Mercury in Aquarius), and Seven of Swords (Futility, Moon in Aquarius)—proving brilliant air-minds collapse into cynicism unless Atu XVII pours—',
      npcInterrupt:
        'Precisely why I keep the cistern cold and deep, Dillon! Cynicism evaporates the instant your clever Swords remember how tiny they look beneath seven bright stars.',
      dillonQuietNote:
        'Six of Swords is Science, Seven is Futility, Five is Defeat—and yet The Star sits right over Aquarius like clear water washing a hot forehead.'
    },
    {
      id: 'nuit_ex_b9',
      topicTag: 'Ewk & Stargazing from the Rooftop',
      dillonSpeech:
        'Looking down into this star-basin just made my throat catch: didn’t Ewk and I once climb a rusty fire escape off Queen Street with two chipped mugs of tea to look for Orion through the city haze, except I can remember the exact constellation and not Ewk’s—',
      npcInterrupt:
        'Look softly at the water, Dillon. Stars do not vanish when Toronno’s cloud-lid rolls in; they only wait behind the mist until the sky clears.',
      dillonQuietNote:
        'I watched the silver points shimmer softly over my own reflection. Somehow the ache felt calmer down here beside the stone rim.'
    },
    {
      id: 'nuit_ex_b10',
      topicTag: 'Mesmer-Eyes’s Celestial Influence & Prop. 1',
      dillonSpeech:
        'Mesmer-Eyes’s very first proposition in 1779 declared a mutual influence between the heavenly bodies, the earth, and animated bodies—basically rediscovering Nuit’s Aquarian spiral pouring straight through living nerves, which makes bragging about terrestrial real-estate "Trumps" look absurdly tiny under—',
      npcInterrupt:
        'Shhh—even the loudest tin-pot tower looks smaller than a grain of sand from Aquarius! Take a quiet breath, tailor, and carry a little starlight back to Spadina.',
      dillonQuietNote:
        'One quiet breath of starlight to carry back toward Spadina. Honestly, St. Lawrence Star-Cistern might be my favourite room in all of Toronno.'
    }
  ],

  // =========================================================================
  // 16. ZAIN & SOLVE, THE ORPHIC TWINS (Allan Gardens, Atu VI Lovers / Zain)
  // =========================================================================
  npc_alchemist_twins: [
    {
      id: 'twins_ex_b1',
      topicTag: 'Zain the Sword & Binah–Tiphareth Bridge',
      dillonSpeech:
        'Zain and Solve, Path 17—Zain, the Sword, Gemini—bridges Binah’s Great Sea straight down to Tiphareth’s golden sun, which explains why Crowley says analytical division isn’t a curse at all: the blade separates light from dark solely so conscious Agape can reunite them—',
      npcInterrupt:
        'Zain: "Careful with that blade-metaphor near the hibiscus!" — Solve: "Yes! Last week a seminar student waved his arms explaining Path 17 and decapitated our prize black orchid!"',
      dillonQuietNote:
        'I immediately tucked both elbows tight to my ribs. Note to self: never gesticulate enthusiastically inside a Victorian palm house.'
    },
    {
      id: 'twins_ex_b2',
      topicTag: 'Oswald Wirth’s Moral Crossroads vs. Thoth’s Chemical Wedding',
      dillonSpeech:
        'How wild is the leap from Oswald Wirth’s Atu VI—a hesitant young man caught at a moral fork between Virtue and Vice—to Crowley’s Thoth Lovers, where the hooded Hermit presides over the full Rosicrucian Chemical Wedding of the White Queen and Black King above the Orphic Egg—',
      npcInterrupt:
        'Solve: "Moral forks are SO tedious!" — Zain: "Why choose one dull road when you can marry both opposites in a steaming greenhouse and hatch a winged serpent?!"',
      dillonQuietNote:
        'The humidity under the iron glass dome really does make binary moralism feel completely outdated.'
    },
    {
      id: 'twins_ex_b3',
      topicTag: 'Liber 777 Orange & Pale Mauve of Gemini',
      dillonSpeech:
        'In Liber 777, Gemini on Path 17 glows brilliant Orange in Atziluth, Pale Mauve in Briah, New Yellow Leather in Yetzirah, and Reddish Grey inclined to Mauve in Assiah—literally the exact palette of these tropical bromeliads glowing under your midnight glasshouse lamps—',
      npcInterrupt:
        'Together: "OOOH, HE NOTICED THE BROMELIADS!" — Solve: "Wait, stop flattering our ferns before they start demanding private potting soil!"',
      dillonQuietNote:
        'Wait—did that orange bromeliad actually lean three inches closer when I quoted Liber 777? Allan Gardens flora has serious ego.'
    },
    {
      id: 'twins_ex_b4',
      topicTag: 'Erich Neumann’s Uroboros Splitting into World Parents',
      dillonSpeech:
        'Erich Neumann describes consciousness awakening at the exact instant the primal uroboros divides into World Parents—sky and earth, light and dark—which maps straight onto Liber AL I:29, "For I am divided for love’s sake, for the chance of union," turning polarity into—',
      npcInterrupt:
        'Zain: "Hold on—we’re NOT your World Parents, Dillon!" — Solve: "Although you DO look like you need someone to make sure you eat vegetables that don’t cost thirty-eight dollars!"',
      dillonQuietNote:
        'Wait—how did they know about my thirty-eight-dollar artisanal purple carrots?! Word travels terrifyingly fast through Toronno’s occult greenhouses.'
    },
    {
      id: 'twins_ex_b5',
      topicTag: 'Yuri Lotman’s Bilingual Dialogue & Twin Codes',
      dillonSpeech:
        'Yuri Lotman proved that a single isolated language can never generate genuinely new meaning—you ALWAYS need at least two distinct semiotic codes rubbing together in dialogue, which makes you two finishing each other’s sentences a living theorem of cultural creativity—',
      npcInterrupt:
        'Solve: "A living theorem?!" — Zain: "Quick, Solve, talk simultaneously in Latin and botanical slang so his notebook catches fire!" — Together: "SOLVE ET COAGULA, MONSTERA DELICIOSA!"',
      dillonQuietNote:
        'My pen actually hovered mid-air in pure delight. Bilingual botanical alchemy in unison is weirdly good for the spirit.'
    },
    {
      id: 'twins_ex_b6',
      topicTag: 'Thelema vs. Boulema in the Marriage of Opposites',
      dillonSpeech:
        'Notice that the Chemical Wedding only works under Thelema—organic, magnetic Agape—never forced Greek boulema! Try to bolt two opposite metals together with anxious egoic calculation and the retort cracks, whereas gentle Wu-Wei warmth lets them fuse seamlessly—',
      npcInterrupt:
        'Zain: "Tell that to the thermostat!" — Solve: "Our Victorian boiler runs on pure capricious boulema—one degree colder and the banana palms start groaning like Spadina tailors!"',
      dillonQuietNote:
        'A rusty cast-iron radiator clanked loudly behind the banana palms as if confirming Solve’s diagnosis.'
    },
    {
      id: 'twins_ex_b7',
      topicTag: 'Eight, Nine & Ten of Swords — Gemini Decans',
      dillonSpeech:
        'It’s fascinating how Gemini’s three Minor Arcana pips warn against unchecked mental splitting: Eight of Swords (Interference, Jupiter in Gemini), Nine of Swords (Cruelty, Mars in Gemini), and Ten of Swords (Ruin, Sun in Gemini)—all cured when Atu VI’s Cupid arrow pierces analytical—',
      npcInterrupt:
        'Together: "NO TEN OF SWORDS IN THE PALM HOUSE!" — Zain: "That card makes the weeping figs drop every single leaf! Switch immediately to Two of Cups, Dillon!"',
      dillonQuietNote:
        'Three fig leaves actually fluttered down onto my shoulder just from saying "Ruin" aloud. Okay, strictly harmonious cards inside the glasshouse from now on.'
    },
    {
      id: 'twins_ex_b8',
      topicTag: 'Baron du Pot-Kettle’s Polarized Hands & Magnetic Rapport',
      dillonSpeech:
        'Baron du Pot-Kettle discovered that passing opposite magnetic poles—right hand projecting, left hand drawing—across a subject establishes luminous sympathetic current, just like Mesmer-Eyes’s Proposition 9 comparing human polarity to a living lodestone—',
      npcInterrupt:
        'Solve: "Stop waving your left and right hands like a lodestone near the sensitive mimosa!" — Zain: "Look, you just made the whole fern fold up out of shyness!"',
      dillonQuietNote:
        'Oops—the touch-me-not fern really did snap shut the moment my sleeve brushed its aura. Evidently my magnetic polarity needs finer calibration.'
    },
    {
      id: 'twins_ex_b9',
      topicTag: 'Trionfi Cupids vs. Zero-Sum Deal-Making',
      dillonSpeech:
        'In zero-sum ego politics—those loud guys boasting they hold every "tremendous Trump" so somebody else has to lose—duality becomes ugly warfare, whereas in Atu VI’s true trionfi wedding both sides gain the whole crown by surrendering their solitary pride—',
      npcInterrupt:
        'Zain: "Zero-sum gardeners end up with dry compost!" — Solve: "Give us win-win alchemy, two watering cans, and zero gilded golf-course wizards!"',
      dillonQuietNote:
        'Two watering cans and zero gilded golf-course wizards. Honestly, Zain and Solve should run for Toronno city council on a joint ticket.'
    },
    {
      id: 'twins_ex_b10',
      topicTag: 'Ewk & the Steamy Glasshouse Window',
      dillonSpeech:
        'The warm wet mist on these arched panes just hit me like a chime: wasn’t there a freezing February afternoon when I ducked in here out of a blizzard with Ewk, and we traced a tiny twin-serpent caduceus in the condensation near the cactus bench—',
      npcInterrupt:
        'Solve: "Aww, look on the third pane behind the prickly pear…" — Zain: "Condensation remembers every gentle finger that drew on it, Dillon—even after winter melts!"',
      dillonQuietNote:
        'I peered behind the prickly pear and—maybe it’s just water streaks—yet two looping drips really did cross like a faint caduceus on the glass.'
    }
  ],

  // =========================================================================
  // 17. BROKER PEH OF THE RUINED TICKER (Bay Street, Atu XVI The Tower / Peh)
  // =========================================================================
  npc_shiva_broker: [
    {
      id: 'shiva_ex_b1',
      topicTag: 'Peh the Mouth & Liber 777 Scarlet of Mars',
      dillonSpeech:
        'Broker Peh, Path 27—Peh, the Mouth, Mars linking Netzach to Hod—flashes pure Scarlet in Atziluth and Red in Briah per Liber 777: it’s literally the fiery utterance of Shiva’s Eye shattering the pompous stone masonry that emotional vanity and clever Bay Street sophistry built—',
      npcInterrupt:
        'SPEAK IT AND WRECK IT! SCARLET FUTURES THROUGH THE ROOF! Watch that gilded pediment crack in half, Dillon—my top hat just caught another ten thousand volts of pure Martian alpha!',
      dillonQuietNote:
        'His silk hat brim crackled with bright orange sparks and smelled strongly of burnt espresso. Never stand within three feet of Martian alpha.'
    },
    {
      id: 'shiva_ex_b2',
      topicTag: 'Oswald Wirth’s Struck Crown vs. Crowley’s Mouth of Dis',
      dillonSpeech:
        'Compare Oswald Wirth’s La Maison-Dieu—a modest stone chimney losing its crown to a warning bolt—with Lady Frieda Harris’s Thoth Tower, where the gigantic Eye of Shiva opens above while Dis’s fiery mouth belches straight up from the base and the Dove and Serpent fly free—',
      npcInterrupt:
        'WIRTH WAS TOO POLITE FOR KING AND BAY! You don’t tap a corrupted obsidian skyscraper with a dainty lightning bolt—you liquidate the foundation from beneath AND blink Shiva’s Eye from above!',
      dillonQuietNote:
        'Wait—liquidating the foundation from beneath while opening Shiva’s Eye from above is actually the cleanest summary of Atu XVI I’ve ever heard.'
    },
    {
      id: 'shiva_ex_b3',
      topicTag: 'Liber 418 & Destroying the False Fortress',
      dillonSpeech:
        'In Crowley’s Liber 418, The Vision and the Voice, every Aethyr strips away another layer of brittle self-importance until Choronzon’s fortress collapses—proving Atu XVI isn’t cruel punishment at all, it’s surgical demolition freeing the trapped soul from its own gilded—',
      npcInterrupt:
        'SURGICAL DEMOLITION! BUY THE RUBBLE, SHORT THE EGO! If your twelve-hour Spadina sweatshop catches lightning tonight, Dillon, don’t grab a fire extinguisher—grab your sewing patterns and SPRINT!',
      dillonQuietNote:
        'Noted: if lightning strikes Spadina Avenue, save my mysticism paperbacks first and leave the forty-two unhemmed necromancer cloaks to Mars.'
    },
    {
      id: 'shiva_ex_b4',
      topicTag: 'Thelema vs. Boulema in Market Crashes',
      dillonSpeech:
        'What crashes in Atu XVI is always rigid, terrified boulema—the neurotic attempt to lock life inside permanent spreadsheets and leveraged granite walls—whereas supple Thelema rides the shockwave like the white dove gliding clean out of the shattered—',
      npcInterrupt:
        'BOULEMA IS INSOLVENT! MARGINS CALLED ACROSS ASSIAH! Look at those ticker ribbons burning emerald and crimson in the rain—best fireworks south of Queen Street!',
      dillonQuietNote:
        'Strips of glowing ticker-tape really were drifting down between the obsidian banks like burning confetti. Bay Street looks much better on fire.'
    },
    {
      id: 'shiva_ex_b5',
      topicTag: 'Yuri Lotman’s Semiotic Explosion & Renewal',
      dillonSpeech:
        'Yuri Lotman’s final masterpiece, Culture and Explosion, argues that real historical breakthroughs happen not by sluggish gradual tweaks but by sudden unpredictable semiotic explosions—literally Atu XVI blowing the rusted locks off Toronno’s endless crimson night—',
      npcInterrupt:
        'BOOM! SEMIOTIC EXPLOSION AT THE OPENING BELL! Put Lotman on the ticker, kid—and step two feet west before that loose gargoyle from Commerce Court lands on your haircut!',
      dillonQuietNote:
        'A stone gargoyle really did thud into the red puddle two feet east of my boot, splashing my coat hem. Broker Peh has elite spatial awareness.'
    },
    {
      id: 'shiva_ex_b6',
      topicTag: 'Trionfi Towers & Tremendous Bankruptcies',
      dillonSpeech:
        'There’s no sharper joke in the entire Tarot than watching loud skyscraper-moguls boast about owning "unbeatable Trumps" right underneath Atu XVI—the one Renaissance trionfo specifically designed to blow pompous golden towers sky-high—',
      npcInterrupt:
        'CHAPTER ELEVEN FROM THE EYE OF SHIVA! HAHAHA! Put your gold-plated name fifty feet tall on a glass tower and Mars treats it like a giant neon bullseye! BUY DOVES, SHORT HUBRIS!',
      dillonQuietNote:
        '"Buy doves, short hubris." Honestly, if Bay Street printed that over the stock exchange doors, half the city’s anxiety would vanish overnight.'
    },
    {
      id: 'shiva_ex_b7',
      topicTag: 'Erich Neumann’s Heroic Breakthrough & Breaking the Shell',
      dillonSpeech:
        'Erich Neumann compares stagnant ego-structures to an overly thick eggshell that chokes the creature inside unless a fierce solar beak cracks it open—meaning even painful upheaval in Atu XVI serves life’s deeper centroversion toward—',
      npcInterrupt:
        'CRACK THE SHELL! LIQUIDATE THE EGG-CARTON! Nobody ever hatched an eagle by politely petitioning the eggshell’s board of directors, Dillon!',
      dillonQuietNote:
        'Okay, "nobody ever hatched an eagle by politely petitioning the eggshell’s board of directors" is genuinely brilliant. I am writing that straight into my notebook.'
    },
    {
      id: 'shiva_ex_b8',
      topicTag: 'Five of Wands (Strife) & Knight of Swords',
      dillonSpeech:
        'Look how Atu XVI resonates with the Five of Wands (Saturn in Leo, Strife) and the Knight of Swords (Fire of Air): fierce, clarifying friction that cuts through polite Toronno passivity—where everyone smiles apologetically while standing ankle-deep in blood—',
      npcInterrupt:
        'APOLOGIZE TO NOBODY! "Sorry, excuse me, pardon my lightning bolt!" Bah! Give me one honest Martian thunderclap over forty passive-aggressive memos!',
      dillonQuietNote:
        'Wait—a distinctly Toronno thunderclap politely saying "sorry" after striking a bank tower is hilarious. Broker Peh definitely does not say sorry.'
    },
    {
      id: 'shiva_ex_b9',
      topicTag: 'Mesmer-Eyes’s Crisis & Cathartic Discharge',
      dillonSpeech:
        'Mesmer-Eyes himself insisted that stubborn nervous blockages often clear only through a sudden "magnetic crisis"—an electrical discharge shaking loose months of frozen tension, which makes your sparking top hat an honorary eighteenth-century baquet rod—',
      npcInterrupt:
        'CRISIS IS LIQUIDITY, TAILOR! Feel the static jumping off the subway vents on King Street? That’s Toronno finally unclenching its stiff Victorian jaw! HAHAHA!',
      dillonQuietNote:
        'My hair floated upward in the warm draft from the King Street grate. Maybe a tiny controlled magnetic crisis really does clear the sinuses.'
    },
    {
      id: 'shiva_ex_b10',
      topicTag: 'Ewk & the Midnight Walk Through Empty Bay Street',
      dillonSpeech:
        'Oddly enough, even amid all your sparks, walking through this concrete canyon at 2 a.m. brought back a flash of strolling right down the middle of empty Bay Street with Ewk after a late movie, shouting echoes off the granite banks until—',
      npcInterrupt:
        'HOLD THAT ECHO, KID! Even Shiva’s Eye doesn’t liquidate a good midnight laugh between friends! Now hustle north before the next bolt hits the streetcar wire!',
      dillonQuietNote:
        'Even Broker Peh softened for half a heartbeat. For a lightning-struck financial maniac, he has a remarkably warm streak.'
    }
  ],

  // =========================================================================
  // 18. CONDUCTOR CHETH OF THE 504 ASTRAL (Bloor Viaduct, Atu VII Chariot)
  // =========================================================================
  npc_charioteer: [
    {
      id: 'charioteer_ex_b1',
      topicTag: 'Cheth = 418 = ABRAHADABRA & the Great Work',
      dillonSpeech:
        'Conductor Cheth, the single most thrilling gematria equation in Crowley’s whole Book of Thoth sits right on your conductor’s badge: Cheth—spelled out in full, Cheth-Yod-Tau—sums to 418, the exact value of ABRAHADABRA, the Word of the Aeon uniting the Five and the Six inside your spinning—',
      npcInterrupt:
        'MIND THE STEP AT BROADVIEW, KID! If you shout "418" near the fare box, the Lion sphinx thinks it’s shift-change and tries to unharness himself over the Don Valley!',
      dillonQuietNote:
        'The golden Lion sphinx did swivel one massive ear back toward the cab. Note to self: whisper 418 on board the 504 Astral.'
    },
    {
      id: 'charioteer_ex_b2',
      topicTag: 'Oswald Wirth’s Triumphal Prince vs. Thoth’s Crimson Sangraal',
      dillonSpeech:
        'In Oswald Wirth’s Chariot, a triumphant young prince steers two contrasting sphinxes—one red, one blue—while holding a star-topped sceptre; Crowley transforms that victory parade into a motionless armoured Knight holding the spinning amethyst Sangraal right over his heart—',
      npcInterrupt:
        'DING-DING! No waving starry sceptres out the streetcar windows, Dillon! Keep both hands inside the amber armour and eyes straight on the overhead wire!',
      dillonQuietNote:
        'Good safety advice for both astral charioteers and downtown commuters.'
    },
    {
      id: 'charioteer_ex_b3',
      topicTag: 'Wu-Wei Steering & Liber AL I:44',
      dillonSpeech:
        'Look how pure Taoist Wu-Wei and Liber AL I:44—"unassuaged of purpose, delivered from the lust of result"—fuse inside Atu VII: you don’t yank the reins or scream at the four kerubic sphinxes; you sit quiet in Cheth’s amber shell and the whole chariot tracks true—',
      npcInterrupt:
        'TELL THAT TO THE DELIVERY VAN DOUBLE-PARKED ON KING STREET! Even Wu-Wei needs a brass foot-gong when some Malkuth courier blocks the astral rails!',
      dillonQuietNote:
        'CLANG-CLANG! He stomped the brass floor-gong with terrifying precision. Even mystical detachment has limits on King Street.'
    },
    {
      id: 'charioteer_ex_b4',
      topicTag: 'Liber 777 Amber & Maroon of Path 18',
      dillonSpeech:
        'In Liber 777, Path 18—Cheth, Cancer, descending from Binah to Geburah—glows Amber in Atziluth, Maroon in Briah, Rich Bright Russet in Yetzirah, and Dark Greenish Brown in Assiah, literally matching the warm golden headlights and maroon-red streetcar stripe of classic Toronno transit—',
      npcInterrupt:
        'CLASSIC MAROON AND AMBER, BABY! Finest rolling stock on the Tree of Life! Now grab a strap—we’re taking the viaduct curve past Castle Frank at thirty knots of Binah!',
      dillonQuietNote:
        'The 504 Astral leaned gracefully over the scarlet Don Valley, amber lamps blazing through the mist. Honestly, the TTC should put four kerubic sphinxes on every line.'
    },
    {
      id: 'charioteer_ex_b5',
      topicTag: 'Two, Three & Four of Cups — Cancer Decans',
      dillonSpeech:
        'Cancer’s three Thoth decans map a complete emotional voyage inside your streetcar: Two of Cups is Love (Venus in Cancer), Three of Cups is Abundance (Mercury in Cancer), and Four of Cups is Luxury (Moon in Cancer)—reminding the Charioteer not to let comfort stagnate into—',
      npcInterrupt:
        'NO LUXURIOUS NAPPING ON THE BACK BENCH, TAILOR! If you doze off in the Four of Cups you’ll wake up stranded at Neville Park Loop with zero chicken left for return fare!',
      dillonQuietNote:
        'Getting stranded at Neville Park Loop at 4 a.m. in ankle-deep crimson slush truly is the dark side of Moon in Cancer.'
    },
    {
      id: 'charioteer_ex_b6',
      topicTag: 'Erich Neumann’s Protective Vessel & Cancer’s Shell',
      dillonSpeech:
        'Erich Neumann writes about the sacred vessel—chariot, ark, grail, protective shell—holding the fragile new flame steady while crossing chaotic waters, which links your Cancerian crab-crest directly to the Sangraal spinning calmly inside your breastplate—',
      npcInterrupt:
        'HOLD ON TIGHT TO YOUR OWN GRAIL THEN, DILLON! Overhead switch sparking ahead—keep your notebook dry or the sparks’ll singe your Neumann footnotes!',
      dillonQuietNote:
        'A bright blue-white arc popped off the overhead wire, illuminating the entire viaduct gorge for a breathless instant.'
    },
    {
      id: 'charioteer_ex_b7',
      topicTag: 'Yuri Lotman’s Mobile Boundary & the Viaduct Bridge',
      dillonSpeech:
        'Bridges like the Bloor Viaduct are Yuri Lotman’s ultimate semiotic threshold—suspended between east and west, neither Lower Don mud nor Yorkville stone—where travellers translate one district’s world cleanly into another’s—',
      npcInterrupt:
        'NEXT STOP: DANFORTH FRONTIER & LOWER DON OVERLOOK! All philosophical commuters without a valid Silence transfer kindly exit via the rear doors!',
      dillonQuietNote:
        'I definitely didn’t have a Silence transfer—I’ve been talking nonstop for three blocks. Still, Conductor Cheth didn’t kick me off.'
    },
    {
      id: 'charioteer_ex_b8',
      topicTag: 'Mesmer-Eyes’s Prop. 17 — Accumulating & Transporting Fluid',
      dillonSpeech:
        'Mesmer-Eyes’s seventeenth proposition says magnetic virtue can be accumulated, concentrated, and transported—which makes the Sangraal on your lap an eighteenth-century magnetic capacitor rolling down rails across Toronno, radiating poise through every red puddle we pass—',
      npcInterrupt:
        'EXACTLY WHY NOBODY SPILLS COFFEE NEAR THE GRAIL! Last passenger who sloshed an iced latte onto my capacitor magnetized three lampposts on Broadview!',
      dillonQuietNote:
        'Wait—that explains why my brass belt-buckle kept pulling toward the lamppost near Broadview Station earlier.'
    },
    {
      id: 'charioteer_ex_b9',
      topicTag: 'Trionfi Chariots vs. Gilded Limousines',
      dillonSpeech:
        'In Renaissance trionfi, the Chariot triumphantly outruns vain monarchs locked inside heavy gilded carriages—almost like watching loud real-estate guys brag about "tremendous Trumps" from tinted limousines stuck in King Street gridlock while your sphinx-drawn streetcar glides straight past—',
      npcInterrupt:
        'CLANG-CLANG! RIGHT-OF-WAY BELONGS TO THE SPHINXES, FOLKS! Tell those tinted limos to yield to Cheth or the Eagle sphinx will drop an omen right onto their hood ornament!',
      dillonQuietNote:
        'The Eagle sphinx ruffled its bronze feathers menacingly and winked. Public transit powered by Qabalistic Kerubim really does solve gridlock.'
    },
    {
      id: 'charioteer_ex_b10',
      topicTag: 'Bookstore Commute & Carrying Quiet Forward',
      dillonSpeech:
        'Funny—riding across this viaduct makes me imagine taking the morning streetcar NOT to Foreman Malachi’s third-floor Spadina sweatshop, but to unlock my own quiet little secondhand mysticism bookstore with a brass key and a warm paper bag of—',
      npcInterrupt:
        'RING THE BELL WHEN YOU SEE YOUR STOP, KID! Don’t just stare out the window dreaming about the bookstore—pull the yellow cord and step off when morning hits!',
      dillonQuietNote:
        'I actually reached up and touched the yellow stop-request cord just to feel how solid it was. Soon, Conductor Cheth. Soon.'
    }
  ],

  // =========================================================================
  // 19. THE SILENT BUSKER / HOOR-PAAR-KRAAT (Queen's Park, Atu 0 The Fool)
  // =========================================================================
  npc_kether_child: [
    {
      id: 'kether_ex_b1',
      topicTag: 'Aleph, Path 11 & Liber 777 Bright Pale Yellow',
      dillonSpeech:
        'Hoor-paar-kraat, Path 11—Aleph, Air, uniting Kether to Chokmah—glows Bright Pale Yellow in Atziluth, Sky Blue in Briah, and Blue Emerald Green in Yetzirah per Liber 777: the exact crisp spring morning air waiting right behind this endless obsidian storm if only I stop—',
      npcInterrupt:
        '[The Silent Busker tilts his hooded head and touches one fingertip to the floating blue lotus in his violin case; a cool breeze smelling unmistakably of April rain and wet cedar sweeps across Dillon’s face.]',
      dillonQuietNote:
        'April rain and wet cedar, right in the middle of a flooded midnight. Every time I try to summarize Kether, he just hands me a piece of real spring.'
    },
    {
      id: 'kether_ex_b2',
      topicTag: 'Wu, Ain Soph & Crowley’s 0 = 2',
      dillonSpeech:
        'Seeing Taoist Wu—fertile nothingness—beside Crowley’s equation 0 = 2 in The Book of Thoth finally makes the whole Tree click: positive Will (+1) and receptive Silence (-1) aren’t enemies at all, they’re twin dancers emerging out of zero without ever breaking—',
      npcInterrupt:
        '[With a green reed he draws "+1" and "-1" on opposite sides of a crimson puddle, then drops one tiny white pebble dead-center so the expanding ring erases both into glassy stillness.]',
      dillonQuietNote:
        'One white pebble erasing two equations into glassy stillness. Honestly, he teaches clearer metaphysics without a larynx than half of Philosopher’s Walk.'
    },
    {
      id: 'kether_ex_b3',
      topicTag: 'Oswald Wirth’s Le Mat vs. Crowley’s Green Man Fool',
      dillonSpeech:
        'Oswald Wirth pictured Atu 0 as a tattered wanderer chased by a lynx across a cliff edge—a warning against foolish blindness—whereas Crowley restores Dionysus-Zagreus, Parzival, the Green Man of Spring, and Harpocrates himself: pure unconditioned joy stepping lightly into—',
      npcInterrupt:
        '[He steps cleanly onto the slick stone rim of Queen’s Park’s cracked oval on one foot, balances effortlessly with arms spread like green wings, and smiles without wobbling a millimetre.]',
      dillonQuietNote:
        'Zero hesitation, zero fear of slipping. Maybe stepping lightly off the edge really does work better than checking my footing fifty times.'
    },
    {
      id: 'kether_ex_b4',
      topicTag: 'Thelema vs. Boulema & Pure Innocence',
      dillonSpeech:
        'All night I’ve been realizing how much of my exhaustion comes from anxious Greek boulema—trying to out-plan Foreman Malachi, out-think Coalbucket, and force the morning to arrive—when true Thelema-Agape (93) is as effortless as your small finger resting gently against—',
      npcInterrupt:
        '[The hooded child gently reaches up and taps the tight crease right between Dillon’s eyebrows with the stem of a green reed until Dillon’s forehead smooths out in surprise.]',
      dillonQuietNote:
        'I didn’t even know I was frowning that hard. My whole face just dropped an inch into pure relief.'
    },
    {
      id: 'kether_ex_b5',
      topicTag: 'Yuri Lotman’s Zero-Sign & Meaningful Silence',
      dillonSpeech:
        'In Yuri Lotman’s semiotics, a "minus-device"—deliberate absence where noise is expected—carries more piercing meaning than a thousand loud slogans, which is why your open violin case holding only a blue lotus out-sings every neon billboard between Bloor and—',
      npcInterrupt:
        '[He lightly bows an invisible string across the open velvet case; no audible note emerges, yet every wet oak leaf overhead trembles in crisp, silver unison.]',
      dillonQuietNote:
        'An entire canopy of Queen’s Park oaks answering a silent violin bow. Lotman would have wept on the spot.'
    },
    {
      id: 'kether_ex_b6',
      topicTag: 'Erich Neumann’s Divine Child & Centroversion',
      dillonSpeech:
        'Erich Neumann’s depth psychology describes the Divine Child emerging at the apex of maturity—not regressing to helplessness, but reclaiming fearless beginner’s wonder after climbing all the way through experience, just like Atu 0 waiting above Atu I The Magus after—',
      npcInterrupt:
        '[He bends down, folds a damp square of stray newspaper into a crisp little paper boat, and sets it sailing straight across the crimson puddle around Dillon’s boots.]',
      dillonQuietNote:
        'A paper boat sailing boldly across ankle-deep blood-rain like it owns Lake Aleister. I watched it all the way to the curb.'
    },
    {
      id: 'kether_ex_b7',
      topicTag: 'Abbé Faria’s Inner Stillness & Harpocrates',
      dillonSpeech:
        'Abbé Faria argued against Mesmer-Eyes’s fluid by claiming lucid calm needs no external apparatus at all—just quiet inner concentration—which aligns straight with Crowley’s note in Magick in Theory and Practice that Harpocrates’s Silence is the omniform universal Key to—',
      npcInterrupt:
        '[He places one small open palm flat over Dillon’s racing wristwatch; for five serene heartbeats the second hand appears to pause while the city storm fades to soft surf.]',
      dillonQuietNote:
        'When he lifted his hand, my watch ticked on—yet my pulse had slowed to match the quiet surf. Best free therapy in Toronno.'
    },
    {
      id: 'kether_ex_b8',
      topicTag: 'Trionfi Zero Outranking Every Loud Trump',
      dillonSpeech:
        'What a cosmic punchline that in the Tarot’s ancient trionfi hierarchy, Zero—Atu 0, The Fool, owning nothing but a blue lotus and a laugh—stands quietly above every pompous Emperor, gilded Tower, and loud deal-maker bragging about "tremendous Trumps"—',
      npcInterrupt:
        '[He pulls an invisible crown off his own head, tosses it playfully into the open violin case with a silent grin, and lets a single dandelion puff drift upward toward the black clouds.]',
      dillonQuietNote:
        'A dandelion puff rising straight through obsidian storm-clouds. No gilded tower on earth can compete with that.'
    },
    {
      id: 'kether_ex_b9',
      topicTag: 'Ewk & the Unfinished Letter',
      dillonSpeech:
        'Standing beside the sleeping Sephirotic oval tonight, I suddenly stopped panicking about forgetting Ewk’s face—weirdly, it feels like Ewk isn’t a puzzle I failed to solve, just a warm unfinished letter tucked safely inside my coat waiting for—',
      npcInterrupt:
        '[The Silent Busker nods once—slow, luminous, unmistakable—and presses a single dry golden maple leaf into Dillon’s open palm before folding Dillon’s fingers gently around it.]',
      dillonQuietNote:
        'Dry, crisp gold in the middle of a flooded midnight. Whatever Ewk meant to me, it’s safe.'
    },
    {
      id: 'kether_ex_b10',
      topicTag: 'Walking Out of Malkuth Toward Morning',
      dillonSpeech:
        'Once all twenty-two Major Trumps wake the Tree right under our boots—from Atu XXI The Universe up through Atu I The Magus to your Atu 0—I think I’ll finally stop waiting for permission to live my actual life, hang a brass bell on a Queen West door, and—',
      npcInterrupt:
        '[He lifts both small hands toward the eastern horizon behind Queen’s Park; for one fleeting blink, the wet crimson puddles reflect a thin silver ribbon of real dawn sky before night closes gently back in.]',
      dillonQuietNote:
        'I saw it—real pale blue dawn right there in the puddle. Keep the kettle warm, Toronno; morning is on its way.'
    }
  ]
};



/**
 * Coalbucket Zen Archive II
 * 55 authentic classical Chan & Zen master banter entries across 20 masters (220+ lines).
 * Coalbucket drops bare Zen quotes WITHOUT explaining them; Dillon immediately over-theorizes.
 */
export const EXTRA_COALBUCKET_ZEN_POOL: ZenBanterEntry[] = [
  // =========================================================================
  // 1. HUANGBO XIYUN (3)
  // =========================================================================
  {
    id: 'zen_b01_huangbo_foolish_reject',
    master: 'Huangbo Xiyun (Huang Po)',
    zenQuote:
      'The foolish reject what they see, not what they think; the wise reject what they think, not what they see.',
    coalbucketScold:
      'Ach, Dillon, stop squinting at your soggy Qabalah notes while crossing Queen Street! Your eyes see a perfectly decent puddle, a warm bakery lamp, and an oncoming streetcar—meanwhile your skull is busy debating invisible Archangels!',
    dillonMisread:
      'Oh, brilliant! That’s an empirical critique of speculative Hod intellect drowning out direct Yesodic perception—literally why Crowley insisted in The Equinox on "The Method of Science, the Aim of Religion" instead of daydreaming in Malkuth!',
    coalbucketSigh:
      'Mein Gott, you just proved Huangbo right in under twelve seconds by thinking about not thinking. Step onto the curb before the 501 streetcar validates your empiricism.',
    helpfulTip:
      'Keep your eyes open along Queen Street West and Spadina—many glowing collectibles and unfeathered chicken spawns sit right in plain sight beside lamp-posts.'
  },
  {
    id: 'zen_b02_huangbo_seek_buddha',
    master: 'Huangbo Xiyun (Huang Po)',
    zenQuote:
      'To seek the Buddha by means of the Buddha, or to grasp Mind by means of Mind, even till the end of the kalpa you will never succeed.',
    coalbucketScold:
      'Himmel, listen to yourself pacing up and down Spadina muttering about "attaining higher Will"! You are trying to lift yourself off the wet pavement by yanking on your own soaked bootlaces, Dummkopf!',
    dillonMisread:
      'Aha! Classic self-referential paradox of Atu I The Magus! Trying to capture Kether using Beth’s Mercurial language just summons Cynocephalus the baboon to mock the effort—pure Greek boulema chasing its own tail instead of resting in Wu-Wei Thelema!',
    coalbucketSigh:
      'Herrje… I tell you to stop pulling on your own shoelaces and you call a sacred baboon onto Spadina Avenue. Unclench your jaw and eat a warm bun.',
    helpfulTip:
      'Whenever a quest riddle feels circular, step back and inspect your Tarot Journal—every card entry holds clear clues without needing to guess blindly.'
  },
  {
    id: 'zen_b03_huangbo_gobblers_dregs',
    master: 'Huangbo Xiyun (Huang Po)',
    zenQuote:
      'All of you people are gobblers of dregs! If you go on travelling around like this, where will you have Today?',
    coalbucketScold:
      'Running from Casa Loma to the Distillery chasing seventy-eight shiny pasteboard cards while forgetting to eat hot lunch! Honestly, Dillon, you and those six Toronno Thelema idiots chugging foam off beer coasters are both gobbling leftovers!',
    dillonMisread:
      'Ouch—yet structurally profound! Collecting dead occult signifiers without incarnating Atu XXI The Universe right here in Today’s Assiah turns a living initiate into a museum curator of dusty dregs! Wait—don’t tell Brenda at the ROM Vault I said that.',
    coalbucketSigh:
      'Na gut, at least you had the sense not to insult Brenda—she has a heavier bronze sistrum than Foreman Malachi’s yardstick. Now go eat something warm.',
    helpfulTip:
      'Pause between major climbs to soak in Toronno’s candlelit interiors—resting in a warm sanctuary like Allan Glasshouse or St. James Nave breaks up long marches.'
  },

  // =========================================================================
  // 2. MAZU DAOYI (3)
  // =========================================================================
  {
    id: 'zen_b04_mazu_mind_is_buddha',
    master: 'Mazu Daoyi (Baso)',
    zenQuote: 'This very mind is Buddha.',
    coalbucketScold:
      'Five blunt words, Dillon—no velvet cape, no Hebrew dictionary, no twelve-dollar cold-pressed mysticism tonic! The grumpy tired brain currently noticing how cold your earlobes are on Bloor Street: stop shopping for a fancier replacement!',
    dillonMisread:
      'Yes! Radical immanence—Liber AL II:6, "I am the flame that burns in every heart of man, and in the core of every star"! Hadit isn’t hidden behind a secret VIP door in Casa Loma; Hadit is blazing right inside ordinary consciousness!',
    coalbucketSigh:
      'Donnerwetter, I give you five plain words and you immediately light your own ribcage on fire with Aleister Crowley. Pull your scarf over your freezing ears, Herr Hadit.',
    helpfulTip:
      'You do not need every bookstore volume before starting Major Arcana trials—begin near Spadina and Harbourfront and grow your Aspects naturally as you wander.'
  },
  {
    id: 'zen_b05_mazu_no_mind_no_buddha',
    master: 'Mazu Daoyi (Baso)',
    zenQuote: 'No mind, no Buddha.',
    coalbucketScold:
      'Ha! Last week Mazu told one monk "This very mind is Buddha," and the minute everyone started swaggering around printing T-shirts about it, he slapped the other cheek! Stop framing your insights in gold leaf, Dummkopf!',
    dillonMisread:
      'Pure apophatic counter-adjustment! Just as Crowley declared in The Book of Thoth ("Nature is not just... but Nature is exact") and Liber Librae’s equilibrium of opposites, Mazu swings Lamed’s sword of Atu VIII Adjustment straight through conceptual inflation—totally deflating loud "tremendous Trump" egoism!',
    coalbucketSigh:
      'Ach, you even turned a slap to the ear into a balanced sword-lecture. Still, anyone who deflates loud egoism gets half a nod from this cranky old German.',
    helpfulTip:
      'Check Osgoode Hall when balancing opposing Aspects—Justice Ma’at rewards precision, clarity, and keeping your cool under pressure.'
  },
  {
    id: 'zen_b06_mazu_west_river',
    master: 'Mazu Daoyi (Baso)',
    zenQuote:
      'Wait until you have swallowed all the water in the West River in one gulp; then I will tell you.',
    coalbucketScold:
      'Go ahead, Professor—walk down to the Lower Don crimson canal, open wide, and gulp the whole watershed in one swallow! Can’t do it? Then stop asking me what the "ultimate secret of the seventy-eight cards" is and watch your footing!',
    dillonMisread:
      'Whoa—drinking the entire river in one breath is the exact alchemical formula of Babalon’s Cup in Atu XI Lust and the Abyssal Waters of Mem in Atu XII! Total immersion in Briah’s Universal Fluid without holding back a single drop of ego!',
    coalbucketSigh:
      'Himmel, please do NOT actually drink from the Lower Don canal—even Vespera’s rats boil their tea first. Just keep your mouth shut and walk.',
    helpfulTip:
      'The Lower Don canal and Bloor Viaduct hold Water and Moon lore—bring strong Fluid or Silence Aspects before venturing down by the water.'
  },

  // =========================================================================
  // 3. BANKEI YŌTAKU (3)
  // =========================================================================
  {
    id: 'zen_b07_bankei_dont_side',
    master: 'Bankei Yōtaku',
    zenQuote: 'Don’t side with yourself.',
    coalbucketScold:
      'Four words, Dillon, and look how hard your poor shoulders jump! Half the time you are busy defending "poor misunderstood tailor Dillon" inside your own head like an unpaid Osgoode Hall barrister. Drop the lawsuit and feel the cool rain!',
    dillonMisread:
      'Extraordinary! Refusing to side with the defensive ego-complex dissolves Choronzon’s neurotic fortress in Da’ath, letting pure non-partisan Atu VIII Adjustment weigh the heart cleanly against Ma’at’s ostrich feather!',
    coalbucketSigh:
      'Mein Gott, you just hired an Egyptian goddess to represent you in the lawsuit I told you to drop. Unbelievable. Come on, let’s walk.',
    helpfulTip:
      'Talk to NPCs even when you think you know their views—their interruptions and extra dialogue lines often reveal hidden item clues and quest details.'
  },
  {
    id: 'zen_b08_bankei_bright_mirror',
    master: 'Bankei Yōtaku',
    zenQuote:
      'The Unborn is like a bright mirror: when something comes before it, it reflects it; when it goes, no trace remains.',
    coalbucketScold:
      'Meanwhile your skull holds onto every rude Foreman Malachi grunt, every overpriced fig, and every half-remembered sigh from last Tuesday like a dusty pawnshop window! Let the streetcar pass without gluing it to your forehead!',
    dillonMisread:
      'Aha! That’s Baron du Pot-Kettle’s charcoal Magic Mirror inverted into stainless silver—pure receptive Binah reflecting Mesmer-Eyes’s Universal Fluid without egoic residue! Though wait… if no trace remains, why does the scent of Ewk’s cedar tea still linger in my coat?',
    coalbucketSigh:
      'Ach… alright, alright, keep the cedar-tea smell if it keeps you warm, silly tailor. Just throw away the Foreman Malachi grunts, will you?',
    helpfulTip:
      'Visit Madame Babalon’s Velvet Salon on Queen West to examine Baron du Pot-Kettle’s charcoal mirror and build your Fascination Aspect.'
  },
  {
    id: 'zen_b09_bankei_wash_blood',
    master: 'Bankei Yōtaku',
    zenQuote:
      'If you try to get rid of thoughts with thoughts, it is like washing blood with blood.',
    coalbucketScold:
      'Look down at your soaked boots on Spadina, Dillon—you are literally standing ankle-deep in red liquid right now! Trying to scrub your messy brain clean by stacking MORE Aleister Crowley essays on top of it is just sloshing thicker red mud!',
    dillonMisread:
      'What a devastating critique of obsessive mental boulema! Trying to silence Hod’s Eight of Swords and Yesod’s Nine of Swords with more Swords only breeds Interference and Cruelty—you need Atu 0’s Harpocratic Silence outside the semiotic loop altogether!',
    coalbucketSigh:
      'Herrje… you used three Tarot cards and a semiotic loop to agree that you think too much. At least wipe your boots on the mat before stepping into the bookshop.',
    helpfulTip:
      'Bookstores across Toronno each offer distinct Aspect boosts—browse Kensington, Spadina, Queen West, and Bloor to round out any weak spots.'
  },

  // =========================================================================
  // 4. IKKYŪ SŌJUN (3)
  // =========================================================================
  {
    id: 'zen_b10_ikkyu_rain_hail',
    master: 'Ikkyū Sōjun',
    zenQuote:
      'Rain, hail, snow, and ice are distinct from one another, yet once they melt they are the same water of the valley stream.',
    coalbucketScold:
      'Stop sorting Toronno’s weather, wizards, and street-rats into seventy-eight tiny pigeonholes, Dillon! Sleet on Bloor, drizzle on Front, cold puddles on Spadina—all of it gets your socks equally soaked!',
    dillonMisread:
      'Pure alchemical Solve et Coagula! Four distinct elemental crystal-states—Wands, Cups, Swords, Disks—dissolving cleanly back into the unified Sea of Binah in Atu XIV Art! That’s literally why Ignis keeps copper alembics humming in the Distillery!',
    coalbucketSigh:
      'Donnerwetter, I hand you plain melted slush and you immediately book a distillery tour with a tax-exempt lizard. Change your wet socks tonight.',
    helpfulTip:
      'Ignis the Dragon at the Distillery Crucible guards fiery alchemical quests—stock up on Will and Matter before testing his copper hearth.'
  },
  {
    id: 'zen_b11_ikkyu_love_letters',
    master: 'Ikkyū Sōjun',
    zenQuote:
      'Priests study the sutras all day, yet cannot read a single love letter sent by the wind, the rain, the snow, and the moon.',
    coalbucketScold:
      'Take your nose out of that mildewed folio for ten seconds, Herr Bookstore! Cold lake wind ruffling your hair, wet cedar steam rising off Trinity Bellwoods, silver moon-glint on wet iron—stop translating the postcard into Latin!',
    dillonMisread:
      'Oh, how heartbreakingly beautiful! Nature itself as a living Peircean semiosphere—Nuit’s Agape (93) written straight across the sky in Atu XVII The Star and Atu XVIII The Moon! Honestly, if I ever print bookmarks for my shop, that Ikkyū line goes straight on cream cardstock.',
    coalbucketSigh:
      'Na gut, cream cardstock is at least slightly less pompous than a wizard hood. Just promise me you’ll actually open a window once in a while to feel the wind.',
    helpfulTip:
      'Watch how each district’s sky, streetlamps, and ambient details shift as you explore—every corner of Toronno hides subtle visual hints.'
  },
  {
    id: 'zen_b12_ikkyu_dont_want_die',
    master: 'Ikkyū Sōjun',
    zenQuote: 'I do not want to die!',
    coalbucketScold:
      'Ha! Every pompous monk expects a serene marble epigram on his deathbed, and old Ikkyū yells straight from his belly like an honest human being! Drop your stiff mystic saint-act, Dillon—it is completely fine to hate wet heels and twelve-hour shifts!',
    dillonMisread:
      'Dionysian honesty shattering fake ascetic composure! Just like Knee-Ache’s fierce Yes to terrestrial life and Atu XIII Death refusing solemn Victorian piety—even the skeleton in Lady Frieda Harris’s card is dancing instead of preaching!',
    coalbucketSigh:
      'Mein Gott, even a dying old rebel yelling "I don’t want to die" gets turned into an art-history seminar. Still… I’m glad you’re stubbornly alive too, Dummkopf.',
    helpfulTip:
      'Never feel pressured to rush—Toronno’s night stays open as long as you want to wander, trade drumsticks, and unlock every card’s story.'
  },

  // =========================================================================
  // 5. RYŌKAN TAIGU (3)
  // =========================================================================
  {
    id: 'zen_b13_ryokan_thief_moon',
    master: 'Ryōkan Taigu',
    zenQuote: 'The thief left it behind—the moon at my window.',
    coalbucketScold:
      'A burglar cleans out Ryōkan’s entire hut and the old fool giggles at the bright moon sitting right in his empty casement! Meanwhile you sigh for twenty minutes if Foreman Malachi docks you two unfeathered chicken wings!',
    dillonMisread:
      'Wait—that’s Heh, the Window of Atu XVII The Star, fused with Gimel’s luminous Moon in Atu II The Priestess! Even if every material Disk in Assiah gets stolen, nobody can confiscate the radiant aperture opening onto Nuit!',
    coalbucketSigh:
      'Ach, you turned a broke poet’s empty hut into a double-Trump burglary report. Still, lock your Spadina loft anyway—the neighbourhood raccoons are shameless.',
    helpfulTip:
      'Don’t worry if you spend all your chicken pieces on a great book or arcane item—fresh unfeathered poultry pieces respawn around alleys and street corners.'
  },
  {
    id: 'zen_b14_ryokan_stop_chasing',
    master: 'Ryōkan Taigu',
    zenQuote:
      'If you want to find the meaning, stop chasing after so many things.',
    coalbucketScold:
      'Hear that, my frantic collector? Seventy-eight Tarot cards, eight bookstores, artisanal purple turnips, six loud beer-swilling Thelemites, and one phantom cardigan—breathe through your nose and sit on one dry bench for sixty seconds!',
    dillonMisread:
      'Classic Wu-Wei concentration! Scattering libido across ten thousand external signifiers triggers Choronzon’s dispersion, whereas gathering into Hadit’s single zero-point lets Erich Neumann’s centroversion unify the whole psyche!',
    coalbucketSigh:
      'Herrje… I asked you to sit on a bench for one minute and you somehow summoned Choronzon AND Erich Neumann to share your armrest. Scoot over and be quiet.',
    helpfulTip:
      'Focus on one or two card quests in the same district at a time—grouping nearby objectives saves miles of wading through red puddles.'
  },
  {
    id: 'zen_b15_ryokan_too_lazy',
    master: 'Ryōkan Taigu',
    zenQuote:
      'Too lazy to be ambitious, I let the world take care of itself. Ten days’ worth of rice in my bag; a bundle of twigs by the fireplace.',
    coalbucketScold:
      'Not one skyscraper with gold letters on the roof, not one A∴A∴ grade certificate nailed to the plaster—just warm rice in a cloth sack and dry birch twigs crackling! Sounds ten times smarter than Bay Street, ja?',
    dillonMisread:
      'Oh, completely! Compare Ryōkan’s quiet hearth with loud real-estate guys bragging about "huge, winning Trumps"—Ryōkan actually lives Liber AL I:44, free from lust of result, content inside the Princess of Disks’ honest hearth! Honestly, ten days of tea and a dry bookstore corner is all I ever wanted.',
    coalbucketSigh:
      'Na gut, for once your heart beat your encyclopedia to the punchline. Keep a bag of decent rice in your cupboard, Dillon—and invite me over for soup.',
    helpfulTip:
      'Explore quieter side districts like Cabbagetown, Annex, and Roncesvalles—hidden items and peaceful street corners reward unhurried curiosity.'
  },

  // =========================================================================
  // 6. BODHIDHARMA (3)
  // =========================================================================
  {
    id: 'zen_b16_bodhidharma_dont_know',
    master: 'Bodhidharma',
    zenQuote: 'I do not know.',
    coalbucketScold:
      'Emperor Wu demanded "Who stands before me?!" and the bearded barbarian gave him four tiny words and walked across the river! Try saying "I do not know" once tonight, Dillon—it won’t kill your precious U of T transcript!',
    dillonMisread:
      'YES! The Docta Ignorantia of Nicholas of Cusa meeting Atu 0 The Fool’s "KNOW NAUGHT! ALL WAYS ARE LAWFUL TO INNOCENCE"! Admitting absolute apophatic unknowing cracks open Kether’s 0 = 2 straight past Binah’s intellectual walls!',
    coalbucketSigh:
      'Mein Gott, you just wrote a three-citation dissertation on "I do not know." Truly, your skull is a miracle of stubbornness.',
    helpfulTip:
      'Visit Queen’s Park to check in with the Silent Busker (Hoor-paar-kraat)—his wordless presence guides the awakening of the Tree of Life.'
  },
  {
    id: 'zen_b17_bodhidharma_not_thinking',
    master: 'Bodhidharma',
    zenQuote:
      'Not thinking about anything is Zen. Once you know this, walking, standing, sitting, or lying down, everything you do is Zen.',
    coalbucketScold:
      'Right boot, left boot, splash, dry step, sit down, scratch your nose—done! No brass pentagram, no ceremonial velvet cape stitched by exhausted Spadina apprentices, no howling "93!" at midnight pigeons!',
    dillonMisread:
      'Wait—that parallels Crowley’s Introduction to Magick in Theory and Practice: "Every intentional act is a Magical Act"—except stripped of tight-fisted boulema so ordinary Assiah locomotion becomes spontaneous Wu-Wei Thelema!',
    coalbucketSigh:
      'Donnerwetter, I threw away your velvet cape and you immediately stitched a new one out of Latin and Chinese. Just watch where your right boot lands.',
    helpfulTip:
      'Check your inventory regularly—combining arcane supplies, books, and produce can raise your Aspects past stubborn ritual thresholds.'
  },
  {
    id: 'zen_b18_bodhidharma_freeing_words',
    master: 'Bodhidharma',
    zenQuote: 'Freeing oneself from words is liberation.',
    coalbucketScold:
      'Read that five times, Herr Dictionary! You want to open a whole shop packed floor-to-ceiling with words, and meanwhile Bodhidharma says drop the whole dictionary into Lake Aleister and breathe the cold spray!',
    dillonMisread:
      'Aha! That’s why Beth—Atu I The Magus, spoken language—sits BELOW Aleph, Atu 0 The Fool! Every Saussurean signifier traps you slightly until Harpocratic Silence frees you—though surely we can keep JUST a few shelves of dry mysticism paperbacks on Queen West?',
    coalbucketSigh:
      'Ach, fine, keep your shelves—just promise me you’ll spend half your evenings quietly drinking tea without turning every bookmark into a sermon.',
    helpfulTip:
      'Need Silence Aspect for high-tier rituals? Seek out quiet sanctuaries like the Star-Cistern, ROM Vault, and Philosopher’s Cloister.'
  },

  // =========================================================================
  // 7. HUINENG (3)
  // =========================================================================
  {
    id: 'zen_b19_huineng_wood_stone',
    master: 'Huineng (Sixth Patriarch)',
    zenQuote:
      'Do not sit silently trying to keep the mind blank; a blank mind is no different from a piece of wood or a stone.',
    coalbucketScold:
      'Ha! Every time I tell you to stop overthinking, you try to turn your face into a stiff granite statue on Philosopher’s Walk! Alive, alert, blinking at wet bricks, smelling garlic frying on Spadina—NOT a dead stump, Dillon!',
    dillonMisread:
      'What a crucial corrective against false stillness! Dead Tamasic torpor isn’t Harpocrates’s living Silence at all—true Atu II Priestess and Liber E Dharana vibrate with crisp magnetic lucidity, exactly like Abbé Faria’s awake somnambulism!',
    coalbucketSigh:
      'Herrje… first you’re a runaway lecture hall, then a granite statue, now a French hypnotist. Just blink normally and smell the garlic.',
    helpfulTip:
      'Philosopher’s Walk near U of T is a goldmine of Silence and Fascination lore—stop by Herr Zarathustra’s cloister whenever you need dry wit.'
  },
  {
    id: 'zen_b20_huineng_dharma_flower',
    master: 'Huineng (Sixth Patriarch)',
    zenQuote:
      'When you are deluded, the Dharma-flower turns you; when you are enlightened, you turn the Dharma-flower.',
    coalbucketScold:
      'Right now those seventy-eight Tarot cards are dragging you by the collar through freezing crimson rain like a stubborn dachshund dragging its owner down Yonge Street! Hold the leash yourself, Dummkopf!',
    dillonMisread:
      'YES! Turning the Wheel instead of being crushed beneath Atu X Fortune! Kaph, Jupiter—climbing from passive Tamas and restless Rajas right into the motionless Sphinx-hub of sovereign Will!',
    coalbucketSigh:
      'Mein Gott, I compared you to a man being dragged by a dachshund and you crowned yourself a Jupiterian Sphinx. Hold onto your hat anyway.',
    helpfulTip:
      'If a quest feels overwhelming, switch your active tracked card in the Tarot Journal—you decide which path to climb next.'
  },
  {
    id: 'zen_b21_huineng_horns_rabbit',
    master: 'Huineng (Sixth Patriarch)',
    zenQuote:
      'Good friends, the Dharma is in the world; awakening is not separate from the world. Seeking awakening apart from the world is like looking for horns on a rabbit.',
    coalbucketScold:
      'Quit staring past the brick walls of Toronno hunting for an "astral Egypt" with golden pyramids! The damp bricks, the screeching 504 rails, the burnt coffee, your own sore feet—THAT is the whole show. Stop hunting rabbit horns!',
    dillonMisread:
      'Incarnational non-duality! The exact teaching of Atu XXI The Universe—Tau, Saturn, Malkuth—proving Assiah isn’t a prison to escape, it’s the sacred temple floor where Kether’s dance actually takes place! Though wait… Barnaby’s horns on Yonge Street are brass, not rabbit.',
    coalbucketSigh:
      'Ach, Barnaby’s horns are loud enough for six rabbits. At least you finally looked at the damp bricks in front of your nose.',
    helpfulTip:
      'Explore street-level NPCs as carefully as indoor sanctuaries—Vespera, Barnaby, Sister Daleth, Broker Peh, and Conductor Cheth hold vital urban mysteries.'
  },

  // =========================================================================
  // 8. YUNMEN WENYAN (3)
  // =========================================================================
  {
    id: 'zen_b22_yunmen_sesame_cake',
    master: 'Yunmen Wenyan',
    zenQuote:
      'A monk asked Yunmen, "What is the teaching that goes beyond the Buddhas and Patriarchs?" Yunmen said, "A sesame cake."',
    coalbucketScold:
      'Bite straight into a warm toasted Chinatown sesame bun right now, Dillon—flaky crust, hot sweet paste, crumbs on your wool scarf! Better than ten thousand pages of Enochian angel-tables!',
    dillonMisread:
      'Wait—a humble baked disk of earth and grain outranking every exalted Supernal hierarchy?! That’s the Ace of Disks—the Root of the Powers of Earth—anchoring Kether’s highest mystery straight inside warm Spadina pastry!',
    coalbucketSigh:
      'Donnerwetter, I hand you a two-dollar sesame cake and you summon the Root of the Powers of Earth. Just chew it before it gets cold, please.',
    helpfulTip:
      'Spadina and Kensington Market are packed with affordable collectibles and quirky stalls—check alleys off Dundas and College for extra chicken spawns.'
  },
  {
    id: 'zen_b23_yunmen_beat_infant',
    master: 'Yunmen Wenyan',
    zenQuote:
      'If I had seen him then, I would have beaten him to death with one stroke of my staff and fed him to the dogs, so that there might be peace on earth.',
    coalbucketScold:
      'Ha! Somebody brags "I alone am the World-Honored One!" and Yunmen reaches straight for his oak stick! Hand me a broom next time Duroon starts bragging about his "biggest, most tremendous Trumps" on Yonge Street!',
    dillonMisread:
      'Iconoclastic Martian thunder! That’s Atu XVI The Tower—Peh, Shiva’s Eye—smashing inflated spiritual narcissism so authentic humble Agape can breathe! Honestly, Yunmen and Broker Peh would have gotten along terrifyingly well.',
    coalbucketSigh:
      'Himmel, keep Yunmen away from Bay Street or there won’t be a single granite lobby left standing by Tuesday. Still, I do like that man’s stick.',
    helpfulTip:
      'Watch for Broker Peh in the Financial District when pursuing Atu XVI and Fire/Air cards—his sparks always point toward high-energy riddles.'
  },
  {
    id: 'zen_b24_yunmen_east_mountain',
    master: 'Yunmen Wenyan',
    zenQuote: 'East Mountain walks on the water.',
    coalbucketScold:
      'Don’t pull out a ruler and ask how granite can float, Herr Pedant! Look at the black Don Valley ridges sliding past your wet coat reflection in Lake Aleister right now—wide open eyes, zero courtroom cross-examination!',
    dillonMisread:
      'Whoa—solid Earth (Disks) gliding effortlessly over flowing Water (Cups)! That’s Yuri Lotman’s impossible poetic collision breaking dead habitual codes, AND Atu XIV Art marrying fixed Salt with liquid Mercury!',
    coalbucketSigh:
      'Mein Gott, you just cross-examined a mountain walking on water with a Russian semiotician. My headache has its own headache now.',
    helpfulTip:
      'Walk down to Harbourfront Quay whenever you need breathing room—Mesmer-Eyes’s Miracle Chapel and The Citadel both anchor major milestones near the lake.'
  },

  // =========================================================================
  // 9. ZHAOZHOU CONGSHEN (3)
  // =========================================================================
  {
    id: 'zen_b25_zhaozhou_cup_tea',
    master: 'Zhaozhou Congshen (Joshu)',
    zenQuote: 'Have a cup of tea.',
    coalbucketScold:
      'Been here before? Have a cup of tea. Never been here before? Have a cup of tea. Tired of sewing twelve-hour velvet cloaks? Have a cup of tea! Stop interrogating the kettle and warm your cold palms around the mug!',
    dillonMisread:
      'Equal hospitality to neophyte and Ipsissimus alike! That’s pure Queen of Cups (Water of Water) dissolving hierarchical snobbery—and honestly, pouring hot cedar tea for everyone who walks through my future Queen West bookstore door is my entire business plan.',
    coalbucketSigh:
      'Na gut, finally a business plan with zero Latin and one actual kettle. Put me down for black Assam, strong enough to wake Foreman Malachi.',
    helpfulTip:
      'Keep visiting shops and NPCs across different neighbourhoods—repeating conversations often surfaces fresh exchanges and lore you haven’t heard yet.'
  },
  {
    id: 'zen_b26_zhaozhou_put_it_down',
    master: 'Zhaozhou Congshen (Joshu)',
    zenQuote:
      'A monk said, "I have come with nothing." Zhaozhou said, "Put it down!" The monk said, "I have nothing—what can I put down?" Zhaozhou said, "Then carry it away!"',
    coalbucketScold:
      'Even bragging about how "detached" and "empty" you feel is just another heavy suitcase banging against your shins on the subway stairs, Dillon! Put down the suitcase—and put down the proud speech about having no suitcase!',
    dillonMisread:
      'Genius! That exposes "spiritual materialism" masquerading as Atu XII The Hanged Man—clinging to one’s own Wu-emptiness turns zero right back into heavy Saturnian ego! Truly the sharpest koan against bragging about non-attachment.',
    coalbucketSigh:
      'Herrje… you just gave a proud speech about not giving proud speeches about having no suitcase. Put your backpack down for five minutes anyway.',
    helpfulTip:
      'If a ritual fails because you are short one Aspect point, check if an uncollected item or nearby produce stall offers the exact boost you need.'
  },
  {
    id: 'zen_b27_zhaozhou_seven_year_old',
    master: 'Zhaozhou Congshen (Joshu)',
    zenQuote:
      'Even a seven-year-old child, if he is wiser than I, I will ask him to teach me; even a hundred-year-old man, if I am wiser than he, I will teach him.',
    coalbucketScold:
      'Hear that, Herr Footnote? Drop the university rank, drop the fancy golden mitres, drop the Casa Loma battlements—if a quiet kid beside a Queen’s Park puddle sees clearer than an old wizard, shut your trap and listen!',
    dillonMisread:
      'Literally Atu 0 The Fool and Hoor-paar-kraat in Queen’s Park! The Crowned and Conquering Child of Atu XX The Aeon out-teaching every solemn Osirian greybeard in Toronno simply by holding one finger to his lips!',
    coalbucketSigh:
      'Ach, for once I actually agree with your reference—that quiet kid in Queen’s Park has ten times more sense than half the bearded wizards in this town.',
    helpfulTip:
      'Return to Queen’s Park after gathering Major Arcana cards—the sleeping Sephirotic Circle responds as your Trumps ascend from XXI toward I.'
  },

  // =========================================================================
  // 10. NANQUAN PUYUAN (3)
  // =========================================================================
  {
    id: 'zen_b28_nanquan_cut_cat',
    master: 'Nanquan Puyuan (Nansen)',
    zenQuote: 'Say a word of Zen, or I will cut this cat in two!',
    coalbucketScold:
      'Two hallways of monks screaming theories at each other until Nansen grabs the poor monastery cat—meanwhile Zhaozhou walks in later, puts his wet straw sandals on his head, and walks right out! Stop debating crimson puddles and walk out of the argument!',
    dillonMisread:
      'Wait—Zain the Sword (Atu VI) threatening sterile dualism while Zhaozhou’s sandals-on-head enacts Atu XII’s comic inversion! That proves rigid binary bickering kills living reality unless playful Fool-energy breaks the frame!',
    coalbucketSigh:
      'Donnerwetter, just please do NOT put your wet red-soaked Spadina boots on your head in public—Toronno bylaw officers already watch us closely enough.',
    helpfulTip:
      'Allan Gardens Glass-House houses the Orphic Twins—listen to both Zain and Solve carefully, since their playful duality often hides the exact riddle answer.'
  },
  {
    id: 'zen_b29_nanquan_flower_dream',
    master: 'Nanquan Puyuan (Nansen)',
    zenQuote: 'People of the world look at this flower as though they were in a dream.',
    coalbucketScold:
      'Half asleep at the sewing machine, half asleep scrolling Disbar, half asleep staring straight through a live white rose in Trinity Bellwoods while muttering about ancient Egypt! Wake up your actual eyeballs, Dillon!',
    dillonMisread:
      'Yes! Ordinary consensus reality IS a dull mesmeric trance—just like Puysé-Gourd’s contrast between drowsy habitual sleep and razor-sharp lucid awakening! Looking directly at Sister Daleth’s white rose shatters the dream-veil of Yesod!',
    coalbucketSigh:
      'Mein Gott, you woke up from a dream just in time to walk straight into Franz Mesmer-Eyes’s parlor. At least smell the rose while you’re awake.',
    helpfulTip:
      'Trinity Bellwoods in the west hides Venusian and Earth-aligned mysteries—greet Sister Daleth under the magnetized white birches.'
  },
  {
    id: 'zen_b30_nanquan_knowing_not_knowing',
    master: 'Nanquan Puyuan (Nansen)',
    zenQuote:
      'The Way does not belong to knowing or not knowing. Knowing is illusion; not knowing is blankness.',
    coalbucketScold:
      'So neither your stuffed-full notebook NOR zoning out like a zombie on the King streetcar gets you anywhere, Dummkopf! Cold wind hitting warm cheeks, boots splashing red slush, belly grumbling for noodles—step cleanly past both!',
    dillonMisread:
      'Brilliant! Transcending both discursive Chokmah-Hod knowledge and vacant Malkuth stupor lands dead-center in Da’ath’s luminous abyssal clarity—where Erich Neumann’s uroboric wholeness re-emerges as conscious spontaneity!',
    coalbucketSigh:
      'Herrje… I slam both doors shut and you crawl straight out through the skylight quoting depth psychology. Come on, let’s get those noodles before midnight.',
    helpfulTip:
      'Balancing all five Occult Aspects—Will, Fluid, Fascination, Matter, and Silence—opens every door across Toronno faster than maxing just one.'
  },

  // =========================================================================
  // 11. BAIZHANG HUAIHAI (3)
  // =========================================================================
  {
    id: 'zen_b31_baizhang_day_without_work',
    master: 'Baizhang Huaihai (Hyakujo)',
    zenQuote: 'A day without work is a day without food.',
    coalbucketScold:
      'Old Baizhang stayed out weeding the garden at eighty years old until the monks hid his hoe—and then he refused to touch his rice bowl! Honest labour with your own two hands beats floating around in a velvet robe begging for cosmic handouts, Dillon!',
    dillonMisread:
      'Whoa—that’s the Three of Disks (Mars in Capricorn, Lord of Works) and Eight of Disks (Sun in Virgo, Lord of Prudence)! Grounding high Kether insight into tactile Assiah craft—though twelve hours sewing necromancer hoods for three raw drumsticks definitely pushes Baizhang’s labour union!',
    coalbucketSigh:
      'Na gut, Foreman Malachi IS a shark, I grant you that—Baizhang worked his own cabbage patch, not a Spadina sweatshop. Still, earn your dumplings honestly.',
    helpfulTip:
      'Check back at the Spadina Sweatshop now and then—Foreman Malachi’s grumpy remarks and the garment loft itself tie straight into your earliest Disks and Saturn quests.'
  },
  {
    id: 'zen_b32_baizhang_wild_fox',
    master: 'Baizhang Huaihai (Hyakujo)',
    zenQuote: 'He does not ignore cause and effect.',
    coalbucketScold:
      'Five hundred lifetimes as a wild fox for telling a smug lie that enlightened wizards float above consequences! Walk into a red puddle without rubber soles, your socks get wet—skip dinner for three days, your knees wobble. Simple cause, simple effect!',
    dillonMisread:
      'Pure Atu VIII Adjustment! Lamed, Libra, Ma’at’s exact mathematical equilibrium—even an Ipsissimus never "escapes" cosmic law; he aligns so cleanly with Karma and True Will that cause and effect dance in effortless harmony, unlike loud braggarts thinking a shiny Trump cancels gravity!',
    coalbucketSigh:
      'Mein Gott, you managed to sneak Ma’at, Libra, and a wild fox into one breath about wet socks. At least wear your thick wool pairs tonight.',
    helpfulTip:
      'When solving riddles for Justice Ma’at at Osgoode Hall, focus on exact equilibrium and precision rather than moralizing cliches.'
  },
  {
    id: 'zen_b33_baizhang_great_hero_peak',
    master: 'Baizhang Huaihai (Hyakujo)',
    zenQuote: 'Sitting alone on Great Hero Peak.',
    coalbucketScold:
      'Someone asks for the single most wondrous miracle under heaven, and Baizhang just names the cold hill he is sitting on! Standing right here under a buzzing Spadina streetlamp smelling wet brick—nothing fancier is coming down from Mars!',
    dillonMisread:
      'Wait—sitting solitary on the summit is the exact glyph of Atu IX The Hermit (Yod, Virgo) AND Zarathustra’s mountain solitude transposed straight onto Davenport Ridge beside Casa Loma! The wonder isn’t far away—it’s the vertical axis right beneath our feet!',
    coalbucketSigh:
      'Herrje… I point straight at your own streetlamp and you sprint all the way up Davenport Hill to fetch Friedrich Knee-Ache. Sit still for thirty seconds!',
    helpfulTip:
      'Casa Loma Ridge sits high on Toronno’s northern escarpment—climb up when your Will Aspect is solid to challenge Archon Tzaddi.'
  },

  // =========================================================================
  // 12. SHITOU XIQIAN (3)
  // =========================================================================
  {
    id: 'zen_b34_shitou_light_darkness',
    master: 'Shitou Xiqian (Sekito)',
    zenQuote:
      'In the light there is darkness, but do not take it as darkness; in the dark there is light, but do not see it as light.',
    coalbucketScold:
      'Stop grumbling that midnight Toronno is "too gloomy" and stop fantasizing that daytime will magically fix every worry in your chest! Look at the warm gold lantern glowing inside the crimson rain right now—stop sorting night and day like laundry!',
    dillonMisread:
      'Oh, exquisite! The exact chiaroscuro of Atu XVIII The Moon (Qoph, Pisces)—Khephra carrying the hidden dawn-sun inside midnight’s belly—interlaced with Crowley’s Black and White Pillars of the Tree uniting light and shadow without dualistic panic!',
    coalbucketSigh:
      'Donnerwetter, I tell you to stop sorting night and day like laundry and you immediately hang two Qabalistic pillars on the clothesline. Incredible.',
    helpfulTip:
      'Walk carefully along the Lower Don and darker alleys near Corktown—Vespera and the nocturnal shadows guard rich Lunar and Silence lore.'
  },
  {
    id: 'zen_b35_shitou_grasping_delusion',
    master: 'Shitou Xiqian (Sekito)',
    zenQuote:
      'Grasping at things is surely delusion; according with sameness is still not enlightenment.',
    coalbucketScold:
      'Clinging tight to your collectibles is silly, AND zoning out pretending "everything is just one giant mystical soup, bro" like Darron and Dellon on Yonge Street is equally silly! Red brick is red brick; cold tea is cold tea!',
    dillonMisread:
      'What a surgical critique of both Malkuth greed AND lazy monistic mush! True Thelemic Agape honours fierce difference ("Every man and every woman is a star") while still refusing clutching boulema—just as Oswald Wirth and Crowley both insist every Atu keeps its sharp individuality!',
    coalbucketSigh:
      'Ach, you just threw Oswald Wirth into a tea-cup to agree that Darron is an idiot. Fine—at least we both agree about Darron.',
    helpfulTip:
      'Every Tarot card—Major and Minor alike—has a unique correspondence and quest location; use your Tarot Journal filters to track missing suits.'
  },
  {
    id: 'zen_b36_shitou_grass_hermitage',
    master: 'Shitou Xiqian (Sekito)',
    zenQuote:
      'Just let go of hundreds of years and relax completely. Open your hands and walk, innocent.',
    coalbucketScold:
      'Look at your knuckles wrapped around that soggy canvas tote bag like you are smuggling crown jewels past Osgoode Hall! Uncurl your fingers, drop your shoulders out of your ears, and walk down College Street like an unbothered human being!',
    dillonMisread:
      'Wait—"open your hands and walk, innocent" is literally word-for-word Atu 0 The Fool’s Aleph freedom ("PURE FOLLY IS THE KEY TO INITIATION")! Dropping centuries of accumulated Osirian guilt to step cleanly into bright spring air!',
    coalbucketSigh:
      'Himmel, just uncurl your fingers first and celebrate the Aeon of Horus second—your tote strap is cutting off circulation to your thumb.',
    helpfulTip:
      'If you ever get turned around downtown, open your map and use Spadina, Yonge, Queen, and Bloor as your four main compass arteries.'
  },

  // =========================================================================
  // 13. DONGSHAN LIANGJIE (3)
  // =========================================================================
  {
    id: 'zen_b37_dongshan_cold_heat',
    master: 'Dongshan Liangjie (Tozan)',
    zenQuote:
      'When it is cold, let the cold kill you; when it is hot, let the heat kill you.',
    coalbucketScold:
      'Stop whining about freezing lake wind blowing up Bay Street while wishing you were in a heated Vienna salon! Shiver cleanly! Feel your teeth chatter! Freeze completely when it’s freezing and sweat cleanly when it’s boiling!',
    dillonMisread:
      'Radical Nietzschean amor fati! Refusing every cowardly evasion of sensation so cold and heat become pure initiatory fire—like Atu XI Lust embracing every nerve-impulse without flinching, burning away anxious boulema in direct contact!',
    coalbucketSigh:
      'Mein Gott, you turned "shiver cleanly" into a Viennese manifesto. Still, zip up your wool coat anyway—Dongshan didn’t ask you to get pneumonia.',
    helpfulTip:
      'Cold wind off Harbourfront signals you are near the southern edge of Toronno—look out for Mesmer-Eyes’s Miracle Chapel and The Citadel along the waterfront.'
  },
  {
    id: 'zen_b38_dongshan_stream_reflection',
    master: 'Dongshan Liangjie (Tozan)',
    zenQuote:
      'I now see him everywhere; he is no other than myself, yet I am not him.',
    coalbucketScold:
      'Dongshan waded across a cold creek, glanced down at his own face wobbling in the water, and finally stopped hunting for a magical twin! Stop staring into Queen West shop windows hunting for a wiser version of Dillon—you’re already wearing his boots!',
    dillonMisread:
      'Whoa—looking into clear water and seeing the beloved Other who is oneself yet not one’s small ego?! That’s Liber Samekh’s Knowledge and Conversation of the Holy Guardian Angel AND Keeper Heh’s Star-Cistern reflecting Nuit’s infinite sky back at Hadit!',
    coalbucketSigh:
      'Herrje… a monk looks in a creek and you immediately book a conference with your Holy Guardian Angel. Check your reflection anyway—you’ve got chalk dust on your nose.',
    helpfulTip:
      'Visit St. Lawrence Star-Cistern when working on Water, Silence, or Aquarian star-lore—Keeper Heh’s dark basin mirrors hidden truths.'
  },
  {
    id: 'zen_b39_dongshan_jewel_mirror',
    master: 'Dongshan Liangjie (Tozan)',
    zenQuote:
      'Do not seek it from others, or you will be estranged from yourself.',
    coalbucketScold:
      'Stop chasing after every horned quack, dragon, organist, and pompous Casa Loma wizard hoping one of them hands you a signed permission slip to live your life, Dillon! Even a grumpy old German on Disbar cannot walk your boots for you!',
    dillonMisread:
      'Core Thelemic autonomy! Liber AL I:40—"Do what thou wilt"—means nobody else’s system, not even Crowley’s footnotes or Foreman Malachi’s clock, can dictate your star’s own orbit! Though I’ll still keep chatting with you on Disbar, Coalbucket—estrangement sounds terribly lonely.',
    coalbucketSigh:
      'Ach, of course you’ll keep chatting with me—who else would tell you when you’re talking nonsense at 3 a.m.? Just remember your own two feet belong to you.',
    helpfulTip:
      'Your own choices in ritual riddles determine success—listen to every NPC’s perspective, then trust your own sharp reading of the cards.'
  },

  // =========================================================================
  // 14. WUMEN HUIKAI (3)
  // =========================================================================
  {
    id: 'zen_b40_wumen_iron_ball',
    master: 'Wumen Huikai (Mumon)',
    zenQuote:
      'It is like swallowing a red-hot iron ball that you cannot spit out.',
    coalbucketScold:
      'Not a cozy scented candle! Not a neat little diagram drawn in green ink over tea! When a real question grabs you by the collar in the middle of Spadina Avenue, you can’t footnote it away and you can’t vomit it out either!',
    dillonMisread:
      'Oh! The fiery solar core of Hadit burning inside Tiphareth—and the alchemical calcination of Atu XX The Aeon (Shin), melting every polite Osirian defence until pure glowing Truth remains! Honestly, remembering Ewk’s name without Ewk’s face sometimes feels a lot like a warm iron coal inside my chest.',
    coalbucketSigh:
      'Ach… now you caught me off guard, Dillon. Keep walking gently with that warm coal—don’t rush to spit it out and don’t poke it with a stick either.',
    helpfulTip:
      'Collectibles found in the Distillery Ward and Liberty Foundry often carry strong Fire and Matter Aspects—ideal for intense rituals.'
  },
  {
    id: 'zen_b41_wumen_compass_rule',
    master: 'Wumen Huikai (Mumon)',
    zenQuote: 'To follow the compass and keep to the rule is to tie oneself without a rope.',
    coalbucketScold:
      'Look at your own neatly colour-coded Qabalah chart, Dillon—you drew thirty-two little lines on paper and immediately hog-tied your own elbows with them! Drop the compass before you trip over your own geometry on Dundas Street!',
    dillonMisread:
      'Liber AL I:41—"The word of Sin is Restriction"! Turning living Hermetic correspondences into dead dogmatic rules recreates the exact Old-Aeon straitjacket that Crowley’s Liber AL I:57 Tzaddi-Heh twist blew apart!',
    coalbucketSigh:
      'Donnerwetter, you just quoted a rulebook to celebrate throwing away the rulebook. Only you, Dillon. Only you.',
    helpfulTip:
      'Do not be afraid to break off from the main avenue—wandering alleys and parks between districts often yields surprise items and fresh NPC encounters.'
  },
  {
    id: 'zen_b42_wumen_eyebrows_entangled',
    master: 'Wumen Huikai (Mumon)',
    zenQuote:
      'Walking hand in hand with all the patriarchs, eyebrows entangled, seeing with the same eyes and hearing with the same ears.',
    coalbucketScold:
      'Not bowing from ten feet back like a shy tourist staring at stained glass! Right up close, shoulder to shoulder in the sleet—same cold wind stinging your eyes, same streetcar bell rattling your eardrums!',
    dillonMisread:
      'Total sympathetic rapport! Like Mesmer-Eyes’s Universal Fluid dissolving the sterile gap between observer and observed—or Yuri Lotman’s semiosphere clicking into instant resonant dialogue across centuries! Wait… entangled eyebrows with Foreman Malachi sounds horrifying, though.',
    coalbucketSigh:
      'Himmel, spare me the image of Foreman Malachi’s eyebrows entangled with anyone! Keep a safe three-foot margin from your boss at all times.',
    helpfulTip:
      'Check out St. Lawrence Old Editions and Harbourfront bookstores when hunting rare essays that sharpen both Fascination and Will.'
  },

  // =========================================================================
  // 15. FOYAN QINGYUAN (3)
  // =========================================================================
  {
    id: 'zen_b43_foyan_riding_ox',
    master: 'Foyan Qingyuan',
    zenQuote: 'The only disease is looking for an ox while riding on the ox.',
    coalbucketScold:
      'Here you are slogging across all of Toronno hunting for "your True Will," "your real life," and "authentic presence"—while already breathing, walking, joking, and caring about everyone you pass! Look straight down between your own knees, Dummkopf!',
    dillonMisread:
      'Ha! Literally Atu V The Hierophant (Taurus, the Bull) and Aleph (literally "Ox" in ancient Hebrew!)—searching frantic leagues across Malkuth for the very Aleph-Ox carrying you right this instant! That’s peak cosmic comedy!',
    coalbucketSigh:
      'Mein Gott, you actually cross-referenced Hebrew cattle etymology with a Song-dynasty master. Please pat the ox on the neck and stop interrogating it.',
    helpfulTip:
      'Remember Aleph means Ox (Atu 0 The Fool) and Vau ties to Taurus (Atu V The Hierophant)—knowing exact Hebrew letter meanings makes riddles a breeze.'
  },
  {
    id: 'zen_b44_foyan_turn_light',
    master: 'Foyan Qingyuan',
    zenQuote: 'Turn the light around and shine it back.',
    coalbucketScold:
      'All night long you shine your flashlight onto wizards, dragons, bookstores, billboards, and crimson puddles—never once noticing the warm lamp-holder standing right behind your own ribs! Flip the beam around for two seconds!',
    dillonMisread:
      'Aha! Shifting from outward solar projection in Atu XIX The Sun back into the secret inward lantern of Atu IX The Hermit—and echoing Abbé Faria’s proof that hypnotic lucidity originates inside the percipient’s own awareness rather than an external wand!',
    coalbucketSigh:
      'Herrje… I tell you to flip your flashlight around and you summon a Goan-Portuguese hypnotist from 1814. Don’t blind yourself with the beam, Professor.',
    helpfulTip:
      'Visit Dr. Sigmund Jung-Quack’s Kensington Wax-Foundry for beeswax candles, occult tools, and hilarious psychological side-commentary.'
  },
  {
    id: 'zen_b45_foyan_cold_hot',
    master: 'Foyan Qingyuan',
    zenQuote:
      'When you are cold, you feel cold; when you are hot, you feel hot. What more do you need to seek?',
    coalbucketScold:
      'Cold wet ankles on Front Street—check! Warm ginger steam inside Allan Gardens—check! Done! You do not need a single Egyptian hieroglyph, brass sextant, or gilded "Trump" billboard to confirm whether your toes are chilly!',
    dillonMisread:
      'Direct unmediated empirical sensation before secondary semiotic encoding—Barthes’s zero-degree perception prior to myth! Wait… yet noticing how cold my ankles are on Front Street STILL makes me want to buy dry wool socks at Harbourfront.',
    coalbucketSigh:
      'Na gut, buying dry wool socks IS direct unmediated wisdom! Go get a thick pair right now and stop quoting Roland Barthes at your ankles.',
    helpfulTip:
      'Harbourfront’s Miracle Chapel and local vendors offer practical gear and Aspect-boosting curios—never ignore humble supplies.'
  },

  // =========================================================================
  // 16. LAYMAN PANG (2)
  // =========================================================================
  {
    id: 'zen_b46_pang_sesame_tree',
    master: 'Layman Pang (Pang Yun)',
    zenQuote:
      'Difficult, difficult, like trying to scatter ten measures of sesame seed all over a tree.',
    coalbucketScold:
      'And then his wife laughed "Easy, easy, just like touching my pillow in bed!" and his teenage daughter beat both of them! Stop making ordinary living look like climbing Casa Loma in roller skates, Dillon!',
    dillonMisread:
      'Oh, I adore Layman Pang’s family! Three dialectical perspectives—difficult effort (Geburah), effortless ease (Chesed), and transparent Wu-Wei right on every blade of grass (Tiphareth)! Honestly, that’s the exact warm banter I wish filled my Spadina loft instead of sewing machines.',
    coalbucketSigh:
      'Ach, his daughter Lingzhao would have run circles around all six Toronno Thelema bros AND Foreman Malachi before breakfast. Keep your heart light, lad.',
    helpfulTip:
      'Explore both east and west wings of Toronno—balanced wandering reveals how every district echoes another across the city grid.'
  },
  {
    id: 'zen_b47_pang_empty_exists',
    master: 'Layman Pang (Pang Yun)',
    zenQuote:
      'Just ask that you empty what exists, and never make real what does not exist.',
    coalbucketScold:
      'Quit fabricating imaginary nightmares about Foreman Malachi firing you next winter, and quit hoarding stale grudges about yesterday’s rain! Feel the solid pavement under your boot right now—empty the clutter and stop inventing ghosts!',
    dillonMisread:
      'Pure apophatic hygiene! Emptying clinging Assiah attachments into Ain Soph while refusing Choronzon’s hallucinated phantoms in Da’ath! Literally the exact double movement of Crowley’s Banishing Ritual of the Pentagram!',
    coalbucketSigh:
      'Mein Gott, you just turned Layman Pang’s dying whisper into a ceremonial banishing ritual. At least banish your imaginary anxieties before bed tonight.',
    helpfulTip:
      'Read item descriptions carefully when shopping—philosophical, Egyptian, and magnetic relics often stack complementary Aspects.'
  },

  // =========================================================================
  // 17. SENGCAN (2)
  // =========================================================================
  {
    id: 'zen_b48_sengcan_more_talk',
    master: 'Sengcan (Third Patriarch)',
    zenQuote:
      'The more you talk and think about it, the further astray you wander from the truth.',
    coalbucketScold:
      'Every single NPC from Casa Loma to Harbourfront interrupts you mid-sentence, Dillon, and STILL you haven’t taken the hint from a sixth-century patriarch! Close your lips for ten paces and listen to your own footsteps squelch!',
    dillonMisread:
      'Haha, guilty as charged! That’s literally why every card climbs past Hod’s chatty intellect toward Kether’s Harpocratic Silence—though I swear I only talk so fast because connecting Crowley, Lotman, and Mesmer-Eyes makes the cold red rain feel less lonely!',
    coalbucketSigh:
      'Ach… Dummkopf, now I feel slightly guilty for scolding your motor-mouth. Fine—talk all you want when the rain gets lonely, just breathe between paragraphs.',
    helpfulTip:
      'Notice how every NPC interrupts Dillon’s lectures—often their impatient comeback hands you the exact emotional or esoteric clue you needed.'
  },
  {
    id: 'zen_b49_sengcan_return_root',
    master: 'Sengcan (Third Patriarch)',
    zenQuote:
      'To return to the root is to find the meaning, but to pursue appearances is to miss the source.',
    coalbucketScold:
      'Quit chasing flashy gilded signs, pointy wizard hats, and thirty-eight-dollar artisanal radishes hoping they’ll hand you magic! Go straight back to the plain, quiet root—warm broth, clean socks, honest breath, real kindness!',
    dillonMisread:
      'Returning to the Ace—the Root of the Powers of each elemental suit—instead of getting lost in glittering court appearances or loud gilded real-estate "Trumps"! Yes! The Four Aces sit straight in Kether’s pure root before Assiah ever dresses them up!',
    coalbucketSigh:
      'Donnerwetter, I ask for plain honest broth and you serve me four Kether Aces in a soup bowl. Still, skip the thirty-eight-dollar radishes next time.',
    helpfulTip:
      'The Four Aces of Wands, Cups, Swords, and Disks anchor immense elemental power—collect them to accelerate your rise up the Tree.'
  },

  // =========================================================================
  // 18. DESHAN XUANJIAN (2)
  // =========================================================================
  {
    id: 'zen_b50_deshan_thirty_blows',
    master: 'Deshan Xuanjian (Tokusan)',
    zenQuote:
      'If you can say a word, thirty blows! If you cannot say a word, thirty blows!',
    coalbucketScold:
      'Ha! Now THAT is my kind of teacher! Clever answer? Whack! Shy mystical silence pretending to be deep? Whack! Drop both costumes and stop auditioning for an A-plus in Toronno’s alleys!',
    dillonMisread:
      'Whoa—crushing both thesis and antithesis with Geburah’s severity! Neither clever Beth-speech (Atu I) nor affected pseudo-Silence escapes Deshan’s oak rod—forcing an immediate leap past dualistic binaries straight into Atu XVI’s electric clarity!',
    coalbucketSigh:
      'Herrje… if Deshan were standing on Queen Street right now, your coat would be collecting sixty blows before you finished saying "Geburah." Keep moving!',
    helpfulTip:
      'When facing tough Will or Fire challenges in the Financial District or Distillery, stock up on high-Will relics and bold mindset.'
  },
  {
    id: 'zen_b51_deshan_hair_sky',
    master: 'Deshan Xuanjian (Tokusan)',
    zenQuote:
      'Exhausting all subtle doctrines is like placing a single hair in the vast sky; exhausting all pivots of the world is like throwing a single drop of water into a huge ravine.',
    coalbucketScold:
      'Deshan hauled a whole trunk of Diamond Sutra commentaries across China, got schooled by an old woman selling rice cakes on the roadside, and burned every last page in the courtyard! Keep that in mind before you buy a ninth shelf of German occultism!',
    dillonMisread:
      'Wait—an old roadside cake-vendor outwitting the scholar of subtle doctrines?! That’s Atu XXI Malkuth humbling proud Chokmah-Hod erudition—and reminds me of Crowley burning away pretentious astral vanity before the infinite sky of Nuit! Though please don’t actually burn my books; I need stock for my shop.',
    coalbucketSigh:
      'Relax, Herr Bookseller, I won’t light a match to your paperbacks—just remember a warm rice cake beats a dry commentary every winter night.',
    helpfulTip:
      'Browse all eight Toronno bookstores for permanent Aspect boosts—each store carries a unique theme from semiotics to Egyptology.'
  },

  // =========================================================================
  // 19. GUISHAN LINGYOU (2)
  // =========================================================================
  {
    id: 'zen_b52_guishan_water_buffalo',
    master: 'Guishan Lingyou (Isan)',
    zenQuote:
      'After I die, I will be born as a water buffalo at the foot of the mountain.',
    coalbucketScold:
      'No starry astral paradise, no golden throne in Kether—old Guishan cheerfully volunteers to chew wet grass and pull a plow down in the mud! Beat THAT, you pointy-hatted Spadina wizards!',
    dillonMisread:
      'Sublime Bodhisattva descent back into Malkuth! Instead of hoarding lofty Supernal attainment behind Casa Loma battlements, Guishan returns willingly to Assiah’s humble earthy furrow—pure Taurus-Aleph service uniting Atu 0 and Atu XXI!',
    coalbucketSigh:
      'Mein Gott, you just gave a muddy water buffalo a Qabalistic promotion. Honestly, Guishan would just snort wet clover straight onto your notebook.',
    helpfulTip:
      'Check Queen’s Park and the central avenues frequently as your collection grows—the city’s physical landscape mirrors your inner progress.'
  },
  {
    id: 'zen_b53_guishan_eye_right',
    master: 'Guishan Lingyou (Isan)',
    zenQuote: 'I only care about your eye being right; I do not care about your conduct.',
    coalbucketScold:
      'Stop obsessing over whether you look like a "proper initiate" with neat cloak hems and polite footnotes, Dillon! Clear, honest eyesight right now beats a hundred stiff etiquette manuals—even if your hair sticks out sideways in the drizzle!',
    dillonMisread:
      'YES! Ayin—the Eye of Atu XV The Devil and Shiva’s Eye in Atu XVI The Tower! Once direct solar vision is clear, rigid Victorian moralizing drops away automatically—exact proof of Crowley’s "Do what thou wilt" liberating authentic clarity from petty etiquette!',
    coalbucketSigh:
      'Ach, just do NOT use "Guishan doesn’t care about conduct" as an excuse to join Darron and Duroon yelling 93 into Queen Street storm drains, please.',
    helpfulTip:
      'Watch out for the Toronno Thelema gathering around downtown intersections—their rowdy interruptions are pure comedy gold.'
  },

  // =========================================================================
  // 20. HANSHAN (COLD MOUNTAIN) (2)
  // =========================================================================
  {
    id: 'zen_b54_hanshan_autumn_moon',
    master: 'Hanshan (Cold Mountain)',
    zenQuote:
      'My mind is like the autumn moon, shining clean and clear in the green pool. Nothing can compare with it—how can I explain it to you?',
    coalbucketScold:
      'Notice the last six words, Professor: "how can I explain it to you?" He DOESN’T! He just sits by the cold water smiling while the wind rattles the pine needles! Give your poor vocal cords a five-minute holiday tonight!',
    dillonMisread:
      'Pure ineffable luminescence! The autumn moon in the green pool unites Atu II The Priestess (Gimel, Lunar reflection) with Sister Daleth’s Emerald Green—totally beyond Saussurean signifiers, like the quiet peace I felt for three seconds beside the Silent Busker in Queen’s Park!',
    coalbucketSigh:
      'Na gut… that quiet smile on your face just now actually looked a tiny bit like an autumn moon. Keep that, and leave Saussure in your coat pocket.',
    helpfulTip:
      'Visit Trinity Bellwoods and the ROM Crystal Vault whenever you need calm reflection—their cool nocturnal atmosphere rewards patient seekers.'
  },
  {
    id: 'zen_b55_hanshan_cold_mountain',
    master: 'Hanshan (Cold Mountain)',
    zenQuote:
      'Men ask the way to Cold Mountain; Cold Mountain has no road that goes through. Even in summer the ice does not melt, and the rising sun shines through the dense fog.',
    coalbucketScold:
      'No paved highway, no TTC shuttle bus, no glowing sign saying "ENLIGHTENMENT: NEXT RIGHT"! Just cold fog hanging over Toronno’s wet bricks and one stubborn pale sun pushing through when you stop demanding a tourist map!',
    dillonMisread:
      'Oh, chills! A pathless peak wrapped in mist where the rising sun breaks through—that’s the hidden thirty-second-plus-zero leap from Atu I The Magus in The Citadel straight into Atu 0 The Fool, burning this whole crimson fog clean into Toronno’s bright morning!',
    coalbucketSigh:
      'Himmel… alright, Dillon. For once I won’t even swat your metaphor away. Let the rising sun break through this silly red fog—and let’s grab hot coffee on the other side.',
    helpfulTip:
      'Once your Major Arcana climb from XXI The Universe through I The Magus in The Citadel, return to Queen’s Park and step toward Atu 0 to greet Toronno’s dawn.'
  }
];
