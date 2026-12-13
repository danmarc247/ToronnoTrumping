import type { ExtraWanderer } from './extraWanderers';
import type { SecretQuestRewardBook } from './secretQuests';
import type { ModelSlotId } from '../scene/ModelRegistry';

export const BILLIONAIRE_IDS = [
  'wanderer_will_gatekeeper',
  'wanderer_allen_mask',
  'wanderer_simp_oldguy',
  'wanderer_mario_amadeus',
  'wanderer_jack_benzos',
  'wanderer_mike_sugarmountain'
] as const;

export type BillionaireNpcId = (typeof BILLIONAIRE_IDS)[number];

/** 3 minutes real-time cooldown before Dillon can re-approach the same billionaire for another test round. */
export const BILLIONAIRE_REAPPROACH_COOLDOWN_MS = 180_000;

export interface BillionaireTestChoice {
  id: string;
  label: string;
  isRight: boolean;
  billionaireReply: string;
  dillonAside: string;
}

export interface BillionaireTestRound {
  roundNumber: 1 | 2 | 3;
  topicLabel: string;
  prompt: string;
  choices: [BillionaireTestChoice, BillionaireTestChoice, BillionaireTestChoice];
  cashReward: number;
  poultryReward: number;
  rewardBookId?: string;
}

export interface BillionaireRepeatReward {
  cashReward: number;
  poultryReward: number;
}

export interface BillionaireNpcSpec {
  id: BillionaireNpcId;
  name: string;
  title: string;
  parodyOf: string;
  district: string;
  locationLabel: string;
  pos: { x: number; z: number };
  accentHex: number;
  accentColor: string;
  tieColor: number;
  suitHex: number;
  preferredModelSlot: ModelSlotId;
  relatedArcanaId: string;
  relatedArcanaName: string;
  greeting: string;
  willpowerLecture: string;
  dillonReluctance: string;
  cooldownLine: string;
  rewardBookId: string;
  rounds: [BillionaireTestRound, BillionaireTestRound, BillionaireTestRound];
  repeatRewardCycle: [BillionaireRepeatReward, BillionaireRepeatReward];
  quote: string;
  quoteAuthor: string;
}

/**
 * Six super-rare collectible books awarded on Round 3+ of each billionaire's
 * willpower & endurance gauntlet. Fully compatible with `SecretQuestRewardBook`
 * so they appear cleanly in Dillon's Book Stash alongside secret quest folios.
 */
export const BILLIONAIRE_RARE_BOOKS: SecretQuestRewardBook[] = [
  {
    id: 'billionaire_book_gatekeeper',
    title: 'Windows 93: The Operating System of Closed Doors',
    subtitle: 'Licensing Keys, Cashmere Monopoly & Fifty Books a Week on a Private Lake',
    author: 'Will Gatekeeper (Furious Marginalia by Dillon)',
    accentHex: '#4ca8ff',
    synopsis:
      'A glossy turquoise hardcover explaining how buying every rival ferry on Lake Aleister, installing a mandatory update at 3:33 AM, and reading fifty executive summaries in a cedar lakehouse constitute both selfless charity and peak human endurance.',
    dillonMarginNote:
      'He charged me a per-seat activation fee just to turn to Chapter Four, then reminded me he reads fifty books a week by skipping every paragraph without a pie chart.',
    crowleyQuotes: [
      {
        text: 'There is no bond that can unite the divided but love: all else is a curse.',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter I, verse 41'
      },
      {
        text: 'Success is your proof: argue not; convert not; talk not over much!',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter III, verse 42'
      },
      {
        text: 'Every man and every woman is a star.',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter I, verse 3'
      }
    ],
    aspectBonus: { fascination: 1, matter: 1 }
  },
  {
    id: 'billionaire_book_mask',
    title: 'First Principles of Mars: Sleeping Under the Factory Conveyors',
    subtitle: 'Reusable Ego Boosters, One-Letter Rebrands & The 119-Hour Workweek',
    author: 'Allen Mask (Soot-Stained Marginalia by Dillon)',
    accentHex: '#d8dde8',
    synopsis:
      'Printed on brushed stainless steel sheets that slice your thumbs if you turn pages without grit, this manifesto argues that basic sleep, unions, and horizontal transit rails are legacy bugs awaiting hardcore Martian disruption.',
    dillonMarginNote:
      'Chapter Seven is just forty blank pages labeled "X" followed by a diagram of an underground tunnel that is literally a one-lane basement for sedans.',
    crowleyQuotes: [
      {
        text: 'The fool hath said in his heart, I will rise up above the stars; yet gravity laughs inside the Tower.',
        author: 'Aleister Crowley (paraphrase of Atu XVI commentary)',
        source: 'The Book of Thoth, Atu XVI: The Tower'
      },
      {
        text: 'Force without equilibrium is merely an explosion in a narrow room.',
        author: 'Aleister Crowley',
        source: 'Magick in Theory and Practice (Liber ABA Part III), Notes on Atu VIII'
      },
      {
        text: 'Remember all ye that existence is pure joy; that all the sorrows are but as shadows; they pass & are done.',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter II, verse 9'
      }
    ],
    aspectBonus: { will: 2 }
  },
  {
    id: 'billionaire_book_oldguy',
    title: 'Scaling Laws of the Trillion-Dollar Datacenter',
    subtitle: 'Vocal-Fry Prophecy, Compute Clusters & Why Tomorrow Is Literally Super-Exciting',
    author: 'Simp Oldguy (Exhausted Marginalia by Dillon)',
    accentHex: '#5ee0b5',
    synopsis:
      'A weightless mint-green folio claiming that if Toronno converts every cathedral, streetcar barn, and Lake Aleister pier into liquid-cooled silicon racks by Friday, human enlightenment will scale along a smooth logarithmic curve.',
    dillonMarginNote:
      'Every time I asked a concrete question in the margins, the book somehow pivoted to needing seven trillion dollars and a brand-new nuclear dam.',
    crowleyQuotes: [
      {
        text: 'The Magus is the Word, the Logos, the creator of illusion and the master of the four implements of Magick.',
        author: 'Aleister Crowley',
        source: 'The Book of Thoth, Atu I: The Magus'
      },
      {
        text: 'Beware lest thou mistake the shadow of the ape for the voice of Thoth.',
        author: 'Aleister Crowley',
        source: 'The Book of Thoth, Part II (Cynocephalus)'
      },
      {
        text: 'Reason is a lie; for there is a factor infinite & unknown; & all their words are skew-wise.',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter II, verse 32'
      }
    ],
    aspectBonus: { fascination: 2 }
  },
  {
    id: 'billionaire_book_amadeus',
    title: 'Machines of Loving Dread: A 40,000-Word Emergency Fundraising Essay',
    subtitle: 'Why Civilization Ends Next Tuesday Unless You Wire Thirty Billion by Friday',
    author: 'Mario Amadeus (Anxious Marginalia by Dillon)',
    accentHex: '#d99b66',
    synopsis:
      'Bound in solemn ochre linen with twenty-three footnotes per sentence, this agonized treatise warns that catastrophic intelligence is racing down Bay Street at ninety miles an hour—making it morally urgent to hand the author an even faster engine.',
    dillonMarginNote:
      'I have never read a book that simultaneously made me terrified of next Tuesday and invited me to an exclusive Series-Z rooftop mixer on Wednesday.',
    crowleyQuotes: [
      {
        text: 'Fear is failure, and the forerunner of failure: and courage is the beginning of virtue.',
        author: 'Aleister Crowley',
        source: 'Liber Librae (sub figura XXX), Section 15'
      },
      {
        text: 'Let there be no difference made among you between any one thing & any other thing; for thereby there cometh hurt.',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter I, verse 22'
      },
      {
        text: 'The method of science, the aim of religion.',
        author: 'Aleister Crowley',
        source: 'The Equinox, Vol. I, No. 1 (Motto of the A∴A∴)'
      }
    ],
    aspectBonus: { silence: 1, will: 1 }
  },
  {
    id: 'billionaire_book_benzos',
    title: 'Day One Forever: Six-Page Memos From the Orbital Warehouse',
    subtitle: 'Cowboy-Hat Rocketry, Drone Logistics & Customer-Obsessed Endurance Metrics',
    author: 'Jack Benzos (Stamped Marginalia by Dillon)',
    accentHex: '#ffa833',
    synopsis:
      'Delivered in a cardboard box ten times larger than the book itself and padded with six feet of pressurized air pillows, this volume reveals how relentless bathroom-break optimization builds the bridge from Harbourfront to low Earth orbit.',
    dillonMarginNote:
      'The spine automatically pings my pocket watch if I spend more than eleven seconds pausing to admire an adjective.',
    crowleyQuotes: [
      {
        text: 'Do what thou wilt shall be the whole of the Law. Love is the law, love under will.',
        author: 'Aleister Crowley',
        source: 'Liber AL vel Legis, Chapter I, verses 40 & 57'
      },
      {
        text: 'Nature is not just, according to any theological or ethical idea; but Nature is exact.',
        author: 'Aleister Crowley',
        source: 'The Book of Thoth, Atu VIII: Adjustment'
      },
      {
        text: 'Be not greedy of the fruit of thine actions; for lust of result is the ruin of the Great Work.',
        author: 'Aleister Crowley',
        source: 'Magick in Theory and Practice (Liber ABA Part III), Chapter XII'
      }
    ],
    aspectBonus: { matter: 2 }
  },
  {
    id: 'billionaire_book_sugarmountain',
    title: 'Smoked Brisket in the Legless Metaverse',
    subtitle: 'Authentic Human Connection, Jiu-Jitsu Sweeps & Engagement-Graph Harvesting',
    author: 'Mike Sugarmountain (Unblinking Marginalia by Dillon)',
    accentHex: '#5a88ff',
    synopsis:
      'Written in eerily polite syntax by an author who insists repeatedly that he enjoys normal mammalian beverages and backyard barbecue sauce, this cobalt manual promises to replace all messy Toronno sidewalks with shiny horizon plazas where nobody needs knees.',
    dillonMarginNote:
      'Page eighty-two is just a glossy photograph of a bottle of sweet barbecue sauce resting on a bookshelf like a sacred relic. Honestly, it is the most grounded part of the book.',
    crowleyQuotes: [
      {
        text: 'The image of the mirror deceives only him who forgets that he himself is standing before the glass.',
        author: 'Aleister Crowley',
        source: 'The Book of Thoth, Notes on the Queen of Cups'
      },
      {
        text: 'Silence is the equilibrium of Perfection; so that Harpocrates is the omniform, universal Key to every mystery soever.',
        author: 'Aleister Crowley',
        source: 'Magick in Theory and Practice (Liber ABA Part III), Chapter VI'
      },
      {
        text: 'Every intentional act is a Magical Act.',
        author: 'Aleister Crowley',
        source: 'Magick in Theory and Practice (Liber ABA Part III), Introduction'
      }
    ],
    aspectBonus: { fluid: 1, silence: 1 }
  }
];

