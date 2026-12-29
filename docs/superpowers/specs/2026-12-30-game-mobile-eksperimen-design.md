# Probify — Desain mobile dan Eksperimen Frekuensi

Status: arah disetujui pemilik; dikerjakan di branch `superpower` dan belum dirilis.

## Tujuan

Siswa melihat sendiri bahwa frekuensi relatif mendekati peluang teoretis saat percobaan diperbanyak. Navigasi dibuat lebih ringkas untuk satu tangan, dan kemajuan belajar terlihat.

Bukan tujuan: akun, backend, papan peringkat, mengunci level, atau mengubah aturan permainan yang ada.

## Sudah ada sejak 1.0.2

Satu kerangka arena untuk semua level, tombol arena di bawah, dan umpan balik bertahap di kuis. Tidak dikerjakan ulang.

## Yang dibangun

1. **Eksperimen Frekuensi**: mode baru di tiap level dengan layar sendiri.
   - Pemain memilih kejadian, lalu menekan **10×**, **100×**, atau **1.000×**. Percobaan terkumpul sampai 10.000.
   - Kejadian: koin Angka (1/2), Gambar (1/2); dadu mata 6 (1/6), mata genap (1/2), mata kurang dari 3 (1/3); spinner Abimanyu (1/12), Pandawa (5/12).
   - Grafik garis frekuensi relatif terhadap jumlah percobaan, dengan garis putus-putus peluang teoretis. Sentuhan pada grafik menampilkan nilai titik.
   - Mengganti kejadian menghitung ulang data yang sama; tidak mengacak ulang.
   - Tabel per penambahan menjadi versi teks dari grafik.
2. **Pilih Mode**: pilih mode dulu. Mode belajar membuka lembar bawah berisi jumlah paket − / + dan tombol Mulai. Mode lain langsung dimulai.
3. **Pilih Level**: tiga kartu tanpa gulir, dengan bintang.
4. **Bintang** (maksimum 3 per level), tidak mengunci apa pun:
   - Belajar: menyelesaikan satu sesi belajar.
   - Eksperimen: mencapai 100 percobaan dalam satu eksperimen.
   - Kuis: menyelesaikan ketiga tingkat.
5. **Riwayat belajar**: 30 kegiatan terakhir di perangkat, dapat dihapus. Riwayat dihapus tanpa menghapus bintang.
6. **Getaran** saat alat peraga mendarat, dengan sakelar di layar Riwayat. Mati bila perangkat meminta gerak minimal.
7. **Menu utama**: tombol utama di tepi bawah, sama seperti layar lain.

## Pendekatan

- Dipilih: layar Eksperimen terpisah dengan mesin murni `experiment.js` dan SVG buatan sendiri. Arena yang ada tidak ikut rumit, tanpa dependensi baru.
- Ditolak: menumpang di arena (animasi per lemparan tidak masuk akal untuk 1.000×) dan pustaka grafik (menambah berkas besar, repo tanpa bundler).

## Batasan

Bahasa Indonesia, tema Dark & Gold, satu GameState, tanpa bundler/backend, hasil acak dari mesin yang sama dengan arena, target sentuh minimal 44 px, teks minimal 12 px, 320×568 sampai desktop. Progres versi lama tetap terbaca.
