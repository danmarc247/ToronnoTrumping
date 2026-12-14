import type { SecretQuestRewardBook } from './secretQuests';

export const RAP_FEUD_BOOK_ID = 'secret_book_arcane_rap_battles';
export const RAP_FEUD_TOTAL_ROUNDS = 7;
export const RAP_FEUD_COMPLETE_STEP = 15; // 0 = unstarted, 1..14 = 7 back-and-forth exchanges, 15 = book awarded

export interface RapFeudRound {
  round: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /** Weak, harmless, comically lame diss 6ixxer the Drake sends to Hairy Magg */
  drakeWeakDissTitle: string;
  drakeWeakDiss: string;
  drakeDillonNote: string;
  /** Playful, harmless, joking rhyming clapback Hairy Magg sends back to 6ixxer the Drake */
  hairyClapbackTitle: string;
  hairyClapbackBars: string[];
  hairyDillonNote: string;
  /** 6ixxer's hilariously flustered reaction upon hearing Hairy's clapback */
  drakeFlusteredReaction: string;
}

export const RAP_FEUD_BOOK: SecretQuestRewardBook = {
  id: RAP_FEUD_BOOK_ID,
  title: 'The History of Arcane Rap Battles',
  subtitle: 'From KRS-Zero, Rom DMC & LL Liber J to the Great Spad-Aina Cipher',
  author: 'MC Frater Perdurabo & Grandmaster Flamel (Annotated by Dillon)',
  accentHex: '#ffae42',
  synopsis:
    'A gilded, dog-eared vinyl-sized chronicle tracing every ceremonial battle-rap cypher since the Dawn of the New Aeon. Opening chapters celebrate KRS-Zero ("The Blastmaster of the Fool"), Rom DMC in matching black Adidas and Astral fedoras, and LL Liber J ("Ladies Love Liber 777"), alongside Grandmaster Flamel, A Tribe Called Qabalah, Public Enochian, Run-777, and Slick Aleister.',
  dillonMarginNote:
    'Page 14 has an actual diagram of KRS-Zero explaining how Atu 0 relates to boom-bap breath control, and Page 88 settles once and for all why Rom DMC never needed a Citadel penthouse to rock a crowd.',
  crowleyQuotes: [
    {
      text: 'The Word of the Law is Thelema.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, Chapter I, verse 39'
    },
    {
      text: 'I am the flame that burns in every heart of man, and in the core of every star.',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, Chapter II, verse 6'
    },
    {
      text: 'Success is your proof: argue not; convert not; talk not over much!',
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, Chapter III, verse 42'
    }
  ],
  aspectBonus: { fascination: 2, will: 1, silence: 1 }
};

export const RAP_FEUD_OPENING_LINE =
  'Hold up, tailor—before you walk off, tell me why everybody on Queen Street keeps praising that guy Hairy Magg. Between us? He is NOT a real rapper. Way too bleak! Zero velvet ropes, zero skyline billboards, probably doesn’t even own a custom owl-shaped humidifier. Go tell him 6ixxer the Drake said he’s basically an amateur!';

