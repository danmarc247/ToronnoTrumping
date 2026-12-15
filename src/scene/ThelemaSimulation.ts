import { looseSpeech } from '../data/gatheringNights';
import { THELEMA_NIGHT_TOPICS } from '../data/thelemaTopics';
import { EXTRA_THELEMA_NIGHT_TOPICS } from '../data/thelemaExpanded';
import { THELEMA_OVERTALK_VARIANTS } from '../data/thelemaVariants';
import { THELEMA_QUARREL_LINES } from '../data/thelemaQuarrelLines';

export interface ThelemaWizardMember {
  id: string;
  name: string;
  angle: number;
  radius: number;
  accentHex: string;
}

export interface LiveThelemaBubble {
  wizardId: string;
  speaker: string;
  text: string;
  localX: number;
  localZ: number;
  accentHex: string;
}

export interface LiveThelemaLine {
  id: string;
  speaker: string;
  text: string;
  accentHex: string;
  isDillon?: boolean;
}

export const THELEMA_WIZARDS: ThelemaWizardMember[] = [
  { id: 'wiz_darron', name: 'Darron', angle: 0.15, radius: 3.1, accentHex: '#f5c542' },
  { id: 'wiz_dirron', name: 'Dirron', angle: 0.98, radius: 3.3, accentHex: '#e89054' },
  { id: 'wiz_duroon', name: 'Duroon', angle: 1.82, radius: 3.0, accentHex: '#c8a6ff' },
  { id: 'wiz_dollon', name: 'Dollon', angle: 2.66, radius: 3.4, accentHex: '#7fd1ae' },
  { id: 'wiz_dellon', name: 'Dellon', angle: 3.48, radius: 3.1, accentHex: '#f08295' },
  { id: 'wiz_dorron', name: 'Dorron', angle: 4.34, radius: 3.2, accentHex: '#82c4f5' },
  { id: 'wiz_derron', name: 'Derron', angle: 5.15, radius: 3.3, accentHex: '#e8c47a' },
  { id: 'wiz_dyrron', name: 'Dyrron', angle: 5.85, radius: 2.9, accentHex: '#d494e8' }
];

const EXTRA_MEANDERING_LINES: Record<string, string[]> = {
  Darron: [
    'So if you fold Liber 777 diagonally across the Spadina streetcar map, the middle pillar lands directly on my dry cleaner.',
    'Wait, I read in Magick Without Tears that Saturn in Pisces explains why my landlord refuses to fix the radiator.',
    'No listen, if Kether is in Malkuth and Malkuth is in Kether, then technically I already paid my hydro bill.'
  ],
  Dirron: [
    'Has anyone actually checked whether the gulls by Lake Aleister fly in an invoking hexagram of Sol?',
    'My toaster burnt an exact outline of Atu XVI into rye bread this morning and I took it as career advice.',
    'If you hold a brass compass near a cold lager on Queen Street, the needle points straight toward Choronzon.'
  ],
  Duroon: [
    'Honestly, the whole problem with Western philosophy since Plato is nobody ever tried reciting Liber Resh before oat milk.',
    'I tried scrying the Thirty Aethyrs in a puddle outside Osgoode Hall and mostly just saw a wet raccoon.',
    'Count the syllables in "presto card reload failed" in Greek isopsephy, it is practically an Enochian Watchtower.'
  ],
  Dollon: [
    'I bought three pounds of beeswax in Kensington because my horoscope said Jupiter was entering my shelving unit.',
    'Everyone talks about the Holy Guardian Angel, nobody talks about how hard it is to find decent black wool socks.',
    'Strictly speaking, a delayed 504 streetcar is just an involuntary exercise in Dharana.'
  ],
  Dellon: [
    'Crowley climbed Kanchenjunga in tweed, so I should definitely be able to walk up Spadina without an umbrella.',
    'Yesterday I calculated my barista’s aura using the Hebrew alphabet and tipped seventeen percent for Tiphareth.',
    'Wait, did we ever decide whether the Abyss starts north of Bloor or south of Front Street?'
  ],
  Dorron: [
    'Look, Do What Thou Wilt is super simple until you try choosing between two identical vegetarian dumplings at 2 AM.',
    'My neighbor’s cat stared at my copy of The Book of Thoth for forty minutes, which clearly makes him a Grade 5=6.',
    'If the universe is 0 = 2, then losing one mitten on the ferry pier is mathematically a gain.'
  ],
  Derron: [
    'I started building a wooden baquet in my bathtub like Mesmer, and now my bathmat hums in B flat.',
    'You know what nobody mentions about the Golden Dawn? Their meeting minutes were probably four hours of arguing about snacks.',
    'Mars is squaring my microwave right now, so I am eating cold lentils out of respect for Geburah.'
  ],
  Dyrron: [
    'Last Tuesday I traced a banishing pentagram over a parking ticket and the ink ran, which feels significant.',
    'Wait, is the Scarlet Woman supposed to drink IPA or Belgian wheat? I brought both just in case.',
    'Someone told me Nietzsche never visited Toronno, which proves he only ever walked it on the astral plane.'
  ]
};

