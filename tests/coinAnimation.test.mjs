import test from 'node:test';
import assert from 'node:assert/strict';
import { animateCoinToss } from '../js/levels/coinGate.js';

test('lemparan memberi sinyal selesai sesudah hasil ditampilkan', () => {
  const timers = [];
  const label = { textContent: '' };
  const classes = new Set();
  const stage = { cloneNode: () => ({ cloneNode: () => ({ querySelectorAll: () => [], style: { setProperty() {} } }) }) };
  const row = { querySelector: () => stage, replaceChildren() {}, append() {} };
  const arena = {
    isConnected: true,
    classList: { contains: (name) => classes.has(name), add: (...names) => names.forEach((name) => classes.add(name)), remove: (...names) => names.forEach((name) => classes.delete(name)) },
    querySelector: (selector) => ({ '[data-coin-row]': row, '[data-coin-result]': label })[selector] || null
  };
  const prior = [globalThis.document, globalThis.window, globalThis.matchMedia];
  globalThis.document = { querySelector: () => arena };
  globalThis.window = { setTimeout: (fn) => { timers.push(fn); } };
  globalThis.matchMedia = () => ({ matches: true });
  try {
    let called = false;
    assert.equal(animateCoinToss(['A'], () => { called = true; }), true);
    assert.equal(called, false);
    timers.forEach((timer) => timer());
    assert.equal(label.textContent, 'Hasil: Angka (A)');
    assert.equal(called, true);
  } finally {
    [globalThis.document, globalThis.window, globalThis.matchMedia] = prior;
  }
});
