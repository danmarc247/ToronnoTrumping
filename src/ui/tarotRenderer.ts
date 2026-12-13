import { QABALAH_PATHS, QABALISTIC_WORLDS, SEPHIROTH, getQabalahPathByCardId } from '../data/qabalah';
import type { SephirahId, TarotCard, TarotSuit } from '../types/game';

// ---------------------------------------------------------------------------
// XML & ID SAFETY HELPERS
// ---------------------------------------------------------------------------

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_');
}

// ---------------------------------------------------------------------------
// QABALISTIC & ASTROLOGICAL METADATA (CROWLEY THOTH / LIBER 777 / AL I:57)
// ---------------------------------------------------------------------------

interface TreePathDef {
  pathNumber: number; // 11..32
  atuNumber: number; // 0..21
  cardId: string;
  roman: string;
  title: string;
  hebrew: string;
  from: SephirahId;
  to: SephirahId;
  color: string;
  labelT?: number; // parametric offset along line so medallions never collide
}

const TREE_PATHS: TreePathDef[] = [
  { pathNumber: 11, atuNumber: 0, cardId: 'major_0', roman: '0', title: 'The Fool', hebrew: 'א', from: 1, to: 2, color: '#45d49c' },
  { pathNumber: 12, atuNumber: 1, cardId: 'major_1', roman: 'I', title: 'The Magus', hebrew: 'ב', from: 1, to: 3, color: '#f4cb42' },
  { pathNumber: 13, atuNumber: 2, cardId: 'major_2', roman: 'II', title: 'The Priestess', hebrew: 'ג', from: 1, to: 6, color: '#b7d4f2', labelT: 0.48 },
  { pathNumber: 14, atuNumber: 3, cardId: 'major_3', roman: 'III', title: 'The Empress', hebrew: 'ד', from: 2, to: 3, color: '#39b37a' },
  // Per Liber AL I:57: "Tzaddi is not the Star" — Atu IV The Emperor = Tzaddi (Path 15, Aries)
  { pathNumber: 15, atuNumber: 4, cardId: 'major_4', roman: 'IV', title: 'The Emperor', hebrew: 'צ', from: 2, to: 6, color: '#e63c2e', labelT: 0.38 },
  { pathNumber: 16, atuNumber: 5, cardId: 'major_5', roman: 'V', title: 'The Hierophant', hebrew: 'ו', from: 2, to: 4, color: '#d45b2c' },
  { pathNumber: 17, atuNumber: 6, cardId: 'major_6', roman: 'VI', title: 'The Lovers', hebrew: 'ז', from: 3, to: 6, color: '#f09c42', labelT: 0.38 },
  { pathNumber: 18, atuNumber: 7, cardId: 'major_7', roman: 'VII', title: 'The Chariot', hebrew: 'ח', from: 3, to: 5, color: '#e3ad3b' },
  // Golden Dawn / Thoth swap: Path 19 = Leo / Teth = Atu XI Lust; Path 22 = Libra / Lamed = Atu VIII Adjustment
  { pathNumber: 19, atuNumber: 11, cardId: 'major_11', roman: 'XI', title: 'Lust', hebrew: 'ט', from: 4, to: 5, color: '#e0243a' },
  { pathNumber: 20, atuNumber: 9, cardId: 'major_9', roman: 'IX', title: 'The Hermit', hebrew: 'י', from: 4, to: 6, color: '#c44633' },
  { pathNumber: 21, atuNumber: 10, cardId: 'major_10', roman: 'X', title: 'Fortune', hebrew: 'כ', from: 4, to: 7, color: '#7e5ce6' },
  { pathNumber: 22, atuNumber: 8, cardId: 'major_8', roman: 'VIII', title: 'Adjustment', hebrew: 'ל', from: 5, to: 6, color: '#27b88d' },
  { pathNumber: 23, atuNumber: 12, cardId: 'major_12', roman: 'XII', title: 'The Hanged Man', hebrew: 'מ', from: 5, to: 8, color: '#299aa8' },
  { pathNumber: 24, atuNumber: 13, cardId: 'major_13', roman: 'XIII', title: 'Death', hebrew: 'נ', from: 6, to: 7, color: '#287a7a' },
  { pathNumber: 25, atuNumber: 14, cardId: 'major_14', roman: 'XIV', title: 'Art', hebrew: 'ס', from: 6, to: 9, color: '#5c91e6', labelT: 0.28 },
  { pathNumber: 26, atuNumber: 15, cardId: 'major_15', roman: 'XV', title: 'The Devil', hebrew: 'ע', from: 6, to: 8, color: '#8469bf' },
  { pathNumber: 27, atuNumber: 16, cardId: 'major_16', roman: 'XVI', title: 'The Tower', hebrew: 'פ', from: 7, to: 8, color: '#e33b2b' },
  // Per Liber AL I:57: Atu XVII The Star = Heh (Path 28, Aquarius)
  { pathNumber: 28, atuNumber: 17, cardId: 'major_17', roman: 'XVII', title: 'The Star', hebrew: 'ה', from: 7, to: 9, color: '#79c2ff' },
  { pathNumber: 29, atuNumber: 18, cardId: 'major_18', roman: 'XVIII', title: 'The Moon', hebrew: 'ק', from: 7, to: 10, color: '#a8365b' },
  { pathNumber: 30, atuNumber: 19, cardId: 'major_19', roman: 'XIX', title: 'The Sun', hebrew: 'ר', from: 8, to: 9, color: '#ffbf36' },
  { pathNumber: 31, atuNumber: 20, cardId: 'major_20', roman: 'XX', title: 'The Aeon', hebrew: 'ש', from: 8, to: 10, color: '#f0542c' },
  { pathNumber: 32, atuNumber: 21, cardId: 'major_21', roman: 'XXI', title: 'The Universe', hebrew: 'ת', from: 9, to: 10, color: '#6b75c9' }
];

const SEPHIRAH_ROMAN: Record<SephirahId, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
  6: 'VI',
  7: 'VII',
  8: 'VIII',
  9: 'IX',
  10: 'X'
};

interface SuitPalette {
  bgTop: string;
  bgMid: string;
  bgBot: string;
  primary: string;
  secondary: string;
  glow: string;
  ray: string;
  element: 'fire' | 'water' | 'air' | 'earth';
}

const SUIT_PALETTES: Record<Exclude<TarotSuit, 'major'>, SuitPalette> = {
  wands: {
    bgTop: '#2a0b0d',
    bgMid: '#4f1215',
    bgBot: '#180709',
    primary: '#f0492e',
    secondary: '#ffd257',
    glow: '#ff903b',
    ray: '#ffae42',
    element: 'fire'
  },
  cups: {
    bgTop: '#081b2e',
    bgMid: '#103b54',
    bgBot: '#071320',
    primary: '#36b7c9',
    secondary: '#c8f4ff',
    glow: '#5ce1e6',
    ray: '#7ed9f5',
    element: 'water'
  },
  swords: {
    bgTop: '#101428',
    bgMid: '#242c4a',
    bgBot: '#0b0d19',
    primary: '#c9d7eb',
    secondary: '#82b6f0',
    glow: '#a8c8ff',
    ray: '#92a9d6',
    element: 'air'
  },
  disks: {
    bgTop: '#0c1f16',
    bgMid: '#1b3d2c',
    bgBot: '#0a140f',
    primary: '#e6ba4c',
    secondary: '#3ac47d',
    glow: '#52e096',
    ray: '#c9a646',
    element: 'earth'
  }
};

interface MajorPalette {
  bgTop: string;
  bgMid: string;
  bgBot: string;
  accent: string;
  ray: string;
}

const MAJOR_PALETTES: Record<number, MajorPalette> = {
  0: { bgTop: '#0c3324', bgMid: '#196949', bgBot: '#081f16', accent: '#f5d469', ray: '#5cf0a8' },
  1: { bgTop: '#291c07', bgMid: '#63430e', bgBot: '#140f24', accent: '#ffe169', ray: '#ffd447' },
  2: { bgTop: '#0b1530', bgMid: '#1f3969', bgBot: '#0a1021', accent: '#dceeff', ray: '#91c2f5' },
  3: { bgTop: '#0e3322', bgMid: '#3b2436', bgBot: '#0c2419', accent: '#f28eb0', ray: '#4dd490' },
  4: { bgTop: '#3b0909', bgMid: '#7d1c12', bgBot: '#1c0707', accent: '#ffaa3b', ray: '#ff5233' },
  5: { bgTop: '#2e1209', bgMid: '#662814', bgBot: '#1c0c14', accent: '#f5be58', ray: '#e87938' },
  6: { bgTop: '#2e1910', bgMid: '#4f2a42', bgBot: '#140f1c', accent: '#f7b955', ray: '#e882b4' },
  7: { bgTop: '#0e1330', bgMid: '#3b2612', bgBot: '#0d0c1c', accent: '#f5bd42', ray: '#e89b35' },
  8: { bgTop: '#082923', bgMid: '#145e4e', bgBot: '#0b1826', accent: '#80ffd4', ray: '#38d6a6' },
  9: { bgTop: '#240b0e', bgMid: '#541a18', bgBot: '#0f0c1a', accent: '#ffd059', ray: '#e38440' },
  10: { bgTop: '#130c36', bgMid: '#311f75', bgBot: '#0c0821', accent: '#ffe052', ray: '#8e73ff' },
  11: { bgTop: '#3d0811', bgMid: '#8a1324', bgBot: '#1c070d', accent: '#ffc947', ray: '#ff4d5e' },
  12: { bgTop: '#062429', bgMid: '#0f4c54', bgBot: '#041417', accent: '#75f2e6', ray: '#2cbcc9' },
  13: { bgTop: '#0a1717', bgMid: '#24141c', bgBot: '#070b0d', accent: '#d9e8e6', ray: '#bf2c3d' },
  14: { bgTop: '#0f1c42', bgMid: '#26386b', bgBot: '#171026', accent: '#ffd561', ray: '#7cc4ff' },
  15: { bgTop: '#110e1f', bgMid: '#292238', bgBot: '#0a0912', accent: '#e0ae48', ray: '#9174cc' },
  16: { bgTop: '#2b0909', bgMid: '#5e1414', bgBot: '#12080e', accent: '#ffe66b', ray: '#ff5c33' },
  17: { bgTop: '#140e38', bgMid: '#2c226e', bgBot: '#0c1129', accent: '#8ce6ff', ray: '#f59ec4' },
  18: { bgTop: '#1f0818', bgMid: '#3b1126', bgBot: '#0b121c', accent: '#e04f5f', ray: '#c45479' },
  19: { bgTop: '#421d06', bgMid: '#91460c', bgBot: '#14301b', accent: '#ffe76b', ray: '#ffaa2b' },
  20: { bgTop: '#0c1338', bgMid: '#4f181a', bgBot: '#120a21', accent: '#ffd04d', ray: '#ff5e3a' },
  21: { bgTop: '#0a0d24', bgMid: '#1f1c42', bgBot: '#09141c', accent: '#e8c96b', ray: '#6bc4ff' }
};

const ASTRO_GLYPH_MAP: Array<[RegExp, string]> = [
  [/aries/i, '♈︎'],
  [/taurus/i, '♉︎'],
  [/gemini/i, '♊︎'],
  [/cancer/i, '♋︎'],
  [/leo/i, '♌︎'],
  [/virgo/i, '♍︎'],
  [/libra/i, '♎︎'],
  [/scorpio/i, '♏︎'],
  [/sagittarius/i, '♐︎'],
  [/capricorn/i, '♑︎'],
  [/aquarius/i, '♒︎'],
  [/pisces/i, '♓︎'],
  [/\bsun\b|\bsol\b/i, '☉'],
  [/\bmoon\b|\bluna\b/i, '☽'],
  [/mercury/i, '☿'],
  [/venus/i, '♀'],
  [/mars/i, '♂'],
  [/jupiter/i, '♃'],
  [/saturn/i, '♄'],
  [/uranus/i, '♅'],
  [/neptune/i, '♆'],
  [/pluto/i, '♇']
];

function extractAstroGlyphs(astrology: string): string {
  const found: string[] = [];
  for (const [rx, glyph] of ASTRO_GLYPH_MAP) {
    if (rx.test(astrology) && !found.includes(glyph)) {
      found.push(glyph);
      if (found.length === 2) break;
    }
  }
  if (found.length > 0) return found.join('');
  if (/fire/i.test(astrology)) return '🜂';
  if (/water/i.test(astrology)) return '🜄';
  if (/air/i.test(astrology)) return '🜁';
  if (/earth/i.test(astrology)) return '🜃';
  return '☉';
}

function renderElementTriangleSVG(
  element: 'fire' | 'water' | 'air' | 'earth',
  cx: number,
  cy: number,
  size: number,
  stroke: string
): string {
  const h = size * 0.866;
  if (element === 'fire') {
    return `<polygon points="${cx},${cy - h * 0.62} ${cx - size * 0.55},${cy + h * 0.45} ${cx + size * 0.55},${cy + h * 0.45}" fill="none" stroke="${stroke}" stroke-width="1.4"/>`;
  }
  if (element === 'water') {
    return `<polygon points="${cx},${cy + h * 0.62} ${cx - size * 0.55},${cy - h * 0.45} ${cx + size * 0.55},${cy - h * 0.45}" fill="none" stroke="${stroke}" stroke-width="1.4"/>`;
  }
  if (element === 'air') {
    return `<g stroke="${stroke}" stroke-width="1.35" fill="none">
      <polygon points="${cx},${cy - h * 0.62} ${cx - size * 0.55},${cy + h * 0.45} ${cx + size * 0.55},${cy + h * 0.45}"/>
      <line x1="${cx - size * 0.45}" y1="${cy - h * 0.08}" x2="${cx + size * 0.45}" y2="${cy - h * 0.08}"/>
    </g>`;
  }
  return `<g stroke="${stroke}" stroke-width="1.35" fill="none">
    <polygon points="${cx},${cy + h * 0.62} ${cx - size * 0.55},${cy - h * 0.45} ${cx + size * 0.55},${cy - h * 0.45}"/>
    <line x1="${cx - size * 0.45}" y1="${cy + h * 0.08}" x2="${cx + size * 0.45}" y2="${cy + h * 0.08}"/>
  </g>`;
}

// ---------------------------------------------------------------------------
// FRIEDA HARRIS PROJECTIVE GEOMETRY RAY OVERLAY
// ---------------------------------------------------------------------------

function renderProjectiveGeometry(rayColor: string, seed: number): string {
  const fx = 120 + ((seed * 37) % 70) - 35;
  const fy = 175 + ((seed * 53) % 80) - 40;
  const lines: string[] = [];
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI) / 6 + (seed % 5) * 0.11;
    const x2 = fx + Math.cos(angle) * 260;
    const y2 = fy + Math.sin(angle) * 260;
    lines.push(`<line x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`);
  }
  const rx1 = 76 + (seed % 28);
  const ry1 = 115 + ((seed * 7) % 34);
  return `<g opacity="0.22" stroke="${rayColor}" stroke-width="0.7" fill="none">
    ${lines.join('')}
    <ellipse cx="120" cy="180" rx="${rx1}" ry="${ry1}" transform="rotate(${(seed * 19) % 40 - 20} 120 180)"/>
    <ellipse cx="120" cy="180" rx="${Math.round(rx1 * 0.65)}" ry="${Math.round(ry1 * 1.12)}" transform="rotate(${-((seed * 13) % 36) + 18} 120 180)"/>
    <path d="M 18,${80 + (seed % 50)} Q 120,${150 + (seed % 40)} 222,${260 - (seed % 45)}" stroke-dasharray="3 3"/>
    <path d="M 222,${85 + (seed % 45)} Q 120,${210 - (seed % 35)} 18,${270 - (seed % 40)}" stroke-dasharray="3 3"/>
  </g>`;
}

// ---------------------------------------------------------------------------
// LOCKED / VEILED THOTH CARD BACK (UNICURSAL HEXAGRAM + ROSY CROSS)
// ---------------------------------------------------------------------------

