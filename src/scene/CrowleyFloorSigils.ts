import * as THREE from 'three';

export const CROWLEY_FLOOR_SIGIL_SIZE = 512;

export type CrowleyFloorSigilId =
  | 'unicursal_hexagram'
  | 'babalon_heptagram'
  | 'abrahadabra_square'
  | 'rose_cross_lamen'
  | 'star_ruby_seal'
  | 'triangle_of_art'
  | 'tree_of_life_floor'
  | 'saturn_kamea'
  | 'sol_kamea_hexagram'
  | 'geomantic_shield'
  | 'winged_disk_hadit'
  | 'enochian_sigillum_dei';

export interface CrowleyFloorSigilMeta {
  id: CrowleyFloorSigilId;
  name: string;
  sourceWork: string;
  tradition: string;
  defaultColorHex: string;
  description: string;
}

export const CROWLEY_FLOOR_SIGIL_CATALOG: readonly CrowleyFloorSigilMeta[] = [
  {
    id: 'unicursal_hexagram',
    name: 'Unicursal Hexagram of Thelema',
    sourceWork: 'Liber V vel Reguli & The Book of Thoth',
    tradition: 'Thelema / A∴A∴',
    defaultColorHex: '#f2c45a',
    description:
      'Continuous six-segment unicursal hexagram (0→2→4→1→5→3→0) uniting the six planetary rays with the central five-petalled Rose of Thelema, 93, and A∴A∴ proportions.'
  },
  {
    id: 'babalon_heptagram',
    name: 'Great Seal of the A∴A∴ (Star of Babalon)',
    sourceWork: 'Liber 418 (The Vision and the Voice) & The Equinox I:1',
    tradition: 'Thelema / A∴A∴',
    defaultColorHex: '#e65264',
    description:
      'Acute {7/3} seven-pointed Star of Babalon framed by the seven-compartment B·A·B·A·L·O·N outer ring, inner S·I·G·I·L·L·V·M annulus, and 156 core.'
  },
  {
    id: 'abrahadabra_square',
    name: 'Abramelin ABRAHADABRA Talismanic Square',
    sourceWork: 'Liber AL vel Legis III:47 & Liber V vel Reguli',
    tradition: 'Thelema / Abramelin Qabalah',
    defaultColorHex: '#efb84e',
    description:
      'Eleven-by-eleven Abramelin letter matrix centered upon the cross of ABRAHADABRA (418), uniting the 5=6 Pentagram and Hexagram keys.'
  },
  {
    id: 'rose_cross_lamen',
    name: 'Hermetic Rose Cross Lamen',
    sourceWork: 'The Equinox I:3 (Ritual of the Rose Cross) & Liber O',
    tradition: 'Hermetic Order of the Golden Dawn / Thelema',
    defaultColorHex: '#e68974',
    description:
      'Equal-armed Rosicrucian cross with I·N·R·I corner rays and concentric 22-petal Hebrew Rose: 3 Mothers (א מ ש), 7 Doubles (ב ג ד כ פ ר ת), and 12 Simples.'
  },
  {
    id: 'star_ruby_seal',
    name: 'Liber XXV (The Star Ruby) Pentagram Seal',
    sourceWork: 'Liber XXV — The Star Ruby (The Book of Lies, Ch. 25)',
    tradition: 'Thelema',
    defaultColorHex: '#df4f62',
    description:
      'Thelemic pentagram seal guarded at the four quarters by ΘΗΡΙΟΝ, ΝΥΙΤ, ΒΑΒΑΛΟΝ, and ΗΑΔΙΤ around the central ΑΠΟ ΠΑΝΤΟΣ ΚΑΚΟΔΑΙΜΟΝΟΣ banishing ring.'
  },
  {
    id: 'triangle_of_art',
    name: 'Goetic & 10th Aethyr ZAX Triangle of Art',
    sourceWork: 'The Book of the Goetia (ed. Crowley, 1904) & Liber 418 (ZAX)',
    tradition: 'Solomonic Goetia / Enochian',
    defaultColorHex: '#d9a44a',
    description:
      'Equilateral Solomonic Triangle of Manifestation bordered by MIKAEL, ANAPHAXETON, and PRIMEUMATON enclosing the dark scrying mirror of the 10th Aethyr.'
  },
  {
    id: 'tree_of_life_floor',
    name: 'Ten Sephiroth & Lightning Flash Floor Blueprint',
    sourceWork: 'Liber 777 vel Prolegomena Symbolica',
    tradition: 'Hermetic Qabalah / Thelema',
    defaultColorHex: '#f4cc66',
    description:
      'Architectural floor plan of the 10 Sephiroth (plus invisible Daath), all 22 Kircher paths, the Three Pillars, and the descending Flaming Sword zigzag.'
  },
  {
    id: 'saturn_kamea',
    name: 'Planetary Kamea of Saturn & Sigil of Zazel / Agiel',
    sourceWork: 'Liber 777 & Agrippa, De Occulta Philosophia II:22',
    tradition: 'Hermetic Planetary Magick',
    defaultColorHex: '#9fb3d6',
    description:
      'Authentic 3×3 Saturnian Magic Square (4-9-2 / 3-5-7 / 8-1-6, line sum 15, total 45) overlaid with the ceremonial Kamea traces of Zazel and Agiel.'
  },
  {
    id: 'sol_kamea_hexagram',
    name: 'Invoking Hexagram of Sol & Sigil of Sorath (666)',
    sourceWork: 'Liber O vel Manus et Sagittae & Liber 777 (Kamea of Sol)',
    tradition: 'Golden Dawn / Thelema',
    defaultColorHex: '#f7be42',
    description:
      'Planetary Hexagram of Sol with the six outer planetary vertices, central solar disk ☉, Solar Kamea keys (6·36·111·666), and geometric seal of Sorath.'
  },
  {
    id: 'geomantic_shield',
    name: 'Sixteen-House Geomantic Shield Chart',
    sourceWork: 'A Handbook of Geomancy (The Equinox I:2 / Liber XCVI)',
    tradition: 'Hermetic / Crowleyan Geomancy',
    defaultColorHex: '#dab46c',
    description:
      'Heraldic 16-house Geomantic Shield displaying 4 Mothers, 4 transposed Daughters, 4 Nephews, 2 Witnesses, Judge, and Reconciler with exact parity dot-patterns.'
  },
  {
    id: 'winged_disk_hadit',
    name: 'Stele of Revealing Winged Solar Disk of Hadit',
    sourceWork: 'Stele 666 (Stele of Ankh-af-na-Khonsu) & Liber AL vel Legis',
    tradition: 'Thelema / Egyptian Hermeticism',
    defaultColorHex: '#f0b646',
    description:
      'Geometric Egyptian winged solar globe of Hadit flanked by twin uraei cobras bearing ankhs, sweeping tri-tier architectural feathers, and Nuit star-arch.'
  },
  {
    id: 'enochian_sigillum_dei',
    name: 'Sigillum Dei Aemeth (Dee & Liber Chanokh Plate)',
    sourceWork: 'Liber Chanokh (The Equinox I:7) & John Dee, Liber Mysteriorum',
    tradition: 'Enochian Magick / Thelema',
    defaultColorHex: '#ebd07c',
    description:
      'Concentric sacred geometry of the Seal of the Truth of God: 40-compartment outer letter ring, outer heptagon, {7/2} heptagram, inner heptagon, and core pentagram.'
  }
] as const;

const CATALOG_BY_ID = new Map<CrowleyFloorSigilId, CrowleyFloorSigilMeta>(
  CROWLEY_FLOOR_SIGIL_CATALOG.map((entry) => [entry.id, entry])
);

const canvasCache = new Map<string, HTMLCanvasElement>();
const textureCache = new Map<string, THREE.CanvasTexture>();

const SIZE = CROWLEY_FLOOR_SIGIL_SIZE;
const CX = SIZE / 2;
const CY = SIZE / 2;
const TAU = Math.PI * 2;

export function getCrowleyFloorSigilMeta(sigilId: CrowleyFloorSigilId): CrowleyFloorSigilMeta {
  const found = CATALOG_BY_ID.get(sigilId);
  if (!found) {
    return CROWLEY_FLOOR_SIGIL_CATALOG[0];
  }
  return found;
}

export function getCrowleyFloorSigilIdByIndex(index: number): CrowleyFloorSigilId {
  const len = CROWLEY_FLOOR_SIGIL_CATALOG.length;
  const safe = Number.isFinite(index) ? Math.trunc(index) : 0;
  const normalized = ((safe % len) + len) % len;
  return CROWLEY_FLOOR_SIGIL_CATALOG[normalized].id;
}

export function clearCrowleyFloorSigilCache(): void {
  canvasCache.clear();
  textureCache.clear();
}

function withAlpha(colorHex: string, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  const cleaned = colorHex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) {
    const r = parseInt(cleaned.slice(1, 3), 16);
    const g = parseInt(cleaned.slice(3, 5), 16);
    const b = parseInt(cleaned.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${clamped.toFixed(3)})`;
  }
  if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
    const r = parseInt(cleaned[1] + cleaned[1], 16);
    const g = parseInt(cleaned[2] + cleaned[2], 16);
    const b = parseInt(cleaned[3] + cleaned[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${clamped.toFixed(3)})`;
  }
  return cleaned;
}

function safeEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rotation: number,
  startAngle: number,
  endAngle: number
): void {
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, rx, ry, rotation, startAngle, endAngle);
  } else {
    ctx.arc(x, y, Math.max(rx, ry), startAngle, endAngle);
  }
}

function safeSetLineDash(ctx: CanvasRenderingContext2D, segments: number[]): void {
  if (typeof ctx.setLineDash === 'function') {
    ctx.setLineDash(segments);
  }
}

function setInkStyle(
  ctx: CanvasRenderingContext2D,
  color: string,
  lineWidth: number,
  shadowBlur = 5,
  alpha = 1
): void {
  const strokeColor = alpha < 1 ? withAlpha(color, alpha) : color;
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = color;
  ctx.shadowBlur = shadowBlur;
}

function strokeCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.stroke();
}

function fillCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.fill();
}

