/**
 * Scholarly Archive of Aleister Crowley's Enochian Aethyrs (Liber 418),
 * Selected Chapters of The Book of Lies (Liber 333), and 40 Hermetic-Semiotic Axioms
 * as catalogued by Dillon across rain-slick, blood-puddled Toronno.
 */

export interface CrowleyAethyrEntry {
  number: number;
  name: string;
  title: string;
  crowleyCore: string;
  toronnoEcho: string;
  dillonReflection: string;
}

export interface BookOfLiesChapterEntry {
  chapter: number;
  greekNumeral: string;
  title: string;
  gematriaOrLogic: string;
  dillonComment: string;
}

export interface HermeticSemioticAxiom {
  id: string;
  axiom: string;
  tradition: string;
  crowleyLink: string;
  dillonNote: string;
}

export const CROWLEY_THIRTY_AETHYRS: {
  number: number;
  name: string;
  title: string;
  crowleyCore: string;
  toronnoEcho: string;
  dillonReflection: string;
}[] = [
  {
    number: 30,
    name: 'TEX',
    title: 'The Cry of the 30th Aethyr, which is called TEX',
    crowleyCore:
      'Scryed in Mexico in 1900, TEX is the outermost sphere touching Assiah. Crowley beholds a four-faced angelic sentinel above a blue-ringed mountain and Harpocrates standing silent upon the lotus above the crocodile—signifying that every mystical ascent begins inside the dense crust of ordinary sensation.',
    toronnoEcho:
      'Matches the threshold of the Spadina garment sweatshop at dusk, where ankle-deep crimson puddle-water laps the threshold while four neon signs hum like elemental cherubim.',
    dillonReflection:
      'Starting at the thirtieth ring feels strangely comforting—even the great cosmic ladder begins right where your boots are damp and your rent is overdue.'
  },
  {
    number: 29,
    name: 'RII',
    title: 'The Cry of the 29th Aethyr, which is called RII',
    crowleyCore:
      'Also scryed in Mexico in 1900, RII reveals a crystal stone and a sword-bearing angel who halts the seer at the astral gate. Crowley learns that curiosity alone cannot force the higher Aires; the astral vehicle must first be disciplined by strict magical equilibrium.',
    toronnoEcho:
      'Echoes the stern turnstile at Union Station Crypt, where an uncharged Presto card flashes amber and demands proof of sincere transit before any subterranean passage opens.',
    dillonReflection:
      'I got turned back at RII in spirit the same way I get turned back at the Dundas streetcar door when I forget my fare—honestly, the angel is politer than the inspector.'
  },
  {
    number: 28,
    name: 'BAG',
    title: 'The Cry of the 28th Aethyr, which is called BAG',
    crowleyCore:
      'Resumed in Bou-Saada, Algeria on November 23, 1909 after nine years of magical probation, BAG presents a black eagle, a blazing triangle, and the Angel of the Threshold demanding that the adept relinquish old-Aeon sentimental consolation.',
    toronnoEcho:
      'Resonates along Harbourfront Black Quay, where gulls circle the dark water like pale drafts of eagles while the wind strips polite excuses from your coat.',
    dillonReflection:
      'Nine years between RII and BAG makes me feel much better about how long it takes me to finish hemming a single velvet cloak on Spadina.'
  },
  {
    number: 27,
    name: 'ZAA',
    title: 'The Cry of the 27th Aethyr, which is called ZAA',
    crowleyCore:
      'An angel bearing a green crescent banner reveals the subtle equilibrium of praise and blame. Above the lower astral mirror of Yesod-Malkuth, moralizing vanity melts into steady observation of necessity.',
    toronnoEcho:
      'Mirrored in Osgoode Hall’s iron fence, where legal pomp and late-night streetlamp reflections look identical in the puddles on Queen Street.',
    dillonReflection:
      'It is gentle to realize the universe is not keeping a petty ledger of my awkward pauses—just balancing scales I barely know how to read.'
  },
  {
    number: 26,
    name: 'DES',
    title: 'The Cry of the 26th Aethyr, which is called DES',
    crowleyCore:
      'A towering basalt mountain crowned by a winged Sphinx guarded by the four Kerubic powers of Bull, Lion, Eagle, and Man. Its secret is the fourfold Sphinx-maxim—To Know, To Will, To Dare, To Keep Silence—solved only when personal dread burns clear.',
    toronnoEcho:
      'Stands like Casa Loma Ridge above Dupont Escarpment, stone turrets brooding over Toronno’s winter mist while silent chimneys keep watch.',
    dillonReflection:
      'I have "To Keep Silence" mostly down, mostly because Coalbucket refuses to stop talking whenever I open my mouth.'
  },
  {
    number: 25,
    name: 'VTI',
    title: 'The Cry of the 25th Aethyr, which is called VTI',
    crowleyCore:
      'Often spelled UTI, the twenty-fifth Aethyr unveils a great white eagle between twin temple pillars. It warns how the unsteadied Astral Light refracts one True Will into warring petty whims unless aligned with the central solar shaft.',
    toronnoEcho:
      'Appears between the twin brick towers of St. James Nave, where neon glare splits into red and violet halos across wet cobblestones.',
    dillonReflection:
      'Half my exhaustion comes from trying to want six contradictory things at once; VTI feels like remembering that one clean walk home is enough.'
  },
  {
    number: 24,
    name: 'NIA',
    title: 'The Cry of the 24th Aethyr, which is called NIA',
    crowleyCore:
      'A veiled female figure weaves the star-strewn mantle of space. Crowley sees that distance, loneliness, and division in Assiah are merely pleated folds in one continuous garment of Nuit.',
    toronnoEcho:
      'Feels like Spadina’s midnight bolts of midnight-blue wool unrolling across cutting tables, hiding whole constellations in cheap chalk lines.',
    dillonReflection:
      'If separation is just a fold in the cloth, maybe everybody I miss in Toronno is only one seam away.'
  },
  {
    number: 23,
    name: 'TOR',
    title: 'The Cry of the 23rd Aethyr, which is called TOR',
    crowleyCore:
      'A roaring wheel of living fire and a fierce lion-headed angel embody solar-martial rigor. Spiritual lethargy is scorched away so that the Will becomes incandescent rather than merely decorative.',
    toronnoEcho:
      'Burns inside the Distillery Crucible’s copper stills, where amber steam hisses through riveted pipes under soot-darkened brick arches.',
    dillonReflection:
      'Even Toronno’s damp chill turns warm if you stand close enough to someone who actually cares about their craft.'
  },
  {
    number: 22,
    name: 'LIN',
    title: 'The Cry of the 22nd Aethyr, which is called LIN',
    crowleyCore:
      'Displays the forty-nine-fold starry tablet and the fermenting, dynamic formula of Horus. Every star moves at full velocity along its proper curve without collision because its orbit is Love under Will.',
    toronnoEcho:
      'Hums through the Bathurst and Spadina streetcar wires at 2 a.m., sparks ticking overhead like forty-nine tiny constellations keeping schedule.',
    dillonReflection:
      'Watching two streetcars pass without scraping reminds me that orbits work best when nobody tries to steer somebody else’s track.'
  },
  {
    number: 21,
    name: 'ASP',
    title: 'The Cry of the 21st Aethyr, which is called ASP',
    crowleyCore:
      'A vast, passionless wind sweeps across a barren obsidian plain toward an empty throne, teaching a "taste-language" beyond conceptual chatter. Intellectual conceit dissolves before stark metaphysical emptiness.',
    toronnoEcho:
      'Blows straight off Lake Aleister across Harbourfront’s black piers, stripping every clever essay note right out of your mittens.',
    dillonReflection:
      'There is a strange tenderness in a wind that does not flatter you—it leaves just enough quiet to notice you are still breathing.'
  },
  {
    number: 20,
    name: 'KHR',
    title: 'The Cry of the 20th Aethyr, which is called KHR',
    crowleyCore:
      'Also written CHR in older Enochian tables, KHR reveals the blazing Wheel of the Cosmos and the peacock-plumed angel of Tiphareth. Here the radiance of the Sun-center dawns, heralding the Knowledge and Conversation of the Holy Guardian Angel.',
    toronnoEcho:
      'Shines briefly in the stained glass of Allan Glasshouse at midnight, where tropical ferns catch gold light beneath frosted domes.',
    dillonReflection:
      'Every time I glimpse Tiphareth in a greenhouse pane, I remember why I keep carrying these weird scraps of paper around Toronno.'
  },
  {
    number: 19,
    name: 'POP',
    title: 'The Cry of the 19th Aethyr, which is called POP',
    crowleyCore:
      'Crowley confronts dizzying paradoxes of identity and mutual consumption—child becomes mother, eater becomes eaten—breaking the ego’s neat grammatical boundaries before the higher ordeals begin.',
    toronnoEcho:
      'Echoes inside Kensington Market’s labyrinth of crates, where unfeathered chicken pieces, pickled jars, and stray philosophical flyers share one wet table.',
    dillonReflection:
      'Life in Toronno already reverses every category before breakfast; Crowley just wrote down the liturgy for it.'
  },
  {
    number: 18,
    name: 'ZEN',
    title: 'The Cry of the 18th Aethyr, which is called ZEN',
    crowleyCore:
      'A fair youth administers the mysterious sacraments of labour, wit, sin, and death. Crowley’s commentary links this Aethyr to the preparation of the Babe of the Abyss, who must surrender every hoarded spiritual medal.',
    toronnoEcho:
      'Tastes like stale rye toast and twelve-hour sweatshop tea drunk beside a lukewarm radiator on Adelaide Iron Lane.',
    dillonReflection:
      'Labour, wit, sin, and death—honestly that sounds like Tuesday night at the sewing bench, minus the fair youth.'
  },
  {
    number: 17,
    name: 'TAN',
    title: 'The Cry of the 17th Aethyr, which is called TAN',
    crowleyCore:
      'An angel like carven black diamond holds the Scales of Maat (TAN signifying the Balance), demonstrating that motion is an optical illusion of lower perception while true Equilibrium abides motionless at the center.',
    toronnoEcho:
      'Balances on the brass scales inside the St. Lawrence Arcade, where crimson liquid in the gutters reflects both tower lights equally.',
    dillonReflection:
      'If motion is an illusion, maybe pacing three miles through slush for one Tarot card is secretly a form of stillness.'
  },
  {
    number: 16,
    name: 'LEA',
    title: 'The Cry of the 16th Aethyr, which is called LEA',
    crowleyCore:
      'A crowned virgin rides a bull amid images of patient husbandry and earthly endurance, weaving Taurus, Virgo, and Libra into quiet consecration of daily labour to the Great Work.',
    toronnoEcho:
      'Walks calmly along Roncesvalles Ridge, where old brick bakeries still smell of yeast despite the red puddle-tide outside.',
    dillonReflection:
      'I really admire LEA—holiness that wears sturdy boots and keeps working gently without demanding trumpets.'
  },
  {
    number: 15,
    name: 'OXO',
    title: 'The Cry of the 15th Aethyr, which is called OXO',
    crowleyCore:
      'A dazzling pillar of scarlet fire, a whirling dancer, and the forty-nine-petalled Rose appear. OXO transmits the fiery, self-emptying current of the New Aeon to the Adeptus Major standing before the veil of Nemo.',
    toronnoEcho:
      'Flares inside the Wax Foundry on Liberty Street, where red tallow sparks whirl around brass molds in the dark.',
    dillonReflection:
      'Forty-nine petals of fire—and here I am happy if one wax candle stays lit against the draft from Bloor Street.'
  },
  {
    number: 14,
    name: 'VTA',
    title: 'The Cry of the 14th Aethyr, which is called VTA',
    crowleyCore:
      'Also spelled UTA, this Aethyr confronts the adept with living walls of impenetrable blackness and silent veils. Every trace of spiritual pride is tested until only "Nemo" (No-Man) remains fit to enter the City of the Pyramids.',
    toronnoEcho:
      'Pressed against the wet stone arches of Queen’s Park when the fog swallows the trees and leaves only the sound of your own breath.',
    dillonReflection:
      'Becoming No-Man sounds terrifying on paper, yet on lonely nights in Toronno it feels oddly like taking off a heavy coat.'
  },
  {
    number: 13,
    name: 'ZIM',
    title: 'The Cry of the 13th Aethyr, which is called ZIM',
    crowleyCore:
      'Limpid golden waters stretch beneath a quiet rainbow where an angel of pale gold walks. Here stands the Garden of Nemo, tended by the Masters of the Temple who nourish every flower of human striving while claiming nothing as personal property.',
    toronnoEcho:
      'Glimmers in the Philosopher’s Cloister courtyard fountain, where pale rainwater catches a stray rainbow over moss and stone.',
    dillonReflection:
      'A garden you tend without owning a single bloom—that might be the kindest description of love I have ever read.'
  },
  {
    number: 12,
    name: 'LOE',
    title: 'The Cry of the 12th Aethyr, which is called LOE',
    crowleyCore:
      'Corresponding to the Path of Cheth (Atu VII The Chariot; 418 = ABRAHADABRA), LOE reveals a chariot of white fire drawn by four sphinxes. A golden charioteer bears the Cup of Babalon, into which the adept must pour every single drop of personal blood, keeping not one reservation outside the Sangraal.',
    toronnoEcho:
      'Rumbles down University Avenue like a snowplow wrapped in white lightning, while the ankle-deep crimson tide in Toronno’s gutters whispers of a cup that asks for everything.',
    dillonReflection:
      'LOE always makes my throat tighten: pouring out the last drop without bargaining feels both impossible and strangely like relief.'
  },
  {
    number: 11,
    name: 'ICH',
    title: 'The Cry of the 11th Aethyr, which is called ICH',
    crowleyCore:
      'Also written IKH, the eleventh Aethyr is the frontier fortress of the Abyss. Armoured angelic hosts with swords and spears guard the Kamea of the Moon at the final parapet before the leap from Chesed-Yesod reason into Da’ath.',
    toronnoEcho:
      'Stands watch at the granite steps of the ROM Vault, lunar shadows stretching across bronze doors before the sheer drop of midnight.',
    dillonReflection:
      'Standing on the last ledge before the Abyss feels like standing at the edge of the Spadina subway platform—one step away from everything changing.'
  },
  {
    number: 10,
    name: 'ZAX',
    title: 'The Cry of the 10th Aethyr, which is called ZAX',
    crowleyCore:
      'The Aethyr of the Abyss itself, scryed in the Bou-Saada dunes on December 6, 1909 with Victor Neuburg guarding the desert circle while Crowley entered the triangle. Choronzon (333), Demon of Dispersion ("My name is Legion, for we are many"), shifts from serpent to seductive apparition to Crowley’s own voice, flinging sand to erase the protective circle and babbling disconnected lies to lure the ego back into self-assertion. Victory comes only by utter dissolution into Babalon’s Cup.',
    toronnoEcho:
      'Howls wherever Toronno’s midnight wind scatters wet newsprint, Presto receipts, and three overlapping radio stations across Yonge-Dundas—pure dispersion daring you to argue back.',
    dillonReflection:
      'Choronzon does not roar like a storybook monster; he sounds like my own anxious brain at 3 a.m. trying to prove I exist by starting an argument with the dark.'
  },
  {
    number: 9,
    name: 'ZIP',
    title: 'The Cry of the 9th Aethyr, which is called ZIP',
    crowleyCore:
      'With gematria 97 (ז-י-פ = 7+10+80 = 97, matching זמן "Time" = 97 and האניאל "Haniel" = 5+1+50+10+1+30 = 97 in Liber 500), ZIP opens beyond the Abyss where Choronzon’s static falls utterly silent. Here the Daughter of the King—the radiant Virgin of the Stars—is unveiled amid a garden of white roses, crowned with the splendour of Binah.',
    toronnoEcho:
      'Arrives in the miraculous silence right after the 510 streetcar clangs away down Spadina, leaving every wet brick glowing faintly in the mist.',
    dillonReflection:
      'After the noise of ZAX, ZIP feels like stepping into a warm kitchen where nobody asks you to justify why you came in from the cold.'
  },
  {
    number: 8,
    name: 'ZID',
    title: 'The Cry of the 8th Aethyr, which is called ZID',
    crowleyCore:
      'A blinding Pyramid of Light and the fiery oath of the Exempt Adept entering Binah’s silent embrace. Here the Holy Guardian Angel is no longer felt as a distant tutor, but as the luminous core pulsating inside every phenomenon.',
    toronnoEcho:
      'Reflects off the glass spire of the Harbourfront Citadel when clouds part for three seconds and turn the whole black bay into pewter fire.',
    dillonReflection:
      'It is such a quiet shock to discover the angel you were hunting through fourteen buildings was breathing beside you the whole walk.'
  },
  {
    number: 7,
    name: 'DEO',
    title: 'The Cry of the 7th Aethyr, which is called DEO',
    crowleyCore:
      'Winged seraphs sing sevenfold crystalline harmonies—the mathematical music of Binah, called both the Sea of Sorrow and the Great Mother—demonstrating that grief and rapture are two faces of one lucid Understanding.',
    toronnoEcho:
      'Rings softly in the stone nave of St. James, where distant traffic turns into a seven-chord drone beneath vaulted timber.',
    dillonReflection:
      'Binah calling sorrow and understanding by the same root makes my mild Toronno melancholy feel less like a defect and more like an antenna.'
  },
  {
    number: 6,
    name: 'MAZ',
    title: 'The Cry of the 6th Aethyr, which is called MAZ',
    crowleyCore:
      'The great Angel Av displays emblems of Sulphur, the Pentagram, and the whirling solar cross before revealing Fixed Mercury poised upon the crescent Moon amidst spinning galaxies—the creative Word of the Magus bridging Chokmah and Binah.',
    toronnoEcho:
      'Spins inside the Star Cistern beneath Queen Street, where mercury-bright ripples circle brass astrolabes in subterranean dark.',
    dillonReflection:
      'Fixed Mercury standing steady on a shifting crescent Moon is basically the posture you need to carry soup across wet Toronno flagstones.'
  },
  {
    number: 5,
    name: 'LIT',
    title: 'The Cry of the 5th Aethyr, which is called LIT',
    crowleyCore:
      'An avenue of diamond pylons opens upon the horned lunar face of Isis-Hathor and a circular hall where silent guardians hold the four Magical Weapons while making the Sign of Silence of Hoor-paar-kraat.',
    toronnoEcho:
      'Glitters along Yorkville Cloister’s narrow limestone arcade at 4 a.m., where every shopwindow mannequin inadvertently holds the Sign of Silence.',
    dillonReflection:
      'All four weapons held in utter stillness—sometimes real strength is just holding your own heart quietly without waving it around.'
  },
  {
    number: 4,
    name: 'PAZ',
    title: 'The Cry of the 4th Aethyr, which is called PAZ',
    crowleyCore:
      'The Vision of the Demiurge, the Hierophant, and the Supernal marriage of Chaos and Babalon. PAZ reveals the true meaning of "Love under will" above the Abyss: cosmic creation is ceaseless, ecstatic self-giving rather than petty autocracy.',
    toronnoEcho:
      'Breaks gently over the Lower Don trestles before dawn, turning rust-stained iron and black water into a quiet bridal veil of copper mist.',
    dillonReflection:
      'PAZ heals every cold misunderstanding of the word "Will"—above the Abyss, Will does not bully the world; it pours itself out in affection.'
  },
  {
    number: 3,
    name: 'ZOM',
    title: 'The Cry of the 3rd Aethyr, which is called ZOM',
    crowleyCore:
      'Also printed as ZON in Liber 418 (traditional Enochian ZOM), the third Aethyr beholds a minute solar point ringed by the Emerald Snake and joined by the plumes of Maat in the Palace of 280 Judgments. It proclaims the Mystery of the Three Great Delusions springing from Kether itself: "Aleph is madness, and Beth is falsehood, and Gimel is glamour."',
    toronnoEcho:
      'Coils around Queen’s Park’s ceremonial oval like an emerald copper roof reflected in wet slate, reminding scholars that even sublime doctrines cast three subtle illusions.',
    dillonReflection:
      'Hearing that madness, falsehood, and glamour spring from the highest Crown keeps me humble whenever I think I have finally figured out the universe.'
  },
  {
    number: 2,
    name: 'ARN',
    title: 'The Cry of the 2nd Aethyr, which is called ARN',
    crowleyCore:
      'Dedicated to Our Lady Babalon (whose name in Qabalah sums to 156: ΒΑΒΑΛΟΝ = 2+1+2+1+30+70+50) and the imagery of the Woman riding the Beast, the Ark, and the Eye of Shiva. All phenomenal forms are burned clean in the ecstatic, selfless radiance of the Crimson Goddess.',
    toronnoEcho:
      'Pulses in the Velvet Salon on Queen West, where scarlet velvet curtains, incense smoke, and ankle-deep red puddle reflections blur every boundary.',
    dillonReflection:
      'One hundred and fifty-six—and somehow Babalon still feels less like an abstract cipher and more like the warm courage that lets you walk through fire without flinching.'
  },
  {
    number: 1,
    name: 'LIL',
    title: 'The Cry of the 1st Aethyr, which is called LIL',
    crowleyCore:
      'Scryed on December 19, 1909 at Biskra, Algeria, LIL is the innermost and highest of the thirty Aethyrs. It unveils the Crowned and Conquering Child—Horus in his twin aspect of Ra-Hoor-Khuit and Hoor-paar-kraat—enthroned at the dawn of the New Aeon, uniting Nuit’s infinite circumference with Hadit’s infinitesimal point in effortless joy.',
    toronnoEcho:
      'Rises above the Harbourfront Citadel at first grey light over Lake Aleister, when the crimson tide recedes and Toronno’s wet rooftops look briefly newborn.',
    dillonReflection:
      'After twenty-nine climbs through desert, glass, and Abyss, the highest throne holds a quiet smiling Child—which makes every tired stitch in Spadina feel strangely forgiven.'
  }
];

