# Probify — Roadmap dan Catatan Keputusan

Dokumen ini menjaga kesinambungan pekerjaan setelah bimbingan. Tahap yang sudah selesai dibedakan dari usulan; tahap yang menyentuh konsep atau alur permainan menunggu arahan/persetujuan sebelum implementasi.

## Status serah terima 24 Desember 2026

Kode saat ini mendukung sesi penuh pada tiga arena, termasuk dadu berpasangan. Pemilik menyatakan tampilan dan flow aman. Bagian keputusan dan usulan di bawah adalah riwayat; untuk status terkini lihat [SERAH_TERIMA.md](SERAH_TERIMA.md) dan [GDD](CONCEPT_GDD.md). Tidak ada perluasan fitur yang dijanjikan.

## Sumber acuan

- Konsep permainan dan aturan saat ini: [`CONCEPT_GDD.md`](CONCEPT_GDD.md).
- Aturan produk dan batasan: [`RULES.md`](RULES.md).
- Arsitektur aplikasi: [`ARCHITECTURE.md`](ARCHITECTURE.md).
- Catatan pengerjaan aktual: [`PROGRESS.md`](PROGRESS.md).
- Spesifikasi dan rencana perubahan per fase: [`superpowers/specs/`](superpowers/specs/) dan [`superpowers/plans/`](superpowers/plans/).

Urutan acuan jika ada perbedaan: keputusan terbaru yang disetujui pengguna/pembimbing, lalu spesifikasi terbaru, GDD, aturan, kemudian catatan historis. Perbarui dokumen yang terdampak pada fase yang sama.

## Status ringkas

- Sebelum keputusan bimbingan terbaru, Level 1 sudah berjalan, Level 2 dadu satu lemparan terkunci boss, dan Level 3 hanya buku teori. Status baru setelah perubahan ini dicatat di TODO dan PROGRESS.
- Arah sekarang: semua level tanpa prasyarat; Uji Pemahaman Level 1 tetap opsional; boss AG dihapus; Level 3 memakai sistem permainan yang sama dengan Level 1 dengan roda spinner 12 wayang sebagai arena.
- Penyelesaian penuh game tetap memerlukan validasi alur, materi, dan rilis; lihat daftar pemeriksaan dan keputusan terbuka.

## Keputusan bimbingan 2026-12-12 (implementasi dan verifikasi lokal berlangsung)

- Semua level langsung dapat dimainkan tanpa prasyarat; fungsi "selesaikan soal agar level terbuka" dihapus.
- Soal boss AG dihapus dari permainan. Mode Uji Pemahaman tetap ada sebagai latihan opsional; pertanyaan tidak pernah wajib.
- Gameplay spinner Level 3: satu putaran dengan 12 wayang, mode Belajar Mandiri saja, alurnya menebak wayang sebelum diputar lalu melihat hasil dan P(E) = 1/12. Karakter/gambar wayang masih placeholder; isi awal dipilih agar mudah diganti (satu sumber data, bukan teks yang ditanam di markup).
- Batas: mode Uji Pemahaman/Belajar dengan Teman untuk spinner menunggu keputusan lanjutan dan tidak dikerjakan sekarang.

## Draft fase berikutnya

### Phase 3 — ditentukan setelah bimbingan

Tujuan, batas lingkup, kriteria penerimaan, dan materi Level 3 belum ditetapkan. Saat bimbingan, catat keputusan pembimbing pada bagian “Keputusan tertunda”. Jangan menambah gameplay Level 3 atau mengubah Level 1/2 sebelum arah fase disetujui.

Langkah kerja setelah arahan diterima:
1. Catat keputusan dan alasan pada bagian keputusan tertunda, lalu pindahkan yang sudah diputuskan ke GDD/RULES.
2. Buat atau perbarui spesifikasi ringkas yang mencakup tujuan, batas lingkup, alur, aksesibilitas, dan hal yang tidak boleh berubah.
3. Minta persetujuan atas spesifikasi sebelum implementasi.
4. Buat rencana implementasi kecil dengan file terkait dan tes penerimaan.
5. Implementasikan bertahap; jalankan tes relevan dan alur browser.
6. Perbarui `PROGRESS.md`, GDD/arsitektur bila berubah, lalu commit dan push setelah fase diverifikasi.

### Tahap validasi sebelum rilis

Usulan pekerjaan non-konseptual yang tidak mengubah aturan permainan:
- Uji alur pengguna Level 1 dari menu hingga akhir mode, termasuk Sukar dan boss benar/salah.
- Uji akses Level 2/3, pembukaan buku, guard controller, hasil dadu 1–6, serta reduced-motion.
- Periksa ponsel/desktop, keyboard/fokus, teks Bahasa Indonesia, penyimpanan progres lokal, dan konsol browser.
- Verifikasi alamat deployment yang dipakai, versi commit live, serta cache browser/CDN. Catat URL dan hasil aktual saat diketahui.
- Rapikan dokumentasi agar status “rencana”, “dikerjakan”, “terverifikasi”, dan “dirilis” tidak tercampur.

Validasi bukan izin untuk memperluas gameplay. Perbaikan bug boleh dilakukan sesuai perilaku yang telah disetujui; perubahan aturan baru kembali ke persetujuan.

### Penyelesaian game

Belum ada definisi selesai yang disetujui untuk seluruh game. Sebelum menyatakan selesai, sepakati daftar level dan mode yang benar-benar termasuk rilis, kriteria penerimaan, perangkat/browser sasaran, kebutuhan deployment, serta bukti uji. Setelah itu buat spesifikasi dan rencana khusus untuk tiap lingkup yang masih terbuka.

## Keputusan tertunda untuk bimbingan

Isi hanya setelah mendapat jawaban. Jangan menebak atau menganggap usulan sebagai persetujuan.

| Topik | Status | Keputusan / catatan bimbingan |
|---|---|---|
| Tujuan dan lingkup Phase 3 | Belum dibahas | |
| Apakah dan kapan Level 3 akan memiliki gameplay | Diputuskan 2026-12-13: Level 3 memakai sistem Level 1 penuh dengan roda spinner sebagai arena | Selesai dan diuji |
| Penghapusan prasyarat antarlevel | Diputuskan 2026-12-12: semua level langsung dimainkan; soal boss AG dihapus; Uji Pemahaman tetap ada tetapi opsional dan tidak membuka level | |
| Materi teori Level 3: cakupan, kedalaman, dan kesesuaian kurikulum | Perlu arahan | |
| Kriteria “game selesai” dan level/mode yang masuk rilis | Belum ditetapkan | |
| Alamat situs, alur auto-deploy, dan siapa yang memverifikasi rilis | Belum dikonfirmasi | |
| Uji pengguna, perangkat, atau browser yang disyaratkan pembimbing | Belum ditetapkan | |

## Checklist penutupan setiap fase

- [ ] Persetujuan ruang lingkup tercatat sebelum perubahan konsep/gameplay.
- [ ] Spesifikasi dan rencana fase ada di `docs/superpowers/`.
- [ ] Tes dan uji browser yang relevan dijalankan; bukti serta keterbatasan dicatat.
- [ ] GDD, aturan, arsitektur, dan `PROGRESS.md` diperbarui jika terdampak.
- [ ] Commit dibuat dan push ke `main` diverifikasi terhadap hash remote.
- [ ] Deployment/cache hanya dinyatakan berhasil setelah URL live dan versi aset diperiksa.
- [ ] Keputusan belum terjawab tetap tercatat di tabel, tidak diisi dengan asumsi.
