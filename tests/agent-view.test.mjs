import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

// One shared cache, so every module sees the same data instances.
const cache = new Map();
const { chooseRepresentation, hasTextView, textViewPath } = loadTs('src/lib/negotiate.ts', { cache });
const { renderAgentView, agentPaths, canonicalPathFromSegments } = loadTs('src/lib/agent-view.ts', { cache });
const facts = loadTs('src/lib/business-facts.ts', { cache });
const sitemap = loadTs('src/app/sitemap.ts', { cache }).default;
const { services, servicePath, PRICE_FACTORS } = loadTs('src/lib/services.ts', { cache });
const { posts, postPath, plain } = loadTs('src/lib/blog.ts', { cache });
const { products, formatLkr } = loadTs('src/lib/shop.ts', { cache });
const { drones, footage } = loadTs('src/lib/content.ts', { cache });
const { site } = loadTs('src/lib/site.ts', { cache });

const settings = {
  whatsapp: site.whatsapp,
  whatsappMessage: 'Hi! I would like to ask about a drone shoot.',
  email: site.email,
  phone: site.phone,
  address: 'Colombo, Sri Lanka',
  socials: { instagram: 'https://www.instagram.com/example', youtube: '', facebook: '', tiktok: '' },
  media: { heroVideo: '', heroPoster: '' },
};
const entries = sitemap();
const updated = new Map(entries.map((e) => [new URL(e.url).pathname, e.lastModified]));
const data = { settings, drones, footage, updated };
const view = (path) => renderAgentView(path, data);

const BROWSER =
  'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7';

test('Accept negotiation: HTML by default, Markdown only when it is rated higher, 406 when both are refused', () => {
  const cases = [
    [undefined, 'html'],
    ['', 'html'],
    ['*/*', 'html'],
    ['text/html', 'html'],
    [BROWSER, 'html'],
    ['text/*', 'html'],
    ['text/markdown, text/html', 'html'],
    ['text/markdown', 'markdown'],
    ['TEXT/MARKDOWN', 'markdown'],
    ['text/markdown, */*;q=0.8', 'markdown'],
    ['text/markdown;q=1, text/html;q=0.5', 'markdown'],
    ['text/markdown;q=0, */*;q=1', 'html'],
    ['text/html;q=0, text/markdown;q=0', 'none'],
    ['text/html;q=0, text/markdown;q=0, */*;q=1', 'none'],
    ['application/json', 'none'],
    ['text/markdown;q=abc', 'html'],
    ['text/markdown;q=2', 'html'],
    ['garbage', 'html'],
  ];
  for (const [accept, expected] of cases) {
    assert.equal(chooseRepresentation(accept), expected, `Accept: ${accept}`);
  }
});

test('every sitemap page has a text view exactly when the proxy thinks it does', () => {
  const supported = new Set(agentPaths());
  for (const e of entries) {
    const path = new URL(e.url).pathname;
    assert.equal(hasTextView(path), supported.has(path), path);
  }
  for (const path of supported) assert.ok(updated.has(path), `${path} has a text view but is not in the sitemap`);
});

test('pages that must never be negotiated', () => {
  for (const path of ['/shop/cart', '/admin', '/admin/login', '/api/orders', '/blog', '/fleet', '/compare', '/agent', '/agent/services']) {
    assert.equal(hasTextView(path), false, path);
  }
  assert.equal(textViewPath('/'), '/agent');
  assert.equal(textViewPath('/services/drone-photography'), '/agent/services/drone-photography');
  assert.equal(canonicalPathFromSegments(undefined), '/');
  assert.equal(canonicalPathFromSegments([]), '/');
  assert.equal(canonicalPathFromSegments(['blog', 'x']), '/blog/x');
});

