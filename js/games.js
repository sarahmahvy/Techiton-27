/* ==========================================================================
   SET 1 GAMES:
   1. Bug Squasher Arena (30s Reflex Game)
   2. Tech Stack Memory Matrix (4x4 3D Flip Memory Game)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initGameTabs();
  initBugSquasher();
  initMemoryMatrix();
});

function initGameTabs() {
  const tabs = document.querySelectorAll(".game-tab");
  const panels = document.querySelectorAll(".game-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`game-${tab.dataset.game}`).classList.add("active");
    });
  });
}

function initBugSquasher() {
  const BEST_KEY = "t27_s1_bug_best";
  const grid = document.getElementById("bugGrid");
  const scoreEl = document.getElementById("bsScore");
  const timeEl = document.getElementById("bsTime");
  const bestEl = document.getElementById("bsBest");
  const statusEl = document.getElementById("bsStatus");
  const startBtn = document.getElementById("bsStartBtn");
  const resetBtn = document.getElementById("bsResetBtn");
  if (!grid) return;

  let cells = [], score = 0, timeLeft = 30, running = false, cdTimer = null, spTimer = null;
  let best = Number(localStorage.getItem(BEST_KEY) || 0);
  bestEl.textContent = best;

  for (let i = 0; i < 16; i++) {
    const c = document.createElement("button");
    c.type = "button"; c.className = "bug-cell"; c.dataset.state = "empty";
    c.addEventListener("click", () => {
      if (!running || c.dataset.state === "empty") return;
      if (c.dataset.state === "bug") { score += 10; statusEl.textContent = "+10 pts — Bug squashed!"; }
      else if (c.dataset.state === "gold") { score += 25; statusEl.textContent = "+25 pts — Gold Patch deployed!"; }
      else { score = Math.max(0, score - 15); statusEl.textContent = "-15 pts — Avoid clean code!"; }
      scoreEl.textContent = score;
      c.textContent = ""; c.dataset.state = "empty"; c.className = "bug-cell";
    });
    grid.appendChild(c); cells.push(c);
  }

  function clear() { cells.forEach((c) => { c.textContent = ""; c.dataset.state = "empty"; c.className = "bug-cell"; }); }
  function spawn() {
    if (!running) return;
    clear();
    const n = Math.random() > 0.5 ? 2 : 1;
    const used = new Set();
    for (let i = 0; i < n; i++) {
      let idx; do { idx = Math.floor(Math.random() * 16); } while (used.has(idx));
      used.add(idx);
      const r = Math.random(), c = cells[idx];
      if (r < 0.62) { c.dataset.state = "bug"; c.textContent = "🐞"; c.classList.add("active-bug"); }
      else if (r < 0.84) { c.dataset.state = "gold"; c.textContent = "⚡"; c.classList.add("active-gold"); }
      else { c.dataset.state = "clean"; c.textContent = "✅"; c.classList.add("active-clean"); }
    }
  }
  function finish() {
    running = false; clearInterval(cdTimer); clearInterval(spTimer); clear(); startBtn.disabled = false;
    if (score > best) { best = score; localStorage.setItem(BEST_KEY, String(best)); bestEl.textContent = best; statusEl.textContent = `🏆 New Record: ${score} pts!`; }
    else statusEl.textContent = `Sprint Over! Final Score: ${score} pts.`;
  }

  startBtn.addEventListener("click", () => {
    if (running) return;
    score = 0; timeLeft = 30; running = true; scoreEl.textContent = "0"; timeEl.textContent = "30s";
    statusEl.textContent = "Live production! Squash bugs fast!"; startBtn.disabled = true;
    spawn(); spTimer = setInterval(spawn, 800);
    cdTimer = setInterval(() => { timeLeft--; timeEl.textContent = `${timeLeft}s`; if (timeLeft <= 0) finish(); }, 1000);
  });
  resetBtn.addEventListener("click", () => {
    running = false; clearInterval(cdTimer); clearInterval(spTimer); clear();
    score = 0; timeLeft = 30; scoreEl.textContent = "0"; timeEl.textContent = "30s";
    statusEl.textContent = "Ready? Click Start Sprint!"; startBtn.disabled = false;
  });
}

function initMemoryMatrix() {
  const BEST_KEY = "t27_s1_mem_best";
  const grid = document.getElementById("memoryGrid");
  const movesEl = document.getElementById("mmMoves");
  const matchesEl = document.getElementById("mmMatches");
  const bestEl = document.getElementById("mmBest");
  const statusEl = document.getElementById("mmStatus");
  const restartBtn = document.getElementById("mmRestartBtn");
  if (!grid) return;

  const PAIRS = [
    { id: "ai", e: "🤖", l: "AI" }, { id: "cl", e: "☁️", l: "CLOUD" },
    { id: "cy", e: "🔐", l: "CYBER" }, { id: "wb", e: "🌐", l: "WEB" },
    { id: "rb", e: "🦾", l: "ROBOT" }, { id: "dt", e: "📊", l: "DATA" },
    { id: "io", e: "💾", l: "IOT" }, { id: "cd", e: "⚡", l: "CODE" }
  ];
  let flipped = [], lock = false, moves = 0, matches = 0;
  let best = Number(localStorage.getItem(BEST_KEY) || 0);
  if (best) bestEl.textContent = best;

  function setup() {
    grid.innerHTML = ""; flipped = []; lock = false; moves = 0; matches = 0;
    movesEl.textContent = "0"; matchesEl.textContent = "0 / 8";
    statusEl.textContent = "Flip any two server nodes to find matching pairs.";
    const deck = [...PAIRS, ...PAIRS].sort(() => Math.random() - 0.5);
    deck.forEach((item) => {
      const card = document.createElement("div");
      card.className = "mem-card"; card.dataset.id = item.id;
      card.innerHTML = `<div class="mem-inner"><div class="mem-front">T'27</div><div class="mem-back"><span class="mem-emoji">${item.e}</span><span class="mem-label">${item.l}</span></div></div>`;
      card.addEventListener("click", () => {
        if (lock || card.classList.contains("flipped") || card.classList.contains("matched")) return;
        card.classList.add("flipped"); flipped.push(card);
        if (flipped.length === 2) {
          moves++; movesEl.textContent = moves;
          const [a, b] = flipped;
          if (a.dataset.id === b.dataset.id) {
            a.classList.add("matched"); b.classList.add("matched"); flipped = []; matches++;
            matchesEl.textContent = `${matches} / 8`; statusEl.textContent = "✔ Pair synced!";
            if (matches === 8) {
              if (!best || moves < best) { best = moves; localStorage.setItem(BEST_KEY, String(best)); bestEl.textContent = best; statusEl.textContent = `🏆 Solved in ${moves} moves — New Best!`; }
              else statusEl.textContent = `🎉 Solved in ${moves} moves!`;
            }
          } else {
            lock = true; statusEl.textContent = "Mismatch — resetting...";
            setTimeout(() => { a.classList.remove("flipped"); b.classList.remove("flipped"); flipped = []; lock = false; }, 700);
          }
        }
      });
      grid.appendChild(card);
    });
  }
  restartBtn.addEventListener("click", setup);
  setup();
}
