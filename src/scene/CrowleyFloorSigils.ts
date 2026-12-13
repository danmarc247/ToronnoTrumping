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
  | 'enochian_sigillum_dei'
  | 'monas_hieroglyphica'
  | 'philosophers_stone'
  | 'ouroboros_hen_to_pan'
  | 'eye_of_horus_wedjat'
  | 'tria_prima_mandala'
  | 'caduceus_hermes'
  | 'seal_of_seven_archangels'
  | 'ankh_djed_sanctum'
  | 'eliphas_levi_pentagram'
  | 'leviathan_black_sulfur'
  | 'goetia_secret_seal'
  | 'pythagorean_tetractys'
  | 'aegishjalmur_helm'
  | 'chaos_star_eightfold'
  | 'eye_of_providence'
  | 'sigil_of_lucifer';

export type CrowleySigilId = CrowleyFloorSigilId;

export interface CrowleyFloorSigilMeta {
  id: CrowleyFloorSigilId;
  name: string;
  sourceWork: string;
  tradition: string;
  defaultColorHex: string;
  description: string;
}

export interface OccultSymbolMeta extends CrowleyFloorSigilMeta {
  historicalOrigin: string;
  periodOrAuthor: string;
  note: string;
}

export const OCCULT_SYMBOL_CATALOG: readonly OccultSymbolMeta[] = [
  {
    id: 'unicursal_hexagram',
    name: 'Unicursal Hexagram of Thelema',
    sourceWork: 'Liber V vel Reguli & The Book of Thoth',
    tradition: 'Thelema / A∴A∴',
    historicalOrigin: 'Thelema (adapted from Giordano Bruno and Hermetic geometry)',
    periodOrAuthor: 'Aleister Crowley, c. 1907-1944',
    defaultColorHex: '#f0c15a',
    note: 'Continuous six-segment star uniting the six classical planetary vertices around a five-petalled Rose of Thelema.',
    description:
      'Continuous six-segment unicursal hexagram uniting the six planetary corners of Liber O with the central five-petalled Rose of Thelema, 93, and A∴A∴ proportions.'
  },
  {
    id: 'babalon_heptagram',
    name: 'Great Seal of the A∴A∴ (Star of Babalon)',
    sourceWork: 'Liber 418 (The Vision and the Voice) & The Equinox I:1',
    tradition: 'Thelema / A∴A∴',
    historicalOrigin: 'Thelema / Enochian Visionary Tradition',
    periodOrAuthor: 'Aleister Crowley, 1909-1911',
    defaultColorHex: '#e45163',
    note: 'Acute {7/3} Star of Babalon enclosing the Vesica Piscis Grail cross, B-A-B-A-L-O-N sectors, and 156 core.',
    description:
      'Acute {7/3} seven-pointed Star of Babalon framed by B·A·B·A·L·O·N rays, S·I·G·I·L·L·V·M ring, Vesica Piscis Grail cross, and 156 core.'
  },
  {
    id: 'abrahadabra_square',
    name: 'Abramelin ABRAHADABRA Talismanic Square',
    sourceWork: 'Liber AL vel Legis III:47 & Liber V vel Reguli',
    tradition: 'Thelema / Abramelin Qabalah',
    historicalOrigin: 'The Book of Abramelin & Thelemic Qabalah',
    periodOrAuthor: 'Abraham of Worms (c. 1458) / Aleister Crowley (1904)',
    defaultColorHex: '#ebb64e',
    note: 'Eleven-by-eleven letter matrix centered on the cross of ABRAHADABRA (418), uniting the 5=6 Pentagram and Hexagram keys.',
    description:
      'Eleven-by-eleven Abramelin letter matrix centered upon the cross of ABRAHADABRA (418), uniting the 5=6 Pentagram and Hexagram keys.'
  },
  {
    id: 'rose_cross_lamen',
    name: 'Hermetic Rose Cross Lamen',
    sourceWork: 'The Equinox I:3 (Ritual of the Rose Cross) & Liber O',
    tradition: 'Hermetic Order of the Golden Dawn / Thelema',
    historicalOrigin: 'Rosicrucianism & Hermetic Order of the Golden Dawn',
    periodOrAuthor: 'S. L. MacGregor Mathers / Aleister Crowley, 1888-1910',
    defaultColorHex: '#e3856e',
    note: 'Floriated equal-armed cross with I·N·R·I rays, vector elements, Tria Prima triads, and the 22 Hebrew petals.',
    description:
      'Floriated Rosicrucian cross with I·N·R·I corner rays, elemental triangles, Tria Prima triads, and concentric 22-petal Hebrew Rose: 3 Mothers, 7 Doubles, and 12 Simples.'
  },
  {
    id: 'star_ruby_seal',
    name: 'Liber XXV (The Star Ruby) Pentagram Seal',
    sourceWork: 'Liber XXV: The Star Ruby (The Book of Lies, Ch. 25)',
    tradition: 'Thelema',
    historicalOrigin: 'Thelema (Ritual of the Pentagram)',
    periodOrAuthor: 'Aleister Crowley, 1913',
    defaultColorHex: '#df4d60',
    note: 'Thelemic banishing pentagram guarded by ΝΥΙΤ (North), ΘΗΡΙΟΝ (East), ΗΑΔΙΤ (South), and ΒΑΒΑΛΟΝ (West).',
    description:
      'Thelemic pentagram seal guarded at the four quarters by ΘΗΡΙΟΝ, ΝΥΙΤ, ΒΑΒΑΛΟΝ, and ΗΑΔΙΤ around the central ΑΠΟ ΠΑΝΤΟΣ ΚΑΚΟΔΑΙΜΟΝΟΣ banishing ring.'
  },
  {
    id: 'triangle_of_art',
    name: 'Goetic & 10th Aethyr ZAX Triangle of Art',
    sourceWork: 'The Book of the Goetia (ed. Crowley, 1904) & Liber 418 (ZAX)',
    tradition: 'Solomonic Goetia / Enochian',
    historicalOrigin: 'The Lesser Key of Solomon (Ars Goetia)',
    periodOrAuthor: '17th century grimoire / Mathers & Crowley, 1904',
    defaultColorHex: '#d9a44b',
    note: 'Equilateral evocation triangle bordered by TETRAGRAMMATON, ANAPHAXETON, and PRIMEUMATON with MI-CHA-EL vertex seals.',
    description:
      'Equilateral Solomonic Triangle of Manifestation bordered by TETRAGRAMMATON, ANAPHAXETON, and PRIMEUMATON enclosing the scrying speculum of the 10th Aethyr.'
  },
  {
    id: 'tree_of_life_floor',
    name: 'Ten Sephiroth & Lightning Flash Floor Blueprint',
    sourceWork: 'Liber 777 vel Prolegomena Symbolica',
    tradition: 'Hermetic Qabalah / Thelema',
    historicalOrigin: 'Kabbalah & Hermetic Qabalah (Kircher Arrangement)',
    periodOrAuthor: 'Athanasius Kircher (1652) / Aleister Crowley (1909)',
    defaultColorHex: '#f1c964',
    note: 'Architectural map of the 10 Sephiroth, invisible Daath, all 22 Kircher paths, Pillars of Boaz and Jachin, and Lightning Flash.',
    description:
      'Architectural floor plan of the 10 Sephiroth (plus invisible Daath), all 22 Kircher paths, the Three Pillars, and the descending Flaming Sword zigzag.'
  },
  {
    id: 'saturn_kamea',
    name: 'Planetary Kamea of Saturn & Sigils of Zazel and Agiel',
    sourceWork: 'Liber 777 & Agrippa, De Occulta Philosophia II:22',
    tradition: 'Hermetic Planetary Magick',
    historicalOrigin: 'Renaissance Planetary Magick (Lo Shu 3x3 Magic Square)',
    periodOrAuthor: 'Heinrich Cornelius Agrippa, 1533',
    defaultColorHex: '#b4c0d8',
    note: 'Order-3 Saturnian Kamea (line sum 15, total 45) overlaid with Agrippa woodcut seals of Saturn, Agiel, and Zazel.',
    description:
      'Authentic 3x3 Saturnian Magic Square (4-9-2 / 3-5-7 / 8-1-6, line sum 15, total 45) overlaid with the Agrippan Seal of Saturn and traces of Agiel and Zazel.'
  },
  {
    id: 'sol_kamea_hexagram',
    name: 'Invoking Hexagram of Sol & Sigil of Sorath (666)',
    sourceWork: 'Liber O vel Manus et Sagittae & Agrippa II:22 (Kamea of Sol)',
    tradition: 'Golden Dawn / Thelema',
    historicalOrigin: 'Hermetic Solar Magick & 6x6 Kamea of the Sun',
    periodOrAuthor: 'Heinrich Cornelius Agrippa (1533) / Aleister Crowley (1909)',
    defaultColorHex: '#f5bc44',
    note: 'Hexagram of Sol with Liber O planetary vertices, Solar Kamea keys (6, 36, 111, 666), and Agrippa woodcut Sigil of Sorath.',
    description:
      'Planetary Hexagram of Sol with the six outer Liber O planetary vertices, central solar disk, Solar Kamea keys (6, 36, 111, 666), and Agrippan seal of Sorath.'
  },
  {
    id: 'geomantic_shield',
    name: 'Sixteen-House Geomantic Shield Chart',
    sourceWork: 'A Handbook of Geomancy (The Equinox I:2 / Liber XCVI)',
    tradition: 'Hermetic / Crowleyan Geomancy',
    historicalOrigin: 'Medieval Arabic and European Geomancy (Ilm al-Raml)',
    periodOrAuthor: 'Aleister Crowley, The Equinox I:2 (1909)',
    defaultColorHex: '#dcb66c',
    note: 'Heraldic 16-house shield presenting 4 Mothers, 4 transposed Daughters, 4 Nephews, 2 Witnesses, even-parity Judge, and Reconciler.',
    description:
      'Heraldic 16-house Geomantic Shield displaying 4 Mothers, 4 transposed Daughters, 4 Nephews, 2 Witnesses, Judge, and Reconciler with exact parity dot patterns.'
  },
  {
    id: 'winged_disk_hadit',
    name: 'Stele of Revealing Winged Solar Disk of Hadit',
    sourceWork: 'Stele 666 (Stele of Ankh-ef-en-Khonsu) & Liber AL vel Legis',
    tradition: 'Thelema / Egyptian Hermeticism',
    historicalOrigin: 'Ancient Egyptian 25th-26th Dynasty Funerary Stele (Cairo A 9422)',
    periodOrAuthor: 'c. 680 BCE / Aleister Crowley, 1904',
    defaultColorHex: '#efa944',
    note: 'Winged solar globe of Behdety/Hadit flanked by twin uraei cobras bearing ankhs beneath the seven-star arch of Nuit.',
    description:
      'Geometric Egyptian winged solar globe of Hadit flanked by twin uraei cobras bearing ankhs, sweeping tri-tier feathers, and Nuit star-arch.'
  },
  {
    id: 'enochian_sigillum_dei',
    name: 'Sigillum Dei Aemeth (Dee & Liber Chanokh Plate)',
    sourceWork: 'Sloane MS 3188 & Liber Chanokh (The Equinox I:7)',
    tradition: 'Enochian Magick / Thelema',
    historicalOrigin: 'Medieval Liber Juratus & Elizabethan Enochian Magick',
    periodOrAuthor: 'John Dee & Edward Kelley (1582) / Aleister Crowley (1912)',
    defaultColorHex: '#ead07b',
    note: '40-cell outer rim crowned by the apex cross, outer heptagon with 7 Archangels, {7/2} heptagram, inner heptagon, and upright pentagram.',
    description:
      'Sacred geometry of the Seal of the Truth of God: 40-cell outer letter rim, outer heptagon of the seven archangels, {7/2} heptagram, inner heptagon, and upright pentagram.'
  },
  {
    id: 'monas_hieroglyphica',
    name: 'Monas Hieroglyphica (Hieroglyphic Monad)',
    sourceWork: 'Monas Hieroglyphica (Antwerp, 1564)',
    tradition: 'Elizabethan Hermeticism / Alchemy',
    historicalOrigin: 'Renaissance Hermetic Alchemy and Astrology',
    periodOrAuthor: 'John Dee, 1564',
    defaultColorHex: '#e7c56e',
    note: 'Composite glyph combining Crescent Moon, Solar circled dot, Cross of the four Elements, and Aries fire horns.',
    description:
      'Esoteric glyph invented by John Dee in 1564 uniting from top to bottom the crescent Moon, solar circled dot, elemental Cross, and Aries horns of fire.'
  },
  {
    id: 'philosophers_stone',
    name: 'Philosopher Stone (Squared Circle of Atalanta Fugiens)',
    sourceWork: 'Atalanta Fugiens, Emblem XXI (Oppenheim, 1617)',
    tradition: 'Rosicrucian Alchemy / Hermeticism',
    historicalOrigin: 'Early Modern European Alchemy',
    periodOrAuthor: 'Michael Maier & Matthias Merian, 1617',
    defaultColorHex: '#df8c56',
    note: 'Outer circle enclosing an equilateral triangle, an inscribed square, and an inner solar circle of the Magnum Opus.',
    description:
      'Classical 17th-century alchemical emblem of the Philosopher Stone: outer celestial circle enclosing triangle, inscribed square, and central solar circle.'
  },
  {
    id: 'ouroboros_hen_to_pan',
    name: 'Ouroboros of Cleopatra (Hen to Pan)',
    sourceWork: 'Chrysopoea of Cleopatra (Codex Marcianus gr. 299)',
    tradition: 'Hellenistic Alchemy / Hermeticism',
    historicalOrigin: 'Ancient Egypt & Greco-Egyptian Alchemy',
    periodOrAuthor: 'Cleopatra the Alchemist, c. 3rd century CE',
    defaultColorHex: '#dfd3b4',
    note: 'Serpent devouring its own tail in dual dark-and-spotted alchemical ring around the Greek motto Hen to Pan ("All is One").',
    description:
      'Ancient alchemical emblem from the Chrysopoea of Cleopatra depicting a self-devouring serpent around the Greek inscription Hen to Pan ("All is One").'
  },
  {
    id: 'eye_of_horus_wedjat',
    name: 'Eye of Horus (Wedjat & Egyptian Fractions)',
    sourceWork: 'Pyramid Texts & Rhind Mathematical Papyrus Tradition',
    tradition: 'Ancient Egyptian Religion / Hermeticism',
    historicalOrigin: 'Ancient Egypt (Old Kingdom onward)',
    periodOrAuthor: 'c. 2600 BCE onward',
    defaultColorHex: '#ecc86e',
    note: 'Left Wedjat eye of healing and royal protection framed by the six traditional Egyptian hekat fraction glyphs (1/2 to 1/64).',
    description:
      'Stylized Egyptian left Wedjat eye with falcon cheek mark, cosmetic line, and coiled spiral surrounded by the six classical fraction markers totaling 63/64.'
  },
  {
    id: 'tria_prima_mandala',
    name: 'Alchemical Tria Prima & Four Classical Elements Mandala',
    sourceWork: 'Paracelsian Spagyric Alchemy & Liber 777',
    tradition: 'Western Alchemy / Hermeticism',
    historicalOrigin: 'Renaissance Spagyric Alchemy',
    periodOrAuthor: 'Paracelsus (1493-1541) & Basil Valentine',
    defaultColorHex: '#e46a4d',
    note: 'Vector mandala uniting Sulfur (soul), Mercury (spirit), and Salt (body) with the four classical Aristotelian elemental triangles.',
    description:
      'Alchemical mandala pairing Paracelsus Tria Prima (Sulfur, Mercury, Salt) inside the central triad with the four Aristotelian element glyphs (Fire, Water, Air, Earth).'
  },
  {
    id: 'caduceus_hermes',
    name: 'Caduceus of Hermes Trismegistus (Kerykeion)',
    sourceWork: 'Hermetica & Classical Greco-Egyptian Iconography',
    tradition: 'Hermeticism / Alchemy',
    historicalOrigin: 'Mesopotamian Ningishzida & Classical Greek Herald Staff',
    periodOrAuthor: 'Classical Antiquity / Hellenistic Hermetica',
    defaultColorHex: '#d7b874',
    note: 'Winged herald staff entwined by twin opposing serpents beneath a solar crown, emblem of Hermes-Thoth and chemical Mercury.',
    description:
      'Winged staff of Hermes Trismegistus entwined by twin symmetrical serpents representing equilibrium of opposing alchemical currents.'
  },
  {
    id: 'seal_of_seven_archangels',
    name: 'Heptagram Seal of the Seven Archangels',
    sourceWork: 'Heptameron & Complete Book of Magic Science',
    tradition: 'Solomonic & Planetary Angelology',
    historicalOrigin: 'Medieval & Renaissance Ceremonial Magic',
    periodOrAuthor: 'Pseudo-Pietro d Abano (1565) / Frederick Hockley (19th c.)',
    defaultColorHex: '#d5c7b2',
    note: 'Interlaced {7/2} planetary heptagram attributing the seven classical planets and archangels around a central AGLA sanctum.',
    description:
      'Traditional seven-pointed planetary seal linking Michael, Gabriel, Samael, Raphael, Zadkiel, Anael, and Cassiel with the seven classical celestial bodies.'
  },
  {
    id: 'ankh_djed_sanctum',
    name: 'Ankh & Djed Pillar Sanctum Seal',
    sourceWork: 'Egyptian Book of the Dead & Memphite Theology',
    tradition: 'Ancient Egyptian / Kemetic Hermeticism',
    historicalOrigin: 'Ancient Egypt (Old to New Kingdom)',
    periodOrAuthor: 'Ancient Egyptian Priesthood of Ptah and Osiris',
    defaultColorHex: '#ebbd52',
    note: 'Osirian four-barred Djed pillar of stability crowned by the Ankh key of life and flanked by twin Was scepters.',
    description:
      'Sacred Egyptian triad uniting the four-capital Djed pillar of Osirian stability, the Crux Ansata Ankh of eternal life, and flanking Was scepters.'
  },
  {
    id: 'eliphas_levi_pentagram',
    name: 'Microcosmic Pentagram of Eliphas Levi',
    sourceWork: 'Dogme et Rituel de la Haute Magie (Paris, 1855)',
    tradition: '19th-Century French Occultism / Qabalah',
    historicalOrigin: 'Modern Western Ceremonial Magick Revival',
    periodOrAuthor: 'Eliphas Levi (Alphonse Louis Constant), 1855',
    defaultColorHex: '#e7cf98',
    note: 'Interlaced upright pentagram inscribed with TE-TRA-GRAM-MA-TON, central Caduceus, Adam/Eve Hebrew letters, and the four Tarot weapons.',
    description:
      'Eliphas Levi 1855 talismanic pentagram of the Microcosm uniting TE-TRA-GRAM-MA-TON, central Caduceus, Sun and Moon, Mars and Venus, and elemental weapons.'
  },
  {
    id: 'leviathan_black_sulfur',
    name: 'Alchemical Black Sulfur (Leviathan Cross)',
    sourceWork: 'Traite de la Chymie (1670) & The Book of Signs (1955)',
    tradition: 'European Alchemy / Modern Esotericism',
    historicalOrigin: '17th-Century Alchemical Sublimation Notation',
    periodOrAuthor: 'Nicaise Le Febvre (1670) / Rudolf Koch (1955)',
    defaultColorHex: '#df5649',
    note: 'Two-barred cross rising from an infinity lemniscate, historically denoting black sulfur residue after alchemical sublimation.',
    description:
      'Historical alchemical glyph for black sulfur combining a two-barred Lorraine cross above a continuous infinity lemniscate and crucible framing.'
  },
  {
    id: 'goetia_secret_seal',
    name: 'Secret Seal of Solomon (Brazen Vessel)',
    sourceWork: 'The Lesser Key of Solomon (Ars Goetia)',
    tradition: 'Solomonic Grimoire Tradition',
    historicalOrigin: '17th-Century Solomonic Ceremonial Magic',
    periodOrAuthor: 'Sloane MS 2731 / Lemegeton Clavicula Salomonis',
    defaultColorHex: '#cf9e56',
    note: 'Brazen vessel seal of the 72 Goetic spirits featuring converging temple pillars, inverted chalice arch, and flanking linear sigils.',
    description:
      'Iconic Secret Seal of Solomon from the Ars Goetia used to seal the brazen vessel of the 72 spirits, flanked by traditional geometric spirit sigils.'
  },
  {
    id: 'pythagorean_tetractys',
    name: 'Pythagorean Tetractys & 72-Letter YHWH Triad',
    sourceWork: 'Pythagorean Decad & Jakob Bohme Kabbalistic Tradition',
    tradition: 'Pythagoreanism / Christian & Hermetic Kabbalah',
    historicalOrigin: 'Ancient Greek Pythagorean School & Renaissance Kabbalah',
    periodOrAuthor: 'Pythagoras (6th c. BCE) / Jakob Bohme (17th c.)',
    defaultColorHex: '#f0cf7b',
    note: 'Ten-point triangular Decad arranged in 1+2+3+4 rows carrying the ten-letter YHWH tetractys summing to 72 by gematria.',
    description:
      'Equilateral triangular arrangement of ten points across four harmonic tiers uniting Pythagorean cosmic proportion with the 72-value Hebrew Tetragrammaton.'
  },
  {
    id: 'aegishjalmur_helm',
    name: 'Aegishjalmur (Icelandic Helm of Awe)',
    sourceWork: 'Fafnismal (Poetic Edda) & Icelandic Galdrabok Manuscripts',
    tradition: 'Norse / Icelandic Galdr Magic',
    historicalOrigin: 'Norse Mythology & Early Modern Icelandic Staves',
    periodOrAuthor: '17th-Century Icelandic Grimoires (Huld Manuscript)',
    defaultColorHex: '#cad4e3',
    note: 'Eight radial trident staves bound by concentric rings and Elder Futhark runes to project protective awe.',
    description:
      'Traditional Icelandic magical stave composed of eight symmetrical trident arms crossed by protective crescent bars around a central solar ring.'
  },
  {
    id: 'chaos_star_eightfold',
    name: 'Eight-Pointed Star of Chaos (Chaosphere)',
    sourceWork: 'The Eternal Champion & Liber Null',
    tradition: 'Chaos Magick / Modern Esotericism',
    historicalOrigin: '20th-Century British Speculative Fiction & Chaos Magick',
    periodOrAuthor: 'Michael Moorcock (1960s) / Peter J. Carroll (1978)',
    defaultColorHex: '#d85f70',
    note: 'Eight barbed directional arrows radiating from an empty vortex hub to signify infinite possibility beyond fixed dogma.',
    description:
      'Eight-arrowed Symbol of Chaos radiating outward along cardinal and diagonal axes from a central void eye and notched compass ring.'
  },
  {
    id: 'eye_of_providence',
    name: 'Eye of Providence (Radiant Trinity Delta)',
    sourceWork: 'Iconologia & The Freemason Monitor (1797)',
    tradition: 'Renaissance Esotericism / Freemasonry',
    historicalOrigin: 'Late Renaissance Christian & Masonic Iconography',
    periodOrAuthor: 'Jacopo Pontormo (1525) / Thomas Smith Webb (1797)',
    defaultColorHex: '#f2ca6b',
    note: 'All-seeing eye enclosed within an equilateral delta and radiating 36-ray solar glory of watchful divine providence.',
    description:
      'Classical equilateral triangle framing the watchful Eye of Providence amidst a semicircular glory and radiant sunburst bezel.'
  },
  {
    id: 'sigil_of_lucifer',
    name: 'Sigil of Lucifer (Grimorium Verum Seal)',
    sourceWork: 'Grimorium Verum (True Grimoire, 18th Century)',
    tradition: 'Franco-Italian Grimoire Tradition',
    historicalOrigin: '18th-Century European Ceremonial Grimoires',
    periodOrAuthor: 'Grimorium Verum (c. 1750 / Alibeck printings)',
    defaultColorHex: '#dc5052',
    note: 'Angular V-chalice seal of the Light-Bearer combining crossed upper diagonals, inverted chevron, and twin spiral volutes.',
    description:
      'Authentic 18th-century Grimorium Verum seal of Lucifer featuring the wide crown bar, intersecting chalice diagonals, chevron, and outward spiral volutes.'
  }
] as const;

