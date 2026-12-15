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
  'Ewk. Ink. Ain Soph. One hand clapping in the lining.',
  'Coalbucket under Nuit. Black sun, brass handle. Io!',
  'Hod to Yesod by night car. Transfer at the veil.',
  'Buttonhole. Eye of Horus. The thread through the eye through the I.',
  'Aleph, ox, oxblood, red lining. Babalon.',
  'Tiphareth in the foam. Six little suns. Six.',
  'Daleth. Door. Darron. Darroneth.',
  'Ewk in the East. Enochian east. Eee.',
  'Thoth, moth, cloth. A wing in the ledger.',
  'Malkuth. Malt. The crown at the bottom of the glass.',
  'Samekh. Spindle. Spiral. The serpent round the bobbin.',
  'Abrahadabra. A hem, a hymn. Amen.'
];
const syllables=['IAO','Nuit','Ewk','Vau','Hadit','Coalbucket','Ayin','Shin','Ra-Hoor','AUM','Chokmah','Babalon'];
export function looseSpeech(drinks:number,turn:number){
  if(drinks<9) return looseThreads[turn%looseThreads.length];
  if(drinks<12) return fragments[turn%fragments.length];
  const i=turn%syllables.length;
  return syllables[i]+'… '+fragments[(turn*5+drinks)%fragments.length]+' '+syllables[(i+drinks+1)%syllables.length]+'.';
}
