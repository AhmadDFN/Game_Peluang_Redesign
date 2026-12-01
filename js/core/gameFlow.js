import { MAX_PACKAGES, GAME_MODE } from './constants.js?v=nw1';
import { evaluateContest, isCorrectProbability } from './mathEngine.js';

const coin = (value) => value === 'A' || value === 'G';

export function startLearning(packageCount, mode) {
  if (!Number.isInteger(packageCount) || packageCount < 1 || packageCount > MAX_PACKAGES) throw new RangeError('Pilih 1–5 kejadian.');
  if (mode !== GAME_MODE.LEARNING_SOLO && mode !== GAME_MODE.LEARNING_FRIENDS) throw new TypeError('Mode belajar tidak dikenal.');
  return { packageCount, mode, phase: 'learning', results: [], tossIndex: 0, turn: 'A' };
}

export function advanceLearning(session, outcome) {
  if (session.phase !== 'learning' || !coin(outcome)) throw new TypeError('Lemparan tidak sah.');
  const results = [...session.results, outcome];
  const tossIndex = results.length;
  return { ...session, results, tossIndex, turn: tossIndex % 2 ? 'B' : 'A', phase: tossIndex === session.packageCount * 2 ? 'polya' : 'learning', polyaOpen: tossIndex === session.packageCount * 2 };
}

export function startContest() {
  return { phase: 'target', contest: { target: null, a: null, b: null, tieCount: 0, winner: null, history: [] } };
}

export function advanceContest(session, outcome) {
  if (!coin(outcome)) throw new TypeError('Hasil harus A/G.');
  const contest = { ...session.contest };
  if (session.phase === 'target') return { ...session, phase: 'contest-a', contest: { ...contest, target: outcome, a: null, b: null, tieCount: 0 } };
  if (session.phase === 'contest-a') return { ...session, phase: 'contest-b', contest: { ...contest, a: outcome } };
  if (session.phase !== 'contest-b') throw new TypeError('Giliran tidak sah.');
  const result = evaluateContest(contest.target, contest.a, outcome);
  const history = [...contest.history, { target: contest.target, a: contest.a, b: outcome, result }];
  if (result !== 'tie') return { ...session, phase: 'winner', contest: { ...contest, b: outcome, winner: result, history } };
  const tieCount = contest.tieCount + 1;
  if (tieCount === 2) return { ...session, phase: 'target', contest: { ...contest, target: null, a: null, b: null, tieCount: 0, history } };
  return { ...session, phase: 'contest-a', contest: { ...contest, a: null, b: null, tieCount, history } };
}

export const QUIZ_QUESTIONS = Object.freeze({
  mudah: { question: 'Berapa peluang muncul Gambar dalam satu lemparan?', numerator: 1, denominator: 2, answer: '1/2', reason: 'S={A,G}; satu hasil adalah Gambar.' },
  normal: { question: 'Berapa peluang muncul Angka atau Gambar?', numerator: 1, denominator: 1, answer: '1', reason: 'Kedua hasil yang mungkin memenuhi kejadian ini.' },
  sukar: { question: 'Berapa peluang muncul Angka dan Gambar sekaligus dalam satu lemparan?', numerator: 0, denominator: 1, answer: '0', reason: 'Satu lemparan hanya menghasilkan satu sisi.' }
});

export function submitQuizAnswer(progress, level, answer) {
  if (!QUIZ_QUESTIONS[level]) throw new TypeError('Tingkat uji tidak dikenal.');
  const levels = Object.keys(QUIZ_QUESTIONS);
  if (levels.slice(0, levels.indexOf(level)).some((required) => !progress.quizCompleted.includes(required))) throw new Error('Selesaikan tingkat sebelumnya.');
  const question = QUIZ_QUESTIONS[level];
  return { correct: isCorrectProbability(answer, question.numerator, question.denominator), question,
    progress: { ...progress, quizCompleted: levels.filter((item) => progress.quizCompleted.includes(item) || item === level) } };
}

export function submitBossAnswer(progress, answer) {
  if (!progress.quizCompleted.includes('sukar')) throw new Error('Selesaikan uji Sukar terlebih dahulu.');
  const correct = isCorrectProbability(answer, 1, 4);
  return { correct, progress: { ...progress, bossPassed: progress.bossPassed || correct } };
}