export const BOOK_OF_LIES_CHAPTERS: {
  chapter: number;
  greekNumeral: string;
  title: string;
  gematriaOrLogic: string;
  dillonComment: string;
}[] = [
  {
    chapter: 0,
    greekNumeral: 'Η ΟΥΚ ΕΣΤΙ ΚΕΦΑΛΗ',
    title: 'The Ante-Primal Triad Which Is Not-God (! * ?)',
    gematriaOrLogic:
      '0 = Ain / Negative Existence prior to Kether; the three punctuation marks (! * ?) mirror the Three Veils of the Negative (Ain, Ain Soph, Ain Soph Aur) and the dialectic of exclamation, star-center, and radical inquiry.',
    dillonComment:
      'Starting a book with a chapter that insists it is not a chapter is the most relatable preface in occult literature.'
  },
  {
    chapter: 1,
    greekNumeral: 'Α',
    title: 'The Sabbath of the Goat',
    gematriaOrLogic:
      '1 = Kether & Aleph (אלף = 111 = Ox, anagram of Pela = Wonder = 111). Introduces N.O.X. (Night of Pan, נ+ע+צ = 50+70+90 = 210, dissolving duality into 0) and the paradoxical formula: "To beget is to die; to die is to beget."',
    dillonComment:
      'Meanwhile on Spadina, the closest thing to N.O.X. is turning off all the sewing-machine lamps at midnight and realizing my eyes still see velvet.'
  },
  {
    chapter: 2,
    greekNumeral: 'Β',
    title: 'The Cry of the Hawk',
    gematriaOrLogic:
      '2 = Chokmah & Beth (House/Magus). Invokes Hoor-paar-kraat and Ra-Hoor-Khuit as twin polarity of Silence and Speech within the binary dyad of 2.',
    dillonComment:
      'Even the Hawk cries twice before settling down; Coalbucket just groans once and blames the damp weather.'
  },
  {
    chapter: 3,
    greekNumeral: 'Γ',
    title: 'The Oyster',
    gematriaOrLogic:
      '3 = Binah & Gimel (Camel/The Priestess). Pearls grow from grit inside darkness—representing Understanding (Binah) transmuting suffering into luminous wisdom.',
    dillonComment:
      'If grit makes pearls, my left boot full of Toronno street-slush should qualify me for Master of the Temple by Friday.'
  },
  {
    chapter: 4,
    greekNumeral: 'Δ',
    title: 'Peaches',
    gematriaOrLogic:
      '4 = Chesed & Daleth (Door/Empress/Venus). Celebrates soft abundance and unashamed sensual delight, contrasting Chesed’s mercy with rigid ascetic denial.',
    dillonComment:
      'Kensington Market rarely has ripe peaches at 1 a.m., mostly bruised pears and unfeathered chicken pieces, so I appreciate the sentiment.'
  },
  {
    chapter: 5,
    greekNumeral: 'Ε',
    title: 'The Battle of the Ants',
    gematriaOrLogic:
      '5 = Geburah & Heh (Pentagram/Microcosm). Satirizes sectarian petty wars while affirming that true martial rigor serves unified Will rather than tribal noise.',
    dillonComment:
      'Watching two Rival Arcana clerks argue over font serifs on Queen West feels exactly like Chapter 5.'
  },
  {
    chapter: 6,
    greekNumeral: 'Ϛ',
    title: 'Caviar',
    gematriaOrLogic:
      '6 = Tiphareth & Vav (Son/Sun/Hexagram). "Caviar" is Shakespearean shorthand for beauty too subtle for the vulgar palate—pointing to Tiphareth’s solar-mystic equilibrium.',
    dillonComment:
      'Crowley meant Hamlet’s caviar; in Toronno that just means anything pricier than two unfeathered chicken drumsticks.'
  },
  {
    chapter: 7,
    greekNumeral: 'Ζ',
    title: 'The Dinosaurs',
    gematriaOrLogic:
      '7 = Netzach & Zayin (Sword/Lovers). Crowley calls the Masters of the Temple "Dinosaurs"—"terrible devouring creatures" who appear extinct to ordinary sight because they have eaten their own egos.',
    dillonComment:
      'I love that the highest spiritual adepts get compared to giant lizards quietly minding their own business.'
  },
  {
    chapter: 8,
    greekNumeral: 'Η',
    title: 'Steeped Horsehair',
    gematriaOrLogic:
      '8 = Hod & Cheth (Chariot). Plays on the folk myth that horsehair soaked in water turns into living serpents—an emblem of generative serpent-energy (Kundalini/Teth) in fluid Hod.',
    dillonComment:
      'Every wet thread on the sweatshop floor looks suspiciously alive by hour eleven, though none of them have achieved enlightenment yet.'
  },
  {
    chapter: 9,
    greekNumeral: 'Θ',
    title: 'The Branks',
    gematriaOrLogic:
      '9 = Yesod & Teth (Lust/Lion-Serpent). Named for the old Scottish iron bridle used to silence scolds—here reimagined as yogic restraint of discursive chatter so lunar Yesod becomes still.',
    dillonComment:
      'If anybody tries putting an iron gag on Coalbucket, he will simply rattle his lid in Morse code.'
  },
  {
    chapter: 10,
    greekNumeral: 'Ι',
    title: 'Windlestraws',
    gematriaOrLogic:
      '10 = Malkuth & Yod. Windlestraws are dried stalks blown in the wind—an emblem of the mind’s scattered associations across the Abyss of Hallucinations before Malkuth is stabilized.',
    dillonComment:
      'My whole apartment is basically windlestraws, mismatched teacups, and library hold slips.'
  },
  {
    chapter: 11,
    greekNumeral: 'ΙΑ',
    title: 'The Glow-Worm',
    gematriaOrLogic:
      '11 = Da’ath / Magick (1 + 10; number of Nuit’s worshippers in AL I:60). A tiny insect shines in total blackness, proving that a single star-lamp suffices in the Night of Pan.',
    dillonComment:
      'Just one stubborn pocket flashlight on a foggy Harbourfront pier makes the whole dark walk bearable.'
  },
  {
    chapter: 12,
    greekNumeral: 'ΙΒ',
    title: 'The Dragon-Flies',
    gematriaOrLogic:
      '12 = Zodiacal fullness & HVA (הוא = 12 = He, a name of Kether). Iridescent insects darting over pools mirror flickering, non-clinging thoughts flashing across clear awareness.',
    dillonComment:
      'Thoughts are much sweeter when you let them skim the water instead of pinning them to corkboard.'
  },
  {
    chapter: 13,
    greekNumeral: 'ΙΓ',
    title: 'Pilgrim-Talk',
    gematriaOrLogic:
      '13 = Achad (אחד = Unity = 13) & Ahavah (אהבה = Love = 13), plus the 13th Path of Gimel across the Abyss. A witty dialogue between seeker and sage exposing how spiritual questions dissolve in laughter.',
    dillonComment:
      'Unity and Love sharing the exact same Hebrew value of 13 is the neatest piece of poetry in Qabalah.'
  },
  {
    chapter: 14,
    greekNumeral: 'ΙΔ',
    title: 'Onion-Peelings',
    gematriaOrLogic:
      '14 = יד (Yad = Hand = 14) & דוד (Beloved = 14). Houses Crowley’s classic aphorism: "The Universe is the Practical Joke of the General at the Expense of the Particular," moving from weeping to laughter to neither.',
    dillonComment:
      'Peeling an onion until there is nothing left inside—honestly that explains half of philosophy and most of cooking.'
  },
  {
    chapter: 15,
    greekNumeral: 'ΙΕ',
    title: 'The Gun-Barrel',
    gematriaOrLogic:
      '15 = יה (Yah = 15) & Atu XV The Devil (Pan). A straight bore aims one-pointed Will without wobble, turning concentrated desire into exact trajectory.',
    dillonComment:
      'One-pointedness is lovely, though I still trip over curbs whenever I look too hard at a streetlamp.'
  },
  {
    chapter: 16,
    greekNumeral: 'ΙϚ',
    title: 'The Stag-Beetle',
    gematriaOrLogic:
      '16 = Atu XVI The Tower & Vav-Yod (16). Celebrates horned persistence—the armoured beetle pushing relentlessly forward under Pan’s banner regardless of ridicule.',
    dillonComment:
      'We Toronno night-walkers have a lot in common with stag-beetles: shiny coats, mild horns, zero sense of retreat.'
  },
  {
    chapter: 17,
    greekNumeral: 'ΙΖ',
    title: 'The Swan',
    gematriaOrLogic:
      '17 = IAO (י-א-ו = 10+1+6 = 17) & Atu XVII The Star. The Paramahamsa (Supreme Swan) glides over ecstasy and sorrow alike without wetting a feather.',
    dillonComment:
      'Wish my ankles stayed half as dry as the Paramahamsa’s wings when crossing Queen Street.'
  },
  {
    chapter: 18,
    greekNumeral: 'ΙΗ',
    title: 'Dewdrops',
    gematriaOrLogic:
      '18 = חי (Chai = Life = 18) & Atu XVIII The Moon. Every tiny drop mirrors the entire Moon without claiming ownership of the sky.',
    dillonComment:
      'Even a dirty puddle by the Spadina streetcar stop can hold a whole moon if nobody kicks it.'
  },
  {
    chapter: 19,
    greekNumeral: 'ΙΘ',
    title: 'The Leopard and the Deer',
    gematriaOrLogic:
      '19 = חוה (Chavah / Eve = 19) & Atu XIX The Sun. Contrasts fierce swiftness with tender grace, united at the solar dawn where predator and prey are two verbs of one life.',
    dillonComment:
      'At nineteen, the Sun does not pick favorites—it warms both the swift coat and the quiet shy one.'
  },
  {
    chapter: 20,
    greekNumeral: 'Κ',
    title: 'Samson',
    gematriaOrLogic:
      '20 = כ (Kaph = Palm / Atu X Fortune = 20) & Yod-Yod (20). Samson pulls down the twin pillars of the Philistine temple, symbolizing the shattering of dualistic opposites (Mercy and Severity) in one act of awakened strength.',
    dillonComment:
      'Shaking both pillars sounds dramatic, though I try not to bump the shelves inside Osgoode Hall.'
  },
  {
    chapter: 21,
    greekNumeral: 'ΚΑ',
    title: 'The Blind Webster',
    gematriaOrLogic:
      '21 = אהיה (Eheieh = I Am = 21) & Atu XXI The Universe. Opens "A Blind Force is in the world" and teaches: "It is not necessary to understand; it is enough to adore. The god may be of clay: adore him; he becomes GOD."',
    dillonComment:
      'A blind weaver turning clay into divinity by sheer affection—honestly, that gives me hope for every clumsy stitch I sew.'
  },
  {
    chapter: 22,
    greekNumeral: 'ΚΒ',
    title: 'The Despot',
    gematriaOrLogic:
      '22 = the 22 Paths of the Tree of Life & Hebrew Letters. Exposes the paradox of absolute inner sovereignty: the Master rules all things precisely by desiring nothing tyrannical over them.',
    dillonComment:
      'Our sweatshop foreman could learn a lot from Chapter 22, though he prefers ruling with an unpadded yardstick.'
  },
  {
    chapter: 23,
    greekNumeral: 'ΚΓ',
    title: 'Skidoo!',
    gematriaOrLogic:
      '23 = חיה (Chiah = Life-Force = 23). "What man is at ease in his Inn? Get out. Wide is the world and cold." Slangy American imperative ("23 skidoo!") urging the initiate out of comfortable spiritual stagnation.',
    dillonComment:
      '"Wide is the world and cold" could literally be Toronno’s civic motto every November.'
  },
  {
    chapter: 24,
    greekNumeral: 'ΚΔ',
    title: 'The Hawk and the Blindworm',
    gematriaOrLogic:
      '24 = 24 Elders / diurnal hours. Dialogue between keen-eyed solar Horus (the Hawk) and earth-bound blindness, showing how perspective transforms the same world into prison or sky.',
    dillonComment:
      'Some days I feel like the hawk, most days like the blindworm, and both of them deserve a decent cup of tea.'
  },
  {
    chapter: 25,
    greekNumeral: 'ΚΕ',
    title: 'The Star Ruby',
    gematriaOrLogic:
      '25 = 5², the square of the Pentagram (Microcosm) & Geburah. Canonical Thelemic banishing ritual invoking Chaos (East), Babalon (North), Eros (West), and Psyche (South) in the 1913 text, and Therion, Nuit, Babalon, and Hadit in the revised Magick in Theory and Practice version, alongside the Chaldean Iynges, Synoches, Teletarchai, and Daimones.',
    dillonComment:
      'Performing the Star Ruby in a cramped Spadina bedroom mostly means barking "APO PANTOS KAKODAIMONOS" without knocking over the mug.'
  },
  {
    chapter: 26,
    greekNumeral: 'ΚϚ',
    title: 'The Elephant and the Tortoise',
    gematriaOrLogic:
      '26 = יהוה (YHVH = 10+5+6+5 = 26). Refers to the Hindu cosmological riddle of the world resting on an elephant resting on a tortoise—critiquing infinite causal regress in rationalist metaphysics.',
    dillonComment:
      'Every time I trace my insomnia to its root cause, it turns out it is turtles all the way down to Lake Aleister.'
  },
  {
    chapter: 27,
    greekNumeral: 'ΚΖ',
    title: 'The Sorcerer',
    gematriaOrLogic:
      '27 = זך (Zakh = Pure = 27) & 3³. Warns that black sorcery mistakes partial obsession for the Whole, trapping the operator inside a hallucinated fortress of separate selfhood.',
    dillonComment:
      'The sad thing about lonely sorcerers is they build such tall walls and then wonder why nobody drops by.'
  },
  {
    chapter: 28,
    greekNumeral: 'ΚΗ',
    title: 'The Pole-Star',
    gematriaOrLogic:
      '28 = כח (Koach = Power = 28) & the lunar mansion cycle. Features an acrostic on LAYLAH (Leila Waddell), turning erotic devotion into an astronomical fixed star around which the heavens wheel.',
    dillonComment:
      'Writing an acrostic so the beloved becomes your North Star is sweet enough to melt even Toronno sidewalk ice.'
  },
  {
    chapter: 29,
    greekNumeral: 'ΚΘ',
    title: 'The Southern Cross',
    gematriaOrLogic:
      '29 = companion to Chapter 28, identifying the beloved Laylah ("Night" in Arabic) with N.O.X., the Night of Pan, dissolving "thou" and "I" into starlit darkness.',
    dillonComment:
      '"Let me be neither thou nor I!"—it is rare to see grammar surrender so gracefully to affection.'
  },
  {
    chapter: 30,
    greekNumeral: 'Λ',
    title: 'John-a-Dreams',
    gematriaOrLogic:
      '30 = ל (Lamed = Ox-goad / Adjustment = 30) & יהודה (Judah = 30). Exposes the dreamy romantic idler who talks endlessly of quests without striking a single real blow of Will.',
    dillonComment:
      'Ouch. Chapter 30 read my diary from last Tuesday and politely told me to put my boots back on.'
  },
  {
    chapter: 31,
    greekNumeral: 'ΛΑ',
    title: 'The Garotte',
    gematriaOrLogic:
      '31 = אל (El = God = 31) & לא (La = Not = 31), key number of Liber AL. Chokes off ordinary dualistic thinking in one sudden twist, equating Being (El) with Non-Being (La).',
    dillonComment:
      'Thirty-one is the neatest mathematical pun in Thelema: God and Not spell the exact same sum backward.'
  },
  {
    chapter: 32,
    greekNumeral: 'ΛΒ',
    title: 'The Mountaineer',
    gematriaOrLogic:
      '32 = לב (Lev = Heart = 32) & the 32 Paths of Wisdom (10 Sephiroth + 22 Letters). Written by an actual Himalayan climber: "Silence is the secret of speech; stillness is the secret of motion."',
    dillonComment:
      'Climbing up Casa Loma Ridge in wet boots is not Kangchenjunga, yet my calves still agree with the Heart-number 32.'
  },
  {
    chapter: 33,
    greekNumeral: 'ΛΓ',
    title: 'Baphomet',
    gematriaOrLogic:
      '33 = גל (Gal = Wave/Heap = 33) & mystic Masonic degree. Portrays Baphomet as "a black two-headed eagle" and cosmic riddle uniting Sol, Luna, Sulphur, and Mercury beyond moral binaries.',
    dillonComment:
      'Every time someone panics at the word Baphomet, I want to hand them a warm mug and explain medieval alchemy slowly.'
  },
  {
    chapter: 34,
    greekNumeral: 'ΛΔ',
    title: 'The Smoking Dog',
    gematriaOrLogic:
      '34 = אל אב (El Ab = 31+3 = 34) and the constant sum of every row, column, and diagonal in the 4×4 Kamea of Jupiter (Chesed). Satirizes Victorian spiritualist absurdities—smoking dogs and parlour ghosts—contrasting cheap phenomena with genuine samadhi.',
    dillonComment:
      'If a dog smoked a pipe on Queen West tonight, half of Toronno would ask what podcast it hosts.'
  },
  {
    chapter: 35,
    greekNumeral: 'ΛΕ',
    title: 'Venus of Milo',
    gematriaOrLogic:
      '35 = אגלא (AGLA = 1+3+30+1 = 35) & יהודי (Yehudi = 10+5+6+4+10 = 35). Celebrates armless marble beauty: perfection arises precisely from what has been cut away—not from cluttering appendages.',
    dillonComment:
      'Every time I over-decorate a wizard cloak sleeve, the Venus of Milo gently reminds me to put down the extra fringe.'
  },
  {
    chapter: 36,
    greekNumeral: 'ΛϚ',
    title: 'The Star Sapphire',
    gematriaOrLogic:
      '36 = 6², the square of the Hexagram (Macrocosm / Tiphareth), paired with 25 (5², The Star Ruby). Transmutes the Lesser Hexagram into a Rosicrucian-Thelemic rite of the Cross and Rose.',
    dillonComment:
      'Pairing 25 and 36—Pentagram and Hexagram, Earth-walk and Star-vault—makes the whole book feel like a pocket blueprint.'
  },
  {
    chapter: 37,
    greekNumeral: 'ΛΖ',
    title: 'Dragons',
    gematriaOrLogic:
      '37 = יחידה (Yechidah = The Indivisible Self = 10+8+10+4+5 = 37). Also 111 ÷ 3 = 37! Crowley sings of the "thought-dragons" coiled around Yechidah before their fire dissolves into Kether.',
    dillonComment:
      'Seeing 37 × 3 = 111 (Aleph) makes my arithmetic-loving heart sing; even dragons obey prime-number music.'
  },
  {
    chapter: 44,
    greekNumeral: 'ΜΔ',
    title: 'The Mass of the Phoenix',
    gematriaOrLogic:
      '44 = דם (Dam = Blood = 4+40 = 44) & חול (Chol = Phoenix/Sand = 8+6+30 = 44). An individual daily Eucharistic ritual of solar-lunar resurrection using Cakes of Light and a symbolic self-offering.',
    dillonComment:
      'Blood and Phoenix sharing the exact Hebrew value 44 feels remarkably vivid when you are wading ankle-deep through crimson Toronno.'
  },
  {
    chapter: 47,
    greekNumeral: 'ΜΖ',
    title: 'Windmill-Words',
    gematriaOrLogic:
      '47 = אהיה + יהוה (Eheieh 21 + IHVH 26 = 47), the 47th Proposition of Euclid (3² + 4² = 5²), and Don Quixote’s windmills. Maps the eight limbs of Ashtanga Yoga (Asana, Pranayama, Dharana, Dhyana) onto stripping away noisy physiological and moral reflexes.',
    dillonComment:
      'I tilt at plenty of windmills in Toronno, though mostly they are broken umbrella ribs along King Street.'
  },
  {
    chapter: 49,
    greekNumeral: 'ΜΘ',
    title: 'Waratah-Blossoms',
    gematriaOrLogic:
      '49 = 7² (7 × 7 = 49 petals of the Rose of Babalon / Venusian square). Crimson Australian blossoms serve as an incandescent hymn to the Scarlet Woman and fearless erotic-mystic beauty.',
    dillonComment:
      'Seven squared glowing like red flowers in dark bush—maybe there really is something noble hiding beneath all this red liquid.'
  },
  {
    chapter: 51,
    greekNumeral: 'ΝΑ',
    title: 'Terrier-Work',
    gematriaOrLogic:
      '51 = נא (Na = Now/Pray = 51) & אדום (Edom = 1+4+6+40 = 51). Command of radical philosophical skepticism: "Doubt. Doubt thyself. Doubt even if thou doubtest thyself... Slay the snake!"',
    dillonComment:
      'Doubting even my own doubt sounds exhausting, yet oddly honest—like a tiny terrier refusing to drop a philosophical sock.'
  },
  {
    chapter: 52,
    greekNumeral: 'ΝΒ',
    title: 'The Bull-Baiting',
    gematriaOrLogic:
      '52 = בן (Ben = Son = 2+50 = 52) & בהמה (Behemah = Beast / Cattle = 2+5+40+5 = 52). Portrays the crowd baiting the sacrificial Taurus-Beast while only the initiate sees the sacred Solar force within the bull.',
    dillonComment:
      'People in Toronno will gather to jeer at anything wild just to feel briefly superior; I always root quietly for the bull.'
  },
  {
    chapter: 65,
    greekNumeral: 'ΞΕ',
    title: 'Sic Transeat —',
    gematriaOrLogic:
      '65 = אדני (Adonai = 1+4+50+10 = 65) & היכל (Palace = 5+10+20+30 = 65) & הס (Silence = 5+60 = 65). A gentle, elegiac prose-poem on transience and the white Lily passing into Adonai’s silent palace.',
    dillonComment:
      'Adonai, Palace, and Silence all equalling 65 is the softest lullaby in Qabalah; it always leaves me a little misty-eyed.'
  },
  {
    chapter: 69,
    greekNumeral: 'ΞΘ',
    title: 'The Way to Succeed—and the Way to Suck Eggs!',
    gematriaOrLogic:
      '69 = Cancer glyph (♋, Moon’s domicile, Yin-Yang interlock) & Hexagram union ("Plunge from the height, O God, and interlock with Man!"). Sacred polarity disguised inside an outrageous Cockney pun.',
    dillonComment:
      'Only Crowley could hide the sacred union of Macrocosm and Microcosm inside a chapter title about sucking eggs.'
  },
  {
    chapter: 73,
    greekNumeral: 'ΟΓ',
    title: 'The Devil, the Ostrich, and the Orphan Child',
    gematriaOrLogic:
      '73 = גמל (Gimel = Camel = 3+40+30 = 73) & חכמה (Chokmah = Wisdom = 8+20+40+5 = 73). Quotes Kipling’s "Commissariat Camel" to honor the rugged, unsentimental beast carrying the initiate across the Abyss along Path 13 (The Priestess).',
    dillonComment:
      'Wisdom and Camel both adding up to 73 explains why wise people look slightly grumpy and keep trudging through sand.'
  },
  {
    chapter: 77,
    greekNumeral: 'ΟΖ',
    title: 'The Sublime and Supreme Septenary in its Mature Magical Manifestation Through Matter: As It Is Written: An He-Goat Also',
    gematriaOrLogic:
      '77 = עז (Oz = Goat / Strength = 70+7 = 77) & מזל (Mazal = Influence/Star-Luck = 40+7+30 = 77) & מגדל (Tower = 40+3+4+30 = 77). Dedicated to Laylah; fuses the septenary scale with Capricornian strength.',
    dillonComment:
      'The title is longer than the chapter itself, which feels like classic Toronno overthinking wrapped around one leap of faith.'
  },
  {
    chapter: 83,
    greekNumeral: 'ΠΓ',
    title: 'The Blind Pig',
    gematriaOrLogic:
      '83 = חנכה (Dedication = 8+50+20+5 = 83) & "Mass becomes two: two into one: one into Nothing." Celebrates the Adept who knows Mass is Nothing and therefore enjoys ordinary eating, drinking, and smiling without sanctimony.',
    dillonComment:
      'Enjoying Nothing while still enjoying a hot dumpling—honestly that is the kindest spiritual goal on my whole list.'
  },
  {
    chapter: 89,
    greekNumeral: 'ΠΘ',
    title: 'Unprofessional Conduct',
    gematriaOrLogic:
      '89 = דממה (Demamah = Still Small Voice / Silence = 4+40+40+5 = 89) & גוף (Guph = Body = 3+6+80 = 89). Intentionally left blank with Crowley’s note: "I am annoyed about the number 89. I shall avenge myself by writing nothing in this chapter."',
    dillonComment:
      'Leaving an entire chapter blank out of sheer pettiness toward the number 89 is peak comic genius—plus 89 secretly spells Silence anyway.'
  },
  {
    chapter: 91,
    greekNumeral: 'ϘΑ',
    title: 'The Heikle',
    gematriaOrLogic:
      '91 = אמן (AMEN = 1+40+50 = 91) & יאהדונהי (the intertwined 8-letter name of YHVH 26 and Adonai 65 = 10+1+5+4+6+50+5+10 = 91). The body consists of the single word "A. M. E. N.", defined by Crowley as the minute point of whiteness emerging at the extreme end of great blackness.',
    dillonComment:
      'A tiny point of whiteness waiting at the far end of great blackness—that single thought has carried me through more than one Toronno winter.'
  }
];

