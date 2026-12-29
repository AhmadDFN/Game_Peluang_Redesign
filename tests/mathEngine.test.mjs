import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleSpace, explainOutcome, parseProbability, isCorrectProbability, drawCoin, drawDie, evaluateContest } from '../js/core/mathEngine.js';

test('enumerasi urutan koin tidak menyatukan AG dengan GA', () => {
  assert.deepEqual(sampleSpace(1), ['A', 'G']);
  assert.deepEqual(sampleSpace(2), ['AA', 'AG', 'GA', 'GG']);
  assert.equal(sampleSpace(5).length, 32);
  assert.throws(() => sampleSpace(0), RangeError);
  assert.throws(() => sampleSpace(6), RangeError);
});

test('peluang urutan aktual menghitung satu dari empat', () => {
  assert.deepEqual(explainOutcome('AG'), { outcome: 'AG', matchingSamples: ['AG'], nE: 1, nS: 4, fraction: '1/4', percentage: 25 });
  assert.deepEqual(explainOutcome('GA').matchingSamples, ['GA']);
  assert.throws(() => explainOutcome('AX'), TypeError);
});

test('jawaban ekuivalen dan input rusak dibedakan', () => {
  for (const text of ['1/4', '0,25', '0.25', '25%', ' 1 / 4 ']) assert.equal(isCorrectProbability(text, 1, 4), true, text);
  for (const text of ['1/0', '', 'Infinity', 'satu per empat', '50%']) assert.equal(isCorrectProbability(text, 1, 4), false, text);
  assert.equal(parseProbability('0'), 0);
});

test('hasil acak dapat dipasok dan batasnya divalidasi', () => {
  assert.equal(drawCoin(() => 0), 'A');
  assert.equal(drawCoin(() => .99), 'G');
  assert.equal(drawDie(() => 0), 1);
  assert.equal(drawDie(() => .9999), 6);
  assert.throws(() => drawCoin(() => 1), RangeError);
  assert.throws(() => drawDie(() => -1), RangeError);
});

test('kompetisi hanya menang ketika tepat satu pemain memenuhi target', () => {
  assert.equal(evaluateContest('A', 'A', 'G'), 'A');
  assert.equal(evaluateContest('A', 'G', 'A'), 'B');
  assert.equal(evaluateContest('A', 'A', 'A'), 'tie');
  assert.equal(evaluateContest('A', 'G', 'G'), 'tie');
});

test('jawaban desimal dan persen boleh dibulatkan wajar, tetapi tidak terlalu kasar', () => {
  for (const [text, n, d] of [['8,33%', 1, 12], ['8,3%', 1, 12], ['0,0833', 1, 12], ['0,083', 1, 12], ['41,67%', 5, 12], ['0,417', 5, 12], ['2,78%', 1, 36], ['16,7%', 1, 6], ['100%', 1, 1], ['0%', 0, 1]])
    assert.equal(isCorrectProbability(text, n, d), true, text);
  for (const [text, n, d] of [['8%', 1, 12], ['0,08', 1, 12], ['8,34%', 1, 12], ['3%', 1, 36], ['0,3', 1, 4], ['99,9%', 1, 1], ['0,1%', 0, 1], ['9/100', 1, 12]])
    assert.equal(isCorrectProbability(text, n, d), false, text);
});
