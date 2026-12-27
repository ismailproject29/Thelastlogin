// Semua baca/tulis LocalStorage ada di sini.
const Store = {
  GAME: "tll-game",
  BOARD: "tll-leaderboard",
  read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (e) {
      return fallback; // data rusak atau storage diblokir
    }
  },
  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  },
  // Data permainan yang sedang berjalan
  getGame() {
    const g = this.read(this.GAME, null);
    return g && typeof g.done === "number" && g.hints ? g : null;
  },
  saveGame(game) { return this.write(this.GAME, game); },
  newGame(name) {
    const game = { id: Date.now(), name, start: Date.now(), end: 0, done: 0, stage: 0, hints: {} };
    this.saveGame(game);
    return game;
  },
  clearGame() {
    try { localStorage.removeItem(this.GAME); } catch (e) {}
  },
  // Leaderboard lokal: skor tertinggi dulu, lalu waktu tercepat
  getBoard() {
    const list = this.read(this.BOARD, []);
    return Array.isArray(list) ? list : [];
  },
  addToBoard(entry) {
    const list = this.getBoard().filter(e => e.id !== entry.id);
    list.push(entry);
    list.sort((a, b) => b.score - a.score || a.time - b.time);
    this.write(this.BOARD, list.slice(0, 20));
  }
};