test('every listed path renders, and other paths do not', () => {
  for (const path of agentPaths()) {
    const md = view(path);
    assert.equal(typeof md, 'string', path);
    assert.ok(md.startsWith('# '), `${path} starts with a title`);
    const canonical = `${site.url}${path}`;
    assert.ok(md.includes(`This is the text view of ${canonical}.`), `${path} names its canonical page`);
    assert.ok(!/\]\(\//.test(md), `${path} has a relative link`);
    assert.ok(!md.includes('undefined') && !md.includes('[object Object]'), `${path} prints a missing value`);
  }
  for (const path of ['/blog', '/shop/cart', '/fleet', '/nope', '/services/nope', '/blog/nope', '/shop/nope']) {
    assert.equal(view(path), null, path);
  }
});

test('service text views carry the same facts as the service pages', () => {
  for (const s of services) {
    const md = view(servicePath(s.slug));
    for (const text of [s.h1, s.description, ...s.intro, facts.PERMIT_HELP, facts.BASE_AND_AREA, ...PRICE_FACTORS]) {
      assert.ok(md.includes(text), `${s.slug}: missing "${text.slice(0, 60)}"`);
    }
    for (const sec of s.sections) assert.ok(md.includes(`## ${sec.heading}`), `${s.slug}: section ${sec.heading}`);
    for (const f of s.faqs) assert.ok(md.includes(`### ${f.q}`), `${s.slug}: question ${f.q}`);
  }
});

test('product text views show every confirmed rupee price and the payment terms', () => {
  for (const p of products) {
    const md = view(`/shop/${p.slug}`);
    assert.ok(md.includes(facts.PRODUCT_PRICE_NOTE), p.slug);
    assert.ok(md.includes(facts.SHOP_PAYMENT), p.slug);
    for (const v of p.variants ?? []) {
      assert.ok(md.includes(typeof v.lkr === 'number' ? formatLkr(v.lkr) : 'Price on request'), `${p.slug} ${v.label}`);
    }
    // USD list prices are not shown on the product pages, so they stay out of the text view too.
    assert.ok(!/\$\s?\d|USD/.test(md), `${p.slug} shows a dollar price`);
    // Stock is confirmed after an order, so the text view never claims a drone is in stock.
    assert.ok(!/in stock/i.test(md), `${p.slug} claims stock`);
  }
});

test('blog text views carry every heading, question and paragraph of the post', () => {
  for (const p of posts) {
    const md = view(postPath(p.slug));
    for (const b of p.blocks) {
      if (b.type === 'h2' || b.type === 'h3') assert.ok(md.includes(b.text), `${p.slug}: heading ${b.text}`);
      if (b.type === 'p') assert.ok(md.includes(b.text.replace(/\]\(\//g, `](${site.url}/`)), `${p.slug}: paragraph "${plain(b.text).slice(0, 40)}"`);
    }
    for (const f of p.faqs) assert.ok(md.includes(`### ${f.q}`) && md.includes(f.a.replace(/\]\(\//g, `](${site.url}/`)), `${p.slug}: ${f.q}`);
  }
});

test('the home and contact text views carry the home questions, the contact routes and the key facts', () => {
  const home = view('/');
  for (const f of facts.HOME_FAQS) assert.ok(home.includes(`### ${f.q}`), f.q);
  for (const f of facts.KEY_FACTS) assert.ok(home.includes(f.text), f.id);
  const contact = view('/contact');
  for (const text of [site.phone, site.email, 'https://wa.me/', facts.REPLY_TIME, ...facts.WHAT_TO_SEND]) {
    assert.ok(contact.includes(text), text);
  }
  assert.ok(contact.includes(facts.CONTACT_INTRO), "contact intro");
  assert.ok(view("/services").includes(facts.SERVICES_INTRO), "services intro");
  assert.ok(view("/shop").includes(facts.SHOP_INTRO), "shop intro");
  // The index at /agent lists every text view and the pages that have none yet.
  for (const path of agentPaths()) assert.ok(home.includes(path === '/' ? `${site.url}/agent` : `${site.url}/agent${path}`), path);
});

test('key facts say where they come from, when they were checked and what makes them stale', () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const f of facts.KEY_FACTS) {
    assert.match(f.checked, /^\d{4}-\d{2}-\d{2}$/, f.id);
    assert.ok(f.checked <= today, `${f.id} is checked in the future`);
    assert.ok(f.source && f.recheck, f.id);
  }
});

test('shared copy follows the writing rules: no dashes or hyphens, no claims waiting for the owner', () => {
  const DASHES = /[\u2010-\u2015-]/;
  const texts = [
    facts.BASE_AND_AREA, facts.PERMIT_HELP, facts.REPLY_TIME, facts.SHOP_PAYMENT, facts.SHOP_PRICES,
    facts.PRODUCT_PRICE_NOTE, facts.SHOP_REGISTRATION, facts.CART_PRICE_NOTE, ...facts.WHAT_TO_SEND,
    ...facts.NOT_STATED, ...facts.KEY_FACTS.flatMap((f) => [f.label, f.text]),
    ...facts.HOME_FAQS.flatMap((f) => [f.q, f.a.replace(/\]\([^)]+\)/g, ']')]),
  ];
  for (const t of texts) assert.ok(!DASHES.test(t), `dash in "${t.slice(0, 80)}"`);
  const home = view('/');
  assert.ok(!/licensed|insured/i.test(home), 'an unconfirmed credential reached the text view');
});
