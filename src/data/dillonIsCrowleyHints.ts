/**
 * Subtle, hesitant, rare whispers across Toronno hinting that Dillon might be Aleister Crowley himself.
 * Only surfaces occasionally in NPC encounters; if Dillon tries to press the point, every NPC
 * immediately walks it back ("Ah no, it is nothing.").
 *
 * Also includes 8 Coalbucket-initiated Disbar threads that begin with austere Zen direct perception
 * before dropping an uneasy hint at the same rumor, then deflecting back to bare perception.
 */

export interface NpcCrowleyIdentityWhisper {
  id: string;
  /** Soft, hesitant slip the NPC lets drop occasionally */
  hesitantSlip: string;
  /** Follow-up button Dillon can click to press them */
  dillonProbeLabel: string;
  /** What Dillon actually asks */
  dillonProbeLine: string;
  /** The NPC's immediate nervous brush-off ("Ah no, it is nothing.") */
  npcBrushOff: string;
  /** Dillon's quiet lingering thought */
  dillonAfterthought: string;
}

export interface CoalbucketCrowleyRumorThread {
  id: string;
  triggerLabel: string;
  /** Coalbucket opens with austere Zen direct perception, then slips in the hesitant rumor */
  coalbucketOpener: string;
  /** Dillon tries to investigate */
  dillonInvestigateLabel: string;
  dillonInvestigateLine: string;
  /** Coalbucket abruptly pulls back to plain Zen deflection */
  coalbucketDeflection: string;
  /** Optional plain-English Disbar note */
  explanation: string;
}

