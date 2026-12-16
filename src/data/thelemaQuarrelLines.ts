export type ThelemaWizardName =
  | 'Darron'
  | 'Dirron'
  | 'Duroon'
  | 'Dollon'
  | 'Dellon'
  | 'Dorron'
  | 'Derron'
  | 'Dyrron';

export interface ThelemaQuarrelLine {
  speaker: ThelemaWizardName;
  text: string;
  topic: 'crowley' | 'gematria' | 'beer' | 'ritual' | 'abyss' | 'lake' | 'names';
}

export interface ThelemaMeetupBuildingSpot {
  id: string;
  name: string;
  streetLabel: string;
  x: number;
  z: number;
  doorSide: 'north' | 'south' | 'east' | 'west';
}

export const THELEMA_WIZARD_NAMES: readonly ThelemaWizardName[] = [
  'Darron',
  'Dirron',
  'Duroon',
  'Dollon',
  'Dellon',
  'Dorron',
  'Derron',
  'Dyrron'
] as const;

// The shell extends 4.1 m from the centre. Leave the full landing clear
// for its steps, animated ring and two torches whichever way it faces.
export function gatheringDoor({x,z,doorSide}: Pick<ThelemaMeetupBuildingSpot,'x'|'z'|'doorSide'>) {
  const offset = 6.3;
  return {x:x+(doorSide==='east'?offset:doorSide==='west'?-offset:0),
          z:z+(doorSide==='south'?offset:doorSide==='north'?-offset:0)};
}

export const THELEMA_MEETUP_BUILDINGS: ThelemaMeetupBuildingSpot[] = [
  {
    id: 'thelema_queen_yonge',
    name: 'Upstairs Lodge above Queen & Yonge',
    streetLabel: 'Queen St & Yonge St',
    x: 30,
    z: 12,
    doorSide: 'south'
  },
  {
    id: 'thelema_bloor_bay',
    name: 'Bloor Torchlit Basement Temple',
    streetLabel: 'Bloor St & Bay St',
    x: 26,
    z: -48,
    doorSide: 'north'
  },
  {
    id: 'thelema_king_west',
    name: 'King West Upstairs Hall of 93',
    streetLabel: 'King St W & Ossington Ave',
    x: -110,
    z: 63,
    doorSide: 'north'
  },
  {
    id: 'thelema_college_west',
    name: 'College Street Crypt of Empty Cans',
    streetLabel: 'College St W & Dufferin St',
    x: -110,
    z: -48,
    doorSide: 'south'
  },
  {
    id: 'thelema_dundas_jarvis',
    name: 'Jarvis & Gerrard Cellar Lodge',
    streetLabel: 'Dundas St E & Jarvis St',
    x: 88,
    z: 10,
    doorSide: 'north'
  },
  {
    id: 'thelema_front_east',
    name: 'Front East Boiler Room Sanctuary',
    streetLabel: 'Front St E & Parliament St',
    x: 124,
    z: 63,
    doorSide: 'south'
  }
];

