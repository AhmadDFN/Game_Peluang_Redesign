# Probify · Panggung Peluang

**Arsip desain historis:** aturan gameplay aktif mengikuti [GDD](CONCEPT_GDD.md) dan [catatan serah terima](SERAH_TERIMA.md), bukan status penguncian lama di bawah.

Pembaruan 2026-12-01: alur dan aturan permainan aktif telah diganti oleh [GDD terbaru](CONCEPT_GDD.md) dan [rancangan berjenjang](superpowers/specs/2026-12-01-probify-peluang-berjenjang-design.md). Catatan di bawah ini adalah riwayat desain pratinjau Fase 1, bukan spesifikasi gameplay saat ini. Menu utama kini tanpa buku; level dipilih sebelum mode; buku berilustrasi ada per level. Level 1 memiliki belajar/kompetisi/uji, Level 2 demo dadu setelah boss, dan Level 3 spinner terkunci.

## Rapih dan Responsif

Layout memakai konten dengan lebar fluid, reflow satu kolom pada ponsel, dua kolom pada tablet/desktop, target sentuh minimal 46px, kontainer scroll saat layar pendek, dan dialog dibatasi tinggi viewport. CSS dasar memakai `width: 100%` untuk menghindari scrollbar horizontal akibat `100vw`. Input jawaban tetap dapat dipilih/copy walau seleksi teks non-form dinonaktifkan. Diuji pada lebar 320–1440px serta landscape pendek, tanpa overflow horizontal.

Eksperimen desain terpisah dari Probify di commit `69f171d`. Tujuannya adalah membawa siswa SMA dari menu ke percobaan koin dengan pilihan yang jelas dan mudah disentuh, terutama di HP.

## Arah visual

Opsi yang dipertimbangkan adalah mempertahankan komposisi lama sambil menyegarkan warna, atau menyusun ulang layar dengan panggung wayang sebagai ciri visual. Versi ini memilih susunan baru dengan aset yang sudah dimiliki proyek. Judul serif, permukaan gelap, aksen emas, dan ornamen gunungan menyatukan menu, pilihan level, dan arena.

- Menu memberi prioritas pada Mulai Bermain. Buku Rumus dan Kredit tetap mudah ditemukan.
- Pilih Mode memakai dua kartu yang seluruhnya dapat ditekan. Tanda centang menunjukkan mode terpilih. Tingkat kesulitan berada dalam satu baris.
- Pilih Level membedakan Gerbang Koin yang aktif dari dua level yang masih terkunci. Petunjuk dapat dibuka melalui tombol `?`.
- Arena menampilkan label **Pratinjau · 1 koin** dan status lemparan. Pada desktop, panggung dibuat lebih ringkas dan dipusatkan agar koin dan kontrol berdekatan. Bantuan dan kontrol suara memiliki label untuk pembaca layar.
- Pada ponsel tegak, header dan kartu mode dimulai dekat bagian atas dengan inset perangkat. Tombol **Lanjut Pilih Level** berada dekat area aman bawah dan tetap mudah dicapai saat tingkat kesulitan muncul. Dalam orientasi mendatar dengan ruang vertikal terbatas, kontrol kesulitan dan tombol lanjut berada di samping kartu mode.
- Layar pendek dan teks yang diperbesar dapat digulir di dalam layar. Tombol mempertahankan target sentuh minimal 44 piksel CSS.

## Penerapan dan pemeriksaan

Fokus pengembangan dikunci pada desain Fase 1 dan pratinjau lempar satu koin. Engine matematika dan gameplay ronde menunggu keputusan untuk membuka fase berikutnya.

Menu diperiksa di browser desktop dan pada 360 × 800. Di ukuran HP tersebut, pilihan Belajar Mandiri dan Main Berdua membuka Pilih Level, kontrol Sulit dapat dipilih lewat keyboard, dan tombol Lanjut Pilih Level terlihat tanpa gulir. Kedua hasil A dan G muncul selama uji lempar. Tombol bisu mempertahankan hasil yang sudah muncul. Escape menutup dialog dan dapat mengembalikan pemain dari arena ke pemilihan level.

## Membuka versi ini

Buka folder `Probify Redesign` di VS Code dan jalankan `index.html` melalui Live Server. Alternatifnya, jalankan `python -m http.server 8767 --bind 127.0.0.1` dari folder ini, lalu buka `http://127.0.0.1:8767`.
