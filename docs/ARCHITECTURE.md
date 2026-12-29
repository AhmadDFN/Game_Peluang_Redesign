# Probify — Arsitektur

Frontend modular HTML/CSS/Vanilla JavaScript ES modules tanpa bundler/backend. Arah dependensi: input UI → controller → domain murni dan GameState → renderer. Hasil acak ditetapkan sebelum animasi, tidak dihitung dari timing DOM.

## Berkas

- `index.html`: shell splash, menu, pilihan level/mode, buku, arena koin/dadu/spinner, dan dialog Uji Pemahaman opsional.
- `css/theme.css`: variabel tema Dark & Gold; `base.css` kerangka layar dan area aman; `components.css` tombol, kartu pilihan, dialog; `redesign.css` menu, buku, kredit; `arena.css` satu kerangka arena untuk koin, dadu, dan spinner; `animations.css` gerak.
- `js/core/constants.js`: mode, layar, batas maksimal lima paket.
- `js/core/mathEngine.js`: enumerasi A/G, peluang urutan, parsing jawaban ekuivalen, lempar koin/dadu terinjeksi random, penilaian hasil kompetisi. Pure; tanpa DOM/state global.
- `js/core/spinner.js`: 12 tokoh wayang bernama sebagai satu sumber data, undian seragam, dan penjelasan peluang 1/12. Ganti label/ilustrasi wayang terpusat di sini.
- `js/core/gameFlow.js`: transisi paket belajar dan kompetisi serta definisi pertanyaan opsional. Pure; hasil kuis tidak mengunci level.
- `js/core/experiment.js`: kejadian per level, percobaan berulang (maksimum 10.000), dan deret frekuensi relatif. Pure.
- `js/core/progress.js`: bintang per level dan riwayat 30 kegiatan. Pure.
- `js/core/haptics.js`: getaran saat mendarat; mati bila sakelar dimatikan atau gerak diminimalkan.
- `js/ui/chart.js`, `js/ui/format.js`: grafik SVG dan format angka.
- `js/core/gameState.js`: satu sumber state aplikasi, session, dan progress termasuk tebakan/hasil spinner.
- `js/core/gameController.js`: navigasi, timer animasi, giliran Komputer/Pemain B, pengendalian percobaan dan penyimpanan progres. Hanya controller mengubah state.
- `js/core/storage.js`: preferensi suara dan riwayat progres kuis lokal + fallback aman; tidak digunakan sebagai syarat akses level.
- `js/ui/renderers.js`: layar dan buku berilustrasi; merender data engine/state, tidak menghitung peluang.
- `js/ui/inputHandlers.js`, `screenManager.js`: interaksi dan perpindahan fokus/layar.
- `js/levels/coinGate.js`: animasi koin dan callback selesai; bukan sumber probabilitas.
- `tests/*.test.mjs`: Node built-in test runner untuk fungsi domain, penyimpanan, animasi, dan renderer.

## Aturan state

`session.activeLevel` 1/2/3, `mode`, `friendMode`, `packageCount` 1..5, `phase`, `results`, `turn`, `contest`, `quizLevel`, `tossing`, `tossResult`, `polyaOpen`, dan `hintOpen`. `pendingMode` menandai lembar jumlah paket; `experiment` berisi hasil mentah sehingga kejadian dapat diganti tanpa mengacak ulang. `progress.learned`, `progress.trials`, dan `progress.history` menyimpan bintang dan riwayat. `progress.quizByLevel` menyimpan riwayat Uji Pemahaman per level dan tidak mengunci apa pun; format lama `quizCompleted` dipindahkan ke level 1 saat dimuat. Reset sesi tidak menghapus progres.

Satu paket belajar pada setiap arena = tepat dua entri hasil. Batas paket: koin 5, dadu 3, spinner 3. Progres kuis disimpan terpisah per level. Penjelasan Polya dihasilkan setelah paket terakhir dari `explainOutcome()` per pasangan. Kontrol kompetisi menggunakan target hasil Komputer dan penghitung seri berturut-turut; dua seri memicu target baru. Kuis menilai nilai teoretis. Level 2 menggunakan mesin sesi berpasangan dengan n(S) = 36. Level 3 memakai mesin sesi yang sama dengan Level 1 (paket dua putaran, giliran, Polya, kuis, kompetisi) tetapi hasilnya indeks wayang dari `drawSpinner()` seragam 0..11; arena `coin-gate` menukar koin dengan roda spinner, dan `explainSpinnerPair()` menghasilkan pembuktian Polya dengan n(S) = 144.