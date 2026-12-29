# Probify — Daftar Fitur dan Tindak Lanjut

Roadmap dan keputusan tertunda ada di [ROADMAP.md](ROADMAP.md); progres terverifikasi di [PROGRESS.md](PROGRESS.md); audit mobile di [mobile-audit-001.md](mobile-audit-001.md).

- [x] Istilah UI untuk lawan otomatis: gunakan “Komputer”, bukan label teknis lama.

## Level 1 koin

- [x] Splash dan Menu Utama → Pilih Level → Pilih Mode → buku sesuai level.
- [x] Buku koin dengan ilustrasi sisi dan pohon ruang sampel; inspeksi sisi + hint sebelum lempar.
- [x] Belajar Mandiri dan Belajar dengan Teman dengan 1–5 paket, dua lempar per paket.
- [x] Polya setelah semua paket selesai, dijelaskan per pasangan hasil aktual.
- [x] Kompetisi Teman dengan target Komputer, hasil seri, dua seri mengundi target baru, pemenang dan Coba Lagi.
- [x] Uji Pemahaman Mudah/Normal/Sukar: dugaan, satu lempar, pertanyaan pop-up, jawaban benar/salah dan pembahasan.

## Progres dan level berikutnya

- [x] Sukar dapat dijawab benar/salah; Uji Pemahaman bersifat opsional dan progresnya tidak mengunci level.
- [x] Level 2 dapat dibuka langsung dari pilihan level; mendukung sesi dua lemparan per paket (maksimum 3).
- [x] Level 3: sistem permainan sama dengan Level 1 (Belajar Mandiri, Uji Pemahaman, Belajar Bergantian, Kompetisi Teman, paket kejadian 1–3, Polya) dengan roda spinner 12 wayang sebagai arena; diverifikasi browser desktop + mobile 390px.

## Pemeriksaan sebelum penyerahan

- [x] Perbaikan responsif sebelumnya dan target sentuh/dialog dicatat pada progres historis.
- [x] Perbaiki temuan audit mobile: tombol buku tetap tampak dan materi dapat discroll; tombol buku Level 3 kembali ke room mode.
- [ ] Lengkapi audit pada perangkat fisik dan alur browser yang belum diuji; lihat batasan di [mobile-audit-001.md](mobile-audit-001.md).
- [x] Semua tes Node dan pemeriksaan syntax JS selesai.
- [ ] Lengkapi uji browser mode belajar 1/2/5 paket, teman, kompetisi, kuis opsional, reload progres, dadu, spinner, keyboard, reduced-motion, dan konsol; audit Chromium emulasi belum mencakup semua alur/perangkat.
- [x] Verifikasi URL produksi dan deployment: `ahmaddanyfn.me` terverifikasi 25 Desember 2026 setelah push `main` (entry script dan aset live dicek via HTTP).

## Rilis Play Store (diputuskan 25 Desember 2026)

Target: Probify terbit di Google Play sebagai aplikasi Android. Jalur: bungkus web app dengan Capacitor, build AAB, unggah ke Play Console. Kode game tidak berubah.

Pembagian kerja: "Anda" = hanya bisa dilakukan pemilik akun/identitas; "Hermes" = bisa saya kerjakan di repo/terminal.

### 1. Akun (Anda)
- [ ] Daftar Google Play Console akun pribadi, bayar $25 sekali seumur hidup. Butuh identitas (KTP/paspor) dan verifikasi video/telepon.
- [ ] Siapkan email kontak yang akan tampil di listing Play Store.

### 2. Aplikasi Android (Hermes) — SELESAI 25 Desember 2026
- [x] Toolchain: JDK 21, Android SDK (platform 36, build-tools 36.0.0, platform-tools) di `D:\Android`.
- [x] Capacitor 7: `appId` `id.web.ahmaddanyfn.probify`, appName "Probify", SDK 36, `server.androidScheme: https`.
- [x] Ikon launcher 5 density + splash + ikon 512 + feature graphic 1024×500 + 6 screenshot ponsel + 2 tablet di `store/`.
- [x] AAB release ditandatangani: `store/probify-1.0.1-release.aab` (3,7 MB, versionCode 2, versi 1.0.1), CN=Probify, berlaku sampai 2054.
- [x] Keystore `android/app/release.keystore` (di-gitignore); password di `~/.probify-keystore.env` — **cadangkan dua file ini, tanpa keduanya tidak bisa update app**.
- [ ] Uji install APK debug di emulator/perangkat — emulator API 36 sedang disiapkan.

- [ ] AAB 1.0.2 (versionCode 3): APK debug sudah berhasil dibangun, tetapi AAB rilis belum dibuat karena keystore hanya ada di komputer pemilik. Jalankan `npm install`, lalu `bash scripts/build-aab.sh`. Jangan unggah `store/probify-1.0.1-release.aab`: isinya versi lama.
- [ ] Uji AAB 1.0.2 di ponsel: tombol kembali, status bar dan bar gestur, papan ketik pada kuis, dan orientasi tegak.

### 3. Kepatuhan listing — SIAP DIISI
- [x] Privacy policy: `docs/PRIVACY_POLICY.md`, live di `https://ahmaddanyfn.me/privacy.html` (HTTP 200).
- [x] Teks listing lengkap id+en, data safety, IARC, deklarasi iklan: `docs/PLAY_STORE_LISTING.md`.
- [ ] Isi form di Play Console (Anda, panduan ada di dokumen itu).

### 4. Testing wajib sebelum produksi (Anda mengoordinasi, Hermes menyiapkan build)
- [ ] Akun pribadi baru: closed test dengan minimal 12 tester yang opt-in selama 14 hari berturut-turut sebelum boleh mengajukan akses produksi. Kumpulkan 12 orang (teman seangkatan/keluarga), kirim tautan opt-in, ingatkan agar tidak opt-out.
- [ ] Setelah 14 hari: ajukan production access dari Dashboard Play Console. Review biasanya ≤ 7 hari.
- [ ] Setelah disetujui: promosikan ke Production, app terbit.

Catatan: requirement 12 tester/14 hari berlaku untuk akun pribadi yang dibuat setelah 13 Nov 2023 (sumber: Play Console Help, "App testing requirements for new personal developer accounts"). Target API 36 wajib untuk app baru sejak 31 Agustus 2026.

Batasan: saya tidak bisa membuat akun, bayar $25, atau tekan tombol submit di Play Console — itu harus Anda. Saya bisa menyiapkan semua artefak dan mendampingi langkah demi langkah.
## Serah terima 24 Desember 2026

- [x] Pemilik memeriksa tampilan dan flow dan menyatakan aman.
- [x] Dokumentasi aktif diselaraskan.
- [x] Koreksi materi kuis spinner Sukar dan jalankan tes ulang; lihat [catatan serah terima](SERAH_TERIMA.md).
