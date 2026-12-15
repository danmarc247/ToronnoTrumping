import type {BuildingId} from '../types/game';

export const portraits = [
  {house:'velvet_salon', file:'0u0q047dnbxz.jpg', ratio:650/731,
   thought:'Crowley lowers his eyes and brings his fingertips together at the breast. I know how hard it is to hold two hands perfectly still.'},
  {house:'casa_loma', file:'548full-aleister-crowley.jpg', ratio:548/612,
   thought:'He’s sitting with the soles of his feet together, cupping a shining ball. Look at that grin. He’s caught the photographer in the reflection, I’ll bet.'},
  {house:'osgoode_hall', file:'aleister_crowley-1-12-11.webp', ratio:345/480,
   thought:'Crowley’s staring straight down the lens. Shaved head, patterned bow tie. I wonder who had the nerve to reach in and straighten it.'},
  {house:'philosopher_cloister', file:'Aleister_Crowley,_Golden_Dawn.jpg', ratio:800/1186,
   thought:'Crowley in Golden Dawn dress, holding a wand against his chest. That Egyptian headdress sits so neatly. I’d give half a shift to see the lining.'},
  {house:'st_james_nave', file:'GettyImages-89858062-5897d75a3df78caebc5cfc9d.jpg', ratio:1480/2000,
   thought:'The caption says 1902. Young Aleister has turned away from the lens, fingers at his mouth. That much fur would bury my good shears.'},
  {house:'miracle_chapel', file:'images.jpeg', ratio:395/506,
   thought:'I’ve seen this pose in The Equinox. Both fists against his cheeks, a book stood on end, that radiant triangle above his eyes. He knew how to stop a reader turning the page.'}
] as const;

export function portraitsFor(id:BuildingId, unlocked:boolean) {
  return portraits.filter(p=>unlocked ? id==='ordo_templi_orientis' : id===p.house);
}

// Each line is Dillon's own reading of the story. No invented Crowley quotations.
export const reflections = [
  'Edward Alexander Crowley. A perfectly serviceable name. Mind you, I’d sooner stitch Aleister into a collar. Fewer letters.',
  'He went to Cambridge and played chess. I should like to know how long he could bear to sit still on somebody else’s move.',
  'When I was small I thought a poet wrote a book and that was that. Aleister seems to have taken out a subscription to the printing press.',
  'He climbed mountains for pleasure. I’ve just come up the stairs and I’m considering a chair.',
  'A rope on a mountain is only as good as the fellow at the other end. I wonder whom he trusted.',
  'One of his names was Perdurabo. I shall endure. That would look handsome over the time clock.',
  'He joined the Golden Dawn in 1898. I wonder whether the new boy had to put the chairs away.',
  'A secret order must be splendid business for a tailor. Everybody needs a robe and nobody can borrow one.',
  'The leopard skin bothers me. Somewhere under all that ceremony there was once an excellent cat.',
  'I keep trying to guess the weight of the cloth. Even here I can’t get the factory out of my hands.',
  'Boleskine House looked over Loch Ness. Give a man a lake and a quiet room and see what he manages to summon.',
  'He and Rose went to Egypt. People tell that story so quickly they sometimes leave Rose behind.',
  'Cairo, April 1904. Three afternoons for The Book of the Law. I’ve spent longer than that on one difficult sleeve.',
  'He said the voice called itself Aiwass. I wonder if he looked over his shoulder. I just did.',
  'One hour each afternoon, he said. Whatever I think of the message, I envy the working hours.',
  'Thelema means will. Mine goes missing every morning between the alarm and the first streetcar.',
  'Would I still sew if I’d found my true will? I think I’d make one beautiful coat a year.',
  'The Equinox. A splendid title for a journal. Twice a year the sky reminds you of your deadline.',
  'He put ritual on the London stage. Somewhere a stagehand had to learn precisely when to let in the gods.',
  'Seven Rites of Eleusis. I’d have bought a ticket for the violin alone.',
  'Leila Waddell played the violin. I wish these frames could give me four bars of what she played.',
  'Ordo Templi Orientis. I practised saying it outside. Naturally there’s nobody here to hear me.',
  'A whole order of people and nobody thought to leave a kettle.',
  'Crowley took the name Baphomet in the Order. I wouldn’t fancy signing for a parcel under that name.',
  'The Abbey of Thelema was in Cefalù. I imagine the salt air coming in under the shutters.',
  'There were paintings on the walls in Sicily, too. I doubt anybody there had to look at six copies of their landlord.',
  'Mussolini had him expelled from Italy. A very large country to be shown out of.',
  'He wrote about yoga. I tried sitting like that once. My left foot came back to me during supper.',
  'He called his autobiography a confession. I keep my own in a drawer with the receipts.',
  'Frieda Harris painted the Thoth cards. Every time I look at one I find another line I couldn’t draw.',
  'Seventy-eight paintings. I’d like to put her name up in here as well.',
  'I’ve held all twenty-two trumps. Somewhere Frieda stood in front of twenty-two blank spaces and began.',
  'He wrote The Book of Thoth. I’d like the book of all the arguments they had over the colours.',
  'Aleister ended his days in Hastings. There’s the sea again. Funny how often I end up thinking about water.',
  'Do you suppose Coalbucket would recognise the young one? I almost walked past him.',
  'I’ve spent five minutes looking at his face and another ten at the cut of his lapel. There’s my vocation settled.',
  'There’s a man in every photograph and no one in this room. I feel I ought to knock before I leave.',
  'Do you hear that, Dillon? That’s the sound of absolutely nobody asking you to do overtime.',
  'I came in here with a question. I seem to have worn it down to a very comfortable silence.',
  'Right, Aleister. One more look. Then I’m going home. Yes, I said that last time.'
];

export function newReflectionDeck() {
  let deck:string[]=[];
  let previous='';
  return () => {
    if (!deck.length) {
      deck=[...reflections];
      for(let i=deck.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [deck[i],deck[j]]=[deck[j],deck[i]];
      }
      if(deck[deck.length-1]===previous) deck.reverse();
    }
    previous=deck.pop()!;
    return previous;
  };
}
