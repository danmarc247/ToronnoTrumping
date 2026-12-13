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

export const ANDY_RYAN_GREETINGS: string[] = [
  'Do not lean on my brick facade unless you are signing a commercial lease, kid! I am Andy Ryan, Landlord Extraordinaire of the Spad-Aina Corridor. If you want the key to that vacant storefront, stop staring wistfully like an altruist and show me $120 in cold, rational self-interest!',
  'Back again, tailor? Look at that posture, apologizing to the sidewalk with every step! Ayn Rand warned us about people who say "excuse me" to empty air. Pay the $120 initial rent on my storefront and maybe I will stop lecturing you about parasites. Actually, no, I will probably keep lecturing you anyway.'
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
      'Politely?! Drop that "please" immediately, kid! Saying "please" implies you expect an unearned favour! In The Virtue of Selfishness, Ayn Rand proved that rational selfishness is the highest moral achievement. I do not want polite tenants; I want ruthlessly self-interested tenants who slam the rent envelope onto my desk without blinking!',
    dillonWeaselAttempt:
      'Right, okay, noted, no "please." Look, I really just wanted to know if utilities are included and then I have to run across Queen Street...',
    andyRelentlessCounter:
      'Oh no you do not, stand still! "Utilities included" is the exact slogan used by the looters in Atlas Shrugged! Every kilowatt of heat in that radiator is the product of an heroic prime mover, not a municipal handout! You want warmth? Earn the wattage through uncompromising individual enterprise!',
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
      'A wizard?! Worse! Mystics of muscle and mystics of spirit, Ayn Rand demolished BOTH in one paragraph! Stand back here! You think those robed loafers paying rent in imaginary archetypes build skyscrapers? NO! Concrete, steel, compound interest, and unapologetic greed build skyscrapers!',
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
      'Did he just propose surge pricing for eye contact? Even AstralUber has more shame than Andy Ryan.'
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
      'Somehow Andy Ryan has managed to praise both Ayn Rand and the laziest cats in Toronto in the same breath.'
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
