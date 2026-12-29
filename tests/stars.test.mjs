import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyProgress } from '../js/core/storage.js';
import { starsFor, markLearned, recordTrials, recordHistory, clearHistory, MAX_HISTORY } from '../js/core/progress.js';

const all = ['mudah', 'normal', 'sukar'];

test('tiap level punya tiga bintang yang diraih terpisah', () => {
  let progress = emptyProgress();
  assert.deepEqual(starsFor(progress, 1), { learn: false, experiment: false, quiz: false, total: 0 });
  progress = markLearned(progress, 1);
  progress = recordTrials(progress, 1, 100);
  assert.deepEqual(starsFor(progress, 1), { learn: true, experiment: true, quiz: false, total: 2 });
  progress = { ...progress, quizByLevel: { ...progress.quizByLevel, 1: all } };
  assert.equal(starsFor(progress, 1).total, 3);
  assert.equal(starsFor(progress, 2).total, 0);
});

test('bintang eksperimen baru didapat pada 100 percobaan dan tidak hilang oleh eksperimen pendek', () => {
  const progress = emptyProgress();
  assert.equal(starsFor(recordTrials(progress, 3, 99), 3).experiment, false);
  assert.equal(starsFor(recordTrials(recordTrials(progress, 3, 1000), 3, 10), 3).experiment, true);
});

test('menandai level yang sama dua kali tidak menggandakan', () => {
  assert.deepEqual(markLearned(markLearned(emptyProgress(), 2), 2).learned, [2]);
});

test('riwayat terbaru di atas, dibatasi, dan kegiatan yang sama diperbarui', () => {
  let progress = emptyProgress();
  for (let i = 1; i <= MAX_HISTORY + 5; i += 1) progress = recordHistory(progress, { id: i, at: i, level: 1, kind: 'kuis', detail: `ke-${i}` });
  assert.equal(progress.history.length, MAX_HISTORY);
  assert.equal(progress.history[0].id, MAX_HISTORY + 5);
  progress = recordHistory(progress, { id: MAX_HISTORY + 5, at: 99, level: 1, kind: 'kuis', detail: 'baru' });
  assert.equal(progress.history.length, MAX_HISTORY);
  assert.equal(progress.history[0].detail, 'baru');
});

test('menghapus riwayat tidak menghapus bintang', () => {
  const progress = clearHistory(recordHistory(markLearned(emptyProgress(), 1), { id: 1, at: 1, level: 1, kind: 'belajar', detail: 'x' }));
  assert.deepEqual(progress.history, []);
  assert.equal(starsFor(progress, 1).learn, true);
});