function getPolygonVertices(
  cx: number,
  cy: number,
  r: number,
  sides: number,
  startAngle = -Math.PI / 2
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const a = startAngle + (i * TAU) / sides;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function traceClosedPoints(ctx: CanvasRenderingContext2D, pts: [number, number][]): void {
  if (pts.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
}

function drawStarPolygon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  points: number,
  step: number,
  startAngle = -Math.PI / 2
): [number, number][] {
  const verts = getPolygonVertices(cx, cy, r, points, startAngle);
  ctx.beginPath();
  for (let i = 0; i <= points; i++) {
    const idx = (i * step) % points;
    const [x, y] = verts[idx];
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  return verts;
}

function drawRadialTicks(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  count: number,
  startAngle = -Math.PI / 2
): void {
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const a = startAngle + (i * TAU) / count;
    ctx.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
    ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
  }
  ctx.stroke();
}

function drawRingCharacters(
  ctx: CanvasRenderingContext2D,
  chars: readonly string[],
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  stepAngle: number,
  font: string,
  color: string,
  radialOrient = true
): void {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 2.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < chars.length; i++) {
    const a = startAngle + i * stepAngle;
    const x = cx + Math.cos(a) * radius;
    const y = cy + Math.sin(a) * radius;
    ctx.save();
    ctx.translate(x, y);
    if (radialOrient) {
      ctx.rotate(a + Math.PI / 2);
    }
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  centerAngle: number,
  angularSpan: number,
  font: string,
  color: string,
  bottomReadable = false
): void {
  const chars = Array.from(text);
  if (chars.length === 0) return;
  const step = chars.length > 1 ? angularSpan / (chars.length - 1) : 0;
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 2.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < chars.length; i++) {
    const offset = -angularSpan / 2 + i * step;
    const a = bottomReadable ? centerAngle - offset : centerAngle + offset;
    const x = cx + Math.cos(a) * radius;
    const y = cy + Math.sin(a) * radius;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(bottomReadable ? a - Math.PI / 2 : a + Math.PI / 2);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawTextAlongSegment(
  ctx: CanvasRenderingContext2D,
  text: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  normalOffset: number,
  font: string,
  color: string,
  flip = false
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const mx = (x1 + x2) * 0.5 + nx * normalOffset;
  const my = (y1 + y2) * 0.5 + ny * normalOffset;
  const angle = Math.atan2(dy, dx) + (flip ? Math.PI : 0);

  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(angle);
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function drawFivePetalledRose(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string
): void {
  ctx.save();
  // Soft translucent rose backing
  ctx.fillStyle = withAlpha(color, 0.12);
  ctx.shadowBlur = 0;
  fillCircle(ctx, cx, cy, radius * 0.92);

  // Outer 5 overlapping rose petals
  setInkStyle(ctx, color, 2.0, 4, 0.96);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 5;
    const aL = a - 0.52;
    const aR = a + 0.52;
    const tipX = cx + Math.cos(a) * radius;
    const tipY = cy + Math.sin(a) * radius;
    const baseR = radius * 0.28;
    const bx1 = cx + Math.cos(aL) * baseR;
    const by1 = cy + Math.sin(aL) * baseR;
    const bx2 = cx + Math.cos(aR) * baseR;
    const by2 = cy + Math.sin(aR) * baseR;
    const c1x = cx + Math.cos(a - 0.48) * (radius * 0.98);
    const c1y = cy + Math.sin(a - 0.48) * (radius * 0.98);
    const c2x = cx + Math.cos(a + 0.48) * (radius * 0.98);
    const c2y = cy + Math.sin(a + 0.48) * (radius * 0.98);

    ctx.beginPath();
    ctx.moveTo(bx1, by1);
    ctx.quadraticCurveTo(c1x, c1y, tipX, tipY);
    ctx.quadraticCurveTo(c2x, c2y, bx2, by2);
    ctx.stroke();

    // Inner petal fold hairline
    ctx.save();
    setInkStyle(ctx, color, 1.0, 2, 0.65);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (radius * 0.34), cy + Math.sin(a) * (radius * 0.34));
    ctx.lineTo(cx + Math.cos(a) * (radius * 0.78), cy + Math.sin(a) * (radius * 0.78));
    ctx.stroke();
    ctx.restore();
  }

  // Inner 5-petal corolla rotated 36 deg
  setInkStyle(ctx, color, 1.4, 3, 0.88);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + Math.PI / 5 + (i * TAU) / 5;
    const rIn = radius * 0.52;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a - 0.45) * (rIn * 0.35), cy + Math.sin(a - 0.45) * (rIn * 0.35));
    ctx.quadraticCurveTo(
      cx + Math.cos(a) * (rIn * 1.15),
      cy + Math.sin(a) * (rIn * 1.15),
      cx + Math.cos(a + 0.45) * (rIn * 0.35),
      cy + Math.sin(a + 0.45) * (rIn * 0.35)
    );
    ctx.stroke();
  }

  // Central solar point of the Rose
  setInkStyle(ctx, color, 1.8, 5, 1);
  strokeCircle(ctx, cx, cy, radius * 0.22);
  fillCircle(ctx, cx, cy, radius * 0.09);
  ctx.restore();
}

function drawSmallPentagram(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
  upright = true
): void {
  ctx.save();
  setInkStyle(ctx, color, 1.25, 2, 0.9);
  strokeCircle(ctx, cx, cy, r * 1.18);
  drawStarPolygon(ctx, cx, cy, r, 5, 2, upright ? -Math.PI / 2 : Math.PI / 2);
  ctx.restore();
}

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r * 0.24, cy - r * 0.24);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx + r * 0.24, cy + r * 0.24);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r * 0.24, cy + r * 0.24);
  ctx.lineTo(cx - r, cy);
  ctx.lineTo(cx - r * 0.24, cy - r * 0.24);
  ctx.closePath();
  ctx.fill();
}

function drawAnkh(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  color: string
): void {
  ctx.save();
  setInkStyle(ctx, color, 1.5, 2, 0.92);
  ctx.beginPath();
  safeEllipse(ctx, cx, cy - 5 * scale, 3.6 * scale, 5.2 * scale, 0, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + 12 * scale);
  ctx.moveTo(cx - 5.5 * scale, cy + 3.2 * scale);
  ctx.lineTo(cx + 5.5 * scale, cy + 3.2 * scale);
  ctx.stroke();
  ctx.restore();
}

function drawOuterPlateFrame(
  ctx: CanvasRenderingContext2D,
  color: string,
  rOuter = 240,
  rInner = 228,
  ticks = 72
): void {
  setInkStyle(ctx, color, 2.4, 6, 0.92);
  strokeCircle(ctx, CX, CY, rOuter);
  setInkStyle(ctx, color, 1.2, 3, 0.72);
  strokeCircle(ctx, CX, CY, rInner);
  if (ticks > 0) {
    setInkStyle(ctx, color, 0.85, 1.5, 0.45);
    drawRadialTicks(ctx, CX, CY, rInner, rOuter, ticks);
  }
}

/* ============================================================================
 * 1. UNICURSAL HEXAGRAM OF THELEMA (Liber Reguli)
 * Exact continuous 6-segment path 0 -> 2 -> 4 -> 1 -> 5 -> 3 -> 0
 * Vertex map (ensuring authentic bilateral & vertical symmetry):
 *   0: Top (-90 deg), 1: Bottom (+90 deg), 2: Lower-Right (+30 deg),
 *   3: Lower-Left (+150 deg), 4: Upper-Left (-150 deg), 5: Upper-Right (-30 deg)
 * ========================================================================== */
function drawUnicursalHexagram(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 240, 224, 60);
  setInkStyle(ctx, color, 1.0, 2, 0.5);
  strokeCircle(ctx, CX, CY, 194);

  const R = 186;
  const deg = (d: number): [number, number] => {
    const a = (d * Math.PI) / 180;
    return [CX + Math.cos(a) * R, CY + Math.sin(a) * R];
  };

  // Indexed so exact path 0 -> 2 -> 4 -> 1 -> 5 -> 3 -> 0 yields Crowley's symmetric Unicursal Hexagram
  // Liber O / 777 Sephirotic planetary corners: Top=Saturn, UR=Jupiter, LR=Venus, Bottom=Luna, LL=Mercury, UL=Mars
  const vertices: [number, number][] = [
    deg(-90),  // 0: Top (Saturn)
    deg(90),   // 1: Bottom (Luna)
    deg(30),   // 2: Lower-Right (Venus)
    deg(150),  // 3: Lower-Left (Mercury)
    deg(-150), // 4: Upper-Left (Mars)
    deg(-30)   // 5: Upper-Right (Jupiter)
  ];
  const pathOrder = [0, 2, 4, 1, 5, 3, 0];

  // Faint construction hexagon connecting outer tips
  setInkStyle(ctx, color, 0.9, 1.5, 0.34);
  safeSetLineDash(ctx, [4, 5]);
  const cwHex = [vertices[0], vertices[5], vertices[2], vertices[1], vertices[3], vertices[4]];
  traceClosedPoints(ctx, cwHex);
  ctx.stroke();
  safeSetLineDash(ctx, []);

  // Subtle double-engraved inner ribbon of the Unicursal Hexagram
  const innerR = R * 0.915;
  const degIn = (d: number): [number, number] => {
    const a = (d * Math.PI) / 180;
    return [CX + Math.cos(a) * innerR, CY + Math.sin(a) * innerR];
  };
  const innerVerts: [number, number][] = [
    degIn(-90),
    degIn(90),
    degIn(30),
    degIn(150),
    degIn(-150),
    degIn(-30)
  ];
  setInkStyle(ctx, color, 1.15, 2, 0.55);
  ctx.beginPath();
  ctx.moveTo(innerVerts[pathOrder[0]][0], innerVerts[pathOrder[0]][1]);
  for (let i = 1; i < pathOrder.length; i++) {
    const [x, y] = innerVerts[pathOrder[i]];
    ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Primary bold continuous 6-segment Unicursal Hexagram stroke
  setInkStyle(ctx, color, 3.2, 8, 1.0);
  ctx.beginPath();
  ctx.moveTo(vertices[pathOrder[0]][0], vertices[pathOrder[0]][1]);
  for (let i = 1; i < pathOrder.length; i++) {
    const [x, y] = vertices[pathOrder[i]];
    ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Subtle vertex pips & Liber O / 777 planetary attributions around the outer annulus
  const planetaryGlyphs: [number, string][] = [
    [-90, '♄'],
    [-30, '♃'],
    [30, '♀'],
    [90, '☽'],
    [150, '☿'],
    [-150, '♂']
  ];
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [d, glyph] of planetaryGlyphs) {
    const a = (d * Math.PI) / 180;
    const vx = CX + Math.cos(a) * R;
    const vy = CY + Math.sin(a) * R;
    setInkStyle(ctx, color, 1.6, 4, 0.95);
    fillCircle(ctx, vx, vy, 3.4);
    ctx.fillText(glyph, CX + Math.cos(a) * 209, CY + Math.sin(a) * 209);
  }
  ctx.restore();

  // Authentic Thelemic proportions: A∴A∴ (top annulus) and 93 (flanking left & right)
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('93', CX - 134, CY);
  ctx.fillText('93', CX + 134, CY);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('A∴A∴', CX, CY - 122);
  ctx.fillText('ΘΕΛΗΜΑ', CX, CY + 124);
  ctx.restore();

  // Central Five-Petalled Rose of Thelema (5 + 6 = 11)
  drawFivePetalledRose(ctx, CX, CY, 44, color);
}

