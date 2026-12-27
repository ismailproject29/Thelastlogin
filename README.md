# The Last Login

Game escape room digital (HTML, CSS, JavaScript murni). Data disimpan di LocalStorage.

## Struktur
- `index.html` halaman awal + daftar nickname
- `chapters.html` pilih chapter
- `game.html` halaman permainan
- `result.html` ending, skor, leaderboard
- `leaderboard.html` leaderboard lokal
- `js/puzzles.js` cerita, teka-teki, jawaban (ubah di sini)
- `js/scoring.js` aturan skor, `js/timer.js` waktu, `js/storage.js` penyimpanan
- `js/game-engine.js` jalannya permainan, `js/main.js` halaman lain

## Upload ke GitHub
Buka repo > Add file > Upload files > seret SEMUA isi folder ini (termasuk folder css, js, assets) > Commit changes.

## Deploy ke Vercel
Vercel > Add New > Project > pilih repo > Framework Preset: Other > Deploy.
Kalau repo sudah terhubung, setiap commit otomatis ter-deploy.

## Batasan
Jawaban terlihat di kode, dan skor bisa diubah lewat browser karena tidak ada server.
