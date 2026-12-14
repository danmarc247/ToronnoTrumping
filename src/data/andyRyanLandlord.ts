export interface AndyRyanExchange {
  id: string;
  topicLabel: string;
  andyLecture: string;
  dillonWeaselAttempt: string;
  andyRelentlessCounter: string;
  dillonOverwhelmedAside: string;
}

export const ANDY_RYAN_WANDERER_ID = 'wanderer_andy_ryan';
export const DILLON_STORE_INITIAL_RENT = 120;
export const RECURRING_RENT_AMOUNT = 45;

/**
 * Dynamic initial rent for Dillon's Spad-Aina Bookshop lease:
 * - While totalCardsCollected < 3, Andy Ryan smugly moves the goalpost so it is ALWAYS
 *   slightly more than Dillon currently has in his pocket!
 * - At 3 cards, it starts edging within reach.
 * - At 4+ cards, it settles into a fair, attainable rent close to Dillon's pocket (or $110).
 */
export function computeDynamicInitialRent(cash: number, totalCardsCollected: number): number {
  const safeCash = Number.isFinite(cash) ? Math.max(0, cash) : 0;
  const safeCards = Number.isFinite(totalCardsCollected) ? Math.max(0, Math.floor(totalCardsCollected)) : 0;
  if (safeCards < 3) {
    return Math.max(115, Math.ceil((safeCash + 35) / 5) * 5);
  }
  if (safeCards === 3) {
    return Math.max(105, Math.ceil((safeCash + 10) / 5) * 5);
  }
  if (safeCash >= 110) {
    return 110;
  }
  return Math.max(95, Math.min(135, Math.floor(Math.max(95, safeCash - 5) / 5) * 5));
}

/**
 * 8 hilarious escalating landlord threats delivered whenever another $45 CAD
 * installment falls due after Dillon binds a new Arcana card.
 */
export const ANDY_RYAN_RENT_DUE_THREATS: string[] = [
  'Congratulations on binding another mystical card, tenant—which means your spiritual net worth just appreciated and $45 CAD commercial rent is IMMEDIATELY due! Pay up before I weld your brass bell shut!',
  'I saw that golden Tarot flash from Spad-Aina, Dillon! Do NOT make me march into the Spad-Aina Occult Necromancy Registry, file an emergency copyright-law resurrection writ, and resurrect Anny Rant herself to lecture you on your front stoop until sunrise! Drop $45 CAD right now!',
  'Late on a $45 installment?! Unacceptable second-hander behaviour! Every minute you withhold my prime-mover rent, I remove one loose brick from your radiator hearth and invoice you for fresh cross-ventilation!',
  'Listen closely, bookshop looter: I already bought three black tapers and a notarized Spad-Aina necromancy license! If $45 CAD does not hit my clipboard by the next streetcar chime, I WILL resurrect Anny Rant in a cloud of cigarette smoke and lock her inside your reading corner with a sixty-page megaphone speech!',
  'Oh, you have time to collect seventy-eight metaphysical artifacts, yet zero time to pay $45 in honest commercial rent?! One more delay and I am converting your quiet poetry shelf into a surge-priced coin-operated turnstile!',
  'Do you hear that dry chalk scratching on the Spad-Aina sidewalk, Dillon? That is my Objectivist estate attorney preparing a binding copyright-and-necromancy summons to resurrect Anny Rant in person! She will critique your cardigan, audit your tea kettle, and refuse to leave until you pay your $45!',
  'A is A, and $45 overdue rent is $45 of flagrant collectivist theft! Pay the installment before I hang a giant neon sign over your front glass reading "HOME OF DILLON THE APOLOGETIC SECOND-HANDER"!',
  'Final warning before I open the sealed brass casket of Spad-Aina copyright necromancy and resurrect Anny Rant to sit behind your own register permanently! Hand over $45 CAD in crisp rational self-interest—no "please," no excuses, just cold cash!'
];

export const ANDY_RYAN_GREETINGS: string[] = [
  'Do not lean on my brick facade unless you are signing a commercial lease, kid! I am Andy Ryan, Landlord Extraordinaire of the Spad-Aina Corridor. If you want the key to that vacant storefront, stop staring wistfully like an altruist and show me $120 in cold, rational self-interest!',
  'Back again, tailor? Look at that posture, apologizing to the sidewalk with every step! Anny Rant warned us about people who say "excuse me" to empty air. Pay the $120 initial rent on my storefront and maybe I will stop lecturing you about parasites. Actually, no, I will probably keep lecturing you anyway.'
];

