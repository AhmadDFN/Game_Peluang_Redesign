import test from 'node:test';
import assert from 'node:assert/strict';
import { getState } from '../js/core/gameState.js';
import * as controllerState from '../js/core/gameState.js?v=r110';
import { initScreenManager } from '../js/ui/screenManager.js';
import { emptyProgress } from '../js/core/storage.js';
import { renderAll } from '../js/ui/renderers.js?v=r110';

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
    assert.equal((target.innerHTML.match(/class="score-card/g) || []).length, 2);
    assert.match(target.innerHTML, /Paket 2 dari 2/);
    assert.match(target.innerHTML, /Pemain A/);
    assert.match(target.innerHTML, /Komputer/);
    assert.match(target.innerHTML, /class="outcome-chip">A</);
    assert.match(target.innerHTML, /class="outcome-chip">G</);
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

test('kompetisi menampilkan hasil A/B di papan skor dan mempertahankan status permainan', () => {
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
      contest: { target: 'A', a: 'G', b: null, tieCount: 1, winner: null, history: [] }
    } });
    assert.equal((target.innerHTML.match(/class="score-card/g) || []).length, 2);
    assert.match(target.innerHTML, /Pemain A/);
    assert.match(target.innerHTML, /Pemain B/);
    assert.match(target.innerHTML, /class="outcome-chip">G</);
    assert.match(target.innerHTML, /class="score-target"><h2>Target<\/h2><p>Angka \(A\)/);
    assert.match(target.innerHTML, /Hasil: Gambar \(G\)/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session,
      mode: 'learning-friends', friendMode: 'contest', phase: 'contest-a',
      contest: { target: 'A', a: null, b: null, tieCount: 1, winner: null, history: [{ target: 'A', a: 'G', b: 'G', result: 'tie' }] }
    } });
    assert.match(target.innerHTML, /Seri 1 dari 2/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session,
      mode: 'learning-friends', friendMode: 'contest', phase: 'winner',
      contest: { target: 'A', a: 'A', b: 'G', tieCount: 0, winner: 'A', history: [{ target: 'A', a: 'A', b: 'G', result: 'A' }] }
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
    renderAll({ ...state, app: { ...state.app, screen: 'mode-select' }, session: { ...state.session, activeLevel: 2, mode: null }, progress: emptyProgress() });
    assert.match(targets.get('mode-select').innerHTML, /Buku Teori Dadu/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-solo"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-quiz"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-friends"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-contest"/);
    assert.match(targets.get('mode-select').innerHTML, /data-action="select-mode-experiment"/);
    assert.doesNotMatch(targets.get('mode-select').innerHTML, /Tantang Soal Boss|terkunci/);
    renderAll({ ...state, app: { ...state.app, screen: 'level-select' }, progress: emptyProgress() });
    assert.match(targets.get('level-select').innerHTML, /data-action="select-level-2"/);
    assert.match(targets.get('level-select').innerHTML, /data-action="select-level-3"/);
    assert.doesNotMatch(targets.get('level-select').innerHTML, /terkunci|Boss diperlukan/);
    renderAll({ ...state, app: { ...state.app, screen: 'mode-select' }, session: { ...state.session, activeLevel: 3, mode: null }, progress: emptyProgress() });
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
    assert.match(countdownMarkup, /role="status" aria-label="Buku wajib dibaca, lanjut dalam [1-5] detik">[1-5]<\/span>/);
    assert.equal((countdownMarkup.match(/Buku wajib dibaca, lanjut dalam/g) || []).length, 1);
    assert.equal((countdownMarkup.match(/class="book-countdown-number"/g) || []).length, 1);
    assert.match(countdownMarkup, /12 sektor/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, activeLevel: 3, mode: 'learning-solo', phase: 'learning', packageCount: 1, results: [], turn: 'A' } });
    assert.match(targets.get('coin-gate').innerHTML, /Arena Spinner/);
    assert.match(targets.get('coin-gate').innerHTML, /data-spinner-wheel/);
    assert.match(targets.get('coin-gate').innerHTML, /Putar Spinner/);
    assert.match(targets.get('coin-gate').innerHTML, /Level 3 · Belajar Mandiri/);
    assert.equal((targets.get('coin-gate').innerHTML.match(/class="spinner-sector/g) || []).length, 12);
    assert.doesNotMatch(targets.get('coin-gate').innerHTML, /data-coin-row|dalang-hand/);
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, activeLevel: 3, mode: 'learning-solo', phase: 'polya', packageCount: 1, results: [3, 7], turn: 'A', explanations: [] } });
    assert.match(targets.get('coin-gate').innerHTML, /Hasil: Krisna/);
    assert.equal((targets.get('coin-gate').innerHTML.match(/spinner-sector is-target/g) || []).length, 1);
    assert.match(targets.get('coin-gate').innerHTML, /--needle-final:210deg/);
    assert.match(targets.get('coin-gate').innerHTML, /outcome-thumb" src="[^"]*w04\.webp/);
    assert.match(targets.get('coin-gate').innerHTML, /outcome-thumb" src="[^"]*w08\.webp/);
  } finally { globalThis.document = prior; }
});

test('arena dadu memakai layar yang sama dan menunjukkan kubus enam sisi', () => {
  const target = { innerHTML: '', querySelector() { return null; }, contains() { return false; } };
  const prior = globalThis.document;
  globalThis.document = { querySelector: (selector) => selector === '[data-screen="coin-gate"] [data-render]' ? target : null, activeElement: null };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, activeLevel: 2, mode: 'learning-solo', phase: 'learning', packageCount: 1, results: [5], turn: 'B' } });
    assert.match(target.innerHTML, /Arena Dadu/);
    assert.match(target.innerHTML, /Level 2 · Belajar Mandiri/);
    assert.match(target.innerHTML, /data-dice-scene/);
    assert.equal((target.innerHTML.match(/class="dice-cube-face dice-face-/g) || []).length, 6);
    assert.match(target.innerHTML, /show-5/);
    assert.match(target.innerHTML, /Dadu menunjukkan 5/);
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
    const quiz = { ...state, app: { ...state.app, screen: 'coin-gate' }, session: { ...state.session, mode: 'quiz', phase: 'guess', quizLevel: 'normal', tossing: true } };
    renderAll(quiz);
    assert.equal(target.innerHTML, '<p>old</p>');
    tossing = false;
    renderAll({ ...quiz, session: { ...quiz.session, tossing: false } });
    assert.match(target.innerHTML, /Duga A/);
  } finally { globalThis.document = prior; }
});

const renderScreen = (screen, session, app = {}, progress = undefined) => {
  const target = { innerHTML: '', querySelector() { return null; }, contains() { return false; } };
  const prior = globalThis.document;
  globalThis.document = { querySelector: (selector) => selector === `[data-screen="${screen}"] [data-render]` ? target : null, activeElement: null };
  try {
    const state = getState();
    renderAll({ ...state, app: { ...state.app, screen, ...app }, session: { ...state.session, ...session }, progress: progress ?? emptyProgress() });
    return target.innerHTML;
  } finally { globalThis.document = prior; }
};

test('koin menghadapkan sisi yang sama dengan hasil lemparan', () => {
  const play = (results) => renderScreen('coin-gate', { activeLevel: 1, mode: 'learning-friends', friendMode: 'learn', phase: 'learning', packageCount: 2, turn: 'A', results });
  assert.match(play([]), /--coin-face-angle:0deg/);
  assert.match(play(['G', 'A']), /--coin-face-angle:0deg/);
  assert.match(play(['A', 'G']), /--coin-face-angle:180deg/);
  assert.match(play(['A', 'G']), /Hasil: Gambar \(G\)/);
});

test('tombol lempar nonaktif saat animasi berjalan dan saat giliran Komputer', () => {
  const base = { activeLevel: 2, mode: 'learning-solo', phase: 'learning', packageCount: 1, results: [], turn: 'A' };
  const disabled = /data-action="toss-coin" aria-disabled="true"/;
  assert.doesNotMatch(renderScreen('coin-gate', base), disabled);
  assert.match(renderScreen('coin-gate', { ...base, tossing: true, tossResult: 3 }), disabled);
  assert.match(renderScreen('coin-gate', { ...base, turn: 'B', results: [2] }), disabled);
});

test('hasil dadu tidak terbaca sebelum dadu berhenti', () => {
  const html = renderScreen('coin-gate', { activeLevel: 2, mode: 'learning-friends', friendMode: 'learn', phase: 'learning', packageCount: 1, results: [], turn: 'A', tossing: true, tossResult: 3 });
  assert.match(html, /Dadu sedang dilempar…/);
  assert.doesNotMatch(html, /Hasil: Mata 3|Dadu menunjukkan 3/);
});

test('latar pembuktian Polya hanya menutup bila latarnya sendiri yang ditekan', () => {
  const html = renderScreen('coin-gate', { activeLevel: 1, mode: 'learning-solo', phase: 'polya', packageCount: 1, results: ['A', 'G'], polyaOpen: true, explanations: [{ outcome: 'AG', matchingSamples: ['AG'], nE: 1, nS: 4, fraction: '1/4', percentage: 25 }] });
  assert.match(html, /data-action="close-polya" data-action-self/);
  assert.match(html, /= 1\/4 = 25%/);
});

test('jumlah paket baru ditanyakan setelah mode belajar dipilih', () => {
  const before = renderScreen('mode-select', { activeLevel: 2 });
  assert.doesNotMatch(before, /data-package-count|data-action="start-learning"/);
  const sheet = renderScreen('mode-select', { activeLevel: 2, pendingMode: 'solo', packageCount: 3 });
  assert.match(sheet, /1 paket = dua lemparan · maksimum 3/);
  assert.match(sheet, /data-package-count>3</);
  assert.match(sheet, /data-action="count-inc" aria-label="Tambah jumlah paket" aria-disabled="true"/);
  assert.match(sheet, /data-action="start-learning"/);
});

test('kartu level menampilkan bintang yang sudah diraih', () => {
  const html = renderScreen('level-select', {}, {}, { ...emptyProgress(), learned: [2], trials: { 1: 0, 2: 100, 3: 0 } });
  assert.equal((html.match(/aria-label="2 dari 3 bintang"/g) || []).length, 1);
  assert.equal((html.match(/aria-label="0 dari 3 bintang"/g) || []).length, 2);
});

test('eksperimen menampilkan frekuensi relatif di samping peluang teoretis', () => {
  const html = renderScreen('experiment', { activeLevel: 1, experiment: { id: 1, event: 'angka', results: ['A', 'G', 'A', 'A'], checkpoints: [4], table: false } });
  assert.match(html, /<h2>Muncul<\/h2><p>3 dari 4</);
  assert.match(html, /75,0%/);
  assert.match(html, /1\/2 = 50,0%/);
  for (const count of [10, 100, 1000]) assert.match(html, new RegExp(`data-action="run-${count}"`));
});

test('tabel eksperimen menghitung ulang data yang sama saat kejadian diganti', () => {
  const experiment = { id: 1, results: ['A', 'G', 'A', 'A'], checkpoints: [2, 4], table: true };
  assert.match(renderScreen('experiment', { activeLevel: 1, experiment: { ...experiment, event: 'angka' } }), /<td>4<\/td><td>3<\/td><td>75,0%<\/td>/);
  assert.match(renderScreen('experiment', { activeLevel: 1, experiment: { ...experiment, event: 'gambar' } }), /<td>4<\/td><td>1<\/td><td>25,0%<\/td>/);
});

test('tombol percobaan nonaktif pada batas maksimum', () => {
  const html = renderScreen('experiment', { activeLevel: 1, experiment: { id: 1, event: 'angka', results: Array(10000).fill('A'), checkpoints: [10000], table: false } });
  assert.equal((html.match(/data-action="run-\d+" aria-disabled="true"/g) || []).length, 3);
});

test('riwayat menampilkan kegiatan dengan aman dan keadaan kosong', () => {
  assert.match(renderScreen('history', {}), /Belum ada kegiatan/);
  const html = renderScreen('history', {}, { isVibrationOn: true }, { ...emptyProgress(), history: [{ id: 1, at: 1700000000000, level: 3, kind: 'kuis', detail: '<img src=x>' }] });
  assert.match(html, /Arena Spinner/);
  assert.match(html, /&lt;img src=x&gt;/);
  assert.match(html, /role="switch" aria-checked="true"/);
});

test('tabel eksperimen menaruh hasil terbaru di baris pertama', () => {
  const html = renderScreen('experiment', { activeLevel: 1, experiment: { id: 1, event: 'angka', results: ['A', 'G', 'A', 'A'], checkpoints: [2, 4], table: true } });
  assert.ok(html.indexOf('<td>4</td>') < html.indexOf('<td>2</td>'));
});
