export const THELEMAPEDIA_ALLOWED_ORIGIN = 'https://thelemapedia.org';

export const THELEMAPEDIA_MAIN_URL = 'https://thelemapedia.org/index.php/Main_Page';

export type ThelemapediaCategory =
  | 'Core'
  | 'Tarot & Qabalah'
  | 'Orders & Libri'
  | 'Ritual & Numbers';

export const THELEMAPEDIA_CATEGORIES: readonly ThelemapediaCategory[] = [
  'Core',
  'Tarot & Qabalah',
  'Orders & Libri',
  'Ritual & Numbers'
];

export interface ThelemapediaEntry {
  readonly id: string;
  readonly title: string;
  readonly category: ThelemapediaCategory;
  readonly url: string;
  readonly summary: string;
}

export const THELEMAPEDIA_ENTRIES: readonly ThelemapediaEntry[] = [
  {
    id: 'main-page',
    title: 'Main Page',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Main_Page',
    summary:
      'Thelemapedia is a collaborative online encyclopedia documenting Thelema, Aleister Crowley, ceremonial magick, and related Western esoteric traditions. Its articles gather primary text citations, historical biographies, and ritual outlines for general reference.'
  },
  {
    id: 'thelema',
    title: 'Thelema',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Thelema',
    summary:
      'Thelema is a religious and philosophical system formulated by Aleister Crowley in 1904 after the reception of The Book of the Law. Its core maxim states that each person has a distinct True Will guided by the principle of love under will.'
  },
  {
    id: 'aleister-crowley',
    title: 'Aleister Crowley',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Aleister_Crowley',
    summary:
      'Aleister Crowley (1875 to 1947) was an English occultist, writer, and mountaineer who founded Thelema and wrote extensively on ceremonial magick and yoga. He trained in the Hermetic Order of the Golden Dawn before founding the A∴A∴ and leading Ordo Templi Orientis.'
  },
  {
    id: 'book-of-the-law',
    title: 'The Book of the Law',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/The_Book_of_the_Law',
    summary:
      'The Book of the Law (Liber AL vel Legis) is the central sacred text of Thelema, written down by Aleister Crowley in Cairo on April 8, 9, and 10, 1904. Its three chapters present the voices of Nuit, Hadit, and Ra-Hoor-Khuit and announce the Aeon of Horus.'
  },
  {
    id: 'true-will',
    title: 'True Will',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/True_Will',
    summary:
      "True Will denotes an individual's authentic nature and proper course of action in harmony with the cosmos, distinct from passing desires or external compulsion. Discovering and executing True Will is the central ethical and spiritual objective of Thelema."
  },
  {
    id: 'nuit',
    title: 'Nuit',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Nuit',
    summary:
      'Nuit is the Thelemic sky goddess adapted from the ancient Egyptian deity Nut, representing infinite space and the sum of all possibilities. She speaks the first chapter of The Book of the Law, declaring that every man and every woman is a star.'
  },
  {
    id: 'hadit',
    title: 'Hadit',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Hadit',
    summary:
      'Hadit is the complementary cosmic principle to Nuit, depicted as an infinitely small point of consciousness, motion, and experience at the center of every star. He speaks the second chapter of The Book of the Law, derived from the Egyptian winged solar disk Behdety.'
  },
  {
    id: 'ra-hoor-khuit',
    title: 'Ra-Hoor-Khuit',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Ra-Hoor-Khuit',
    summary:
      'Ra-Hoor-Khuit is the active, crowned, and conquering form of Horus who presides over the present Aeon in Thelemic cosmology. He speaks the third chapter of The Book of the Law and is paired with his silent twin Hoor-paar-kraat.'
  },
  {
    id: 'thoth-tarot',
    title: 'Thoth Tarot',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Thoth_Tarot',
    summary:
      "The Thoth Tarot is a deck of 78 cards designed by Aleister Crowley and painted by Lady Frieda Harris between 1938 and 1943. Its imagery combines Hermetic Qabalah, astrology, alchemy, and Egyptian symbolism, accompanied by Crowley's commentary in The Book of Thoth."
  },
  {
    id: 'qabalah',
    title: 'Qabalah',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Qabalah',
    summary:
      'Hermetic Qabalah adapts medieval Jewish Kabbalah into a symbolic framework used across Western ceremonial magick to classify deities, elements, planets, and states of consciousness. Crowley treated Qabalistic tables as a practical filing system for comparing religious and mystical traditions.'
  },
  {
    id: 'tree-of-life',
    title: 'Tree of Life',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Tree_of_Life',
    summary:
      'The Tree of Life is a diagram of 10 numbered spheres called Sephiroth connected by 22 paths corresponding to the Hebrew alphabet and the Major Arcana of the Tarot. In Thelemic study it maps the structure of creation, the human psyche, and the grades of initiation.'
  },
  {
    id: 'gematria',
    title: 'Gematria',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Gematria',
    summary:
      'Gematria is a hermeneutic method that assigns numerical values to Hebrew and Greek letters to identify conceptual links between words sharing the same sum. Thelemic authors use it to analyze passages in The Book of the Law and to relate key terms such as Thelema and Agape.'
  },
  {
    id: 'babalon',
    title: 'Babalon',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Babalon',
    summary:
      'Babalon is the Thelemic goddess associated with the supernal Sephirah Binah, representing boundless compassion, liberation, and the cup that receives the blood of the saints. She appears prominently in The Vision and the Voice and is paired with the Great Beast.'
  },
  {
    id: 'aa',
    title: 'A∴A∴',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/A.A.',
    summary:
      'A∴A∴ is a magical teaching order founded by Aleister Crowley and George Cecil Jones in 1907 to preserve the curriculum of the Golden Dawn under the Law of Thelema. Instruction takes place one to one between teacher and student across grades aligned with the Tree of Life.'
  },
  {
    id: 'oto',
    title: 'O.T.O.',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Ordo_Templi_Orientis',
    summary:
      'Ordo Templi Orientis (O.T.O.) is an international fraternal and religious order reorganized by Aleister Crowley in the early twentieth century to promulgate the Law of Thelema. Its public ecclesiastical arm, Ecclesia Gnostica Catholica, celebrates the Gnostic Mass (Liber XV).'
  },
  {
    id: 'liber-777',
    title: 'Liber 777',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Liber_777',
    summary:
      "Liber 777 is Aleister Crowley's reference book of Qabalistic correspondences, first published in 1909 and expanded posthumously as 777 and Other Qabalistic Writings. Its columns align the 32 paths of the Tree of Life with Tarot cards, astrology, deities, colors, herbs, and mineral attributes."
  },
  {
    id: 'holy-guardian-angel',
    title: 'Holy Guardian Angel',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Holy_Guardian_Angel',
    summary:
      "The Holy Guardian Angel (HGA) represents a magician's deepest spiritual intelligence, drawn from The Book of the Sacred Magic of Abramelin the Mage. Attaining the Knowledge and Conversation of the Holy Guardian Angel is the primary milestone of the A∴A∴ curriculum."
  },
  {
    id: 'book-of-lies',
    title: 'The Book of Lies',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/The_Book_of_Lies',
    summary:
      'The Book of Lies (Liber CCCXXXIII) is a 1913 collection of 93 brief prose poems, riddles, and rituals written by Aleister Crowley with later explanatory commentary. Its chapters address Qabalah, mysticism, and O.T.O. symbolism through paradox and wordplay.'
  },
  {
    id: 'magick',
    title: 'Magick',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Magick',
    summary:
      'Crowley defined Magick as the Science and Art of causing Change to occur in conformity with Will, adding the terminal k to distinguish spiritual practice from stage illusion. The discipline spans ceremonial ritual, meditation, pranayama, divination, and disciplined daily conduct.'
  },
  {
    id: 'star-ruby',
    title: 'The Star Ruby',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/The_Star_Ruby',
    summary:
      'The Star Ruby (Liber XXV) is a Thelemic banishing ritual written by Aleister Crowley and first published in The Book of Lies in 1913. It adapts the Golden Dawn Lesser Banishing Ritual of the Pentagram using Greek invocations, the four guardians, and the roar of Therion.'
  },
  {
    id: 'enochian',
    title: 'Enochian',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Enochian',
    summary:
      'Enochian magick derives from the angelic visions recorded in the 1580s by John Dee and Edward Kelley in England and continental Europe. Crowley incorporated the Watchtowers and the 30 Aethyrs into A∴A∴ training, publishing his own scrying record in The Vision and the Voice.'
  },
  {
    id: '93',
    title: '93',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/93',
    summary:
      'The number 93 is the primary numerical emblem and traditional greeting of Thelema. In Greek isopsephy, both Thelema (Will) and Agape (Love) sum to 93, linking the two central statements of The Book of the Law.'
  },
  {
    id: '418',
    title: '418',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/418',
    summary:
      'The number 418 is the Hebrew gematria value of Abrahadabra, the Word of the Aeon of Horus named in The Book of the Law. It also equals the sum of Cheth, the Hebrew letter of the Chariot Trump, symbolizing the union of microcosm and macrocosm.'
  },
  {
    id: 'great-work',
    title: 'Great Work',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Great_Work',
    summary:
      'The Great Work is a traditional alchemical and Hermetic term adopted in Thelema for the lifelong process of uniting the individual self with the divine. In practice it encompasses discovering True Will, attaining the Holy Guardian Angel, and crossing the Abyss.'
  }
];