export const CROWLEY_FLOOR_SIGIL_CATALOG: readonly CrowleyFloorSigilMeta[] = OCCULT_SYMBOL_CATALOG;

export const CROWLEY_FLOOR_SIGIL_IDS: readonly CrowleyFloorSigilId[] = OCCULT_SYMBOL_CATALOG.map(
  (entry) => entry.id
);

const CATALOG_BY_ID = new Map<CrowleyFloorSigilId, OccultSymbolMeta>(
  OCCULT_SYMBOL_CATALOG.map((entry) => [entry.id, entry])
);

const canvasCache = new Map<string, HTMLCanvasElement>();
const textureCache = new Map<string, THREE.CanvasTexture>();

const SIZE = CROWLEY_FLOOR_SIGIL_SIZE;
const CX = SIZE / 2;
const CY = SIZE / 2;
const TAU = Math.PI * 2;
const SERIF_FONT = '"Palatino Linotype", "Book Antiqua", Georgia, serif';

export function getCrowleyFloorSigilMeta(sigilId: CrowleyFloorSigilId): CrowleyFloorSigilMeta {
  return CATALOG_BY_ID.get(sigilId) ?? OCCULT_SYMBOL_CATALOG[0];
}

export function getOccultSymbolMeta(sigilId: CrowleyFloorSigilId): OccultSymbolMeta {
  return CATALOG_BY_ID.get(sigilId) ?? OCCULT_SYMBOL_CATALOG[0];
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

function parseHexRgb(colorHex: string): [number, number, number] | null {
  const cleaned = colorHex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) {
    return [
      parseInt(cleaned.slice(1, 3), 16),
      parseInt(cleaned.slice(3, 5), 16),
      parseInt(cleaned.slice(5, 7), 16)
    ];
  }
  if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
    return [
      parseInt(cleaned[1] + cleaned[1], 16),
      parseInt(cleaned[2] + cleaned[2], 16),
      parseInt(cleaned[3] + cleaned[3], 16)
    ];
  }
  return null;
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const a = parseHexRgb(hexA);
  const b = parseHexRgb(hexB);
  if (!a || !b) return hexA;
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * k);
  const g = Math.round(a[1] + (b[1] - a[1]) * k);
  const bl = Math.round(a[2] + (b[2] - a[2]) * k);
  const toHex = (v: number): string => v.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`;
}

function withAlpha(colorHex: string, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  const rgb = parseHexRgb(colorHex);
  if (rgb) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${clamped.toFixed(3)})`;
  }
  return colorHex.trim();
}

interface EngravingPalette {
  core: string;
  halo: string;
  highlight: string;
  chalk: string;
}

function deriveEngravingPalette(baseColor: string): EngravingPalette {
  return {
    core: baseColor,
    halo: mixHex(baseColor, '#9b3c22', 0.34),
    highlight: mixHex(baseColor, '#fff4dc', 0.46),
    chalk: mixHex(baseColor, '#ebdcb8', 0.3)
  };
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
  shadowBlur = 4,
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

function strokeCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.stroke();
}

function fillCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.fill();
}

/**
 * Layered woodcut / antique brass engraving stroke:
 * outer warm halo + crisp engraved body + bright fine specular filament.
 */
function drawEngravedStroke(
  ctx: CanvasRenderingContext2D,
  tracePath: () => void,
  pal: EngravingPalette,
  lineWidth: number,
  alpha = 1,
  specular = true
): void {
  setInkStyle(ctx, pal.halo, lineWidth * 2.1, 8, alpha * 0.22);
  tracePath();
  ctx.stroke();

  setInkStyle(ctx, pal.core, lineWidth, 3.5, alpha * 0.96);
  tracePath();
  ctx.stroke();

  if (specular && lineWidth >= 1.5) {
    setInkStyle(ctx, pal.highlight, Math.max(0.75, lineWidth * 0.34), 0, alpha * 0.72);
    tracePath();
    ctx.stroke();
  }
}

function drawEngravedCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  pal: EngravingPalette,
  lineWidth: number,
  alpha = 1,
  specular = true
): void {
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
    },
    pal,
    lineWidth,
    alpha,
    specular
  );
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

function traceStarPolygon(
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
  return verts;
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
  const verts = traceStarPolygon(ctx, cx, cy, r, points, step, startAngle);
  ctx.stroke();
  return verts;
}

function drawEngravedStarPolygon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  points: number,
  step: number,
  pal: EngravingPalette,
  lineWidth: number,
  startAngle = -Math.PI / 2,
  alpha = 1
): [number, number][] {
  const verts = getPolygonVertices(cx, cy, r, points, startAngle);
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const idx = (i * step) % points;
        const [x, y] = verts[idx];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    },
    pal,
    lineWidth,
    alpha,
    true
  );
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

function drawWoodcutHatchBand(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  count: number,
  pal: EngravingPalette,
  alpha = 0.34,
  skew = 0.03
): void {
  setInkStyle(ctx, pal.chalk, 0.85, 1, alpha);
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + (i * TAU) / count;
    ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
    ctx.lineTo(cx + Math.cos(a + skew) * rOut, cy + Math.sin(a + skew) * rOut);
  }
  ctx.stroke();
}

function drawFourPointSparkle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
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

function drawGothicPlateBezel(
  ctx: CanvasRenderingContext2D,
  pal: EngravingPalette,
  rOuter = 242,
  rInner = 228,
  ticks = 72,
  cardinalStars = true
): void {
  drawEngravedCircle(ctx, CX, CY, rOuter, pal, 2.3, 0.94, true);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.56);
  strokeCircle(ctx, CX, CY, rOuter - 4);
  drawEngravedCircle(ctx, CX, CY, rInner, pal, 1.35, 0.78, false);

  if (ticks > 0) {
    // Minor graduation ticks
    setInkStyle(ctx, pal.chalk, 0.85, 1, 0.42);
    drawRadialTicks(ctx, CX, CY, rInner, rOuter - 4, ticks);

    // Major astrolabe/compass ticks every 6th mark
    const majorCount = Math.max(4, Math.round(ticks / 6));
    setInkStyle(ctx, pal.highlight, 1.35, 2, 0.75);
    drawRadialTicks(ctx, CX, CY, rInner - 3, rOuter, majorCount);
  }

  // Stippled chalk pearl beads along the outer rim
  const beadCount = Math.min(36, Math.max(12, Math.round(ticks / 2)));
  const rBead = (rOuter - 4 + rInner) * 0.5;
  setInkStyle(ctx, pal.highlight, 1, 2, 0.65);
  for (let i = 0; i < beadCount; i++) {
    const a = -Math.PI / 2 + (i * TAU) / beadCount + Math.PI / beadCount;
    fillCircle(ctx, CX + Math.cos(a) * rBead, CY + Math.sin(a) * rBead, 1.25);
  }

  if (cardinalStars) {
    setInkStyle(ctx, pal.highlight, 1, 3, 0.86);
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI * 0.75 + (i * Math.PI) / 2;
      drawFourPointSparkle(ctx, CX + Math.cos(a) * (rOuter + 2), CY + Math.sin(a) * (rOuter + 2), 5.2);
    }
  }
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

function drawAutoUprightEdgeLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  outwardDistance: number,
  font: string,
  color: string,
  cx = CX,
  cy = CY
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  const midX = (x1 + x2) * 0.5;
  const midY = (y1 + y2) * 0.5;
  if ((midX - cx) * nx + (midY - cy) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const px = midX + nx * outwardDistance;
  const py = midY + ny * outwardDistance;
  let angle = Math.atan2(dy, dx);
  if (angle > Math.PI / 2 || angle < -Math.PI / 2) {
    angle += Math.PI;
  }

  ctx.save();
  ctx.translate(px, py);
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

/* ============================================================================
 * VECTOR OCCULT GLYPH PRIMITIVES (Crisp, non-tofu vector symbols)
 * ========================================================================== */

function drawVectorElementGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  element: 'fire' | 'water' | 'air' | 'earth',
  pal: EngravingPalette,
  lineWidth = 1.6
): void {
  const up = element === 'fire' || element === 'air';
  const pts = getPolygonVertices(cx, cy, r, 3, up ? -Math.PI / 2 : Math.PI / 2);
  drawEngravedStroke(
    ctx,
    () => {
      traceClosedPoints(ctx, pts);
      if (element === 'air' || element === 'earth') {
        const barY = up ? cy - r * 0.14 : cy + r * 0.14;
        const barHalf = r * 0.72;
        ctx.moveTo(cx - barHalf, barY);
        ctx.lineTo(cx + barHalf, barY);
      }
    },
    pal,
    lineWidth,
    0.94,
    false
  );
}

function drawVectorTriaPrimaGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  prime: 'sulfur' | 'mercury' | 'salt' | 'black_sulfur',
  pal: EngravingPalette,
  lineWidth = 1.65
): void {
  drawEngravedStroke(
    ctx,
    () => {
      if (prime === 'sulfur') {
        const triCy = cy - r * 0.34;
        const triR = r * 0.52;
        const tri = getPolygonVertices(cx, triCy, triR, 3, -Math.PI / 2);
        traceClosedPoints(ctx, tri);
        const baseY = triCy + triR * 0.5;
        ctx.moveTo(cx, baseY);
        ctx.lineTo(cx, cy + r * 0.85);
        ctx.moveTo(cx - r * 0.44, cy + r * 0.44);
        ctx.lineTo(cx + r * 0.44, cy + r * 0.44);
      } else if (prime === 'mercury') {
        const cr = r * 0.4;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.1, cr, 0, TAU);
        ctx.moveTo(cx - cr * 0.95, cy - r * 0.65);
        ctx.arc(cx, cy - r * 0.65, cr * 0.95, Math.PI, 0, true);
        ctx.moveTo(cx, cy + cr - r * 0.1);
        ctx.lineTo(cx, cy + r * 0.88);
        ctx.moveTo(cx - r * 0.42, cy + r * 0.56);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.56);
      } else if (prime === 'salt') {
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, TAU);
        ctx.moveTo(cx - r * 0.66, cy);
        ctx.lineTo(cx + r * 0.66, cy);
      } else {
        // Black sulfur / Leviathan cross: double cross atop infinity lemniscate
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.92);
        ctx.lineTo(cx, cy + r * 0.25);
        ctx.moveTo(cx - r * 0.38, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.38, cy - r * 0.62);
        ctx.moveTo(cx - r * 0.48, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.24);
        const yL = cy + r * 0.56;
        const w = r * 0.72;
        const h = r * 0.4;
        ctx.moveTo(cx, yL);
        ctx.bezierCurveTo(cx + w * 0.45, yL - h, cx + w, yL - h, cx + w, yL);
        ctx.bezierCurveTo(cx + w, yL + h, cx + w * 0.45, yL + h, cx, yL);
        ctx.bezierCurveTo(cx - w * 0.45, yL - h, cx - w, yL - h, cx - w, yL);
        ctx.bezierCurveTo(cx - w, yL + h, cx - w * 0.45, yL + h, cx, yL);
      }
    },
    pal,
    lineWidth,
    0.96,
    true
  );
}

function drawVectorPlanetGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  planet: 'sol' | 'luna' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn',
  pal: EngravingPalette,
  lineWidth = 1.65
): void {
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      if (planet === 'sol') {
        ctx.arc(cx, cy, r * 0.78, 0, TAU);
      } else if (planet === 'luna') {
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.55, Math.PI * 0.55, false);
        ctx.quadraticCurveTo(cx + r * 0.2, cy, cx + Math.cos(-Math.PI * 0.55) * r * 0.78, cy + Math.sin(-Math.PI * 0.55) * r * 0.78);
      } else if (planet === 'venus') {
        ctx.arc(cx, cy - r * 0.25, r * 0.46, 0, TAU);
        ctx.moveTo(cx, cy + r * 0.21);
        ctx.lineTo(cx, cy + r * 0.85);
        ctx.moveTo(cx - r * 0.36, cy + r * 0.55);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.55);
      } else if (planet === 'mars') {
        ctx.arc(cx - r * 0.14, cy + r * 0.14, r * 0.46, 0, TAU);
        const sx = cx + r * 0.18;
        const sy = cy - r * 0.18;
        const tx = cx + r * 0.72;
        const ty = cy - r * 0.72;
        ctx.moveTo(sx, sy);
        ctx.lineTo(tx, ty);
        ctx.moveTo(tx - r * 0.34, ty);
        ctx.lineTo(tx, ty);
        ctx.lineTo(tx, ty + r * 0.34);
      } else if (planet === 'mercury') {
        ctx.arc(cx, cy - r * 0.08, r * 0.38, 0, TAU);
        ctx.moveTo(cx - r * 0.38, cy - r * 0.62);
        ctx.arc(cx, cy - r * 0.62, r * 0.38, Math.PI, 0, true);
        ctx.moveTo(cx, cy + r * 0.3);
        ctx.lineTo(cx, cy + r * 0.86);
        ctx.moveTo(cx - r * 0.36, cy + r * 0.58);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.58);
      } else if (planet === 'jupiter') {
        ctx.moveTo(cx - r * 0.52, cy - r * 0.38);
        ctx.bezierCurveTo(cx - r * 0.1, cy - r * 0.92, cx + r * 0.38, cy - r * 0.3, cx - r * 0.52, cy + r * 0.35);
        ctx.lineTo(cx + r * 0.64, cy + r * 0.35);
        ctx.moveTo(cx + r * 0.28, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.28, cy + r * 0.82);
      } else {
        // Saturn
        ctx.moveTo(cx - r * 0.48, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.06, cy - r * 0.58);
        ctx.moveTo(cx - r * 0.24, cy - r * 0.82);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.78);
        ctx.moveTo(cx - r * 0.24, cy - r * 0.08);
        ctx.bezierCurveTo(cx + r * 0.56, cy - r * 0.28, cx + r * 0.46, cy + r * 0.42, cx + r * 0.06, cy + r * 0.62);
        ctx.quadraticCurveTo(cx + r * 0.32, cy + r * 0.88, cx + r * 0.54, cy + r * 0.66);
      }
    },
    pal,
    lineWidth,
    0.96,
    false
  );
  if (planet === 'sol') {
    setInkStyle(ctx, pal.highlight, 1, 3, 0.96);
    fillCircle(ctx, cx, cy, Math.max(2, r * 0.18));
  }
}

