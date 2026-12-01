const STORAGE_KEY = "probify.redesign.preferences";
const PROGRESS_KEY = "probify.redesign.progress";
const LEVELS = ["mudah", "normal", "sukar"];
const emptyProgress = () => ({ quizCompleted: [], bossPassed: false });
const normalizeProgress = (value) => {
  const quizCompleted = [];
  for (const level of LEVELS) {
    if (!Array.isArray(value.quizCompleted) || !value.quizCompleted.includes(level)) break;
    quizCompleted.push(level);
  }
  return { quizCompleted, bossPassed: value.bossPassed === true && quizCompleted.includes('sukar') };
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
    return { isMuted: Boolean(parsed.isMuted) };
  } catch {
    return { isMuted: false };
  }
};

export const savePreferences = (preferences) => {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ isMuted: Boolean(preferences.isMuted) })); } catch { /* Penyimpanan lokal tidak wajib tersedia. */ }
};
