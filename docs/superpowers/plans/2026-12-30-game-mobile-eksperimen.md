# Eksperimen Frekuensi dan Navigasi Mobile — Rencana

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambah eksperimen frekuensi relatif, bintang, riwayat, getaran, dan navigasi mode/level yang lebih ringkas.

**Architecture:** Hitungan ada di modul murni (`experiment.js`, `progress.js`); controller mengubah GameState; renderer hanya menggambar.

**Tech Stack:** Vanilla JS ES modules, SVG, Node test runner, Capacitor 7.

**Spec:** `docs/superpowers/specs/2026-12-30-game-mobile-eksperimen-design.md`

## Global Constraints

- Semua impor memakai satu `?v=r110`.
- Maksimum 10.000 percobaan per eksperimen; 30 entri riwayat; bintang Eksperimen pada 100 percobaan.
- Tidak ada level yang dikunci. `main` tidak disentuh.

## Review Focus

- Data tersimpan rusak atau versi lama: dimuat tanpa galat, bintang kuis lama tetap ada.
- Menekan 1.000× berulang sampai batas: berhenti tepat di 10.000 dan tombol nonaktif.
- Keluar lalu masuk eksperimen: mulai kosong, riwayat tidak dobel untuk eksperimen yang sama.
- Kejadian berpeluang kecil (1/12): garis dan skala tetap terbaca.
- Penyimpanan lokal ditolak: permainan tetap jalan.

### Task 1: Mesin eksperimen
**Files:** Create `js/core/experiment.js`; Test `tests/experiment.test.mjs`
**Produces:** `MAX_TRIALS`, `EXPERIMENT_EVENTS[level] → [{id,label,numerator,denominator,matches}]`, `runTrials(level, results, count, random) → results[]`, `summarize(results, event) → {n,count,value}`, `frequencySeries(results, event, maxPoints=120) → [{n,value}]`, `yMaxFor(series, event) → number`
- [x] Tes gagal, implementasi, tes lulus, commit

### Task 2: Progres, bintang, riwayat
**Files:** Create `js/core/progress.js`; Modify `js/core/storage.js`, `js/core/gameState.js`; Test `tests/stars.test.mjs`, `tests/progress.test.mjs`, `tests/session.test.mjs`
**Produces:** `progress = {quizByLevel, learned:number[], trials:{1,2,3}, history:[{id,at,level,kind,detail}]}`, `starsFor(progress, level) → {learn,experiment,quiz,total}`, `markLearned(progress, level)`, `recordTrials(progress, level, n)`, `recordHistory(progress, entry)`, `clearHistory(progress)`
- [x] Tes gagal, implementasi, tes lulus, commit

### Task 3: Getaran
**Files:** Create `js/core/haptics.js`; Modify `storage.js`, `AndroidManifest.xml`; Test `tests/haptics.test.mjs`
**Produces:** `setVibration(on)`, `vibrateLanding(nav, reducedMotion) → boolean`; preferensi `isVibrationOn` (default true)
- [x] Tes gagal, implementasi, tes lulus, commit

### Task 4: Layar dan alur
**Files:** Modify `renderers.js`, `gameController.js`, `constants.js`, `index.html`, `css/redesign.css`; Create `css/experiment.css`, `js/ui/chart.js`; Test `tests/renderer.test.mjs`, `tests/chart.test.mjs`
**Produces:** `SCREEN.EXPERIMENT='experiment'`, `SCREEN.HISTORY='history'`; `frequencyChart(series, event, n) → string SVG`; `nearestPoint(series, n)`
- [x] Tes gagal, implementasi, tes lulus, commit

### Task 5: Verifikasi dan dokumen
- [ ] Uji ketuk dan 10 ukuran layar; perbarui README, ARCHITECTURE, kebijakan privasi; reviewer; push branch
