import { GAME_MODE, SCREEN, SPLASH_DURATION_MS, maxPackagesFor } from './constants.js?v=r110';
import { loadPreferences, loadProgress, savePreferences, saveProgress } from './storage.js?v=r110';
import { playCoinPhase, setMuted } from './audioEngine.js?v=r110';
import { getState, resetSession, updateState } from './gameState.js?v=r110';
import { startLearning, advanceLearning, startContest, advanceContest, quizQuestionsFor, firstQuizLevel, nextQuizLevel, submitQuizAnswer } from './gameFlow.js?v=r110';
import { drawCoin, drawDie, explainOutcome, explainDiePair } from './mathEngine.js?v=r110';
import { runTrials, summarize, EXPERIMENT_EVENTS } from './experiment.js?v=r110';
import { clearHistory, markLearned, recordHistory, recordTrials, starsFor } from './progress.js?v=r110';
import { setVibration, vibrateLanding } from './haptics.js?v=r110';
import { initChartCursor } from '../ui/chart.js?v=r110';
import { formatNumber, formatPercent } from '../ui/format.js?v=r110';
import { drawSpinner, explainSpinnerPair } from './spinner.js?v=r110';
import { initInputHandlers } from '../ui/inputHandlers.js?v=r110';
import { experimentData, initRenderers } from '../ui/renderers.js?v=r110';
import { initScreenManager } from '../ui/screenManager.js?v=r110';
import { animateCoinToss, initCoinTilt } from '../levels/coinGate.js?v=r110';

const BOOK_COUNTDOWN_MS = 5000;
// Jeda agar pemain sempat melihat hasil sebelum lemparan berikutnya atau pop-up muncul.
const RESULT_PAUSE_MS = 1000;
// Harus sama dengan durasi animasi di css/arena.css.
const DICE_ROLL_MS = 720;
const SPINNER_SPIN_MS = 3400;
const TOSSABLE_PHASES = ['learning', 'target', 'contest-a', 'contest-b', 'quiz-ready'];

let bookCountdownInterval = null;
// Naik setiap kali permainan dimulai atau ditinggalkan; timer dari permainan lama menjadi tidak berlaku.
let run = 0;

const goTo = (screen, direction = 'forward') => {
  if (getState().app.screen === screen) return;
  const quizDialog = document.getElementById('quiz-dialog');
  if (quizDialog?.open && screen !== SCREEN.COIN_GATE) quizDialog.close();
  updateState((state) => ({ ...state, app: { ...state.app, screen, transitionDirection: direction } }));
};
const updateSession = (updater) => updateState((state) => ({ ...state, session: updater(state.session) }));
const updateApp = (patch) => updateState((state) => ({ ...state, app: { ...state.app, ...patch } }));
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menyimpan kemajuan; mengembalikan true bila ada bintang baru di level aktif.
const saveMilestone = (change) => {
  const { progress, session } = getState();
  const next = change(progress);
  saveProgress(next);
  updateState((state) => ({ ...state, progress: next }));
  return starsFor(next, session.activeLevel).total > starsFor(progress, session.activeLevel).total;
};
const historyEntry = (kind, detail, id = Date.now()) => ({ id, at: Date.now(), level: getState().session.activeLevel, kind, detail });

const later = (ms, callback) => {
  const owner = run;
  window.setTimeout(() => {
    if (owner === run && getState().app.screen === SCREEN.COIN_GATE) callback();
  }, ms);
};

const leaveGame = () => {
  run += 1;
  const { activeLevel, packageCount } = getState().session;
  goTo(SCREEN.MODE_SELECT, 'back');
  resetSession();
  updateSession((session) => ({ ...session, activeLevel, packageCount }));
};

const goBack = () => {
  const { screen, bookReturn, bookIntro } = getState().app;
  if (screen === SCREEN.COIN_GATE || screen === SCREEN.EXPERIMENT) return leaveGame();
  if (screen === SCREEN.FORMULA_BOOK) {
    stopBookCountdown();
    goTo(bookIntro ? SCREEN.LEVEL_SELECT : bookReturn, 'back');
    return resumeSystemTurn();
  }
  if (screen === SCREEN.MODE_SELECT) return goTo(SCREEN.LEVEL_SELECT, 'back');
  if (screen !== SCREEN.MAIN_MENU) return goTo(SCREEN.MAIN_MENU, 'back');
};

