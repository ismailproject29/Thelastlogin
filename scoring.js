// Aturan skor. Ubah angka di sini kalau mau menyesuaikan.
const MAX_HINTS = 3;      // per permainan
const HINT_PENALTY = 25;
const Scoring = {
  hintsUsed(game) { return Object.values(game.hints).reduce((a, b) => a + b, 0); },
  // Bonus +100 jika <= 15 menit, turun bertahap sampai 0 di menit ke-30
  timeBonus(ms) {
    return Math.round(100 * Math.min(1, Math.max(0, (30 - ms / 60000) / 15)));
  },
  calculate(game) {
    const base = CHAPTERS.slice(0, game.done).reduce((sum, c) => sum + c.points, 0);
    const bonus = game.done === CHAPTERS.length ? this.timeBonus(Timer.elapsed(game)) : 0;
    const penalty = this.hintsUsed(game) * HINT_PENALTY;
    return { base, bonus, penalty, total: Math.max(0, base + bonus - penalty) };
  },
  achievements(game) {
    const list = [];
    if (game.done === CHAPTERS.length) {
      const ms = Timer.elapsed(game);
      list.push("🏆 Master Detective");
      if (this.hintsUsed(game) === 0) list.push("🧠 No Hint Needed");
      if (ms < 15 * 60000) list.push("⚡ Speed Runner");
      if (this.calculate(game).total === 1100) list.push("💎 Perfect Investigation");
    }
    return list;
  }
};
