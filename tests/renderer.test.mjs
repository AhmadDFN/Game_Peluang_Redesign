import test from 'node:test';
import assert from 'node:assert/strict';
import { getState } from '../js/core/gameState.js';
import * as controllerState from '../js/core/gameState.js?v=nw3';
import { initScreenManager } from '../js/ui/screenManager.js';
import { renderAll } from '../js/ui/renderers.js?v=nw30';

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

test('panel belajar menampilkan hasil lemparan kedua pemain saat fase learning', () => {
  const target = { innerHTML: '', querySelector() { return null; }, contains() { return false; } };
  const prior = globalThis.document;
  globalThis.document = {
    querySelector: (selector) => selector === '[data-screen="coin-gate"] [data-render]' ? target : null,
    activeElement: null
  };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session,
      mode: 'learning-solo', phase: 'learning', packageCount: 2, turn: 'A', results: ['A', 'G']
    } });
    assert.match(target.innerHTML, /learning-history-float/);
    assert.match(target.innerHTML, /learning-history-card/);
    assert.equal((target.innerHTML.match(/class="learning-panel learning-history-card"/g) || []).length, 2);
    assert.match(target.innerHTML, /Pemain A/);
    assert.match(target.innerHTML, /Komputer/);
    assert.match(target.innerHTML, /A/);
    assert.match(target.innerHTML, /G/);
  } finally { globalThis.document = prior; }
});

test('kredit menampilkan identitas programmer dan owner dengan data yang diberikan', () => {
  const target = { innerHTML: '', querySelector() { return null; }, contains() { return false; } };
  const prior = globalThis.document;
  globalThis.document = {
    querySelector: (selector) => selector === '[data-screen="credits"] [data-render]' ? target : null,
    activeElement: null
  };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen: 'credits' } });
    assert.ok(target.innerHTML.indexOf('Founder') < target.innerHTML.indexOf('Programmer'));
    for (const value of ['Ahmad Dany Fathin Nawwaf A.md.', '2605101063L', 'Teknik Informatika', 'Programmer', 'Alfina Pristya Rahmawati', '2302110027', 'Pendidikan Matematika', 'Founder', 'Universitas PGRI Madiun (UNIPMA)', 'Dikembangkan oleh']) {
      assert.ok(target.innerHTML.includes(value), `missing credit: ${value}`);
    }
  } finally { globalThis.document = prior; }
});

test('kompetisi menampilkan hasil A/B dalam kartu samping dan mempertahankan status permainan', () => {
  const target = { innerHTML: '', querySelector() { return null; }, contains() { return false; } };
  const prior = globalThis.document;
  globalThis.document = {
    querySelector: (selector) => selector === '[data-screen="coin-gate"] [data-render]' ? target : null,
    activeElement: null
  };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session,
      mode: 'learning-friends', friendMode: 'contest', phase: 'contest-b',
      contest: { target: 'AG', a: 'AG', b: 'GA', tieCount: 1, winner: null, history: [] }
    } });
    assert.equal((target.innerHTML.match(/class="learning-panel learning-history-card"/g) || []).length, 2);
    assert.match(target.innerHTML, /Pemain A/);
    assert.match(target.innerHTML, /Pemain B/);
    assert.match(target.innerHTML, /AG/);
    assert.match(target.innerHTML, /GA/);
    assert.match(target.innerHTML, /Target sistem/);
    assert.match(target.innerHTML, /Seri berturut-turut: 1 \/ 2/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session,
      mode: 'learning-friends', friendMode: 'contest', phase: 'contest-result',
      contest: { target: 'AG', a: 'AG', b: 'GA', tieCount: 0, winner: 'A', history: [{ a: 'AG', b: 'GA', result: 'A' }] }
    } });
    assert.match(target.innerHTML, /Pemain A menang/);
    assert.match(target.innerHTML, /Coba Lagi/);
  } finally { globalThis.document = prior; }
});

