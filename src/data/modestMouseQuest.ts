import type { SecretQuestRewardBook } from './secretQuests';

export interface NamedQuestMouse {
  ratIdx: number;
  name: string;
  subtitle: string;
  isModestMouse: boolean;
  accentColor: string;
  openingLine: string;
  dillonAskLine: string;
  whereaboutsReply: string;
  followupReply: string;
  dillonReaction: string;
}

export const MODEST_MOUSE_QUEST_ID = 'secret_modest_mouse' as const;
export const MODEST_MOUSE_ENTITY_ID = 'secret_modest_mouse' as const;
export const MODEST_MOUSE_RAT_IDX = 34;

/**
 * 4 gossipy street mice that gain visible nameplates and full conversations once Dillon
 * accepts "The Modest Mouse" secret quest from Neil Old.
 */
export const QUEST_NAMED_MICE: NamedQuestMouse[] = [
  {
    ratIdx: 2,
    name: 'Bartholomew Squeak',
    subtitle: 'Curbside Crumb Archivist',
    isModestMouse: false,
    accentColor: '#e8bd68',
    openingLine:
      'Squeak! Easy with those wet wool boots, tailor! Yes, yes, I know why every tall human with a notebook is suddenly squinting at the gutters tonight.',
    dillonAskLine:
      'Excuse me, Bartholomew. The musicians told me to look for a famous "Modest Mouse" somewhere in Toronno. Have you seen it?',
    whereaboutsReply:
      'Ha! "Modest"?! Oh, that is rich. Everyone in the sewer union calls him that strictly out of irony! Last I heard, he was lecturing three pigeons about acoustic dynamics and insisting nobody walk downwind of his whiskers.',
    followupReply:
      'If you want to find him, keep an eye out for the loudest, most self-important rodent pacing the red bricks like he owns a recording studio. Follow the compass bearing if your eyes fail you, and brace your feelings.',
    dillonReaction:
      'A street mouse just told me to brace my feelings before meeting another mouse.'
  },
  {
    ratIdx: 9,
    name: 'Gwendolyn Whisker',
    subtitle: 'Nocturnal Gutter Critic',
    isModestMouse: false,
    accentColor: '#9ec5f0',
    openingLine:
      'Do not step on my tail, please. I was just admiring the reflection of the streetlamps in this crimson puddle.',
    dillonAskLine:
      'Sorry, Gwendolyn! I am trying to track down the "Modest Mouse" that Neil Old and the other musicians keep whispering about.',
    whereaboutsReply:
      'Oh, THAT little nightmare? Five minutes ago he scampered past me bragging that he single-handedly invented indie angst before humans even learned to tune a banjo! Not one ounce of humility in his entire three-inch spine.',
    followupReply:
      'He carries a ridiculously tiny ledger under one paw and insults anyone who interrupts his pacing. Ask Toby or Percival if you want more gossip, or follow your golden arrow straight to his ego.',
    dillonReaction:
      'Every mouse in downtown Toronno seems deeply exhausted by this one particular mouse.'
  },
  {
    ratIdx: 17,
    name: 'Percival Crumb',
    subtitle: 'Retired Bakery Scout',
    isModestMouse: false,
    accentColor: '#a6e3b5',
    openingLine:
      'Psst! Over here by the curbstone! You look like a fellow who has been sent on a wild rodent chase by nostalgic guitarists.',
    dillonAskLine:
      'You guessed it, Percival. Any idea where the "Modest Mouse" is hiding tonight?',
    whereaboutsReply:
      'Hiding? He NEVER hides! He wants an audience! Earlier he tried to charge two beetles a cover fee just to watch him chew an oat flake. Called himself "the last humble visionary of Toronno" while kicking wet grit into my eyes!',
    followupReply:
      'Honestly, if you talk to him, just let him finish bragging and he will probably throw one of his strange ancient blueprints at your boots just to prove he is smarter than humanity.',
    dillonReaction:
      'Wait, why would a rude mouse be carrying ancient blueprints in the rain?'
  },
  {
    ratIdx: 26,
    name: 'Toby Gutter-Squeak',
    subtitle: 'Late-Night Streetcar Dodger',
    isModestMouse: false,
    accentColor: '#f0a6c2',
    openingLine:
      'Hold it, human! Watch the rails, the 501 runs loud tonight. Wait, are you the tailor asking after the "Modest" one?',
    dillonAskLine:
      'I am! Everyone says he is somewhere out on these streets, and apparently nobody actually likes him.',
    whereaboutsReply:
      'Like him?! He spent twenty minutes telling a sleeping alley cat that cats are "derivative" and that mice secretly commissioned the entire planet anyway! I swear, if you find him, do not compliment his fur or he will never stop talking.',
    followupReply:
      'Check the golden wayfinder or listen for tiny condescending squeaks echoing down the cobblestones. You cannot miss the sheer arrogance.',
    dillonReaction:
      'Did Toby just say mice commissioned the entire planet? No, I definitely misheard that.'
  },
  {
    ratIdx: MODEST_MOUSE_RAT_IDX,
    name: 'The "Modest" Mouse',
    subtitle: 'Self-Proclaimed Genius of the Cobblestones',
    isModestMouse: true,
    accentColor: '#ff7c5c',
    openingLine:
      'OH, GREAT. Another lumbering two-legged tourist staring down at me with soggy boots and zero sense of personal space! Let me guess: those washed-up musicians sent you to bask in my humility, right? Well, I AM the most modest creature in Ontario, possibly the entire hemisphere, and frankly it is exhausting being this superior.',
    dillonAskLine:
      'Wait... YOU are the Modest Mouse?! You are not modest at all! You just insulted my boots in the very first sentence!',
    whereaboutsReply:
      'Excuse me?! Your boots look like two damp bread loaves and your sewing posture screams "amateur"! Listen, pal, I have floated on, I have dramatized whole parking lots, and I am ten times humbler than you could ever dream of being! Do you even KNOW who paid for this whole mudball you are stomping around on?!',
    followupReply:
      'Ugh, humans are SO dense! Fine! Take this copy of our Pan-Dimensional Commissioning Ledger, read how mice ordered Planet Earth as an organic supercomputer to calculate the Ultimate Question, and get out of my light before you ruin my silhouette! Shoo! Honestly, the nerve of some tailors!',
    dillonReaction:
      'That was without question the rudest, loudest, most insufferable mouse I have ever met, and it just threw a leather-bound cosmological blueprint at my shoelaces.'
  }
];

