const face = (value) => value === 'A' || value === 'G';

export const isTossOutcome = (value, max = 12) => face(value) || (Number.isInteger(value) && value >= 0 && value < max);
export const outcomeMaxFor = (activeLevel) => activeLevel === 2 ? 6 : activeLevel === 3 ? 12 : 2;
// Rentang hasil per level: koin A/G, dadu 1–6, spinner 0–11.
export const isOutcomeFor = (activeLevel, value) => activeLevel === 2
  ? Number.isInteger(value) && value >= 1 && value <= outcomeMaxFor(2)
  : activeLevel === 3
    ? Number.isInteger(value) && value >= 0 && value < outcomeMaxFor(3)
    : face(value);

export function sampleSpace(count) {
  if (!Number.isInteger(count) || count < 1 || count > 5) throw new RangeError('Jumlah lemparan harus 1–5.');
  let outcomes = [''];
  for (let i = 0; i < count; i++) outcomes = outcomes.flatMap((part) => [`${part}A`, `${part}G`]);
  return outcomes;
}

export function explainOutcome(pair) {
  if (typeof pair !== 'string' || pair.length !== 2 || [...pair].some((value) => !face(value))) throw new TypeError('Hasil paket harus dua sisi A/G.');
  const space = sampleSpace(2);
  return { outcome: pair, matchingSamples: [pair], nE: 1, nS: space.length, fraction: '1/4', percentage: 25 };
}

export function parseProbability(text) {
  if (typeof text !== 'string') return null;
  const value = text.trim().replaceAll(/\s+/g, '').replace(',', '.');
  if (!value) return null;
  const fraction = value.match(/^(\d+)\/(\d+)$/);
  if (fraction) return Number(fraction[2]) ? Number(fraction[1]) / Number(fraction[2]) : null;
  const percent = value.match(/^(\d+(?:\.\d+)?)%$/);
  if (percent) return Number(percent[1]) / 100;
  if (!/^\d+(?:\.\d+)?$/.test(value)) return null;
  return Number(value);
}

// Pecahan harus tepat. Desimal/persen boleh dibulatkan (8,33% untuk 1/12) asalkan
// pembulatannya benar pada digit terakhir dan selisihnya tidak lebih dari 1%.
export function isCorrectProbability(text, numerator, denominator) {
  const answer = parseProbability(text);
  if (answer === null || !Number.isFinite(answer) || !Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0) return false;
  const expected = numerator / denominator;
  const error = Math.abs(answer - expected);
  if (error < 1e-10) return true;
  if (text.includes('/')) return false;
  const decimals = (text.replaceAll(/\s+/g, '').match(/[.,](\d+)/)?.[1].length ?? 0) + (text.includes('%') ? 2 : 0);
  return error <= 0.5 * 10 ** -decimals + 1e-12 && error <= expected * 0.01 && answer < 1;
}

function draw(random) {
  const value = random();
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError('Sumber acak harus menghasilkan angka 0 ≤ x < 1.');
  return value;
}

export function drawCoin(random = Math.random) { return draw(random) < .5 ? 'A' : 'G'; }
export function drawDie(random = Math.random) { return Math.floor(draw(random) * 6) + 1; }

export function evaluateContest(target, a, b) {
  if (![target, a, b].every((value) => isTossOutcome(value))) throw new TypeError('Target dan hasil pemain harus sah.');
  if ((a === target) === (b === target)) return 'tie';
  return a === target ? 'A' : 'B';
}

export const explainDiePair = (first, second) => {
  if (![first, second].every((value) => Number.isInteger(value) && value >= 1 && value <= 6)) throw new RangeError('Mata dadu harus 1 sampai 6.');
  return {
    outcome: `${first} lalu ${second}`,
    matchingSamples: [`(${first},${second})`],
    nE: 1,
    nS: 36,
    fraction: '1/36',
    percentage: 2.78
  };
};

export const DICE_QUIZ_QUESTIONS = Object.freeze({
  mudah: { question: 'Berapa peluang muncul mata genap dalam satu lemparan dadu?', numerator: 3, denominator: 6, answer: '1/2', hint: 'Hitung dulu berapa mata genap di antara enam sisi dadu.', reason: 'n(S) = 6; mata genap ada tiga: 2, 4, 6 → 3/6 = 1/2.' },
  normal: { question: 'Jika dadu dilempar dua kali, berapa peluang muncul mata 4 lalu 6?', numerator: 1, denominator: 36, answer: '1/36', hint: 'Dua lemparan punya 6 × 6 pasangan hasil. Berapa pasangan yang tepat (4,6)?', reason: 'n(S) = 36 pasangan; hanya pasangan (4,6) yang cocok → 1/36.' },
  sukar: { question: 'Jika dadu dilempar dua kali, berapa peluang kedua matanya genap?', numerator: 9, denominator: 36, answer: '1/4', hint: 'Tiap lemparan punya tiga mata genap. Kalikan untuk mendapat banyak pasangan genap dari 36.', reason: 'Mata genap: 2, 4, 6 → n(E) = 3 × 3 = 9 pasangan dari 36 → 9/36 = 1/4.' }
});
