import type { OccultAspect, SaveState } from '../types/game';
import { RAP_FEUD_COMPLETE_STEP } from './rapFeudQuest';

// ============================================================================
// 1. THE FIVE OCCULT VOICES INSIDE DILLON'S HEAD
// ============================================================================

export interface OccultVoiceMeta {
  aspect: OccultAspect;
  label: string;
  color: string;
  tagline: string;
}

export const OCCULT_VOICE_META: Record<OccultAspect, OccultVoiceMeta> = {
  will: {
    aspect: 'will',
    label: 'WILL',
    color: '#ff9a62',
    tagline: 'Stubborn Thelemic Drive'
  },
  fluid: {
    aspect: 'fluid',
    label: 'FLUID',
    color: '#72c8ff',
    tagline: 'Empathetic Nocturnal Intuition'
  },
  fascination: {
    aspect: 'fascination',
    label: 'FASCINATION',
    color: '#c994ff',
    tagline: 'Obsessive Semiotic Pattern-Hunter'
  },
  matter: {
    aspect: 'matter',
    label: 'MATTER',
    color: '#7de6a3',
    tagline: 'Broke Pragmatism & Wet Boots'
  },
  silence: {
    aspect: 'silence',
    label: 'SILENCE',
    color: '#e6dcc8',
    tagline: 'Unhurried Harpocrates Stillness'
  }
};

export type VoiceContextTag =
  | 'andy_ryan'
  | 'billionaire'
  | 'noble'
  | 'bookstore'
  | 'produce'
  | 'musician'
  | 'sixxer'
  | 'myhat'
  | 'wanderer'
  | 'keeper';

export interface OccultVoiceInterjection {
  id: string;
  context: VoiceContextTag;
  aspect: OccultAspect;
  difficultyLabel: 'Trivial' | 'Easy' | 'Medium' | 'Challenging' | 'Heroic';
  threshold: number;
  successLine: string;
  failureLine: string;
}

