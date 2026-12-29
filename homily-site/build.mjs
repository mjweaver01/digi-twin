// Builds the reading site from the markdown files in ../Homilies. Nothing here names a homily:
// add a file to that folder and it gets a page, a pane in the window and a line in the list.
//   node build.mjs                 → dist/
//   node build.mjs --single a.html → one file holding every page, for a private preview
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from './vendor/marked.esm.js';
import { season, names } from './season.mjs';
import { roseWindow } from './window.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const site = JSON.parse(readFileSync(join(here, 'site.json'), 'utf8'));
const folder = resolve(here, process.env.HOMILIES_DIR || site.homilies);
const single = process.argv.includes('--single') && process.argv[process.argv.indexOf('--single') + 1];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const longDate = (d) => { const [y, m, n] = d.split('-').map(Number); return `${MONTHS[m - 1]} ${n}, ${y}`; };

/* ---------- read the homilies ---------- */

function parse(file) {
  const stem = file.replace(/\.md$/, '');
  let text = readFileSync(join(folder, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const meta = {};
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    for (const line of fm[1].split('\n')) {
      const m = line.match(/^([\w-]+):\s*(.*?)\s*$/);
      if (m) meta[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2');
    }
    text = text.slice(fm[0].length);
  }
  const date = (stem.match(/^\d{4}-\d{2}-\d{2}/) || [])[0];
  if (!date || Number.isNaN(Date.parse(date)) || meta.status === 'draft') return null;
  let title = stem.slice(11).replace(/-/g, ' ');
  const h1 = text.match(/^\s*# +(.+?)\s*\n/);
  if (h1) { title = h1[1]; text = text.slice(h1[0].length); }
  const cut = title.search(/: /);
  return {
    stem, date, season: season(date), body: text, title,
    main: cut > 0 ? title.slice(0, cut) : title, sub: cut > 0 ? title.slice(cut + 2) : '',
    slug: `${date.slice(0, 4)}/${stem.slice(11) || stem}`,
    minutes: Math.max(1, Math.round(text.split(/\s+/).length / 220)),
  };
}

const homilies = readdirSync(folder).filter((n) => n.endsWith('.md')).sort().map(parse).filter(Boolean);
if (!homilies.length) throw new Error(`No homilies found in ${folder}`);
const byStem = new Map(homilies.map((h) => [h.stem, h]));
const taken = new Set();
for (const h of homilies) { // two with the same name in one year: the later one keeps its whole date
  if (taken.has(h.slug)) h.slug = `${h.date.slice(0, 4)}/${h.stem.slice(5)}`;
  taken.add(h.slug);
}

/* ---------- addresses: folders on the site, #names in the one-file preview ---------- */

let up = '';
const link = (h) => (single ? `#${h.slug.replace('/', '-')}` : `${up}${h.slug}/`);
const home = () => (single ? '#all' : up || './');

/* ---------- markdown ---------- */

const marked = new Marked({
  gfm: true,
  extensions: [{ // Obsidian links: [[file]] or [[file|words]]
    name: 'wikilink', level: 'inline',
    start: (s) => s.indexOf('[['),
    tokenizer(s) {
      const m = s.match(/^\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/);
      return m && { type: 'wikilink', raw: m[0], stem: m[1].trim().split('/').pop(), words: m[2] };
    },
    renderer(t) {
      const to = byStem.get(t.stem);
      return to ? `<a href="${link(to)}">${esc(t.words || to.title)}</a>` : esc(t.words || t.stem);
    },
  }],
});

const HEBREW = /[\u0590-\u05FF]+(?:\s+[\u0590-\u05FF]+)*/g;
const polish = (html) => html.replace(/>[^<]+/g, (t) => t.replace(HEBREW, '<span lang="he" dir="rtl">$&</span>'));
const render = (tokens, links) => polish(marked.parser(Object.assign(tokens, { links })));

function words(h) {
  const tokens = marked.lexer(h.body), { links } = tokens;
  let end = tokens.length;
  for (let i = tokens.length - 1; i >= 0; i--) { // the notes start at the last rule
    if (tokens[i].type !== 'hr') continue;
    if (tokens.slice(i).some((t) => /^\*\*Scripture|^\*Source:/.test(t.raw))) end = i;
    break;
  }
  const body = tokens.slice(0, end), notes = tokens.slice(end + 1);
  const first = body.find((t) => t.type !== 'space');
  let epigraph = '';
  if (first?.type === 'paragraph' && /^\*[^*]+\*(\s*(—|\().{1,80})?$/s.test(first.raw.trim())) {
    epigraph = render([body.splice(body.indexOf(first), 1)[0]], links).replace('<p>', '<p class="epigraph">')
      .replace(/((?:—|\()[^<]{1,28})<\/p>/, '<span class="ref">$1</span></p>');
  }
  let source = render(notes, links).replace('<p><em>Source:', '<p class="source"><em>Source:')
    .replace(/<p>(<strong>Related)/, '<p class="related">$1');
  const plain = body.find((t) => t.type === 'paragraph');
  h.about = (plain ? marked.parser([plain]).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : h.title);
  if (h.about.length > 200) h.about = `${h.about.slice(0, 200).replace(/\s+\S*$/, '')} …`;
  return { epigraph, body: render(body, links), source };
}

/* ---------- pages ---------- */

const heading = (h) => `<span class="t">${esc(h.main)}${h.sub ? `<span class="colon">: </span></span><span class="s">${esc(h.sub)}</span>` : '</span>'}`;

function listPage() {
  const groups = [];
  for (const h of [...homilies].reverse()) {
    const y = Number(h.date.slice(0, 4));
    const key = `${h.season}${h.season === 'christmas' && h.date.slice(5, 7) === '01' ? y - 1 : y}`;
    if (groups.at(-1)?.key !== key) groups.push({ key, season: h.season, items: [] });
    groups.at(-1).items.push(h);
  }
  const span = (items) => {
    const m = [...new Set(items.map((h) => h.date.slice(0, 7)))].reverse()
      .map((d) => [MONTHS[d.slice(5) - 1], d.slice(0, 4)]);
    const [a, b] = [m[0], m.at(-1)];
    if (m.length === 1) return a.join(' ');
    return a[1] === b[1] ? `${a[0]} to ${b[0]} ${b[1]}` : `${a.join(' ')} to ${b.join(' ')}`;
  };
  const newest = homilies.at(-1);
  return `<header class="hero"><div class="in"><div class="say"><h1>${esc(site.title)}</h1>
<p class="new"><span>Newest</span><a href="${link(newest)}">${esc(newest.main)}</a></p></div>
<figure>${roseWindow(homilies, { href: link })}<figcaption>${homilies.length} homilies, a pane for each, in the color of its season</figcaption></figure></div></header>
<main class="list">${groups.map((g) => `<section class="${g.season}"><header><h2>${names[g.season]}</h2><p>${span(g.items)}</p></header>
<ol>${g.items.map((h) => `<li><a href="${link(h)}">${heading(h)}<small><time datetime="${h.date}">${longDate(h.date).replace(/, \d+$/, '')}</time> · ${h.minutes} min</small></a></li>`).join('\n')}</ol></section>`).join('\n')}</main>`;
}

function homilyPage(h, i) {
  const { epigraph, body, source } = words(h);
  const [prev, next] = [homilies[i - 1], homilies[i + 1]];
  const more = site.companions?.[h.stem];
  const step = (to, word, cls) => (to ? `<a class="${cls}" href="${link(to)}"><small>${word}</small><span>${esc(to.main)}</span></a>` : '');
  return `<div class="page ${h.season}"><div class="bar" aria-hidden="true"></div><header class="top"><div class="in"><a class="back" href="${home()}">${roseWindow(homilies, { only: h.stem })}<span>All homilies</span></a>
<!--words--><h1>${heading(h)}</h1><!--/words-->
<p class="when">${names[h.season]} · <time datetime="${h.date}">${longDate(h.date)}</time> · ${h.minutes} min</p></div></header>
<main><article><!--words-->${epigraph}${body}<!--/words--></article>
${more ? `<p class="more"><a href="${esc(more.url)}">${esc(more.text)}</a></p>` : ''}
${source ? `<footer class="notes"><!--words-->${source}<!--/words--></footer>` : ''}</main>
<nav class="steps" aria-label="More homilies">${step(next, 'Next', 'next')}${step(prev, 'Before this', 'prev')}</nav></div>`;
}

/* ---------- write ---------- */

let css = readFileSync(join(here, 'style.css'), 'utf8');
const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><circle r="50" fill="#241737"/><path d="M-6-36H6V-13H25V-1H6V36H-6V-1H-25V-13H-6Z" fill="#ffdf8a"/></svg>')}`;
const base = (process.env.URL || '').replace(/\/$/, '');

const shell = (title, about, path, inside) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(about)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}"><meta property="og:type" content="${path ? 'article' : 'website'}">
${base ? `<link rel="canonical" href="${base}/${path}"><meta property="og:url" content="${base}/${path}">\n` : ''}<meta name="theme-color" content="#241737"><link rel="icon" href="${icon}">
<link rel="preload" href="${up}fonts/alegreya-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css"></head>
<body>${inside}</body></html>
`;
const intro = `${homilies.length} homilies, from ${longDate(homilies[0].date)} to ${longDate(homilies.at(-1).date)}.`;

if (single) {
  css = css.replace(/url\((fonts\/[^)]+)\)/g, (_, p) => `url(data:font/woff2;base64,${readFileSync(join(here, p)).toString('base64')})`);
  const dark = css.match(/prefers-color-scheme:dark\)\{:root\{([\s\S]*?)\}\}/)[1], light = css.match(/\n:root\{([\s\S]*?)\n\}/)[1];
  css += `\n:root[data-theme=light]{${light}}\n:root[data-theme=dark]{${dark}}`; // the preview's own light and dark switch
  const pages = [`<div class="view" id="all">${listPage()}</div>`,
    ...homilies.map((h, i) => `<div class="view" id="${link(h).slice(1)}" data-title="${esc(h.main)}" hidden>${homilyPage(h, i)}</div>`)];
  writeFileSync(single, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Homilies reading site</title>
<meta name="claude:search" content="A reading site for a collection of Christian homilies. A stained glass rose window with one pane for each homily opens the page, above a list grouped by season of the church year; each homily has its own long-form reading page with scripture and sources. Also a sermon library or devotional reader.">
<style>${css}</style></head><body>${pages.join('\n')}
<script>{const views=[...document.querySelectorAll('.view')];const show=()=>{const id=location.hash.slice(1)||'all';const on=views.find(v=>v.id===id)||views[0];for(const v of views)v.hidden=v!==on;scrollTo(0,0)};addEventListener('hashchange',show);show()}</script></body></html>
`);
  console.log(`Preview of ${homilies.length} homilies in ${single}`);
} else {
  const dist = join(here, 'dist');
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  cpSync(join(here, 'fonts'), join(dist, 'fonts'), { recursive: true });
  writeFileSync(join(dist, 'style.css'), css);
  writeFileSync(join(dist, 'index.html'), shell(site.title, intro, '', listPage()));
  up = '../../';
  homilies.forEach((h, i) => {
    mkdirSync(join(dist, h.slug), { recursive: true });
    const inside = homilyPage(h, i);
    writeFileSync(join(dist, h.slug, 'index.html'), shell(h.title, h.about, `${h.slug}/`, inside));
  });
  up = '/';
  writeFileSync(join(dist, '404.html'), shell('Page not found', 'This page is not here.', '404.html',
    `<div class="page lost"><header class="top"><div class="in"><h1>This page is not here</h1><p class="when"><a href="/">See all the homilies</a></p></div></header></div>`));
  console.log(`Built ${homilies.length} homilies`);
}