/* ============================================================================
 * 2. GREAT SEAL OF THE A∴A∴ / SEVEN-POINTED STAR OF BABALON
 * Liber 418 / The Equinox I:1
 * Exact {7/3} acute heptagram + outer B·A·B·A·L·O·N ring + inner S·I·G·I·L·L·V·M
 * ========================================================================== */
function drawBabalonHeptagram(ctx: CanvasRenderingContext2D, color: string): void {
  // Concentric outer ring for the 7 letters of B·A·B·A·L·O·N
  setInkStyle(ctx, color, 2.8, 7, 0.96);
  strokeCircle(ctx, CX, CY, 240);
  setInkStyle(ctx, color, 2.0, 5, 0.88);
  strokeCircle(ctx, CX, CY, 198);
  setInkStyle(ctx, color, 1.0, 2, 0.55);
  strokeCircle(ctx, CX, CY, 232);

  // 7 radial dividers creating the 7 Babalon sectors
  const startAngle = -Math.PI / 2;
  const sectorStep = TAU / 7;
  setInkStyle(ctx, color, 1.5, 3, 0.76);
  for (let i = 0; i < 7; i++) {
    const a = startAngle + i * sectorStep + sectorStep * 0.5;
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * 198, CY + Math.sin(a) * 198);
    ctx.lineTo(CX + Math.cos(a) * 232, CY + Math.sin(a) * 232);
    ctx.stroke();
    fillCircle(ctx, CX + Math.cos(a) * 215, CY + Math.sin(a) * 215, 2.6);
  }

  // Outer 7 letters: B · A · B · A · L · O · N
  const babalonLetters = ['B', 'A', 'B', 'A', 'L', 'O', 'N'];
  drawRingCharacters(
    ctx,
    babalonLetters,
    CX,
    CY,
    215,
    startAngle,
    sectorStep,
    'bold 22px Georgia, serif',
    color,
    true
  );

  // Subtle {7/2} geometric inner webbing behind the main {7/3} star
  setInkStyle(ctx, color, 1.1, 2, 0.42);
  drawStarPolygon(ctx, CX, CY, 192, 7, 2, startAngle);

  // Exact {7/3} acute Star of Babalon (primary bold stroke + fine inner offset)
  setInkStyle(ctx, color, 3.0, 8, 1.0);
  const starVerts = drawStarPolygon(ctx, CX, CY, 192, 7, 3, startAngle);

  setInkStyle(ctx, color, 1.1, 2, 0.58);
  drawStarPolygon(ctx, CX, CY, 180, 7, 3, startAngle);

  for (const [vx, vy] of starVerts) {
    setInkStyle(ctx, color, 1.5, 4, 0.95);
    fillCircle(ctx, vx, vy, 3.2);
  }

  // Inner S·I·G·I·L·L·V·M circular band
  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.08);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 88);
  ctx.restore();

  setInkStyle(ctx, color, 2.0, 5, 0.92);
  strokeCircle(ctx, CX, CY, 88);
  setInkStyle(ctx, color, 1.4, 3, 0.82);
  strokeCircle(ctx, CX, CY, 58);

  const sigillvmChars = ['S', '·', 'I', '·', 'G', '·', 'I', '·', 'L', '·', 'L', '·', 'V', '·', 'M', '·'];
  drawRingCharacters(
    ctx,
    sigillvmChars,
    CX,
    CY,
    73,
    -Math.PI / 2,
    TAU / sigillvmChars.length,
    'bold 13px Georgia, serif',
    color,
    true
  );

  // Central heptagonal sanctum with 156 (gematria of BABALON)
  setInkStyle(ctx, color, 1.3, 3, 0.78);
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, 48, 7, startAngle));
  ctx.stroke();

  ctx.save();
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 6;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('156', CX, CY - 3);
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('A∴A∴', CX, CY + 20);
  ctx.restore();
}

/* ============================================================================
 * 3. ABRAMELIN / THELEMIC ABRAHADABRA LETTER SQUARE
 * Liber AL III:47 & Liber V vel Reguli
 * Authentic 11x11 talismanic square centered so Row 5 & Col 5 read ABRAHADABRA
 * ========================================================================== */
function drawAbrahadabraSquare(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 242, 232, 44);

  const word = 'ABRAHADABRA';
  const N = 11;
  const gridSize = 297; // 27px per cell (corners at R = 218.5 < 232 bezel)
  const cell = gridSize / N;
  const x0 = CX - gridSize / 2;
  const y0 = CY - gridSize / 2;

  // Corner Qabalistic key glyphs outside the 11x11 square inside the circle
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('418', CX, y0 - 28);
  ctx.fillText('5 = 6', CX, y0 + gridSize + 28);
  ctx.fillText('93', x0 - 30, CY);
  ctx.fillText('XI', x0 + gridSize + 30, CY);
  ctx.restore();

  // Subtle decorative double border around the 11x11 Abramelin square
  setInkStyle(ctx, color, 2.6, 7, 0.96);
  ctx.strokeRect(x0 - 6, y0 - 6, gridSize + 12, gridSize + 12);
  setInkStyle(ctx, color, 1.6, 4, 0.88);
  ctx.strokeRect(x0, y0, gridSize, gridSize);

  // Subtle highlight on the central Cross of ABRAHADABRA (Row 5 & Col 5) + 5-tier diamond
  ctx.save();
  ctx.shadowBlur = 0;
  ctx.fillStyle = withAlpha(color, 0.11);
  ctx.fillRect(x0, y0 + 5 * cell, gridSize, cell);
  ctx.fillRect(x0 + 5 * cell, y0, cell, gridSize);
  ctx.fillStyle = withAlpha(color, 0.18);
  ctx.fillRect(x0 + 5 * cell, y0 + 5 * cell, cell, cell);
  ctx.restore();

  // Fine inner grid lines
  setInkStyle(ctx, color, 0.9, 1.5, 0.56);
  ctx.beginPath();
  for (let i = 1; i < N; i++) {
    const px = x0 + i * cell;
    const py = y0 + i * cell;
    ctx.moveTo(px, y0);
    ctx.lineTo(px, y0 + gridSize);
    ctx.moveTo(x0, py);
    ctx.lineTo(x0 + gridSize, py);
  }
  ctx.stroke();

  // Emphasized double rails framing the central Row 5 & Col 5 cross
  setInkStyle(ctx, color, 1.7, 4, 0.86);
  ctx.strokeRect(x0, y0 + 5 * cell, gridSize, cell);
  ctx.strokeRect(x0 + 5 * cell, y0, cell, gridSize);

  // Subtle 5-tier diamond tracing the 5=6 heart inside the 11x11 square
  setInkStyle(ctx, color, 1.1, 2, 0.45);
  ctx.beginPath();
  ctx.moveTo(CX, y0);
  ctx.lineTo(x0 + gridSize, CY);
  ctx.lineTo(CX, y0 + gridSize);
  ctx.lineTo(x0, CY);
  ctx.closePath();
  ctx.stroke();

  // Populate all 121 cells: (r + c - 5 + 11) % 11 makes Row 5 & Col 5 spell ABRAHADABRA
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const ch = word[(r + c - 5 + N) % N];
      const onCross = r === 5 || c === 5;
      ctx.font = onCross ? 'bold 17px Georgia, serif' : '15px Georgia, serif';
      ctx.fillStyle = onCross ? color : withAlpha(color, 0.78);
      ctx.shadowColor = color;
      ctx.shadowBlur = onCross ? 4 : 1.5;
      ctx.fillText(ch, x0 + (c + 0.5) * cell, y0 + (r + 0.5) * cell + 0.5);
    }
  }
  ctx.restore();
}

/* ============================================================================
 * 4. HERMETIC ROSE CROSS LAMEN
 * The Equinox I:3 / Golden Dawn 5=6 Adeptus Minor Lamen
 * Equal-armed Rosicrucian Cross + 4 I·N·R·I corner rays + 22-petal Hebrew Rose
 * (3 Mothers א מ ש, 7 Doubles ב ג ד כ פ ר ת, 12 Simples ה ו ז ח ט י ל נ ס ע צ ק)
 * ========================================================================== */
