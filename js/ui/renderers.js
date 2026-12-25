import { AUTHOR_TEXT, CAMPUS_NAME, GAME_MODE, GAME_TITLE, SCREEN, maxPackagesFor } from "../core/constants.js?v=nw6";
import { QUIZ_QUESTIONS } from "../core/gameFlow.js?v=nw5";
import { SPINNER_WAYANG } from "../core/spinner.js?v=nw6";
import { getState, subscribe } from "../core/gameState.js?v=nw4";

const wayangImgSrc = (index) => `./assets/images/wayang/w${String(index + 1).padStart(2, '0')}.webp?v=nw1`;
const wayangImage = (index, name, className = 'wayang-art-img') =>
  `<img class="${className}" src="${wayangImgSrc(index)}" alt="${name}" loading="eager" decoding="async">`;

const button = (label, action, className = "button-secondary") =>
  `<button class="button ${className}" type="button" data-action="${action}">${label}</button>`;
const backButton = () =>
  `<button class="btn-icon btn-back screen-back" type="button" data-action="go-back" aria-label="Kembali"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>`;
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
  <text x="100" y="166" text-anchor="middle" fill="#0B0F19" font-size="13" font-weight="900">ANGKA (A)</text>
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
  <text x="100" y="166" text-anchor="middle" fill="#0B0F19" font-size="13" font-weight="900">GAMBAR (G)</text>
