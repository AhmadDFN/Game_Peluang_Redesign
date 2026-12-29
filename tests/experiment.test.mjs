import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_TRIALS, EXPERIMENT_EVENTS, runTrials, summarize, frequencySeries, yMaxFor } from '../js/core/experiment.js';

const event = (level, id) => EXPERIMENT_EVENTS[level].find((item) => item.id === id);
const seeded = (seed = 7) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

test('peluang tiap kejadian sama dengan hitungan atas seluruh ruang sampel', () => {
  const spaces = { 1: ['A', 'G'], 2: [1, 2, 3, 4, 5, 6], 3: Array.from({ length: 12 }, (_, i) => i) };
  for (const level of [1, 2, 3]) for (const item of EXPERIMENT_EVENTS[level]) {
    const cocok = spaces[level].filter(item.matches).length;
    assert.equal(cocok / spaces[level].length, item.numerator / item.denominator, `${level}/${item.id}`);
  }
});

test('percobaan menambah hasil tanpa mengubah hasil lama', () => {
  const first = runTrials(2, [], 10, seeded());
  const next = runTrials(2, first, 100, seeded(3));
  assert.equal(first.length, 10);
  assert.equal(next.length, 110);
  assert.deepEqual(next.slice(0, 10), first);
  assert.ok(next.every((value) => value >= 1 && value <= 6));
});

test('percobaan berhenti tepat di batas maksimum', () => {
  const almost = Array(MAX_TRIALS - 5).fill('A');
  assert.equal(runTrials(1, almost, 1000, seeded()).length, MAX_TRIALS);
});

test('ringkasan menghitung frekuensi relatif', () => {
  assert.deepEqual(summarize(['A', 'G', 'A', 'A'], event(1, 'angka')), { n: 4, count: 3, value: 0.75 });
  assert.deepEqual(summarize([], event(1, 'angka')), { n: 0, count: 0, value: null });
});

test('deret grafik memakai frekuensi kumulatif dan selalu memuat titik terakhir', () => {
  assert.deepEqual(frequencySeries(['A', 'G', 'G', 'A'], event(1, 'angka')), [{ n: 1, value: 1 }, { n: 2, value: 0.5 }, { n: 3, value: 1 / 3 }, { n: 4, value: 0.5 }]);
  const results = runTrials(1, [], 5000, seeded());
  const series = frequencySeries(results, event(1, 'angka'));
  assert.ok(series.length <= 121);
  assert.equal(series[0].n, 10);
  assert.deepEqual(series.at(-1), { n: 5000, value: summarize(results, event(1, 'angka')).value });
});

test('makin banyak percobaan, frekuensi relatif makin dekat ke peluang teoretis', () => {
  for (const level of [1, 2, 3]) for (const item of EXPERIMENT_EVENTS[level]) {
    const { value } = summarize(runTrials(level, [], MAX_TRIALS, seeded()), item);
    assert.ok(Math.abs(value - item.numerator / item.denominator) < 0.02, `${level}/${item.id}: ${value}`);
  }
});

test('skala tegak memuat seluruh garis dan tidak melewati 100%', () => {
  const abimanyu = event(3, 'abimanyu');
  assert.equal(yMaxFor([{ n: 10, value: 0 }], abimanyu), 0.2);
  assert.equal(yMaxFor([{ n: 10, value: 0.3 }], abimanyu), 0.4);
  assert.equal(yMaxFor([{ n: 1, value: 1 }], abimanyu), 1);
  assert.equal(yMaxFor([], event(1, 'angka')), 1);
});
