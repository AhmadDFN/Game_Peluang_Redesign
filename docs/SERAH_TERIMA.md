# Probify — Catatan serah terima

Tanggal: 24 Desember 2026 (diperbarui 25 Desember 2026).

## Ringkasan
Implementasi inti tiga arena dan mode pembelajaran tersedia. Pemilik proyek menyatakan tampilan dan flow telah diperiksa dan aman. Dokumentasi diselaraskan untuk penyerahan akademik; ini bukan sertifikasi bebas bug atau bukti deployment produksi.

## Cakupan penyerahan
- Source code frontend statis, aset, dokumentasi dan suite tes Node.
- Koin, dadu, spinner 12 wayang; belajar mandiri, bergantian, kompetisi, kuis opsional, buku teori dan Polya.
- Panduan menjalankan aplikasi dan pengujian pada README utama.
- Kredit: Founder Alfina Pristya Rahmawati (Pendidikan Matematika); Programmer Ahmad Dany Fathin Nawwaf A.md. (Teknik Informatika), sesuai layar kredit.

## Status verifikasi
| Pemeriksaan | Status |
|---|---|
| Tampilan dan flow | Dinyatakan aman oleh pemilik proyek |
| Review dokumentasi dan kode terkait | Dilakukan pada repositori |
| Bug kembali dari kuis ke level 1 | Perbaikan terlihat pada handler quiz-next; uji ulang tidak dilakukan dalam review ini |
| Tes otomatis | Suite dijalankan ulang 25 Desember 2026: 32 tes, 0 gagal |
| Perangkat fisik / aksesibilitas lengkap | Bukti lengkap belum tersedia |
| URL produksi | Dikonfirmasi: <https://ahmaddanyfn.me>; deploy otomatis dari push `main` diverifikasi 25 Desember 2026 |

## Catatan materi dan batasan
- Kuis spinner Sukar menanyakan sembarang wayang yang sama dua kali, tetapi kunci saat ini 1/144. Secara matematis ada 12 pasangan sama dari 144, sehingga jawabannya 1/12. Jika yang dimaksud satu tokoh tertentu pada kedua putaran, 1/144 benar. Koreksi redaksi atau kunci beserta tes sebelum menyatakan materi bebas kesalahan.
- Progres tingkat kuis disimpan bersama antarlevel, bukan per arena. Ini adalah perilaku implementasi saat ini, bukan klaim progres terpisah.
- Pemeriksaan jawaban menggunakan kesetaraan numerik ketat; gunakan pecahan tepat untuk hasil desimal berulang.
- Tidak ada perubahan kode aplikasi dalam finalisasi dokumentasi ini.

## Menyerahkan
Bagikan tautan repositori dan URL aplikasi yang telah dikonfirmasi: <https://ahmaddanyfn.me>. Penerima dapat menjalankan server HTTP lokal sesuai README. Riwayat desain dan audit lama dipertahankan sebagai arsip.
