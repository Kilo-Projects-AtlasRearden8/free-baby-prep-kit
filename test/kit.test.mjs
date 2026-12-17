import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url);
const KITS = ['hospital-bag', 'newborn-care', 'parental-leave', 'baby-budget'];

function read(name) {
  return readFileSync(new URL(name, ROOT), 'utf8');
}

describe('Free Baby Prep Kit files exist', () => {
  for (const kit of KITS) {
    test(`${kit}.md exists`, () => {
      assert.ok(existsSync(new URL(`${kit}.md`, ROOT)), `${kit}.md missing`);
    });
    test(`${kit}.html exists`, () => {
      assert.ok(existsSync(new URL(`${kit}.html`, ROOT)), `${kit}.html missing`);
    });
  }
});

describe('HTML structure and fillable controls', () => {
  for (const kit of KITS) {
    test(`${kit}.html is valid HTML with head and body`, () => {
      const html = read(`${kit}.html`);
      assert.ok(html.includes('<!DOCTYPE html>'), `${kit}.html missing DOCTYPE`);
      assert.ok(html.includes('<html'), `${kit}.html missing <html>`);
      assert.ok(html.includes('<head'), `${kit}.html missing <head>`);
      assert.ok(html.includes('<body'), `${kit}.html missing <body>`);
      assert.ok(html.includes('</html>'), `${kit}.html missing </html>`);
    });

    test(`${kit}.html has fillable form controls`, () => {
      const html = read(`${kit}.html`);
      const inputs = (html.match(/<input[ >]/g) || []).length;
      const textareas = (html.match(/<textarea/g) || []).length;
      const selects = (html.match(/<select/g) || []).length;
      assert.ok(inputs + textareas + selects > 0, `${kit}.html has no fillable controls`);
    });

    test(`${kit}.html is printable with @media print`, () => {
      const html = read(`${kit}.html`);
      assert.ok(html.includes('@media print'), `${kit}.html missing print styles`);
    });

    test(`${kit}.html credits Asdale Dynamics, LLC`, () => {
      const html = read(`${kit}.html`);
      assert.ok(html.includes('Asdale Dynamics, LLC'), `${kit}.html missing credit`);
    });

    test(`${kit}.html has no placeholder or stub content`, () => {
      const html = read(`${kit}.html`).toLowerCase();
      for (const word of ['todo', 'placeholder', 'lorem', 'stub', 'coming soon', 'xxx', 'api_key', 'secret']) {
        assert.ok(!html.includes(word), `${kit}.html contains placeholder: ${word}`);
      }
    });
  }
});

describe('Markdown guides are substantive and link locally', () => {
  let totalWords = 0;
  for (const kit of KITS) {
    test(`${kit}.md has substantive content`, () => {
      const md = read(`${kit}.md`);
      const words = md.split(/\s+/).filter(Boolean).length;
      totalWords += words;
      assert.ok(words >= 600, `${kit}.md only has ${words} words, need 600+`);
    });

    test(`${kit}.md links to at least one other kit doc locally`, () => {
      const md = read(`${kit}.md`);
      const localLinks = (md.match(/\]\([^http][^)]*\)/) || []).length;
      assert.ok(localLinks >= 1, `${kit}.md has no local links to other docs`);
    });
  }

  test('combined Markdown word count is 3000+', () => {
    assert.ok(totalWords >= 3000, `total Markdown words: ${totalWords}, need 3000+`);
  });
});

describe('README', () => {
  test('README.md exists with Usage section and copy-paste commands', () => {
    const readme = read('README.md');
    assert.ok(readme.includes('## Usage'), 'README missing Usage section');
    assert.ok(readme.includes('hospital-bag.html'), 'README missing hospital-bag.html');
    assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README missing Asdale Dynamics, LLC credit');
  });
});

describe('LICENSE', () => {
  test('LICENSE is MIT with exact copyright line', () => {
    const license = read('LICENSE');
    assert.ok(license.includes('MIT License') || license.includes('MIT'), 'LICENSE missing MIT');
    assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
  });
});
