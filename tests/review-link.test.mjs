import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

const { site } = loadTs('src/lib/site.ts');

test('the review link is a Google review form link', () => {
  assert.match(site.googleReviewUrl, /^https:\/\/g\.page\/r\/[A-Za-z0-9_-]+\/review$/);
});

test('/review redirects to the Google review form and can change later', () => {
  const { GET } = loadTs('src/app/review/route.ts');
  const res = GET();
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), site.googleReviewUrl);
});
