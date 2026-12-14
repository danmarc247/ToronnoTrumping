import { EXTRA_CROWLEY_HYPNOTIST_DOUBTS } from './dillonHypnotismMusings';

export interface HypnotistQuestionVariant {
  id: string;
  question: string;
  evidenceFor: string;
  evidenceAgainst: string;
  unresolvedClosing: string;
}

export const CROWLEY_HYPNOTIST_QUESTIONS: HypnotistQuestionVariant[] = [
  {
    id: 'hyp_q_01',
    question:
      'Was Aleister Crowley, underneath all the Egyptian robes and Hebrew ink, just a very theatrical hypnotist?',
    evidenceFor:
      'Liber O prescribes rhythmic incantation, fixed visualization, and the Assumption of God-Forms until normal waking identity yields.',
    evidenceAgainst:
      'In Book 4 Part I, Crowley explicitly scorns "the dull trance of the hypnotic subject" and demands razor-sharp lucidity.',
    unresolvedClosing:
      'And yet, three puddles past Spadina, I still cannot tell which side of that comma he stood on.'
  },
  {
    id: 'hyp_q_02',
    question:
      'If you strip the incense off Liber E, are you basically staring at James Braid-Knot’s 1843 eye-fixation experiments with fancier sandals?',
    evidenceFor:
      'Dharana—locking attention onto a single painted triangle or silver dot—looks suspiciously like Braid-Knot’s "monoideism."',
    evidenceAgainst:
      'Liber E warns the student to test every vision skeptically and assume no theory, whereas Braid-Knot wanted clinical sleep.',
    unresolvedClosing:
      'So I am right back where I started, staring at a red streetlight and blinking like an amateur.'
  },
  {
    id: 'hyp_q_03',
    question:
      'Did Crowley smuggle Baron du Pot-Kettle’s animal magnetism into the twentieth century wearing a Phrygian cap?',
    evidenceFor:
      'He praised du Pot-Kettle’s La Magie Dévoilée and treated magnetic fascination, charcoal mirrors, and charged lamens as genuine forces.',
    evidenceAgainst:
      'Magick in Theory and Practice subordinates every magnetic current to the magician’s sovereign True Will, never passive rapport.',
    unresolvedClosing:
      'Which leaves me nodding respectfully at both arguments and deciding absolutely nothing.'
  },
  {
    id: 'hyp_q_04',
    question:
      'Was Aiwass a discarnate Praeterhuman Intelligence in Cairo, or was Rose Kelly simply the finest somnambulistic subject since Puysé-Gourd—wait, am I asking whether Crowley was a hypnotist again?',
    evidenceFor:
      'Rose Kelly entered trance states in March 1904 (leading to the April 8–10 dictation) and gave precise answers about Horus and the Stele of Revealing that startled Crowley himself.',
    evidenceAgainst:
      'Liber AL vel Legis gave corrections Crowley initially disliked, including I:57—"Tzaddi is not the Star"—breaking his own Hermetic expectations.',
    unresolvedClosing:
      'I swear I meant to think about rent tonight, yet here I am still refusing to settle Cairo.'
  },
  {
    id: 'hyp_q_05',
    question:
      'At the end of the day, was the Great Beast secretly a Mesmerist running a one-man baquet out of Boleskine?',
    evidenceFor:
      'Franz Anton Mesmer-Eyes spoke of a universal fluid directed by crisis and gesture, and Crowley constantly worked with "Od" and Astral Light.',
    evidenceAgainst:
      'Mesmerism cured nerves through a physician’s magnetic passes; A∴A∴ insists no master can bestow illumination on a passive patient.',
    unresolvedClosing:
      'No closer to an answer than last Tuesday behind the bobbin rack.'
  },
  {
    id: 'hyp_q_06',
    question:
      'Could Mantra-Yoga in Liber Astarte just be self-hypnosis sung in Sanskrit until the prefrontal cortex taps out?',
    evidenceFor:
      'Repeating "Aum Mani Padme Hum" or "Abrahadabra" ten thousand times narrows consciousness through sheer acoustic rhythm.',
    evidenceAgainst:
      'Crowley’s Liber ABA frames the mantra as a weapon to shatter mechanical daydreaming and wake the silent Watcher.',
    unresolvedClosing:
      'Honestly, even humming on the Spadina streetcar leaves me split fifty-fifty on the whole affair.'
  },
  {
    id: 'hyp_q_07',
    question:
      'When Crowley fixed someone with "the Beast’s gaze" across a London drawing room, was that Initiation or textbook parlor fascination?',
    evidenceFor:
      'Contemporary witnesses recorded him demonstrating ocular fascination, pulse-control, and cataleptic suggestion at private salons.',
    evidenceAgainst:
      'He publicly mocked stage mesmerists and insisted true Magick acts upon the whole universe in conformity with Will, not party tricks.',
    unresolvedClosing:
      'Still, whenever a Velvet Salon lamp flickers, the question walks right back into my boots.'
  },
  {
    id: 'hyp_q_08',
    question:
      'Was "The Method of Science, the Aim of Religion" a genuine empirical shield against hypnosis, or the neatest hypnotic framing ever printed on rag paper?',
    evidenceFor:
      'Telling a student to keep an "objective" magical diary can itself act like a post-hypnotic suggestion to take visions seriously.',
    evidenceAgainst:
      'The A∴A∴ grading system ruthlessly rejects unverifiable raptures, demanding falsifiable tests of clairvoyance and astral travel.',
    unresolvedClosing:
      'I suppose I could log my indecision in a notebook, though that wouldn’t settle it either.'
  },
  {
    id: 'hyp_q_09',
    question:
      'Did Émile Coué and Aleister Crowley basically sell the same Nancy-school autosuggestion, except Coué wore a pharmacist’s coat and Crowley wore horns?',
    evidenceFor:
      'Both relied on repetitive verbal formulas spoken with calm conviction to reprogram unconscious habits and bodily states.',
    evidenceAgainst:
      'Crowley lampooned Coué’s "every day in every way" optimism as bourgeois self-soothing designed to avoid the Abyss.',
    unresolvedClosing:
      'Yet the two portraits keep swapping frames in my head, and I never quite hang either one straight.'
  },
  {
    id: 'hyp_q_10',
    question:
      'When Hippolyte Bern-Hum declared "There is no hypnotism, there is only suggestion," was he accidentally summarizing half of Liber ABA?',
    evidenceFor:
      'Crowley defined Magick in Liber ABA as "the Science and Art of causing Change to occur in conformity with Will," and suggestion is visibly one lever of change.',
    evidenceAgainst:
      'Qabalistic correspondences in Liber 777 claim an objective cosmic grammar—Atu XI Lust, Atu VIII Adjustment—beyond social suggestion.',
    unresolvedClosing:
      'Which leaves me suspended neatly between Nancy and Chokmah with wet ankles.'
  },
  {
    id: 'hyp_q_11',
    question:
      'Is building the Body of Light in Liber O true astral projection, or just guided self-hypnosis performed standing up in a dark room?',
    evidenceFor:
      'Closing the eyes, imagining a twin figure, and stepping consciousness into it mirrors classical waking-trance induction.',
    evidenceAgainst:
      'Liber O demands verifiable astral encounters—testing spirits by Hebrew Divine Names and geometric seals you did not invent.',
    unresolvedClosing:
      'Every time I try to close that file, it gently flips itself open to page one.'
  },
  {
    id: 'hyp_q_12',
    question:
      'Did Crowley ever genuinely leave Jean-Martin Char-Coat’s Salpêtrière behind, or did he just rename lethargy, catalepsy, and somnambulism in Sanskrit?',
    evidenceFor:
      'Char-Coat’s three hypnotic stages show uncanny overlap with novices collapsing into stupor during prolonged Asana and Pranayama.',
    evidenceAgainst:
      'Crowley diagnosed catalepsy and limp stupor as beginners’ failures, urging students to hold rigid awareness without swooning.',
    unresolvedClosing:
      'And somehow both diagnoses feel painfully plausible while I’m trudging past Queen West.'
  },
  {
    id: 'hyp_q_13',
    question:
      'Wait—was Liber Jugorum an anti-hypnotic wakefulness drill, or behavioral conditioning straight out of a Victorian hypnotist’s clinic?',
    evidenceFor:
      'Cutting your own arm with a razor whenever you slip into a forbidden word burns a conditioned reflex straight into the nervous system.',
    evidenceAgainst:
      'Hypnotism surrenders critical judgment to an operator, whereas Liber Jugorum forces relentless self-observation twenty-four hours a day.',
    unresolvedClosing:
      'I’ve chewed on that paradox for six blocks and still wouldn’t bet a raw drumstick on either verdict.'
  },
  {
    id: 'hyp_q_14',
    question:
      'Did Crowley treat Eliphas Lévi’s Astral Light as a real metaphysical ether, or as a polite nineteenth-century euphemism for hypnotic trance?',
    evidenceFor:
      'Lévi himself called the Astral Light the magnetic medium behind table-turning, somnambulism, and enchanted mirrors.',
    evidenceAgainst:
      'In Magick in Theory and Practice, Crowley treats the Astral Light as an objective subtle substance governed by strict Hermetic law.',
    unresolvedClosing:
      'Which leaves the question hovering politely in the mist like a lamp nobody dares snuff out.'
  },
  {
    id: 'hyp_q_15',
    question:
      'Are the four daily adorations of Liber Resh meant to break mechanical trance, or are they an alarm-clock hypnosis tuned to the sun?',
    evidenceFor:
      'Halting at dawn, noon, sunset, and midnight to intone fixed solar verses entrains mood and breath like a lifelong post-hypnotic cue.',
    evidenceAgainst:
      'Facing the actual sun four times a day yanks you out of private fantasy and anchors True Will to physical astronomy.',
    unresolvedClosing:
      'And even at midnight on Yonge Street, I still haven’t ruled for the defense or the prosecution.'
  },
  {
    id: 'hyp_q_16',
    question:
      'Could you call Crowley’s Pranayama breathing tables an occult physiology, or was he intentionally using CO2 alteration to tip pupils into trance?',
    evidenceFor:
      'Counting inhalations, retentions, and exhalations until sweat breaks out reliably alters blood chemistry and perceptual stillness.',
    evidenceAgainst:
      'Liber E records pulse, dizziness, and time-lags clinically so the practitioner learns to remain lucid through bodily storms.',
    unresolvedClosing:
      'So I keep breathing in for four, holding for eight, and arriving at no conclusion whatsoever.'
  },
  {
    id: 'hyp_q_17',
    question:
      'When Crowley stood in silence as Harpocrates—the Babe in the Egg of Blue—was that mystic negation, or the classic hypnotist’s pause before command?',
    evidenceFor:
      'Suppressing stray speech and motion creates an expectant vacuum where the tiniest symbolic gesture hits like thunder.',
    evidenceAgainst:
      'Harpocrates in Atu 0 The Fool represents primordial silence prior to every command, refusing to suggest anything to anyone.',
    unresolvedClosing:
      'Even the Lord of Silence refuses to nod yes or no when I ask him on Spadina.'
  },
  {
    id: 'hyp_q_18',
    question:
      'In the Algerian desert of Liber 418, were Crowley and Victor Neuburg scrying the thirty Aethyrs, or accidentally hypnotizing each other with Enochian rhythms?',
    evidenceFor:
      'Chanting alien Enochian Calls under Saharan glare for hours produces textbook shared absorption and visionary contagion.',
    evidenceAgainst:
      'The resulting visions in The Vision and the Voice carry coherent Qabalistic geometry and unsparing self-critique far beyond whimsy.',
    unresolvedClosing:
      'Honestly, if Bou Saâda couldn’t settle it, a cold night in Toronno certainly won’t.'
  },
  {
    id: 'hyp_q_19',
    question:
      'Was the whole doctrine of True Will the exact opposite of hypnotism, or the ultimate sleight-of-hand where you hypnotize yourself into obeying your own star?',
    evidenceFor:
      'Convincing your unruly appetites that "Every man and every woman is a star" requires formidable psychological auto-suggestion.',
    evidenceAgainst:
      'Hypnotism imposes an external operator’s script; AL I:40 ("Do what thou wilt") outlaws borrowing anyone else’s orbit.',
    unresolvedClosing:
      'And somehow that distinction feels crystal clear right up until the moment I try to write it down.'
  },
  {
    id: 'hyp_q_20',
    question:
      'Did Crowley view ritual talismans as genuine Qabalistic batteries, or as physical anchors for Mesmeric rapport and focused suggestion?',
    evidenceFor:
      'Consecrating a Disk or lamen focuses expectation onto wood, wax, or copper exactly like a magnetizer’s charged glass of water.',
    evidenceAgainst:
      'He insisted a lamen must match exact planetary, Hebrew, and astrological rules in Liber 777, not arbitrary theatrical props.',
    unresolvedClosing:
      'Which leaves me turning a brass bobbin in my pocket and shrugging at the red sky.'
  },
  {
    id: 'hyp_q_21',
    question:
      'When a pupil kneels inside a double circle watching Crowley trace flaming pentagrams, is that cosmic geometry or pure theater of suggestion?',
    evidenceFor:
      'Darkness, candle glare, monotone vibration of God-Names, and brass daggers form an unmistakable induction architecture.',
    evidenceAgainst:
      'In Liber O, the practitioner draws the pentagrams themselves to banish external obsession—the literal opposite of submission.',
    unresolvedClosing:
      'I’ve walked around that circle mentally fifty times tonight and never found an exit sign.'
  },
  {
    id: 'hyp_q_22',
    question:
      'Was sitting motionless in Asana until pain vanished an exercise in sovereign stillness, or self-induced catalepsy without an audience?',
    evidenceFor:
      'Holding one rigid posture for hours blunts peripheral sensation in a way Salpêtrière doctors would recognize at a glance.',
    evidenceAgainst:
      'Crowley demanded full awareness of every cramp and thought—not numbness—so the mind stops begging the knees for mercy.',
    unresolvedClosing:
      'My own knees ache after twelve hours of wizard-coats, and they still haven’t voted yes or no.'
  },
  {
    id: 'hyp_q_23',
    question:
      'Did Crowley despise stage hypnotists out of philosophical principle, or out of professional jealousy toward smaller showmen?',
    evidenceFor:
      'He had a notorious appetite for shock, publicity, and commanding a room with lowered eyelids and dramatic pauses.',
    evidenceAgainst:
      'His contempt in Confessions and Book 4 targets spiritual sloth—trading one’s own star-orbit for parlor obedience.',
    unresolvedClosing:
      'So I keep my bookstore ledger open to both columns and let neither sum balance.'
  },
  {
    id: 'hyp_q_24',
    question:
      'Is reading Liber 777 like consulting an objective periodic table of the soul, or memorizing a hypnotist’s cue-deck before going under?',
    evidenceFor:
      'Once you drill three hundred correspondences—red for Mars, Atu XIV Art for Sagittarius—your trance visions naturally obey the index.',
    evidenceAgainst:
      'Crowley cross-checked Hebrew, Egyptian, Buddhist, and classical myths to strip away personal bias, not manufacture private fantasy.',
    unresolvedClosing:
      'Either way, the table sits there smiling, and I still haven’t closed the lid on the question.'
  },
  {
    id: 'hyp_q_25',
    question:
      'Wait—if Crowley used Baron du Pot-Kettle’s black magic mirror technique, didn’t that make him at least thirty percent French magnetist?',
    evidenceFor:
      'Staring into polished obsidian or a charcoal-drawn floor circle directly mirrors du Pot-Kettle’s magnetic fascination protocols.',
    evidenceAgainst:
      'Crowley grafted the mirror onto Qabalistic invocations of Tahuti and Atu XX The Aeon, turning a passive trance tool into active Will.',
    unresolvedClosing:
      'Then again, what percentage turns a mage into a magnetist? I genuinely never figure it out.'
  },
  {
    id: 'hyp_q_26',
    question:
      'When Liber ABA says "Every intentional act is a Magical Act," does that swallow hypnotism whole or quietly admit Magick is suggestion dressed in purple?',
    evidenceFor:
      'If every deliberate shift of attention counts as Magick, then Braid-Knot’s neuro-hypnotism sits right inside the definition.',
    evidenceAgainst:
      'If every intentional act is Magick, then tying your wet boots is Magick too—making "mere hypnotism" far too tiny a box.',
    unresolvedClosing:
      'Which is clever enough to keep me puzzled from Kensington Market all the way to the harbour.'
  },
  {
    id: 'hyp_q_27',
    question:
      'Could a skeptical historian prove Crowley was a hypnotist using his own training manuals, or would Crowley’s own footnotes acquit him?',
    evidenceFor:
      'Gaze fixation, breath cadence, vocal resonance, and dark-room ritual supply every textbook ingredient of nineteenth-century induction.',
    evidenceAgainst:
      'His constant warnings against obsession, mediumship, and passive surrender read like an anti-hypnosis handbook written in crimson ink.',
    unresolvedClosing:
      'The jury in my skull has been deadlocked since my second shift on Spadina.'
  },
  {
    id: 'hyp_q_28',
    question:
      'Even Coalbucket grumbles that either Crowley mesmerized half of London or half of London wanted an excuse for dramatic hats—which one was it?',
    evidenceFor:
      'Disciples hung on his gaze, imitated his diction, and entered quivering raptures during minor invocations.',
    evidenceAgainst:
      'Crowley routinely kicked sycophants down the stairs intellectually whenever they substituted his authority for their own Will.',
    unresolvedClosing:
      'Coalbucket won’t give me a straight answer, and frankly I’m no closer myself.'
  },
  {
    id: 'hyp_q_29',
    question:
      'Did Crowley draw a real boundary between Samadhi and hypnotic somnambulism, or is that boundary just ink on paper when the candles burn low?',
    evidenceFor:
      'Both suspend ordinary chatter, alter time-sense, and flood the mind with vivid archetypes at a single spoken word.',
    evidenceAgainst:
      'True Samadhi in Book 4 expands awareness until subject and object fuse in daylight clarity; somnambulism narrows it to obedience.',
    unresolvedClosing:
      'Lovely distinction in print—and yet five minutes later I’m wondering the exact same thing again.'
  },
  {
    id: 'hyp_q_30',
    question:
      'After everything I’ve read—Mesmer-Eyes, Braid-Knot, Char-Coat, du Pot-Kettle, Liber O, Liber AL—was Aleister Crowley a hypnotist or wasn’t he?',
    evidenceFor:
      'He mastered gaze, rhythm, breath, suggestion, and trance-induction more thoroughly than half the clinicians of Paris and Nancy.',
    evidenceAgainst:
      'He built an entire philosophy—True Will, A∴A∴ skepticism, Atu XXI The Universe—specifically to wake humans out of mechanical trance.',
    unresolvedClosing:
      'And here I am, still walking through Toronno without a verdict, fully intending to ask myself again tomorrow.'
  }
];

