export interface NonFishermanChoice {
  label: string;
  nextNodeId: string;
  dillonLeadIn: string;
}

export interface NonFishermanNode {
  id: string;
  heading: string;
  speech: string;
  dillonAside: string;
  choices: NonFishermanChoice[];
}

export const NON_FISHERMAN_WANDERER_ID = 'wanderer_non_fisherman';

export const NON_FISHERMAN_START_NODE = 'nf_start';

/**
 * Labyrinthine branching dialogue tree for the Lakeside Non-Fisherman on Lake Aleister pier.
 * Every branch loops and tangles deeper into his exhaustive philosophy of holding a baitless,
 * hookless fishing line in the water specifically so no fish is ever hurt or inconvenienced.
 */
export const NON_FISHERMAN_NODES: Record<string, NonFishermanNode> = {
  nf_start: {
    id: 'nf_start',
    heading: 'The Unhooked Line',
    speech:
      'Evening, neighbour. Careful near the planks, you will disturb the slack in my line. Oh, do not worry about the fish down there, I am not fishing them. I am strictly non-fishing. There is no hook on the end of this nylon, and certainly no bait, because I find the entire concept of hurting a fish morally exhausting.',
    dillonAside:
      'He is wearing a full multi-pocket tackle vest and rubber boots just to dangle bare plastic string into Lake Aleister.',
    choices: [
      {
        label: 'Wait, so why bring the rod and reel at all?',
        nextNodeId: 'nf_rod_necessity',
        dillonLeadIn: 'If there is no hook and no bait, why stand out here holding an entire fishing rod?'
      },
      {
        label: 'What happens if a fish nibbles the empty string?',
        nextNodeId: 'nf_nibble_protocol',
        dillonLeadIn: 'What do you even do if a curious perch swims up and bumps the bare line?'
      },
      {
        label: 'I was actually looking for a Tarot card around Harbour-Veil.',
        nextNodeId: 'nf_tarot_detour',
        dillonLeadIn: 'Right, well, have you seen any strange occult symbols or Tarot cards near the pier?'
      }
    ]
  },
  nf_rod_necessity: {
    id: 'nf_rod_necessity',
    heading: 'The Grammar of Absence',
    speech:
      'Ah, common beginner error! If I stood on the pier WITHOUT a rod, that would merely be loitering, or possibly brooding. Non-fishing requires the complete apparatus of fishing so that the absence of the hook carries genuine structural weight. You cannot meaningfully withhold a barb you never declined to tie on in the first place.',
    dillonAside:
      'That sounded almost like continental philosophy, except it is about empty monofilament.',
    choices: [
      {
        label: 'So the rod is just a formal proof that you are not catching anything?',
        nextNodeId: 'nf_formal_proof',
        dillonLeadIn: 'So you bought a reel and waders purely to prove the hook is missing?'
      },
      {
        label: 'What is in all twelve pockets of your vest then?',
        nextNodeId: 'nf_vest_inventory',
        dillonLeadIn: 'Then what on earth are you carrying in all those tackle-vest pockets?'
      },
      {
        label: 'Could you just use a stick instead?',
        nextNodeId: 'nf_stick_heresy',
        dillonLeadIn: 'Would not a plain wooden stick achieve the exact same zero-fish outcome?'
      }
    ]
  },
  nf_nibble_protocol: {
    id: 'nf_nibble_protocol',
    heading: 'Non-Engagement Etiquette',
    speech:
      'Oh, if a pike or a Lake Aleister carp brushes the line, I immediately ease the drag by two clicks and bow slightly. That tells the fish: relax, friend, this thread has no agenda, no metal surprise, no worm masquerading as lunch. Last Tuesday a trout nudged the tip for four full seconds and swam away visibly relieved.',
    dillonAside:
      'I have never seen anyone read emotional closure into a carp brushing wet twine.',
    choices: [
      {
        label: 'How do you tell a relieved trout from an indifferent trout?',
        nextNodeId: 'nf_trout_psychology',
        dillonLeadIn: 'Wait, how could you possibly tell whether a fish underwater felt relieved?'
      },
      {
        label: 'Do you ever accidentally tie a knot that snags a fin?',
        nextNodeId: 'nf_knot_audit',
        dillonLeadIn: 'What if the bare string loops around a fin by mistake?'
      },
      {
        label: 'Let us talk about literally anything else, like the weather.',
        nextNodeId: 'nf_weather_trap',
        dillonLeadIn: 'Sure. Say, chilly night off Lake Aleister, is it not?'
      }
    ]
  },
  nf_tarot_detour: {
    id: 'nf_tarot_detour',
    heading: 'The Hanged Fish Fallacy',
    speech:
      'Tarot? Oh, I know a fellow who tried reading cards out here once, kept talking about Pisces and Atu XVIII and cups full of water. I told him straight away: if your deck depicts a fish getting hooked out of the subconscious, count me out. Now if you want a proper meditation on water, try lowering sixteen feet of unbaited four-pound test with zero intent to hoist anything.',
    dillonAside:
      'Somehow he turned the Book of Thoth back into his empty fishing line in under eight seconds.',
    choices: [
      {
        label: 'Wait, four-pound test? Why care about line strength if you catch nothing?',
        nextNodeId: 'nf_line_weight',
        dillonLeadIn: 'Why does the pound-test rating even matter if you never intend to reel in a fish?'
      },
      {
        label: 'Did that occult guy mention anything about Aleister Crowley?',
        nextNodeId: 'nf_crowley_detour',
        dillonLeadIn: 'Did he happen to mention Aleister Crowley or The Citadel up the street?'
      },
      {
        label: 'Back up. Walk me through how you started non-fishing.',
        nextNodeId: 'nf_origin_story',
        dillonLeadIn: 'How did you even get into doing this at 3:33 in the morning?'
      }
    ]
  },
  nf_formal_proof: {
    id: 'nf_formal_proof',
    heading: 'Sub-Categories of Not Catching',
    speech:
      'Exactly, though you have to distinguish active non-fishing from mere failed fishing! A regular angler who catches nothing goes home bitter and blames the barometer. A dedicated non-fisherman achieves a one hundred percent non-catch rate on purpose, with calm wrists and spotless boots, because neither hook nor bait ever crossed the threshold of possibility.',
    dillonAside:
      'His logic is airtight in the worst possible way.',
    choices: [
      {
        label: 'Wait, if you fail to non-fish, does that mean you caught something?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'Hold on, how could someone fail at non-fishing if there is no hook?'
      },
      {
        label: 'Let me ask about your vest pockets instead.',
        nextNodeId: 'nf_vest_inventory',
        dillonLeadIn: 'Okay, forget the math. What is in your vest pockets?'
      },
      {
        label: 'What about the line weight you mentioned?',
        nextNodeId: 'nf_line_weight',
        dillonLeadIn: 'Is there a technical reason for the specific line you are dipping in the water?'
      }
    ]
  },
  nf_vest_inventory: {
    id: 'nf_vest_inventory',
    heading: 'The Empty Tackle Manifesto',
    speech:
      'Glad you asked! Top left pocket: a tin where hooks WOULD go if I approved of them, lined with green felt so it makes a reassuring hush. Top right: a laminated chart of local fish species I have solemnly vowed never to bother. Lower pockets: three spare spools of unbaited line, a small thermos of chamomile, and a pencil for logging every minute nothing bites.',
    dillonAside:
      'He keeps a written ledger of zero bites per hour.',
    choices: [
      {
        label: 'Why carry THREE spare spools if nothing ever pulls on the line?',
        nextNodeId: 'nf_line_weight',
        dillonLeadIn: 'Why on earth do you need three backup spools when no fish is ever fighting the reel?'
      },
      {
        label: 'What does an entry in your non-fishing logbook actually say?',
        nextNodeId: 'nf_logbook',
        dillonLeadIn: 'What do you even write down in that notebook?'
      },
      {
        label: 'Are you ever tempted to put just one breadcrumb on the end?',
        nextNodeId: 'nf_breadcrumb_ethics',
        dillonLeadIn: 'Could you not at least drop a breadcrumb so the fish get a snack?'
      }
    ]
  },
  nf_stick_heresy: {
    id: 'nf_stick_heresy',
    heading: 'Against Casual Twigs',
    speech:
      'A stick?! Neighbour, please. Dipping a stick in the lake is just poking water. Water hates being poked! With a calibrated fiberglass medium-action rod and a smoothly oiled spinning reel, the empty line enters the surface vertically with almost zero ripple. The fish look up, see a polite thread going nowhere, and carry on with their private evening.',
    dillonAside:
      'He genuinely thinks Lake Aleister has manners.',
    choices: [
      {
        label: 'How do you know what the fish are thinking down there?',
        nextNodeId: 'nf_trout_psychology',
        dillonLeadIn: 'You keep speaking for the fish. How do you know they appreciate the polite thread?'
      },
      {
        label: 'Wait, what is the exact knot you tie at the bottom then?',
        nextNodeId: 'nf_knot_audit',
        dillonLeadIn: 'If there is no hook, what holds the bottom of the line underwater?'
      },
      {
        label: 'Maybe we should just check the weather and call it a night.',
        nextNodeId: 'nf_weather_trap',
        dillonLeadIn: 'Fair enough. Quite a mist rolling across the harbour tonight.'
      }
    ]
  },
  nf_trout_psychology: {
    id: 'nf_trout_psychology',
    heading: 'Aquatic Empathy',
    speech:
      'Put yourself in a walleye’s scales for two seconds. Every other string dangling off a Toronno pier ends in a concealed steel triangle disguised as a shiny bug. Total betrayal! Then along comes my line: bare, honest, tasteless, completely devoid of sharp metal. It is the only trustworthy string in the entire harbour, and the fish respect the transparency.',
    dillonAside:
      'I am starting to worry he might be making sense, which means I have been awake far too long.',
    choices: [
      {
        label: 'What if a fish gets disappointed that there is no snack?',
        nextNodeId: 'nf_breadcrumb_ethics',
        dillonLeadIn: 'Wait, what if the fish swims over expecting dinner and feels let down?'
      },
      {
        label: 'Do you write down these fish encounters somewhere?',
        nextNodeId: 'nf_logbook',
        dillonLeadIn: 'Do you keep track of how many fish ignore your string?'
      },
      {
        label: 'Let us circle back to the beginning, I lost the thread.',
        nextNodeId: 'nf_start',
        dillonLeadIn: 'Wait, start over, because I somehow forgot what we were even discussing.'
      }
    ]
  },
  nf_knot_audit: {
    id: 'nf_knot_audit',
    heading: 'Zero-Loop Safety Standards',
    speech:
      'No knot at all! A loop could snag a curious whisker. I trim the tag end square with manicure scissors and inspect it under my pocket lamp so it hangs straight as a plumb line. Not even a split-shot sinker, mind you, because dropping lead near a sleeping perch strikes me as rude. Gravity and damp air pull the nylon down at its own dignified pace.',
    dillonAside:
      'So his line is probably just floating sideways two inches below the surface.',
    choices: [
      {
        label: 'If there is no sinker, does the line even go underwater?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'Wait, without a hook or a weight, does the string even sink past the ripples?'
      },
      {
        label: 'You seem awfully prepared for doing almost nothing.',
        nextNodeId: 'nf_vest_inventory',
        dillonLeadIn: 'That is an impressive amount of equipment for not bothering a perch.'
      },
      {
        label: 'Tell me how you got started with all this.',
        nextNodeId: 'nf_origin_story',
        dillonLeadIn: 'Where did you even learn this method of non-fishing?'
      }
    ]
  },
  nf_weather_trap: {
    id: 'nf_weather_trap',
    heading: 'Barometric Non-Biting Conditions',
    speech:
      'Oh, magnificent weather for non-fishing! Low pressure, steady red drizzle, light southerly chop. Regular anglers will tell you fish go sluggish in this pressure front, which actually pairs wonderfully with having no bait and no hook. Double guarantee of zero harm! Even in bright sunshine, though, I get the exact same spotless non-catch.',
    dillonAside:
      'Even small talk about the weather immediately collapses back into non-fishing.',
    choices: [
      {
        label: 'Have you ever read Aleister Crowley out here in the fog?',
        nextNodeId: 'nf_crowley_detour',
        dillonLeadIn: 'Change of subject: ever hear of Aleister Crowley or Thelema?'
      },
      {
        label: 'Wait, what counts as a bad night for non-fishing then?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'Is there any weather where non-fishing actually goes wrong?'
      },
      {
        label: 'Show me this non-fishing logbook of yours.',
        nextNodeId: 'nf_logbook',
        dillonLeadIn: 'Let me hear what you have written in that notebook tonight.'
      }
    ]
  },
  nf_line_weight: {
    id: 'nf_line_weight',
    heading: 'Calibrating the Nothingness',
    speech:
      'Four-pound monofilament has the ideal gentle drape! Two-pound blows back into my hat in a lake breeze, and twelve-pound looks aggressively heavy, like you are preparing to winch a sturgeon onto the boardwalk. With four-pound clear nylon, unhooked and unbaited, you strike the exact golden mean of courteous non-interference.',
    dillonAside:
      'Aristotle’s Golden Mean, applied to not catching sturgeon.',
    choices: [
      {
        label: 'And what if the breeze blows it into a fish anyway?',
        nextNodeId: 'nf_nibble_protocol',
        dillonLeadIn: 'What happens if the wind drifts your courteous nylon straight into a fish?'
      },
      {
        label: 'Wait, why not just sit on a bench without a rod?',
        nextNodeId: 'nf_rod_necessity',
        dillonLeadIn: 'Still seems like you could sit on a bench and leave the rod at home.'
      },
      {
        label: 'How did this whole habit start in the first place?',
        nextNodeId: 'nf_origin_story',
        dillonLeadIn: 'Did you use to fish with hooks before you switched to this?'
      }
    ]
  },
  nf_crowley_detour: {
    id: 'nf_crowley_detour',
    heading: 'Do What Thou Wilt (Except Hook Fish)',
    speech:
      'Crowley? Sure, someone painted his motto on a bollard down by the ferry slip. Do what thou wilt, fine by me, provided your True Will does not involve yanking a bass out of Lake Aleister by its lip! My own Great Work is simpler: one rod, one unbaited line, zero hooks, zero startled gills from dusk till morning.',
    dillonAside:
      'Honestly, that might be the calmest interpretation of Thelema I have heard all night.',
    choices: [
      {
        label: 'Could non-fishing actually be a kind of Zen practice?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'My friend Coalbucket would probably call this Zen, which is terrifying.'
      },
      {
        label: 'Wait, did you use to fish the normal way?',
        nextNodeId: 'nf_origin_story',
        dillonLeadIn: 'Were you a regular fisherman before you gave up hooks?'
      },
      {
        label: 'What if you just tossed a breadcrumb for the fish?',
        nextNodeId: 'nf_breadcrumb_ethics',
        dillonLeadIn: 'Do you at least feed them anything?'
      }
    ]
  },
  nf_origin_story: {
    id: 'nf_origin_story',
    heading: 'The Unhooking of 1998',
    speech:
      'Years ago my uncle took me out near the islands with a brass spoon lure. A small sunfish stared up at me from the boat floor with this deeply unimpressed look, like I had ruined its Tuesday over a shiny piece of tin. I slipped it back in, threw the tackle box into a recycling bin, kept the rod, and discovered the pure art of holding an empty string in the water.',
    dillonAside:
      'I cannot even mock him for that. Being judged by a sunfish is a fair turning point.',
    choices: [
      {
        label: 'And you have been out here with no hook and no bait ever since?',
        nextNodeId: 'nf_formal_proof',
        dillonLeadIn: 'So every night since then you just stand on the pier holding bare string?'
      },
      {
        label: 'Let me hear an entry from your logbook.',
        nextNodeId: 'nf_logbook',
        dillonLeadIn: 'What have you recorded in your logbook tonight?'
      },
      {
        label: 'Wait, could you ever accidentally fail at non-fishing?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'Has anything ever gone wrong with the non-fishing?'
      }
    ]
  },
  nf_logbook: {
    id: 'nf_logbook',
    heading: 'Selected Entries from the Zero-Catch Ledger',
    speech:
      'Let me read tonight’s page! "3:33 AM, cast twelve feet off central pier, verified hook absent, verified bait absent. 3:33 AM, ripple observed, probably wind, possibly polite smelt. 3:33 AM, reeled in three inches purely for wrist posture, zero fish disturbed, morale high." I have filled fourteen spiral notebooks like this.',
    dillonAside:
      'Fourteen notebooks of timestamps all stuck at 3:33 AM documenting zero fish.',
    choices: [
      {
        label: 'Why reel in three inches instead of just dipping a plain stick in the water?',
        nextNodeId: 'nf_stick_heresy',
        dillonLeadIn: 'Wait, if nothing is attached, why bother with a reel instead of dipping a plain stick?'
      },
      {
        label: 'What if a duck tries to eat the bare string?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'What happens if a curious duck or seagull goes after your line?'
      },
      {
        label: 'I think I need to start this whole explanation over.',
        nextNodeId: 'nf_start',
        dillonLeadIn: 'Hold on, run me through the basics of non-fishing one more time.'
      }
    ]
  },
  nf_breadcrumb_ethics: {
    id: 'nf_breadcrumb_ethics',
    heading: 'The Slippery Slope of Crumbs',
    speech:
      'Oh no, never bait, not even an innocent crumb! Bread swells up and turns into expectations, and expectations are halfway to a hook. Once a fish associates your string with sourdough, you have introduced commerce into the lake. Bare line only: no bribes, no barbs, no hidden terms and conditions.',
    dillonAside:
      'No bribes, no barbs, no hidden terms and conditions. Truly a lawyer of the pier.',
    choices: [
      {
        label: 'So what happens if a fish swims up anyway?',
        nextNodeId: 'nf_nibble_protocol',
        dillonLeadIn: 'And if a fish ignores your terms and bumps the line anyway?'
      },
      {
        label: 'What else is in that tackle vest then?',
        nextNodeId: 'nf_vest_inventory',
        dillonLeadIn: 'Remind me what you keep in all those pockets again.'
      },
      {
        label: 'Can we check if non-fishing even has a win condition?',
        nextNodeId: 'nf_paradox_loop',
        dillonLeadIn: 'How do you know when you have had a truly great non-fishing night?'
      }
    ]
  },
  nf_paradox_loop: {
    id: 'nf_paradox_loop',
    heading: 'The Infinite Non-Catch',
    speech:
      'Ah, you have reached the deep end of the pier! People ask: if there is no hook, no bait, no sinker, and no catch, how do you know when you are done? Simple! When you reel in the dry empty string, confirm it is still hookless, thank Lake Aleister for hosting your line without incident, and immediately cast the bare string right back out to double-check!',
    dillonAside:
      'There is no exit from this conversation except politely walking away before I buy a hookless rod myself.',
    choices: [
      {
        label: 'Wait, double-check what?!',
        nextNodeId: 'nf_formal_proof',
        dillonLeadIn: 'Double-check what, that the fish are still unhooked?!'
      },
      {
        label: 'Tell me about the four-pound line again, I am completely lost.',
        nextNodeId: 'nf_line_weight',
        dillonLeadIn: 'Wait, circle back to the line weight, my brain just short-circuited.'
      },
      {
        label: 'Start from the top. Why no hook again?',
        nextNodeId: 'nf_start',
        dillonLeadIn: 'Let me verify I understood the premise from the very beginning.'
      }
    ]
  }
};
