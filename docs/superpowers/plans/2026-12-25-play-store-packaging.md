# Probify Play Store Packaging Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bungkus web app Probify menjadi aplikasi Android (AAB) siap unggah ke Play Console, tanpa mengubah kode game.

**Architecture:** Capacitor 7 membungkus file statis repo di WebView Android. File web (`index.html`, `css/`, `js/`, `assets/`) disalin ke `www/` lalu disinkronkan ke proyek Android. Penandatanganan release memakai keystore yang dibuat lokal dan tidak masuk repo.

**Tech Stack:** Capacitor 7, Android SDK platform 36, build-tools 36, JDK 17, Gradle wrapper.

**Spec:** `docs/TODO.md` bagian "Rilis Play Store".

## Global Constraints

- `appId`: `id.web.ahmaddanyfn.probify`
- appName: `Probify`
- targetSdk / compileSdk: 36
- Kode game (`js/`, `css/`, `index.html`, `assets/`) tidak berubah; hanya file packaging baru.
- Keystore dan password tidak masuk repo.

## Review Focus

1. Logo splash `./assets/images/logo-unipma-clean.png` harus termuat di dalam APK (bukan HTTP) — cek file ada di `www/assets/images/` setelah build.
2. Import modul ES dengan `?v=nwN` di WebView lokal — cek `index.html` memuat `gameController.js` tanpa error.
3. Web Audio API butuh gesture pengguna untuk resume AudioContext — klik "Mulai Bermain" sudah memenuhi.
4. `server.androidScheme: "https"` agar localStorage dan Web Audio berjalan normal di WebView.
5. Cache-buster `?v=` tidak berpengaruh di file lokal; versi di `www/` selalu versi terbaru saat build.

---

### Task 1: Toolchain (JDK 17, Android SDK)

**Files:** tidak menyentuh repo.

**Interfaces:**
- Produces: `java` 17, `sdkmanager`, `adb`, Gradle via wrapper — dipakai Task 2 dan 4.

- [ ] **Step 1: Verifikasi JDK 17 terinstal**
Run: `ls "C:/Program Files/Microsoft/" | grep jdk`
Expected: folder `jdk-17*` ada. Jika tidak ada, unduh dan instal Microsoft OpenJDK 17.

- [ ] **Step 2: Instal Android command-line tools**
Ekstrak ke `D:\Android\cmdline-tools\latest`. Set `ANDROID_HOME=D:\Android\sdk` untuk sesi build.

- [ ] **Step 3: Instal platform dan build-tools**
Run: `sdkmanager "platform-tools" "platforms;android-36" "build-tools;36.0.0"`
Expected: ketiga paket terinstal.

- [ ] **Step 4: Verifikasi**
Run: `java -version` dan `sdkmanager --list_installed`
Expected: JDK 17, platform 36, build-tools 36.0.0, platform-tools.

---

### Task 2: Capacitor scaffold

**Files:**
- Create: `package.json`
- Create: `capacitor.config.json`
- Create: `scripts/build-web.js`
- Create: `.gitignore`
- Generated (gitignored): `www/`, `node_modules/`, `android/app/build/`

**Interfaces:**
- Consumes: toolchain Task 1.
- Produces: `npm run build` menghasilkan `www/`; `npx cap sync android` menghasilkan proyek `android/`.

- [ ] **Step 1: Tulis `package.json`**
Name `probify-android`, version `1.0.0`, private, script `build` = `node scripts/build-web.js`, dependensi `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` versi `^7`.

- [ ] **Step 2: Tulis `scripts/build-web.js`**
Menyalin `index.html`, `css/`, `js/`, `assets/` ke `www/` (hapus `www/` dulu). Tidak menyalin `docs/`, `tests/`, `android/`, `node_modules/`.

- [ ] **Step 3: Tulis `capacitor.config.json`**
`appId` `id.web.ahmaddanyfn.probify`, `appName` `Probify`, `webDir` `www`, `server.androidScheme` `https`.

- [ ] **Step 4: Tulis `.gitignore`**
`node_modules/`, `www/`, `android/app/build/`, `android/.gradle/`, `android/local.properties`, `*.keystore`, `*.jks`, `android/app/src/main/assets/public/`.

- [ ] **Step 5: Instal dependensi**
Run: `npm install`
Expected: `node_modules/` terisi tanpa error.

- [ ] **Step 6: Build web dan tambah Android**
Run: `npm run build && npx cap add android`
Expected: `www/` terisi; folder `android/` dibuat.

- [ ] **Step 7: Set SDK 36**
Di `android/variables.gradle`: `compileSdkVersion = 36`, `targetSdkVersion = 36`. Di `android/app/build.gradle` pastikan tidak ada override lebih rendah.

- [ ] **Step 8: Verifikasi sinkronisasi**
Run: `npx cap sync android`
Expected: `android/app/src/main/assets/public/` berisi `index.html`, `css/`, `js/`, `assets/`.

- [ ] **Step 9: Commit**
`git add package.json package-lock.json capacitor.config.json scripts/build-web.js .gitignore android/` (tanpa folder yang di-gitignore).
Commit: `chore: scaffold Capacitor Android wrapper`.