const openBook = () => {
  updateApp({ bookReturn: getState().app.screen, bookIntro: false });
  goTo(SCREEN.FORMULA_BOOK);
};

const bookCountdownActive = () => {
  const until = getState().session.bookCountdownUntil;
  return Boolean(until) && Date.now() < until;
};

function stopBookCountdown() {
  if (bookCountdownInterval) window.clearInterval(bookCountdownInterval);
  bookCountdownInterval = null;
  if (getState().session.bookCountdownUntil) updateSession((session) => ({ ...session, bookCountdownUntil: null }));
}

const startBookCountdown = () => {
  stopBookCountdown();
  updateSession((session) => ({ ...session, bookCountdownUntil: Date.now() + BOOK_COUNTDOWN_MS }));
  bookCountdownInterval = window.setInterval(() => {
    if (!bookCountdownActive()) return stopBookCountdown();
    updateSession((session) => ({ ...session }));
  }, 250);
};

const enterLevel = (level) => {
  run += 1;
  resetSession();
  updateSession((session) => ({ ...session, activeLevel: level }));
  updateApp({ bookReturn: SCREEN.MODE_SELECT, bookIntro: true });
  startBookCountdown();
  goTo(SCREEN.FORMULA_BOOK);
};

const leaveBook = () => {
  if (bookCountdownActive()) return;
  const { bookReturn, bookIntro } = getState().app;
  goTo(bookReturn, bookIntro ? 'forward' : 'back');
  resumeSystemTurn();
};

const completedQuiz = () => getState().progress.quizByLevel[getState().session.activeLevel] ?? [];

const startGame = (mode, friendMode = null) => {
  run += 1;
  const { activeLevel, packageCount } = getState().session;
  resetSession();
  updateSession((session) => ({ ...session, activeLevel, packageCount, mode, friendMode }));
  if (mode === GAME_MODE.QUIZ) {
    startQuizLevel(firstQuizLevel(quizQuestionsFor(activeLevel), completedQuiz()));
  } else if (friendMode === 'contest') {
    updateSession((session) => ({ ...session, ...startContest() }));
  } else {
    updateSession((session) => ({ ...session, ...startLearning(Math.min(packageCount, maxPackagesFor(activeLevel)), mode, maxPackagesFor(activeLevel)) }));
  }
  goTo(SCREEN.COIN_GATE);
  if (friendMode === 'contest') later(600, () => toss(true));
};

const openSheet = (pendingMode) => {
  updateSession((session) => ({ ...session, pendingMode, packageCount: Math.min(session.packageCount, maxPackagesFor(session.activeLevel)) }));
  document.querySelector('[data-action="start-learning"]')?.focus({ preventScroll: true });
};
const closeSheet = () => {
  const { pendingMode } = getState().session;
  updateSession((session) => ({ ...session, pendingMode: null }));
  document.querySelector(`[data-action="select-mode-${pendingMode}"]`)?.focus({ preventScroll: true });
};
const startLearningMode = () => {
  const { pendingMode } = getState().session;
  if (pendingMode === 'solo') startGame(GAME_MODE.LEARNING_SOLO);
  else if (pendingMode === 'friends') startGame(GAME_MODE.LEARNING_FRIENDS, 'learn');
};

// ─── Eksperimen Frekuensi ────────────────────────────────────────────────────
const emptyExperiment = (event) => ({ id: Date.now(), event, results: [], checkpoints: [], table: false });
const updateExperiment = (patch) => updateSession((session) => ({ ...session, newStar: false, experiment: { ...session.experiment, ...patch } }));

const startExperiment = () => {
  run += 1;
  const { activeLevel, packageCount } = getState().session;
  resetSession();
  updateSession((session) => ({ ...session, activeLevel, packageCount, experiment: emptyExperiment(EXPERIMENT_EVENTS[activeLevel][0].id) }));
  goTo(SCREEN.EXPERIMENT);
};

