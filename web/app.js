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
  let activeCasoFam = "Todas";
  let quizMode = false;
  let hideCaseSolutions = true;

  const CASE_FAMILIES = [
    {
      cls: "fam-p1",
      short: "P1 Costos",
      colorName: "Morado",
      title: "🟣 Patrón 1 (Tipo P1 Final · 7 pts): Costos Fijos, Variables, Escalamiento y Margen",
      pattern: "Compara SaaS vs. Plataforma Propia Cloud en 1 año con volumen creciente por tramos (meses 1–4, 5–8 y 9–12).",
      traps: "1) Costos mensuales siempre × 12; auto-scaling desde mes 9 = × 4. 2) Verifica el volumen del mes 9–12 antes de sumar el fee por picos (> X trans/mes): si no lo supera, es 0.",
      starter: "“Se recomienda la Opción B (Propia Cloud) porque, pese a su mayor desarrollo inicial, el alto volumen anual hace que su menor costo variable compense desde el Año 1, logrando menor costo total y mayor margen operativo.”",
      ids: ["ef-2026-1-nexaretail", "ef-sim2-p1-andespay", "pc6-1-digimarket", "ejemplo-costos-tienda"]
    },
    {
      cls: "fam-p2",
      short: "P2 TCO/VAN",
      colorName: "Azul",
      title: "🔵 Patrón 2 (Tipo P2 Final · 8 pts): Proyecto Completo TCO · ROI · VAN · TIR · Sensibilidad",
      pattern: "Evalúa un proyecto TI a 4–6 años con inversión inicial (I₀), costos operativos (a veces mensuales por tramo años 1–2 vs 3–5, o con extraordinario Año 3 / valor residual Año 5), beneficios y estrés (−15%).",
      traps: "1) Mensuales × 12 por cada tramo. 2) En sensibilidad −15% reduce SOLO beneficios (× 0.85); costos operativos NO cambian. 3) Si preguntan '¿sigue siendo positivo?', verifica si en base YA era negativo.",
      starter: "“Con TCO de [monto] y beneficios de [monto], el ROI es [X]%, el VAN al [k]% es [monto] y la TIR es [Y]%. Ante sensibilidad −15%, el VAN [se mantiene positivo / cae a negativo], por lo que recomiendo [aprobar / aprobar condicionado a piloto / rechazar].”",
      ids: ["ef-2026-1-analitica-cloud", "ef-sim2-p2-pacifico-norte", "pc6-2-agrodata", "caso-1", "caso-2", "avanzado-1", "avanzado-2", "practico-rpa", "ejemplo-tco-roi"]
    },
    {
      cls: "fam-p3",
      short: "P3 PRI/VAN",
      colorName: "Verde",
      title: "🟢 Patrón 3 (Tipo P3 Final · 5 pts): Flujos Netos · PRI · ROI · VAN · TIR (< k o > k)",
      pattern: "Te dan inversión inicial y flujos proyectados a 5 años para sacar PRI, ROI, VAN, TIR y decidir estratégicamente (IA, inventarios, cloud).",
      traps: "1) Si debajo de 'Beneficios netos' aparecen costos adicionales anuales, RÉSTALOS antes de PRI y VAN, y súmalos al TCO para el ROI. 2) Trampa estrella: ROI positivo con VAN negativo ocurre cuando 0% < TIR < k.",
      starter: "“El proyecto recupera en [X] años (PRI) y muestra ROI de [Y]%; sin embargo, al descontar al [k]% el VAN es [monto] (TIR [Z]%). Por ello, [se aprueba / no debe aprobarse tal cual y conviene ejecutarlo por fases o piloto MVP].”",
      ids: ["ef-2026-1-ia-logistica", "ef-sim2-p3-transandina", "pc6-3-smartroute", "caso-4", "caso-6", "caso-8", "ejemplo-van-pri"]
    },
    {
      cls: "fam-ab",
      short: "A vs B",
      colorName: "Naranja",
      title: "🟠 Patrón 4 (Comparativo A vs B): TCO Bruto vs. TCO Neto vs. ROI",
      pattern: "Compara dos alternativas a 5 años sin tasa de descuento (On-Premise vs Cloud, Nube Privada vs Pública, IA Propia vs Servicio) y ROI anual rápido.",
      traps: "1) NO elijas automáticamente el menor TCO bruto: solo manda si ambas opciones dan el mismo beneficio. 2) Un TCO neto negativo (−) es BUENO (beneficios > costos). 3) Usa siempre TCO bruto en el denominador del ROI.",
      starter: "“Recomiendo la Alternativa B frente a la A: aunque A tenga menor TCO bruto, B genera beneficios muy superiores, logrando un TCO neto negativo (excedente neto) y un ROI claramente mayor, además de mejor escalabilidad.”",
      ids: ["caso-3", "caso-5", "caso-7", "practico-roi-ti"]
    }
  ];

  function getCaseFamily(id) {
    return CASE_FAMILIES.find((f) => f.ids.includes(id)) || CASE_FAMILIES[1];
  }

  const HIGH_PRIO_IDS = new Set([
    "ef-2026-1-nexaretail", "ef-2026-1-analitica-cloud", "ef-2026-1-ia-logistica",
    "ef-sim2-p1-andespay", "ef-sim2-p2-pacifico-norte", "ef-sim2-p3-transandina",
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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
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
    let saved = "light";
    try {
      saved = localStorage.getItem(THEME_KEY) || "light";
    } catch {}
    document.documentElement.setAttribute("data-theme", saved);
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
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
      const famOk = activeCasoFam === "Todas" || getCaseFamily(c.id).cls === activeCasoFam;
      const indOk =
        activeCasoIndicator === "Todos" ||
        (c.indicators || []).some((x) => x.toLowerCase().includes(activeCasoIndicator.toLowerCase()));
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.numberLabel.toLowerCase().includes(q) ||
        c.enunciado.toLowerCase().includes(q);
      return prioOk && famOk && indOk && qOk;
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
        const fam = getCaseFamily(c.id);
        html += `<button class="side-item side-case-card ${fam.cls} ${c.id === activeCasoId ? "active" : ""}" data-caso-id="${esc(c.id)}" title="${esc(fam.title)} | ${esc(pr.label)}">
          <div class="side-case-meta">
            <span class="prio-dot ${pr.key}"></span>
            <span class="side-num">${esc(c.numberLabel)}</span>
            <span class="fam-tag ${fam.cls}">${esc(fam.short)}</span>
            ${progress[key] ? '<span class="side-done">✓</span>' : ""}
          </div>
          <div class="side-case-title">${esc(c.title)}</div>
        </button>`;
      }
    }
    list.innerHTML = html || `<div class="muted" style="padding:0.8rem">No hay casos con ese filtro.</div>`;
    list.querySelectorAll("[data-caso-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCasoId = btn.dataset.casoId;
        document.querySelectorAll("#casos-sidebar-tabs [data-side-tab]").forEach((b) => {
          b.classList.toggle("active", b.dataset.sideTab === "casos");
        });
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

  function getCaseResponseStarter(c) {
    const id = c.id || "";
    const inds = (c.indicators || []).join(" ").toLowerCase();
    const verd = (c.verdict || "").toLowerCase();

    if (id === "ef-2026-1-ia-logistica" || id === "ef-sim2-p3-transandina") {
      const isTrans = id === "ef-sim2-p3-transandina";
      return {
        starter: isTrans
          ? "“Aunque el proyecto muestra un ROI nominal positivo (+26.32%) y recupera la inversión en 4.12 años, NO debe aprobarse en su versión actual porque al descontar los flujos al 11% obtiene un VAN negativo (−USD 3,221.41) y una TIR de 9.28% (< 11%). Recomiendo replantearlo mediante un piloto/MVP de menor inversión inicial o negociar los costos operativos de los años 4 y 5.”"
          : "“Aunque el proyecto presenta un ROI nominal positivo (+22.30%) y recupera la inversión en 4.25 años, NO debe aprobarse en su versión actual porque al descontar los flujos al 10% obtiene un VAN negativo (−USD 3,537.67) y una TIR de 7.86% (< 10%). Por ello, recomiendo replantear el alcance por fases (MVP/piloto) o negociar la inversión inicial y los costos operativos de los años 4 y 5.”",
        trapQ: isTrans
          ? "¿Cómo es posible que el ROI sea +26.32% y el VAN sea negativo (−USD 3,221.41)?"
          : "¿Cómo es posible que el ROI sea +22.30% y el VAN sea negativo?",
        trapA: isTrans
          ? "Porque el ROI ignora el valor del dinero en el tiempo; al restar los costos adicionales y llegar los flujos fuertes recién en los años 4 y 5, la rentabilidad real (TIR = 9.28%) es menor al 11% exigido (0% < TIR < k)."
          : "Porque el ROI no descuenta el valor del dinero en el tiempo; al haber costos adicionales y concentrarse los flujos fuertes recién en los años 4 y 5, la rentabilidad real (TIR = 7.86%) queda por debajo del 10% exigido (0% < TIR < k)."
      };
    }
    if (id === "ef-sim2-p2-pacifico-norte") {
      return {
        starter:
          "“En el escenario base el proyecto es viable (VAN +USD 14,701.75 al 11%, TIR 19.95% > 11%, ROI +19.33%), pero NO debe aprobarse a ciegas porque ante una caída del 15% en beneficios el VAN se vuelve negativo (−USD 13,963.08). Recomiendo aprobación condicionada a un piloto/PoC para validar beneficios, control FinOps del gasto cloud mensual y controles de ciberseguridad.”",
        trapQ: "Si en escenario base el VAN es +USD 14,701.75 y la TIR es 19.95%, ¿por qué no aprobarlo de frente?",
        trapA:
          "Porque VAN > 0 es necesario pero no suficiente: el análisis de sensibilidad demuestra que los costos mensuales fijos hacen al proyecto vulnerable a una caída del 15% en beneficios (el VAN cae a −USD 13,963.08)."
      };
    }
    if (id === "ef-2026-1-analitica-cloud") {
      return {
        starter:
          "“El proyecto NO es financieramente viable y debe RECHAZARSE en sus condiciones actuales, porque los costos operativos mensuales en cloud superan los beneficios en los primeros 4 años, produciendo un ROI negativo (−25.80%) y un VAN negativo (−USD 55,473.95 al 11%). Ante una caída adicional del 15% en beneficios, el VAN no solo no es positivo sino que empeora a −USD 73,508.21.”",
        trapQ: "¿Por qué la pregunta 2.4 dice '¿el VAN sigue siendo positivo?' si ya era negativo?",
        trapA:
          "Es una trampa clásica de redacción para comprobar si realmente calculaste el escenario base. Responde directo: 'No, el VAN ya era negativo en el escenario base (−USD 55,473.95) y con −15% empeora a −USD 73,508.21'."
      };
    }
    if (id === "practico-roi-ti") {
      return {
        starter:
          "“Se recomienda APROBAR los proyectos con ROI positivo elevado en Año 1 (Chatbot +60% y Migración Cloud +30%), pero NO rechazar automáticamente el sistema de inventarios por tener ROI −10% en el primer año, ya que su inversión inicial es única y requiere evaluación multianual (2–3 años).”",
        trapQ: "¿Un ROI negativo en el Año 1 significa siempre que el proyecto es malo?",
        trapA:
          "No. En proyectos estructurales con inversión única (ERP, inventarios), el Año 1 suele reflejar recuperación incompleta; hay que proyectar el horizonte completo (3–5 años) y calcular VAN y PRI."
      };
    }
    if (inds.includes("tco neto") || id === "caso-3" || id === "caso-5" || id === "caso-7") {
      return {
        starter:
          `“Se recomienda seleccionar la alternativa ganadora (${c.verdict}). Aunque la otra alternativa pueda mostrar un menor TCO bruto o menor costo anual en algún rubro, decidir solo por TCO bruto sería un error porque ignora los beneficios generados: la opción elegida logra un TCO neto mucho más favorable (negativo, lo que indica excedente neto) y un ROI superior, además de mejor escalabilidad.”`,
        trapQ: "¿Por qué NO elegiste la alternativa que tenía menor TCO bruto?",
        trapA:
          "Porque el menor TCO bruto solo decide cuando ambas alternativas entregan exactamente el mismo beneficio. Cuando los beneficios son distintos, manda el TCO neto más negativo y el mayor ROI (junto con controles de riesgo cloud/IA)."
      };
    }
    if (inds.includes("costos fijos") || inds.includes("escalamiento") || id === "ejemplo-costos-tienda" || id === "pc6-1-digimarket" || id === "ef-2026-1-nexaretail") {
      return {
        starter:
          `“Se recomienda elegir la opción más rentable (${c.verdict}). Aunque exige un mayor costo fijo inicial (desarrollo/infraestructura), el volumen anual de transacciones hace que su menor costo variable por transacción compense ampliamente esa diferencia desde el primer año, logrando menor costo total y mayor margen operativo retenido.”`,
        trapQ: "¿Cuándo convendría cambiar de decisión y elegir la opción SaaS?",
        trapA:
          "Solo si el volumen real de ventas/transacciones fuera mucho menor al proyectado (donde pesa más el costo fijo inicial) o si la empresa no contara con equipo técnico ni capital para desarrollar y mantener la plataforma propia."
      };
    }
    if (id === "ejemplo-tco-roi") {
      return {
        starter:
          "“Se recomienda APROBAR la migración a Cloud porque el proyecto es económicamente viable: con un TCO de USD 39,000 frente a USD 51,000 en beneficios brutos a 3 años, genera una ganancia neta de USD 12,000 y un ROI estándar de 30.77% (69.23% si se usa la variante del documento del docente).”",
        trapQ: "¿Cuál fórmula de ROI debo usar si hay dos variantes?",
        trapA:
          "Usa siempre la fórmula estándar del curso: ROI = [(Beneficios − TCO) / TCO] × 100 = 30.77%, porque descuenta tanto la inversión inicial como los costos operativos. Si mencionas la del Word (69.23%), aclara que esa fórmula resta solo los costos operativos en el numerador."
      };
    }
    if (verd.includes("no viable") || verd.includes("rechazar")) {
      return {
        starter:
          `“El proyecto NO debe aprobarse en su versión actual (${c.verdict}), porque no cumple el criterio principal de creación de valor (VAN > 0). Se recomienda reformular el alcance, reducir la inversión inicial o ejecutar un piloto acotado.”`,
        trapQ: "¿Qué propondrías en lugar de simplemente rechazar?",
        trapA:
          "Plantear una ejecución por fases (MVP), migrar a un esquema SaaS con menor inversión inicial o renegociar costos operativos con el proveedor antes de volver a evaluar el VAN."
      };
    }
    return {
      starter:
        `“Se recomienda APROBAR el proyecto porque es financieramente viable y cumple los criterios clave (${c.verdict}): crea riqueza real a valor presente (VAN > 0), su rentabilidad interna (TIR) supera la tasa mínima exigida y recupera la inversión dentro del plazo permitido. Como cierre de Gerencia Informática, recomiendo acompañarlo con control de costos FinOps, gestión del cambio y controles de ciberseguridad y privacidad.”`,
      trapQ: "¿Basta con que el VAN y el ROI sean positivos para aprobar sin condiciones?",
      trapA:
        "No. VAN > 0 es condición necesaria pero no suficiente: también debes validar que el PRI cumpla la política de liquidez, revisar sensibilidad (−15% en beneficios) y exigir controles ante riesgos de seguridad, privacidad y vendor lock-in."
    };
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

          ${(() => {
            const st = getCaseResponseStarter(c);
            return `<div class="callout meaning">
              <div class="callout-title">✍️ Cómo Iniciar tu Respuesta en Examen (y Pregunta Trampa de Este Caso)</div>
              <div style="margin-bottom:0.55rem"><strong>Frase lista para empezar:</strong> <em>${esc(st.starter)}</em></div>
              <div><strong>⚡ Trampa probable:</strong> ${esc(st.trapQ)}<br><strong>↳ Cómo responder:</strong> ${esc(st.trapA)}</div>
            </div>`;
          })()}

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

    const rememberBtn = document.getElementById("remember-toggle");
    const patronBtn = document.getElementById("patron-toggle");
    const drawerTitle = document.getElementById("drawer-title-text");
    const theoryBody = document.getElementById("drawer-theory-body");
    const formulasBody = document.getElementById("drawer-formulas-body");
    const rememberBody = document.getElementById("drawer-remember-body");
    const patronBody = document.getElementById("drawer-patron-body");
    const drawerTabBtns = document.querySelectorAll("[data-drawer-tab]");

    const TAB_TITLES = {
      theory: "📖 Guía Teórica Rápida (10 Conceptos)",
      formulas: "🧮 Fórmulas Clave del Examen (P1, P2, P3 y TIR)",
      remember: "📌 RECORDAR — Datitos Fijos y Trampas",
      patron: "🎯 Patrón del Prof. Miguel Velarde (4 Familias)"
    };
    let activeDrawerTab = "theory";

    function setDrawerTab(tab) {
      activeDrawerTab = tab;
      drawerTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.drawerTab === tab));
      if (theoryBody) theoryBody.style.display = tab === "theory" ? "block" : "none";
      if (formulasBody) formulasBody.style.display = tab === "formulas" ? "block" : "none";
      if (rememberBody) rememberBody.style.display = tab === "remember" ? "block" : "none";
      if (patronBody) patronBody.style.display = tab === "patron" ? "block" : "none";
      if (drawerTitle) drawerTitle.textContent = TAB_TITLES[tab] || TAB_TITLES.theory;
    }

    function openOrToggleTab(tab) {
      const wasOpen = drawer.classList.contains("open");
      const sameTab = activeDrawerTab === tab;
      setDrawerTab(tab);
      setDrawer(!(wasOpen && sameTab));
    }

    drawerTabBtns.forEach((b) => b.addEventListener("click", () => setDrawerTab(b.dataset.drawerTab)));
    toggleBtn?.addEventListener("click", () => openOrToggleTab("theory"));
    rememberBtn?.addEventListener("click", () => openOrToggleTab("remember"));
    patronBtn?.addEventListener("click", () => openOrToggleTab("patron"));
    closeBtn?.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
    });

    // Expose close helper for case jumps from Patron tab
    window.__closeRightDrawer = () => setDrawer(false);
  }

  const RECORDAR_ITEMS = [
    {
      warn: true,
      title: "1. ¿Basta VAN > 0 para aprobar?",
      text: "NO. VAN > 0 es condición necesaria pero no suficiente: también debes validar que el PRI cumpla la política de liquidez, revisar sensibilidad (−15% en beneficios) y exigir controles ante riesgos de seguridad, privacidad y vendor lock-in."
    },
    {
      warn: true,
      title: "2. ROI positivo (+) pero VAN negativo (−)",
      text: "Ocurre cuando 0% < TIR < k. El ROI suma dinero nominal sin descontar el tiempo; al descontar con k, los flujos llegan muy tarde y el proyecto destruye valor (ej. Examen Final P3: ROI +22.30%, TIR 7.86% < 10%, VAN −3,537.67)."
    },
    {
      warn: true,
      title: "3. ¿Cuándo manda el menor TCO bruto?",
      text: "SOLO cuando ambas alternativas entregan exactamente el mismo beneficio. Si los beneficios son distintos, elige por TCO neto más negativo y mayor ROI (Casos 3, 5 y 7)."
    },
    {
      warn: false,
      title: "4. TCO neto negativo (−) ¡ES BUENO!",
      text: "TCO neto = TCO bruto − Beneficios. Si sale negativo significa que los beneficios acumulados superaron todos los costos y dejan excedente neto."
    },
    {
      warn: true,
      title: "5. ¿Un PRI corto salva un VAN negativo?",
      text: "NUNCA. El PRI solo mide velocidad de recuperación (liquidez); el VAN manda en creación de valor."
    },
    {
      warn: true,
      title: "6. VAN positivo (+) pero PRI > límite",
      text: "No aprobar tal cual (incumple política de liquidez). Propón ejecutar por fases (MVP), esquema SaaS (menor I₀) o validar adopción temprana."
    },
    {
      warn: false,
      title: "7. Orden jerárquico de decisión",
      text: "1° VAN (> 0) → 2° PRI (≤ política) → 3° TIR (> k) / ROI → 4° TCO → 5° Sensibilidad y Riesgos TI."
    },
    {
      warn: false,
      title: "8. Costo Extraordinario vs. Valor Residual",
      text: "Extraordinario: suma al TCO y RESTA al flujo de ese año (ej. Año 3). Valor residual: SUMA como ingreso en el último año (y se descuenta en VAN). NUNCA restes el VR del Año 0."
    },
    {
      warn: true,
      title: "9. Trampa de 'beneficios netos' + costos abajo",
      text: "Si el enunciado dice 'beneficios netos' pero debajo agrega 'costos adicionales de operación', SÍ debes restarlos (Examen Final P3). Solo no restas nada si aclara 'flujos netos ya descontados'."
    },
    {
      warn: true,
      title: "10. Costos mensuales y fees por picos",
      text: "Costos mensuales siempre × 12 (o × meses activos, ej. meses 9–12 = × 4). Verifica el volumen antes de aplicar un fee por picos (si 49,896 < 55,000 → NO se cobra)."
    },
    {
      warn: true,
      title: "11. Sensibilidad (−15%) y trampa de redacción",
      text: "Multiplica SOLO los beneficios operativos × 0.85 (costos, extraordinario y VR NO cambian). Si preguntan '¿sigue siendo positivo?', revisa si en base YA era negativo (Examen Final P2)."
    },
    {
      warn: false,
      title: "12. Beneficios de IA no demostrados",
      text: "Separa beneficios duros (ahorros medibles) de blandos (ventas estimadas), corre sensibilidad pesimista y exige un piloto/PoC de 60–90 días antes de escalar."
    },
    {
      warn: false,
      title: "13. ROI negativo solo en Año 1",
      text: "No rechaces proyectos estructurales (ERP, inventarios) solo por ROI negativo en Año 1: la inversión inicial no se repite; evalúa en 3–5 años."
    },
    {
      warn: false,
      title: "14. Cierre obligatorio de Gerencia TI",
      text: "Condiciona siempre a: ciberseguridad, privacidad de datos, SLA con cláusula de salida (evitar vendor lock-in), control FinOps en nube y gestión del cambio."
    },
    {
      warn: true,
      title: "15. Cómo hallar la TIR en 3 pasos ('Frío / Caliente')",
      text: "Usa la MISMA fórmula del VAN probando 2 tasas: si tu VAN salió POSITIVO (+) → SUBE la tasa; si salió NEGATIVO (−) → BAJA la tasa (salta de 3–5% si el VAN es chiquito, o de 10% en 10% si es grande) hasta atrapar un VAN₁ positivo (k₁) y un VAN₂ negativo (k₂)."
    },
    {
      warn: false,
      title: "16. Fórmula de Interpolación de la TIR + Atajos",
      text: "TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ ÷ (VAN₁ + |VAN₂|)] (abajo SIEMPRE se suman sin el menos). Atajos: con 1 solo año despeja directo TIR = (FC₁ ÷ I₀) − 1; en Excel usa =TIR(rango) con −I₀ en negativo."
    },
    {
      warn: true,
      title: "17. Atajo de 5 seg para saber qué tasa probar en la TIR",
      text: "NO necesitas adivinar el entero exacto (ej. 19%): usa tu VAN que ya calculaste (ej. 11%) y haz UN solo salto redondo (ej. 20%) e interpola directo. Para saber a qué número redondo saltar: calcula (Flujo promedio anual ÷ I₀) y sácale la mitad (para 5 años)."
    }
  ];

  function buildTeoriaRecordarMainHTML(opts = {}) {
    const p = opts.prefix || "teo";
    const cardsHtml = RECORDAR_ITEMS.map(
      (item) => `<div class="remember-card ${item.warn ? "warn" : ""}" data-rec-warn="${item.warn ? "1" : "0"}">
        <strong>${esc(item.title)}</strong>
        <div>${esc(item.text)}</div>
      </div>`
    ).join("");

    return `
      ${
        opts.showBackBtn
          ? `<div class="case-card" style="padding:0.85rem 1.15rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem">
              <div><strong>📌 Modo Teoría &amp; RECORDAR en Área Principal</strong> <span class="muted">— Selecciona cualquier caso a la izquierda o vuelve al caso actual.</span></div>
              <button class="btn primary" id="btn-back-to-caso">← Volver al caso seleccionado</button>
            </div>`
          : ""
      }

      <!-- 0. INTRODUCCIÓN BÁSICA -->
      <article class="case-card teo-section" id="${p}-intro">
        <div class="case-meta-row">
          <span class="slide-badge">Paso 0 · Introducción Básica</span>
          <span class="fam-tag fam-p1">Base para entender todo</span>
        </div>
        <h3 class="case-title">0. Introducción: ¿De qué trata Gerencia Informática y cómo encaja todo?</h3>
        <div class="callout meaning" style="margin-top:0.5rem">
          <div class="callout-title">🧭 La idea central del curso (en español simple)</div>
          <div>
            En una empresa, <strong>TI ya no es solo "el área que arregla computadoras" (centro de costos)</strong>: hoy es un <strong>habilitador de valor de negocio</strong>. Antes de aprobar un proyecto (Cloud, ERP, IA, RPA, IoT o tercerizar un servicio), un Gerente de TI debe responder 3 grandes preguntas:
            <ul style="margin:0.4rem 0 0; padding-left:1.2rem; line-height:1.6">
              <li><strong>¿Está alineado con la estrategia del negocio?</strong> → <em>Tema 9 (PETI y Gobierno TI)</em>.</li>
              <li><strong>¿Lo hacemos internamente o con un tercero/proveedor?</strong> → <em>Tema 8 (Outsourcing, Contratos, SLA y Salida)</em>.</li>
              <li><strong>¿Conviene económicamente y crea riqueza real?</strong> → <em>Tema 12 (Costos, TCO, ROI, PRI, VAN, TIR y Sensibilidad)</em>.</li>
            </ul>
          </div>
        </div>

        <div class="teo-concepts-grid">
          <div class="teo-pill-box">
            <strong>💡 CAPEX vs. OPEX (Inversión vs. Gasto)</strong>
            <ul>
              <li><strong>CAPEX (Capital):</strong> Compras fuertes iniciales de activos (servidores propios, licencias perpetuas, desarrollo inicial). Exige mucha caja en el Año 0.</li>
              <li><strong>OPEX (Operativo):</strong> Pagos recurrentes mensuales/anuales por uso (suscripción Cloud/SaaS, soporte, energía). Baja la inversión inicial, pero suma año tras año.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>💡 Costos Fijos, Variables y Semivariables</strong>
            <ul>
              <li><strong>Fijos (CF):</strong> No cambian si vendes más o menos (suscripción base, hosting, desarrollo, soporte mensual × 12).</li>
              <li><strong>Variables (CV):</strong> Crecen directo por cada transacción o pedido (ej. USD 0.11 × volumen total).</li>
              <li><strong>Semivariables / Escalonados:</strong> Saltan por tramos o condición (ej. auto-scaling desde mes 9 = × 4, o fee por picos si supera X trans/mes).</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>💡 Extraordinario vs. Valor Residual (VR)</strong>
            <ul>
              <li><strong>Costo Extraordinario:</strong> Gasto único en un año intermedio (ej. ciberseguridad en Año 3). <strong>Suma al TCO y RESTA</strong> al flujo de ese año.</li>
              <li><strong>Valor Residual (VR):</strong> Plata que recuperas vendiendo equipos al final (Año N). <strong>SUMA como ingreso</strong> en el último año (nunca se resta del Año 0).</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>💡 Valor del Dinero en el Tiempo (Tasa k y VP)</strong>
            <ul>
              <li>Un dólar hoy vale <strong>más</strong> que un dólar en 5 años (por inflación, riesgo y costo de oportunidad).</li>
              <li>La <strong>tasa de descuento (k)</strong> es el rendimiento mínimo anual que exige la empresa. Dividir entre <code>(1 + k)ᵗ</code> convierte dinero futuro en dinero de <strong>HOY (Valor Presente)</strong>.</li>
            </ul>
          </div>
        </div>
      </article>

      <!-- 1. TEMA 12 -->
      <article class="case-card teo-section" id="${p}-t12">
        <div class="case-meta-row">
          <span class="slide-badge">Asunto 1 · Tema 12 (Peso Principal del Examen)</span>
          <span class="fam-tag fam-p2">Gestión Financiera de TI</span>
        </div>
        <h3 class="case-title">1. Gestión Financiera de TI: Los Indicadores y Conceptos Clave</h3>
        <div class="teo-concepts-grid">
          <div class="teo-pill-box">
            <strong>📊 TCO (Costo Total de Propiedad)</strong>
            <ul>
              <li><strong>TCO Bruto:</strong> Todo lo que cuesta la tecnología en su ciclo de vida (<code>I₀ + Σ CO + Extraord.</code>).</li>
              <li><strong>TCO Neto:</strong> <code>TCO Bruto − Beneficios</code>. Si sale <strong>negativo (−) es BUENO</strong> (los beneficios superaron al costo).</li>
              <li><strong>Regla:</strong> Menor TCO bruto solo decide si ambas opciones dan exactamente el mismo beneficio.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>📈 ROI, PRI, VAN, TIR, PI y CAE</strong>
            <ul>
              <li><strong>ROI:</strong> % de ganancia nominal sobre TCO bruto. <em>Vacío:</em> ignora el tiempo.</li>
              <li><strong>PRI (Payback):</strong> Años para recuperar I₀ (mide <strong>liquidez</strong>). Descontado siempre es mayor que simple.</li>
              <li><strong>VAN:</strong> Criterio rey (<code>VAN &gt; 0</code> crea riqueza real hoy).</li>
              <li><strong>TIR:</strong> Rentabilidad anual real (<code>TIR &gt; k</code> equivale a <code>VAN &gt; 0</code>).</li>
              <li><strong>PI (Índice Rentabilidad):</strong> <code>Σ VP ÷ I₀</code> (prioriza cuando hay presupuesto limitado). <strong>CAE:</strong> compara proyectos con vidas útiles distintas.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>☁️ FinOps, TBM, Showback y Chargeback</strong>
            <ul>
              <li><strong>FinOps:</strong> Disciplina de responsabilidad compartida (TI + Finanzas + Negocio) para controlar el gasto variable en la nube.</li>
              <li><strong>Showback:</strong> Mostrar a cada área cuánto consume de TI (informativo, sin cobrarles).</li>
              <li><strong>Chargeback:</strong> Cobrar internamente el consumo TI al presupuesto de cada área usuaria.</li>
              <li><strong>Economía unitaria:</strong> Costo por transacción/usuario; no confundir <em>Markup</em> (sobre costo) con <em>Margen</em> (sobre precio/ingreso).</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>🎲 Incertidumbre, Riesgo y Post Go-Live</strong>
            <ul>
              <li><strong>Sensibilidad (−15% / +20%):</strong> Mueve una variable a la vez para ver si el VAN resiste.</li>
              <li><strong>Escenarios / Monte Carlo:</strong> Combinan varias variables (optimista, base, pesimista) o miles de simulaciones.</li>
              <li><strong>Stage-Gates / Opciones Reales:</strong> Invertir por fases (piloto/MVP) para decidir si escalar o frenar.</li>
              <li><strong>EMV (Valor Monetario Esperado):</strong> <code>Probabilidad × Impacto</code> para reservar contingencia. <strong>BRM:</strong> medir beneficios después de salir a producción.</li>
            </ul>
          </div>
        </div>
      </article>

      <!-- 2. TEMA 8 -->
      <article class="case-card teo-section" id="${p}-t8">
        <div class="case-meta-row">
          <span class="slide-badge">Asunto 2 · Tema 8</span>
          <span class="fam-tag fam-ab">Outsourcing y Servicios de Terceros</span>
        </div>
        <h3 class="case-title">2. Outsourcing de TI, Contratos, SLA y Reversibilidad</h3>
        <div class="teo-concepts-grid">
          <div class="teo-pill-box">
            <strong>🤝 Qué tercerizar (Right-Sourcing)</strong>
            <ul>
              <li>Tercerizar es una decisión de <strong>capacidades</strong>, no solo bajar costos.</li>
              <li><strong>SÍ se externaliza:</strong> Soporte N1, infraestructura cloud, desarrollo estándar, operaciones no diferenciadoras.</li>
              <li><strong>NO se externaliza (core):</strong> Estrategia TI, arquitectura clave, gobierno de datos críticos, decisiones de negocio y propiedad intelectual diferenciadora.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>🌍 Modelos de Localización</strong>
            <ul>
              <li><strong>On-site:</strong> Proveedor trabaja físicamente en tu oficina.</li>
              <li><strong>Onshore:</strong> Mismo país (mismo idioma, leyes y huso horario).</li>
              <li><strong>Nearshore:</strong> País cercano/misma región (huso horario similar, costo intermedio).</li>
              <li><strong>Offshore:</strong> País lejano (menor tarifa, pero mayor riesgo de idioma, cultura y horario).</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>📜 Contratos, SLA y Modelos de Pago</strong>
            <ul>
              <li><strong>SLA (Acuerdo de Nivel de Servicio):</strong> Debe medir <em>resultados de negocio</em> (disponibilidad, tiempo de resolución), no solo actividad. En incidentes: <strong>impacto antes que urgencia</strong>.</li>
              <li><strong>Modelos de pago:</strong> Precio fijo (alcance cerrado), Tiempo y Materiales (alcance cambiante), Pago por consumo/resultado (alinea incentivos). Vincular pagos a <strong>entregables y evidencia</strong>.</li>
              <li><strong>RACI:</strong> Define quién es Responsable, Aprobador (Accountable), Consultado e Informado sobre activos y datos.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>🚪 Transición, Salida (Reversibilidad) y Gobernanza</strong>
            <ul>
              <li><strong>Estrategia de salida (Exit Plan):</strong> Obligatoria desde la firma del contrato para evitar <strong>vendor lock-in</strong> (propiedad de datos, devolución de código, periodo de transición, penalidades).</li>
              <li><strong>Selección:</strong> Due diligence (solvencia financiera, seguridad, referencias) + Scorecard ponderado.</li>
              <li><strong>Gobernanza en 3 niveles:</strong> Operativa (día a día/tickets), Táctica (SLAs mensuales) y Ejecutiva (estrategia/renovación).</li>
            </ul>
          </div>
        </div>
      </article>

      <!-- 3. TEMA 9 -->
      <article class="case-card teo-section" id="${p}-t9">
        <div class="case-meta-row">
          <span class="slide-badge">Asunto 3 · Tema 9</span>
          <span class="fam-tag fam-p3">PETI y Gobierno TI</span>
        </div>
        <h3 class="case-title">3. Planeamiento Estratégico de Sistemas de Información (PETI)</h3>
        <div class="teo-concepts-grid">
          <div class="teo-pill-box">
            <strong>🎯 ¿Qué es el PETI y para qué sirve?</strong>
            <ul>
              <li>Es el plan maestro que <strong>alinea la tecnología con los objetivos estratégicos del negocio</strong> (misión, visión y metas).</li>
              <li>Evita comprar tecnología aislada o "apagar incendios"; convierte necesidades del negocio en un <strong>portafolio priorizado de proyectos TI</strong> y un roadmap por oleadas.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>🔄 Las 4 Fases del PETI</strong>
            <ul>
              <li><strong>Fase 1 — Diagnóstico 360° (AS-IS):</strong> Madurez TI, inventario de sistemas, brechas y <em>deuda tecnológica</em> (sistemas obsoletos que frenan el crecimiento).</li>
              <li><strong>Fase 2 — Modelo de Negocio y Datos:</strong> Traducir objetivos en requerimientos, procesos y arquitectura de información.</li>
              <li><strong>Fase 3 — Arquitectura Objetivo (TO-BE):</strong> Principios, capas (aplicaciones, datos, cloud, IA, FinOps y <strong>ciberseguridad/resiliencia</strong>).</li>
              <li><strong>Fase 4 — Portafolio, Roadmap y Gobierno:</strong> Priorizar iniciativas (valor vs riesgo/TCO), plan por oleadas y KPIs en un dashboard ejecutivo.</li>
            </ul>
          </div>
        </div>
      </article>

      <!-- 4. 📌 RECORDAR (EN EL ÁREA PRINCIPAL, 2 COLUMNAS) -->
      <article class="case-card teo-section" id="${p}-recordar">
        <div class="card-top" style="flex-wrap:wrap">
          <div>
            <span class="slide-badge">Asunto 4 · Imprescindible para Examen</span>
            <h3 class="slide-title">📌 RECORDAR: Los 17 Datitos Fijos, Reglas y Trampas del Profesor</h3>
          </div>
          <div class="ppt-tabs" data-rec-filter-group="${p}">
            <button class="chip-btn active" data-rec-filter="all">Todos (17)</button>
            <button class="chip-btn" data-rec-filter="warn">⚠️ Solo Trampas Clave</button>
          </div>
        </div>
        <div class="remember-grid" id="${p}-remember-grid">${cardsHtml}</div>
      </article>

      <!-- 5. 🌍 VARIABLES DEL ENTORNO Y REDACCIÓN -->
      <article class="case-card teo-section" id="${p}-entorno">
        <div class="case-meta-row">
          <span class="slide-badge">Asunto 5 · Criterio Gerencial</span>
          <span class="fam-tag fam-p2">Interpretación y Cierre 20/20</span>
        </div>
        <h3 class="case-title">5. Variables del Entorno y Plantillas Exactas para Iniciar tus Respuestas</h3>
        <div class="teo-concepts-grid">
          <div class="teo-pill-box">
            <strong>🌍 Las 4 Variables del Entorno (si pregunta el profesor)</strong>
            <ul>
              <li><strong>Económico:</strong> Tipo de cambio (cloud en USD vs ingresos en S/), inflación y tasas de interés (suben <em>k</em> y bajan el VAN).</li>
              <li><strong>Mercado / Competencia:</strong> Menor demanda, guerra de precios o adopción lenta (reduce beneficios → sensibilidad −15%).</li>
              <li><strong>Tecnológico:</strong> Obsolescencia, alzas en tarifas Cloud/IA (APIs, tokens) o ciberataques.</li>
              <li><strong>Legal / Regulatorio:</strong> Ley de protección de datos personales, exigencias de ciberseguridad y cambios tributarios.</li>
            </ul>
          </div>
          <div class="teo-pill-box">
            <strong>✍️ Cómo iniciar tu respuesta (fórmula ganadora)</strong>
            <ul>
              <li><strong>Aprobar:</strong> “Se recomienda APROBAR porque crea valor (VAN +[monto] al [k]%), su TIR ([X]%) supera k y recupera en [Z] años...”</li>
              <li><strong>Conflicto ROI+ / VAN−:</strong> “Aunque el ROI es positivo (+[X]%), NO debe aprobarse tal cual porque el VAN es negativo (−[monto]) al ser TIR &lt; k; conviene ejecutar por fases (MVP)...”</li>
              <li><strong>Rechazar:</strong> “El proyecto NO es viable y debe RECHAZARSE porque presenta VAN negativo (−[monto]) y ROI negativo (−[X]%)...”</li>
              <li><strong>Cierre obligatorio:</strong> “Acompañar con controles de ciberseguridad, privacidad de datos, SLA con cláusula de salida (sin vendor lock-in), FinOps y gestión del cambio.”</li>
            </ul>
          </div>
        </div>
      </article>
    `;
  }

  function wireRecordarFilters(container, prefix) {
    const btns = container.querySelectorAll(`[data-rec-filter-group="${prefix}"] [data-rec-filter]`);
    const grid = container.querySelector(`#${prefix}-remember-grid`);
    if (!grid) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.recFilter;
        btns.forEach((b) => b.classList.toggle("active", b === btn));
        grid.querySelectorAll(".remember-card").forEach((card) => {
          card.style.display = mode === "warn" && card.dataset.recWarn !== "1" ? "none" : "block";
        });
      });
    });
  }

  function initRecordarPanels() {
    const html = RECORDAR_ITEMS.map(
      (item) => `<div class="remember-card ${item.warn ? "warn" : ""}">
        <strong>${esc(item.title)}</strong>
        <div>${esc(item.text)}</div>
      </div>`
    ).join("");

    const drawerBox = document.getElementById("drawer-remember-body");
    if (drawerBox) drawerBox.innerHTML = `<div style="display:flex; flex-direction:column; gap:0.55rem">${html}</div>`;

    // Render full main-area Theory & Remember view (#view-teoria)
    const teoriaMain = document.getElementById("teoria-main-content");
    if (teoriaMain) {
      teoriaMain.innerHTML = buildTeoriaRecordarMainHTML({ showBackBtn: false, prefix: "teo" });
      wireRecordarFilters(teoriaMain, "teo");
    }
    document.querySelectorAll("[data-teoria-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.teoriaJump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Populate Fórmulas tab in right drawer
    const formulasBox = document.getElementById("drawer-formulas-body");
    if (formulasBox) {
      formulasBox.innerHTML = `
        <div class="pattern-card fam-p1">
          <strong>🟣 P1 — Costos, Escalamiento y Margen (7 pts)</strong>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">Vol 1–4 = base×4 | Vol 5–8 = (base×1.p₁)×4 | Vol 9–12 = (m5–8×1.p₂)×4</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">Costo Total = CF + Semivariable (×4 si aplica) + (CV_unit × Vol Total)</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">Margen (%) = [(Ingreso − Costo Total) ÷ Ingreso] × 100</div>
        </div>
        <div class="pattern-card fam-p2">
          <strong>🔵 P2 — TCO, ROI, VAN y Sensibilidad (8 pts)</strong>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">TCO = I₀ + Σ Costos Op. (mensual×12 por tramo) + Extraord.</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">FCₜ = Beneficioₜ + VRₜ − Costo Op.ₜ − Extraord.ₜ</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">ROI = [(Ben. Totales − TCO) ÷ TCO] × 100</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">VAN = −I₀ + Σ [FCₜ ÷ (1 + k)ᵗ]  |  Estrés −15%: Ben_nuevo = Ben × 0.85</div>
        </div>
        <div class="pattern-card fam-p3">
          <strong>🟢 P3 — PRI y TIR paso a paso (5 pts)</strong>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">PRI = Año anterior + [(I₀ − Acum. anterior) ÷ FC año recuperación]</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">TIR (Frío/Caliente): VAN+ → sube k | VAN− → baja k</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ ÷ (VAN₁ + |VAN₂|)]</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">1 año: TIR = (FC₁ ÷ I₀) − 1  |  Excel: =TIR(rango con −I₀)</div>
        </div>
        <div class="pattern-card fam-ab">
          <strong>🟠 A vs B — TCO Neto y Comparativo</strong>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">TCO neto = TCO bruto − Beneficios Acumulados (negativo = ganancia!)</div>
          <div class="formula-code" style="margin:0.35rem 0; font-size:0.76rem">Mismo beneficio → menor TCO bruto | Distinto → TCO neto más negativo y mayor ROI</div>
        </div>
        <div class="callout ok" style="margin-top:0.5rem">
          <div class="callout-title">✍️ Cómo empezar tu respuesta</div>
          <div style="font-size:0.8rem; line-height:1.5">
            <strong>• Aprobar:</strong> “Se recomienda APROBAR porque crea valor (VAN +[monto] &gt; 0), su TIR ([X]%) supera k ([k]%) y recupera en [Z] años...”<br>
            <strong>• Conflicto ROI+/VAN−:</strong> “Aunque el ROI es positivo (+[X]%), NO debe aprobarse tal cual porque el VAN es negativo (−[monto]) ya que TIR &lt; k; conviene ejecutar por fases (MVP)...”<br>
            <strong>• Rechazar:</strong> “El proyecto NO es viable y debe RECHAZARSE porque presenta VAN negativo (−[monto]) y ROI negativo (−[X]%)...”
          </div>
        </div>
      `;
    }

    // Populate Patrón del Profesor tab in right drawer (with direct jumps to color-coded cases!)
    const patronBox = document.getElementById("drawer-patron-body");
    if (patronBox) {
      patronBox.innerHTML =
        `<div class="callout meaning" style="margin-top:0; margin-bottom:0.75rem; font-size:0.81rem">
          <div class="callout-title">🧭 Los 4 Patrones del Curso (mismo color que el sidebar)</div>
          <div>Todos los 24 casos se repiten en estos <strong>4 formatos</strong>. Haz clic en cualquier caso de abajo para abrirlo al instante.</div>
        </div>` +
        CASE_FAMILIES.map((f) => {
          const matching = f.ids.map((id) => CASOS.find((c) => c.id === id)).filter(Boolean);
          return `<div class="pattern-card ${f.cls}">
            <strong>${esc(f.title)}</strong>
            <div style="margin-top:0.3rem"><strong>Qué evalúa:</strong> ${esc(f.pattern)}</div>
            <div style="margin-top:0.25rem"><strong>⚠️ Trampas fijas:</strong> ${esc(f.traps)}</div>
            <div style="margin-top:0.25rem"><strong>✍️ Cómo iniciar:</strong> <em>${esc(f.starter)}</em></div>
            <div class="pattern-case-links">
              ${matching.map((c) => `<button class="pattern-case-btn" data-jump-patron-caso="${esc(c.id)}">${esc(c.numberLabel)}</button>`).join("")}
            </div>
          </div>`;
        }).join("");

      patronBox.querySelectorAll("[data-jump-patron-caso]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCasoId = btn.dataset.jumpPatronCaso;
          activeCasoIndicator = "Todos";
          activeCasoPrio = "Todas";
          activeCasoFam = "Todas";
          document.querySelectorAll("#casos-fam-legend .fam-chip").forEach((c) => c.classList.remove("active"));
          switchView("casos");
          renderCasosView();
          if (typeof window.__closeRightDrawer === "function") window.__closeRightDrawer();
        });
      });
    }

    // Color family legend filter in Casos Resueltos left sidebar
    const famChips = document.querySelectorAll("#casos-fam-legend .fam-chip");
    famChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const fam = chip.dataset.fam;
        activeCasoFam = activeCasoFam === fam ? "Todas" : fam;
        famChips.forEach((c) => c.classList.toggle("active", c.dataset.fam === activeCasoFam));
        const filtered = getFilteredCasos();
        if (filtered.length && !filtered.some((c) => c.id === activeCasoId)) {
          activeCasoId = filtered[0].id;
        }
        renderCasosIndex();
        renderCasoDetail();
      });
    });

    const sideTabs = document.querySelectorAll("#casos-sidebar-tabs [data-side-tab]");
    sideTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isRec = btn.dataset.sideTab === "recordar";
        sideTabs.forEach((b) => b.classList.toggle("active", b === btn));
        if (isRec) {
          const pane = document.getElementById("caso-detail");
          if (pane) {
            pane.innerHTML = buildTeoriaRecordarMainHTML({ showBackBtn: true, prefix: "casorec" });
            wireRecordarFilters(pane, "casorec");
            pane.querySelector("#btn-back-to-caso")?.addEventListener("click", () => {
              sideTabs.forEach((b) => b.classList.toggle("active", b.dataset.sideTab === "casos"));
              renderCasoDetail();
              window.scrollTo({ top: 0, behavior: "smooth" });
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        } else {
          renderCasoDetail();
        }
      });
    });
  }

  // ==================== INIT ====================
  function syncTopbarHeight() {
    const tb = document.querySelector(".topbar");
    if (tb) {
      document.documentElement.style.setProperty("--topbar-h", `${tb.offsetHeight}px`);
    }
  }

  function init() {
    syncTopbarHeight();
    window.addEventListener("resize", syncTopbarHeight);
    const tb = document.querySelector(".topbar");
    if (tb && typeof ResizeObserver === "function") {
      new ResizeObserver(syncTopbarHeight).observe(tb);
    }

    initTheme();
    initStats();
    initGlobalSearch();
    initTheoryDrawer();
    initRecordarPanels();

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

    const casosGuidePanel = document.getElementById("casos-guide-panel");
    const toggleGuideBtn = document.getElementById("toggle-casos-guide");
    const closeGuideBtn = document.getElementById("close-casos-guide");
    function setCasosGuide(open) {
      if (!casosGuidePanel) return;
      casosGuidePanel.style.display = open ? "block" : "none";
      if (toggleGuideBtn) {
        toggleGuideBtn.textContent = open
          ? "🙈 Ocultar Guía de Interpretaciones y Trampas"
          : "🧠 Guía: Interpretaciones, Trampas y Cómo Iniciar tu Respuesta";
      }
    }
    toggleGuideBtn?.addEventListener("click", () => {
      setCasosGuide(casosGuidePanel?.style.display === "none");
    });
    closeGuideBtn?.addEventListener("click", () => setCasosGuide(false));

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
        ["sim", "sim2", "real", "tips"].forEach((k) => {
          const panel = document.getElementById(`final-panel-${k}`);
          if (panel) panel.style.display = k === id ? "block" : "none";
        });
      });
    });
    // Inyectar la resolución completa paso a paso (de casos_otros.js) en Examen Real y Simulacro B
    const ef1Map = [
      { id: "ef-2026-1-nexaretail", target: "ef1-sol-1" },
      { id: "ef-2026-1-analitica-cloud", target: "ef1-sol-2" },
      { id: "ef-2026-1-ia-logistica", target: "ef1-sol-3" },
      { id: "ef-sim2-p1-andespay", target: "ef3-sol-1" },
      { id: "ef-sim2-p2-pacifico-norte", target: "ef3-sol-2" },
      { id: "ef-sim2-p3-transandina", target: "ef3-sol-3" }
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