// Build a huge per-wizard meandering line bank from all canonical Thelema topic & variant corpora
const WIZARD_LINE_BANK: Record<string, string[]> = {};
for (const w of THELEMA_WIZARDS) {
  WIZARD_LINE_BANK[w.name] = [...(EXTRA_MEANDERING_LINES[w.name] ?? [])];
}

// Prioritize the 260+ dedicated indoor quarrelling & interrupting lines first!
for (const q of THELEMA_QUARREL_LINES) {
  const clean = q.text.trim();
  if (!clean) continue;
  if (WIZARD_LINE_BANK[q.speaker]) {
    WIZARD_LINE_BANK[q.speaker].push(clean);
  }
}

const ALL_TOPICS = [...THELEMA_NIGHT_TOPICS, ...EXTRA_THELEMA_NIGHT_TOPICS];
for (const topic of ALL_TOPICS) {
  for (const pt of topic.talkingPoints) {
    const clean = pt.line.replace(/^\[[^\]]+\]\s*/, '').trim();
    if (!clean) continue;
    if (WIZARD_LINE_BANK[pt.speaker]) {
      WIZARD_LINE_BANK[pt.speaker].push(clean);
    } else {
      WIZARD_LINE_BANK.Darron.push(clean);
    }
  }
}

for (const v of THELEMA_OVERTALK_VARIANTS) {
  for (const step of v.cascade) {
    if (step.speaker === 'ALL AT ONCE') continue;
    const clean = step.text.replace(/^\[[^\]]+\]\s*/, '').trim();
    if (!clean) continue;
    if (WIZARD_LINE_BANK[step.speaker]) {
      WIZARD_LINE_BANK[step.speaker].push(clean);
    }
  }
}