test('semua level dapat dimainkan langsung; kuis tetap opsional dan spinner memakai layar yang sama', () => {
  const targets = new Map(['mode-select', 'formula-book', 'level-select', 'coin-gate'].map((screen) => [screen, { innerHTML: '', querySelector() { return null; }, contains() { return false; } }]));
  const prior = globalThis.document;
  globalThis.document = {
    querySelector: (selector) => [...targets].find(([screen]) => selector === `[data-screen="${screen}"] [data-render]`)?.[1] || null,
    activeElement: null
  };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen: 'mode-select' }, session: { ...state.session, activeLevel: 2, mode: null }, progress: { quizCompleted: [], bossPassed: false } });
    assert.match(targets.get('mode-select').innerHTML, /Buku Teori Dadu/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-solo"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-quiz"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-friends"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-contest"/);
    assert.match(targets.get('mode-select').innerHTML, /Kejadian n \(1–3\)/);
    assert.doesNotMatch(targets.get('mode-select').innerHTML, /Tantang Soal Boss|terkunci/);
    renderAll({ ...state, app: { ...state.app, screen: 'level-select' }, progress: { quizCompleted: [], bossPassed: false } });
    assert.match(targets.get('level-select').innerHTML, /Level 2 · Permainan terbuka/);
    assert.match(targets.get('level-select').innerHTML, /Level 3 · Permainan terbuka/);
    assert.doesNotMatch(targets.get('level-select').innerHTML, /terkunci|Boss diperlukan/);
    renderAll({ ...state, app: { ...state.app, screen: 'mode-select' }, session: { ...state.session, activeLevel: 3, mode: null }, progress: { quizCompleted: [], bossPassed: false } });
    assert.match(targets.get('mode-select').innerHTML, /Buku Teori Spinner/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-solo"/);
    assert.doesNotMatch(targets.get('mode-select').innerHTML, /Level 3 belum dapat dimainkan/);
    renderAll({ ...state, app: { ...state.app, screen: 'formula-book' }, session: { ...state.session, activeLevel: 2 } });
    targets.get('formula-book').innerHTML = '';
    const bookState = { ...state, app: { ...state.app, screen: 'formula-book', bookReturn: 'mode-select' }, session: { ...state.session, activeLevel: 3 } };
    renderAll(bookState);
    assert.match(targets.get('formula-book').innerHTML, /Teori Peluang Spinner/);
    const countdownState = { ...state, app: { ...state.app, screen: 'formula-book', bookReturn: 'mode-select' }, session: { ...state.session, activeLevel: 3, bookCountdownUntil: Date.now() + 4000 } };
    renderAll(countdownState);
    const countdownMarkup = targets.get('formula-book').innerHTML;
    assert.match(countdownMarkup, /role="status" aria-label="Buku wajib dibaca, lanjut dalam [1-5] detik">[1-5]<\/div>/);
    assert.equal((countdownMarkup.match(/Buku wajib dibaca, lanjut dalam/g) || []).length, 1);
    assert.equal((countdownMarkup.match(/class="book-countdown-number"/g) || []).length, 1);
    assert.match(countdownMarkup, /12 sektor/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, activeLevel: 3, mode: 'learning-solo', phase: 'learning', packageCount: 1, results: [], turn: 'A', spinnerResult: null, spinnerSpinning: false } });
    assert.match(targets.get('coin-gate').innerHTML, /Arena Spinner/);
    assert.match(targets.get('coin-gate').innerHTML, /data-spinner-wheel/);
    assert.match(targets.get('coin-gate').innerHTML, /Putar Spinner/);
    assert.match(targets.get('coin-gate').innerHTML, /Level 3 · Belajar Peluang/);
    assert.equal((targets.get('coin-gate').innerHTML.match(/class="spinner-sector/g) || []).length, 12);
    assert.doesNotMatch(targets.get('coin-gate').innerHTML, /data-coin-row|dalang-hand/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, activeLevel: 3, mode: 'learning-solo', phase: 'polya', packageCount: 1, results: [3, 7], turn: 'A', spinnerResult: 7, spinnerSpinning: false, explanations: [] } });
    assert.match(targets.get('coin-gate').innerHTML, /Hasil: Krisna/);
    assert.equal((targets.get('coin-gate').innerHTML.match(/spinner-sector is-target/g) || []).length, 1);
    assert.match(targets.get('coin-gate').innerHTML, /--needle-final:210deg/);
    assert.match(targets.get('coin-gate').innerHTML, /<p>W4<\/p>/);
    assert.match(targets.get('coin-gate').innerHTML, /<p>W8<\/p>/);
  } finally { globalThis.document = prior; }
});

test('arena dadu memakai layar yang sama dan menunjukkan kubus enam sisi', () => {
  const target = { innerHTML: '', querySelector() { return null; }, contains() { return false; } };
  const prior = globalThis.document;
  globalThis.document = { querySelector: (selector) => selector === '[data-screen="coin-gate"] [data-render]' ? target : null, activeElement: null };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, activeLevel: 2, mode: 'learning-solo', phase: 'learning', packageCount: 1, results: [], turn: 'A', dieResult: 5, dieRolling: false } });
    assert.match(target.innerHTML, /Arena Dadu/);
    assert.match(target.innerHTML, /Level 2 · Belajar Peluang/);
    assert.match(target.innerHTML, /data-dice-scene/);
    assert.equal((target.innerHTML.match(/class="dice-cube-face dice-face-/g) || []).length, 6);
    assert.match(target.innerHTML, /show-5/);
    assert.match(target.innerHTML, /Lempar Dadu/);
    assert.doesNotMatch(target.innerHTML, /data-coin-row|dalang-hand|data-spinner-wheel/);
  } finally { globalThis.document = prior; }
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
