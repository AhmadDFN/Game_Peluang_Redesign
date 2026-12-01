# Probify — Roadmap Pembelajaran Peluang

Rancangan: [spec](superpowers/specs/2026-12-01-probify-peluang-berjenjang-design.md). Rencana kerja: [plan](superpowers/plans/2026-12-01-probify-peluang-berjenjang.md).

## Level 1 koin

- [x] Splash dan Menu Utama → Pilih Level → Pilih Mode → buku sesuai level.
- [x] Buku koin dengan ilustrasi sisi dan pohon ruang sampel; inspeksi sisi + hint sebelum lempar.
- [x] Belajar Mandiri dan Belajar dengan Teman dengan 1–5 paket, dua lempar per paket.
- [x] Polya setelah semua paket selesai, dijelaskan per pasangan hasil aktual.
- [x] Kompetisi Teman dengan target AI, hasil seri, dua seri mengundi target baru, pemenang dan Coba Lagi.
- [x] Uji Pemahaman Mudah/Normal/Sukar: dugaan, satu lempar, pertanyaan pop-up, jawaban benar/salah dan pembahasan.

## Progres dan level berikutnya

- [x] Sukar selesai meskipun salah; boss AG wajib benar untuk membuka Level 2; progres lokal.
- [x] Buku dadu, menu mode dengan hanya Belajar Mandiri aktif, dan lempar dadu 1–6.
- [x] Level 3 diganti Spinner 12 kemungkinan dan tetap terkunci.
- [ ] Pembuktian Polya, uji, dan mode teman pada dadu: tunggu bimbingan dosen berikutnya.
- [ ] Gameplay dan syarat pembuka Level 3: tunggu penyelesaian Level 2.

## Pemeriksaan sebelum penyerahan

- [x] Rapikan responsive: mobile 320–600px, tablet 768px, desktop 1024–1440px, dan landscape pendek.
- [x] Perbaiki scroll sentuh: html/body tidak lagi mengunci scroll; .screen dan .page-content mendukung -webkit-overflow-scrolling; safe center mencegah konten terpotong.
- [x] Perbaiki animasi "Lihat kedua sisi": flip koin beranimasi; tombol teks diperkecil; hint jadi pop-up absolut agar tidak menggeser arena; bagian bawah diperkecil.
- [x] Tidak ada horizontal overflow; target sentuh 46px; dialog kuis/boss terukur dalam viewport.
- [x] Semua tes Node dan pemeriksaan syntax JS selesai.
- [ ] Uji browser mode belajar 1/2/5 paket, teman, kompetisi dua seri, kuis salah/benar, boss salah/benar, reload progres, dadu, mobile, keyboard, reduced-motion, tanpa error console.
- [ ] Periksa dan pertahankan perubahan pengguna yang sudah ada; jangan commit/push tanpa permintaan.