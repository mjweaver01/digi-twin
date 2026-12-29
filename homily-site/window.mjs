// The rose window: one pane for each homily, every line of lead leading back to the cross.
import { glass } from './season.mjs';

const f = (n) => n.toFixed(1).replace(/\.0$/, '');
const at = (r, a) => `${f(r * Math.sin(a))} ${f(-r * Math.cos(a))}`;
const seed = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

function rings(n) {
  const k = n <= 9 ? 1 : n <= 34 ? 2 : n <= 75 ? 3 : 4;
  const total = (k * (k + 1)) / 2 + k * 0.5;
  const out = [];
  let left = n;
  for (let i = 1; i <= k; i++) {
    const c = i === k ? left : Math.round((n * (i + 0.5)) / total);
    out.push(c);
    left -= c;
  }
  return out;
}

// A pane with straight sides and a pointed-round head, like the light of a rose window.
function pane(r0, r1, a, w, gap) {
  const s = r0 + (r1 - r0) * 0.6;
  const i = w / 2 - gap / r0, o = w / 2 - gap / s;
  return `M${at(r0, a - i)}A${f(r0)} ${f(r0)} 0 0 1 ${at(r0, a + i)}L${at(s, a + o)}` +
    `Q${at(r1 * 0.985, a + o * 0.92)} ${at(r1, a)}Q${at(r1 * 0.985, a - o * 0.92)} ${at(s, a - o)}Z`;
}

export function roseWindow(homilies, { href, only, id = 'w' } = {}) {
  const small = only !== undefined;
  const counts = rings(homilies.length);
  const inner = 50, outer = 193, depth = (outer - inner) / counts.length;
  let panes = '', dots = '', n = 0;
  counts.forEach((c, ring) => {
    const r0 = inner + ring * depth + 3, r1 = inner + (ring + 1) * depth - 2;
    const w = (2 * Math.PI) / c, turn = ring % 2 ? w / 2 : 0;
    for (let j = 0; j < c; j++, n++) {
      const h = homilies[n], a = j * w + turn, [deep, mid, pale] = glass[h.season];
      const lit = !small || h.stem === only;
      if (small) {
        panes += `<path d="${pane(r0, r1, a, w, 1.6)}" fill="${lit ? mid : '#4b3d63'}"/>`;
        continue;
      }
      const v = seed(h.stem), rm = r0 + (r1 - r0) * 0.55, half = Math.min(w * rm * 0.3, depth * 0.24);
      const flip = v % 2;
      const x = `<path d="${pane(r0, r1, a, w, 1.8)}" fill="${flip ? deep : mid}"/>` +
        `<path d="${pane(r0 + 5, r1 - depth * 0.13, a, w * 0.66, 1.8)}" fill="${flip ? mid : deep}"/>` +
        `<circle cx="${at(rm, a).replace(' ', '" cy="')}" r="${f(half)}" fill="${pale}"/>` +
        (v % 3 === 0
          ? `<circle cx="${at(rm, a).replace(' ', '" cy="')}" r="${f(half * 0.5)}" fill="${mid}"/>`
          : v % 3 === 1
            ? `<path class="lead" d="M${at(rm - half, a)}L${at(rm + half, a)}M${at(rm, a - half / rm)}L${at(rm, a + half / rm)}"/>`
            : `<path d="M${at(rm - half * 0.8, a)}L${at(rm, a + (half * 0.6) / rm)}L${at(rm + half * 0.8, a)}L${at(rm, a - (half * 0.6) / rm)}Z" fill="${deep}"/>`);
      panes += href ? `<a href="${href(h)}" tabindex="-1">${x}</a>` : x;
      const ra = a + w / 2, rr = r1 - depth * 0.09;
      dots += `<circle cx="${at(rr, ra).replace(' ', '" cy="')}" r="${f(Math.min(depth * 0.075, w * rr * 0.12))}"/>`;
    }
  });
  const cross = 'M-6-34H6V-13H25V-1H6V34H-6V-1H-25V-13H-6Z';
  if (small) {
    return `<svg class="mini" viewBox="-200 -200 400 400" aria-hidden="true"><g>${panes}</g><path d="${cross}" transform="scale(1.25)" fill="#fff6df"/></svg>`;
  }
  return `<svg class="rose" viewBox="-206 -206 412 412" aria-hidden="true">
<defs><radialGradient id="${id}l" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="200"><stop offset="0" stop-color="#fff8e0" stop-opacity=".85"/><stop offset=".25" stop-color="#fff1cf" stop-opacity=".34"/><stop offset=".62" stop-color="#fff1cf" stop-opacity=".05"/><stop offset="1" stop-color="#1a0f2c" stop-opacity=".34"/></radialGradient>
<radialGradient id="${id}c" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#ffe9b0"/><stop offset="1" stop-color="#f3b84a"/></radialGradient></defs>
<circle r="204" fill="#5a4a73"/><circle r="198" fill="#17102a"/>
<g stroke="#17102a" stroke-width="2.2" stroke-linejoin="round">${panes}</g><g fill="#7fa7e8" stroke="#17102a" stroke-width="1.5">${dots}</g>
<circle r="47" fill="url(#${id}c)" stroke="#17102a" stroke-width="3"/>
<circle r="198" fill="url(#${id}l)" pointer-events="none"/>
<path d="${cross}" fill="#fffdf6" stroke="#17102a" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
}