export const ANDY_RYAN_RENT_PAID_GREETING =
  'Well, well, look who finally produced $120 of value and unlocked my brass deadlock! You are officially a commercial tenant, Dillon. Do NOT expect me to smile, hold the door, or fix a draft out of "kindness." Kindness is a second-hander scam! Still, the storefront is yours to walk into whenever you please.';

/**
 * 14 complex, funny multi-turn exchanges where Landlord Extraordinaire Andy Ryan
 * delivers relentless hardcore Objectivist / Ayn Rand lectures praising selfishness
 * and bad manners while an overwhelmed, annoyed Dillon fails to weasel out of them.
 */
export const ANDY_RYAN_EXCHANGES: AndyRyanExchange[] = [
  {
    id: 'andy_01_virtue_of_selfishness',
    topicLabel: 'Ask politely about the lease terms',
    andyLecture:
      'Politely?! Drop that "please" immediately, kid! Saying "please" implies you expect an unearned favour! In The Virtue of Selfishness, Anny Rant proved that rational selfishness is the highest moral achievement. I do not want polite tenants; I want ruthlessly self-interested tenants who slam the rent envelope onto my desk without blinking!',
    dillonWeaselAttempt:
      'Right, okay, noted, no "please." Look, I really just wanted to know if utilities are included and then I have to run across Queen Street...',
    andyRelentlessCounter:
      'Oh no you do not, stand still! "Utilities included" is the exact slogan used by the looters in Atlas Shrugged! Every kilowatt of heat in that radiator is the product of a heroic prime mover, not a municipal handout! You want warmth? Earn the wattage through uncompromising individual enterprise!',
    dillonOverwhelmedAside:
      'I literally only asked whether the radiator works and somehow I am being compared to a fictional socialist railroad lobbyist.'
  },
  {
    id: 'andy_02_bad_manners_heroism',
    topicLabel: 'Apologize for standing near his doorway',
    andyLecture:
      'Stop apologizing! Do you think Howard Roark ever said "sorry" when he blew up a compromised housing project in The Fountainhead?! Manners are just a collective conspiracy by mediocre neighbours to shrink great men down to teacup size! Chew loudly, interrupt people, refuse to hold elevators, and guard your own square footage!',
    dillonWeaselAttempt:
      'That feels a little harsh for a neighbourhood bookshop, Mr. Ryan. Anyway, I think I hear a streetcar I probably ought to catch...',
    andyRelentlessCounter:
      'A public streetcar?! Subsidized steel rails rolling straight toward moral mediocrity! Stay right here and listen: if a customer walks into your shop and asks how your evening is going, you look them dead in the eye and say, "Buy a hardcover or vacate my floorboards!" THAT is integrity!',
    dillonOverwhelmedAside:
      'He is actively coaching me to drive my hypothetical bookshop straight into bankruptcy on opening night.'
  },
  {
    id: 'andy_03_who_is_john_galt',
    topicLabel: 'Mention the damp chill on Spad-Aina',
    andyLecture:
      'Cold? Good! Comfort breeds collectivism! People always ask, "Who is John Galt?" I will tell you who John Galt is: he is the landlord who refuses to salt the front steps out of sheer respect for every pedestrian’s sovereign responsibility for their own boot traction!',
    dillonWeaselAttempt:
      'I am pretty sure that is just a municipal bylaw violation, Andy, and honestly my socks are already soaked so I should probably keep moving...',
    andyRelentlessCounter:
      'Keep moving?! You are trying to flee a rational premise! If you slip on my icy steps and break your elbow, that is between you, gravity, and objective reality, which is A equals A! Do not come crying to the City of Toronno because your wool soles lacked entrepreneurial grip!',
    dillonOverwhelmedAside:
      'He just used Aristotelian identity logic to justify not buying a five-dollar bag of sidewalk salt.'
  },
  {
    id: 'andy_04_bookshop_business_model',
    topicLabel: 'Say you want a quiet, cozy bookshop',
    andyLecture:
      'Cozy?! Did you just utter the word "cozy" on my commercial real estate?! Cozy is what second-handers call a room with low margins! Tear out the armchairs! Replace the tea kettle with a brass bust of a dollar sign and charge three dollars per minute for standing near the poetry shelf!',
    dillonWeaselAttempt:
      'I am not charging people by the minute to look at poetry, Andy. Look, I have a very urgent errand with a wizard down on King Street, so...',
    andyRelentlessCounter:
      'A wizard?! Worse! Mystics of muscle and mystics of spirit, Anny Rant demolished BOTH in one paragraph! Stand back here! You think those robed loafers paying rent in imaginary archetypes build skyscrapers? NO! Concrete, steel, compound interest, and unapologetic greed build skyscrapers!',
    dillonOverwhelmedAside:
      'Every time I take half a step backward, he takes two steps forward and talks twenty percent louder.'
  },
  {
    id: 'andy_05_tipping_and_favours',
    topicLabel: 'Offer him a peppermint to change the subject',
    andyLecture:
      'Keep your unearned peppermint out of my face, tailor! What is the transactional quid pro quo here? Are you attempting to buy my emotional approval with two cents of sucrose? I trade ONLY value for value! If you want me to eat a mint, invoice me fifteen cents and demand a receipt!',
    dillonWeaselAttempt:
      'Fine, forget the mint, I am putting it back in my pocket! Clearly you are busy counting bricks, so I will leave you to it...',
    andyRelentlessCounter:
      'Busy?! I am NEVER too busy to correct a philosophical error on my own sidewalk! Putting the mint back out of sheepish guilt is STILL altruism in reverse! You should have eaten it right in front of me while declaring that my breath is not your moral burden!',
    dillonOverwhelmedAside:
      'I offered a grown man a peppermint and received a five-minute audit on transactional ethics.'
  },
  {
    id: 'andy_06_sweatshop_complaint',
    topicLabel: 'Complain briefly about sewing midnight robes',
    andyLecture:
      'Twelve-hour shifts sewing wizard hems? Quit whining like a looter! Either demand triple the wage, invent a superior automated hem-alloy like Rearden Metal, or go on strike and vanish into a hidden Colorado valley until the wizards freeze to death in unfinished velvet!',
    dillonWeaselAttempt:
      'I do not think I can afford a hidden valley in Colorado on Spad-Aina wages, Andy. Really, I should go check my phone...',
    andyRelentlessCounter:
      'Put that phone away! You are checking Disbar for group validation from some Zen freeloader, are you not?! A real prime mover does not ask a chatroom whether his hems are straight! He signs his own invoice, raises the price forty percent, and hangs up on anyone who sighs!',
    dillonOverwhelmedAside:
      'Wait, how does my landlord even know about Coalbucket?! I definitely need to stop talking out loud near this corner.'
  },
  {
    id: 'andy_07_door_holding_scandal',
    topicLabel: 'Ask why the storefront door sticks',
    andyLecture:
      'It sticks because I refuse to oil hinges for people who have not signed a lease! Even worse, yesterday I saw you hold a bookstore door open for an elderly philosopher! Disgusting! If a man cannot pull twelve pounds of oak by his own sovereign wrist, let him stay outside in the rain!',
    dillonWeaselAttempt:
      'He was carrying four heavy folios, Andy! Anyway, if the door sticks that badly, maybe I will look at a space over on Bloor instead...',
    andyRelentlessCounter:
      'Bloor?! Ha! Overpriced heritage storefronts run by soft-hearted committees who apologize when they raise rent! Here on Spad-Aina I raise rent with a clean conscience, a firm jaw, and zero small talk! Now stop shifting your weight toward the curb, I am only on chapter four of my rebuttal!',
    dillonOverwhelmedAside:
      'He actually numbered the chapters of his sidewalk rant. My ankles are going numb.'
  },
  {
    id: 'andy_08_crowley_vs_rand',
    topicLabel: 'Try distracting him with Aleister Crowley',
    andyLecture:
      'Crowley?! "Do what thou wilt" sounds vaguely promising until you read five pages further and find him chanting at invisible triangles instead of incorporating a steel foundry! Still, I respect a man who infuriated polite Victorian society. Just drop the incense and add an amortization schedule!',
    dillonWeaselAttempt:
      'Sure, yes, incense is terribly inefficient. Great chat, Andy, I think I left a candle burning somewhere on Adelaide...',
    andyRelentlessCounter:
      'Let the candle burn down to a rational stub, you are not escaping yet! Listen closely: mysticism is just an excuse to avoid staring at the balance sheet of existence! Either a dollar is in your pocket or it is not! A equals A, rent equals $120, and sympathy equals zero!',
    dillonOverwhelmedAside:
      'Note to self: NEVER bring up Crowley to an Objectivist landlord unless you want a comparative essay on amortization.'
  },
  {
    id: 'andy_09_monologue_endurance',
    topicLabel: 'Check your watch pointedly and yawn',
    andyLecture:
      'Ah! Finally, a flash of honest rudeness! Yawning in someone’s face while checking a frozen 3:33 AM wristwatch! Now you are getting it, kid! Do not suppress your impatience for the sake of "social harmony"! Tell me straight out that my voice annoys you, and then stay right there while I deliver a sixty-page radio speech explaining why your annoyance proves my point!',
    dillonWeaselAttempt:
      'Wait, if being rude makes you talk LONGER, and being polite makes you lecture me about being polite, how do I actually leave this conversation?!',
    andyRelentlessCounter:
      'You leave when you have grasped the full metaphysical primacy of existence over consciousness, OR when you slap $120 onto my clipboard and march past me without saying goodbye! Preferably both! Now let us examine why public libraries are an insult to the human spirit!',
    dillonOverwhelmedAside:
      'There is literally no dialogue strategy that shortens this man’s monologues.'
  },
  {
    id: 'andy_10_public_libraries',
    topicLabel: 'Defend lending a book to a friend',
    andyLecture:
      'Lending a book for free?! Might as well hand your shoes to a raccoon and call it brotherhood! Every time you let a neighbour read a paperback without charging a usage fee, a heroic publisher somewhere dims his desk lamp! Guard your shelf! Snarl when people browse without buying!',
    dillonWeaselAttempt:
      'Okay, I promise I will snarl at imaginary browsers. Truly, my boots are filling up with red puddle water, I have to go...',
    andyRelentlessCounter:
      'Do not blame the puddle for your own failure to invest in vulcanized capitalist galoshes! Wait right there! Think about what happens when every tailor in Toronno stops apologizing, stops lending books, and starts charging surge pricing for eye contact: civilization rises like a golden tower!',
    dillonOverwhelmedAside:
      'Did he just propose surge pricing for eye contact? Even AstralÜber has more shame than Andy Ryan.'
  },
  {
    id: 'andy_11_poultry_currency',
    topicLabel: 'Ask if he accepts unfeathered poultry for rent',
    andyLecture:
      'Unfeathered poultry?! Do I look like a feudal barter peasant?! Gold standard or Canadian cash, kid! Preferably gold! Sell your bizarre street drumsticks to one of those pretentious apothecaries down the block, convert them into crisp $120 legal tender, and bring me a proper capitalist payment!',
    dillonWeaselAttempt:
      'Fair enough, cash only! I will go earn some cash right now then, see you later, bye...',
    andyRelentlessCounter:
      'Hold on! Before you sprint off like a panicked intern, let me clarify why gold beats poultry on the commodity curve! Gold does not spoil, does not weep lukewarm broth onto a contract, and never expects you to feel sorry for it! Which reminds me of Francisco d’Anconia’s entire speech on money, let me recite paragraph one!',
    dillonOverwhelmedAside:
      'He is actually clearing his throat to recite the entire Money Speech from memory on Spad-Aina Avenue.'
  },
  {
    id: 'andy_12_small_talk_ban',
    topicLabel: 'Try saying "Have a nice evening!" to escape',
    andyLecture:
      '"Have a nice evening"?! What an empty collectivist reflex! Why would you wish me a nice evening? You do not know my quarterly targets! Wish yourself a productive evening, keep your chin up, bump shoulders with anyone walking too slowly, and never once utter "sorry" when you reach for the last loaf of bread!',
    dillonWeaselAttempt:
      'Okay! I hope you have a strictly self-directed evening of zero mutual obligation! Can I walk away now?!',
    andyRelentlessCounter:
      'Whoa, slow down, that was almost eloquent! Wait, do not go yet, I want to critique your cadence! You still sounded slightly apologetic on the word "obligation"! Try it again with a scowl and your hands jammed deep in your coat pockets like a steel magnate!',
    dillonOverwhelmedAside:
      'I tried to say goodbye and accidentally enrolled in a hostile-body-language workshop.'
  },
  {
    id: 'andy_13_free_market_cats',
    topicLabel: 'Point at a passing alley cat as a distraction',
    andyLecture:
      'HA! Finally, a creature in Toronno with proper Objectivist morals! Look at that alley cat: completely selfish, refuses to lift a paw for anyone, ignores every begging human, sleeps fourteen hours a day without a shred of guilt, and expects prime real estate purely by sitting on it! If only my tenants had half that feline arrogance!',
    dillonWeaselAttempt:
      'Yes, cats are terrible altruists, I should go ask that cat for a Tarot clue right now...',
    andyRelentlessCounter:
      'Oh, you are not pivoting to feline mysticism on my watch! Notice why the cat succeeds: zero manners, zero compromises, zero committee meetings! Now imagine YOUR bookshop run with the cold, magnificent indifference of a tabby sitting on a warm radiator! Sign the lease and embrace the sneer!',
    dillonOverwhelmedAside:
      'Somehow Andy Ryan has managed to praise both Anny Rant and the laziest cats in Toronno in the same breath.'
  },
  {
    id: 'andy_14_final_escape_attempt',
    topicLabel: 'Politely insist you really, truly have to leave',
    andyLecture:
      'Insist harder! Stop cushioning your exit with "really, truly"! An individual of integrity does not ask permission to walk down a public thoroughfare! Unless of course you are still standing on the two-foot concrete apron of my lot line, in which case you owe me your undivided attention for at least three more chapters on laissez-faire architecture!',
    dillonWeaselAttempt:
      'I am stepping two feet off your concrete apron right now, Mr. Ryan. Goodbye.',
    andyRelentlessCounter:
      'Hah! Good luck out there, second-hander! Remember: $120 cash unlocks that vacant storefront! No discounts, no payment plans, no sympathetic nods, and when you finally buy your first espresso inside, drink it without offering a sip to a single soul!',
    dillonOverwhelmedAside:
      'My ears are ringing. I need to buy this storefront purely so I can close the door between myself and Andy Ryan.'
  }
];