// Satu entri riwayat per eksperimen; diperbarui saat percobaan bertambah atau kejadian diganti.
const recordExperiment = () => {
  const { session } = getState();
  const { id, results } = session.experiment;
  if (!results.length) return false;
  const { event } = experimentData(session);
  const detail = `${formatNumber(results.length)} percobaan · ${event.label} ${formatPercent(summarize(results, event).value)}`;
  return saveMilestone((progress) => recordHistory(recordTrials(progress, session.activeLevel, results.length), historyEntry('eksperimen', detail, id)));
};

const runExperiment = (count) => {
  const { session, app } = getState();
  const { experiment, activeLevel } = session;
  if (app.screen !== SCREEN.EXPERIMENT) return;
  const results = runTrials(activeLevel, experiment.results, count);
  if (results.length === experiment.results.length) return;
  updateExperiment({ results, checkpoints: [...experiment.checkpoints, results.length] });
  playCoinPhase('coinImpact');
  vibrateLanding(navigator, reducedMotion());
  if (recordExperiment()) updateSession((current) => ({ ...current, newStar: true }));
};

const startQuizLevel = (quizLevel) => updateSession((session) => ({
  ...session, phase: 'guess', guess: null, results: [], quizLevel, quizFeedback: null, quizAttempts: 0, quizAsked: session.quizAsked + 1
}));

const systemTurn = (session) => session.phase === 'target'
  || (session.phase === 'learning' && session.mode === GAME_MODE.LEARNING_SOLO && session.turn === 'B');

// Bila buku dibuka saat giliran Komputer, lemparannya dilanjutkan setelah pemain kembali.
const resumeSystemTurn = () => {
  if (getState().app.screen === SCREEN.COIN_GATE && systemTurn(getState().session)) later(600, () => toss(true));
};

function toss(fromSystem = false) {
  const { session, app } = getState();
  if (session.tossing || app.screen !== SCREEN.COIN_GATE || !TOSSABLE_PHASES.includes(session.phase)) return;
  if (fromSystem !== systemTurn(session)) return;
  const owner = run;
  const outcome = session.activeLevel === 3 ? drawSpinner() : session.activeLevel === 2 ? drawDie() : drawCoin();
  const complete = () => { if (owner === run) finishToss(outcome); };
  updateSession((current) => ({ ...current, tossing: true, hintOpen: false, tossResult: outcome }));
  if (session.activeLevel === 2 || session.activeLevel === 3) {
    playCoinPhase('coinLaunch');
    const duration = session.activeLevel === 3 ? SPINNER_SPIN_MS : DICE_ROLL_MS;
    later(reducedMotion() ? 120 : duration, () => { playCoinPhase('coinImpact'); complete(); });
  } else if (!animateCoinToss([outcome], complete)) {
    updateSession((current) => ({ ...current, tossing: false }));
  }
}

const explainPackages = ({ activeLevel, packageCount, results }) => Array.from({ length: packageCount }, (_, i) => {
  const pair = results.slice(i * 2, i * 2 + 2);
  return activeLevel === 3 ? explainSpinnerPair(...pair) : activeLevel === 2 ? explainDiePair(...pair) : explainOutcome(pair.join(''));
});

function finishToss(outcome) {
  vibrateLanding(navigator, reducedMotion());
  const session = { ...getState().session, tossing: false };
  if (session.phase === 'learning') {
    const next = { ...advanceLearning(session, outcome), polyaOpen: false };
    if (next.phase === 'polya') next.explanations = explainPackages(next);
    if (next.phase === 'polya') {
      const name = next.mode === GAME_MODE.LEARNING_SOLO ? 'Mandiri' : 'Bergantian';
      next.newStar = saveMilestone((progress) => recordHistory(markLearned(progress, next.activeLevel), historyEntry('belajar', `${name} · ${next.packageCount} paket`)));
    }
    updateSession(() => next);
    if (next.phase === 'polya') later(RESULT_PAUSE_MS, () => setPolyaOpen(true));
    else if (systemTurn(next)) later(RESULT_PAUSE_MS, () => toss(true));
  } else if (session.phase === 'quiz-ready') {
    updateSession(() => ({ ...session, phase: 'question', results: [outcome] }));
    later(RESULT_PAUSE_MS, showQuizQuestion);
  } else {
    const next = advanceContest(session, outcome);
    if (next.phase === 'winner') saveMilestone((progress) => recordHistory(progress, historyEntry('kompetisi', `Pemain ${next.contest.winner} menang`)));
    updateSession(() => next);
    if (systemTurn(next)) later(RESULT_PAUSE_MS, () => toss(true));
  }
}

