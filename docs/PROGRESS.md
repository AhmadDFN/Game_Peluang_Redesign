# Probify — Catatan Progres

Ringkasan terkini: tiga arena memakai sistem sesi berpasangan, semua level terbuka, kuis opsional. Lihat [serah terima](SERAH_TERIMA.md) untuk status penerimaan dan temuan. Entri berikut merupakan riwayat.

Status di bawah mencatat pekerjaan yang benar-benar sudah dilakukan; roadmap berisi rencana/usulan, bukan fitur yang sudah disetujui.

## 2026-12-30 · Branch `superpower` (belum dirilis)

- Eksperimen Frekuensi, bintang per level, Riwayat Belajar, dan getaran.
- Pilih mode dulu, lalu jumlah paket di lembar bawah. Tombol utama menu ada di tepi bawah.
- Spec: [desain](superpowers/specs/2026-12-30-game-mobile-eksperimen-design.md). `main` dan situs live tidak berubah.

## 2026-12-29 · Versi 1.0.2: perbaikan bug, satu kerangka arena, dan Android

- Bug: koin menunjukkan sisi hasil; pop-up Polya tidak tertutup saat isinya ditekan; lemparan dari sesi yang ditinggalkan tidak masuk ke sesi baru; hitung mundur tidak mengembalikan gulir buku; pindah layar cepat tidak membuat tampilan tertinggal.
- Kuis: progres per level, jawaban bulat diterima, petunjuk pada salah pertama dan pembahasan pada salah kedua, ringkasan tanpa kolom jawaban, soal dadu sesuai dengan dua lemparan.
- Tampilan: `layout.css` dihapus; `arena.css` memberi satu kerangka untuk tiga arena. Diperiksa di Chromium emulasi pada 10 ukuran layar (320×568 sampai 1366×768).
- Android: plugin `@capacitor/app` untuk tombol kembali, margin edge-to-edge, orientasi tegak, cadangan otomatis dimatikan, kebijakan privasi di dalam aplikasi.
- Verifikasi: APK debug 1.0.2 berhasil dibangun dengan Gradle; situs live dicek setelah deploy (isi berkas sama dengan `main`, 16 skenario ketukan lulus).
- Batas: AAB rilis belum dibuat dan aplikasi belum diuji di perangkat fisik.

## 2026-12-24 · Finalisasi dokumentasi

- Pemilik menyatakan tampilan dan flow aman.
- GDD, aturan dan README diselaraskan dengan kode; tidak ada perubahan aplikasi atau pengujian ulang pada review ini.
- Temuan materi spinner dicatat pada SERAH_TERIMA.md.

## 2026-12-21 · Revisi kredit dan countdown buku

- Nama Programmer dan teks pengembang diperbarui menjadi Ahmad Dany Fathin Nawwaf A.md.
- Countdown buku kini menampilkan satu angka besar; label status tetap tersedia untuk pembaca layar.
- Tes renderer diperbarui untuk memeriksa nama baru dan memastikan countdown tidak terduplikasi.

## 2026-12-04 · Audit responsif mobile

- Audit Chromium emulasi pada 390×844, 320×740, 740×360, dan 844×390.
- Tidak ditemukan horizontal overflow atau error JavaScript pada alur yang diperiksa.
- Perubahan istilah dari client: label pada UI dan dokumentasi aktif memakai Komputer; catatan spesifikasi lama tetap menjadi arsip historis.
- Temuan yang dikonfirmasi: tombol lanjut buku Level 1 melewati viewport portrait; label lanjut buku Level 3 memberi kesan membuka mode permainan.
- Perbaikan: buku mobile memakai area teori yang scroll mandiri sehingga header dan tombol tindakan tetap tampak; buku Level 3 menawarkan kembali ke Room Spinner.
- Verifikasi ulang: tombol buku tampak penuh pada 390×844 dan 320×740; pada landscape pendek 740×360 header/kembali tampak, tanpa horizontal overflow. Semua 21 tes Node lulus.
- Batas: belum diuji perangkat fisik atau semua alur interaktif. Detail audit dan batas pengujian: [`mobile-audit-001.md`](mobile-audit-001.md).
- Audit belum mencakup perangkat fisik, seluruh alur browser, dan dialog boss.