function renderLockedCardSVG(card: TarotCard, uid: string, compact: boolean): string {
  const rank = escapeXml(card.romanOrRank);
  const hebrew = card.hebrewLetter ? escapeXml(card.hebrewLetter) : '';
  const suitElement: 'fire' | 'water' | 'air' | 'earth' | null =
    card.suit === 'wands'
      ? 'fire'
      : card.suit === 'cups'
        ? 'water'
        : card.suit === 'swords'
          ? 'air'
          : card.suit === 'disks'
            ? 'earth'
            : null;

  // Unicursal Hexagram centered at (120, 186), radius 60
  const cx = 120;
  const cy = 186;
  const r = 58;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  // Unicursal path order: 0 -> 2 -> 4 -> 1 -> 5 -> 3 -> 0 (classic Crowley continuous hexagram!)
  const uhPath = `M ${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} L ${pts[2][0].toFixed(1)},${pts[2][1].toFixed(1)} L ${pts[4][0].toFixed(1)},${pts[4][1].toFixed(1)} L ${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)} L ${pts[5][0].toFixed(1)},${pts[5][1].toFixed(1)} L ${pts[3][0].toFixed(1)},${pts[3][1].toFixed(1)} Z`;

  // 16 fine rays behind Rosy Cross
  const roseRays: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const rOuter = i % 2 === 0 ? 96 : 74;
    roseRays.push(
      `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * rOuter).toFixed(1)}" y2="${(cy + Math.sin(a) * rOuter).toFixed(1)}" stroke="#c7a052" stroke-width="${i % 2 === 0 ? 0.9 : 0.5}" opacity="${i % 2 === 0 ? 0.42 : 0.22}"/>`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 380" class="tarot-svg tarot-locked" role="img" aria-label="Sealed Arcanum ${rank}">
  <defs>
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#130e1c"/>
      <stop offset="50%" stop-color="#1c1429"/>
      <stop offset="100%" stop-color="#0b0812"/>
    </linearGradient>
    <radialGradient id="${uid}_mist" cx="50%" cy="49%" r="55%">
      <stop offset="0%" stop-color="#5c2140" stop-opacity="0.42"/>
      <stop offset="55%" stop-color="#221736" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0a0710" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}_gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9e7a38"/>
      <stop offset="50%" stop-color="#e3c072"/>
      <stop offset="100%" stop-color="#7a5a24"/>
    </linearGradient>
  </defs>

  <rect x="2" y="2" width="236" height="376" rx="12" fill="url(#${uid}_bg)" stroke="url(#${uid}_gold)" stroke-width="2"/>
  <rect x="9" y="9" width="222" height="362" rx="8" fill="none" stroke="url(#${uid}_gold)" stroke-width="0.9" opacity="0.65"/>
  <rect x="16" y="16" width="208" height="348" rx="5" fill="url(#${uid}_mist)" stroke="#9e7a38" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.7"/>

  <!-- Art-Deco corner brackets -->
  <g stroke="#d4af5e" stroke-width="1.1" fill="none" opacity="0.75">
    <path d="M 16,38 L 16,16 L 38,16 M 22,32 L 22,22 L 32,22"/>
    <path d="M 224,38 L 224,16 L 202,16 M 218,32 L 218,22 L 208,22"/>
    <path d="M 16,342 L 16,364 L 38,364 M 22,348 L 22,358 L 32,358"/>
    <path d="M 224,342 L 224,364 L 202,364 M 218,348 L 218,358 L 208,358"/>
  </g>

  <!-- Projective diamond web -->
  <g stroke="#b89249" stroke-width="0.6" fill="none" opacity="0.28">
    <polygon points="120,42 204,186 120,330 36,186"/>
    <polygon points="120,66 186,186 120,306 54,186"/>
    <ellipse cx="120" cy="186" rx="86" ry="122"/>
    <ellipse cx="120" cy="186" rx="64" ry="96"/>
  </g>

  <!-- Rosy Cross Arms behind Unicursal Hexagram -->
  <g opacity="0.6">
    ${roseRays.join('')}
    <path d="M 108,82 L 132,82 L 126,174 L 196,174 L 196,198 L 126,198 L 132,292 L 108,292 L 114,198 L 44,198 L 44,174 L 114,174 Z"
          fill="#2b1322" stroke="url(#${uid}_gold)" stroke-width="1.1"/>
  </g>

  <!-- Crowley Unicursal Hexagram -->
  <path d="${uhPath}" fill="none" stroke="url(#${uid}_gold)" stroke-width="2" opacity="0.88"/>
  <circle cx="${cx}" cy="${cy}" r="60" fill="none" stroke="#c7a052" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.6"/>
  <circle cx="${cx}" cy="${cy}" r="22" fill="#180d1f" stroke="url(#${uid}_gold)" stroke-width="1.2"/>

  <!-- Central Five-Petalled Rose of Thelema -->
  <g transform="translate(${cx},${cy})">
    ${[0, 72, 144, 216, 288]
      .map(
        (deg) =>
          `<ellipse cx="0" cy="-9" rx="5.5" ry="9" transform="rotate(${deg})" fill="#6e1e36" stroke="#e0bc6c" stroke-width="0.9"/>`
      )
      .join('')}
    <circle cx="0" cy="0" r="4.5" fill="#e0bc6c"/>
  </g>

  <!-- Veiled index & cryptic Qabalistic border -->
  <text x="120" y="54" text-anchor="middle" fill="#d9b76a" font-family="Georgia, 'Times New Roman', serif" font-size="${compact ? 17 : 15}" letter-spacing="2.5" opacity="0.85">${rank}</text>
  ${
    hebrew
      ? `<text x="120" y="328" text-anchor="middle" fill="#b8934b" font-family="Georgia, serif" font-size="18" opacity="0.72">${hebrew}</text>`
      : suitElement
        ? renderElementTriangleSVG(suitElement, 120, 322, 14, '#c7a052')
        : ''
  }
  ${
    !compact
      ? `<text x="120" y="349" text-anchor="middle" fill="#8f7852" font-family="Georgia, 'Times New Roman', serif" font-size="8.5" letter-spacing="3.2">VEILED ARCANUM · 0 = 2</text>
         <text x="120" y="72" text-anchor="middle" fill="#7d6448" font-family="Georgia, serif" font-size="7.2" letter-spacing="2.4">ABRAHADABRA</text>`
      : `<text x="120" y="349" text-anchor="middle" fill="#8f7852" font-family="Georgia, 'Times New Roman', serif" font-size="9.5" letter-spacing="2.2">SEALED</text>`
  }
</svg>`;
}

// ---------------------------------------------------------------------------
// ALL 22 MAJOR ARCANA BESPOKE SYMBOLIC ILLUSTRATIONS (major_0 .. major_21)
// Art Window: x=18..222 (w=204), y=38..324 (h=286), Center = (120, 181)
// ---------------------------------------------------------------------------

function renderMajorArt(num: number, uid: string): string {
  switch (num) {
    // 0: THE FOOL — Emerald vortex, spiral horns, dove/vulture, 0 = 2 lemniscate, tiger & crocodile
    case 0:
      return `<g>
        <!-- Emerald projective vortex spirals -->
        <circle cx="120" cy="175" r="88" fill="none" stroke="#42e39c" stroke-width="1" opacity="0.35"/>
        <circle cx="120" cy="175" r="64" fill="none" stroke="#a6ffd6" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.45"/>
        <path d="M 120,175 C 155,140 198,175 170,224 C 138,274 62,256 54,194 C 46,126 112,72 178,94" fill="none" stroke="#f5d469" stroke-width="2" opacity="0.82"/>
        <path d="M 120,175 C 92,205 64,178 82,140 C 102,98 164,108 178,158" fill="none" stroke="#5cf0a8" stroke-width="1.5" opacity="0.65"/>

        <!-- Dove (left) & Vulture (right) soaring above -->
        <path d="M 48,88 Q 66,68 88,82 Q 72,86 64,96 Q 58,88 48,88 Z" fill="#e8fff5" stroke="#f5d469" stroke-width="0.9"/>
        <path d="M 192,88 Q 174,64 148,82 Q 166,86 176,98 Q 182,88 192,88 Z" fill="#1b3d30" stroke="#f5d469" stroke-width="1"/>

        <!-- Golden spiral Bacchus/Aries horns & Green Man silhouette -->
        <path d="M 104,116 C 84,104 78,76 98,74 C 110,73 114,88 106,96" fill="none" stroke="#ffd863" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M 136,116 C 156,104 162,76 142,74 C 130,73 126,88 134,96" fill="none" stroke="#ffd863" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="120,104 134,124 120,146 106,124" fill="#29b374" stroke="#ffe17d" stroke-width="1.4"/>
        <path d="M 92,164 L 120,140 L 148,164 L 132,226 L 120,210 L 108,226 Z" fill="#18784e" stroke="#f5d469" stroke-width="1.3"/>
        <circle cx="120" cy="122" r="5" fill="#fff2b2"/>

        <!-- 0 = 2 Lemniscate radiant centerpiece -->
        <path d="M 120,178 C 102,158 76,162 76,178 C 76,194 102,198 120,178 C 138,158 164,162 164,178 C 164,194 138,198 120,178 Z"
              fill="rgba(255,220,100,0.12)" stroke="#ffe169" stroke-width="2.2"/>
        <text x="120" y="182" text-anchor="middle" fill="#fff4c4" font-family="Georgia, serif" font-size="11" font-weight="bold" letter-spacing="1">0 = 2</text>

        <!-- Four golden rainbow bubbles of the elements -->
        <circle cx="62" cy="144" r="9" fill="rgba(255,110,80,0.35)" stroke="#ffd257" stroke-width="1.1"/>
        <circle cx="178" cy="144" r="9" fill="rgba(80,210,255,0.35)" stroke="#ffd257" stroke-width="1.1"/>
        <circle cx="72" cy="222" r="8" fill="rgba(190,140,255,0.35)" stroke="#ffd257" stroke-width="1.1"/>
        <circle cx="168" cy="222" r="8" fill="rgba(90,230,150,0.35)" stroke="#ffd257" stroke-width="1.1"/>

        <!-- Tiger (lower left) & Crocodile jaws (lower right) geometry -->
        <g stroke="#ffd257" stroke-width="1.1">
          <polygon points="34,284 58,256 84,268 74,296 42,298" fill="#c76422"/>
          <path d="M 48,266 L 54,286 M 60,264 L 64,288 M 70,268 L 72,286" stroke="#1a0d06" stroke-width="1.6"/>
          <polygon points="206,296 144,282 166,268 202,276" fill="#1d5940"/>
          <polyline points="148,283 156,277 164,284 172,277 180,285 188,278" fill="none" stroke="#e8fff5" stroke-width="1.1"/>
        </g>
      </g>`;

    // I: THE MAGUS — Winged caduceus of Tahuti above The Citadel spire, juggling lemniscate of 4 weapons, Cynocephalus
    case 1:
      return `<g>
        <!-- Golden sunburst rays behind Citadel Spire -->
        ${Array.from({ length: 14 }, (_, i) => {
          const a = (i * Math.PI) / 7;
          return `<line x1="120" y1="154" x2="${(120 + Math.cos(a) * 115).toFixed(1)}" y2="${(154 + Math.sin(a) * 115).toFixed(1)}" stroke="#ffd859" stroke-width="0.9" opacity="0.32"/>`;
        }).join('')}

        <!-- The Citadel Spire silhouette (Toronno occult spire) -->
        <g fill="#1c152e" stroke="#f4cb42" stroke-width="1.2">
          <polygon points="117,58 123,58 126,134 114,134"/>
          <ellipse cx="120" cy="138" rx="22" ry="7" fill="#3a285c"/>
          <polygon points="110,145 130,145 138,312 102,312"/>
          <line x1="120" y1="50" x2="120" y2="312" stroke="#ffe787" stroke-width="1.1" opacity="0.7"/>
        </g>

        <!-- Winged Caduceus of Tahuti crowning the spire -->
        <g>
          <path d="M 120,104 C 92,84 52,86 38,68 C 56,96 86,104 114,114 Z" fill="#ffe066" stroke="#8c6216" stroke-width="1"/>
          <path d="M 120,104 C 148,84 188,86 202,68 C 184,96 154,104 126,114 Z" fill="#ffe066" stroke="#8c6216" stroke-width="1"/>
          <circle cx="120" cy="102" r="10" fill="#fff2a6" stroke="#b87d1a" stroke-width="1.4"/>
          <path d="M 110,124 C 138,142 100,168 134,192 C 102,216 132,240 120,264" fill="none" stroke="#ff9d2e" stroke-width="2.4"/>
          <path d="M 130,124 C 102,142 140,168 106,192 C 138,216 108,240 120,264" fill="none" stroke="#7dd4ff" stroke-width="2.4"/>
        </g>

        <!-- Juggling Lemniscate of the 4 Elemental Weapons -->
        <path d="M 120,188 C 86,144 42,156 42,188 C 42,220 86,232 120,188 C 154,144 198,156 198,188 C 198,220 154,232 120,188 Z"
              fill="none" stroke="#ffe57f" stroke-width="1.6" stroke-dasharray="5 3"/>
        <!-- Wand (top left) -->
        <line x1="48" y1="166" x2="68" y2="146" stroke="#ff5e3a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="69" cy="145" r="4" fill="#ffe066"/>
        <!-- Cup (top right) -->
        <path d="M 176,150 L 190,150 L 185,160 L 181,160 Z M 183,160 L 183,166 M 178,166 L 188,166" fill="#4ec6e0" stroke="#fff2b2" stroke-width="1.1"/>
        <!-- Sword (bottom left) -->
        <path d="M 54,206 L 72,224 M 56,220 L 66,210" stroke="#dce8ff" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Disk (bottom right) -->
        <circle cx="182" cy="214" r="9" fill="#e6b840" stroke="#fff3b8" stroke-width="1.2"/>
        <polygon points="182,208 187,217 177,217" fill="none" stroke="#2e1d08" stroke-width="0.9"/>

        <!-- Cynocephalus (Baboon of Thoth) silhouette at base left -->
        <path d="M 38,314 L 46,274 L 62,262 L 74,268 L 70,278 L 80,292 L 72,314 Z" fill="#0d0a17" stroke="#f4cb42" stroke-width="1.1"/>
        <circle cx="64" cy="270" r="2" fill="#ffe169"/>
      </g>`;

    // II: THE PRIESTESS — Silver Veil of Light across the Abyss, crescent crown of Isis, twin pillars, camel/crystal geometry
    case 2:
      return `<g>
        <!-- Twin Lunar Pillars -->
        <rect x="28" y="54" width="18" height="256" fill="#101830" stroke="#9ec4eb" stroke-width="1.1"/>
        <rect x="194" y="54" width="18" height="256" fill="#d9e8f7" fill-opacity="0.16" stroke="#dceeff" stroke-width="1.1"/>

        <!-- Shimmering Silver Veil of Light across the Abyss (conic mesh) -->
        <g stroke="#b8d9fa" stroke-width="0.7" fill="none" opacity="0.58">
          ${Array.from({ length: 9 }, (_, i) => {
            const y = 78 + i * 24;
            return `<path d="M 46,${y} Q 120,${y + 24} 194,${y}"/>`;
          }).join('')}
          ${Array.from({ length: 7 }, (_, i) => {
            const x = 60 + i * 20;
            return `<path d="M ${x},66 Q 120,182 ${240 - x},298"/>`;
          }).join('')}
        </g>

        <!-- Radiant Isis Horned Lunar Crown -->
        <circle cx="120" cy="96" r="17" fill="url(#${uid}_glow)" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M 96,86 C 98,118 142,118 144,86 C 136,108 104,108 96,86 Z" fill="#e8f4ff" stroke="#85b5e8" stroke-width="1"/>

        <!-- Serene Geometric Priestess & Silver Bow of Artemis -->
        <polygon points="120,122 146,188 120,248 94,188" fill="#183059" fill-opacity="0.78" stroke="#dceeff" stroke-width="1.4"/>
        <path d="M 66,188 Q 120,156 174,188" fill="none" stroke="#ffffff" stroke-width="2.4"/>
        <line x1="66" y1="188" x2="174" y2="188" stroke="#a6cdf5" stroke-width="0.9"/>
        <line x1="120" y1="146" x2="120" y2="220" stroke="#ffffff" stroke-width="1.5"/>
        <polygon points="120,142 115,152 125,152" fill="#ffffff"/>

        <!-- Camel & Crystal Geometry below -->
        <g stroke="#cde4ff" stroke-width="1.1">
          <polygon points="120,254 148,284 120,312 92,284" fill="#204278" fill-opacity="0.65"/>
          <path d="M 68,298 L 78,278 L 90,282 L 102,268 L 116,282 L 128,274 L 138,298" fill="none" stroke="#e8f4ff" stroke-width="1.4"/>
          <path d="M 88,308 Q 120,292 152,308 Q 120,318 88,308 Z" fill="#9bc7f5" fill-opacity="0.5"/>
        </g>
      </g>`;

    // III: THE EMPRESS — Green-and-rose Daleth doorway, pelican crest, lotus & double-eagle shield, Venusian arcs
    case 3:
      return `<g>
        <!-- Venusian Rose & Emerald Arching Daleth Doorway -->
        <path d="M 46,312 L 46,126 A 74,74 0 0 1 194,126 L 194,312" fill="#103624" fill-opacity="0.7" stroke="#f092b2" stroke-width="2.2"/>
        <path d="M 58,312 L 58,130 A 62,62 0 0 1 182,130 L 182,312" fill="none" stroke="#52d694" stroke-width="1.4"/>
        <path d="M 70,130 Q 120,76 170,130" fill="none" stroke="#ffd875" stroke-width="1.2" stroke-dasharray="4 3"/>

        <!-- Twelve Stars Crown -->
        ${Array.from({ length: 7 }, (_, i) => {
          const a = -Math.PI + ((i + 1) * Math.PI) / 8;
          return `<circle cx="${(120 + Math.cos(a) * 56).toFixed(1)}" cy="${(118 + Math.sin(a) * 44).toFixed(1)}" r="2.6" fill="#fff0a6"/>`;
        }).join('')}

        <!-- Radiant Venus Glyph & Blooming Lotus Scepter -->
        <circle cx="120" cy="144" r="24" fill="rgba(242,142,176,0.22)" stroke="#f5a4c0" stroke-width="2.2"/>
        <line x1="120" y1="168" x2="120" y2="218" stroke="#f5a4c0" stroke-width="2.4"/>
        <line x1="100" y1="194" x2="140" y2="194" stroke="#f5a4c0" stroke-width="2.4"/>
        <!-- Blooming Lotus -->
        <g transform="translate(120,144)">
          <path d="M 0,-18 C 8,-10 8,4 0,10 C -8,4 -8,-10 0,-18 Z" fill="#ffb8d0" stroke="#ffe58f" stroke-width="0.9"/>
          <path d="M -2,-12 C -16,-14 -20,2 -6,10 Z" fill="#e879a0" stroke="#ffe58f" stroke-width="0.8"/>
          <path d="M 2,-12 C 16,-14 20,2 6,10 Z" fill="#e879a0" stroke="#ffe58f" stroke-width="0.8"/>
        </g>

        <!-- Double-Eagle Shield (left) & Pelican Crest (right) -->
        <g>
          <path d="M 48,236 L 94,236 L 94,274 Q 71,298 48,274 Z" fill="#2a1624" stroke="#f5cc6c" stroke-width="1.3"/>
          <path d="M 56,256 L 71,246 L 86,256 L 79,274 L 71,266 L 63,274 Z" fill="#f5cc6c"/>
          <circle cx="65" cy="249" r="3" fill="#ffd97d"/>
          <circle cx="77" cy="249" r="3" fill="#ffd97d"/>

          <path d="M 146,236 L 192,236 L 192,274 Q 169,298 146,274 Z" fill="#133d29" stroke="#f5cc6c" stroke-width="1.3"/>
          <!-- Pelican curving neck to heart -->
          <path d="M 158,274 Q 160,248 176,250 Q 182,258 170,264 Q 178,272 184,276 Z" fill="#fff0f5" stroke="#e0658c" stroke-width="1"/>
          <circle cx="169" cy="266" r="2.8" fill="#d92b4c"/>
        </g>
      </g>`;

    // IV: THE EMPEROR — Crimson/amber sulfur triangle, stylized ram horns (Tzaddi!), obsidian throne, orb & cross
    case 4:
      return `<g>
        <!-- Fiery Sulfur Triangle of Aries/Fire -->
        <polygon points="120,62 204,228 36,228" fill="#9e1b14" fill-opacity="0.52" stroke="#ff9d33" stroke-width="2.2"/>
        <polygon points="120,86 184,214 56,214" fill="none" stroke="#ffd257" stroke-width="1" opacity="0.7"/>

        <!-- Obsidian Imperial Throne -->
        <path d="M 56,162 L 184,162 L 192,310 L 48,310 Z" fill="#170b0d" fill-opacity="0.88" stroke="#d98b32" stroke-width="1.4"/>
        <rect x="74" y="176" width="92" height="118" fill="#2b0c0e" stroke="#ff732e" stroke-width="1"/>

        <!-- Stylized Ram Horns (Aries / Tzaddi!) -->
        <path d="M 102,134 C 72,118 52,138 64,164 C 72,180 94,174 90,158" fill="none" stroke="#ffcb47" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 138,134 C 168,118 188,138 176,164 C 168,180 146,174 150,158" fill="none" stroke="#ffcb47" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="120,108 136,136 120,162 104,136" fill="#d92b1e" stroke="#ffd666" stroke-width="1.5"/>

        <!-- Imperial Alchemical Cross Posture + Orb & Ram Scepter -->
        <line x1="120" y1="162" x2="120" y2="278" stroke="#ffcb47" stroke-width="3.2"/>
        <line x1="78" y1="216" x2="162" y2="216" stroke="#ffcb47" stroke-width="3.2"/>
        <!-- Sovereign Orb & Cross (right hand) -->
        <circle cx="164" cy="216" r="14" fill="#c9241a" stroke="#ffe06b" stroke-width="1.6"/>
        <path d="M 164,194 L 164,206 M 158,200 L 170,200" stroke="#ffe06b" stroke-width="2"/>
        <!-- Ram Scepter (left hand) -->
        <line x1="76" y1="184" x2="76" y2="262" stroke="#ffe06b" stroke-width="2.4"/>
        <path d="M 66,184 Q 76,170 86,184" fill="none" stroke="#ffe06b" stroke-width="2.2"/>

        <!-- Twin Crowned Flames & Eagle Shield below -->
        <polygon points="120,248 144,274 120,298 96,274" fill="#e65022" stroke="#ffd966" stroke-width="1.2"/>
        <circle cx="120" cy="274" r="7" fill="#fff099"/>
      </g>`;

    // V: THE HIEROPHANT — Five-pointed Star inside Hexagram, golden Apis bull motif, triple key & silent rose
    case 5:
      return `<g>
        <!-- Temple Stained-Glass Arch -->
        <path d="M 38,310 L 38,110 Q 120,44 202,110 L 202,310 Z" fill="#2b120e" fill-opacity="0.72" stroke="#e8a948" stroke-width="1.6"/>

        <!-- Grand Hexagram enclosing Golden Pentagram (Horus within Macrocosm) -->
        <polygon points="120,74 188,190 52,190" fill="none" stroke="#f5be58" stroke-width="2"/>
        <polygon points="120,230 188,114 52,114" fill="none" stroke="#e36d32" stroke-width="2"/>
        <!-- Inner Pentagram -->
        <polygon points="120,104 132,140 170,140 139,162 150,196 120,175 90,196 101,162 70,140 108,140"
                 fill="rgba(245,190,88,0.18)" stroke="#ffe07d" stroke-width="1.6"/>

        <!-- Central Triple-Ringed Hierophant Key / Scepter -->
        <line x1="120" y1="60" x2="120" y2="278" stroke="#ffd978" stroke-width="2.6"/>
        <circle cx="120" cy="68" r="7" fill="none" stroke="#ffe48f" stroke-width="1.6"/>
        <circle cx="120" cy="82" r="9" fill="none" stroke="#ffe48f" stroke-width="1.6"/>
        <circle cx="120" cy="98" r="7" fill="none" stroke="#ffe48f" stroke-width="1.6"/>

        <!-- Silent Five-Petalled Rose at heart -->
        <g transform="translate(120,154)">
          ${[0, 72, 144, 216, 288]
            .map((d) => `<ellipse cx="0" cy="-8" rx="4.5" ry="8" transform="rotate(${d})" fill="#c92e36" stroke="#ffd978" stroke-width="0.9"/>`)
            .join('')}
          <circle cx="0" cy="0" r="4" fill="#ffe68a"/>
        </g>

        <!-- Golden Apis Bull Motif flanking base -->
        <g stroke="#f5be58" stroke-width="1.5" fill="none">
          <path d="M 48,266 Q 74,240 100,266 L 86,296 L 62,296 Z" fill="#4a1e14"/>
          <path d="M 52,256 Q 42,238 58,236 M 96,256 Q 106,238 90,236" stroke="#ffe07d" stroke-width="2.2"/>
          <path d="M 140,266 Q 166,240 192,266 L 178,296 L 154,296 Z" fill="#4a1e14"/>
          <path d="M 144,256 Q 134,238 150,236 M 188,256 Q 198,238 182,236" stroke="#ffe07d" stroke-width="2.2"/>
          <circle cx="74" cy="252" r="5" fill="#ffd978"/>
          <circle cx="166" cy="252" r="5" fill="#ffd978"/>
        </g>
      </g>`;

    // VI: THE LOVERS — Orphic Egg entwined by serpent, Black King & White Queen heraldry, twin Cup & Lance, winged vault
    case 6:
      return `<g>
        <!-- Winged Vault of Crossed Swords & Cupid Arch -->
        <path d="M 32,96 Q 120,44 208,96" fill="none" stroke="#f7b955" stroke-width="2"/>
        <line x1="44" y1="62" x2="196" y2="176" stroke="#dce6f5" stroke-width="1.6" opacity="0.72"/>
        <line x1="196" y1="62" x2="44" y2="176" stroke="#dce6f5" stroke-width="1.6" opacity="0.72"/>
        <!-- Hooded Hermit Blessing Apex -->
        <polygon points="120,54 140,86 100,86" fill="#2e1836" stroke="#ffd875" stroke-width="1.2"/>

        <!-- Black King (left) & White Queen (right) Heraldic Silhouettes -->
        <g>
          <!-- Black King with Golden Crown & Lance -->
          <path d="M 42,238 L 54,146 L 84,146 L 94,238 Z" fill="#120e1a" stroke="#f5c056" stroke-width="1.4"/>
          <polygon points="56,144 62,130 69,140 76,130 82,144" fill="#f5c056"/>
          <line x1="94" y1="126" x2="94" y2="246" stroke="#ff8b42" stroke-width="2.6"/>
          <polygon points="94,116 88,130 100,130" fill="#ffd978"/>

          <!-- White Queen with Silver Crown & Cup -->
          <path d="M 146,238 L 156,146 L 186,146 L 198,238 Z" fill="#f0e8f5" fill-opacity="0.86" stroke="#f5c056" stroke-width="1.4"/>
          <polygon points="158,144 164,132 171,140 178,132 184,144" fill="#b8d9ff" stroke="#5c406e" stroke-width="0.8"/>
          <path d="M 136,168 L 154,168 L 148,184 L 142,184 Z M 145,184 L 145,196 M 139,196 L 151,196" fill="#e6a8d7" stroke="#ffd978" stroke-width="1.2"/>
        </g>

        <!-- Central Winged Orphic Egg entwined by Serpent -->
        <g transform="translate(120,256)">
          <path d="M -18,-6 C -48,-24 -68,-14 -72,4 C -52,14 -30,10 -18,6 Z" fill="#f5c056" fill-opacity="0.72" stroke="#ffe599" stroke-width="1"/>
          <path d="M 18,-6 C 48,-24 68,-14 72,4 C 52,14 30,10 18,6 Z" fill="#f5c056" fill-opacity="0.72" stroke="#ffe599" stroke-width="1"/>
          <ellipse cx="0" cy="0" rx="20" ry="28" fill="#fff5d6" stroke="#e89438" stroke-width="2"/>
          <path d="M -22,-14 C 14,-22 24,-2 -20,4 C 18,12 24,26 -16,24" fill="none" stroke="#2c8f5e" stroke-width="3.2" stroke-linecap="round"/>
        </g>
      </g>`;

    // VII: THE CHARIOT — Amber Sangraal chalice in starry canopy, rotating wheel, four heraldic sphinx emblems
    case 7:
      return `<g>
        <!-- Starry Night Canopy of Binah -->
        <path d="M 32,124 Q 120,44 208,124 L 208,54 L 32,54 Z" fill="#0d1740" stroke="#f5bd42" stroke-width="1.4"/>
        ${[
          [56, 72], [86, 62], [120, 58], [154, 62], [184, 72], [72, 86], [168, 86]
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff2b2"/>`)
          .join('')}

        <!-- Armored Golden Chariot Pillars -->
        <rect x="44" y="106" width="10" height="142" fill="#b87c24" stroke="#ffe07d" stroke-width="1"/>
        <rect x="186" y="106" width="10" height="142" fill="#b87c24" stroke="#ffe07d" stroke-width="1"/>

        <!-- Radiant Amber Sangraal (Holy Grail) Spinning at Center -->
        <circle cx="120" cy="158" r="44" fill="rgba(245,189,66,0.18)" stroke="#ffcf54" stroke-width="1.4" stroke-dasharray="5 3"/>
        <path d="M 94,132 L 146,132 C 144,162 132,174 120,174 C 108,174 96,162 94,132 Z" fill="#e89423" stroke="#fff0a6" stroke-width="1.8"/>
        <line x1="120" y1="174" x2="120" y2="196" stroke="#fff0a6" stroke-width="3"/>
        <ellipse cx="120" cy="198" rx="18" ry="5" fill="#f5bd42" stroke="#fff0a6" stroke-width="1.2"/>
        <!-- Spinning blood-light spiral inside Grail -->
        <path d="M 120,148 C 128,142 134,152 124,158 C 112,164 108,148 118,142" fill="none" stroke="#c91e2e" stroke-width="2.2"/>

        <!-- Rotating Chariot Wheel -->
        <g transform="translate(120,236)">
          <circle cx="0" cy="0" r="24" fill="#2b1709" stroke="#ffcf54" stroke-width="2.2"/>
          <circle cx="0" cy="0" r="7" fill="#ffe680"/>
          ${[0, 45, 90, 135]
            .map((a) => `<line x1="-22" y1="0" x2="22" y2="0" transform="rotate(${a})" stroke="#ffcf54" stroke-width="1.5"/>`)
            .join('')}
        </g>

        <!-- Four Heraldic Sphinx Emblems across Base (Bull, Lion, Eagle, Man) -->
        <g font-family="Georgia, serif" font-size="11" fill="#fff0b3" text-anchor="middle">
          <rect x="30" y="274" width="38" height="32" rx="4" fill="#1a122e" stroke="#f5bd42" stroke-width="1.2"/>
          <text x="49" y="294">♉︎</text>
          <rect x="76" y="274" width="38" height="32" rx="4" fill="#3b1218" stroke="#f5bd42" stroke-width="1.2"/>
          <text x="95" y="294">♌︎</text>
          <rect x="126" y="274" width="38" height="32" rx="4" fill="#0d2e36" stroke="#f5bd42" stroke-width="1.2"/>
          <text x="145" y="294">♏︎</text>
          <rect x="172" y="274" width="38" height="32" rx="4" fill="#1f1f3d" stroke="#f5bd42" stroke-width="1.2"/>
          <text x="191" y="294">♒︎</text>
        </g>
      </g>`;

    // VIII: ADJUSTMENT — Ma'at's gleaming vertical Magick Sword balancing Alpha & Omega prism scales, ostrich plumes, emerald diamond rays
    case 8:
      return `<g>
        <!-- Faceted Emerald Diamond Projective Planes -->
        <polygon points="120,46 214,181 120,316 26,181" fill="#146350" fill-opacity="0.34" stroke="#62f2c5" stroke-width="1.3"/>
        <polygon points="120,76 190,181 120,286 50,181" fill="none" stroke="#a6ffe3" stroke-width="1" opacity="0.65"/>

        <!-- Twin Ostrich Plumes of Ma'at crowning apex -->
        <path d="M 116,96 C 98,56 76,50 86,88 C 94,102 108,104 116,96 Z" fill="#2cc99b" stroke="#e8fff7" stroke-width="1.2"/>
        <path d="M 124,96 C 142,56 164,50 154,88 C 146,102 132,104 124,96 Z" fill="#2cc99b" stroke="#e8fff7" stroke-width="1.2"/>
        <circle cx="120" cy="96" r="10" fill="#0d2e28" stroke="#ffe07d" stroke-width="1.4"/>

        <!-- Prismatic Scales of Alpha (Α) & Omega (Ω) -->
        <line x1="56" y1="120" x2="184" y2="120" stroke="#ffe07d" stroke-width="2.2"/>
        <!-- Left Scale: Alpha -->
        <line x1="60" y1="120" x2="46" y2="196" stroke="#a6ffe3" stroke-width="1.1"/>
        <line x1="60" y1="120" x2="74" y2="196" stroke="#a6ffe3" stroke-width="1.1"/>
        <polygon points="60,174 82,202 60,224 38,202" fill="#0c3d35" stroke="#ffe07d" stroke-width="1.5"/>
        <text x="60" y="207" text-anchor="middle" fill="#fff0b8" font-family="Georgia, serif" font-size="16" font-weight="bold">Α</text>

        <!-- Right Scale: Omega -->
        <line x1="180" y1="120" x2="166" y2="196" stroke="#a6ffe3" stroke-width="1.1"/>
        <line x1="180" y1="120" x2="194" y2="196" stroke="#a6ffe3" stroke-width="1.1"/>
        <polygon points="180,174 202,202 180,224 158,202" fill="#0c3d35" stroke="#ffe07d" stroke-width="1.5"/>
        <text x="180" y="207" text-anchor="middle" fill="#fff0b8" font-family="Georgia, serif" font-size="16" font-weight="bold">Ω</text>

        <!-- Ma'at's Gleaming Vertical Magick Sword bisecting card -->
        <polygon points="116,114 124,114 126,284 120,310 114,284" fill="#e6fff8" stroke="#5cf0c4" stroke-width="1.1"/>
        <line x1="120" y1="114" x2="120" y2="306" stroke="#186e5c" stroke-width="1"/>
        <!-- Sword Hilt -->
        <path d="M 96,120 Q 120,106 144,120" fill="none" stroke="#ffd866" stroke-width="3.2"/>
        <circle cx="120" cy="108" r="5" fill="#ffd866"/>
      </g>`;

    // IX: THE HERMIT — Hooded golden lantern emitting 12-rayed Yod sun-seed, wheat stalk, spermatozoon/serpent spiral
    case 9:
      return `<g>
        <!-- Blazing 12-Rayed Solar Yod-Seed Glow -->
        <g transform="translate(96,144)">
          ${Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            const len = i % 2 === 0 ? 74 : 52;
            return `<line x1="0" y1="0" x2="${(Math.cos(a) * len).toFixed(1)}" y2="${(Math.sin(a) * len).toFixed(1)}" stroke="#ffd859" stroke-width="${i % 2 === 0 ? 1.8 : 1}" opacity="0.72"/>`;
          }).join('')}
          <circle cx="0" cy="0" r="22" fill="#fff0a6" fill-opacity="0.28" stroke="#ffd859" stroke-width="1.4"/>
          <!-- Lantern frame -->
          <polygon points="0,-24 16,-10 14,16 0,24 -14,16 -16,-10" fill="rgba(255,215,90,0.22)" stroke="#ffe588" stroke-width="1.6"/>
          <!-- Yod Sun-Seed inside Lantern -->
          <text x="0" y="6" text-anchor="middle" fill="#fff8d6" font-family="Georgia, serif" font-size="18" font-weight="bold">י</text>
        </g>

        <!-- Hooded Hermit Crimson Cloak Silhouette -->
        <path d="M 136,84 Q 168,78 178,120 L 198,284 L 122,284 L 130,174 L 114,148 L 136,124 Z"
              fill="#5e1616" stroke="#f0b64d" stroke-width="1.5"/>
        <path d="M 136,92 Q 154,94 156,118 Q 144,124 134,116 Z" fill="#1a090d" stroke="#f0b64d" stroke-width="1"/>

        <!-- Golden Wheat Stalk of Virgo (left) -->
        <g stroke="#f5cb5c" stroke-width="1.4" fill="#d99a32">
          <path d="M 48,308 Q 52,248 64,196" fill="none" stroke-width="2"/>
          <ellipse cx="56" cy="212" rx="4" ry="8" transform="rotate(-24 56 212)"/>
          <ellipse cx="67" cy="218" rx="4" ry="8" transform="rotate(24 67 218)"/>
          <ellipse cx="52" cy="232" rx="4" ry="8" transform="rotate(-24 52 232)"/>
          <ellipse cx="63" cy="238" rx="4" ry="8" transform="rotate(24 63 238)"/>
          <ellipse cx="48" cy="252" rx="4" ry="8" transform="rotate(-24 48 252)"/>
        </g>

        <!-- Spermatozoon / Orphic Serpent Spiral at base -->
        <path d="M 102,226 C 78,242 134,262 96,282 C 74,294 114,308 148,304" fill="none" stroke="#ffd859" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="102" cy="222" rx="7" ry="10" fill="#fff2b2" stroke="#e08b2c" stroke-width="1.2"/>
        <ellipse cx="164" cy="296" rx="14" ry="18" fill="#1c0d14" stroke="#f5cb5c" stroke-width="1.3"/>
      </g>`;

    // X: FORTUNE — Ten-spoked electric-indigo Wheel of Destiny, Sphinx/Hermanubis/Typhon geometric sigils, lightning bolts
    case 10:
      return `<g>
        <!-- Crackling Jovian Lightning Bolts -->
        <g stroke="#ffe45e" stroke-width="1.8" fill="none" opacity="0.82">
          <polyline points="26,64 56,94 46,102 74,132"/>
          <polyline points="214,64 184,94 194,102 166,132"/>
          <polyline points="28,288 60,256 50,248 76,224"/>
          <polyline points="212,288 180,256 190,248 164,224"/>
        </g>

        <!-- Ten-Spoked Electric Indigo Wheel of Destiny -->
        <g transform="translate(120,184)">
          <circle cx="0" cy="0" r="68" fill="#1b114d" fill-opacity="0.82" stroke="#ffd84d" stroke-width="3"/>
          <circle cx="0" cy="0" r="56" fill="none" stroke="#8c73ff" stroke-width="1.4" stroke-dasharray="4 3"/>
          <circle cx="0" cy="0" r="18" fill="#3a2499" stroke="#ffe46b" stroke-width="2"/>
          ${Array.from({ length: 10 }, (_, i) => {
            const a = (i * Math.PI) / 5;
            return `<line x1="${(Math.cos(a) * 18).toFixed(1)}" y1="${(Math.sin(a) * 18).toFixed(1)}" x2="${(Math.cos(a) * 66).toFixed(1)}" y2="${(Math.sin(a) * 66).toFixed(1)}" stroke="#ffd84d" stroke-width="1.6"/>`;
          }).join('')}
          <circle cx="0" cy="0" r="6" fill="#fff3b0"/>
        </g>

        <!-- Sphinx Crowned with Sword atop Rim -->
        <g transform="translate(120,96)">
          <path d="M -28,16 L -18,-10 L 0,-20 L 18,-10 L 28,16 Z" fill="#462db3" stroke="#ffe052" stroke-width="1.5"/>
          <circle cx="0" cy="-14" r="7" fill="#ffe052"/>
          <line x1="-22" y1="-26" x2="22" y2="-26" stroke="#fff2b2" stroke-width="2"/>
        </g>

        <!-- Hermanubis Ascending (right rim) -->
        <g transform="translate(194,186)">
          <polygon points="0,-24 14,4 0,24 -12,4" fill="#c9502e" stroke="#ffe052" stroke-width="1.3"/>
          <path d="M -4,-20 L -8,-34 L 2,-24 L 8,-34 L 6,-20" fill="#ffe052"/>
        </g>

        <!-- Typhon / Crocodile Descending (left rim) -->
        <g transform="translate(46,186)">
          <polygon points="0,24 12,-4 0,-24 -14,-4" fill="#175447" stroke="#85e0c2" stroke-width="1.3"/>
          <polyline points="-6,6 0,14 6,6" fill="none" stroke="#ffe052" stroke-width="1.4"/>
        </g>

        <!-- Jupiter Glyph below -->
        <text x="120" y="294" text-anchor="middle" fill="#ffe052" font-family="Georgia, serif" font-size="22">♃</text>
      </g>`;

    // XI: LUST — Radiant scarlet-gold chalice held aloft above seven-headed geometric Beast & solar Teth serpent
    case 11:
      return `<g>
        <!-- Ecstatic Conic-Section Flame Arcs -->
        <circle cx="120" cy="112" r="52" fill="rgba(255,190,60,0.16)" stroke="#ffba3b" stroke-width="1.2"/>
        ${Array.from({ length: 10 }, (_, i) => {
          const a = -Math.PI + (i * Math.PI) / 9;
          return `<line x1="120" y1="112" x2="${(120 + Math.cos(a) * 86).toFixed(1)}" y2="${(112 + Math.sin(a) * 86).toFixed(1)}" stroke="#ffd452" stroke-width="1.4" opacity="0.65"/>`;
        }).join('')}

        <!-- Radiant Scarlet-Gold Chalice of Babalon held aloft -->
        <path d="M 88,82 L 152,82 C 148,122 134,136 120,136 C 106,136 92,122 88,82 Z" fill="#d91e2e" stroke="#ffe066" stroke-width="2.2"/>
        <path d="M 96,82 Q 120,58 144,82" fill="#ff9e2c" fill-opacity="0.72" stroke="#fff099" stroke-width="1.4"/>
        <line x1="120" y1="136" x2="120" y2="164" stroke="#ffe066" stroke-width="3.2"/>
        <polygon points="100,168 140,168 130,160 110,160" fill="#ffe066"/>

        <!-- Seven-Headed Geometric Beast radiating in leonine arc -->
        <g>
          ${[-54, -36, -18, 0, 18, 36, 54]
            .map((deg, idx) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const hx = 120 + Math.cos(rad) * 58;
              const hy = 248 + Math.sin(rad) * 48;
              const fill = idx % 2 === 0 ? '#e88b23' : '#c92a2a';
              return `<line x1="120" y1="248" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#ffcf54" stroke-width="2.4"/>
                <polygon points="${hx.toFixed(1)},${(hy - 12).toFixed(1)} ${(hx + 9).toFixed(1)},${hy.toFixed(1)} ${hx.toFixed(1)},${(hy + 10).toFixed(1)} ${(hx - 9).toFixed(1)},${hy.toFixed(1)}" fill="${fill}" stroke="#ffe680" stroke-width="1.2"/>
                <circle cx="${hx.toFixed(1)}" cy="${(hy - 2).toFixed(1)}" r="2" fill="#fff5b8"/>`;
            })
            .join('')}
          <ellipse cx="120" cy="252" rx="46" ry="26" fill="#9e1922" stroke="#ffd257" stroke-width="1.8"/>
        </g>

        <!-- Coiled Solar Teth Serpent across Base -->
        <path d="M 38,294 C 66,266 94,316 120,288 C 146,260 174,312 202,286" fill="none" stroke="#ffd859" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="202" cy="286" r="4.5" fill="#ff3b4a" stroke="#ffe680" stroke-width="1.2"/>
      </g>`;

    // XII: THE HANGED MAN — Inverted Egyptian Ankh suspended over deep teal grid-waters (Mem), luminous halo beneath
    case 12:
      return `<g>
        <!-- Deep Teal Perspective Grid-Waters of Mem -->
        <g stroke="#28b8bd" stroke-width="0.8" opacity="0.45">
          ${Array.from({ length: 11 }, (_, i) => `<line x1="18" y1="${58 + i * 24}" x2="222" y2="${58 + i * 24}"/>`).join('')}
          ${Array.from({ length: 9 }, (_, i) => `<line x1="${32 + i * 22}" y1="44" x2="${32 + i * 22}" y2="318"/>`).join('')}
        </g>

        <!-- Coiled Green Serpent of Suspension from Apex -->
        <path d="M 120,44 C 134,54 106,68 120,82 C 132,92 110,104 120,114" fill="none" stroke="#52e0a8" stroke-width="3" stroke-linecap="round"/>

        <!-- Luminous Halo beneath the Inverted Head -->
        <circle cx="120" cy="256" r="44" fill="rgba(117,242,230,0.2)" stroke="#88fff2" stroke-width="1.4" stroke-dasharray="4 4"/>
        <circle cx="120" cy="256" r="24" fill="rgba(255,245,180,0.22)" stroke="#fff0a6" stroke-width="1.2"/>

        <!-- Inverted Egyptian Ankh (Cross over Loop) -->
        <g stroke="#e6fffc" stroke-width="2.6" fill="none">
          <line x1="120" y1="108" x2="120" y2="232"/>
          <line x1="66" y1="168" x2="174" y2="168"/>
          <ellipse cx="120" cy="254" rx="18" ry="24" fill="#0c3d45" stroke="#99fff5" stroke-width="2.6"/>
        </g>

        <!-- Alchemical Inverted Figure / Triangle & Nails -->
        <polygon points="120,116 154,168 86,168" fill="#186b73" fill-opacity="0.58" stroke="#75f2e6" stroke-width="1.5"/>
        <circle cx="120" cy="116" r="5" fill="#d93b48" stroke="#fff0b8" stroke-width="1.1"/>
        <circle cx="72" cy="168" r="5" fill="#d93b48" stroke="#fff0b8" stroke-width="1.1"/>
        <circle cx="168" cy="168" r="5" fill="#d93b48" stroke="#fff0b8" stroke-width="1.1"/>

        <!-- Abyssal Serpent at Bottom -->
        <path d="M 46,302 Q 86,286 120,304 Q 154,320 194,298" fill="none" stroke="#52e0a8" stroke-width="2.2"/>
      </g>`;

    // XIII: DEATH — Sweeping obsidian scythe curving through crimson waters (Nun), rising scarab/eagle/phoenix rays, skeletal crown
    case 13:
      return `<g>
        <!-- Rising Phoenix / Eagle Transformation Rays at Top -->
        <g opacity="0.72">
          <path d="M 120,104 L 54,60 L 82,102 L 44,96 L 104,124 Z" fill="#2d9e99" stroke="#d9fffc" stroke-width="1"/>
          <path d="M 120,104 L 186,60 L 158,102 L 196,96 L 136,124 Z" fill="#2d9e99" stroke="#d9fffc" stroke-width="1"/>
        </g>

        <!-- Skeletal Osiris Crown of Upper Egypt -->
        <path d="M 106,126 C 102,94 112,68 120,56 C 128,68 138,94 134,126 Z" fill="#e6f2f0" stroke="#7ec7c2" stroke-width="1.4"/>
        <circle cx="120" cy="138" r="14" fill="#dce8e6" stroke="#182426" stroke-width="1.6"/>
        <circle cx="114" cy="136" r="3.2" fill="#0d1417"/>
        <circle cx="126" cy="136" r="3.2" fill="#0d1417"/>

        <!-- Sweeping Obsidian & Silver Scythe slicing diagonally -->
        <line x1="186" y1="68" x2="64" y2="294" stroke="#b89858" stroke-width="4" stroke-linecap="round"/>
        <path d="M 184,74 C 104,64 38,128 34,218 C 62,158 118,126 174,104 Z" fill="#101a1e" stroke="#e6f5f5" stroke-width="2.2"/>

        <!-- Churning Crimson Nun Waters & Bubbles of Rebirth -->
        <path d="M 18,248 Q 70,224 120,248 Q 170,272 222,244 L 222,324 L 18,324 Z" fill="#7a1220" fill-opacity="0.72" stroke="#e34252" stroke-width="1.4"/>
        <circle cx="62" cy="278" r="7" fill="none" stroke="#f5a6b0" stroke-width="1.1"/>
        <circle cx="176" cy="272" r="9" fill="none" stroke="#f5a6b0" stroke-width="1.1"/>

        <!-- Ascending Geometric Scarab from the Crimson Wake -->
        <g transform="translate(128,232)">
          <ellipse cx="0" cy="0" rx="16" ry="22" fill="#1b5957" stroke="#ffd86b" stroke-width="1.5"/>
          <line x1="0" y1="-22" x2="0" y2="22" stroke="#ffd86b" stroke-width="1.2"/>
          <circle cx="0" cy="-28" r="7" fill="#d92b3a" stroke="#ffd86b" stroke-width="1.1"/>
        </g>
      </g>`;

    // XIV: ART — Alchemical cauldron uniting crimson fire & silver water into rainbow arch, Sagittarius arrow, V.I.T.R.I.O.L. halo
    case 14:
      return `<g>
        <!-- V.I.T.R.I.O.L. Halo Arch at Apex -->
        <path d="M 42,126 A 78,78 0 0 1 198,126" fill="none" stroke="#ffd86b" stroke-width="1.6"/>
        <text x="120" y="68" text-anchor="middle" fill="#ffe68a" font-family="Georgia, serif" font-size="10.5" letter-spacing="3.5">V·I·T·R·I·O·L</text>

        <!-- Iridescent Rainbow Arch rising from Cauldron -->
        <path d="M 48,224 A 72,94 0 0 1 192,224" fill="none" stroke="#ff4d4d" stroke-width="4" opacity="0.78"/>
        <path d="M 54,224 A 66,86 0 0 1 186,224" fill="none" stroke="#ffb83b" stroke-width="4" opacity="0.78"/>
        <path d="M 60,224 A 60,78 0 0 1 180,224" fill="none" stroke="#45d988" stroke-width="4" opacity="0.78"/>
        <path d="M 66,224 A 54,70 0 0 1 174,224" fill="none" stroke="#52b8ff" stroke-width="4" opacity="0.78"/>
        <path d="M 72,224 A 48,62 0 0 1 168,224" fill="none" stroke="#b375ff" stroke-width="4" opacity="0.78"/>

        <!-- Twin Streams: Crimson Fire (left) & Silver Water (right) pouring into Cauldron -->
        <path d="M 50,152 Q 86,184 114,242" fill="none" stroke="#ff4f38" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M 190,152 Q 154,184 126,242" fill="none" stroke="#c8ecff" stroke-width="4.2" stroke-linecap="round"/>

        <!-- Arrow of Sagittarius flying straight upward -->
        <line x1="120" y1="242" x2="120" y2="86" stroke="#fff2b2" stroke-width="2.6"/>
        <polygon points="120,76 111,94 129,94" fill="#ffe066"/>
        <path d="M 110,214 L 120,226 L 130,214" fill="none" stroke="#ffe066" stroke-width="2"/>

        <!-- Golden Alchemical Cauldron at Base -->
        <path d="M 80,242 L 160,242 C 162,286 144,304 120,304 C 96,304 78,286 80,242 Z" fill="#c98e26" stroke="#fff0a6" stroke-width="2"/>
        <ellipse cx="120" cy="242" rx="40" ry="7" fill="#ffe680"/>
        <!-- Transposed Red Lion & White Eagle medallions -->
        <circle cx="52" cy="278" r="15" fill="#9e1e26" stroke="#ffd86b" stroke-width="1.3"/>
        <text x="52" y="283" text-anchor="middle" fill="#ffe68a" font-family="Georgia, serif" font-size="13">♌︎</text>
        <circle cx="188" cy="278" r="15" fill="#dceeff" stroke="#ffd86b" stroke-width="1.3"/>
        <text x="188" y="283" text-anchor="middle" fill="#182b4d" font-family="Georgia, serif" font-size="13">♏︎</text>
      </g>`;

    // XV: THE DEVIL — Towering Capricornian goat-horns & luminous Third Eye (Ayin), caduceus staff, winged solar globe
    case 15:
      return `<g>
        <!-- Obsidian Mountain Peak of Capricorn -->
        <polygon points="120,104 214,316 26,316" fill="#1b162b" stroke="#9e8248" stroke-width="1.3"/>

        <!-- Towering Symmetrical Capricornian Spiral Goat Horns -->
        <path d="M 108,130 C 76,104 38,84 44,56 C 48,46 66,52 62,68" fill="none" stroke="#d9aa4c" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 132,130 C 164,104 202,84 196,56 C 192,46 174,52 178,68" fill="none" stroke="#d9aa4c" stroke-width="4.5" stroke-linecap="round"/>

        <!-- Goat-Head Geometric Mask -->
        <polygon points="120,106 154,144 120,204 86,144" fill="#2a223d" stroke="#e0ae48" stroke-width="1.8"/>

        <!-- Luminous Third Eye of Ayin blazing at center of brow -->
        <g transform="translate(120,138)">
          <path d="M -26,0 Q 0,-20 26,0 Q 0,20 -26,0 Z" fill="#fff2b2" stroke="#e0ae48" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="9" fill="#d96b1c"/>
          <ellipse cx="0" cy="0" rx="3" ry="8" fill="#140c1f"/>
        </g>

        <!-- Vertical Caduceus Staff & Winged Solar Globe -->
        <line x1="120" y1="168" x2="120" y2="306" stroke="#f0c869" stroke-width="3"/>
        <path d="M 120,214 C 94,198 66,204 54,192 C 68,214 96,218 116,222 Z" fill="#e0ae48" opacity="0.8"/>
        <path d="M 120,214 C 146,198 174,204 186,192 C 172,214 144,218 124,222 Z" fill="#e0ae48" opacity="0.8"/>
        <circle cx="120" cy="216" r="11" fill="#ffd966" stroke="#593b10" stroke-width="1.4"/>
        <path d="M 110,228 C 134,244 104,264 130,282 M 130,228 C 106,244 136,264 110,282" fill="none" stroke="#b388ff" stroke-width="1.8"/>

        <!-- Twin Alchemical Globes flanking Base -->
        <circle cx="64" cy="284" r="22" fill="#2b1e40" stroke="#e0ae48" stroke-width="1.5"/>
        <circle cx="64" cy="284" r="8" fill="#e0ae48" opacity="0.7"/>
        <circle cx="176" cy="284" r="22" fill="#2b1e40" stroke="#e0ae48" stroke-width="1.5"/>
        <circle cx="176" cy="284" r="8" fill="#a8c9ff" opacity="0.7"/>
      </g>`;

    // XVI: THE TOWER — Jagged obsidian spire split by golden lightning from Open Eye of Shiva, Dove & Serpent emerging
    case 16:
      return `<g>
        <!-- Open Eye of Shiva blazing at Zenith -->
        <g transform="translate(120,70)">
          <path d="M -38,0 Q 0,-26 38,0 Q 0,26 -38,0 Z" fill="#ffe66b" fill-opacity="0.28" stroke="#ffe66b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="11" fill="#ff542e" stroke="#fff4b8" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="4.5" fill="#170608"/>
        </g>

        <!-- Jagged Obsidian Tower Spire Split in Two -->
        <polygon points="84,118 124,118 110,204 134,296 70,296" fill="#18121e" stroke="#e06548" stroke-width="1.6"/>
        <polygon points="134,126 164,132 174,296 144,296 124,202" fill="#140d18" stroke="#e06548" stroke-width="1.6"/>

        <!-- Colossal Golden Lightning Flash splitting the Spire -->
        <polyline points="120,84 102,138 142,150 96,210 144,228 112,286"
                  fill="none" stroke="#fff082" stroke-width="4.5" stroke-linejoin="miter"/>
        <polyline points="120,84 102,138 142,150 96,210 144,228 112,286"
                  fill="none" stroke="#ffffff" stroke-width="1.6"/>

        <!-- Tumbling Geometric Masonry Shards -->
        <rect x="40" y="164" width="16" height="12" transform="rotate(-28 48 170)" fill="#3b181c" stroke="#ff944d" stroke-width="1"/>
        <rect x="182" y="176" width="16" height="12" transform="rotate(34 190 182)" fill="#3b181c" stroke="#ff944d" stroke-width="1"/>
        <rect x="48" y="226" width="14" height="10" transform="rotate(18 55 231)" fill="#3b181c" stroke="#ff944d" stroke-width="1"/>

        <!-- Radiant White Dove (left) & Luminous Serpent (right) emerging above -->
        <path d="M 38,118 Q 56,96 78,112 Q 62,118 54,128 Z" fill="#ffffff" stroke="#ffe66b" stroke-width="1"/>
        <path d="M 164,116 C 178,100 192,124 204,104" fill="none" stroke="#75ffb8" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Fiery Mouth of Dis (Peh) belching flames at Base -->
        <path d="M 30,318 Q 74,264 120,292 Q 166,264 210,318 Z" fill="#c9241a" stroke="#ffd257" stroke-width="1.5"/>
        <path d="M 64,318 Q 120,276 176,318 Z" fill="#ff8f2e"/>
      </g>`;

    // XVII: THE STAR — Seven-pointed Star of Babalon pouring twin spiral streams of silver and rose starlight (Heh!)
    case 17:
      return `<g>
        <!-- Logarithmic Projective Spirals (Frieda Harris signature!) -->
        <circle cx="120" cy="112" r="56" fill="none" stroke="#8ce6ff" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.55"/>
        <circle cx="120" cy="112" r="78" fill="none" stroke="#f59ec4" stroke-width="0.8" opacity="0.38"/>

        <!-- Seven-Pointed Star of Babalon (Heptagram) at Zenith -->
        ${(() => {
          const cx = 120;
          const cy = 104;
          const r = 42;
          const pts: Array<[number, number]> = [];
          for (let i = 0; i < 7; i++) {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
          }
          // {7/3} acute heptagram
          const d = [0, 3, 6, 2, 5, 1, 4]
            .map((idx, k) => `${k === 0 ? 'M' : 'L'} ${pts[idx][0].toFixed(1)},${pts[idx][1].toFixed(1)}`)
            .join(' ') + ' Z';
          return `<path d="${d}" fill="rgba(140,230,255,0.22)" stroke="#e6faff" stroke-width="1.8"/>
                  <circle cx="${cx}" cy="${cy}" r="8" fill="#fff3b8"/>`;
        })()}

        <!-- Kneeling Geometric Star-Goddess Silhouette -->
        <polygon points="120,164 140,204 120,236 100,204" fill="#3a2c85" stroke="#f59ec4" stroke-width="1.5"/>
        <circle cx="120" cy="156" r="8" fill="#ffe6f0" stroke="#8ce6ff" stroke-width="1.2"/>

        <!-- Twin Spiral Streams: Silver-Cyan (left) & Rose-Gold Starlight (right) -->
        <path d="M 102,196 C 64,196 42,226 62,254 C 78,274 44,294 34,310" fill="none" stroke="#8ce6ff" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M 102,196 C 72,208 58,236 74,262 C 84,278 66,298 58,312" fill="none" stroke="#ffffff" stroke-width="1.3"/>
        <path d="M 138,196 C 176,196 198,226 178,254 C 162,274 196,294 206,310" fill="none" stroke="#f59ec4" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M 138,196 C 168,208 182,236 166,262 C 156,278 174,298 182,312" fill="none" stroke="#ffe599" stroke-width="1.3"/>

        <!-- Crystalline Pool & Starlit Roses below -->
        <ellipse cx="120" cy="304" rx="82" ry="14" fill="#182f5c" fill-opacity="0.7" stroke="#8ce6ff" stroke-width="1.2"/>
        <circle cx="120" cy="276" r="10" fill="#d94e88" fill-opacity="0.65" stroke="#ffd8e8" stroke-width="1.2"/>
      </g>`;

    // XVIII: THE MOON — Khephra midnight scarab pushing crimson sun between twin obsidian jackal-towers of Anubis
    case 18:
      return `<g>
        <!-- Twin Obsidian Jackal-Towers of Anubis -->
        <g fill="#120c1a" stroke="#c9506a" stroke-width="1.5">
          <polygon points="30,316 38,108 76,108 82,316"/>
          <polygon points="44,108 50,74 58,108"/>
          <polygon points="60,108 68,74 72,108"/>

          <polygon points="158,316 164,108 202,108 210,316"/>
          <polygon points="168,108 174,74 182,108"/>
          <polygon points="184,108 192,74 196,108"/>
        </g>

        <!-- Veiled Crimson Lunar-Solar Disc & Crescent Arcs -->
        <circle cx="120" cy="112" r="34" fill="#991a2e" stroke="#f090a4" stroke-width="1.8"/>
        <path d="M 100,88 A 28,28 0 1 0 144,132 A 22,22 0 1 1 100,88 Z" fill="#f5d5df" opacity="0.82"/>

        <!-- Descending Yod-Drops of Crimson Dew -->
        ${[[104, 162], [120, 174], [136, 162], [112, 192], [128, 192]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#e6394e"/>`)
          .join('')}

        <!-- Narrow Crimson-Gold Path between the Towers -->
        <polygon points="114,154 126,154 148,316 92,316" fill="#6e1326" fill-opacity="0.6" stroke="#d9687c" stroke-width="1"/>

        <!-- Khephra the Midnight Scarab pushing the Crimson Sun upward -->
        <g transform="translate(120,254)">
          <circle cx="0" cy="-30" r="14" fill="#c92238" stroke="#ffcf75" stroke-width="1.5"/>
          <ellipse cx="0" cy="4" rx="22" ry="28" fill="#182236" stroke="#85c4e0" stroke-width="1.6"/>
          <line x1="0" y1="-24" x2="0" y2="32" stroke="#85c4e0" stroke-width="1.3"/>
          <path d="M -20,-12 L -36,-24 M 20,-12 L 36,-24 M -22,6 L -38,6 M 22,6 L 38,6 M -18,22 L -34,34 M 18,22 L 34,34"
                stroke="#d994a8" stroke-width="1.6" stroke-linecap="round"/>
        </g>

        <!-- Blood-red Ripples of Toronno Midnight Water -->
        <path d="M 22,306 Q 70,294 120,306 Q 170,318 218,304" fill="none" stroke="#d92b42" stroke-width="2"/>
      </g>`;

    // XIX: THE SUN — Blazing twelve-rayed golden Rose-Sun over a green mound with twin winged emblems & zodiacal ring
    case 19:
      return `<g>
        <!-- Twelve-House Zodiacal Ring -->
        <circle cx="120" cy="144" r="76" fill="none" stroke="#ffd859" stroke-width="1.8"/>
        <circle cx="120" cy="144" r="62" fill="none" stroke="#ff9d2e" stroke-width="1.1"/>
        ${Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return `<line x1="${(120 + Math.cos(a) * 62).toFixed(1)}" y1="${(144 + Math.sin(a) * 62).toFixed(1)}" x2="${(120 + Math.cos(a) * 76).toFixed(1)}" y2="${(144 + Math.sin(a) * 76).toFixed(1)}" stroke="#ffd859" stroke-width="1"/>`;
        }).join('')}

        <!-- Blazing 12-Rayed Golden Rose-Sun -->
        <g transform="translate(120,144)">
          ${Array.from({ length: 12 }, (_, i) => {
            const deg = i * 30;
            return `<polygon points="0,-58 6,-28 -6,-28" transform="rotate(${deg})" fill="${i % 2 === 0 ? '#ffe56b' : '#ff9029'}" stroke="#fff5b8" stroke-width="0.7"/>`;
          }).join('')}
          <circle cx="0" cy="0" r="28" fill="#ffd24c" stroke="#fff7c2" stroke-width="2"/>
          <!-- Central Blooming Rose -->
          ${[0, 60, 120, 180, 240, 300]
            .map((d) => `<ellipse cx="0" cy="-11" rx="5.5" ry="10" transform="rotate(${d})" fill="#e84b2c" stroke="#ffe77a" stroke-width="0.9"/>`)
            .join('')}
          <circle cx="0" cy="0" r="6" fill="#fff7c2"/>
        </g>

        <!-- Verdant Green Mound & Art-Deco Crenellated Wall -->
        <path d="M 18,318 Q 120,224 222,318 Z" fill="#1d6b3f" stroke="#75e69e" stroke-width="1.6"/>
        <path d="M 52,276 L 68,276 L 68,268 L 84,268 L 84,276 L 104,276 L 104,268 L 136,268 L 136,276 L 156,276 L 156,268 L 172,268 L 172,276 L 188,276"
              fill="none" stroke="#ffd859" stroke-width="2"/>

        <!-- Twin Winged Emblems dancing in Joy above Mound -->
        <g transform="translate(88,248)">
          <path d="M -18,-8 Q -6,-20 0,-6 Q 6,-20 18,-8 Q 8,4 0,0 Q -8,4 -18,-8 Z" fill="#ffe57f"/>
          <circle cx="0" cy="-2" r="5" fill="#fff7cc"/>
        </g>
        <g transform="translate(152,248)">
          <path d="M -18,-8 Q -6,-20 0,-6 Q 6,-20 18,-8 Q 8,4 0,0 Q -8,4 -18,-8 Z" fill="#ffe57f"/>
          <circle cx="0" cy="-2" r="5" fill="#fff7cc"/>
        </g>
      </g>`;

    // XX: THE AEON — Arching starry body of Nuit over Winged Globe of Hadit and geometric Stele of Ra-Hoor-Khuit / Harpocrates
    case 20:
      return `<g>
        <!-- Arching Starry Body of Nuit across Firmament -->
        <path d="M 24,186 C 34,64 206,64 216,186 C 194,104 46,104 24,186 Z" fill="#182e7a" stroke="#8cc8ff" stroke-width="1.6"/>
        ${[[58, 98], [86, 82], [120, 74], [154, 82], [182, 98], [104, 96], [136, 96]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff3b2"/>`)
          .join('')}

        <!-- Blazing Winged Solar Globe of Hadit at Focal Center -->
        <g transform="translate(120,136)">
          <path d="M -16,0 C -48,-24 -76,-12 -86,4 C -62,14 -32,12 -16,6 Z" fill="#ff7338" stroke="#ffe066" stroke-width="1.2"/>
          <path d="M 16,0 C 48,-24 76,-12 86,4 C 62,14 32,12 16,6 Z" fill="#ff7338" stroke="#ffe066" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="16" fill="#ff3b24" stroke="#ffe678" stroke-width="2"/>
          <circle cx="0" cy="0" r="6" fill="#fff5b8"/>
        </g>

        <!-- Geometric Stele of Ra-Hoor-Khuit & Transparent Harpocrates -->
        <path d="M 86,274 L 86,196 A 34,34 0 0 1 154,196 L 154,274 Z" fill="#7a1618" fill-opacity="0.78" stroke="#ffd257" stroke-width="1.8"/>
        <polygon points="120,174 146,246 94,246" fill="rgba(255,210,87,0.22)" stroke="#ffe580" stroke-width="1.4"/>
        <!-- Harpocrates Silence Glyph (Finger to Lips / Solar Child) -->
        <circle cx="120" cy="204" r="10" fill="none" stroke="#99e6ff" stroke-width="1.6"/>
        <line x1="120" y1="214" x2="120" y2="254" stroke="#99e6ff" stroke-width="1.6"/>

        <!-- Flaming Three-Tongued Letter Shin (ש) cradling Horizon -->
        <path d="M 48,256 Q 52,306 120,308 Q 188,306 192,256" fill="none" stroke="#ff5e2b" stroke-width="4" stroke-linecap="round"/>
        <path d="M 120,308 L 120,264" stroke="#ff9d33" stroke-width="4" stroke-linecap="round"/>
        <circle cx="48" cy="252" r="5" fill="#ffe066"/>
        <circle cx="120" cy="260" r="5" fill="#ffe066"/>
        <circle cx="192" cy="252" r="5" fill="#ffe066"/>
      </g>`;

    // XXI: THE UNIVERSE — Cosmic Tau ellipse framed by four Kerubim corners, dancing figure holding spiral Eye of Horus over starlit Toronno grid
    case 21:
    default:
      return `<g>
        <!-- Starlit Isometric Grid of Toronno (Malkuth / Assiah matrix) -->
        <g stroke="#4ca8ff" stroke-width="0.7" opacity="0.34">
          ${Array.from({ length: 7 }, (_, i) => {
            const y = 248 + i * 11;
            return `<line x1="22" y1="${y}" x2="218" y2="${y}"/>`;
          }).join('')}
          ${Array.from({ length: 7 }, (_, i) => {
            const x = 34 + i * 28;
            return `<line x1="120" y1="218" x2="${x}" y2="320"/>`;
          }).join('')}
        </g>

        <!-- Four Kerubim Corner Medallions (Bull, Lion, Eagle, Man) -->
        <g font-family="Georgia, serif" font-size="13" fill="#ffe591" text-anchor="middle">
          <circle cx="44" cy="68" r="16" fill="#182b24" stroke="#e8c96b" stroke-width="1.4"/>
          <text x="44" y="73">♉︎</text>
          <circle cx="196" cy="68" r="16" fill="#3b161c" stroke="#e8c96b" stroke-width="1.4"/>
          <text x="196" y="73">♌︎</text>
          <circle cx="44" cy="292" r="16" fill="#13263d" stroke="#e8c96b" stroke-width="1.4"/>
          <text x="44" y="297">♏︎</text>
          <circle cx="196" cy="292" r="16" fill="#231c42" stroke="#e8c96b" stroke-width="1.4"/>
          <text x="196" y="297">♒︎</text>
        </g>

        <!-- Grand Cosmic Tau / Vesica Piscis Stardust Ellipse -->
        <ellipse cx="120" cy="176" rx="66" ry="96" fill="rgba(26,22,56,0.68)" stroke="#e8c96b" stroke-width="2.2"/>
        <ellipse cx="120" cy="176" rx="58" ry="88" fill="none" stroke="#85d4ff" stroke-width="1.4" stroke-dasharray="3 5"/>

        <!-- Dancing Maiden of the Universe holding Spiral Eye of Horus -->
        <g transform="translate(120,176)">
          <!-- Graceful geometric dancer -->
          <circle cx="0" cy="-42" r="9" fill="#ffe8b0" stroke="#e8c96b" stroke-width="1.3"/>
          <path d="M 0,-32 L 16,-4 L 0,22 L -16,-4 Z" fill="#2d4c85" stroke="#ffe591" stroke-width="1.4"/>
          <path d="M -28,-18 Q 0,-28 28,-10" fill="none" stroke="#ffe591" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M -6,22 L -18,52 M 6,22 L 18,46 L 4,56" fill="none" stroke="#ffe591" stroke-width="2.2" stroke-linecap="round"/>

          <!-- Spiral Eye of Horus (Wedjat) glowing at center -->
          <path d="M -24,-2 Q 0,-18 24,-2 Q 0,14 -24,-2 Z" fill="rgba(133,212,255,0.28)" stroke="#fff0a6" stroke-width="1.5"/>
          <circle cx="0" cy="-2" r="6" fill="#6bc4ff" stroke="#fff5c4" stroke-width="1.2"/>
          <path d="M 10,8 C 22,18 14,34 0,26" fill="none" stroke="#ffe591" stroke-width="1.8" stroke-linecap="round"/>
        </g>

        <!-- Cosmic Tau Cross Anchor below -->
        <path d="M 102,286 L 138,286 M 120,286 L 120,312" stroke="#e8c96b" stroke-width="2.2"/>
      </g>`;
  }
}

// ---------------------------------------------------------------------------
// MINOR ARCANA MOTIF PRIMITIVES (WANDS, CUPS, SWORDS, DISKS)
// ---------------------------------------------------------------------------

function renderWandGlyph(x: number, y: number, len: number, angleDeg: number, flame = true): string {
  const half = len / 2;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${angleDeg})">
    <line x1="0" y1="${half.toFixed(1)}" x2="0" y2="${(-half).toFixed(1)}" stroke="#e85b2c" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="0" y1="${half.toFixed(1)}" x2="0" y2="${(-half).toFixed(1)}" stroke="#ffd866" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Lotus / Dorje finial -->
    <polygon points="0,${(-half - 11).toFixed(1)} 7,${(-half + 1).toFixed(1)} 0,${(-half + 6).toFixed(1)} -7,${(-half + 1).toFixed(1)}" fill="#ffd257" stroke="#b8241c" stroke-width="0.9"/>
    ${flame ? `<path d="M 0,${(-half - 18).toFixed(1)} Q 7,${(-half - 10).toFixed(1)} 0,${(-half - 4).toFixed(1)} Q -7,${(-half - 10).toFixed(1)} 0,${(-half - 18).toFixed(1)} Z" fill="#fff099" opacity="0.92"/>` : ''}
    <circle cx="0" cy="${(half - 2).toFixed(1)}" r="3.4" fill="#ffd257"/>
  </g>`;
}

