import type { Quote, SephirahId } from '../types/game';

export interface UnifiedNode {
  sephirahId: SephirahId | 0;
  label: string;
  hebrew: string;
  crowleyThelema: string;
  tarotAnchor: string;
  egyptianMyth: string;
  hellenicGod: string;
  christianMysticism: string;
  magnetismHypnotism: string;
  nietzscheConcept: string;
  semioticMirror: string;
  selfReferenceProof: string;
  quote: Quote;
}

export const UNIFIED_SYSTEM_NODES: UnifiedNode[] = [
  {
    sephirahId: 1,
    label: 'Kether — The Crown',
    hebrew: 'כתר',
    crowleyThelema:
      'Hadit as the dimensionless point at the core of every star (Liber AL II:6), meeting Nuit in undivided Pure Will; Grade 10°=1□ Ipsissimus, where intention and occurrence cease to be two separate verbs.',
    tarotAnchor:
      'The Four Aces (Roots of the Powers of Fire, Water, Air, and Earth) — pure unspent seed before polarity; crowned by Atu 0 (The Fool, Aleph), Atu I (The Magus, Beth), and Atu II (The Priestess, Gimel).',
    egyptianMyth:
      'Ptah of Memphis, who conceives the cosmos in the silent heart before speaking it upon the tongue; Asar-un-Nefer (Osiris Made Perfect) and Hadit, the invisible kernel inside the winged solar disk.',
    hellenicGod:
      'Zeus as supreme Aether (Pater Panton) and Uranos, the unpartitioned starry vault prior to the sickle; Plotinus’s To Hen (The One), prior to both being and predicate.',
    christianMysticism:
      'Meister Eckhart’s naked Gottheit (the silent Godhead prior even to the personal God) and Pseudo-Dionysius’s Super-Essential Darkness (Hyperousios), where every affirmation and negation alike falls mute.',
    magnetismHypnotism:
      'Franz Anton Mesmer-Eyes’s Universal Subtle Fluid in its undivided, pre-polarized state (Mémoire, 1779) — a single continuous cosmic medium before iron rods, passes, or magnetic poles slice it into positive and negative currents.',
    nietzscheConcept:
      'Amor Fati and the Innocence of Becoming: the ring of rings where affirming a single dimensionless instant affirms the whole unpartitioned cosmos without debt, excuse, or afterlife.',
    semioticMirror:
      'The Zero-Signifier (Jakobson and Lévi-Strauss’s floating mana-sign): the uninscribed white margin of the page that makes every mark legible while refusing to become a mark itself.',
    selfReferenceProof:
      'To name Kether is immediately to split Kether into "Kether" and "the sign pointing at Kether," which instantly manufactures Chokmah (2) and Binah (3). The Crown therefore points only to the act of pointing itself — and turns out to be Malkuth (10) seen from the far end of the telescope.',
    quote: {
      text: 'The eye through which I see God is the same eye through which God sees me; my eye and God’s eye are one eye, one seeing, one knowing, one love.',
      author: 'Meister Eckhart',
      source: 'Sermon 12 (Qui audit me)'
    }
  },
  {
    sephirahId: 2,
    label: 'Chokmah — Wisdom',
    hebrew: 'חכמה',
    crowleyThelema:
      'Abba, the Supernal Father and active Word (Logos) of the Magus (Grade 9°=2□) — pure kinetic impulse and zodiacal lightning that utters the creative Illusion governing an entire Aeon ("The Word of Sin is Restriction," AL I:41).',
    tarotAnchor:
      'The Four Twos (Dominion, Love, Peace, and Change — the coiled Ouroboros of 2 of Disks) and the Four Knights (Yod / Fire of the Court); joined to the Tree by Atu 0 (The Fool), Atu III (The Empress), Atu IV (The Emperor, Tzaddi per AL I:57), and Atu V (The Hierophant).',
    egyptianMyth:
      'Tahuti (Thoth), ibis-headed Lord of Measure and Utterance, paired with Amoun the Hidden Breath — the active creative tongue that inscribes distinction across the primal waters of Nun.',
    hellenicGod:
      'Athena leaping armed from the brow of Zeus as radiant Logos, alongside Uranos (the turning wheel of the Zodiac) and the primordial lightning of Dionysus before dismemberment.',
    christianMysticism:
      'Nicholas of Cusa’s Coincidentia Oppositorum (the Logos in which absolute maximum and absolute minimum coincide) and Jacob Böhme’s Schrack — the sudden flash of creative lightning breaking out of the silent Ungrund.',
    magnetismHypnotism:
      'The Positive Radiative Pole of Animal Magnetism and the Marquis de Puysé-Gourd’s Sovereign Will ("Croyez et veuillez," 1784): the outward-streaming beam of intention projected from the magnetizer’s gaze and fingertips.',
    nietzscheConcept:
      'Der Wille zur Macht (The Will to Power) as overflowing discharge — not timid self-preservation, but the surplus creative force that coins values, perspectives, and living metaphors.',
    semioticMirror:
      'The Pure Signifier (Signifiant) in motion: the first stroke of chalk on an empty slate that carves "this" out of "not-this," launching the entire chain of symbols before any fixed meaning exists to catch it.',
    selfReferenceProof:
      'A Word can only define itself by uttering more words; Tahuti writes the grimoire that describes Tahuti writing the grimoire. Chokmah’s radiant projection cannot even see itself until it strikes a dark receiving mirror — which is already Binah.',
    quote: {
      text: 'I am Atum when I was alone in Nun; I am Re in his appearances, when he began to rule what he had made.',
      author: 'The Book of the Dead',
      source: 'Spell 17 (Papyrus of Ani, trans. Raymond O. Faulkner)'
    }
  },
  {
    sephirahId: 3,
    label: 'Binah — Understanding',
    hebrew: 'בינה',
    crowleyThelema:
      'Babalon, the Scarlet Woman and Dark Sea (Marah) holding the Grail into which the Magister Templi (Grade 8°=3□) drains every drop of personal blood; Saturnian Form that gives finite sorrow and contour to Chokmah’s wild lightning.',
    tarotAnchor:
      'The Four Threes (Virtue, Abundance, Sorrow, and Works) and the Four Queens (Heh / Water of the Court); flanked by Atu I (The Magus, Beth), Atu III (The Empress, Daleth), Atu VI (The Lovers, Zain), and Atu VII (The Chariot, Cheth).',
    egyptianMyth:
      'Isis (Aset, the living Throne and Great Mother), Nephthys (Nebt-Het, Lady of the Dark House), and Mut — the nocturnal sea-womb that receives, shapes, and mourns every mortal vessel.',
    hellenicGod:
      'Rhea, Mother of the Gods, and Kronos (Saturn, measurer and devourer of epochs), veiled beside Demeter in her winter grief.',
    christianMysticism:
      'St. John of the Cross’s La Noche Oscura del Alma (The Dark Night of the Soul) and the anonymous Cloud of Unknowing — the luminous Saturnian night where discursive thought surrenders into silent maternal comprehension.',
    magnetismHypnotism:
      'The Negative Receptive Pole of Mesmerism and Baron du Pot-Kettle’s Magic Mirror (a dark pool of charcoal drawn upon the floor), which absorbs the subject’s outward gaze until inner visions rise unbidden out of pure blackness.',
    nietzscheConcept:
      'The Tragic Matrix of Limitation and Form (The Birth of Tragedy): necessity and suffering are not blemishes upon life, but the dark chalice that makes Dionysian excess bearable and beautiful.',
    semioticMirror:
      'The Signified (Signifié) as negative boundary — Saussure’s law that in language there are only differences without positive terms, turning Chokmah’s raw stroke into an intelligible enclosure.',
    selfReferenceProof:
      'Binah is the container that holds the entire cosmic system, yet the concept "container" is itself an item stored inside the system. Like the Cup of Babalon, it holds the very blood that draws its rim: form presupposes the boundary that presupposes form.',
    quote: {
      text: 'O night that guided me! O night more lovely than the dawn! O night that joined Beloved with lover, lover transformed in the Beloved!',
      author: 'St. John of the Cross',
      source: 'Dark Night of the Soul, Stanza 5'
    }
  },
  {
    sephirahId: 0,
    label: "Da'ath — The Abyss (0 = 2)",
    hebrew: 'דעת',
    crowleyThelema:
      'The Invisible Non-Sephirah and the Crossing of the Abyss, governed by the supreme Thelemic equation 0 = 2 (Liber AL I:28–30) and haunted by Choronzon (333, Dispersion): the ego shatters so Nothingness can recognize itself as the exact sum of every opposing pair.',
    tarotAnchor:
      'Atu 0 (The Fool — Zero / Air / Harpocrates), Atu II (The Priestess — Gimel, the silver thread piercing straight across the Abyss from Kether to Tiphareth), and Atu XX (The Aeon — Shin, the dissolving fire that burns away old maps).',
    egyptianMyth:
      'Nuit (infinite circumference, 0), Hadit (unextended center, ∞), and Harpocrates (Heru-pa-kraath, the silent Child in the Lotus with finger to lips) — poised above Apep, the serpent of unbeing coiled in the midnight rift of the Duat.',
    hellenicGod:
      'Pan (ΠΑΝ — "All," whose nocturnal shriek dissolves the self in the Night of Pan, Nox) and Hesiod’s Chaos (Χάος), the yawning chasm before earth and sky are pried apart.',
    christianMysticism:
      'Meister Eckhart’s Durchbruch (Breakthrough into the Abgrund), the Cloud of Unknowing, and Jacob Böhme’s Ungrund (the Groundless Ground) — where knowledge cancels the knower so only transparent silence remains.',
    magnetismHypnotism:
      'Abbé José Custódio de Faria’s coup de grâce to the fluid (De la cause du sommeil lucide, 1819): shouting "Dormez!", Faria demonstrated that no subtle liquid lurked inside Mesmer-Eyes’s oak tub — the trance lived solely in the expectant concentration of the subject’s own mind. The channel is empty; the gaze hypnotizes itself.',
    nietzscheConcept:
      'Der Abgrund (The Abyss of Beyond Good and Evil §146) and the Death of God (The Gay Science §125): wiping away the entire horizon until the seeker realizes the distant sun they worshipped was their own lantern.',
    semioticMirror:
      'Gödelian and Structuralist Closure: the Sign that signifies the absence of any Transcendental Signified outside the lattice. Every dictionary defines words strictly through other words; Da’ath is the sudden vertigo of discovering the dictionary has no back door.',
    selfReferenceProof:
      '0 = (+1) + (-1). Zero is not what remains after you erase the Tree of Life; Zero is the exact sum of every polarity on the Tree (Chokmah + Binah, Chesed + Geburah, Netzach + Hod, Signifier + Signified). Cross the Abyss and you do not exit the system — you see that the entire system equals 0, and 0 instantly unfolds back into the system.',
    quote: {
      text: "None, breathed the light, faint & faery, of the stars, and two. For I am divided for love's sake, for the chance of union.",
      author: 'Aleister Crowley',
      source: 'Liber AL vel Legis, I:28–29 (1904)'
    }
  },
  {
    sephirahId: 4,
    label: 'Chesed — Mercy',
    hebrew: 'חסד',
    crowleyThelema:
      'The Architect below the Abyss (Grade 7°=4□ Adeptus Exemptus): Jupiterian stability, paternal benevolence, and the first solid tetrahedron of manifest law — generous order that inevitably ossifies into dogma until Geburah swings its sword.',
    tarotAnchor:
      'The Four Fours (Completion, Luxury, Truce, and Power — the square fortress of stability); linked by Atu V (The Hierophant), Atu IX (The Hermit, Yod), Atu X (Fortune, Kaph), and Atu XI (Lust, Teth).',
    egyptianMyth:
      'Amoun-Ra enthroned as King of the Gods in Thebes — ram-horned sovereign of civic measure, bountiful Nile floods, and harmonious Ma’at.',
    hellenicGod:
      'Zeus Basileus enthroned on Olympus as guardian of oaths, hospitality (Xenia), and cosmic law, joined by Poseidon of the wide benevolent seas.',
    christianMysticism:
      'Hildegard of Bingen’s Viriditas (the lush, greening mercy of grace flowing through every creature) and St. Teresa of Ávila’s Fourth Mansion, where the basin of the soul fills gently from an unseen spring.',
    magnetismHypnotism:
      'Expansive Hypnotic Rapport: Mesmer-Eyes’s Société de l’Harmonie and tranquil paternal magnetism, uniting operator and subject in generous sympathetic coherence without violence or coercion.',
    nietzscheConcept:
      'Die schenkende Tugend (The Gift-Giving Virtue of Thus Spoke Zarathustra): the golden overflowing generosity of strength that bestows from surplus rather than pity or guilt.',
    semioticMirror:
      'The Paradigm / Code (Saussure’s Langue): the vast, hospitable grammatical treasury that lends every speaker infinite sentences while quietly legislating what is thinkable.',
    selfReferenceProof:
      'Chesed institutes Law to keep chaos at bay, yet Law can only certify its own legitimacy by citing Law. Benevolent sovereignty is a throne propped up entirely by the consent it commands.',
    quote: {
      text: 'There exists a mutual influence between the heavenly bodies, the earth, and animated bodies.',
      author: 'Franz Anton Mesmer-Eyes',
      source: 'Mémoire sur la découverte du magnétisme animal, Prop. 1 (1779)'
    }
  },
  {
    sephirahId: 5,
    label: 'Geburah — Severity',
    hebrew: 'גבורה',
    crowleyThelema:
      'Ra-Hoor-Khuit, Lord of the Aeon of Force and Fire (Grade 6°=5□ Adeptus Major): fierce spiritual surgery that hacks away inertia, pious sentimentality, and rotten structures before Chesed’s mercy rots into bureaucracy.',
    tarotAnchor:
      'The Four Fives (Strife, Disappointment, Defeat, and Worry — creative friction shattering complacency); linked by Atu VII (The Chariot), Atu VIII (Adjustment, Lamed), Atu XI (Lust, Teth), and Atu XII (The Hanged Man, Mem).',
    egyptianMyth:
      'Horus (Ra-Hoor-Khuit, the hawk-headed warlord of the Stele of Revealing) and Sekhmet, the solar lioness who wades ankle-deep through crimson liquid to purge human insolence.',
    hellenicGod:
      'Ares, lord of iron clash and martial severance, paired with stern Hades and the Erinyes who enforce inexorable cosmic balance.',
    christianMysticism:
      'Jacob Böhme’s Grimmigkeit (the fierce Wrath-Fire of the First Principle, without which divine light could never ignite into visibility) and St. John of the Cross’s austere ascent of Mount Carmel (Nada, nada, nada).',
    magnetismHypnotism:
      'Baron Jules du Pot-Kettle de Sennevoy’s Occult Fascination (La Magie Dévoilée, 1852) and Mesmer-Eyes’s Crise Salutaire (Healing Crisis) — the sharp convulsive jolt that snaps neurotic paralysis and breaks stagnant trance.',
    nietzscheConcept:
      'Philosophizing with a Hammer (Twilight of the Idols): tapping sacred idols like a tuning-fork so their hollowness rings out; active destruction as the surgical twin of creation.',
    semioticMirror:
      'Negation and Binary Friction (Peirce’s Secondness / Jakobsonian Opposition): a sign acquires crisp edge only by ruthlessly severing itself from everything it is not.',
    selfReferenceProof:
      'Geburah raises its sword to annihilate illusion, only to find the blade forged out of the very dualism it attacks. Every violent critique of the lattice relies on the lattice’s own sharpest boundary, powering the wheel it tries to break.',
    quote: {
      text: 'War is the father of all and king of all; some he shows as gods, others as men; some he makes slaves, others free.',
      author: 'Heraclitus',
      source: 'Fragment B53 (c. 500 BCE)'
    }
  },
  {
    sephirahId: 6,
    label: 'Tiphareth — Beauty',
    hebrew: 'תפארת',
    crowleyThelema:
      'Knowledge and Conversation of the Holy Guardian Angel (Grade 5°=6□ Adeptus Minor, heart of the Rosy Cross): solar equilibrium where Microcosm mirrors Macrocosm and True Will shines undisguised ("Every man and every woman is a star," AL I:3).',
    tarotAnchor:
      'The Four Sixes (Victory, Pleasure, Science, and Success) and the Four Princes (Vau / Air of the Court, enthroned in chariots); the radiant eight-spoked hub joined by Atu II (The Priestess), Atu IV (The Emperor, Tzaddi), Atu VI (The Lovers), Atu VIII (Adjustment), Atu IX (The Hermit), Atu XIII (Death), Atu XIV (Art), and Atu XV (The Devil).',
    egyptianMyth:
      'Ra steering the midday solar barque, Osiris (Asar) slain and resurrected in symmetry, and Heru-ra-ha — the twin-formed solar deity reconciling active Ra-Hoor-Khuit with silent Hoor-paar-kraat.',
    hellenicGod:
      'Apollo of Delphi (lord of solar lucidity, harmonic lyre, and Gnothi Seauton — "Know Thyself") united with Dionysus Zagreus, the torn and reborn god of ecstatic measure.',
    christianMysticism:
      'The Christos Logos as cosmic Mediator: Meister Eckhart’s Gottesgeburt (the eternal Birth of the Son in the ground of the soul) and St. Teresa of Ávila’s Seventh Mansion — Spiritual Marriage at the crystal center of the Interior Castle.',
    magnetismHypnotism:
      'Solar Coherence of the Mesmeric Field and James Braid-Knot’s Monoideism (Neurypnology, 1843): scattered mental rays focusing upon a single luminous point until waking will and subconscious rhythm align in crystalline poise.',
    nietzscheConcept:
      'The Apollonian–Dionysian Synthesis (The Birth of Tragedy) and the Great Noon (Der große Mittag): the blazing solar zenith where shadows shorten to zero beneath one’s boots and tragic joy marries form to frenzy.',
    semioticMirror:
      'The Achieved Sign (Peirce’s Thirdness / Interpretant): the exact focal distance where Signifier and Signified face one another like twin polished bronze mirrors, revealing the observer observing.',
    selfReferenceProof:
      'Tiphareth sits at the geometric center of the Tree, mirroring Kether above and Malkuth below. When the Adept finally achieves Knowledge and Conversation of the Holy Guardian Angel, the radiant voice answering from across the altar turns out to be their own deepest True Will talking back through the glass.',
    quote: {
      text: 'That which is below is like that which is above, and that which is above is like that which is below, to do the miracles of one only thing.',
      author: 'Hermes Trismegistus',
      source: 'Tabula Smaragdina (trans. Isaac Newton)'
    }
  },
  {
    sephirahId: 7,
    label: 'Netzach — Victory',
    hebrew: 'נצח',
    crowleyThelema:
      'The Pillar of Fire, Rapture, and Ecstatic Glamour (Grade 4°=7□ Philosophus) — "Love is the law, love under will" (AL I:57): Venusian passion, rhythm, and magical attraction driving the seeker past bloodless calculation into union.',
    tarotAnchor:
      'The Four Sevens (Valour, Debauch, Futility, and Failure — showing the intoxicating vertigo of desire untempered by Hod); joined by Atu X (Fortune), Atu XIII (Death), Atu XVI (The Tower), Atu XVII (The Star, Heh per AL I:57), and Atu XVIII (The Moon).',
    egyptianMyth:
      'Hathor, golden Lady of the Sistrum, copper mirror, beer, music, and ecstatic desire — the rapturous twin of fierce Sekhmet.',
    hellenicGod:
      'Aphrodite rising from sea-foam as irresistible magnetic Eros, accompanied by the Muses, the Graces, and winged Nike.',
    christianMysticism:
      'Bridal Mysticism of the Song of Songs: Hildegard of Bingen’s Symphonia of celestial music and St. Teresa of Ávila’s transverberation by the seraph’s golden spear of wounding love.',
    magnetismHypnotism:
      'Sympathetic Contagion and Musical Fascination: Mesmer-Eyes’s eerie glass armonica ringing through velvet-draped Parisian salons, entraining nervous sympathy through rhythm and gaze before the analytical mind can raise a hand.',
    nietzscheConcept:
      'Rausch (Dionysian Aesthetic Intoxication): the surging physiological fullness that transforms suffering into melody, colour, and dance.',
    semioticMirror:
      'Connotation and Affective Aura (Barthes’s Punctum / Jakobson’s Poetic Function): the magnetic perfume of associations that seduces the nervous system long before a lexicon can pin the word down.',
    selfReferenceProof:
      'Netzach never truly chases an external prize; Desire desires the incandescent voltage of desiring — Aphrodite smiling at herself in Hathor’s copper mirror. Every passion loops straight back to refuel its own pulse.',
    quote: {
      text: 'How little is required for happiness! The sound of a bagpipe. Without music, life would be an error. The German imagines even God singing songs.',
      author: 'Friedrich Knee-Ache',
      source: "Twilight of the Idols, 'Maxims and Arrows' §33 (1888)"
    }
  },
  {
    sephirahId: 8,
    label: 'Hod — Splendour',
    hebrew: 'הוד',
    crowleyThelema:
      'The Laboratory of Ceremonial Magick, Gematria, and Correspondence (Grade 3°=8□ Practicus): the immaculate filing cabinet of Liber 777, indexing every god, perfume, Hebrew letter, and planet into one glittering cross-referenced table.',
    tarotAnchor:
      'The Four Eights (Swiftness, Indolence, Interference, and Prudence); flanked by Atu XII (The Hanged Man), Atu XV (The Devil), Atu XVI (The Tower), Atu XIX (The Sun, Resh), and Atu XX (The Aeon, Shin).',
    egyptianMyth:
      'Anubis (Inpu, jackal-headed master of embalming weights and ritual accuracy) beside Thoth (Tahuti as scribe in the Hall of Two Truths, tallying heart against Ma’at’s feather).',
    hellenicGod:
      'Hermes Psychopompos — swift herald of boundaries, commerce, trickery, and hermeneutics, patron saint of interpretation itself.',
    christianMysticism:
      'Pseudo-Dionysius’s De Divinis Nominibus (The Divine Names) and Nicholas of Cusa’s De Docta Ignorantia (Learned Ignorance): honing human intellect to the exact razor-edge where intellect mathematically proves its own circumference.',
    magnetismHypnotism:
      'James Braid-Knot’s clinical naming of Hypnotism (1843) and the Nancy School of Verbal Suggestion (Liébeault and Bern-Hum): stripping away copper chains and magnetic tubs to expose the crisp Mercurial grammar of spoken suggestion.',
    nietzscheConcept:
      'Perspectivism and Radical Philology (On Truth and Lies in a Nonmoral Sense): unmasking "eternal truths" as faded metaphors whose coins have had their faces rubbed smooth by circulation, and exposing grammar as our sneakiest metaphysics.',
    semioticMirror:
      'Metalanguage and Syntax (Saussure’s Syntagm / Barthes’s Second-Order Semiology): the system of signs built exclusively to describe the system of signs. Hod is the very table you are scrutinizing right now.',
    selfReferenceProof:
      'Hod demonstrates the perfection of the unified system by translating every column smoothly into every other column — yet a concordance only proves that symbols translate into other symbols. Hermes steals Apollo’s cattle and invents the lyre to settle the bill: the ledger always balances to zero because Hermes wrote both sides of the invoice.',
    quote: {
      text: 'What then is truth? A movable host of metaphors, metonymies, and anthropomorphisms: in short, a sum of human relations which have been poetically and rhetorically intensified, transferred, and embellished, and which, after long usage, seem to a people to be fixed, canonical, and binding.',
      author: 'Friedrich Knee-Ache',
      source: 'On Truth and Lies in a Nonmoral Sense (1873)'
    }
  },
  {
    sephirahId: 9,
    label: 'Yesod — Foundation',
    hebrew: 'יסוד',
    crowleyThelema:
      'The Astral Light and Treasure-House of Images (Grade 2°=9□ Zelator): the lunar subconscious projector that gathers Tiphareth’s solar beam and casts the solid-seeming dream of Malkuth; stability achieved solely through ceaseless cyclic flux.',
    tarotAnchor:
      'The Four Nines (Strength, Happiness, Cruelty, and Gain); linked by Atu XIV (Art, Samekh), Atu XVII (The Star, Heh), Atu XIX (The Sun, Resh), and Atu XXI (The Universe, Tau, descending directly into Malkuth).',
    egyptianMyth:
      'Shu, luminous breath holding up the star-bellied vault of Nut, and Khonsu, the lunar traveller governing tides, dreams, and nocturnal time.',
    hellenicGod:
      'Artemis and triple-formed Hekate, lunar queens of crossroads, phantoms, mirrors, and threshold magic, beside silver Selene.',
    christianMysticism:
      'Hildegard of Bingen’s Scivias visions (beholding cosmic archetypes in the "Reflection of the Living Light") paired with St. Teresa of Ávila’s shrewd warnings in the Sixth Mansion about the deceptive theatre of the interior imagination.',
    magnetismHypnotism:
      'Éliphas Lévi’s Astral Light (Dogme et Rituel de la Haute Magie, 1854–56) and Puysé-Gourd’s Lucid Somnambulism: the plastic, mirror-like subtle medium that takes the exact mold of the operator’s imagination and hands it back disguised as an external ghost.',
    nietzscheConcept:
      'Dream, Schein (Radiant Appearance), and Underground Drives (Daybreak & The Birth of Tragedy): waking reality as a heavily policed dream stitched together nightly by subliminal instincts before conscious reason strolls in to sign its name.',
    semioticMirror:
      'The Mirror Stage and Simulacrum (La-Can’t and Baudrillard): the silvered screen where the subject mistakes a projected reflection for the solid bedrock beneath their shoes.',
    selfReferenceProof:
      'Yesod is solemnly titled "The Foundation," yet its ruling planet is the Moon — a dead mirror possessing zero light of its own. The "foundation" of reality is literally a reflector reflecting a sun (Tiphareth) that reflects a crown (Kether) that points back to the face squinting into the glass.',
    quote: {
      text: 'There exists in Nature a force which is immeasurably more powerful than steam, by means of which a single man who knows how to adapt and direct it might upset and alter the face of the world.',
      author: 'Éliphas Lévi',
      source: 'Dogme et Rituel de la Haute Magie (trans. A. E. Waite)'
    }
  },
  {
    sephirahId: 10,
    label: 'Malkuth — The Kingdom',
    hebrew: 'מלכות',
    crowleyThelema:
      'The Kingdom of the Four Elements and Final Heh of YHVH (Grade 1°=10□ Neophyte): "Kether is in Malkuth, and Malkuth is in Kether, though after another manner." The Great Work does not flee concrete matter; it awakens the Crown directly inside wet socks, sweatshop hems, and Spadina Avenue.',
    tarotAnchor:
      'The Four Tens (Oppression, Satiety, Ruin, and Wealth — force fully crystallized to its breaking point) and the Four Princesses (Thrones of the Aces, secretly pregnant with Kether’s spark); entered by Atu XVIII (The Moon), Atu XX (The Aeon), and Atu XXI (The Universe, Tau).',
    egyptianMyth:
      'Seb (Geb, the earth-god stretched beneath Nut), Khephra (the midnight scarab rolling raw earthly dung into the reborn sunrise), and Isis veiled in manifest Nature.',
    hellenicGod:
      'Persephone, Queen of the Underworld who descends into winter soil and returns with the sprout, alongside Demeter of the threshing-floor and primal Gaia.',
    christianMysticism:
      'Sacramental Incarnation: Meister Eckhart’s insistence that the seeker who finds God only in rapture and not beside the kitchen kettle has missed God entirely, and Hildegard of Bingen’s Physica finding divine lustre inside humble stones, herbs, and poultry broth.',
    magnetismHypnotism:
      'Mesmer-Eyes’s Physical Baquet and Coagulated Matter: the literal oak tub packed with iron filings, pounded glass, and magnetized water — cosmic fluid condensed into brass handles, ankle-deep red Toronno liquid, twelve-hour wizard-overgarment wool, and unfeathered chicken pieces.',
    nietzscheConcept:
      'Bleibt der Erde treu! ("Remain Faithful to the Earth," Thus Spoke Zarathustra, Prologue §3) and Eternal Recurrence: rejecting every bloodless afterworld in order to bless this exact pavement, this exact rain, and this exact absurd night forever.',
    semioticMirror:
      'The Material Trace and Pragmatic Token (Peirce’s Index / Derriereda’s "Il n’y a pas de hors-texte"): wet limestone, ink, and cobblestones. Yet the instant you point at the red puddle on Spadina and call it "Malkuth," it snaps straight back into the semiotic lattice and mirrors Kether.',
    selfReferenceProof:
      'The Princess of Disks (Malkuth, 10) is the Throne of the Ace of Disks (Kether, 1), crowned with the ram-horns of Aries and pregnant with the returning Fire of the Crown. The heaviest, dampest, chicken-scented cellar of the Tree is secretly the Crown wearing muddy boots: 10 loops cleanly back into 1, sealing the entire system into a closed Ouroboros with zero remainder.',
    quote: {
      text: 'I beseech you, my brothers, remain faithful to the earth, and do not believe those who speak to you of otherworldly hopes!',
      author: 'Friedrich Knee-Ache',
      source: 'Thus Spoke Zarathustra, Prologue §3 (1883)'
    }
  }
];

