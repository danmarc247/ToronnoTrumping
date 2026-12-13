// @vitest-environment jsdom
import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CROWLEY_FLOOR_SIGIL_CATALOG,
  CROWLEY_FLOOR_SIGIL_IDS,
  CROWLEY_FLOOR_SIGIL_SIZE,
  OCCULT_SYMBOL_CATALOG,
  clearCrowleyFloorSigilCache,
  createCrowleyFloorSigilTexture,
  getCrowleyFloorSigilIdByIndex,
  getCrowleyFloorSigilMeta,
  getOccultSymbolMeta,
  renderCrowleyFloorSigilToContext,
  type CrowleyFloorSigilId,
  type CrowleySigilId
} from '../src/scene/CrowleyFloorSigils';

interface RecordedCanvas2D {
  ctx: CanvasRenderingContext2D;
  texts: string[];
  textPositions: { text: string; x: number; y: number }[];
  strokeCount: number;
  fillCount: number;
  arcCount: number;
  lineToCount: number;
  curveCount: number;
  hasNonFiniteCoord: boolean;
  outOfBoundsCoords: string[];
  clearRectCalls: [number, number, number, number][];
}

interface Matrix2D {
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
  f: number;
}

function createMockCanvas2D(options?: { omitOptionalMethods?: boolean }): RecordedCanvas2D {
  const recorder: RecordedCanvas2D = {
    ctx: null as unknown as CanvasRenderingContext2D,
    texts: [],
    textPositions: [],
    strokeCount: 0,
    fillCount: 0,
    arcCount: 0,
    lineToCount: 0,
    curveCount: 0,
    hasNonFiniteCoord: false,
    outOfBoundsCoords: [],
    clearRectCalls: []
  };

  let mat: Matrix2D = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  const stack: Matrix2D[] = [];

  const checkPt = (lx: number, ly: number, op: string, margin = 8): void => {
    if (!Number.isFinite(lx) || !Number.isFinite(ly)) {
      recorder.hasNonFiniteCoord = true;
      return;
    }
    const wx = mat.a * lx + mat.c * ly + mat.e;
    const wy = mat.b * lx + mat.d * ly + mat.f;
    if (!Number.isFinite(wx) || !Number.isFinite(wy)) {
      recorder.hasNonFiniteCoord = true;
      return;
    }
    if (wx < -margin || wx > 512 + margin || wy < -margin || wy > 512 + margin) {
      recorder.outOfBoundsCoords.push(`${op}(${wx.toFixed(1)},${wy.toFixed(1)})`);
    }
  };

  const mock: Record<string, unknown> = {
    strokeStyle: '#ffffff',
    fillStyle: '#ffffff',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    shadowColor: 'transparent',
    shadowBlur: 0,
    font: '12px serif',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    clearRect: vi.fn((x: number, y: number, w: number, h: number) => {
      recorder.clearRectCalls.push([x, y, w, h]);
    }),
    save: vi.fn(() => {
      stack.push({ ...mat });
    }),
    restore: vi.fn(() => {
      const prev = stack.pop();
      if (prev) mat = prev;
    }),
    translate: vi.fn((tx: number, ty: number) => {
      mat = {
        ...mat,
        e: mat.a * tx + mat.c * ty + mat.e,
        f: mat.b * tx + mat.d * ty + mat.f
      };
    }),
    rotate: vi.fn((ang: number) => {
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      mat = {
        a: mat.a * cos + mat.c * sin,
        b: mat.b * cos + mat.d * sin,
        c: mat.a * -sin + mat.c * cos,
        d: mat.b * -sin + mat.d * cos,
        e: mat.e,
        f: mat.f
      };
    }),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn((x: number, y: number) => {
      checkPt(x, y, 'moveTo');
    }),
    lineTo: vi.fn((x: number, y: number) => {
      recorder.lineToCount += 1;
      checkPt(x, y, 'lineTo');
    }),
    arc: vi.fn((x: number, y: number, r: number) => {
      recorder.arcCount += 1;
      if (!Number.isFinite(r) || r < 0) recorder.hasNonFiniteCoord = true;
      checkPt(x, y, 'arc', 260);
    }),
    quadraticCurveTo: vi.fn((cx: number, cy: number, x: number, y: number) => {
      recorder.curveCount += 1;
      checkPt(cx, cy, 'quadCtrl', 32);
      checkPt(x, y, 'quadEnd');
    }),
    bezierCurveTo: vi.fn((c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number) => {
      recorder.curveCount += 1;
      checkPt(c1x, c1y, 'bezC1', 48);
      checkPt(c2x, c2y, 'bezC2', 48);
      checkPt(x, y, 'bezEnd');
    }),
    stroke: vi.fn(() => {
      recorder.strokeCount += 1;
    }),
    fill: vi.fn(() => {
      recorder.fillCount += 1;
    }),
    strokeRect: vi.fn((x: number, y: number, w: number, h: number) => {
      recorder.strokeCount += 1;
      checkPt(x, y, 'strokeRectTL');
      checkPt(x + w, y + h, 'strokeRectBR');
    }),
    fillRect: vi.fn((x: number, y: number, w: number, h: number) => {
      recorder.fillCount += 1;
      checkPt(x, y, 'fillRectTL');
      checkPt(x + w, y + h, 'fillRectBR');
    }),
    fillText: vi.fn((text: string, x: number, y: number) => {
      const str = String(text);
      recorder.texts.push(str);
      checkPt(x, y, 'fillText', 12);
      const wx = mat.a * x + mat.c * y + mat.e;
      const wy = mat.b * x + mat.d * y + mat.f;
      recorder.textPositions.push({ text: str, x: wx, y: wy });
    })
  };

  if (!options?.omitOptionalMethods) {
    mock.ellipse = vi.fn((x: number, y: number, rx: number, ry: number) => {
      recorder.arcCount += 1;
      if (!Number.isFinite(rx) || !Number.isFinite(ry)) recorder.hasNonFiniteCoord = true;
      checkPt(x, y, 'ellipse', 200);
    });
    mock.setLineDash = vi.fn();
  }

  recorder.ctx = mock as unknown as CanvasRenderingContext2D;
  return recorder;
}