export const BILLIONAIRE_SPECS: BillionaireNpcSpec[] = [
  // =========================================================================
  // 1. WILL GATEKEEPER (Bill Gates parody) — Bay of Binah & Adel-Aiwass
  // =========================================================================
  {
    id: 'wanderer_will_gatekeeper',
    name: 'Will Gatekeeper',
    title: 'Philanthro-Monopoly Architect & 50-Books-a-Week Lake Sage',
    parodyOf: 'Bill Gates',
    district: 'Bay of Binah Obsidian Necropolis',
    locationLabel: 'Bay of Binah & Adel-Aiwass Financial Plaza',
    pos: { x: 12, z: 37 },
    accentHex: 0x4ca8ff,
    accentColor: '#4ca8ff',
    tieColor: 0x2266cc,
    suitHex: 0x2b3a4a,
    preferredModelSlot: 'npc_variant_8',
    relatedArcanaId: 'disks_4',
    relatedArcanaName: 'Four of Disks',
    greeting:
      'Ah, a garment-district contributor! Careful—do not step near my burlap reserve pile without an Enterprise Runtime License. I am Will Gatekeeper. Between saving humanity via tax-deductible foundations and reading fifty books a week at my private lakehouse, I like to quiz local wage-earners on true optimization willpower.',
    willpowerLecture:
      'People complain about Toronno’s crimson drizzle, yet nobody tries installing a proprietary operating system over the storm drains! I built a global monopoly by licensing the air between keyboard keys and jumping cleanly over office chairs. Have you got the structured endurance to pass my executive review, or are you still running open-source wool socks?',
    dillonReluctance:
      'Every fibre of my spine wants to walk straight into Lake Aleister, yet Andy Ryan wants $120 cash for the Spad-Aina lease and this man has literal gold bullion spilling beside his loafers...',
    cooldownLine:
      'My Outlook calendar is double-booked with a lakehouse "Think Week" and an unskippable sweater-steaming update. Circle back in a couple of minutes once your productivity metrics reboot.',
    rewardBookId: 'billionaire_book_gatekeeper',
    rounds: [
      {
        roundNumber: 1,
        topicLabel: 'Round 1 · Licensing & Lakehouse Willpower Audit',
        prompt:
          'Pop quiz, tailor: You want to open a tiny Spad-Aina bookshop, yet three humble rivals already sell poetry on the block. What is the single highest-endurance, philanthropic move a real visionary makes?',
        choices: [
          {
            id: 'gatekeeper_r1_wrong_a',
            label: 'Stock better editions, brew decent tea, and let readers pick freely.',
            isRight: false,
            billionaireReply:
              'Tsk! Amateur hour! "Let readers pick freely"? That is zero-moat open-source thinking! No wonder your boots are soaked—you lack the killer licensing endurance to bundle your tea with mandatory shelf updates!',
            dillonAside:
              'He just called brewing tea for neighbours a "zero-moat failure of willpower." My forehead is throbbing.'
          },
          {
            id: 'gatekeeper_r1_right',
            label: 'Embrace, extend, extinguish all three shops, then host a lakeside charity gala about literacy!',
            isRight: true,
            billionaireReply:
              'Aha!! NOW we are optimizing! Embrace, extend, extinguish—AND wrap the monopoly in a pastel V-neck literacy initiative! Look at that sheer executive willpower! Here is $135 CAD from my petty-cash burlap sack!',
            dillonAside:
              'I feel like I need to scrub my tongue with Kensington lye soap. Still... $135 crisp Canadian dollars is real rent money.'
          },
          {
            id: 'gatekeeper_r1_wrong_b',
            label: 'Ask whether reading fifty books a week means you actually finish any of them.',
            isRight: false,
            billionaireReply:
              'Excuse me?! I finish ALL fifty books every Tuesday by delegating the slow chapters to three analysts and skimming the executive charts! Your skepticism reveals tragic low-bandwidth endurance. Come back when you respect optimization!',
            dillonAside:
              'So he basically reads fifty book jackets on a yacht and calls it monastic discipline.'
          }
        ],
        cashReward: 135,
        poultryReward: 0
      },
      {
        roundNumber: 2,
        topicLabel: 'Round 2 · Forced-Update Endurance Stress Test',
        prompt:
          'Suppose a weary Toronno clerk is five minutes from finishing a midnight manuscript at 3:33 AM. How do you maximize their character-building grit and ecosystem retention?',
        choices: [
          {
            id: 'gatekeeper_r2_right',
            label: 'Trigger a mandatory 45-minute Blue Screen update and charge a renewal key for their own commas!',
            isRight: true,
            billionaireReply:
              'Magnificent!! Frictionless forced compliance paired with recurring subscription endurance! You really understand how software discipline forges stronger mortals! Take $100 CAD plus three prime street-market rations from my charitable pantry!',
            dillonAside:
              'Did I just endorse charging rent on punctuation marks? Forgive me, Aleister, I really need that Spad-Aina lease.'
          },
          {
            id: 'gatekeeper_r2_wrong_a',
            label: 'Let them save their file in peace and update whenever they feel like it.',
            isRight: false,
            billionaireReply:
              'Let users choose their own reboot schedule?! Chaos! Anarchy! Next you will tell me people should own the books they pay for without telemetry! Insufficient willpower—review my 1998 deposition and try again!',
            dillonAside:
              'I cannot believe he just cited his own antitrust deposition as an endurance manual.'
          },
          {
            id: 'gatekeeper_r2_wrong_b',
            label: 'Point out that Aleister Crowley wrote entire grimoires with a nib pen and zero licensing fees.',
            isRight: false,
            billionaireReply:
              'Crowley?! Terrible scalability! Zero recurring SaaS revenue on parchment! If he had licensed the Book of the Law per-seat with annual cloud verification, he would own half of Bay Street by now!',
            dillonAside:
              'Imagine getting a pop-up mid-ritual saying "Your 30-day trial of Thelema has expired."'
          }
        ],
        cashReward: 100,
        poultryReward: 3
      },
      {
        roundNumber: 3,
        topicLabel: 'Round 3 · Final Chair-Leap Philanthro-Test',
        prompt:
          'Final executive calibration, Dillon: What truly distinguishes a billionaire humanitarian titan from an ordinary twelve-hour Spad-Aina garment worker?',
        choices: [
          {
            id: 'gatekeeper_r3_wrong_a',
            label: 'Inherited advantages, monopolistic timing, and ruthless patent lawyers?',
            isRight: false,
            billionaireReply:
              'BZZT! Classic scarcity-mindset cope! Nobody talks about how hard my calves worked jumping over that swivel chair on television in 1994! Zero endurance spirit—dismissed until you read my blog!',
            dillonAside:
              'He is literally flexing his sweater cuffs over a thirty-year-old office chair hop.'
          },
          {
            id: 'gatekeeper_r3_wrong_b',
            label: 'Honestly, nothing—every man and every woman is a star.',
            isRight: false,
            billionaireReply:
              'Wait—if every person is a star, who pays the enterprise licensing tier?! That sounds dangerously egalitarian and horribly under-monetized! Come back with proper top-down metrics!',
            dillonAside:
              'Quote Liber AL I:3 on Bay Street and the market immediately downgrades your credit rating.'
          },
          {
            id: 'gatekeeper_r3_right',
            label: 'Unrivaled sweater-vest willpower, 4 AM cold-lake chart reading, and owning the entire licensing layer!',
            isRight: true,
            billionaireReply:
              'YES!! Pure, distilled Bay Street brilliance! Look at that hustle clarity! You have passed my full optimization gauntlet—take $125 CAD AND my ultra-rare privately licensed monograph, "Windows 93: The Operating System of Closed Doors"!',
            dillonAside:
              'I hate myself a solid eight out of ten right now, yet this ridiculous rare hardcover plus $125 will look incredible in my future bookshop.'
          }
        ],
        cashReward: 125,
        poultryReward: 0,
        rewardBookId: 'billionaire_book_gatekeeper'
      }
    ],
    repeatRewardCycle: [
      { cashReward: 145, poultryReward: 0 },
      { cashReward: 0, poultryReward: 4 }
    ],
    quote: 'Why buy one bookstore when you can license the right to turn every page?',
    quoteAuthor: 'Will Gatekeeper (Bay of Binah Think Week)'
  },

  // =========================================================================
  // 2. ALLEN MASK (Elon Musk parody) — Yonge-Aeon & Adel-Aiwass
  // =========================================================================
  {
    id: 'wanderer_allen_mask',
    name: 'Allen Mask',
    title: 'First-Principles Mars Colonizer & Hardcore Floor-Sleeper',
    parodyOf: 'Elon Musk',
    district: 'Bay of Binah Obsidian Necropolis',
    locationLabel: 'Yonge-Aeon & Adel-Aiwass Corner',
    pos: { x: 40, z: 37 },
    accentHex: 0xd8dde8,
    accentColor: '#d8dde8',
    tieColor: 0x1c1f26,
    suitHex: 0x16181e,
    preferredModelSlot: 'npc_variant_17',
    relatedArcanaId: 'major_16',
    relatedArcanaName: 'The Tower',
    greeting:
      'Whoa, hold up—is that a medieval velvet cape? Based. Actually, wait—why are you walking at 3 miles per hour like a legacy NPC? I am Allen Mask. I just posted forty-seven X-memes at 3:33 AM while sleeping on a concrete rocket-factory floor. Let us test whether you have hardcore first-principles endurance.',
    willpowerLecture:
      'Everything in Toronno is horribly inefficient from first principles! Streetcars? Lame! Replace Queen Street with a one-lane RGB neon vacuum hyperloop tube that carries four sedans at a time! Also I am renaming this entire intersection "X" by dawn. Think you have the 100-hour-week willpower to survive my Mars screening?',
    dillonReluctance:
      'He is bouncing on the balls of his black boots making rocket-thruster noises beside a mountain of bullion. If I just flatter his hyperloop for thirty seconds, I can pay Andy Ryan and leave...',
    cooldownLine:
      'Busy firing the entire safety department and re-coding my rocket telemetry from first principles on my phone. Check back in a couple of minutes—very hardcore stuff.',
    rewardBookId: 'billionaire_book_mask',
    rounds: [
      {
        roundNumber: 1,
        topicLabel: 'Round 1 · Hardcore 100-Hour Mars Screening',
        prompt:
          'First-principles question, tailor: Your Spad-Aina garment workshop is behind schedule. Do you hire rested workers, or do you unleash TRUE multi-planetary endurance?',
        choices: [
          {
            id: 'mask_r1_right',
            label: 'Fire half the floor, rename the loom "X-Loom," and sleep under the sewing machine for 110 hours a week!',
            isRight: true,
            billionaireReply:
              'LMAO!! EXTREMELY HARDCORE!! Yes!! Delete the part, delete the sleep, delete the cushions—first principles pure physics!! Haha, "X-Loom," I am stealing that and posting it with a fire emoji! Catch $150 CAD from my Mars fuel sack!',
            dillonAside:
              'I just advocated for Foreman Malachi’s dream nightmare out loud on Yonge Street. At least $150 CAD softens the self-loathing.'
          },
          {
            id: 'mask_r1_wrong_a',
            label: 'Give everyone an eight-hour shift, dry socks, and a paid lunch break.',
            isRight: false,
            billionaireReply:
              'Oof. Mega cringe. Eight-hour shifts?! Civilization will NEVER reach Mars if people insist on "dry socks" and "circadian rhythms"! Zero hardcore endurance—you are blocked from my underground tunnel!',
            dillonAside:
              'Apparently wanting dry socks at 3:33 AM is what stops humanity from colonizing the red planet.'
          },
          {
            id: 'mask_r1_wrong_b',
            label: 'Point out that a tunnel for four cars is just a worse subway.',
            isRight: false,
            billionaireReply:
              'Wrong!! Subways do not have rainbow LED strips or my name stenciled on the concrete! You are thinking by analogy instead of first principles! Come back when your willpower hits escape velocity!',
            dillonAside:
              'He genuinely believes colored ceiling LEDs overturn a century of civil engineering.'
          }
        ],
        cashReward: 150,
        poultryReward: 0
      },
      {
        roundNumber: 2,
        topicLabel: 'Round 2 · X-Brand & Rocket Telemetry Endurance',
        prompt:
          'Imagine our stainless-steel starship explodes forty seconds over Lake Aleister in a shower of crimson sparks. How does a true willpower titan frame this milestone?',
        choices: [
          {
            id: 'mask_r2_wrong_a',
            label: 'Admit the rocket blew up and apologize to the startled harbourfront seagulls.',
            isRight: false,
            billionaireReply:
              'Weak! Legacy-media mindset! Never apologize to seagulls—seagulls are barely a Type 0 civilization! You clearly lack the grit to survive a single board call on Mars!',
            dillonAside:
              'He just called Lake Aleister seagulls a Type 0 civilization.'
          },
          {
            id: 'mask_r2_right',
            label: 'Celebrate a "Rapid Unscheduled Disassembly," post a decade-old meme, and demand mandatory overtime!',
            isRight: true,
            billionaireReply:
              'BINGO!! Rapid Unscheduled Disassembly = massive data win!! Plus a spicy meme at 3:33 AM so everybody knows I am totally unfazed! Epic endurance mindset—take $100 CAD and three protein rations from my rocket pantry!',
            dillonAside:
              'He literally threw $100 and three rations at me while giggling at his own phone screen. I need a quiet armchair immediately.'
          },
          {
            id: 'mask_r2_wrong_b',
            label: 'Quote Crowley’s Atu XVI The Tower on hubris meeting lightning.',
            isRight: false,
            billionaireReply:
              'Wait, "The Tower"? Sounds like a legacy skyscraper with terrible thrust-to-weight ratio! Read physics textbooks instead of medieval tarot decks, bro! Zero Mars endurance!',
            dillonAside:
              'Even Brother Tahuti has more self-awareness than this man.'
          }
        ],
        cashReward: 100,
        poultryReward: 3
      },
      {
        roundNumber: 3,
        topicLabel: 'Round 3 · Final Hyperloop Overlord Verification',
        prompt:
          'Final hardcore check: We are launching the First-Principles Colony on Mars tomorrow. What is the ONLY currency and daily routine worthy of our stainless-steel pioneers?',
        choices: [
          {
            id: 'mask_r3_wrong_a',
            label: 'Quiet libraries, warm tea, and not letting one guy own the oxygen supply?',
            isRight: false,
            billionaireReply:
              'Boring!! Sounds like a sleepy Earth bookstore! If one visionary does not personally meter the Martian oxygen via blue checkmarks, how do we verify who is truly hardcore?! Try again!',
            dillonAside:
              'Subscription-tiered Martian oxygen. Honestly, I should not have given him the idea.'
          },
          {
            id: 'mask_r3_right',
            label: 'Monopolizing Mars bandwidth, 4 AM steel-floor naps, and calling unpaid overtime "endurance synergy"!',
            isRight: true,
            billionaireReply:
              '1000%!! "Endurance synergy" on Martian bandwidth!! You have achieved full hardcore enlightenment!! Take $125 CAD AND my ultra-rare stainless-steel manifesto, "First Principles of Mars: Sleeping Under the Factory Conveyors"!',
            dillonAside:
              'My soul just shed three layers of enamel saying "endurance synergy," yet this ridiculous steel-bound book and $125 are mine.'
          },
          {
            id: 'mask_r3_wrong_b',
            label: 'Fix Earth’s flooded crimson sidewalks before moving to a freezing dust rock.',
            isRight: false,
            billionaireReply:
              'Earth is literally a beta build, dude! Real endurance means abandoning wet puddles for radiation deserts with zero atmosphere! Insufficient cosmic grit—step aside!',
            dillonAside:
              'Calling planet Earth a "beta build" while standing ankle-deep in Yonge Street.'
          }
        ],
        cashReward: 125,
        poultryReward: 0,
        rewardBookId: 'billionaire_book_mask'
      }
    ],
    repeatRewardCycle: [
      { cashReward: 165, poultryReward: 0 },
      { cashReward: 0, poultryReward: 4 }
    ],
    quote: 'Sleep is a legacy bug; real endurance sleeps diagonally on brushed steel.',
    quoteAuthor: 'Allen Mask (Yonge-Aeon First-Principles Rant)'
  },

  // =========================================================================
  // 3. SIMP OLDGUY (Sam Altman parody) — Bay of Binah Financial Canyon
  // =========================================================================
  {
    id: 'wanderer_simp_oldguy',
    name: 'Simp Oldguy',
    title: 'Exponential Scaling Visionary & Trillion-Dollar Compute Prophet',
    parodyOf: 'Sam Altman',
    district: 'Bay of Binah Obsidian Necropolis',
    locationLabel: 'Bay of Binah Canyon (Between King Sol & Astral Front)',
    pos: { x: 12, z: 64 },
    accentHex: 0x5ee0b5,
    accentColor: '#5ee0b5',
    tieColor: 0x2db88f,
    suitHex: 0x232930,
    preferredModelSlot: 'npc_variant_14',
    relatedArcanaId: 'major_1',
    relatedArcanaName: 'The Magus',
    greeting:
      'Hey—super-cool coat, honestly super-exciting aesthetic. I am Simp Oldguy. Look, I know Toronno feels kinda compute-constrained right now, but scaling laws are basically about to make every tailor, poet, and bookstore obsolete by next quarter—in a really warm, deeply empowering way.',
    willpowerLecture:
      'People keep asking me how to cultivate exponential willpower. It is honestly super-simple: stop thinking linearly, embrace the intelligence age, and help me raise seven trillion dollars to turn Lake Aleister into liquid cooling for my next cluster! Ready for a quick exponential-endurance alignment check?',
    dillonReluctance:
      'His vocal fry is vibrating at the exact frequency of a dying fluorescent tube, yet that burlap money sack beside his sneakers is practically begging to pay my Spad-Aina rent...',
    cooldownLine:
      'Super-sorry, I am literally hopping on a quick seven-trillion-dollar sovereign-fund call about our next vague teaser tweet. Swing back in a couple of minutes, it is gonna be wild.',
    rewardBookId: 'billionaire_book_oldguy',
    rounds: [
      {
        roundNumber: 1,
        topicLabel: 'Round 1 · Exponential Compute & Scaling Willpower',
        prompt:
          'Okay, super-curious how you think about this: Suppose every author in Toronno spent twenty years writing quiet philosophy books. How do we scale that with TRUE exponential willpower?',
        choices: [
          {
            id: 'oldguy_r1_wrong_a',
            label: 'Pay the authors fairly and read their books slowly in a lamplit shop.',
            isRight: false,
            billionaireReply:
              'Mmm, yeah, totally hear that, super-nostalgic vibe—except linear human reading just does not hit our scaling curve, you know? Kind of a low-agency mindset. Come back when you feel the exponentials!',
            dillonAside:
              'He just called paying writers and reading books a "low-agency nostalgic vibe."'
          },
          {
            id: 'oldguy_r1_wrong_b',
            label: 'Ask what your model actually produces besides confident hallucinations about Tarot.',
            isRight: false,
            billionaireReply:
              'Whoa, super-cynical energy! Wait till you see the next version we are definitely not showing you yet—it literally gave me chills! Honestly, you lack visionary endurance right now.',
            dillonAside:
              'Ah yes, the classic "it gave me chills behind closed doors" proof.'
          },
          {
            id: 'oldguy_r1_right',
            label: 'Ingest every book on Bay Street for free, call it "democratizing abundance," and raise $7 trillion for GPUs!',
            isRight: true,
            billionaireReply:
              'YES!! Oh man, you totally get the curve!! "Democratizing abundance" on a seven-trillion-dollar GPU cluster—that is literally super-exciting exponential willpower! Here is $120 CAD from my seed-round burlap pile!',
            dillonAside:
              'Every bookseller on Bloor would rightly throw a Plotinus hardcover at my head for saying that. Still... $120 CAD.'
          }
        ],
        cashReward: 120,
        poultryReward: 0
      },
      {
        roundNumber: 2,
        topicLabel: 'Round 2 · Liquid-Cooled Lake Aleister Endurance',
        prompt:
          'Hypothetically, our next datacenter consumes the entire hydroelectric grid of Ontario and boils half of Lake Aleister just to generate slightly smoother rhyming emails. What is the high-endurance response?',
        choices: [
          {
            id: 'oldguy_r2_right',
            label: 'Build three more megaclusters—obviously the AGI will invent a cooler lake once we hit the next order of magnitude!',
            isRight: true,
            billionaireReply:
              'Ooh, CHILLS!! Literally chills! Yes—you solve compute-heat with MORE compute! That is peak exponential endurance right there! Take $100 CAD plus three fresh rations from our wellness micro-kitchen!',
            dillonAside:
              'He actually shivered with joy at the phrase "invent a cooler lake." At least my satchel is heavier.'
          },
          {
            id: 'oldguy_r2_wrong_a',
            label: 'Maybe leave Lake Aleister unboiled and let people write their own emails?',
            isRight: false,
            billionaireReply:
              'Ugh, such a flat-curve take! Humans writing their own emails is super-unoptimized friction. Zero exponential willpower—go meditate on a log-scale chart and try again!',
            dillonAside:
              'Writing a two-sentence note to a friend is now "unoptimized friction."'
          },
          {
            id: 'oldguy_r2_wrong_b',
            label: 'Check whether your non-profit charter actually lets you boil a Great Lake.',
            isRight: false,
            billionaireReply:
              'Haha, yeah, we restructured that charter last Tuesday into a super-capped-uncapped-public-benefit vibe! Honestly, nitpicking governance shows weak founder stamina.',
            dillonAside:
              '"Super-capped-uncapped-public-benefit vibe" might be the bleakest phrase ever spoken on Bay Street.'
          }
        ],
        cashReward: 100,
        poultryReward: 3
      },
      {
        roundNumber: 3,
        topicLabel: 'Round 3 · Final Intelligence-Age Vibe Check',
        prompt:
          'Last question, Dillon—and be super-honest: When the Intelligence Age lands in like six months (or maybe eighteen, super-hard to say), what gives a person unstoppable willpower?',
        choices: [
          {
            id: 'oldguy_r3_right',
            label: 'Posting cryptic lowercase tweets, fasting on cold-brew compute hype, and trusting the scaling curve with your soul!',
            isRight: true,
            billionaireReply:
              'WHOA!! Lowercase cryptic tweets plus unconditional faith in the scaling curve?! You are literally ready for the Singularity!! Take $125 CAD AND my ultra-rare signed folio, "Scaling Laws of the Trillion-Dollar Datacenter"!',
            dillonAside:
              'All it took to earn a rare collectible folio and $125 was praising lowercase hype tweets. Toronno is deeply broken.'
          },
          {
            id: 'oldguy_r3_wrong_a',
            label: 'Quiet human craft, honest friendship, and knowing your own True Will.',
            isRight: false,
            billionaireReply:
              'Sweet, super-retro, love that for you—except True Will does not scale to ten million tokens per second! You really need more high-growth endurance before we partner up.',
            dillonAside:
              'True Will has officially failed a quarterly benchmark review.'
          },
          {
            id: 'oldguy_r3_wrong_b',
            label: 'Asking why your "non-profit" needs a giant burlap sack of gold bullion on Bay Street.',
            isRight: false,
            billionaireReply:
              'That burlap sack is purely for mission-aligned safety compute! Honestly, asking about the gold coins is super-distracting from our collective future. Come back with better vibes!',
            dillonAside:
              'Mission-aligned rubies and gold bars. Of course.'
          }
        ],
        cashReward: 125,
        poultryReward: 0,
        rewardBookId: 'billionaire_book_oldguy'
      }
    ],
    repeatRewardCycle: [
      { cashReward: 155, poultryReward: 0 },
      { cashReward: 0, poultryReward: 4 }
    ],
    quote: 'Everything is about to be super-exciting once we scale past linear reality.',
    quoteAuthor: 'Simp Oldguy (Bay of Binah Compute Sermon)'
  },

  // =========================================================================
  // 4. MARIO AMADEUS (Dario Amodei parody) — Astral Front Financial Corridor
  // =========================================================================
  {
    id: 'wanderer_mario_amadeus',
    name: 'Mario Amadeus',
    title: 'Solemn Existential-Risk Custodian & Series-Z Safety Visionary',
    parodyOf: 'Dario Amodei',
    district: 'Bay of Binah Obsidian Necropolis',
    locationLabel: 'Astral Front Financial Corridor',
    pos: { x: 32, z: 76 },
    accentHex: 0xd99b66,
    accentColor: '#d99b66',
    tieColor: 0xa85d32,
    suitHex: 0x292220,
    preferredModelSlot: 'npc_variant_16',
    relatedArcanaId: 'swords_9',
    relatedArcanaName: 'Nine of Swords',
    greeting:
      'Please—lower your voice, tailor, the existential stakes are simply too grave for casual banter. I am Mario Amadeus. My internal charts indicate a 99% chance of civilizational collapse by next Tuesday at 4:15 PM—which is precisely why we MUST raise another $30 billion by Friday to build an even bigger frontier cluster responsibly.',
    willpowerLecture:
      'Do you have any idea what kind of solemn moral endurance it takes to publish a 19,000-word essay warning humanity of imminent apocalypse BEFORE lunch, and then pitch sovereign wealth funds on exponential enterprise growth AFTER lunch?! Let me test whether your willpower can bear this dual burden of dread and fundraising.',
    dillonReluctance:
      'He looks like he is about to weep over the fate of mankind while aggressively polishing a solid-gold bullion bar. If I nod solemnly at his apocalypse-fundraising paradox, I can cover Andy Ryan’s lease...',
    cooldownLine:
      'Excuse me—I must draft a deeply sober 14,000-word footnote addendum warning Congress about Tuesday while simultaneously closing a $12 billion cloud compute tranche. Return in a couple of minutes.',
    rewardBookId: 'billionaire_book_amadeus',
    rounds: [
      {
        roundNumber: 1,
        topicLabel: 'Round 1 · Tuesday Apocalypse & Friday Series-Z Test',
        prompt:
          'Look me in the eye, Dillon: Suppose our next frontier system carries a 99% risk of destabilizing every human institution by next Tuesday. What does true responsible willpower demand?',
        choices: [
          {
            id: 'amadeus_r1_wrong_a',
            label: 'Unplug the servers right now and go read a nice book instead?',
            isRight: false,
            billionaireReply:
              'Unplug?! How dangerously naive! If WE stop racing toward the cliff, a slightly less polite competitor might reach the cliff three weeks earlier! Clearly you lack the grim, heroic endurance required for responsible acceleration!',
            dillonAside:
              'So the safest way to stop a train from flying off a cliff is to strap thirty billion dollars of jet fuel to our own locomotive.'
          },
          {
            id: 'amadeus_r1_right',
            label: 'Issue a solemn warning of doom by Tuesday—then sprint with relentless endurance to raise $30 billion by Friday so ONLY you build it!',
            isRight: true,
            billionaireReply:
              'EXACTLY!! Oh, thank goodness someone on Astral Front finally grasps nuanced catastrophic stewardship! Solemn dread paired with heroic Friday fundraising velocity! Here is $140 CAD from our Constitutional Safety Reserve!',
            dillonAside:
              'My conscience just filed a formal complaint, yet $140 CAD is practically whispering Andy Ryan’s name.'
          },
          {
            id: 'amadeus_r1_wrong_b',
            label: 'Ask whether the 99% doom statistic is mostly a marketing pitch for investors.',
            isRight: false,
            billionaireReply:
              'How dare you suggest existential terror is merely a valuation multiplier?! My brow is furrowed at a scientifically calibrated 42-degree angle! You lack the solemn endurance for this corridor—come back later!',
            dillonAside:
              'He genuinely just boasted about the angle of his worried eyebrows.'
          }
        ],
        cashReward: 140,
        poultryReward: 0
      },
      {
        roundNumber: 2,
        topicLabel: 'Round 2 · 19,000-Word Essay Endurance Audit',
        prompt:
          'A skeptical regulator asks how we guarantee our trillion-parameter oracle won’t turn downtown Toronno into paperclips while we scale revenue 400%. How does a master of moral endurance reply?',
        choices: [
          {
            id: 'amadeus_r2_wrong_a',
            label: 'Accept independent public oversight and slow down until it is actually proven safe.',
            isRight: false,
            billionaireReply:
              'Slow down?! While rival labs are barely writing 4,000-word blog posts?! No! Only self-drafted ethical manifestos paired with relentless fundraising stamina can save civilization! Insufficient rigor!',
            dillonAside:
              'Word count as a substitute for brakes. Pure Financial District logic.'
          },
          {
            id: 'amadeus_r2_wrong_b',
            label: 'Suggest that Aleister Crowley’s Liber Librae already solved balance in two pages.',
            isRight: false,
            billionaireReply:
              'Two pages?! Unacceptable! Nobody takes an apocalyptic warning seriously under fifteen thousand words and six nested parenthetical caveats! Your endurance for verbose dread is woefully underdeveloped!',
            dillonAside:
              'If you cannot explain your morals in under nineteen thousand words, maybe you are just stalling.'
          },
          {
            id: 'amadeus_r2_right',
            label: 'Publish a deeply earnest 22,000-word essay titled "The Quiet Gravity of Scaling," add three polite guardrails, and close the $30B round!',
            isRight: true,
            billionaireReply:
              'YES!! "The Quiet Gravity of Scaling"—I can already hear the hushed applause at Davos!! What extraordinary solemn endurance! Take $100 CAD plus three ethically audited rations from our emergency bunker!',
            dillonAside:
              'I literally improvised a fake pretentious essay title and he wrote it down in a leather notebook while handing me $100.'
          }
        ],
        cashReward: 100,
        poultryReward: 3
      },
      {
        roundNumber: 3,
        topicLabel: 'Round 3 · Final Civilizational-Risk & Valuation Exam',
        prompt:
          'Final test of solemn willpower, tailor: Five days until Tuesday’s projected civilizational inflection point. What keeps a true safety custodian awake through a 95-hour fundraising sprint?',
        choices: [
          {
            id: 'amadeus_r3_right',
            label: 'Unshakeable existential anguish, 4 AM policy-essay endurance, and the noble duty to capture a $500B valuation before the rivals do!',
            isRight: true,
            billionaireReply:
              'Bravo... truly, deeply, gravely bravo. Few mortals comprehend the lonely courage of raising half a trillion dollars with a heavy heart! Take $125 CAD AND my ultra-rare linen edition, "Machines of Loving Dread"!',
            dillonAside:
              'Raising half a trillion dollars with a heavy heart. Somehow I feel dirtier than after wading through the Lower Don canal.'
          },
          {
            id: 'amadeus_r3_wrong_a',
            label: 'Maybe drinking chamomile tea and admitting nobody actually knows what happens next Tuesday?',
            isRight: false,
            billionaireReply:
              'Humility about timelines?! Do you realize how flat our Series-Z pitch deck would look if we admitted we were guessing?! Zero apocalyptic endurance—step back from the bullion!',
            dillonAside:
              'Honesty would ruin the pitch deck. At least he almost admitted it.'
          },
          {
            id: 'amadeus_r3_wrong_b',
            label: 'Asking why an existential-risk monk needs emeralds and gold bars beside his boots.',
            isRight: false,
            billionaireReply:
              'Those emeralds are strictly a strategic compute-hedging reserve for the betterment of humanity! Your inability to grasp solemn capital endurance disqualifies you—try again!',
            dillonAside:
              'Strategic compute-hedging emeralds. Right.'
          }
        ],
        cashReward: 125,
        poultryReward: 0,
        rewardBookId: 'billionaire_book_amadeus'
      }
    ],
    repeatRewardCycle: [
      { cashReward: 170, poultryReward: 0 },
      { cashReward: 0, poultryReward: 4 }
    ],
    quote: 'There is a 99% chance civilization ends Tuesday, so please wire $30 billion by Friday.',
    quoteAuthor: 'Mario Amadeus (Astral Front Safety Briefing)'
  },

  // =========================================================================
  // 5. JACK BENZOS (Jeff Bezos parody) — Harbourfront Logistics Pier
  // =========================================================================
  {
    id: 'wanderer_jack_benzos',
    name: 'Jack Benzos',
    title: 'Day-One Orbital Fulfillment Magnate & Prime Logistics Titan',
    parodyOf: 'Jeff Bezos',
    district: 'Harbour-Veil Black Quay',
    locationLabel: "Queen's Key Quay & Bay of Binah",
    pos: { x: 12, z: 102 },
    accentHex: 0xffa833,
    accentColor: '#ffa833',
    tieColor: 0xe07b1a,
    suitHex: 0x1c2430,
    preferredModelSlot: 'npc_variant_13',
    relatedArcanaId: 'disks_6',
    relatedArcanaName: 'Six of Disks',
    greeting:
      'BWAHAHAHA!! Look at this waterfront, tailor—prime two-day drone real estate wasted on "scenic fog"! I am Jack Benzos! Tip my Stetson, strap on a fulfillment scanner, and tell me: are you living with Day 1 customer-obsessed endurance, or are you already rotting in Day 2 complacency?!',
    willpowerLecture:
      'I started by shipping paperbacks off a plywood door, and now I shoot myself into the stratosphere wearing a cowboy hat while measuring warehouse footsteps to the millisecond! Every quiet bookstore in Toronno is just an inefficient fulfillment node waiting to be crushed by relentless willpower! Think you can survive my six-page silent memo audit?',
    dillonReluctance:
      'His booming laugh just rattled three mooring bollards on Queen’s Key Quay. He is literally the mortal enemy of every independent bookshop I have ever dreamed of owning—yet I still need rent money...',
    cooldownLine:
      'BWAHAHA! Hold your parcel, pal—my superyacht tender needs a two-minute crane realignment and I am reading a silent six-page memo about drone acoustics. Swing back shortly!',
    rewardBookId: 'billionaire_book_benzos',
    rounds: [
      {
        roundNumber: 1,
        topicLabel: 'Round 1 · Day-One Fulfillment Endurance Test',
        prompt:
          'Scenario: A Toronno customer clicks "Buy Now" on a single paperclip at 3:33 AM during a crimson flood. What is the TRUE Day-One willpower standard?',
        choices: [
          {
            id: 'benzos_r1_right',
            label: 'Launch a shrieking harbourfront drone in forty minutes, pack the paperclip in a fridge-sized box, and dock the packer’s break if they blink!',
            isRight: true,
            billionaireReply:
              'BWAHAHAHA!! YES!! Customer obsession!! Forty-minute flood-drone velocity AND zero idle blinking on the warehouse floor!! That is pure Day 1 endurance!! Grab $160 CAD straight out of my Prime burlap sack!',
            dillonAside:
              'I feel like a traitor to every working tailor in Toronno. Still, $160 CAD pays more than Andy Ryan’s entire initial lease!'
          },
          {
            id: 'benzos_r1_wrong_a',
            label: 'Tell them to wait until morning and walk down to the corner hardware store.',
            isRight: false,
            billionaireReply:
              'DAY TWO STAGNATION!! Waiting until morning?! Walking to a local shop?! That soft, cozy laziness is why independent retailers get steamrolled by logistics titans! Zero endurance—dismissed!',
            dillonAside:
              'Apparently waiting until sunrise for one paperclip is the death of capitalism.'
          },
          {
            id: 'benzos_r1_wrong_b',
            label: 'Suggest that workers deserve chairs, breaks, and dignified hours.',
            isRight: false,
            billionaireReply:
              'Chairs?! Do you see chairs inside a rocket capsule?! Wait—yes, okay, my rocket has reclining leather seats, BUT THAT IS DIFFERENT! You lack relentless metric willpower—try again!',
            dillonAside:
              'Reclining leather seats for space tourists, stopwatches for everyone else.'
          }
        ],
        cashReward: 160,
        poultryReward: 0
      },
      {
        roundNumber: 2,
        topicLabel: 'Round 2 · Six-Page Silent Memo & Cowboy-Rocket Audit',
        prompt:
          'You just returned from eleven exhilarating minutes at the edge of space in a cowboy hat. Your exhausted warehouse staff asks for a modest raise. How do you demonstrate leadership endurance?',
        choices: [
          {
            id: 'benzos_r2_wrong_a',
            label: 'Share the windfall and fund cozy neighborhood bookshops along Spad-Aina.',
            isRight: false,
            billionaireReply:
              'BWAHAHA—wait, are you serious?! Cozy bookshops?! I spent twenty-five years replacing cozy bookshops with beige cardboard smiles! Insufficient killer instinct—back to the sorting belt!',
            dillonAside:
              'He laughed so loud a Harbourfront ferry horn honked back in self-defense.'
          },
          {
            id: 'benzos_r2_right',
            label: 'Thank them warmly for paying for your cowboy rocket, ban PowerPoint, and hand out a silent six-page memo on frugality!',
            isRight: true,
            billionaireReply:
              'OH!! PURE LEADERSHIP PRINCIPLE #9: FRUGALITY!! Thanking the packers for funding my space flight while banning slide decks—that is peak Day-One willpower! Take $100 CAD and three Prime-delivered rations!',
            dillonAside:
              'I actually got a hundred bucks for quoting "Frugality" to a man standing beside a pile of rubies and bullion.'
          },
          {
            id: 'benzos_r2_wrong_b',
            label: 'Ask why his rocket looks suspiciously like a giant brass doorknob.',
            isRight: false,
            billionaireReply:
              'That is AERODYNAMIC OPTIMIZATION, pal! Every great pioneer endures ridicule from ground-bound tailors! Come back when you respect orbital logistics!',
            dillonAside:
              'Touchy subject. Noted.'
          }
        ],
        cashReward: 100,
        poultryReward: 3
      },
      {
        roundNumber: 3,
        topicLabel: 'Round 3 · Final Prime-Overlord Endurance Check',
        prompt:
          'Last question before my drone courier leaves the pier: What is the single noblest destiny for every brick storefront in downtown Toronno?',
        choices: [
          {
            id: 'benzos_r3_wrong_a',
            label: 'Warm, weird, locally owned bookshops where nobody times your bathroom breaks.',
            isRight: false,
            billionaireReply:
              'UGH! Day 2 nostalgia! Warmth and weirdness have terrible throughput per square foot! Come back when your endurance is barcode-verified!',
            dillonAside:
              'Barcode-verified endurance. I cannot wait to open my bookshop purely out of spite.'
          },
          {
            id: 'benzos_r3_wrong_b',
            label: 'Quote Crowley on avoiding lust of result and respecting every sovereign soul.',
            isRight: false,
            billionaireReply:
              'No lust of result?! Our ENTIRE quarterly dashboard IS lust of result measured in two-day shipping conversions! Fail! Dismissed!',
            dillonAside:
              'Crowley vs. quarterly conversion dashboards: Crowley wins on soul, Benzos wins on cardboard.'
          },
          {
            id: 'benzos_r3_right',
            label: 'High-velocity Day-One fulfillment hubs run on relentless 4 AM metric grit and drone-delivered customer obsession!',
            isRight: true,
            billionaireReply:
              'BWAHAHAHA!! RING THE WAREHOUSE BELL!! You just passed the Prime Endurance Gauntlet with five-star velocity!! Take $125 CAD AND my ultra-rare cardboard-boxed hardcover, "Day One Forever: Six-Page Memos From the Orbital Warehouse"!',
            dillonAside:
              'It really came wrapped in six feet of plastic air pillows. At least $125 CAD and a rare book make the nausea worthwhile.'
          }
        ],
        cashReward: 125,
        poultryReward: 0,
        rewardBookId: 'billionaire_book_benzos'
      }
    ],
    repeatRewardCycle: [
      { cashReward: 180, poultryReward: 0 },
      { cashReward: 0, poultryReward: 4 }
    ],
    quote: 'It is always Day One—especially when your shift started yesterday.',
    quoteAuthor: 'Jack Benzos (Harbour-Veil Drone Pier)'
  },

  // =========================================================================
  // 6. MIKE SUGARMOUTAIN (Mark Zuckerberg parody) — Toronno Isles Ferry Esplanade
  // =========================================================================
  {
    id: 'wanderer_mike_sugarmountain',
    name: 'Mike Sugarmountain',
    title: 'Authentic Human-Connection Architect & Brisket-Smoking Metaverse Sovereign',
    parodyOf: 'Mark Zuckerberg',
    district: 'Eastern Ferry Esplanade',
    locationLabel: 'Toronno Isles Ferry Esplanade',
    pos: { x: 36, z: 120 },
    accentHex: 0x5a88ff,
    accentColor: '#5a88ff',
    tieColor: 0x3b66d9,
    suitHex: 0x1d2333,
    preferredModelSlot: 'npc_variant_18',
    relatedArcanaId: 'cups_7',
    relatedArcanaName: 'Seven of Cups',
    greeting:
      'Hello, fellow human citizen. I am currently standing on this lakeside promenade enjoying normal outdoor oxygen and smoking meats. I am Mike Sugarmountain. Before I return to jiu-jitsu and building authentic virtual rooms where nobody has legs, let us evaluate your engagement-graph willpower.',
    willpowerLecture:
      'Humans often think connection happens organically in cozy Spad-Aina bookshops. Incorrect! True connection requires strapping a two-pound glossy headset onto your face for fourteen hours while my algorithm maximizes high-arousal emotional engagement! Do you have the calm, unblinking endurance to scale human willpower with me?',
    dillonReluctance:
      'He has not blinked once since I walked up, and there is a faintly glowing bottle of barbecue sauce tucked beside his gold bullion pile. Still, rent money is rent money...',
    cooldownLine:
      'One moment, fellow mammal—my hydration timer is alerting me to drink room-temperature water and baste a virtual brisket before jiu-jitsu sparring. Please re-ping my social graph in a couple of minutes.',
    rewardBookId: 'billionaire_book_sugarmountain',
    rounds: [
      {
        roundNumber: 1,
        topicLabel: 'Round 1 · Authentic Legless-Avatar Endurance Test',
        prompt:
          'Fellow human, query one: People in Toronno keep meeting face-to-face in messy rainy alleys with actual legs. How does a high-endurance visionary upgrade their social lives?',
        choices: [
          {
            id: 'sugar_r1_wrong_a',
            label: 'Let them keep hanging out in real bookshops and walking on real legs.',
            isRight: false,
            billionaireReply:
              'Error—I mean, fascinatingly retro perspective! Real legs are terribly expensive to render and impossible to monetize via immersive billboard overlays! You lack metaverse willpower. Try again.',
            dillonAside:
              'He literally said "Error" out loud before catching himself.'
          },
          {
            id: 'sugar_r1_right',
            label: 'Move every Toronno hangout into a shiny legless VR plaza, serve smoked brisket emojis, and harvest their entire engagement graph!',
            isRight: true,
            billionaireReply:
              'Affirmative!! Ha. Ha. Ha. That activates my human pleasure centers! Legless VR plazas PLUS smoked brisket synergy PLUS deep engagement-graph harvesting—extraordinary willpower!! Accept $115 CAD from my liquidity sack!',
            dillonAside:
              'He laughed in three distinct evenly-spaced syllables: "Ha. Ha. Ha." At least the $115 CAD looks real.'
          },
          {
            id: 'sugar_r1_wrong_b',
            label: 'Ask why he keeps a bottle of barbecue sauce next to his gold bullion like a bookend.',
            isRight: false,
            billionaireReply:
              'Sweet smoked condiments are a statistically validated indicator of relatable backyard humanity! Questioning my brisket aesthetics demonstrates weak social-graph endurance. Session terminated.',
            dillonAside:
              'Nobody who actually enjoys barbecue describes it as "a statistically validated indicator of relatable backyard humanity."'
          }
        ],
        cashReward: 115,
        poultryReward: 0
      },
      {
        roundNumber: 2,
        topicLabel: 'Round 2 · Jiu-Jitsu & Outrage-Algorithm Stamina',
        prompt:
          'Suppose two Toronno wizards are calmly agreeing about Qabalah in a group chat. Engagement minutes are dipping! What is the elite, jiu-jitsu-disciplined willpower pivot?',
        choices: [
          {
            id: 'sugar_r2_wrong_a',
            label: 'Leave them alone—calm agreement is actually healthy for human beings.',
            isRight: false,
            billionaireReply:
              'Calm agreement produces 64% lower scroll velocity! How will we fund seventeen billion dollars of VR headset prototypes if citizens feel calm?! Insufficient growth endurance!',
            dillonAside:
              'Peace of mind is officially bad for scroll velocity.'
          },
          {
            id: 'sugar_r2_wrong_b',
            label: 'Recommend they put down their phones and practice harpocratic Silence.',
            isRight: false,
            billionaireReply:
              'Silence?! Zero clicks, zero reactions, zero ad impressions! Harpocrates would have been downranked out of the feed in 2014! Return when your engagement willpower matures!',
            dillonAside:
              'Imagine downranking the ancient Egyptian God of Silence for low click-through rate.'
          },
          {
            id: 'sugar_r2_right',
            label: 'Boost the angriest comment 500% to maximize session duration, then hit a 5 AM jiu-jitsu choke-hold to build founder endurance!',
            isRight: true,
            billionaireReply:
              'Optimal!! Maximum session duration paired with 5 AM martial-arts discipline!! You truly understand how to scale human willpower while smoking meats!! Receive $100 CAD and three protein rations from my backyard smoker!',
            dillonAside:
              'I think Coalbucket and Mike Sugarmountain would actually get along terrifyingly well.'
          }
        ],
        cashReward: 100,
        poultryReward: 3
      },
      {
        roundNumber: 3,
        topicLabel: 'Round 3 · Final Mammalian-Connection & Metaverse Exam',
        prompt:
          'Final verification, Dillon: When we finally upload all of Toronno into our horizon cloud, what proves a citizen possesses peak billionaire endurance?',
        choices: [
          {
            id: 'sugar_r3_right',
            label: 'Unblinking 18-hour headset grit, gold-chain jiu-jitsu confidence, and turning every human friendship into monetizable telemetry!',
            isRight: true,
            billionaireReply:
              'YES!! Ha. Ha. Ha! Unblinking headset grit AND monetizable friendship telemetry!! I am experiencing genuine pride emotion right now! Take $125 CAD AND my ultra-rare cobalt hardcover, "Smoked Brisket in the Legless Metaverse"!',
            dillonAside:
              'He handed me $125 and a glossy book about legless avatars while still not blinking once. I am going straight to a normal bookstore to recover.'
          },
          {
            id: 'sugar_r3_wrong_a',
            label: 'Knowing someone’s voice without an ad profile attached to their name.',
            isRight: false,
            billionaireReply:
              'Unindexed offline friendships are basically wasted dark data! Clearly you have not trained your endurance in our immersive virtual conference room. Come back later!',
            dillonAside:
              'My real-world friendships are now "wasted dark data."'
          },
          {
            id: 'sugar_r3_wrong_b',
            label: 'Politely suggesting he blink at least once before the ferry arrives.',
            isRight: false,
            billionaireReply:
              'Blinking wastes 0.3 seconds of high-resolution visual telemetry per cycle! Real willpower keeps eyelids optimized at 100% uptime! Dismissed!',
            dillonAside:
              'Eyelid uptime optimization. I have truly seen everything on Lake Aleister now.'
          }
        ],
        cashReward: 125,
        poultryReward: 0,
        rewardBookId: 'billionaire_book_sugarmountain'
      }
    ],
    repeatRewardCycle: [
      { cashReward: 130, poultryReward: 0 },
      { cashReward: 0, poultryReward: 4 }
    ],
    quote: 'Nothing says authentic human connection like smoking brisket in a legless virtual plaza.',
    quoteAuthor: 'Mike Sugarmountain (Ferry Esplanade Telemetry Log)'
  }
];

