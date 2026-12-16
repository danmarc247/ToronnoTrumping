import {expect, it} from 'vitest';
import {readingNotes} from '../src/data/readingNotes';
import {DILLON_SELF_BOOK_BY_ID} from '../src/data/dillonSelfBooks';
import {CROWLEY_HYPNOTIST_THOUGHTS} from '../src/data/crowleyHypnotistLoop';

it('keeps each essay reflection in its assigned manuscript', () => {
  expect(new Set(readingNotes.map(n=>n.post)).size).toBe(30);
  for(const {book,thought} of readingNotes)
    expect(DILLON_SELF_BOOK_BY_ID.get(book)?.introText).toContain(thought);
});

it('preserves the hypnosis notebook rotation and distinguishes an attempt from success', () => {
  expect(new Set(CROWLEY_HYPNOTIST_THOUGHTS).size).toBe(76);
  const text=CROWLEY_HYPNOTIST_THOUGHTS.join(' ');
  expect(text).toContain('Chabrier went on to thirty');
  expect(text).toContain('The Tarot. Seventy-eight');
  expect(text).not.toMatch(/Zener|will under love|whether Crowley was a hypnotist/i);
});
