import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

// One shared cache, so the sitemap and the tests see the same module instances.
const cache = new Map();
const sitemap = loadTs('src/app/sitemap.ts', { cache }).default;
const { HOME_POSTS, getPost, posts } = loadTs('src/lib/blog.ts', { cache });
const { services, servicePath } = loadTs('src/lib/services.ts', { cache });
const { products } = loadTs('src/lib/shop.ts', { cache });
const { site } = loadTs('src/lib/site.ts', { cache });

const entries = sitemap();
const lastmod = (path) => {
  const entry = entries.find((e) => e.url === `${site.url}${path}`);
  assert.ok(entry, `${path} is missing from the sitemap`);
  return entry.lastModified;
};

test('every page is listed once', () => {
  assert.equal(new Set(entries.map((e) => e.url)).size, entries.length);
});

test('every lastmod is a real date and not in the future', () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const e of entries) {
    assert.match(e.lastModified, /^\d{4}-\d{2}-\d{2}$/, e.url);
    assert.ok(!Number.isNaN(Date.parse(e.lastModified)), e.url);
    assert.ok(e.lastModified <= today, `${e.url} is dated in the future: ${e.lastModified}`);
  }
});

// Google finds new posts through the pages that link to them. If those pages keep an old date,
// Google has no reason to crawl them again, and the new links stay unseen.
test('the home page is no older than the guides it shows', () => {
  for (const p of HOME_POSTS) assert.ok(lastmod('/') >= p.published, `home is older than ${p.slug}`);
});

test('each service page is no older than the guides it lists', () => {
  for (const s of services) {
    for (const slug of s.guides) {
      const post = getPost(slug);
      assert.ok(lastmod(servicePath(s.slug)) >= post.published, `${s.slug} is older than its guide ${slug}`);
    }
  }
});

test('each service page is no older than its own last change', () => {
  for (const s of services) {
    if (s.updated) assert.ok(lastmod(servicePath(s.slug)) >= s.updated, `${s.slug} is older than ${s.updated}`);
  }
});

test('each product page is no older than its own last change', () => {
  for (const p of products) {
    if (p.updated) assert.ok(lastmod(`/shop/${p.slug}`) >= p.updated, `${p.slug} is older than ${p.updated}`);
  }
});

test('the blog list carries the newest post date', () => {
  assert.equal(lastmod('/blog'), posts.map((p) => p.updated).sort().at(-1));
});

test('pages changed in December 2026 are not dated earlier', () => {
  assert.ok(lastmod('/contact') >= '2026-12-10', 'contact got the review box on 10 Dec');
  assert.ok(lastmod('/shop/dji-mini-2') >= '2026-12-10', 'the Mini 2 page got new text on 10 Dec');
  assert.ok(lastmod('/sri-lanka-drone-rules') >= '2026-12-01', 'the rules page got two questions on 1 Dec');
  for (const s of services) assert.ok(lastmod(servicePath(s.slug)) >= '2026-12-01', `${s.slug} got guide links on 1 Dec`);
});
