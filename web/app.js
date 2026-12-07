(function () {
  const PPTS = [...(window.PPTS_TEMA8_9 || []), ...(window.PPTS_TEMA12 || [])];
  const PREGUNTAS = window.PREGUNTAS_DATA || [];
  const CASOS = [...(window.CASOS_1_8 || []), ...(window.CASOS_OTROS || [])];

  const STORAGE_KEY = "gerencia_study_progress_v1";
  const THEME_KEY = "gerencia_theme_v1";

  let progress = loadProgress();
  let activeView = "inicio";
  let activePptId = PPTS[0]?.id || "";
  let activeCasoId = CASOS[0]?.id || "";
  let activeQCategory = "Todas";
  let activeCasoIndicator = "Todos";
  let activeCasoPrio = "Todas";
  let quizMode = false;
  let hideCaseSolutions = true;

  const HIGH_PRIO_IDS = new Set([
    "ef-2026-1-nexaretail", "ef-2026-1-analitica-cloud", "ef-2026-1-ia-logistica",
    "pc6-1-digimarket", "pc6-2-agrodata", "pc6-3-smartroute",
    "avanzado-1", "avanzado-2", "caso-1", "caso-2"
  ]);
  const MED_PRIO_IDS = new Set([
    "caso-3", "caso-4", "caso-5", "caso-6", "caso-7", "caso-8",
    "practico-rpa", "ejemplo-costos-tienda"
  ]);

  function getCasePrio(id) {
    if (HIGH_PRIO_IDS.has(id)) return { key: "high", label: "🔴 Prioridad Alta (Patrón Examen)", short: "ALTA", cls: "prio-high" };
    if (MED_PRIO_IDS.has(id)) return { key: "med", label: "🟡 Prioridad Media (Probable)", short: "MEDIA", cls: "prio-med" };
    return { key: "low", label: "🟢 Prioridad Base (Calentamiento)", short: "BASE", cls: "prio-low" };
  }

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }
  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    updateProgressUI();
  }
  function toggleDone(key) {
    if (progress[key]) delete progress[key];
    else progress[key] = true;
    saveProgress();
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // Navigation
  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const el = document.getElementById(`view-${viewName}`);
    if (el) el.classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Stats & Progress
  function getTotalTrackable() {
    const totalSlides = PPTS.reduce((a, p) => a + (p.slides?.length || 0), 0);
    return totalSlides + PREGUNTAS.length + CASOS.length;
  }

  function updateProgressUI() {
    const total = getTotalTrackable();
    const doneCount = Object.keys(progress).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    document.getElementById("progress-pct").textContent = `${pct}%`;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-stats").textContent = `${doneCount} de ${total} elementos estudiados`;

    // Refresh check indicators in sidebars if visible
    renderSlideIndex();
    renderCasosIndex();
  }

  function initStats() {
    const totalSlides = PPTS.reduce((a, p) => a + (p.slides?.length || 0), 0);
    document.getElementById("count-ppts").textContent = totalSlides;
    document.getElementById("count-preguntas").textContent = PREGUNTAS.length;
    document.getElementById("count-casos").textContent = CASOS.length;
    document.getElementById("stat-slides").textContent = totalSlides;
    document.getElementById("stat-preguntas").textContent = PREGUNTAS.length;
    document.getElementById("stat-casos").textContent = CASOS.length;
  }

  // ==================== PPTS ====================
  function renderPptTabs() {
    const tabs = document.getElementById("ppt-tabs");
    tabs.innerHTML = PPTS.map(
      (p) => `<button class="chip-btn ${p.id === activePptId ? "active" : ""}" data-ppt="${esc(p.id)}">${esc(p.title.split("—")[0].trim())} (${p.slides.length})</button>`
    ).join("");
    tabs.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePptId = btn.dataset.ppt;
        document.getElementById("slide-filter").value = "";
        renderPptView();
      });
    });
  }

  function getActivePpt() {
    return PPTS.find((p) => p.id === activePptId) || PPTS[0];
  }

  function renderSlideIndex() {
    const ppt = getActivePpt();
    const list = document.getElementById("slide-index");
    if (!ppt || !list) return;
    const q = (document.getElementById("slide-filter")?.value || "").toLowerCase().trim();
    const filtered = ppt.slides.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        String(s.number) === q
    );
    list.innerHTML = filtered
      .map((s) => {
        const key = `slide:${ppt.id}:${s.number}`;
        return `<button class="side-item" data-slide-jump="${s.number}">
          <span class="side-num">#${s.number}</span>
          <span>${esc(s.title)}</span>
          ${progress[key] ? '<span class="side-done">✓</span>' : ""}
        </button>`;
      })
      .join("");
    list.querySelectorAll(".side-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(`slide-card-${ppt.id}-${btn.dataset.slideJump}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderPptView() {
    renderPptTabs();
    const ppt = getActivePpt();
    if (!ppt) return;

    const banner = document.getElementById("ppt-meta-banner");
    banner.innerHTML = `
      <h3>${esc(ppt.title)}</h3>
      <p>${esc(ppt.description)} · <strong>Archivo:</strong> <code>${esc(ppt.file)}</code></p>
      ${ppt.versionNotes ? `<p class="version-note"><strong>Comparación de versiones Tema 12:</strong> ${esc(ppt.versionNotes)}</p>` : ""}
    `;

    renderSlideIndex();
    const q = (document.getElementById("slide-filter")?.value || "").toLowerCase().trim();
    const slides = ppt.slides.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        (s.meaning || "").toLowerCase().includes(q) ||
        String(s.number) === q
    );

    const container = document.getElementById("slides-container");
    container.innerHTML = slides
      .map((s) => {
        const key = `slide:${ppt.id}:${s.number}`;
        const checked = !!progress[key];
        const impItems = Array.isArray(s.important) ? s.important : [s.important].filter(Boolean);
        return `
        <article class="slide-card" id="slide-card-${esc(ppt.id)}-${s.number}">
          <div class="card-top">
            <div>
              <span class="slide-badge">Slide ${s.number}</span>
              <h3 class="slide-title">${esc(s.title)}</h3>
            </div>
            <label class="check-label">
              <input type="checkbox" data-done-key="${esc(key)}" ${checked ? "checked" : ""} />
              Estudiado
            </label>
          </div>
          <div class="slide-summary">${esc(s.summary)}</div>
          <div class="callout meaning">
            <div class="callout-title">💡 ¿Qué significa?</div>
            <div>${esc(s.meaning)}</div>
          </div>
          ${
            impItems.length
              ? `<div class="callout important">
                  <div class="callout-title">⭐ Partes importantes</div>
                  <ul>${impItems.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
                </div>`
              : ""
          }
          ${
            s.tags?.length
              ? `<div class="tag-row">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`
              : ""
          }
        </article>`;
      })
      .join("");

    container.querySelectorAll("input[data-done-key]").forEach((cb) => {
      cb.addEventListener("change", () => toggleDone(cb.dataset.doneKey));
    });
  }

  // ==================== PREGUNTAS ====================
  function renderPreguntasFilters() {
    const cats = ["Todas", ...new Set(PREGUNTAS.map((q) => q.category))];
    const bar = document.getElementById("preguntas-filters");
    bar.innerHTML = cats
      .map((c) => `<button class="chip-btn ${c === activeQCategory ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
      .join("");
    bar.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeQCategory = btn.dataset.cat;
        renderPreguntasView();
      });
    });
  }

  function renderPreguntasView() {
    renderPreguntasFilters();
    const list = PREGUNTAS.filter((q) => activeQCategory === "Todas" || q.category === activeQCategory);
    const container = document.getElementById("preguntas-container");
    container.innerHTML = list
      .map((q) => {
        const key = `pregunta:${q.id}`;
        const checked = !!progress[key];
        return `
        <article class="q-card" id="pregunta-${esc(q.id)}">
          <div class="q-header">
            <div>
              <div class="q-cat">${esc(q.category)} · Pregunta ${q.number}</div>
              <div class="q-text">${esc(q.question)}</div>
            </div>
            <label class="check-label">
              <input type="checkbox" data-done-key="${esc(key)}" ${checked ? "checked" : ""} />
              Dominada
            </label>
          </div>
          ${quizMode ? `<button class="btn secondary reveal-btn" data-reveal="${esc(q.id)}">👁️ Ver respuesta</button>` : ""}
          <div class="q-body ${quizMode ? "hidden-answer" : ""}" id="qbody-${esc(q.id)}">
            <div><strong>Respuesta sustentada:</strong> ${esc(q.answer)}</div>
            <div class="callout meaning">
              <div class="callout-title">💡 ¿Qué significa?</div>
              <div>${esc(q.meaning)}</div>
            </div>
            <div class="callout important">
              <div class="callout-title">⭐ Parte importante / Trampa común</div>
              <div>${esc(q.important)}</div>
            </div>
            <div class="tag-row">${(q.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll("input[data-done-key]").forEach((cb) => {
      cb.addEventListener("change", () => toggleDone(cb.dataset.doneKey));
    });
    container.querySelectorAll("[data-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const body = document.getElementById(`qbody-${btn.dataset.reveal}`);
        if (body) {
          const isHidden = body.classList.toggle("hidden-answer");
          btn.textContent = isHidden ? "👁️ Ver respuesta" : "🙈 Ocultar respuesta";
        }
      });
    });
  }

  // ==================== CASOS ====================
  function renderCasosIndicatorFilters() {
    const inds = ["Todos", "TCO", "ROI", "VAN", "PRI", "TIR", "Costos"];
    const prios = [
      { key: "Todas", label: "Todas las prioridades" },
      { key: "high", label: "🔴 Prioridad Alta (Fijas)" },
      { key: "med", label: "🟡 Prioridad Media" },
      { key: "low", label: "🟢 Base" }
    ];
    const bar = document.getElementById("casos-indicator-filters");
    bar.innerHTML =
      prios
        .map((p) => `<button class="chip-btn ${p.key === activeCasoPrio ? "active" : ""}" data-prio="${esc(p.key)}">${esc(p.label)}</button>`)
        .join("") +
      `<span style="width:1px; background:var(--border); margin:0 4px"></span>` +
      inds
        .map((i) => `<button class="chip-btn ${i === activeCasoIndicator ? "active" : ""}" data-ind="${esc(i)}">${esc(i)}</button>`)
        .join("");

    bar.querySelectorAll("[data-prio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCasoPrio = btn.dataset.prio;
        const filtered = getFilteredCasos();
        if (filtered.length && !filtered.some((c) => c.id === activeCasoId)) {
          activeCasoId = filtered[0].id;
        }
        renderCasosView();
      });
    });
    bar.querySelectorAll("[data-ind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCasoIndicator = btn.dataset.ind;
        const filtered = getFilteredCasos();
        if (filtered.length && !filtered.some((c) => c.id === activeCasoId)) {
          activeCasoId = filtered[0].id;
        }
        renderCasosView();
      });
    });
  }

  function getFilteredCasos() {
    const q = (document.getElementById("caso-filter")?.value || "").toLowerCase().trim();
    return CASOS.filter((c) => {
      const prioOk = activeCasoPrio === "Todas" || getCasePrio(c.id).key === activeCasoPrio;
      const indOk =
        activeCasoIndicator === "Todos" ||
        (c.indicators || []).some((x) => x.toLowerCase().includes(activeCasoIndicator.toLowerCase()));
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.numberLabel.toLowerCase().includes(q) ||
        c.enunciado.toLowerCase().includes(q);
      return prioOk && indOk && qOk;
    });
  }

  function renderCasosIndex() {
    const list = document.getElementById("casos-index");
    if (!list) return;
    const filtered = getFilteredCasos();
    const groups = [...new Set(filtered.map((c) => c.group))];
    let html = "";
    for (const g of groups) {
      html += `<div class="sidebar-group-title">${esc(g)}</div>`;
      for (const c of filtered.filter((x) => x.group === g)) {
        const key = `caso:${c.id}`;
        const pr = getCasePrio(c.id);
        html += `<button class="side-item ${c.id === activeCasoId ? "active" : ""}" data-caso-id="${esc(c.id)}" title="${esc(pr.label)}">
          <span class="prio-dot ${pr.key}"></span>
          <span class="side-num">${esc(c.numberLabel)}</span>
          <span>${esc(c.title)}</span>
          ${progress[key] ? '<span class="side-done">✓</span>' : ""}
        </button>`;
      }
    }
    list.innerHTML = html || `<div class="muted" style="padding:0.8rem">No hay casos con ese filtro.</div>`;
    list.querySelectorAll("[data-caso-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCasoId = btn.dataset.casoId;
        renderCasosIndex();
        renderCasoDetail();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderTable(tbl) {
    if (!tbl || !tbl.headers) return "";
    return `
      <div class="table-wrap">
        ${tbl.title ? `<div class="table-caption">${esc(tbl.title)}</div>` : ""}
        <table>
          <thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${(tbl.rows || []).map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function renderCasoDetail() {
    const pane = document.getElementById("caso-detail");
    const c = CASOS.find((x) => x.id === activeCasoId) || CASOS[0];
    if (!c) {
      pane.innerHTML = `<div class="case-card">No se encontraron casos cargados.</div>`;
      return;
    }
    const idx = CASOS.findIndex((x) => x.id === c.id);
    const prevCaso = idx > 0 ? CASOS[idx - 1] : null;
    const nextCaso = idx < CASOS.length - 1 ? CASOS[idx + 1] : null;
    const key = `caso:${c.id}`;
    const checked = !!progress[key];
    const pr = getCasePrio(c.id);

    pane.innerHTML = `
      <article class="case-card">
        <div class="case-header">
          <div class="case-meta-row">
            <span class="slide-badge">${esc(c.numberLabel)}</span>
            <span class="prio-pill ${pr.cls}">${esc(pr.label)}</span>
            <span class="verdict-pill ${esc(c.verdictType || "positive")}">${esc(c.verdict)}</span>
            <span class="case-source">${esc(c.sourceFile)}</span>
            <label class="check-label" style="margin-left:auto">
              <input type="checkbox" data-done-key="${esc(key)}" ${checked ? "checked" : ""} />
              Caso dominado
            </label>
          </div>
          <h2 class="case-title">${esc(c.title)}</h2>
          <div class="tag-row">${(c.indicators || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>

        <div class="case-section-title">📋 Enunciado Completo y Supuestos</div>
        <div class="case-enunciado">${esc(c.enunciado)}</div>

        ${
          c.dataTables?.length
            ? `<div class="case-section-title">📊 Datos Originales del Caso</div>${c.dataTables.map(renderTable).join("")}`
            : ""
        }

        <div class="callout meaning" style="margin-top:0.9rem">
          <div class="callout-title">❓ Qué te piden calcular / responder en este caso</div>
          <ul style="margin:0.3rem 0 0; padding-left:1.25rem; line-height:1.6">
            ${(c.steps || []).map((st) => `<li><strong>${esc(st.title)}</strong></li>`).join("")}
          </ul>
        </div>

        <div class="hero-cta" style="margin:1rem 0 0.6rem">
          <button class="btn primary" id="btn-toggle-case-sol">${hideCaseSolutions ? "📖 Ver Resolución Completa Paso a Paso" : "🙈 Ocultar Resolución"}</button>
          <button class="btn secondary" id="btn-toggle-case-mode">${hideCaseSolutions ? "🔓 Mantener soluciones siempre abiertas" : "🔒 Ocultar soluciones por defecto"}</button>
        </div>

        <div id="caso-solution-wrapper" style="display:${hideCaseSolutions ? "none" : "block"}">
          <div class="case-section-title">🧮 Resolución Paso a Paso (Completa, Sin Resumir)</div>
          ${(c.steps || [])
            .map(
              (st) => `
            <div class="step-box">
              <h3 class="step-title">${esc(st.title)}</h3>
              ${st.formula ? `<div class="formula-code">${esc(st.formula)}</div>` : ""}
              ${st.calculation ? `<div class="step-calc">${esc(st.calculation)}</div>` : ""}
              ${st.table ? renderTable(st.table) : ""}
              ${st.result ? `<div class="step-result">✅ ${esc(st.result)}</div>` : ""}
              ${
                st.meaning
                  ? `<div class="callout meaning">
                      <div class="callout-title">💡 ¿Qué significa este resultado?</div>
                      <div>${esc(st.meaning)}</div>
                    </div>`
                  : ""
              }
            </div>`
            )
            .join("")}

          <div class="callout ok">
            <div class="callout-title">🎯 Interpretación Integral y Recomendación Gerencial</div>
            <div style="white-space:pre-line">${esc(c.meaningGlobal)}</div>
          </div>

          <div class="callout important">
            <div class="callout-title">⭐ Partes Importantes y Claves para Examen</div>
            <ul>${(c.importantParts || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          </div>
        </div>

        <div class="case-nav-footer">
          ${prevCaso ? `<button class="btn secondary" data-nav-caso="${esc(prevCaso.id)}">← Anterior: ${esc(prevCaso.numberLabel)}</button>` : "<span></span>"}
          ${nextCaso ? `<button class="btn primary" data-nav-caso="${esc(nextCaso.id)}">Siguiente: ${esc(nextCaso.numberLabel)} →</button>` : ""}
        </div>
      </article>
    `;

    pane.querySelector("input[data-done-key]")?.addEventListener("change", (e) => toggleDone(e.target.dataset.doneKey));
    document.getElementById("btn-toggle-case-sol")?.addEventListener("click", (e) => {
      const wrap = document.getElementById("caso-solution-wrapper");
      if (!wrap) return;
      const show = wrap.style.display === "none";
      wrap.style.display = show ? "block" : "none";
      e.target.textContent = show ? "🙈 Ocultar Resolución" : "📖 Ver Resolución Completa Paso a Paso";
    });
    document.getElementById("btn-toggle-case-mode")?.addEventListener("click", () => {
      hideCaseSolutions = !hideCaseSolutions;
      renderCasoDetail();
    });
    pane.querySelectorAll("[data-nav-caso]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCasoId = btn.dataset.navCaso;
        renderCasosIndex();
        renderCasoDetail();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderCasosView() {
    renderCasosIndicatorFilters();
    renderCasosIndex();
    renderCasoDetail();
  }

  // ==================== GLOBAL SEARCH ====================
  function initGlobalSearch() {
    const input = document.getElementById("global-search");
    const box = document.getElementById("search-results");

    input.addEventListener("input", () => {
      const q = input.value.toLowerCase().trim();
      if (q.length < 2) {
        box.classList.add("hidden");
        return;
      }
      const hits = [];

      for (const c of CASOS) {
        if (
          c.title.toLowerCase().includes(q) ||
          c.enunciado.toLowerCase().includes(q) ||
          c.numberLabel.toLowerCase().includes(q)
        ) {
          hits.push({
            type: "Caso Resuelto",
            title: `${c.numberLabel}: ${c.title}`,
            sub: c.verdict,
            action: () => {
              activeCasoId = c.id;
              activeCasoIndicator = "Todos";
              switchView("casos");
              renderCasosView();
            }
          });
        }
      }

      for (const pr of PREGUNTAS) {
        if (pr.question.toLowerCase().includes(q) || pr.answer.toLowerCase().includes(q)) {
          hits.push({
            type: "Pregunta",
            title: `P${pr.number}: ${pr.question}`,
            sub: pr.category,
            action: () => {
              activeQCategory = "Todas";
              switchView("preguntas");
              renderPreguntasView();
              setTimeout(() => {
                document.getElementById(`pregunta-${pr.id}`)?.scrollIntoView({ behavior: "smooth" });
              }, 80);
            }
          });
        }
      }

      for (const p of PPTS) {
        for (const s of p.slides) {
          if (
            s.title.toLowerCase().includes(q) ||
            s.summary.toLowerCase().includes(q) ||
            (s.meaning || "").toLowerCase().includes(q)
          ) {
            hits.push({
              type: `${p.title.split("—")[0].trim()} · Slide ${s.number}`,
              title: s.title,
              sub: s.summary.slice(0, 85) + "...",
              action: () => {
                activePptId = p.id;
                switchView("ppts");
                renderPptView();
                setTimeout(() => {
                  document.getElementById(`slide-card-${p.id}-${s.number}`)?.scrollIntoView({ behavior: "smooth" });
                }, 80);
              }
            });
          }
        }
      }

      const top = hits.slice(0, 14);
      if (!top.length) {
        box.innerHTML = `<div class="search-item"><div class="search-item-sub">Sin resultados para "${esc(q)}"</div></div>`;
      } else {
        box.innerHTML = top
          .map(
            (h, i) => `<div class="search-item" data-hit="${i}">
              <div class="search-item-type">${esc(h.type)}</div>
              <div class="search-item-title">${esc(h.title)}</div>
              <div class="search-item-sub">${esc(h.sub)}</div>
            </div>`
          )
          .join("");
        box.querySelectorAll("[data-hit]").forEach((el) => {
          el.addEventListener("click", () => {
            top[Number(el.dataset.hit)].action();
            box.classList.add("hidden");
            input.value = "";
          });
        });
      }
      box.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) box.classList.add("hidden");
    });
  }

  // ==================== MODO EXAMEN EN CÁMARA ====================
  let simInterval = null;
  let simSeconds = 45;
  let currentTrap = null;

  function renderExamenView() {
    const data = window.EXAMEN_DATA;
    if (!data) return;

    const protoEl = document.getElementById("exam-protocol");
    if (protoEl) {
      protoEl.innerHTML = data.protocol
        .map(
          (p) => `<div class="proto-item">
            <strong>Paso ${p.step}: ${esc(p.title)}</strong>
            <div style="margin-top:0.25rem; font-size:0.88rem">${esc(p.detail)}</div>
          </div>`
        )
        .join("");
    }

    const scriptsEl = document.getElementById("exam-scripts");
    if (scriptsEl) {
      scriptsEl.innerHTML = data.oralScripts
        .map(
          (s) => `<div class="script-item">
            <strong>${esc(s.topic)}</strong>
            <div style="margin-top:0.3rem; font-size:0.88rem; font-style:italic">${esc(s.script)}</div>
          </div>`
        )
        .join("");
    }

    const trapsEl = document.getElementById("exam-traps");
    if (trapsEl) {
      trapsEl.innerHTML = data.oralTraps
        .map(
          (t, i) => `<div class="trap-item">
            <strong>${i + 1}. ${esc(t.q)}</strong>
            <div style="margin-top:0.3rem; font-size:0.89rem">${esc(t.a)}</div>
            <div style="margin-top:0.35rem; font-size:0.82rem; color:var(--imp-text)">⭐ ${esc(t.tip)}</div>
          </div>`
        )
        .join("");
    }

    const patEl = document.getElementById("exam-patterns-table");
    if (patEl) {
      const rows = CASOS.map(
        (c) => `<tr>
          <td><button class="btn-link" data-jump-caso="${esc(c.id)}" style="margin:0; font-weight:700; color:var(--primary)">${esc(c.numberLabel)}</button></td>
          <td>${esc(c.title)}</td>
          <td>${esc((c.indicators || []).join(", "))}</td>
          <td>${esc(c.verdict)}</td>
        </tr>`
      ).join("");
      patEl.innerHTML = `<div class="table-wrap">
        <table>
          <thead><tr><th>Caso</th><th>Empresa / Tema</th><th>Indicadores</th><th>Veredicto</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
      patEl.querySelectorAll("[data-jump-caso]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCasoId = btn.dataset.jumpCaso;
          activeCasoIndicator = "Todos";
          switchView("casos");
          renderCasosView();
        });
      });
    }

    // Oral Simulator
    const pool = [
      ...data.oralTraps.map((t) => ({ q: t.q, a: t.a + " (" + t.tip + ")" })),
      ...PREGUNTAS.map((p) => ({ q: p.question, a: p.answer }))
    ];
    const timerEl = document.getElementById("sim-timer");
    const qEl = document.getElementById("sim-question");
    const ansEl = document.getElementById("sim-answer-box");

    function updateTimerUI() {
      const mm = String(Math.floor(simSeconds / 60)).padStart(2, "0");
      const ss = String(simSeconds % 60).padStart(2, "0");
      timerEl.textContent = `${mm}:${ss}`;
      timerEl.classList.toggle("urgent", simSeconds <= 10);
    }
    function stopTimer() {
      if (simInterval) clearInterval(simInterval);
      simInterval = null;
    }
    function startTimer(sec) {
      stopTimer();
      simSeconds = sec;
      updateTimerUI();
      simInterval = setInterval(() => {
        if (simSeconds > 0) {
          simSeconds--;
          updateTimerUI();
        } else {
          stopTimer();
        }
      }, 1000);
    }
    function pickRandomQuestion() {
      currentTrap = pool[Math.floor(Math.random() * pool.length)];
      qEl.textContent = currentTrap.q;
      ansEl.style.display = "none";
      ansEl.innerHTML = `<div class="callout-title">✅ Respuesta Modelo para Decir en Cámara</div><div>${esc(currentTrap.a)}</div>`;
    }

    document.getElementById("sim-next")?.addEventListener("click", () => {
      pickRandomQuestion();
      startTimer(45);
    });
    document.getElementById("sim-start-30")?.addEventListener("click", () => startTimer(30));
    document.getElementById("sim-start-45")?.addEventListener("click", () => startTimer(45));
    document.getElementById("sim-stop")?.addEventListener("click", stopTimer);
    document.getElementById("sim-reveal")?.addEventListener("click", () => {
      if (!currentTrap) pickRandomQuestion();
      ansEl.style.display = ansEl.style.display === "none" ? "block" : "none";
    });
    pickRandomQuestion();

    // Defensa Oral de Caso Completo
    const oralTabs = document.getElementById("oral-case-tabs");
    const oralCtx = document.getElementById("oral-case-context");
    const oralQs = document.getElementById("oral-case-questions");
    if (oralTabs && data.oralCases?.length) {
      let activeOcId = data.oralCases[0].id;
      function renderOralCase() {
        const oc = data.oralCases.find((x) => x.id === activeOcId) || data.oralCases[0];
        oralTabs.innerHTML = data.oralCases
          .map((x, idx) => `<button class="chip-btn ${x.id === activeOcId ? "active" : ""}" data-oc="${esc(x.id)}">Caso Oral ${idx + 1}</button>`)
          .join("");
        oralTabs.querySelectorAll("[data-oc]").forEach((b) => {
          b.addEventListener("click", () => {
            activeOcId = b.dataset.oc;
            renderOralCase();
          });
        });
        oralCtx.textContent = `${oc.title}\n\n${oc.context}`;
        oralQs.innerHTML = oc.questions
          .map(
            (item, i) => `<div class="trap-item">
              <strong>${esc(item.q)}</strong>
              <div style="margin-top:0.45rem">
                <button class="btn secondary" data-oc-rev="${i}" style="padding:0.32rem 0.7rem; font-size:0.8rem">👁️ Ver respuesta oral 20/20</button>
              </div>
              <div class="callout ok" id="oc-ans-${i}" style="display:none; margin-top:0.55rem">${esc(item.a)}</div>
            </div>`
          )
          .join("");
        oralQs.querySelectorAll("[data-oc-rev]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const box = document.getElementById(`oc-ans-${btn.dataset.ocRev}`);
            if (box) {
              const show = box.style.display === "none";
              box.style.display = show ? "block" : "none";
              btn.textContent = show ? "🙈 Ocultar respuesta" : "👁️ Ver respuesta oral 20/20";
            }
          });
        });
      }
      renderOralCase();
    }

    const cluesEl = document.getElementById("exam-clues-grid");
    if (cluesEl && data.examClues?.length) {
      cluesEl.innerHTML = data.examClues
        .map(
          (c) => `<div class="trap-item">
            <strong>${esc(c.title)}</strong>
            <div style="margin-top:0.3rem; font-size:0.86rem; color:var(--muted)"><em>Indicio:</em> ${esc(c.clue)}</div>
            <div style="margin-top:0.3rem; font-size:0.88rem"><strong>Cómo resolverlo:</strong> ${esc(c.action)}</div>
          </div>`
        )
        .join("");
    }
  }

  // ==================== DRAWER TEORÍA ====================
  function initTheoryDrawer() {
    const drawer = document.getElementById("theory-drawer");
    const backdrop = document.getElementById("theory-backdrop");
    const toggleBtn = document.getElementById("theory-toggle");
    const closeBtn = document.getElementById("theory-close");
    if (!drawer || !backdrop) return;

    function setDrawer(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      backdrop.classList.toggle("hidden", !open);
    }

    toggleBtn?.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
    closeBtn?.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
    });
  }

  // ==================== INIT ====================
  function init() {
    initTheme();
    initStats();
    initGlobalSearch();
    initTheoryDrawer();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => switchView(el.dataset.goto));
    });
    document.getElementById("brand-home").addEventListener("click", () => switchView("inicio"));

    document.getElementById("reset-progress").addEventListener("click", () => {
      if (confirm("¿Reiniciar todo tu progreso de estudio marcado?")) {
        progress = {};
        saveProgress();
        renderPptView();
        renderPreguntasView();
        renderCasosView();
      }
    });

    document.getElementById("slide-filter").addEventListener("input", () => renderPptView());
    document.getElementById("caso-filter").addEventListener("input", () => renderCasosIndex());

    document.getElementById("toggle-quiz-mode").addEventListener("click", (e) => {
      quizMode = !quizMode;
      e.target.textContent = quizMode
        ? "👁️ Modo Estudio activo (Mostrar todas)"
        : "🙈 Modo Estudio: Ocultar respuestas";
      renderPreguntasView();
    });

    renderPptView();
    renderPreguntasView();
    renderCasosView();
    renderExamenView();
    if (typeof window.initCalculator === "function") window.initCalculator();
    if (typeof window.initPractica === "function") window.initPractica();

    // Tabs de Examen Final 2026-II
    const finalTabs = document.querySelectorAll("[data-final-tab]");
    finalTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        finalTabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const id = btn.dataset.finalTab;
        ["sim", "real", "tips"].forEach((k) => {
          const panel = document.getElementById(`final-panel-${k}`);
          if (panel) panel.style.display = k === id ? "block" : "none";
        });
      });
    });
    // Inyectar la resolución completa paso a paso (de casos_otros.js) en #ef1-sol-1, #ef1-sol-2, #ef1-sol-3
    const ef1Map = [
      { id: "ef-2026-1-nexaretail", target: "ef1-sol-1" },
      { id: "ef-2026-1-analitica-cloud", target: "ef1-sol-2" },
      { id: "ef-2026-1-ia-logistica", target: "ef1-sol-3" }
    ];
    for (const item of ef1Map) {
      const box = document.getElementById(item.target);
      const c = CASOS.find((x) => x.id === item.id);
      if (box && c) {
        box.className = "";
        box.innerHTML = `
          ${c.dataTables?.length ? c.dataTables.map(renderTable).join("") : ""}
          <div class="case-section-title">🧮 Resolución Completa Paso a Paso</div>
          ${(c.steps || [])
            .map(
              (st) => `<div class="step-box">
                <h4 class="step-title">${esc(st.title)}</h4>
                ${st.formula ? `<div class="formula-code">${esc(st.formula)}</div>` : ""}
                ${st.calculation ? `<div class="step-calc">${esc(st.calculation)}</div>` : ""}
                ${st.result ? `<div class="step-result">✅ ${esc(st.result)}</div>` : ""}
                ${st.meaning ? `<div class="callout meaning"><div class="callout-title">💡 ¿Qué significa?</div><div>${esc(st.meaning)}</div></div>` : ""}
              </div>`
            )
            .join("")}
          <div class="callout ok"><div class="callout-title">🎯 Conclusión Detallada</div><div style="white-space:pre-line">${esc(c.meaningGlobal)}</div></div>
          <div class="callout important"><div class="callout-title">⭐ Claves y Trampas</div><ul>${(c.importantParts || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
        `;
      }
    }

    updateProgressUI();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
