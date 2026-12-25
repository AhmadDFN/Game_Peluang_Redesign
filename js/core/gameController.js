import { GAME_MODE, MAX_PACKAGES, SCREEN, SPLASH_DURATION_MS, maxPackagesFor } from './constants.js?v=nw6';
import { loadPreferences, loadProgress, savePreferences, saveProgress } from './storage.js?v=nw2';
import { setMuted } from './audioEngine.js?v=nw4';
import { getState, resetSession, updateState } from './gameState.js?v=nw4';
import { startLearning, advanceLearning, startContest, advanceContest, QUIZ_QUESTIONS, quizQuestionsFor, submitQuizAnswer } from './gameFlow.js?v=nw5';
import { drawCoin, drawDie, explainOutcome, explainDiePair } from './mathEngine.js?v=nw6';
import { drawSpinner, explainSpinnerGuess, explainSpinnerPair, SPINNER_WAYANG } from './spinner.js?v=nw6';
import { initInputHandlers } from '../ui/inputHandlers.js?v=nw3';
import { initRenderers } from '../ui/renderers.js?v=nw31';
import { initScreenManager } from '../ui/screenManager.js?v=nw3';
import { animateCoinToss, initCoinTilt } from '../levels/coinGate.js?v=nw2';

let busy = false;
let bookReturn = SCREEN.MODE_SELECT;
const BOOK_AUTO_OPEN_COUNTDOWN_MS = 5000;
let bookCountdownTimer = null;
let bookCountdownInterval = null;

const goTo = (screen, direction = 'forward') => {
  const state = getState();
  if (getState().app.screen === screen) return;
  const quizDialog = document.getElementById('quiz-dialog');
  if (quizDialog?.open && screen !== SCREEN.COIN_GATE) quizDialog.close();
  updateState((state) => ({ ...state, app: { ...state.app, screen, transitionDirection: direction } }));
};
const updateSession = (updater) => updateState((state) => ({ ...state, session: updater(state.session) }));
const goBack = () => {
  const screen = getState().app.screen;
  if (screen === SCREEN.COIN_GATE) {
    busy = false;
    const level = getState().session.activeLevel;
    resetSession();
    updateSession((session) => ({ ...session, activeLevel: level }));
    return goTo(SCREEN.MODE_SELECT, 'back');
  }
  if (screen === SCREEN.FORMULA_BOOK) return goTo(bookReturn, 'back');
  if (screen === SCREEN.MODE_SELECT) return goTo(SCREEN.LEVEL_SELECT, 'back');
  if (screen === SCREEN.LEVEL_SELECT || screen === SCREEN.CREDITS) return goTo(SCREEN.MAIN_MENU, 'back');
  if (screen !== SCREEN.MAIN_MENU) return goTo(SCREEN.MAIN_MENU, 'back');
};

const openBook = () => {
  bookReturn = getState().app.screen;
  updateState((state) => ({ ...state, app: { ...state.app, bookReturn } }));
  goTo(SCREEN.FORMULA_BOOK);
};

const bookCountdownActive = () => {
  const until = getState().session.bookCountdownUntil;
  return Boolean(until) && Date.now() < until;
};

const finishBookCountdown = () => {
  bookCountdownTimer = null;
  if (bookCountdownInterval) { window.clearInterval(bookCountdownInterval); bookCountdownInterval = null; }
  updateSession((session) => ({ ...session, bookCountdownUntil: null }));
};

const startBookCountdown = () => {
  updateSession((session) => ({ ...session, bookCountdownUntil: Date.now() + BOOK_AUTO_OPEN_COUNTDOWN_MS }));
  if (bookCountdownTimer) window.clearTimeout(bookCountdownTimer);
  if (bookCountdownInterval) window.clearInterval(bookCountdownInterval);
  bookCountdownTimer = window.setTimeout(finishBookCountdown, BOOK_AUTO_OPEN_COUNTDOWN_MS);
  bookCountdownInterval = window.setInterval(() => {
    if (!bookCountdownActive()) { finishBookCountdown(); return; }
    updateSession((session) => ({ ...session }));
  }, 250);
};