export const THELEMA_QUARREL_LINES: ThelemaQuarrelLine[] = [
  {
    speaker: 'Darron',
    text: 'No, listen! Crowley wrote "Do what thou wilt, unless somebody parked in your spot," right in Chapter One!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Shut up, Darron! Liber AL says "Every man and every woman is a star," not "every wizard gets my last tallboy"!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Hold on, hold on! Aiwass dictated Book Three while standing on a roof, which is basically what I did on Spadina!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'You are quoting Liber Oz backwards again! Look at the page, it says "Love is the law, love under will," not "lunch"!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, wait, Crowley definitely climbed K2 wearing wool robes and carrying a brass wand, look it up later!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Speaking of Boleskine House, my landlord still has not fixed the bathroom fan and it sounds like Ra Hoor Khuit!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'No! The Book of the Law says "The word of Sin is Restriction," which means stop locking the beer fridge, Dollon!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Listen to me! Crowley invented the word "Thelema" in Cairo after drinking three warm lagers with Rose Kelly!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Wrong! Rose Kelly pointed at the Stele of Revealing in a museum and shouted "93!" at the security guard!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Stop saying "Liber Al" like he is some guy named Al who owns a muffler shop on Gerrard Street!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, I read Magick Without Tears twice and I still cried when my streetcar short turned at Bathurst!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Get off my sleeve! Liber AL I:57 says "Tzaddi is not the Star," and you keep hanging the Star upside down!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Hold everything! In The Book of Thoth, Crowley proves the Fool is zero because zero beers left means buy more!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Crowley loved chess, right? Because yesterday a pigeon beat me at chess in Queen Park and stole my pretzel!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'No, you are thinking of the Scarlet Woman! Babalon rides the Beast, she does not owe you twelve dollars for wings!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Read Chapter Two! Hadit says "I am the flame that burns in every heart of man," and my heartburn agrees!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'I am telling you, "Success is thy proof" means if the pizza arrives hot, my invocation worked!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Crowley never said "Do what thou wilt and leave your wet boots on the altar cloth," Duroon!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Yeah well Nuit says "Come forth, o children, under the stars," and this ceiling has glow stars stuck to it!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Quit interrupting! The Comment to Liber AL literally forbids discussing the Book, yet here you seven idiots are!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, if discussing Liber AL is forbidden, then yelling over each other about it cancels out the curse, right?',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Uncle Al would have loved Toronno! Where else can you buy incense, a used toaster, and cold soup at 3 AM?',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Hold on, stop talking! Liber 777 clearly puts cheap pilsner under Chesed, or maybe Hod, I ripped that page out!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'No, wait! Crowley said "Magick is causing change in conformity with Will," so me moving your chair is high magick!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'You never even finished Confessions! You stopped on page forty when he started bragging about mountain boots!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Wait, "There is no law beyond Do what thou wilt" does NOT cover taking my good black Bic lighter!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Listen! When Crowley lived in Cefalu, nobody complained about wax dripping on the linoleum like Dollon does!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'That is because Cefalu did not have a security deposit we are about to lose to a guy named Gord!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, what did Crowley mean by "Compassion is the vice of kings"? Does that mean I keep the last garlic knot?',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Oh! My cousin met a guy on Yonge Street who claimed he was Crowley reincarnated, then asked for bus fare!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Shut up for one second! "Invoke often" is from Liber AL, not a slogan for ordering extra pickled jalapenos!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Actually, Crowley wrote Liber Samekh to talk to his Holy Guardian Angel, and mine keeps telling me to stretch!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'No! The Aeon of Horus started in 1904, which explains why the 501 streetcar has been late ever since!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Wait, listen! Did Crowley write "Every number is infinite" just so Dellon could get out of splitting the tab?',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'No, man, read The Vision and the Voice! When you shout into the desert, it shouts back, just like my stairwell!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'You have not read The Vision and the Voice! You skimmed a PDF on your phone while waiting for shawarma!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, what if Aiwass was actually trying to spell "Yonge Street" and Crowley misheard it in the Cairo heat?',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Honestly, if Crowley saw our torchlight in here, he would hand us a broom and ask why the floor is sticky!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Quit quoting the Diary of a Drug Fiend at me! I only drank three espressos before the lodge meeting!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Wait, hold on! Liber AL III:1 says "Abrahadabra, the reward of Ra Hoor Khut," and I still have not been paid!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Do the math! 93 plus 93 is 186, plus a six pack is 192, which is basically 418 if you carry the torch!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'That is NOT how Hebrew gematria works! You cannot just multiply 93 by two and call it the Great Work!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Wait! If 0 equals 2, then zero dollars in my wallet means I have two dollars, so who is buying nachos?',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Babalon is 156, NOT 165! You flipped the digits on the chalkboard again, Dellon, you illiterate mystic!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Hear me out! "Toronno" in my custom English Qabalah adds up to 418 if you count the silent T twice!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'Wait, 666 is the number of the Sun, right? Because my hydro bill last month was 66.60 and I panicked!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'No, stop! Thelema equals 93 and Agape equals 93, so 93 divided by 93 is ONE beer, which somebody drank!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'Listen! Abrahadabra is 418, and there are eleven letters, and 4 plus 1 plus 8 is 13, which means Achad, boom!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'Wait, 0 = 2 explains everything! Zero clean mugs in the sink equals two mugs if you rinse them with Will!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'Shut up, Dellon! You cannot add your phone area code 416 to two beer cans and announce you attained 418!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'No, wait, 416 plus 2 IS 418! Toronno is literally two tallboys away from Abrahadabra at all times!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Choronzon is 333! That is why three wizards talking at once equals pure Abyssal noise, stop proving it!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Check my receipt! Three cans, one bag of chips, tax included: 15.60! Babalon 156 blessed my corner store run!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'Wait, why is Nuit 56 and Hadit 9? If you add them you get 65, which is Adonai, or the bus I missed on Parliament!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'Hold on! If 156 is the City of the Pyramids and 666 is the Beast, then 666 minus 156 is... wait, 510! Spadina!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'WHOA! 666 minus 156 really IS 510! The Spadina streetcar is mathematically the Beast minus Babalon!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'No, no, check my napkin! If you spell "Lager" in Greek using wrong letters, it comes out straight to 93!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'You used a Roman L and an upside down omega, Darron! Even Aleister would throw your napkin in the brazier!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, 220 is the verses in Liber AL, and I did 220 pushups last month! Okay fine, over twenty days, same thing!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Stop yelling random numbers! 777 is the Lightning Flash, not the buzzer code for the downstairs laundry room!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Wait! In 0 = 2, plus one and minus one cancel to zero, so me taking your beer and owing you one equals nothing!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'That is terrible algebra, Dellon! You owe me four bucks, which in Qabalah is Daleth, the Door, so pay up!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'Listen! 93/93 does NOT equal one, it is a greeting! Stop simplifying my salutation into a fraction!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'No, wait! If 93 over 93 simplifies to 1, that is Kether! Every time we say hi, we are yelling Kether!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'Hold on! Multiply 93 by zero and you get zero, which equals two! I just broke math using pure Thelema!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'Nobody broke math, Darron! You forgot to carry the four when counting how many empties are under that bench!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, 156 divided by 12 is 13! Thirteen cans in a twelve pack if the cashier blinks, pure Babalon surplus!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Forty-two is the Assessors of Ma at, NOT the temperature of the beer cooler, stop turning the dial down!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Wait! Count the torches in this room, multiply by eight wizards, add the rent... oh no, it equals 666!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'My landlord definitely charges 666 for parking, and he does not even have a solar sigil on the gate!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'Stop rounding every number to 93! Ninety-seven is NOT "basically 93 with tip," Dellon!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'Listen to me! 418 is Cheth, the fence, which is why the patio fence on King West feels so initiatory!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'No! 418 is Bolit, or wait, Boleskine, or wait, Ra Hoor Khuit... whatever, it is definitely the big number!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'Wait, if 0 = 2, why do I have zero patience for eight wizards talking at once instead of two patiences?',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Because 11 is the number of Magick, and there are eight of us plus three raccoons in the alley outside!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Raccoons do NOT count toward the Grade of 5=6, Duroon! Put the chalk down before you ruin the pentagram!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, 31 is AL and LA, which is also how many empty cans are stacked behind Dorron right now!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'Hey! Half of those thirty-one cans are sparkling water! Wait, no, three of them are sparkling water!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'If you add 93, 156, and 418, you get 667, which means somebody drank the missing 1 from the Beast!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'Wait, zero equals two, so two minus two equals... four! Stop shaking your head, Dollon, check the Tree!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'Hey! Who drank my cold tallboy from behind the left torch?! I put a tiny sigil on the pull tab!',
    topic: 'beer'
  },
  {
    speaker: 'Dirron',
    text: 'Do not look at me! Somebody swapped my full lager for an empty can filled with incense ash!',
    topic: 'beer'
  },
  {
    speaker: 'Duroon',
    text: 'Relax! Leaving forty empty cans on the floor builds an acoustic barrier against profane neighbours!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'I just kicked a tower of crushed cans straight into the sacred circle! Whose pyramid was that?!',
    topic: 'beer'
  },
  {
    speaker: 'Dellon',
    text: 'That was my City of the Pyramids, Dollon! It took me six lagers and a cider to balance the top can!',
    topic: 'beer'
  },
  {
    speaker: 'Dorron',
    text: 'Wait, if we return every can in this room to the Beer Store, we can afford real beeswax candles next week!',
    topic: 'beer'
  },
  {
    speaker: 'Derron',
    text: 'Hands off the blue pack! I carried that twelve pack four blocks through the red puddles in wet loafers!',
    topic: 'beer'
  },
  {
    speaker: 'Dyrron',
    text: 'Stop hoarding the cold ones under your cloak, Derron! I can hear aluminum clinking every time you bow!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'Wait, why is there a warm stout sitting inside the ceremonial chalice?! That thing was not washed since April!',
    topic: 'beer'
  },
  {
    speaker: 'Dirron',
    text: 'Who popped a can right during the silent part of the invocation?! It echoed like a shotgun in here!',
    topic: 'beer'
  },
  {
    speaker: 'Duroon',
    text: 'That hiss was pure Ruach entering Malkuth, Dirron! Also my thumb slipped on the tab, my bad!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'Nobody put a wet can on my copy of Liber ABA! There is already a foam ring right over the Stele!',
    topic: 'beer'
  },
  {
    speaker: 'Dellon',
    text: 'Chill out, Dollon! A circular stain on a grimoire is basically an extra protective mandala for free!',
    topic: 'beer'
  },
  {
    speaker: 'Dorron',
    text: 'Wait, did anybody bring a bottle opener, or are we opening green bottles on the stone altar edge again?',
    topic: 'beer'
  },
  {
    speaker: 'Derron',
    text: 'Not on the altar edge! Last Tuesday Duroon chipped a chunk off Kether trying to pop a craft IPA!',
    topic: 'beer'
  },
  {
    speaker: 'Dyrron',
    text: 'Hey, I counted seventeen empties by the door five minutes ago and now there are twenty-two! Who is speeding?!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'Every time I set my can down to wave my arms, one of you robed thieves makes it vanish into Binah!',
    topic: 'beer'
  },
  {
    speaker: 'Dirron',
    text: 'Maybe stop putting your identical green can right beside seven other identical green cans, Darron!',
    topic: 'beer'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, this can is lukewarm! Whoever parked the cooler right underneath the wall torch needs a demotion!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'My heel just stuck to the floor! Did somebody spill honey lager across the entire western quadrant?!',
    topic: 'beer'
  },
  {
    speaker: 'Dellon',
    text: 'That was a libation to Nuit! Okay fine, I tripped over Derron and launched half a pint across the rug!',
    topic: 'beer'
  },
  {
    speaker: 'Dorron',
    text: 'Speaking of beer, did anyone see the price of six packs on Queen Street lately? Pure Qlippothic inflation!',
    topic: 'beer'
  },
  {
    speaker: 'Derron',
    text: 'Stop shaking your empty can at me to make a point! Either go grab a refill or recycle it in the bin!',
    topic: 'beer'
  },
  {
    speaker: 'Dyrron',
    text: 'There IS no recycling bin, Derron! We have been tossing empties behind the velvet curtain since October!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'Wait, is that why the curtain jingles like wind chimes whenever somebody opens the upstairs window?!',
    topic: 'beer'
  },
  {
    speaker: 'Dirron',
    text: 'Whoever drank the nonalcoholic pilsner and complained it had weak astral energy... yeah, that was Duroon!',
    topic: 'beer'
  },
  {
    speaker: 'Duroon',
    text: 'Hey! The label looked mystic in the torchlight! How was I supposed to read "0.5%" through frankincense smoke?!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'Stop crushing beer cans on your forehead during the Star Ruby! You are scaring the downstairs dentist!',
    topic: 'beer'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, if we melt down all these aluminum cans, could we cast a proper magical dagger? Think about it!',
    topic: 'beer'
  },
  {
    speaker: 'Dorron',
    text: 'You would burn down the whole block, Dellon! Just buy a ten dollar letter opener on Spadina like I did!',
    topic: 'beer'
  },
  {
    speaker: 'Derron',
    text: 'Whoa, whoa, hold on! Who took one sip out of four different cans and abandoned all four on the lectern?!',
    topic: 'beer'
  },
  {
    speaker: 'Dyrron',
    text: 'I was performing a fourfold elemental tasting! Air, Fire, Water, and Warm Pale Ale, show some respect!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'If one more empty can rolls under my sandals while I am gesturing dramatically, I am revoking everybody!',
    topic: 'beer'
  },
  {
    speaker: 'Dirron',
    text: 'You cannot revoke anybody, Darron, you did not even chip in for the ice bag tonight!',
    topic: 'beer'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, where DID the ice bag go? Oh no, it melted straight into the box of spare parchment!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'My hand copied Enochian tablets are floating in cooler water! You absolute horde of drunken neophytes!',
    topic: 'beer'
  },
  {
    speaker: 'Dellon',
    text: 'Relax, Dollon! Wet ink looks way more ancient, like we fished it straight out of the Don River!',
    topic: 'beer'
  },
  {
    speaker: 'Dorron',
    text: 'Wait, does anybody have a slice of cold pizza left in the box, or did Derron banish it into his stomach?',
    topic: 'beer'
  },
  {
    speaker: 'Derron',
    text: 'I ate ONE slice! The other three vanished while you were all arguing about whether pilsner is solar or lunar!',
    topic: 'beer'
  },
  {
    speaker: 'Dyrron',
    text: 'Whose warm ginger ale is sitting beside the censer?! Stop sneaking soda contraband onto my side of the room!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'Get off my robe hem! That is the third time you nearly yanked my hood off while pacing around the brazier!',
    topic: 'ritual'
  },
  {
    speaker: 'Dirron',
    text: 'Then stop wearing a robe four sizes too long, Darron! You are sweeping half the floor cans along behind you!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Listen! I did the full Star Ruby in my cousin basement at 2 AM and the furnace pilot light roared straight up!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'You did NOT do the Star Ruby right! You shouted "APO PANTOS" at the water heater and woke up his terrier!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, wait! For Liber Resh at midnight, which way is North in this room? I have been saluting the coat rack!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'North is toward Bloor, obviously! Unless we are in the King West room, wait... which lodge are we in tonight?!',
    topic: 'ritual'
  },
  {
    speaker: 'Derron',
    text: 'Hold on! Why does my robe smell like burning polyester?! Did somebody back their cape into the wall torch again?!',
    topic: 'ritual'
  },
  {
    speaker: 'Dyrron',
    text: 'Pat it out, pat it out! No, wait, that is just my sleeve! Why are these wizard sleeves two feet wide anyway?!',
    topic: 'ritual'
  },
  {
    speaker: 'Darron',
    text: 'You are waving your wand like you are swatting horseflies! Draw the pentagram clean or Choronzon gets in!',
    topic: 'ritual'
  },
  {
    speaker: 'Dirron',
    text: 'That is a drumstick from a pawnshop, Darron, not a lotus wand! You painted stripes on it with nail polish!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Bro, I performed the Mass of the Phoenix in an underground parking garage on Bay and the automatic lights flickered!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'Those are motion sensors, Duroon! You jumped around in a black cloak waving a lighter until security came!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, who brought the Cakes of Light? Because these taste suspiciously like stale oat cookies from Bulk Barn!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'Do NOT ask what I substituted for the secret ingredient! Hint: it is maple syrup and cinnamon, relax!',
    topic: 'ritual'
  },
  {
    speaker: 'Derron',
    text: 'Hey! Who stepped right on my foot during the Sign of the Enterer?! You nearly crushed my toes into Malkuth!',
    topic: 'ritual'
  },
  {
    speaker: 'Dyrron',
    text: 'You lunged straight into my lunge! Eight robed guys doing the Sign of the Enterer in a small room is a pileup!',
    topic: 'ritual'
  },
  {
    speaker: 'Darron',
    text: 'Listen to me! You MUST vibrate "THERION" from the diaphragm, not squeak it like a wet sneaker on marble!',
    topic: 'ritual'
  },
  {
    speaker: 'Dirron',
    text: 'Last time you vibrated from the diaphragm, Darron, a framed picture fell off the wall and hit Dorron!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'I did the Star Sapphire in my hallway between laundry loads and my dryer lint turned into a perfect hexagram!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'Stop calling household lint a magical result! Write an actual Magickal Diary entry with times and weather!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'I DO keep a Magickal Diary! Half of it says "Forgot noon Resh, ate a bagel, tried again at 12:40, felt dizzy"!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'Wait, is anybody else sweating buckets in these heavy wool robes? Why did we light six torches in July?!',
    topic: 'ritual'
  },
  {
    speaker: 'Derron',
    text: 'Because fluorescent tubes ruin the astral light, Dorron! Now stop fanning yourself with my Enochian call sheet!',
    topic: 'ritual'
  },
  {
    speaker: 'Dyrron',
    text: 'Wait, who tied my hood strings in a double knot from behind?! I cannot see the altar, I am staring at velvet!',
    topic: 'ritual'
  },
  {
    speaker: 'Darron',
    text: 'Stop flailing! You just knocked over the frankincense charcoal! Pick it up with the tongs, not your bare hand!',
    topic: 'ritual'
  },
  {
    speaker: 'Dirron',
    text: 'Ow! Too late! Okay, pain is an illusion of the lower triad... ow, no, that blister is very real in Assiah!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Try doing Liber Samekh in a damp basement on College while the landlord hammers pipes overhead! That builds focus!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'You skipped half the barbarous names and started making up Greek sounding pasta shapes, Duroon! I heard you!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, "Rigatoni" is NOT a barbarous name of evocation?! No wonder my astral temple smelled like basil!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'Hold on, somebody open the window a crack! My eyes are watering from three sticks of dragon blood incense!',
    topic: 'ritual'
  },
  {
    speaker: 'Derron',
    text: 'If you open the window, the draft blows out the torches and a raccoon climbs straight onto the altar!',
    topic: 'ritual'
  },
  {
    speaker: 'Dyrron',
    text: 'Remember last winter when a raccoon actually walked into our circle and Dollon tried to banish it in Greek?!',
    topic: 'ritual'
  },
  {
    speaker: 'Darron',
    text: 'And the raccoon hissed back and took a whole sleeve of soda crackers! Pure elemental earth spirit!',
    topic: 'ritual'
  },
  {
    speaker: 'Dirron',
    text: 'Stop stepping on my hem! Wait, that is not my hem, whose gray bathrobe is sticking out under your cloak, Dellon?!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Hey, layering a fleece bathrobe under your ceremonial robe is smart! These old Toronno rooms are drafty!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'Nobody respects ceremonial dress anymore! Next week somebody is going to wear cargo shorts to the Gnostic Mass!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, cargo shorts hold six talismans, a pocket tarot, and two spare cans! That is peak practical magick!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'Hold on, did we banish BEFORE we started arguing, or are we still inside an open circle from last Thursday?',
    topic: 'ritual'
  },
  {
    speaker: 'Derron',
    text: 'Oh no... I think we forgot to close the circle last Thursday! That explains why my keys vanished all week!',
    topic: 'ritual'
  },
  {
    speaker: 'Dyrron',
    text: 'Quit poking my shoulder with your wand, Darron! I am trying to banish the eastern wall before my beer warms up!',
    topic: 'ritual'
  },
  {
    speaker: 'Darron',
    text: 'Listen! Choronzon is NOT the Abyss itself, he is the squatter living in the Abyss shouting nonsense like Dirron!',
    topic: 'abyss'
  },
  {
    speaker: 'Dirron',
    text: 'Me?! You are the one dispersing into ten contradictions per minute, Darron! Pure 333 ego chatter!',
    topic: 'abyss'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, I crossed the Abyss last summer! Left my whole ego in the City of the Pyramids and took the night bus home!',
    topic: 'abyss'
  },
  {
    speaker: 'Dollon',
    text: 'You did NOT cross the Abyss, Duroon! If you were a Magister Templi, you would stop bragging about your bench press!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Hold on! What if Da ath is just a giant Toronno pothole that swallows your bicycle tire into pure dispersion?',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'Honestly, waiting in line at Service Ontario feels way more like the Tenth Aethyr ZAX than anything in a book!',
    topic: 'abyss'
  },
  {
    speaker: 'Derron',
    text: 'No, wait! Choronzon yells "Zazas, Zazas, Nasatanada Zazas!" when you open the gate, which sounds like our landlord!',
    topic: 'abyss'
  },
  {
    speaker: 'Dyrron',
    text: 'I literally stared straight into the Abyss behind a dumpster on Queen Street Tuesday and it blinked first!',
    topic: 'abyss'
  },
  {
    speaker: 'Darron',
    text: 'That was a stray tabby cat sitting on a milk crate, Dyrron! Stop putting it on your A.A. resume!',
    topic: 'abyss'
  },
  {
    speaker: 'Dirron',
    text: 'Wait, if you fail the Abyss you become a Black Brother, hoarding yourself in a tiny dark tower of bad beer!',
    topic: 'abyss'
  },
  {
    speaker: 'Duroon',
    text: 'Hey! My bachelor apartment on Jarvis is NOT a Black Brother tower! It has a very nice radiator!',
    topic: 'abyss'
  },
  {
    speaker: 'Dollon',
    text: 'Stop shouting "I am a Babe of the Abyss" every time you forget to pay your share of the lodge torch oil!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, if every drop of blood goes into the Cup of Babalon, does that mean I have to empty my pockets too?!',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'Cross the Abyss, do not cross the Abyss, either way somebody needs to buy paper towels for the bathroom!',
    topic: 'abyss'
  },
  {
    speaker: 'Derron',
    text: 'Listen to me! Choronzon has no fixed form, he just mimics voices and derails conversations... wait, is that ALL of us?!',
    topic: 'abyss'
  },
  {
    speaker: 'Dyrron',
    text: 'Speak for yourself, Derron! My speech is pure unified Supernal Triad! Wait, what were we talking about again?',
    topic: 'abyss'
  },
  {
    speaker: 'Darron',
    text: 'We were talking about how the Abyss separates Chesed from Binah, NOT whether pineapple belongs on pizza!',
    topic: 'abyss'
  },
  {
    speaker: 'Dirron',
    text: 'Pineapple on pizza IS Choronzon! Sweet and salty fighting in meaningless dispersion right over the cheese!',
    topic: 'abyss'
  },
  {
    speaker: 'Duroon',
    text: 'No way! Sweet plus salty is the union of opposites, pure Atu XIV Art! You know nothing about pizza alchemy!',
    topic: 'abyss'
  },
  {
    speaker: 'Dollon',
    text: 'Every single discussion in this lodge collapses into food within ninety seconds! Where is the silence of Harpocrates?!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, when Victor Neuburg sat in the desert sand writing down Choronzon, did he have snacks? Nobody checks that!',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'Choronzon threw sand at the circle! Yesterday a streetcar splashed red slush straight onto my coat, same energy!',
    topic: 'abyss'
  },
  {
    speaker: 'Derron',
    text: 'Stop saying "I dissolved my ego"! You got mad ten minutes ago because somebody sat on your folding stool!',
    topic: 'abyss'
  },
  {
    speaker: 'Dyrron',
    text: 'My ego is dissolved, my lower back is NOT dissolved! Give me back the padded stool, Derron!',
    topic: 'abyss'
  },
  {
    speaker: 'Darron',
    text: 'You cannot cross the Abyss while clutching three unopened tallboys to your chest like a squirrel, Duroon!',
    topic: 'abyss'
  },
  {
    speaker: 'Dirron',
    text: 'Wait, maybe the Abyss is literally the gap between the subway train and the platform at Bloor Station!',
    topic: 'abyss'
  },
  {
    speaker: 'Duroon',
    text: 'Mind the Abyss! Mind the closing doors of Binah! Honestly, that sounds way cooler than the regular chime!',
    topic: 'abyss'
  },
  {
    speaker: 'Dollon',
    text: 'None of us has even reached Knowledge and Conversation of our Holy Guardian Angel, so shut up about the Abyss!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Speak for yourself! My Holy Guardian Angel texted me a wrong number yesterday and I felt deeply guided!',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'That was spam about duct cleaning, Dellon! Although honestly, our ducts in here do need a solid banishing!',
    topic: 'abyss'
  },
  {
    speaker: 'Derron',
    text: 'Wait, if Choronzon is 333, and we stay until 3:33 AM, does the room automatically shift into the Tenth Aethyr?',
    topic: 'abyss'
  },
  {
    speaker: 'Dyrron',
    text: 'No, at 3:33 AM the radiator bangs twelve times and everybody argues twice as loud about nothing!',
    topic: 'abyss'
  },
  {
    speaker: 'Darron',
    text: 'Listen! The City of the Pyramids sits under the Night of Pan, where nobody interrupts me mid sentence!',
    topic: 'abyss'
  },
  {
    speaker: 'Dirron',
    text: 'Darron, if you reached the Night of Pan, you would still wake up the dust just to correct somebody on spelling!',
    topic: 'abyss'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, is the Abyss deep or wide? Because if it is wide, I bet I could leap it after two energy drinks!',
    topic: 'abyss'
  },
  {
    speaker: 'Dollon',
    text: 'You cannot parkour over the Abyss, Duroon! It is an ontological gulf, not a puddle on Adelaide Street!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Hold on! What if Choronzon is actually three raccoons wearing one ceremonial cloak and whispering bad math?',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'I would honestly rather debate three raccoons than listen to Darron explain Da ath with empty beer cans again!',
    topic: 'abyss'
  },
  {
    speaker: 'Derron',
    text: 'Wait, nobody move! I dropped my brass ring into the floor crack! That crack IS the Abyss now!',
    topic: 'abyss'
  },
  {
    speaker: 'Dyrron',
    text: 'Choronzon cannot touch me because I already left my wallet, my pride, and my gloves in the Tenth Aethyr!',
    topic: 'abyss'
  },
  {
    speaker: 'Darron',
    text: 'I waded knee deep into Lake Aleister at midnight doing the Star Ruby and my boots still squeak like owls!',
    topic: 'lake'
  },
  {
    speaker: 'Dirron',
    text: 'You stepped in a mud puddle by the ferry dock, Darron! You did not even reach the shoreline of Lake Aleister!',
    topic: 'lake'
  },
  {
    speaker: 'Duroon',
    text: 'No, listen! I swam out into Lake Aleister in a full black robe to invoke Nuit and nearly sank like a wet carpet!',
    topic: 'lake'
  },
  {
    speaker: 'Dollon',
    text: 'And then the harbour guard had to fish you out with a boat hook while you yelled "93!" at his flashlight!',
    topic: 'lake'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, why is Lake Aleister always darker than the sky? Is it pure Binah water or just really deep ink?',
    topic: 'lake'
  },
  {
    speaker: 'Dorron',
    text: 'Forget Lake Aleister for one second! Did anybody else get soaked walking past Spadina because a tram splashed them?',
    topic: 'lake'
  },
  {
    speaker: 'Derron',
    text: 'Yes! My left sock is still squelching from Queen Street! Nothing ruins ceremonial poise like one wet sock!',
    topic: 'lake'
  },
  {
    speaker: 'Dyrron',
    text: 'Wait, I blessed a six pack in Lake Aleister last Friday! The water was so cold it turned cheap lager into elixir!',
    topic: 'lake'
  },
  {
    speaker: 'Darron',
    text: 'Lake Aleister smells like old copper and rain, which proves the Secret Chiefs live on the Toronno Islands!',
    topic: 'lake'
  },
  {
    speaker: 'Dirron',
    text: 'The Secret Chiefs do NOT take the Ward Island ferry, Darron! Stop handing pamphlets to confused tourists!',
    topic: 'lake'
  },
  {
    speaker: 'Duroon',
    text: 'Bro, I shouted the Bornless Ritual across Lake Aleister from the pier and three geese flew off in a triangle!',
    topic: 'lake'
  },
  {
    speaker: 'Dollon',
    text: 'Geese fly in a triangle anyway, Duroon! You did not summon geometric waterfowl with bad Greek!',
    topic: 'lake'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, if Lake Aleister reflects the Citadel upside down, does that mean As Above So Below works on Bay Street?',
    topic: 'lake'
  },
  {
    speaker: 'Dorron',
    text: 'Speaking of Bay Street, I saw a guy in a suit arguing with a squirrel over a muffin near Front! Pure Toronno!',
    topic: 'lake'
  },
  {
    speaker: 'Derron',
    text: 'Hold on! Why are all the streets ankle deep in red liquid anyway? Nobody at City Hall answers my letters!',
    topic: 'lake'
  },
  {
    speaker: 'Dyrron',
    text: 'Because you sign your letters "Frater Dyrron 666" in red crayon, Derron! Try using normal blue ink once!',
    topic: 'lake'
  },
  {
    speaker: 'Darron',
    text: 'I did Liber Resh facing Lake Aleister at dawn and a jogger asked if I was stretching for a marathon!',
    topic: 'lake'
  },
  {
    speaker: 'Dirron',
    text: 'Well you WERE wearing sweatpants under your robe, Darron! Of course the jogger thought you were warming up!',
    topic: 'lake'
  },
  {
    speaker: 'Duroon',
    text: 'Listen! The fog rolling off Lake Aleister hits King West and turns every streetlight into a golden halo, admit it!',
    topic: 'lake'
  },
  {
    speaker: 'Dollon',
    text: 'That is because you refuse to wipe the condensation off your glasses, Duroon! Everything looks astral when blurry!',
    topic: 'lake'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, does Lake Aleister freeze in winter, or does all our bad gematria keep the water weirdly lukewarm?',
    topic: 'lake'
  },
  {
    speaker: 'Dorron',
    text: 'Oh! That reminds me, I left my umbrella on the College streetcar again! That is my fourth umbrella this year!',
    topic: 'lake'
  },
  {
    speaker: 'Derron',
    text: 'Nobody cares about your umbrella, Dorron! We are trying to decide if the Harbourfront foghorn vibrates in F sharp!',
    topic: 'lake'
  },
  {
    speaker: 'Dyrron',
    text: 'It is definitely B flat! I hummed along by Lake Aleister for forty minutes until my throat went completely hoarse!',
    topic: 'lake'
  },
  {
    speaker: 'Darron',
    text: 'Wait, what is the deal with that giant needle tower down by the lake? Is it an obelisk of Ra Hoor Khuit?',
    topic: 'lake'
  },
  {
    speaker: 'Dirron',
    text: 'It is The Citadel, Darron! You live in Toronno! How do you forget the biggest spire in the whole skyline?!',
    topic: 'lake'
  },
  {
    speaker: 'Duroon',
    text: 'I once skipped a flat stone seven times across Lake Aleister! Seven skips equals Netzach, pure Venusian mastery!',
    topic: 'lake'
  },
  {
    speaker: 'Dollon',
    text: 'Four skips and a belly flop, Duroon! I was standing right beside you holding the lantern!',
    topic: 'lake'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, if we hold next week meetup on a pedal boat out on Lake Aleister, nobody can hear us yelling!',
    topic: 'lake'
  },
  {
    speaker: 'Dorron',
    text: 'Sound travels twice as far over water, Dellon! Everybody from Humber Bay to the Bluffs would hear Darron arguing!',
    topic: 'lake'
  },
  {
    speaker: 'Derron',
    text: 'I saw an unfeathered chicken floating near the pier on Lake Aleister! Is that how the economy resets at midnight?',
    topic: 'lake'
  },
  {
    speaker: 'Dyrron',
    text: 'Do not ask questions about the Toronno poultry supply, Derron! Last guy who asked ended up working on Spadina!',
    topic: 'lake'
  },
  {
    speaker: 'Darron',
    text: 'Wait, did anybody validate parking? Oh right, none of us owns a car, why did I even yell that?!',
    topic: 'lake'
  },
  {
    speaker: 'Dirron',
    text: 'Because you walked three miles up Yonge Street in soaked leather sandals and the Lake Aleister wind froze your brain!',
    topic: 'lake'
  },
  {
    speaker: 'Duroon',
    text: 'Look, Lake Aleister is basically the Great Sea of Binah, except with more soggy paper cups near the benches!',
    topic: 'lake'
  },
  {
    speaker: 'Dollon',
    text: 'Please stop comparing municipal litter to the Supernal Mother, Duroon! My eye is literally twitching!',
    topic: 'lake'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, if I toss one empty can into Lake Aleister does it... NO, okay, fine, I will NOT litter, put the wand down!',
    topic: 'lake'
  },
  {
    speaker: 'Dorron',
    text: 'Good! Respect Lake Aleister! Anyway, does anyone know if the falafel shop on Bloor stays open past two?',
    topic: 'lake'
  },
  {
    speaker: 'Derron',
    text: 'I dropped my pocket tarot off the pier into Lake Aleister and the Tower card floated right back to my boot!',
    topic: 'lake'
  },
  {
    speaker: 'Dyrron',
    text: 'That fog coming off Lake Aleister drenched my velvet cloak before I even crossed Front Street, look at these cuffs!',
    topic: 'lake'
  },
  {
    speaker: 'Darron',
    text: 'Wait, did you just call me Dorron?! I am DARRON with an A! Dorron is the one with the crooked hood!',
    topic: 'names'
  },
  {
    speaker: 'Dirron',
    text: 'No, I called DERRON! Wait, no, DYRRON! Whoever owes me six bucks for torches, raise your hand right now!',
    topic: 'names'
  },
  {
    speaker: 'Duroon',
    text: 'Everybody stop! Why did eight guys whose names all start with D and end in N join the exact same lodge?!',
    topic: 'names'
  },
  {
    speaker: 'Dollon',
    text: 'Because it is a karmic convergence, Dellon! Wait, you are not Dellon, you are Duroon! Stop switching spots!',
    topic: 'names'
  },
  {
    speaker: 'Dellon',
    text: 'I AM right here! Dollon has the O, Dellon has the E, and neither of us is the guy who stole Darron lighter!',
    topic: 'names'
  },
  {
    speaker: 'Dorron',
    text: 'Hey! Why is my name written as "Daron" on the snack roster?! Who forgot the second R and the O?!',
    topic: 'names'
  },
  {
    speaker: 'Derron',
    text: 'Every time somebody yells "Dyrron!" I turn around, and every time they yell "Derron!" Dyrron answers for me!',
    topic: 'names'
  },
  {
    speaker: 'Dyrron',
    text: 'That is because you mumble, Derron! Pronounce the E! Dyrron has a Y, like Yod, the spark of Kether!',
    topic: 'names'
  },
  {
    speaker: 'Darron',
    text: 'Wait, is that why our attendance sheet just looks like somebody fell asleep typing D and R and O over and over?!',
    topic: 'names'
  },
  {
    speaker: 'Dirron',
    text: 'Do NOT blame me! I suggested magical mottoes months ago, and you all picked "Frater Darron" and "Frater Dorron"!',
    topic: 'names'
  },
  {
    speaker: 'Duroon',
    text: 'Hey, my name has two O sounds, DUROON! How do you keep confusing me with Dirron?! We do not even have the same beard!',
    topic: 'names'
  },
  {
    speaker: 'Dollon',
    text: 'In torchlight with hoods pulled up, all eight of us look like one grumpy wizard cloning himself in a mirror!',
    topic: 'names'
  },
  {
    speaker: 'Dellon',
    text: 'Hold on, did the pizza guy ask for "Dillon" at the door earlier? Who is Dillon, is there a ninth one of us?!',
    topic: 'names'
  },
  {
    speaker: 'Dorron',
    text: 'No, wait, Dillon is that tired sweatshop tailor from Spadina! He actually reads books instead of yelling over beer!',
    topic: 'names'
  },
  {
    speaker: 'Derron',
    text: 'Shut up, Darron! Wait... you are Dorron! Okay, shut up, BOTH of you, I am trying to count our dues!',
    topic: 'names'
  },
  {
    speaker: 'Dyrron',
    text: 'You took ten dollars from Dirron and credited it to Darron, Derron! Our lodge ledger is pure chaos!',
    topic: 'names'
  },
  {
    speaker: 'Darron',
    text: 'Wait, if we all wear name tags on our robes, will that ruin the ancient Egyptian vibe? Yes? Okay, forget it!',
    topic: 'names'
  },
  {
    speaker: 'Dirron',
    text: 'I wore a name tag last week and Duroon still called me Dollon four times before midnight!',
    topic: 'names'
  },
  {
    speaker: 'Duroon',
    text: 'Your handwriting is tiny, Dirron! Plus the torch smoke made "Dirron" look exactly like "Dyrron" and "Derron"!',
    topic: 'names'
  },
  {
    speaker: 'Dollon',
    text: 'Wait, whose robe am I holding?! The collar tag says "D.R."! That narrows it down to literally six people in here!',
    topic: 'names'
  },
  {
    speaker: 'Dellon',
    text: 'Not mine! Mine has a mustard stain on the left cuff, unless Dorron borrowed mine again without asking!',
    topic: 'names'
  },
  {
    speaker: 'Dorron',
    text: 'I did NOT borrow your mustard robe, Dellon! Wait... is that mustard on my sleeve?! Oh no, we swapped coats!',
    topic: 'names'
  },
  {
    speaker: 'Derron',
    text: 'Somebody just shouted "Hey, D...!" and seven guys spun around and spilled seven beers simultaneously!',
    topic: 'names'
  },
  {
    speaker: 'Dyrron',
    text: 'Okay, new rule! From now on we point directly at whoever we are yelling over! Wait, stop pointing at me, Darron!',
    topic: 'names'
  },
  {
    speaker: 'Darron',
    text: 'I am pointing at DIRRON, not you, Dyrron! Move your shoulder two inches to the left!',
    topic: 'names'
  },
  {
    speaker: 'Dirron',
    text: 'Why are you pointing at ME?! Dollon is the one who took your folding chair, not Dirron!',
    topic: 'names'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, I thought DELLON took the chair! No, Dellon is standing by the cooler, so who is sitting on the stool?!',
    topic: 'names'
  },
  {
    speaker: 'Dollon',
    text: 'That is Dorron! Wait, no, Dorron is over by the window! Then who is sitting under that huge pointed hood?!',
    topic: 'names'
  },
  {
    speaker: 'Dellon',
    text: 'Relax, it is just Derron tying his shoe! For a second I thought a ninth D wizard materialized out of the Abyss!',
    topic: 'names'
  },
  {
    speaker: 'Dorron',
    text: 'Honestly, if a guy named "Durron" walks through that door tonight, I am moving to Montreal!',
    topic: 'names'
  },
  {
    speaker: 'Derron',
    text: 'Wait, you mean we do NOT already have a Durron?! Then who have I been waving at on Queen Street all month?!',
    topic: 'names'
  },
  {
    speaker: 'Dyrron',
    text: 'That was DUROON, you absolute turnip! Two O letters, one R! How hard is our own roster?!',
    topic: 'names'
  },
  {
    speaker: 'Darron',
    text: 'Easy for you to say, Dyrron! Half the time I forget whether I am Darron or Dorron after four lagers!',
    topic: 'names'
  },
  {
    speaker: 'Dirron',
    text: 'Check your driver license, Darron, and stop showing a library card that just says "D. Ron" because you are making this worse!',
    topic: 'names'
  },
  {
    speaker: 'Duroon',
    text: 'Hey! Whoever signed the lease as "The D. Lodge of Toronno," the landlord thinks we are a bowling team!',
    topic: 'names'
  },
  {
    speaker: 'Dollon',
    text: 'Let him think we are a bowling team! Bowling teams get way fewer noise complaints than occult lodges!',
    topic: 'names'
  },
  {
    speaker: 'Dellon',
    text: 'Wait, can we actually go bowling after this? Wearing robes? Think of the intimidation factor at the lanes!',
    topic: 'names'
  },
  {
    speaker: 'Dorron',
    text: 'Last time we tried to rent shoes, the clerk wrote "Darron, Dirron, Dorron, Derron" and thought we were pranking him!',
    topic: 'names'
  },
  {
    speaker: 'Derron',
    text: 'Wait, who left a voicemail on my phone yelling "Hey Dyrron, bring ice"? I brought ice AND Dyrron brought ice!',
    topic: 'names'
  },
  {
    speaker: 'Dyrron',
    text: 'No wonder the whole hallway is flooded with melted ice bags! Blame Darron, he called the wrong number!',
    topic: 'names'
  },
  // =========================================================================
  // EXPANDED CONFUSED SAYINGS & AWKWARD SELF-CORRECTIONS (144 NEW LINES)
  // =========================================================================
  {
    speaker: 'Darron',
    text: 'Will is the law, will under love! Wait no, Love is the law, love under will! Wait, which one goes underneath again?',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Every star is a man and a woman! Hold on, no, every man and every woman is a star, sorry Duroon, put your astronomy chart down!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Nothing is true, everything is permitted! Wait, that is not Crowley at all, is it? Pass another can before Dollon checks the index!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Zero equals one! No wait, zero equals two, unless you owe Dirron five bucks, in which case zero equals minus five!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Listen! Liber AL says "Do what the Law tells you shall be the whole of the wilt!" Wait, that sounds backwards, let me read the sticker on the fridge!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Tzaddi IS the Star! Wait no, Liber AL I:57 literally screams Tzaddi is NOT the Star! Heh is the Star, stop erasing my chalkboard!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'The Aim of Science, the Method of Religion! Hold on, flip those right back! Method of Science, Aim of Religion, nobody tell the Equinox!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Restriction is the word of Sin! Wait, no, The word of Sin is Restriction! Same thing, except stop restricting my reach to the pretzels!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Failure is thy proof! No wait, SUCCESS is thy proof! Good, because my burnt microwave burrito proves nothing then!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Every number is finite! Wait, opposite! Liber AL I:4 says every number is infinite, which explains my tab at the corner store!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Kings are the vice of compassion! Wait no, Compassion is the vice of kings! Either way, stop hoarding the extra soy sauce packets, Dollon!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Invoke rarely! No wait, "Invoke often!" Although last time Dellon invoked often at 3 a.m., the downstairs neighbour banged the ceiling with a broom!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'Lust of result makes pure will perfect! Hold everything, NO! DELIVERED from the lust of result! I almost ruined Chapter One!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Atu XI is polite Strength! Wait, no, wrong deck! Crowley named Atu XI Lust, and Atu VIII Adjustment, stop bringing Waite cards to lodge night!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'There is no man but god! Wait, flip it! Liber Oz says "There is no god but man," so quit praying to the jammed vending machine!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Bind everything! No wait, Liber AL I:22 says "Bind nothing!" Except my loose shoelace, because I just tripped over the cooler!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Magick is causing Will to occur in conformity with Change! Wait, no, causing Change in conformity with Will! Why did my brain swap those?!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Thelema is 39 and Agape is 39! Wait, I read the napkin upside down! Ninety-three! Both are 93, nobody panic!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Abrahadabra adds up to 814! Hold on, I reversed the digits again! Four-one-eight! 418! Stop laughing, Dellon!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Babalon is 651! Wait no, 156! Why do all three of our holy numbers look identical after four lagers?!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Choronzon is 666! No wait, the Beast is 666 and Choronzon is 333, which is half of 666, wait, does that mean two Choronzons equal one Beast?!',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'In the sphere I am everywhere the circumference, and she is the centre! Wait, backward! Hadit is the centre, Nuit is the circumference! Sorry, Nuit!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Heh is The Emperor and Tzaddi is The Star! Wait, NO! I literally just did the exact Golden Dawn mistake Crowley yelled about!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Atu XIV is Temperance! Wait, slap my wrist! In Thoth it is ART, Samekh, Sagittarius! Nobody mention watery tea around the alembic!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Atu XX is Judgement! No, stop me! In Thoth Atu XX is The Aeon, Shin, Fire and Spirit! Why does my tongue keep slipping into 1909?!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Atu XXI is The World! Wait, no, The UNIVERSE, Tau, Path 32! Although right now my universe is mostly this leaky ceiling tile!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Atu II is The High Priestess! Wait, drop the "High"! Crowley just called her The Priestess, Gimel, crossing the Abyss without bragging!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Wands are Earth and Disks are Fire! Wait, completely inverted! Wands are Fire in Atziluth, Disks are Earth in Assiah, pass me water before I melt!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'Cups are Air and Swords are Water! Hold on, no! Cups are Water in Briah and Swords are Air in Yetzirah! I need flashcards!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'The Thoth Court cards are King, Queen, Knight, and Page! Wait, NO! Knight, Queen, Prince, Princess! Zero Kings, zero Pages, sorry everyone!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Pentacles are my favorite Thoth suit! Wait, why are you all throwing bottle caps at me?! DISKS! I meant Disks!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Libra is ruled by Saturn with Venus exalted! Wait, flip the planets right now! Venus rules Libra and SATURN is exalted in Libra! Phew!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'Look at Atu XVI The Tower, there is the Eye of Horus at the top! Wait no, Eye of SHIVA! Horus is in The Aeon, stop mixing up my eyes!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'At midnight in Liber Resh you face South and hail Ra! Wait, no, Ra is Dawn in the East! Midnight is North for Khephra! No wonder my compass spun!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'At noon in Liber Resh you hail Tum in the West! Hold on, noon is Ahathoor in the South, sunset is Tum in the West! I saluted the wrong wall all July!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'We climb the thirty Aethyrs from 1 TEX down to 30 LIL! Wait, completely upside down! 30 TEX is the bottom and 1 LIL is the top!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Crowley crossed the Abyss in the 10th Aethyr ZIP! Wait no, 10th is ZAX with Choronzon, 9th is ZIP! Good thing I did not summon the wrong one!',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'Rose Kelly found Stele 418 in Paris in 1914! Wait, every single word I just said was wrong! Stele 666, Cairo, March 1904!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Liber AL has three hundred verses! No wait, 220 verses: 66 in Chapter One, 79 in Chapter Two, 75 in Chapter Three! Look, my fingers match!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'Kether is down at number ten and Malkuth is the Crown at number one! Wait, flip the whole Tree right side up! Kether is 1, Malkuth is 10!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'Kether is in Malkuth, wait no, Malkuth is NOT in Kether! Actually both are true after another kind, which makes my wet basement basically royal!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'In the Star Ruby you banish by whispering politely to the spirits! Wait no, you literally shout APO PANTOS KAKODAIMONOS at the walls!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Do what thou wilt means I never have to wash my dishes! Wait, no, Crowley actually hated lazy slobs, fine I will rinse the mug!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'Every woman and every star is a man! Wait, stop me! Every man and every woman is a STAR! Why does my mouth scramble six simple words?!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Love under will means will goes on top of love... wait no, under means governed by, not squashed flat like Dorron sitting on the pizza box!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Echad means Love and Ahabah means One! Wait, swapped! Echad is One and Ahabah is Love, though both equal 13 so we still win!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'Ain means Everything and Ain Soph means Nothing! Hold on, backward! Ain is Nothing, Ain Soph is Limitless, and my wallet is both!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'In Liber 500, Wine is 70 and Secret is 80! Wait no, BOTH Yayin and Sod are 70, which proves we should stop telling secrets after four beers!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'Wait, El is 13 and Lo is 31! No! El is 31 and Lo is ALSO 31! God and Not are the exact same 31, stop making me re-add Aleph plus Lamed!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'To know, to dare, to shout, and to post online! Wait no, the fourth Sphinx power is To Keep Silence! Nobody here has ever passed that one!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Hoor-paar-kraat is the loud warrior and Ra-Hoor-Khuit is the silent baby! Wait, reversed! Hoor-paar-kraat is Silence, Ra-Hoor-Khuit is active Force!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'In the Lesser Banishing Ritual of the Pentagram you draw a hexagon! Wait, no, PENTAGRAM is literally in the name, Dollon, wake up!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'N.O.X. spells Night of Oxen and equals 120! Wait, no! Night of Pan, Nun-Ayin-Tzaddi, 50 plus 70 plus 90 equals 210! Math hurts in torchlight!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'The Book of Lies has exactly 100 chapters! Wait no, 91 numbered chapters plus Chapter 0, because 91 equals Amen! Even his jokes do Qabalah!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Chapter 89 of The Book of Lies is forty pages long! Wait, exact opposite! Chapter 89 is completely BLANK because 89 annoyed Crowley!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Remember Crowley’s famous motto: "Argue constantly, convert everyone, talk overmuch!" Wait, NO! Liber AL III:42 says "argue not; convert not; talk not overmuch!" Oops!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Wait, I thought Lake Aleister was north of Bloor Street! No, Lake Aleister is south past Harbourfront! No wonder my banishing circle faced Mississauga!',
    topic: 'lake'
  },
  {
    speaker: 'Dirron',
    text: 'Lake Aleister smells like fresh mountain spring water! Wait no, that is my pine air freshener, the lake smells like cold wet copper and fog!',
    topic: 'lake'
  },
  {
    speaker: 'Duroon',
    text: 'If you wade ankle-deep in Lake Aleister backwards, you enter Kether! Wait no, you just ruin your winter boots and get yelled at by the ferry crew!',
    topic: 'lake'
  },
  {
    speaker: 'Dollon',
    text: 'The fog off Lake Aleister is pure Fire of Atziluth! Wait, fog is Water, obviously Briah, unless you count the steam from the harbour grates!',
    topic: 'lake'
  },
  {
    speaker: 'Dellon',
    text: 'Every wave on Lake Aleister hums in 418 hertz! Wait, no, that hum is the refrigerator compressor behind Duroon’s elbow!',
    topic: 'lake'
  },
  {
    speaker: 'Dorron',
    text: 'Listen! Crowley swam straight across Lake Aleister in 1915! Wait no, he visited Toronno in 1915, he did not swim the lake in November, put the flippers away!',
    topic: 'lake'
  },
  {
    speaker: 'Derron',
    text: 'When Lake Aleister turns red, that is the Albedo stage of alchemy! Wait, Albedo is white, RUBEDO is red! I flunked medieval chemistry!',
    topic: 'lake'
  },
  {
    speaker: 'Dyrron',
    text: 'I threw a six-pack cap into Lake Aleister to appease Choronzon! Wait, no, do not litter in the lake, Babalon hates aluminum on the pier!',
    topic: 'lake'
  },
  {
    speaker: 'Darron',
    text: 'My name is Dirron! Wait, NO, I am Darron! You are Dirron! Stop staring at me in that hood because we look identical from the chin up!',
    topic: 'names'
  },
  {
    speaker: 'Dirron',
    text: 'Duroon, hand that bottle to Derron! Wait, you ARE Derron! Then why are you holding Duroon’s wool beanie?!',
    topic: 'names'
  },
  {
    speaker: 'Duroon',
    text: 'Hey, Dollon and Dellon are the exact same person wearing two hats! Wait, no, they are standing right next to each other! My eyes are crossing!',
    topic: 'names'
  },
  {
    speaker: 'Dollon',
    text: 'I am definitely NOT Dorron! Dorron has the crooked brass buckle, and I have... wait, why am I wearing Dorron’s belt?!',
    topic: 'names'
  },
  {
    speaker: 'Dellon',
    text: 'Roll call! Darron, Dirron, Dorron, Derron, Dyrron, Duroon, Dollon, Dellon! Wait, I counted nine! Who snuck an extra D into my tally?!',
    topic: 'names'
  },
  {
    speaker: 'Dorron',
    text: 'You counted yourself twice, Dellon! Wait, or did I count myself zero times? In 0 = 2 that means there are two of me now!',
    topic: 'names'
  },
  {
    speaker: 'Derron',
    text: 'Every time somebody yells "Dillon!" out on Spadina, all eight of us duck behind a mailbox! Wait, he is a tailor, we do not even owe him money!',
    topic: 'names'
  },
  {
    speaker: 'Dyrron',
    text: 'Wait, is my name spelled with an I or a Y?! Check my library card! Oh right, D-Y-R-R-O-N! Thank goodness I wrote it inside my shoe!',
    topic: 'names'
  },
  {
    speaker: 'Darron',
    text: 'Warm flat lager is the secret Cake of Light! Wait, NO, Cakes of Light have meal, honey, and oil, definitely NOT stale tallboys!',
    topic: 'beer'
  },
  {
    speaker: 'Dirron',
    text: 'Pass me an empty can so I can drink it! Wait, backward! Pass me a FULL can and take this empty one off my Liber 777!',
    topic: 'beer'
  },
  {
    speaker: 'Duroon',
    text: 'The cooler is completely empty, which proves abundance! Wait no, empty means somebody forgot to stop on Queen West! Look at Dellon!',
    topic: 'beer'
  },
  {
    speaker: 'Dollon',
    text: 'I brought six cold cans, and now there are zero, so by 0 = 2 we have twelve beers! Wait, why am I still thirsty then?!',
    topic: 'beer'
  },
  {
    speaker: 'Dellon',
    text: 'Never open a tallboy clockwise during a banishing! Wait, or is clockwise invoking and counterclockwise banishing? Too late, it fizzed on my robe!',
    topic: 'beer'
  },
  {
    speaker: 'Dorron',
    text: 'Crowley wrote "Drink less, complain more!" Wait, no, he wrote nothing of the sort, I just made that up because you drank my last ginger beer!',
    topic: 'beer'
  },
  {
    speaker: 'Derron',
    text: 'We are NOT drinking in a basement, we are consecrating the Four Elements in a sunken temple! Okay fine, it is a basement above a dry cleaner!',
    topic: 'beer'
  },
  {
    speaker: 'Dyrron',
    text: 'Who put ice cubes inside the brass chalice?! Wait, that is actually really refreshing, carry on with the Gnostic Mass prep!',
    topic: 'beer'
  },
  {
    speaker: 'Darron',
    text: 'To cross the Abyss you must cling tightly to your ego and argue loudly! Wait, exact opposite! You pour every drop out and become No-Man!',
    topic: 'abyss'
  },
  {
    speaker: 'Dirron',
    text: 'Nemo means Everybody! Wait, no, Latin Nemo means NOBODY! Which means nobody broke the folding table, case closed!',
    topic: 'abyss'
  },
  {
    speaker: 'Duroon',
    text: 'The City of the Pyramids is down in Malkuth! Wait no, it sits in Binah above the Abyss! Stop putting the pyramids next to the bus depot!',
    topic: 'abyss'
  },
  {
    speaker: 'Dollon',
    text: 'Daath is the eleventh Sephirah sitting firmly on the floor! Wait, Daath is NOT a real Sephirah, it is the Abyssal gap where my phone fell!',
    topic: 'abyss'
  },
  {
    speaker: 'Dellon',
    text: 'Choronzon always speaks crisp, logical truth! Wait, NO! Choronzon babbles scattered lies and throws desert sand at your chalk circle!',
    topic: 'abyss'
  },
  {
    speaker: 'Dorron',
    text: 'To become a Magister Templi you must pass Grade 3=8! Wait, flipped! 3=8 is Practicus in Hod! Magister Templi is 8=3 in Binah!',
    topic: 'abyss'
  },
  {
    speaker: 'Derron',
    text: 'Ipsissimus is 1=10! Wait, backward! Zelator is 1=10 in Malkuth, Ipsissimus is 10=1 in Kether! Stop flipping my A.A. chart upside down!',
    topic: 'abyss'
  },
  {
    speaker: 'Dyrron',
    text: 'Crossing the Abyss is easy, you just take the 504 streetcar across the Don! Wait no, that is crossing the ravine, totally different headache!',
    topic: 'abyss'
  },
  {
    speaker: 'Darron',
    text: 'In the Qabalistic Cross you touch your knee first and shout Malkuth! Wait, NO! Forehead first for Ateh, THEN down to Malkuth! I looked ridiculous!',
    topic: 'ritual'
  },
  {
    speaker: 'Dirron',
    text: 'In the Pentagram ritual, Raphael stands in the West and Gabriel in the East! Wait, swapped! Raphael is Air in the East, Gabriel is Water in the West!',
    topic: 'ritual'
  },
  {
    speaker: 'Duroon',
    text: 'Michael is Earth in the North and Auriel is Fire in the South! Hold on, backward! Michael is Fire in the South, Auriel is Earth in the North!',
    topic: 'ritual'
  },
  {
    speaker: 'Dollon',
    text: 'You draw the Earth Banishing Pentagram starting at the top peak! Wait, NO! Bottom left up to the top is INVOKING, top down to bottom left is BANISHING! Wait, check Liber O!',
    topic: 'ritual'
  },
  {
    speaker: 'Dellon',
    text: 'I banished the whole room so hard I accidentally banished my own car keys! Wait, no, they are under the velvet cushion, never mind!',
    topic: 'ritual'
  },
  {
    speaker: 'Dorron',
    text: 'The Sign of Silence is waving both arms in the air! Wait, that is the Sign of the Enterer! Silence is one finger to the lips like Harpocrates!',
    topic: 'ritual'
  },
  {
    speaker: 'Derron',
    text: 'Always skip the Sign of Silence after the Sign of the Enterer! Wait, NEVER skip it! Without Harpocrates you leave your astral front door wide open!',
    topic: 'ritual'
  },
  {
    speaker: 'Dyrron',
    text: 'For the Middle Pillar you visualize Kether at your ankles! Wait, upside down again! Kether above the crown, Malkuth at the feet!',
    topic: 'ritual'
  },
  {
    speaker: 'Darron',
    text: 'Hod in the Queen Scale is bright green! Wait, no, Netzach is emerald green, Hod in the Queen Scale of Briah is ORANGE!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'Chesed is Mars and Geburah is Jupiter! Hold on, completely backwards! Chesed is Mercy and Jupiter, Geburah is Severity and Mars!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Tiphareth is the Moon and Yesod is the Sun! Wait, swap them immediately! Tiphareth is the Sun at 6, Yesod is the Moon at 9!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Binah is Wisdom and Chokmah is Understanding! Wait, NO! Chokmah is 2 Wisdom, Binah is 3 Understanding! Why do those two always trip me?!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Malkuth equals 694! Wait, transpose the digits! 496! Malkuth equals 496, the exact same number as Leviathan!',
    topic: 'gematria'
  },
  {
    speaker: 'Dorron',
    text: 'Tetragrammaton IHVH adds up to 62! Wait, backwards again! Yod 10, Heh 5, Vau 6, Heh 5 equals 26! Twenty-six!',
    topic: 'gematria'
  },
  {
    speaker: 'Derron',
    text: 'Adonai equals 56! Hold on, 56 is Nuit! Adonai is 65, the exact same 65 as Silence and Palace! Stop flipping my two-digit sums!',
    topic: 'gematria'
  },
  {
    speaker: 'Dyrron',
    text: 'Aleph spelled in full equals 11! Wait, missing a one! Aleph 1 plus Lamed 30 plus Peh 80 equals 111, same as Wonder and Thick Darkness!',
    topic: 'gematria'
  },
  {
    speaker: 'Darron',
    text: 'Hadit says "I am the infinite sky and Nuit is the tiny flame!" Wait, completely reversed! Nuit is infinite space, Hadit is the hidden flame in every heart!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Liber 777 is a cookbook! Wait, no, it is Crowley’s table of correspondences, though Duroon did spill mustard on Column XV!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Lady Frida Harris painted the Thoth Tarot! Wait, check the spelling before Dillon hears! F-R-I-E-D-A! Lady Frieda Harris!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'The Aeon of Horus ended in 1904 and the Aeon of Osiris just started! Wait, backwards! Osiris ended in 1904, Horus STARTED in 1904!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Crowley hated mountain climbing and never left flat ground! Wait, opposite! He climbed Chogo Ri and Kangchenjunga, while I get winded climbing to Queen Street!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Liber AL was dictated in London in December! Wait no, Cairo, April 8, 9, and 10, 1904, between noon and one each day!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'The Holy Guardian Angel is just your neighbor down the hall! Wait, no, Adonai is your deepest True Self, whereas my neighbor just plays loud drums!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Do what thou wilt shall be half of the Law! Wait, WHOLE of the Law! Not half, not forty percent plus provincial tax!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Every man and every woman is a pedestrian! Wait no, a STAR! Although on Spadina every star still has to watch for the 510 streetcar!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'The Fool is Atu XXI and The Universe is Atu 0! Wait, completely backwards! The Fool is 0, The Universe is XXI! Do not shuffle my majors!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'The Magus is Path 32 Tau! Wait no, The Magus is Path 12 Beth, Mercury, right between Kether and Binah! Tau is Atu XXI!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Atu VII The Chariot is Leo and Atu XI Lust is Cancer! Wait, swap those zodiac signs! Chariot is Cancer and Cheth, Lust is Leo and Teth!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Atu VIII Adjustment is Aries! No, wait, Aries is Atu IV The Emperor with Tzaddi! Adjustment is Libra with Lamed! My flashcards are stuck together!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Atu XV The Devil is Virgo! Wait no, The Hermit is Virgo with Yod, The Devil is Capricorn with Ayin! Imagine a goat wearing a hermit hood!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Atu XIII Death is Aquarius! Wait, NO! Aquarius is Atu XVII The Star with Heh! Death is Scorpio with Nun! Stop nodding when I am wrong, Dyrron!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Atu XVIII The Moon is Sagittarius! Wait, no, Sagittarius is Atu XIV Art! The Moon is Pisces with Qoph! Look at the two jackals!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Two of Wands is Worry and Five of Disks is Dominion! Wait, flipped! Two of Wands is Dominion, Mars in Aries, and Five of Disks is Worry, Mercury in Taurus!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Six of Swords is Defeat! Wait no, Five of Swords is Defeat, Venus in Aquarius! Six of Swords is SCIENCE, Mercury in Aquarius!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'Ten of Disks is Failure and Seven of Disks is Wealth! Wait, exact opposite! Seven of Disks is Failure, Saturn in Taurus, Ten of Disks is Wealth, Mercury in Virgo!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Two of Cups is Ruin! Wait, NO! Ten of Swords is Ruin, Sun in Gemini! Two of Cups is LOVE, Venus in Cancer! How did I mix those up?!',
    topic: 'crowley'
  },
  {
    speaker: 'Dellon',
    text: 'Nine of Cups is Cruelty! Wait, backward! Nine of Swords is Cruelty, Mars in Gemini! Nine of Cups is HAPPINESS, Jupiter in Pisces!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Eight of Wands is Indolence! Wait no, Eight of Cups is Indolence, Saturn in Pisces! Eight of Wands is SWIFTNESS, Mercury in Sagittarius!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Six of Wands is Disappointment! Wait, wrong suit! Five of Cups is Disappointment, Six of Wands is VICTORY, Jupiter in Leo!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Four of Swords is Strife! Wait no, Five of Wands is Strife, Four of Swords is TRUCE, Jupiter in Libra! Which we clearly need right now!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Wait, 777 minus 666 is 111! Hold on, that actually IS 111, Aleph! Even my accidental beer math just worked!',
    topic: 'gematria'
  },
  {
    speaker: 'Dirron',
    text: 'Wait, 418 minus 93 is 325! Which is the total sum of the Mars Kamea! Wait, did I just do real Qabalah by mistake?!',
    topic: 'gematria'
  },
  {
    speaker: 'Duroon',
    text: 'Wait, 26 plus 65 is 91! IHVH plus Adonai equals Amen! Finally a sum I did not invert!',
    topic: 'gematria'
  },
  {
    speaker: 'Dollon',
    text: 'Wait, 156 divided by 12 is 13! Babalon divided by the twelve Zodiac signs equals Love and Unity! Somebody write that down before I forget!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Hold on, I thought "93/93" meant ninety-three divided by ninety-three equals one! Wait no, it is short for both lines of the Law, Do what thou wilt and Love is the law!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'When you sign a letter "93," you are asking for ninety-three dollars! Wait no, you are wishing Will and Love, although ninety-three dollars would pay my hydro bill!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Wait, is the phrase "Love under will, law is the love"? No, stop! "Love is the law, love under will!" Say it slow three times, Derron!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Everybody quiet! "Do what thou wilt shall be the whole of the Law!" Look, I finally got every word in the right order! Wait, now what comes next?!',
    topic: 'crowley'
  },
  {
    speaker: 'Darron',
    text: 'Wait, I thought "Thelema" was Greek for celery! No, it is Greek for WILL! Although a crisp stalk of celery would go great with this dip!',
    topic: 'crowley'
  },
  {
    speaker: 'Dirron',
    text: 'Liber Oz says man has the right to eat what he will, wait no, does that mean stop judging my cold pickle sandwich at 2 a.m.?!',
    topic: 'crowley'
  },
  {
    speaker: 'Duroon',
    text: 'In the Book of Thoth, the Ace of Disks is the Root of the Powers of Fire! Wait, NO! Root of the Powers of EARTH! Wands is Fire! I swear my tongue is cursed!',
    topic: 'crowley'
  },
  {
    speaker: 'Dollon',
    text: 'Wait, why did I just greet the pizza delivery guy with "39!" instead of "93!"? No wonder he handed me the box backwards!',
    topic: 'gematria'
  },
  {
    speaker: 'Dellon',
    text: 'Every tear is a magick without... wait no, the book is called MAGICK WITHOUT TEARS! Although I definitely teared up chopping onions for the lodge dip!',
    topic: 'crowley'
  },
  {
    speaker: 'Dorron',
    text: 'Remember Liber AL II:6: "I am the slush that freezes in every boot of man!" Wait no, "I am the flame that burns in every heart of man!" Toronno winter got in my head!',
    topic: 'crowley'
  },
  {
    speaker: 'Derron',
    text: 'Pure will, totally assuaged of purpose, packed full of lust of result! Wait, exact opposite of Liber AL I:44! Unassuaged! Delivered! Pass the cold towel!',
    topic: 'crowley'
  },
  {
    speaker: 'Dyrron',
    text: 'Wait, if we say every Crowley line backwards and then fix it together, does that count as banishing AND invoking at the same time?! 93, pass the opener!',
    topic: 'crowley'
  }
];
