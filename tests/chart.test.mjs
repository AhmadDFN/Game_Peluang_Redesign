import test from 'node:test';
import assert from 'node:assert/strict';
import { frequencyChart, nearestPoint, pointPosition, PLOT } from '../js/ui/chart.js';

const event = { id: 'angka', label: 'Angka', numerator: 1, denominator: 2 };
const series = [{ n: 1, value: 1 }, { n: 2, value: 0.5 }, { n: 4, value: 0.25 }];

test('titik terdekat mengikuti posisi sentuhan', () => {
  assert.equal(nearestPoint(series, 0).n, 1);
  assert.equal(nearestPoint(series, 2.9).n, 2);
  assert.equal(nearestPoint(series, 99).n, 4);
  assert.equal(nearestPoint([], 3), null);
});

test('posisi titik memakai seluruh bidang gambar', () => {
  assert.deepEqual(pointPosition({ n: 4, value: 1 }, 4, 1), { x: PLOT.right, y: PLOT.top });
  assert.deepEqual(pointPosition({ n: 0, value: 0 }, 4, 1), { x: PLOT.left, y: PLOT.bottom });
});

test('grafik memuat garis data, garis teoretis, dan keterangan teks', () => {
  const svg = frequencyChart(series, event, 4);
  assert.match(svg, /class="chart-line"/);
  const y = pointPosition({ n: 0, value: 0.5 }, 4, 1).y;
  assert.ok(svg.includes(`class="chart-reference" x1="${PLOT.left}" x2="${PLOT.right}" y1="${y}" y2="${y}"`));
  assert.match(svg, /role="img" aria-label="Grafik frekuensi relatif Angka selama 4 percobaan: 25,0%. Peluang teoretis 1\/2, 50,0%\."/);
});

test('grafik kosong tetap menampilkan garis teoretis tanpa garis data', () => {
  const svg = frequencyChart([], event, 0);
  assert.match(svg, /chart-reference/);
  assert.doesNotMatch(svg, /chart-line|NaN/);
});
