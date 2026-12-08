// Panduan Claude Massindo — shared rendering logic.
// Homepage reads data/guides.json and draws one scrolling page: orientation, roadmap, all modules, FAQ.
// Guide pages read guides.json for metadata, then fetch guides/<slug>.md and render it.

const LEVEL_TAG_CLASS = {
  "Beginner": "tag-pemula",
  "Intermediate": "tag-menengah",
  "Advanced": "tag-mahir",
  "Orientasi": "tag-orientasi",
};

// Small line-icon set used on homepage cards, so each module has a visual
// hook (not a real product screenshot — those come later from Megan).
// Every path shares the same stroke style; add new keys here as needed.
const ICONS = {
  compass: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5 10 10l-.5 4.5 4.5-.5.5-4.5Z"/>',
  chat: '<path d="M4 5h16v11H9l-4 4v-4H4V5Z"/><path d="M8 9h8M8 12h5"/>',
  check: '<path d="M4 5h16v11H9l-4 4v-4H4V5Z"/><path d="m8.5 10.5 2 2 4-4"/>',
  upload: '<path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/><path d="M12 3v11M8 7l4-4 4 4"/>',
  broom: '<path d="M14 3 5 12l2 2 9-9-2-2Z"/><path d="M9 10 5 20l10-4"/>',
  folder: '<path d="M4 7h5l2 2h9v9H4V7Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18"/>',
  window: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M4 9h16"/>',
  puzzle: '<path d="M9 4h4v2.2a1.8 1.8 0 1 0 0 3.6V12H9v4.2a1.8 1.8 0 1 1 0 3.6V22H4v-4h2.2a1.8 1.8 0 1 0 0-3.6H4v-4h2.2a1.8 1.8 0 1 0 0-3.6H4V4h5Z" transform="scale(0.8) translate(3,3)"/>',
  plug: '<path d="M9 2v6M15 2v6M7 8h10v4a5 5 0 0 1-10 0V8Z"/><path d="M12 17v5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  flow: '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7 7.5 12 16M17 7.5 12 16"/>',
  people: '<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M3 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5M14 20c.2-2.2 1.8-3.8 4-3.8s3.8 1.6 4 3.8"/>',
  shield: '<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.2"/><path d="M3 19h18l-2-4H5l-2 4Z"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 8.5h18"/><circle cx="6" cy="6.25" r="0.6" fill="currentColor" stroke="none"/><circle cx="8.3" cy="6.25" r="0.6" fill="currentColor" stroke="none"/>',
};

// Contact details. Every "Jadwalkan Sesi Klinik" button and the
// "Kontak" nav link go to kontak.html, which offers WhatsApp or email
// with the message already filled in. Edit the number, address or
// message templates here; nothing else needs to change.
const CLINIC_URL = "kontak.html";
const CONTACT = {
  whatsapp: "628111882778",
  email: "margareth@massindo.com",
};
const MESSAGES = {
  schedule:
    "Halo Megan, saya [nama] dari departemen [nama departemen]. Saya ingin menjadwalkan sesi Klinik Claude.\n\n" +
    "Tugas yang ingin saya bahas: [jelaskan singkat]\n" +
    "Waktu yang cocok untuk saya: [hari, tanggal, jam]\n\n" +
    "Terima kasih!",
  scheduleSubject: "Jadwal Sesi Klinik Claude",
  question:
    "Halo Megan, saya [nama] dari departemen [nama departemen]. Saya ada pertanyaan singkat soal Claude:\n\n" +
    "[tulis pertanyaannya di sini]\n\n" +
    "Terima kasih!",
};
function whatsappLink(text) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}
function emailLink(subject, body) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
const QUESTION_URL = whatsappLink(MESSAGES.question);

function iconTileHTML(icon, color) {
  const paths = ICONS[icon] || ICONS.chat;
  return `
    <div class="icon-tile icon-tile--${color || "blue"}" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>
    </div>
  `;
}

