# Design: Probify level select stack, book auto-open, keyboard input

Date: 2026-12-02
Topic: probify-level-stack-book-keyboard
Type: feature

## Intent
Bersihkan alur tampilan menu game setelah fase fix bug renderer, tanpa mengubah sistem logika.

## Goals / Non-Goals / Anti-Goals
- Goals:
  1. Level select: tiga kartu level tumpuk vertikal, tinggi/ketebalan kartu sama, lebar konsisten.
  2. Buku: hanya di mode select. Saat masuk mode belajar, buku auto-open, countdown 5 detik, setelah itu masuk game langsung (no buku lagi).
  3. Mode multiplayer/others pakai tampilan yang sama bersih dengan mode belajar mandiri (sistem tetap).
  4. Keyboard ujian: izinkan input "/", "%", "." (angka biasa, bukan kalkulator).
- Non-Goals: mengubah sistem peluang, AI, round, penyimpanan progres (kecuali yang perlu untuk countdown book).
- Anti-Goals: tidak mengubah mekanik lempar koin / uji pemahaman.

## Constraints
- Static vanilla JS (modules, no build step). Cache-buster query `?v=nwXX` harus bump tiap perubahan.
- Tests Node (`node --test tests/*.test.mjs`) harus lulus; `node --check` tiap file JS.
- Hostinger auto-deploy dari GitHub branch main.

## Approaches
- A (dipilih): markup level select diubah jadi tiga kartu stack vertikal via CSS grid satu kolom; book flow via state/timer existing (`openBook`, screen FORMULA_BOOK) + countdown; keyboard via input handler / dialog input memakai mode yang mengizinkan char yang diperlukan.
- B: hanya CSS untuk stack; book via timer baru; keyboard via aturan baru. Lebih banyak file berubah.
- Dipilih: A — minim perubahan sistem, fokus tampilan.

## Decisions
- Level stack: satu kolom, tiga kartu, tinggi sama.
- Book: auto-open + countdown 5s → masuk mode → main.
- Multiplayer: render pakai pola yang sama dengan solo (clean bottom controls).
- Keyboard: izinkan "/", "%", ".".

## What's left to builder
- Implementasi 4 poin di atas.
- Update docs/PROGRESS.md.
- Test + commit + push.