const enterModeSelect = () => {
  updateSession((session) => ({ ...session, bookCountdownUntil: null }));
  bookReturn = SCREEN.MODE_SELECT;
  updateState((state) => ({ ...state, app: { ...state.app, bookReturn } }));
  goTo(SCREEN.MODE_SELECT, 'back');
};

const enterLevel = (level) => {
  resetSession();
  updateSession((session) => ({ ...session, activeLevel: level }));
  bookReturn = SCREEN.MODE_SELECT;
  updateState((state) => ({ ...state, app: { ...state.app, bookReturn } }));
  goTo(SCREEN.FORMULA_BOOK);
  startBookCountdown();
};

const startGame = () => {
  const { activeLevel, mode, friendMode, packageCount } = getState().session;
  if (!mode) return;
  if (activeLevel === 3) {
    updateSession((session) => ({ ...session, spinnerResult: null, spinnerSpinning: false }));
  }
  if (mode === GAME_MODE.QUIZ) {
    const next = Object.keys(quizQuestionsFor(activeLevel)).find((level) => !getState().progress.quizCompleted.includes(level));
    updateSession((session) => ({ ...session, phase: 'guess', guess: null, quizLevel: next || 'sukar', quizFeedback: null }));
  } else if (friendMode === 'contest') {
    updateSession((session) => ({ ...session, ...startContest() }));
  } else {
    updateSession((session) => ({ ...session, ...startLearning(packageCount, mode, maxPackagesFor(activeLevel)) }));
  }
  goTo(SCREEN.COIN_GATE);
  if (friendMode === 'contest') window.setTimeout(() => { if (getState().app.screen === SCREEN.COIN_GATE) playCoin(true); }, 360);
};

const showQuizQuestion = () => {
  const dialog = document.getElementById('quiz-dialog');
  const level = getState().session.activeLevel;
  const questions = quizQuestionsFor(level);
  const question = questions[getState().session.quizLevel];
  const feedback = getState().session.quizFeedback;
  dialog.querySelector('[data-question]').textContent = question.question;
  dialog.querySelector('[data-quiz-feedback]').textContent = feedback ? `${feedback.correct ? 'Benar!' : 'Belum tepat.'} Jawaban: ${question.answer}. ${question.reason}` : '';
  const nextButton = dialog.querySelector('[data-quiz-next]');
  nextButton.hidden = !feedback;
  nextButton.textContent = 'Lanjut';
  if (!feedback) dialog.querySelector('input').value = '';
  dialog.showModal();
  (feedback ? nextButton : dialog.querySelector('input')).focus();
};

function playCoin(fromSystem = false) {
  const current = getState().session;
  if (busy || getState().app.screen !== SCREEN.COIN_GATE || !['learning', 'target', 'contest-a', 'contest-b', 'quiz-ready'].includes(current.phase)) return;
  if (!fromSystem && (current.phase === 'target' || (current.phase === 'learning' && current.mode === GAME_MODE.LEARNING_SOLO && current.turn === 'B'))) return;
  const spinnerLevel = current.activeLevel === 3;
  const diceLevel = current.activeLevel === 2;
  const coin = document.querySelector('[data-coin]');
  if (coin?.classList.contains('is-inspecting')) {
    coin.classList.remove('is-inspecting');
    const btn = document.querySelector('[data-action="inspect-coin"]');
    if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.textContent = 'Lihat kedua sisi'; }
  }
  busy = true;
  const outcome = spinnerLevel ? drawSpinner() : diceLevel ? drawDie() : drawCoin();
  const started = spinnerLevel
    ? animateSpinnerToss(outcome, () => finishToss(outcome))
    : diceLevel
      ? animateDiceToss(outcome, () => finishToss(outcome))
      : animateCoinToss([outcome], () => finishToss(outcome));
  if (!started) busy = false;
}

