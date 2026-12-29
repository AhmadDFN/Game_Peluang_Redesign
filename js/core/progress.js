// Kemajuan belajar: bintang dan riwayat. Murni; tidak ada yang mengunci level.
export const MAX_HISTORY = 30;
export const STAR_TRIALS = 100;
export const QUIZ_LEVEL_COUNT = 3;

export const starsFor = (progress, level) => {
  const learn = progress.learned.includes(level);
  const experiment = progress.trials[level] >= STAR_TRIALS;
  const quiz = progress.quizByLevel[level].length === QUIZ_LEVEL_COUNT;
  return { learn, experiment, quiz, total: [learn, experiment, quiz].filter(Boolean).length };
};

export const markLearned = (progress, level) => progress.learned.includes(level)
  ? progress
  : { ...progress, learned: [...progress.learned, level].sort() };

// Yang disimpan adalah eksperimen terpanjang di level itu.
export const recordTrials = (progress, level, trials) => ({
  ...progress, trials: { ...progress.trials, [level]: Math.max(progress.trials[level], trials) }
});

// Kegiatan dengan id yang sama diperbarui, bukan ditambah lagi.
export const recordHistory = (progress, entry) => ({
  ...progress, history: [entry, ...progress.history.filter((item) => item.id !== entry.id)].slice(0, MAX_HISTORY)
});

export const clearHistory = (progress) => ({ ...progress, history: [] });
