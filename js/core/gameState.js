import { SCREEN } from "./constants.js?v=r110";
import { emptyProgress } from "./storage.js?v=r110";

const createSession = () => ({
  activeLevel: null, mode: null, friendMode: null, packageCount: 1,
  phase: "idle", results: [], turn: "A", tossIndex: 0, tossing: false,
  polyaOpen: false, hintOpen: false, guess: null, quizLevel: null, quizFeedback: null, quizAttempts: 0, quizAsked: 0, quizCorrect: 0, quizSummaryShown: false, bookCountdownUntil: null,
  contest: { target: null, a: null, b: null, tieCount: 0, winner: null, history: [] },
  tossResult: null, pendingMode: null, newStar: false,
  experiment: { id: 0, event: null, results: [], checkpoints: [], table: false }
});
const createInitialState = () => ({
  app: { screen: SCREEN.SPLASH_UNIPMA, splashStartedAt: Date.now(), isMuted: false, isVibrationOn: true },
  session: createSession(), progress: emptyProgress()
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
