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

export function isCorrectProbability(text, numerator, denominator) {
  const answer = parseProbability(text);
  return answer !== null && Number.isFinite(answer) && Number.isFinite(numerator) && Number.isFinite(denominator) && denominator > 0 && Math.abs(answer - numerator / denominator) < 1e-10;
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
    matchingSamples: [`${first}-${second}`],
    nE: 1,
    nS: 36,
    fraction: '1/36',
    percentage: 2.78
  };
};

export const DICE_QUIZ_QUESTIONS = Object.freeze({
  mudah: { question: 'Berapa peluang kedua dadu menunjukkan mata sama dalam satu lemparan berpasangan?', numerator: 6, denominator: 36, answer: '1/6', reason: 'n(S) = 36 pasangan; pasangan kembar ada 6: (1,1) … (6,6) → 6/36 = 1/6.' },
  normal: { question: 'Berapa peluang muncul pasangan mata 4 lalu 6?', numerator: 1, denominator: 36, answer: '1/36', reason: 'n(S) = 36 pasangan; hanya pasangan (4,6) yang cocok → 1/36.' },
  sukar: { question: 'Berapa peluang kedua dadu berdua bermata genap?', numerator: 9, denominator: 36, answer: '1/4', reason: 'Mata genap: 2, 4, 6 → n(E) = 3 × 3 = 9 pasangan dari 36 → 9/36 = 1/4.' }
});