export interface AndyRyanNegotiationChoice {
  id: string;
  label: string;
  andyRebuttal: string;
  dillonInternalSigh: string;
}

export interface AndyRyanNegotiationRound {
  roundNumber: number;
  id: string;
  title: string;
  featuredBillionaires: string[];
  quotedRentThreatCad: number;
  actualPayableRentCad: number;
  dillonOpeningPitch: string;
  andyEscalationRant: string;
  choices: [AndyRyanNegotiationChoice, AndyRyanNegotiationChoice];
  andyClosingGoad: string;
}

export const ANDY_RYAN_BILLIONAIRE_CASH_TIP =
  'Short on cash, second-hander?! Venture out past the crowded center to Forest Seal, Egg-Linton, Rosicrucian-Dale, Scarab-Borough Bluffs, Lesser-Veil Eastern Esplanade, and High Path West! My six heroic titans of productive selfishness—Will Gatekeeper, Allen Mask, Simp Oldguy, Mario Amadeus, Jack Benzos, and Mike Sugarmountain—are standing beside overflowing sacks of gold bullion! Survive their willpower gauntlets, collect real money, and slap my rent onto my clipboard!';

/**
 * 7 escalating rent-negotiation rounds where Dillon attempts to talk Andy Ryan down
 * from the $120 Spad-Aina storefront rent while Andy worships all six Toronno
 * billionaires by name as "heroic titans of productive selfishness," threatens absurd
 * prime-mover rent hikes, and mocks Dillon's poverty.
 */
