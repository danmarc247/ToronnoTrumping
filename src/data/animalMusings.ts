// Take an existing walking-thought slot occasionally. No separate timer
// and no saved counters, so old saves use their current card progress.
export const animalThoughtGap = (cards:number) => cards>=48 ? 8 : cards>=22 ? 10 : cards>=8 ? 12 : 15;

export const animalMusings = [
  'A crow once brought me a button. I still have the coat it came off. That’s the part that worries me.',
  'How does a black cat find the one warm brick in all of Toronno? I’ve lived here for years and I’m still looking.',
  'I left six inches of blue silk on the cutting table. Somewhere a mouse is going to bed in very good sheets.',
  'When the gulls turn over Lake Aleister, the whole flock flashes white at once. I keep waiting to hear the shutters click.',
  'A crow knows me in my Sunday coat. Half the people I work with don’t.',
  'I measured a sleeping cat once. By the time I’d cut the lining he was twice as long.',
  'A mouse can get under the door of the finest house on this street. I need an appointment and a clean collar.',
  'One gull rode the ferry all the way across on the rail. Imagine having wings and taking the afternoon off.',
  'The crows take turns keeping watch. I wish we’d thought of that before the foreman caught us asleep.',
  'That little black cat at the bookshop sits on the expensive editions. She has a very good eye for calfskin.',
  'The mice have made a path through my patterns. Every sleeve in the autumn collection will have a little scallop.',
  'I prefer a crow for company. For sheer pleasure, though, I’d like to be a gull for the length of one good gust.',
  'I saw a crow drop a walnut on the streetcar line. He waited for the 501 like the rest of us.',
  'All night the cats sit with their paws tucked away. Where do they put the elbows?',
  'If I ever meet the mouse who took my thimble, I’ll ask how he got it up the stairs.',
  'There’s a gull out there arguing with his own echo under the pier. I think the echo’s winning.',
  'A crow’s coat goes violet at the shoulder when it rains. I’ve ruined yards of satin trying to get that right.',
  'The cat outside the cinema leaves before the credits. Same time every night, whatever the film.',
  'A mouse stopped in the doorway and washed both ears. Even in a hurry, a few standards.',
  'I once watched a gull fly backwards over Lake Aleister for a full minute. He looked quite resigned to it.',
  'The crows remembered where I buried the spare key. We’re all keeping a rather delicate silence about that.',
  'I envy the cats their hours. They come in when they please and leave when the chair cools.',
  'One of the mice has been stealing chalk. I found a tiny white trail that ended, rather neatly, at the cheese.',
  'A gull can leave Toronno whenever he likes. I wonder what it is he comes back for.'
] as const;
