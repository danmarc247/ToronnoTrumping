export type CrowleyPrimaryArchiveId =
  | 'hermetic_library'
  | 'oto_usgl'
  | 'keep_silence'
  | 'hundredth_monkey'
  | 'crowley_timeline'
  | 'bill_heidrick'
  | 'sacred_texts_oto'
  | 'invisible_house'
  | 'thelemagick_library';

export interface CrowleyPrimaryArchive {
  id: CrowleyPrimaryArchiveId;
  name: string;
  shortName: string;
  url: string;
  scope: string;
  keyHoldings: string[];
  citationGuidance: string;
}

export type CrowleyFootnoteCategory =
  | 'liber_al'
  | 'thoth_tarot'
  | 'liber_777'
  | 'equinox'
  | 'correspondence'
  | 'aa_oto';

export interface CrowleyScholarlyFootnote {
  id: string;
  category: CrowleyFootnoteCategory;
  title: string;
  primarySource: string;
  archiveId: CrowleyPrimaryArchiveId;
  archiveUrl: string;
  note: string;
  tags: string[];
}

export type DillonBookStashTheme =
  | 'thelema_law'
  | 'thoth_tarot'
  | 'qabalah_777'
  | 'ceremonial_magick'
  | 'yoga_concentration'
  | 'enochian_aethyrs'
  | 'alchemy_paradox'
  | 'true_will_ethics'
  | 'astral_science'
  | 'autobiography_craft';

export interface DillonBookStashQuotation {
  id: string;
  quote: string;
  workTitle: string;
  citation: string;
  archiveId: CrowleyPrimaryArchiveId;
  bookTheme: DillonBookStashTheme;
  footnote: string;
  dillonMarginNote: string;
  relatedCards: string[];
}

export const CROWLEY_PRIMARY_ARCHIVES: CrowleyPrimaryArchive[] = [
  {
    id: 'hermetic_library',
    name: 'Hermetic Library',
    shortName: 'Hermetic Library',
    url: 'https://hermetic.com/crowley/',
    scope: 'Full HTML transcriptions of major Thelemic works, numbered A.A. libri, and essays.',
    keyHoldings: [
      'Liber AL vel Legis (with Cairo MS notes)',
      'Liber 777 and Sepher Sephiroth (Liber D)',
      'Magick in Theory and Practice (Liber ABA Part III)',
      'Magick Without Tears (complete 80 chapters)',
      'Numbered A.A. Class A to E libri'
    ],
    citationGuidance: 'Use for searchable full-text checks of Liber ABA, Magick Without Tears, and numbered libri.'
  },
  {
    id: 'oto_usgl',
    name: 'O.T.O. U.S. Grand Lodge Library',
    shortName: 'O.T.O. USGL Library',
    url: 'https://lib.oto-usa.org/digital/index.html',
    scope: 'Official digital editions of the Class A holy books, A.A. instructions, and O.T.O. documents.',
    keyHoldings: [
      'Official Liber AL vel Legis text',
      'Liber XV (The Gnostic Mass)',
      'Liber II (The Message of the Master Therion)',
      'Liber OZ (sub figura LXXVII)',
      'Liber B vel Magi (sub figura I) and Liber Librae (sub figura XXX)'
    ],
    citationGuidance: 'Use as the baseline authority for canonical punctuation and verse numbering in official O.T.O. releases.'
  },
  {
    id: 'keep_silence',
    name: 'Keep Silence Digital Scans',
    shortName: 'Keep Silence',
    url: 'https://keepsilence.org/the-equinox/',
    scope: 'High-resolution page scans of first editions of The Equinox, Liber 777, Konx Om Pax, and rare monographs.',
    keyHoldings: [
      'The Equinox Vol. I Nos. 1 to 10 (1909 to 1913) first-edition scans',
      'The Equinox Vol. III No. 1 (The Blue Equinox, 1919)',
      'Liber 777 (1909 first edition) and Konx Om Pax (1907)',
      'The Book of Lies (1913 first edition) and Liber VII scans',
      'Liber 418 (The Vision and the Voice) Equinox I:5 supplement scan'
    ],
    citationGuidance: 'Use to settle printing disputes, original typography, errata slips, and first-edition pagination.'
  },
  {
    id: 'hundredth_monkey',
    name: '100th Monkey Press',
    shortName: '100th Monkey Press',
    url: 'https://www.100thmonkeypress.com/',
    scope: 'Analytical bibliography of Crowley, Victor Neuburg, and Frater Achad, paired with clean text downloads.',
    keyHoldings: [
      'Physical collations and print-run records of Crowley first editions',
      'Little Essays Toward Truth (1938) text and bibliographical notes',
      'The Book of Lies (1913) edition variants and commentaries',
      'Rare pamphlets, broadsides, and periodical appearances',
      'Cross-indexed Crowley and Neuburg publication histories'
    ],
    citationGuidance: 'Use for exact publication dates, printer imprints, issue states, and bibliographic collations.'
  },
  {
    id: 'crowley_timeline',
    name: 'Aleister Crowley Timeline',
    shortName: 'Crowley Timeline',
    url: 'https://aleistercrowleytimeline.com/',
    scope: 'Chronological record of Crowley travels, magical diaries, transcribed correspondence, and edition histories.',
    keyHoldings: [
      'Dated letters to Lady Frieda Harris, Karl Germer, and Jane Wolfe',
      'Cairo March and April 1904 diary and Stele of Revealing chronology',
      'Biskra and Bou-Saada 1909 Algerian Aethyr working timeline',
      'Per-edition release dates from 1898 through 1947',
      'Biographical cross-checks on Boleskine, Cefalu, and Hastings'
    ],
    citationGuidance: 'Use to verify historical dates, locations, and primary letter extracts across Crowley periods.'
  },
  {
    id: 'bill_heidrick',
    name: 'Bill Heidrick Cross References',
    shortName: 'Bill Heidrick Archive',
    url: 'https://billheidrick.com/',
    scope: 'Scholarly index of Crowley periodicals, Thelema Lodge Calendars, Qabalistic tables, and rare magazine articles.',
    keyHoldings: [
      'Index of Crowley texts reprinted in Thelema Lodge Calendars (1978 to 2000s)',
      'Crowley articles from The Fatherland and The International (1914 to 1918)',
      'Extended Hebrew and Greek gematria dictionaries (777 and Sepher Sephiroth)',
      'Historical essays on O.T.O. succession and early American lodges',
      'Annotated cross-references for Liber 777 and Enochian tables'
    ],
    citationGuidance: 'Use when tracking obscure American-period journalism, lodge calendar reprints, and gematria expansions.'
  },
  {
    id: 'sacred_texts_oto',
    name: 'Internet Sacred Text Archive (Thelema Section)',
    shortName: 'Sacred Texts O.T.O.',
    url: 'https://sacred-texts.com/oto/index.htm',
    scope: 'Ninety-two public-domain Thelemic texts divided into official libri and supplemental Crowley writings.',
    keyHoldings: [
      'Complete Class A holy books (Liber AL, Liber VII, Liber LXV, Liber Trigrammaton)',
      'Liber 418 (The Vision and the Voice) full text with footnotes',
      'Liber E vel Exercitiorum and Liber O vel Manus et Sagittae',
      'Liber 333 (The Book of Lies) with Crowley commentaries',
      'The Book of the Goetia (1904) and Equinox excerpts'
    ],
    citationGuidance: 'Use for stable public-domain plain-text verification of the ninety-two indexed Thelemic books.'
  },
  {
    id: 'invisible_house',
    name: 'Invisible House Library',
    shortName: 'Invisible House',
    url: 'https://www.invisiblehouse.org/',
    scope: 'Re-typeset PDF editions of The Equinox, individual A.A. libri, and early Crowley literary works.',
    keyHoldings: [
      'Cleanly re-typeset PDFs of The Equinox Vol. I issues',
      'Individual A.A. Class A through E instruction booklets',
      'Early Crowley verse and drama (Aceldama, Ambergris, Tannhauser)',
      'Structured A.A. Student and Probationer reading lists',
      'Proofread transcriptions of Liber E, Liber O, and Liber Resh'
    ],
    citationGuidance: 'Use for readable modern PDF layouts of Equinox texts and A.A. curriculum papers.'
  },
  {
    id: 'thelemagick_library',
    name: 'Thelemagick Library',
    shortName: 'Thelemagick Library',
    url: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    scope: 'Curriculum-oriented digital library arranged around the A.A. and O.T.O. grades and Thoth Tarot exegesis.',
    keyHoldings: [
      'Card-by-card Book of Thoth analytical tables and decan matrices',
      'Liber 777 column comparisons across the Four Worlds',
      'A.A. grade curricula from Student through Ipsissimus',
      'O.T.O. degree outlines and ritual study guides',
      'Comparative Hermetic, Taoist, and Tantric cross-indices'
    ],
    citationGuidance: 'Use for structural overviews of A.A. and O.T.O. systems and detailed Thoth card comparisons.'
  }
];