export const MUSICIAN_MODEST_MOUSE_HINTS: Record<
  string,
  { buttonLabel: string; reply: string; dillonNote: string }
> = {
  wanderer_hurry: {
    buttonLabel: 'Ask about the "Modest Mouse"',
    reply:
      'The Modest Mouse?! Oh yeah, I spotted that little guy tapping a rushed 4/4 beat near the gutters earlier! Talk to the named mice scurrying along the downtown streets, they all know where he is mouthing off. Word of warning: the name is completely misleading, that rodent has more ego than an arena tour.',
    dillonNote:
      'Hurry says the other street mice now have nameplates and know where the Modest Mouse is pacing.'
  },
  wanderer_glenn_ghoul: {
    buttonLabel: 'Ask about the "Modest Mouse"',
    reply:
      'Hmph! Dreadful little creature! Yesterday that so-called "Modest Mouse" squeaked straight over my humming in C minor and informed me that Bach was "a bit derivative"! Ask any of the named street mice along the red bricks, they are all complaining about him right now.',
    dillonNote:
      'Even Glenn Ghoul in two wool coats got heckled by this mouse.'
  },
  wanderer_the_workds: {
    buttonLabel: 'Ask about the "Modest Mouse"',
    reply:
      'Man, do NOT get me started on that tiny dude! Everybody calls him the Modest Mouse, right? He walked right past my puddle at 3:33 AM, critiqued my sunglasses, and bragged about ordering the whole planet like a custom studio rig. Chat up the named street mice around town and they will point you straight to him.',
    dillonNote:
      'Apparently the Modest Mouse has been insulting every musician in Toronno all night.'
  }
};

export const MODEST_MOUSE_REWARD_BOOK: SecretQuestRewardBook = {
  id: 'secret_book_modest_mouse_earth_computer',
  title: 'The Pan-Dimensional Mouse Ledger: Project Earth',
  subtitle: 'Procurement Specs for a Ten-Million-Year Organic Supercomputer to Compute the Ultimate Question',
  author: 'Slartibart-Squeak & The High Rodent Committee (Toronno Pirated Edition)',
  accentHex: '#ff7c5c',
  synopsis:
    'A shockingly thorough, leather-bound cosmological invoice proving that hyper-intelligent pan-dimensional mice commissioned Planet Earth as a giant biological computer to calculate the Ultimate Question to Life, the Universe, and Everything, only for Toronno’s endless 3:33 AM night and petty occult debates to stall the final readout indefinitely.',
  dillonMarginNote:
    'I got screamed at by a three-inch rodent for this book. Half of it is plumbing invoices for Norwegian fjords, and the other half argues that Crowley’s Gematria and 42 are running on the exact same dusty motherboard under Spadina.',
  crowleyQuotes: [
    {
      text: 'Every number is infinite; there is no difference.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:4'
    },
    {
      text: 'The Universe is the Practical Joke of the General at the Expense of the Particular, quoth FRATER PERDURABO, and laughed.',
      author: 'Aleister Crowley',
      source: 'The Book of Lies (Liber 333), Ch. 14 ("Onion-Peelings")'
    },
    {
      text: 'Do not seek to know the answer before you have endured the exact shape of the question.',
      author: 'Aleister Crowley (Paraphrase on Qabalistic Inquiry)',
      source: 'Magick in Theory and Practice, Notes on Method'
    }
  ],
  aspectBonus: { silence: 1, fascination: 1 }
};

export function getQuestNamedMouseByRatIdx(ratIdx: number): NamedQuestMouse | undefined {
  return QUEST_NAMED_MICE.find((m) => m.ratIdx === ratIdx);
}