function drawRoseCrossLamen(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 240, 230, 48);

  const armLen = 210;
  const armHalfW = 46;

  // Four tri-rayed golden bursts emerging from the inner cross corners + I·N·R·I
  const cornerAngles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75];
  const inriLetters = ['I', 'N', 'R', 'I'];
  for (let i = 0; i < 4; i++) {
    const a = cornerAngles[i];
    setInkStyle(ctx, color, 1.6, 3, 0.78);
    for (const delta of [-0.14, 0, 0.14]) {
      const rayLen = delta === 0 ? 196 : 168;
      ctx.beginPath();
      ctx.moveTo(CX + Math.cos(a + delta) * 70, CY + Math.sin(a + delta) * 70);
      ctx.lineTo(CX + Math.cos(a + delta) * rayLen, CY + Math.sin(a + delta) * rayLen);
      ctx.stroke();
    }
    // Inscribed I · N · R · I letters in the 4 quadrants
    ctx.save();
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 4;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(inriLetters[i], CX + Math.cos(a) * 144, CY + Math.sin(a) * 144);
    ctx.restore();
  }

  // Equal-armed Rosicrucian Cross outline
  const crossPts: [number, number][] = [
    [CX - armHalfW, CY - armLen],
    [CX + armHalfW, CY - armLen],
    [CX + armHalfW, CY - armHalfW],
    [CX + armLen, CY - armHalfW],
    [CX + armLen, CY + armHalfW],
    [CX + armHalfW, CY + armHalfW],
    [CX + armHalfW, CY + armLen],
    [CX - armHalfW, CY + armLen],
    [CX - armHalfW, CY + armHalfW],
    [CX - armLen, CY + armHalfW],
    [CX - armLen, CY - armHalfW],
    [CX - armHalfW, CY - armHalfW]
  ];

  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.08);
  ctx.shadowBlur = 0;
  traceClosedPoints(ctx, crossPts);
  ctx.fill();
  ctx.restore();

  setInkStyle(ctx, color, 2.8, 7, 0.98);
  traceClosedPoints(ctx, crossPts);
  ctx.stroke();

  // Inner double-bevel line of the Rosicrucian Cross
  const pad = 7;
  const innerCrossPts: [number, number][] = [
    [CX - armHalfW + pad, CY - armLen + pad],
    [CX + armHalfW - pad, CY - armLen + pad],
    [CX + armHalfW - pad, CY - armHalfW + pad],
    [CX + armLen - pad, CY - armHalfW + pad],
    [CX + armLen - pad, CY + armHalfW - pad],
    [CX + armHalfW - pad, CY + armHalfW - pad],
    [CX + armHalfW - pad, CY + armLen - pad],
    [CX - armHalfW + pad, CY + armLen - pad],
    [CX - armHalfW + pad, CY + armHalfW - pad],
    [CX - armLen + pad, CY + armHalfW - pad],
    [CX - armLen + pad, CY - armHalfW + pad],
    [CX - armHalfW + pad, CY - armHalfW + pad]
  ];
  setInkStyle(ctx, color, 1.15, 2, 0.65);
  traceClosedPoints(ctx, innerCrossPts);
  ctx.stroke();

  // Four small elemental pentagrams at the outer arm tips + alchemical triads
  drawSmallPentagram(ctx, CX, CY - 178, 13, color, true);
  drawSmallPentagram(ctx, CX + 178, CY, 13, color, true);
  drawSmallPentagram(ctx, CX, CY + 178, 13, color, true);
  drawSmallPentagram(ctx, CX - 178, CY, 13, color, true);

  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = withAlpha(color, 0.82);
  ctx.shadowColor = color;
  ctx.shadowBlur = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🜁', CX, CY - 134);
  ctx.fillText('🜃', CX, CY + 134);
  ctx.fillText('🜂', CX - 134, CY);
  ctx.fillText('🜄', CX + 134, CY);
  ctx.font = 'bold 9.5px Georgia, serif';
  ctx.fillText('☿ · 🜍 · 🜔', CX, CY - 156);
  ctx.fillText('☿ · 🜍 · 🜔', CX, CY + 156);
  ctx.restore();

  // Concentric 22-Petal Hebrew Rose centered over the Cross
  const drawPetalRing = (
    letters: readonly string[],
    rIn: number,
    rOut: number,
    fontSize: number
  ): void => {
    const count = letters.length;
    const step = TAU / count;
    const start = -Math.PI / 2;

    setInkStyle(ctx, color, 1.65, 3, 0.92);
    for (let i = 0; i < count; i++) {
      const aMid = start + i * step;
      const aL = aMid - step * 0.48;
      const aR = aMid + step * 0.48;
      const x1 = CX + Math.cos(aL) * rIn;
      const y1 = CY + Math.sin(aL) * rIn;
      const x2 = CX + Math.cos(aR) * rIn;
      const y2 = CY + Math.sin(aR) * rIn;
      const cx1 = CX + Math.cos(aL) * (rOut * 1.05);
      const cy1 = CY + Math.sin(aL) * (rOut * 1.05);
      const cx2 = CX + Math.cos(aR) * (rOut * 1.05);
      const cy2 = CY + Math.sin(aR) * (rOut * 1.05);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x2, y2);
      ctx.stroke();
    }

    drawRingCharacters(
      ctx,
      letters,
      CX,
      CY,
      (rIn + rOut) * 0.52,
      start,
      step,
      `bold ${fontSize}px Georgia, serif`,
      color,
      true
    );
  };

  // Outer 12 Simple Hebrew Letters (Zodiac)
  const twelveSimples = ['ה', 'ו', 'ז', 'ח', 'ט', 'י', 'ל', 'נ', 'ס', 'ע', 'צ', 'ק'];
  // Middle 7 Double Hebrew Letters (Planets)
  const sevenDoubles = ['ב', 'ג', 'ד', 'כ', 'פ', 'ר', 'ת'];
  // Inner 3 Mother Hebrew Letters (Elements: Air, Water, Fire)
  const threeMothers = ['א', 'מ', 'ש'];

  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.08);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 114);
  ctx.restore();

  drawPetalRing(twelveSimples, 82, 114, 15);
  drawPetalRing(sevenDoubles, 52, 82, 15);
  drawPetalRing(threeMothers, 22, 52, 15);

  setInkStyle(ctx, color, 1.5, 4, 0.94);
  strokeCircle(ctx, CX, CY, 22);
  // Central Rosicrucian point-cross
  ctx.beginPath();
  ctx.moveTo(CX - 11, CY);
  ctx.lineTo(CX + 11, CY);
  ctx.moveTo(CX, CY - 11);
  ctx.lineTo(CX, CY + 11);
  ctx.stroke();
}

/* ============================================================================
 * 5. LIBER XXV (THE STAR RUBY) PENTAGRAM SEAL
 * The Book of Lies Ch. 25 & Magick in Theory and Practice Appendix VI
 * Pentagram + 4 Greek Guardians (ΘΗΡΙΟΝ, ΝΥΙΤ, ΒΑΒΑΛΟΝ, ΗΑΔΙΤ)
 * + central ΑΠΟ ΠΑΝΤΟΣ ΚΑΚΟΔΑΙΜΟΝΟΣ ring
 * ========================================================================== */
function drawStarRubySeal(ctx: CanvasRenderingContext2D, color: string): void {
  // Outer double circle enclosing the four Greek Guardian names
  setInkStyle(ctx, color, 2.8, 7, 0.96);
  strokeCircle(ctx, CX, CY, 240);
  setInkStyle(ctx, color, 1.8, 4, 0.84);
  strokeCircle(ctx, CX, CY, 196);
  setInkStyle(ctx, color, 0.95, 2, 0.45);
  strokeCircle(ctx, CX, CY, 232);

  // Diagonal quarter separators in the outer annulus
  setInkStyle(ctx, color, 1.4, 3, 0.72);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * 196, CY + Math.sin(a) * 196);
    ctx.lineTo(CX + Math.cos(a) * 232, CY + Math.sin(a) * 232);
    ctx.stroke();
    fillCircle(ctx, CX + Math.cos(a) * 214, CY + Math.sin(a) * 214, 3.0);
  }

  // Four authentic Liber XXV Greek Guardian Names at the four compass points
  drawArcText(ctx, 'ΝΥΙΤ', CX, CY, 214, -Math.PI / 2, 0.56, 'bold 19px Georgia, serif', color, false);
  drawArcText(ctx, 'ΘΗΡΙΟΝ', CX, CY, 214, 0, 0.88, 'bold 18px Georgia, serif', color, false);
  drawArcText(ctx, 'ΗΑΔΙΤ', CX, CY, 214, Math.PI / 2, 0.68, 'bold 19px Georgia, serif', color, true);
  drawArcText(ctx, 'ΒΑΒΑΛΟΝ', CX, CY, 214, Math.PI, 0.96, 'bold 17px Georgia, serif', color, false);

  // Subtle inverted hairline pentagram (representing the balanced involution/evolution of Liber XXV)
  setInkStyle(ctx, color, 1.15, 2, 0.36);
  safeSetLineDash(ctx, [5, 5]);
  drawStarPolygon(ctx, CX, CY, 184, 5, 2, Math.PI / 2);
  safeSetLineDash(ctx, []);

  // Primary bold upright Star Ruby Pentagram + fine double-bevel inner echo
  setInkStyle(ctx, color, 3.2, 8, 1.0);
  const starPts = drawStarPolygon(ctx, CX, CY, 188, 5, 2, -Math.PI / 2);
  setInkStyle(ctx, color, 1.2, 2, 0.6);
  drawStarPolygon(ctx, CX, CY, 174, 5, 2, -Math.PI / 2);

  for (const [vx, vy] of starPts) {
    setInkStyle(ctx, color, 1.5, 4, 0.96);
    fillCircle(ctx, vx, vy, 3.6);
  }

  // Central banishing formula ring: ΑΠΟ ΠΑΝΤΟΣ ΚΑΚΟΔΑΙΜΟΝΟΣ
  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.09);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 82);
  ctx.restore();

  setInkStyle(ctx, color, 2.1, 5, 0.94);
  strokeCircle(ctx, CX, CY, 82);
  setInkStyle(ctx, color, 1.4, 3, 0.82);
  strokeCircle(ctx, CX, CY, 54);

  const banishingFormula = Array.from('ΑΠΟ·ΠΑΝΤΟΣ·ΚΑΚΟΔΑΙΜΟΝΟΣ·');
  drawRingCharacters(
    ctx,
    banishingFormula,
    CX,
    CY,
    68,
    -Math.PI / 2,
    TAU / banishingFormula.length,
    'bold 11px Georgia, serif',
    color,
    true
  );

  // Core Thelemic Cross & ΙΩ ΠΑΝ
  setInkStyle(ctx, color, 1.8, 4, 0.92);
  ctx.beginPath();
  ctx.moveTo(CX, CY - 34);
  ctx.lineTo(CX, CY + 34);
  ctx.moveTo(CX - 34, CY);
  ctx.lineTo(CX + 34, CY);
  ctx.stroke();

  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ΙΩ', CX, CY - 14);
  ctx.fillText('ΠΑΝ', CX, CY + 15);
  ctx.restore();
}

/* ============================================================================
 * 6. GOETIC / 10th AETHYR ZAX TRIANGLE OF ART
 * Goetia (ed. Crowley, 1904) & Liber 418 (10th Aethyr ZAX)
 * Equilateral triangle with MIKAEL / ANAPHAXETON / PRIMEUMATON + central dark scrying mirror
 * ========================================================================== */
