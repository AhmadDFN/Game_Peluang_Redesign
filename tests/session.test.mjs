import test from 'node:test';
import assert from 'node:assert/strict';
import { getState, updateState, resetSession } from '../js/core/gameState.js';
import { emptyProgress } from '../js/core/storage.js';
import { GAME_MODE, MAX_PACKAGES, SCREEN } from '../js/core/constants.js';

test('sesi awal tidak memuat duel Komputer dan membatasi jumlah paket', () => {
  const state = getState();
  assert.equal(MAX_PACKAGES, 5);
  assert.equal(GAME_MODE.LEARNING_SOLO, 'learning-solo');
  assert.equal(GAME_MODE.LEARNING_FRIENDS, 'learning-friends');
  assert.equal(GAME_MODE.QUIZ, 'quiz');
  assert.equal(SCREEN.COIN_GATE, 'coin-gate');
  assert.equal(state.session.packageCount, 1);
  assert.deepEqual(state.progress, emptyProgress());
});

test('reset sesi menjaga progres dan layar saat ini', () => {
  updateState((state) => ({ ...state, app: { ...state.app, screen: SCREEN.MODE_SELECT }, progress: { quizByLevel: { 1: ['mudah'], 2: [], 3: [] } }, session: { ...state.session, results: ['AG'] } }));
  resetSession();
  assert.equal(getState().app.screen, SCREEN.MODE_SELECT);
  assert.deepEqual(getState().progress.quizByLevel[1], ['mudah']);
  assert.deepEqual(getState().session.results, []);
});
