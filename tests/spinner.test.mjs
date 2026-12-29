import test from 'node:test';
import assert from 'node:assert/strict';
import { SPINNER_WAYANG, SPINNER_QUIZ_QUESTIONS, drawSpinner, explainSpinnerGuess, explainSpinnerPair } from '../js/core/spinner.js';
import { isCorrectProbability } from '../js/core/mathEngine.js';

test('spinner memiliki 12 wayang placeholder unik dan satu sumber data', () => {
  assert.equal(SPINNER_WAYANG.length, 12);
  assert.equal(new Set(SPINNER_WAYANG.map((item) => item.id)).size, 12);
  assert.ok(SPINNER_WAYANG.every((item) => item.name && item.label));
});

test('satu putaran memilih hasil secara merata dan menolak sumber acak di luar rentang', () => {
  assert.equal(drawSpinner(() => 0), 0);
  assert.equal(drawSpinner(() => .999999), 11);
  assert.throws(() => drawSpinner(() => 1), RangeError);
  assert.throws(() => drawSpinner(() => -1), RangeError);
});

test('penjelasan tebakan menunjukkan hasil dan peluang satu wayang dari dua belas', () => {
  assert.deepEqual(explainSpinnerGuess(4, 4), { correct: true, numerator: 1, denominator: 12, fraction: '1/12', percentage: '8,33%' });
  assert.deepEqual(explainSpinnerGuess(2, 4), { correct: false, numerator: 1, denominator: 12, fraction: '1/12', percentage: '8,33%' });
  assert.throws(() => explainSpinnerGuess(12, 0), RangeError);
});

test('dua putaran berurutan memakai ruang sampel 144 dan satu titik sampel', () => {
  assert.deepEqual(explainSpinnerPair(0, 0), { outcome: 'Yudhistira lalu Yudhistira', matchingSamples: ['(W1,W1)'], nE: 1, nS: 144, fraction: '1/144', percentage: 0.69 });
  assert.equal(explainSpinnerPair(3, 10).matchingSamples[0], '(W4,W11)');
  assert.throws(() => explainSpinnerPair(0, 12), RangeError);
  assert.throws(() => explainSpinnerPair('1', 2), RangeError);
});

test('soal spinner "wayang yang sama dua kali" dihitung 12 dari 144 pasangan', () => {
  const q = SPINNER_QUIZ_QUESTIONS.sukar;
  assert.equal(q.answer, '1/12');
  assert.equal(isCorrectProbability('1/12', q.numerator, q.denominator), true);
  assert.equal(isCorrectProbability('12/144', q.numerator, q.denominator), true);
  assert.equal(isCorrectProbability('1/144', q.numerator, q.denominator), false);
});
