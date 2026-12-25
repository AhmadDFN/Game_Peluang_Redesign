# Laporan Code Review — Probify (Game_Peluang_Redesign)

Tanggal: 25 Desember 2026
Commit: `c66386c`
Mode: read-only. Tidak ada kode aplikasi yang diubah.

## 1. Ringkasan

Codebase kecil dan rapi (±3.275 baris: 2.087 JS, 1.404 CSS, 97 HTML). Pemisahan tegas antara fungsi murni (mathEngine, gameFlow, spinner) dan lapisan UI (renderers, controller) adalah kekuatan utama. 32 tes otomatis lulus, 0 gagal.

Temuan: **0 CRITICAL, 2 HIGH, 5 MEDIUM, 5 LOW.**

| Severity | Jumlah |
|---|---|
| CRITICAL | 0 |
| HIGH | 2 |
| MEDIUM | 5 |
| LOW | 5 |

## 2. Stack dan alur utama

- Vanilla JavaScript ES Modules, tanpa framework, tanpa bundler, tanpa backend.
- State pusat di `js/core/gameState.js` (satu objek `state`, listener via `subscribe`).
- `gameController.js` satu-satunya pengubah state; `renderers.js` merender semua layar dari state.
- Alur: splash UNIPMA → splash game → menu → pilih level → buku teori (countdown 5 dtk) → pilih mode → arena (koin/dadu/spinner) → Polya atau kuis.
- Build web: `scripts/build-web.js` (salin ke `www/`). Build Android: `scripts/build-aab.sh` (Capacitor). Tes: `node --test`.

## 3. Temuan

### [HIGH] H1 — Soal kuis spinner "Sukar" salah secara matematis
- Lokasi: `js/core/spinner.js:39`
- Masalah: Soal "peluang wayang yang sama muncul dua kali berturut-turut" diberi kunci `1/144` dengan alasan "hanya satu pasangan yang cocok". Ini keliru: ada 12 pasangan sama (W1W1, W2W2, …, W12W12), sehingga peluangnya 12/144 = **1/12**. Kunci 1/144 hanya benar untuk "wayang tertentu muncul dua kali".
- Dampak: siswa yang menjawab benar (1/12) dinilai salah; ini cacat materi pada game edukasi.
- Saran: ubah ke `numerator: 12, answer: '1/12', reason: 'Ada 12 pasangan kembar (W1W1 … W12W12) dari 144 → 12/144 = 1/12.'`, atau ubah redaksi soal ke "wayang tertentu (misalnya Abimanyu) muncul dua kali" dan pertahankan 1/144. Sesuaikan tes `tests/spinner.test.mjs`.

### [HIGH] H2 — Hint dadu di arena menyebut n(S) = 6, padahal permainan memakai 36
- Lokasi: `js/ui/renderers.js:386`
- Masalah: hint Level 2 menulis "S = {1..6}, n(S) = 6, P(E) = 1/6", sementara seluruh permainan dadu (paket, Polya, kuis) memakai dua lemparan berpasangan dengan n(S) = 36.
- Dampak: siswa menerima dua angka ruang sampel yang bertentangan di layar yang sama.
- Saran: ubah teks hint dadu menjadi "Dua lemparan berpasangan: n(S) = 36; satu pasangan tertentu P = 1/36." Selaraskan dengan `explainDiePair`.

### [MEDIUM] M1 — Dugaan kuis dadu "Ganjil/Genap" tidak dievaluasi dan tidak nyambung dengan soal
- Lokasi: `js/ui/renderers.js:356`, `js/core/gameController.js:264`
- Masalah: pada kuis dadu, pilihan dugaan hanya "Ganjil/Genap" (dipetakan ke 'A'/'G' di state), sedangkan level spinner memakai pilihan wayang dan koin memakai Angka/Gambar. Label "Dugaan: Ganjil" lalu ditampilkan setelah dadu dilempar, tetapi hasil dadu tidak pernah dibandingkan dengan dugaan (memang "tidak dinilai"), dan satu lemparan dadu menghasilkan angka 1–6, bukan Ganjil/Genap yang intuitif untuk siswa karena dua lemparan berpasangan.
- Dampak: kebingungan konsep; komponen dugaan kehilangan makna pedagogis di Level 2.
- Saran: sederhanakan — pada Level 2 gunakan pilihan "Duga mata ≤ 3 / ≥ 4" atau hilangkan dugaan untuk dadu; atau tampilkan hasil dugaan vs aktual setelah lempar.

### [MEDIUM] M2 — Polya modal untuk spinner menampilkan "Kejadian N · W1 lalu W1" tanpa konteks pasangan
- Lokasi: `js/ui/renderers.js:431-434`
- Masalah: pada Level 3, `explainSpinnerPair` menghasilkan `outcome: "Yudhistira lalu Bima"` dan Polya menampilkannya dengan n(S) = 144. Itu benar. Tetapi kalimat langkah 4 "satu titik sampel; urutan lain tetap mungkin, tetapi bukan E" kurang tepat untuk 144 titik; sebenarnya benar secara probabilitas namun kalimat "urutan lain" menyesatkan karena 143 titik lain bukan "urutan lain" dari pasangan yang sama.
- Dampak: redaksi pembuktian membingungkan pada level tersulit.
- Saran: redaksi langkah 4 menyesuaikan n(S): "Dua belas sektor × dua belas = 144 pasangan sama mungkin; satu di antaranya adalah E."

