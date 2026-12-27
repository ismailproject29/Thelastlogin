// Fungsi bersama + logika tiap halaman (dipilih lewat <body data-page="...">).
const SITE_URL = "https://thelastlogin-five.vercel.app";
const $ = id => document.getElementById(id);

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(label, onClick, className) {
  const b = el("button", label, className);
  b.type = "button";
  b.addEventListener("click", () => { Sound.play("click"); onClick(); });
  return b;
}
function link(label, href, className) {
  const a = el("a", label, "btn " + (className || ""));
  a.href = href;
  return a;
}

// Efek suara sederhana dengan Web Audio
const Sound = {
  muted: Store.read("tll-mute", false),
  context: null,
  notes: { click: [520], type: [1200], wrong: [180, 120], right: [523, 659, 784, 1047] },
  play(name) {
    if (this.muted) return;
    try {
      this.context = this.context || new (window.AudioContext || window.webkitAudioContext)();
      this.context.resume();
      const length = name === "type" ? 0.015 : 0.1;
      this.notes[name].forEach((freq, i) => {
        const osc = this.context.createOscillator();
        const gain = this.context.createGain();
        const t = this.context.currentTime + i * length;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.05, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + length);
        osc.connect(gain).connect(this.context.destination);
        osc.start(t);
        osc.stop(t + length);
      });
    } catch (e) {}
  },
  addButton() {
    const b = el("button", "", "mute");
    b.type = "button";
    b.setAttribute("aria-label", "Suara");
    const draw = () => { b.textContent = this.muted ? "🔇" : "🔊"; };
    b.addEventListener("click", () => { this.muted = !this.muted; Store.write("tll-mute", this.muted); draw(); this.play("click"); });
    draw();
    document.body.append(b);
  }
};

function renderLeaderboard(target) {
  const list = Store.getBoard();
  target.textContent = "";
  if (!list.length) {
    target.append(el("p", "Belum ada pemain yang menamatkan kasus di perangkat ini.", "card"));
  } else {
    const table = el("table");
    const addRow = (cells, tag) => {
      const tr = el("tr");
      cells.forEach(c => tr.append(el(tag, String(c))));
      table.append(tr);
    };
    addRow(["#", "Nama", "Skor", "Waktu"], "th");
    list.forEach((e, i) => addRow([i + 1, e.name, e.score, Timer.format(e.time)], "td"));
    target.append(table);
  }
  target.append(el("p", "Leaderboard ini hanya tersimpan di perangkatmu dan tidak tersinkron ke perangkat lain.", "muted"));
}

// ===== HALAMAN AWAL =====
function initLanding() {
  const game = Store.getGame();
  const form = $("register");
  if (game) {
    $("continue").hidden = false;
    $("continue").href = game.done === CHAPTERS.length ? "result.html" : "chapters.html";
    $("continue").textContent = (game.done === CHAPTERS.length ? "Lihat hasil " : "Lanjutkan permainan ") + "(" + game.name + ")";
    $("start").textContent = "Mulai dari awal";
  }
  const openForm = () => { form.hidden = false; form.scrollIntoView({ behavior: "smooth" }); $("nickname").focus(); };
  $("start").addEventListener("click", () => { Sound.play("click"); openForm(); });
  form.addEventListener("submit", event => {
    event.preventDefault();
    Sound.play("click");
    briefing($("nickname").value.trim() || "Investigator");
  });
  if (location.hash === "#register") openForm();
}

// Intro cerita sebelum timer dimulai
function briefing(name) {
  const lines = [
    "> 12 MARET 2045, 23:47\n> NEXORA DIGITAL\n\nAkun programmer senior ADRIAN login untuk terakhir kalinya. Puluhan file terhapus.",
    "Pesan yang ditinggalkan:\n\n\"If you're reading this, someone has already deleted the truth. Don't trust what you see. Find my last login.\"",
    "Artinya: seseorang sudah menghapus kebenaran. Jangan percaya yang kamu lihat. Temukan login terakhirku.",
    "Investigator " + name + ",\nkomputer Adrian sekarang di tanganmu.\n\nWaktu mulai berjalan saat kamu masuk."
  ];
  const main = document.querySelector("main");
  let n = 0;
  let typer;
  const enter = () => {
    clearInterval(typer);
    Store.newGame(name);
    if (!Store.getGame()) {
      main.prepend(el("p", "Penyimpanan browser diblokir. Matikan mode privat lalu coba lagi.", "card warn"));
      return;
    }
    location.href = "chapters.html";
  };
  const show = () => {
    clearInterval(typer);
    main.textContent = "";
    main.append(el("p", "BRIEFING " + (n + 1) + "/" + lines.length, "accent"));
    const box = el("div", "", "card terminal");
    main.append(box);
    let k = 0;
    typer = setInterval(() => {
      k += 2;
      box.textContent = lines[n].slice(0, k);
      if (k % 10 === 0) Sound.play("type");
      if (k >= lines[n].length) clearInterval(typer);
    }, 40);
    box.addEventListener("click", () => { clearInterval(typer); box.textContent = lines[n]; });
    const last = n === lines.length - 1;
    main.append(button(last ? "🖥️ Masuk ke komputer Adrian" : "Lanjut ▶", () => { if (last) enter(); else { n++; show(); } }));
    if (!last) main.append(button("Lewati intro", enter, "secondary"));
    scrollTo(0, 0);
  };
  show();
}

