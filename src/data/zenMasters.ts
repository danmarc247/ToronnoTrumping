// Original Toronno dialogue. The record references are in docs/zen-masters.md.
export interface ZenMaster {
  id:string;
  name:string;
  model:string;
  district:string;
  pos:{x:number;z:number};
  accentHex:number;
  greeting:string;
  turns:[string,string][];
  choices:[string,string][];
  farewell:string;
}

export const ZEN_MASTERS:ZenMaster[]=[
  {
    id:'zen_joe_shoe',name:'Joe Shoe',model:'Joshu',district:'Northwest end of Law-Rence',
    pos:{x:-296,z:-282},accentHex:0xbac7aa,
    greeting:'Dog at your heels.',
    turns:[
      ['At the lodge we’d say he follows his True Will. I wonder what you call it here, when a dog—','Which dog?'],
      ['He’s gone. But in Yogācāra the eight consciousnesses retain the impression of—','You stayed.'],
      ['The eighth stores the seed. Transformed, it’s mirror wisdom. So the dog in the mirror—','Barks?'],
      ['Earth, water, fire, air. Four elements, four wisdoms. With the five Buddhas I’m one short of—','A dog.'],
      ['Wait. Which gate takes me to the capital, then? I seem to have lost the—','Any gate.']
    ],
    choices:[['Draw the mirror','Paper.'],['Point to the tracks','Mud.'],['Say nothing','Still here?']],
    farewell:'Dumb Shang. Middle of Law-Rence. Take the dog.'
  },
  {
    id:'zen_dumb_shang',name:'Dumb Shang',model:'Dongshan',district:'North crest of Law-Rence',
    pos:{x:20,z:-282},accentHex:0x9ab8cd,
    greeting:'You’ve tucked one hand up each sleeve. If you mean to shake mine we shall need a third man.',
    turns:[
      ['I’ve cut two coats from one pattern before. Now, if I laid your Zen over Thelema, with the grain running from heat to—','You want a country beyond heat and cold. Very well. Tell me what you’ll pack for the journey.'],
      ['A coat. Although the five senses, the sixth that sorts them, the seventh that calls them mine and the eighth—','That makes eight consciousnesses. Which one of them did you measure when you cut the sleeves?'],
      ['The seventh becomes the wisdom of equality, so that the wearer and the tailor—','At the factory they pay you for twelve hours. Do they also pay the coat? Ask for its wages tomorrow.'],
      ['The four wisdoms, the four elements, then the five Buddhas round the centre. I’ve put the centre twice—','Spread your drawing on the pavement. Watch the snow settle on the ink and on the blank spaces. Where is the centre now?'],
      ['Then to escape the cold I must enter a state of perfect—','When the cold comes, let it freeze you through. When the heat comes, swelter in it. Now take your hands out. I’ve been waiting to shake one.']
    ],
    choices:[['Offer him the coat','It fits you. Why give me your measurements?'],['Ask for a warmer country','You’ve sewn the thermometer into the lining.'],['Quote Coalbucket','A fake internet Zen Master on Disbar can’t feel your fingers. Stop lending him your hands.']],
    farewell:'Young Man stands at the far eastern end of Law-Rence. He can say all that in considerably fewer words.'
  },
  {
    id:'zen_young_man',name:'Young Man',model:'Yunmen',district:'Northeast end of Law-Rence',
    pos:{x:306,z:-282},accentHex:0xd6a381,
    greeting:'If you’re going to preach, stand downwind.',
    turns:[
      ['I had a rather good proof on the streetcar. Your Zen, our Thelema… oh, if I could just find the beginning of the—','Good.'],
      ['What, then, is the body of Śākyamuni? In the language of correspondences—','A dry piece of shit.'],
      ['Earth, obviously. Add water, air and fire, and the four elements correspond to the four wisdoms of—','Wipe your shoe before you bring that in here.'],
      ['Yogācāra starts with eight consciousnesses. The sixth becomes discerning wisdom, which would let me distinguish—','You walked right into it.'],
      ['I had the five Buddhas in order a minute ago. Akṣobhya, Amitābha, er, was the third one—','Ask the sole of your boot. It’s had direct contact.']
    ],
    choices:[['Call it a metaphor','Then lick it.'],['Consult Disbar','Quit listening to fake internet Zen Masters. Coalbucket can’t even smell you from there.'],['Demand a cleaner answer','Buy a brush.']],
    farewell:'Go west to Daven-Port. Liar Man Ping has a bucket. Don’t put your foot in his drinking water.'
  },
  {
    id:'zen_liar_man_ping',name:'Liar Man Ping',model:'Layman Pang',district:'Far west Daven-Port',
    pos:{x:-312,z:-98},accentHex:0xd6be89,
    greeting:'Hold this end, would you? The handle’s come off again.',
    turns:[
      ['At my machine there’s a moment when the cloth seems to feed itself. Is that what we mean by Will, or what you mean by—','I get water. Then I bring in wood.'],
      ['Aha. Water and earth. Fire for the stove, air for the draught. The four elements transmuted into—','Tea, if you’ll let me put the kettle on.'],
      ['The five senses become the wisdom of accomplishing action. Of the eight consciousnesses that leaves three to—','Mind your thumb.'],
      ['So the four wisdoms are present in an ordinary repair. Add the five Buddhas and the handle is, well, I’ve forgotten which—','It’s a bit of bent wire from the grocer’s.'],
      ['But surely there’s something miraculous in carrying water and gathering firewood, something beyond—','There is. I brought the whole bucket home without spilling any. First time this week.']
    ],
    choices:[['Offer a blessing','No thanks. Hold it level.'],['Pay for initiation','Keep it. The wire was free.'],['Ask about sacred work','Not today. It’s my turn to wash up.']],
    farewell:'Master Mu lives at the other end of Daven-Port. Tell him I’ve got his kettle. Actually, don’t.'
  },
  {
    id:'zen_master_mu',name:'Master Mu',model:'Mazu',district:'Far east Daven-Port',
    pos:{x:304,z:-98},accentHex:0xb6acda,
    greeting:'What did you bring here?',
    turns:[
      ['I keep looking for the one who wills. If I could catch him just before he has the thought, perhaps I’d find your Buddha sitting—','This mind is Buddha.'],
      ['That’s it! The eighth consciousness, the storehouse, becomes the great mirror. So when you say mind—','I say it to quiet a crying child.'],
      ['And when the child stops? When all eight consciousnesses have turned into the four wisdoms—','No mind. No Buddha.'],
      ['But earth, water, fire and air must have a ground. The five Buddhas must have a fifth, or a first, or—','Put your foot down.'],
      ['I’ve lost the thread entirely. If I put my foot down, which direction is the way of the Buddhas—','There. Where you let go of body and mind.']
    ],
    choices:[['Keep the first answer','The child’s crying again.'],['Keep the second answer','You’ve made another Buddha.'],['Send both to Coalbucket','Leave the fake Zen Masters on Disbar alone. Who was asking before you typed?']],
    farewell:'Joe Shoe is up at the northwest end of Law-Rence. Ask him which way you came.'
  }
];

export const zenMaster=(id:string)=>ZEN_MASTERS.find(m=>m.id===id);

export const ZEN_AFTERTHOUGHTS = [
  'I’ve walked three blocks and I still can’t tell whether that was an answer. Please let it have been an answer.',
  'I had the whole thing pinned together. Eight, four, five. Where in God’s name did I put the first pin?',
  'If I went back and asked more simply… Oh, Dillon. You’d only take longer.',
  'I understood every word separately. I’ve tried them in the order they came. I’ve tried them backwards.',
  'He paused. I was so grateful for that pause. I thought he was going to explain.',
  'Could somebody, just once, tell me which bit I’ve got wrong? I’ll unpick the lot if I have to.',
  'I’m rehearsing my reply to a man who’s no longer here. He’s still interrupting me.'
] as const;