---

### Task 3: Ikon dan asset listing

**Files:**
- Create: `store/icon-512.png`
- Create: `store/feature-1024x500.png`
- Create: `store/screenshots/phone-*.png`, `store/screenshots/tablet-*.png`
- Create: `scripts/make-store-assets.py`
- Generated: `android/app/src/main/res/mipmap-*/` (via `@capacitor/assets`)

**Interfaces:**
- Produces: ikon adaptive di `android/app/src/main/res/`, asset listing di `store/`.

- [ ] **Step 1: Tulis `scripts/make-store-assets.py`**
Render ikon dari SVG favicon `index.html` (lingkaran gelap + poligon emas) ke PNG 512×512 dengan Pillow. Feature graphic 1024×500: latar `#0B0F19`, garis emas `#D4AF37`, teks "Probify" dan "Belajar peluang dengan wayang".

- [ ] **Step 2: Jalankan**
Run: `python scripts/make-store-assets.py`
Expected: `store/icon-512.png` (512×512) dan `store/feature-1024x500.png` (1024×500).

- [ ] **Step 3: Generate ikon Android**
Jalankan `@capacitor/assets` dengan `--iconBackgroundColorDark '#0B0F19'`, sumber `store/icon-512.png`.
Expected: `android/app/src/main/res/mipmap-*/ic_launcher*.webp` diperbarui.

- [ ] **Step 4: Screenshot ponsel (4 buah)**
Pakai browser emulasi 390×844, deviceScaleFactor 2. Ambil: splash, menu utama, arena koin, arena spinner. Simpan ke `store/screenshots/phone-N.png`.

- [ ] **Step 5: Screenshot tablet (2 buah)**
Emulasi 800×1280. Ambil menu dan arena. Simpan ke `store/screenshots/tablet-N.png`.

- [ ] **Step 6: Verifikasi dimensi**
Run: `python -c "from PIL import Image; ..."` untuk semua file `store/`.
Expected: ikon 512×512; feature 1024×500; screenshot sisi terpendek ≥ 320, terpanjang ≤ 3840.

- [ ] **Step 7: Commit**
`git add store/ scripts/make-store-assets.py android/app/src/main/res/`
Commit: `feat: add Play Store icons, feature graphic, and screenshots`.

---

### Task 4: Build AAB release

**Files:**
- Create: `android/app/release.keystore` (TIDAK di-commit)
- Create: `scripts/build-aab.sh`
- Create: `android/keystore.properties.example`
- Generated: `android/app/build/outputs/bundle/release/app-release.aab`

**Interfaces:**
- Consumes: `www/` Task 2, ikon Task 3, toolchain Task 1.
- Produces: AAB release siap unggah.

- [ ] **Step 1: Buat keystore**
Run:
```bash
keytool -genkey -v -keystore android/app/release.keystore -alias probify \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Probify, O=Ahmad Dany Fathin Nawwaf A.md., C=ID" \
  -storepass "$KEYSTORE_PASS" -keypass "$KEYSTORE_PASS"
```
Password disimpan di `~/.probify-keystore.env` (di luar repo).

- [ ] **Step 2: Tulis `android/keystore.properties.example`**
Template `storeFile`, `storePassword`, `keyAlias`, `keyPassword` dengan nilai contoh.

- [ ] **Step 3: Tulis `scripts/build-aab.sh`**
Membaca `~/.probify-keystore.env`, menjalankan `npm run build`, `npx cap sync android`, lalu `cd android && ./gradlew bundleRelease`.

- [ ] **Step 4: Konfigurasi penandatanganan di `android/app/build.gradle`**
Blok `signingConfigs.release` membaca `keystore.properties` jika ada.

- [ ] **Step 5: Build**
Run: `bash scripts/build-aab.sh`
Expected: `android/app/build/outputs/bundle/release/app-release.aab` ada.

- [ ] **Step 6: Verifikasi**
Run: `keytool -printcert -jarfile android/app/build/outputs/bundle/release/app-release.aab`
Expected: sertifikat dengan CN=Probify.

- [ ] **Step 7: Commit**
`git add scripts/build-aab.sh android/keystore.properties.example android/app/build.gradle`
Commit: `build: add signed release AAB pipeline`. Keystore tidak di-commit.

---

### Task 5: Uji install di emulator/perangkat

**Files:** tidak menyentuh repo.

- [ ] **Step 1: Build APK debug**
Run: `cd android && ./gradlew assembleDebug`
Expected: `app-debug.apk`.

- [ ] **Step 2: Install dan uji**
Run: `adb install -r app/build/outputs/apk/debug/app-debug.apk`, buka app, mainkan alur: splash → menu → level → buku → arena.
Expected: game berjalan, logo tampil, audio bunyi setelah klik, localStorage progres tersimpan.

- [ ] **Step 3: Catat hasil di `docs/PROGRESS.md`**

---

## Catatan update game setelah terbit

Update aplikasi setelah production access disetujui hanya melewati review rilis biasa — tidak perlu 12 tester/14 hari lagi. Jadi build AAB sekarang aman; setiap update berikutnya cukup naikkan `versionCode` dan `versionName` lalu build ulang.