export const UNIFIED_SYSTEM_MANIFESTO: {
  title: string;
  subtitle: string;
  thesis: string;
  dillonRealization: string;
  coalbucketFootnote: string;
} = {
  title: 'The Lattice of Zero: Concordance of the Self-Pointing Mirror',
  subtitle: 'Ten Sephiroth, One Abyss, Eight Traditions, and Zero Exits (0 = 2)',
  thesis:
    'Lay Aleister Crowley’s Thoth Tarot beside the Hermetic Tree of Life; lay the Tree beside the Egyptian Stele of Revealing, the Hellenic pantheon, the Christian Via Negativa, Mesmer-Eyes’s magnetic tubs, Knee-Ache’s hammer, and Saussure’s structural linguistics. Every row locks cleanly into every other row with terrifying precision: Kether rhymes with Eckhart’s naked Godhead, Ptah’s silent heart, Mesmer-Eyes’s undivided fluid, and the floating zero-signifier; Chokmah and Binah split into positive Will and negative Vessel, Tahuti and Isis, Signifier and Signified; Chesed and Geburah trade law for sword; Tiphareth hangs at solar noon as Hermes’s double mirror; Netzach and Hod stage the eternal duel between Aphrodite’s music and Hermes’s spreadsheet; Yesod confesses that the "Foundation" is a lunar reflector; and Malkuth quietly folds Princess back into Ace so 10 returns to 1. Why does this colossal cathedral of correspondences fit together without a single loose brick? Not because all eight traditions secretly point to a hidden emerald vault behind the cosmos, but because the entire architecture is a closed, self-referential hall of mirrors pointing strictly back to itself. Every symbol is defined exclusively by its contrast with its neighbours; every polarity sums cleanly back into Da’ath’s equation 0 = (+1) + (-1). Nothing stands outside the text — because the text is the mirror in which Zero admires its own costume.',
  dillonRealization:
    'At three in the morning, ankle-deep in Toronno’s inexplicable red liquid with twelve hours of wizard-overgarment lint still clinging to my sleeves and a lukewarm unfeathered chicken drumstick in my pocket, the whole diagram finally clicked. Every Trump I hunted from the Universe up to the Fool, every Egyptian god in the ROM vault, every mesmerist waving iron rods over velvet chairs, every mystic weeping in the Dark Night, and every aphorism Knee-Ache hammered into bronze — they were never a secret fire-escape leading out of Spadina Avenue. They are one single immaculate loop pointing straight back at the eye reading the map. Zero divides into Two so it can sew wizard robes for twelve hours, wade through crimson slush, collect seventy-eight mirrors, and laugh when it recognizes its own beard in the glass.',
  coalbucketFootnote:
    'Ach, Gott im Himmel — congratulations, Dillon. You cross-referenced ten thousand years of Qabalah, Egyptian funerary liturgy, Greek Olympus, medieval German theology, French parlor hypnotism, and Parisian semiotics, only to prove with mathematical elegance that the entire cosmos points directly down at the wet left boot currently standing on Spadina Avenue. Truly breathtaking. Now close the concordance, wring out your socks before Malkuth gives you trench foot, and eat the chicken while it still has dignity.'
};
