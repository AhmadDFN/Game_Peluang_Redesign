import test from 'node:test';
import assert from 'node:assert/strict';
import { getState } from '../js/core/gameState.js';
import { renderAll } from '../js/ui/renderers.js';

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
    assert.match(target.innerHTML, /Duga Angka/);
  } finally { globalThis.document = prior; }
});