## 2026-12-03 · Room Level 2/3 dan animasi dadu

- Level 1 tetap memakai alur Sukar lalu boss. Room Level 2 dapat dibuka untuk membaca buku; setelah Sukar tersedia tombol Tantang Soal Boss, dan permainan dadu terkunci sampai boss benar.
- Room dan buku teori spinner Level 3 dapat dibuka, tetapi tidak ada aksi permainan.
- Level 2 dibatasi pada satu lemparan. Kubus CSS 3D enam sisi berputar dan menghadap hasil acak; reduced-motion tetap langsung menampilkan sisi hasil.
- Tes otomatis: 21/21 lulus. Orientasi keenam hasil diperiksa lewat deklarasi CSS; browser visual belum diverifikasi.
- Rancangan dan rencana: `docs/superpowers/specs/2026-12-03-level-rooms-dice-animation-design.md` dan `docs/superpowers/plans/2026-12-03-level-rooms-dice-animation.md`.

## 2026-12-03 · Layout Kompetisi Teman

- Arena kompetisi memakai ruang penuh seperti Belajar Mandiri; hasil Pemain A/B tampil pada kartu kecil kiri/kanan, sementara target dan jumlah seri tetap dalam panel ringkas.
- Layout responsif diverifikasi pada browser preview desktop (762×428), ponsel (390×844), dan landscape (844×390); tidak ditemukan overflow horizontal.
- Target, jumlah seri, pemenang, riwayat dan tombol Coba Lagi tetap dirender; aturan permainan tidak diubah. Tes: 19/19 lulus.
- Desain dan rencana: `docs/superpowers/specs/2026-12-03-kompetisi-teman-layout-design.md` dan `docs/superpowers/plans/2026-12-03-kompetisi-teman-layout.md`.

## 2026-12-03 · Kembali ke game dan riwayat lemparan

- Buku yang dibuka dari arena kembali ke gerbang permainan yang sama tanpa reset sesi atau hasil lemparan.
- Riwayat hasil belajar tampil sebagai dua kartu kecil mengambang di kiri dan kanan arena untuk Pemain A dan Komputer/Pemain B; diringkas pada layar sempit.
- Regression test memastikan riwayat tampil selama fase learning.
- Verifikasi browser lokal: lempar koin → buka buku → kembali; layar tetap `coin-gate` dan hasil lemparan tetap terlihat. Tes: 18/18 lulus.

## 2026-12-03 · Perbaikan splash dan alur buku wajib

- Disamakan versi modul `gameState.js` pada controller, renderer, dan screen manager. Perbedaan query cache-buster membuat browser menjalankan dua singleton state terpisah, sehingga transisi splash dan layar macet.
- Alur diperbaiki: pilih level membuka buku teori; buku wajib terbuka minimal 5 detik dan tidak otomatis menutup; tombol lanjut menuju pilihan mode. Pilihan mode langsung memulai game tanpa membuka buku lagi.
- Versi entry script dan renderer diperbarui agar browser mengambil perubahan terbaru.
- Regression test memastikan perubahan state dari controller mengaktifkan layar yang benar.
- Verifikasi browser lokal: splash UNIPMA → splash Probify → menu → level → buku wajib → pilihan mode → gerbang koin. Tes: 17/17 lulus.

## 2026-12-02 · Pembenahan menu, buku, dan keyboard

- Pilih level kini tiga kartu (Level 1 koin, Level 2 dadu, Level 3 spinner) tumpuk vertikal berjajar ke bawah dengan tinggi dan ketebalan kartu sama.
- Buku otomatis terbuka dari pemilihan mode; countdown 5 detik sebelum tutup atau masuk; setelah countdown game masuk langsung tanpa buku lagi.
- Mode multiplayer/berdua memakai panel bersih yang sama dengan belajar mandiri (`learning-panel`); sistem peluang tidak berubah.
- Keyboard uji pemahaman dan jawaban kini teks biasa yang menerima "/", "%", dan "." (bukan keypad kalkulator).

