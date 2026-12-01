# Probify Pembelajaran Peluang Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah Probify menjadi pembelajaran peluang koin lengkap, kompetisi teman, uji pemahaman, gerbang boss, serta pratinjau dadu dengan progres lokal.

**Architecture:** Pertahankan aplikasi Vanilla JS/ES modules, shell HTML dan animasi Neo-Wayang. Domain peluang murni dan state terpusat; controller menangani transisi, renderer hanya membaca state. Level 2 tetap demo; spinner tetap terkunci.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript ES modules, Web Audio API, Node built-in test runner; tanpa dependensi baru.

**Spec:** `docs/superpowers/specs/2026-12-01-probify-peluang-berjenjang-design.md`

## Global Constraints

- Simpan perubahan pengguna yang belum di-commit dalam `css/redesign.css`, `docs/REDESIGN.md`, `index.html`, `js/app.js`, `js/core/gameController.js`, `js/ui/renderers.js`; jangan commit/push tanpa permintaan.
- Notasi Angka `A`, Gambar `G`, kejadian `E`, `P(E)=n(E)/n(S)`; dua hasil per lempar koin, empat urutan per paket dua lempar, hingga lima paket.
- Polya muncul hanya setelah semua paket, per paket, berdasarkan urutan hasil aktual; tidak muncul pada kompetisi, uji, atau dadu.
- Level 2 terbuka hanya setelah Sukar diselesaikan (benar/salah) DAN boss `AG` dijawab benar; Level 3 spinner terkunci.
- Navigasi kembali, keyboard, 44px target, reduced motion, dan responsive mobile tetap berfungsi; tidak ada akun/backend/framework.

## Review Focus

- Pecahan/desimal koma/persen/spasi bernilai setara tetapi bukan angka tidak boleh diterima sebagai jawaban: Task 1 tests.
- Klik cepat ketika koin masih beranimasi tidak boleh menambah giliran atau menduplikasi paket: Task 4 browser check.
- Menutup/meninggalkan kuis atau boss tanpa menjawab tidak boleh menandai tuntas atau membuka Level 2: Task 6 tests.
- Penyimpanan lokal rusak/tidak tersedia tidak boleh mematikan aplikasi: Task 2 tests.
- Dua seri, termasuk dua pemain sama-sama cocok target, mengundi target baru tepat setelah seri kedua: Task 5 tests.

---

### Task 1: Engine peluang murni

**Files:** Create `js/core/mathEngine.js`, `tests/mathEngine.test.mjs`.

**Interfaces:** Produces `sampleSpace(count)` array urutan A/G, `explainOutcome(pair)` object `{outcome,matchingSamples,nE,nS,fraction,percentage}`, `parseProbability(text)` number|null, `isCorrectProbability(text,numerator,denominator)` boolean, `drawCoin(random=Math.random)` A|G, `drawDie(random=Math.random)` integer 1..6, `evaluateContest(target,a,b)` A|B|tie. Semua tanpa DOM; random diinjeksi.

- [ ] Step 1: Tambah tes untuk `{A,G}`, `{AA,AG,GA,GG}`, `AG≠GA`, `explainOutcome('AG')` nE=1,nS=4,fraction='1/4', persentase 25; tolak input non-A/G dan random di luar [0,1).
- [ ] Step 2: Jalankan `node --test tests/mathEngine.test.mjs` dan pastikan RED karena modul belum ada.
- [ ] Step 3: Implementasi fungsi pure di `js/core/mathEngine.js`; validasi parameter sebelum enumerasi dan injeksi random.
- [ ] Step 4: Tes jawaban `1/4`,`0,25`,`0.25`,`25%`,` 1 / 4 ` benar; `1/0`, kosong, `Infinity`, kalimat bebas salah; `evaluateContest` satu cocok menang, dua cocok/nihil cocok seri; rerun node --test sampai GREEN.

### Task 2: Model sesi, konfigurasi, progres lokal, dan urutan navigasi

**Files:** Modify `js/core/constants.js`, `js/core/gameState.js`, `js/core/storage.js`, `js/core/gameController.js`, `index.html`; Test `tests/progress.test.mjs`.

**Interfaces:** `GAME_MODE` mandiri/teman/uji; `SCREEN` level-select/mode-select/formula-book/coin-gate/dice-gate; session `{activeLevel,mode,friendMode,packageCount,phase,results,turn,contest,...}`, progress `{quizCompleted:[...],bossPassed}`. `loadProgress(storage)`/`saveProgress(progress,storage)` round-trip status valid dengan fallback. Controller actions `go-level-select`, `select-level-1/2`, `go-mode-select`, `go-formula-book`, `go-back`, `select-mode-*` mengikuti alur menu→level→mode→buku. Render transaksi sesi tidak boleh memicu rerender arena saat animasi.

- [ ] Step 1: Tes progres kosong, korup, storage throw, simpan/muat kuis dan boss; RED.
- [ ] Step 2: Implementasi state/session/progress/storage; jalankan tes GREEN.
- [ ] Step 3: Ubah pengendali navigasi dan shell untuk layar dadu/buku; verifikasi browser bahwa Menu Utama tidak memuat buku, level menuju pilihan mode, dan mode membuka buku sebelum permainan pertama.

### Task 3: Pemilihan level/mode dan buku berilustrasi

**Files:** Modify `js/ui/renderers.js`, `css/redesign.css`, `css/theme.css`, `index.html`; add focused `js/ui/lessonIllustrations.js` only if SVGs grow large.

