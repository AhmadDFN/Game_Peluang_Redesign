import test from 'node:test';
import assert from 'node:assert/strict';
import { showScreen } from '../js/ui/screenManager.js';

test('kembali sebelum transisi selesai tetap menampilkan layar yang benar', () => {
  const screens = ['main-menu', 'credits'].map((id) => ({
    dataset: { screen: id }, hidden: true, inert: true,
    classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, querySelector() { return null; }
  }));
  const [menu, credits] = screens;
  let timer = null;
  const prior = { document: globalThis.document, window: globalThis.window, clearTimeout: globalThis.clearTimeout };
  globalThis.window = { matchMedia: () => ({ matches: false }), setTimeout: (fn) => { timer = fn; return 1; } };
  globalThis.clearTimeout = () => { timer = null; };
  globalThis.document = {
    querySelector: (selector) => screens.find((screen) => selector.includes(`"${screen.dataset.screen}"`)) || null,
    querySelectorAll: () => screens
  };
  try {
    showScreen('main-menu');
    timer();
    showScreen('credits');
    showScreen('main-menu', 'back');
    timer?.();
    assert.equal(menu.hidden, false);
    assert.equal(menu.inert, false);
    assert.equal(credits.hidden, true);
  } finally { Object.assign(globalThis, prior); }
});
