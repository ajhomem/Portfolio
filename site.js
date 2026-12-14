/* Renders the profile and projects from projects.js. You normally don't need to edit this file. */
(function () {
  const P = window.PROFILE || {};
  // Newest first: sort by project number (PF-YYNNN), highest first. Projects without one keep their place at the end.
  const projects = (window.PROJECTS || []).slice().sort((a, b) => String(b.no || "").localeCompare(String(a.no || "")));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const LABEL = { image: "Diagram", pdf: "PDF", model: "3D model" };

  // Header
  $("#name").textContent = P.name || "";
  $("#headline").textContent = P.headline || "";
  $("#intro").textContent = P.intro || "";
  $("#contact").innerHTML =
    (P.email ? `<a class="email" href="mailto:${esc(P.email)}">${esc(P.email)}</a>` : "") +
    (P.links || []).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");
  document.title = (P.name ? P.name + " · " : "") + "Portfolio";
  $("#year").textContent = new Date().getFullYear();
  $("#footname").textContent = P.name || "";

  // Filters
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags || []))];
  let active = "All";
  const filters = $("#filters");
  filters.innerHTML = tags.map((t) => `<button class="chip" type="button" aria-pressed="${t === active}">${esc(t)}</button>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.textContent;
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.textContent === active));
    document.querySelectorAll(".sheet").forEach((s) => {
      s.hidden = active !== "All" && !s.dataset.tags.split("|").includes(active);
    });
  });

  // Projects
  const list = $("#projects");
  projects.forEach((p, i) => {
    const el = document.createElement("article");
    el.className = "sheet";
    el.id = p.id;
    el.dataset.tags = (p.tags || []).join("|");
    const media = p.media || [];
    el.innerHTML = `
      <header class="sheet-head">
        <h2>${esc(p.title)}</h2>
        ${p.status ? `<span class="status">${esc(p.status)}</span>` : ""}
      </header>
      <dl class="titleblock">
        <div><dt>Project no.</dt><dd>${esc(p.no || "")}</dd></div>
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Tools</dt><dd>${esc(p.tools)}</dd></div>
      </dl>
      <div class="sheet-body">
        <div class="sheet-text">
          <p class="lead">${esc(p.summary)}</p>
          ${(p.sections || []).map((x) => `<h3>${esc(x.heading)}</h3>${x.text ? `<p>${esc(x.text)}</p>` : ""}${x.table ? tableHtml(x.table) : ""}`).join("")}
          <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>
        <div class="sheet-media">
          <div class="tabs" role="tablist">${media
            .map((m, j) => `<button class="tab" type="button" role="tab" aria-selected="${j === 0}" data-j="${j}">${esc(m.label || LABEL[m.type] || m.type)}</button>`)
            .join("")}</div>
          <div class="stage"></div>
          <div class="caption"><span class="cap-text"></span><a class="cap-open" target="_blank" rel="noopener">Open file</a></div>
        </div>
      </div>`;
    list.appendChild(el);
    if (!media.length) { $(".sheet-media", el).hidden = true; el.classList.add("text-only"); return; }
    const show = (j) => {
      el.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.j == j));
      renderMedia($(".stage", el), media[j]);
      $(".cap-text", el).textContent = media[j].caption || "";
      $(".cap-open", el).href = media[j].src;
      $(".cap-open", el).hidden = media[j].type === "pdf";
    };
    $(".tabs", el).addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) show(+t.dataset.j); });
    show(0);
  });

  function tableHtml(t) {
    const head = (t.head || []).map((h) => `<th scope="col">${esc(h)}</th>`).join("");
    const rows = (t.rows || []).map((r) => `<tr>${r.map((c, k) => (k === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join("")}</tr>`).join("");
    return `<div class="table-wrap"><table>${head ? `<thead><tr>${head}</tr></thead>` : ""}<tbody>${rows}</tbody></table></div>`;
  }

  function renderMedia(stage, m) {
    stage.innerHTML = "";
    stage.classList.toggle("is-image", m.type === "image");
    if (m.type === "image") {
      const img = new Image();
      img.src = m.src;
      img.alt = m.caption || m.label || "Image";
      img.loading = "lazy";
      stage.appendChild(img);
    } else if (m.type === "model") {
      const mv = document.createElement("model-viewer");
      mv.setAttribute("src", m.src);
      mv.setAttribute("alt", m.caption || "3D model");
      mv.setAttribute("camera-controls", "");
      mv.setAttribute("loading", "lazy");
      mv.setAttribute("touch-action", "pan-y");
      mv.setAttribute("auto-rotate", "");
      mv.setAttribute("shadow-intensity", "1");
      mv.setAttribute("exposure", "1.1");
      stage.appendChild(mv);
    } else if (m.type === "pdf") {
      renderPdf(stage, m.src);
    }
  }

  async function renderPdf(stage, src) {
    stage.innerHTML = `<div class="pdf"><div class="pdf-canvas-wrap"><canvas></canvas></div>
      <div class="pdf-bar"><button type="button" data-d="-1" aria-label="Previous page">‹</button>
      <span class="pg">–</span><button type="button" data-d="1" aria-label="Next page">›</button>
      <a href="${esc(src)}" target="_blank" rel="noopener">Full PDF</a></div></div>`;
    const lib = window.pdfjsLib;
    if (!lib) { stage.innerHTML = `<div class="fallback">PDF preview unavailable. <a href="${esc(src)}" target="_blank" rel="noopener">Open the PDF</a>.</div>`; return; }
    try {
      const data = await fetch(src).then((r) => r.arrayBuffer());
      const doc = await lib.getDocument({ data }).promise;
      let n = 1;
      const canvas = $("canvas", stage);
      const draw = async () => {
        const page = await doc.getPage(n);
        const vp = page.getViewport({ scale: 2 });
        canvas.width = vp.width; canvas.height = vp.height;
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
        $(".pg", stage).textContent = `Page ${n} of ${doc.numPages}`;
        stage.querySelector('[data-d="-1"]').disabled = n <= 1;
        stage.querySelector('[data-d="1"]').disabled = n >= doc.numPages;
      };
      $(".pdf-bar", stage).addEventListener("click", (e) => {
        const b = e.target.closest("button[data-d]");
        if (!b) return;
        n = Math.min(doc.numPages, Math.max(1, n + +b.dataset.d));
        draw();
      });
      draw();
    } catch (err) {
      stage.innerHTML = `<div class="fallback">Couldn't load this PDF. <a href="${esc(src)}" target="_blank" rel="noopener">Open it directly</a>.</div>`;
    }
  }
})();
