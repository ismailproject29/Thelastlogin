// Timer dihitung dari timestamp, jadi tidak reset saat refresh atau pindah halaman.
const Timer = {
  elapsed(game) { return (game.end || Date.now()) - game.start; },
  format(ms) {
    const s = Math.floor(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  },
  show(element, game) {
    const update = () => { element.textContent = "⏱ " + this.format(this.elapsed(game)); };
    update();
    return setInterval(update, 1000);
  }
};
