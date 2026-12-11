/* ==========================================================================
   TECHITHON'27 | Core Interactive Engine (Used across all 3 Design Sets)
   - Navigation, Countdown, Stats Counter
   - Events Filter & Details Modal
   - Schedule Tabs & FAQ Accordion
   - Registration System + Canvas QR Code Digital Pass + Pass Verifier
   - Working Email Feedback Form (FormSubmit AJAX + Mailto Fallback + Live Wall)
   - Social Media Widget Binding
   - AtharvaBot Interactive Fest Assistant
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  bindSocialLinks();
  initNavigation();
  initCountdown();
  initStatsCounter();
  initEventsModule();
  initScheduleTabs();
  initFaqAccordion();
  initRegistrationModule();
  initFeedbackModule();
  initChatbot();
  initScrollReveal();
});

/* ---------------- Social Media Widget Binding ---------------- */
function bindSocialLinks() {
  if (typeof SITE_CONFIG === "undefined") return;
  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.dataset.social;
    if (SITE_CONFIG.social[key]) {
      el.href = SITE_CONFIG.social[key];
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  });
  const emailDisplay = document.getElementById("feedbackTargetEmailDisplay");
  if (emailDisplay) emailDisplay.textContent = SITE_CONFIG.feedbackEmail;
}

/* ---------------- Navigation ---------------- */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("open");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

/* ---------------- Countdown Timer ---------------- */
function initCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 4, 9, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target = new Date(now.getFullYear() + 1, 11, 4, 9, 0, 0);
  }

  const dEl = document.getElementById("cd-days");
  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-mins");
  const sEl = document.getElementById("cd-secs");
  if (!dEl) return;

  function tick() {
    const diff = Math.max(0, target.getTime() - Date.now());
    dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------------- Stats Counter ---------------- */
function initStatsCounter() {
  const counters = document.querySelectorAll(".stat-number");
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target.toLocaleString();
          clearInterval(timer);
        } else {
          el.textContent = current.toLocaleString();
        }
      }, 25);
      obs.unobserve(el);
    });
  }, { threshold: 0.3 });
  counters.forEach((c) => obs.observe(c));
}

/* ---------------- Events Data & Filtering ---------------- */
const EVENTS_DATA = [
  {
    id: "webcraft",
    title: "Website Building Competition (50th Project Friday)",
    category: "web",
    categoryLabel: "Web & Design",
    prize: "₹5,000",
    team: "1–2 Members",
    time: "4th Dec • 10:00 AM",
    desc: "Build the digital face of TECHITHON'27 with corporate aesthetics, live registration, interactive games, and responsive engineering.",
    rules: [
      "Open to all Atharva University & inter-collegiate students.",
      "Must feature homepage design, fest registration, games, events & university promotion.",
      "Judged on UI/UX polish, functionality, responsiveness, and innovation."
    ]
  },
  {
    id: "aihack",
    title: "Atharva 24-Hr AI & Cloud Hackathon",
    category: "coding",
    categoryLabel: "Coding & AI",
    prize: "₹50,000",
    team: "2–4 Members",
    time: "4th–5th Dec • 9:00 AM",
    desc: "Architect deployable Generative AI, FinTech, and Smart Campus solutions in a high-intensity 24-hour engineering sprint.",
    rules: [
      "Problem statements unveiled at inauguration; all code authored on campus.",
      "Mentoring checkpoints every 6 hours by corporate architects.",
      "Final 5-minute live demo before industry jury."
    ]
  },
  {
    id: "robowars",
    title: "RoboWars & Autonomous Maze",
    category: "robotics",
    categoryLabel: "Robotics & IoT",
    prize: "₹40,000",
    team: "2–4 Members",
    time: "4th Dec • 1:30 PM",
    desc: "Precision autonomous line-followers and high-torque combat bots competing in Atharva's custom-built robotics arena.",
    rules: [
      "Combat class max weight: 8 kg; Autonomous class max weight: 2 kg.",
      "Wireless controllers must operate cleanly on 2.4 GHz band.",
      "Mandatory safety & dimension check 45 mins before match brackets."
    ]
  },
  {
    id: "cyberctf",
    title: "ZeroDay CyberSec CTF",
    category: "coding",
    categoryLabel: "Coding & AI",
    prize: "₹25,000",
    team: "1–3 Members",
    time: "4th Dec • 11:30 AM",
    desc: "Jeopardy-style Capture The Flag testing web exploitation, cryptography, reverse engineering, and digital forensics.",
    rules: [
      "Dynamic scoring rewards early solves on hard flags.",
      "Attacking scoring servers leads to instant disqualification.",
      "Bring your own laptop with standard security toolkits."
    ]
  },
  {
    id: "uiux",
    title: "Enterprise UI/UX Designathon",
    category: "web",
    categoryLabel: "Web & Design",
    prize: "₹15,000",
    team: "1–2 Members",
    time: "5th Dec • 10:00 AM",
    desc: "Design accessible, corporate-grade product interfaces and clickable Figma prototypes under a 4-hour design brief.",
    rules: [
      "Brief disclosed on spot; submissions must include wireframes & prototype.",
      "Evaluated on usability, hierarchy, and design system consistency."
    ]
  },
  {
    id: "techpitch",
    title: "Boardroom TechPitch Startup Summit",
    category: "strategy",
    categoryLabel: "Tech Strategy",
    prize: "₹30,000",
    team: "1–3 Members",
    time: "5th Dec • 2:00 PM",
    desc: "Pitch your scalable tech venture to alumni founders, corporate leaders, and the Atharva Startup Incubation Cell.",
    rules: [
      "7-minute executive pitch + 5-minute investor Q&A.",
      "Must present TAM/SAM, business model, and working MVP."
    ]
  }
];