export const CROWLEY_SCHOLARLY_FOOTNOTES: CrowleyScholarlyFootnote[] = [
  {
    id: 'fn_01',
    category: 'liber_al',
    title: 'Cairo Dictation Dates and Manuscript Provenance',
    primarySource: 'Liber AL vel Legis (sub figura CCXX), April 8 to 10, 1904',
    archiveId: 'crowley_timeline',
    archiveUrl: 'https://aleistercrowleytimeline.com/',
    note: 'Crowley recorded the three chapters in Cairo between noon and 1:00 p.m. on April 8, 9, and 10, 1904, following Rose Kelly identifying the wooden funerary Stele of Ankh-af-na-khonsu in the Boulaq Museum, already catalogued as Exhibit 666.',
    tags: ['liber_al', 'stele_of_revealing', 'major_20', 'cairo_1904']
  },
  {
    id: 'fn_02',
    category: 'liber_al',
    title: 'Liber AL I:57 and the Tzaddi-Heh Tarot Exchange',
    primarySource: 'Liber AL vel Legis I:57; The Book of Thoth, Part I',
    archiveId: 'oto_usgl',
    archiveUrl: 'https://lib.oto-usa.org/digital/index.html',
    note: 'The verse states "All these old letters of my Book are aright; but Tzaddi is not the Star." Crowley resolved this puzzle by swapping Tzaddi (90) onto Atu IV The Emperor (Aries, Path 15) and Heh (5) onto Atu XVII The Star (Aquarius, Path 28), forming a figure-eight loop across the Zodiac.',
    tags: ['major_4', 'major_17', 'tzaddi_swap', 'liber_al']
  },
  {
    id: 'fn_03',
    category: 'liber_al',
    title: 'Stele of Revealing Paraphrase Spanning III:37 and III:38',
    primarySource: 'Liber AL vel Legis III:37-38',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'In April 1904 Crowley paraphrased III:37-38 from the preliminary French translation obtained via Cairo Museum curator Emile Brugsch\'s staff from the Stele of Ankh-af-na-khonsu; Egyptologists Alan Gardiner and Battiscombe Gunn prepared the canonical English translation published in The Equinox Vol. I No. 7 (1912). "Unity uttermost showed!" opens III:37, while "Appear on the throne of Ra!" begins III:38.',
    tags: ['major_19', 'stele_of_revealing', 'liber_al']
  },
  {
    id: 'fn_04',
    category: 'liber_al',
    title: 'The Cosmological Equation 0 = 2 in I:27 to I:30',
    primarySource: 'Liber AL vel Legis I:27-30',
    archiveId: 'oto_usgl',
    archiveUrl: 'https://lib.oto-usa.org/digital/index.html',
    note: 'Nuit declares "None, breathed the light, faint & faery, of the stars, and two" (I:28), followed by "For I am divided for love\'s sake, for the chance of union" (I:29) and "the pain of division is as nothing, and the joy of dissolution all" (I:30). Crowley formalized this sequence as 0 = 2.',
    tags: ['major_0', 'major_6', 'zero_equals_two', 'liber_al']
  },
  {
    id: 'fn_05',
    category: 'liber_al',
    title: 'First Printing of Liber AL in ΘΕΛΗΜΑ (Thelema) and The Equinox',
    primarySource: 'ΘΕΛΗΜΑ (1909); The Equinox Vol. I No. 7 (1912)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'The first published text appeared in the three-volume Class A collection ΘΕΛΗΜΑ (Thelema, 1909) after Crowley rediscovered the Cairo manuscript in Boleskine House attic. A facsimile of the original holograph accompanied the text in The Equinox Vol. I No. 7 (March 1912).',
    tags: ['liber_al', 'equinox', 'bibliography']
  },
  {
    id: 'fn_06',
    category: 'liber_al',
    title: 'The Tunis Comment and Class A Policy',
    primarySource: 'The Comment (Tunis, 1925), appended to Liber AL vel Legis',
    archiveId: 'oto_usgl',
    archiveUrl: 'https://lib.oto-usa.org/digital/index.html',
    note: 'Written in Tunis and signed Ankh-f-n-khonsu, the short Comment forbids studying or disputing the contents of Liber AL as institutional dogma and directs that all questions of the Law are to be decided by appeal to Crowley\'s writings, each for himself.',
    tags: ['liber_al', 'aa_oto', 'class_a']
  },
  {
    id: 'fn_07',
    category: 'liber_al',
    title: 'Cipher Grid of II:76 and AL = 31',
    primarySource: 'Liber AL vel Legis II:76; III:47',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Verse II:76 presents the alphanumeric sequence "4 6 3 8 A B K 2 4 A L G M O R 3 Y X 24 89 R P S T O V A L." In 1918 Frater Achad proposed the key AL (Aleph-Lamed = 31) matching LA (Not = 31), which Crowley adopted in The Commentaries of AL.',
    tags: ['liber_al', 'gematria', 'key_31']
  },
  {
    id: 'fn_08',
    category: 'liber_al',
    title: 'ABRAHADABRA and the Eleven-Letter Word of the Aeon',
    primarySource: 'Liber AL vel Legis III:1, III:75',
    archiveId: 'sacred_texts_oto',
    archiveUrl: 'https://sacred-texts.com/oto/index.htm',
    note: 'Liber AL Chapter III opens with "Abrahadabra! the reward of Ra Hoor Khut" (III:1) and closes with "The ending of the words is the Word Abrahadabra" (III:75). Spelled in Hebrew as Aleph-Beth-Resh-Aleph-Heh-Aleph-Daleth-Aleph-Beth-Resh-Aleph, its eleven letters total 418.',
    tags: ['liber_al', 'major_7', 'gematria_418']
  },
  {
    id: 'fn_09',
    category: 'liber_al',
    title: 'Pure Will Delivered from the Lust of Result',
    primarySource: 'Liber AL vel Legis I:44',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'Verse I:44 states "For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect." Crowley linked this principle directly to karma yoga (nishkama karma) in the Bhagavad Gita and to Atu XIV Art.',
    tags: ['liber_al', 'major_14', 'true_will']
  },

  {
    id: 'fn_10',
    category: 'thoth_tarot',
    title: 'Publication of The Book of Thoth as Equinox Vol. III No. 5',
    primarySource: 'The Book of Thoth (The Equinox Vol. III No. 5, O.T.O., 1944)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'First issued in 1944 in a signed limited edition of 200 copies by O.T.O. London, The Book of Thoth documents five years of collaboration (1938 to 1943) between Crowley and painter Lady Frieda Harris, who rendered all 78 cards using synthetic projective geometry.',
    tags: ['thoth_tarot', 'frieda_harris', 'equinox']
  },
  {
    id: 'fn_11',
    category: 'thoth_tarot',
    title: 'Why Crowley Renamed Six Major Trumps',
    primarySource: 'The Book of Thoth, Part II (The Atu of Tahuti)',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Crowley replaced medieval titles with Aeon-of-Horus terms: VIII Justice became Adjustment (Ma\'at equilibrium), XI Strength became Lust (Babalon riding the Beast), XIV Temperance became Art (alchemical synthesis), XX Judgement became The Aeon, XXI The World became The Universe, and II High Priestess became The Priestess.',
    tags: ['major_2', 'major_8', 'major_11', 'major_14', 'major_20', 'major_21']
  },
  {
    id: 'fn_12',
    category: 'thoth_tarot',
    title: 'Eight-Eleven Swap and Its Zodiacal Symmetry',
    primarySource: 'The Book of Thoth, Part II, Atu VIII and Atu XI',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Whereas the Hermetic Order of the Golden Dawn (and A. E. Waite) swapped VIII to Strength (Leo, Teth) and XI to Justice (Libra, Lamed), Crowley departed from the Golden Dawn and restored the traditional Tarot de Marseille numbering of VIII Adjustment (Libra, Lamed) and XI Lust (Leo, Teth), forming a symmetrical Double Loop in the Zodiac alongside the IV/XVII Tzaddi-Heh exchange.',
    tags: ['major_8', 'major_11', 'thoth_tarot']
  },
  {
    id: 'fn_13',
    category: 'thoth_tarot',
    title: 'Alchemical Triad of The Magus, The Empress, and The Emperor',
    primarySource: 'The Book of Thoth, Part II, Atu I, III, and IV',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Crowley maps the three alchemical principles across the upper trumps: Atu I The Magus is Mercury, Atu III The Empress is Salt (bearing the White Two-Headed Eagle on her shield and the Pelican at her feet), and Atu IV The Emperor is Sulfur (bearing the crimson-crowned Two-Headed Eagle and the Lamb and Flag).',
    tags: ['major_1', 'major_3', 'major_4', 'alchemy']
  },
  {
    id: 'fn_14',
    category: 'thoth_tarot',
    title: 'The Three Versions of Atu I The Magus Painted by Frieda Harris',
    primarySource: 'Crowley to Lady Frieda Harris letters (1940 to 1943); The Book of Thoth',
    archiveId: 'crowley_timeline',
    archiveUrl: 'https://aleistercrowleytimeline.com/',
    note: 'Lady Frieda Harris painted three distinct versions of Atu I The Magus. Crowley selected the golden, acrobatic Tahuti in the caduceus for the standard deck, while modern collector editions occasionally include all three variants as archival plates.',
    tags: ['major_1', 'frieda_harris', 'thoth_tarot']
  },
  {
    id: 'fn_15',
    category: 'thoth_tarot',
    title: 'Knight, Queen, Prince, Princess: Restoring Tetragrammaton to the Courts',
    primarySource: 'The Book of Thoth, Part III (The Court Cards)',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Crowley abolished "King" and "Page" in favor of Knight (Yod, Fire, mounted, Chokmah, Atziluth), Queen (Heh, Water, enthroned, Binah, Briah), Prince (Vau, Air, charioteer, Tiphareth, Yetzirah), and Princess (Heh final, Earth, standing, Malkuth, Assiah).',
    tags: ['wands_knight', 'cups_queen', 'swords_prince', 'disks_princess', 'tetragrammaton']
  },
  {
    id: 'fn_16',
    category: 'thoth_tarot',
    title: 'The Four Celestial Quadrants of the Princesses Around the North Pole',
    primarySource: 'The Book of Thoth, Part III, Princesses',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Unlike Knights, Queens, and Princes who rule 30-degree zodiacal arcs from 21 degrees of one sign to 20 degrees of the next, each Princess is the Throne of her Ace and rules one quadrant of the heavens around the North Pole: Wands (Asia), Cups (Pacific), Swords (Americas), and Disks (Europe and Africa).',
    tags: ['wands_princess', 'cups_princess', 'swords_princess', 'disks_princess']
  },
  {
    id: 'fn_17',
    category: 'thoth_tarot',
    title: 'Text-Versus-Artwork Discrepancies in The Book of Thoth',
    primarySource: 'The Book of Thoth, Part III (Knight of Cups, Queen of Disks)',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Crowley wrote parts of his card descriptions before Frieda Harris completed final washes. His text clothes the Knight of Cups in "black armour furnished with bright wings," whereas Harris painted luminous metallic greens and blues. On the Queen of Disks, Crowley specifically names "the great spiral horns of the markhor" wild goat.',
    tags: ['cups_knight', 'disks_queen', 'frieda_harris']
  },
  {
    id: 'fn_18',
    category: 'thoth_tarot',
    title: 'Geomantic Figures and the Forty-Nine-Petal Rose Cross on Disks and Swords',
    primarySource: 'The Book of Thoth, Part IV (Four of Swords, Six, Seven, and Eight of Disks)',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Crowley embeds geomancy and Rosicrucian geometry inside the small cards: the Seven of Disks arranges seven leaden coins as Rubeus (2-1-2-2), the Eight of Disks forms Populus (2-2-2-2), and both the Four of Swords and Six of Disks feature a forty-nine-petal Rose Cross (7 x 7).',
    tags: ['swords_4', 'disks_6', 'disks_7', 'disks_8', 'geomancy']
  },

  {
    id: 'fn_19',
    category: 'liber_777',
    title: 'First Printing and Revised Compilation of Liber 777',
    primarySource: '777 vel Prolegomena Symbolica ad Systemam Sceptico-Mysticae Viae Explicandae (1909; Revised 1955)',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Originally published privately by Walter Scott Publishing Co. in 1909 in an edition of 500 copies, Liber 777 systematized Golden Dawn correspondence tables into 32 rows (Paths 1 to 32 plus 0 and 31-bis/32-bis) across nearly 200 columns. The 1955 Neptune Press edition (777 Revised) expanded 777 from Crowley\'s annotations, and the 1973 Samuel Weiser compilation (ed. Israel Regardie) merged 777 Revised with Sepher Sephiroth and Gematria.',
    tags: ['liber_777', 'qabalah', 'bibliography']
  },
  {
    id: 'fn_20',
    category: 'liber_777',
    title: 'The Four Colour Scales in Liber 777 Columns XV to XVIII',
    primarySource: 'Liber 777, Columns XV, XVI, XVII, and XVIII',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'The Four Worlds correspond strictly to four colour scales: Col. XV King Scale (Atziluth, Fire/Wands), Col. XVI Queen Scale (Briah, Water/Cups), Col. XVII Emperor Scale (Yetzirah, Air/Swords), and Col. XVIII Empress Scale (Assiah, Earth/Disks). For Hod (Sephirah 8), Queen Scale (Briah) is Orange while King Scale (Atziluth) is Violet Purple.',
    tags: ['liber_777', 'color_scales', 'sephiroth']
  },
  {
    id: 'fn_21',
    category: 'liber_777',
    title: 'Column XIX: Egyptian Gods Mapped to the Thirty-Two Paths',
    primarySource: 'Liber 777, Column XIX (Selection of Egyptian Gods)',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'Column XIX supplies the Egyptian pantheon underlying Crowley\'s god-form assumptions and Thoth Tarot: Kether (Ptah, Asar-un-Nefer, Hadith), Chokmah (Amoun, Thoth, Nuith), Binah (Maut, Isis, Nephthys), Tiphareth (Asar, Ra, On, Hrumachis), Hod (Anubis), Yesod (Shu), and Malkuth (Seb, Lower Isis and Nephthys, Sphinx).',
    tags: ['liber_777', 'egyptian_gods', 'sephiroth']
  },
  {
    id: 'fn_22',
    category: 'liber_777',
    title: 'Outer Planets (Uranus, Neptune, Pluto) in Late Crowley Tables',
    primarySource: 'Liber 777 Revised (1955); The Book of Thoth, Appendix',
    archiveId: 'bill_heidrick',
    archiveUrl: 'https://billheidrick.com/',
    note: 'The 1909 first edition of 777 followed classical seven-planet astrology. In later annotations and The Book of Thoth, Crowley provisionally assigned Neptune and Uranus to Chokmah (and Uranus to Da\'ath or Aleph) and Pluto to Kether and Path 31 (Shin, Fire/Spirit).',
    tags: ['liber_777', 'sephiroth', 'major_20']
  },
  {
    id: 'fn_23',
    category: 'liber_777',
    title: 'Path 31-bis and Path 32-bis for Pure Spirit and Pure Earth',
    primarySource: 'Liber 777, Rows 31-bis and 32-bis',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'Because Hebrew has 22 letters for 3 Mother Elements, 7 Planets, and 12 Zodiac signs, Earth and Spirit share paths with Saturn (Tau, Path 32) and Fire (Shin, Path 31). Liber 777 adds supplemental rows 31-bis (Spirit) and 32-bis (Earth) so elemental operations remain unambiguous.',
    tags: ['liber_777', 'major_20', 'major_21']
  },
  {
    id: 'fn_24',
    category: 'liber_777',
    title: 'Chaldean Decan Sequence Governing All Thirty-Six Pip Cards',
    primarySource: 'Liber 777, Columns CXLIX to CLII; The Book of Thoth, Part IV',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Starting with Mars in the first decan of Aries (Two of Wands), the seven classical planets cycle in Chaldean order (Mars, Sun, Venus, Mercury, Moon, Saturn, Jupiter) through all 36 decans of the Zodiac, skipping one step at the end of Pisces (Mars in Pisces, Ten of Cups) so Mars begins Aries anew.',
    tags: ['wands_2', 'cups_10', 'swords_6', 'disks_10', 'liber_777']
  },
  {
    id: 'fn_25',
    category: 'liber_777',
    title: 'Planetary Dignities and Exaltations in the Thoth Small Cards',
    primarySource: 'The Book of Thoth, Part IV (Small Cards)',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'Classical planetary exaltations shape Crowley\'s pip titles: Sun exalted in Aries (Three of Wands: Virtue), Saturn exalted in Libra (Three of Swords: Sorrow), Mars exalted in Capricorn (Three of Disks: Works), and Moon exalted in Taurus (Six of Disks: Success). Mercury is NOT exalted in Aquarius (its exaltation is Virgo), though it is strongly dignified in Fixed Air (Six of Swords: Science).',
    tags: ['wands_3', 'swords_3', 'swords_6', 'disks_3', 'disks_6']
  },
  {
    id: 'fn_26',
    category: 'liber_777',
    title: 'Sepher Sephiroth (Liber D) as the Numeric Companion to 777',
    primarySource: 'Sepher Sephiroth (Liber D), The Equinox Vol. I No. 8 Supplement (1912)',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Compiled largely by Allan Bennett and expanded by Crowley, Sepher Sephiroth indexes Hebrew words strictly by their numerical gematria values from 1 to 1000 and beyond. Bill Heidrick later compiled an expanded digital concordance building directly on Liber D.',
    tags: ['gematria', 'liber_777', 'equinox']
  },
  {
    id: 'fn_27',
    category: 'liber_777',
    title: 'Geomantic Attributions in Liber XCVI and Liber 777',
    primarySource: 'A Handbook of Geomancy (Liber Gaias sub figura XCVI), The Equinox Vol. I No. 2 (1909)',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Each of the sixteen geomantic figures combines four elemental rows (Fire, Air, Water, Earth from top to bottom) of one or two points. Crowley\'s Equinox I:2 handbook maps each figure to its Golden Dawn inner element, ruling planet, zodiac sign, and governing angelic genius.',
    tags: ['geomancy', 'liber_777', 'equinox', 'disks_7', 'disks_8']
  },

  {
    id: 'fn_28',
    category: 'equinox',
    title: 'The Equinox Vol. I (1909 to 1913) Ten-Volume Cycle',
    primarySource: 'The Equinox: The Review of Scientific Illuminism, Vol. I Nos. 1 to 10',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Published biannually at the vernal and autumnal equinoxes from March 1909 to September 1913 under the motto "The Method of Science, the Aim of Religion," Volume I was the official organ of the A.A. and remains the primary textual source for most early Class A to E libri.',
    tags: ['equinox', 'aa_oto', 'scientific_illuminism']
  },
  {
    id: 'fn_29',
    category: 'equinox',
    title: 'The Equinox Vol. I No. 1: Liber E, Liber Librae, and The Soldier and the Hunchback',
    primarySource: 'The Equinox Vol. I No. 1 (March 1909)',
    archiveId: 'invisible_house',
    archiveUrl: 'https://www.invisiblehouse.org/',
    note: 'The inaugural issue introduced the A.A. structure via "An Account of A.A.," printed Liber E vel Exercitiorum (sub figura IX) on empirical magical record-keeping, published Liber Librae (sub figura XXX) on equilibrium, and included Crowley\'s essay "The Soldier and the Hunchback: ! and ?".',
    tags: ['equinox', 'major_8', 'liber_e', 'liber_librae']
  },
  {
    id: 'fn_30',
    category: 'equinox',
    title: 'The Equinox Vol. I No. 2: Liber O and A Handbook of Geomancy',
    primarySource: 'The Equinox Vol. I No. 2 (September 1909)',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Volume I Number 2 printed Liber O vel Manus et Sagittae (sub figura VI) with its famous pragmatic disclaimer against attributing objective reality to astral visions, alongside A Handbook of Geomancy (Liber XCVI) and the first instalment of "The Temple of Solomon the King."',
    tags: ['equinox', 'liber_o', 'geomancy']
  },
  {
    id: 'fn_31',
    category: 'equinox',
    title: 'The Equinox Vol. I No. 5: Liber 418 Supplement (The Vision and the Voice)',
    primarySource: 'The Equinox Vol. I No. 5 (March 1911), Special Supplement',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Issue 5 bound Liber CCCCXVIII (The Vision and the Voice) as a continuous supplement recording Crowley\'s scrying of the 30 Enochian Aethyrs in Mexico (1900, Aethyrs 30 and 29) and Algeria with Victor Neuburg (November to December 1909, Aethyrs 28 down to 1 LIL at Biskra).',
    tags: ['equinox', 'liber_418', 'aethyrs', 'biskra']
  },
  {
    id: 'fn_32',
    category: 'equinox',
    title: 'The Equinox Vol. I No. 7: Liber B vel Magi and Verse Numbering Variants',
    primarySource: 'The Equinox Vol. I No. 7 (March 1912), Liber B vel Magi sub figura I',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Liber B vel Magi sub figura I describes the Grade of Magus (9°=2□). Its canonical opening verses run 00 ("One is the Magus; twain His forces; four His weapons..."), 0 ("Yet the Magus hath power upon the Mother both directly and through Love..."), and 1 ("In the beginning doth the Magus speak Truth, and send forth Illusion and Falsehood to enslave the soul. Yet therein is the Mystery of Redemption.").',
    tags: ['major_1', 'equinox', 'liber_b', 'bibliography']
  },
  {
    id: 'fn_33',
    category: 'equinox',
    title: 'The Equinox Vol. I No. 8: Sepher Sephiroth and A Description of the Cards of the Tarot',
    primarySource: 'The Equinox Vol. I No. 8 (September 1912)',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Published alongside the Sepher Sephiroth supplement, Equinox I:8 printed Liber LXXVIII ("A Description of the Cards of the Tarot"), which transmitted Golden Dawn Book T decan attributions and formed Crowley\'s working baseline thirty years before The Book of Thoth.',
    tags: ['equinox', 'thoth_tarot', 'gematria']
  },
  {
    id: 'fn_34',
    category: 'equinox',
    title: 'The Blue Equinox (Vol. III No. 1, Detroit 1919)',
    primarySource: 'The Equinox Vol. III No. 1 (Universal Publishing Co., Detroit, March 1919)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'Volume II of The Equinox was declared a five-year "Volume of Silence" (1914 to 1918). Volume III opened in Detroit with the blue-bound "Blue Equinox," publishing Liber II (The Message of the Master Therion), Liber XV (The Gnostic Mass), and Liber LII (Manifesto of the O.T.O.).',
    tags: ['equinox', 'aa_oto', 'liber_ii']
  },
  {
    id: 'fn_35',
    category: 'equinox',
    title: 'Equinox Vol. III No. 4: Eight Lectures on Yoga (1939)',
    primarySource: 'Eight Lectures on Yoga (The Equinox Vol. III No. 4, O.T.O., 1939)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'Published under the ironic pseudonym Mahatma Guru Sri Paramahansa Shivaji, Eight Lectures on Yoga consists of four elementary talks ("Yoga for Yahoos") and four advanced talks ("Yoga for Yellowbellies"), demystifying Yama, Niyama, Asana, and Pranayama as empirical mental discipline.',
    tags: ['equinox', 'yoga', 'bibliography']
  },
  {
    id: 'fn_36',
    category: 'equinox',
    title: 'American Periodicals Indexed by Bill Heidrick (1914 to 1918)',
    primarySource: 'The Fatherland; The International; Vanity Fair; Thelema Lodge Calendar index',
    archiveId: 'bill_heidrick',
    archiveUrl: 'https://billheidrick.com/',
    note: 'During World War I in New York, Crowley wrote scores of articles, essays, and satires for The International and The Fatherland (including essays later revised for Magick and Moonchild). Bill Heidrick\'s Cross References indexes these periodical pieces and their reprints in the Thelema Lodge Calendar.',
    tags: ['equinox', 'bill_heidrick', 'bibliography']
  },

  {
    id: 'fn_37',
    category: 'correspondence',
    title: 'Magick Without Tears: Epistolary Structure and Chapter Count',
    primarySource: 'Magick Without Tears (written 1943 to 1945; first published 1954)',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'Composed as eighty letters addressed to "Cara Soror" (primarily Patricia MacAlpine and Anne Lea Fisher) during Crowley\'s final years, Magick Without Tears covers Qabalah, astrology, the Holy Guardian Angel, and Thelemic ethics in conversational prose.',
    tags: ['correspondence', 'magick_without_tears', 'true_will']
  },
  {
    id: 'fn_38',
    category: 'correspondence',
    title: 'Magick Without Tears Ch. XLIII: The Holy Guardian Angel Is Objective',
    primarySource: 'Magick Without Tears, Ch. XLIII (1943 to 1945)',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'In Chapter XLIII, Crowley repudiates psychological reductionism, insisting that the Holy Guardian Angel is an objective individual intelligence rather than a mere abstraction labeled the "Higher Self," which he calls a dangerous delusion.',
    tags: ['correspondence', 'hga', 'major_6', 'sephiroth']
  },
  {
    id: 'fn_39',
    category: 'correspondence',
    title: 'Magick Without Tears Ch. XLVIII: Confronting the Hard Morals of Liber AL',
    primarySource: 'Magick Without Tears, Ch. XLVIII ("Morals of AL")',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'In Chapter XLVIII, Crowley addresses why the blunt tone of Liber AL shocks conventional readers, arguing that the Aeon of Horus replaces herd dependency with individual sovereignty ("the individual is the Autarch") and hides Qabalistic keys beneath stark surface wording.',
    tags: ['correspondence', 'liber_al', 'true_will']
  },
  {
    id: 'fn_40',
    category: 'correspondence',
    title: 'Crowley-Harris Thoth Tarot Correspondence (1938 to 1946)',
    primarySource: 'Aleister Crowley letters to Lady Frieda Harris (Warburg Institute and O.T.O. archives)',
    archiveId: 'crowley_timeline',
    archiveUrl: 'https://aleistercrowleytimeline.com/',
    note: 'Hundreds of letters exchanged between Crowley and Lady Frieda Harris document every revision of the Thoth paintings, including Harris\'s eight drafts of Atu XIV Art, Crowley\'s corrections on Atu IV The Emperor, and wartime exhibitions of the canvases in London.',
    tags: ['correspondence', 'frieda_harris', 'thoth_tarot', 'major_14']
  },
  {
    id: 'fn_41',
    category: 'correspondence',
    title: 'Konx Om Pax (1907): Four Essays in Light',
    primarySource: 'Konx Om Pax: Essays in Light (Walter Scott Publishing Co., 1907)',
    archiveId: 'keep_silence',
    archiveUrl: 'https://keepsilence.org/the-equinox/',
    note: 'Printed in 500 copies with an Egyptianized title derived from "Khabs am Pekht" ("Light in Extension"), Konx Om Pax contains four works: The Wake World (an allegory of the Tree of Life), Ali Sloper, Thien Tao (on remedying mental imbalance by its opposite), and The Stone of the Philosophers.',
    tags: ['correspondence', 'konx_om_pax', 'alchemy']
  },
  {
    id: 'fn_42',
    category: 'correspondence',
    title: 'The Book of Lies (Liber 333): Ninety-One Chapters Plus Chapter 0',
    primarySource: 'The Book of Lies, Which is Also Falsely Called Breaks (Wieland & Co., 1913)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'Subtitled "The Wanderings or Falsifications of the One Thought of Frater Perdurabo," Liber 333 contains 91 numbered chapters (1 to 91) plus Chapter 0 (92 total chapters), including The Star Ruby (Ch. 25), The Star Sapphire (Ch. 36), The Mass of the Phoenix (Ch. 44), and Chinese Music (Ch. 45).',
    tags: ['correspondence', 'book_of_lies', 'liber_333']
  },
  {
    id: 'fn_43',
    category: 'correspondence',
    title: 'Little Essays Toward Truth (1938): Sixteen Philosophical Essays',
    primarySource: 'Little Essays Toward Truth (O.T.O., London, 1938)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'Published by the O.T.O. in 1938, Little Essays Toward Truth distills Crowley\'s mature metaphysics into sixteen concise chapters: Man, Memory, Sorrow, Wonder, Beatitude, Laughter, Indifference, Mastery, Trance, Energy, Knowledge, Understanding, Chastity, Silence, Love, and Truth.',
    tags: ['correspondence', 'little_essays', 'philosophy']
  },
  {
    id: 'fn_44',
    category: 'correspondence',
    title: 'Diary of a Drug Fiend (1922) and the Fictionalized Abbey of Thelema',
    primarySource: 'Diary of a Drug Fiend (W. Collins Sons & Co., London, 1922)',
    archiveId: 'crowley_timeline',
    archiveUrl: 'https://aleistercrowleytimeline.com/',
    note: 'Written rapidly in 1922 and framed by "Do what thou wilt shall be the whole of the Law" at the end of its Preface, the novel dramatizes addiction recovery through the discovery of True Will under Basil King Lamus at the Abbey of Telepylus (modeled on Cefalu).',
    tags: ['correspondence', 'diary_of_a_drug_fiend', 'true_will']
  },
  {
    id: 'fn_45',
    category: 'correspondence',
    title: 'The Confessions of Aleister Crowley: An Autohagiography',
    primarySource: 'The Spirit of Solitude, Vols. I and II (Mandrake Press, 1929); Complete 1-vol. edition (1969)',
    archiveId: 'hundredth_monkey',
    archiveUrl: 'https://www.100thmonkeypress.com/',
    note: 'Only Volumes I and II of Crowley\'s six-volume autobiography appeared during his lifetime under the title The Spirit of Solitude (1929). John Symonds and Kenneth Grant published the abridged single-volume Confessions in 1969.',
    tags: ['correspondence', 'confessions', 'bibliography']
  },

  {
    id: 'fn_46',
    category: 'aa_oto',
    title: 'The Five Publication Classes of the A.A.',
    primarySource: 'The Equinox Vol. I No. 1 (1909); Liber CCVII (A Syllabus of Official Instructions)',
    archiveId: 'oto_usgl',
    archiveUrl: 'https://lib.oto-usa.org/digital/index.html',
    note: 'A.A. publications are graded into five classes: Class A (unchangeable holy books), Class B (ordinary scholarship), Class C (suggestive matter), Class D (official rituals and instructions), and Class E (public announcements and broadsides).',
    tags: ['aa_oto', 'class_a', 'equinox']
  },
  {
    id: 'fn_47',
    category: 'aa_oto',
    title: 'The Three Orders and Ten Grades of the A.A. on the Tree of Life',
    primarySource: 'One Star in Sight (Liber 489, Appendix II to Magick in Theory and Practice)',
    archiveId: 'thelemagick_library',
    archiveUrl: 'https://tarrdanielcom.ipage.com/documents/Thelemagick/thelemagick_table_of_contents.html',
    note: 'The A.A. maps ten grades onto the ten Sephiroth in three orders: Order of the G.D. (Neophyte 1=10 through Philosophus 4=7), Order of the R.C. (Adeptus Minor 5=6 through Adeptus Exemptus 7=4), and Order of the S.S. across the Abyss (Magister Templi 8=3, Magus 9=2, Ipsissimus 10=1).',
    tags: ['aa_oto', 'sephiroth', 'major_1', 'major_2']
  },
  {
    id: 'fn_48',
    category: 'aa_oto',
    title: 'The Knowledge and Conversation of the Holy Guardian Angel (5=6)',
    primarySource: 'One Star in Sight; Liber Samekh (sub figura DCCC)',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'The central task of the Adeptus Minor (5=6, Tiphareth) is attaining the Knowledge and Conversation of the Holy Guardian Angel. Crowley adapted the Greco-Egyptian Bornless Ritual into Liber Samekh as a formal invocation for this operation.',
    tags: ['aa_oto', 'hga', 'sephiroth']
  },
  {
    id: 'fn_49',
    category: 'aa_oto',
    title: 'Crossing the Abyss and the Oath of the Magister Templi (8=3)',
    primarySource: 'The Vision and the Voice (Liber 418, 10th Aethyr ZAX); One Star in Sight',
    archiveId: 'sacred_texts_oto',
    archiveUrl: 'https://sacred-texts.com/oto/index.htm',
    note: 'Between Chesed (4) and Binah (3) lies the Abyss guarded by Choronzon (333). Crossing it demands pouring out every drop of individual attachment into the Cup of Babalon so the Babe of the Abyss is born in Binah as a Magister Templi (8=3).',
    tags: ['aa_oto', 'major_2', 'liber_418', 'abyss']
  },
  {
    id: 'fn_50',
    category: 'aa_oto',
    title: 'Liber ABA (Book Four): Four-Part Structure of Crowley\'s Magnum Opus',
    primarySource: 'Book Four Parts I and II (1911 to 1913); Part III Magick in Theory and Practice (1929); Part IV Equinox of the Gods (1936)',
    archiveId: 'hermetic_library',
    archiveUrl: 'https://hermetic.com/crowley/',
    note: 'Liber ABA unites four parts: Part I Mysticism (Yoga), Part II Magick (Elementary Theory of the Temple and Weapons), Part III Magick in Theory and Practice (the core treatise of 1929), and Part IV The Law (The Equinox of the Gods, 1936).',
    tags: ['aa_oto', 'magick_in_theory', 'yoga']
  },
  {
    id: 'fn_51',
    category: 'aa_oto',
    title: 'Liber OZ (sub figura LXXVII): The Thelemic Charter of Rights',
    primarySource: 'Liber OZ (sub figura LXXVII), 1941',
    archiveId: 'oto_usgl',
    archiveUrl: 'https://lib.oto-usa.org/digital/index.html',
    note: 'Composed in 1941 as a one-page O.T.O. manifesto (OZ = 77 in Hebrew, "Strength" or "Goat"), Liber LXXVII distills the social implications of Liber AL into five concise rights: to live, eat and move, think and create, love, and defend those rights.',
    tags: ['aa_oto', 'liber_oz', 'liber_al']
  },
  {
    id: 'fn_52',
    category: 'aa_oto',
    title: 'Liber Resh vel Helios (sub figura CC): Four Daily Solar Adorations',
    primarySource: 'Liber Resh vel Helios (sub figura CC), The Equinox Vol. I No. 6 (1911)',
    archiveId: 'invisible_house',
    archiveUrl: 'https://www.invisiblehouse.org/',
    note: 'Liber CC prescribes facing the Sun at dawn (Ra in the East), noon (Ahathoor in the South), sunset (Tum in the West), and midnight (Khephra in the North), using god-forms and the Stele of Revealing verses to anchor daily awareness to solar time.',
    tags: ['aa_oto', 'major_19', 'major_18', 'equinox']
  },
  {
    id: 'fn_53',
    category: 'aa_oto',
    title: 'Liber VII (Liber Liberi vel Lapidis Lazuli): Class A Book of the Adept',
    primarySource: 'Liber Liberi vel Lapidis Lazuli (sub figura VII), written 1907, published in ΘΕΛΗΜΑ (1909)',
    archiveId: 'sacred_texts_oto',
    archiveUrl: 'https://sacred-texts.com/oto/index.htm',
    note: 'Written in seven chapters corresponding to the seven planets and metals, Liber VII is a Class A holy book received by Crowley in autumn 1907 and dedicated to the voluntary birth of a Master of the Temple.',
    tags: ['aa_oto', 'liber_vii', 'class_a']
  },
  {
    id: 'fn_54',
    category: 'aa_oto',
    title: 'The Ninety-Two Books of the Sacred Texts O.T.O. Digital Canon',
    primarySource: 'Internet Sacred Text Archive: Thelema and O.T.O. Index',
    archiveId: 'sacred_texts_oto',
    archiveUrl: 'https://sacred-texts.com/oto/index.htm',
    note: 'The Sacred Texts Thelema mirror preserves ninety-two public-domain texts split into two sections: official A.A. and O.T.O. libri (including Liber AL, Liber 333, Liber 418, Liber E, and Liber O) and complementary historical treatises such as the Goetia.',
    tags: ['aa_oto', 'bibliography', 'sacred_texts']
  }
];

export const DILLON_BOOK_STASH_QUOTATIONS: DillonBookStashQuotation[] = [
  {
    id: 'dq_01',
    quote: 'Every man and every woman is a star.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 3 (Cairo, April 8, 1904)',
    archiveId: 'oto_usgl',
    bookTheme: 'thelema_law',
    footnote: 'Spoken by Nuit, establishing the sovereign cosmological status of each individual orbit.',
    dillonMarginNote: 'Even a soaked Spadina garment-stitcher counts as a star, provided he stops letting the foreman plot his orbit.',
    relatedCards: ['major_17', 'major_0']
  },
  {
    id: 'dq_02',
    quote: 'Every number is infinite; there is no difference.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 4',
    archiveId: 'oto_usgl',
    bookTheme: 'qabalah_777',
    footnote: 'Crowley cites this axiom in The Book of Thoth and Little Essays to argue that every individual point contains the infinite continuum.',
    dillonMarginNote: 'I copied this onto my rent ledger so my checking account balance would feel less insulting.',
    relatedCards: ['major_0', 'major_10']
  },
  {
    id: 'dq_03',
    quote: 'The Khabs is in the Khu, not the Khu in the Khabs.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 8',
    archiveId: 'hermetic_library',
    bookTheme: 'thelema_law',
    footnote: 'Khabs denotes the Star (secret light) and Khu denotes the magical garment or aura surrounding it.',
    dillonMarginNote: 'I spend twelve hours a day sewing wizard overgarments, so it helps to remember the star sits inside the coat, not the other way around.',
    relatedCards: ['major_17', 'major_19']
  },
  {
    id: 'dq_04',
    quote: 'I am Infinite Space, and the Infinite Stars thereof. Do ye also thus. Bind nothing! Let there be no difference made among you between any one thing & any other thing; for thereby there cometh hurt.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 22',
    archiveId: 'oto_usgl',
    bookTheme: 'thelema_law',
    footnote: 'Nuit defines her cosmic body and warns against rigid dualistic division before introducing the formula of love and union.',
    dillonMarginNote: 'Every time I divide Toronno into good streets and cursed streets, my boots still fill with the exact same crimson slush.',
    relatedCards: ['major_17', 'major_6']
  },
  {
    id: 'dq_05',
    quote: 'None, breathed the light, faint & faery, of the stars, and two.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 28',
    archiveId: 'oto_usgl',
    bookTheme: 'qabalah_777',
    footnote: 'Primary scriptural anchor for Crowley\'s cosmological equation 0 = 2 (None and Two).',
    dillonMarginNote: 'Zero splits into two without breaking a sweat, which is more than I can say for my sewing needles.',
    relatedCards: ['major_0']
  },
  {
    id: 'dq_06',
    quote: 'For I am divided for love\'s sake, for the chance of union.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 29',
    archiveId: 'oto_usgl',
    bookTheme: 'thelema_law',
    footnote: 'Explains why the undivided Zero manifests as Nuit and Hadit: polarity exists to make ecstatic reunion possible.',
    dillonMarginNote: 'Next time two guys outside a Dundas cafe argue about duality, I am handing them this line and walking away.',
    relatedCards: ['major_6', 'cups_2']
  },
  {
    id: 'dq_07',
    quote: 'This is the creation of the world, that the pain of division is as nothing, and the joy of dissolution all.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 30',
    archiveId: 'oto_usgl',
    bookTheme: 'thelema_law',
    footnote: 'Completes the I:28-30 triad on creation as the ecstatic interplay of division and dissolution.',
    dillonMarginNote: 'Read this after clocking out at midnight and the blisters on my thumbs almost seemed rhetorical.',
    relatedCards: ['major_6', 'major_14']
  },
  {
    id: 'dq_08',
    quote: 'Do what thou wilt shall be the whole of the Law.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 40',
    archiveId: 'oto_usgl',
    bookTheme: 'true_will_ethics',
    footnote: 'The central ethical axiom of Thelema, paired with I:57 ("Love is the law, love under will") and echoed in III:60.',
    dillonMarginNote: 'Half the city thinks this means skipping rent, while the other half never figures out what their own will even is.',
    relatedCards: ['swords_1', 'major_20']
  },
  {
    id: 'dq_09',
    quote: 'For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 44',
    archiveId: 'hermetic_library',
    bookTheme: 'true_will_ethics',
    footnote: 'Core Thelemic statement of non-attached action, widely cited in Liber II and Magick in Theory and Practice.',
    dillonMarginNote: 'Lust of result is why I keep checking whether the dawn is here yet instead of finishing the next path.',
    relatedCards: ['major_14', 'wands_1']
  },
  {
    id: 'dq_10',
    quote: 'All these old letters of my Book are aright; but Tzaddi is not the Star. This also is secret: my prophet shall reveal it to the wise.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 57',
    archiveId: 'oto_usgl',
    bookTheme: 'thoth_tarot',
    footnote: 'The verse that mandated the exchange of Tzaddi (Atu IV The Emperor) and Heh (Atu XVII The Star) in the Thoth Tarot.',
    dillonMarginNote: 'Underlined three times in red pencil so I never mix up Casa Loma and the St. Lawrence Star-Cistern again.',
    relatedCards: ['major_4', 'major_17']
  },
  {
    id: 'dq_11',
    quote: 'Love is the law, love under will.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter I, verse 57',
    archiveId: 'oto_usgl',
    bookTheme: 'true_will_ethics',
    footnote: 'In Greek isopsephy, Agape (Love) and Thelema (Will) both sum to 93, grounding the customary Thelemic greeting.',
    dillonMarginNote: 'Ninety-three equals ninety-three, which is still the cleanest piece of math in my entire satchel.',
    relatedCards: ['cups_2', 'major_11']
  },
  {
    id: 'dq_12',
    quote: 'Remember all ye that existence is pure joy; that all the sorrows are but as shadows; they pass & are done; but there is that which remains.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter II, verse 9',
    archiveId: 'hermetic_library',
    bookTheme: 'thelema_law',
    footnote: 'Spoken by Hadit in Chapter II, rejecting Old Aeon doctrines that equate existence with original sin or despair.',
    dillonMarginNote: 'Hard to believe in ankle-deep crimson rain on Spadina, yet every shadow eventually dries out.',
    relatedCards: ['major_21', 'major_19']
  },
  {
    id: 'dq_13',
    quote: 'The law of the strong: this is our law and the joy of the world.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter II, verse 21',
    archiveId: 'oto_usgl',
    bookTheme: 'true_will_ethics',
    footnote: 'Used by Crowley as the opening epigraph of Liber OZ (sub figura LXXVII, 1941).',
    dillonMarginNote: 'Strength here means standing straight in your own boots rather than apologizing to every brass yardstick in Malkuth.',
    relatedCards: ['major_11', 'wands_7']
  },
  {
    id: 'dq_14',
    quote: 'Abrahadabra! the reward of Ra Hoor Khut.',
    workTitle: 'Liber AL vel Legis (The Book of the Law)',
    citation: 'Chapter III, verse 1',
    archiveId: 'oto_usgl',
    bookTheme: 'qabalah_777',
    footnote: 'Opens Chapter III with the eleven-letter Word of the Aeon (gematria 418, equal to Cheth spelled in full).',
    dillonMarginNote: 'Eleven letters summing to 418: five Alephs for the Pentagram, six other letters for the Hexagram.',
    relatedCards: ['major_7', 'major_20']
  },

  {
    id: 'dq_15',
    quote: 'The Fool is the negative issuing into manifestation.',
    workTitle: 'The Book of Thoth',
    citation: 'Part II, Atu 0: The Fool (The Equinox Vol. III No. 5, 1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'Crowley frames Atu 0 (Aleph, Air) as the zero-point silence crossing from Ain Soph into the first breath of Kether and Chokmah.',
    dillonMarginNote: 'Queen\'s Park looks much less intimidating once you think of the whole city as zero stepping forward in sneakers.',
    relatedCards: ['major_0']
  },
  {
    id: 'dq_16',
    quote: 'Change is stability; stability is change.',
    workTitle: 'The Book of Thoth',
    citation: 'Part IV, Two of Disks and Nine of Wands commentary (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'A recurring axiom in The Book of Thoth explaining both the figure-eight Ouroboros of the Two of Disks and Yesod in the Nine of Wands.',
    dillonMarginNote: 'The only stable thing in Toronno is that the Spadina streetcar never arrives at the same minute twice.',
    relatedCards: ['disks_2', 'wands_9']
  },
  {
    id: 'dq_17',
    quote: 'This Sun is idolized as the Rose and Cross; the Rose has forty-nine petals, the interplay of the Seven with the Seven.',
    workTitle: 'The Book of Thoth',
    citation: 'Part IV, Six of Disks: Success (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'Explains the central Rose Cross surrounded by six planetary disks under the exalted Moon in Taurus at Tiphareth.',
    dillonMarginNote: 'Counted the petals twice on Friar Vau\'s bronze rubbing in St. James Nave: seven times seven, exact.',
    relatedCards: ['disks_6', 'swords_4']
  },
  {
    id: 'dq_18',
    quote: 'He is clothed in black armour furnished with bright wings which, together with the leaping attitude of his white charger, indicates that he represents the most active aspect of Water.',
    workTitle: 'The Book of Thoth',
    citation: 'Part III, Knight of Cups (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'Famous example of Crowley describing black armour in his text before Lady Frieda Harris finished the card in iridescent green and blue.',
    dillonMarginNote: 'Dr. Mesmer-Eyes insists the armour only looks green because Harbourfront mist refracts the lantern light.',
    relatedCards: ['cups_knight']
  },
  {
    id: 'dq_19',
    quote: 'Upon her head are the great spiral horns of the markhor, and before her stands a goat upon a sphere.',
    workTitle: 'The Book of Thoth',
    citation: 'Part III, Queen of Disks (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'Specifies the wild mountain goat of Capricorn and reinforces Crowley\'s caption that the Great Work of Water of Earth is fertility.',
    dillonMarginNote: 'Crossed out "antelope" in my old notebook after Brenda corrected me in the ROM Crystal Vault.',
    relatedCards: ['disks_queen']
  },
  {
    id: 'dq_20',
    quote: 'The army has been thrown into disorder; if victory is to be won, it will be by dint of individual valour, a soldiers\' battle.',
    workTitle: 'The Book of Thoth',
    citation: 'Part IV, Seven of Wands: Valour (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'Commentary on Mars in Leo in Netzach, where one rough wooden club opposes six orderly ceremonial wands.',
    dillonMarginNote: 'Pretty accurate description of carrying an unfeathered drumstick across Bay Street after midnight.',
    relatedCards: ['wands_7']
  },
  {
    id: 'dq_21',
    quote: 'The seven disks are arranged in the geomantic figure Rubeus, the most ugly and menacing of the Sixteen.',
    workTitle: 'The Book of Thoth',
    citation: 'Part IV, Seven of Disks: Failure (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'qabalah_777',
    footnote: 'Links Saturn in Taurus at Netzach to the seven-point geomantic figure Rubeus (rows 2, 1, 2, 2).',
    dillonMarginNote: 'Every time the Kensington Quack pitches me a miracle wax investment, I picture seven leaden coins in Rubeus.',
    relatedCards: ['disks_7']
  },
  {
    id: 'dq_22',
    quote: 'The Ace of Disks represents the new realization of Earth: not dead, inert matter, but a living, whirling star inscribed with the mark of To Mega Therion.',
    workTitle: 'The Book of Thoth',
    citation: 'Part IV, Ace of Disks: Root of the Powers of Earth (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'thoth_tarot',
    footnote: 'Crowley cites modern physics (Einsteinian matter-energy equivalence) to redesign the Earth Ace as a winged revolving disk.',
    dillonMarginNote: 'Even soaked in red liquid, the pavement under Queen\'s Park is still condensed starlight.',
    relatedCards: ['disks_1']
  },
  {
    id: 'dq_23',
    quote: 'The Six of Swords shows the six planetary hilts uniting their points at the centre of the Rose Cross: the very symbol of scientific truth.',
    workTitle: 'The Book of Thoth',
    citation: 'Part IV, Six of Swords: Science (1944)',
    archiveId: 'thelemagick_library',
    bookTheme: 'astral_science',
    footnote: 'Mercury in Fixed Air (Aquarius) at Tiphareth balances the mental turbulence of Swords into clear, objective inquiry.',
    dillonMarginNote: 'Tahuti keeps this diagram pinned inside the Citadel elevator so visitors stop mistaking hunches for proofs.',
    relatedCards: ['swords_6']
  },

  {
    id: 'dq_24',
    quote: 'MAGICK is the Science and Art of causing Change to occur in conformity with Will.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Definition (Lecram Press, Paris, 1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'ceremonial_magick',
    footnote: 'The opening definition of Liber ABA Part III, spelled with a final "k" to distinguish ceremonial and psychological transformation from stage conjuring.',
    dillonMarginNote: 'Short enough to fit inside a matchbook, yet Coalbucket still spends forty minutes arguing over the word "Will."',
    relatedCards: ['major_1', 'wands_1']
  },
  {
    id: 'dq_25',
    quote: 'Any required Change may be effected by the application of the proper kind and degree of Force in the proper manner through the proper medium to the proper object.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Postulate (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'ceremonial_magick',
    footnote: 'Follows the opening Definition and establishes Crowley\'s naturalistic causal model of magical operations.',
    dillonMarginNote: 'Turns out sewing a cloak hem and summoning a solar current obey the exact same engineering rule.',
    relatedCards: ['major_1', 'disks_3']
  },
  {
    id: 'dq_26',
    quote: 'Every intentional act is a Magical Act.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Theorem (1) (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'ceremonial_magick',
    footnote: 'Theorem 1 dissolves the boundary between ritual and daily conduct. Crowley adds that even breathing is an intentional act of the Will-to-Live.',
    dillonMarginNote: 'Walking out of the Spadina sweatshop on purpose counts as my first successful ritual of the night.',
    relatedCards: ['major_1', 'major_21']
  },
  {
    id: 'dq_27',
    quote: 'Every successful act has conformed to the postulate.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Theorem (2) (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'astral_science',
    footnote: 'Theorem 2 pairs with Theorem 3 (every failure proves a missing requirement in force, manner, medium, or object) to keep magical diagnostics empirical.',
    dillonMarginNote: 'Saves a lot of time blaming demons when the real fault is using soggy matches in Kensington.',
    relatedCards: ['swords_6']
  },
  {
    id: 'dq_28',
    quote: 'The first requisite for causing any change is thorough qualitative and quantitative understanding of the conditions.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Theorem (4) (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'astral_science',
    footnote: 'Establishes observation and measurement as mandatory prerequisites before any invocation or divination.',
    dillonMarginNote: 'That explains why Brenda insists on measuring the museum plinth before letting anyone recite a hymn.',
    relatedCards: ['swords_6', 'disks_8']
  },
  {
    id: 'dq_29',
    quote: 'The second requisite of causing any change is the practical ability to set in right motion the necessary forces.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Theorem (5) (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'ceremonial_magick',
    footnote: 'Bridges theoretical knowledge (Theorem 4) to disciplined execution, rejecting armchair occultism.',
    dillonMarginNote: 'Good reminder to close the grimoire occasionally and actually walk to the next building.',
    relatedCards: ['wands_2', 'disks_3']
  },
  {
    id: 'dq_30',
    quote: 'A man who is doing his True Will has the inertia of the Universe to assist him.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Introduction, Theorem (14) commentary (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'true_will_ethics',
    footnote: 'Summarizes Crowley\'s dynamic mechanics of True Will: aligned motion encounters minimal cosmic friction.',
    dillonMarginNote: 'Explains why walking north toward Queen\'s Park feels lighter than trudging back to the Spadina looms.',
    relatedCards: ['major_7', 'major_10']
  },
  {
    id: 'dq_31',
    quote: 'The magician works in a Temple; the Universe, which is (be it remembered!) conterminous with himself, is his Temple.',
    workTitle: 'Magick in Theory and Practice (Liber ABA Part III)',
    citation: 'Chapter I: The Principles of Ritual (1929)',
    archiveId: 'hermetic_library',
    bookTheme: 'ceremonial_magick',
    footnote: 'Identifies the microcosm (the magician\'s mind and body) with the macrocosmic furniture of the ceremonial temple.',
    dillonMarginNote: 'My temple currently smells of wet wool and lake iron, yet the geometry still holds.',
    relatedCards: ['major_21', 'wands_4']
  },

  {
    id: 'dq_32',
    quote: 'When you are better equipped, you will see that the Qabalah is the best (and almost the only) means by which an intelligence can identify himself.',
    workTitle: 'Magick Without Tears',
    citation: 'Chapter XX (written 1943 to 1945; first published 1954)',
    archiveId: 'hermetic_library',
    bookTheme: 'qabalah_777',
    footnote: 'Part of Crowley\'s defense of Gematria and Liber 777 as an objective filing cabinet for mystical communications.',
    dillonMarginNote: 'Think of the Tree of Life as a pocket address book that never loses your place in the dark.',
    relatedCards: ['major_1', 'swords_6']
  },
  {
    id: 'dq_33',
    quote: 'Numbers are the network of the structure of the Universe, and their relations the form of expression of our Understanding of it.',
    workTitle: 'Magick Without Tears',
    citation: 'Chapter XX (1943 to 1945)',
    archiveId: 'hermetic_library',
    bookTheme: 'qabalah_777',
    footnote: 'Links Pythagorean arithmetic and Hebrew gematria to Binah (Understanding) as the structural framework of reality.',
    dillonMarginNote: 'Copied beside the 777 table in my book stash so I stop treating gematria like parlor trivia.',
    relatedCards: ['disks_10', 'major_2']
  },
  {
    id: 'dq_34',
    quote: 'No act is righteous in itself, but only in reference to the True Will of the person who proposes to perform it. This is the Doctrine of Relativity applied to the moral sphere.',
    workTitle: 'Magick Without Tears',
    citation: 'Chapter XIV: Morality (1943 to 1945)',
    archiveId: 'hermetic_library',
    bookTheme: 'true_will_ethics',
    footnote: 'Crowley compares Thelemic ethics to Einsteinian relativity, replacing static rules with contextual alignment to True Will.',
    dillonMarginNote: 'Lady Ma\'at at Osgoode Hall would nod once at this and toss out half the provincial statutes.',
    relatedCards: ['major_8']
  },
  {
    id: 'dq_35',
    quote: 'Concentrate on "Thou hast no right but to do thy will." Any act that is not a necessary factor in that Equation of your Will, however harmless, noble, virtuous or what not, is at the best a waste of energy.',
    workTitle: 'Magick Without Tears',
    citation: 'Chapter XIV: Morality (1943 to 1945)',
    archiveId: 'hermetic_library',
    bookTheme: 'true_will_ethics',
    footnote: 'Cites Liber AL I:42 to explain why Thelemic freedom is an austere discipline rather than aimless indulgence.',
    dillonMarginNote: 'Cut three pointless errands off my list the night I read this paragraph.',
    relatedCards: ['wands_2', 'swords_7']
  },
  {
    id: 'dq_36',
    quote: 'He is not, let me say with emphasis, a mere abstraction from yourself; and that is why I have insisted rather heavily that the term "Higher Self" implies a damnable heresy and dangerous delusion.',
    workTitle: 'Magick Without Tears',
    citation: 'Chapter XLIII: The Holy Guardian Angel (1943 to 1945)',
    archiveId: 'hermetic_library',
    bookTheme: 'ceremonial_magick',
    footnote: 'Crowley insists on the objective individuality of the Holy Guardian Angel against watered-down New Thought psychology.',
    dillonMarginNote: 'If my Angel were just my own inflated ego, we would have gotten lost behind Union Crypt an hour ago.',
    relatedCards: ['major_6', 'major_9']
  },
  {
    id: 'dq_37',
    quote: 'The individual is the Autarch.',
    workTitle: 'Magick Without Tears',
    citation: 'Chapter XLVIII: Morals of AL (1943 to 1945)',
    archiveId: 'hermetic_library',
    bookTheme: 'true_will_ethics',
    footnote: 'Summarizes Crowley\'s argument in Chapter XLVIII that the New Aeon transfers sovereign responsibility from herd institutions to the individual.',
    dillonMarginNote: 'Four words to remember whenever Foreman Malachi snaps his brass yardstick.',
    relatedCards: ['major_4', 'major_20']
  },

  {
    id: 'dq_38',
    quote: 'The Word is broken up. There is Knowledge. Knowledge is Relation. These fragments are Creation. The broken manifests Light.',
    workTitle: 'The Book of Lies (Liber CCCXXXIII)',
    citation: 'Chapter 0: The Head That Is Not a Head (Wieland & Co., 1913)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'alchemy_paradox',
    footnote: 'Describes the Abyss (Da\'ath) between the Supernal Triad and the lower Sephiroth as the fracture that makes light visible.',
    dillonMarginNote: 'The cracked streetlights along Queen West suddenly look like a Qabalistic diagram.',
    relatedCards: ['major_2', 'major_16']
  },
  {
    id: 'dq_39',
    quote: 'To beget is to die; to die is to beget. Cast the Seed into the Field of Night. Life and Death are two names of A.',
    workTitle: 'The Book of Lies (Liber CCCXXXIII)',
    citation: 'Chapter 1: The Sabbath of the Goat (1913)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'alchemy_paradox',
    footnote: 'Introduces the Night of Pan (N.O.X., gematria 210) and the identity of generation and dissolution under Aleph (A).',
    dillonMarginNote: 'Barnaby shouted half this chapter under a flickering Yonge-Dundas sign and scared off three pigeons.',
    relatedCards: ['major_15', 'major_13']
  },
  {
    id: 'dq_40',
    quote: 'Mighty and erect is this Will of mine, this Pyramid of fire whose summit is lost in Heaven. Upon it have I burned the corpse of my desires.',
    workTitle: 'The Book of Lies (Liber CCCXXXIII)',
    citation: 'Chapter 15: The Gun-Barrel (1913)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'alchemy_paradox',
    footnote: 'Chapter 15 (the number of Atu XV The Devil and of Yah) contrasts single-pointed Will against scattered appetites.',
    dillonMarginNote: 'Saved this for Ignis at the Distillery Crucible, since he approves of anything involving a pyramid of fire.',
    relatedCards: ['major_15', 'disks_3']
  },
  {
    id: 'dq_41',
    quote: 'Facing East, in the centre, draw deep deep deep thy breath, closing thy mouth with the right forefinger against the lower lip. Then dashing down the hand with a great sweep back and out, expelling forcibly thy breath, cry APO PANTOS KAKODAIMONOS.',
    workTitle: 'The Book of Lies (Liber CCCXXXIII)',
    citation: 'Chapter 25: The Star Ruby (1913)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'ceremonial_magick',
    footnote: 'Opening rubric of The Star Ruby, Crowley\'s New Aeon revision of the Banishing Ritual of the Pentagram (revised further in Magick in Theory and Practice).',
    dillonMarginNote: 'Practiced the sweep once in Trinity Bellwoods and scattered a ring of suspicious raccoons.',
    relatedCards: ['major_20', 'wands_1']
  },
  {
    id: 'dq_42',
    quote: 'There is no grace: there is no guilt: This is the Law: DO WHAT THOU WILT!',
    workTitle: 'The Book of Lies (Liber CCCXXXIII)',
    citation: 'Chapter 44: The Mass of the Phoenix (Liber XLIV, 1913)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'ceremonial_magick',
    footnote: 'Closing declaration of the solitary daily solar Eucharist The Mass of the Phoenix (Liber XLIV), performed at sunset with Cakes of Light and the invocation of Ra-Hoor-Khuit.',
    dillonMarginNote: 'No grace, no guilt—just sunset over Lake Aleister and clean True Will.',
    relatedCards: ['major_19', 'major_11']
  },
  {
    id: 'dq_43',
    quote: 'The Red Triangle is the descending tongue of grace; the Blue Triangle is the ascending tongue of prayer.',
    workTitle: 'The Book of Lies (Liber CCCXXXIII)',
    citation: 'Chapter 69: The Way to Succeed and the Way to Suck Eggs (1913)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'alchemy_paradox',
    footnote: 'Interprets the interlocking triangles of the Holy Hexagram as the union of descending Fire and ascending Water.',
    dillonMarginNote: 'Pinned above my book stash shelf right between the red lion and the white eagle.',
    relatedCards: ['major_14', 'major_6']
  },

  {
    id: 'dq_44',
    quote: 'So I said: "Shall we be married in this House?" and he said: "No, this is only the House where the business is carried on. All the Palace rests upon this House; but you are called Lola because you are the Key of Delights. Many people stay here all their lives though."',
    workTitle: 'Konx Om Pax: Essays in Light',
    citation: 'The Wake World (Walter Scott Publishing Co., 1907)',
    archiveId: 'keep_silence',
    bookTheme: 'alchemy_paradox',
    footnote: 'Allegorizes Yesod (the Foundation, where the business of dreams and business of life is transacted) as the threshold many never climb beyond.',
    dillonMarginNote: 'Every commuter stuck in Union Crypt has been renting a room in that exact house for ten years.',
    relatedCards: ['major_21', 'wands_9']
  },
  {
    id: 'dq_45',
    quote: 'Konx Om Pax: Light in Extension, rushing out in a single ray.',
    workTitle: 'Konx Om Pax: Essays in Light',
    citation: 'Preface (1907)',
    archiveId: 'keep_silence',
    bookTheme: 'alchemy_paradox',
    footnote: 'Crowley draws the phrase from Golden Dawn Neophyte ritual ("Khabs am Pekht") and the traditional Eleusinian dismissal.',
    dillonMarginNote: 'A decent motto to whisper when flipping on a single brass desk lamp over a stack of damp pages.',
    relatedCards: ['major_19', 'major_0']
  },
  {
    id: 'dq_46',
    quote: 'To the bigot prescribe materialism, and to the atheist prescribe ceremonial magick, that each may recover equilibrium.',
    workTitle: 'Konx Om Pax: Essays in Light',
    citation: 'Thien Tao, or The Synagogue of Satan (1907)',
    archiveId: 'keep_silence',
    bookTheme: 'alchemy_paradox',
    footnote: 'Paraphrases Master Kwaw\'s Taoist remedy in Thien Tao: cure lopsided convictions by dosing the mind with their exact counterweight.',
    dillonMarginNote: 'That explains why I keep Knee-Ache and Crowley shelved shoulder to shoulder so neither one gets smug.',
    relatedCards: ['major_8', 'swords_2']
  },
  {
    id: 'dq_47',
    quote: 'The Stone of the Philosophers is hidden in the Mountain of Abiegnus, and only he who climbs past every partisan banner discovers its weight.',
    workTitle: 'Konx Om Pax: Essays in Light',
    citation: 'The Stone of the Philosophers (1907)',
    archiveId: 'keep_silence',
    bookTheme: 'alchemy_paradox',
    footnote: 'Summarizes the Rosicrucian allegory closing Konx Om Pax, set among debaters arguing politics, medicine, and mysticism.',
    dillonMarginNote: 'Davenport Ridge is the closest thing Toronno has to Abiegnus, and Casa Loma still charges admission.',
    relatedCards: ['major_14', 'disks_4']
  },

  {
    id: 'dq_48',
    quote: 'This Aethyr being accursed, and the seer forewarned, he taketh these precautions for the scribe. First let the scribe be seated in the centre of the circle in the desert sand, and let the circle be fortified by the Holy Names of God.',
    workTitle: 'The Vision and the Voice (Liber CCCCXVIII)',
    citation: 'The Cry of the 10th Aethyr, Which Is Called ZAX (Bou-Saada, December 6, 1909; Equinox I:5)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'enochian_aethyrs',
    footnote: 'Marks the opening precautions before Crowley and Victor Neuburg evoked Choronzon in the Algerian desert near Bou-Saada.',
    dillonMarginNote: 'Good rule for Bay Street too: draw your circle clean before letting a demon talk inside your head.',
    relatedCards: ['major_2', 'swords_10']
  },
  {
    id: 'dq_49',
    quote: 'The name of the Dweller in the Abyss is Choronzon, but he is not really an individual. The Abyss is empty of being; it is filled with all possible forms, each equally inane.',
    workTitle: 'The Vision and the Voice (Liber CCCCXVIII)',
    citation: 'Commentary on the 10th Aethyr, ZAX (Equinox I:5, 1911)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'enochian_aethyrs',
    footnote: 'Crowley defines Choronzon (333, dispersion) as the incoherent chatter of ununified ego fragments that dissolves when observed steadily.',
    dillonMarginNote: 'Sounds exactly like scrolling Disbar at three in the morning when everyone insists they are an Ipsissimus.',
    relatedCards: ['major_2', 'swords_8']
  },
  {
    id: 'dq_50',
    quote: 'I am light, and I am night, and I am that which is beyond them. I am speech, and I am silence, and I am that which is beyond them. Yet by none of these can man reach up to me. Yet by each of them must man reach up to me.',
    workTitle: 'The Vision and the Voice (Liber CCCCXVIII)',
    citation: 'The Cry of the 1st Aethyr, Which Is Called LIL (Biskra, December 19, 1909; Equinox I:5)',
    archiveId: 'sacred_texts_oto',
    bookTheme: 'enochian_aethyrs',
    footnote: 'The culmination of the thirty Aethyrs recorded at Biskra, reconciling every pair of opposites at the threshold of Kether.',
    dillonMarginNote: 'Read this on the steps of Queen\'s Park and both the night mist and the coming dawn made sense at once.',
    relatedCards: ['major_0', 'major_1']
  },
  {
    id: 'dq_51',
    quote: 'The 19th Aethyr POP turns every assertion inside out, revealing that the mind must outgrow simple contradiction before it can bear higher truth.',
    workTitle: 'The Vision and the Voice (Liber CCCCXVIII)',
    citation: 'The Cry of the 19th Aethyr, POP (Algeria, 1909; Equinox I:5)',
    archiveId: 'keep_silence',
    bookTheme: 'enochian_aethyrs',
    footnote: 'Recorded during the 1909 desert sequence, POP introduces paradoxical visions testing intellectual balance prior to the Abyss.',
    dillonMarginNote: 'Saved this note to hand back to the guys arguing over POP near Kensington.',
    relatedCards: ['swords_2', 'major_10']
  },
  {
    id: 'dq_52',
    quote: 'In the 30th Aethyr TEX the traveler first beholds the fourfold elemental world from above and learns that the outermost gate already reflects the Crown.',
    workTitle: 'The Vision and the Voice (Liber CCCCXVIII)',
    citation: 'The Cry of the 30th Aethyr, TEX (Mexico City, 1900; Equinox I:5)',
    archiveId: 'keep_silence',
    bookTheme: 'enochian_aethyrs',
    footnote: 'Crowley first scried TEX and RII in Mexico in 1900 before resuming the full sequence from 28 BAG to 1 LIL in Algeria nine years later.',
    dillonMarginNote: 'Malkuth is Kether after another manner, which is comforting when your boots are stuck in Spadina mud.',
    relatedCards: ['major_21', 'disks_princess']
  },

  {
    id: 'dq_53',
    quote: 'The Method of Science, the Aim of Religion.',
    workTitle: 'The Equinox: The Review of Scientific Illuminism',
    citation: 'Volume I, Number 1, Frontispiece Motto (London, March 1909)',
    archiveId: 'keep_silence',
    bookTheme: 'astral_science',
    footnote: 'The enduring motto printed across all ten numbers of Volume I, combining empirical skepticism with mystical attainment.',
    dillonMarginNote: 'Stamped inside the cover of my Toronno field journal right beside the streetcar map.',
    relatedCards: ['swords_6', 'major_1']
  },
  {
    id: 'dq_54',
    quote: 'Direct not thy mind to the vast surfaces of the earth; for the Plant of Truth grows not upon the ground.',
    workTitle: 'A Handbook of Geomancy (Liber Gaias sub figura XCVI)',
    citation: 'Epigraph from the Chaldean Oracles, The Equinox Vol. I No. 2 (September 1909)',
    archiveId: 'keep_silence',
    bookTheme: 'qabalah_777',
    footnote: 'Crowley opens his geomantic manual with this Zoroastrian/Chaldean warning so diviners read earthen points as symbols of higher planetary law.',
    dillonMarginNote: 'Ironic advice for a man staring down at sixteen geomantic dots on wet crimson asphalt.',
    relatedCards: ['disks_7', 'disks_8']
  },
  {
    id: 'dq_55',
    quote: 'From these considerations it should be clear that "Do what thou wilt" does not mean "Do what you like." It is the apotheosis of Freedom; but it is also the strictest possible bond.',
    workTitle: 'Liber II: The Message of the Master Therion',
    citation: 'The Equinox Vol. III No. 1 (The Blue Equinox, Detroit, March 1919)',
    archiveId: 'oto_usgl',
    bookTheme: 'true_will_ethics',
    footnote: 'Class E A.A. essay clarifying the distinction between disciplined True Will and impulsive whim.',
    dillonMarginNote: 'If every self-proclaimed wizard on Queen West read this single sentence, midnight traffic would drop by half.',
    relatedCards: ['major_4', 'wands_2']
  },
  {
    id: 'dq_56',
    quote: 'Do what thou wilt, then do nothing else. Let nothing deflect thee from that austere and holy task.',
    workTitle: 'Liber II: The Message of the Master Therion',
    citation: 'The Equinox Vol. III No. 1 (1919)',
    archiveId: 'oto_usgl',
    bookTheme: 'true_will_ethics',
    footnote: 'Frames True Will as single-pointed devotion free from distraction, echoing Liber AL I:42-44.',
    dillonMarginNote: 'Hardest part of the night is ignoring the six shiny detours pretending to be urgent.',
    relatedCards: ['swords_8', 'major_9']
  },
  {
    id: 'dq_57',
    quote: 'Each star moves in an appointed path without interference. There is plenty of room for all; it is only disorder that creates confusion.',
    workTitle: 'Liber II: The Message of the Master Therion',
    citation: 'The Equinox Vol. III No. 1 (1919)',
    archiveId: 'oto_usgl',
    bookTheme: 'thelema_law',
    footnote: 'Applies the astronomical metaphor of Liber AL I:3 to social harmony: stars collide only when dragged off their proper orbits.',
    dillonMarginNote: 'Even Yonge-Dundas makes sense once you treat every pedestrian as a comet with its own vector.',
    relatedCards: ['major_17', 'major_8']
  },

  {
    id: 'dq_58',
    quote: 'Yoga means Union.',
    workTitle: 'Eight Lectures on Yoga',
    citation: 'First Lecture: Yoga for Yahoos (The Equinox Vol. III No. 4, 1939)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'yoga_concentration',
    footnote: 'Crowley connects Sanskrit yoga to English "yoke" and Latin "jugum," stripping away romantic mystification from the opening sentence.',
    dillonMarginNote: 'Three words, zero incense smoke, and suddenly half the mystery evaporates into plain work.',
    relatedCards: ['major_14', 'major_6']
  },
  {
    id: 'dq_59',
    quote: 'Asana is simply a steady and comfortable posture in which the body ceases to nag the mind with petty complaints.',
    workTitle: 'Eight Lectures on Yoga',
    citation: 'Second Lecture: Asana (1939)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'yoga_concentration',
    footnote: 'Summarizes Crowley\'s pragmatic view of Asana: posture is not contortionist theater but physical stillness enabling concentration.',
    dillonMarginNote: 'After twelve hours hunched at a sewing machine, sitting straight for ten minutes counts as high magic.',
    relatedCards: ['major_12', 'disks_4']
  },
  {
    id: 'dq_60',
    quote: 'Pranayama slows and deepens the breath until the restless machinery of thought settles into steady rhythm.',
    workTitle: 'Eight Lectures on Yoga',
    citation: 'Third Lecture: Pranayama (1939)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'yoga_concentration',
    footnote: 'Follows Liber E Section IV in treating breath regulation as a measurable physiological instrument for quieting mental chatter.',
    dillonMarginNote: 'Four beats in, four beats out beside the Harbourfront pier keeps the red fog out of my lungs.',
    relatedCards: ['swords_2', 'cups_9']
  },
  {
    id: 'dq_61',
    quote: 'Yama and Niyama are not superstitious commandments, but practical hygiene for any experimenter who intends to observe his own mind cleanly.',
    workTitle: 'Eight Lectures on Yoga',
    citation: 'First Lecture: First Principles (1939)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'yoga_concentration',
    footnote: 'Reinterprets Patanjali\'s ethical restraints as laboratory discipline preventing emotional static during meditation.',
    dillonMarginNote: 'Good hygiene beats pious speeches every single night of the week.',
    relatedCards: ['major_8', 'major_9']
  },

  {
    id: 'dq_62',
    quote: 'Memory is of the very stuff of Consciousness itself.',
    workTitle: 'Little Essays Toward Truth',
    citation: 'Essay II: Memory (O.T.O., London, 1938)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'astral_science',
    footnote: 'Opening sentence of the essay "Memory," exploring how continuity of recollection builds the magical record and magical memory.',
    dillonMarginNote: 'That is why I write down every card, address, and riddle before the Toronno mist blurs it.',
    relatedCards: ['major_2', 'major_9']
  },
  {
    id: 'dq_63',
    quote: 'The aim of him who would be Master is single; men call it Personal Ambition.',
    workTitle: 'Little Essays Toward Truth',
    citation: 'Essay VIII: Mastery (1938)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'true_will_ethics',
    footnote: 'Opening sentence of "Mastery," which Crowley then subverts by showing that true mastery ends in total surrender of personal ambition in the Abyss.',
    dillonMarginNote: 'Started the night wanting to be a grand wizard and ended up realizing the crown belongs to the Fool.',
    relatedCards: ['major_4', 'major_0']
  },
  {
    id: 'dq_64',
    quote: 'What is man, that thou art mindful of him?',
    workTitle: 'Little Essays Toward Truth',
    citation: 'Essay I: Man (1938)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'thelema_law',
    footnote: 'Crowley opens the collection by quoting Psalm 8:4 before redefining humanity through the Qabalistic anatomy of Neshamah, Ruach, and Nephesh.',
    dillonMarginNote: 'A fair question at two in the morning while wading past a glowing bookstore window.',
    relatedCards: ['major_21', 'major_1']
  },
  {
    id: 'dq_65',
    quote: "'A LITTLE MORE than kin, and less than kind' are the Trance of Sorrow, and the Vision of the Machinery of the Universe; this latter being the technical aspect of the Apprehension of the Law of Change, which is also a Trance of the same order as that of Sorrow.",
    workTitle: 'Little Essays Toward Truth',
    citation: 'Essay III: Sorrow (1938)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'alchemy_paradox',
    footnote: 'Draws on Crowley\'s meditation on Buddhist Anicca (impermanence) and Dukkha (sorrow) as disciplined trances of change.',
    dillonMarginNote: 'Zarathustra in Philosopher\'s Walk keeps this essay open to the Three of Swords.',
    relatedCards: ['swords_3', 'major_10']
  },

  {
    id: 'dq_66',
    quote: 'It is absolutely necessary that all experiments should be recorded in detail during, or immediately after, their performance.',
    workTitle: 'Liber E vel Exercitiorum (sub figura IX)',
    citation: 'Section I, verse 1 (The Equinox Vol. I No. 1, March 1909)',
    archiveId: 'invisible_house',
    bookTheme: 'astral_science',
    footnote: 'Opens the A.A. Probationer manual by mandating rigorous scientific diary entries including time, place, weather, and physical state.',
    dillonMarginNote: 'Weather: perpetual midnight crimson rain. Mental condition: damp socks, stubborn curiosity.',
    relatedCards: ['swords_6', 'disks_8']
  },
  {
    id: 'dq_67',
    quote: 'In this book it is spoken of the Sephiroth and the Paths; of Spirits and Conjurations; of Gods, Spheres, Planes, and many other things which may or may not exist. It is immaterial whether these exist or not. By doing certain things certain results will follow; students are most earnestly warned against attributing objective reality or philosophic validity to them.',
    workTitle: 'Liber O vel Manus et Sagittae (sub figura VI)',
    citation: 'Section I, verses 1 to 2 (The Equinox Vol. I No. 2, September 1909)',
    archiveId: 'keep_silence',
    bookTheme: 'astral_science',
    footnote: 'Crowley\'s landmark statement of operational pragmatism introducing Pentagram, Hexagram, and Rising on the Planes instructions.',
    dillonMarginNote: 'Whether the jackals on the Lower Don are real or astral, they still appreciate a clean piece of chicken.',
    relatedCards: ['major_18', 'major_1']
  },
  {
    id: 'dq_68',
    quote: 'I am HE. Speak not, o my God! let the work be accomplished in silence.',
    workTitle: 'Liber Liberi vel Lapidis Lazuli (sub figura VII)',
    citation: 'Chapter I, verse 7 (written 1907; published in ΘΕΛΗΜΑ, 1909)',
    archiveId: 'keep_silence',
    bookTheme: 'ceremonial_magick',
    footnote: 'From the first of seven planetary chapters in Crowley\'s Class A holy book of the voluntary birth of a Master of the Temple.',
    dillonMarginNote: 'Harpocrates with his finger to his lip says more in silence than ten pamphleteers on Yonge Street.',
    relatedCards: ['major_0', 'major_9']
  },
  {
    id: 'dq_69',
    quote: 'Afloat in the nether, o my God, my God! o Thou great hooded sun of glory, cut off these eyelids!',
    workTitle: 'Liber Liberi vel Lapidis Lazuli (sub figura VII)',
    citation: 'Chapter I, verse 25 (1907/1909)',
    archiveId: 'keep_silence',
    bookTheme: 'ceremonial_magick',
    footnote: 'Invokes the midnight solar vision beneath the dark veil of the underworld, resonating with Khephra and Atu XVIII.',
    dillonMarginNote: 'You do not need eyelids when the sun is hiding inside the dark canal water.',
    relatedCards: ['major_18', 'major_19']
  },
  {
    id: 'dq_70',
    quote: 'Man has the right to live by his own law: to live in the way that he wills to do: to work as he will: to play as he will: to rest as he will: to die when and how he will.',
    workTitle: 'Liber OZ (sub figura LXXVII)',
    citation: 'Article 1 (O.T.O., 1941)',
    archiveId: 'oto_usgl',
    bookTheme: 'true_will_ethics',
    footnote: 'First of the five rights enumerated in Crowley\'s one-page Thelemic charter, printed for wide distribution during World War II.',
    dillonMarginNote: 'Tucked this card right inside the Spadina sweatshop punch-clock before clocking out for good.',
    relatedCards: ['major_21', 'wands_10']
  },

  {
    id: 'dq_71',
    quote: 'But the greatest men are those that refuse to be treated like squalling children, who insist on facing reality in every form, and tear off ruthlessly the bandages from their own wounds.',
    workTitle: 'Diary of a Drug Fiend',
    citation: 'Book III (W. Collins Sons & Co., London, 1922)',
    archiveId: 'crowley_timeline',
    bookTheme: 'autobiography_craft',
    footnote: 'Reflects Basil King Lamus\'s unsentimental method of recovery at the fictionalized Abbey of Thelema.',
    dillonMarginNote: 'Uncomfortable reading at midnight, which usually means it is telling the truth.',
    relatedCards: ['major_16', 'swords_3']
  },
  {
    id: 'dq_72',
    quote: 'The joy of life consists in the exercise of one\'s energies, continual growth, constant change, the enjoyment of every new experience. To stop means simply to die. The eternal mistake of mankind is to set up an attainable ideal.',
    workTitle: 'The Confessions of Aleister Crowley: An Autohagiography',
    citation: 'Chapter 65 (1929/1969)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'autobiography_craft',
    footnote: 'Crowley\'s mature reflection on mountaineering, exploration, and spiritual ascent as perpetual movement rather than static comfort.',
    dillonMarginNote: 'Explains why finishing one Tarot card immediately makes me want to chase the next seventy-seven.',
    relatedCards: ['disks_2', 'wands_3']
  },
  {
    id: 'dq_73',
    quote: 'Science is always discovering odd scraps of magical wisdom and making a tremendous fuss about its cleverness.',
    workTitle: 'The Confessions of Aleister Crowley: An Autohagiography',
    citation: 'Autohagiography reflection on empirical magick (1929/1969)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'autobiography_craft',
    footnote: 'Captures Crowley\'s dry humor toward Victorian materialists who dismissed hypnosis, yoga, and symbolic psychology before rediscovering them.',
    dillonMarginNote: 'Dr. Mesmer-Eyes laughed so hard at this line that his glass harmonica went half a tone sharp.',
    relatedCards: ['swords_6', 'cups_1']
  },
  {
    id: 'dq_74',
    quote: 'To read a newspaper is to refrain from reading something worthwhile. The first discipline of education must therefore be to refuse resolutely to feed the mind with canned chatter.',
    workTitle: 'The Confessions of Aleister Crowley: An Autohagiography',
    citation: 'Autohagiography reflection on study and attention (1929/1969)',
    archiveId: 'hundredth_monkey',
    bookTheme: 'autobiography_craft',
    footnote: 'Echoes Crowley\'s insistence in Liber E and Little Essays that undisciplined attention ruins the magical instrument.',
    dillonMarginNote: 'Cancelled every newsletter in my coat pocket and bought a second-hand pocket edition of Liber 777 instead.',
    relatedCards: ['major_9', 'swords_8']
  }
];