function drawTriangleOfArt(ctx: CanvasRenderingContext2D, color: string): void {
  // Subtle outer circular compass bezel
  setInkStyle(ctx, color, 1.4, 3, 0.56);
  safeSetLineDash(ctx, [8, 6]);
  strokeCircle(ctx, CX, CY, 240);
  safeSetLineDash(ctx, []);
  setInkStyle(ctx, color, 1.0, 2, 0.42);
  strokeCircle(ctx, CX, CY, 232);

  // Equilateral Triangle centered at (CX, 278) so all 3 vertex circles sit cleanly inside R=232 bezel
  const triCY = 278;
  const rOuter = 194;
  const rInner = 142;

  const outerTri = getPolygonVertices(CX, triCY, rOuter, 3, -Math.PI / 2);
  const innerTri = getPolygonVertices(CX, triCY, rInner, 3, -Math.PI / 2);

  // Subtle translucent fill inside border band
  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.06);
  ctx.shadowBlur = 0;
  traceClosedPoints(ctx, outerTri);
  ctx.fill();
  ctx.restore();

  // Outer & inner double borders of the Triangle of Manifestation
  setInkStyle(ctx, color, 3.0, 8, 1.0);
  traceClosedPoints(ctx, outerTri);
  ctx.stroke();

  setInkStyle(ctx, color, 2.0, 5, 0.88);
  traceClosedPoints(ctx, innerTri);
  ctx.stroke();

  // Fine hairline rail midway inside the border
  const midTri = getPolygonVertices(CX, triCY, (rOuter + rInner) * 0.5, 3, -Math.PI / 2);
  setInkStyle(ctx, color, 0.75, 1, 0.28);
  traceClosedPoints(ctx, midTri);
  ctx.stroke();

  // Three authentic Goetic corner circles (MI · CHA · EL — Archangel Michael)
  const vertexSyllables = ['MI', 'CHA', 'EL'];
  for (let i = 0; i < 3; i++) {
    const [vx, vy] = outerTri[i];
    ctx.save();
    ctx.fillStyle = withAlpha(color, 0.14);
    ctx.shadowBlur = 0;
    fillCircle(ctx, vx, vy, 19);
    ctx.restore();

    setInkStyle(ctx, color, 1.8, 4, 0.94);
    strokeCircle(ctx, vx, vy, 19);
    setInkStyle(ctx, color, 0.95, 2, 0.65);
    strokeCircle(ctx, vx, vy, 14.5);

    ctx.save();
    ctx.font = 'bold 10px Georgia, serif';
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 2.5;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(vertexSyllables[i], vx, vy + 0.5);
    ctx.restore();
  }

  // Three Authentic Solomonic Names along the 3 borders:
  // Top=outerTri[0], Bottom-Right=outerTri[1], Bottom-Left=outerTri[2]
  // Left border (Bottom-Left -> Top): TETRAGRAMMATON
  drawTextAlongSegment(
    ctx,
    'T E T R A G R A M M A T O N',
    midTri[2][0],
    midTri[2][1],
    midTri[0][0],
    midTri[0][1],
    0,
    'bold 11.2px Georgia, serif',
    color,
    false
  );
  // Right border (Top -> Bottom-Right): ANAPHAXETON
  drawTextAlongSegment(
    ctx,
    'A N A P H A X E T O N',
    midTri[0][0],
    midTri[0][1],
    midTri[1][0],
    midTri[1][1],
    0,
    'bold 12.5px Georgia, serif',
    color,
    false
  );
  // Base border (Bottom-Left -> Bottom-Right): PRIMEUMATON
  drawTextAlongSegment(
    ctx,
    'P R I M E U M A T O N',
    midTri[2][0],
    midTri[2][1],
    midTri[1][0],
    midTri[1][1],
    0,
    'bold 13px Georgia, serif',
    color,
    false
  );

  // Central Dark Scrying Mirror / Speculum of Manifestation
  const mirrorR = 63;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 12, 0.52)';
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, triCY, mirrorR);
  ctx.restore();

  setInkStyle(ctx, color, 2.4, 6, 0.96);
  strokeCircle(ctx, CX, triCY, mirrorR);
  setInkStyle(ctx, color, 1.3, 3, 0.78);
  strokeCircle(ctx, CX, triCY, mirrorR - 8);
  setInkStyle(ctx, color, 0.9, 2, 0.48);
  strokeCircle(ctx, CX, triCY, mirrorR - 24);
  drawRadialTicks(ctx, CX, triCY, mirrorR - 8, mirrorR, 24);

  // Scrying crosshair & subtle 10th Aethyr ZAX (333) invocation mark
  setInkStyle(ctx, color, 1.0, 2, 0.5);
  ctx.beginPath();
  ctx.moveTo(CX - 36, triCY);
  ctx.lineTo(CX + 36, triCY);
  ctx.moveTo(CX, triCY - 36);
  ctx.lineTo(CX, triCY + 36);
  ctx.stroke();

  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ZAX', CX, triCY - 12);
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText('333', CX, triCY + 14);
  ctx.restore();
}

/* ============================================================================
 * 7. TEN SEPHIROTH & LIGHTNING FLASH FLOOR BLUEPRINT
 * Liber 777
 * Exact 10 Sephiroth + Invisible Da'ath + all 22 Kircher Paths + Flaming Sword zigzag
 * ========================================================================== */
function drawTreeOfLifeFloor(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 242, 234, 32);

  // Three Pillars vertical guide lines (Severity left, Equilibrium center, Mercy right)
  const xLeft = 152;
  const xMid = CX;
  const xRight = 360;

  setInkStyle(ctx, color, 0.85, 1, 0.3);
  safeSetLineDash(ctx, [4, 6]);
  ctx.beginPath();
  ctx.moveTo(xLeft, 68);
  ctx.lineTo(xLeft, 444);
  ctx.moveTo(xMid, 36);
  ctx.lineTo(xMid, 476);
  ctx.moveTo(xRight, 68);
  ctx.lineTo(xRight, 444);
  // Veil of the Abyss & Veil of Paroketh horizontal blueprints
  ctx.moveTo(86, 152);
  ctx.lineTo(426, 152);
  ctx.moveTo(86, 290);
  ctx.lineTo(426, 290);
  ctx.stroke();
  safeSetLineDash(ctx, []);

  // Exact 10 Sephiroth coordinates (1-indexed via array index 0..9)
  const sephiroth: { num: string; x: number; y: number }[] = [
    { num: 'I', x: xMid, y: 58 },      // 1 Kether
    { num: 'II', x: xRight, y: 112 },  // 2 Chokmah
    { num: 'III', x: xLeft, y: 112 },  // 3 Binah
    { num: 'IV', x: xRight, y: 196 },  // 4 Chesed
    { num: 'V', x: xLeft, y: 196 },    // 5 Geburah
    { num: 'VI', x: xMid, y: 248 },    // 6 Tiphareth
    { num: 'VII', x: xRight, y: 314 }, // 7 Netzach
    { num: 'VIII', x: xLeft, y: 314 }, // 8 Hod
    { num: 'IX', x: xMid, y: 368 },    // 9 Yesod
    { num: 'X', x: xMid, y: 448 }      // 10 Malkuth
  ];

  // Exact 22 Kircher / Liber 777 Paths (0-based indices into sephiroth)
  const paths22: [number, number][] = [
    [0, 1], [0, 2], [0, 5],
    [1, 2], [1, 3], [1, 5],
    [2, 4], [2, 5],
    [3, 4], [3, 5], [3, 6],
    [4, 5], [4, 7],
    [5, 6], [5, 7], [5, 8],
    [6, 7], [6, 8], [6, 9],
    [7, 8], [7, 9],
    [8, 9]
  ];

  // Architectural double-channel path linework for all 22 paths
  const halfChannel = 3.2;
  setInkStyle(ctx, color, 1.15, 2, 0.56);
  for (const [a, b] of paths22) {
    const p1 = sephiroth[a];
    const p2 = sephiroth[b];
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * halfChannel;
    const ny = (dx / len) * halfChannel;

    ctx.beginPath();
    ctx.moveTo(p1.x + nx, p1.y + ny);
    ctx.lineTo(p2.x + nx, p2.y + ny);
    ctx.moveTo(p1.x - nx, p1.y - ny);
    ctx.lineTo(p2.x - nx, p2.y - ny);
    ctx.stroke();
  }

  // Invisible Sephirah Da'ath in the Abyss (dotted circle)
  setInkStyle(ctx, color, 1.2, 2, 0.54);
  safeSetLineDash(ctx, [3, 4]);
  strokeCircle(ctx, xMid, 152, 16);
  safeSetLineDash(ctx, []);

  // Flaming Sword / Lightning Flash Zigzag descending 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10
  setInkStyle(ctx, color, 2.8, 8, 1.0);
  ctx.beginPath();
  ctx.moveTo(sephiroth[0].x, sephiroth[0].y);
  for (let i = 1; i < sephiroth.length; i++) {
    ctx.lineTo(sephiroth[i].x, sephiroth[i].y);
  }
  ctx.stroke();

  // Sephiroth medallions (crisp double-ring nodes with Roman numerals I..X)
  for (const node of sephiroth) {
    ctx.save();
    ctx.fillStyle = 'rgba(12, 8, 14, 0.72)';
    ctx.shadowBlur = 0;
    fillCircle(ctx, node.x, node.y, 19);
    ctx.restore();

    setInkStyle(ctx, color, 2.1, 5, 0.96);
    strokeCircle(ctx, node.x, node.y, 19);
    setInkStyle(ctx, color, 0.95, 2, 0.68);
    strokeCircle(ctx, node.x, node.y, 15);

    ctx.save();
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 3;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.num, node.x, node.y + 0.5);
    ctx.restore();
  }

  // Subtle side annotations
  ctx.save();
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillStyle = withAlpha(color, 0.72);
  ctx.shadowBlur = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('777', 74, CY);
  ctx.fillText('XXXII', 438, CY);
  ctx.restore();
}

/* ============================================================================
 * 8. PLANETARY KAMEA (MAGIC SQUARE) OF SATURN (3x3 = 15) & SIGIL OF ZAZEL / AGIEL
 * Liber 777 & Agrippa, De Occulta Philosophia Book II, Ch. 22
 * 4-9-2 / 3-5-7 / 8-1-6 with exact geometric Kamea sigil trace overlaid
 * ========================================================================== */