export const HERMETIC_SEMIOTIC_AXIOMS: {
  id: string;
  axiom: string;
  tradition: string;
  crowleyLink: string;
  dillonNote: string;
}[] = [
  {
    id: 'ax_01',
    axiom: 'Every conscious star defines its own semiotic center without denying the sovereignty of neighboring centers.',
    tradition: 'Thelema & Yuri Lotman’s Semiosphere',
    crowleyLink: 'Liber AL vel Legis I:3 ("Every man and every woman is a star") & Book of Thoth.',
    dillonNote: 'Lotman’s polycentric semiosphere explains how two lonely Toronno night-owls can share a sidewalk without erasing each other’s sky.'
  },
  {
    id: 'ax_02',
    axiom: 'True Will (Thelema) is orbital necessity; egoic calculation (Boulema) is mere anxious friction against one’s orbit.',
    tradition: 'Classical Greek Philosophy & Thelema',
    crowleyLink: 'Liber AL I:44 ("pure will, unassuaged of purpose, delivered from the lust of result") & Magick Without Tears.',
    dillonNote: 'Whenever I confuse boulema with Thelema, I end up writing seventeen to-do lists instead of walking out the door.'
  },
  {
    id: 'ax_03',
    axiom: 'Where Thelema (93) and Agape (93) share identical numerical weight, sovereign autonomy and selfless love are one verb.',
    tradition: 'Greek Isopsephy & Thelemic Qabalah',
    crowleyLink: 'Liber AL I:57 ("Love is the law, love under will") & Liber 777.',
    dillonNote: 'Ninety-three is my favorite greeting because it reminds you that freedom without tenderness is just loud noise.'
  },
  {
    id: 'ax_04',
    axiom: 'Silence (In Silentio) is not absence of signal, but the carrier-wave that makes magnetic rapport legible.',
    tradition: 'Oswald Wirth & Therapeutic Magnetism',
    crowleyLink: 'Wirth’s In Silentio & Le Tarot des Imagiers du Moyen Âge paired with Crowley’s Atu 0 The Fool & Hoor-paar-kraat.',
    dillonNote: 'Oswald Wirth healed with calm gaze before he ever drew a Tarot card—a good reminder to listen before lecturing Coalbucket.'
  },
  {
    id: 'ax_05',
    axiom: 'Hypnotic fascination reveals not a supernatural fluid, but the mind’s readiness to mistake a narrow beam for the whole Sun.',
    tradition: 'Crowley’s Hypnosis Demonstrations & Animal Magnetism',
    crowleyLink: 'Magick Without Tears (letters on mass suggestion) & Book 4 on Dharana vs. idle trance.',
    dillonNote: 'Crowley loved demonstrating how easily people obey repeated slogans; Toronno billboard neon proves him right every block.'
  },
  {
    id: 'ax_06',
    axiom: 'All phenomena interpenetrate without mutual obstruction when no phenomenon clings to a rigid boundary-wall.',
    tradition: 'Huayan Buddhism (Shishi Wu’ai — Non-Obstruction Between Phenomena)',
    crowleyLink: 'Liber AL I:22 ("Bind nothing! Let there be no difference made among you between any one thing & any other thing") & I:28 ("None, breathed the light, faint & faery, of the stars, and two") & Book of Lies Ch. 18.',
    dillonNote: 'Dewdrops reflecting dewdrops without crowding—even Spadina sweatshop steam and starlight share the same windowpane.'
  },
  {
    id: 'ax_07',
    axiom: 'Effortless action (Wu-Wei) and Love (Agape) converge when the practitioner ceases to wrestle the current of the Tao.',
    tradition: 'Taoism (Wu & Wu-Wei) & Christian/Thelemic Agape',
    crowleyLink: 'Crowley’s Liber CLVII (Tao Teh Ching commentary) & Liber AL I:44.',
    dillonNote: 'Wu plus Agape sounds like learning how to hem velvet without clenching your jaw for twelve straight hours.'
  },
  {
    id: 'ax_08',
    axiom: 'Before ego breaks open the world-egg, the Uroboros holds all opposites in maternal sleep; initiation wakes without hating the womb.',
    tradition: 'Erich Neumann’s Analytical Psychology (The Uroboros)',
    crowleyLink: 'Book of Thoth Atu X Fortune & Atu XXI The Universe (the serpent-ring of Nuit).',
    dillonNote: 'Neumann’s Uroboros looks frightening until you remember it is just the universe hugging its own tail while learning to wake up.'
  },
  {
    id: 'ax_09',
    axiom: 'The highest creative power must endure its own self-overcoming and love its necessity (Amor Fati) without whining for pity.',
    tradition: 'Friedrich Knee-Ache (Zarathustra & Gay Science)',
    crowleyLink: 'Liber AL II:21–24 & Crowley’s canonization of Knee-Ache as a Saint of the Ecclesia Gnostica Catholica.',
    dillonNote: 'Knee-Ache’s Amor Fati feels less grim when you picture him buying one warm pretzel in Toronno slush and smiling anyway.'
  },
  {
    id: 'ax_10',
    axiom: 'A semiosphere translates foreign signs fastest along its periphery, where ragged margins invent new alphabets.',
    tradition: 'Yuri Lotman’s Cultural Semiotics',
    crowleyLink: 'Liber 418 (10th Aethyr ZAX boundary) & Liber 777 comparative tables.',
    dillonNote: 'That explains why Kensington Market alleys generate stranger prophecies than Bay Street boardrooms.'
  },
  {
    id: 'ax_11',
    axiom: 'The Heart-Center (Tiphareth) reconciles Dionysian ecstasy and Apollonian form without muting either voice.',
    tradition: 'Knee-Ache (Birth of Tragedy) & Hermetic Qabalah',
    crowleyLink: 'Book of Thoth Atu VI The Lovers & Atu XIX The Sun.',
    dillonNote: 'Too much Apollo makes you stiff as a tax form; too much Dionysus leaves you barefoot in Harbourfront puddles.'
  },
  {
    id: 'ax_12',
    axiom: 'Tzaddi is not the Star: the Emperor (IV) anchors dynamic order while Heh (XVII) pours open starlight across space.',
    tradition: 'Thelemic Tarot Correction',
    crowleyLink: 'Liber AL I:57 ("Tzaddi is not the Star") & Book of Thoth Atu IV / Atu XVII.',
    dillonNote: 'Crowley never forgave anyone who mixed up Tzaddi and Heh—and honestly, once you see the double loop on the Tree, you cannot unsee it.'
  },
  {
    id: 'ax_13',
    axiom: 'Adjustment (VIII) precedes the Wheel because equilibrium is the razor-edge of motion, not static moralizing.',
    tradition: 'Egyptian Maat & Thoth Tarot',
    crowleyLink: 'Book of Thoth Atu VIII Adjustment (Lamed / Maat) vs. Waite’s Justice.',
    dillonNote: 'Maat’s feather does not scold your heart; it just measures whether you are carrying borrowed bricks.'
  },
  {
    id: 'ax_14',
    axiom: 'Lust (XI) transforms dread of vitality into fearless alliance with the Solar-Serpent Babalon-Beast.',
    tradition: 'Thoth Tarot & Dionysian-Egyptian Myth',
    crowleyLink: 'Book of Thoth Atu XI Lust (Teth / Leo) & Liber 418 (2nd Aethyr ARN).',
    dillonNote: 'Calling Teth "Lust" instead of "Strength" reminds polite scholars that joy is stronger than clenched teeth.'
  },
  {
    id: 'ax_15',
    axiom: 'Art (XIV) completes the alchemical wedding of Fire and Water, dissolving crude opposites into the Gold of the New Aeon.',
    tradition: 'Hermetic Alchemy & Thoth Tarot',
    crowleyLink: 'Book of Thoth Atu XIV Art (Samekh / Sagittarius; VISITA INTERIORA TERRAE).',
    dillonNote: 'Solve et Coagula happens every time rain-soaked Toronno ink bleeds across a receipt and spells something unexpectedly true.'
  },
  {
    id: 'ax_16',
    axiom: 'The Aeon (XX) announces that the slain Osiris-formula of sorrowful sacrifice gives way to the active solar Child Horus.',
    tradition: 'Egyptian Triad (Isis-Osiris-Horus) & Thelema',
    crowleyLink: 'Book of Thoth Atu XX The Aeon (Shin) & Stele of Revealing (666).',
    dillonNote: 'Stepping out of the Aeon of Osiris means you do not have to earn sunlight by apologizing for being alive.'
  },
  {
    id: 'ax_17',
    axiom: 'The Universe (XXI) dances at the bottom of the Tree (Path 32, Tau) yet encloses Kether’s entire reflection.',
    tradition: 'Hermetic Qabalah (Kether in Malkuth)',
    crowleyLink: 'Book of Thoth Atu XXI The Universe & Emerald Tablet ("That which is below is like that which is above").',
    dillonNote: 'Kether being in Malkuth is the best news anyone walking Spadina in wet socks could ever receive.'
  },
  {
    id: 'ax_18',
    axiom: 'Detachment (Gelassenheit) empties the vessel not out of coldness, but so divine abundance meets no petty clutter.',
    tradition: 'Christian Mysticism (Meister Eckhart)',
    crowleyLink: 'Liber 418 (12th Aethyr LOE — pouring all blood into Babalon’s Cup) & Book of Lies Ch. 83.',
    dillonNote: 'Eckhart and Crowley sound like fierce opposites until you watch both of them ask the ego to step gently aside.'
  },
  {
    id: 'ax_19',
    axiom: 'In the Dark Night of the Soul, every familiar idol fails so that love may recognize what needs no lantern.',
    tradition: 'Christian Mysticism (St. John of the Cross) & Apophatic Via Negativa',
    crowleyLink: 'Liber 418 (14th Aethyr VTA & 10th Aethyr ZAX) & Little Essays Toward Truth.',
    dillonNote: 'Toronno’s blackouts feel a little less lonely when you remember mystics spent centuries praising the unlit staircase.'
  },
  {
    id: 'ax_20',
    axiom: 'The Cloud of Unknowing teaches that intellect strikes against a wall, whereas blind love pierces straight through.',
    tradition: 'Medieval Christian Mysticism (Cloud of Unknowing)',
    crowleyLink: 'Book of Lies Ch. 21 ("It is not necessary to understand; it is enough to adore") & Liber VII.',
    dillonNote: 'Sometimes I drop all my footnotes in a puddle and realize plain affection knows the street address better than I do.'
  },
  {
    id: 'ax_21',
    axiom: 'Jakob Böhme’s Ungrund—the abyssal eye longing to behold itself—prefigures Ain Soph Aur condensing into Kether.',
    tradition: 'Christian Theosophy (Böhme) & Lurianic/Hermetic Qabalah',
    crowleyLink: 'Liber 777 (Three Veils of the Negative) & Book of Thoth Atu 0.',
    dillonNote: 'Even infinity got lonely enough to invent mirrors—which makes my habit of talking to teapots seem downright cosmic.'
  },
  {
    id: 'ax_22',
    axiom: 'Thoth-Tahuti weighs speech against silence; Hermes-Psychopomp escorts meaning across the border between waking and myth.',
    tradition: 'Egyptian Mythology & Hellenic Hermeticism',
    crowleyLink: 'Liber Trigrammaton, Book of Thoth Atu I The Magus, & Liber Samekh.',
    dillonNote: 'Hermes and Thoth sharing one desk explains why every library book feels half-scientific and half-winged.'
  },
  {
    id: 'ax_23',
    axiom: 'Khephra pushes the midnight beetle-sun beneath the underworld so dawn is forged inside darkness, not imported from outside.',
    tradition: 'Egyptian Solar Cosmology (Amduat / Khepri)',
    crowleyLink: 'Liber AL III:37–38 & Crowley’s midnight adorations in Liber Resh vel Helios.',
    dillonNote: 'Doing Liber Resh at midnight facing north toward Queen’s Park feels right at home with Khephra’s beetle.'
  },
  {
    id: 'ax_24',
    axiom: 'Hecate at the three-way crossroads guards semiotic choice: every fork in language demands a torch and a choice of path.',
    tradition: 'Hellenic Mystery Religion & Semiotics',
    crowleyLink: 'Liber 777 (Yesod / Atu II The Priestess & Path of Gimel) & Atu XVIII The Moon.',
    dillonNote: 'Every three-way alley behind College Street feels like Hecate quietly holding a lantern while I check my map.'
  },
  {
    id: 'ax_25',
    axiom: 'Dionysus Zagreus is torn into scattered limbs so every fragment of Assiah carries the memory of undivided ecstasy.',
    tradition: 'Orphic/Hellenic Myth & Qabalistic Shevirat ha-Kelim',
    crowleyLink: 'Liber AL II:19–22 & Book of Lies Ch. 1 (N.O.X.).',
    dillonNote: 'Knowing the world is made of scattered divine sparks makes picking up dropped groceries in the rain feel oddly ceremonial.'
  },
  {
    id: 'ax_26',
    axiom: 'Pan’s terror (panic) is simply the ego realizing that the forest has no outside wall and every leaf is alive.',
    tradition: 'Hellenic Myth & Thelemic Mysticism',
    crowleyLink: 'Hymn to Pan (Magick in Theory and Practice) & Book of Thoth Atu XV The Devil.',
    dillonNote: 'Io Pan! Though in Toronno the nearest rustle in the bushes is usually a very polite raccoon.'
  },
  {
    id: 'ax_27',
    axiom: 'Choronzon (333) is not a unified Satanic monarch, but semiotic dispersion—a thousand ungrounded signs refusing synthesis.',
    tradition: 'Thelemic Abyssal Psychology & Semiotics',
    crowleyLink: 'Liber 418 (10th Aethyr ZAX) & Confessions.',
    dillonNote: 'Dispersion is just fifty browser tabs open in the middle of a dark alley while your phone hits two percent battery.'
  },
  {
    id: 'ax_28',
    axiom: 'Autocommunication—speaking to oneself through a fresh code—turns static habit into genuine inner transformation.',
    tradition: 'Yuri Lotman (Autocommunication) & Ceremonial Magick',
    crowleyLink: 'Liber E, Liber O, & Crowley’s magical diary method (Scientific Illuminism).',
    dillonNote: 'Keeping a magical notebook is basically writing kind letters to your future self in code.'
  },
  {
    id: 'ax_29',
    axiom: 'Oswald Wirth’s Tarot of the Magicians treats the twenty-two Trumps as an unbroken initiatory syntax, not fortune-teller’s gossip.',
    tradition: 'Oswald Wirth (Le Tarot des imagiers du Moyen Âge)',
    crowleyLink: 'Book of Thoth (structural symmetry of the 22 Atu along the Tree of Life).',
    dillonNote: 'Wirth drew his Major Arcana with compass and rule like a mason; Crowley painted his with solar storm-clouds.'
  },
  {
    id: 'ax_30',
    axiom: 'Magnetic rapport without moral clarity collapses into petty fascination; clarity without rapport remains barren pedantry.',
    tradition: 'Mesmer-Eyes / Puysé-Gourd / Du Potet / Wirth & Magick',
    crowleyLink: 'Book 4 Part I–II & Magick Without Tears (Ethics of Magick).',
    dillonNote: 'Both Mesmer-Eyes’s tub and Crowley’s circle fail the moment somebody tries to use wonder as a shortcut for arrogance.'
  },
  {
    id: 'ax_31',
    axiom: 'When the Hero separates from the Uroboric Great Mother, consciousness gains precision at the price of melancholy.',
    tradition: 'Erich Neumann (Origins and History of Consciousness)',
    crowleyLink: 'Liber 418 (18th Aethyr ZEN & 11th Aethyr ICH) & Atu VII The Chariot.',
    dillonNote: 'Maybe my gentle Toronno melancholy is just the toll paid for waking up enough to notice how big the night is.'
  },
  {
    id: 'ax_32',
    axiom: 'Eternal Recurrence tests every deed: would you will this exact wet midnight walk to return forever without editing a single frame?',
    tradition: 'Friedrich Knee-Ache (Thus Spoke Zarathustra)',
    crowleyLink: 'Liber AL II:34–45 & Crowley’s doctrine of Joyous Destiny.',
    dillonNote: 'If the walk includes warm dumplings at the end and one friendly chat by the curb, honestly—yes, loop it again.'
  },
  {
    id: 'ax_33',
    axiom: 'In the Book of Thoth, Court Cards name modes of elemental motion—Knight (Fire), Queen (Water), Prince (Air), Princess (Earth)—never stagnant rank.',
    tradition: 'Hermetic Order / Thoth Tarot Attribution',
    crowleyLink: 'Book of Thoth (Part III: The Court Cards) & Liber 777.',
    dillonNote: 'Calling the young Earth figure a Princess instead of a Page makes the whole suit feel poised for transformation.'
  },
  {
    id: 'ax_34',
    axiom: 'Disks ground spirit in tangible craft (Assiah), proving that matter is frozen light rather than fallen garbage.',
    tradition: 'Thoth Tarot (Suit of Disks) & Qabalah',
    crowleyLink: 'Book of Thoth (Ten of Disks = Wealth / Four Worlds) & Liber AL I:61.',
    dillonNote: 'Even a twelve-hour shift stitching cloaks on Spadina belongs to Disks when you treat every seam with care.'
  },
  {
    id: 'ax_35',
    axiom: 'Pseudo-Dionysius’s Divine Darkness and Crowley’s N.O.X. converge: light beyond ordinary optics appears as luminous night.',
    tradition: 'Christian Apophatic Mysticism & Thelema',
    crowleyLink: 'Liber 418 (2nd Aethyr ARN & 1st Aethyr LIL) & Little Essays Toward Truth.',
    dillonNote: 'Dazzling darkness is also what happens when you step out of a neon arcade onto unlit Queen’s Park grass.'
  },
  {
    id: 'ax_36',
    axiom: 'A symbol is never exhausted by one allegory; like a Qabalistic word, its numerical sum keeps opening fresh chambers.',
    tradition: 'Hermetic Gematria & Lotman’s Semiosphere',
    crowleyLink: 'Liber 500 (Sepher Sephiroth) & Liber 777.',
    dillonNote: 'That is why I never throw away scrap paper—every phone number might secretly sum to ABRAHADABRA.'
  },
  {
    id: 'ax_37',
    axiom: 'Anubis guides the soul in dusk-light precisely because dusk refuses to choose prematurely between sun and shadow.',
    tradition: 'Egyptian Funerary Myth (Anubis / Duat)',
    crowleyLink: 'Liber 777 (Path 29 Qoph / Atu XVIII The Moon twilight jackals & Path 24 Nun / Atu XIII Death) & Book of Thoth.',
    dillonNote: 'Dusk is Toronno’s truest season; everything silver and crimson meets peacefully at the curb.'
  },
  {
    id: 'ax_38',
    axiom: 'Persephone’s seasonal descent teaches that winter silence is not defeat, but seed-work beneath the frozen pavement.',
    tradition: 'Eleusinian / Hellenic Mystery',
    crowleyLink: 'Liber 777 (Malkuth / Path 32 Tau, Atu XXI The Universe) & Book of Thoth Atu II The Priestess.',
    dillonNote: 'Remembering Persephone makes walking past salt-crusted flowerbeds on Bloor Street feel quietly hopeful.'
  },
  {
    id: 'ax_39',
    axiom: 'Scientific Illuminism ("The Method of Science, the Aim of Religion") requires recording failures as faithfully as visions.',
    tradition: 'A∴A∴ / Aleister Crowley',
    crowleyLink: 'The Equinox Vol. I motto & Liber E vel Exercitiorum.',
    dillonNote: 'Recording failures honestly is strangely comforting—nobody expects perfection in your lab notebook, just truth.'
  },
  {
    id: 'ax_40',
    axiom: 'When every phenomenon ceases obstructing every other phenomenon, the whole city of Toronno becomes one breathing Temple.',
    tradition: 'Huayan Non-Obstruction, Lotman, Wirth, & Thelema',
    crowleyLink: 'Liber AL III:72–75 & Liber 418 (1st Aethyr LIL).',
    dillonNote: 'Even the grumpy Coalbucket, the red puddles, and my damp wool mittens belong inside the circle when the music finally lands.'
  }
];

