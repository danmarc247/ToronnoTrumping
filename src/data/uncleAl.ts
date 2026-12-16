// Liber 777, https://dn711006.ca.archive.org/0/items/Birdsfrogsandmirrors/AleisterCrowley-Liber777.pdf
// Key scales 1–10 in order. Paraphrases, not quotations. XIII intelligence,
// XIV Tarot, XV King scale (NOT Queen), CXX magical image, CXXI grade.
export const transmissions = [
  [
    'One … in the King scale … brilliance … the four Aces …',
    'M-Master Crowley, if I might just see your f-face …',
    'The king is ancient … bearded … in profile … Ipsissimus …',
    'I leaned round to see his other cheek. There was a whole street where the other half of his head ought to have been. I can still feel my neck turning.'
  ],[
    'Two … Chokmah … blue, quite pure … soft … the four Twos …',
    'S-sir, is that you in the blue or am I …',
    'Some aspect of Chokmah … in almost any image of a man … Magus …',
    'My father’s little photograph in the lid of the sewing tin. Why that one? Why now? I would give every word I know for five minutes with the lid open.'
  ],[
    'Three … the Queens … crimson … Binah …',
    'I’ve r-read the chapter on … on … oh, please slow down …',
    'Almost any image of a woman … some aspect of Binah … Magister Templi …',
    'All the women on my floor bent over the same red cloth. For one awful second I knew every name. How many years have I worked beside them without asking?'
  ],[
    'Four … violet, very deep … the Fours … measuring … cohesive …',
    'I c-can measure, sir, if you’ll only tell me where to start …',
    'Enthroned … a king in his strength … crowned … Adeptus Exemptus …',
    'I had the end of my tape in my teeth when he went. I was measuring the space between his words. God help me, I was getting a figure.'
  ],[
    'Five … orange … the intelligence … radical …',
    'M-my hands are shaking too badly to write that …',
    'A warrior … crowned, armed … in his chariot … Adeptus Major …',
    'I heard wheels on the other side of the glass. I put my palms over my ears and the wheels came through my wrists. They’re slowing now. I think.'
  ],[
    'Six … rose, a clear pink … Princes … the mediating influence …',
    'Mr C-Crowley, which of the three did you mean …?',
    'A king in majesty … a child … a god upon the cross … Adeptus Minor …',
    'I wanted him to say the child. I stood there begging a dead man under my breath to say the child again.'
  ],[
    'Seven … the Sevens … amber … hidden intelligence …',
    'I’m t-trying to follow, Master, but there’s a roaring in the …',
    'The image … a woman … unclothed, beautiful … Philosophus …',
    'The roar stopped and there was a bee against the lamp glass. One bee. I nearly tore the fitting off the wall to let her out.'
  ],[
    'Eight … purple tending to violet … the Eights … perfection …',
    'I k-know this one, it’s … it’s … please don’t go …',
    'The image unites both sexes … Practicus … absolute intelligence …',
    'I had that answer by heart for twenty years. Then he asked nothing at all and I couldn’t get a single syllable past my teeth.'
  ],[
    'Nine … indigo … the Nines … pure intelligence …',
    'S-sir, there’s somebody standing just behind your …',
    'A man without clothing … beautiful … immense strength … Theoricus …',
    'I’ve been holding my breath to hear him breathe. He didn’t. I’d forgotten until the pain started that I still have to.'
  ],[
    'Ten … yellow … the Princesses … resplendent intelligence …',
    'I c-can hear you now, Uncle Al, I can almost …',
    'A young woman … a crown … a veil … the four Tens …',
    'I know that veil down to the last stitch. I could cut it blind. Why am I standing in the rain with both arms out as if someone might hand it to me?'
  ]
] as const;

export function ghostAvailable(store:{state:{treeAwakenedSeen?:boolean}, getMajorCollectedCount():number}){
  return !!store.state.treeAwakenedSeen || store.getMajorCollectedCount() >= 22;
}