</svg>`;

const coinSideSvg = (side, idx = 0) => side === "front" ? coinFrontSvgRaw(idx) : coinBackSvgRaw(idx);

// ─── Render Functions ─────────────────────────────────────────────────────────
const screenHeader = (id, label, title, trailing = "") => `
  <header class="redesign-header">
    ${backButton()}
    <div><p class="redesign-kicker">${label}</p><h1 id="${id}" tabindex="-1">${title}</h1></div>
    ${trailing}
  </header>`;

const renderMainMenu = () => `
  <div class="redesign-home">
    <div class="redesign-masthead">
      <div class="redesign-brand">${probifyLogo()} <span>${GAME_TITLE}</span></div>
      <span class="redesign-kicker">Teori Peluang · SMA</span>
    </div>
    <div class="redesign-hero">
      <div class="redesign-intro">
        <p class="redesign-kicker">Probability + Simplify</p>
        <h1 id="main-menu-title" tabindex="-1">Panggung<br><em>Peluang</em></h1>
        <p>Dari satu lemparan koin, kenali ruang sampel dan cara menghitung peluang.</p>
        <div class="redesign-home-actions">
          ${button("Mulai Bermain", "go-level-select", "button-primary")}
        </div>
      </div>
      <div class="redesign-exhibit" aria-hidden="true">
        ${gununganBackdrop("home")}
        <div class="redesign-orbit"></div>
        <div class="redesign-medal redesign-medal-g">${coinSideSvg("back", "home")}</div>
        <div class="redesign-medal redesign-medal-a">${coinSideSvg("front", "home")}</div>
        <span class="redesign-sample">A · G</span>
      </div>
    </div>
    <div class="redesign-footer"><span>${CAMPUS_NAME}</span>${button("Kredit", "go-credits", "redesign-quiet")}</div>
  </div>`;

const renderModeSelect = (state) => {
  const { activeLevel, customCount } = state.session;
  const packageCount = Math.min(state.session.packageCount, maxPackagesFor(activeLevel));
  const spinner = activeLevel === 3;
  const dice = activeLevel === 2;
  return `<div class="redesign-flow learning-flow">
    ${screenHeader('mode-select-title', `Level ${activeLevel || 1}`, 'Pilih Mode')}
    <p class="learning-intro">${spinner ? 'Pilih jumlah kejadian dan mode bermain, lalu putar dua belas wayang.' : dice ? 'Pilih jumlah kejadian dan mode bermain, lalu lempar dadu enam sisi.' : 'Buka buku berilustrasi sebelum mulai bermain.'}</p>
    ${button(spinner ? 'Buku Teori Spinner' : dice ? 'Buku Teori Dadu' : 'Buku Teori Koin', 'go-formula-book', 'button-secondary')}
    ${(() => { const limit = maxPackagesFor(activeLevel); return `<fieldset class="redesign-difficulty learning-count"><legend>Jumlah kejadian <span>satu paket = ${spinner ? 'dua putaran' : 'dua lemparan'}</span></legend>
      <div class="learning-count-presets">${Array.from({ length: Math.min(3, limit) }, (_, i) => i + 1).map((n) => `<button class="button button-secondary" type="button" data-action="set-count-${n}" aria-pressed="${!customCount && packageCount === n}">${n} kejadian</button>`).join('')}</div>
      <label for="custom-count">Kejadian n (1–${limit})</label>
      <div><input id="custom-count" data-count-input type="number" min="1" max="${limit}" step="1" placeholder="n" value="${customCount ? packageCount : ''}">
      ${button('Pakai n', 'set-count-custom', 'button-secondary')}</div><p data-count-error role="status"></p>
    </fieldset>`; })()}
    <div class="learning-mode-grid">
      ${button('Belajar Mandiri', 'select-mode-solo', 'button-primary')}
      ${button('Uji Pemahaman', 'select-mode-quiz')}
      <div class="learning-friends"><h2>Belajar dengan Teman</h2><div class="learning-friend-actions">${button('Belajar Bergantian', 'select-mode-friends')}${button('Kompetisi Teman', 'select-mode-contest')}</div></div>
    </div>
  </div>`;
};

const dieLevelSvg = () => `<svg viewBox="0 0 100 100" role="img" aria-label="Ilustrasi dadu dengan lima mata"><rect x="10" y="10" width="80" height="80" rx="16" fill="#131A2A" stroke="#D4AF37" stroke-width="4"/><g fill="#F5D061"><circle cx="31" cy="31" r="7"/><circle cx="69" cy="31" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="31" cy="69" r="7"/><circle cx="69" cy="69" r="7"/></g></svg>`;

const spinnerLevelSvg = () => {
  const wedge = (index) => {
    const start = ((index * 30 - 90) * Math.PI) / 180;
    const end = (((index + 1) * 30 - 90) * Math.PI) / 180;
    const x0 = 50 + 40 * Math.cos(start);
    const y0 = 50 + 40 * Math.sin(start);
    const x1 = 50 + 40 * Math.cos(end);
    const y1 = 50 + 40 * Math.sin(end);
    return `<path d="M50 50 L${x0.toFixed(1)} ${y0.toFixed(1)} A40 40 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${index % 2 ? '#2B3346' : '#F5D061'}"/>`;
  };
  return `<svg viewBox="0 0 100 100" role="img" aria-label="Ilustrasi spinner dua belas sektor">${Array.from({ length: 12 }, (_, index) => wedge(index)).join('')}<circle cx="50" cy="50" r="9" fill="#131A2A" stroke="#F5D061" stroke-width="3"/><path d="M50 4 L44 16 L56 16 Z" fill="#F5D061"/></svg>`;
};

const renderLevelSelect = (state) => `
  <div class="redesign-flow redesign-levels">
    ${screenHeader("level-select-title", "Langkah 1 dari 2", "Pilih Level",
      '<button class="btn-icon" type="button" data-action="show-level-info" aria-label="Buka petunjuk level" aria-haspopup="dialog">?</button>')}
    <div class="redesign-level-grid redesign-level-stack">
      <article class="redesign-level-card">
        <div class="redesign-level-art" aria-hidden="true">${coinSideSvg("front", "level")}</div>
        <div>
          <p class="redesign-kicker">Level 1 · Permainan terbuka</p>
          <h2>Gerbang Koin</h2>
          <p>Kenali sisi Angka dan Gambar lewat percobaan lempar koin.</p>
          ${button("Masuk Level Koin", "select-level-1", "button-secondary")}
        </div>
      </article>
      <article class="redesign-level-card">
        <div class="redesign-level-art" aria-hidden="true">${dieLevelSvg()}</div>
        <div>
          <p class="redesign-kicker">Level 2 · Permainan terbuka</p>
          <h2>Arena Dadu</h2>
          <p>Dua lemparan dadu berpasangan dengan 36 kemungkinan hasil.</p>
          ${button("Masuk Room Dadu", "select-level-2", "button-secondary")}
        </div>
      </article>
      <article class="redesign-level-card">
        <div class="redesign-level-art" aria-hidden="true">${spinnerLevelSvg()}</div>
        <div>
          <p class="redesign-kicker">Level 3 · Permainan terbuka</p>
          <h2>Arena Spinner</h2>
          <p>Tebak wayang lalu putar; peluang satu dari dua belas.</p>
          ${button("Masuk Room Spinner", "select-level-3", "button-secondary")}
        </div>
      </article>
    </div>
  </div>`;

const renderFormulaBook = (state) => {
  const dice = state.session.activeLevel === 2;
  const spinner = state.session.activeLevel === 3;
  return `<div class="redesign-flow redesign-book learning-book">
    ${screenHeader('formula-book-title', spinner ? 'Buku Level 3' : dice ? 'Buku Level 2' : 'Buku Level 1', spinner ? 'Teori Peluang Spinner' : dice ? 'Teori Peluang Dadu' : 'Teori Peluang Koin')}
    <div class="redesign-lesson">
      ${spinner ? `<article><h2>Spinner dengan 12 sektor</h2><div class="book-spinner" role="img" aria-label="Spinner berisi 12 tokoh wayang pada sektor sama besar">${SPINNER_WAYANG.map((wayang, i) => `<figure class="book-wayang-card" style="--sector:${i}"><span class="book-wayang-frame">${wayangImage(i, wayang.name)}</span><figcaption>${wayang.name}</figcaption></figure>`).join('')}</div><p>Spinner memiliki dua belas sektor tokoh wayang sama besar. Ruang sampel S = {W1, W2, …, W12}; n(S) = 12.</p></article>
        <article><h2>Peluang satu sektor</h2><p class="formula">P(E) = n(E) / n(S) = 1/12</p><p>Jika E adalah satu tokoh wayang tertentu, hanya satu sektor yang memenuhi dari dua belas kemungkinan.</p></article>` : dice ? `<article><h2>Enam sisi &amp; pasangan dadu</h2><div class="book-die" role="img" aria-label="Ilustrasi enam permukaan dadu bernomor satu sampai enam">${[1, 2, 3, 4, 5, 6].map((v) => `<span>${v}</span>`).join('')}</div><p>Satu dadu punya 6 sisi. Dua lemparan berpasangan membentuk S = {11, 12, …, 66}; n(S) = 36.</p></article>
        <article><h2>Peluang kejadian dadu</h2><p class="formula">P(E) = n(E) / n(S) = 1/36</p><p>Untuk pasangan tertentu seperti (4,6), hanya satu hasil yang memenuhi dari 36 kemungkinan.</p></article>` : `
        <article><h2>Dua sisi koin</h2><div class="book-coins" role="img" aria-label="Ilustrasi sisi Angka A dan sisi Gambar G">${coinSideSvg('front', 'book')} ${coinSideSvg('back', 'book')}</div><p>A berarti Angka dan G berarti Gambar. Satu lemparan: S = {A, G}, n(S) = 2.</p></article>
        <article><h2>Pohon kemungkinan dua lemparan</h2><svg class="book-tree" viewBox="0 0 420 170" role="img" aria-label="Dari lemparan pertama A atau G bercabang lagi menjadi AA, AG, GA, GG"><path d="M18 84L135 40M18 84L135 130M155 40L290 18M155 40L290 64M155 130L290 108M155 130L290 152" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor" font-size="20"><text x="8" y="75">S</text><text x="135" y="35">A</text><text x="135" y="125">G</text><text x="298" y="25">AA</text><text x="298" y="70">AG</text><text x="298" y="115">GA</text><text x="298" y="160">GG</text></g></svg><p>Urutan penting: AG tidak sama dengan GA. Keempatnya tetap mungkin terjadi.</p></article>
        <article><h2>Rumus peluang kejadian</h2><p class="formula">P(E) = n(E) / n(S)</p><p>n(E) banyaknya hasil yang cocok; n(S) banyaknya seluruh hasil mungkin. Misal E = tepat AG, n(E) = 1 dari n(S) = 4, maka P(E) = 1/4.</p></article>`}
    </div>
    <div class="book-footer-actions">
      ${state.session.bookCountdownUntil && Date.now() < state.session.bookCountdownUntil ? `<div class="book-countdown-number" role="status" aria-label="Buku wajib dibaca, lanjut dalam ${Math.max(1, Math.ceil((state.session.bookCountdownUntil - Date.now()) / 1000))} detik">${Math.max(1, Math.ceil((state.session.bookCountdownUntil - Date.now()) / 1000))}</div><button class="button button-primary" type="button" disabled>Menunggu…</button>` : state.app.bookReturn === SCREEN.MODE_SELECT ? button('Pilih Mode', 'start-game', 'button-primary') : state.app.bookReturn === SCREEN.COIN_GATE ? button('Kembali ke permainan', 'go-back', 'button-primary') : button('Kembali pilih mode', 'go-back', 'button-secondary')}
    </div>
  </div>`;
};

const renderCredits = () => `
  <div class="redesign-flow">
    ${screenHeader("credits-title", "Tentang Probify", "Kredit Game")}
    <dl class="redesign-credits">
      <div class="redesign-credit-owner"><dt>Founder</dt><dd class="redesign-credit-name">Alfina Pristya Rahmawati</dd><dd class="redesign-credit-nim">2302110027</dd><dd class="redesign-credit-study">Pendidikan Matematika</dd></div>
      <div class="redesign-credit-programmer"><dt>Programmer</dt><dd class="redesign-credit-name">Ahmad Dany Fathin Nawwaf A.md.</dd><dd class="redesign-credit-nim">2605101063L</dd><dd class="redesign-credit-study">Teknik Informatika</dd></div>
    </dl>
    <p class="redesign-credit-campus">${CAMPUS_NAME}</p>
    <p class="redesign-credit-author">Dikembangkan oleh ${AUTHOR_TEXT}</p>
  </div>`;

const audioIcon = (isMuted) => isMuted
    ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
    : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;

const formatOutcome = (value, session) => session.activeLevel === 3 ? SPINNER_WAYANG[value].label : value;

const renderLearningPanel = (state) => {
  const session = state.session;
  const fmt = (value) => formatOutcome(value, session);
  if (session.mode !== 'quiz' && session.friendMode !== 'contest' && (session.phase === 'learning' || session.phase === 'polya')) {
    const { results } = session;
    return `<div class="learning-history-float" aria-label="Riwayat hasil lemparan">
      <aside class="learning-panel learning-history-card"><h2>Pemain A</h2><p>${results.filter((_, i) => i % 2 === 0).map(fmt).join(' · ') || '—'}</p></aside>
      <aside class="learning-panel learning-history-card"><h2>${session.mode === GAME_MODE.LEARNING_SOLO ? 'Komputer' : 'Pemain B'}</h2><p>${results.filter((_, i) => i % 2 === 1).map(fmt).join(' · ') || '—'}</p></aside>
    </div>`;
  }
  if (session.phase === 'guess' || session.phase === 'quiz-ready' || session.phase === 'question') return `<section class="learning-panel" aria-live="polite">
    <h2>Uji Pemahaman · ${session.quizLevel || 'Mudah'}</h2>
    ${session.phase === 'guess' ? `<p>Duga hasil sebelum ${spinnerLevel(session) ? 'memutar' : diceLevel(session) ? 'lempar dadu' : 'melempar'}. Dugaan tidak dinilai.</p>` : `<p>Dugaan: ${spinnerLevel(session) ? (session.guess === null ? '—' : SPINNER_WAYANG[session.guess].name) : isNumberLevel(session) ? (session.guess === 'A' ? 'Ganjil' : 'Genap') : (session.guess === 'A' ? 'Angka' : 'Gambar')}. ${session.phase === 'question' ? 'Jawab pertanyaan pada pop-up.' : ` ${spinnerLevel(session) ? 'Putar spinner' : diceLevel(state.session) ? 'Lempar dadu' : 'Lempar koin'} untuk melihat hasil.`}${guessActualNote(session)}</p>`}
  </section>`;
  if (session.friendMode === 'contest') {
    const { target, a, b, tieCount, winner, history } = session.contest;
    return `<div class="learning-history-float" aria-label="Hasil kompetisi">
      <aside class="learning-panel learning-history-card"><h2>Pemain A</h2><p>${a === null ? '—' : fmt(a)}</p></aside>
      <aside class="learning-panel learning-history-card"><h2>Pemain B</h2><p>${b === null ? '—' : fmt(b)}</p></aside>
    </div>
    <section class="learning-panel contest-status-panel" aria-live="polite"><h2>Kompetisi Teman</h2>
      <p>Target sistem: <strong>${target === null ? 'sedang diundi…' : fmt(target)}</strong> · Seri berturut-turut: ${tieCount} / 2</p>
      ${history.length ? `<p>Riwayat: ${history.map((round, i) => `${i + 1}. ${fmt(round.a)}-${fmt(round.b)} (${round.result === 'tie' ? 'seri' : `Pemain ${round.result} menang`})`).join(' · ')}</p>` : ''}
      ${winner ? `<p class="learning-winner">Pemain ${winner} menang · Pemain ${winner === 'A' ? 'B' : 'A'} kalah.</p>${button('Coba Lagi', 'contest-replay', 'button-primary')}` : ''}
    </section>`;
  }
  const { results } = session;
  return `<section class="learning-panel" aria-live="polite"><h2>${session.phase === 'polya' ? 'Pembuktian empat langkah Polya' : `Kejadian ${Math.floor(results.length / 2) + 1} dari ${session.packageCount}`}</h2>
    ${session.phase === 'learning' ? `<p>Giliran ${session.turn === 'A' ? 'Pemain A' : session.mode === GAME_MODE.LEARNING_SOLO ? 'Komputer' : 'Pemain B'}. Setiap paket terdiri dari dua ${spinnerLevel(session) ? 'putaran' : 'lemparan'}.</p>` : `<p>Semua ${spinnerLevel(session) ? 'putaran' : 'lemparan'} selesai. Pelajari hasil setiap paket berikut.</p>`}
    <div class="learning-scoreboard"><div><strong>Pemain A</strong><p>${results.filter((_, i) => i % 2 === 0).map(fmt).join(' · ') || '—'}</p></div><div><strong>${session.mode === GAME_MODE.LEARNING_SOLO ? 'Komputer' : 'Pemain B'}</strong><p>${results.filter((_, i) => i % 2 === 1).map(fmt).join(' · ') || '—'}</p></div></div>
  </section>`;
};

const diceArena = (state) => {
  const value = state.session.dieResult || 1;
  const rolling = state.session.dieRolling;
  return `<div class="dice-arena-wrap"><div class="dice-cube-scene ${rolling ? 'is-rolling' : ''} show-${value}" data-dice-scene role="img" aria-label="${rolling ? `Dadu sedang dilempar untuk hasil ${value}` : state.session.dieResult ? `Dadu menunjukkan ${value}` : 'Dadu siap dilempar'}">
    <div class="dice-cube"><span class="dice-cube-face dice-face-front">1</span><span class="dice-cube-face dice-face-back">6</span><span class="dice-cube-face dice-face-right">3</span><span class="dice-cube-face dice-face-left">4</span><span class="dice-cube-face dice-face-top">2</span><span class="dice-cube-face dice-face-bottom">5</span></div>
  </div></div>`;
};

const spinnerWheel = (state, spinning) => {
  const result = state.session.spinnerResult;
  return `<div class="spinner-arena"><div class="spinner-disc ${spinning ? 'is-spinning' : ''} ${result !== null && !spinning ? 'is-landed' : ''}" data-spinner-disc style="--needle-final:${result !== null ? result * 30 : 0}deg">
    <div class="spinner-wheel" data-spinner-wheel role="img" aria-label="${result !== null ? `Spinner berhenti di ${SPINNER_WAYANG[result].name}` : 'Spinner siap diputar'}"></div>
    <div class="spinner-labels" aria-hidden="true">${SPINNER_WAYANG.map((wayang, index) => {
      const angle = (index * 30 * Math.PI) / 180;
      const x = 50 + 35 * Math.sin(angle);
      const y = 50 - 35 * Math.cos(angle);
      const landed = result !== null && !spinning && index === result;
      return `<span class="spinner-sector ${landed ? 'is-target' : ''}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%" data-sector="${index}" title="${wayang.name}">${wayangImage(index, wayang.name)}</span>`;
    }).join('')}</div>
    <span class="spinner-needle" aria-hidden="true"></span>
    <span class="spinner-hub" aria-hidden="true"></span>
  </div></div>`;
};

const canTossCoin = (session) => ['learning', 'contest-a', 'contest-b', 'quiz-ready'].includes(session.phase)
  && !(session.phase === 'learning' && session.mode === GAME_MODE.LEARNING_SOLO && session.turn === 'B');
const spinnerLevel = (session) => session.activeLevel === 3;
const isNumberLevel = (session) => session.activeLevel === 2 || session.activeLevel === 3;
const spinnerGuessSelect = (session) => `<select class="spinner-guess-select" data-guess-select ${session.phase === 'guess' ? '' : 'disabled'} aria-label="Pilih wayang tebakan">
    <option value="" ${session.guess === null ? 'selected' : ''} disabled>Pilih wayang…</option>
    ${SPINNER_WAYANG.map((wayang, index) => `<option value="${index}" ${session.guess === index ? 'selected' : ''}>${wayang.name}</option>`).join('')}
  </select>`;
// Dugaan tidak mengubah skor; teks ini hanya membandingkan dugaan dengan hasil lemparan.
const guessActualNote = (session) => {
  if (session.mode !== GAME_MODE.QUIZ || session.guess === null || session.guess === undefined || session.phase !== 'question') return '';
  const result = session.results?.[0];
  if (result === null || result === undefined) return '';
  let guessText, actualText, matches;
  if (spinnerLevel(session)) {
    guessText = SPINNER_WAYANG[session.guess]?.name ?? '—';
    actualText = SPINNER_WAYANG[result]?.name ?? '—';
    matches = session.guess === result;
  } else if (diceLevel(session)) {
    guessText = session.guess === 'A' ? 'Ganjil' : 'Genap';
    actualText = `mata ${result} (${result % 2 ? 'ganjil' : 'genap'})`;
    matches = (session.guess === 'A') === (result % 2 === 1);
  } else {
    guessText = session.guess === 'A' ? 'Angka' : 'Gambar';
    actualText = result === 'A' ? 'Angka' : 'Gambar';
    matches = session.guess === result;
  }
  return ` Hasil: ${actualText}; dugaan ${guessText} ${matches ? 'sesuai' : 'tidak sesuai'} (tidak dinilai).`;
};
const diceLevel = (session) => session.activeLevel === 2;
const renderCoinGate = (state) => `<div class="coin-gate-shell ${spinnerLevel(state.session) ? 'is-spinner-level' : ''}">
  <header class="coin-gate-header">
    <div class="header-topline">
      <button type="button" class="btn-icon btn-back" data-action="go-back" aria-label="Kembali" id="btn-back-coin">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="header-titles">
        <p class="eyebrow">Level ${state.session.activeLevel || 1} · ${state.session.friendMode === 'contest' ? 'Kompetisi Teman' : state.session.mode === GAME_MODE.QUIZ ? 'Uji Pemahaman' : 'Belajar Peluang'}</p>
        <h1 class="title" id="coin-gate-title" tabindex="-1">${spinnerLevel(state.session) ? 'Arena Spinner' : diceLevel(state.session) ? 'Arena Dadu' : 'Gerbang Koin'}</h1>
      </div>
      <button class="btn-icon btn-hint" type="button" data-action="show-coin-hint" aria-label="Bantuan Ruang Sampel" aria-pressed="${Boolean(state.session.hintOpen)}" title="Hint">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1v.2h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>
        </svg>
      </button>
    </div>
  </header>

  <div class="learning-topbar">
    ${state.session.phase === 'learning' ? `<span class="learning-throw-progress">Kejadian ${Math.floor(state.session.results.length / 2) + 1} dari ${state.session.packageCount}</span>` : ''}
    ${spinnerLevel(state.session) || diceLevel(state.session) ? '' : `<button class="button button-secondary button-icon-only" type="button" data-action="inspect-coin" aria-pressed="false" aria-label="Lihat kedua sisi" title="Lihat kedua sisi">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
    </button>`}
    <button class="button button-secondary button-icon-only" type="button" data-action="go-formula-book" aria-label="Buka buku teori" title="Buka buku teori">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
    </button>
    ${state.session.hintOpen ? `<p class="learning-hint">${spinnerLevel(state.session) ? 'Spinner punya dua belas sektor sama besar: S = {W1, …, W12}, n(S) = 12. Jika E adalah satu wayang, n(E) = 1. Maka P(E) = 1/12.' : diceLevel(state.session) ? 'Dadu dimainkan dua lemparan berpasangan: S = {(1,1), …, (6,6)}, n(S) = 6 × 6 = 36. Jika E satu pasangan tertentu, n(E) = 1, maka P(E) = 1/36.' : 'Koin punya dua sisi: S = {A, G}, n(S) = 2. Jika E adalah muncul Angka, n(E) = 1. Maka P(E) = n(E)/n(S) = 1/2.'}</p>` : ''}
  </div>

  <div class="coin-arena kelir-stage ${spinnerLevel(state.session) ? 'spinner-arena-stage' : diceLevel(state.session) ? 'dice-arena-stage' : ''}" data-coin-arena>
    ${spinnerLevel(state.session) ? '' : gununganBackdrop()}
    <canvas class="fx-canvas" aria-hidden="true"></canvas>
    <div class="apex-flash"></div>
    <div class="shockwave-ring"></div>
    <p class="coin-result-badge" data-coin-result aria-live="polite">${state.session.spinnerSpinning ? 'Wayang sedang diputar…' : state.session.dieRolling ? 'Dadu sedang dilempar…' : state.session.results.at(-1) !== undefined && state.session.results.at(-1) !== null ? (spinnerLevel(state.session) ? `<span class="result-wayang-badge">${wayangImage(state.session.results.at(-1), SPINNER_WAYANG[state.session.results.at(-1)].name, 'result-wayang-thumb')}<span>Hasil: ${SPINNER_WAYANG[state.session.results.at(-1)].name}</span></span>` : `Hasil: ${diceLevel(state.session) ? `mata ${state.session.results.at(-1)}` : state.session.results.at(-1) === 'A' ? 'Angka (A)' : 'Gambar (G)'}`) : spinnerLevel(state.session) ? 'Siap diputar' : 'Siap dilempar'}</p>
    <p class="learning-throw-label" aria-hidden="true">${spinnerLevel(state.session) ? 'Ini percobaan peluang kejadian' : 'Ini percobaan peluang kejadian'}</p>

    ${spinnerLevel(state.session) ? spinnerWheel(state, state.session.spinnerSpinning) : diceLevel(state.session) ? diceArena(state) : `<div class="pedestal"></div>
    <div class="coin-shadow"></div>

    <div class="coin-row" data-coin-row>
      <div class="coin-stage">
        <div class="coin-3d coin-body" data-coin>
          <div class="coin-layer layer-1"></div>
          <div class="coin-layer layer-2"></div>
          <div class="coin-layer layer-3"></div>
          <div class="coin-layer layer-4"></div>
          <div class="coin-layer layer-5"></div>
          <div class="coin-face coin-front face-a">${coinSideSvg("front")}<span class="coin-glare"></span></div>
          <div class="coin-face coin-back face-g">${coinSideSvg("back")}<span class="coin-glare"></span></div>
          <div class="coin-edge"></div>
        </div>
      </div>
    </div>

    ${handIllustration()}
    <div class="arena-floor"></div>`}

    <div class="arena-controls-float ${canTossCoin(state.session) || state.session.phase === 'polya' || (state.session.mode === 'quiz' && (state.session.phase === 'guess' || state.session.phase === 'quiz-ready' || state.session.phase === 'question')) ? '' : 'is-audio-only'} ${!spinnerLevel(state.session) && state.session.mode === 'quiz' && state.session.phase === 'guess' ? 'has-guess' : ''}">
      ${canTossCoin(state.session) ? button(spinnerLevel(state.session) ? 'Putar Spinner' : diceLevel(state.session) ? 'Lempar Dadu' : 'Lempar Koin', 'toss-coin', 'button-primary') : state.session.phase === 'polya' ? button('Pembuktian', 'reopen-polya', 'button-primary') : state.session.mode === 'quiz' && state.session.phase === 'guess' ? (spinnerLevel(state.session) ? spinnerGuessSelect(state.session) : isNumberLevel(state.session) ? `${button('Duga Ganjil', 'guess-A', 'button-primary')}${button('Duga Genap', 'guess-G', 'button-primary')}` : `${button('Duga A', 'guess-A', 'button-primary')}${button('Duga G', 'guess-G', 'button-primary')}`) : state.session.mode === 'quiz' && state.session.phase === 'question' ? button('Pertanyaan', 'open-quiz-question', 'button-primary') : ''}
      <button class="button button-secondary redesign-audio" type="button" data-action="toggle-mute" aria-label="${state.app.isMuted ? 'Aktifkan suara' : 'Bisukan suara'}" aria-pressed="${state.app.isMuted}">${audioIcon(state.app.isMuted)}</button>
    </div>
  </div>
  ${renderLearningPanel(state)}
  ${state.session.turnNotice ? `<div class="turn-notice-modal" role="status" aria-live="polite">${state.session.turn === 'A' ? 'Giliran Pemain A' : state.session.mode === GAME_MODE.LEARNING_SOLO ? 'Giliran Komputer' : 'Giliran Pemain B'}</div>` : ''}
    ${state.session.polyaOpen ? `<div class="polya-modal-backdrop" data-action="close-polya">
      <div class="polya-modal" role="dialog" aria-modal="true" aria-labelledby="polya-modal-title">
        <button class="polya-modal-close" type="button" data-action="close-polya" aria-label="Tutup pembuktian">&times;</button>
        <h2 id="polya-modal-title">Pembuktian empat langkah Polya</h2>
        <p>Semua ${spinnerLevel(state.session) ? 'putaran' : 'lemparan'} selesai. Pelajari hasil setiap paket berikut.</p>
        ${state.session.explanations?.length ? state.session.explanations.map((item, i) => `<article class="polya-card"><h3>Kejadian ${i + 1} · ${item.outcome}</h3>
          <ol><li><strong>Memahami masalah:</strong> E adalah tepat urutan ${item.outcome} yang baru muncul.</li>
          <li><strong>Menyusun rencana:</strong> S = {${item.nS === 144 ? 'W1W1, …, W12W12' : item.nS === 36 ? '11, 12, …, 66' : item.nS === 4 ? 'AA, AG, GA, GG' : 'seluruh hasil mungkin'}}; cocok: {${item.matchingSamples.join(', ')}}.</li>
          <li><strong>Melaksanakan rencana:</strong> n(E) = ${item.nE}, n(S) = ${item.nS}; P(E) = n(E)/n(S) = ${item.fraction} = ${item.percentage}%.</li>
          <li><strong>Memeriksa kembali:</strong> ${item.nS === 144 ? 'dua belas sektor dikali dua belas menghasilkan 144 pasangan sama mungkin; satu di antaranya adalah E, sehingga P(E) = 1/144.' : `${item.outcome} adalah satu titik sampel dari ${item.nS}; hasil lain tetap mungkin, tetapi bukan E.`}</li></ol></article>`).join('') : ''}
      </div>
    </div>` : ''}
  </div>`;


const renderedMarkup = new WeakMap();

export const renderAll = (state) => {
  const views = {
    [SCREEN.MAIN_MENU]: renderMainMenu(),
    [SCREEN.MODE_SELECT]: renderModeSelect(state),
    [SCREEN.LEVEL_SELECT]: renderLevelSelect(state),
    [SCREEN.FORMULA_BOOK]: renderFormulaBook(state),
    [SCREEN.CREDITS]: renderCredits(),
    [SCREEN.COIN_GATE]: renderCoinGate(state)
  };
  Object.entries(views).forEach(([screen, html]) => {
    const target = document.querySelector(`[data-screen="${screen}"] [data-render]`);
    if (!target || renderedMarkup.get(target) === html) return;
    const mute = target.querySelector(".redesign-audio");
    if (screen === SCREEN.COIN_GATE && mute && target.querySelector('[data-coin-arena]')?.classList.contains('is-tossing')) {
      mute.setAttribute("aria-pressed", state.app.isMuted);
      mute.innerHTML = audioIcon(state.app.isMuted);
      return;
    } else {
      const action = target.contains(document.activeElement) && document.activeElement.dataset.action;
      target.innerHTML = html;
      if (action) target.querySelector(`[data-action="${action}"]`)?.focus({ preventScroll: true });
    }
    renderedMarkup.set(target, html);
  });
};

export const initRenderers = () => { renderAll(getState()); return subscribe(renderAll); };
