import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProgress, saveProgress, emptyProgress } from '../js/core/storage.js';

const storage = (initial = null) => {
  let value = initial;
  return { getItem: () => value, setItem: (_key, next) => { value = next; } };
};
const all = ['mudah', 'normal', 'sukar'];

test('progres kosong, rusak, dan penyimpanan terlarang aman', () => {
  assert.deepEqual(emptyProgress(), { quizByLevel: { 1: [], 2: [], 3: [] }, learned: [], trials: { 1: 0, 2: 0, 3: 0 }, history: [] });
  assert.deepEqual(loadProgress(storage()), emptyProgress());
  assert.deepEqual(loadProgress(storage('{broken')), emptyProgress());
  assert.deepEqual(loadProgress(storage('{"quizByLevel":null}')), emptyProgress());
  const denied = { getItem: () => { throw Error('denied'); }, setItem: () => { throw Error('denied'); } };
  assert.deepEqual(loadProgress(denied), emptyProgress());
  assert.doesNotThrow(() => saveProgress(emptyProgress(), denied));
});

test('progres kuis tersimpan terpisah untuk tiap level', () => {
  const memory = storage();
  saveProgress({ ...emptyProgress(), quizByLevel: { 1: all, 2: ['mudah'], 3: [] } }, memory);
  assert.deepEqual(loadProgress(memory), { ...emptyProgress(), quizByLevel: { 1: all, 2: ['mudah'], 3: [] } });
});

test('progres disanitasi: tingkat asing dan urutan yang melompat dibuang', () => {
  assert.deepEqual(loadProgress(storage('{"quizByLevel":{"1":["unknown","mudah","mudah"],"2":["sukar"],"9":["mudah"]}}')), { ...emptyProgress(), quizByLevel: { 1: ['mudah'], 2: [], 3: [] } });
});

test('progres versi lama dipindahkan ke level 1 saja', () => {
  assert.deepEqual(loadProgress(storage('{"quizCompleted":["mudah","normal"],"bossPassed":false}')), { ...emptyProgress(), quizByLevel: { 1: ['mudah', 'normal'], 2: [], 3: [] } });
});

test('getter localStorage yang ditolak tidak mematikan pembukaan aplikasi', () => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw Error('denied'); } });
  try {
    assert.deepEqual(loadProgress(), emptyProgress());
    assert.doesNotThrow(() => saveProgress(emptyProgress()));
  } finally {
    if (prior) Object.defineProperty(globalThis, 'localStorage', prior);
    else delete globalThis.localStorage;
  }
});

test('bintang dan riwayat tersimpan; data rusak dibuang', () => {
  const memory = storage();
  const entry = { id: 5, at: 1700000000000, level: 2, kind: 'eksperimen', detail: '100 percobaan' };
  const progress = { ...emptyProgress(), learned: [1, 3], trials: { 1: 100, 2: 0, 3: 10000 }, history: [entry] };
  saveProgress(progress, memory);
  assert.deepEqual(loadProgress(memory), progress);
  const broken = '{"quizByLevel":{},"learned":[1,1,9,"2"],"trials":{"1":"x","2":-4,"3":99999},"history":[null,{"id":1},{"id":5,"at":1700000000000,"level":2,"kind":"eksperimen","detail":"100 percobaan"},{"id":6,"at":1e99,"level":1,"kind":"kuis","detail":"x"},{"id":7,"at":null,"level":1,"kind":"kuis","detail":"x"}]}';
  assert.deepEqual(loadProgress(storage(broken)), { ...emptyProgress(), learned: [1], trials: { 1: 0, 2: 0, 3: 10000 }, history: [entry] });
});