const BILLIONAIRE_BY_ID: Record<string, BillionaireNpcSpec> = Object.fromEntries(
  BILLIONAIRE_SPECS.map((spec) => [spec.id, spec])
);

const BILLIONAIRE_BOOK_BY_ID: Record<string, SecretQuestRewardBook> = Object.fromEntries(
  BILLIONAIRE_RARE_BOOKS.map((book) => [book.id, book])
);

export function isBillionaireId(id: string): id is BillionaireNpcId {
  return Object.prototype.hasOwnProperty.call(BILLIONAIRE_BY_ID, id);
}

export function getBillionaireById(id: string): BillionaireNpcSpec | undefined {
  return BILLIONAIRE_BY_ID[id];
}

export function getBillionaireBookById(bookId: string): SecretQuestRewardBook | undefined {
  return BILLIONAIRE_BOOK_BY_ID[bookId];
}

/**
 * Resolves the active test round and reward for a billionaire given how many times
 * Dillon has already passed their willpower & endurance test (`completedCount`).
 * - 0 -> Round 1 ($115-$160 CAD)
 * - 1 -> Round 2 (+3 Unfeathered Poultry / Organic Tofu + $100 CAD)
 * - 2 -> Round 3 (Super-Rare Collectible Book + $125 CAD)
 * - 3+ -> Cycles through rounds 1..3 for fresh dialogue while alternating generous
 *         $130-$180 CAD or +4 Poultry/Tofu repeat rewards!
 */
