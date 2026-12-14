export interface DillonNpcExchange {
  id: string;
  topicTag: string;
  dillonSpeech: string;
  npcInterrupt: string;
  dillonQuietNote: string;
}

export interface DillonThelemaPreach {
  id: string;
  topic: string;
  dillonPreach: string;
  darronCut: string;
  dirronCut: string;
  duroonCut: string;
  dollonCut: string;
  dellonCut: string;
  dorronCut: string;
  dillonSigh: string;
}

export const DILLON_NPC_EXCHANGES: Record<string, DillonNpcExchange[]> = {
  npc_foreman: [
    {
      id: 'foreman_ex_1',
      topicTag: 'Apophatic Velvet & Sweatshop Labour',
      dillonSpeech:
        'Foreman, I was just realizing that Pseudo-Dionysius’s via negativa maps disturbingly well onto our third-floor cutting tables—we spend twelve hours defining a wizard solely by what his velvet overgarment conceals, which is basically negative theology with a basting stitch—',
      npcInterrupt:
        'Unless negative theology can overcast forty-two storm-proof necromancer hems before the midnight bell, Dillon, kindly return your soul to bobbin station four.',
      dillonQuietNote:
        'Someday I’ll own a dry mysticism bookstore where the only overtime is alphabetizing Rhineland sermons. Until then, back to the dark cloud of itchy wool-blend.'
    },
    {
      id: 'foreman_ex_2',
      topicTag: 'Atu XXI & Saturnian Overtime',
      dillonSpeech:
        'You know, Atu XXI, The Universe, is attributed to Tau and Saturn—the exact planetary ruler of restriction, leaden clocks, and wet boots in Malkuth—so technically every shift I work here on Spadina is an initiation into Assiah if I just refrain from weeping into the lining—',
      npcInterrupt:
        'Salt stains void the Casa Loma warranty, Dillon! Cry on your own dime in the stairwell like the rest of the apprentices.',
      dillonQuietNote:
        'He actually cited the warranty. Honestly, if Saturn ever incorporated a garment loft in downtown Toronno, Malachi would be regional manager.'
    },
    {
      id: 'foreman_ex_3',
      topicTag: 'Semiotics of Wizard Hoods',
      dillonSpeech:
        'Roland Barthes would have a field day with these pointed cloaks, honestly—the hood isn’t even keeping rain off anyone’s head, it’s a pure floating signifier of arcane authority, like gilded lettering on a very loud tower owned by someone who calls every bad deal a Trump—',
      npcInterrupt:
        'I do not pay you three raw drumsticks a week to psychoanalyze silhouettes, boy! Pin the velvet gussets or I’ll deduct five minutes from your next decade!',
      dillonQuietNote:
        'Three unfeathered drumsticks a week and zero dental. Even Franz Mesmer-Eyes couldn’t magnetize this payroll into a living wage.'
    },
    {
      id: 'foreman_ex_4',
      topicTag: 'Ewk & the Missing Cardigan',
      dillonSpeech:
        'Wait—did I leave a dark-green knit cardigan behind the steam press last Tuesday? No, wait, I think Ewk borrowed it before… huh, funny, I remember Ewk laughing at the sleeve length, yet I genuinely can’t recall whether Ewk worked on Spadina or only existed in my lease agreement—',
      npcInterrupt:
        'Nobody named "Ewk" has ever punched my clock, Dillon, and if you keep daydreaming about phantom knitwear you’ll stitch your own thumb to an Archmage’s cuff!',
      dillonQuietNote:
        'He’s right about my thumb, at least. Still, someone definitely smelled like cedar tea and argued with me about Saussure in a green cardigan.'
    },
    {
      id: 'foreman_ex_5',
      topicTag: 'Bookstore Dreams & Thelema',
      dillonSpeech:
        'Crowley wrote in Liber AL I:41 that "The word of Sin is Restriction," which feels wildly personal when I’m hunched under a buzzing fluorescent tube instead of opening a little secondhand mysticism bookstore on Queen West with a kettle and two crooked ladders—',
      npcInterrupt:
        'Your kettle can wait until the next Aeon! Pick up the brass shears before Ignis the Dragon sends another tax-exempt courier demanding extra wingspan!',
      dillonQuietNote:
        'Fair enough—never keep a tax-exempt reptile waiting on bespoke tailoring. Still, a brass bell on a bookshop door sounds awfully nice right now.'
    }
  ],

  npc_tahuti: [
    {
      id: 'tahuti_ex_1',
      topicTag: 'Umberto Eco & the Lying Logos',
      dillonSpeech:
        'Brother Tahuti, it just hit me like lightning: Umberto Eco defined semiotics as the discipline studying everything that can be used in order to lie, which explains why Atu I, The Magus—Beth, Mercury—is simultaneously the creative Word of Kether and the cosmic trickster juggling—',
      npcInterrupt:
        'Enough footnotes, tailor—Cynocephalus is already trying to eat your shoelace! If you explain the joke of Mercury aloud, the baboon has to rewrite the whole observation deck.',
      dillonQuietNote:
        'The baboon did just untie my left boot and salute me with a golden stylus. Honestly, better feedback than I got in my U of T undergrad.'
    },
    {
      id: 'tahuti_ex_2',
      topicTag: 'Four Implements & Four Worlds',
      dillonSpeech:
        'Look how neatly the four toys you’re juggling map the entire Qabalistic stack: Wand for Atziluth and the Knights, Cup for Briah and the Queens, Sword for Yetzirah and the Princes, and Disk—never Pentacle!—for Assiah and the Princesses, meaning even a twelve-hour Spadina shift is—',
      npcInterrupt:
        'Do NOT drop the word "shift" in The Citadel, Dillon! Cynocephalus heard "shift" and just changed the CN Tower’s elevator music to an accordion dirge.',
      dillonQuietNote:
        'Actually, the accordion dirge kind of suits wet obsidian skies. I should jot down that correspondence before my pockets fill with transit transfers.'
    },
    {
      id: 'tahuti_ex_3',
      topicTag: 'Hermes, Thoth & Apophatic Speech',
      dillonSpeech:
        'What blows my mind is how Egyptian Tehuti weighing words in the Duat rhymes with Hellenic Hermes guiding souls AND Meister Eckhart warning that whatever we say about the Godhead is already a cheerful slander—so Atu I really is the seam where Silence cracks into syntax—',
      npcInterrupt:
        'Careful, lad! One more elegant synthesis like that and the baboon will start reciting Derriereda backward through the loudspeaker to Harbourfront.',
      dillonQuietNote:
        'He smiled behind that gold nemes for half a second. Being cut off by the Lord of Speech himself is weirdly the highest compliment I’ve had all week.'
    },
    {
      id: 'tahuti_ex_4',
      topicTag: 'Tremendous Trumps of the Citadel',
      dillonSpeech:
        'Honestly, standing up here in a towering needle collecting twenty-two "Trumps" feels like an unhinged semiotic pun—one half Aleister Crowley’s sublime Atus of Tahuti, one half a braggart claiming nobody builds a bigger, more tremendous Path of Beth than him—',
      npcInterrupt:
        'Hush! Speak of gilded real-estate braggarts near Mercury’s glass and Cynocephalus will demand we plate the entire observation floor in faux-brass!',
      dillonQuietNote:
        'Wait—Cynocephalus already found a gold Sharpie. Better back away slowly before he signs my coat.'
    },
    {
      id: 'tahuti_ex_5',
      topicTag: 'Ewk & the Unfinished Sentence',
      dillonSpeech:
        'Sometimes I think the reason everyone in Toronno interrupts me mid-thought is karmic payback for Atu I—Wait, didn’t someone named Ewk once actually listen to me ramble for two hours about Hermetic linguistics over cold tea, or am I just hallucinating an attentive listener—',
      npcInterrupt:
        'The Ape of Thoth just mimed tearing a page out of a notebook and tossing it off the spire. Take the hint, Dillon: some words return only when you climb past Beth into Zero.',
      dillonQuietNote:
        'Okay, that actually gave me chills. Even the sacred baboon knows more about Ewk than I do, and he isn’t talking.'
    }
  ],

  npc_mesmer: [
    {
      id: 'mesmer_ex_1',
      topicTag: 'Mesmer-Eyes, Fluid & Briah',
      dillonSpeech:
        'Dr. Mesmer-Eyes, I’ve been mapping your 1779 propositions onto Hermetic Qabalah, and your Universal Magnetic Fluid behaves identically to Yesod’s Astral Light and Briah’s Cups—an unbroken sympathetic medium tying the planets to the human nervous system like an invisible harbour tide—',
      npcInterrupt:
        'Splendid, young tailor—now STOP gesturing with your elbows or you’ll knock over my oak baquet and demagnetize three perfectly good drumsticks!',
      dillonQuietNote:
        'Right, never wave your arms near an eighteenth-century magnetic tub. Still, I swear the iron rods hummed in B-flat when I said "Briah."'
    },
    {
      id: 'mesmer_ex_2',
      topicTag: 'Puysé-Gourd vs. Glass Armonica',
      dillonSpeech:
        'What fascinates me is the shift from your dramatic Paris crisis-rooms to the Marquis de Puysé-Gourd’s quiet elm tree at Buzancy—"Believe and Want"—which practically anticipates Crowley’s formula of pure Will without lust of result, except with way less violet silk—',
      npcInterrupt:
        'NEVER belittle violet silk in my chapel, Dillon! Without theatrical splendour, the Parisian gentry would have fallen asleep before the glass armonica even warmed up!',
      dillonQuietNote:
        'Honestly, after twelve hours sewing dull black necromancer wool, I’m starting to think violet silk might actually be a legitimate medical intervention.'
    },
    {
      id: 'mesmer_ex_3',
      topicTag: 'Mirrors, Magnetism & Semiotics',
      dillonSpeech:
        'Your fifteenth proposition says the magnetic virtue is reflected and intensified by mirrors just like light—which pairs uncannily with Baron du Pot-Kettle’s charcoal mirror AND Jacques La-Can’t’s mirror stage, meaning the unconscious itself might just be a hypnotic surface—',
      npcInterrupt:
        'Hold that iron rod against your wet ankles and breathe, boy! Your intellect is spinning faster than my armonica rims and spilling fluid all over the floorboards!',
      dillonQuietNote:
        'My ankles actually do feel warmer. Either Animal Magnetism is real or standing next to a warm oak barrel beats wading through Queens Quay.'
    },
    {
      id: 'mesmer_ex_4',
      topicTag: 'Bookstore Atmosphere & Sympathy',
      dillonSpeech:
        'You know, if I ever escape the Spadina sweatshop and open my own mysticism bookstore, I want to arrange the shelves using your principle of magnetic rapport—so someone wandering in drenched and hopeless immediately feels the room pull their pulse back into equilibrium—',
      npcInterrupt:
        'Charming dream, my dear fellow—provided you pay me two unfeathered thighs first so I can install a small pocket baquet behind your cash register!',
      dillonQuietNote:
        'A pocket baquet next to the checkout counter would honestly be a huge selling point on Queen West. I’m keeping that in my notebook.'
    },
    {
      id: 'mesmer_ex_5',
      topicTag: 'Hellenic Pneuma & Egyptian Ka',
      dillonSpeech:
        'Think about it: the Stoic pneuma, the Egyptian Ka animating the statue, your Animal Magnetism, and Crowley’s solar-phallic current—different centuries, different signifiers, yet every single culture kept naming the same subtle tidal wire running through matter—',
      npcInterrupt:
        'Shhh! Listen—the lake wind just struck the brass bell outside! Do not talk over a crisp magnetic tide, Dillon; absorb it before it drifts off toward Scarborough!',
      dillonQuietNote:
        'Fair point. Sometimes even I have to admit that shutting up for ten seconds lets the room finish saying what I was trying to footnote.'
    }
  ],

  npc_babalon: [
    {
      id: 'babalon_ex_1',
      topicTag: 'Atu XI Lust & Nietzschean Affirmation',
      dillonSpeech:
        'Madame Babalon, putting Atu XI—Lust, Teth, Leo—right beside Knee-Ache’s Amor Fati completely blows apart old-Aeon prudery: you aren’t suppressing the seven-headed beast like some Victorian "Strength" card, you’re riding the fierce creative surge of existence with open hands—',
      npcInterrupt:
        'Darling, you speak of rapture as if you’re presenting a thesis defense to an anxious committee! Sit on the velvet divan and let your collar relax before you faint.',
      dillonQuietNote:
        'She’s right—I definitely just used the phrase "blows apart old-Aeon prudery" while standing stiff as a coat rack. Still, she poured me espresso.'
    },
    {
      id: 'babalon_ex_2',
      topicTag: 'Du Potet’s Charcoal Mirror',
      dillonSpeech:
        'That chalk circle filled with sifted charcoal behind your divan—Baron du Pot-Kettle’s Magic Mirror! Éliphas Lévi described it as an absorbent void that catches the projection of the Astral Light, which is basically Christian apophatic darkness turned into an optical hypnosis trap—',
      npcInterrupt:
        'Stop lecturing the charcoal, sweetheart, and actually LOOK into it! If you narrate your own reflection, the poor thing never gets a chance to wink back at you.',
      dillonQuietNote:
        'I glanced down for half a second and thought I saw a warm bookstore window glowing inside the soot. Better not stare too long or I’ll never leave.'
    },
    {
      id: 'babalon_ex_3',
      topicTag: 'Cup of Babalon & the City of the Pyramids',
      dillonSpeech:
        'In the Qabalistic anatomy of the Abyss, emptying every drop of egoic blood into the Cup of Babalon in Binah is what lets the initiate cross into the City of the Pyramids—which strangely echoes Meister Eckhart’s Gelassenheit, letting go of everything you cling to—',
      npcInterrupt:
        'Oh, honey—pour out your worries about Spadina rent first, THEN we’ll talk about Binah! You’re still gripping that unfeathered drumstick like a mortgage deed.',
      dillonQuietNote:
        'I forgot I was still holding the drumstick. Nothing says "sublime surrender into the Supernal Mother" quite like clutching cold poultry in a velvet salon.'
    },
    {
      id: 'babalon_ex_4',
      topicTag: 'Ewk & Queen West Ghosts',
      dillonSpeech:
        'This stretch of Queen West always gives me the strangest déjà vu—like I used to walk past these velvet curtains with someone named Ewk arguing about Roland Barthes and Eleusinian wine, except whenever I try to picture Ewk’s eyes the whole memory turns into espresso steam—',
      npcInterrupt:
        'Mmm, a vanished name left floating in the Cup! Don’t chase ghosts with a butterfly net, darling; drink what’s hot in front of you and let the lost stars find their own orbit.',
      dillonQuietNote:
        'Warm, terrifying, and probably good advice. Even when Madame Babalon cuts me off, she somehow leaves me feeling lighter.'
    },
    {
      id: 'babalon_ex_5',
      topicTag: 'Dionysus, Hathor & Sacred Joy',
      dillonSpeech:
        'Notice how the Greeks’ Dionysus, Egypt’s Hathor-Sekhmet drinking red beer to cool her fury, and Crowley’s Liber AL II:22 ("lust, enjoy all things of sense and rapture") all refuse to treat misery as holiness—whereas Toronno treats wet socks like a moral achievement—',
      npcInterrupt:
        'Now THAT was almost scandalous enough for my salon—stop right there before you ruin a good heresy with a bibliography, Dillon!',
      dillonQuietNote:
        'Note to self: stop before the bibliography. That might actually be the single wisest piece of social guidance I’ve ever received.'
    }
  ],

  npc_zarathustra: [
    {
      id: 'zarathustra_ex_1',
      topicTag: 'Atu IX The Hermit & Yod',
      dillonSpeech:
        'Herr Zarathustra, I love how Atu IX, The Hermit—Yod, Virgo, the secret seed linking Chesed to Tiphareth—completely reframes your ten years in the mountain cave: solitude isn’t sulking in a damp cloister, it’s incubating a solar grain of wheat until it’s bright enough to share—',
      npcInterrupt:
        'Halt, tailor! If you turn my mountain cave into a tidy Qabalistic diagram, my eagle will drop a damp pinecone straight onto your head!',
      dillonQuietNote:
        'To be fair, Knee-Ache hated neat systems almost as much as he hated damp Toronno drizzle. I should probably put the chart away.'
    },
    {
      id: 'zarathustra_ex_2',
      topicTag: 'Eternal Recurrence & the 12-Hour Shift',
      dillonSpeech:
        'Thinking about Eternal Recurrence from The Gay Science §341—saying "Once more!" even to my twelve-hour wizard-overgarment shift on Spadina—connects straight to Crowley’s Atu X, Fortune, Kaph, Jupiter: turning the wheel from the still hub instead of getting crushed—',
      npcInterrupt:
        'Do not merely footnote the demon’s whisper, Dillon! Can you dance in those soggy boots right here on the gravel, or are you waiting for permission from a footnote?!',
      dillonQuietNote:
        'I did a tiny, awkward heel-click in the red puddle just to see him laugh. It worked—and my socks are only slightly wetter.'
    },
    {
      id: 'zarathustra_ex_3',
      topicTag: 'Grammar, Idols & Semiotics',
      dillonSpeech:
        'Your line in Twilight of the Idols—"I am afraid we are not rid of God because we still have faith in grammar"—practically invents twentieth-century post-structuralist semiotics sixty years early, and explains why every pompous "Trump" slogan works by pretending syntax is destiny—',
      npcInterrupt:
        'Aha! Now the tailor swings a tuning-fork hammer! Stop talking before you build a new academic idol out of my own aphorism—go breathe the pine air!',
      dillonQuietNote:
        'He’s right: turning Knee-Ache into an academic lecture is the quickest way to make him grab his walking stick. Still, the grammar line really is killer.'
    },
    {
      id: 'zarathustra_ex_4',
      topicTag: 'Three Metamorphoses & Thoth Tarot',
      dillonSpeech:
        'Wait—listen to this structural rhyme: Camel, Lion, Child! Your Three Metamorphoses map almost beat-for-beat onto the Thoth progression: carrying the old law in Malkuth, roaring "I will" through Leo’s Atu XI Lust, and finally stepping into Horus and Atu 0 The Fool—',
      npcInterrupt:
        'Enough! A child does not draw three arrows on a chalkboard to justify playing with a hoop! Put your pencil away before you turn my Child into an honorary dean!',
      dillonQuietNote:
        'Okay, "honorary dean" stung a little. Still, I’m definitely putting a Camel-Lion-Child display table in my future bookstore.'
    },
    {
      id: 'zarathustra_ex_5',
      topicTag: 'Coalbucket & Friendship',
      dillonSpeech:
        'You know, my grumpy German friend Coalbucket on Disbar yells at me with Zen koans every time I over-intellectualize, and it reminds me of your chapter on the Friend—"in one’s friend one shall have one’s best enemy"—though honestly sometimes I just want him to—',
      npcInterrupt:
        'Never ask a mountain wind to become a lukewarm humidifier, Dillon! Keep that cantankerous Coalbucket close; soft flatterers rot faster than wet wool.',
      dillonQuietNote:
        'Great—now Zarathustra is siding with Coalbucket. Next time Coalbucket calls me a footnote-addicted cabbage, I’ll know he has philosophical backing.'
    }
  ],

  npc_ignis: [
    {
      id: 'ignis_ex_1',
      topicTag: 'Atu XIV Art & Solve et Coagula',
      dillonSpeech:
        'Ignis, watching your copper alembic actually makes Atu XIV, Art—Samekh, Sagittarius, linking Yesod to Tiphareth—click visually: unlike stale "Temperance," Crowley’s Art is the double-headed alchemical figure fusing Fire and Water, Red Lion and White Eagle, inside the cauldron—',
      npcInterrupt:
        'ROAR—quiet! Say "cauldron" too loudly near the Distillery windows and the municipal inspector will try to reclassify my crucible as a commercial soup kitchen!',
      dillonQuietNote:
        'A commercial soup kitchen. Honestly, with all the unfeathered chicken lying around Toronno, that might be a legitimate regulatory concern.'
    },
    {
      id: 'ignis_ex_2',
      topicTag: 'V.I.T.R.I.O.L. & the Red Street-Liquid',
      dillonSpeech:
        'Visita Interiora Terrae Rectificando Invenies Occultum Lapidem—V.I.T.R.I.O.L.! If we read Toronno’s crimson flood alchemically instead of municipally, we’re literally walking ankle-deep in the Nigredo-to-Rubedo solvent waiting for the hidden stone beneath Queen’s Park—',
      npcInterrupt:
        'HALT! Do NOT put "alchemical solvent" on any city form, Dillon! My tax-exemption lawyer spent six months convincing Revenue Canada it’s "ambient heritage moisture"!',
      dillonQuietNote:
        'Ambient heritage moisture. I can’t decide whether to admire his accountant or weep for the Ontario legal system.'
    },
    {
      id: 'ignis_ex_3',
      topicTag: 'Heraclitus, Fire & Calcination',
      dillonSpeech:
        'Heraclitus said this cosmos is an ever-living Fire, kindling in measures and going out in measures, which connects directly to Knee-Ache’s "burn yourself in your own flame" and Crowley’s Atu XX The Aeon—Shin, Fire, dissolving stale Victorian masonry so morning can—',
      npcInterrupt:
        'Hold on—did you just say "dissolving masonry"?! This brick warehouse is a designated heritage exemption! Stop reciting Greeks before my insurance premium incinerates!',
      dillonQuietNote:
        'An immortal fire-breathing alchemical dragon worried about heritage-brick insurance premiums. Toronno truly contains multitudes.'
    },
    {
      id: 'ignis_ex_4',
      topicTag: 'Bespoke Dragon Cloaks',
      dillonSpeech:
        'By the way, Foreman Malachi has me hemming your extra-wide tax-exempt cloak back on Spadina—and semiotically speaking, why does a twelve-foot reptile with scales of molten brass even need an overgarment unless wizard fashion is purely performative prestige—',
      npcInterrupt:
        'Because drafts off Lake Aleister give me rheumatism in my left wing-joint, tailor, and because a dignified dragon does NOT attend an audit naked! Now stitch faster!',
      dillonQuietNote:
        'Alright, "a dignified dragon does not attend an audit naked" is unassailable logic. I’ll reinforce his shoulder seams with double-stitched velvet.'
    },
    {
      id: 'ignis_ex_5',
      topicTag: 'Bookstore Dreams & Gold Leaf',
      dillonSpeech:
        'Sometimes I think real alchemy isn’t turning lead into bullion—any gilded Trump tower can fake gold leaf! Real alchemy would be turning twelve hours of sweatshop fatigue into one quiet corner bookstore smelling of cedar shelves, old paperbacks, and—',
      npcInterrupt:
        'SNORT! Smoke, Dillon—cedar burns wonderfully, which reminds me: if you ever open that shop, register it as an Educational Crucible under Subsection 149 and thank me later!',
      dillonQuietNote:
        'Wait—did Ignis just give me genuine small-business tax advice? He’s gruff, scaly, and terrifying, yet somehow warmer than half of Bay Street.'
    }
  ],

  npc_quack: [
    {
      id: 'quack_ex_1',
      topicTag: 'Lévi-Strauss & Unfeathered Chicken Currency',
      dillonSpeech:
        'Dr. Jung-Quack, I was reading Claude Lévi-Strauss on totemism—"good to think" rather than merely "good to eat"—and it explains Kensington Market’s entire poultry-barter economy: the unfeathered chicken drumstick is a floating Saussurean signifier linking Assiah to—',
      npcInterrupt:
        'Aha! Classic intellectualization of poultry hunger! Lie down on this crate of beeswax tapers, Dillon, and tell me why your mother never bought you a proper dodecahedron!',
      dillonQuietNote:
        'Every time I cite French anthropology in Kensington, someone tries to diagnose my childhood over a box of candles.'
    },
    {
      id: 'quack_ex_2',
      topicTag: 'Hypnotism, Astral Light & Egoic Projection',
      dillonSpeech:
        'Look at the lineage from Mesmer-Eyes’s fluid to Puysé-Gourd’s lucid somnambulism to Éliphas Lévi’s warning about wandering after reflections in the Astral Light—by the time Frayed and Hung-Up arrive, depth psychology is basically nineteenth-century occult magnetism wearing tweed—',
      npcInterrupt:
        'Shhh! Never say "occult magnetism wearing tweed" inside a clinic with a freshly self-signed Viennese diploma on the wall! Buy some Abramelin cinnamon oil and keep your voice down!',
      dillonQuietNote:
        'His diploma literally has a beeswax seal shaped like a turnip. Honestly, I respect the commitment to the bit.'
    },
    {
      id: 'quack_ex_3',
      topicTag: 'Ewk & the Uncanny Trace',
      dillonSpeech:
        'Doctor, strictly hypothetically—what does it mean psychologically when you keep remembering a three-letter name like "Ewk" with complete emotional warmth, like an old friend who drew arrows in your books, yet you can’t remember their face, voice, or whether—',
      npcInterrupt:
        'AHA! An Anima-Animus-Typographical-Shadow Complex! Three unfeathered wings for the full consultation—or one drumstick if you let me measure your skull with brass calipers!',
      dillonQuietNote:
        'No chance I’m letting those calipers near my temples. Still, "warmth without a face" is a pretty accurate description of Ewk.'
    },
    {
      id: 'quack_ex_4',
      topicTag: 'Thoth Minor Arcana & Archetypes',
      dillonSpeech:
        'People forget that Crowley’s Thoth deck isn’t just twenty-two Major Trumps—the fifty-six Minor cards map the ten Sephiroth across the four Qabalistic Worlds, with the Knight, Queen, Prince, and Princess embodying dynamic psychological sub-elements rather than static—',
      npcInterrupt:
        'Fascinating, brilliant, deeply repressed! Wait—stop talking about the Princess of Disks, you’re distracting me from melting seven pounds of Saturnian tallow!',
      dillonQuietNote:
        'Wait—he called me "brilliant" right before calling me "deeply repressed." Honestly, in Kensington Market, I’ll take a fifty-fifty review.'
    },
    {
      id: 'quack_ex_5',
      topicTag: 'Spadina Sweatshop Burnout',
      dillonSpeech:
        'Be honest with me, Doctor: working twelve hours a day sewing pointed velvet sleeves while wading home through crimson rainwater has to be doing something bizarre to my collective unconscious—I literally dreamt last night that my sewing machine was—',
      npcInterrupt:
        'A phallic totem of mechanized Saturnian resentment! Obviously! Eat a warm meal, buy two sticks of vervain, and stop giving me free dream material before I bill you!',
      dillonQuietNote:
        'Surprisingly wholesome underneath the quackery. He even slipped an extra pinch of vervain into my pocket when he thought I wasn’t looking.'
    }
  ],

  npc_brenda: [
    {
      id: 'brenda_ex_1',
      topicTag: 'The Stele of Revealing & Boulak 666',
      dillonSpeech:
        'Curator Brenda, it still gives me goosebumps that the Stele of Ankh-af-na-Khonsu—inventory 666 in Boulak—literally gave Crowley the threefold structure of Liber AL: Nuit arching overhead, Hadit as the winged solar disk, and Ra-Hoor-Khuit enthroned, turning ancient Theban funerary art into—',
      npcInterrupt:
        'Shhh! Lower your voice beneath the crystal prism, Dillon! If the museum trustees hear "666" echoing off the limestone, they’ll lock me back in the dinosaur basement!',
      dillonQuietNote:
        'Imagine demoting the Priestess of the Stele to the dinosaur basement. Although honestly, an Apatosaurus under Nuit’s starry sky would look pretty majestic.'
    },
    {
      id: 'brenda_ex_2',
      topicTag: 'Atu II The Priestess & the Camel',
      dillonSpeech:
        'I love how Atu II, The Priestess—Gimel, the Camel, Moon—is the single direct path spanning the Abyss between Tiphareth and Kether, carrying quiet intuition straight across the desert of Da’ath where discursive intellect breaks down like Pseudo-Dionysius’s cloud of—',
      npcInterrupt:
        'Put on white archival gloves before waving your hands near the Veil of Paroketh, please! Also, Gimel does not appreciate being paraphrased at full volume.',
      dillonQuietNote:
        'Fair—explaining silent intuition at ninety words per minute is admittedly ironic. Even my own notebook is judging me.'
    },
    {
      id: 'brenda_ex_3',
      topicTag: 'Book of the Dead & Qabalistic Memory',
      dillonSpeech:
        'Look at Chapter 17 of the Papyrus of Ani—"I am Yesterday; I know To-morrow"—it’s the same timeless verticality as Kether looking down the Tree of Life, AND it makes me wonder if forgetting someone like Ewk is just living in linear Malkuth time instead of—',
      npcInterrupt:
        'Please do not lean against the glass display case while having a temporal crisis, Dillon. Smudges on obsidian crystal take forty minutes to buff out.',
      dillonQuietNote:
        'Sorry, Brenda. My forehead print on an ancient Egyptian display case is definitely not the eternal legacy I want on Bloor Street.'
    },
    {
      id: 'brenda_ex_4',
      topicTag: 'Ushabtis & Garment-District Exploitation',
      dillonSpeech:
        'You know, earlier you said Egyptian ushabti figurines only answer "Here I am!" for agricultural toil in the Field of Reeds, not Spadina sweatshops—which is structurally hilarious because Marx would call the ushabti the original magical automation of alienated labour—',
      npcInterrupt:
        'Do NOT whisper Karl Marx near the 26th Dynasty funerary statuettes, Dillon! Last time an undergrad did that, three faience figurines unionized and refused to face east!',
      dillonQuietNote:
        'Three unionized faience figurines in the ROM crystal vault. Honestly, I’d join their local in a heartbeat.'
    },
    {
      id: 'brenda_ex_5',
      topicTag: 'Bookstore & Archival Dreams',
      dillonSpeech:
        'Whenever I walk through this quiet vault on Bloor, I ache for my own little mysticism bookstore—just clean index cards, acid-free paper, a quiet bench for people escaping the crimson drizzle, and genuine editions of Plutarch’s Isis and Osiris beside—',
      npcInterrupt:
        'Lovely, Dillon—and when you open it, please stop storing unfeathered chicken beside rare papyri! I can smell poultry from three galleries away.',
      dillonQuietNote:
        'Busted. Keeping pocket drumsticks next to a paperback copy of the Book of Thoth is admittedly poor archival hygiene.'
    }
  ],

  npc_maat: [
    {
      id: 'maat_ex_1',
      topicTag: 'Atu VIII Adjustment vs. Moralistic Justice',
      dillonSpeech:
        'Justice Ma’at, Crowley renaming Atu VIII from "Justice" to Adjustment—Lamed, Libra, ruled by Venus with Saturn exalted—is pure genius: nature isn’t a courtroom handing out petty grudges, it’s dynamic equilibrium balancing on the tip of a diamond sword, which is why the feather—',
      npcInterrupt:
        'Objection—sustained by the Bench! Counselor Dillon, you are arguing settled Hermetic precedent in front of the very Magistrate who authored it. Next docket item!',
      dillonQuietNote:
        'Note to self: do not explain Ma’at’s own feather to Ma’at inside Osgoode Hall. Still, her gavel makes a fantastically crisp sound.'
    },
    {
      id: 'maat_ex_2',
      topicTag: 'Adjustment & The Fool as Partners',
      dillonSpeech:
        'What blows my mind in the Thoth system is how Atu VIII Adjustment is the feminine counterpart of Atu 0 The Fool—Lamed (30) plus Aleph (1) gives 31, LA and AL, the exact numerical key of Liber AL vel Legis, binding zero-point innocence to cosmic poise—',
      npcInterrupt:
        'Order! Keep Qabalistic gematria within the designated briefing margin, Dillon, or the forty-two assessors will fine you one dry sock for contempt of rhythm!',
      dillonQuietNote:
        'She actually nodded slightly before banging the gavel. Thirty-one really IS the prettiest equation in the entire deck.'
    },
    {
      id: 'maat_ex_3',
      topicTag: 'Forty-Two Negative Confessions & Sweatshop HR',
      dillonSpeech:
        'Reading Chapter 125 of the Book of the Dead—"I have not added to the weights of the scales; I have not reduced the food-offerings"—all I can think is that Foreman Malachi would fail at least nineteen of the forty-two negative confessions before lunch—',
      npcInterrupt:
        'Hearsay, Counselor! File a formal sworn affidavit in triplicate before accusing a Spadina garment overseer in the Hall of the Two Truths—and wipe those red boots!',
      dillonQuietNote:
        'Fair enough, Amemit does look bored enough to eat a sloppy brief. Still, Malachi definitely rigs the overtime scales.'
    },
    {
      id: 'maat_ex_4',
      topicTag: 'Semiotic Trumping of the Law',
      dillonSpeech:
        'In legal semiotics, a "Trump" card is supposed to override ordinary suit hierarchy cleanly—yet half the wizards in Toronno act like yelling "I have the best Trumps, total immunity!" excuses them from basic equilibrium, when Atu VIII proves every imbalance recoils—',
      npcInterrupt:
        'No political commentary from the gallery! This Court recognizes only twenty-two Atus, one ostrich feather, and zero tolerance for pompous real-estate wizards!',
      dillonQuietNote:
        'Okay, I genuinely love Justice Ma’at. If I ever open my bookstore, I’m hanging a brass balance scale right above the poetry shelf in her honour.'
    },
    {
      id: 'maat_ex_5',
      topicTag: 'Heraclitus, Dikê & Dynamic Tension',
      dillonSpeech:
        'The pre-Socratic Greeks had the exact same insight as Egypt: Heraclitus spoke of Dikê and the hidden harmony of the bow and the lyre—opposite tensions holding a chord taut—so equilibrium isn’t dead stillness, it’s alive like a magnetized wire humming—',
      npcInterrupt:
        'Court is in recess, Counselor! Your chord is taut, your ankles are drenched, and my ostrich feather insists you stop lecturing and go collect the rest of your deck.',
      dillonQuietNote:
        'Dismissed with prejudice—and yet strangely encouraged. Even the wrought-iron cow-gates outside Osgoode Hall look friendlier tonight.'
    }
  ],

  npc_vespera: [
    {
      id: 'vespera_ex_1',
      topicTag: 'Atu XVIII The Moon & Khephra',
      dillonSpeech:
        'Vespera, standing beside the Lower Don canal makes Atu XVIII, The Moon—Qoph, Pisces—so viscerally clear: it isn’t sentimental moonlight, it’s the midnight Duat where Khephra the scarab pushes the hidden sun through thick crimson silt past the twin jackal towers—',
      npcInterrupt:
        'Hush, tailor! You’re waking the canal-rats with your tidy Egyptian footnotes! Listen to the water instead—the beetle hates being narrated while he’s pushing mud.',
      dillonQuietNote:
        'She’s right; two very polite wharf-rats just glared at me from a storm grate. Never lecture wildlife in Pisces.'
    },
    {
      id: 'vespera_ex_2',
      topicTag: 'Christian Dark Night & Pisces',
      dillonSpeech:
        'What strikes me is how St. John of the Cross’s Dark Night of the Soul mirrors Atu XVIII almost beat for beat—when every familiar signifier dissolves in wet fog, and the only way through the illusions between Netzach and Malkuth is trusting a compass you can’t see—',
      npcInterrupt:
        'Careful, lad—step two inches left or your St. John of the Cross is going straight into a thigh-deep culvert! Mystics down here watch their footing first.',
      dillonQuietNote:
        'Whoa—she just saved me from vanishing into a Lower Don storm drain. Practical witchcraft beats Spanish mysticism by about two inches.'
    },
    {
      id: 'vespera_ex_3',
      topicTag: 'Lunar Magnetism & Tides',
      dillonSpeech:
        'Mesmer-Eyes’s eighth proposition describes the Universal Fluid insinuating itself directly into the nerves in rhythmic ebb and flow, just like the moon pulling this crimson canal—which explains why midnight Toronno feels like walking inside a collective hypnotic dream—',
      npcInterrupt:
        'Not so loud! If the crimson tide hears you calling it a "hypnotic dream," it’ll slosh right over your shins just to prove how wet and real it is!',
      dillonQuietNote:
        'A wave literally just lapped against my cuff as if on cue. Alright, Lower Don, point taken—you’re painfully real.'
    },
    {
      id: 'vespera_ex_4',
      topicTag: 'Ewk & the Viaduct Mist',
      dillonSpeech:
        'Down here under the viaduct mist, half-forgotten things float back up like driftwood—I just had the sharpest flash of walking along the Don with Ewk while rain pattered on one shared umbrella, except when I turned to see Ewk’s face there was only—',
      npcInterrupt:
        'Don’t stare into the dark water looking for lost names, Dillon. My rats say what sinks in the Moon rises again in the Sun—if you don’t drown reaching for it first.',
      dillonQuietNote:
        'Honestly, her rats give better emotional counsel than half of U of T. Maybe I’ll keep walking toward morning.'
    },
    {
      id: 'vespera_ex_5',
      topicTag: 'Poultry & Underground Economy',
      dillonSpeech:
        'It’s darkly funny, isn’t it? Up on Spadina I sew luxury robes for pompous wizards, and down here in the dark canal the honest currency is unfeathered chicken pieces—a total inversion of the signifier-value chain that Roland Barthes would probably—',
      npcInterrupt:
        'Quiet, tailor—my biggest rat just spotted a crisp drumstick behind that viaduct pillar! Stop quoting Frenchmen or he’ll beat you to supper!',
      dillonQuietNote:
        'Wait—he’s a really fast rat. Actually, he can have it; he’s clearly working harder than Foreman Malachi.'
    }
  ],

  npc_barnaby: [
    {
      id: 'barnaby_ex_1',
      topicTag: 'Atu XV The Devil, Ayin & Pan',
      dillonSpeech:
        'Barnaby, what I adore about Atu XV, The Devil—Ayin, the Eye, Capricorn—is how Crowley rips off the grim medieval moralism and restores Hellenic Pan: pure ecstatic creative force leaping up the sheer cliff of matter, laughing right in the face of—',
      npcInterrupt:
        'WHOA THERE, PROFESSOR SPADINA! Don’t steal my best street-corner pitch while the Yonge-Dundas crowd is staring! IO PAN! Two chicken wings for a geomantic roll, step right up!',
      dillonQuietNote:
        'He literally blew a brass kazoo right over my sentence. Honestly, Dionysian carnival energy beats fluorescent sweatshop hum any night.'
    },
    {
      id: 'barnaby_ex_2',
      topicTag: 'Geomancy & Binary Semiotics',
      dillonSpeech:
        'Have you ever noticed that the sixteen traditional geomantic figures—Via, Populus, Rubeus, Cauda Draconis—are essentially four-bit binary semiotics centuries before information theory? Four lines of odd or even dots turning random pavement noise into structured signifiers—',
      npcInterrupt:
        'RUBEUS! HA! Rolled Rubeus again right over your binary lecture, Dillon! Either Mars loves Yonge Street or my bone dice are soaked in crimson puddle-juice!',
      dillonQuietNote:
        'Four-bit occult computing running on wet bone dice beside a neon billboard. Somewhere, Gottfried Leibniz is nodding slowly.'
    },
    {
      id: 'barnaby_ex_3',
      topicTag: 'Knee-Ache’s Carnival & Living Dangerously',
      dillonSpeech:
        'You remind me of Knee-Ache in The Gay Science §283—"build your cities on the slopes of Vesuvius!"—though in Toronno we just build LED billboards over flooded asphalt and hire horned quacks to wake commuters out of their passive mesmeric trance—',
      npcInterrupt:
        'HEY! "Quack" is an honoured municipal title, tailor! And don’t knock the neon—it’s the closest thing to Hadit’s solar spark you’ll see south of Wellesley!',
      dillonQuietNote:
        'He’s loud, shameless, and completely immune to embarrassment. Frankly, I could use about ten percent of Barnaby’s confidence when talking to Foreman Malachi.'
    },
    {
      id: 'barnaby_ex_4',
      topicTag: 'Tremendous Trumps on Yonge Street',
      dillonSpeech:
        'Every billboard up here flashes golden promises like a carnival barker yelling about "huge, unbelievable Trumps," which is ironic because in the Thoth deck Atu XV mocks anyone trapped by shiny illusions—once you laugh at the Eye of Ayin, the chain falls right—',
      npcInterrupt:
        'DING DING DING! Tell him what he’s won, folks—NOTHING, because he talked past the punchline! Buy a lucky bone die or dance in the crosswalk, Dillon!',
      dillonQuietNote:
        'I really do have a habit of explaining the punchline two clauses too far. Barnaby’s brass bell is weirdly good comedic training.'
    },
    {
      id: 'barnaby_ex_5',
      topicTag: 'Bookstore vs. Neon Noise',
      dillonSpeech:
        'Honestly, if I ever open my mysticism bookstore, I might keep it tucked away on a side street off Yonge—close enough to hear your Pan-barker kazoo through the transom, far enough that someone reading Meister Eckhart isn’t hit by flying dice—',
      npcInterrupt:
        'NONSENSE! Put me right outside your front window yelling "HALF OFF APOPHATIC THEOLOGY, IO PAN!" and you’ll outsell every condo wizard in Ontario!',
      dillonQuietNote:
        'Wait… "Half off Apophatic Theology, Io Pan!" actually WOULD bring in foot traffic. I’m not hiring him, probably, maybe.'
    }
  ],

  npc_friar_vau: [
    {
      id: 'vau_ex_1',
      topicTag: 'Atu V The Hierophant & Vau the Nail',
      dillonSpeech:
        'Friar Vau, I love how Atu V, The Hierophant—Vau, Taurus, bridging Chokmah to Chesed—holds the dancing golden child of the new Aeon inside the central pentagram: real tradition isn’t a fossilized museum, it’s the nail fastening heaven to earth so fresh life can—',
      npcInterrupt:
        '[BWWOOOOOOMMMM!] Forgive me, my son—I leaned on the thirty-two-foot Taurus sub-bass pedal! The plaster in the crypt needed shaking loose before Vespers!',
      dillonQuietNote:
        'My ribcage is still vibrating in D minor. Honestly, getting interrupted by a thirty-two-foot cathedral pipe is way classier than getting yelled at on Spadina.'
    },
    {
      id: 'vau_ex_2',
      topicTag: 'Mesmer-Eyes Prop. 16 & Sacred Acoustics',
      dillonSpeech:
        'Mesmer-Eyes’s sixteenth proposition states that Animal Magnetism is communicated, propagated, and augmented by sound—which links your organ pipes straight to Pythagorean music of the spheres AND the medieval Christian mystics who heard silence inside plainsong—',
      npcInterrupt:
        'Shhh! Listen to the overtone decaying in the stone vaults, Dillon! If you talk through the reverb tail, you miss the exact millisecond where Vau turns into silence!',
      dillonQuietNote:
        'He’s right—that hanging shimmer in the rafters after the chord dies really does feel like a door swinging open.'
    },
    {
      id: 'vau_ex_3',
      topicTag: 'Meister Eckhart & the Inner Nave',
      dillonSpeech:
        'Reading Meister Eckhart’s Sermon 52—"I pray to God that he may make me free of God"—inside a gothic St. James nave feels gloriously subversive, like realizing that Atu V’s outer ritual exists purely to crack open the shell and let Harpocrates—',
      npcInterrupt:
        'Hold that chord, boy! Keep Eckhart’s finest heresy below mezzo-forte or the diocesan choir loft will drop a hymnal straight onto our heads!',
      dillonQuietNote:
        'Nothing quite matches whispering fourteenth-century Rhineland apophaticism beneath an organ loft in downtown Toronno.'
    },
    {
      id: 'vau_ex_4',
      topicTag: 'Ewk & Distant Organ Chords',
      dillonSpeech:
        'Strange—when you struck that low minor ninth just now, I had a sudden, aching flash of sitting on cold church steps on King Street with Ewk sharing a paper bag of pastries, except the moment I tried to hear Ewk’s laugh it dissolved into—',
      npcInterrupt:
        '[A single clear flute-pipe sings gently through the nave.] Let the note hold what memory drops, Dillon. Not every melody needs words stitched onto its hem.',
      dillonQuietNote:
        'Okay, that actually made my throat tighten a little. Friar Vau may cut me off with organ pipes, yet somehow he always knows when to be gentle.'
    },
    {
      id: 'vau_ex_5',
      topicTag: 'Knee-Ache on Music & Sweatshop Drudgery',
      dillonSpeech:
        'Knee-Ache said without music life would be a mistake—and after twelve hours listening to industrial sewing machines clatter on Spadina, hearing your bull-throated organ pipes makes me think my future bookstore desperately needs a dusty harmonium in the corner—',
      npcInterrupt:
        'A harmonium?! Nonsense, lad—nothing under sixteen-foot wooden pipes does justice to Taurus! Now step clear of the bellows before they inhale your scarf!',
      dillonQuietNote:
        'My scarf did just twitch toward the intake vent. Maybe my future bookstore will settle for a warm kettle and a battered vinyl player.'
    }
  ],

  npc_tzaddi: [
    {
      id: 'tzaddi_ex_1',
      topicTag: 'Liber AL I:57 & the Double-Loop Math',
      dillonSpeech:
        'Archon Tzaddi, the topological beauty of Liber AL I:57—"Tzaddi is not the Star"—still amazes me: assigning Tzaddi to Atu IV The Emperor (Aries) and Heh to Atu XVII The Star (Aquarius) resolves the Zodiacal sequence into a symmetrical double-loop across the Tree—',
      npcInterrupt:
        'AT EASE, TAILOR! I do not need a Spadina seamster validating my own battlements with topology! Straighten your spine into an alchemical Sulfur cross when addressing Aries!',
      dillonQuietNote:
        'Fine, fine—ankles crossed, elbows angled like Sulfur. Honestly, my posture after twelve hours at a sewing machine could probably use the correction.'
    },
    {
      id: 'tzaddi_ex_2',
      topicTag: 'True Sovereignty vs. Faux-Gold Trumps',
      dillonSpeech:
        'What separates Crowley’s Atu IV, The Emperor, from a noisy real-estate demagogue bragging about "tremendous Trumps" is Knee-Ache’s Self-Overcoming: real Aries authority commands its own chaotic impulses first, whereas petty tyrants just paint cheap drywall gold—',
      npcInterrupt:
        'HALT! Compare my obsidian Casa Loma crenellations to cheap drywall again and I shall have my stone gargoyles confiscate your measuring tape!',
      dillonQuietNote:
        'To be fair, Henry Pellatt’s faux-medieval Toronno castle really IS solid stone—and bankrupting yourself to build secret tunnels is peak Aries drama.'
    },
    {
      id: 'tzaddi_ex_3',
      topicTag: 'Emperor & Empress: Sulfur and Salt',
      dillonSpeech:
        'Look at the structural polarity between you up here on Davenport Ridge and Sister Daleth down in Trinity Bellwoods: Sulfur and Salt, fiery active Aries and lush receptive Venus, the exact alchemical tension that keeps the Supernal triad from—',
      npcInterrupt:
        'Do NOT mention white birches and gentle squirrels inside my martial bastion, Dillon! My ram-horned throne runs on discipline, crimson lightning, and zero botanical nostalgia!',
      dillonQuietNote:
        'He says that, yet I definitely noticed a tiny pressed white rose tucked underneath his brass sextant. Never tell an Emperor you spotted his sentimental side.'
    },
    {
      id: 'tzaddi_ex_4',
      topicTag: 'Commanding One’s Own Shift',
      dillonSpeech:
        'You know, Zarathustra’s line—"he who cannot obey himself will be commanded"—hits hard when Foreman Malachi orders me to sew forty-two hoods on a Tuesday; it makes me wonder if quitting the sweatshop to open my bookstore is an act of True Will—',
      npcInterrupt:
        'LESS WONDERING, MORE CONQUERING! An Emperor does not submit a polite memo asking fate for a bookstore lease—he marches down Davenport Hill and claims his shelf-space!',
      dillonQuietNote:
        'Honestly, weird as it sounds, getting barked at by an Aries wizard in a fake castle is the most motivational career coaching I’ve received all year.'
    },
    {
      id: 'tzaddi_ex_5',
      topicTag: 'Mesmeric Will & Iron Polarity',
      dillonSpeech:
        'Even in Baron du Pot-Kettle’s and Puysé-Gourd’s Animal Magnetism, focused Will acts like the positive pole of an iron bar magnet—meaning Atu IV isn’t brute force at all, it’s coherent magnetic alignment directing the Universal Fluid cleanly without—',
      npcInterrupt:
        'DISMISSED! Keep that iron bar straight in your own spine, tailor, and descend my battlements before the lake storm blows your bonnet into Yorkville!',
      dillonQuietNote:
        'I’m not even wearing a bonnet, I’m wearing an acolyte hood—wait, maybe I SHOULD stand a little straighter walking back down Spadina.'
    }
  ],

  npc_daleth: [
    {
      id: 'daleth_ex_1',
      topicTag: 'Atu III The Empress & Chokmah–Binah',
      dillonSpeech:
        'Sister Daleth, the path of Atu III, The Empress—Daleth, the Door, Venus joining Chokmah and Binah across the Supernal crown—is so breathtaking because it makes Love the highest horizontal bridge on the Tree, just like Empedocles’s Philotes binding cosmic elements—',
      npcInterrupt:
        'Shhh, sweet tailor—you’re startling the albino squirrel on my shoulder! Look at the white birch bark drinking crimson mist instead of reciting Greeks at the branches.',
      dillonQuietNote:
        'The albino squirrel actually blinked at me with tremendous dignity. Honestly, Netzach’s familiars have better manners than most of King Street.'
    },
    {
      id: 'daleth_ex_2',
      topicTag: 'Puysé-Gourd’s Buzancy Elm & Trinity Birches',
      dillonSpeech:
        'The fact that you magnetized these Trinity Bellwoods birches just like the Marquis de Puysé-Gourd magnetized the village elm at Buzancy in 1784—so exhausted Toronno garment-workers can lean against the bark and regain calm lucid poise without violent convulsions—',
      npcInterrupt:
        'Stop explaining the elm tree and actually lean your tired shoulders against the trunk, Dillon! You smell of wool steam, cold rain, and three missed dinners.',
      dillonQuietNote:
        'I leaned back against the white bark and—whoa—my shoulders dropped two full inches. Puysé-Gourd really was onto something.'
    },
    {
      id: 'daleth_ex_3',
      topicTag: 'Ewk & Trinity Bellwoods',
      dillonSpeech:
        'Funny—sitting under these birches makes me remember sitting on a damp plaid blanket right over there by the tennis courts with Ewk, passing a dog-eared book of poems back and forth, except whenever I try to remember which poet we were reading—',
      npcInterrupt:
        'Let the birch leaves hold the page for you tonight, dear. A Door only jams when you yank the brass handle too hard; breathe, and the latch loosens by itself.',
      dillonQuietNote:
        'Warmest interruption in the entire city. I swear the birch leaves whispered something that sounded almost like the turn of a familiar page.'
    },
    {
      id: 'daleth_ex_4',
      topicTag: 'Pelican, Alchemical Salt & Julian of Norwich',
      dillonSpeech:
        'Look at the white pelican feeding her young on the Thoth Empress—it bridges Egyptian Isis-Hathor, Hermetic Salt, AND Christian mystic Julian of Norwich’s "all shall be well," turning nourishment into a structural principle rather than sentimental—',
      npcInterrupt:
        'Oh, Dillon—speaking of nourishment, you look half-starved! Eat something warm before you turn into a walking footnote in damp wool, please!',
      dillonQuietNote:
        'She pressed a sprig of sweet-smelling birch into my lapel. If I ever get my mysticism bookstore, I’m keeping a vase of white birch twigs on the counter.'
    },
    {
      id: 'daleth_ex_5',
      topicTag: 'Love Under Will & Non-Coercive Polarity',
      dillonSpeech:
        'Liber AL I:41—"There is no bond that can unite the divided but love: all else is a curse"—reads like a direct critique of coercive power, contrasting Venusian affinity with those pompous loudmouths who think shouting louder makes a Trump real—',
      npcInterrupt:
        'Hush now—don’t let loudmouths rent a single square inch of my birch-hollow! Listen to the rain tapping the white roses instead.',
      dillonQuietNote:
        'She’s right. Why waste a quiet minute in Trinity Bellwoods talking about pompous wizards when white roses are blooming out of red puddles?'
    }
  ],

  npc_hanged_porter: [
    {
      id: 'porter_ex_1',
      topicTag: 'Atu XII The Hanged Man & Wu-Wei',
      dillonSpeech:
        'Porter Mem, people misread Atu XII, The Hanged Man—Mem, Water, spanning Geburah to Hod—as gloomy punishment, whereas in the Thoth deck he’s nailed calmly to the Ankh of Life, suspended upside down in pure detachment from what Crowley calls "lust of result"—',
      npcInterrupt:
        'ALL ABOARD—oh wait, everything’s cancelled! Stop nodding right-side-up at me, Dillon, you’re making my ceiling beam sway and my remaining dime just rolled into Yesod!',
      dillonQuietNote:
        'He’s hanging upside down from a Union Station steel girder and somehow has better composure than anyone on the 5:15 GO Train.'
    },
    {
      id: 'porter_ex_2',
      topicTag: 'Apophatic Inversion & Meister Eckhart',
      dillonSpeech:
        'Hanging upside down actually dramatizes Christian apophatic mysticism—Meister Eckhart’s total inversion of egoic grasping—AND Saussurean linguistics turned on its head, because once the floor becomes the ceiling, every anxious Toronno commuter habit looks—',
      npcInterrupt:
        'Next stop: Brampton Eternity, delayed indefinitely due to ontological water on the tracks! Let your jaw unclench, tailor—your forehead has more wrinkles than a transit map.',
      dillonQuietNote:
        'Guilty. I unconsciously relaxed my brow and immediately noticed the crimson puddles reflect the vaulted station ceiling like a stained-glass pond.'
    },
    {
      id: 'porter_ex_3',
      topicTag: 'Sweatshop Identity & Dropping the Hat',
      dillonSpeech:
        'Earlier you said we only have to surrender the conviction that our old misery is our identity—which stings a bit, honestly, because half my personality right now is complaining about my twelve-hour Spadina sweatshop shift and sighing outside bookstores—',
      npcInterrupt:
        'Ding-ding! Doors closing on your martyr-tailor persona! Leave the heavy cloak on Platform Twelve, Dillon—you’ll travel much lighter without a tragic backstory in your rucksack!',
      dillonQuietNote:
        'Oof. Bullseye from an upside-down ticket-keeper. Note to self: be less attached to being exhausted.'
    },
    {
      id: 'porter_ex_4',
      topicTag: 'Drowning vs. Lucid Floating in Mem',
      dillonSpeech:
        'Water in Qabalah—Mem, Briah, Cups—matches Mesmer-Eyes’s Universal Fluid so cleanly: fight the current and you panic and sink, relax into lucid somnambulistic buoyancy like Puysé-Gourd’s subjects and the very tide that terrified you carries you across—',
      npcInterrupt:
        'Ticket, please! No lectures in the concourse without a validated Water-element transfer—and watch that drip off my nose, it’s pure Abyssal condensation!',
      dillonQuietNote:
        'I dodged the drip just in time. Honestly, Union Crypt is still calmer than Union Station at rush hour.'
    },
    {
      id: 'porter_ex_5',
      topicTag: 'Ewk & the Uncaught Train',
      dillonSpeech:
        'Wait—standing under this Great Hall clock just hit me with the weirdest hollow ache: didn’t I once sprint down these marble stairs to catch a train with Ewk, carrying two bruised paperbacks and laughing, except I can’t remember which of us actually boarded—',
      npcInterrupt:
        'Check the departure board upside down, lad! Every train that left is also coming back around the loop—just don’t sprain your neck staring at the timetable.',
      dillonQuietNote:
        'I actually tilted my head sideways to read the board. Either the blood rushed to my ears or the letters briefly spelled "WAIT FOR DAWN."'
    }
  ],

  npc_nuit_keeper: [
    {
      id: 'nuit_ex_1',
      topicTag: 'Atu XVII The Star, Heh & Aquarius',
      dillonSpeech:
        'Keeper Heh, restoring Heh—the Window—to Atu XVII, The Star, in Aquarius per Liber AL I:57 completely transforms the card: Nuit isn’t merely weeping pretty water onto grass, she’s pouring infinite spiral energy out of two cups between cosmos and matter—',
      npcInterrupt:
        'Kneel still beside the stone rim, tailor. Your breath is rippling the star-water—how can Aquarius mirror the sky if you keep stirring the cistern with footnotes?',
      dillonQuietNote:
        'I held my breath and watched the ripples settle. Sure enough, seven silver-gold points snapped back into razor focus on the black water.'
    },
    {
      id: 'nuit_ex_2',
      topicTag: 'Nuit, Hadit & Nicholas of Cusa',
      dillonSpeech:
        'You know what blew my mind comparing Hermeticism and Christian mysticism? Liber AL II:3—"In the sphere I am everywhere the centre, as she, the circumference, is nowhere found"—is the exact geometric paradox of Nicholas of Cusa and the Book of the Twenty-Four Philosophers—',
      npcInterrupt:
        'Hush, bright little spark! Even Nicholas of Cusa knew when to close the geometry compass and simply gaze into the dark basin of Nuit.',
      dillonQuietNote:
        'She called me "bright little spark." After a week of Foreman Malachi calling me "slouching bobbin-boy," I might actually tear up a little.'
    },
    {
      id: 'nuit_ex_3',
      topicTag: 'Every Star & Radical Kindness',
      dillonSpeech:
        'People quote "Every man and every woman is a star" from Liber AL I:3 like an excuse to be obnoxious—looking at you, Toronno Thelema—when structurally it demands radical generosity: honouring every person’s sovereign orbit without crashing into their sky—',
      npcInterrupt:
        'Speak gently of those six noisy boys with their lager cans, Dillon; even wobbly little comets belong to Nuit’s firmament, though preferably several blocks upwind of my cistern.',
      dillonQuietNote:
        'Ha! "Several blocks upwind of my cistern" is diplomatic gold. Still, she’s right—I should try not to be cynical even when Darron spills beer on my boots.'
    },
    {
      id: 'nuit_ex_4',
      topicTag: 'Bookstore Window as Heh',
      dillonSpeech:
        'Heh means Window—the aperture where infinite sky meets a warm interior room—which is literally how I imagine my mysticism bookstore on a rainy Toronno evening: one glowing yellow windowpane over wet cobblestones inviting lonely people out of the crimson—',
      npcInterrupt:
        'Look down into the basin, Dillon—do not merely wish for the window, see its reflection already shining under the ripples, and mind you don’t drop your hat in!',
      dillonQuietNote:
        'I caught my hood just before it kissed the water. For one heartbeat, the cistern really did look like warm lamplight on cedar shelves.'
    },
    {
      id: 'nuit_ex_5',
      topicTag: 'Egyptian Nut & Celestial Semiotics',
      dillonSpeech:
        'In ancient Egyptian sarcophagi, Nut was painted right inside the lid arching over the sleeper so even death stayed wrapped in stars—which turns the entire sky into a loving semiotic envelope rather than an indifferent void—',
      npcInterrupt:
        'Silence, dear acolyte. Look down, not up; the drizzle on Jarvis Street has no patience for astronomy lectures, whereas Nuit is kissing your reflection right now.',
      dillonQuietNote:
        'Quietly breathtaking. Sometimes being cut off is just someone handing you back the actual moment you were talking over.'
    }
  ],

  npc_alchemist_twins: [
    {
      id: 'twins_ex_1',
      topicTag: 'Atu VI The Lovers & Zain the Sword',
      dillonSpeech:
        'Zain and Solve, what makes Atu VI, The Lovers—Zain, the Sword, Gemini—so much sharper than Hallmark romance decks is that unity deliberately splits itself with a blade—"divided for love’s sake, for the chance of union"—creating the Chemical Wedding of—',
      npcInterrupt:
        'Zain: "Hold it—you’re stealing our duet!" — Solve: "Mind the night-blooming mandrake by your ankle; it gets jealous whenever anyone explains Gemini better than us!"',
      dillonQuietNote:
        'A potted mandrake really did just hiss at my shin. Note to self: never out-lecture twins inside a Victorian conservatory.'
    },
    {
      id: 'twins_ex_2',
      topicTag: 'Mesmeric Polarity & Magnetic Tension',
      dillonSpeech:
        'Mesmer-Eyes’s ninth proposition compares the human body directly to a magnet with opposite poles that can be communicated, changed, and reinforced—which means your Solve et Coagula isn’t just Renaissance alchemy, it’s live Animal Magnetism humming through the palm ferns—',
      npcInterrupt:
        'Solve: "Ooh, feel the static in the glass dome!" — Zain: "Stop rubbing your sleeves together, Dillon, you’re reversing the polarity of the White King’s watering can!"',
      dillonQuietNote:
        'My hair actually stood up half an inch under the iron dome. Allan Gardens at midnight has dangerously good humidity.'
    },
    {
      id: 'twins_ex_3',
      topicTag: 'Orphic Egg & Comparative Cosmogony',
      dillonSpeech:
        'Wait—connecting the winged Orphic Egg of Phanes in Hellenic mystery cults to the serpent-wrapped egg at the bottom of Crowley’s Lovers card AND the Egyptian cosmic egg of Hermopolis shows how every esoteric lineage begins with fertile polarity—',
      npcInterrupt:
        'Together: "SHHH! You’ll wake the twin lions!" — Zain: "One Red, one White, and neither of them likes comparative religion before their midnight pruning!"',
      dillonQuietNote:
        'Synchronized interruptions are twice as disarming. Still, the warm wet-earth smell of this glasshouse beats Spadina wool dust by a mile.'
    },
    {
      id: 'twins_ex_4',
      topicTag: 'Saussurean Difference & Ewk',
      dillonSpeech:
        'Saussure wrote that in language there are only differences without positive terms—meaning identity only sparkles across a gap between two voices, which suddenly makes me wonder if Ewk wasn’t just a friend I forgot, maybe Ewk was the other half of—',
      npcInterrupt:
        'Solve: "Ooh, a missing twin-trace!" — Zain: "Don’t over-prune a tender memory, Dillon! Water it with quiet curiosity and let the orchid open in its own season!"',
      dillonQuietNote:
        'Wait… "water it with quiet curiosity" is actually gorgeous. Maybe I’ll stop aggressively interrogating my own amnesia.'
    },
    {
      id: 'twins_ex_5',
      topicTag: 'Atu VI to Atu XIV Progression',
      dillonSpeech:
        'I love how Atu VI The Lovers and Atu XIV Art form a single two-act play across Toronno: up here in Allan Gardens the White King and Black Queen marry under the hooded Hermit, and down in Ignis’s Distillery Crucible they dissolve into one—',
      npcInterrupt:
        'Zain: "Do NOT spoil Act Two!" — Solve: "And please don’t mention Ignis’s tax lawyer in the conservatory; the orchids wilt whenever someone says Subsection 149!"',
      dillonQuietNote:
        'Honestly, if I ever open my mysticism bookstore, I want at least three huge ferns from Allan Gardens—assuming they don’t hiss at my customers.'
    }
  ],

  npc_shiva_broker: [
    {
      id: 'shiva_ex_1',
      topicTag: 'Atu XVI The Tower, Peh & Shiva’s Eye',
      dillonSpeech:
        'Broker Peh, looking up at these obsidian Bay Street spires makes Atu XVI, The Tower—Peh, the Mouth, Mars—feel terrifyingly cathartic: the Eye of Shiva opens at the top not out of malice, but because any stone fortress clinging to false permanence—',
      npcInterrupt:
        'SELL PERMANENCE! BUY LIGHTNING! Don’t whisper about "catharsis" on the trading floor, Dillon—my ticker tape just caught Martian fire and my silk hat is smoking again!',
      dillonQuietNote:
        'His top hat is literally emitting a thin curl of orange sparks, and he couldn’t look happier. Bay Street really did need a shake-up.'
    },
    {
      id: 'shiva_ex_2',
      topicTag: 'Gilded Towers & Semiotic Trumps',
      dillonSpeech:
        'The irony of Bay Street is almost too sharp: people plaster gilded names across glass towers boasting of "huge, unbreakable Trumps," completely forgetting that Trump XVI literally depicts a gilded tower being blown wide open by fire from—',
      npcInterrupt:
        'MARGIN CALL FROM KETHER! HAHAHA! Watch those pompous stone facades liquidate into open sky, boy! Now get off the brass grate before the next bolt hits your boots!',
      dillonQuietNote:
        'Good call—I stepped off the grate half a second before a violet spark crackled across the iron. Martian finance is wildly unsafe.'
    },
    {
      id: 'shiva_ex_3',
      topicTag: 'Knee-Ache’s Hammer & Hollow Idols',
      dillonSpeech:
        'Your whole demolition routine is pure Twilight of the Idols—sounding out eternal stone monuments with a tuning-fork hammer and pushing what’s already falling, so the dove and serpent on Crowley’s Tower card can fly clean out of the rubble—',
      npcInterrupt:
        'PUSH IT! SHORT IT! WATCH THE DOVE CLEAR KING STREET! Zero patience for sentimental masonry, Dillon—if your Spadina sweatshop collapses tonight, call it a bull market for your soul!',
      dillonQuietNote:
        'A bull market for my soul. Honestly, if the third-floor sewing loft turns to golden ash, Foreman Malachi will probably still try to dock my pay.'
    },
    {
      id: 'shiva_ex_4',
      topicTag: 'Unfeathered Chicken as Crash-Proof Asset',
      dillonSpeech:
        'In semiotic economics, fiat derivatives float completely untethered from Assiah until a Tower event hits—which weirdly explains why unfeathered chicken drumsticks hold rock-solid exchange value across Toronno while obsidian mortgages evaporate—',
      npcInterrupt:
        'POULTRY FUTURES ARE UP FOUR HUNDRED PERCENT! Stop analyzing the commodity index and guard your pockets, tailor—two hedge-fund ghouls just smelled your drumstick!',
      dillonQuietNote:
        'Wait—I checked my coat pocket and sure enough, two spectral analysts in pinstripe robes were circling my lunch. Never flash poultry on Bay Street.'
    },
    {
      id: 'shiva_ex_5',
      topicTag: 'After the Tower: Bookstore in the Open Air',
      dillonSpeech:
        'You know what’s liberating about Atu XVI? Once the cramped counting-house burns down, there’s finally room for something honest—maybe a modest brick storefront with tall windows, used books on Qabalah and semiotics, and zero—',
      npcInterrupt:
        'BUY LOW ON RUBBLE, OPEN HIGH AT DAWN! Best business plan I’ve heard since Shiva blinked! Now duck—a chunk of gilded cornice is dropping straight off Scotia Plaza!',
      dillonQuietNote:
        'Nothing focuses a life dream like dodging falling Bay Street masonry. Honestly, Broker Peh might be the sanest financier in Toronno.'
    }
  ],

  npc_charioteer: [
    {
      id: 'charioteer_ex_1',
      topicTag: 'Atu VII The Chariot & the Motionless Driver',
      dillonSpeech:
        'Conductor Cheth, the brilliance of Atu VII, The Chariot—Cheth, Cancer, linking Binah to Geburah—is that the Charioteer never whips the four kerubic sphinxes; he sits completely motionless inside amber armour holding the spinning Sangraal, proving true mastery—',
      npcInterrupt:
        'MIND THE CLOSING DOORS! Step behind the yellow occult line, Dillon—if I drop concentration for two seconds while you lecture, the Bull sphinx tries to turn left down Parliament!',
      dillonQuietNote:
        'The Bull sphinx really did just glance wistfully toward Parliament Street. Fair enough—never distract the driver of an astral streetcar.'
    },
    {
      id: 'charioteer_ex_2',
      topicTag: 'Eleusinian Transit & the 504 Express',
      dillonSpeech:
        'I bought a book on Queen West comparing Toronno streetcar short-turns to the Eleusinian Sacred Way—Wait, your 504 Astral crossing the Bloor Viaduct above the crimson Don is basically Plato’s Phaedrus chariot soul-flight except with overhead trolley wires—',
      npcInterrupt:
        'DING-DING! No referencing Plato’s Phaedrus near the pantograph! Last time an undergrad did that, the dark horse bolted straight toward Broadview Station without a transfer!',
      dillonQuietNote:
        'Plato’s dark horse short-turning at Broadview is honestly the most accurate description of Toronno transit I’ve ever heard.'
    },
    {
      id: 'charioteer_ex_3',
      topicTag: 'Éliphas Lévi’s Four Sphinx Words',
      dillonSpeech:
        'To Know, To Dare, To Will, To Keep Silence—Éliphas Lévi’s four maxims of the Magus mapped onto your four harnessed kerubic sphinxes! Notice how the hardest one for me is definitely keeping silence, since every time I see a structural pattern—',
      npcInterrupt:
        'EXACT FARE ONLY, KID—and tonight the fare box only accepts Silence! Hold onto the brass stanchion, we’re hitting the viaduct expansion joint at forty knots of Will!',
      dillonQuietNote:
        'Whoa—that expansion joint rattled my teeth! Still, riding over the scarlet river valley with four glowing sphinxes beats waiting twenty minutes in sleet.'
    },
    {
      id: 'charioteer_ex_4',
      topicTag: 'Ewk on the 504 Streetcar',
      dillonSpeech:
        'Wait—that exact rattle of the streetcar heater just pulled something up out of nowhere: sitting on the back vinyl bench of the 504 in November sleet next to Ewk, both of us fogging up the glass drawing little Qabalistic trees—',
      npcInterrupt:
        'Next stop: Queen’s Park & Memory Junction! Don’t press your nose against the cold glass, Dillon—you’ll miss your transfer if you keep staring at last winter’s frost.',
      dillonQuietNote:
        'Weird how a streetcar heater can hurt your chest more than a whole philosophy lecture. Still, my boots are finally drying a little by the vent.'
    },
    {
      id: 'charioteer_ex_5',
      topicTag: 'Cheth the Fence & Carrying One’s Sanctuary',
      dillonSpeech:
        'Cheth means Fence or Enclosure—like the Cancerian crab atop your helmet carrying its home across the night—which makes me think maybe my dream mysticism bookstore isn’t just a building on Queen West, maybe it’s a sanctuary I carry—',
      npcInterrupt:
        'PULL THE CORD IF YOU WANT OFF AT BLOOR, TAILOR! Carry your sanctuary all you want, just don’t leave your wet umbrella blocking the rear exit doors!',
      dillonQuietNote:
        'Practical mystic wisdom wrapped in classic TTC etiquette. Honestly, Conductor Cheth deserves a brass medal.'
    }
  ],

  npc_kether_child: [
    {
      id: 'kether_ex_1',
      topicTag: 'Atu 0 The Fool & Formula 0 = 2',
      dillonSpeech:
        'Hoor-paar-kraat—I finally see why Atu 0, The Fool, Aleph, Air, isn’t foolish ignorance at all: it’s Crowley’s formula 0 = 2, where balanced opposites cancel cleanly back into pregnant zero, uniting Ain Soph Aur with Meister Eckhart’s silent ground of—',
      npcInterrupt:
        '[The hooded child gently lifts one small finger to his lips; a single silver ripple expands from the blue lotus in his violin case, and Dillon’s next word simply melts into bright spring quiet.]',
      dillonQuietNote:
        'Not even a sound, and yet I’ve never felt more warmly shushed in my life. Zero really does out-argue every footnote.'
    },
    {
      id: 'kether_ex_2',
      topicTag: 'Harpocrates, Silence & Apophatic Mysticism',
      dillonSpeech:
        'Every tradition I’ve ever read converges right here on Queen’s Park’s wet cobblestones: Egyptian Harpocrates on the lotus, Pseudo-Dionysius’s luminous darkness, Crowley’s "Silence is the equilibrium of Perfection," and Wit-End-Stein’s "whereof one cannot speak"—',
      npcInterrupt:
        '[He tilts his head with an amused, luminous smile and draws a tiny zero in the crimson puddle using a green reed; the rain stops falling inside a three-foot circle around Dillon’s shoulders.]',
      dillonQuietNote:
        'Dry air! Just a three-foot halo of clear, quiet air in the middle of Toronno’s storm. Okay, I’ll stop quoting Wit-End-Stein at a silent god.'
    },
    {
      id: 'kether_ex_3',
      topicTag: 'Ewk & the Unspoken Name',
      dillonSpeech:
        'Can I ask something stupid? Everyone in this city interrupts me when I get clever, yet with you I’m not even trying to be clever—who was Ewk? Why does a three-letter name feel like a green feather tucked inside my ribs whenever—',
      npcInterrupt:
        '[The child softly touches the centre of Dillon’s chest with one cool fingertip, then opens both small hands toward the sleeping Tree of Life beneath the pavement; a warm scent of cedar tea and old book-paper drifts past in the dark.]',
      dillonQuietNote:
        'Cedar tea and old book-paper. I didn’t get an answer, yet for the first time tonight, not knowing doesn’t feel lonely.'
    },
    {
      id: 'kether_ex_4',
      topicTag: 'Bookstore & Morning After the Red Night',
      dillonSpeech:
        'Sometimes I’m terrified I’ll spend my whole life sewing wizard overgarments on Spadina while Toronno stays ankle-deep in red rain—Wait, when the Tree finally wakes from Atu XXI The Universe up through Atu I The Magus and burns the gloom clean—',
      npcInterrupt:
        '[He leans down, plucks one tiny golden spark from the blue lotus floating in his violin case, and lets it settle weightlessly on Dillon’s sleeve—turning one square inch of damp sweatshop wool into bright morning sunlight.]',
      dillonQuietNote:
        'Look at my sleeve… real daylight, dry and gold, right there on the cuff. Okay. Maybe I really am going to open that bookstore.'
    },
    {
      id: 'kether_ex_5',
      topicTag: 'Pure Folly & Stepping Off the Tree',
      dillonSpeech:
        'Crowley wrote for Atu 0: "KNOW NAUGHT! ALL WAYS ARE LAWFUL TO INNOCENCE. PURE FOLLY IS THE KEY TO INITIATION."—which is honestly hilarious considering how many books I’ve hoarded trying to think my way up the thirty-two paths instead of—',
      npcInterrupt:
        '[The Silent Busker laughs without making a single audible sound—a crisp, unmistakable joy ringing straight behind Dillon’s sternum—and playfully taps Dillon’s own notebook shut with his reed.]',
      dillonQuietNote:
        'He closed my notebook for me. Fair enough, little lord of silence—sometimes the smartest thing an acolyte can do is smile and step off the edge.'
    }
  ]
};


