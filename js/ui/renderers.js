import { AUTHOR_TEXT, CAMPUS_NAME, GAME_MODE, GAME_TITLE, SCREEN, maxPackagesFor } from "../core/constants.js?v=r110";
import { lastOutcome } from "../core/gameFlow.js?v=r110";
import { SPINNER_WAYANG } from "../core/spinner.js?v=r110";
import { EXPERIMENT_EVENTS, MAX_TRIALS, frequencySeries, summarize } from "../core/experiment.js?v=r110";
import { starsFor } from "../core/progress.js?v=r110";
import { fitChartText, frequencyChart } from "./chart.js?v=r110";
import { escapeHtml, formatNumber, formatPercent } from "./format.js?v=r110";
import { getState, subscribe } from "../core/gameState.js?v=r110";

const wayangImage = (index, className = 'wayang-art-img') =>
  `<img class="${className}" src="./assets/images/wayang/w${String(index + 1).padStart(2, '0')}.webp?v=nw1" alt="${SPINNER_WAYANG[index].name}" decoding="async">`;

const icon = (paths, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const ICONS = {
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  next: '<path d="M9 6l6 6-6 6"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1v.2h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
  table: '<path d="M3 5h18v14H3zM3 10h18M3 15h18M10 5v14"/>',
  chart: '<path d="M4 4v16h16M7 15l4-5 3 3 5-7"/>',
  reset: '<path d="M4 4v6h6M4.5 10A8 8 0 1 1 4 14"/>',
  sound: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  muted: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/>'
};
const button = (label, action, className = "button-secondary", attributes = "") =>
  `<button class="button ${className}" type="button" data-action="${action}" ${attributes}>${label}</button>`;
const iconButton = (name, action, label, attributes = "", className = "") =>
  `<button class="btn-icon ${className}" type="button" data-action="${action}" aria-label="${label}" title="${label}" ${attributes}>${icon(ICONS[name])}</button>`;

const probifyLogo = () =>
  `<svg class="probify-emblem" viewBox="0 0 160 160" role="img" aria-label="Emblem Probify"><defs><linearGradient id="menu-gold" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#F5D061"/><stop offset="1" stop-color="#D4AF37"/></linearGradient></defs><circle cx="80" cy="80" r="67" fill="#131A2A" stroke="url(#menu-gold)" stroke-width="5"/><circle cx="80" cy="80" r="51" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="3 8"/><path d="M48 94c15-26 30-39 48-39 10 0 18 3 26 9" fill="none" stroke="#F5D061" stroke-linecap="round" stroke-width="6"/><path d="M111 62l11 2-7 9" fill="none" stroke="#F5D061" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><text x="80" y="106" fill="#F8FAFC" font-family="Georgia, serif" font-size="38" font-weight="700" text-anchor="middle">P</text></svg>`;

// ─── SVG Tangan Sang Dalang (Beskap Hitam + Batik Parang Emas) ───────────────
const handIllustration = () => `<svg class="hand-rig dalang-hand" aria-hidden="true" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skinDalang" x1="80" y1="60" x2="185" y2="170" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F7C9A9"/><stop offset="55%" stop-color="#DDA07B"/><stop offset="100%" stop-color="#A86B49"/>
    </linearGradient>
    <linearGradient id="skinShadow" x1="110" y1="70" x2="170" y2="140" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#C4825E"/><stop offset="100%" stop-color="#8A5032"/>
    </linearGradient>
    <linearGradient id="thumbGrad" x1="75" y1="70" x2="125" y2="130" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFE3CC"/><stop offset="50%" stop-color="#E5A985"/><stop offset="100%" stop-color="#B07250"/>
    </linearGradient>
    <!-- Beskap Hitam Beludru -->
    <linearGradient id="beskapBlack" x1="85" y1="145" x2="195" y2="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E2433"/><stop offset="55%" stop-color="#0B0E17"/><stop offset="100%" stop-color="#05070C"/>
    </linearGradient>
    <!-- Batik Parang Emas Manset -->
    <linearGradient id="parangGold" x1="80" y1="145" x2="185" y2="175" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFF0A6"/><stop offset="50%" stop-color="#D4AF37"/><stop offset="100%" stop-color="#7A5608"/>
    </linearGradient>
    <filter id="softDropDalang" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.55"/>
    </filter>
  </defs>
  <g filter="url(#softDropDalang)">
    <!-- Jari Manis & Kelingking (terlipat) -->
    <rect x="136" y="96" width="38" height="17" rx="8.5" transform="rotate(14 136 96)" fill="url(#skinShadow)" stroke="#754126" stroke-width="1.2"/>
    <rect x="134" y="112" width="33" height="16" rx="8" transform="rotate(18 134 112)" fill="url(#skinShadow)" stroke="#754126" stroke-width="1.2"/>
    <!-- Jari Tengah -->
    <rect x="132" y="79" width="44" height="18" rx="9" transform="rotate(8 132 79)" fill="url(#skinDalang)" stroke="#8A5032" stroke-width="1.2"/>
    <!-- Telapak & Punggung Tangan -->
    <path d="M98 156 L104 94 C106 76 124 68 144 74 L164 82 C175 87 179 101 174 115 L162 162 Z" fill="url(#skinDalang)" stroke="#8A5032" stroke-width="1.4"/>
    <path d="M118 104 C126 116 126 134 116 148" stroke="#9C6040" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
    <!-- Telunjuk (Landasan Koin) -->
    <g class="index-joint">
      <path d="M114 78 C114 67 125 60 138 61 L166 64 C175 65 180 72 179 80 C178 88 171 92 162 91 L126 88 Z" fill="url(#skinDalang)" stroke="#FFE3CC" stroke-width="1.2"/>
      <path d="M144 65 L143 86 M159 67 L158 87" stroke="#A86B49" stroke-width="1.3" stroke-linecap="round" opacity="0.6"/>
    </g>
    <!-- Ibu Jari (Sentilan Koin) -->
    <g class="thumb-joint">
      <path d="M112 132 C94 122 80 102 82 84 C83 72 93 67 103 73 C112 79 118 94 124 110 L130 128 Z" fill="url(#thumbGrad)" stroke="#FFE999" stroke-width="1.5"/>
      <path d="M86 83 C87 75 93 72 99 76 C101 81 98 87 92 88 C88 88 86 86 86 83 Z" fill="#FFF4EA" opacity="0.85"/>
      <path d="M98 102 C104 99 109 100 113 103" stroke="#9C6040" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
    </g>
    <!-- Manset Batik Parang Emas -->
    <path d="M92 156 L168 164 L166 175 L90 167 Z" fill="url(#parangGold)" stroke="#5C3F05" stroke-width="1"/>
    <!-- Motif Parang diagonal -->
    <path d="M100 158 L110 170 M114 160 L124 172 M128 161 L138 173 M142 162 L150 172" stroke="#3D2802" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Lengan Beskap Hitam Beludru -->
    <path d="M84 164 L174 173 L188 245 L70 245 Z" fill="url(#beskapBlack)" stroke="url(#parangGold)" stroke-width="2.5"/>
    <!-- Bordir Emas Ganda -->
    <path d="M82 174 L176 183" stroke="url(#parangGold)" stroke-width="2"/>
    <!-- Kancing Manset Emas (Cufflink) -->
    <circle cx="155" cy="194" r="6.5" fill="url(#parangGold)" stroke="#5C3F05" stroke-width="1.5"/>
    <circle cx="155" cy="194" r="2.5" fill="#FFF6C7"/>
  </g>
</svg>`;

// ─── SVG Siluet Gunungan (Kayon) — Latar Arena Blencong ─────────────────────
const gununganBackdrop = (id = "arena") => `<svg class="gunungan-backdrop" viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="gunungan-${id}" x1="120" y1="12" x2="120" y2="274" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFE680"/><stop offset="100%" stop-color="#8A640F"/>
    </linearGradient>
  </defs>
  <!-- Siluet Kayon -->
  <path d="M120 12 C145 55 198 115 206 185 C210 218 190 245 165 256 L165 274 L75 274 L75 256 C50 245 30 218 34 185 C42 115 95 55 120 12 Z" fill="url(#gunungan-${id})" stroke="#FFE680" stroke-width="2.5"/>
  <!-- Pohon Hayat -->
  <path d="M120 42 L120 245 M120 95 C95 82 78 96 68 112 M120 95 C145 82 162 96 172 112 M120 140 C88 126 66 144 56 164 M120 140 C152 126 174 144 184 164" stroke="#070A12" stroke-width="3" stroke-linecap="round"/>
  <!-- Gerbang Candi -->
  <rect x="92" y="196" width="56" height="58" rx="4" fill="#070A12"/>
  <polygon points="120,174 86,198 154,198" fill="#070A12"/>
</svg>`;

// ─── SVG Koin Neo-Wayang: Sisi A (Wayang Arjuna — Lencana A) ────────────────
const coinFrontSvgRaw = (idx = 0) => `<svg viewBox="0 0 200 200" width="100%" height="100%">
  <defs>
    <radialGradient id="wayangBgA-${idx}" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFF4B8"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#5C3F05"/>
    </radialGradient>
  </defs>
  <circle cx="100" cy="100" r="98" fill="url(#wayangBgA-${idx})" stroke="#FFE680" stroke-width="4"/>
  <circle cx="100" cy="100" r="88" fill="#141A29" stroke="#D4AF37" stroke-width="2"/>
  <!-- Ilustrasi Wayang Ksatria (Arjuna) Full Body Khas Wayang Kulit -->
  <g transform="translate(0, -4)">
    <!-- Gelung Supit Urang -->
    <path d="M90 54 C68 48 64 26 80 18 C92 12 106 22 100 34 C96 41 88 38 90 31" fill="none" stroke="#FFE680" stroke-width="6" stroke-linecap="round"/>
    <!-- Mahkota & Profil Wajah Wayang -->
    <path d="M88 52 L114 44 L115 56 L126 62 L114 67 L116 73 L108 77 L94 72 Z" fill="#F5D061"/>
    <path d="M103 54 Q108 52 112 55" stroke="#141A29" stroke-width="2" fill="none"/>
    <!-- Badan Ramping & Bahu Wayang -->
    <path d="M84 76 L116 76 L110 112 L90 112 Z" fill="#D4AF37"/>
    <!-- Tangan Wayang Panjang Khas Kulit -->
    <path d="M84 78 L66 108 L74 128 M116 78 L134 106 L128 126" fill="none" stroke="#FFE680" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Kain Dodot / Jarik Batik -->
    <path d="M88 112 L112 112 L122 146 L78 146 Z" fill="#F5D061"/>
    <path d="M86 122 L114 132 M83 134 L117 142" stroke="#5C3F05" stroke-width="2.5"/>
  </g>
  <!-- Lencana Penanda Angka (A) -->
  <rect x="64" y="150" width="72" height="24" rx="12" fill="#D4AF37" stroke="#FFF4B8" stroke-width="1.5"/>
  <text x="100" y="166" text-anchor="middle" fill="#0B0F19" font-size="11" font-weight="900">ANGKA (A)</text>
</svg>`;

// ─── SVG Koin Neo-Wayang: Sisi G (Gunungan Kayon — Lencana G) ────────────────
const coinBackSvgRaw = (idx = 0) => `<svg viewBox="0 0 200 200" width="100%" height="100%">
  <defs>
    <radialGradient id="wayangBgG-${idx}" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFF4B8"/>
      <stop offset="50%" stop-color="#C99A22"/>
      <stop offset="100%" stop-color="#5C3F05"/>
    </radialGradient>
  </defs>
  <circle cx="100" cy="100" r="98" fill="url(#wayangBgG-${idx})" stroke="#FFE680" stroke-width="4"/>
  <circle cx="100" cy="100" r="88" fill="#1A1208" stroke="#F5D061" stroke-width="2"/>
  <!-- Ilustrasi Gunungan Kayon Wayang Kulit Detail -->
  <g transform="translate(0, -4)">
    <path d="M100 18 C118 46 148 78 152 114 C154 130 142 142 126 146 L74 146 C58 142 46 130 48 114 C52 78 82 46 100 18 Z" fill="#D4AF37" stroke="#FFF4B8" stroke-width="2"/>
    <path d="M100 34 L100 142 M100 66 L78 80 M100 66 L122 80 M100 92 L68 110 M100 92 L132 110" stroke="#1A1208" stroke-width="3" stroke-linecap="round"/>
    <rect x="82" y="116" width="36" height="28" rx="3" fill="#1A1208"/>
    <polygon points="100,102 78,118 122,118" fill="#1A1208"/>
  </g>
  <!-- Lencana Penanda Gambar (G) -->
  <rect x="60" y="150" width="80" height="24" rx="12" fill="#FFE680" stroke="#5C3F05" stroke-width="1.5"/>
  <text x="100" y="166" text-anchor="middle" fill="#0B0F19" font-size="11" font-weight="900">GAMBAR (G)</text>
</svg>`;

const coinSideSvg = (side, idx = 0) => side === "front" ? coinFrontSvgRaw(idx) : coinBackSvgRaw(idx);

// ─── Istilah tiap level ───────────────────────────────────────────────────────
const LEVEL_TEXT = {
  1: { arena: 'Gerbang Koin', book: 'Koin', object: 'koin', toss: 'Lempar Koin', toss_verb: 'melempar koin', trial: 'lemparan', ready: 'Siap dilempar', moving: 'Koin sedang dilempar…',
    hint: 'Koin punya dua sisi: S = {A, G}, n(S) = 2. Jika E adalah muncul Angka, n(E) = 1. Maka P(E) = n(E)/n(S) = 1/2.' },
  2: { arena: 'Arena Dadu', book: 'Dadu', object: 'dadu', toss: 'Lempar Dadu', toss_verb: 'melempar dadu', trial: 'lemparan', ready: 'Siap dilempar', moving: 'Dadu sedang dilempar…',
    hint: 'Satu paket berisi dua lemparan: S = {(1,1), …, (6,6)}, n(S) = 6 × 6 = 36. Jika E satu pasangan tertentu, n(E) = 1, maka P(E) = 1/36.' },
  3: { arena: 'Arena Spinner', book: 'Spinner', object: 'spinner', toss: 'Putar Spinner', toss_verb: 'memutar spinner', trial: 'putaran', ready: 'Siap diputar', moving: 'Wayang sedang diputar…',
    hint: 'Spinner punya dua belas sektor sama besar: S = {W1, …, W12}, n(S) = 12. Jika E adalah satu wayang, n(E) = 1. Maka P(E) = 1/12.' }
};
const textFor = (session) => LEVEL_TEXT[session.activeLevel] ?? LEVEL_TEXT[1];
const isDice = (session) => session.activeLevel === 2;
const isSpinner = (session) => session.activeLevel === 3;

const outcomeName = (value, session) => isSpinner(session) ? SPINNER_WAYANG[value].name
  : isDice(session) ? `Mata ${value}`
  : value === 'A' ? 'Angka (A)' : 'Gambar (G)';
const outcomeChip = (value, session) => `<span class="outcome-chip">${isSpinner(session) ? wayangImage(value, 'outcome-thumb') : value}</span>`;

// ─── Render Functions ─────────────────────────────────────────────────────────
const screenHeader = (id, label, title, trailing = "") => `
  <header class="app-header">
    ${iconButton('back', 'go-back', 'Kembali')}
    <div class="app-header-titles"><p class="redesign-kicker">${label}</p><h1 id="${id}" tabindex="-1">${title}</h1></div>
    ${trailing}
  </header>`;

const renderMainMenu = () => `
  <div class="redesign-home">
    <div class="redesign-masthead">
      <div class="redesign-brand">${probifyLogo()} <span>${GAME_TITLE}</span></div>
      <span class="redesign-kicker">UNIPMA</span>
    </div>
    <div class="redesign-hero">
      <div class="redesign-intro">
        <p class="redesign-kicker">Teori Peluang · SMA</p>
        <h1 id="main-menu-title" tabindex="-1">Panggung <em>Peluang</em></h1>
        <p>Lempar koin, dadu, dan putar spinner wayang untuk memahami ruang sampel dan peluang.</p>
      </div>
      <div class="redesign-exhibit" aria-hidden="true">
        ${gununganBackdrop("home")}
        <div class="redesign-orbit"></div>
        <div class="redesign-medal redesign-medal-g">${coinSideSvg("back", "home")}</div>
        <div class="redesign-medal redesign-medal-a">${coinSideSvg("front", "home")}</div>
      </div>
    </div>
    <div class="redesign-home-actions">
      <div class="redesign-home-links">${button("Riwayat Belajar", "go-history")}${button("Kredit", "go-credits")}</div>
      ${button("Mulai Bermain", "go-level-select", "button-primary")}
    </div>
  </div>`;

const starMark = (earned) => `<span class="star ${earned ? 'is-earned' : ''}" aria-hidden="true">${earned ? '★' : '☆'}</span>`;
const starRow = (progress, level) => {
  const stars = starsFor(progress, level);
  return `<span class="star-row" role="img" aria-label="${stars.total} dari 3 bintang">${[stars.learn, stars.experiment, stars.quiz].map(starMark).join('')}</span>`;
};

const modeCard = (action, title, description, earned) => `
  <button class="choice-card" type="button" data-action="${action}">
    <span class="choice-text"><strong>${title}</strong><span>${description}</span></span>
    ${earned === undefined ? '' : `<span class="star-row" role="img" aria-label="${earned ? 'Bintang sudah didapat' : 'Bintang belum didapat'}">${starMark(earned)}</span>`}${icon(ICONS.next)}
  </button>`;

const PENDING_TITLE = { solo: 'Belajar Mandiri', friends: 'Belajar Bergantian' };
const packageStepper = (session) => {
  const limit = maxPackagesFor(session.activeLevel);
  const count = Math.min(session.packageCount, limit);
  return `<div><strong id="count-label">Jumlah paket</strong><span>1 paket = dua ${textFor(session).trial} · maksimum ${limit}</span></div>
    <div class="stepper-controls">
      <button class="btn-icon" type="button" data-action="count-dec" aria-label="Kurangi jumlah paket" ${count <= 1 ? 'aria-disabled="true"' : ''}>−</button>
      <output aria-live="polite" data-package-count>${count}</output>
      <button class="btn-icon" type="button" data-action="count-inc" aria-label="Tambah jumlah paket" ${count >= limit ? 'aria-disabled="true"' : ''}>+</button>
    </div>`;
};
const renderPackageSheet = (session) => `<div class="sheet-backdrop" data-action="close-sheet" data-action-self>
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
      <h2 id="sheet-title">${PENDING_TITLE[session.pendingMode]}</h2>
      <div class="count-stepper" role="group" aria-labelledby="count-label">${packageStepper(session)}</div>
      <div class="sheet-actions">${button('Batal', 'close-sheet')}${button('Mulai', 'start-learning', 'button-primary')}</div>
    </div>
  </div>`;

const renderModeSelect = ({ session, progress }) => {
  const level = session.activeLevel || 1;
  const text = textFor(session);
  const stars = starsFor(progress, level);
  return `<div class="screen-flow" ${session.pendingMode ? 'inert' : ''}>
    ${screenHeader('mode-select-title', `Level ${level} · ${text.arena}`, 'Pilih Mode', iconButton('book', 'go-formula-book', `Buku Teori ${text.book}`))}
    <div class="choice-grid">
      ${modeCard('select-mode-solo', 'Belajar Mandiri', 'Bergantian dengan Komputer.', stars.learn)}
      ${modeCard('select-mode-friends', 'Belajar Bergantian', 'Dua pemain, satu perangkat.', stars.learn)}
      ${modeCard('select-mode-experiment', 'Eksperimen Frekuensi', 'Coba sampai ribuan kali, lihat grafiknya.', stars.experiment)}
      ${modeCard('select-mode-quiz', 'Uji Pemahaman', 'Tiga soal, mudah sampai sukar.', stars.quiz)}
      ${modeCard('select-mode-contest', 'Kompetisi Teman', 'Siapa yang mendapat target?')}
    </div>
  </div>
  ${session.pendingMode ? renderPackageSheet(session) : ''}`;
};

const dieLevelSvg = () => `<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="16" fill="#131A2A" stroke="#D4AF37" stroke-width="4"/><g fill="#F5D061"><circle cx="31" cy="31" r="7"/><circle cx="69" cy="31" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="31" cy="69" r="7"/><circle cx="69" cy="69" r="7"/></g></svg>`;

const spinnerLevelSvg = () => {
  const wedge = (index) => {
    const point = (turn) => { const angle = ((turn * 30 - 90) * Math.PI) / 180; return `${(50 + 40 * Math.cos(angle)).toFixed(1)} ${(50 + 40 * Math.sin(angle)).toFixed(1)}`; };
    return `<path d="M50 50 L${point(index)} A40 40 0 0 1 ${point(index + 1)} Z" fill="${index % 2 ? '#2B3346' : '#F5D061'}"/>`;
  };
  return `<svg viewBox="0 0 100 100">${Array.from({ length: 12 }, (_, index) => wedge(index)).join('')}<circle cx="50" cy="50" r="9" fill="#131A2A" stroke="#F5D061" stroke-width="3"/></svg>`;
};

const levelCard = (level, art, description, progress) => `
  <button class="choice-card level-card" type="button" data-action="select-level-${level}">
    <span class="level-art" aria-hidden="true">${art}</span>
    <span class="choice-text"><span class="redesign-kicker">Level ${level}</span><strong>${LEVEL_TEXT[level].arena}</strong><span>${description}</span>${starRow(progress, level)}</span>
    ${icon(ICONS.next)}
  </button>`;

const renderLevelSelect = ({ progress }) => `
  <div class="screen-flow">
    ${screenHeader("level-select-title", "Langkah 1 dari 2", "Pilih Level",
      '<button class="btn-icon" type="button" data-action="show-level-info" aria-label="Buka petunjuk level" aria-haspopup="dialog">?</button>')}
    <div class="level-list">
      ${levelCard(1, coinSideSvg("front", "level"), 'Kenali sisi Angka dan Gambar lewat lemparan koin.', progress)}
      ${levelCard(2, dieLevelSvg(), 'Dua lemparan dadu berurutan, 36 kemungkinan hasil.', progress)}
      ${levelCard(3, spinnerLevelSvg(), 'Putar dua belas wayang; peluang tiap wayang 1/12.', progress)}
    </div>
  </div>`;

const BOOK_PAGES = {
  1: () => `
    <article><h2>Dua sisi koin</h2><div class="book-coins" role="img" aria-label="Ilustrasi sisi Angka A dan sisi Gambar G">${coinSideSvg('front', 'book')} ${coinSideSvg('back', 'book')}</div><p>A berarti Angka dan G berarti Gambar. Satu lemparan: S = {A, G}, n(S) = 2.</p></article>
    <article><h2>Pohon kemungkinan dua lemparan</h2><svg class="book-tree" viewBox="0 0 340 170" role="img" aria-label="Dari lemparan pertama A atau G bercabang lagi menjadi AA, AG, GA, GG"><path d="M26 84L135 40M26 84L135 130M155 40L290 18M155 40L290 64M155 130L290 108M155 130L290 152" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor" font-size="20"><text x="8" y="91">S</text><text x="138" y="34">A</text><text x="138" y="152">G</text><text x="298" y="25">AA</text><text x="298" y="70">AG</text><text x="298" y="115">GA</text><text x="298" y="160">GG</text></g></svg><p>Urutan penting: AG tidak sama dengan GA. S = {AA, AG, GA, GG}, n(S) = 4.</p></article>
    <article><h2>Rumus peluang kejadian</h2><p class="formula">P(E) = n(E) / n(S)</p><p>n(E) banyaknya hasil yang cocok; n(S) banyaknya seluruh hasil mungkin. Misal E = tepat AG, n(E) = 1 dari n(S) = 4, maka P(E) = 1/4.</p></article>`,
  2: () => `
    <article><h2>Enam sisi dadu</h2><div class="book-die" role="img" aria-label="Ilustrasi enam permukaan dadu bernomor satu sampai enam">${[1, 2, 3, 4, 5, 6].map((v) => `<span>${v}</span>`).join('')}</div><p>Satu dadu punya 6 sisi: S = {1, 2, 3, 4, 5, 6}, n(S) = 6.</p></article>
    <article><h2>Pasangan dua lemparan</h2><p class="formula">P(E) = n(E) / n(S) = 1/36</p><p>Dua lemparan berurutan membentuk S = {(1,1), (1,2), …, (6,6)}; n(S) = 6 × 6 = 36. Untuk pasangan tertentu seperti (4,6), hanya satu hasil yang memenuhi.</p></article>`,
  3: () => `
    <article><h2>Spinner dengan 12 sektor</h2><div class="book-spinner">${SPINNER_WAYANG.map((wayang, i) => `<figure class="book-wayang-card"><span class="book-wayang-frame">${wayangImage(i)}</span><figcaption><b>${wayang.label}</b> ${wayang.name}</figcaption></figure>`).join('')}</div><p>Kedua belas sektor sama besar. Ruang sampel S = {W1, W2, …, W12}; n(S) = 12.</p></article>
    <article><h2>Peluang satu sektor</h2><p class="formula">P(E) = n(E) / n(S) = 1/12</p><p>Jika E adalah satu tokoh wayang tertentu, hanya satu sektor yang memenuhi dari dua belas kemungkinan.</p></article>`
};

const renderBookFooter = ({ app, session }) => {
  const remaining = Math.ceil(((session.bookCountdownUntil ?? 0) - Date.now()) / 1000);
  if (remaining > 0) return `<button class="button button-primary" type="button" data-action="leave-book" aria-disabled="true">Baca dulu… <span class="book-countdown-number" role="status" aria-label="Buku wajib dibaca, lanjut dalam ${remaining} detik">${remaining}</span></button>`;
  const label = app.bookReturn !== SCREEN.MODE_SELECT ? 'Kembali ke permainan' : app.bookIntro ? 'Lanjut Pilih Mode' : 'Kembali ke Pilih Mode';
  return button(label, 'leave-book', 'button-primary');
};

const renderFormulaBook = (state) => {
  const level = state.session.activeLevel || 1;
  return `<div class="screen-flow learning-book">
    ${screenHeader('formula-book-title', `Buku Level ${level}`, `Teori Peluang ${LEVEL_TEXT[level].book}`)}
    <div class="redesign-lesson" tabindex="0" role="region" aria-label="Isi buku" data-book-level="${level}">${BOOK_PAGES[level]()}</div>
    <div class="book-footer-actions">${renderBookFooter(state)}</div>
  </div>`;
};

const renderCredits = () => `
  <div class="screen-flow">
    ${screenHeader("credits-title", "Tentang Probify", "Kredit Game")}
    <dl class="redesign-credits">
      <div class="redesign-credit-owner"><dt>Founder</dt><dd class="redesign-credit-name">Alfina Pristya Rahmawati</dd><dd class="redesign-credit-nim">2302110027</dd><dd class="redesign-credit-study">Pendidikan Matematika</dd></div>
      <div class="redesign-credit-programmer"><dt>Programmer</dt><dd class="redesign-credit-name">Ahmad Dany Fathin Nawwaf A.md.</dd><dd class="redesign-credit-nim">2605101063L</dd><dd class="redesign-credit-study">Teknik Informatika</dd></div>
    </dl>
    <p class="redesign-credit-campus">${CAMPUS_NAME}</p>
    <p class="redesign-credit-author">Dikembangkan oleh ${AUTHOR_TEXT}</p>
    <a class="button button-quiet" href="./privacy.html">Kebijakan Privasi</a>
  </div>`;

// ─── Arena: satu kerangka untuk koin, dadu, dan spinner ───────────────────────
const muteButton = (isMuted) => iconButton(isMuted ? 'muted' : 'sound', 'toggle-mute', isMuted ? 'Aktifkan suara' : 'Bisukan suara', `aria-pressed="${isMuted}"`, 'redesign-audio');

const opponentName = (session) => session.mode === GAME_MODE.LEARNING_SOLO ? 'Komputer' : 'Pemain B';
const quizTitle = (level) => level ? level[0].toUpperCase() + level.slice(1) : 'Mudah';

const arenaMode = (session) => session.friendMode === 'contest' ? 'Kompetisi Teman'
  : session.mode === GAME_MODE.QUIZ ? 'Uji Pemahaman'
  : session.mode === GAME_MODE.LEARNING_FRIENDS ? 'Belajar Bergantian' : 'Belajar Mandiri';

const arenaProgress = (session) => {
  if (session.mode === GAME_MODE.QUIZ) return `Tingkat ${quizTitle(session.quizLevel)}`;
  if (session.friendMode === 'contest') return `Ronde ${session.contest.history.length + (session.contest.winner ? 0 : 1)}`;
  if (session.phase === 'polya') return `${session.packageCount} paket selesai`;
  return `Paket ${Math.floor(session.results.length / 2) + 1} dari ${session.packageCount}`;
};

const scoreCard = (name, chips, active, won = false) => `
  <div class="score-card ${active ? 'is-active' : ''} ${won ? 'is-winner' : ''}"><h2>${name}</h2><p>${chips || '—'}</p></div>`;

const renderScoreboard = (session) => {
  if (session.mode === GAME_MODE.QUIZ) return '';
  const chip = (value) => value === null ? '' : outcomeChip(value, session);
  if (session.friendMode === 'contest') {
    const { target, a, b, winner } = session.contest;
    return `<div class="scoreboard is-contest" role="group" aria-label="Papan kompetisi">
      ${scoreCard('Pemain A', chip(a), session.phase === 'contest-a', winner === 'A')}
      <div class="score-target"><h2>Target</h2><p>${target === null ? '?' : isSpinner(session) ? `${chip(target)} ${outcomeName(target, session)}` : outcomeName(target, session)}</p></div>
      ${scoreCard('Pemain B', chip(b), session.phase === 'contest-b', winner === 'B')}
    </div>`;
  }
  const side = (parity) => session.results.filter((_, i) => i % 2 === parity).map((value) => outcomeChip(value, session)).join('');
  const playing = session.phase === 'learning';
  return `<div class="scoreboard" role="group" aria-label="Riwayat hasil ${textFor(session).trial}">
    ${scoreCard('Pemain A', side(0), playing && session.turn === 'A')}
    ${scoreCard(opponentName(session), side(1), playing && session.turn === 'B')}
  </div>`;
};

const guessName = (session) => isDice(session) ? (session.guess === 'A' ? 'Ganjil' : 'Genap') : isSpinner(session) ? SPINNER_WAYANG[session.guess].name : session.guess === 'A' ? 'Angka' : 'Gambar';
// Dugaan tidak mengubah skor; teks ini hanya membandingkan dugaan dengan hasil.
const guessMatches = (session, result) => isDice(session) ? (session.guess === 'A') === (result % 2 === 1) : session.guess === result;

const arenaMessage = (session) => {
  const text = textFor(session);
  const { target, tieCount, winner, history } = session.contest;
  switch (session.phase) {
    case 'learning': return session.turn === 'A' ? 'Giliran Pemain A.' : `Giliran ${opponentName(session)}.`;
    case 'polya': return `Semua ${text.trial} selesai. ${session.newStar ? '★ Bintang Belajar didapat!' : 'Pelajari pembuktiannya.'}`;
    case 'target': return history.length ? 'Dua kali seri. Komputer mengundi target baru…' : 'Komputer sedang mengundi target…';
    case 'contest-a': return `${tieCount ? `Seri ${tieCount} dari 2. ` : ''}Giliran Pemain A: dapatkan ${outcomeName(target, session)}!`;
    case 'contest-b': return `Giliran Pemain B: dapatkan ${outcomeName(target, session)}!`;
    case 'winner': return `Pemain ${winner} menang!`;
    case 'guess': return `Duga hasilnya sebelum ${text.toss_verb}. Dugaan tidak dinilai.`;
    case 'quiz-ready': return `Dugaanmu: ${guessName(session)}. Sekarang ${text.toss.toLowerCase()}.`;
    case 'question': return `Dugaan ${guessName(session)} ${guessMatches(session, session.results[0]) ? 'sesuai' : 'tidak sesuai'} (tidak dinilai).`;
    default: return '';
  }
};

const spinnerGuessSelect = (session) => `<select class="spinner-guess-select" data-guess-select aria-label="Pilih wayang tebakan">
    <option value="" selected disabled>Pilih wayang dugaanmu…</option>
    ${SPINNER_WAYANG.map((wayang, index) => `<option value="${index}" ${session.guess === index ? 'selected' : ''}>${wayang.name}</option>`).join('')}
  </select>`;

const arenaControls = (session) => {
  const waitForSystem = session.phase === 'target' || (session.phase === 'learning' && session.mode === GAME_MODE.LEARNING_SOLO && session.turn === 'B');
  switch (session.phase) {
    case 'polya': return button('Lihat Pembuktian', 'reopen-polya', 'button-primary');
    case 'winner': return button('Coba Lagi', 'contest-replay', 'button-primary');
    case 'question': return button('Buka Pertanyaan', 'open-quiz-question', 'button-primary');
    case 'guess': return isSpinner(session) ? spinnerGuessSelect(session)
      : button(isDice(session) ? 'Duga Ganjil' : 'Duga Angka', 'guess-A', 'button-primary') + button(isDice(session) ? 'Duga Genap' : 'Duga Gambar', 'guess-G', 'button-primary');
    default: return button(waitForSystem ? 'Giliran Komputer…' : textFor(session).toss, 'toss-coin', 'button-primary', session.tossing || waitForSystem ? 'aria-disabled="true"' : '');
  }
};

const diceStage = (session, value) => {
  const rolling = session.tossing;
  const label = rolling ? 'Dadu sedang dilempar' : value === null ? 'Dadu siap dilempar' : `Dadu menunjukkan ${value}`;
  return `<div class="dice-cube-scene show-${value ?? 1} ${rolling ? 'is-rolling' : ''} ${value !== null && !rolling ? 'is-landed' : ''}" data-dice-scene role="img" aria-label="${label}"><div class="dice-tilt"><div class="dice-cube">
    ${[['front', 1], ['back', 6], ['right', 3], ['left', 4], ['top', 2], ['bottom', 5]].map(([side, number]) => `<span class="dice-cube-face dice-face-${side}" data-face="${number}">${number}</span>`).join('')}
  </div></div></div>`;
};

const spinnerStage = (session, value) => {
  const spinning = session.tossing;
  const landed = value !== null && !spinning;
  return `<div class="spinner-disc ${spinning ? 'is-spinning' : ''}" style="--needle-final:${(value ?? 0) * 30}deg">
    <div class="spinner-wheel" data-spinner-wheel role="img" aria-label="${landed ? `Spinner berhenti di ${SPINNER_WAYANG[value].name}` : spinning ? 'Spinner sedang berputar' : 'Spinner siap diputar'}"></div>
    <div class="spinner-labels" aria-hidden="true">${SPINNER_WAYANG.map((wayang, index) => {
      const angle = (index * 30 * Math.PI) / 180;
      return `<span class="spinner-sector ${landed && index === value ? 'is-target' : ''}" style="left:${(50 + 36 * Math.sin(angle)).toFixed(1)}%;top:${(50 - 36 * Math.cos(angle)).toFixed(1)}%" title="${wayang.name}">${wayangImage(index)}</span>`;
    }).join('')}</div>
    <span class="spinner-needle" aria-hidden="true"></span>
    <span class="spinner-hub" aria-hidden="true"></span>
  </div>`;
};

const coinStage = (value) => `<div class="coin-scene">
    ${gununganBackdrop()}
    <div class="pedestal"></div>
    <div class="shockwave-ring"></div>
    <div class="coin-shadow"></div>
    ${handIllustration()}
    <div class="coin-row" data-coin-row>
      <div class="coin-stage" style="--coin-face-angle:${value === 'G' ? 180 : 0}deg" role="img" aria-label="${value === null ? 'Koin siap dilempar' : `Koin menunjukkan ${value === 'A' ? 'Angka' : 'Gambar'}`}">
        <div class="coin-3d coin-body" data-coin>
          ${[1, 2, 3, 4, 5].map((n) => `<div class="coin-layer layer-${n}"></div>`).join('')}
          <div class="coin-face coin-front">${coinSideSvg("front")}<span class="coin-glare"></span></div>
          <div class="coin-face coin-back">${coinSideSvg("back")}<span class="coin-glare"></span></div>
        </div>
      </div>
    </div>
  </div>`;

const resultBadge = (session, value) => {
  if (session.tossing) return textFor(session).moving;
  if (value === null) return textFor(session).ready;
  const isTarget = session.friendMode === 'contest' && session.phase === 'contest-a' && session.contest.tieCount === 0;
  return `${isTarget ? 'Target' : 'Hasil'}: ${outcomeName(value, session)}`;
};

const formatPercentage = (value) => String(value).replace('.', ',');
const polyaCard = (item, index, session) => {
  const space = { 4: 'AA, AG, GA, GG', 36: '(1,1), (1,2), …, (6,6)', 144: '(W1,W1), (W1,W2), …, (W12,W12)' }[item.nS];
  const factors = { 4: '2 × 2', 36: '6 × 6', 144: '12 × 12' }[item.nS];
  return `<article class="polya-card"><h3>Paket ${index + 1} · ${item.outcome}</h3>
    <ol><li><strong>Memahami masalah:</strong> E adalah tepat urutan ${item.outcome} yang baru muncul.</li>
    <li><strong>Menyusun rencana:</strong> S = {${space}}; hasil yang cocok: {${item.matchingSamples.join(', ')}}.</li>
    <li><strong>Melaksanakan rencana:</strong> n(E) = ${item.nE}, n(S) = ${item.nS}; P(E) = n(E)/n(S) = ${item.fraction} ${Number.isInteger(item.percentage) ? '=' : '≈'} ${formatPercentage(item.percentage)}%.</li>
    <li><strong>Memeriksa kembali:</strong> dua ${textFor(session).trial} menghasilkan ${factors} = ${item.nS} hasil yang sama mungkin, dan hanya satu yang termasuk E.</li></ol></article>`;
};

const renderPolyaModal = (session) => `<div class="polya-modal-backdrop" data-action="close-polya" data-action-self>
    <div class="polya-modal" role="dialog" aria-modal="true" aria-labelledby="polya-modal-title">
      <div class="polya-modal-header"><h2 id="polya-modal-title">Pembuktian empat langkah Polya</h2>
        <button class="btn-icon polya-modal-close" type="button" data-action="close-polya" aria-label="Tutup pembuktian">&times;</button></div>
      ${(session.explanations ?? []).map((item, i) => polyaCard(item, i, session)).join('')}
    </div>
  </div>`;

const renderCoinGate = ({ session, app }) => {
  const text = textFor(session);
  const value = session.tossing ? session.tossResult ?? null : lastOutcome(session);
  const kind = isSpinner(session) ? 'spinner' : isDice(session) ? 'dice' : 'coin';
  return `<div class="arena-layout" ${session.polyaOpen ? 'inert' : ''}>
    ${screenHeader('coin-gate-title', `Level ${session.activeLevel || 1} · ${arenaMode(session)}`, text.arena)}
    <div class="arena-tools">
      <span class="arena-progress">${arenaProgress(session)}</span>
      ${kind === 'coin' ? iconButton('eye', 'inspect-coin', 'Lihat kedua sisi', 'aria-pressed="false"') : ''}
      ${iconButton('bulb', 'show-coin-hint', 'Bantuan ruang sampel', `aria-pressed="${Boolean(session.hintOpen)}"`)}
      ${iconButton('book', 'go-formula-book', 'Buka buku teori')}
      ${muteButton(app.isMuted)}
    </div>
    ${renderScoreboard(session)}
    <div class="coin-arena is-${kind} ${session.tossing && kind !== 'coin' ? 'is-tossing' : ''}" data-coin-arena>
      <canvas class="fx-canvas" aria-hidden="true"></canvas>
      <div class="apex-flash"></div>
      <p class="coin-result-badge" data-coin-result aria-live="polite">${resultBadge(session, value)}</p>
      <div class="arena-stage">${kind === 'spinner' ? spinnerStage(session, value) : kind === 'dice' ? diceStage(session, value) : coinStage(lastOutcome(session))}</div>
      ${session.hintOpen ? `<p class="learning-hint" role="note">${text.hint}</p>` : ''}
    </div>
    <p class="arena-message ${session.phase === 'winner' ? 'is-winner' : ''}" role="status">${arenaMessage(session)}</p>
    <div class="arena-controls">${arenaControls(session)}</div>
  </div>
  ${session.polyaOpen ? renderPolyaModal(session) : ''}`;
};

// ─── Eksperimen Frekuensi: memakai kerangka arena yang sama ───────────────────
export const experimentData = ({ activeLevel, experiment }) => {
  const events = EXPERIMENT_EVENTS[activeLevel || 1];
  const event = events.find((item) => item.id === experiment.event) ?? events[0];
  return { events, event, total: experiment.results.length, series: frequencySeries(experiment.results, event) };
};

const experimentTable = ({ results, checkpoints }, event) => `<div class="experiment-table" tabindex="0" role="region" aria-label="Tabel frekuensi relatif">
  <table><thead><tr><th scope="col">Percobaan</th><th scope="col">Muncul</th><th scope="col">Frekuensi relatif</th></tr></thead>
  <tbody>${[...checkpoints].reverse().map((n) => { const part = summarize(results.slice(0, n), event); return `<tr><td>${formatNumber(n)}</td><td>${formatNumber(part.count)}</td><td>${formatPercent(part.value)}</td></tr>`; }).join('') || '<tr><td colspan="3">Belum ada percobaan.</td></tr>'}</tbody></table></div>`;

const experimentMessage = (session, event, summary) => {
  if (session.newStar) return '★ Bintang Eksperimen didapat!';
  if (!summary.n) return `Menurutmu, seberapa sering ${escapeHtml(event.label)} muncul?`;
  const gap = Math.abs(summary.value - event.numerator / event.denominator) * 100;
  return `Selisih ${gap.toFixed(1).replace('.', ',')} poin persen dari peluang teoretis. ${summary.n < 1000 ? 'Tambah percobaan!' : 'Makin banyak percobaan, garis makin stabil.'}`;
};

const renderExperiment = ({ session }) => {
  const { experiment } = session;
  const { events, event, total, series } = experimentData(session);
  const summary = summarize(experiment.results, event);
  const theory = event.numerator / event.denominator;
  const full = total >= MAX_TRIALS ? 'aria-disabled="true"' : '';
  return `<div class="arena-layout">
    ${screenHeader('experiment-title', `Level ${session.activeLevel || 1} · ${textFor(session).book}`, 'Eksperimen',
      `${iconButton(experiment.table ? 'chart' : 'table', 'toggle-experiment-table', experiment.table ? 'Tampilkan grafik' : 'Tampilkan tabel')}${iconButton('reset', 'reset-experiment', 'Ulang dari nol', total ? '' : 'aria-disabled="true"')}`)}
    <div class="arena-tools">
      <div class="event-picker" role="group" aria-label="Pilih kejadian">${events.map((item) => button(escapeHtml(item.label), `experiment-event-${item.id}`, 'event-chip', `aria-pressed="${item === event}"`)).join('')}</div>
    </div>
    <div class="scoreboard is-contest" role="group" aria-label="Ringkasan percobaan">
      <div class="score-card"><h2>Muncul</h2><p>${formatNumber(summary.count)} dari ${formatNumber(total)}</p></div>
      <div class="score-card is-active"><h2>Frekuensi relatif</h2><p>${summary.value === null ? '—' : formatPercent(summary.value)}</p></div>
      <div class="score-target"><h2>Teoretis</h2><p>${event.numerator}/${event.denominator} = ${formatPercent(theory)}</p></div>
    </div>
    <div class="coin-arena is-chart">
      ${experiment.table ? experimentTable(experiment, event) : `<p class="chart-legend"><span class="key-line">Frekuensi relatif</span><span class="key-reference">Peluang teoretis</span></p>
      <div class="chart-frame">${frequencyChart(series, event, total)}</div>
      <p class="chart-readout" data-chart-readout></p>`}
    </div>
    <p class="arena-message" role="status">${experimentMessage(session, event, summary)}</p>
    <div class="arena-controls">${[10, 100, 1000].map((count) => button(`${formatNumber(count)}×`, `run-${count}`, 'button-primary', full)).join('')}</div>
  </div>`;
};

// ─── Riwayat ──────────────────────────────────────────────────────────────────
const HISTORY_TITLE = { belajar: 'Belajar', kompetisi: 'Kompetisi Teman', kuis: 'Uji Pemahaman', eksperimen: 'Eksperimen' };
const historyDate = (at) => new Date(at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

const renderHistory = ({ app, progress }) => `<div class="screen-flow">
    ${screenHeader('history-title', 'Tersimpan di perangkat ini', 'Riwayat Belajar')}
    ${progress.history.length ? `<ol class="history-list">${progress.history.map((entry) => `<li><strong>${LEVEL_TEXT[entry.level].arena} · ${HISTORY_TITLE[entry.kind]}</strong><span>${escapeHtml(entry.detail)}</span><time>${historyDate(entry.at)}</time></li>`).join('')}</ol>`
      : '<p class="empty-state">Belum ada kegiatan. Selesaikan satu sesi belajar, kuis, kompetisi, atau eksperimen.</p>'}
    <div class="history-settings">
      <button class="choice-card" type="button" role="switch" aria-checked="${app.isVibrationOn !== false}" data-action="toggle-vibration"><span class="choice-text"><strong>Getaran</strong><span>Bergetar saat koin, dadu, atau spinner berhenti.</span></span><span class="switch" aria-hidden="true"></span></button>
      ${progress.history.length ? button('Hapus riwayat', 'ask-clear-history') : ''}
    </div>
  </div>`;

const VIEWS = {
  [SCREEN.EXPERIMENT]: renderExperiment,
  [SCREEN.HISTORY]: renderHistory,
  [SCREEN.MAIN_MENU]: renderMainMenu,
  [SCREEN.MODE_SELECT]: renderModeSelect,
  [SCREEN.LEVEL_SELECT]: renderLevelSelect,
  [SCREEN.FORMULA_BOOK]: renderFormulaBook,
  [SCREEN.CREDITS]: renderCredits,
  [SCREEN.COIN_GATE]: renderCoinGate
};
const renderedMarkup = new WeakMap();

// Hanya layar aktif yang digambar; layar lain digambar saat dibuka.
export const renderAll = (state) => {
  const { screen, isMuted } = state.app;
  const target = VIEWS[screen] && document.querySelector(`[data-screen="${screen}"] [data-render]`);
  if (!target) return;
  const html = VIEWS[screen](state);
  if (renderedMarkup.get(target) === html) return;

  // Selama animasi berjalan, arena tidak digambar ulang; hanya tombol suara yang diperbarui.
  const mute = target.querySelector('.redesign-audio');
  if (screen === SCREEN.COIN_GATE && state.session.tossing && mute && target.querySelector('[data-coin-arena]')?.classList.contains('is-tossing')) {
    mute.setAttribute('aria-pressed', String(isMuted));
    mute.setAttribute('aria-label', isMuted ? 'Aktifkan suara' : 'Bisukan suara');
    mute.innerHTML = icon(isMuted ? ICONS.muted : ICONS.sound);
    return;
  }

  // Hitung mundur hanya mengganti kaki buku agar posisi baca tidak kembali ke atas.
  if (screen === SCREEN.FORMULA_BOOK && target.querySelector(`[data-book-level="${state.session.activeLevel || 1}"]`)) {
    target.querySelector('.book-footer-actions').innerHTML = renderBookFooter(state);
  } else {
    const action = target.contains(document.activeElement) && document.activeElement.dataset.action;
    // Mengubah jumlah paket tidak membangun ulang lembar, agar animasi masuknya tidak terulang.
    const stepper = screen === SCREEN.MODE_SELECT && state.session.pendingMode && target.querySelector('.count-stepper');
    if (stepper) stepper.innerHTML = packageStepper(state.session);
    else target.innerHTML = html;
    if (action) target.querySelector(`button[data-action="${action}"]`)?.focus({ preventScroll: true });
  }
  renderedMarkup.set(target, html);
  fitChartText();
};

export const initRenderers = () => { window.addEventListener('resize', fitChartText); renderAll(getState()); return subscribe(renderAll); };
