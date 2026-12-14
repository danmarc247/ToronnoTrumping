import type { ExtraWanderer } from './extraWanderers';
import type { SecretQuestRewardBook } from './secretQuests';

export const NOBLE_IDS = [
  'wanderer_barron_oborma',
  'wanderer_count_tromped',
  'wanderer_knight_cannydie',
  'wanderer_viscount_nixxit',
  'wanderer_earl_hedge',
  'wanderer_lord_regent',
  'wanderer_marques_klingon',
  'wanderer_esquire_carver'
] as const;

export type NobleNpcId = (typeof NOBLE_IDS)[number];

/** 3 minutes real-time cooldown before Dillon can revisit Esquire Johnny Carver for another kindness gift. */
export const ESQUIRE_CARVER_COOLDOWN_MS = 180_000;

export const BARRON_OBORMA_BOOK_ID = 'secret_book_a_poisoned_land';

export const BARRON_OBORMA_BOOK: SecretQuestRewardBook = {
  id: BARRON_OBORMA_BOOK_ID,
  title: 'A Poisoned Land',
  subtitle: 'Audacity in Crimson Rain, Eloquence at 3:33 AM & The Bookshop Yet to Come',
  author: 'Barron O’Borma (Marginalia by Dillon)',
  accentHex: '#4f9dff',
  synopsis:
    'A sweeping, impeccably cadenced 768-page memoir reflecting on how Toronno drifted into an eternal crimson drizzle, why streetcars still arrive in threes, and how a steady oratorical pause can make even a damp Qabalistic apocalypse sound like a bipartisan opportunity for renewal.',
  dillonMarginNote:
    'Fourteen chapters in, I am still not sure how he turned a question about my wet boots into a stirring meditation on the arc of Lake Aleister, yet somehow I finished reading and immediately reorganized my stitching table.',
  crowleyQuotes: [
    {
      text: 'The joy of life consists in the exercise of one’s energies, continual growth, constant change, the enjoyment of every new experience.',
      author: 'Aleister Crowley',
      source: 'Magick Without Tears, Chapter XLIII'
    },
    {
      text: 'Do what thou wilt shall be the whole of the Law. Love is the law, love under will.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, Chapter I, verses 40 & 57'
    },
    {
      text: 'Every man and every woman is a star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, Chapter I, verse 3'
    }
  ],
  aspectBonus: { will: 2, fascination: 1 }
};

export interface NobleDialogOption {
  label: string;
  dillonLine: string;
  nobleReply: string;
  dillonReaction: string;
}

export interface NobleDialogStage {
  stageNumber: number;
  topicHeading: string;
  nobleLeadIn: string;
  options: [NobleDialogOption, NobleDialogOption, ...NobleDialogOption[]];
}

export type NobleRewardKind =
  | 'book_poisoned_land'
  | 'cash_loan_500'
  | 'poultry_62'
  | 'hint_only'
  | 'declined_painting_sigh'
  | 'welfare_cash'
  | 'bbq_leftovers'
  | 'carver_choice';

export interface NobleSpec {
  id: NobleNpcId;
  name: string;
  title: string;
  parodyOf: string;
  district: string;
  locationLabel: string;
  pos: { x: number; z: number };
  accentHex: number;
  accentColor: string;
  relatedArcanaId: string;
  relatedArcanaName: string;
  greeting: string;
  stages: NobleDialogStage[];
  rewardKind: NobleRewardKind;
  rewardHeadline: string;
  rewardDialogue: string;
  rewardDillonLine: string;
  postCompleteLine: string;
  revisitable: boolean;
  revisitGreeting?: string;
  cooldownLine?: string;
  quote: string;
  quoteAuthor: string;
}