export const DILLON_THELEMA_PREACHING: DillonThelemaPreach[] = [
  {
    id: 'preach_01_tzaddi_heh',
    topic: 'Liber AL I:57 — Tzaddi Is IV The Emperor, Heh Is XVII The Star',
    dillonPreach:
      'Guys, please listen for thirty seconds—in Liber AL I:57, Crowley explicitly declares "Tzaddi is not the Star"! That swaps Tzaddi onto Atu IV The Emperor in Aries and Heh onto Atu XVII The Star in Aquarius, locking the entire Zodiacal double-loop cleanly—',
    darronCut:
      '93/93, bro! Have a warm Toronno lager—I swapped my own Tzaddi into a double-loop behind the Beer Store last Friday and achieved pure Aries buzz!',
    dirronCut:
      'Wait, Dillon, stop overthinking the Hebrew, man—my podcast notes say Tzaddi is clearly the secret VIP letter for guys who already crushed Atu 93!',
    duroonCut:
      'Listen, folks, nobody knows the Hebrew double-loop better than me, believe me—we’ve got the biggest, most tremendous Trumps in Ontario, people are crying over how great my Emperor is!',
    dollonCut:
      'Hold on, if Heh is a Window, is that the drive-thru window on Queen West where you get honey-garlic wings at 2 a.m.? Because THAT is my Star, bro!',
    dellonCut:
      'Yo, I drew Tzaddi on my Presto card with a sharpie to beat the fare inspector and accidentally banished the 501 streetcar into Aquarius, 93!',
    dorronCut:
      'Totally, Dellon! Wait—am I Dorron or Dirron? Either way, drink this foamy tallboy, Dillon, you’re harshing the Star vibes with actual literacy!',
    dillonSigh:
      'They’re the only six people in Toronno who even know what Liber AL is, and somehow explaining I:57 to them is like reciting Qabalah to a blender full of tallboys.'
  },
  {
    id: 'preach_02_do_what_thou_wilt',
    topic: 'True Will vs. Whim (Liber AL I:40 & I:44)',
    dillonPreach:
      'Okay, guys, seriously—"Do what thou wilt" from Liber AL I:40 does NOT mean impulsive chaos! Paired with I:44, "pure will, unassuaged of purpose, delivered from the lust of result," True Will is rigorous self-discovery, like finding a star’s exact orbital trajectory—',
    darronCut:
      'BRO! My exact orbital trajectory right now is chugging two cold ones clockwise while yelling 93 at oncoming taxis—pure unassuaged True Will, baby!',
    dirronCut:
      'Wrong, Dillon—no offense, love your energy—but "lust of result" just means never checking your bank account after buying crypto-Qabalah tokens on King Street!',
    duroonCut:
      'People come up to me in Malkuth, big strong adepts, tears streaming down their robes, saying "Duroon, your True Will is unbelievable, the best Will in the history of the Aeon!"',
    dollonCut:
      'Wait, if I’m delivered from the lust of result, does that mean I can order extra poutine gravy without caring what my stomach thinks tomorrow? Boom, Thelema solved!',
    dellonCut:
      'Yo, I tried doing "pure will" inside a Tim Hortons and accidentally ordered forty Timbits in Enochian—the cashier called security, which proves the Old Aeon fears us!',
    dorronCut:
      'Cheers to that, Darron! Wait, you’re Dellon! Here, Dillon, take a sip of my lukewarm lager and stop lecturing us about trajectories, bro!',
    dillonSigh:
      'Crowley spent decades refining the ethics of True Will, and they just turned it into a legal defense for 2 a.m. poutine. Why do I keep coming over here?'
  },
  {
    id: 'preach_03_nuit_hadit',
    topic: 'Nuit (Infinite Space) & Hadit (Zero-Point Flame)',
    dillonPreach:
      'Look how philosophically gorgeous Liber AL is: Nuit is infinite space and the infinite stars thereof, while Hadit is the unextended fiery point at the core of every single thing—endless circumference embracing the zero-point centre without erasing either—',
    darronCut:
      '93! Dude, I ALREADY explained this: Nuit is the entire patio at King & Spadina and Hadit is the lime wedge wedged in the neck of my bottle—boom, macrocosm!',
    dirronCut:
      'Actually, Darron, check my coaster math—if you divide Nuit by Hadit and carry the 418, you get my new self-help webinar called "Infinite Hustle, Zero Sleep"!',
    duroonCut:
      'Nobody has a bigger circumference than us, folks, frankly Nuit told me herself—"Duroon, your Hadit is tremendous, totally unextended, way better than the fake mystics on Bloor!"',
    dollonCut:
      'Wait, so Nuit is the giant nacho platter and Hadit is that one jalapeño right in the middle that makes you see God? Bro, pass me a napkin, I’m attaining!',
    dellonCut:
      'I meditated on being a zero-point centre on the Bloor subway platform and stood so still the TTC doors closed on my wizard sleeve—pure Hadit compression, 93!',
    dorronCut:
      'Whoa, that’s deep, Dollon! Wait, Dillon, you want half my beer? You look like a guy who’s never even hugged an infinite circumference in the rain!',
    dillonSigh:
      'An infinite nacho platter and a lime wedge. Somewhere in the ROM crystal vault, the Stele of Revealing just sighed louder than I did.'
  },
  {
    id: 'preach_04_disks_court',
    topic: 'Disks (Not Pentacles) & Thoth Court Cards (YHVH)',
    dillonPreach:
      'Please tell me you guys at least know the Thoth Minor Arcana basics! Crowley uses Disks—NOT Pentacles—for Earth, and the Court Cards are Knight, Queen, Prince, and Princess corresponding to Yod, Heh, Vau, and Heh final—never King or Page—',
    darronCut:
      'Bro, chill—of course I know Disks! That’s literally what we use for beer coasters down here, and I’m definitely the King of Coasters—wait, Knight! 93/93!',
    dirronCut:
      'Hold up, Dillon, why are you gatekeeping Pages, man? My uncle’s a Knight of Columbus and he’s got WAY more Disks than your little Spadina sweatshop!',
    duroonCut:
      'Let me tell you about my Court Cards—the best Knights, gorgeous Queens, tremendous Disks, everyone says my Disks are spinning faster and shinier than any fake Pentacle in history!',
    dollonCut:
      'Wait—Knight is Fire, Queen is Water, Prince is Air, Princess is Earth? Cool, so a hot wing dipped in blue cheese eaten outside on a curb is basically the entire Tetragrammaton!',
    dellonCut:
      'I drew the Princess of Disks on the floor of a laundromat and my socks came out still damp—clearly Malkuth is resisting my Yod-Heh-Vau-Heh frequency!',
    dorronCut:
      'Wait, which one of us is the Prince of Cups? I thought I was Dorron! Grab a tallboy, Dillon, you’re getting way too intense about Frisbees—I mean Disks!',
    dillonSigh:
      'He just called the suit of Assiah "Frisbees" and turned buffalo wings into the Tetragrammaton. I’m going back to sewing velvet.'
  },
  {
    id: 'preach_05_lust_not_strength',
    topic: 'Atu XI Lust (Teth, Leo) vs. Old-Aeon "Strength"',
    dillonPreach:
      'Think about why Crowley renamed Atu XI from "Strength" to Lust—Teth, the Serpent, Leo! It’s not sleazy frat-boy nonsense; it’s Babalon riding the seven-headed Beast in ecstatic cosmic union, affirming fierce joy of existence instead of Victorian repression—',
    darronCut:
      'YOOO! ATU ELEVEN LUST! That’s literally my bench-press playlist, bro! Teth means lifting heavy in Leo while slamming two Toronno lagers between sets—93!',
    dirronCut:
      'See, Dillon, that’s why nobody invites you to the patio—you make "Lust" sound like a library seminar! Just yell "ROAR!" at the sky and ride the beast, bro!',
    duroonCut:
      'We’ve got tremendous Lust, folks—the strongest, most luxurious Beast you’ve ever seen, seven heads, all of them nodding at me, saying "Duroon, what a terrific Trump!"',
    dollonCut:
      'Wait, seven heads means seven mouths, which means you need at least forty-two chicken wings just to keep the Beast chill—honestly Babalon’s grocery bill must be wild!',
    dellonCut:
      'I tried channeling Leo energy on Yonge Street by roaring at a pigeon and the pigeon didn’t even blink—clearly that bird is a Grade of Ipsissimus!',
    dorronCut:
      'Dude, respect the Ipsissimus pigeon! Hey Dillon, stop frowning and drink this—it’s only slightly warm from my wizard robe pocket!',
    dillonSigh:
      'Nothing kills the sacred majesty of Atu XI quite like being offered pocket-warmed lager next to a guy who lost a staring contest with a Yonge Street pigeon.'
  },
  {
    id: 'preach_06_adjustment',
    topic: 'Atu VIII Adjustment (Lamed, Libra) & Ma’at',
    dillonPreach:
      'Look at Atu VIII, Adjustment—Lamed, Libra, ruled by Venus with Saturn exalted! Crowley replaced "Justice" because cosmic equilibrium isn’t human vengeance; it’s Ma’at’s exact feather balancing every force cleanly on the point of a sword, paired with Atu 0 The Fool—',
    darronCut:
      'Bro, I achieved total Adjustment last night—I drank three lagers on my left side and three lagers on my right side so I walked down Spadina in flawless equilibrium!',
    dirronCut:
      'Wait, Lamed plus Aleph equals 31? Big deal, Dillon—my bartender’s tab is 31 dollars and you don’t see me writing a whole treatise on Libra about it!',
    duroonCut:
      'Nobody balances a scale like me, believe me—people look at my feather and say "Duroon, that is the lightest, fairest, most adjusted Trump we have ever weighed, totally rigged against everyone else!"',
    dollonCut:
      'Wait, if Saturn is exalted in Venus’s sign Libra, does that mean eating greasy fries on a gloomy Saturday night is technically high ceremonial magick? Asking for my stomach!',
    dellonCut:
      'I balanced an empty beer can on my nose outside Osgoode Hall to honour Ma’at and a magistrate told me to leave—total Old-Aeon bias against Libra!',
    dorronCut:
      'Seriously, Osgoode Hall has zero chill! Come on, Dillon, adjust your vibe by cracking this can with us—Wait, did I already hand you a can?',
    dillonSigh:
      'He’s holding three open cans in two hands and lecturing me on balance. Justice Ma’at’s ostrich feather would spontaneously combust if she heard this.'
  },
  {
    id: 'preach_07_art_alchemy',
    topic: 'Atu XIV Art (Samekh, Sagittarius) & Solve et Coagula',
    dillonPreach:
      'Atu XIV isn’t timid "Temperance," guys—it’s Art! Samekh, Sagittarius, linking Yesod to Tiphareth: the alchemical crucible reconciling Fire and Water, Red Lion and White Eagle, Solve et Coagula, burning away dross until opposite natures sing as one—',
    darronCut:
      'BOOM! Solve et Coagula! That’s literally what I do when I pour dark stout into cheap Toronno lager at the Distillery—call me the Master of Samekh, 93/93!',
    dirronCut:
      'Actually, Darron, mixing two beers is amateur hour—my patented Art formula adds an espresso shot and a lime packet, pure Sagittarius grindset alchemy!',
    duroonCut:
      'The Art of the Great Work, folks—I wrote the book on it! Red Lion, White Eagle, they both love me, we make the best alchemical deals in the history of crucibles!',
    dollonCut:
      'Wait, Fire plus Water equals boiling soup, right? So ramen at 3 a.m. on Spadina is literally Atu XIV! Bro, I’ve been an alchemist since first year!',
    dellonCut:
      'I tried pouring fire into water in my kitchen sink to invoke Sagittarius and set my dish towel on fire—my landlord doesn’t even respect the Great Work!',
    dorronCut:
      'Landlords are totally Malkuth-pilled, Dellon! Here, Dillon, try Darron’s stout-and-lager crucible—I swear it only tastes a little bit like pennies!',
    dillonSigh:
      'They just reinvented a cheap bar-rail shandy and called it the Magnum Opus. Ignis the Dragon would roast all six of them—tax-exempt.'
  },
  {
    id: 'preach_08_aeon_horus',
    topic: 'Atu XX The Aeon (Shin) & the Crowned and Conquering Child',
    dillonPreach:
      'Atu XX replaces medieval "Judgement" with The Aeon—Shin, Fire and Spirit! Instead of skeletons crawling from graves in guilt, Nuit bends over Hadit and Ra-Hoor-Khuit rises as the Crowned and Conquering Child while Harpocrates stands silent within—',
    darronCut:
      'HECK YEAH! NO MORE GUILT! If the Aeon of Horus means zero skeletons and maximum fire, then skipping my 9 a.m. shift to day-drink in Trinity Bellwoods is basically prophecy!',
    dirronCut:
      'Hold on, Dillon—Shin has three prongs, right? That obviously represents my three pillars of success: Lager, Vibes, and Unread Crowley PDFs! 418!',
    duroonCut:
      'The New Aeon is gonna be HUGE, folks—so much conquering, you’re gonna get tired of conquering! Everybody agrees my Ra-Hoor-Khuit Trump is the shin-iest card in the deck!',
    dollonCut:
      'Wait, if we’re all Crowned and Conquering Children, why won’t the burger joint on Dundas let me order off the kids’ meal menu? Pure Osirian oppression, bro!',
    dellonCut:
      'I shouted "ABRAHADABRA, THE AEON HAS BEGUN!" into a Queen Street storm drain and my echo sounded kind of annoyed—probably Choronzon living in the pipes!',
    dorronCut:
      'Classic sewer-Choronzon! Wait, which one of us is the Crowned Child and which one is holding the six-pack? Have a cold one, Dillon, welcome to Horus!',
    dillonSigh:
      'Dollon wants the Aeon of Horus to qualify him for a kids’ meal discount. I genuinely don’t know why I thought bringing up Shin would go better.'
  },
  {
    id: 'preach_09_universe_malkuth',
    topic: 'Atu XXI The Universe (Tau, Saturn) & Malkuth',
    dillonPreach:
      'Every climb up the Tree starts right under our soaked boots: Atu XXI, The Universe—Tau, Saturn, Earth, linking Malkuth to Yesod! The Great Work isn’t fleeing matter in disgust; it’s awakening the cosmic dance inside ordinary damp brick and street-mud—',
    darronCut:
      'Dude, I’m ALREADY dancing in the street-mud! Watch this—one boot in the red puddle, one tallboy in the air, pure Saturnian footwork, 93/93!',
    dirronCut:
      'Wait, if Malkuth is already enlightened, why are you even collecting seventy-eight cards, Dillon? Just vibe on the curb like us and save yourself the cardio!',
    duroonCut:
      'Look at this Universe—tremendous Malkuth, maybe the wettest, most luxurious red puddles anywhere on earth, and nobody dances with Saturn better than me, believe me!',
    dollonCut:
      'Hold up—if the cosmic dance is inside ordinary matter, then this half-crushed pretzel in my coat pocket is literally Atu XXI! Somebody bow before my pretzel!',
    dellonCut:
      'I bowed to the damp brick wall on Queen West to honour Tau and a guy walking his terrier asked if I was okay—nobody understands Assiah anymore!',
    dorronCut:
      'Terriers are totally Kether-coded, bro! Hey Dillon, stop staring at your wet socks and celebrate Malkuth with a frosty can of Toronno’s finest!',
    dillonSigh:
      'They’re bowing to a crushed coat-pocket pretzel while splashing red puddle-water onto my hems. Honestly, Malkuth deserves better ambassadors.'
  },
  {
    id: 'preach_10_fool_zero',
    topic: 'Atu 0 The Fool (Aleph, Air) & the Formula 0 = 2',
    dillonPreach:
      'Atu 0, The Fool—Aleph, Air, joining Kether to Chokmah—holds Crowley’s entire metaphysical equation: 0 = 2! Infinite Nothing splits into balanced positive and negative polarity without ever losing its zero-sum perfection, just like Ain Soph Aur—',
    darronCut:
      'ZERO EQUALS TWO! Bro, that’s literally what happens when I tell myself I’m having zero beers tonight and magically end up double-fisting two tallboys! Math checks out!',
    dirronCut:
      'Wait, Dillon, check this gematria: zero equals two, two times forty-six point five equals 93—boom, I just proved Aleph is a happy-hour discount!',
    duroonCut:
      'Nobody does Zero like me, folks—the purest, greenest, most tremendous Fool in the history of Kether! People say "Duroon, your 0 = 2 is the best math deal ever negotiated!"',
    dollonCut:
      'Hold on—if nothing splits into two equal things, does that mean when I cut my shawarma in half I’m literally recreating Ain Soph Aur? Mind blown, bro!',
    dellonCut:
      'I stepped off a curb on Bloor with my eyes closed to channel Atu 0 innocence and immediately stepped in crimson puddle up to my calf—pure Air-element initiation!',
    dorronCut:
      'Respect the leap of faith, Dellon! Wait—am I Zero or am I Two? Doesn’t matter, Dillon, take this beer so we cancel out into pure rapture!',
    dillonSigh:
      'Zero beers magically turning into two tallboys. I have to admit, Darron accidentally gave the funniest—and saddest—demonstration of 0 = 2 in Toronno.'
  },
  {
    id: 'preach_11_magus_beth',
    topic: 'Atu I The Magus (Beth, Mercury) & Cynocephalus',
    dillonPreach:
      'Look at Atu I, The Magus—Beth, Mercury, bridging Kether to Binah! Notice the Cynocephalus baboon right beside him: every creative Word spoken into the universe is instantly distorted by its own shadow-echo, which is why the Magus laughs at his own illusions—',
    darronCut:
      'OH! That’s why whenever I drop a deep 93 truth bomb at the bar, Dirron repeats it slightly wrong and takes all the credit—Dirron is literally my sacred baboon!',
    dirronCut:
      'WHOA, excuse me, Darron?! YOU’RE the Cynocephalus here—you couldn’t even spell Mercury on the trivia sheet last Tuesday, bro!',
    duroonCut:
      'Listen, I have the best Words, folks, tremendous Logos—nobody juggles Wands, Cups, Swords, and Disks higher than me, and frankly the baboon only echoes me because my ratings in Binah are huge!',
    dollonCut:
      'Wait, so if every spoken word is a lie, then when I promised my roommate I wouldn’t eat his leftover lasagna, I was just practicing high Mercurial illusion! Genius!',
    dellonCut:
      'I tried juggling a wooden spoon, a coffee mug, a butter knife, and a paper plate in Kensington to invoke Atu I and broke three dishes—Mercury is ruthless, 93!',
    dorronCut:
      'Bro, broken plates are basically the Sword suit! Here, Dillon, stop talking about baboons and let’s toast to Beth—wait, who’s Beth, is she bringing nachos?',
    dillonSigh:
      'Dorron thinks the Hebrew letter Beth is a girl bringing nachos. Meanwhile Brother Tahuti’s actual baboon in The Citadel is probably a better conversationalist.'
  },
  {
    id: 'preach_12_priestess_abyss',
    topic: 'Atu II The Priestess (Gimel), Da’ath & the Abyss',
    dillonPreach:
      'Atu II, The Priestess—Gimel, the Camel, Moon—is the sole high path crossing straight over the Abyss from Tiphareth to Kether! That’s why Da’ath isn’t a cozy club; it’s the gulf where egoic chatter disperses into Choronzon unless pure silent intuition carries you—',
    darronCut:
      'Choronzon?! Bro, I already told you I beat Choronzon in an alley behind Queen Street when I refused to let that raccoon steal my onion rings! Easy cross, 93!',
    dirronCut:
      'Dillon, stop being so dramatic about the Abyss, man—Da’ath is literally just networking for high-level adepts! You gotta cross the gulf with confidence and a solid LinkedIn!',
    duroonCut:
      'People are terrified of the Abyss—not me! I built a huge, gorgeous bridge right across Da’ath, tremendous camel, silver bow, everybody says "Duroon, you crossed it faster than anyone in history!"',
    dollonCut:
      'Wait, a camel stores water for the desert, right? So sneaking a six-pack inside my oversized cloak before walking from Bloor to Queen is literally the Path of Gimel!',
    dellonCut:
      'I stared into the dark gap between the subway train and the platform at St. George to contemplate the Abyss until the announcer yelled "Stand clear!"—Choronzon works for the TTC!',
    dorronCut:
      'Dude, "Mind the Gap" is totally Da’ath! Come on, Dillon, cross the Abyss over to this cooler and grab a cold lager before the ice melts!',
    dillonSigh:
      'A raccoon, LinkedIn networking, and "Mind the Gap." Even my quiet sigh couldn’t cross the Abyss between what I said and what they heard.'
  },
  {
    id: 'preach_13_stele_revealing',
    topic: 'The Stele of Revealing (Boulak 666) & Ankh-af-na-Khonsu',
    dillonPreach:
      'Guys, the actual historical root of Thelema is right up on Bloor in the ROM Vault—the Stele of Ankh-af-na-Khonsu, exhibit 666 in Cairo’s Boulak Museum! Painted funerary wood depicting Nuit, Hadit, and Ra-Hoor-Khuit that triggered the 1904 Cairo Working—',
    darronCut:
      '666 IN A MUSEUM?! Bro, let’s grab a twelve-pack and go salute the exhibit right now—they legally HAVE to let us in for free if we shout "93" at the ticket desk!',
    dirronCut:
      'Wait, Ankh-af-na-Khonsu—isn’t that the craft IPA they brew down in the Distillery District? Pretty sure I rated it four stars on Untappd, Dillon!',
    duroonCut:
      'Tremendous Stele, folks—the finest painted wood in Boulak, frankly people look at my museum pass and say "Duroon, 666 has never looked so classy, such a huge Trump!"',
    dollonCut:
      'Hold on, Cairo Working sounds awesome—was there catering? Because if Ankh-af-na-Khonsu brought Egyptian flatbread and hummus, I’m officially converting to 26th Dynasty Thebes!',
    dellonCut:
      'I tried reciting Crowley’s Stele paraphrase inside the ROM dinosaur room and accidentally made a school tour group cry—clearly Ra-Hoor-Khuit’s astral aura was too strong!',
    dorronCut:
      'Respect to the dinosaurs, Dellon! Hey Dillon, stop citing exhibit numbers and take this tallboy—Wait, didn’t we already go to the ROM, or was that IKEA?',
    dillonSigh:
      'Dorron genuinely can’t tell the Royal Ontario Museum from IKEA, and Dirron thinks the Priest of the Princes is a craft IPA. Curator Brenda would lock the crystal doors.'
  },
  {
    id: 'preach_14_mesmer_fluid',
    topic: 'Mesmer-Eyes’s Universal Fluid & Puysé-Gourd’s Lucid Somnambulism',
    dillonPreach:
      'Okay, shifting slightly to Animal Magnetism—Franz Anton Mesmer-Eyes’s 1779 propositions describe a Universal Fluid linking planets and nerves, and then the Marquis de Puysé-Gourd stripped away the theatrical convulsions to discover calm lucid somnambulism—"Believe and Want"—',
    darronCut:
      'UNIVERSAL FLUID! Bro, THAT’S what I’ve been calling Toronno lager all night! "Believe and Want" means believing the bar is still open and wanting one more pitcher—93!',
    dirronCut:
      'Pshhh, Mesmer-Eyes was just an eighteenth-century influencer in a violet coat, Dillon! I’ve got a magnetic baquet at home—it’s an inflatable kiddie pool full of ice and tallboys!',
    duroonCut:
      'Nobody has stronger Animal Magnetism than me, believe me—my fluid is completely universal, the Academy of Sciences in Paris was totally fake news, jealous of my tremendous armonica!',
    dollonCut:
      'Wait, Puysé-Gourd hypnotized people under a tree? Easy! Eat two spicy rotis in Trinity Bellwoods and tell me you aren’t entering calm lucid somnambulism within ten minutes!',
    dellonCut:
      'I tried doing magnetic passes over my microwave to heat my burrito faster with pure Will and tripped the apartment breaker—clearly my polarity is too intense for Assiah!',
    dorronCut:
      'Bro, don’t mess with microwave magnetism! Here, Dillon, hold this cold iron rod—okay it’s a cold beer can, same magnetic conduction, right?!',
    dillonSigh:
      'Dirron thinks an inflatable kiddie pool full of cheap tallboys is a Mesmeric baquet. Franz Anton Mesmer-Eyes is spinning in his violet silk coat down at Harbourfront.'
  },
  {
    id: 'preach_15_du_potet_mirror',
    topic: 'Baron du Pot-Kettle’s Charcoal Magic Mirror & Astral Light',
    dillonPreach:
      'Listen to this bridge between Magnetism and Hermeticism: Baron du Pot-Kettle sifted powdered charcoal into a chalk circle as an absorbent Magic Mirror to catch projections of Éliphas Lévi’s Astral Light—meaning hypnosis and ceremonial scrying share the exact same mechanism—',
    darronCut:
      'CHARCOAL MIRROR! Dude, I stared into the blackened bottom of my buddy’s barbecue grill after six lagers and saw my future—it told me to order garlic bread, 93/93!',
    dirronCut:
      'Dillon, bro, stop naming French barons nobody follows on Finstergram! Astral Light is obviously just ring-light illumination for my late-night 418 livestream!',
    duroonCut:
      'My Magic Mirror is the cleanest, blackest charcoal you’ve ever seen, folks—zero smudges, tremendous Astral Light, when I look into it I see the greatest Magus in Toronno staring right back!',
    dollonCut:
      'Wait, sifted charcoal absorbs light? Cool, so burnt toast at 2 a.m. is basically Baron du Pot-Kettle’s scrying glass! Don’t scrape the toast, bro, you’re scraping off Yesod!',
    dellonCut:
      'I drew a chalk circle on the sidewalk outside Queen & Spadina and dumped barbecue ash inside—two raccoons walked through it and vanished, which proves it opened a portal!',
    dorronCut:
      'Whoa, raccoon portal! Hey Dillon, stop shaking your head and gaze into the golden Astral Light inside this fresh beer glass—wait, which one of us paid for this round?',
    dillonSigh:
      'Burnt toast and raccoon portals. Éliphas Lévi warned that weak wills wander after reflections in the Astral Light; he never anticipated six bros scrying in a barbecue grill.'
  },
  {
    id: 'preach_16_four_worlds',
    topic: 'The Four Qabalistic Worlds (Atziluth, Briah, Yetzirah, Assiah)',
    dillonPreach:
      'If you remember ONE structural map from Hermetic Qabalah, make it the Four Worlds: Atziluth of Fire and Wands, Briah of Water and Cups, Yetzirah of Air and Swords, and Assiah of Earth and Disks—four nested octaves of reality descending from pure Will into matter—',
    darronCut:
      'Easy, bro, memorized it! Fire is shots, Water is lager, Air is yelling on the patio, and Earth is passing out on the couch—four worlds mastered before midnight, 93!',
    dirronCut:
      'Wait, Dillon, you forgot the fifth secret world—Hustle-uth! That’s the level above Kether where guys like us monetize the Sephiroth without reading boring books!',
    duroonCut:
      'Four Worlds, all of them tremendous—frankly my Atziluth is firing on all cylinders, my Assiah has the best luxury condos, nobody descends down the Tree with better ratings than me!',
    dollonCut:
      'Hold on, nested octaves descending into matter? So a quadruple-decker club sandwich on King Street is literally the entire Four Worlds held together by a toothpick! I’m weeping, bro!',
    dellonCut:
      'I tried vibrating the Four Worlds in reverse order on the Dundas streetcar and got off three stops early by mistake—clearly Yetzirah warped the GPS!',
    dorronCut:
      'Wait, I still say the Four Worlds are Atziluth, Briah, Yonge-Eglinton, and Assiah! Come on, Dillon, drink up—Yonge-Eglinton has terrible transit anyway!',
    dillonSigh:
      'Shots, lager, yelling, couch, and Yonge-Eglinton. At least Dorron’s critique of Midtown transit is empirically accurate.'
  },
  {
    id: 'preach_17_tower_shiva',
    topic: 'Atu XVI The Tower (Peh, Mars) & the Eye of Shiva',
    dillonPreach:
      'Look closely at Atu XVI, The Tower—Peh, the Mouth, ruled by Mars! The Eye of Shiva opens and blasts the cramped stone fortress apart not out of cruelty, but to liberate the dove and serpent trapped inside egoic walls—just like Knee-Ache’s hammer breaking hollow idols—',
    darronCut:
      'SMASH THE TOWER! Bro, I literally do Atu XVI every Saturday when I kick over my own stack of empty tallboy cans at 3 a.m.—pure Martian liberation, 93/93!',
    dirronCut:
      'Wait, Peh means Mouth, right? That proves talking louder than everyone else in the bar is sacred Martian magick! Take notes, Dillon, stop whispering!',
    duroonCut:
      'Excuse me—MY Tower never falls, okay?! Fake Thoth propaganda! My Tower is gold-plated, tremendous Mars energy, the Eye of Shiva opened and gave it five stars on Google!',
    dollonCut:
      'Hold up—if breaking egoic walls liberates the serpent, then cracking open a hard-shell taco so all the cheese falls onto the plate is basically Shiva blinking! Pass the salsa!',
    dellonCut:
      'I yelled "OPEN THE EYE OF SHIVA!" outside a Bay Street bank tower and set off a car alarm—total proof that Martian fire shakes the obsidian necropolis!',
    dorronCut:
      'Dude, Bay Street car alarms are totally the dove and serpent! Here, Dillon, crack open this frosty can—let the aluminum walls fall away, bro!',
    dillonSigh:
      'Duroon just claimed the Eye of Shiva gave his gilded tower five stars on Google. Honestly, Broker Peh’s lightning bolt would be a mercy right now.'
  },
  {
    id: 'preach_18_hanged_man',
    topic: 'Atu XII The Hanged Man (Mem, Water) & Non-Grasping',
    dillonPreach:
      'Atu XII, The Hanged Man—Mem, Water, spanning Geburah to Hod—isn’t defeat, guys! In the Thoth deck he’s serenely suspended from the Ankh of Life over dark water, inverting ordinary panic so the ego surrenders its stubborn grasping and sees the city upside down—',
    darronCut:
      'UPSIDE DOWN?! Bro, that’s literally a keg-stand! Tell me hanging by your ankles over a stainless-steel barrel while chanting 93 isn’t peak Atu XII initiation!',
    dirronCut:
      'Wait, Dillon, why would ANY alpha adept hang upside down when you could be upright closing deals in Hod? Sounds like beta-Water mindset to me, bro!',
    duroonCut:
      'I never get hung up, folks—never! When I invert perspective, the whole world flips for ME, tremendous Ankh, people say "Duroon, your Mem is the deepest, wettest Water anyone’s ever seen!"',
    dollonCut:
      'Hold on, inverting ordinary panic over dark water? That’s literally flipping a pizza slice upside down so the melted mozzarella hits your tongue first! Pure Mem genius!',
    dellonCut:
      'I hung upside down from the monkey bars in Trinity Bellwoods to invoke Atu XII until all my loose change fell into the crimson puddle—now I’m truly detached from Malkuth!',
    dorronCut:
      'Bro, losing bus fare is super spiritual! Come on, Dillon, stop overthinking Mem and tilt your head back with this lager—same exact blood rush!',
    dillonSigh:
      'Darron just equated Atu XII The Hanged Man with a fraternity keg-stand. Porter Mem hanging from Union Station’s rafters would drop straight onto his own head.'
  },
  {
    id: 'preach_19_hermit_yod',
    topic: 'Atu IX The Hermit (Yod, Virgo) & Solitude vs. Resentment',
    dillonPreach:
      'Atu IX, The Hermit—Yod, the solitary fiery seed, Virgo, linking Chesed to Tiphareth—teaches that real solitude isn’t sulking in bitterness; it’s carrying a small lantern inside your cloak like Zarathustra descending the mountain to kindle a dancing star—',
    darronCut:
      'DUDE! I totally respect the Hermit—every Sunday I lock myself in my room with curtains drawn, cold pizza, and zero texts until 4 p.m.! Pure Virgo attainment, 93!',
    dirronCut:
      'Nah, Dillon, solitude is terrible for brand reach—if Zarathustra had a TikTok and a ring light in that mountain cave, he’d have ten thousand acolytes by Tuesday!',
    duroonCut:
      'Nobody carries a brighter lantern than me, believe me—my Yod is huge, the most luminous Virgo seed in Ontario, everyone comes down from the mountain just to admire my cloak!',
    dollonCut:
      'Wait, Virgo holds wheat, right? And beer is literally liquid wheat! So hiding in the corner booth of a pub with a tallboy is textbook Atu IX Hermit! Checkmate, Dillon!',
    dellonCut:
      'I wore my hood pulled all the way over my eyes walking down Philosopher’s Walk to honour Atu IX and walked straight into a bronze lamppost—Virgo tests the worthy!',
    dorronCut:
      'Lampposts are totally Chesed! Hey Dillon, why are you standing two feet away looking tired? Come join our Hermit group-huddle—wait, can six guys be a Hermit?',
    dillonSigh:
      '"Can six guys be a Hermit?" Actually, Dorron accidentally stumbled onto a genuine Zen koan. I’m almost touched—almost.'
  },
  {
    id: 'preach_20_empress_emperor',
    topic: 'Atu III The Empress (Daleth) & Atu IV The Emperor (Tzaddi)',
    dillonPreach:
      'Look at the breathtaking symmetry of the top of the Tree: Atu III The Empress—Daleth, Venus, alchemical Salt, lush generation—paired with Atu IV The Emperor—Tzaddi, Aries, alchemical Sulfur, crisp solar authority—holding Chokmah, Binah, and Tiphareth in live tension—',
    darronCut:
      'SALT AND SULFUR! Bro, that’s literally a margarita rim plus striking a match in the pub—we’re basically summoning Chokmah and Binah every Taco Tuesday, 93/93!',
    dirronCut:
      'Wait, Dillon, Emperor beats Empress because four is bigger than three, simple math! That’s why my podcast "Alpha Aries Sulfur" is crushing it in the ratings!',
    duroonCut:
      'Tremendous couple, folks—the Emperor, that’s me, huge Sulfur, rams everywhere, and the Empress loves my battlements, everybody agrees our Daleth-Tzaddi deal is historic!',
    dollonCut:
      'Hold on, if Empress is Salt and lush generation, then salted pretzel bites with hot mustard for Sulfur is literally the Supernal Triad! Somebody get me a menu!',
    dellonCut:
      'I tried standing in the Sulfur cross-legged Emperor pose on the 504 streetcar and fell right onto a guy’s briefcase when the driver braked—Aries hates sudden stops!',
    dorronCut:
      'Dude, streetcar brakes are pure Saturn! Here, Dillon, take a salted peanut and a cold lager—boom, Empress and Emperor balanced in your hand!',
    dillonSigh:
      'A margarita rim and salted peanuts. Archon Tzaddi and Sister Daleth would probably form a temporary alliance just to banish this corner.'
  },
  {
    id: 'preach_21_abrahadabra',
    topic: 'ABRAHADABRA (418) & Union of Microcosm (5) and Macrocosm (6)',
    dillonPreach:
      'Please understand why you keep shouting 418! ABRAHADABRA isn’t a cheesy stage-magician slogan—it’s the Word of the Aeon, eleven letters summing to 418 in Hebrew gematria, uniting the fivefold Microcosm of the Pentagram with the sixfold Macrocosm of the Hexagram—',
    darronCut:
      'FIVE PLUS SIX EQUALS ELEVEN, BRO! That means drinking five shots and six lagers is literally the Word of the Aeon! Someone write that on a napkin—418!',
    dirronCut:
      'Hold up, Dillon, don’t correct my 418 math! I summed the letters of "TORONNO LAGER" on my phone calculator—wait, I divided by two and added a tip—came out to 418!',
    duroonCut:
      'ABRAHADABRA—what a word, I practically invented it, eleven tremendous letters, nobody unites the Microcosm and Macrocosm with bigger crowds than me, believe me!',
    dollonCut:
      'Wait, fivefold Pentagram plus sixfold Hexagram equals eleven—isn’t that literally an eleven-piece wing combo at the spot on College Street?! Crowley really predicted everything!',
    dellonCut:
      'I whispered "418" into the self-checkout scanner at the grocery store to unite Microcosm and Macrocosm and it froze and blinked "CALL ATTENDANT"—total Magickal interference!',
    dorronCut:
      'Self-checkouts are totally Choronzon, Dellon! Come on, Dillon, chant 418 with us and take a swig—Wait, how many letters are in Dorron, is it eleven?',
    dillonSigh:
      'Five shots and six lagers equals the Great Work. Even Aleister Crowley—who had a formidable tolerance—would tell Darron to drink a glass of water.'
  },
  {
    id: 'preach_22_every_star',
    topic: 'Every Man and Every Woman Is a Star (Liber AL I:3)',
    dillonPreach:
      'Liber AL I:3—"Every man and every woman is a star"—is one of the most humane lines in modern mysticism! It means every single person has their own sovereign orbit and dignity, so real Thelema requires courtesy, curiosity, and never colliding into someone else’s sky—',
    darronCut:
      'HECK YEAH, WE’RE ALL STARS! Which means when I walk straight down the middle of the Spadina sidewalk five abreast with the boys, pedestrians just gotta respect my gravity well, 93!',
    dirronCut:
      'Exactly, Dillon—every man is a star, and some stars are A-list superstars with tremendous luminosity, like us, while Foreman Malachi is basically a dim dwarf asteroid!',
    duroonCut:
      'Every man and every woman is a star, true—and frankly everybody knows I’m the brightest, biggest, most golden star in the entire galaxy, tremendous orbit, zero collisions except with losers!',
    dollonCut:
      'Wait, if I’m a star, that means I’m a giant ball of burning gas—which honestly explains how I feel after eating three street-meat sausages at Yonge & Dundas, bro!',
    dellonCut:
      'I told the bouncer on Queen West "Every man is a star, you can’t keep a celestial body behind velvet rope!" and he orbited me straight back onto the curb—93!',
    dorronCut:
      'Bouncers have zero respect for astrophysics! Hey Dillon, you’re a star too, buddy—even if you’re a weirdly stressed-out star who won’t accept a free tallboy!',
    dillonSigh:
      'Weirdly enough, Dorron calling me a stressed-out star almost softened my heart—right before Darron accidentally elbowed my shoulder yelling about gravity wells.'
  },
  {
    id: 'preach_23_eckhart_ain_soph',
    topic: 'Apophatic Silence — Meister Eckhart, Pseudo-Dionysius & Ain Soph',
    dillonPreach:
      'Look how astonishingly the traditions converge at the summit: Qabalistic Ain Soph Aur, Pseudo-Dionysius’s luminous Darkness beyond knowing, Meister Eckhart praying "that God may make me free of God," and Crowley’s Harpocrates—every single system ends in humble silence—',
    darronCut:
      'SILENCE! YES! Everybody shut up for three seconds so we can crush our cans in TOTAL APOPHATIC SILENCE—ONE, TWO, THREE, WOOOOO, 93/93!!',
    dirronCut:
      'Bro, Meister Eckhart sounds like a guy who couldn’t close a deal in fourteenth-century Cologne—why pray to be free of God when you can brand yourself as a Golden Dawn CEO?!',
    duroonCut:
      'Nobody does humble silence louder than me, folks—the quietest, most tremendous Ain Soph you’ve ever heard, people sit around me in total awe saying "Duroon, what a noisy silence!"',
    dollonCut:
      'Wait, luminous Darkness beyond knowing? Bro, that’s literally opening the fridge at 3 a.m. when the little bulb shines on leftover ribs—instant Rhineland mysticism!',
    dellonCut:
      'I tried practicing apophatic negation at a coffee shop by only ordering what my latte was NOT, and the barista told me to get out of line—pure persecution of Eckhart!',
    dorronCut:
      'Dude, baristas never read Pseudo-Dionysius! Hey Dillon, stop talking about silence and let’s sing 93 really loud so Nuit can hear us over the rain!',
    dillonSigh:
      'Darron just yelled "WOOOOO!" to celebrate apophatic silence. Meister Eckhart, Pseudo-Dionysius, and Harpocrates are all putting their fingers to their lips in despair.'
  },
  {
    id: 'preach_24_nietzsche_thelema',
    topic: 'Knee-Ache’s Amor Fati & Crowley’s New Aeon',
    dillonPreach:
      'Putting Friedrich Knee-Ache right beside Aleister Crowley unlocks the whole city: Zarathustra’s Amor Fati—loving your fate cleanly without whining—and burning away stale resentment in your own flame is the exact ethical twin of Liber AL’s joyful warrior of the New Aeon—',
    darronCut:
      'AMOR FATI, BRO! I love my fate so much I’m buying another round of lukewarm Toronno lagers in ankle-deep crimson rain! Who’s burning in their own flame tonight?! 93!',
    dirronCut:
      'Hold up, Dillon, Knee-Ache had a huge mustache, right? Clearly an early Adeptus Major—bet he never worked a twelve-hour shift sewing wizard capes on Spadina either!',
    duroonCut:
      'Knee-Ache—great guy, tremendous hammer, big fan of my Trumps! He wrote "Become who you are!" and honestly nobody has become more tremendous than me, everybody in Queen’s Park is talking about it!',
    dollonCut:
      'Wait, Amor Fati means loving whatever shows up on your plate, right? So when the delivery guy accidentally brings onion rings instead of fries, I don’t even complain—pure Übermensch!',
    dellonCut:
      'I yelled "WAS THAT LIFE? WELL THEN, ONCE MORE!" right as the 501 streetcar splashed crimson puddle-water straight over my hood—Eternal Recurrence really hurts my dry-cleaning bill!',
    dorronCut:
      'Classic Eternal Recurrence! Come on, Dillon, embrace your fate—you’re stuck with us six bros in the rain, so crack open a tallboy and dance! Wait, am I Dorron?',
    dillonSigh:
      'Maybe Amor Fati really IS loving even these six hopeless, beer-soaked, loudmouthed idiots—the only Thelemites in Toronno who’ll always offer me a warm tallboy in the crimson rain. Still not drinking it, though.'
  }
];

