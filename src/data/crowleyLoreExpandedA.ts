import type { DillonNpcExchange } from './dillonDialogues';

export interface CrowleyCorrespondenceNote {
  id: string;
  liberRef: string;
  topic: string;
  crowleyTeaching: string;
  dillonConnection: string;
  sephirahOrPath: string;
}

export const EXTRA_NPC_DIALOGUES_A: Record<string, DillonNpcExchange[]> = {
  npc_foreman: [
    {
      id: 'foreman_cl_1',
      topicTag: 'Liber AL I:44 & Sweatshop Boulema',
      dillonSpeech:
        'Foreman, think about the Greek distinction between boulema—a rigid, calculating decree—and Thelema, the spontaneous, unforced True Will that Crowley describes in Liber AL I:44 as "pure will, unassuaged of purpose, delivered from the lust of result," which means if I sew these velvet sleeves without obsessing over your quota clock—',
      npcInterrupt:
        'Unassuaged of purpose?! The ONLY boulema on this floor is forty-two hemmed storm-cloaks by midnight, Dillon! Save the Greek lexicon for when your thimble stops smoking!',
      dillonQuietNote:
        'He actually pronounced "boulema" correctly while yelling at me. Somewhere in Spadina, Aristotle is weeping softly into a bolt of crushed velvet.'
    },
    {
      id: 'foreman_cl_2',
      topicTag: 'Oswald Wirth’s In Silentio at Station Four',
      dillonSpeech:
        'You know, Oswald Wirth argued in his essays on In Silentio that real initiation happens in mute contemplation rather than noisy doctrine, which links straight back to Crowley’s Hoor-paar-kraat—the Lord of Silence—so technically if I just sit quietly at sewing machine four and commune with the thread—',
      npcInterrupt:
        'Commune with the foot-pedal, boy! Silence on company time is called loafing, and I will not have Swiss Tarot scholars undermining my Spadina throughput!',
      dillonQuietNote:
        'To be fair, Wirth never had to negotiate overtime with a man wearing brass reading spectacles at 2:00 a.m. in a crimson flood.'
    },
    {
      id: 'foreman_cl_3',
      topicTag: 'Path 15 Tzaddi & the Emperor’s Velvet',
      dillonSpeech:
        'Look at how Liber AL I:57 flips the whole Tree of Life—"Tzaddi is not the Star"—putting Tzaddi, the Fish-Hook of Aries, on Path 15 as Atu IV, The Emperor, which connects Chokmah to Tiphareth; it’s pure structural sovereignty, completely unlike those gilded real-estate braggarts who yell that nobody stitches a bigger Trump than—',
      npcInterrupt:
        'I don’t care who hooked the fish or which Aries sits on the throne—if the velvet lapels on order nineteen curl upward like cheap brass lettering, your pay stays at three unfeathered drumsticks!',
      dillonQuietNote:
        'Path 15 really does smell like scorched wool tonight. Still, getting Tzaddi right feels like straightening a crooked painting in the universe.'
    },
    {
      id: 'foreman_cl_4',
      topicTag: 'Wu-Wei, Agape 93 & Zero Friction',
      dillonSpeech:
        'What keeps cheering me up during these twelve-hour shifts is noticing how Daoist wu-wei—effortless non-forcing—echoes Thelema and Agape both summing to 93 in Greek isopsephy: "Love is the law, love under will," meaning when the needle glides without resentment, work stops being—',
      npcInterrupt:
        'If your needle glides any more effortlessly, Dillon, the necromancers from Harbourfront will freeze to death in bare linings! Put some Saturnian friction into those seams!',
      dillonQuietNote:
        'Coalbucket would probably laugh at me for trying to turn a garment loft into a Daoist hermitage. Still, the seam really did lie flatter when I relaxed my shoulders.'
    },
    {
      id: 'foreman_cl_5',
      topicTag: 'Yuri Lotman’s Semiosphere & Spadina Periphery',
      dillonSpeech:
        'Foreman, Yuri Lotman described culture as a semiosphere where the rigid center stagnates while the weird, soggy periphery invents new languages—just like Malkuth at the bottom of the Tree holding the Princess of Disks, pregnant with Kether’s hidden seed, which makes our flooded Spadina loft—',
      npcInterrupt:
        'It makes our loft behind schedule, Dillon! Tell this Lotman fellow that if his semiosphere leaks ankle-deep red liquid onto my cutting mats, he can mop the stairwell himself!',
      dillonQuietNote:
        'Honestly, if Lotman ever saw Toronno’s waterfront turned crimson and run by wizards, he’d write a three-hundred-page monograph on the translation boundary of wet socks.'
    },
    {
      id: 'foreman_cl_6',
      topicTag: 'Liber Resh & Midnight Shift Adorations',
      dillonSpeech:
        'In Liber Resh vel Helios, Crowley instructs the aspirant to salute the Sun four times daily—Ra at dawn, Ahathoor at noon, Tum at sunset, and Khephra at midnight—and since we never actually see daylight on this floor, I’ve been quietly greeting Khephra every time the boiler clanks—',
      npcInterrupt:
        'The boiler clanks because the relief valve is ancient, not because an Egyptian scarab is pushing the sun through our basement! Keep your eyes on the chalk pattern, not the pipes!',
      dillonQuietNote:
        'Funny—every time the boiler rattles at midnight, I swear the dust motes under the fluorescent tube look like little golden beetles.'
    },
    {
      id: 'foreman_cl_7',
      topicTag: 'Neumann’s Uroboros & the Unending Shift',
      dillonSpeech:
        'Erich Neumann mapped human consciousness emerging from the Uroboros—the tail-biting serpent of undifferentiated wholeness, the exact ring encircling the dancer in Atu XXI, The Universe—so my whole life sewing black robes in a loop until I wake up and claim the cards is literally—',
      npcInterrupt:
        'Literally twelve minutes past your tea break! The only serpent biting its tail in this building is your attendance sheet, young man!',
      dillonQuietNote:
        'At least he called me "young man." Even when Malachi barks, there’s a weird, dusty paternal concern hidden under five layers of Saturnian scowl.'
    },
    {
      id: 'foreman_cl_8',
      topicTag: 'Non-Obstruction Between Phenomena & Bobbins',
      dillonSpeech:
        'Huayan Buddhism calls it shishi wu’ai—the non-obstruction between phenomena, where every jewel in Indra’s Net reflects every other jewel without colliding—which matches Liber AL I:3, "Every man and every woman is a star," so if two tailors share one spool of silver thread in harmony—',
      npcInterrupt:
        'Two tailors sharing one spool is called poor inventory control, Dillon! Grab your own bobbin from drawer six and leave Indra’s Net out of my supply ledger!',
      dillonQuietNote:
        'I remember Ewk once explaining Indra’s Net to me over a chipped teacup while snow melted on Queen Street. Funny how that memory still warms my fingertips.'
    },
    {
      id: 'foreman_cl_9',
      topicTag: 'Liber E Asana & Sweatshop Posture',
      dillonSpeech:
        'Crowley’s Liber E vel Exercitiorum insists that before any mystical vision, you must master Asana—holding one steady posture without twitching—which is basically what twelve hours on a rickety Spadina stool trains, except Meister Eckhart didn’t have to dodge hot steam irons while—',
      npcInterrupt:
        'Sit straighter, then! A slouching tailor produces crooked wizard cowls, and Casa Loma sends back anything that fails to brood symmetrically!',
      dillonQuietNote:
        'Wait—he just inadvertently endorsed Liber E. Maybe Malachi really is a secret Adept of the Silver Star disguised as a ferocious garment foreman.'
    },
    {
      id: 'foreman_cl_10',
      topicTag: 'Ten of Wands Oppression & Bookstore Dreams',
      dillonSpeech:
        'You know, the Ten of Wands in the Thoth deck is Saturn in Sagittarius—"Oppression"—what happens when bright fiery Will gets crushed under bureaucratic deadweight instead of finding joy, and sometimes when I’m wiping red slush off my boots I think about opening a tiny dry mysticism bookshop where—',
      npcInterrupt:
        'If you want to trade Oppression for Wealth—that’s the Ten of Disks, boy, yes I read the notes you leave by the kettle!—finish the Bishop’s cloak first and go collect your bloody cards!',
      dillonQuietNote:
        'Wait a second… Malachi reads the Qabalah notes I leave next to the kettle? My heart just did a very un-Saturnian little flip.'
    },
    {
      id: 'foreman_tmf_1',
      topicTag: 'King Streetcar Chicken Velocity & Wider Rail Gauge',
      dillonSpeech:
        'Foreman, did you know Toronno streetcars run on a wider track gauge than GO trains so foreign rail barons could never invade Queen Street, and yet during rush hour the King car still moves at half the top running speed of an ordinary chicken, which means poultry literally beats Atu VII The Chariot...',
      npcInterrupt:
        'Half the speed of a chicken explains why you arrived nine minutes late on Tuesday, Dillon! If poultry outruns the 504, try sprinting beside the hens instead of daydreaming about steel gauges!',
      dillonQuietNote:
        'He could not even deny the math. A barnyard bird really does beat downtown transit across Spadina.'
    },
    {
      id: 'foreman_tmf_2',
      topicTag: 'Compact Disc Floor Space & the City That Never Naps',
      dillonSpeech:
        'Think about the sheer lunar comedy of Atu XVIII The Moon in downtown Toronno: we have thirty-five thousand hotel rooms, dry wits call us the city that never naps, and a crisp hundred dollars only buys a patch of condo floor the size of a compact disc case...',
      npcInterrupt:
        'One hundred dollars equals Hebrew Qoph, boy, and if you keep lecturing me about compact disc real estate instead of hemming those velvet cuffs, you will be sleeping inside a jewel case yourself!',
      dillonQuietNote:
        'Malachi just dropped Hebrew Qoph equals 100 without blinking. The man is definitely hiding a battered copy of Liber 777 inside his ledger drawer.'
    }
  ],

  npc_tahuti: [
    {
      id: 'tahuti_cl_1',
      topicTag: 'Beth, Logos & Lotman’s Semiosphere',
      dillonSpeech:
        'Brother Tahuti, watching you juggle Wand, Cup, Sword, and Disk up here in The Citadel makes me realize Atu I, The Magus—Beth, Mercury, linking Kether to Binah—is the exact engine of Yuri Lotman’s semiosphere: a luminous boundary where raw pre-verbal silence translates into signs—',
      npcInterrupt:
        'Cynocephalus! Drop that brass astrolabe immediately! Sorry, Dillon—whenever a mortal says "semiosphere" above five hundred feet, the baboon tries to translate the observation deck into bananas.',
      dillonQuietNote:
        'The baboon actually sketched a neat Venn diagram on the glass in condensation and drew a banana in the intersection. Honestly, not bad semiotics.'
    },
    {
      id: 'tahuti_cl_2',
      topicTag: 'Book of Lies Ch. 0 & Apophatic Speech',
      dillonSpeech:
        'Crowley opens The Book of Lies with Chapter Zero—"Nothing is. Nothing becomes. Nothing is not." and "The Word is broken up"—which harmonizes straight with Pseudo-Dionysius’s apophatic theology and the Egyptian silence of Amun, the Hidden One, proving that your Mercurial Word in Atu I only rings true when it remembers the silence—',
      npcInterrupt:
        'Shhh! Speak the word "Naught" once more and Cynocephalus will erase your name from the Harbourfront elevator registry! Never hand an Ape of Thoth an excuse to edit reality.',
      dillonQuietNote:
        'I’m pretty sure Cynocephalus already crossed out my middle name on a clipboard. Still, standing near Kether’s threshold makes the whole red city below look strangely gentle.'
    },
    {
      id: 'tahuti_cl_3',
      topicTag: 'Oswald Wirth’s In Silentio vs. The Ape of Thoth',
      dillonSpeech:
        'I love placing Oswald Wirth’s principle of In Silentio next to your sacred baboon: Wirth says truth is corrupted the instant it becomes noisy propaganda, while Crowley’s Atu I shows Cynocephalus mocking every solemn sermon—meaning comedy itself is an apophatic safeguard against—',
      npcInterrupt:
        'Ha! Tell that to the baboon—he just put on your spare thimble as a bishop’s mitre and is blessing the seagulls outside! Speech always mocks its own priest, tailor.',
      dillonQuietNote:
        'Watching a sacred Egyptian baboon bless Lake Aleister seagulls while wearing my Spadina sewing thimble might be the purest theological moment of my life.'
    },
    {
      id: 'tahuti_cl_4',
      topicTag: 'Liber O & Testing Astral Illusions',
      dillonSpeech:
        'What I adore about Crowley’s Liber O vel Manus et Sagittae is its cool scientific honesty—"It is immaterial whether these exist or not; by doing certain things certain results will follow"—which turns Mercurial illusion from a trap into a laboratory, uniting Hermes Trismegistus with—',
      npcInterrupt:
        'Careful! If you praise scientific skepticism too loudly up here, the golden stylus will start demanding peer-reviewed footnotes for every sunrise over the Don Valley!',
      dillonQuietNote:
        'Honestly, peer-reviewed sunrises sound like something a U of T committee would propose right before cancelling the funding.'
    },
    {
      id: 'tahuti_cl_5',
      topicTag: 'Trionfi, Tremendous Trumps & Mercurial Conmen',
      dillonSpeech:
        'It’s hilarious how the Renaissance Italians called the Major Arcana trionfi—"triumphs" or "Trumps"—and in the Thoth deck Mercury’s Atu I rules both divine eloquence and smooth-talking hucksters who slap their own name in giant gold letters onto a tower and boast about—',
      npcInterrupt:
        'NOT IN MY CITADEL! Cynocephalus, put down the faux-gold spray paint! Every time Dillon mentions gilded towers, the ape tries to rebrand the CN Tower’s sky-pod!',
      dillonQuietNote:
        'Okay, I definitely need to stop triggering the baboon’s real-estate instincts. He looked way too proud holding that spray can.'
    },
    {
      id: 'tahuti_cl_6',
      topicTag: 'Boulema vs. Thelema in the Magus’s Formula',
      dillonSpeech:
        'In The Book of Thoth you quote the formula of the Magus—"Create freely; absorb joyously; divide intently; consolidate completely"—which cleanly separates anxious ego-boulema from radiant Thelema, because Mercury doesn’t hoard his tricks out of fear; he lets every message fly—',
      npcInterrupt:
        'Speaking of flying messages, Cynocephalus just threw a folded paper airplane made from Liber 777 out the ventilation louvre! Catch it before it lands in Dr. Mesmer-Eyes’s oak baquet!',
      dillonQuietNote:
        'It banked gracefully over Harbourfront like an ibis. If Mesmer-Eyes catches Column VII of Liber 777, he’ll probably charge two extra drumsticks for a miracle.'
    },
    {
      id: 'tahuti_cl_7',
      topicTag: 'Non-Obstruction Between Phenomena & Maya',
      dillonSpeech:
        'Wait—if Atu I is Maya, the creative web of appearance, and Huayan Buddhism teaches shishi wu’ai—non-obstruction between phenomena—then illusion isn’t an enemy to smash; it’s just every star refracting every other star’s light without blocking the path, like stained glass—',
      npcInterrupt:
        'Bravo, tailor, truly lovely—now please step six inches left before Cynocephalus refracts a tray of inkwells directly onto your clean wool coat!',
      dillonQuietNote:
        'Dodged it by an inch. Even the Lord of Wisdom has to spend half his eternity babysitting his own shadow-ape.'
    },
    {
      id: 'tahuti_cl_8',
      topicTag: 'Wu, Agape 93 & the Winged Sandals',
      dillonSpeech:
        'Notice how Hellenic Hermes wears winged sandals while Egyptian Tehuti balances on the lotus and Crowley links Thelema to Agape—both 93—plus Daoist wu, the empty hub of the wheel: true speed isn’t frantic rushing, it’s weightless affection moving cleanly through—',
      npcInterrupt:
        'Weightless?! Have you ever tried carrying a forty-pound emerald tablet up an obsidian needle when the Harbourfront freight elevator gets stuck between Yesod and Hod?!',
      dillonQuietNote:
        'Fair point. Even Hermes would complain if the elevator stopped at Hod to recite municipal fire codes.'
    },
    {
      id: 'tahuti_cl_9',
      topicTag: 'Neumann’s Uroboros & the Crack of Speech',
      dillonSpeech:
        'Erich Neumann says ego-consciousness first separates from the maternal Uroboros through the light of differentiation—which maps straight onto Atu I, Beth, sitting right between Kether’s unity and Binah’s Great Sea—so speaking a single honest sentence is already a tiny heroic birth—',
      npcInterrupt:
        'And stopping a sentence on time is an even rarer heroism! Watch Cynocephalus—he is miming a giant pair of shears, and I suspect he learned that from your Spadina foreman.',
      dillonQuietNote:
        'Great, now the sacred baboon and Foreman Malachi are aligned against my run-on sentences. At least Ewk used to let me reach the period.'
    },
    {
      id: 'tahuti_cl_10',
      topicTag: 'Aethyr 10 ZAX, Choronzon & Fractured Words',
      dillonSpeech:
        'When Crowley and Victor Neuburg scried the Tenth Aethyr, ZAX, in the Algerian desert, Choronzon—333, the demon of dispersion—couldn’t hold a single coherent thought together, which is the exact dark parody of your Atu I: chatter severed from Will and Silence, endlessly—',
      npcInterrupt:
        'Hush! Never spell 333 aloud near a baboon with a loudspeaker, Dillon! The last time someone whispered "Choronzon" up here, the streetcar announcements spoke gibberish for three nights!',
      dillonQuietNote:
        'Wait—that explains the 504 King car announcing "Next stop: infinite dispersion of the ego" last Tuesday. Everything in Toronno really does connect.'
    },
    {
      id: 'tahuti_tmf_1',
      topicTag: 'CN Tower 32 Years & the 350-Metre Fool Walk',
      dillonSpeech:
        'Brother Tahuti, look straight out your Citadel window: the CN Tower stood as the tallest freestanding structure on earth for thirty-two exact years matching the 32 Paths of Wisdom, thrill-seekers pace its rim three hundred fifty metres in the air like Atu 0 The Fool, and if it ever toppled flat it would clip Roy Thomson Hall and the Lightbox...',
      npcInterrupt:
        'Ho! Thirty-two years of poured concrete Kether and one of the Seven Modern Wonders! Cynocephalus and I personally greased the bedrock bolts so it never squashes a symphony orchestra!',
      dillonQuietNote:
        'The baboon nodded solemnly and patted a heavy brass plumb-line. Somehow I trust them more than the municipal building inspectors.'
    },
    {
      id: 'tahuti_tmf_2',
      topicTag: 'Yonge 86 km Elohim & Hollywood Shape-Shifting',
      dillonSpeech:
        'Your trickster Path of Beth runs all over Toronno, Brother: generations claimed Yonge ran nineteen hundred kilometres by bolting on Highway 11 when its true eighty-six kilometre span equals Hebrew Elohim, locals pronounce Secretary at War Yonge as "Young," and a quarter of American-set films secretly shoot right on our blocks...',
      npcInterrupt:
        'Magnificent mercurial sleight of hand! Turning eighty-six kilometres of Elohim into Manhattan before lunch and disguising Mars inside the word "Young" is pure Atu I craft!',
      dillonQuietNote:
        'Brother Tahuti looks genuinely proud of our city’s film-permit trickery. Every yellow cab on Bay Street really might be a Hermetic stage prop.'
    }
  ],

  npc_mesmer: [
    {
      id: 'mesmer_cl_1',
      topicTag: 'Animal Magnetism, Yesod & Liber 777',
      dillonSpeech:
        'Dr. Mesmer-Eyes, look at Liber 777 on Sephirah 9, Yesod—Foundation, the Moon, the Astral Light—Crowley calls it the electromagnetic mechanism of the universe, which aligns almost word for word with your 1779 Mémoire describing a universally diffused subtle fluid binding stars and nerves—',
      npcInterrupt:
        'Aha! Finally a garment-worker with proper Parisian discernment! Now stop pacing like a caffeinated pendulum and grip the iron rod before your ankles freeze solid!',
      dillonQuietNote:
        'Whenever Dr. Mesmer-Eyes is pleased, his violet silk cuffs practically sparkle. And honestly, the iron rod really does hum like a warm cello string.'
    },
    {
      id: 'mesmer_cl_2',
      topicTag: 'Puysé-Gourd’s "Believe and Want" & Liber AL I:44',
      dillonSpeech:
        'Your student the Marquis de Puysé-Gourd boiled all of Animal Magnetism down to two words—"Believe and Want"—and when you compare that with Crowley’s "pure will, unassuaged of purpose" in Liber AL I:44, you see why anxious ego-boulema ruins hypnotic rapport while quiet certainty—',
      npcInterrupt:
        'Puysé-Gourd, Puysé-Gourd—always my earnest marquis under his elm tree! Splendid lad, yes, though if he had played the glass armonica in B-flat even once, the French Academy would have wept with envy!',
      dillonQuietNote:
        'I love how competitive eighteenth-century magnetizers still are. If I ever open my mysticism bookstore, I’m shelving Puysé-Gourd and Mesmer-Eyes on opposite ends so they don’t bicker.'
    },
    {
      id: 'mesmer_cl_3',
      topicTag: 'Liber Samekh & Magnetic Induction',
      dillonSpeech:
        'Have you ever read Crowley’s Liber Samekh—the Bornless Ritual for invoking the Holy Guardian Angel? He treats the barbarous names of evocation as acoustic vibrations tuning the subtle body, which works just like your glass armonica entraining the nervous fluid until the aspirant—',
      npcInterrupt:
        'Precisely! Resonance, my dear boy, pure sympathetic resonance! Which is why your loud talking is currently detuning my B-flat goblet—pass me an unfeathered drumstick and let me play!',
      dillonQuietNote:
        'He tapped the wet rim of the glass armonica and a clear silver tone floated out across the red waterfront. For five seconds I forgot I owe twelve hours to Spadina.'
    },
    {
      id: 'mesmer_cl_4',
      topicTag: 'Non-Obstruction Between Phenomena & the Baquet',
      dillonSpeech:
        'Your oak baquet links twenty patients by ropes and iron rods into one unbroken circuit—that’s practically a physical sculpture of Huayan Buddhism’s non-obstruction between phenomena, shishi wu’ai, AND Crowley’s Nuit-Hadit continuum where no center blocks another center’s light—',
      npcInterrupt:
        'Hold on—if twenty Toronno commuters grab my iron rods at once, half of them will complain about the harbour draft and the other half will try to charge their telephones off my baquet!',
      dillonQuietNote:
        'Honestly, if someone could charge a dying Disbar phone off an eighteenth-century magnetic tub, Coalbucket would never stop yelling at me about it.'
    },
    {
      id: 'mesmer_cl_5',
      topicTag: 'Oswald Wirth’s In Silentio & Somnambulic Calm',
      dillonSpeech:
        'Oswald Wirth wrote that real occult power ripens In Silentio—in hushed, magnetic stillness—and Baron du Pot-Kettle proved you don’t need shouting spells when a silent pass of the hand redirects the vital fluid, much like Crowley’s Sign of Harpocrates sealing every ritual in—',
      npcInterrupt:
        'Seal your own lips for thirty seconds, Dillon, and feel the lake breeze! Even a wonder-doctor needs a beat of silence to tell whether the tide is waxing or merely splashing!',
      dillonQuietNote:
        'He made the Sign of Harpocrates—finger to lips, violet sleeve gleaming—and somehow the crimson water lapping the harbour pilings sounded like a lullaby.'
    },
    {
      id: 'mesmer_cl_6',
      topicTag: 'Wu, Agape 93 & Magnetic Rapport',
      dillonSpeech:
        'What strikes me about true magnetic rapport is how it mirrors Daoist wu-wei and Thelemic Agape—93!—because if the magnetizer tries to bully the subject’s nerves with clenched force, the current jams, whereas relaxed, affectionate attention lets the universal fluid—',
      npcInterrupt:
        'Exactly why I refuse to treat Bay Street financiers! They clench their jaws so hard trying to "win" the cure that they bend my perfectly good iron rods!',
      dillonQuietNote:
        'Mental note: never try to magnetize a Bay Street financier. Also, relax my own jaw—I’ve been clenching it since Queen Street.'
    },
    {
      id: 'mesmer_cl_7',
      topicTag: 'Egyptian Ka, Atu XVII The Star & Path 28 Heh',
      dillonSpeech:
        'Look at Atu XVII, The Star—Path 28, Heh, Aquarius, linking Netzach to Yesod after Crowley’s AL I:57 correction—Nuit pours out two spiral streams of cosmic fluid from golden and silver cups, which is basically the ancient Egyptian Ka-fluid AND your universal magnetism made visible—',
      npcInterrupt:
        'Ah, Nuit’s twin cups—magnificent hydrology! Though if you spill one more drop of red Spadina brine onto my chapel parquet, I shall bill you three chicken wings for dry-cleaning!',
      dillonQuietNote:
        'He really does care about this parquet floor. Still, picturing the Harbourfront Chapel as a tiny earthly echo of Path 28 makes the drizzle feel almost sacred.'
    },
    {
      id: 'mesmer_cl_8',
      topicTag: 'Neumann’s Uroboros & the Magnetic Sleep',
      dillonSpeech:
        'When your patients slip into calm lucid somnambulism, Erich Neumann would say they’re dipping safely back into the nourishing waters of the Uroboros without drowning their waking ego—just like Crowley’s Atu XII, The Hanged Man, turned from Old-Aeon martyrdom into supple—',
      npcInterrupt:
        'Nobody is hanging upside down in my Miracle Chapel, Dillon! My licence from Vienna—well, my spiritual licence—strictly prefers upright stools and dignified lavender curtains!',
      dillonQuietNote:
        'Dignified lavender curtains and unfeathered poultry barter. Honestly, Vienna lost out when they chased Dr. Mesmer-Eyes all the way to Toronno.'
    },
    {
      id: 'mesmer_cl_9',
      topicTag: 'Lotman’s Semiosphere & the Quack-Genius Boundary',
      dillonSpeech:
        'Yuri Lotman showed that breakthroughs always happen on the noisy border of a semiosphere, where orthodox academies call a pioneer a "charlatan"—just like Paris mocked you and London mocked Crowley’s Scientific Illuminism—and yet a century later every clinic quietly borrows—',
      npcInterrupt:
        'Ha! Benjamin Franklin’s Royal Commission couldn’t see the fluid with their spectacles, so they declared it "mere imagination"! Imagine calling the imagination "mere," Dillon! Have a Platonic solid on the house—no, wait, still two thighs!',
      dillonQuietNote:
        'He almost gave me a free icosahedron! That’s basically a knighthood in the Miracle Chapel.'
    },
    {
      id: 'mesmer_cl_10',
      topicTag: 'Ewk, Sympathetic Memory & the Armonica',
      dillonSpeech:
        'Your seventeenth proposition says magnetic virtue can be accumulated, concentrated, and transported across distance—which sometimes makes me wonder if that’s why a smell of cedar tea or a single chord on your armonica suddenly makes me miss Ewk so sharply, even though I can barely—',
      npcInterrupt:
        'Ah… gently, young tailor. Do not tug at a distant sympathetic cord too hard; let the glass ring softly, and whatever belongs to your orbit will drift back when the night burns clean.',
      dillonQuietNote:
        'He didn’t even make a chicken joke that time. He just touched the rim of the glass armonica and let a warm, melancholic chord hold the room together.'
    },
    {
      id: 'mesmer_tmf_1',
      topicTag: 'Quarter of Canada Within 160 km & Vienna Livability',
      dillonSpeech:
        'Doctor, your Animal Magnetism must be working at continental scale here, because twenty-five percent of Canada’s entire population orbits within one hundred sixty kilometres of Toronno, and livability judges rank us fourth in the world right behind Brisbane, Sydney, and your old home of Vienna...',
      npcInterrupt:
        'Aha! Fourth place sits in Chesed, young tailor, and Vienna only edged ahead because my former parlour had superior mahogany baquets! Still, drawing a quarter of a nation around Lake Aleister is splendid magnetic pull!',
      dillonQuietNote:
        'He immediately began polishing his copper tub with renewed civic pride. Nobody mention Brisbane’s sunshine to him.'
    },
    {
      id: 'mesmer_tmf_2',
      topicTag: 'Ice Under Hardwood & Seventeen Percent Poutine Pressure',
      dillonSpeech:
        'Look at the elemental alchemy right up the block from your chapel: whenever the Raptors play basketball downtown, the frozen hockey rink stays hidden right underneath the wooden boards, while cheeky census notes blame late-night poutine for giving seventeen percent of residents high blood pressure...',
      npcInterrupt:
        'Briatic ice beneath dry Assiah floorboards is pure sympathetic harmony! As for hot cheese curds and mushroom gravy spiking seventeen percent of pulses, hand me a bowl first so I may inspect its fluid viscosity personally!',
      dillonQuietNote:
        'Dr. Mesmer-Eyes trying to classify midnight vegetarian poutine as a scientific magnetic fluid is peak Harbourfront scholarship.'
    }
  ],

  npc_babalon: [
    {
      id: 'babalon_cl_1',
      topicTag: 'Path 19 Teth, Atu XI Lust & Dionysian Rapture',
      dillonSpeech:
        'Madame Babalon, placing Atu XI—Lust, Path 19, Teth the Serpent, Leo linking Chesed to Geburah—beside Hellenic Dionysus and Knee-Ache’s Birth of Tragedy makes total structural sense: the seven-headed Beast isn’t a monster to muzzle, it’s ecstatic vitality reconciled with—',
      npcInterrupt:
        'Sweetheart, if you use the phrase "structural sense" one more time in a scarlet velvet salon, I am going to pour cold espresso over your collar! Taste the rapture first, outline it never.',
      dillonQuietNote:
        'She slid a tiny gold cup of hot espresso toward me anyway. Honestly, nobody makes my stiff academic shoulders drop faster than Madame Babalon.'
    },
    {
      id: 'babalon_cl_2',
      topicTag: 'Aethyr 12 LOE & the Cup of the Stolistes',
      dillonSpeech:
        'In the Twelfth Aethyr, LOE, of The Vision and the Voice, Crowley beholds Babalon riding the Beast with her golden cup—the Cup of the Stolistes—into which the Saints pour every last drop of their blood until nothing selfish remains, which strangely rhymes with Meister Eckhart’s total detachment—',
      npcInterrupt:
        'And with clearing out your coat pockets, darling! Empty the cup completely—old guilt, wet Spadina lint, half-eaten drumsticks—so Binah’s Great Sea has room to rush in.',
      dillonQuietNote:
        'I did have a crumpled dry-cleaning receipt and three pins in my pocket. Letting go of my Spadina lint actually feels oddly liberating.'
    },
    {
      id: 'babalon_cl_3',
      topicTag: 'Wu, Agape 93 & Liber AL I:29',
      dillonSpeech:
        'Liber AL I:29 says "For I am divided for love’s sake, for the chance of union," and because Thelema and Agape both equal 93—and Daoist wu opens the empty space where meeting becomes possible—love in Thelema isn’t possessive clinging, it’s fierce, generous openness—',
      npcInterrupt:
        'Now THAT sounds like a man who has finally stepped out of the rain! Still, close your notebook, Dillon, before your fountain pen leaks onto my crimson chaise.',
      dillonQuietNote:
        'She actually nodded approvingly at that one. My notebook stays safely zipped, though my heart is scribbling furiously in the margins.'
    },
    {
      id: 'babalon_cl_4',
      topicTag: 'Du Potet’s Magic Mirror & Apophatic Darkness',
      dillonSpeech:
        'Staring into Baron du Pot-Kettle’s sifted charcoal circle behind your divan feels like entering The Cloud of Unknowing or St. John of the Cross’s Dark Night—except instead of shrinking from the senses, Babalon lets the magnetic fluid project your deepest unspoken Will right out of—',
      npcInterrupt:
        'Don’t tell the mirror what it’s supposed to show, love! A charcoal circle is terribly vain; if you lecture it about Spanish mystics, it’ll just reflect your foreman waving a ruler.',
      dillonQuietNote:
        'I glanced down at the charcoal circle and—nope, definitely saw a brief phantom silhouette of brass spectacles. Back away from the mirror, Dillon.'
    },
    {
      id: 'babalon_cl_5',
      topicTag: 'Liber XLIV Mass of the Phoenix & No Grace, No Guilt',
      dillonSpeech:
        'The line in Crowley’s Liber XLIV, The Mass of the Phoenix—"There is no grace: there is no guilt: This is the Law: DO WHAT THOU WILT!"—strips away centuries of anxious moral bookkeeping and harmonizes directly with Knee-Ache’s innocence of becoming, turning even a damp night on Queen West into—',
      npcInterrupt:
        'Into a party, provided you stop standing near the coat rack like an apologetic tax collector! Take off that soggy wool scarf and sit down, Dillon.',
      dillonQuietNote:
        'Wait—did I keep my scarf on indoors for ten minutes? Maybe I really do carry twelve hours of sweatshop posture everywhere I go.'
    },
    {
      id: 'babalon_cl_6',
      topicTag: 'Oswald Wirth’s In Silentio & Velvet Poise',
      dillonSpeech:
        'People assume Atu XI is all roaring lions and trumpets, yet Oswald Wirth’s In Silentio reminds us that genuine magnetism doesn’t shout—look at how calm Babalon’s face is while riding seven roaring heads, mastering the Beast through effortless magnetic rapport rather than—',
      npcInterrupt:
        'A whisper moves a lion faster than a megaphone, darling—something the neon barkers on Yonge Street will never learn. Now hush and let the velvet do its work.',
      dillonQuietNote:
        'It really is quiet in here compared to Queen West’s crimson streetcars. Even the dust hanging in the red lamplight seems to purr.'
    },
    {
      id: 'babalon_cl_7',
      topicTag: 'Neumann’s Uroboros & the Terrible-Nurturing Mother',
      dillonSpeech:
        'Erich Neumann wrote about how the immature ego dreads the Great Mother as devouring darkness, whereas the initiated adult reconciles with Binah’s Great Sea—which explains why puritans panic at Babalon while Crowley calls her the Mother of Abominations who births—',
      npcInterrupt:
        'Who births every honest artist in Toronno who refuses to apologize for wanting joy! Really, Dillon, why are puritans always so exhausted? Because repressing a lion takes twice the calories of riding one.',
      dillonQuietNote:
        'I’m writing "repression burns twice the calories" on the flyleaf of my future bookstore’s manifesto.'
    },
    {
      id: 'babalon_cl_8',
      topicTag: 'Boulema vs. Thelema & Trumpish Swagger',
      dillonSpeech:
        'It’s wild how easily people confuse loud, needy ego-boulema—like some gilded braggart boasting about "the biggest, most luxurious Trumps in history"—with authentic Thelema, because Babalon’s Lust has zero insecurity to prove; she pours out her entire Grail without keeping a ledger—',
      npcInterrupt:
        'Ugh, do NOT mention tacky gold-plated braggarts in a salon draped in genuine burgundy damask! My lion just coughed up a hairball in protest.',
      dillonQuietNote:
        'Wait—does she actually have a lion behind the curtain, or is that just the Queen West radiator hissing? Better not check.'
    },
    {
      id: 'babalon_cl_9',
      topicTag: 'Non-Obstruction Between Phenomena & the Star-Goddess',
      dillonSpeech:
        'In Huayan Buddhism’s non-obstruction between phenomena, every individual spark shines brighter precisely because every other spark shines too—just like Nuit’s midnight sky and Babalon’s Cup gathering every star’s uniqueness without flattening anyone into grey uniformity—',
      npcInterrupt:
        'Grey uniformity is strictly a Spadina zoning violation, darling. Around here, every jewel sparkles on its own velvet cushion—including a shy tailor who secretly wants to sell rare books.',
      dillonQuietNote:
        'How does she always know about the bookstore? Either she’s reading the Astral Light or I’m way more transparent than I think.'
    },
    {
      id: 'babalon_cl_10',
      topicTag: 'Lotman’s Semiosphere, Ewk & Unfinished Love',
      dillonSpeech:
        'Yuri Lotman says the richest poetic texts live right on the emotional border of the semiosphere, half-remembered and untranslatable—and sitting in this warm velvet light suddenly reminds me of Ewk laughing in a dark-green cardigan, telling me not to hoard my heart for safer weather—',
      npcInterrupt:
        'Oh, honey… listen to your phantom friend in the green cardigan. Never save your tenderness for a drier century; pour it while the street is still glowing crimson.',
      dillonQuietNote:
        'For once, being interrupted felt like someone gently placing a warm coat over my shoulders.'
    },
    {
      id: 'babalon_tmf_1',
      topicTag: 'Hanlan Point Sky-Clad Sands & Babe Ruth’s Home Run',
      dillonSpeech:
        'Madame Babalon, across the harbour on the nearly car-free Toronno Islands, built from a nine-kilometre sand spit of eroded cliffs, Babe Ruth launched his very first pro home run straight into Lake Aleister right near a famous clothing-optional shoreline that practically enacts Liber AL I:51...',
      npcInterrupt:
        'Car-free willow lagoons, sky-clad bathers greeting the stars, and a left-handed comet splashing into my crimson lake! Darling, take the afternoon ferry next summer and leave that stiff Spadina collar behind.',
      dillonQuietNote:
        'She winked and poured herself a glass of sparkling hibiscus. Honestly, a sky-clad beach after twelve hours steaming velvet robes sounds deeply restorative.'
    },
    {
      id: 'babalon_tmf_2',
      topicTag: 'Caribana Ten Thousand Masks, Graffiti Alley & Polyglot Stars',
      dillonSpeech:
        'Look at the pure Atu XI Lust alive right outside your Velvet Salon: forty-six percent of Toronno was born abroad, over thirty percent speak tongues beyond English and French matching Lamed, Caribana fills the lakeshore with ten thousand plumed dancers, and Graffiti Alley sanctions living street murals...',
      npcInterrupt:
        'Ten thousand feathered stars dancing down the boulevard while forty-six percent of the globe swaps secrets in Rush Lane! That, sweet tailor, is why I opened my salon on Queen West instead of boring old London.',
      dillonQuietNote:
        'Even the velvet curtains swayed when she laughed. Forty-six percent worldborn starlight really is the heartbeat of this place.'
    }
  ],

  npc_zarathustra: [
    {
      id: 'zarathustra_cl_1',
      topicTag: 'Path 20 Yod, Atu IX Hermit & the Solar Seed',
      dillonSpeech:
        'Herr Zarathustra, Path 20—Yod, Virgo, linking Chesed to Tiphareth—is Crowley’s Atu IX, The Hermit, carrying a hidden solar lamp, the Orphic Egg, and Cerberus on a leash; it maps onto your mountain solitude so cleanly because Yod is the solitary seed that gives birth to a dancing star—',
      npcInterrupt:
        'Ha! Careful, tailor—if you explain my lantern too neatly, the University of Toronno philosophy department will turn me into an accredited Tuesday seminar with overhead slides!',
      dillonQuietNote:
        'Honestly, "Knee-Ache and the Thoth Hermit: Tuesdays at 4 p.m. in Damp Cloister 204" sounds like a course I would definitely have audited.'
    },
    {
      id: 'zarathustra_cl_2',
      topicTag: 'Liber AL II:9 & Nietzschean Joy',
      dillonSpeech:
        'Put Liber AL II:9—"Remember all ye that existence is pure joy; that all the sorrows are but as shadows"—side by side with your Amor Fati and your command that we consider every day lost on which we have not danced at least once, and Crowley and Knee-Ache practically share one pulse—',
      npcInterrupt:
        'Provided Crowley dances without tripping over his ceremonial robes! Come—lift your muddy Spadina boots off the flagstones and try at least one brisk polka step before theorizing!',
      dillonQuietNote:
        'I attempted half a polka step in damp leather boots and nearly collided with a sandstone gargoyle. Zarathustra applauded anyway.'
    },
    {
      id: 'zarathustra_cl_3',
      topicTag: 'Book of Lies Ch. 3 & the Interwoven Bliss of Opposites',
      dillonSpeech:
        'In Chapter 3 of The Book of Lies—"The Oyster"—Crowley writes: "The Many is as adorable to the One as the One is to the Many ... The All, thus interwoven of These, is Bliss," which echoes both Heraclitus’s bow and lyre and your Beyond Good and Evil shattering lazy binary slogans—',
      npcInterrupt:
        'Precisely! Now apply your tuning-fork hammer to every solemn idol between Bloor and College! If it hums like an empty tin kettle, laugh and walk past it.',
      dillonQuietNote:
        'Wait—my own stomach just hummed like an empty tin kettle. Definitely need to trade for a snack before philosophizing further.'
    },
    {
      id: 'zarathustra_cl_4',
      topicTag: 'Boulema vs. Thelema & the Three Metamorphoses',
      dillonSpeech:
        'Think of your Three Metamorphoses—Camel, Lion, Child—mapped straight onto Thelema: the Camel obeys external rules, the Lion roars "I will" as fierce boulema against old tyrants, and the Child is Horus in Atu XX, The Aeon—pure, playful Thelema creating without resentment—',
      npcInterrupt:
        'Yes! The Child is innocence and forgetting, a wheel rolling out of its own center! Which means stop dragging twelve hours of Spadina resentments into my cloister like a sulky camel!',
      dillonQuietNote:
        'Oof—caught red-handed being a sulky Spadina camel. Time to practice my Child-of-Horus wheel-rolling on Philosopher’s Walk.'
    },
    {
      id: 'zarathustra_cl_5',
      topicTag: 'Oswald Wirth’s In Silentio & Mountain Air',
      dillonSpeech:
        'Oswald Wirth called true Hermetic contemplation In Silentio, and in Atu IX the Hermit draws his hood across his mouth just like Harpocrates—which reminds me of your remark that great events come on dove’s feet, not with the clatter of market-square flies—',
      npcInterrupt:
        'Then imitate the dove’s feet for thirty seconds, Dillon! Even my eagle refuses to fly south of Bloor because the market-square crows—and certain chattering tailors—give him a migraine!',
      dillonQuietNote:
        'The eagle perched on the stone arch really did glare down at me and tuck its head under one wing. Message received.'
    },
    {
      id: 'zarathustra_cl_6',
      topicTag: 'Aethyr 13 ZIM, Nemo & the Unowned Garden',
      dillonSpeech:
        'In the Thirteenth Aethyr, ZIM, of The Vision and the Voice, Crowley meets Nemo—the Magister Templi, "No-Man"—tending a garden of brilliant flowers in total anonymity, which feels like the exact mystical twin of your free spirit creating value without begging for applause—',
      npcInterrupt:
        'Nemo! "No-Man"—just like Odysseus tricking the Cyclops! Now there is a proper solitary gardener. Unlike those hollow windbags who carve their names onto towers and brag about "tremendous Trumps"!',
      dillonQuietNote:
        'Zarathustra taking a swipe at gilded real-estate braggarts with an Odyssey pun made my whole week.'
    },
    {
      id: 'zarathustra_cl_7',
      topicTag: 'Non-Obstruction Between Phenomena & Eternal Recurrence',
      dillonSpeech:
        'If every moment is bound to every other moment in Eternal Recurrence—so affirming one joy means affirming the entire web of existence—that mirrors Huayan Buddhism’s non-obstruction between phenomena AND Liber AL’s "Every man and every woman is a star" orbiting without collision—',
      npcInterrupt:
        'Hold! Do not flatten my fierce noon abyss into a polite tea-party diagram, boy! If you truly accept Eternal Recurrence, can you bless even Foreman Malachi’s midnight shift?!',
      dillonQuietNote:
        'Blessing Foreman Malachi’s midnight shift… okay, that is the hardest exam question in Western philosophy. Give me until dawn to answer.'
    },
    {
      id: 'zarathustra_cl_8',
      topicTag: 'Wu, Agape 93 & the Gift-Giving Virtue',
      dillonSpeech:
        'In your speech "On the Gift-Giving Virtue," overflowing fullness gives itself away effortlessly like the sun—which connects directly to Daoist wu-wei and Thelemic Agape (93): love under will isn’t needy bargaining, it’s solar generosity pouring down Tiphareth’s golden rays—',
      npcInterrupt:
        'Overflowing, yes—like a mountain spring, NOT like a leaking Toronno storm-drain! Now pour a cup of lukewarm thermos coffee and share it with an old hermit.',
      dillonQuietNote:
        'Even slightly burnt thermos coffee tastes heroic when you drink it under Gothic university arches with a philosopher’s eagle watching.'
    },
    {
      id: 'zarathustra_cl_9',
      topicTag: 'Neumann’s Uroboros & the Sleeping Herd',
      dillonSpeech:
        'Erich Neumann describes the mass mind clinging to the warm collective Uroboros so it never has to face the terrifying freedom of individuation—which is why both your Zarathustra and Crowley’s Atu IX Hermit step away from the crowd with a solitary lantern—',
      npcInterrupt:
        'Step away—yes!—yet remember I always came back DOWN the mountain! A hermit who never descends to laugh with clumsy tailors in the red mud simply turns into a pompous icicle.',
      dillonQuietNote:
        'That actually touched me. Even Zarathustra didn’t want to stay frozen on a summit forever; he wanted conversation in the damp mud.'
    },
    {
      id: 'zarathustra_cl_10',
      topicTag: 'Lotman’s Semiosphere, Coalbucket & Ewk',
      dillonSpeech:
        'Yuri Lotman argued that a solitary eccentric on the fringe of a semiosphere can shatter a stale consensus with one unexpected metaphor—kind of like Coalbucket yelling Zen koans at me on Disbar, or the way Ewk used to tease me whenever I took my melancholy too seriously—',
      npcInterrupt:
        'Aha! Praise your grumpy Coalbucket AND your vanished friend Ewk! Whoever laughs cleanly at your gloom is already forging your dancing star—now go walk before your boots take root!',
      dillonQuietNote:
        'He tapped my shoulder with his tuning-fork hammer and it rang a clear A-note down the cloister. My feet feel lighter already.'
    },
    {
      id: 'zarathustra_tmf_1',
      topicTag: 'Ten Million Trees, South of Milan & 301 Days of Aesh',
      dillonSpeech:
        'Herr Zarathustra, Toronno holds ten million living trees with four million publicly owned plus 18.1 percent parkland matching Hebrew Chai, sits further south than Milan and further west than Bogota, freezes down to minus thirty-one point three degrees, yet logs three hundred one sunny days matching Hebrew Aesh...',
      npcInterrupt:
        'Ha! South of Milan yet fierce as alpine frost, crowned by ten million dancing trees and three hundred one fires of Sol! What stronger proof of amor fati than blooming bravely between minus thirty-one and forty-one degrees!',
      dillonQuietNote:
        'Zarathustra saluted a towering Philosopher’s Walk oak as if it were an old mountaineering companion. Four million public trees really do feel heroic.'
    }
  ],

  npc_ignis: [
    {
      id: 'ignis_cl_1',
      topicTag: 'Path 25 Samekh, Atu XIV Art & Alchemical Distillation',
      dillonSpeech:
        'Ignis, Path 25—Samekh, Sagittarius, linking Yesod to Tiphareth—is Atu XIV, Art, where the Red Lion and White Eagle fuse inside the alembic under the motto V.I.T.R.I.O.L., which means your whole Distillery Crucible is literally the Qabalistic engine of the Great Work—',
      npcInterrupt:
        'AND A REGISTERED NON-PROFIT ALCHEMICAL DISTILLATION FACILITY UNDER SUBSECTION 149(1)(l), DILLON! Do NOT call it a "commercial engine" where municipal assessors can hear you!',
      dillonQuietNote:
        'Smoke puffed out of his nostrils in the exact shape of a T2 Corporate Exemption Form. Never underestimate a dragon’s accountant.'
    },
    {
      id: 'ignis_cl_2',
      topicTag: 'Liber Samekh & the Bornless Fire',
      dillonSpeech:
        'Since Atu XIV sits on the Path of Samekh—the exact namesake of Crowley’s Liber Samekh for attaining the Knowledge and Conversation of the Holy Guardian Angel—every flame you stoke beneath this copper still echoes the Bornless One invoking "Thee I invoke, the Bornless One"—',
      npcInterrupt:
        'BORN-LESS means ZERO DATE OF INCORPORATION, which makes me doubly exempt from retroactive payroll surcharges! Pass two unfeathered chicken thighs and I’ll toast the Bornless One properly!',
      dillonQuietNote:
        'Using the Greek Magical Papyri to dodge retroactive Ontario payroll surcharges is genuinely inspired hermeneutics.'
    },
    {
      id: 'ignis_cl_3',
      topicTag: 'Book of Lies Ch. 44 & the Mass of the Phoenix',
      dillonSpeech:
        'In Chapter 44 of The Book of Lies—the Mass of the Phoenix—Crowley fuses Egyptian Ra, Dionysian fire, and Christian Eucharistic sacrifice into a blazing solar rebirth out of ashes, just like Knee-Ache’s warning that you must be ready to burn in your own flame before becoming new—',
      npcInterrupt:
        'Yes, yes, magnificent calcination—just make sure the phoenix obtains a proper Class-B open-hearth vent permit from the Distillery heritage board, or they’ll fine my scales off!',
      dillonQuietNote:
        'Imagine being an immortal fire-breathing alchemical reptile and still fearing the Distillery District Heritage Preservation Committee.'
    },
    {
      id: 'ignis_cl_4',
      topicTag: 'Neumann’s Uroboros & the Alchemical Dragon',
      dillonSpeech:
        'Erich Neumann points out that the alchemical Ouroboros—the dragon devouring its own tail—represents self-renewing transformation through Solve et Coagula, dissolving rigid ego structures in the crucible so fresh gold can crystallize without clinging to old slag—',
      npcInterrupt:
        'I DO NOT EAT MY OWN TAIL, DILLON! That is horribly unhygienic and voids my dental rider! I prefer crisp, unfeathered poultry from Kensington Market!',
      dillonQuietNote:
        'Mental note: never compare an actual dragon to a tail-eating Jungian archetype before he has eaten lunch.'
    },
    {
      id: 'ignis_cl_5',
      topicTag: 'Wu, Agape 93 & Fire-Water Reconciliation',
      dillonSpeech:
        'Look at the two streams pouring into the cauldron in Atu XIV: Fire and Water uniting into radiant steam—that’s pure Agape under Will (93) and Daoist wu-wei balance, because if you force the heat with anxious ego-boulema, the alembic cracks instead of transmuting—',
      npcInterrupt:
        'Cracked copper costs forty-eight drumsticks at the Foundry, boy! Finally someone understands proper alembic pressure—now step back before my tail knocks over the mercury flask!',
      dillonQuietNote:
        'For a second he looked almost proud of me. Being praised for alembic pressure by a dragon feels better than any performance review from Malachi.'
    },
    {
      id: 'ignis_cl_6',
      topicTag: 'Oswald Wirth’s In Silentio & Sealed Hermetic Vessels',
      dillonSpeech:
        'Hermetic alchemy calls the airtight glass flask the "Hermetic seal," which links directly to Oswald Wirth’s In Silentio—if you blab about the Work while the tincture is still cooking, the volatile spirit evaporates before coagulation, just like Crowley’s admonition "To Keep Silent"—',
      npcInterrupt:
        'ESPECIALLY WHEN AN AUDITOR FROM OSGOODE HALL IS STANDING OUTSIDE THE BRICK ARCHWAY! Lower your voice, tailor, or you’ll evaporate my entire charitable-status ruling!',
      dillonQuietNote:
        'I peeked out the archway—it was just a raccoon wearing a wet newspaper, not an auditor, though Ignis’s caution is honestly admirable.'
    },
    {
      id: 'ignis_cl_7',
      topicTag: 'Lotman’s Semiosphere & Alchemical Explosion',
      dillonSpeech:
        'Yuri Lotman wrote a whole book called Culture and Explosion about moments when two incompatible sign-systems collide and spark something totally unpredictable—which is literally what happens when Fire and Water meet in your crucible, or when Victorian brick Toronno wakes into—',
      npcInterrupt:
        'DO NOT USE THE WORD "EXPLOSION" INSIDE A LICENSED DISTILLERY, DILLON! My fire-insurance underwriter already cries every time I sneeze!',
      dillonQuietNote:
        'He sneezed right then—just a polite puff of gold sparks—and a framed certificate on the wall actually flickered.'
    },
    {
      id: 'ignis_cl_8',
      topicTag: 'Non-Obstruction Between Phenomena & Solve et Coagula',
      dillonSpeech:
        'When the Red Lion and White Eagle merge in Atu XIV without erasing each other’s colour, it’s a luminous image of Huayan Buddhism’s non-obstruction between phenomena—shishi wu’ai—where opposing elements interpenetrate freely, proving Liber AL’s joy doesn’t need uniformity—',
      npcInterrupt:
        'Tell that to Foreman Malachi! Last week I ordered one custom-tailored crimson-and-gold wingspan cloak and he tried to put me in standard dreary necromancer black!',
      dillonQuietNote:
        'Wait—I was the one who hemmed that gigantic cloak! I should sneak a gold thread into his lapel seam next shift as an apology.'
    },
    {
      id: 'ignis_cl_9',
      topicTag: 'Atu XX The Aeon, Path 31 Shin & Calcination of Toronno',
      dillonSpeech:
        'Path 31—Shin, the triple tongue of Fire and Spirit—is Atu XX, The Aeon, replacing the gloomy Old-Aeon Last Judgment with bright rebirth; and compared to loud brass-plated boastful "Trumps," genuine solar fire doesn’t brag—it simply burns off the soot so morning glass can shine—',
      npcInterrupt:
        'Hmph! Gold leaf on a hollow tower melts at a measly thousand degrees, Dillon! True Philosopher’s Gold laughs at the furnace—and remains 100% exempt from municipal luxury levies!',
      dillonQuietNote:
        'Ignis really is the funniest dragon in Ontario. I hope his exemption certificate survives the burning finale intact.'
    },
    {
      id: 'ignis_cl_10',
      topicTag: 'Mesmer-Eyes’s Fluid, Ewk & Gentle Warmth',
      dillonSpeech:
        'Dr. Mesmer-Eyes says the subtle magnetic fluid circulates through heat and breath, and standing here by your glowing brick hearth suddenly reminded me of an autumn evening when Ewk and I stood outside the Distillery warming our hands over paper cups of spiced cider—',
      npcInterrupt:
        'Ahem! Come closer to the hearth then, young tailor—no charge for radiant warmth tonight. Even a fiercely tax-exempt dragon knows wet ankles are bad for a tender memory.',
      dillonQuietNote:
        'He curled one massive bronze wing slightly to block the harbour draft. My boots are actually steaming dry now, and my chest feels a little less hollow.'
    },
    {
      id: 'ignis_tmf_1',
      topicTag: '1860s World’s Largest Whisky Still & the April 1904 Fire',
      dillonSpeech:
        'Ignis, no wonder your alchemical furnace feels right at home here: by the 1860s, Gooderham and Worts was the largest whisky distillery on earth, July 1936 baked the bricks to forty-one degrees Celsius, and the Great Fire of April 1904 erupted the very same month Crowley received Liber AL in Cairo...',
      npcInterrupt:
        'Heh! Victorian copper alembics roaring at world-record scale and an April 1904 solar blaze announcing the New Aeon! Back then a dragon did not even need a bellows to keep his tea boiling!',
      dillonQuietNote:
        'A tiny ring of amber smoke floated off his snout and smelled surprisingly like toasted barley and cinnamon.'
    },
    {
      id: 'ignis_tmf_2',
      topicTag: '1967 Pizza Pizza Ovens, Maple Leafs & Cosmic Etobians',
      dillonSpeech:
        'Here is a wild Atu X Fortune conjunction for your ledger: Pizza Pizza lit its first brick oven among the Etobians of Etobicoke in 1967, the exact year the Maple Leafs last hoisted the Stanley Cup, and now five hundred orange pizza shops thrive while the rink still waits...',
      npcInterrupt:
        'Five hundred roaring pizza ovens outlasting fifty-plus winters of hockey heartbreak! Clearly the Etobians cast an invincible hearth spell in 1967 and forgot to include the defensemen!',
      dillonQuietNote:
        'Ignis actually wrote "Etobian Hearth Alchemy" down in his tax-exempt ledger. Remind me to order extra basil next time.'
    }
  ],

  npc_quack: [
    {
      id: 'quack_cl_1',
      topicTag: 'Liber E, Scientific Illuminism & Self-Signed Diplomas',
      dillonSpeech:
        'Dr. Jung-Quack, Crowley’s motto for the A∴A∴—"The Method of Science, the Aim of Religion"—and his strict empirical logs in Liber E vel Exercitiorum were designed to keep occultists from fooling themselves, which is why I have to gently ask whether signing your own diploma during a trance—',
      npcInterrupt:
        'STOP RIGHT THERE! That is classic textbook Spadina Projection, Dillon! You are projecting your repressed Disk-anxiety onto my perfectly valid somnambulic calligraphy—lie down on the beeswax crate immediately!',
      dillonQuietNote:
        'He whipped out brass cranial calipers before I could even blink. Honestly, Kensington Market therapy is way faster than waiting on a referral.'
    },
    {
      id: 'quack_cl_2',
      topicTag: 'Neumann’s Uroboros & the Archetypal Shadow',
      dillonSpeech:
        'Reading Erich Neumann’s Origins and History of Consciousness alongside Crowley’s Book of Thoth makes the whole Major Arcana click: from Atu XXI’s Uroboric serpent-ring up through the solar Hero of Tiphareth and Atu XV’s Shadow-Pan, consciousness differentiates only to reunite—',
      npcInterrupt:
        'Aha! And what archetype is currently crouching in your own Shadow, Dillon? An unfeathered drumstick wearing a tweed vest and demanding six percent interest! Buy two Saturnian tapers and integrate it!',
      dillonQuietNote:
        'Wait—did I actually dream about a drumstick in a tweed vest last week? Maybe his self-signed diploma isn’t completely bogus after all.'
    },
    {
      id: 'quack_cl_3',
      topicTag: 'Mesmer-Eyes, Puysé-Gourd, Lévi & the Astral Light',
      dillonSpeech:
        'Tracing the lineage from Mesmer-Eyes’s Universal Fluid to Puysé-Gourd’s lucid somnambulism, Baron du Pot-Kettle’s charcoal mirror, Éliphas Lévi’s Astral Light, and Crowley’s Liber O astral testing shows that modern depth psychology was practically born inside nineteenth-century occult magnetism—',
      npcInterrupt:
        'Naturally! Vienna simply put a mahogany desk in front of Mesmer-Eyes’s baquet and tripled the hourly rate! Speaking of rates, three unfeathered wings gets you a fresh beeswax dodecahedron!',
      dillonQuietNote:
        'Honestly, "Vienna put a mahogany desk in front of Mesmer-Eyes’s baquet and tripled the rate" belongs on a brass plaque above Kensington Market.'
    },
    {
      id: 'quack_cl_4',
      topicTag: 'Book of Lies Ch. 25 Star Ruby & Ego Hygiene',
      dillonSpeech:
        'Crowley’s Star Ruby in Chapter 25 of The Book of Lies replaces the old Golden Dawn banishing pentagram with Greek Thelemic invocations—Apo Pantos Kakodaimonos!—clearing psychic noise from the four quarters like sweeping stray complexes out of the conscious psyche—',
      npcInterrupt:
        'Splendid! Now do a vigorous Star Ruby around my tallow barrel before the Kensington pigeons come back—their collective unconscious has terrible manners!',
      dillonQuietNote:
        'I actually traced a discreet pentagram in the air near the doorway and two suspiciously erudite pigeons immediately fluttered across Augusta Avenue.'
    },
    {
      id: 'quack_cl_5',
      topicTag: 'Boulema vs. Thelema & Neurotic Compulsion',
      dillonSpeech:
        'Look at how much neurotic suffering comes from confusing ego-boulema—rigid, clenched self-policing—with True Will, Thelema: Crowley says when a star moves along its true orbit there is zero friction, whereas forced ambition produces the exact Ten of Swords "Ruin" paralysis—',
      npcInterrupt:
        'Bingo! Diagnosis confirmed: Acute Ten-of-Swords Overthinking complicated by Chronic Unpaid Velvet Hemming! Prescription: one bundle of vervain and twenty minutes NOT apologizing to your foreman!',
      dillonQuietNote:
        'Wait… that might genuinely be the healthiest medical advice I’ve received all year.'
    },
    {
      id: 'quack_cl_6',
      topicTag: 'Oswald Wirth’s In Silentio & Active Imagination',
      dillonSpeech:
        'Oswald Wirth’s In Silentio anticipated Hung-Up’s active imagination by decades—staring quietly at a Tarot image until the symbol speaks back instead of smothering it under frantic chatter—which matches Crowley’s Dharana exercises in Liber E where the mind holds one crisp form—',
      npcInterrupt:
        'Hold one crisp form right now, Dillon—picture a plump, conductive Kensington chicken thigh sliding gracefully across my wax counter! See how therapeutic visualization works?',
      dillonQuietNote:
        'He turned esoteric Dharana into a poultry sales pitch in four seconds flat. You have to respect the craftsmanship.'
    },
    {
      id: 'quack_cl_7',
      topicTag: 'Yuri Lotman’s Semiosphere & the Dream-Text',
      dillonSpeech:
        'Yuri Lotman argued that dreams act like a semiotic reserve—an untamed bilingual zone translating raw subconscious impulses into myth—which explains why Crowley’s Liber 418 Aethyr visions read like surreal theatre bursting through the borders of Victorian English—',
      npcInterrupt:
        'Yes, yes, and my wax foundry is the untamed bilingual zone of Augusta Avenue! Just please stop translating my beeswax price-tags into Tartu-Moscow semiotics; it confuses the witches!',
      dillonQuietNote:
        'A witch in a mossy cloak at the back shelf actually gave me a grateful thumbs-up when he said that.'
    },
    {
      id: 'quack_cl_8',
      topicTag: 'Wu, Agape 93 & Non-Obstruction in the Psyche',
      dillonSpeech:
        'When inner complexes stop fighting each other, you get a psychological version of Huayan’s non-obstruction between phenomena—shishi wu’ai—paired with Daoist wu-wei and Thelemic Agape (93): shadow, persona, and True Will stop elbowing one another in the hallway—',
      npcInterrupt:
        'Meanwhile your own elbows are currently hovering two millimeters from my finest Abramelin cinnamon oil! Keep your integrated psyche inside the chalk line, boy!',
      dillonQuietNote:
        'Pulled my elbows in just in time. Abramelin oil smells amazing—like warm cinnamon, myrrh, and the mysticism bookshop I haven’t opened yet.'
    },
    {
      id: 'quack_cl_9',
      topicTag: 'Four Courts, Four Functions & Thoth Precision',
      dillonSpeech:
        'Notice how Crowley’s four Thoth Court ranks—Knight for Fire/Atziluth, Queen for Water/Briah, Prince for Air/Yetzirah, and Princess for Earth/Assiah, NEVER King or Page!—echo the four psychological functions of intuition, feeling, thinking, and sensation, leaving zero room for boastful—',
      npcInterrupt:
        'Ah! Don’t even say the word "King" near my brass calipers! Last week a loud tourist in a red tie walked in demanding the "biggest, classiest King of Pentacles" and my beeswax melted in embarrassment!',
      dillonQuietNote:
        '"King of Pentacles" in a Thoth-Tarot city really is a double heresy. No wonder the wax melted.'
    },
    {
      id: 'quack_cl_10',
      topicTag: 'Ewk, Melancholy & the Unfinished Mourning',
      dillonSpeech:
        'Sometimes I wonder, Doctor, why my memory of Ewk feels like a warm room right behind a frosted pane—I remember the cedar tea and the laugh, never the goodbye—like a gently veiled Path of Gimel crossing an Abyss I’m half afraid to inspect—',
      npcInterrupt:
        'Put away the calipers for a moment, Dillon… Not every ache is a pathology to cure. Some absences are simply compasses pointing north toward whoever you are becoming.',
      dillonQuietNote:
        'Wait—when Dr. Jung-Quack drops the Viennese quackery for five seconds, he sounds startlingly wise. I’m definitely buying an extra taper from him.'
    },
    {
      id: 'quack_tmf_1',
      topicTag: 'The PATH 1,200 Underground Shops & Walk-In Mind Clinics',
      dillonSpeech:
        'Doctor, as a student of the subterranean unconscious, consider Toronno’s PATH: over twelve hundred underground shops beneath Bay Street where locals joke nine hundred eighty-three counters sell Vitamin D, balanced upstairs by pioneering walk-in mental health clinics and Tuesday pub quizzes in The Beaches...',
      npcInterrupt:
        'Twelve hundred fluorescent basement shops are a textbook collective shadow labyrinth! Thank heavens the city opened walk-in mental health clinics upstairs so lost office workers can recover their ego after wandering past their third dry cleaner!',
      dillonQuietNote:
        'Honestly, prescribing daylight, a Tuesday riddle night at the Stone Lion, and walk-in care is the sanest diagnosis Dr. Jung-Quack has ever delivered.'
    }
  ],

  npc_brenda: [
    {
      id: 'brenda_cl_1',
      topicTag: 'Path 13 Gimel, Atu II Priestess & Crossing the Abyss',
      dillonSpeech:
        'Curator-Priestess Brenda, Path 13—Gimel, the Camel, the Moon—is Atu II, The Priestess, the only direct path on the Tree of Life stretching straight from Tiphareth across the Abyss to Kether, uniting Egyptian Isis and Hellenic Artemis beneath the shimmering Veil of Light—',
      npcInterrupt:
        'White cotton archival gloves ON, Dillon! And whisper! If the museum board hears you mention "crossing the Abyss" near the limestone stelae, they’ll convene an emergency risk-management subcommittee!',
      dillonQuietNote:
        'I immediately slipped on the white archival gloves. Honestly, wearing cotton museum gloves while discussing Kether makes me feel wonderfully respectable.'
    },
    {
      id: 'brenda_cl_2',
      topicTag: 'The Stele of Revealing & Liber AL’s Triune Gods',
      dillonSpeech:
        'Looking at Stele 666 right here in the Crystal Vault—Nuit arched across the star-studded sky, Hadit burning as the winged solar disk, and Ra-Hoor-Khuit enthroned before Ankh-af-na-Khonsu—it’s breathtaking how twenty-sixth-dynasty Thebes became the living grammar of Atu XX, The Aeon—',
      npcInterrupt:
        'Sssh! Officially the Bloor Street catalogue still lists it as "Item 666: Misc. Painted Wood, Provenance Unclear," and if you keep praising its grammar aloud, it’s going to start humming in C-sharp again!',
      dillonQuietNote:
        'Too late—I can already feel a faint, warm vibration humming straight through the polished marble floor into my heels.'
    },
    {
      id: 'brenda_cl_3',
      topicTag: 'Oswald Wirth’s In Silentio & the Archival Veil',
      dillonSpeech:
        'Oswald Wirth’s In Silentio feels written specifically for your Crystal Vault: the Priestess doesn’t broadcast secrets over a megaphone; she holds the scroll half-covered on her lap, just like Pseudo-Dionysius’s luminous darkness where reverence begins precisely when noisy commentary stops—',
      npcInterrupt:
        'Then demonstrate reverence by ceasing noisy commentary for sixty seconds, Dillon! My Egyptian ushabtis are trying to sleep and your footnotes are echoing off the angular glass!',
      dillonQuietNote:
        'Wait—did one of the little faience ushabti figurines behind the glass actually pull a tiny linen shroud over its ears? Probably just a reflection.'
    },
    {
      id: 'brenda_cl_4',
      topicTag: 'Yuri Lotman’s Semiosphere & Museum Accession Tags',
      dillonSpeech:
        'Yuri Lotman explained how museums act as memory-organs of the semiosphere, storing dormant sacred codes until a new age re-reads them—just as Cairo’s Boulak Museum kept Ankh-af-na-Khonsu’s wooden stele quiet for millennia until Rose Kelly pointed at showcase 666 in 1904—',
      npcInterrupt:
        'And if you lean one millimeter closer to showcase 666 without a laminar air barrier, Dillon, the alarm will wake the entire Bloor-Yorkville conservation team!',
      dillonQuietNote:
        'Stepped back two paces. Still, thinking about Rose Kelly pointing through museum glass and starting a whole Aeon gives me genuine goosebumps.'
    },
    {
      id: 'brenda_cl_5',
      topicTag: 'Neumann’s Uroboros, Nuit & the Starry Arch',
      dillonSpeech:
        'Erich Neumann saw the Egyptian sky-goddess Nuit arching over the earth as the sublime cosmic evolution of the Uroboros—no longer dark unconscious sleep, but infinite starry space cradling every waking star in Liber AL I:3 without swallowing anyone’s distinct spark—',
      npcInterrupt:
        'Lovely, Dillon, truly poetic—now please take your damp umbrella out of the Ptolemaic alabaster jar! That is NOT an umbrella stand, no matter how many trustees mistake it for one!',
      dillonQuietNote:
        'Oh no—I genuinely thought that alabaster jar was by the coat check. Thank goodness Brenda caught me before I dripped crimson rain on Ptolemy III.'
    },
    {
      id: 'brenda_cl_6',
      topicTag: 'Aethyr 14 UTA, City of the Pyramids & Silence',
      dillonSpeech:
        'In the Fourteenth Aethyr, UTA, of Liber 418, Crowley enters the black radiance of Binah and beholds the City of the Pyramids beneath the Night of Pan—N.O.X.—where each Master sits as a silent pyramid of dust in the urn, which connects Egyptian funerary stillness straight to—',
      npcInterrupt:
        'Straight to closing time if you don’t watch the security guard! The museum night-watchman already suspects we’re running an unlicensed Theban priesthood after hours.',
      dillonQuietNote:
        'Honestly, "Unlicensed Theban Priesthood on Bloor Street" would make an incredible band name—or a sign over my future mysticism bookshop.'
    },
    {
      id: 'brenda_cl_7',
      topicTag: 'Non-Obstruction Between Phenomena & Book of the Dead Ch. 42',
      dillonSpeech:
        'Chapter 42 of the Egyptian Book of the Dead—"There is no part of me that is not of the Gods"—which Crowley borrowed directly into Liber XV, the Gnostic Mass, is the exact ancient mirror of Huayan Buddhism’s non-obstruction between phenomena, where every limb contains the whole cosmos—',
      npcInterrupt:
        'Every limb except muddy Spadina boots, which are distinctly of the municipal storm-sewer! Kindly stay on the archival felt runner, Counselor of the Gods.',
      dillonQuietNote:
        'She’s right—my left boot just left a very un-divine crimson toe-print right next to the Dynasty XXVI placard.'
    },
    {
      id: 'brenda_cl_8',
      topicTag: 'Wu, Agape 93 & the Veiled Moon',
      dillonSpeech:
        'Notice how Gimel—the Priestess’s Lunar silver current—acts through effortless attraction like the tides: pure Daoist wu-wei paired with Thelemic Agape (93), pulling the wanderer smoothly across the Abyss without the tense, swaggering ego-boulema of loud terrestrial kings—',
      npcInterrupt:
        'Speaking of loud terrestrial kings, yesterday a visiting developer asked if we could gold-plate the Stele and rename the Crystal Vault "The Tremendous Trump Pavilion"! I had to lock him in the Paleozoic wing!',
      dillonQuietNote:
        'Curator-Priestess Brenda locking a gold-plating developer in with the trilobites is my new favorite piece of Toronno folklore.'
    },
    {
      id: 'brenda_cl_9',
      topicTag: 'Mesmer-Eyes’s Magnetic Tides & Lunar Intuition',
      dillonSpeech:
        'Dr. Mesmer-Eyes noted that lunar phases subtly shift the human magnetic fluid, and Baron du Pot-Kettle treated clairvoyant trance as a silvery bridge over ordinary intellect—which explains why Crowley places the Moon on Path 13, Gimel, as the sole intuitive arc over the Abyss—',
      npcInterrupt:
        'Wait—did Dr. Mesmer-Eyes tell you to test the lunar fluid inside my crystal gallery? Because the last time he waved an iron rod in here, three Roman glass vials started harmonizing in B-flat!',
      dillonQuietNote:
        'I would pay at least four unfeathered drumsticks to watch Mesmer-Eyes and Brenda argue over gallery acoustics.'
    },
    {
      id: 'brenda_cl_10',
      topicTag: 'Ewk, Chapter 17 of the Book of the Dead & Memory',
      dillonSpeech:
        'Chapter 17 of the Papyrus of Ani says "I am Yesterday; I know To-morrow," and standing under your quiet crystal ribs tonight I suddenly remembered visiting this exact gallery with Ewk years ago—we whispered jokes about the faience hippos and promised we’d never let life shrink us—',
      npcInterrupt:
        'Hush now, Dillon… keep that memory wrapped in soft linen like a precious papyrus. Nothing truly loved ever leaves the Vault; it only waits behind the Veil until morning.',
      dillonQuietNote:
        'Brenda handed me a spare square of archival tissue. My eyes weren’t even watering—well, okay, maybe just a little.'
    },
    {
      id: 'brenda_tmf_1',
      topicTag: '1793 York, 1803 St. Lawrence Market & Casa Loma',
      dillonSpeech:
        'Curator Brenda, look at the archival timestamps hidden across Toronno: John Graves Simcoe founded York in 1793 ending right in 93, St. Lawrence Market opened in 1803 and now hosts over one hundred twenty Saturday stalls, Toronno stayed capital of Canada until 1866, and Casa Loma is North America’s only real castle despite being barely a century old...',
      npcInterrupt:
        'A splendid catalogue, Dillon! Notice also that the Blue Jays won the World Series in 1993 under the first retractable stadium roof, echoing 1793 to the exact final digits. History loves a tidy curatorial rhyme.',
      dillonQuietNote:
        'She beamed like I had just dated a Middle Kingdom scarab on the first try. I really need to visit the ROM archive more often.'
    }
  ],

  npc_maat: [
    {
      id: 'maat_cl_1',
      topicTag: 'Path 22 Lamed, Atu VIII Adjustment & Zero = Two',
      dillonSpeech:
        'Justice Ma’at, I love how Crowley renumbered Justice as Atu VIII, Adjustment—Path 22, Lamed the Ox-Goad, Libra, ruled by Venus with Saturn exalted—calling her the feminine partner of 0 The Fool, because together Aleph (1) and Lamed (30) spell AL (31), the exact key of Liber AL vel Legis—',
      npcInterrupt:
        'Order in the Hall of the Two Truths! Counsel is commended for precise Qabalistic arithmetic—and immediately fined two minutes of silence for dripping red Spadina puddles onto the mahogany bar!',
      dillonQuietNote:
        'Being commended for Qabalistic arithmetic by the Goddess of Cosmic Equilibrium himself—herself!—even while fined for wet boots, feels like winning an appeal.'
    },
    {
      id: 'maat_cl_2',
      topicTag: 'The Book of Thoth Atu VIII & Exact Jurisprudence',
      dillonSpeech:
        'In The Book of Thoth on Atu VIII Adjustment, Crowley declares "Nature is not just, according to any theological or ethical idea; but Nature is exact," which matches your Feather of Truth on the scales: unlike partisan courts driven by bitter boulema, cosmic Adjustment weighs every motion against its exact twin until illusion cancels to zero—',
      npcInterrupt:
        'Sustained! Though kindly advise Amemit behind the clerk’s desk to stop snapping at your pockets—she smells Kensington poultry and has zero patience for Hegelian synthesis!',
      dillonQuietNote:
        'A crocodile-lion-hippopotamus devourer of souls just sniffed my coat pocket where I stashed an emergency drumstick. Moving away from the docket now.'
    },
    {
      id: 'maat_cl_3',
      topicTag: 'Path 15 Tzaddi vs. Path 22 Lamed & Trionfi Precision',
      dillonSpeech:
        'Look at the twin architectural adjustments Crowley made to the Renaissance trionfi: swapping Tzaddi to Path 15 (IV Emperor) and Heh to Path 28 (XVII Star) per AL I:57, while restoring VIII Adjustment to Lamed and XI Lust to Teth—proving true law is geometric poise, not some braggart’s rigged Trump—',
      npcInterrupt:
        'The Court takes judicial notice that boastful gilded braggarts invariably tip the feather-pan with a sound like a dropped brass chandelier! Next exhibit, Counselor!',
      dillonQuietNote:
        'Justice Ma’at banging her emerald gavel on a subtle Trump joke made the wrought-iron cow-gates outside Osgoode Hall rattle in approval.'
    },
    {
      id: 'maat_cl_4',
      topicTag: 'Aethyr 17 TAN & the Unsentimental Scales',
      dillonSpeech:
        'In the Seventeenth Aethyr, TAN, of Liber 418, Crowley encounters the blazing Scales and Sword of Equilibrium—not vindictive human punishment, just physics of the soul—which harmonizes with Knee-Ache’s critique of slave-morality revenge and your Egyptian Declaration of Innocence—',
      npcInterrupt:
        'Precisely, Dillon! Morality lectures are for nervous committees; Adjustment is clean as a plumb-line. Now straighten your necktie—your left collar is four degrees out of plumb!',
      dillonQuietNote:
        'Adjusted my collar. Somehow standing straighter inside Osgoode Hall actually makes my breathing steadier.'
    },
    {
      id: 'maat_cl_5',
      topicTag: 'Non-Obstruction Between Phenomena & Cosmic Law',
      dillonSpeech:
        'Liber AL I:3 says "Every man and every woman is a star," and Liber AL I:40 declares "Do what thou wilt shall be the whole of the Law"—which only works without collisions because of Huayan’s non-obstruction between phenomena, where stars moving on their true orbits never crash—',
      npcInterrupt:
        'Tell that to the Queen Street streetcars, Dillon! When every star follows its True Orbit, my docket stays empty—when two wizards double-park their flying carpets outside Osgoode Hall, I work overtime!',
      dillonQuietNote:
        'Okay, "double-parked flying carpets outside Osgoode Hall" explains why there’s a brass boot clamped onto a Persian rug by the fence.'
    },
    {
      id: 'maat_cl_6',
      topicTag: 'Oswald Wirth’s In Silentio & the Unspoken Verdict',
      dillonSpeech:
        'Oswald Wirth’s In Silentio insists that wisdom speaks loudest when the advocate stops pleading—just like Chapter 125 of the Book of the Dead, where the heart itself speaks quietly on the balance pan while forty-two assessors listen beyond clever courtroom rhetoric—',
      npcInterrupt:
        'A lesson I wish every Bay Street litigator would memorize before filing a six-hundred-page affidavit! Sit quietly on the oak bench for ten seconds, Dillon, and let your heart weigh itself.',
      dillonQuietNote:
        'Ten seconds of oak-bench quiet beneath Osgoode Hall’s stained glass. My heart felt tired, a little bruised, and surprisingly light.'
    },
    {
      id: 'maat_cl_7',
      topicTag: 'Wu, Agape 93 & Saturn Exalted in Libra',
      dillonSpeech:
        'People forget that Lamed—Libra, Atu VIII Adjustment—is ruled by Venus with Saturn exalted, meaning supreme equilibrium is literally Love (Agape = 93) steadied by form, moving with Daoist wu-wei grace rather than harsh bureaucratic clamping—',
      npcInterrupt:
        'Venus AND Saturn together—beauty held in razor-sharp balance! Which is also why I secretly admire Ignis the Dragon’s Subsection 149(1)(l) tax filings, even if he keeps scorching my filing cabinets!',
      dillonQuietNote:
        'Wait—did Justice Ma’at just smile fondly while talking about Ignis scorching her filing cabinets? This city has the best legal system on earth.'
    },
    {
      id: 'maat_cl_8',
      topicTag: 'Yuri Lotman’s Semiosphere & Legal Codes',
      dillonSpeech:
        'Yuri Lotman showed that the center of any semiosphere writes strict self-descriptions—constitutions, canons, tax codes—that stabilize society until creative chaos at the border forces renewal, just like Geburah’s severity balancing Chesed’s mercy across Tiphareth’s golden heart—',
      npcInterrupt:
        'Objection—compound metaphor spanning two Sephiroth and a Tartu semiotician without leave of the Court! Overruled on charm, sustained on brevity—breathe, tailor!',
      dillonQuietNote:
        '"Overruled on charm, sustained on brevity." I want that engraved on a brass bookmark when I open my bookstore.'
    },
    {
      id: 'maat_cl_9',
      topicTag: 'Neumann’s Uroboros & the Sword of Discrimination',
      dillonSpeech:
        'Erich Neumann describes consciousness maturing when it lifts the Sword of Discrimination out of the blurry Uroboros—the exact vertical sword held between Ma’at’s knees in Atu VIII, dividing light from shadow with calm precision so nothing collapses back into muddle—',
      npcInterrupt:
        'Mind the cow-gates on your way out, Counsel! Those wrought-iron bars were built in 1867 specifically to keep blurry Uroboric cows—and distracted tailors—from wandering onto the courthouse lawn!',
      dillonQuietNote:
        'Wait—Osgoode Hall’s famous Victorian cow-gates really DO look like a physical diagram of Atu VIII’s geometric discrimination.'
    },
    {
      id: 'maat_cl_10',
      topicTag: 'Mesmer-Eyes’s Equilibrium, Ewk & the Feather',
      dillonSpeech:
        'Dr. Mesmer-Eyes defined health as perfect magnetic equilibrium—never too cramped, never too scattered—and sometimes I worry my grief over losing touch with Ewk tips my scales too heavy, like carrying a stone beside a feather through twelve hours of red rain—',
      npcInterrupt:
        'Approach the Bench, Dillon… Love is never dead weight on Ma’at’s pan. A true memory weighs exactly as much as an ostrich feather—it balances the heart; it never sinks it.',
      dillonQuietNote:
        'Even Amemit stopped chewing her pencil and looked oddly gentle. I think I can actually keep walking without feeling weighed down tonight.'
    },
    {
      id: 'maat_tmf_1',
      topicTag: 'Six Boroughs, Pearson 32 & 15, and TSX Seventh Exchange',
      dillonSpeech:
        'Magistrate Ma’at, weigh these municipal scales: Toronno fused six wards into one hexagram though barely seven percent call it "the 6ix," Bay Street hosts the seventh largest stock exchange plus over one hundred sixty skyscrapers, and Pearson airport named for Nobel peacemaker Lester B. Pearson ranks thirty-second in passengers yet fifteenth in flights...',
      npcInterrupt:
        'Order! Path 32 is The Universe and Path 15 is Tzaddi, Atu IV The Emperor, for remember Liber AL I:57 that Tzaddi is not the Star! Let the record show Toronno balances skyward ambition with Nobel-level patience in customs lines.',
      dillonQuietNote:
        'Even Amemit stamped the docket with a little golden scale. Somehow Pearson airport makes way more sense once you map it onto Paths 15 and 32.'
    }
  ],

  npc_vespera: [
    {
      id: 'vespera_cl_1',
      topicTag: 'Path 29 Qoph, Atu XVIII Moon & Khephra in the Duat',
      dillonSpeech:
        'Vespera, Path 29—Qoph, the back of the head, Pisces, linking Netzach to Malkuth—is Atu XVIII, The Moon, where Khephra the midnight scarab rolls the hidden sun beneath the Duat while twin Anubis jackals guard the dark gate—which makes this crimson Lower Don canal literally—',
      npcInterrupt:
        'Shhh! My river-rats know Qoph better than any book, tailor! One of them just tugged your trouser cuff to say the midnight beetle is halfway under the Eastern Avenue bridge!',
      dillonQuietNote:
        'A remarkably glossy rat wearing a tiny silver bottle-cap actually did salute me from the stone embankment and vanish into the mist.'
    },
    {
      id: 'vespera_cl_2',
      topicTag: 'Liber Resh Midnight Adoration & Khephra',
      dillonSpeech:
        'In Liber Resh vel Helios, Crowley’s midnight adoration faces North to hail Khephra—"Hail unto Thee who art Khephra in Thy hiding, even unto Thee who art Khephra in Thy silence"—proving that even the bleakest midnight hour beneath a viaduct secretly incubates dawn—',
      npcInterrupt:
        'Whisper that adoration softer, boy, or the storm-drain jackals will start howling in harmony and wake up Corktown! Midnight magic hates a noisy spectator.',
      dillonQuietNote:
        'I turned north toward the dark river bend and whispered the Khephra verse under my breath. The crimson ripples seemed to catch a tiny glint of gold.'
    },
    {
      id: 'vespera_cl_3',
      topicTag: 'Neumann’s Uroboros & the Night Sea Journey',
      dillonSpeech:
        'Erich Neumann called the hero’s passage through unconscious darkness the "Night Sea Journey"—the solar barge swallowed by the Uroboros’s deep waters only to emerge reborn at sunrise—which maps identically onto Atu XVIII’s dark tide and Jonah’s whale in Christian mysticism—',
      npcInterrupt:
        'Ha! My rats say the only whale in the Lower Don is a sunken 1974 shopping cart covered in luminous algae—though honestly, it DOES glow rather prophetically at full moon.',
      dillonQuietNote:
        'I peered over the parapet and—yes, there really is a softly glowing shopping cart in the crimson current. Toronno mysticism hits different.'
    },
    {
      id: 'vespera_cl_4',
      topicTag: 'Mesmer-Eyes’s Tidal Fluid & Puysé-Gourd’s Dream-Current',
      dillonSpeech:
        'Franz Mesmer-Eyes’s Proposition 8 says the universal fluid insinuates itself directly into the nerves like tidal pull, and Puysé-Gourd’s somnambulists perceived hidden currents in darkness—meaning your crimson canal isn’t stagnant runoff at all, it’s a massive liquid nervous system—',
      npcInterrupt:
        'Don’t dip your fingers in the "liquid nervous system," sweetheart, unless you want three extra visions AND an unforgettable rash! Just listen to the bridge-arches hum.',
      dillonQuietNote:
        'Pulled my hand back fast. Listening from the dry stone lip definitely beats acquiring a prophetic rash.'
    },
    {
      id: 'vespera_cl_5',
      topicTag: 'Aethyr 24 NIA & Moonlit Mirages',
      dillonSpeech:
        'When Crowley scried the Twenty-Fourth Aethyr, NIA, in Liber 418, he walked through silver lunar illusions where fear turns shadows into monsters unless the magician keeps his Will steady—just like crossing Atu XVIII between the two towers without mistaking fog for solid stone—',
      npcInterrupt:
        'And without mistaking a Lower Don racoon for a minor Goetic duke! Last night a young occultist tried to bind a raccoon inside a chalk triangle and lost his entire sack of unfeathered thighs!',
      dillonQuietNote:
        'Poor Goetic raccoon—or poor occultist. Honestly, in Toronno I’m rooting for the raccoon.'
    },
    {
      id: 'vespera_cl_6',
      topicTag: 'Oswald Wirth’s In Silentio & Canal Fog',
      dillonSpeech:
        'Oswald Wirth wrote in In Silentio that the Moon card tests whether an initiate can endure uncertainty without grabbing premature answers—echoing St. John of the Cross’s Dark Night of the Soul, where every familiar lamppost dims so inner vision can finally dilate—',
      npcInterrupt:
        'Speaking of dim lampposts, watch your step! The city hasn’t replaced bulb forty-seven since the last Aeon, and if you tumble into the canal my rats will charge salvage rights!',
      dillonQuietNote:
        'Stepped carefully around a loose cobblestone. The whiskered salvage syndicate below looked mildly disappointed.'
    },
    {
      id: 'vespera_cl_7',
      topicTag: 'Yuri Lotman’s Semiosphere & the Liminal River',
      dillonSpeech:
        'In Yuri Lotman’s semiosphere, the dark fringe outside the gleaming financial center—ravines, canals, forgotten viaducts—is where the city’s repressed myths quietly recombine into the future, far away from gilded bay-street towers bragging about their "biggest, greatest Trumps"—',
      npcInterrupt:
        'Hah! Let the shiny towers brag above ground, Dillon—down under the viaduct, the river remembers every brick that ever fell in, and the scarab always outlasts the neon!',
      dillonQuietNote:
        '"The scarab always outlasts the neon." That line deserves to be carved into the Lower Don limestone.'
    },
    {
      id: 'vespera_cl_8',
      topicTag: 'Wu, Agape 93 & Moving Gently Through Shadow',
      dillonSpeech:
        'In Qoph’s dark water, tense ego-boulema thrashes and drowns, whereas Daoist wu-wei—floating softly with the deep current—and Thelemic Agape (93) carry you right through the midnight shadow without fighting phantoms, like Knee-Ache’s warning not to become the monster you battle—',
      npcInterrupt:
        'Wise little tailor… though my rats still recommend carrying at least one dry crust of bread in your sleeve. Even wu-wei glides smoother after a midnight nibble.',
      dillonQuietNote:
        'She tossed a tiny sesame biscuit to the embankment and six whiskered heads popped up in solemn synchronized gratitude.'
    },
    {
      id: 'vespera_cl_9',
      topicTag: 'Non-Obstruction Between Phenomena & Midnight Reflections',
      dillonSpeech:
        'Look at how the red canal reflects the moon, the viaduct arch, and the distant glowing needle of The Citadel all layered on one rippling skin without any image blocking another—it’s pure Huayan shishi wu’ai, non-obstruction between phenomena, mirrored right in Malkuth’s mud—',
      npcInterrupt:
        'And look—right between the moon and the Citadel reflection, a tiny golden spider just spun a thread across the water! Even the smallest creature is weaving your Tree awake tonight.',
      dillonQuietNote:
        'I leaned over and watched the water-strider ripple the reflected spire into golden rings. Melancholy doesn’t hurt nearly as much when the night looks this alive.'
    },
    {
      id: 'vespera_cl_10',
      topicTag: 'Book of Lies Ch. 11, Ewk & the Glow-Worm',
      dillonSpeech:
        'Chapter 11 of Crowley’s Book of Lies—"The Glow-Worm"—speaks of Nuit and Hadit meeting as tiny sparks in the velvet dark, and down here by the canal mist I keep thinking of Ewk walking beside the Don Valley railing in autumn, pointing out faint fireflies and promising—',
      npcInterrupt:
        'Hold still, Dillon… see that pale ember drifting under the arch? My river-rats say sparks you loved never go out in the Duat; Khephra rolls them right back around to sunrise.',
      dillonQuietNote:
        'A lone pale ember really did drift past the stone pillar and lift up toward Queen’s Park. Thank you, Vespera.'
    },
    {
      id: 'vespera_tmf_1',
      topicTag: 'Ten-Metre Rat Law, 60% Coffee & Sacred Donut Rings',
      dillonSpeech:
        'Vespera, urban folklore says you are never more than ten metres from a corporate coffee shop or a rat in Toronno, while Tim Hortons commands sixty percent of Canada’s coffee market matching Hebrew Samekh, employs enough staff to fill three whole stadiums, and feeds a nation eating more torus-shaped donuts per person than the States...',
      npcInterrupt:
        'Heh, my canal rats confirm the ten-metre rule, Dillon! They much prefer glazed crullers over overpriced espresso anyway, because a donut is a proper Ain Soph ring you can carry down a storm drain.',
      dillonQuietNote:
        'A very plump Lower Don rat poked its whiskers out of a grate and nodded in agreement. Ten metres really is the span of the Ten Sephiroth.'
    },
    {
      id: 'vespera_tmf_2',
      topicTag: '300-Foot Bluffs of Shin, 8,000 Eateries & Third Largest Zoo',
      dillonSpeech:
        'Look east along the rim of Lake Aleister, Vespera: three-hundred-foot Scarborough Bluffs matching Hebrew Shin erode westward into the islands, the Rouge valley holds the third largest zoo on earth, and Toronno’s eight thousand eateries would take twenty-two exact years to visit one per night, one year for every Major Arcana...',
      npcInterrupt:
        'Three hundred feet of pale Shin clay feeding the harbour islands while twenty-two years of hot kitchens simmer behind every brick arch! My river-rats say even the wild raccoons out by the zoo respect that kind of elemental math.',
      dillonQuietNote:
        'Between three-hundred-foot Shin cliffs and twenty-two years of supper, Toronno is basically a giant walking Qabalah textbook in wet boots.'
    }
  ]
};

