// Run with node --test tests/embed.test.mjs. No requests to the live game.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../web/embed.html', import.meta.url), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function render(isolated, memory) {
  const children = [];
  const document = {
    createElement(tag) { return { tag }; },
    querySelector(selector) {
      assert.equal(selector, '#fallback');
      return { replaceWith(frame) { children.push(frame); } };
    }
  };
  runInNewContext(source, { document, window: { crossOriginIsolated: isolated }, SharedArrayBuffer: memory });
  return children;
}

test('the direct link works even with scripts disabled', () => {
  assert.match(html, /<a href="https:\/\/maxpayne2\.net\/embed" target="_blank" rel="noopener">/);
  assert.doesNotMatch(html, /<iframe\b/);
});

test('no embedded download without isolation and shared memory', () => {
  assert.equal(render(false, function(){}).length, 0);
  assert.equal(render(true, undefined).length, 0);
});

test('one player with the required permissions loads on an isolated host', () => {
  const frames = render(true, function(){});
  assert.equal(frames.length, 1);
  const [frame] = frames;
  assert.equal(frame.tag, 'iframe');
  assert.equal(frame.src, 'https://maxpayne2.net/embed');
  assert.ok(frame.title);
  assert.ok(frame.allowFullscreen);
  assert.ok(frame.allow.split('; ').includes('cross-origin-isolated'));
});