export const DILLON_NPC_EXTENDED_EXCHANGES: Record<string, DillonNpcExchange[]> = {
  npc_foreman: [
    {
      id: 'foreman_ext_1',
      topicTag: 'Hypnotism Doubt on Row Two',
      dillonSpeech:
        'Foreman, I keep wondering if Aleister Crowley hypnotized this whole loft back in 1918 so nobody notices we sew velvet cloaks for phantom buyers...',
      npcInterrupt:
        'If anyone hypnotized you, Dillon, they did a shoddy job because your basting stitch still drifts left every third yard.',
      dillonQuietNote:
        'Maybe it is not a trance at all. Maybe I just need a dry pair of socks and ten hours of sleep.'
    },
    {
      id: 'foreman_ext_2',
      topicTag: 'Lake Aleister Fog & Freight Elevators',
      dillonSpeech:
        'When the fog rolls north off Lake Aleister, the brass freight bell rings by itself on floor three like an omen from Malkuth...',
      npcInterrupt:
        'That is a loose counterweight chain, not an archangel. Oil the pulley or haul the wool bolts up the stairs by hand.',
      dillonQuietNote:
        'He has an aggressively municipal explanation for every single miracle south of College Street.'
    },
    {
      id: 'foreman_ext_3',
      topicTag: 'Ewk & the Chalk Tailor Mark',
      dillonSpeech:
        'Look under the pressing board. Someone wrote Ewk in white tailor chalk beside a tiny star, and I swear I recognize the handwriting...',
      npcInterrupt:
        'Brush that off before it stains an obsidian lining. Nostalgia does not meet the midnight delivery quota on Spadina.',
      dillonQuietNote:
        'I wiped around the letters instead of over them. The chalk still looks dry even in this damp room.'
    }
  ],

  npc_tahuti: [
    {
      id: 'tahuti_ext_1',
      topicTag: 'Lady Frieda Harris & Projective Geometry',
      dillonSpeech:
        'Brother Tahuti, looking at Lady Frieda Harris drawing Beth in projective curves makes the whole observation deck look like a folded equation...',
      npcInterrupt:
        'Careful, tailor. Cynocephalus just borrowed your pencil and drew a banana across your projective curve.',
      dillonQuietNote:
        'Honestly, the baboon has a clean wrist. Better line weight than half the occult diagrams on Bloor.'
    },
    {
      id: 'tahuti_ext_2',
      topicTag: 'Hypnotic Suggestion from the Spire',
      dillonSpeech:
        'Wait, is the amber beacon up here broadcasting a quiet hypnotic suggestion across Lake Aleister, or do people just stare at tall needles for fun...',
      npcInterrupt:
        'Every tall tower is an argument with the clouds, Dillon. Whether the crowd obeys or laughs depends entirely on who is awake.',
      dillonQuietNote:
        'A surprisingly sober answer from a man sharing a glass elevator with a sacred primate.'
    },
    {
      id: 'tahuti_ext_3',
      topicTag: 'Bookstore Signage & Mercury',
      dillonSpeech:
        'If I hang a small wooden sign over my future bookshop on Queen West, should I keep the lettering plain so Mercury does not scramble the rent...',
      npcInterrupt:
        'Paint three honest words and a warm lamp, lad. Fancy Latin over a doorway only attracts pedants who never buy paperbacks.',
      dillonQuietNote:
        'Good advice. Three plain words, cedar shelves, and zero brass Latin.'
    }
  ],

  npc_mesmer: [
    {
      id: 'mesmer_ext_1',
      topicTag: 'Doubting the Trance by the Pier',
      dillonSpeech:
        'Dr. Mesmer-Eyes, I have to ask plainly. Are your iron rods moving a real cosmic tide off Lake Aleister, or am I just relaxing because your stove is warm...',
      npcInterrupt:
        'My dear tailor, if warmth, quiet breathing, and an honest stove cure your gloom, why quarrel with the vocabulary?',
      dillonQuietNote:
        'I expected indignation and got common sense. That actually makes me trust his oak tub slightly more.'
    },
    {
      id: 'mesmer_ext_2',
      topicTag: 'Lake Aleister Submerged Bell',
      dillonSpeech:
        'Harbour walkers say an old brass ferry bell rings under Lake Aleister whenever the wind turns east, right in tune with your glass armonica...',
      npcInterrupt:
        'Ah, a clean F sharp off the breakwater! Leave the pier door cracked two inches so the bass note can dry my velvet cuffs.',
      dillonQuietNote:
        'The water slaps under the floorboards in slow four time. Hard to stay worried down here.'
    },
    {
      id: 'mesmer_ext_3',
      topicTag: 'Ewk & the Pocket Compass',
      dillonSpeech:
        'I found a little brass compass in my coat lining with Ewk scratched on the rim, except the needle points south toward the lake instead of north...',
      npcInterrupt:
        'Hold it away from my baquet, Dillon! Every honest needle in Toronno leans toward what it misses most.',
      dillonQuietNote:
        'He tapped the glass and the needle steadied right toward Queen West. Probably just iron in the floorboards.'
    }
  ],

  npc_babalon: [
    {
      id: 'babalon_ext_1',
      topicTag: 'Parlor Hypnosis & Willing Attention',
      dillonSpeech:
        'Madame Babalon, when Crowley staged parlor hypnosis evenings, did the guests lose their will, or did they simply want permission to stop pretending...',
      npcInterrupt:
        'Darling, half of Toronno wears a stiff collar hoping someone will snap their fingers and excuse them from politeness. Drink your espresso.',
      dillonQuietNote:
        'Sharp as usual. The espresso cup is warm enough to thaw both my thumbs.'
    },
    {
      id: 'babalon_ext_2',
      topicTag: 'Seven Heads & Late Night Transit',
      dillonSpeech:
        'Waiting for the 501 Queen car in the mist makes me think the seven headed Beast of Atu XI would still lose patience at Bathurst...',
      npcInterrupt:
        'My Beast never waits for a short turn, sweetheart. He leaps straight over the overhead wires and lands dry in Kensington.',
      dillonQuietNote:
        'If I had a crimson lion, I would definitely skip the 501 too.'
    },
    {
      id: 'babalon_ext_3',
      topicTag: 'Bookstore Tea & Velvet Chairs',
      dillonSpeech:
        'I keep picturing a narrow shop with one plum armchair by the radiator where tired tailors can read without anyone quoting prices...',
      npcInterrupt:
        'Put two armchairs by the radiator, Dillon. People who read alone in the dark still enjoy knowing someone else turned a page nearby.',
      dillonQuietNote:
        'Two armchairs, then. I will write that on the back of my streetcar transfer.'
    }
  ],

  npc_zarathustra: [
    {
      id: 'zarathustra_ext_1',
      topicTag: 'Lake Aleister Wind & High Solitude',
      dillonSpeech:
        'Herr Zarathustra, I know Toronno is flat compared to your alpine peaks, yet the midnight wind off Lake Aleister cuts almost as clean...',
      npcInterrupt:
        'Height is not measured in metres above the subway, tailor! A steady boot on wet flagstones outranks ten timid mountaineers.',
      dillonQuietNote:
        'He actually looked pleased by the drizzle. Nobody else north of Front Street likes this wind.'
    },
    {
      id: 'zarathustra_ext_2',
      topicTag: 'Hypnotism & Herd Habits',
      dillonSpeech:
        'Sometimes I suspect the only real hypnotism in this city is habit. Clock in, sigh at rent, repeat until Tuesday turns into November...',
      npcInterrupt:
        'Now you speak plainly! Break one small habit tonight. Walk a block you never walk and leave your grim notebook shut.',
      dillonQuietNote:
        'Easy to say when you do not owe rent on a drafty room near Spadina, yet I still grinned.'
    },
    {
      id: 'zarathustra_ext_3',
      topicTag: 'Ewk & the Unreturned Book',
      dillonSpeech:
        'I keep thinking Ewk lent me a battered paperback of The Gay Science years ago, with two passages underlined in green ink...',
      npcInterrupt:
        'Good friends leave green ink in your margins and walk on before they grow boring. Keep the book open and thank the mist.',
      dillonQuietNote:
        'Harsh, warm, and weirdly comforting all at once. Classic Philosopher Walk counsel.'
    }
  ],

  npc_ignis: [
    {
      id: 'ignis_ext_1',
      topicTag: 'Six of Wands & Stove Drafts',
      dillonSpeech:
        'Ignis, Jupiter in Leo on the Six of Wands is Victory, which fits your copper stills nicely except the north chimney is smoking back into the yard...',
      npcInterrupt:
        'That is not smoke, Dillon! That is certified aromatic steam, and if you call it soot in front of the bylaw clerk I will singe your shoelaces!',
      dillonQuietNote:
        'My laces smell faintly of cinnamon now. Honestly an upgrade over wet wool.'
    },
    {
      id: 'ignis_ext_2',
      topicTag: 'Lake Aleister Steam & Alchemy',
      dillonSpeech:
        'Watching cold mist from Lake Aleister hit your warm Distillery bricks looks exactly like Atu XIV Art marrying Water and Fire in real time...',
      npcInterrupt:
        'Keep your poetry short, tailor. The bricks dry faster when nobody stands in the archway reciting alchemy at my mortar.',
      dillonQuietNote:
        'Still, I noticed he angled one brass vent toward my damp coat so my sleeves would dry.'
    },
    {
      id: 'ignis_ext_3',
      topicTag: 'Sweatshop Invoices & Tax Receipts',
      dillonSpeech:
        'Foreman Malachi still has not paid me for those extra six inches of wingspan velvet on your autumn cloak...',
      npcInterrupt:
        'Outrageous! Hand me a quill and I will stamp your receipt with a fireproof lien. Nobody cheats my seamster under my own exemption!',
      dillonQuietNote:
        'Having an alchemical dragon back up my payroll claim might be the best union benefit in Toronno.'
    }
  ],

  npc_quack: [
    {
      id: 'quack_ext_1',
      topicTag: 'Mesmeric Doubt in Kensington',
      dillonSpeech:
        'Dr. Jung-Quack, be honest for ten seconds. Do you actually believe in hypnotic rapport, or do people just feel better once somebody listens...',
      npcInterrupt:
        'Aha! Defensive skepticism masking an acute need for warm turnip soup! Sit still while I check your aura with this brass soup ladle.',
      dillonQuietNote:
        'He definitely bought that brass ladle at a thrift stall on Augusta. Still, it made me laugh.'
    },
    {
      id: 'quack_ext_2',
      topicTag: 'Eight of Disks & Craftsmanship',
      dillonSpeech:
        'Crowley titled the Eight of Disks Prudence, Sun in Virgo, patient small craft. That feels a lot closer to sewing honest hems than grand rituals...',
      npcInterrupt:
        'Brilliant insight, terrible for my high-ticket candle margins! Never tell Kensington customers that quiet patience is free, Dillon!',
      dillonQuietNote:
        'He winked behind those crooked spectacles and handed me a spare nub of beeswax anyway.'
    },
    {
      id: 'quack_ext_3',
      topicTag: 'Ewk & Forgotten Addresses',
      dillonSpeech:
        'Have you ever had a patient remember a friend’s tea cup and scarf with total clarity, yet draw a complete blank on their face...',
      npcInterrupt:
        'Constantly! The unconscious edits out faces when the feeling is too bright for a damp Tuesday. Keep the scarf memory and eat your greens.',
      dillonQuietNote:
        'For a man with a turnip-stamped diploma, he occasionally lands right on the mark.'
    }
  ],

  npc_brenda: [
    {
      id: 'brenda_ext_1',
      topicTag: 'Cairo 1904 & Museum Labels',
      dillonSpeech:
        'Curator Brenda, I love that Crowley saw the Stele of Ankh-af-na-Khonsu under glass in Cairo and heard an entire Aeon answer back...',
      npcInterrupt:
        'Yes, well, our museum trustees still prefer "Painted Cedar Panel, Provenance Pending." Keep your elbows off the mahogany trim, Dillon.',
      dillonQuietNote:
        'I tucked my elbows in. Even behind low glass, the painted wings look awake tonight.'
    },
    {
      id: 'brenda_ext_2',
      topicTag: 'Two of Cups & Quiet Symmetry',
      dillonSpeech:
        'Look at the Two of Cups, Venus in Cancer. Two lotuses pouring into one calm basin without spilling a drop onto the limestone...',
      npcInterrupt:
        'If only our late visitors poured their raincoats with half that grace. Your boots are leaving tiny crimson commas across the gallery.',
      dillonQuietNote:
        'Tiny crimson commas. At least my damp footsteps are properly punctuated.'
    },
    {
      id: 'brenda_ext_3',
      topicTag: 'Bookstore Index Cards',
      dillonSpeech:
        'When I finally get a little bookshop, I want to catalogue every used paperback on cream index cards in neat pencil like your archive drawers...',
      npcInterrupt:
        'Use acid free stock and a 2B lead, Dillon. Smudged ballpoint is the quickest path straight into Qliphothic clutter.',
      dillonQuietNote:
        'Acid free cards and 2B lead. She sounded genuinely proud to pass that along.'
    }
  ],

  npc_maat: [
    {
      id: 'maat_ext_1',
      topicTag: 'Libra, Venus & Exalted Saturn',
      dillonSpeech:
        'Justice Ma’at, the precision of Atu VIII Adjustment gets me every time. Venus rules Libra, yet Saturn is exalted there so grace stays honest...',
      npcInterrupt:
        'Accurate citation, Counselor. Now adjust your collar, straighten your shoulders, and stop dripping lake mist on my marble docket.',
      dillonQuietNote:
        'One nod from Ma’at feels better than a full scholarship at U of T.'
    },
    {
      id: 'maat_ext_2',
      topicTag: 'Hypnotic Alibis in Court',
      dillonSpeech:
        'Has anyone ever walked into Osgoode Hall claiming Aleister Crowley hypnotized them into missing their rent or stealing a streetcar...',
      npcInterrupt:
        'Three times since autumn! The feather weighed their excuses, found them heavier than wet cobblestones, and fined them each a dry umbrella.',
      dillonQuietNote:
        'Note to self: never blame a nineteenth century hypnotist when filing late paperwork.'
    },
    {
      id: 'maat_ext_3',
      topicTag: 'Ewk & Unfinished Ledgers',
      dillonSpeech:
        'I wonder if the forty two assessors ever weigh the promises you forgot you made to someone whose name you barely remember...',
      npcInterrupt:
        'The scales weigh what is alive in your hand tonight, Dillon, not mist you lost five winters ago. Walk cleanly and the balance holds.',
      dillonQuietNote:
        'Her gavel tapped once, soft as a raindrop on brass. My chest actually felt lighter.'
    }
  ],

  npc_vespera: [
    {
      id: 'vespera_ext_1',
      topicTag: 'Khephra Under the Viaduct',
      dillonSpeech:
        'Vespera, watching the red runoff slip toward Lake Aleister makes Qoph and Pisces feel less like a card and more like Toronno’s basement plumbing...',
      npcInterrupt:
        'Watch your tongue near the stone sluice, tailor. Khephra pushes the hidden morning through worse mud than this without complaining.',
      dillonQuietNote:
        'Fair enough. A sacred beetle never once blamed municipal drainage for a slow shift.'
    },
    {
      id: 'vespera_ext_2',
      topicTag: 'Canal Fog & Hypnotic Drift',
      dillonSpeech:
        'Down here by the Lower Don, the steady drip off the bridge girders could put a sleepless horse into a lucid trance in thirty seconds...',
      npcInterrupt:
        'Stay awake on my towpath, lad. If you nod off standing up, my wharf rats will politely trade your spare shoelace for a river pebble.',
      dillonQuietNote:
        'I checked my boots. Both laces intact, though one rat did look mildly disappointed.'
    },
    {
      id: 'vespera_ext_3',
      topicTag: 'Eight of Cups & Walking On',
      dillonSpeech:
        'Saturn in Pisces on the Eight of Cups is Indolence, sitting beside stale puddles instead of climbing back toward higher ground...',
      npcInterrupt:
        'Good catch, Dillon. You have rested your ankles enough beside my canal. Take the stairs back up before the mist thickens.',
      dillonQuietNote:
        'She pointed toward the warm streetlamps on River Street like an old friend checking my bus time.'
    }
  ],

  npc_barnaby: [
    {
      id: 'barnaby_ext_1',
      topicTag: 'Parlor Hypnosis vs Street Barking',
      dillonSpeech:
        'Barnaby, half the commuters on Yonge look hypnotized by the giant neon signs anyway. Does shouting Io Pan actually snap them awake...',
      npcInterrupt:
        'SNAPS THEM RIGHT OUT OF THEIR LOAFERS, TAILOR! One blast of my brass horn beats three solemn lectures on Animal Magnetism!',
      dillonQuietNote:
        'Two commuters did look up from their shoes and smile. Maybe he has a point.'
    },
    {
      id: 'barnaby_ext_2',
      topicTag: 'Capricorn & Three of Disks',
      dillonSpeech:
        'Mars in Capricorn on the Three of Disks is Works, building real brick and timber out of raw mountain stubbornness...',
      npcInterrupt:
        'WORKS! HA! Tell Foreman Malachi my geomantic bones predict he will finally buy you a decent stool before the vernal equinox!',
      dillonQuietNote:
        'A decent padded stool on Row Two would honestly qualify as a high Capricorn miracle.'
    },
    {
      id: 'barnaby_ext_3',
      topicTag: 'Bookstore Grand Opening',
      dillonSpeech:
        'If I ever sign a lease for my little bookshop, promise you will not hand out bone dice right inside the quiet reading corner...',
      npcInterrupt:
        'DEAL! I will stand politely on the curb outside tossing lucky Rubeus rolls and directing every insomniac straight to your kettle!',
      dillonQuietNote:
        'Honestly, Barnaby on the sidewalk and a sleeping cat inside might be an unstoppable Toronno partnership.'
    }
  ],

  npc_friar_vau: [
    {
      id: 'vau_ext_1',
      topicTag: 'Six of Disks & Steady Harmony',
      dillonSpeech:
        'Friar Vau, Moon in Taurus on the Six of Disks is Success, the quiet equilibrium where effort stops straining against its own weight...',
      npcInterrupt:
        'Listen to the eight foot principal stop, Dillon. When the windchest breathes evenly, even cold stone learns how to sing.',
      dillonQuietNote:
        'A warm brass chord hung in the sandstone rafters until my shoulders unclenched.'
    },
    {
      id: 'vau_ext_2',
      topicTag: 'Lake Aleister Foghorn Harmony',
      dillonSpeech:
        'Do you hear that low foghorn drifting up Church Street from Lake Aleister? It sits almost an exact fifth below your lowest pedal...',
      npcInterrupt:
        'Every harbour vessel on the lake is part of my midnight choir whether the captain knows it or not! Hold still and catch the resonance.',
      dillonQuietNote:
        'The foghorn answered right on cue, turning the whole cold block into an accidental cathedral.'
    },
    {
      id: 'vau_ext_3',
      topicTag: 'Doubting the Trance in Quiet Stone',
      dillonSpeech:
        'Sometimes I wonder if I only feel calmer in this nave because the organ drowns out my own rent math for five blessed minutes...',
      npcInterrupt:
        'Five minutes of honest hush is no cheap illusion, my son. Carry the quiet back out to King Street in your coat pocket.',
      dillonQuietNote:
        'No sermon, no pomp. Just a steady bass hum fading cleanly into rain.'
    }
  ],

  npc_tzaddi: [
    {
      id: 'tzaddi_ext_1',
      topicTag: 'Two of Wands & Aries Dominion',
      dillonSpeech:
        'Archon Tzaddi, Mars in Aries on the Two of Wands is Dominion, pure starting fire before hesitation turns it into committee paperwork...',
      npcInterrupt:
        'EXACTLY! Never convene a subcommittee inside your own chest, tailor! Pick your path down Davenport Hill and march!',
      dillonQuietNote:
        'My inner subcommittee just adjourned in mild panic. Probably for the best.'
    },
    {
      id: 'tzaddi_ext_2',
      topicTag: 'Lake Aleister From the Battlements',
      dillonSpeech:
        'From up here on Casa Loma ridge you can see the whole black shelf of Lake Aleister curving past the amber towers like an iron horizon...',
      npcInterrupt:
        'Survey your kingdom cleanly, Dillon! Even a modest tailor owns every streetlamp his boots refuse to surrender to gloom.',
      dillonQuietNote:
        'Grandiose, loud, and oddly bracing against the cold breeze off the escarpment.'
    },
    {
      id: 'tzaddi_ext_3',
      topicTag: 'Refusing Hypnotic Obedience',
      dillonSpeech:
        'What I respect about Atu IV The Emperor is that real Aries will refuses to be hypnotized by cheap brass slogans or loud foremen...',
      npcInterrupt:
        'NOW you understand Tzaddi! Keep your spine upright and nobody in Toronno can sell you a crooked crown.',
      dillonQuietNote:
        'He actually saluted with his brass sextant. My posture survived all the way down the front steps.'
    }
  ],

  npc_daleth: [
    {
      id: 'daleth_ext_1',
      topicTag: 'Four of Wands & Birch Completion',
      dillonSpeech:
        'Sister Daleth, Venus in Aries on the Four of Wands is Completion, where fiery initiative settles into a garden anyone can actually live in...',
      npcInterrupt:
        'Look at the white bark catching the park lamp, Dillon. Even a narrow yard needs quiet roots before it can bloom.',
      dillonQuietNote:
        'The mist smells of wet birch and cedar out here. My lungs feel twice as wide.'
    },
    {
      id: 'daleth_ext_2',
      topicTag: 'Puysé-Gourd & Gentle Rapport',
      dillonSpeech:
        'I keep doubting dramatic stage hypnotism, yet standing quietly beneath your magnetized birches genuinely slows my racing pulse...',
      npcInterrupt:
        'Nothing is forcing your mind, sweet tailor. A quiet tree simply reminds a hurried body how slowly sap rises.',
      dillonQuietNote:
        'No stage tricks, no velvet curtains. Just cold bark and an unhurried breath.'
    },
    {
      id: 'daleth_ext_3',
      topicTag: 'Ewk & the Pressed Birch Leaf',
      dillonSpeech:
        'I found a dry white birch leaf tucked inside page ninety three of my pocket notebook, and I cannot remember whether I put it there or Ewk did...',
      npcInterrupt:
        'Leave it right on page ninety three, dear. Some bookmarks know where the story opens better than we do.',
      dillonQuietNote:
        'I closed the notebook gently so the leaf would not crack. Even Queen West feels kinder tonight.'
    }
  ],

  npc_hanged_porter: [
    {
      id: 'porter_ext_1',
      topicTag: 'Upside Down Puddles & Mem',
      dillonSpeech:
        'Porter Mem, staring into the flooded concourse floor makes the limestone vault look like a deep well opening straight down under Lake Aleister...',
      npcInterrupt:
        'Mind your step around Track Four, lad! If you drop your bookstore notebook down there, you will have to read it upside down forever.',
      dillonQuietNote:
        'I buttoned my coat pocket immediately. Reading Knee-Ache inverted sounds like a headache.'
    },
    {
      id: 'porter_ext_2',
      topicTag: 'Six of Swords & Quiet Science',
      dillonSpeech:
        'Mercury in Aquarius on the Six of Swords is Science, clear balance cutting clean through foggy assumptions without shouting...',
      npcInterrupt:
        'Clear balance is lovely, Dillon, though right now your right boot is filling with rainwater while you admire the diagram.',
      dillonQuietNote:
        'He spotted the puddle before I did, and he is hanging upside down twelve feet up.'
    },
    {
      id: 'porter_ext_3',
      topicTag: 'Hypnotic Schedules & Late Trains',
      dillonSpeech:
        'Sometimes I think the whole commuter timetable is just polite mass hypnosis so nobody notices how strange midnight Union Station really is...',
      npcInterrupt:
        'Next express to Quiet Sanity departs whenever you stop checking your watch! Take a deep breath and let the 12:10 go without you.',
      dillonQuietNote:
        'Honestly, missing a train on purpose might be the first free decision I made all week.'
    }
  ],

  npc_nuit_keeper: [
    {
      id: 'nuit_ext_1',
      topicTag: 'Heh the Window & Lake Mist',
      dillonSpeech:
        'Keeper Heh, when the mist lifts off Lake Aleister for five seconds, the black water inside your cistern holds twice as many stars as the sky...',
      npcInterrupt:
        'Do not count them, tailor. Counting turns Nuit’s sky into an inventory sheet, and you already have enough of those on Spadina.',
      dillonQuietNote:
        'She is right. Looking without tallying makes the dark granite room feel wide as a bay.'
    },
    {
      id: 'nuit_ext_2',
      topicTag: 'Five of Swords & Dropping Spite',
      dillonSpeech:
        'Venus in Aquarius on the Five of Swords warns how petty arguments sour clean air into Defeat. I probably owe my coworkers a quieter mood...',
      npcInterrupt:
        'Bring them warm tea tomorrow instead of a speech, Dillon. Aquarius prefers an open window over an apology essay.',
      dillonQuietNote:
        'A thermos of ginger tea for Row Two. Much simpler and twice as kind.'
    },
    {
      id: 'nuit_ext_3',
      topicTag: 'Ewk Under the Starlight',
      dillonSpeech:
        'Did Ewk ever come down these market steps to look into the cistern, or am I just putting a missing friend into every quiet room I like...',
      npcInterrupt:
        'Every quiet room keeps space for everyone you have ever loved, remembered or not. Rest your elbows on the rim and breathe.',
      dillonQuietNote:
        'The silver ripples closed around my reflection like a calm hand on my shoulder.'
    }
  ],

  npc_alchemist_twins: [
    {
      id: 'twins_ext_1',
      topicTag: 'Eight of Swords & Tangled Thought',
      dillonSpeech:
        'Zain and Solve, Jupiter in Gemini on the Eight of Swords is Interference, when two clever ideas tangle until you forget to step through the door...',
      npcInterrupt:
        'Zain: "Like standing in our greenhouse doorway for ten minutes!" Solve: "Step inside before you let all the warm fern steam out onto Gerrard!"',
      dillonQuietNote:
        'Caught red handed. I stepped inside and let the heavy iron door latch behind me.'
    },
    {
      id: 'twins_ext_2',
      topicTag: 'Hypnotism & Twin Polarity',
      dillonSpeech:
        'Wait, if one half of my mind suspects Crowley hypnotized Toronno and the other half thinks I am just overtired, which twin wins...',
      npcInterrupt:
        'Solve: "Neither!" Zain: "Marry the skeptic to the dreamer over hot mint tea and stop pacing past our orchids!"',
      dillonQuietNote:
        'Marrying the skeptic to the dreamer sounds suspiciously like how a good bookstore gets built.'
    },
    {
      id: 'twins_ext_3',
      topicTag: 'Bookstore Ferns & Warm Glass',
      dillonSpeech:
        'I swear one tall Boston fern near my future checkout counter would make winter on Spadina fifty percent more survivable...',
      npcInterrupt:
        'Together: "Take a cutting from the south bench!" Solve: "Just promise never to water it with lukewarm lager from those six brothers!"',
      dillonQuietNote:
        'They tucked a damp fern sprig into wax paper for me. My future shop already has a houseplant.'
    }
  ],

  npc_shiva_broker: [
    {
      id: 'shiva_ext_1',
      topicTag: 'Nine of Swords & Bay Street Insomnia',
      dillonSpeech:
        'Broker Peh, Mars in Gemini on the Nine of Swords is Cruelty, that 3 AM loop where your own brain cross examines every mistake you made since 2019...',
      npcInterrupt:
        'LIQUIDATE THAT LOOP IMMEDIATELY! Open the Eye of Shiva on your own anxiety and watch those petty memos turn into clean confetti!',
      dillonQuietNote:
        'A surprisingly useful pep talk from a financier whose hat is still faintly smouldering.'
    },
    {
      id: 'shiva_ext_2',
      topicTag: 'Lake Aleister Fog vs Glass Spires',
      dillonSpeech:
        'I love watching plain grey fog off Lake Aleister erase the top forty floors of Bay Street without filing a single zoning variance...',
      npcInterrupt:
        'NATURE ALWAYS WINS THE QUARTER, DILLON! Look at those marble lobbies trembling while the mist drifts past for free!',
      dillonQuietNote:
        'Free fog beating billion dollar obsidian towers. Hard not to root for the lake.'
    },
    {
      id: 'shiva_ext_3',
      topicTag: 'Commercial Rent & Small Bookshops',
      dillonSpeech:
        'Seriously though, how does anybody afford a narrow brick storefront downtown without selling their soul to a glass counting house...',
      npcInterrupt:
        'FIND A CROOKED BASEMENT STEP WITH A STICKY BELL! Landlords overlook rooms that smell of cedar and old paperbacks. Buy low, read high!',
      dillonQuietNote:
        'Crooked steps and a sticky brass bell. That actually fits my budget.'
    }
  ],

  npc_charioteer: [
    {
      id: 'charioteer_ext_1',
      topicTag: 'Three of Cups & Rainy Commuters',
      dillonSpeech:
        'Conductor Cheth, Mercury in Cancer on the Three of Cups is Abundance, like when the 504 pulls up warm and dry right as your umbrella flips inside out...',
      npcInterrupt:
        'STEP ALL THE WAY BACK PAST THE WHITE LINE! Abundance works best when nobody stands blocking the fare box admiring their boots!',
      dillonQuietNote:
        'I moved toward the rear heater. The brass rail still hums with steady viaduct static.'
    },
    {
      id: 'charioteer_ext_2',
      topicTag: 'Hypnotic Sway of the 504',
      dillonSpeech:
        'Between the rocking bogies and the yellow stop lights blurring across the wet glass, riding the 504 at 2 AM feels like legal mesmerism...',
      npcInterrupt:
        'KEEP ONE EYE ON BROADVIEW, KID! I am steering four kerubic sphinxes through fog, not running a rolling nap room for tailors!',
      dillonQuietNote:
        'Fair enough, though the heater under seat four is doing heroic work on my frozen shins.'
    },
    {
      id: 'charioteer_ext_3',
      topicTag: 'Lake Aleister Trolley Sparks',
      dillonSpeech:
        'Whenever your pantograph throws a blue spark over the bridge, it looks like a lighthouse signal answering the ferries out on Lake Aleister...',
      npcInterrupt:
        'THAT IS JUST WET COPPER AND PURE WILL! Hold the strap, Dillon. We are taking the curve onto King without spilling a drop of the Graal.',
      dillonQuietNote:
        'Smooth turn, zero spilled Graal, and we even beat the red light at Parliament.'
    }
  ],

  npc_kether_child: [
    {
      id: 'kether_ext_1',
      topicTag: 'Hypnotism Doubt & Clear Air',
      dillonSpeech:
        'Wait, if I stopped asking whether Crowley hypnotized Toronno and simply noticed the cold rain on my hand, would the whole spell dissolve...',
      npcInterrupt:
        '[The silent child tilts his head, holds out one small palm to catch a single raindrop, and shows Dillon the bright clear bead resting unshaken on his skin.]',
      dillonQuietNote:
        'Not a drop of red in it. Just plain clear rain, cool and awake.'
    },
    {
      id: 'kether_ext_2',
      topicTag: 'Lake Aleister & Zero Equals Two',
      dillonSpeech:
        'Down south Lake Aleister reflects the clouds so cleanly you cannot tell where the dark water ends and the mist begins, like zero splitting into two...',
      npcInterrupt:
        '[He traces two gentle half circles in the air with his green reed until they join into a quiet ring, then taps his lips with a warm smile.]',
      dillonQuietNote:
        'Two halves making zero fuss. Sometimes the quietest answer in Queen’s Park is the clearest.'
    },
    {
      id: 'kether_ext_3',
      topicTag: 'Ewk & the Unwritten Page',
      dillonSpeech:
        'Do you think when morning finally reaches Spadina, I will remember Ewk’s face, or am I supposed to carry the warmth and open the door anyway...',
      npcInterrupt:
        '[The hooded child sets a small folded paper boat on the rim of his violin case and nudges it gently toward Dillon’s boot, smelling faintly of cedar tea.]',
      dillonQuietNote:
        'I tucked the folded boat inside my pocket. Funny how light a paper craft feels when you stop clutching it.'
    }
  ]
};


