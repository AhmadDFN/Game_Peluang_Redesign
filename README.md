# Probify

**Probability + Simplify** — game edukasi teori peluang untuk siswa SMA. Pemain melempar koin, melempar dadu, dan memutar spinner wayang untuk melihat sendiri bagaimana ruang sampel, kejadian, dan peluang teoretis bekerja, lalu membandingkan hasil percobaan dengan rumus `P(E) = n(E) / n(S)`.

[![Live site](https://img.shields.io/badge/Live-ahmaddanyfn.me-D4AF37?style=flat-square)](https://ahmaddanyfn.me)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Tests](https://img.shields.io/badge/Tests-69%20passing-D4AF37)

> Dibuat untuk pembelajaran matematika di lingkungan Universitas PGRI Madiun (UNIPMA).

## Daftar isi

- [Apa itu Probify](#apa-itu-probify)
- [Cara bermain](#cara-bermain)
- [Level dan mode](#level-dan-mode)
- [Konsep matematika](#konsep-matematika)
- [Menjalankan secara lokal](#menjalankan-secara-lokal)
- [Pengujian](#pengujian)
- [Struktur proyek](#struktur-proyek)
- [Dokumentasi](#dokumentasi)
- [Status dan batasan](#status-dan-batasan)
- [Pengembang](#pengembang)

## Apa itu Probify

Probify adalah media pembelajaran peluang berbentuk permainan. Setiap level memakai satu mesin permainan yang sama (mode belajar mandiri, belajar bergantian, kompetisi, dan kuis), tetapi dengan alat peraga dan ruang sampel berbeda. Siswa tidak hanya menghafal rumus: mereka menebak, melihat hasilnya, lalu membaca pembuktian empat langkah Polya dari hasil yang benar-benar keluar.

Tampilan memakai tema Panggung Peluang: latar gelap, aksen emas, dan 12 tokoh wayang pada spinner. Seluruh antarmuka berbahasa Indonesia dan dapat dimainkan di ponsel maupun desktop.

## Cara bermain

1. Buka [ahmaddanyfn.me](https://ahmaddanyfn.me) atau jalankan secara lokal.
2. Pilih **Mulai Bermain**, lalu pilih level: Gerbang Koin, Arena Dadu, atau Arena Spinner.
3. Buku Teori level itu terbuka otomatis dan wajib dibaca. Tombol lanjut baru aktif setelah hitung mundur 5 detik selesai.
4. Pilih mode: **Belajar Mandiri**, **Belajar Bergantian**, **Eksperimen Frekuensi**, **Uji Pemahaman**, atau **Kompetisi Teman**.
5. Pada mode belajar, pilih jumlah paket (koin sampai 5, dadu dan spinner sampai 3). Setiap paket terdiri dari dua percobaan; setelah semua paket selesai, pembuktian Polya muncul per paket.
6. Pada Kompetisi Teman, Komputer mengundi target (misalnya Gambar). Pemain A dan B masing-masing melakukan percobaan; tepat satu yang cocok target menang. Dua seri berturut-turut membuat Komputer mengundi target baru.
7. Uji Pemahaman bersifat opsional: duga, lakukan satu percobaan, jawab pertanyaan di pop-up, lalu baca pembahasannya. Hasil kuis tidak membuka atau mengunci level mana pun.
8. Pada Eksperimen Frekuensi, pilih kejadian lalu ulangi 10, 100, atau 1.000 kali. Grafik menunjukkan frekuensi relatif di samping peluang teoretis.
9. Tiap level punya tiga bintang: satu sesi belajar, 100 percobaan, dan ketiga soal kuis. Kegiatan terakhir ada di Riwayat Belajar.

## Level dan mode

| Level | Arena | Satu percobaan | Dua percobaan (satu paket) | Maks. paket |
| --- | --- | ---: | ---: | ---: |
| 1 | Gerbang Koin (A = Angka, G = Gambar) | n(S) = 2 | n(S) = 4 | 5 |
| 2 | Arena Dadu (satu dadu dilempar dua kali) | n(S) = 6 | n(S) = 36 | 3 |
| 3 | Arena Spinner (12 wayang, W1 sampai W12) | n(S) = 12 | n(S) = 144 | 3 |

Semua level terbuka dari awal; tidak ada prasyarat antarlevel. Pada Level 2 dan 3, sistem paket, giliran, Polya, kuis, dan kompetisi sama dengan Level 1; yang berubah hanya alat peraga dan ruang sampelnya.

## Konsep matematika

Peluang teoretis dihitung dengan rumus:

$$
P(E)=\frac{n(E)}{n(S)}
$$

dengan E kejadian dan S ruang sampel. Beberapa hal yang ditekankan game:

- Urutan hasil diperhitungkan. AG dan GA adalah dua hasil berbeda pada dua lemparan koin.
- Satu lemparan koin: `n(S) = 2`, dan satu hasil tertentu (misalnya Angka) punya `n(E) = 1`.
- Dua putaran spinner: `n(S) = 12 × 12 = 144`, dan satu pasangan tertentu punya peluang `1/144 ≈ 0,69%`.

Hasil percobaan ditentukan oleh mesin matematika sebelum animasi ditampilkan, jadi animasi tidak memengaruhi peluang. Semua perhitungan ada di fungsi murni (tanpa DOM) dan dapat diuji otomatis.

## Menjalankan secara lokal

Prasyarat: browser modern dan server HTTP statis apa pun (modul ES tidak dimuat lewat `file://`). Node.js hanya diperlukan untuk tes.

```bash
git clone https://github.com/AhmadDFN/Game_Peluang_Redesign.git
cd Game_Peluang_Redesign
python -m http.server 8000
```

Buka <http://localhost:8000>. Alternatif lain: ekstensi Live Server di VS Code, atau `npx serve .`.

## Pengujian

Tes memakai test runner bawaan Node.js (tanpa dependensi tambahan):

```bash
node --test
```

Suite mencakup mesin matematika, alur permainan, spinner, sesi, penyimpanan progres, renderer, dan animasi. Hasil terakhir: 69 tes lulus, 0 gagal.

## Struktur proyek

```text
Game_Peluang_Redesign/
├── index.html          # Shell aplikasi dan entry script
├── .htaccess           # Cache-Control untuk js/css di Apache/Hostinger
├── css/
│   ├── theme.css       # Token warna Dark & Gold
│   └── …               # base, components, animations, redesign (menu), arena, experiment
├── js/
│   ├── core/
│   │   ├── constants.js     # Nama layar, mode, identitas, batas paket
│   │   ├── mathEngine.js    # Peluang koin/dadu, parsing jawaban, kompetisi (murni)
│   │   ├── spinner.js       # 12 wayang, undian seragam, soal kuis spinner
│   │   ├── gameFlow.js      # Transisi paket belajar/kompetisi dan bank soal
│   │   ├── experiment.js    # Percobaan berulang dan deret frekuensi relatif (murni)
│   │   ├── progress.js      # Bintang dan riwayat (murni)
│   │   ├── haptics.js       # Getaran saat mendarat
│   │   ├── gameState.js     # Satu state aplikasi (session + progress)
│   │   ├── gameController.js# Navigasi, timer, giliran; satu-satunya pengubah state
│   │   ├── storage.js       # localStorage dengan fallback aman
│   │   └── audioEngine.js   # Audio prosedural Web Audio API
│   ├── ui/
│   │   ├── renderers.js     # Merender semua layar dari state
│   │   ├── chart.js         # Grafik SVG frekuensi relatif
│   │   ├── format.js        # Format angka dan teks
│   │   ├── inputHandlers.js # Aksi tombol
│   │   └── screenManager.js # Pergantian layar dan fokus
│   └── levels/
│       └── coinGate.js      # Animasi koin
├── assets/images/      # Logo kampus dan 12 gambar wayang
├── tests/              # 14 file tes Node
└── docs/               # GDD, arsitektur, aturan, progres, roadmap
```

Aplikasi adalah frontend statis modular: tanpa framework, tanpa bundler, tanpa database, tanpa backend.

## Dokumentasi

| Dokumen | Isi |
| --- | --- |
| [Catatan serah terima](docs/SERAH_TERIMA.md) | Cakupan, penerimaan, dan batas verifikasi |
| [Indeks dokumentasi](docs/README.md) | Panduan membaca dokumentasi |
| [Game Design Document](docs/CONCEPT_GDD.md) | Konsep dan rancangan permainan |
| [Arsitektur](docs/ARCHITECTURE.md) | Modul, alur data, aturan state |
| [Aturan pengembangan](docs/RULES.md) | Batasan dan prinsip implementasi |
| [Progres](docs/PROGRESS.md) | Riwayat pengembangan |
| [Roadmap](docs/ROADMAP.md) | Arah pengembangan dan keputusan |
| [TODO](docs/TODO.md) | Pekerjaan tersisa |
| [Redesign](docs/REDESIGN.md) | Rancangan visual |
| [Audit mobile](docs/mobile-audit-001.md) | Temuan dan batas pengujian |

## Status dan batasan

Selesai dan terverifikasi:

- Tiga arena (koin, dadu, spinner) dan lima mode berfungsi.
- Semua level terbuka tanpa prasyarat; kuis opsional.
- Buku teori wajib dengan hitung mundur 5 detik sebelum lanjut.
- 69 tes otomatis lulus.
- Deployment live di <https://ahmaddanyfn.me> terverifikasi 25 Desember 2026.

Belum selesai:

- Pengujian pada perangkat fisik dan audit aksesibilitas lengkap.

## Pengembang

| Peran | Nama | NIM | Program studi |
| --- | --- | --- | --- |
| Founder | Alfina Pristya Rahmawati | 2302110027 | Pendidikan Matematika |
| Programmer | Ahmad Dany Fathin Nawwaf A.md. | 2605101063L | Teknik Informatika |

Universitas PGRI Madiun (UNIPMA). Kontak programmer: [github.com/AhmadDFN](https://github.com/AhmadDFN).