function drawSaturnKamea(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 240, 224, 36);

  // Outer planetary & spirit inscriptions
  drawArcText(ctx, '♄  KAMEA SATVRNI  ♄', CX, CY, 206, -Math.PI / 2, 1.48, 'bold 14px Georgia, serif', color, false);
  drawArcText(ctx, 'ZAZEL  ·  AGIEL', CX, CY, 206, Math.PI / 2, 1.24, 'bold 14px Georgia, serif', color, true);

  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('15', 56, CY);
  ctx.fillText('45', 456, CY);
  ctx.restore();

  const gridSize = 246; // 82px per cell
  const cell = gridSize / 3;
  const x0 = CX - gridSize / 2;
  const y0 = CY - gridSize / 2;

  // Authentic 3x3 Saturn Kamea (Lo Shu / Agrippa)
  const square: number[][] = [
    [4, 9, 2],
    [3, 5, 7],
    [8, 1, 6]
  ];
  const hebrewDigits: Record<number, string> = {
    1: 'א',
    2: 'ב',
    3: 'ג',
    4: 'ד',
    5: 'ה',
    6: 'ו',
    7: 'ז',
    8: 'ח',
    9: 'ט'
  };

  // Map each value 1..9 to its exact cell center
  const centerOf = new Map<number, [number, number]>();
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      centerOf.set(square[r][c], [x0 + (c + 0.5) * cell, y0 + (r + 0.5) * cell]);
    }
  }

  // Double-ruled architectural square frame
  setInkStyle(ctx, color, 2.6, 6, 0.94);
  ctx.strokeRect(x0 - 6, y0 - 6, gridSize + 12, gridSize + 12);
  setInkStyle(ctx, color, 1.8, 4, 0.85);
  ctx.strokeRect(x0, y0, gridSize, gridSize);

  // Inner 3x3 grid dividers
  setInkStyle(ctx, color, 1.4, 3, 0.72);
  ctx.beginPath();
  for (let i = 1; i < 3; i++) {
    ctx.moveTo(x0 + i * cell, y0);
    ctx.lineTo(x0 + i * cell, y0 + gridSize);
    ctx.moveTo(x0, y0 + i * cell);
    ctx.lineTo(x0 + gridSize, y0 + i * cell);
  }
  ctx.stroke();

  // Render numbers & subtle Hebrew letter values in each cell
  ctx.save();
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const val = square[r][c];
      const cxCell = x0 + (c + 0.5) * cell;
      const cyCell = y0 + (r + 0.5) * cell;
      ctx.font = 'bold 28px Georgia, serif';
      ctx.fillStyle = withAlpha(color, 0.58);
      ctx.shadowColor = color;
      ctx.shadowBlur = 2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(val), cxCell, cyCell + 4);

      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillStyle = withAlpha(color, 0.85);
      ctx.fillText(hebrewDigits[val], x0 + (c + 0.82) * cell, y0 + (r + 0.22) * cell);
    }
  }
  ctx.restore();

  // Subtle Seal of Saturn planetary lattice (Agrippa: 4-5-6, 2-5-8, 3-5-7, 4-9-2, 8-1-6, 9-5-1)
  const pt = (n: number): [number, number] => centerOf.get(n)!;
  setInkStyle(ctx, color, 1.15, 2, 0.42);
  safeSetLineDash(ctx, [4, 4]);
  ctx.beginPath();
  ctx.moveTo(...pt(4));
  ctx.lineTo(...pt(6));
  ctx.moveTo(...pt(2));
  ctx.lineTo(...pt(8));
  ctx.moveTo(...pt(3));
  ctx.lineTo(...pt(7));
  ctx.moveTo(...pt(4));
  ctx.lineTo(...pt(2));
  ctx.moveTo(...pt(8));
  ctx.lineTo(...pt(6));
  ctx.moveTo(...pt(9));
  ctx.lineTo(...pt(1));
  ctx.stroke();
  safeSetLineDash(ctx, []);

  // Authentic Sigil of Zazel (ז-א-ז-ל = 7 -> 1 -> 7 -> 3) & Agiel (א-ג-י-א-ל = 1 -> 3 -> 1 -> 1 -> 3 via Aiq Beker)
  const p7 = pt(7);
  const p1 = pt(1);
  const p3 = pt(3);

  setInkStyle(ctx, color, 3.0, 8, 1.0);
  ctx.beginPath();
  ctx.moveTo(p7[0], p7[1]);
  ctx.lineTo(p1[0], p1[1]);
  ctx.lineTo(p3[0], p3[1]);
  ctx.stroke();

  // Agiel intelligence trace (1 -> 3 -> 1 -> 1 -> 3) offset cleanly as an engraved parallel double-ray between 1 and 3
  setInkStyle(ctx, color, 2.1, 6, 0.9);
  ctx.beginPath();
  ctx.moveTo(p1[0] + 6, p1[1] - 6);
  ctx.lineTo(p3[0] + 6, p3[1] - 6);
  ctx.stroke();

  // Ceremonial start circle at 7 (Zayin) & Agiel start ring at 1 (Aleph)
  setInkStyle(ctx, color, 2.2, 5, 1.0);
  strokeCircle(ctx, p7[0], p7[1], 9);
  strokeCircle(ctx, p1[0], p1[1], 8);

  // Ceremonial end crossbar at 3 (Lamed)
  ctx.beginPath();
  ctx.moveTo(p3[0] - 10, p3[1] - 10);
  ctx.lineTo(p3[0] + 10, p3[1] + 10);
  ctx.stroke();
}

/* ============================================================================
 * 9. INVOKING HEXAGRAM OF SOL & SIGIL OF SORATH (666)
 * Liber O vel Manus et Sagittae & Liber 777 (6x6 Solar Kamea: 6, 36, 111, 666)
 * ========================================================================== */
function drawSolKameaHexagram(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 240, 224, 72);

  // Outer Solar Kamea keys (6, 36, 111, 666) & SORATH
  drawArcText(ctx, 'SOL  ·  TIPHARETH  ·  666', CX, CY, 206, -Math.PI / 2, 1.56, 'bold 14px Georgia, serif', color, false);
  drawArcText(ctx, '6  ·  36  ·  111  ·  SORATH', CX, CY, 206, Math.PI / 2, 1.62, 'bold 14px Georgia, serif', color, true);

  const R = 182;
  const upTri = getPolygonVertices(CX, CY, R, 3, -Math.PI / 2);
  const downTri = getPolygonVertices(CX, CY, R, 3, Math.PI / 2);

  // Subtle solar aura behind the central hexagon
  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.08);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 94);
  ctx.restore();

  // Liber O Invoking Solar Hexagram: six radial solar beams from center to all 6 planetary tips
  setInkStyle(ctx, color, 1.15, 2, 0.48);
  const allSix = [upTri[0], downTri[2], upTri[1], downTri[0], upTri[2], downTri[1]];
  for (const [vx, vy] of allSix) {
    ctx.beginPath();
    ctx.moveTo(CX, CY);
    ctx.lineTo(vx, vy);
    ctx.stroke();
  }

  // Primary interlaced Hexagram of Sol (Fire △ + Water ▽)
  setInkStyle(ctx, color, 3.0, 8, 1.0);
  traceClosedPoints(ctx, upTri);
  ctx.stroke();
  traceClosedPoints(ctx, downTri);
  ctx.stroke();

  // Inner parallel double-engraved triangles
  setInkStyle(ctx, color, 1.15, 2, 0.58);
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, R - 12, 3, -Math.PI / 2));
  ctx.stroke();
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, R - 12, 3, Math.PI / 2));
  ctx.stroke();

  // Six Liber O / 777 planetary attribution dots & glyphs at the six vertices
  const glyphs = ['♄', '♃', '♀', '☽', '☿', '♂'];
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 6;
    fillCircle(ctx, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 3.4);
    ctx.fillText(glyphs[i], CX + Math.cos(a) * (R - 24), CY + Math.sin(a) * (R - 24));
  }
  ctx.restore();

  // Central Solar Medallion with 12 rays, ☉ glyph, and authentic geometric Sigil of Sorath (666)
  setInkStyle(ctx, color, 1.8, 4, 0.9);
  strokeCircle(ctx, CX, CY, 74);
  setInkStyle(ctx, color, 1.0, 2, 0.55);
  drawRadialTicks(ctx, CX, CY, 74, 88, 12);

  // Classic Solar Glyph ☉ in upper-center of the solar medallion
  setInkStyle(ctx, color, 2.2, 5, 0.98);
  strokeCircle(ctx, CX, CY - 26, 15);
  fillCircle(ctx, CX, CY - 26, 3.6);

  // Authentic Geometric Seal of Sorath (סורת = 666 — sweeping serpentine solar sigil with start-ring, crossbar, and triple-forked tail)
  setInkStyle(ctx, color, 2.6, 7, 1.0);
  ctx.beginPath();
  // Start ring on lower-left
  ctx.moveTo(CX - 36, CY + 24);
  ctx.bezierCurveTo(CX - 36, CY - 4, CX - 6, CY - 8, CX, CY + 14);
  ctx.bezierCurveTo(CX + 8, CY + 36, CX + 34, CY + 34, CX + 34, CY + 8);
  ctx.stroke();

  // Start circle & central solar crossbar & forked trident tail of Sorath
  strokeCircle(ctx, CX - 36, CY + 28, 5.5);
  ctx.beginPath();
  ctx.moveTo(CX - 14, CY + 14);
  ctx.lineTo(CX + 14, CY + 14);
  // Forked solar flame prongs at right terminus
  ctx.moveTo(CX + 34, CY + 8);
  ctx.lineTo(CX + 26, CY - 2);
  ctx.moveTo(CX + 34, CY + 8);
  ctx.lineTo(CX + 42, CY - 1);
  ctx.moveTo(CX + 34, CY + 8);
  ctx.lineTo(CX + 34, CY - 5);
  ctx.stroke();

  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('666', CX, CY + 54);
  ctx.restore();
}

/* ============================================================================
 * 10. SIXTEEN-HOUSE GEOMANTIC SHIELD CHART
 * A Handbook of Geomancy (The Equinox I:2 / Liber XCVI)
 * Mathematically exact casting: 4 Mothers, 4 transposed Daughters,
 * 4 Nephews, 2 Witnesses, 1 Judge (even parity invariant), 1 Reconciler
 * ========================================================================== */
type GeomanticFigure = [1 | 2, 1 | 2, 1 | 2, 1 | 2];

function addGeomantic(a: GeomanticFigure, b: GeomanticFigure): GeomanticFigure {
  const sumBit = (x: 1 | 2, y: 1 | 2): 1 | 2 => ((x + y) % 2 === 0 ? 2 : 1);
  return [
    sumBit(a[0], b[0]),
    sumBit(a[1], b[1]),
    sumBit(a[2], b[2]),
    sumBit(a[3], b[3])
  ];
}

function drawGeomanticDots(
  ctx: CanvasRenderingContext2D,
  fig: GeomanticFigure,
  cx: number,
  cy: number,
  rowSpacing: number,
  dotSpread: number,
  dotRadius: number,
  color: string
): void {
  setInkStyle(ctx, color, 1.2, 3, 0.96);
  for (let row = 0; row < 4; row++) {
    const y = cy + (row - 1.5) * rowSpacing;
    if (fig[row] === 1) {
      fillCircle(ctx, cx, y, dotRadius);
    } else {
      fillCircle(ctx, cx - dotSpread, y, dotRadius);
      fillCircle(ctx, cx + dotSpread, y, dotRadius);
    }
  }
}

