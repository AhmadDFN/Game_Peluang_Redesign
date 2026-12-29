import { yMaxFor } from '../core/experiment.js?v=r110';
import { formatNumber, formatPercent } from './format.js?v=r110';

const WIDTH = 360;
const HEIGHT = 240;
export const PLOT = Object.freeze({ left: 48, right: 348, top: 14, bottom: 206 });

const round = (value) => Math.round(value * 10) / 10;
export const pointPosition = ({ n, value }, total, yMax) => ({
  x: round(PLOT.left + (n / Math.max(total, 1)) * (PLOT.right - PLOT.left)),
  y: round(PLOT.bottom - (value / yMax) * (PLOT.bottom - PLOT.top))
});

export const nearestPoint = (series, n) => series.reduce((best, point) =>
  !best || Math.abs(point.n - n) < Math.abs(best.n - n) ? point : best, null);

export const frequencyChart = (series, event, total) => {
  const theory = event.numerator / event.denominator;
  const yMax = yMaxFor(series, event);
  const place = (point) => pointPosition(point, total, yMax);
  const last = series.at(-1);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((step) => {
    const { y } = place({ n: 0, value: step * yMax });
    return `<line class="chart-grid" x1="${PLOT.left}" x2="${PLOT.right}" y1="${y}" y2="${y}"/><text class="chart-tick" x="${PLOT.left - 8}" y="${y + 4.5}" text-anchor="end">${Math.round(step * yMax * 100)}%</text>`;
  }).join('');
  const { y: theoryY } = place({ n: 0, value: theory });
  const end = last && place(last);
  const label = last
    ? `Grafik frekuensi relatif ${event.label} selama ${formatNumber(total)} percobaan: ${formatPercent(last.value)}. Peluang teoretis ${event.numerator}/${event.denominator}, ${formatPercent(theory)}.`
    : `Grafik masih kosong. Peluang teoretis ${event.label} ${event.numerator}/${event.denominator}, ${formatPercent(theory)}.`;
  return `<svg class="chart" data-chart viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${label.replaceAll('<', '&lt;')}">
    ${grid}
    <line class="chart-reference" x1="${PLOT.left}" x2="${PLOT.right}" y1="${theoryY}" y2="${theoryY}"/>
    ${last ? `<polyline class="chart-line" points="${series.map((point) => { const { x, y } = place(point); return `${x},${y}`; }).join(' ')}"/>
    <circle class="chart-dot" cx="${end.x}" cy="${end.y}" r="5"/>
    <g class="chart-cursor" data-chart-cursor hidden><line y1="${PLOT.top}" y2="${PLOT.bottom}"/><circle class="chart-dot" r="5"/></g>
    <text class="chart-tick" x="${PLOT.right}" y="${PLOT.bottom + 24}" text-anchor="end">${formatNumber(total)}</text>` : ''}
    <text class="chart-tick" x="${PLOT.left}" y="${PLOT.bottom + 24}">0</text>
    <text class="chart-tick" x="${(PLOT.left + PLOT.right) / 2}" y="${PLOT.bottom + 24}" text-anchor="middle">Jumlah percobaan</text>
  </svg>`;
};

// Sentuhan atau kursor di grafik menampilkan nilai titik terdekat. getData mengembalikan { series, event, total }.
export const initChartCursor = (getData) => {
  const move = (event) => {
    const svg = event.target.closest?.('[data-chart]');
    if (!svg) return hide();
    const data = getData();
    const matrix = svg.getScreenCTM();
    const cursor = svg.querySelector('[data-chart-cursor]');
    if (!data.series.length || !matrix || !cursor) return undefined;
    const x = (event.clientX - matrix.e) / matrix.a;
    const point = nearestPoint(data.series, ((x - PLOT.left) / (PLOT.right - PLOT.left)) * data.total);
    const place = pointPosition(point, data.total, yMaxFor(data.series, data.event));
    cursor.removeAttribute('hidden');
    cursor.querySelector('line').setAttribute('x1', place.x);
    cursor.querySelector('line').setAttribute('x2', place.x);
    cursor.querySelector('circle').setAttribute('cx', place.x);
    cursor.querySelector('circle').setAttribute('cy', place.y);
    document.querySelector('[data-chart-readout]').textContent = `Percobaan ke-${formatNumber(point.n)}: ${formatPercent(point.value)}`;
    return undefined;
  };
  const hide = () => {
    const cursor = document.querySelector('[data-chart-cursor]:not([hidden])');
    if (!cursor) return;
    cursor.setAttribute('hidden', '');
    document.querySelector('[data-chart-readout]').textContent = '';
  };
  document.addEventListener('pointerdown', move);
  document.addEventListener('pointermove', move);
};

// SVG mengecil dan membesar bersama wadahnya; ukuran huruf dihitung balik agar selalu 13 px di layar.
const TICK_PX = 13;
export const fitChartText = () => {
  const svg = document.querySelector('.screen.is-active [data-chart], [data-render="experiment"] [data-chart]');
  const scale = svg?.getScreenCTM()?.a;
  if (scale) svg.style.setProperty('--tick-size', `${(TICK_PX / scale).toFixed(2)}px`);
};
