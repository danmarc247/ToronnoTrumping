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

export interface ThelemapediaFact {
  readonly label: string;
  readonly value: string;
}

export interface ThelemapediaEntry {
  readonly id: string;
  readonly title: string;
  readonly category: ThelemapediaCategory;
  readonly url: string;
  readonly summary: string;
  readonly facts: readonly ThelemapediaFact[];
  readonly article: readonly string[];
  readonly seeAlso: readonly string[];
}

export const THELEMAPEDIA_ENTRIES: readonly ThelemapediaEntry[] = [
  {
    id: 'main-page',
    title: 'Main Page',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Main_Page',
    summary:
      'Thelemapedia is a collaborative online encyclopedia documenting Thelema, Aleister Crowley, ceremonial magick, and related Western esoteric traditions. Its articles gather primary text citations, historical biographies, and ritual outlines for general reference.',
    facts: [
      { label: 'Focus', value: 'Thelema, Aleister Crowley, Thoth Tarot, Hermetic Qabalah, A∴A∴ & O.T.O.' },
      { label: 'Greeting', value: '93 ("Do what thou wilt shall be the whole of the Law.")' },
      { label: 'Archive Scope', value: '36 built-in reference articles for instant offline & web lookup' },
      { label: 'Live Site', value: 'thelemapedia.org (open externally or toggle Live Site above)' }
    ],
    article: [
      'Welcome to the Toronno Built-in Thelemapedia Reference Archive. Every article in this reader has been compiled for instant, zero-latency consultation while playing — whether you are checking a Hebrew letter on the Tree of Life, confirming the date of the Cairo Working, or verifying a Thoth Tarot attribution during a Crowley Lore Check.',
      'Use the topic filter on the left to search across titles, Hebrew letters, Atu numbers, Libri titles, gematria values, and article text. For quick trivia lookups, open "The 22 Thoth Major Arcana (Atus 0–XXI)", "The 10 Sephiroth & Da\'ath", or "Sacred Numbers of Thelema".',
      'Because the external site thelemapedia.org can occasionally time out or block cross-origin iframe embedding on HTTPS web hosts, this built-in archive opens by default. You can still switch to Live Web or open the source URL in a new browser tab at any time.'
    ],
    seeAlso: ['thelema', 'aleister-crowley', 'thoth-trumps-table', 'sephiroth-table', 'abrahadabra-and-numbers']
  },
  {
    id: 'thelema',
    title: 'Thelema',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Thelema',
    summary:
      'Thelema is a religious and philosophical system formulated by Aleister Crowley in 1904 after the reception of The Book of the Law. Its core maxim states that each person has a distinct True Will guided by the principle of love under will.',
    facts: [
      { label: 'Etymology', value: 'Koine Greek θέλημα (thelema) — "Will"' },
      { label: 'Gematria (Isopsephy)', value: '93 (identical to Agape, ἀγάπη, "Love")' },
      { label: 'Central Law', value: '"Do what thou wilt shall be the whole of the Law." (AL I:40)' },
      { label: 'Correlative Maxim', value: '"Love is the law, love under will." (AL I:57)' },
      { label: 'Literary Precursor', value: 'François Rabelais, Abbey of Thélème in Gargantua (1534)' }
    ],
    article: [
      'Thelema is a religious, mystical, and ethical philosophy inaugurated in April 1904 when Aleister Crowley transcribed Liber AL vel Legis (The Book of the Law) in Cairo, Egypt. The Greek noun thelema ("will") was previously used in early Christian scripture and famously adopted by François Rabelais for his Renaissance utopian "Abbey of Thélème," whose sole rule was "Fay ce que vouldras" ("Do what thou wilt").',
      'Crowley stressed that "Do what thou wilt" does not mean reckless whim or indulgence. Rather, every individual is a unique "star" possessing an authentic trajectory called the True Will. When each star moves in its proper orbit without interfering with others, harmony replaces coercion — summarized as "Love is the law, love under will."',
      'In Greek isopsephy, both Thelema (Θ=9 + Ε=5 + Λ=30 + Η=8 + Μ=40 + Α=1) and Agape (Α=1 + Γ=3 + Α=1 + Π=80 + Η=8) total 93. Thelemites therefore use "93" as shorthand for both maxims when greeting one another.'
    ],
    seeAlso: ['book-of-the-law', 'true-will', '93', 'aeons']
  },
  {
    id: 'aleister-crowley',
    title: 'Aleister Crowley',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Aleister_Crowley',
    summary:
      'Aleister Crowley (1875 to 1947) was an English occultist, writer, and mountaineer who founded Thelema and wrote extensively on ceremonial magick and yoga. He trained in the Hermetic Order of the Golden Dawn before founding the A∴A∴ and leading Ordo Templi Orientis.',
    facts: [
      { label: 'Birth / Death', value: '12 October 1875 (Royal Leamington Spa) — 1 December 1947 (Hastings)' },
      { label: 'Birth Name', value: 'Edward Alexander Crowley' },
      { label: 'Magical Mottoes', value: 'Frater Perdurabo, Master Therion (To Mega Therion, 666), Baphomet' },
      { label: 'Mountaineering', value: '1902 K2 expedition & 1905 Kangchenjunga expedition' },
      { label: 'Key Works', value: 'Liber AL vel Legis, Book 4 (Liber ABA), 777, The Book of Lies, The Book of Thoth' }
    ],
    article: [
      'Born Edward Alexander Crowley into a wealthy Plymouth Brethren family in Warwickshire, Crowley rebelled early against Victorian evangelical orthodoxy and attended Trinity College, Cambridge, where he wrote poetry, excelled at chess, and became a formidable alpine climber. He participated in early Himalayan expeditions to K2 (1902) and Kangchenjunga (1905).',
      'In November 1898 he joined the Hermetic Order of the Golden Dawn under the motto Frater Perdurabo ("I will endure to the end"), studying under Allan Bennett and Samuel Liddell MacGregor Mathers. After the schism of the Golden Dawn and travels in Mexico, Ceylon, India, and Burma — where he trained in Raja Yoga and Buddhist meditation — he received The Book of the Law in Cairo in April 1904.',
      'Crowley went on to found the A∴A∴ in 1907, publish the encyclopedic journal The Equinox (1909–1913), lead the British and later international Ordo Templi Orientis as Outer Head of the Order (O.H.O.), establish the Abbey of Thelema in Cefalù (1920–1923), and collaborate with Lady Frieda Harris on the Thoth Tarot (1938–1943). He died at Netherwood boarding house in Hastings in 1947.'
    ],
    seeAlso: ['book-of-the-law', 'boleskine-cefalu', 'aa', 'oto', 'frieda-harris']
  },
  {
    id: 'book-of-the-law',
    title: 'The Book of the Law',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/The_Book_of_the_Law',
    summary:
      'The Book of the Law (Liber AL vel Legis) is the central sacred text of Thelema, written down by Aleister Crowley in Cairo on April 8, 9, and 10, 1904. Its three chapters present the voices of Nuit, Hadit, and Ra-Hoor-Khuit and announce the Aeon of Horus.',
    facts: [
      { label: 'Formal Title', value: 'Liber AL vel Legis sub figura CCXX (220)' },
      { label: 'Manuscript Class', value: 'Class A (not to be changed so much as the style of a letter)' },
      { label: 'Dates Dictated', value: 'April 8, 9, and 10, 1904 (noon to 1:00 PM each day, Cairo)' },
      { label: 'Purported Speaker', value: 'Aiwass, minister of Hoor-paar-kraat' },
      { label: 'Three Chapters', value: 'Ch. I: Nuit (66 vv.) · Ch. II: Hadit (79 vv.) · Ch. III: Ra-Hoor-Khuit (75 vv.)' }
    ],
    article: [
      'Liber AL vel Legis — commonly called The Book of the Law — is a 220-verse prose-poem received by Aleister Crowley over three consecutive one-hour sessions from noon to 1:00 PM on April 8, 9, and 10, 1904 in Cairo, Egypt. His wife Rose Edith Kelly had previously entered trances announcing "They are waiting for you" and identified Horus on the wooden funerary Stele of Ankh-af-na-khonsu (exhibit 666 at the Boulak Museum).',
      'Crowley described hearing a disembodied voice behind his left shoulder belonging to Aiwass, "the minister of Hoor-paar-kraat." Chapter I is spoken by Nuit (infinite space), Chapter II by Hadit (the infinitely small point of perspective), and Chapter III by Ra-Hoor-Khuit (the active solar child of the new Aeon).',
      'The original handwritten manuscript is classified as Liber XXXI; the published text is Liber CCXX. Because the book forbids unauthorized commentary ("The study of this Book is forbidden. It is wise to destroy this copy after the first reading"), Crowley appended the terse Tunis Comment urging each reader to interpret the text directly.'
    ],
    seeAlso: ['liber-al-chapters', 'nuit', 'hadit', 'ra-hoor-khuit', 'tzaddi-and-he']
  },
  {
    id: 'liber-al-chapters',
    title: 'Cairo Working & Stele of Revealing',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Stele_of_Revealing',
    summary:
      'The Stele of Ankh-af-na-khonsu (Stele 666) is a 26th-Dynasty Egyptian wooden funerary tablet from Thebes that catalyzed the April 1904 Cairo Working and the dictation of The Book of the Law.',
    facts: [
      { label: 'Museum Catalogue', value: 'Boulak / Egyptian Museum Cairo, Exhibit #666 (JE 11859 / A 9422)' },
      { label: 'Historical Owner', value: 'Ankh-af-na-khonsu, Priest of Montu at Thebes (c. 680–670 BCE)' },
      { label: 'Depicted Deities', value: 'Nuit overarching the Winged Disk (Behdety / Hadit) and enthroned Ra-Hoor-Khuit' },
      { label: 'Catalyst', value: 'Rose Edith Kelly (Ouarda the Seer), March–April 1904' },
      { label: 'Paraphrase', value: 'Crowley versified Egyptologists\' translations directly into Chapter III' }
    ],
    article: [
      'In March 1904, while honeymooning in Cairo, Rose Kelly surprised Crowley — who knew she had no occult training — by declaring that Horus awaited him. Testing her at the Boulak Museum, Crowley watched her walk past prominent statues directly to a small painted sycamore-wood funerary stele bearing the catalogue number 666.',
      'The stele belonged to Ankh-af-na-khonsu, a priest of Montu during Egypt\'s 26th Dynasty. Its upper register shows the star-spangled sky goddess Nut arching over the winged solar disk of Horus of Behdet (Hadit) and the falcon-headed sun god Ra-Hoor-Khuit receiving offerings from the priest.',
      'Crowley commissioned Egyptologists Battiscombe Gunn and Émile Brugsch to translate the hieroglyphs, then rendered the invocations into verse inside Chapter III of The Book of the Law ("Unity uttermost showed! I adore the might of Thy breath...").'
    ],
    seeAlso: ['book-of-the-law', 'nuit', 'hadit', 'ra-hoor-khuit']
  },
  {
    id: 'true-will',
    title: 'True Will',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/True_Will',
    summary:
      "True Will denotes an individual's authentic nature and proper course of action in harmony with the cosmos, distinct from passing desires or external compulsion. Discovering and executing True Will is the central ethical and spiritual objective of Thelema.",
    facts: [
      { label: 'Distinction', value: 'True Will (cosmic orbit / vocation) vs. egoic whim or social conditioning' },
      { label: 'Key Quote', value: '"Every man and every woman is a star." (AL I:3)' },
      { label: 'Related Attainment', value: 'Knowledge and Conversation of the Holy Guardian Angel (Tiphareth)' },
      { label: 'Key Essay', value: 'Liber II: The Message of the Master Therion (1919)' }
    ],
    article: [
      'In Thelemic philosophy, True Will is not stubborn obstinacy or the gratification of random appetites. Crowley likened each person to a celestial body moving along an intrinsic gravitational orbit: a star does not "try" to argue with another star\'s path, nor does it abandon its own course.',
      'In Liber II (The Message of the Master Therion), Crowley defines True Will simply: "You have no right but to do your will. Do that, and no other shall say nay. For pure will, unassuaged of purpose, delivered from the lust of result, is every way perfect."',
      'Discovering one\'s True Will requires stripping away inherited guilt, vanity, and distraction through self-observation, yoga, and ceremonial magick — culminating in the Knowledge and Conversation of the Holy Guardian Angel.'
    ],
    seeAlso: ['thelema', 'holy-guardian-angel', 'great-work']
  },
  {
    id: 'nuit',
    title: 'Nuit',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Nuit',
    summary:
      'Nuit is the Thelemic sky goddess adapted from the ancient Egyptian deity Nut, representing infinite space and the sum of all possibilities. She speaks the first chapter of The Book of the Law, declaring that every man and every woman is a star.',
    facts: [
      { label: 'Egyptian Origin', value: 'Nut, goddess of the star-vaulted night sky' },
      { label: 'Book of the Law', value: 'Speaker of Chapter I (66 verses)' },
      { label: 'Symbolic Value', value: '0 (Zero / Infinite Space / All Possibilities)' },
      { label: 'Key Formula', value: '"None, breathed the light, faint & faery, of the stars, and two." (0 = 2)' }
    ],
    article: [
      'Nuit (pronounced "Noo-eet") represents infinite extension, the circumference of all possible experience, and the loving matrix in which every individual consciousness moves. On the Stele of Revealing she arches naked across the night sky, speckled with stars.',
      'In Chapter I of The Book of the Law, Nuit proclaims the foundational formulas of Thelema: "Every man and every woman is a star," "Do what thou wilt shall be the whole of the Law," and "Love is the law, love under will."',
      'Philosophically, Nuit is paired with Hadit as the poles of non-dual unity (0 = 2): she is the infinite circle whose circumference is nowhere, while Hadit is the point at the center of every star.'
    ],
    seeAlso: ['hadit', 'ra-hoor-khuit', 'book-of-the-law', 'babalon']
  },
  {
    id: 'hadit',
    title: 'Hadit',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Hadit',
    summary:
      'Hadit is the complementary cosmic principle to Nuit, depicted as an infinitely small point of consciousness, motion, and experience at the center of every star. He speaks the second chapter of The Book of the Law, derived from the Egyptian winged solar disk Behdety.',
    facts: [
      { label: 'Egyptian Origin', value: 'Horus of Behdet (Behdety), the Winged Solar Disk' },
      { label: 'Book of the Law', value: 'Speaker of Chapter II (79 verses)' },
      { label: 'Symbolic Role', value: 'The unextended point of consciousness, flame, and motion ("the axle of the wheel")' },
      { label: 'Key Quote', value: '"I am the flame that burns in every heart of man, and in the core of every star." (AL II:6)' }
    ],
    article: [
      'Hadit is the eternal complement of Nuit: whereas Nuit is infinite space and potentiality, Hadit is the infinitely concentrated point of perspective, energy, and experience that animates every being from within. He cannot be perceived as an external object because he IS the perceiver.',
      'Speaking Chapter II of The Book of the Law, Hadit rejects melancholy, guilt, and victimhood: "Remember all ye that existence is pure joy; that all the sorrows are but as shadows; they pass & are done; but there is that which remains."',
      'Together, Nuit (the limitless field) and Hadit (the secret center) unite in every act of conscious experience, producing their active offspring Ra-Hoor-Khuit.'
    ],
    seeAlso: ['nuit', 'ra-hoor-khuit', 'book-of-the-law']
  },
  {
    id: 'ra-hoor-khuit',
    title: 'Ra-Hoor-Khuit',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Ra-Hoor-Khuit',
    summary:
      'Ra-Hoor-Khuit is the active, crowned, and conquering form of Horus who presides over the present Aeon in Thelemic cosmology. He speaks the third chapter of The Book of the Law and is paired with his silent twin Hoor-paar-kraat.',
    facts: [
      { label: 'Egyptian Origin', value: 'Ra-Horakhty ("Ra-Horus of the Two Horizons")' },
      { label: 'Book of the Law', value: 'Speaker of Chapter III (75 verses)' },
      { label: 'Twin Form', value: 'Hoor-paar-kraat (Harpocrates), Lord of Silence' },
      { label: 'Combined Form', value: 'Heru-ra-ha (active Ra-Hoor-Khuit + passive Hoor-paar-kraat)' },
      { label: 'Tarot Card', value: 'Atu XX: The Aeon (Fire / Shin)' }
    ],
    article: [
      'Ra-Hoor-Khuit is the third deity of the Thelemic triad and the reigning Lord of the Aeon of Horus, inaugurated in 1904. Depicted as a hawk-headed enthroned solar deity holding the Phoenix Wand, he embodies solar force, sovereignty, and decisive action.',
      'He is the active half of the dual god Heru-ra-ha, balanced by his silent infant twin Hoor-paar-kraat (Harpocrates, depicted with finger to lips, standing on crocodiles). In Thelemic ritual — notably Liber Resh and Liber XLIV (The Mass of the Phoenix) — Ra-Hoor-Khuit is invoked as the radiant child of Nuit and Hadit.',
      'In Atu XX (The Aeon) of the Thoth Tarot, Ra-Hoor-Khuit sits enthroned while Hoor-paar-kraat overlays him as the transparent child emerging into the new epoch.'
    ],
    seeAlso: ['aeons', 'nuit', 'hadit', 'liber-xliv', 'thoth-trumps-table']
  },
  {
    id: 'aeons',
    title: 'The Three Aeons',
    category: 'Core',
    url: 'https://thelemapedia.org/index.php/Aeon',
    summary:
      'Crowley divided human spiritual history into three successive cosmic epochs (Aeons): the Aeon of Isis (Mother), the Aeon of Osiris (Dying Father), and the Aeon of Horus (Crowned and Conquering Child), which began at the 1904 Equinox of the Gods.',
    facts: [
      { label: 'Aeon of Isis', value: 'Prehistoric matriarchal nature worship; magical formula: direct growth & fertility' },
      { label: 'Aeon of Osiris', value: 'Classical & medieval era (c. 500 BCE–1904 CE); formula: IAO (suffering, death & resurrection)' },
      { label: 'Aeon of Horus', value: 'Inaugurated March 20, 1904; formula: ABRAHADABRA & 93 (self-sovereignty & True Will)' },
      { label: 'Duration', value: 'Approximately 2,000 years per Aeon (linked to precession of the equinoxes)' }
    ],
    article: [
      'According to Thelemic historiography, humanity evolves through great ~2,000-year spiritual cycles called Aeons, each defined by a dominant metaphor of the cosmos and a corresponding magical formula.',
      'The Aeon of Isis revered the Earth Mother and natural abundance; the Aeon of Osiris centered on paternal authority, sacrifice, sin, and the slain-and-risen god (exemplified by the formula IAO).',
      'With the Equinox of the Gods in March–April 1904, the Aeon of Horus — the Crowned and Conquering Child — dawned. Its emblem is no longer the cross of suffering, but the heliocentric solar star: each individual realizes sovereignty and direct union with the divine through True Will.'
    ],
    seeAlso: ['ra-hoor-khuit', 'book-of-the-law', '418']
  },
  {
    id: 'thoth-tarot',
    title: 'Thoth Tarot',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Thoth_Tarot',
    summary:
      "The Thoth Tarot is a deck of 78 cards designed by Aleister Crowley and painted by Lady Frieda Harris between 1938 and 1943. Its imagery combines Hermetic Qabalah, astrology, alchemy, and Egyptian symbolism, accompanied by Crowley's commentary in The Book of Thoth.",
    facts: [
      { label: 'Creators', value: 'Aleister Crowley (design/text) & Lady Frieda Harris (watercolour paintings)' },
      { label: 'Painted', value: '1938–1943 (originally planned as 3 months; took 5 years)' },
      { label: 'Companion Text', value: 'The Book of Thoth (Liber LXXVIII), first published 1944 (200 copies)' },
      { label: 'Renamed Trumps', value: 'VIII Adjustment, XI Lust, XIV Art, XX The Aeon, XXI The Universe' },
      { label: 'Renamed Courts', value: 'Knight (Fire/King), Queen (Water), Prince (Air/Knight), Princess (Earth/Page)' }
    ],
    article: [
      'The Thoth Tarot is one of the most intricate esoteric Tarot decks ever created. Rather than reusing medieval woodcuts, Crowley directed painter Lady Frieda Harris to infuse every card with Hermetic Qabalah, Golden Dawn decan astrology, alchemy, Egyptian iconography, and projective synthetic geometry.',
      'Crowley renamed several Major Arcana ("Atus") to match the Aeon of Horus: Justice became Adjustment (VIII), Strength became Lust (XI), Temperance became Art (XIV), Judgement became The Aeon (XX), and The World became The Universe (XXI). He also swapped the Hebrew letters Heh and Tzaddi between The Emperor (IV) and The Star (XVII) in accordance with Liber AL I:57.',
      'The Minor Arcana were likewise transformed: Pentacles became Disks, and the Court Cards were reorganized into Knight (mounted fiery Father), Queen (enthroned watery Mother), Prince (charioted airy Son), and Princess (earthly Daughter).'
    ],
    seeAlso: ['thoth-trumps-table', 'tzaddi-and-he', 'minor-arcana-suits', 'frieda-harris']
  },
  {
    id: 'thoth-trumps-table',
    title: 'The 22 Thoth Major Arcana (Atus 0–XXI)',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Book_of_Thoth',
    summary:
      'Complete reference table of all 22 Thoth Tarot Trumps (Atus 0 through XXI), showing each Thoth title, Hebrew letter, Qabalistic path number (11–32), and elemental or astrological attribution.',
    facts: [
      { label: '0–V', value: '0 Fool (Aleph/Air) · I Magus (Beth/Mercury) · II Priestess (Gimel/Moon) · III Empress (Daleth/Venus) · IV Emperor (Tzaddi/Aries) · V Hierophant (Vau/Taurus)' },
      { label: 'VI–XI', value: 'VI Lovers (Zain/Gemini) · VII Chariot (Cheth/Cancer) · VIII Adjustment (Lamed/Libra) · IX Hermit (Yod/Virgo) · X Fortune (Kaph/Jupiter) · XI Lust (Teth/Leo)' },
      { label: 'XII–XVI', value: 'XII Hanged Man (Mem/Water) · XIII Death (Nun/Scorpio) · XIV Art (Samekh/Sagittarius) · XV Devil (Ayin/Capricorn) · XVI Tower (Peh/Mars)' },
      { label: 'XVII–XXI', value: 'XVII Star (Heh/Aquarius) · XVIII Moon (Qoph/Pisces) · XIX Sun (Resh/Sun) · XX Aeon (Shin/Fire) · XXI Universe (Tau/Saturn & Earth)' }
    ],
    article: [
      'In Crowley\'s Book of Thoth and Liber 777, the 22 Major Arcana ("Atus" — Egyptian for "houses" or "keys") map directly onto the 22 letters of the Hebrew alphabet and the 22 connecting paths of the Qabalistic Tree of Life (numbered Paths 11 through 32).',
      'Notice the critical Thoth distinctions tested frequently in Crowley scholarship: VIII is Adjustment (Lamed, Libra — Ma\'at\'s feather balancing the sword), XI is Lust (Teth, Leo — Babalon riding the seven-headed Beast), XIV is Art (Samekh, Sagittarius — alchemical Solve et Coagula), XX is The Aeon (Shin, Fire — Ra-Hoor-Khuit), and XXI is The Universe (Tau, Saturn & Earth).',
      'Also note two famous iconography details: in VII The Chariot (Cheth = 418, Cancer), the Charioteer holds NO reins (the four Kerubic sphinxes pull in accord with his Will); and because of the double loop of Liber AL I:57 ("Tzaddi is not the Star"), IV The Emperor carries Tzaddi (Aries) while XVII The Star carries Heh (Aquarius).'
    ],
    seeAlso: ['thoth-tarot', 'tzaddi-and-he', 'sephiroth-table', 'liber-777']
  },
  {
    id: 'tzaddi-and-he',
    title: 'The Star & Emperor Swap (Tzaddi is not the Star)',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/The_Star',
    summary:
      'In Liber AL I:57, Nuit declares "Tzaddi is not the Star." Crowley solved this riddle in The Book of Thoth by swapping the Hebrew letters Tzaddi and Heh between Atu IV (The Emperor) and Atu XVII (The Star).',
    facts: [
      { label: 'Scriptural Verse', value: '"All these old letters of my Book are aright; but צ [Tzaddi] is not the Star." (AL I:57)' },
      { label: 'Golden Dawn Old Order', value: 'Emperor = Heh (Aries); Star = Tzaddi (Aquarius)' },
      { label: 'Crowley Thoth Swap', value: 'IV The Emperor = Tzaddi (Aries); XVII The Star = Heh (Aquarius)' },
      { label: 'Geometric Proof', value: 'Forms a symmetrical figure-eight double loop on the zodiacal Tree of Life' }
    ],
    article: [
      'For decades after receiving The Book of the Law in 1904, Crowley puzzled over Chapter I, verse 57: "All these old letters of my Book are aright; but צ is not the Star." In the Hermetic Order of the Golden Dawn\'s traditional attributions, Tzaddi (צ) belonged to Atu XVII (The Star / Aquarius) and Heh (ה) belonged to Atu IV (The Emperor / Aries).',
      'While preparing The Book of Thoth, Crowley realized that exchanging Tzaddi and Heh creates a clean symmetry: Heh ("Window", the letter of the Great Mother and Nuit) belongs to The Star (XVII), while Tzaddi ("Fish-hook", cognate with Caesar/Tsar) belongs to The Emperor (IV).',
      'Crucially, the zodiacal signs did NOT move: The Emperor remains Aries and The Star remains Aquarius — only their Hebrew letters traded places, creating a symmetrical double-loop counterbalance with the earlier swap of VIII Adjustment (Libra) and XI Lust (Leo).'
    ],
    seeAlso: ['thoth-trumps-table', 'thoth-tarot', 'book-of-the-law']
  },
  {
    id: 'minor-arcana-suits',
    title: 'Thoth Minor Arcana, Courts & Decans',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Minor_Arcana',
    summary:
      'The 56 Thoth Minor Arcana consist of 40 numbered "small cards" (Aces through Tens, mapped to the 10 Sephiroth and 36 zodiacal decans) and 16 Court Cards (Knight, Queen, Prince, Princess across the four elements).',
    facts: [
      { label: 'Four Suits', value: 'Wands (Fire/Atziluth) · Cups (Water/Briah) · Swords (Air/Yetzirah) · Disks (Earth/Assiah)' },
      { label: 'Court Hierarchy', value: 'Knight (Yod/Fire) · Queen (Heh/Water) · Prince (Vau/Air) · Princess (Heh final/Earth)' },
      { label: 'Small Cards (2–10)', value: '36 cards corresponding to the 36 zodiacal decans (10° segments of the zodiac)' },
      { label: 'Aces', value: 'Roots of the four elemental forces in Kether (1)' }
    ],
    article: [
      'Unlike the Rider-Waite-Smith deck, Crowley\'s Thoth Minor Arcana do not show theatrical genre scenes; instead, every numbered card bears an evocative single-word title (such as 2 of Wands "Dominion", 6 of Cups "Pleasure", 9 of Swords "Cruelty", 10 of Disks "Wealth") and displays exact planetary and zodiacal glyphs.',
      'Cards 2 through 10 across the four suits total 36 cards — one for each 10-degree decan of the 360-degree zodiac. Their meanings arise from combining the Sephirah (2 Chokmah through 10 Malkuth) with the planet ruling that decan.',
      'For the 16 Court Cards, Crowley replaced the traditional King/Queen/Knight/Page with Knight (Fire of the suit, mounted), Queen (Water, enthroned), Prince (Air, in a chariot), and Princess (Earth, standing), matching the four letters of Tetragrammaton (YHVH).'
    ],
    seeAlso: ['thoth-tarot', 'sephiroth-table', 'qabalah']
  },
  {
    id: 'frieda-harris',
    title: 'Lady Frieda Harris & The Book of Thoth',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Frieda_Harris',
    summary:
      'Lady Marguerite Frieda Harris (1877–1962) was an English artist, student of Rudolf Steiner\'s projective synthetic geometry, and painter of the 78 watercolour originals of the Thoth Tarot.',
    facts: [
      { label: 'Lifespan', value: '1877–1962 (born Marguerite Frieda Bloxam; married Sir Percy Harris)' },
      { label: 'Artistic Method', value: 'Watercolour & tempera built on projective synthetic geometry' },
      { label: 'Original Cards', value: 'Painted 1938–1943 (including three distinct versions of Atu I The Magus)' },
      { label: 'Publication', value: 'Book of Thoth (1944, 200 copies); full colour deck printed posthumously in 1969' }
    ],
    article: [
      'Introduced to Aleister Crowley in 1937 by playwright Clifford Bax, Lady Frieda Harris originally intended to modernize the medieval Tarot in a few months. Instead, she devoted five intensive years (1938–1943) to painting the 78 cards — often repainting a card half a dozen times until Crowley approved every glyph and proportion.',
      'Harris supported Crowley financially during World War II and exhibited her paintings in London (notably at the Berkeley Galleries in 1942). Neither she nor Crowley lived to see a mass-produced colour printing of the deck, which finally appeared in 1969.',
      'She bequeathed the original paintings to the Warburg Institute in London, where they remain preserved today.'
    ],
    seeAlso: ['thoth-tarot', 'aleister-crowley']
  },
  {
    id: 'qabalah',
    title: 'Qabalah',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Qabalah',
    summary:
      'Hermetic Qabalah adapts medieval Jewish Kabbalah into a symbolic framework used across Western ceremonial magick to classify deities, elements, planets, and states of consciousness. Crowley treated Qabalistic tables as a practical filing system for comparing religious and mystical traditions.',
    facts: [
      { label: 'Spelling Convention', value: 'Kabbalah (Jewish), Cabala (Christian), Qabalah (Hermetic/Thelemic)' },
      { label: 'Core Diagram', value: 'The Tree of Life (Otz Chiim): 10 Sephiroth + 22 Paths = 32 Paths of Wisdom' },
      { label: 'Four Worlds', value: 'Atziluth (Archetypal), Briah (Creative), Yetzirah (Formative), Assiah (Material)' },
      { label: 'Three Pillars', value: 'Severity (Left), Mildness/Equilibrium (Center), Mercy (Right)' }
    ],
    article: [
      'Hermetic Qabalah serves as the Rosetta Stone of Western ceremonial magick. Inherited from Renaissance syncretism and systematized by the Hermetic Order of the Golden Dawn, it maps gods, colours, Tarot cards, perfumes, plants, and psychic states onto a single 32-fold architecture.',
      'In Crowley\'s view (outlined in Liber 777 and Magick in Theory and Practice), Qabalah is less a rigid dogma than a universal filing cabinet: once a student learns the 10 Sephiroth and 22 Hebrew letters, any myth or meditative state can be cross-referenced cleanly.',
      'Above the Tree lie the Three Veils of Negative Existence: Ain (Nothing), Ain Soph (Limitless), and Ain Soph Aur (Limitless Light), from which Kether (the Crown) condenses.'
    ],
    seeAlso: ['tree-of-life', 'sephiroth-table', 'gematria', 'liber-777']
  },
  {
    id: 'tree-of-life',
    title: 'Tree of Life',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Tree_of_Life',
    summary:
      'The Tree of Life is a diagram of 10 numbered spheres called Sephiroth connected by 22 paths corresponding to the Hebrew alphabet and the Major Arcana of the Tarot. In Thelemic study it maps the structure of creation, the human psyche, and the grades of initiation.',
    facts: [
      { label: 'Hebrew Name', value: 'Etz Chaim / Otz Chiim (עץ חיים)' },
      { label: 'Structure', value: '10 Sephiroth (1–10) + 22 Paths (11–32) = 32 Paths of Wisdom' },
      { label: 'Two Great Veils', value: 'Veil of Paroketh (below Tiphareth) & The Abyss (below the Supernal Triad)' },
      { label: 'Hidden Sphere', value: 'Da\'ath ("Knowledge"), dwelling in the Abyss beneath Kether' }
    ],
    article: [
      'The Qabalistic Tree of Life arranges ten emanations (Sephiroth) along three vertical pillars: the Pillar of Severity on the left (Binah, Geburah, Hod), the Pillar of Mercy on the right (Chokmah, Chesed, Netzach), and the central Pillar of Equilibrium (Kether, Tiphareth, Yesod, Malkuth).',
      'Two major thresholds divide the Tree. First, the Veil of Paroketh separates the lower personality (Malkuth, Yesod, Hod, Netzach) from solar consciousness in Tiphareth (the seat of the Holy Guardian Angel). Higher still lies the Great Abyss — guarded by Choronzon — separating the ethical triad (Chesed, Geburah, Tiphareth) from the Supernal Triad (Kether, Chokmah, Binah).',
      'In Toronno Trumping, collecting all 22 Major Arcana awakens the entire Tree of Life in Queen\'s Park.'
    ],
    seeAlso: ['sephiroth-table', 'qabalah', 'thoth-trumps-table', 'thirty-aethyrs']
  },
  {
    id: 'sephiroth-table',
    title: "The 10 Sephiroth, Da'ath & A∴A∴ Grades",
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Sephiroth',
    summary:
      'Quick-reference table of the 10 Sephiroth (Kether through Malkuth), the hidden sphere Da\'ath in the Abyss, their planetary attributions, and the corresponding A∴A∴ initiatory grades.',
    facts: [
      { label: '1 Kether (Crown)', value: 'Primum Mobile · Grade 10°=1□ Ipsissimus' },
      { label: '2 Chokmah (Wisdom)', value: 'Zodiac / Sphere of Fixed Stars · Grade 9°=2□ Magus' },
      { label: '3 Binah (Understanding)', value: 'Saturn (Babalon) · Grade 8°=3□ Magister Templi' },
      { label: 'Da\'ath (Knowledge)', value: 'False/Hidden Sephirah in the Abyss (Babe of the Abyss)' },
      { label: '4 Chesed & 5 Geburah', value: '4 Chesed = Mercy (Jupiter, 7°=4□ Adeptus Exemptus) · 5 Geburah = Severity (Mars, 6°=5□ Adeptus Major)' },
      { label: '6 Tiphareth (Beauty)', value: 'Sun (Holy Guardian Angel) · Grade 5°=6□ Adeptus Minor' },
      { label: '7 Netzach & 8 Hod', value: '7 Netzach = Victory (Venus, 4°=7□ Philosophus) · 8 Hod = Splendour (Mercury, 3°=8□ Practicus)' },
      { label: '9 Yesod & 10 Malkuth', value: '9 Yesod = Foundation (Moon, 2°=9□ Zelator) · 10 Malkuth = Kingdom (Earth, 1°=10□ Neophyte; 0°=0□ Probationer)' }
    ],
    article: [
      'Each of the ten Sephiroth represents both a cosmic emanation and a grade of attainment in the A∴A∴ system. Notice how the grade numerals mirror the Tree: Malkuth is 1°=10□ (lowest on the ascending scale, 10th on the descending scale), ascending to Tiphareth at 5°=6□ (where the aspirant attains Knowledge and Conversation of the Holy Guardian Angel) and Kether at 10°=1□ (Ipsissimus).',
      'Between the Supernal Triad (1–3) and the lower seven Sephiroth yawns the Abyss, where Da\'ath ("Knowledge") appears and vanishes. To become a Magister Templi (8°=3□), the adept must cross the Abyss by surrendering all ego into the Cup of Babalon, facing the demon of dispersion, Choronzon.'
    ],
    seeAlso: ['tree-of-life', 'aa', 'babalon', 'thirty-aethyrs']
  },
  {
    id: 'gematria',
    title: 'Gematria',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Gematria',
    summary:
      'Gematria is a hermeneutic method that assigns numerical values to Hebrew and Greek letters to identify conceptual links between words sharing the same sum. Thelemic authors use it to analyze passages in The Book of the Law and to relate key terms such as Thelema and Agape.',
    facts: [
      { label: 'Hebrew Units (1–9)', value: 'Aleph=1, Beth=2, Gimel=3, Daleth=4, Heh=5, Vau=6, Zain=7, Cheth=8, Teth=9' },
      { label: 'Hebrew Tens (10–90)', value: 'Yod=10, Kaph=20, Lamed=30, Mem=40, Nun=50, Samekh=60, Ayin=70, Peh=80, Tzaddi=90' },
      { label: 'Hebrew Hundreds', value: 'Qoph=100, Resh=200, Shin=300, Tau=400' },
      { label: 'Key Dictionary', value: 'Sepher Sephiroth (Liber D / 500) compiled by Crowley & Allan Bennett' }
    ],
    article: [
      'Gematria (and its Greek counterpart, isopsephy) treats every letter as simultaneously a sound, a glyph, and an integer. Two words or phrases summing to the same number are examined for hidden symbolic resonance.',
      'Crowley used gematria extensively across his commentaries on The Book of the Law and published Sepher Sephiroth (Liber D) as a numbered dictionary of Hebrew equivalents. Classic Thelemic examples include 93 (Thelema = Agape = Aiwass in Hebrew spelling), 418 (Abrahadabra = Cheth spelled in full = Boleskine), and 31 (AL = LA = Not / God).',
      'Alongside gematria stand two sister Qabalistic techniques: Notariqon (forming acronyms from initial or final letters, such as AGLA or VITRIOL) and Temurah (letter-substitution ciphers such as AIQ BKR or Atbash).'
    ],
    seeAlso: ['abrahadabra-and-numbers', '93', '418', 'qabalah']
  },
  {
    id: 'babalon',
    title: 'Babalon',
    category: 'Tarot & Qabalah',
    url: 'https://thelemapedia.org/index.php/Babalon',
    summary:
      'Babalon is the Thelemic goddess associated with the supernal Sephirah Binah, representing boundless compassion, liberation, and the cup that receives the blood of the saints. She appears prominently in The Vision and the Voice and is paired with the Great Beast.',
    facts: [
      { label: 'Gematria', value: '156 (also the value of Zion and each 12×13 Enochian Elemental Watchtower Tablet)' },
      { label: 'Sephirah', value: 'Binah (3 — Understanding / The Great Sea)' },
      { label: 'Tarot Card', value: 'Atu XI: Lust (riding the seven-headed Beast, holding the golden Grail)' },
      { label: 'Primary Texts', value: 'The Vision and the Voice (Liber 418, especially 12th & 2nd Aethyrs), Liber XV' }
    ],
    article: [
      'Babalon (spelled with an "a", not "y", to yield the gematria value 156) is the Scarlet Woman and Sacred Mother of Thelema. Reclaiming the apocalyptic imagery of Revelation from fear and shame, Crowley framed Babalon as ecstatic union, creative passion, and the fearless surrender of the ego.',
      'In The Vision and the Voice (Liber 418), the adept who crosses the Abyss must pour every drop of his individual "blood" (life-force and personal identity) into the Cup of Babalon, becoming nothing so that the City of the Pyramids may endure.',
      'On Atu XI (Lust) in the Thoth Tarot, Babalon rides astride the lion-serpent Beast in radiant joy, lifting the flaming chalice toward the sun.'
    ],
    seeAlso: ['thirty-aethyrs', 'sephiroth-table', 'thoth-trumps-table', 'abrahadabra-and-numbers']
  },
  {
    id: 'aa',
    title: 'A∴A∴',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/A.A.',
    summary:
      'A∴A∴ is a magical teaching order founded by Aleister Crowley and George Cecil Jones in 1907 to preserve the curriculum of the Golden Dawn under the Law of Thelema. Instruction takes place one to one between teacher and student across grades aligned with the Tree of Life.',
    facts: [
      { label: 'Founders', value: 'Aleister Crowley & George Cecil Jones (1907)' },
      { label: 'Motto', value: '"The Method of Science, the Aim of Religion"' },
      { label: 'Traditional Expansion', value: 'Argenteum Astrum ("Silver Star") — officially left unexpanded as A∴A∴' },
      { label: 'Structure', value: 'Three Orders: Outer (Golden Dawn), Inner (Rosae Rubeae et Aureae Crucis), Third (Silver Star)' }
    ],
    article: [
      'Founded in 1907 after the collapse of the original Hermetic Order of the Golden Dawn, the A∴A∴ reorganized Western initiatory training around disciplined personal testing and empirical record-keeping ("The Method of Science, the Aim of Religion").',
      'Unlike fraternal lodges, the A∴A∴ operates strictly on a solitary one-to-one lineage: each aspirant knows only their immediate superior and any students they personally supervise, preventing social politics from corrupting initiation.',
      'The curriculum begins with Student (reading the core mystical bibliography), advances to Probationer (0°=0°, keeping a strict magical diary for one year), and climbs the Sephiroth through Knowledge and Conversation of the Holy Guardian Angel (5°=6° Adeptus Minor) and Crossing the Abyss (8°=3° Magister Templi).'
    ],
    seeAlso: ['sephiroth-table', 'equinox-and-libri', 'holy-guardian-angel', 'oto']
  },
  {
    id: 'oto',
    title: 'O.T.O.',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Ordo_Templi_Orientis',
    summary:
      'Ordo Templi Orientis (O.T.O.) is an international fraternal and religious order reorganized by Aleister Crowley in the early twentieth century to promulgate the Law of Thelema. Its public ecclesiastical arm, Ecclesia Gnostica Catholica, celebrates the Gnostic Mass (Liber XV).',
    facts: [
      { label: 'Name', value: 'Ordo Templi Orientis ("Order of the Temple of the East")' },
      { label: 'Early Leaders', value: 'Carl Kellner, Franz Hartmann, Theodor Reuss (O.H.O.), Aleister Crowley (O.H.O. 1923–1947)' },
      { label: 'Ecclesiastical Arm', value: 'Ecclesia Gnostica Catholica (E.G.C.) — celebrates Liber XV (The Gnostic Mass)' },
      { label: 'Triads of Degrees', value: 'Man of Earth (0°–IV°), Lover (V°–VII°), Hermit (VIII°–IX°+)' }
    ],
    article: [
      'Originally conceived in German-speaking Europe around 1895–1906 by Carl Kellner and Theodor Reuss as an esoteric Masonic academy, Ordo Templi Orientis became the first major initiatory fraternity to accept the Law of Thelema when Reuss appointed Aleister Crowley head of the British section (Mysteria Mystica Maxima) in 1912.',
      'Reuss famously visited Crowley in London accusing him of publishing the supreme secret of the IX° in The Book of Lies (Chapter 36, "The Star Sapphire"). Crowley rewrote the O.T.O.\'s rituals in 1913–1919 to embody Thelemic cosmology and later succeeded Reuss as Outer Head of the Order.',
      'Whereas the A∴A∴ is solitary and instructional, the O.T.O. is fraternal and sacramental, organizing local bodies (Camps, Oases, and Lodges) and celebrating Liber XV, The Gnostic Mass.'
    ],
    seeAlso: ['liber-xv', 'book-of-lies', 'aa', 'aleister-crowley']
  },
  {
    id: 'liber-777',
    title: 'Liber 777',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Liber_777',
    summary:
      "Liber 777 is Aleister Crowley's reference book of Qabalistic correspondences, first published in 1909 and expanded posthumously as 777 and Other Qabalistic Writings. Its columns align the 32 paths of the Tree of Life with Tarot cards, astrology, deities, colors, herbs, and mineral attributes.",
    facts: [
      { label: 'Full Title', value: '777 vel Prolegomena Symbolica ad Systemam Sceptico-Mysticae Viae Explicandae' },
      { label: 'First Published', value: '1909 (London; expanded edition 1955)' },
      { label: 'Rows', value: 'The 32 Paths of Wisdom (10 Sephiroth + 22 Hebrew letters) plus sub-rows' },
      { label: 'Color Scales', value: 'King (Atziluth), Queen (Briah), Emperor (Yetzirah), Empress (Assiah)' }
    ],
    article: [
      'Liber 777 is the indispensable tabular dictionary of Hermetic Qabalah. Building on Golden Dawn correspondence tables memorized from Allan Bennett and MacGregor Mathers, Crowley added Egyptian, Hindu, Buddhist, Greek, and Norse pantheons, as well as the four Golden Dawn Color Scales.',
      'The number 777 visually represents the Flaming Sword (the Lightning Flash) descending the Tree of Life, and in Hebrew gematria equals both "Achath Ruach Elohim Chayyim" (אחת רוח אלהים חיים = 409+214+86+68 = 777, "One is the Spirit of the Living Gods") and "Olam ha-Qelippoth" (עולם הקליפות = 146+631 = 777, "World of Shells").',
      'Magicians use 777 when designing rituals so that robes, incense, weapons, god-names, and colours resonate harmoniously with the chosen Sephirah or path.'
    ],
    seeAlso: ['qabalah', 'sephiroth-table', 'thoth-trumps-table', 'equinox-and-libri']
  },
  {
    id: 'equinox-and-libri',
    title: 'The Equinox & Classes of Libri',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/The_Equinox',
    summary:
      'The Equinox (1909–1913) was the official semi-annual encyclopedia of the A∴A∴. Crowley classified all official Thelemic publications ("Libri") into five strict grades, Classes A through E.',
    facts: [
      { label: 'Class A', value: 'Holy Books received by inspiration — not a single letter may be altered (e.g. Liber AL, Liber LXV, Liber VII)' },
      { label: 'Class B', value: 'Ordinary scholarship or enlightenment (e.g. Liber 777, Book 4, Liber ABA)' },
      { label: 'Class C', value: 'Suggestive matter & literary works (e.g. Liber XXXIII, Konx Om Pax)' },
      { label: 'Class D', value: 'Official rituals & instruments (e.g. Liber O, Liber E, Liber Resh, Liber XXV)' },
      { label: 'Class E', value: 'Public announcements & broadsheets (e.g. Liber II, Liber OZ)' }
    ],
    article: [
      'Published at each Vernal and Autumnal Equinox from 1909 to 1913 in ten monumental numbers (Volume I, Nos. 1–10), The Equinox carried the subtitle "The Review of Scientific Illuminism." Its pages made previously secret Golden Dawn rituals, Enochian tables, and yoga manuals publicly accessible for the first time.',
      'To distinguish inspired scripture from practical manuals and literary parables, Crowley assigned every official "Liber" (book) both a Roman or Arabic figure and a lettered Class from A to E. Knowing the Class prevents mistaking a satirical prose poem (Class C) for an unalterable Holy Book (Class A) or a daily ritual instruction (Class D).',
      'Crowley\'s magnum opus on magical practice is Book 4 (Liber ABA), comprising Part I (Mysticism/Yoga), Part II (Magick/Elementary Theory), Part III (Magick in Theory and Practice), and Part IV (The Equinox of the Gods).'
    ],
    seeAlso: ['aa', 'book-of-the-law', 'book-of-lies', 'liber-777']
  },
  {
    id: 'holy-guardian-angel',
    title: 'Holy Guardian Angel',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Holy_Guardian_Angel',
    summary:
      "The Holy Guardian Angel (HGA) represents a magician's deepest spiritual intelligence, drawn from The Book of the Sacred Magic of Abramelin the Mage. Attaining the Knowledge and Conversation of the Holy Guardian Angel is the primary milestone of the A∴A∴ curriculum.",
    facts: [
      { label: 'Abbreviation', value: 'K&C of the HGA (Knowledge and Conversation of the Holy Guardian Angel)' },
      { label: 'Sephirah & Grade', value: 'Tiphareth (6 — Sun) · Adeptus Minor (5°=6□)' },
      { label: 'Primary Rituals', value: 'Liber Samekh (adapted from the Bornless/Headless Rite) & Abramelin Operation' },
      { label: 'Holy Book', value: 'Liber LXV (Liber Cordis Cincti Serpente — Heart Girt with a Serpent)' }
    ],
    article: [
      'Borrowed from S. L. MacGregor Mathers\'s 1898 translation of The Book of the Sacred Magic of Abramelin the Mage, the Holy Guardian Angel is described by Crowley both as an objective spiritual intelligence and as the magician\'s own Silent Self beyond ego.',
      'Crowley insisted that achieving Knowledge and Conversation of the HGA is the single most important task in magick ("the next step" for every aspirant), because until one aligns with the Angel in Tiphareth, one cannot know one\'s True Will with certainty.',
      'To aid aspirants who could not perform the traditional six-month Abramelin retirement, Crowley composed Liber Samekh, an intensive daily invocation built around the Greco-Egyptian "Bornless One" ("Stele of Jeu") ritual.'
    ],
    seeAlso: ['true-will', 'boleskine-cefalu', 'sephiroth-table', 'great-work']
  },
  {
    id: 'book-of-lies',
    title: 'The Book of Lies',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/The_Book_of_Lies',
    summary:
      'The Book of Lies (Liber CCCXXXIII) is a 1913 collection of 93 brief prose poems, riddles, and rituals written by Aleister Crowley with later explanatory commentary. Its chapters address Qabalah, mysticism, and O.T.O. symbolism through paradox and wordplay.',
    facts: [
      { label: 'Liber Number', value: 'Liber CCCXXXIII (333 — the number of Choronzon)' },
      { label: 'Structure', value: '91 numbered chapters (1–91) plus Chapter 0 (92 total; Crowley counts 93 via the "?" and "!" pages)' },
      { label: 'Famous Chapters', value: 'Ch. 14 ("Onion-Peelings"), Ch. 25 ("The Star Ruby"), Ch. 36 ("The Star Sapphire"), Ch. 44 ("The Mass of the Phoenix")' },
      { label: 'Sub-Title', value: '"Which is also falsely called Breaks: The Wanderings or Falsifications of the One Thought of Frater Perdurabo"' }
    ],
    article: [
      'First published in 1913 (and reissued in 1952 with Crowley\'s wry line-by-line commentary written around 1921), The Book of Lies is Crowley\'s most playful, Zen-like, and densely punning work. Its 93 brief chapters deliberately dissolve conceptual certainty so the reader glimpses truth beyond dualistic language.',
      'Several major Thelemic rituals first appeared directly inside its chapters: Chapter 25 contains The Star Ruby (Liber XXV), Chapter 36 contains The Star Sapphire (Liber XXXVI), and Chapter 44 contains The Mass of the Phoenix (Liber XLIV).',
      'Its Liber number, 333, is the gematria of Choronzon — signalling that every verbal statement about absolute truth is necessarily a partial "lie" or distortion.'
    ],
    seeAlso: ['star-ruby', 'liber-xliv', 'oto', 'thirty-aethyrs']
  },
  {
    id: 'boleskine-cefalu',
    title: 'Boleskine House & Abbey of Thelema',
    category: 'Orders & Libri',
    url: 'https://thelemapedia.org/index.php/Boleskine_House',
    summary:
      'Boleskine House on Loch Ness (Scotland) and the Abbey of Thelema in Cefalù (Sicily) were the two most famous physical residences where Crowley conducted major ceremonial operations and communal experiments.',
    facts: [
      { label: 'Boleskine House', value: 'South shore of Loch Ness, Scotland (owned 1899–1913; gematria = 418)' },
      { label: 'Boleskine Purpose', value: 'Purchased for the 6-month Abramelin Operation; serves as Thelemic Kiblah (orientation point)' },
      { label: 'Abbey of Thelema', value: 'Villa Santa Barbara, Cefalù, Sicily (1920–1923)' },
      { label: 'Cefalù Expulsion', value: 'Mussolini\'s government expelled Crowley in April 1923 after Raoul Loveday\'s death' }
    ],
    article: [
      'In 1899 Crowley bought Boleskine House beside Loch Ness because it matched the exact architectural requirements of the Abramelin grimoire: an isolated lodge with a door opening onto a terrace facing north and covered with fine river sand. Though Crowley left for Paris in 1900 to assist Mathers during the Golden Dawn revolt before finishing the Abramelin rite, Boleskine became the ritual Kiblah (direction faced during Liber Resh and the Gnostic Mass) — and was later famously owned by Led Zeppelin guitarist Jimmy Page.',
      'In 1920 Crowley rented a rustic villa in Cefalù, Sicily, naming it the Abbey of Thelema after Rabelais\'s Gargantua. There he lived with Leah Hirsig, Ninette Shumway, and visiting students, painting bold murals in the Chambre des Cauchemars and practicing daily solar adorations and yoga.',
      'Following the death of 23-year-old Oxford student Raoul Loveday from enteric fever (after drinking contaminated spring water) and sensationalist British tabloid coverage, Benito Mussolini\'s newly installed government ordered Crowley expelled from Italy in April 1923.'
    ],
    seeAlso: ['aleister-crowley', 'holy-guardian-angel', 'liber-resch', '418']
  },
  {
    id: 'magick',
    title: 'Magick',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Magick',
    summary:
      'Crowley defined Magick as the Science and Art of causing Change to occur in conformity with Will, adding the terminal k to distinguish spiritual practice from stage illusion. The discipline spans ceremonial ritual, meditation, pranayama, divination, and disciplined daily conduct.',
    facts: [
      { label: 'Definition', value: '"The Science and Art of causing Change to occur in conformity with Will." (Book 4)' },
      { label: 'Why the "k"?', value: 'Distinguishes authentic esoteric practice from stage conjuring; K = Kaph (20) / Kteis' },
      { label: 'Four Elemental Weapons', value: 'Wand (Will/Fire), Cup (Understanding/Water), Dagger (Reason/Air), Pantacle (Body/Earth)' },
      { label: 'Key Principle', value: 'Every intentional act is a Magical Act' }
    ],
    article: [
      'Crowley revived the archaic spelling "Magick" to separate spiritual science from parlour sleight-of-hand, and also because the letter K (Kaph = 20, the Wheel of Fortune and feminine creative principle) completes the word symbolically.',
      'In the introduction to Magick in Theory and Practice (Book 4, Part III), Crowley offers a deliberately broad definition: "Magick is the Science and Art of causing Change to occur in conformity with Will." Under this rule, baking bread, writing a poem, and invoking an archangel are all magical acts — the sole question is whether the act aligns with True Will.',
      'Practical training combines Eastern Raja Yoga (Asana posture, Pranayama breath control, Dharana concentration) with Western ceremonial ritual (banishing, invocation, scrying, and divination).'
    ],
    seeAlso: ['true-will', 'star-ruby', 'liber-resch', 'equinox-and-libri']
  },
  {
    id: 'star-ruby',
    title: 'The Star Ruby (Liber XXV)',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/The_Star_Ruby',
    summary:
      'The Star Ruby (Liber XXV) is a Thelemic banishing ritual written by Aleister Crowley and first published in The Book of Lies in 1913. It adapts the Golden Dawn Lesser Banishing Ritual of the Pentagram using Greek invocations, the four guardians, and the roar of Therion.',
    facts: [
      { label: 'Liber Number', value: 'Liber XXV (Chapter 25 of The Book of Lies)' },
      { label: 'Opening Cry', value: 'APO PANTOS KAKODAIMONOS ("Begone, all evil spirits!")' },
      { label: 'Four Quarter Names', value: '1913 Book of Lies: East CHAOS · North BABALON · West EROS · South PSYCHE (Revised MITP: THERION · NUIT · BABALON · HADIT)' },
      { label: 'Four Guardians', value: 'Before: Iynges · Behind: Teletarchai · Right: Synoches · Left: Daimones' },
      { label: 'Core Formula', value: 'Signs of N.O.X. (Puer, Vir, Puella, Mulier, Mater Triumphans) & Cross Qabalistic' }
    ],
    article: [
      'The Star Ruby (Liber XXV) is the primary Thelemic pentagram banishing ritual, replacing the Hebrew-Christian divine names of the Golden Dawn\'s Lesser Banishing Ritual of the Pentagram with Greek Chaldean Oracle terminology and Thelemic god-forms.',
      'Facing East, the magician cries APO PANTOS KAKODAIMONOS and performs the Greek Cross Qabalistic (touching forehead with SOI, member/phallus with O PHALLE, right shoulder with ISCHUROS, left shoulder with EUCHARISTOS, and clasping hands on the breast with IAΩ), then moves widdershins (East -> North -> West -> South) flinging pentagrams while vibrating CHAOS, BABALON, EROS, and PSYCHE (or THERION, NUIT, BABALON, and HADIT in the revised Magick in Theory and Practice text).',
      'Returning to center, the practitioner cries IO PAN with the Signs of N.O.X., extends the arms in a Tau invoking the four Chaldean guardians (Iynges, Teletarchai, Synoches, Daimones), and closes by repeating the Cross Qabalistic and ending as begun.'
    ],
    seeAlso: ['book-of-lies', 'magick', 'liber-xliv', 'liber-resch']
  },
  {
    id: 'liber-resch',
    title: 'Liber Resh vel Helios (Solar Adorations)',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Liber_Resh',
    summary:
      'Liber Resh vel Helios (Liber CC / 200) is the foundational daily Thelemic discipline: four brief solar adorations performed at dawn, noon, sunset, and midnight to align consciousness with the sun.',
    facts: [
      { label: 'Dawn (East)', value: 'Ra ("Hail unto Thee who art Ra in Thy rising...") — Fire' },
      { label: 'Noon (South)', value: 'Ahathoor (Hathor) ("...who art Ahathoor in Thy triumphing...") — Water' },
      { label: 'Sunset (West)', value: 'Tum (Atum) ("...who art Tum in Thy setting...") — Air' },
      { label: 'Midnight (North)', value: 'Khephra (Scarab) ("...who art Khephra in Thy hiding...") — Earth' },
      { label: 'Closing Stanza', value: '"Unity uttermost showed!" (from the Stele of Revealing) followed by brief meditation' }
    ],
    article: [
      'Liber Resh vel Helios (numbered CC = 200, the Hebrew value of Resh, the letter of Atu XIX The Sun) is often the very first daily ritual undertaken by students of Thelema. Four times every day — at sunrise, noon, sunset, and midnight — the practitioner faces the sun\'s actual or symbolic station and recites a four-line Egyptian adoration.',
      'Each station invokes a distinct solar aspect: Ra in the East at dawn, Ahathoor in the South at noon, Tum in the West at sunset, and Khephra in the North at midnight. After each station, the magician gives the Sign of the Grade and adopts the Sign of Silence (Hoor-paar-kraat) to enter a brief stillness.',
      'Over months, Liber Resh turns the rhythm of daylight and darkness itself into an unforced mindfulness bell.'
    ],
    seeAlso: ['ra-hoor-khuit', 'liber-al-chapters', 'magick', 'liber-xliv']
  },
  {
    id: 'liber-xliv',
    title: 'The Mass of the Phoenix (Liber XLIV)',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/The_Mass_of_the_Phoenix',
    summary:
      'Liber XLIV (The Mass of the Phoenix, Chapter 44 of The Book of Lies) is a solitary daily Eucharist of the Aeon of Horus performed at sunset with a Cake of Light, a thurible, and a burin.',
    facts: [
      { label: 'Liber Number', value: 'Liber XLIV (Chapter 44 of The Book of Lies; 44 = Dam, "Blood")' },
      { label: 'Timing', value: 'Performed daily at sunset facing Boleskine' },
      { label: 'Eucharist', value: 'Two Cakes of Light (meal, honey, oil, lees of red wine, and a drop of blood/essence)' },
      { label: 'Closing Cry', value: '"There is no grace: there is no guilt: This is the Law: DO WHAT THOU WILT!"' }
    ],
    article: [
      'The Mass of the Phoenix is Crowley\'s solitary counterpart to the public Gnostic Mass. Structured in eight dramatic stanzas, the magician faces the setting sun, invokes Ra-Hoor-Khuit as the dying-and-reborn Phoenix, burns the first Cake of Light upon glowing charcoal, and consumes the second after marking the breast with the sign of the Cross or Mark of the Beast.',
      'Its Liber number 44 is the Hebrew value of Dam (דם, "blood") and the phoenix symbolizes the daily transmutation of vitality into luminous consciousness.',
      'Crowley recommended Liber XLIV to magicians seeking a concise, self-contained daily sacrament.'
    ],
    seeAlso: ['book-of-lies', 'liber-xv', 'ra-hoor-khuit', 'boleskine-cefalu']
  },
  {
    id: 'liber-xv',
    title: 'The Gnostic Mass (Liber XV)',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Gnostic_Mass',
    summary:
      'Liber XV (Ecclesiae Gnosticae Catholicae Canon Missae) is the central public and private sacramental ceremony of Ordo Templi Orientis, written by Aleister Crowley in Moscow in 1913.',
    facts: [
      { label: 'Written', value: '1913 in Moscow (inspired by the Eastern Orthodox liturgy)' },
      { label: 'Five Officers', value: 'Priest (Lance/Solar), Priestess (Cup/Lunar), Deacon, and two Children (Positive & Negative)' },
      { label: 'Sacraments', value: 'Cup of Red Wine & Cake of Light (consumed by every communicant)' },
      { label: 'Creed', value: 'Gnostic Creed affirming Chaos, Babalon, Baphomet, and the Saints of the E.G.C.' }
    ],
    article: [
      'Composed in a single burst of inspiration in Moscow in 1913 after Crowley attended a Russian Orthodox Mass, Liber XV celebrates the mystical union of masculine and feminine principles (Hadit and Nuit, Lance and Cup) in a dramatic liturgical temple.',
      'Five officers enact the ceremony before the congregation: the Priest (wielding the Lance), the Priestess (enthroned upon the High Altar veiled until revealed), the Deacon (reading the Creed and the Collects), and two Children bearing thurible and holy water.',
      'At the climax, the Priest lowers the Lance into the Cup, consecrating the wine and Cake of Light, and each member of the congregation steps forward individually to partake, declaring: "There is no part of me that is not of the Gods."'
    ],
    seeAlso: ['oto', 'liber-xliv', 'babalon']
  },
  {
    id: 'enochian',
    title: 'Enochian Magick',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Enochian',
    summary:
      'Enochian magick derives from the angelic visions recorded in the 1580s by John Dee and Edward Kelley in England and continental Europe. Crowley incorporated the Watchtowers and the 30 Aethyrs into A∴A∴ training, publishing his own scrying record in The Vision and the Voice.',
    facts: [
      { label: 'Originators', value: 'Dr. John Dee (Elizabethan polymath) & Edward Kelley (scryer), 1582–1589' },
      { label: 'Core Components', value: '4 Elemental Watchtowers, Tablet of Union, 19 (or 48) Angelic Calls/Keys, 30 Aethyrs' },
      { label: 'Crowley\'s Record', value: 'Liber 418: The Vision and the Voice (scried in Mexico 1900 & Algeria 1909)' },
      { label: 'Enochian Chess', value: 'Four-player Rosicrucian chess game adapted from the Watchtower squares' }
    ],
    article: [
      'Between 1582 and 1589, Queen Elizabeth I\'s mathematician and astrologer Dr. John Dee conducted hundreds of scrying sessions with medium Edward Kelley, receiving a complete angelic language ("Enochian"), four monumental Elemental Watchtower tablets, and thirty concentric spiritual realms called the Aethyrs (or Aires).',
      'The Hermetic Order of the Golden Dawn wove the Watchtowers into its Second Order rituals, and Crowley elevated Enochian scrying to the summit of A∴A∴ work. Using the Nineteenth Call, he systematically explored all 30 Aethyrs from the outermost (30th, TEX) to the innermost (1st, LIL).',
      'Crowley considered Enochian the most potent and volatile ceremonial language in Western magick.'
    ],
    seeAlso: ['thirty-aethyrs', 'aa', 'babalon']
  },
  {
    id: 'thirty-aethyrs',
    title: 'The 30 Aethyrs & Choronzon',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Choronzon',
    summary:
      'In November–December 1909 in the Algerian desert, Aleister Crowley and Victor Neuburg scried the remaining 28 of the 30 Enochian Aethyrs — culminating in the confrontation with Choronzon (333) in the 10th Aethyr, ZAX.',
    facts: [
      { label: 'Record Title', value: 'Liber CDXVIII (418): The Vision and the Voice' },
      { label: 'Location & Date', value: 'Bou-Saâda & Algerian Sahara, Nov–Dec 1909 (first two scried in Mexico, 1900)' },
      { label: 'Assistant / Scribe', value: 'Victor Benjamin Neuburg (Frater Omnia Vincam)' },
      { label: '10th Aethyr (ZAX)', value: 'The Abyss, guarded by Choronzon (333), the demon of dispersion & illusion' },
      { label: 'Highest Aethyr', value: '1st Aethyr: LIL (and outermost 30th: TEX)' }
    ],
    article: [
      'Walking across the Algerian desert from Algiers to Bou-Saâda with his disciple Victor Neuburg, Crowley scried the Enochian Aethyrs in descending numerical order (28th BAG down to 1st LIL) using a great topaz set in a wooden Rose-Cross.',
      'The most famous episode occurred in the 10th Aethyr, ZAX — the Great Abyss. Crowley entered the Triangle of Art himself while Neuburg sat inside the protective Circle as scribe, invoking Choronzon (333), the howling vortex of ego-fragmentation. Choronzon spoke in shifting voices, tried to kick sand over the circle\'s boundary to break protection, and had to be banished with a dagger.',
      'Surviving ZAX opened the Supernal Aethyrs (9 through 1), revealing the doctrines of Babalon, the City of the Pyramids, and the grade of Magister Templi.'
    ],
    seeAlso: ['enochian', 'babalon', 'tree-of-life', 'book-of-lies']
  },
  {
    id: '93',
    title: '93',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/93',
    summary:
      'The number 93 is the primary numerical emblem and traditional greeting of Thelema. In Greek isopsephy, both Thelema (Will) and Agape (Love) sum to 93, linking the two central statements of The Book of the Law.',
    facts: [
      { label: 'ΘΕΛΗΜΑ (Thelema)', value: 'Θ(9) + Ε(5) + Λ(30) + Η(8) + Μ(40) + Α(1) = 93 ("Will")' },
      { label: 'ΑΓΑΠΗ (Agape)', value: 'Α(1) + Γ(3) + Α(1) + Π(80) + Η(8) = 93 ("Love")' },
      { label: 'Aiwass (Hebrew)', value: 'עיוז (Ayin 70 + Yod 10 + Vau 6 + Zain 7) = 93' },
      { label: 'Correspondence Usage', value: 'Opening "93" = Do what thou wilt; closing "93 93/93" = Love is the law, love under will' }
    ],
    article: [
      'Because Thelema (Will) and Agape (Love) both compute to 93 in Greek isopsephy, the number encapsulates the entire ethical core of Liber AL vel Legis: Will and Love are numerically identical expressions of the same cosmic force.',
      'In Hebrew gematria, 93 is also the sum of Aiwass (spelled Ayin-Yod-Vau-Zain) and MGN (Magen, "Shield"). When writing letters or greeting fellow practitioners, Thelemites open with "93" and sign off "93 93/93" (representing "Love is the law, love under will").'
    ],
    seeAlso: ['thelema', 'gematria', 'abrahadabra-and-numbers']
  },
  {
    id: '418',
    title: '418',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/418',
    summary:
      'The number 418 is the Hebrew gematria value of Abrahadabra, the Word of the Aeon of Horus named in The Book of the Law. It also equals the sum of Cheth, the Hebrew letter of the Chariot Trump, symbolizing the union of microcosm and macrocosm.',
    facts: [
      { label: 'ABRAHADABRA', value: '5 letters of Aleph (5) + 6 other letters: 5 + 6 = 11; full Hebrew value = 418' },
      { label: 'Cheth (חית)', value: 'Spelled in full: Cheth(8) + Yod(10) + Tau(400) = 418 (Atu VII The Chariot)' },
      { label: 'Other 418 Words', value: 'Boleskine (House of the Great Work), Ra-Hoor (with full spelling), Liber 418' },
      { label: 'Meaning', value: '"The Reward of Ra-Hoor-Khuit" — completion of the Great Work (5 + 6 = 11)' }
    ],
    article: [
      'In Chapter III, verses 1 and 75 of The Book of the Law, Ra-Hoor-Khuit proclaims ABRAHADABRA as the Word of the Aeon — a deliberate revision of the ancient Gnostic charm "Abracadabra." Its 11 letters encode the union of the Pentagram (5, microcosm/humanity, represented by the five A\'s) and the Hexagram (6, macrocosm/cosmos, the six consonants B-R-H-D-B-R).',
      'Transcribed into Hebrew (Aleph-Beth-Resh-Aleph-Heh-Aleph-Daleth-Aleph-Beth-Resh-Aleph), ABRAHADABRA sums to 418 — the exact value of Cheth (spelled in full: חית = 8 + 10 + 400), the Hebrew letter of Atu VII (The Chariot) and the Sangraal (Holy Grail).',
      'Astonishingly to Crowley, "Boleskine" (his Highland estate) also sums to 418, leading him to title his Enochian scrying record Liber CDXVIII (418).'
    ],
    seeAlso: ['gematria', 'abrahadabra-and-numbers', 'great-work', 'boleskine-cefalu']
  },
  {
    id: 'abrahadabra-and-numbers',
    title: 'Sacred Numbers of Thelema',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Number',
    summary:
      'Quick-reference glossary of the most important Qabalistic and Thelemic numbers — 0=2, 11, 31, 93, 156, 210, 333, 418, 666, and 777.',
    facts: [
      { label: '0 = 2', value: 'Nuit & Hadit: infinite Nothing expresses itself as polar opposites summing back to Zero' },
      { label: '11', value: 'Number of Magick & general energy (5+6 = Pentagram + Hexagram; letters in ABRAHADABRA)' },
      { label: '31', value: 'AL (God) = LA (Not) — Key of The Book of the Law (Charles Stansfeld Jones / Frater Achad)' },
      { label: '93', value: 'Thelema (Will) = Agape (Love) = Aiwass' },
      { label: '156', value: 'BABALON · Zion · Each 12×13 Enochian Watchtower Tablet' },
      { label: '210', value: 'NOX (Night of Pan: Nun 50 + Ayin 70 + Tzaddi 90 = 210; reduction of duality to unity)' },
      { label: '333', value: 'Choronzon (Demon of the Abyss) · Liber CCCXXXIII (The Book of Lies)' },
      { label: '418', value: 'ABRAHADABRA · Cheth (The Chariot) · Boleskine · The Great Work' },
      { label: '666', value: 'To Mega Therion (The Great Beast) · Magic Square of the Sun (6×6 = 111×6) · Stele 666' },
      { label: '777', value: 'The Flaming Sword descending the Tree of Life · Liber 777' }
    ],
    article: [
      'Numbers form the backbone of Crowley\'s symbolic vocabulary. Rather than arbitrary superstitions, each integer acts as a compact hyperlink binding Hebrew letters, planetary squares, Tarot cards, and verses of Liber AL vel Legis.',
      'For example, 666 is NOT a symbol of evil in Thelema: it is the sum of the 6×6 Kamea (Magic Square) of the Sun (every row, column, and diagonal equals 111, and 6 × 111 = 666), signifying solar illumination — hence Crowley\'s title "To Mega Therion" (666).',
      'Likewise, 31 (AL = God, LA = Not) was discovered by Crowley\'s student Frater Achad (Charles Stansfeld Jones) in 1918 as the numerical Key to The Book of the Law (Liber XXXI).'
    ],
    seeAlso: ['93', '418', 'gematria', 'liber-777']
  },
  {
    id: 'great-work',
    title: 'Great Work',
    category: 'Ritual & Numbers',
    url: 'https://thelemapedia.org/index.php/Great_Work',
    summary:
      'The Great Work is a traditional alchemical and Hermetic term adopted in Thelema for the lifelong process of uniting the individual self with the divine. In practice it encompasses discovering True Will, attaining the Holy Guardian Angel, and crossing the Abyss.',
    facts: [
      { label: 'Latin Term', value: 'Magnum Opus (Alchemical transmutation of lead into gold)' },
      { label: 'Formula', value: 'Solve et Coagula ("Dissolve and Coagulate" — Atu XIV Art)' },
      { label: 'Thelemic Formula', value: 'ABRAHADABRA (418) — uniting Microcosm (5) and Macrocosm (6)' },
      { label: 'Key Milestones', value: 'True Will -> K&C of the HGA (Tiphareth) -> Crossing the Abyss (Binah)' }
    ],
    article: [
      'Drawn from medieval alchemy — where turning base lead into solar gold served as an allegory for spiritual refinement — the Great Work (Magnum Opus) is Crowley\'s umbrella term for the entire trajectory of self-realization.',
      'In Book 4, Crowley writes simply: "The Great Work is the raising of the whole man in perfect balance to the power of Infinity." It is never finished by mere intellectual reading; it demands daily practice, honesty, humour, and lived courage.',
      'On the Tree of Life, the Great Work progresses through two great peaks: union with the Holy Guardian Angel in Tiphareth (the solar heart) and complete surrender of ego across the Abyss into the Supernal light.'
    ],
    seeAlso: ['true-will', 'holy-guardian-angel', '418', 'tree-of-life']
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
    if (
      entry.title.toLowerCase().includes(needle) ||
      entry.category.toLowerCase().includes(needle) ||
      entry.summary.toLowerCase().includes(needle) ||
      entry.id.toLowerCase().includes(needle)
    ) {
      return true;
    }
    if (entry.facts.some((f) => f.label.toLowerCase().includes(needle) || f.value.toLowerCase().includes(needle))) {
      return true;
    }
    return entry.article.some((para) => para.toLowerCase().includes(needle));
  });
}
