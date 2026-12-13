export interface RabbitBanNotice {
  id: string;
  modName: string;
  ruleCode: string;
  ruleTitle: string;
  reason: string;
  banDuration: string;
}

export interface RabbitRemovedPost {
  id: string;
  title: string;
  body: string;
  postedAt: string;
  removalSpeed: string;
}

export interface RabbitAppealDenial {
  id: string;
  latency: string;
  modName: string;
  verdict: string;
}

export const RABBIT_REMOVED_POSTS: readonly RabbitRemovedPost[] = [
  {
    id: 'rp_01',
    title: 'Quiet bookshop near Spadina?',
    body: 'Does anyone have a quiet bookshop recommendation near Spadina that stays open late?',
    postedAt: '3:11 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_02',
    title: 'Mumonkan translation question',
    body: 'Which English edition of the Gateless Barrier has the clearest plain footnotes?',
    postedAt: '2:48 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_03',
    title: 'Sitting on a folded coat',
    body: 'My radiator is clanking so I sat on a folded wool coat for ten minutes. Is that fine?',
    postedAt: '3:04 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_04',
    title: 'Tea kettle question',
    body: 'Does anyone here drink plain roasted barley tea while reading at night?',
    postedAt: '1:55 AM',
    removalSpeed: '0.003s'
  },
  {
    id: 'rp_05',
    title: 'Joshu and the bowl',
    body: 'When Joshu told the monk to wash his bowl, did he mean right after breakfast or in general?',
    postedAt: '3:19 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_06',
    title: 'Secondhand cushion advice',
    body: 'Would a buckwheat pillow from Kensington work if my knees get stiff in cold weather?',
    postedAt: '2:12 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_07',
    title: 'Short reading list for beginners',
    body: 'Could someone suggest two short historical texts I can read on the 501 streetcar?',
    postedAt: '1:30 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_08',
    title: 'Walks in the rain',
    body: 'Do people ever do slow walking practice down quiet side streets after drizzle?',
    postedAt: '3:27 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_09',
    title: 'Library copy of Huang Po',
    body: 'Is the Blofeld translation of Huang Po still easy to find in used paperback?',
    postedAt: '2:05 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_10',
    title: 'Blinking during quiet sitting',
    body: 'Am I supposed to stare at the plaster wall or just blink normally like a person?',
    postedAt: '3:01 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_11',
    title: 'Pencil notes in margins',
    body: 'Does anyone else keep a small pencil in their coat pocket for jotting down lines they like?',
    postedAt: '2:39 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_12',
    title: 'Incense and small apartments',
    body: 'Is unscented beeswax better than heavy sandalwood when your window barely opens?',
    postedAt: '1:44 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_13',
    title: 'Pronunciation of Linji',
    body: 'Quick question on whether most readers here say Linji or Rinzai when chatting aloud.',
    postedAt: '2:22 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_14',
    title: 'Cold feet in January',
    body: 'Thick wool socks seem to help me stay calm when the floorboards freeze. Any other tips?',
    postedAt: '3:15 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_15',
    title: 'Is Yunmen supposed to be funny?',
    body: 'I laughed out loud at a Yunmen dialogue on the bus and wondered if that was the point.',
    postedAt: '2:51 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_16',
    title: 'Quiet park benches at night',
    body: 'Are there any calm benches near Queen West where nobody tries to debate podcasts?',
    postedAt: '3:22 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_17',
    title: 'Borrowing a friend’s book',
    body: 'My friend Coalbucket sent me a single sentence and logged off. Should I read the whole chapter?',
    postedAt: '3:29 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_18',
    title: 'Timer vs no timer',
    body: 'Do you set an alarm on your phone or just sit until the kettle stops ticking?',
    postedAt: '2:18 AM',
    removalSpeed: '0.002s'
  },
  {
    id: 'rp_19',
    title: 'Soup after reading',
    body: 'Plain turnip and leek broth hits differently after reading old Tang dynasty records.',
    postedAt: '1:58 AM',
    removalSpeed: '0.001s'
  },
  {
    id: 'rp_20',
    title: 'Good lamp for late reading',
    body: 'Warm 2700K bulbs are much easier on the eyes than overhead fluorescent tubes, right?',
    postedAt: '3:08 AM',
    removalSpeed: '0.001s'
  }
] as const;

