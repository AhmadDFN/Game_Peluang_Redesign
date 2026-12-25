# Laporan Perbaikan — Probify Audit QA

Tanggal: 25 Desember 2026
Basis: `03-action-plan.md` (approve semua, Opsi A untuk H1).

## 1. Hasil verifikasi

| Pemeriksaan | Hasil |
|---|---|
| `node --test` | 33 pass, 0 fail |
| Cek sintaks 8 modul yang diubah | OK |
| Verifikasi perbaikan (12 skenario) | 12/12 PASS |
| Verifikasi tambahan desktop + mobile (8 skenario) | 8/8 PASS |
| Regresi alur QA awal (26 skenario x 2 viewport) | 26 PASS, 0 FAIL, 0 console error |
| `node scripts/build-web.js` | OK, 34 file |

Semua temuan CRITICAL/HIGH/MEDIUM/LOW pada `01-code-review-report.md` dan `02-live-qa-report.md` sudah diperbaiki. Cache-busting `?v=` untuk modul yang berubah dinaikkan agar browser tidak memakai versi lama.

## 2. Daftar perubahan

| # | Temuan | Perubahan | File |
|---|---|---|---|
| 1 | Q1 jawaban benar setelah salah | `submitQuiz` mengizinkan periksa ulang setelah jawaban salah, mengunci setelah benar, dan feedback dibersihkan saat input berubah | `js/core/gameController.js` |
| 2 | H1 kunci spinner Sukar | Kunci jadi `12/144` (nilai `1/12`), alasan diperbaiki, tes baru ditambahkan | `js/core/spinner.js`, `tests/spinner.test.mjs` |
| 3 | H2 hint dadu | Teks hint memakai n(S) = 36 dengan pasangan (1,1)…(6,6) | `js/ui/renderers.js` |
| 4 | M3/Q2 ringkasan kuis | Ringkasan "Jawaban benar X dari 3" tampil di dialog sebelum kembali; label tombol berubah | `js/core/gameController.js` |
| 5 | M1 dugaan dadu | Dugaan Ganjil/Genap dibandingkan dengan paritas mata hasil, diberi label "tidak dinilai" | `js/ui/renderers.js` |
| 6 | M2 redaksi Polya | Langkah 4 memakai redaksi khusus untuk n(S) = 144 | `js/ui/renderers.js` |
| 7 | M4 aria-label mute | Label berubah "Bisukan suara"/"Aktifkan suara" mengikuti status | `js/ui/renderers.js` |
| 8 | M5 splash dilewati | Splash punya `data-action="skip-splash"`, klik atau Enter/Space melewati dua tahap | `index.html`, `js/ui/inputHandlers.js`, `js/core/gameController.js`, `css/components.css` |
| 9 | Q4 refresh membuang sesi | `beforeunload` meminta konfirmasi selama sesi aktif | `js/core/gameController.js` |
| 10 | Q3 dugaan tanpa hasil | Catatan "Hasil: …; dugaan … sesuai/tidak sesuai" tampil untuk koin, dadu, spinner | `js/ui/renderers.js` |
| 11 | L1 dead code audio | `playCoinToss`, `playMetalPing`, getter `isMuted` dihapus | `js/core/audioEngine.js` |
| 12 | L3 logo webp | `<picture>` memakai webp dengan fallback PNG | `index.html` |
| 13 | L4 `#modal-root` | Elemen kosong dihapus dari DOM | `index.html` |
| 14 | L5 `beforeunload` redundan | Simpan preferensi di `beforeunload` diganti konfirmasi sesi aktif | `js/core/gameController.js` |
| 15 | L2 `outcomeMaxFor` | Dipakai `isOutcomeFor` di produksi, bukan hanya tes | `js/core/mathEngine.js` |

Catatan tambahan:
- `submitQuizAnswer` kini menandai tingkat tuntas hanya jika jawaban benar. Tes lama "kesalahan tetap selesai" diganti menjadi "jawaban salah tidak menuntaskan tingkat dan boleh dicoba ulang".
- Panel kuis sebelumnya tidak pernah dirender (`if (session.mode === 'quiz') return ''`). Guard dihapus agar status dugaan terlihat, tombol dugaan ganda dihapus dari panel (tetap ada di kontrol arena).
- `guessLabels` menjadi tidak terpakai dan dihapus.