const ABSURD_ESCALATION_LINES: string[][] = [
  // Tier 1: Convoluted pub occultism & pedantic footnotes
  [
    'If you pay for a pint using only nickels, is that technically invoking Malkuth in Assiah?',
    'I aligned my umbrella handle with magnetic north and accidentally summoned a very polite raccoon.',
    'Everyone says Liber 777 is dense, yet nobody talks about how hard it is to read while eating salted peanuts.',
    'Technically my Presto card expired during Mercury retrograde, so the fare inspector is on the wrong astral plane.',
    'Did Crowley ever specify whether a proper magus folds his fitted sheet clockwise or widdershins?',
    'My toaster beeped ninety-three times last Tuesday and then just gave me mildly warm sourdough.',
    'Wait, if Kether is in Malkuth, does that mean the pub basement is secretly the highest penthouse in Toronno?',
    'I drew a hexagram on a coaster and the waiter thought I was ordering six baskets of fries.',
    'Hold on—if you spell "Spadina" backwards in cursive while squinting, it practically spells an obscure Enochian senior of Water.',
    'No, listen, I checked the 1909 Equinox errata slip and apparently the whole Abyss was supposed to be two blocks east of Yonge.',
    'Strictly speaking, paying $48 for biodynamic kale is an involuntary ordeal of Chesed, though my digestion did ascend.',
    'Wait—did Andy Ryan just threaten to resurrect Ayn Rand, or is that merely a Qliphothic allegory for commercial zoning?',
    'Somebody told me 6ixxer the Drake sits atop The Citadel because he misread "Watchtower of the South" as "VIP Bottle Service."',
    'Honestly, if Hairy Magg can freestyle on "Choronzon" in 87 BPM, why are we still arguing over how to pronounce Tiphareth?',
    'I tried calculating the exact gematria of my lease renewal and accidentally proved that Tuesday does not exist.',
    'My uncle swears Baron O’Borma answered his zoning appeal with "Yes, we can!" and then vanished into the fog.',
    'Wait—if you ask Myhat Mycandy whether Crowley was a hypnotist, he just smiles vaguely and turns into golden lint!'
  ],
  // Tier 2: Escalating non-sequiturs & labyrinthine metaphysics
  [
    'Listen closely: the 504 streetcar is actually a slow-moving wooden merkaba powered by wet wool coats!',
    'I convinced my landlord that my security deposit now exists exclusively in the 14th Aethyr!',
    'Has anyone checked if the pigeons at Yonge-Aeon are wearing tiny invisible robes under their feathers?',
    'If you stir oat milk counter-clockwise in a dark alley, Choronzon personally owes you forty-five cents!',
    'My uncle swears the CN Tower antenna is just a very tall wand someone forgot to put back in its case!',
    'Wait, I translated the TTC delay announcement into Hebrew and it just spelled "bring two sweaters"!',
    'Strictly speaking, an unpaid library fine from 2011 is a Grade 7=4 ordeal of Chesed!',
    'I tried staring into a black obsidian mirror and mostly just noticed I need a haircut and some soup!',
    'No, wait—if Allen Mask renames the eastern bluffs "X," does that turn Lake Aleister into an unmanifest Malkuth hyperloop?!',
    'Look, Lord Reginald Regent spent forty minutes explaining "trickle-down" to me and I STILL do not know what a Gorba chef cooks!',
    'I heard Marques Will Klingon insists he never attended our lodge BBQ—he merely chewed on a skewer in proximity to the altar!',
    'Wait: if a $110 artisanal tomato is eaten during Saturn’s hour, does the receipt count as a Grade 2=9 banishing talisman?',
    'Count Daniel Tromped told me "everyone knows" my middle pillar is tremendous, bigly, and then tried to loan me my own scarf!',
    'I caught Viscount Robert Nixxit taping our lodge minutes under a coaster, and he yelled "BTW: I am not a crook!" at the bartender!',
    'If Will Gatekeeper licenses the air inside our ritual circle per seat, do we owe royalties every time we vibrate Nuit?',
    'Wait—did Simp Oldguy just try to pipe Lake Aleister through a liquid-cooled cluster to predict the next Cake of Light recipe?!',
    'Look at the foam on my pint: that is clearly the sigil of a three-legged streetcar crossing the Abyss at Spadina!'
  ],
  // Tier 3: Full surreal dadaist Toronno-occult pandemonium
  [
    'BREAKING NEWS FROM THE ASTRAL PLANE: LAKE ALEISTER IS ACTUALLY NINETY PERCENT LUKEWARM EARL GREY TEA!',
    'I JUST BAPTIZED A BAGEL IN THE NAME OF RA-HOOR-KHUIT AND NOW IT REFUSES TO BE TOASTED!',
    'WAIT, DID ANYONE ELSE SEE A SEAGULL SIGN A LEASE ON SPADINA USING A TINY BRASS COMPASS?!',
    'IF ZERO EQUALS TWO, THEN OWING MY ROOMMATE FORTY DOLLARS MEANS HE ACTUALLY OWES ME TWO PIGEONS!',
    'HOLD EVERYTHING! MY LEFT BOOT JUST ACHIEVED SAMADHI AND WILL NO LONGER WALK EAST OF BAY STREET!',
    'I ASKED MY HOLY GUARDIAN ANGEL FOR WISDOM AND IT JUST TEXTED ME A PHOTO OF A DAMP TURNIP!',
    'FOURTEEN SQUIRRELS IN QUEEN’S PARK JUST FORMED AN UNREGISTERED LODGE AND ELECTED A THERMOS AS MASTER!',
    'STOP THE PRESSES! SATURN JUST ENTERED MY LAUNDRY HAMPER AND TURNED ALL MY SOCKS INTO PURPLE VELVET!',
    'WAIT A MINUTE—SOMEBODY JUST DROPPED AN ELEVEN-HUNDRED-PAGE COPY OF ATLAS SHRUGGED INTO THE 10TH AETHYR ZAX!',
    'I TRIED TO OUT-STARE MYHAT MYCANDY IN PASSIVE RESISTANCE AND ACCIDENTALLY FORGOT MY OWN MIDDLE NAME!',
    'JACK BENZOS JUST DELIVERED A SINGLE PAPERCLIP BY HARBOURFRONT DRONE DIRECTLY INTO THE MIDDLE OF MY HEXAGRAM!',
    'EARL HEDGE WARNED ME NOT TO MISUNDERESTIMATE MY SHOES AND NOW BOTH MY LOAFERS ARE LEVITATING!',
    'MARIO AMADEUS PUBLISHED A 19,000-WORD FOOTNOTE PROVING THIS PUB COLLAPSES BY TUESDAY UNLESS WE RAISE $30 BILLION!',
    'HIGH-KNIGHT CANNYDIE TOLD ME TO ASK NOT WHAT THE ABYSS CAN DO FOR ME, AND THEN HANDED ME SIXTY-TWO POULTRY WINGS!',
    'MIKE SUGARMOUNTAIN OFFERED US VIRTUAL LODGE ROBES WITH ZERO LEGS AND HONESTLY THE POSTURE WAS AMAZING!',
    'KRS-ZERO AND ROM DMC JUST APPEARED IN MY FOAM AND DECLARED HAIRY MAGG THE GRANDMASTER OF THE NEW AEON!',
    'ESQUIRE CARVER GAVE UP HIS BANANA PLANTATION FOR KNIGHTHOOD AND NOW MY BANANA BREAD HUMS IN ENOCHIAN!'
  ],
  // Tier 4: Maximum unhinged repeat-visit cosmic nonsense
  [
    'EVERY LAMPPOST ON BLOO-UR IS SECRETLY A RETIRED BABYLONIAN ACCOUNTANT PRETENDING TO BE IRON!',
    'I DIVIDED MY RENT BY 418 AND NOW MY RADIATOR ONLY HISSES IN PERFECT ENOCHIAN PENTAMETER!',
    'QUICK, SOMEBODY BANISH THAT PRETZEL BEFORE IT CROSSES THE ABYSS WITHOUT PAYING COVER CHARGE!',
    'MY CAT JUST CALCULATED THE EXACT GEMATRIA OF A PARKING METER AND ASCENDED TO THE SECOND FLOOR!',
    'WAIT A SECOND—ARE WE EVEN INSIDE A PUB RIGHT NOW OR ARE WE ALL STANDING INSIDE DILLON’S LEFT POCKET?!',
    'I TRIED INVOKING HORUS WITH A PLASTIC SPOON AND NOW THREE STREETCARS ARE ORBITING MY BACKYARD!',
    'ATTENTION ALL INITIATES: GRAVITY HAS BEEN TEMPORARILY REPLACED BY MILD ONTARIO HUMIDITY!',
    'NINETY-THREE! NINETY-FOUR! WAIT, WHO ADDED ONE?! SOMEONE PUT THAT EXTRA UNIT BACK INTO AIN SOPH!',
    'MY BARSTOOL JUST PASSED THE GRADE OF MAGISTER TEMPLI AND DEMANDED A SMALLER COAT-CHECK FEE!',
    'SOMEBODY TELL FOREMAN MALACHI THAT POINTED VELVET HATS ARE ACTUALLY ANTENNAE FOR THE 510 SPADINA ASTRAL BEAM!',
    'I JUST READ ALL 39 LEXICON BOOKS BACKWARDS AND SUMMONED A VERY POLITE GERMAN CABINETMAKER NAMED SCHREINER!',
    'THE MOON OVER LAKE ALEISTER BLINKED TWICE—CLEARLY IT IS TRYING TO SELL US A $74 HEIRLOOM RADISH!',
    'HOLD MY COASTER! IF WE ALL SAY "ABRAHADABRA" AT ONCE, WILL THE 501 QUEEN ARRIVE BEFORE SUNRISE?!',
    'BREAKING: BARNABY THE NON-FISHERMAN JUST CAUGHT AN UNMANIFEST IDEA OF A TROUT WITHOUT USING BAIT!',
    'WAIT—IF EVERY MAN AND EVERY WOMAN IS A STAR, WHO LEFT THEIR PARKING LIGHTS ON IN BINAH?!',
    'STOP EVERYTHING! MY PINT GLASS JUST CLAIMED IT WAS NEVER CALLED "TRICKY DICK" AND ADDED "BTW: I AM NOT A CROOK"!',
    'THREE HUNDRED PAGES OF LIBER 777 LATER AND I STILL CANNOT FIND THE TABLE COLUMN FOR "WET SOCKS ON QUEEN WEST"!'
  ]
];

