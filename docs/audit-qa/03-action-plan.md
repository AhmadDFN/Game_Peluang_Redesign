# Rencana Perbaikan — Probify Audit QA

Tanggal: 25 Desember 2026
Basis: `01-code-review-report.md` dan `02-live-qa-report.md`.

## 1. Status Tahap 0 (skill)

| Skill / tool | Status |
|---|---|
| `superpowers` (obra) | Sudah Ada |
| `requesting-code-review` | Sudah Ada |
| `verification-before-completion` | Sudah Ada |
| `agent-browser` (CLI + skill) | Tidak terpasang; digantikan Playwright (Python) yang sudah tersedia. Tidak ada instalasi baru. |

## 2. Rekap temuan

| Sesi | CRITICAL | HIGH | MEDIUM | LOW |
|---|---|---|---|---|
| Sesi 1 Code Review | 0 | 2 (H1, H2) | 5 (M1–M5) | 5 (L1–L5) |
| Sesi 2 Live QA | 0 | 1 (Q1) | 1 (Q2) | 2 (Q3, Q4) |
| Total | 0 | 3 | 6 | 7 |

## 3. Rekomendasi perbaikan prioritas

Estimasi dampak: tinggi = memengaruhi penilaian/materi yang dilihat siswa; sedang = UX; rendah = kebersihan kode.

| # | Prioritas | Temuan | Dampak | File yang disentuh |
|---|---|---|---|---|
| 1 | P0 | Q1: jawaban benar setelah salah dinilai salah | Tinggi | `js/core/gameController.js` (`submitQuiz`, baris 198–209) |
| 2 | P0 | H1: kunci kuis spinner "Sukar" salah (1/144 vs 1/12) | Tinggi | `js/core/spinner.js:39`, `tests/spinner.test.mjs` |
| 3 | P1 | H2: hint dadu menyebut n(S) = 6 padahal permainan pakai 36 | Tinggi | `js/ui/renderers.js:386` |
| 4 | P1 | M3/Q2: ringkasan hasil kuis + retry | Sedang | `js/core/gameController.js` (`quiz-next`), `js/ui/renderers.js` |
| 5 | P2 | M1: dugaan dadu Ganjil/Genap tidak dievaluasi | Sedang | `js/ui/renderers.js:356`, `js/core/gameController.js` |
| 6 | P2 | M2: redaksi Polya spinner langkah 4 | Sedang | `js/ui/renderers.js:431-434` |
| 7 | P2 | M4: aria-label tombol mute statis | Sedang (a11y) | `js/ui/renderers.js:420` |
| 8 | P2 | M5: splash tidak bisa dilewati | Sedang (UX) | `js/core/gameController.js`, `js/ui/renderers.js` |
| 9 | P3 | Q4: refresh membuang progres sesi | Rendah | `js/core/gameState.js`, `js/core/gameController.js` |
| 10 | P3 | Q3: dugaan tidak dibandingkan dengan hasil | Rendah | `js/ui/renderers.js` |
| 11 | P3 | L1: dead code `playCoinToss`, `isMuted` | Rendah | `js/core/audioEngine.js` |
| 12 | P3 | L3: `logo-unipma.webp` tidak terpakai | Rendah | `assets/images/` |
| 13 | P3 | L4: `#modal-root` kosong | Rendah | `index.html` |
| 14 | P3 | L5: `beforeunload` redundan | Rendah | `js/core/gameController.js` |
| 15 | P3 | L2: `outcomeMaxFor` hanya untuk tes | Rendah | `js/core/mathEngine.js`, `tests/` |

Catatan keputusan redaksi untuk #2: pilih salah satu.
- Opsi A: pertahankan soal, ubah kunci ke `12/144 = 1/12`.
- Opsi B: ubah soal ke "wayang tertentu" dan pertahankan `1/144`.

Rekomendasi: Opsi A, karena redaksi "wayang yang sama" sudah alami untuk siswa.

## 4. File yang dihasilkan

- `docs/audit-qa/01-code-review-report.md`
- `docs/audit-qa/02-live-qa-report.md`
- `docs/audit-qa/03-action-plan.md`
- `docs/audit-qa/qa-log.json` (log mentah 26 PASS / 1 FAIL, 0 console error)
- `docs/audit-qa/screenshots/` (34 file, desktop 1280×800 dan mobile 390×844)