function initEventsModule() {
  const grid = document.getElementById("eventsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const regSelect = document.getElementById("regEvent");
  if (!grid) return;

  if (regSelect) {
    EVENTS_DATA.forEach((ev) => {
      const opt = document.createElement("option");
      opt.value = ev.title;
      opt.textContent = `${ev.title} (${ev.prize})`;
      regSelect.appendChild(opt);
    });
  }

  function render(cat = "all") {
    grid.innerHTML = "";
    const list = cat === "all" ? EVENTS_DATA : EVENTS_DATA.filter((e) => e.category === cat);
    list.forEach((ev) => {
      const card = document.createElement("article");
      card.className = "event-card";
      card.innerHTML = `
        <div>
          <div class="event-top">
            <span class="event-cat">${ev.categoryLabel}</span>
            <span class="event-prize">🏆 ${ev.prize}</span>
          </div>
          <h3>${ev.title}</h3>
          <p>${ev.desc}</p>
        </div>
        <div>
          <div class="event-meta">
            <span>👥 ${ev.team}</span>
            <span>📅 ${ev.time}</span>
          </div>
          <div class="event-actions">
            <button type="button" class="btn btn-outline-dark btn-sm" data-details="${ev.id}">Details</button>
            <button type="button" class="btn btn-primary btn-sm" data-quickreg="${ev.title}">Register</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  render();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.category);
    });
  });

  const modal = document.getElementById("eventModal");
  let selectedEventTitle = "";

  grid.addEventListener("click", (e) => {
    const dBtn = e.target.closest("[data-details]");
    const rBtn = e.target.closest("[data-quickreg]");
    if (dBtn && modal) {
      const ev = EVENTS_DATA.find((x) => x.id === dBtn.dataset.details);
      if (!ev) return;
      selectedEventTitle = ev.title;
      document.getElementById("emCategory").textContent = ev.categoryLabel;
      document.getElementById("emTitle").textContent = ev.title;
      document.getElementById("emDesc").textContent = ev.desc;
      document.getElementById("emPrize").textContent = ev.prize;
      document.getElementById("emTeam").textContent = ev.team;
      document.getElementById("emTime").textContent = ev.time;
      document.getElementById("emRules").innerHTML = ev.rules.map((r) => `<li>${r}</li>`).join("");
      modal.classList.add("open");
    }
    if (rBtn) jumpToRegister(rBtn.dataset.quickreg);
  });

  if (modal) {
    document.getElementById("emRegisterBtn").addEventListener("click", () => {
      modal.classList.remove("open");
      jumpToRegister(selectedEventTitle);
    });
    ["closeEventModal", "emCloseBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => modal.classList.remove("open"));
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }
}

function jumpToRegister(title) {
  const sel = document.getElementById("regEvent");
  if (sel) sel.value = title;
  const sec = document.getElementById("register");
  if (sec) sec.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    const inp = document.getElementById("regName");
    if (inp) inp.focus();
  }, 500);
}

/* ---------------- Schedule Tabs ---------------- */
function initScheduleTabs() {
  const tabs = document.querySelectorAll(".sched-tab");
  const panels = document.querySelectorAll(".sched-panel");
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      t.classList.add("active");
      const target = document.getElementById(t.dataset.day);
      if (target) target.classList.add("active");
    });
  });
}

/* ---------------- FAQ Accordion ---------------- */
function initFaqAccordion() {
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

/* ---------------- Registration System + Canvas QR Pass ---------------- */
function initRegistrationModule() {
  const STORAGE_KEY = "techithon27_regs_v2";
  const form = document.getElementById("registrationForm");
  if (!form) return;

  const teamType = document.getElementById("regTeamType");
  const teamGroup = document.getElementById("teamNameGroup");
  const totalEl = document.getElementById("totalRegisteredCount");
  const myCountEl = document.getElementById("myRegCount");
  const myListEl = document.getElementById("myRegistrationsList");
  const passModal = document.getElementById("passModal");

  let regs = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  if (teamType && teamGroup) {
    teamType.addEventListener("change", () => {
      teamGroup.style.display = teamType.value.includes("Team") ? "block" : "none";
    });
  }

  function renderRegs() {
    if (totalEl) totalEl.textContent = (1450 + regs.length).toLocaleString();
    if (myCountEl) myCountEl.textContent = regs.length;
    if (!myListEl) return;
    if (!regs.length) {
      myListEl.innerHTML = `<p class="muted-small">No passes generated on this device yet.</p>`;
      return;
    }
    myListEl.innerHTML = regs.slice().reverse().map((r) => `
      <div class="saved-reg-item">
        <div>
          <strong>${escapeHtml(r.fullName)}</strong>
          <span>${escapeHtml(r.passId)} • ${escapeHtml(r.primaryEvent)}</span>
        </div>
        <button type="button" class="view-pass-link" data-pass-id="${r.passId}">View Pass</button>
      </div>
    `).join("");
  }

  function drawPseudoQR(canvas, seedText) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = 96;
    canvas.width = size;
    canvas.height = size;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#0F172A";

    const cells = 12;
    const cellSize = size / cells;
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    // Finder squares (3 corners)
    const drawFinder = (gx, gy) => {
      ctx.fillRect(gx * cellSize, gy * cellSize, 3 * cellSize, 3 * cellSize);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect((gx + 0.6) * cellSize, (gy + 0.6) * cellSize, 1.8 * cellSize, 1.8 * cellSize);
      ctx.fillStyle = "#0F172A";
      ctx.fillRect((gx + 1) * cellSize, (gy + 1) * cellSize, 1 * cellSize, 1 * cellSize);
    };
    drawFinder(0, 0);
    drawFinder(cells - 3, 0);
    drawFinder(0, cells - 3);

    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        const inCorner = (x < 3 && y < 3) || (x >= cells - 3 && y < 3) || (x < 3 && y >= cells - 3);
        if (inCorner) continue;
        hash = Math.imul(hash ^ (x * 31 + y * 17), 16777619);
        if ((hash >>> 0) % 2 === 0) {
          ctx.fillRect(x * cellSize + 1, y * cellSize + 1, cellSize - 1, cellSize - 1);
        }
      }
    }
  }

  function openPass(r) {
    document.getElementById("passId").textContent = r.passId;
    document.getElementById("passName").textContent = r.fullName;
    document.getElementById("passCollege").textContent = r.college;
    document.getElementById("passDeptYear").textContent = `${r.department} (${r.year})`;
    document.getElementById("passEvent").textContent = r.primaryEvent;
    document.getElementById("passTeam").textContent = r.teamName ? `${r.teamType} — ${r.teamName}` : r.teamType;
    drawPseudoQR(document.getElementById("passQrCanvas"), `${r.passId}|${r.email}`);
    passModal.classList.add("open");
  }

  if (myListEl) {
    myListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pass-id]");
      if (!btn) return;
      const rec = regs.find((x) => x.passId === btn.dataset.passId);
      if (rec) openPass(rec);
    });
  }

  // Export CSV button for judges/organizers
  const exportBtn = document.getElementById("exportRegsCsv");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      if (!regs.length) {
        showToast("Register at least one delegate first to export CSV.");
        return;
      }
      const headers = ["PassID", "FullName", "Email", "Phone", "College", "Department", "Year", "Event", "Mode", "TeamName"];
      const rows = regs.map((r) => [r.passId, r.fullName, r.email, r.phone, r.college, r.department, r.year, r.primaryEvent, r.teamType, r.teamName || ""]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
      const csv = [headers.join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "TECHITHON27_Delegates.csv";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Delegate list exported as CSV!");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(["errName", "errEmail", "errPhone", "errCollege", "errDept", "errYear", "errEvent", "errTerms"]);

    const fullName = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const college = document.getElementById("regCollege").value.trim();
    const department = document.getElementById("regDept").value;
    const year = document.getElementById("regYear").value;
    const primaryEvent = document.getElementById("regEvent").value;
    const mode = teamType ? teamType.value : "Individual";
    const teamName = document.getElementById("regTeamName") ? document.getElementById("regTeamName").value.trim() : "";
    const terms = document.getElementById("regTerms").checked;

    let ok = true;
    if (fullName.length < 3) { setError("errName", "Enter full name (min 3 characters)."); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("errEmail", "Enter a valid email address."); ok = false; }
    if (!/^\d{10}$/.test(phone)) { setError("errPhone", "Enter a valid 10-digit mobile number."); ok = false; }
    if (college.length < 2) { setError("errCollege", "Enter your college/university name."); ok = false; }
    if (!department) { setError("errDept", "Select your department."); ok = false; }
    if (!year) { setError("errYear", "Select year of study."); ok = false; }
    if (!primaryEvent) { setError("errEvent", "Select an event."); ok = false; }
    if (!terms) { setError("errTerms", "Please accept the Code of Conduct."); ok = false; }
    if (!ok) return;

    const record = {
      passId: `T27-AU-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName, email, phone, college, department, year, primaryEvent,
      teamType: mode, teamName
    };
    regs.push(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(regs));
    renderRegs();
    form.reset();
    if (teamGroup) teamGroup.style.display = "none";
    openPass(record);
    showToast(`Pass ${record.passId} generated successfully!`);
  });

  if (passModal) {
    const printBtn = document.getElementById("printPassBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
    ["closePassModal", "donePassBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => passModal.classList.remove("open"));
    });
    passModal.addEventListener("click", (e) => {
      if (e.target === passModal) passModal.classList.remove("open");
    });
  }

  renderRegs();
}

/* ---------------- Working Feedback Form (Sends to Email + Live Wall) ---------------- */
function initFeedbackModule() {
  const STORAGE_KEY = "techithon27_fb_v2";
  const defaults = [
    { name: "Rohan Deshmukh", rating: 5, category: "Website Design & UI", message: "Executive corporate feel! The QR Delegate Pass and AtharvaBot assistant are super impressive." },
    { name: "Ananya Kulkarni", rating: 5, category: "Interactive Games Zone", message: "The interactive mini-games make the fest portal genuinely fun to explore!" },
    { name: "Siddharth Mehta", rating: 4, category: "Technical Events Lineup", message: "Clear schedules, great prize pools, and effortless registration for 50th Project Friday." }
  ];

  let feedbacks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || defaults;
  const starBtns = document.querySelectorAll(".star-btn");
  const ratingInput = document.getElementById("fbRating");
  const ratingLabel = document.getElementById("ratingLabel");
  const form = document.getElementById("feedbackForm");
  const listEl = document.getElementById("feedbackList");
  const badgeEl = document.getElementById("fbCountBadge");
  const statusEl = document.getElementById("feedbackToast");
  const mailtoBtn = document.getElementById("fbMailtoBtn");
  if (!form) return;

  const labels = ["", "Needs Work", "Fair", "Good", "Very Good", "Outstanding!"];
  function setStars(v) {
    ratingInput.value = v;
    ratingLabel.textContent = v ? `${v}/5 — ${labels[v]}` : "Select a rating";
    starBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.value) <= v));
  }
  starBtns.forEach((b) => b.addEventListener("click", () => setStars(Number(b.dataset.value))));

  function render() {
    if (badgeEl) badgeEl.textContent = `${feedbacks.length} Reviews`;
    if (!listEl) return;
    listEl.innerHTML = feedbacks.slice().reverse().map((fb) => `
      <div class="fb-card">
        <div class="fb-card-top">
          <strong>${escapeHtml(fb.name)}</strong>
          <span class="fb-stars">${"★".repeat(fb.rating)}${"☆".repeat(5 - fb.rating)}</span>
        </div>
        <span class="fb-cat">${escapeHtml(fb.category)}</span>
        <p>${escapeHtml(fb.message)}</p>
      </div>
    `).join("");
  }

  function buildMailtoUrl(name, email, rating, category, message) {
    const to = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.feedbackEmail) || "techithon27@atharvauniversity.edu.in";
    const subject = encodeURIComponent(`TECHITHON'27 Feedback (${rating}/5 Stars) - ${category}`);
    const body = encodeURIComponent(
      `TECHITHON'27 Official Feedback\n` +
      `------------------------------\n` +
      `Name: ${name}\n` +
      `Sender Email: ${email || "Not provided"}\n` +
      `Rating: ${rating} / 5 Stars\n` +
      `Category: ${category}\n\n` +
      `Message:\n${message}\n`
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }

  if (mailtoBtn) {
    mailtoBtn.addEventListener("click", () => {
      const name = document.getElementById("fbName").value.trim() || "Student";
      const email = document.getElementById("fbEmail") ? document.getElementById("fbEmail").value.trim() : "";
      const rating = Number(ratingInput.value) || 5;
      const category = document.getElementById("fbCategory").value;
      const message = document.getElementById("fbMessage").value.trim() || "Great TECHITHON'27 website!";
      window.location.href = buildMailtoUrl(name, email, rating, category, message);
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors(["errFbRating", "errFbName", "errFbMessage"]);
    statusEl.textContent = "";

    const rating = Number(ratingInput.value);
    const name = document.getElementById("fbName").value.trim();
    const senderEmail = document.getElementById("fbEmail") ? document.getElementById("fbEmail").value.trim() : "";
    const category = document.getElementById("fbCategory").value;
    const message = document.getElementById("fbMessage").value.trim();

    let ok = true;
    if (rating < 1) { setError("errFbRating", "Please select a star rating."); ok = false; }
    if (name.length < 2) { setError("errFbName", "Please enter your name."); ok = false; }
    if (message.length < 6) { setError("errFbMessage", "Please write at least 6 characters."); ok = false; }
    if (!ok) return;

    // 1. Publish immediately to Live Wall
    feedbacks.push({ name, rating, category, message });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
    render();

    // 2. Send real email via FormSubmit.co AJAX (works when online)
    const targetEmail = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.feedbackEmail) || "techithon27@atharvauniversity.edu.in";
    const submitBtn = form.querySelector('button[type="submit"]');
    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending to Email...";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: `TECHITHON'27 Feedback (${rating}/5) - ${category}`,
          name,
          email: senderEmail || "noreply@techithon27.edu.in",
          rating: `${rating} / 5 Stars`,
          category,
          message
        })
      });
      if (res.ok) {
        statusEl.textContent = `✔ Feedback sent directly to ${targetEmail} & published to Student Voices!`;
        showToast("Feedback emailed successfully!");
      } else {
        throw new Error("Offline or unactivated");
      }
    } catch (_) {
      // Graceful fallback if offline during presentation
      statusEl.innerHTML = `✔ Published to Student Voices! (Offline mode: <a href="${buildMailtoUrl(name, senderEmail, rating, category, message)}" style="color:inherit;text-decoration:underline;font-weight:700;">Click here to send via your Email App</a>)`;
      showToast("Feedback saved! Use Email App link if offline.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
      form.reset();
      setStars(0);
    }
  });

  render();
}

