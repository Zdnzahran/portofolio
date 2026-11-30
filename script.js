// Memuat data dari qa-portfolio-config.json lalu menampilkannya ke halaman.
const $ = (id) => document.getElementById(id);

// Mengubah teks menjadi aman dipasang di HTML.
const esc = (s = "") =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

// Link yang masih berisi placeholder (GANTI_ / USERNAME) tidak ditampilkan.
const isPlaceholder = (u) => !u || /GANTI_|USERNAME/.test(u);

// Nama tombol untuk tiap artefak QA.
const ARTIFACT_LABELS = {
  srsDocument: "Dokumen SRS",
  testPlanAndCasesSpreadsheet: "Test Plan & Test Case",
  bugReportSpreadsheet: "Bug Report",
  jmeterHtmlReport: "Laporan JMeter",
  jmeterTestPlanFile: "File .jmx JMeter",
  githubRepo: "Repositori GitHub",
  openVsxMarketplaceUrl: "Open VSX",
  validationSpreadsheet: "Validasi Metrik",
  testDatasetRepo: "Dataset Uji",
  postmanCollectionJson: "Koleksi Postman",
  testngHtmlReport: "Laporan TestNG",
  seleniumScriptRepo: "Skrip Selenium",
};

const HIDDEN_CAPTIONS = new Set([
  "Hasil eksekusi load testing pada Apache JMeter",
  "Demo alur aplikasi",
]);

const list = (items = []) =>
  `<ul class="chips">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const img = (src, alt, cls = "") =>
  `<img src="${esc(src)}" alt="${esc(alt)}" class="${cls}" loading="lazy" onerror="this.remove()">`;

function renderHero(p, meta) {
  const c = p.contact || {};
  const links = [
    p.resumePdf &&
      `<a class="btn" href="${esc(p.resumePdf)}" download>Unduh CV</a>`,
    !isPlaceholder(c.linkedin) &&
      `<a class="btn btn--ghost" href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    !isPlaceholder(c.github) &&
      `<a class="btn btn--ghost" href="${esc(c.github)}" target="_blank" rel="noopener">GitHub</a>`,
  ]
    .filter(Boolean)
    .join("");
  $("hero").innerHTML = `
    <h1>${esc(p.fullName)}</h1>
    ${p.avatarImage ? img(p.avatarImage, "Foto " + p.fullName, "hero__avatar") : ""}
    <div class="hero__details">
      <p class="hero__headline">${esc(p.headline)}</p>
      <p>${esc(p.summary)}</p>
      <p class="meta">${esc(p.location)}</p>
      <div class="actions">${links}</div>
    </div>`;
  document.title = meta.title;
  $("brand").textContent = p.fullName.split(" ").slice(0, 2).join(" ");
}

function renderProject(pr) {
  const m = pr.media || {};
  const artifacts = Object.entries(pr.qaArtifacts || {})
    .filter(([, url]) => !isPlaceholder(url))
    .map(
      ([k, url]) =>
        `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(ARTIFACT_LABELS[k] || k)}</a>`,
    )
    .join("");
  const shots = [
    ...(m.erdDiagram
      ? [{ caption: "Entity-Relationship Diagram (ERD)", src: m.erdDiagram }]
      : []),
    ...(m.screenshots || []),
  ]
    .map((s) => {
      const caption = (s.caption || "").trim();
      const figcaption =
        caption && !HIDDEN_CAPTIONS.has(caption)
          ? `<figcaption>${esc(caption)}</figcaption>`
          : "";
      return `<figure>${img(s.src, s.caption, "zoom")}${figcaption}</figure>`;
    })
    .join("");

  return `
  <article class="project" id="${esc(pr.id)}">
    <h3>${esc(pr.title)}</h3>
    ${m.thumbnail ? img(m.thumbnail, "Tampilan proyek " + pr.title, "project__thumb") : ""}
    <p class="meta">${esc(pr.role)} &middot; ${esc(pr.period)}</p>
    <p>${esc(pr.overview)}</p>
    ${list(pr.techStack)}
    <h4>Yang saya kerjakan</h4>
    <ul class="hl">${(pr.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
    ${artifacts ? `<h4>Dokumen & artefak QA</h4><div class="links">${artifacts}</div>` : ""}
    ${shots ? `<h4>Dokumentasi visual</h4><div class="shots">${shots}</div>` : ""}
  </article>`;
}

function render(d) {
  renderHero(d.profile, d.meta);
  $("projects").innerHTML = d.projects.map(renderProject).join("");
  $("skills").innerHTML = d.skills
    .map(
      (s) =>
        `<div class="skill-row"><h3>${esc(s.category)}</h3>${list(s.items)}</div>`,
    )
    .join("");
  $("education").innerHTML = d.education
    .map(
      (
        e,
      ) => `<p class="edu"><strong>${esc(e.institution)}</strong><br>${esc(e.degree)}<br>
      <span class="meta">${esc(e.period)} &middot; IPK ${esc(e.gpa)}</span></p>`,
    )
    .join("");
  $("certs").innerHTML = d.certifications
    .map(
      (
        c,
      ) => `<div class="cert">${c.certificateImage ? img(c.certificateImage, "Sertifikat " + c.name, "zoom") : ""}
      <strong>${esc(c.name)}</strong><span>${esc(c.issuer)} &middot; ${esc(c.year)}</span></div>`,
    )
    .join("");
  const c = d.profile.contact;
  $("contact").innerHTML = [
    c.email && `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`,
    c.phone &&
      `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>`,
    !isPlaceholder(c.linkedin) &&
      `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    !isPlaceholder(c.github) &&
      `<a href="${esc(c.github)}" target="_blank" rel="noopener">GitHub</a>`,
  ]
    .filter(Boolean)
    .join("");
  $("footer").textContent =
    `© ${new Date().getFullYear()} ${d.profile.fullName}`;
}

// Klik gambar dengan class "zoom" untuk memperbesar.
const box = $("lightbox");
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("zoom")) {
    box.querySelector("img").src = e.target.src;
    box.querySelector("p").textContent = e.target.alt;
    box.showModal();
  } else if (e.target === box || e.target.classList.contains("close"))
    box.close();
});

fetch("qa-portfolio-config.json")
  .then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  })
  .then(render)
  .catch(() => {
    $("hero").innerHTML =
      `<p class="notice">Data portofolio tidak bisa dimuat. Jalankan lewat server lokal
      (misalnya ekstensi Live Server di VS Code) atau deploy ke GitHub Pages, jangan buka file index.html langsung.</p>`;
  });
