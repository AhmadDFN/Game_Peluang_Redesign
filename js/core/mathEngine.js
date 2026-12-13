const face = (value) => value === 'A' || value === 'G';

export const isTossOutcome = (value) => face(value) || (Number.isInteger(value) && value >= 0 && value < 12);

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
  if (![target, a, b].every(isTossOutcome)) throw new TypeError('Target dan hasil pemain harus sah.');
  if ((a === target) === (b === target)) return 'tie';
  return a === target ? 'A' : 'B';
}