// ===== PILIH CHAPTER =====
function initChapters() {
  const game = Store.getGame();
  if (!game) return location.replace("index.html#register");
  Timer.show($("timer"), game);
  $("score").textContent = "Skor " + Scoring.calculate(game).total;
  $("progress").value = game.done;
  $("progress-text").textContent = game.done + " dari 5 chapter selesai";
  CHAPTERS.forEach((c, i) => {
    const locked = i > game.done;
    const done = i < game.done;
    const card = el("article", undefined, "card chapter" + (locked ? " locked" : ""));
    card.append(
      el("p", "CHAPTER 0" + (i + 1) + " • " + c.difficulty + " " + "●".repeat(c.level) + "○".repeat(5 - c.level), "accent"),
      el("h2", c.icon + " " + c.title),
      el("p", c.desc),
      el("p", done ? "✅ Selesai" : locked ? "🔒 Terkunci" : "🔓 Terbuka", "muted")
    );
    if (!locked) card.append(link(done ? "Lihat bukti" : "Selidiki", "game.html?chapter=" + (i + 1), done ? "secondary" : ""));
    $("list").append(card);
  });
  if (game.done === CHAPTERS.length) $("list").append(link("Lihat hasil akhir", "result.html"));
}

// ===== HASIL =====
function initResult() {
  const game = Store.getGame();
  if (!game) return location.replace("index.html");
  if (game.done < CHAPTERS.length) return location.replace("chapters.html");
  const score = Scoring.calculate(game);
  const time = Timer.elapsed(game);
  Store.addToBoard({ id: game.id, name: game.name, score: score.total, time });

  $("player").textContent = game.name;
  $("total").textContent = score.total;
  $("detail").textContent = "Chapter: " + score.base + "\nBonus waktu: +" + score.bonus + "\nHint dipakai: " + Scoring.hintsUsed(game) + " (-" + score.penalty + ")\nWaktu: " + Timer.format(time);
  $("achievements").textContent = Scoring.achievements(game).join("\n");
  $("ending").textContent = ENDING;
  initShare(game.name, score.total, time);
  renderLeaderboard($("board"));
  $("replay").addEventListener("click", () => { Store.clearGame(); location.href = "index.html#register"; });
}

function initShare(name, total, time) {
  const text = "Aku memecahkan kasus The Last Login! Skor " + total + "/1100, waktu " + Timer.format(time) + ". Bisa kalahkan aku? " + SITE_URL;
  $("whatsapp").href = "https://wa.me/?text=" + encodeURIComponent(text);

  // Kartu skor ukuran story
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  const write = (str, y, size, color) => {
    ctx.fillStyle = color;
    ctx.font = "800 " + size + "px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(str, 540, y, 960);
  };
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(0, 0, 1080, 1920);
  write("THE LAST LOGIN", 420, 104, "#fff");
  write("KASUS TERPECAHKAN", 620, 70, "#10B981");
  write(name, 900, 76, "#fff");
  write(String(total), 1200, 240, "#22D3EE");
  write("dari 1.100 poin • " + Timer.format(time), 1320, 48, "#94A3B8");
  write("Bisa kalahkan aku?", 1580, 64, "#F59E0B");
  write(SITE_URL.replace("https://", ""), 1680, 46, "#fff");

  let file = null;
  canvas.toBlob(blob => { if (blob) file = new File([blob], "skor-the-last-login.png", { type: "image/png" }); });
  const showCard = () => {
    $("card-image").src = canvas.toDataURL("image/png");
    $("card-box").hidden = false;
  };
  $("instagram").addEventListener("click", () => {
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).catch(e => { if (e.name !== "AbortError") showCard(); });
    } else showCard();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  Sound.addButton();
  const page = document.body.dataset.page;
  if (page === "landing") initLanding();
  if (page === "chapters") initChapters();
  if (page === "result") initResult();
  if (page === "leaderboard") renderLeaderboard($("board"));
});