export function getBillionaireActiveTest(
  spec: BillionaireNpcSpec,
  completedCount: number
): {
  round: BillionaireTestRound;
  cashReward: number;
  poultryReward: number;
  rewardBookId?: string;
  isRepeatBonus: boolean;
} {
  const safeCount = Math.max(0, Math.floor(completedCount));
  if (safeCount < spec.rounds.length) {
    const round = spec.rounds[safeCount];
    return {
      round,
      cashReward: round.cashReward,
      poultryReward: round.poultryReward,
      rewardBookId: round.rewardBookId,
      isRepeatBonus: false
    };
  }
  const round = spec.rounds[safeCount % spec.rounds.length];
  const repeatIdx = (safeCount - spec.rounds.length) % spec.repeatRewardCycle.length;
  const repeat = spec.repeatRewardCycle[repeatIdx];
  return {
    round,
    cashReward: repeat.cashReward,
    poultryReward: repeat.poultryReward,
    rewardBookId: undefined,
    isRepeatBonus: true
  };
}

/**
 * Drop-in `ExtraWanderer[]` array ready to be spread directly into `EXTRA_WANDERERS`
 * in `src/data/extraWanderers.ts`.
 */
export const BILLIONAIRE_WANDERERS: ExtraWanderer[] = BILLIONAIRE_SPECS.map((b) => ({
  id: b.id,
  name: b.name,
  title: b.title,
  discipline: 'philosopher',
  parodyOf: b.parodyOf,
  district: b.district,
  pos: { x: b.pos.x, z: b.pos.z },
  accentHex: b.accentHex,
  relatedArcanaId: b.relatedArcanaId,
  relatedArcanaName: b.relatedArcanaName,
  greeting: b.greeting,
  ramblingTheory: b.willpowerLecture,
  questNudge: `Endure ${b.name}'s willpower & endurance interview at ${b.locationLabel} to earn CAD rent cash, rations, and a super-rare collectible book.`,
  dillonAttempt: b.dillonReluctance,
  interruption: b.cooldownLine,
  dillonSigh: b.dillonReluctance,
  quote: b.quote,
  quoteAuthor: b.quoteAuthor
}));
