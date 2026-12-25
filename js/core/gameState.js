import { SCREEN } from "./constants.js?v=nw6";

const createSession = () => ({
  activeLevel: null, mode: null, friendMode: null, packageCount: 1,
  phase: "idle", results: [], turn: "A", tossIndex: 0,
  inspecting: false, polyaOpen: false, turnNotice: false, guess: null, quizLevel: null, quizFeedback: null, quizCorrect: 0, quizSummaryShown: false, bookCountdownUntil: null,
  contest: { target: null, a: null, b: null, tieCount: 0, winner: null, history: [] },
  dieResult: null, dieRolling: false, spinnerResult: null, spinnerSpinning: false
});
const createInitialState = () => ({
  app: { screen: SCREEN.SPLASH_UNIPMA, splashStartedAt: Date.now(), isMuted: false },
  session: createSession(), progress: { quizCompleted: [], bossPassed: false }
});

let state = createInitialState();
const listeners = new Set();

export const getState = () => state;
export const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
export const updateState = (updater) => {
  const nextState = typeof updater === "function" ? updater(state) : updater;
  state = nextState;
  listeners.forEach((listener) => listener(state));
  return state;
};
export const resetSession = () => updateState((current) => ({ ...current, session: createSession() }));
