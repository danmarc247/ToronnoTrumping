// The story advances on leaving the hall. No beer, card or inventory check.
const walkHome = [
  'Eight men, nine glasses. I wonder what they give you if you stay to the end.',
  'Darron said there was something here for me. Then he got into an argument with a radiator.',
  'They keep a little brass key on a string behind the bar. I’ve yet to see a lock.',
  'There’s a D sewn into the lining of that spare coat. Admittedly that narrows it down very little.',
  'Maybe there’s something I can only get from the Toronno Thelema lot. Something they leave out of the books.',
  'The key opens the biscuit tin. Someone’s gone to the trouble of putting the ginger ones aside.',
  'They moved the meeting back half an hour. Funny. That’s exactly how much later the factory lets us out now.',
  'My usual chair used to wobble. Somebody’s folded a very small, very precise square of Liber AL under one leg.',
  'I came straight here with good news about my wages. I forgot to look for the secret altogether.',
  'They were halfway through the same ridiculous argument when I got there. I’d been looking forward to hearing how it ended.',
  'All this time I’ve been wondering what I’d get out of Toronno Thelema. Tonight I missed the streetcar and eight fools waited in the rain with me. Oh. Friendship.'
];
const afterwards = [
  'I’m taking ginger biscuits next time. Two packets. Dirron eats the corners off every one.',
  'Coalbucket asked what I saw in them. I said I’d introduce him. He went very quiet.',
  'We walked home arguing about the Moon. At my corner we stood and finished the argument under it.',
  'I know which one’s laughing now, even from the street.',
  'I’ve mended nine coat linings this winter. Funny how little I mind sewing for them.',
  'Ewk would hate the noise. I’ll save him the chair down the quiet end anyway.'
];
export function gatheringThought(visits:number){
  if(visits<1) return '';
  if(visits<=walkHome.length) return walkHome[visits-1];
  return visits%2===0 ? afterwards[((visits-12)/2)%afterwards.length] : '';
}
export function gatheringHint(visits:number){
  if(visits>=walkHome.length) return 'Someone has kept your chair free.';
  return [
    'There’s an extra glass on the table.',
    'A folded slip under the door reads “For Dillon”.',
    'One of the nine places has a little brass key beside it.',
    'The invitation says to come even if your pockets are empty.',
    'Something has been set aside for the tailor.',
    'Through the window you can see a tin with your initials on it.',
    'The hour on the invitation has been altered to suit your shift.',
    'Someone has hung a dry coat on your usual peg.',
    'An empty chair faces the door, where you like it.',
    'Eight voices are arguing about whose turn it is to walk you home.'
  ][Math.min(visits,9)];
}

const looseThreads=[
  'Ewk would ask for a citation. Fine. Page ninety… oh, I’ve been reading the beer mat.',
  'Coalbucket. Coal. Bucket. A vessel of earth full of yesterday’s sun. Someone write that down.',
  'Ewk, if a seam has two sides, which one’s the Middle Pillar? Where’s Ewk?',
  'Aleister. A stair. The stairs go up to the… no, I’ve lost it.',
  'My needle has an eye. Horus has an eye. That’s the whole shift explained.',
  'Ninety-three stitches to the inch. No, inches to the… hand me that pencil.'
];
const fragments=[
  'Ewk… the citation’s I, 3. I said star. I’m pointing at the ceiling because there’s a roof in the way.',
  'Coalbucket, write down the guess before you turn the card… oh. Beer mat.',
  'Hod. Mercury. Eight. Eight of you and I still have to spell it.',
  'Teth. Leo. Lust. Lovely word to say. Teth. You try.',
  'Aleph, the Fool, Air… somebody please open a window.',
  'Tiphareth. Six. The Sun. Why are there two of them in the beer?',
  'Daleth. Door. Venus. If she’s outside, for mercy’s sake let her in.',
  'Ayin means eye. One eye. Will somebody hold the other one still?',
  'Fortune. Jupiter. Kaph. I can do this all night. What was the question?',
  'Malkuth. Ten. The Kingdom. At present I’d settle for the corner stool.',
  'Samekh… Art… fire into water. That was my water.',
  'ABRAHADABRA. Eleven letters. Lend me a finger.'
];
const lastGlass=[
  'Ewk… I, 3. Stars. All of us. Even… yes, you too.',
  'Coalbucket… leave the card down. My guess first. Pencil…',
  'Hod… eight… Mercury. Eight of you. Nine with me. Oh.',
  'Teth… Teth… no, my teeth are fine. Leo.',
  'Aleph. Air. Window. Please.',
  'Six… one Sun… two glasses. I see.',
  'Daleth. Venus. Door… I’ll get it.',
  'Ayin… eye… I know. I’m winking.',
  'Kaph. Palm… my change was here.',
  'Ten. Kingdom… stool. Thank you.',
  'Art… Samekh… that was water once.',
  'Eleven… ABRAHADABRA… ten fingers. Help.'
];
export function looseSpeech(drinks:number,turn:number){
  const lines=drinks<9 ? looseThreads : drinks<12 ? fragments : lastGlass;
  return lines[turn%lines.length];
}