const setPolyaOpen = (polyaOpen) => {
  if (getState().session.phase !== 'polya') return;
  updateSession((session) => ({ ...session, polyaOpen }));
  document.querySelector(polyaOpen ? '.polya-modal-close' : '[data-action="reopen-polya"]')?.focus({ preventScroll: true });
};

// ─── Dialog kuis ─────────────────────────────────────────────────────────────
const quizPart = (selector) => document.getElementById('quiz-dialog').querySelector(selector);

const feedbackText = (feedback, question) => {
  if (!feedback) return '';
  if (feedback === 'correct') return `Benar! Jawaban: ${question.answer}. ${question.reason}`;
  if (feedback === 'hint') return `Belum tepat. Petunjuk: ${question.hint}`;
  return `Belum tepat. Jawaban: ${question.answer}. ${question.reason} Tulis jawaban ini untuk melanjutkan.`;
};

const renderQuizDialog = () => {
  const { quizLevel, activeLevel, quizFeedback } = getState().session;
  const question = quizQuestionsFor(activeLevel)[quizLevel];
  const correct = quizFeedback === 'correct';
  quizPart('[data-question]').textContent = question.question;
  quizPart('[data-quiz-feedback]').textContent = feedbackText(quizFeedback, question);
  quizPart('[data-quiz-fields]').hidden = false;
  quizPart('input').readOnly = correct;
  quizPart('[data-quiz-submit]').hidden = correct;
  quizPart('[data-quiz-next]').hidden = !correct;
  quizPart('[data-quiz-next]').textContent = nextQuizLevel(quizQuestionsFor(activeLevel), quizLevel) ? 'Soal berikutnya' : 'Lihat ringkasan';
};

const showQuizQuestion = () => {
  const dialog = document.getElementById('quiz-dialog');
  if (dialog.open || getState().session.phase !== 'question') return;
  if (!getState().session.quizFeedback) quizPart('input').value = '';
  renderQuizDialog();
  dialog.showModal();
  quizPart(getState().session.quizFeedback === 'correct' ? '[data-quiz-next]' : 'input').focus();
};

const submitQuiz = () => {
  const { session, progress } = getState();
  if (!document.getElementById('quiz-dialog').open || session.phase !== 'question' || session.quizFeedback === 'correct') return;
  const answer = quizPart('input').value;
  if (!answer.trim()) { quizPart('[data-quiz-feedback]').textContent = 'Isi jawaban terlebih dahulu.'; return; }
  const level = session.activeLevel;
  const result = submitQuizAnswer({ quizCompleted: progress.quizByLevel[level] }, session.quizLevel, answer, quizQuestionsFor(level));
  const nextProgress = { ...progress, quizByLevel: { ...progress.quizByLevel, [level]: result.progress.quizCompleted } };
  saveProgress(nextProgress);
  const attempts = session.quizAttempts + 1;
  const newStar = starsFor(nextProgress, level).quiz && !starsFor(progress, level).quiz;
  updateState((state) => ({ ...state, progress: nextProgress, session: { ...state.session,
    newStar: state.session.newStar || newStar,
    quizAttempts: attempts,
    quizFeedback: result.correct ? 'correct' : attempts === 1 ? 'hint' : 'answer',
    quizCorrect: state.session.quizCorrect + (result.correct && attempts === 1 ? 1 : 0)
  } }));
  // Dicatat saat soal terakhir benar, bukan saat ringkasan dibuka, karena ringkasan bisa dilewati.
  if (result.correct && !nextQuizLevel(quizQuestionsFor(level), session.quizLevel)) {
    const { quizCorrect, quizAsked } = getState().session;
    saveMilestone((current) => recordHistory(current, historyEntry('kuis', `Benar pada percobaan pertama ${quizCorrect} dari ${quizAsked}`)));
  }
  renderQuizDialog();
  if (result.correct) quizPart('[data-quiz-next]').focus();
  else quizPart('input').select();
};