function finishToss(outcome) {
  busy = false;
  if (getState().app.screen !== SCREEN.COIN_GATE) return;
  const session = getState().session;
  if (session.phase === 'learning') {
    const next = advanceLearning(session, outcome);
    if (next.phase === 'polya') next.explanations = Array.from({ length: next.packageCount }, (_, i) => {
      const pair = next.results.slice(i * 2, i * 2 + 2);
      return session.activeLevel === 3 ? explainSpinnerPair(...pair) : session.activeLevel === 2 ? explainDiePair(...pair) : explainOutcome(pair.join(''));
    });
    updateSession(() => next);
    if (next.phase === 'learning') {
      updateSession((s) => ({ ...s, turnNotice: true }));
      window.setTimeout(() => { if (getState().app.screen === SCREEN.COIN_GATE) updateSession((s) => ({ ...s, turnNotice: false })); }, 1400);
    }
    if (next.phase === 'learning' && next.mode === GAME_MODE.LEARNING_SOLO && next.turn === 'B') {
      window.setTimeout(() => { if (getState().app.screen === SCREEN.COIN_GATE) playCoin(true); }, 360);
    }
  } else if (session.phase === 'quiz-ready') {
    updateSession((s) => ({ ...s, phase: 'question', results: [outcome] }));
    showQuizQuestion();
  } else {
    const next = advanceContest(session, outcome);
    updateSession(() => next);
    if (next.phase === 'target') window.setTimeout(() => { if (getState().app.screen === SCREEN.COIN_GATE) playCoin(true); }, 360);
  }
}

const animateSpinnerToss = (result, onComplete) => {
  const wheel = document.querySelector('[data-spinner-wheel]');
  if (!wheel || wheel.classList.contains('is-spinning')) return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = document.querySelector('[data-coin-result]');
  if (label) label.textContent = 'Wayang sedang diputar…';
  updateSession((session) => ({ ...session, spinnerResult: result, spinnerSpinning: true }));
  // Durasi harus sama dengan transition roda di redesign.css (3.4s) agar hasil baru muncul setelah roda berhenti.
  window.setTimeout(() => {
    updateSession((session) => ({ ...session, spinnerSpinning: false }));
    if (getState().app.screen === SCREEN.COIN_GATE) onComplete();
  }, reduced ? 120 : 3400);
  return true;
};

const animateDiceToss = (result, onComplete) => {
  const scene = document.querySelector('[data-dice-scene]');
  if (!scene || scene.classList.contains('is-rolling')) return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = document.querySelector('[data-coin-result]');
  if (label) label.textContent = 'Dadu sedang dilempar…';
  updateSession((session) => ({ ...session, dieResult: result, dieRolling: true }));
  // Durasi harus sama dengan animasi dice-tumble di redesign.css (720ms).
  window.setTimeout(() => {
    updateSession((session) => ({ ...session, dieRolling: false }));
    if (getState().app.screen === SCREEN.COIN_GATE) onComplete();
  }, reduced ? 120 : 720);
  return true;
};

const submitQuiz = () => {
  const dialog = document.getElementById('quiz-dialog');
  if (!dialog.open) return;
  const session = getState().session;
  const feedback = dialog.querySelector('[data-quiz-feedback]');
  // Jawaban benar mengunci dialog; jawaban salah boleh dicoba ulang.
  if (session.quizFeedback?.correct) return;
  if (session.quizFeedback) {
    updateSession((state) => ({ ...state, session: { ...state.session, quizFeedback: null } }));
    feedback.textContent = '';
  }
  const answer = dialog.querySelector('input').value;
  if (!answer.trim()) { feedback.textContent = 'Isi jawaban terlebih dahulu.'; return; }
  const result = submitQuizAnswer(getState().progress, session.quizLevel, answer, quizQuestionsFor(session.activeLevel));
  saveProgress(result.progress);
  updateState((state) => ({ ...state, progress: result.progress, session: { ...state.session, quizFeedback: result, quizCorrect: (state.session.quizCorrect || 0) + (result.correct ? 1 : 0) } }));
  feedback.textContent = `${result.correct ? 'Benar!' : 'Belum tepat.'} Jawaban: ${result.question.answer}. ${result.question.reason}${result.correct ? '' : ' Perbaiki jawaban lalu periksa lagi.'}`;
  dialog.querySelector('[data-quiz-next]').hidden = false;
  dialog.querySelector('[data-quiz-next]').focus();
};