function drawMalteseCross(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  pal: EngravingPalette,
  lineWidth = 1.4
): void {
  const f = r * 0.42;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx - f, cy - r);
      ctx.lineTo(cx + f, cy - r);
      ctx.closePath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r, cy - f);
      ctx.lineTo(cx + r, cy + f);
      ctx.closePath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + f, cy + r);
      ctx.lineTo(cx - f, cy + r);
      ctx.closePath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx - r, cy + f);
      ctx.lineTo(cx - r, cy - f);
      ctx.closePath();
    },
    pal,
    lineWidth,
    0.95,
    false
  );
}

function drawFivePetalledRose(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string
): void {
  const pal = deriveEngravingPalette(color);
  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.14);
  ctx.shadowBlur = 0;
  fillCircle(ctx, cx, cy, radius * 0.94);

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

    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(bx1, by1);
        ctx.quadraticCurveTo(c1x, c1y, tipX, tipY);
        ctx.quadraticCurveTo(c2x, c2y, bx2, by2);
      },
      pal,
      1.9,
      0.96,
      true
    );

    // Woodcut vein shading inside each petal
    setInkStyle(ctx, pal.chalk, 0.95, 1.5, 0.6);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (radius * 0.34), cy + Math.sin(a) * (radius * 0.34));
    ctx.lineTo(cx + Math.cos(a) * (radius * 0.78), cy + Math.sin(a) * (radius * 0.78));
    ctx.moveTo(cx + Math.cos(a - 0.14) * (radius * 0.42), cy + Math.sin(a - 0.14) * (radius * 0.42));
    ctx.lineTo(cx + Math.cos(a - 0.1) * (radius * 0.66), cy + Math.sin(a - 0.1) * (radius * 0.66));
    ctx.moveTo(cx + Math.cos(a + 0.14) * (radius * 0.42), cy + Math.sin(a + 0.14) * (radius * 0.42));
    ctx.lineTo(cx + Math.cos(a + 0.1) * (radius * 0.66), cy + Math.sin(a + 0.1) * (radius * 0.66));
    ctx.stroke();
  }

  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + Math.PI / 5 + (i * TAU) / 5;
    const rIn = radius * 0.54;
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a - 0.45) * (rIn * 0.35), cy + Math.sin(a - 0.45) * (rIn * 0.35));
        ctx.quadraticCurveTo(
          cx + Math.cos(a) * (rIn * 1.15),
          cy + Math.sin(a) * (rIn * 1.15),
          cx + Math.cos(a + 0.45) * (rIn * 0.35),
          cy + Math.sin(a + 0.45) * (rIn * 0.35)
        );
      },
      pal,
      1.35,
      0.88,
      false
    );
  }

  drawEngravedCircle(ctx, cx, cy, radius * 0.22, pal, 1.7, 1, true);
  setInkStyle(ctx, pal.highlight, 1.5, 4, 1);
  fillCircle(ctx, cx, cy, radius * 0.085);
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
  const pal = deriveEngravingPalette(color);
  ctx.save();
  drawEngravedCircle(ctx, cx, cy, r * 1.18, pal, 1.25, 0.9, false);
  drawEngravedStarPolygon(ctx, cx, cy, r, 5, 2, pal, 1.25, upright ? -Math.PI / 2 : Math.PI / 2, 0.95);
  ctx.restore();
}

function drawAnkh(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  color: string
): void {
  const pal = deriveEngravingPalette(color);
  ctx.save();
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      safeEllipse(ctx, cx, cy - 5 * scale, 3.6 * scale, 5.2 * scale, 0, 0, TAU);
    },
    pal,
    1.5,
    0.94,
    false
  );
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy + 12 * scale);
      ctx.moveTo(cx - 5.5 * scale, cy + 3.2 * scale);
      ctx.lineTo(cx + 5.5 * scale, cy + 3.2 * scale);
    },
    pal,
    1.5,
    0.94,
    false
  );
  ctx.restore();
}

/**
 * Helper to draw an interlaced double-bevel ribbon along any closed sequence of segments,
 * computing proper side-offset mitered rails rather than naive center scaling.
 */
function drawRibbonSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  halfOffset: number,
  pal: EngravingPalette,
  centerWidth: number,
  trimStart = 0,
  trimEnd = 0
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const sx = x1 + ux * trimStart;
  const sy = y1 + uy * trimStart;
  const ex = x2 - ux * trimEnd;
  const ey = y2 - uy * trimEnd;
  const nx = -uy * halfOffset;
  const ny = ux * halfOffset;

  setInkStyle(ctx, pal.chalk, 1.05, 1.5, 0.52);
  ctx.beginPath();
  ctx.moveTo(sx + nx, sy + ny);
  ctx.lineTo(ex + nx, ey + ny);
  ctx.moveTo(sx - nx, sy - ny);
  ctx.lineTo(ex - nx, ey - ny);
  ctx.stroke();

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
    },
    pal,
    centerWidth,
    1,
    true
  );
}

/* ============================================================================
 * 1. UNICURSAL HEXAGRAM OF THELEMA (Liber V vel Reguli)
 * ========================================================================== */
function drawUnicursalHexagram(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 60, true);
  drawWoodcutHatchBand(ctx, CX, CY, 193, 198, 90, pal, 0.3, 0.02);
  drawEngravedCircle(ctx, CX, CY, 194, pal, 1.15, 0.6, false);

  const R = 186;
  const deg = (d: number): [number, number] => {
    const a = (d * Math.PI) / 180;
    return [CX + Math.cos(a) * R, CY + Math.sin(a) * R];
  };

  // Indexed so exact path 0 -> 2 -> 4 -> 1 -> 5 -> 3 -> 0 yields Crowley's symmetric Unicursal Hexagram
  // Liber O / 777 Col. LXXXIII planetary corners: Top=Saturn, UR=Jupiter, LR=Venus, Bottom=Luna, LL=Mercury, UL=Mars
  const vertices: [number, number][] = [
    deg(-90),
    deg(90),
    deg(30),
    deg(150),
    deg(-150),
    deg(-30)
  ];
  const pathOrder = [0, 2, 4, 1, 5, 3, 0];

  // Faint construction hexagon connecting outer tips
  setInkStyle(ctx, pal.chalk, 0.9, 1.5, 0.34);
  safeSetLineDash(ctx, [4, 5]);
  const cwHex = [vertices[0], vertices[5], vertices[2], vertices[1], vertices[3], vertices[4]];
  traceClosedPoints(ctx, cwHex);
  ctx.stroke();
  safeSetLineDash(ctx, []);

  // Subtle double-bevel parallel rails & primary engraved 6-segment Unicursal Hexagram
  for (let i = 0; i < pathOrder.length - 1; i++) {
    const [x1, y1] = vertices[pathOrder[i]];
    const [x2, y2] = vertices[pathOrder[i + 1]];
    drawRibbonSegment(ctx, x1, y1, x2, y2, 6.2, pal, 3.1);
  }

  // Vertex medallions + Liber O planetary attributions around the outer annulus
  const planetaryGlyphs: [number, 'saturn' | 'jupiter' | 'venus' | 'luna' | 'mercury' | 'mars'][] = [
    [-90, 'saturn'],
    [-30, 'jupiter'],
    [30, 'venus'],
    [90, 'luna'],
    [150, 'mercury'],
    [-150, 'mars']
  ];
  for (const [d, planet] of planetaryGlyphs) {
    const a = (d * Math.PI) / 180;
    const vx = CX + Math.cos(a) * R;
    const vy = CY + Math.sin(a) * R;
    setInkStyle(ctx, pal.highlight, 1.5, 4, 0.95);
    fillCircle(ctx, vx, vy, 3.8);
    const gx = CX + Math.cos(a) * 209;
    const gy = CY + Math.sin(a) * 209;
    drawEngravedCircle(ctx, gx, gy, 11.5, pal, 1.0, 0.65, false);
    drawVectorPlanetGlyph(ctx, gx, gy, 7.2, planet, pal, 1.35);
  }

  // Authentic Thelemic proportions: A∴A∴, 93, and ΘΕΛΗΜΑ
  ctx.save();
  ctx.font = `bold 16px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('93', CX - 134, CY);
  ctx.fillText('93', CX + 134, CY);
  ctx.font = `bold 13px ${SERIF_FONT}`;
  ctx.fillText('A∴A∴', CX, CY - 122);
  ctx.fillText('ΘΕΛΗΜΑ', CX, CY + 124);
  ctx.restore();

  drawFivePetalledRose(ctx, CX, CY, 44, color);
}

/* ============================================================================
 * 2. GREAT SEAL OF THE A∴A∴ / SEVEN-POINTED STAR OF BABALON
 * Liber 418 / The Equinox I:1
 * ========================================================================== */
function drawBabalonHeptagram(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawEngravedCircle(ctx, CX, CY, 240, pal, 2.7, 0.96, true);
  drawEngravedCircle(ctx, CX, CY, 198, pal, 1.9, 0.88, true);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.58);
  strokeCircle(ctx, CX, CY, 233);
  drawWoodcutHatchBand(ctx, CX, CY, 233, 240, 84, pal, 0.34, 0.02);

  const startAngle = -Math.PI / 2;
  const sectorStep = TAU / 7;
  setInkStyle(ctx, pal.core, 1.5, 3, 0.78);
  for (let i = 0; i < 7; i++) {
    const a = startAngle + i * sectorStep + sectorStep * 0.5;
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * 198, CY + Math.sin(a) * 198);
    ctx.lineTo(CX + Math.cos(a) * 233, CY + Math.sin(a) * 233);
    ctx.stroke();
    drawFourPointSparkle(ctx, CX + Math.cos(a) * 215, CY + Math.sin(a) * 215, 4.2);
  }

  const babalonLetters = ['B', 'A', 'B', 'A', 'L', 'O', 'N'];
  drawRingCharacters(
    ctx,
    babalonLetters,
    CX,
    CY,
    215,
    startAngle,
    sectorStep,
    `bold 22px ${SERIF_FONT}`,
    pal.highlight,
    true
  );

  // Subtle {7/2} geometric inner webbing behind the main {7/3} star
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.38);
  drawStarPolygon(ctx, CX, CY, 192, 7, 2, startAngle);

  // Exact {7/3} acute Star of Babalon with engraved double-bevel edge
  const starVerts = drawEngravedStarPolygon(ctx, CX, CY, 192, 7, 3, pal, 3.0, startAngle, 1.0);
  setInkStyle(ctx, pal.chalk, 1.1, 2, 0.62);
  drawStarPolygon(ctx, CX, CY, 179, 7, 3, startAngle);

  // Echo B-A-B-A-L-O-N inside the 7 acute points per Crowley's Babalon Seal
  drawRingCharacters(
    ctx,
    babalonLetters,
    CX,
    CY,
    144,
    startAngle,
    sectorStep,
    `bold 13px ${SERIF_FONT}`,
    pal.highlight,
    true
  );

  for (const [vx, vy] of starVerts) {
    setInkStyle(ctx, pal.highlight, 1.4, 4, 0.96);
    fillCircle(ctx, vx, vy, 3.4);
  }

  // Inner S·I·G·I·L·L·V·M circular band
  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.1);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 88);
  ctx.restore();

  drawEngravedCircle(ctx, CX, CY, 88, pal, 2.0, 0.94, true);
  drawEngravedCircle(ctx, CX, CY, 58, pal, 1.35, 0.84, false);

  const sigillvmChars = ['S', '·', 'I', '·', 'G', '·', 'I', '·', 'L', '·', 'L', '·', 'V', '·', 'M', '·'];
  drawRingCharacters(
    ctx,
    sigillvmChars,
    CX,
    CY,
    73,
    -Math.PI / 2,
    TAU / sigillvmChars.length,
    `bold 13px ${SERIF_FONT}`,
    pal.highlight,
    true
  );

  // Authentic Vesica Piscis Grail oval + 4 Maltese/Patee crosses inside the 156 sanctum
  setInkStyle(ctx, pal.chalk, 1.2, 2, 0.72);
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, 49, 7, startAngle));
  ctx.stroke();

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      safeEllipse(ctx, CX, CY, 25, 39, 0, 0, TAU);
      ctx.moveTo(CX - 33, CY);
      ctx.lineTo(CX + 33, CY);
    },
    pal,
    1.7,
    0.88,
    false
  );
  drawMalteseCross(ctx, CX, CY - 40, 6.2, pal, 1.2);
  drawMalteseCross(ctx, CX - 34, CY, 5.8, pal, 1.2);
  drawMalteseCross(ctx, CX + 34, CY, 5.8, pal, 1.2);

  ctx.save();
  ctx.font = `bold 24px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 6;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('156', CX, CY - 5);
  ctx.font = `bold 11px ${SERIF_FONT}`;
  ctx.fillText('A∴A∴', CX, CY + 20);
  ctx.restore();
}

/* ============================================================================
 * 3. ABRAMELIN / THELEMIC ABRAHADABRA LETTER SQUARE
 * Keep exact 121 single-character fillText calls (11x11 matrix)!
 * ========================================================================== */