export const RAP_FEUD_ROUNDS: RapFeudRound[] = [
  {
    round: 1,
    drakeWeakDissTitle: 'Diss #1: "Not a Real Rapper & Too Bleak"',
    drakeWeakDiss:
      'Tell Hairy Magg that 6ixxer the Drake looked down from The Citadel VIP pod and decided he is NOT a real rapper—way too bleak, zero champagne buckets, and nobody even recognizes his beanie at the exclusive rooftop lounge!',
    drakeDillonNote:
      'That is genuinely the mildest, most insecure diss I have ever been asked to walk across town with.',
    hairyClapbackTitle: 'Clapback #1: "Citadel Perch & Borrowed Bars"',
    hairyClapbackBars: [
      'Hold up — 6ixxer the Drake called ME bleak from his foggy VIP chair?',
      'Bro rhymes "rain" with "pain" twelve times and still runs out of air!',
      'He’s got three ghost-scribes hiding in his cloak just to finish a hook,',
      'While he’s texting young maidens at midnight asking how his selfies look!',
      'Tell 6ixxer his bars are softer than a soaked wool sleeve —',
      'Even Kendrix the Wizard laughed once and made him pack up and leave!'
    ],
    hairyDillonNote:
      'Hairy delivered six effortlessly rhyming bars with a big cheerful grin. 6ixxer is going to hate this.',
    drakeFlusteredReaction:
      'Excuse me?! First of all, those ghost-scribes are licensed lyrical consultants, and second of all, DO NOT bring up Kendrix the Wizard in front of my podium!'
  },
  {
    round: 2,
    drakeWeakDissTitle: 'Diss #2: "Unimportant & Zero Verified Checkmarks"',
    drakeWeakDiss:
      'Oh yeah?! Well go tell Hairy Magg he is completely UNIMPORTANT! Does he even have a gold checkmark on Y? Does he have a scented candle line? No! He’s just standing by a brick wall being wildly unfamous!',
    drakeDillonNote:
      'Calling a beloved street freestyler "wildly unfamous" and attacking his lack of a candle line feels like bringing a plastic spoon to a sword fight.',
    hairyClapbackTitle: 'Clapback #2: "Unfamous & Still Unbothered"',
    hairyClapbackBars: [
      'Haha, 6ixxer the Drake thinks a scented candle makes a lyricist grand?',
      'Dude can’t freestyle four bars unless a teleprompter’s taped to his hand!',
      'He’s bragging ’bout clout while chasing young maidens who barely know his tracks,',
      'Still waking up sweating whenever Kendrix the Wizard drops wax!',
      'Tell 6ixxer I’m happy unfamous with real cadence and heart —',
      'He’s got forty billboards in Toronno and still forgot the rapping part!'
    ],
    hairyDillonNote:
      'He did not even pause to breathe. Carrying this message back to Front Street is going to be comedy gold.',
    drakeFlusteredReaction:
      'A teleprompter?! That is an illuminated arcane scroll-assistant, tailor! And my billboards are tasteful architectural statements!'
  },
  {
    round: 3,
    drakeWeakDissTitle: 'Diss #3: "Too Light & Not Moody Enough"',
    drakeWeakDiss:
      'Tell Hairy Magg he’s TOO LIGHT! One minute he’s too bleak, the next minute he’s way too cheerful and light! Real icons brood dramatically over expensive herbal tea at 2 AM instead of smiling at strangers!',
    drakeDillonNote:
      'Wait—ten minutes ago Hairy was "too bleak" and now he is "too light." 6ixxer is contradicting his own diss track.',
    hairyClapbackTitle: 'Clapback #3: "Pick a Lane, 6ixxer"',
    hairyClapbackBars: [
      'Wait, first I’m too bleak, now 6ixxer the Drake says I’m way too light?',
      'His whole diss strategy flips sides faster than his accents at night!',
      'One verse he’s posh, next verse he’s tough, still stumbling over his meter,',
      'Sending clumsy DMs to young maidens while his rhymes just get weaker!',
      'Kendrix the Wizard spun one spell and turned his whole crown to chalk —',
      'Tell 6ixxer to practice his syllables before he tries to trash-talk!'
    ],
    hairyDillonNote:
      'The accent-switching joke genuinely made me laugh out loud. I almost feel bad delivering this to 6ixxer. Almost.',
    drakeFlusteredReaction:
      'Accents?! I am a cosmopolitan citizen of Lake Aleister! And Kendrix the Wizard used unauthorized syncopation, everyone knows that!'
  },
  {
    round: 4,
    drakeWeakDissTitle: 'Diss #4: "Nobody Invites Him to the Penthouse"',
    drakeWeakDiss:
      'Walk right back over and tell Hairy Magg that he is NOT FAMOUS enough to ride my private elevator! My velvet slippers cost more than his entire microphone, and frankly, his posture is very un-luxury!',
    drakeDillonNote:
      '"Un-luxury posture." I am officially a courier for the weakest insults in Canadian hip-hop history.',
    hairyClapbackTitle: 'Clapback #4: "Velvet Slippers & Paper Rhymes"',
    hairyClapbackBars: [
      '6ixxer the Drake brags about slippers ’cause his verses can’t stand on their own!',
      'He rhymes "tonight" with "alright" from a subsidized porcelain throne!',
      'Spends half the week flirting with young maidens half his wizardly age,',
      'And the other half hiding when Kendrix the Wizard steps onto the stage!',
      'Keep your private lift, 6ixxer — my boots touch real cobblestone ground,',
      'While your rhythm gets lost every time the 501 streetcar rolls round!'
    ],
    hairyDillonNote:
      'Even the rhythm of the streetcar made it into his bar. Meanwhile 6ixxer is bragging about house slippers.',
    drakeFlusteredReaction:
      'They are hand-stitched Belgian velvet, tailor! Wait—did he really say my rhythm loses to the 501 streetcar?! That’s below the belt!'
  },
  {
    round: 5,
    drakeWeakDissTitle: 'Diss #5: "Too Obscure & Bad Branding"',
    drakeWeakDiss:
      'Listen closely, tailor! Tell Hairy Magg his branding is TERRIBLE! "Hairy Magg" doesn’t even fit on a luxury cologne bottle! He’s so obscure that none of my billionaire friends have ever put him on a yacht playlist!',
    drakeDillonNote:
      'Honestly, NOT being on Allen Mask’s yacht playlist sounds like a glowing endorsement to me.',
    hairyClapbackTitle: 'Clapback #5: "Cologne Bottles & Zero Flow"',
    hairyClapbackBars: [
      'Yo, 6ixxer the Drake grades MCs by whether they sell cologne?!',
      'No wonder every chorus he drops sounds like a ringtone groan!',
      'He’s writing sad haikus for young maidens who left him calmly on read,',
      'While Kendrix the Wizard lives totally rent-free inside of his head!',
      'You can keep the yacht playlists, 6ixxer, keep the gold-plated foam —',
      'I’ll stick to real bars that actually make Toronno feel like home!'
    ],
    hairyDillonNote:
      '"Left him calmly on read" and "rent-free inside of his head"—Hairy is having the time of his life.',
    drakeFlusteredReaction:
      'NOBODY leaves 6ixxer the Drake on read! Their phone batteries simply died simultaneously! And Kendrix pays very reasonable metaphorical rent!'
  },
  {
    round: 6,
    drakeWeakDissTitle: 'Diss #6: "Zero Platinum Scrolls & Too Small-Time"',
    drakeWeakDiss:
      'Tell him this one—it’s devastating: Hairy Magg is SMALL-TIME! Zero platinum scrolls! Zero stadium confetti cannons! And I heard he doesn’t even have a guy whose sole job is holding his umbrella! Boom! Devastating!',
    drakeDillonNote:
      'He actually said "Boom! Devastating!" after bragging about having a dedicated umbrella-holder.',
    hairyClapbackTitle: 'Clapback #6: "Umbrella Holders & Glass Crowns"',
    hairyClapbackBars: [
      'Hold up — 6ixxer’s big punchline is paying a guy to hold up a brolly?!',
      'His whole rap career’s a sitcom, pure unintentional folly!',
      'Still dropping cheesy pickup lines to young maidens out by the pier,',
      'Still flinching whenever Kendrix the Wizard’s name floats to his ear!',
      'You can fire ten confetti cannons straight into the lake’s red mist —',
      'Still won’t hide that your rhymes got folded like a wet shopping list!'
    ],
    hairyDillonNote:
      'Six rounds in and 6ixxer has not landed a single decent punchline while Hairy hasn’t missed a syllable.',
    drakeFlusteredReaction:
      'A wet shopping list?! Okay, fine, ONE last diss—I am going deep into the vault for my ultimate, unbeatable closer!'
  },
  {
    round: 7,
    drakeWeakDissTitle: 'Diss #7 (Final): "Literally Just Not Famous Enough"',
    drakeWeakDiss:
      'Go tell Hairy Magg my final, unanswerable knockout bar: "You are NOT famous, you are TOO light, you are TOO bleak, and you have NEVER been featured in Toronno Lifestyle Magazine!" There. Checkmate. I win.',
    drakeDillonNote:
      'His ultimate seventh-round knockout bar is bragging about Toronno Lifestyle Magazine. I cannot wait to hear Hairy’s finale.',
    hairyClapbackTitle: 'Clapback #7 (Grand Finale): "The Crown Belongs to the Cipher"',
    hairyClapbackBars: [
      'Ayo, 6ixxer the Drake’s grand finale is a lifestyle magazine spread?!',
      'Man couldn’t rock an open mic if the crowd was asleep in bed!',
      'Zero craft in the booth, chasing young maidens with awkward charm,',
      'And still checking under his bed in case Kendrix sounds the alarm!',
      'No hard feelings though, 6ixxer — come step down into the rain,',
      'Learn from KRS-Zero and Rom DMC before you diss my name again!',
      'Because fame fades out at sunrise while true cadence stays alive —',
      'That’s seven clean rounds, brother, take the L and keep your vibe!'
    ],
    hairyDillonNote:
      'He even closed with a warm, good-spirited salute to KRS-Zero and Rom DMC. Time to bring this final verdict back to 6ixxer the Drake.',
    drakeFlusteredReaction:
      'Okay... okay, pause the skylight. Did he really just shout out KRS-Zero and Rom DMC while roasting me for seven straight rounds without even losing his smile?! Sigh... fine! I concede! Tell Hairy Magg he’s a real rapper—and here, tailor, take my rarest vault volume: "The History of Arcane Rap Battles." Clearly you two respect the elders more than my PR team does!'
  }
];

