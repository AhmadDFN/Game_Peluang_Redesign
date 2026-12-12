import { GAME_MODE, MAX_PACKAGES, SCREEN, SPLASH_DURATION_MS } from './constants.js?v=nw1';
import { loadPreferences, loadProgress, savePreferences, saveProgress } from './storage.js?v=nw1';
import { setMuted } from './audioEngine.js?v=nw1';
import { getState, resetSession, updateState } from './gameState.js?v=nw2';
import { startLearning, advanceLearning, startContest, advanceContest, QUIZ_QUESTIONS, submitQuizAnswer } from './gameFlow.js';
import { drawCoin, drawDie, explainOutcome } from './mathEngine.js';
import { drawSpinner } from './spinner.js';
import { initInputHandlers } from '../ui/inputHandlers.js?v=nw1';
import { initRenderers } from '../ui/renderers.js?v=nw11';
import { initScreenManager } from '../ui/screenManager.js?v=nw2';
import { animateCoinToss, initCoinTilt } from '../levels/coinGate.js?v=nw1';

let busy = false;
let bookReturn = SCREEN.MODE_SELECT;
const BOOK_AUTO_OPEN_COUNTDOWN_MS = 5000;
let bookCountdownTimer = null;

const goTo = (screen, direction = 'forward') => {
  const state = getState();
  if (screen === SCREEN.DICE_GATE && state.session.activeLevel !== 2) return;
  if (screen === SCREEN.SPINNER_GATE && state.session.activeLevel !== 3) return;
  if (getState().app.screen === screen) return;
  const quizDialog = document.getElementById('quiz-dialog');
  if (quizDialog?.open && screen !== SCREEN.COIN_GATE) quizDialog.close();
  updateState((state) => ({ ...state, app: { ...state.app, screen, transitionDirection: direction } }));
};
const updateSession = (updater) => updateState((state) => ({ ...state, session: updater(state.session) }));
const goBack = () => {
  const screen = getState().app.screen;
  if (screen === SCREEN.COIN_GATE || screen === SCREEN.DICE_GATE || screen === SCREEN.SPINNER_GATE) {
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
  updateSession((session) => ({ ...session, bookCountdownUntil: null }));
};

const startBookCountdown = () => {
  updateSession((session) => ({ ...session, bookCountdownUntil: Date.now() + BOOK_AUTO_OPEN_COUNTDOWN_MS }));
  if (bookCountdownTimer) window.clearTimeout(bookCountdownTimer);
  bookCountdownTimer = window.setTimeout(finishBookCountdown, BOOK_AUTO_OPEN_COUNTDOWN_MS);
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
  if (activeLevel === 2) {
    updateSession((session) => ({ ...session, phase: 'dice', dieResult: null }));
    return goTo(SCREEN.DICE_GATE);
  }
  if (activeLevel === 3) {
    updateSession((session) => ({ ...session, mode: GAME_MODE.LEARNING_SOLO, phase: 'spinner-guess', spinnerGuess: null, spinnerResult: null, spinnerSpinning: false }));
    return goTo(SCREEN.SPINNER_GATE);
  }
  if (mode === GAME_MODE.QUIZ) {
    const next = Object.keys(QUIZ_QUESTIONS).find((level) => !getState().progress.quizCompleted.includes(level));
    updateSession((session) => ({ ...session, phase: 'guess', guess: null, quizLevel: next || 'sukar', quizFeedback: null }));
  } else if (friendMode === 'contest') {
    updateSession((session) => ({ ...session, ...startContest() }));
  } else {
    updateSession((session) => ({ ...session, ...startLearning(packageCount, mode) }));
  }
  goTo(SCREEN.COIN_GATE);
  if (friendMode === 'contest') window.setTimeout(() => { if (getState().app.screen === SCREEN.COIN_GATE) playCoin(true); }, 360);
};

const showQuizQuestion = () => {
  const dialog = document.getElementById('quiz-dialog');
  const question = QUIZ_QUESTIONS[getState().session.quizLevel];
  const feedback = getState().session.quizFeedback;
  dialog.querySelector('[data-question]').textContent = question.question;
  dialog.querySelector('[data-quiz-feedback]').textContent = feedback ? `${feedback.correct ? 'Benar!' : 'Belum tepat.'} Jawaban: ${question.answer}. ${question.reason}` : '';
  dialog.querySelector('[data-quiz-next]').hidden = !feedback;
  if (!feedback) dialog.querySelector('input').value = '';
  dialog.showModal();
  (feedback ? dialog.querySelector('[data-quiz-next]') : dialog.querySelector('input')).focus();
};

function playCoin(fromSystem = false) {
  const current = getState().session;
  if (busy || getState().app.screen !== SCREEN.COIN_GATE || !['learning', 'target', 'contest-a', 'contest-b', 'quiz-ready'].includes(current.phase)) return;
  if (!fromSystem && (current.phase === 'target' || (current.phase === 'learning' && current.mode === GAME_MODE.LEARNING_SOLO && current.turn === 'B'))) return;
  const coin = document.querySelector('[data-coin]');
  if (coin?.classList.contains('is-inspecting')) {
    coin.classList.remove('is-inspecting');
    const btn = document.querySelector('[data-action="inspect-coin"]');
    if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.textContent = 'Lihat kedua sisi'; }
  }
  busy = true;
  const outcome = drawCoin();
  const started = animateCoinToss([outcome], () => {
    busy = false;
    if (getState().app.screen !== SCREEN.COIN_GATE) return;
    const session = getState().session;
    if (session.phase === 'learning') {
      const next = advanceLearning(session, outcome);
      if (next.phase === 'polya') next.explanations = Array.from({ length: next.packageCount }, (_, i) => explainOutcome(next.results.slice(i * 2, i * 2 + 2).join('')));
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
  });
  if (!started) busy = false;
}

const submitQuiz = () => {
  const dialog = document.getElementById('quiz-dialog');
  if (!dialog.open || getState().session.quizFeedback) return;
  const answer = dialog.querySelector('input').value;
  if (!answer.trim()) { dialog.querySelector('[data-quiz-feedback]').textContent = 'Isi jawaban terlebih dahulu.'; return; }
  const result = submitQuizAnswer(getState().progress, getState().session.quizLevel, answer);
  saveProgress(result.progress);
  updateState((state) => ({ ...state, progress: result.progress, session: { ...state.session, quizFeedback: result } }));
  dialog.querySelector('[data-quiz-feedback]').textContent = `${result.correct ? 'Benar!' : 'Belum tepat.'} Jawaban: ${result.question.answer}. ${result.question.reason}`;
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
  if (action === 'go-level-select') return goTo(SCREEN.LEVEL_SELECT);
  if (action === 'go-credits') return goTo(SCREEN.CREDITS);
  if (action === 'show-level-info') return document.getElementById('level-info')?.showModal();
  if (action === 'select-level-1') return enterLevel(1);
  if (action === 'select-level-2') {
    return enterLevel(2);
  }
  if (action === 'select-level-3') return enterLevel(3);
  if (action.startsWith('guess-spinner-')) {
    const guess = Number(action.slice('guess-spinner-'.length));
    if (getState().session.phase !== 'spinner-guess' || !Number.isInteger(guess) || guess < 0 || guess > 11) return;
    return updateSession((session) => ({ ...session, spinnerGuess: guess }));
  }
  if (action === 'spin-spinner') {
    const session = getState().session;
    if (session.activeLevel !== 3 || session.phase !== 'spinner-guess' || session.spinnerGuess === null || session.spinnerSpinning || session.spinnerResult !== null) return;
    const result = drawSpinner();
    updateSession((current) => ({ ...current, phase: 'spinner-result', spinnerSpinning: true, spinnerResult: result }));
    return window.setTimeout(() => {
      if (getState().app.screen === SCREEN.SPINNER_GATE) updateSession((current) => ({ ...current, spinnerSpinning: false }));
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000);
  }
  if (action === 'toss-spinner-again') {
    if (getState().session.phase !== 'spinner-result') return;
    return updateSession((session) => ({ ...session, phase: 'spinner-guess', spinnerGuess: null, spinnerResult: null, spinnerSpinning: false }));
  }
  if (action === 'toss-spinner') return handleAction('spin-spinner');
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
    if (!Number.isInteger(value) || value < 1 || value > MAX_PACKAGES) {
      document.querySelector('[data-count-error]').textContent = 'Masukkan bilangan bulat 1 sampai 5.';
      return;
    }
    return updateSession((session) => ({ ...session, packageCount: value, customCount: action === 'set-count-custom' }));
  }
  if (action === 'select-mode-solo') { updateSession((s) => ({ ...s, mode: GAME_MODE.LEARNING_SOLO, friendMode: null })); return startGame(); }
  if (action === 'select-mode-friends') { updateSession((s) => ({ ...s, mode: GAME_MODE.LEARNING_FRIENDS, friendMode: 'learn' })); return startGame(); }
  if (action === 'select-mode-contest') { updateSession((s) => ({ ...s, mode: GAME_MODE.LEARNING_FRIENDS, friendMode: 'contest' })); return startGame(); }
  if (action === 'select-mode-quiz') { updateSession((s) => ({ ...s, mode: GAME_MODE.QUIZ, friendMode: null })); return startGame(); }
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
  if (action === 'toss-coin') return playCoin();
  if (action === 'open-quiz-question' && getState().session.phase === 'question') return showQuizQuestion();
  if (action === 'quiz-next') {
    document.getElementById('quiz-dialog').close();
    const next = Object.keys(QUIZ_QUESTIONS).find((level) => !getState().progress.quizCompleted.includes(level));
    if (!next) { resetSession(); updateSession((s) => ({ ...s, activeLevel: 1 })); return goTo(SCREEN.MODE_SELECT, 'back'); }
    return updateSession((s) => ({ ...s, quizLevel: next, quizFeedback: null, guess: null, results: [], phase: 'guess' }));
  }
  if (action === 'contest-replay') { updateSession((s) => ({ ...s, ...startContest() })); return window.setTimeout(() => playCoin(true), 120); }
  if (action === 'toss-die') {
    const state = getState();
    if (state.session.activeLevel !== 2 || state.session.phase !== 'dice') return;
    const result = drawDie();
    updateSession((s) => ({ ...s, phase: 'dice-rolling', dieResult: null, dieTarget: result }));
    return window.setTimeout(() => {
      if (getState().app.screen === SCREEN.DICE_GATE && getState().session.phase === 'dice-rolling') {
        updateSession((s) => ({ ...s, phase: 'dice', dieResult: result, dieTarget: null }));
      }
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : 720);
  }
};

const startSplash = () => window.setTimeout(() => {
  if (getState().app.screen !== SCREEN.SPLASH_UNIPMA) return;
  goTo(SCREEN.SPLASH_GAME);
  window.setTimeout(() => { if (getState().app.screen === SCREEN.SPLASH_GAME) goTo(SCREEN.MAIN_MENU); }, SPLASH_DURATION_MS);
}, SPLASH_DURATION_MS);

const init = () => {
  const preferences = loadPreferences();
  setMuted(preferences.isMuted);
  updateState((state) => ({ ...state, progress: loadProgress(), app: { ...state.app, isMuted: preferences.isMuted } }));
  initScreenManager(); initRenderers(); initInputHandlers(handleAction); initCoinTilt();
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
document.getElementById('quiz-form').addEventListener('submit', (event) => { event.preventDefault(); submitQuiz(); });
  window.addEventListener('beforeunload', () => savePreferences({ isMuted: getState().app.isMuted }));
  startSplash();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();