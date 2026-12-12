const randomIndex = (random) => {
  const value = random();
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError('Sumber acak harus menghasilkan angka 0 ≤ x < 1.');
  return Math.floor(value * 12);
};

// Ganti nama dan label placeholder ini saat karakter/ilustrasi wayang disetujui.
export const SPINNER_WAYANG = Object.freeze(Array.from({ length: 12 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return Object.freeze({ id: `wayang-${number}`, name: `Wayang ${number}`, label: `W${index + 1}` });
}));

export const drawSpinner = (random = Math.random) => randomIndex(random);

export const explainSpinnerGuess = (guess, result) => {
  if (!Number.isInteger(guess) || guess < 0 || guess >= SPINNER_WAYANG.length || !Number.isInteger(result) || result < 0 || result >= SPINNER_WAYANG.length) throw new RangeError('Pilihan wayang harus 1 sampai 12.');
  return { correct: guess === result, numerator: 1, denominator: SPINNER_WAYANG.length, fraction: '1/12', percentage: '8,33%' };
};
