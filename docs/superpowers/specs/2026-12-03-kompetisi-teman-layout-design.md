# Desain Layout Kompetisi Teman

## Tujuan
Samakan tampilan Kompetisi Teman dengan arena Belajar Mandiri agar area game tetap luas dan hasil kedua pemain mudah dilihat, termasuk di layar ponsel.

## Batasan
Tidak mengubah aturan kompetisi, target, pencatatan seri, penentuan pemenang, maupun aksi coba lagi. Pertahankan tema dan komponen Probify yang sudah ada.

## Pendekatan yang dipilih
Pertahankan renderer arena yang sama, tampilkan hasil Pemain A dan Pemain B sebagai kartu kecil mengambang di kiri dan kanan arena seperti riwayat Belajar Mandiri, lalu render target/seri/hasil akhir pada panel ringkas di bawah area permainan. Sesuaikan ukuran/posisi kartu untuk viewport sempit agar arena tetap terlihat penuh.

Alternatif: memperbesar panel skor di bawah arena atau mengubah seluruh tampilan kompetisi menjadi papan skor baru. Keduanya mengambil ruang arena dan menyimpang dari desain Belajar Mandiri; tidak dipilih.

## Syarat berhasil
- Arena memakai ruang penuh yang sama seperti Belajar Mandiri.
- Hasil A/B berada di kartu kiri/kanan; target, seri, pemenang, dan coba lagi tetap berfungsi.
- Layout tidak overflow pada desktop dan ponsel.
- Tes renderer dan verifikasi browser menjaga perilaku sistem yang ada.