const handleAction = (action) => {
  if (action === 'go-back' || action === 'go-main-menu') {
    if (getState().app.screen === SCREEN.FORMULA_BOOK) {
      if (bookCountdownActive()) return;
      return bookReturn === SCREEN.MODE_SELECT ? enterModeSelect() : goTo(bookReturn, 'back');
    }
    return goBack();
  }
  if (action === 'skip-splash') return skipSplash();
  if (action === 'go-level-select') return goTo(SCREEN.LEVEL_SELECT);
  if (action === 'go-credits') return goTo(SCREEN.CREDITS);
  if (action === 'show-level-info') return document.getElementById('level-info')?.showModal();
  if (action === 'select-level-1') return enterLevel(1);
  if (action === 'select-level-2') {
    return enterLevel(2);
  }
  if (action === 'select-level-3') return enterLevel(3);
  if (action === 'go-formula-book') { if (!busy) return openBook(); return; }
  if (action === 'start-game') {
    if (getState().app.screen === SCREEN.FORMULA_BOOK) {
      if (bookCountdownActive()) return;
      return bookReturn === SCREEN.MODE_SELECT ? enterModeSelect() : goTo(bookReturn, 'back');
    }
    return startGame();
  }
  if (action === 'toggle-mute') {
    const isMuted = !getState().app.isMuted;
    setMuted(isMuted); savePreferences({ isMuted });
    return updateState((state) => ({ ...state, app: { ...state.app, isMuted } }));
  }
  if (action.startsWith('set-count-')) {
    const value = action === 'set-count-custom' ? Number(document.querySelector('[data-count-input]')?.value) : Number(action.slice(10));
    const limit = maxPackagesFor(getState().session.activeLevel);
    if (!Number.isInteger(value) || value < 1 || value > limit) {
      document.querySelector('[data-count-error]').textContent = `Masukkan bilangan bulat 1 sampai ${limit}.`;
      return;
    }
    return updateSession((session) => ({ ...session, packageCount: value, customCount: action === 'set-count-custom' }));
  }
  if (action === 'select-mode-solo') { updateSession((s) => ({ ...s, mode: GAME_MODE.LEARNING_SOLO, friendMode: null })); return startGame(); }
  if (action === 'select-mode-friends') { updateSession((s) => ({ ...s, mode: GAME_MODE.LEARNING_FRIENDS, friendMode: 'learn' })); return startGame(); }
  if (action === 'select-mode-contest') { updateSession((s) => ({ ...s, mode: GAME_MODE.LEARNING_FRIENDS, friendMode: 'contest' })); return startGame(); }
  if (action === 'select-mode-quiz') { updateSession((s) => ({ ...s, mode: GAME_MODE.QUIZ, friendMode: null, quizCorrect: 0, quizSummaryShown: false })); return startGame(); }
  if (action === 'inspect-coin') {
    if (busy) return;
    const coin = document.querySelector('[data-coin]');
    const btn = document.querySelector('[data-action="inspect-coin"]');
    const inspecting = coin?.classList.toggle('is-inspecting');
    if (btn) btn.setAttribute('aria-pressed', String(inspecting));
    return;
  }
  if (action === 'show-coin-hint') return updateSession((s) => ({ ...s, hintOpen: !s.hintOpen }));
  if (action === 'close-polya') return updateSession((s) => ({ ...s, polyaOpen: false }));
  if (action === 'reopen-polya') return updateSession((s) => ({ ...s, polyaOpen: true }));
  if (action === 'guess-A' || action === 'guess-G') return updateSession((s) => s.phase === 'guess' ? { ...s, guess: action.at(-1), phase: 'quiz-ready' } : s);
  if (action.startsWith('guess-spinner-')) {
    const value = Number(action.slice('guess-spinner-'.length));
    if (!Number.isInteger(value) || value < 0 || value >= 12) return;
    return updateSession((s) => s.phase === 'guess' ? { ...s, guess: value, phase: 'quiz-ready' } : s);
  }
  if (action === 'toss-coin') return playCoin();
  if (action === 'open-quiz-question' && getState().session.phase === 'question') return showQuizQuestion();
  if (action === 'quiz-next') {
    const dialog = document.getElementById('quiz-dialog');
    const questions = quizQuestionsFor(getState().session.activeLevel);
    const next = Object.keys(questions).find((level) => !getState().progress.quizCompleted.includes(level));
    if (next) {
      dialog.close();
      return updateSession((s) => ({ ...s, quizLevel: next, quizFeedback: null, guess: null, results: [], phase: 'guess' }));
    }
    if (!getState().session.quizSummaryShown) {
      const total = Object.keys(questions).length;
      const correct = getState().session.quizCorrect || 0;
      updateSession((s) => ({ ...s, quizSummaryShown: true }));
      dialog.querySelector('[data-question]').textContent = 'Ringkasan Uji Pemahaman';
      dialog.querySelector('[data-quiz-feedback]').textContent = `Semua tingkat selesai. Jawaban benar ${correct} dari ${total} tingkat. Klik tombol di bawah untuk kembali ke Pilih Mode.`;
      dialog.querySelector('[data-quiz-next]').textContent = 'Kembali ke Pilih Mode';
      dialog.querySelector('[data-quiz-next]').focus();
      return;
    }
    dialog.close();
    const finishedLevel = getState().session.activeLevel;
    resetSession();
    updateSession((s) => ({ ...s, activeLevel: finishedLevel }));
    return goTo(SCREEN.MODE_SELECT, 'back');
  }
  if (action === 'contest-replay') { updateSession((s) => ({ ...s, ...startContest() })); return window.setTimeout(() => playCoin(true), 120); }
};

