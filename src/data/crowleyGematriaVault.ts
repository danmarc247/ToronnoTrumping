export interface GematriaEquationEntry {
  value: number;
  hebrewOrGreek: string;
  transliteration: string;
  meaning: string;
  crowleyNote: string;
  dillonSpark: string;
  coalbucketDeadpan: string;
}

export interface DillonBookstoreBlueprint {
  id: string;
  sectionName: string;
  shelfSign: string;
  dillonDream: string;
}

export const GEMATRIA_EQUATIONS: GematriaEquationEntry[] = [
  {
    value: 0,
    hebrewOrGreek: 'אין (0)',
    transliteration: 'Ain (Principle of Naught)',
    meaning: 'Nothing; the First Veil of Negative Existence before manifestation',
    crowleyNote:
      'In Liber 500 (Sepher Sephiroth), the table opens at 0 with Ain, Ain Soph (00), and Ain Soph Aur (000), corresponding to Atu 0 The Fool and Liber AL I:27–28 ("speak not of Thee as One but as None... None, breathed the light, faint & faery, of the stars, and two"); Crowley notes that the literal letters Aleph-Yod-Nun sum to 61 while the principle precedes all number.',
    dillonSpark:
      'I love that Qabalah starts at zero—like the hush inside a closed bookstore before you even turn the brass key, when every shelf is still possible and nobody owes rent yet.',
    coalbucketDeadpan:
      'Zero is what is currently in your pockets after twelve hours of sewing wizard robes on Spadina, Junge. You do not need Hebrew to verify an empty wallet.'
  },
  {
    value: 1,
    hebrewOrGreek: 'א',
    transliteration: 'Aleph',
    meaning: 'Ox; Breath; the indivisible Monad and Crown (Kether)',
    crowleyNote:
      'Aleph (value 1) rules Path 11 from Kether to Chokmah and Atu 0 The Fool (Air), representing the pure creative breath and the Point before extension.',
    dillonSpark:
      'One is a single streetlamp clicking on through the Toronno mist—small, bright, and brave enough to start an entire alphabet.',
    coalbucketDeadpan:
      'One is also the number of dry socks you own right now. Put it on before your toes turn into pickled radishes.'
  },
  {
    value: 2,
    hebrewOrGreek: 'ב',
    transliteration: 'Beth',
    meaning: 'House; Vessel; Chokmah and the Dyad of Logos',
    crowleyNote:
      'Beth (value 2) is assigned to Mercury, Path 12 (Kether to Binah), and Atu I The Magus—the first letter of Bereshit, the "house" of speech and dual manifestation.',
    dillonSpark:
      'It moves me that the word for "house" begins at two: you cannot make a real shelter out of one person alone, not even in a daydream bookstore.',
    coalbucketDeadpan:
      'A house with two leaks in the roof is still wet, Dillon. Mercury does not patch plaster.'
  },
  {
    value: 3,
    hebrewOrGreek: 'אב',
    transliteration: 'Ab',
    meaning: 'Father; the Supernal Triad (Aleph 1 + Beth 2 = 3)',
    crowleyNote:
      'In Sepher Sephiroth, Ab (1 + 2 = 3) signifies the All-Father in Chokmah uniting Kether (1) and Beth (2) into the Supernal Triangle; 3 is also Gimel, Atu II The Priestess.',
    dillonSpark:
      'One plus two quietly becomes "Father"—as if breath meeting a house automatically produces tenderness, even if the house is just two cramped rooms above Queen West.',
    coalbucketDeadpan:
      'If two people share a damp Spadina basement, what they produce is arguments about who left muddy boots by the kettle, not a Supernal Triangle.'
  },
  {
    value: 6,
    hebrewOrGreek: 'ו',
    transliteration: 'Vau (Vav)',
    meaning: 'Nail / Peg; Tiphareth, the Sun, and the Hexagram',
    crowleyNote:
      'Vav (value 6) corresponds to Taurus, Path 16, and Atu V The Hierophant; in Tetragrammaton (IHVH), Vav is the Son in Tiphareth, the sixfold solar equilibrium.',
    dillonSpark:
      'A humble iron nail holding two beams together gets the number of the Sun! That makes every sturdy wooden shelf seem secretly solar.',
    coalbucketDeadpan:
      'Hit your thumb with a hammer while driving that solar nail and you will stop reciting Liber 777 very quickly.'
  },
  {
    value: 7,
    hebrewOrGreek: 'ז',
    transliteration: 'Zayin',
    meaning: 'Sword; Netzach, the Seven Planets, and the Sevenfold Star',
    crowleyNote:
      'Zayin (value 7) is Gemini, Path 17 (Binah to Tiphareth), and Atu VI The Lovers—the Sword of discrimination that divides in order to unite; also Gad (ג=3 + ד=4 = 7, Fortune).',
    dillonSpark:
      'Crowley links the Sword to The Lovers because real understanding cuts away what is false so two souls can actually see each other.',
    coalbucketDeadpan:
      'In Toronno, a sword just gets confiscated by transit security on the 510 streetcar. Carry a pocketknife for loose robe threads and call it a day.'
  },
  {
    value: 10,
    hebrewOrGreek: 'י',
    transliteration: 'Yod',
    meaning: 'Hand; the Ten Sephiroth, Malkuth, and the Father-seed of IHVH',
    crowleyNote:
      'Yod (value 10) is Virgo, Path 20 (Chesed to Tiphareth), and Atu IX The Hermit—the solitary lantern-bearing spark from which every other Hebrew letter is drawn.',
    dillonSpark:
      'Every letter in the sacred alphabet begins as a tiny Yod—just a hand holding a lamp in the fog, like walking past Osgoode Hall after midnight.',
    coalbucketDeadpan:
      'Ten fingers cramped from sewing velvet cuffs for twelve hours. Open and close your hands before they freeze into claws.'
  },
  {
    value: 11,
    hebrewOrGreek: 'וה / אי',
    transliteration: 'Vav-Heh (6+5) / Ai (1+10)',
    meaning: 'Union of Son and Daughter; "Where?" / The Number of Magick',
    crowleyNote:
      'In Liber AL I:60 ("My number is 11, as all their numbers who are of us"), 11 unites Vav (6) and Heh-final (5) and spells Ai ("Where?" / "Is not", 1 + 10 = 11), the number of the Qliphoth and of Magick uniting human and divine.',
    dillonSpark:
      'Eleven is both "Where?" and the Secret Marriage—which explains why longing and finding feel almost indistinguishable when you walk Toronno alone.',
    coalbucketDeadpan:
      '"Where?" is easy: you are ankle-deep in lukewarm red puddle-fluid behind Spadina Avenue. No magick required to locate yourself.'
  },
  {
    value: 12,
    hebrewOrGreek: 'הוא',
    transliteration: 'Hua',
    meaning: 'He; the Most Hidden Ancient One of Kether (5+6+1 = 12)',
    crowleyNote:
      'Hua (Heh 5 + Vav 6 + Aleph 1 = 12) is the Zoharic title of Kether in the Idra Rabba, mirrored in the 12 signs of the Zodiac and the 12 tribes.',
    dillonSpark:
      'Twelve hours in the sweatshop feels endless, yet Qabalah compresses the whole Zodiac into a single quiet pronoun: "He."',
    coalbucketDeadpan:
      'Twelve is also the number of hours on Foreman Malachi’s punch-clock. Do not dignify overtime with the Zohar.'
  },
  {
    value: 13,
    hebrewOrGreek: 'אחד = אהבה',
    transliteration: 'Echad = Ahabah',
    meaning: 'Unity (1+8+4 = 13) equals Love (1+5+2+5 = 13)',
    crowleyNote:
      'One of Crowley’s cornerstone equations in Sepher Sephiroth and Liber 777: Echad ("One", 1+8+4=13) equals Ahabah ("Love", 1+5+2+5=13), and both correspond to Path 13 (Gimel, Atu II The Priestess) crossing the Abyss.',
    dillonSpark:
      'Love and Unity add up to the exact same thirteen—and the card on that thirteenth path is The Priestess, guarding the bridge across the Abyss with pure calm.',
    coalbucketDeadpan:
      'Thirteen is an unlucky number when you are counting unfeathered chicken pieces in a dark alley. Watch where you step.'
  },
  {
    value: 14,
    hebrewOrGreek: 'יד = דוד = זהב',
    transliteration: 'Yad = Dod = Zahab',
    meaning: 'Hand (10+4) = Beloved (4+6+4) = Gold (7+5+2 = 14)',
    crowleyNote:
      'In Sepher Sephiroth, 14 links Yad ("Hand", 10+4), Dod ("Beloved" / David, 4+6+4), and Zahab ("Gold", 7+5+2), plus the 14 pieces of Osiris gathered by Isis.',
    dillonSpark:
      'Hand, Beloved, and Gold all weigh fourteen—like holding someone’s cold fingers near Bloor Street and realizing you did not need money after all.',
    coalbucketDeadpan:
      'Try paying the Toronno grocer in "Beloved" instead of fourteen dollars and see how fast he hands you a turnip.'
  },
  {
    value: 17,
    hebrewOrGreek: 'טוב',
    transliteration: 'Tob',
    meaning: 'Good (Teth 9 + Vav 6 + Beth 2 = 17)',
    crowleyNote:
      'Tob ("Good", 9 + 6 + 2 = 17) appears in Genesis 1 ("and God saw that it was good") and matches Path 17 (Zayin, Atu VI The Lovers); also Zebach ("Sacrifice", 7+2+8 = 17).',
    dillonSpark:
      'Even "Good" and "Sacrifice" share seventeen—maybe because anything genuinely good costs a little patient care, like keeping tea warm for tired coworkers.',
    coalbucketDeadpan:
      'Good is a hot bowl of cabbage soup with sausage. Seventeen is how many minutes you have before the next shift whistle blows.'
  },
  {
    value: 18,
    hebrewOrGreek: 'חי = חטא',
    transliteration: 'Chai = Chet',
    meaning: 'Living / Life (8+10 = 18) equals Sin / Missing the Mark (8+9+1 = 18)',
    crowleyNote:
      'Sepher Sephiroth pairs Chai ("Life", Cheth 8 + Yod 10 = 18) with Chet ("Sin / Error", Cheth 8 + Teth 9 + Aleph 1 = 18), illustrating Crowley’s view that error is the shadow of vital motion.',
    dillonSpark:
      'Life and "missing the mark" equal the exact same eighteen—which feels extraordinarily forgiving toward people who stumble around midnight Toronno trying to be decent.',
    coalbucketDeadpan:
      'If stumbling in the dark counts as living, then half of Toronno is immortal and still needs a flashlight.'
  },
  {
    value: 21,
    hebrewOrGreek: 'אהיה',
    transliteration: 'Eheieh',
    meaning: 'I Am / I Will Be (1+5+10+5 = 21); Divine Name of Kether',
    crowleyNote:
      'Eheieh (Aleph 1 + Heh 5 + Yod 10 + Heh 5 = 21) is the supreme God-Name of Kether, the Crown, uttered at the burning bush; its square (21 × 21 = 441) is Emet ("Truth").',
    dillonSpark:
      'Twenty-one isn’t "I was" or "I ought to be"—it’s just "I Will Be," leaning gently forward into a warmer future.',
    coalbucketDeadpan:
      'Twenty-one is the age at which most young fools stop believing they are prophets and start learning how to iron a shirt properly.'
  },
  {
    value: 22,
    hebrewOrGreek: 'יחד',
    transliteration: 'Yachad',
    meaning: 'Together / United (10+8+4 = 22); the 22 Letters and Tarot Trumps',
    crowleyNote:
      'Yachad (Yod 10 + Cheth 8 + Daleth 4 = 22) means "Together / In Union," matching the 22 Hebrew letters, the 22 Paths of the Tree of Life, and the 22 Major Arcana (Atu 0–XXI).',
    dillonSpark:
      'The entire twenty-two-card Tarot deck literally sums to "Together"! No wonder these Trumps keep pulling strangers into conversation across the city.',
    coalbucketDeadpan:
      'Twenty-two wet coats crammed onto one streetcar platform is also "Together," and it smells like soaked wool.'
  },
  {
    value: 26,
    hebrewOrGreek: 'יהוה',
    transliteration: 'IHVH (Tetragrammaton)',
    meaning: 'The Four-Letter Ineffable Name (10+5+6+5 = 26)',
    crowleyNote:
      'Yod (10, Fire/Father) + Heh (5, Water/Mother) + Vav (6, Air/Son) + Heh (5, Earth/Daughter) = 26; the fourfold formula of all manifestation across Atziluth, Briah, Yetzirah, and Assiah.',
    dillonSpark:
      'Twenty-six is just four elements taking turns breathing—Fire, Water, Air, Earth—making a whole cosmos out of one balanced family.',
    coalbucketDeadpan:
      'You know what else has twenty-six parts? A cheap zipper that jams right at your collar during a Toronno sleet storm.'
  },
  {
    value: 31,
    hebrewOrGreek: 'אל = לא',
    transliteration: 'El = Lo',
    meaning: 'God (1+30 = 31) equals Not (30+1 = 31); Key of Liber AL',
    crowleyNote:
      'The master key of Liber AL vel Legis discovered by Frater Achad and affirmed by Crowley: El ("God", Aleph 1 + Lamed 30 = 31) reversed is Lo ("Not", Lamed 30 + Aleph 1 = 31), uniting Nuit and Hadit in AL.',
    dillonSpark:
      'Flip "God" backward and it becomes "Not"—as if the sacred refuses every stiff box we build for it and only shows up when we let go.',
    coalbucketDeadpan:
      'Forward or backward, thirty-one is the day of the month when the landlord bangs on the door. Do not try "Not" on him.'
  },
  {
    value: 32,
    hebrewOrGreek: 'לב = כבוד',
    transliteration: 'Leb = Kabod',
    meaning: 'Heart (30+2 = 32) equals Glory (20+2+6+4 = 32); the 32 Paths of Wisdom',
    crowleyNote:
      'The Sefer Yetzirah opens with the 32 Wondrous Paths of Wisdom (10 Sephiroth + 22 Letters); Sepher Sephiroth notes that Beth (2) and Lamed (30)—the first and last letters of the Torah—form Leb ("Heart", 32) = Kabod ("Glory", 32).',
    dillonSpark:
      'The whole Torah starts with Beth and ends with Lamed—spelling "Heart"! Every big book, if you read it kindly, is just one long pulse.',
    coalbucketDeadpan:
      'Your heart is currently beating 110 times a minute because you drank cold coffee on an empty stomach. Eat a roll.'
  },
  {
    value: 35,
    hebrewOrGreek: 'אגלא',
    transliteration: 'AGLA',
    meaning: 'Notariqon of "Atah Gibor le-Olam Adonai" (1+3+30+1 = 35)',
    crowleyNote:
      'AGLA (Aleph 1 + Gimel 3 + Lamed 30 + Aleph 1 = 35) is the traditional Qabalistic Notariqon inscribed in the Lesser Banishing Ritual of the Pentagram for the northern/earthly quarter.',
    dillonSpark:
      'Four ordinary initial letters fold a whole hymn into thirty-five—like pressing a wildflower inside a coat pocket so winter feels less permanent.',
    coalbucketDeadpan:
      'Banishing spirits with acronyms works much better if you also lock the back door and sweep the floorboards.'
  },
  {
    value: 37,
    hebrewOrGreek: 'יחידה = הבל',
    transliteration: 'Yechidah = Hebel',
    meaning: 'The Highest Soul / Only One (10+8+10+4+5 = 37) = Breath / Vanity (5+2+30 = 37)',
    crowleyNote:
      'In Sepher Sephiroth, Yechidah (the solitary Kether-spark of the soul, 37) equals Hebel ("breath, vapor, vanity" of Ecclesiastes, 37)—the highest self and the lightest breath coincide.',
    dillonSpark:
      'Our deepest, immortal spark has the exact same value as a vanishing puff of winter breath. That somehow makes being mortal feel lighter, not sadder.',
    coalbucketDeadpan:
      'Thirty-seven degrees Celsius is normal human body temperature, Herr Poet. If you go higher than that, stay home in bed.'
  },
  {
    value: 42,
    hebrewOrGreek: 'אמא = אלוה',
    transliteration: 'Ama = Eloah',
    meaning: 'Mother (1+40+1 = 42) = God (1+30+6+5 = 42); 42 Assessors of Ma’at',
    crowleyNote:
      'Ama ("Mother", Binah before conception: 1+40+1 = 42) equals Eloah ("God", 1+30+6+5 = 42), echoing the 42-letter Divine Name and the 42 Egyptian Assessors of Truth in the Hall of Ma’at.',
    dillonSpark:
      'Mother, God, and the Forty-Two Judges of Truth all meet at forty-two—so maybe judgment isn’t a courtroom at all, just someone asking if you kept your heart light.',
    coalbucketDeadpan:
      'Forty-two is how many stairs up to the Spadina sewing loft. My knees assess every single one of them with zero mercy.'
  },
  {
    value: 45,
    hebrewOrGreek: 'אדם = מה',
    transliteration: 'Adam = Mah',
    meaning: 'Humanity (1+4+40 = 45) equals "What?" (40+5 = 45)',
    crowleyNote:
      'Adam (Aleph 1 + Daleth 4 + Mem 40 = 45) equals Mah ("What?", Mem 40 + Heh 5 = 45) and the Yetziratic spelling of Tetragrammaton (יוד הא ואו הא = 20+6+13+6 = 45).',
    dillonSpark:
      'Humanity literally adds up to a question mark—"What?" We aren’t finished statues; we’re a warm, bewildered question walking down Queen Street.',
    coalbucketDeadpan:
      'And what are we? Cold, damp, and late for dinner. Question answered. Next.'
  },
  {
    value: 50,
    hebrewOrGreek: 'כל = ים',
    transliteration: 'Kol = Yam',
    meaning: 'All (20+30 = 50) equals Sea (10+40 = 50); 50 Gates of Binah',
    crowleyNote:
      'Nun (50, Atu XIII Death) governs the 50 Gates of Understanding in Binah—whose titles are Yam ("The Great Sea", 10+40=50) and Kol ("All", 20+30=50).',
    dillonSpark:
      'Everything and the Sea equal fifty—meaning when you feel swallowed by the dark ocean of a long night, you’re actually standing inside "All."',
    coalbucketDeadpan:
      'Do not try swimming in Lake Aleister in November to test Binah’s fifty gates, or I will fetch you out with a coal shovel.'
  },
  {
    value: 52,
    hebrewOrGreek: 'בן = אליהו',
    transliteration: 'Ben = Eliyahu',
    meaning: 'Son (2+50 = 52) = Elijah (1+30+10+5+6 = 52) = IHVH in Assiah',
    crowleyNote:
      'Beth-Nun ("Son", 2+50=52) equals Eliyahu (52) and the Assiah-spelling of IHVH (יוד הה וו הה = 20+10+12+10 = 52), grounding the Microprosopus in concrete matter.',
    dillonSpark:
      'Even the loftiest Name drops all the way down into Assiah at fifty-two—just an ordinary child standing in dusty shoes on a real street.',
    coalbucketDeadpan:
      'Fifty-two weeks in a year, and every single Tuesday still tastes like wet wool and boiled cabbage.'
  },
  {
    value: 61,
    hebrewOrGreek: 'אין = אני',
    transliteration: 'Ain = Ani',
    meaning: 'Nothing (1+10+50 = 61) equals "I" (1+50+10 = 61)',
    crowleyNote:
      'A classic Qabalistic inversion highlighted by Crowley in Liber 500: rearrange the letters of Ain ("Nothing", 61) and you obtain Ani ("I", 61)—ego and emptiness are anagrams.',
    dillonSpark:
      'Shuffle the letters of "I" and you get "Nothing"—not as an insult, but as a relief! Whenever my ego feels too heavy, I can just rearrange three letters and breathe.',
    coalbucketDeadpan:
      'If you rearrange your bank balance, it is still sixty-one cents. Try rearranging that with a baker.'
  },
  {
    value: 65,
    hebrewOrGreek: 'אדני = הס = היכל',
    transliteration: 'Adonai = Has = Hekal',
    meaning: 'Lord (1+4+50+10 = 65) = Silence! (5+60 = 65) = Palace (5+10+20+30 = 65)',
    crowleyNote:
      'Central to Crowley’s Liber LXV (Liber Cordis Cincti Serpente): Adonai (the Holy Guardian Angel, 65) equals Has ("Hush! Silence!", 65) and Hekal ("The Temple/Palace", 65).',
    dillonSpark:
      '"Silence" and "Palace" and "Adonai" all share sixty-five—which means the quietest corner of a warm room with tea and books is already a temple.',
    coalbucketDeadpan:
      '"Hush!" is my favorite Hebrew word so far. Practice it every time you feel a lecture about Mesmer-Eyes coming on.'
  },
  {
    value: 70,
    hebrewOrGreek: 'יין = סוד',
    transliteration: 'Yayin = Sod',
    meaning: 'Wine (10+10+50 = 70) equals Secret (60+6+4 = 70); Ayin = Eye',
    crowleyNote:
      'Famous Talmudic-Qabalistic identity in Liber 500: Yayin ("Wine", 70) = Sod ("Secret", 70), both under Ayin (70, "Eye", Atu XV The Devil): "When wine enters, the secret comes out."',
    dillonSpark:
      'Wine equals Secret, and both belong to the Eye—maybe because a shared glass makes people brave enough to tell the quiet truth they kept hidden all week.',
    coalbucketDeadpan:
      'Drink cheap red wine in Toronno and the only secret that comes out is a pounding headache behind your left eye.'
  },
  {
    value: 72,
    hebrewOrGreek: 'חסד',
    transliteration: 'Chesed',
    meaning: 'Mercy / Loving-kindness (8+60+4 = 72); the 72 Names of God',
    crowleyNote:
      'Chesed (Cheth 8 + Samekh 60 + Daleth 4 = 72) is the 4th Sephirah (Jupiter), matching the Atziluthic IHVH (יוד הי ויו הי = 20+15+22+15 = 72) and the 72 Quinaries / Angels of the Shemhamphorasch.',
    dillonSpark:
      'Seventy-two angels of the Zodiac, and all of them fold up into one simple word: Mercy. I want a brass plaque of Chesed above my bookstore kettle.',
    coalbucketDeadpan:
      'Mercy would be putting a padded cushion on your wooden stool at the Spadina sewing machine.'
  },
  {
    value: 73,
    hebrewOrGreek: 'חכמה = גמל',
    transliteration: 'Chokmah = Gimel',
    meaning: 'Wisdom (8+20+40+5 = 73) equals Camel (3+40+30 = 73)',
    crowleyNote:
      'Chokmah (the 2nd Sephirah, 8+20+40+5 = 73) equals Gimel spelled in full (3+40+30 = 73), the Path of Atu II The Priestess that carries the traveller across the desert of the Abyss.',
    dillonSpark:
      'Wisdom has the same number as a patient Camel! It doesn’t sprint or boast; it just carries water slowly across an impossible desert until you arrive.',
    coalbucketDeadpan:
      'A camel spits when annoyed and smells terrible in wet weather. Frankly, it is the only Qabalistic symbol I respect.'
  },
  {
    value: 77,
    hebrewOrGreek: 'עז = מזל = מגדל',
    transliteration: 'Oz = Mazal = Migdal',
    meaning: 'Goat / Strength (70+7 = 77) = Fortune / Influence (40+7+30 = 77) = Tower (40+3+4+30 = 77)',
    crowleyNote:
      'Title of Crowley’s Liber LXXVII (Liber OZ, the Rights of Man), uniting Oz ("Strength / Goat", 77), Mazal ("Stellar Influence", 77), and Migdal ("Tower", 77).',
    dillonSpark:
      'Strength, Fortune, and Tower all share seventy-seven—like realizing a stubborn old brick building can still shelter you while the storm rattles the eaves.',
    coalbucketDeadpan:
      'A goat eating cardboard behind Kensington Market is seventy-seven? Finally, the numbers match the city.'
  },
  {
    value: 78,
    hebrewOrGreek: 'מזלא = איואס',
    transliteration: 'Mezla = Aiwass',
    meaning: 'The Supernal Influence (40+7+30+1 = 78) = Aiwass (1+10+6+1+60 = 78); 78 Tarot Cards',
    crowleyNote:
      'Crowley notes in The Book of Thoth and Liber 500 that 78 is the exact number of Tarot cards, Mezla (the Influence descending from Kether, 78), Lechem ("Bread", 78), Melach ("Salt", 78), and Aiwass spelled איואס (78).',
    dillonSpark:
      'Every Tarot deck has seventy-eight cards—and seventy-eight is both "Bread" and "Salt"! That means reading the cards isn’t meant to be spooky; it’s daily nourishment.',
    coalbucketDeadpan:
      'Bread and salt you can eat. Cardboard cards you cannot eat, unless you are very desperate and boil them with bay leaves.'
  },
  {
    value: 80,
    hebrewOrGreek: 'יסוד = פ',
    transliteration: 'Yesod = Peh',
    meaning: 'Foundation (10+60+6+4 = 80) equals Mouth / Speech (Peh = 80)',
    crowleyNote:
      'Yesod (the 9th Sephirah, 80, Lunar Treasury of Images) equals the letter Peh (80, "Mouth", Mars, Atu XVI The Tower)—for speech and astral image are the foundation of action.',
    dillonSpark:
      'Foundation equals Mouth—because what we speak gently to each other actually builds the floor we stand on.',
    coalbucketDeadpan:
      'If you keep your mouth closed in a Toronno blizzard, you swallow less sleet. Now that is a solid foundation.'
  },
  {
    value: 86,
    hebrewOrGreek: 'אלהים = הטבע = כוס',
    transliteration: 'Elohim = Ha-Teva = Kos',
    meaning: 'Gods (1+30+5+10+40 = 86) = Nature (5+9+2+70 = 86) = Cup (20+6+60 = 86)',
    crowleyNote:
      'Celebrated Qabalistic identity used throughout Liber 777: Elohim (86, the creative Divine Name in Binah’s IHVH Elohim) equals Ha-Teva ("Nature", 86) and Kos ("Cup", 86), uniting creator, cosmos, and vessel.',
    dillonSpark:
      'God, Nature, and a simple Cup all weigh eighty-six—so pouring someone hot tea after midnight is technically a theological event.',
    coalbucketDeadpan:
      'Eighty-six is what restaurant kitchens shout when they run out of soup. Which is also theology, if you are hungry.'
  },
  {
    value: 91,
    hebrewOrGreek: 'אמן = מלאך',
    transliteration: 'Amen = Malak',
    meaning: 'Amen (1+40+50 = 91) = Angel / Messenger (40+30+1+20 = 91) = IHVH (26) + Adonai (65)',
    crowleyNote:
      'In Sepher Sephiroth, 91 is the sum of IHVH (26) + Adonai (65) (interlaced as יאהדונהי = 91), equal to Amen (91) and Malak ("Angel", 91), uniting Macroprosopus and Bride.',
    dillonSpark:
      'Adding Heaven (26) and Earth (65) gives both "Amen" and "Messenger"—which sounds like a friend walking across town in the rain just to check on you.',
    coalbucketDeadpan:
      'Ninety-one is how many cents short your change is when the streetcar token machine eats a quarter.'
  },
  {
    value: 93,
    hebrewOrGreek: 'ΘΕΛΗΜΑ = ΑΓΑΠΗ = עיוז',
    transliteration: 'Thelema = Agape = Aiwaz',
    meaning: 'Will (9+5+30+8+40+1 = 93) = Love (1+3+1+80+8 = 93) = Aiwaz (70+10+6+7 = 93)',
    crowleyNote:
      'The supreme Greek-Hebrew equation of Liber AL vel Legis: ΘΕΛΗΜΑ (Will, 93) = ΑΓΑΠΗ (Love, 93) = עיוז (Aiwaz, 93), establishing "Love is the law, love under will."',
    dillonSpark:
      'Will and Love have the exact same weight in Greek—so real willpower is never supposed to be cruel or stiff; it’s supposed to move like affection.',
    coalbucketDeadpan:
      'If two philosophers argue over ninety-three at 2 a.m., my will is to go to sleep and my love is for an empty room.'
  },
  {
    value: 111,
    hebrewOrGreek: 'אלף = פלא = אפל',
    transliteration: 'Aleph = Pela = Aphel',
    meaning: 'Aleph (1+30+80 = 111) = Wonder (80+30+1 = 111) = Thick Darkness (1+80+30 = 111)',
    crowleyNote:
      'Three permutations of the same letters in Liber 500: Aleph (111, Atu 0 The Fool), Pela ("Hidden Wonder", Kether, 111), and Aphel ("Thick Darkness", 111)—also the row sum of the 6×6 Magic Square of Sol.',
    dillonSpark:
      'Aleph, Wonder, and Thick Darkness are literally the same three letters rearranged! Even our darkest nights in Toronno carry the exact ingredients of wonder.',
    coalbucketDeadpan:
      'One hundred and eleven is a triple-one fence post. Look closely at thick darkness in Toronno and you will mostly see raccoons.'
  },
  {
    value: 120,
    hebrewOrGreek: 'סמך = עמוד = ΟΝ',
    transliteration: 'Samekh = Amud = On',
    meaning: 'Prop / Support (60+40+20 = 120) = Pillar (70+40+6+4 = 120) = Being (Ο 70 + Ν 50 = 120)',
    crowleyNote:
      'Samekh spelled in full (120, Path 25, Atu XIV Art) equals Amud ("Pillar", 120), Mo’ed ("Appointed Meeting", 120), Greek ON ("Being", 120), and the symbolic 120-year span of Christian Rosenkreutz.',
    dillonSpark:
      '"Prop," "Pillar," "Being," and "Appointed Meeting" all land on 120—like finding out that showing up for someone on time actually holds up the sky.',
    coalbucketDeadpan:
      'One hundred and twenty minutes of lunch break would be nice, instead of twenty minutes chewing a cold bun over a sewing pedal.'
  },
  {
    value: 137,
    hebrewOrGreek: 'קבלה = אופן',
    transliteration: 'Qabalah = Ophan',
    meaning: 'Reception / Tradition (100+2+30+5 = 137) = Wheel (1+6+80+50 = 137)',
    crowleyNote:
      'Qabalah ("That which is received", 100+2+30+5 = 137) shares its number with Ophan ("Wheel", 1+6+80+50 = 137, Atu X Fortune and the Ezekielic Ophanim)—and, famously, the inverse fine-structure constant.',
    dillonSpark:
      'Qabalah means "reception," not "conquest," and it shares 137 with a turning Wheel—everything real enters by listening first.',
    coalbucketDeadpan:
      'Wait until a streetcar wheel splashes you at Spadina and Queen, then tell me how mystical 137 feels on your trousers.'
  },
  {
    value: 156,
    hebrewOrGreek: 'ΒΑΒΑΛΟΝ = ציון = קנאה',
    transliteration: 'Babalon = Zion = Qanah',
    meaning: 'Babalon (2+1+2+1+30+70+50 = 156) = Zion (90+10+6+50 = 156) = Zeal (100+50+1+5 = 156)',
    crowleyNote:
      'In Liber 418 (12th Aethyr) and Liber 500, Greek ΒΑΒΑΛΟΝ (with Omicron = 70, summing to 156) equals Zion ("City of the Pyramids", 156), Qanah ("Zeal / Jealous Love", 156), and 12 × 13 (the 12 signs × Unity/Love).',
    dillonSpark:
      'Twelve signs of the Zodiac multiplied by thirteen (Love/Unity) gives 156—so the City of the Pyramids is really just a city built entirely out of fierce care.',
    coalbucketDeadpan:
      'One hundred and fifty-six is how many velvet wizard-robes you still have to hem before Friday. Start stitching, Mr. Pyramids.'
  },
  {
    value: 207,
    hebrewOrGreek: 'אור = רז = אין סוף',
    transliteration: 'Aur = Raz = Ain Soph',
    meaning: 'Light (1+6+200 = 207) = Secret (200+7 = 207) = Limitless (61+146 = 207)',
    crowleyNote:
      'Foundational triad of Sepher Sephiroth: Aur ("Light", 207) equals Raz ("Secret", 207) and Ain Soph ("The Limitless", א=1+י=10+נ=50 + ס=60+ו=6+פ=80 = 207).',
    dillonSpark:
      'Light and Secret and the Limitless are the exact same 207—so the biggest mystery isn’t hiding in a dungeon; it’s sitting right in plain daylight.',
    coalbucketDeadpan:
      'A 207-watt bulb over your workbench would actually let you see your stitches instead of squinting like an owl.'
  },
  {
    value: 210,
    hebrewOrGreek: 'חרב = חבר = נעצ',
    transliteration: 'Chereb = Chabar = NOX',
    meaning: 'Sword (8+200+2 = 210) = Companion / Enchanter (8+2+200 = 210) = Night of Pan (50+70+90 = 210)',
    crowleyNote:
      'In The Book of Lies and Liber 500, 210 is NOX (Nun 50 + Ayin 70 + Tzaddi 90 = 210, reduction of the Dyad through Unity to Naught), matching Chereb ("Sword", 210) and Chabar ("Companion / Joiner", 210).',
    dillonSpark:
      'I’m touched that "NOX"—the mysterious Night of Pan—has the same 210 as "Companion"! Even the deepest night walks beside you if you stop fighting it.',
    coalbucketDeadpan:
      'Two hundred and ten is also the exact bus fare you do not have if you spend all night staring at the stars.'
  },
  {
    value: 220,
    hebrewOrGreek: 'ענק = כר = רכ',
    transliteration: 'Anaq = Kar = Rakh',
    meaning: 'Necklace / Giant (70+50+100 = 220) = Lamb (20+200 = 220) = Gentle (200+20 = 220); Verses of Liber AL',
    crowleyNote:
      'Liber AL vel Legis contains exactly 220 verses (66 + 79 + 75 = 220, i.e., 22 Paths × 10 Sephiroth); in Sepher Sephiroth, 220 is Anaq ("Necklace / Giant", 220), Kar ("Lamb", 220), and Rakh ("Gentle / Tender", 220).',
    dillonSpark:
      'Two hundred and twenty verses—a whole fierce cosmic scripture—yet its Hebrew twin is "Gentle" and "Lamb." Strength and tenderness keep rhyming.',
    coalbucketDeadpan:
      'If a lamb is two hundred and twenty pounds, that is a suspiciously large sheep, Dillon.'
  },
  {
    value: 231,
    hebrewOrGreek: 'רל"א',
    transliteration: 'RLA (231 Gates)',
    meaning: '200 + 30 + 1 = 231; the 231 Two-Letter Gates of Sefer Yetzirah',
    crowleyNote:
      'The triangular number T_21 (22 × 21 / 2 = 231) gives the 231 Gates formed by pairing the 22 Hebrew letters in Sefer Yetzirah, celebrated in Crowley’s Liber CCXXXI (Liber Arcanorum).',
    dillonSpark:
      'Pair every letter with every other letter and you get 231 little doorways—just like every person in Toronno pairing off into a brief, luminous conversation.',
    coalbucketDeadpan:
      'Two hundred and thirty-one doorways, and somehow every single one of them swings shut at 9 p.m. on a Sunday in Toronno.'
  },
  {
    value: 248,
    hebrewOrGreek: 'אברהם = רזיאל = רחם',
    transliteration: 'Abraham = Raziel = Rechem',
    meaning: 'Abraham (1+2+200+5+40 = 248) = Raziel (200+7+10+1+30 = 248) = Womb / Compassion (200+8+40 = 248)',
    crowleyNote:
      'In Qabalah and Liber 500, 248 is the traditional count of the human body’s limbs, matching Abraham (248), Archangel Raziel of Chokmah (248), and Rechem ("Womb / Mercy", 248).',
    dillonSpark:
      'Every single bone and limb in our body adds up to 248—"Compassion" and "Secret of God." We are literally built out of kindness from head to toe.',
    coalbucketDeadpan:
      'Every single one of my 248 bones aches when it rains on Queen Street, and none of them feel particularly angelic.'
  },
  {
    value: 300,
    hebrewOrGreek: 'ש = רוח אלהים',
    transliteration: 'Shin = Ruach Elohim',
    meaning: 'Fire / Tooth (300) equals "Spirit of God" (214 + 86 = 300)',
    crowleyNote:
      'Shin (300, Fire, Atu XX The Aeon) equals Ruach Elohim ("Spirit of the Gods", Resh 200+Vav 6+Cheth 8 = 214, plus Elohim 86 = 300), and Kaphar ("To Cover / Atone", 20+80+200 = 300).',
    dillonSpark:
      'A single letter of Fire equals the entire "Spirit of God" hovering over the dark waters—proof that one small warm lamp can change a whole room.',
    coalbucketDeadpan:
      'Three hundred stitches per sleeve hem is the only Fire Foreman Malachi cares about. Keep moving.'
  },
  {
    value: 314,
    hebrewOrGreek: 'שדי = מטטרון',
    transliteration: 'Shaddai = Metatron',
    meaning: 'Almighty (300+4+10 = 314) equals Metatron (40+9+9+200+6+50 = 314)',
    crowleyNote:
      'Shaddai ("Almighty", Divine Name of Yesod, 314) equals Metatron (Archangel of Kether, 314), uniting Crown and Foundation—and approximating 100π, the geometry of the circle.',
    dillonSpark:
      'The angel at the very top of the Tree and the Name at the very bottom both equal 314—and both trace a circle! Nothing is really beneath anything else.',
    coalbucketDeadpan:
      'Pi times a hundred gets you a round pie pan, and right now a round apple pie would do more for your soul than Metatron.'
  },
  {
    value: 333,
    hebrewOrGreek: 'חורונזון = שלג',
    transliteration: 'Choronzon = Sheleg',
    meaning: 'Choronzon (8+6+200+6+50+7+6+50 = 333) equals Snow (300+30+3 = 333)',
    crowleyNote:
      'In Liber 418 (10th Aethyr), Choronzon (ח=8, ו=6, ר=200, ו=6, נ=50, ז=7, ו=6, נ=50 = 333) is the Dweller in the Abyss—the dispersion of incoherent ego—sharing 333 with Sheleg ("Snow", 300+30+3 = 333).',
    dillonSpark:
      'The great Demon of Dispersion has the exact same number as Snow—a million white flakes scattering wildly until you stop chasing them and let them melt.',
    coalbucketDeadpan:
      'Choronzon is just what happens when you drink three espressos at midnight and try to organize your sock drawer by Qabalah.'
  },
  {
    value: 358,
    hebrewOrGreek: 'נחש = משיח',
    transliteration: 'Nachash = Mashiach',
    meaning: 'Serpent (50+8+300 = 358) equals Messiah (40+300+10+8 = 358)',
    crowleyNote:
      'Classic Qabalistic mystery cited throughout Crowley’s writings: Nachash ("The Serpent", 358) equals Mashiach ("The Anointed Messiah", 358)—symbolizing the lifted serpent of wisdom and kundalini.',
    dillonSpark:
      'The Serpent and the Liberator equal the exact same 358—maybe because the very thing that scares us most is often carrying our freedom.',
    coalbucketDeadpan:
      'If a snake crawls out from under a Spadina radiator, do not bow to it as the Messiah. Hit it with a broom.'
  },
  {
    value: 400,
    hebrewOrGreek: 'ת = שק',
    transliteration: 'Tau (Tav) = Saq',
    meaning: 'Cross / Mark (400) equals Sackcloth (300+100 = 400); Atu XXI The Universe',
    crowleyNote:
      'Tav (400, Saturn, Path 32, Atu XXI The Universe) is the final letter of the Hebrew alphabet, equal to Saq ("Sackcloth", 400) and the 400 Worlds of Glory in the Zohar.',
    dillonSpark:
      'The entire Universe card ends on humble "Sackcloth"—like sewing plain coarse linen on Spadina and suddenly seeing the stars woven right through the warp.',
    coalbucketDeadpan:
      'Sackcloth is literally what you are wearing right now, Dillon. At least you are astrologically fashionable for Saturn.'
  },
  {
    value: 418,
    hebrewOrGreek: 'אבראהאדאברא = חית',
    transliteration: 'Abrahadabra = Cheth',
    meaning: 'Word of the Aeon (1+2+200+1+5+1+4+1+2+200+1 = 418) = Cheth spelled in full (8+10+400 = 418)',
    crowleyNote:
      'Abrahadabra (418, the 11-letter Word of the Aeon in Liber AL III:1 & III:75—also spelled אברחדברא = 1+2+200+8+4+2+200+1 = 418) equals Cheth spelled in full (8+10+400 = 418, Atu VII The Chariot, the Graal-bearer) and "Atah Hua" ("Thou art He", 406+12 = 418).',
    dillonSpark:
      'The grand magical word of the New Aeon equals the Charioteer’s fence-letter Cheth—holding all wild opposites together inside one steady, quiet cup.',
    coalbucketDeadpan:
      'Say "Abrahadabra" to a jammed sewing bobbin and see if it threads itself. Spoiler: you still need saliva and squinting.'
  },
  {
    value: 441,
    hebrewOrGreek: 'אמת',
    transliteration: 'Emet',
    meaning: 'Truth (1+40+400 = 441); Square of Eheieh (21 × 21)',
    crowleyNote:
      'Emet ("Truth", Aleph 1 + Mem 40 + Tav 400 = 441) spans the first, middle, and last letters of the Hebrew alphabet and equals 21², the square of Eheieh ("I Am").',
    dillonSpark:
      'Truth uses the very first letter, the middle letter, and the very last letter—because you cannot get the whole truth by skipping the messy middle.',
    coalbucketDeadpan:
      'Here is 441’s truth: your boots are still wet, your tea is cold, and complaining in Hebrew will not dry either one.'
  },
  {
    value: 496,
    hebrewOrGreek: 'מלכות = לויתן',
    transliteration: 'Malkuth = Leviathan',
    meaning: 'Kingdom (40+30+20+6+400 = 496) = Leviathan (30+6+10+400+50 = 496)',
    crowleyNote:
      'Malkuth (the 10th Sephirah, Earth/Kingdom, 496) equals Leviathan (the coiled dragon of the deep, 496), and 496 is the 3rd Perfect Number (sum of all divisors 1..248, and 31×32/2).',
    dillonSpark:
      'Our ordinary Earth—Malkuth—is mathematically a Perfect Number and secretly coiled around Leviathan! Even a muddy Toronno curb is swimming in deep myth.',
    coalbucketDeadpan:
      'If a giant sea monster surfaces out of Lake Aleister, at least it will distract Foreman Malachi for five minutes.'
  },
  {
    value: 543,
    hebrewOrGreek: 'אהיה אשר אהיה',
    transliteration: 'Eheieh Asher Eheieh',
    meaning: '"I Am That I Am" (21 + 501 + 21 = 543)',
    crowleyNote:
      'Exodus 3:14 in Hebrew Gematria: Eheieh (21) + Asher (1+300+200 = 501) + Eheieh (21) = 543—symmetrical around Asher (501), the bridge between being and being.',
    dillonSpark:
      '"I Am" bookending "That"—a gentle palindrome of existence, like greeting an old friend you haven’t seen in years and finding them still themselves.',
    coalbucketDeadpan:
      'I am an old grumpy German iron pot, and I am still sitting in your corner. There, 543 in plain English.'
  },
  {
    value: 620,
    hebrewOrGreek: 'כתר = עשרים',
    transliteration: 'Kether = Esrim',
    meaning: 'Crown (20+400+200 = 620) equals Twenty (70+300+200+10+40 = 620)',
    crowleyNote:
      'Kether (1st Sephirah, 620) equals Esrim ("Twenty", 620), traditionally corresponding to the 620 letters of the Ten Commandments and the 620 pillars of light.',
    dillonSpark:
      'Six hundred and twenty letters in the Commandments, all balanced into one simple Crown—like twenty quiet lamps burning along a dark avenue.',
    coalbucketDeadpan:
      'Six hundred and twenty is how many times you have sighed at that bookstore window on Queen West. Either rent it or walk faster.'
  },
  {
    value: 666,
    hebrewOrGreek: 'ΤΟ ΜΕΓΑ ΘΗΡΙΟΝ = סורת = תריון',
    transliteration: 'To Mega Therion = Sorath = Therion',
    meaning: 'The Great Beast (370+49+247 = 666) = Solar Spirit Sorath (60+6+200+400 = 666)',
    crowleyNote:
      '666 is the grand total of the 6×6 Magic Square of Sol (sum of 1..36), equal to Greek ΤΟ ΜΕΓΑ ΘΗΡΙΟΝ (666), Hebrew תריון (400+200+10+6+50 = 666), and Sorath (666), Crowley’s solar-creative cipher.',
    dillonSpark:
      'Before anyone panics about 666, it’s literally the sum of 1 through 36 on the Sun’s magic square—every row a tidy 111 of daylight!',
    coalbucketDeadpan:
      'Anyone who calls himself "The Great Beast" out loud in a coffee shop deserves to have his toast burnt on both sides.'
  },
  {
    value: 718,
    hebrewOrGreek: 'תשיח',
    transliteration: 'Tasiach (Liber AL III:19)',
    meaning: '"Thou shalt meditate / converse" (400+300+10+8 = 718); the Riddle of the Stele',
    crowleyNote:
      'Liber AL III:19 commands: "That Stele they shall call the Abomination of Desolation; count well its name, & it shall be to you as 718." Crowley candidly recorded 718 as an open cipher in his Comment, while Liber 500 notes תשיח = 400+300+10+8 = 718 (and 666 + 52 = 718).',
    dillonSpark:
      'I kind of love that even Crowley admitted he hadn’t cracked 718 yet! It leaves a warm little blank chair at the table for the rest of us to keep wondering.',
    coalbucketDeadpan:
      'Seven hundred and eighteen is what happens when an occultist loses his arithmetic scratchpad and tells everyone it is a sacred mystery.'
  },
  {
    value: 777,
    hebrewOrGreek: 'אחת רוח אלהים חיים = עולם הקליפות',
    transliteration: 'Achath Ruach Elohim Chayyim = Olam ha-Qelippoth',
    meaning: '"One is the Spirit of the Living Gods" (409+214+86+68 = 777) = "World of Shells" (146+631 = 777)',
    crowleyNote:
      'The celebrated title-page equation of Crowley’s Liber 777: Achath Ruach Elohim Chayyim (409 + 214 + 86 + 68 = 777, from Sefer Yetzirah 1:9) equals Olam ha-Qelippoth ("The World of Husks/Shells", 146 + 631 = 777).',
    dillonSpark:
      'The Spirit of the Living Gods and the World of Empty Shells both equal 777—meaning the sacred and the discarded sit at the exact same weight until light wakes them up.',
    coalbucketDeadpan:
      'A world of empty shells sounds like Kensington Market on garbage pickup morning. Watch out for lobster claws.'
  },
  {
    value: 801,
    hebrewOrGreek: 'Α + Ω = ΠΕΡΙΣΤΕΡΑ',
    transliteration: 'Alpha + Omega = Peristera',
    meaning: 'First + Last (1 + 800 = 801) equals Dove (80+5+100+10+200+300+5+100+1 = 801)',
    crowleyNote:
      'Ancient Greek Isopsephy preserved in Liber 500: Alpha (1) + Omega (800) = 801, the exact sum of ΠΕΡΙΣΤΕΡΑ ("Dove", sacred bird of Venus/Aphrodite and the Spirit).',
    dillonSpark:
      'Beginning plus End equals a single Dove! That makes me picture one quiet pigeon sitting on the Osgoode Hall iron fence, somehow holding the whole alphabet together.',
    coalbucketDeadpan:
      'In Toronno, that dove is an unfeathered chicken piece staring back at you from a storm drain. Do not confuse it with Aphrodite.'
  },
  {
    value: 888,
    hebrewOrGreek: 'ΙΗΣΟΥΣ',
    transliteration: 'Iesous',
    meaning: 'Jesus in Greek Isopsephy (10+8+200+70+400+200 = 888)',
    crowleyNote:
      'Classic Greek Isopsephy cited in Liber 500 and Liber 777: ΙΗΣΟΥΣ (10+8+200+70+400+200 = 888), traditionally contrasted with the solar 666 and the Ogdoad (888) of Tiphareth’s redeeming octave.',
    dillonSpark:
      'Eight-eight-eight feels like an octave rising higher—three eights stacked gently like lit windows in an old stone parish after midnight.',
    coalbucketDeadpan:
      'Eight hundred and eighty-eight is how many prayers it takes to survive one winter on the 501 Queen streetcar.'
  },
  {
    value: 999,
    hebrewOrGreek: 'בראשית אלהים',
    transliteration: 'Bereshit Elohim',
    meaning: '"In the Beginning, Elohim" (913 + 86 = 999); 9 × Aleph (111)',
    crowleyNote:
      'The opening two words of Genesis—Bereshit (2+200+1+300+10+400 = 913) + Elohim (1+30+5+10+40 = 86)—sum to 999, which equals 9 × 111 (Aleph in full, Yesod/Ninefold Wonder) and 3 × 333.',
    dillonSpark:
      'Nine hundred and ninety-nine—right on the threshold of a thousand! "In the beginning, Elohim" is nine times Wonder, still paused just before everything spills over.',
    coalbucketDeadpan:
      'Nine hundred and ninety-nine is one dollar shy of a thousand, and you still cannot afford first-and-last-month’s rent for a bookstore.'
  },
  {
    value: 4,
    hebrewOrGreek: 'ד',
    transliteration: 'Daleth',
    meaning: 'Door (4); Venus, Path 14 (Chokmah to Binah), Atu III The Empress',
    crowleyNote:
      'Daleth (value 4) bridges the highest horizontal path from Chokmah to Binah as Venus and Atu III The Empress, matching Chesed (the 4th Sephirah) and the four elemental worlds.',
    dillonSpark:
      'Four is a plain wooden door standing open between Wisdom and Understanding. That makes every quiet porch light on Spadina look welcoming.',
    coalbucketDeadpan:
      'Close that sacred door behind you, Dillon. You are letting the November lake draft straight onto my toes.'
  },
  {
    value: 5,
    hebrewOrGreek: 'ה',
    transliteration: 'Heh',
    meaning: 'Window (5); Aquarius, Path 28 (Netzach to Yesod), Atu XVII The Star',
    crowleyNote:
      'Confirmed by Liber AL I:57 ("All these old letters of my Book are aright; but Tzaddi is not the Star"), Heh (value 5) governs Path 28, Aquarius, and Atu XVII The Star, alongside Geburah (5th Sephirah) and the Pentagram.',
    dillonSpark:
      'Heh means Window, and it holds The Star. Even a cramped basement apartment becomes an observatory if you wipe the steam off the glass.',
    coalbucketDeadpan:
      'Five is also the exact number of minutes you have before Foreman Malachi notices you staring out that window.'
  },
  {
    value: 8,
    hebrewOrGreek: 'ח',
    transliteration: 'Cheth',
    meaning: 'Fence / Enclosure (8); Cancer, Path 18 (Binah to Geburah), Atu VII The Chariot',
    crowleyNote:
      'Cheth (value 8) rules Cancer and Path 18 as Atu VII The Chariot, bearer of the Sangraal; spelled in full (חית = 8+10+400) it sums to 418 (ABRAHADABRA). Also Hod (8th Sephirah).',
    dillonSpark:
      'A humble fence-letter holding 418 inside its full spelling feels like a sturdy coat pocket carrying something much brighter than spare change.',
    coalbucketDeadpan:
      'Eight hours of sleep would be a greater miracle than a Chariot, and you have not seen either one since October.'
  },
  {
    value: 9,
    hebrewOrGreek: 'ט',
    transliteration: 'Teth',
    meaning: 'Serpent (9); Leo, Path 19 (Chesed to Geburah), Atu XI Lust',
    crowleyNote:
      'Teth (value 9) governs Leo and Path 19 as Atu XI Lust (Babalon riding the Beast), matching Yesod (9th Sephirah) and Hadit’s ninefold generative flame.',
    dillonSpark:
      'Nine links Leo’s joy with the quiet foundation of Yesod, showing that honest enthusiasm holds up more weight than solemn worry.',
    coalbucketDeadpan:
      'Nine is how many mismatched buttons you dropped under the cutting table this week. Pick them up before someone slips.'
  },
  {
    value: 15,
    hebrewOrGreek: 'יה = הוד',
    transliteration: 'Yah = Hod',
    meaning: 'Divine Name of Chokmah (10+5 = 15) equals Splendour / Hod (5+6+4 = 15)',
    crowleyNote:
      'Yah (Yod 10 + Heh 5 = 15) is the Divine Name of Chokmah, matching Hod (the 8th Sephirah, Mercury, 5+6+4 = 15) and the magic constant of every row, column, and diagonal in the 3x3 Kamea of Saturn.',
    dillonSpark:
      'Chokmah’s crisp two-letter Name weighs the exact same fifteen as Hod and Saturn’s magic square, proving clear intellect and quiet structure belong together.',
    coalbucketDeadpan:
      'Fifteen cents used to buy a decent pretzel. Try bringing that up to Saturn.'
  },
  {
    value: 20,
    hebrewOrGreek: 'כ = יוד',
    transliteration: 'Kaph = Yod (in full)',
    meaning: 'Grasping Palm (20) equals Yod spelled in full (10+6+4 = 20); Atu X Fortune',
    crowleyNote:
      'Kaph (value 20) governs Jupiter, Path 21 (Chesed to Netzach), and Atu X Fortune, equal to Yod spelled in full (יוד = 10+6+4 = 20), showing how one tiny seed opens into the turning Wheel.',
    dillonSpark:
      'A single seed-letter Yod unfolds right into the Wheel of Fortune at twenty, like one small kindness turning an entire bad week around.',
    coalbucketDeadpan:
      'Twenty is how many stairs down to the basement laundry room, and the Wheel of Fortune always eats my loonies.'
  },
  {
    value: 28,
    hebrewOrGreek: 'כח = יחדו',
    transliteration: 'Koach = Yachdav',
    meaning: 'Strength / Power (20+8 = 28) equals Together / United (10+8+4+6 = 28)',
    crowleyNote:
      'In Liber 500 and The Book of Lies Ch. 28 ("The Pole-Star"), Koach ("Power", Kaph 20 + Cheth 8 = 28) equals Yachdav ("Together", 10+8+4+6 = 28) and the 28 lunar mansions.',
    dillonSpark:
      'Power and Together share the exact same twenty-eight. Real strength never needs to shove anybody off the sidewalk.',
    coalbucketDeadpan:
      'Twenty-eight days in February, and every single one of them feels like sixty in Toronno slush.'
  },
  {
    value: 30,
    hebrewOrGreek: 'ל = יהודה',
    transliteration: 'Lamed = Yehudah',
    meaning: 'Ox-goad (30) equals Judah (10+5+6+4+5 = 30); Atu VIII Adjustment',
    crowleyNote:
      'Lamed (value 30) rules Libra (Venus rules, Saturn exalted), Path 22 (Geburah to Tiphareth), and Atu VIII Adjustment, the feathered balance of Ma’at and partner to Atu 0 The Fool.',
    dillonSpark:
      'Thirty balances the fiery rigour of Geburah with the warm heart of Tiphareth, leaving room for honesty without cruelty.',
    coalbucketDeadpan:
      'Thirty minutes for lunch, minus ten minutes walking to the kettle, equals twenty minutes chewing cold toast.'
  },
  {
    value: 40,
    hebrewOrGreek: 'מ = חלב',
    transliteration: 'Mem = Chalab',
    meaning: 'Water (40) equals Milk (8+30+2 = 40); Atu XII The Hanged Man',
    crowleyNote:
      'Mem (value 40) is the Mother letter of Water on Path 23 (Geburah to Hod), Atu XII The Hanged Man, equalling Chalab ("Milk", 40) and Goel ("Redeemer", 3+6+1+30 = 40).',
    dillonSpark:
      'Water, Milk, and Redeemer all meet at forty, turning the Hanged Man’s dark flood into something quietly nourishing.',
    coalbucketDeadpan:
      'Forty days of rain sounds familiar. Check the gutter outside Spadina before praising Water.'
  },
  {
    value: 44,
    hebrewOrGreek: 'דם = חול',
    transliteration: 'Dam = Chol',
    meaning: 'Blood (4+40 = 44) equals Phoenix / Sand (8+6+30 = 44)',
    crowleyNote:
      'Keystone equation of Crowley’s Liber XLIV (The Mass of the Phoenix, Book of Lies Ch. 44): Dam ("Blood", Daleth 4 + Mem 40 = 44) equals Chol ("Phoenix / Sand", Cheth 8 + Vau 6 + Lamed 30 = 44).',
    dillonSpark:
      'Blood and Phoenix sharing forty-four explains why walking through crimson Toronno feels less like an ending and more like waking up.',
    coalbucketDeadpan:
      'Forty-four is the collar size of the last wizard cape you hemmed. Stop turning tailoring measurements into liturgy.'
  },
  {
    value: 49,
    hebrewOrGreek: 'אל חי',
    transliteration: 'El Chai',
    meaning: 'Living God (1+30 + 8+10 = 49); 7 squared, Netzach Kamea & 49 Petals',
    crowleyNote:
      'El Chai ("Living God", part of Yesod’s Divine Name Shaddai El Chai, 31 + 18 = 49) equals 7 x 7, the 49 squares of the Venus Kamea, the 49 petals of Babalon’s Rose (Book of Lies Ch. 49), and the 49 Good Angels of the 7x7 Enochian Tables (opening the 48 Calls).',
    dillonSpark:
      'Seven times seven turns into "Living God" and a forty-nine-petalled rose. Even multiplication tables bloom when Venus runs them.',
    coalbucketDeadpan:
      'Forty-nine dollars is what a decent wool scarf costs on Queen West, and yours still has a moth hole.'
  },
  {
    value: 56,
    hebrewOrGreek: 'נו = יום',
    transliteration: 'Nu = Yom',
    meaning: 'Nuit (50+6 = 56) equals Day (10+6+40 = 56); the 56 Minor Arcana',
    crowleyNote:
      'In Liber AL I:24 ("Divide, add, multiply, and understand") and Liber 500, Nu (Nuit, Nun 50 + Vau 6 = 56) equals Yom ("Day", 10+6+40 = 56) and matches the exact count of the 56 Minor Arcana cards.',
    dillonSpark:
      'Nuit’s night-sky name equals "Day" at fifty-six, the exact number of Minor cards scattered through Toronno’s alleys.',
    coalbucketDeadpan:
      'Fifty-six Minor cards and you still cannot find your own housekeys without patting four coat pockets.'
  },
  {
    value: 60,
    hebrewOrGreek: 'ס = גאון',
    transliteration: 'Samekh = Gaon',
    meaning: 'Prop / Tent-Peg (60) equals Majesty / Pride (3+1+6+50 = 60); Atu XIV Art',
    crowleyNote:
      'Samekh (value 60) governs Sagittarius, Path 25 (Tiphareth to Yesod), and Atu XIV Art, where the arrow of pure aspiration pierces the rainbow veil during the alchemical wedding.',
    dillonSpark:
      'Sixty is a simple wooden tent-peg holding up the entire alchemical pavilion of Art. Good craft starts with sturdy supports.',
    coalbucketDeadpan:
      'Sixty minutes in an hour, and Foreman Malachi manages to squeeze ninety minutes of complaining into every single one.'
  },
  {
    value: 67,
    hebrewOrGreek: 'בינה = זין',
    transliteration: 'Binah = Zayin (in full)',
    meaning: 'Understanding (2+10+50+5 = 67) equals Zayin spelled in full (7+10+50 = 67)',
    crowleyNote:
      'Binah (3rd Sephirah, Saturn, the Great Sea, 2+10+50+5 = 67) equals Zayin spelled in full (7+10+50 = 67, Path 17, Atu VI The Lovers, which descends directly from Binah to Tiphareth).',
    dillonSpark:
      'Understanding weighs sixty-seven, exact twin to the Lovers’ sword that divides unity only so two hearts can recognize each other.',
    coalbucketDeadpan:
      'Sixty-seven is the exact temperature in Fahrenheit that stops my cast-iron joints from creaking.'
  },
  {
    value: 81,
    hebrewOrGreek: 'אנכי = כסא',
    transliteration: 'Anoki = Kisse',
    meaning: 'I (1+50+20+10 = 81) equals Throne (20+60+1 = 81); 9 squared, Lunar Kamea',
    crowleyNote:
      'In Sepher Sephiroth, Anoki ("I", opening word of the Decalogue, 81) equals Kisse ("Throne", 81) and 9 x 9, the 81 cells of the Magic Square of Luna in Yesod.',
    dillonSpark:
      'Every ordinary "I" shares eighty-one with a royal Throne, which means even a tired tailor walking home holds his own quiet dignity.',
    coalbucketDeadpan:
      'Your throne on Spadina is a wobbly three-legged wooden stool. Do not lean back too far.'
  },
  {
    value: 90,
    hebrewOrGreek: 'צ = מים = מלך',
    transliteration: 'Tzaddi = Mayim = Melek',
    meaning: 'Fish-hook (90) = Water (40+10+40 = 90) = King (40+30+20 = 90); Atu IV The Emperor',
    crowleyNote:
      'Tzaddi (value 90) is assigned by Liber AL I:57 to Path 15 (Chokmah to Tiphareth), Aries, and Atu IV The Emperor ("Tzaddi is not the Star"), sharing 90 directly with Melek ("King") and Mayim ("Waters").',
    dillonSpark:
      'Tzaddi literally equals "King" at ninety! No wonder Crowley laughed when old decks misplaced it on The Star instead of The Emperor.',
    coalbucketDeadpan:
      'Ninety degrees is a clean right angle, which is more than I can say for the hem on your last cloak.'
  },
  {
    value: 100,
    hebrewOrGreek: 'ק = כף',
    transliteration: 'Qoph = Kaph (in full)',
    meaning: 'Back of the Head (100) equals Kaph spelled in full (20+80 = 100); Atu XVIII The Moon',
    crowleyNote:
      'Qoph (value 100) rules Pisces, Path 29 (Netzach to Malkuth), and Atu XVIII The Moon, matching Kaph spelled in full (20+80 = 100) and the 100 years of sleep before the scarab Khephra brings dawn.',
    dillonSpark:
      'One hundred marks the midnight tunnel of Pisces where Khephra rolls the hidden sun patiently beneath Lake Aleister.',
    coalbucketDeadpan:
      'One hundred percent chance of damp shoes tonight, Dillon. No astrology required.'
  },
  {
    value: 130,
    hebrewOrGreek: 'עין = סיני = סלם = פן',
    transliteration: 'Ayin = Sinai = Sulam = Pan',
    meaning: 'Eye (70+10+50 = 130) = Sinai (60+10+50+10 = 130) = Ladder (60+30+40 = 130) = Pan (80+50 = 130)',
    crowleyNote:
      'Ayin spelled in full (130, Path 26, Capricorn, Atu XV The Devil) equals Sinai (the holy mountain), Sulam (Jacob’s Ladder), and Pan (Peh 80 + Nun 50 = 130), uniting vision, ascent, and wild creative joy.',
    dillonSpark:
      'The Eye, the Mountain, the Ladder, and laughing Pan all add up to 130! Even Atu XV turns out to be a staircase upward.',
    coalbucketDeadpan:
      'One hundred and thirty steps up Casa Loma ridge in wet boots, and you will be praying for a streetcar instead of Pan.'
  },
  {
    value: 148,
    hebrewOrGreek: 'נצח = קמח = פסח',
    transliteration: 'Netzach = Qemach = Pesach',
    meaning: 'Victory (50+90+8 = 148) = Flour (100+40+8 = 148) = Passover (80+60+8 = 148)',
    crowleyNote:
      'Netzach (7th Sephirah, Venus, sphere of the four Sevens in the Minor Arcana, 50+90+8 = 148) shares 148 with Qemach ("Flour / Daily Bread") and Pesach ("Passing Over / Liberation").',
    dillonSpark:
      'Victory, daily flour, and liberation all weigh 148. Warm bread on a kitchen table really is Venus’s quiet triumph.',
    coalbucketDeadpan:
      'If victory equals flour, then go bake a loaf instead of muttering Hebrew at the streetlamps.'
  },
  {
    value: 200,
    hebrewOrGreek: 'ר = עצם',
    transliteration: 'Resh = Etzem',
    meaning: 'Head (200) equals Bone / Essence / Substance (70+90+40 = 200); Atu XIX The Sun',
    crowleyNote:
      'Resh (value 200) governs Sol, Path 30 (Hod to Yesod), and Atu XIX The Sun, also giving its name to Liber Resh vel Helios (Liber CC) and equalling Etzem ("Essence / Bone", 200).',
    dillonSpark:
      'The Sun-letter Resh equals "Essence" and "Bone" at two hundred, reminding us that daylight belongs down inside our own marrow.',
    coalbucketDeadpan:
      'Two hundred stitches per seam is the essence of your job until morning, Herr Philosopher.'
  },
  {
    value: 216,
    hebrewOrGreek: 'גבורה = אריה = דביר',
    transliteration: 'Geburah = Aryeh = Debir',
    meaning: 'Severity (3+2+6+200+5 = 216) = Lion (1+200+10+5 = 216) = Holy of Holies (4+2+10+200 = 216)',
    crowleyNote:
      'Geburah (5th Sephirah, Mars, 216) equals Aryeh ("Lion", 216), Debir ("Inner Sanctuary", 216), 6 cubed (6 x 6 x 6), and the 216 letters of the 72 triple-letter Names of God (Shemhamphorasch).',
    dillonSpark:
      'Strength, Lion, and Inner Sanctuary all cube six cleanly into 216, proving discipline protects the quiet room at the heart of the temple.',
    coalbucketDeadpan:
      'Six cubed is 216, and six cups of bitter Spadina coffee is heartburn. Know the difference.'
  },
  {
    value: 360,
    hebrewOrGreek: 'שין',
    transliteration: 'Shin (in full)',
    meaning: 'Shin spelled in full (300+10+50 = 360); 360 Degrees of the Zodiac Circle',
    crowleyNote:
      'Shin (Path 31, Fire and Spirit, Atu XX The Aeon) spelled in full as Shin-Yod-Nun sums to 360, the complete circle of the Zodiac through which the solar Aeon turns.',
    dillonSpark:
      'Spell the fire-letter of the New Aeon in full and it draws a full 360-degree horizon around Toronno.',
    coalbucketDeadpan:
      'Three hundred and sixty degrees is also how far you spun around looking for your spectacles when they were on your forehead.'
  },
  {
    value: 406,
    hebrewOrGreek: 'תו = אתה',
    transliteration: 'Tau (in full) = Atah',
    meaning: 'Tau spelled in full (400+6 = 406) equals "Thou" (1+400+5 = 406)',
    crowleyNote:
      'Tau (Path 32, Saturn/Earth, Atu XXI The Universe) spelled in full (400 + 6 = 406) equals Atah ("Thou", 1+400+5 = 406), the opening word of the Qabalistic Cross ("Ateh") and half of "Atah Hua" (406 + 12 = 418).',
    dillonSpark:
      'The final letter of the Universe literally spells "Thou," turning the whole cosmos into a direct, gentle greeting.',
    coalbucketDeadpan:
      'Thou art standing in a puddle again, Dillon. Step onto the dry curb.'
  },
  {
    value: 1081,
    hebrewOrGreek: 'תפארת',
    transliteration: 'Tiphareth',
    meaning: 'Beauty (400+80+1+200+400 = 1081); 6th Sephirah, Heart of the Tree of Life',
    crowleyNote:
      'Tiphareth (the 6th Sephirah, Sol, center of equilibrium and seat of the Holy Guardian Angel) sums to 1081, the 46th triangular number (46 x 47 / 2 = 1081), harmonizing all surrounding Sephiroth.',
    dillonSpark:
      'Beauty sits right at the heart of the Tree as a clean triangular number, holding every noisy corner of the city in warm balance.',
    coalbucketDeadpan:
      'One thousand and eighty-one is how many grey wool threads are stuck to my iron handle right now. Brush me off.'
  }
];