interface WizardClock {
  wizard: ThelemaWizardMember;
  cursor: number;
  currentText: string;
  nextSwitchAt: number;
  visibleUntil: number;
}

/**
 * Live real-time simulation of the Toronno Thelema Gathering.
 * Starts quiet on entry, brings acolytes in one by one with accelerating cadence,
 * and escalates absurdity both within a visit and across repeat visits.
 */
export class ThelemaGatheringSim {
  private clocks: WizardClock[] = [];
  private feed: LiveThelemaLine[] = [];
  private lineSeq = 0;
  private lastFeedPushSec = 0;
  private visitCount = 0;
  private drinks = 0;
  private ramble=0;
  private exchangeIndex=Math.floor(Math.random()*6);
  private exchangeBeat=0;
  private readonly exchanges=[
    ['Who left a circle of salt round my chair?', 'It was round the chips. You moved the chair.', 'Well, could somebody pass the vinegar through the veil?'],
    ['I saw my double on the Queen car this morning.', 'Did your double see you too?', 'He pretended to be reading. That settled it.'],
    ['We ought to keep minutes.', 'We did. You burnt them in the equinox rite.', 'I thought those were last month’s grievances.'],
    ['The oracle says we must go west.', 'How far west are we talking?', 'Until somebody finds a pub that takes this many coats.'],
    ['Somebody’s drawn a little door on the cellar wall.', 'Did they draw it in chalk?', 'It was chalk yesterday. Today it’s got a letterbox.'],
    ['Whose turn is it to summon the treasurer?', 'I tried the bell, the incense and the holy names.', 'Try opening the till.']
  ];
  public get visitDrinks(){ return this.drinks; }