const advanceSplash = () => {
  const screen = getState().app.screen;
  if (screen === SCREEN.SPLASH_UNIPMA) {
    goTo(SCREEN.SPLASH_GAME);
    window.setTimeout(advanceSplash, SPLASH_DURATION_MS);
    return;
  }
  if (screen === SCREEN.SPLASH_GAME) goTo(SCREEN.MAIN_MENU);
};

// Klik/Enter pada layar splash mempercepat dua tahap splash sekaligus.
const skipSplash = () => { advanceSplash(); advanceSplash(); };

const startSplash = () => window.setTimeout(advanceSplash, SPLASH_DURATION_MS);

const init = () => {
  const preferences = loadPreferences();
  setMuted(preferences.isMuted);
  updateState((state) => ({ ...state, progress: loadProgress(), app: { ...state.app, isMuted: preferences.isMuted } }));
  initScreenManager(); initRenderers(); initInputHandlers(handleAction); initCoinTilt();
  // Tombol back hardware Android: tutup modal dulu, lalu kembali ke layar sebelumnya.
  // Di layar utama (tanpa riwayat) biarkan default Capacitor agar aplikasi keluar.
  const capacitor = window.Capacitor;
  if (capacitor?.Listeners?.addListener) {
    capacitor.Listeners.addListener('backButton', ({ canGoBack }) => {
      if (!canGoBack) return;
      document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
      handleAction('go-back');
    });
  }
  document.addEventListener('change', (event) => {
    const select = event.target.closest('[data-guess-select]');
    if (!select || !select.value) return;
    handleAction(`guess-spinner-${select.value}`);
  });
  const quizDialog = document.getElementById('quiz-dialog');
  quizDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  quizDialog.close();
  const session = getState().session;
  if (getState().app.screen === SCREEN.COIN_GATE && session.phase === 'question' && !session.quizFeedback) goBack();
});
  const quizInput = quizDialog.querySelector('input');
  quizInput.addEventListener('input', () => {
    // Mengetik jawaban baru membuka kesempatan periksa ulang setelah jawaban salah.
    if (!getState().session.quizFeedback || getState().session.quizFeedback.correct) return;
    updateSession((state) => ({ ...state, session: { ...state.session, quizFeedback: null } }));
    quizDialog.querySelector('[data-quiz-feedback]').textContent = '';
  });
document.getElementById('quiz-form').addEventListener('submit', (event) => { event.preventDefault(); submitQuiz(); });
  window.addEventListener('beforeunload', (event) => {
    if (getState().session.phase === 'idle') return;
    event.preventDefault();
    event.returnValue = '';
  });
  startSplash();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();