function drawAbrahadabraSquare(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 242, 232, 44, true);

  const word = 'ABRAHADABRA';
  const N = 11;
  const gridSize = 297;
  const cell = gridSize / N;
  const x0 = CX - gridSize / 2;
  const y0 = CY - gridSize / 2;

  ctx.save();
  ctx.font = `bold 15px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('418', CX, y0 - 28);
  ctx.fillText('5 = 6', CX, y0 + gridSize + 28);
  ctx.fillText('93', x0 - 30, CY);
  ctx.fillText('XI', x0 + gridSize + 30, CY);
  ctx.restore();

  // Four corner diamond rosettes inside the circular bezel
  for (const [rx, ry] of [
    [x0 - 12, y0 - 12],
    [x0 + gridSize + 12, y0 - 12],
    [x0 - 12, y0 + gridSize + 12],
    [x0 + gridSize + 12, y0 + gridSize + 12]
  ]) {
    setInkStyle(ctx, pal.highlight, 1, 3, 0.82);
    drawFourPointSparkle(ctx, rx, ry, 5.2);
  }

  // Engraved double border around the 11x11 Abramelin square
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x0 - 7, y0 - 7);
      ctx.lineTo(x0 + gridSize + 7, y0 - 7);
      ctx.lineTo(x0 + gridSize + 7, y0 + gridSize + 7);
      ctx.lineTo(x0 - 7, y0 + gridSize + 7);
      ctx.closePath();
    },
    pal,
    2.4,
    0.96,
    true
  );
  setInkStyle(ctx, pal.core, 1.5, 4, 0.88);
  ctx.strokeRect(x0, y0, gridSize, gridSize);

  ctx.save();
  ctx.shadowBlur = 0;
  ctx.fillStyle = withAlpha(pal.halo, 0.14);
  ctx.fillRect(x0, y0 + 5 * cell, gridSize, cell);
  ctx.fillRect(x0 + 5 * cell, y0, cell, gridSize);
  ctx.fillStyle = withAlpha(pal.core, 0.22);
  ctx.fillRect(x0 + 5 * cell, y0 + 5 * cell, cell, cell);
  ctx.restore();

  setInkStyle(ctx, pal.chalk, 0.9, 1.5, 0.56);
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

  setInkStyle(ctx, pal.highlight, 1.7, 4, 0.88);
  ctx.strokeRect(x0, y0 + 5 * cell, gridSize, cell);
  ctx.strokeRect(x0 + 5 * cell, y0, cell, gridSize);

  setInkStyle(ctx, pal.chalk, 1.15, 2, 0.48);
  ctx.beginPath();
  ctx.moveTo(CX, y0);
  ctx.lineTo(x0 + gridSize, CY);
  ctx.lineTo(CX, y0 + gridSize);
  ctx.lineTo(x0, CY);
  ctx.closePath();
  ctx.stroke();

  // Populate all 121 cells: exact 11x11 matrix
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const ch = word[(r + c - 5 + N) % N];
      const onCross = r === 5 || c === 5;
      ctx.font = onCross ? `bold 17px ${SERIF_FONT}` : `15px ${SERIF_FONT}`;
      ctx.fillStyle = onCross ? pal.highlight : withAlpha(pal.core, 0.82);
      ctx.shadowColor = pal.core;
      ctx.shadowBlur = onCross ? 4 : 1.5;
      ctx.fillText(ch, x0 + (c + 0.5) * cell, y0 + (r + 0.5) * cell + 0.5);
    }
  }
  ctx.restore();
}

/* ============================================================================
 * 4. HERMETIC ROSE CROSS LAMEN
 * Floriated Rosicrucian Cross + I·N·R·I rays + vector Elements & Tria Prima + 22 Hebrew petals
 * ========================================================================== */
function drawRoseCrossLamen(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 230, 48, true);

  const armLen = 204;
  const armHalfW = 44;

  // Four tri-rayed golden bursts emerging from the inner cross corners + I·N·R·I
  const cornerAngles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75];
  const inriLetters = ['I', 'N', 'R', 'I'];
  for (let i = 0; i < 4; i++) {
    const a = cornerAngles[i];
    for (const delta of [-0.14, 0, 0.14]) {
      const rayLen = delta === 0 ? 198 : 170;
      drawEngravedStroke(
        ctx,
        () => {
          ctx.beginPath();
          ctx.moveTo(CX + Math.cos(a + delta) * 70, CY + Math.sin(a + delta) * 70);
          ctx.lineTo(CX + Math.cos(a + delta) * rayLen, CY + Math.sin(a + delta) * rayLen);
        },
        pal,
        delta === 0 ? 1.8 : 1.25,
        0.78,
        false
      );
    }
    ctx.save();
    ctx.font = `bold 20px ${SERIF_FONT}`;
    ctx.fillStyle = pal.highlight;
    ctx.shadowColor = pal.core;
    ctx.shadowBlur = 4;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(inriLetters[i], CX + Math.cos(a) * 144, CY + Math.sin(a) * 144);
    ctx.restore();
  }

  // Floriated (trefoil-tipped) Golden Dawn Rosicrucian Cross silhouette
  const traceFloriatedCross = (pad: number): void => {
    const aL = armLen - pad;
    const w = armHalfW - pad;
    const lobe = 14 - pad * 0.35;
    ctx.beginPath();
    // Top arm
    ctx.moveTo(CX - w, CY - w);
    ctx.lineTo(CX - w, CY - aL + lobe);
    ctx.quadraticCurveTo(CX - w - 5, CY - aL - 2, CX - w * 0.45, CY - aL - 3);
    ctx.quadraticCurveTo(CX, CY - aL - 17 + pad * 0.5, CX + w * 0.45, CY - aL - 3);
    ctx.quadraticCurveTo(CX + w + 5, CY - aL - 2, CX + w, CY - aL + lobe);
    ctx.lineTo(CX + w, CY - w);
    // Right arm
    ctx.lineTo(CX + aL - lobe, CY - w);
    ctx.quadraticCurveTo(CX + aL + 2, CY - w - 5, CX + aL + 3, CY - w * 0.45);
    ctx.quadraticCurveTo(CX + aL + 17 - pad * 0.5, CY, CX + aL + 3, CY + w * 0.45);
    ctx.quadraticCurveTo(CX + aL + 2, CY + w + 5, CX + aL - lobe, CY + w);
    ctx.lineTo(CX + w, CY + w);
    // Bottom arm
    ctx.lineTo(CX + w, CY + aL - lobe);
    ctx.quadraticCurveTo(CX + w + 5, CY + aL + 2, CX + w * 0.45, CY + aL + 3);
    ctx.quadraticCurveTo(CX, CY + aL + 17 - pad * 0.5, CX - w * 0.45, CY + aL + 3);
    ctx.quadraticCurveTo(CX - w - 5, CY + aL + 2, CX - w, CY + aL - lobe);
    ctx.lineTo(CX - w, CY + w);
    // Left arm
    ctx.lineTo(CX - aL + lobe, CY + w);
    ctx.quadraticCurveTo(CX - aL - 2, CY + w + 5, CX - aL - 3, CY + w * 0.45);
    ctx.quadraticCurveTo(CX - aL - 17 + pad * 0.5, CY, CX - aL - 3, CY - w * 0.45);
    ctx.quadraticCurveTo(CX - aL - 2, CY - w - 5, CX - aL + lobe, CY - w);
    ctx.closePath();
  };

  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.11);
  ctx.shadowBlur = 0;
  traceFloriatedCross(0);
  ctx.fill();
  ctx.restore();

  drawEngravedStroke(ctx, () => traceFloriatedCross(0), pal, 2.7, 0.98, true);
  setInkStyle(ctx, pal.chalk, 1.1, 2, 0.68);
  traceFloriatedCross(7);
  ctx.stroke();

  // Four elemental pentagrams at the outer arm tips
  drawSmallPentagram(ctx, CX, CY - 180, 12.5, color, true);
  drawSmallPentagram(ctx, CX + 180, CY, 12.5, color, true);
  drawSmallPentagram(ctx, CX, CY + 180, 12.5, color, true);
  drawSmallPentagram(ctx, CX - 180, CY, 12.5, color, true);

  // Crisp vector elemental triangles + Tria Prima triads (zero missing-glyph boxes!)
  drawVectorElementGlyph(ctx, CX, CY - 134, 9.5, 'air', pal, 1.5);
  drawVectorElementGlyph(ctx, CX, CY + 134, 9.5, 'earth', pal, 1.5);
  drawVectorElementGlyph(ctx, CX - 134, CY, 9.5, 'fire', pal, 1.5);
  drawVectorElementGlyph(ctx, CX + 134, CY, 9.5, 'water', pal, 1.5);

  for (const yTriad of [CY - 154, CY + 154]) {
    drawVectorTriaPrimaGlyph(ctx, CX - 17, yTriad, 5.8, 'mercury', pal, 1.15);
    drawVectorTriaPrimaGlyph(ctx, CX, yTriad, 5.8, 'sulfur', pal, 1.15);
    drawVectorTriaPrimaGlyph(ctx, CX + 17, yTriad, 5.8, 'salt', pal, 1.15);
  }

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

      drawEngravedStroke(
        ctx,
        () => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x2, y2);
        },
        pal,
        1.55,
        0.92,
        false
      );
    }

    drawRingCharacters(
      ctx,
      letters,
      CX,
      CY,
      (rIn + rOut) * 0.52,
      start,
      step,
      `bold ${fontSize}px ${SERIF_FONT}`,
      pal.highlight,
      true
    );
  };

  const twelveSimples = ['ה', 'ו', 'ז', 'ח', 'ט', 'י', 'ל', 'נ', 'ס', 'ע', 'צ', 'ק'];
  const sevenDoubles = ['ב', 'ג', 'ד', 'כ', 'פ', 'ר', 'ת'];
  const threeMothers = ['א', 'מ', 'ש'];

  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.1);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 114);
  ctx.restore();

  drawPetalRing(twelveSimples, 82, 114, 15);
  drawPetalRing(sevenDoubles, 52, 82, 15);
  drawPetalRing(threeMothers, 22, 52, 15);

  drawEngravedCircle(ctx, CX, CY, 22, pal, 1.5, 0.94, false);
  setInkStyle(ctx, pal.highlight, 1.5, 3, 0.95);
  ctx.beginPath();
  ctx.moveTo(CX - 11, CY);
  ctx.lineTo(CX + 11, CY);
  ctx.moveTo(CX, CY - 11);
  ctx.lineTo(CX, CY + 11);
  ctx.stroke();
}

/* ============================================================================
 * 5. LIBER XXV (THE STAR RUBY) PENTAGRAM SEAL
 * ========================================================================== */
function drawStarRubySeal(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawEngravedCircle(ctx, CX, CY, 240, pal, 2.8, 0.96, true);
  drawEngravedCircle(ctx, CX, CY, 196, pal, 1.8, 0.86, true);
  setInkStyle(ctx, pal.chalk, 0.95, 2, 0.48);
  strokeCircle(ctx, CX, CY, 232);
  drawWoodcutHatchBand(ctx, CX, CY, 232, 240, 72, pal, 0.3, 0.02);

  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    setInkStyle(ctx, pal.core, 1.4, 3, 0.74);
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * 196, CY + Math.sin(a) * 196);
    ctx.lineTo(CX + Math.cos(a) * 232, CY + Math.sin(a) * 232);
    ctx.stroke();
    setInkStyle(ctx, pal.highlight, 1, 3, 0.85);
    drawFourPointSparkle(ctx, CX + Math.cos(a) * 214, CY + Math.sin(a) * 214, 5.0);
  }

  // Exact Liber XXV Greek Guardian Quarters: North=Nuit, East=Therion, South=Hadit, West=Babalon
  drawArcText(ctx, 'ΝΥΙΤ', CX, CY, 214, -Math.PI / 2, 0.56, `bold 19px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'ΘΗΡΙΟΝ', CX, CY, 214, 0, 0.88, `bold 18px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'ΗΑΔΙΤ', CX, CY, 214, Math.PI / 2, 0.68, `bold 19px ${SERIF_FONT}`, pal.highlight, true);
  drawArcText(ctx, 'ΒΑΒΑΛΟΝ', CX, CY, 214, Math.PI, 0.96, `bold 17px ${SERIF_FONT}`, pal.highlight, false);

  // Subtle inverted hairline pentagram
  setInkStyle(ctx, pal.chalk, 1.15, 2, 0.36);
  safeSetLineDash(ctx, [5, 5]);
  drawStarPolygon(ctx, CX, CY, 184, 5, 2, Math.PI / 2);
  safeSetLineDash(ctx, []);

  // Primary engraved upright Star Ruby Pentagram + beveled inner echo + ruby vertex flames
  const starPts = drawEngravedStarPolygon(ctx, CX, CY, 188, 5, 2, pal, 3.2, -Math.PI / 2, 1.0);
  setInkStyle(ctx, pal.chalk, 1.15, 2, 0.6);
  drawStarPolygon(ctx, CX, CY, 173, 5, 2, -Math.PI / 2);

  for (const [vx, vy] of starPts) {
    setInkStyle(ctx, pal.highlight, 1.4, 4, 0.96);
    drawFourPointSparkle(ctx, vx, vy, 5.5);
  }

  // Central banishing formula ring: ΑΠΟ ΠΑΝΤΟΣ ΚΑΚΟΔΑΙΜΟΝΟΣ
  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.12);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 82);
  ctx.restore();

  drawEngravedCircle(ctx, CX, CY, 82, pal, 2.0, 0.94, true);
  drawEngravedCircle(ctx, CX, CY, 54, pal, 1.4, 0.84, false);

  const banishingFormula = Array.from('ΑΠΟ·ΠΑΝΤΟΣ·ΚΑΚΟΔΑΙΜΟΝΟΣ·');
  drawRingCharacters(
    ctx,
    banishingFormula,
    CX,
    CY,
    68,
    -Math.PI / 2,
    TAU / banishingFormula.length,
    `bold 11px ${SERIF_FONT}`,
    pal.highlight,
    true
  );

  // Core Thelemic Cross & ΙΩ ΠΑΝ
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX, CY - 34);
      ctx.lineTo(CX, CY + 34);
      ctx.moveTo(CX - 34, CY);
      ctx.lineTo(CX + 34, CY);
    },
    pal,
    1.8,
    0.94,
    true
  );

  ctx.save();
  ctx.font = `bold 13px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ΙΩ', CX, CY - 14);
  ctx.fillText('ΠΑΝ', CX, CY + 15);
  ctx.restore();
}

/* ============================================================================
 * 6. GOETIC / 10th AETHYR ZAX TRIANGLE OF ART
 * ========================================================================== */
