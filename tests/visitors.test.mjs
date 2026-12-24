import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const cache = new Map();
const { visitorPages, languageAlternates, ENGLISH_EQUIVALENT } = loadTs('src/lib/visitors.ts', { cache });
const { footage } = loadTs('src/lib/content.ts', { cache });
const { site } = loadTs('src/lib/site.ts', { cache });
const sitemap = loadTs('src/app/sitemap.ts', { cache }).default;
const { fullPageTitle } = loadTs('src/lib/page-title.ts', { cache });

/** Every string a visitor can read or a search engine can show. */
const texts = (p) => [
  p.name, p.crumb, p.title, p.description, p.h1, ...p.intro, p.message, p.bookButton,
  ...p.sections.flatMap((s) => [s.heading, ...(s.body ?? []), ...(s.list ?? []), s.link?.label ?? '']),
  p.faqTitle, ...p.faqs.flatMap((f) => [f.q, f.a]), p.photosTitle, p.ctaTitle, p.ctaText, p.emailLabel,
];

test('each visitor page has its own address, language and title', () => {
  for (const key of ['path', 'lang', 'title', 'description', 'h1']) {
    assert.equal(new Set(visitorPages.map((p) => p[key])).size, visitorPages.length, `${key} is repeated`);
  }
  for (const p of visitorPages) {
    assert.ok(p.description.length <= 158, `${p.path}: description is ${p.description.length} characters`);
    assert.ok(fullPageTitle(p.title, site.brand, p.path).length <= 62, `${p.path}: title is too long`);
  }
});

test('hreflang covers every language page, the English page and x-default', () => {
  assert.deepEqual(Object.keys(languageAlternates).sort(), ['de', 'en', 'fr', 'ru', 'x-default', 'zh-Hans']);
  assert.equal(languageAlternates.en, `${site.url}${ENGLISH_EQUIVALENT}`);
  assert.equal(languageAlternates['x-default'], languageAlternates.en);
  for (const p of visitorPages) {
    assert.equal(languageAlternates[p.lang], `${site.url}${p.path}`);
  }
});

test('every page says we answer in English, in its own language', () => {
  const english = { de: 'Englisch', ru: 'английском', fr: 'anglais', 'zh-Hans': '英语' };
  for (const p of visitorPages) {
    assert.ok(p.intro.join(' ').includes(english[p.lang]), `${p.path}: the intro does not say we write in English`);
  }
});

test('every page carries the same drone rule figures as the English guides', () => {
  for (const p of visitorPages) {
    const all = texts(p).join(' ');
    for (const fact of ['CAASL', 'Flyer ID', 'Sigiriya|Сигири', '14', '250', '100', '400', 'LKR|卢比']) {
      assert.match(all, new RegExp(fact), `${p.path}: ${fact} is missing`);
    }
  }
});

test('no long dashes, no prices, and every photo exists', () => {
  for (const p of visitorPages) {
    for (const t of texts(p)) {
      assert.doesNotMatch(t, /[–—]/, `${p.path}: a long dash in "${t.slice(0, 40)}"`);
      assert.doesNotMatch(t, /[$€£¥₽]|USD|EUR/, `${p.path}: a price in "${t.slice(0, 40)}"`);
    }
    for (const id of p.photos) assert.ok(footage.some((f) => f.id === id), `${p.path}: no photo ${id}`);
  }
});

test('the four pages are in the sitemap with their own dates', () => {
  const urls = sitemap();
  for (const p of visitorPages) {
    const entry = urls.find((u) => u.url === `${site.url}${p.path}`);
    assert.ok(entry, `${p.path} is missing from the sitemap`);
    assert.equal(entry.lastModified, p.updated);
  }
});