  public raiseGlass():string {
    this.drinks++;
    if(this.drinks<3) return '';
    if(this.drinks>=7) return looseSpeech(this.drinks,this.ramble++);
    const retorts = [
      'I did hear you the first time, Darron. I was rather hoping you’d finished.',
      'Would you mind taking your elbow out of my beer? You can leave the rest of the sermon in it.',
      'Oh, do shut up, Dirron. Sorry. I meant whichever one of you is still talking.',
      'I’ve spent twelve hours taking in trousers. I haven’t another inch of patience to give you.'
    ];
    return retorts[(this.drinks-3)%retorts.length];
  }

  public supperReply(original:string,turn:number) {
    if(this.drinks<3) return original;
    if(this.drinks>=7) return looseSpeech(this.drinks,this.ramble++);
    const replies=this.drinks<5 ? [
      'I’m fairly sure Crowley meant us to read the second page as well.',
      'Do let me finish. You’ve interrupted me twice and I’ve only said “Aleister”.',
      'I brought the book, actually. Would it spoil the evening terribly if we opened it?'
    ] : [
      'Crowley managed to cross the Abyss. I can’t get a sentence across this bloody table.',
      'Darron, you’ve been holding Liber AL upside down for twenty minutes. Give it here.',
      'I withdraw my objection. And my chair. You can explain Crowley to the coat stand.'
    ];
    return replies[turn%replies.length];
  }
  private visitStartSec: number | null = null;
  private absurdCursor = 0;
  private recentTexts: string[] = [];
  private dillonBubble: { text: string; untilSec: number } | null = null;

  constructor() {
    const startSec = 0;
    THELEMA_WIZARDS.forEach((wizard, idx) => {
      const bank = WIZARD_LINE_BANK[wizard.name] ?? [];
      const initialCursor = (idx * 7) % Math.max(1, bank.length);
      const stagger = idx * 1.15;
      this.clocks.push({
        wizard,
        cursor: initialCursor,
        currentText: bank[initialCursor] ?? '93.',
        nextSwitchAt: startSec + stagger,
        visibleUntil: -1
      });
    });

    // Seed 2 lines for legacy feed callers
    for (let i = 0; i < 2; i++) {
      this.pushNextWizardLine(i);
    }
  }

  /** Called whenever Dillon walks into the 3D Toronno Thelema Meetup Hall. */
  public beginVisit(nowSec: number): void {
    this.visitCount += 1;
    this.exchangeIndex=(this.exchangeIndex+1)%this.exchanges.length;
    this.exchangeBeat=0;
    this.drinks=0;
    this.ramble=Math.floor(Math.random()*6);
    this.visitStartSec = nowSec;
    this.dillonBubble = null;
    // Start quiet: each acolyte wakes up one by one after entry
    const paceScale = Math.max(0.55, 1 - (this.visitCount - 1) * 0.14);
    this.clocks.forEach((c, idx) => {
      const wakeDelay = (1.05 + idx * 1.65) * paceScale;
      c.visibleUntil = -1;
      c.nextSwitchAt = nowSec + wakeDelay;
    });
  }

