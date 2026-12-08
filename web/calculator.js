(function () {
  function fmt(num, currency = "USD") {
    const n = Number(num) || 0;
    const sign = n < 0 ? "-" : "";
    const abs = Math.abs(n).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return `${sign}${currency} ${abs}`;
  }

  function calcIRR(inv, flows) {
    if (inv <= 0 || !flows.length) return null;
    const sumPos = flows.reduce((a, b) => a + b, 0);
    if (sumPos <= 0) return null;
    const f = (r) =>
      -inv + flows.reduce((acc, cf, idx) => acc + cf / Math.pow(1 + r, idx + 1), 0);
    let lo = -0.95;
    let hi = 5.0;
    if (f(lo) * f(hi) > 0) return null;
    for (let i = 0; i < 120; i++) {
      const mid = (lo + hi) / 2;
      if (f(mid) > 0) lo = mid;
      else hi = mid;
    }
    return ((lo + hi) / 2) * 100;
  }

  function calcPRI(inv, flows) {
    let cum = 0;
    const rows = [];
    let pri = null;
    let detail = "";
    for (let i = 0; i < flows.length; i++) {
      const prev = cum;
      cum += flows[i];
      rows.push({ year: i + 1, flow: flows[i], cum });
      if (pri === null && cum >= inv && flows[i] > 0) {
        const rem = inv - prev;
        pri = i + rem / flows[i];
        detail = `${i} + (${rem.toFixed(2)} / ${flows[i].toFixed(2)}) = ${pri.toFixed(2)} años`;
      }
    }
    return { pri, detail, rows };
  }

  function buildSingleYearRows(n, preset) {
    const tbody = document.getElementById("calc-single-rows");
    if (!tbody) return;
    let html = "";
    for (let t = 1; t <= n; t++) {
      const row = preset?.[t - 1] || { op: 30000, ben: 60000, ext: 0, vr: 0 };
      html += `<tr>
        <td><strong>Año ${t}</strong></td>
        <td><input type="number" class="calc-inp" data-col="op" data-y="${t}" value="${row.op}" step="any" /></td>
        <td><input type="number" class="calc-inp" data-col="ben" data-y="${t}" value="${row.ben}" step="any" /></td>
        <td><input type="number" class="calc-inp" data-col="ext" data-y="${t}" value="${row.ext}" step="any" /></td>
        <td><input type="number" class="calc-inp" data-col="vr" data-y="${t}" value="${row.vr}" step="any" /></td>
      </tr>`;
    }
    tbody.innerHTML = html;
  }

  function runSingleCalculation() {
    const cur = document.getElementById("calc-currency").value || "USD";
    const inv = Number(document.getElementById("calc-inv").value) || 0;
    const kPct = Number(document.getElementById("calc-rate").value) || 0;
    const k = kPct / 100;
    const priMax = Number(document.getElementById("calc-primax").value) || 0;
    const n = Number(document.getElementById("calc-years").value) || 5;

    const ops = [], bens = [], exts = [], vrs = [], flows = [], pvs = [];
    for (let t = 1; t <= n; t++) {
      const op = Number(document.querySelector(`[data-col="op"][data-y="${t}"]`)?.value) || 0;
      const ben = Number(document.querySelector(`[data-col="ben"][data-y="${t}"]`)?.value) || 0;
      const ext = Number(document.querySelector(`[data-col="ext"][data-y="${t}"]`)?.value) || 0;
      const vr = Number(document.querySelector(`[data-col="vr"][data-y="${t}"]`)?.value) || 0;
      const fc = ben + vr - op - ext;
      const pv = fc / Math.pow(1 + k, t);
      ops.push(op); bens.push(ben); exts.push(ext); vrs.push(vr);
      flows.push(fc); pvs.push(pv);
    }

    const sumOp = ops.reduce((a, b) => a + b, 0);
    const sumExt = exts.reduce((a, b) => a + b, 0);
    const sumBen = bens.reduce((a, b) => a + b, 0);
    const sumVr = vrs.reduce((a, b) => a + b, 0);
    const tco = inv + sumOp + sumExt;
    const benTotConVr = sumBen + sumVr;
    const roiConVr = tco > 0 ? ((benTotConVr - tco) / tco) * 100 : 0;
    const roiSinVr = tco > 0 ? ((sumBen - tco) / tco) * 100 : 0;
    const sumPv = pvs.reduce((a, b) => a + b, 0);
    const van = -inv + sumPv;
    const priSimple = calcPRI(inv, flows);
    const priDesc = calcPRI(inv, pvs);
    const tir = calcIRR(inv, flows);

    let tirStepsText = "   TIR = No definida (flujos insuficientes o sin cambio de signo)";
    if (tir !== null) {
      const k1 = Math.floor(tir);
      const k2 = k1 + 1;
      const evalVan = (pct) => {
        const r = pct / 100;
        const arr = flows.map((fc, i) => fc / Math.pow(1 + r, i + 1));
        const s = arr.reduce((a, b) => a + b, 0);
        return { sumPv: s, van: s - inv };
      };
      const e1 = evalVan(k1);
      const e2 = evalVan(k2);
      const denom = e1.van - e2.van;
      const tirInterp = denom !== 0 ? k1 + (k2 - k1) * (e1.van / denom) : tir;
      const excelArgs = [-inv, ...flows].map((x) => Math.round(x * 100) / 100).join("; ");
      tirStepsText =
        `   TIR (Paso a paso por Tanteo + Interpolación):\n` +
        `   • Ecuación: 0 = −${fmt(inv, cur)} + Σ [FCₜ / (1 + TIR)ᵗ]\n` +
        `   • Prueba k₁ = ${k1}% → Σ VP = ${fmt(e1.sumPv, cur)} → VAN₁ = ${e1.van >= 0 ? "+" : ""}${fmt(e1.van, cur)}\n` +
        `   • Prueba k₂ = ${k2}% → Σ VP = ${fmt(e2.sumPv, cur)} → VAN₂ = ${fmt(e2.van, cur)}\n` +
        `   • Interpolación: ${k1}% + (${k2}% − ${k1}%) × [${e1.van.toFixed(2)} / (${e1.van.toFixed(2)} − (${e2.van.toFixed(2)}))] = ${tirInterp.toFixed(2)}%\n` +
        `   • Excel: =TIR(${excelArgs}) = ${tir.toFixed(2)}% (comparado con k = ${kPct}%)`;
    }

    // Sensibilidad -15% beneficios
    const flowsSens = flows.map((_, i) => bens[i] * 0.85 + vrs[i] - ops[i] - exts[i]);
    const pvsSens = flowsSens.map((fc, i) => fc / Math.pow(1 + k, i + 1));
    const vanSens = -inv + pvsSens.reduce((a, b) => a + b, 0);
    const benSensTot = sumBen * 0.85 + sumVr;
    const roiSens = tco > 0 ? ((benSensTot - tco) / tco) * 100 : 0;
    const priSens = calcPRI(inv, flowsSens);
    const tirSens = calcIRR(inv, flowsSens);

    const cumpleVan = van > 0;
    const cumplePri = !priMax || (priSimple.pri !== null && priSimple.pri <= priMax);
    const aprobado = cumpleVan && cumplePri;

    let cumS = 0, cumD = 0;
    const tableRows = flows
      .map((fc, i) => {
        cumS += fc;
        cumD += pvs[i];
        const factor = Math.pow(1 + k, i + 1);
        return `<tr>
          <td>Año ${i + 1}</td>
          <td>${fmt(ops[i], cur)}</td>
          <td>${fmt(exts[i], cur)}</td>
          <td>${fmt(bens[i], cur)}</td>
          <td>${fmt(vrs[i], cur)}</td>
          <td><strong>${fmt(fc, cur)}</strong></td>
          <td>${factor.toFixed(4)}</td>
          <td>${fmt(pvs[i], cur)}</td>
          <td>${fmt(cumS, cur)}</td>
          <td>${fmt(cumD, cur)}</td>
        </tr>`;
      })
      .join("");

    const out = document.getElementById("calc-single-output");
    out.innerHTML = `
      <div class="callout ${aprobado ? "ok" : "important"}">
        <div class="callout-title">${aprobado ? "✅ VEREDICTO: PROYECTO VIABLE — APROBAR" : "⚠️ VEREDICTO: REVISAR / NO CUMPLE TODOS LOS CRITERIOS"}</div>
        <div>
          <strong>TCO:</strong> ${fmt(tco, cur)} ·
          <strong>ROI:</strong> ${roiConVr.toFixed(2)}% ${sumVr > 0 ? `(sin VR: ${roiSinVr.toFixed(2)}%)` : ""} ·
          <strong>VAN (${kPct}%):</strong> ${fmt(van, cur)} ·
          <strong>PRI Simple:</strong> ${priSimple.pri !== null ? priSimple.pri.toFixed(2) + " años" : "No recupera"} ·
          <strong>PRI Desc.:</strong> ${priDesc.pri !== null ? priDesc.pri.toFixed(2) + " años" : "No recupera"} ·
          <strong>TIR:</strong> ${tir !== null ? tir.toFixed(2) + "%" : "N/A"}
        </div>
      </div>

      <div class="table-wrap">
        <div class="table-caption">Tabla Completa Año por Año (Flujos Netos, Valor Presente y Acumulados)</div>
        <table>
          <thead>
            <tr>
              <th>Año</th><th>Costo Op.</th><th>Extraord.</th><th>Beneficio</th><th>Valor Res.</th>
              <th>Flujo Neto</th><th>(1+k)^t</th><th>VP (Flujo)</th><th>Acum. Simple</th><th>Acum. Desc.</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Año 0</strong></td><td>—</td><td>—</td><td>—</td><td>—</td><td><strong>${fmt(-inv, cur)}</strong></td><td>1.0000</td><td>${fmt(-inv, cur)}</td><td>${fmt(-inv, cur)}</td><td>${fmt(-inv, cur)}</td></tr>
            ${tableRows}
          </tbody>
        </table>
      </div>

      <div class="step-box">
        <h4 class="step-title">Desarrollo Paso a Paso Listo para Explicar en Cámara</h4>
        <div class="step-calc">1) TCO = Inversión Inicial + Σ Costos Op. + Σ Extraordinarios
   TCO = ${fmt(inv, cur)} + ${fmt(sumOp, cur)} + ${fmt(sumExt, cur)} = ${fmt(tco, cur)}

2) Beneficios Totales = Σ Beneficios ${sumVr > 0 ? "+ Valor Residual " : ""}= ${fmt(benTotConVr, cur)}
   ROI = [(${fmt(benTotConVr, cur)} − ${fmt(tco, cur)}) / ${fmt(tco, cur)}] × 100 = ${roiConVr.toFixed(2)}%

3) PRI Simple: Inversión ${fmt(inv, cur)} → ${priSimple.pri !== null ? priSimple.detail : "No se recupera en el horizonte"}
   PRI Descontado (${kPct}%): ${priDesc.pri !== null ? priDesc.detail : "No se recupera en valor presente"}

4) VAN (${kPct}%) = −I₀ + Σ VP = −${fmt(inv, cur)} + ${fmt(sumPv, cur)} = ${fmt(van, cur)}
${tirStepsText}

5) Sensibilidad (−15% en beneficios operativos):
   • ROI: ${roiSens.toFixed(2)}% | VAN: ${fmt(vanSens, cur)} | PRI Simple: ${priSens.pri !== null ? priSens.pri.toFixed(2) + " años" : "No recupera"} | TIR: ${tirSens !== null ? tirSens.toFixed(2) + "%" : "N/A"}</div>
        <div class="callout meaning">
          <div class="callout-title">🎤 Frase lista para decir en cámara</div>
          <div>“Con un TCO de ${fmt(tco, cur)} y beneficios totales de ${fmt(benTotConVr, cur)}, el proyecto logra un ROI de ${roiConVr.toFixed(2)}%, recupera la inversión en ${priSimple.pri !== null ? priSimple.pri.toFixed(2) + " años" : "más del horizonte"} y genera un VAN de ${fmt(van, cur)} al ${kPct}% (TIR de ${tir !== null ? tir.toFixed(2) + "%" : "N/A"}). ${aprobado ? "Como crea valor económico y cumple la política de liquidez, recomiendo aprobarlo con control de riesgos TI." : "Dado que no cumple todos los criterios financieros exigidos, recomiendo reformular el alcance o hacerlo por fases."}”</div>
        </div>
      </div>
    `;
  }

  function runCompareCalculation() {
    const cur = document.getElementById("cmp-currency").value || "US$";
    const n = Number(document.getElementById("cmp-years").value) || 5;

    const aName = document.getElementById("cmp-a-name").value || "Alternativa A";
    const aInit = Number(document.getElementById("cmp-a-init").value) || 0;
    const aAnn = Number(document.getElementById("cmp-a-ann").value) || 0;
    const aExt = Number(document.getElementById("cmp-a-ext").value) || 0;
    const aExtY = Number(document.getElementById("cmp-a-exty").value) || 3;
    const aBenAnn = Number(document.getElementById("cmp-a-ben").value) || 0;

    const bName = document.getElementById("cmp-b-name").value || "Alternativa B";
    const bInit = Number(document.getElementById("cmp-b-init").value) || 0;
    const bAnn = Number(document.getElementById("cmp-b-ann").value) || 0;
    const bExt = Number(document.getElementById("cmp-b-ext").value) || 0;
    const bExtY = Number(document.getElementById("cmp-b-exty").value) || 3;
    const bBenAnn = Number(document.getElementById("cmp-b-ben").value) || 0;

    const aTco = aInit + n * aAnn + aExt;
    const aBen = n * aBenAnn;
    const aNeto = aTco - aBen;
    const aRoi = aTco > 0 ? ((aBen - aTco) / aTco) * 100 : 0;

    const bTco = bInit + n * bAnn + bExt;
    const bBen = n * bBenAnn;
    const bNeto = bTco - bBen;
    const bRoi = bTco > 0 ? ((bBen - bTco) / bTco) * 100 : 0;

    const winner = bRoi >= aRoi ? bName : aName;
    const loser = bRoi >= aRoi ? aName : bName;
    const winRoi = Math.max(aRoi, bRoi);
    const winNeto = bRoi >= aRoi ? bNeto : aNeto;

    let yearRows = `<tr><td>Año 0 (Inicial)</td><td>${fmt(aInit, cur)}</td><td>${fmt(bInit, cur)}</td></tr>`;
    for (let t = 1; t <= n; t++) {
      const ca = aAnn + (t === aExtY ? aExt : 0);
      const cb = bAnn + (t === bExtY ? bExt : 0);
      yearRows += `<tr><td>Año ${t}${t === aExtY && aExt > 0 ? " (incl. extraord. A)" : ""}${t === bExtY && bExt > 0 ? " (incl. extraord. B)" : ""}</td><td>${fmt(ca, cur)}</td><td>${fmt(cb, cur)}</td></tr>`;
    }

    document.getElementById("calc-compare-output").innerHTML = `
      <div class="callout ok">
        <div class="callout-title">🏆 RECOMENDACIÓN AUTOMÁTICA: ${winner}</div>
        <div>Presenta mejor ROI (<strong>${winRoi.toFixed(2)}%</strong>) y mejor TCO neto (<strong>${fmt(winNeto, cur)}</strong>) frente a ${loser}.</div>
      </div>

      <div class="table-wrap">
        <div class="table-caption">Tabla de Costos Año 0 a Año ${n}</div>
        <table>
          <thead><tr><th>Periodo</th><th>${aName}</th><th>${bName}</th></tr></thead>
          <tbody>
            ${yearRows}
            <tr><td><strong>TCO Bruto (${n} años)</strong></td><td><strong>${fmt(aTco, cur)}</strong></td><td><strong>${fmt(bTco, cur)}</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="table-wrap">
        <div class="table-caption">Cuadro Comparativo Final (Criterio del Curso: ROI sobre TCO Bruto)</div>
        <table>
          <thead><tr><th>Indicador</th><th>${aName}</th><th>${bName}</th></tr></thead>
          <tbody>
            <tr><td>TCO Bruto</td><td>${fmt(aTco, cur)}</td><td>${fmt(bTco, cur)}</td></tr>
            <tr><td>Beneficios Acumulados (${n} años)</td><td>${fmt(aBen, cur)}</td><td>${fmt(bBen, cur)}</td></tr>
            <tr><td>TCO Neto (TCO Bruto − Beneficios)</td><td><strong>${fmt(aNeto, cur)}</strong></td><td><strong>${fmt(bNeto, cur)}</strong></td></tr>
            <tr><td>ROI = [(Ben − TCO Bruto) / TCO Bruto] × 100</td><td><strong>${aRoi.toFixed(2)}%</strong></td><td><strong>${bRoi.toFixed(2)}%</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout meaning">
        <div class="callout-title">🎤 Frase lista para decir en cámara</div>
        <div>“Al comparar ambas opciones a ${n} años, recomiendo <strong>${winner}</strong>. Aunque debemos revisar el TCO bruto (${fmt(aTco, cur)} vs ${fmt(bTco, cur)}), la decisión correcta incorpora los beneficios generados: ${winner} obtiene un TCO neto de ${fmt(winNeto, cur)} y un ROI de ${winRoi.toFixed(2)}%, superando claramente a ${loser}.”</div>
      </div>
    `;
  }

  window.initCalculator = function () {
    const modeBtns = document.querySelectorAll("[data-calc-mode]");
    modeBtns.forEach((b) => {
      b.addEventListener("click", () => {
        modeBtns.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        document.getElementById("calc-panel-single").style.display = b.dataset.calcMode === "single" ? "block" : "none";
        document.getElementById("calc-panel-compare").style.display = b.dataset.calcMode === "compare" ? "block" : "none";
      });
    });

    const yearsSel = document.getElementById("calc-years");
    yearsSel?.addEventListener("change", () => {
      buildSingleYearRows(Number(yearsSel.value));
      runSingleCalculation();
    });

    document.getElementById("calc-run-single")?.addEventListener("click", runSingleCalculation);
    document.getElementById("calc-run-compare")?.addEventListener("click", runCompareCalculation);

    document.getElementById("preset-caso1")?.addEventListener("click", () => {
      document.getElementById("calc-currency").value = "USD";
      document.getElementById("calc-years").value = "5";
      document.getElementById("calc-inv").value = 85000;
      document.getElementById("calc-rate").value = 12;
      document.getElementById("calc-primax").value = 4;
      buildSingleYearRows(5, [
        { op: 32000, ben: 48000, ext: 0, vr: 0 },
        { op: 34000, ben: 58000, ext: 0, vr: 0 },
        { op: 36000, ben: 68000, ext: 15000, vr: 0 },
        { op: 38000, ben: 76000, ext: 0, vr: 0 },
        { op: 40000, ben: 82000, ext: 0, vr: 5000 }
      ]);
      runSingleCalculation();
    });

    document.getElementById("preset-flujos")?.addEventListener("click", () => {
      document.getElementById("calc-currency").value = "US$";
      document.getElementById("calc-years").value = "5";
      document.getElementById("calc-inv").value = 360000;
      document.getElementById("calc-rate").value = 11;
      document.getElementById("calc-primax").value = 4;
      buildSingleYearRows(5, [
        { op: 0, ben: 85000, ext: 0, vr: 0 },
        { op: 0, ben: 105000, ext: 0, vr: 0 },
        { op: 0, ben: 125000, ext: 0, vr: 0 },
        { op: 0, ben: 145000, ext: 0, vr: 0 },
        { op: 0, ben: 160000, ext: 0, vr: 0 }
      ]);
      runSingleCalculation();
    });

    // Initial load with Caso 1 preset
    buildSingleYearRows(5, [
      { op: 32000, ben: 48000, ext: 0, vr: 0 },
      { op: 34000, ben: 58000, ext: 0, vr: 0 },
      { op: 36000, ben: 68000, ext: 15000, vr: 0 },
      { op: 38000, ben: 76000, ext: 0, vr: 0 },
      { op: 40000, ben: 82000, ext: 0, vr: 5000 }
    ]);
    runSingleCalculation();
    runCompareCalculation();
  };
})();
