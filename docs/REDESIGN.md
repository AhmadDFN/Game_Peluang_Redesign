# Probify · Panggung Peluang

Eksperimen desain terpisah dari Probify di commit `69f171d`. Tujuannya adalah membawa siswa SMA dari menu ke percobaan koin dengan pilihan yang jelas dan mudah disentuh, terutama di HP.

## Arah visual

Opsi yang dipertimbangkan adalah mempertahankan komposisi lama sambil menyegarkan warna, atau menyusun ulang layar dengan panggung wayang sebagai ciri visual. Versi ini memilih susunan baru dengan aset yang sudah dimiliki proyek. Judul serif, permukaan gelap, aksen emas, dan ornamen gunungan menyatukan menu, pilihan level, dan arena.

- Menu memberi prioritas pada Mulai Bermain. Buku Rumus dan Kredit tetap mudah ditemukan.
- Pilih Mode memakai dua kartu yang seluruhnya dapat ditekan. Tingkat AI berada dalam satu baris dan tombol lanjut tetap jelas.
- Pilih Level membedakan Gerbang Koin yang aktif dari dua level yang masih terkunci.
- Arena mempertahankan animasi koin, tangan, audio, dan notasi A/G. Bantuan dan kontrol suara memiliki label yang bisa dibaca pembaca layar.
- Layar pendek dan teks yang diperbesar dapat digulir di dalam layar. Konten utama memakai inset perangkat dan target sentuh minimal 44 piksel CSS.

## Penerapan dan pemeriksaan

Salin proyek yang ada, susun ulang komponen layar, lalu uji navigasi, keterbacaan pada lebar HP, dan penyelesaian lempar koin. Fungsi fase ini tetap berupa pratinjau satu koin.

Menu diperiksa di browser desktop dan pada 360 × 800. Di ukuran HP tersebut, pilihan Solo vs AI dan Main Berdua membuka Pilih Level, kontrol Sulit dapat dipilih lewat keyboard, dan tombol Lanjut Pilih Level terlihat tanpa gulir. Kedua hasil A dan G muncul selama uji lempar. Tombol bisu mempertahankan hasil yang sudah muncul. Escape menutup dialog dan dapat mengembalikan pemain dari arena ke pemilihan level.

## Membuka versi ini

Buka folder `Probify Redesign` di VS Code dan jalankan `index.html` melalui Live Server. Alternatifnya, jalankan `python -m http.server 8767 --bind 127.0.0.1` dari folder ini, lalu buka `http://127.0.0.1:8767`.
