# Probify — Guardrails Pengembangan

1. Utamakan rancangan disetujui di `docs/superpowers/specs/2026-12-01-probify-peluang-berjenjang-design.md`. Perubahan identitas level, aturan unlock, atau materi harus memperbarui GDD dan mendapat peninjauan.
2. Jangan menambah RPG, monster, damage, leaderboard, akun, backend, framework, bundler, atau monetisasi tanpa persetujuan.
3. Semua ruang sampel, pecahan, persentase, penilaian jawaban, dan hasil pertandingan berada dalam fungsi pure di `js/core/mathEngine.js`/`gameFlow.js`, bukan dihitung dari DOM. Acak dapat diinjeksikan untuk tes. Koin/dadu hasilnya dipilih sebelum animasi.
4. Satu GameState pusat; transisi fase tervalidasi. `AG` dan `GA` berbeda. Mode belajar n maksimal lima paket, Polya hanya sesudah semua paket selesai. Kompetisi tidak memakai Polya; dua seri dengan target sama memicu target baru.
5. Hanya jawaban boss benar membuka Level 2; kesalahan Uji Sukar tetap menuntaskan Level 1. Jangan buka Level 3 sampai gameplay dan penyelesaian Level 2 disepakati.
6. Gunakan Bahasa Indonesia, notasi Angka (A), Gambar (G), kejadian E, `P(E)=n(E)/n(S)`. Jelaskan `n(S)=2` untuk satu lemparan, `n(E)=1` untuk hasil tunggal; jangan menyebut dua sisi sebagai `n(E)=2` untuk Angka.
7. Pertahankan palet Dark & Gold melalui token `css/theme.css`; pastikan kontras, fokus, ukuran target sentuh, mobile, reduced-motion, audio mute, dan label pembaca layar. Audio Web Audio API prosedural; tanpa berkas audio eksternal.
8. Jangan mengubah aset pengguna tanpa instruksi. Dokumentasikan kontrak yang berubah dan verifikasi tes domain, browser, serta kasus tepi.