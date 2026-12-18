const randomIndex = (random) => {
  const value = random();
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError('Sumber acak harus menghasilkan angka 0 ≤ x < 1.');
  return Math.floor(value * 12);
};

// Ganti nama dan label placeholder ini saat karakter/ilustrasi wayang disetujui.
const WAYANG_NAMES = Object.freeze([
  'Yudhistira', 'Bima', 'Arjuna', 'Nakula', 'Sadewa', 'Dewi Kunti',
  'Dewi Drupadi', 'Krisna', 'Abimanyu', 'Dewi Srikandi', 'Dewi Sinta', 'Raden Rama'
]);
export const SPINNER_WAYANG = Object.freeze(Array.from({ length: 12 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return Object.freeze({ id: `wayang-${number}`, name: WAYANG_NAMES[index], label: `W${index + 1}` });
}));

export const drawSpinner = (random = Math.random) => randomIndex(random);

export const explainSpinnerGuess = (guess, result) => {
  if (!Number.isInteger(guess) || guess < 0 || guess >= SPINNER_WAYANG.length || !Number.isInteger(result) || result < 0 || result >= SPINNER_WAYANG.length) throw new RangeError('Pilihan wayang harus 1 sampai 12.');
  return { correct: guess === result, numerator: 1, denominator: SPINNER_WAYANG.length, fraction: '1/12', percentage: '8,33%' };
};

export const explainSpinnerPair = (first, second) => {
  if (![first, second].every((value) => Number.isInteger(value) && value >= 0 && value < SPINNER_WAYANG.length)) throw new RangeError('Pilihan wayang harus 1 sampai 12.');
  return {
    outcome: `${SPINNER_WAYANG[first].name} lalu ${SPINNER_WAYANG[second].name}`,
    matchingSamples: [`${SPINNER_WAYANG[first].label}-${SPINNER_WAYANG[second].label}`],
    nE: 1,
    nS: SPINNER_WAYANG.length ** 2,
    fraction: '1/144',
    percentage: 0.69
  };
};

export const SPINNER_QUIZ_QUESTIONS = Object.freeze({
  mudah: { question: 'Berapa peluang Abimanyu muncul dalam satu putaran?', numerator: 1, denominator: 12, answer: '1/12', reason: 'n(S) = 12 sektor; Abimanyu menempati satu sektor.' },
  normal: { question: 'Berapa peluang muncul salah satu dari lima Pandawa?', numerator: 5, denominator: 12, answer: '5/12', reason: 'Pandawa: Yudhistira, Bima, Arjuna, Nakula, Sadewa — lima sektor dari dua belas → 5/12.' },
  sukar: { question: 'Berapa peluang wayang yang sama muncul dua kali berturut-turut?', numerator: 1, denominator: 144, answer: '1/144', reason: 'Dua putaran: n(S) = 12 × 12 = 144; hanya satu pasangan yang cocok.' }
});
