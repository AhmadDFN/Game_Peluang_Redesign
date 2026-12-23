# Probify — Game Design Document (serah terima)

## Tujuan
Media pembelajaran peluang jenjang SMA berbasis percobaan interaktif, bukan RPG atau permainan berbasis damage. Siswa mengenali ruang sampel, menentukan kejadian, menghitung peluang teoretis dan memeriksa hasil melalui metode Polya.

## Alur pengguna
Splash UNIPMA → Splash Probify → Menu Utama → Pilih Level → Buku Teori (jeda awal 5 detik) → Pilih Mode → Arena → Pembahasan/hasil sesuai mode. Buku dapat dibuka kembali dari mode dan arena. Semua level dapat diakses langsung; tidak ada boss atau prasyarat antarlevel.

## Level
| Arena | Hasil satu percobaan | Ruang sampel pasangan | Paket maksimum |
|---|---|---:|---:|
| Koin | A, G | 4 | 5 |
| Dadu | 1–6 | 36 | 3 |
| Spinner | 12 tokoh wayang | 144 | 3 |

Satu paket belajar terdiri atas dua percobaan berurutan. Spinner menggunakan 12 sektor seragam; daftar tokoh berada di js/core/spinner.js.

## Mode belajar
Belajar Mandiri menggunakan Pemain A dan Komputer; Belajar Bergantian menggunakan Pemain A dan B. Pilih jumlah paket sesuai batas level. Setelah seluruh paket selesai, pembahasan Polya ditampilkan per pasangan: memahami masalah, menyusun rencana, melaksanakan perhitungan, dan memeriksa hasil. Untuk satu pasangan tertentu, peluangnya 1/4, 1/36, atau 1/144 sesuai arena.

## Kompetisi Teman
Komputer mengundi target; masing-masing pemain melakukan percobaan. Tepat satu pemain cocok target berarti menang; keduanya cocok atau keduanya tidak cocok berarti seri. Dua seri berturut-turut memicu undian target baru. Kompetisi tidak menggunakan Polya.

## Uji Pemahaman
Latihan opsional dengan dugaan, pertanyaan bertingkat, pemeriksaan jawaban dan umpan balik. Progres latihan disimpan lokal, bukan syarat akses level. Implementasi saat ini menyimpan tingkat kuis secara bersama antarlevel. Catatan koreksi materi spinner dan batas pengujian terdapat di [SERAH_TERIMA.md](SERAH_TERIMA.md).

## Acuan
Dokumen ini merangkum kode saat serah terima; spesifikasi historis tetap tersedia di superpowers/. Perubahan konsep selanjutnya memerlukan persetujuan.