export function isSafeThelemapediaUrl(candidate: string): boolean {
  if (typeof candidate !== 'string') {
    return false;
  }
  const trimmed = candidate.trim();
  if (!trimmed.startsWith(`${THELEMAPEDIA_ALLOWED_ORIGIN}/`)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'thelemapedia.org' &&
      parsed.port === '' &&
      parsed.username === '' &&
      parsed.password === ''
    );
  } catch {
    return false;
  }
}

export function sanitizeThelemapediaUrl(candidate: string): string {
  return isSafeThelemapediaUrl(candidate) ? candidate.trim() : THELEMAPEDIA_MAIN_URL;
}

export function getThelemapediaEntryById(id: string): ThelemapediaEntry | undefined {
  return THELEMAPEDIA_ENTRIES.find((entry) => entry.id === id);
}

export function getThelemapediaEntryByUrl(url: string): ThelemapediaEntry | undefined {
  const safeUrl = sanitizeThelemapediaUrl(url);
  return THELEMAPEDIA_ENTRIES.find((entry) => entry.url === safeUrl);
}

export function filterThelemapediaEntries(searchQuery: string): ThelemapediaEntry[] {
  const needle = searchQuery.trim().toLowerCase();
  if (!needle) {
    return [...THELEMAPEDIA_ENTRIES];
  }
  return THELEMAPEDIA_ENTRIES.filter((entry) => {
    return (
      entry.title.toLowerCase().includes(needle) ||
      entry.category.toLowerCase().includes(needle) ||
      entry.summary.toLowerCase().includes(needle) ||
      entry.id.toLowerCase().includes(needle)
    );
  });
}
