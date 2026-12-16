export interface DowntownMicroDetail {
  id: string;
  buttonLabel: string;
  observation: string;
  dillonComment: string;
  torontoInspiration: string;
}

export const DOWNTOWN_PLACE_MICRO_DETAILS: Record<string, DowntownMicroDetail[]> = {
  hemp_emporium: [
    {id:'hemp_cups',buttonLabel:'Count the teacups',observation:'Two porcelain cups sit on the counter. Only one has a tea stain.',
      dillonComment:'He keeps the clean one nearest the door.',torontoInspiration:'High Park neighbourhood tea shops'},
    {id:'hemp_sign',buttonLabel:'Read the opening hours',observation:'The sign says “Open until the conversation ends.” No closing time is given.',
      dillonComment:'A difficult business model in this part of town.',torontoInspiration:'Independent storefronts along Bloor West'}
  ],
  sweatshop: [
    {
      id: 'det_sweatshop_freight_shaft',
      buttonLabel: 'Inspect the cast iron freight shaft & chalk dust',
      observation:
        'Heavy timber posts along Row Two still bear century old brass stencil marks from Spad-Aina textile wholesalers. A narrow freight elevator groans behind iron lattice doors, trailing warm steam and loose wool threads.',
      dillonComment:
        'Half the garment lofts on Spad-Aina turned into expensive design studios, yet this floor still smells like hot pressing irons and honest sore shoulders.',
      torontoInspiration: 'Spadina Avenue historic garment district brick sewing lofts and timber warehouses'
    },
    {
      id: 'det_sweatshop_switch_iron',
      buttonLabel: 'Watch the streetcar driver pry the track switch outside',
      observation:
        'Through the frosted second floor pane, a 510 streetcar halts in slick mist. The operator climbs down into headlights gripping a heavy iron switch bar and levers the wet steel rail point over by hand.',
      dillonComment:
        'Every time the electric switch box quits in rain, somebody has to muscle raw steel in the middle of Queen and Spad-Aina. Somehow that makes my twelve hour fake shift feel less lonely.',
      torontoInspiration: 'TTC streetcar operators manually prying track switches with a heavy iron switch bar in rain'
    },
    {
      id: 'det_sweatshop_noodle_vent',
      buttonLabel: 'Sniff the midnight noodle steam drifting from Cinnabar-Town',
      observation:
        'Crack the north transom one inch and bright garlic broth, ginger, and roasted star anise drift straight in from the late night dim sum kitchens and dried herbalist bins up Spad-Aina.',
      dillonComment:
        'Paper dim sum checklists under fluorescent tubes at 3 AM beat every velvet wizard banquet in town. My stomach just voted to leave my thimble on the bench.',
      torontoInspiration: 'Spadina Chinatown late night noodle houses (Swatow, Rol San 4 AM dim sum) and dried herbalist shops'
    }
  ],

  citadel: [
    {
      id: 'det_citadel_lightning_rods',
      buttonLabel: 'Check the copper lightning counter by the spire base',
      observation:
        'Thick braided copper grounding straps bolt into the basalt base, scored with tiny brass tallies. Standing 553 metres above the mist, the needle catches seventy to eighty direct lightning bolts every year.',
      dillonComment:
        'Seventy lightning strikes a year and the elevator still runs smoothly enough to keep a teacup level. Brother Tahuti clearly hired a serious electrician.',
      torontoInspiration: 'CN Tower 553.3m height acting as a downtown lightning rod struck 70 to 80 times yearly'
    },
    {
      id: 'det_citadel_glass_pane',
      buttonLabel: 'Peek down through the 113th floor glass observation pane',
      observation:
        'Below the thick laminated glass ring, streetcar sparks look like pale blue fireflies gliding between brick rooftops while Lake Aleister stretches south like flat black lacquer.',
      dillonComment:
        'I keep both boot heels firmly on the concrete rim and only lean my chin over the glass. From up here even Foreman Malachi looks tiny enough to fold into a pocket.',
      torontoInspiration: 'CN Tower observation deck glass floor overlooking downtown streetcars and Lake Ontario'
    },
    {
      id: 'det_citadel_lrt_tunnel',
      buttonLabel: 'Listen to the underground harbour streetcar rumble below',
      observation:
        'A low metallic hum vibrates through the stone threshold as a streetcar dives into the 1990 underground tunnel linking Unio Mystica straight to the Queen Key waterfront tracks.',
      dillonComment:
        'Down here you can feel the streetcars burrowing beneath the rails before you hear their bells. Harbour-Veil has more secret corridors under its boots than most cathedrals.',
      torontoInspiration: '1990 Harbourfront LRT underground streetcar tunnel linking Union Station to Queens Quay'
    }
  ],

  union_crypt: [
    {
      id: 'det_union_guastavino_vault',
      buttonLabel: 'Look up at the 1927 Guastavino terracotta tile vault',
      observation:
        'Forty feet overhead, interlocking herringbone terracotta tiles form a self supporting Guastavino acoustic barrel vault. Even a whispered timetable bounces cleanly across the cavernous limestone hall.',
      dillonComment:
        'Built in 1927 out of interlocking clay tiles and it still swallows rush hour noise better than modern drywall. Standing under that curve makes missed trains feel almost forgiving.',
      torontoInspiration: 'Union Station 1927 Great Hall Beaux-Arts Guastavino herringbone terracotta acoustic vault'
    },
    {
      id: 'det_union_carved_cities',
      buttonLabel: 'Trace the engraved railway cities along both stone walls',
      observation:
        'Midway up the north and south limestone walls, chiseled Canadian railway cities alternate back and forth across the hall in strict geographical order from east to west.',
      dillonComment:
        'Try reading those carved city names in sequence and your neck does a slow tennis match across the Great Hall. Best free geography workout on Astral Front.',
      torontoInspiration: 'Union Station Great Hall engraved Canadian Pacific and Canadian National railway city names reading east to west'
    },
    {
      id: 'det_union_path_compass',
      buttonLabel: 'Study the four color PATH compass arrow by the stairs',
      observation:
        'An overhead tile sign splits into thirty kilometers of bright underground corridors marked by colored letters: red P for south, orange A for west, blue T for north, and yellow H for east.',
      dillonComment:
        'Every local swears the colored PATH compass makes total sense right up until they turn one corner past a pretzel kiosk and emerge four blocks north of where they meant to be.',
      torontoInspiration: 'The PATH 30km underground pedestrian labyrinth and color coded P/A/T/H directional compass signs'
    }
  ],

  osgoode_hall: [
    {
      id: 'det_osgoode_cow_gates',
      buttonLabel: 'Inspect the 1867 wrought iron kissing "cow gates"',
      observation:
        'Along the southern iron fence, narrow V shaped 1867 pedestrian enclosures let one walker squeeze through at a time while blocking wandering dairy cattle from grazing the legal lawn.',
      dillonComment:
        'Law students apparently tried herding a real cow through these gates a century later just to test the legend and lost completely. Iron geometry beats bovine stubbornness every time.',
      torontoInspiration: 'Osgoode Hall 1867 Victorian cast iron kissing gates nicknamed cow gates at Queen West and University'
    },
    {
      id: 'det_osgoode_marble_floor',
      buttonLabel: 'Tap a heel on the checkerboard marble & cedar bookshelves',
      observation:
        'Black and white marble lozenges stretch beneath coffered plaster arches toward the hushed law library, where rows of leather spines smell faintly of dry cedar and quiet precision.',
      dillonComment:
        'My wet boots sound way too loud on marble this clean. Even Justice Ma’at’s ostrich feather seems to straighten up when somebody whispers in here.',
      torontoInspiration: 'Osgoode Hall Palladian interior atrium, checkerboard stone floor, and Great Library'
    },
    {
      id: 'det_osgoode_lennox_gargoyles',
      buttonLabel: 'Spot E.J. Lennox’s carved councillor gargoyles across the way',
      observation:
        'Through the east arched window, the 1899 red sandstone eaves of Old Civic Hall bristle with scowling stone grotesques modeled by architect E.J. Lennox after the city councillors he feuded with.',
      dillonComment:
        'Lennox even tucked his own carved stone likeness right beside the front entrance. Turning a budget dispute into permanent sandstone caricatures is unmatched civic comedy.',
      torontoInspiration: 'Old City Hall (1899) Richardsonian Romanesque sandstone gargoyles carved by E.J. Lennox as caricatures of city councillors'
    }
  ],

  velvet_salon: [
    {
      id: 'det_velvet_checkerboard',
      buttonLabel: 'Notice the Queen-Hex checkerboard floor tiles by the bar',
      observation:
        'Scuffed black and white checkerboard tiles peek beneath the crimson velvet runner, vibrating softly whenever a midnight rock bassline drifts down Queen-Hex West.',
      dillonComment:
        'That classic checkerboard tavern pattern belongs on Queen-Hex West like rain belongs on wool collars. Half of Canadian music folklore wore grooves straight into tiles like these.',
      torontoInspiration: 'Horseshoe Tavern on Queen Street West and its famous black and white checkerboard floor'
    },
    {
      id: 'det_velvet_rush_lane',
      buttonLabel: 'Peek out the rear window into painted Rune-Rush Lane',
      observation:
        'Just past the velvet curtains, a full kilometer of back alley brickwork glows under layers of aerosol murals, crisp stencils, and stenciled dragons shining wet in the mist.',
      dillonComment:
        'Step ten paces behind Queen-Hex West and the polite shopfronts vanish into a kilometer of spray paint and dry wit. You can almost hear a satirical television rant echoing off the dumpsters.',
      torontoInspiration: 'Graffiti Alley (Rush Lane) 1km street art corridor south of Queen Street West'
    },
    {
      id: 'det_velvet_neon_palm',
      buttonLabel: 'Catch the green glow of the Spad-Aina neon palm sign',
      observation:
        'A faint emerald and coral reflection flickers across the burgundy parlor mirror, cast from a buzzing vintage neon palm tree hanging over Spad-Aina two blocks northeast.',
      dillonComment:
        'Only a northern lake city puts a glowing neon palm tree over a slushy streetcar avenue and turns it into a landmark for blues legends and midnight walkers.',
      torontoInspiration: 'El Mocambo glowing neon palm tree sign on Spadina Avenue'
    }
  ],

  wax_foundry: [
    {
      id: 'det_wax_garden_car',
      buttonLabel: 'Look past the door at the soil packed Augur-Sta Garden Car',
      observation:
        'Parked right beside the cedar curb sits an old hatchback packed to the dashboard with dark loam, blooming marigolds, creeping thyme, and hand painted leaves across the hood.',
      dillonComment:
        'Most neighborhoods tow an idle sedan within forty eight hours. Kensing-Tome fills the passenger seat with compost and grows culinary herbs straight through the sunroof.',
      torontoInspiration: 'Kensington Market Augusta Avenue painted Garden Car filled with soil and flowers'
    },
    {
      id: 'det_wax_spice_vintage',
      buttonLabel: 'Smell smoked cheese, cardamom, and vintage wool next door',
      observation:
        'Every narrow timber storefront along the lane spills onto the sidewalk with rolling racks of plaid wool coats pressed right up against sharp cheese counters and burlap spice bins.',
      dillonComment:
        'Where else can you buy a dry tweed jacket, half a pound of aged gouda, and whole green cardamom pods without crossing a single traffic light?',
      torontoInspiration: 'Kensington Market Augusta vintage clothing racks, cheese shops, and spice alleys'
    },
    {
      id: 'det_wax_narrow_gable',
      buttonLabel: 'Trace the crooked Victorian cedar siding & copper flashing',
      observation:
        'The whole wooden shopfront leans three honest degrees toward Augur-Sta, patched with hand hammered copper flashing and tin signs bolted crookedly under a steep narrow gable.',
      dillonComment:
        'Nothing on this street meets at a ninety degree angle, and somehow every shelf still holds forty jars of beeswax without spilling a drop.',
      torontoInspiration: 'Kensington Market preserved narrow Victorian semi-detached cottages converted into eclectic storefronts'
    }
  ],

  distillery_crucible: [
    {
      id: 'det_distillery_1859_mill',
      buttonLabel: 'Touch the 1859 Good-Hermes limestone stone mill blocks',
      observation:
        'Massive quarry cut limestone blocks laid in 1859 anchor the furnace bay beneath iron tension rods and tall Victorian brick chimneys that once drove the largest distillery in the Empire.',
      dillonComment:
        'These walls were built to hold bubbling rye vats and heavy oak barrels for two hundred years. No wonder Ignis insists his furnace hearth qualifies as historic infrastructure.',
      torontoInspiration: 'Distillery District 1859 Gooderham & Worts Victorian limestone stone mill and brick complex'
    },
    {
      id: 'det_distillery_cobble_stills',
      buttonLabel: 'Examine the brick cobbles and copper swan neck alembic',
      observation:
        'Paving bricks laid in tight herringbone bands carry warm condensation past tall arched iron windows where copper still coils hiss gently into stone floor drains.',
      dillonComment:
        'Even on a freezing midnight walk, the red brick lanes out here stay two degrees warmer than the harbourfront. It feels like stepping inside an old copper lantern.',
      torontoInspiration: 'Distillery District pedestrian brick courtyards and preserved Victorian industrial stills'
    },
    {
      id: 'det_distillery_flatiron_link',
      buttonLabel: 'Spot the brass blueprint of the Good-Hermes Flatiron wedge',
      observation:
        'Pinned beside the tax ledger is an 1892 ink drawing of the slender red brick triangular headquarters downtown, complete with a scribbled note about a fluttering mural painted on its flat rear wall.',
      dillonComment:
        'Same Victorian founders who built these 1859 kilns also built the narrow red wedge downtown. They clearly liked architecture nobody could ever mistake for anyone else’s.',
      torontoInspiration: 'Gooderham & Worts connection to the 1892 Gooderham Flatiron Building and Derek Besant mural'
    }
  ],

  star_cistern: [
    {
      id: 'det_cistern_saturday_basement',
      buttonLabel: 'Peer toward the Saturday pre dawn farmers market stairs',
      observation:
        'Cool stone steps descend toward wooden stall rails that have hosted local orchard crates, root cellars, maple syrup jugs, and Saturday farmers since the early 1800s.',
      dillonComment:
        'Show up at 6 AM on a Saturday and the air smells like damp turnips, sharp cheddar, and fresh baked rye before the coffee lines even start.',
      torontoInspiration: 'St. Lawrence Market historic 1800s Saturday farmers market tradition and lower level stalls'
    },
    {
      id: 'det_cistern_peameal_line',
      buttonLabel: 'Read the chalk recipe beside the sizzling kaiser counter',
      observation:
        'Steam drifts from an old market griddle famous for cornmeal rolled peameal buns on soft kaisers with sharp yellow mustard, plus a quiet north stall grilling a smoky oat and seitan version.',
      dillonComment:
        'Everybody from out of town lines up for the classic peameal bun, and the vegetarian seitan kaiser with hot mustard lets me join the Saturday ritual with a clean conscience.',
      torontoInspiration: 'St. Lawrence Market Carousel Bakery famous peameal bacon kaiser sandwich'
    },
    {
      id: 'det_cistern_berczy_fountain',
      buttonLabel: 'Glance west toward the twenty seven dogs & one rebel cat',
      observation:
        'Through the brick arch toward Berczy-Sigil pocket park, twenty seven cast iron dogs ring a two tier fountain staring up at a golden bone while one lone cat gazes sideways at two birds.',
      dillonComment:
        'Every time I walk past those twenty seven earnest iron hounds, I check on the solitary cat first. That cat has the calmest boundaries in Old Sigil Town.',
      torontoInspiration: 'Berczy Park cast iron dog fountain by Claude Cormier with 27 dogs, golden bone, and 1 cat watching birds'
    }
  ],

  st_james_nave: [
    {
      id: 'det_stjames_1853_spire',
      buttonLabel: 'Measure the 1853 sandstone nave & 305 foot spire plaque',
      observation:
        'A worn brass tablet notes the Gothic Ohio sandstone nave opened in June 1853, and its soaring 1874 spire stood 305 feet tall as the highest landmark in the dominion for twenty five years.',
      dillonComment:
        'Three hundred five feet of carved stone spire before steel skyscrapers even existed. Standing in this nave makes a thirty two foot bass organ pipe feel completely proportionate.',
      torontoInspiration: 'Cathedral Church of St. James opening in June 1853 with Henry Langley 305-foot spire completed 1874'
    },
    {
      id: 'det_stjames_flatiron_mural',
      buttonLabel: 'Look south toward Derek Besant’s trompe-l’oeil brick mural',
      observation:
        'Down Church of Thelema toward Astral Front, the flat windowless back wall of the Good-Hermes Flatiron wedge looks exactly like a giant pinned canvas sheet billowing in lake wind.',
      dillonComment:
        'Painted flat onto brick back in 1980 and it still tricks pedestrians into checking which way the wind is blowing. Honest optical magic.',
      torontoInspiration: 'Gooderham Flatiron Building 1980 trompe-l’oeil Flatiron Mural by Derek Michael Besant'
    },
    {
      id: 'det_stjames_cloud_gardens',
      buttonLabel: 'Note the tucked away Cloud-Aethyr waterfall sketch',
      observation:
        'A small charcoal postcard pinned inside the vestibule shows a tiny glass greenhouse, a cascading rock waterfall, and a bronze monument to construction workers hidden between Bay of Binah towers.',
      dillonComment:
        'Most office commuters sprint right past Cloud-Aethyr without noticing there is a whole damp waterfall humming between two skyscrapers.',
      torontoInspiration: 'Cloud Gardens Conservatory pocket greenhouse, waterfall, and construction workers monument in the Financial District'
    }
  ],

  allan_glasshouse: [
    {
      id: 'det_allan_1910_palm_house',
      buttonLabel: 'Admire the 1910 wrought iron ribs of the central Palm House',
      observation:
        'Curved white painted cast iron arches rise into a luminous Victorian glass dome built in 1910 after fire cleared the earlier pavilion, dripping warm dew onto flagstone paths.',
      dillonComment:
        'My glasses fog solid every single time I push that iron door open. Five seconds of warm blind fog beats forty minutes of lake sleet.',
      torontoInspiration: 'Allan Gardens Conservatory 1910 wrought iron and glass central Palm House dome'
    },
    {
      id: 'det_allan_banana_hibiscus',
      buttonLabel: 'Examine the towering banana leaves & crimson hibiscus',
      observation:
        'Broad waxy banana fronds arch twenty feet overhead beside bright red hibiscus petals, trailing orchids, and old terracotta pots breathing earthy tropical steam into January air.',
      dillonComment:
        'Seeing bright red hibiscus blooming six inches away from frosted Victorian glass while wind howls down Carl-Tome feels like discovering a secret season.',
      torontoInspiration: 'Allan Gardens indoor tropical banana trees, vibrant hibiscus, palms, and winter conservatory oasis'
    },
    {
      id: 'det_allan_506_bell',
      buttonLabel: 'Listen to the 506 Carl-Tome streetcar chime outside the rail',
      observation:
        'Through steamed glass panes, the amber headlamp of an eastbound 506 streetcar glides past the black iron park fence, ringing two soft brass notes into the damp park grass.',
      dillonComment:
        'Tropical ferns inside, iron streetcar bells outside. That contrast sums up midtown Toronno better than any guidebook.',
      torontoInspiration: '506 Carlton streetcar gliding directly past Allan Gardens wrought iron perimeter fence'
    }
  ],

  casa_loma: [
    {
      id: 'det_casa_loma_tunnel',
      buttonLabel: 'Inspect the 800 foot underground brick stable tunnel',
      observation:
        'Deep beneath the sandstone terrace runs an 800 foot vaulted brick corridor Sir Henry Pellatt dug straight under Austin Terrace after city hall refused to let him close the street to his stables.',
      dillonComment:
        'When municipal bylaws tell an Edwardian financier he cannot block a public road, he just hires tunnelers to dig two hundred forty four metres under the asphalt so his boots stay dry.',
      torontoInspiration: 'Casa Loma 800-foot underground brick tunnel built by Sir Henry Pellatt under Austin Terrace to the stables'
    },
    {
      id: 'det_casa_loma_asdic',
      buttonLabel: 'Read the brass plaque on wartime sonar research in the tunnel',
      observation:
        'A discreet bronze placard tucked behind a stone arch mentions that during the Second World War, researchers quietly used the echoing underground stable vaults to test early ASDIC sonar gear.',
      dillonComment:
        'A mock medieval fortress on Daven-Port Ridge hiding marble horse stalls and top secret submarine sonar tests. Toronno history refuses to stay ordinary.',
      torontoInspiration: 'Casa Loma stables and tunnel secretly used during WWII for early ASDIC sonar research'
    },
    {
      id: 'det_casa_loma_escarpment',
      buttonLabel: 'Trace the ancient glacial shoreline from the south parapet',
      observation:
        'The sandstone bastion sits squarely on the steep ridge of old Lake Iroquois, letting lanterns on the parapet look cleanly south over downtown spires all the way to Lake Aleister.',
      dillonComment:
        'Up here on Daven-Port Ridge you can actually see why the hill drops so sharply toward Bloo-Ur. We are standing on a prehistoric beach staring down at brick chimneys.',
      torontoInspiration: 'Davenport Road glacial Lake Iroquois shoreline escarpment overlooking downtown'
    }
  ],

  rom_vault: [
    {
      id: 'det_rom_crystal_limestone',
      buttonLabel: 'Compare the jagged crystal seam against 1933 limestone owls',
      observation:
        'Cantilevered obsidian glass planes slice right against honey coloured neo-Byzantine limestone blocks carved with tiny owls, bison, and ancient scripts along the Bloo-Ur frontage.',
      dillonComment:
        'Ninety foot dinosaur ribs in one wing, 26th Dynasty Egyptian steles down the hall, and stone owls watching Bloo-Ur traffic outside. Brenda has the best night beat in town.',
      torontoInspiration: 'Royal Ontario Museum Michael Lee-Chin Crystal meeting the historic 1933 carved limestone wing'
    },
    {
      id: 'det_rom_lower_bay',
      buttonLabel: 'Feel the warm rumble from Lower Binah ghost station',
      observation:
        'Just east toward Bay of Binah, a bronze subway vent breathes stale warm air up from a tiled 1966 subway platform closed after a six month interlining trial and now used for film shoots.',
      dillonComment:
        'An entire forgotten subway station sitting right under our boots while people wait for espresso overhead. Even the city transit map keeps a secret basement.',
      torontoInspiration: 'Lower Bay 1966 ghost subway station beneath Bloor and Bay used for TTC training and film shoots'
    },
    {
      id: 'det_rom_robarts_view',
      buttonLabel: 'Spot the concrete turkey fortress silhouetted to the west',
      observation:
        'Across the misty Bloo-Ur treetops rises a fourteen storey equilateral triangle of 1973 Brutalist concrete that every local student affectionately compares to a giant stern turkey.',
      dillonComment:
        'Four million research books tucked inside a giant concrete peacock. Honestly, if my dream bookshop ever grows feathers, I will know where it got the idea.',
      torontoInspiration: 'Robarts Research Library 1973 triangular Brutalist concrete silhouette affectionately nicknamed Fort Book or the Turkey'
    }
  ],

  philosopher_cloister: [
    {
      id: 'det_cloister_taddle_creek',
      buttonLabel: 'Listen beside the ravine grate for buried Taddle Creek',
      observation:
        'The winding footpath outside follows the natural hollow carved by Taddle Creek before the city bricked the stream underground in 1884. After drizzle, hollow water still hurries below the grates.',
      dillonComment:
        'Philosophers pace up and down this grassy ravine thinking about pure form while a nineteenth century creek quietly runs straight beneath their boots.',
      torontoInspiration: 'Philosopher’s Walk footpath following the buried ravine of Taddle Creek entombed underground in 1884'
    },
    {
      id: 'det_cloister_delhi_king',
      buttonLabel: 'Look east toward the bronze horseman shipped from Delhi',
      observation:
        'Out on the Queen Pentacle oval stands a towering bronze equestrian statue of King Edward VII, sculpted for Delhi in 1922, dismantled after independence, and shipped here in the late 1960s.',
      dillonComment:
        'A massive bronze monarch packing its bags in India and sailing halfway around the globe to watch squirrels cross a Toronno park lawn.',
      torontoInspiration: 'Queen’s Park King Edward VII equestrian statue sculpted by Sir Thomas Brock for Delhi in 1922 and relocated in 1969'
    },
    {
      id: 'det_cloister_robarts_stacks',
      buttonLabel: 'Inspect a penciled call slip from the concrete turkey library',
      observation:
        'Tucked into a stone mortar crack lies a yellow library slip from the triangular 1973 concrete research tower nearby, requesting a dog eared 1920s treatise on philology and marginalia.',
      dillonComment:
        'Penciled call slips, quiet limestone arches, and wet elm leaves. If I were not busy collecting seventy eight cards, I could spend an entire winter tucked inside these cloisters.',
      torontoInspiration: 'St. George campus gothic arches and Robarts Library stacks'
    }
  ],

  miracle_chapel: [
    {
      id: 'det_chapel_gibraltar_light',
      buttonLabel: 'Look south across the black water for Gibraltar Point Light',
      observation:
        'Out past the ferry dark stands the 1808 stone lighthouse where first keeper John Paul Radelmuller was murdered in January 1815 by drunken garrison soldiers looking for bootleg beer.',
      dillonComment:
        'Two centuries later and every sailor on Lake Aleister still swears a pale wick blinks at the top of that stone tower whenever January fog rolls in.',
      torontoInspiration: 'Gibraltar Point Lighthouse (1808) on the Islands and first keeper John Paul Radelmuller ghost legend (1815)'
    },
    {
      id: 'det_chapel_ferry_bollards',
      buttonLabel: 'Check the wet iron mooring bollards & island ferry bell',
      observation:
        'Heavy cast iron bollards line the dark stone quay facing the Isles. Each slow brass bell note off the timber slip ripples across the flat water like a struck singing bowl.',
      dillonComment:
        'Standing out by the ferry bollards at midnight makes downtown skyscrapers feel miles away even though Bay of Binah is three blocks behind your coat.',
      torontoInspiration: 'Jack Layton Ferry Terminal slips and Lake Ontario harbourfront boardwalk'
    },
    {
      id: 'det_chapel_streetcar_portal',
      buttonLabel: 'Watch the Harbour-Veil streetcar emerge from its tunnel',
      observation:
        'Just north of the chapel steps, steel streetcar wheels hiss out of the submerged concrete portal, carrying warm cabin light straight onto the waterfront median.',
      dillonComment:
        'Watching a glowing streetcar surface out of the ground beside the lake always looks like a quiet little stage trick.',
      torontoInspiration: 'Queens Quay underground streetcar tunnel portal emerging onto the dedicated harbourfront median'
    }
  ],

  thelema_lodge: [
    {
      id: 'det_lodge_massey_escapes',
      buttonLabel: 'Peek east at Mas-Sey Hall’s red iron fire escapes',
      observation:
        'Across the Yonge-Aeon brick alley, crimson exterior fire escapes zig zag down the concert hall wall while a single backstage ghost light stays lit on the empty wooden stage.',
      dillonComment:
        'Every time the upstairs lodge argues over Gematria, I look out at those bright red fire escapes and imagine a lone acoustic guitar still echoing over the floorboards.',
      torontoInspiration: 'Massey Hall signature red exterior fire escapes and traditional backstage ghost light'
    },
    {
      id: 'det_lodge_lennox_faces',
      buttonLabel: 'Spot Old Civic Hall’s grumpy stone councillor gargoyles',
      observation:
        'Down Queen of Disks, sandstone corbels jut out from the 1899 clock tower bearing the furrowed brows and stiff moustaches of nineteenth century city councillors carved by an annoyed E.J. Lennox.',
      dillonComment:
        'Honestly, half the stone gargoyles across the street look calmer than the eight guys debating Liber AL behind me.',
      torontoInspiration: 'Old City Hall (1899) carved sandstone councillor caricatures by architect E.J. Lennox'
    }
  ],

  dillon_bookstore: [
    {
      id: 'det_dillon_herbalist_scent',
      buttonLabel: 'Notice the dried ginseng & star anise scent next door',
      observation:
        'Warm earthy ginger, licorice root, and dried orange peel drift through the narrow Spad-Aina floorboards from the traditional Cinnabar-Town herbal apothecary beside the shopfront.',
      dillonComment:
        'Cedar bookshelves, a brass kettle, and faint star anise floating in from the herbalist next door. I could not have scripted a better fragrance for my bookstore.',
      torontoInspiration: 'Spadina Chinatown traditional dried herbalist apothecaries along Spadina Avenue'
    },
    {
      id: 'det_dillon_neon_palm_view',
      buttonLabel: 'Check the 510 streetcar sparks & distant neon palm',
      observation:
        'Through the clean front glass, blue overhead wire sparks flash down the Spad-Aina median while far north toward Collegium a buzzing neon palm tree winks through fine mist.',
      dillonComment:
        'A warm reading lamp inside, glowing streetcar bells gliding past the glass outside. Worth every wet sock it took to get here.',
      torontoInspiration: '510 Spadina median streetcar line and El Mocambo neon palm landmark'
    }
  ],

  parlour_clinical: [
    {
      id: 'det_p_clinical_504_cups',
      buttonLabel: 'Feel the 504 streetcar rattle the chamomile saucers',
      observation:
        'Every twelve minutes a streetcar climbs Runes-Valles Ridge and sets every stoneware saucer in the bay-and-gable drawing room humming in crisp three quarter time.',
      dillonComment:
        'Dr. Addle-er insists the saucers rattle out of an inferiority complex, though I suspect it is just heavy steel bogies hitting the Queen-Hex switch outside.',
      torontoInspiration: 'Roncesvalles Victorian bay-and-gable rowhouses along the 504 King streetcar corridor'
    },
    {
      id: 'det_p_clinical_white_squirrel',
      buttonLabel: 'Spot a snow white Bell-Woods squirrel on the front sill',
      observation:
        'A bright white morph of the eastern grey squirrel sits unbothered on the damp cedar windowsill, calmly auditing a walnut shell while rain beads on the brick arch.',
      dillonComment:
        'Only down near Bell-Woods does a snow white squirrel peer straight into a Viennese drawing room like it expects a consultation.',
      torontoInspiration: 'Trinity Bellwoods Park famous white squirrels (white morph of eastern grey squirrel)'
    }
  ],

  parlour_clinic_london: [
    {
      id: 'det_p_london_black_oaks',
      buttonLabel: 'Watch rain drip from ancient High Path black oaks',
      observation:
        'Gnarled black oak boughs press close against the brownstone bay window, smelling of wet leaf mould and cold iron lanterns from the winding western park footpaths.',
      dillonComment:
        'Those black oak savannas out west feel older than the street grid itself. No wonder two London esoteric analysts picked this quiet ridge for their kettle.',
      torontoInspiration: 'High Park black oak savannah canopy and Colborne Lodge Victorian grounds'
    },
    {
      id: 'det_p_london_creek_mist',
      buttonLabel: 'Trace condensation from the buried ravine stream',
      observation:
        'Fine cool mist beads along the lower window muntins every time damp air rises out of the wooded western ravine and curls past the cedar porch.',
      dillonComment:
        'Take one slow breath through the diaphragm in here and you can smell wet oak bark clear across the consulting rug.',
      torontoInspiration: 'High Park Grenadier Pond and hidden western creek ravines'
    }
  ],

  parlour_psychical: [
    {
      id: 'det_p_psychical_ridge_fog',
      buttonLabel: 'Notice how ridge fog arrives three minutes early here',
      observation:
        'Perched along the St. Clairvoyance and Forest Seal escarpment, the front bay glass collects pale mist beads minutes before downtown towers vanish into cloud.',
      dillonComment:
        'Everard keeps timing the ridge fog with a brass pocket watch like it is a parlour spirit. Honestly, it is more punctual than most seances.',
      torontoInspiration: 'Forest Hill and St. Clair West escarpment elevation above downtown'
    },
    {
      id: 'det_p_psychical_turret_glint',
      buttonLabel: 'Spot Casa Lumina’s copper turrets through the rain',
      observation:
        'Part the teal lace curtain and the green copper turrets of Casa Lumina peek above the southern elms like an Edwardian storybook left out in the drizzle.',
      dillonComment:
        'Looking out a tea room window at a real limestone castle on a Canadian ridge never stops feeling faintly surreal.',
      torontoInspiration: 'Casa Loma verdigris copper turrets visible from the Forest Hill ridge'
    }
  ],

  parlour_prieure: [
    {
      id: 'det_p_prieure_ravine_bridge',
      buttonLabel: 'Peer at the curving Rosicrucian-Dale stone ravine bridge',
      observation:
        'Outside the cedar study, narrow paved streets bend lazily around steep pine hollows because nineteenth century surveyors gave up trying to force straight grids across the ravines.',
      dillonComment:
        'Every time somebody shouts STOP in here, I glance out at those crooked ravine roads and feel grateful the landscape still refuses to march in straight lines.',
      torontoInspiration: 'Rosedale winding streets and mossy stone ravine bridges curving over wooded valleys'
    },
    {
      id: 'det_p_prieure_brick_scent',
      buttonLabel: 'Catch the wet clay breeze rising from the Dawn Valley',
      observation:
        'Whenever wind blows north from the valley floor, a clean mineral smell of wet brick clay and wet cedar bark slips right under the brass weatherstrip.',
      dillonComment:
        'Half of old downtown Toronno was dug out of valley clay right below these pines. You can still smell the kilns whenever the mist turns damp.',
      torontoInspiration: 'Don Valley Brick Works clay quarry and wooded valley corridor beneath Rosedale'
    }
  ],

  parlour_letters: [
    {
      id: 'det_p_letters_ash_kilns',
      buttonLabel: 'Inspect the pale red Lesser-Veil clay brick hearth',
      observation:
        'The fireplace surround is built from hand pressed local Lesser-Veil clay brick stamped with a faint nineteenth century kiln mark that matches half the chimneys west of Parley-Ment.',
      dillonComment:
        'Bertrand Russell would probably approve of a solid local brick hearth, even if he still complains about the morning newspaper.',
      torontoInspiration: 'Leslieville historic Victorian brickworks and workers cottages along Queen and King East'
    },
    {
      id: 'det_p_letters_short_turn',
      buttonLabel: 'Hear the 501 eastbound manual switch click down the block',
      observation:
        'A sharp metallic clack rings out from the streetcar loop outside as a night operator steps back aboard with a wet iron switch bar tucked behind the cab seat.',
      dillonComment:
        'That iron rail clack means the eastbound 501 just turned around again. Everybody on the east side knows that sound by heart.',
      torontoInspiration: 'TTC 501 Queen East streetcar manual loop switches and short-turn traditions'
    }
  ],

  parlour_monist: [
    {
      id: 'det_p_monist_chalk_cliffs',
      buttonLabel: 'Look out at the sheer Scarab-Borough clay bluffs',
      observation:
        'Beyond the amethyst library curtains, steep pale sedimentary cliffs drop sheer toward the black lake, glowing faintly like chalk lines against the eastern fog.',
      dillonComment:
        'From out on the Bluffs you realize how huge Lake Aleister really is. Downtown shrinks into a single amber thread along the western water.',
      torontoInspiration: 'Scarborough Bluffs towering glacial lake cliffs overlooking eastern Lake Ontario'
    },
    {
      id: 'det_p_monist_foghorn',
      buttonLabel: 'Listen to the faint Gibraltar Point foghorn across the water',
      observation:
        'On windless midnight water, a single deep brass foghorn hums all the way east from the Islands, holding one steady F sharp note before fading into wave lap.',
      dillonComment:
        'Paul claims a single note across flat water proves monism. I just think it sounds like a very polite lighthouse saying goodnight.',
      torontoInspiration: 'Eastern Lake Ontario calm night acoustics carrying harbour foghorns past the Bluffs'
    }
  ],

  parlour_heteronyms: [
    {
      id: 'det_p_heteronyms_mill_weir',
      buttonLabel: 'Listen to the Umbra-Humber river weir in the mist',
      observation:
        'Through the cracked casement drifts the soft rush of dark river water spilling over old timber mill stones where western marshes meet the black harbour bay.',
      dillonComment:
        'Fernando Pessoa would have invented two more Portuguese poets just listening to that river weir under western mist.',
      torontoInspiration: 'Humber River Old Mill stone ruins and Humber Bay lakefront mist'
    },
    {
      id: 'det_p_heteronyms_range_light',
      buttonLabel: 'Watch the western pier beacon wink toward the Isles',
      observation:
        'A steady amber navigation lamp on the timber breakwater reflects in a long wavering ribbon across the black surf, answering the distant island light.',
      dillonComment:
        'Warm coffee on the saucer, cold mist on the glass, and a harbour beacon blinking slow rhythm across the bay. Not a bad corner to wait out drizzle.',
      torontoInspiration: 'Humber Bay Park waterfront piers and Lake Ontario western navigation lights'
    }
  ],

  parlour_berlin: [
    {
      id: 'det_p_berlin_viaduct_deck',
      buttonLabel: 'Spot the Bloo-Ur Viaduct’s hidden lower subway deck',
      observation:
        'Through the west window, monumental arched concrete spans leap the Dawn Ravine, famous for having a lower deck built decades ahead in 1918 specifically for a subway that arrived nearly fifty years later.',
      dillonComment:
        'Building an empty lower train deck in 1918 and waiting half a century for the subway to finally catch up is peak civic foresight.',
      torontoInspiration: 'Prince Edward Viaduct (Bloor Viaduct, 1918) built with a lower deck decades before the Bloor-Danforth subway'
    },
    {
      id: 'det_p_berlin_danforth_neon',
      buttonLabel: 'Admire the warm blue & amber Dan-Fourth taverna lamps',
      observation:
        'Across Broad-Veil, late night Hellenic bakeries and espresso bars wash the damp sidewalks in warm cobalt neon and roasted sesame steam.',
      dillonComment:
        'Cross the viaduct eastward and the espresso immediately doubles in strength while the wallpaper geometry gets twice as lively.',
      torontoInspiration: 'Greektown on the Danforth neon signs, bakeries, and late-night espresso culture east of Broadview'
    }
  ],

  book_queen: [
    {
      id: 'det_bq_rush_lane_door',
      buttonLabel: 'Open the rear fire door onto painted Rune-Rush Lane',
      observation:
        'Stacked paperbacks sit two feet from a steel rear door opening straight onto a kilometer of layered brick graffiti murals glistening under amber alley lamps.',
      dillonComment:
        'A quiet comparative mysticism shop in front, a kilometer of neon dragons in the alley behind. Queen-Hex West wears both faces effortlessly.',
      torontoInspiration: 'Queen Street West independent bookshops backing onto Graffiti Alley (Rush Lane)'
    },
    {
      id: 'det_bq_horseshoe_tile',
      buttonLabel: 'Notice the borrowed checkerboard floor square by the desk',
      observation:
        'Right beneath the register stool sits a salvaged square of black and white checkerboard tile rescued from a legendary Queen-Hex tavern remodel two blocks east.',
      dillonComment:
        'You can still see two guitar amp scuffs in the corner tile. If I ever open my own shop, I want floorboards with half this much history.',
      torontoInspiration: 'Horseshoe Tavern legendary Queen Street West checkerboard dance floor'
    }
  ],

  book_spadina: [
    {
      id: 'det_bsp_garment_beams',
      buttonLabel: 'Inspect the heavy garment loft timber ceiling beams',
      observation:
        'Thick Douglas fir joists overhead still carry cast iron pulleys once used to haul bolts of wool off Spad-Aina wagons before semiotics paperbacks moved in.',
      dillonComment:
        'Hanging structuralist monographs beneath old textile hoist hooks makes total sense on Spad-Aina. Both trades are mostly about untangling knots.',
      torontoInspiration: 'Spadina Avenue brick-and-beam garment loft architecture converted into independent shops'
    },
    {
      id: 'det_bsp_switch_box',
      buttonLabel: 'Hear the 510 streetcar clatter over the manual switch outside',
      observation:
        'Every southbound car gives a double metallic thump over the steel track frog outside the window, rattling the stack of discounted Barthes editions in crisp rhythm.',
      dillonComment:
        'When the rain freezes on that switch outside, the clerk keeps a thermos of ginger tea ready for whichever driver hops down with the iron pry bar.',
      torontoInspiration: '510 Spadina streetcar switches and TTC drivers operating manual switch irons'
    }
  ],

  book_bloor: [
    {
      id: 'det_bbl_lower_bay_vent',
      buttonLabel: 'Feel the subway draft rising from Lower Binah ghost station',
      observation:
        'A warm gust of ozone and vintage 1966 station tile air puffs softly up through the iron sidewalk grating outside whenever a training train rolls past deep beneath Bloo-Ur.',
      dillonComment:
        'A whole closed 1966 subway platform hiding under the paperback bargain bin. Toronno loves keeping its ghosts right below eye level.',
      torontoInspiration: 'Lower Bay ghost subway station (1966) located beneath Bloor Street and Bay Street'
    },
    {
      id: 'det_bbl_turkey_shadow',
      buttonLabel: 'See the triangular Brutalist concrete turkey through the glass',
      observation:
        'Down Bloo-Ur to the west, the massive 1973 triangular concrete research fortress juts above the low Victorian roofs like a giant flightless bird guarding four million call numbers.',
      dillonComment:
        'Every time a student escapes the concrete turkey for air, they wander straight into this window looking for a paperback with fewer footnotes.',
      torontoInspiration: 'Robarts Library 1973 triangular Brutalist silhouette along the Bloor corridor'
    }
  ],

  book_yonge: [
    {
      id: 'det_byo_massey_alley',
      buttonLabel: 'Spot Mas-Sey Hall’s red iron fire escapes down the lane',
      observation:
        'Step to the side window and crimson exterior iron stairs zig zag across the warm brick concert hall flank while the single backstage ghost light glows faintly behind high glass.',
      dillonComment:
        'Red iron stairs outside, out of print paperbacks inside. Yonge-Aeon still keeps a few quiet pockets if you know which doorway to duck into.',
      torontoInspiration: 'Massey Hall crimson exterior fire escapes and backstage ghost light off Yonge Street'
    },
    {
      id: 'det_byo_path_stairs',
      buttonLabel: 'Check the blue and yellow PATH compass stairwell next door',
      observation:
        'Just beside the bookshop stoop, a glazed stairwell descends into thirty kilometers of bright underground tile marked with red P south, orange A west, blue T north, and yellow H east.',
      dillonComment:
        'The clerk keeps a hand drawn map behind the counter specifically for drenched readers who tried taking the PATH from Astral Front and emerged here by mistake.',
      torontoInspiration: 'The PATH 30km underground pedestrian network and four color compass signage'
    }
  ],

  book_kensington: [
    {
      id: 'det_bke_garden_car',
      buttonLabel: 'Wave at the blooming Augur-Sta Garden Car across the curb',
      observation:
        'Through a pyramid of wax dripped grimoires sits a parked sedan overflowing with marigolds, chives, and hand painted vine scrollwork right on Augur-Sta Avenue.',
      dillonComment:
        'I love a neighbourhood where the local flower bed has four bald tires and a rusted bumper.',
      torontoInspiration: 'Kensington Market Augusta Avenue soil-filled painted Garden Car'
    },
    {
      id: 'det_bke_cheese_racks',
      buttonLabel: 'Trace the crooked ladder leaning toward spice & vintage stalls',
      observation:
        'The wooden rolling book ladder drifts gently downhill whenever nobody holds the rail, matching the lively tilt of vintage wool racks and cheese awnings lining the alley.',
      dillonComment:
        'Even gravity feels mildly bohemian in Kensing-Tome. Hold onto the shelf with one hand and your tea with the other.',
      torontoInspiration: 'Kensington Market eclectic narrow streets, vintage racks, and cheese and spice alleys'
    }
  ],

  book_stlawrence: [
    {
      id: 'det_bst_flatiron_wall',
      buttonLabel: 'Admire Derek Besant’s fluttering brick mural down the block',
      observation:
        'Pinned by the register is a crisp 1980 postcard of the nearby Good-Hermes Flatiron back wall, where painted folds and shadows make flat masonry ripple like linen in wind.',
      dillonComment:
        'A whole flat brick wall pretending to flutter like a loose manuscript page. No wonder the theology clerks here keep a postcard of it on display.',
      torontoInspiration: 'Gooderham Flatiron Building 1980 trompe-l’oeil Flatiron Mural by Derek Michael Besant'
    },
    {
      id: 'det_bst_berczy_cat',
      buttonLabel: 'Spot the lone bronze cat from Berczy-Sigil pocket park',
      observation:
        'Walk half a block west from the shop stoop and the cast iron dog fountain gleams wet in mist: twenty seven dogs staring at one golden bone, and one calm cat studying two birds.',
      dillonComment:
        'That lone bronze cat ignoring the golden bone has the exact energy of a secondhand reader ignoring the bestseller table to browse the back shelf.',
      torontoInspiration: 'Berczy Park dog fountain (27 cast iron dogs gazing at a bone and 1 lone cat watching birds)'
    }
  ],

  book_harbour: [
    {
      id: 'det_bha_gibraltar_chart',
      buttonLabel: 'Read the framed 1808 Gibraltar Point Lighthouse chart',
      observation:
        'Above the maritime almanac shelf hangs an 1808 harbour sounding map marking the stone lighthouse across the water and a penciled margin note about keeper J.P. Radelmuller’s 1815 ghost.',
      dillonComment:
        'Every time a lake gust rattles the brass bell on this shop door, the clerk nods toward the Isles and mutters that Radelmuller is checking the oil.',
      torontoInspiration: '1808 Gibraltar Point Lighthouse on the Islands and keeper John Paul Radelmuller ghost lore'
    },
    {
      id: 'det_bha_union_vault',
      buttonLabel: 'Inspect a terracotta tile fragment from the 1927 Great Hall',
      observation:
        'Holding down a stack of Qabalistic tables sits a genuine herringbone Guastavino terracotta tile stamped 1927, rescued from a restoration crate over at Unio Mystica.',
      dillonComment:
        'Solid fired clay that held up an entire railway cathedral ceiling for a century, now moonlighting as the classiest paperweight on Queen’s Key.',
      torontoInspiration: 'Union Station 1927 Great Hall Guastavino herringbone terracotta vault tiles'
    }
  ],

  book_uoft: [
    {
      id: 'det_buo_taddle_creek',
      buttonLabel: 'Check the 1884 survey map of buried Taddle Creek',
      observation:
        'Framed beside the philology shelves hangs an 1884 ravine map showing Taddle Creek curving brightly through college lawns just before the city sealed it underground.',
      dillonComment:
        'Knowing a forgotten creek still flows beneath Philosopher’s Walk makes every midnight footnote feel slightly less dry.',
      torontoInspiration: 'Philosopher’s Walk buried Taddle Creek entombed underground in 1884'
    },
    {
      id: 'det_buo_delhi_statue',
      buttonLabel: 'Read the clipping on King Edward VII’s voyage from Delhi',
      observation:
        'Taped inside the front glass is a faded late 1960s newspaper photo of a giant bronze equestrian statue arriving by freighter from Delhi to settle quietly in Queen’s Pentacle Park.',
      dillonComment:
        'Shipping a massive bronze king across two oceans and dropping him among oak squirrels has the exact weird charm I love about Toronno.',
      torontoInspiration: 'Queen’s Park King Edward VII equestrian bronze moved from Delhi in the late 1960s'
    }
  ],

  prod_kensington: [
    {
      id: 'det_pk_garden_car_herbs',
      buttonLabel: 'Peek at the thyme sprouting from the Augur-Sta Garden Car',
      observation:
        'Just beyond the biodynamic kale crates sits the painted Garden Car packed with dark soil, where fresh thyme and marigolds push cheerfully out of the open front window.',
      dillonComment:
        'At least the herbs growing out of that parked car on Augur-Sta do not cost twenty nine dollars a sprig.',
      torontoInspiration: 'Kensington Market Augusta Avenue painted Garden Car overflowing with live plants'
    },
    {
      id: 'det_pk_chinatown_crates',
      buttonLabel: 'Compare prices with Cinnabar-Town sidewalk dragon fruit',
      observation:
        'Half a block east toward Spad-Aina, open air fruit stands spill bright pink dragon fruit, lychee cartons, and hefty bundles of bok choy right onto the narrow sidewalk.',
      dillonComment:
        'Walk two hundred feet east from twenty nine dollar lunar kale and you can buy a whole week of crisp bok choy and ginger for four bucks.',
      torontoInspiration: 'Spadina Chinatown open-air sidewalk produce markets displaying dragon fruit, lychee, and bok choy'
    }
  ],

  prod_queen: [
    {
      id: 'det_pq_white_squirrel',
      buttonLabel: 'Spot the Bell-Woods white squirrel eyeing the walnut bin',
      observation:
        'Pressed right against the lower shop glass, a plump snow white squirrel from neighbouring Bell-Woods Park stares intently at the organic walnut jar with total royal entitlement.',
      dillonComment:
        'Even the local white squirrels know which grocer stocks the fancy nuts. Give him one unsalted half and he might let me cross the park in peace.',
      torontoInspiration: 'Trinity Bellwoods Park famous white squirrels near Queen Street West'
    },
    {
      id: 'det_pq_garrison_cellar',
      buttonLabel: 'Feel the cool Garrison Creek dampness under the root cellar',
      observation:
        'Lift the cellar hatch and cool earthy air rises from the buried valley of Garrison Creek flowing silently beneath the Bell-Woods hollow and Queen-Hex floorboards.',
      dillonComment:
        'Turns out buried creeks make a genuinely natural root cellar for heirloom beets, even if the price tag still hurts my wallet.',
      torontoInspiration: 'Buried Garrison Creek running beneath Trinity Bellwoods Park and Queen Street West'
    }
  ],

  prod_yorkville: [
    {
      id: 'det_py_lower_bay_draft',
      buttonLabel: 'Hear the brass almond scoop rattle over Lower Binah',
      observation:
        'A subtle floor tremor hums beneath the activated almond jars whenever a TTC training train glides through the abandoned 1966 Lower Binah platform directly below Bloo-Ur.',
      dillonComment:
        'Twenty dollar almonds vibrating gently above a 1966 ghost subway station. Yod-Ville luxury meets subterranean transit history.',
      torontoInspiration: 'Lower Bay 1966 ghost subway station directly beneath Bloor and Bay'
    },
    {
      id: 'det_py_cloud_gardens_card',
      buttonLabel: 'Inspect the Bay of Binah Cloud-Aethyr greenhouse postcard',
      observation:
        'Pinned to the corkboard is a misty photo of the hidden Cloud-Aethyr pocket conservatory and waterfall wedged quietly between Bay of Binah glass towers down the line.',
      dillonComment:
        'Free waterfall mist down on Bay of Binah beats paying eighteen dollars for a tiny bottle of artisanal spring mist up here.',
      torontoInspiration: 'Cloud Gardens Conservatory pocket greenhouse and waterfall in downtown Bay Street corridor'
    }
  ],

  prod_stlawrence: [
    {
      id: 'det_psl_farmers_basement',
      buttonLabel: 'Browse the Saturday farmers basement orchard crates',
      observation:
        'Wooden apple crates, purple turnips, and glass maple syrup jugs stack neatly beneath thick brick piers continuing a Saturday farmers tradition going back over two centuries.',
      dillonComment:
        'Real frost sweetened parsnips and crisp orchard apples at honest Saturday prices. Coalbucket would actually smile in here.',
      torontoInspiration: 'St. Lawrence Market Saturday farmers market tradition and historic lower level produce stalls'
    },
    {
      id: 'det_psl_carousel_steam',
      buttonLabel: 'Smell warm kaiser buns & sharp mustard drifting upstairs',
      observation:
        'A lively Saturday queue curves past the root stalls as the upstairs bakery turns out hot kaiser rolls smeared with sharp yellow mustard alongside sizzling market griddles.',
      dillonComment:
        'Nothing wakes up a damp Toronno morning faster than warm crust, sharp mustard, and a canvas bag full of crisp heritage carrots.',
      torontoInspiration: 'St. Lawrence Market Carousel Bakery kaiser buns and bustling Saturday morning crowd'
    }
  ],

  prod_liber_al: [
    {
      id: 'det_pla_chalkboard_93',
      buttonLabel: 'Read the anti-capitalist kohlrabi chalkboard',
      observation:
        'A crooked slate chalkboard beside the brass misting nozzle reads "93. Love is the law, love under heirloom soil. Absolutely zero fast food, and please do not ask why kohlrabi costs twenty-six dollars."',
      dillonComment:
        'Only at the far northeastern bluffs of Toronno would someone invoke the Law of Thelema to justify twenty-six-dollar kohlrabi.',
      torontoInspiration: 'Outer east end Scarborough Bluffs roadside organic farmstand meets esoteric Toronno indie grocer'
    },
    {
      id: 'det_pla_bluffs_breeze',
      buttonLabel: 'Check the misted bok choy crates by the bluffs window',
      observation:
        'Cold lake wind rattles the cedar awning while tiny beads of water glisten across outrageously fresh bok choy, purple radishes, and wild dill tied with hemp twine.',
      dillonComment:
        'The clerk glared at me like a disappointed revolutionary, yet these really are the crispest greens east of the viaduct.',
      torontoInspiration: 'East end Toronno neighbourhood organic market along Kingston Road and the Bluffs'
    }
  ]
};

export function getDowntownDetailsForPlace(placeId: string): DowntownMicroDetail[] {
  return DOWNTOWN_PLACE_MICRO_DETAILS[placeId] ?? [];
}
