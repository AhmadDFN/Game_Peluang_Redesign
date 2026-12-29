const STORAGE_KEY = "probify.redesign.preferences";
const PROGRESS_KEY = "probify.redesign.progress";
const LEVELS = ["mudah", "normal", "sukar"];
const ACTIVE_LEVELS = [1, 2, 3];
export const emptyProgress = () => ({ quizByLevel: { 1: [], 2: [], 3: [] } });
// Hanya awalan berurutan (mudah, normal, sukar) yang sah.
const sanitize = (list) => {
  const firstMissing = LEVELS.findIndex((level) => !Array.isArray(list) || !list.includes(level));
  return LEVELS.slice(0, firstMissing === -1 ? LEVELS.length : firstMissing);
};
const normalizeProgress = (value) => {
  // Versi lama menyimpan satu daftar untuk semua level; dipindahkan ke level 1 saja.
  const source = value.quizByLevel ?? { 1: value.quizCompleted };
  return { quizByLevel: Object.fromEntries(ACTIVE_LEVELS.map((level) => [level, sanitize(source[level])])) };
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