function renderCupGlyph(x: number, y: number, scale = 1, overflowing = true, tilted = 0): string {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${tilted}) scale(${scale})">
    ${overflowing ? `<path d="M -12,-14 Q 0,-28 12,-14" fill="none" stroke="#9eefff" stroke-width="2.2"/>
    <path d="M -16,-10 Q -20,2 -14,12 M 16,-10 Q 20,2 14,12" fill="none" stroke="#62d7f0" stroke-width="1.4" opacity="0.8"/>` : ''}
    <!-- Lotus bowl -->
    <path d="M -16,-12 L 16,-12 C 15,2 9,9 0,9 C -9,9 -15,2 -16,-12 Z" fill="#1d8ca3" stroke="#d4f6ff" stroke-width="1.6"/>
    <path d="M -11,-12 Q 0,-22 11,-12" fill="#f092b8" fill-opacity="0.72" stroke="#ffe599" stroke-width="0.9"/>
    <line x1="0" y1="9" x2="0" y2="20" stroke="#ffe07d" stroke-width="2.4"/>
    <ellipse cx="0" cy="21" rx="10" ry="3.2" fill="#d4b054" stroke="#fff0b2" stroke-width="1"/>
  </g>`;
}

function renderSwordGlyph(x: number, y: number, len: number, angleDeg: number, curved = false): string {
  const half = len / 2;
  const blade = curved
    ? `<path d="M 0,${(half - 14).toFixed(1)} Q 11,0 0,${(-half).toFixed(1)} Q 4,0 -3,${(half - 14).toFixed(1)} Z" fill="#dce8f8" stroke="#6c8cbf" stroke-width="1.1"/>`
    : `<polygon points="0,${(-half).toFixed(1)} 4.5,${(-half + 14).toFixed(1)} 3.2,${(half - 14).toFixed(1)} -3.2,${(half - 14).toFixed(1)} -4.5,${(-half + 14).toFixed(1)}" fill="#e3edf7" stroke="#6c8cbf" stroke-width="1"/>`;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${angleDeg})">
    ${blade}
    <line x1="0" y1="${(-half + 8).toFixed(1)}" x2="0" y2="${(half - 14).toFixed(1)}" stroke="#5c76a3" stroke-width="0.8"/>
    <!-- Thoth crescent crossguard -->
    <path d="M -13,${(half - 17).toFixed(1)} Q 0,${(half - 9).toFixed(1)} 13,${(half - 17).toFixed(1)}" fill="none" stroke="#e6c365" stroke-width="2.4"/>
    <line x1="0" y1="${(half - 14).toFixed(1)}" x2="0" y2="${(half + 2).toFixed(1)}" stroke="#c99c3b" stroke-width="2.8"/>
    <circle cx="0" cy="${(half + 4).toFixed(1)}" r="3.4" fill="#ffe07d"/>
  </g>`;
}

