/**
 * Inter-NPC relationship opinions ("Did you know about...") connecting Toronno characters
 * whose real-world counterparts shared documented friendships, mentorships, or rivalries.
 * All names and references strictly use Toronno parody names.
 */

export interface NpcRelationshipOpinion {
  /** Parody NPC ID of the person being asked about */
  targetId: string;
  /** Display label shown in the "Did you know about..." button */
  targetName: string;
  /** Overall vibe of their historical/real-life bond */
  stance: 'warm' | 'mixed' | 'rival';
  /** The speaking NPC's in-character opinion of the target */
  opinion: string;
  /** Short dry reaction from Dillon */
  dillonReply: string;
}

export const NPC_RELATIONSHIP_OPINIONS: Record<string, NpcRelationshipOpinion[]> = {
  // === BILLIONAIRES ===
  wanderer_mario_amadeus: [
    {
      targetId: 'wanderer_simp_oldguy',
      targetName: 'Simp Oldguy',
      stance: 'rival',
      opinion:
        'Simp Oldguy? Look, I helped build his early engine room before I walked out the fire exit. He treats an existential cliff like a product launch with confetti cannons. Nice enough at dinner, terrifying anywhere near a deployment switch.',
      dillonReply: 'Sounds like a polite schism over whether the apocalypse should have a subscription tier.'
    },
    {
      targetId: 'wanderer_allen_mask',
      targetName: 'Allen Mask',
      stance: 'rival',
      opinion:
        'Allen Mask yells about civilization-ending peril every Tuesday and then ships a louder megaphone on Wednesday. At least my panic comes with footnotes and a safety checklist.',
      dillonReply: 'Footnoted panic is still somehow more soothing than shouting from a rocket pad.'
    }
  ],
  wanderer_simp_oldguy: [
    {
      targetId: 'wanderer_mario_amadeus',
      targetName: 'Mario Amadeus',
      stance: 'mixed',
      opinion:
        'Mario is super smart—genuinely brilliant researcher back when we shared a whiteboard. He just prefers writing forty-page cautionary essays while I prefer raising seven trillion dollars before lunch. Different vibes, both totally valid!',
      dillonReply: 'You say "totally valid" the way a landlord says "market adjustment."'
    },
    {
      targetId: 'wanderer_allen_mask',
      targetName: 'Allen Mask',
      stance: 'rival',
      opinion:
        'Allen and I co-founded the whole thing together, and honestly I wish him well, even when he is filing three lawsuits before breakfast and subtweeting me from orbit. It is a lot of energy.',
      dillonReply: 'Co-founders turning into midnight rivals is practically an old occult tradition.'
    }
  ],
  wanderer_allen_mask: [
    {
      targetId: 'wanderer_count_tromped',
      targetName: 'Count Daniel Tromped',
      stance: 'rival',
      opinion:
        'Count Daniel Tromped! Look, I ran his whole CATZ initiative—the Commission for Arbitrary Trimming & Zealotry—showed up with a shiny ceremonial chainsaw, cut half the parchment clerks before lunch, and the second I questioned his giant gold-plated spending bill he started shouting at me online! Unbelievable lack of engineering discipline.',
      dillonReply: 'A chainsaw budget committee called CATZ ending in a midnight posting feud feels painfully inevitable.'
    },
    {
      targetId: 'wanderer_simp_oldguy',
      targetName: 'Simp Oldguy',
      stance: 'rival',
      opinion:
        'Simp Oldguy! I literally put up the seed money and picked the name, and five minutes later he turns it into a corporate tollbooth! Unbelievable. First-principles betrayal, honestly.',
      dillonReply: 'You two argue like rival lodge officers over who bought the original wax candles.'
    },
    {
      targetId: 'wanderer_mike_sugarmountain',
      targetName: 'Mike Sugarmountain',
      stance: 'rival',
      opinion:
        'Mike Sugarmountain challenged me to a cage match in a Roman ruin and then kept practicing choke holds like an overly enthusiastic hall monitor. Zero rocket thrust, pure jiu-jitsu spam.',
      dillonReply: 'Two billionaires nearly wrestling in antique sandals feels like a rejected Tarot card.'
    },
    {
      targetId: 'wanderer_jack_benzos',
      targetName: 'Jack Benzos',
      stance: 'rival',
      opinion:
        'Jack Benzos has been building a space capsule for twenty years and still mostly delivers cardboard boxes to porches. Nice shiny dome, though. Very aerodynamic.',
      dillonReply: 'I just want my secondhand books delivered dry, frankly.'
    }
  ],
  wanderer_mike_sugarmountain: [
    {
      targetId: 'wanderer_allen_mask',
      targetName: 'Allen Mask',
      stance: 'rival',
      opinion:
        'Look, Allen is an intense guy—I actually respect the ambition—but if you schedule a friendly sparring match you should show up on the mat instead of posting memes at 3 AM. Connection works better face to face.',
      dillonReply: 'Hearing "face to face" from the architect of endless scrolling is deeply surreal.'
    },
    {
      targetId: 'wanderer_will_gatekeeper',
      targetName: 'Will Gatekeeper',
      stance: 'warm',
      opinion:
        'Will Gatekeeper was actually a huge mentor to me early on—same unfinished college trajectory, same fondness for quiet sweaters. He taught me how to stay calm when Congress asks how the internet works.',
      dillonReply: 'A fellowship of matching knitwear and awkward testimony.'
    }
  ],
  wanderer_will_gatekeeper: [
    {
      targetId: 'wanderer_allen_mask',
      targetName: 'Allen Mask',
      stance: 'rival',
      opinion:
        'Allen is a very bright engineer, no question, though he gets weirdly personal whenever anyone points out basic battery math or hedges a stock position. A little spreadsheets-and-patience never hurt anybody.',
      dillonReply: 'Calm spreadsheet disapproval somehow stings worse than shouting.'
    },
    {
      targetId: 'wanderer_mike_sugarmountain',
      targetName: 'Mike Sugarmountain',
      stance: 'warm',
      opinion:
        'Mike listens carefully when you walk him through long-term systems. We disagree on half of social media, sure, but at least he reads the briefing binder instead of throwing it into low orbit.',
      dillonReply: 'High praise indeed in this neighbourhood.'
    }
  ],
  wanderer_jack_benzos: [
    {
      targetId: 'wanderer_allen_mask',
      targetName: 'Allen Mask',
      stance: 'rival',
      opinion:
        'Allen loves dramatic headlines; I prefer relentless operational cadence and two-day fulfillment. Space is a marathon, not a midnight posting spree—step by step, ferociously.',
      dillonReply: 'That sounded suspiciously like a motivational poster glued to a warehouse pillar.'
    },
    {
      targetId: 'wanderer_will_gatekeeper',
      targetName: 'Will Gatekeeper',
      stance: 'warm',
      opinion:
        'Will and I were practically neighbours across the water back home. Both of us started with obsessive bookishness—he chose operating systems, I started by shipping books out of a garage. Respect the craft.',
      dillonReply: 'If only you had stopped at a quiet little bookshop instead of swallowing every street corner.'
    }
  ],

  // === PSYCHOLOGISTS & HYPNOTISTS ===
  wanderer_sigmund_frayed: [
    {
      targetId: 'wanderer_carl_hung_up',
      targetName: 'Carl Hung-Up',
      stance: 'rival',
      opinion:
        'Carl Hung-Up! I anointed him my crown prince, and the moment my back was turned he ran off chasing medieval alchemists, golden scarabs, and mystical archetypes! A tragic waste of a very tidy clinical mind.',
      dillonReply: 'Honestly, chasing medieval alchemists sounds like a solid career upgrade.'
    },
    {
      targetId: 'wanderer_alfred_addler_pate',
      targetName: 'Alfred Addler-Pate',
      stance: 'rival',
      opinion:
        'Alfred Addler-Pate sat in my Wednesday circle for years and then announced everything is "inferiority" instead of repressed desire. Pure bourgeois revisionism—he couldn’t bear the depths!',
      dillonReply: 'Every Wednesday study group in history eventually splits over ego and seating arrangements.'
    },
    {
      targetId: 'wanderer_jean_martin_char_coat',
      targetName: 'Jean-Martin Char-Coat',
      stance: 'warm',
      opinion:
        'Ah, Char-Coat—there was a master! Watching him at the Salpêtrière changed my entire life. Without his theatrical demonstrations of hypnosis, I might still be peering at eel nerves under a microscope.',
      dillonReply: 'So modern psychoanalysis began in a candlelit Parisian lecture hall.'
    }
  ],
  wanderer_carl_hung_up: [
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'mixed',
      opinion:
        'Old Frayed was like a stern father who built a magnificent cellar and then forbade anyone from looking out the attic window. I loved the man deeply, even when he fainted mid-argument over peat-bog mummies!',
      dillonReply: 'Fainting mid-argument over peat-bog mummies is an impressive way to win a debate.'
    },
    {
      targetId: 'wanderer_alfred_addler_pate',
      targetName: 'Alfred Addler-Pate',
      stance: 'warm',
      opinion:
        'Addler-Pate saw the power drive where Frayed saw eros—both were half-right, each blinded by his own psychological type! At least Alfred never accused my dreams of being ungrateful.',
      dillonReply: 'Two diagnostic lenses pointing at the same sleepless city.'
    }
  ],
  wanderer_alfred_addler_pate: [
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'rival',
      opinion:
        'Sigmund Frayed wanted disciples, not colleagues. The minute I suggested people strive for belonging and social interest rather than brooding on nursery traumas, he practically changed the locks on Vienna.',
      dillonReply: 'Sounds remarkably like every Toronno occult order after its third meeting.'
    }
  ],
  wanderer_melanie_cline_line: [
    {
      targetId: 'wanderer_donald_winni_cot',
      targetName: 'Donald Winni-Cot',
      stance: 'mixed',
      opinion:
        'Donald Winni-Cot was a wonderfully gifted student of mine—warm, perceptive with children—though he got far too sentimental about "good-enough" cushions and tried to soften my perfectly bracing insights on primal envy.',
      dillonReply: 'Even your praise arrives with a sharpened scalpel.'
    },
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'warm',
      opinion:
        'Frayed laid the whole foundation, and I merely carried his lamp all the way back to the cradle. His daughter never forgave me for it, of course, but the unconscious does not vote on committee minutes.',
      dillonReply: 'The Controversial Discussions sound livelier than a King West bar brawl.'
    }
  ],
  wanderer_donald_winni_cot: [
    {
      targetId: 'wanderer_melanie_cline_line',
      targetName: 'Melanie Cline-Line',
      stance: 'mixed',
      opinion:
        'Melanie taught me more than almost anyone alive, and I remain deeply grateful—yet sometimes I wanted to hand her a warm blanket and remind her that an actual mother in a real room matters too, not just phantasy!',
      dillonReply: 'A warm blanket and an actual room—Coalbucket would immediately endorse you.'
    }
  ],
  wanderer_mesmer_eyes: [
    {
      targetId: 'wanderer_puysegourd',
      targetName: 'Marquis de Puysé-Gourd',
      stance: 'mixed',
      opinion:
        'My dear Puysé-Gourd! A loyal pupil at first, until he threw away my brass baquets, magnetized an elm tree in the village square, and credited everything to "will and imagination" instead of real celestial fluid! Charming aristocrat, terrible physicist.',
      dillonReply: 'To be fair, an elm tree is easier to move through customs than an iron tub.'
    }
  ],
  wanderer_puysegourd: [
    {
      targetId: 'wanderer_mesmer_eyes',
      targetName: 'Franz Anton Mesmer-Eyes',
      stance: 'warm',
      opinion:
        'Without Mesmer-Eyes I would never have discovered lucid somnambulism! He insisted on lilac robes and glass harmonicas, bless him, whereas I found a quiet voice and genuine goodwill worked twice as gently.',
      dillonReply: 'Kindness plus a magnetized tree—surprisingly ahead of its time.'
    }
  ],
  wanderer_jean_martin_char_coat: [
    {
      targetId: 'wanderer_hippolyte_bern_hum',
      targetName: 'Hippolyte Bern-Hum',
      stance: 'rival',
      opinion:
        'That provincial Bern-Hum in Nancy! He claims my three grand neurological stages are mere "suggestion"—as if a Parisian professor of neurology could be fooled by theatre! Absurd!',
      dillonReply: 'Though putting patients under spotlights in an amphitheatre does invite a little theatre.'
    },
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'warm',
      opinion:
        'Young Frayed? Sharp eyes, relentless note-taker, translated my lectures into German! Took the whole thing into rather scandalous bedrooms afterward, naturally, but the boy had real fire.',
      dillonReply: 'He certainly never lost the habit of taking relentless notes.'
    }
  ],
  wanderer_hippolyte_bern_hum: [
    {
      targetId: 'wanderer_jean_martin_char_coat',
      targetName: 'Jean-Martin Char-Coat',
      stance: 'rival',
      opinion:
        'Char-Coat is a brilliant anatomist, truly, yet his hypnotic wards are pure rehearsed suggestion! Anyone can enter trance—you don’t need a grand Parisian diagnosis, only an ordinary human mind listening closely.',
      dillonReply: 'That sounds suspiciously close to what Crowley wrote about ordinary focus.'
    }
  ],

  // === PHILOSOPHERS ===
  wanderer_friedrich_knee_ache: [
    {
      targetId: 'wanderer_arthur_schopen_sigher',
      targetName: 'Arthur Schopen-Sigher',
      stance: 'mixed',
      opinion:
        'Old Schopen-Sigher was my great educator—the one honest man who stared into the abyss without pious sugar! Yet his final answer was to resign and turn out the lights, whereas I say: dance in the lightning and shout YES!',
      dillonReply: 'Grateful student, vehement mutiny—classic philosophical succession.'
    }
  ],
  wanderer_arthur_schopen_sigher: [
    {
      targetId: 'wanderer_gwf_haggle',
      targetName: 'G.W.F. Haggle',
      stance: 'rival',
      opinion:
        'G.W.F. Haggle?! That puffed-up windbag scheduled his lectures opposite mine in Berlin and poisoned an entire century with pompous nonsense! My poodle had clearer metaphysics than Haggle.',
      dillonReply: 'I think your resentment just warmed this street corner by two degrees.'
    },
    {
      targetId: 'wanderer_friedrich_knee_ache',
      targetName: 'Friedrich Knee-Ache',
      stance: 'mixed',
      opinion:
        'Knee-Ache actually read my pages closely—rare enough!—and then got far too excited about joy and hammers. Youthful excess, though at least the fellow knew how to turn a sentence.',
      dillonReply: 'High praise from a man who barely approves of being born.'
    }
  ],
  wanderer_jean_paul_sar_tram: [
    {
      targetId: 'wanderer_simone_de_bow_voir',
      targetName: 'Simone de Bow-Voir',
      stance: 'warm',
      opinion:
        'Simone is the sharpest reader I have ever known—every page I ever trusted went past her pencil first. Our pact was total honesty, endless coffee, and never pretending freedom is comfortable.',
      dillonReply: 'An intellectual partnership built on black coffee and ruthless margin edits.'
    },
    {
      targetId: 'wanderer_albert_cam_moose',
      targetName: 'Albert Cam-Moose',
      stance: 'rival',
      opinion:
        'Cam-Moose and I were brothers in the smoky cafes once, until his noble Mediterranean moralizing collided with the messy dirt of history. We stopped speaking—a pity, honestly, even if I still think I was right.',
      dillonReply: 'You can still hear the ache underneath the Parisian pride.'
    }
  ],
  wanderer_simone_de_bow_voir: [
    {
      targetId: 'wanderer_jean_paul_sar_tram',
      targetName: 'Jean-Paul Sar-Tram',
      stance: 'warm',
      opinion:
        'Jean-Paul and I argued over everything from phenomenology to terrible hotel curtains for fifty years. People keep treating me as his footnote when half the clearest arguments were mine to begin with—and he knew it!',
      dillonReply: 'I would never dare call you anyone’s footnote.'
    },
    {
      targetId: 'wanderer_albert_cam_moose',
      targetName: 'Albert Cam-Moose',
      stance: 'mixed',
      opinion:
        'Albert had extraordinary charm and a fierce tenderness for sunlight and ordinary people. Watching his friendship with Jean-Paul shatter in public reviews was one of the saddest winters of my life.',
      dillonReply: 'Brilliant people rarely break up quietly.'
    }
  ],
  wanderer_albert_cam_moose: [
    {
      targetId: 'wanderer_jean_paul_sar_tram',
      targetName: 'Jean-Paul Sar-Tram',
      stance: 'rival',
      opinion:
        'Jean-Paul prefers abstract systems from a warm cafe armchair; I prefer defending living flesh from every tidy ideology that excuses cruelty. We toasted together once, before the ink turned bitter.',
      dillonReply: 'Living flesh over tidy systems—that resonates in a city this damp.'
    }
  ],
  wanderer_plato_play_dough: [
    {
      targetId: 'wanderer_socrates_sock_rates',
      targetName: 'Socrates Sock-Rates',
      stance: 'warm',
      opinion:
        'Socrates was the bravest, strangest, wisest nuisance Athens ever produced. Everything I wrote was an attempt to keep his voice breathing after the city silenced him.',
      dillonReply: 'Turning a mentor’s questions into an entire philosophical library.'
    },
    {
      targetId: 'wanderer_aristotle_airy_stroll',
      targetName: 'Aristotle Airy-Stroll',
      stance: 'mixed',
      opinion:
        'Twenty years Aristotle studied at my Academy—brightest pupil of the lot!—and the instant he leaves he starts categorizing seashells and muttering that my Eternal Forms are "poetic metaphors." Ungrateful genius.',
      dillonReply: 'Every star pupil eventually opens a rival school down the block.'
    }
  ],
  wanderer_aristotle_airy_stroll: [
    {
      targetId: 'wanderer_plato_play_dough',
      targetName: 'Plato Play-Dough',
      stance: 'warm',
      opinion:
        'Plato is dear to me, truly—my teacher for two decades—yet truth is dearer still. You don’t need a floating realm of invisible Forms to understand a real Toronno oak tree or a decent pair of boots!',
      dillonReply: 'Respectful disagreement with a foot firmly planted on the cobblestones.'
    }
  ],
  wanderer_socrates_sock_rates: [
    {
      targetId: 'wanderer_plato_play_dough',
      targetName: 'Plato Play-Dough',
      stance: 'warm',
      opinion:
        'Young Plato? Wonderful lad, though he puts an awful lot of grand speeches into my mouth that I am fairly sure I never delivered! Still, someone had to take notes since I refused to write a word.',
      dillonReply: 'Every great talker needs one obsessive friend with a notebook.'
    }
  ],
  wanderer_immanuel_cant: [
    {
      targetId: 'wanderer_david_hum_drum',
      targetName: 'David Hum-Drum',
      stance: 'warm',
      opinion:
        'David Hum-Drum interrupted my dogmatic slumber! Without that cheery Scottish sceptic poking holes in causality, I might have slept peacefully through the entire eighteenth century.',
      dillonReply: 'A polite Scotsman shaking awake the most punctual man in Königsberg.'
    }
  ],
  wanderer_david_hum_drum: [
    {
      targetId: 'wanderer_jean_jacques_rou_socks',
      targetName: 'Jean-Jacques Rou-Socks',
      stance: 'rival',
      opinion:
        'Poor Rou-Socks! I sheltered him in England out of sheer kindness, arranged a pension, fed him tea, and within six months he was convinced I was the mastermind of a continent-wide conspiracy against him! Exhausting houseguest.',
      dillonReply: 'Never invite a sensitive romantic philosopher to stay in your spare bedroom.'
    }
  ],
  wanderer_karl_marx_down: [
    {
      targetId: 'wanderer_gwf_haggle',
      targetName: 'G.W.F. Haggle',
      stance: 'mixed',
      opinion:
        'Old Haggle had the dialectic completely right—only he was standing it upside down on its head in the clouds! I merely turned him right side up onto his material boots in the factory mud.',
      dillonReply: 'Spad-Aina’s sweatshop floor definitely keeps any dialectic grounded.'
    }
  ],
  wanderer_gwf_haggle: [
    {
      targetId: 'wanderer_arthur_schopen_sigher',
      targetName: 'Arthur Schopen-Sigher',
      stance: 'rival',
      opinion:
        'Ah, that perpetually scowling fellow who booked his seminars at my exact hour and then lectured to an empty bench? History moves through World-Spirit, not sulking in a boarding house!',
      dillonReply: 'Academic grudges really do outlive empires.'
    }
  ],
  wanderer_hannah_ar_endt: [
    {
      targetId: 'wanderer_martin_hide_digger',
      targetName: 'Martin Hide-Digger',
      stance: 'mixed',
      opinion:
        'Martin taught me what passionate thinking felt like when I was eighteen—and later broke my heart with how catastrophically blind a brilliant philosopher can be in politics. A genius in a forest hut who tripped over reality.',
      dillonReply: 'That might be the most devastating two-sentence biography I have ever heard.'
    }
  ],
  wanderer_martin_hide_digger: [
    {
      targetId: 'wanderer_hannah_ar_endt',
      targetName: 'Hannah Ar-Endt',
      stance: 'warm',
      opinion:
        'Hannah possessed a lucidity that cut straight through academic fog—she saw the public square where I stayed listening to pine needles. I owed her far more honesty than I managed to give.',
      dillonReply: 'Even a man who speaks in compound German nouns knows when he fell short.'
    }
  ],
  wanderer_ludwig_wit_end_stein: [
    {
      targetId: 'salon_russell',
      targetName: 'Bertrand Rustle',
      stance: 'mixed',
      opinion:
        'Rustle saved me from engineering and encouraged my early work—for which I owe him everything—yet his introduction to my book completely missed the silent point! Talking to him later felt like explaining music to a calculator.',
      dillonReply: 'Nothing stings like a mentor writing a glowing preface that misses your whole thesis.'
    }
  ],

  // === NOBLES ===
  wanderer_barron_oborma: [
    {
      targetId: 'wanderer_count_tromped',
      targetName: 'Count Daniel Tromped',
      stance: 'rival',
      opinion:
        'Look—uh—Count Daniel Tromped and I have a very different vision of stewardship. I poked fun at him once at a dinner, and somehow he has been talking about it for a decade. Can we rise above that? Yes, we can!',
      dillonReply: 'One banquet roast echoing through eternity.'
    },
    {
      targetId: 'wanderer_marques_klingon',
      targetName: 'Marques Will Klingon',
      stance: 'mixed',
      opinion:
        'Will Klingon is a gifted storyteller—you have to hand him that—though every time we shared a stage he ran twenty minutes over time and somehow brought up his saxophone. Can we still collaborate? Yes, we can.',
      dillonReply: 'Nobody in Toronno can keep Will Klingon under twenty minutes.'
    }
  ],
  wanderer_count_tromped: [
    {
      targetId: 'wanderer_allen_mask',
      targetName: 'Allen Mask',
      stance: 'rival',
      opinion:
        'Allen Mask—look, great guy at first, very enthusiastic with CATZ, the Commission for Arbitrary Trimming & Zealotry, everyone knows CATZ was my idea! Nobody could know how many spreadsheets he deleted! Then he got very touchy about his little electric carriages and started posting bigly rude things—sad!',
      dillonReply: 'You two went from matching chainsaws to bitter exes in record time.'
    },
    {
      targetId: 'wanderer_barron_oborma',
      targetName: 'Barron O’Borma',
      stance: 'rival',
      opinion:
        'Barron O’Borma—very overrated, everyone knows it! Tremendous speeches, zero deals, and frankly my crowd sizes in Toronno are bigly larger, no-one could know how much larger, believe me!',
      dillonReply: 'We are standing on an empty street corner at midnight, Count.'
    },
    {
      targetId: 'wanderer_earl_hedge',
      targetName: 'Earl George Double-You Hedge',
      stance: 'rival',
      opinion:
        'Earl Hedge? Very sleepy dynasty, no-one could know how much of a mess they left, everyone knows I never got along with the Hedge clan—though honestly his little paintings are cute, very low-energy!',
      dillonReply: 'I politely declined his painting earlier, actually.'
    }
  ],
  wanderer_marques_klingon: [
    {
      targetId: 'wanderer_earl_hedge',
      targetName: 'Earl George Double-You Hedge',
      stance: 'warm',
      opinion:
        'Hey now, George Hedge and I actually became total buddies once we left office! Folks are shocked, right? You put two retired nobles on a porch with iced tea and suddenly we’re practically brothers—depending on what "brothers" is.',
      dillonReply: 'Please don’t start defining "is" again, Marques.'
    }
  ],
  wanderer_earl_hedge: [
    {
      targetId: 'wanderer_marques_klingon',
      targetName: 'Marques Will Klingon',
      stance: 'warm',
      opinion:
        'Heh, good ol’ Will Klingon! Folks misunderestimate how well we get along—my own dad called him my "brother from another mother." Just keep an eye on your barbecue ribs when he’s around, heh!',
      dillonReply: 'Warmest rivalry reversal in the whole noble quarter.'
    }
  ],
  wanderer_lord_regent: [
    {
      targetId: 'wanderer_esquire_carver',
      targetName: 'Esquire Johnny Carver',
      stance: 'rival',
      opinion:
        'Well now, Johnny Carver is a decent, kindly fellow—truly—but his economic policies gave me goosebumps! I tore his solar panels off the roof and explained trickle-down economics with a warm smile.',
      dillonReply: 'Johnny Carver still seems noticeably happier than you, Lord Regent.'
    }
  ],
  wanderer_esquire_carver: [
    {
      targetId: 'wanderer_lord_regent',
      targetName: 'Lord Reginald Regent',
      stance: 'mixed',
      opinion:
        'Reginald Regent beat me fair and square, and I never held personal malice in my heart—though I do still think tearing down those solar panels and neglecting folks who needed a hand was a terrible shame.',
      dillonReply: 'You might be the only genuinely gracious noble on this whole map.'
    }
  ],
  wanderer_knight_cannydie: [
    {
      targetId: 'wanderer_viscount_nixxit',
      targetName: 'Viscount Robert Nixxit',
      stance: 'rival',
      opinion:
        'Ask not why Viscount Nixxit sweated through our great television debate—ask what a fresh shave and calm posture can do for a man under studio lights! Fierce rival, poor lighting choices.',
      dillonReply: 'Television lighting really did decide history.'
    }
  ],
  wanderer_viscount_nixxit: [
    {
      targetId: 'wanderer_knight_cannydie',
      targetName: 'High-Knight Jack F. Cannydie',
      stance: 'rival',
      opinion:
        'Cannydie had glamorous hair and rich friends—nobody ever mentions how close those tallies actually were! And for the record, I did NOT sabotage his podium! BTW: I am not a crook.',
      dillonReply: 'Nobody even accused you of touching the podium, Viscount.'
    }
  ],

  // === CINEMA DIRECTORS ===
  dir_francois_truffe: [
    {
      targetId: 'dir_jean_reblanc',
      targetName: 'Jean Reblanc',
      stance: 'warm',
      opinion:
        'Ah, Jean Reblanc—mon maître absolu, mon ami! His cinema breathes like a warm brioche stuffed wiz fresh black Périgord truffles—humane, generous, très vivant! Only do NOT call him a painter, mon cher, unless you wish a copper sauté pan launched at your head wiz deep focus!',
      dillonReply: 'Good tip—I will strictly praise his camera tracking shots and never mention paint.'
    },
    {
      targetId: 'dir_jacques_taxi',
      targetName: 'Jacques Taxi',
      stance: 'warm',
      opinion:
        'Ah, Jacques Taxi! A pure visual poet of ze silver screen, oui! He needs zero dialogue—only one squeaking revolving glass door, one slightly crooked raincoat, and ze whole café bursts into tears of laughter! Like a delicate truffle consommé—pure essence, zero clutter!',
      dillonReply: 'He barely spoke a word to me and still somehow made complete sense.'
    }
  ],
  dir_jean_reblanc: [
    {
      targetId: 'dir_francois_truffe',
      targetName: 'François Truffe',
      stance: 'warm',
      opinion:
        'Ah, young François Truffe! A dear garçon, passionately in love wiz ze cinema—and clearly even more in love wiz shaving expensive mushrooms onto every single course! SACREBLEU, at least HE knows ze difference between a film director and my FAZZER’S oil brushstrokes!',
      dillonReply: 'Point firmly taken: filmmaker, zero oil paint.'
    },
    {
      targetId: 'dir_jacques_taxi',
      targetName: 'Jacques Taxi',
      stance: 'warm',
      opinion:
        'Jacques Taxi? Ah, zat tall gentleman in ze raincoat—a true master of ze long shot! He lets ze camera sit back and watch ze whole street misbehave on its own. Zero oil paint, zero pretentious chatter—pure cinema, monsieur!',
      dillonReply: 'Two masters of letting the whole frame speak for itself.'
    }
  ],
  dir_jacques_taxi: [
    {
      targetId: 'dir_francois_truffe',
      targetName: 'François Truffe',
      stance: 'warm',
      opinion:
        '*Jacques Taxi removes his hat, mimes delicately grating an invisible black truffle over an imaginary cinema camera, sniffs the air with solemn Parisian approval, and nods twice.* "...Hmph."',
      dillonReply: 'Somehow that was the most eloquent film review I have heard all night.'
    },
    {
      targetId: 'dir_jean_reblanc',
      targetName: 'Jean Reblanc',
      stance: 'warm',
      opinion:
        '*Jacques Taxi mimes furiously snapping an imaginary paintbrush in half, tosses the pieces over his shoulder, then cranks an antique silent-film camera with deep reverence and tips his hat.* "...Hmph!"',
      dillonReply: 'Message received loud and clear: definitely not a painter.'
    }
  ],
  dir_dani_vieille_neuf: [
    {
      targetId: 'dir_duc_croissant',
      targetName: 'Duc Croissant',
      stance: 'mixed',
      opinion:
        'Ah, Duc Croissant! Listen, mon chum, his sci-fi colours are wild, très flamboyant, I give him zat—but way too much loud neon and not nearly enough moody silent brutalist concrete! Still, I envy him one thing, mon ami: at least his fifth element has LESS SAND inside ze 70mm lens!',
      dillonReply: 'You really do have a lifelong vendetta against sand.'
    },
    {
      targetId: 'dir_francois_truffe',
      targetName: 'François Truffe',
      stance: 'warm',
      opinion:
        'François Truffe? Ah, mon chum, a legend of ze Nouvelle Vague—très chaleureux, always talking about butter and black truffles! Honestly, after six months chewing desert grit, I would gladly trade a whole planet of spice for one bowl of his truffle pasta!',
      dillonReply: 'Honestly, warm pasta beats desert sand every single time.'
    }
  ],
  dir_duc_croissant: [
    {
      targetId: 'dir_dani_vieille_neuf',
      targetName: 'Dani Vieille-Neuf',
      stance: 'mixed',
      opinion:
        'Ah, Dani Vieille-Neuf! Très serious, très monumental, and SO depressed about ze sand, mon ami! Me, I am a PROFESSIONAL—oui! Give me ze sixth element, ze seventh element, a flying taxi, and operatic blue aliens instead of three hours of staring at one quiet dune!',
      dillonReply: 'Two radically different schools of French-speaking sci-fi.'
    },
    {
      targetId: 'dir_francois_truffe',
      targetName: 'François Truffe',
      stance: 'warm',
      opinion:
        'François Truffe? Oh là là, mon ami, he is a poet of ze kitchen AND ze camera! Only he keeps insisting ze fifth element is butter wiz black truffles—NON, NON, NON! Zat might be ze SIXTH element, or perhaps ze SEVENTH, wait—let me write zat down, I am a PROFESSIONAL!',
      dillonReply: 'At this rate there will be twelve elements by midnight.'
    }
  ],

  // === MUSICIANS, SCIENTISTS & CROWLEY SALON ===
  wanderer_neil_old: [
    {
      targetId: 'wanderer_hurry',
      targetName: 'Hurry (Geddy Ley-Line)',
      stance: 'warm',
      opinion:
        'Geddy and the Hurry boys? Real Toronno road warriors—way too many time signatures for my rusty old Les Paul, sure, but honest musicians who never faked a single chord.',
      dillonReply: 'High praise from one northern legend to another.'
    }
  ],
  wanderer_hurry: [
    {
      targetId: 'wanderer_neil_old',
      targetName: 'Neil Old',
      stance: 'warm',
      opinion:
        'Neil Old is an absolute trailblazer—pure raw acoustic soul and feedback. We might add seven extra bass notes in 7/8 where he plays one ringing chord, and somehow his one chord still hits like thunder.',
      dillonReply: 'Sometimes one raw chord carries the whole night.'
    }
  ],
  wanderer_hairy_magg: [
    {
      targetId: 'wanderer_the_workds',
      targetName: 'The Workds',
      stance: 'warm',
      opinion:
        'Yo, The Workds got silky midnight melodies—glad he dropped that copium and herojuice nonsense too! Put his synth hooks behind an off-the-dome freestyle and Toronno’s streetlights would practically bounce!',
      dillonReply: 'Now that is a collaboration I would actually buy tickets for.'
    }
  ],
  wanderer_the_workds: [
    {
      targetId: 'wanderer_hairy_magg',
      targetName: 'Hairy Magg',
      stance: 'warm',
      opinion:
        'Hairy Magg? Real lyricist, zero ego—just pure flow off the top while 6ixxer hides up on the Citadel tower. Respect to anybody who keeps the craft alive on cold pavement.',
      dillonReply: 'Everyone in Toronno seems united on that exact point.'
    }
  ],
  wanderer_nikola_tesl_aether: [
    {
      targetId: 'wanderer_albert_ein_sign',
      targetName: 'Albert Ein-Sign',
      stance: 'rival',
      opinion:
        'Albert Ein-Sign is a pleasant fellow with wild hair, yet his "curved empty space" is mathematical fantasy! Space has no properties—give me resonant aether coils and alternating current over chalkboards any midnight!',
      dillonReply: 'Sparks versus chalkboards—both light up a dark room.'
    }
  ],
  wanderer_albert_ein_sign: [
    {
      targetId: 'wanderer_nikola_tesl_aether',
      targetName: 'Nikola Tesl-Aether',
      stance: 'warm',
      opinion:
        'Herr Tesl-Aether! A magnificent inventor—even if he scolds my relativity! When someone once asked me how it feels to be the smartest man alive, I joked they should go ask Nikola instead.',
      dillonReply: 'Humility looks surprisingly good next to a blackboard.'
    }
  ],
  salon_regardie: [
    {
      targetId: 'salon_fortune',
      targetName: 'Dion Misfortune',
      stance: 'warm',
      opinion:
        'Dion Misfortune was fiercely protective of her lodge—we clashed over publishing the old Golden Dawn rituals in broad daylight—yet her Mystical Qabalah remains one of the clearest books ever written.',
      dillonReply: 'Publishing the secrets was probably the best thing that ever happened to serious students.'
    }
  ],
  salon_fortune: [
    {
      targetId: 'salon_regardie',
      targetName: 'Israel Regret-ie',
      stance: 'mixed',
      opinion:
        'Israel Regret-ie had the sheer audacity to print the Golden Dawn papers without asking permission—scandalous!—though I quietly admit he saved half the tradition from mouldering in locked trunks.',
      dillonReply: 'A scandalous favour to future midnight bookshop owners.'
    }
  ],
  salon_gurdjieff: [
    {
      targetId: 'salon_orage',
      targetName: 'A.R. Outrage',
      stance: 'warm',
      opinion:
        'Outrage—ah, fine sharp pen, good worker, even if he liked intellectual tea-tables too much! I made him dig ditches until his head stopped buzzing, and then he edited my book like a true friend.',
      dillonReply: 'Nothing clears an editor’s prose like digging a muddy trench.'
    }
  ],
  salon_russell: [
    {
      targetId: 'wanderer_ludwig_wit_end_stein',
      targetName: 'Ludwig Wit-End-Stein',
      stance: 'mixed',
      opinion:
        'Ludwig was the purest example of genius I ever encountered—pacing my rooms at midnight threatening to jump off bridges over logic! Exhausting companion, infuriatingly mystic at the end, utterly unforgettable.',
      dillonReply: 'Pacing rooms at midnight over logic sounds oddly familiar.'
    },
    {
      targetId: 'wanderer_albert_ein_sign',
      targetName: 'Albert Ein-Sign',
      stance: 'warm',
      opinion:
        'Albert Ein-Sign was one of the noblest souls I ever signed a manifesto beside. When the world lost its mind over weapons, his quiet stubborn decency stood like bedrock.',
      dillonReply: 'Two great minds agreeing that blowing up the planet is generally a poor plan.'
    }
  ],
  wanderer_salvador_dal_key: [
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'warm',
      opinion:
        'Ah! I travelled all the way to London to meet Sigmund Frayed and sketched his magnificent cranium as a morphologic snail! He stared at my painting and muttered that in classic art he looked for the unconscious, whereas in mine he looked for the conscious! Pure surrealist ecstasy!',
      dillonReply: 'Sketching a founder of psychoanalysis as a snail takes real nerve.'
    },
    {
      targetId: 'wanderer_frida_kah_lo',
      targetName: 'Frida Kah-Lo',
      stance: 'mixed',
      opinion:
        'Frida Kah-Lo is volcanic, magnificent, fierce—even when she calls my Parisian café friends pompous intellectuals! A true surrealist who refuses to wear the velvet badge.',
      dillonReply: 'Refusing to wear the velvet badge might be the most authentic move in Toronno.'
    }
  ],
  wanderer_frida_kah_lo: [
    {
      targetId: 'wanderer_salvador_dal_key',
      targetName: 'Salvador Dal-Key',
      stance: 'rival',
      opinion:
        'Salvador Dal-Key and those European café surrealists sit around all day inventing shiny melting clocks for rich patrons! I never painted dreams—I painted my own bruised, living reality.',
      dillonReply: 'Real bruised life always outlasts gilded clocks.'
    }
  ],
  wanderer_alan_tur_ring: [
    {
      targetId: 'wanderer_ludwig_wit_end_stein',
      targetName: 'Ludwig Wit-End-Stein',
      stance: 'mixed',
      opinion:
        'I actually attended Ludwig Wit-End-Stein’s Cambridge lectures on the foundations of mathematics! He insisted a contradiction in a formal system wouldn’t make a bridge collapse—I told him it jolly well would! Fascinating mind, terrifyingly stubborn.',
      dillonReply: 'The two sharpest minds in Cambridge arguing over whether bad logic knocks down bridges.'
    }
  ],
  wanderer_isaac_new_tone: [
    {
      targetId: 'wanderer_gottfried_live_knits',
      targetName: 'Gottfried Live-Knits',
      stance: 'rival',
      opinion:
        'Live-Knits?! A shameless continental plagiarist! I invented fluxions years before he scribbled a single squiggly integral sign—and I even chaired the Royal Society committee that impartially confirmed I was right!',
      dillonReply: 'Chairing your own impartial committee is certainly one way to settle an argument.'
    },
    {
      targetId: 'wanderer_john_lock_smith',
      targetName: 'John Lock-Smith',
      stance: 'warm',
      opinion:
        'Dear John Lock-Smith—one of the very few men I trusted with my secret prophetic notebooks and alchemical correspondence. Even when my sleepless nerves snapped and I accused him of strange plots, he forgave me with angelic grace.',
      dillonReply: 'Everyone needs a friend who forgives their 3 AM letters.'
    }
  ],
  wanderer_gottfried_live_knits: [
    {
      targetId: 'wanderer_isaac_new_tone',
      targetName: 'Isaac New-Tone',
      stance: 'rival',
      opinion:
        'New-Tone is a formidable mathematician, ja, yet his petty secrecy over calculus poisoned half of Europe! My notation is ten times cleaner—everyone still uses my d’s and integrals, not his ugly little dots!',
      dillonReply: 'History really did vote for your notation, Gottfried.'
    }
  ],
  wanderer_galileo_gali_lay: [
    {
      targetId: 'resident_cistern_kepler',
      targetName: 'Johannes Kep-Lure',
      stance: 'warm',
      opinion:
        'My dear friend Johannes Kep-Lure! When half the professors refused to even look through my telescope at Jupiter’s moons, Kep-Lure cheered from Prague and wrote back in pure joy! Pity he insisted on elliptical orbits instead of noble circles, though.',
      dillonReply: 'Sometimes your biggest supporter also quietly improves your geometry.'
    }
  ],
  wanderer_john_dee_tour: [
    {
      targetId: 'wanderer_giordano_brew_no',
      targetName: 'Giordano Brew-No',
      stance: 'warm',
      opinion:
        'Giordano Brew-No passed through London and Prague with his pockets bursting with memory wheels and infinite worlds! Fiery Italian—far too loud in front of nervous bishops, bless his fearless heart.',
      dillonReply: 'Memory wheels and infinite worlds would fit right in on Spad-Aina.'
    }
  ],
  wanderer_niccolo_machi_velvet: [
    {
      targetId: 'resident_citadel_da_vinkey',
      targetName: 'Leonardo da Vin-Key',
      stance: 'warm',
      opinion:
        'Leonardo da Vin-Key and I actually teamed up in Florence to divert the entire Arno River around Pisa! Brilliant polymath—though he got distracted sketching water eddies and flying contraptions halfway through the trench.',
      dillonReply: 'Diverting a river with a Renaissance painter sounds wonderfully doomed.'
    }
  ],
  wanderer_edgar_allan_crow: [
    {
      targetId: 'resident_sweatshop_dick_hems',
      targetName: 'Charles Dick-Hems',
      stance: 'mixed',
      opinion:
        'I met Charles Dick-Hems in Philadelphia and even guessed the ending of his raven novel halfway through serialization! He kindly promised to help place my tales in London—and then sailed home without a publisher in sight. Charming man, nevertheless!',
      dillonReply: 'Even literary legends struggle to get a decent publishing deal.'
    }
  ],
  wanderer_oscar_wild_card: [
    {
      targetId: 'wanderer_walt_wit_man',
      targetName: 'Walt Wit-Man',
      stance: 'warm',
      opinion:
        'Visiting dear Walt Wit-Man in Camden was pure elderberry wine and thunderous poetry! I still carry the kiss of Walt Wit-Man on my lips—one of the grandest, warmest souls America ever grew.',
      dillonReply: 'Elderberry wine and thunderous poetry—what an afternoon.'
    }
  ],
  wanderer_william_jams: [
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'mixed',
      opinion:
        'I walked with Sigmund Frayed at Clark University—he struck me as a man obsessed with fixed ideas, yet I told him the future of psychology belonged to his work! Genius often wears stubborn spectacles.',
      dillonReply: 'Generous prediction from a man who loved open-ended curiosity.'
    },
    {
      targetId: 'wanderer_wilhelm_wundt_wait',
      targetName: 'Wilhelm Wundt-Wait',
      stance: 'rival',
      opinion:
        'Wundt-Wait’s brass-instrument laboratory in Leipzig is admirable endurance, truly—yet chopping living consciousness into tiny metronome clicks is like studying a river by measuring buckets of damp sand!',
      dillonReply: 'Consciousness as a stream rather than a stopwatch.'
    }
  ],
  wanderer_viktor_frankl_stein: [
    {
      targetId: 'wanderer_sigmund_frayed',
      targetName: 'Sigmund Frayed',
      stance: 'warm',
      opinion:
        'As a teenager I wrote letters directly to Sigmund Frayed, and he actually got my first paper published! Even after I focused on the Will to Meaning rather than pleasure alone, I never forgot standing on his shoulders.',
      dillonReply: 'A dwarf on a giant’s shoulders sees a little farther down the avenue.'
    }
  ],
  wanderer_bf_skinned_knee: [
    {
      targetId: 'wanderer_ivan_pav_loaf',
      targetName: 'Ivan Pav-Loaf',
      stance: 'warm',
      opinion:
        'Ivan Pav-Loaf was my true scientific hero—a man who watched real salivating dogs instead of inventing invisible Greek homunculi inside the skull! I merely moved from ringing bells to pressing levers.',
      dillonReply: 'Between bells and levers, half of Toronno’s smartphone apps still use your playbook.'
    }
  ],
  wanderer_thomas_hob_goblin: [
    {
      targetId: 'wanderer_rene_day_carts',
      targetName: 'René Day-Carts',
      stance: 'rival',
      opinion:
        'René Day-Carts! I wrote a whole set of objections to his Meditations—calling an immaterial mind "a thinking thing" is like saying "I am walking, therefore I am a walk!" He was furious, naturally.',
      dillonReply: 'Honestly, "therefore I am a walk" is a devastating comeback.'
    }
  ],
  wanderer_voltaire_volt_air: [
    {
      targetId: 'wanderer_jean_jacques_rou_socks',
      targetName: 'Jean-Jacques Rou-Socks',
      stance: 'rival',
      opinion:
        'When Rou-Socks sent me his noble-savage essay, I wrote back that never had so much wit been spent trying to make us stupid—reading it made one long to crawl on all fours! He never forgave the joke.',
      dillonReply: 'Eighteenth-century literary feuds had unbeatable punctuation.'
    }
  ],
  wanderer_charles_dar_win: [
    {
      targetId: 'wanderer_karl_marx_down',
      targetName: 'Karl Marx-Down',
      stance: 'mixed',
      opinion:
        'Herr Marx-Down sent me a very grand inscribed copy of his economic tome! I wrote him a polite thank-you note, though I confess I left most of the pages uncut on my Down House shelf—barnacles already take all my mornings.',
      dillonReply: 'Uncut pages on a shelf—my own apartment suddenly feels much more scholarly.'
    }
  ],
  wanderer_ada_love_lattice: [
    {
      targetId: 'wanderer_mary_shell_key',
      targetName: 'Mary Shell-Key',
      stance: 'warm',
      opinion:
        'Mary Shell-Key spent that stormy lakeside summer with my rather theatrical father—and out of lightning and poetry she imagined an artificial creature before I even drafted my notes on the Analytical Engine! Kindred spirits across gears and sparks.',
      dillonReply: 'Lightning, poetry, and engines—all the best ideas start in bad weather.'
    }
  ],
  wanderer_virginia_woof: [
    {
      targetId: 'salon_huxley',
      targetName: 'Aldous Hux-Leaf',
      stance: 'mixed',
      opinion:
        'Aldous Hux-Leaf talks like an encyclopaedia strolling across the lawn at Garsington—dazzlingly clever, slightly aloof, forever peering through thick lenses at the future while forgetting the ordinary teacups right in front of him.',
      dillonReply: 'Clever company, slightly hazardous around teacups.'
    }
  ],
  wanderer_glenn_ghoul: [
    {
      targetId: 'resident_nave_bach',
      targetName: 'Johannes Bach-Ward',
      stance: 'warm',
      opinion:
        'Johannes Bach-Ward is the sole reason I endure a drafty studio in gloves and scarf! Pure contrapuntal architecture—no theatrical Romantic swooning, just crystalline voices answering each other across eternity.',
      dillonReply: 'I swear I can hear you humming along even while standing on this street corner.'
    }
  ]
};

export function getRelationshipOpinionsForNpc(npcId: string): NpcRelationshipOpinion[] {
  return NPC_RELATIONSHIP_OPINIONS[npcId] ?? [];
}
