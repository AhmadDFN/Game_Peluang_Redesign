# Desain Room Level dan Animasi Dadu

## Tujuan
Semua level dapat dimasuki untuk membaca materi. Bermain tetap mengikuti progres: Level 1 mempertahankan alur Sukar lalu boss; Level 2 hanya animasi lempar dadu; Level 3 hanya buku, tanpa permainan.

## Keputusan
- Level 1: alur dan prasyarat tidak berubah.
- Level 2: room dapat dibuka sebelum boss untuk membaca buku dadu. Tombol bermain/lempar hanya aktif setelah `bossPassed`. Boss tetap ditantang sesudah Uji Sukar; jawaban benar membuka Level 2 dan mengantar ke room-nya.
- Level 3: dapat memasuki room dan buku teori spinner. Tidak ada aksi permainan/lempar dalam kondisi apa pun. Belum membangun gameplay atau progres unlock Level 3.
- Dadu: tetap satu animasi lempar dan hasil 1–6; visual ditingkatkan memakai kubus CSS 3D enam sisi tanpa dependensi. Animasi harus berakhir pada sisi sesuai hasil acak yang telah dipilih, menjaga reduced-motion dan menghormati batasan Level 2.

## Batasan
Tidak menambah kuis, kompetisi, penilaian, atau pembuktian Polya Level 2/3. Jangan melemahkan validasi state/controller demi tombol UI.

## Syarat berhasil
- Room Level 2 dan Level 3 selalu dapat dimasuki untuk materi.
- Jalur bermain Level 2 terkunci hingga boss lulus; Level 3 tidak pernah memiliki jalur bermain.
- Alur Level 1 dan aturan probabilitas tidak berubah.
- Kubus dadu menunjukkan hasil yang sama dengan `dieResult` setelah animasi; aksesibilitas dan reduced motion tetap benar.