export const DILLON_BOOKSTORE_BLUEPRINTS: DillonBookstoreBlueprint[] = [
  {
    id: 'blueprint_01_kettle_counter',
    sectionName: 'The Kettle & Brass Bell Counter',
    shelfSign: 'Tea Is Always On — Take a Mug Before Browsing',
    dillonDream:
      'Right beside the oak cashbox sits an electric kettle that never runs out of boiling black tea, three chipped porcelain mugs with gold-painted cracks, and a small brass bell nobody is allowed to ring harshly.'
  },
  {
    id: 'blueprint_02_coworker_chairs',
    sectionName: 'The Spadina Coworkers’ Armchair Corner',
    shelfSign: 'Reserved for Garment-Loft Feet & Off-Shift Coats',
    dillonDream:
      'Four deep velvet armchairs I’d reupholster myself using clean remnant bolts from the Spadina sweatshop—plus a wicker basket of dry wool socks by the radiator for anyone walking in with ankle-deep red runoff in their boots.'
  },
  {
    id: 'blueprint_03_ewk_table',
    sectionName: 'Ewk’s Reserved Window Table',
    shelfSign: 'Saved for Ewk (Even If the Time Was Never Set)',
    dillonDream:
      'A small round oak table right against the rain-streaked front glass, with two warm lamps, a sharpened cedar pencil, and a saucer of shortbread—just in case Ewk finally walks past the window and recognizes my handwriting on the sign.'
  },
  {
    id: 'blueprint_04_crowley_thelema',
    sectionName: 'Thelema & Liber 777 Alcove',
    shelfSign: 'Every Man and Every Woman Is a Star — Check Your Arithmetic',
    dillonDream:
      'Clothbound copies of The Book of Thoth, Liber AL vel Legis, and Sepher Sephiroth with magnifying glasses dangling from silk ribbons, plus a polite index card reminding newcomers that Tzaddi is The Emperor (IV) and Heh is The Star (XVII).'
  },
  {
    id: 'blueprint_05_oswald_wirth',
    sectionName: 'Oswald Wirth & French Symbolist Tarot Shelf',
    shelfSign: 'Le Tarot des Imagiers du Moyen Âge — Handle Gently',
    dillonDream:
      'A cedar bookcase devoted to Oswald Wirth’s gilded French paperbacks, medieval woodcut plates, and Le Symbolisme Hermétique—smelling faintly of beeswax polish and quiet afternoons where nobody asks what you earn per hour.'
  },
  {
    id: 'blueprint_06_lotman_semiosphere',
    sectionName: 'Yuri Lotman & The Semiosphere Nook',
    shelfSign: 'Where Signs Cross the Border & Learn New Names',
    dillonDream:
      'Universe of the Mind, Tartu-Moscow structuralism, and a tiny chalkboard where customers can map Toronno’s own semiosphere—showing how a wet velvet wizard sleeve on Spadina translates into a Qabalistic cipher on Queen West.'
  },
  {
    id: 'blueprint_07_zen_direct_mind',
    sectionName: 'Zen & Sudden Awakening Crate',
    shelfSign: 'Nothing Holy, Wide Emptiness — Mind the Broom',
    dillonDream:
      'Huang Po, Linji, Dōgen, and The Gateless Gate set low on an unvarnished cedar plank beside a straw broom. Coalbucket swears this whole section ought to be one empty shelf and a bucket of cold water.'
  },
  {
    id: 'blueprint_08_nietzsche_hammer',
    sectionName: 'Knee-Ache & The Gay Science Bay',
    shelfSign: 'Philosophizing With a Tuning Fork (Please Do Not Dent the Pine)',
    dillonDream:
      'Thus Spoke Zarathustra, The Birth of Tragedy, and The Gay Science arranged beside a little brass tuning fork on a cord—so anyone can tap hollow idols softly before deciding whether to bring them home.'
  },
  {
    id: 'blueprint_09_christian_mysticism',
    sectionName: 'Christian Mysticism & The Cloud of Unknowing',
    shelfSign: 'Eckhart, Porete, Julian & All Will Be Well',
    dillonDream:
      'Meister Eckhart, Marguerite Porete, Julian of Norwich, Pseudo-Dionysius, and Jacob Böhme lit by a single beeswax taper set inside an old Spadina sewing-machine oil saucer.'
  },
  {
    id: 'blueprint_10_hellenic_philosophy',
    sectionName: 'Hellenic & Neoplatonic Colonnade',
    shelfSign: 'Plotinus, Iamblichus, Heraclitus — Lexicon Chained for Friends',
    dillonDream:
      'Plotinus’s Enneads, Iamblichus’s De Mysteriis, Proclus, and Plato’s Timaeus beside a lectern holding a battered Liddell & Scott Greek lexicon and a soft cushion for anyone resting aching knees.'
  },
  {
    id: 'blueprint_11_animal_magnetism',
    sectionName: 'Mesmer-Eyes, Puysé-Gourd & Du Potet’s Baquet Cabinet',
    shelfSign: 'Animal Magnetism & Lucid Somnambulism (No Streetcar Hypnosis)',
    dillonDream:
      'Eighteenth-century Mesmeric treatises, Baron du Pot-Kettle’s Magic Unveiled, and copper-wire bookmarks—plus a gentle house rule forbidding anyone from making magnetic passes over the tea kettle.'
  },
  {
    id: 'blueprint_12_egyptian_kemet',
    sectionName: 'Kemetic & Papyrus of Ani Gallery',
    shelfSign: 'Coming Forth by Day — Keep Your Heart Lighter Than a Feather',
    dillonDream:
      'Modern translations of the Pyramid Texts, Coffin Texts, and Papyrus of Ani alongside tiny blue faience scarab paperweights—a bright oasis whenever Toronno’s grey drizzle makes the street feel a thousand years old.'
  },
  {
    id: 'blueprint_13_lighting_plan',
    sectionName: 'The 2200K Brass Sconce Lighting Plan',
    shelfSign: 'Zero Fluorescent Tubes Allowed Past This Threshold',
    dillonDream:
      'Never a single buzzing white tube like Floor Two on Spadina—only warm brass banker’s lamps, pleated parchment shades, and soft pools of amber glow reflecting off the crimson rain outside.'
  },
  {
    id: 'blueprint_14_rain_drying_rack',
    sectionName: 'The Ankle-Boot & Coat Drying Vestibule',
    shelfSign: 'Leave Toronno’s Red Puddles by the Grate',
    dillonDream:
      'A heated cast-iron boot grate right inside the front door, heavy cedar coat hangers, and six pairs of felt house slippers embroidered with tiny crooked hexagrams.'
  },
  {
    id: 'blueprint_15_hermetic_alchemy',
    sectionName: 'Hermeticism & Alchemical Emblems',
    shelfSign: 'As Above, So Below — Musical Scores Included',
    dillonDream:
      'The Corpus Hermeticum, Splendor Solis, and Michael Maier’s Atalanta Fugiens propped open on wooden easels so visitors can read the copperplate emblems and quietly hum the three-part alchemical fugues.'
  },
  {
    id: 'blueprint_16_qabalah_gematria',
    sectionName: 'The Gematria & Tree of Life Workbench',
    shelfSign: 'Scratchpads, Fountain Pens & Lemon Drops for Dizzy Calculators',
    dillonDream:
      'A wide pine table stocked with squared graph pads, steel-nibbed pens, a 22-bead wooden abacus, and a glass jar of lemon drops for anyone whose eyes cross trying to crack 718.'
  },
  {
    id: 'blueprint_17_chicken_free_pantry',
    sectionName: 'The Staff Shortbread & Tea Pantry',
    shelfSign: 'Oatcakes, Cardamom & Strictly Zero Unfeathered Poultry',
    dillonDream:
      'Tin canisters of cardamom black tea, butter shortbread, and pickled beets tucked behind the counter—with a sworn pledge that no unfeathered chicken pieces will ever serve as bookmarks or currency here.'
  },
  {
    id: 'blueprint_18_bargain_zine_bin',
    sectionName: 'The $1 Toronno Pamphlet & Midnight Zine Crate',
    shelfSign: 'Stapled Essays, Kensington Broadsides & Shift-Worker Poetry',
    dillonDream:
      'A milk-crate by the front counter filled with hand-stapled zines, margin-notes rescued from garment-district lockers, and odd little pamphlets written at 4 a.m. by people who simply couldn’t sleep.'
  },
  {
    id: 'blueprint_19_coalbucket_stool',
    sectionName: 'Coalbucket’s Corner Stool & Reality Bell',
    shelfSign: 'Sit Here If You Need Someone to Tell You to Wash Your Face',
    dillonDream:
      'A sturdy iron footstool wedged near the warm radiator—just the right height for an imaginary grumpy German companion to sit, scowl at my Hebrew notes, and remind everyone to drink water and eat dinner.'
  },
  {
    id: 'blueprint_20_music_turntable',
    sectionName: 'The Quiet Vinyl & Plainchant Shelf',
    shelfSign: 'Satie, Bach & Distant Lake Foghorns at Low Volume',
    dillonDream:
      'A belt-drive turntable spinning scratched Erik Satie records, solo cello partitas, and old Harbourfront foghorn field-recordings—never loud enough to drown out the rain tapping on the skylight.'
  },
  {
    id: 'blueprint_21_bookbinding_repair',
    sectionName: 'The Linen Thread & Spine Mending Bench',
    shelfSign: 'Drowned Paperbacks Rescued Here Free of Charge',
    dillonDream:
      'Bone folders, wheat-paste jars, marbled endpapers, and spools of waxed linen thread brought straight from Spadina—turning twelve years of sweatshop stitching into something that heals torn books instead of robes.'
  },
  {
    id: 'blueprint_22_notebook_archive',
    sectionName: 'Dillon’s "Things Connected at 3 A.M." Guestbook',
    shelfSign: 'Write Down Two Unrelated Things That Suddenly Rhymed',
    dillonDream:
      'A thick clothbound ledger chained gently to the counter where any lonely Toronno passerby can jot down a strange coincidence, a line from Knee-Ache, or the exact color of a streetcar spark.'
  },
  {
    id: 'blueprint_23_midnight_reading_hours',
    sectionName: 'The Insomniac Reading Room & Window Seat',
    shelfSign: 'Open Dusk Till First Streetcar — No Punch-Clocks Inside',
    dillonDream:
      'A deep cushioned window bench lined with extra wool blankets for night-shift tailors, lost students, and half-awake mystics who just need somewhere warm to sit until morning.'
  },
  {
    id: 'blueprint_24_closed_sign',
    sectionName: 'The Brass "Out Walking With Ewk" Door Sign',
    shelfSign: 'Back Before the Kettle Cools (Thermos on the Step)',
    dillonDream:
      'A heavy reversible brass placard I’d flip only once a week to go walk down Spadina with Ewk—leaving a silver thermos of hot tea on the doorstep just in case a tired friend comes knocking anyway.'
  }
];
