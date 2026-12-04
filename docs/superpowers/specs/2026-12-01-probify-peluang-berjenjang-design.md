# Rancangan Probify: pembelajaran peluang berjenjang

Status: untuk persetujuan pengguna; belum menjadi izin implementasi.

## Maksud dan batasan

Probify adalah media belajar peluang untuk siswa SMA, bukan RPG atau duel damage. Siswa mengenali ruang sampel lewat buku berilustrasi, mengamati dan melakukan percobaan, lalu pada mode belajar koin memahami peluang hasil lewat empat langkah pemecahan masalah George Polya. Kejadian berarti **satu paket dua lemparan berurutan** pada mode belajar koin: Pemain A lalu Komputer (mandiri), atau Pemain A lalu Pemain B (dengan teman). `AG` berbeda dari `GA`; keduanya mungkin, tetapi hanya `AG` memenuhi kejadian tepat `AG`.

Target pembaruan: Level 1 koin (dua sisi) lengkap; Level 2 dadu (enam sisi) hanya buku, menu, dan ilustrasi lempar; Level 3 spinner (12 sektor) hanya kartu terkunci. Buku, tantangan boss, serta kemajuan level hanya berada di perangkat ini, tanpa akun/backend/framework/dependensi baru. Pertahankan estetika Neo-Wayang, animasi koin dan dukungan mobile/keyboard/reduced-motion. Jangan bangun lawan dengan strategi tebakan, skor RPG, monster, damage, gameplay spinner, atau pembuktian Polya pada dadu/kompetisi.

## Pendekatan

1. **Terpilih: adaptasi aplikasi HTML/CSS/JavaScript modular yang ada.** Ubah navigasi, state, renderer, engine peluang murni, dan penyimpanan progres; gunakan kembali animasi koin, aset, serta tema. Perubahan lokal lebih aman terhadap pekerjaan visual yang sudah ada, termasuk enam berkas kerja yang saat ini belum di-commit.
2. Bangun ulang alur dan pindahkan aset lama. Mungkin menyederhanakan struktur lama, tetapi memperbesar risiko merusak animasi dan responsivitas. Tidak dipilih.

Migrasi framework juga ditolak karena bertentangan dengan aturan proyek tanpa framework.

## Alur layar dan materi

`Splash → Menu Utama → Mulai Bermain → Pilih Level → (jika perlu: Boss) → Pilih Mode → Buku sesuai level → Main → [Polya jika mode belajar koin]`.

- Hapus akses Buku Rumus dari Menu Utama. Pilih Level mendahului Pilih Mode. Buku berada pada layar mode untuk level yang sudah dipilih dan dapat dibuka lagi saat bermain. Setelah siswa memilih mode dan sebelum permainan pertama level dimulai, tampilkan buku dengan tindakan jelas menuju permainan, agar urutannya belajar → main → pembuktian; membuka lagi buku tidak menghapus sesi.
- Level 1 berlabel koin, dua kemungkinan Angka (A) dan Gambar (G). Buku menampilkan ilustrasi kedua sisi koin, pohon kemungkinan satu dan dua lemparan, contoh `S={AA, AG, GA, GG}`, serta arti `n(S)` dan `n(E)` dalam `P(E)=n(E)/n(S)`. `E` dipakai untuk nama kejadian supaya huruf `A` tetap jelas berarti Angka. Gambar dibuat sebagai ilustrasi SVG/HTML ringan yang konsisten dengan aset koin; bukan gambar placeholder kosong.
- Di arena koin ada tombol **Lihat kedua sisi** yang membalik model koin tanpa menghitungnya sebagai lemparan. Hint pada tahap ini: `S={A,G}`, `n(S)=2`; untuk kejadian tepat Angka, `n(E)=1`, sehingga `P(E)=1/2`. Hindari menyebut `n(A)=2`: dua adalah jumlah seluruh hasil yang mungkin. Saat lemparan berlangsung, beri keterangan kecil **Ini percobaan peluang kejadian** di atas arena tanpa menutupi animasi. Tombol dan hint tetap dapat diakses dengan keyboard/pembaca layar.
- Level 2 muncul dapat dipilih setelah Level 1 dituntaskan, tetapi klik pertama membuka tantangan boss. Setelah boss benar, akses Level 2 disimpan secara lokal dan klik berikutnya langsung masuk. Buku Level 2 berilustrasi enam sisi dadu, `S={1,2,3,4,5,6}`, `n(S)=6`, contoh peluang satu sisi tertentu. Susunan halaman mode meniru Level 1, tetapi hanya **Belajar Mandiri** yang aktif; **Belajar dengan Teman** dan **Uji Pemahaman** ditandai **Akan hadir**. Aktivitasnya baru ilustrasi lempar dadu dan hasil 1–6, tanpa Polya, kompetisi, atau syarat selesai level.
- Level 3 tampil sebagai **Spinner · 12 kemungkinan**, tetap terkunci. Tidak ada gameplay spinner ataupun jalur membukanya dalam pembaruan ini; Level 2 belum memiliki syarat penyelesaian.