export function getRapFeudStatusSummary(step: number): {
  status: 'not_started' | 'go_to_hairy' | 'go_to_drake' | 'completed';
  roundNumber: number;
  objective: string;
  activeRound: RapFeudRound | null;
} {
  if (step <= 0) {
    return {
      status: 'not_started',
      roundNumber: 0,
      objective: 'Speak to 6ixxer the Drake beside The Citadel about Hairy Magg.',
      activeRound: null
    };
  }
  if (step >= RAP_FEUD_COMPLETE_STEP) {
    return {
      status: 'completed',
      roundNumber: RAP_FEUD_TOTAL_ROUNDS,
      objective: '6ixxer the Drake conceded and gifted "The History of Arcane Rap Battles".',
      activeRound: RAP_FEUD_ROUNDS[RAP_FEUD_ROUNDS.length - 1]
    };
  }
  const isOdd = step % 2 === 1;
  const roundNumber = Math.min(RAP_FEUD_TOTAL_ROUNDS, Math.ceil(step / 2));
  const activeRound = RAP_FEUD_ROUNDS[roundNumber - 1] ?? RAP_FEUD_ROUNDS[0];
  if (isOdd) {
    return {
      status: 'go_to_hairy',
      roundNumber,
      objective: 'Carry 6ixxer the Drake’s latest diss to Hairy Magg (Runes-Valles, west side).',
      activeRound
    };
  }
  return {
    status: 'go_to_drake',
    roundNumber,
    objective:
      roundNumber === RAP_FEUD_TOTAL_ROUNDS
        ? 'Carry Hairy Magg’s final clapback back to 6ixxer the Drake beside The Citadel!'
        : 'Carry Hairy Magg’s clapback back to 6ixxer the Drake beside The Citadel.',
    activeRound
  };
}
