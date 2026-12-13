export type MundaneCategory = 'work' | 'business' | 'politics' | 'sports';

export interface DaytimeMundaneTopic {
  id: string;
  label: string;
  npcLine: string;
  dillonReply: string;
}

export interface DaytimeMundaneConversation {
  id: string;
  category: MundaneCategory;
  daytimeTitle: string;
  greeting: string;
  topics: DaytimeMundaneTopic[];
}

export const DAYTIME_MUNDANE_CONVERSATIONS: DaytimeMundaneConversation[] = [
  {
    id: 'work_hybrid_office',
    category: 'work',
    daytimeTitle: 'Midtown Account Coordinator',
    greeting: 'Nice afternoon out here. I ducked away from my desk for ten minutes before the three o clock status call.',
    topics: [
      {
        id: 'desk_booking',
        label: 'Ask about hybrid days',
        npcLine: 'They moved us to three days in the office, and nobody comes in on Mondays or Fridays. So every Wednesday feels like a crowded airport gate near the elevators.',
        dillonReply: 'Wednesday really is the new rush hour downtown. At least the lunch spots stay open past two now.'
      },
      {
        id: 'monitor_setup',
        label: 'Ask about hot desking',
        npcLine: 'I booked a window desk on Monday night, and someone still took the USB cable off the monitor. Half my morning went into hunting down an adapter on the sixth floor.',
        dillonReply: 'That sounds like a great way to lose forty minutes before coffee. I would probably start carrying a spare cord in my coat.'
      },
      {
        id: 'commute_rhythm',
        label: 'Ask if working from home is easier',
        npcLine: 'At home I finish twice as much and eat real leftovers instead of a fourteen dollar salad. Still, it is nice seeing actual people on a sunny day like this.',
        dillonReply: 'Hard to beat warm leftovers. Walking outside in this weather makes the office trip a little more tolerable though.'
      }
    ]
  },
  {
    id: 'work_slack_status',
    category: 'work',
    daytimeTitle: 'Junior Product Manager',
    greeting: 'Hey there. Just grabbing some fresh air while my laptop pretends I am still active in three chat channels.',
    topics: [
      {
        id: 'quick_huddle',
        label: 'Ask how the workday is going',
        npcLine: 'My boss keeps sending messages that just say quick huddle, and they are never quick. The last one lasted fifty minutes and ended with us agreeing to send an email.',
        dillonReply: 'A fifty minute call to plan one email is rough. Hopefully your afternoon stays quiet from here.'
      },
      {
        id: 'green_dot',
        label: 'Ask about Slack notifications',
        npcLine: 'If my little green dot turns hollow for five minutes, someone immediately asks if I am swamped. I set my status to grabbing coffee just to breathe.',
        dillonReply: 'Everybody gets weirdly protective of that little green dot. Enjoy the coffee break while it holds.'
      },
      {
        id: 'channel_bloat',
        label: 'Ask about team channels',
        npcLine: 'We somehow have four separate channels for the exact same redesign project. Nobody remembers where the final file lives, so we just keep reposting it.',
        dillonReply: 'Sounds like half the job is just searching old threads. Good luck finding the right version later.'
      }
    ]
  },
  {
    id: 'work_quarterly_okrs',
    category: 'work',
    daytimeTitle: 'Operations Analyst',
    greeting: 'Beautiful day out, right? I have been staring at colour coded spreadsheets since eight thirty and my eyes needed real sunlight.',
    topics: [
      {
        id: 'q3_targets',
        label: 'Ask about quarterly goals',
        npcLine: 'Every quarter we spend two full weeks writing targets we barely look at again until December. Yesterday our director asked us to make the progress bars look more optimistic.',
        dillonReply: 'Turning a yellow bar green always seems to be the real goal. At least you get a few months before the next round.'
      },
      {
        id: 'slide_deck',
        label: 'Ask about the presentation',
        npcLine: 'I spent the whole morning nudging a pie chart three pixels to the left for the executive deck. Then someone converted the file and broke every single font.',
        dillonReply: 'Font glitches five minutes before a meeting are brutal. Sometimes plain text starts looking pretty appealing.'
      },
      {
        id: 'town_hall',
        label: 'Ask about the company town hall',
        npcLine: 'They scheduled an all hands meeting for four thirty on a Thursday with zero agenda attached. Everyone in my row is already drafting polite questions about parking.',
        dillonReply: 'Four thirty is bold timing. At least everyone gets to log off right after.'
      }
    ]
  },
  {
    id: 'work_office_printer',
    category: 'work',
    daytimeTitle: 'Front Desk Administrator',
    greeting: 'Afternoon! I am on a rescue mission to the stationery shop because our copier decided to retire early today.',
    topics: [
      {
        id: 'tray_three',
        label: 'Ask what happened to the printer',
        npcLine: 'Tray three claims there is a paper jam even when you can see clear through to the wall behind it. Three different people opened every door and shook their heads at it.',
        dillonReply: 'Office printers can smell a deadline from ten feet away. Sounds like nobody is getting handouts today.'
      },
      {
        id: 'toner_ticket',
        label: 'Ask about the repair ticket',
        npcLine: 'I logged a support request on Tuesday and got an automated reply promising a technician sometime between nine and five next week. Meanwhile the cyan cartridge is blinking like a lighthouse.',
        dillonReply: 'Even when you only need black ink, cyan always shuts the whole machine down. Hope the repair crew shows up early.'
      },
      {
        id: 'binding_packets',
        label: 'Ask what needs printing',
        npcLine: 'One partner still insists on reading sixty page briefing binders on actual paper. I have to hand staple twenty sets before the courier arrives at four.',
        dillonReply: 'Your thumb is going to get a serious workout with that stapler. Good luck beating the courier.'
      }
    ]
  },
  {
    id: 'work_performance_review',
    category: 'work',
    daytimeTitle: 'Senior Copywriter',
    greeting: 'Hi! Sorry if I look spaced out, I am trying to think of polite ways to brag about myself on a form.',
    topics: [
      {
        id: 'self_eval',
        label: 'Ask about performance reviews',
        npcLine: 'Annual self evaluations are due Friday and HR wants five bullet points on cross functional impact. Mostly I just answered emails on time and fixed typos before anyone noticed.',
        dillonReply: 'Honestly, answering emails on time and catching typos should count for a lot. Writing those forms always feels awkward.'
      },
      {
        id: 'peer_feedback',
        label: 'Ask about peer reviews',
        npcLine: 'They asked me to review six coworkers, and two of them I have only ever seen in tiny webcam squares. I ended up praising their steady meeting attendance.',
        dillonReply: 'Steady meeting attendance is genuinely nice to read on a review. Everybody wins with a polite paragraph.'
      },
      {
        id: 'merit_bump',
        label: 'Ask if raises come after',
        npcLine: 'Management says the budget is tight again, which usually means a two percent raise and a branded water bottle. I already have four of those bottles in my cupboard.',
        dillonReply: 'Nobody really needs a fifth insulated bottle with a company logo on it. Fingers crossed the numbers surprise you.'
      }
    ]
  },
  {
    id: 'work_linkedin_updates',
    category: 'work',
    daytimeTitle: 'Recruiting Specialist',
    greeting: 'Good afternoon. Just heading back to the office after a networking coffee that ran way over time.',
    topics: [
      {
        id: 'profile_posts',
        label: 'Ask about LinkedIn lately',
        npcLine: 'Half my feed is people announcing they are humbled to share a new job title after waiting two weeks to tell everyone. The other half is ten paragraph lessons learned from missing a bus.',
        dillonReply: 'Missing a bus somehow always turns into a leadership lesson online. I try not to scroll it before lunch.'
      },
      {
        id: 'coffee_chats',
        label: 'Ask how the coffee chat went',
        npcLine: 'It was friendly enough, though we spent twenty minutes politely figuring out if either of us actually had an open role. At least the espresso was good.',
        dillonReply: 'A good espresso salvages almost any awkward chat. Better than sitting on another video call.'
      },
      {
        id: 'resume_pdf',
        label: 'Ask about hiring trends',
        npcLine: 'Every candidate sends a spotless resume now, so you cannot tell anything until you actually talk to them. Yesterday a guy asked if our Toronno office had a dog patio.',
        dillonReply: 'Honestly, a dog patio is a fair thing to ask about upfront. Keeps expectations clear for everybody.'
      }
    ]
  },
  {
    id: 'work_commute_504',
    category: 'work',
    daytimeTitle: 'Commuter Waiting for the 504',
    greeting: 'Hey. Nice sun today, right? Almost makes up for standing at this streetcar stop for twelve minutes.',
    topics: [
      {
        id: 'streetcar_bunching',
        label: 'Ask about the 504 streetcar',
        npcLine: 'The tracker app said two minutes away, then jumped to eleven, and now three empty streetcars are coming nose to tail. It is like they travel in herds for safety.',
        dillonReply: 'Classic King Street timing. Somehow the third one in the row is always the one that short turns.'
      },
      {
        id: 'go_train_rush',
        label: 'Ask about the evening commute',
        npcLine: 'If I miss the five twelve train out of Union, the platform fills up so fast you end up leaning against the bike rack. Still beats sitting in highway traffic though.',
        dillonReply: 'True, at least on the train you can read or zone out for forty minutes. Hope you make the early one today.'
      },
      {
        id: 'weather_gear',
        label: 'Ask about dressing for spring weather',
        npcLine: 'It was six degrees when I left the house this morning, and now I am carrying a wool coat over my arm in full sunshine. Toronno spring refuses to pick a temperature.',
        dillonReply: 'Every jacket feels wrong by two in the afternoon. Still, I will take sunshine over freezing rain any day.'
      }
    ]
  },
  {
    id: 'work_dentist_break',
    category: 'work',
    daytimeTitle: 'Payroll Specialist',
    greeting: 'Hello there. Excuse me if I talk a little sideways, I just walked out of a midday dentist appointment.',
    topics: [
      {
        id: 'midday_cleaning',
        label: 'Ask how the dentist went',
        npcLine: 'No cavities, which feels like winning a small prize at my age. The hygienist still lectured me about flossing the back molars while my mouth was propped open.',
        dillonReply: 'No cavities is a great afternoon win. Getting quizzed about flossing while you cannot answer is a universal experience.'
      },
      {
        id: 'benefits_claim',
        label: 'Ask about dental coverage',
        npcLine: 'My work plan covers eighty percent of cleanings, except you have to upload a paper receipt to a portal that looks like it was built in 2004. I keep folding the receipt into my wallet and forgetting.',
        dillonReply: 'Those benefits portals love rejecting a PDF if the corner is slightly cropped. Better snap a photo of it before it fades.'
      },
      {
        id: 'afternoon_call',
        label: 'Ask if you have to go back to work',
        npcLine: 'I have a vendor call at three thirty, so I am hoping this freezing wears off before I have to read numbers out loud. Otherwise everyone will think I ate marbles.',
        dillonReply: 'Drink something warm and maybe stick to typing in the chat for the first ten minutes. It should fade in time.'
      }
    ]
  },
  {
    id: 'work_outlook_calendar',
    category: 'work',
    daytimeTitle: 'Project Coordinator',
    greeting: 'Hey! Taking a lap around the block because my calendar finally has a fifteen minute gap.',
    topics: [
      {
        id: 'back_to_back',
        label: 'Ask about the meeting schedule',
        npcLine: 'I had six calls straight from nine to two without even a five minute buffer between them. People keep scheduling meetings to start on the hour and running three minutes late.',
        dillonReply: 'That three minute spillover wrecks the whole day. Every meeting should automatically end at fifty minutes.'
      },
      {
        id: 'lunch_block',
        label: 'Ask if you got lunch',
        npcLine: 'I put a private hold on my Outlook calendar from twelve to one so I could eat a sandwich. Two people still sent invites right over top of it labeled urgent sync.',
        dillonReply: 'Nothing attracts a meeting invite faster than a blocked off lunch hour. Hope you get a real bite soon.'
      },
      {
        id: 'double_booked_room',
        label: 'Ask about office meeting rooms',
        npcLine: 'We booked the small glass boardroom last week, and the sales team was still camped inside when we knocked. We ended up huddled around a tiny coffee table by the elevator.',
        dillonReply: 'Glass rooms always turn into a polite standoff through the window. At least walking outside gives you a real break.'
      }
    ]
  },
  {
    id: 'work_office_fridge',
    category: 'work',
    daytimeTitle: 'Facilities Assistant',
    greeting: 'Good afternoon! Stepping out for a breather after refereeing another breakroom fridge dispute.',
    topics: [
      {
        id: 'friday_cleanout',
        label: 'Ask about the office fridge',
        npcLine: 'I put up three signs saying unlabeled containers get tossed every Friday at four. Somebody still emailed HR on Monday demanding to know where their three week old pasta went.',
        dillonReply: 'Three weeks in a shared fridge is a bold gamble. You probably saved the whole floor from a bad surprise.'
      },
      {
        id: 'missing_milk',
        label: 'Ask about kitchen etiquette',
        npcLine: 'Someone keeps pouring half a carton of my coworker’s oat milk into their cereal and leaving two drops in the bottom. Now people are writing their full names on cartons with thick marker.',
        dillonReply: 'Leaving two drops in the carton is somehow worse than finishing it. The thick marker era comes for every office eventually.'
      },
      {
        id: 'microwave_smell',
        label: 'Ask about the lunchroom',
        npcLine: 'Today somebody reheated leftover salmon for four minutes on high right next to the sales pods. Everyone quietly opened their desk fans and pretended not to notice.',
        dillonReply: 'Reheating fish at work is a classic unspoken violation. No wonder you came outside for fresh air.'
      }
    ]
  },
  {
    id: 'work_it_helpdesk',
    category: 'work',
    daytimeTitle: 'Desktop Support Technician',
    greeting: 'Hey there. Lovely weather out here, way nicer than crawling under desks plugging in monitors.',
    topics: [
      {
        id: 'mandatory_reboot',
        label: 'Ask about IT tickets today',
        npcLine: 'We pushed a routine security patch last night, and half the building ignored the restart prompt for two weeks. Then everybody got locked out at the exact same minute before a client demo.',
        dillonReply: 'People will click remind me later until the computer practically forces them. Sounds like a noisy morning at your desk.'
      },
      {
        id: 'password_rotation',
        label: 'Ask about password rules',
        npcLine: 'Security makes everyone change passwords every ninety days with a symbol and a capital letter. Half the office just changes Spring2025 to Summer2025 and writes it on a sticky note.',
        dillonReply: 'The sticky note under the keyboard never really goes away. Still, two factor prompts keep things interesting.'
      },
      {
        id: 'loaner_chargers',
        label: 'Ask what people forget most',
        npcLine: 'Laptop chargers disappear faster than pens. I started wrapping bright orange tape around the loaner cords so people feel guilty taking them home.',
        dillonReply: 'Bright orange tape is smart. Nobody wants to pull a neon cable out at a cafe.'
      }
    ]
  },
  {
    id: 'work_new_hire_onboarding',
    category: 'work',
    daytimeTitle: 'Training Coordinator',
    greeting: 'Hi! Just walking back from lunch after showing three new hires where the good coffee machine hides.',
    topics: [
      {
        id: 'badge_access',
        label: 'Ask how onboarding is going',
        npcLine: 'Everything went smoothly except the building security desk spelled one guy’s name wrong on his keycard and locked him out of the washroom hallway. Nothing says welcome like needing an escort to wash your hands.',
        dillonReply: 'First week badge glitches are practically a rite of passage. At least he will remember your name forever now.'
      },
      {
        id: 'compliance_videos',
        label: 'Ask about training modules',
        npcLine: 'New staff have to sit through four hours of workplace ergonomics videos before they can touch an email. Every video features a cheerful actor adjusting a chair that costs more than my rent.',
        dillonReply: 'Those ergonomics actors always have spotless desks and perfect posture. Nobody actually sits like that past ten in the morning.'
      },
      {
        id: 'welcome_lunch',
        label: 'Ask if the new group settled in',
        npcLine: 'They seem like a good bunch, very polite and already asking where the cheap dumplings are on Spadina. Once you know the lunch spots, the rest of the job falls into place.',
        dillonReply: 'Asking about Spadina dumplings on day one is a strong sign. They are going to fit right in.'
      }
    ]
  },
  {
    id: 'biz_mortgage_renewal',
    category: 'business',
    daytimeTitle: 'East End Homeowner',
    greeting: 'Afternoon! Beautiful sunshine out, though I am still blinking at the mortgage letter I opened before leaving the house.',
    topics: [
      {
        id: 'rate_jump',
        label: 'Ask about the mortgage renewal',
        npcLine: 'Our five year fixed term from 2021 is finally coming up, and the new monthly payment made me sit down twice. We got spoiled by those tiny pandemic rates.',
        dillonReply: 'That renewal letter hits hard when you were used to the old number. Hopefully shopping around shaves a bit off.'
      },
      {
        id: 'broker_quotes',
        label: 'Ask about talking to brokers',
        npcLine: 'I have three mortgage brokers emailing me spreadsheets with slightly different penalties and prepayment rules. Every time I ask a plain question they send a twenty page brochure.',
        dillonReply: 'All that fine print starts blurring together after the second quote. Taking a walk away from the numbers is probably wise.'
      },
      {
        id: 'renovation_pause',
        label: 'Ask if home plans changed',
        npcLine: 'We were thinking about redoing the back deck this summer, and now those slightly crooked boards look downright charming. A coat of stain can hold off a lot of carpentry.',
        dillonReply: 'Fresh stain works wonders on a wooden deck. No need to rush into lumber prices if it still holds a chair.'
      }
    ]
  },
  {
    id: 'biz_rate_cut',
    category: 'business',
    daytimeTitle: 'Bay Street Credit Clerk',
    greeting: 'Hey there. Nice warm breeze coming off Lake Aleister today, huh? Feels good to step outside Bay Street for a minute.',
    topics: [
      {
        id: 'quarter_point',
        label: 'Ask about interest rates',
        npcLine: 'Everybody on our floor held their breath all morning waiting for a quarter point rate announcement. It barely moved our loan desk volume, yet people acted like it was game seven.',
        dillonReply: 'Funny how a quarter of a percent can stop a whole financial district for an hour. Glad the suspense is over for the month.'
      },
      {
        id: 'savings_yield',
        label: 'Ask about savings accounts',
        npcLine: 'The moment borrowing rates dip even a hair, the bank trims high interest savings yields the very next afternoon. Somehow the math always moves faster in one direction.',
        dillonReply: 'They never seem to lose that paperwork when it is time to lower savings rates. Always pays to read the fine print.'
      },
      {
        id: 'office_buzz',
        label: 'Ask if Bay Street is busy',
        npcLine: 'Lunchtime downstairs in the PATH was packed shoulder to shoulder today. You can tell business travel is back because half the suits are rolling tiny carry on bags to get sushi.',
        dillonReply: 'Rolling luggage through a lunchtime food court takes serious nerve. Good call grabbing lunch up here in the sun.'
      }
    ]
  },
  {
    id: 'biz_startup_pivot',
    category: 'business',
    daytimeTitle: 'Liberty Village Founder',
    greeting: 'Hey! Good afternoon. Just walking to a print shop to grab pitch decks before my laptop battery gives up.',
    topics: [
      {
        id: 'the_pivot',
        label: 'Ask what your company builds',
        npcLine: 'We started out building a dog walking booking app, and last month we pivoted to scheduling freight pallets for small warehouses. Turns out warehouses pay invoices faster than dog owners.',
        dillonReply: 'That is quite a jump from golden retrievers to forklifts. Still, getting paid on time is a solid business model.'
      },
      {
        id: 'investor_coffee',
        label: 'Ask about fundraising lately',
        npcLine: 'Every investor I meet asks how we plan to get profitable by next Tuesday while also growing ten times faster. Mostly they just want to hear a clean story over a four dollar drip coffee.',
        dillonReply: 'Growing ten times faster on a shoestring sounds like a tall order. At least they are sticking to regular coffee.'
      },
      {
        id: 'domain_name',
        label: 'Ask about rebranding',
        npcLine: 'Because of the pivot, our website still has a tiny paw print icon on the invoice PDFs until the developer fixes it Friday. One freight dispatcher asked if we hauled pet food.',
        dillonReply: 'Honestly, a tiny paw print on a warehouse invoice makes you memorable. People probably smile when they open it.'
      }
    ]
  },
  {
    id: 'biz_oat_latte',
    category: 'business',
    daytimeTitle: 'Queen West Cafe Regular',
    greeting: 'Afternoon! Just holding onto an iced latte that cost almost as much as a paperback book.',
    topics: [
      {
        id: 'coffee_prices',
        label: 'Ask about cafe prices',
        npcLine: 'An iced oat latte plus tax and the default tip screen came out to eight dollars and forty cents. I still tapped yes because the barista was smiling right at me.',
        dillonReply: 'That spinning tablet screen has a quiet power over all of us. At least it tastes good on a warm afternoon.'
      },
      {
        id: 'pastry_margins',
        label: 'Ask about the neighborhood bakeries',
        npcLine: 'A plain croissant on Queen West is pushing six dollars now, though to be fair their rent probably doubled last fall. I split one with my neighbour just to feel responsible.',
        dillonReply: 'Splitting a croissant is a very civilized compromise. You get the flaky crust without the buyer’s remorse.'
      },
      {
        id: 'stamp_card',
        label: 'Ask if you go there often',
        npcLine: 'I have four different paper loyalty cards in my pocket, each with three stamps out of ten. I never remember to bring the right one to the right coffee shop.',
        dillonReply: 'Same here, I always find the right stamp card two days after I wash my jeans. Maybe one day one of us will earn the tenth cup.'
      }
    ]
  },
  {
    id: 'biz_condo_fees',
    category: 'business',
    daytimeTitle: 'Harbourfront Condo Owner',
    greeting: 'Hello! Great day along Queens Quay. Way better than reading the condo board minutes I just got by email.',
    topics: [
      {
        id: 'maintenance_hike',
        label: 'Ask about condo fees',
        npcLine: 'Our monthly maintenance fees went up nine percent again this year, mostly for building insurance and window washing. At this rate the fee is starting to look like a second rent.',
        dillonReply: 'Nine percent in one jump is steep. Insurance costs seem to be hitting every tower near the lake.'
      },
      {
        id: 'elevator_repair',
        label: 'Ask how the building is holding up',
        npcLine: 'We have three elevators for thirty floors, and one of them has been waiting on a German circuit board since November. Taking the stairs down is good cardio, going up with groceries is not.',
        dillonReply: 'Carrying two heavy bags up twenty flights is a rough workout. Hope that circuit board clears customs soon.'
      },
      {
        id: 'agm_meeting',
        label: 'Ask about the condo board meeting',
        npcLine: 'Last night’s annual meeting spent forty minutes arguing about whether hallway mats count as a fire hazard. Nobody mentioned the leaking garage door until nine fifty.',
        dillonReply: 'Doormats always spark the biggest speeches at those meetings. Funny how the small stuff eats up the whole clock.'
      }
    ]
  },
  {
    id: 'biz_grocery_prices',
    category: 'business',
    daytimeTitle: 'Danforth Grocery Shopper',
    greeting: 'Hey there. Just lugging two canvas bags home from the market before the milk gets warm.',
    topics: [
      {
        id: 'butter_prices',
        label: 'Ask how grocery shopping went',
        npcLine: 'A regular block of butter was seven ninety nine unless you bought three at once with a store points card. I stood in the dairy aisle doing long division like it was a math test.',
        dillonReply: 'Grocery shopping feels like a full time accounting job lately. Catching a real butter sale almost feels like finding twenty bucks.'
      },
      {
        id: 'shrinkflation',
        label: 'Ask about package sizes',
        npcLine: 'My favourite box of crackers costs a dollar more and somehow got two inches narrower overnight. You open the bag inside and it is half air and twelve crackers.',
        dillonReply: 'They keep the front of the box tall and make the sides paper thin. You finish a whole sleeve in one sitting now.'
      },
      {
        id: 'produce_stands',
        label: 'Ask where you find good deals',
        npcLine: 'The little fruit stands along the Danforth and Spadina still beat the big chains by a mile if you eat the berries within two days. I just shop smaller and walk more.',
        dillonReply: 'That is the best move in Toronno. Fresh fruit on a sunny walk beats fluorescent supermarket aisles anyway.'
      }
    ]
  },
  {
    id: 'biz_saas_subscriptions',
    category: 'business',
    daytimeTitle: 'Small Agency Bookkeeper',
    greeting: 'Good afternoon! Stepping out for a quick sandwich after auditing twelve pages of software receipts.',
    topics: [
      {
        id: 'seat_bloat',
        label: 'Ask about business software costs',
        npcLine: 'Every tool we use switched to monthly per seat billing, and we were still paying for three accounts belonging to interns who left in 2023. Nobody checks the credit card statement until tax month.',
        dillonReply: 'Those quiet nineteen dollar charges add up fast when nobody cancels them. Good catch before another year rolled over.'
      },
      {
        id: 'overlapping_apps',
        label: 'Ask how many apps the team uses',
        npcLine: 'Our twelve person studio pays for three separate project trackers because design hates spreadsheets and sales hates Kanban boards. Half my job is copying due dates between tabs.',
        dillonReply: 'Paying three companies to hold the same to do list is peak modern office life. Hope you get to retire at least one of them.'
      },
      {
        id: 'cancel_flow',
        label: 'Ask if canceling was easy',
        npcLine: 'One calendar plugin made me click through four guilt screens and book a phone call with an account rep just to turn off auto renew. Signing up took ten seconds.',
        dillonReply: 'Needing a phone call to cancel a twelve dollar plugin should be illegal. Glad you made it out the other side.'
      }
    ]
  },
  {
    id: 'biz_commercial_lease',
    category: 'business',
    daytimeTitle: 'Ossington Boutique Owner',
    greeting: 'Hi! Just propping the front door open to let some warm afternoon air into the shop.',
    topics: [
      {
        id: 'lease_renewal',
        label: 'Ask how retail business is going',
        npcLine: 'Foot traffic on Saturdays is great, though my landlord just floated a thirty percent rent bump for next spring. Everyone on this strip is quietly measuring smaller side street spaces.',
        dillonReply: 'Thirty percent is a tough pill to swallow when you already built up the corner. Shame how fast rents climb on busy blocks.'
      },
      {
        id: 'quiet_mondays',
        label: 'Ask about weekday traffic',
        npcLine: 'Mondays and Tuesdays are dead quiet until four, so I mostly unpack boxes and water the fern in the window. Then Thursday afternoon hits and everybody needs a birthday card at once.',
        dillonReply: 'Everybody remembers birthdays about twenty minutes before dinner. Good thing you keep the door propped open for them.'
      },
      {
        id: 'sidewalk_sign',
        label: 'Ask about the chalkboard outside',
        npcLine: 'You have to renew an annual city permit just to set a wooden A frame sign two feet from your own brick wall. Still, people stop to read the coffee joke I chalked on it.',
        dillonReply: 'A good chalkboard joke definitely gets people to glance inside. Worth the permit fee if it brings in a few neighbours.'
      }
    ]
  },
  {
    id: 'biz_coworking_pass',
    category: 'business',
    daytimeTitle: 'Freelance UX Designer',
    greeting: 'Hey! Nice day to get out of the house, right? I bought a coworking day pass just to stop staring at my own laundry basket.',
    topics: [
      {
        id: 'phone_booths',
        label: 'Ask about the coworking space',
        npcLine: 'The space has two soundproof phone booths for sixty freelancers, and one guy has been pacing inside booth A since nine thirty. Everybody else is whispering into their headsets near the kitchen.',
        dillonReply: 'There is always one person treating a tiny phone booth like a corner office. At least the Wi Fi probably holds up.'
      },
      {
        id: 'day_pass_cost',
        label: 'Ask if day passes are worth it',
        npcLine: 'Forty five dollars a day feels steep until you realize how much faster you work without a couch ten feet away. Plus they put out a bowl of decent almonds around two.',
        dillonReply: 'Staying away from your own couch is genuinely worth something. Free afternoon snacks definitely help soften the price.'
      },
      {
        id: 'client_invoices',
        label: 'Ask how freelance work is looking',
        npcLine: 'Work is steady, just waiting on two corporate clients who treat thirty day invoice terms like a rough suggestion. I sent a polite reminder email with an exclamation point today.',
        dillonReply: 'The polite reminder exclamation point is a delicate art. Hope those transfers land before the weekend.'
      }
    ]
  },
  {
    id: 'biz_hst_filing',
    category: 'business',
    daytimeTitle: 'Independent Plumber',
    greeting: 'Afternoon! Just grabbing a cold drink between a kitchen sink call on St. Clair and a radiator valve down on Gerrard.',
    topics: [
      {
        id: 'quarterly_hst',
        label: 'Ask how business paperwork is going',
        npcLine: 'Fixing pipes is the easy part, while sorting a glovebox full of faded hardware receipts for quarterly HST takes my whole Sunday night. My bookkeeper told me to stop stuffing them beside my tape measure.',
        dillonReply: 'Thermal receipts fade out in about three weeks if they sit on a dashboard. A quick phone scan might save your Sunday.'
      },
      {
        id: 'parking_tickets',
        label: 'Ask about driving a work van downtown',
        npcLine: 'Half the side streets off Queen have no standing signs on both sides, so I basically build two parking tickets a month into my operating budget. Still cheaper than circling for forty minutes.',
        dillonReply: 'You cannot haul a box of copper fittings six blocks from a garage. Sounds like a practical way to look at it.'
      },
      {
        id: 'old_houses',
        label: 'Ask about Toronno plumbing',
        npcLine: 'Every century house in this city has at least one mystery shutoff valve hidden behind drywall from 1978. Keeps me busy all year round though.',
        dillonReply: 'Old Toronno basements really are full of surprises. Good to know someone still knows how to read them.'
      }
    ]
  },
  {
    id: 'biz_shipping_rates',
    category: 'business',
    daytimeTitle: 'Online Shop Owner',
    greeting: 'Hi there! Just dropped off a stack of cardboard boxes at the post office counter and my shoulders finally feel normal.',
    topics: [
      {
        id: 'postage_hikes',
        label: 'Ask about shipping costs',
        npcLine: 'Mailing one small tracked parcel across the province costs almost twenty dollars now, which is hard to explain to shoppers used to free next day delivery. I started offering local porch pickup on Saturdays.',
        dillonReply: 'Local pickup makes a ton of sense in a neighbourhood like this. People love skipping a twenty dollar shipping line.'
      },
      {
        id: 'packing_supplies',
        label: 'Ask what you sell',
        npcLine: 'Hand poured cedar candles and linen coasters out of my spare bedroom. Half my apartment is stacked with rolls of bubble wrap and packing tape right now.',
        dillonReply: 'At least your apartment probably smells like cedar all the time. Sounds like orders are keeping you moving.'
      },
      {
        id: 'customs_forms',
        label: 'Ask about cross border orders',
        npcLine: 'Every time someone orders from south of the lake I have to type six digit tariff codes for wax and cotton wicks. One missing comma and the box sits in a sorting depot for a week.',
        dillonReply: 'Six digit codes for a candle wick is serious bureaucracy. Glad today’s batch made it out the door.'
      }
    ]
  },
  {
    id: 'biz_lunch_rush',
    category: 'business',
    daytimeTitle: 'Downtown Sandwich Shop Manager',
    greeting: 'Afternoon! Just taking my apron off for five minutes now that the one o clock lunch wave finally slowed down.',
    topics: [
      {
        id: 'tuesday_thursday',
        label: 'Ask how the lunch crowd was',
        npcLine: 'Tuesdays through Thursdays we have a line out the door to Bay Street from eleven forty five to one thirty. Then Friday arrives and you could roll a bowling ball down the dining room.',
        dillonReply: 'The three day office week really reshaped downtown lunch hours. Must be tricky guessing how much bread to bake on Fridays.'
      },
      {
        id: 'supplier_costs',
        label: 'Ask about food supply costs',
        npcLine: 'Our produce distributor bumped up the case price on tomatoes and avocados twice this spring. I hate raising the turkey club by a dollar, so we just make sure the portions stay generous.',
        dillonReply: 'People notice when a place keeps the portions honest. A good sandwich is still worth walking a few extra blocks for.'
      },
      {
        id: 'catering_trays',
        label: 'Ask about office catering',
        npcLine: 'Last minute boardroom platter orders save our slow Mondays. An admin called at ten this morning needing thirty wraps with zero onions and we pulled it off with ten minutes to spare.',
        dillonReply: 'Pulling off thirty custom wraps before noon is impressive. Hope the rest of your shift stays calm.'
      }
    ]
  },
  {
    id: 'pol_pothole_budget',
    category: 'politics',
    daytimeTitle: 'West End Delivery Driver',
    greeting: 'Hey! Nice dry pavement today, finally makes it easier to spot the craters before your suspension finds them.',
    topics: [
      {
        id: 'spring_craters',
        label: 'Ask about the road conditions',
        npcLine: 'Dundas near Bathurst has a pothole deep enough to swallow a shopping cart wheel. City council passed a bigger road repair budget in March, and I am still waiting to see one asphalt truck on my route.',
        dillonReply: 'After every freeze and thaw cycle the main streets look like they survived a quarry blast. Good luck keeping your alignment straight.'
      },
      {
        id: 'city_claims',
        label: 'Ask if people file damage claims',
        npcLine: 'My cousin bent a steel rim on Jarvis last month and filled out the municipal claim form with five photos and a receipt. He got a polite letter six weeks later saying the crew had inspected the street the day before.',
        dillonReply: 'Those city claim letters seem to have a very high rejection rate. Probably faster to just memorize which lanes to dodge.'
      },
      {
        id: 'streetcar_tracks',
        label: 'Ask about King and Spadina',
        npcLine: 'Every time they repave around the streetcar tracks, the concrete looks smooth for six months and then starts flaking right back up. Still, I do not envy the crews working overnight in the cold.',
        dillonReply: 'True, patching tracks between morning rush hours cannot be easy work. At least today’s sun makes the drive pleasant.'
      }
    ]
  },
  {
    id: 'pol_zoning_debate',
    category: 'politics',
    daytimeTitle: 'Annex Neighborhood Resident',
    greeting: 'Good afternoon. Just heading home after sitting in on a community zoning consultation at the recreation centre.',
    topics: [
      {
        id: 'fourplex_rules',
        label: 'Ask what the meeting was about',
        npcLine: 'City planners want to allow fourplexes by right on side streets, and half the room sounded thrilled while the other half worried about street parking. Everybody talked very politely and agreed on almost nothing.',
        dillonReply: 'Parking on side streets always turns a quiet planning meeting lively. Sounds like a classic Toronno afternoon.'
      },
      {
        id: 'shadow_studies',
        label: 'Ask about neighbourhood debates',
        npcLine: 'A developer brought a forty page shadow study to prove a six storey building would not block a backyard tomato patch in August. People really do bring binders to these hearings.',
        dillonReply: 'Forty pages for a tomato patch is thorough, you have to give them that. Hopefully everyone got their three minutes at the mic.'
      },
      {
        id: 'housing_supply',
        label: 'Ask where you land on it',
        npcLine: 'Honestly, my niece cannot afford a one bedroom near a subway line anymore, so a few more walk up apartments on our block seem overdue. As long as they keep the big maple trees out front.',
        dillonReply: 'Keeping the street trees while adding a few doors seems like a sensible middle ground. Hard to argue with more shade.'
      }
    ]
  },
  {
    id: 'pol_transit_delays',
    category: 'politics',
    daytimeTitle: 'Midtown Subway Rider',
    greeting: 'Hey there. Lovely walk outside today, especially since I gave up waiting for a shuttle bus on Yonge.',
    topics: [
      {
        id: 'eglinton_line',
        label: 'Ask about the Eglinton transit line',
        npcLine: 'I have lived near Eglinton for nine years and those orange construction pylons feel like permanent neighbourhood furniture now. Every few months someone promises testing is nearly wrapped up.',
        dillonReply: 'When that line finally opens, half of midtown will probably ride it end to end just to prove it is real.'
      },
      {
        id: 'weekend_shuttles',
        label: 'Ask about weekend subway closures',
        npcLine: 'Whenever Line 1 closes between St. Clair and Bloor for track work, sixty people squeeze onto one shuttle bus that moves slower than a brisk jog. I just lace up sneakers and walk down University now.',
        dillonReply: 'Walking down University on a sunny day beats standing on a shuttle bus every single time. Good call skipping the line.'
      },
      {
        id: 'signal_upgrades',
        label: 'Ask if weekday trains are better',
        npcLine: 'When the signals behave, the trains run every two minutes and it is genuinely great. It is just the surprise ten minute pause outside St. George that keeps everyone humble.',
        dillonReply: 'Nothing bonds a subway car faster than a sudden announcement about track level delays. Glad today’s walk is smooth.'
      }
    ]
  },
  {
    id: 'pol_bike_lanes',
    category: 'politics',
    daytimeTitle: 'Bloor Street Cyclist',
    greeting: 'Afternoon! Just locking up my commuter bike before grabbing a loaf of bread.',
    topics: [
      {
        id: 'bloor_lanes',
        label: 'Ask about the Bloor bike lanes',
        npcLine: 'City council and the province have been arguing over the Bloor bike lanes all year like they are redesigning a highway. Meanwhile I just want to ride to work without getting clipped by a side mirror.',
        dillonReply: 'Funny how a painted strip of curb turns into front page news every spring. Staying upright on Bloor is a pretty reasonable goal.'
      },
      {
        id: 'delivery_vans',
        label: 'Ask about lane blockages',
        npcLine: 'Half the time a courier van puts its hazard lights on right inside the bike lane and calls it a loading zone. You learn to scan two blocks ahead like a hawk.',
        dillonReply: 'Hazard lights really do turn into a magical park anywhere button downtown. Stay sharp out there.'
      },
      {
        id: 'winter_clearing',
        label: 'Ask if you ride year round',
        npcLine: 'I ride from April through November and hand the streets back to the snowplows in January. My toes have a strict five degree minimum.',
        dillonReply: 'Five degrees is a very reasonable cutoff. Days like today make the bike look like the smartest vehicle in Toronno.'
      }
    ]
  },
  {
    id: 'pol_recycling_bins',
    category: 'politics',
    daytimeTitle: 'Riverdale Porch Sweeper',
    greeting: 'Hi! Just wheeling the blue bin back up the alley before the wind knocks it onto the sidewalk.',
    topics: [
      {
        id: 'blue_bin_size',
        label: 'Ask about recycling pickup',
        npcLine: 'Between cardboard shipping boxes and oat milk cartons, our medium blue bin is overflowing by Tuesday night. I called 311 to swap for the giant size and realized it will not fit through our side gate.',
        dillonReply: 'Those giant city bins are practically small dumpsters. Breaking down cardboard turns into a weekly arm workout.'
      },
      {
        id: 'sorting_rules',
        label: 'Ask about the recycling rules',
        npcLine: 'They updated the pamphlet again on which black plastic takeout trays go in recycling versus garbage. My partner and I spent five minutes holding a yogurt lid up to the fridge chart.',
        dillonReply: 'Every municipal chart needs a decoder ring just to throw out a coffee cup. At least you actually check the list.'
      },
      {
        id: 'yard_waste',
        label: 'Ask about spring yard pickup',
        npcLine: 'I packed six paper bags of dead leaves out on the curb this morning, and the crew cleared the whole street before nine. When city pickup runs on schedule, it really feels great.',
        dillonReply: 'Watching six leaf bags vanish before nine is one of the quiet joys of spring. Your porch looks spotless.'
      }
    ]
  },
  {
    id: 'pol_property_taxes',
    category: 'politics',
    daytimeTitle: 'Leslieville Homeowner',
    greeting: 'Good afternoon! Enjoying the sun out here while trying not to think about the municipal tax bill sitting on my kitchen table.',
    topics: [
      {
        id: 'budget_hike',
        label: 'Ask about property taxes',
        npcLine: 'City hall passed another solid increase this year to plug the transit and parks budget gap. I do not mind pitching in if the streetcars actually show up on time.',
        dillonReply: 'That is fair, nobody minds paying when you can actually see the parks and buses running smoothly. Waiting on the results is the hard part.'
      },
      {
        id: 'assessment_notice',
        label: 'Ask about property assessments',
        npcLine: 'They still base our house valuation on figures from years ago, so nobody knows what will happen when the next reassessment letter drops. Everyone on my block compares numbers over the back fence.',
        dillonReply: 'Comparing tax bills over the fence is basically a spring tradition in Toronno. Hopefully the next notice stays gentle.'
      },
      {
        id: 'council_hearings',
        label: 'Ask if you follow city council',
        npcLine: 'I stream the budget committee on mute while folding laundry just to see what gets cut or saved. Last week they debated snowplow contracts for three straight hours.',
        dillonReply: 'Three hours on snowplow contracts definitely pairs well with folding socks. Good on you for keeping an eye on it.'
      }
    ]
  },
  {
    id: 'pol_election_signs',
    category: 'politics',
    daytimeTitle: 'High Park Dog Walker',
    greeting: 'Hey there! Lovely afternoon for a stroll. Just keeping the dog from sniffing every plastic sign along the boulevard.',
    topics: [
      {
        id: 'lawn_signs',
        label: 'Ask about the campaign signs',
        npcLine: 'Every time a by-election rolls around, four different candidates plant matching rows of wire signs at the exact same intersection. By week three the wind tilts half of them sideways.',
        dillonReply: 'Nothing says local politics quite like twelve leaning corrugated signs at a bus stop. At least they disappear right after voting day.'
      },
      {
        id: 'doorstep_flyers',
        label: 'Ask about campaign flyers',
        npcLine: 'My mailbox had five glossy postcards yesterday, all showing someone pointing thoughtfully at a crosswalk. I stack them straight into the blue bin after checking the polling station address.',
        dillonReply: 'Pointing thoughtfully at a crosswalk really is the standard campaign pose. Handy for checking where to vote though.'
      },
      {
        id: 'riding_boundaries',
        label: 'Ask about the local riding',
        npcLine: 'They redrew our ward boundary two blocks east last cycle, so my neighbour across the street votes for a completely different councillor. We tease each other whenever one side gets plowed first.',
        dillonReply: 'Living across the street from a different snowplow priority zone must start some good friendly rivalries.'
      }
    ]
  },
  {
    id: 'pol_noise_bylaws',
    category: 'politics',
    daytimeTitle: 'Roncesvalles Patio Diner',
    greeting: 'Afternoon! Snagged a sunny table out here while the street is actually quiet for once.',
    topics: [
      {
        id: 'leaf_blowers',
        label: 'Ask about neighbourhood noise',
        npcLine: 'City council keeps talking about restricting gas leaf blowers, yet someone on my street still fires one up at seven thirty on Saturday morning to move six pine needles. You can hear it through double paned glass.',
        dillonReply: 'Seven thirty on a Saturday should definitely be protected quiet hours. Six pine needles sounds like a job for a plain rake.'
      },
      {
        id: 'patio_curfew',
        label: 'Ask about patio rules',
        npcLine: 'Local cafes love the sidewalk patios, though one grumpy landlord complains the minute anybody laughs past ten thirty. Most people out here are just eating fries and heading home by eleven anyway.',
        dillonReply: 'Sidewalk patios make the whole strip feel alive in nice weather. Eleven o clock seems like a reasonable compromise.'
      },
      {
        id: 'construction_hours',
        label: 'Ask about weekday construction',
        npcLine: 'The condo crew two blocks over starts backup beepers right at seven sharp on weekdays. I do not even set an alarm clock anymore.',
        dillonReply: 'A seven AM reversing truck is a reliable alarm, even if nobody asked for it. Glad this patio is peaceful right now.'
      }
    ]
  },
  {
    id: 'pol_park_washrooms',
    category: 'politics',
    daytimeTitle: 'Trinity Park Bench Sitter',
    greeting: 'Hi! Grabbed this sunny bench while I can. Half the neighbourhood had the exact same idea today.',
    topics: [
      {
        id: 'fountain_schedule',
        label: 'Ask about park maintenance',
        npcLine: 'We hit twenty degrees in late April and every drinking fountain in the park was still wrapped up for winter. The parks department waits until the calendar officially flips to May before turning the valves.',
        dillonReply: 'Toronno weather always moves a month faster than the municipal calendar. Glad you brought your own bottle.'
      },
      {
        id: 'washroom_hours',
        label: 'Ask about the park washrooms',
        npcLine: 'People signed a whole petition last summer just to keep the fieldhouse washrooms open past dusk. Seems like a simple win when two thousand people are picnicking on the grass.',
        dillonReply: 'Keeping public washrooms open on warm evenings is about the easiest quality of life win a city can make.'
      },
      {
        id: 'bench_repairs',
        label: 'Ask if the park looks good',
        npcLine: 'Honestly the grass looks great and they finally replaced the two cracked planks on the benches along the path. Sitting under these maples is still the best free afternoon in Toronno.',
        dillonReply: 'Hard to beat a freshly repaired bench in the shade. Enjoy the afternoon.'
      }
    ]
  },
  {
    id: 'pol_library_hours',
    category: 'politics',
    daytimeTitle: 'Local Branch Regular',
    greeting: 'Hello there! Just walked out of the public library with three paperbacks and zero late fees.',
    topics: [
      {
        id: 'sunday_hours',
        label: 'Ask about the library budget',
        npcLine: 'The city finally funded Sunday afternoon openings at our local branch, and the reading tables were full within ten minutes of unlocking the doors. Best tax dollars we spend around here.',
        dillonReply: 'Sunday library hours are genuinely wonderful, especially on rainy weekends. Nice to hear the branch is busy.'
      },
      {
        id: 'hold_queue',
        label: 'Ask what you picked up',
        npcLine: 'I was number one hundred and forty on the hold list for that new history bestseller, so it showed up right when I had forgotten I requested it. Now I have twenty one days to read six hundred pages.',
        dillonReply: 'That surprise pickup email always arrives on the busiest week of the month. Good luck making a dent in it.'
      },
      {
        id: 'community_pool',
        label: 'Ask about the rec centre next door',
        npcLine: 'Trying to register for city swimming lessons online at seven in the morning is tougher than buying concert tickets. The browser spun for ninety seconds and every evening slot was gone.',
        dillonReply: 'Every parent and lap swimmer in Toronno knows that seven AM refresh button panic. Hope you catch a waitlist spot.'
      }
    ]
  },
  {
    id: 'pol_rental_rules',
    category: 'politics',
    daytimeTitle: 'Midtown Tenant',
    greeting: 'Hey! Nice to step outside into real sunshine instead of staring at my lease folder.',
    topics: [
      {
        id: 'short_term_rentals',
        label: 'Ask about local housing rules',
        npcLine: 'City bylaw officers started auditing unregistered weekend rental units in our building after the lobby filled up with rolling suitcases every Friday. The hallway has been way quieter since March.',
        dillonReply: 'Living next to a rotating cast of weekend suitcases gets old fast. Glad the rules actually quieted your floor down.'
      },
      {
        id: 'guideline_notice',
        label: 'Ask how renting is going',
        npcLine: 'Our management company applied for an above guideline rent increase because they painted the lobby ceiling and swapped two light fixtures. The tenant association is putting together a response letter next Tuesday.',
        dillonReply: 'Fresh lobby paint is nice, though it hardly justifies a steep rent bump. Good on the neighbours for organizing.'
      },
      {
        id: 'repair_tickets',
        label: 'Ask if maintenance responds fast',
        npcLine: 'If you submit a ticket for a dripping tap, it takes three weeks, unless you mention water pooling near the hardwood. Somehow those two words get a superintendent there by noon.',
        dillonReply: 'Mentioning hardwood damage really is the magic phrase for building maintenance. Good tip to keep in mind.'
      }
    ]
  },
  {
    id: 'pol_island_ferries',
    category: 'politics',
    daytimeTitle: 'Queens Quay Stroller',
    greeting: 'Afternoon! Hard to beat a walk along Lake Aleister when the water is this flat and bright.',
    topics: [
      {
        id: 'new_ferries',
        label: 'Ask about the island ferries',
        npcLine: 'Council finally approved the new electric ferries to replace the old boats that have been chugging across Lake Aleister since the sixties. I will miss the clunky wooden benches a little, though shorter lines sound nice.',
        dillonReply: 'Those old boats have carried generations of sunburned picnickers. Still, faster boarding on July weekends will be very welcome.'
      },
      {
        id: 'waterfront_repaving',
        label: 'Ask about the boardwalk',
        npcLine: 'They fenced off half the seawall path for concrete repairs right before the warm weekend hit. At least the detour routes you past the good ice cream kiosk.',
        dillonReply: 'A detour past an ice cream stand is about the only kind of city construction detour I can get behind.'
      },
      {
        id: 'lake_breeze',
        label: 'Ask if you walk down here often',
        npcLine: 'Almost every sunny weekday on my lunch break. Even when traffic on Front Street is bumper to bumper, the water stays calm and reminds you why people put up with the rent.',
        dillonReply: 'Getting down to Lake Aleister for twenty minutes really resets your whole afternoon. Smart lunch routine.'
      }
    ]
  },
  {
    id: 'sports_hockey_collapse',
    category: 'sports',
    daytimeTitle: 'Hockey Jersey Commuter',
    greeting: 'Hey there. Lovely afternoon, even if I am still shaking my head over last night’s third period.',
    topics: [
      {
        id: 'blown_lead',
        label: 'Ask about the hockey game',
        npcLine: 'Up three goals with twelve minutes left and they still found a way to lose in overtime. I turned off the TV twice and still checked the score on my phone like a fool.',
        dillonReply: 'Blowing a three goal lead in the third is brutal. You almost respect how consistently they find new ways to keep fans nervous.'
      },
      {
        id: 'goalie_pull',
        label: 'Ask about the coaching calls',
        npcLine: 'The coach waited until the other team had already tied it before calling a timeout. Everybody in my group chat was yelling at the screen from the eight minute mark.',
        dillonReply: 'Armchair coaching in the group chat is half the fun of watching hockey in Toronno. Maybe the next road trip wakes them up.'
      },
      {
        id: 'playoff_hopes',
        label: 'Ask if you still watch every game',
        npcLine: 'Every single spring I swear I am not getting invested again, and by puck drop I am wearing my lucky sweater. At least the patio weather takes the sting out of it.',
        dillonReply: 'That is true loyalty right there. Sunshine helps a lot after a tough overtime loss.'
      }
    ]
  },
  {
    id: 'sports_baseball_bullpen',
    category: 'sports',
    daytimeTitle: 'Afternoon Ballgame Fan',
    greeting: 'Afternoon! Heading down toward Front Street to catch the first pitch while the roof is open.',
    topics: [
      {
        id: 'seventh_inning',
        label: 'Ask how the baseball team looks',
        npcLine: 'The starting pitching has been sharp all month, and then the bullpen walks three batters in a row during the seventh inning. It is like watching a tightrope act in slow motion.',
        dillonReply: 'Nothing clears out a comfortable lead faster than three straight walks. Hopefully the starter goes deep today.'
      },
      {
        id: 'open_roof',
        label: 'Ask about the stadium weather',
        npcLine: 'Nothing beats sitting in the upper deck with the dome rolled back and a warm breeze off Lake Aleister. Even if they drop the game by a run, you still got a nice tan.',
        dillonReply: 'An open roof afternoon game is easily one of the best excuses to skip out of work early. Have a great time.'
      },
      {
        id: 'batting_order',
        label: 'Ask about the lineup',
        npcLine: 'They shuffled the leadoff hitter again this morning, which usually means either twelve hits or three pop flies in a row. I just hope somebody clears the wall before the fifth.',
        dillonReply: 'A couple of clean doubles early always wakes the crowd right up. Enjoy the game.'
      }
    ]
  },
  {
    id: 'sports_basketball_draft',
    category: 'sports',
    daytimeTitle: 'Basketball Podcast Listener',
    greeting: 'Hey! Just wrapping up a two hour draft preview podcast on my walk back from lunch.',
    topics: [
      {
        id: 'draft_lottery',
        label: 'Ask about the basketball draft',
        npcLine: 'Our front office has a top ten pick coming up, and every mock draft has us taking a six foot nine forward who shoots thirty percent from three. It is practically our team trademark at this point.',
        dillonReply: 'Tall forwards with long arms really have been the local blueprint for years. Maybe this one surprises everyone with a jump shot.'
      },
      {
        id: 'cap_space',
        label: 'Ask about offseason trades',
        npcLine: 'Half the radio call in shows want to trade two starters for a veteran point guard, and the other half wants to keep every draft pick until 2030. Nobody agrees on what a rebuild timeline even means.',
        dillonReply: 'Sports talk radio loves a three team trade that would never pass the salary cap. Keeps the spring entertaining though.'
      },
      {
        id: 'summer_league',
        label: 'Ask if you follow summer league',
        npcLine: 'I always end up watching random July exhibition games on my phone just to see if the rookie looks comfortable dribbling past half court. Basketball fans really do not take an offseason.',
        dillonReply: 'Checking box scores in July is dedication. At least you get to see the new kids get real minutes.'
      }
    ]
  },
  {
    id: 'sports_marathon_closures',
    category: 'sports',
    daytimeTitle: 'Lakeshore Morning Jogger',
    greeting: 'Hi! Just loosening up my calves after a short recovery jog along the seawall.',
    topics: [
      {
        id: 'road_closures',
        label: 'Ask about the upcoming marathon',
        npcLine: 'They are shutting down half of University Avenue and the Lake Aleister waterfront Sunday morning for the spring marathon. Every driver in the city acts stunned even though it happens the exact same weekend every year.',
        dillonReply: 'People really do get caught off guard by those orange barricades every single May. Good luck out there on Sunday.'
      },
      {
        id: 'pacing_group',
        label: 'Ask about your goal time',
        npcLine: 'I am chasing a sub four hour finish, so I plan to stick right behind the guy holding the bright green pacing sign until kilometre thirty. After that it is mostly stubbornness and orange slices.',
        dillonReply: 'Sticking with the pace bunny saves a ton of mental math early on. Save a little gas for the uphill stretch.'
      },
      {
        id: 'running_shoes',
        label: 'Ask about training prep',
        npcLine: 'I just retired my winter trainers after six hundred kilometres and broke in a fresh pair this week. Nothing makes you feel faster than foam that is not completely flattened.',
        dillonReply: 'Fresh cushioned shoes feel like bouncing on springs for the first week. Hope your knees thank you on race day.'
      }
    ]
  },
  {
    id: 'sports_fantasy_league',
    category: 'sports',
    daytimeTitle: 'Office Pool Commissioner',
    greeting: 'Afternoon! Just answering three angry text messages about a fantasy trade veto before heading back to my desk.',
    topics: [
      {
        id: 'trade_veto',
        label: 'Ask about the fantasy league drama',
        npcLine: 'Two guys in accounting tried to swap a star outfielder for a backup catcher who has been on the injured list since April. I vetoed it and now they are citing our 2019 league bylaws.',
        dillonReply: 'Nothing brings out the inner lawyer in office coworkers faster than a fantasy sports trade. Being commissioner is a thankless job.'
      },
      {
        id: 'sunday_lineup',
        label: 'Ask how your own team is doing',
        npcLine: 'I forgot to bench an injured pitcher on Sunday morning because I was making pancakes, and I lost the week by two points. Those were very expensive pancakes.',
        dillonReply: 'Losing by two points to a forgotten bench slot hurts all week. At least the pancakes were probably good.'
      },
      {
        id: 'last_place_prize',
        label: 'Ask what the stakes are',
        npcLine: 'The entry fee is only twenty bucks, yet whoever finishes dead last has to bring coffee and muffins to the Monday morning staff meeting. Nobody wants to carry that cardboard tray.',
        dillonReply: 'Twenty bucks is fine, though muffin duty in front of the whole floor is serious motivation. Better set your roster early.'
      }
    ]
  },
  {
    id: 'sports_stadium_hotdogs',
    category: 'sports',
    daytimeTitle: 'Lower Bowl Ticket Holder',
    greeting: 'Hey there! Walking off a big lunch before tonight’s game so I do not blow forty dollars at the concession stand.',
    topics: [
      {
        id: 'concession_prices',
        label: 'Ask about stadium food prices',
        npcLine: 'A plain stadium hot dog and one tall can of domestic beer ran me twenty seven dollars last Tuesday. You start calculating how many innings each sip needs to last.',
        dillonReply: 'Twenty seven dollars for a hot dog and a beer makes eating beforehand look like a genius financial move.'
      },
      {
        id: 'loonie_dog_night',
        label: 'Ask about promo nights',
        npcLine: 'Every Tuesday they do one dollar hot dog night, and the guy beside me ate seven by the fourth inning like it was an Olympic event. The mustard pump line stretched halfway down the concourse.',
        dillonReply: 'Seven stadium hot dogs before the fifth inning is a bold choice for a Tuesday night. Fun atmosphere though.'
      },
      {
        id: 'concourse_lines',
        label: 'Ask about the stadium lines',
        npcLine: 'I stepped out for pretzels during a pitching change and missed a two run double while stuck behind someone ordering six separate combos. Now I just bring a bag of peanuts from the street cart outside.',
        dillonReply: 'The street sausage and peanut carts on Front Street beat the indoor lines every single time. Smart strategy.'
      }
    ]
  },
  {
    id: 'sports_pickleball_courts',
    category: 'sports',
    daytimeTitle: 'Community Center Paddle Player',
    greeting: 'Hi! Just swinging my paddle bag home after an hour of outdoor doubles in the sun.',
    topics: [
      {
        id: 'booking_rush',
        label: 'Ask about getting court time',
        npcLine: 'The city booking site opens at seven in the morning, and every prime evening pickleball court vanishes in forty seconds flat. My group has three people clicking refresh at the exact same second.',
        dillonReply: 'Forty seconds is intense for neighbourhood pickleball. Glad your team managed to snag a slot today.'
      },
      {
        id: 'paddle_stack',
        label: 'Ask about drop in games',
        npcLine: 'At the public park courts you line your paddle up in the fence rack to claim next game. Every afternoon there is a polite debate about whether somebody skipped two paddles ahead.',
        dillonReply: 'Fence rack politics can get surprisingly serious on a warm afternoon. Still sounds like a friendly crowd.'
      },
      {
        id: 'kitchen_rule',
        label: 'Ask how the games went',
        npcLine: 'We split two close sets, though my partner stepped half an inch into the kitchen line on match point. Everybody laughed about it once we grabbed iced teas afterward.',
        dillonReply: 'A foot fault on match point is tough, though iced tea after two close sets sounds like a great afternoon.'
      }
    ]
  },
  {
    id: 'sports_slopitch_rainout',
    category: 'sports',
    daytimeTitle: 'Beer League Shortstop',
    greeting: 'Hey! Checking the sky right now because our recreational softball league cancels if one puddle forms in left field.',
    topics: [
      {
        id: 'muddy_outfield',
        label: 'Ask about tonight’s softball game',
        npcLine: 'We play over at Riverdale, and after Tuesday’s shower the grass near the warning track turns into a swamp. Last week our centre fielder lost his left cleat chasing a pop fly.',
        dillonReply: 'Chasing a fly ball in one shoe is peak rec league glory. Today’s sun should dry that grass right out for you.'
      },
      {
        id: 'spare_players',
        label: 'Ask if your team has a full roster',
        npcLine: 'Three people texted at noon saying they have dentist visits or late client dinners, so I am desperately hunting for a spare catcher. Honestly if you can hold a mitt and jog to first, you are hired.',
        dillonReply: 'The frantic afternoon spare player scramble happens to every single league team. Hope your group chat pulls through.'
      },
      {
        id: 'postgame_pub',
        label: 'Ask about the league standings',
        npcLine: 'We are two wins and six losses, which puts us firmly in eighth place out of nine. Luckily we remain undefeated at splitting two plates of pub nachos afterward.',
        dillonReply: 'Splitting nachos after a sunny seven inning game is really what beer league is built for. Good luck tonight.'
      }
    ]
  },
  {
    id: 'sports_soccer_draw',
    category: 'sports',
    daytimeTitle: 'Lakeside Soccer Supporter',
    greeting: 'Afternoon! Beautiful breeze off Lake Aleister today, much nicer than sitting in the north stand during April sleet.',
    topics: [
      {
        id: 'stoppage_time',
        label: 'Ask about the local soccer club',
        npcLine: 'They controlled possession for eighty nine minutes on Saturday and still gave up an equalizer in stoppage time off a corner kick. Walking out to the streetcar after that was dead silent.',
        dillonReply: 'Giving up a corner in stoppage time takes the air right out of a stadium. At least the walk back to the train is short.'
      },
      {
        id: 'lake_wind',
        label: 'Ask about the stadium by the lake',
        npcLine: 'When the wind whips straight off Lake Aleister, every high goal kick hangs in the air and blows ten yards backward. Both goalkeepers looked completely confused in the first half.',
        dillonReply: 'Lakefront wind really does turn every long pass into a guessing game. Makes for lively viewing from the stands though.'
      },
      {
        id: 'away_form',
        label: 'Ask about the road schedule',
        npcLine: 'They have not won an away match since last September, so every home Saturday feels like a must win. Still, grabbing a scarf and singing with friends beats staying on the couch.',
        dillonReply: 'A sunny Saturday match by the water is always a solid plan, regardless of the road record.'
      }
    ]
  },
  {
    id: 'sports_curling_league',
    category: 'sports',
    daytimeTitle: 'Thursday Night Curler',
    greeting: 'Hello! Funny thinking about winter ice on a warm day like this, though I just paid our early bird curling dues.',
    topics: [
      {
        id: 'sheet_four',
        label: 'Ask about the curling league',
        npcLine: 'Our club up by Broadview has four sheets, and sheet four always curls six inches more near the side boards. Our skip spent half the winter blaming the ice maker instead of his own weight.',
        dillonReply: 'Blaming the ice sheet is a proud curling tradition. Sounds like Thursday nights stay pretty entertaining.'
      },
      {
        id: 'hog_line',
        label: 'Ask how your rink finished',
        npcLine: 'We finished right in the middle of the C division, which meant zero pressure and good snacks. One match came down to a tape measure that looked closer than a fingernail.',
        dillonReply: 'Middle of C division with good snacks sounds like the exact sweet spot for recreational sports.'
      },
      {
        id: 'summer_break',
        label: 'Ask what the club does in summer',
        npcLine: 'They melt the ice in April and turn the hall into indoor market tables until October. Gives my knees six months to recover from sweeping.',
        dillonReply: 'Sweeping for two hours straight is way tougher cardio than it looks on television. Enjoy the sunny months off.'
      }
    ]
  },
  {
    id: 'sports_cycling_club',
    category: 'sports',
    daytimeTitle: 'Bluffs Weekend Rider',
    greeting: 'Hey there! Stopping at the bike shop for two spare inner tubes before Saturday’s club ride.',
    topics: [
      {
        id: 'headwind_return',
        label: 'Ask about the weekend route',
        npcLine: 'We ride east along the water out to the Scarborough Bluffs, feeling like pros with the wind at our backs. Then we turn around for home and pedal into a Lake Aleister headwind for twenty kilometres.',
        dillonReply: 'The outbound tailwind always tricks you into thinking you are in peak shape until the turnaround point.'
      },
      {
        id: 'pinch_flat',
        label: 'Ask about the spare tubes',
        npcLine: 'I hit a cracked grate on Kingston Road last Sunday and pinched my rear tire flat in two seconds. Four guys stood around giving conflicting advice while I pumped it up with a tiny hand pump.',
        dillonReply: 'Nothing brings out unsolicited bike mechanic advice faster than a flat tire on a group ride. Smart to carry two spares.'
      },
      {
        id: 'espresso_stop',
        label: 'Ask about the best part of the ride',
        npcLine: 'Honestly half the club only wakes up at six thirty for the bakery stop in the Beaches at nine. Eating a cinnamon bun in bike cleats feels earned after fifty kilometres.',
        dillonReply: 'A nine AM cinnamon bun after fifty kilometres is completely earned. Hope Saturday stays clear and calm.'
      }
    ]
  },
  {
    id: 'sports_tennis_ladder',
    category: 'sports',
    daytimeTitle: 'Public Court Tennis Player',
    greeting: 'Afternoon! Just picked up a fresh can of tennis balls before my evening ladder match.',
    topics: [
      {
        id: 'court_queue',
        label: 'Ask about public tennis courts',
        npcLine: 'On a warm weekday after five, the wait at High Park or Trinity courts runs forty minutes easy. People sit on the bench watching every deuce game hoping somebody finally wraps up their set.',
        dillonReply: 'Having six people politely staring through the chain link fence really puts pressure on your second serve.'
      },
      {
        id: 'lights_curfew',
        label: 'Ask about evening matches',
        npcLine: 'The timer shuts the floodlights off at eleven sharp without a warning blink. Last week we were tied five all in the third set and suddenly standing in pitch dark holding rackets.',
        dillonReply: 'A hard eleven PM blackout mid tiebreaker is brutal. Guess you have to call that one a friendly draw.'
      },
      {
        id: 'fresh_balls',
        label: 'Ask about the ladder league',
        npcLine: 'I moved up two rungs last month mostly by keeping the ball in play and letting people hit their big forehands into the back fence. Steady beats flashy every time in park tennis.',
        dillonReply: 'Just getting one extra ball back over the net wins a surprising number of matches. Good luck moving up another spot.'
      }
    ]
  }
];

