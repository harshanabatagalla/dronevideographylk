import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const cache = new Map();
const { COMPARE_NOTES } = loadTs('src/content/compare-notes.ts', { cache });
const { POPULAR, rows, getCompareDrone } = loadTs('src/lib/compare.ts', { cache });
const { pairAnswer } = loadTs('src/lib/short-answers.ts', { cache });
const { minimumCoverLkr, formatCover } = loadTs('src/lib/drone-cover.ts', { cache });
const { getProduct } = loadTs('src/lib/shop.ts', { cache });
const { getPost } = loadTs('src/lib/blog.ts', { cache });

const DASHES = /[-‐-―−]/;
const BANNED = [
  'seamless', 'effortless', 'simply', 'instantly', 'hassle', 'elevate', 'unleash', 'dive into', 'delve',
  'stunning', 'epic', 'cinematic', 'craft', 'relive', 'dream', 'perfect', 'immersive', 'crisp', 'vivid',
  'sweeping', 'showcase', 'comprehensive', 'robust', 'leverage', 'utilize', 'facilitate', 'furthermore',
  'moreover', 'additionally', 'in conclusion', "in today's", 'it is worth noting', 'whether you',
];
const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
const pairs = Object.entries(COMPARE_NOTES).map(([key, note]) => {
  const [a, b] = key.split('-vs-').map((s) => getCompareDrone(s));
  return { key, note, a, b, texts: [note.answer, note.title, ...note.body].filter(Boolean) };
});

test('every note belongs to a popular pair in the order of its canonical address', () => {
  const popular = new Set(POPULAR.map(([x, y]) => `${x}-vs-${y}`));
  for (const { key, a, b } of pairs) {
    assert.ok(a && b, key);
    assert.ok(popular.has(key), `${key} is not a popular pair, so its page is noindex`);
  }
});

test('the pair in the title test has no note before it is read', () => {
  assert.equal(COMPARE_NOTES['dji-lito-x1-vs-dji-flip'], undefined);
  assert.equal(COMPARE_NOTES['dji-flip-vs-dji-lito-x1'], undefined);
});

test('notes follow the writing rules', () => {
  for (const { key, note, a, b, texts } of pairs) {
    for (const raw of texts) {
      const t = plain(raw);
      assert.ok(!DASHES.test(t), `${key}: dash in "${t.slice(0, 80)}"`);
      const low = t.toLowerCase();
      for (const w of BANNED) assert.ok(!low.includes(w), `${key}: "${w}"`);
      assert.ok(!/\bRs\b/.test(t), `${key}: prices belong in shop.ts`);
    }
    assert.ok(note.body.length >= 3, `${key}: body`);
    assert.match(note.updated, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(pairAnswer(a, b), `${key}: no answer under the verdict`);
  }
});

test('links in notes point at real pages', () => {
  const popular = new Set(POPULAR.map(([x, y]) => `/compare/${x}-vs-${y}`));
  for (const { key, texts } of pairs) {
    for (const m of texts.join('\n').matchAll(/\]\(([^)]+)\)/g)) {
      const href = m[1];
      const ok =
        href === '/shop' ||
        popular.has(href) ||
        (href.startsWith('/shop/') && getProduct(href.slice(6))) ||
        (href.startsWith('/blog/') && getPost(href.slice(6)));
      assert.ok(ok, `${key}: broken link ${href}`);
      assert.notEqual(href, `/compare/${key}`, `${key} links to itself`);
    }
  }
});

test('a note only says "in our shop" with a listed price when the shop has one', () => {
  for (const { key, texts } of pairs) {
    for (const t of texts) {
      if (!/listed (rupee )?price|with a rupee price/.test(t)) continue;
      for (const m of t.matchAll(/\/shop\/([a-z0-9-]+)\)/g)) {
        assert.ok(getProduct(m[1]).variants.some((v) => v.lkr), `${key}: ${m[1]} has no listed price`);
      }
    }
  }
});

test('every figure in a note is a real figure of one of the two drones', () => {
  // The lines the rules draw, which belong to no drone.
  const RULES = new Set(['250 g', '900 g']);
  const UNIT = /(\d[\d,.]*)\s?(MP|GB|Mbps|fps|km|minutes|m\/s|mm|inch|K|g|times)\b/g;
  const norm = (s) => s.replace(/minutes?|min\b/, 'min').replace(/\s/g, '').toLowerCase();
  for (const { key, a, b, texts } of pairs) {
    const table = rows(a, b);
    const seen = new Set();
    const add = (s) => {
      for (const m of String(s).matchAll(/(\d[\d,.]*)\s?(MP|GB|Mbps|fps|km|minutes?|min|m\/s|mm|inch|K|g|times)\b/g)) {
        seen.add(norm(m[0]));
      }
    };
    for (const r of table) for (const s of [r.a, r.b, r.margin ?? '']) add(s);
    for (const d of [a, b]) { add(`${d.weightG} g`); add(`${d.fps4k} fps`); add(`${d.zoomMm} mm`); }
    for (const text of texts) {
      for (const m of plain(text).matchAll(UNIT)) {
        const figure = m[0];
        if (RULES.has(figure) || figure === '1 inch') continue;
        assert.ok(seen.has(norm(figure)), `${key}: "${figure}" is not in the data, near "${plain(text).slice(Math.max(0, m.index - 40), m.index + 30)}"`);
      }
      for (const m of plain(text).matchAll(/LKR [\d,]*\d/g)) {
        const covers = [a, b].map((d) => minimumCoverLkr(d.weightG)).filter(Boolean).map(formatCover);
        assert.ok(covers.includes(m[0]), `${key}: ${m[0]}`);
      }
    }
  }
});
