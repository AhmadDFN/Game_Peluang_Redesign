# Probify — Arsitektur

Frontend modular HTML/CSS/Vanilla JavaScript ES modules tanpa bundler/backend. Arah dependensi: input UI → controller → domain murni dan GameState → renderer. Hasil acak ditetapkan sebelum animasi, tidak dihitung dari timing DOM.

## Berkas

- `index.html`: shell splash, menu, pilihan level/mode, buku, arena koin/dadu, dialog uji dan boss.
- `css/theme.css`: variabel tema Dark & Gold; `css/redesign.css` bersama `base.css`, `layout.css`, `components.css`, `animations.css`: layout, animasi, aksesibilitas.
- `js/core/constants.js`: mode, layar, batas maksimal lima paket.
- `js/core/mathEngine.js`: enumerasi A/G, peluang urutan, parsing jawaban ekuivalen, lempar koin/dadu terinjeksi random, penilaian hasil kompetisi. Pure; tanpa DOM/state global.
- `js/core/gameFlow.js`: transisi paket belajar dan kompetisi, definisi pertanyaan, aturan progres uji/boss. Pure.
- `js/core/gameState.js`: satu sumber state aplikasi, session, dan progress.
- `js/core/gameController.js`: navigasi, timer animasi, giliran Komputer/Pemain B, dialog dan penyimpanan progres. Hanya controller mengubah state.
- `js/core/storage.js`: preferensi suara dan progres kuis/boss dengan localStorage + fallback aman.
- `js/ui/renderers.js`: layar dan buku SVG berilustrasi; merender data engine/state, tidak menghitung peluang.
- `js/ui/inputHandlers.js`, `screenManager.js`: interaksi dan perpindahan fokus/layar.
- `js/levels/coinGate.js`: animasi koin dan callback selesai; bukan sumber probabilitas.
- `tests/*.test.mjs`: Node built-in test runner untuk fungsi domain, penyimpanan, animasi, dan renderer.

## Aturan state

`session.activeLevel` 1/2, `mode` belajar-mandiri/belajar-teman/uji, `friendMode` belajar/kompetisi, `packageCount` 1..5, `phase`, `results`, `turn`, `contest`, `quizLevel`, dan `dieResult`. `progress.quizCompleted` adalah daftar tingkat yang telah dijawab; `progress.bossPassed` menandakan Level 2 terbuka. Reset sesi tidak menghapus progres. Level 3 tidak memiliki state gameplay.

Satu paket belajar = tepat dua entri hasil. Penjelasan Polya dihasilkan setelah paket terakhir dari `explainOutcome()` per pasangan. Kontrol kompetisi menggunakan target hasil Komputer dan penghitung seri berturut-turut; dua seri memicu target baru. Uji dan boss menilai nilai teoretis, bukan apakah tebakan cocok dengan hasil acak.