export const RABBIT_APPEAL_DENIALS: readonly RabbitAppealDenial[] = [
  {
    id: 'ad_01',
    latency: '0.002s',
    modName: 'u/NoMind_ModBot7',
    verdict: 'Appeal denied automatically: Your appeal contained two adjectives and one faint sigh, which violates the Anti-Ornament Statute.'
  },
  {
    id: 'ad_02',
    latency: '0.001s',
    modName: 'u/GatekeeperOfNoGate',
    verdict: 'Appeal denied automatically: Filing an appeal proves attachment to having an account, confirming the original ban retroactively.'
  },
  {
    id: 'ad_03',
    latency: '0.004s',
    modName: 'u/KettleAuditor_0',
    verdict: 'Appeal denied automatically: You wrote "please" with a lowercase p, triggering Clause 88-Z (Performative Humility).'
  },
  {
    id: 'ad_04',
    latency: '0.001s',
    modName: 'u/StrictlyNoConcepts',
    verdict: 'Appeal denied automatically: Your message attempted to explain itself using words, which are banned in the Appeals Queue on odd-numbered minutes.'
  },
  {
    id: 'ad_05',
    latency: '0.003s',
    modName: 'u/LineageClerk404',
    verdict: 'Appeal denied automatically: Our automated patriarch detected 4.2% sincerity in your tone. Sincerity requires Form 19-B in triplicate.'
  },
  {
    id: 'ad_06',
    latency: '0.002s',
    modName: 'u/VoidBylawOfficer',
    verdict: 'Appeal denied automatically: You appealed while wearing damp wool socks, voiding jurisdiction under Maritime Non-Duality.'
  },
  {
    id: 'ad_07',
    latency: '0.001s',
    modName: 'u/EmptyBowlAdmin',
    verdict: 'Appeal denied automatically: Your appeal did not include a notarized wooden clapper or a witness statement from an unbothered oak tree.'
  },
  {
    id: 'ad_08',
    latency: '0.002s',
    modName: 'u/AutoPatriarch_93',
    verdict: 'Appeal denied automatically: Submitting a polite request violates Section 12 (Refusal to Be Indignant Enough for Removal).'
  },
  {
    id: 'ad_09',
    latency: '0.005s',
    modName: 'u/SilenceEnforcer_v2',
    verdict: 'Appeal denied automatically: The silence between your sentences was 11 milliseconds too theatrical.'
  },
  {
    id: 'ad_10',
    latency: '0.001s',
    modName: 'u/SubredditBouncerMu',
    verdict: 'Appeal denied automatically: You asked what rule you broke, which is itself a violation of Rule 61 (Asking About Rules).'
  },
  {
    id: 'ad_11',
    latency: '0.002s',
    modName: 'u/NoMind_ModBot7',
    verdict: 'Appeal denied automatically: Your appeal used a period at the end of a sentence, implying closure, finality, and unauthorized attainment.'
  },
  {
    id: 'ad_12',
    latency: '0.001s',
    modName: 'u/DharmaTrafficCop',
    verdict: 'Appeal denied automatically: Appeals are only reviewed on Thursdays that fall between Wednesday and a second Wednesday.'
  },
  {
    id: 'ad_13',
    latency: '0.003s',
    modName: 'u/ZeroEqualsTwoMod',
    verdict: 'Appeal denied automatically: You pressed the button with your thumb instead of direct intuitive transmission.'
  },
  {
    id: 'ad_14',
    latency: '0.001s',
    modName: 'u/KettleAuditor_0',
    verdict: 'Appeal denied automatically: Your ban was issued in error, so per Code of Misconduct 404.9 we have upgraded it to a double permanent ban.'
  },
  {
    id: 'ad_15',
    latency: '0.002s',
    modName: 'u/GatekeeperOfNoGate',
    verdict: 'Appeal denied automatically: A clean record is suspicious. Nobody with zero prior warnings belongs in r/zen.'
  },
  {
    id: 'ad_16',
    latency: '0.001s',
    modName: 'u/StrictlyNoConcepts',
    verdict: 'Appeal denied automatically: You referenced "earlier tonight," which acknowledges linear time in violation of the Timeless Posting Act.'
  },
  {
    id: 'ad_17',
    latency: '0.002s',
    modName: 'u/LineageClerk404',
    verdict: 'Appeal denied automatically: Our filter misread "bookshop" as a covert attempt to establish a rival monastery on Spadina.'
  },
  {
    id: 'ad_18',
    latency: '0.001s',
    modName: 'u/EmptyBowlAdmin',
    verdict: 'Appeal denied automatically: You failed to refute an argument nobody made in a thread that was already locked.'
  },
  {
    id: 'ad_19',
    latency: '0.004s',
    modName: 'u/VoidBylawOfficer',
    verdict: 'Appeal denied automatically: Your phone battery is at 13%, which is below the 14% threshold required for non-conceptual appeals.'
  },
  {
    id: 'ad_20',
    latency: '0.001s',
    modName: 'u/SubredditBouncerMu',
    verdict: 'Appeal denied automatically: Clicking "Submit Polite Appeal" caused a slight ripple in the subreddit queue. Ban extended by one additional eternity.'
  },
  {
    id: 'ad_21',
    latency: '0.002s',
    modName: 'u/DharmaTrafficCop',
    verdict: 'Appeal denied automatically: Your appeal contained zero references to a cypress tree, and also too many implied cypress trees.'
  },
  {
    id: 'ad_22',
    latency: '0.001s',
    modName: 'u/SilenceEnforcer_v2',
    verdict: 'Appeal denied automatically: We do not unban users who read their own ban notices carefully. Please panic and try never again.'
  },
  {
    id: 'ad_23',
    latency: '0.003s',
    modName: 'u/AutoPatriarch_93',
    verdict: 'Appeal denied automatically: Your apology lacked an approved lineage seal from the municipal clerk of Tang Dynasty Wi-Fi.'
  },
  {
    id: 'ad_24',
    latency: '0.001s',
    modName: 'u/ZeroEqualsTwoMod',
    verdict: 'Appeal denied automatically: Appeal accepted, then immediately revoked for accepting an acceptance too eagerly.'
  }
] as const;

