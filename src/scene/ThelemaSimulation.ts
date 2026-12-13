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
  // Tier 1: Slightly unhinged pub occultism
  [
    'If you pay for a pint using only nickels, is that technically invoking Malkuth in Assiah?',
    'I aligned my umbrella handle with magnetic north and accidentally summoned a very polite raccoon.',
    'Everyone says Liber 777 is dense, yet nobody talks about how hard it is to read while eating salted peanuts.',
    'Technically my Presto card expired during Mercury retrograde, so the fare inspector is on the wrong astral plane.',
    'Did Crowley ever specify whether a proper magus folds his fitted sheet clockwise or widdershins?',
    'My toaster beeped ninety-three times last Tuesday and then just gave me mildly warm sourdough.',
    'Wait, if Kether is in Malkuth, does that mean the pub basement is secretly the highest penthouse in Toronno?',
    'I drew a hexagram on a coaster and the waiter thought I was ordering six baskets of fries.'
  ],
  // Tier 2: Escalating non-sequiturs & bizarre metaphysics
  [
    'Listen closely: the 504 streetcar is actually a slow-moving wooden merkaba powered by wet wool coats!',
    'I convinced my landlord that my security deposit now exists exclusively in the 14th Aethyr!',
    'Has anyone checked if the pigeons at Yonge-Aeon are wearing tiny invisible robes under their feathers?',
    'If you stir oat milk counter-clockwise in a dark alley, Choronzon personally owes you forty-five cents!',
    'My uncle swears the CN Tower antenna is just a very tall wand someone forgot to put back in its case!',
    'Wait, I translated the TTC delay announcement into Hebrew and it just spelled "bring two sweaters"!',
    'Strictly speaking, an unpaid library fine from 2011 is a Grade 7=4 ordeal of Chesed!',
    'I tried staring into a black obsidian mirror and mostly just noticed I need a haircut and some soup!'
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
    'STOP THE PRESSES! SATURN JUST ENTERED MY LAUNDRY HAMPER AND TURNED ALL MY SOCKS INTO PURPLE VELVET!'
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
    'NINETY-THREE! NINETY-FOUR! WAIT, WHO ADDED ONE?! SOMEONE PUT THAT EXTRA UNIT BACK INTO AIN SOPH!'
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
  private visitStartSec: number | null = null;
  private absurdCursor = 0;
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

  private nextLineFor(clock: WizardClock, nowSec?: number): string {
    const tier = typeof nowSec === 'number' ? this.getAbsurdityTier(nowSec) : Math.min(3, Math.max(0, this.visitCount - 1));
    // As time or repeat visits escalate, increasingly pull from the absurd escalation tiers
    const useAbsurdProb = tier >= 2 ? 0.82 : tier === 1 ? 0.52 : 0.28;
    if (Math.random() < useAbsurdProb) {
      const pool = ABSURD_ESCALATION_LINES[tier] ?? ABSURD_ESCALATION_LINES[0];
      const line = pool[this.absurdCursor % pool.length];
      this.absurdCursor = (this.absurdCursor + 1 + Math.floor(Math.random() * 2)) % pool.length;
      return line;
    }
    const bank = WIZARD_LINE_BANK[clock.wizard.name] ?? [];
    if (bank.length === 0) return '93.';
    const text = bank[clock.cursor % bank.length];
    clock.cursor = (clock.cursor + 1 + Math.floor(Math.random() * 3)) % bank.length;
    return text;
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
}