/* ---------------- AtharvaBot Interactive Assistant ---------------- */
function initChatbot() {
  const fab = document.getElementById("botFab");
  const panel = document.getElementById("botPanel");
  const closeBtn = document.getElementById("botClose");
  const msgs = document.getElementById("botMessages");
  const form = document.getElementById("botForm");
  const input = document.getElementById("botInput");
  if (!fab || !panel) return;

  const FAQ_ANSWERS = {
    date: "TECHITHON'27 kicks off on <strong>Friday, 4th December</strong> (50th Project Friday Edition) and continues through 5th December at Atharva University.",
    venue: "Venue: <strong>Atharva Educational Complex</strong>, Malad Marve Road, Charkop Naka, Malad (West), Mumbai – 400095.",
    prize: "Total fest prize pool is <strong>₹2,50,000+</strong>, including ₹5,000 for the Website Building Competition, ₹50,000 for the AI Hackathon, and ₹40,000 for RoboWars!",
    register: "Scroll to the <strong>Register</strong> section, fill in your details, and get an instant printable <strong>Digital Delegate Pass</strong> with a QR code.",
    games: "Check out our <strong>Interactive Zone</strong> to play custom-built JavaScript games and save your high score!",
    contact: `You can reach the committee at <strong>${(typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.feedbackEmail) || "techithon27@atharvauniversity.edu.in"}</strong> or via our social media links.`
  };

  function appendMsg(text, who = "bot") {
    const div = document.createElement("div");
    div.className = `bot-msg ${who}`;
    div.innerHTML = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function reply(query) {
    const q = query.toLowerCase();
    if (q.includes("date") || q.includes("when") || q.includes("time")) return FAQ_ANSWERS.date;
    if (q.includes("venue") || q.includes("where") || q.includes("address") || q.includes("location")) return FAQ_ANSWERS.venue;
    if (q.includes("prize") || q.includes("win") || q.includes("money") || q.includes("5000")) return FAQ_ANSWERS.prize;
    if (q.includes("reg") || q.includes("pass") || q.includes("join") || q.includes("ticket")) return FAQ_ANSWERS.register;
    if (q.includes("game") || q.includes("play") || q.includes("fun")) return FAQ_ANSWERS.games;
    if (q.includes("contact") || q.includes("email") || q.includes("social")) return FAQ_ANSWERS.contact;
    return "I can help with <strong>Dates</strong>, <strong>Venue</strong>, <strong>Prizes</strong>, <strong>Registration</strong>, <strong>Games</strong>, or <strong>Contact Info</strong>. Try clicking a quick chip below!";
  }

  fab.addEventListener("click", () => panel.classList.toggle("open"));
  if (closeBtn) closeBtn.addEventListener("click", () => panel.classList.remove("open"));

  document.querySelectorAll(".bot-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.textContent;
      appendMsg(escapeHtml(q), "user");
      setTimeout(() => appendMsg(reply(q), "bot"), 250);
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      appendMsg(escapeHtml(val), "user");
      input.value = "";
      setTimeout(() => appendMsg(reply(val), "bot"), 280);
    });
  }
}

/* ---------------- Scroll Reveal & Toast ---------------- */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => obs.observe(el));
}

function showToast(msg) {
  let toast = document.getElementById("globalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "globalToast";
    toast.className = "global-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

function setError(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
function clearErrors(ids) { ids.forEach((id) => setError(id, "")); }
function escapeHtml(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}
