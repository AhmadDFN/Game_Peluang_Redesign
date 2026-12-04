import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const css = await readFile(new URL('../css/animations.css', import.meta.url), 'utf8');

test('splash game gives the existing emblem a distinct entrance animation', () => {
  assert.match(css, /#splash-game\.is-active \.probify-emblem\s*\{\s*animation:\s*game-emblem-arrive 1\.25s/);
  assert.match(css, /@keyframes game-emblem-arrive\s*\{[^}]*rotate\(-36deg\)[^}]*scale\(\.82\)/s);
  assert.match(css, /#splash-game\.is-active \.game-wordmark,[\s\S]*?#splash-game\.is-active \.tagline\s*\{\s*animation:\s*game-copy-arrive/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?#splash-game\.is-active \.probify-emblem,[\s\S]*?animation-delay:\s*0ms/);
});
