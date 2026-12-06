# Main Menu Motion Design

- Tujuan: memberi gerak lembut pada ilustrasi hero halaman utama agar terasa hidup tanpa mengubah style atau layout.
- Cakupan: orbit yang sudah ada berputar pelan; dua koin yang sudah ada mengambang dengan fase berbeda. Teks, tombol, logo, latar, warna, dan komposisi tidak berubah.
- Batasan: CSS saja, tanpa dependensi dan tanpa perubahan HTML/JS. Gerak hanya aktif saat `#main-menu` aktif, berhenti saat layar ditinggalkan, dan dinonaktifkan untuk `prefers-reduced-motion: reduce`.
- Pilihan implementasi: CSS keyframes pada ilustrasi yang ada, bukan animasi seluruh hero atau penambahan aset, agar perubahan tetap minimal dan mudah dihentikan.