export const NPC_CROWLEY_IDENTITY_WHISPERS: readonly NpcCrowleyIdentityWhisper[] = [
  {
    id: 'id_whisper_1',
    hesitantSlip: 'Funny... listening to you just now, maybe you know Crowley better than anyone.',
    dillonProbeLabel: 'Wait... why did you say I know him better than anyone?',
    dillonProbeLine: 'Hold on. What do you mean by "maybe you know Crowley better than anyone"? I just read old paperbacks.',
    npcBrushOff: 'Ah no, it is nothing. Forget I opened my mouth. Just the rain echoing weird in this alley.',
    dillonAfterthought: 'They looked down at my sleeves when they said that, then refused to meet my eyes.'
  },
  {
    id: 'id_whisper_2',
    hesitantSlip: 'Wait a second. Under this streetlamp... Crowley and you do not seem to be different.',
    dillonProbeLabel: 'Excuse me? What do you mean we are not different?',
    dillonProbeLine: 'Wait a minute. Stop. Why did you say Crowley and I do not seem to be different?',
    npcBrushOff: 'Ah no, it is nothing at all. Bad eyesight in the red fog. Move along, please.',
    dillonAfterthought: 'That did not sound like bad eyesight. That sounded like someone catching themselves too late.'
  },
  {
    id: 'id_whisper_3',
    hesitantSlip: 'Odd... you tapped the side of your notebook twice before speaking. He used to do that in Cairo, allegedly.',
    dillonProbeLabel: 'Ask who "he" is and why they are watching my hands',
    dillonProbeLine: 'Wait. Why would you compare how I tap a notebook to Aleister Crowley in Cairo?',
    npcBrushOff: 'Ah no, it is nothing. People tap notebooks all the time. I am tired, ignore me.',
    dillonAfterthought: 'I did not even realize I was tapping the cover twice.'
  },
  {
    id: 'id_whisper_4',
    hesitantSlip: 'Sometimes I wonder why you keep asking strangers what Crowley meant, when you already answer in his cadence...',
    dillonProbeLabel: 'Press them on what they mean about my cadence',
    dillonProbeLine: 'Hold on. Are you implying I sound like Crowley? Because I am literally just a guy from Spadina.',
    npcBrushOff: 'Ah no, it is nothing. Spadina, Hastings, Cefalu, what do I know. Never mind.',
    dillonAfterthought: 'They said "Hastings" under their breath like they expected me to flinch.'
  },
  {
    id: 'id_whisper_5',
    hesitantSlip: 'Do not take this the wrong way, Dillon, but have you checked your own handwriting against the 1909 Equinox plates?',
    dillonProbeLabel: 'Ask what is strange about my handwriting',
    dillonProbeLine: 'Wait. When have you ever seen my handwriting, and why bring up 1909?',
    npcBrushOff: 'Ah no, it is nothing. Probably just a standard fountain-pen slant. Let us drop it.',
    dillonAfterthought: 'I do not even own a fountain pen. I write in a stubby cedar pencil.'
  },
  {
    id: 'id_whisper_6',
    hesitantSlip: 'You walk through Toronno like a man inspecting a house he forgot he drew the blueprints for...',
    dillonProbeLabel: 'Ask if they think I built this strange night somehow',
    dillonProbeLine: 'Wait, what? Why would I have drawn the blueprints for any of this? Are you mixing me up with Crowley?',
    npcBrushOff: 'Ah no, it is nothing. Stupid figure of speech. Pay no attention to me.',
    dillonAfterthought: 'For one second I almost knew the name of the side lane behind them without checking the sign.'
  },
  {
    id: 'id_whisper_7',
    hesitantSlip: 'Half the folks in this ward whisper that "Dillon" is just a quieter pen name for the old Beast himself... though maybe that is silly.',
    dillonProbeLabel: 'Demand to know who is spreading that rumor',
    dillonProbeLine: 'Wait a second! People in Toronno think I am Aleister Crowley under an alias?! Who told you that?',
    npcBrushOff: 'Ah no, it is nothing. Idle 3 AM gossip. Nobody meant a word of it, forget I mentioned it.',
    dillonAfterthought: 'An alias would at least come with better boots and fewer imaginary sewing shifts.'
  },
  {
    id: 'id_whisper_8',
    hesitantSlip: 'Strange. You say you only want to run a quiet bookstore, yet every time you quote Liber AL you barely glance at the page.',
    dillonProbeLabel: 'Ask if they are hinting I wrote those pages myself',
    dillonProbeLine: 'Hang on. Are you trying to say I memorized it, or are you hinting something weirder about who I am?',
    npcBrushOff: 'Ah no, it is nothing. Good memory, that is all. Nothing to see here.',
    dillonAfterthought: 'Now that they mention it, why DO I remember the chapter numbers without checking?'
  },
  {
    id: 'id_whisper_9',
    hesitantSlip: 'For a moment I almost called you "Frater Perdurabo"... my tongue slipped, sorry.',
    dillonProbeLabel: 'Ask why on earth they almost called me Frater Perdurabo',
    dillonProbeLine: 'Wait! Stop right there! Why would you almost call me Frater Perdurabo?!',
    npcBrushOff: 'Ah no, it is nothing. Too many late lectures on Bloor. I mix up every coat in the dark.',
    dillonAfterthought: 'Nobody accidentally says "Frater Perdurabo" when they mean "Dillon".'
  },
  {
    id: 'id_whisper_10',
    hesitantSlip: 'You and Crowley both complain about bad coffee, bad critics, and sore feet in the exact same tone, you know...',
    dillonProbeLabel: 'Ask if they actually think Crowley and I are the same person',
    dillonProbeLine: 'Okay, be straight with me. Are you saying I remind you of him, or are you hinting we are not separate people?',
    npcBrushOff: 'Ah no, it is nothing. Just making conversation in the damp. Leave an old fool alone.',
    dillonAfterthought: 'Everybody in this city changes the subject the exact second I ask a direct question.'
  },
  {
    id: 'id_whisper_11',
    hesitantSlip: 'I could swear I saw your exact silhouette in an old plate from Boleskine... no, wait, that would be impossible.',
    dillonProbeLabel: 'Ask about the silhouette at Boleskine',
    dillonProbeLine: 'Hold everything. What plate from Boleskine? I have never left Lake Aleister.',
    npcBrushOff: 'Ah no, it is nothing. Dark coats all look alike by Loch Ness or Queen Street. Forget it.',
    dillonAfterthought: 'Why did the name Boleskine make my left shoulder ache like a drafty stone wall?'
  },
  {
    id: 'id_whisper_12',
    hesitantSlip: 'Maybe the reason the Tarot keeps answering you is that you are not a collector at all... maybe you are the author checking his proofs.',
    dillonProbeLabel: 'Press them: "Wait, what proofs?"',
    dillonProbeLine: 'Stop. Say that again slowly. Why would I be "the author checking his proofs"?',
    npcBrushOff: 'Ah no, it is nothing. I talk nonsense when the streetcars run late. Please forget I spoke.',
    dillonAfterthought: 'They backed two steps away after saying "checking his proofs."'
  },
  {
    id: 'id_whisper_13',
    hesitantSlip: 'You frown at the sky the exact way the old man did in 1945 when Hastings ran out of decent cigars...',
    dillonProbeLabel: 'Ask how they know how Crowley frowned in 1945',
    dillonProbeLine: 'Wait a second. How do you know how he frowned in 1945, and why are you looking at my face like that?',
    npcBrushOff: 'Ah no, it is nothing. Read it in a biography once. Probably imagined the whole resemblance.',
    dillonAfterthought: 'I was not even frowning at the sky. Wait. Actually, I was.'
  },
  {
    id: 'id_whisper_14',
    hesitantSlip: 'Sometimes I think you only keep asking "was Crowley a hypnotist?" so you do not have to ask whether he hypnotized himself into thinking he was Dillon.',
    dillonProbeLabel: 'Ask what in the world they just meant by that',
    dillonProbeLine: 'Whoa, slow down! Did you just suggest Crowley hypnotized himself into becoming me?!',
    npcBrushOff: 'Ah no, it is nothing. Pure midnight wordplay. Forget it completely, go buy a leek.',
    dillonAfterthought: 'That is going to sit in the back of my head for the next six blocks.'
  }
] as const;