## Mode Level 1

Pilihan mode utama: **Belajar Mandiri**, **Belajar dengan Teman**, **Uji Pemahaman**. Pengaturan tingkat kesulitan lama diganti pilihan **Kejadian 1, 2, 3, atau n** untuk kedua mode belajar; `n` bilangan bulat dari 1 sampai 5, dengan pesan validasi untuk nilai di luar batas. Pada mode dengan teman, pilih **Belajar** atau **Kompetisi Teman** sebagai cabang sebelum arena. Buku Level 1 tetap tersedia dari konteks mode ini. Animasi Komputer pada mode mandiri hanya lemparan virtual pemain kedua, bukan strategi lawan.

### Belajar mandiri dan belajar dengan teman

Setiap kejadian terdiri atas satu lemparan Pemain A dan satu lemparan Komputer/Pemain B secara berurutan. Pada mode dengan teman, papan hasil menempatkan Pemain A di kiri dan Pemain B di kanan, mencatat hasil serta nomor paket. Tidak ada tebakan, kartu pilihan, skor, atau damage. Pemain memilih maksimal lima kejadian; hingga sepuluh lemparan dijalankan tanpa modal pembuktian di antaranya. **Tidak ada target kejadian sebelum lemparan:** setelah dua hasil tiap paket muncul, sistem mendefinisikan kejadian `E` sebagai 'tepat urutan yang baru muncul' dan baru menjelaskannya di akhir sesi. Setelah lemparan terakhir, tampilkan empat langkah Polya **per paket**, berurutan, tanpa mengganggu proses melempar:

Keputusan builder: tombol kembali di tengah sesi membatalkan sesi tanpa menyimpan paket parsial; penjelasan Polya hanya muncul jika semua paket yang dipilih telah selesai. Pada satu perangkat, indikator giliran dan jeda serah-terima singkat membedakan lemparan Pemain A dan Pemain B; gunakan label tetap tanpa input nama.

1. Memahami masalah: identifikasi urutan hasil aktual dan kejadian `E` yang dibuktikan, misalnya 'tepat AG'.
2. Menyusun rencana: tulis ruang sampel terurut dua lemparan `S={AA,AG,GA,GG}` dan tentukan anggota yang memenuhi `E`.
3. Melaksanakan rencana: `n(S)=4`, `n(E)=1`, `P(E)=n(E)/n(S)=1/4` untuk urutan tepat yang teramati; nyatakan pecahan dan persentase.
4. Memeriksa kembali: tandai urutan aktual dalam ruang sampel dan jelaskan bahwa hasil lain seperti `GA` mungkin muncul tetapi tidak memenuhi kejadian tepat `AG`.

Jika hasil aktual `AA`, `GA`, atau `GG`, ganti `E` dengan urutan aktual tersebut; probabilitas urutan tepat tetap dihitung dari empat anggota. Empat langkah adalah uraian otomatis, bukan empat soal yang harus diisi siswa. Sediakan navigasi/pemindaian penjelasan per paket dan ringkasan semua hasil setelah sesi. Hasil acak diputuskan sebelum animasi; animasi tidak menentukan probabilitas.

### Kompetisi Teman

Ini cabang terpisah dari Belajar dengan Teman, tanpa Polya atau kuis. Sistem/Komputer lebih dulu menganimasikan satu lemparan koin untuk menentukan target `A` atau `G`. Pemain A dan B masing-masing melempar sekali. Jika tepat satu hasil pemain cocok target, tampilkan nama pemenang dan pihak yang kalah. Jika keduanya cocok atau keduanya tidak cocok, hasil **seri**; ulangi pasangan lemparan dengan target yang sama. Setelah **dua seri berturut-turut pada target tersebut**, sistem menganimasikan undian target baru dan pertandingan berlanjut sampai ada satu pemenang; tidak ada batas total pertandingan yang mengakhiri sesi sebagai seri. Papan kiri/kanan menunjukkan tiap hasil, target, dan status. **Coba Lagi** setelah kemenangan memulai pertandingan baru dan mengundi target baru, bukan meneruskan target sebelumnya. Boleh kembali ke mode tanpa menyimpan pertandingan yang belum selesai.

### Uji Pemahaman

