import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const cache = new Map();
const { pairAnswer } = loadTs('src/lib/short-answers.ts', { cache });
const { getCompareDrone, POPULAR } = loadTs('src/lib/compare.ts', { cache });

// Writing rules for this site: no dashes or hyphens in visible text.
const DASHES = /[-\u2010-\u2015\u2212]/;

test('the Mini 2 and Mini 4K answer is built from the spec data and quotes no price', () => {
  assert.ok(POPULAR.some(([a, b]) => a === 'dji-mini-2' && b === 'dji-mini-4k'));
  const mini4k = getCompareDrone('dji-mini-4k');
  const text = pairAnswer(getCompareDrone('dji-mini-2'), mini4k);
  assert.ok(text.includes(`released in ${mini4k.released}`), text);
  assert.ok(text.includes(`${mini4k.weightG} g`), text);
  assert.ok(!/\bRs\b|LKR|shop/.test(text), 'the shop has closed, so no price or shop link');
  assert.ok(!DASHES.test(text), text);
});