const showQuizSummary = () => {
  const { quizCorrect, quizAsked, newStar } = getState().session;
  updateSession((session) => ({ ...session, quizSummaryShown: true }));
  quizPart('[data-question]').textContent = 'Semua soal selesai!';
  quizPart('[data-quiz-feedback]').textContent = `Benar pada percobaan pertama: ${quizCorrect} dari ${quizAsked} soal.${newStar ? ' ★ Bintang Kuis didapat!' : ''}`;
  quizPart('[data-quiz-fields]').hidden = true;
  quizPart('[data-quiz-submit]').hidden = true;
  quizPart('[data-quiz-next]').textContent = 'Kembali ke Pilih Mode';
  quizPart('[data-quiz-next]').focus();
};

const advanceQuiz = () => {
  const { session } = getState();
  if (session.quizFeedback !== 'correct') return;
  const next = nextQuizLevel(quizQuestionsFor(session.activeLevel), session.quizLevel);
  if (next) {
    document.getElementById('quiz-dialog').close();
    return startQuizLevel(next);
  }
  return session.quizSummaryShown ? leaveGame() : showQuizSummary();
};

// Menutup lapisan teratas. Mengembalikan true bila ada yang ditutup.
const dismissOverlay = () => {
  const dialog = document.querySelector('dialog[open]');
  if (dialog) {
    if (getState().session.quizSummaryShown && dialog.id === 'quiz-dialog') leaveGame();
    else dialog.close();
    return true;
  }
  const { polyaOpen, hintOpen, pendingMode } = getState().session;
  if (pendingMode) { closeSheet(); return true; }
  if (polyaOpen) { setPolyaOpen(false); return true; }
  if (hintOpen) { updateSession((session) => ({ ...session, hintOpen: false })); return true; }
  return false;
};

const toggleInspect = () => {
  if (getState().session.tossing) return;
  const inspecting = document.querySelector('[data-coin]')?.classList.toggle('is-inspecting');
  document.querySelector('[data-action="inspect-coin"]')?.setAttribute('aria-pressed', String(Boolean(inspecting)));
};

const changeCount = (step) => updateSession((session) => ({
  ...session, packageCount: Math.max(1, Math.min(maxPackagesFor(session.activeLevel), session.packageCount + step))
}));

const guess = (value) => updateSession((session) => session.phase === 'guess' ? { ...session, guess: value, phase: 'quiz-ready' } : session);

