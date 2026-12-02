// Panduan Claude Massindo — shared rendering logic.
// Homepage reads data/guides.json and draws an orientation ribbon + stage sections of cards.
// Guide pages read guides.json for metadata, then fetch guides/<slug>.md and render it.

const LEVEL_TAG_CLASS = {
  "Pemula": "tag-pemula",
  "Menengah": "tag-menengah",
  "Mahir": "tag-mahir",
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
  browser: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 8.5h18"/><circle cx="6" cy="6.25" r="0.6" fill="currentColor" stroke="none"/><circle cx="8.3" cy="6.25" r="0.6" fill="currentColor" stroke="none"/>',
};

// Edit this one link when the real Calendly URL is ready — it drives
// every "Jadwalkan Sesi Klinik" button/ribbon across the whole site.
const CLINIC_URL = "#";

function iconTileHTML(icon, color) {
  const paths = ICONS[icon] || ICONS.chat;
  return `
    <div class="icon-tile icon-tile--${color || "blue"}" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>
    </div>
  `;
}

async function loadGuideData() {
  const res = await fetch("data/guides.json", { cache: "no-store" });
  if (!res.ok) throw new Error("Tidak bisa memuat data/guides.json");
  return res.json();
}

function cardHTML(guide, levelLabel) {
  const tagClass = LEVEL_TAG_CLASS[levelLabel] || "tag-pemula";
  const isDraft = guide.status === "draft";
  const linkLabel = isDraft ? "Lihat draf →" : "Buka panduan →";
  return `
    <a class="card ${isDraft ? "coming-soon" : ""}" href="guide.html?g=${guide.slug}">
      ${iconTileHTML(guide.icon, guide.color)}
      <div class="card-top">
        <span class="tag ${tagClass}">${levelLabel}</span>
        <span class="card-time">${guide.time}</span>
      </div>
      <h3>${guide.title}</h3>
      <p>${guide.description}</p>
      <span class="card-link">${linkLabel}</span>
    </a>
  `;
}

function orientationRibbonHTML(orientation) {
  if (!orientation) return "";
  const isDraft = orientation.status === "draft";
  const linkLabel = isDraft ? "Lihat draf →" : "Buka panduan →";
  return `
    <a class="ribbon-card" href="guide.html?g=${orientation.slug}">
      <span class="ribbon-flag mono">Mulai di sini</span>
      ${iconTileHTML(orientation.icon, orientation.color)}
      <div class="ribbon-card-body">
        <span class="mono ribbon-eyebrow">Tahap 0 · Belum tahu Claude itu apa? Baca ini dulu</span>
        <h3>${orientation.title}</h3>
        <p>${orientation.description}</p>
        <span class="card-link">${linkLabel}</span>
      </div>
      <span class="card-time ribbon-time">${orientation.time}</span>
    </a>
  `;
}

async function renderHomepage() {
  const stageRoot = document.getElementById("stage-sections");
  const orientationRoot = document.getElementById("orientation-slot");
  if (!stageRoot && !orientationRoot) return;
  const data = await loadGuideData();

  if (orientationRoot) {
    orientationRoot.innerHTML = orientationRibbonHTML(data.orientation);
  }

  if (stageRoot) {
    stageRoot.innerHTML = data.stages.map(stage => {
      const guides = data.guides.filter(g => g.stage === stage.stage);
      return `
        <section class="stage-section" id="tahap-${stage.stage}">
          <div class="stage-header">
            <h2>Tahap ${stage.stage}: ${stage.title}</h2>
            <span class="stage-focus">${stage.focus}</span>
          </div>
          <div class="card-grid">
            ${guides.map(g => cardHTML(g, stage.level)).join("")}
          </div>
        </section>
      `;
    }).join("");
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

// Reading order for the prev/next pager: orientation first, then every
// guide grouped by stage, in the same order stage sections render on
// the homepage.
function flatGuideOrder(data) {
  const order = [];
  if (data.orientation) order.push(data.orientation);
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

function clinicRibbonHTML() {
  return `
    <a class="clinic-ribbon" href="${CLINIC_URL}">
      <div class="clinic-ribbon-text">
        <strong>Masih bingung setelah coba sendiri?</strong>
        <span>Ikut sesi klinik — bawa satu tugas nyata, kita coba bareng.</span>
      </div>
      <span class="btn btn-primary">Jadwalkan Sesi Klinik →</span>
    </a>
  `;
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

async function renderGuidePage() {
  const container = document.getElementById("guide-content");
  if (!container) return;

  const slug = getQueryParam("g");
  const data = await loadGuideData();
  const isOrientation = data.orientation && data.orientation.slug === slug;
  const guide = isOrientation ? data.orientation : data.guides.find(g => g.slug === slug);

  if (!guide) {
    container.innerHTML = `<p>Panduan tidak ditemukan. <a href="index.html">Kembali ke beranda</a>.</p>`;
    return;
  }

  const stage = isOrientation
    ? { level: "Orientasi" }
    : data.stages.find(s => s.stage === guide.stage);
  document.title = `${guide.title} — Panduan Claude Massindo`;

  const res = await fetch(`guides/${guide.slug}.md`, { cache: "no-store" });
  if (!res.ok) {
    container.innerHTML = `<p>Gagal memuat isi panduan.</p>`;
    return;
  }
  const raw = await res.text();
  const { meta, body } = parseFrontmatter(raw);
  const html = marked.parse(body);
  const isDraft = guide.status === "draft";
  const tagLabel = isOrientation ? "Orientasi · Tahap 0" : `${stage.level} · Tahap ${guide.stage}`;

  container.innerHTML = `
    <a class="back-link" href="index.html">← Kembali ke beranda</a>
    <div class="guide-header">
      <span class="tag ${LEVEL_TAG_CLASS[stage.level]}">${tagLabel}</span>
      <h1>${guide.title}</h1>
      <div class="guide-meta"><span class="card-time">${guide.time}</span></div>
    </div>
    ${isDraft ? `<div class="guide-body" style="background:var(--navy-tint); border-style:dashed; margin-top:20px; padding:14px 20px;"><strong class="mono">Draf — belum final</strong></div>` : ""}
    <div class="guide-body">
      ${videoEmbedHTML(meta)}
      ${html}
    </div>
    ${pagerHTML(data, guide.slug)}
    ${clinicRibbonHTML()}
  `;
}

renderHomepage();
renderGuidePage();