## 2026-12-01 · Pembelajaran peluang berjenjang

- Mengganti alur menjadi Menu Utama → Pilih Level → Pilih Mode → Buku berilustrasi → Percobaan. Buku koin memuat ilustrasi dua sisi dan pohon ruang sampel; buku dadu menampilkan keenam sisi.
- Belajar mandiri dan berdua memakai 1–5 paket dua lemparan; empat langkah Polya per paket baru terlihat setelah seluruh sesi selesai. Mode berdua juga memiliki kompetisi target Komputer dan pengundian ulang setelah dua seri.
- Uji Pemahaman tiga tingkat mengawali pertanyaan dengan dugaan yang tidak dinilai. Sukar selesai walaupun salah; tantangan boss AG harus benar untuk membuka Level 2. Progres disimpan lokal.
- Level 2 baru berupa buku, menu, dan ilustrasi lempar dadu; Level 3 berubah dari kartu menjadi spinner 12 kemungkinan yang masih terkunci.
- Rancangan dan rencana implementasi ada di `docs/superpowers/`. Perubahan ini belum di-commit dan pengujian akhir dicatat dalam TODO.

## 2026-11-29 · Panggung Peluang

- Salinan desain menyatukan menu, layar pilihan, materi, dan arena dengan visual Dark & Gold bertema wayang.
- Pilihan mode dan tingkat kesulitan memakai tombol berlabel dan status terpilih. Arena mempertahankan hasil lempar saat suara diubah.
- Keputusan desain dan cara menjalankan salinan ini tercatat di [REDESIGN.md](REDESIGN.md).

## Area aman arena

- Menambahkan ruang untuk notch dan inset perangkat, serta jarak kiri-kanan responsif pada arena koin.

## Tata letak arena responsif

- Menempatkan tombol kembali, judul, dan status ronde di bagian atas layar.
- Membuat panggung koin mengisi sisa ruang dengan batas tinggi responsif; layar sangat pendek tetap dapat digulir agar kontrol dapat dijangkau.

## Perbaikan tampilan Royal Mint

- Memperbaiki format referensi gradasi SVG yang menyebabkan modul renderer gagal dimuat.
- Memberi versi pada URL CSS dan modul agar cache browser tidak mencampur file lama dan baru.

## Koin Royal Mint

- Mengganti kedua sisi koin dengan SVG relief Royal Mint dan memberi ID SVG unik untuk setiap koin.
- Memperbaiki gerigi tepi, orientasi akhir A/G, dan lapisan tangan agar tombol arena tetap terlihat.

## Tangan Royal Strategist

- Mengintegrasikan SVG tangan dengan sendi jempol dan telunjuk yang bergerak saat fase peluncuran koin.

## Pro 3D Coin Juice

- Menambahkan pengendali `animateCoinToss(outcomes)` pada `js/levels/coinGate.js`, audio empat fase, tilt, kilatan, gelombang, dan partikel canvas.
- Preview tetap satu koin; engine matematika belum diintegrasikan dan dapat memasok array A/G saat tersedia.

## Komponen lempar koin 3D

- Mengadaptasi ilustrasi tangan dengan jempol bergerak, lintasan koin, bayangan, serta label hasil.
- `js/levels/coinGate.js` menyediakan `animateCoinToss(outcomes)` untuk 1–3 simbol A/G; hasil disediakan pemanggil dan tidak dihitung oleh UI.
- Tombol yang tersedia saat ini masih preview acak satu koin; engine matematika dan alur ronde belum dipasang.

## Perbaikan sisi Gambar

- Memisahkan posisi sisi depan dan belakang pada sumbu kedalaman agar tepi koin tidak menutupi ilustrasi Gambar saat hasilnya G.

## Penyempurnaan arena koin

