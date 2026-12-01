import test from 'node:test';
import assert from 'node:assert/strict';
import { startLearning, advanceLearning, startContest, advanceContest, QUIZ_QUESTIONS, submitQuizAnswer, submitBossAnswer } from '../js/core/gameFlow.js';

test('dua paket baru masuk Polya sesudah lemparan keempat', () => {
  let session = startLearning(2, 'learning-solo');
  for (const value of ['A', 'G', 'G']) {
    session = advanceLearning(session, value);
    assert.equal(session.phase, 'learning');
  }
  session = advanceLearning(session, 'A');
  assert.equal(session.phase, 'polya');
  assert.deepEqual(session.results, ['A', 'G', 'G', 'A']);
  assert.throws(() => advanceLearning(session, 'A'));
  assert.throws(() => startLearning(6, 'learning-solo'), RangeError);
});

test('kompetisi dua seri mengundi target baru, lalu tepat satu cocok menang', () => {
  let session = startContest();
  session = advanceContest(session, 'A');
  assert.equal(session.contest.target, 'A');
  for (const pair of [['G', 'G'], ['A', 'A']]) {
    session = advanceContest(session, pair[0]);
    session = advanceContest(session, pair[1]);
  }
  assert.equal(session.phase, 'target');
  assert.equal(session.contest.tieCount, 0);
  assert.equal(session.contest.history.length, 2);
  session = advanceContest(session, 'G');
  session = advanceContest(session, 'G');
  session = advanceContest(session, 'A');
  assert.equal(session.phase, 'winner');
  assert.equal(session.contest.winner, 'A');
  assert.equal(session.contest.history.length, 3);
});

test('jawaban kuis tidak dinilai dari kecocokan dugaan dan kesalahan tetap selesai', () => {
  assert.deepEqual(Object.keys(QUIZ_QUESTIONS), ['mudah', 'normal', 'sukar']);
  const progress = { quizCompleted: ['mudah', 'normal'], bossPassed: false };
  const result = submitQuizAnswer(progress, 'sukar', '1/2');
  assert.equal(result.correct, false);
  assert.deepEqual(result.progress.quizCompleted, ['mudah', 'normal', 'sukar']);
  assert.equal(submitQuizAnswer(progress, 'sukar', '0').correct, true);
  assert.throws(() => submitQuizAnswer({ quizCompleted: [], bossPassed: false }, 'sukar', '0'));
});

test('boss AG hanya terbuka dengan peluang tepat satu urutan', () => {
  const progress = { quizCompleted: ['mudah', 'normal', 'sukar'], bossPassed: false };
  assert.equal(submitBossAnswer(progress, '1/2').progress.bossPassed, false);
  assert.equal(submitBossAnswer(progress, '0,25').progress.bossPassed, true);
  assert.throws(() => submitBossAnswer({ quizCompleted: [], bossPassed: false }, '1/4'));
});
