import { EXTRA_CROWLEY_HYPNOTIST_DOUBTS } from './dillonHypnotismMusings';

export interface HypnotistQuestionVariant {
  id: string;
  question: string;
  evidenceFor: string;
  evidenceAgainst: string;
  unresolvedClosing: string;
}

const notebook = [
  ['Did Crowley practise hypnosis?', 'Yes. I’d start with Charlotte Chabrier’s account.', 'Whether the demonstration worked on her is quite another question.', 'I think she rather enjoyed the test.'],
  ['What did he ask them to do?', 'Count aloud. Crowley proposed to stop them getting past twenty.', 'Chabrier went on to thirty.', 'I’d give a week’s wages to hear how she said twenty-one.'],
  ['Why did Chabrier stop at thirty?', 'She says she chose to stop.', 'I can’t turn her decision into a delayed success for Crowley.', 'He had his twenty. She had her thirty.'],
  ['What happened to the others in the room?', 'Chabrier reports people stopping.', 'Several people listening to each other count hardly gives me independent trials.', 'I’d seat them separately.'],
  ['Which Paris clipping am I looking at?', 'L’Intransigeant carried Chabrier’s account on 18 April 1929.', 'The photograph I’ve been studying is from Le Petit Parisien the day before.', 'I nearly filed them together.'],
  ['What would a photograph establish?', 'I can study a posture, even the position of a hand.', 'The moment before the shutter opened is missing.', 'That’s invariably the moment I want.'],
  ['How much of the room can I reconstruct?', 'I can put the company in a Montparnasse flat.', 'I can’t put myself in the chair and hear his voice.', 'Leave the chair empty in the account.'],
  ['Why keep the failed demonstration in my chapter?', 'A failure to stop Chabrier is evidence of an attempt.', 'If I only print successes I’ve written a prospectus.', 'I’m rather attached to that paragraph.'],
  ['Where does Crowley himself discuss a hypnotist’s limits?', 'In his commentary on II, 12 he brings up resistance to suggestion.', 'His argument concerns Aiwaz.', 'I’d be taking liberties if I called it a clinical report.'],
  ['Whose thesis is it that Magick is hypnosis?', 'Mine. I’ve spent years on that argument.', 'Crowley’s definition in Book 4 speaks of change in conformity with Will.', 'I owe him the courtesy of keeping our words distinct.'],
  ['Would I call every act of attention hypnosis?', 'I can attend to a needle for quite some time.', 'The foreman can get the same effect by standing behind me.', 'The resemblance needs explaining.'],
  ['How would I test my memory of a sitting?', 'Liber E asks for the record during or immediately after the experiment.', 'By the time I get home I’ve given the thing a plot.', 'Carry a pencil.'],
  ['Why write down the weather?', 'Conditions belong in the record in Liber E.', 'A rainstorm in the margin doesn’t prove the rain caused anything.', 'It does explain the state of the ink.'],
  ['What pack does Liber E specify?', 'The Tarot. Seventy-eight possibilities on a single blind guess.', 'A five-symbol experiment changes the odds.', 'I’ve drawn a tiny deck beside the fraction.'],
  ['What goes in the two columns?', 'My guess and the card actually drawn.', 'If I write only the hits I’ve lost the experiment.', 'The misses take up most of the paper.'],
  ['Could I recognise a card by touch?', 'Liber E warns about ordinary sensory clues.', 'I can pick out my own Priestess by a crease.', 'Time to sacrifice a fresh pack.'],
  ['Why mention smell in a card experiment?', 'Crowley includes it among the possible clues.', 'I once left a card in a book with a stick of incense.', 'I could have found it from the hall.'],
  ['What if I get one exact hit in seventy-eight tries?', 'That’s the chance expectation with a fair full pack on each draw.', 'An expectation isn’t a timetable.', 'The last card owes me nothing.'],
  ['What did I actually hold in mind?', 'In the concentration exercise I began with a shape.', 'When I noticed how well I was doing, I was thinking about myself.', 'Another break for the record.'],
  ['What distinguishes a steady seat from absorption?', 'Book 4 treats posture before concentration.', 'I can sit perfectly motionless and mentally resign from the factory six times.', 'I’ve tested this.'],
  ['Why count interruptions?', 'In dharana I’m to notice departures from the object.', 'Getting better at noticing them can spoil a perfectly handsome score.', 'I’ll keep yesterday’s ugly page.'],
  ['Where does my comparison with fascination begin?', 'With the direction of attention.', 'A bright object and an imagined one make different demands.', 'I want a chapter for each.'],
  ['What do I see in the charcoal mirrors?', 'First my own expectation of a face.', 'That tells me something about the observer.', 'I ought to draw what I saw before I give it a name.'],
  ['Which month belongs beside the Stele in my Cairo notes?', 'March 1904.', 'The three days of reception belong in April.', 'My arrows had run across the gutter.'],
  ['Which dates does Crowley give for the writing of Liber AL?', 'The eighth, ninth and tenth of April 1904.', 'Dates alone tell me nothing about the quality of attention.', 'That needs a different page.'],
  ['What is the point of the two Greek words on my cuff?', 'Thelema and Agape each total ninety-three.', 'Equal sums don’t make the words interchangeable.', 'I’ve embroidered one on either side.'],
  ['Which way does the formula run?', 'Love under will, in I, 57.', 'I can reverse it in a mirror.', 'I cannot reverse it in a quotation.'],
  ['Why bring up lust of result here?', 'I, 44 gives me a useful check on my eagerness for a hit.', 'Wanting a particular outcome can creep into the way I score a guess.', 'Set the rules first.'],
  ['What can a table in 777 settle?', 'I can check which correspondence I expected to find.', 'If I read it before the sitting it may have suggested the image.', 'I date the lookup too.'],
  ['What would make me rewrite the book?', 'A better account of the operation than the one I’ve managed.', 'Ten years of work don’t make my explanation infallible.', 'I’d be furious. Then I’d get the pencil.'],
] as const;

// Keep the published ids and the saved rotation index stable.
export const CROWLEY_HYPNOTIST_QUESTIONS: HypnotistQuestionVariant[] = notebook.map(
  ([question, evidenceFor, evidenceAgainst, unresolvedClosing], i) => ({
    id: 'hyp_q_' + String(i+1).padStart(2,'0'), question, evidenceFor, evidenceAgainst, unresolvedClosing
  })
);
export const CROWLEY_HYPNOTIST_THOUGHTS = [
  ...notebook.map(parts => parts.join(' ')),
  ...EXTRA_CROWLEY_HYPNOTIST_DOUBTS
];

const QUEENS_PARK_TREE_NOTES = ['I’ll sit under the Tree and write that down.', 'The Tree gives me a quiet place to think.'];
const FULL_DECK_DAYLIGHT_CODAS = ['All 78 cards and still I’m making notes on the wrapper.', 'I need a fresh notebook. I’ve filled this one finding those 78 cards.', 'There are 78 cards in my pocket and no room for a pencil.'];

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