export const RABBIT_BANS: readonly RabbitBanNotice[] = [
  {
    id: 'ban_01',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 19c',
    ruleTitle: 'Premature Metaphor',
    reason: 'Moderator u/NoMind_ModBot7 banned you for violating Rule 19c of the Code of Misconduct: You used a metaphor before 4 AM without first proving the kettle was empty.',
    banDuration: 'Permanent (plus 45 minutes)'
  },
  {
    id: 'ban_02',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Rule 0.0',
    ruleTitle: 'Implied Footwear of Crowley',
    reason: 'Banned from r/zen for Rule 0.0: Mentioned "not mentioning Crowley" in a way that implied Crowley might own shoes.',
    banDuration: 'Permanent (999 kalpas)'
  },
  {
    id: 'ban_03',
    modName: 'u/LineageClerk404',
    ruleCode: 'Rule 44-B',
    ruleTitle: 'Unapproved Cobblestone Perception',
    reason: 'Banned from r/zen for Rule 44-B: Attempted direct perception while standing on a wet cobblestone that belonged to an unapproved lineage.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_04',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Clause 7.4',
    ruleTitle: 'Excessive Calm',
    reason: 'You breathed in and then breathed out in the exact sequence used by non-Zen tourists. Both inhaling and exhaling are restricted pending moderator review.',
    banDuration: 'Permanent until Tuesday'
  },
  {
    id: 'ban_05',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Rule 12-K',
    ruleTitle: 'Unregistered Tea Consumption',
    reason: 'You asked about barley tea without citing three medieval patriarchs who hated barley and two who secretly enjoyed it.',
    banDuration: 'Permanent (auto-renewing)'
  },
  {
    id: 'ban_06',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Statute 303',
    ruleTitle: 'Illegal Use of a Question Mark',
    reason: 'Your post ended in a question mark, which implies someone knows an answer and someone else does not. Dualism is strictly punished by permanent exile.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_07',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Rule 88-A',
    ruleTitle: 'Failure to Wash a Hypothetical Bowl',
    reason: 'You mentioned a bowl without uploading a timestamped photo proving the bowl is both washed and nonexistent.',
    banDuration: 'Permanent (and slightly damp)'
  },
  {
    id: 'ban_08',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Clause -1',
    ruleTitle: 'Wrong Flavor of Nothing',
    reason: 'Your silence had faint undertones of nineteenth-century upholstery. Only dry, unpainted, officially notarized silence is permitted in this forum.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_09',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Rule 51.2',
    ruleTitle: 'Suspicious Reading Habits',
    reason: 'You tried to recommend a book on a text-based website. Reading books is prohibited here unless you are quoting a book to prove nobody should read books.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_10',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Rule 9.9',
    ruleTitle: 'Loud Typing',
    reason: 'Our acoustic heuristic estimates you tapped your phone glass 14% harder than an awakened person would tap glass at 3:33 AM.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_11',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Bylaw 214',
    ruleTitle: 'Jaywalking Across the Gateless Gate',
    reason: 'You entered the Gateless Gate from the left side without using the painted crosswalk or yielding to a senior moderator.',
    banDuration: 'Permanent (no crosswalk appeals)'
  },
  {
    id: 'ban_12',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule 0 = 2',
    ruleTitle: 'Unauthorized Arithmetic',
    reason: 'Your username length divided by the number of vowels equals a number loosely associated with Western occultism, poetry, or soup.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_13',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 67-Q',
    ruleTitle: 'Too Much Posture',
    reason: 'You sat up straight while reading the sidebar, which constitutes covert sitting practice. Slouching is also banned under Rule 67-R.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_14',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Rule 67-R',
    ruleTitle: 'Insufficient Posture',
    reason: 'You slouched while reading your ban notice for sitting up straight. Contradictory spinal alignment violates the Code of Misconduct.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_15',
    modName: 'u/LineageClerk404',
    ruleCode: 'Addendum IV',
    ruleTitle: 'Unlicensed Cypress Sighting',
    reason: 'You glanced at a tree in Queen’s Park without confirming whether it was in a courtyard, a ravine, or an approved Tang dynasty footnote.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_16',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Rule 108.5',
    ruleTitle: 'Suspiciously Normal Question',
    reason: 'Your post was so plain and polite that our spam filter classified it as a sophisticated psychological operation by bookstore enthusiasts.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_17',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Rule 4.1',
    ruleTitle: 'Concept Smuggling',
    reason: 'You attempted to smuggle three nouns and a preposition past the subreddit border without declaring them as provisional pointers.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_18',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Clause 73',
    ruleTitle: 'Unauthorized Fog Appreciation',
    reason: 'Admiring harbour fog off Lake Aleister is considered "romantic nature mysticism" and carries an automatic lifetime ban plus a stern glare.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_19',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Rule 15-M',
    ruleTitle: 'Wrong Kind of Beard',
    reason: 'Even though Rabbit has no profile photos, our moderator intuition suggests you are thinking about a nineteenth-century beard.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_20',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 22',
    ruleTitle: 'Failure to Say Mu, and Also Saying Mu',
    reason: 'You did not write "Mu" in your post, which indicates ignorance. Had you written "Mu," you would have been banned under Rule 23 for parroting.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_21',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Rule 33.3',
    ruleTitle: 'Unregistered Footwear',
    reason: 'You wore wet leather boots while opening the app. Barefoot users are also banned for trying too hard to look ancient.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_22',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Statute 11',
    ruleTitle: 'Thinking Before Clicking',
    reason: 'Our telemetry noticed a 1.4 second pause before you tapped "Post." Deliberation is a heresy. Impulsive posting is also a heresy.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_23',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Rule 808',
    ruleTitle: 'Illegal Streetcar Metaphor',
    reason: 'Comparing mind to a 501 Queen streetcar violates municipal zoning and the Fourth Patriarch’s strict ban on public transit analogies.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_24',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Clause 2.7',
    ruleTitle: 'Possession of a Coat Pocket',
    reason: 'Records indicate you carry a notebook, a pencil, and possibly a turnip in your coat. True detachment requires zero pockets and zero coats.',
    banDuration: 'Permanent (winter exceptions denied)'
  },
  {
    id: 'ban_25',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 99-Z',
    ruleTitle: 'Unlicensed Laughter',
    reason: 'You smiled slightly while reading Yunmen. Joy must be pre-cleared by three unpaid moderators who have not smiled since 2014.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_26',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Rule 5.0',
    ruleTitle: 'Using the Word "Practice"',
    reason: 'You typed the word "practice" in a sentence about walking. Walking is only permitted if you insist you are not going anywhere while holding a receipt.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_27',
    modName: 'u/LineageClerk404',
    ruleCode: 'Rule 404.1',
    ruleTitle: 'Missing Tang Dynasty Passport',
    reason: 'You posted from modern Toronno instead of ninth-century China. Please relocate 1,100 years backward before creating a new account.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_28',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Clause 18',
    ruleTitle: 'Suspicious Soup Enthusiasm',
    reason: 'Mentioning leek and turnip broth after midnight constitutes "culinary attachment" and undermines the austere mood of our comment section.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_29',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Rule 77',
    ruleTitle: 'Citing a Footnote',
    reason: 'Footnotes imply that text needs context. In r/zen, every sentence must float alone in a dark room until somebody argues with it.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_30',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Rule 31-C',
    ruleTitle: 'Unauthorized Cat Ownership (Suspected)',
    reason: 'Our cross-app scanner detected black cat photography on your phone. Feline affection interferes with debating Nansen’s cat in the abstract.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_31',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Rule 16',
    ruleTitle: 'Incorrect Font Assumption',
    reason: 'You read the subreddit rules in a sans-serif font, which strips them of their proper feudal authority.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_32',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 61',
    ruleTitle: 'Asking What You Did Wrong',
    reason: 'Wondering why you were banned is proof that you still believe in cause and effect. Please abandon causality off-platform.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_33',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Clause 93-A',
    ruleTitle: 'Proximity to Occultism',
    reason: 'GPS metadata indicates you walked within three blocks of a brass astrolabe, a velvet cloak, or a man named Darron.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_34',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Rule 1.1',
    ruleTitle: 'Existing on a Tuesday',
    reason: 'Posting on an ordinary rainy night in Toronno violates our emergency ban on ordinary rainy nights.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_35',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Rule 49-D',
    ruleTitle: 'Illegal Use of Lowercase Letters',
    reason: 'Lowercase letters suggest humility, which is disguised pride. Capital letters suggest pride, which is undisguised pride.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_36',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule 2.2',
    ruleTitle: 'Improper Agreement',
    reason: 'You agreed with another commenter instead of quoting an obscure monk to tell them they missed the point.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_37',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 2.3',
    ruleTitle: 'Improper Disagreement',
    reason: 'You disagreed with another commenter without first declaring that neither of you exists and demanding a book report.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_38',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Statute 602',
    ruleTitle: 'Unlicensed Pencil',
    reason: 'Writing margin notes in pencil is considered "impermanent vandalism." Writing in pen is "permanent vandalism." Reading is "visual loitering."',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_39',
    modName: 'u/LineageClerk404',
    ruleCode: 'Rule 14-E',
    ruleTitle: 'Wrong Brand of Silence',
    reason: 'You stayed quiet for four minutes, which is trademarked by a rival 11th-century monastery. Our moderators enforce strict silence patents.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_40',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Rule 300',
    ruleTitle: 'Mentioning a Radiator',
    reason: 'Complaining about a clanking apartment radiator constitutes "thermal dualism." True heat and true cold are banned from the sidebar.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_41',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Clause 8.8',
    ruleTitle: 'Unapproved Cushion Filling',
    reason: 'Buckwheat hulls are forbidden under the Grain Purity Directive. Foam cushions are forbidden under the Plastic Attachment Directive. Floors are forbidden on Sundays.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_42',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Rule 55',
    ruleTitle: 'Failure to Argue for Six Hours',
    reason: 'You closed the thread after thirty seconds to go outside. Healthy subreddit participation requires at least six hours of circular pedantry.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_43',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Rule 90-B',
    ruleTitle: 'Contraband Warmth',
    reason: 'You recommended a warm 2700K reading lamp. Enlightenment may only be discussed under flickering 6000K fluorescent tubes.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_44',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 17',
    ruleTitle: 'Friend Named Coalbucket',
    reason: 'Associating with someone who quotes Joshu on Disbar without citing page numbers is grounds for immediate preemptive excommunication.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_45',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Rule 204',
    ruleTitle: 'Excessive Vowel Density',
    reason: 'Your question contained 38% vowels, creating an unauthorized chant-like resonance in our database tables.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_46',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Rule 66-F',
    ruleTitle: 'Suspicious Politeness',
    reason: 'You typed "thank you in advance," which our sentiment classifier flagged as a coordinated attempt to lower the subreddit hostility index.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_47',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Bylaw 12',
    ruleTitle: 'Holding an Umbrella',
    reason: 'Refusing to get soaked by midnight rain implies resistance to what is. Getting soaked implies dramatic martyrdom.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_48',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule 418-X',
    ruleTitle: 'Unexplained Pocket Lint',
    reason: 'Section 418-X prohibits carrying wool lint, sewing chalk, or imaginary garment quotas into a non-dual discussion space.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_49',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 3.14',
    ruleTitle: 'Circular Thinking',
    reason: 'You checked whether you were still banned after already being told you were permanently banned. Checking twice creates a circle.',
    banDuration: 'Permanent (squared)'
  },
  {
    id: 'ban_50',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Clause 0.01',
    ruleTitle: 'Insufficiently Cryptic Username',
    reason: 'Your account sounds like an actual guy walking down Spadina instead of a medieval bell-tower inscription.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_51',
    modName: 'u/LineageClerk404',
    ruleCode: 'Rule 701',
    ruleTitle: 'Unverified Moon Observation',
    reason: 'You looked at a finger, then at the moon, and then at a puddle. Rule 701 allows a maximum of one glance per lunar cycle.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_52',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Rule 29-T',
    ruleTitle: 'Improper Boiling Temperature',
    reason: 'You steeped tea at 94 degrees Celsius instead of the ungraspable void between 93 and 95 degrees.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_53',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Rule 84',
    ruleTitle: 'Accidental Clarity',
    reason: 'Two readers understood your post on the first try. Clear communication is strictly banned as a form of spoon-feeding.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_54',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Rule 85',
    ruleTitle: 'Accidental Obscurity',
    reason: 'One moderator did not understand your post, which proves you are pretending to be mysterious to gain imaginary internet karma.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_55',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Statute 41',
    ruleTitle: 'Blinking Out of Turn',
    reason: 'You asked whether blinking is allowed during sitting. Blinking is a subtle form of winking at samsara.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_56',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 101',
    ruleTitle: 'Wrong Direction of Walking',
    reason: 'You walked south toward Lake Aleister when the historical consensus clearly favours wandering aimlessly toward a misty hill.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_57',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Rule 27-B/6',
    ruleTitle: 'Missing Form 27-B/6',
    reason: 'Every newcomer must submit Form 27-B/6 declaring they have never owned a tarot deck, a brass compass, or a velvet armchair.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_58',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Clause 9',
    ruleTitle: 'Unauthorized Nostalgia',
    reason: 'Daydreaming about opening a small quiet bookshop constitutes "future-projection attachment" and also violates our non-compete clause.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_59',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Rule 360',
    ruleTitle: 'Turning Around Too Slowly',
    reason: 'Sudden awakening requires turning around in under 0.04 seconds. Casual strolling is a ban-worthy gradualist heresy.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_60',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule 13-L',
    ruleTitle: 'Low Battery Heresy',
    reason: 'Accessing r/zen below 15% battery demonstrates reckless disregard for the hardware substrate of emptiness.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_61',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 501',
    ruleTitle: 'Illegal Comma Placement',
    reason: 'You placed a comma between two perfectly innocent clauses, dividing the seamless fabric of reality into two halves.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_62',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Rule 502',
    ruleTitle: 'Omission of a Comma',
    reason: 'In your previous draft you omitted a comma, smashing two distinct dharmas together without an environmental permit.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_63',
    modName: 'u/LineageClerk404',
    ruleCode: 'Rule 64-H',
    ruleTitle: 'Unlicensed Beeswax',
    reason: 'Preferring plain beeswax over sandalwood incense is an unauthorized liturgical reform. Please report to the Committee of Smells.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_64',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Clause 42',
    ruleTitle: 'Answering a Payphone',
    reason: 'Picking up a ringing public payphone in the rain proves you still expect the universe to have something to say to you.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_65',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Rule 202',
    ruleTitle: 'Suspiciously Dry Humor',
    reason: 'Deadpan wit is strictly reserved for dead monks from the ninth century. Living users must remain solemnly irritable.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_66',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Rule 71-P',
    ruleTitle: 'Unfeathered Poultry Association',
    reason: 'Our moderator audit revealed unexplained quantities of raw poultry in your neighborhood. We do not know what it means, so we banned you.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_67',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Rule 19-D',
    ruleTitle: 'Reading Without Frowning',
    reason: 'You read two paragraphs of Huang Po without immediately starting an argument about translation choices. Clearly you are a bot.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_68',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 33',
    ruleTitle: 'Unauthorized Sock Warmth',
    reason: 'Thick wool socks insulate the feet from direct contact with icy floorboards, creating an illegal buffer between self and winter.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_69',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Clause 111',
    ruleTitle: 'Excessive Curiosity',
    reason: 'You wanted to learn something from a discussion forum. This subreddit is strictly for proving nobody has anything to learn.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_70',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Rule 48',
    ruleTitle: 'Time-Zone Violation',
    reason: 'Posting at 03:33 Eastern Time overlaps with our scheduled 24-hour window of Prohibiting All Posts.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_71',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Rule 92-M',
    ruleTitle: 'Suspicious Pronoun Usage',
    reason: 'You used the word "I" once, which implies an ego. Next time try posting without typing any letters at all.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_72',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule 92-N',
    ruleTitle: 'Suspicious Avoidance of Pronouns',
    reason: 'You avoided using the word "I" in your draft, which is an obvious attempt to sound enlightened and evade Rule 92-M.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_73',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 7.77',
    ruleTitle: 'Hidden Numerical Correspondence',
    reason: 'Your post was 77 characters long, which violates our zero-tolerance policy against kabbalistic coincidences, accidental or otherwise.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_74',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Rule 405',
    ruleTitle: 'Method Not Allowed',
    reason: 'You tried to read r/zen with your eyes open. Reading with eyes closed is also prohibited under the Blind Faith Statute.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_75',
    modName: 'u/LineageClerk404',
    ruleCode: 'Addendum XII',
    ruleTitle: 'Failure to Own a Fly-Whisk',
    reason: 'Every poster must either own an authentic horsehair fly-whisk or denounce fly-whisks loudly in at least three comments per week.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_76',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Rule 600',
    ruleTitle: 'Improper Pronunciation of Linji',
    reason: 'Whether you pronounced it Linji or Rinzai in your head, you chose the opposite of whichever one the moderator preferred today.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_77',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Rule 21-V',
    ruleTitle: 'Unauthorized Parable',
    reason: 'Mentioning a quiet park bench sounded vaguely like a parable. Parables are restricted to certified holders of the Grumpy Flair.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_78',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Rule 58',
    ruleTitle: 'Listening to Pirate Radio',
    reason: 'Our browser fingerprint heard AM 930 static in the background. Radio waves are an attachment to electromagnetic vibration.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_79',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Clause 309',
    ruleTitle: 'Unauthorized Breathing Rhythm',
    reason: 'You counted to four on an exhale last Thursday. Counting past zero is classified as aggressive mathematics.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_80',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 74-B',
    ruleTitle: 'Contraband Empathy',
    reason: 'You wished another user a good evening. Wishing anyone anything interferes with the stark, unvarnished misery of our comment tree.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_81',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Rule 11.4',
    ruleTitle: 'Failure to Be Banned Earlier',
    reason: 'Routine audit discovered your account had gone eleven minutes without being banned. We have corrected this clerical oversight.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_82',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Rule 1000',
    ruleTitle: 'Too Much Refreshing',
    reason: 'Refreshing r/zen to see if your ban changed proves you still hope for a different outcome, which is practically a textbook definition of suffering.',
    banDuration: 'Permanent (refreshed)'
  },
  {
    id: 'ban_83',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Rule 46',
    ruleTitle: 'Unregistered Hypnotism Rumors',
    reason: 'Someone on another app wondered whether Crowley was a hypnotist, and our guilt-by-proximity engine banned everyone in your postal code.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_84',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule 8-Bit',
    ruleTitle: 'Digital Footprint Too Neat',
    reason: 'Your paragraph had a beginning, a middle, and an end. Only broken fragments and unexplained exclamation marks are trusted here.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_85',
    modName: 'u/NoMind_ModBot7',
    ruleCode: 'Rule 37-C',
    ruleTitle: 'Mentioning Weather',
    reason: 'Commenting on midnight drizzle implies you prefer dry sidewalks, which violates our strict neutrality toward precipitation.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_86',
    modName: 'u/GatekeeperOfNoGate',
    ruleCode: 'Rule 199',
    ruleTitle: 'Suspicious Bookstore Yearning',
    reason: 'Longing to run a small used bookshop on Spadina is an obvious front for distributing paperbacks with legible print.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_87',
    modName: 'u/LineageClerk404',
    ruleCode: 'Rule 5.5',
    ruleTitle: 'Unlicensed Timer',
    reason: 'Using a kitchen timer to sit for ten minutes turns non-effort into a baked potato. Not using a timer turns it into loitering.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_88',
    modName: 'u/KettleAuditor_0',
    ruleCode: 'Rule 80',
    ruleTitle: 'Violation of the Rule Against Rules',
    reason: 'You followed every rule in the sidebar to the letter, which violates Rule 80 (Suspiciously Obedient Compliance).',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_89',
    modName: 'u/StrictlyNoConcepts',
    ruleCode: 'Clause 606',
    ruleTitle: 'Unapproved Scarf Knot',
    reason: 'Wearing a scarf folded twice implies preparation for winter. True spontaneity freezes silently without accessories.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_90',
    modName: 'u/VoidBylawOfficer',
    ruleCode: 'Rule 312',
    ruleTitle: 'Posting While Hungry',
    reason: 'Low organic vegetable nourishment caused your post to emit faint yearning for roasted squash. Take your appetite to r/turnips.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_91',
    modName: 'u/EmptyBowlAdmin',
    ruleCode: 'Rule 999',
    ruleTitle: 'Holding an Unbroken Teacup',
    reason: 'Your ceramic mug is still intact, demonstrating insufficient enthusiasm for sudden iconoclastic gestures.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_92',
    modName: 'u/SubredditBouncerMu',
    ruleCode: 'Rule 10.5',
    ruleTitle: 'Failure to Quote a Stick',
    reason: 'You submitted a 14-word question without once threatening to hit anybody with a ceremonial oak staff.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_93',
    modName: 'u/AutoPatriarch_93',
    ruleCode: 'Rule 707',
    ruleTitle: 'Unauthorized Chalk Literacy',
    reason: 'Reading chalk notes on alleyway brick walls is classified as "outdoor scholarship," which has been banned since the Great Sidebar Revision.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_94',
    modName: 'u/SilenceEnforcer_v2',
    ruleCode: 'Rule 24-H',
    ruleTitle: 'Suspiciously Quiet Footsteps',
    reason: 'Walking softly down Queen West suggests you might be sneaking up on enlightenment from behind.',
    banDuration: 'Permanent'
  },
  {
    id: 'ban_95',
    modName: 'u/DharmaTrafficCop',
    ruleCode: 'Clause 0.0001',
    ruleTitle: 'Reading Your Own Ban Notice',
    reason: 'By reading this sentence to the end, you have acknowledged a ban notice while banned, incurring a fresh permanent ban for ban-adjacent reading.',
    banDuration: 'Permanent (recursive)'
  },
  {
    id: 'ban_96',
    modName: 'u/ZeroEqualsTwoMod',
    ruleCode: 'Rule ∞',
    ruleTitle: 'Omnibus Misconduct Catch-All',
    reason: 'You neither posted nor refrained from posting, nor both, nor neither. The committee found this exhausting and locked the gate anyway.',
    banDuration: 'Permanent (see also: yesterday)'
  }
] as const;

export function pickNextRabbitBanIndex(currentIdx: number): number {
  const len = RABBIT_BANS.length;
  if (len <= 1) return 0;
  let next = Math.floor(Math.random() * len);
  if (next === currentIdx) {
    next = (currentIdx + 1 + Math.floor(Math.random() * (len - 1))) % len;
  }
  return next;
}
