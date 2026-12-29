// Proves that the built pages hold every word of the homilies, in order and unchanged.
// It reads the markdown by itself, without the parser that built the pages.
//   node check.mjs            → stops with an error if anything differs
//   node check.mjs --warn     → only says so (used on Netlify, so a new homily always appears)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const folder = resolve(here, process.env.HOMILIES_DIR || JSON.parse(readFileSync(join(here, 'site.json'), 'utf8')).homilies);
const bare = (s) => s.normalize('NFC').replace(/[\s*_`#>|\\-]+/g, ''); // spaces and markdown's own signs

const files = readdirSync(folder).filter((f) => /^\d{4}-\d{2}-\d{2}.*\.md$/.test(f));
const read = (f) => readFileSync(join(folder, f), 'utf8').replace(/\r\n/g, '\n').replace(/^\uFEFF?---\n[\s\S]*?\n---\n/, '');
const title = Object.fromEntries(files.map((f) => [f.slice(0, -3), (read(f).match(/^\s*# +(.+)/) || [])[1]]));

let bad = 0, letters = 0, seen = 0;
for (const f of files) {
  if (/^---\n(?:[^\n]*\n)*?status:\s*draft\s*\n/.test(readFileSync(join(folder, f), 'utf8'))) continue;
  const stem = f.slice(0, -3), y = f.slice(0, 4);
  const page = [`${y}/${stem.slice(11)}`, `${y}/${stem.slice(5)}`].map((p) => join(here, 'dist', p, 'index.html'))
    .find((p) => existsSync(p) && readFileSync(p, 'utf8').includes(`datetime="${f.slice(0, 10)}"`));
  const want = bare(read(f)
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => b || title[a.split('/').pop()] || a) // the site shows the title
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\d+[.)] /gm, '')); // a list's numbers are drawn by the browser
  const got = page ? bare([...readFileSync(page, 'utf8').matchAll(/<!--words-->([\s\S]*?)<!--\/words-->/g)].map((m) => m[1]).join('')
    .replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')) : '';
  seen++;
  letters += want.length;
  if (want === got) continue;
  bad++;
  let i = 0;
  while (want[i] === got[i]) i++;
  console.log(`DIFFERENT ${f}\n  file: ${want.slice(Math.max(0, i - 30), i + 50)}\n  page: ${got.slice(Math.max(0, i - 30), i + 50)}`);
}
console.log(bad ? `${bad} of ${seen} homilies differ from their files` : `All ${seen} homilies match their files, ${letters} characters compared`);
if (bad && !process.argv.includes('--warn')) process.exit(1);
