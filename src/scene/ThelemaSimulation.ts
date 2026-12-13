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

interface WizardClock {
  wizard: ThelemaWizardMember;
  cursor: number;
  currentText: string;
  nextSwitchAt: number;
  visibleUntil: number;
}

/**
 * Live real-time simulation of the Toronno Thelema Gathering.
 * Multiple wizards stand together and talk simultaneously on staggered clocks,
 * meandering endlessly across Crowley, Qabalah, and everyday Toronno nonsense
 * without ever listening to each other (and without ever narrating that fact).
 */
export class ThelemaGatheringSim {
  private clocks: WizardClock[] = [];
  private feed: LiveThelemaLine[] = [];
  private lineSeq = 0;
  private lastFeedPushSec = 0;

  constructor() {
    const startSec = 0;
    THELEMA_WIZARDS.forEach((wizard, idx) => {
      const bank = WIZARD_LINE_BANK[wizard.name] ?? [];
      const initialCursor = (idx * 7) % Math.max(1, bank.length);
      // Stagger clocks so 2-3 different wizards are always talking concurrently
      const stagger = idx * 1.15;
      this.clocks.push({
        wizard,
        cursor: initialCursor,
        currentText: bank[initialCursor] ?? '93.',
        nextSwitchAt: startSec + stagger,
        visibleUntil: idx < 3 ? startSec + 3.6 + idx * 0.8 : startSec + stagger - 0.1
      });
    });

    // Seed 3 initial staggered lines so entering the gathering already feels mid-conversation
    for (let i = 0; i < 3; i++) {
      this.pushNextWizardLine(i);
    }
  }

  private nextLineFor(clock: WizardClock): string {
    const bank = WIZARD_LINE_BANK[clock.wizard.name] ?? [];
    if (bank.length === 0) return '93.';
    const text = bank[clock.cursor % bank.length];
    clock.cursor = (clock.cursor + 1 + Math.floor(Math.random() * 3)) % bank.length;
    return text;
  }

  private pushNextWizardLine(forcedIdx?: number): LiveThelemaLine {
    const idx =
      typeof forcedIdx === 'number'
        ? forcedIdx % this.clocks.length
        : Math.floor(Math.random() * this.clocks.length);
    const clock = this.clocks[idx];
    const text = this.nextLineFor(clock);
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

  /**
   * Advances staggered independent clocks for the 3D floating world bubbles.
   * Returns 2-3 concurrently speaking wizards so they visibly babble over one another in 3D.
   */
  public tickAndGetWorldBubbles(nowSec: number): LiveThelemaBubble[] {
    const active: LiveThelemaBubble[] = [];
    for (let i = 0; i < this.clocks.length; i++) {
      const c = this.clocks[i];
      if (nowSec >= c.nextSwitchAt) {
        c.currentText = this.nextLineFor(c);
        c.visibleUntil = nowSec + 3.4 + (i % 3) * 0.65;
        c.nextSwitchAt = nowSec + 4.3 + (i % 4) * 0.95;
      }
      if (nowSec <= c.visibleUntil && active.length < 4) {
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
    // Always keep at least 3 wizards visibly quarrelling and interrupting each other inside the hall!
    if (active.length < 3) {
      const base = Math.floor(nowSec * 0.6);
      for (const offset of [0, 3, 5]) {
        const c = this.clocks[(base + offset) % this.clocks.length];
        if (!active.some((a) => a.wizardId === c.wizard.id)) {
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
