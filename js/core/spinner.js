const randomIndex = (random) => {
  const value = random();
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError('Sumber acak harus menghasilkan angka 0 ≤ x < 1.');
  return Math.floor(value * 12);
};

// Nama 12 tokoh wayang sesuai urutan sektor W1–W12.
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
    matchingSamples: [`(${SPINNER_WAYANG[first].label},${SPINNER_WAYANG[second].label})`],
    nE: 1,
    nS: SPINNER_WAYANG.length ** 2,
    fraction: '1/144',
    percentage: 0.69
  };
};

export const SPINNER_QUIZ_QUESTIONS = Object.freeze({
  mudah: { question: 'Berapa peluang Abimanyu muncul dalam satu putaran?', numerator: 1, denominator: 12, answer: '1/12', hint: 'Ada dua belas sektor sama besar. Berapa sektor milik Abimanyu?', reason: 'n(S) = 12 sektor; Abimanyu menempati satu sektor.' },
  normal: { question: 'Berapa peluang muncul salah satu dari lima Pandawa?', numerator: 5, denominator: 12, answer: '5/12', hint: 'Sebutkan kelima Pandawa, lalu bandingkan dengan jumlah semua sektor.', reason: 'Pandawa: Yudhistira, Bima, Arjuna, Nakula, Sadewa — lima sektor dari dua belas → 5/12.' },
  sukar: { question: 'Jika spinner diputar dua kali, berapa peluang muncul wayang yang sama dua kali berturut-turut?', numerator: 12, denominator: 144, answer: '1/12', hint: 'Dua putaran punya 12 × 12 pasangan. Hitung berapa pasangan yang kembar.', reason: 'n(S) = 12 × 12 = 144 pasangan; pasangan kembar ada 12 ((W1,W1) … (W12,W12)) → 12/144 = 1/12.' }
});