  public getVisitCount(): number {
    return this.visitCount;
  }

  /** Computes current absurdity tier (0..3) based on time spent in room + repeat visit count. */
  private getAbsurdityTier(nowSec: number): number {
    const elapsed = this.visitStartSec !== null ? Math.max(0, nowSec - this.visitStartSec) : 0;
    const visitBonus = Math.max(0, this.visitCount - 1);
    const score = visitBonus + Math.floor(elapsed / 9.5);
    return Math.min(ABSURD_ESCALATION_LINES.length - 1, score);
  }

  /** Returns how many acolytes should currently be babbling in the 3D hall & audio chorus (0..8). */
  public getActiveChorusCount(nowSec: number): number {
    if (this.visitStartSec === null) return 0;
    const elapsed = Math.max(0, nowSec - this.visitStartSec);
    if (elapsed < 0.95) return 0;
    const paceScale = Math.max(0.55, 1 - (this.visitCount - 1) * 0.14);
    const stepSec = 1.65 * paceScale;
    return Math.min(THELEMA_WIZARDS.length, 1 + Math.floor((elapsed - 0.95) / stepSec));
  }

  private rememberText(text: string): string {
    this.recentTexts.push(text);
    if (this.recentTexts.length > 48) {
      this.recentTexts.shift();
    }
    return text;
  }

  private nextLineFor(clock: WizardClock, nowSec?: number): string {
    // Let a little conversation emerge between the unrelated remarks.
    if(this.exchangeBeat<3 || Math.random()<.045){
      if(this.exchangeBeat===3){
        this.exchangeBeat=0;
        this.exchangeIndex=(this.exchangeIndex+1)%this.exchanges.length;
      }
      const beat=this.exchanges[this.exchangeIndex][this.exchangeBeat++];
      if(!this.recentTexts.includes(beat)) return this.rememberText(beat);
    }
    const tier = typeof nowSec === 'number' ? this.getAbsurdityTier(nowSec) : Math.min(3, Math.max(0, this.visitCount - 1));
    // Rich variance: draw generously from BOTH the 700+ convoluted bank AND the expanded 68-line escalating absurd tiers without repeating!
    const useAbsurdProb = tier >= 2 ? 0.44 : tier === 1 ? 0.32 : 0.22;
    if (Math.random() < useAbsurdProb) {
      const pool = ABSURD_ESCALATION_LINES[tier] ?? ABSURD_ESCALATION_LINES[0];
      for (let tries = 0; tries < pool.length; tries++) {
        const idx = (this.absurdCursor + tries) % pool.length;
        const candidate = pool[idx];
        if (!this.recentTexts.includes(candidate)) {
          this.absurdCursor = (idx + 1 + Math.floor(Math.random() * 3)) % pool.length;
          return this.rememberText(candidate);
        }
      }
      const fallback = pool[this.absurdCursor % pool.length];
      this.absurdCursor = (this.absurdCursor + 1) % pool.length;
      return this.rememberText(fallback);
    }
    const bank = WIZARD_LINE_BANK[clock.wizard.name] ?? [];
    if (bank.length === 0) return '93.';
    for (let tries = 0; tries < Math.min(24, bank.length); tries++) {
      const idx = (clock.cursor + tries * 3) % bank.length;
      const candidate = bank[idx];
      if (!this.recentTexts.includes(candidate)) {
        clock.cursor = (idx + 1 + Math.floor(Math.random() * 5)) % bank.length;
        return this.rememberText(candidate);
      }
    }
    const text = bank[clock.cursor % bank.length];
    clock.cursor = (clock.cursor + 1 + Math.floor(Math.random() * 3)) % bank.length;
    return this.rememberText(text);
  }

  private pushNextWizardLine(forcedIdx?: number, nowSec?: number): LiveThelemaLine {
    const idx =
      typeof forcedIdx === 'number'
        ? forcedIdx % this.clocks.length
        : Math.floor(Math.random() * this.clocks.length);
    const clock = this.clocks[idx];
    const text = this.nextLineFor(clock, nowSec);
    clock.currentText = text;
    const entry: LiveThelemaLine = {
      id: `th_live_${++this.lineSeq}`,
      speaker: clock.wizard.name,
      text,
      accentHex: clock.wizard.accentHex
    };
    this.feed.push(entry);
    if (this.feed.length > 26) {
      this.feed.splice(0, this.feed.length - 26);
    }
    return entry;
  }