export interface DillonLiberNote {
  id: string;
  liberRef: string;
  title: string;
  scholarlyFact: string;
  dillonMnemonic: string;
}

export const DILLON_LIBER_NOTES: DillonLiberNote[] = [
  {
    id: 'ln_01_tzaddi_heh',
    liberRef: 'Liber AL vel Legis I:57 & Book of Thoth',
    title: 'The Tzaddi and Heh Double Loop',
    scholarlyFact:
      'Liber AL I:57 states that Tzaddi (90, Path 15, Aries) belongs to Atu IV The Emperor, while Heh (5, Path 28, Aquarius) belongs to Atu XVII The Star, reversing the older Golden Dawn placement.',
    dillonMnemonic:
      'Emperor sits on Davenport Ridge with Tzaddi, and Keeper Heh pours stars into St. Lawrence Cistern.'
  },
  {
    id: 'ln_02_thoth_titles',
    liberRef: 'The Book of Thoth (1944, with Lady Frieda Harris)',
    title: 'Exact Thoth Major Arcana Nomenclature',
    scholarlyFact:
      'Crowley and Lady Frieda Harris title Atu II The Priestess, Atu VIII Adjustment (Lamed, Libra), Atu X Fortune (Kaph, Jupiter), Atu XI Lust (Teth, Leo), Atu XIV Art (Samekh, Sagittarius), Atu XX The Aeon (Shin), and Atu XXI The Universe (Tau).',
    dillonMnemonic:
      'Never say Justice, Strength, Temperance, Judgement, or The World near Osgoode Hall unless you want Justice Ma’at to raise an eyebrow.'
  },
  {
    id: 'ln_03_libra_dignity',
    liberRef: 'Liber 777 & Book of Thoth (Atu VIII)',
    title: 'Planetary Dignity of Libra in Atu VIII Adjustment',
    scholarlyFact:
      'Libra is ruled by Venus and is the sign in which Saturn is exalted, uniting aesthetic harmony (Venus) with strict mathematical exactness (Saturn) on Path 22 (Lamed, Geburah to Tiphareth).',
    dillonMnemonic:
      'Venus holds the brush, Saturn checks the plumb line, and together they weigh every seam.'
  },
  {
    id: 'ln_04_court_elements',
    liberRef: 'The Book of Thoth (Part III: Court Cards)',
    title: 'Elemental Formula of the Sixteen Thoth Court Cards',
    scholarlyFact:
      'Thoth courts replace King and Page with Knight (Fire, Chokmah, Atziluth), Queen (Water, Binah, Briah), Prince (Air, Tiphareth, Yetzirah), and Princess (Earth, Malkuth, Assiah), ruling four polar quadrants.',
    dillonMnemonic:
      'Knight sparks, Queen receives, Prince steers the chariot, and Princess grounds the throne in Malkuth.'
  },
  {
    id: 'ln_05_four_worlds',
    liberRef: 'Liber 777 & Sepher Sephiroth',
    title: 'Four Qabalistic Worlds and Tarot Suits',
    scholarlyFact:
      'Atziluth (Fire, Yod) corresponds to Wands, Briah (Water, Heh) to Cups, Yetzirah (Air, Vau) to Swords, and Assiah (Earth, Heh-final) to Disks, never Pentacles.',
    dillonMnemonic:
      'Wands burn, Cups reflect, Swords slice, and Disks pay the Spadina rent.'
  },
  {
    id: 'ln_06_zero_equals_two',
    liberRef: 'Liber AL I:27 to I:28 & Berashith',
    title: 'The Equation 0 = 2',
    scholarlyFact:
      'Crowley expresses manifestation as 0 = (+1) + (-1), meaning Naught divides into complementary polarities (Nuit and Hadit) without ever violating total equilibrium.',
    dillonMnemonic:
      'Zero splits into two halves so the universe can have someone to talk to over tea.'
  },
  {
    id: 'ln_07_eye_of_shiva',
    liberRef: 'The Book of Thoth (Atu XVI: The Tower)',
    title: 'Iconography of Atu XVI The Tower (Peh, Path 27)',
    scholarlyFact:
      'Atu XVI depicts the Eye of Shiva opening at the summit, breathing Martian fire (Peh = 80, Mouth) to demolish rigid structures while the Dove and Serpent emerge free.',
    dillonMnemonic:
      'Shiva opens one eye above Bay Street and three hundred years of stiff stone turn to skylight.'
  },
  {
    id: 'ln_08_stele_666',
    liberRef: 'Liber AL vel Legis & The Equinox of the Gods',
    title: 'The Stele of Revealing (Boulak 666, March 1904)',
    scholarlyFact:
      'In March 1904 at the Boulak Museum in Cairo, Rose Kelly pointed Crowley to the Dynasty XXVI funerary stele of Ankh-af-na-Khonsu, already catalogued as exhibit 666, preceding the April 8 to 10 dictation of Liber AL.',
    dillonMnemonic:
      'Nobody had to fake the museum number. Exhibit 666 was sitting quietly in Cairo waiting for a visitor.'
  },
  {
    id: 'ln_09_color_scales',
    liberRef: 'Liber 777 (Columns XV to XVIII)',
    title: 'The Four Qabalistic Color Scales',
    scholarlyFact:
      'Liber 777 assigns every Sephirah and Path across four scales: King Scale (Atziluth), Queen Scale (Briah), Emperor Scale (Yetzirah), and Empress Scale (Assiah). For Hod (8), Queen Scale is orange and King Scale is violet purple.',
    dillonMnemonic:
      'Checking the exact scale before arguing with the Thelema regulars saves at least forty minutes of shouting.'
  },
  {
    id: 'ln_10_aa_grades',
    liberRef: 'One Star in Sight & Liber 185',
    title: 'A.A. Grades and the Abyss',
    scholarlyFact:
      'Below the Abyss stand the Golden Dawn and Rosicrucian grades up to Exempt Adept (7=4 in Chesed). Crossing the Abyss leads to Magister Templi (8=3 in Binah), Magus (9=2 in Chokmah), and Ipsissimus (10=1 in Kether).',
    dillonMnemonic:
      'Notice how the numbers flip upside down as you climb: 10=1 puts the Crown right back inside humble Earth.'
  },
  {
    id: 'ln_11_liber_al_verses',
    liberRef: 'Liber AL vel Legis (Sub Figura CCXX)',
    title: 'Exact Verse Architecture of Liber AL (220 Verses)',
    scholarlyFact:
      'Chapter I (Nuit) contains 66 verses, Chapter II (Hadit) contains 79 verses, and Chapter III (Ra-Hoor-Khuit) contains 75 verses, totaling exactly 220 verses (22 Paths multiplied by 10 Sephiroth).',
    dillonMnemonic:
      'Sixty-six, seventy-nine, seventy-five. Every chapter adds up cleanly when you check the index.'
  },
  {
    id: 'ln_12_liber_resh',
    liberRef: 'Liber Resh vel Helios (Sub Figura CC)',
    title: 'Four Daily Solar Adorations',
    scholarlyFact:
      'Liber Resh prescribes four daily solar adorations: Ra at dawn (East), Ahathoor at noon (South), Tum at sunset (West), and Khephra at midnight (North), closing each with the Sign of Silence.',
    dillonMnemonic:
      'Facing north toward Queen’s Park at midnight for Khephra is the calmest way to reset after a long Spadina shift.'
  }
];