### [MEDIUM] M3 — Kuis selesai di Level 2/3 mengembalikan ke MODE_SELECT tanpa umpan balik
- Lokasi: `js/core/gameController.js:272-283`
- Masalah: setelah soal terakhir dijawab, `quiz-next` langsung `resetSession()` + `goTo(MODE_SELECT)`. Tidak ada layar/ringkasan "kuis selesai, skor X dari 3".
- Sebenarnya: state `quizCompleted` tersimpan di localStorage dan tombol kuis tidak berubah — tidak ada indikasi bahwa tingkat sudah selesai.
- Dampak: siswa tidak tahu progres kuisnya; UX terasa terputus.
- Saran: tampilkan toast/panel ringkasan sebelum kembali ("Uji Pemahaman selesai — 3 tingkat tuntas") atau tandai tingkat selesai di layar Pilih Mode.

### [MEDIUM] M4 — `aria-label` tombol mute salah sebelum interaksi pertama
- Lokasi: `js/ui/renderers.js:420`
- Masalah: `aria-label="Bisukan suara"` selalu menampilkan "Bisukan suara" bahkan saat sudah bisu (seharusnya "Nyalakan suara"), dan `aria-pressed` sudah ada sehingga konflik semantik: satu tombol punya dua cara membaca status.
- Dampak: pembaca layar mengumumkan status ganda/kontradiktif.
- aria-pressed + aria-label tetap. Namun sebaiknya label berubah ("Bisukan suara"/"Aktifkan suara") sesuai state, atau hanya pakai aria-pressed tanpa label yang menyiratkan aksi.
- Saran: label dinamis: `aria-label="${isMuted ? 'Aktifkan suara' : 'Bisukan suara'}"`, tetap dengan `aria-pressed`.

### [LOW] L1 — Dead code: `playCoinToss` dan `isMuted` (getter) tidak terpakai
- Lokasi: `js/core/audioEngine.js:75-94` (`playCoinToss`), `js/core/audioEngine.js:12` (`isMuted`)
- Masalah: `playCoinToss` dan `playMetalPing` tidak diimpor di mana pun; `isMuted` getter juga tidak. Hanya `setMuted`, `playCoinPhase`, `playClick`, `playHover` yang dipakai.
- Saran: hapus `playCoinToss` dan `playMetalPing` (±40 baris) dan getter `isMuted` bila tidak direncanakan.

### [MEDIUM] M5 — Splash tidak bisa dilewati; tanpa opsi reduced-motion menyeluruh
- Splash 2×2000 ms berurutan (UNIPMA → game) total 4 detik wajib, tanpa tombol lewati. Untuk pengguna reduced-motion, splash tetap 4 detik.
- Saran: tombol "Lewati" setelah 1 dtk atau klik area splash untuk mempercepat.

### [LOW] L2 — `outcomeMaxFor` hanya dipakai di tes
- Lokasi: `js/core/mathEngine.js:4`
- Masalah: `outcomeMaxFor` hanya direferensikan `tests/gameFlow.test.mjs` — bukan runtime.
- Saran: pindahkan ke helpers tes atau tandai sebagai ekspor internal.

### [LOW] L3 — `logo-unipma.webp` tidak terpakai
- Lokasi: `assets/images/logo-unipma.webp`
- Masalah: hanya `logo-unipma-clean.png` yang dirujuk di `index.html` dan `constants.js`; file webp tidak digunakan.
- Saran: hapus atau tambahkan `<picture>` dengan sumber webp untuk menghemat byte.

### [LOW] L4 — `aria-live="assertive"` di `#modal-root` yang selalu kosong
- Lokasi: `index.html:66`
- Masalah: `#modal-root` dengan `aria-live="assertive"` tidak pernah diisi; polya modal dan quiz dialog di-render di dalam `[data-render]`.
- Saran: hapus elemen atau isikan secara konsisten.

### [LOW] L5 — `beforeunload` menyimpan preferensi meski tidak berubah
- Lokasi: `js/core/gameController.js:311`
- Saran: tidak masalah fungsional; bisa dihapus karena `toggle-mute` sudah menyimpan saat aksi. Menyimpan saat `beforeunload` redundan.

## 4. Hasil otomatis

- `node --test`: 32 pass, 0 fail.
- Linter: tidak ada konfigurasi linter di repo (tidak ada eslint/ruff). Tidak ada warning build.
- Pemindaian keamanan: tidak ada `eval`, `new Function`, `document.write`, atau inline script. Satu penggunaan `innerHTML` di `renderers.js:457` untuk ikon audio dari template literal statis — aman (bukan input pengguna). XSS: input kuis hanya melalui `.value` dan `textContent`, tidak pernah ke `innerHTML` — aman. Storage: `loadProgress`/`saveProgress` dibungkus try/catch dan dinormalisasi — aman.

## 5. Kesimpulan

Tidak ada kecacatan keamanan atau crash. Dua temuan HIGH adalah cacat materi/konten yang langsung terlihat siswa: kunci kuis spinner Sukar (1/144 vs 1/12) dan hint dadu (n(S)=6 vs 36). Keduanya perlu keputusan redaksi sebelum diedit, karena ada dua cara memperbaiki H1.
