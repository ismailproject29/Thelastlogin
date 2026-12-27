// Halaman permainan (game.html?chapter=1 sampai 5).
const Game = {
  state: null,
  index: 0,

  start() {
    this.state = Store.getGame();
    if (!this.state) return location.replace("index.html#register");
    const asked = Number(new URLSearchParams(location.search).get("chapter"));
    // Chapter terkunci tidak bisa dibuka lewat URL
    if (!Number.isInteger(asked) || asked < 1 || asked > CHAPTERS.length || asked - 1 > this.state.done) {
      return location.replace("chapters.html");
    }
    this.index = asked - 1;
    Timer.show($("timer"), this.state);
    this.render();
  },

  render() {
    const chapter = CHAPTERS[this.index];
    const solved = this.index < this.state.done;
    const area = $("puzzle");
    area.textContent = "";
    $("heading").textContent = chapter.icon + " " + chapter.title;
    $("level").textContent = "CHAPTER " + (this.index + 1) + "/5 • " + chapter.difficulty;
    this.renderStatus();

    // Chapter yang sudah selesai: semua bukti tetap bisa dibaca
    if (solved) {
      $("story").textContent = "Chapter ini sudah selesai. Buktinya masih bisa kamu buka.";
      chapter.stages.forEach(stage => this.renderEvidence(area, stage));
      area.append(link("Kembali ke daftar chapter", "chapters.html"));
      return;
    }
    const stage = chapter.stages[this.state.stage];
    $("story").textContent = stage.story;
    this.renderEvidence(area, stage);
    this.renderAnswer(area, stage);
  },

  renderStatus() {
    $("score").textContent = "Skor " + Scoring.calculate(this.state).total;
    const box = $("inventory");
    box.textContent = "";
    CHAPTERS.forEach((c, i) => c.stages.forEach((s, j) => {
      if (i < this.state.done || (i === this.state.done && j < this.state.stage)) box.append(el("li", s.evidence));
    }));
    if (!box.children.length) box.append(el("li", "Belum ada bukti terkumpul."));
  },

  renderEvidence(area, stage) {
    if (stage.suspects) {
      const people = el("div", undefined, "suspects");
      stage.suspects.forEach(s => {
        const card = el("figure");
        const img = el("img");
        img.src = "assets/images/" + s.img + ".svg";
        img.alt = s.name;
        card.append(img, el("b", s.name), el("figcaption", s.role));
        people.append(card);
      });
      area.append(people);
    }
    area.append(el("p", "Ketuk file untuk membukanya", "muted"));
    const tiles = el("div", undefined, "tiles" + (stage.desktop ? " desktop" : ""));
    const viewer = el("div", undefined, "viewer");
    viewer.hidden = true;
    stage.files.forEach(file => {
      const tile = button("", () => {
        [...tiles.children].forEach(t => t.classList.toggle("active", t === tile));
        this.openFile(viewer, file);
      }, "tile");
      tile.append(el("b", file.icon), file.name);
      tiles.append(tile);
    });
    area.append(tiles, viewer);
    if (stage.desktop) area.insertBefore(el("div", "🪟 ADRIAN-PC • NEXORA DIGITAL", "taskbar"), tiles.nextSibling);
  },

  openFile(viewer, file) {
    viewer.hidden = false;
    viewer.textContent = "";
    viewer.append(el("b", file.icon + " " + file.name));
    if (file.image) {
      const img = el("img");
      img.src = file.image;
      img.alt = file.alt;
      viewer.append(img);
    } else if (file.widget === "calendar") this.calendar(viewer);
    else if (file.widget === "letters") this.letters(viewer);
    else viewer.append(el("pre", file.text));
  },

  calendar(viewer) {
    const events = { 3: "Laporan bulanan", 10: "Deadline audit server", 14: "Setahun Nala! Hari aku menemukannya di halte", 20: "Deadline rilis aplikasi", 27: "Bayar kos" };
    viewer.append(el("h3", "MARET 2045"));
    const grid = el("div", undefined, "calendar");
    ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].forEach(d => grid.append(el("b", d)));
    for (let i = 0; i < new Date(2045, 2, 1).getDay(); i++) grid.append(el("span"));
    for (let d = 1; d <= 31; d++) grid.append(el("span", String(d), d === 14 ? "circled" : events[d] ? "marked" : ""));
    viewer.append(grid);
    Object.entries(events).forEach(([d, t]) => viewer.append(el("p", d + " Mar • " + t)));
    viewer.append(el("p", "Catatan lain: 02 Jan ulang tahun Adrian"));
  },

  letters(viewer) {
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    viewer.append(el("p", "Atas = huruf sandi, bawah = huruf asli"));
    const grid = el("div", undefined, "letters");
    [...abc].forEach((c, i) => {
      const cell = el("div", c);
      cell.append(el("span", abc[(i + 23) % 26]));
      grid.append(cell);
    });
    viewer.append(grid);
  },

  renderAnswer(area, stage) {
    const form = el("form");
    const label = el("label", stage.question);
    const input = el("input");
    input.id = "answer";
    input.autocomplete = "off";
    label.htmlFor = input.id;
    const submit = el("button", "Kirim jawaban");
    const message = el("p", "", "message");
    message.setAttribute("role", "status");
    form.append(label, input, submit, message);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const answer = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (!stage.answers.includes(answer)) {
        message.textContent = answer ? "✖ Akses ditolak. Periksa lagi buktinya." : "Ketik jawaban dulu.";
        input.classList.remove("shake");
        void input.offsetWidth;
        input.classList.add("shake");
        Sound.play("wrong");
        return;
      }
      this.solve(stage);
    });

    const hintList = el("div");
    const hintButton = button("", () => {
      const key = this.index + "-" + this.state.stage;
      const shown = this.state.hints[key] || 0;
      if (Scoring.hintsUsed(this.state) >= MAX_HINTS || shown >= stage.hints.length) return;
      this.state.hints[key] = shown + 1;
      Store.saveGame(this.state);
      drawHints();
      this.renderStatus();
    }, "secondary");
    const drawHints = () => {
      const shown = this.state.hints[this.index + "-" + this.state.stage] || 0;
      const left = MAX_HINTS - Scoring.hintsUsed(this.state);
      hintList.textContent = "";
      stage.hints.slice(0, shown).forEach((h, i) => hintList.append(el("p", "Hint " + (i + 1) + ": " + h, "hint")));
      hintButton.textContent = left > 0 ? "Minta hint (-25) • sisa " + left + " untuk seluruh game" : "Jatah hint habis";
      hintButton.disabled = left <= 0 || shown >= stage.hints.length;
    };
    drawHints();
    area.append(form, hintButton, hintList);
  },

  solve(stage) {
    // Cegah jawaban ganda (misalnya dari tab lain)
    const latest = Store.getGame();
    if (!latest || latest.done !== this.state.done || latest.stage !== this.state.stage) return location.reload();
    const chapter = CHAPTERS[this.index];
    let finished = false;
    this.state.stage++;
    if (this.state.stage >= chapter.stages.length) {
      this.state.stage = 0;
      this.state.done++;
      finished = true;
      if (this.state.done === CHAPTERS.length) this.state.end = Date.now();
    }
    Store.saveGame(this.state);
    Sound.play("right");
    this.renderStatus();
    const area = $("puzzle");
    area.textContent = "";
    area.append(el("div", "TERPECAHKAN", "stamp"), el("p", stage.reveal, "card"));
    if (!finished) area.append(button("Lanjut ke bagian berikutnya", () => this.render()));
    else if (this.state.done === CHAPTERS.length) area.append(link("Buka pesan terakhir Adrian", "result.html"));
    else area.append(link("Lanjut ke Chapter " + (this.state.done + 1), "game.html?chapter=" + (this.state.done + 1)));
    scrollTo(0, 0);
  }
};
document.addEventListener("DOMContentLoaded", () => Game.start());