function drawTriangleOfArt(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  setInkStyle(ctx, pal.chalk, 1.35, 3, 0.56);
  safeSetLineDash(ctx, [8, 6]);
  strokeCircle(ctx, CX, CY, 240);
  safeSetLineDash(ctx, []);
  drawEngravedCircle(ctx, CX, CY, 232, pal, 1.15, 0.48, false);
  drawRadialTicks(ctx, CX, CY, 232, 240, 36);

  const triCY = 278;
  const rOuter = 194;
  const rInner = 142;

  const outerTri = getPolygonVertices(CX, triCY, rOuter, 3, -Math.PI / 2);
  const innerTri = getPolygonVertices(CX, triCY, rInner, 3, -Math.PI / 2);

  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.08);
  ctx.shadowBlur = 0;
  traceClosedPoints(ctx, outerTri);
  ctx.fill();
  ctx.restore();

  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, outerTri), pal, 3.0, 1.0, true);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, innerTri), pal, 2.0, 0.9, true);

  const midTri = getPolygonVertices(CX, triCY, (rOuter + rInner) * 0.5, 3, -Math.PI / 2);
  setInkStyle(ctx, pal.chalk, 0.8, 1, 0.34);
  traceClosedPoints(ctx, midTri);
  ctx.stroke();

  const vertexSyllables = ['MI', 'CHA', 'EL'];
  for (let i = 0; i < 3; i++) {
    const [vx, vy] = outerTri[i];
    ctx.save();
    ctx.fillStyle = withAlpha(pal.halo, 0.16);
    ctx.shadowBlur = 0;
    fillCircle(ctx, vx, vy, 19);
    ctx.restore();

    drawEngravedCircle(ctx, vx, vy, 19, pal, 1.8, 0.96, true);
    setInkStyle(ctx, pal.chalk, 1.0, 2, 0.7);
    strokeCircle(ctx, vx, vy, 14.5);

    ctx.save();
    ctx.font = `bold 10px ${SERIF_FONT}`;
    ctx.fillStyle = pal.highlight;
    ctx.shadowColor = pal.core;
    ctx.shadowBlur = 2.5;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(vertexSyllables[i], vx, vy + 0.5);
    ctx.restore();
  }

  drawTextAlongSegment(
    ctx,
    'T E T R A G R A M M A T O N',
    midTri[2][0],
    midTri[2][1],
    midTri[0][0],
    midTri[0][1],
    0,
    `bold 11.2px ${SERIF_FONT}`,
    pal.highlight,
    false
  );
  drawTextAlongSegment(
    ctx,
    'A N A P H A X E T O N',
    midTri[0][0],
    midTri[0][1],
    midTri[1][0],
    midTri[1][1],
    0,
    `bold 12.5px ${SERIF_FONT}`,
    pal.highlight,
    false
  );
  drawTextAlongSegment(
    ctx,
    'P R I M E U M A T O N',
    midTri[2][0],
    midTri[2][1],
    midTri[1][0],
    midTri[1][1],
    0,
    `bold 13px ${SERIF_FONT}`,
    pal.highlight,
    false
  );

  // Central Scrying Speculum
  const mirrorR = 63;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 12, 0.52)';
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, triCY, mirrorR);
  ctx.restore();

  drawEngravedCircle(ctx, CX, triCY, mirrorR, pal, 2.4, 0.96, true);
  setInkStyle(ctx, pal.chalk, 1.25, 2, 0.78);
  strokeCircle(ctx, CX, triCY, mirrorR - 8);
  strokeCircle(ctx, CX, triCY, mirrorR - 24);
  drawRadialTicks(ctx, CX, triCY, mirrorR - 8, mirrorR, 24);

  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.54);
  ctx.beginPath();
  ctx.moveTo(CX - 36, triCY);
  ctx.lineTo(CX + 36, triCY);
  ctx.moveTo(CX, triCY - 36);
  ctx.lineTo(CX, triCY + 36);
  ctx.stroke();

  ctx.save();
  ctx.font = `bold 16px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ZAX', CX, triCY - 12);
  ctx.font = `bold 12px ${SERIF_FONT}`;
  ctx.fillText('333', CX, triCY + 14);
  ctx.restore();
}

/* ============================================================================
 * 7. TEN SEPHIROTH & LIGHTNING FLASH FLOOR BLUEPRINT
 * ========================================================================== */
function drawTreeOfLifeFloor(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 242, 234, 32, true);

  const xLeft = 152;
  const xMid = CX;
  const xRight = 360;

  setInkStyle(ctx, pal.chalk, 0.9, 1, 0.34);
  safeSetLineDash(ctx, [4, 6]);
  ctx.beginPath();
  ctx.moveTo(xLeft, 68);
  ctx.lineTo(xLeft, 444);
  ctx.moveTo(xMid, 36);
  ctx.lineTo(xMid, 476);
  ctx.moveTo(xRight, 68);
  ctx.lineTo(xRight, 444);
  ctx.moveTo(86, 152);
  ctx.lineTo(426, 152);
  ctx.moveTo(86, 290);
  ctx.lineTo(426, 290);
  ctx.stroke();
  safeSetLineDash(ctx, []);

  // Architectural Pillar capitals & bases (Severity Left / Mercy Right)
  setInkStyle(ctx, pal.core, 1.35, 3, 0.62);
  for (const px of [xLeft, xRight]) {
    ctx.strokeRect(px - 18, 60, 36, 9);
    ctx.strokeRect(px - 18, 442, 36, 9);
  }

  const sephiroth: { num: string; x: number; y: number }[] = [
    { num: 'I', x: xMid, y: 58 },
    { num: 'II', x: xRight, y: 112 },
    { num: 'III', x: xLeft, y: 112 },
    { num: 'IV', x: xRight, y: 196 },
    { num: 'V', x: xLeft, y: 196 },
    { num: 'VI', x: xMid, y: 248 },
    { num: 'VII', x: xRight, y: 314 },
    { num: 'VIII', x: xLeft, y: 314 },
    { num: 'IX', x: xMid, y: 368 },
    { num: 'X', x: xMid, y: 448 }
  ];

  const paths22: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 5],
    [1, 2],
    [1, 3],
    [1, 5],
    [2, 4],
    [2, 5],
    [3, 4],
    [3, 5],
    [3, 6],
    [4, 5],
    [4, 7],
    [5, 6],
    [5, 7],
    [5, 8],
    [6, 7],
    [6, 8],
    [6, 9],
    [7, 8],
    [7, 9],
    [8, 9]
  ];

  const halfChannel = 3.2;
  setInkStyle(ctx, pal.chalk, 1.15, 2, 0.58);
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

  // Invisible Sephirah Da'ath in the Abyss
  setInkStyle(ctx, pal.chalk, 1.25, 2, 0.56);
  safeSetLineDash(ctx, [3, 4]);
  strokeCircle(ctx, xMid, 152, 16);
  safeSetLineDash(ctx, []);

  // Flaming Sword / Lightning Flash Zigzag
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(sephiroth[0].x, sephiroth[0].y);
      for (let i = 1; i < sephiroth.length; i++) {
        ctx.lineTo(sephiroth[i].x, sephiroth[i].y);
      }
    },
    pal,
    2.9,
    1.0,
    true
  );

  for (const node of sephiroth) {
    ctx.save();
    ctx.fillStyle = withAlpha(pal.halo, 0.18);
    ctx.shadowBlur = 0;
    fillCircle(ctx, node.x, node.y, 19);
    ctx.restore();

    drawEngravedCircle(ctx, node.x, node.y, 19, pal, 2.1, 0.96, true);
    setInkStyle(ctx, pal.chalk, 0.95, 2, 0.68);
    strokeCircle(ctx, node.x, node.y, 15);

    ctx.save();
    ctx.font = `bold 12px ${SERIF_FONT}`;
    ctx.fillStyle = pal.highlight;
    ctx.shadowColor = pal.core;
    ctx.shadowBlur = 3;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.num, node.x, node.y + 0.5);
    ctx.restore();
  }

  ctx.save();
  ctx.font = `bold 11px ${SERIF_FONT}`;
  ctx.fillStyle = withAlpha(pal.highlight, 0.78);
  ctx.shadowBlur = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('777', 74, CY);
  ctx.fillText('XXXII', 438, CY);
  ctx.restore();
}

/* ============================================================================
 * 8. PLANETARY KAMEA OF SATURN (3x3 = 15) & AUTHENTIC AGRIPPAN SEALS
 * Audited against Agrippa De Occulta Philosophia II:22 (1533 woodcuts)
 * ========================================================================== */
function drawSaturnKamea(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 36, true);

  drawArcText(ctx, '♄  KAMEA SATVRNI  ♄', CX, CY, 206, -Math.PI / 2, 1.48, `bold 14px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'ZAZEL  ·  AGIEL', CX, CY, 206, Math.PI / 2, 1.24, `bold 14px ${SERIF_FONT}`, pal.highlight, true);

  ctx.save();
  ctx.font = `bold 16px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('15', 56, CY);
  ctx.fillText('45', 456, CY);
  ctx.restore();

  const gridSize = 246;
  const cell = gridSize / 3;
  const x0 = CX - gridSize / 2;
  const y0 = CY - gridSize / 2;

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

  const centerOf = new Map<number, [number, number]>();
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      centerOf.set(square[r][c], [x0 + (c + 0.5) * cell, y0 + (r + 0.5) * cell]);
    }
  }
  const pt = (n: number): [number, number] => centerOf.get(n)!;

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(x0 - 6, y0 - 6);
      ctx.lineTo(x0 + gridSize + 6, y0 - 6);
      ctx.lineTo(x0 + gridSize + 6, y0 + gridSize + 6);
      ctx.lineTo(x0 - 6, y0 + gridSize + 6);
      ctx.closePath();
    },
    pal,
    2.5,
    0.94,
    true
  );
  setInkStyle(ctx, pal.core, 1.7, 4, 0.84);
  ctx.strokeRect(x0, y0, gridSize, gridSize);

  setInkStyle(ctx, pal.chalk, 1.25, 2, 0.65);
  ctx.beginPath();
  for (let i = 1; i < 3; i++) {
    ctx.moveTo(x0 + i * cell, y0);
    ctx.lineTo(x0 + i * cell, y0 + gridSize);
    ctx.moveTo(x0, y0 + i * cell);
    ctx.lineTo(x0 + gridSize, y0 + i * cell);
  }
  ctx.stroke();

  ctx.save();
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const val = square[r][c];
      const cxCell = x0 + (c + 0.5) * cell;
      const cyCell = y0 + (r + 0.5) * cell;
      ctx.font = `bold 27px ${SERIF_FONT}`;
      ctx.fillStyle = withAlpha(pal.core, 0.54);
      ctx.shadowColor = pal.core;
      ctx.shadowBlur = 2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(val), cxCell, cyCell + 4);

      ctx.font = `bold 14px ${SERIF_FONT}`;
      ctx.fillStyle = withAlpha(pal.highlight, 0.86);
      ctx.fillText(hebrewDigits[val], x0 + (c + 0.82) * cell, y0 + (r + 0.22) * cell);
    }
  }
  ctx.restore();

  // Authentic Agrippan Seal of Saturn (Agrippa-SaturnSeal.png): 4->6, 3->2->8->7, 9->1 with 6 terminal circles
  setInkStyle(ctx, pal.chalk, 1.2, 2, 0.45);
  safeSetLineDash(ctx, [4, 4]);
  ctx.beginPath();
  ctx.moveTo(...pt(4));
  ctx.lineTo(...pt(6));
  ctx.moveTo(...pt(3));
  ctx.lineTo(...pt(2));
  ctx.lineTo(...pt(8));
  ctx.lineTo(...pt(7));
  ctx.moveTo(...pt(9));
  ctx.lineTo(...pt(1));
  ctx.stroke();
  safeSetLineDash(ctx, []);
  for (const n of [4, 6, 3, 7, 9, 1]) {
    strokeCircle(ctx, pt(n)[0], pt(n)[1], 4.2);
  }

  // Authentic Agrippan Sigil of Zazel (Spirit of Saturn): 7 -> 1 -> 7 -> 3 + lower Z-hook (Agrippa-SaturnSpirit.png)
  const p7 = pt(7);
  const p1 = pt(1);
  const p3 = pt(3);
  const p4 = pt(4);

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(p4[0] + 6, p4[1] + 6);
      ctx.lineTo(p7[0] + 10, p7[1] + 14);
      ctx.lineTo(p3[0] + 18, p3[1] + 34);
      ctx.quadraticCurveTo(p3[0] + 10, p1[1] - 4, p1[0] + 12, p1[1] + 2);
      ctx.lineTo(p7[0], p7[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p3[0], p3[1]);
    },
    pal,
    2.6,
    1.0,
    true
  );

  // Authentic Agrippan Sigil of Agiel (Intelligence of Saturn, Agrippa-SaturnInt.png): 3 <-> 1 with double-cusp loop
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(p3[0] + 8, p3[1] - 12);
      ctx.lineTo(p1[0] + 20, p1[1] - 6);
      ctx.quadraticCurveTo(p1[0] + 10, p1[1] + 2, p1[0] + 4, p1[1] - 8);
      ctx.quadraticCurveTo(p1[0] - 2, p1[1] + 6, p1[0] - 10, p1[1] - 6);
      ctx.lineTo(p3[0] - 8, p3[1] + 2);
      ctx.quadraticCurveTo(p3[0] - 22, p3[1] - 12, p3[0] - 6, p3[1] - 18);
      ctx.lineTo(p1[0], p1[1] - 20);
    },
    pal,
    2.0,
    0.92,
    true
  );

  // Ceremonial start/terminal rings
  drawEngravedCircle(ctx, p7[0], p7[1], 8.5, pal, 2.0, 1.0, false);
  drawEngravedCircle(ctx, p3[0] + 8, p3[1] - 12, 7.2, pal, 1.9, 1.0, false);
  drawEngravedCircle(ctx, p1[0], p1[1] - 20, 6.5, pal, 1.8, 0.96, false);
}

/* ============================================================================
 * 9. INVOKING HEXAGRAM OF SOL & AUTHENTIC AGRIPPAN SIGIL OF SORATH (666)
 * Audited against Liber O & Agrippa De Occulta Philosophia II:22 (Agrippa-SunSpirit.png)
 * ========================================================================== */
function drawSolKameaHexagram(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 72, true);

  drawArcText(ctx, 'SOL  ·  TIPHARETH  ·  666', CX, CY, 206, -Math.PI / 2, 1.56, `bold 14px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, '6  ·  36  ·  111  ·  SORATH', CX, CY, 206, Math.PI / 2, 1.62, `bold 14px ${SERIF_FONT}`, pal.highlight, true);

  const R = 182;
  const upTri = getPolygonVertices(CX, CY, R, 3, -Math.PI / 2);
  const downTri = getPolygonVertices(CX, CY, R, 3, Math.PI / 2);

  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.1);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 94);
  ctx.restore();

  setInkStyle(ctx, pal.chalk, 1.1, 2, 0.48);
  const allSix = [upTri[0], downTri[2], upTri[1], downTri[0], upTri[2], downTri[1]];
  for (const [vx, vy] of allSix) {
    ctx.beginPath();
    ctx.moveTo(CX, CY);
    ctx.lineTo(vx, vy);
    ctx.stroke();
  }

  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, upTri), pal, 3.0, 1.0, true);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, downTri), pal, 3.0, 1.0, true);

  setInkStyle(ctx, pal.chalk, 1.15, 2, 0.58);
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, R - 12, 3, -Math.PI / 2));
  ctx.stroke();
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, R - 12, 3, Math.PI / 2));
  ctx.stroke();

  const glyphs: [string, 'saturn' | 'jupiter' | 'venus' | 'luna' | 'mercury' | 'mars'][] = [
    ['♄', 'saturn'],
    ['♃', 'jupiter'],
    ['♀', 'venus'],
    ['☽', 'luna'],
    ['☿', 'mercury'],
    ['♂', 'mars']
  ];
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 6;
    setInkStyle(ctx, pal.highlight, 1.5, 4, 0.96);
    fillCircle(ctx, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 3.6);
    const gx = CX + Math.cos(a) * (R - 25);
    const gy = CY + Math.sin(a) * (R - 25);
    drawVectorPlanetGlyph(ctx, gx, gy, 7.2, glyphs[i][1], pal, 1.35);
  }

  // Central Solar Medallion with subtle 6x6 Solar Kamea grid watermark + 12 solar rays
  drawEngravedCircle(ctx, CX, CY, 74, pal, 1.9, 0.94, true);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.56);
  drawRadialTicks(ctx, CX, CY, 74, 88, 12);

  // Subtle 6x6 Solar Kamea grid inside medallion
  const kameaW = 84;
  const kCell = kameaW / 6;
  const kx0 = CX - kameaW / 2;
  const ky0 = CY - kameaW / 2;
  setInkStyle(ctx, pal.chalk, 0.75, 1, 0.25);
  ctx.strokeRect(kx0, ky0, kameaW, kameaW);
  ctx.beginPath();
  for (let i = 1; i < 6; i++) {
    ctx.moveTo(kx0 + i * kCell, ky0);
    ctx.lineTo(kx0 + i * kCell, ky0 + kameaW);
    ctx.moveTo(kx0, ky0 + i * kCell);
    ctx.lineTo(kx0 + kameaW, ky0 + i * kCell);
  }
  ctx.stroke();

  // Solar Glyph ☉ at top of solar medallion
  drawEngravedCircle(ctx, CX, CY - 34, 12.5, pal, 2.0, 0.98, true);
  setInkStyle(ctx, pal.highlight, 1.5, 4, 1);
  fillCircle(ctx, CX, CY - 34, 3.2);

  // AUTHENTIC 1533 AGRIPPAN SIGIL OF SORATH (Agrippa-SunSpirit.png):
  // Start ring lower-left -> horizontal stroke to sharp acute right corner -> long ascending diagonal -> twin curved Aries horns at upper-left
  const sxStart = CX + 6;
  const syStart = CY + 28;
  const sxCorner = CX + 40;
  const syCorner = CY + 31;
  const sxApex = CX - 34;
  const syApex = CY - 28;

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(sxStart, syStart);
      ctx.lineTo(sxCorner, syCorner);
      ctx.lineTo(sxApex, syApex);
      // Twin curved Aries-horn prongs at upper-left terminus
      ctx.moveTo(sxApex, syApex);
      ctx.bezierCurveTo(sxApex - 14, syApex - 10, sxApex - 16, syApex + 8, sxApex - 6, syApex + 10);
      ctx.moveTo(sxApex, syApex);
      ctx.bezierCurveTo(sxApex - 4, syApex - 16, sxApex + 14, syApex - 14, sxApex + 11, syApex - 3);
    },
    pal,
    2.6,
    1.0,
    true
  );
  drawEngravedCircle(ctx, sxStart - 6, syStart, 5.8, pal, 2.0, 1.0, false);

  ctx.save();
  ctx.font = `bold 13px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('666', CX, CY + 55);
  ctx.restore();
}

/* ============================================================================
 * 10. SIXTEEN-HOUSE GEOMANTIC SHIELD CHART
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
  pal: EngravingPalette
): void {
  setInkStyle(ctx, pal.highlight, 1.2, 3, 0.96);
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
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 242, 234, 32, true);

  // Exact Mothers: Fortuna Major [2,2,1,1], Acquisitio [2,1,2,1], Puer [1,1,2,1], Via [1,1,1,1]
  const m1: GeomanticFigure = [2, 2, 1, 1];
  const m2: GeomanticFigure = [2, 1, 2, 1];
  const m3: GeomanticFigure = [1, 1, 2, 1];
  const m4: GeomanticFigure = [1, 1, 1, 1];
  const mothers: GeomanticFigure[] = [m1, m2, m3, m4];

  const d1: GeomanticFigure = [m1[0], m2[0], m3[0], m4[0]];
  const d2: GeomanticFigure = [m1[1], m2[1], m3[1], m4[1]];
  const d3: GeomanticFigure = [m1[2], m2[2], m3[2], m4[2]];
  const d4: GeomanticFigure = [m1[3], m2[3], m3[3], m4[3]];
  const daughters: GeomanticFigure[] = [d1, d2, d3, d4];

  const n1 = addGeomantic(m1, m2);
  const n2 = addGeomantic(m3, m4);
  const n3 = addGeomantic(d1, d2);
  const n4 = addGeomantic(d3, d4);

  const rightWitness = addGeomantic(n1, n2);
  const leftWitness = addGeomantic(n3, n4);

  const judge = addGeomantic(rightWitness, leftWitness);
  const reconciler = addGeomantic(judge, m1);

  const xL = 72;
  const xR = 440;
  const w = xR - xL;
  const y0 = 104;
  const y1 = 186;
  const y2 = 262;
  const y3 = 334;
  const yPoint = 418;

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
  ctx.fillStyle = withAlpha(pal.halo, 0.08);
  ctx.shadowBlur = 0;
  traceShield();
  ctx.fill();
  ctx.restore();

  drawEngravedStroke(ctx, traceShield, pal, 2.6, 0.96, true);

  setInkStyle(ctx, pal.core, 1.5, 3, 0.84);
  ctx.beginPath();
  ctx.moveTo(xL, y1);
  ctx.lineTo(xR, y1);
  ctx.moveTo(xL, y2);
  ctx.lineTo(xR, y2);
  ctx.moveTo(xL + 42, y3);
  ctx.lineTo(xR - 42, y3);
  ctx.stroke();

  setInkStyle(ctx, pal.chalk, 1.2, 2, 0.72);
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
    ctx.font = `bold 10px ${SERIF_FONT}`;
    ctx.fillStyle = withAlpha(pal.highlight, 0.85);
    ctx.shadowBlur = 1.5;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y);
    ctx.restore();
  };

  tier1Figs.forEach(([roman, fig], idx) => {
    const cxCell = xL + (idx + 0.5) * cellW8;
    drawHouseLabel(roman, cxCell, y0 + 11);
    drawGeomanticDots(ctx, fig, cxCell, y0 + 48, 12.5, 7.5, 2.7, pal);
  });

  const tier2Figs: [string, GeomanticFigure][] = [
    ['XII', n4],
    ['XI', n3],
    ['X', n2],
    ['IX', n1]
  ];
  tier2Figs.forEach(([roman, fig], idx) => {
    const cxCell = xL + (idx + 0.5) * (w / 4);
    drawHouseLabel(roman, cxCell, y1 + 11);
    drawGeomanticDots(ctx, fig, cxCell, y1 + 44, 12, 9, 2.9, pal);
  });

  drawHouseLabel('XIV · LW', CX - w * 0.23, y2 + 11);
  drawGeomanticDots(ctx, leftWitness, CX - w * 0.23, y2 + 42, 11.5, 10, 3.0, pal);
  drawHouseLabel('XIII · RW', CX + w * 0.23, y2 + 11);
  drawGeomanticDots(ctx, rightWitness, CX + w * 0.23, y2 + 42, 11.5, 10, 3.0, pal);

  drawHouseLabel('XV · JVDEX', CX, y3 + 12);
  drawGeomanticDots(ctx, judge, CX, y3 + 46, 11.5, 10.5, 3.1, pal);

  const recX = 380;
  const recY = 382;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(recX, recY - 28);
      ctx.lineTo(recX + 26, recY);
      ctx.lineTo(recX, recY + 28);
      ctx.lineTo(recX - 26, recY);
      ctx.closePath();
    },
    pal,
    1.5,
    0.88,
    false
  );
  drawGeomanticDots(ctx, reconciler, recX, recY, 8.5, 6.5, 2.2, pal);
  drawHouseLabel('XVI', recX, recY - 36);

  const keyX = 132;
  const keyY = 382;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(keyX, keyY - 24);
      ctx.lineTo(keyX + 22, keyY);
      ctx.lineTo(keyX, keyY + 24);
      ctx.lineTo(keyX - 22, keyY);
      ctx.closePath();
    },
    pal,
    1.3,
    0.76,
    false
  );
  drawHouseLabel('XCVI', keyX, keyY);

  drawArcText(ctx, 'LIBER GAIAS  ·  GEOMANTIA', CX, CY, 210, -Math.PI / 2, 1.44, `bold 13px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'EQVINOX I:2', CX, CY, 212, Math.PI / 2, 0.72, `bold 12px ${SERIF_FONT}`, pal.highlight, true);
}

/* ============================================================================
 * 11. STELE OF REVEALING WINGED SOLAR DISK OF HADIT
 * ========================================================================== */
