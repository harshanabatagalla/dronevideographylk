import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const cache = new Map();
const { underFiveLakhs, pairAnswer } = loadTs('src/lib/short-answers.ts', { cache });
const { products, lowestPrice, formatLkr } = loadTs('src/lib/shop.ts', { cache });
const { getCompareDrone, POPULAR } = loadTs('src/lib/compare.ts', { cache });

// Writing rules for this site: no dashes or hyphens in visible text.
const DASHES = /[-‐-―−]/;

test('the under 5 lakhs line lists exactly the drones priced below Rs 500,000', () => {
  const line = underFiveLakhs();
  for (const p of products) {
    const from = lowestPrice(p);
    const listed = from !== undefined && from < 500_000;
    assert.equal(line.includes(`the ${p.name} from `), listed, p.name);
    if (listed) assert.ok(line.includes(`the ${p.name} from ${formatLkr(from)}`), `${p.name}: wrong price`);
  }
  assert.ok(!DASHES.test(line), line);
});

test('only the Mini 2 and Mini 4K pair has a written answer', () => {
  const answered = POPULAR.filter(([a, b]) => pairAnswer(getCompareDrone(a), getCompareDrone(b)));
  assert.deepEqual(answered, [['dji-mini-2', 'dji-mini-4k']]);
  const text = pairAnswer(getCompareDrone('dji-mini-2'), getCompareDrone('dji-mini-4k'));
  assert.ok(text.includes(formatLkr(lowestPrice(products.find((p) => p.slug === 'dji-mini-4k')))));
  assert.ok(!DASHES.test(text), text);
});
