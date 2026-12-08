(function () {
  const EXPECTED = {
    inv: 200000,
    fcs: [58000, 70000, 57000, 92000, 120000],
    tco: 429000,
    ben: 626000,
    roi: 45.92,
    cums: [58000, 128000, 185000, 277000, 397000],
    pri: 3.16,
    pvs: [51327.43, 54820.27, 39503.86, 56425.32, 65131.19],
    sumPv: 267208.08,
    van: 67208.08,
    sensFcs: [43900, 53800, 38700, 71600, 97800],
    sensVan: 4799.43,
    sensPri: 3.89
  };

  function parseNum(id) {
    const raw = (document.getElementById(id)?.value || "").replace(/,/g, "").replace(/%/g, "").trim();
    if (raw === "") return NaN;
    return Number(raw);
  }

  function markField(id, expected, tol = 2) {
    const el = document.getElementById(id);
    if (!el) return false;
    const val = parseNum(id);
    const ok = !isNaN(val) && Math.abs(val - expected) <= tol;
    el.classList.remove("inp-ok", "inp-err");
    el.classList.add(ok ? "inp-ok" : "inp-err");
    return ok;
  }

  function updateScore() {
    const allInputs = document.querySelectorAll("#view-practica .prac-check");
    let okCount = 0;
    allInputs.forEach((el) => {
      if (el.classList.contains("inp-ok")) okCount++;
    });
    const total = allInputs.length;
    const score20 = total ? ((okCount / total) * 20).toFixed(1) : "0.0";
    const badge = document.getElementById("prac-score");
    if (badge) badge.textContent = `Nota actual: ${score20} / 20 (${okCount}/${total} celdas correctas)`;
  }

  function setFeedback(id, ok, msgOk, msgErr) {
    const box = document.getElementById(id);
    if (!box) return;
    box.style.display = "block";
    box.className = `callout ${ok ? "ok" : "important"}`;
    box.innerHTML = ok
      ? `<div class="callout-title">✅ ¡Paso correcto!</div><div>${msgOk}</div>`
      : `<div class="callout-title">⚠️ Revisa las celdas en rojo</div><div>${msgErr}</div>`;
  }

  window.initPractica = function () {
    // Paso 1: Inversión inicial + Flujos netos
    document.getElementById("btn-check-p1")?.addEventListener("click", () => {
      let ok = markField("p1-inv", EXPECTED.inv, 1);
      for (let i = 0; i < 5; i++) {
        ok = markField(`p1-fc-${i + 1}`, EXPECTED.fcs[i], 1) && ok;
      }
      setFeedback(
        "fb-p1",
        ok,
        "Perfecto: I₀ = USD 200,000 y los 5 flujos netos están exactos (incluyendo el costo extraordinario del Año 3 y el valor residual del Año 5). Pasa al Paso 2.",
        "Recuerda: I₀ suma los 5 rubros del Año 0. Para cada año: Flujo Neto = Beneficio + Valor Residual − Costo Operativo − Costo Extraordinario. Revisa especialmente Año 3 (−24,000) y Año 5 (+18,000)."
      );
      updateScore();
    });

    // Paso 2: TCO, Beneficios totales, ROI
    document.getElementById("btn-check-p2")?.addEventListener("click", () => {
      const ok1 = markField("p2-tco", EXPECTED.tco, 2);
      const ok2 = markField("p2-ben", EXPECTED.ben, 2);
      const ok3 = markField("p2-roi", EXPECTED.roi, 0.2);
      const ok = ok1 && ok2 && ok3;
      setFeedback(
        "fb-p2",
        ok,
        "Excelente: TCO = USD 429,000 (200k + 205k + 24k), Beneficios Totales con VR = USD 626,000 y ROI = 45.92% (cumple el mínimo de 40%). Pasa al Paso 3.",
        "Revisa: TCO = I₀ (200,000) + Σ Costos Operativos (205,000) + Costo Extraordinario Año 3 (24,000). Beneficios totales = Σ Beneficios (608,000) + Valor Residual (18,000). ROI = [(Ben − TCO) / TCO] × 100."
      );
      updateScore();
    });

    // Paso 3: Acumulados y PRI simple
    document.getElementById("btn-check-p3")?.addEventListener("click", () => {
      let ok = true;
      for (let i = 0; i < 5; i++) {
        ok = markField(`p3-cum-${i + 1}`, EXPECTED.cums[i], 2) && ok;
      }
      ok = markField("p3-pri", EXPECTED.pri, 0.05) && ok;
      setFeedback(
        "fb-p3",
        ok,
        "¡Exacto! Al Año 3 llevas USD 185,000 acumulados (faltan USD 15,000). En el Año 4 entran USD 92,000 → PRI = 3 + (15,000 / 92,000) = 3.16 años (cumple el límite de 3.5 años). Pasa al Paso 4.",
        "Suma los flujos netos año tras año hasta superar USD 200,000. El salto ocurre entre el Año 3 (185,000) y el Año 4 (277,000). Aplica: 3 + (200,000 − 185,000) / 92,000."
      );
      updateScore();
    });

    // Paso 4: Valores presentes y VAN al 13%
    document.getElementById("btn-check-p4")?.addEventListener("click", () => {
      let ok = true;
      for (let i = 0; i < 5; i++) {
        ok = markField(`p4-pv-${i + 1}`, EXPECTED.pvs[i], 15) && ok;
      }
      ok = markField("p4-sumpv", EXPECTED.sumPv, 25) && ok;
      ok = markField("p4-van", EXPECTED.van, 25) && ok;
      setFeedback(
        "fb-p4",
        ok,
        "¡Brutal! Σ VP = USD 267,208.08 y VAN = +USD 67,208.08 (> 0). El proyecto crea riqueza real al 13% anual. Ahora vamos al Paso 5: Sensibilidad (−15%).",
        "Divide cada Flujo Neto entre (1.13)^t: Año 1 entre 1.13; Año 2 entre 1.2769; Año 3 entre 1.4429; Año 4 entre 1.6305; Año 5 entre 1.8424. Luego suma los 5 VP y resta I₀ (200,000)."
      );
      updateScore();
    });

    // Paso 5: Sensibilidad -15% beneficios operativos
    document.getElementById("btn-check-p5")?.addEventListener("click", () => {
      let ok = true;
      for (let i = 0; i < 5; i++) {
        ok = markField(`p5-fc-${i + 1}`, EXPECTED.sensFcs[i], 5) && ok;
      }
      ok = markField("p5-van", EXPECTED.sensVan, 30) && ok;
      ok = markField("p5-pri", EXPECTED.sensPri, 0.06) && ok;
      setFeedback(
        "fb-p5",
        ok,
        "¡Nivel 20/20! Con −15% en beneficios operativos, el VAN sigue siendo positivo (+USD 4,799.43), PERO el PRI sube a 3.89 años (supera el límite de 3.5 años) y el ROI cae a 24.66% (< 40%). ¡Eso es exactamente lo que debes explicar en cámara!",
        "Multiplica SOLO los beneficios operativos por 0.85 (ej. Año 1: 94,000 × 0.85 = 79,900; restas 36,000 = 43,900). Los costos operativos, el extraordinario del Año 3 y el valor residual del Año 5 NO cambian."
      );
      updateScore();
    });

    // Hints toggles
    document.querySelectorAll("[data-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(btn.dataset.hint);
        if (box) box.style.display = box.style.display === "none" ? "block" : "none";
      });
    });

    // Show full step solution if stuck
    document.getElementById("btn-reveal-p6")?.addEventListener("click", () => {
      const box = document.getElementById("fb-p6");
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
    });

    // ==================== TABS DE PRÁCTICAS ====================
    const pracTabs = document.querySelectorAll("[data-prac-tab]");
    pracTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        pracTabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const id = btn.dataset.pracTab;
        ["1", "2", "3", "4", "5", "6"].forEach((k) => {
          const panel = document.getElementById(`prac-panel-${k}`);
          if (panel) panel.style.display = k === id ? "block" : "none";
        });
      });
    });

    // ==================== PRÁCTICA 2 (MODO EXAMEN A vs B) ====================
    document.getElementById("btn-check-p2-1")?.addEventListener("click", () => {
      const expA = [230000, 70000, 70000, 100000, 70000, 70000];
      const expB = [60000, 120000, 120000, 120000, 120000, 120000];
      let ok = true;
      for (let i = 0; i <= 5; i++) {
        ok = markField(`p2c-a-${i}`, expA[i], 1) && ok;
        ok = markField(`p2c-b-${i}`, expB[i], 1) && ok;
      }
      setFeedback(
        "fb-p2-1",
        ok,
        "¡Tabla perfecta! Año 0: A = 230,000 vs B = 60,000. Costo anual: A = 70,000 (Año 3 = 100,000) vs B = 120,000. Pasa al cuadro de indicadores.",
        "Revisa tus sumas: Alt. A inicial = 150k+40k+25k+15k; anual = 20k+24k+26k (y +30k en Año 3). Alt. B inicial = 45k+15k; anual = 88k+18k+14k."
      );
    });

    document.getElementById("btn-check-p2-2")?.addEventListener("click", () => {
      let ok = true;
      ok = markField("p2c-a-tco", 610000, 2) && ok;
      ok = markField("p2c-b-tco", 660000, 2) && ok;
      ok = markField("p2c-a-ben", 375000, 2) && ok;
      ok = markField("p2c-b-ben", 850000, 2) && ok;
      ok = markField("p2c-a-neto", 235000, 2) && ok;
      ok = markField("p2c-b-neto", -190000, 2) && ok;
      ok = markField("p2c-a-roi", -38.52, 0.15) && ok;
      ok = markField("p2c-b-roi", 28.79, 0.15) && ok;
      setFeedback(
        "fb-p2-2",
        ok,
        "¡20/20! Aunque Alt. A tiene menor TCO bruto (610k vs 660k), genera pérdidas (TCO neto +235,000, ROI −38.52%). Alt. B gana con TCO neto −190,000 y ROI +28.79%. ¡Ese es el argumento exacto para cámara!",
        "Revisa TCO bruto (suma de Año 0 a Año 5), Beneficios 5 años (A: 75k×5, B: 170k×5), TCO neto = TCO bruto − Beneficios, y ROI = [(Beneficios − TCO bruto) / TCO bruto] × 100."
      );
    });

    // ==================== PRÁCTICA 3 (MODO EXAMEN VAN, PRI, SENSIBILIDAD) ====================
    document.getElementById("btn-check-p3-1")?.addEventListener("click", () => {
      const expPv = [67567.57, 77104.13, 84087.01, 85635.03, 86050.44];
      const expCum = [75000, 170000, 285000, 415000, 560000];
      let ok = true;
      for (let i = 0; i < 5; i++) {
        ok = markField(`p3c-pv-${i + 1}`, expPv[i], 20) && ok;
        ok = markField(`p3c-cum-${i + 1}`, expCum[i], 2) && ok;
      }
      ok = markField("p3c-sumpv", 400444.18, 35) && ok;
      ok = markField("p3c-van", 80444.18, 35) && ok;
      ok = markField("p3c-pri", 3.27, 0.05) && ok;
      setFeedback(
        "fb-p3-1",
        ok,
        "¡Excelente! VAN = +US$ 80,444.18 (> 0) y PRI Simple = 3.27 años (≤ 3.5). En escenario base CUMPLE ambos criterios y se aprueba.",
        "Revisa tus divisiones entre (1.11)^t y verifica que al Año 3 acumulas 285,000 (faltan 35,000 de 320,000) y en Año 4 entran 130,000 → PRI = 3 + 35,000/130,000."
      );
    });

    document.getElementById("btn-check-p3-2")?.addEventListener("click", () => {
      const ok1 = markField("p3c-sens-van", 40399.76, 40);
      const ok2 = markField("p3c-sens-pri", 3.54, 0.05);
      const ok = ok1 && ok2;
      setFeedback(
        "fb-p3-2",
        ok,
        "¡Dominado! Con −10% en flujos, el VAN sigue positivo (+US$ 40,399.76), PERO el PRI sube a 3.54 años (> 3.5 años límite). Conclusión para cámara: el proyecto aguanta en valor, pero queda al límite en liquidez; conviene implementarlo por fases o validar adopción.",
        "Multiplica cada flujo neto por 0.90: [67,500; 85,500; 103,500; 117,000; 130,500]. Con eso Σ VP = 360,399.76 (VAN = 40,399.76) y al Año 3 acumulas 256,500 (faltan 63,500 / 117,000)."
      );
    });

    // ==================== PRÁCTICA 4 (TIPO 1) ====================
    document.getElementById("btn-check-p4-1")?.addEventListener("click", () => {
      const fcs = [52000, 64000, 56000, 86000, 112000];
      const cums = [52000, 116000, 172000, 258000, 370000];
      const pvs = [46846.85, 51943.84, 40946.72, 56650.86, 66466.55];
      let ok = markField("p4c-inv", 180000, 1);
      for (let i = 0; i < 5; i++) {
        ok = markField(`p4c-fc-${i + 1}`, fcs[i], 2) && ok;
        ok = markField(`p4c-cum-${i + 1}`, cums[i], 2) && ok;
        ok = markField(`p4c-pv-${i + 1}`, pvs[i], 25) && ok;
      }
      setFeedback("fb-p4-1", ok, "¡Tabla perfecta! Pasa a los indicadores de la Práctica 4.", "Revisa I₀ = 180,000, el extraordinario del Año 3 (−20k), el VR del Año 5 (+16k) y recuerda descontar cada FCₜ entre (1.11)^t.");
    });

    document.getElementById("btn-check-p4-2")?.addEventListener("click", () => {
      let ok = true;
      ok = markField("p4c-tco", 370000, 2) && ok;
      ok = markField("p4c-ben", 560000, 2) && ok;
      ok = markField("p4c-roi", 51.35, 0.2) && ok;
      ok = markField("p4c-pri", 3.09, 0.05) && ok;
      ok = markField("p4c-van", 82854.81, 35) && ok;
      ok = markField("p4c-sens-van", 24038.56, 40) && ok;
      ok = markField("p4c-sens-pri", 3.76, 0.06) && ok;
      setFeedback("fb-p4-2", ok, "¡20/20! TCO 370k, ROI 51.35%, PRI 3.09 años, VAN +82,854.81. Con −15% el VAN sigue positivo (+24,038.56), pero PRI sube a 3.76 (> 3.5).", "Revisa TCO (180k + 170k + 20k = 370k), Beneficios con VR (544k + 16k = 560k), PRI = 3 + 8,000/86,000 y sensibilidad multiplicando beneficios por 0.85.");
    });

    document.getElementById("btn-fill-p4")?.addEventListener("click", () => {
      const vals = {
        "p4c-inv": 180000,
        "p4c-fc-1": 52000, "p4c-fc-2": 64000, "p4c-fc-3": 56000, "p4c-fc-4": 86000, "p4c-fc-5": 112000,
        "p4c-cum-1": 52000, "p4c-cum-2": 116000, "p4c-cum-3": 172000, "p4c-cum-4": 258000, "p4c-cum-5": 370000,
        "p4c-pv-1": 46846.85, "p4c-pv-2": 51943.84, "p4c-pv-3": 40946.72, "p4c-pv-4": 56650.86, "p4c-pv-5": 66466.55,
        "p4c-tco": 370000, "p4c-ben": 560000, "p4c-roi": 51.35, "p4c-pri": 3.09,
        "p4c-van": 82854.81, "p4c-sens-van": 24038.56, "p4c-sens-pri": 3.76
      };
      for (const [id, v] of Object.entries(vals)) {
        const el = document.getElementById(id);
        if (el) el.value = v;
      }
      document.getElementById("btn-check-p4-1")?.click();
      document.getElementById("btn-check-p4-2")?.click();
    });

    // ==================== PRÁCTICA 5 (TIPO 2) ====================
    document.getElementById("btn-check-p5-all")?.addEventListener("click", () => {
      let ok = true;
      ok = markField("p5c-a-0", 210000, 1) && ok;
      ok = markField("p5c-b-0", 60000, 1) && ok;
      ok = markField("p5c-a-ann", 65000, 1) && ok;
      ok = markField("p5c-b-ann", 110000, 1) && ok;
      ok = markField("p5c-a-3", 90000, 1) && ok;
      ok = markField("p5c-b-3", 110000, 1) && ok;
      ok = markField("p5c-a-tco", 560000, 2) && ok;
      ok = markField("p5c-b-tco", 610000, 2) && ok;
      ok = markField("p5c-a-ben", 360000, 2) && ok;
      ok = markField("p5c-b-ben", 800000, 2) && ok;
      ok = markField("p5c-a-neto", 200000, 2) && ok;
      ok = markField("p5c-b-neto", -190000, 2) && ok;
      ok = markField("p5c-a-roi", -35.71, 0.2) && ok;
      ok = markField("p5c-b-roi", 31.15, 0.2) && ok;
      setFeedback("fb-p5-all", ok, "¡Perfecto! Aunque Alt. A tiene menor TCO bruto (560k vs 610k), Alt. B gana con TCO neto −190,000 y ROI +31.15%.", "Revisa las sumas de Año 0, anuales y Año 3 (+25k en A). Recuerda: TCO neto = TCO bruto − Beneficios; ROI = [(Ben − TCO bruto)/TCO bruto]×100.");
    });

    // ==================== PRÁCTICA 6 (TIPO 3) ====================
    document.getElementById("btn-check-p6-all")?.addEventListener("click", () => {
      const pvs = [60714.29, 70153.06, 74025.15, 76262.17, 77170.05];
      const cums = [68000, 156000, 260000, 380000, 516000];
      let ok = true;
      for (let i = 0; i < 5; i++) {
        ok = markField(`p6c-pv-${i + 1}`, pvs[i], 25) && ok;
        ok = markField(`p6c-cum-${i + 1}`, cums[i], 2) && ok;
      }
      ok = markField("p6c-sumpv", 358324.71, 35) && ok;
      ok = markField("p6c-van", 78324.71, 35) && ok;
      ok = markField("p6c-pri", 3.17, 0.05) && ok;
      ok = markField("p6c-sens-van", 42492.24, 40) && ok;
      ok = markField("p6c-sens-pri", 3.43, 0.05) && ok;
      setFeedback("fb-p6-all", ok, "¡20/20! VAN = +78,324.71, PRI = 3.17 años. Incluso con −10% en flujos sigue cumpliendo AMBOS criterios (VAN +42,492.24 y PRI 3.43 ≤ 3.5).", "Divide entre (1.12)^t. Para PRI: 3 + (280,000 − 260,000)/120,000. En sensibilidad −10%: Σ VP nuevo = 0.90 × 358,324.71.");
    });

    function fillFields(map, btnIds) {
      for (const [id, v] of Object.entries(map)) {
        const el = document.getElementById(id);
        if (el) el.value = v;
      }
      btnIds.forEach((b) => document.getElementById(b)?.click());
    }

    document.getElementById("btn-fill-p1")?.addEventListener("click", () => {
      fillFields(
        {
          "p1-inv": 200000,
          "p1-fc-1": 58000, "p1-fc-2": 70000, "p1-fc-3": 57000, "p1-fc-4": 92000, "p1-fc-5": 120000,
          "p2-tco": 429000, "p2-ben": 626000, "p2-roi": 45.92,
          "p3-cum-1": 58000, "p3-cum-2": 128000, "p3-cum-3": 185000, "p3-cum-4": 277000, "p3-cum-5": 397000, "p3-pri": 3.16,
          "p4-pv-1": 51327.43, "p4-pv-2": 54820.27, "p4-pv-3": 39503.86, "p4-pv-4": 56425.32, "p4-pv-5": 65131.19,
          "p4-sumpv": 267208.08, "p4-van": 67208.08,
          "p5-fc-1": 43900, "p5-fc-2": 53800, "p5-fc-3": 38700, "p5-fc-4": 71600, "p5-fc-5": 97800,
          "p5-van": 4799.43, "p5-pri": 3.89
        },
        ["btn-check-p1", "btn-check-p2", "btn-check-p3", "btn-check-p4", "btn-check-p5"]
      );
    });

    document.getElementById("btn-fill-p2")?.addEventListener("click", () => {
      fillFields(
        {
          "p2c-a-0": 230000, "p2c-a-1": 70000, "p2c-a-2": 70000, "p2c-a-3": 100000, "p2c-a-4": 70000, "p2c-a-5": 70000,
          "p2c-b-0": 60000, "p2c-b-1": 120000, "p2c-b-2": 120000, "p2c-b-3": 120000, "p2c-b-4": 120000, "p2c-b-5": 120000,
          "p2c-a-tco": 610000, "p2c-b-tco": 660000,
          "p2c-a-ben": 375000, "p2c-b-ben": 850000,
          "p2c-a-neto": 235000, "p2c-b-neto": -190000,
          "p2c-a-roi": -38.52, "p2c-b-roi": 28.79
        },
        ["btn-check-p2-1", "btn-check-p2-2"]
      );
    });

    document.getElementById("btn-fill-p3")?.addEventListener("click", () => {
      fillFields(
        {
          "p3c-pv-1": 67567.57, "p3c-pv-2": 77104.13, "p3c-pv-3": 84087.01, "p3c-pv-4": 85635.03, "p3c-pv-5": 86050.44,
          "p3c-cum-1": 75000, "p3c-cum-2": 170000, "p3c-cum-3": 285000, "p3c-cum-4": 415000, "p3c-cum-5": 560000,
          "p3c-sumpv": 400444.18, "p3c-van": 80444.18, "p3c-pri": 3.27,
          "p3c-sens-van": 40399.76, "p3c-sens-pri": 3.54
        },
        ["btn-check-p3-1", "btn-check-p3-2"]
      );
    });

    document.getElementById("btn-fill-p5")?.addEventListener("click", () => {
      fillFields(
        {
          "p5c-a-0": 210000, "p5c-b-0": 60000,
          "p5c-a-ann": 65000, "p5c-b-ann": 110000,
          "p5c-a-3": 90000, "p5c-b-3": 110000,
          "p5c-a-tco": 560000, "p5c-b-tco": 610000,
          "p5c-a-ben": 360000, "p5c-b-ben": 800000,
          "p5c-a-neto": 200000, "p5c-b-neto": -190000,
          "p5c-a-roi": -35.71, "p5c-b-roi": 31.15
        },
        ["btn-check-p5-all"]
      );
    });

    document.getElementById("btn-fill-p6")?.addEventListener("click", () => {
      fillFields(
        {
          "p6c-pv-1": 60714.29, "p6c-pv-2": 70153.06, "p6c-pv-3": 74025.15, "p6c-pv-4": 76262.17, "p6c-pv-5": 77170.05,
          "p6c-cum-1": 68000, "p6c-cum-2": 156000, "p6c-cum-3": 260000, "p6c-cum-4": 380000, "p6c-cum-5": 516000,
          "p6c-sumpv": 358324.71, "p6c-van": 78324.71, "p6c-pri": 3.17,
          "p6c-sens-van": 42492.24, "p6c-sens-pri": 3.43
        },
        ["btn-check-p6-all"]
      );
    });

    // ==================== VERIFICADORES EXAMEN FINAL 2026-I y 2026-II ====================
    function checkMap(pairs, tolMap = {}) {
      let ok = true;
      for (const [id, exp] of Object.entries(pairs)) {
        ok = markField(id, exp, tolMap[id] ?? 2) && ok;
      }
      return ok;
    }

    document.getElementById("btn-check-ef2-p1")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef2-p1-v1": 180000, "ef2-p1-v2": 201600, "ef2-p1-v3": 221760, "ef2-p1-vtot": 603360,
          "ef2-p1-acf": 12500, "ef2-p1-asemi": 2200, "ef2-p1-acv": 72403.2, "ef2-p1-atot": 87103.2,
          "ef2-p1-bcf": 23600, "ef2-p1-bsemi": 1400, "ef2-p1-bcv": 39218.4, "ef2-p1-btot": 64218.4,
          "ef2-p1-ing": 301680, "ef2-p1-ma": 71.13, "ef2-p1-mb": 78.71
        },
        { "ef2-p1-ma": 0.2, "ef2-p1-mb": 0.2 }
      );
      setFeedback("fb-ef2-p1", ok, "¡Perfecto! Aquí 55,440 > 52,000, así que SÍ se activa el fee por picos en A.", "Revisa los 3 tramos (4 meses cada uno) y recuerda multiplicar auto-scaling y picos × 4 meses.");
    });

    document.getElementById("btn-check-ef2-p2")?.addEventListener("click", () => {
      const ok = checkMap(
        { "ef2-p2-tco": 202800, "ef2-p2-ben": 220000, "ef2-p2-roi": 8.48, "ef2-p2-van": -3350.56, "ef2-p2-vans": -26654.56 },
        { "ef2-p2-roi": 0.2, "ef2-p2-van": 30, "ef2-p2-vans": 40 }
      );
      setFeedback("fb-ef2-p2", ok, "¡Exacto! ROI positivo (+8.48%) pero VAN negativo (−3,350.56).", "Multiplica costos mensuales × 12 por tramo (2 años de 28,800 y 3 años de 32,400).");
    });

    document.getElementById("btn-check-ef2-p3")?.addEventListener("click", () => {
      const ok = checkMap(
        { "ef2-p3-tco": 80500, "ef2-p3-ben": 104000, "ef2-p3-pri": 4.06, "ef2-p3-roi": 29.19, "ef2-p3-van": 389.16 },
        { "ef2-p3-pri": 0.05, "ef2-p3-roi": 0.2, "ef2-p3-van": 30 }
      );
      setFeedback("fb-ef2-p3", ok, "¡20/20! Restaste bien los costos adicionales antes de PRI y VAN.", "Recuerda restar 3,500 (años 1–3) y 5,000 (años 4–5) a cada beneficio antes de PRI y VAN.");
    });

    document.getElementById("btn-check-ef1-p1")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef1-p1-v1": 168000, "ef1-p1-v2": 184800, "ef1-p1-v3": 199584, "ef1-p1-vtot": 552384,
          "ef1-p1-acf": 11200, "ef1-p1-asemi": 0, "ef1-p1-acv": 60762.24, "ef1-p1-atot": 71962.24,
          "ef1-p1-bcf": 21340, "ef1-p1-bsemi": 1200, "ef1-p1-bcv": 33143.04, "ef1-p1-btot": 55683.04,
          "ef1-p1-ing": 265144.32, "ef1-p1-ma": 72.86, "ef1-p1-mb": 79.0
        },
        { "ef1-p1-ma": 0.2, "ef1-p1-mb": 0.2 }
      );
      setFeedback("fb-ef1-p1", ok, "¡Perfecto! En meses 9–12 da 49,896/mes (< 55,000), por eso NO aplica el fee por picos.", "Revisa 42k×1.10×1.08 = 49,896/mes y no sumes el fee de 600 porque no supera 55,000.");
    });

    document.getElementById("btn-check-ef1-p2")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef1-p2-co1": 33600, "ef1-p2-co2": 33600, "ef1-p2-co3": 38400, "ef1-p2-co4": 38400, "ef1-p2-co5": 38400,
          "ef1-p2-b1": 25700, "ef1-p2-b2": 29700, "ef1-p2-b3": 33700, "ef1-p2-b4": 36700, "ef1-p2-b5": 40700,
          "ef1-p2-fc1": -7900, "ef1-p2-fc2": -3900, "ef1-p2-fc3": -4700, "ef1-p2-fc4": -1700, "ef1-p2-fc5": 2300,
          "ef1-p2-vp1": -7117.12, "ef1-p2-vp2": -3165.33, "ef1-p2-vp3": -3436.6, "ef1-p2-vp4": -1119.84, "ef1-p2-vp5": 1364.94,
          "ef1-p2-tco": 224400, "ef1-p2-ben": 166500, "ef1-p2-roi": -25.8, "ef1-p2-van": -55473.95, "ef1-p2-vans": -73508.21
        },
        {
          "ef1-p2-vp1": 15, "ef1-p2-vp2": 15, "ef1-p2-vp3": 15, "ef1-p2-vp4": 15, "ef1-p2-vp5": 15,
          "ef1-p2-roi": 0.2, "ef1-p2-van": 35, "ef1-p2-vans": 45
        }
      );
      setFeedback("fb-ef1-p2", ok, "¡Exacto! Proyecto no viable (VAN −55,473.95 y −73,508.21 con −15%).", "Multiplica 2,800×12 (años 1–2) y 3,200×12 (años 3–5); FCₜ = Beneficio − Costo Op.");
    });

    document.getElementById("btn-check-ef1-p3")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef1-p3-fc1": 6000, "ef1-p3-fc2": 11000, "ef1-p3-fc3": 15500, "ef1-p3-fc4": 17000, "ef1-p3-fc5": 22000,
          "ef1-p3-cum1": 6000, "ef1-p3-cum2": 17000, "ef1-p3-cum3": 32500, "ef1-p3-cum4": 49500, "ef1-p3-cum5": 71500,
          "ef1-p3-vp1": 5454.55, "ef1-p3-vp2": 9090.91, "ef1-p3-vp3": 11645.38, "ef1-p3-vp4": 11611.23, "ef1-p3-vp5": 13660.27,
          "ef1-p3-tco": 74000, "ef1-p3-ben": 90500, "ef1-p3-pri": 4.25, "ef1-p3-roi": 22.3, "ef1-p3-van": -3537.67
        },
        {
          "ef1-p3-vp1": 15, "ef1-p3-vp2": 15, "ef1-p3-vp3": 15, "ef1-p3-vp4": 15, "ef1-p3-vp5": 15,
          "ef1-p3-pri": 0.05, "ef1-p3-roi": 0.2, "ef1-p3-van": 30
        }
      );
      setFeedback("fb-ef1-p3", ok, "¡Perfecto! Caso real de ROI +22.30% pero VAN −3,537.67.", "Resta 3,000 (años 1–3) y 5,000 (años 4–5) antes de PRI y VAN.");
    });

    // ==================== VERIFICADORES SIMULACRO B (3 NUEVOS EJERCICIOS) ====================
    document.getElementById("btn-check-ef3-p1")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef3-p1-v1": 200000, "ef3-p1-v2": 220000, "ef3-p1-v3": 246400, "ef3-p1-vtot": 666400,
          "ef3-p1-acf": 13800, "ef3-p1-asemi": 2600, "ef3-p1-acv": 86632, "ef3-p1-atot": 103032,
          "ef3-p1-bcf": 26200, "ef3-p1-bsemi": 1600, "ef3-p1-bcv": 46648, "ef3-p1-btot": 74448,
          "ef3-p1-ing": 346528, "ef3-p1-ma": 70.27, "ef3-p1-mb": 78.52
        },
        { "ef3-p1-ma": 0.2, "ef3-p1-mb": 0.2 }
      );
      setFeedback("fb-ef3-p1", ok, "¡20/20! Aquí 61,600 > 60,000 en meses 9–12, así que SÍ aplica el fee de picos (USD 2,600) en A. Gana Opción B (ahorra USD 28,584).", "Revisa 50k → 55k (+10%) → 61.6k (+12% adicional), multiplica cada tramo × 4 y verifica que 61,600 > 60,000 activa el fee de 650 × 4 en A.");
    });

    document.getElementById("btn-check-ef3-p2")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef3-p2-co1": 30000, "ef3-p2-co2": 30000, "ef3-p2-co3": 34800, "ef3-p2-co4": 34800, "ef3-p2-co5": 34800,
          "ef3-p2-b1": 44000, "ef3-p2-b2": 48000, "ef3-p2-b3": 53000, "ef3-p2-b4": 57000, "ef3-p2-b5": 61000,
          "ef3-p2-fc1": 14000, "ef3-p2-fc2": 18000, "ef3-p2-fc3": 18200, "ef3-p2-fc4": 22200, "ef3-p2-fc5": 26200,
          "ef3-p2-vp1": 12612.61, "ef3-p2-vp2": 14609.2, "ef3-p2-vp3": 13307.68, "ef3-p2-vp4": 14623.83, "ef3-p2-vp5": 15548.42,
          "ef3-p2-tco": 220400, "ef3-p2-ben": 263000, "ef3-p2-roi": 19.33, "ef3-p2-van": 14701.75, "ef3-p2-tir": 19.95, "ef3-p2-vans": -13963.08
        },
        {
          "ef3-p2-vp1": 15, "ef3-p2-vp2": 15, "ef3-p2-vp3": 15, "ef3-p2-vp4": 15, "ef3-p2-vp5": 15,
          "ef3-p2-roi": 0.2, "ef3-p2-van": 35, "ef3-p2-tir": 0.3, "ef3-p2-vans": 45
        }
      );
      setFeedback("fb-ef3-p2", ok, "¡Brutal! Viable en base (VAN +14,701.75 y TIR 19.95%), pero con −15% el VAN se voltea a −13,963.08.", "Recuerda: 2,500×12=30,000 (años 1–2), 2,900×12=34,800 (años 3–5), ahorros fijos = 23,000/año. Para TIR prueba 19% (+1,325.38) y 20% (−65.72).");
    });

    document.getElementById("btn-check-ef3-p3")?.addEventListener("click", () => {
      const ok = checkMap(
        {
          "ef3-p3-fc1": 8500, "ef3-p3-fc2": 13500, "ef3-p3-fc3": 18500, "ef3-p3-fc4": 20500, "ef3-p3-fc5": 25500,
          "ef3-p3-cum1": 8500, "ef3-p3-cum2": 22000, "ef3-p3-cum3": 40500, "ef3-p3-cum4": 61000, "ef3-p3-cum5": 86500,
          "ef3-p3-vp1": 7657.66, "ef3-p3-vp2": 10956.9, "ef3-p3-vp3": 13527.04, "ef3-p3-vp4": 13503.98, "ef3-p3-vp5": 15133.01,
          "ef3-p3-tco": 85500, "ef3-p3-ben": 108000, "ef3-p3-pri": 4.12, "ef3-p3-roi": 26.32, "ef3-p3-van": -3221.41, "ef3-p3-tir": 9.28
        },
        {
          "ef3-p3-vp1": 15, "ef3-p3-vp2": 15, "ef3-p3-vp3": 15, "ef3-p3-vp4": 15, "ef3-p3-vp5": 15,
          "ef3-p3-pri": 0.05, "ef3-p3-roi": 0.2, "ef3-p3-van": 35, "ef3-p3-tir": 0.25
        }
      );
      setFeedback("fb-ef3-p3", ok, "¡20/20! ROI +26.32% pero VAN −3,221.41 porque TIR (9.28%) < k (11%).", "Resta 3,500 (años 1–3) y 5,500 (años 4–5) antes de PRI y VAN. Para TIR baja la tasa: 9% (+542.21) y 10% (−1,381.11).");
    });
  };
})();
