export const GAME_TITLE = "Probify";
export const GAME_TAGLINE = "Probability + Simplify";
export const CAMPUS_NAME = "Universitas PGRI Madiun (UNIPMA)";
export const CAMPUS_LOGO_PATH = "./assets/images/logo-unipma-clean.png";
export const AUTHOR_TEXT = "Coming Soon";

export const SCREEN = Object.freeze({
  SPLASH_UNIPMA: "splash-unipma",
  SPLASH_GAME: "splash-game",
  MAIN_MENU: "main-menu",
  MODE_SELECT: "mode-select",
  LEVEL_SELECT: "level-select",
  COIN_GATE: "coin-gate",
  DICE_GATE: "dice-gate",
  FORMULA_BOOK: "formula-book",
  CREDITS: "credits"
});

export const GAME_MODE = Object.freeze({ LEARNING_SOLO: "learning-solo", LEARNING_FRIENDS: "learning-friends", QUIZ: "quiz" });
export const MAX_PACKAGES = 5;
// Ruang sampel per paket: koin 4, dadu 36, spinner 144. Level yang lebih berat diberi batas lebih kecil.
export const PACKAGE_LIMITS = Object.freeze({ 1: 5, 2: 3, 3: 3 });
export const maxPackagesFor = (activeLevel) => PACKAGE_LIMITS[activeLevel] ?? MAX_PACKAGES;
export const SPLASH_DURATION_MS = 2000;
