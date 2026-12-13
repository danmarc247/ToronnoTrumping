/**
 * 24 Absurd "Topics of the Night" & 120 Unique Simultaneous Talking Points
 * for the Toronno Thelema Gathering (Darron, Dirron, Duroon, Dollon, Dellon & Dorron),
 * mixing authentic Crowley / Thelema vocabulary with mundane everyday Toronno life.
 */

export interface ThelemaNightTopic {
  id: string;
  topicOfTheNight: string;
  talkingPoints: { speaker: string; line: string }[];
}

export const THELEMA_NIGHT_TOPICS: ThelemaNightTopic[] = [
  {
    id: 'tn_presto_abyss',
    topicOfTheNight: 'Crossing the Abyss When Your Presto Card Auto-Reload Fails at Spadina Station',
    talkingPoints: [
      { speaker: 'Darron', line: 'Bro, the red beep at the turnstile IS Choronzon—pure dispersion of the ego-balance!' },
      { speaker: 'Dirron', line: '93! No, tapping twice is literally performing the Star Ruby against transit bureaucracy!' },
      { speaker: 'Duroon', line: 'If your True Will is to reach Ossington, the Secret Chiefs will open the accessible gate!' },
      { speaker: 'Dollon', line: 'Wait, I calculated my Presto balance in Hebrew Gematria and it came out to minus 418!' },
      { speaker: 'Dellon', line: 'Every fare inspector is an Ordeal of Malkuth, man—just project your Astral Body onto the 510!' }
    ]
  },
  {
    id: 'tn_flatpack_hga',
    topicOfTheNight: 'Attaining Knowledge & Conversation of the Holy Guardian Angel While Assembling Flat-Pack Bookshelves',
    talkingPoints: [
      { speaker: 'Dorron', line: 'The missing wooden dowel is Nuit—infinite space where a peg ought to be!' },
      { speaker: 'Darron', line: 'Read the wordless Swedish diagrams in silence, bro, that’s pure Liber Legis transmission!' },
      { speaker: 'Dirron', line: 'My Allen key bent at ninety-three degrees—obviously a direct sign from Aiwass!' },
      { speaker: 'Duroon', line: 'No, no, putting the back panel on upside-down is the Qlippothic Shell of Assembly!' },
      { speaker: 'Dollon', line: 'When the shelf wobbles slightly left, you have entered the Pillar of Severity, 93/93!' }
    ]
  },
  {
    id: 'tn_raccoon_babalon',
    topicOfTheNight: 'Is the Green-Bin Raccoon on Harbord Street an Avatar of the Beast or Just Hungry?',
    talkingPoints: [
      { speaker: 'Dellon', line: 'Look at the little masked paws unlocking the latch—that’s pure Adeptus Exemptus dexterity!' },
      { speaker: 'Dorron', line: 'No, bro, it tipped over my compost bin under a waxing moon—clearly the Aeon of Horus!' },
      { speaker: 'Darron', line: 'Crowley literally wrote "Every man and every woman is a star"—he didn’t exclude urban marsupials!' },
      { speaker: 'Dirron', line: 'Wait, raccoons aren’t marsupials—DON’T INTERRUPT MY SOLAR-PHALLIC CURRENT, MAN!' },
      { speaker: 'Duroon', line: 'I offered it a stale bagel as a Cake of Light and it hissed in Enochian!' }
    ]
  },
  {
    id: 'tn_landlord_choronzon',
    topicOfTheNight: 'Banishing an Above-Guideline Rent Increase Using the Lesser Ritual of the Pentagram',
    talkingPoints: [
      { speaker: 'Dollon', line: 'An N1 form is literally a Black Lodge curse disguised as provincial stationery!' },
      { speaker: 'Dellon', line: 'Trace the invoking pentagram of Earth right over the radiator clanking at 4 AM!' },
      { speaker: 'Dorron', line: 'Bro, my landlord’s initials add up to 666 if you misspell his last name twice!' },
      { speaker: 'Darron', line: 'True Will means refusing to pay twenty-six hundred for a basement with no window to Tiphareth!' },
      { speaker: 'Dirron', line: 'Wait, did anybody actually file with the Landlord and Tenant Board or did we just burn sage?' }
    ]
  },
  {
    id: 'tn_sourdough_aeon',
    topicOfTheNight: 'Neglected Sourdough Starter as the Alchemical Solve et Coagula of the New Aeon',
    talkingPoints: [
      { speaker: 'Duroon', line: 'I forgot to feed my jar for three weeks and now it smells like the City of the Pyramids!' },
      { speaker: 'Dollon', line: 'That grey liquid on top is the Elixir of Life, bro—definitely do NOT pour it down the sink!' },
      { speaker: 'Dellon', line: 'Feeding it rye flour at midnight is basically the Gnostic Mass for carbohydrates!' },
      { speaker: 'Dorron', line: '93! When the crust blisters, you’re witnessing Hadit expanding inside gluten!' },
      { speaker: 'Darron', line: 'Mine exploded in the fridge and ruined my Oat Milk—classic Ordeal of the Abyss!' }
    ]
  },
  {
    id: 'tn_patio_pitcher',
    topicOfTheNight: 'Splitting a Lukewarm Patio Pitcher According to the Law of Liberty (Liber OZ)',
    talkingPoints: [
      { speaker: 'Dirron', line: 'Liber OZ clearly states man has the right to drink what he will—so stop counting my refills!' },
      { speaker: 'Duroon', line: 'Bro, you drank half the pitcher while explaining the Tree of Life to the waitress!' },
      { speaker: 'Dollon', line: 'Eighteen percent automatic gratuity is an uninitiated imposition on Sovereign Will!' },
      { speaker: 'Dellon', line: 'Wait, who ordered the truffle fries? Was that an act of Pure Will or mere appetite?' },
      { speaker: 'Dorron', line: 'Let’s pay by e-transfer in the exact sum of $9.30 each and let the Universe cover tax!' }
    ]
  },
  {
    id: 'tn_laundromat_karma',
    topicOfTheNight: 'The Vanished Left Sock at the Coin Laundromat: Portal to Da’ath or Lint Trap?',
    talkingPoints: [
      { speaker: 'Darron', line: 'Da’ath isn’t even a real Sephirah, bro, which is EXACTLY where my wool socks keep going!' },
      { speaker: 'Dirron', line: 'Every spin cycle is the Wheel of Fortune—Atu X turning your dark robes slightly pink!' },
      { speaker: 'Duroon', line: 'Someone left a dryer sheet in Machine Four and I’m pretty sure it’s a talisman!' },
      { speaker: 'Dollon', line: 'Never put ceremonial black shrouds on high heat or your True Will shrinks two sizes!' },
      { speaker: 'Dellon', line: 'Standing in front of a coin-changer with a wrinkled five-dollar bill is the ultimate Dark Night of the Soul!' }
    ]
  },
  {
    id: 'tn_dentist_ordeal',
    topicOfTheNight: 'Enduring a Six-Month Dental Cleaning as an Initiation into the Grade of Zelator',
    talkingPoints: [
      { speaker: 'Dorron', line: 'When the hygienist asks if you’ve been flossing, maintain Oath of Silence—never break rapport!' },
      { speaker: 'Darron', line: 'Bro, the little suction straw is literally the Cup of Babalon draining your mortal saliva!' },
      { speaker: 'Dirron', line: 'Staring at that ceiling poster of a tropical beach IS practicing Dharana—one-pointed concentration!' },
      { speaker: 'Duroon', line: '93! Fluoride varnish is basically the Oil of Abramelin for your bicuspids!' },
      { speaker: 'Dollon', line: 'She told me my gums were slightly inflamed—classic unbalanced Fire of Wands, man!' }
    ]
  },
  {
    id: 'tn_streaming_trial',
    topicOfTheNight: 'Forgetting to Cancel a Free Seven-Day Streaming Trial: Failure of Magickal Memory?',
    talkingPoints: [
      { speaker: 'Dellon', line: 'Crowley made students record every minute in a Magical Diary—nobody would miss a $14.99 renewal!' },
      { speaker: 'Dorron', line: 'Auto-billing is literally black-brother vampirism operating through Visa Debit!' },
      { speaker: 'Darron', line: 'I only signed up to watch one documentary on Egypt and now I’m funding the Old Aeon!' },
      { speaker: 'Dirron', line: 'Bro, navigating five "Are you sure you want to cancel?" screens IS the Trial of the Guardian!' },
      { speaker: 'Duroon', line: 'Just invoke Harpocrates and dispute the charge in absolute silence!' }
    ]
  },
  {
    id: 'tn_microwave_burrito',
    topicOfTheNight: 'Reheating a Frozen Burrito: Why Is the Edge Solar Fire While the Center Remains Ice of Binah?',
    talkingPoints: [
      { speaker: 'Dollon', line: 'It’s the exact equilibrium of Atu XIV Art—except the tortilla refused to harmonize Fire and Water!' },
      { speaker: 'Dellon', line: 'Rotate it ninety-three degrees halfway through, bro, it’s basic Hermetic thermodynamics!' },
      { speaker: 'Dorron', line: 'Wait, wrapping it in a damp paper towel is literally constructing a Mesmeric condenser!' },
      { speaker: 'Darron', line: 'If you bite straight into lava cheese without testing, that’s pure Atu XVI The Tower!' },
      { speaker: 'Dirron', line: 'Honestly, letting it sit for two minutes afterward requires more discipline than the Middle Pillar!' }
    ]
  },
  {
    id: 'tn_bikelane_will',
    topicOfTheNight: 'Delivery Vans Parked in the Bloor Bike Lane as an Obstruction of the Formula of the Star',
    talkingPoints: [
      { speaker: 'Duroon', line: 'Every star has its own orbit—EXCEPT when a courier puts his hazard lights on right in my path!' },
      { speaker: 'Dollon', line: 'Hazard lights are not a Banishing Ritual, bro, you can’t just blink orange and suspend law!' },
      { speaker: 'Dellon', line: 'Ringing my brass bicycle bell three times is literally the Battery of the Grade of Neophyte!' },
      { speaker: 'Dorron', line: 'Swinging out into Bloor traffic takes the fearless leap of Atu 0 The Fool!' },
      { speaker: 'Darron', line: 'Wait, what if the delivery guy’s True Will is dropping off forty boxes of oat-milk?' }
    ]
  },
  {
    id: 'tn_wifi_astral',
    topicOfTheNight: 'Resetting the Router at 2 AM: Re-Establishing the Magickal Link with the Secret Chiefs',
    talkingPoints: [
      { speaker: 'Dirron', line: 'Unplugging it for thirty seconds is pure kenosis—emptying the vessel so the signal returns!' },
      { speaker: 'Duroon', line: 'That blinking amber LED is definitely a lunar correspondence, bro, don’t touch the coax!' },
      { speaker: 'Dollon', line: 'Calling customer support is descending straight into the Seventh Aethyr of Hold Music!' },
      { speaker: 'Dellon', line: 'My Wi-Fi password is literally ABRAHADABRA93 and somehow my neighbour STILL guessed it!' },
      { speaker: 'Dorron', line: 'Maybe the astral plane has terrible bandwidth because everybody’s streaming podcasts at once!' }
    ]
  },
  {
    id: 'tn_umbrella_inversion',
    topicOfTheNight: 'When Your Dollar-Store Umbrella Turns Inside-Out at King & Bay: Sign of the Inverted Pentagram?',
    talkingPoints: [
      { speaker: 'Darron', line: 'Bro, the wind tunnel between TD towers literally flipped my umbrella into a chalice of Nuit!' },
      { speaker: 'Dirron', line: 'Holding onto the broken spokes in the rain is pure Nietzschean Amor Fati!' },
      { speaker: 'Duroon', line: 'I tossed it into a street bin and felt like I’d renounced my lower elemental vehicles!' },
      { speaker: 'Dollon', line: '93! Never buy a three-dollar umbrella when Saturn is squaring Bay Street!' },
      { speaker: 'Dellon', line: 'Walking soaked in a black shroud actually boosts your gothic silhouette by like forty percent!' }
    ]
  },
  {
    id: 'tn_email_signoff',
    topicOfTheNight: 'Accidentally Signing a Work Email "93, 93/93" Instead of "Best Regards"',
    talkingPoints: [
      { speaker: 'Dorron', line: 'My manager replied asking if 93/93 was a ticket number in Jira—pure uninitiated blindness!' },
      { speaker: 'Darron', line: 'Bro, "Per my last email" already means "Do what thou wilt shall be the whole of the Law"!' },
      { speaker: 'Dirron', line: 'I once put "Love is the law" in an out-of-office auto-reply and HR scheduled a vibe check!' },
      { speaker: 'Duroon', line: 'Wait, "Warmly" is basically Water of Cups, while "Thanks," with a comma is pure Swords!' },
      { speaker: 'Dollon', line: 'Just tell accounting 93 is your employee wellness score—they’ll never check!' }
    ]
  },
  {
    id: 'tn_avocado_ripeness',
    topicOfTheNight: 'The Twelve-Minute Window Between Unripe Stone and Brown Abyss in Organic Avocados',
    talkingPoints: [
      { speaker: 'Dellon', line: 'Yesterday it was solid Malkuth granite; today it’s decaying into the Qlippoth—where was Tiphareth?!' },
      { speaker: 'Dorron', line: 'You have to scry the little stem nub with clairvoyant tact, bro!' },
      { speaker: 'Darron', line: 'Paying $4.50 for one avocado on Queen West is a blood sacrifice to the Demiurge!' },
      { speaker: 'Dirron', line: 'Putting it in a brown paper bag with a banana is literally sympathetic natural magick!' },
      { speaker: 'Duroon', line: 'The pit is Hadit—the secret core nobody knows how to compost properly!' }
    ]
  },
  {
    id: 'tn_groupchat_silence',
    topicOfTheNight: 'Leaving the Disbar Group Chat on "Read": Practicing the Oath of Harpocrates or Just Being Rude?',
    talkingPoints: [
      { speaker: 'Dollon', line: 'Typing-indicator bubbles that vanish without sending are pure apophatic theology, man!' },
      { speaker: 'Dellon', line: 'I didn’t ghost the lodge picnic, bro, I was observing In Silentio for four consecutive days!' },
      { speaker: 'Dorron', line: 'Reacting with a single thumbs-up emoji is basically dismissing a spirit with the License to Depart!' },
      { speaker: 'Darron', line: 'Wait, if nobody replies in twelve minutes does that mean we’re meeting at Dundas or not?' },
      { speaker: 'Dirron', line: 'Every unread notification badge is a tiny red Sephirah demanding your attention!' }
    ]
  },
  {
    id: 'tn_library_fines',
    topicOfTheNight: 'Overdue Toronno Public Library Books on Mysticism: Karmic Debt or Sacred Stewardship?',
    talkingPoints: [
      { speaker: 'Duroon', line: 'Toronno Public Library abolished late fees—clearly the Secret Chiefs sit on the Library Board!' },
      { speaker: 'Dollon', line: 'Bro, I’ve had Oswald Wirth checked out since October and I still haven’t read chapter two!' },
      { speaker: 'Dellon', line: 'Holding a book nobody else placed a hold on is pure non-obstruction between phenomena!' },
      { speaker: 'Dorron', line: 'Wait, if you spill red street liquid on a Reference Library folio, can you invoke Adjustment?' },
      { speaker: 'Darron', line: 'I went to return mine and accidentally checked out six more—classic Uroboros loop!' }
    ]
  },
  {
    id: 'tn_selfcheckout_magick',
    topicOfTheNight: '"Unexpected Item in Bagging Area": Is the Self-Checkout Scale Detecting Astral Mass?',
    talkingPoints: [
      { speaker: 'Dirron', line: 'Bro, my canvas tote weighed zero grams until I thought about Saturn—then the red light flashed!' },
      { speaker: 'Duroon', line: 'Waiting for the attendant to swipe their lanyard is literally waiting for the Hierophant’s key!' },
      { speaker: 'Dollon', line: 'Never ring up heirloom organic beets as regular russet potatoes—that violates Atu VIII Adjustment!' },
      { speaker: 'Dellon', line: 'That robotic voice repeating "Please place item in bag" is an unskillful hypnotic induction!' },
      { speaker: 'Dorron', line: '93! I just bow respectfully to the barcode scanner and keep my aura tucked inside my coat!' }
    ]
  },
  {
    id: 'tn_houseplant_death',
    topicOfTheNight: 'Killing a "Virtually Indestructible" Snake Plant Through Excessive Spiritual Watering',
    talkingPoints: [
      { speaker: 'Darron', line: 'I misted it with moon-charged water every morning and somehow it rotted straight into Netzach!' },
      { speaker: 'Dirron', line: 'Bro, you drowned a succulent in unconditional Agape—too much Water of Cups!' },
      { speaker: 'Duroon', line: 'Mine died even though I played Crowley’s wax-cylinder chants next to the windowsill!' },
      { speaker: 'Dollon', line: 'Maybe the plant’s True Will was to liberate itself from a north-facing bachelor apartment!' },
      { speaker: 'Dellon', line: 'Buy a plastic fern and consecrate it as an artificial elemental—zero root rot!' }
    ]
  },
  {
    id: 'tn_escalator_etiquette',
    topicOfTheNight: 'Standing on the Left Side of the Union Station Escalator as a Violation of Cosmic Equilibrium',
    talkingPoints: [
      { speaker: 'Dorron', line: 'Right side is the Pillar of Mercy—standing! Left side is the Pillar of Severity—walking briskly!' },
      { speaker: 'Darron', line: 'When somebody parks a roller suitcase on the left, they’re literally blocking the Lightning Flash!' },
      { speaker: 'Dirron', line: 'Saying "Excuse me" in a polite Canadian tone IS the Word of the Aeon in Toronno!' },
      { speaker: 'Duroon', line: 'Wait, what if the escalator breaks and becomes stairs? That’s instant transmutation, bro!' },
      { speaker: 'Dollon', line: 'I ascended all forty steps on foot and briefly heard the music of the spheres—or my knees!' }
    ]
  },
  {
    id: 'tn_snooze_button',
    topicOfTheNight: 'Hitting the 06:30 Alarm Snooze Four Times: Cyclic Time vs. Eternal Recurrence',
    talkingPoints: [
      { speaker: 'Dellon', line: 'Nietzsche’s Eternal Return wasn’t supposed to happen every nine minutes on a cracked phone!' },
      { speaker: 'Dorron', line: 'That nine-minute snooze interval is literally Yesod—the ninth Sephirah of lucid dreaming!' },
      { speaker: 'Darron', line: 'Bro, I dream I’m already dressed and on the streetcar, then wake up still in my shroud!' },
      { speaker: 'Dirron', line: 'Changing your alarm chime to Tibetan singing bowls just made me hate enlightenment!' },
      { speaker: 'Duroon', line: 'True Will is sleeping until noon—it’s capitalism that’s out of alignment with Sol!' }
    ]
  },
  {
    id: 'tn_coffee_order',
    topicOfTheNight: 'Ordering an Oat-Milk Cortado Without Sounding Like a Decadent Black-Lodge Hipster',
    talkingPoints: [
      { speaker: 'Dollon', line: 'An eight-dollar iced matcha is literally an alchemical tincture priced by Choronzon!' },
      { speaker: 'Dellon', line: 'Ask for "just black filter coffee" and watch the barista stare into your Kether in awe!' },
      { speaker: 'Dorron', line: 'The foam rosetta on top is obviously a Rose Cross—drinking it is Eucharistic union!' },
      { speaker: 'Darron', line: 'Wait, why did the espresso machine hiss "BEEP BEEP" like Lotman’s semiosphere?' },
      { speaker: 'Dirron', line: 'Never drink a third double-shot after midnight unless you want involuntary astral projection!' }
    ]
  },
  {
    id: 'tn_winter_coat_pockets',
    topicOfTheNight: 'Finding a Crumpled Five-Dollar Bill and a Dry Receipt in Last Winter’s Shroud Pocket',
    talkingPoints: [
      { speaker: 'Duroon', line: 'That’s a gift from your Past-Life Incarnation across the Gulf of Summer, bro!' },
      { speaker: 'Dollon', line: 'Wait, mine had three dried cloves, a TTC transfer from 2019, and half a fortune-cookie slip!' },
      { speaker: 'Dellon', line: 'A forgotten five-dollar bill is pure Chesed—unexpected mercy pouring down the right pillar!' },
      { speaker: 'Dorron', line: 'Let’s spend it immediately on another round of lukewarm craft pilsners, 93/93!' },
      { speaker: 'Darron', line: 'Wait, isn’t a receipt just a profane talisman proving you once bought overpriced kale?' }
    ]
  },
  {
    id: 'tn_trumps_big_deal',
    topicOfTheNight: 'Why Everyone Keeps Calling the Twenty-Two Major Arcana "Huge, Tremendous Trumps"',
    talkingPoints: [
      { speaker: 'Dirron', line: 'Bro, Crowley called them Trumps—Atus—long before anybody built a gold tower on Adelaide!' },
      { speaker: 'Duroon', line: 'People are saying our Tree of Life is the biggest, most tremendous Tree in the history of trees!' },
      { speaker: 'Dollon', line: 'Atu IV The Emperor? Huge Aries energy, folks—total authority, nobody has better rams!' },
      { speaker: 'Dellon', line: 'Honestly, "Toronno Trumping" sounds like either a Renaissance allegory or a terrible real-estate pitch!' },
      { speaker: 'Dorron', line: '93! Let’s make the Great Work great again—wait, no, let’s just finish these beers first!' }
    ]
  }
];