// Department icons/colors for the "Contoh penggunaan per departemen" cards.
// Each card's department label (.usecase-dept text) is matched against
// these patterns in order; the first match decides the line icon drawn at
// the card's top-left and the department's accent color. Add a row here
// when a new department label appears in a guide.
const DEPARTMENTS = [
  { match: /ar\s*&\s*ap|piutang|hutang/i, color: "#2F7D46", icon: '<path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/>' },
  { match: /corporate finance/i, color: "#245E8C", icon: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M8 11h.01M12 11h.01M16 11h.01"/>' },
  { match: /^accounting/i, color: "#4E7D2F", icon: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h2"/><path d="M16 14v4"/>' },
  { match: /ppic/i, color: "#5E6B7D", icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>' },
  { match: /tax|pajak/i, color: "#1F7A6D", icon: '<path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21V3Z"/><path d="m9.5 14 5-5"/><circle cx="10" cy="9.5" r="0.9"/><circle cx="14" cy="13.5" r="0.9"/>' },
  { match: /finance|accounting|keuangan/i, color: "#2F7D46", icon: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2"/><path d="M16 14v4"/>' },
  { match: /\bhr\b|human|sdm/i, color: "#B5446E", icon: '<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M3.5 19c0-3 2.4-5 5.5-5s5.5 2 5.5 5M14.5 18.5c.3-2 1.7-3.4 3.7-3.4 1.8 0 3.2 1.3 3.3 3.4"/>' },
  { match: /audit/i, color: "#3B4F8F", icon: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/><path d="m8 10.5 2 2 3.5-3.5"/>' },
  { match: /marketing|kreatif/i, color: "#C8642A", icon: '<path d="M4 10v4h3l7 4V6L7 10H4Z"/><path d="M17.5 9a4 4 0 0 1 0 6M7 14l1.5 5h2.5l-1.3-4.3"/>' },
  { match: /sales|penjualan/i, color: "#2C6BB5", icon: '<path d="M4 19h16"/><path d="M5 15l4-4 3 3 6-7"/><path d="M14 7h4v4"/>' },
  { match: /purchas|pengadaan/i, color: "#A87A12", icon: '<path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>' },
  { match: /quality|\bqc\b/i, color: "#13808F", icon: '<path d="M12 3l2.3 1.7 2.8-.2.9 2.7 2.3 1.6-.9 2.7.9 2.7-2.3 1.6-.9 2.7-2.8-.2L12 21l-2.3-1.7-2.8.2-.9-2.7L3.7 15.2l.9-2.7-.9-2.7L6 8.2l.9-2.7 2.8.2L12 3Z" transform="translate(12 12) scale(0.9) translate(-12 -12)"/><path d="m9 12 2 2 4-4"/>' },
  { match: /r&d|riset/i, color: "#7A4FB0", icon: '<path d="M9.5 3h5M10.5 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2l-5.5-10V3"/><path d="M7.5 15h9"/>' },
  { match: /raw material|bahan baku/i, color: "#8A5A3C", icon: '<path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z"/><path d="M4 7l8 4 8-4M12 11v10"/>' },
  { match: /delivery|pengiriman|logistik/i, color: "#2E86C1", icon: '<path d="M3 6h11v10H3V6ZM14 10h4l3 3v3h-7v-6Z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>' },
  { match: /business process/i, color: "#344767", icon: '<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="4" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><path d="M9 6.5h6M6 9v3.5h6V15M18 9v3.5h-6"/>' },
  { match: /\bit\b|teknologi/i, color: "#1E7FA8", icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><path d="m9 8-2 2 2 2M15 8l2 2-2 2"/>' },
  { match: /acs|customer|after.?sales|layanan/i, color: "#C0475A", icon: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-1.5 2-4 2h-2"/>' },
  { match: /operas|ppic|plant|produksi/i, color: "#5E6B7D", icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>' },
];
const DEFAULT_DEPARTMENT = { color: "#344767", icon: '<rect x="4" y="6" width="16" height="13" rx="1.5"/><path d="M9 6V4h6v2M4 11h16"/>' };

function departmentFor(label) {
  return DEPARTMENTS.find(d => d.match.test(label)) || DEFAULT_DEPARTMENT;
}

// Gives every department use-case card its department's line icon and
// accent color. Runs after a guide's markdown is rendered, so guide files
// only need the plain card markup (department label + scenario + role tag).
function decorateUsecaseCards(root) {
  root.querySelectorAll(".usecase-card").forEach(card => {
    const label = card.querySelector(".usecase-dept");
    if (!label || card.querySelector(".usecase-icon")) return;
    const dept = departmentFor(label.textContent);
    card.style.setProperty("--dept-color", dept.color);
    card.insertAdjacentHTML("afterbegin", `
      <div class="usecase-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${dept.icon}</svg>
      </div>
    `);
  });
}

// The list right after a "Bacaan Resmi" heading becomes a styled
// reference list (bullet, underlined link, opens in a new tab).
function decorateReadingList(root) {
  root.querySelectorAll(".guide-body h2").forEach(h => {
    if (!/bacaan resmi/i.test(h.textContent)) return;
    let el = h.nextElementSibling;
    while (el && el.tagName !== "UL" && el.tagName !== "H2") el = el.nextElementSibling;
    if (!el || el.tagName !== "UL") return;
    el.classList.add("reading-list");
    el.querySelectorAll("a").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
  });
}

// "Coba ini" department picker. Guide markdown holds a plain list:
// <ul class="tryout-depts"><li><b>Dept</b> idea</li>...</ul>
// This turns it into one row of department chips + one panel, so all
// departments are available without showing 14 cards at once. The
// reader's last choice is remembered across modules.
const DEPT_STORE_KEY = "panduanClaude.dept";
function buildDeptPickers(root) {
  root.querySelectorAll("ul.tryout-depts").forEach(list => {
    const items = [...list.querySelectorAll("li")].map(li => {
      const b = li.querySelector("b");
      const name = b ? b.textContent.trim() : "";
      const text = li.innerHTML.replace(/<b>[\s\S]*?<\/b>/, "").trim();
      return { name, text };
    }).filter(i => i.name);
    if (!items.length) return;
    let saved = null;
    try { saved = localStorage.getItem(DEPT_STORE_KEY); } catch (e) {}
    let current = Math.max(0, items.findIndex(i => i.name === saved));

    const wrap = document.createElement("div");
    wrap.className = "dept-picker";
    wrap.innerHTML = `
      <div class="dept-chips" role="tablist" aria-label="Pilih departemen">
        ${items.map((it, i) => `<button type="button" class="dept-chip" role="tab" data-i="${i}" style="--dept-color:${departmentFor(it.name).color}">${it.name}</button>`).join("")}
      </div>
      <div class="dept-panel" role="tabpanel" aria-live="polite"></div>
    `;
    const panel = wrap.querySelector(".dept-panel");
    const chips = [...wrap.querySelectorAll(".dept-chip")];
    const show = i => {
      current = i;
      const it = items[i], dept = departmentFor(it.name);
      chips.forEach((c, j) => c.setAttribute("aria-selected", j === i ? "true" : "false"));
      panel.style.setProperty("--dept-color", dept.color);
      panel.innerHTML = `
        <div class="usecase-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${dept.icon}</svg></div>
        <div><span class="dept-panel-name">${it.name}</span><p>${it.text}</p></div>
      `;
    };
    chips.forEach(c => c.addEventListener("click", () => {
      const i = Number(c.dataset.i);
      show(i);
      try { localStorage.setItem(DEPT_STORE_KEY, items[i].name); } catch (e) {}
    }));
    show(current);
    list.replaceWith(wrap);
  });
}

// Highlights [placeholders] in prompts and adds a "Salin" (copy) button.
function addCopyButtons(root) {
  root.querySelectorAll(".tryout-prompt").forEach(el => {
    if (el.querySelector(".copy-btn")) return;
    const plain = el.textContent.trim().replace(/^"|"$/g, "");
    el.innerHTML = el.innerHTML.replace(/\[([^\]<]+)\]/g, '<span class="ph">[$1]</span>');
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Salin";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(plain);
        btn.textContent = "Tersalin ✓";
      } catch (e) {
        btn.textContent = "Gagal";
      }
      setTimeout(() => { btn.textContent = "Salin"; }, 1600);
    });
    el.appendChild(btn);
  });
}

// Swipeable gallery: <div class="slideshow"><figure class="slide">...</figure>...</div>
function buildSlideshows(root) {
  root.querySelectorAll(".slideshow").forEach(show => {
    if (show.querySelector(".slideshow-track")) return;
    const slides = [...show.querySelectorAll(":scope > .slide")];
    if (!slides.length) return;
    const track = document.createElement("div");
    track.className = "slideshow-track";
    slides.forEach(s => track.appendChild(s));
    show.appendChild(track);
    show.insertAdjacentHTML("beforeend", `
      <div class="slideshow-nav">
        <button type="button" class="slideshow-btn" data-dir="-1" aria-label="Sebelumnya">←</button>
        <div class="slideshow-dots">${slides.map((_, i) => `<button type="button" class="slideshow-dot" data-i="${i}" aria-label="Contoh ${i + 1}"></button>`).join("")}</div>
        <button type="button" class="slideshow-btn" data-dir="1" aria-label="Berikutnya">→</button>
      </div>
      <div class="slideshow-count"></div>
    `);
    const dots = [...show.querySelectorAll(".slideshow-dot")];
    const [prev, next] = show.querySelectorAll(".slideshow-btn");
    const count = show.querySelector(".slideshow-count");
    const idx = () => Math.round(track.scrollLeft / (track.clientWidth + 16));
    const go = i => track.scrollTo({ left: i * (track.clientWidth + 16) });
    const update = () => {
      const i = Math.min(slides.length - 1, Math.max(0, idx()));
      dots.forEach((d, j) => d.setAttribute("aria-current", j === i ? "true" : "false"));
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      count.textContent = `${i + 1} / ${slides.length} · geser untuk melihat contoh lain`;
    };
    prev.addEventListener("click", () => go(idx() - 1));
    next.addEventListener("click", () => go(idx() + 1));
    dots.forEach(d => d.addEventListener("click", () => go(Number(d.dataset.i))));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  });
}

// Must match "siteVersion" in data/guides.json and the ?v= on site.js/style.css
// in every .html file. Bump all three together on every release.
const ASSET_VERSION = "20261208i";

async function loadGuideData() {
  const res = await fetch("data/guides.json", { cache: "no-store" });
  if (!res.ok) throw new Error("Tidak bisa memuat data/guides.json");
  const data = await res.json();
  // GitHub Pages lets browsers keep HTML/JS for ~10 minutes, while guides.json is
  // always fresh. If this script is older than the data, reopen the page under a
  // new URL once, so the browser fetches the current HTML, CSS and JS.
  if (data.siteVersion && data.siteVersion !== ASSET_VERSION) {
    const key = "panduanClaude.reloaded." + data.siteVersion;
    let done = false;
    try { done = sessionStorage.getItem(key); sessionStorage.setItem(key, "1"); } catch (e) { done = true; }
    if (!done) {
      const u = new URL(location.href);
      u.searchParams.set("v", data.siteVersion);
      location.replace(u.toString());
      return new Promise(() => {});
    }
  }
  return data;
}

// ---- Reader progress (browser only, no login) ----
const VISITED_KEY = "panduanClaude.visited";
const LAST_KEY = "panduanClaude.last";
function getVisited() {
  try { return new Set(JSON.parse(localStorage.getItem(VISITED_KEY) || "[]")); } catch (e) { return new Set(); }
}
function markVisited(slug) {
  try {
    const v = getVisited(); v.add(slug);
    localStorage.setItem(VISITED_KEY, JSON.stringify([...v]));
    localStorage.setItem(LAST_KEY, slug);
  } catch (e) {}
}

// Department names used by every module's "Ide lain sesuai departemen" picker.
const DEPARTMENT_NAMES = ["AR & AP", "Corporate Finance", "Accounting", "Tax", "Internal Audit", "Purchasing", "HR", "Sales", "Marketing / Kreatif", "R&D", "PPIC & Bahan Baku", "Quality Control", "Delivery & ACS", "IT"];

const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>';

// Homepage, one scrolling page: orientation → roadmap (+ progress) → all modules
// by stage → site-wide FAQ. The sticky nav links jump between these sections
// and highlight the one in view. Everything comes from guides.json and
// guides/pertanyaan-umum.md, so there's nothing to keep in sync by hand.
const HOME_SECTIONS = ["mulai", "peta", "modul", "faq"];

function homeCardHTML(g, visited) {
  const done = visited.has(g.slug);
  return `
    <a class="card${done ? " is-done" : ""}" href="guide.html?g=${g.slug}">
      ${done ? `<span class="card-tick" title="Sudah dibuka">${TICK}</span>` : ""}
      ${iconTileHTML(g.icon, g.color)}
      <h3>${g.title}</h3>
      <p>${g.description}</p>
      <span class="card-link">${done ? "Buka lagi" : "Buka panduan"} →</span>
    </a>`;
}

async function renderHomepage() {
  const root = document.getElementById("home-app");
  if (!root) return;
  try {
    await drawHomepage(root);
  } catch (e) {
    root.innerHTML = `<p class="load-error">Halaman belum termuat dengan benar. <a href="index.html?v=${Date.now()}">Muat ulang halaman</a>.</p>`;
  }
}

async function drawHomepage(root) {
  const data = await loadGuideData();
  const { stages, guides } = data;
  const bySlug = Object.fromEntries(guides.map(g => [g.slug, g]));
  const visited = getVisited();
  let last = null, dept = null;
  try { last = localStorage.getItem(LAST_KEY); dept = localStorage.getItem(DEPT_STORE_KEY); } catch (e) {}
  const nextUnread = guides.find(g => !visited.has(g.slug)) || guides[0];
  const continueTarget = last && bySlug[last] ? bySlug[last] : null;
  const doneCount = guides.filter(g => visited.has(g.slug)).length;
  const orientation = bySlug["orientasi"];

  root.innerHTML = `
    <section class="home-hero">
      <div class="section-label" style="justify-content:center;"><span class="diamond"></span><span class="mono">Panduan Belajar</span></div>
      <h1>Claude Teams for Massindo</h1>
      <p class="subtitle">Belajar Claude lewat contoh tugas kerja nyata, tahap demi tahap.</p>
    </section>

    <section class="home-section" id="mulai">
      ${orientation ? `
      <a class="ribbon-card" href="guide.html?g=${orientation.slug}">
        <span class="ribbon-flag mono">Mulai di sini</span>
        ${iconTileHTML(orientation.icon, orientation.color)}
        <div class="ribbon-card-body">
          <span class="mono ribbon-eyebrow">Tahap 0 · Belum tahu Claude itu apa? Baca ini dulu</span>
          <h3>${orientation.title}</h3>
          <p>${orientation.description}</p>
          <span class="card-link">Buka panduan →</span>
        </div>
      </a>` : ""}
    </section>

    <section class="roadmap-section home-section" id="peta">
      <div class="roadmap-top">
        <div>
          <h2>Peta belajar</h2>
          <p class="roadmap-sub">Enam tahap, dari kenalan sampai membuat dashboard untuk tim. Klik satu tahap untuk langsung ke modulnya.</p>
        </div>
        <div class="progress-box">
          <div class="progress-text"><strong>${doneCount}</strong> dari ${guides.length} modul sudah dibuka</div>
          <div class="progress-bar"><i style="width:${Math.round(doneCount / guides.length * 100)}%"></i></div>
          <a class="btn btn-primary progress-btn" href="guide.html?g=${(continueTarget || nextUnread).slug}">
            ${continueTarget ? `Lanjutkan: ${continueTarget.title}` : "Buka modul pertama"} →
          </a>
        </div>
      </div>
      <nav class="roadmap" aria-label="Tahap belajar">
        ${stages.map(st => {
          const mods = guides.filter(g => g.stage === st.stage);
          const done = mods.length && mods.every(g => visited.has(g.slug));
          const current = !done && mods.some(g => g.slug === nextUnread.slug);
          return `
            <a class="roadmap-stop${done ? " is-done" : ""}${current ? " is-current" : ""}" href="#tahap-${st.stage}">
              <span class="roadmap-dot">${done ? TICK : (st.stage === 0 ? "★" : st.stage)}</span>
              <span class="roadmap-name">${st.stage === 0 ? "Mulai" : `Tahap ${st.stage}`}</span>
              <span class="roadmap-title">${st.title}</span>
              <span class="roadmap-level">${st.stage === 0 ? "Orientasi" : st.level}</span>
            </a>`;
        }).join("")}
      </nav>
      <div class="dept-pref">
        <label for="dept-select">Departemen saya</label>
        <select id="dept-select">
          <option value="">Pilih departemen</option>
          ${DEPARTMENT_NAMES.map(n => `<option${n === dept ? " selected" : ""}>${n.replace(/&/g, "&amp;")}</option>`).join("")}
        </select>
        <span class="dept-pref-note">Contoh di setiap modul langsung menampilkan departemen ini.</span>
      </div>
    </section>

    <section class="home-section" id="modul">
      <div class="home-section-head">
        <h2>Semua modul</h2>
        <p>Pilih modul mana saja. Urutan tahap hanya saran.</p>
      </div>
      ${stages.map(st => {
        const mods = guides.filter(g => g.stage === st.stage);
        const tagClass = LEVEL_TAG_CLASS[st.level] || "tag-pemula";
        return `
          <div class="stage-block" id="tahap-${st.stage}">
            <div class="stage-header">
              <h2>${st.stage === 0 ? "Mulai di sini" : `Tahap ${st.stage}: ${st.title}`}</h2>
              <span class="tag ${tagClass}">${st.level}</span>
              <span class="stage-focus">${st.focus}</span>
            </div>
            <div class="card-grid">${mods.map(g => homeCardHTML(g, visited)).join("")}</div>
          </div>`;
      }).join("")}
    </section>

    <section class="home-section home-faq" id="faq">
      <div class="home-section-head">
        <h2>Pertanyaan umum</h2>
        <p>Klik pertanyaan untuk membuka jawabannya.</p>
      </div>
      <div class="home-faq-body"></div>
    </section>
  `;

  root.querySelector("#dept-select").addEventListener("change", e => {
    try {
      if (e.target.value) localStorage.setItem(DEPT_STORE_KEY, e.target.value);
      else localStorage.removeItem(DEPT_STORE_KEY);
    } catch (err) {}
  });

  // Full FAQ from the FAQ page's markdown: every group, without the intro and Bacaan Resmi.
  try {
    const res = await fetch("guides/pertanyaan-umum.md", { cache: "no-store" });
    if (res.ok) {
      const { body } = parseFrontmatter(await res.text());
      const tmp = document.createElement("div");
      tmp.innerHTML = marked.parse(body);
      const out = root.querySelector(".home-faq-body");
      let keep = false;
      [...tmp.children].forEach(el => {
        if (el.tagName === "H2") {
          keep = !/bacaan resmi/i.test(el.textContent);
          if (keep) { const h = document.createElement("h3"); h.className = "home-faq-group"; h.textContent = el.textContent; out.appendChild(h); }
          return;
        }
        if (keep) out.appendChild(el);
      });
    }
  } catch (e) {}

  setupHomeNav();
}

// Sticky nav = quick-jump ribbon on the homepage: smooth scroll + highlight the section in view.
function setupHomeNav() {
  const links = [...document.querySelectorAll(".nav-links a[data-section]")];
  if (!links.length) return;
  const setActive = id => links.forEach(a => a.classList.toggle("active", a.dataset.section === id));
  const sections = HOME_SECTIONS.map(id => document.getElementById(id)).filter(Boolean);
  const onScroll = () => {
    const y = window.scrollY + 140;
    let current = sections[0] ? sections[0].id : null;
    sections.forEach(sec => { if (sec.offsetTop <= y) current = sec.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
    setActive(current);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  links.forEach(a => a.addEventListener("click", () => setActive(a.dataset.section)));
  onScroll();
  // The page is drawn after load, so the browser's own jump to #faq etc. misses; redo it.
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    const jump = () => { target.scrollIntoView({ behavior: "instant", block: "start" }); onScroll(); };
    if (target) {
      jump();
      if (document.readyState !== "complete") window.addEventListener("load", jump, { once: true });
    }
  }
}

// Accepts a bare YouTube ID, a youtu.be link, or a full watch?v= link.
function youtubeEmbedSrc(value) {
  if (!value) return null;
  const idMatch = value.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
  const id = idMatch ? idMatch[1] : value.trim();
  if (!/^[A-Za-z0-9_-]{6,}$/.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

function videoEmbedHTML(meta) {
  const src = youtubeEmbedSrc(meta.video);
  if (!src) return "";
  return `
    <div class="video-embed-wrap">
      <div class="video-embed">
        <iframe src="${src}" title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>
      ${meta["video-caption"] ? `<p class="video-caption">${meta["video-caption"]}</p>` : ""}
    </div>
  `;
}

// Reading order for the prev/next pager: every guide grouped by stage, in the same order stage sections render on
// the homepage.
function flatGuideOrder(data) {
  const order = [];
  data.stages.forEach(stage => {
    data.guides.filter(g => g.stage === stage.stage).forEach(g => order.push(g));
  });
  return order;
}

function pagerHTML(data, slug) {
  const order = flatGuideOrder(data);
  const idx = order.findIndex(g => g.slug === slug);
  if (idx === -1) return "";
  const prev = idx > 0 ? order[idx - 1] : null;
  const next = idx < order.length - 1 ? order[idx + 1] : null;
  const side = (g, dir) => {
    if (!g) return `<span class="pager-link" aria-hidden="true"></span>`;
    return `
      <a class="pager-link pager-${dir}" href="guide.html?g=${g.slug}">
        <span class="pager-dir">${dir === "prev" ? "← Sebelumnya" : "Selanjutnya →"}</span>
        <span class="pager-title">${g.title}</span>
      </a>
    `;
  };
  return `<div class="guide-pager">${side(prev, "prev")}${side(next, "next")}</div>`;
}

function clinicRibbonHTML(title, text) {
  return `
    <div class="clinic-ribbon">
      <div class="clinic-ribbon-text">
        <strong>${title || "Masih bingung setelah coba sendiri?"}</strong>
        <span>${text || "Ikut sesi klinik: bawa satu tugas nyata, kita coba bareng. Atau kirim pertanyaan singkat lewat WhatsApp."}</span>
      </div>
      <div class="clinic-ribbon-actions">
        <a class="btn btn-secondary" href="${QUESTION_URL}" target="_blank" rel="noopener">Tanya cepat →</a>
        <a class="btn btn-primary" href="${CLINIC_URL}">Jadwalkan Sesi Klinik →</a>
      </div>
    </div>
  `;
}

// Homepage ribbon placeholder: <div data-clinic-ribbon data-title=".." data-text=".."></div>
function renderClinicSlots() {
  document.querySelectorAll("[data-clinic-ribbon]").forEach(el => {
    el.outerHTML = clinicRibbonHTML(el.dataset.title, el.dataset.text);
  });
}

// kontak.html: fill every [data-contact] link with the right prefilled message.
function renderContactPage() {
  const hrefs = {
    "schedule-wa": whatsappLink(MESSAGES.schedule),
    "schedule-email": emailLink(MESSAGES.scheduleSubject, MESSAGES.schedule),
    "question-wa": QUESTION_URL,
  };
  document.querySelectorAll("[data-contact]").forEach(a => {
    const href = hrefs[a.dataset.contact];
    if (!href) return;
    a.href = href;
    if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll("[data-contact-text]").forEach(el => {
    el.textContent = MESSAGES[el.dataset.contactText] || "";
  });
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// Minimal key: value frontmatter block at the top of a guide .md file,
// delimited by --- lines, followed by the markdown body.
function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  match[1].split("\n").forEach(line => {
    const idx = line.indexOf(":");
    if (idx === -1) return;
    meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  });
  return { meta, body: match[2] };
}

// "Inti modul" summary from frontmatter (inti-untuk / inti-hasil / inti-butuh),
// placed right after the hook so readers who only skim still get the point.
function insertIntiBox(root, meta) {
  const rows = [["Untuk apa", meta["inti-untuk"]], ["Hasilnya", meta["inti-hasil"]], ["Yang dibutuhkan", meta["inti-butuh"]]].filter(r => r[1]);
  if (!rows.length) return;
  const box = document.createElement("div");
  box.className = "inti-box";
  box.innerHTML = `<span class="inti-label">Inti modul</span><dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  const body = root.querySelector(".guide-body");
  const hook = body.querySelector(".guide-hook");
  if (hook) hook.after(box); else body.prepend(box);
}

async function renderGuidePage() {
  const container = document.getElementById("guide-content");
  if (!container) return;

  const slug = getQueryParam("g");
  const data = await loadGuideData();
  const page = (data.pages || []).find(p => p.slug === slug);
  const guide = page || data.guides.find(g => g.slug === slug);

  if (!guide) {
    container.innerHTML = `<p>Panduan tidak ditemukan. <a href="index.html">Kembali ke beranda</a>.</p>`;
    return;
  }

  const stage = page ? { level: "Orientasi" } : data.stages.find(s => s.stage === guide.stage);
  document.title = `${guide.title} — Panduan Claude Massindo`;

  const res = await fetch(`guides/${guide.slug}.md`, { cache: "no-store" });
  if (!res.ok) {
    container.innerHTML = `<p>Gagal memuat isi panduan.</p>`;
    return;
  }
  const raw = await res.text();
  const { meta, body } = parseFrontmatter(raw);
  const html = marked.parse(body);
  const tagLabel = page ? page.label
    : guide.stage === 0 ? "Mulai di sini · Tahap 0"
    : `${stage.level} · Tahap ${guide.stage}`;

  container.innerHTML = `
    <a class="back-link" href="index.html">← Kembali ke beranda</a>
    <div class="guide-header">
      <span class="tag ${LEVEL_TAG_CLASS[stage.level]}">${tagLabel}</span>
      <h1>${guide.title}</h1>
    </div>
    <div class="guide-body">
      ${videoEmbedHTML(meta)}
      ${html}
    </div>
    ${page ? "" : pagerHTML(data, guide.slug)}
    ${clinicRibbonHTML()}
  `;
  insertIntiBox(container, meta);
  if (!page) markVisited(guide.slug);
  decorateUsecaseCards(container);
  decorateReadingList(container);
  buildDeptPickers(container);
  addCopyButtons(container);
  buildSlideshows(container);
}

renderHomepage();
renderGuidePage();
renderClinicSlots();
renderContactPage();