- Panel kontrol menggunakan tiga kolom agar tombol tetap berada dalam bingkai dan dapat disentuh pada layar kecil.
- Desain sisi Angka dan Gambar diperbarui dengan ornamen emas serta simbol obor dan sayap.
- Putaran koin kini berakhir menghadap sisi hasil yang dipilih; klik berulang saat animasi berjalan diabaikan.

## Splash dan informasi level

- Menghapus tombol Lewati pada splash dan memperbaiki posisi logo agar terpusat.
- Mengubah tombol Kembali menjadi ikon melayang di kiri atas.
- Menambahkan informasi Pilih Level sebagai dialog yang dapat ditutup dan dibuka kembali melalui ikon informasi.

## Responsivitas ponsel — Pilih Mode

- Menambahkan tata letak ponsel berdasarkan lebar layar, termasuk viewport tinggi yang sebelumnya luput dari aturan tinggi 720px.
- Menempatkan dua kartu mode berdampingan dan tiga tingkat kesulitan dalam satu baris, dengan tombol minimal 44px.
- Menambahkan penyesuaian layar pendek, area aman perangkat, dan fallback gulir konten bila ruang sangat terbatas atau teks diperbesar.

## Perbaikan live test — Pilih Mode

- Menghapus tombol Kembali duplikat di bagian bawah layar Pilih Mode.
- Memadatkan kartu mode dan panel tingkat kesulitan pada viewport dengan tinggi terbatas.
- Menjaga Back di posisi atas dan aksi lanjut sebagai satu kontrol bawah.

## 2026-11-27 — Navigasi ringkas dan kontrol arena

- Menyederhanakan pergantian stage menjadi fade singkat agar alur pilih mode/Komputer/level terasa langsung.
- Memusatkan kontrol Lempar Koin, Hint, dan audio sebagai panel mengambang di bawah arena/tangan.
- Menambahkan gerak idle halus pada tangan serta pesan preview Hint.
- Back tetap konsisten melalui tombol arena dan Escape.

## Pembaruan game feel

- Membersihkan latar kotak logo menggunakan flood-fill dan menyimpan PNG transparan.
- Mengunci gulir halaman, memusatkan panggung, dan menambahkan bingkai serta vignette.
- Menambah tombol bertekan, nada hover, bayangan koin, kilau dan getaran meja.

## 2026-11-27 — Penyempurnaan dan Finalisasi Fase 1

- Menetapkan durasi splash penuh 4 detik (2 detik logo UNIPMA + 2 detik logo Probify) tanpa tombol lewati untuk pengalaman intro sinematik yang utuh.
- Memperbaiki riwayat navigasi (`history`) pada `gameController.js`: membersihkan tumpukan saat masuk ke `MAIN_MENU` sehingga aksi `Escape` atau tombol kembali tidak dapat mundur ke layar splash.
- Memperbaiki transisi layar di `screenManager.js` agar dapat menangani pergantian layar secara mulus tanpa terkunci (*freeze*) jika terjadi klik cepat.
- Memperbarui dokumentasi `CONCEPT_GDD.md` dan menandai checklist `Fase 1` di `TODO.md` sebagai tuntas (100% sempurna).
- Mempertahankan batasan ketat: tidak menyentuh kode Fase 2 dan Fase 3.

## 2026-11-27 — Audit & Perbaikan Layout Responsif 100dvh & DOM Level 1 Gerbang Koin

