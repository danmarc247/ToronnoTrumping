type Volume = { id: string; title: string; author: string; subtitle: string; marginNote: string };

// The marginalia are written per volume, including the private manuscripts and rare folios.
export function readingThought(book: Volume, reading: number, own: boolean): string {
  const title = '“' + book.title + '”';
  const subject = book.subtitle.trim();
  const by = own ? 'I' : book.author;
  const lines = own ? [
    `I wrote ${title}. I ought to be able to explain it. Give me a moment. Perhaps a longer moment.`,
    `${title}. I remember where I was sitting when I wrote that. I’d quite like to meet the fellow who finished it.`,
    `What nerve I had, putting “${subject}” under ${title}. What evidence did I have? Where did I put it?`,
    `I opened ${title} to correct a comma and missed my stop again. There’s something in it yet.`
  ] : [
    `${title}. If ${by} had to prove just one of those claims, which one would survive breakfast?`,
    `“${subject}” … I only meant to skim ${title}. Now I want the books in the footnotes too.`,
    `I believe every word of ${title} while it’s open. Why does that stop the instant I close it?`,
    `${title}. I’d gladly give up half my lunch break to ask ${by} how that idea first came about.`,
    `I wrote this beside ${title} — “${book.marginNote}” Was I reading carefully or just looking for agreement?`,
    `${title} deserves another reading. This time I’ll try to catch the exact line where ${by} won me over.`,
    `“${subject}”. A fine thing to know at midnight. What use will ${title} be at the sewing machine tomorrow?`,
    `I can lend almost anything, but ${title} stays with me. I’m still having a very good argument with ${by}.`
  ];
  let seed = 0;
  for (const c of book.id) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  return lines[(seed + reading) % lines.length];
}