export const OCCULT_VOICE_INTERJECTIONS: OccultVoiceInterjection[] = [
  {
    id: 'voice_andy_1',
    context: 'andy_ryan',
    aspect: 'fascination',
    difficultyLabel: 'Medium',
    threshold: 3,
    successLine:
      'Notice how Andy Ryan’s left eyelid twitches whenever he mentions Anny Rant’s railroad timetables. His entire philosophy collapses if you ask who built the public sewers under his bookstore.',
    failureLine:
      'Wait—maybe a 400-page monologue about pig-iron smelters really IS the secret to owning dry socks. No, stop, shake that off immediately.'
  },
  {
    id: 'voice_andy_2',
    context: 'andy_ryan',
    aspect: 'matter',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'Check your coat pockets before speaking. He can smell loose Canadian twenty-dollar bills through three layers of wet Spadina wool.',
    failureLine:
      'Your pocket math insists you can afford three bookstores and a small yacht. Your pocket math is catastrophically wrong.'
  },
  {
    id: 'voice_billionaire_1',
    context: 'billionaire',
    aspect: 'silence',
    difficultyLabel: 'Medium',
    threshold: 3,
    successLine:
      'Say nothing for three seconds. Watch how visibly nervous a billionaire becomes when nobody is applauding his keynote.',
    failureLine:
      'You accidentally nodded so enthusiastically at "disrupting rainfall" that he thinks you want an unpaid internship.'
  },
  {
    id: 'voice_billionaire_2',
    context: 'billionaire',
    aspect: 'matter',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'Look past the buzzwords to the burlap bullion sack by his loafers. Flatter his ego for thirty seconds, pocket the rent money, and leave with your soul mostly intact.',
    failureLine:
      'Wait—what if "exponential liquid-cooled bookstores" actually makes sense? No. That is just sleep deprivation talking.'
  },
  {
    id: 'voice_noble_1',
    context: 'noble',
    aspect: 'fluid',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'Every noble at Toronno’s outer edge is performing for an invisible gallery. Play along gently and their real generosity—or absurdity—spills straight out.',
    failureLine:
      'You almost bowed so low your wizard hat fell into a crimson puddle. Recover with dignity.'
  },
  {
    id: 'voice_noble_2',
    context: 'noble',
    aspect: 'fascination',
    difficultyLabel: 'Medium',
    threshold: 3,
    successLine:
      'Listen closely to the cadence. Every repeated phrase is a verbal sigil—a tiny charm keeping their era alive in Toronno’s endless night.',
    failureLine:
      'You got lost trying to map their title onto the Tree of Life and accidentally zoned out mid-sentence.'
  },
  {
    id: 'voice_bookstore_1',
    context: 'bookstore',
    aspect: 'will',
    difficultyLabel: 'Medium',
    threshold: 3,
    successLine:
      'Do not flinch at the faux-intellectual sneer. You know Liber 777 by heart while this doctor only skimmed the back blurb.',
    failureLine:
      'He pronounced "Derriereda" with such aggressive disdain that you briefly forgot how to spell your own first name.'
  },
  {
    id: 'voice_bookstore_2',
    context: 'bookstore',
    aspect: 'matter',
    difficultyLabel: 'Trivial',
    threshold: 1,
    successLine:
      'Cedar shelves, warm dust, and editions nobody else in Toronno reads. Someday your Spad-Aina shop will smell exactly like this—minus the condescension.',
    failureLine:
      'That $64 pamphlet has a slightly crooked spine. Buy it anyway? Your wallet is weeping quietly.'
  },
  {
    id: 'voice_produce_1',
    context: 'produce',
    aspect: 'matter',
    difficultyLabel: 'Trivial',
    threshold: 1,
    successLine:
      'She is lecturing you about late capitalism while charging $48 for an heirloom radish. Still, your legs feel noticeably lighter after real greens.',
    failureLine:
      'That glowing $110 artisanal tomato is clearly a priceless alchemical root of immortality. Definitely do not buy it. (Wait—maybe?)'
  },
  {
    id: 'voice_produce_2',
    context: 'produce',
    aspect: 'fluid',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'Beneath the bored sigh, she is just exhausted from standing under buzzing fluorescent bulbs at 3:33 AM. Keep it brief and polite.',
    failureLine:
      'You tried to make small talk about organic soil pH and got the sharpest eye-roll west of Spadina.'
  },
  {
    id: 'voice_musician_1',
    context: 'musician',
    aspect: 'fluid',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'Feel the tempo beneath the streetcar rumble—musicians hear the city’s hidden pulse long before the scholars write a footnote about it.',
    failureLine:
      'You attempted to nod on the beat and accidentally clapped on one and three.'
  },
  {
    id: 'voice_sixxer_1',
    context: 'sixxer',
    aspect: 'fascination',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'He talks big from The Citadel’s shadow, yet flinches the instant anyone mentions Kendrix the Wizard or real off-the-dome bars.',
    failureLine:
      'Wait—is an owl-shaped humidifier actually a rare ceremonial relic? No, Dillon, snap out of it.'
  },
  {
    id: 'voice_myhat_1',
    context: 'myhat',
    aspect: 'silence',
    difficultyLabel: 'Challenging',
    threshold: 4,
    successLine:
      'He remembers every single word you ever spoke to him—he is simply practicing serene comedic amnesia as a form of passive resistance.',
    failureLine:
      'Wait... HAVE you actually met him before? His polite confusion is so convincing you are beginning to doubt your own memory.'
  },
  {
    id: 'voice_wanderer_1',
    context: 'wanderer',
    aspect: 'fascination',
    difficultyLabel: 'Easy',
    threshold: 2,
    successLine:
      'Notice the tiny slip in their rambling theory—nearly every eccentric in Toronno is orbiting one of Crowley’s correspondences without realizing it.',
    failureLine:
      'Their pun-laden philosophy just tied a clean bowline knot around your short-term memory.'
  },
  {
    id: 'voice_keeper_1',
    context: 'keeper',
    aspect: 'will',
    difficultyLabel: 'Medium',
    threshold: 3,
    successLine:
      'Hold your posture steady. Keepers of the Thoth Arcana respect clarity of Will far more than rehearsed flattery.',
    failureLine:
      'Your soaked wizard brim dripped crimson rain right onto the marble threshold. Pretend it was an intentional libation.'
  }
];

