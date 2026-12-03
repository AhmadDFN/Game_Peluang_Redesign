# Kompetisi Teman Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Samakan arena Kompetisi Teman dengan Belajar Mandiri agar arena terasa penuh dan responsif, tanpa mengubah sistem kompetisi.

**Architecture:** Gunakan kembali pola kartu riwayat mengambang yang dirender dalam `renderLearningPanel`; tampilkan kartu hanya pada fase kompetisi aktif, dan pertahankan panel status kompetisi ringkas untuk target, seri, hasil, serta tombol coba lagi. CSS responsif berbagi token dan breakpoint arena yang ada.

**Tech Stack:** HTML template literal, CSS, Node.js test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-kompetisi-teman-layout-design.md`

## Global Constraints

- Pertahankan semua aturan dan transisi kompetisi.
- Hindari dependensi baru dan perubahan di luar UI kompetisi.
- Pertahankan aksesibilitas label kartu dan status live.
- Jangan menutupi kontrol arena atau membuat overflow horizontal pada viewport kecil.

## Review Focus

- Hasil pemain kosong/null harus tampil sebagai `—` tanpa memecahkan layout.
- Panel status dan tombol coba lagi tetap tersedia setelah pemenang ditentukan.
- Riwayat kartu tidak muncul pada mode belajar biasa/quiz secara tidak sengaja.
- Tampilan ponsel serta orientasi landscape tidak menghalangi arena/kontrol.
- CSS cache-buster harus ditingkatkan agar preview/browser tidak memakai stylesheet lama.

---

### Task 1: Render kartu hasil kompetisi dan panel status ringkas

**Files:**
- Modify: `js/ui/renderers.js` pada `renderLearningPanel`
- Test: `tests/renderer.test.mjs`

**Interfaces:**
- Consumes `session.contest` (`target`, `a`, `b`, `tieCount`, `winner`, `history`).
- Produces dua elemen `.learning-history-card` ketika `friendMode === 'contest'` dan satu `.learning-panel` ringkas.

- [ ] Tambahkan regression test untuk dua kartu A/B, label hasil kosong, target/seri, dan pemenang/coba lagi.
- [ ] Jalankan `node --test tests/renderer.test.mjs`; pastikan tes baru gagal sebelum implementasi.
- [ ] Ubah `renderLearningPanel` agar kartu A/B konsisten dengan Belajar Mandiri dan panel kompetisi tetap menampilkan target, seri, hasil, serta aksi replay tanpa mengubah data/state.
- [ ] Jalankan tes renderer dan `node --test tests/*.test.mjs`.

### Task 2: Pastikan tata letak arena responsif

**Files:**
- Modify: `css/redesign.css` pada `.learning-history-float`, `.learning-history-card`, dan aturan responsif terkait
- Modify: `index.html` cache-buster stylesheet

**Interfaces:**
- Reuse `.learning-history-float` / `.learning-history-card` untuk kompetisi.
- Arena dan kartu mengikuti layout coin gate yang sudah ada.

- [ ] Periksa computed geometry di viewport desktop, ponsel portrait, dan landscape; pastikan kartu mengapit arena tanpa menutup koin/kontrol atau panel status.
- [ ] Sesuaikan hanya aturan CSS yang diperlukan; pada breakpoint sempit, gunakan kartu lebih ringkas/posisi aman tanpa horizontal overflow.
- [ ] Naikkan cache-buster stylesheet.
- [ ] Jalankan preview browser untuk mode kompetisi; verifikasi arena penuh, target/status tetap terbaca, dan posisi kartu responsif.
- [ ] Jalankan `node --check js/ui/renderers.js`, `node --test tests/*.test.mjs`, dan `git diff --check`.
- [ ] Catat hasil pada `docs/PROGRESS.md`.