const EXPECTED_IDS: readonly CrowleySigilId[] = [
  'unicursal_hexagram',
  'babalon_heptagram',
  'abrahadabra_square',
  'rose_cross_lamen',
  'star_ruby_seal',
  'triangle_of_art',
  'tree_of_life_floor',
  'saturn_kamea',
  'sol_kamea_hexagram',
  'geomantic_shield',
  'winged_disk_hadit',
  'enochian_sigillum_dei',
  'monas_hieroglyphica',
  'philosophers_stone',
  'ouroboros_hen_to_pan',
  'eye_of_horus_wedjat',
  'tria_prima_mandala',
  'caduceus_hermes',
  'seal_of_seven_archangels',
  'ankh_djed_sanctum',
  'eliphas_levi_pentagram',
  'leviathan_black_sulfur',
  'goetia_secret_seal',
  'pythagorean_tetractys',
  'aegishjalmur_helm',
  'chaos_star_eightfold',
  'eye_of_providence',
  'sigil_of_lucifer'
];

describe('CrowleyFloorSigils - 28 Historical Occult & Hermetic Engraved Floor Plates', () => {
  beforeEach(() => {
    clearCrowleyFloorSigilCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearCrowleyFloorSigilCache();
  });

  it('exports all 28 historical occult symbols in OCCULT_SYMBOL_CATALOG and CROWLEY_FLOOR_SIGIL_CATALOG with zero placeholders or em-dashes', () => {
    expect(CROWLEY_FLOOR_SIGIL_SIZE).toBe(512);
    expect(CROWLEY_FLOOR_SIGIL_CATALOG).toHaveLength(28);
    expect(OCCULT_SYMBOL_CATALOG).toHaveLength(28);
    expect(CROWLEY_FLOOR_SIGIL_IDS).toEqual(EXPECTED_IDS);

    const ids = CROWLEY_FLOOR_SIGIL_CATALOG.map((entry) => entry.id);
    expect(ids).toEqual(EXPECTED_IDS);
    expect(new Set(ids).size).toBe(28);

    const forbiddenPlaceholderPattern = /\b(todo|tbd|placeholder|generic|fake|lorem|ipsum|dummy)\b/i;

    for (const entry of OCCULT_SYMBOL_CATALOG) {
      expect(entry.name.trim().length).toBeGreaterThan(8);
      expect(entry.sourceWork.trim().length).toBeGreaterThan(6);
      expect(entry.tradition.trim().length).toBeGreaterThan(4);
      expect(entry.historicalOrigin.trim().length).toBeGreaterThan(6);
      expect(entry.periodOrAuthor.trim().length).toBeGreaterThan(4);
      expect(entry.note.trim().length).toBeGreaterThan(24);
      expect(entry.description.trim().length).toBeGreaterThan(35);
      expect(entry.defaultColorHex).toMatch(/^#[0-9a-fA-F]{6}$/);

      const combined = `${entry.name} ${entry.sourceWork} ${entry.tradition} ${entry.historicalOrigin} ${entry.periodOrAuthor} ${entry.note} ${entry.description}`;
      expect(combined).not.toMatch(forbiddenPlaceholderPattern);
      expect(combined).not.toContain('\u2014');

      expect(getOccultSymbolMeta(entry.id)).toBe(entry);
      expect(getCrowleyFloorSigilMeta(entry.id).id).toBe(entry.id);
    }

    const byId = new Map(OCCULT_SYMBOL_CATALOG.map((e) => [e.id, e]));
    expect(byId.get('unicursal_hexagram')?.sourceWork).toMatch(/Reguli/i);
    expect(byId.get('monas_hieroglyphica')?.periodOrAuthor).toMatch(/John Dee.*1564/i);
    expect(byId.get('philosophers_stone')?.sourceWork).toMatch(/Atalanta Fugiens/i);
    expect(byId.get('ouroboros_hen_to_pan')?.sourceWork).toMatch(/Chrysopoea/i);
    expect(byId.get('eye_of_horus_wedjat')?.historicalOrigin).toMatch(/Egypt/i);
    expect(byId.get('eliphas_levi_pentagram')?.sourceWork).toMatch(/Dogme et Rituel/i);
    expect(byId.get('sigil_of_lucifer')?.sourceWork).toMatch(/Grimorium Verum/i);
  });

  it('cycles seamlessly through all 28 sigils via getCrowleyFloorSigilIdByIndex across 60+ placements and negative indices', () => {
    const seen = new Set<CrowleyFloorSigilId>();
    for (let i = 0; i < 64; i++) {
      const id = getCrowleyFloorSigilIdByIndex(i);
      expect(EXPECTED_IDS).toContain(id);
      seen.add(id);
    }
    expect(seen.size).toBe(28);

    expect(getCrowleyFloorSigilIdByIndex(0)).toBe('unicursal_hexagram');
    expect(getCrowleyFloorSigilIdByIndex(11)).toBe('enochian_sigillum_dei');
    expect(getCrowleyFloorSigilIdByIndex(12)).toBe('monas_hieroglyphica');
    expect(getCrowleyFloorSigilIdByIndex(27)).toBe('sigil_of_lucifer');
    expect(getCrowleyFloorSigilIdByIndex(28)).toBe('unicursal_hexagram');
    expect(getCrowleyFloorSigilIdByIndex(-1)).toBe('sigil_of_lucifer');
    expect(getCrowleyFloorSigilIdByIndex(-29)).toBe('sigil_of_lucifer');
    expect(getCrowleyFloorSigilIdByIndex(Number.NaN)).toBe('unicursal_hexagram');
  });

  it('gracefully handles JSDOM null 2D canvas context without throwing and configures 512x512 CanvasTexture', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    for (const id of EXPECTED_IDS) {
      const tex = createCrowleyFloorSigilTexture(id);
      expect(tex).toBeInstanceOf(THREE.CanvasTexture);
      expect(tex.colorSpace).toBe(THREE.SRGBColorSpace);
      expect((tex.image as HTMLCanvasElement).width).toBe(512);
      expect((tex.image as HTMLCanvasElement).height).toBe(512);
    }
  });

  it('renders every one of the 28 sigils cleanly within 512x512 bounds (including when ellipse/setLineDash are absent)', () => {
    for (const omitOptionalMethods of [false, true]) {
      for (const id of EXPECTED_IDS) {
        const rec = createMockCanvas2D({ omitOptionalMethods });
        expect(() => renderCrowleyFloorSigilToContext(rec.ctx, id)).not.toThrow();

        expect(rec.clearRectCalls).toEqual([[0, 0, 512, 512]]);
        expect(rec.hasNonFiniteCoord).toBe(false);
        expect(rec.outOfBoundsCoords).toEqual([]);
        expect(rec.strokeCount).toBeGreaterThanOrEqual(12);
        expect(rec.arcCount + rec.lineToCount + rec.curveCount).toBeGreaterThanOrEqual(28);
      }
    }
  });

  it('inscribes authentic Hebrew, Greek, Latin, Runic, and Enochian glyphs on all 28 plates without SMP tofu characters', () => {
    const captureTexts = (id: CrowleyFloorSigilId): string[] => {
      const rec = createMockCanvas2D();
      renderCrowleyFloorSigilToContext(rec.ctx, id);
      for (const txt of rec.texts) {
        for (const ch of txt) {
          expect(ch.codePointAt(0)!).toBeLessThanOrEqual(0xffff);
        }
      }
      return rec.texts;
    };

    // 1. Unicursal Hexagram (Liber Reguli)
    const hexTexts = captureTexts('unicursal_hexagram');
    expect(hexTexts).toContain('93');
    expect(hexTexts).toContain('A∴A∴');
    expect(hexTexts).toContain('ΘΕΛΗΜΑ');

    // 2. Babalon Heptagram (Great Seal of A∴A∴)
    const babalonJoined = captureTexts('babalon_heptagram').join('');
    expect(babalonJoined).toContain('BABALON');
    expect(babalonJoined).toContain('S·I·G·I·L·L·V·M');
    expect(babalonJoined).toContain('156');
    expect(babalonJoined).toContain('A∴A∴');

    // 3. Abramelin ABRAHADABRA 11x11 Square
    const abraTexts = captureTexts('abrahadabra_square');
    expect(abraTexts).toContain('418');
    expect(abraTexts).toContain('5 = 6');
    expect(abraTexts).toContain('93');
    const singleLetters = abraTexts.filter((t) => t.length === 1);
    expect(singleLetters).toHaveLength(121);
    expect(singleLetters.slice(5 * 11, 6 * 11).join('')).toBe('ABRAHADABRA');

    // 4. Hermetic Rose Cross Lamen (22 Hebrew Letters + INRI)
    const rcTexts = captureTexts('rose_cross_lamen');
    for (const mother of ['א', 'מ', 'ש']) expect(rcTexts).toContain(mother);
    for (const dbl of ['ב', 'ג', 'ד', 'כ', 'פ', 'ר', 'ת']) expect(rcTexts).toContain(dbl);
    for (const simple of ['ה', 'ו', 'ז', 'ח', 'ט', 'י', 'ל', 'נ', 'ס', 'ע', 'צ', 'ק']) {
      expect(rcTexts).toContain(simple);
    }
    expect(rcTexts.filter((t) => ['I', 'N', 'R'].includes(t))).toHaveLength(4);

    // 5. Liber XXV Star Ruby Seal
    const rubyJoined = captureTexts('star_ruby_seal').join('');
    expect(rubyJoined).toContain('ΝΥΙΤ');
    expect(rubyJoined).toContain('ΘΗΡΙΟΝ');
    expect(rubyJoined).toContain('ΗΑΔΙΤ');
    expect(rubyJoined).toContain('ΒΑΒΑΛΟΝ');
    expect(rubyJoined).toContain('ΑΠΟ·ΠΑΝΤΟΣ·ΚΑΚΟΔΑΙΜΟΝΟΣ');

    // 6. Triangle of Art
    const triTexts = captureTexts('triangle_of_art');
    expect(triTexts.some((t) => t.replace(/\s+/g, '') === 'TETRAGRAMMATON')).toBe(true);
    expect(triTexts.some((t) => t.replace(/\s+/g, '') === 'ANAPHAXETON')).toBe(true);
    expect(triTexts.some((t) => t.replace(/\s+/g, '') === 'PRIMEUMATON')).toBe(true);
    expect(triTexts).toContain('MI');
    expect(triTexts).toContain('CHA');
    expect(triTexts).toContain('EL');
    expect(triTexts).toContain('ZAX');
    expect(triTexts).toContain('333');

    // 7. Tree of Life Floor Blueprint
    const treeTexts = captureTexts('tree_of_life_floor');
    for (const roman of ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']) {
      expect(treeTexts).toContain(roman);
    }
    expect(treeTexts).toContain('777');

    // 8. Planetary Kamea of Saturn
    const saturnTexts = captureTexts('saturn_kamea');
    for (let n = 1; n <= 9; n++) expect(saturnTexts).toContain(String(n));
    expect(saturnTexts).toContain('15');
    expect(saturnTexts).toContain('45');
    const saturnJoined = saturnTexts.join('');
    expect(saturnJoined).toContain('ZAZEL');
    expect(saturnJoined).toContain('AGIEL');

    // 9. Invoking Hexagram of Sol & Sigil of Sorath (666)
    const solJoined = captureTexts('sol_kamea_hexagram').join('');
    expect(solJoined).toContain('SORATH');
    expect(solJoined).toContain('TIPHARETH');
    expect(solJoined).toContain('666');

    // 10. Sixteen-House Geomantic Shield Chart
    const geoTexts = captureTexts('geomantic_shield');
    for (const house of ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XVI']) {
      expect(geoTexts).toContain(house);
    }
    expect(geoTexts.some((t) => t.includes('XIII'))).toBe(true);
    expect(geoTexts.some((t) => t.includes('XIV'))).toBe(true);
    expect(geoTexts.some((t) => t.includes('XV'))).toBe(true);

    // 11. Stele of Revealing Winged Solar Disk of Hadit
    const haditTexts = captureTexts('winged_disk_hadit');
    expect(haditTexts.some((t) => t.replace(/\s+/g, '') === 'HADIT')).toBe(true);
    expect(haditTexts).toContain('STELE 666');

    // 12. John Dee & Crowley's Sigillum Dei Aemeth (exact 40 circumference letters + apex cross)
    const enochianRec = createMockCanvas2D();
    renderCrowleyFloorSigilToContext(enochianRec.ctx, 'enochian_sigillum_dei');
    const enochianTexts = enochianRec.texts;
    for (const angel of ['SABATHIEL', 'ZEDEKIEL', 'MADIMIEL', 'SEMELIEL', 'NOGAHEL', 'CORABIEL', 'LEVANAEL']) {
      expect(enochianTexts).toContain(angel);
    }
    expect(enochianTexts).toContain('✝');
    for (const ch of ['El', 'lx', 'al', 'ac', 'to']) {
      expect(enochianTexts).toContain(ch);
    }
    const singleCircumferenceLetters = enochianTexts.filter((t) => t.length === 1 && t !== '✝');
    expect(singleCircumferenceLetters).toHaveLength(40);
    expect(singleCircumferenceLetters.join('')).toBe('Thalgaoslngeihotrmaaonhlweonitnaotghetgl');

    // 13-28. Newly Added Historical Occult Symbols
    const monasJoined = captureTexts('monas_hieroglyphica').join('');
    expect(monasJoined).toContain('MONAS');
    expect(monasJoined).toContain('1564');

    const stoneJoined = captureTexts('philosophers_stone').join('');
    expect(stoneJoined).toContain('PHILOSOPHORVM');
    expect(stoneJoined).toContain('1617');

    const ouroborosTexts = captureTexts('ouroboros_hen_to_pan');
    expect(ouroborosTexts).toContain('ἓν τὸ πᾶν');
    expect(ouroborosTexts).toContain('HEN TO PAN');

    const horusTexts = captureTexts('eye_of_horus_wedjat');
    for (const frac of ['1/2', '1/4', '1/8', '1/16', '1/32', '1/64']) {
      expect(horusTexts).toContain(frac);
    }

    const triaJoined = captureTexts('tria_prima_mandala').join('');
    expect(triaJoined).toContain('SVLFVR');
    expect(triaJoined).toContain('MERCVRIVS');
    expect(triaJoined).toContain('SAL');

    const caduceusJoined = captureTexts('caduceus_hermes').join('');
    expect(caduceusJoined).toContain('TRISMEGISTVS');
    expect(caduceusJoined).toContain('KERYKEION');

    const archangelsTexts = captureTexts('seal_of_seven_archangels');
    for (const archangel of ['MICHAEL', 'GABRIEL', 'SAMAEL', 'RAPHAEL', 'ZADKIEL', 'ANAEL', 'CASSIEL']) {
      expect(archangelsTexts).toContain(archangel);
    }

    const ankhJoined = captureTexts('ankh_djed_sanctum').join('');
    expect(ankhJoined).toContain('ANKH');
    expect(ankhJoined).toContain('DJED');

    const leviTexts = captureTexts('eliphas_levi_pentagram');
    const leviJoined = leviTexts.join('');
    expect(leviJoined).toContain('TE');
    expect(leviJoined).toContain('TRA');
    expect(leviJoined).toContain('GRAM');
    expect(leviJoined).toContain('MA');
    expect(leviJoined).toContain('TON');
    expect(leviTexts).toContain('הוה');
    expect(leviTexts).toContain('אדם');

    const leviathanJoined = captureTexts('leviathan_black_sulfur').join('');
    expect(leviathanJoined).toContain('SVLFVR NIGRVM');
    expect(leviathanJoined).toContain('LEVIATHAN');

    const goetiaJoined = captureTexts('goetia_secret_seal').join('');
    expect(goetiaJoined).toContain('SALOMONIS');
    expect(goetiaJoined).toContain('GOETIA');

    const tetractysTexts = captureTexts('pythagorean_tetractys');
    expect(tetractysTexts.filter((t) => ['י', 'ה', 'ו'].includes(t))).toHaveLength(10);

    const aegisJoined = captureTexts('aegishjalmur_helm').join('');
    expect(aegisJoined).toContain('ÆGISHJÁLMVR');
    expect(aegisJoined).toContain('ᚠᚢᚦᚨᚱᚲ');

    const chaosJoined = captureTexts('chaos_star_eightfold').join('');
    expect(chaosJoined).toContain('CHAOS');
    expect(chaosJoined).toContain('EIGHTFOLD');

    const provJoined = captureTexts('eye_of_providence').join('');
    expect(provJoined).toContain('PROVIDENTIAE');

    const luciferJoined = captureTexts('sigil_of_lucifer').join('');
    expect(luciferJoined).toContain('GRIMORIVM VERVM');
    expect(luciferJoined).toContain('LVCIFER');
  });

  it('caches CanvasTextures per (sigilId, colorHex), supports custom colors, and evicts on dispose', () => {
    const rec = createMockCanvas2D();
    const getCtxSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockImplementation((() => rec.ctx) as unknown as typeof HTMLCanvasElement.prototype.getContext);

    const texA = createCrowleyFloorSigilTexture('unicursal_hexagram');
    const texB = createCrowleyFloorSigilTexture('unicursal_hexagram');
    expect(texA).toBe(texB);
    expect(getCtxSpy).toHaveBeenCalledTimes(1);

    const texCrimson = createCrowleyFloorSigilTexture('unicursal_hexagram', '#cc3344');
    expect(texCrimson).not.toBe(texA);
    expect(getCtxSpy).toHaveBeenCalledTimes(2);

    const texMonad = createCrowleyFloorSigilTexture('monas_hieroglyphica');
    expect(texMonad).not.toBe(texA);
    expect(getCtxSpy).toHaveBeenCalledTimes(3);

    texA.dispose();
    const texC = createCrowleyFloorSigilTexture('unicursal_hexagram');
    expect(texC).not.toBe(texA);
  });
});