- **Penyelarasan Vertikal Badge Hasil**: Memisahkan posisi vertikal antara label judul arena (`.arena-label`, `top: 0.65rem; left: 0.85rem`) dan badge status lemparan koin (`.coin-result-badge`, `top: clamp(1.9rem, 5vh, 2.3rem)`), memberikan jarak bebas yang lega dari tepi atas dan menghilangkan tumpang-tindih teks.
- **Pembersihan CSS Duplikat**: Menghapus blok CSS usang di `components.css` yang berpotensi menimpa flexbox shell dan posisi kontrol arena.
- **Sinkronisasi DOM & Error JS**: Menyediakan `js/app.js` sebagai re-export jembatan, mengganti ikon tombol mute/unmute dengan inline SVG anti-karakter rusak, dan menjaga selektor `.hand-rig, .dalang-hand` serta `.coin-shadow` bebas dari referensi null saat re-render.
- **Kunci Layout 100dvh Tanpa Overflow**: Menstandarkan `#coin-gate` dan shell-nya ke flexbox `100dvh` bebas scroll vertikal tak terduga di desktop maupun mobile (`360x800`, `390x844`).
- **Header & HUD Kompak**: Mengunci tinggi baris atas <= `120px` dengan tombol kembali, judul, dan 3 kartu status ronde/skor/giliran.
- **Panggung Kelir Presisi**:
  1. Siluet Gunungan diperbesar (`clamp(220px, 45%, 320px)`) dan diposisikan pas di tengah (`translate(-50%, -52%)`) sebagai bingkai cahaya blencong.
  2. Koin 3D duduk tepat di atas landasan elips (`.pedestal`) dan bayangannya (`.coin-shadow`).
  3. Tangan Dalang dijangkar di `bottom: 68px` dengan z-index di bawah bar tombol sehingga tidak menutupi kontrol.
  4. Bar tombol bawah (`Lempar Koin`, `Hint`, `Audio`) tertata rapi di bagian bawah kartu arena.

## 2026-11-27 — Integrasi Identitas Neo-Wayang (Level 1: Gerbang Koin)

- Mengintegrasikan estetika budaya Nusantara **Neo-Wayang (Dark & Gold)** ke dalam arena Level 1 (`coin-gate`).
- **Panggung Kelir & Siluet Gunungan**: Memasang SVG Gunungan (Kayon) lengkap dengan Pohon Hayat dan Gerbang Candi (`.gunungan-backdrop`) serta efek cahaya *Blencong* (`.blencong-glow`) saat koin melayang di udara.
- **Koin 3D Edisi Batik Kawung & Gunungan**:
  - Sisi Depan (`A` — Angka): Relief emas dengan latar motif **Batik Kawung**, teks melingkar `• SISI ANGKA •` dan `BATIK KAWUNG`, serta huruf serif **`A`**.
  - Sisi Belakang (`G` — Gambar): Ukiran ikonik **Gunungan Wayang** dengan Pohon Hayat, teks melingkar `• SISI GAMBAR •`, dan simbol **`( G )`**.
  - **Mekanisme Anti-Konflik Multi-Koin**: Mengisolasi seluruh referensi atribut SVG `id`, `href`, `fill`, dan `stroke` dengan prefix unik `nw-{index}-` agar tidak saling menimpa saat melempar 2 atau 3 koin sekaligus.
- **Tangan Sang Dalang**: Mengganti ilustrasi tangan menjadi tangan Dalang terartikulasi mengenakan **lengan Beskap hitam beludru** dengan kancing emas dan **manset Batik Parang Emas**, lengkap dengan animasi sabetan sentil koin (`armThrust`, `thumbFlickUp`, `indexRecoil`).
- **Audio Pentatonik Gamelan Slendro**: Memperbarui efek audio prosedural Web Audio API mengikuti laras Slendro:
  - *Launch*: sapuan nada Ji (`528Hz` naik ke `1056Hz`).
  - *Apex*: denting Bonang Slendro Ma $\rightarrow$ Nem (`792Hz` $\rightarrow$ `880Hz`).
  - *Impact*: dengung Gong Kempul (`145Hz` turun ke `66Hz`).

## 2026-11-27 — Perbaikan Bug Pemilihan Mode (Normalisasi Versi Modul ES)

- **Masalah**: Layar *Pilih Mode* tidak merespons klik pemain saat memilih *Belajar Mandiri* atau *1v1 Pass & Play*.
- **Penyebab (Root Cause)**: Perbedaan query string versi cache-buster antara file (`renderers.js` mengimpor dengan `?v=nw-wayang-1` sedangkan file core lainnya mengimpor dengan `?v=11803ac`). Browser memperlakukan file yang sama dengan parameter versi berbeda sebagai instance ES Module yang terpisah. Akibatnya, `gameState` yang di-*subscribe* oleh renderer berbeda dengan `gameState` yang diubah oleh controller.
- **Solusi**: Menyeragamkan seluruh parameter query string import di semua file JavaScript dan link tag di `index.html` ke satu versi standar `?v=nw1`. Seluruh sistem state dan UI renderer kini tersambung 100% pada satu instance terpusat.

