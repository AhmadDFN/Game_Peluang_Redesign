import { MAX_PACKAGES, GAME_MODE } from './constants.js?v=r110';
import { evaluateContest, isCorrectProbability, isOutcomeFor, DICE_QUIZ_QUESTIONS } from './mathEngine.js?v=r110';
import { SPINNER_QUIZ_QUESTIONS } from './spinner.js?v=r110';

export function startLearning(packageCount, mode, maxPackages = MAX_PACKAGES) {
  const limit = Number.isInteger(maxPackages) && maxPackages > 0 ? Math.min(maxPackages, MAX_PACKAGES) : MAX_PACKAGES;
  if (!Number.isInteger(packageCount) || packageCount < 1 || packageCount > limit) throw new RangeError(`Pilih 1–${limit} kejadian.`);
  if (mode !== GAME_MODE.LEARNING_SOLO && mode !== GAME_MODE.LEARNING_FRIENDS) throw new TypeError('Mode belajar tidak dikenal.');
  return { packageCount, mode, phase: 'learning', results: [], tossIndex: 0, turn: 'A' };
}

export function advanceLearning(session, outcome) {
  if (session.phase !== 'learning' || !isOutcomeFor(session.activeLevel, outcome)) throw new TypeError('Lemparan tidak sah.');
  const results = [...session.results, outcome];
  const tossIndex = results.length;
  return { ...session, results, tossIndex, turn: tossIndex % 2 ? 'B' : 'A', phase: tossIndex === session.packageCount * 2 ? 'polya' : 'learning', polyaOpen: tossIndex === session.packageCount * 2 };
}

export function startContest() {
  return { phase: 'target', contest: { target: null, a: null, b: null, tieCount: 0, winner: null, history: [] } };
}

export function advanceContest(session, outcome) {
  if (!isOutcomeFor(session.activeLevel, outcome)) throw new TypeError('Hasil harus sah.');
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
  mudah: { question: 'Berapa peluang muncul Gambar dalam satu lemparan?', numerator: 1, denominator: 2, answer: '1/2', hint: 'Ada berapa sisi koin, dan berapa sisi yang bergambar?', reason: 'S={A,G}; satu hasil adalah Gambar.' },
  normal: { question: 'Berapa peluang muncul Angka atau Gambar?', numerator: 1, denominator: 1, answer: '1', hint: 'Adakah hasil lemparan koin selain Angka atau Gambar?', reason: 'Kedua hasil yang mungkin memenuhi kejadian ini.' },
  sukar: { question: 'Berapa peluang muncul Angka dan Gambar sekaligus dalam satu lemparan?', numerator: 0, denominator: 1, answer: '0', hint: 'Bisakah satu koin menunjukkan dua sisi dalam satu lemparan?', reason: 'Satu lemparan hanya menghasilkan satu sisi.' }
});

export const quizQuestionsFor = (activeLevel) => activeLevel === 3 ? SPINNER_QUIZ_QUESTIONS : activeLevel === 2 ? DICE_QUIZ_QUESTIONS : QUIZ_QUESTIONS;

export const firstQuizLevel = (questions, completed) => Object.keys(questions).find((level) => !completed.includes(level)) ?? Object.keys(questions)[0];
export const nextQuizLevel = (questions, level) => { const levels = Object.keys(questions); return levels[levels.indexOf(level) + 1] ?? null; };

// Hasil terakhir yang terlihat pemain; dipakai agar koin, dadu, dan spinner menampilkan hasil yang benar.
export function lastOutcome(session) {
  if (session.friendMode !== 'contest') return session.results.at(-1) ?? null;
  const { target, a, b, history } = session.contest;
  // Sesudah seri, giliran baru dimulai tanpa hasil; yang terakhir terlihat adalah lemparan Pemain B.
  const afterTie = target === null || session.contest.tieCount > 0;
  return b ?? a ?? (afterTie ? history.at(-1)?.b : target) ?? null;
}

export function submitQuizAnswer(progress, level, answer, questions = QUIZ_QUESTIONS) {
  if (!questions[level]) throw new TypeError('Tingkat uji tidak dikenal.');
  const levels = Object.keys(questions);
  if (levels.slice(0, levels.indexOf(level)).some((required) => !progress.quizCompleted.includes(required))) throw new Error('Selesaikan tingkat sebelumnya.');
  const question = questions[level];
  const correct = isCorrectProbability(answer, question.numerator, question.denominator);
  // Tingkat baru tuntas setelah jawaban benar; jawaban salah boleh dicoba ulang.
  return { correct, question,
    progress: { ...progress, quizCompleted: correct ? levels.filter((item) => progress.quizCompleted.includes(item) || item === level) : [...progress.quizCompleted] } };
}