function hashDeterministic(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pickOccultVoiceInterjection(
  context: VoiceContextTag,
  speakerKey: string,
  aspects: Record<OccultAspect, number>
): {
  voice: OccultVoiceMeta;
  difficultyLabel: OccultVoiceInterjection['difficultyLabel'];
  passed: boolean;
  text: string;
} {
  const pool = OCCULT_VOICE_INTERJECTIONS.filter((v) => v.context === context);
  const chosen =
    pool[hashDeterministic(`${context}:${speakerKey}`) % Math.max(1, pool.length)] ??
    OCCULT_VOICE_INTERJECTIONS[0];
  const score = aspects[chosen.aspect] ?? 0;
  const passed = score >= chosen.threshold;
  return {
    voice: OCCULT_VOICE_META[chosen.aspect],
    difficultyLabel: chosen.difficultyLabel,
    passed,
    text: passed ? chosen.successLine : chosen.failureLine
  };
}

// ============================================================================
// 2. THE OVERCOAT THOUGHT CABINET
// ============================================================================

export type ThoughtId =
  | 'thought_garment_dialectic'
  | 'thought_sixxer_skeptic'
  | 'thought_trickle_down_ascetic'
  | 'thought_organic_enlightenment'
  | 'thought_ghosts_lake_aleister'
  | 'thought_snooty_doctor_immunity'
  | 'thought_atlas_shrugged_resistance'
  | 'thought_velvet_passive_resistance';

export interface OvercoatThoughtSpec {
  id: ThoughtId;
  title: string;
  icon: string;
  accentColor: string;
  stepsRequired: number;
  researchProblem: string;
  internalizedSolution: string;
  effectSummary: string;
  aspectBonus: Partial<Record<OccultAspect, number>>;
  poultryBonusCad?: number;
  billionaireBonusCad?: number;
  rentDiscountCad?: number;
}

export const OVERCOAT_THOUGHTS: OvercoatThoughtSpec[] = [
  {
    id: 'thought_garment_dialectic',
    title: 'Garment-District Dialectic',
    icon: '🪡',
    accentColor: '#e87a8c',
    stepsRequired: 35,
    researchProblem:
      'You stitch pointed velvet wizard-overgarments for Foreman Malachi by day and hunt Qabalistic cards by night. Surely there is a unifying economic thesis hidden in those seams.',
    internalizedSolution:
      'Every thread in Toronno connects a labouring tailor to an invisible star. You negotiate street poultry rates with calm union poise (+$4 CAD per poultry sale, +1 Matter).',
    effectSummary: '+$4 CAD on poultry sales · +1 Matter',
    aspectBonus: { matter: 1 },
    poultryBonusCad: 4
  },
  {
    id: 'thought_atlas_shrugged_resistance',
    title: 'Atlas Shrugged Resistance',
    icon: '🧱',
    accentColor: '#ffae52',
    stepsRequired: 40,
    researchProblem:
      'Landlord Andy Ryan keeps threatening to resurrect Anny Rant and drop 1,168 pages of railroad philosophy on your head. How does an occult bookseller endure pure Objectivist bluster?',
    internalizedSolution:
      'You simply nod gently while calculating his municipal property-tax arrears in your head. Andy Ryan gets flustered and knocks $10 CAD off his recurring rent demands (+1 Will, -$10 rent).',
    effectSummary: '-$10 CAD on Spad-Aina rent · +1 Will',
    aspectBonus: { will: 1 },
    rentDiscountCad: 10
  },
  {
    id: 'thought_sixxer_skeptic',
    title: 'The 6ixxer Skeptic',
    icon: '🎤',
    accentColor: '#f5b841',
    stepsRequired: 35,
    researchProblem:
      'Why does a gloomy owl-obsessed rapper brood atop The Citadel while Hairy Magg effortlessly turns pure Thelemic gibberish into gold on Runes-Valles?',
    internalizedSolution:
      'Billboard altitude is inversely proportional to freestyle craft. Seeing straight through skyline bluster sharpens your eye for every illusion in Toronno (+1 Fascination).',
    effectSummary: '+1 Fascination · sharper insight against pretentious bluster',
    aspectBonus: { fascination: 1 }
  },
  {
    id: 'thought_trickle_down_ascetic',
    title: 'Trickle-Down Asceticism',
    icon: '💼',
    accentColor: '#ffd878',
    stepsRequired: 45,
    researchProblem:
      'Between six hyper-caffeinated tech barons and Lord Reginald Regent’s somber economics lectures, wealth in Toronno seems to trickle mostly sideways into burlap sacks.',
    internalizedSolution:
      'If you mirror a billionaire’s favorite buzzword back at him with deadpan sincerity, extra bills practically fall out of his vest (+$12 CAD bonus on Billionaire payouts, +1 Matter).',
    effectSummary: '+$12 CAD bonus on Billionaire payouts · +1 Matter',
    aspectBonus: { matter: 1 },
    billionaireBonusCad: 12
  },
  {
    id: 'thought_organic_enlightenment',
    title: 'Overpriced Organic Enlightenment',
    icon: '🥬',
    accentColor: '#7be396',
    stepsRequired: 30,
    researchProblem:
      'The produce clerks openly despise capitalism while charging $44 for biodynamic kale. Yet somehow your legs genuinely stop aching whenever you eat it.',
    internalizedSolution:
      'Accept the paradox with quiet grace: good greens are worth a mild sigh, and bitter irony digests surprisingly well (+1 Fluid).',
    effectSummary: '+1 Fluid · calmer stride through the crimson drizzle',
    aspectBonus: { fluid: 1 }
  },
  {
    id: 'thought_snooty_doctor_immunity',
    title: 'Snooty-Doctor Immunity',
    icon: '📚',
    accentColor: '#a896ff',
    stepsRequired: 35,
    researchProblem:
      'Every bookshop proprietor in Toronno boasts three bogus doctorates and treats Dillon like an illiterate turnip. Can you hold onto your dream of opening a kind bookshop?',
    internalizedSolution:
      'Yes! Let them posture behind their brass lamps; your future Spad-Aina shop will welcome soaked tailors with warm tea and zero arrogance (+1 Fascination, +1 Will).',
    effectSummary: '+1 Fascination · +1 Will',
    aspectBonus: { fascination: 1, will: 1 }
  },
  {
    id: 'thought_ghosts_lake_aleister',
    title: 'Ghosts of Lake Aleister',
    icon: '🌊',
    accentColor: '#72c8ff',
    stepsRequired: 40,
    researchProblem:
      'The shoreline waves lap with impossible rhythm while Barnaby’s line rests in the dark water and nobles pace the breakwaters. What is the lake waiting for?',
    internalizedSolution:
      'Lakes remember every card ever dropped and every vow spoken quietly by the pier. Listening without hurrying opens your ear to the deeper silence (+1 Silence, +1 Fluid).',
    effectSummary: '+1 Silence · +1 Fluid',
    aspectBonus: { silence: 1, fluid: 1 }
  },
  {
    id: 'thought_velvet_passive_resistance',
    title: 'Passive Resistance of the Velvet Hat',
    icon: '🕊️',
    accentColor: '#f2d194',
    stepsRequired: 40,
    researchProblem:
      'Myhat Mycandy vanished into golden ash and serenely pretended never to have met you. Could gentle non-cooperation really outlast Toronno’s endless night?',
    internalizedSolution:
      'By refusing to panic at sirens, rent threats, or billionaire timers, you claim sovereign quiet independence right under your pointed brim (+2 Silence).',
    effectSummary: '+2 Silence · unshakable nocturnal poise',
    aspectBonus: { silence: 2 }
  }
];

export const OVERCOAT_THOUGHT_BY_ID = new Map(OVERCOAT_THOUGHTS.map((t) => [t.id, t]));
export const MAX_EQUIPPED_THOUGHTS = 3;

// ============================================================================
// 3. BOLD GAMBITS (ONE-SHOT ASPECT CHECKS THAT FAIL FORWARD WITH COMEDY)
// ============================================================================

export interface BoldGambitSpec {
  context: VoiceContextTag;
  aspect: OccultAspect;
  buttonLabel: string;
  difficulty: number;
  successTitle: string;
  successText: string;
  successCash: number;
  successNourishment: number;
  failTitle: string;
  failText: string;
  failCash: number;
  failNourishment: number;
}

export const BOLD_GAMBIT_BY_CONTEXT: Record<VoiceContextTag, BoldGambitSpec> = {
  andy_ryan: {
    context: 'andy_ryan',
    aspect: 'will',
    buttonLabel: 'Attempt a Bold Objectivist Counter-Bluff',
    difficulty: 4,
    successTitle: 'GAMBIT SUCCEEDED — Free-Market Aikido!',
    successText:
      'You calmly quote Chapter 4 of his own lease back at him in an even louder baritone. Stunned by your "ruthless contractual self-interest," Andy Ryan begrudgingly hands you an $18 rebate.',
    successCash: 18,
    successNourishment: 0,
    failTitle: 'FAILED FORWARD — The Overcoat Spill!',
    failText:
      'You try to sound like a railroad magnate, trip over your hem, and scatter six obscure occult paperbacks across his boots. Horrified by the clutter, Andy shoves $10 into your palm just to make you pick them up and move along!',
    failCash: 10,
    failNourishment: 0
  },
  billionaire: {
    context: 'billionaire',
    aspect: 'silence',
    buttonLabel: 'Stare Blankly in Disruptive Silence',
    difficulty: 4,
    successTitle: 'GAMBIT SUCCEEDED — Unnerving Zen Leverage!',
    successText:
      'You say absolutely nothing for seven agonizing seconds. Convinced you are a stealth-mode angel investor evaluating his aura, he nervously slips $28 CAD from his bullion sack into your hand.',
    successCash: 28,
    successNourishment: 0,
    failTitle: 'FAILED FORWARD — Accidental Keynote Inspiration!',
    failText:
      'You blink loudly and sneeze into your velvet cuff. He gasps, calls it "a raw, unfiltered rejection of legacy respiratory norms," and tips you $14 CAD for the post material!',
    failCash: 14,
    failNourishment: 0
  },
  noble: {
    context: 'noble',
    aspect: 'fluid',
    buttonLabel: 'Deliver an Improvised Courtly Flourish',
    difficulty: 3,
    successTitle: 'GAMBIT SUCCEEDED — Peerless Etiquette!',
    successText:
      'Your damp Spadina bow somehow lands with Regency-era grace. Deeply flattered, the noble presses a crisp $22 CAD honorarium into your glove.',
    successCash: 22,
    successNourishment: 0,
    failTitle: 'FAILED FORWARD — Charming Wet-Hat Tumble!',
    failText:
      'Your pointed wizard hat slides right over your nose mid-bow. The noble laughs so warmly at your "refreshingly humble street pantomime" that they slip you $11 CAD and a boost of good spirits!',
    failCash: 11,
    failNourishment: 6
  },
  bookstore: {
    context: 'bookstore',
    aspect: 'fascination',
    buttonLabel: 'Drop an Obscure Liber 777 Footnote',
    difficulty: 3,
    successTitle: 'GAMBIT SUCCEEDED — Faux-Intellectual Checkmated!',
    successText:
      'You casually correct the doctor’s Hebrew gematria citation on the spot. Flushing bright crimson, the proprietor mutters "hmph—acceptable" and refunds you a $16 CAD scholar’s courtesy.',
    successCash: 16,
    successNourishment: 0,
    failTitle: 'FAILED FORWARD — Sympathetic Footnote Fumble!',
    failText:
      'You accidentally mix up Aleister Crowley with a 19th-century cheese merchant. The professor enjoys correcting you SO immensely that he hands you $9 CAD out of sheer smug delight!',
    failCash: 9,
    failNourishment: 4
  },
  produce: {
    context: 'produce',
    aspect: 'matter',
    buttonLabel: 'Sympathize With Their Anti-Capitalist Sigh',
    difficulty: 3,
    successTitle: 'GAMBIT SUCCEEDED — Organic Solidarity!',
    successText:
      'You agree that late-stage retail lighting is spiritual violence. Touched, the clerk slips you a free handful of crisp organic snap-peas and $10 CAD from the "broken-crate fund."',
    successCash: 10,
    successNourishment: 14,
    failTitle: 'FAILED FORWARD — Comically Confused Barter!',
    failText:
      'You accidentally praise "synergistic kale logistics." The clerk stares in deadpan horror, laughs despite themselves, and tosses you a bruised organic pear (+10 nourishment) to hush you up.',
    failCash: 0,
    failNourishment: 10
  },
  musician: {
    context: 'musician',
    aspect: 'fluid',
    buttonLabel: 'Hum a Nocturnal Counter-Melody',
    difficulty: 3,
    successTitle: 'GAMBIT SUCCEEDED — Pocket Locked In!',
    successText:
      'Your soft baritone hum locks cleanly into the streetcar rhythm. Grinning ear to ear, they toss you $15 CAD from their open guitar case ("for keeping the groove alive").',
    successCash: 15,
    successNourishment: 8,
    failTitle: 'FAILED FORWARD — Avant-Garde Dissonance!',
    failText:
      'Your note lands a full quarter-tone flat—and they immediately declare it "fearless post-tonal Toronno minimalism!" You earn $8 CAD and an oddly huge confidence boost!',
    failCash: 8,
    failNourishment: 6
  },
  sixxer: {
    context: 'sixxer',
    aspect: 'will',
    buttonLabel: 'Casually Ask About His Ghost-Scribes',
    difficulty: 4,
    successTitle: 'GAMBIT SUCCEEDED — Unbothered Swagger!',
    successText:
      '6ixxer stammers for five straight seconds trying to insist they are "aesthetic consultants," then tosses $20 CAD at you to change the subject immediately.',
    successCash: 20,
    successNourishment: 0,
    failTitle: 'FAILED FORWARD — Too Mild to Insult!',
    failText:
      'Your jab comes out so politely Canadian that 6ixxer thinks you complimented his velvet lighting and tips you $10 CAD for "recognizing greatness."',
    failCash: 10,
    failNourishment: 0
  },
  myhat: {
    context: 'myhat',
    aspect: 'silence',
    buttonLabel: 'Attempt Even Deeper Stillness Than the Oracle',
    difficulty: 5,
    successTitle: 'GAMBIT SUCCEEDED — Mutual Cosmic Stillness!',
    successText:
      'For ten serene seconds neither of you moves a muscle. Myhat smiles warmly, nods once, and your fatigue melts away completely (+18 nourishment).',
    successCash: 0,
    successNourishment: 18,
    failTitle: 'FAILED FORWARD — Loud Stomach Rumble!',
    failText:
      'Your stomach growls like a distant 501 streetcar during the silence. Myhat serenely pretends it was thunder from Lake Aleister and offers you a calming mint (+10 nourishment).',
    failCash: 0,
    failNourishment: 10
  },
  wanderer: {
    context: 'wanderer',
    aspect: 'fascination',
    buttonLabel: 'Tie Their Theory Directly to the Thoth Tarot',
    difficulty: 3,
    successTitle: 'GAMBIT SUCCEEDED — Sparkling Synthesis!',
    successText:
      'For once, a Toronno wanderer actually pauses in genuine admiration! They press $14 CAD and a warm nod into your sleeve.',
    successCash: 14,
    successNourishment: 5,
    failTitle: 'FAILED FORWARD — Hilariously Tangled Metaphor!',
    failText:
      'You accidentally connect Frayed, mesmeric eels, and Spadina streetcar transfers in one breathless run-on sentence. They are so amused they hand you $7 CAD for the free entertainment!',
    failCash: 7,
    failNourishment: 4
  },
  keeper: {
    context: 'keeper',
    aspect: 'will',
    buttonLabel: 'Speak With Quiet Adeptic Authority',
    difficulty: 3,
    successTitle: 'GAMBIT SUCCEEDED — True Will Recognized!',
    successText:
      'The candles flare steady gold as the Keeper inclines their head. You feel restored and pocket a $16 CAD sanctuary offering.',
    successCash: 16,
    successNourishment: 8,
    failTitle: 'FAILED FORWARD — Charming Novice Stumble!',
    failText:
      'Your solemn Enochian pronunciation squeaks slightly on the third syllable. The Keeper hides a fond smile and slips you $8 CAD + warm tea (+8 nourishment) for the earnest effort.',
    failCash: 8,
    failNourishment: 8
  }
};

export function computeBoldGambitChance(aspectScore: number, difficulty: number, nourishment: number): number {
  const nourishBonus = nourishment >= 65 ? 8 : nourishment <= 30 ? -6 : 0;
  const raw = 54 + (aspectScore - difficulty) * 11 + nourishBonus;
  return Math.max(22, Math.min(92, Math.round(raw)));
}

// ============================================================================
// 4. DYNAMIC "WORD ON THE STREET" RUMOR PROPAGATION
// ============================================================================

export function getDynamicWordOnTheStreet(state: SaveState): string[] {
  const rumors: string[] = [];

  if ((state.rapFeudStep ?? 0) >= RAP_FEUD_COMPLETE_STEP) {
    rumors.push(
      'Word on the 501 Queen streetcar: a soaked Spadina tailor ghost-managed Hairy Magg through seven straight rounds until 6ixxer the Drake actually conceded and handed over a legendary hip-hop grimoire!'
    );
    rumors.push(
      'Rumor on Y: 6ixxer the Drake canceled his Citadel roof set after Hairy Magg and some wizard-hat courier roasted his umbrella-holder seven times in a row.'
    );
  }
  if (state.dillonStoreRented) {
    rumors.push(
      'The faux-intellectual doctors at Toronno’s rival bookshops are furious: "That alarming upstart on Spad-Aina actually treats customers politely and doesn’t even sneer at them!"'
    );
    rumors.push(
      'Word on Spad-Aina: Dillon’s new bookshop window is glowing warm amber through the crimson rain, and Andy Ryan is still muttering about Anny Rant outside.'
    );
  }
  const billionaireWins = Object.values(state.billionaireCompletions ?? {}).reduce((a, b) => a + b, 0);
  if (billionaireWins > 0) {
    rumors.push(
      'Bay Street gossip: some deadpan garment-district tailor humoured a tech baron’s willpower lecture for thirty seconds and walked off with crisp CAD straight out of his bullion sack.'
    );
  }
  const completedNobles = state.completedNobleIds ?? [];
  if (completedNobles.includes('wanderer_count_tromped')) {
    rumors.push(
      'North-East Promenade chatter: Count Daniel Tromped is bragging "bigly" about giving a tailor a "tremendous $500 loan" that everyone knows he forgot to write down.'
    );
  }
  if (completedNobles.includes('wanderer_barron_oborma')) {
    rumors.push(
      'Word along the High Ridge: Barron O’Borma answered six consecutive occult questions with "Yes, we can!" and gifted a signed copy of "A Poisoned Land."'
    );
  }
  if (completedNobles.includes('wanderer_esquire_carver')) {
    rumors.push(
      'Harbourfront whisper: Esquire Johnny Carver is still beaming on the western boardwalk, telling passersby he misses his Banana plantation only a little.'
    );
  }
  const completedDirectors = state.completedDirectorIds ?? [];
  if (completedDirectors.length > 0) {
    rumors.push(
      'Rep-cinema gossip out west & east: eccentric French and Franco-Canadian directors inside Cinéma Obscura & Le Palace du Projectionniste Mouillé have been gifting rare cinema books to a soaked tailor by candlelight!'
    );
  }
  if ((state.myhatEncounterCount ?? 0) > 0) {
    rumors.push(
      'Strange street rumor: a barefoot oracle in brass spectacles keeps vanishing into golden dust around Toronno and politely pretending he has never met anyone before.'
    );
  }
  if ((state.seenMisadventureIds ?? []).includes('misadv_atlas_shrugged')) {
    rumors.push(
      'Spad-Aina comedy folklore: Andy Ryan dropped a 1,168-page hardcover of Atlas Shrugged onto a tailor’s wizard hat—and the tailor just dusted himself off and kept walking.'
    );
  }
  if ((state.ownedBookIds?.length ?? 0) >= 8) {
    rumors.push(
      'Alleyway gossip: a tailor’s velvet overcoat pockets are apparently defying Euclidean geometry, carrying an entire occult library without tearing a stitch.'
    );
  }
  if ((state.collectedCardIds?.length ?? 0) >= 10) {
    rumors.push(
      'Overheard near Queen’s Pentacle Park: the cobblestones hummed softly last night as someone climbed higher up the twenty-two Major Trumps.'
    );
  }

  return rumors;
}

// ============================================================================
// 5. COMICALLY NON-FATAL DETOURS & MISADVENTURES (0 PROGRESS LOST!)
// ============================================================================

export type MisadventureId =
  | 'misadv_atlas_shrugged'
  | 'misadv_cursed_tomato'
  | 'misadv_streetcar_stubborn'
  | 'misadv_two_towers_painting'
  | 'misadv_foucault_citation'
  | 'misadv_pigeon_statue'
  | 'misadv_tremendous_loan';

export interface MisadventureSpec {
  id: MisadventureId;
  badgeIcon: string;
  badgeName: string;
  headline: string;
  causeOfCatastrophe: string;
  narration: string;
  dillonAfterthought: string;
  isNonDeathParody?: boolean;
}

export const TORONNO_MISADVENTURES: MisadventureSpec[] = [
  {
    id: 'misadv_atlas_shrugged',
    badgeIcon: '🧱',
    badgeName: 'Survived Atlas Shrugged',
    headline: 'CRUSHED BY 1,168 PAGES OF OBJECTIVIST PROSE!',
    causeOfCatastrophe: 'Cause of Mild Catastrophe: Arguing Rent With Landlord Andy Ryan',
    narration:
      'In a dazzling display of free-market enthusiasm, Andy Ryan hurls a leather-bound brick of Atlas Shrugged directly onto your pointed wizard hat. For three glorious seconds, you become one with the Spad-Aina pavement while a 60-page radio monologue echoes in your ears.',
    dillonAfterthought:
      'Honestly, the prose weighed far more than the binding. Good thing velvet hats bounce back.'
  },
  {
    id: 'misadv_cursed_tomato',
    badgeIcon: '🍅',
    badgeName: 'Artisanal Tomato Survivor',
    headline: 'DEFEATED BY A $110 HEIRLOOM TOMATO!',
    causeOfCatastrophe: 'Cause of Mild Catastrophe: Purchasing Suspiciously Expensive Solanaceae',
    narration:
      'The clerk warned you—well, she sighed meaningfully while ringing up $110—yet you still bit straight into Toronno’s most aggressively organic tomato. Your spirit briefly leaves your body out of sheer sticker-shock indigestion.',
    dillonAfterthought:
      'Next time I stick to reasonably priced kale. Or literally anything that costs less than a month’s rent.'
  },
  {
    id: 'misadv_streetcar_stubborn',
    badgeIcon: '🚋',
    badgeName: '501 Fender-Bender Veteran',
    headline: 'OUT-STUBBORNED BY A 24-TON TORONNO STREETCAR!',
    causeOfCatastrophe: 'Cause of Mild Catastrophe: Playing Chicken With Transit Rail',
    narration:
      'Dillon bravely attempted to assert his sovereign True Will against a clanging crimson TTC streetcar. Physics, steel rails, and municipal schedules politely disagreed, nudging you sideways into a puddle with zero dignity remaining.',
    dillonAfterthought:
      'Crowley wrote "Every man and every woman is a star," not "Every tailor has right-of-way over the 501 Queen."'
  },
  {
    id: 'misadv_two_towers_painting',
    badgeIcon: '🎨',
    badgeName: 'Politely Survived an Oil Painting',
    headline: 'YOU DID NOT DIE — YOU SURVIVED AN AWKWARD ART GIFT!',
    causeOfCatastrophe: 'Non-Fatal Triumph: Declining Earl Hedge’s Painting With Pure Canadian Politeness',
    narration:
      'Most midnight wanderers perish from sheer second-hand awkwardness when an Earl cheerfully offers them a watercolour of two towers while glancing nervously at their shoes. You gracefully declined, sighed deeply, and lived to walk another block!',
    dillonAfterthought:
      'Not every dramatic detour requires a crater. Sometimes surviving a polite refusal is victory enough.',
    isNonDeathParody: true
  },
  {
    id: 'misadv_foucault_citation',
    badgeIcon: '🧐',
    badgeName: 'Fou-Coat Eye-Roll Survivor',
    headline: 'CRITICALLY WOUNDED BY UNSOLICITED CONDESCENSION!',
    causeOfCatastrophe: 'Cause of Mild Catastrophe: Questioning Retail Markup in Toronno',
    narration:
      'You dared raise a mild eyebrow at the price tag. In retaliation, the clerk unleashes a weaponized sigh backed by three misquoted French semioticians. Your ego collapses into a tiny damp origami crane on the linoleum.',
    dillonAfterthought:
      'Somehow I still want to shop here next week. Their shelf curation really is annoyingly good.'
  },
  {
    id: 'misadv_pigeon_statue',
    badgeIcon: '🕊️',
    badgeName: 'Mistaken for a Statue',
    headline: 'YOU DID NOT DIE — YOU ACHIEVED MUNICIPAL STILLNESS!',
    causeOfCatastrophe: 'Non-Fatal Triumph: Practicing Myhat Mycandy’s Passive Resistance Too Well',
    narration:
      'Absorbing Myhat Mycandy’s vague counsel on passive resistance, you stood so serenely unbothered in the crimson drizzle that three Toronno pigeons briefly petitioned City Hall to declare your wizard hat a heritage monument!',
    dillonAfterthought:
      'Honestly, being mistaken for a quiet statue beats another double shift at Foreman Malachi’s workshop.',
    isNonDeathParody: true
  },
  {
    id: 'misadv_tremendous_loan',
    badgeIcon: '📜',
    badgeName: 'Bigly Non-Loan Recipient',
    headline: 'YOU DID NOT DIE — YOU SURVIVED A TREMENDOUS "LOAN"!',
    causeOfCatastrophe: 'Non-Fatal Triumph: Buried Under Imaginary Promissory Notes',
    narration:
      'Count Daniel Tromped declared it "the most tremendous, bigly loan everyone knows about," flung $500 CAD straight into your coat, and forgot to draw up a single line of paperwork. You narrowly survived being crushed by pure boastful hot air!',
    dillonAfterthought:
      'Five hundred dollars richer and zero interest rate. Even Andy Ryan cannot argue with that.',
    isNonDeathParody: true
  }
];

export const TORONNO_MISADVENTURE_BY_ID = new Map(TORONNO_MISADVENTURES.map((m) => [m.id, m]));