function drawGeomanticShield(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 242, 234, 32);

  // Exact mathematical Geomantic Shield derivation:
  // 4 Mothers: Fortuna Major, Acquisitio, Puer, Via
  const m1: GeomanticFigure = [2, 2, 1, 1];
  const m2: GeomanticFigure = [2, 1, 2, 1];
  const m3: GeomanticFigure = [1, 1, 2, 1];
  const m4: GeomanticFigure = [1, 1, 1, 1];
  const mothers: GeomanticFigure[] = [m1, m2, m3, m4];

  // 4 Daughters strictly transposed from the 4 rows of the 4 Mothers
  const d1: GeomanticFigure = [m1[0], m2[0], m3[0], m4[0]];
  const d2: GeomanticFigure = [m1[1], m2[1], m3[1], m4[1]];
  const d3: GeomanticFigure = [m1[2], m2[2], m3[2], m4[2]];
  const d4: GeomanticFigure = [m1[3], m2[3], m3[3], m4[3]];
  const daughters: GeomanticFigure[] = [d1, d2, d3, d4];

  // 4 Nephews (adjacent parity sums)
  const n1 = addGeomantic(m1, m2);
  const n2 = addGeomantic(m3, m4);
  const n3 = addGeomantic(d1, d2);
  const n4 = addGeomantic(d3, d4);

  // 2 Witnesses (Right Witness from M-Nephews, Left Witness from D-Nephews)
  const rightWitness = addGeomantic(n1, n2);
  const leftWitness = addGeomantic(n3, n4);

  // Judge & Reconciler (Judge + Mother 1)
  const judge = addGeomantic(rightWitness, leftWitness);
  const reconciler = addGeomantic(judge, m1);

  // Shield chart geometry (centered inside the circular plate)
  const xL = 72;
  const xR = 440;
  const w = xR - xL; // 368px (46px per top cell)
  const y0 = 104;
  const y1 = 186;
  const y2 = 262;
  const y3 = 334;
  const yPoint = 418;

  // Outer heraldic shield contour
  const traceShield = (): void => {
    ctx.beginPath();
    ctx.moveTo(xL, y0);
    ctx.lineTo(xR, y0);
    ctx.lineTo(xR, y2);
    ctx.quadraticCurveTo(xR, y3 + 40, CX, yPoint);
    ctx.quadraticCurveTo(xL, y3 + 40, xL, y2);
    ctx.closePath();
  };

  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.06);
  ctx.shadowBlur = 0;
  traceShield();
  ctx.fill();
  ctx.restore();

  setInkStyle(ctx, color, 2.6, 7, 0.96);
  traceShield();
  ctx.stroke();

  // Horizontal tier dividers
  setInkStyle(ctx, color, 1.6, 3, 0.84);
  ctx.beginPath();
  ctx.moveTo(xL, y1);
  ctx.lineTo(xR, y1);
  ctx.moveTo(xL, y2);
  ctx.lineTo(xR, y2);
  ctx.moveTo(xL + 42, y3);
  ctx.lineTo(xR - 42, y3);
  ctx.stroke();

  // Vertical cell dividers for Tier 1 (8 cells), Tier 2 (4 cells), Tier 3 (2 cells)
  setInkStyle(ctx, color, 1.25, 2, 0.74);
  const cellW8 = w / 8;
  ctx.beginPath();
  for (let i = 1; i < 8; i++) {
    const x = xL + i * cellW8;
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y1);
  }
  for (let i = 1; i < 4; i++) {
    const x = xL + i * (w / 4);
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
  }
  ctx.moveTo(CX, y2);
  ctx.lineTo(CX, y3);
  ctx.stroke();

  // Traditional right-to-left ordering in Tier 1: [D4, D3, D2, D1, M4, M3, M2, M1]
  const tier1Figs: [string, GeomanticFigure][] = [
    ['VIII', daughters[3]],
    ['VII', daughters[2]],
    ['VI', daughters[1]],
    ['V', daughters[0]],
    ['IV', mothers[3]],
    ['III', mothers[2]],
    ['II', mothers[1]],
    ['I', mothers[0]]
  ];

  const drawHouseLabel = (label: string, x: number, y: number): void => {
    ctx.save();
    ctx.font = 'bold 10px Georgia, serif';
    ctx.fillStyle = withAlpha(color, 0.8);
    ctx.shadowBlur = 1.5;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y);
    ctx.restore();
  };

  tier1Figs.forEach(([roman, fig], idx) => {
    const cxCell = xL + (idx + 0.5) * cellW8;
    drawHouseLabel(roman, cxCell, y0 + 11);
    drawGeomanticDots(ctx, fig, cxCell, y0 + 48, 12.5, 7.5, 2.7, color);
  });

  // Tier 2 (Nephews right-to-left: XII, XI, X, IX)
  const tier2Figs: [string, GeomanticFigure][] = [
    ['XII', n4],
    ['XI', n3],
    ['X', n2],
    ['IX', n1]
  ];
  tier2Figs.forEach(([roman, fig], idx) => {
    const cxCell = xL + (idx + 0.5) * (w / 4);
    drawHouseLabel(roman, cxCell, y1 + 11);
    drawGeomanticDots(ctx, fig, cxCell, y1 + 44, 12, 9, 2.9, color);
  });

  // Tier 3 (Left Witness XIV on left, Right Witness XIII on right)
  drawHouseLabel('XIV · LW', CX - w * 0.23, y2 + 11);
  drawGeomanticDots(ctx, leftWitness, CX - w * 0.23, y2 + 42, 11.5, 10, 3.0, color);
  drawHouseLabel('XIII · RW', CX + w * 0.23, y2 + 11);
  drawGeomanticDots(ctx, rightWitness, CX + w * 0.23, y2 + 42, 11.5, 10, 3.0, color);

  // Tier 4 (Judge XV at shield apex)
  drawHouseLabel('XV · JVDEX', CX, y3 + 12);
  drawGeomanticDots(ctx, judge, CX, y3 + 46, 11.5, 10.5, 3.1, color);

  // House XVI Reconciler diamond cartouche tucked neatly beneath right flank of shield
  const recX = 380;
  const recY = 382;
  setInkStyle(ctx, color, 1.5, 3, 0.88);
  ctx.beginPath();
  ctx.moveTo(recX, recY - 28);
  ctx.lineTo(recX + 26, recY);
  ctx.lineTo(recX, recY + 28);
  ctx.lineTo(recX - 26, recY);
  ctx.closePath();
  ctx.stroke();
  drawGeomanticDots(ctx, reconciler, recX, recY, 8.5, 6.5, 2.2, color);
  drawHouseLabel('XVI', recX, recY - 36);

  // Symmetrical left-flank Earth/Geomancy key diamond (balanced heraldic plate)
  const keyX = 132;
  const keyY = 382;
  setInkStyle(ctx, color, 1.25, 2, 0.72);
  ctx.beginPath();
  ctx.moveTo(keyX, keyY - 24);
  ctx.lineTo(keyX + 22, keyY);
  ctx.lineTo(keyX, keyY + 24);
  ctx.lineTo(keyX - 22, keyY);
  ctx.closePath();
  ctx.stroke();
  drawHouseLabel('XCVI', keyX, keyY);

  // Top & bottom Liber Gaias / Equinox I:2 banner inscriptions
  drawArcText(ctx, 'LIBER GAIAS  ·  GEOMANTIA', CX, CY, 210, -Math.PI / 2, 1.44, 'bold 13px Georgia, serif', color, false);
  drawArcText(ctx, 'EQVINOX I:2', CX, CY, 212, Math.PI / 2, 0.72, 'bold 12px Georgia, serif', color, true);
}

/* ============================================================================
 * 11. STELE OF REVEALING WINGED SOLAR DISK OF HADIT
 * Stele 666 & Liber AL vel Legis
 * Solar globe of Hadit + twin uraei cobras with ankhs + sweeping tri-tier wings + Nuit star arch
 * ========================================================================== */
function drawWingedDiskHadit(ctx: CanvasRenderingContext2D, color: string): void {
  drawOuterPlateFrame(ctx, color, 240, 230, 48);

  const diskY = CY + 6;

  // Starry Celestial Arch of Nuit bending above the Winged Disk
  setInkStyle(ctx, color, 1.5, 4, 0.78);
  ctx.beginPath();
  ctx.arc(CX, CY + 24, 196, -Math.PI * 0.84, -Math.PI * 0.16);
  ctx.stroke();
  setInkStyle(ctx, color, 0.9, 2, 0.45);
  ctx.beginPath();
  ctx.arc(CX, CY + 24, 184, -Math.PI * 0.82, -Math.PI * 0.18);
  ctx.stroke();

  // 7 crisp celestial stars of Nuit along the upper arch
  ctx.save();
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 4;
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const a = -Math.PI * 0.79 + t * (Math.PI * 0.58);
    const sx = CX + Math.cos(a) * 190;
    const sy = CY + 24 + Math.sin(a) * 190;
    drawFourPointSparkle(ctx, sx, sy, i === 3 ? 8.5 : 5.8);
  }
  ctx.restore();

  // Sweeping symmetrical Architectural Feathered Wings (left = -1, right = +1)
  for (const side of [-1, 1]) {
    // Upper scapular wing ridge (double arched contour)
    setInkStyle(ctx, color, 2.6, 7, 0.98);
    ctx.beginPath();
    ctx.moveTo(CX + side * 38, diskY - 12);
    ctx.bezierCurveTo(
      CX + side * 105,
      diskY - 56,
      CX + side * 176,
      diskY - 46,
      CX + side * 220,
      diskY - 8
    );
    ctx.stroke();

    setInkStyle(ctx, color, 1.35, 3, 0.75);
    ctx.beginPath();
    ctx.moveTo(CX + side * 38, diskY - 2);
    ctx.bezierCurveTo(
      CX + side * 102,
      diskY - 40,
      CX + side * 168,
      diskY - 30,
      CX + side * 208,
      diskY + 6
    );
    ctx.stroke();

    // Middle tier: 8 crisp covert feathers
    setInkStyle(ctx, color, 1.45, 3, 0.82);
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      const bx = CX + side * (48 + t * 136);
      const by = diskY - 10 - Math.sin(t * Math.PI) * 20;
      const ex = CX + side * (56 + t * 154);
      const ey = diskY + 24 - Math.sin(t * Math.PI) * 8 + t * 8;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo((bx + ex) * 0.5 + side * 4, (by + ey) * 0.5 + 8, ex, ey);
      ctx.stroke();
    }

    // Lower tier: 11 long sweeping architectural primary pinion blades
    setInkStyle(ctx, color, 1.9, 4, 0.92);
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const startX = CX + side * (44 + t * 152);
      const startY = diskY + 12 - Math.sin(t * Math.PI) * 14 + t * 4;
      const endX = CX + side * (52 + t * 166);
      const endY = diskY + 76 - Math.pow(t, 1.35) * 56;
      const tipX = endX + side * (4 - t * 2);

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(startX + side * 6, (startY + endY) * 0.5 + 6, tipX, endY);
      ctx.stroke();

      // Delicate rounded feather tip cap
      setInkStyle(ctx, color, 1.1, 2, 0.64);
      ctx.beginPath();
      ctx.arc(tipX - side * 2, endY - 1, 3.2, 0, Math.PI);
      ctx.stroke();
      setInkStyle(ctx, color, 1.9, 4, 0.92);
    }

    // Lower trailing wing envelope curve
    setInkStyle(ctx, color, 1.5, 3, 0.72);
    ctx.beginPath();
    ctx.moveTo(CX + side * 48, diskY + 76);
    ctx.bezierCurveTo(
      CX + side * 116,
      diskY + 68,
      CX + side * 176,
      diskY + 42,
      CX + side * 218,
      diskY + 16
    );
    ctx.stroke();

    // Twin Uraei Cobras rearing gracefully from left & right of the solar disk
    setInkStyle(ctx, color, 2.3, 6, 0.98);
    ctx.beginPath();
    ctx.moveTo(CX + side * 24, diskY + 26);
    ctx.bezierCurveTo(
      CX + side * 46,
      diskY + 38,
      CX + side * 52,
      diskY + 6,
      CX + side * 40,
      diskY - 22
    );
    ctx.bezierCurveTo(
      CX + side * 34,
      diskY - 38,
      CX + side * 48,
      diskY - 52,
      CX + side * 56,
      diskY - 44
    );
    ctx.stroke();

    // Cobra flared hood & eye pip
    setInkStyle(ctx, color, 1.5, 3, 0.88);
    ctx.beginPath();
    ctx.moveTo(CX + side * 40, diskY - 22);
    ctx.quadraticCurveTo(CX + side * 56, diskY - 24, CX + side * 54, diskY - 38);
    ctx.stroke();
    fillCircle(ctx, CX + side * 49, diskY - 44, 2.1);

    // Suspended Egyptian Ankh hanging from each uraeus
    drawAnkh(ctx, CX + side * 62, diskY - 28, 0.92, color);
  }

  // Central Solar Disk of Hadit (concentric globe + radiant core point)
  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.14);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, diskY, 34);
  ctx.restore();

  setInkStyle(ctx, color, 3.0, 8, 1.0);
  strokeCircle(ctx, CX, diskY, 34);
  setInkStyle(ctx, color, 1.5, 4, 0.85);
  strokeCircle(ctx, CX, diskY, 24);
  setInkStyle(ctx, color, 1.0, 2, 0.52);
  drawRadialTicks(ctx, CX, diskY, 24, 34, 16);
  setInkStyle(ctx, color, 2.0, 6, 1.0);
  fillCircle(ctx, CX, diskY, 6.2);

  // Lower Stele 666 cartouche & HADIT inscription
  setInkStyle(ctx, color, 1.4, 3, 0.78);
  ctx.beginPath();
  ctx.moveTo(CX - 76, CY + 132);
  ctx.lineTo(CX + 76, CY + 132);
  ctx.moveTo(CX - 54, CY + 168);
  ctx.lineTo(CX + 54, CY + 168);
  ctx.stroke();

  ctx.save();
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H A D I T', CX, CY + 150);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('STELE 666', CX, CY + 186);
  ctx.restore();
}

