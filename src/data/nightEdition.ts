import type { SaveState } from '../types/game';
import { PAYPHONE_SPOTS } from './toronnoFeatures';

type Story = [headline: string, report: string, eligible?: (s: SaveState) => boolean];
const cards = (n: number) => (s: SaveState) => s.collectedCardIds.length >= n;
export const stories: Story[] = [
  ['Sewing Crowley-Bookworm Solves Ancient Pointless Riddle!', 'A local stitcher has found the answer. Police are now looking for the question.', cards(1)],
  ['Sleeve Man Beats Fate at Cards!', 'Witnesses say he took one card and left. The other player was a large tree.', cards(2)],
  ['Local Tailor Puts Universe in Wrong Pocket!', 'The Universe has been recovered from a trouser lining. A streetcar transfer is still missing.', cards(1)],
  ['Needle Fiend Collects Trumps! Bridge Club in Uproar!', 'The club secretary has asked the fellow in the cape to put the extra suits away.', cards(4)],
  ['Seven Cards Up One Sleeve! Other Sleeve Still at Work!', 'Management reports that the left cuff has exceeded its quota without assistance.', cards(7)],
  ['Mystic Seen Counting to Ten Backwards!', 'The garment district prodigy declined to repeat the feat for our evening edition.', cards(11)],
  ['Twenty-Two Trumps! Man Still Takes Streetcar!', 'An expert in chariots was seen waiting in the rain with the rest of us.', cards(22)],
  ['Tree in Queen’s Park Fails to Obtain Permit!', 'An amateur botanist in evening dress insists its roots are at the top.', cards(22)],
  ['Great Work Interrupted by Fifty-Six Smaller Jobs!', 'A coat factory man recognised the arrangement at once.', cards(23)],
  ['Half a Deck! Full Investigation!', 'City accountants demand to know who authorised a fifth suit of unpaid errands.', cards(39)],
  ['Street Signs Develop Second Opinions!', 'A stooped scholar of hems walked round the block to check. The block denies it.', cards(48)],
  ['Fifty-Six Cards Found! Coat Pockets Seek Union!', 'The seams want shorter hours and a little give at the waist.', cards(56)],
  ['Entire Deck in One Coat! Lake Declines Comment!', 'The harbour correspondent has sent us three pages of waves.', cards(78)],
  ['Man Purchases Book! Threatens to Read It!', 'A Spadina intellectual has already opened the volume twice to smell the glue.', s=>s.ownedBookIds.length>0],
  ['Sewing Room Philosopher Opens Bookshop!', 'The proprietor was observed straightening a single volume for nearly an hour.', s=>!!s.dillonStoreRented],
  ['Shopkeeper Recommends Book! Won’t Part With Copy!', 'A new system of retail promises to keep the shelves full indefinitely.', s=>s.patchFlags?.shopChoice==='keep'],
  ['Cat Sits Still! Amateur Photographer Claims Credit!', 'The sitter demands payment in fish and first refusal on the negative.', s=>!!s.spottedCats?.length],
  ['Public Telephone Answers Back!', 'A caped pedestrian has heard a voice in the receiver. The company insists this is quite normal.', s=>!!s.answeredPayphoneIds?.length],
  ['Man Crosses City to Finish One Phone Call!', 'The exchange recommends a longer cord.', s=>!!s.patchFlags?.wireDone],
  ['Candle Enthusiast Suspected of Local Sunrise!', 'A gentleman with singed cuffs has been asked to confine his experiments to one bench.', s=>!!s.candlesLitForImmaculateLady],
  ['Wall Scribble Read in Full! Chalk Stocks Soar!', 'A short man with a lantern spent ten minutes examining a wall ordinarily admired by dogs.', s=>!!s.readMarginaliaIds?.length],
  ['Factory Sage Attends Secret Meeting! Everyone Invited!', 'Our undercover correspondent was offered a chair and asked to pass the biscuits.', s=>!!s.gatheringVisits],
  ['Dragon’s Tax Affairs Examined by Garment Worker!', 'A heated exchange ended when the auditor noticed the source of the heat.', s=>!!s.spokenNpcIds?.includes('npc_ignis')],
  ['Lantern Bearer Investigates Fishless Fishing!', 'A lengthy interview on the pier has produced no evidence of a hook.', s=>!!s.spokenNpcIds?.includes('npc_barnaby')],
  ['Man in Cape Mistaken for Moving Curtain!', 'A King Street theatre has apologised for raising him twice during the overture.'],
  ['Garment Hand Carries Lamp Outdoors! Moon Insulted!', 'The moon declined to appear for a photograph until the little fellow put it out.'],
  ['Midnight Pedestrian Spotted Reading Own Scandal!', 'He is said to be holding this very paper. Our reporter advises him to look behind it.'],
  ['Local Mystic Demands Correction!', 'Yesterday we called him a wizard of the sewing machine. His foreman says he is merely competent.']
];

// Prefer newly eligible stories, then cycle without repeating an issue in a round.
export function nextIssue(s: SaveState) {
  const f=s.patchFlags ??= {};
  const eligible=stories.map(([, ,test],i)=> !test || test(s) ? i : -1).filter(i=>i>=0);
  let seen=String(f.pressSeen ?? '').split(',').filter(Boolean).map(Number);
  let index=eligible.find(i=>!seen.includes(i));
  if(index===undefined) {
    index=eligible.find(i=>i!==seen.at(-1)) ?? eligible[0];
    seen=[];
  }
  f.pressSeen=[...seen,index].join(',');
  return index;
}

