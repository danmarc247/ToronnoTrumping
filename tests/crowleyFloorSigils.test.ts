// @vitest-environment jsdom
import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CROWLEY_FLOOR_SIGIL_CATALOG,
  CROWLEY_FLOOR_SIGIL_SIZE,
  clearCrowleyFloorSigilCache,
  createCrowleyFloorSigilTexture,
  getCrowleyFloorSigilIdByIndex,
  getCrowleyFloorSigilMeta,
  renderCrowleyFloorSigilToContext,
  type CrowleyFloorSigilId
} from '../src/scene/CrowleyFloorSigils';

interface RecordedCanvas2D {
  ctx: CanvasRenderingContext2D;
  texts: string[];
  strokeCount: number;
  fillCount: number;
  arcCount: number;
  lineToCount: number;
  clearRectCalls: [number, number, number, number][];
}

function createMockCanvas2D(options?: { omitOptionalMethods?: boolean }): RecordedCanvas2D {
  const recorder: RecordedCanvas2D = {
    ctx: null as unknown as CanvasRenderingContext2D,
    texts: [],
    strokeCount: 0,
    fillCount: 0,
    arcCount: 0,
    lineToCount: 0,
    clearRectCalls: []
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
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(() => {
      recorder.lineToCount += 1;
    }),
    arc: vi.fn(() => {
      recorder.arcCount += 1;
    }),
    quadraticCurveTo: vi.fn(),
    bezierCurveTo: vi.fn(),
    stroke: vi.fn(() => {
      recorder.strokeCount += 1;
    }),
    fill: vi.fn(() => {
      recorder.fillCount += 1;
    }),
    strokeRect: vi.fn(() => {
      recorder.strokeCount += 1;
    }),
    fillRect: vi.fn(() => {
      recorder.fillCount += 1;
    }),
    fillText: vi.fn((text: string) => {
      recorder.texts.push(String(text));
    })
  };

  if (!options?.omitOptionalMethods) {
    mock.ellipse = vi.fn(() => {
      recorder.arcCount += 1;
    });
    mock.setLineDash = vi.fn();
  }

  recorder.ctx = mock as unknown as CanvasRenderingContext2D;
  return recorder;
}

const EXPECTED_IDS: readonly CrowleyFloorSigilId[] = [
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
  'enochian_sigillum_dei'
];