function renderDiskGlyph(x: number, y: number, r: number, accent = '#3ac47d', tarnished = false): string {
  const rim = tarnished ? '#9c7d48' : '#f2c95c';
  const body = tarnished ? '#243025' : '#164532';
  const rIn = r * 0.68;
  const tri1 = `${x},${y - rIn} ${x + rIn * 0.866},${y + rIn * 0.5} ${x - rIn * 0.866},${y + rIn * 0.5}`;
  const tri2 = `${x},${y + rIn} ${x + rIn * 0.866},${y - rIn * 0.5} ${x - rIn * 0.866},${y - rIn * 0.5}`;
  return `<g>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${body}" stroke="${rim}" stroke-width="2.1"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.82).toFixed(1)}" fill="none" stroke="${accent}" stroke-width="0.9" opacity="0.8"/>
    <polygon points="${tri1}" fill="none" stroke="${rim}" stroke-width="1"/>
    <polygon points="${tri2}" fill="none" stroke="${rim}" stroke-width="1"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="${rim}"/>
  </g>`;
}

function renderRose(cx: number, cy: number, r: number, color: string, shattered = false): string {
  const petals = [0, 72, 144, 216, 288]
    .map((deg, idx) => {
      const shift = shattered ? (idx % 2 === 0 ? 5 : -3) : 0;
      return `<ellipse cx="${shift}" cy="${(-r * 0.55).toFixed(1)}" rx="${(r * 0.38).toFixed(1)}" ry="${(r * 0.62).toFixed(1)}" transform="rotate(${deg + (shattered ? idx * 7 : 0)})" fill="${color}" stroke="#ffe599" stroke-width="0.9"/>`;
    })
    .join('');
  return `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">${petals}<circle cx="0" cy="0" r="${(r * 0.24).toFixed(1)}" fill="${shattered ? '#1b0d17' : '#ffe588'}"/></g>`;
}

