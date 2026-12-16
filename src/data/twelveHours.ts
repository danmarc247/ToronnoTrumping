import type { BillionaireNpcId } from './billionairesNpcs';
import type { NobleNpcId } from './noblesNpcs';

export const petitions = [
  'At six I sit down at the sewing machine. At six I get up. Twelve hours making coats I couldn’t buy with a week’s pay.',
  'They’ve taken the backs off our chairs. Twelve hours at a needle and the foreman says leaning is time theft.',
  'My left hand keeps feeding cloth through the machine in my sleep. I do twelve hours at the factory. Must I do another eight at home?',
  'I asked for ten minutes off my twelve-hour shift. They docked me a quarter hour for asking.'
];

export const evasions:Record<BillionaireNpcId,[string,string,string]> = {
  wanderer_will_gatekeeper:[
    'How many people use that chair? You may qualify for an enterprise licence.',
    'It’s my twelve hours I want back. Could I have an afternoon?',
    'An afternoon is bundled with Sunday. Talk to our public-sector partner'
  ],
  wanderer_allen_mask:[
    'I slept under a production line. Have you considered moving your bed to the factory?',
    'I’d rather move myself away from it. Preferably before supper.',
    'Transport problem. I’m digging a tunnel for those. In the meantime, try'
  ],
  wanderer_simp_oldguy:[
    'Honestly, super interesting. In a few years a machine could be doing all of that.',
    'I’m already doing it on a machine. What am I to live on?',
    'That’s a very important question for society. I’ve asked society to get back to you via'
  ],
  wanderer_mario_amadeus:[
    'We’ve drafted a responsible sewing policy. At needle capability level four, we pause.',
    'I’m at the level where my thumb bleeds through the lining.',
    'I’m deeply concerned. I’ll put that in the appendix. Our independent reviewer is'
  ],
  wanderer_jack_benzos:[
    'Let’s work backwards from the customer. When does she want the coat?',
    'Yesterday. She’s my sister. She works at the next machine.',
    'Excellent. Ask her for a six-page memo, no slides. Deliver it to'
  ],
  wanderer_mike_sugarmountain:[
    'We could give you a virtual beach at your workstation. You’d see your friends there.',
    'Would my friends have to be at their workstations too?',
    'That’s how we get the network effect. For actual time off, connect with'
  ]
};

export const audiences:Record<NobleNpcId,[string,string,string]> = {
  wanderer_viscount_nixxit:[
    'Let me make one thing perfectly clear. Nobody in this office authorised the recording of your sewing machine.',
    'I asked whether twelve hours was too long.',
    'I welcome that question. Now, as to who asked you to ask it, I have appointed a man to look into the appointment of a man.'
  ],
  wanderer_lord_regent:[
    'Well, now. Those poor hands. A young fellow ought to see a little sunshine. Is there a wall between you and the street?',
    'Yes, but it’s the factory’s outside wall. I thought perhaps you could speak to the—',
    'Then tear down the wall! There you are. Sunshine for the entire floor.'
  ],
  wanderer_earl_hedge:[
    'Twelve hours on one coat? Son, I know you can do better than that.',
    'One hundred and forty coats. The hours are the problem.',
    'A hundred and forty! See what happens when you try a little harder? I knew you had it in you.'
  ],
  wanderer_count_tromped:[
    'Twelve hours and you don’t own the factory? You’re a loser. Look at this lapel. Beautiful lapel.',
    'I made that lapel. There’s a crooked stitch inside the buttonhole where the light went out.',
    'Never met the tailor. Terrible work. We’re bringing tailoring back.'
  ],
  wanderer_marques_klingon:[
    'I feel your— ♪ BWAAH, ba-da, BAAAH! ♪',
    'Please, if you’d just let me finish one—',
    'One more chorus? You got it! ♪ Doo-wah, doo-wah, skreeee! ♪'
  ],
  wanderer_barron_oborma:[
    'I hear you. Twelve hours is a long time to be bent over a machine. My grandmother came home with hands like those.',
    'So could we make it eight?',
    'Can we imagine a city where every seam, however small, joins two pieces of the common fabric? Yes, we can. Now let me tell you about that fabric.'
  ],
  wanderer_knight_cannydie:[
    'A dressmaker? Then you’ll appreciate Marline Monrose. She wore a gown the colour of champagne. I found it exceedingly difficult to concentrate.',
    'I make overcoats. What I came to ask was whether a working man—',
    'And that voice! She sang a birthday song once. I have been trying to arrange another birthday ever since.'
  ],
  wanderer_esquire_carver:[
    'Sit here a minute. You needn’t make a speech. Let me see those hands.',
    'I had a whole argument ready. I can’t seem to remember it now.',
    'You shouldn’t have to argue for a little rest. Here’s my last five dollars. Get something hot to eat. I’ll sit with you.'
  ]
};