- Menstandarkan seluruh pembungkus layar ke layout flex vertikal dengan alignment center dan responsivitas mobile.
- Menambahkan identitas splash UNIPMA lengkap dengan nama universitas dan fakultas.
- Memindahkan tombol `Lewati` ke pojok kanan atas splash.
- Mengganti koin preview menjadi koin SVG dua sisi dengan ornamen Angka/Probify dan Gambar/UNIPMA.
- Menambahkan shell 3D, ketebalan rim, highlight specular, toss vertikal, spin X/Y, dan bounce landing.
- Memusatkan ilustrasi tangan di bawah koin dengan gerakan flick/toss.
- Menambahkan status ronde, skor, giliran, tombol lempar, mute, dan kembali pada arena.
- Memindahkan dokumentasi fondasi ke folder `docs/`.
- Gameplay ronde, engine peluang, lawan Komputer, Hint, dan evaluasi tetap ditunda sesuai batas Fase 1.

## 2026-11-28 — Standardisasi Header, Tombol Back, Hint Level Select, dan Close Pop-up Neo-Wayang

- **Standardisasi Header 3 Kolom (`.header-topline`)**:
  - Mengimplementasikan grid 3 bagian (`44px 1fr 44px`) pada seluruh layar menu (`#mode-select`, `#level-select`, `#formula-book`, `#credits`, serta `#coin-gate`).
  - Mengunci posisi tombol **Kembali** (`.btn-icon.btn-back`) selalu di pojok kiri atas dan judul layar rata tengah secara presisi.
- **Tombol Ikon Lingkaran Emas (`.btn-icon`)**:
  - Desain tombol melingkar konsisten `42x42px` bertema gelap `rgba(17, 23, 38, 0.92)`, border emas `1.5px solid rgba(212, 175, 55, 0.55)`, teks/ikon `#FFE680`, dan efek hover zoom halus.
  - Memasang **inline SVG panah kembali** (`M19 12H5M12 19l-7-7 7-7`) pada semua tombol Back untuk mencegah kotak kosong di berbagai resolusi layar.
- **Tombol Hint pada Pilih Level (`Level Select`)**:
  - Mengganti huruf `i` teks biasa pada `#level-select` menjadi tombol ikon emas bohlam (`.btn-icon.btn-hint`) di pojok kanan atas yang serasi dengan layar koin.
- **Tombol Silang Pop-up Modern (`Level Info Dialog`)**:
  - Mengganti simbol silang teks polos `×` pada dialog informasi level dengan tombol bulat emas (`.btn-icon.dialog-close`) berisi inline SVG tanda silang modern (`M18 6L6 18M6 6l12 12`).
  - Menambahkan styling pop-up Neo-Wayang dengan *backdrop blur*, border emas, serta bayangan kartu mengambang.
- **Penyederhanaan Bar Bawah Arena Koin**:
  - Memindahkan tombol Hint dari bar bawah ke pojok kanan atas header koin.
  - Bar bawah (`.arena-controls-float`) kini ramping dengan 2 tombol (`Lempar Koin` + `Audio/Mute`), membebaskan panggung koin dari resiko tumpang-tindih visual.

## 2026-12-02 — Pop-up Giliran, Tombol Pembuktian, & Uji Pemahaman Floating

- Giliran pemain ditampilkan sebagai modal pop-up tengah atas yang auto-hilang (1.4s), menggantikan teks statis.
- Panel bawah dihapus pada mode belajar (clean); tombol "Lempar Koin" digantikan "Pembuktian" setelah semua lemparan selesai untuk membuka ulang modal Polya.
- Pada uji pemahaman, tombol "Duga A/G" melayang di bar bawah bersama mute (3 kolom), tanpa panel bawah.
