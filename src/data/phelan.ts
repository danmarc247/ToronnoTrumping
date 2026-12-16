import type { BuildingSpec } from '../types/game';
import type { EdgyBookItem } from './shopsAndEvents';

export const KENNEL: BuildingSpec = {
  id:'guitar_kennel',name:"Phelan's Guitar Kennel",districtId:'scarborough_bluffs_overlook',
  torontoCounterpart:'East-end guitar repair shop',x:315,z:-144,width:12,depth:10,height:11,
  doorSide:'south',interiorTheme:'crypt',accentColor:'#efba81',musicMode:'indoor_traditional',
  purpose:'Repairs, restringing and a bowl of water for anyone who needs one.',
  ambientQuote:{text:'Please close the door. They know how to open it.',author:'Phelan',source:'Brass door plate'}
};

export const GUIDE: EdgyBookItem = {
  id:'book_phelan',title:"Phelan's Guide to Soothe Dogs with Guiltar Music",author:'Phelan the Failing Felon',
  publisher:'Three Damp Noses Press',topic:'Guiltar studies · Revised in pencil',chickenPrice:0,dollarDisplay:'Gift',aspects:{},
  synopsis:'First tune the dog. Sorry. Guitar. I have put the tea down somewhere in this chapter. Start on a low E unless he is already asleep, in which case that was the whole point and please go quietly. I had a diagram for the next bit but Bert has taken it into the garden.\n\nA minor is good for a wet Thursday. A major is also good. Thursday is not essential. For a very frightened dog sit on the floor with the instrument in its case. Read to him about the different sorts of spruce. Once I got as far as Sitka and we both fell asleep.\n\nAppendix. If nothing works, put your hand where he can smell it and wait until he decides what to do with it.',
  quote:{text:'The rest can last as many bars as he needs.',author:'Phelan',source:'An arrow pointing off the page'},
  dillonComment:'There is no music in this music book. He has spelt guitar with a little extra guilt. I like him very much. I think the last instruction might work on people.'
};

type Turn = readonly [speaker:'Dillon'|'Phelan'|'Dogs'|'Guitar',line:string];
export const sessions = {
  hello:[
    ['Dillon','93. Are you Phelan the Failing Felon?'],
    ['Phelan','93. That’s what it says on the old case. You can just call me Phelan. Mind the little fellow. He likes to carry a visitor’s foot in.'],
    ['Dogs','A damp nose lifts the hem of Dillon’s robe. Two other noses investigate the result.'],
    ['Phelan','I was trying to get a chord right. I’m rather glad you came in.']
  ],
  will:[
    ['Dillon','Do what thou wilt. I have spent twelve hours at a sewing machine doing precisely what somebody else wilt. Where was my True Will in all that?'],
    ['Phelan','I’d be very careful about answering that for you. Especially if I owned the machine.'],
    ['Dogs','Bert runs off with a length of binding. Phelan trades him his own shoelace.'],
    ['Phelan','Think of the star in Liber AL. Its course matters, but so do the bodies it moves among. A wage is a very real body. Hunger too.'],
    ['Dillon','So I ought to accept the conditions of my orbit?'],
    ['Phelan','Know them. A man who means to change his conditions needs a better account of them than the man who intends to leave them alone. How much sleep are you getting?']
  ],
  love:[
    ['Dillon','If love is union under will, what happens to the difference between the lover and the beloved?'],
    ['Phelan','Have you tried playing a unison on two strings? Tune them nearly alike and listen to that little beating.'],
    ['Guitar','Two notes wobble against each other. Phelan winces and turns a peg the wrong way.'],
    ['Dogs','Mabel howls a third note. It is the steadiest of the three.'],
    ['Phelan','When the beating stops you hear one note. Still two strings. It’s only an analogy. I worry when someone uses union as a reason the other person needn’t have a say.'],
    ['Dillon','I was going to say something very clever about 93. I should rather hear Mabel again.']
  ],
  record:[
    ['Dillon','In Magick, how do you distinguish a result from a coincidence you very much wanted?'],
    ['Phelan','Write the question down before the operation. Write what would count against it. Liber E asks for a record, and I put my bad nights in too.'],
    ['Dogs','A paw lands in the open ledger. Beside it Phelan writes “11.48, ink on Bert.”'],
    ['Dillon','In the card experiment in Liber E I enter the guess and the actual card side by side. I keep a third column for the days I never pick up the pack.'],
    ['Phelan','Ah, the third column. Here, have a look. Nearly every missed practice of mine comes after I’ve had a letter from home.']
  ],
  broken:[
    ['Dillon','That soundboard has teeth marks in it. Does it hurt to see your work undone?'],
    ['Phelan','Terribly. The cedar took me six months. I sat on the stairs and cried. Pip came and sat beside me with the missing bit in his mouth.'],
    ['Dogs','Pip presents a slightly shorter tuning peg.'],
    ['Phelan','Thank you, darling. I do wish you wouldn’t.'],
    ['Dillon','Will you give them up?'],
    ['Phelan','Oh, Dillon. No. I’ll put the hooks higher. Would you hold this end of the tape?']
  ],
  snow:[
    ['Dillon','What was home like?'],
    ['Phelan','Snow against the back door. Three dogs making six hundred tracks. You could see exactly where each one had changed his mind. I miss snow sometimes. That part of my life is over for good.'],
    ['Dogs','For once they stop. Mabel rests her chin on his knee.'],
    ['Dillon','I am sorry. May I sit here for a bit?'],
    ['Phelan','Please. You don’t have to find a meaning for it. I’m quite happy just to have you here.']
  ],
  music:[
    ['Dillon','Would you play me the song you were practising?'],
    ['Guitar','The first three notes are lovely. The fourth catches a fret and buzzes like a trapped fly.'],
    ['Phelan','Oh dear. That was meant to be the sea.'],
    ['Dogs','All three dogs hurtle towards the sound of the sea.'],
    ['Dillon','They recognised it.'],
    ['Phelan','You’re kind. I never get much better, but I look forward to this hour all day. Shall we try the sea once more?']
  ],
  gift:[
    ['Dillon','Could I copy down some of what you told me?'],
    ['Phelan','Have my book. It’s a terrible muddle. I left the spelling on the cover because it made the printer laugh and she’d had a very hard week.'],
    ['Dogs','Bert pushes a book across the floor with his nose. One corner is beautifully rounded.'],
    ['Dillon','I shall give it a proper place on my shelf. And I should like to come again, Phelan.'],
    ['Phelan','I’d like that too. Next time you can play the sea.']
  ]
} as const satisfies Record<string,readonly Turn[]>;
export type Session = keyof typeof sessions;
export const subjects: [Session,string][] = [
  ['will','True Will and wages'],['love','Love under will'],['record','Testing Magick'],
  ['broken','The broken guitar'],['music','Play me something'],['snow','Home and snow'],['gift','Ask for his notes']
];