export const ANDY_RYAN_NEGOTIATION_ROUNDS: AndyRyanNegotiationRound[] = [
  {
    roundNumber: 1,
    id: 'neg_01_will_gatekeeper',
    title: 'Attempt 1 · The Sweater-Monopoly Precedent',
    featuredBillionaires: ['Will Gatekeeper'],
    quotedRentThreatCad: 145,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Mr. Ryan, the Spad-Aina floorboards are damp and the front lock sticks—could we start the bookshop lease at $80 CAD while I build up inventory?',
    andyEscalationRant:
      'EIGHTY DOLLARS?! Are you trying to loot my brickwork in broad 3:33 AM moonlight?! Do you think Will Gatekeeper begged for an eighty-dollar discount before he licensed every operating system on earth and bought half a private lake?! Will Gatekeeper is a heroic titan of productive selfishness—he would charge you a runtime activation fee just to step over my threshold! For insulting my floorboards, I ought to hike the lease to $145 right now!',
    choices: [
      {
        id: 'neg_01_choice_a',
        label: 'Remind him Will Gatekeeper pretends to run charities too.',
        andyRebuttal:
          'HA! Tax-advantaged foundations wrapped in pastel knitwear while keeping total patent control—THAT is genius-level selfishness disguised so the second-handers applaud! Meanwhile you cannot even rustle up $120 from your sweatshop apron!',
        dillonInternalSigh:
          'Trying to lower my rent somehow resulted in a five-minute tribute to software monopolies.'
      },
      {
        id: 'neg_01_choice_b',
        label: 'Ask if he will at least honour his own $120 chalk sign.',
        andyRebuttal:
          'A contract is A equals A! Only because I wrote $120 in indelible chalk before you started whining will I still take $120 today—before I add a mandatory Bay Street licensing surcharge tomorrow!',
        dillonInternalSigh:
          'Small miracle: his own Objectivist pride won’t let him raise it past $120 as long as I pay fast.'
      }
    ],
    andyClosingGoad:
      'Go find Will Gatekeeper up in Forest Seal Ravensgate if you want to learn how real men fill a burlap sack with cash!'
  },
  {
    roundNumber: 2,
    id: 'neg_02_allen_mask',
    title: 'Attempt 2 · First-Principles Mars Landlordism',
    featuredBillionaires: ['Allen Mask'],
    quotedRentThreatCad: 185,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Okay, what if I pay $95 now and repair the storefront awning myself? That is pure sweat equity, right?',
    andyEscalationRant:
      'Sweat equity?! Listen to this Victorian orphan! Over on Yonge-Aeon and Adel-Aiwass stands Allen Mask—a glorious, hardcore titan of productive selfishness who sleeps on a concrete rocket-factory floor for 110 hours a week and fires half his staff before breakfast! Did Allen Mask ask his landlord for a twenty-five-dollar awning rebate? NO! He renamed the street "X" and built a single-lane neon tunnel! Keep haggling and this storefront jumps to $185 plus a Mars oxygen levy!',
    choices: [
      {
        id: 'neg_02_choice_a',
        label: 'Point out that Allen Mask’s rockets keep blowing up over Lake Aleister.',
        andyRebuttal:
          'That is called Rapid Unscheduled Excellence, kid! Even when his steel explodes, his net worth climbs! Whereas your pockets rattle with three loose buttons and a damp bus transfer!',
        dillonInternalSigh:
          'How do you even argue with someone who calls an exploding rocket "Rapid Unscheduled Excellence"?'
      },
      {
        id: 'neg_02_choice_b',
        label: 'Offer to rename the bookshop "X-Books" if he drops the rent to $100.',
        andyRebuttal:
          'Derivative! Second-hander mimicry! Allen Mask earns the right to slap one letter on everything because he HAS a pile of gold bullion at his boots! Produce $120 cash—my written chalk price stands, NOT a penny lower!',
        dillonInternalSigh:
          'Thank heavens he rejected "X-Books." I would have hated myself forever.'
      }
    ],
    andyClosingGoad:
      'If your pockets are too empty for Spad-Aina, go endure Allen Mask’s hardcore screening out on Scarab-Borough Bluffs East and earn some actual legal tender!'
  },
  {
    roundNumber: 3,
    id: 'neg_03_simp_oldguy',
    title: 'Attempt 3 · Exponential Rent Scaling Laws',
    featuredBillionaires: ['Simp Oldguy'],
    quotedRentThreatCad: 240,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Come on, Andy—nobody else is lining up to rent a narrow Spad-Aina room at 3:33 AM. Wouldn’t a steady $105 tenant beat an empty building?',
    andyEscalationRant:
      'Linear thinking! Pathetic, flat-curve poverty logic! Have you spoken to Simp Oldguy down in the Bay of Binah canyon?! Now THERE is a titan of productive selfishness! Simp Oldguy does not lower prices to attract penniless tailors—he announces an exponential compute curve, whispers that enlightenment is six months away, and raises seven trillion dollars before lunch! By scaling laws, your rent should double every hour to $240!',
    choices: [
      {
        id: 'neg_03_choice_a',
        label: 'Ask how a leaking brick doorway has "exponential scaling laws."',
        andyRebuttal:
          'Everything scales if your ego refuses to blink! Simp Oldguy could turn this damp puddle into a capped-uncapped-public-benefit datacenter by Friday while you are still counting nickels for secondhand paperbacks!',
        dillonInternalSigh:
          'He just threatened to turn my dream bookshop into a liquid-cooled datacenter.'
      },
      {
        id: 'neg_03_choice_b',
        label: 'Tell him in vocal fry that a $100 lease would be "super-exciting."',
        andyRebuttal:
          'Do NOT try billionaire hypnosis on a seasoned Objectivist landlord! Only Simp Oldguy gets to turn vague vibes into $7 trillion! For you, the chalked lease remains a firm, non-negotiable $120!',
        dillonInternalSigh:
          'Even my worst Simp Oldguy impression couldn’t shave twenty dollars off the lease.'
      }
    ],
    andyClosingGoad:
      'March north to Egg-Linton Astral Observatory, flatter Simp Oldguy’s scaling curve, and bring me cash before I lease this shop to a GPU rack!'
  },
  {
    roundNumber: 4,
    id: 'neg_04_mario_amadeus',
    title: 'Attempt 4 · Existential Dread & Series-Z Rent Defense',
    featuredBillionaires: ['Mario Amadeus'],
    quotedRentThreatCad: 390,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Wait, what if I promise to stock Anny Rant in the front window? Surely that is worth a modest $15 neighbourhood courtesy discount!',
    andyEscalationRant:
      'A COURTESY DISCOUNT?! Disgusting! Look at Mario Amadeus over on Astral Front—a solemn, furrowed-brow titan of productive selfishness! Mario Amadeus tells the world there is a 99% chance civilization ends next Tuesday, and does he lower his valuation out of courtesy?! NO! He raises another $30 billion by Friday with tears of responsible gravitas in his eyes! If civilization might collapse Tuesday, I should charge you $390 right now for urgent existential rent security!',
    choices: [
      {
        id: 'neg_04_choice_a',
        label: 'Point out that if Tuesday is the end of the world, $120 won’t matter.',
        andyRebuttal:
          'Even MORE reason to pay me $120 upfront in crisp Canadian bills before the Tuesday inflection point! Mario Amadeus never delays a Friday wire transfer over minor apocalypse anxieties!',
        dillonInternalSigh:
          'An Objectivist landlord using imminent AI apocalypse to justify upfront commercial rent.'
      },
      {
        id: 'neg_04_choice_b',
        label: 'Offer to write a 19,000-word essay on why $90 is safer for Spad-Aina.',
        andyRebuttal:
          'Hah! Unless your essay closes a $30 billion compute round by the final footnote, save your ink! Only $120 unlocks my brass deadlock—and stop looking so tragically broke on my concrete apron!',
        dillonInternalSigh:
          'Even a nineteen-thousand-word safety essay cannot move Andy Ryan off $120.'
      }
    ],
    andyClosingGoad:
      'Go listen to Mario Amadeus’s civilizational-risk sermon up on Rosicrucian-Dale Ridge if you want to see how real earners monetize panic!'
  },
  {
    roundNumber: 5,
    id: 'neg_05_jack_benzos',
    title: 'Attempt 5 · Day-One Orbital Fulfillment Contempt',
    featuredBillionaires: ['Jack Benzos'],
    quotedRentThreatCad: 650,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Andy, be reasonable—I am trying to open an independent bookstore on Spad-Aina! Independent booksellers barely scrape by as it is!',
    andyEscalationRant:
      'BWAHAHAHA—excuse me, I am channeling Jack Benzos down on Queen’s Key Quay! THAT is a prime mover! Jack Benzos started selling books off a door, crushed ten thousand cozy little bookshops with relentless Day-One willpower, timed every bathroom break to the microsecond, and shot himself into space in a cowboy hat! Why should I give a broke tailor a sympathy rate when Jack Benzos would turn this storefront into a $650-a-night drone locker?!',
    choices: [
      {
        id: 'neg_05_choice_a',
        label: 'Snap that Toronno deserves real bookshops, not cardboard drone lockers.',
        andyRebuttal:
          'OH! Listen to the fiery indignation! Finally a spark of spine! Now back up that indignation with $120 in cold cash instead of weeping like a Day-Two second-hander!',
        dillonInternalSigh:
          'Oddly enough, yelling back at him made him smile. Still didn’t lower the rent, though.'
      },
      {
        id: 'neg_05_choice_b',
        label: 'Promise to hand him a six-page silent narrative memo on why $110 is optimal.',
        andyRebuttal:
          'Save the memo, kid! Jack Benzos only reads six-page memos that DOUBLE throughput—never memos begging for ten dollars off! $120 cash, Day-One velocity, zero excuses!',
        dillonInternalSigh:
          'I cannot believe I just got rejected on "Leadership Principle #9: Frugality" by my own landlord.'
      }
    ],
    andyClosingGoad:
      'Head east to Lesser-Veil & Eastern Esplanade—Jack Benzos is tossing real cash to anyone ruthless enough to pass his Prime endurance audit!'
  },
  {
    roundNumber: 6,
    id: 'neg_06_mike_sugarmountain',
    title: 'Attempt 6 · Legless Metaverse Real Estate',
    featuredBillionaires: ['Mike Sugarmountain'],
    quotedRentThreatCad: 950,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Look, this is literally my sixth attempt to negotiate in good faith. Meet me halfway—$110 cash and I will never ask you to salt the steps!',
    andyEscalationRant:
      'NEVER meet anyone halfway! Compromise between a prime mover and a broke tailor is surrender! Look down at the Toronno Isles Ferry Esplanade—Mike Sugarmountain stands there unblinking, smoking brisket, choking out sparring partners at 5 AM, and harvesting every human friendship on earth to build a legless virtual plaza! Mike Sugarmountain is a peerless titan of productive selfishness—he would charge you $950 a month to rent a virtual bookshelf with NO floor and NO legs!',
    choices: [
      {
        id: 'neg_06_choice_a',
        label: 'Point out that nobody actually wants a legless virtual bookstore.',
        andyRebuttal:
          'Doesn’t matter what the crowd wants—he STILL has a mountain of rubies, gold bullion, and barbecue sauce beside his shoes, while you are haggling over ten dollars in damp wool!',
        dillonInternalSigh:
          'I just got poverty-shamed via a man who keeps barbecue sauce next to his gold bars.'
      },
      {
        id: 'neg_06_choice_b',
        label: 'Ask if Andy will accept authentic human connection instead of the last $10.',
        andyRebuttal:
          'GACK! Wash your mouth out with cold rainwater! "Authentic human connection"?! Even Mike Sugarmountain only mentions that phrase to sell ad impressions! $120 legal tender—not a cent less!',
        dillonInternalSigh:
          'Honestly, I walked right into that one.'
      }
    ],
    andyClosingGoad:
      'Go visit Mike Sugarmountain out by High Path West & Umbra-Humber—praise his smoked brisket and legless avatars and you will have my rent in sixty seconds!'
  },
  {
    roundNumber: 7,
    id: 'neg_07_pantheon_of_titans',
    title: 'Final Attempt · The Hexagram of Productive Selfishness',
    featuredBillionaires: [
      'Will Gatekeeper',
      'Allen Mask',
      'Simp Oldguy',
      'Mario Amadeus',
      'Jack Benzos',
      'Mike Sugarmountain'
    ],
    quotedRentThreatCad: 1200,
    actualPayableRentCad: DILLON_STORE_INITIAL_RENT,
    dillonOpeningPitch:
      'Fine, Andy—you win! Is there ANY universe where a tired Spad-Aina tailor talks you down even a single dollar?',
    andyEscalationRant:
      'NOT IN THIS AEON OR THE NEXT! Look across downtown Toronno: Will Gatekeeper licensing the sky, Allen Mask sleeping on rocket steel, Simp Oldguy scaling trillion-dollar clusters, Mario Amadeus fundraising off next Tuesday’s doom, Jack Benzos conquering Harbourfront in a Stetson, and Mike Sugarmountain monetizing eye contact! Six magnificent titans of productive selfishness—my personal Pantheon of Atlas! By rights this prime Spad-Aina storefront is worth $1,200! Only out of my iron fidelity to the $120 figure I chalked onto this brick will I let you buy the key for $120—SO STOP BEGGING AND EARN IT!',
    choices: [
      {
        id: 'neg_07_choice_a',
        label: 'Swear you will fleece those six billionaires purely to buy this shop out of spite.',
        andyRebuttal:
          'HA!! NOW YOU SOUND LIKE A REAL INDIVIDUALIST!! Go flatter their colossal egos, drain their burlap gold sacks, slam $120 onto my clipboard without saying "please," and slam the bookshop door in my face! I will practically weep with pride!',
        dillonInternalSigh:
          'Somehow promising to fleece six billionaires out of pure spite just earned me Andy Ryan’s deepest respect.'
      },
      {
        id: 'neg_07_choice_b',
        label: 'Admit defeat and ask where to find all six titans so you can finish this.',
        andyRebuttal:
          'Bay of Binah, Adel-Aiwass, Yonge-Aeon, Astral Front, Queen’s Key Quay, and the Ferry Esplanade! You cannot miss the overflowing burlap money sacks and sparkling jewels beside their boots! Bring me $120 cash, tailor—A is A!',
        dillonInternalSigh:
          'Fine. Time to put on my best fake hustle-bro smile, survive the Financial District, and finally get the key to my bookshop.'
      }
    ],
    andyClosingGoad:
      'Remember: $120 CAD exact! No charity, no tears, no installment plans—go beat my six heroic titans at their own willpower games and come back with cash!'
  }
];

export function getAndyRyanNegotiationRound(attemptIndex: number): AndyRyanNegotiationRound {
  const safe = Math.max(0, Math.floor(attemptIndex));
  return ANDY_RYAN_NEGOTIATION_ROUNDS[safe % ANDY_RYAN_NEGOTIATION_ROUNDS.length];
}