export const NOBLE_SPECS: NobleSpec[] = [
  // =========================================================================
  // 1. BARRON O'BORMA (Barack Obama parody) — 6 stages
  // =========================================================================
  {
    id: 'wanderer_barron_oborma',
    name: 'Barron O’Borma',
    title: 'Orator of the North-West High Ridge Terrace',
    parodyOf: 'Barack Obama',
    district: 'North-West High Ridge Terrace',
    locationLabel: 'North-West High Ridge Terrace (-328, -264)',
    pos: { x: -328, z: -264 },
    accentHex: 0x4f9dff,
    accentColor: '#4f9dff',
    relatedArcanaId: 'major_17',
    relatedArcanaName: 'The Star',
    greeting:
      'Well now—hello there, tailor. Come on up out of that drizzle. Look, folks keep telling me the edge of Toronno is too foggy for a thoughtful conversation, and I keep telling them: a good pair of ears and a calm voice still count for something. Ask me whatever is weighing on your mind tonight.',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'The Eternal Crimson Rain',
        nobleLeadIn:
          'Now, let me be clear about this sky, Dillon. Some folks look up at a permanent 3:33 AM cloudbank and say we ought to pack up our umbrellas and surrender to despair. What is the first question burning in your chest about this weather?',
        options: [
          {
            label: 'Ask if the crimson rain will ever actually clear',
            dillonLine:
              'Barron, my wool cardigan has been damp since last Tuesday and the gutters smell like copper pennies. Can anyone actually outlast this crimson rain?',
            nobleReply:
              'Look—I hear the frustration in your voice, and folks, that frustration is real. This drizzle is stubborn, and nobody is promising an overnight sunrise. Still, when a tired tailor asks me whether we can build dry shelter together beneath an unforgiving sky, my answer is simple: Yes, we can!',
            dillonReaction:
              'He paused for two full heartbeats right before "Yes, we can!" and somehow my wet sleeves felt marginally more dignified.'
          },
          {
            label: 'Ask if umbrellas work against astral condensation',
            dillonLine:
              'Wait—does a regular drugstore umbrella stop Qabalistic mist, or is the rain passing straight through the nylon?',
            nobleReply:
              'Now, let me be clear: I have seen plenty of flimsy umbrellas fold in a lakefront gust. Yet history is full of ordinary people reinforcing bent spokes with brass wire and sheer resolve. Can we keep our shoulders dry enough to keep walking? Yes, we can!',
            dillonReaction:
              'That was an extraordinarily inspiring non-answer about umbrella waterproofing.'
          },
          {
            label: 'Ask why the ridge up here feels slightly drier',
            dillonLine:
              'Hold on, why is the wind up here on the North-West High Ridge cleaner than down by Spad-Aina?',
            nobleReply:
              'Folks, perspective changes when you climb above the streetcar wires—not to escape the city below, but to see how every neighbourhood connects. Can we bring a little of this high-ridge clarity back down to every flooded curb in Toronno? Yes, we can!',
            dillonReaction:
              'I literally just asked about elevation and drainage, and he turned it into a keynote address.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'The Spad-Aina Sweatshop',
        nobleLeadIn:
          'I notice the chalk dust on your cuff and that brass thimble in your pocket. Folks who work twelve-hour shifts at a sewing machine are the backbone of this strange metropolis. Tell me what you are wondering about that workshop.',
        options: [
          {
            label: 'Ask if a tailor can ever break free of the sweatshop',
            dillonLine:
              'Honestly, Barron, I spend half the night hemming velvet cloaks for warlocks who never tip. Can a broke apprentice actually leave the sweatshop behind?',
            nobleReply:
              'Now, let me be clear, Dillon: nobody hands you a set of keys out of pity, and the road off Spad-Aina is steep. Still, if you ask whether one stubborn tailor with ink on his fingers can rewrite the terms of his own labour—folks, Yes, we can!',
            dillonReaction:
              'I am pretty sure he just included himself in my resignation notice, which is strangely comforting.'
          },
          {
            label: 'Ask whether unions exist in an occult garment abyss',
            dillonLine:
              'Every time I mention overtime pay, the loom starts chanting in Enochian. Can working folks even organize in a cursed garment district?',
            nobleReply:
              'Look—every entrenched guild in history has tried chanting Latin or Enochian whenever workers asked for fair wages and lunch breaks. Do we bend the arc of the garment district toward dignity, one stitch at a time? Yes, we can!',
            dillonReaction:
              'He spoke so warmly about fair lunch breaks that I almost forgot my boss is a minor daemon.'
          },
          {
            label: 'Ask if sewing thimbles count as magical tools',
            dillonLine:
              'Everyone else carries obsidian wands and silver athames. Can a humble brass thimble really hold its own out here?',
            nobleReply:
              'Folks, never let the folks holding shiny wands tell you that honest craft does not move the world. Can a battered brass thimble mend what grand rituals tore apart? Yes, we can!',
            dillonReaction:
              'Okay, that genuinely made me proud of my thimble.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'Crowley’s Thoth Deck',
        nobleLeadIn:
          'I see a few edges of painted cardstock peeking from your satchel—Lady Frieda Harris’s geometry is unmistakable even in twilight. Let us talk plainly about Crowley’s Thoth deck.',
        options: [
          {
            label: 'Ask if one person can really master all 78 cards',
            dillonLine:
              'Seventy-eight Arcana, four Qabalistic worlds, Hebrew paths, astrological decans... Barron, can an ordinary reader actually make sense of the whole Thoth deck?',
            nobleReply:
              'Now, let me be clear: seventy-eight cards is a tall stack, and the commentary reads like an eccentric uncle arguing with a dictionary. Yet step by step, card by card, can we turn bewildering symbols into practical wisdom? Yes, we can!',
            dillonReaction:
              'Calling Aleister Crowley "an eccentric uncle arguing with a dictionary" is honestly dead-on.'
          },
          {
            label: 'Ask whether True Will clashes with compromise',
            dillonLine:
              'Wait—if every man and every woman is a star moving on their own orbit, can a city full of stars avoid colliding in traffic?',
            nobleReply:
              'Folks, I spent years trying to get stubborn constellations to pass a basic budget without colliding. It takes patience, listening, and clear guardrails—and if you ask whether stars can share the same sky without dimming one another: Yes, we can!',
            dillonReaction:
              'He just bridged Thelema and municipal coalition-building in two sentences.'
          },
          {
            label: 'Ask which card scares people the most',
            dillonLine:
              'Whenever I draw The Tower or The Devil, folks panic and bolt across the street. Can we face the darker Trumps without losing our nerve?',
            nobleReply:
              'Look—fear is easy to sell on a rainy midnight, and The Tower looks dramatic on the table. Yet upheaval is often how rotten timber clears the way for sound masonry. Can we look Atu XVI squarely in the eye and keep building? Yes, we can!',
            dillonReaction:
              'Even The Tower sounds like an infrastructure renewal bill when he says it.'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'Toronno Streetcars',
        nobleLeadIn:
          'You can hear the steel wheels groaning three blocks south even from up here. Nobody truly understands Toronno until they have waited twenty-five minutes in sleet for a 510 Spadina tram. What is your verdict on the streetcars?',
        options: [
          {
            label: 'Ask why three streetcars always arrive bunched together',
            dillonLine:
              'I wait half an hour in the red mist and then three 510 streetcars pull up bumper-to-bumper like frightened geese. Can transit ever run on time here?',
            nobleReply:
              'Now, let me be clear: bunching on the Spadina right-of-way is a systemic bottleneck, not an act of fate. Folks, with dedicated signals, steady investment, and a refusal to shrug at gridlock—can we get a single streetcar to arrive when the sign says three minutes? Yes, we can!',
            dillonReaction:
              'For a split second I actually believed the TTC arrival sign.'
          },
          {
            label: 'Ask if the streetcar rails carry occult currents',
            dillonLine:
              'Half the hypnotists downtown swear the tram tracks are copper ley-lines conducting astral fluid. Can we ride them without getting mesmerized?',
            nobleReply:
              'Look—whether those tracks carry copper electricity or Viennese magnetism, people still need a reliable seat on the way home from the night shift. Can we hold onto the yellow strap and stay grounded in our own minds? Yes, we can!',
            dillonReaction:
              'That is the most reassuring transit safety briefing I have ever received.'
          },
          {
            label: 'Ask why the fare machine rejects damp bills',
            dillonLine:
              'My five-dollar note got slightly crimson around the edges and the farebox spit it straight back at my chest. Can a wet bill ever get respect?',
            nobleReply:
              'Folks, we have all smoothed a wrinkled Canadian note against our thigh while a line formed behind us. Do we keep our composure, flatten the corner, and board with grace? Yes, we can!',
            dillonReaction:
              'Wait, how does a High Ridge noble know the exact thigh-smoothing trick for damp five-dollar bills?'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'Opening Dillon’s Bookshop',
        nobleLeadIn:
          'Word travels along the ridge, Dillon. Folks say you are saving every dollar to lease a storefront and open a quiet bookshop of your own. Now that is a dream worth examining.',
        options: [
          {
            label: 'Ask if anyone still buys physical books in an apocalypse',
            dillonLine:
              'Be honest with me, Barron—the sky is burgundy, poultry costs fourteen dollars, and landlords quote Objectivist manifestos. Can an independent bookshop actually survive in Toronno?',
            nobleReply:
              'Now, let me be clear: cynics have declared the bookshop dead every decade since movable type. Yet whenever the night grows loud and strange, people still crave a warm lamp, stitched spines, and a chair that does not ask for a subscription fee. Can we keep the lamps lit on Spad-Aina? Yes, we can!',
            dillonReaction:
              'Okay, my chest actually tightened a little. That is going straight on a wooden plaque behind my counter.'
          },
          {
            label: 'Ask how to deal with a landlord like Andy Ryan',
            dillonLine:
              'Have you met Andy Ryan? He lectures me for twenty minutes if I even blink near the brass doorknob. Can a polite bookseller survive a lease with him?',
            nobleReply:
              'Look—I have sat across the table from plenty of folks who confuse shouting about railroads with sound economics. You bring your rent in full, read the fine print twice, and refuse to lose your manners. Can we out-patience even Andy Ryan? Yes, we can!',
            dillonReaction:
              'Out-patiencing Andy Ryan might actually be the hardest Arcana trial in the city.'
          },
          {
            label: 'Ask how to curate the first shelf of books',
            dillonLine:
              'If I only have room for one flagship shelf at first—esoteric folios, poetry, odd memoirs—can a tiny shop still feel like a universe?',
            nobleReply:
              'Folks, a single honest shelf chosen with care beats a warehouse stacked by algorithms every day of the week. Can one narrow storefront hold a whole constellation of curious readers? Yes, we can!',
            dillonReaction:
              'He is genuinely making me want to alphabetize something right now.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'Finding Meaning in the Mist',
        nobleLeadIn:
          'Before you head back down the ridge, Dillon, take a slow breath and look out across the glowing towers of Toronno. Beneath the jokes, the cards, and the rain—what is the deepest question you want to leave on the table tonight?',
        options: [
          {
            label: 'Ask if ordinary kindness matters in a gothic city',
            dillonLine:
              'When billionaires hoard lakes and phantoms patrol the avenues, can small, everyday kindness really move the needle in this mist?',
            nobleReply:
              'Now, let me be clear, my friend: grand empires crumble into footnotes, yet a warm cup shared on a cold stoop echoes farther than any speech I ever gave. Can ordinary people anchor this city in grace, one quiet choice at a time? Yes, we can!',
            dillonReaction:
              'Wait—I started counting how many times he said "Yes, we can!" and somehow by the sixth time I was nodding along.'
          },
          {
            label: 'Ask if anyone ever finishes figuring out their life',
            dillonLine:
              'Half the time I feel like I am improvising my way from block to block without a map. Can we still build a meaningful life while figuring it out on the fly?',
            nobleReply:
              'Folks, anyone who tells you they had the whole map memorized before stepping off the porch is selling you a bridge across Lake Aleister. Can we walk steadily through the mist, learn from our stumbles, and still arrive somewhere true? Yes, we can!',
            dillonReaction:
              'Honestly, that was worth climbing all the way up to the North-West High Ridge.'
          },
          {
            label: 'Ask if he has written any of this down',
            dillonLine:
              'You talk like every paragraph already has hardcover bindings and a ribbon bookmark. Did you actually put all this into a book?',
            nobleReply:
              'Heh—look, you caught me, Dillon. A writer cannot stand on a misty ridge at 3:33 AM without drafting a seven-hundred-page memoir about it. Can we put a fresh volume directly into the hands of Toronno’s next great bookseller? Yes, we can!',
            dillonReaction:
              'Six stages, six rhetorical crescendos, and an actual hardcover at the finish line.'
          }
        ]
      }
    ],
    rewardKind: 'book_poisoned_land',
    rewardHeadline: 'Rare Memoir Gifted: "A Poisoned Land" (+2 Will, +1 Fascination)',
    rewardDialogue:
      'Now, let me be clear, Dillon—I have enjoyed every minute of this conversation. Take my personal copy of "A Poisoned Land." It is a frank memoir of crimson rain, stubborn hope, and the audacity of opening a bookstore when everybody else is panicking. Put it on your best shelf.',
    rewardDillonLine:
      'Wait—a signed hardcover of "A Poisoned Land"! The dust jacket smells faintly of cedar and measured optimism. Thank you, Barron.',
    postCompleteLine:
      'Good to see you back on the High Ridge, Dillon. Keep "A Poisoned Land" dry, keep your bookshop dream steady, and whenever folks tell you this city cannot be mended—you already know what to tell them.',
    revisitable: false,
    quote: 'Change will not come if we wait for some other person or some other time—especially if we are waiting on the 510 streetcar.',
    quoteAuthor: 'Barron O’Borma (North-West High Ridge Terrace)'
  },

  // =========================================================================
  // 2. COUNT DANIEL TROMPED (Donald Trump parody) — 6 stages
  // =========================================================================
  {
    id: 'wanderer_count_tromped',
    name: 'Count Daniel Tromped',
    title: 'Gilded Sovereign of the North-East Guild Promenade',
    parodyOf: 'Donald Trump',
    district: 'North-East Guild Promenade',
    locationLabel: 'North-East Guild Promenade (328, -264)',
    pos: { x: 328, z: -264 },
    accentHex: 0xf4b63c,
    accentColor: '#f4b63c',
    relatedArcanaId: 'major_4',
    relatedArcanaName: 'The Emperor',
    greeting:
      'Ah, a tailor! Look at this guy, walking all the way out to my tremendous promenade—everyone knows this is the single finest corner of Toronno, maybe in the history of corners, really bigly impressive. You came to admire my gold-plated cape, which is so luxurious no-one could know how much velvet went into it.',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'The Tremendous Promenade',
        nobleLeadIn:
          'Look around you, kid—tremendous paving stones, the very best mist, very classy, bigly superior to that sad west-side ridge where nobody visits. Everyone knows I designed this promenade in my head in about four seconds, maybe three.',
        options: [
          {
            label: 'Point out that this is just a misty public sidewalk',
            dillonLine:
              'Count Tromped, there is literally one cracked streetlamp and a puddle shaped like a turnip here. Did you really design this?',
            nobleReply:
              'That is a tremendous turnip puddle, frankly, the best turnip puddle anyone has ever seen—no-one could know how hard it is to get rainwater to pool that bigly. The critics hate it because they have tiny, failing puddles!',
            dillonReaction:
              'He just took personal credit for municipal pothole drainage.'
          },
          {
            label: 'Ask about his gleaming brass-gold coat',
            dillonLine:
              'As a tailor, I have to ask—how many yards of metallic polyester went into that coat? It is reflecting the moon into my retinas.',
            nobleReply:
              'Everyone knows it is not polyester, it is pure Count-grade gold thread—tremendous shine, bigly blinding, very prestigious! Strong tailors come up to me with tears in their eyes saying, "Sir, no-one could know a lapel could gleam this hard!"',
            dillonReaction:
              'Wait, I can literally see the synthetic seam tag sticking out of his collar.'
          },
          {
            label: 'Ask why he stands at the far north-east edge',
            dillonLine:
              'If this spot is so famous, why are we standing at the absolute outer northeast border of Toronno with nobody else in sight?',
            nobleReply:
              'Because exclusivity is tremendous, bigly exclusive—everyone knows the crowd is actually huge, totally packed, you just cannot see them because of the crooked fog! Look at the ratings on this corner, off the charts!',
            dillonReaction:
              'There is a single pigeon forty yards away and it is walking in the opposite direction.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Bigly Tarot Mastery',
        nobleLeadIn:
          'Somebody told me you collect those Thoth cards—tremendous little pictures, very fancy, though frankly they should have put my face on The Emperor instead of that grumpy ram guy. No-one could know more about tarot than I do, bigly.',
        options: [
          {
            label: 'Ask him to name a single Thoth Tarot card',
            dillonLine:
              'Really? Go ahead, Count—name one Minor Arcana card and its Qabalistic Sephirah. I will wait.',
            nobleReply:
              'I know all the cards, every single one, tremendous cards—the Ace of Gold, the King of Deals, the Bigly Ten of Skyscrapers! Everyone knows the experts stole my numbers, and by the way my deck is much thicker than Aleister’s, much glossier!',
            dillonReaction:
              'None of those are real tarot cards, yet he said "Bigly Ten of Skyscrapers" with complete conviction.'
          },
          {
            label: 'Mention that Atu IV The Emperor is Aries',
            dillonLine:
              'Actually, Atu IV The Emperor is assigned to Aries and Tzaddi—wait, Aleister Crowley swapped Tzaddi and Heh in the Book of the Law...',
            nobleReply:
              'Swapped letters! Sounds like a disaster, very sloppy—no-one could know why they let amateurs run the alphabet like that, bigly sad! If I had written the Book of the Law, it would have been tremendous, ten times golder, zero confusing Hebrew!',
            dillonReaction:
              'I cannot believe I am listening to a real-estate critique of Liber AL vel Legis.'
          },
          {
            label: 'Ask if he has ever visited a bookstore',
            dillonLine:
              'Since you know everything about occult manuscripts, which Toronno bookstore do you shop at?',
            nobleReply:
              'I have the best library, tremendous shelves, bigly mahogany—everyone knows I do not even need to open the books because I absorb them through the cover! People ask how I do it and I tell them, just natural genius!',
            dillonReaction:
              'Absorbing books through the cover would certainly save me a lot of reading glasses.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'The Lake Aleister Deal',
        nobleLeadIn:
          'Let me tell you about Lake Aleister—tremendous water, very wet, maybe the wettest lake from the standpoint of water, bigly underrated! Everyone knows I could drain it, pave it, and put a gold casino right on the pier in two weeks.',
        options: [
          {
            label: 'Warn him that Lake Aleister is full of astral fog',
            dillonLine:
              'Count, that lake literally glows crimson at 3:33 AM and the piers are haunted by hypnotists. You cannot build a casino on an occult abyss.',
            nobleReply:
              'Wrong! No-one could know better than me how ghosts behave—they love velvet carpets and valet parking, bigly! Put up a tremendous neon sign with my name on it and those phantoms will pay resort fees happily!',
            dillonReaction:
              'Charging resort fees to astral phantoms might actually be the scariest thing I have heard all night.'
          },
          {
            label: 'Ask about Barnaby Unhooked non-fishing on the pier',
            dillonLine:
              'What would happen to Barnaby Unhooked? He sits on the pier all night non-fishing with a hookless string.',
            nobleReply:
              'Total lightweight! Everyone knows real winners catch tremendous, bigly fish—gold fish, the biggest trout anyone has ever seen—even if there are no fish in the lake! No hook? Sad! Very low energy!',
            dillonReaction:
              'Barnaby is literally doing zero harm to anyone and still caught a stray insult.'
          },
          {
            label: 'Ask how he would finance a lake casino',
            dillonLine:
              'Where would you even get the Canadian dollars to build a gilded casino in the middle of an eternal midnight?',
            nobleReply:
              'Other people’s money, kid—the Art of the Tremendous Deal, bigly smart! No-one could know how many gullible lords line up to hand me gold bullion just to stand next to my hair!',
            dillonReaction:
              'At least he is shockingly transparent about the financing model.'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'Feud With the Other Nobles',
        nobleLeadIn:
          'Have you met the other nobles loitering around the edges of town? Total amateurs, very weak castles, bigly jealous of my promenade. No-one could know how much they copy my style behind my back.',
        options: [
          {
            label: 'Ask what he thinks of Barron O’Borma',
            dillonLine:
              'I just spoke with Barron O’Borma over on the northwest ridge—he seemed pretty composed and well-spoken.',
            nobleReply:
              'All talk! Endless pauses, very sleepy—everyone knows I have much better words, tremendous words, bigly vocabulary, the best syllables in the whole province! Plus his memoir is way too long, nobody reads seven hundred pages!',
            dillonReaction:
              'He just criticized someone for talking too much in the middle of a four-minute monologue.'
          },
          {
            label: 'Ask what he thinks of Viscount Robert Nixxit',
            dillonLine:
              'What about Viscount Nixxit over by the Don Ravine? He keeps insisting he is not a crook.',
            nobleReply:
              'Terrible branding—never say the word crook, rookie mistake, bigly embarrassing! No-one could know why he keeps bringing up tapes when he could just say everything he did was a tremendous, totally perfect conversation!',
            dillonReaction:
              'Oddly enough, as public-relations advice, that is terrifyingly specific.'
          },
          {
            label: 'Ask what he thinks of Esquire Johnny Carver',
            dillonLine:
              'Esquire Johnny Carver down by the western boardwalk seemed genuinely kind and helpful.',
            nobleReply:
              'Gave up a banana plantation? What a bad deal—everyone knows bananas are tremendous, bigly profitable, yellow like gold! If I owned a banana plantation I would have put my name on every single peel!',
            dillonReaction:
              'Gold-stamped banana peels. Somehow I can picture them vividly.'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'Tailoring & Tremendous Hair',
        nobleLeadIn:
          'Wait a second—hold still, kid. You are a tailor, right? Let us talk about the most tremendous topic in Toronno: my silhouette and this glorious golden crest on my head. Everyone knows it defies both wind and Qabalistic physics, bigly.',
        options: [
          {
            label: 'Ask how his hair survives the lakefront gale',
            dillonLine:
              'Honestly, the wind off Lake Aleister nearly blew my hat into Cabbagetown, yet your hair has not moved a millimeter. How?',
            nobleReply:
              'Proprietary noble lacquer—tremendous hold, bigly aerodynamic, engineered by top alchemists! No-one could know the secret formula, though if the rain hits it at the right angle it smells faintly of butterscotch and victory!',
            dillonReaction:
              'I am definitely standing upwind of whatever alchemical hairspray that is.'
          },
          {
            label: 'Offer to take in his overly long red tie',
            dillonLine:
              'As a professional tailor, I could hem about eleven inches off that tie for five bucks—it is currently brushing your kneecaps.',
            nobleReply:
              'Don’t touch the tie! Everyone knows a tremendous tie goes all the way past the belt—bigly dignified, shows authority, very slenderizing! Short ties are for total losers and streetcar conductors!',
            dillonReaction:
              'Never offer tailoring alterations to a man who treats a three-foot necktie as a battle standard.'
          },
          {
            label: 'Compliment the gold buttons to move things along',
            dillonLine:
              'Those cuff buttons are certainly... large. Very shiny. Impossible to miss in the fog.',
            nobleReply:
              'Finally, a kid with tremendous taste—bigly observant! No-one could know how refreshing it is to meet a tailor who appreciates pure, unapologetic opulence instead of gloomy tweed!',
            dillonReaction:
              'Flattering the buttons worked frighteningly fast.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'A Small, Tremendous Loan',
        nobleLeadIn:
          'You know what, Dillon? I like your hustle—walking all the way out here in a damp cardigan, trying to launch a bigly successful bookshop empire. Everyone knows every self-made tycoon starts with a tiny, humble, tremendous loan from a generous nobleman.',
        options: [
          {
            label: 'Ask what the interest rate on this "loan" is',
            dillonLine:
              'Hold on—if you are offering me a loan, what is the repayment schedule? I cannot afford another creditor alongside Andy Ryan.',
            nobleReply:
              'Repayment? Forget repayment, paperwork is boring—everyone knows I am so bigly rich I will forget your name by Thursday! Just call it a tremendous loan so it sounds classy and self-made, okay? Very dignified!',
            dillonReaction:
              'Wait—he is handing me five hundred Canadian dollars and calling it a "loan" with zero repayment terms just for the aesthetics?'
          },
          {
            label: 'Ask why he is carrying $500 in crisp bills out here',
            dillonLine:
              'You just carry five hundred dollars in loose bills at the edge of the northeast promenade at 3:33 AM?',
            nobleReply:
              'Of course—no-one could know when I might need to buy a tremendous hot dog or tip a bigly flattering tailor! Five hundred bucks is basically lint in my gilded pocket!',
            dillonReaction:
              'Five hundred dollars is literally four months of storefront rent for me.'
          },
          {
            label: 'Accept the "tremendous loan" before he changes his mind',
            dillonLine:
              'You know what, Count? You drive a hard bargain. I will humbly accept your tremendous, totally-not-a-gift loan.',
            nobleReply:
              'Smart kid—tremendous instincts, bigly sharp! Everyone knows you are going to build the best little bookshop on Spad-Aina, second only to my imaginary gold tower, and tell everybody Count Daniel Tromped staked your empire!',
            dillonReaction:
              'I am pocketing this $500 CAD immediately before he remembers what a promissory note is.'
          }
        ]
      }
    ],
    rewardKind: 'cash_loan_500',
    rewardHeadline: 'Received $500 CAD ("A Small, Tremendous Loan" — Never Owed Back!)',
    rewardDialogue:
      'Here you go, Dillon—five hundred crisp Canadian dollars, a small, tremendous loan, bigly generous, the greatest loan in Toronno history! Everyone knows you never actually have to pay me back—no-one could know where my ledger even is—just tell folks you built your empire from scratch with one tremendous loan from Count Daniel Tromped!',
    rewardDillonLine:
      'Five hundred dollars?! Wait—zero interest, zero due date, and he is already admiring his reflection in a brass lamp... I am taking this straight to my rent fund!',
    postCompleteLine:
      'Look who is back—my favourite bigly self-made borrower! Everyone knows that tremendous $500 loan made your whole career, and no-one could know a better dealmaker on the Guild Promenade!',
    revisitable: false,
    quote: 'Everyone knows I started with nothing but a small, tremendous loan and bigly unmatched confidence.',
    quoteAuthor: 'Count Daniel Tromped (North-East Guild Promenade)'
  },

  // =========================================================================
  // 3. HIGH-KNIGHT JACK F. CANNYDIE (John F. Kennedy parody) — 6 stages
  // =========================================================================
  {
    id: 'wanderer_knight_cannydie',
    name: 'High-Knight Jack F. Cannydie',
    title: 'Chivalric Envoy of the West Humber Waterside Quay',
    parodyOf: 'John F. Kennedy',
    district: 'West Humber Waterside Quay',
    locationLabel: 'West Humber Waterside Quay (-322, 132)',
    pos: { x: -322, z: 132 },
    accentHex: 0x3b86d1,
    accentColor: '#3b86d1',
    relatedArcanaId: 'major_7',
    relatedArcanaName: 'The Chariot',
    greeting:
      'Stand tall, tailor! The wind off West Humber Quay waits for no hesitant citizen. We chose to march to the edge of Lake Aleister at 3:33 AM not because the cobblestones are dry, but because they are slick—now speak briskly and state your business!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'Duty on the Humber Quay',
        nobleLeadIn:
          'A torch has been passed to a new generation of damp Toronno night-owls, Dillon—born in this mist, tempered by broken streetcars, and unwilling to wait for someone else to bail the pier. What brings you down to my quay?',
        options: [
          {
            label: 'Ask what the city owes a hardworking tailor',
            dillonLine:
              'High-Knight, I have stitched sixty cloaks this week and my boots leak. Shouldn’t Toronno do something for its own working tailors?',
            nobleReply:
              'Nonsense, young man—square your shoulders! Ask not what Toronno can hem for you, but what you can stitch for Toronno!',
            dillonReaction:
              'Wait—I literally already stitch things for Toronno twelve hours a day!'
          },
          {
            label: 'Ask why the waterfront lamps keep flickering',
            dillonLine:
              'Half the quay lanterns down here blink out whenever a gust rolls off Lake Aleister. Is anyone maintaining these lamps?',
            nobleReply:
              'Action, tailor, not complaint! Ask not what the harbour lantern can illuminate for you, but what bright spark you can carry into the harbour fog!',
            dillonReaction:
              'That sounded heroic, yet I still cannot see the edge of the dock.'
          },
          {
            label: 'Ask if chivalry still works in a haunted city',
            dillonLine:
              'You are wearing polished pauldrons by a foggy boat slip. Does knighthood actually accomplish anything out here?',
            nobleReply:
              'It accomplishes vigour and nerve! Ask not what chivalry can shield you from, but what bold frontier you can defend in chivalry’s name!',
            dillonReaction:
              'He pointed directly at a damp seagull as if commissioning it for a lunar mission.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'The Race to the Moon Arcana',
        nobleLeadIn:
          'We have set our sights on the distant celestial shore, Dillon—the high lunar frontier of Atu XVIII and every mystery orbiting above the CN spire. Tell me where your ambition points.',
        options: [
          {
            label: 'Ask why he wants to reach the Moon before dawn',
            dillonLine:
              'Sir, the clock is frozen at 3:33 AM and the Moon is an occult archetype in Pisces. Why rush to conquer it?',
            nobleReply:
              'Because the challenge is right before us, and we refuse to postpone greatness! Ask not what the crimson Moon can reveal to you, but what daring voyage you can launch toward the Moon!',
            dillonReaction:
              'I am fairly certain he wants to strap a brass telescope onto a 510 streetcar.'
          },
          {
            label: 'Ask how much a lunar expedition costs in CAD',
            dillonLine:
              'With rent at $120 and books climbing every hour, who is paying the budget for all these grand frontier voyages?',
            nobleReply:
              'Penny-pinchers never crossed a single ocean! Ask not what the royal treasury can spare for your pockets, but what bold enterprise you can fund with your own sweat!',
            dillonReaction:
              'My sweat is currently worth about four dollars an hour on Spad-Aina.'
          },
          {
            label: 'Ask if he ever takes a day off',
            dillonLine:
              'Seriously, High-Knight, do you ever sit on a bench and just drink a quiet tea without declaring a decade-long mission?',
            nobleReply:
              'Rest is for quiet harbours, and these are not quiet seas! Ask not what a comfortable park bench can soothe in you, but what brisk stride you can take before the bell tolls!',
            dillonReaction:
              'My knees hurt just listening to his posture.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'The Crimson Tide & Cold Nerves',
        nobleLeadIn:
          'Out across Lake Aleister, phantom vessels drift past the buoys like stubborn blockades. A High-Knight never blinks first—how do you handle a standoff, tailor?',
        options: [
          {
            label: 'Admit you usually cross the street to avoid trouble',
            dillonLine:
              'Honestly? If a glowing phantom blocks my alley, I cross to the other curb and walk briskly toward a bookstore.',
            nobleReply:
              'Tactical repositioning has its place, yet courage demands a steady gaze! Ask not what an easy detour can spare you, but what firm line you can hold when the fog closes in!',
            dillonReaction:
              'Noted: next time an astral hound barks at me, I will hold a firm diplomatic line.'
          },
          {
            label: 'Ask if negotiation works on occult landlords',
            dillonLine:
              'What about Andy Ryan? Can brisk chivalric diplomacy get him to lower the storefront lease?',
            nobleReply:
              'Never negotiate out of fear, yet never fear to negotiate! Ask not what a stubborn landlord can discount for you, but what ironclad rent cheque you can slap squarely onto his desk!',
            dillonReaction:
              'Honestly, slapping the full rent onto Andy Ryan’s desk DOES sound deeply satisfying.'
          },
          {
            label: 'Ask about the famous crisis of sixty-two',
            dillonLine:
              'Wait—why do you keep tapping sixty-two notches on the hilt of your ceremonial sword? Is that a lucky number?',
            nobleReply:
              'Sixty-two was a year of iron nerves and narrow margins, Dillon, and I keep sixty-two provisions stacked behind this bollard in its honour! Ask not what history’s tense hours can take from you, but what steady resolve you can bring to your own hour of trial!',
            dillonReaction:
              'Wait... did he just say he has sixty-two provisions stacked behind that bollard?'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'Books, Wit & The Frontier of Mind',
        nobleLeadIn:
          'A sharp blade is useless without a sharper mind, Dillon. I hear you study dusty grimoires by candlelight after your shift. Let us test the mettle of your scholarship.',
        options: [
          {
            label: 'Ask which books belong in a knight’s library',
            dillonLine:
              'Between Crowley’s Book of Thoth and Toronno’s weirdest essays, what kind of library should a real scholar build?',
            nobleReply:
              'Build a library that challenges sleepy orthodoxies and honours clear prose! Ask not what a leather-bound folio can flatter in you, but what sharp question you can put to the folio!',
            dillonReaction:
              'That is actually solid literary advice wrapped in a marching-band cadence.'
          },
          {
            label: 'Ask if speed-reading works on Qabalistic diagrams',
            dillonLine:
              'Wait, they say you read twelve hundred words a minute. Can anyone actually speed-read the Tree of Life?',
            nobleReply:
              'Read briskly, retain fiercely, and never dawdle over footnotes! Ask not what a slow chapter can spoon-feed to you, but what swift comprehension you can wrestle from every page!',
            dillonReaction:
              'If I speed-read Crowley at twelve hundred words a minute, I will accidentally summon a geometric duck.'
          },
          {
            label: 'Ask why poets and mystics argue so much',
            dillonLine:
              'Every philosopher I meet downtown interrupts me mid-sentence to argue about their own pet theory.',
            nobleReply:
              'Vigorous disagreement is the lifeblood of a free promenade! Ask not what silent agreement can comfort you with, but what honest rebuttal you can deliver with a grin!',
            dillonReaction:
              'He does have a great grin—I will give him that.'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'The Toronno Ration Supply',
        nobleLeadIn:
          'An army marches on its stomach, Dillon, and a bookseller cannot haul crates of hardcovers on an empty belly. Look behind my cloak—my supply quartermaster delivered an absurdly generous waterfront crate of fresh poultry.',
        options: [
          {
            label: 'Ask why a knight needs 62 poultry rations on a dock',
            dillonLine:
              'High-Knight, why on earth are there sixty-two neat parcels of poultry stacked behind a Humber Bay bollard at 3:33 AM?',
            nobleReply:
              'Preparedness is the hallmark of decisive leadership—and my quartermaster misread "six or two" as "sixty-two"! Ask not what sixty-two parcels of poultry can weigh upon your shoulder, but what grand feast you can sponsor across Toronno with sixty-two parcels of poultry!',
            dillonReaction:
              'His quartermaster misread "six or two" as "sixty-two"?! That explains EVERYTHING.'
          },
          {
            label: 'Ask if poultry is still Toronno’s oddest currency',
            dillonLine:
              'Do you realize how many secret quests, street musicians, and hungry philosophers in this city trade in poultry?',
            nobleReply:
              'Then my clerical mishap has become your strategic windfall, tailor! Ask not what the market price of poultry can deny you, but what bold barter you can command with a full crate of poultry!',
            dillonReaction:
              'Sixty-two poultry at fourteen dollars a pop is basically a small sovereign wealth fund.'
          },
          {
            label: 'Offer to help lighten his waterfront logistics',
            dillonLine:
              'If you are trying to keep this quay tidy before the tide rises, I would be honoured to take those sixty-two rations off your hands.',
            nobleReply:
              'Spoken with brisk public spirit! Ask not what a cluttered waterfront dock can hoard for itself, but what swift logistics you can perform for a grateful knight!',
            dillonReaction:
              'I am going to need a much bigger satchel.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'The Waterfront Commission',
        nobleLeadIn:
          'You have stood upright against the West Humber wind, answered briskly, and refused to whine about damp wool. One final exchange, Dillon, before I transfer this entire sixty-two-count crate into your custody.',
        options: [
          {
            label: 'Promise to use the rations wisely for your bookshop quest',
            dillonLine:
              'High-Knight, I swear on my brass thimble I will put every one of these sixty-two poultry rations toward surviving Toronno and opening my shop.',
            nobleReply:
              'Then go forth with vigour and stout boots, citizen! Ask not what this crate of sixty-two poultry can merely fill today, but what grand Toronno bookshop you can nourish tomorrow!',
            dillonReaction:
              'Six straight variations of "Ask not... but what..." and not once did he break character.'
          },
          {
            label: 'Ask if he has any final tactical warning for the road',
            dillonLine:
              'Before I haul this crate back east, any chivalric advice for dealing with the other nobles on the map edges?',
            nobleReply:
              'Watch your pockets near Viscount Nixxit and keep your boots laced tightly around Earl Hedge! Ask not what rival nobles can confuse you with, but what clear head you can carry past every eccentric on the rim!',
            dillonReaction:
              'Honestly, that is the sharpest field intelligence anyone has given me tonight.'
          },
          {
            label: 'Salute the High-Knight briskly',
            dillonLine:
              'Right then—shoulders back, eyes on the horizon, satchel ridiculously heavy. Pleasure meeting you, High-Knight Jack.',
            nobleReply:
              'The pleasure is mine, tailor—may the wind stay at your back and the mist clear before your prow! Ask not what a brief midnight meeting can end with, but what enduring friendship you can carry down the quay!',
            dillonReaction:
              'I have never felt more patriotically motivated to carry sixty-two portions of poultry.'
          }
        ]
      }
    ],
    rewardKind: 'poultry_62',
    rewardHeadline: 'Waterfront Crate Claimed: +62 Poultry Rations!',
    rewardDialogue:
      'Take the entire crate, Dillon—all sixty-two parcels of prime waterfront poultry, honourably transferred by knightly decree! My quartermaster may have botched the requisition slip, yet Fortune favours the brisk. Carry them with pride and feed your ambition!',
    rewardDillonLine:
      'Sixty-two poultry rations?! My satchel is bulging like a carnival tent, and somehow I feel ready to run a marathon.',
    postCompleteLine:
      'Good pace, tailor! Keep your chin up, guard those sixty-two provisions wisely, and remember: ask not what Toronno can stack on your shelves, but what fearless pages you can open for Toronno!',
    revisitable: false,
    quote: 'Ask not what Toronno can stitch for you, but what bold frontier you can mend for Toronno.',
    quoteAuthor: 'High-Knight Jack F. Cannydie (West Humber Waterside Quay)'
  },

  // =========================================================================
  // 4. VISCOUNT ROBERT NIXXIT (Richard Nixon parody) — 6 stages
  // =========================================================================
  {
    id: 'wanderer_viscount_nixxit',
    name: 'Viscount Robert Nixxit',
    title: 'Shadow-Keeper of the East Don Ravine Overlook',
    parodyOf: 'Richard Nixon',
    district: 'East Don Ravine Overlook',
    locationLabel: 'East Don Ravine Overlook (332, -88)',
    pos: { x: 332, z: -88 },
    accentHex: 0x6f7f99,
    accentColor: '#6f7f99',
    relatedArcanaId: 'major_18',
    relatedArcanaName: 'The Moon',
    greeting:
      'Whoa—who sent you over to the Don Ravine? Did somebody wire your cardigan with a hidden wax cylinder? Step back two paces, keep your hands where I can see them, and let us establish the ground rules right now: nobody here has anything to hide, nobody is erasing anything, and BTW: I am not a crook.',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'The Ravine Listening Post',
        nobleLeadIn:
          'First of all, I am merely admiring the East Don birch trees—this brass horn pressed against the bridge railing is a birdwatching funnel, completely lawful, standard ornithological gear. And if anybody downtown whispered that libelous nickname—I am NOT called "Tricky Dick!"—you can tell them I have lawyers. BTW: I am not a crook.',
        options: [
          {
            label: 'Point out that he brought up "Tricky Dick!" himself',
            dillonLine:
              'Wait—I did not call you anything! I literally just walked up to say hello, and you immediately shouted "Tricky Dick!" into the ravine.',
            nobleReply:
              'I am simply getting ahead of the vicious Don Valley rumour mill! Unfair press, jealous streetcar conductors, bitter pigeons—they all try to smear an honest viscount! For the record, I am NOT called "Tricky Dick!" and I have never once rigged a municipal lantern auction. BTW: I am not a crook.',
            dillonReaction:
              'Nobody who is innocent sprints this fast to deny a lantern auction nobody asked about.'
          },
          {
            label: 'Ask about the spinning reel-to-reel tape behind his coat',
            dillonLine:
              'Uh, Viscount, there is a gentle clicking noise coming from your left coat pocket and about eighteen minutes of magnetic tape trailing into the weeds.',
            nobleReply:
              'That is... static electricity from the humid mist! And even if there were a pocket recorder—which I neither confirm nor recall authorizing—an eighteen-and-a-half-minute blank hum is a totally normal ravine acoustic phenomenon! My foot slipped on the pedal! BTW: I am not a crook.',
            dillonReaction:
              'His foot slipped on a pocket tape pedal for eighteen and a half minutes. Sure.'
          },
          {
            label: 'Ask why he is wearing a formal suit in a muddy ravine',
            dillonLine:
              'Is it not a little damp out here on the East Don Overlook for wingtip dress shoes?',
            nobleReply:
              'A dignified statesman wears wingtips on the beach, in the ravine, and during routine midnight document-shredding picnics! Nothing suspicious about tidy filing habits in a breeze! BTW: I am not a crook.',
            dillonReaction:
              'He is literally standing on top of three damp confetti piles.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'The Water-Gate Lockbox',
        nobleLeadIn:
          'Look, let us clear up one tiny misunderstanding before the gossip spreads from Cabbagetown. That break-in at the Harbourfront Water-Gate pumping station last Tuesday? A third-rate burglary! Never heard of the plumbers, never met them, barely know what a wrench looks like. BTW: I am not a crook.',
        options: [
          {
            label: 'Ask why he knows it happened on Tuesday',
            dillonLine:
              'Wait—I did not even know there WAS a break-in at the Harbourfront Water-Gate station, let alone that it happened Tuesday with plumbers.',
            nobleReply:
              'I read the morning bulletins! A conscientious viscount stays briefed on municipal plumbing! Stop cross-examining me like some Ivy League prosecutor—you people always try to pin every missing filing cabinet on me! BTW: I am not a crook.',
            dillonReaction:
              'There are no morning newspapers in Toronno. It has been 3:33 AM for months.'
          },
          {
            label: 'Ask if the plumbers were looking for Thoth Tarot secrets',
            dillonLine:
              'Were those mysterious "plumbers" trying to steal someone’s Arcana notes or bookstore ledgers?',
            nobleReply:
              'Preposterous! Pure speculation! Why would anyone need stolen notes when my own memory is sharp as a razor—except on the specific dates between Monday and Thursday, which I cannot independently verify without my chief of staff! BTW: I am not a crook.',
            dillonReaction:
              'He has selective amnesia exclusively for the seventy-two hours surrounding a burglary.'
          },
          {
            label: 'Offer to leave before he incriminates himself further',
            dillonLine:
              'You know what, Viscount, I am just a tailor looking for books. I really do not need to hear about the plumbers.',
            nobleReply:
              'Whoa, hold it—do not walk away looking skeptical! When people walk away looking skeptical, that is how malicious myths start—next thing you know, somebody on Queen Street is hollering that I am called "Tricky Dick!" and I am NOT called "Tricky Dick!" Stay right there while I clarify my total innocence! BTW: I am not a crook.',
            dillonReaction:
              'Every attempt to politely disengage triggers another forty-second legal affidavit.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'The Enemies List',
        nobleLeadIn:
          'Naturally I keep a small pocket notebook—strictly a Christmas card list! If a few names happen to have angry red underlines, double asterisks, and notes about auditing their poultry stalls, that is merely thorough holiday planning. BTW: I am not a crook.',
        options: [
          {
            label: 'Ask if Dillon’s name is on the "Christmas card" list',
            dillonLine:
              'Hold on—am I in that notebook? Because I have not even opened my bookshop yet and I already pay twelve dollars for damp tea.',
            nobleReply:
              'Let me check under D... "Dillon, Tailor, suspiciously polite, asks too many questions about ravine acoustics"... ah, no, that is just a reminder to send you a festive greeting! Maybe a subtle tax inspection, totally routine! BTW: I am not a crook.',
            dillonReaction:
              'Wait—he ALREADY had a dossier entry on me before I even arrived?!'
          },
          {
            label: 'Ask which other Toronno figures are on his list',
            dillonLine:
              'Who else made it onto your aggressive holiday mailing list?',
            nobleReply:
              'Everybody who sneers at an honest outsider! High-Knight Jack with his shiny teeth, Barron with his fancy ridge speeches, that sax-honking Marques up north, and half the hypnotists on Harbourfront! Not that I hold grudges—I am a man of peace! BTW: I am not a crook.',
            dillonReaction:
              'Nothing says "man of peace" like double-underlining half the city in crimson ink.'
          },
          {
            label: 'Ask if his dog Checkers is still with him',
            dillonLine:
              'Wait, did you bring a little spotted spaniel out here to the ravine? That might actually soften your image.',
            nobleReply:
              'Ah—now you are speaking sensibly! A loyal little dog named Checkers was a gift, and regardless of what the cynical columnists say about my expense ledger, we are keeping the dog! Though right now he is indoors because he dislikes crimson puddles. BTW: I am not a crook.',
            dillonReaction:
              'Okay, keeping the dog out of the crimson puddles is actually the most normal thing he has said.'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'Détente & Deflection',
        nobleLeadIn:
          'Listen, people forget my grand diplomatic triumphs! Did I not open back-channel negotiations across the eastern fog wall when nobody else dared? If you ask me for details, however, those files are classified for national morale. BTW: I am not a crook.',
        options: [
          {
            label: 'Ask who is actually behind Toronno’s eternal 3:33 AM',
            dillonLine:
              'Since you have all these secret diplomatic back-channels, do you actually know who froze the clocks at 3:33 AM?',
            nobleReply:
              'I could tell you, Dillon, I really could—huge names, shadowy figures—but if I disclosed my sources, the entire diplomatic framework would collapse! Better that you go ask the Arcana keepers downtown and leave me completely out of the minutes! BTW: I am not a crook.',
            dillonReaction:
              'He definitely has no idea who froze the clocks and is bluffing with "classified sources."'
          },
          {
            label: 'Ask if he has any rare books to trade',
            dillonLine:
              'I am collecting unusual books for my future storefront. Do you have any spare volumes hidden in that briefcase?',
            nobleReply:
              'This briefcase contains strictly blank stationery and two ham sandwiches, neither of which is subpoena-eligible! If you want free books, go bother Barron O’Borma on the northwest ridge—he practically throws memoirs at passersby! BTW: I am not a crook.',
            dillonReaction:
              'At least he inadvertently gave me a decent lead on Barron O’Borma.'
          },
          {
            label: 'Ask why he sweats so much in cool midnight air',
            dillonLine:
              'Viscount, it is nine degrees out here and your brow is glistening like a fresh donut. Are you feeling alright?',
            nobleReply:
              'It is the glare of that single streetlamp! Terrible lighting! Completely biased municipal wattage designed to make honest viscounts look shifty on camera! And once again, I am NOT called "Tricky Dick!"—write that down accurately! BTW: I am not a crook.',
            dillonReaction:
              'Blaming a single foggy streetlamp for nervous sweating is impressive dedication.'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'The Double-Victory Wave',
        nobleLeadIn:
          'You know, tailor, people underestimate how dignified a graceful exit can be. Watch me practice raising both hands in twin V-signs toward an imaginary helicopter—pure statesmanship, zero admission of liability. BTW: I am not a crook.',
        options: [
          {
            label: 'Ask if there is actually a helicopter coming to the ravine',
            dillonLine:
              'Hold on, is a helicopter supposed to land in the East Don trees? Because the branches are pretty low here.',
            nobleReply:
              'Metaphorical helicopter, Dillon! Always have an exit strategy ready before the committee arrives with uncomfortable follow-up questions! Plausible deniability starts with good footwork! BTW: I am not a crook.',
            dillonReaction:
              'He just practiced boarding an imaginary helicopter in the middle of a birch grove.'
          },
          {
            label: 'Ask whether he ever plans to pay anyone a reward',
            dillonLine:
              'Look, Viscount, I walked all the way out to the eastern ravine rim and listened to four stages of denials. Are you going to offer me a quest reward, or just more legal disclaimers?',
            nobleReply:
              'A reward?! Listen to this guy—demanding cash handouts right in front of an active ravine microphone! Do you know what the ethics board would say if money changed hands in the bushes?! No cash, no books, no poultry—strictly clean, zero-paper-trail advice! BTW: I am not a crook.',
            dillonReaction:
              'I walked all the way to the East Don Ravine and he is citing the ethics board to avoid tipping me a loonie.'
          },
          {
            label: 'Tease him gently about the nickname one last time',
            dillonLine:
              'Relax, Viscount—I promise I will not write "Tricky" anywhere near your name in my journal.',
            nobleReply:
              'Don’t even spell the first three letters! I am NOT called "Tricky Dick!"—not in your journal, not on Spad-Aina, and not on any unverified magnetic tape that may or may not have fallen into the Don River! BTW: I am not a crook.',
            dillonReaction:
              'Note to self: do NOT dredge the Don River unless I want to find forty reels of furious mumbling.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'The Shifty Tip-Off',
        nobleLeadIn:
          'Alright, alright—keep your voice down and lean slightly away from my lapel pin. I am not giving you a single dime, because money leaves receipts, and receipts ruin good weekends. What I WILL give you is a priceless tip about who in Toronno actually hands out the goods. BTW: I am not a crook.',
        options: [
          {
            label: 'Ask which nobles actually hand out cash or supplies',
            dillonLine:
              'Fine—if you are keeping your wallet zipped shut, who around the rim of Toronno is actually generous?',
            nobleReply:
              'Go flatter Count Daniel Tromped at the North-East Guild Promenade—he hands out $500 CAD just to hear himself call it a loan! Or stroll down to High-Knight Jack at West Humber Quay if you want an absurd pile of poultry, and Esquire Johnny Carver on the western boardwalk actually gives people real help every few minutes! Now scram before anyone sees us whispering! BTW: I am not a crook.',
            dillonReaction:
              'Wait—that is actually a genuinely useful map of every generous noble in Toronno. Still zero dollars from Nixxit, though.'
          },
          {
            label: 'Ask where to look for Arcana keepers instead',
            dillonLine:
              'And what about the rest of Toronno’s Arcana keepers and downtown eccentrics?',
            nobleReply:
              'Go pester the Arcana keepers in Osgoode Hall, the Harbourfront quays, and the glowing bookstores along Queen and Bloor—they love handing out essays and cards to anyone who listens! Just do NOT tell them I sent you, because officially we never met! BTW: I am not a crook.',
            dillonReaction:
              'He gave me a tourism brochure and then immediately disavowed our entire conversation.'
          },
          {
            label: 'Accept the zero-dollar hint with a weary nod',
            dillonLine:
              'So my grand reward for trekking out to the East Don Ravine Overlook is a tip to go ask literally anyone else in the city?',
            nobleReply:
              'Information is the highest currency in statecraft, Dillon—completely untaxed, weighs nothing, and never shows up on a grand jury exhibit! Go bother Barron O’Borma, Count Tromped, or Johnny Carver—they love giving stuff away! You won’t have Robert Nixxit to kick around anymore! BTW: I am not a crook.',
            dillonReaction:
              'Not a coin, not a book, not a scrap of poultry—just a shifty tip and six straight assertions that he is not a crook.'
          }
        ]
      }
    ],
    rewardKind: 'hint_only',
    rewardHeadline: 'Shifty Hint Only — Zero Cash, Zero Books, Zero Poultry!',
    rewardDialogue:
      'Listen closely, kid, because I am only saying this once off the record: I am NOT giving you cash, books, or poultry—too much paper trail! Go ask the other people in Toronno instead: Count Tromped up northeast throws $500 "loans" at flatterers, Barron O’Borma on the northwest ridge gives away his memoir, High-Knight Jack at West Humber Quay is drowning in poultry, Esquire Johnny Carver on the western boardwalk helps folks repeatedly, and the downtown Arcana keepers hold the real cards. Now move along—officially we never spoke! BTW: I am not a crook.',
    rewardDillonLine:
      'Zero dollars, zero books, zero poultry, and a thorough pointer to literally everybody else on the map. Somehow I expected nothing less.',
    postCompleteLine:
      'I already told you everything off the record, tailor—go ask the other nobles and Arcana keepers in Toronno! My pockets are legally sealed, my tapes are completely blank, I am NOT called "Tricky Dick!", and BTW: I am not a crook.',
    revisitable: false,
    quote: 'Go ask somebody else in Toronno—officially I was never even at this ravine. BTW: I am not a crook.',
    quoteAuthor: 'Viscount Robert Nixxit (East Don Ravine Overlook)'
  },

  // =========================================================================
  // 5. EARL GEORGE DOUBLE-YOU HEDGE (George W. Bush parody) — 6 stages
  // =========================================================================
  {
    id: 'wanderer_earl_hedge',
    name: 'Earl George Double-You Hedge',
    title: 'Cheerful Painter of the High Park Wrought-Iron Gate',
    parodyOf: 'George W. Bush',
    district: 'High Park Wrought-Iron Gate',
    locationLabel: 'High Park Wrought-Iron Gate (-332, -96)',
    pos: { x: -332, z: -96 },
    accentHex: 0xd9864e,
    accentColor: '#d9864e',
    relatedArcanaId: 'major_16',
    relatedArcanaName: 'The Tower',
    greeting:
      'Heh-heh! Well howdy there, partner! Beautiful misty evening here by the High Park gate, ain’t it? Just keep both of your boots planted nice and flat on the gravel—I am real friendly, real relaxed, and I sure hope you ain’t fixing to misunderestimate me or chuck a loafer my way!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'Unconcerned by the Apocalypse',
        nobleLeadIn:
          'Folks keep running past my easel hollering about eternal 3:33 AM, burgundy rain, and astral lions in the bushes. Me? I just hum a little tune, sip some lukewarm cocoa, and enjoy the breeze. Say, your laces are tied pretty tight, right?',
        options: [
          {
            label: 'Ask how he stays so breezy during a gothic apocalypse',
            dillonLine:
              'Earl Hedge, the entire sky is crimson, Lake Aleister glows like cold soup, and philosophers are arguing with pigeons. How are you this cheerful?',
            nobleReply:
              'Heh, easy! You just don’t let the gloomy stuff rattle your saddle, partner! People look at me grinning by a wrought-iron gate and they misunderestimate my calm—though I do keep one eye glued to folks’ footwear just in case somebody gets ideas about throwing a shoe at me!',
            dillonReaction:
              'He is genuinely watching my left boot with laser-like reflexes.'
          },
          {
            label: 'Reassure him you are not going to throw your shoes',
            dillonLine:
              'Relax, Earl—these are my only dry boots. I am definitely not going to take off a boot and throw it at you in High Park.',
            nobleReply:
              'Music to my ears, buddy! You’d be amazed how fast a size-ten wingtip comes whistling out of a crowd when you least expect it! I got cat-like ducking instincts—folks really misunderestimate my bob-and-weave—still, I’m real scared of people throwing shoes at me!',
            dillonReaction:
              'Honestly, I did not realize dodging airborne footwear was his primary survival skill.'
          },
          {
            label: 'Ask what he is painting on that wooden easel',
            dillonLine:
              'Wait—is that an oil painting on your easel? Are you painting the oak trees in High Park?',
            nobleReply:
              'Oh, I paint all kinds of stuff—puppies, bathtub toes, moody landscapes, and later I got a real special canvas tucked behind this bush I’m fixing to offer you! Folks always misunderestimate an Earl with a palette knife!',
            dillonReaction:
              'Wait... did he say he paints "bathtub toes"?'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Do Not Misunderestimate Strategery',
        nobleLeadIn:
          'Now Dillon, some of those fancy intellectuals down in the Annex use big ten-dollar words like "Sephiroth" and "Hermeneutics." Me, I prefer plain old strategery—and I tell everybody straight up: don’t ever misunderestimate me!',
        options: [
          {
            label: 'Politely point out "misunderestimate" is not a word',
            dillonLine:
              'Um, Earl, as a future bookseller I should gently mention that "misunderestimate" combines "misunderstand" and "underestimate" into... well, a brand-new word.',
            nobleReply:
              'Heh-heh! Two words for the price of one—that’s what we call efficiency, partner! Never misunderestimate the power of inventing your own vocabulary when the regular dictionary slows you down!',
            dillonReaction:
              'I cannot even argue with that grin. He looks like he just won a spelling bee he invented himself.'
          },
          {
            label: 'Ask what his "strategery" is for Toronno’s mist',
            dillonLine:
              'Okay, fair enough—what IS your strategery for dealing with the crimson rain and the endless 3:33 AM night?',
            nobleReply:
              'Step one: wear a poncho! Step two: clear a little brush around the wrought-iron gate! Step three: watch everybody’s ankles so nobody sneaks a flying sandal past my guard! Simple, cheerful, mission accomplished!',
            dillonReaction:
              'Wait—he just declared "mission accomplished" while standing in ankle-deep red mist.'
          },
          {
            label: 'Ask if he has read any Aleister Crowley',
            dillonLine:
              'Have you ever cracked open The Book of Thoth or Liber AL while hanging out here in High Park?',
            nobleReply:
              'I flipped through the pictures once—lots of nifty swords and triangles! One card had a goat-fella and another had a tower, which gave me a painting idea! Wait—did your right heel just lift off the pavement?! Easy there, partner!',
            dillonReaction:
              'I literally just shifted my weight to my other foot and he ducked behind his easel.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'The Shoe-Throwing Phobia',
        nobleLeadIn:
          'Between you and me, Dillon—and I like you, you got honest tailor eyes—the crimson fog doesn’t scare me one bit. Phantoms? Nah. Streetcars? Piece of cake. What genuinely gives me the heebie-jeebies is people throwing shoes at me!',
        options: [
          {
            label: 'Ask why anyone in Toronno would throw a shoe at him',
            dillonLine:
              'We are in High Park at 3:33 AM, Earl. Why on earth would a random Toronno passerby hurl their footwear at your head?',
            nobleReply:
              'Brother, once a fellow whips BOTH dress shoes at your podium in broad daylight, you start sizing up every moccasin, galosh, and clog within thirty yards! Even a damp Toronno rain-boot leaves a heck of a welt if you misunderestimate the windage!',
            dillonReaction:
              'He is genuinely scanning a squirrel right now to verify it is barefoot.'
          },
          {
            label: 'Suggest wearing a helmet instead of a cowboy hat',
            dillonLine:
              'If you are that terrified of airborne shoes, maybe swap the brimmed hat for one of High-Knight Jack’s steel helmets?',
            nobleReply:
              'Heh, no sir—helmets ruin my peripheral vision, and you need full peripheral vision to duck a fastball loafer! Besides, if I duck fast enough and pop right back up smiling, folks learn never to misunderestimate my reflexes!',
            dillonReaction:
              'He actually did a little crouch-and-pop demonstration right next to his paint tubes.'
          },
          {
            label: 'Promise to keep your boots firmly buckled',
            dillonLine:
              'I solemnly swear on my brass thimble that both of my boots will remain laced onto my feet for our entire conversation.',
            nobleReply:
              'Now that’s a classy pledge, Dillon! Fool me once, shame on—shame on you. Fool me—you can’t get fooled again, especially not with a flying wingtip!',
            dillonReaction:
              'My brain just buffered for three full seconds trying to parse that proverb.'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'High Park Brush-Clearing',
        nobleLeadIn:
          'You know what clears the head better than all those fancy Viennese hypnotists downtown? Grabbing a pair of loppers and trimming dead branches by the High Park fence! Nothing beats honest outdoor chores.',
        options: [
          {
            label: 'Ask if he knows Oscar Wild-Card is nearby in High Park',
            dillonLine:
              'Have you bumped into Oscar Wild-Card under the High Park oak canopy? He wears a lilac cape and argues about espresso tabs.',
            nobleReply:
              'Oh yeah, real chatty feller! Nice cape, shiny buckled slippers—made me a little nervous whenever he tapped his toe, to tell you the truth! He tried to misunderestimate my brush-clearing technique, so I offered him a jellybean and kept trimming!',
            dillonReaction:
              'Picturing Oscar Wilde being handed a jellybean beside a hedge trimmer is pure magic.'
          },
          {
            label: 'Ask about the High Park peacocks and crows',
            dillonLine:
              'Do the park birds bother your painting sessions out here?',
            nobleReply:
              'Not a bit! Birds don’t wear shoes, Dillon—that makes ’em my favourite neighbours in the whole city! Plus a cheerful jay perched right on my easel while I was mixing burnt umber!',
            dillonReaction:
              'His entire taxonomy of trustworthy creatures is literally "wears shoes vs. does not wear shoes."'
          },
          {
            label: 'Ask if he misses owning a baseball team',
            dillonLine:
              'Wait, with all that talk about fastball loafers, did you used to run a ball club before becoming an Earl?',
            nobleReply:
              'Sure did—best gig in the world! Peanut shells, seventh-inning stretch, nobody asking about Qabalistic worlds! Folks misunderestimate how much joy there is in a crisp double play!',
            dillonReaction:
              'He looks ten times happier talking about double plays than anything else in Toronno.'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'The Noble Art Gallery',
        nobleLeadIn:
          'Well shoot, Dillon, you have been a swell listener—didn’t interrupt, didn’t lecture me about the astral plane, and kept both boots glued to the turf! That means you have earned a peek at my finest oil painting.',
        options: [
          {
            label: 'Ask politely what is in the painting',
            dillonLine:
              'That is very thoughtful, Earl, though before you unwrap the canvas... what exactly did you paint?',
            nobleReply:
              'Oh, you’re gonna be amazed—it’s a real dramatic, bold, amateur-oil study! Two tall matching stone towers standing side by side against a smoky sky, painted straight from my own imagination with extra-thick impasto!',
            dillonReaction:
              'Oh no. Oh no, no, no. Please tell me he did not paint what I think he painted.'
          },
          {
            label: 'Ask if he has a nice painting of a dog instead',
            dillonLine:
              'Wait—earlier you mentioned painting puppies! Maybe I could just admire one of your puppy portraits instead?',
            nobleReply:
              'Nah, gave all the puppy canvases to Lord Regent down by the breakwater! Don’t misunderestimate my architectural phase, partner—this canvas showing two towers is my absolute pride and joy, fresh off the brush!',
            dillonReaction:
              'Of ALL the canvases to be out of stock of, it had to be the puppies.'
          },
          {
            label: 'Ask if he knows this looks a bit awkward',
            dillonLine:
              'Earl... given who you are, and given that Atu XVI The Tower is literally a lightning-struck spire, are you SURE a painting of two towers is the ideal gift?',
            nobleReply:
              'Heh-heh! Why wouldn’t it be? Big sturdy brush strokes, real bright sky, zero flying shoes anywhere in the composition! Go on, partner, take a good look—I wrapped the frame in brown twine just for you!',
            dillonReaction:
              'He is holding it out with the purest, most unbothered golden-retriever smile imaginable.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'The Gift of the Two-Tower Canvas',
        nobleLeadIn:
          'Here she is, Dillon! My masterpiece—one genuine Earl George Double-You Hedge original oil painting showing two tall towers in the mist! Go right ahead, hang it behind the counter of that new bookshop of yours!',
        options: [
          {
            label: 'Kindly decline the painting and let out a long sigh',
            dillonLine:
              '*Sigh...* Earl, I truly appreciate the generous thought, and I promise I will never misunderestimate your enthusiasm... but I am going to kindly decline the painting of two towers. My bookshop walls are already full of shelves.',
            nobleReply:
              'Aw shucks—well alright, partner, no hard feelings at all! More gallery wall space for my own porch! You’re a real polite feller, Dillon, and thank you kindly for not throwing a single shoe my way!',
            dillonReaction:
              'I let out the deepest, most courteous sigh of my entire Toronno journey and backed slowly away from the easel.'
          },
          {
            label: 'Say your bookshop insurance will not cover it, and sigh',
            dillonLine:
              '*Sigh...* That is very sweet of you, Earl, honestly, but Andy Ryan’s lease strictly forbids dramatic tower paintings on the drywall. I really have to kindly decline.',
            nobleReply:
              'Heh, pesky landlords! Tell you what—I won’t force fine art on a fellow with tight shelving! Just keep smiling through the fog, don’t misunderestimate yourself, and watch out for loose loafers!',
            dillonReaction:
              'I politely declined the two-tower oil painting, sighed softly, and felt strangely relieved to leave empty-handed.'
          },
          {
            label: 'Decline gently and wish him peaceful brush-clearing',
            dillonLine:
              '*Sigh...* Thank you, Earl, truly—I think that particular painting of two towers belongs right here in your personal collection. I will kindly pass, and wish you a shoe-free evening.',
            nobleReply:
              'Fair enough, buddy—a gentleman knows when to leave a masterpiece with the artist! Have a breezy walk back into town, partner, and keep them laces double-knotted!',
            dillonReaction:
              'Zero loot, one heartfelt sigh, and honestly it still feels like the best possible outcome.'
          }
        ]
      }
    ],
    rewardKind: 'declined_painting_sigh',
    rewardHeadline: 'Kindly Declined the Painting of Two Towers (Dillon Sighed)',
    rewardDialogue:
      'Heh-heh! Well partner, you’ve been a real good sport—kept both boots on the ground and never misunderestimated my brushwork! So I’d love to gift you my very favourite oil painting: a big bold canvas of mine showing two towers standing in the mist! Go on, take it for your bookshop wall!',
    rewardDillonLine:
      '*Sigh...* Thank you so much, Earl, truly, that is... very generous of you, but I am going to have to kindly decline the painting of two towers. You keep that one safe by the High Park gate.',
    postCompleteLine:
      'Howdy again, Dillon! Still got my painting of two towers drying right here by the easel in case you change your mind—heh-heh! Don’t misunderestimate a breezy night, and keep them boots tied nice and tight!',
    revisitable: false,
    quote: 'They misunderestimated me—and they sure ain’t getting a shoe past my duck-and-weave!',
    quoteAuthor: 'Earl George Double-You Hedge (High Park Wrought-Iron Gate)'
  },

  // =========================================================================
  // 6. LORD REGINALD REGENT (Ronald Reagan parody) — 6 stages
  // =========================================================================
  {
    id: 'wanderer_lord_regent',
    name: 'Lord Reginald Regent',
    title: 'Avuncular Elder of the East Lake Aleister Breakwater',
    parodyOf: 'Ronald Reagan',
    district: 'East Lake Aleister Breakwater',
    locationLabel: 'East Lake Aleister Breakwater (318, 132)',
    pos: { x: 318, z: 132 },
    accentHex: 0xc97b63,
    accentColor: '#c97b63',
    relatedArcanaId: 'major_10',
    relatedArcanaName: 'Fortune',
    greeting:
      'Well now... good evening, young man. Take your time stepping along the breakwater stones—no need to rush in this somber mist. Have a jellybean, pull up a bollard, and let an old fellow tell you a friendly little story about how prosperity trickles down.',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'The Gentle Gospel of Trickle-Down',
        nobleLeadIn:
          'Well now, Dillon... I hear young tailors downtown grumbling that the gilded barons on Bay Street keep every gleaming sovereign stacked in the penthouse. You see, my boy, you simply have to trust trickle-down economics.',
        options: [
          {
            label: 'Ask when the coins actually start trickling down',
            dillonLine:
              'Lord Regent, I have been standing under Bay Street in crimson rain for months, and the only thing trickling down onto my cardigan is rusty gutter water.',
            nobleReply:
              'Heh... well now, there you go again, son. Give the trickle-down a little more patience! When the finest tailors at the very top buy six extra velvet capes, eventually a loose brass button rolls off the balcony and trickles right down into your pocket. It is a heartwarming law of nature.',
            dillonReaction:
              'He said "a loose brass button rolls off the balcony" in such a soothing grandfatherly voice that I almost thanked him for it.'
          },
          {
            label: 'Ask how trickle-down works with $14 poultry',
            dillonLine:
              'If the lakefront billionaires get bigger tax cuts, does my fourteen-dollar poultry ration suddenly get cheaper?',
            nobleReply:
              'Now, think about it slowly, Dillon... when the fellow at the top buys a whole flock of gilded geese, the warmth of his enthusiasm trickles down through every poultry stall from Harbourfront to Bloor! You just have to keep smiling and wait for the trickle-down.',
            dillonReaction:
              'My stomach cannot currently digest "the warmth of his enthusiasm," Lord Regent.'
          },
          {
            label: 'Ask if trickle-down works on Qabalistic light too',
            dillonLine:
              'Wait—are you describing supply-side economics or the Lightning Flash descending the Tree of Life from Kether to Malkuth?',
            nobleReply:
              'Well now... I am not much for fancy Hebrew lightning, son, though if Kether cuts the top marginal rate on divine radiance, I guarantee you Malkuth feels a mighty fine trickle-down by Tuesday.',
            dillonReaction:
              'I think he just proposed deregulating the Tree of Life.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'A Glowing Word for Andy Ryan',
        nobleLeadIn:
          'You know, Dillon, if you truly want to learn the spirit of rugged self-reliance here in Toronno, there is a wonderful gentleman over on Spad-Aina you simply MUST visit. His name is Andy Ryan—splendid fellow, tremendous grasp of property rights.',
        options: [
          {
            label: 'Sigh: "You mean the Objectivist landlord on Spad-Aina?"',
            dillonLine:
              'Wait—do you mean Andy Ryan, the Objectivist landlord on Spad-Aina? He lectures me for twenty minutes whenever I touch his brickwork.',
            nobleReply:
              'Heh... that very fine gentleman, my boy! Andy Ryan understands that when a landlord charges $120 in cold, rational rent with zero heating included, that brisk breeze builds character and fuels the trickle-down! Do drop by and give Andy Ryan my warmest regards.',
            dillonReaction:
              'No wonder Andy Ryan acts like he owns the sidewalk—he has an endorsement from the breakwater aristocracy.'
          },
          {
            label: 'Ask if Andy Ryan ever gives rent breaks',
            dillonLine:
              'If I go tell Andy Ryan that Lord Reginald Regent sent me, will he knock ten dollars off my storefront lease?',
            nobleReply:
              'Oh heavens, no, Dillon—Andy Ryan would call a discount "second-hander collectivism" and raise your lease out of principle! Still, go visit Andy Ryan anyway; a firm refusal from a principled landlord is worth more than silver in the long run.',
            dillonReaction:
              'He recommended I visit Andy Ryan specifically to enjoy being refused a discount.'
          },
          {
            label: 'Ask how he knows Andy Ryan so well',
            dillonLine:
              'Did you and Andy Ryan meet at some Bay Street summit?',
            nobleReply:
              'Why, Andy Ryan once stood on this very breakwater for two hours explaining why lighthouse beams should be coin-operated! Such clarity... such devotion to trickle-down initiative! Go visit Andy Ryan soon, son.',
            dillonReaction:
              'Coin-operated lighthouse beams. Yep, that is definitely Andy Ryan.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'Enter the Mysterious "Gorba Chef"',
        nobleLeadIn:
          'Now, speaking of walls and grand negotiations, Dillon... back in my prime I stared right across the misty divide and told that famous Gorba chef to tear down his stubborn kitchen partition! Fine fellow, that Gorba chef, once you got him chatting over stew.',
        options: [
          {
            label: 'Ask bewildered: "Wait... what IS a Gorba?"',
            dillonLine:
              'Hold everything, Lord Regent—did you just say a "Gorba chef"? What on earth is a Gorba? Is it a vegetable? A fish from Lake Aleister?',
            nobleReply:
              'Heh... well now, Dillon, don’t tell me young folks today don’t know the Gorba chef! Why, every evening I stood by the fog wall and called out, "Mr. Gorba chef, tear down this wall!"—and he had a little map-shaped birthmark right on his forehead under his tall white toque! Wonderful trickle-down aroma from his broth, too.',
            dillonReaction:
              'Wait... is "Gorba" a stew? A spice? Why is he wearing a tall white chef’s hat?!'
          },
          {
            label: 'Ask if a Gorba is some kind of Toronno delicacy',
            dillonLine:
              'I have walked every alley from Kensington to Cabbagetown and I have never once seen "Gorba" on a menu. What does a Gorba taste like?',
            nobleReply:
              'Well now, son, you don’t just order Gorba off a streetcar snack cart—you needed a summit meeting with the Gorba chef himself! He believed in openness—glass pots, transparent lids, real glasnost in the pantry! Though he still kept his borscht recipe tucked under his apron.',
            dillonReaction:
              'Glass pots?! I am somehow MORE confused about what a Gorba actually is than I was thirty seconds ago.'
          },
          {
            label: 'Ask if the Gorba chef works downtown',
            dillonLine:
              'Wait—is this "Gorba chef" cooking at one of the Harbourfront taverns right now? Because I still do not know what a Gorba is.',
            nobleReply:
              'Oh no, my boy, the Gorba chef retired after his big kitchen union dissolved into fifteen smaller soup bistros! Still, I always say, trust but verify—especially when the Gorba chef promises the soup isn’t too salty.',
            dillonReaction:
              'Wait... did he just describe the end of the Cold War as a catering dispute over something called a Gorba?'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'Still Trying to Define a "Gorba"',
        nobleLeadIn:
          'You look mighty puzzled, Dillon—furrowed brow and all! Let me soothe your mind with a slow, friendly anecdote from the old ranch, back before the Gorba chef and I signed the treaty on medium-range soup ladles.',
        options: [
          {
            label: 'Press directly: "Please spell G-O-R-B-A and define it"',
            dillonLine:
              'Lord Regent, please—just forget the ladles for two seconds! Is a Gorba an animal, a root vegetable, a cheese, or a pastry?!',
            nobleReply:
              'Well now... there you go again, rushing the punchline! A Gorba chef is simply the fellow who ran the big red dining hall across the east fog until trickle-down warmth melted the freezer! You know—Mr. Gorba chef! Lovely man, very keen on restructuring the pantry!',
            dillonReaction:
              'He STILL did not tell me what a Gorba is! My brain is melting slowly into the breakwater.'
          },
          {
            label: 'Ask if a Gorba is related to unfeathered poultry',
            dillonLine:
              'Okay, wild guess—is a Gorba a rare breed of waterfowl that the Gorba chef roasted?',
            nobleReply:
              'Heh-heh! No, son, though if you ever visit Andy Ryan and ask him about central kitchen planning, he’ll tell you the Gorba chef couldn’t roast a potato without a five-year committee! That’s why trickle-down markets beat state-run pantries every time!',
            dillonReaction:
              'Not a waterfowl. Still zero clue what a Gorba is. Somehow Andy Ryan is back in the story.'
          },
          {
            label: 'Give up asking and ask for a jellybean instead',
            dillonLine:
              'You know what? I surrender. I will never know what a Gorba is. Could I at least have one of those black-licorice jellybeans?',
            nobleReply:
              'Now that is the friendly spirit, Dillon! Take two—the Gorba chef always preferred the cherry ones, though he pretended not to while the cameras were rolling. Have a slow chew and let the sweetness trickle down.',
            dillonReaction:
              'I am chewing a licorice jellybean on a misty breakwater and still haunted by the mystery of the Gorba.'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'The Shining Bookshop on a Hill',
        nobleLeadIn:
          'Now, Dillon... in all seriousness, my slow old heart warms whenever a young fellow dreams of owning a little corner of enterprise. I picture your future bookshop like a shining storefront on a hill—bright windows, tidy ledgers, and zero meddling inspectors.',
        options: [
          {
            label: 'Ask how a broke tailor gets startup capital',
            dillonLine:
              'A shining storefront on a hill sounds lovely, Lord Regent, except right now I am paying for everything one stitched cloak at a time.',
            nobleReply:
              'Well now, son, that is where an elder nobleman steps in! You see, I was just thinking of rewarding a fine, hardworking homeowner like yourself with a generous, low-rate mortgage right on your house! Nothing builds civic pride like equity, plus the interest trickles down wonderfully.',
            dillonReaction:
              'Wait... a mortgage on my HOUSE?! Does he think I own a house in Toronno?!'
          },
          {
            label: 'Gently inform him you do not own a house',
            dillonLine:
              'Um, Lord Regent... I am a sweatshop apprentice in a damp cardigan. I do not own a house. I barely own a dry chair.',
            nobleReply:
              'Wait a minute... you mean to tell me you don’t own a Victorian townhouse in Rosedale, not even a modest ranch cottage to put a mortgage on? Well now... that puts a tiny wrinkle in my noble parchment.',
            dillonReaction:
              'He looks genuinely shocked that an apprentice tailor at 3:33 AM does not hold a Rosedale deed.'
          },
          {
            label: 'Ask if he thinks renting counts as a mortgage',
            dillonLine:
              'I am trying to save up to RENT a storefront from Andy Ryan—I definitely do not have a house to mortgage.',
            nobleReply:
              'Renting from Andy Ryan without a house of your own? Good heavens, son, I had my quill all inked up to grant you a splendid thirty-year mortgage! Now what on earth am I supposed to hand a fellow with no collateral?',
            dillonReaction:
              'I can literally watch his avuncular smile fighting a philosophical crisis.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'The Reluctant "Welfare" Envelope',
        nobleLeadIn:
          'Well now... *sigh*... no house, no deed, no ranch, so a mortgage is right out the window. Look around—is Andy Ryan watching? Good. Because it pains every trickle-down bone in my body to say this, Dillon, yet I am going to have to slip you some... "welfare" money.',
        options: [
          {
            label: 'Accept the $75 CAD "welfare" money with a straight face',
            dillonLine:
              'Honestly, Lord Regent, you can call it "welfare," you can call it a "trickle-down stimulus," you can call it "Gorba broth"—seventy-five Canadian dollars is seventy-five Canadian dollars.',
            nobleReply:
              'Grumble... don’t say "welfare" so loud across the breakwater, son! Here is $75 CAD—take it straight to Andy Ryan, turn it into honest rent, and let us both pretend it trickled down naturally from a booming shipyard!',
            dillonReaction:
              'Seventy-five bucks! Watching him mutter "welfare" like it was a swear word almost made the whole Gorba mystery worth it.'
          },
          {
            label: 'Promise to spend it on books and rent, not luxury capes',
            dillonLine:
              'I promise I will put this $75 straight toward my bookshop dream—no reckless spending, strictly self-reliant enterprise.',
            nobleReply:
              'Well now... that softens the sting a little, Dillon! Still, it feels mighty strange handing out "welfare" cash instead of a fine thirty-year mortgage! Make sure you tell Andy Ryan I taught you the value of trickle-down discipline!',
            dillonReaction:
              'I am still not 100% sure what a Gorba is, yet I am seventy-five dollars richer.'
          },
          {
            label: 'Ask one final time what a Gorba is before taking the cash',
            dillonLine:
              'Thank you kindly for the $75, Lord Regent—and just before I walk off, whisper in my ear: what IS a Gorba?',
            nobleReply:
              'Heh-heh... well now, my boy, if you ever meet the Gorba chef himself, ask him about his borscht wall! Meanwhile, tuck that "welfare" money safely in your coat before I remember my own speeches and ask for a receipt!',
            dillonReaction:
              'I will go to my grave never knowing what Lord Regent thinks a Gorba is. At least I got $75 CAD out of it.'
          }
        ]
      }
    ],
    rewardKind: 'welfare_cash',
    rewardHeadline: 'Received $75 CAD (Grumblingly Handed Over as "Welfare" Money!)',
    rewardDialogue:
      'Well now... I really wanted to reward you with a grand thirty-year mortgage on your house, Dillon, truly I did! Since you don’t own a house—grumble—I suppose I have no choice but to slip you $75 CAD in plain old "welfare" money. Don’t tell Andy Ryan I broke trickle-down protocol, and spend it wisely, son!',
    rewardDillonLine:
      'He tried to hand me a mortgage, realized I do not own a house, and grumblingly gave me $75 in "welfare" cash! I am taking it before he starts explaining the Gorba chef again.',
    postCompleteLine:
      'Well now... good to see you strolling the breakwater again, Dillon. Did you pay a visit to Andy Ryan yet? Remember to keep faith in trickle-down warmth—and if you ever spot the Gorba chef, tell him I still prefer the licorice jellybeans.',
    revisitable: false,
    quote: 'Well now, just give trickle-down a little more time—and tell Andy Ryan I sent you.',
    quoteAuthor: 'Lord Reginald Regent (East Lake Aleister Breakwater)'
  },

  // =========================================================================
  // 7. MARQUES WILL KLINGON (Bill Clinton parody) — 7 stages!
  // =========================================================================
  {
    id: 'wanderer_marques_klingon',
    name: 'Marques Will Klingon',
    title: 'Grinning Rim-Musician of the Northern Crown',
    parodyOf: 'Bill Clinton',
    district: 'Northern Crown Rim',
    locationLabel: 'Northern Crown Rim (-18, -276)',
    pos: { x: -18, z: -276 },
    accentHex: 0xc26bd6,
    accentColor: '#c26bd6',
    relatedArcanaId: 'major_6',
    relatedArcanaName: 'The Lovers',
    greeting:
      'Heyyyy there, buddy! Come on over—man, I feel your pain walking all the way up to the Northern Crown Rim in that damp sweater! *HONK-SQUEAK!* Woo! Hear that buttery tenor tone? Just warming up my brass sax before a late-night jam with all my best musician pals in Toronno!',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'The "Great" Saxophonist',
        nobleLeadIn:
          'Hold on, lemme hit you with a little midnight jazz riff—*BLAAART-HONK-WHEEEZE!*—oh yeah, pure velvet, right? Folks down on Queen Street tell me all the time, "Marques, you’re the single greatest saxophonist north of Lake Aleister!"',
        options: [
          {
            label: 'Wince and ask if the reed is upside down',
            dillonLine:
              'Whoa—my ears are ringing! Marques, that sounded like a startled goose falling down a brass chimney. Are you sure your reed is even clipped on straight?',
            nobleReply:
              'Hahaha, aw man, I feel your pain—not everybody’s ears are tuned for avant-garde bebop! *SQUONK!* See that? That’s called microtonal soul, buddy! Every jazz club in Toronno begs me to sit in, I’m just too humble to steal the spotlight!',
            dillonReaction:
              'Two stray alley cats just sprinted south at top speed after that "microtonal soul" note.'
          },
          {
            label: 'Ask how long he has been playing saxophone',
            dillonLine:
              'Wait—honestly, how long have you been practicing the sax? Because you are holding it partly by the bell.',
            nobleReply:
              'Oh, decades, buddy—practically born with a brass mouthpiece in my grin! *HONK-FLUB!* Listen to that warm lower register! Sure, a reed squeaks now and then in crimson fog, yet you can’t fake pure natural mastery like mine!',
            dillonReaction:
              'I am fairly certain there is no mouthpiece on the horn—he is just blowing straight into the cork neck.'
          },
          {
            label: 'Compliment his confidence rather than his pitch',
            dillonLine:
              'I have to admit, Marques, you play every painfully flat note with the confidence of a headline soloist.',
            nobleReply:
              'Now THAT is a guy who gets rhythm! *BWOOONK!* Wait till I tell my close personal musician buddies downtown I met a real connoisseur up on the Northern Crown Rim!',
            dillonReaction:
              'Why did I encourage him? My teeth vibrated on that last honk.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Name-Dropping Toronno’s Musicians (Badly)',
        nobleLeadIn:
          'Oh yeah, buddy, I’m tight with ALL the big musicians in Toronno! Hairy Magg, Neil Old, Glenn Ghoul, Hurry, The Workds—we practically trade guitar picks and jam every weekend! Go ahead, ask me about any of ’em!',
        options: [
          {
            label: 'Quiz him on Hairy Magg and Neil Old',
            dillonLine:
              'Oh really? You jam with Hairy Magg and Neil Old? What kind of music do they play?',
            nobleReply:
              'Course I know ’em! My boy Hairy Magg—classic polka accordion player, super shy, never rhymes a word! And old Neil Old—huge techno DJ, loves flashing neon synthesizers and hates acoustic guitars! We go way back, total pals!',
            dillonReaction:
              'Hairy Magg is a boom-bap freestyle MC and Neil Old literally lectures strangers about analog acoustic warmth. He has never met either of them.'
          },
          {
            label: 'Quiz him on Glenn Ghoul, Hurry, and The Workds',
            dillonLine:
              'Alright, Maestro—what about Glenn Ghoul, Hurry, and The Workds? Tell me about your weekend jams with them.',
            nobleReply:
              'Easy! Glenn Ghoul—loves performing shirtless on sunny beaches, hates wool mittens, never hums while playing his banjo! Hurry—strictly simple two-minute pop ditties in plain 4/4 time, hate long epics! And The Workds? Super cheerful morning-person brass band, never wear sunglasses! Like brothers to me!',
            dillonReaction:
              'Literally EVERY SINGLE WORD he just said about Glenn Ghoul, Hurry, and The Workds is the exact opposite of reality.'
          },
          {
            label: 'Call out his bluff gently',
            dillonLine:
              'Marques... you have never actually jammed with Hairy Magg, Neil Old, Glenn Ghoul, Hurry, or The Workds, have you?',
            nobleReply:
              'Aw come on, buddy, thumb-point right at your heart—we’re spiritually tight! Maybe I haven’t technically stood in the exact same Postal Code with Hairy Magg, Neil Old, Glenn Ghoul, Hurry, or The Workds while holding my sax, yet we’re all brothers in the groove! *SQUEEE-HONK!*',
            dillonReaction:
              'He just pivoted from "we jam every weekend" to "we are spiritually tight in different postal codes" without losing his grin.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'The Question About Melinda Lovinsky',
        nobleLeadIn:
          'Anyway, enough about my massive celebrity music circle—you look hungry, tailor! Smells a little like hickory smoke up here on the rim, doesn’t it? Totally unrelated to any backyard cookout rumours, by the way!',
        options: [
          {
            label: 'Ask directly: "Do you know Melinda Lovinsky?"',
            dillonLine:
              'Wait a minute—hickory smoke? Folks down on Bloor Street were whispering a name earlier. Marques, do you know Melinda Lovinsky?',
            nobleReply:
              'Melinda Lovinsky? Oh sure, wonderful gal, sharp intern, definitely know her—wait, actually, no, I don’t really know her at all, barely recognize the name! Let me be completely clear, finger wagging right here: I did NOT have a BBQ with that woman, Miss Melinda Lovinsky!',
            dillonReaction:
              'Wait—he just claimed he knew her, claimed he didn’t know her, and denied a BBQ I hadn’t even mentioned yet!'
          },
          {
            label: 'Ask why there is BBQ sauce on his lapel',
            dillonLine:
              'Hold on—if you don’t know Melinda Lovinsky and never had a BBQ with her, why is there a shiny streak of honey-hickory glaze right on your velvet lapel?',
            nobleReply:
              'Whoa, easy there, tailor! Look, I know Melinda Lovinsky in a purely civic, barely-acquainted, don’t-really-know-her capacity—and I am telling you straight up, I NEVER had a BBQ with her! I ONLY chewed on some meat while in proximity to her, which is TOTALLY not the same!',
            dillonReaction:
              '"I ONLY chewed on some meat while in proximity to her, which is TOTALLY not the same!" I need to sit down on the curb.'
          },
          {
            label: 'Ask what the difference between a BBQ and chewing meat nearby is',
            dillonLine:
              'Marques, please explain the culinary distinction between having a BBQ with Melinda Lovinsky and chewing on smoked meat right next to her.',
            nobleReply:
              'Huge difference, buddy—night and day! A BBQ implies tongs, checkered napkins, and an official shared picnic table! What happened with Melinda Lovinsky—whom I both casually know and practically do not know—was strictly me chewing on some meat while in proximity to her, which is TOTALLY not the same!',
            dillonReaction:
              'He is gesturing with a saxophone like a defense attorney at a smokehouse tribunal.'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'The Great "What Does IS Mean?" Debate (Part I)',
        nobleLeadIn:
          'Now hold on, Dillon, don’t give me that skeptical tailor squint! You said earlier, "There IS a smoky foil packet in your pocket." Before I answer that, we gotta stop and ask a real deep philosophical question: what does "is" mean?',
        options: [
          {
            label: 'Say: "Is" means something currently exists right now!',
            dillonLine:
              'What does "is" mean?! Marques, "is" is the third-person singular present tense of "to be"! Either there IS a BBQ packet in your pocket or there isn’t!',
            nobleReply:
              'Whoa, slow down, Professor! That depends on what the meaning of the word "is" is! If "is" means "is and never has been," that’s one thing. If "is" means "there is none right this exact millisecond while I shift my weight," well buddy, that’s a totally different sentence!',
            dillonReaction:
              'He just tried to out-Qabalah me using a two-letter verb.'
          },
          {
            label: 'Ask if he is actually trying to redefine the verb "to be"',
            dillonLine:
              'Are we seriously standing at the northern edge of Toronno at 3:33 AM debating what the word "is" means?',
            nobleReply:
              'I feel your pain, Dillon, I truly do—semantics can be exhausting! Yet when somebody asks whether there "is" a connection between my sax, Melinda Lovinsky, and a charcoal grill, precision matters! Seriously—what DOES "is" mean in an eternal 3:33 AM night where time doesn’t move?',
            dillonReaction:
              'Wait... did he actually just use Toronno’s frozen 3:33 AM clock to strengthen his "what does is mean" argument?!'
          },
          {
            label: 'Bring up Aleister Crowley’s definition of Being',
            dillonLine:
              'Even Aleister Crowley never tried to wriggle out of a hickory stain by asking "what does is mean?"!',
            nobleReply:
              'Ah, see, buddy, Crowley was a mystic, not a Rhodes scholar from Arkansas! If you say "this IS a BBQ leftover," are we talking ontological essence, present-continuous possession, or past-participle proximity? Because what "is" means changes everything!',
            dillonReaction:
              'I have debated ten hypnotists and fifteen philosophers in this city, and none of them scrambled my brain like a folksy grin asking about "is."'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'The Great "What Does IS Mean?" Debate (Part II)',
        nobleLeadIn:
          'Still chewing on that, aren’t you, Dillon? Look at it this way: if I said there IS no BBQ between me and Melinda Lovinsky, and I meant strictly at the present instant rather than twenty minutes ago while I chewed on some meat in proximity to her, then wasn’t my statement technically true?',
        options: [
          {
            label: 'Insist: "No! Everybody knows what IS means!"',
            dillonLine:
              'NO! Everybody on planet Earth knows what "is" means! If you had BBQ twenty minutes ago and still have sauce on your chin, then you HAD a BBQ!',
            nobleReply:
              'Aha! Notice you just switched from "is" to "had," buddy! That proves my exact point about what "is" means! Plus, chewing on some meat while in proximity to Melinda Lovinsky—who again, I sort of know and barely know—still isn’t an official BBQ under any fair definition of "is"!',
            dillonReaction:
              'I walked straight into his verb-tense trap. I can feel my will aspect flickering.'
          },
          {
            label: 'Flip it on him: "Then what does IS mean for your sax talent?"',
            dillonLine:
              'Okay, smart guy—earlier you said "I IS—I mean I AM—a great saxophonist." Does "am" mean "am and never have been"?',
            nobleReply:
              'Hahaha! Touché, tailor, I love a sharp comeback! *BLAAART!* See, when I say my sax tone IS legendary, "is" means aspirationally, eternally, and in the generous hearts of listeners who appreciate bold enthusiasm!',
            dillonReaction:
              'He literally just defined "is" as "aspirationally" to defend that honking sound.'
          },
          {
            label: 'Point straight at the shiny foil corner in his pocket',
            dillonLine:
              'Forget grammar for one second—there IS a crinkling aluminum foil packet sticking half an inch out of your coat pocket right now, smelling strongly of hickory!',
            nobleReply:
              'Well now, depends on whether "is" means "fully inside the pocket" or "partially protruding into the Northern Crown breeze"! Wait... alright, you got sharp tailor eyes, I’ll give you that!',
            dillonReaction:
              'The foil packet is literally crinkling every time he laughs.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'The Foil Packet Confession (Almost)',
        nobleLeadIn:
          'Okay, okay, Dillon—drop the cross-examination and let’s talk man-to-man, because I genuinely feel your pain trudging around Toronno on an empty stomach. Suppose—purely hypothetically—there WAS a tiny foil wrap of leftover smoky bits in my pocket...',
        options: [
          {
            label: 'Ask: "Are those leftovers from Melinda Lovinsky’s BBQ?"',
            dillonLine:
              'Aha! So those ARE leftovers from your BBQ with Melinda Lovinsky!',
            nobleReply:
              'Careful with that word "are," buddy—we just spent ten minutes on what "is" means! Let’s just say these are leftover bits from an occasion where I ONLY chewed on some meat while in proximity to Melinda Lovinsky, which is TOTALLY not the same as a BBQ!',
            dillonReaction:
              'He will defend that distinction until the sun finally rises on Toronno.'
          },
          {
            label: 'Ask how many pieces are actually left in the foil',
            dillonLine:
              'Wait—if you are about to share your foil packet with me, how many portions are even left in there?',
            nobleReply:
              'Heh... well, not many, buddy! Maybe three little smoky pieces of leftover poultry—I got a healthy appetite after blowing all those world-class jazz solos! Still, three tasty bits beat zero, right?',
            dillonReaction:
              'Three leftover bits in crinkled aluminum foil. Truly the crown jewel of the Northern Crown Rim.'
          },
          {
            label: 'Ask if he will play one last note before handing it over',
            dillonLine:
              'Please tell me I do not have to listen to another sax solo to earn those three leftover bits.',
            nobleReply:
              'Aw, wouldn’t dream of letting a loyal fan leave without a brief encore! *HOOONK-PEEP!* There you go, buddy—Hairy Magg and Glenn Ghoul are gonna be so jealous you caught that live!',
            dillonReaction:
              'Glenn Ghoul would move to another continent if he heard that note.'
          }
        ]
      },
      {
        stageNumber: 7,
        topicHeading: 'Succumbing With the Foil Packet',
        nobleLeadIn:
          'Alright, Dillon, you wore me down with all that straight-shooting tailor charm and fancy verb parsing! I’m caving—here, take my tiny foil packet of leftover BBQ poultry bits. Not many left, just three, still kinda warm!',
        options: [
          {
            label: 'Take the 3 leftover BBQ poultry bits and grin back',
            dillonLine:
              'Three foil-wrapped BBQ leftover poultry bits, a terrible sax recital, and a doctoral seminar on the word "is." Honestly, Marques, I will take ’em!',
            nobleReply:
              'Attaboy! Enjoy those three smoky morsels, buddy—and remember: technically you didn’t have a BBQ with me either, you’re just accepting poultry in proximity to a world-class saxophonist! *TOOOOT!*',
            dillonReaction:
              'Wait—three poultry rations in slightly greasy foil is still worth $42 at Toronno market prices. I’ll take it!'
          },
          {
            label: 'Ask if he is sure he did not inhale the BBQ smoke',
            dillonLine:
              'Thanks for the three leftover poultry bits, Marques—just tell me one thing: did you at least inhale the hickory smoke?',
            nobleReply:
              'Hahaha! I stood by the grill, I sniffed the breeze once or twice, I didn’t like it, and I did NOT inhale the smoke—and I definitely never had a BBQ with Melinda Lovinsky! Keep on truckin’, tailor!',
            dillonReaction:
              'Somehow I knew that punchline was coming, and it still made me laugh out loud.'
          },
          {
            label: 'Promise to say hi to the real Toronno musicians for him',
            dillonLine:
              'Thanks for the foil packet, Marques. Next time I see Hairy Magg, Neil Old, Glenn Ghoul, Hurry, and The Workds, I will let them know their "best friend" sends his regards.',
            nobleReply:
              'You do that, buddy! Tell Hairy Magg to keep polishing that polka accordion and tell Glenn Ghoul to stay off the sunny beach! *HONK-SQUEAK!* Catch you on the flip side, Dillon!',
            dillonReaction:
              'I cannot wait to see Neil Old’s face when I tell him Marques Will Klingon thinks he is a neon techno DJ.'
          }
        ]
      }
    ],
    rewardKind: 'bbq_leftovers',
    rewardHeadline: 'Received Tiny Foil Packet of BBQ Leftovers (+3 Poultry — "Not Many!")',
    rewardDialogue:
      'Alright, alright, you wore me down, buddy—I feel your pain! Here, take this tiny crumpled foil packet with three leftover BBQ poultry bits—not many left, I know, yet they’re mighty tasty! Just remember: officially I NEVER had a BBQ with Melinda Lovinsky, I only chewed on some meat in proximity to her, and that depends entirely on what the meaning of "is" is!',
    rewardDillonLine:
      'Three slightly warm poultry bits wrapped in crinkled foil! Not many, sure, yet after seven stages of sax honks and grammar gymnastics, I earned every crumb.',
    postCompleteLine:
      'Heyyyy Dillon! Enjoyed those three foil-wrapped leftovers? *HONK-SQUEAK!* Remember, if anyone asks about Melinda Lovinsky or my legendary jams with Hairy Magg and Neil Old, just ask ’em what "is" means!',
    revisitable: false,
    quote: 'That depends on what the meaning of the word "is" is—and I definitely did not have a BBQ!',
    quoteAuthor: 'Marques Will Klingon (Northern Crown Rim)'
  },

  // =========================================================================
  // 8. ESQUIRE JOHNNY CARVER (Jimmy Carter parody) — 6 stages, ONLY REVISITABLE!
  // =========================================================================
  {
    id: 'wanderer_esquire_carver',
    name: 'Esquire Johnny Carver',
    title: 'Kindhearted Steward of the Lake Aleister Western Boardwalk',
    parodyOf: 'Jimmy Carter',
    district: 'Lake Aleister Western Boardwalk',
    locationLabel: 'Lake Aleister Western Boardwalk (-112, 132)',
    pos: { x: -112, z: 132 },
    accentHex: 0x58b878,
    accentColor: '#58b878',
    relatedArcanaId: 'major_9',
    relatedArcanaName: 'The Hermit',
    greeting:
      'Well hello there, Dillon! Come right onto the dry planks out of the mist—let me hold this lantern steady so you can see your footing. You have been working mighty hard all over Toronno, haven’t you? Take a breath, friend; I would be honoured to help however I can.',
    revisitGreeting:
      'Well hello again, Dillon! Always warms my heart to see your green cardigan strolling back along the Western Boardwalk. Take a quiet rest by the rail—whenever you need a small boost for your bookshop journey, you know I am happy to share.',
    cooldownLine:
      'Good to see your friendly face again, Dillon! I am still whittling a fresh crate and sorting my little satchel of gifts—stroll the boardwalk for a few minutes and come right back once I have restocked, alright?',
    stages: [
      {
        stageNumber: 1,
        topicHeading: 'A Warm Welcome on the Boardwalk',
        nobleLeadIn:
          'You look like you have walked twenty miles through crimson drizzle, Dillon, listening to grand speeches and dodging puddle-splashing streetcars. Before we talk about anything big, how are you actually holding up tonight?',
        options: [
          {
            label: 'Admit you are exhausted from eccentric nobles and rent stress',
            dillonLine:
              'Honestly, Esquire Johnny? My boots are soaked, Andy Ryan wants $120 for a storefront, and half the nobles on the map edges are completely unhinged. It is nice to just meet somebody kind.',
            nobleReply:
              'Oh, I hear you, friend—carrying a dream on tired shoulders is heavy work, especially in a city that loves shouting louder than it listens. You are doing better than you think, Dillon. Every steady step along these planks counts.',
            dillonReaction:
              'Wait—no catch, no brag, no weird denial? Just genuine warmth? I almost forgot what normal kindness felt like.'
          },
          {
            label: 'Ask why he spends his night helping strangers by the lake',
            dillonLine:
              'Everyone else along the rim is guarding some ego or gimmick. Why are you out here on the Western Boardwalk holding a lantern for passersby?',
            nobleReply:
              'Because the mist gets thick right along this bend, and a lantern doesn’t lose any of its flame by lighting another traveller’s path. Knighthood was never supposed to be about polished armour, Dillon—it is about showing up with a hammer, a warm word, and dry planks.',
            dillonReaction:
              'He literally repaired two loose boards on the boardwalk before I even walked up.'
          },
          {
            label: 'Ask if he has practical advice for surviving Toronno',
            dillonLine:
              'Since you have watched the city from this boardwalk for a while, what is your honest advice for a young tailor trying to open a bookstore?',
            nobleReply:
              'Keep your ledger tidy, buy a few good books early before the city’s prices climb, and never let the noisy cynics hurry you past the quiet folks who actually care. Patience and neighbourliness outlast every storm, Dillon.',
            dillonReaction:
              'Actual, calm, usable advice. Esquire Johnny is an oasis on Lake Aleister.'
          }
        ]
      },
      {
        stageNumber: 2,
        topicHeading: 'Patience, Craft & Honest Books',
        nobleLeadIn:
          'I hear your heart is set on opening an independent bookshop over on Spad-Aina. Now that is a truly noble calling—building a quiet room where folks can sit down, trade ideas, and learn something new without anybody barking at them.',
        options: [
          {
            label: 'Ask what kind of books Johnny enjoys reading',
            dillonLine:
              'If I get my storefront open, Esquire Johnny, what kind of books should I set aside for you?',
            nobleReply:
              'Oh, I love practical carpentry manuals, honest poetry, natural history, and even a few of those curious esoteric essays—provided the author remembers that wisdom is meant to serve living neighbours, not puff up pride.',
            dillonReaction:
              'I am definitely reserving a quiet reading chair by the window for him.'
          },
          {
            label: 'Ask how he stays patient when progress feels slow',
            dillonLine:
              'Sometimes it feels like collecting enough coins, poultry, and wisdom for a real shop takes forever. How do you stay patient?',
            nobleReply:
              'Think like a farmer, Dillon. You never pull a sprout up by the leaves to hurry the harvest. You tend the soil, mend the fence, share what you can with the neighbour next door, and trust that steady hands get the roof raised in good time.',
            dillonReaction:
              'Hearing "think like a farmer" on a misty gothic pier unexpectedly steadied my nerves.'
          },
          {
            label: 'Tell him he would make a wonderful bookstore regular',
            dillonLine:
              'Honestly, if my shop ends up with even three customers half as kind as you, every hour in that sweatshop will have been worth it.',
            nobleReply:
              'Why, thank you kindly, Dillon! You just keep the kettle warm and a pencil behind your ear, and I will be the very first fellow on your doorstep on opening morning—even if I have to bring my own broom to sweep your stoop.',
            dillonReaction:
              'He would actually bring a broom and sweep my stoop. That is not even a joke.'
          }
        ]
      },
      {
        stageNumber: 3,
        topicHeading: 'The Quiet Confession: His Banana Plantation',
        nobleLeadIn:
          'You know, Dillon, you have been so honest with me about your hopes that I suppose I can share a quiet little secret of my own. Folks look at my Esquire’s sash and assume I have zero regrets—yet truthfully, I do have one.',
        options: [
          {
            label: 'Ask gently what his only regret is',
            dillonLine:
              'Wait—really? Somebody as serene as you still carries a regret? What is it, Johnny?',
            nobleReply:
              'My only regret—truly my ONLY regret—is giving up my beloved Banana plantation when I accepted Knighthood. Oh, Dillon, you should have seen those wide green fronds shining in the morning sun, and the sweet smell of ripening bunches down every neat row...',
            dillonReaction:
              'Wait... a Banana plantation?! He speaks about it with such tender, sincere nostalgia that I cannot even smile teasingly.'
          },
          {
            label: 'Ask why Knighthood required giving up the Banana plantation',
            dillonLine:
              'Hold on—why couldn’t you keep your Banana plantation AND accept Knighthood at the same time?',
            nobleReply:
              'Proper stewardship, friend. I didn’t want a single neighbour wondering whether my knightly rulings favoured the banana trade over the public good, so I put the whole Banana plantation in trust and hung up my harvesting machete. Letting those sunny groves go is truly my only regret.',
            dillonReaction:
              'Compare THAT to Count Tromped trying to stamp his name on banana peels and Viscount Nixxit shredding papers in a ravine.'
          },
          {
            label: 'Ask what he loved most about growing bananas',
            dillonLine:
              'What made that Banana plantation so special to you, Esquire Johnny?',
            nobleReply:
              'Honest earth under your fingernails, clear rules of sun and water, and fruit that brought a smile to every child on the lane. Leaving my Banana plantation for Knighthood is my only regret—though when I look back on the folks I got to help along the way, I smile gently and believe it was worth it.',
            dillonReaction:
              'He smiled so gently saying "I believe it was worth it" that I actually felt a lump in my throat.'
          }
        ]
      },
      {
        stageNumber: 4,
        topicHeading: 'Was Knighthood Worth It?',
        nobleLeadIn:
          'Whenever the lake breeze turns chilly, I still picture those warm banana leaves rustling back home. Still, giving up my Banana plantation for Knighthood brought me right here to this boardwalk—and look at all the neighbours who needed a hand.',
        options: [
          {
            label: 'Tell him his kindness definitely made it worth it',
            dillonLine:
              'Johnny, if staying on the Banana plantation meant you wouldn’t be here tonight helping weary strangers find their footing, then Toronno is awfully lucky you chose Knighthood.',
            nobleReply:
              'Well now, that is mighty gracious of you to say, Dillon! Yes—giving up my Banana plantation is my only regret, yet after all is said and done, seeing a young bookseller stand taller in the mist makes me smile and know in my heart it was worth it.',
            dillonReaction:
              'Every other noble in Toronno is chasing statues, and Johnny just wants to know he helped one neighbour stand taller.'
          },
          {
            label: 'Ask if he still builds houses for neighbours in Toronno',
            dillonLine:
              'I noticed a carpenter’s hammer tucked into your belt next to the lantern. Are you still fixing up homes around town?',
            nobleReply:
              'Whenever my hands are free! Just patched a leaky shutter over in Parkdale before strolling down here. Even if I miss my Banana plantation from time to time, swinging a hammer for a family that needs a dry roof reminds me why Knighthood was worth every mile.',
            dillonReaction:
              'Ninety-odd percent of Toronno is arguing over occult metaphysics while Johnny is literally fixing leaky shutters in Parkdale.'
          },
          {
            label: 'Ask how he gets along with the other nobles on the rim',
            dillonLine:
              'Wait—what do you make of the other seven nobles out on the map edges? They are a... colourful bunch.',
            nobleReply:
              'Heh, every soul has their quirks and their blind spots, Dillon. Barron has a fine heart for words, Jack moves fast, Earl Hedge paints with real cheer, and even grumpy old Viscount Nixxit just wants somebody to hear him out without judging too harshly. A little grace goes a long way.',
            dillonReaction:
              'He even found something kind to say about Viscount Nixxit. The man is an absolute saint.'
          }
        ]
      },
      {
        stageNumber: 5,
        topicHeading: 'Practical Encouragement for the Road',
        nobleLeadIn:
          'Now let us turn back to YOU, Dillon. You have got a sharp head for books, good callouses from honest tailoring, and a stubborn streak of decency that this misty town desperately needs. What would help you most right now?',
        options: [
          {
            label: 'Say that a little rent cash always helps',
            dillonLine:
              'Honestly, even twenty Canadian dollars gets me closer to paying Andy Ryan and stocking my shelves.',
            nobleReply:
              'I always keep a tidy $20 CAD note folded inside my vest for hardworking travellers—not a fortune, yet honest help with zero strings attached. And if you ever prefer a book or rations instead, I keep those ready too!',
            dillonReaction:
              'Wait—he is going to let me CHOOSE what I need most?'
          },
          {
            label: 'Say you are always hunting for good books to read',
            dillonLine:
              'Books are my whole reason for braving this mist—if you know of any solid, readable volumes I haven’t collected yet, I would treasure one.',
            nobleReply:
              'Why, I keep a crate of well-loved, practical Toronno books right under this bench—nothing too flashy or impossibly rare, just good honest volumes any thoughtful bookseller ought to own!',
            dillonReaction:
              'A humble crate of unowned books right under the boardwalk bench—Esquire Johnny thinks of everything.'
          },
          {
            label: 'Say that extra poultry rations keep the whole quest moving',
            dillonLine:
              'Between hunger and half the quirky errands around Toronno, ten fresh poultry rations can solve a surprising number of problems.',
            nobleReply:
              'You are right about that—nobody thinks clearly on an empty stomach! I have ten neat, well-wrapped poultry portions packed cool by the rail whenever you want ’em.',
            dillonReaction:
              'Cash, an unowned book, or ten poultry—and he actually means it with zero catch.'
          }
        ]
      },
      {
        stageNumber: 6,
        topicHeading: 'An Open-Ended Friendship',
        nobleLeadIn:
          'Before you pick out what helps you most today, Dillon, I want you to remember one thing: unlike folks who shut their gates after one chat, my lantern stays lit right here on the Western Boardwalk. You are welcome to come back and visit me whenever you need another hand.',
        options: [
          {
            label: 'Thank Johnny warmly for being Toronno’s kindest soul',
            dillonLine:
              'Esquire Johnny, thank you—truly. After everything I have seen at 3:33 AM, knowing I can walk down to this boardwalk and find a genuine friend means more than any Arcana card.',
            nobleReply:
              'The honour is all mine, Dillon. Take your pick from my satchel right now—$20 CAD, a good unowned book, or 10 poultry—and drop back by in a few minutes whenever your path brings you past Lake Aleister again!',
            dillonReaction:
              'I actually feel recharged. Let me pick the gift that helps my journey most right now.'
          },
          {
            label: 'Promise to name a shelf in your bookshop after his Banana plantation',
            dillonLine:
              'When I finally open my bookstore on Spad-Aina, I am putting a small brass plaque on the botany shelf in honour of your Banana plantation.',
            nobleReply:
              'Oh, Dillon—now you are going to make an old Esquire tear up right here in the mist! Giving up my Banana plantation may be my only regret, yet friendships like this prove beyond a shadow of a doubt that Knighthood was worth it. Go right ahead and choose your gift!',
            dillonReaction:
              'Okay, my eyes might be slightly misty too—must be the Lake Aleister breeze.'
          },
          {
            label: 'Ask how often he restocks his boardwalk gifts',
            dillonLine:
              'Wait, I don’t want to impose on your generosity—how often can I really swing back by to say hello?',
            nobleReply:
              'Never an imposition, friend! Give me about three minutes between visits to tidy my crate and straighten my carpentry tools, and you are welcome back anytime for another $20 CAD, an unowned book, or 10 poultry. Now pick what serves you best today!',
            dillonReaction:
              'Three minutes between visits, warm company, and my choice of help every time. Esquire Johnny Carver is the best noble in Toronno.'
          }
        ]
      }
    ],
    rewardKind: 'carver_choice',
    rewardHeadline: 'Choose Esquire Johnny’s Gift: $20 CAD, a Random Unowned Book, or 10 Poultry (Revisitable!)',
    rewardDialogue:
      'Go right ahead and choose whichever helps your journey most today, Dillon—$20 CAD for your rent fund, a good random unowned book from my boardwalk crate, or 10 neat poultry rations. My only regret was giving up my Banana plantation for Knighthood, yet helping good neighbours like you proves it was worth it. Come back and visit anytime!',
    rewardDillonLine:
      'Thank you, Esquire Johnny—genuinely. I will pick what I need most right now, and I will definitely be back along the Western Boardwalk to say hello.',
    postCompleteLine:
      'Always wonderful to see you along the Western Boardwalk, Dillon! Whenever a few minutes have passed, pull up a rail and pick out another $20 CAD, an unowned book, or 10 poultry—my lantern is always lit for a friend.',
    revisitable: true,
    quote: 'My only regret was giving up my Banana plantation for Knighthood—yet after all, I believe it was worth it.',
    quoteAuthor: 'Esquire Johnny Carver (Lake Aleister Western Boardwalk)'
  }
];

const NOBLE_BY_ID: Record<string, NobleSpec> = Object.fromEntries(
  NOBLE_SPECS.map((spec) => [spec.id, spec])
);

export function isNobleId(id: string): id is NobleNpcId {
  return Object.prototype.hasOwnProperty.call(NOBLE_BY_ID, id);
}

export function getNobleById(id: string): NobleSpec | undefined {
  return NOBLE_BY_ID[id];
}

export type NobleWanderer = Omit<ExtraWanderer, 'discipline'> & {
  discipline: 'noble';
};

/**
 * Drop-in wanderer array ready to be spread into `EXTRA_WANDERERS`
 * once `'noble'` is added to `ExtraWanderer['discipline']`.
 */
export const NOBLE_WANDERERS: NobleWanderer[] = NOBLE_SPECS.map((n) => ({
  id: n.id,
  name: n.name,
  title: n.title,
  discipline: 'noble',
  parodyOf: n.parodyOf,
  district: n.district,
  pos: { x: n.pos.x, z: n.pos.z },
  accentHex: n.accentHex,
  relatedArcanaId: n.relatedArcanaId,
  relatedArcanaName: n.relatedArcanaName,
  greeting: n.greeting,
  ramblingTheory: n.stages[0]?.nobleLeadIn ?? n.greeting,
  questNudge: `Speak with ${n.name} at ${n.locationLabel} across ${n.stages.length} conversation stages (${n.rewardHeadline}).`,
  dillonAttempt: n.stages[0]?.options[0]?.dillonLine ?? n.rewardDillonLine,
  interruption: n.stages[0]?.options[0]?.nobleReply ?? n.rewardDialogue,
  dillonSigh: n.rewardDillonLine,
  quote: n.quote,
  quoteAuthor: n.quoteAuthor
}));
