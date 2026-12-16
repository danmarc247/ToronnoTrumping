// Run after npm run build. Count text present in the shipped JS, without comments,
// identifiers, tests, dead modules, HTML attributes or repeated copies of a string.
import { readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';

const terms = ['Crowley', 'Aleister Crowley', 'The Beast', 'Uncle Al', '777', '666', '93',
  'Thelema', 'Thelemic', 'Magick', 'True Will', 'Love under will', 'Do what thou wilt',
  'Liber AL', 'The Book of the Law', 'Thoth', 'Tarot', 'Qabalah', 'Nuit', 'Hadit',
  'Ra-Hoor-Khuit', 'Aiwass', 'Agape', 'Holy Guardian Angel', 'Hypnotism', 'Hypnosis'];
const passages = new Set();
for (const file of readdirSync('dist/assets').sort()) {
  if (!file.endsWith('.js') || file.startsWith('three-')) continue;
  const source = ts.createSourceFile(file,readFileSync('dist/assets/'+file,'utf8'),ts.ScriptTarget.Latest);
  function visit(node) {
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      const s = node.text.replace(/<\/?[a-z][^>]*>/gi,' ').replace(/https?:\/\/\S+/g,' ')
        .replace(/\s+/g,' ').trim();
      if (s && !/^(?:\.\/|\/|[\w-]+\/|[\w-]*[_-][\w-]*$)/.test(s)) passages.add(s);
    }
    ts.forEachChild(node,visit);
  }
  visit(source);
}
console.log('Term\tMentions\tDistinct text fragments');
for (const term of terms) {
  const pattern = new RegExp('(?<![\\p{L}\\p{N}_])'+term+'(?![\\p{L}\\p{N}_])','giu');
  let hits=0, lines=0;
  for (const passage of passages) {
    const count = passage.match(pattern)?.length;
    if (count) { hits+=count; lines++; }
  }
  console.log([term,hits,lines].join('\t'));
}
