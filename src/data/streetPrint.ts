// Fictional small ads and Dillon's observations, never quest leads.
const ads = [
  ['Rooms', 'Loch Ness. Former abode of A. Crowley. Uninterrupted views. Interruptions indoors.'],
  ['Lost', 'One Cairo notebook. Three days’ dictation. Kindly disregard any further instructions.'],
  ['Lessons', 'Chess by correspondence. Crowley openings a speciality. Allow a fortnight for checkmate.'],
  ['Wanted', 'A quiet tenant for an abbey in Cefalù. References from the last tenant will not do.'],
  ['For sale', 'One secondhand pack of Thoth cards. Paint by Harris. Marginal objections by previous owner.'],
  ['Lecture', 'The Beast as poet. Admission sixpence. Rhyming suggestions a shilling extra.'],
  ['Exchange', 'Will trade one volume of The Equinox for a bookcase able to bear the other nine.'],
  ['Tailoring', 'Golden Dawn robes discreetly reversed. Bring your own motto.'],
  ['Found', 'A very small scarlet notebook on the quay. Owner to identify by secret name in a loud voice.'],
  ['Expeditions', 'Companion sought for K2. Must carry tent, stove and the collected verse of Aleister Crowley.'],
  ['Typing', 'Manuscripts copied in triplicate. No reduction for automatic writing.'],
  ['Printing', 'Private editions for poets. We keep the extra K in Magick at no additional charge.'],
  ['Notice', 'Tonight’s talk on silence has sold out. Please leave your questions at home.']
] as const;

export function classifieds(issue:number) {
  return [ads[issue % ads.length], ads[(issue + 1 + Math.floor(issue / ads.length)) % ads.length]];
}

export const shoreCards = [
  'A damp postcard from Cairo. Rose and Aleister came here on honeymoon. Three days in April gave him a book. I wonder what she’d have written home.',
  'A postcard of Loch Ness, caught under the pier. Boleskine House on the far bank. Imagine buying a house for one ritual. I clear a corner of the table.',
  'Cefalù on a sun-bleached postcard. Crowley called his place there the Abbey of Thelema. The sender has drawn an arrow to a very good bakery.'
];