const ACTIONS = {
  'dismiss': () => { if (!dismissOverlay()) goBack(); },
  'go-back': goBack,
  'skip-splash': () => { if ([SCREEN.SPLASH_UNIPMA, SCREEN.SPLASH_GAME].includes(getState().app.screen)) goTo(SCREEN.MAIN_MENU); },
  'go-level-select': () => goTo(SCREEN.LEVEL_SELECT),
  'go-credits': () => goTo(SCREEN.CREDITS),
  'show-level-info': () => document.getElementById('level-info')?.showModal(),
  'select-level-1': () => enterLevel(1),
  'select-level-2': () => enterLevel(2),
  'select-level-3': () => enterLevel(3),
  'go-formula-book': () => { if (!getState().session.tossing) openBook(); },
  'leave-book': leaveBook,
  'toggle-mute': () => {
    const isMuted = !getState().app.isMuted;
    setMuted(isMuted);
    savePreferences({ isMuted, isVibrationOn: getState().app.isVibrationOn });
    updateApp({ isMuted });
  },
  'go-history': () => goTo(SCREEN.HISTORY),
  'toggle-vibration': () => {
    const isVibrationOn = !getState().app.isVibrationOn;
    setVibration(isVibrationOn);
    savePreferences({ isMuted: getState().app.isMuted, isVibrationOn });
    updateApp({ isVibrationOn });
    vibrateLanding(navigator, reducedMotion());
  },
  'ask-clear-history': () => document.getElementById('clear-history')?.showModal(),
  'clear-history': () => {
    const progress = clearHistory(getState().progress);
    saveProgress(progress);
    updateState((state) => ({ ...state, progress }));
    // Tombol pembuka dialog sudah hilang; fokus dipindahkan setelah dialog tertutup.
    window.setTimeout(() => document.getElementById('history-title')?.focus(), 0);
  },
  'close-sheet': closeSheet,
  'start-learning': startLearningMode,
  'select-mode-experiment': startExperiment,
  'toggle-experiment-table': () => updateExperiment({ table: !getState().session.experiment.table }),
  'reset-experiment': () => updateExperiment({ ...emptyExperiment(getState().session.experiment.event), table: getState().session.experiment.table }),
  ...Object.fromEntries(Object.values(EXPERIMENT_EVENTS).flat().map(({ id }) => [`experiment-event-${id}`, () => { updateExperiment({ event: id }); recordExperiment(); }])),
  ...Object.fromEntries([10, 100, 1000].map((count) => [`run-${count}`, () => runExperiment(count)])),
  'count-dec': () => changeCount(-1),
  'count-inc': () => changeCount(1),
  'select-mode-solo': () => openSheet('solo'),
  'select-mode-friends': () => openSheet('friends'),
  'select-mode-contest': () => startGame(GAME_MODE.LEARNING_FRIENDS, 'contest'),
  'select-mode-quiz': () => startGame(GAME_MODE.QUIZ),
  'inspect-coin': toggleInspect,
  'show-coin-hint': () => { if (!getState().session.tossing) updateSession((session) => ({ ...session, hintOpen: !session.hintOpen })); },
  'close-polya': () => setPolyaOpen(false),
  'reopen-polya': () => setPolyaOpen(true),
  'guess-A': () => guess('A'),
  'guess-G': () => guess('G'),
  'toss-coin': () => toss(),
  'open-quiz-question': showQuizQuestion,
  'quiz-next': advanceQuiz,
  'contest-replay': () => startGame(GAME_MODE.LEARNING_FRIENDS, 'contest')
};
const handleAction = (action) => ACTIONS[action]?.();

const advanceSplash = () => {
  const { screen } = getState().app;
  if (screen === SCREEN.SPLASH_UNIPMA) {
    goTo(SCREEN.SPLASH_GAME);
    window.setTimeout(advanceSplash, SPLASH_DURATION_MS);
  } else if (screen === SCREEN.SPLASH_GAME) goTo(SCREEN.MAIN_MENU);
};

// Tombol back Android (plugin @capacitor/app): tutup pop-up, mundur satu layar, atau keluar dari menu utama.
const initHardwareBack = () => {
  const app = window.Capacitor?.Plugins?.App;
  if (!app?.addListener) return;
  app.addListener('backButton', () => {
    const { screen } = getState().app;
    if (dismissOverlay()) return;
    if (screen === SCREEN.MAIN_MENU || screen === SCREEN.SPLASH_UNIPMA || screen === SCREEN.SPLASH_GAME) app.exitApp();
    else goBack();
  });
};

const init = () => {
  const preferences = loadPreferences();
  setMuted(preferences.isMuted);
  setVibration(preferences.isVibrationOn);
  updateState((state) => ({ ...state, progress: loadProgress(), app: { ...state.app, isMuted: preferences.isMuted, isVibrationOn: preferences.isVibrationOn } }));
  initScreenManager();
  initRenderers();
  initInputHandlers(handleAction);
  initCoinTilt();
  initChartCursor(() => experimentData(getState().session));
  initHardwareBack();
  document.addEventListener('change', (event) => {
    const value = event.target.closest('[data-guess-select]')?.value;
    if (value) guess(Number(value));
  });
  // Escape pada dialog kuis: tutup saja; tombol "Buka Pertanyaan" di arena membukanya lagi.
  document.getElementById('quiz-dialog').addEventListener('cancel', (event) => { event.preventDefault(); dismissOverlay(); });
  document.getElementById('quiz-form').addEventListener('submit', (event) => { event.preventDefault(); submitQuiz(); });
  window.addEventListener('beforeunload', (event) => {
    if (getState().app.screen !== SCREEN.COIN_GATE) return;
    event.preventDefault();
    event.returnValue = '';
  });
  window.setTimeout(advanceSplash, SPLASH_DURATION_MS);
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