function drawWingedDiskHadit(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 230, 48, true);

  const diskY = CY + 6;

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.arc(CX, CY + 24, 196, -Math.PI * 0.84, -Math.PI * 0.16);
    },
    pal,
    1.6,
    0.82,
    false
  );
  setInkStyle(ctx, pal.chalk, 0.95, 2, 0.48);
  ctx.beginPath();
  ctx.arc(CX, CY + 24, 184, -Math.PI * 0.82, -Math.PI * 0.18);
  ctx.stroke();

  ctx.save();
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 4;
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const a = -Math.PI * 0.79 + t * (Math.PI * 0.58);
    const sx = CX + Math.cos(a) * 190;
    const sy = CY + 24 + Math.sin(a) * 190;
    drawFourPointSparkle(ctx, sx, sy, i === 3 ? 8.5 : 5.8);
  }
  ctx.restore();

  for (const side of [-1, 1]) {
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(CX + side * 38, diskY - 12);
        ctx.bezierCurveTo(CX + side * 105, diskY - 56, CX + side * 176, diskY - 46, CX + side * 220, diskY - 8);
      },
      pal,
      2.6,
      0.98,
      true
    );

    setInkStyle(ctx, pal.chalk, 1.3, 3, 0.75);
    ctx.beginPath();
    ctx.moveTo(CX + side * 38, diskY - 2);
    ctx.bezierCurveTo(CX + side * 102, diskY - 40, CX + side * 168, diskY - 30, CX + side * 208, diskY + 6);
    ctx.stroke();

    setInkStyle(ctx, pal.core, 1.45, 3, 0.82);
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

    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const startX = CX + side * (44 + t * 152);
      const startY = diskY + 12 - Math.sin(t * Math.PI) * 14 + t * 4;
      const endX = CX + side * (52 + t * 166);
      const endY = diskY + 76 - Math.pow(t, 1.35) * 56;
      const tipX = endX + side * (4 - t * 2);

      setInkStyle(ctx, pal.core, 1.85, 4, 0.92);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(startX + side * 6, (startY + endY) * 0.5 + 6, tipX, endY);
      ctx.stroke();

      setInkStyle(ctx, pal.chalk, 1.0, 2, 0.65);
      ctx.beginPath();
      ctx.arc(tipX - side * 2, endY - 1, 3.2, 0, Math.PI);
      ctx.stroke();
    }

    setInkStyle(ctx, pal.chalk, 1.4, 3, 0.72);
    ctx.beginPath();
    ctx.moveTo(CX + side * 48, diskY + 76);
    ctx.bezierCurveTo(CX + side * 116, diskY + 68, CX + side * 176, diskY + 42, CX + side * 218, diskY + 16);
    ctx.stroke();

    // Twin Uraei Cobras
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(CX + side * 24, diskY + 26);
        ctx.bezierCurveTo(CX + side * 46, diskY + 38, CX + side * 52, diskY + 6, CX + side * 40, diskY - 22);
        ctx.bezierCurveTo(CX + side * 34, diskY - 38, CX + side * 48, diskY - 52, CX + side * 56, diskY - 44);
      },
      pal,
      2.3,
      0.98,
      true
    );

    setInkStyle(ctx, pal.highlight, 1.5, 3, 0.88);
    ctx.beginPath();
    ctx.moveTo(CX + side * 40, diskY - 22);
    ctx.quadraticCurveTo(CX + side * 56, diskY - 24, CX + side * 54, diskY - 38);
    ctx.stroke();
    fillCircle(ctx, CX + side * 49, diskY - 44, 2.1);

    drawAnkh(ctx, CX + side * 62, diskY - 28, 0.92, color);
  }

  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.16);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, diskY, 34);
  ctx.restore();

  drawEngravedCircle(ctx, CX, diskY, 34, pal, 3.0, 1.0, true);
  setInkStyle(ctx, pal.chalk, 1.4, 3, 0.85);
  strokeCircle(ctx, CX, diskY, 24);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.56);
  drawRadialTicks(ctx, CX, diskY, 24, 34, 16);
  setInkStyle(ctx, pal.highlight, 2.0, 6, 1.0);
  fillCircle(ctx, CX, diskY, 6.2);

  setInkStyle(ctx, pal.core, 1.4, 3, 0.78);
  ctx.beginPath();
  ctx.moveTo(CX - 76, CY + 132);
  ctx.lineTo(CX + 76, CY + 132);
  ctx.moveTo(CX - 54, CY + 168);
  ctx.lineTo(CX + 54, CY + 168);
  ctx.stroke();

  ctx.save();
  ctx.font = `bold 17px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H A D I T', CX, CY + 150);
  ctx.font = `bold 13px ${SERIF_FONT}`;
  ctx.fillText('STELE 666', CX, CY + 186);
  ctx.restore();
}

/* ============================================================================
 * 12. JOHN DEE & CROWLEY'S SIGILLUM DEI AEMETH
 * Audited against Sloane MS 3188 folio 30r:
 *   - Apex cross '✝' cleanly crowning the 12 o'clock divider
 *   - Exact 40 characters (zero 41-char overlap!)
 *   - Auto-upright 7 planetary Archangel names
 *   - Upright central Pentagram ({5/2} point-up touching flat top face of inner heptagon)
 * ========================================================================== */
function drawEnochianSigillumDei(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  const rOuter = 234;
  const rRingIn = 200;
  const startAngle = -Math.PI / 2;

  drawEngravedCircle(ctx, CX, CY, rOuter, pal, 2.5, 0.96, true);
  drawEngravedCircle(ctx, CX, CY, rRingIn, pal, 1.9, 0.88, true);

  // 40 radial cell dividers with divider 0 at exact 12 o'clock (-PI/2)
  const cellCount = 40;
  const cellStep = TAU / cellCount;
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.62);
  drawRadialTicks(ctx, CX, CY, rRingIn, rOuter, cellCount, startAngle);

  // Apex Cross crowning the 12 o'clock divider outside the 40-cell ring (Sloane MS 3188)
  ctx.save();
  ctx.font = `bold 14px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✝', CX, CY - rOuter - 8);
  ctx.restore();

  // Exact 40-letter circumference centered inside each of the 40 cells
  const outer40 = Array.from('Thalgaoslngeihotrmaaonhlweonitnaotghetgl');
  drawRingCharacters(
    ctx,
    outer40,
    CX,
    CY,
    (rOuter + rRingIn) * 0.5,
    startAngle + cellStep * 0.5,
    cellStep,
    `bold 11.5px ${SERIF_FONT}`,
    pal.highlight,
    true
  );

  // Outer Regular Heptagon inscribed inside the 40-letter ring
  const outerHeptR = 195;
  const outerHept = getPolygonVertices(CX, CY, outerHeptR, 7, startAngle);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, outerHept), pal, 2.3, 0.96, true);

  // Authentic 7 Planetary Archangel Names auto-flipped upright along the 7 heptagon faces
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
    drawAutoUprightEdgeLabel(
      ctx,
      sevenArchangels[i],
      p1[0],
      p1[1],
      p2[0],
      p2[1],
      11.5,
      `bold 9.2px ${SERIF_FONT}`,
      withAlpha(pal.highlight, 0.88),
      CX,
      CY
    );
  }

  // Great {7/2} Heptagram of the Sigillum Dei Aemeth
  const heptagramR = 172;
  const starVerts = drawEngravedStarPolygon(ctx, CX, CY, heptagramR, 7, 2, pal, 2.5, startAngle, 0.98);

  setInkStyle(ctx, pal.chalk, 0.9, 1.5, 0.32);
  drawStarPolygon(ctx, CX, CY, heptagramR, 7, 3, startAngle);

  for (const [vx, vy] of starVerts) {
    setInkStyle(ctx, pal.highlight, 1.4, 3, 0.94);
    fillCircle(ctx, vx, vy, 3.0);
  }

  // Seven small Enochian crosses in the 7 outer heptagram bays (as in Sloane MS 3188)
  for (let i = 0; i < 7; i++) {
    const a = startAngle + i * (TAU / 7);
    drawMalteseCross(ctx, CX + Math.cos(a) * 150, CY + Math.sin(a) * 150, 4.5, pal, 1.0);
  }

  // Inner Regular Heptagon rotated PI/7 so flat top edge sits horizontally above upright pentagram
  const innerHeptR = 108;
  const innerHept = getPolygonVertices(CX, CY, innerHeptR, 7, startAngle + Math.PI / 7);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, innerHept), pal, 1.9, 0.92, true);

  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.1);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, CY, 82);
  ctx.restore();

  drawEngravedCircle(ctx, CX, CY, 82, pal, 1.5, 0.84, false);

  // Authentic Sloane MS 3188 UPRIGHT Pentagram ({5/2}, point-up touching flat top face of inner heptagon)
  const corePent = drawEngravedStarPolygon(ctx, CX, CY, 76, 5, 2, pal, 2.5, -Math.PI / 2, 1.0);

  // Sloane MS 3188 pentagram lobe inscriptions (El, lx, al, ac, to)
  const pentLetters = ['El', 'lx', 'al', 'ac', 'to'];
  ctx.save();
  ctx.font = `bold 11.5px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 2.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 5;
    ctx.fillText(pentLetters[i], CX + Math.cos(a) * 52, CY + Math.sin(a) * 52);
    fillCircle(ctx, corePent[i][0], corePent[i][1], 2.5);
  }
  ctx.restore();

  // Central Enochian cross / Tau
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX, CY - 14);
      ctx.lineTo(CX, CY + 14);
      ctx.moveTo(CX - 14, CY);
      ctx.lineTo(CX + 14, CY);
    },
    pal,
    1.7,
    0.96,
    true
  );
}

/* ============================================================================
 * 13. MONAS HIEROGLYPHICA (John Dee, Antwerp 1564)
 * Verified against Dee's 1564 diagram & Wikimedia Dee_glyph_(fixed_width).svg:
 *   Top: Upward-opening crescent Moon tangent to Solar circle
 *   Upper-Mid: Solar circle with central dot
 *   Lower-Mid: Equal-proportioned Cross of the Elements
 *   Base: Two semi-circular Aries fire horns
 * ========================================================================== */
function drawMonasHieroglyphica(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 72, true);
  drawWoodcutHatchBand(ctx, CX, CY, 190, 200, 72, pal, 0.28, 0.02);

  drawArcText(ctx, 'MONAS  HIEROGLYPHICA', CX, CY, 207, -Math.PI / 2, 1.48, `bold 13.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'IOANNES DEE  ·  1564', CX, CY, 207, Math.PI / 2, 1.32, `bold 13px ${SERIF_FONT}`, pal.highlight, true);

  // Subtle geometric construction circles (Dee's Theorem proportions)
  setInkStyle(ctx, pal.chalk, 0.9, 1.5, 0.34);
  safeSetLineDash(ctx, [4, 5]);
  strokeCircle(ctx, CX, CY, 176);
  ctx.beginPath();
  ctx.moveTo(CX, 76);
  ctx.lineTo(CX, 434);
  ctx.moveTo(96, CY + 54);
  ctx.lineTo(416, CY + 54);
  ctx.stroke();
  safeSetLineDash(ctx, []);

  // Exact Dee Monad proportions scaled onto 512px canvas (matches Dee_glyph SVG ratios)
  const sunR = 52;
  const sunY = CY - 34;
  const moonCy = sunY - sunR - 22;
  const crossTop = sunY + sunR;
  const crossBot = crossTop + Math.round(sunR * 1.6);
  const crossBarY = crossTop + Math.round(sunR * 0.62);
  const hornR = sunR * 0.5;

  drawEngravedStroke(
    ctx,
    () => {
      // 1. Crescent Moon opening upward (tangent to top of Sol)
      ctx.beginPath();
      ctx.arc(CX, moonCy, sunR, 0.08 * Math.PI, 0.92 * Math.PI, false);

      // 2. Solar Circle
      ctx.moveTo(CX + sunR, sunY);
      ctx.arc(CX, sunY, sunR, 0, TAU);

      // 3. Elemental Cross
      ctx.moveTo(CX, crossTop);
      ctx.lineTo(CX, crossBot);
      ctx.moveTo(CX - sunR, crossBarY);
      ctx.lineTo(CX + sunR, crossBarY);

      // 4. Aries Horns curving down and out from bottom of vertical stem
      ctx.moveTo(CX, crossBot);
      ctx.arc(CX - hornR, crossBot, hornR, 0, Math.PI, true);
      ctx.moveTo(CX, crossBot);
      ctx.arc(CX + hornR, crossBot, hornR, Math.PI, 0, false);
    },
    pal,
    4.2,
    1.0,
    true
  );

  // Central Solar Point
  drawEngravedCircle(ctx, CX, sunY, 9.5, pal, 2.2, 1.0, true);
  setInkStyle(ctx, pal.highlight, 1, 5, 1);
  fillCircle(ctx, CX, sunY, 4.5);

  // Flanking classical attributions (Luna, Sol, Elementa, Ignis)
  ctx.save();
  ctx.font = `bold 11.5px ${SERIF_FONT}`;
  ctx.fillStyle = withAlpha(pal.highlight, 0.85);
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 2.5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LVNA', CX - 116, moonCy + 18);
  ctx.fillText('SOL', CX + 116, sunY);
  ctx.fillText('ELEMENTA', CX - 118, crossBarY);
  ctx.fillText('IGNIS', CX + 116, crossBot);
  ctx.restore();
}

/* ============================================================================
 * 14. PHILOSOPHER'S STONE / SQUARED CIRCLE (Michael Maier, Atalanta Fugiens 1617)
 * Exact geometry: Outer Circle enclosing Equilateral Triangle enclosing Square enclosing Inner Circle
 * ========================================================================== */
function drawPhilosophersStone(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 60, true);

  drawArcText(ctx, 'LAPIS  PHILOSOPHORVM', CX, CY, 206, -Math.PI / 2, 1.48, `bold 13.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'ATALANTA  FVGIENS  ·  1617', CX, CY, 206, Math.PI / 2, 1.54, `bold 12.5px ${SERIF_FONT}`, pal.highlight, true);

  const R = 166;
  const triCY = CY + 12;
  const triVerts = getPolygonVertices(CX, triCY, R, 3, -Math.PI / 2);

  // Exact mathematical square inscribed in equilateral triangle of circumradius R:
  // Height = 1.5 * R, Base = R * sqrt(3), s = (1.5 * sqrt(3) / (1.5 + sqrt(3))) * R
  const sqSide = ((1.5 * Math.sqrt(3)) / (1.5 + Math.sqrt(3))) * R;
  const sqBot = triCY + 0.5 * R;
  const sqTop = sqBot - sqSide;
  const sqLeft = CX - sqSide / 2;
  const sqRight = CX + sqSide / 2;
  const innerCircleCY = (sqTop + sqBot) * 0.5;
  const innerCircleR = sqSide * 0.5;

  // Soft alchemical tincture wash inside the Philosopher Stone core
  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.12);
  ctx.shadowBlur = 0;
  fillCircle(ctx, CX, innerCircleCY, innerCircleR);
  ctx.restore();

  // Subtle woodcut compass arcs behind the squared circle
  drawWoodcutHatchBand(ctx, CX, triCY, R - 8, R, 64, pal, 0.25, 0.02);

  // 1. Outer Circle (Spirit / All)
  drawEngravedCircle(ctx, CX, triCY, R, pal, 3.0, 0.98, true);

  // 2. Inscribed Equilateral Triangle (Body, Soul, Spirit)
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, triVerts), pal, 2.8, 0.98, true);

  // 3. Inscribed Square (The Four Elements) touching triangle sides exactly
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(sqLeft, sqTop);
      ctx.lineTo(sqRight, sqTop);
      ctx.lineTo(sqRight, sqBot);
      ctx.lineTo(sqLeft, sqBot);
      ctx.closePath();
    },
    pal,
    2.6,
    0.98,
    true
  );

  // 4. Inner Circle (The Philosopher Stone / Rebis)
  drawEngravedCircle(ctx, CX, innerCircleCY, innerCircleR, pal, 2.6, 1.0, true);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.65);
  strokeCircle(ctx, CX, innerCircleCY, innerCircleR - 7);

  // Sun & Moon Rebis conjunction inside the innermost circle (Maier Emblem XXI)
  drawVectorPlanetGlyph(ctx, CX - 20, innerCircleCY, 14, 'sol', pal, 1.6);
  drawVectorPlanetGlyph(ctx, CX + 20, innerCircleCY, 14, 'luna', pal, 1.6);

  // Four classical element triangles flanking the square corners
  drawVectorElementGlyph(ctx, CX, triVerts[0][1] + 28, 10, 'fire', pal, 1.4);
  drawVectorElementGlyph(ctx, sqLeft - 24, sqBot - 16, 9, 'earth', pal, 1.4);
  drawVectorElementGlyph(ctx, sqRight + 24, sqBot - 16, 9, 'water', pal, 1.4);
  drawVectorElementGlyph(ctx, CX, triCY + R - 18, 9, 'air', pal, 1.4);
}

/* ============================================================================
 * 15. OUROBOROS OF CLEOPATRA (Hen to Pan, Chrysopoea of Cleopatra)
 * Continuous self-devouring serpent ring with dark/spotted halves & "ἓν τὸ πᾶν"
 * ========================================================================== */
function drawOuroborosHenToPan(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 226, 48, true);

  drawArcText(ctx, 'ΧΡΥΣΟΠΟΙΙΑ  ·  OVROBOROS', CX, CY, 208, -Math.PI / 2, 1.54, `bold 13px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'SOLVE  ET  COAGVLA', CX, CY, 208, Math.PI / 2, 1.32, `bold 13px ${SERIF_FONT}`, pal.highlight, true);

  // Inner sanctuary double circle containing the Greek inscription
  drawEngravedCircle(ctx, CX, CY, 114, pal, 1.8, 0.88, true);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.55);
  strokeCircle(ctx, CX, CY, 106);

  // Stylized circular Ouroboros body (R_mid = 148)
  const rMid = 148;
  const headAngle = -Math.PI * 0.72; // ~10 o'clock jaw clasping tail

  // Dark upper-right serpent body arc (as in Chrysopoea of Cleopatra)
  ctx.save();
  ctx.strokeStyle = withAlpha(pal.halo, 0.24);
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(CX, CY, rMid, headAngle + 0.22, headAngle + Math.PI * 1.05);
  ctx.stroke();
  ctx.restore();

  // Outer & inner coiled serpent contours
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.arc(CX, CY, rMid + 16, headAngle + 0.14, headAngle + TAU - 0.18);
    },
    pal,
    2.4,
    0.98,
    true
  );
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.arc(CX, CY, rMid - 15, headAngle + 0.16, headAngle + TAU - 0.12);
    },
    pal,
    2.1,
    0.96,
    true
  );

  // Dorsal woodcut spines along the dark upper-right arch & speckled scales along the lower-left tail
  setInkStyle(ctx, pal.highlight, 1.35, 2, 0.8);
  for (let i = 0; i < 18; i++) {
    const a = headAngle + 0.26 + i * 0.15;
    const xB = CX + Math.cos(a) * (rMid + 16);
    const yB = CY + Math.sin(a) * (rMid + 16);
    const xTip = CX + Math.cos(a - 0.04) * (rMid + 26);
    const yTip = CY + Math.sin(a - 0.04) * (rMid + 26);
    ctx.beginPath();
    ctx.moveTo(xB, yB);
    ctx.lineTo(xTip, yTip);
    ctx.stroke();
  }

  // Speckled alchemical scales along the lower arc
  setInkStyle(ctx, pal.chalk, 1, 2, 0.72);
  for (let i = 0; i < 24; i++) {
    const a = headAngle + Math.PI * 0.96 + i * 0.125;
    const rr = rMid + (i % 2 === 0 ? -5 : 6);
    fillCircle(ctx, CX + Math.cos(a) * rr, CY + Math.sin(a) * rr, i % 3 === 0 ? 2.4 : 1.7);
  }

  // Tapering tail entering the serpent jaws
  const tailTipA = headAngle + 0.04;
  const tailBaseA = headAngle - 0.22;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX + Math.cos(tailBaseA) * (rMid + 12), CY + Math.sin(tailBaseA) * (rMid + 12));
      ctx.lineTo(CX + Math.cos(tailTipA) * rMid, CY + Math.sin(tailTipA) * rMid);
      ctx.lineTo(CX + Math.cos(tailBaseA) * (rMid - 10), CY + Math.sin(tailBaseA) * (rMid - 10));
    },
    pal,
    2.0,
    0.96,
    true
  );

  // Serpent Head clasping the tail at headAngle (tangent-aligned: +X clockwise body, -X jaws biting tail)
  const headTheta = headAngle + 0.14;
  const hx = CX + Math.cos(headTheta) * rMid;
  const hy = CY + Math.sin(headTheta) * rMid;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(headTheta + Math.PI / 2);
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      // Upper/outer brow & snout gripping tail tip
      ctx.moveTo(12, -16);
      ctx.quadraticCurveTo(-8, -22, -26, -6);
      ctx.lineTo(-8, -2);
      // Lower/inner jaw gripping tail tip
      ctx.moveTo(12, 15);
      ctx.quadraticCurveTo(-6, 20, -24, 6);
      ctx.lineTo(-8, 2);
    },
    pal,
    2.4,
    0.98,
    true
  );
  setInkStyle(ctx, pal.highlight, 1, 3, 1);
  fillCircle(ctx, -4, -9, 2.8);
  ctx.restore();

  // Central Greek motto: ἓν τὸ πᾶν ("All is One")
  ctx.save();
  ctx.font = `bold 27px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 5;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ἓν τὸ πᾶν', CX, CY - 6);
  ctx.font = `bold 12px ${SERIF_FONT}`;
  ctx.fillStyle = withAlpha(pal.chalk, 0.86);
  ctx.fillText('HEN TO PAN', CX, CY + 24);
  ctx.restore();
}

/* ============================================================================
 * 16. EYE OF HORUS (WEDJAT & EGYPTIAN FRACTIONS)
 * Verified against Eye_of_Horus_bw.svg & Eye_of_Horus_(fractions).svg
 * ========================================================================== */
function drawEyeOfHorusWedjat(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 48, true);

  drawArcText(ctx, 'WEDJAT  ·  EYE OF HORVS', CX, CY, 207, -Math.PI / 2, 1.5, `bold 13.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, '1/2 · 1/4 · 1/8 · 1/16 · 1/32 · 1/64', CX, CY, 207, Math.PI / 2, 1.65, `bold 11.5px ${SERIF_FONT}`, pal.highlight, true);

  // Subtle lunar framing circle around the Wedjat eye
  drawEngravedCircle(ctx, CX, CY, 184, pal, 1.4, 0.65, false);

  const ex = CX - 8;
  const ey = CY - 24;

  // 1. Sweeping Egyptian Eyebrow
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(ex - 118, ey - 28);
      ctx.bezierCurveTo(ex - 48, ey - 94, ex + 48, ey - 76, ex + 128, ey - 28);
      ctx.lineTo(ex + 128, ey - 16);
      ctx.bezierCurveTo(ex + 46, ey - 62, ex - 48, ey - 80, ex - 112, ey - 18);
      ctx.closePath();
    },
    pal,
    2.4,
    0.98,
    true
  );

  // 2. Eye Almond Contour + Medial Tear Canthus + Lateral Kohl Line
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      // Upper lid extending into kohl tail on right
      ctx.moveTo(ex - 96, ey + 6);
      ctx.bezierCurveTo(ex - 44, ey - 46, ex + 42, ey - 40, ex + 84, ey + 4);
      ctx.lineTo(ex + 138, ey + 4);
      // Lower lid curve
      ctx.moveTo(ex + 84, ey + 10);
      ctx.bezierCurveTo(ex + 38, ey + 46, ex - 44, ey + 48, ex - 96, ey + 6);
    },
    pal,
    2.8,
    1.0,
    true
  );

  // 3. Pupil & Iris Disk
  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.2);
  ctx.shadowBlur = 0;
  fillCircle(ctx, ex - 4, ey + 4, 29);
  ctx.restore();
  drawEngravedCircle(ctx, ex - 4, ey + 4, 29, pal, 2.4, 0.98, true);
  setInkStyle(ctx, pal.highlight, 1.4, 4, 0.98);
  fillCircle(ctx, ex - 4, ey + 4, 11.5);

  // 4. Vertical Falcon Cheek Drop beneath lower eyelid
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(ex - 18, ey + 38);
      ctx.lineTo(ex - 20, ey + 124);
      ctx.quadraticCurveTo(ex - 26, ey + 138, ex - 38, ey + 132);
      ctx.quadraticCurveTo(ex - 44, ey + 120, ex - 42, ey + 96);
      ctx.quadraticCurveTo(ex - 58, ey + 78, ex - 76, ey + 72);
      ctx.quadraticCurveTo(ex - 78, ey + 62, ex - 54, ey + 62);
      ctx.lineTo(ex - 42, ey + 36);
    },
    pal,
    2.4,
    0.98,
    true
  );

  // 5. Curved Falcon Spiral Tail sweeping down-right and coiling inward
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(ex - 2, ey + 38);
      ctx.bezierCurveTo(ex + 34, ey + 86, ex + 84, ey + 116, ex + 124, ey + 112);
      ctx.bezierCurveTo(ex + 158, ey + 108, ex + 168, ey + 64, ex + 136, ey + 52);
      ctx.bezierCurveTo(ex + 108, ey + 42, ex + 90, ey + 66, ex + 104, ey + 88);
      ctx.bezierCurveTo(ex + 116, ey + 104, ex + 136, ey + 92, ex + 128, ey + 74);
    },
    pal,
    2.6,
    1.0,
    true
  );

  // Fraction annotations placed cleanly near the 6 classic Eye components
  ctx.save();
  ctx.font = `bold 11px ${SERIF_FONT}`;
  ctx.fillStyle = withAlpha(pal.highlight, 0.88);
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1/2', ex - 64, ey + 6);
  ctx.fillText('1/4', ex - 4, ey + 4);
  ctx.fillText('1/8', ex + 4, ey - 66);
  ctx.fillText('1/16', ex + 52, ey + 6);
  ctx.fillText('1/32', ex - 54, ey + 104);
  ctx.fillText('1/64', ex + 114, ey + 82);
  ctx.restore();
}

