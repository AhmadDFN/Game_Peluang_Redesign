import test from 'node:test';
import assert from 'node:assert/strict';
import { getState } from '../js/core/gameState.js';
import * as controllerState from '../js/core/gameState.js?v=nw2';
import { initScreenManager } from '../js/ui/screenManager.js';
import { renderAll } from '../js/ui/renderers.js';

test('screen manager menerima transisi dari instance state yang dipakai controller', () => {
  const screens = ['splash-unipma', 'splash-game'].map((id) => ({
    dataset: { screen: id }, hidden: id !== 'splash-unipma', inert: id !== 'splash-unipma',
    classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, querySelector() { return null; }
  }));
  const prior = globalThis.document;
  const priorWindow = globalThis.window;
  globalThis.window = { matchMedia: () => ({ matches: true }), setTimeout: (fn) => { fn(); return 0; }, clearTimeout() {} };
  globalThis.document = {
    querySelector: (selector) => screens.find((screen) => selector === `[data-screen="${screen.dataset.screen}"]`) || null,
    querySelectorAll: () => screens
  };
  try {
    controllerState.updateState((state) => ({ ...state, app: { ...state.app, screen: 'splash-unipma' } }));
    initScreenManager();
    controllerState.updateState((state) => ({ ...state, app: { ...state.app, screen: 'splash-game' } }));
    assert.equal(screens.find((screen) => screen.dataset.screen === 'splash-game').hidden, false);
    assert.equal(screens.find((screen) => screen.dataset.screen === 'splash-unipma').inert, true);
  } finally {
    globalThis.document = prior;
    if (priorWindow === undefined) delete globalThis.window;
    else globalThis.window = priorWindow;
  }
});

test('renderer tidak mengingat markup yang dilewati saat animasi masih aktif', () => {
  let tossing = true;
  const mute = { setAttribute() {}, set innerHTML(_value) {} };
  const target = {
    innerHTML: '<p>old</p>',
    querySelector: (selector) => selector === '.redesign-audio' ? mute : selector === '[data-coin-arena]' ? { classList: { contains: () => tossing } } : null,
    contains: () => false
  };
  const prior = globalThis.document;
  globalThis.document = { querySelector: (selector) => selector === '[data-screen="coin-gate"] [data-render]' ? target : null, activeElement: null };
  try {
    const state = getState();
    const quiz = { ...state, session: { ...state.session, mode: 'quiz', phase: 'guess', quizLevel: 'normal' } };
    renderAll(quiz);
    assert.equal(target.innerHTML, '<p>old</p>');
    tossing = false;
    renderAll(quiz);
    assert.match(target.innerHTML, /Duga A/);
  } finally { globalThis.document = prior; }
});
