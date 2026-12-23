# Analisis Bug: Kembali dari Game 3 Masuk Game Koin

## Status terkini — 24 Desember 2026

Perbaikan Opsi A sudah terlihat pada handler quiz-next: level disimpan sebelum reset dan dipulihkan sesudahnya. Catatan reproduksi dan rencana di bawah bersifat historis; pengujian ulang independen belum dilakukan.

## Ringkasan
Saat menyelesaikan semua kuis di game 3 (spinner/wayang) lalu menekan tombol kembali ke mode, mode select menunjukkan **LEVEL 1** (koin), bukan LEVEL 3. Klik "Pilih Mode" tombol mode mana pun kemudian langsung memulai game koin, bukan spinner.

## Penyebab
`js/core/gameController.js:272–277`, handler `quiz-next`:

```js
if (action === 'quiz-next') {
  document.getElementById('quiz-dialog').close();
  const questions = quizQuestionsFor(getState().session.activeLevel);
  const next = Object.keys(questions).find(
    (level) => !getState().progress.quizCompleted.includes(level));
  if (!next) {
    resetSession();
    updateSession((s) => ({ ...s, activeLevel: 1 }));  // <-- BUG: paksa level 1 (koin)
    return goTo(SCREEN.MODE_SELECT, 'back');
  }
  return updateSession((s) => ({ ...s, quizLevel: next, quizFeedback: null, guess: null, results: [], phase: 'guess' }));
}
```

Saat semua tingkat kuis (`mudah`, `normal`, `sukar`) selesai, `next` adalah `undefined`, maka `activeLevel` direset paksa ke `1` (Level 1 = koin). Level asli yang selesai kuis hilang.

## Validasi Lokal (sudah direproduksi)
- Masuk Level 3 → Mode Quiz → jawab semua 3 soal dengan benar (`1/12`, `5/12`, `1/144`) → `quiz-next` terakhir.
- Hasil: layar "Pilih Mode" menampilkan **LEVEL 1**, "Buku Teori Koin", hitungan kejadian 1–3 (batas koin).
- Asalkan: klik go-back dari arena Level 3 (belum kuis) tetap LEVEL 3 — tidak ada bug pada path itu.

## Risiko Sejenis
Level 2 (dadu) dan Level 1 (koin) juga melalui handler `quiz-next` yang sama — bugnya juga akan muncul saat menyelesaikan semua kuis di level tersebut (direset ke koin walau selesai di level lain).

## Perencanaan Perbaikan (workflow baru — belum diimplementasikan)

### Opsi A (minimal): pertahankan level yang baru selesai kuis
Ganti `activeLevel: 1` dengan `getState().session.activeLevel` (level yang baru selesai kuis). Mode select akan tetap menunjukkan level asli, dan klik mode akan memulai permainan di level yang sama.

```js
if (!next) {
  const finishedLevel = getState().session.activeLevel;
  resetSession();
  updateSession((s) => ({ ...s, activeLevel: finishedLevel }));
  return goTo(SCREEN.MODE_SELECT, 'back');
}
```

### Opsi B (UX lebih baik): pindahkan ke level select setelah kuis habis
Setelah semua kuis level selesai, alihkan ke `SCREEN.LEVEL_SELECT` dengan pesan "Semua kuis selesai", biarkan user pilih level lain. Menghindari kebingungan mode select dengan level yang sebenarnya sudah tidak relevan.

Rekomendasi: **Opsi A** dulu (perbaikan minimal, tidak mengubah alur). Opsi B dapat dipertimbangkan jika user menginginkan pindah layar setelah kuis habis.

## Tes yang Harus Lulus Setelah Perbaikan
1. `node --test tests/*.test.mjs` → 32/32 lulus.
2. Reproduksi manual: Level 3 quiz → selesaikan semua → mode select harus tetap **LEVEL 3**, "Buku Teori Spinner", hitungan 1–3.
3. Klik mode (solo/friends/contest/quiz) setelah kuis habis → harus membuka arena spinner (Level 3), bukan koin.
4. Sama untuk Level 2 (dadu) dan Level 1 (koin): setelah kuis habis, mode select tetap menunjukkan level asli.

## Catatan Kontribusi / Kredit
Tidak ada perubahan identitas Founder. Programmer tetap Ahmad Dany Fathin Nawwaf A.md. 2605101063L; Founder Alfina Pristya Rahmawati 2302110027.
