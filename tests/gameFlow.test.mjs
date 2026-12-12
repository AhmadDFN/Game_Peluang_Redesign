import test from 'node:test';
import assert from 'node:assert/strict';
import { startLearning, advanceLearning, startContest, advanceContest, QUIZ_QUESTIONS, submitQuizAnswer } from '../js/core/gameFlow.js';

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
  for (const level of [1, 2, 3]) {
    assert.equal(submitQuizAnswer({ quizCompleted: [] }, 'mudah', '0.5').correct, true, `Level ${level} harus dapat dimainkan tanpa prasyarat kuis`);
  }
  assert.throws(() => submitQuizAnswer({ quizCompleted: [] }, 'sukar', '0'));
});