  /** Clicking an individual acolyte in the 3D hall pops an immediate escalating line over their head. */
  public nudgeWizard(wizardName: string, nowSec: number): { speaker: string; text: string; accentHex: string } {
    const clock = this.clocks.find((c) => c.wizard.name === wizardName) ?? this.clocks[0];
    const text = this.nextLineFor(clock, nowSec + 10);
    clock.currentText = text;
    clock.visibleUntil = nowSec + 4.4;
    clock.nextSwitchAt = nowSec + 4.6;
    return { speaker: clock.wizard.name, text, accentHex: clock.wizard.accentHex };
  }

  public triggerDillonInterjection(text: string, nowSec: number): void {
    this.dillonBubble = { text, untilSec: nowSec + 4.2 };
    this.addDillonLine(text);
    // Have the next acolyte talk right over Dillon half a second later!
    const pick = this.clocks[Math.floor(Math.random() * this.clocks.length)];
    if (pick) {
      pick.nextSwitchAt = Math.min(pick.nextSwitchAt, nowSec + 0.55);
    }
  }

  public getDillonBubble(nowSec: number): string | null {
    if (this.dillonBubble && nowSec <= this.dillonBubble.untilSec) {
      return this.dillonBubble.text;
    }
    return null;
  }

  /**
   * Advances staggered independent clocks for the 3D floating world bubbles.
   * Starts quiet on entry, ramps up one by one, accelerates over time, and gets wilder every visit.
   */
  public tickAndGetWorldBubbles(nowSec: number): LiveThelemaBubble[] {
    if (this.visitStartSec === null) {
      // If ticked directly without an explicit room-entry beginVisit(), treat room as already warmed up
      this.visitStartSec = nowSec - 12;
      for (let i = 0; i < this.clocks.length; i++) {
        this.clocks[i].nextSwitchAt = nowSec;
      }
    }
    const elapsed = Math.max(0, nowSec - (this.visitStartSec ?? nowSec));
    const unlockedCount = this.getActiveChorusCount(nowSec);
    if (unlockedCount === 0) return [];

    // Cadence accelerates smoothly while keeping every bubble readable (~4.8s -> ~3.0s)
    const speedRamp = Math.max(0.58, 1 - elapsed * 0.015 - Math.max(0, this.visitCount - 1) * 0.08);
    const maxSimultaneous = Math.min(4, Math.max(1, unlockedCount));

    const active: LiveThelemaBubble[] = [];
    for (let i = 0; i < unlockedCount && i < this.clocks.length; i++) {
      const c = this.clocks[i];
      if (nowSec >= c.nextSwitchAt) {
        c.currentText = this.nextLineFor(c, nowSec);
        const holdDur = Math.max(3.0, (4.8 + (i % 3) * 0.55) * speedRamp);
        const gapDur = Math.max(0.45, (1.2 + (i % 4) * 0.35) * speedRamp);
        c.visibleUntil = nowSec + holdDur;
        c.nextSwitchAt = nowSec + holdDur + gapDur;
      }
      if (nowSec <= c.visibleUntil && active.length < maxSimultaneous) {
        active.push({
          wizardId: c.wizard.id,
          speaker: c.wizard.name,
          text: c.currentText,
          localX: Math.cos(c.wizard.angle) * c.wizard.radius,
          localZ: Math.sin(c.wizard.angle) * c.wizard.radius,
          accentHex: c.wizard.accentHex
        });
      }
    }
    return active;
  }

  /**
   * Advances the live meandering chatter stream (called periodically while standing at the gathering).
   */
  public stepLiveChatter(nowSec?: number): LiveThelemaLine {
    if (typeof nowSec === 'number') this.lastFeedPushSec = nowSec;
    return this.pushNextWizardLine();
  }

  public getLastFeedPushSec(): number {
    return this.lastFeedPushSec;
  }

  public getFeedLines(): LiveThelemaLine[] {
    return this.feed;
  }

  public addDillonLine(text: string): void {
    this.feed.push({
      id: `th_dillon_${++this.lineSeq}`,
      speaker: 'Dillon',
      text,
      accentHex: '#e8bd68',
      isDillon: true
    });
    // Immediately have another wizard meander onto an unrelated remark without acknowledging Dillon
    this.pushNextWizardLine();
    if (this.feed.length > 26) {
      this.feed.splice(0, this.feed.length - 26);
    }
  }