Tingkat **Mudah, Normal, Sukar** dikerjakan berurutan sebagai progres Level 1. Tiap tingkat: siswa menduga A/G sebelum **satu** lemparan; dugaan hanya aktivitas, bukan penentu benar/salah. Apa pun hasil dan kecocokan dugaan, tampilkan pop-up pertanyaan dan masukan jawaban. Berikan notifikasi benar/salah, jawaban benar, dan alasan singkat. Menjawab salah tetap menyelesaikan tingkat itu dan boleh lanjut; syarat tamat Level 1 adalah menyelesaikan tingkat Sukar setelah tingkat sebelumnya, bukan benar pada Sukar. Kompetisi dan kedua mode belajar adalah pilihan aktivitas, tidak wajib semuanya ditamatkan untuk membuka boss; uji tingkat Sukar menjadi tanda progres yang terukur. Usulan soal tetap memakai satu lemparan koin adil:

- Mudah: 'Berapa peluang muncul Gambar?' → `1/2`.
- Normal: 'Berapa peluang muncul Angka atau Gambar?' → `1`.
- Sukar: 'Berapa peluang muncul Angka dan Gambar sekaligus dalam satu lemparan?' → `0`.

Kesulitan meningkat secara konsep (hasil tunggal, kejadian pasti, kejadian mustahil), bukan dari jumlah lemparan. Jawaban angka, pecahan, desimal, dan persen yang ekuivalen dinilai secara matematis, bukan dengan string mentah. Nilai teoretis tidak berubah karena hasil undian yang baru diamati. Ini adalah usulan isi soal untuk persetujuan, bukan keputusan isi yang sebelumnya dinyatakan eksplisit oleh pengguna.

Keputusan builder: terima pecahan seperti `1/4`, desimal bertitik maupun berkoma (`0.25`/`0,25`), persentase (`25%`), serta spasi di sekitar tanda; jangan menafsirkan kalimat bebas. Normalisasi input lokal dilakukan sebelum pembandingan rasional.

## Tantangan boss dan penyimpanan kemajuan

Setelah Uji Sukar selesai, Level 2 tampak siap ditantang. Pada klik pertama, tampilkan soal boss dari materi koin: 'Pemain A melempar koin sekali, lalu Komputer melempar sekali. Berapa peluang hasilnya tepat AG dalam urutan itu?' Jawaban `1/4`, karena hanya `AG` cocok dalam `{AA,AG,GA,GG}`; `GA` tidak cocok. **Hanya jawaban benar** membuka Level 2. Jika salah, tampilkan koreksi/pembahasan dan kesempatan mencoba lagi; Level 2 tetap terkunci. Setelah benar, simpan status buka di localStorage dan masuk ke Level 2. Kemajuan uji dan status boss bertahan setelah halaman dimuat ulang pada browser yang sama; gunakan fallback memori sesi bila localStorage tidak tersedia. Jangan menganggap penyimpanan lokal sebagai autentikasi atau anti-curang. Jangan menyimpan data pribadi.

Keputusan builder untuk Level 2: Belajar Mandiri adalah satu lemparan dadu per tindakan, dapat diulang sesuka siswa, menampilkan mata dadu yang keluar tanpa paket dua pemain maupun Polya. Label mode lain tetap terlihat namun tidak dapat diaktifkan.

## Arsitektur, pemeriksaan, dan keputusan builder

Pertahankan satu state permainan dan pemisahan `input → controller → pure math engine/state → renderer`. Engine matematika membentuk ruang sampel terurut, menghitung kejadian/fractions, menilai jawaban ekuivalen, serta menyediakan hasil penjelasan; fungsi pengacakan dapat diganti saat tes. Controller memvalidasi fase mode, urutan toss, jumlah kejadian, seri, boss, dan progres. UI hanya merender. Perluas `storage.js` untuk progres terpisah dari pengaturan suara tanpa memecah preferensi lama. Sesuaikan GDD, RULES, ARCHITECTURE, TODO, REDESIGN, dan catatan progres yang bertentangan saat implementasi; jangan menyentuh perubahan kerja pengguna di enam berkas tanpa memeriksa diff.

Uji unit: ruang sampel 1/2 lemparan, urutan `AG≠GA`, persentase dan jawaban ekuivalen, n=1..5 dan input invalid, satu paket berisi tepat dua lemparan, Polya baru muncul setelah semua paket, seri dua kali memicu undian ulang target, menang hanya jika tepat satu cocok, boss salah tetap terkunci/benar membuka sekali, reload progres, serta dadu 1..6. Uji browser: alur buku → mode → main → penjelasan, inspeksi dua sisi tanpa lempar, fokus dialog, label status hasil, layout papan A/B di HP, reduced-motion, dan level yang nonaktif benar-benar tidak dapat dipilih. Keputusan minor seperti komposisi ilustrasi, label persis tombol, dan tata letak panel Polya diserahkan kepada builder selama makna matematika dan urutan alur di atas tidak berubah.
