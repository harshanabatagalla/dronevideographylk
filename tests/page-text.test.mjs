import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const { fullPageTitle, MAX_TITLE_WITH_BRAND } = loadTs('src/lib/page-title.ts');
const { splitEmails } = loadTs('src/lib/text-emails.ts');
const { posts, postTexts } = loadTs('src/lib/blog.ts');
const { services } = loadTs('src/lib/services.ts');
const { site } = loadTs('src/lib/site.ts');

test('the brand follows a short title and is dropped from a long one', () => {
  assert.equal(fullPageTitle('Drone Rules', 'Brand LK', '/rules'), 'Drone Rules | Brand LK');
  assert.equal(fullPageTitle('Home title', 'Brand LK', '/'), 'Home title');
  const long = 'x'.repeat(MAX_TITLE_WITH_BRAND - 5);
  assert.equal(fullPageTitle(long, 'Brand LK', '/page'), long);
});

test('no blog post or service page title is longer than Google shows', () => {
  for (const p of posts) {
    const t = fullPageTitle(p.seoTitle, site.brand, `/blog/${p.slug}`);
    assert.ok(t.length <= MAX_TITLE_WITH_BRAND || t === p.seoTitle, `${p.slug}: title is ${t.length} characters`);
  }
  for (const s of services) {
    const t = fullPageTitle(s.title, site.brand, `/services/${s.slug}`);
    assert.ok(t.length <= 70, `${s.slug}: title is ${t.length} characters`);
  }
});

test('no two pages share a title, and a blog post never repeats a service title', () => {
  const titles = [
    ...services.map((s) => [`/services/${s.slug}`, fullPageTitle(s.title, site.brand, `/services/${s.slug}`)]),
    ...posts.map((p) => [`/blog/${p.slug}`, fullPageTitle(p.seoTitle, site.brand, `/blog/${p.slug}`)]),
  ];
  const seen = new Map();
  for (const [path, t] of titles) {
    assert.ok(!seen.has(t), `${path} has the same title as ${seen.get(t)}: "${t}"`);
    seen.set(t, path);
  }
});

test('service meta descriptions fit what Google shows', () => {
  for (const s of services) {
    assert.ok(s.description.length <= 158, `${s.slug}: description is ${s.description.length} characters`);
  }
});

test('email addresses in plain text are found, so they can be wrapped against Cloudflare', () => {
  assert.deepEqual(splitEmails('Write to info@dronevideography.lk or call.'), [
    { value: 'Write to ', email: false },
    { value: 'info@dronevideography.lk', email: true },
    { value: ' or call.', email: false },
  ]);
  assert.deepEqual(splitEmails('no address here'), [{ value: 'no address here', email: false }]);
  assert.deepEqual(splitEmails('a@b.lk, c@d.com'), [
    { value: 'a@b.lk', email: true },
    { value: ', ', email: false },
    { value: 'c@d.com', email: true },
  ]);
});

test('every address in a blog post is one that splitEmails finds', () => {
  // The blog renders text through Inline, which wraps what splitEmails finds. An address it
  // misses would be rewritten by Cloudflare and fail hydration on that post.
  for (const p of posts) {
    for (const t of postTexts(p)) {
      const at = (t.match(/@/g) || []).length;
      const found = splitEmails(t).filter((x) => x.email).length;
      assert.equal(found, at, `${p.slug}: an "@" in "${t.slice(0, 60)}" is not a plain email address`);
    }
  }
});
