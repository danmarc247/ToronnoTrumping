import type { BuildingSpec } from '../types/game';
import { RIDDLES } from './greenParsley';
import { GUIDE } from './phelan';

export const GIFT_BOOKS = [RIDDLES, GUIDE];
export const CAVE: BuildingSpec = {
  id:'coalbucket_cave',name:"Coalbucket's Man Cave",districtId:'scarborough_bluffs_overlook',
  torontoCounterpart:'Detached house at the northeastern city limit',x:315,z:-288,
  width:12,depth:10,height:10,doorSide:'south',interiorTheme:'crypt',accentColor:'#a5afbe',
  musicMode:'indoor_traditional',purpose:'The office of a man who is always elsewhere.',
  ambientQuote:{text:'Always be winning!',author:'Coalbucket',source:'Desk sign'}
};
export const cities=['Bearlin','Moonish','Humbug','Funkfort'];
export const exhibits={
  beats:['Drum machine','Sixteen little lights and every one of them keeping better time than his advice.'],
  papers:['Reading pile','He has marked the same passage in six translations and ignored it in every language.'],
  seat:['Listening chair','A chair facing the sound of his own opinions. Naturally there is only one.'],
  sign:['Business notice',''],
  desk:['Computers & desk','Three monitors to tell me he is away. A slip of paper was already doing that splendidly.'],
  synth:['Synthesizers','He has labelled every knob “presence”. I have turned them all up and he is still absent.'],
  bottles:['Empty champagne','A row of small victories. I should hate to see what he drinks when he draws.'],
  books:['Zen library','A hundred volumes on non-attachment, each stamped PROPERTY OF COALBUCKET. I shall leave him to it.'],
  cards:['German Thoth deck','Der Narr. Die Hohepriesterin. Even in German I should know those colours anywhere. Crowley and Harris. At last, a thing in here worth sitting down for.'],
  hakuin:['Hakuin’s self-portrait','Hakuin has seen the state of this desk. That makes two of us who would like to leave.'],
  bodhi:['Bodhidharma','Nine years facing a wall, and Coalbucket has hung him opposite a synthesizer. A cruel tenth year.']
} as const;
export type Exhibit = keyof typeof exhibits;
export const reflections = {
  hemp_emporium:[
    'GreenParsley called me “bro”. I had just given him my full initiatory name.',
    'I went in to explain the infinite and very nearly bought four dollars’ worth of thread.',
    'He had two cups ready. I do hope someone else went in after me.'
  ],
  guitar_kennel:[
    'I like Phelan. He asked how much sleep I get, and then he actually waited.',
    'I can still hear that fourth note. I keep humming it wrong in exactly the way he did.',
    'Three dogs making six hundred tracks in the snow. I wish I could have seen that with him.'
  ],
  coalbucket_cave:[
    'I managed an entire visit to Coalbucket without once being interrupted by Coalbucket.',
    'He owns more champagne bottles than I own socks. I wonder which of us is winning.',
    'I should have straightened the German Thoth deck. One simply ought not to leave the Universe under a keyboard.'
  ]
};
export const caveMessage='Were you in my place, tailor? My chair is two inches lower and the Fool is facing due east. Excellent detective work, me. Next time bring biscuits.';
