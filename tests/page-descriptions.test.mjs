import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('src/app', { recursive: true })
  .map((f) => join('src/app', f))
  .filter((f) => /[\\/](page|layout)\.tsx$/.test(f));

// Descriptions written straight into a page file. The ones built from data are covered by
// the blog, service and compare tests.
const written = pages.flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(/\bdescription:\s*("(?:[^"\\]|\\.)*")/g)].map((m) => ({
    file,
    text: JSON.parse(m[1]),
  })),
);

test('meta descriptions written in page files fit what Google shows', () => {
  assert.ok(written.length >= 5, 'no written descriptions were found, so this test checks nothing');
  for (const { file, text } of written) {
    assert.ok(text.length <= 158, `${file}: description is ${text.length} characters`);
  }
});
