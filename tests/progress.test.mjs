import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProgress, saveProgress } from '../js/core/storage.js';

const storage = (initial = null) => {
  let value = initial;
  return { getItem: () => value, setItem: (_key, next) => { value = next; } };
};

test('progres kosong, rusak, dan penyimpanan terlarang aman', () => {
  assert.deepEqual(loadProgress(storage()), { quizCompleted: [], bossPassed: false });
  assert.deepEqual(loadProgress(storage('{broken')), { quizCompleted: [], bossPassed: false });
  const denied = { getItem: () => { throw Error('denied'); }, setItem: () => { throw Error('denied'); } };
  assert.deepEqual(loadProgress(denied), { quizCompleted: [], bossPassed: false });
  assert.doesNotThrow(() => saveProgress({ quizCompleted: ['sukar'], bossPassed: true }, denied));
});

test('progres bertahan setelah disimpan dan disanitasi saat dimuat', () => {
  const memory = storage();
  saveProgress({ quizCompleted: ['mudah', 'normal', 'sukar'], bossPassed: true }, memory);
  assert.deepEqual(loadProgress(memory), { quizCompleted: ['mudah', 'normal', 'sukar'], bossPassed: true });
  assert.deepEqual(loadProgress(storage('{"quizCompleted":["unknown","mudah","mudah"],"bossPassed":"yes"}')), { quizCompleted: ['mudah'], bossPassed: false });
  assert.deepEqual(loadProgress(storage('{"quizCompleted":["sukar"],"bossPassed":true}')), { quizCompleted: [], bossPassed: false });
});

test('getter localStorage yang ditolak tidak mematikan pembukaan aplikasi', () => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw Error('denied'); } });
  try {
    assert.deepEqual(loadProgress(), { quizCompleted: [], bossPassed: false });
    assert.doesNotThrow(() => saveProgress({ quizCompleted: [], bossPassed: false }));
  } finally {
    if (prior) Object.defineProperty(globalThis, 'localStorage', prior);
    else delete globalThis.localStorage;
  }
});
