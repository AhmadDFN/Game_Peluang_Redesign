import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const css = await readFile(new URL('../css/redesign.css', import.meta.url), 'utf8');

test('main menu decor animates only while active and stops for reduced motion', () => {
  assert.match(css, /#main-menu\.is-active \.redesign-orbit\s*\{[^}]*animation:\s*home-orbit/);
  assert.match(css, /#main-menu\.is-active \.redesign-medal-a\s*\{[^}]*animation:\s*home-coin-a/);
  assert.match(css, /#main-menu\.is-active \.redesign-medal-g\s*\{[^}]*animation:\s*home-coin-g/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?#main-menu\.is-active \.redesign-orbit,[\s\S]*?#main-menu\.is-active \.redesign-medal-g\s*\{\s*animation:\s*none/);
});
