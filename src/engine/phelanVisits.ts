import type { SaveState } from '../types/game';
import { GUIDE, sessions, type Session, type Turn } from '../data/phelan';
import { isReading, readingIds, readings, type Reading } from '../data/phelanReadings';

export type Topic = Reading | Session;
export const linesFor = (id:Topic):readonly Turn[] => isReading(id) ? readings[id][1] : sessions[id];
export const metPhelan = (s:SaveState) => s.patchFlags?.phelanMet === true || s.ownedBookIds.includes(GUIDE.id);
export const knowsKennel = (s:SaveState) => metPhelan(s) || s.patchFlags?.phelanInvited === true;
export const availableReadings = (s:SaveState) => readingIds.filter(id=>s.collectedCardIds.includes(id));
export const discussed = (s:SaveState,id:Reading) => s.patchFlags?.['phelanRead_'+id] === true;
export function bookmark(s:SaveState,id:Reading) {
  const page=Number(s.patchFlags?.['phelanPage_'+id]);
  return Number.isInteger(page) && page>0 && page<linesFor(id).length-1 ? page : 0;
}

const minute = 60_000;
const repeatDelay = 12 * minute;
export const friendlyThoughts = [
  'I’ve passed three guitar shops without going in. It’s Phelan I want to see. I wonder if he’s managed the fourth note yet.',
  'Phelan always lets me finish a sentence. Sometimes he even remembers the beginning. I should go and see my friend.',
  'I could take Phelan a clean copy of my notes. And something for the dogs. On reflection those ought to be two separate parcels.'
];

const musicChats = ['openMic','encore','duet'] as const;

export function startVisit(s:SaveState,now:number):Session {
  const met=metPhelan(s);
  const returning=s.patchFlags?.phelanLeft || (!s.patchFlags?.phelanMet && s.ownedBookIds.includes(GUIDE.id));
  const f=s.patchFlags ??= {};
  f.phelanMet=true;
  f.phelanNextAt=now+repeatDelay;
  f.phelanLastCard=availableReadings(s).at(-1) ?? '';
  if (!met) return 'hello';
  if (!f.phelanReferral && returning) return 'referral';
  if (f.phelanLeft && Math.random()<0.45) {
    const choices=musicChats.filter(key=>key!==f.phelanMusic);
    const key=choices[Math.floor(Math.random()*choices.length)];
    f.phelanMusic=key;
    f.phelanLeft=false;
    return key;
  }
  f.phelanLeft=false;
  return 'welcomeBack';
}

// A suggestion never changes the active quest. Coalesce cards from old saves
// into one thought and wait for an unoccupied moment outside.
export function nextPhelanThought(s:SaveState,now:number,started:number):string|undefined {
  if (!started || s.currentBuildingId || (s.phase!=='exploring_night' && s.phase!=='tree_awakened')) return;
  const f=s.patchFlags;
  const elapsed=now-started;
  if (elapsed<minute || now<Number(f?.visitQuietUntil||0)) return;
  if (!metPhelan(s)) {
    if (f?.phelanInvited || elapsed<4*minute || (!s.collectedCardIds.length && s.totalStepsInBlood<24)) return;
    (s.patchFlags ??= {}).phelanInvited=true;
    return 'My friend Phelan put his address on the back of his last letter. The Guitar Kennel, out east. After all that correspondence I really ought to go and introduce myself in person.';
  }
  const due=Number(f?.phelanNextAt)||started+repeatDelay;
  const latest=availableReadings(s).at(-1);
  const fresh=latest && latest!==f?.phelanLastCard && !discussed(s,latest);
  if (now<due && !(fresh && now>=due-repeatDelay+2*minute)) return;
  const flags=s.patchFlags ??= {};
  flags.phelanNextAt=now+repeatDelay;
  flags.phelanLastCard=latest ?? '';
  if (fresh) return readings[latest][0].split(' · ')[0]+'… Should I ask Phelan about it? I can see him clearing a little space on the bench already.';
  const i=Number(flags.phelanThought)||0;
  flags.phelanThought=(i+1)%friendlyThoughts.length;
  return friendlyThoughts[i%friendlyThoughts.length];
}