/* ============================================================================
 * 17. ALCHEMICAL TRIA PRIMA & FOUR ELEMENTS MANDALA
 * Paracelsian Sulfur, Mercury, Salt + Fire, Water, Air, Earth (100% vector)
 * ========================================================================== */
function drawTriaPrimaMandala(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 64, true);

  drawArcText(ctx, 'TRIA PRIMA  ·  SVLFVR  ·  MERCVRIVS  ·  SAL', CX, CY, 207, -Math.PI / 2, 2.05, `bold 11.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'IGNIS  ·  AER  ·  AQVA  ·  TERRA', CX, CY, 207, Math.PI / 2, 1.56, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  // Interlaced Octagram framing the 4 Classical Elements & 3 Primes
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, getPolygonVertices(CX, CY, 184, 4, -Math.PI / 2)), pal, 2.0, 0.85, false);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, getPolygonVertices(CX, CY, 184, 4, -Math.PI / 4)), pal, 2.0, 0.85, false);
  drawEngravedCircle(ctx, CX, CY, 134, pal, 1.8, 0.88, true);

  // Four Classical Aristotelian Element Triangles at Cardinal Points
  const elemSpots: [number, number, 'air' | 'fire' | 'earth' | 'water', string][] = [
    [CX, CY - 154, 'air', 'AER'],
    [CX + 154, CY, 'fire', 'IGNIS'],
    [CX, CY + 154, 'earth', 'TERRA'],
    [CX - 154, CY, 'water', 'AQVA']
  ];
  for (const [ex, ey, elem, label] of elemSpots) {
    drawEngravedCircle(ctx, ex, ey, 22, pal, 1.4, 0.88, false);
    drawVectorElementGlyph(ctx, ex, ey, 11.5, elem, pal, 1.6);
    ctx.save();
    ctx.font = `bold 9px ${SERIF_FONT}`;
    ctx.fillStyle = withAlpha(pal.chalk, 0.8);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, ex, ey + (ey < CY ? 29 : -29));
    ctx.restore();
  }

  // Central Equilateral Triangle of the Three Primes
  const triPts = getPolygonVertices(CX, CY + 10, 108, 3, -Math.PI / 2);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, triPts), pal, 2.6, 0.98, true);

  // Sulfur (top), Mercury (bottom-right), Salt (bottom-left)
  const primeSpots: [number, number, 'sulfur' | 'mercury' | 'salt', string][] = [
    [triPts[0][0], triPts[0][1] + 24, 'sulfur', 'SVLFVR'],
    [triPts[1][0] - 28, triPts[1][1] - 16, 'mercury', 'MERCVRIVS'],
    [triPts[2][0] + 28, triPts[2][1] - 16, 'salt', 'SAL']
  ];
  for (const [px, py, prime, label] of primeSpots) {
    drawEngravedCircle(ctx, px, py, 21, pal, 1.4, 0.88, false);
    drawVectorTriaPrimaGlyph(ctx, px, py, 13, prime, pal, 1.6);
    ctx.save();
    ctx.font = `bold 8.5px ${SERIF_FONT}`;
    ctx.fillStyle = pal.highlight;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px, py + 28);
    ctx.restore();
  }

  // Central Azoth / Black Sulfur crucible star
  drawEngravedCircle(ctx, CX, CY + 12, 24, pal, 1.5, 0.9, false);
  drawVectorTriaPrimaGlyph(ctx, CX, CY + 12, 13, 'black_sulfur', pal, 1.5);
}

/* ============================================================================
 * 18. CADUCEUS OF HERMES TRISMEGISTUS (KERYKEION)
 * ========================================================================== */
function drawCaduceusHermes(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 60, true);

  drawArcText(ctx, 'HERMES TRISMEGISTVS  ·  KERYKEION', CX, CY, 207, -Math.PI / 2, 1.65, `bold 12.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'SOLVE  ·  ET  ·  COAGVLA', CX, CY, 207, Math.PI / 2, 1.38, `bold 12.5px ${SERIF_FONT}`, pal.highlight, true);

  // Central Herald Staff & Solar Pommel
  const staffTop = 98;
  const staffBot = 418;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX, staffTop + 18);
      ctx.lineTo(CX, staffBot);
    },
    pal,
    3.6,
    1.0,
    true
  );
  drawEngravedCircle(ctx, CX, staffTop, 16, pal, 2.4, 1.0, true);
  setInkStyle(ctx, pal.highlight, 1, 4, 1);
  fillCircle(ctx, CX, staffTop, 5);
  drawEngravedCircle(ctx, CX, staffBot + 4, 6, pal, 1.8, 0.92, false);

  // Twin Symmetrical Feathered Wings
  for (const side of [-1, 1]) {
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(CX + side * 14, staffTop + 14);
        ctx.bezierCurveTo(CX + side * 68, staffTop - 30, CX + side * 136, staffTop - 10, CX + side * 164, staffTop + 36);
        ctx.bezierCurveTo(CX + side * 124, staffTop + 44, CX + side * 66, staffTop + 48, CX + side * 14, staffTop + 36);
      },
      pal,
      2.4,
      0.98,
      true
    );

    // Individual woodcut pinion feathers
    setInkStyle(ctx, pal.chalk, 1.35, 2, 0.78);
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const sx = CX + side * (26 + t * 92);
      const sy = staffTop + 12 - Math.sin(t * Math.PI) * 14;
      const ex = CX + side * (46 + t * 114);
      const ey = staffTop + 56 - t * 16;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + ex) * 0.5, (sy + ey) * 0.5 + 8, ex, ey);
      ctx.stroke();
    }
  }

  // Twin Entwined Serpents crossing symmetrically along the staff (3 nodes)
  for (const side of [-1, 1]) {
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        // Tail rising from bottom
        ctx.moveTo(CX + side * 14, staffBot - 16);
        ctx.bezierCurveTo(CX + side * 38, staffBot - 44, CX - side * 48, 336, CX, 316);
        ctx.bezierCurveTo(CX + side * 56, 294, CX + side * 56, 250, CX, 232);
        ctx.bezierCurveTo(CX - side * 64, 212, CX - side * 64, 168, CX, 152);
        // Crest arching under wing toward facing serpent head
        ctx.bezierCurveTo(CX + side * 44, 140, CX + side * 42, 118, CX + side * 22, 122);
      },
      pal,
      2.5,
      0.98,
      true
    );
    // Serpent head & eye
    drawEngravedCircle(ctx, CX + side * 20, 123, 5.5, pal, 1.6, 0.96, false);
    setInkStyle(ctx, pal.highlight, 1, 2, 1);
    fillCircle(ctx, CX + side * 18, 122, 1.8);
  }

  // Subtle Mercury emblem watermark in lower band
  drawVectorPlanetGlyph(ctx, CX, 434, 10, 'mercury', pal, 1.4);
}

/* ============================================================================
 * 19. SEAL OF THE SEVEN ARCHANGELS (HEPTAMERON / PLANETARY HEPTAGRAM)
 * ========================================================================== */
function drawSealOfSevenArchangels(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 56, true);

  const startAngle = -Math.PI / 2;
  const step = TAU / 7;

  // Outer Heptagon bearing the 7 Classical Archangel Names (auto-upright!)
  const outerHept = getPolygonVertices(CX, CY, 210, 7, startAngle);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, outerHept), pal, 2.2, 0.94, true);

  const archangels = ['MICHAEL', 'GABRIEL', 'SAMAEL', 'RAPHAEL', 'ZADKIEL', 'ANAEL', 'CASSIEL'];
  const planets: ('sol' | 'luna' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn')[] = [
    'sol',
    'luna',
    'mars',
    'mercury',
    'jupiter',
    'venus',
    'saturn'
  ];

  for (let i = 0; i < 7; i++) {
    const p1 = outerHept[i];
    const p2 = outerHept[(i + 1) % 7];
    drawAutoUprightEdgeLabel(
      ctx,
      archangels[i],
      p1[0],
      p1[1],
      p2[0],
      p2[1],
      11,
      `bold 10.5px ${SERIF_FONT}`,
      pal.highlight,
      CX,
      CY
    );
  }

  // Inner circle & primary interlaced {7/2} Heptagram
  drawEngravedCircle(ctx, CX, CY, 180, pal, 1.8, 0.86, false);
  const starVerts = drawEngravedStarPolygon(ctx, CX, CY, 176, 7, 2, pal, 2.8, startAngle, 1.0);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.44);
  drawStarPolygon(ctx, CX, CY, 176, 7, 3, startAngle);

  // Seven Planetary Medallions positioned at the 7 Star Bays
  for (let i = 0; i < 7; i++) {
    const a = startAngle + i * step;
    const mx = CX + Math.cos(a) * 124;
    const my = CY + Math.sin(a) * 124;
    drawEngravedCircle(ctx, mx, my, 16, pal, 1.35, 0.88, false);
    drawVectorPlanetGlyph(ctx, mx, my, 9.2, planets[i], pal, 1.45);
    setInkStyle(ctx, pal.highlight, 1, 3, 0.95);
    fillCircle(ctx, starVerts[i][0], starVerts[i][1], 3.2);
  }

  // Central Sanctum Heptagon & AGLA Core
  drawEngravedCircle(ctx, CX, CY, 62, pal, 1.8, 0.92, true);
  setInkStyle(ctx, pal.chalk, 1.1, 2, 0.65);
  traceClosedPoints(ctx, getPolygonVertices(CX, CY, 54, 7, startAngle + Math.PI / 7));
  ctx.stroke();

  ctx.save();
  ctx.font = `bold 17px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.shadowColor = pal.core;
  ctx.shadowBlur = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AGLA', CX, CY - 7);
  ctx.font = `bold 10px ${SERIF_FONT}`;
  ctx.fillText('HEPTAGRAMMA', CX, CY + 14);
  ctx.restore();
}

/* ============================================================================
 * 20. ANKH & DJED PILLAR SANCTUM SEAL (Ancient Egyptian Religion)
 * ========================================================================== */
function drawAnkhDjedSanctum(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 48, true);

  drawArcText(ctx, 'ANKH  ·  DJED  ·  WAS', CX, CY, 207, -Math.PI / 2, 1.32, `bold 13.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'LIFE  ·  STABILITY  ·  DOMINION', CX, CY, 207, Math.PI / 2, 1.56, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  // Neb Basket Foundation at base
  const nebY = CY + 128;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX - 94, nebY);
      ctx.lineTo(CX + 94, nebY);
      ctx.bezierCurveTo(CX + 86, nebY + 34, CX - 86, nebY + 34, CX - 94, nebY);
    },
    pal,
    2.4,
    0.96,
    true
  );

  // Central 4-Capital Osirian Djed Pillar rising from Neb basket
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX - 26, nebY);
      ctx.lineTo(CX - 18, CY - 24);
      ctx.lineTo(CX + 18, CY - 24);
      ctx.lineTo(CX + 26, nebY);
    },
    pal,
    2.5,
    0.98,
    true
  );

  // Vertical woodcut fluting on the Djed shaft
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.56);
  ctx.beginPath();
  ctx.moveTo(CX - 8, CY - 24);
  ctx.lineTo(CX - 11, nebY);
  ctx.moveTo(CX + 8, CY - 24);
  ctx.lineTo(CX + 11, nebY);
  ctx.stroke();

  // Four horizontal Djed capitals (vertebrae bars)
  for (let i = 0; i < 4; i++) {
    const by = CY - 24 + i * 20;
    const bw = 38 + i * 3;
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(CX - bw, by - 5);
        ctx.lineTo(CX + bw, by - 5);
        ctx.lineTo(CX + bw + 3, by + 5);
        ctx.lineTo(CX - bw - 3, by + 5);
        ctx.closePath();
      },
      pal,
      2.0,
      0.95,
      true
    );
  }

  // Crowning Ankh (Crux Ansata) rising from the top Djed capital
  const ankhBarY = CY - 74;
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      // Droplet loop
      ctx.moveTo(CX, ankhBarY);
      ctx.bezierCurveTo(CX - 34, ankhBarY - 22, CX - 26, ankhBarY - 76, CX, ankhBarY - 76);
      ctx.bezierCurveTo(CX + 26, ankhBarY - 76, CX + 34, ankhBarY - 22, CX, ankhBarY);
      // Crossbar & stem
      ctx.moveTo(CX - 40, ankhBarY);
      ctx.lineTo(CX + 40, ankhBarY);
      ctx.moveTo(CX, ankhBarY);
      ctx.lineTo(CX, CY - 24);
    },
    pal,
    2.8,
    1.0,
    true
  );
  setInkStyle(ctx, pal.chalk, 1.1, 2, 0.68);
  ctx.beginPath();
  safeEllipse(ctx, CX, ankhBarY - 40, 12, 20, 0, 0, TAU);
  ctx.stroke();

  // Twin flanking Was Scepters
  for (const side of [-1, 1]) {
    const wx = CX + side * 72;
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(wx, nebY);
        ctx.lineTo(wx, CY - 82);
        // Anubis head finial & forked base
        ctx.lineTo(wx + side * 14, CY - 92);
        ctx.moveTo(wx, CY - 82);
        ctx.lineTo(wx - side * 10, CY - 74);
        ctx.moveTo(wx, nebY);
        ctx.lineTo(wx - 7, nebY + 12);
        ctx.moveTo(wx, nebY);
        ctx.lineTo(wx + 7, nebY + 12);
      },
      pal,
      2.1,
      0.92,
      false
    );
  }
}

/* ============================================================================
 * 21. MICROCOSMIC PENTAGRAM OF ELIPHAS LEVI
 * Verified against Pentagram_(Levi).jpg (Dogme et Rituel de la Haute Magie, 1855)
 * ========================================================================== */
function drawEliphasLeviPentagram(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 60, true);

  // Outer 5-syllable Tetragrammaton ring: TE - TRA - GRAM - MA - TON
  const syllables: [number, string, boolean][] = [
    [-Math.PI * 0.72, 'TE', false],
    [-Math.PI * 0.28, 'TRA', false],
    [Math.PI * 0.14, 'GRAM', false],
    [Math.PI * 0.5, 'MA', true],
    [Math.PI * 0.86, 'TON', true]
  ];
  for (const [ang, syl, bottom] of syllables) {
    drawArcText(ctx, syl, CX, CY, 202, ang, Math.max(0.22, syl.length * 0.11), `bold 18px ${SERIF_FONT}`, pal.highlight, bottom);
  }

  // Primary upright {5/2} Pentagram of the Microcosm
  drawEngravedCircle(ctx, CX, CY, 180, pal, 1.5, 0.78, false);
  drawEngravedStarPolygon(ctx, CX, CY, 178, 5, 2, pal, 3.0, -Math.PI / 2, 1.0);
  setInkStyle(ctx, pal.chalk, 1.1, 2, 0.58);
  drawStarPolygon(ctx, CX, CY, 164, 5, 2, -Math.PI / 2);

  // Central vertical Caduceus inside the Pentagram (characteristic of Levi's diagram!)
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX, CY - 52);
      ctx.lineTo(CX, CY + 54);
      ctx.moveTo(CX - 22, CY - 34);
      ctx.quadraticCurveTo(CX, CY - 24, CX + 22, CY - 34);
    },
    pal,
    1.8,
    0.94,
    false
  );
  drawEngravedCircle(ctx, CX, CY - 14, 9, pal, 1.5, 0.92, false);
  drawEngravedCircle(ctx, CX, CY + 12, 9, pal, 1.5, 0.92, false);

  // Top ray: Alpha & twin Eyes of Spirit
  ctx.save();
  ctx.font = `bold 14px ${SERIF_FONT}`;
  ctx.fillStyle = pal.highlight;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A', CX, CY - 78);
  ctx.fillText('הוה', CX - 56, CY - 44);
  ctx.fillText('אדם', CX + 56, CY - 44);
  ctx.restore();
  fillCircle(ctx, CX - 10, CY - 100, 2.4);
  fillCircle(ctx, CX + 10, CY - 100, 2.4);

  // Planetary icons on the arms & legs (Mars left, Venus right, Sol & Luna inner legs)
  drawVectorPlanetGlyph(ctx, CX - 114, CY - 34, 10, 'mars', pal, 1.4);
  drawVectorPlanetGlyph(ctx, CX + 114, CY - 34, 10, 'venus', pal, 1.4);
  drawVectorPlanetGlyph(ctx, CX - 42, CY + 10, 9.5, 'sol', pal, 1.4);
  drawVectorPlanetGlyph(ctx, CX + 42, CY + 10, 9.5, 'luna', pal, 1.4);

  // Four Magical Weapons at bottom/flanking rims: Pentacle (W), Sword (S), Wand (SE), Cup (SW)
  drawEngravedCircle(ctx, CX - 146, CY + 52, 13, pal, 1.3, 0.85, false);
  setInkStyle(ctx, pal.highlight, 1.3, 2, 0.88);
  ctx.beginPath();
  // Sword across base
  ctx.moveTo(CX - 34, CY + 150);
  ctx.lineTo(CX + 34, CY + 150);
  ctx.moveTo(CX - 22, CY + 143);
  ctx.lineTo(CX - 22, CY + 157);
  // Wand on right flank
  ctx.moveTo(CX + 120, CY + 40);
  ctx.lineTo(CX + 152, CY + 96);
  // Chalice on lower-left flank
  ctx.moveTo(CX - 94, CY + 118);
  ctx.lineTo(CX - 76, CY + 118);
  ctx.lineTo(CX - 85, CY + 132);
  ctx.closePath();
  ctx.stroke();
}

