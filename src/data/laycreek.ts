import type { CoalbucketBickerExchange } from './coalbucketBickering';

function exchange(id: string, topic: string, opening: string, tease: string, defence: string, reply: string): CoalbucketBickerExchange {
  return {
    id: 'laycreek_' + id,
    topic,
    triggerLabel: 'Laycreek · ' + topic,
    turns: [
      { speaker: 'Dillon', text: opening },
      { speaker: 'Coalbucket', text: tease },
      { speaker: 'Dillon', text: defence },
      { speaker: 'Coalbucket', text: reply }
    ]
  };
}

export const laycreek = [
  exchange('dates', 'The missing tour date',
    'Coalbucket, there’s a gap between Montréal and Detroit on the Laycreek tour. Do you suppose they might finally come to Toronno?',
    'You’ve been staring at a blank Thursday for three days.',
    'On their last record the choir held a single note for eleven minutes before the first drum. With Laycreek a gap is a very positive sign.',
    'Thursday is filling up nicely, then. You’ve already got the opening act.'),
  exchange('cover', 'The love song',
    'I sent you that Laycreek cover of the little pop song about holding hands. Did you get to the tender bit?',
    'A man at the bottom of a lift shaft read out the names of several bridges.',
    'Yes! And just when you think the two lovers will never meet, the entire brass section raises the last bridge.',
    'Dillon, that would keep them apart.'),
  exchange('uniform', 'What to wear',
    'If Laycreek come to Toronno I shall wear my good coat. I’ve made a very small black armband for the sleeve.',
    'Your good coat is black.',
    'The band is black velvet. The sleeve is black worsted. At the first sweep of the searchlights the distinction will be devastating.',
    'Finally. Twelve hours a day at that machine and you’ve found a use for the training.'),
  exchange('factory', 'A difficult recording',
    'I played the new Laycreek single at work. The presses came in half a beat late and it was so beautiful I had to sit down.',
    'How did you get the presses to come in late?',
    'I started the record half a beat early. I’ve been doing it every lunch hour. Today the woman on buttonholes came over to listen.',
    'Good. Now there are two of you. Ask her if she knows when the concert is.'),
  exchange('tickets', 'A spare ticket',
    'If they announce Toronno, would you come with me? I know you think Laycreek sound like a customs inspection set to music.',
    'I said a customs inspection conducted inside a cathedral.',
    'Quite. I’d get us seats in the balcony. You can see the little fellow who strikes the sheet of steel with a rose.',
    'Aisle seat. And if you tell anyone on Disbar I’m coming I shall deny it under oath.')
];

export const laycreekMusings = [
  'Please let Laycreek come to Toronno soon. I’ve saved the price of a ticket twice now and bought books with it both times.',
  'I love the way the Laycreek singer takes a breath. Somewhere, very far below the stage, a second man must be working a bellows.',
  'That streetcar went round the bend in precisely the key of the second Laycreek album. Oh, do it again.',
  'Laycreek ought to play Massey Hall. Imagine the whole balcony whispering along to a man who sounds like the floor of Lake Aleister splitting in two.',
  'I do hope Laycreek play the waltz. The third beat comes on the following Tuesday, but once you’ve got it you can dance to it quite easily.',
  'If I could sew a pocket deep enough for that bass note on the first Laycreek record, I’d carry it about with me all winter.',
  'A poster! Oh. Boiler inspection. In fairness to me, Laycreek used exactly that typeface on their Christmas record.',
  'I wonder whether Laycreek would sign my sleeve after the show. I’d embroider over the ink on the streetcar home.'
] as const;
