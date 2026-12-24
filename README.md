# Probify

**Probability + Simplify — Belajar peluang melalui permainan interaktif.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Handover_Documentation-D4AF37)

Live: <https://ahmaddanyfn.me>

## Tentang Probify

Probify adalah media pembelajaran matematika interaktif berbasis web untuk membantu siswa SMA memahami teori peluang melalui percobaan, visualisasi ruang sampel, latihan, dan pembahasan hasil. Proyek ini menggabungkan pendekatan pembelajaran berbasis permainan dengan identitas visual **Panggung Peluang**, bertema Dark & Gold dan wayang.

Dikembangkan dalam konteks pendidikan Universitas PGRI Madiun (UNIPMA).

## Level permainan

| Level | Arena | Ruang sampel satu percobaan | Ruang sampel dua percobaan | Maksimum paket belajar |
| --- | --- | ---: | ---: | ---: |
| 1 | Gerbang Koin — Angka dan Gambar | 2 | 4 | 5 |
| 2 | Arena Dadu — enam sisi | 6 | 36 | 3 |
| 3 | Arena Spinner — 12 wayang | 12 | 144 | 3 |

Seluruh level dapat diakses tanpa prasyarat antarlevel. Uji Pemahaman bersifat opsional.

## Tujuan pembelajaran

Siswa diharapkan mampu menentukan ruang sampel dan kejadian, menghitung peluang teoretis, membedakan hasil berurutan, dan menjelaskan hasil percobaan melalui empat langkah Polya.

## Cara bermain

1. Buka aplikasi dan pilih Mulai Bermain.
2. Pilih arena koin, dadu, atau spinner; baca Buku Teori (jeda awal lima detik).
3. Pilih Belajar Mandiri, Belajar Bergantian, Kompetisi Teman, atau Uji Pemahaman.
4. Untuk mode belajar, pilih jumlah paket; setiap paket terdiri dari dua percobaan. Pembahasan Polya muncul setelah seluruh paket selesai.
5. Untuk kompetisi, cocokkan hasil dengan target Komputer; dua seri berturut-turut memicu target baru. Untuk kuis, jawab pertanyaan dan baca umpan balik.

## Fitur utama

- **Belajar Mandiri:** melakukan percobaan dan mempelajari hasil secara bertahap.
- **Belajar dengan Teman:** melakukan percobaan bergantian dan berkompetisi dengan target hasil.
- **Uji Pemahaman:** latihan bertingkat dengan umpan balik dan pembahasan jawaban.
- **Buku Teori:** materi berilustrasi tentang ruang sampel, kejadian, dan peluang.
- **Metode Polya:** pembahasan hasil aktual melalui empat langkah pemecahan masalah setelah paket belajar selesai.
- **Visualisasi interaktif:** animasi koin, dadu 3D, dan roda spinner wayang.
- **Antarmuka responsif:** dukungan desktop dan mobile, kontrol audio, serta reduced-motion.
- **Penyimpanan lokal:** preferensi dan riwayat progres tanpa akun atau backend.

## Konsep matematika

Probify menggunakan rumus peluang teoretis:

$$
P(E)=\frac{n(E)}{n(S)}
$$

dengan E sebagai kejadian dan S sebagai ruang sampel. Hasil percobaan ditentukan oleh mesin matematika sebelum animasi ditampilkan. Urutan hasil diperhitungkan, misalnya AG dan GA merupakan hasil berbeda.

## Teknologi

- HTML5 dan CSS3
- Vanilla JavaScript (ES Modules)
- SVG dan animasi CSS
- Web Audio API
- Local Storage
- Node.js built-in test runner

Aplikasi merupakan frontend statis modular tanpa framework, bundler, database, atau backend.

## Menjalankan secara lokal

Clone repositori:

```bash
git clone https://github.com/AhmadDFN/Game_Peluang_Redesign.git
cd Game_Peluang_Redesign
```

