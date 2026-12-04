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

- [x] Sukar selesai meskipun salah; boss AG wajib benar untuk membuka Level 2; progres lokal.
- [x] Buku dadu, menu mode dengan hanya Belajar Mandiri aktif, dan lempar dadu 1–6.
- [x] Level 3 memiliki room dan buku teori spinner; tidak ada gameplay atau jalur unlock.
- [ ] Pembuktian Polya, uji, dan mode teman pada dadu: tunggu bimbingan dosen berikutnya.
- [ ] Arah gameplay Level 3: tunggu keputusan bimbingan; jangan implementasikan sebelum disetujui.

## Pemeriksaan sebelum penyerahan

- [x] Perbaikan responsif sebelumnya dan target sentuh/dialog dicatat pada progres historis.
- [x] Perbaiki temuan audit mobile: tombol buku tetap tampak dan materi dapat discroll; tombol Level 3 kembali secara eksplisit ke Room Spinner.
- [ ] Lengkapi audit pada perangkat fisik dan alur browser yang belum diuji; lihat batasan di [mobile-audit-001.md](mobile-audit-001.md).
- [x] Semua tes Node dan pemeriksaan syntax JS selesai.
- [ ] Lengkapi uji browser mode belajar 1/2/5 paket, teman, kompetisi, kuis dan boss benar/salah, reload progres, dadu, Level 3, keyboard, reduced-motion, dan konsol; audit Chromium emulasi belum mencakup semua alur/perangkat.
- [ ] Verifikasi URL produksi dan deployment; push saja belum membuktikan situs live terbarui.