export const COALBUCKET_CROWLEY_RUMOR_THREADS: readonly CoalbucketCrowleyRumorThread[] = [
  {
    id: 'cb_rumor_1',
    triggerLabel: 'coalbucket is typing something strange about Zen and mirrors…',
    coalbucketOpener:
      'Stop chasing correspondences for five seconds. Direct perception means: wet brick is wet brick, cold tea is cold tea, no hidden names behind anything. Although... funny how you keep acting like you only stumbled onto Crowley’s deck by accident. Everyone on Spadina whispers you know him a little too well, like a man reading his own old diary.',
    dillonInvestigateLabel: 'Wait... are you saying I AM Aleister Crowley?!',
    dillonInvestigateLine: 'Hold on, coalbucket! Did you just hint that I am Aleister Crowley reading my own diary?! Explain that!',
    coalbucketDeflection:
      'Ah no, it is nothing. Look at your wet shoes instead of inventing biographies. A reflection in a puddle is not a second person.',
    explanation:
      'coalbucket starts with austere Zen direct perception, lets slip the uncanny rumor that Dillon and Crowley are the same person, and immediately shuts down any investigation.'
  },
  {
    id: 'cb_rumor_2',
    triggerLabel: 'coalbucket wants to talk about "who is holding the teacup"…',
    coalbucketOpener:
      'Linji said: kill every concept you meet on the road, kill the Buddha, kill the patriarchs, just eat your rice when hungry. You keep building giant Qabalistic scaffolding to figure out who Crowley was. Maybe stop looking outside your coat for five seconds... you and Crowley do not seem to be different at all, honestly.',
    dillonInvestigateLabel: 'Stop! Why did you say Crowley and I are not different?',
    dillonInvestigateLine: 'Wait a second. Do you mean that in a Zen "all beings are one" way, or are you actually saying I am Crowley?',
    coalbucketDeflection:
      'Ah no, it is nothing. Do not turn a casual remark into a detective novel. Wash your mug and go outside.',
    explanation:
      'coalbucket blurs Zen non-duality with the literal Toronno rumor that Dillon is Crowley, then refuses to clarify.'
  },
  {
    id: 'cb_rumor_3',
    triggerLabel: 'coalbucket noticed something odd about your Disbar handle…',
    coalbucketOpener:
      'When you look directly at a tree without naming its genus, the mind settles immediately. No symbols, no Hebrew letters, no theatrical hats. Speaking of theatrical hats... why do half the ghosts in this city pause before calling you Dillon, like they almost used a much older English name from 1875?',
    dillonInvestigateLabel: 'Ask which 1875 name people are thinking of',
    dillonInvestigateLine: '1875?! That is the year Crowley was born! Are people telling you I am him?!',
    coalbucketDeflection:
      'Ah no, it is nothing. Just a stray date floating through bad Wi-Fi. Look at the lamp post in front of you and breathe.',
    explanation:
      '1875 is Aleister Crowley’s birth year. coalbucket drops it calmly in the middle of a Zen lecture, then acts like he never said it.'
  },
  {
    id: 'cb_rumor_4',
    triggerLabel: 'coalbucket has a quiet remark about "no self" and old books…',
    coalbucketOpener:
      'In direct perception there is no separate self hiding behind the eyeballs, only sound hearing sound and footsteps splashing in red rain. Which makes it mildly hilarious that you spend all night hunting down Crowley’s 78 cards as if someone else misplaced them. Maybe you know Crowley better than anyone, Dillon.',
    dillonInvestigateLabel: 'Press coalbucket: "Did I misplace them?!"',
    dillonInvestigateLine: 'Wait, what do you mean "as if someone else misplaced them"? Tell me straight what you heard!',
    coalbucketDeflection:
      'Ah no, it is nothing. Stop grabbing at smoke. The streetcar is clanging two blocks over; listen to that instead.',
    explanation:
      'coalbucket uses Buddhist "no-self" to slip in the hint that Dillon is the one who scattered the cards in the first place.'
  },
  {
    id: 'cb_rumor_5',
    triggerLabel: 'coalbucket is musing on "original face" before you were born…',
    coalbucketOpener:
      'Huineng asked: what was your original face before your parents were born? No Tarot card answers that. Just bare awareness, plain as a dry wooden bench. Still... if someone told me your original face had a shaved crown, a mountaineer’s boots, and a terrible habit of annotating margins in red ink, I would not exactly be shocked.',
    dillonInvestigateLabel: 'Wait... mountaineer boots and red ink?! Are you calling me Crowley?',
    dillonInvestigateLine: 'Hold on! Shaved crown, mountaineer boots, red margin ink — that is literally Aleister Crowley! What do you know?!',
    coalbucketDeflection:
      'Ah no, it is nothing. Forget the red ink. Look directly at the sidewalk without adding a single story.',
    explanation:
      'coalbucket pairs a classic Zen koan ("your original face") with unmistakable biographical details of Crowley, then immediately brushes it off.'
  },
  {
    id: 'cb_rumor_6',
    triggerLabel: 'coalbucket mentions your "hypnotist" obsession…',
    coalbucketOpener:
      'Direct seeing drops every theory on the spot. Is the rain wet? Yes. Does it need a treatise on animal magnetism? No. Funny though: you keep obsessing over whether Crowley was a hypnotist, and yet nobody in Toronno ever sees you and Crowley in the same room. Makes you wonder who put whom into a quiet Spadina trance.',
    dillonInvestigateLabel: 'Ask coalbucket if he thinks I am Crowley under self-hypnosis',
    dillonInvestigateLine: 'Wait a minute! Are you seriously saying Crowley put himself into a trance and woke up thinking he is Dillon?!',
    coalbucketDeflection:
      'Ah no, it is nothing. Too much late-night caffeine on my end. Put the phone down and look at a brick.',
    explanation:
      'coalbucket twists Dillon’s running doubt ("Was Crowley a hypnotist?") into a quiet hint that Dillon himself is Crowley.'
  },
  {
    id: 'cb_rumor_7',
    triggerLabel: 'coalbucket is lecturing on labels and signatures…',
    coalbucketOpener:
      'A label on a jar is not the honey inside. Call a broom "Path 32" and it still only sweeps dust. Even a name like "Dillon" is just a tiny sticker stuck over bare awareness... though I will admit, the way you sigh over secondhand occult books sounds suspiciously like an old magician trying to buy back his own library in disguise.',
    dillonInvestigateLabel: 'Ask if he thinks those books used to belong to me',
    dillonInvestigateLine: 'Wait... "buy back my own library in disguise"?! coalbucket, stop dodging and tell me what you mean!',
    coalbucketDeflection:
      'Ah no, it is nothing. Mere metaphor. Go buy a leek and stop interrogating your chat app.',
    explanation:
      'Even Dillon’s bookstore dream gets tied back to the quiet rumor that he is Crowley incognito.'
  },
  {
    id: 'cb_rumor_8',
    triggerLabel: 'coalbucket has one last dry remark about direct perception…',
    coalbucketOpener:
      'Look straight ahead. No gods, no beasts, no 666, no arcane titles: just lungs breathing cold air off Lake Aleister. That is the whole secret of Zen. Though between you and me, Dillon, if the whole city burns back into Tuesday the moment you finish your deck... maybe you are not just a student of Crowley after all.',
    dillonInvestigateLabel: 'Demand a straight answer from coalbucket',
    dillonInvestigateLine: 'Stop with the cryptic dots! If I am not just a student of Crowley, then WHO am I?!',
    coalbucketDeflection:
      'Ah no, it is nothing. Who is asking? Look at your thumb on the glass. That is enough for tonight.',
    explanation:
      'coalbucket caps the Zen sermon with a classic koan deflection ("Who is asking?") right after hinting Dillon is Crowley.'
  }
] as const;

/**
 * Deterministic, sparse check (~28% of encounters) so the eerie Crowley-identity slip
 * only surfaces occasionally and never feels forced or repetitive.
 */
export function getOccasionalCrowleyWhisper(
  entityId: string,
  encounterCount: number
): NpcCrowleyIdentityWhisper | null {
  let h = 2166136261;
  for (let i = 0; i < entityId.length; i++) {
    h ^= entityId.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const mix = ((h >>> 0) + encounterCount * 7) % 11;
  // Appears on 3 of every 11 slots (~27% of the time)
  if (mix !== 1 && mix !== 5 && mix !== 9) return null;
  const idx = ((h >>> 0) + encounterCount) % NPC_CROWLEY_IDENTITY_WHISPERS.length;
  return NPC_CROWLEY_IDENTITY_WHISPERS[idx];
}