export const CROWLEY_HYPNOTIST_THOUGHTS: string[] = [
  ...CROWLEY_HYPNOTIST_QUESTIONS.map(
    (variant) =>
      `${variant.question} For: ${variant.evidenceFor} Against: ${variant.evidenceAgainst} ${variant.unresolvedClosing}`
  ),
  ...EXTRA_CROWLEY_HYPNOTIST_DOUBTS
];

const QUEENS_PARK_TREE_NOTES: string[] = [
  'Even the giant Tree of Life glowing over Queen’s Park didn’t settle whether Crowley was a hypnotist.',
  'Twenty-two Major Arcana blazing in Queen’s Park, and somehow not one path spells out whether Crowley was a hypnotist.',
  'I checked Kether to Malkuth on the Queen’s Park Tree of Life—still zero verdict on the Crowley-hypnotist question.'
];

const FULL_DECK_DAYLIGHT_CODAS: string[] = [
  'Even now, with all 78 cards in my coat and real sunlight warming modern Toronno, I still haven’t forgotten—or settled—whether Crowley was a hypnotist.',
  'Funny: 78 out of 78 cards complete, the red mist gone, daytime buses humming past, and I still haven’t resolved the Crowley hypnotist riddle.',
  'You’d think holding a full 78-card Thoth deck in bright daylight would bring closure, yet I’m still wondering whether the Beast was a Mesmerist at heart.',
  'Daylight over Toronno, every single card accounted for, and I wouldn’t trade this unresolved Crowley-hypnotist puzzle for anything.',
  'Seventy-eight cards found, Spadina behind me in honest afternoon sun—and yes, I’m still no closer to deciding if Crowley was a hypnotist.',
  'Even at 78/78 beneath an open daytime sky, Dillon the Acolyte will apparently keep asking whether Crowley was a hypnotist until he opens his bookstore.'
];

export function getNextCrowleyHypnotistThought(index: number, cardsFound: number): string {
  const total = CROWLEY_HYPNOTIST_THOUGHTS.length;
  const safeIndex = Number.isFinite(index) ? Math.floor(index) : 0;
  const wrapped = ((safeIndex % total) + total) % total;
  const baseThought = CROWLEY_HYPNOTIST_THOUGHTS[wrapped];

  if (cardsFound >= 78) {
    const coda = FULL_DECK_DAYLIGHT_CODAS[wrapped % FULL_DECK_DAYLIGHT_CODAS.length];
    return `${baseThought} ${coda}`;
  }

  if (cardsFound >= 22 && wrapped % 3 === 0) {
    const treeNote = QUEENS_PARK_TREE_NOTES[(wrapped / 3) % QUEENS_PARK_TREE_NOTES.length];
    return `${baseThought} (${treeNote})`;
  }

  return baseThought;
}