**Interfaces:** `renderLevelSelect(state)`, `renderModeSelect(state)`, `renderFormulaBook(state)`; action level2 boss jika quizCompleted includes sukar dan !bossPassed; level3 inert; mode level2 selain mandiri disabled. SVG pohon kemungkinan 1/2 lempar koin dan enam sisi dadu dengan alt/aria.

- [ ] Step 1: Tambah assert DOM/browser/manual checklist: buku tak ada di menu, level2 terkunci hingga kuis sukar, spinner terkunci, buku berubah mengikuti level, mode non-mandiri dadu disabled, ilustrasi punya label.
- [ ] Step 2: Implementasi markup, gaya adaptif, serta ilustrasi; jalankan checklist desktop/360px dan fokus keyboard; perbaiki hasil.

### Task 4: Inspeksi koin, paket belajar, dan empat langkah Polya

**Files:** Modify `js/levels/coinGate.js`, `js/core/gameController.js`, `js/ui/renderers.js`, `js/ui/inputHandlers.js`, `css/redesign.css`; Test `tests/learning.test.mjs` for pure session transition helper if extracted.

**Interfaces:** `animateCoinToss([symbol], onComplete)` must signal actual completion (including reduced-motion), keeping existing animation; `advanceLearning(state,outcome)` rejects early/out-of-turn actions, completes only after 2*packageCount tosses; `explainOutcome(pair)` from Task 1. `packageCount` 1..5. Inspect flips face without committing toss; hint n(S)=2; top label during throw.

- [ ] Step 1: Tes paket 1/2/5, turn A→AI/B, result per pair, n invalid, Polya absent before final toss; RED.
- [ ] Step 2: Implementasi controller + animation callback + markup Polya per paket; tes GREEN.
- [ ] Step 3: Browser uji: inspeksi A/G sebelum lempar, 2 kejadian→4 lempar→Polya empat langkah pada tiap paket, klik berulang saat animasi tidak menduplikasi, backing out membatalkan sesi, reduced motion tetap mencapai hasil.

### Task 5: Kompetisi teman dan undian ulang

**Files:** Modify `js/core/gameController.js`, `js/ui/renderers.js`, `css/redesign.css`; Test `tests/contest.test.mjs`.

**Interfaces:** `advanceContest(state,outcome)` target AI terlebih dulu, giliran A lalu B; exactly one match wins; both/neither match increments tieCount; tieCount 2 triggers new animated target draw and resets tieCount. Replay resets contest and draws fresh target, no Polya.

- [ ] Step 1: Tes pasangan cocok tunggal, dua cocok, tak satu pun cocok, dua seri→target diundi lagi, replay reset; RED.
- [ ] Step 2: Implementasi transisi dan papan A kiri/B kanan + status target + pengumuman menang/kalah; GREEN.
- [ ] Step 3: Browser uji serial target/A/B, dua seri, undian baru, menang, Coba Lagi, kembali di tengah sesi.

### Task 6: Uji pemahaman dan boss Level 2

**Files:** Modify `js/core/gameController.js`, `js/ui/renderers.js`, `js/core/storage.js`, `css/redesign.css`; Test `tests/quiz.test.mjs`.

**Interfaces:** `QUIZ_QUESTIONS` mudah `P(G)=1/2`, normal `P(A atau G)=1`, sukar `P(A dan G)=0`; `submitQuizAnswer(state,text)` always records completion after submission, regardless correctness; `submitBossAnswer(state,text)` records bossPassed only for 1/4. Guess A/G never changes correctness; answer always prompted after one toss. Progress persisted only on submit.

- [ ] Step 1: Tes tebakan benar/salah tetap bertanya, jawaban salah menuntaskan sukar, urutan level uji, boss salah tetap tertutup, boss benar membuka dan persist, menutup tanpa submit tidak membuka; RED.
- [ ] Step 2: Implementasi dialog masukan, feedback edukatif, transisi/progres; GREEN.
- [ ] Step 3: Browser uji alur tiga tingkat hingga boss; reload mengembalikan progres; salah tetap dapat latihan boss; benar masuk buku dadu.

### Task 7: Dadu demo, dokumen, dan regresi end-to-end

**Files:** Modify `js/core/gameController.js`, `js/ui/renderers.js`, `css/redesign.css`, `docs/CONCEPT_GDD.md`, `docs/ARCHITECTURE.md`, `docs/RULES.md`, `docs/TODO.md`, `docs/REDESIGN.md`, `docs/PROGRESS.md`; tests existing + browser checklist.

**Interfaces:** `drawDie(random)` dari Task 1, satu lempar per klik, hasil 1..6; buku dadu, menu mode disabled; spinner hanya kartu terkunci.

- [ ] Step 1: Implementasi dadu berilustrasi enam sisi, tombol ulang, status hasil; browser test dengan random injeksi/berulang memastikan 1..6 dan tidak ada Polya.
- [ ] Step 2: Perbarui dokumen lama agar tak lagi menginstruksikan AI duel/five rounds/kartu; tandai TODO baru sesuai kenyataan, catat fitur dan keterbatasan.
- [ ] Step 3: Jalankan `node --test tests/*.test.mjs`, `node --check` pada semua JS, browser desktop/mobile untuk menu→buku→belajar/teman/kompetisi/uji→boss→dadu dan audit fokus/console; catat temuan serta perbaiki regresi.

Tidak commit/push: instruksi repo melarang tanpa permintaan eksplisit. Pengguna sudah meminta langsung 'setelah itu kerjakan', jadi lanjut native execution setelah menulis dan meninjau rencana ini.