// ---------------------------------------------------------------------------
// MINOR ARCANA PIP COMPOSITIONS (1..10) IN EXACT THOTH / QABALISTIC SYMMETRY
// ---------------------------------------------------------------------------

function renderMinorPips(suit: Exclude<TarotSuit, 'major'>, num: number, sephirahColor: string): string {
  // Subtle Sephirah Halo behind all pips
  const sephHalo = `<circle cx="120" cy="181" r="78" fill="none" stroke="${sephirahColor}" stroke-width="1" stroke-dasharray="4 4" opacity="0.36"/>`;

  // --- WANDS (1..10) ---
  if (suit === 'wands') {
    switch (num) {
      case 1: // Ace of Wands: blazing root torch with 10 Yod flames
        return `${sephHalo}
          ${Array.from({ length: 10 }, (_, i) => {
            const a = (i * Math.PI) / 5;
            return `<path d="M 120,181 Q ${(120 + Math.cos(a + 0.2) * 52).toFixed(1)},${(181 + Math.sin(a + 0.2) * 52).toFixed(1)} ${(120 + Math.cos(a) * 84).toFixed(1)},${(181 + Math.sin(a) * 84).toFixed(1)}" fill="none" stroke="#ff9436" stroke-width="2" opacity="0.72"/>
              <circle cx="${(120 + Math.cos(a) * 84).toFixed(1)}" cy="${(181 + Math.sin(a) * 84).toFixed(1)}" r="3.5" fill="#ffe57f"/>`;
          }).join('')}
          ${renderWandGlyph(120, 184, 178, 0, true)}`;
      case 2: // Dominion: Crossed Dorje wands over crimson sunburst
        return `${sephHalo}
          <circle cx="120" cy="181" r="44" fill="rgba(240,73,46,0.22)" stroke="#ffd257" stroke-width="1.4"/>
          ${renderWandGlyph(120, 181, 174, 38, true)}
          ${renderWandGlyph(120, 181, 174, -38, true)}`;
      case 3: // Virtue: Three golden lotus-tipped wands fanning in sunrise triad
        return `${sephHalo}
          <path d="M 46,248 A 74,74 0 0 1 194,248" fill="rgba(255,190,60,0.18)" stroke="#ffd257" stroke-width="1.4"/>
          ${renderWandGlyph(120, 182, 170, 0, true)}
          ${renderWandGlyph(120, 186, 164, -34, true)}
          ${renderWandGlyph(120, 186, 164, 34, true)}`;
      case 4: // Completion: Four wands crossing at flaming golden wheel
        return `${sephHalo}
          <circle cx="120" cy="181" r="42" fill="rgba(255,180,50,0.2)" stroke="#ffe066" stroke-width="2"/>
          ${renderWandGlyph(120, 181, 176, 45, true)}
          ${renderWandGlyph(120, 181, 176, -45, true)}
          ${renderWandGlyph(120, 181, 160, 0, true)}
          ${renderWandGlyph(120, 181, 150, 90, true)}
          <circle cx="120" cy="181" r="10" fill="#fff2a6"/>`;
      case 5: // Strife: Chief Adept wand crossed by 4 clashing wands + jagged sparks
        return `${sephHalo}
          <polyline points="42,96 78,136 62,150 94,180" fill="none" stroke="#ffe45e" stroke-width="1.6"/>
          <polyline points="198,266 162,226 178,212 146,182" fill="none" stroke="#ffe45e" stroke-width="1.6"/>
          ${renderWandGlyph(120, 181, 168, -42, false)}
          ${renderWandGlyph(120, 181, 168, 42, false)}
          ${renderWandGlyph(120, 181, 154, -20, false)}
          ${renderWandGlyph(120, 181, 154, 20, false)}
          ${renderWandGlyph(120, 181, 188, 0, true)}`;
      case 6: // Victory: Six harmonious crossed wands around radiant solar star
        return `${sephHalo}
          <circle cx="120" cy="181" r="32" fill="#ffd257" fill-opacity="0.28" stroke="#fff0a6" stroke-width="1.6"/>
          ${[-52, -26, 0, 26, 52, 90].map((a) => renderWandGlyph(120, 181, 166, a, true)).join('')}
          <circle cx="120" cy="181" r="9" fill="#fff5b8"/>`;
      case 7: // Valour: Defiant central club facing 6 angled wands
        return `${sephHalo}
          ${[-58, -38, -22, 22, 38, 58].map((a, i) => renderWandGlyph(120 + (i < 3 ? -12 : 12), 184, 146, a, false)).join('')}
          ${renderWandGlyph(120, 180, 194, 0, true)}`;
      case 8: // Swiftness: ICONIC THOTH 8 OF WANDS — 8 electric arrow-wands shooting across rainbow lightning!
        return `${sephHalo}
          <path d="M 32,276 Q 120,164 208,86" fill="none" stroke="#ff5e5e" stroke-width="4" opacity="0.45"/>
          <path d="M 38,284 Q 124,174 212,96" fill="none" stroke="#ffd859" stroke-width="4" opacity="0.45"/>
          <path d="M 44,292 Q 128,184 216,106" fill="none" stroke="#5ce1e6" stroke-width="4" opacity="0.45"/>
          ${Array.from({ length: 8 }, (_, i) => {
            const offset = (i - 3.5) * 18;
            return `<g transform="translate(${(120 + offset * 0.45).toFixed(1)},${(181 + offset * 0.65).toFixed(1)}) rotate(48)">
              <line x1="0" y1="68" x2="0" y2="-68" stroke="#ffe56b" stroke-width="2.4"/>
              <polygon points="0,-76 5,-64 -5,-64" fill="#ffffff"/>
              <polyline points="-4,56 0,66 4,56" fill="none" stroke="#ff6b35" stroke-width="1.6"/>
            </g>`;
          }).join('')}`;
      case 9: // Strength: Luminous central Moon-Sun arrow-wand backed by 8 golden arrows
        return `${sephHalo}
          <circle cx="120" cy="76" r="14" fill="#ffe57f" opacity="0.8"/>
          <path d="M 106,276 A 14,14 0 0 0 134,276 A 10,10 0 0 1 106,276 Z" fill="#d4ebff"/>
          ${[-44, -32, -20, -10, 10, 20, 32, 44].map((x) => renderWandGlyph(120 + x * 1.4, 184, 148, 0, false)).join('')}
          ${renderWandGlyph(120, 180, 184, 0, true)}`;
      case 10: // Oppression: Two heavy iron bars crushing 8 crossed burning wands
      default:
        return `${sephHalo}
          ${[-48, -32, -16, 16, 32, 48, -62, 62].map((a) => renderWandGlyph(120, 182, 154, a, false)).join('')}
          <line x1="88" y1="64" x2="88" y2="298" stroke="#421414" stroke-width="10" stroke-linecap="round"/>
          <line x1="88" y1="64" x2="88" y2="298" stroke="#ff5e3a" stroke-width="2"/>
          <line x1="152" y1="64" x2="152" y2="298" stroke="#421414" stroke-width="10" stroke-linecap="round"/>
          <line x1="152" y1="64" x2="152" y2="298" stroke="#ff5e3a" stroke-width="2"/>`;
    }
  }

  // --- CUPS (1..10) ---
  if (suit === 'cups') {
    const waterWaves = `<path d="M 18,284 Q 70,268 120,284 Q 170,300 222,282 L 222,324 L 18,324 Z" fill="#134e69" fill-opacity="0.6" stroke="#62d7f0" stroke-width="1.2"/>`;
    switch (num) {
      case 1: // Ace of Cups: Giant overflowing golden Lotus-Chalice with descending Dove ray
        return `${sephHalo}${waterWaves}
          <line x1="120" y1="44" x2="120" y2="146" stroke="#c8f4ff" stroke-width="3" opacity="0.72"/>
          <circle cx="120" cy="166" r="56" fill="rgba(92,225,230,0.16)" stroke="#9eefff" stroke-width="1.3"/>
          ${renderCupGlyph(120, 194, 2.2, true, 0)}`;
      case 2: // Love: Twin chalices beneath giant radiant lotus pouring twin streams
        return `${sephHalo}${waterWaves}
          ${renderRose(120, 98, 28, '#f08db4', false)}
          <path d="M 120,118 Q 84,154 76,188 M 120,118 Q 156,154 164,188" fill="none" stroke="#9eefff" stroke-width="2.6"/>
          ${renderCupGlyph(76, 212, 1.35, true, 0)}
          ${renderCupGlyph(164, 212, 1.35, true, 0)}`;
      case 3: // Abundance: Triangle of 3 overflowing chalices
        return `${sephHalo}${waterWaves}
          <path d="M 120,136 Q 86,178 72,212 M 120,136 Q 154,178 168,212" fill="none" stroke="#8ceeff" stroke-width="2.2"/>
          ${renderCupGlyph(120, 122, 1.25, true, 0)}
          ${renderCupGlyph(72, 224, 1.25, true, 0)}
          ${renderCupGlyph(168, 224, 1.25, true, 0)}`;
      case 4: // Luxury: Square of 4 chalices beneath towering lotus
        return `${sephHalo}${waterWaves}
          ${renderRose(120, 92, 22, '#f5a8c8', false)}
          ${renderCupGlyph(76, 152, 1.15, true, 0)}
          ${renderCupGlyph(164, 152, 1.15, true, 0)}
          ${renderCupGlyph(76, 232, 1.15, true, 0)}
          ${renderCupGlyph(164, 232, 1.15, true, 0)}`;
      case 5: // Disappointment: 5 overturned/dry chalices in inverted pentagram
        return `${sephHalo}${waterWaves}
          <polygon points="120,262 66,118 186,204 54,204 174,118" fill="none" stroke="#547a8c" stroke-width="1.2" opacity="0.6"/>
          ${[
            [72, 120, -24], [168, 120, 24], [58, 198, -32], [182, 198, 32], [120, 252, 180]
          ].map(([x, y, tilt]) => renderCupGlyph(x, y, 0.95, false, tilt)).join('')}`;
      case 6: // Pleasure: 6 chalices in 2 harmonious solar triads
        return `${sephHalo}${waterWaves}
          ${[
            [76, 108], [164, 108], [76, 180], [164, 180], [76, 250], [164, 250]
          ].map(([x, y]) => renderCupGlyph(x, y, 1.0, true, 0)).join('')}`;
      case 7: // Debauch: 7 chalices overflowing with green-violet venom
        return `${sephHalo}${waterWaves}
          ${[
            [76, 104], [164, 104], [120, 152], [62, 202], [178, 202], [86, 258], [154, 258]
          ]
            .map(
              ([x, y]) =>
                `<path d="M ${x - 8},${y - 12} Q ${x},${y - 26} ${x + 8},${y - 12}" fill="none" stroke="#8cf062" stroke-width="2.2"/>` +
                renderCupGlyph(x, y, 0.88, false, 0)
            )
            .join('')}`;
      case 8: // Indolence: 8 dim stagnant chalices under clouded sky
        return `${sephHalo}${waterWaves}
          <path d="M 32,76 Q 76,58 120,76 Q 164,58 208,76" fill="none" stroke="#628699" stroke-width="2.4" opacity="0.7"/>
          ${[
            [64, 114], [120, 114], [176, 114], [84, 182], [156, 182], [64, 248], [120, 248], [176, 248]
          ].map(([x, y]) => renderCupGlyph(x, y, 0.85, false, 0)).join('')}`;
      case 9: // Happiness: 9 radiant chalices in a 3x3 square overflowing with joy
        return `${sephHalo}${waterWaves}
          ${[108, 180, 252]
            .flatMap((y) => [66, 120, 174].map((x) => renderCupGlyph(x, y, 0.84, true, 0)))
            .join('')}`;
      case 10: // Satiety: 10 chalices arranged in Tree of Life geometry
      default:
        return `${sephHalo}${waterWaves}
          ${[
            [120, 74, 12],
            [170, 104, 0], [70, 104, 0],
            [170, 152, 0], [70, 152, 0],
            [120, 182, 0],
            [170, 214, 0], [70, 214, 0],
            [120, 244, 0],
            [120, 286, 0]
          ].map(([x, y, t]) => renderCupGlyph(x, y, 0.72, true, t)).join('')}`;
    }
  }

  // --- SWORDS (1..10) ---
  if (suit === 'swords') {
    switch (num) {
      case 1: // Ace of Swords: Vertical blade piercing 22-rayed golden Crown
        return `${sephHalo}
          <polygon points="74,116 88,88 104,108 120,82 136,108 152,88 166,116" fill="none" stroke="#ffd866" stroke-width="2.4"/>
          <ellipse cx="120" cy="120" rx="46" ry="9" fill="rgba(255,216,102,0.18)" stroke="#ffd866" stroke-width="1.6"/>
          ${renderSwordGlyph(120, 186, 206, 0, false)}`;
      case 2: // Peace: 2 crossed swords piercing a calm blue rose in pinwheel symmetry
        return `${sephHalo}
          <polygon points="120,96 204,181 120,266 36,181" fill="rgba(130,182,240,0.12)" stroke="#82b6f0" stroke-width="1.2"/>
          ${renderSwordGlyph(120, 181, 182, 45, false)}
          ${renderSwordGlyph(120, 181, 182, -45, false)}
          ${renderRose(120, 181, 22, '#4ea3e8', false)}`;
      case 3: // Sorrow: ICONIC THOTH 3 OF SWORDS — 1 great vertical sword + 2 curved blades piercing a SHATTERED crimson Rose!
        return `${sephHalo}
          <g stroke="#7c8db5" stroke-width="0.9" opacity="0.45">
            <line x1="28" y1="88" x2="212" y2="274"/>
            <line x1="212" y1="88" x2="28" y2="274"/>
          </g>
          ${renderRose(120, 181, 34, '#c9243b', true)}
          ${renderSwordGlyph(120, 181, 196, 0, false)}
          ${renderSwordGlyph(120, 181, 174, 42, true)}
          ${renderSwordGlyph(120, 181, 174, -42, true)}`;
      case 4: // Truce: 4 swords in St. Andrew's cross meeting at a 49-petalled Rose
        return `${sephHalo}
          ${renderSwordGlyph(76, 136, 102, 135, false)}
          ${renderSwordGlyph(164, 136, 102, -135, false)}
          ${renderSwordGlyph(76, 226, 102, 45, false)}
          ${renderSwordGlyph(164, 226, 102, -45, false)}
          ${renderRose(120, 181, 28, '#e87ca8', false)}`;
      case 5: // Defeat: 5 jagged blades forming inverted pentagram shattering a pale rose
        return `${sephHalo}
          <polygon points="120,266 64,116 188,204 52,204 176,116" fill="none" stroke="#9968b8" stroke-width="1.2" opacity="0.55"/>
          ${renderRose(120, 184, 24, '#7c6b94', true)}
          ${renderSwordGlyph(76, 128, 118, 152, true)}
          ${renderSwordGlyph(164, 128, 118, -152, true)}
          ${renderSwordGlyph(62, 204, 118, 76, true)}
          ${renderSwordGlyph(178, 204, 118, -76, true)}
          ${renderSwordGlyph(120, 238, 118, 180, false)}`;
      case 6: // Science: 6 swords meeting cleanly at a central Rosy Cross diamond crystal
        return `${sephHalo}
          <polygon points="120,86 196,181 120,276 44,181" fill="none" stroke="#a6d0ff" stroke-width="1.3"/>
          ${[0, 60, 120, 180, 240, 300]
            .map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              return renderSwordGlyph(120 + Math.cos(rad) * 52, 181 + Math.sin(rad) * 52, 92, deg + 180, false);
            })
            .join('')}
          ${renderRose(120, 181, 20, '#e35d7a', false)}`;
      case 7: // Futility: 1 towering central sword assailed by 6 curved smaller swords
        return `${sephHalo}
          ${[-54, -30, -14, 14, 30, 54]
            .map((deg, idx) => renderSwordGlyph(120 + (idx < 3 ? -34 : 34), 192 + (idx % 3 - 1) * 28, 104, deg, true))
            .join('')}
          ${renderSwordGlyph(120, 178, 204, 0, false)}`;
      case 8: // Interference: 2 tall vertical swords crossed by 6 curved sabers
        return `${sephHalo}
          ${[112, 181, 250].map((y) => renderSwordGlyph(120, y, 136, 78, true) + renderSwordGlyph(120, y, 136, -78, true)).join('')}
          ${renderSwordGlyph(92, 181, 198, 0, false)}
          ${renderSwordGlyph(148, 181, 198, 0, false)}`;
      case 9: // Cruelty: 9 jagged vertical blades pointing down dripping crimson
        return `${sephHalo}
          ${Array.from({ length: 9 }, (_, i) => {
            const x = 44 + i * 19;
            return (
              renderSwordGlyph(x, 168 + (i % 2) * 10, 164, 180, false) +
              `<circle cx="${x}" cy="${266 + (i % 3) * 10}" r="3" fill="#d92438"/>`
            );
          }).join('')}`;
      case 10: // Ruin: 10 snapping swords fanning into a shattered crimson solar heart
      default:
        return `${sephHalo}
          <circle cx="120" cy="184" r="24" fill="#8c1624" stroke="#ff6675" stroke-width="1.6" stroke-dasharray="4 3"/>
          ${[-72, -56, -40, -24, -8, 8, 24, 40, 56, 72]
            .map((deg) => renderSwordGlyph(120, 184, 176, deg, deg % 16 !== 0))
            .join('')}`;
    }
  }

  // --- DISKS (1..10) ---
  switch (num) {
    case 1: // Ace of Disks: Massive winged emerald-and-gold Rotating Disk
      return `${sephHalo}
        ${[0, 60, 120, 180, 240, 300]
          .map(
            (deg) =>
              `<path d="M 120,181 L 106,102 L 120,86 L 134,102 Z" transform="rotate(${deg} 120 181)" fill="#2a8f63" fill-opacity="0.45" stroke="#f2c95c" stroke-width="1.2"/>`
          )
          .join('')}
        ${renderDiskGlyph(120, 181, 56, '#52e096', false)}`;
    case 2: // Change: Twin spinning disks encircled by a green figure-8 Ouroboros serpent
      return `${sephHalo}
        <path d="M 120,181 C 176,126 176,84 120,84 C 64,84 64,126 120,181 C 176,236 176,278 120,278 C 64,278 64,236 120,181 Z"
              fill="none" stroke="#3ac47d" stroke-width="6.5"/>
        <path d="M 120,181 C 176,126 176,84 120,84 C 64,84 64,126 120,181 C 176,236 176,278 120,278 C 64,278 64,236 120,181 Z"
              fill="none" stroke="#ffe57f" stroke-width="1.2" stroke-dasharray="4 4"/>
        ${renderDiskGlyph(120, 130, 30, '#5ce09e', false)}
        ${renderDiskGlyph(120, 232, 30, '#ff8f42', false)}`;
    case 3: // Works: 3 disks at vertices of a golden Pyramid rising from waves
      return `${sephHalo}
        <polygon points="120,96 194,254 46,254" fill="rgba(230,186,76,0.16)" stroke="#f2c95c" stroke-width="2.2"/>
        ${renderDiskGlyph(120, 112, 26, '#52e096', false)}
        ${renderDiskGlyph(68, 240, 26, '#52e096', false)}
        ${renderDiskGlyph(172, 240, 26, '#52e096', false)}`;
    case 4: // Power: 4 fortress disks forming an impregnable Citadel Square
      return `${sephHalo}
        <rect x="64" y="122" width="112" height="118" fill="#1a2e22" fill-opacity="0.72" stroke="#f2c95c" stroke-width="2.6"/>
        <rect x="84" y="142" width="72" height="78" fill="none" stroke="#52e096" stroke-width="1.2"/>
        ${renderDiskGlyph(64, 122, 24, '#f2c95c', false)}
        ${renderDiskGlyph(176, 122, 24, '#f2c95c', false)}
        ${renderDiskGlyph(64, 240, 24, '#f2c95c', false)}
        ${renderDiskGlyph(176, 240, 24, '#f2c95c', false)}`;
    case 5: // Worry: 5 heavy leaden gear-disks in inverted pentagram
      return `${sephHalo}
        <polygon points="120,266 64,116 188,204 52,204 176,116" fill="none" stroke="#8c6d42" stroke-width="1.4" stroke-dasharray="3 3"/>
        ${[
          [72, 122], [168, 122], [58, 198], [182, 198], [120, 258]
        ].map(([x, y]) => renderDiskGlyph(x, y, 22, '#7d6b52', true)).join('')}`;
    case 6: // Success: 6 planetary disks orbiting central Rosy Cross sun
      return `${sephHalo}
        <circle cx="120" cy="181" r="64" fill="none" stroke="#f2c95c" stroke-width="1.2" opacity="0.6"/>
        ${[0, 60, 120, 180, 240, 300]
          .map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return renderDiskGlyph(120 + Math.cos(rad) * 64, 181 + Math.sin(rad) * 64, 20, '#52e096', false);
          })
          .join('')}
        ${renderRose(120, 181, 22, '#e34b5c', false)}`;
    case 7: // Failure: 7 tarnished disks in geomantic Rubeus drooping pattern
      return `${sephHalo}
        ${[
          [78, 104], [162, 104], [120, 152], [78, 202], [162, 202], [86, 258], [154, 258]
        ].map(([x, y]) => renderDiskGlyph(x, y, 20, '#856947', true)).join('')}`;
    case 8: // Prudence: 8 disks blossoming cleanly as geometric flowers on a symmetric Tree
      return `${sephHalo}
        <line x1="120" y1="296" x2="120" y2="86" stroke="#c99a42" stroke-width="3.2"/>
        <path d="M 120,256 Q 76,244 68,216 M 120,256 Q 164,244 172,216 M 120,194 Q 76,178 68,148 M 120,194 Q 164,178 172,148 M 120,136 Q 88,118 82,92 M 120,136 Q 152,118 158,92"
              fill="none" stroke="#52c985" stroke-width="2"/>
        ${[
          [82, 92], [158, 92], [68, 148], [172, 148], [68, 216], [172, 216], [96, 266], [144, 266]
        ].map(([x, y]) => renderDiskGlyph(x, y, 18, '#52e096', false)).join('')}`;
    case 9: // Gain: 9 gleaming disks in central triangle + two orbiting triads
      return `${sephHalo}
        <polygon points="120,126 168,218 72,218" fill="none" stroke="#ffd866" stroke-width="1.4"/>
        ${[
          [120, 126], [76, 208], [164, 208],
          [66, 98], [174, 98], [52, 156], [188, 156], [84, 266], [156, 266]
        ].map(([x, y], i) => renderDiskGlyph(x, y, i < 3 ? 21 : 17, '#52e096', false)).join('')}`;
    case 10: // Wealth: ICONIC THOTH 10 OF DISKS — Exact 10-Sephiroth Tree of Life Coins!
    default: {
      const nodes: Array<[number, number, number]> = [
        [120, 74, 17], // 1 Kether
        [174, 104, 17], // 2 Chokmah
        [66, 104, 17], // 3 Binah
        [174, 152, 17], // 4 Chesed
        [66, 152, 17], // 5 Geburah
        [120, 182, 20], // 6 Tiphareth
        [174, 216, 17], // 7 Netzach
        [66, 216, 17], // 8 Hod
        [120, 246, 17], // 9 Yesod
        [120, 290, 22] // 10 Malkuth (largest coin with Mercury)
      ];
      const edges: Array<[number, number]> = [
        [0, 1], [0, 2], [0, 5], [1, 2], [1, 3], [2, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
        [3, 6], [4, 7], [5, 6], [5, 7], [6, 7], [5, 8], [6, 8], [7, 8], [6, 9], [7, 9], [8, 9]
      ];
      return `${sephHalo}
        <g stroke="#d4af5e" stroke-width="1" opacity="0.55">
          ${edges.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"/>`).join('')}
        </g>
        ${nodes.map(([x, y, r]) => renderDiskGlyph(x, y, r, '#52e096', false)).join('')}
        <text x="120" y="295" text-anchor="middle" fill="#fff5c4" font-family="Georgia, serif" font-size="13" font-weight="bold">☿</text>`;
    }
  }
}

// ---------------------------------------------------------------------------
// MINOR ARCANA COURT CARD HERALDRY (11=KNIGHT, 12=QUEEN, 13=PRINCE, 14=PRINCESS)
// ---------------------------------------------------------------------------

function renderMinorCourt(suit: Exclude<TarotSuit, 'major'>, rankNum: number): string {
  const pal = SUIT_PALETTES[suit];
  const weapon =
    suit === 'wands'
      ? renderWandGlyph(164, 158, 124, 22, true)
      : suit === 'cups'
        ? renderCupGlyph(164, 154, 1.35, true, 0)
        : suit === 'swords'
          ? renderSwordGlyph(164, 156, 132, 24, false)
          : renderDiskGlyph(164, 158, 28, pal.secondary, false);

  // 11: KNIGHT (Fire of Element) — Leaping Steed Crest & Fiery Winged Plume
  if (rankNum === 11) {
    return `<g>
      <!-- Blazing Elemental Aura -->
      <polygon points="120,56 202,188 38,188" fill="${pal.primary}" fill-opacity="0.18" stroke="${pal.secondary}" stroke-width="1.3"/>
      <!-- Fiery Winged Helm Plume -->
      <path d="M 118,88 C 86,52 54,68 48,96 C 72,88 94,96 112,110 Z" fill="${pal.primary}" stroke="${pal.secondary}" stroke-width="1.3"/>
      <path d="M 122,88 C 154,52 186,68 192,96 C 168,88 146,96 128,110 Z" fill="${pal.primary}" stroke="${pal.secondary}" stroke-width="1.3"/>
      <polygon points="120,86 138,114 120,136 102,114" fill="#181224" stroke="#ffe07d" stroke-width="1.6"/>

      <!-- Leaping Geometric Charger / Steed Crest -->
      <path d="M 44,296 L 68,214 L 106,184 L 146,192 L 166,168 L 194,186 L 178,224 L 192,296 L 148,266 L 94,268 Z"
            fill="${suit === 'cups' ? '#dceeff' : '#181421'}" fill-opacity="0.88" stroke="${pal.secondary}" stroke-width="1.8"/>
      <circle cx="164" cy="186" r="3" fill="#ffe678"/>
      <!-- Heraldic Elemental Shield -->
      <path d="M 68,180 L 122,180 L 122,226 Q 95,252 68,226 Z" fill="${pal.bgMid}" stroke="#ffd866" stroke-width="1.6"/>
      ${renderElementTriangleSVG(pal.element, 95, 210, 24, '#ffe588')}
      ${weapon}
    </g>`;
  }

  // 12: QUEEN (Water of Element) — Enthroned Crowned Silhouette & Elemental Canopy
  if (rankNum === 12) {
    return `<g>
      <!-- Ornate Art-Deco Throne Canopy -->
      <path d="M 42,308 L 42,112 Q 120,54 198,112 L 198,308 Z" fill="${pal.bgMid}" fill-opacity="0.58" stroke="${pal.secondary}" stroke-width="1.8"/>
      <path d="M 56,308 L 56,120 Q 120,72 184,120 L 184,308" fill="none" stroke="#ffd866" stroke-width="1" stroke-dasharray="4 3"/>

      <!-- Regal Crowned Silhouette -->
      <polygon points="94,116 102,90 112,108 120,82 128,108 138,90 146,116" fill="#ffd866" stroke="#fff3b8" stroke-width="1"/>
      <circle cx="120" cy="134" r="15" fill="#181226" stroke="${pal.secondary}" stroke-width="1.5"/>
      <path d="M 80,294 L 98,160 L 142,160 L 160,294 Z" fill="${pal.primary}" fill-opacity="0.45" stroke="#ffe07d" stroke-width="1.6"/>

      <!-- Elemental Totem Emblem at Base -->
      <circle cx="80" cy="248" r="22" fill="#141020" stroke="${pal.secondary}" stroke-width="1.4"/>
      ${renderElementTriangleSVG(pal.element, 80, 248, 18, pal.secondary)}
      ${weapon}
    </g>`;
  }

  // 13: PRINCE (Air of Element) — Geometric Chariot Crest & Wheeled Canopy
  if (rankNum === 13) {
    return `<g>
      <!-- Airy Geometric Radiance -->
      <polygon points="120,56 196,132 196,246 120,308 44,246 44,132" fill="${pal.bgMid}" fill-opacity="0.48" stroke="${pal.secondary}" stroke-width="1.4"/>

      <!-- Prince Crowned Crest & Chariot Body -->
      <polygon points="98,104 120,74 142,104 120,126" fill="${pal.primary}" stroke="#ffe680" stroke-width="1.6"/>
      <rect x="64" y="138" width="112" height="82" rx="6" fill="#161326" fill-opacity="0.86" stroke="#ffd866" stroke-width="1.8"/>
      ${renderElementTriangleSVG(pal.element, 102, 179, 28, pal.secondary)}

      <!-- Twin Spinning Chariot Wheels -->
      ${[74, 166]
        .map(
          (wx) => `<g transform="translate(${wx},258)">
            <circle cx="0" cy="0" r="24" fill="#140f1e" stroke="#ffd866" stroke-width="2.2"/>
            <line x1="-22" y1="0" x2="22" y2="0" stroke="${pal.secondary}" stroke-width="1.3"/>
            <line x1="0" y1="-22" x2="0" y2="22" stroke="${pal.secondary}" stroke-width="1.3"/>
            <line x1="-15" y1="-15" x2="15" y2="15" stroke="${pal.secondary}" stroke-width="1"/>
            <line x1="15" y1="-15" x2="-15" y2="15" stroke="${pal.secondary}" stroke-width="1"/>
            <circle cx="0" cy="0" r="5" fill="#fff0a6"/>
          </g>`
        )
        .join('')}
      ${weapon}
    </g>`;
  }

  // 14: PRINCESS (Earth of Element) — Sacred Altar & Elemental Ram/Lotus/Earth Crest
  return `<g>
    <!-- Grounded Earth Diamond & Altar -->
    <polygon points="120,66 192,164 120,256 48,164" fill="${pal.primary}" fill-opacity="0.2" stroke="${pal.secondary}" stroke-width="1.5"/>

    <!-- Sacred Stepped Temple Altar -->
    <rect x="52" y="246" width="136" height="58" fill="#181220" stroke="#ffd866" stroke-width="1.8"/>
    <rect x="68" y="232" width="104" height="16" fill="${pal.bgMid}" stroke="${pal.secondary}" stroke-width="1.4"/>
    <path d="M 62,232 Q 52,212 68,214 M 178,232 Q 188,212 172,214" fill="none" stroke="#ffd866" stroke-width="2.4"/>

    <!-- Princess Crest & Elemental Offering above Altar -->
    <circle cx="104" cy="148" r="30" fill="#161426" fill-opacity="0.82" stroke="#ffe07d" stroke-width="1.7"/>
    ${renderElementTriangleSVG(pal.element, 104, 148, 28, pal.secondary)}
    <circle cx="120" cy="274" r="14" fill="${pal.bgMid}" stroke="#ffe07d" stroke-width="1.4"/>
    ${renderElementTriangleSVG('earth', 120, 274, 13, '#ffe07d')}
    ${weapon}
  </g>`;
}

// ---------------------------------------------------------------------------
// MAIN EXPORT 1: renderTarotCardSVG (Illuminated Art-Deco Hermetic Plates)
// ---------------------------------------------------------------------------

function renderCardStarfield(seed: number, accent: string): string {
  const stars: string[] = [];
  for (let i = 0; i < 22; i++) {
    const sx = 24 + (((seed * 41 + i * 73) % 192) + 192) % 192;
    const sy = 56 + (((seed * 29 + i * 97) % 256) + 256) % 256;
    const r = i % 5 === 0 ? 1.45 : i % 2 === 0 ? 0.95 : 0.6;
    const op = i % 5 === 0 ? 0.72 : 0.38;
    if (i % 7 === 0) {
      stars.push(
        `<g opacity="${op}" stroke="${accent}" stroke-width="0.65"><line x1="${sx - 3}" y1="${sy}" x2="${sx + 3}" y2="${sy}"/><line x1="${sx}" y1="${sy - 3}" x2="${sx}" y2="${sy + 3}"/></g>`
      );
    } else {
      stars.push(`<circle cx="${sx}" cy="${sy}" r="${r}" fill="${accent}" opacity="${op}"/>`);
    }
  }
  return `<g class="card-starfield">${stars.join('')}</g>`;
}

export function renderTarotCardSVG(
  card: TarotCard,
  unlocked: boolean,
  compact = false
): string {
  const uid = `tc_${sanitizeId(card.id)}_${unlocked ? 'u' : 'l'}_${compact ? 'c' : 'f'}`;

  if (!unlocked) {
    return renderLockedCardSVG(card, uid, compact);
  }

  const isMajor = card.kind === 'major' || card.suit === 'major';
  const sephInfo = card.sephirah ? SEPHIROTH[card.sephirah] : null;
  const sephColor = sephInfo ? sephInfo.color : '#e3c072';
  const qPath = isMajor ? getQabalahPathByCardId(card.id) : null;

  const bgTop = isMajor
    ? (MAJOR_PALETTES[card.number] ?? MAJOR_PALETTES[0]).bgTop
    : SUIT_PALETTES[card.suit as Exclude<TarotSuit, 'major'>].bgTop;
  const bgMid = isMajor
    ? (MAJOR_PALETTES[card.number] ?? MAJOR_PALETTES[0]).bgMid
    : SUIT_PALETTES[card.suit as Exclude<TarotSuit, 'major'>].bgMid;
  const bgBot = isMajor
    ? (MAJOR_PALETTES[card.number] ?? MAJOR_PALETTES[0]).bgBot
    : SUIT_PALETTES[card.suit as Exclude<TarotSuit, 'major'>].bgBot;
  const rayColor = isMajor
    ? (MAJOR_PALETTES[card.number] ?? MAJOR_PALETTES[0]).ray
    : SUIT_PALETTES[card.suit as Exclude<TarotSuit, 'major'>].ray;
  const accentColor = isMajor
    ? (MAJOR_PALETTES[card.number] ?? MAJOR_PALETTES[0]).accent
    : SUIT_PALETTES[card.suit as Exclude<TarotSuit, 'major'>].secondary;

  const rankText = escapeXml(card.romanOrRank.toUpperCase());
  const titleRaw = card.title.toUpperCase();
  const titleText = escapeXml(titleRaw);
  const titleFontSize =
    titleRaw.length > 18 ? 10.2 : titleRaw.length > 14 ? 11.8 : compact ? 13.5 : 13;

  const subtitleRaw = card.subtitle || card.astrology;
  const subtitleText = escapeXml(
    subtitleRaw.length > 30 ? `${subtitleRaw.slice(0, 29)}…` : subtitleRaw
  );
  const astroGlyphs = escapeXml(extractAstroGlyphs(card.astrology));

  // Hermetic Qabalah correspondence micro-ribbon inside top of art window
  let qabalahRibbonText = '';
  if (qPath) {
    const fromName = SEPHIROTH[qPath.from].name.toUpperCase();
    const toName = SEPHIROTH[qPath.to].name.toUpperCase();
    qabalahRibbonText = `PATH ${qPath.pathNumber} · ${qPath.hebrewName.toUpperCase()} (${qPath.gematria}) · ${toName} → ${fromName}`;
  } else if (sephInfo) {
    const worldLabel = card.world ? QABALISTIC_WORLDS[card.world].name.split(' ')[0].toUpperCase() : sephInfo.world.toUpperCase();
    qabalahRibbonText = `SEPHIRAH ${SEPHIRAH_ROMAN[sephInfo.id]} · ${sephInfo.name.toUpperCase()} · ${worldLabel}`;
  } else if (card.world) {
    qabalahRibbonText = `${QABALISTIC_WORLDS[card.world].name.split(' ')[0].toUpperCase()} · ${QABALISTIC_WORLDS[card.world].courtRank.toUpperCase()}`;
  }

  // Top-left corner medallion: Hebrew letter seal (Major) or Sephirah Roman orb / Element triangle (Minor)
  let topLeftBadge = '';
  if (isMajor && card.hebrewLetter) {
    const hebrewChar = card.hebrewLetter.trim().charAt(0);
    topLeftBadge = `
      <circle cx="27" cy="23" r="10.5" fill="#181024" stroke="url(#${uid}_gold)" stroke-width="1.15"/>
      <text x="27" y="28" text-anchor="middle" fill="#f7de96" font-family="Georgia, serif" font-size="13.5" font-weight="bold">${escapeXml(hebrewChar)}</text>`;
  } else if (!isMajor) {
    const suitPal = SUIT_PALETTES[card.suit as Exclude<TarotSuit, 'major'>];
    topLeftBadge = card.sephirah
      ? `<circle cx="27" cy="23" r="10.5" fill="#161022" stroke="${sephColor}" stroke-width="1.3" opacity="0.92"/>
         <text x="27" y="27" text-anchor="middle" fill="${sephColor}" font-family="Georgia, serif" font-size="9.5" font-weight="bold">${SEPHIRAH_ROMAN[card.sephirah]}</text>`
      : `<circle cx="27" cy="23" r="10.5" fill="#161022" stroke="${suitPal.secondary}" stroke-width="1.05" opacity="0.88"/>
         ${renderElementTriangleSVG(suitPal.element, 27, 23, 11, suitPal.secondary)}`;
  }

  // Central symbolic artwork
  let innerArt = '';
  if (isMajor) {
    innerArt = renderMajorArt(card.number, uid);
  } else {
    const minorSuit = card.suit as Exclude<TarotSuit, 'major'>;
    innerArt =
      card.number >= 11
        ? renderMinorCourt(minorSuit, card.number)
        : renderMinorPips(minorSuit, card.number, sephColor);
  }

  const seed = card.number * 13 + card.suit.charCodeAt(0);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 380" class="tarot-svg tarot-unlocked tarot-suit-${escapeXml(card.suit)}" role="img" aria-label="${escapeXml(card.romanOrRank)} ${escapeXml(card.title)}">
  <defs>
    <linearGradient id="${uid}_frame" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1b1426"/>
      <stop offset="45%" stop-color="#0d0914"/>
      <stop offset="100%" stop-color="#1f162a"/>
    </linearGradient>
    <linearGradient id="${uid}_artbg" x1="0" y1="0" x2="0.45" y2="1">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="50%" stop-color="${bgMid}"/>
      <stop offset="100%" stop-color="${bgBot}"/>
    </linearGradient>
    <radialGradient id="${uid}_glow" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.34"/>
      <stop offset="46%" stop-color="${rayColor}" stop-opacity="0.18"/>
      <stop offset="82%" stop-color="${sephColor}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#050308" stop-opacity="0.42"/>
    </radialGradient>
    <linearGradient id="${uid}_sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff4cc" stop-opacity="0.11"/>
      <stop offset="35%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="68%" stop-color="#f2cf7e" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="${uid}_gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9e7630"/>
      <stop offset="28%" stop-color="#fae199"/>
      <stop offset="52%" stop-color="#c99b40"/>
      <stop offset="78%" stop-color="#f7da88"/>
      <stop offset="100%" stop-color="#8c6726"/>
    </linearGradient>
    <clipPath id="${uid}_clip">
      <rect x="18" y="38" width="204" height="286" rx="5"/>
    </clipPath>
  </defs>

  <!-- Outer Obsidian & Hammered Gold Art-Deco Frame -->
  <rect x="2" y="2" width="236" height="376" rx="12" fill="url(#${uid}_frame)" stroke="url(#${uid}_gold)" stroke-width="2.4"/>
  <rect x="7" y="7" width="226" height="366" rx="9" fill="none" stroke="url(#${uid}_gold)" stroke-width="0.9" opacity="0.78"/>
  <rect x="12" y="12" width="216" height="356" rx="6" fill="none" stroke="#c89f4e" stroke-width="0.45" stroke-dasharray="2 3" opacity="0.45"/>

  <!-- Top Header Bar: Medallion Glyphs + Roman Numeral / Rank -->
  ${topLeftBadge}
  <rect x="52" y="13" width="136" height="20" rx="10" fill="#120d1c" stroke="url(#${uid}_gold)" stroke-width="0.9" opacity="0.9"/>
  <text x="120" y="27" text-anchor="middle" fill="#faebb8" font-family="Georgia, 'Times New Roman', serif" font-size="${rankText.length > 5 ? 11 : 14}" font-weight="bold" letter-spacing="2.4">${rankText}</text>
  <circle cx="213" cy="23" r="10.5" fill="#181024" stroke="url(#${uid}_gold)" stroke-width="1.15"/>
  <text x="213" y="27.5" text-anchor="middle" fill="#f7de96" font-family="Georgia, serif" font-size="12.5">${astroGlyphs}</text>

  <!-- Inner Illuminated Artwork Window -->
  <rect x="18" y="38" width="204" height="286" rx="5" fill="url(#${uid}_artbg)"/>
  <g clip-path="url(#${uid}_clip)">
    <rect x="18" y="38" width="204" height="286" fill="url(#${uid}_glow)"/>
    ${renderCardStarfield(seed, accentColor)}
    ${renderProjectiveGeometry(rayColor, seed)}
    <!-- Subtle Gothic Cathedral Lancet Arch framing the artwork -->
    <path d="M 24,322 L 24,116 Q 24,52 120,44 Q 216,52 216,116 L 216,322" fill="none" stroke="url(#${uid}_gold)" stroke-width="0.9" opacity="0.42"/>
    <path d="M 30,322 L 30,122 Q 30,62 120,52 Q 210,62 210,122 L 210,322" fill="none" stroke="${accentColor}" stroke-width="0.45" stroke-dasharray="3 4" opacity="0.32"/>
    ${innerArt}
    <!-- Gold-foil atmospheric sheen -->
    <rect x="18" y="38" width="204" height="286" fill="url(#${uid}_sheen)"/>
    ${
      !compact && qabalahRibbonText
        ? `<rect x="24" y="42" width="192" height="14" rx="3" fill="#0d0815" fill-opacity="0.72" stroke="url(#${uid}_gold)" stroke-width="0.55" opacity="0.92"/>
           <text x="120" y="51.6" text-anchor="middle" fill="#ebd292" font-family="Georgia, serif" font-size="6.4" letter-spacing="0.9">${escapeXml(qabalahRibbonText)}</text>`
        : ''
    }
  </g>

  <!-- Double Stepped Art-Deco Window Filigree & Astrolabe Corners -->
  <rect x="18" y="38" width="204" height="286" rx="5" fill="none" stroke="url(#${uid}_gold)" stroke-width="1.8"/>
  <rect x="22" y="42" width="196" height="278" rx="3" fill="none" stroke="#f0d27e" stroke-width="0.65" opacity="0.6"/>
  <g fill="url(#${uid}_gold)">
    <polygon points="18,38 31,38 18,51"/>
    <polygon points="222,38 209,38 222,51"/>
    <polygon points="18,324 31,324 18,311"/>
    <polygon points="222,324 209,324 222,311"/>
  </g>
  <g fill="#120c1c">
    <circle cx="22.5" cy="42.5" r="1.6"/>
    <circle cx="217.5" cy="42.5" r="1.6"/>
    <circle cx="22.5" cy="319.5" r="1.6"/>
    <circle cx="217.5" cy="319.5" r="1.6"/>
  </g>

  <!-- Bottom Thoth Nameplate Cartouche -->
  <rect x="18" y="329" width="204" height="38" rx="5" fill="#100b18" stroke="url(#${uid}_gold)" stroke-width="1.45"/>
  <line x1="28" y1="333" x2="212" y2="333" stroke="#e8c874" stroke-width="0.45" opacity="0.45"/>
  <text x="120" y="${compact ? 353 : 347}" text-anchor="middle" fill="#fce7aa" font-family="Georgia, 'Times New Roman', serif" font-size="${titleFontSize}" font-weight="bold" letter-spacing="1.6">${titleText}</text>
  ${
    !compact
      ? `<text x="120" y="361" text-anchor="middle" fill="#c7ad78" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="8.4" letter-spacing="0.5">${subtitleText}</text>`
      : ''
  }
</svg>`;
}

// ---------------------------------------------------------------------------
// MAIN EXPORT 2: renderTreeOfLifeSVG
// Interactive 10 Sephiroth + 22 Paths Hermetic Qabalah Diagram
// Supports progressive mystery unfolding (veiling unreached upper spheres!)
// ---------------------------------------------------------------------------

export interface TreeOfLifeRenderOptions {
  progressiveFog?: boolean;
  nextMajorCardId?: string | null;
  selectedSephirah?: SephirahId | null;
  showLightningFlash?: boolean;
}

function findCollectedMinorId(
  collectedIds: Set<string>,
  suit: Exclude<TarotSuit, 'major'>,
  sephirah: SephirahId
): string | null {
  const candidates = [
    `${suit}_${sephirah}`,
    `minor_${suit}_${sephirah}`,
    ...(sephirah === 1 ? [`${suit}_ace`, `minor_${suit}_ace`] : [])
  ];
  for (const id of candidates) {
    if (collectedIds.has(id)) return id;
  }
  return null;
}

export function renderTreeOfLifeSVG(
  collectedIds: Set<string>,
  selectedCardId: string | null = null,
  options: TreeOfLifeRenderOptions = {}
): string {
  const progressiveFog = Boolean(options.progressiveFog);
  const nextMajorCardId = options.nextMajorCardId ?? null;
  const selectedSephirah = options.selectedSephirah ?? null;
  const showLightningFlash = options.showLightningFlash !== false;

  const mapX = (treeX: number) => 22 + (treeX / 100) * 316;
  const mapY = (treeY: number) => 42 + (treeY / 100) * 476;

  const sephIds: SephirahId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const minorSuits: Array<{
    suit: Exclude<TarotSuit, 'major'>;
    color: string;
    dx: number;
    dy: number;
  }> = [
    { suit: 'wands', color: '#f0492e', dx: -20, dy: -16 },
    { suit: 'cups', color: '#3cc7db', dx: 20, dy: -16 },
    { suit: 'swords', color: '#d4e2f7', dx: -20, dy: 16 },
    { suit: 'disks', color: '#45cf86', dx: 20, dy: 16 }
  ];

  // Determine which Sephiroth have been touched/revealed in progressive mode
  const revealedSephiroth = new Set<SephirahId>([10]); // Malkuth (Toronno street level) is always grounded
  if (!progressiveFog) {
    for (const id of sephIds) revealedSephiroth.add(id);
  } else {
    for (const p of QABALAH_PATHS) {
      if (collectedIds.has(p.cardId) || p.cardId === nextMajorCardId) {
        revealedSephiroth.add(p.from);
        revealedSephiroth.add(p.to);
      }
    }
    for (const id of sephIds) {
      for (const ms of minorSuits) {
        if (findCollectedMinorId(collectedIds, ms.suit, id)) {
          revealedSephiroth.add(id);
        }
      }
    }
  }

  let collectedPathsCount = 0;
  let collectedSparksCount = 0;

  // Optional subtle Lightning Flash (Flaming Sword) zigzag 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10
  const lightningPts = sephIds
    .map((id) => `${mapX(SEPHIROTH[id].treeX).toFixed(1)},${mapY(SEPHIROTH[id].treeY).toFixed(1)}`)
    .join(' ');

  // Render the 22 Major Arcana Paths
  const pathsSvg = QABALAH_PATHS.map((p) => {
    const a = SEPHIROTH[p.from];
    const b = SEPHIROTH[p.to];
    const x1 = mapX(a.treeX);
    const y1 = mapY(a.treeY);
    const x2 = mapX(b.treeX);
    const y2 = mapY(b.treeY);
    const t = p.labelT ?? 0.5;
    const mx = x1 + (x2 - x1) * t;
    const my = y1 + (y2 - y1) * t;

    const isCollected = collectedIds.has(p.cardId);
    if (isCollected) collectedPathsCount++;
    const isNextActive = nextMajorCardId === p.cardId && !isCollected;
    const isSelected = selectedCardId === p.cardId;
    const isVisiblePath = !progressiveFog || isCollected || isNextActive || isSelected;

    if (!isVisiblePath) {
      // Veiled future path: faint dotted starlight thread, no title/Hebrew spoiler!
      return `<g class="tree-path is-veiled" data-path-number="${p.pathNumber}">
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#2c243b" stroke-width="0.9" stroke-dasharray="2 5" opacity="0.45"/>
      </g>`;
    }

    const strokeColor = isSelected ? '#fff2a6' : isNextActive ? '#f2c14e' : isCollected ? p.color : '#443859';
    const badgeFill = isSelected ? '#4f3b14' : isNextActive ? '#33240d' : isCollected ? '#1d1630' : '#120e1c';
    const badgeStroke = isSelected ? '#fff4b8' : isNextActive ? '#f7d572' : isCollected ? p.color : '#52466b';
    const textFill = isSelected ? '#ffffff' : isNextActive ? '#ffe799' : isCollected ? '#f7e5b0' : '#73658c';
    const glyphLabel = isCollected || !progressiveFog ? p.hebrew : '✦';
    const tooltip = isCollected || !progressiveFog
      ? `Path ${p.pathNumber} · ${p.roman} ${p.title} (${p.hebrewName} ${p.hebrew} = ${p.gematria}) · ${p.intelligence}`
      : `Active Path ${p.pathNumber} · Unbound`;

    return `<g class="tree-path ${isCollected ? 'is-collected' : 'is-locked'} ${isSelected ? 'is-selected' : ''} ${isNextActive ? 'is-next' : ''}" data-card-id="${p.cardId}" data-path-number="${p.pathNumber}" style="cursor:pointer">
      <title>${escapeXml(tooltip)}</title>
      <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="transparent" stroke-width="15"/>
      ${
        isCollected || isSelected || isNextActive
          ? `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeColor}" stroke-width="${isSelected ? 8 : isNextActive ? 6.5 : 5.2}" opacity="${isNextActive ? 0.34 : 0.28}" stroke-linecap="round"/>`
          : ''
      }
      <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeColor}" stroke-width="${isSelected ? 3 : isCollected ? 2.2 : isNextActive ? 2 : 1.2}" ${isCollected || isSelected ? '' : 'stroke-dasharray="4 3"'} stroke-linecap="round"/>
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${isSelected ? 10.5 : isNextActive ? 9.5 : 8.4}" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="${isSelected || isNextActive ? 1.8 : 1.15}"/>
      <text x="${mx.toFixed(1)}" y="${(my + 3.6).toFixed(1)}" text-anchor="middle" fill="${textFill}" font-family="Georgia, serif" font-size="10.5" font-weight="${isCollected || isSelected || isNextActive ? 'bold' : 'normal'}">${escapeXml(glyphLabel)}</text>
    </g>`;
  }).join('\n');

  // Render the 10 Sephiroth Orbs + 4 Suit Jewels per Sephirah
  const sephirothSvg = sephIds
    .map((id) => {
      const info = SEPHIROTH[id];
      const cx = mapX(info.treeX);
      const cy = mapY(info.treeY);
      const isRevealed = revealedSephiroth.has(id);

      let litCount = 0;
      let firstCollectedMinor: string | null = null;
      let hasSelectedMinor = false;

      const jewels = minorSuits
        .map((ms) => {
          const foundId = findCollectedMinorId(collectedIds, ms.suit, id);
          const cardId = foundId ?? `${ms.suit}_${id}`;
          const isLit = foundId !== null;
          const isJewelSelected = selectedCardId === cardId;
          if (isLit) {
            litCount++;
            collectedSparksCount++;
            if (!firstCollectedMinor) firstCollectedMinor = cardId;
          }
          if (isJewelSelected) hasSelectedMinor = true;
          if (!isRevealed && !isLit) return '';
          if (progressiveFog && !isLit) {
            return `<circle cx="${(cx + ms.dx).toFixed(1)}" cy="${(cy + ms.dy).toFixed(1)}" r="2.8" fill="#130e1f" stroke="#423659" stroke-width="0.8" opacity="0.65"/>`;
          }
          return `<g class="tree-suit-jewel ${isLit ? 'is-collected' : 'is-locked'} ${isJewelSelected ? 'is-selected' : ''}" data-sephirah="${id}" data-card-id="${cardId}" style="cursor:pointer">
            <title>${escapeXml(info.name)} · ${escapeXml(ms.suit.toUpperCase())} ${id}</title>
            <circle cx="${(cx + ms.dx).toFixed(1)}" cy="${(cy + ms.dy).toFixed(1)}" r="${isJewelSelected ? 6 : 4.4}" fill="${isLit ? ms.color : '#161124'}" stroke="${isJewelSelected ? '#fff5b8' : isLit ? '#fff2cc' : '#574a70'}" stroke-width="${isJewelSelected ? 1.6 : 1}"/>
          </g>`;
        })
        .join('');

      if (!isRevealed) {
        return `<g class="tree-sephirah is-veiled" data-sephirah="${id}">
          <title>Veiled Sephirah — Ascend higher along the Path to illuminate</title>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="15.5" fill="#0d0917" stroke="#362c4d" stroke-width="1" stroke-dasharray="2 3" opacity="0.72"/>
          <text x="${cx.toFixed(1)}" y="${(cy + 4).toFixed(1)}" text-anchor="middle" fill="#4f4369" font-family="Georgia, serif" font-size="11">?</text>
        </g>`;
      }

      const primaryCardId =
        hasSelectedMinor && selectedCardId
          ? selectedCardId
          : firstCollectedMinor ?? `wands_${id}`;

      const isFullyLit = litCount === 4;
      const isSephSelected = selectedSephirah === id || hasSelectedMinor;
      const orbFillOpacity = litCount === 0 ? 0.28 : 0.4 + litCount * 0.14;
      const labelOffsetY = id === 1 ? -26 : id === 10 ? 33 : 30;

      return `<g class="tree-sephirah ${litCount > 0 ? 'is-lit' : 'is-dim'} ${isSephSelected ? 'is-selected' : ''}" data-sephirah="${id}" data-card-id="${primaryCardId}" style="cursor:pointer">
        <title>${id}. ${escapeXml(info.name)} (${escapeXml(info.meaning)}) · ${escapeXml(info.divineName)} · ${escapeXml(info.planet)}</title>
        ${
          litCount > 0 || isSephSelected
            ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isFullyLit || isSephSelected ? 29 : 24.5}" fill="${info.color}" opacity="${isFullyLit || isSephSelected ? 0.26 : 0.14}"/>`
            : ''
        }
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="20" fill="#120d1d" stroke="${isSephSelected ? '#fff4b8' : isFullyLit ? '#ffe07d' : info.color}" stroke-width="${isSephSelected ? 2.6 : isFullyLit ? 2.2 : 1.55}"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="16.8" fill="${info.color}" fill-opacity="${orbFillOpacity.toFixed(2)}"/>
        <text x="${cx.toFixed(1)}" y="${(cy - 1.5).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="11" font-weight="bold">${SEPHIRAH_ROMAN[id]}</text>
        <text x="${cx.toFixed(1)}" y="${(cy + 10.5).toFixed(1)}" text-anchor="middle" fill="#f7e5b0" font-family="Georgia, serif" font-size="8.6">${escapeXml(info.hebrew)}</text>
        <text x="${cx.toFixed(1)}" y="${(cy + labelOffsetY).toFixed(1)}" text-anchor="middle" fill="${isSephSelected ? '#fff2b8' : '#ead7a4'}" font-family="Georgia, 'Times New Roman', serif" font-size="8.6" letter-spacing="0.9">${escapeXml(info.name.toUpperCase())}</text>
        ${jewels}
      </g>`;
    })
    .join('\n');

  const pillarLeft = mapX(22);
  const pillarCenter = mapX(50);
  const pillarRight = mapX(78);
  const abyssY = (mapY(22) + mapY(39)) / 2;
  const parokethY = (mapY(51) + mapY(64)) / 2;
  const assiahY = (mapY(76) + mapY(91)) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 600" class="tree-of-life-svg" role="img" aria-label="Hermetic Qabalah Tree of Life">
  <defs>
    <radialGradient id="tol_bg_glow" cx="50%" cy="48%" r="56%">
      <stop offset="0%" stop-color="#3a2459" stop-opacity="0.4"/>
      <stop offset="58%" stop-color="#171026" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#09060f" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="tol_gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9e7a38"/>
      <stop offset="50%" stop-color="#f5d988"/>
      <stop offset="100%" stop-color="#876326"/>
    </linearGradient>
  </defs>

  <!-- Midnight Grimoire Plate -->
  <rect x="2" y="2" width="356" height="596" rx="12" fill="url(#tol_bg_glow)" stroke="url(#tol_gold)" stroke-width="1.9"/>
  <rect x="8" y="8" width="344" height="584" rx="8" fill="none" stroke="url(#tol_gold)" stroke-width="0.7" opacity="0.52"/>

  <!-- Four Qabalistic Worlds Subtle Atmospheric Bands -->
  <rect x="12" y="42" width="336" height="${(abyssY - 42).toFixed(1)}" fill="#522638" opacity="0.09"/>
  <rect x="12" y="${abyssY.toFixed(1)}" width="336" height="${(parokethY - abyssY).toFixed(1)}" fill="#264069" opacity="0.1"/>
  <rect x="12" y="${parokethY.toFixed(1)}" width="336" height="${(assiahY - parokethY).toFixed(1)}" fill="#4c336e" opacity="0.1"/>
  <rect x="12" y="${assiahY.toFixed(1)}" width="336" height="${(538 - assiahY).toFixed(1)}" fill="#4f291c" opacity="0.12"/>
  <g fill="#8c7aa8" font-family="Georgia, serif" font-size="6.6" letter-spacing="1.5" opacity="0.7">
    <text x="18" y="72">ATZILUTH</text>
    <text x="18" y="${(abyssY + 14).toFixed(1)}">BRIAH</text>
    <text x="18" y="${(parokethY + 14).toFixed(1)}">YETZIRAH</text>
    <text x="18" y="${(assiahY + 14).toFixed(1)}">ASSIAH</text>
  </g>

  <!-- Three Veils of Negative Existence above Kether -->
  <g fill="none" stroke="#c8a866" stroke-width="0.65" opacity="${!progressiveFog || revealedSephiroth.has(1) ? 0.45 : 0.16}">
    <path d="M 102,42 Q 180,14 258,42"/>
    <path d="M 86,50 Q 180,18 274,50"/>
    <path d="M 72,58 Q 180,24 288,58"/>
  </g>
  <text x="180" y="22" text-anchor="middle" fill="#a68d5c" font-family="Georgia, serif" font-size="6.6" letter-spacing="2.2" opacity="${!progressiveFog || revealedSephiroth.has(1) ? 0.78 : 0.35}">AIN · AIN SOPH · AIN SOPH AUR</text>

  <!-- Three Pillars Guide Lines -->
  <g stroke="#6b598a" stroke-width="0.85" opacity="0.28">
    <line x1="${pillarLeft.toFixed(1)}" y1="44" x2="${pillarLeft.toFixed(1)}" y2="526"/>
    <line x1="${pillarCenter.toFixed(1)}" y1="36" x2="${pillarCenter.toFixed(1)}" y2="534"/>
    <line x1="${pillarRight.toFixed(1)}" y1="44" x2="${pillarRight.toFixed(1)}" y2="526"/>
  </g>
  <g fill="#7d6c99" font-family="Georgia, serif" font-size="7" letter-spacing="1.6" text-anchor="middle">
    <text x="${pillarLeft.toFixed(1)}" y="39">BOAZ · SEVERITY</text>
    <text x="${pillarRight.toFixed(1)}" y="39">JACHIN · MERCY</text>
  </g>

  <!-- Lightning Flash (Flaming Sword) Filament -->
  ${
    showLightningFlash && !progressiveFog
      ? `<polyline points="${lightningPts}" fill="none" stroke="#ffe180" stroke-width="1.05" stroke-dasharray="2 6" opacity="0.28"/>`
      : ''
  }

  <!-- The Abyss & Veil of Paroketh + Ghostly Da'ath -->
  <line x1="24" y1="${abyssY.toFixed(1)}" x2="336" y2="${abyssY.toFixed(1)}" stroke="#9973c9" stroke-width="0.9" stroke-dasharray="4 5" opacity="0.45"/>
  <text x="332" y="${(abyssY - 4).toFixed(1)}" text-anchor="end" fill="#8b73ad" font-family="Georgia, serif" font-style="italic" font-size="7.4">The Abyss (Da’ath)</text>
  <circle cx="${pillarCenter.toFixed(1)}" cy="${abyssY.toFixed(1)}" r="12" fill="none" stroke="#8b73ad" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.48"/>

  <line x1="24" y1="${parokethY.toFixed(1)}" x2="336" y2="${parokethY.toFixed(1)}" stroke="#7ea8d9" stroke-width="0.9" stroke-dasharray="3 5" opacity="0.4"/>
  <text x="332" y="${(parokethY - 4).toFixed(1)}" text-anchor="end" fill="#7c96bd" font-family="Georgia, serif" font-style="italic" font-size="7.4">Veil of Paroketh</text>

  <!-- 22 Major Arcana Paths (Click to Inspect) -->
  <g class="tree-paths-layer">
    ${pathsSvg}
  </g>

  <!-- 10 Sephiroth & 40 Minor Arcana Jewels (Click to Inspect) -->
  <g class="tree-sephiroth-layer">
    ${sephirothSvg}
  </g>

  <!-- Bottom Legend & Illumination Progress -->
  <line x1="24" y1="548" x2="336" y2="548" stroke="#665380" stroke-width="0.8" opacity="0.6"/>
  <text x="180" y="564" text-anchor="middle" fill="#e6ca80" font-family="Georgia, serif" font-size="9.2" letter-spacing="1.3">PATHS ${collectedPathsCount}/22 · SEPHIROTH SPARKS ${collectedSparksCount}/40 · TOTAL ${collectedIds.size}/78</text>
  <g font-family="Georgia, serif" font-size="7.8" fill="#a898bf">
    <circle cx="56" cy="579" r="3" fill="#f0492e"/><text x="63" y="582">Wands</text>
    <circle cx="120" cy="579" r="3" fill="#3cc7db"/><text x="127" y="582">Cups</text>
    <circle cx="182" cy="579" r="3" fill="#d4e2f7"/><text x="189" y="582">Swords</text>
    <circle cx="254" cy="579" r="3" fill="#45cf86"/><text x="261" y="582">Disks</text>
  </g>
</svg>`;
}
