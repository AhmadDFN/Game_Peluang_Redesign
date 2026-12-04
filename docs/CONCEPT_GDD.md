# Probify — Game Design Document

Probify adalah media pembelajaran peluang untuk siswa SMA, bukan RPG, duel damage, atau permainan melawan lawan yang memiliki strategi kompleks. Rancangan yang disetujui: [Pembelajaran Peluang Berjenjang](superpowers/specs/2026-12-01-probify-peluang-berjenjang-design.md).

## Urutan

Splash UNIPMA → Splash Probify → Menu Utama (Mulai Bermain/Kredit; tanpa buku) → Pilih Level → Pilih Mode → Buku sesuai level → Percobaan → Pembuktian jika mode belajar koin. Buku dapat dibuka ulang dari mode dan arena.

## Level

1. Koin: dua hasil `A` (Angka) dan `G` (Gambar). Tiga pilihan mode: Belajar Mandiri, Belajar dengan Teman (Belajar atau Kompetisi), dan Uji Pemahaman. Buku menampilkan dua sisi koin, pohon peluang, notasi, dan rumus.
2. Dadu: room dan buku dapat dibuka kapan saja. Permainan satu lempar dadu (hasil `1` sampai `6`) baru terbuka setelah Uji Pemahaman Sukar selesai dan jawaban tantangan boss **tepat AG** benar; tidak ada aktivitas tambahan setelah animasi dadu.
3. Spinner: room dan buku teori 12 kemungkinan dapat dibuka, tetapi Level 3 tidak memiliki gameplay atau jalur membuka permainan.

## Belajar koin

Pilih Kejadian 1, 2, 3, atau n dengan `1 ≤ n ≤ 5`. Satu kejadian adalah paket dua lemparan berurutan: Pemain A kemudian Komputer pada mode mandiri, atau Pemain A kemudian Pemain B pada mode teman. Total maksimal sepuluh lemparan. Papan hasil A di kiri, Komputer/Pemain B di kanan. Tidak ada tebakan, poin, atau modal pembuktian di antara lemparan. Tombol inspeksi membalik koin sebelum melempar tanpa menghitung lemparan; hint menerangkan `S={A,G}`, `n(S)=2`, `n(E)=1` untuk kejadian Angka. Saat lempar ada label peluang kejadian.

Setelah lemparan terakhir, per paket tampil empat langkah George Polya: (1) memahami masalah dari urutan aktual; (2) menyusun rencana dengan `S={AA, AG, GA, GG}`; (3) menghitung `P(E)=n(E)/n(S)=1/4=25%` untuk satu urutan tepat; (4) memeriksa bahwa urutan aktual termasuk ruang sampel, sedangkan urutan lain seperti GA tidak memenuhi kejadian tepat AG. Tidak ada target sebelum lempar; E selalu urutan hasil yang baru keluar. Gunakan `E` untuk kejadian agar `A` tetap berarti Angka.

## Kompetisi teman

Komputer menganimasikan undian target A/G. Pemain A dan B masing-masing melempar sekali. Tepat satu pemain cocok target → ia menang, pemain lain kalah. Keduanya cocok atau keduanya tidak cocok → seri dan ulang dengan target yang sama. Setelah dua seri berturut-turut, Komputer mengundi target baru dan pertandingan terus berlangsung sampai ada pemenang. Coba Lagi mengundi target baru. Tidak ada langkah Polya pada kompetisi.

## Uji pemahaman dan boss

Per tingkat, siswa menduga A/G sebelum satu lemparan, lalu selalu menjawab pop-up terlepas dugaan cocok atau tidak. Salah/benar diberi umpan balik dan jawaban benar. Tingkat Mudah: `P(G)=1/2`; Normal: `P(A atau G)=1`; Sukar: `P(A dan G sekaligus)=0`. Selesaikan secara berurutan; salah pada Sukar tetap menuntaskan Level 1.

Klik pertama ke Level 2 setelah Sukar memunculkan boss: satu lempar Pemain A lalu satu lempar Komputer, peluang urutan tepat AG? Jawaban `1/4` (bukan GA). Salah → tetap terkunci dan dapat mengulang; benar → Level 2 terbuka, progres tersimpan pada browser ini. Terima pecahan, desimal koma/titik, dan persen ekuivalen. Tidak ada akun/penyimpanan server.

## Kriteria uji

Alur layar tidak buntu; n invalid ditolak; matematika murni dapat diuji tanpa DOM; Polya hanya setelah seluruh paket dan per paket; seri kedua mengundi target baru; dugaan salah tetap mendapat pertanyaan; boss salah tidak membuka level; Level 2 dadu dapat dilempar dan Level 3 tetap terkunci; fokus keyboard, layar ponsel, reduced-motion, dan Bahasa Indonesia berfungsi.