Jalankan server HTTP lokal menggunakan Python 3:

```bash
python -m http.server 8000
```

Buka [http://localhost:8000](http://localhost:8000) di browser. Alternatifnya, gunakan Live Server pada VS Code. Gunakan server HTTP agar ES Modules dapat dimuat dengan benar.

## Struktur proyek

```text
Game_Peluang_Redesign/
├── index.html
├── assets/           # Logo dan aset visual
├── css/              # Tema, layout, komponen, animasi
├── js/
│   ├── app.js
│   ├── core/         # Engine matematika, state, controller
│   ├── levels/       # Animasi arena
│   └── ui/           # Renderer dan interaksi
├── tests/            # Pengujian otomatis
├── docs/             # Dokumentasi pengembangan
└── .htaccess         # Konfigurasi server Apache
```

## Pengujian

Dengan Node.js versi modern (disarankan 22 atau lebih baru), jalankan:

```bash
node --test
```

Suite pengujian mencakup engine matematika, alur permainan, spinner, sesi, progres, renderer, dan animasi. Hasil terbaru: 32 tes lulus (dijalankan 25 Desember 2026 pada commit ini).

## Status serah terima

- [x] Identitas visual, splash screen, dan navigasi utama
- [x] Arena koin, dadu, dan spinner
- [x] Akses level tanpa prasyarat
- [x] Buku teori dan sistem latihan
- [x] Mesin sesi belajar dan kompetisi
- [x] Suite pengujian otomatis
- [x] Pemeriksaan tampilan dan flow oleh pemilik proyek (dinyatakan aman)
- [x] Verifikasi deployment produksi (situs live `ahmaddanyfn.me` diperbarui otomatis dari push `main`, terakhir diverifikasi 25 Desember 2026)
- [ ] Pengujian perangkat fisik dan aksesibilitas
- [ ] Koreksi materi kuis spinner dan verifikasi ulang tes

Dokumentasi disiapkan untuk serah terima akademik. Pemeriksaan pengguna tidak menggantikan pengujian independen. Lihat [catatan serah terima](docs/SERAH_TERIMA.md) untuk temuan materi dan batas verifikasi. Aplikasi juga berjalan langsung di <https://ahmaddanyfn.me> dan secara lokal.

## Dokumentasi

| Dokumen | Isi |
| --- | --- |
| [Catatan serah terima](docs/SERAH_TERIMA.md) | Cakupan, penerimaan dan batas verifikasi |
| [Indeks dokumentasi](docs/README.md) | Panduan membaca dokumentasi |
| [Game Design Document](docs/CONCEPT_GDD.md) | Konsep dan rancangan permainan |
| [Arsitektur](docs/ARCHITECTURE.md) | Modul dan alur data |
| [Progres](docs/PROGRESS.md) | Riwayat pengembangan |
| [Roadmap](docs/ROADMAP.md) | Arah pengembangan dan keputusan |
| [TODO](docs/TODO.md) | Pekerjaan tersisa |
| [Aturan pengembangan](docs/RULES.md) | Batasan dan prinsip implementasi |
| [Redesign](docs/REDESIGN.md) | Rancangan visual |
| [Audit mobile](docs/mobile-audit-001.md) | Temuan dan batas pengujian |

Sebagian catatan historis masih memuat aturan lama. Untuk perilaku implementasi saat ini, periksa kode aktual dan keputusan terbaru yang disetujui.

## Pengembang

| Peran | Nama | NIM | Program studi |
| --- | --- | --- | --- |
| Founder | Alfina Pristya Rahmawati | 2302110027 | Pendidikan Matematika |
| Programmer | Ahmad Dany Fathin Nawwaf A.md. | 2605101063L | Teknik Informatika |

Universitas PGRI Madiun (UNIPMA).

[GitHub — AhmadDFN](https://github.com/AhmadDFN)

---

**Probify — Probability + Simplify**