export const customers = [
  ['A streetcar conductor','Something I can finish between two stops. Preferably with a murder.','I’ll read the last page first. I’ve only got to Bathurst.','A timetable? Oh, I know that one. Pure fantasy.','You’re worse than the public library. At least they let it out.'],
  ['A retired medium','Have you anything by my late husband? He said he’d been writing.','That’s his punctuation all right. Always leaving things unfinished.','A blank notebook. Yes, that does sound like his second novel.','Very well. I’ll ask him for a signed copy tonight.'],
  ['A girl in a school cap','Something to make my elder brother disappear. Only till Thursday.','He’ll sit in his room reading it. That’s actually much better.','A tram ticket? He knows his way home, you know.','I understand. I’ve hidden all my good ones too.'],
  ['A night watchman','Something that will keep me awake without making me look behind me.','Could you wrap it with the face on the cover turned in?','A mirror? That’s precisely the direction I’m worried about.','I’ll watch it for you till six, if that helps.'],
  ['A damp gentleman','A book on the lake. I’ve already been through it once.','Dry land on the very first page. Splendid.','No, I’ve had quite enough of the abridged edition. I fell off it.','Fair enough. I’m still dripping on the floor.'],
  ['A dressmaker','I need a pattern for an invisible coat. Size forty.','Good paper. I can trace the outline of the silence.','A coat hanger? You’ve got one on it already!','You’ve sewn the pages together, haven’t you?']
] as const;
export const choices=['recommend','mistake','keep'] as const;

export function rememberedLine(s: SaveState, id: string, met: boolean) {
  const leads: Record<string,string>={
    npc_shiva_broker:'Never liquidate a billionaire after one visit! Let him cool off, go back and answer again. The dividends get better.',
    npc_ignis:'A billionaire hoards like a dragon. Go back when he’s ready to talk again. Keep passing his little tests and he’ll part with a book.',
    npc_quack:'Compulsive repetition can be profitable. Visit the same billionaire again after a rest. He pays you to listen to him. I charge.',
    npc_foreman:'See those little boxes with the lit windows? Read the paper in one. Apparently I employ a magician.',
    npc_barnaby:'Try the newsboxes on the pavement. The paper’s free, and it keeps the damp off a bench.',
    npc_vespera:'Look for the glowing newsboxes. My rats get the first edition. You can have the second.',
    npc_brenda:'Click one of those newspaper boxes before you believe a word of the gossip. Then believe even less.'
  };
  if (!met) return leads[id];
  if (s.patchFlags?.shopChoice==='keep') return 'I hear you opened a shop and refused to part with a book. I think I’d like shopping there.';
  if (s.patchFlags?.shopChoice==='mistake') return 'A customer of yours tried to explain your last recommendation to me. We had to sit down.';
  if (s.patchFlags?.shopChoice==='recommend') return 'Someone came by with a title you recommended. They’d written it on their sleeve.';
  if (s.patchFlags?.wireDone) return 'Did you ever find out who kept sending you from one telephone to the next?';
  if (s.patchFlags?.pressSeen) return 'I saw what they printed about you. I recognised the coat before I got to the second line.';
  if (s.dillonStoreRented) return 'So you got that little place on Spad-Aina after all. Have you put your name above the door?';
  return leads[id];
}

export const wires = [
  {from:'pp_spadina_dundas',to:'pp_harbourfront_pier',caller:'The coat check',lines:[
    ['I have a claim ticket sewn into a coat. The man who owns it is missing.','The pier attendant has the other half.','Has anybody looked inside the coat?'],
    ['I found the missing man. He’s the attendant. I’m the attendant.','I’ve been here since Tuesday waiting for someone to claim me.','Give yourself the coat. It’s cold down here.']]},
  {from:'pp_queen_bathurst',to:'pp_yonge_college',caller:'A very small voice',lines:[
    ['I’m cataloguing the silences between rings. I’m missing one.','Go to the college telephone. Listen very carefully.','How will I know which one it is?'],
    ['…','… There. Did you get it?','Yes. I think I’ll keep it.']]},
  {from:'pp_bay_adelaide',to:'pp_parliament_king',caller:'The municipal clock office',lines:[
    ['Someone has been borrowing the minute before midnight.','Our man at King has a confession to make.','I was rather hoping he’d take the last hour of my shift.'],
    ['It was me. I wanted another minute with my wife before the night tram.','She’s the conductor. She gave me a transfer for tomorrow.','I don’t think the city will miss a minute.']]}
];
export function wireAt(s:SaveState,id:string) {
  const f=s.patchFlags;
  const wire=wires.find(w=>f?.wireTarget ? w.to===f.wireTarget && id===w.to : w.from===id && !f?.['wire_'+w.from]);
  if(!wire) return;
  const ending=id===wire.to;
  const [line1,line2,dillonReply]=wire.lines[ending?1:0];
  const next=PAYPHONE_SPOTS.find(p=>p.id===wire.to)!;
  return {wire,ending,callerLabel:wire.caller,line1,line2,dillonReply,
    dillonAfterthought:ending?'The line goes quiet. This time I wait for the other person to hang up.':'Next call — '+next.label};
}
