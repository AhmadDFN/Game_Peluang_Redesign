import test from 'node:test';
import assert from 'node:assert/strict';
import { startLearning, advanceLearning, startContest, advanceContest, QUIZ_QUESTIONS, quizQuestionsFor, submitQuizAnswer } from '../js/core/gameFlow.js';
import { maxPackagesFor, PACKAGE_LIMITS } from '../js/core/constants.js';
import { explainDiePair, DICE_QUIZ_QUESTIONS, outcomeMaxFor } from '../js/core/mathEngine.js';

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

test('spinner memakai mesin sesi yang sama: advanceLearning menerima indeks wayang', () => {
  let session = { ...startLearning(1, 'learning-solo'), activeLevel: 3 };
  session = advanceLearning(session, 3);
  assert.deepEqual(session.results, [3]);
  assert.equal(session.turn, 'B');
  session = advanceLearning(session, 7);
  assert.equal(session.phase, 'polya');
  assert.throws(() => advanceLearning({ ...startLearning(1, 'learning-solo'), activeLevel: 3 }, 12), TypeError);
  assert.throws(() => advanceLearning({ ...startLearning(1, 'learning-solo'), activeLevel: 3 }, 'X'), TypeError);
});

test('kompetisi wayang memakai target indeks dan aturan seri yang sama', () => {
  let session = { ...startContest(), activeLevel: 3 };
  session = advanceContest(session, 5);
  assert.equal(session.contest.target, 5);
  session = advanceContest(session, 5);
  session = advanceContest(session, 1);
  assert.equal(session.phase, 'winner');
  assert.equal(session.contest.winner, 'A');
});

test('kuis spinner memakai bank soal sendiri dengan penilaian peluang', () => {
  assert.deepEqual(Object.keys(quizQuestionsFor(3)), ['mudah', 'normal', 'sukar']);
  assert.deepEqual(Object.keys(quizQuestionsFor(1)), ['mudah', 'normal', 'sukar']);
  assert.notEqual(quizQuestionsFor(3).mudah.question, quizQuestionsFor(1).mudah.question);
  const progress = { quizCompleted: [], bossPassed: false };
  assert.equal(submitQuizAnswer(progress, 'mudah', '1/12', quizQuestionsFor(3)).correct, true);
  assert.equal(submitQuizAnswer(progress, 'mudah', '8,33%', quizQuestionsFor(3)).correct, false);
  assert.equal(submitQuizAnswer(progress, 'mudah', '1/2', quizQuestionsFor(3)).correct, false);
});

test('jawaban salah tidak menuntaskan tingkat dan boleh dicoba ulang', () => {
  assert.deepEqual(Object.keys(QUIZ_QUESTIONS), ['mudah', 'normal', 'sukar']);
  const progress = { quizCompleted: ['mudah', 'normal'], bossPassed: false };
  const wrong = submitQuizAnswer(progress, 'sukar', '1/2');
  assert.equal(wrong.correct, false);
  assert.deepEqual(wrong.progress.quizCompleted, ['mudah', 'normal']);
  assert.equal(submitQuizAnswer(progress, 'sukar', '1/2').progress.quizCompleted.includes('sukar'), false);
  const fixed = submitQuizAnswer(progress, 'sukar', '0');
  assert.equal(fixed.correct, true);
  assert.deepEqual(fixed.progress.quizCompleted, ['mudah', 'normal', 'sukar']);
  for (const level of [1, 2, 3]) {
    assert.equal(submitQuizAnswer({ quizCompleted: [] }, 'mudah', '0.5').correct, true, `Level ${level} harus dapat dimainkan tanpa prasyarat kuis`);
  }
  assert.throws(() => submitQuizAnswer({ quizCompleted: [] }, 'sukar', '0'));
});

test('batas kejadian per level: koin 5, dadu dan spinner 3', () => {
  assert.deepEqual(PACKAGE_LIMITS, { 1: 5, 2: 3, 3: 3 });
  assert.equal(maxPackagesFor(1), 5);
  assert.equal(maxPackagesFor(2), 3);
  assert.equal(maxPackagesFor(3), 3);
  assert.equal(maxPackagesFor(undefined), 5);
  assert.equal(startLearning(3, 'learning-solo', maxPackagesFor(3)).packageCount, 3);
  assert.throws(() => startLearning(4, 'learning-solo', maxPackagesFor(3)), RangeError);
  assert.doesNotThrow(() => startLearning(5, 'learning-solo', maxPackagesFor(1)));
  assert.throws(() => startLearning(6, 'learning-solo', maxPackagesFor(1)), RangeError);
});

test('dadu memakai mesin sesi yang sama dengan rentang 1–6 dan ruang sampel 36', () => {
  assert.equal(outcomeMaxFor(1), 2);
  assert.equal(outcomeMaxFor(2), 6);
  assert.equal(outcomeMaxFor(3), 12);
  assert.deepEqual(explainDiePair(1, 6), { outcome: '1 lalu 6', matchingSamples: ['1-6'], nE: 1, nS: 36, fraction: '1/36', percentage: 2.78 });
  assert.throws(() => explainDiePair(0, 3), RangeError);
  assert.throws(() => explainDiePair(1, 7), RangeError);
  assert.deepEqual(Object.keys(DICE_QUIZ_QUESTIONS), ['mudah', 'normal', 'sukar']);

  let session = { ...startLearning(1, 'learning-solo'), activeLevel: 2 };
  session = advanceLearning(session, 6);
  assert.deepEqual(session.results, [6]);
  session = advanceLearning(session, 2);
  assert.equal(session.phase, 'polya');
  assert.throws(() => advanceLearning({ ...startLearning(1, 'learning-solo'), activeLevel: 2 }, 7), TypeError);
  assert.throws(() => advanceLearning({ ...startLearning(1, 'learning-solo'), activeLevel: 2 }, 0), TypeError);
  assert.doesNotThrow(() => advanceLearning({ ...startLearning(1, 'learning-solo'), activeLevel: 1 }, 'A'));
  assert.throws(() => advanceLearning({ ...startLearning(1, 'learning-solo'), activeLevel: 1 }, 1), TypeError);
});