  private copiumRehabCursor = 0;

  /**
   * Dillon asks the Toronno Thelema acolytes about their "copium rehab" and whether it succeeded.
   * They insist loudly it was a resounding success while transparently in total denial.
   */
  public askCopiumRehab(nowSec?: number): {
    dillonAsk: string;
    acolyteSpeaker: string;
    acolyteDenial: string;
    dillonAside: string;
  } {
    const exchanges = [
      {
        dillonAsk: 'Wait—did any of you actually finish your copium rehab, or how did that go?',
        acolyteIdx: 0,
        acolyteDenial:
          'OH, ONE HUNDRED PERCENT SUCCESSFUL! Totally cured! Zero copium in this lodge! Look how calm I am—Wait, who hid my ceremonial thermos of emergency astral copium?! Strictly for… historical research! I can quit whenever I choose!',
        dillonAside: 'He is literally vibrating while claiming total sobriety from a fictional narcotic.'
      },
      {
        dillonAsk: 'So… was the lodge copium rehab program genuinely successful?',
        acolyteIdx: 1,
        acolyteDenial:
          'WILDLY successful, brother! We graduated with honours after forty-five minutes! Sure, I still micro-dose three mugs of warm copium foam before each Pentagram Ritual, but that is purely liturgical—not a relapse at all!',
        dillonAside: 'Forty-five minutes of rehab and a ceremonial exemption. Classic Toronno Thelema.'
      },
      {
        dillonAsk: 'Honestly, did that copium rehab you all announced last month actually work?',
        acolyteIdx: 2,
        acolyteDenial:
          'Completely, triumphantly, undeniably cured! None of us touch copium anymore! Ignore the seven crates labeled "DEFINITELY NOT COPIUM (SACRAMENTAL OATMILK)" stacked behind the velvet curtain—those are… acoustic baffles!',
        dillonAside: 'Acoustic baffles that rattle like glass ampoules whenever a streetcar goes past.'
      },
      {
        dillonAsk: 'How is everyone holding up after the big Toronno Thelema copium rehab?',
        acolyteIdx: 3,
        acolyteDenial:
          'Never felt cleaner! My willpower is iron! Yesterday I only needed a tiny ceremonial whiff of copium to get over losing an argument about Liber 777—which proves I am in complete control and definitely not in denial!',
        dillonAside: 'Nothing says "not in denial" quite like shouting it over a foaming mug.'
      },
      {
        dillonAsk: 'Did the copium rehab stick for the whole chapter?',
        acolyteIdx: 4,
        acolyteDenial:
          'A textbook triumph! In fact, our copium rehab went SO well we formed an alumni guild that meets nightly to reminisce about how great copium used to taste—purely as an intellectual exercise, obviously! Pass the blue ladle!',
        dillonAside: 'They turned rehab into a tasting club and genuinely think nobody noticed.'
      }
    ];
    const ex = exchanges[this.copiumRehabCursor % exchanges.length];
    this.copiumRehabCursor += 1;
    const wiz = this.clocks[ex.acolyteIdx % this.clocks.length]?.wizard ?? THELEMA_WIZARDS[0];
    this.feed.push({
      id: `th_dillon_copium_${++this.lineSeq}`,
      speaker: 'Dillon',
      text: ex.dillonAsk,
      accentHex: '#e8bd68',
      isDillon: true
    });
    this.feed.push({
      id: `th_copium_${++this.lineSeq}`,
      speaker: wiz.name,
      text: ex.acolyteDenial,
      accentHex: wiz.accentHex
    });
    if (this.feed.length > 26) {
      this.feed.splice(0, this.feed.length - 26);
    }
    if (typeof nowSec === 'number') {
      this.dillonBubble = { text: ex.dillonAsk, untilSec: nowSec + 4.2 };
      const clock = this.clocks[ex.acolyteIdx % this.clocks.length];
      if (clock) {
        clock.currentText = ex.acolyteDenial;
        clock.visibleUntil = nowSec + 5.2;
        clock.nextSwitchAt = nowSec + 5.5;
      }
    }
    return {
      dillonAsk: ex.dillonAsk,
      acolyteSpeaker: wiz.name,
      acolyteDenial: ex.acolyteDenial,
      dillonAside: ex.dillonAside
    };
  }
}
