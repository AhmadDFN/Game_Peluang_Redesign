# Probify — Daftar Fitur dan Tindak Lanjut

Roadmap dan keputusan tertunda ada di [ROADMAP.md](ROADMAP.md); progres terverifikasi di [PROGRESS.md](PROGRESS.md); audit mobile di [mobile-audit-001.md](mobile-audit-001.md).

- [x] Istilah UI untuk lawan otomatis: gunakan “Komputer”, bukan label teknis lama.

## Level 1 koin

- [x] Splash dan Menu Utama → Pilih Level → Pilih Mode → buku sesuai level.
- [x] Buku koin dengan ilustrasi sisi dan pohon ruang sampel; inspeksi sisi + hint sebelum lempar.
- [x] Belajar Mandiri dan Belajar dengan Teman dengan 1–5 paket, dua lempar per paket.
- [x] Polya setelah semua paket selesai, dijelaskan per pasangan hasil aktual.
- [x] Kompetisi Teman dengan target Komputer, hasil seri, dua seri mengundi target baru, pemenang dan Coba Lagi.
- [x] Uji Pemahaman Mudah/Normal/Sukar: dugaan, satu lempar, pertanyaan pop-up, jawaban benar/salah dan pembahasan.

## Progres dan level berikutnya

- [x] Sukar dapat dijawab benar/salah; Uji Pemahaman bersifat opsional dan progresnya tidak mengunci level.
- [x] Level 2 dapat dibuka langsung dari pilihan level; mendukung sesi dua lemparan per paket (maksimum 3).
- [x] Level 3: sistem permainan sama dengan Level 1 (Belajar Mandiri, Uji Pemahaman, Belajar Bergantian, Kompetisi Teman, paket kejadian 1–3, Polya) dengan roda spinner 12 wayang sebagai arena; diverifikasi browser desktop + mobile 390px.

## Pemeriksaan sebelum penyerahan

- [x] Perbaikan responsif sebelumnya dan target sentuh/dialog dicatat pada progres historis.
- [x] Perbaiki temuan audit mobile: tombol buku tetap tampak dan materi dapat discroll; tombol buku Level 3 kembali ke room mode.
- [ ] Lengkapi audit pada perangkat fisik dan alur browser yang belum diuji; lihat batasan di [mobile-audit-001.md](mobile-audit-001.md).
- [x] Semua tes Node dan pemeriksaan syntax JS selesai.
- [ ] Lengkapi uji browser mode belajar 1/2/5 paket, teman, kompetisi, kuis opsional, reload progres, dadu, spinner, keyboard, reduced-motion, dan konsol; audit Chromium emulasi belum mencakup semua alur/perangkat.
- [x] Verifikasi URL produksi dan deployment: `ahmaddanyfn.me` terverifikasi 25 Desember 2026 setelah push `main` (entry script dan aset live dicek via HTTP).
## Serah terima 24 Desember 2026

- [x] Pemilik memeriksa tampilan dan flow dan menyatakan aman.
- [x] Dokumentasi aktif diselaraskan.
- [ ] Koreksi materi kuis spinner Sukar dan jalankan tes ulang; lihat [catatan serah terima](SERAH_TERIMA.md).
