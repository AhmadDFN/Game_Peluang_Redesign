import { drawCoin, drawDie } from './mathEngine.js?v=r110';
import { drawSpinner } from './spinner.js?v=r110';

// Eksperimen frekuensi: percobaan diulang banyak kali tanpa animasi per lemparan. Murni, tanpa DOM.
export const MAX_TRIALS = 10000;
const DRAW = { 1: drawCoin, 2: drawDie, 3: drawSpinner };

export const EXPERIMENT_EVENTS = Object.freeze({
  1: [
    { id: 'angka', label: 'Angka', numerator: 1, denominator: 2, matches: (value) => value === 'A' },
    { id: 'gambar', label: 'Gambar', numerator: 1, denominator: 2, matches: (value) => value === 'G' }
  ],
  2: [
    { id: 'enam', label: 'Mata 6', numerator: 1, denominator: 6, matches: (value) => value === 6 },
    { id: 'genap', label: 'Mata genap', numerator: 1, denominator: 2, matches: (value) => value % 2 === 0 },
    { id: 'kecil', label: 'Mata < 3', numerator: 1, denominator: 3, matches: (value) => value < 3 }
  ],
  3: [
    { id: 'abimanyu', label: 'Abimanyu', numerator: 1, denominator: 12, matches: (value) => value === 8 },
    { id: 'pandawa', label: 'Pandawa', numerator: 5, denominator: 12, matches: (value) => value < 5 }
  ]
});

export const runTrials = (level, results, count, random = Math.random) => {
  const draws = Math.max(0, Math.min(count, MAX_TRIALS - results.length));
  return [...results, ...Array.from({ length: draws }, () => DRAW[level](random))];
};

export const summarize = (results, event) => {
  const count = results.filter(event.matches).length;
  return { n: results.length, count, value: results.length ? count / results.length : null };
};

// Sesudah 100 percobaan grafik dimulai dari percobaan ke-10; lonjakan beberapa lemparan pertama
// akan memampatkan bagian yang ingin diperlihatkan.
export const frequencySeries = (results, event, maxPoints = 120) => {
  const start = results.length >= 100 ? 10 : 1;
  const step = Math.max(1, Math.ceil((results.length - start) / maxPoints));
  const series = [];
  let count = 0;
  results.forEach((value, index) => {
    if (event.matches(value)) count += 1;
    const n = index + 1;
    if (n === results.length || (n >= start && (n - start) % step === 0)) series.push({ n, value: count / n });
  });
  return series;
};

export const yMaxFor = (series, event) => {
  const highest = Math.max((2 * event.numerator) / event.denominator, ...series.map((point) => point.value));
  return [0.2, 0.4, 0.6, 0.8, 1].find((limit) => highest <= limit) ?? 1;
};