function hashNpcId(npcId: string): number {
  let hash = 2166136261;
  for (let i = 0; i < npcId.length; i += 1) {
    hash ^= npcId.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getDaytimeConversationForNpc(
  npcId: string,
  cycleOffset = 0
): DaytimeMundaneConversation {
  const total = DAYTIME_MUNDANE_CONVERSATIONS.length;
  const baseIndex = hashNpcId(npcId) % total;
  const step = Math.trunc(cycleOffset);
  const index = (((baseIndex + step * 13) % total) + total) % total;
  return DAYTIME_MUNDANE_CONVERSATIONS[index];
}

const GENERIC_DAYTIME_FIRST_NAMES = [
  'Paul', 'Carl', 'Deborah', 'Linda', 'Gary', 'Susan', 'Kevin', 'Karen',
  'Brian', 'Nancy', 'Mark', 'Sandra', 'Greg', 'Donna', 'Scott', 'Carol',
  'Steve', 'Diane', 'Jeff', 'Brenda', 'Dave', 'Janet', 'Craig', 'Sharon'
] as const;

const GENERIC_DAYTIME_LAST_NAMES = [
  'Miller', 'Smith', 'Snyder', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Clark',
  'Lewis', 'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright', 'Hill',
  'Scott', 'Green', 'Adams', 'Baker', 'Nelson', 'Carter', 'Parker', 'Evans'
] as const;

/**
 * Deterministic ultra-generic everyday first + last name assigned to every NPC,
 * wanderer, salon guest, landlord, musician, and secret entity once the real ending
 * dissolves the occult night into ordinary daytime Toronno.
 */
export function getGenericDaytimeName(entityId: string): string {
  const h1 = hashNpcId(`daytime-first:${entityId}`);
  const h2 = hashNpcId(`daytime-last:${entityId}:salt93`);
  const first = GENERIC_DAYTIME_FIRST_NAMES[h1 % GENERIC_DAYTIME_FIRST_NAMES.length];
  const last = GENERIC_DAYTIME_LAST_NAMES[h2 % GENERIC_DAYTIME_LAST_NAMES.length];
  return `${first} ${last}`;
}

export function getDisplayNameForPhase(
  entityId: string,
  nightName: string,
  phase: string
): string {
  if (phase === 'modern_toronto') {
    return getGenericDaytimeName(entityId);
  }
  return nightName;
}
