# Audit Mobile 001

Tanggal: 2026-12-04
Scope: audit eksploratif tampilan dan interaksi mobile pada aplikasi lokal `http://127.0.0.1:8642/`. Tidak ada kode aplikasi yang diubah.
Viewports: 390×844, 320×740, 740×360, 844×390.
Metode: pemeriksaan DOM/layout dan klik terprogram pada Chromium emulasi ponsel. Ini bukan uji perangkat fisik atau sentuhan nyata.

## Ringkasan

- Temuan: 2 (1 sedang, 1 rendah).
- Overflow horizontal pada layar yang diperiksa: tidak ditemukan.
- Error JavaScript pada alur yang diuji: tidak ditemukan.
- Level select: tombol Level 3 sempat dekat bawah fold, tetapi dapat dicapai dengan scroll konten.
- Perubahan file aplikasi: tidak ada.

## Temuan

### M-01 — Tombol akhir buku dapat terpotong di viewport awal

Prioritas: Sedang  
Kategori: Visual / Interaksi  
Lokasi: Buku Level 1 dan tombol lanjut pada buku level.

Bukti pada 390×844, saat buku Level 1 terbuka:
- `Pilih Mode` berada pada y=807–853, viewport berakhir y=844.
- `.screen` tidak memiliki scroll range (`scrollHeight=clientHeight=844`).
- `.page-content` memiliki tinggi konten 847px dan area terlihat 820px; scroll sekitar 27px dapat membawa tombol sepenuhnya ke y=780–826.

Dampak: sebagian tombol lanjut berada di luar layar saat buku pertama kali tampil. Pengguna harus mengetahui dan melakukan scroll kecil di area konten; ini tidak langsung terlihat sebagai tombol yang terpotong.

Status: Temuan untuk dipilih dan diperbaiki setelah persetujuan audit. Tidak ada perubahan dibuat.

### M-02 — Tombol kembali ganda setelah kembali dari buku; header atas bisa terscroll keluar

Prioritas: Rendah  
Kategori: UX / Visual  
Lokasi: Perpindahan buku → mode/level, terutama viewport pendek.

Bukti saat kembali dari buku ke Mode pada 390×844:
- Tombol kembali di header mode berada pada y=-7 sampai 39 akibat posisi `page-content` yang tetap terscroll.
- Konten mode menampilkan kontrol kembali sendiri; setelah pindah ke layar arena, kontrol kembali arena tampil pula. Saat transisi, DOM melaporkan lebih dari satu `[data-action="go-back"]` karena layar lama/baru ikut berada di DOM.
- Aksi kembali dari buku dapat membuka/mengembalikan layar yang membawa posisi scroll sebelumnya.

Dampak: header/kembali dapat berada sebagian di luar viewport setelah navigasi, sementara ada beberapa tombol kembali yang terlihat dalam DOM transisi. Belum dibuktikan sebagai tombol yang saling menutupi secara visual setelah animasi transisi selesai.

Status: Perlu cek interaksi perangkat dan state manager sebelum perubahan.

## Hal yang diuji dan tidak menunjukkan masalah

- 390×844: Level Select, room Level 2, buku Level 1, Mode Select, dialog petunjuk, arena koin, dan dialog kuis.
- 320×740: Mode Select dan arena koin. Lebar dokumen tetap 320px; tidak ada horizontal overflow pada keadaan yang diperiksa.
- 740×360 landscape: menu utama. Tombol Kredit berada di bawah fold pada posisi awal, tetapi bisa dicapai setelah scroll `page-content` dari 0 ke 62px.
- Level Select pada 390×844: tombol Spinner awalnya y=753–837 dan dapat digulir ke y=725–809.
- Tombol/header yang diukur umumnya memiliki tinggi 44–46px; tombol aksi utama sekitar 45–52px.
- Dialog kuis 390×844: batas dialog [16,268]–[374,576], input 44px, tombol submit 46px; jawaban valid menunjukkan umpan balik dan tombol Lanjut. Error runtime kosong.
- Arena koin 320×740: tombol kontrol berada di dalam lebar layar; lemparan uji menampilkan hasil. Tidak ditemukan error runtime.

## Batasan audit

- Browser berjalan dalam emulasi mobile Chromium; belum diuji pada Safari iOS, Chrome Android perangkat fisik, rotasi perangkat nyata, atau touch manual.
- Dialog boss tidak diuji karena memerlukan progres Sukar yang disimpan. Audit tidak mengubah progres lokal pengguna.
- Animasi dadu, Level 3 book, kompetisi teman, dan seluruh variasi teks/hasil belum melewati click-through lengkap pada rangkaian browser ini.
- Uji menyeluruh seluruh resolusi dan seluruh keadaan interaktif tetap diperlukan sebelum menyatakan mobile lulus.

## Langkah berikut

1. Minta persetujuan temuan M-01 dan M-02 yang ingin diperbaiki.
2. Perbaiki yang disetujui dengan tes regresi.
3. Ulangi audit pada viewport sempit, portrait, landscape, dan perangkat nyata bila tersedia.
4. Commit/push laporan bersama perubahan yang disetujui; verifikasi deployment terpisah dari preview lokal.