/* ============================================================================
 * 12. JOHN DEE & CROWLEY'S SIGILLUM DEI AEMETH (Simplified Geometric Plate)
 * Liber Chanokh / The Equinox I:7 & Sloane MS 3188
 * Outer 40-letter border ring + outer heptagon + {7/2} heptagram + inner heptagon + core pentagram
 * ========================================================================== */
function drawEnochianSigillumDei(ctx: CanvasRenderingContext2D, color: string): void {
  const rOuter = 242;
  const rRingIn = 208;
  const startAngle = -Math.PI / 2;

  // Outer 40-compartment circumference ring
  setInkStyle(ctx, color, 2.6, 7, 0.96);
  strokeCircle(ctx, CX, CY, rOuter);
  setInkStyle(ctx, color, 2.0, 5, 0.88);
  strokeCircle(ctx, CX, CY, rRingIn);

  // 40 radial cell dividers
  const cellCount = 40;
  const cellStep = TAU / cellCount;
  setInkStyle(ctx, color, 1.0, 2, 0.62);
  drawRadialTicks(ctx, CX, CY, rRingIn, rOuter, cellCount, startAngle - cellStep / 2);

  // Sloane MS 3188 / Equinox I:7 40-cell circumference of the Sigillum Dei Aemeth
  const outer40 = Array.from('✝Thalgaoslngeihotrmaaonhlweonitnaotghetgl');
  drawRingCharacters(
    ctx,
    outer40,
    CX,
    CY,
    (rOuter + rRingIn) * 0.5,
    startAngle,
    cellStep,
    'bold 12px Georgia, serif',
    color,
    true
  );

  // Outer Regular Heptagon inscribed inside the 40-letter ring
  const outerHeptR = 203;
  const outerHept = getPolygonVertices(CX, CY, outerHeptR, 7, startAngle);
  setInkStyle(ctx, color, 2.5, 6, 0.96);
  traceClosedPoints(ctx, outerHept);
  ctx.stroke();

  // Authentic 7 Planetary Archangel Names of the Sigillum Dei Aemeth along the 7 heptagon faces
  const sevenArchangels = [
    'SABATHIEL',
    'ZEDEKIEL',
    'MADIMIEL',
    'SEMELIEL',
    'NOGAHEL',
    'CORABIEL',
    'LEVANAEL'
  ];
  for (let i = 0; i < 7; i++) {
    const p1 = outerHept[i];
    const p2 = outerHept[(i + 1) % 7];
    drawTextAlongSegment(
      ctx,
      sevenArchangels[i],
      p1[0],
      p1[1],
      p2[0],
      p2[1],
      11,
      'bold 9.5px Georgia, serif',
      withAlpha(color, 0.86),
      false
    );
  }

  // Great {7/2} Heptagram of the Sigillum Dei Aemeth
  const heptagramR = 178;
  setInkStyle(ctx, color, 2.6, 7, 0.98);
  const starVerts = drawStarPolygon(ctx, CX, CY, heptagramR, 7, 2, startAngle);

  // Subtle {7/3} inner harmonic hairlines linking the 7 Enochian rays
  setInkStyle(ctx, color, 0.9, 1.5, 0.34);
  drawStarPolygon(ctx, CX, CY, heptagramR, 7, 3, startAngle);

  for (const [vx, vy] of starVerts) {
    setInkStyle(ctx, color, 1.4, 3, 0.92);
    fillCircle(ctx, vx, vy, 3.0);
  }

  // Inner Regular Heptagon formed inside the {7/2} heptagram
  const innerHeptR = 112;
  const innerHept = getPolygonVertices(CX, CY, innerHeptR, 7, startAngle + Math.PI / 7);
  setInkStyle(ctx, color, 2.0, 5, 0.92);
  traceClosedPoints(ctx, innerHept);
  ctx.stroke();

  // Inner circle framing the central Pentagram
  ctx.save();
  ctx.fillStyle = withAlpha(color, 0.08);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 82);
  ctx.restore();

  setInkStyle(ctx, color, 1.5, 3, 0.84);
  strokeCircle(ctx, CX, CY, 82);

  // Central Point-Down (Inverted) Pentagram ({5/2}) of Dee's Sigillum Dei Aemeth (Sloane MS 3188 / Equinox I:7)
  setInkStyle(ctx, color, 2.6, 7, 1.0);
  const corePent = drawStarPolygon(ctx, CX, CY, 76, 5, 2, Math.PI / 2);

  // Historical Sloane MS 3188 pentagram lobe inscriptions (El · lx · al · ac · to) & central Tau
  const pentLetters = ['El', 'lx', 'al', 'ac', 'to'];
  ctx.save();
  ctx.font = 'bold 11.5px Georgia, serif';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 2.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 5; i++) {
    const a = Math.PI / 2 + Math.PI / 5 + (i * TAU) / 5;
    ctx.fillText(pentLetters[i], CX + Math.cos(a) * 56, CY + Math.sin(a) * 56);
    fillCircle(ctx, corePent[i][0], corePent[i][1], 2.5);
  }
  ctx.restore();

  // Tiny Maltese/Enochian cross at the center of the pentagram
  setInkStyle(ctx, color, 1.7, 4, 0.96);
  ctx.beginPath();
  ctx.moveTo(CX, CY - 14);
  ctx.lineTo(CX, CY + 14);
  ctx.moveTo(CX - 14, CY);
  ctx.lineTo(CX + 14, CY);
  ctx.stroke();
}

const SIGIL_RENDERERS: Record<
  CrowleyFloorSigilId,
  (ctx: CanvasRenderingContext2D, color: string) => void
> = {
  unicursal_hexagram: drawUnicursalHexagram,
  babalon_heptagram: drawBabalonHeptagram,
  abrahadabra_square: drawAbrahadabraSquare,
  rose_cross_lamen: drawRoseCrossLamen,
  star_ruby_seal: drawStarRubySeal,
  triangle_of_art: drawTriangleOfArt,
  tree_of_life_floor: drawTreeOfLifeFloor,
  saturn_kamea: drawSaturnKamea,
  sol_kamea_hexagram: drawSolKameaHexagram,
  geomantic_shield: drawGeomanticShield,
  winged_disk_hadit: drawWingedDiskHadit,
  enochian_sigillum_dei: drawEnochianSigillumDei
};

export function renderCrowleyFloorSigilToContext(
  ctx: CanvasRenderingContext2D,
  sigilId: CrowleyFloorSigilId,
  colorHex?: string
): void {
  const meta = getCrowleyFloorSigilMeta(sigilId);
  const resolvedColor = colorHex ?? meta.defaultColorHex;
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.save();
  const renderer = SIGIL_RENDERERS[meta.id];
  renderer(ctx, resolvedColor);
  ctx.restore();
}

export function createCrowleyFloorSigilTexture(
  sigilId: CrowleyFloorSigilId,
  colorHex?: string
): THREE.CanvasTexture {
  const meta = getCrowleyFloorSigilMeta(sigilId);
  const resolvedColor = colorHex ?? meta.defaultColorHex;
  const cacheKey = `crowley_floor_sigil:${meta.id}:${resolvedColor}`;

  const existingTex = textureCache.get(cacheKey);
  if (existingTex) {
    return existingTex;
  }

  let canvas = canvasCache.get(cacheKey);
  if (!canvas) {
    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      canvas = document.createElement('canvas');
      canvas.width = SIZE;
      canvas.height = SIZE;
      const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
      if (ctx) {
        renderCrowleyFloorSigilToContext(ctx, meta.id, resolvedColor);
      }
      canvasCache.set(cacheKey, canvas);
    }
  }

  const tex = new THREE.CanvasTexture(canvas as HTMLCanvasElement);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;

  textureCache.set(cacheKey, tex);
  tex.addEventListener('dispose', () => {
    if (textureCache.get(cacheKey) === tex) {
      textureCache.delete(cacheKey);
    }
  });

  return tex;
}