/* ============================================================================
 * 22. ALCHEMICAL BLACK SULFUR / LEVIATHAN CROSS
 * ========================================================================== */
function drawLeviathanBlackSulfur(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 48, true);

  drawArcText(ctx, 'SVLFVR NIGRVM  ·  BRIMSTONE', CX, CY, 207, -Math.PI / 2, 1.56, `bold 13px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'INFINITVM  ·  LEVIATHAN', CX, CY, 207, Math.PI / 2, 1.38, `bold 13px ${SERIF_FONT}`, pal.highlight, true);

  drawEngravedCircle(ctx, CX, CY, 182, pal, 1.6, 0.78, false);
  drawWoodcutHatchBand(ctx, CX, CY, 168, 182, 72, pal, 0.25, 0.02);

  // Subtle sulfur crucible triangle behind the cross
  const triPts = getPolygonVertices(CX, CY - 14, 134, 3, -Math.PI / 2);
  setInkStyle(ctx, pal.chalk, 1.15, 2, 0.42);
  traceClosedPoints(ctx, triPts);
  ctx.stroke();

  // Central Monumental Vector Black Sulfur / Leviathan Cross
  drawVectorTriaPrimaGlyph(ctx, CX, CY + 6, 128, 'black_sulfur', pal, 4.4);

  // Four ornamental flame-triangles in diagonal quadrants
  for (const [fx, fy] of [
    [CX - 102, CY - 78],
    [CX + 102, CY - 78],
    [CX - 102, CY + 92],
    [CX + 102, CY + 92]
  ]) {
    drawVectorElementGlyph(ctx, fx, fy, 11, 'fire', pal, 1.35);
  }
}

/* ============================================================================
 * 23. SECRET SEAL OF SOLOMON (Goetia Brazen Vessel Seal)
 * Verified against Wikimedia Goetia_seal_of_solomon.svg
 * ========================================================================== */
function drawGoetiaSecretSeal(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 36, true);

  drawArcText(ctx, 'SIGILLVM SECRETVM SALOMONIS', CX, CY, 207, -Math.PI / 2, 1.68, `bold 12px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'ARS GOETIA  ·  LXXII SPIRITVS', CX, CY, 207, Math.PI / 2, 1.56, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  // Inner ring & Solomonic horizon baseline
  drawEngravedCircle(ctx, CX, CY, 152, pal, 2.0, 0.92, true);
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX - 152, CY);
      ctx.lineTo(CX + 152, CY);
      ctx.moveTo(CX, CY - 152);
      ctx.lineTo(CX, CY - 118);
      ctx.moveTo(CX, CY + 82);
      ctx.lineTo(CX, CY + 152);
    },
    pal,
    2.0,
    0.9,
    false
  );

  // Brazen Vessel Silhouette: converging diagonal pillars from base bar up to crowned solar ring
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.arc(CX, CY - 84, 34, Math.PI * 0.68, Math.PI * 0.32, false);
      ctx.moveTo(CX - 54, CY + 86);
      ctx.lineTo(CX - 18, CY - 54);
      ctx.moveTo(CX + 54, CY + 86);
      ctx.lineTo(CX + 18, CY - 54);
      // Lower chalice arc & horizontal crossbar
      ctx.moveTo(CX - 54, CY - 46);
      ctx.lineTo(CX + 54, CY - 46);
      ctx.bezierCurveTo(CX + 50, CY - 12, CX - 50, CY - 12, CX - 54, CY - 46);
      ctx.moveTo(CX - 50, CY - 34);
      ctx.lineTo(CX + 50, CY - 34);
    },
    pal,
    2.6,
    0.98,
    true
  );

  // Rectangular vessel tablet beneath horizon line
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX - 94, CY + 24);
      ctx.lineTo(CX + 94, CY + 24);
      ctx.lineTo(CX + 94, CY + 42);
      ctx.lineTo(CX - 94, CY + 42);
      ctx.closePath();
    },
    pal,
    2.2,
    0.95,
    false
  );

  // Flanking Solomonic spirit-seal node chains from Goetia_seal_of_solomon.svg
  const nodeChains: [number, number][][] = [
    [
      [CX - 122, CY - 120],
      [CX - 94, CY - 154],
      [CX - 134, CY - 136],
      [CX - 102, CY - 110]
    ],
    [
      [CX + 82, CY - 152],
      [CX + 150, CY - 106],
      [CX + 144, CY - 76],
      [CX + 98, CY - 112]
    ],
    [
      [CX + 158, CY + 40],
      [CX + 158, CY + 78],
      [CX + 146, CY + 114]
    ],
    [
      [CX - 158, CY + 48],
      [CX - 154, CY + 92],
      [CX - 138, CY + 122]
    ]
  ];
  for (const chain of nodeChains) {
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        ctx.moveTo(chain[0][0], chain[0][1]);
        for (let i = 1; i < chain.length; i++) {
          ctx.lineTo(chain[i][0], chain[i][1]);
        }
      },
      pal,
      1.8,
      0.9,
      false
    );
    for (const [nx, ny] of chain) {
      drawEngravedCircle(ctx, nx, ny, 5.5, pal, 1.5, 0.94, false);
    }
  }
}

/* ============================================================================
 * 24. PYTHAGOREAN TETRACTYS & 72-LETTER YHWH TRIAD
 * 10 points arranged in 1+2+3+4 rows enclosing Hebrew Yod-Heh-Vav-Heh
 * ========================================================================== */
function drawPythagoreanTetractys(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 40, true);

  drawArcText(ctx, 'TETRACTYS  ·  ΜΟΝΑΣ · ΔΥΑΣ · ΤΡΙΑΣ · ΤΕΤΡΑΣ', CX, CY, 207, -Math.PI / 2, 2.02, `bold 11.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'DECAD X  ·  SHEM LXXII', CX, CY, 207, Math.PI / 2, 1.32, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  const triCY = CY + 22;
  const triPts = getPolygonVertices(CX, triCY, 174, 3, -Math.PI / 2);
  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, triPts), pal, 2.8, 0.98, true);
  setInkStyle(ctx, pal.chalk, 1.0, 2, 0.52);
  traceClosedPoints(ctx, getPolygonVertices(CX, triCY, 186, 3, -Math.PI / 2));
  ctx.stroke();

  // 4 rows of 1, 2, 3, 4 nodes (10 total) inscribed with the 72-value YHWH Kabbalistic Tetractys
  const rows: string[][] = [
    ['י'],
    ['ה', 'י'],
    ['ו', 'ה', 'י'],
    ['ה', 'ו', 'ה', 'י']
  ];
  const rowStepY = 64;
  const colStepX = 68;
  const topY = CY - 82;

  for (let r = 0; r < rows.length; r++) {
    const count = rows[r].length;
    const y = topY + r * rowStepY;
    const xStart = CX - ((count - 1) * colStepX) * 0.5;

    if (count > 1) {
      setInkStyle(ctx, pal.chalk, 1.15, 2, 0.56);
      ctx.beginPath();
      ctx.moveTo(xStart, y);
      ctx.lineTo(xStart + (count - 1) * colStepX, y);
      ctx.stroke();
    }

    for (let c = 0; c < count; c++) {
      const nx = xStart + c * colStepX;
      ctx.save();
      ctx.fillStyle = withAlpha(pal.halo, 0.16);
      ctx.shadowBlur = 0;
      fillCircle(ctx, nx, y, 20);
      ctx.restore();

      drawEngravedCircle(ctx, nx, y, 20, pal, 2.1, 0.96, true);
      setInkStyle(ctx, pal.chalk, 0.9, 1.5, 0.65);
      strokeCircle(ctx, nx, y, 15.5);

      ctx.save();
      ctx.font = `bold 18px ${SERIF_FONT}`;
      ctx.fillStyle = pal.highlight;
      ctx.shadowColor = pal.core;
      ctx.shadowBlur = 3;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(rows[r][c], nx, y + 1);
      ctx.restore();
    }
  }
}

/* ============================================================================
 * 25. AEGISHJALMUR (ICELANDIC HELM OF AWE)
 * 8 radial trident arms + 3 protective crescent bars per arm + central binding rings
 * ========================================================================== */
function drawAegishjalmurHelm(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 48, true);

  drawArcText(ctx, 'ÆGISHJÁLMVR  ·  HELM OF AWE', CX, CY, 207, -Math.PI / 2, 1.56, `bold 13px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'GALDRABÓK  ·  FAFNISMAL', CX, CY, 207, Math.PI / 2, 1.44, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  // Outer Elder Futhark ring characters
  const runes = Array.from('ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ');
  drawRingCharacters(ctx, runes, CX, CY, 184, -Math.PI / 2, TAU / runes.length, `bold 11.5px ${SERIF_FONT}`, withAlpha(pal.chalk, 0.78), true);

  // 8 radial staves with 3 protective cross-crescents and outer trident forks
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 8;
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(a);

    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        // Radial shaft from center ring to trident tip
        ctx.moveTo(16, 0);
        ctx.lineTo(156, 0);
        // Outer trident fork
        ctx.moveTo(128, 0);
        ctx.quadraticCurveTo(140, -18, 152, -20);
        ctx.moveTo(128, 0);
        ctx.quadraticCurveTo(140, 18, 152, 20);
        // Three curved binding crossbars along the stave
        for (const bx of [52, 76, 100]) {
          ctx.moveTo(bx + 6, -15);
          ctx.quadraticCurveTo(bx - 5, 0, bx + 6, 15);
        }
      },
      pal,
      2.3,
      0.98,
      true
    );

    setInkStyle(ctx, pal.highlight, 1, 3, 0.92);
    fillCircle(ctx, 160, 0, 2.5);
    ctx.restore();
  }

  // Central Helm core circles
  drawEngravedCircle(ctx, CX, CY, 24, pal, 2.5, 0.98, true);
  drawEngravedCircle(ctx, CX, CY, 12, pal, 1.6, 0.94, false);
  setInkStyle(ctx, pal.highlight, 1, 4, 1);
  fillCircle(ctx, CX, CY, 4);
}

/* ============================================================================
 * 26. EIGHT-POINTED STAR OF CHAOS (CHAOSPHERE)
 * ========================================================================== */
function drawChaosStarEightfold(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 64, true);

  drawArcText(ctx, 'CHAOS  ·  EIGHTFOLD STAR', CX, CY, 207, -Math.PI / 2, 1.44, `bold 13.5px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'INFINITE POSSIBILITIES  ·  VIII', CX, CY, 207, Math.PI / 2, 1.56, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  drawWoodcutHatchBand(ctx, CX, CY, 54, 118, 64, pal, 0.24, 0.03);
  drawEngravedCircle(ctx, CX, CY, 120, pal, 1.6, 0.72, false);

  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 8;
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(a);

    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        // Tapered shaft
        ctx.moveTo(34, -5);
        ctx.lineTo(138, -5);
        ctx.lineTo(138, -16);
        ctx.lineTo(176, 0);
        ctx.lineTo(138, 16);
        ctx.lineTo(138, 5);
        ctx.lineTo(34, 5);
        ctx.closePath();
      },
      pal,
      2.3,
      0.98,
      true
    );

    // Inner shaft bevel spine
    setInkStyle(ctx, pal.chalk, 1.0, 2, 0.65);
    ctx.beginPath();
    ctx.moveTo(40, 0);
    ctx.lineTo(164, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Central Chaos Vortex Eye
  drawEngravedCircle(ctx, CX, CY, 36, pal, 2.8, 1.0, true);
  drawEngravedCircle(ctx, CX, CY, 22, pal, 1.5, 0.85, false);
  setInkStyle(ctx, pal.highlight, 1, 5, 0.96);
  drawFourPointSparkle(ctx, CX, CY, 10);
}

/* ============================================================================
 * 27. EYE OF PROVIDENCE (RADIANT TRINITY DELTA)
 * ========================================================================== */
function drawEyeOfProvidence(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 72, true);

  drawArcText(ctx, 'OCVLVS PROVIDENTIAE  ·  LVX', CX, CY, 207, -Math.PI / 2, 1.62, `bold 13px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'ARCHITECTVS MVNDI', CX, CY, 207, Math.PI / 2, 1.32, `bold 12.5px ${SERIF_FONT}`, pal.highlight, true);

  const eyeCY = CY + 14;
  // 36-beam radiant glory bursting behind the equilateral Delta
  for (let i = 0; i < 36; i++) {
    const a = (i * TAU) / 36;
    const rMax = i % 2 === 0 ? 186 : 158;
    setInkStyle(ctx, i % 2 === 0 ? pal.highlight : pal.chalk, i % 2 === 0 ? 1.5 : 0.95, 2.5, i % 2 === 0 ? 0.72 : 0.42);
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * 64, eyeCY + Math.sin(a) * 64);
    ctx.lineTo(CX + Math.cos(a) * rMax, eyeCY + Math.sin(a) * rMax);
    ctx.stroke();
  }

  // Double-engraved Equilateral Trinity Delta
  const outerDelta = getPolygonVertices(CX, eyeCY + 8, 152, 3, -Math.PI / 2);
  const innerDelta = getPolygonVertices(CX, eyeCY + 8, 134, 3, -Math.PI / 2);
  ctx.save();
  ctx.fillStyle = withAlpha(pal.halo, 0.14);
  ctx.shadowBlur = 0;
  traceClosedPoints(ctx, outerDelta);
  ctx.fill();
  ctx.restore();

  drawEngravedStroke(ctx, () => traceClosedPoints(ctx, outerDelta), pal, 3.0, 1.0, true);
  setInkStyle(ctx, pal.chalk, 1.35, 2, 0.78);
  traceClosedPoints(ctx, innerDelta);
  ctx.stroke();

  // All-Seeing Eye centered in the Delta
  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      ctx.moveTo(CX - 60, eyeCY + 14);
      ctx.bezierCurveTo(CX - 26, eyeCY - 24, CX + 26, eyeCY - 24, CX + 60, eyeCY + 14);
      ctx.bezierCurveTo(CX + 26, eyeCY + 52, CX - 26, eyeCY + 52, CX - 60, eyeCY + 14);
      ctx.closePath();
    },
    pal,
    2.6,
    1.0,
    true
  );

  // Iris striations & central pupil
  drawEngravedCircle(ctx, CX, eyeCY + 14, 24, pal, 2.0, 0.96, true);
  setInkStyle(ctx, pal.chalk, 0.95, 1.5, 0.65);
  drawRadialTicks(ctx, CX, eyeCY + 14, 11, 24, 16);
  setInkStyle(ctx, pal.highlight, 1, 5, 1);
  fillCircle(ctx, CX, eyeCY + 14, 10.5);
}

/* ============================================================================
 * 28. SIGIL OF LUCIFER (GRIMORIUM VERUM)
 * Verified against Wikimedia Sigil_of_Lucifer.svg
 * ========================================================================== */
function drawSigilOfLucifer(ctx: CanvasRenderingContext2D, color: string): void {
  const pal = deriveEngravingPalette(color);
  drawGothicPlateBezel(ctx, pal, 240, 224, 48, true);

  drawArcText(ctx, 'GRIMORIVM VERVM  ·  LVCIFER', CX, CY, 207, -Math.PI / 2, 1.56, `bold 13px ${SERIF_FONT}`, pal.highlight, false);
  drawArcText(ctx, 'PHOSPHOROS  ·  MORNING STAR', CX, CY, 207, Math.PI / 2, 1.56, `bold 12px ${SERIF_FONT}`, pal.highlight, true);

  drawEngravedCircle(ctx, CX, CY, 184, pal, 1.6, 0.72, false);
  drawWoodcutHatchBand(ctx, CX, CY, 174, 184, 60, pal, 0.25, 0.02);

  // Exact Grimorium Verum geometric proportions centered inside the bezel
  const topY = CY - 122;
  const barHalf = 104;
  const apexY = CY + 82;
  const legBotY = CY + 130;
  const legMidY = CY + 62;
  const leftX = CX - barHalf;
  const rightX = CX + barHalf;
  const xMidL = CX - 58;
  const xMidR = CX + 58;

  drawEngravedStroke(
    ctx,
    () => {
      ctx.beginPath();
      // Upper crown horizontal bar
      ctx.moveTo(leftX, topY);
      ctx.lineTo(rightX, topY);
      // Outer V converging to lower center apex
      ctx.moveTo(leftX, topY);
      ctx.lineTo(CX + 18, apexY + 8);
      ctx.moveTo(rightX, topY);
      ctx.lineTo(CX - 18, apexY + 8);
      // Inner crossed beams creating the chalice diamond
      ctx.moveTo(leftX, topY);
      ctx.lineTo(xMidR + 14, legMidY);
      ctx.moveTo(rightX, topY);
      ctx.lineTo(xMidL - 14, legMidY);
      // Lower inverted V-legs + crossbars
      ctx.moveTo(CX, legBotY);
      ctx.lineTo(CX - 34, legMidY);
      ctx.moveTo(CX, legBotY);
      ctx.lineTo(CX + 34, legMidY);
      ctx.moveTo(CX - 46, legMidY);
      ctx.lineTo(CX - 24, legMidY);
      ctx.moveTo(CX + 24, legMidY);
      ctx.lineTo(CX + 46, legMidY);
      // Left diagonal notch bar
      ctx.moveTo(CX - 28, legMidY + 26);
      ctx.lineTo(CX - 22, legMidY + 14);
    },
    pal,
    3.2,
    1.0,
    true
  );

  // Twin spiral volutes sweeping out left and right from the lower cross-legs
  for (const side of [-1, 1]) {
    drawEngravedStroke(
      ctx,
      () => {
        ctx.beginPath();
        const sx = CX + side * 46;
        const sy = legMidY + 10;
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(sx + side * 26, sy + 28, sx + side * 48, sy + 4, sx + side * 36, sy - 16);
        ctx.bezierCurveTo(sx + side * 26, sy - 28, sx + side * 12, sy - 16, sx + side * 20, sy - 4);
      },
      pal,
      2.4,
      0.96,
      true
    );
  }

  // Morning Star sparkle crowning the center of the crown bar
  setInkStyle(ctx, pal.highlight, 1, 5, 0.96);
  drawFourPointSparkle(ctx, CX, topY - 18, 7.5);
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
  enochian_sigillum_dei: drawEnochianSigillumDei,
  monas_hieroglyphica: drawMonasHieroglyphica,
  philosophers_stone: drawPhilosophersStone,
  ouroboros_hen_to_pan: drawOuroborosHenToPan,
  eye_of_horus_wedjat: drawEyeOfHorusWedjat,
  tria_prima_mandala: drawTriaPrimaMandala,
  caduceus_hermes: drawCaduceusHermes,
  seal_of_seven_archangels: drawSealOfSevenArchangels,
  ankh_djed_sanctum: drawAnkhDjedSanctum,
  eliphas_levi_pentagram: drawEliphasLeviPentagram,
  leviathan_black_sulfur: drawLeviathanBlackSulfur,
  goetia_secret_seal: drawGoetiaSecretSeal,
  pythagorean_tetractys: drawPythagoreanTetractys,
  aegishjalmur_helm: drawAegishjalmurHelm,
  chaos_star_eightfold: drawChaosStarEightfold,
  eye_of_providence: drawEyeOfProvidence,
  sigil_of_lucifer: drawSigilOfLucifer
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
