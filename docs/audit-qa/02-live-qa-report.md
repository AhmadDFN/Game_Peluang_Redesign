# Laporan Live Test QA — Probify (Game_Peluang_Redesign)

Tanggal: 25 Desember 2026
Commit: `c66386c`
Server lokal: `python -m http.server 8765` (dihentikan setelah pengujian)
Alat: Playwright (Chromium headless), pengganti `agent-browser` yang tidak terpasang.

## 1. Ringkasan

| Hasil | Jumlah |
|---|---|
| PASS | 26 |
| FAIL | 1 |
| BLOCKED | 0 |
| Total skenario | 27 |

Satu bug fungsional: jawaban kuis benar setelah percobaan salah tetap dinilai salah (Q1). Alur utama lain berjalan tanpa error.

## 2. Skenario pengujian

| # | Skenario | Desktop 1280×800 | Mobile 390×844 | Catatan |
|---|---|---|---|---|
| 1 | Splash UNIPMA → game → menu utama | PASS | PASS | total ±4 dtk, tanpa console error |
| 2 | Menu → Kredit → kembali | PASS | PASS | |
| 3 | Dialog info level buka/tutup (Escape) | PASS | PASS | |
| 4 | Level 1 → buku teori (countdown 5 dtk) → pilih mode | PASS | PASS | |
| 5 | Belajar Mandiri: arena & tombol lempar tersedia | PASS | PASS | |
| 6 | Belajar Mandiri: lempar koin → Polya | PASS | PASS | |
| 7 | Refresh di tengah permainan | PASS | PASS | kembali ke splash, tidak crash |
| 8 | Kuis: input kosong diblokir | PASS | PASS | atribut `required` |
| 9 | Kuis: jawaban tidak valid (`abc`) → feedback | PASS | PASS | feedback tampil |
| 10 | Kuis: jawaban benar `1/2` setelah salah → feedback | FAIL | FAIL | lihat Q1 |
| 11 | Kuis: tombol Lanjut muncul | PASS | PASS | muncul setelah submit pertama |
| 12 | Spam click 8× pada Lempar Koin | PASS | PASS | tanpa uncaught exception |
| 13 | Tidak ada horizontal overflow | PASS | PASS | `scrollWidth == clientWidth` |

## 3. Temuan

### Q1 [HIGH] — Jawaban benar setelah percobaan salah tetap dinilai "Belum tepat"
- Lokasi: `js/core/gameController.js:200`
- Reproduksi (desktop & mobile):
  1. Level 1, mode Uji Pemahaman, pilih dugaan, lempar koin.
  2. Dialog kuis terbuka. Isi `abc`, klik Periksa. Muncul "Belum tepat. Jawaban: 1/2…".
  3. Isi `1/2` (jawaban benar), klik Periksa. **Tetap "Belum tepat. Jawaban: 1/2…"**.
- Akar masalah: `submitQuiz` berhenti lebih awal bila `session.quizFeedback` sudah terisi. Feedback percobaan pertama tidak dihapus saat input diubah, sehingga submit berikutnya diabaikan.
- Dampak: siswa tidak bisa memperbaiki jawaban. `quizCompleted` tercatat sejak percobaan pertama, benar atau salah.
- Catatan tes otomatis: `tests/gameFlow.test.mjs` hanya menguji `submitQuizAnswer` (fungsi murni). Lapisan UI `submitQuiz` tidak tercakup, sehingga 32/32 tes lulus meski bug ini ada.
- Saran: hapus guard `quizFeedback` atau reset `quizFeedback` saat input berubah / dialog dibuka. Pertimbangkan mengunci jawaban setelah benar, atau izinkan percobaan ulang dengan penilaian yang diperbarui.

### Q2 [MEDIUM] — Tidak ada ringkasan hasil kuis / tidak bisa retry
- Lokasi: `js/core/gameController.js` (`quiz-next`), `js/ui/renderers.js:419`
- Masalah: klik Lanjut langsung `resetSession()` dan kembali ke Pilih Mode. Tidak ada ringkasan skor, tidak ada tombol Coba Lagi.
- Dampak: siswa tidak melihat hasil akhir per tingkat.
- Saran: tampilkan ringkasan (benar/salah, jawaban benar, alasan) dan tombol Coba Lagi sebelum Lanjut.

### Q3 [LOW] — Dugaan tidak dibandingkan dengan hasil lempar
- Lokasi: `js/ui/renderers.js:303`, `js/core/gameController.js:264`
- Masalah: pada mode kuis Level 1, dugaan Angka/Gambar dipilih sebelum lempar, tetapi setelah lempar hasil tidak dibandingkan dengan dugaan.
- Saran: tampilkan "Dugaan: Angka — Hasil: Gambar (tidak sesuai)" setelah lempar.

### Q4 [LOW] — Refresh membuang progres sesi
- Lokasi: `js/core/gameState.js:3-13`
- Masalah: state sesi tidak dipersist. Refresh mengembalikan ke splash; progres permainan hilang. Progres kuis tersimpan di localStorage, tetapi tidak ada resume.
- Saran: simpan `activeLevel`, `phase`, `results` ke localStorage, atau konfirmasi sebelum meninggalkan sesi aktif.

## 4. Console & network

- Console error: 0. Warning: 0. Uncaught exception: 0.
- Request gagal (4xx/5xx atau network): 0. Semua aset lokal tersaji 200 OK. Tidak ada request eksternal.

## 5. Bukti screenshot

Folder: `docs/audit-qa/screenshots/` (34 file, desktop + mobile).

| State | Desktop | Mobile |
|---|---|---|
| Splash UNIPMA | `01-splash-unipma-desktop.png` | `01-splash-unipma-mobile.png` |
| Splash game | `02-splash-game-desktop.png` | `02-splash-game-mobile.png` |
| Menu utama | `03-main-menu-desktop.png` | `03-main-menu-mobile.png` |
| Kredit | `04-credits-desktop.png` | `04-credits-mobile.png` |
| Pilih level | `05-level-select-desktop.png` | `05-level-select-mobile.png` |
| Dialog info level | `06-level-info-dialog-desktop.png` | `06-level-info-dialog-mobile.png` |
| Buku teori (countdown) | `07-formula-book-countdown-desktop.png` | `07-formula-book-countdown-mobile.png` |
| Pilih mode | `08-mode-select-desktop.png` | `08-mode-select-mobile.png` |
| Arena Belajar Mandiri | `09-arena-solo-belajar-desktop.png` | `09-arena-solo-belajar-mobile.png` |
| Lempar koin | `10-coin-toss-1-desktop.png` | `10-coin-toss-1-mobile.png` |
| Polya | `11-polya-desktop.png` | `11-polya-mobile.png` |
| Kuis: pilih dugaan | `13-quiz-guess-desktop.png` | `13-quiz-guess-mobile.png` |
| Kuis: setelah lempar | `14-quiz-after-toss-desktop.png` | `14-quiz-after-toss-mobile.png` |
| Kuis: dialog soal | `15-quiz-question-dialog-desktop.png` | `15-quiz-question-dialog-mobile.png` |
| Kuis: jawaban tidak valid | `16-quiz-invalid-answer-desktop.png` | `16-quiz-invalid-answer-mobile.png` |
| Kuis: jawaban benar (bukti FAIL Q1) | `17-quiz-correct-answer-desktop.png` | `17-quiz-correct-answer-mobile.png` |
| Spam click lempar | `18-spam-click-toss-desktop.png` | `18-spam-click-toss-mobile.png` |

