import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const robots = loadTs('src/app/robots.ts').default();
const rule = Array.isArray(robots.rules) ? robots.rules[0] : robots.rules;
const list = (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

// Google's matching: `*` is any run of characters, `$` ends the URL, and the longest matching
// rule wins, with allow winning a tie. https://developers.google.com/search/reference/robots_txt
// Escape everything but `*` and `$`, which keep their robots.txt meaning in a RegExp.
const toRegex = (pattern) => new RegExp(`^${pattern.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}`);
function allowed(url) {
  const hits = [
    ...list(rule.allow).map((p) => ({ p, allow: true })),
    ...list(rule.disallow).map((p) => ({ p, allow: false })),
  ].filter(({ p }) => toRegex(p).test(url));
  if (hits.length === 0) return true;
  hits.sort((a, b) => b.p.length - a.p.length || Number(b.allow) - Number(a.allow));
  return hits[0].allow;
}

test('the rules apply to every crawler', () => {
  assert.equal(rule.userAgent, '*');
});

test('Next.js data files are blocked', () => {
  for (const url of [
    '/?_rsc=1ld3k',
    '/services?_rsc=B3xdupwPNyD67Qtb',
    '/blog/surf-drone-video-in-sri-lanka?_rsc=wXpRGB7xntlgWTdx',
    '/sri-lanka-drone-rules/how-to-get-a-drone-permit?_rsc=wb7ayyJFe70eZAwL',
    '/compare?a=dji-mini-4-pro&_rsc=abc',
  ]) {
    assert.equal(allowed(url), false, `${url} should be blocked`);
  }
});

test('real pages, images and the sitemap stay open', () => {
  for (const url of [
    '/',
    '/blog/surf-drone-video-in-sri-lanka',
    '/shop/dji-mini-2',
    '/compare/dji-mini-4-pro-vs-dji-mini-5-pro',
    '/compare?a=dji-mini-4-pro',
    '/media/portfolio/gartmore-falls.webp',
    '/_next/static/chunks/main.js',
    '/sitemap.xml',
    '/review',
  ]) {
    assert.equal(allowed(url), true, `${url} should be open`);
  }
});

test('the private API stays blocked', () => {
  assert.equal(allowed('/api/orders'), false);
});

test('the sitemap is listed', () => {
  assert.match(robots.sitemap, /^https:\/\/dronevideography\.lk\/sitemap\.xml$/);
});
