import { MAX_HISTORY } from "./progress.js?v=r110";
import { MAX_TRIALS } from "./experiment.js?v=r110";

const STORAGE_KEY = "probify.redesign.preferences";
const PROGRESS_KEY = "probify.redesign.progress";
const LEVELS = ["mudah", "normal", "sukar"];
const ACTIVE_LEVELS = [1, 2, 3];
const HISTORY_KINDS = ["belajar", "kompetisi", "kuis", "eksperimen"];
const MAX_DATE_MS = 8.64e15;
export const emptyProgress = () => ({ quizByLevel: { 1: [], 2: [], 3: [] }, learned: [], trials: { 1: 0, 2: 0, 3: 0 }, history: [] });
const byLevel = (read) => Object.fromEntries(ACTIVE_LEVELS.map((level) => [level, read(level)]));
const sanitizeTrials = (value) => Number.isInteger(value) && value > 0 ? Math.min(value, MAX_TRIALS) : 0;
const isHistoryEntry = (entry) => Boolean(entry) && Number.isFinite(entry.id) && Number.isFinite(entry.at) && Math.abs(entry.at) <= MAX_DATE_MS
  && ACTIVE_LEVELS.includes(entry.level) && HISTORY_KINDS.includes(entry.kind) && typeof entry.detail === "string";
// Hanya awalan berurutan (mudah, normal, sukar) yang sah.
const sanitize = (list) => {
  const firstMissing = LEVELS.findIndex((level) => !Array.isArray(list) || !list.includes(level));
  return LEVELS.slice(0, firstMissing === -1 ? LEVELS.length : firstMissing);
};
const normalizeProgress = (value) => {
  // Versi lama menyimpan satu daftar untuk semua level; dipindahkan ke level 1 saja.
  const source = value.quizByLevel ?? { 1: value.quizCompleted };
  return {
    quizByLevel: byLevel((level) => sanitize(source[level])),
    learned: ACTIVE_LEVELS.filter((level) => Array.isArray(value.learned) && value.learned.includes(level)),
    trials: byLevel((level) => sanitizeTrials(value.trials?.[level])),
    history: (Array.isArray(value.history) ? value.history : []).filter(isHistoryEntry).slice(0, MAX_HISTORY)
      .map(({ id, at, level, kind, detail }) => ({ id, at, level, kind, detail }))
  };
};

export const loadProgress = (storage) => {
  try {
    const value = JSON.parse((storage ?? globalThis.localStorage).getItem(PROGRESS_KEY) || "null");
    if (!value || typeof value !== "object") return emptyProgress();
    return normalizeProgress(value);
  } catch { return emptyProgress(); }
};

export const saveProgress = (progress, storage) => {
  try {
    (storage ?? globalThis.localStorage).setItem(PROGRESS_KEY, JSON.stringify(normalizeProgress(progress)));
  } catch { /* Penyimpanan lokal tidak wajib tersedia. */ }
};

export const loadPreferences = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return { isMuted: Boolean(parsed?.isMuted), isVibrationOn: parsed?.isVibrationOn !== false };
  } catch {
    return { isMuted: false, isVibrationOn: true };
  }
};

export const savePreferences = (preferences) => {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ isMuted: Boolean(preferences.isMuted), isVibrationOn: preferences.isVibrationOn !== false })); } catch { /* Penyimpanan lokal tidak wajib tersedia. */ }
};