describe('CrowleyFloorSigils — 12 Authentic Crowley & Hermetic Floor Diagrams', () => {
  beforeEach(() => {
    clearCrowleyFloorSigilCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearCrowleyFloorSigilCache();
  });

  it('exports all 12 authentic Crowley/Hermetic floor sigils with real citations and zero placeholders', () => {
    expect(CROWLEY_FLOOR_SIGIL_CATALOG).toHaveLength(12);
    expect(CROWLEY_FLOOR_SIGIL_SIZE).toBe(512);

    const ids = CROWLEY_FLOOR_SIGIL_CATALOG.map((entry) => entry.id);
    expect(ids).toEqual(EXPECTED_IDS);
    expect(new Set(ids).size).toBe(12);

    const forbiddenPlaceholderPattern = /\b(todo|tbd|placeholder|generic|fake|lorem|ipsum|dummy)\b/i;

    for (const entry of CROWLEY_FLOOR_SIGIL_CATALOG) {
      expect(entry.name.trim().length).toBeGreaterThan(8);
      expect(entry.sourceWork.trim().length).toBeGreaterThan(6);
      expect(entry.tradition.trim().length).toBeGreaterThan(4);
      expect(entry.defaultColorHex).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(entry.description.trim().length).toBeGreaterThan(35);

      const combined = `${entry.name} ${entry.sourceWork} ${entry.tradition} ${entry.description}`;
      expect(combined).not.toMatch(forbiddenPlaceholderPattern);
    }

    // Verify authentic Crowley / Hermetic textual citations
    const byId = new Map(CROWLEY_FLOOR_SIGIL_CATALOG.map((e) => [e.id, e]));
    expect(byId.get('unicursal_hexagram')?.sourceWork).toMatch(/Reguli/i);
    expect(byId.get('babalon_heptagram')?.sourceWork).toMatch(/Liber 418|Equinox/i);
    expect(byId.get('abrahadabra_square')?.sourceWork).toMatch(/Liber AL/i);
    expect(byId.get('rose_cross_lamen')?.sourceWork).toMatch(/Equinox|Rose Cross|Liber O/i);
    expect(byId.get('star_ruby_seal')?.sourceWork).toMatch(/Liber XXV|Star Ruby/i);
    expect(byId.get('triangle_of_art')?.sourceWork).toMatch(/Goetia|Liber 418/i);
    expect(byId.get('tree_of_life_floor')?.sourceWork).toMatch(/Liber 777/i);
    expect(byId.get('saturn_kamea')?.sourceWork).toMatch(/Liber 777|Agrippa/i);
    expect(byId.get('sol_kamea_hexagram')?.sourceWork).toMatch(/Liber O|Liber 777/i);
    expect(byId.get('geomantic_shield')?.sourceWork).toMatch(/Geomancy|Equinox/i);
    expect(byId.get('winged_disk_hadit')?.sourceWork).toMatch(/Stele 666|Liber AL/i);
    expect(byId.get('enochian_sigillum_dei')?.sourceWork).toMatch(/Chanokh|Equinox|Dee/i);
  });

  it('cycles seamlessly through all 12 sigils via getCrowleyFloorSigilIdByIndex across 40+ placements and negative indices', () => {
    const seen = new Set<CrowleyFloorSigilId>();
    for (let i = 0; i < 42; i++) {
      const id = getCrowleyFloorSigilIdByIndex(i);
      expect(EXPECTED_IDS).toContain(id);
      seen.add(id);
    }
    expect(seen.size).toBe(12);

    expect(getCrowleyFloorSigilIdByIndex(0)).toBe('unicursal_hexagram');
    expect(getCrowleyFloorSigilIdByIndex(11)).toBe('enochian_sigillum_dei');
    expect(getCrowleyFloorSigilIdByIndex(12)).toBe('unicursal_hexagram');
    expect(getCrowleyFloorSigilIdByIndex(-1)).toBe('enochian_sigillum_dei');
    expect(getCrowleyFloorSigilIdByIndex(-13)).toBe('enochian_sigillum_dei');
    expect(getCrowleyFloorSigilMeta('star_ruby_seal').id).toBe('star_ruby_seal');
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

  it('renders every one of the 12 sigils cleanly onto a mocked 2D canvas context (including when ellipse/setLineDash are absent)', () => {
    for (const omitOptionalMethods of [false, true]) {
      for (const id of EXPECTED_IDS) {
        const rec = createMockCanvas2D({ omitOptionalMethods });
        expect(() => renderCrowleyFloorSigilToContext(rec.ctx, id)).not.toThrow();

        // Must clear to full 512x512 transparent canvas
        expect(rec.clearRectCalls).toEqual([[0, 0, 512, 512]]);
        // Every authentic diagram must issue rich fine-line vector strokes
        expect(rec.strokeCount).toBeGreaterThanOrEqual(8);
        expect(rec.arcCount + rec.lineToCount).toBeGreaterThanOrEqual(20);
      }
    }
  });

  it('inscribes exact authentic Hebrew, Greek, Latin, and Enochian esoteric details on each plate', () => {
    const captureTexts = (id: CrowleyFloorSigilId): string[] => {
      const rec = createMockCanvas2D();
      renderCrowleyFloorSigilToContext(rec.ctx, id);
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

    // 3. Abramelin ABRAHADABRA 11x11 Square
    const abraTexts = captureTexts('abrahadabra_square');
    expect(abraTexts).toContain('418');
    expect(abraTexts).toContain('5 = 6');
    expect(abraTexts).toContain('93');
    const singleLetters = abraTexts.filter((t) => t.length === 1);
    expect(singleLetters).toHaveLength(121); // exact 11 x 11 matrix
    expect(singleLetters.slice(5 * 11, 6 * 11).join('')).toBe('ABRAHADABRA');

    // 4. Hermetic Rose Cross Lamen (3 Mothers + 7 Doubles + 12 Simples = 22 Hebrew Letters + INRI)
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

    // 6. Triangle of Art (Goetia / 10th Aethyr ZAX): TETRAGRAMMATON / ANAPHAXETON / PRIMEUMATON + MI-CHA-EL vertex circles
    const triTexts = captureTexts('triangle_of_art');
    expect(triTexts.some((t) => t.replace(/\s+/g, '') === 'TETRAGRAMMATON')).toBe(true);
    expect(triTexts.some((t) => t.replace(/\s+/g, '') === 'ANAPHAXETON')).toBe(true);
    expect(triTexts.some((t) => t.replace(/\s+/g, '') === 'PRIMEUMATON')).toBe(true);
    expect(triTexts).toContain('MI');
    expect(triTexts).toContain('CHA');
    expect(triTexts).toContain('EL');
    expect(triTexts).toContain('ZAX');
    expect(triTexts).toContain('333');

    // 7. Tree of Life Floor Blueprint (10 Sephiroth + Liber 777)
    const treeTexts = captureTexts('tree_of_life_floor');
    for (const roman of ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']) {
      expect(treeTexts).toContain(roman);
    }
    expect(treeTexts).toContain('777');

    // 8. Planetary Kamea of Saturn (3x3 = 15, 45, Zazel / Agiel)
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

    // 12. John Dee & Crowley's Sigillum Dei Aemeth
    const enochianTexts = captureTexts('enochian_sigillum_dei');
    for (const angel of ['SABATHIEL', 'ZEDEKIEL', 'MADIMIEL', 'SEMELIEL', 'NOGAHEL', 'CORABIEL', 'LEVANAEL']) {
      expect(enochianTexts).toContain(angel);
    }
    expect(enochianTexts).toContain('✝');
    for (const ch of ['El', 'lx', 'al', 'ac', 'to']) {
      expect(enochianTexts).toContain(ch);
    }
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

    texA.dispose();
    const texC = createCrowleyFloorSigilTexture('unicursal_hexagram');
    expect(texC).not.toBe(texA);
  });
});