export const CROWLEY_CORRESPONDENCE_COMPENDIUM: CrowleyCorrespondenceNote[] = [
  // === I. THE TEN SEPHIROTH (1–10) ===
  {
    id: 'cc_001',
    liberRef: 'Liber 777, Scale 1',
    topic: 'Kether — The Crown (Primum Mobile)',
    crowleyTeaching:
      'God-name Eheieh ("I Will Be"), Archangel Metatron, attributed to the Four Aces and the Swirlings of Ain Soph Aur; indivisible point of pure Being emerging from the Triple Veil of Negative Existence.',
    dillonConnection:
      'Like Pseudo-Dionysius’s super-essential brilliance or the silent hush atop The Citadel before a single streetcar bell rings over Toronno.',
    sephirahOrPath: 'Sephirah 1: Kether'
  },
  {
    id: 'cc_002',
    liberRef: 'Liber 777, Scale 2',
    topic: 'Chokmah — Wisdom (Sphere of the Zodiac)',
    crowleyTeaching:
      'God-name Yah, Archangel Ratziel, attributed to Mazloth (the Fixed Stars / Zodiac), the Four Twos, and the Four Knights (Yod of YHVH); pure dynamic creative impulse prior to limiting form.',
    dillonConnection:
      'Pure Thelema before anxious ego-boulema hems it in—the blazing star-field of Liber AL I:3 pulsing above Queen’s Park.',
    sephirahOrPath: 'Sephirah 2: Chokmah'
  },
  {
    id: 'cc_003',
    liberRef: 'Liber 777, Scale 3',
    topic: 'Binah — Understanding (Saturn & the Great Sea)',
    crowleyTeaching:
      'God-name YHVH Elohim, Archangel Tzaphkiel, planet Shabbathai (Saturn), attributed to the Four Threes and Four Queens (Heh of YHVH); the Great Sea (Ama/Aima) and the City of the Pyramids where the Magister Templi dwells.',
    dillonConnection:
      'Echoes Erich Neumann’s Great Mother transfigured into sovereign comprehension—and the dark crimson stillness of Madame Babalon’s Cup.',
    sephirahOrPath: 'Sephirah 3: Binah'
  },
  {
    id: 'cc_004',
    liberRef: 'Liber 777, Scale 4',
    topic: 'Chesed — Mercy (Gedulah / Jupiter)',
    crowleyTeaching:
      'God-name El, Archangel Tzadkiel, planet Tzedeq (Jupiter), attributed to the Four Fours; the first Sephirah below the Abyss, establishing benevolent order, structural architecture, and generous sovereignty.',
    dillonConnection:
      'What a peaceful mysticism bookstore feels like on a rainy evening—warm wood, clear shelves, and generous hospitality without tyranny.',
    sephirahOrPath: 'Sephirah 4: Chesed'
  },
  {
    id: 'cc_005',
    liberRef: 'Liber 777, Scale 5',
    topic: 'Geburah — Severity (Strength / Mars)',
    crowleyTeaching:
      'God-name Elohim Gibor, Archangel Khamael, planet Madim (Mars), attributed to the Four Fives; fierce surgical energy that prunes deadwood, enforces cosmic precision, and counterbalances Chesed’s expansion.',
    dillonConnection:
      'The exact Nietzschean hammer that sounds hollow idols and cuts through sluggish complacency without resorting to petty resentment.',
    sephirahOrPath: 'Sephirah 5: Geburah'
  },
  {
    id: 'cc_006',
    liberRef: 'Liber 777, Scale 6',
    topic: 'Tiphareth — Beauty (The Sun & the HGA)',
    crowleyTeaching:
      'God-name YHVH Eloah va-Daath, Archangel Raphael, planet Shemesh (Sun), attributed to the Four Sixes and Four Princes (Vau of YHVH); central heart of the Tree and seat of the Adeptus Minor attaining the Holy Guardian Angel.',
    dillonConnection:
      'The radiant equilibrium where Wu-Wei, Agape (93), and solar joy reconcile every opposite in the city’s secret heart.',
    sephirahOrPath: 'Sephirah 6: Tiphareth'
  },
  {
    id: 'cc_007',
    liberRef: 'Liber 777, Scale 7',
    topic: 'Netzach — Victory (Venus & Passion)',
    crowleyTeaching:
      'God-name YHVH Tzabaoth, Archangel Haniel, planet Nogah (Venus), attributed to the Four Sevens; sphere of artistic rapture, instinctual desire, and rhythmic harmony balancing Hod’s intellect.',
    dillonConnection:
      'The pulse of Queen West velvet salons and midnight violins—reminding an overthinking tailor that beauty cannot be reduced to footnotes.',
    sephirahOrPath: 'Sephirah 7: Netzach'
  },
  {
    id: 'cc_008',
    liberRef: 'Liber 777, Scale 8',
    topic: 'Hod — Splendour (Mercury & Form)',
    crowleyTeaching:
      'God-name Elohim Tzabaoth, Archangel Michael, planet Kokab (Mercury), attributed to the Four Eights; sphere of ceremonial magick, grammar, rational clarity, and structured intellectual inquiry.',
    dillonConnection:
      'Yuri Lotman’s semiosphere in crisp analytical overdrive—wonderful for mapping correspondences, perilous if severed from Netzach’s warmth.',
    sephirahOrPath: 'Sephirah 8: Hod'
  },
  {
    id: 'cc_009',
    liberRef: 'Liber 777, Scale 9',
    topic: 'Yesod — Foundation (Moon & Astral Light)',
    crowleyTeaching:
      'God-name Shaddai El Chai, Archangel Gabriel, planet Levanah (Moon), attributed to the Four Nines; the electromagnetic Astral Light that channels all higher influences down into physical manifestation.',
    dillonConnection:
      'Identical in function to Dr. Mesmer-Eyes’s Universal Magnetic Fluid and Baron du Pot-Kettle’s Charcoal Mirror—the shimmering dreaming engine beneath waking streets.',
    sephirahOrPath: 'Sephirah 9: Yesod'
  },
  {
    id: 'cc_010',
    liberRef: 'Liber 777, Scale 10',
    topic: 'Malkuth — The Kingdom (Earth & Assiah)',
    crowleyTeaching:
      'God-name Adonai ha-Aretz, Archangel Sandalphon, sphere of the Elements (Cholem ha-Yesodoth), attributed to the Four Tens and Four Princesses (Heh final); physical reality containing Kether in hidden seed.',
    dillonConnection:
      'Ankle-deep crimson puddles on Spadina, unfeathered chicken drumsticks, and twelve-hour wool seams—proving the highest Crown hides inside ordinary mud.',
    sephirahOrPath: 'Sephirah 10: Malkuth'
  },

  // === II. THE TWENTY-TWO PATHS & MAJOR ARCANA (11–32) ===
  {
    id: 'cc_011',
    liberRef: 'The Book of Thoth, Atu 0 / Liber 777 Path 11',
    topic: 'Path 11: Aleph — Atu 0: The Fool',
    crowleyTeaching:
      'Hebrew Aleph (Ox, value 1), Element Air, linking Kether to Chokmah; embodies the Green Man, Bacchus Diphues, Parzival, Harpocrates, and the formula 0 = 2—pure creative folly leaping joyfully from Zero.',
    dillonConnection:
      'The final card Dillon claims after mastering speech in The Citadel—pure Daoist wu and Nietzschean Child-play letting Toronno wake into dawn.',
    sephirahOrPath: 'Path 11 (Aleph / Air / Atu 0)'
  },
  {
    id: 'cc_012',
    liberRef: 'The Book of Thoth, Atu I / Liber 777 Path 12',
    topic: 'Path 12: Beth — Atu I: The Magus',
    crowleyTeaching:
      'Hebrew Beth (House, value 2), Planet Mercury, linking Kether to Binah; Tahuti/Hermes juggling Wand, Cup, Sword, and Disk while Cynocephalus the Ape of Thoth distorts every utterance into creative Maya.',
    dillonConnection:
      'Housed in The Citadel’s obsidian spire—the semiotic hinge where silence cracks into language, irony, and winged trickster comedy.',
    sephirahOrPath: 'Path 12 (Beth / Mercury / Atu I)'
  },
  {
    id: 'cc_013',
    liberRef: 'The Book of Thoth, Atu II / Liber 777 Path 13',
    topic: 'Path 13: Gimel — Atu II: The Priestess',
    crowleyTeaching:
      'Hebrew Gimel (Camel, value 3), Planet Moon, linking Kether to Tiphareth straight across the Abyss; Isis/Artemis behind a luminous veil of woven light holding bow and crystal in silent poise.',
    dillonConnection:
      'Curator-Priestess Brenda’s gallery embodies Oswald Wirth’s In Silentio: pure lunar intuition carrying the soul over the Abyss without chatter.',
    sephirahOrPath: 'Path 13 (Gimel / Moon / Atu II)'
  },
  {
    id: 'cc_014',
    liberRef: 'The Book of Thoth, Atu III / Liber 777 Path 14',
    topic: 'Path 14: Daleth — Atu III: The Empress',
    crowleyTeaching:
      'Hebrew Daleth (Door, value 4), Planet Venus, linking Chokmah to Binah; Gate of Heaven, Alchemical Salt, Pelican feeding her young, and Isis/Aphrodite uniting Supernal Wisdom and Understanding in Agape.',
    dillonConnection:
      'The cosmic doorway of effortless fertility—Agape (93) opening like a warm conservatory glasshouse in the middle of a cold night.',
    sephirahOrPath: 'Path 14 (Daleth / Venus / Atu III)'
  },
  {
    id: 'cc_015',
    liberRef: 'The Book of Thoth, Atu IV / Liber AL I:57',
    topic: 'Path 15: Tzaddi — Atu IV: The Emperor',
    crowleyTeaching:
      'Hebrew Tzaddi (Fish-Hook, value 90), Sign Aries, linking Chokmah to Tiphareth; exchanged with Heh per Liber AL I:57 ("Tzaddi is not the Star"), manifesting Alchemical Sulphur, fiery paternal authority, and true sovereign order.',
    dillonConnection:
      'Authentic solar authority—calm, structural, self-commanding—in total comedic contrast to loud gilded towers shouting about "tremendous Trumps."',
    sephirahOrPath: 'Path 15 (Tzaddi / Aries / Atu IV)'
  },
  {
    id: 'cc_016',
    liberRef: 'The Book of Thoth, Atu V / Liber 777 Path 16',
    topic: 'Path 16: Vau — Atu V: The Hierophant',
    crowleyTeaching:
      'Hebrew Vau (Nail, value 6), Sign Taurus, linking Chokmah to Chesed; nails Macrocosm to Microcosm through the Bull of Apis/Osiris, with the dancing Child Horus encased within the Hexagram and Pentagram.',
    dillonConnection:
      'Friar Vau’s thirty-two-foot organ pipes vibrating through St. James Nave—initiating the ear through resonant tone rather than dry dogma.',
    sephirahOrPath: 'Path 16 (Vau / Taurus / Atu V)'
  },
  {
    id: 'cc_017',
    liberRef: 'The Book of Thoth, Atu VI / Liber 777 Path 17',
    topic: 'Path 17: Zain — Atu VI: The Lovers (The Brothers)',
    crowleyTeaching:
      'Hebrew Zain (Sword, value 7), Sign Gemini, linking Binah to Tiphareth; depicts the Alchemical Marriage of the Red King and White Queen officiated by the hooded Hermit beneath the Orphic Egg and Cupid’s arrows.',
    dillonConnection:
      'Analysis (Zain the Sword) serving synthesis (Love)—proving intellectual clarity and deep affection are twin brothers, never enemies.',
    sephirahOrPath: 'Path 17 (Zain / Gemini / Atu VI)'
  },
  {
    id: 'cc_018',
    liberRef: 'The Book of Thoth, Atu VII / Liber 777 Path 18',
    topic: 'Path 18: Cheth — Atu VII: The Chariot',
    crowleyTeaching:
      'Hebrew Cheth (Fence/Enclosure, value 8; spelled in full ChITh = 418 = ABRAHADABRA), Sign Cancer, linking Binah to Geburah; the armoured Charioteer bears the Sangraal drawn by four Kerubic sphinxes.',
    dillonConnection:
      'A walking sanctuary carrying the Grail calmly through Toronno’s crimson flood—protecting the inner flame without shutting out the world.',
    sephirahOrPath: 'Path 18 (Cheth / Cancer / Atu VII)'
  },
  {
    id: 'cc_019',
    liberRef: 'The Book of Thoth, Atu XI / Liber 777 Path 19',
    topic: 'Path 19: Teth — Atu XI: Lust',
    crowleyTeaching:
      'Hebrew Teth (Serpent, value 9), Sign Leo, linking Chesed to Geburah; renumbered XI and renamed Lust from old-Aeon "Strength"—Babalon rides the seven-headed Lion-Serpent raising the flaming Grail of creative joy.',
    dillonConnection:
      'Knee-Ache’s Amor Fati in blazing crimson—abandoning timid repression to ride existence’s fiercest vitality with open hands.',
    sephirahOrPath: 'Path 19 (Teth / Leo / Atu XI)'
  },
  {
    id: 'cc_020',
    liberRef: 'The Book of Thoth, Atu IX / Liber 777 Path 20',
    topic: 'Path 20: Yod — Atu IX: The Hermit',
    crowleyTeaching:
      'Hebrew Yod (Hand, value 10), Sign Virgo, linking Chesed to Tiphareth; the solitary spermatozoon of Divine Light carrying the solar lantern, wheat of Demeter, Orphic Egg, and three-headed Cerberus tamed.',
    dillonConnection:
      'Herr Zarathustra descending Philosopher’s Walk with a quiet lamp—showing solitude is a furnace for kindness, never bitter isolation.',
    sephirahOrPath: 'Path 20 (Yod / Virgo / Atu IX)'
  },
  {
    id: 'cc_021',
    liberRef: 'The Book of Thoth, Atu X / Liber 777 Path 21',
    topic: 'Path 21: Kaph — Atu X: Fortune',
    crowleyTeaching:
      'Hebrew Kaph (Palm, value 20), Planet Jupiter, linking Chesed to Netzach; the ten-spoked Wheel of Samsara governed by the Three Hindu Gunas—Sphinx (Sattva), Hermanubis (Rajas), and Typhon (Tamas).',
    dillonConnection:
      'Knee-Ache’s Eternal Recurrence spinning above Bay Street—teaching the tailor to stand calmly at the still hub while fortunes turn.',
    sephirahOrPath: 'Path 21 (Kaph / Jupiter / Atu X)'
  },
  {
    id: 'cc_022',
    liberRef: 'The Book of Thoth, Atu VIII / Liber 777 Path 22',
    topic: 'Path 22: Lamed — Atu VIII: Adjustment',
    crowleyTeaching:
      'Hebrew Lamed (Ox-Goad, value 30), Sign Libra, linking Geburah to Tiphareth; Venus with Saturn exalted, Ma’at balancing on tiptoe with the Sword of Equilibrium—the feminine partner of 0 The Fool (AL = 31).',
    dillonConnection:
      'Justice Ma’at’s Osgoode Hall scales: unsentimental cosmic poise where every force answers its mirror image until illusions dissolve.',
    sephirahOrPath: 'Path 22 (Lamed / Libra / Atu VIII)'
  },
  {
    id: 'cc_023',
    liberRef: 'The Book of Thoth, Atu XII / Liber 777 Path 23',
    topic: 'Path 23: Mem — Atu XII: The Hanged Man',
    crowleyTeaching:
      'Hebrew Mem (Water, value 40), Element Water, linking Geburah to Hod; represents the Old-Aeon Dying God formula of Osiris drowned in the depths—now transmuted in the Aeon of Horus from suffering into surrendered insight.',
    dillonConnection:
      'Like Dr. Mesmer-Eyes’s lucid magnetic inversion—seeing the familiar world upside down so stale habits lose their hypnotic grip.',
    sephirahOrPath: 'Path 23 (Mem / Water / Atu XII)'
  },
  {
    id: 'cc_024',
    liberRef: 'The Book of Thoth, Atu XIII / Liber 777 Path 24',
    topic: 'Path 24: Nun — Atu XIII: Death',
    crowleyTeaching:
      'Hebrew Nun (Fish, value 50), Sign Scorpio, linking Tiphareth to Netzach; alchemical Putrefaction depicted through the Scorpion–Serpent–Eagle triad—the dancing skeleton sweeps away dead husks to liberate fresh bubbles of life.',
    dillonConnection:
      'Clearing away every exhausted version of oneself so mourning turns gently into transformation rather than clinging to dust.',
    sephirahOrPath: 'Path 24 (Nun / Scorpio / Atu XIII)'
  },
  {
    id: 'cc_025',
    liberRef: 'The Book of Thoth, Atu XIV / Liber 777 Path 25',
    topic: 'Path 25: Samekh — Atu XIV: Art',
    crowleyTeaching:
      'Hebrew Samekh (Prop, value 60), Sign Sagittarius, linking Tiphareth to Yesod; consummates Atu VI’s marriage inside the fiery cauldron of V.I.T.R.I.O.L., fusing Red Lion and White Eagle beneath the rainbow Qesheth.',
    dillonConnection:
      'Ignis the Tax-Exempt Dragon’s Distillery Crucible—proving true Temperance is never weak tea, but bold reconciliation of fire and water.',
    sephirahOrPath: 'Path 25 (Samekh / Sagittarius / Atu XIV)'
  },
  {
    id: 'cc_026',
    liberRef: 'The Book of Thoth, Atu XV / Liber 777 Path 26',
    topic: 'Path 26: Ayin — Atu XV: The Devil',
    crowleyTeaching:
      'Hebrew Ayin (Eye, value 70), Sign Capricorn, linking Tiphareth to Hod; Pan/Baphomet as creative mirth and indomitable mountain-goat energy ascending from dark earth with third eye blazing and Caduceus erect.',
    dillonConnection:
      'Barnaby’s Yonge-Dundas horns laughing at solemn hypocrites—creative drive refusing to apologize for its electric vitality.',
    sephirahOrPath: 'Path 26 (Ayin / Capricorn / Atu XV)'
  },
  {
    id: 'cc_027',
    liberRef: 'The Book of Thoth, Atu XVI / Liber 777 Path 27',
    topic: 'Path 27: Peh — Atu XVI: The Tower (War)',
    crowleyTeaching:
      'Hebrew Peh (Mouth, value 80), Planet Mars, linking Netzach to Hod; the Eye of Shiva opens to blast away the claustrophobic ego-fortress while the Dove (Will to Live) and Serpent (Will to Die) shine intact.',
    dillonConnection:
      'The cathartic crack in stale illusions—knocking down cramped brick cages so fresh air and honest sight can flood back in.',
    sephirahOrPath: 'Path 27 (Peh / Mars / Atu XVI)'
  },
  {
    id: 'cc_028',
    liberRef: 'The Book of Thoth, Atu XVII / Liber AL I:57',
    topic: 'Path 28: Heh — Atu XVII: The Star',
    crowleyTeaching:
      'Hebrew Heh (Window, value 5), Sign Aquarius, linking Netzach to Yesod; restored to Heh per AL I:57, depicting Nuit pouring spiral energy from golden and silver cups beneath the seven-pointed Star of Babalon.',
    dillonConnection:
      'Pure non-obstruction between phenomena—Nuit’s cosmic magnetism pouring freely through window-glass without keeping a tally.',
    sephirahOrPath: 'Path 28 (Heh / Aquarius / Atu XVII)'
  },
  {
    id: 'cc_029',
    liberRef: 'The Book of Thoth, Atu XVIII / Liber 777 Path 29',
    topic: 'Path 29: Qoph — Atu XVIII: The Moon',
    crowleyTeaching:
      'Hebrew Qoph (Back of the Head, value 100), Sign Pisces, linking Netzach to Malkuth; Khephra the midnight scarab carries the hidden sun through the Duat past twin Anubis jackals and shadowy illusion-towers.',
    dillonConnection:
      'Vespera’s crimson Lower Don canal—Neumann’s Night Sea Journey proving dawn is already gestating inside the deepest dark.',
    sephirahOrPath: 'Path 29 (Qoph / Pisces / Atu XVIII)'
  },
  {
    id: 'cc_030',
    liberRef: 'The Book of Thoth, Atu XIX / Liber 777 Path 30',
    topic: 'Path 30: Resh — Atu XIX: The Sun',
    crowleyTeaching:
      'Hebrew Resh (Head, value 200), Planet Sun, linking Hod to Yesod; Heru-ra-ha’s liberated noon splendour as twin winged children dance freely atop the green mound outside the old restrictive wall.',
    dillonConnection:
      'The sunlit Toronno morning waiting beyond the burning finale—innocent joy freed from twelve-hour shadows.',
    sephirahOrPath: 'Path 30 (Resh / Sun / Atu XIX)'
  },
  {
    id: 'cc_031',
    liberRef: 'The Book of Thoth, Atu XX / Liber 777 Path 31',
    topic: 'Path 31: Shin — Atu XX: The Aeon',
    crowleyTeaching:
      'Hebrew Shin (Tooth, value 300), Element Fire/Spirit, linking Hod to Malkuth; replaces medieval Last Judgment with the Stele of Revealing—Nuit, Hadit, Ra-Hoor-Khuit, and transparent Hoor-paar-kraat heralding the Aeon of Horus.',
    dillonConnection:
      'Yuri Lotman’s cultural explosion at cosmic scale—an entire civilization turning a fresh page from guilt to luminous responsibility.',
    sephirahOrPath: 'Path 31 (Shin / Fire-Spirit / Atu XX)'
  },
  {
    id: 'cc_032',
    liberRef: 'The Book of Thoth, Atu XXI / Liber 777 Path 32',
    topic: 'Path 32: Tau — Atu XXI: The Universe',
    crowleyTeaching:
      'Hebrew Tau (Cross, value 400), Planet Saturn / Element Earth, linking Yesod to Malkuth; the dancing virgin with Serpent encircled by the 72-fold zodiacal oval and Four Kerubim completes the Great Work in matter.',
    dillonConnection:
      'Dillon’s very first card in the Spadina sweatshop—the Uroboric ring turning leaden overtime into the starting step of ascent.',
    sephirahOrPath: 'Path 32 (Tau / Saturn-Earth / Atu XXI)'
  },

  // === III. THE THIRTY AETHYRS OF LIBER 418 (THE VISION AND THE VOICE) (33–62) ===
  {
    id: 'cc_033',
    liberRef: 'Liber 418, 30th Aethyr',
    topic: '30th Aethyr: TEX — Threshold of the Four Watchtowers',
    crowleyTeaching:
      'First Aethyr scried by Crowley in Mexico (1900); anchors the Enochian ascent in Malkuth’s fourfold elemental wheel, revealing how earthly matter reflects the entire cosmic temple.',
    dillonConnection:
      'Stepping off the Spadina curb into ankle-deep red water and realizing ordinary pavement is already an Enochian Watchtower.',
    sephirahOrPath: '30th Aethyr: TEX (Malkuth)'
  },
  {
    id: 'cc_034',
    liberRef: 'Liber 418, 29th Aethyr',
    topic: '29th Aethyr: RII — The Veiled Angels of Heaven',
    crowleyTeaching:
      'Scried in Mexico (1900); presents luminous angelic hierarchies veiled in mercy and awe, preparing the seer’s sight to endure radiance without collapsing into passive worship.',
    dillonConnection:
      'Like Oswald Wirth’s In Silentio—learning to gaze steadily at splendour without babbling or shrinking.',
    sephirahOrPath: '29th Aethyr: RII'
  },
  {
    id: 'cc_035',
    liberRef: 'Liber 418, 28th Aethyr',
    topic: '28th Aethyr: BAG — Equilibrium of Rose and Cross',
    crowleyTeaching:
      'Opens the 1909 Algerian desert cycle with Victor Neuburg; explores doubt transmuted into balanced poise, where the angel teaches that opposing truths interlock like the Rose upon the Cross.',
    dillonConnection:
      'A reminder to Dillon that melancholic doubt isn’t failure—it’s the tuning fork checking whether one’s devotion rings true.',
    sephirahOrPath: '28th Aethyr: BAG'
  },
  {
    id: 'cc_036',
    liberRef: 'Liber 418, 27th Aethyr',
    topic: '27th Aethyr: ZAA — The Fiery Whirlwind of Purification',
    crowleyTeaching:
      'Reveals a fierce seraphic wind sweeping aside half-hearted spiritual poses, demanding total honesty of Will before ascending deeper into the Enochian skies.',
    dillonConnection:
      'The cold harbour gale blowing off Lake Aleister that strips away polite excuses and wakes the blood.',
    sephirahOrPath: '27th Aethyr: ZAA'
  },
  {
    id: 'cc_037',
    liberRef: 'Liber 418, 26th Aethyr',
    topic: '26th Aethyr: DES — The Temple of Pillars and Dark Fire',
    crowleyTeaching:
      'Confronts the seer with austere pillars piercing starry gloom, testing whether the aspirant can distinguish genuine inner fortitude from theatrical vanity.',
    dillonConnection:
      'Walking between Osgoode Hall’s dark colonnades at midnight—no spotlight, no applause, only quiet integrity.',
    sephirahOrPath: '26th Aethyr: DES'
  },
  {
    id: 'cc_038',
    liberRef: 'Liber 418, 25th Aethyr',
    topic: '25th Aethyr: VTI — The White Eagle & Twin Pillars',
    crowleyTeaching:
      'Unveils a great white eagle between twin temple pillars, warning how the unsteadied Astral Light refracts one True Will into warring petty whims unless aligned with the central solar shaft.',
    dillonConnection:
      'Appears between the twin towers of St. James Nave, reminding Dillon to keep one steady orbit rather than chasing six contradictory whims.',
    sephirahOrPath: '25th Aethyr: VTI'
  },
  {
    id: 'cc_039',
    liberRef: 'Liber 418, 24th Aethyr',
    topic: '24th Aethyr: NIA — Silver Mirages of the Lunar Sphere',
    crowleyTeaching:
      'Traverses Yesod-like nocturnal reflections where unexamined fears breed spectral mirages, illustrating why Liber O insists on testing every astral vision with Qabalistic rigor.',
    dillonConnection:
      'Baron du Pot-Kettle’s charcoal mirror meeting Vespera’s foggy Lower Don—keep your lantern steady and the phantoms bow.',
    sephirahOrPath: '24th Aethyr: NIA'
  },
  {
    id: 'cc_040',
    liberRef: 'Liber 418, 23rd Aethyr',
    topic: '23rd Aethyr: TOR — The Twin Currents and Flaming Sword',
    crowleyTeaching:
      'Displays alternating lightning currents of mercy and severity guarded by a fiery blade, teaching that ascent requires harmonizing opposite forces rather than fleeing tension.',
    dillonConnection:
      'Pure Heraclitean bow-and-lyre equilibrium—friction turned into lift.',
    sephirahOrPath: '23rd Aethyr: TOR'
  },
  {
    id: 'cc_041',
    liberRef: 'Liber 418, 22nd Aethyr',
    topic: '22nd Aethyr: LIN — The Starry Web of Living Letters',
    crowleyTeaching:
      'Unfolds a dazzling azure lattice woven of fiery Hebrew and Enochian letters—declaring that all phenomena are readable script within the book of the universe.',
    dillonConnection:
      'Yuri Lotman’s semiosphere lifted into heaven—every brick, puddle, and plucked drumstick spelling a hidden verse.',
    sephirahOrPath: '22nd Aethyr: LIN'
  },
  {
    id: 'cc_042',
    liberRef: 'Liber 418, 21st Aethyr',
    topic: '21st Aethyr: ASP — The Whirlwind Stripping False Speech',
    crowleyTeaching:
      'A tempest of razor-clear Air tears away pompous jargon and empty rhetoric, leaving only speech rooted in direct lived perception.',
    dillonConnection:
      'Exactly what happens every time a Toronno NPC interrupts Dillon’s five-clause lecture with one devastatingly funny sentence.',
    sephirahOrPath: '21st Aethyr: ASP'
  },
  {
    id: 'cc_043',
    liberRef: 'Liber 418, 20th Aethyr',
    topic: '20th Aethyr: KHR — The Revolving Blazing Wheel',
    crowleyTeaching:
      'Reveals the blazing Ophanim Wheel of Fortune and Ezekiel’s Chariot revolving in dazzling geometric motion—showing Karma and True Will interlocking like precision gears.',
    dillonConnection:
      'Atu X Fortune set ablaze—Knee-Ache’s wheel rolling out of its own center without squeaking.',
    sephirahOrPath: '20th Aethyr: KHR'
  },
  {
    id: 'cc_044',
    liberRef: 'Liber 418, 19th Aethyr',
    topic: '19th Aethyr: POP — Inversion of Identity & Mutual Consumption',
    crowleyTeaching:
      'Confronts the seer with dizzying paradoxes of identity and mutual consumption—child becomes mother, eater becomes eaten—breaking the ego’s rigid grammatical boundaries before the higher ordeals begin.',
    dillonConnection:
      'Echoes Kensington Market’s labyrinth of crates, where every tidy category flips upside down before breakfast.',
    sephirahOrPath: '19th Aethyr: POP'
  },
  {
    id: 'cc_045',
    liberRef: 'Liber 418, 18th Aethyr',
    topic: '18th Aethyr: ZEN — Sacraments of the Babe of the Abyss',
    crowleyTeaching:
      'Presents a fair youth administering the mysterious sacraments of labour, wit, sin, and death—preparing the aspirant as the Babe of the Abyss who surrenders every hoarded spiritual medal.',
    dillonConnection:
      'Labour, wit, sin, and death—standing upright on a twelve-hour shift without turning bitter or hoarding vanity.',
    sephirahOrPath: '18th Aethyr: ZEN'
  },
  {
    id: 'cc_046',
    liberRef: 'Liber 418, 17th Aethyr',
    topic: '17th Aethyr: TAN — The Scales of Cosmic Adjustment',
    crowleyTeaching:
      'Reveals the crystalline Scales and upright Sword of Libra/Lamed, affirming that cosmic equilibrium answers every action with mathematical grace rather than moralistic vengeance.',
    dillonConnection:
      'Justice Ma’at’s quiet feather weighing a tired heart and finding it wonderfully light.',
    sephirahOrPath: '17th Aethyr: TAN'
  },
  {
    id: 'cc_047',
    liberRef: 'Liber 418, 16th Aethyr',
    topic: '16th Aethyr: LEA — The Crowned Virgin Upon the Bull',
    crowleyTeaching:
      'Presents a crowned virgin riding a bull amid images of patient husbandry and earthly endurance, weaving Taurus, Virgo, and Libra into quiet consecration of daily labour to the Great Work.',
    dillonConnection:
      'Holiness wearing sturdy boots—turning patient daily craft into the marriage of earth and stars.',
    sephirahOrPath: '16th Aethyr: LEA'
  },
  {
    id: 'cc_048',
    liberRef: 'Liber 418, 15th Aethyr',
    topic: '15th Aethyr: OXO — The Ecstatic Dancer of Harmony',
    crowleyTeaching:
      'Celebrates rhythmic joy and supple movement dissolving wooden asceticism—showing that holiness dances rather than sulks.',
    dillonConnection:
      'Zarathustra demanding one brisk polka step in muddy Spadina boots before another word of metaphysics.',
    sephirahOrPath: '15th Aethyr: OXO'
  },
  {
    id: 'cc_049',
    liberRef: 'Liber 418, 14th Aethyr',
    topic: '14th Aethyr: VTA (UTA) — The City of the Pyramids under N.O.X.',
    crowleyTeaching:
      'Pierces the dark splendour of Binah beneath the Night of Pan (N.O.X.), contrasting the selfish "Black Brothers" who hoard ego against the Masters who pour themselves out into the Great Sea.',
    dillonConnection:
      'Apophatic Christian darkness meeting Egyptian pyramid-silence—surrendering small pride to belong to the stars.',
    sephirahOrPath: '14th Aethyr: VTA (Binah)'
  },
  {
    id: 'cc_050',
    liberRef: 'Liber 418, 13th Aethyr',
    topic: '13th Aethyr: ZIM — The Garden of Nemo',
    crowleyTeaching:
      'Introduces Nemo ("No-Man"), the Magister Templi who tends a luminous garden of souls in complete anonymity—creating beauty without stamping his personal name on a single flower.',
    dillonConnection:
      'The anti-braggart ideal: tending a quiet mysticism bookstore because people need light, never to slap gilded letters on a skyscraper.',
    sephirahOrPath: '13th Aethyr: ZIM (Binah)'
  },
  {
    id: 'cc_051',
    liberRef: 'Liber 418, 12th Aethyr',
    topic: '12th Aethyr: LOE — Babalon & the Cup of the Stolistes',
    crowleyTeaching:
      'Beholds the Chariot of Babalon and the golden Cup of the Stolistes holding the blood of every Saint who poured out all personal attachment without reserve into Binah’s Great Sea.',
    dillonConnection:
      'Madame Babalon’s Queen West invitation: pour grief, laughter, and wool lint alike into the Grail until nothing cramped remains.',
    sephirahOrPath: '12th Aethyr: LOE (Binah)'
  },
  {
    id: 'cc_052',
    liberRef: 'Liber 418, 11th Aethyr',
    topic: '11th Aethyr: ICH (IKH) — The Frontier Wall Before the Abyss',
    crowleyTeaching:
      'Stands at the sheer cliff-edge bordering the Abyss, where the guardian angel warns that ordinary conceptual speech breaks apart beyond this parapet.',
    dillonConnection:
      'The hush just before stepping out onto an icy parapet—where cleverness ends and honest courage begins.',
    sephirahOrPath: '11th Aethyr: ICH (Threshold of the Abyss)'
  },
  {
    id: 'cc_053',
    liberRef: 'Liber 418, 10th Aethyr',
    topic: '10th Aethyr: ZAX — The Abyss & Choronzon (333)',
    crowleyTeaching:
      'Scried near Bou-Saâda in December 1909 with Victor Neuburg; manifests Choronzon (333), the howling demon of dispersion ("for we are many"), whose incoherent chatter shreds any ego that refuses to dissolve.',
    dillonConnection:
      'The dark twin of Atu I’s Logos—what happens when speech loses both Will and Silence and becomes manic, unanchored noise.',
    sephirahOrPath: '10th Aethyr: ZAX (Daath / The Abyss)'
  },
  {
    id: 'cc_054',
    liberRef: 'Liber 418, 9th Aethyr',
    topic: '9th Aethyr: ZIP — The Virgin Daughter of the King',
    crowleyTeaching:
      'Crosses beyond Choronzon into pristine Supernal clarity, revealing the Virgin Daughter whose unblemished receptivity mirrors the radiant influx of the Supernal Triad.',
    dillonConnection:
      'Like the Princess of Disks awakening on the far side of exhaustion—innocent, receptive, and pregnant with morning.',
    sephirahOrPath: '9th Aethyr: ZIP (Supernal Threshold)'
  },
  {
    id: 'cc_055',
    liberRef: 'Liber 418, 8th Aethyr',
    topic: '8th Aethyr: ZID — The Vision of the Angel of the 8th Aethyr',
    crowleyTeaching:
      'Unfolds the dazzling solar-mercurial radiance of the Angel of the 8th Aethyr, illuminating the cosmic splendor of the Holy Guardian Angel reflected above the Abyss.',
    dillonConnection:
      'A sudden shaft of gold piercing Toronno’s night clouds—reminding a weary tailor that his truest companion walks beside him.',
    sephirahOrPath: '8th Aethyr: ZID (Supernal Solar Current)'
  },
  {
    id: 'cc_056',
    liberRef: 'Liber 418, 7th Aethyr',
    topic: '7th Aethyr: DEO — The Sevenfold Choir of Binah',
    crowleyTeaching:
      'Winged seraphs sing sevenfold crystalline harmonies—the mathematical music of Binah, called both the Sea of Sorrow and the Great Mother—demonstrating that grief and rapture are two faces of one lucid Understanding.',
    dillonConnection:
      'Pure Huayan shishi wu’ai—sorrow and rapture harmonizing in St. James’s vaulted stillness.',
    sephirahOrPath: '7th Aethyr: DEO (Binah)'
  },
  {
    id: 'cc_057',
    liberRef: 'Liber 418, 6th Aethyr',
    topic: '6th Aethyr: MAZ — Fixed Mercury & the Angel Av',
    crowleyTeaching:
      'The great Angel Av displays emblems of Sulphur, the Pentagram, and the whirling solar cross before revealing Fixed Mercury poised upon the crescent Moon amidst spinning galaxies—the creative Word bridging Chokmah and Binah.',
    dillonConnection:
      'Daoist wu-wei poised calmly on a shifting crescent Moon above the Star-Cistern.',
    sephirahOrPath: '6th Aethyr: MAZ (Chokmah–Binah)'
  },
  {
    id: 'cc_058',
    liberRef: 'Liber 418, 5th Aethyr',
    topic: '5th Aethyr: LIT — Avenue of Diamond Pylons & Isis-Hathor',
    crowleyTeaching:
      'Opens an avenue of diamond pylons revealing the horned lunar face of Isis-Hathor with Horus, leading to a circular hall where silent guardians hold the four Magical Weapons while making the Sign of Silence of Hoor-paar-kraat.',
    dillonConnection:
      'All four Magical Weapons held in utter stillness—illustrating Liber AL I:44 delivered from frantic haste.',
    sephirahOrPath: '5th Aethyr: LIT'
  },
  {
    id: 'cc_059',
    liberRef: 'Liber 418, 4th Aethyr',
    topic: '4th Aethyr: PAZ — Marriage of Chaos & Babalon',
    crowleyTeaching:
      'Unveils the Vision of the Demiurge, the Hierophant, and the Supernal marriage of Chaos and Babalon—proving that "Love under will" above the Abyss is ceaseless, ecstatic self-giving rather than petty autocracy.',
    dillonConnection:
      'The bright burning climax where gothic Toronno sheds its damp crimson brick and wakes into clear sunlight.',
    sephirahOrPath: '4th Aethyr: PAZ (Chokmah–Binah)'
  },
  {
    id: 'cc_060',
    liberRef: 'Liber 418, 3rd Aethyr',
    topic: '3rd Aethyr: ZOM — The Three Great Delusions & Emerald Snake',
    crowleyTeaching:
      'Also printed as ZON, ZOM beholds a minute solar point ringed by the Emerald Snake and Maat in the Palace of 280 Judgments, proclaiming the Three Great Delusions springing from Kether itself: "Aleph is madness, and Beth is falsehood, and Gimel is glamour."',
    dillonConnection:
      'Erich Neumann’s cosmic Uroboros beheld from above—keeping even sublime philosophy humble.',
    sephirahOrPath: '3rd Aethyr: ZOM (Supernal Triad)'
  },
  {
    id: 'cc_061',
    liberRef: 'Liber 418, 2nd Aethyr',
    topic: '2nd Aethyr: ARN — Our Lady Babalon & the Beast (156)',
    crowleyTeaching:
      'Dedicated to Our Lady Babalon (ΒΑΒΑΛΟΝ = 156) riding the Scarlet Beast, the Ark, and the Eye of Shiva; all phenomenal forms are burned clean in the ecstatic, selfless radiance of the Crimson Goddess.',
    dillonConnection:
      'The courage of Queen West’s crimson radiance—pouring everything cleanly into Babalon’s Cup.',
    sephirahOrPath: '2nd Aethyr: ARN (Chokmah–Kether Threshold)'
  },
  {
    id: 'cc_062',
    liberRef: 'Liber 418, 1st Aethyr',
    topic: '1st Aethyr: LIL — The Crown of Nuit and Horus',
    crowleyTeaching:
      'The supreme First Aethyr crowning Liber 418 in Kether: infinite starry Nuit embracing the Child Horus, where 0 = 2 resolves into effortless, radiant bliss.',
    dillonConnection:
      'The dawn after 0 The Fool—when every lost card, every interrupted sentence, and every wet mile through red liquid turns to gold.',
    sephirahOrPath: '1st Aethyr: LIL (Kether)'
  },

  // === IV. KEY CHAPTERS (ΚΕΦΑΛΗ) OF THE BOOK OF LIES (LIBER 333) (63–74) ===
  {
    id: 'cc_063',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 0',
    topic: 'Chapter 0: The Ante-Primal Triad (Naught)',
    crowleyTeaching:
      'Opens with the Ante-Primal Triad (! * ?) — exclamation, star, and question — pointing straight to Ain, Ain Soph, and Ain Soph Aur prior to the first vibration of Kether.',
    dillonConnection:
      'Apophatic Christian mysticism compressed into punctuation—reminding Dillon that silence comes before every footnote.',
    sephirahOrPath: 'Ain Soph Aur / Kether'
  },
  {
    id: 'cc_064',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 1',
    topic: 'Chapter 1: The Sabbath of the Goat',
    crowleyTeaching:
      'Celebrates "O! the heart of N.O.X., the Night of Pan"—pairing the ecstatic goat-god of Ayin/Capricorn with silent abyssal darkness where finite ego dissolves into All.',
    dillonConnection:
      'Links Barnaby’s laughing Pan-horns on Yonge Street directly to the deepest mystical stillness of Binah.',
    sephirahOrPath: 'Path 26 (Ayin) & Binah (N.O.X.)'
  },
  {
    id: 'cc_065',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 3',
    topic: 'Chapter 3: The Oyster (The One and the Many in Binah)',
    crowleyTeaching:
      'Celebrates Binah (3) and the pearl forged from grit: "The Many is as adorable to the One as the One is to the Many ... The All, thus interwoven of These, is Bliss. Naught is beyond Bliss."',
    dillonConnection:
      'Turns the aching split between solitude and crowd into Binah’s pearl—understanding that every irritation can ripen into quiet bliss.',
    sephirahOrPath: 'Sephirah 3: Binah / Path 13 (Gimel)'
  },
  {
    id: 'cc_066',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 4',
    topic: 'Chapter 4: Peaches (Soft Overcomes Hard)',
    crowleyTeaching:
      'Echoes the Dao De Jing: "Soft and hollow, how thou dost overcome the hard and full!"—celebrating supple receptivity over brittle, tense aggression.',
    dillonConnection:
      'Pure Daoist wu-wei inside Thelema—showing why gentle persistence outlasts Foreman Malachi’s rigid punch-clock.',
    sephirahOrPath: 'Sephirah 3: Binah / Path 14 (Daleth)'
  },
  {
    id: 'cc_067',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 11',
    topic: 'Chapter 11: The Glow-Worm (Nuit & Hadit)',
    crowleyTeaching:
      'Illustrates the union of infinite space (Nuit) and the infinitesimal glowing point (Hadit)—even the humblest spark in dark grass mirrors the central mystery of the cosmos.',
    dillonConnection:
      'A pale ember floating beneath the Lower Don viaduct—reminding Dillon of Ewk and the tenderness hidden inside dark nights.',
    sephirahOrPath: 'Kether–Malkuth Axis (Nuit / Hadit)'
  },
  {
    id: 'cc_068',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 21',
    topic: 'Chapter 21: The Blind Webster (Atu XXI & Creative Adoration)',
    crowleyTeaching:
      'Numbered 21 (Atu XXI The Universe / Tau and Eheieh = 21), proclaiming: "It is not necessary to understand; it is enough to adore. The god may be of clay: adore him; he becomes GOD"—celebrating fearless creation even inside a blind, fatal universe.',
    dillonConnection:
      'Turns ordinary Spadina craft into quiet devotion: even a humble stitched garment or clay teacup becomes sacred the moment you treat it with wholehearted care.',
    sephirahOrPath: 'Path 32 (Tau / Atu XXI) & Eheieh (21)'
  },
  {
    id: 'cc_069',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 25',
    topic: 'Chapter 25: The Star Ruby (New-Aeon Pentagram)',
    crowleyTeaching:
      'Crowley’s Thelemic replacement for the Lesser Banishing Ritual of the Pentagram—invoking Chaos, Babalon, Eros, and Psyche across the four quarters with "Apo Pantos Kakodaimonos!"',
    dillonConnection:
      'Dr. Jung-Quack’s preferred method for clearing bad vibes—and overly analytical pigeons—out of Kensington Market.',
    sephirahOrPath: 'Four Elements / Malkuth–Yesod'
  },
  {
    id: 'cc_070',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 36',
    topic: 'Chapter 36: The Star Sapphire (New-Aeon Hexagram)',
    crowleyTeaching:
      'Replaces the Golden Dawn Hexagram ritual with a compact formula of the Rosy Cross and the Pater et Mater Unus Deus ARARITA, uniting masculine and feminine planetary currents.',
    dillonConnection:
      'A pocket-sized ritual of solar-lunar harmony—aligning inner polarities before stepping into crowded downtown streets.',
    sephirahOrPath: 'Sephirah 6: Tiphareth (Hexagram)'
  },
  {
    id: 'cc_071',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 44',
    topic: 'Chapter 44: The Mass of the Phoenix',
    crowleyTeaching:
      'A brief daily Eucharistic ritual of solar rebirth performed at sunset, uniting Egyptian Ra, fiery calcination, and self-offering in the Cakes of Light.',
    dillonConnection:
      'Ignis the Dragon’s favorite liturgy—burning yesterday’s soot into radiant renewal without needing a gloomy cathedral.',
    sephirahOrPath: 'Path 30 (Resh) & Path 31 (Shin)'
  },
  {
    id: 'cc_072',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 49',
    topic: 'Chapter 49: Waratah-Blossoms',
    crowleyTeaching:
      'Celebrates sevenfold veils and forty-nine (7²) crimson Waratah-blossoms of intense spiritual passion flowering out of apparent darkness, equating fiery devotion with transmuting ordinary experience into gold.',
    dillonConnection:
      'Finding vibrant crimson beauty even when Toronno’s avenues lie ankle-deep in inexplicable red liquid.',
    sephirahOrPath: 'Sephirah 7: Netzach (7² = 49) / Babalon'
  },
  {
    id: 'cc_073',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 69',
    topic: 'Chapter 69: The Way to Succeed—and the Way to Suck Eggs!',
    crowleyTeaching:
      'Crowley’s famously mischievous pun-laden chapter on sexual-alchemical polarity (Cancer ♋ / Hexagram union) and the reconciliation of opposites—mocking solemn hypocrites while encoding genuine Hermetic balance.',
    dillonConnection:
      'Proves Crowley shares Cynocephalus’s comic streak: if your occult philosophy can’t survive a ridiculous pun, it’s too brittle.',
    sephirahOrPath: 'Path 18 (Cheth / Cancer ♋) & Hexagram Union'
  },
  {
    id: 'cc_074',
    liberRef: 'The Book of Lies (Liber 333), ΚΕΦΑΛΗ 77',
    topic: 'Chapter 77: OZ — The Sublime and Supreme Septenary',
    crowleyTeaching:
      'Concise comedic-mystical shock-chapter ("As it is written: GOATS") tied to Liber OZ (77, Ayin-Zain = Goat/Strength), declaring fundamental human liberty under the Law of Thelema.',
    dillonConnection:
      'Coalbucket’s kind of Zen slap—cutting through twenty pages of pretentious mystification with a single loud goat.',
    sephirahOrPath: 'Path 26 (Ayin) & Path 17 (Zain) / 77'
  },

  // === V. CORE DOCTRINES OF LIBER AL VEL LEGIS (LIBER CCXX) (75–82) ===
  {
    id: 'cc_075',
    liberRef: 'Liber AL vel Legis I:3',
    topic: 'Every Man and Every Woman Is a Star',
    crowleyTeaching:
      'Proclaims the sovereign, irreplaceable trajectory of every conscious being—each star shining from its own unique center without subservience to any external tyrant.',
    dillonConnection:
      'Direct structural twin of Huayan Buddhism’s non-obstruction between phenomena (shishi wu’ai): every jewel reflects every other without colliding.',
    sephirahOrPath: 'Sephirah 2: Chokmah (Sphere of Stars)'
  },
  {
    id: 'cc_076',
    liberRef: 'Liber AL vel Legis I:29',
    topic: 'Divided for Love’s Sake, for the Chance of Union',
    crowleyTeaching:
      'Nuit reveals why unity ever fractures into multiplicity: not because of an ancient cosmic crime or "Fall," but so distinct beings may experience the delight of meeting and reunion.',
    dillonConnection:
      'Turns existential loneliness into tenderness—even missing Ewk belongs to the vast pulse of separation dreaming of reunion.',
    sephirahOrPath: 'Path 14 (Daleth / Empress)'
  },
  {
    id: 'cc_077',
    liberRef: 'Liber AL vel Legis I:40–41',
    topic: 'Do What Thou Wilt & Sin Is Restriction',
    crowleyTeaching:
      'Establishes the foundational Law of the New Aeon ("Do what thou wilt shall be the whole of the Law") and defines Sin not as breaking stale taboos, but as Restriction—obstructing True Will.',
    dillonConnection:
      'Every twelve-hour shift hemmed inside Malachi’s Spadina loft teaches Dillon precisely what Restriction feels like—and why freedom matters.',
    sephirahOrPath: 'Sephirah 6: Tiphareth (True Will)'
  },
  {
    id: 'cc_078',
    liberRef: 'Liber AL vel Legis I:44',
    topic: 'Pure Will, Delivered from the Lust of Result',
    crowleyTeaching:
      'Distinguishes authentic Thelema from grasping ego-desire: "For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect."',
    dillonConnection:
      'Bridges classical Greek Thelema vs. clenched boulema, Daoist wu-wei, and Marquis de Puysé-Gourd’s calm "Believe and Want."',
    sephirahOrPath: 'Sephirah 1: Kether / Path 11 (Aleph)'
  },
  {
    id: 'cc_079',
    liberRef: 'Liber AL vel Legis I:57',
    topic: 'Tzaddi Is Not the Star (The Double Loop)',
    crowleyTeaching:
      'Mandates exchanging Tzaddi and Heh on the Zodiacal attributions—placing Tzaddi (Fish-Hook) on Path 15 (Aries / IV Emperor) and Heh (Window) on Path 28 (Aquarius / XVII Star), forming a symmetrical double figure-eight loop.',
    dillonConnection:
      'The single biggest test of true Thoth scholarship—proof that Crowley’s Tree is a living geometric instrument, not museum nostalgia.',
    sephirahOrPath: 'Path 15 (Tzaddi) & Path 28 (Heh)'
  },
  {
    id: 'cc_080',
    liberRef: 'Liber AL vel Legis II:6',
    topic: 'Hadit: The Flame in Every Heart',
    crowleyTeaching:
      'Hadit declares: "I am the flame that burns in every heart of man, and in the core of every star"—the dimensionless, ever-moving point of subjective experience complementing infinite Nuit.',
    dillonConnection:
      'The warm spark inside Dillon’s chest that keeps him kind and curious even after twelve hours in wet socks.',
    sephirahOrPath: 'Kether–Tiphareth (Hadit / Central Point)'
  },
  {
    id: 'cc_081',
    liberRef: 'Liber AL vel Legis II:9',
    topic: 'Existence Is Pure Joy',
    crowleyTeaching:
      'Rejects world-denying gloom: "Remember all ye that existence is pure joy; that all the sorrows are but as shadows; they pass & are done; but there is that which remains."',
    dillonConnection:
      'Knee-Ache’s Amor Fati sung in Egyptian sunlight—sorrow isn’t denied, merely seen as passing cloud across an enduring sky.',
    sephirahOrPath: 'Path 19 (Teth / Lust) & Path 30 (Resh)'
  },
  {
    id: 'cc_082',
    liberRef: 'Liber AL vel Legis III:1 & III:75',
    topic: 'ABRAHADABRA (418) — Word of the Aeon',
    crowleyTeaching:
      'Eleven-letter Word of the Aeon summing to 418 (Cheth spelled in full, ChITh), uniting the Pentagram (5, Microcosm) and Hexagram (6, Macrocosm) as 5 + 6 = 11—the completion of the Great Work.',
    dillonConnection:
      'The numerical bridge linking a humble Spadina tailor (5) with the blazing starry architecture of Toronno’s Tree (6).',
    sephirahOrPath: 'Path 18 (Cheth = 418) / Great Work'
  },

  // === VI. MAJOR PRACTICAL LIBRI & FORMULAE (83–90) ===
  {
    id: 'cc_083',
    liberRef: 'Liber Resh vel Helios (Liber CC)',
    topic: 'Fourfold Solar Adorations of the Day',
    crowleyTeaching:
      'Directs the aspirant to salute the Sun four times daily—Ra (Dawn, East), Ahathoor (Noon, South), Tum (Sunset, West), and Khephra (Midnight, North)—concluding each with the Silence of Harpocrates.',
    dillonConnection:
      'Re-enchants ordinary clock-time so even a midnight boiler rattle in Spadina becomes a greeting to Khephra pushing the dawn.',
    sephirahOrPath: 'Path 30 (Resh / Sun) & Four Quarters'
  },
  {
    id: 'cc_084',
    liberRef: 'Liber Samekh (Liber DCCC)',
    topic: 'Theurgia Goetia Summa — Congressus cum Daemone',
    crowleyTeaching:
      'Crowley’s Thelemic commentary and ritual adaptation of the Greco-Egyptian Bornless Ritual (PGM V.96–172) for attaining the Knowledge and Conversation of the Holy Guardian Angel.',
    dillonConnection:
      'Acoustic vibration tuning the subtle body like Dr. Mesmer-Eyes’s glass armonica—lifting Yesod’s dream-current straight up Samekh into Tiphareth.',
    sephirahOrPath: 'Path 25 (Samekh: Yesod → Tiphareth)'
  },
  {
    id: 'cc_085',
    liberRef: 'Liber O vel Manus et Sagittae (Liber VI)',
    topic: 'Practical Magick & Skeptical Astral Verification',
    crowleyTeaching:
      'Teaches Pentagram/Hexagram rituals, God-form Assumption, Vibration of Names, and Rising on the Planes while declaring it "immaterial whether these exist or not"—demanding Qabalistic verification of every vision.',
    dillonConnection:
      'Keeps occult exploration cheerful, grounded, and immune to cultish gullibility—perfect antidote to Kensington quackery.',
    sephirahOrPath: 'Sephirah 8: Hod & Sephirah 9: Yesod'
  },
  {
    id: 'cc_086',
    liberRef: 'Liber E vel Exercitiorum (Liber IX)',
    topic: 'Scientific Record, Asana, Pranayama & Dharana',
    crowleyTeaching:
      'Establishes rigorous training in keeping a Magical Diary, mastering physical stillness (Asana), breath control (Pranayama), single-pointed concentration (Dharana), and controlled Tarot clairvoyance tests.',
    dillonConnection:
      'Proves twelve hours on a steady Spadina work-stool can double as Asana practice if you keep your mind calm and diary sharp.',
    sephirahOrPath: 'Sephirah 10: Malkuth → Sephirah 8: Hod'
  },
  {
    id: 'cc_087',
    liberRef: 'Liber V vel Reguli (Liber V)',
    topic: 'The Ritual of the Mark of the Beast',
    crowleyTeaching:
      'Invokes the energies of the Aeon of Horus through the Elevenfold Seal, rotating the magician’s temple around the combined currents of Nuit, Hadit, Ra-Hoor-Khuit, Babalon, and the Beast.',
    dillonConnection:
      'Turns the entire city grid of Toronno into a living magnetic compass revolving around Queen’s Park’s awakening Tree.',
    sephirahOrPath: 'Elevenfold Seal (5 + 6 = 11)'
  },
  {
    id: 'cc_088',
    liberRef: 'Liber XV (Ecclesiae Gnosticae Catholicae Canon Missae)',
    topic: 'The Gnostic Mass — Liturgy of the New Aeon',
    crowleyTeaching:
      'Central public and private ritual of O.T.O., uniting Priest, Priestess, Deacon, and Children around Lance, Grail, and Cakes of Light, affirming "There is no part of me that is not of the Gods."',
    dillonConnection:
      'Fuses Egyptian Book of the Dead Ch. 42 with Christian sacramental poetry—celebrating embodiment instead of apologizing for flesh.',
    sephirahOrPath: 'Sephirah 6: Tiphareth / Whole Tree'
  },
  {
    id: 'cc_089',
    liberRef: 'Magick in Theory and Practice (Book 4, Part III)',
    topic: 'Definition of Magick & the Formula of IAO',
    crowleyTeaching:
      'Defines Magick as "the Science and Art of causing Change to occur in conformity with Will" and unfolds the Formula of IAO (Isis–Apophis–Osiris: Nature, Destruction, Resurrection) perfected in the Aeon of Horus.',
    dillonConnection:
      'Every intentional stitch, kind word, and collected Trump becomes a Magical Act when performed cleanly without wasted grudge.',
    sephirahOrPath: 'Middle Pillar (Malkuth–Tiphareth–Kether)'
  },
  {
    id: 'cc_090',
    liberRef: 'Liber 777 vel Prolegomena Symbolica',
    topic: 'The 32-Scale Architecture of Scientific Illuminism',
    crowleyTeaching:
      'Maps Egyptian, Greek, Hindu, Buddhist, Norse, Qabalistic, astrological, botanical, and magical correspondences across Scales 1–10 (Sephiroth) and 11–32 (Paths) as a universal cross-cultural dictionary.',
    dillonConnection:
      'Yuri Lotman’s multilingual semiosphere bound into tables—allowing Dillon to spot one shimmering thread linking Thebes, Athens, and Spadina.',
    sephirahOrPath: 'All 32 Paths of Wisdom'
  },

  // === VII. BOOK OF THOTH COURTS, MINORS & ESOTERIC SYNTHESIS (91–100) ===
  {
    id: 'cc_091',
    liberRef: 'The Book of Thoth, Court Cards',
    topic: 'The Four Knights — Yod of YHVH (Atziluth / Chokmah)',
    crowleyTeaching:
      'In the Thoth Tarot, mounted Knights replace traditional "Kings"; they represent the Fiery part of each element (Yod), swift, blazing, and explosive—initiating currents with sudden force.',
    dillonConnection:
      'Never call a Thoth Knight a "King"—Dillon would rather wade through three more blocks of red puddles than bungle Chokmah’s cavalry.',
    sephirahOrPath: 'Atziluth / Sephirah 2: Chokmah (Yod)'
  },
  {
    id: 'cc_092',
    liberRef: 'The Book of Thoth, Court Cards',
    topic: 'The Four Queens — Heh of YHVH (Briah / Binah)',
    crowleyTeaching:
      'Throned Queens embody the Watery part of each element (Heh primal), receiving, brooding over, and developing the Knight’s sudden impulse into steady, enduring depth.',
    dillonConnection:
      'Fluid magnetic receptivity—Mesmer-Eyes’s calm basin holding lightning long enough for it to become art.',
    sephirahOrPath: 'Briah / Sephirah 3: Binah (Heh)'
  },
  {
    id: 'cc_093',
    liberRef: 'The Book of Thoth, Court Cards',
    topic: 'The Four Princes — Vau of YHVH (Yetzirah / Tiphareth)',
    crowleyTeaching:
      'Charioted Princes represent the Airy part of each element (Vau), intellectualizing and applying the union of Knight and Queen into active, articulated execution.',
    dillonConnection:
      'Dillon’s own natural tempo when connecting structural dots—brilliant charioteering of ideas, as long as he remembers to breathe.',
    sephirahOrPath: 'Yetzirah / Sephirah 6: Tiphareth (Vau)'
  },
  {
    id: 'cc_094',
    liberRef: 'The Book of Thoth, Court Cards',
    topic: 'The Four Princesses — Heh Final (Assiah / Malkuth)',
    crowleyTeaching:
      'Standing Princesses replace traditional "Pages"; they represent the Earthy crystallization (Heh final) and serve as the "Throne of the Ace," turning completed matter back into the seed of Spirit.',
    dillonConnection:
      'Why the Princess of Disks stands pregnant at the bottom of the Tree—ordinary Assiah quietly incubating the next Aeon.',
    sephirahOrPath: 'Assiah / Sephirah 10: Malkuth (Heh Final)'
  },
  {
    id: 'cc_095',
    liberRef: 'The Book of Thoth, Suit of Disks',
    topic: 'Disks (Never Pentacles!) & the 2 of Disks: Change',
    crowleyTeaching:
      'Crowley renamed Pentacles to Disks—revolving coins and planetary worlds in dynamic Assiah; the 2 of Disks ("Change", Jupiter in Capricorn) depicts the crowned Ouroboros figure-eight teaching that stability is perpetual motion.',
    dillonConnection:
      'Erich Neumann’s Uroboros spinning as cosmic currency—reminding a weary tailor that no gloomy shift stays frozen forever.',
    sephirahOrPath: 'Sephirah 2 (Chokmah) in Assiah'
  },
  {
    id: 'cc_096',
    liberRef: 'The Book of Thoth, The Four Aces',
    topic: 'The Four Aces — Roots of the Four Elements',
    crowleyTeaching:
      'Seated in Kether yet expressing each elemental suit—Wand (Fire), Cup (Water), Sword (Air), Disk (Earth)—each Ace is the indivisible root-seed containing every card of its suit in potentia.',
    dillonConnection:
      'The four toys Brother Tahuti juggles high in The Citadel—four irreducible alphabets spelling out all of lived experience.',
    sephirahOrPath: 'Sephirah 1: Kether (Four Worlds)'
  },
  {
    id: 'cc_097',
    liberRef: 'The Book of Thoth, Tiphareth Minors',
    topic: '6 of Wands (Victory) & 6 of Swords (Science)',
    crowleyTeaching:
      'Attributed to Tiphareth, the 6 of Wands (Jupiter in Leo) displays balanced fiery triumph without arrogance, while the 6 of Swords (Mercury in Aquarius) forms a crisp Rosy Cross of objective scientific synthesis.',
    dillonConnection:
      'The twin spirits of Dillon’s dream bookstore: warm Leo hospitality shelved right beside razor-sharp Aquarian inquiry.',
    sephirahOrPath: 'Sephirah 6: Tiphareth (Wands & Swords)'
  },
  {
    id: 'cc_098',
    liberRef: 'The Book of Thoth, 9 of Cups & 10 of Swords',
    topic: '9 of Cups (Happiness) vs. 10 of Swords (Ruin)',
    crowleyTeaching:
      'The 9 of Cups (Jupiter in Pisces, Yesod) overflows with luminous emotional blessing, whereas the 10 of Swords (Sun in Gemini, Malkuth) shows intellect severed from heart shattering its own blades.',
    dillonConnection:
      'Why Coalbucket’s abrupt Zen slaps save Dillon whenever overthinking starts turning curiosity into 10-of-Swords paralysis.',
    sephirahOrPath: 'Sephirah 9 (Yesod) & Sephirah 10 (Malkuth)'
  },
  {
    id: 'cc_099',
    liberRef: 'The Book of Thoth / Magick Without Tears',
    topic: 'The Formula of 0 = 2 (Nothing Becoming Polarity)',
    crowleyTeaching:
      'Crowley’s supreme mathematical-mystical key: Zero (Ain) cannot manifest as a lonely One without immediately generating its equal and opposite (+1 and −1), whose joyful marriage constantly sums back to Zero.',
    dillonConnection:
      'Explains Atu 0 The Fool, Atu VIII Adjustment, and why grief plus wonder inside a rainy city still add up to whole-hearted peace.',
    sephirahOrPath: 'Path 11 (Aleph / 0) & Path 22 (Lamed)'
  },
  {
    id: 'cc_100',
    liberRef: 'Liber AL I:40, I:57, III:60 / Book of Thoth / In Silentio',
    topic: '93 (Thelema = Agape) & Occult Magnetism',
    crowleyTeaching:
      'In Greek isopsephy both Thelema (Will: 9+5+30+8+40+1) and Agape (Love: 1+3+1+80+8) sum to 93—proving True Will operates through magnetic sympathy and joyous union rather than coercion.',
    dillonConnection:
      'Unites Crowley’s 93, Mesmer-Eyes’s sympathetic fluid, Puysé-Gourd’s calm lucidity, Daoist wu-wei, and Oswald Wirth’s In Silentio into one glowing compass home.',
    sephirahOrPath: 'Whole Tree of Life (93 Current)'
  }
];
