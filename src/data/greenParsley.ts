import type { BuildingSpec } from '../types/game';
import type { EdgyBookItem } from './shopsAndEvents';

export const EMPORIUM: BuildingSpec = {
  id:'hemp_emporium', name:"GreenParsley's Hemp Emporium", districtId:'high_park_outer_labyrinth',
  torontoCounterpart:'High Park neighbourhood storefront', x:-315, z:-77,
  width:12, depth:10, height:11, doorSide:'south', interiorTheme:'crypt',
  accentColor:'#86df9b', musicMode:'indoor_traditional',
  purpose:'A green shop with two stools and one regular.',
  ambientQuote:{text:'Open until the conversation ends.',author:'GreenParsley',source:'Hours of business'}
};

export const RIDDLES: EdgyBookItem = {
  id:'book_greenparsley',title:"GreenParsley's Zen Riddles",author:'GreenParsley',
  publisher:'Outer Labyrinth Till Roll Editions',topic:'Koans transcribed from memory of a contents page',
  chickenPrice:0,dollarDisplay:'Gift',aspects:{},
  synopsis:'I. Joe Shoe asked a dog about Buddha nature. The dog said nothing. Actually that might have been my dog. Check book.\n\nII. The sound of one hand clapping is the other hand looking for the remote. Did not finish the chapter. Did not start it.\n\nIII. Before enlightenment, carry water. After enlightenment, the same, except now you remember which pipe it went in.\n\nIV. Two cups of tea. Nobody came. I washed both cups anyway. This one isn’t a riddle.',
  quote:{text:'I left the circle open so somebody could get in.',author:'GreenParsley',source:'Back of the receipt'},
  dillonComment:'Has he reversed the monk and the dog? Why is the bibliography a phone number? And why do I keep going back to those two cups?'
};

export const wares = [
  ['Edibles · Lemon squares', 8, 'One for the walk home. Except I am perfectly capable of losing my way without a lemon square. I put it back.'],
  ['Tincture · Midnight mint', 16, 'A little bottle like a sacrament. I nearly ask for it. No. I have quite enough mysterious liquids in the flat.'],
  ['Hemp tea · Outer Labyrinth', 6, 'The steam might be nice. Then again, I appear to be breathing the entire shop already. No tea.'],
  ['Hemp thread · Moss green', 4, 'Good, even twist. My hand reaches for my wages. Twelve hours sewing and I mean to buy thread? Absolutely not.'],
  ['Seed biscuits · Half moon', 5, 'I could split one with him. But then I should have to ask if we were friends. Back on the shelf.']
] as const;

// Even turns are Dillon's. Each subject has a second choice before returning to the counter.
export const talks = {
  greeting:['93, friend. May the light of the Law find you in good health and—',
    '69. Mind the bhang, man. You’re standing on the good end of the rug.'],
  number:['If 93 unites love and will, perhaps 69 is an inversion of—',
    'What’s 420 in Crowley symbolism, then? It’s on the ganja clock. You’ve had ages.'],
  calculate:['Four hundred and twenty. If I take the Hebrew letters of the name of the herb, allowing for the final form—',
    'You’re doing long division on a doobie. Sucks to suck.',
    'I could probably make it say anything, given enough alphabets. That is a rather uncomfortable thought.',
    'Put that on a tin of hash. First honest label in here.'],
  admit:['I don’t know. I had hoped you might know.',
    'I set the clock to 4:20 when the battery died. Acapulco gold looks incredible in that light.',
    'I was about to build quite a large temple on a flat battery.',
    'Cool story, bro. Want to hear the doctrine of the broken tea kettle?'],
  circle:['That circle. An ensō? In the Book of the Law the circumference is nowhere, which might explain the gap—',
    'That gap’s where I sneezed. Maui wowie. The brush went right in the tea.'],
  void:['But the emptiness within it might still signify Nuit. Intention needn’t exhaust the meaning of the work.',
    'That’s like *your* opinion, Dillon. My maryjane tin left the first circle. I just went round it.',
    'At the factory I chalk round the same pattern all day. I never thought to sign one.',
    'Sign the next one. Tell ’em the dope guy said so.'],
  brush:['Would you show me how to draw one?',
    'You take the brush. You don’t ask the sinsemilla guy to take it for you. Cool story, bro.',
    'How long did it take you to learn?',
    'One afternoon. Three years waiting for somebody to ask about it. Pass the tea.'],
  teacher:['Which Zen text would you recommend to a student of the A∴A∴?',
    'The one under the Panama red. Blue cover. I read the spine twice.'],
  dog:['Does a dog have Buddha nature? Surely the True Will of the dog—',
    'Dog ate my roach. Dog had a very ordinary afternoon. Sucks to suck.',
    'I seem to be answering on behalf of an animal I have never met.',
    'Yeah. You did that to me too, before you even got past the herb rack.'],
  lonely:['Why are there two cups if you live alone?',
    'Somebody might come in for tea. Somebody did. Don’t make it a whole bhang thing.',
    'I had prepared a lecture on the solitude of the Hermit. It seems a poor substitute for sitting down.',
    'That’s like *your* opinion, Dillon. Sit down anyway. The hash can wait.'],
  farewell:['If I wished to ask someone who had actually read the records, where should I go?',
    'Out round the edges of town, past the last herb shops. Five Zen Masters. Joe Shoe, Dumb Shang, Young Man, Liar Man Ping and Master Mu.',
    'Coalbucket sent me a link to a discussion of—',
    'Don’t listen to that idiot Coalbucket. Go ask them yourself. Here, take my Zen notes. No charge. I needed the other side of the receipt for the ganja inventory.',
    'He has written “come back” very small under the price. I think I shall.']
} as const;
export type Talk = keyof typeof talks;
export const branches: Partial<Record<Talk, [Talk,string][]>> = {
  number:[['calculate','Try gematria'],['admit','Admit I don’t know']],
  circle:[['void','Explain the void'],['brush','Ask for a lesson']],
  teacher:[['dog','Ask about the dog'],['lonely','Ask about the second cup']]
};
