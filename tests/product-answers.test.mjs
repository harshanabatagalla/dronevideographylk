import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const cache = new Map();
const { priceAnswer, productFaqs, shopFaqs, pricedAlternatives, weightOf } = loadTs('src/lib/product-answers.ts', { cache });
const { products, lowestPrice, formatLkr, getProduct } = loadTs('src/lib/shop.ts', { cache });
const { getCompareDrone } = loadTs('src/lib/compare.ts', { cache });
const { getPost } = loadTs('src/lib/blog.ts', { cache });
const { minimumCoverLkr } = loadTs('src/lib/drone-cover.ts', { cache });

const DASHES = /[-‐-―−]/;
const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
const all = products.flatMap((p) => [...priceAnswer(p), ...productFaqs(p).flatMap((f) => [f.q, f.a])]).concat(shopFaqs().flatMap((f) => [f.q, f.a]));

test('answers have no dashes, no dollar prices and no stock claims', () => {
  for (const t of all) {
    assert.ok(!DASHES.test(plain(t).replace(/RC-N3/g, 'RC N3')), t);
    assert.ok(!/\$\s?\d|USD/.test(t), t);
    assert.ok(!/in stock/i.test(t), t);
  }
});

test('links go to real pages', () => {
  const fixed = new Set(['/shop', '/compare', '/sri-lanka-drone-rules']);
  for (const t of all) {
    for (const m of t.matchAll(/\]\(([^)]+)\)/g)) {
      const h = m[1];
      assert.ok(fixed.has(h) || getPost(h.replace('/blog/', '')) || getProduct(h.replace('/shop/', '')), h);
    }
  }
});

test('the price answer quotes every listed price, or says there is none and suggests a drone that has one', () => {
  for (const p of products) {
    const text = priceAnswer(p).join(' ');
    const listed = p.variants.filter((v) => typeof v.lkr === 'number');
    for (const v of listed) assert.ok(text.includes(formatLkr(v.lkr)), `${p.slug}: ${v.label}`);
    if (!listed.length) {
      assert.ok(text.includes('do not list a set rupee price'), p.slug);
      const near = pricedAlternatives(p);
      assert.ok(near.length >= 1, `${p.slug}: no alternative`);
      for (const o of near) assert.ok(lowestPrice(o) && o.slug !== p.slug, `${p.slug} suggests ${o.slug}`);
    }
  }
});

test('the insurance answer matches the weight', () => {
  for (const p of products) {
    const a = productFaqs(p)[0].a;
    assert.equal(a.startsWith('Yes'), minimumCoverLkr(weightOf(p)) !== null, `${p.slug}: ${weightOf(p)} g`);
  }
});

test('cover follows the weight bands CAASL lists', () => {
  assert.deepEqual([249.9, 250, 900, 907].map(minimumCoverLkr), [null, 100_000, 100_000, 400_000]);
});

test('the shop and the comparison agree on which drones DJI still makes', () => {
  for (const p of products) {
    const d = getCompareDrone(p.slug);
    if (d) assert.equal(Boolean(p.discontinued), !d.current, p.slug);
  }
});

test('a listed kit with Plus batteries is flagged as needing insurance', () => {
  const { plusBatteryKit } = loadTs('src/lib/product-answers.ts', { cache });
  const flagged = products.filter((p) => plusBatteryKit(p)).map((p) => p.slug);
  assert.deepEqual(flagged, products.filter((p) => p.variants.some((v) => v.lkr && /Plus batter/.test(v.includes))).map((p) => p.slug));
  for (const slug of flagged) assert.match(productFaqs(getProduct(slug))[0].a, /plan for insurance with that kit/);
});

test('the price list holds every listed kit, cheapest first', () => {
  const { pricedKits } = loadTs('src/lib/product-answers.ts', { cache });
  const kits = pricedKits(products);
  const prices = kits.map((k) => k.v.lkr);
  assert.equal(kits.length, products.flatMap((p) => p.variants).filter((v) => v.lkr).length);
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  const range = shopFaqs()[0].a;
  assert.ok(range.includes(formatLkr(prices[0])) && range.includes(formatLkr(prices.at(-1))), range);
});

test('only the kit that has Plus batteries is moved to the next insurance band', () => {
  const { hasPlusBatteries } = loadTs('src/lib/product-answers.ts', { cache });
  const mini5 = getProduct('dji-mini-5-pro');
  assert.deepEqual(mini5.variants.filter((v) => hasPlusBatteries(mini5, v)).map((v) => v.id), ['combo-plus']);
});

test('kit ids are unique, so a cart line always means one kit', () => {
  for (const p of products) assert.equal(new Set(p.variants.map((v) => v.id)).size, p.variants.length, p.slug);
});
