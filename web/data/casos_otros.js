window.CASOS_OTROS = [
  {
    id: "avanzado-1",
    group: "Evaluación Económica TI (Avanzados)",
    sourceFile: "Casos_ROI_TCO_VAN_PRI_TIR_Ingenieria_Informatica.docx",
    numberLabel: "Avanzado 1",
    title: "AndeSoft S.A.C. — Sistema inteligente de mesa de ayuda",
    indicators: ["Flujo Neto", "TCO", "ROI", "VAN", "PRI Simple", "PRI Descontado", "TIR", "Sensibilidad -15%"],
    verdict: "ACEPTAR EL PROYECTO — VAN S/ 207,800.38, TIR 37.44%, PRI simple 2.36 años (≤ 3 años) y resistente a caída de -15% en beneficios",
    verdictType: "success",
    enunciado:
      "La empresa AndeSoft S.A.C. atiende incidentes de TI mediante correo y hojas de cálculo. La Gerencia de Tecnología evalúa implementar un sistema inteligente de mesa de ayuda (automatización de tickets, base de conocimiento y chatbot interno) en un horizonte de 5 años. Supuestos: tasa mínima requerida k = 12% anual, sin valor residual, flujos al final de cada año y exigencia corporativa de PRI simple máximo de 3 años. Además, se exige evaluar un escenario de sensibilidad donde todos los beneficios caen 15%.",
    dataTables: [
      {
        title: "Inversión inicial (Año 0)",
        headers: ["Concepto", "Monto (S/)"],
        rows: [
          ["Licencias y configuración inicial", "S/ 120,000"],
          ["Integración con directorio y sistemas internos", "S/ 70,000"],
          ["Infraestructura y dispositivos", "S/ 40,000"],
          ["Capacitación y gestión del cambio", "S/ 20,000"],
          ["Contingencia de implementación", "S/ 10,000"],
          ["Total Inversión Inicial (I₀)", "S/ 260,000"]
        ]
      },
      {
        title: "Costos operativos anuales (Años 1 a 5)",
        headers: ["Concepto", "Costo anual (S/)", "Total 5 años (S/)"],
        rows: [
          ["Suscripción en la nube", "S/ 36,000", "S/ 180,000"],
          ["Soporte funcional y técnico", "S/ 18,000", "S/ 90,000"],
          ["Monitoreo y ciberseguridad", "S/ 6,000", "S/ 30,000"],
          ["Total Costos Operativos", "S/ 60,000", "S/ 300,000"]
        ]
      },
      {
        title: "Beneficios económicos esperados (Años 1 a 5)",
        headers: ["Año", "Ahorro de horas (S/)", "Menos interrupciones (S/)", "Beneficio total (S/)"],
        rows: [
          ["1", "S/ 90,000", "S/ 60,000", "S/ 150,000"],
          ["2", "S/ 105,000", "S/ 75,000", "S/ 180,000"],
          ["3", "S/ 115,000", "S/ 85,000", "S/ 200,000"],
          ["4", "S/ 120,000", "S/ 95,000", "S/ 215,000"],
          ["5", "S/ 125,000", "S/ 100,000", "S/ 225,000"],
          ["Total", "S/ 555,000", "S/ 415,000", "S/ 970,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Construcción del flujo neto anual",
        formula: "FC_t = Beneficio total_t − Costo operativo_t   (y en t = 0: FC₀ = −I₀)",
        calculation:
          "Año 0: −S/ 260,000\n" +
          "Año 1: 150,000 − 60,000 = S/ 90,000\n" +
          "Año 2: 180,000 − 60,000 = S/ 120,000\n" +
          "Año 3: 200,000 − 60,000 = S/ 140,000\n" +
          "Año 4: 215,000 − 60,000 = S/ 155,000\n" +
          "Año 5: 225,000 − 60,000 = S/ 165,000\n" +
          "Suma de flujos operativos (Años 1–5) = S/ 670,000; Flujo neto acumulado total = 670,000 − 260,000 = S/ 410,000.",
        table: {
          headers: ["Año", "Beneficio (S/)", "Costo Operativo (S/)", "Flujo Neto FC_t (S/)", "Acumulado Simple (S/)"],
          rows: [
            ["0", "—", "—", "-260,000", "-260,000"],
            ["1", "150,000", "60,000", "90,000", "-170,000"],
            ["2", "180,000", "60,000", "120,000", "-50,000"],
            ["3", "200,000", "60,000", "140,000", "+90,000"],
            ["4", "215,000", "60,000", "155,000", "+245,000"],
            ["5", "225,000", "60,000", "165,000", "+410,000"],
            ["Total", "970,000", "300,000", "410,000", "—"]
          ]
        },
        result: "Flujos netos anuales: [90,000; 120,000; 140,000; 155,000; 165,000] S/ (Neto total: S/ 410,000)",
        meaning: "El proyecto genera flujos positivos y crecientes desde el primer año, superando holgadamente los S/ 60,000 anuales de operación."
      },
      {
        title: "Pregunta 2: Cálculo del TCO a 5 años",
        formula: "TCO = Inversión inicial + Σ Costos operativos_t",
        calculation:
          "Inversión inicial (I₀) = S/ 260,000\n" +
          "Costos operativos en 5 años = S/ 60,000 × 5 = S/ 300,000\n" +
          "TCO = 260,000 + 300,000 = S/ 560,000",
        result: "TCO (5 años) = S/ 560,000",
        meaning: "Poseer y operar la mesa de ayuda durante 5 años cuesta S/ 560,000 en total (46.4% inversión inicial y 53.6% operación continua)."
      },
      {
        title: "Pregunta 3: Cálculo del ROI acumulado",
        formula: "ROI = [(Beneficios acumulados − TCO) / TCO] × 100",
        calculation:
          "Beneficios acumulados (5 años) = 150,000 + 180,000 + 200,000 + 215,000 + 225,000 = S/ 970,000\n" +
          "Ganancia neta acumulada = 970,000 − 560,000 = S/ 410,000\n" +
          "ROI = (410,000 / 560,000) × 100 = 73.2143% ≈ 73.21%",
        result: "ROI acumulado = 73.21%",
        meaning: "Por cada S/ 1.00 destinado al costo total de propiedad (TCO), el proyecto devuelve ese sol y genera S/ 0.73 adicionales de beneficio neto."
      },
      {
        title: "Pregunta 4: Cálculo del VAN al 12%",
        formula: "VAN = −I₀ + Σ [FC_t / (1 + 0.12)^t]",
        calculation:
          "VP₁ = 90,000 / (1.12)^1 = 90,000 / 1.120000 = S/ 80,357.14\n" +
          "VP₂ = 120,000 / (1.12)^2 = 120,000 / 1.254400 = S/ 95,663.27\n" +
          "VP₃ = 140,000 / (1.12)^3 = 140,000 / 1.404928 = S/ 99,649.23\n" +
          "VP₄ = 155,000 / (1.12)^4 = 155,000 / 1.573519 = S/ 98,505.30\n" +
          "VP₅ = 165,000 / (1.12)^5 = 165,000 / 1.762342 = S/ 93,625.43\n" +
          "Suma de VP = S/ 467,800.38\n" +
          "VAN = 467,800.38 − 260,000 = S/ 207,800.38",
        table: {
          headers: ["Año (t)", "FC_t (S/)", "Factor (1.12)^t", "VP_t (S/)", "VP Acumulado (S/)"],
          rows: [
            ["0", "-260,000", "1.0000", "-260,000.00", "-260,000.00"],
            ["1", "90,000", "1.1200", "80,357.14", "-179,642.86"],
            ["2", "120,000", "1.2544", "95,663.27", "-83,979.59"],
            ["3", "140,000", "1.4049", "99,649.23", "+15,669.64"],
            ["4", "155,000", "1.5735", "98,505.30", "+114,174.94"],
            ["5", "165,000", "1.7623", "93,625.43", "+207,800.38"]
          ]
        },
        result: "VAN (12%) = S/ 207,800.38",
        meaning: "El VAN es altamente positivo: además de recuperar la inversión y rendir el 12% anual exigido, crea S/ 207,800.38 de valor económico neto hoy."
      },
      {
        title: "Pregunta 5: Cálculo del PRI simple y PRI descontado",
        formula: "PRI = Año anterior + |Saldo pendiente| / Flujo del año de recuperación",
        calculation:
          "• PRI simple (sin descuento):\n" +
          "  Acumulado Año 1 = 90,000; Año 2 = 210,000 (saldo pendiente = 260,000 − 210,000 = S/ 50,000).\n" +
          "  En el Año 3 ingresan S/ 140,000:\n" +
          "  PRI_simple = 2 + (50,000 / 140,000) = 2 + 0.3571 = 2.36 años (~2 años y 4.3 meses).\n\n" +
          "• PRI descontado (al 12%):\n" +
          "  VP acumulado Año 1 = 80,357.14; Año 2 = 176,020.41 (saldo pendiente = 260,000 − 176,020.41 = S/ 83,979.59).\n" +
          "  VP del Año 3 = S/ 99,649.23:\n" +
          "  PRI_desc = 2 + (83,979.59 / 99,649.23) = 2 + 0.8428 = 2.84 años (~2 años y 10.1 meses).",
        result: "PRI simple = 2.36 años | PRI descontado = 2.84 años",
        meaning: "Ambos indicadores cumplen el tope de 3 años. Incluso reconociendo el valor del dinero en el tiempo (12%), la inversión se recupera antes del tercer año."
      },
      {
        title: "Pregunta 6: Cálculo paso a paso e interpretación de la TIR",
        formula: "0 = −260,000 + 90,000/(1+r)¹ + 120,000/(1+r)² + 140,000/(1+r)³ + 155,000/(1+r)⁴ + 165,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 12% el VAN fue muy alto (+S/ 207,800.38), subimos la tasa de prueba hasta encerrar el cero:\n\n" +
          "1) Prueba con k₁ = 37% (0.37):\n" +
          "   • VP₁ = 90,000 / 1.37¹ = 65,693.43  |  VP₂ = 120,000 / 1.37² = 63,935.21\n" +
          "   • VP₃ = 140,000 / 1.37³ = 54,446.04  |  VP₄ = 155,000 / 1.37⁴ = 43,999.67  |  VP₅ = 165,000 / 1.37⁵ = 34,188.58\n" +
          "   • Σ VP(37%) = S/ 262,262.94  →  VAN₁ = 262,262.94 − 260,000 = +S/ 2,262.94 (> 0)\n\n" +
          "2) Prueba con k₂ = 38% (0.38):\n" +
          "   • VP₁ = 90,000 / 1.38¹ = 65,217.39  |  VP₂ = 120,000 / 1.38² = 63,011.97\n" +
          "   • VP₃ = 140,000 / 1.38³ = 53,270.99  |  VP₄ = 155,000 / 1.38⁴ = 42,738.11  |  VP₅ = 165,000 / 1.38⁵ = 32,967.69\n" +
          "   • Σ VP(38%) = S/ 257,206.16  →  VAN₂ = 257,206.16 − 260,000 = −S/ 2,793.84 (< 0)\n\n" +
          "3) Interpolación lineal entre 37% y 38%:\n" +
          "   TIR ≈ 37% + (38% − 37%) × [2,262.94 / (2,262.94 − (−2,793.84))]\n" +
          "   TIR ≈ 37% + (2,262.94 / 5,056.78) = 37% + 0.45% = 37.45%\n\n" +
          "4) Exacto en Excel: =TIR(-260000; 90000; 120000; 140000; 155000; 165000) = 37.44%",
        result: "TIR = 37.44% anual (interpolado: 37.45%)",
        meaning: "La rentabilidad interna anual (37.44%) es más del triple de la tasa mínima requerida (12%), otorgando un margen de seguridad de 25.44 puntos porcentuales."
      },
      {
        title: "Pregunta 7: Recomendación gerencial basada en indicadores",
        formula: "Criterios: VAN > 0, TIR > 12%, PRI simple ≤ 3 años, ROI > 0%",
        calculation:
          "1. VAN (12%) = S/ 207,800.38 > 0 → CUMPLE (crea valor).\n" +
          "2. TIR = 37.44% > 12% → CUMPLE (rentabilidad muy superior al costo de capital).\n" +
          "3. PRI simple = 2.36 años ≤ 3 años (y PRI descontado = 2.84 años) → CUMPLE.\n" +
          "4. ROI acumulado = 73.21% → CUMPLE.",
        result: "RECOMENDACIÓN: ACEPTAR e implementar el proyecto",
        meaning: "Todos los indicadores financieros respaldan de forma contundente la aprobación del sistema inteligente de mesa de ayuda."
      },
      {
        title: "Pregunta 8: Análisis de sensibilidad (Beneficios −15%)",
        formula: "Beneficio_sens_t = Beneficio_t × 0.85   |   FC_sens_t = Beneficio_sens_t − 60,000",
        calculation:
          "Nuevos beneficios (−15%): Año 1 = 127,500; Año 2 = 153,000; Año 3 = 170,000; Año 4 = 182,750; Año 5 = 191,250. Total = S/ 824,500.\n" +
          "TCO no cambia = S/ 560,000.\n" +
          "Nuevos flujos netos (−60,000/año): [67,500; 93,000; 110,000; 122,750; 131,250].\n" +
          "• ROI_sens = (824,500 − 560,000) / 560,000 × 100 = 264,500 / 560,000 × 100 = 47.23%\n" +
          "• VP al 12%: 60,267.86 + 74,139.03 + 78,295.83 + 78,009.84 + 74,474.77 = S/ 365,187.33\n" +
          "• VAN_sens = 365,187.33 − 260,000 = S/ 105,187.33\n" +
          "• PRI_simple_sens: Acum. Año 2 = 160,500 (falta 99,500) → 2 + 99,500 / 110,000 = 2.90 años (aún ≤ 3 años).\n" +
          "• PRI_desc_sens: VP Acum. Año 3 = 212,702.72 (falta 47,297.28) → 3 + 47,297.28 / 78,009.84 = 3.61 años.\n" +
          "• TIR_sens = 25.52% (sigue siendo más del doble del 12%).",
        table: {
          headers: ["Indicador", "Escenario Base", "Sensibilidad (−15% Beneficios)", "¿Sigue cumpliendo?"],
          rows: [
            ["Beneficios totales", "S/ 970,000", "S/ 824,500", "—"],
            ["TCO (5 años)", "S/ 560,000", "S/ 560,000", "—"],
            ["ROI acumulado", "73.21%", "47.23%", "Sí (positivo)"],
            ["VAN (12%)", "S/ 207,800.38", "S/ 105,187.33", "Sí (> 0)"],
            ["PRI simple (≤ 3 años)", "2.36 años", "2.90 años", "Sí (≤ 3 años)"],
            ["PRI descontado", "2.84 años", "3.61 años", "Informativo"],
            ["TIR (> 12%)", "37.44%", "25.52%", "Sí (> 12%)"]
          ]
        },
        result: "Sensibilidad −15%: ROI 47.23% | VAN S/ 105,187.33 | PRI 2.90 años (desc. 3.61) | TIR 25.52%",
        meaning: "El proyecto es altamente robusto: incluso si los beneficios se redujeran en 15%, continúa generando más de S/ 105 mil en VAN y cumple el límite de PRI simple ≤ 3 años."
      }
    ],
    meaningGlobal:
      "La implementación del sistema inteligente de mesa de ayuda en AndeSoft S.A.C. es financieramente muy sólida y resiliente. Con una inversión de S/ 260,000 y un TCO de S/ 560,000 a 5 años, genera S/ 970,000 en beneficios, un VAN de S/ 207,800.38, una TIR de 37.44% y recupera la inversión en 2.36 años. Incluso ante una caída del 15% en beneficios, mantiene todos los criterios de aprobación.",
    importantParts: [
      "El costo operativo anual (S/ 60,000) permanece constante en ambos escenarios, por lo que una caída del 15% en beneficios reduce el VAN casi a la mitad (de S/ 207,800 a S/ 105,187) debido al apalancamiento operativo.",
      "Diferencia clave entre PRI simple (2.36 años) y PRI descontado (2.84 años): el descontado siempre es mayor porque los flujos futuros valen menos en moneda de hoy.",
      "La exigencia de la empresa (PRI simple ≤ 3 años) se cumple incluso en el escenario adverso (2.90 años), reduciendo el riesgo de ejecución."
    ]
  },

  {
    id: "avanzado-2",
    group: "Evaluación Económica TI (Avanzados)",
    sourceFile: "Casos_ROI_TCO_VAN_PRI_TIR_Ingenieria_Informatica.docx",
    numberLabel: "Avanzado 2",
    title: "NovaRetail Perú — Plataforma de analítica de datos (6 años)",
    indicators: ["Flujo Neto", "TCO", "ROI", "VAN", "PRI Simple", "PRI Descontado", "TIR", "Escenario Estrés"],
    verdict: "ACEPTAR EL PROYECTO — Supera los 4 criterios (VAN S/ 576,842.91, ROI 103.85%, PRI 2.40 años, TIR 41.61%) incluso bajo estrés extremo",
    verdictType: "success",
    enunciado:
      "NovaRetail Perú desea implementar una plataforma de analítica de datos para comercio electrónico en un horizonte de 6 años. Incluye costos operativos variables, una actualización tecnológica de S/ 40,000 incluida en el costo operativo del año 4 (total S/ 126,000) y un valor residual de S/ 40,000 al final del año 6 (tratado como ingreso de caja). Criterios de decisión: tasa mínima k = 10%, ROI mínimo ≥ 50%, PRI simple máximo ≤ 3.5 años y TIR mínima ≥ 20%. Se pide además un escenario de estrés: +20% en inversión inicial y −10% en beneficios operativos (manteniendo costos operativos y valor residual iguales).",
    dataTables: [
      {
        title: "Inversión inicial (Año 0)",
        headers: ["Concepto", "Monto (S/)"],
        rows: [
          ["Desarrollo y configuración de la plataforma", "S/ 260,000"],
          ["Migración y depuración de datos", "S/ 80,000"],
          ["Servidores y equipamiento inicial", "S/ 70,000"],
          ["Capacitación y adopción", "S/ 30,000"],
          ["Total Inversión Inicial (I₀)", "S/ 440,000"]
        ]
      },
      {
        title: "Proyección anual de beneficios, costos operativos y eventos especiales",
        headers: ["Año", "Beneficios brutos (S/)", "Costos operativos (S/)", "Valor Residual (S/)", "Observación"],
        rows: [
          ["1", "S/ 230,000", "S/ 75,000", "—", "Operación inicial"],
          ["2", "S/ 270,000", "S/ 78,000", "—", "Mayor adopción"],
          ["3", "S/ 315,000", "S/ 82,000", "—", "Modelos predictivos maduros"],
          ["4", "S/ 350,000", "S/ 126,000", "—", "Incluye actualización de S/ 40,000"],
          ["5", "S/ 385,000", "S/ 90,000", "—", "Escalamiento regional"],
          ["6", "S/ 420,000", "S/ 95,000", "S/ 40,000", "Operación estable + Valor residual"],
          ["Total", "S/ 1,970,000", "S/ 546,000", "S/ 40,000", "Beneficio total = S/ 2,010,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Flujo neto anual (con actualización Año 4 y valor residual Año 6)",
        formula: "FC_t = Beneficio bruto_t − Costo operativo_t + Valor residual_t",
        calculation:
          "Año 0: −S/ 440,000\n" +
          "Año 1: 230,000 − 75,000 = S/ 155,000\n" +
          "Año 2: 270,000 − 78,000 = S/ 192,000\n" +
          "Año 3: 315,000 − 82,000 = S/ 233,000\n" +
          "Año 4: 350,000 − 126,000 (ya incluye actualización S/ 40,000) = S/ 224,000\n" +
          "Año 5: 385,000 − 90,000 = S/ 295,000\n" +
          "Año 6: 420,000 − 95,000 + 40,000 (valor residual) = S/ 365,000\n" +
          "Suma flujos Años 1–6 = S/ 1,464,000; Flujo neto total (incl. Año 0) = S/ 1,024,000.",
        table: {
          headers: ["Año", "Beneficio + VR (S/)", "Costo Operativo (S/)", "Flujo Neto FC_t (S/)", "Acumulado Simple (S/)"],
          rows: [
            ["0", "—", "—", "-440,000", "-440,000"],
            ["1", "230,000", "75,000", "155,000", "-285,000"],
            ["2", "270,000", "78,000", "192,000", "-93,000"],
            ["3", "315,000", "82,000", "233,000", "+140,000"],
            ["4", "350,000", "126,000", "224,000", "+364,000"],
            ["5", "385,000", "90,000", "295,000", "+659,000"],
            ["6", "460,000", "95,000", "365,000", "+1,024,000"]
          ]
        },
        result: "Flujos netos: [155,000; 192,000; 233,000; 224,000; 295,000; 365,000] S/",
        meaning: "Aun con la actualización tecnológica del año 4 (que reduce levemente el flujo respecto al año 3), todos los años generan caja fuertemente positiva."
      },
      {
        title: "Pregunta 2: Cálculo del TCO a 6 años",
        formula: "TCO = Inversión inicial + Σ Costos operativos (Años 1 a 6)",
        calculation:
          "Σ Costos operativos = 75,000 + 78,000 + 82,000 + 126,000 + 90,000 + 95,000 = S/ 546,000\n" +
          "TCO = 440,000 + 546,000 = S/ 986,000",
        result: "TCO (6 años) = S/ 986,000",
        meaning: "El costo total de propiedad de la plataforma durante 6 años asciende a S/ 986,000, incluyendo el mantenimiento creciente y la actualización del año 4."
      },
      {
        title: "Pregunta 3: Cálculo del ROI (incluyendo valor residual)",
        formula: "ROI = [(Beneficios totales con VR − TCO) / TCO] × 100",
        calculation:
          "Beneficios operativos acumulados = 230,000 + 270,000 + 315,000 + 350,000 + 385,000 + 420,000 = S/ 1,970,000\n" +
          "Beneficio total con valor residual = 1,970,000 + 40,000 = S/ 2,010,000\n" +
          "Ganancia neta = 2,010,000 − 986,000 = S/ 1,024,000\n" +
          "ROI = (1,024,000 / 986,000) × 100 = 103.8540% ≈ 103.85%",
        result: "ROI = 103.85%",
        meaning: "El proyecto más que duplica su TCO: por cada S/ 1.00 invertido y gastado en 6 años, recupera el sol y deja S/ 1.04 de ganancia neta (supera ampliamente el 50% mínimo)."
      },
      {
        title: "Pregunta 4: Cálculo del VAN al 10%",
        formula: "VAN = −I₀ + Σ [FC_t / (1 + 0.10)^t]",
        calculation:
          "VP₁ = 155,000 / (1.10)^1 = S/ 140,909.09\n" +
          "VP₂ = 192,000 / (1.10)^2 = S/ 158,677.69\n" +
          "VP₃ = 233,000 / (1.10)^3 = S/ 175,056.35\n" +
          "VP₄ = 224,000 / (1.10)^4 = S/ 152,995.01\n" +
          "VP₅ = 295,000 / (1.10)^5 = S/ 183,171.79\n" +
          "VP₆ = 365,000 / (1.10)^6 = S/ 206,032.98\n" +
          "Suma de VP = S/ 1,016,842.91\n" +
          "VAN = 1,016,842.91 − 440,000 = S/ 576,842.91",
        table: {
          headers: ["Año (t)", "FC_t (S/)", "Factor (1.10)^t", "VP_t (S/)", "VP Acumulado (S/)"],
          rows: [
            ["0", "-440,000", "1.0000", "-440,000.00", "-440,000.00"],
            ["1", "155,000", "1.1000", "140,909.09", "-299,090.91"],
            ["2", "192,000", "1.2100", "158,677.69", "-140,413.22"],
            ["3", "233,000", "1.3310", "175,056.35", "+34,643.13"],
            ["4", "224,000", "1.4641", "152,995.01", "+187,638.14"],
            ["5", "295,000", "1.6105", "183,171.79", "+370,809.93"],
            ["6", "365,000", "1.7716", "206,032.98", "+576,842.91"]
          ]
        },
        result: "VAN (10%) = S/ 576,842.91",
        meaning: "El proyecto crea S/ 576,842.91 de riqueza neta en soles de hoy por encima de la rentabilidad mínima del 10%."
      },
      {
        title: "Pregunta 5: Cálculo del PRI simple y PRI descontado",
        formula: "PRI = Año anterior + |Saldo pendiente| / Flujo del año de recuperación",
        calculation:
          "• PRI simple:\n" +
          "  Acumulado Año 1 = 155,000; Año 2 = 347,000 (falta 440,000 − 347,000 = S/ 93,000).\n" +
          "  Flujo Año 3 = S/ 233,000:\n" +
          "  PRI_simple = 2 + (93,000 / 233,000) = 2 + 0.3991 = 2.40 años (~2 años y 4.8 meses).\n\n" +
          "• PRI descontado (al 10%):\n" +
          "  VP acumulado Año 1 = 140,909.09; Año 2 = 299,586.78 (falta 440,000 − 299,586.78 = S/ 140,413.22).\n" +
          "  VP Año 3 = S/ 175,056.35:\n" +
          "  PRI_desc = 2 + (140,413.22 / 175,056.35) = 2 + 0.8021 = 2.80 años (~2 años y 9.6 meses).",
        result: "PRI simple = 2.40 años | PRI descontado = 2.80 años",
        meaning: "Se recupera en menos de la mitad del horizonte de 6 años y con más de 1 año de holgura respecto al límite máximo de 3.5 años."
      },
      {
        title: "Pregunta 6: Cálculo paso a paso de la TIR",
        formula: "0 = −440,000 + Σ [FC_t / (1 + r)^t]  (t = 1..6)  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Flujos: [−440,000; 155,000; 192,000; 233,000; 224,000; 295,000; 365,000]. Buscamos el cambio de signo:\n\n" +
          "1) Prueba con k₁ = 41% (0.41):\n" +
          "   • VP₁ = 155,000 / 1.41¹ = 109,929.08  |  VP₂ = 192,000 / 1.41² = 96,574.62  |  VP₃ = 233,000 / 1.41³ = 83,118.67\n" +
          "   • VP₄ = 224,000 / 1.41⁴ = 56,672.40  |  VP₅ = 295,000 / 1.41⁵ = 52,932.99  |  VP₆ = 365,000 / 1.41⁶ = 46,449.19\n" +
          "   • Σ VP(41%) = S/ 445,676.95  →  VAN₁ = 445,676.95 − 440,000 = +S/ 5,676.95 (> 0)\n\n" +
          "2) Prueba con k₂ = 42% (0.42):\n" +
          "   • VP₁ = 155,000 / 1.42¹ = 109,154.93  |  VP₂ = 192,000 / 1.42² = 95,219.20  |  VP₃ = 233,000 / 1.42³ = 81,374.98\n" +
          "   • VP₄ = 224,000 / 1.42⁴ = 55,092.77  |  VP₅ = 295,000 / 1.42⁵ = 51,095.22  |  VP₆ = 365,000 / 1.42⁶ = 44,520.78\n" +
          "   • Σ VP(42%) = S/ 436,457.89  →  VAN₂ = 436,457.89 − 440,000 = −S/ 3,542.11 (< 0)\n\n" +
          "3) Interpolación lineal entre 41% y 42%:\n" +
          "   TIR ≈ 41% + (42% − 41%) × [5,676.95 / (5,676.95 − (−3,542.11))]\n" +
          "   TIR ≈ 41% + (5,676.95 / 9,219.06) = 41% + 0.62% = 41.62%\n\n" +
          "4) Exacto en Excel: =TIR(-440000; 155000; 192000; 233000; 224000; 295000; 365000) = 41.61%",
        result: "TIR = 41.61% anual (interpolado: 41.62%)",
        meaning: "La rentabilidad anual interna supera en más de 21 puntos porcentuales la TIR mínima corporativa (20%) y cuadruplica la tasa de descuento (10%)."
      },
      {
        title: "Pregunta 7: Evaluación frente a todos los criterios de decisión",
        formula: "Verificación integral contra metas de NovaRetail Perú",
        calculation:
          "1. VAN (10%) > 0: S/ 576,842.91 → CUMPLE.\n" +
          "2. ROI ≥ 50%: 103.85% → CUMPLE (+53.85 pp de holgura).\n" +
          "3. PRI simple ≤ 3.5 años: 2.40 años → CUMPLE (1.10 años antes del límite).\n" +
          "4. TIR ≥ 20%: 41.61% → CUMPLE (+21.61 pp de holgura).",
        result: "RECOMENDACIÓN: ACEPTAR (cumple 4 de 4 criterios con holgura)",
        meaning: "El proyecto de analítica de datos es extraordinariamente rentable y debe aprobarse de inmediato."
      },
      {
        title: "Pregunta 8: Escenario de estrés (+20% Inversión inicial y −10% Beneficios operativos)",
        formula: "I₀_estrés = I₀ × 1.20  |  Ben_op_estrés = Ben_op × 0.90  |  VR = 40,000 y CO sin cambios",
        calculation:
          "• Nueva inversión inicial = 440,000 × 1.20 = S/ 528,000.\n" +
          "• Nuevo TCO = 528,000 + 546,000 = S/ 1,074,000.\n" +
          "• Nuevos beneficios operativos (−10%): [207,000; 243,000; 283,500; 315,000; 346,500; 378,000] → Suma = S/ 1,773,000 + VR 40,000 = S/ 1,813,000.\n" +
          "• Nuevos flujos netos:\n" +
          "  Año 1: 207,000 − 75,000 = 132,000\n" +
          "  Año 2: 243,000 − 78,000 = 165,000\n" +
          "  Año 3: 283,500 − 82,000 = 201,500\n" +
          "  Año 4: 315,000 − 126,000 = 189,000\n" +
          "  Año 5: 346,500 − 90,000 = 256,500\n" +
          "  Año 6: 378,000 − 95,000 + 40,000 = 323,000\n" +
          "• ROI_estrés = (1,813,000 − 1,074,000) / 1,074,000 × 100 = 739,000 / 1,074,000 × 100 = 68.81% (≥ 50%, CUMPLE).\n" +
          "• VP al 10%: 120,000.00 + 136,363.64 + 151,389.93 + 129,089.54 + 159,266.32 + 182,325.08 = S/ 878,434.51.\n" +
          "• VAN_estrés = 878,434.51 − 528,000 = S/ 350,434.51 (> 0, CUMPLE).\n" +
          "• PRI_simple_estrés: Acum. Año 3 = 132,000 + 165,000 + 201,500 = 498,500 (falta 528,000 − 498,500 = 29,500) → 3 + 29,500 / 189,000 = 3.16 años (≤ 3.5 años, CUMPLE).\n" +
          "• PRI_desc_estrés: VP Acum. Año 3 = 407,753.57 (falta 120,246.43) → 3 + 120,246.43 / 129,089.54 = 3.93 años.\n" +
          "• TIR_estrés = 27.28% (≥ 20%, CUMPLE).",
        table: {
          headers: ["Indicador", "Meta Corporativa", "Escenario Base", "Escenario Estrés (+20% I₀ / −10% Ben)", "Resultado Estrés"],
          rows: [
            ["Inversión inicial", "—", "S/ 440,000", "S/ 528,000", "—"],
            ["TCO (6 años)", "—", "S/ 986,000", "S/ 1,074,000", "—"],
            ["ROI", "≥ 50%", "103.85%", "68.81%", "CUMPLE"],
            ["VAN (10%)", "> S/ 0", "S/ 576,842.91", "S/ 350,434.51", "CUMPLE"],
            ["PRI simple", "≤ 3.5 años", "2.40 años", "3.16 años", "CUMPLE"],
            ["PRI descontado", "Informativo", "2.80 años", "3.93 años", "Informativo"],
            ["TIR", "≥ 20%", "41.61%", "27.28%", "CUMPLE"]
          ]
        },
        result: "Estrés: ROI 68.81% | VAN S/ 350,434.51 | PRI 3.16 años (desc. 3.93) | TIR 27.28%",
        meaning: "Incluso combinando un sobrecosto de implementación del 20% con una caída del 10% en beneficios durante los 6 años, el proyecto sigue cumpliendo TODOS los criterios exigidos por NovaRetail."
      }
    ],
    meaningGlobal:
      "NovaRetail Perú cuenta con un proyecto de analítica de datos excepcionalmente rentable y resistente al riesgo. Supera cada una de las 4 exigencias financieras tanto en el escenario base como en el escenario de estrés combinado (+20% inversión / −10% beneficios).",
    importantParts: [
      "La actualización tecnológica del año 4 (S/ 40,000) ya está incluida dentro de los S/ 126,000 de costo operativo del año 4: no debe restarse dos veces.",
      "El valor residual de S/ 40,000 al final del año 6 se suma al flujo de caja del año 6 y al beneficio total del ROI, pero NO se reduce en el escenario de estrés según el enunciado.",
      "En el escenario de estrés el PRI simple pasa de 2.40 a 3.16 años, todavía por debajo del tope de 3.5 años."
    ]
  },

  {
    id: "practico-rpa",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "Caso práctico.docx",
    numberLabel: "Caso Práctico RPA",
    title: "AgroDistribuye S.A.C. — Proyecto RPA vs Proceso Manual",
    indicators: ["Costos Fijos/Variables", "TCO", "ROI", "PRI", "VAN", "TIR", "Análisis Incremental"],
    verdict: "IMPLEMENTAR RPA — Ahorra USD 265,000 en TCO, genera VAN de USD 186,564.29 (incremental USD 239,635.30) y se recupera en ~1 año",
    verdictType: "success",
    enunciado:
      "AgroDistribuye S.A.C. (distribuidora mayorista de productos agroindustriales en el norte del Perú) procesa 18,000 pedidos/año y sufre altos costos administrativos y pérdidas por errores humanos. El gerente de TI compara dos alternativas en un horizonte de 5 años con tasa de descuento del 10%: Alternativa 1 (Proceso Manual actual) vs Alternativa 2 (Automatización Robótica de Procesos — RPA). Se evalúa tanto el enfoque absoluto por alternativa como el enfoque incremental (RPA respecto al proceso manual).",
    dataTables: [
      {
        title: "Datos comparativos por alternativa (18,000 pedidos/año · 5 años · k = 10%)",
        headers: ["Concepto", "Alternativa 1: Proceso Manual", "Alternativa 2: Proyecto RPA", "Diferencia (RPA vs Manual)"],
        rows: [
          ["Inversión inicial (Año 0)", "USD 0", "USD 75,000", "+USD 75,000"],
          ["Costo operativo fijo anual", "USD 50,000", "USD 18,000", "−USD 32,000/año (ahorro)"],
          ["Costo variable unitario", "USD 2.00 / pedido", "USD 0.40 / pedido", "−USD 1.60 / pedido"],
          ["Costo variable anual (18,000 pedidos)", "USD 36,000", "USD 7,200", "−USD 28,800/año (ahorro)"],
          ["Pérdidas por errores humanos anuales", "USD 8,000", "USD 800 (reducción 90%)", "−USD 7,200/año (ahorro)"],
          ["Costo operativo total anual", "USD 94,000", "USD 26,000", "−USD 68,000/año (ahorro)"],
          ["Ingresos / eficiencia anual", "USD 80,000", "USD 95,000 (+15,000 eficiencia)", "+USD 15,000/año (ingreso extra)"],
          ["Flujo neto anual (Ingresos − Costos)", "−USD 14,000 / año", "+USD 69,000 / año", "+USD 83,000 / año (incremental)"]
        ]
      }
    ],
    steps: [
      {
        title: "a) Identificación y clasificación de costos fijos y variables",
        formula: "Costo Total Anual = Costos Fijos + (Costo Variable Unitario × Volumen) + Pérdidas por Errores",
        calculation:
          "• Alternativa 1 (Proceso Manual):\n" +
          "  - Costos fijos anuales: USD 50,000 (personal y estructura administrativa fija).\n" +
          "  - Costos variables anuales: USD 2.00 × 18,000 pedidos = USD 36,000.\n" +
          "  - Costo por errores humanos (no calidad): USD 8,000/año.\n" +
          "  - Total operativo anual Manual = 50,000 + 36,000 + 8,000 = USD 94,000/año.\n\n" +
          "• Alternativa 2 (RPA):\n" +
          "  - Inversión inicial (CAPEX fijo Año 0): USD 75,000.\n" +
          "  - Costos fijos operativos anuales: USD 18,000 (licencias bots, soporte, infraestructura).\n" +
          "  - Costos variables anuales: USD 0.40 × 18,000 pedidos = USD 7,200.\n" +
          "  - Pérdida residual por errores (reducción del 90%): 10% × 8,000 = USD 800/año (ahorro de USD 7,200/año).\n" +
          "  - Total operativo anual RPA = 18,000 + 7,200 + 800 = USD 26,000/año.",
        result: "Manual: USD 94,000/año | RPA: USD 26,000/año (+ USD 75,000 inicial)",
        meaning: "El RPA recorta el costo operativo anual en 72.3% (ahorro de USD 68,000 cada año), reduciendo drásticamente tanto el costo fijo como el variable por pedido y los errores."
      },
      {
        title: "b) Cálculo del TCO total a 5 años de cada alternativa",
        formula: "TCO (5 años) = Inversión inicial + (Costo operativo total anual × 5)",
        calculation:
          "• TCO Manual = USD 0 + (USD 94,000 × 5) = USD 470,000\n" +
          "• TCO RPA = USD 75,000 + (USD 26,000 × 5) = 75,000 + 130,000 = USD 205,000\n" +
          "• Ahorro total en TCO (Manual − RPA) = 470,000 − 205,000 = USD 265,000 (−56.38%)",
        result: "TCO Manual = USD 470,000 | TCO RPA = USD 205,000 (ahorro: USD 265,000)",
        meaning: "Incluso pagando los USD 75,000 de inversión inicial, el RPA cuesta menos de la mitad que seguir operando manualmente durante 5 años."
      },
      {
        title: "c) Cálculo del ROI de cada alternativa (enfoque absoluto e incremental)",
        formula: "ROI = [(Beneficios acumulados 5 años − TCO) / TCO] × 100",
        calculation:
          "• Alternativa 1 (Proceso Manual):\n" +
          "  Beneficios acumulados (5 años) = USD 80,000 × 5 = USD 400,000\n" +
          "  Beneficio neto acumulado = 400,000 − 470,000 = −USD 70,000\n" +
          "  ROI_Manual = (−70,000 / 470,000) × 100 = −14.89%\n\n" +
          "• Alternativa 2 (Proyecto RPA):\n" +
          "  Beneficios acumulados (5 años) = (80,000 + 15,000) × 5 = 95,000 × 5 = USD 475,000\n" +
          "  Beneficio neto acumulado = 475,000 − 205,000 = +USD 270,000\n" +
          "  ROI_RPA = (270,000 / 205,000) × 100 = +131.71%\n\n" +
          "• Referencia Incremental (RPA vs Manual sobre la inversión de USD 75,000):\n" +
          "  Flujo incremental anual = 68,000 (ahorro) + 15,000 (eficiencia) = USD 83,000/año → en 5 años = USD 415,000.\n" +
          "  Beneficio neto incremental = 415,000 − 75,000 = USD 340,000 → ROI_incremental = (340,000 / 75,000) × 100 = 453.33%.",
        result: "ROI Manual = −14.89% | ROI RPA = +131.71% (Incremental: +453.33%)",
        meaning: "El proceso manual genera pérdidas sostenidas (−14.89%), mientras que el RPA transforma el área en altamente rentable (+131.71% sobre TCO)."
      },
      {
        title: "d) Estimación del PRI del proyecto RPA (enfoque absoluto e incremental)",
        formula: "PRI = Inversión inicial / Flujo neto anual constante",
        calculation:
          "• Enfoque Absoluto (usando flujo neto anual propio del RPA = USD 69,000/año):\n" +
          "  PRI_absoluto = 75,000 / 69,000 = 1.0870 ≈ 1.09 años (~1 año y 1 mes).\n\n" +
          "• Enfoque Incremental (usando flujo incremental RPA vs Manual = USD 83,000/año):\n" +
          "  PRI_incremental = 75,000 / 83,000 = 0.9036 ≈ 0.90 años (~10.8 meses).",
        result: "PRI Absoluto = 1.09 años | PRI Incremental = 0.90 años",
        meaning: "Con cualquiera de los dos enfoques, AgroDistribuye recupera la inversión de USD 75,000 aproximadamente en 1 año, quedando casi 4 años de beneficios limpios."
      },
      {
        title: "e) Cálculo del VAN al 10% (ambas alternativas + incremental)",
        formula: "VAN = −I₀ + Flujo anual × [ (1 − (1 + 0.10)⁻⁵) / 0.10 ]   (Factor anualidad = 3.79078677)",
        calculation:
          "Factor de anualidad para n = 5, k = 10%: (1 − 1.10⁻⁵) / 0.10 = 3.79078677.\n\n" +
          "• Alternativa 1 (Proceso Manual, I₀ = 0, FC = −14,000/año):\n" +
          "  VAN_Manual = 0 + (−14,000 × 3.79078677) = −USD 53,071.01\n\n" +
          "• Alternativa 2 (Proyecto RPA, I₀ = 75,000, FC = +69,000/año):\n" +
          "  VP de flujos = 69,000 × 3.79078677 = USD 261,564.29\n" +
          "  VAN_RPA = 261,564.29 − 75,000 = +USD 186,564.29\n\n" +
          "• Enfoque Incremental (RPA vs Manual, I₀ = 75,000, FC_inc = +83,000/año):\n" +
          "  VP incremental = 83,000 × 3.79078677 = USD 314,635.30\n" +
          "  VAN_Incremental = 314,635.30 − 75,000 = +USD 239,635.30\n" +
          "  Verificación: VAN_RPA − VAN_Manual = 186,564.29 − (−53,071.01) = USD 239,635.30 (exacto).",
        table: {
          headers: ["Indicador (5 años · 10%)", "Proceso Manual", "Proyecto RPA", "Incremental (RPA vs Manual)"],
          rows: [
            ["Inversión inicial", "USD 0", "USD 75,000", "USD 75,000"],
            ["Costo operativo anual", "USD 94,000", "USD 26,000", "−USD 68,000 (ahorro)"],
            ["Flujo neto anual", "−USD 14,000", "+USD 69,000", "+USD 83,000"],
            ["TCO (5 años)", "USD 470,000", "USD 205,000", "−USD 265,000 (ahorro)"],
            ["ROI (5 años)", "−14.89%", "+131.71%", "+453.33% (sobre I₀)"],
            ["PRI", "No aplica (negativo)", "1.09 años", "0.90 años"],
            ["VAN (10%)", "−USD 53,071.01", "+USD 186,564.29", "+USD 239,635.30"]
          ]
        },
        result: "VAN Manual = −USD 53,071.01 | VAN RPA = +USD 186,564.29 | VAN Incremental = +USD 239,635.30",
        meaning: "Continuar manualmente destruye USD 53,071.01 en valor presente; migrar a RPA revierte la pérdida y crea USD 239,635.30 de valor neto incremental."
      },
      {
        title: "f) Cálculo paso a paso de la TIR (RPA e Incremental)",
        formula: "0 = −I₀ + Σ [FC / (1 + r)^t]  (t = 1..5)  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "• Enfoque Absoluto — Proyecto RPA (I₀ = USD 75,000, FC = +USD 69,000/año):\n" +
          "  1) Prueba con k₁ = 88%: Σ VP(88%) = 36,702.13 + 19,522.41 + 10,384.26 + 5,523.54 + 2,938.05 = USD 75,070.39 → VAN₁ = +USD 70.39 (> 0)\n" +
          "  2) Prueba con k₂ = 89%: Σ VP(89%) = 36,507.94 + 19,316.37 + 10,220.30 + 5,407.57 + 2,861.15 = USD 74,313.32 → VAN₂ = −USD 686.68 (< 0)\n" +
          "  3) Interpolación: TIR_RPA ≈ 88% + (89% − 88%) × [70.39 / (70.39 − (−686.68))] = 88% + 0.09% = 88.09%\n" +
          "  4) Excel: =TIR(-75000; 69000; 69000; 69000; 69000; 69000) = 88.09%\n\n" +
          "• Enfoque Incremental — RPA vs Manual (I₀ = USD 75,000, FC_inc = +USD 83,000/año):\n" +
          "  1) Prueba con k₁ = 107%: Σ VP(107%) = 40,096.62 + 19,370.35 + 9,357.66 + 4,520.61 + 2,183.87 = USD 75,529.10 → VAN₁ = +USD 529.10 (> 0)\n" +
          "  2) Prueba con k₂ = 108%: Σ VP(108%) = 39,903.85 + 19,184.54 + 9,223.34 + 4,434.30 + 2,131.87 = USD 74,877.89 → VAN₂ = −USD 122.11 (< 0)\n" +
          "  3) Interpolación: TIR_Inc ≈ 107% + (108% − 107%) × [529.10 / (529.10 − (−122.11))] = 107% + 0.81% = 107.81%\n" +
          "  4) Excel: =TIR(-75000; 83000; 83000; 83000; 83000; 83000) = 107.81%\n\n" +
          "• Proceso Manual: no tiene TIR porque I₀ = 0 y todos sus flujos son negativos (−14,000/año).",
        result: "TIR RPA = 88.09% | TIR Incremental = 107.81% (vs k = 10%)",
        meaning: "La rentabilidad anual del proyecto RPA multiplica por casi 9 veces el costo de capital exigido del 10%, confirmando una viabilidad excepcional."
      }
    ],
    meaningGlobal:
      "El proyecto de automatización RPA es abrumadoramente superior al proceso manual en todos los indicadores (TCO, ROI, PRI y VAN). Reduce los errores en 90%, ahorra USD 265,000 en TCO a 5 años y se paga en alrededor de un año.",
    importantParts: [
      "Las pérdidas por errores humanos (USD 8,000/año en manual vs USD 800/año en RPA) son costos reales de operación que deben sumarse al TCO.",
      "El enfoque incremental (VAN = USD 239,635.30, PRI = 0.90 años) captura el valor total de pasar de un escenario deficitario (−14,000/año) a uno superavitario (+69,000/año).",
      "Siempre verifica: VAN_Incremental = VAN_Alternativa2 − VAN_Alternativa1."
    ]
  },

  {
    id: "practico-roi-ti",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "Casos_practicos_ROI_TI.docx",
    numberLabel: "Casos ROI TI",
    title: "Casos Prácticos de ROI en TI — Chatbot, Cloud e Inventarios",
    indicators: ["ROI", "Identificación de Beneficios", "Inversión TI"],
    verdict: "Caso 1 (+60% Viable) · Caso 2 (+30% Viable) · Caso 3 (−10% No recuperado en Año 1, evaluar Año 2)",
    verdictType: "info",
    enunciado:
      "Colección de tres casos cortos diseñados para dominar la correcta clasificación entre Beneficio obtenido (ahorros o ingresos generados) e Inversión realizada antes de aplicar la fórmula base del ROI = [(Beneficio obtenido − Inversión realizada) ÷ Inversión realizada] × 100.",
    dataTables: [
      {
        title: "Resumen de los 3 casos prácticos de ROI en TI (Horizonte: Año 1)",
        headers: ["Caso", "Proyecto TI", "Inversión realizada", "Detalle del Beneficio Año 1", "Beneficio total"],
        rows: [
          ["Caso 1", "Chatbot con IA (atención al cliente)", "US$ 20,000", "Reducción costos de atención: US$ 32,000", "US$ 32,000"],
          ["Caso 2", "Migración de servidores a la nube", "US$ 40,000", "Evita renovación (US$ 34,000) + Ahorro energía/soporte (US$ 18,000)", "US$ 52,000"],
          ["Caso 3", "Sistema de gestión de inventarios", "US$ 50,000", "Menos sobrestock/obsolescencia (US$ 35,000) + Ahorros operativos (US$ 10,000)", "US$ 45,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Caso 1: Automatización de atención al cliente (Chatbot IA)",
        formula: "ROI = [(Beneficio obtenido − Inversión realizada) ÷ Inversión realizada] × 100",
        calculation:
          "1. Identificación:\n" +
          "   • Beneficio obtenido = US$ 32,000 (ahorro en atención durante el primer año).\n" +
          "   • Inversión realizada = US$ 20,000 (implementación del chatbot).\n" +
          "2. Cálculo:\n" +
          "   ROI = [(32,000 − 20,000) ÷ 20,000] × 100 = (12,000 ÷ 20,000) × 100 = +60%",
        result: "ROI = +60% → SÍ es recomendable",
        meaning: "Por cada US$ 1.00 invertido, la empresa recupera su dólar y obtiene US$ 0.60 de beneficio neto adicional en el primer año."
      },
      {
        title: "Caso 2: Migración de servidores a la nube (Cloud)",
        formula: "ROI = [(Beneficio total − Inversión realizada) ÷ Inversión realizada] × 100",
        calculation:
          "1. Identificación:\n" +
          "   • Beneficio total = US$ 34,000 (costo evitado en renovación de servidores) + US$ 18,000 (ahorro energía, mantenimiento y soporte) = US$ 52,000.\n" +
          "   • Inversión realizada = US$ 40,000.\n" +
          "2. Cálculo:\n" +
          "   ROI = [(52,000 − 40,000) ÷ 40,000] × 100 = (12,000 ÷ 40,000) × 100 = +30%",
        result: "ROI = +30% → SÍ es recomendable",
        meaning: "Por cada US$ 1.00 invertido, el proyecto recupera la inversión y genera US$ 0.30 de beneficio neto en el primer año. Clave: sumar TODOS los tipos de ahorro."
      },
      {
        title: "Caso 3: Implementación de un sistema de gestión de inventarios",
        formula: "ROI = [(Beneficio total − Inversión realizada) ÷ Inversión realizada] × 100",
        calculation:
          "1. Identificación:\n" +
          "   • Beneficio total = US$ 35,000 (reducción de pérdidas por sobrestock y obsoletos) + US$ 10,000 (ahorros operativos) = US$ 45,000.\n" +
          "   • Inversión realizada = US$ 50,000 (software, licencias, implementación y capacitación).\n" +
          "2. Cálculo:\n" +
          "   ROI = [(45,000 − 50,000) ÷ 50,000] × 100 = (−5,000 ÷ 50,000) × 100 = −10%",
        result: "ROI Año 1 = −10% → Aún no recupera la inversión en el primer año",
        meaning: "Faltan US$ 5,000 para recuperar la inversión al cierre del año 1. Sin embargo, un ROI negativo en el primer año NO significa que el proyecto sea malo: la inversión inicial no se repetirá y en el año 2 pasaría a ser muy rentable."
      },
      {
        title: "Cuadro comparativo y guía rápida de interpretación del ROI",
        formula: "ROI > 0% (ganancia) | ROI = 0% (punto de equilibrio) | ROI < 0% (aún sin recuperar)",
        calculation:
          "Antes de reemplazar números, separa siempre los datos en dos columnas:\n" +
          "1. Beneficio: ¿Cuánto dinero generó, ahorró o evitó gastar la tecnología?\n" +
          "2. Inversión: ¿Cuánto costó adquirir, implementar y capacitar?",
        table: {
          headers: ["Caso", "Inversión", "Beneficio Año 1", "Beneficio Neto", "ROI Año 1", "Decisión"],
          rows: [
            ["1. Chatbot IA", "US$ 20,000", "US$ 32,000", "+US$ 12,000", "+60%", "Aprobar (alto retorno inmediato)"],
            ["2. Migración Cloud", "US$ 40,000", "US$ 52,000", "+US$ 12,000", "+30%", "Aprobar (retorno sólido)"],
            ["3. Sistema Inventarios", "US$ 50,000", "US$ 45,000", "−US$ 5,000", "−10%", "Evaluar a 2–3 años (inversión única)"]
          ]
        },
        result: "Ranking Año 1: Chatbot (+60%) > Cloud (+30%) > Inventarios (−10%)",
        meaning: "El ROI a 1 año favorece proyectos de rápida recuperación, pero proyectos estructurales (como ERP o inventarios) deben evaluarse en horizontes multianuales."
      }
    ],
    meaningGlobal:
      "Estos tres casos ilustran la regla fundamental del ROI en TI: consolidar todos los ahorros y costos evitados antes de calcular, y entender que un ROI negativo en el año 1 refleja recuperación incompleta y no necesariamente un mal proyecto.",
    importantParts: [
      "Los 'costos evitados' (como no renovar servidores físicos en el Caso 2) SÍ cuentan como beneficio económico.",
      "Un mismo beneficio neto absoluto (+US$ 12,000 en Casos 1 y 2) produce ROI muy distintos (+60% vs +30%) porque depende del capital invertido.",
      "Nunca rechaces automáticamente un proyecto TI por tener ROI negativo en el año 1 sin proyectar los años 2 y 3."
    ]
  },

  {
    id: "ejemplo-tco-roi",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "Ejemplo TCO, ROI.docx",
    numberLabel: "Ejemplo TCO y ROI",
    title: "Migración de ERP a Cloud (3 años) — TCO y Doble Fórmula ROI",
    indicators: ["TCO", "ROI Estándar (30.77%)", "ROI Word Docente (69.23%)"],
    verdict: "PROYECTO VIABLE — TCO USD 39,000 | ROI Estándar 30.77% (Word del docente: 69.23%)",
    verdictType: "success",
    enunciado:
      "Una empresa mediana evalúa migrar su sistema ERP a una solución en la nube durante un horizonte de 3 años. Costo de implementación inicial: USD 15,000; costos operativos anuales (licencias, soporte, mantenimiento): USD 8,000; ahorro esperado en recursos de TI internos: USD 5,000/año; incremento proyectado en ingresos anuales: USD 12,000/año. Se presenta el cálculo del TCO y la comparación explícita entre la fórmula estándar del curso (30.77%) y la fórmula que aparece en el archivo Word del docente (69.23%).",
    dataTables: [
      {
        title: "Datos del proyecto ERP Cloud (Horizonte: 3 años)",
        headers: ["Concepto", "Monto anual / único", "Total en 3 años"],
        rows: [
          ["Costo de implementación inicial (Año 0)", "USD 15,000 (único)", "USD 15,000"],
          ["Costos operativos anuales (licencias, soporte, mant.)", "USD 8,000 / año", "USD 24,000"],
          ["Ahorro en recursos de TI internos", "USD 5,000 / año", "USD 15,000"],
          ["Incremento proyectado en ingresos", "USD 12,000 / año", "USD 36,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Paso 1: Cálculo del TCO a 3 años",
        formula: "TCO = Costo inicial + (Costo operativo anual × 3)",
        calculation:
          "TCO = USD 15,000 + (USD 8,000 × 3)\n" +
          "TCO = 15,000 + 24,000 = USD 39,000",
        result: "TCO (3 años) = USD 39,000",
        meaning: "El costo total de adquirir, implementar y operar el ERP en la nube durante 3 años es de USD 39,000."
      },
      {
        title: "Paso 2: Beneficios brutos acumulados en 3 años",
        formula: "Beneficios brutos = (Ahorros anuales × 3) + (Ingresos adicionales × 3)",
        calculation:
          "Ahorros acumulados = USD 5,000 × 3 = USD 15,000\n" +
          "Ingresos adicionales acumulados = USD 12,000 × 3 = USD 36,000\n" +
          "Beneficios brutos totales = 15,000 + 36,000 = USD 51,000",
        result: "Beneficios brutos (3 años) = USD 51,000",
        meaning: "En 3 años el proyecto genera USD 51,000 entre ahorros operativos e ingresos incrementales."
      },
      {
        title: "Paso 3: ROI con la Fórmula Estándar del Curso (30.77%)",
        formula: "ROI_estándar = [(Beneficios brutos − TCO) / TCO] × 100",
        calculation:
          "Ganancia neta real (descontando TODO el TCO: inicial + operativos):\n" +
          "Ganancia neta = USD 51,000 − USD 39,000 = USD 12,000\n" +
          "ROI_estándar = (12,000 / 39,000) × 100 = 30.7692% ≈ 30.77%",
        result: "ROI Estándar = 30.77%",
        meaning: "Financieramente es la fórmula rigurosa: por cada USD 1.00 de TCO total, la empresa recupera ese dólar y gana USD 0.31 netos adicionales."
      },
      {
        title: "Paso 4: ROI según el Word del Docente (69.23%) y explicación exacta de la diferencia",
        formula: "ROI_docente = [(Beneficios brutos − Costos operativos) / TCO] × 100",
        calculation:
          "En el documento 'Ejemplo TCO, ROI.docx', el docente calculó:\n" +
          "• Beneficio neto (operativo) = (15,000 + 36,000) − 24,000 = USD 27,000 (restó solo los costos operativos de USD 24,000, SIN restar la inversión inicial de USD 15,000).\n" +
          "• Luego dividió ese monto entre el TCO total (USD 39,000):\n" +
          "  ROI_docente = (27,000 / 39,000) × 100 = 69.2308% ≈ 69.23%.\n\n" +
          "¿POR QUÉ DIFIEREN EXACTAMENTE EN 38.46 PUNTOS PORCENTUALES?\n" +
          "69.23% − 30.77% = 38.46% = (USD 15,000 / USD 39,000) × 100.\n" +
          "La diferencia es exactamente la inversión inicial (USD 15,000) dividida entre el TCO. El cálculo del Word mide el 'Flujo operativo neto / TCO', omitiendo descontar la inversión inicial en el numerador.",
        table: {
          headers: ["Criterio", "Numerador usado", "Denominador (TCO)", "ROI resultante", "Interpretación"],
          rows: [
            ["Fórmula Estándar del Curso", "51,000 − 39,000 = USD 12,000", "USD 39,000", "30.77%", "Ganancia neta real tras recuperar I₀ y CO"],
            ["Fórmula del Word del Docente", "51,000 − 24,000 = USD 27,000", "USD 39,000", "69.23%", "Flujo operativo neto / TCO (no resta I₀ en numerador)"],
            ["Diferencia exacta", "USD 15,000 (= Inversión inicial)", "USD 39,000", "38.46 pp", "Exactamente I₀ / TCO"]
          ]
        },
        result: "ROI Word Docente = 69.23% vs ROI Estándar = 30.77% (diferencia = I₀ / TCO = 38.46 pp)",
        meaning: "En evaluaciones conviene usar la fórmula estándar (30.77%), pero conocer la variante del Word del docente (69.23%) evita confusiones si se revisa el ejemplo de clase."
      },
      {
        title: "Paso 5: Conclusión y viabilidad financiera",
        formula: "Decisión: ROI > 0% → Viable",
        calculation:
          "• TCO total del proyecto = USD 39,000.\n" +
          "• Con ROI estándar (30.77%): por cada dólar del TCO, la empresa gana USD 0.31 netos adicionales en 3 años (USD 12,000 de utilidad neta).\n" +
          "• Con la referencia del Word (69.23%): el flujo operativo neto equivale a USD 0.69 por cada dólar de TCO.",
        result: "PROYECTO ECONÓMICAMENTE VIABLE",
        meaning: "Bajo ambos criterios el proyecto es rentable y recomendable para migrar el ERP a la nube."
      }
    ],
    meaningGlobal:
      "La migración del ERP a Cloud tiene un TCO de USD 39,000 y genera USD 51,000 en beneficios a 3 años, resultando viable. La clave didáctica de este ejemplo es distinguir entre el ROI estándar sobre TCO (30.77%) y la versión del Word del docente (69.23%), cuya diferencia exacta es I₀ / TCO.",
    importantParts: [
      "Fórmula estándar y rigurosa del curso: ROI = [(Beneficios − TCO) / TCO] × 100 = 30.77%.",
      "Por qué el Word del docente dio 69.23%: restó únicamente los costos operativos (USD 24,000) y olvidó restar la inversión inicial (USD 15,000) en el numerador.",
      "Si en un examen te piden completar exactamente la plantilla del docente, muestra el estándar (30.77%) y anota la observación si fuera necesario."
    ]
  },

  {
    id: "ejemplo-van-pri",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "Ejemplo VAN, PRI.docx",
    numberLabel: "Ejemplo VAN y PRI",
    title: "Sistema de Control de Inventario IoT — VAN y PRI",
    indicators: ["VAN", "PRI", "TIR"],
    verdict: "FINANCIERAMENTE VIABLE — VAN USD 7,188.10 (Word redondeado: USD 7,187) y PRI 3.27 años",
    verdictType: "success",
    enunciado:
      "Una empresa de retail planea invertir USD 30,000 en un sistema automatizado de control de inventario con sensores IoT y software analítico. Se proyectan flujos netos crecientes durante 5 años (USD 8,000 a USD 12,000) con una tasa de descuento r = 10% anual. Se solicita calcular el VAN, el PRI y emitir una recomendación financiera.",
    dataTables: [
      {
        title: "Datos del proyecto IoT (I₀ = USD 30,000 · Horizonte 5 años · r = 10%)",
        headers: ["Año (t)", "Flujo neto de caja (USD)"],
        rows: [
          ["0 (Inversión inicial)", "−USD 30,000"],
          ["1", "USD 8,000"],
          ["2", "USD 9,000"],
          ["3", "USD 10,000"],
          ["4", "USD 11,000"],
          ["5", "USD 12,000"],
          ["Suma flujos Años 1–5", "USD 50,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Paso 1: Cálculo del VAN al 10% (exacto vs redondeo del Word)",
        formula: "VAN = Σ [FC_t / (1 + 0.10)^t] − I₀",
        calculation:
          "Descontando cada flujo al 10%:\n" +
          "• Año 1: 8,000 / (1.10)^1 = 8,000 / 1.10000 = USD 7,272.73  (Word redondeado: 7,273)\n" +
          "• Año 2: 9,000 / (1.10)^2 = 9,000 / 1.21000 = USD 7,438.02  (Word redondeado: 7,438)\n" +
          "• Año 3: 10,000 / (1.10)^3 = 10,000 / 1.33100 = USD 7,513.15 (Word redondeado: 7,513)\n" +
          "• Año 4: 11,000 / (1.10)^4 = 11,000 / 1.46410 = USD 7,513.15 (Word: 7,514)\n" +
          "• Año 5: 12,000 / (1.10)^5 = 12,000 / 1.61051 = USD 7,451.06 (Word: 7,449)\n\n" +
          "• Suma VP exacta = USD 37,188.10 → VAN exacto = 37,188.10 − 30,000 = USD 7,188.10\n" +
          "• Suma VP del Word = 37,187 → VAN Word = 37,187 − 30,000 = USD 7,187",
        table: {
          headers: ["Año (t)", "FC_t (USD)", "(1.10)^t", "VP Exacto (USD)", "VP Word (redondeado)"],
          rows: [
            ["1", "8,000", "1.10000", "7,272.73", "7,273"],
            ["2", "9,000", "1.21000", "7,438.02", "7,438"],
            ["3", "10,000", "1.33100", "7,513.15", "7,513"],
            ["4", "11,000", "1.46410", "7,513.15", "7,514"],
            ["5", "12,000", "1.61051", "7,451.06", "7,449"],
            ["Suma VP", "50,000", "—", "37,188.10", "37,187"],
            ["VAN (VP − 30,000)", "—", "—", "7,188.10", "7,187"]
          ]
        },
        result: "VAN (10%) = USD 7,188.10 (en el Word redondeado: USD 7,187)",
        meaning: "El VAN es positivo: el sistema IoT no solo paga la inversión de USD 30,000 y rinde el 10% anual, sino que agrega USD 7,188.10 de valor neto hoy."
      },
      {
        title: "Paso 2: Cálculo del PRI (Período de Recuperación de la Inversión)",
        formula: "PRI = Año anterior + (Saldo pendiente / Flujo del año de recuperación)",
        calculation:
          "Acumulando los flujos nominales año por año:\n" +
          "• Año 1: USD 8,000 (falta 22,000)\n" +
          "• Año 2: 8,000 + 9,000 = USD 17,000 (falta 13,000)\n" +
          "• Año 3: 17,000 + 10,000 = USD 27,000 (falta 30,000 − 27,000 = USD 3,000)\n" +
          "• Año 4: 27,000 + 11,000 = USD 38,000 (ya superó los USD 30,000)\n\n" +
          "La inversión se recupera entre el año 3 y el año 4:\n" +
          "PRI = 3 + (3,000 / 11,000) = 3 + 0.2727 = 3.27 años (~3 años y 3.3 meses).",
        table: {
          headers: ["Año", "Flujo anual (USD)", "Acumulado (USD)", "Saldo pendiente (USD)"],
          rows: [
            ["0", "-30,000", "-30,000", "30,000"],
            ["1", "8,000", "8,000", "22,000"],
            ["2", "9,000", "17,000", "13,000"],
            ["3", "10,000", "27,000", "3,000"],
            ["4", "11,000", "38,000", "Recuperado (+8,000)"]
          ]
        },
        result: "PRI = 3.27 años (~3 años y 3 meses)",
        meaning: "La empresa recupera los USD 30,000 en 3.27 años, antes de finalizar el horizonte de 5 años, dejando 1.73 años de flujos excedentes."
      },
      {
        title: "Paso 2b (Complementario): Cálculo paso a paso de la TIR",
        formula: "0 = −30,000 + 8,000/(1+r)¹ + 9,000/(1+r)² + 10,000/(1+r)³ + 11,000/(1+r)⁴ + 12,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 10% el VAN fue positivo (+USD 7,188.10), subimos la tasa hasta hallar el cambio de signo:\n\n" +
          "1) Prueba con k₁ = 18% (0.18):\n" +
          "   • VP₁ = 8,000 / 1.18¹ = 6,779.66  |  VP₂ = 9,000 / 1.18² = 6,463.66\n" +
          "   • VP₃ = 10,000 / 1.18³ = 6,086.31  |  VP₄ = 11,000 / 1.18⁴ = 5,673.68  |  VP₅ = 12,000 / 1.18⁵ = 5,245.31\n" +
          "   • Σ VP(18%) = USD 30,248.62  →  VAN₁ = 30,248.62 − 30,000 = +USD 248.62 (> 0)\n\n" +
          "2) Prueba con k₂ = 19% (0.19):\n" +
          "   • VP₁ = 8,000 / 1.19¹ = 6,722.69  |  VP₂ = 9,000 / 1.19² = 6,355.48\n" +
          "   • VP₃ = 10,000 / 1.19³ = 5,934.16  |  VP₄ = 11,000 / 1.19⁴ = 5,485.36  |  VP₅ = 12,000 / 1.19⁵ = 5,028.59\n" +
          "   • Σ VP(19%) = USD 29,526.28  →  VAN₂ = 29,526.28 − 30,000 = −USD 473.72 (< 0)\n\n" +
          "3) Interpolación lineal entre 18% y 19%:\n" +
          "   TIR ≈ 18% + (19% − 18%) × [248.62 / (248.62 − (−473.72))]\n" +
          "   TIR ≈ 18% + (248.62 / 722.34) = 18% + 0.34% = 18.34%\n\n" +
          "4) Exacto en Excel: =TIR(-30000; 8000; 9000; 10000; 11000; 12000) = 18.34%",
        result: "TIR = 18.34% anual > k = 10%",
        meaning: "La rentabilidad anual real (18.34%) supera en +8.34 pp la tasa exigida del 10%, respaldando el VAN positivo."
      },
      {
        title: "Paso 3: Recomendación financiera",
        formula: "Criterio: VAN > 0 y PRI < Horizonte del proyecto (5 años)",
        calculation:
          "• VAN = +USD 7,188.10 > 0 → Genera valor.\n" +
          "• PRI = 3.27 años < 5 años → Recuperación razonable dentro del horizonte.",
        result: "RECOMENDACIÓN: PROYECTO FINANCIERAMENTE VIABLE",
        meaning: "Se recomienda implementar el sistema de inventario con sensores IoT."
      }
    ],
    meaningGlobal:
      "Ejemplo clásico de VAN y PRI con flujos crecientes. Con un VAN positivo de USD 7,188.10 (USD 7,187 redondeado en el Word) y un PRI de 3.27 años, el proyecto IoT crea valor y recupera la inversión dentro del horizonte de 5 años.",
    importantParts: [
      "La diferencia de USD 1.10 entre el VAN exacto (USD 7,188.10) y el del Word (USD 7,187) se debe únicamente al redondeo manual en los años 4 y 5.",
      "Nótese que en el Word hay un typo en la fórmula escrita ($1000 y 11 en lugar de $10,000 y $11,000), pero el desglose numérico sí usó 10,000 y 11,000 correctamente.",
      "Para el PRI simple se usan los flujos nominales sin descontar."
    ]
  },

  {
    id: "ejemplo-costos-tienda",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "Ejemplo de costo fijo, variable-porcentaje.docx",
    numberLabel: "Ejemplo Costos",
    title: "Tienda Online: Shopify vs WooCommerce — Costos Fijos, Variables y Porcentajes",
    indicators: ["Costos Fijos", "Costos Variables", "% sobre Ingresos", "Retención"],
    verdict: "ELEGIR WOOCOMMERCE — Costo USD 1,645 (2.74% de ventas) vs Shopify USD 2,328 (3.88%); ahorra USD 683 el Año 1",
    verdictType: "success",
    enunciado:
      "Un cliente que venderá productos electrónicos online estima ventas anuales de USD 60,000 en el primer año y duda entre Shopify (SaaS con comisión por transacción del 2%) y WooCommerce (desarrollo propio en hosting sin comisiones). Se deben calcular los costos fijos, costos variables, costo total anual, porcentaje de costo sobre ingresos y porcentaje de retención de ingresos de cada opción.",
    dataTables: [
      {
        title: "Estructura de costos de ambas opciones (Ventas estimadas: USD 60,000 / Año 1)",
        headers: ["Concepto", "Opción A: Shopify (SaaS)", "Opción B: WooCommerce (Propio)"],
        rows: [
          ["Suscripción / Hosting + Dominio", "Plan USD 79/mes × 12 = USD 948", "Hosting USD 120 + Dominio USD 15 = USD 135"],
          ["Desarrollo inicial (único)", "USD 0", "USD 800"],
          ["Plantilla (único)", "USD 180", "USD 80"],
          ["Plugins adicionales", "USD 0", "USD 150"],
          ["Mantenimiento técnico", "Incluido (USD 0)", "USD 40/mes × 12 = USD 480"],
          ["Comisión variable por venta", "2.0% sobre USD 60,000 = USD 1,200", "0% (USD 0)"]
        ]
      }
    ],
    steps: [
      {
        title: "Paso 1: Costos fijos, variables y total anual — Opción A (Shopify)",
        formula: "Costo Total Shopify = Costos Fijos + Costos Variables",
        calculation:
          "• Costos fijos:\n" +
          "  Plan mensual = USD 79 × 12 meses = USD 948\n" +
          "  Plantilla premium (pago único) = USD 180\n" +
          "  Total Costos Fijos Shopify = 948 + 180 = USD 1,128\n\n" +
          "• Costos variables:\n" +
          "  Comisión 2.0% sobre USD 60,000 = 0.02 × 60,000 = USD 1,200\n\n" +
          "• Costo total anual Shopify = 1,128 + 1,200 = USD 2,328",
        result: "Shopify: Fijos USD 1,128 | Variables USD 1,200 | Total = USD 2,328",
        meaning: "En Shopify más de la mitad del costo total (51.5%) corresponde a comisiones variables, que crecerán automáticamente si suben las ventas."
      },
      {
        title: "Paso 2: Costos fijos, variables y total anual — Opción B (WooCommerce)",
        formula: "Costo Total WooCommerce = Costos Fijos + Costos Variables",
        calculation:
          "• Costos fijos:\n" +
          "  Hosting anual = USD 120\n" +
          "  Dominio anual = USD 15\n" +
          "  Desarrollo inicial (único) = USD 800\n" +
          "  Plantilla (único) = USD 80  ← (Nota: en el Word se omitió escribir '+ $80' en la línea impresa, pero SÍ está sumado en el total $1,645)\n" +
          "  Plugins adicionales = USD 150\n" +
          "  Mantenimiento técnico = USD 40 × 12 meses = USD 480\n" +
          "  Total Costos Fijos WooCommerce = 120 + 15 + 800 + 80 + 150 + 480 = USD 1,645\n\n" +
          "• Costos variables:\n" +
          "  Comisión por transacción = USD 0\n\n" +
          "• Costo total anual WooCommerce = USD 1,645\n" +
          "• Ahorro WooCommerce vs Shopify (Año 1) = 2,328 − 1,645 = USD 683",
        result: "WooCommerce: Fijos USD 1,645 | Variables USD 0 | Total = USD 1,645",
        meaning: "WooCommerce es 100% costo fijo, pero incluso incluyendo el desarrollo inicial de USD 800 y la plantilla de USD 80, resulta USD 683 más barato que Shopify ya desde el primer año."
      },
      {
        title: "Paso 3: Porcentaje de costo sobre ingresos y porcentaje de retención",
        formula: "% Costo = (Costo Total / Ingresos) × 100   |   % Retención = 100% − % Costo",
        calculation:
          "Ingresos estimados = USD 60,000:\n\n" +
          "• Opción A (Shopify):\n" +
          "  % Costo = (2,328 / 60,000) × 100 = 3.88%\n" +
          "  % Retención = 100% − 3.88% = 96.12% (ingresos retenidos = USD 57,672)\n\n" +
          "• Opción B (WooCommerce):\n" +
          "  % Costo = (1,645 / 60,000) × 100 = 2.7417% ≈ 2.74%\n" +
          "  % Retención = 100% − 2.74% = 97.26% (ingresos retenidos = USD 58,355)",
        table: {
          headers: ["Métrica (Año 1)", "Opción A: Shopify", "Opción B: WooCommerce", "Ventaja WooCommerce"],
          rows: [
            ["Costos fijos", "USD 1,128", "USD 1,645", "+USD 517"],
            ["Costos variables", "USD 1,200", "USD 0", "−USD 1,200"],
            ["Costo total anual", "USD 2,328", "USD 1,645", "−USD 683 (ahorro)"],
            ["% del costo sobre ingresos", "3.88%", "2.74%", "−1.14 pp"],
            ["% de ingresos retenidos", "96.12% (USD 57,672)", "97.26% (USD 58,355)", "+1.14 pp (+USD 683)"]
          ]
        },
        result: "Shopify: 3.88% (retiene 96.12%) | WooCommerce: 2.74% (retiene 97.26%)",
        meaning: "WooCommerce consume un menor porcentaje de las ventas (2.74% vs 3.88%) y permite al cliente retener el 97.26% de sus ingresos."
      },
      {
        title: "Paso 4: Conclusión y recomendación",
        formula: "Criterio: menor costo total y mayor retención de ingresos",
        calculation:
          "WooCommerce ahorra USD 683 en el Año 1. Además, en el Año 2 desaparecen los costos únicos de desarrollo (USD 800) y plantilla (USD 80), reduciendo su costo recurrente a solo USD 765/año (1.28% de ventas), ampliando aún más la brecha frente a Shopify.",
        result: "RECOMENDACIÓN: ELEGIR WOOCOMMERCE",
        meaning: "Para un volumen de USD 60,000/año, eliminar la comisión del 2% compensa con creces el desarrollo inicial."
      }
    ],
    meaningGlobal:
      "WooCommerce es la alternativa económicamente más conveniente para la tienda online en el primer año (USD 1,645 vs USD 2,328) y retiene un mayor porcentaje de ingresos (97.26% vs 96.12%).",
    importantParts: [
      "Atención al detalle del Word: la plantilla de WooCommerce cuesta USD 80 y SÍ está incluida en la suma que da USD 1,645 (120 + 15 + 800 + 80 + 150 + 480 = 1,645).",
      "El punto de equilibrio de ventas donde ambas opciones cuestan igual en el Año 1 es: 1,128 + 0.02V = 1,645 → V = USD 25,850. Por encima de ese nivel, WooCommerce siempre es más barato.",
      "Los costos mensuales (USD 79/mes y USD 40/mes) siempre deben anualizarse multiplicándolos por 12."
    ]
  },

  {
    id: "pc6-1-digimarket",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "PC 6 herramientas financieras.docx",
    numberLabel: "PC 6 · Caso 1",
    title: "DigiMarket S.A.C. — SaaS Omnicanal vs Plataforma Propia Cloud",
    indicators: ["Costos Fijos/Variables", "Crecimiento Volumen", "% sobre Ingresos", "Rentabilidad"],
    verdict: "ELEGIR OPCIÓN B (PLATAFORMA PROPIA CLOUD) — Ahorro anual de USD 8,312 (Utilidad USD 166,003 vs USD 157,691)",
    verdictType: "success",
    enunciado:
      "DigiMarket S.A.C. evalúa modernizar su canal digital comparando dos alternativas en el primer año: Opción A (Plataforma SaaS Omnicanal) y Opción B (Plataforma Propia basada en Cloud). Ambas parten con un volumen mensual inicial de 35,000 transacciones y experimentan un crecimiento del 14% a partir del mes 6 (meses 6 al 12). DigiMarket obtiene una utilidad/ingreso bruto promedio de USD 0.48 por transacción.",
    dataTables: [
      {
        title: "Datos comparativos — DigiMarket S.A.C. (Año 1)",
        headers: ["Concepto", "Opción A: SaaS Omnicanal", "Opción B: Plataforma Propia Cloud"],
        rows: [
          ["Suscripción / Infraestructura anual", "USD 7,200", "USD 3,500"],
          ["Implementación / Desarrollo inicial (único)", "USD 2,000", "USD 11,000"],
          ["Módulo analítica / Soporte mensual", "Analítica: USD 1,200 / año", "Soporte: USD 480/mes × 12 = USD 5,760"],
          ["Total Costos Fijos Anuales", "USD 10,400", "USD 20,260"],
          ["Costo variable por transacción", "USD 0.11", "USD 0.07"],
          ["Volumen mensual inicial (meses 1–5)", "35,000 trans./mes", "35,000 trans./mes"],
          ["Volumen desde mes 6 (+14%, meses 6–12)", "39,900 trans./mes", "39,900 trans./mes"],
          ["Utilidad promedio por transacción", "USD 0.48", "USD 0.48"]
        ]
      }
    ],
    steps: [
      {
        title: "Paso 1: Cálculo del volumen anual de transacciones (Meses 1–5 vs Meses 6–12)",
        formula: "Volumen total = (Vol_inicial × 5 meses) + (Vol_inicial × 1.14 × 7 meses)",
        calculation:
          "• Meses 1 a 5 (5 meses a ritmo inicial):\n" +
          "  35,000 × 5 = 175,000 transacciones\n\n" +
          "• Volumen mensual a partir del mes 6 (+14%):\n" +
          "  35,000 × (1 + 0.14) = 35,000 × 1.14 = 39,900 transacciones/mes\n\n" +
          "• Meses 6 a 12 (¡ojo: incluye mes 6, 7, 8, 9, 10, 11 y 12 = 7 meses!):\n" +
          "  39,900 × 7 = 279,300 transacciones\n\n" +
          "• Volumen anual total = 175,000 + 279,300 = 454,300 transacciones",
        result: "Volumen anual total = 454,300 transacciones",
        meaning: "El error más común en este problema es usar 6 meses en lugar de 7 para el tramo 'a partir del mes 6'. Son exactamente 5 meses base + 7 meses con +14%."
      },
      {
        title: "Paso 2 (Preguntas 1.1 y 1.2): Costos fijos, variables y total de Opción A (SaaS)",
        formula: "Costo Total A = Costos Fijos A + (454,300 × USD 0.11)",
        calculation:
          "• Costos fijos A = Suscripción (7,200) + Implementación (2,000) + Analítica (1,200) = USD 10,400.00\n" +
          "• Costos variables A = 454,300 × USD 0.11 = USD 49,973.00\n" +
          "• Costo total anual A = 10,400 + 49,973 = USD 60,373.00",
        result: "Opción A (SaaS): Fijos USD 10,400 | Variables USD 49,973 | Total = USD 60,373.00",
        meaning: "Aunque tiene menor costo fijo, su tarifa variable de USD 0.11/transacción genera casi USD 50,000 en costos variables por el alto volumen."
      },
      {
        title: "Paso 3 (Preguntas 1.1 y 1.2): Costos fijos, variables y total de Opción B (Cloud Propia)",
        formula: "Costo Total B = Costos Fijos B + (454,300 × USD 0.07)",
        calculation:
          "• Costos fijos B = Infraestructura (3,500) + Desarrollo inicial (11,000) + Soporte anual (480 × 12 = 5,760) = USD 20,260.00\n" +
          "• Costos variables B = 454,300 × USD 0.07 = USD 31,801.00\n" +
          "• Costo total anual B = 20,260 + 31,801 = USD 52,061.00",
        result: "Opción B (Cloud Propia): Fijos USD 20,260 | Variables USD 31,801 | Total = USD 52,061.00",
        meaning: "La menor tarifa variable (USD 0.07 vs USD 0.11, ahorro de USD 0.04 por transacción) ahorra USD 18,172 en costos variables, más que compensando los USD 9,860 extra de costo fijo."
      },
      {
        title: "Paso 4 (Pregunta 1.3): Ingreso anual total y porcentaje de costos sobre ingresos",
        formula: "Ingreso = 454,300 × USD 0.48   |   % Costo = (Costo Total / Ingreso) × 100",
        calculation:
          "• Ingreso anual total = 454,300 × USD 0.48 = USD 218,064.00\n\n" +
          "• Opción A (SaaS):\n" +
          "  % Costo = (60,373 / 218,064) × 100 = 27.6859% ≈ 27.69%\n" +
          "  Utilidad neta A = 218,064 − 60,373 = USD 157,691.00 (retención 72.31%)\n\n" +
          "• Opción B (Plataforma Propia Cloud):\n" +
          "  % Costo = (52,061 / 218,064) × 100 = 23.8742% ≈ 23.87%\n" +
          "  Utilidad neta B = 218,064 − 52,061 = USD 166,003.00 (retención 76.13%)",
        table: {
          headers: ["Concepto (Año 1)", "Opción A: SaaS", "Opción B: Cloud Propia", "Diferencia (B vs A)"],
          rows: [
            ["Transacciones anuales", "454,300", "454,300", "—"],
            ["Ingreso anual total", "USD 218,064.00", "USD 218,064.00", "—"],
            ["Costos fijos anuales", "USD 10,400.00", "USD 20,260.00", "+USD 9,860.00"],
            ["Costos variables anuales", "USD 49,973.00", "USD 31,801.00", "−USD 18,172.00"],
            ["Costo total anual", "USD 60,373.00", "USD 52,061.00", "−USD 8,312.00 (ahorro)"],
            ["% Costos / Ingresos", "27.69%", "23.87%", "−3.82 pp"],
            ["Utilidad neta Año 1", "USD 157,691.00", "USD 166,003.00", "+USD 8,312.00"]
          ]
        },
        result: "Ingreso = USD 218,064 | % Costo A = 27.69% | % Costo B = 23.87%",
        meaning: "La Plataforma Propia Cloud absorbe 3.82 puntos porcentuales menos del ingreso total."
      },
      {
        title: "Paso 5 (Pregunta 1.4): Alternativa más rentable y ahorro anual",
        formula: "Ahorro anual = Costo Total A − Costo Total B",
        calculation:
          "• Más rentable en el primer año: Opción B (Plataforma Propia basada en Cloud), con utilidad de USD 166,003 vs USD 157,691.\n" +
          "• Ahorro anual = USD 60,373 − USD 52,061 = USD 8,312.00.",
        result: "Mejor opción: Opción B (Cloud Propia) | Ahorro Año 1 = USD 8,312.00",
        meaning: "Elegir la Plataforma Propia Cloud genera USD 8,312 adicionales ya en el año 1, y en el año 2 el ahorro será mucho mayor al no repetirse el desarrollo inicial de USD 11,000."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: Se recomienda la Opción B (Plataforma Propia basada en Cloud), ya que su costo total anual en el Año 1 es USD 52,061.00 frente a USD 60,373.00 de la Opción A (SaaS), generando un ahorro directo de USD 8,312.00.\n\n" +
      "2. Por qué ocurre: Con 454,300 transacciones anuales (incluyendo el crecimiento de +14% desde el mes 6), ahorrar USD 0.04 en costo variable por transacción (0.07 vs 0.11) genera USD 18,172 de ahorro variable, lo cual supera ampliamente la diferencia de costos fijos (+USD 9,860).\n\n" +
      "3. Rentabilidad y proyección: La Opción B consume solo el 23.87% del ingreso (retiene 76.13% de margen, utilidad USD 166,003). Además, desde el Año 2 ya no se repite el desarrollo inicial de USD 11,000, ampliando aún más la ventaja.",
    importantParts: [
      "Clave de conteo de meses: 'a partir del mes 6' significa meses 1–5 (5 meses) a 35,000 y meses 6–12 (7 meses) a 39,900 → 454,300 transacciones totales.",
      "No olvides anualizar el soporte mensual de la Opción B: USD 480 × 12 = USD 5,760.",
      "El punto de indiferencia de volumen es (20,260 − 10,400) / (0.11 − 0.07) = 246,500 transacciones/año. Como DigiMarket procesa 454,300, la Opción B domina ampliamente."
    ]
  },

  {
    id: "pc6-2-agrodata",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "PC 6 herramientas financieras.docx",
    numberLabel: "PC 6 · Caso 2",
    title: "AgroData Solutions — Migración Analítica a Cloud (4 años)",
    indicators: ["TCO", "ROI", "VAN", "PRI", "TIR"],
    verdict: "VIABLE FINANCIERA Y ESTRATÉGICAMENTE — TCO USD 100,800, ROI 25%, VAN USD 14,989.34, PRI 1.95 años, TIR 36.48%",
    verdictType: "success",
    enunciado:
      "AgroData Solutions evalúa migrar su plataforma analítica hacia una arquitectura cloud moderna en un horizonte de 4 años con tasa de descuento del 10%. Inversión inicial: USD 24,000; costo operativo mensual: USD 1,600; ahorro anual en licencias y hardware: USD 8,200; ahorro anual en soporte TI: USD 4,800; beneficios anuales por analítica avanzada: USD 18,500.",
    dataTables: [
      {
        title: "Datos del proyecto — AgroData Solutions (Horizonte 4 años · k = 10%)",
        headers: ["Concepto", "Monto mensual / anual", "Total en 4 años"],
        rows: [
          ["Inversión inicial (Año 0)", "USD 24,000 (único)", "USD 24,000"],
          ["Costo operativo cloud", "USD 1,600/mes = USD 19,200/año", "USD 76,800"],
          ["Ahorro en licencias y hardware", "USD 8,200 / año", "USD 32,800"],
          ["Ahorro en soporte TI", "USD 4,800 / año", "USD 19,200"],
          ["Beneficios por analítica avanzada", "USD 18,500 / año", "USD 74,000"],
          ["Beneficio bruto total", "USD 31,500 / año", "USD 126,000"],
          ["Flujo neto operativo (Ben − CO)", "USD 12,300 / año", "USD 49,200"]
        ]
      }
    ],
    steps: [
      {
        title: "Paso 1 (Pregunta 2.1): Cálculo del TCO a 4 años",
        formula: "TCO = Inversión inicial + (Costo operativo mensual × 12 × 4)",
        calculation:
          "• Costo operativo anual = USD 1,600 × 12 = USD 19,200/año\n" +
          "• Costo operativo en 4 años = USD 19,200 × 4 = USD 76,800\n" +
          "• TCO (4 años) = 24,000 + 76,800 = USD 100,800",
        result: "TCO (4 años) = USD 100,800",
        meaning: "Migrar y operar la plataforma analítica cloud durante 4 años cuesta USD 100,800 en total."
      },
      {
        title: "Paso 2 (Pregunta 2.2): Cálculo del ROI total al finalizar el año 4",
        formula: "ROI = [(Beneficios acumulados 4 años − TCO) / TCO] × 100",
        calculation:
          "• Beneficio bruto anual = 8,200 + 4,800 + 18,500 = USD 31,500/año\n" +
          "• Beneficios acumulados (4 años) = 31,500 × 4 = USD 126,000\n" +
          "• Beneficio neto acumulado = 126,000 − 100,800 = USD 25,200\n" +
          "• ROI = (25,200 / 100,800) × 100 = 25.00%",
        result: "ROI (4 años) = 25.00%",
        meaning: "El proyecto devuelve el 100% de su TCO y genera un 25% exacto de utilidad neta adicional (USD 0.25 por cada dólar de TCO)."
      },
      {
        title: "Paso 3 (Pregunta 2.3): Cálculo del VAN al 10%",
        formula: "VAN = −I₀ + Σ [FC_t / (1 + 0.10)^t]   donde FC_t = 31,500 − 19,200 = USD 12,300/año",
        calculation:
          "Flujo neto anual = 31,500 − 19,200 = USD 12,300.\n" +
          "• VP₁ = 12,300 / (1.10)^1 = USD 11,181.82\n" +
          "• VP₂ = 12,300 / (1.10)^2 = USD 10,165.29\n" +
          "• VP₃ = 12,300 / (1.10)^3 = USD 9,241.17\n" +
          "• VP₄ = 12,300 / (1.10)^4 = USD 8,401.07\n" +
          "• Suma VP = USD 38,989.34\n" +
          "• VAN = 38,989.34 − 24,000 = USD 14,989.34",
        table: {
          headers: ["Año (t)", "Beneficio (USD)", "Costo Op. (USD)", "Flujo Neto (USD)", "VP al 10% (USD)"],
          rows: [
            ["0", "—", "—", "-24,000", "-24,000.00"],
            ["1", "31,500", "19,200", "12,300", "11,181.82"],
            ["2", "31,500", "19,200", "12,300", "10,165.29"],
            ["3", "31,500", "19,200", "12,300", "9,241.17"],
            ["4", "31,500", "19,200", "12,300", "8,401.07"],
            ["Total", "126,000", "76,800", "+25,200", "VAN = +14,989.34"]
          ]
        },
        result: "VAN (10%) = USD 14,989.34",
        meaning: "El proyecto crea USD 14,989.34 de valor presente neto, equivalente al 62.5% de la inversión inicial de USD 24,000."
      },
      {
        title: "Paso 4 (Pregunta 2.4): Indicadores complementarios (PRI, TIR paso a paso) y viabilidad integral",
        formula: "PRI = I₀ / FC_anual  |  TIR: 0 = −24,000 + Σ [12,300 / (1 + r)^t] (t = 1..4)  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "• PRI simple = 24,000 / 12,300 = 1.9512 ≈ 1.95 años (menos de 2 años).\n\n" +
          "• Cálculo paso a paso de la TIR (tanteo + interpolación):\n" +
          "  1) Prueba con k₁ = 36%: Σ VP(36%) = 9,044.12 + 6,650.09 + 4,889.77 + 3,595.42 = USD 24,179.39 → VAN₁ = +USD 179.39 (> 0)\n" +
          "  2) Prueba con k₂ = 37%: Σ VP(37%) = 8,978.10 + 6,553.36 + 4,783.47 + 3,491.59 = USD 23,806.52 → VAN₂ = −USD 193.48 (< 0)\n" +
          "  3) Interpolación: TIR ≈ 36% + (37% − 36%) × [179.39 / (179.39 − (−193.48))] = 36% + (179.39 / 372.87) = 36.48%\n" +
          "  4) Excel: =TIR(-24000; 12300; 12300; 12300; 12300) = 36.48% anual (más del triple del 10%).\n\n" +
          "• Viabilidad financiera: VAN positivo (+USD 14,989.34), ROI 25%, PRI < 2 años, TIR 36.48%.\n" +
          "• Viabilidad estratégica: moderniza la arquitectura hacia Cloud, habilita analítica avanzada para mejores decisiones comerciales, reduce dependencia de hardware obsoleto y aporta elasticidad para crecer.",
        result: "PRI = 1.95 años | TIR = 36.48% → ALTAMENTE VIABLE",
        meaning: "Se recomienda aprobar la migración analítica a Cloud tanto por su sólido retorno financiero como por su impacto estratégico."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: Se recomienda APROBAR el proyecto porque cumple ampliamente todos los criterios de rentabilidad y creación de valor en el horizonte de 4 años.\n\n" +
      "2. Justificación numérica: Con un TCO de USD 100,800 (24,000 inicial + 76,800 operativos) y beneficios de USD 126,000, alcanza un ROI de 25.00%, recupera la inversión en menos de la mitad del plazo (PRI = 1.95 años), crea USD 14,989.34 de riqueza neta al 10% (VAN > 0) y logra una TIR de 36.48% (más de 3.6 veces la tasa exigida).\n\n" +
      "3. Lectura estratégica y riesgos: Además de reducir costos fijos de hardware y soporte, habilita analítica avanzada para decisiones comerciales. Conviene acompañar con control FinOps del gasto mensual Cloud (USD 1,600/mes) y seguridad de datos.",
    importantParts: [
      "El costo operativo viene expresado mensualmente (USD 1,600/mes) y debe multiplicarse por 12 (USD 19,200/año) antes de restarlo de los beneficios anuales.",
      "El flujo neto anual es constante (USD 12,300), por lo que también se puede verificar el VAN usando el factor de anualidad (3.169865 × 12,300 − 24,000 = USD 14,989.34).",
      "Incluir PRI (1.95 años) y TIR (36.48%) como indicadores complementarios fortalece la justificación gerencial."
    ]
  },

  {
    id: "pc6-3-smartroute",
    group: "Casos Prácticos, Ejemplos y PC 6",
    sourceFile: "PC 6 herramientas financieras.docx",
    numberLabel: "PC 6 · Caso 3",
    title: "SmartRoute Perú — Optimización Logística con IA (5 años)",
    indicators: ["PRI", "ROI", "VAN", "TIR"],
    verdict: "SÍ CONTINUAR INVIRTIENDO — PRI 3.15 años, ROI 94%, VAN USD 22,922.84 y TIR 23.06% (vs 9%)",
    verdictType: "success",
    enunciado:
      "SmartRoute Perú, empresa de distribución nacional, implementa una solución de inteligencia artificial para optimizar rutas y tiempos de entrega. Inversión inicial: USD 50,000; horizonte: 5 años; tasa de descuento: 9%. Los beneficios netos proyectados crecen progresivamente desde USD 12,000 en el año 1 hasta USD 27,000 en el año 5.",
    dataTables: [
      {
        title: "Flujos netos proyectados — SmartRoute Perú (I₀ = USD 50,000 · k = 9%)",
        headers: ["Año (t)", "Beneficio neto proyectado (USD)", "Acumulado (USD)"],
        rows: [
          ["0 (Inversión)", "−USD 50,000", "−USD 50,000"],
          ["1", "USD 12,000", "USD 12,000"],
          ["2", "USD 15,500", "USD 27,500"],
          ["3", "USD 19,000", "USD 46,500"],
          ["4", "USD 23,500", "USD 70,000"],
          ["5", "USD 27,000", "USD 97,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Paso 1 (Pregunta 3.1): Cálculo del PRI",
        formula: "PRI = Año anterior + (Saldo pendiente / Flujo del año de recuperación)",
        calculation:
          "Acumulando los beneficios netos anuales:\n" +
          "• Año 1: USD 12,000 (falta 38,000)\n" +
          "• Año 2: 12,000 + 15,500 = USD 27,500 (falta 22,500)\n" +
          "• Año 3: 27,500 + 19,000 = USD 46,500 (falta 50,000 − 46,500 = USD 3,500)\n" +
          "• Año 4: 46,500 + 23,500 = USD 70,000 (supera los USD 50,000)\n\n" +
          "PRI = 3 + (3,500 / 23,500) = 3 + 0.1489 = 3.15 años (~3 años y 1.8 meses).",
        result: "PRI = 3.15 años (~3 años y 2 meses)",
        meaning: "La inversión inicial de USD 50,000 se recupera al inicio del cuarto año, dejando casi 2 años completos de beneficios netos crecientes."
      },
      {
        title: "Paso 2 (Pregunta 3.2): Cálculo del ROI total del proyecto",
        formula: "ROI = [(Beneficios netos acumulados − Inversión inicial) / Inversión inicial] × 100",
        calculation:
          "• Beneficios netos acumulados (5 años) = 12,000 + 15,500 + 19,000 + 23,500 + 27,000 = USD 97,000\n" +
          "• Ganancia neta sobre la inversión = 97,000 − 50,000 = USD 47,000\n" +
          "• ROI = (47,000 / 50,000) × 100 = 94.00%",
        result: "ROI total = 94.00%",
        meaning: "El proyecto casi duplica la inversión inicial: por cada USD 1.00 invertido, recupera el dólar y genera USD 0.94 de ganancia neta acumulada en 5 años."
      },
      {
        title: "Paso 3 (Pregunta 3.3): Cálculo del VAN al 9%",
        formula: "VAN = −I₀ + Σ [FC_t / (1 + 0.09)^t]",
        calculation:
          "• VP₁ = 12,000 / (1.09)^1 = 12,000 / 1.09000 = USD 11,009.17\n" +
          "• VP₂ = 15,500 / (1.09)^2 = 15,500 / 1.18810 = USD 13,046.04\n" +
          "• VP₃ = 19,000 / (1.09)^3 = 19,000 / 1.29503 = USD 14,671.49\n" +
          "• VP₄ = 23,500 / (1.09)^4 = 23,500 / 1.41158 = USD 16,647.99\n" +
          "• VP₅ = 27,000 / (1.09)^5 = 27,000 / 1.53862 = USD 17,548.15\n" +
          "• Suma VP = USD 72,922.84\n" +
          "• VAN = 72,922.84 − 50,000 = USD 22,922.84",
        table: {
          headers: ["Año (t)", "Flujo Neto (USD)", "(1.09)^t", "VP al 9% (USD)", "VP Acumulado (USD)"],
          rows: [
            ["0", "-50,000", "1.00000", "-50,000.00", "-50,000.00"],
            ["1", "12,000", "1.09000", "11,009.17", "-38,990.83"],
            ["2", "15,500", "1.18810", "13,046.04", "-25,944.79"],
            ["3", "19,000", "1.29503", "14,671.49", "-11,273.30"],
            ["4", "23,500", "1.41158", "16,647.99", "+5,374.69"],
            ["5", "27,000", "1.53862", "17,548.15", "+22,922.84"]
          ]
        },
        result: "VAN (9%) = USD 22,922.84",
        meaning: "El VAN es fuertemente positivo: aporta USD 22,922.84 de valor presente neto por encima de la rentabilidad mínima del 9%."
      },
      {
        title: "Paso 4 (Pregunta 3.4): TIR paso a paso y recomendación estratégica",
        formula: "0 = −50,000 + Σ [FC_t / (1 + r)^t] (t = 1..5)  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "• Cálculo paso a paso de la TIR (tanteo + interpolación):\n" +
          "  1) Prueba con k₁ = 23%: Σ VP(23%) = 9,756.10 + 10,245.22 + 10,210.29 + 10,267.09 + 9,590.43 = USD 50,069.14 → VAN₁ = +USD 69.14 (> 0)\n" +
          "  2) Prueba con k₂ = 24%: Σ VP(24%) = 9,677.42 + 10,080.65 + 9,965.26 + 9,939.88 + 9,209.91 = USD 48,873.11 → VAN₂ = −USD 1,126.89 (< 0)\n" +
          "  3) Interpolación: TIR ≈ 23% + (24% − 23%) × [69.14 / (69.14 − (−1,126.89))] = 23% + (69.14 / 1,196.03) = 23.06%\n" +
          "  4) Excel: =TIR(-50000; 12000; 15500; 19000; 23500; 27000) = 23.06% anual (más de 2.5 veces el 9%, margen de +14.06 pp).\n\n" +
          "• Curva de aprendizaje IA: los beneficios crecen 125% del Año 1 (USD 12,000) al Año 5 (USD 27,000) a medida que los modelos de ruteo aprenden y escalan.\n" +
          "• Decisión: SÍ se recomienda continuar invirtiendo en soluciones de IA logística.",
        result: "TIR = 23.06% → RECOMENDACIÓN: SÍ CONTINUAR INVIRTIENDO EN IA LOGÍSTICA",
        meaning: "Además de crear valor financiero sólido (VAN USD 22,922.84 y ROI 94%), la IA logística reduce combustible, mejora niveles de servicio y construye ventaja competitiva sostenible."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: Se recomienda APROBAR y continuar invirtiendo en la solución de IA logística, ya que crea valor real y recupera la inversión dentro del horizonte.\n\n" +
      "2. Justificación numérica: Frente a una inversión inicial de USD 50,000, genera USD 97,000 en flujos netos acumulados en 5 años (ROI = 94.00%), recupera la inversión en 3.15 años (PRI < 5 años), obtiene un VAN positivo de +USD 22,922.84 al 9% anual y alcanza una TIR de 23.06% (margen de seguridad de 14.06 pp sobre la tasa exigida).\n\n" +
      "3. Lectura estratégica: La curva creciente de flujos (de USD 12k a USD 27k) refleja el aprendizaje del modelo de IA en rutas. Se recomienda validar los supuestos mediante piloto controlado y monitorear calidad de datos GPS/entregas.",
    importantParts: [
      "Como el enunciado ya entrega 'beneficios netos proyectados' (sin costos operativos separados), la base del ROI es directamente la inversión inicial de USD 50,000.",
      "La tendencia fuertemente creciente de los flujos (12k → 27k) es típica de proyectos de IA: el mayor retorno se captura entre los años 3 y 5.",
      "Con TIR de 23.06% frente a una tasa de 9%, el proyecto soporta incrementos significativos en el costo de financiamiento sin perder viabilidad."
    ]
  },

  // =========================================================================
  // EXAMEN FINAL 2026-I (REAL - Prof. Miguel Velarde Vílchez)
  // =========================================================================
  {
    id: "ef-2026-1-nexaretail",
    group: "Examen Final 2026-I (Real)",
    sourceFile: "gerencia examenes/gerencia-examen-parte1.jpeg",
    numberLabel: "Examen Final P1",
    title: "NexaRetail — Costos Fijos, Variables, Semivariables, Escalamiento y Margen (7 pts)",
    indicators: ["Costos", "Escalamiento", "Margen"],
    verdict: "Opción B (Cloud-Native) — Margen 79.00%",
    verdictType: "positive",
    enunciado: "La empresa NexaRetail planea integrar su ecosistema omnicanal (web, app, POS y marketplaces) mediante una plataforma tecnológica.\n\nOpción A (SaaS Omnicanal Inteligente):\n• Suscripción base anual: USD 7,800\n• Implementación inicial: USD 2,200\n• Costo por transacción: USD 0.11\n• Volumen inicial: 42,000 transacciones mensuales\n• Crecimiento del volumen: +10% desde el mes 5 y +8% adicional desde el mes 9\n• Módulo de analítica avanzada: USD 1,200 anual\n• Fee adicional por picos (>55,000 trans/mes): USD 600 mensual (aplica desde mes 9)\n\nOpción B (Plataforma Propia Cloud-Native):\n• Infraestructura cloud base anual: USD 3,600\n• Desarrollo inicial: USD 11,500\n• Soporte y mantenimiento mensual: USD 520\n• Costo variable: USD 0.06 por transacción\n• Mismo volumen y crecimiento\n• Auto-scaling: USD 300 mensual desde mes 9\n\nUtilidad promedio: USD 0.48 por transacción.\n\nPreguntas:\n1.1 Determine costos fijos, variables y semivariables anuales considerando crecimiento escalonado.\n1.2 Calcule el costo total anual de cada alternativa.\n1.3 Calcule ingreso anual total y margen operativo (%) de cada alternativa.",
    dataTables: [
      {
        title: "Escalamiento Mensual del Volumen de Transacciones",
        headers: ["Tramo", "Meses", "Volumen / mes", "Subtotal tramo"],
        rows: [
          ["Meses 1–4", "4", "42,000", "168,000"],
          ["Meses 5–8 (+10%)", "4", "42,000 × 1.10 = 46,200", "184,800"],
          ["Meses 9–12 (+8% adicional)", "4", "46,200 × 1.08 = 49,896", "199,584"],
          ["TOTAL ANUAL", "12", "Máximo: 49,896 (< 55,000)", "552,384 transacciones"]
        ]
      }
    ],
    steps: [
      {
        title: "1.1 Costos Fijos, Variables y Semivariables Anuales",
        formula: "CF = Suma gastos fijos anuales  |  Semivariable = escalonado por tramo  |  CV = Costo unit. × Volumen anual",
        calculation: "Verificación de trampa (>55,000 trans/mes): en meses 9–12 el volumen es 49,896 trans/mes (< 55,000), por lo tanto NO aplica el fee por picos de USD 600/mes en Opción A.\n\nOpción A (SaaS):\n• Costos Fijos = 7,800 + 2,200 + 1,200 = USD 11,200\n• Costos Semivariables = USD 0 (no supera 55,000 trans/mes)\n• Costos Variables = 552,384 × USD 0.11 = USD 60,762.24\n\nOpción B (Cloud-Native):\n• Costos Fijos = 3,600 + 11,500 + (520 × 12) = 15,100 + 6,240 = USD 21,340\n• Costos Semivariables (auto-scaling meses 9–12) = 300 × 4 = USD 1,200\n• Costos Variables = 552,384 × USD 0.06 = USD 33,143.04",
        result: "Opción A: CF 11,200 | Semi 0 | CV 60,762.24  —  Opción B: CF 21,340 | Semi 1,200 | CV 33,143.04",
        meaning: "El auto-scaling desde el mes 9 es un costo semivariable (escalonado), mientras que el fee por picos de SaaS es una trampa condicional que no se activa."
      },
      {
        title: "1.2 Costo Total Anual de Cada Alternativa",
        formula: "Costo Total = Costos Fijos + Costos Semivariables + Costos Variables",
        calculation: "• Opción A: 11,200 + 0 + 60,762.24 = USD 71,962.24\n• Opción B: 21,340 + 1,200 + 33,143.04 = USD 55,683.04\n• Ahorro eligiendo Opción B = 71,962.24 − 55,683.04 = USD 16,279.20",
        result: "Opción A: USD 71,962.24  |  Opción B: USD 55,683.04",
        meaning: "Con 552 mil transacciones anuales, el menor costo variable por transacción de la plataforma propia (0.06 vs 0.11) compensa ampliamente su mayor desarrollo inicial."
      },
      {
        title: "1.3 Ingreso Anual Total y Margen Operativo (%)",
        formula: "Ingreso = Volumen × 0.48  |  Margen Operativo (%) = [(Ingreso − Costo Total) ÷ Ingreso] × 100",
        calculation: "• Ingreso Anual = 552,384 × USD 0.48 = USD 265,144.32\n• Margen Opción A = [(265,144.32 − 71,962.24) ÷ 265,144.32] × 100 = 193,182.08 ÷ 265,144.32 × 100 = 72.86%\n• Margen Opción B = [(265,144.32 − 55,683.04) ÷ 265,144.32] × 100 = 209,461.28 ÷ 265,144.32 × 100 = 79.00%",
        result: "Ingreso: USD 265,144.32 | Margen A: 72.86% | Margen B: 79.00%",
        meaning: "La Opción B retiene 79.00% de los ingresos después de cubrir sus costos totales (6.14 puntos porcentuales más que SaaS)."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: Se recomienda la Opción B (Plataforma Propia Cloud-Native), ya que su costo total anual es de USD 55,683.04 frente a USD 71,962.24 de la Opción A (SaaS), generando un ahorro directo de USD 16,279.20 en el primer año.\n\n" +
      "2. Rentabilidad operativa: Con ingresos anuales de USD 265,144.32 (552,384 transacciones × USD 0.48), la Opción B alcanza un margen operativo de 79.00% frente a 72.86% de la Opción A (+6.14 puntos porcentuales adicionales de margen retenido).\n\n" +
      "3. Lectura estratégica y proyección a futuro: Aunque la Opción B exige un mayor desembolso inicial (USD 11,500 de desarrollo frente a USD 2,200 de implementación en SaaS), su menor costo variable por transacción (USD 0.06 vs USD 0.11) compensa ampliamente desde el primer año por el alto volumen procesado. Además, a partir del Año 2 ya no se repite la inversión de desarrollo inicial, por lo que la ventaja de la Opción B crecerá aún más. Se recomienda acompañar la implementación con monitoreo FinOps para controlar el costo de auto-scaling y controles de seguridad en microservicios.",
    importantParts: [
      "Siempre verifica si se cumple la condición de los fees por picos (>55,000): aquí 49,896 < 55,000, así que NO se cobra.",
      "El soporte mensual (USD 520) siempre se multiplica por 12; el auto-scaling desde mes 9 se multiplica por 4 (meses 9, 10, 11 y 12).",
      "Si se usara crecimiento aditivo (10%+8%=18% sobre 42,000 = 49,560/mes → 551,040/año), sigue sin superar 55,000 y también gana la Opción B."
    ]
  },
  {
    id: "ef-2026-1-analitica-cloud",
    group: "Examen Final 2026-I (Real)",
    sourceFile: "gerencia examenes/gerencia-examen-parte2.jpeg",
    numberLabel: "Examen Final P2",
    title: "Migración a Plataforma Analítica Cloud (8 pts) — Proyecto No Viable + Trampa 15%",
    indicators: ["TCO", "ROI", "VAN", "Sensibilidad"],
    verdict: "NO VIABLE — Rechazar (VAN −USD 55,473.95)",
    verdictType: "warning",
    enunciado: "Una empresa industrial evalúa migrar su plataforma analítica hacia una arquitectura cloud con automatización e IA predictiva. Horizonte: 5 años.\n\nDatos:\n• Inversión inicial: USD 42,000\n• Costo operativo mensual (años 1–2): USD 2,800\n• Costo operativo mensual (años 3–5): USD 3,200\n• Ahorro anual en infraestructura y licencias: USD 9,500\n• Ahorro anual en personal TI: USD 6,200\n• Beneficio por analítica avanzada: Año 1: 10,000 | Año 2: 14,000 | Año 3: 18,000 | Año 4: 21,000 | Año 5: 25,000\n• Tasa de descuento: 11%\n\nPreguntas:\n2.1 Calcule el TCO total a 5 años.\n2.2 Calcule el ROI total.\n2.3 Calcule el VAN del proyecto.\n2.4 Si los beneficios se reducen en 15%, ¿el VAN sigue siendo positivo? Justifique.",
    dataTables: [
      {
        title: "Resumen Anual de Costos, Beneficios y Flujos Netos (USD)",
        headers: ["Año", "Costo Op. Anual", "Ahorros Fijos", "Analítica", "Beneficio Total", "Flujo Neto (FCₜ)", "VP (11%)"],
        rows: [
          ["0", "—", "—", "—", "—", "-42,000", "-42,000.00"],
          ["1", "33,600 (2,800×12)", "15,700", "10,000", "25,700", "-7,900", "-7,117.12"],
          ["2", "33,600 (2,800×12)", "15,700", "14,000", "29,700", "-3,900", "-3,165.33"],
          ["3", "38,400 (3,200×12)", "15,700", "18,000", "33,700", "-4,700", "-3,436.60"],
          ["4", "38,400 (3,200×12)", "15,700", "21,000", "36,700", "-1,700", "-1,119.84"],
          ["5", "38,400 (3,200×12)", "15,700", "25,000", "40,700", "+2,300", "+1,364.94"]
        ]
      }
    ],
    steps: [
      {
        title: "2.1 TCO Total a 5 años",
        formula: "TCO = I₀ + (2 años × CO₁₋₂) + (3 años × CO₃₋₅)",
        calculation: "• Costo años 1–2 = 2,800 × 12 = USD 33,600/año → 2 × 33,600 = USD 67,200\n• Costo años 3–5 = 3,200 × 12 = USD 38,400/año → 3 × 38,400 = USD 115,200\n• TCO = 42,000 + 67,200 + 115,200 = USD 224,400",
        result: "TCO = USD 224,400",
        meaning: "El costo operativo mensual creciente representa la mayor parte del gasto total del ciclo de vida."
      },
      {
        title: "2.2 ROI Total del Proyecto",
        formula: "ROI = [(Beneficios Totales − TCO) ÷ TCO] × 100",
        calculation: "• Beneficio fijo anual = 9,500 + 6,200 = USD 15,700/año × 5 = USD 78,500\n• Beneficios por analítica = 10,000 + 14,000 + 18,000 + 21,000 + 25,000 = USD 88,000\n• Beneficios Totales = 78,500 + 88,000 = USD 166,500\n• ROI = [(166,500 − 224,400) ÷ 224,400] × 100 = (−57,900 ÷ 224,400) × 100 = −25.80%",
        result: "ROI = −25.80%",
        meaning: "Los beneficios totales no llegan ni a cubrir los costos totales; por cada dólar invertido en TCO, se pierden USD 0.26."
      },
      {
        title: "2.3 VAN al 11% (y por qué no tiene TIR real positiva)",
        formula: "VAN = −I₀ + Σ [FCₜ / (1.11)ᵗ]",
        calculation:
          "• Σ VP = −7,117.12 − 3,165.33 − 3,436.60 − 1,119.84 + 1,364.94 = −USD 13,473.95\n" +
          "• VAN = −42,000 + (−13,473.95) = −USD 55,473.95\n" +
          "• Nota sobre la TIR: No existe TIR positiva (ni al 0% se recupera I₀, porque la suma nominal de flujos de los 5 años es −7,900 − 3,900 − 4,700 − 1,700 + 2,300 = −USD 15,900).",
        result: "VAN = −USD 55,473.95 (sin TIR viable)",
        meaning: "Destruye valor económico en todos los años salvo un ligero flujo positivo en el Año 5."
      },
      {
        title: "2.4 Sensibilidad (−15% en beneficios)",
        formula: "Beneficio nuevoₜ = Beneficioₜ × 0.85  |  FC nuevoₜ = Beneficio nuevoₜ − COₜ",
        calculation: "• Nuevos beneficios (× 0.85): [21,845; 25,245; 28,645; 31,195; 34,595]\n• Nuevos flujos netos: [−11,755; −8,355; −9,755; −7,205; −3,805]\n• Σ VP nuevo = −31,508.21 → VAN nuevo = −42,000 − 31,508.21 = −USD 73,508.21",
        result: "NO, ya era negativo (−55,473.95) y empeora a −USD 73,508.21",
        meaning: "Trampa clásica de redacción: el enunciado dice '¿sigue siendo positivo?' para ver si el alumno realmente calculó el escenario base."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: El proyecto es NO VIABLE y debe RECHAZARSE en sus condiciones actuales, ya que presenta un ROI acumulado negativo de −25.80% y un VAN altamente negativo de −USD 55,473.95 al 11% anual.\n\n" +
      "2. Diagnóstico del problema: Los costos operativos mensuales en Cloud (USD 33,600/año en años 1–2 y USD 38,400/año en años 3–5, sumando USD 182,400 operativos + USD 42,000 iniciales = TCO de USD 224,400) superan ampliamente los beneficios totales de USD 166,500. Esto provoca flujos netos negativos durante los primeros 4 años (−7,900; −3,900; −4,700 y −1,700) y apenas +USD 2,300 en el Año 5.\n\n" +
      "3. Análisis de sensibilidad y recomendación: Ante una reducción del 15% en beneficios (escenario de riesgo de adopción o caída de mercado), el VAN empeora a −USD 73,508.21 (por lo tanto, NO era positivo antes ni lo es después). Para que el proyecto pudiera evaluarse en el futuro, sería necesario renegociar el costo mensual del proveedor Cloud, ampliar el alcance de beneficios medibles o ejecutar primero un piloto acotado de menor inversión.",
    importantParts: [
      "Nunca asumas que un caso de examen siempre sale viable; aquí los flujos netos de los años 1 al 4 son negativos.",
      "Presta atención a costos mensuales que cambian de tramo (años 1–2 vs años 3–5) y multiplícalos por 12."
    ]
  },
  {
    id: "ef-2026-1-ia-logistica",
    group: "Examen Final 2026-I (Real)",
    sourceFile: "gerencia examenes/gerencia-examen-parte2.jpeg",
    numberLabel: "Examen Final P3",
    title: "IA Adaptativa Logística (5 pts) — Trampa Costos Adicionales y ROI+ / VAN−",
    indicators: ["ROI", "PRI", "VAN", "TIR"],
    verdict: "ROI +22.30% pero VAN −USD 3,537.67 (Rechazar o replantear)",
    verdictType: "warning",
    enunciado: "Una empresa de distribución implementa una solución de optimización logística basada en IA.\n\nDatos:\n• Inversión inicial: USD 55,000\n• Horizonte: 5 años\n• Tasa de descuento: 10%\n• Beneficios netos proyectados: Año 1: 9,000 | Año 2: 14,000 | Año 3: 18,500 | Año 4: 22,000 | Año 5: 27,000\n• Costos adicionales de operación: USD 3,000 anuales (años 1–3) y USD 5,000 anuales (años 4–5)\n\nPreguntas:\n3.1 Calcule el PRI considerando flujos netos.\n3.2 Calcule el ROI total del proyecto.\n3.3 Calcule el VAN del proyecto.\n3.4 Determine desde una perspectiva estratégica si debe continuar invirtiendo.",
    dataTables: [
      {
        title: "Flujos Netos Reales Descontando Costos Adicionales",
        headers: ["Año", "Beneficio", "Costo Adicional", "Flujo Neto Real (FCₜ)", "Acumulado", "VP (10%)"],
        rows: [
          ["1", "9,000", "3,000", "6,000", "6,000", "5,454.55"],
          ["2", "14,000", "3,000", "11,000", "17,000", "9,090.91"],
          ["3", "18,500", "3,000", "15,500", "32,500", "11,645.38"],
          ["4", "22,000", "5,000", "17,000", "49,500", "11,611.23"],
          ["5", "27,000", "5,000", "22,000", "71,500", "13,660.27"]
        ]
      }
    ],
    steps: [
      {
        title: "3.1 PRI Simple (sobre flujos netos reales)",
        formula: "PRI = Año anterior + (I₀ − Acum. anterior) ÷ FC año recuperación",
        calculation: "• Restamos los costos adicionales: FC = [6,000; 11,000; 15,500; 17,000; 22,000]\n• Al Año 4 acumulamos USD 49,500 (faltan 55,000 − 49,500 = USD 5,500)\n• PRI = 4 + (5,500 ÷ 22,000) = 4 + 0.25 = 4.25 años",
        result: "PRI = 4.25 años",
        meaning: "Recupera la inversión recién en el último año del horizonte (4 años y 3 meses)."
      },
      {
        title: "3.2 ROI Total del Proyecto",
        formula: "TCO = I₀ + Σ Costos adicionales  |  ROI = [(Beneficios − TCO) ÷ TCO] × 100",
        calculation: "• TCO = 55,000 + (3 × 3,000) + (2 × 5,000) = 55,000 + 9,000 + 10,000 = USD 74,000\n• Beneficios totales = 9,000 + 14,000 + 18,500 + 22,000 + 27,000 = USD 90,500\n• ROI = [(90,500 − 74,000) ÷ 74,000] × 100 = (16,500 ÷ 74,000) × 100 = +22.30%",
        result: "ROI = +22.30%",
        meaning: "En términos nominales sin descontar el tiempo, el proyecto muestra una ganancia de 22.30%."
      },
      {
        title: "3.3 VAN al 10%",
        formula: "VAN = −I₀ + Σ [FCₜ ÷ (1.10)ᵗ]",
        calculation: "• Σ VP = 5,454.55 + 9,090.91 + 11,645.38 + 11,611.23 + 13,660.27 = USD 51,462.33\n• VAN = 51,462.33 − 55,000 = −USD 3,537.67",
        result: "VAN = −USD 3,537.67",
        meaning: "¡Caso real de ROI positivo (+22.30%) y VAN negativo (−USD 3,537.67)! Los flujos grandes llegan demasiado tarde (Años 4 y 5) y no superan el 10% anual exigido."
      },
      {
        title: "3.3b Resolución paso a paso de la TIR (Demostración de ROI+ con VAN−)",
        formula: "0 = −55,000 + 6,000/(1+r)¹ + 11,000/(1+r)² + 15,500/(1+r)³ + 17,000/(1+r)⁴ + 22,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 10% el VAN salió negativo (−USD 3,537.67), BAJAMOS la tasa para encontrar dónde el VAN se vuelve positivo:\n\n" +
          "1) Prueba con k₁ = 7% (0.07):\n" +
          "   • VP₁ = 6,000 / 1.07¹ = 5,607.48  |  VP₂ = 11,000 / 1.07² = 9,607.83\n" +
          "   • VP₃ = 15,500 / 1.07³ = 12,652.62  |  VP₄ = 17,000 / 1.07⁴ = 12,969.22  |  VP₅ = 22,000 / 1.07⁵ = 15,685.70\n" +
          "   • Σ VP(7%) = USD 56,522.83  →  VAN₁ = 56,522.83 − 55,000 = +USD 1,522.83 (> 0)\n\n" +
          "2) Prueba con k₂ = 8% (0.08):\n" +
          "   • VP₁ = 6,000 / 1.08¹ = 5,555.56  |  VP₂ = 11,000 / 1.08² = 9,430.73\n" +
          "   • VP₃ = 15,500 / 1.08³ = 12,304.40  |  VP₄ = 17,000 / 1.08⁴ = 12,495.51  |  VP₅ = 22,000 / 1.08⁵ = 14,972.83\n" +
          "   • Σ VP(8%) = USD 54,759.02  →  VAN₂ = 54,759.02 − 55,000 = −USD 240.98 (< 0)\n\n" +
          "3) Interpolación lineal entre 7% y 8%:\n" +
          "   TIR ≈ 7% + (8% − 7%) × [1,522.83 / (1,522.83 − (−240.98))]\n" +
          "   TIR ≈ 7% + (1,522.83 / 1,763.81) = 7% + 0.86% = 7.86%\n\n" +
          "4) Exacto en Excel: =TIR(-55000; 6000; 11000; 15500; 17000; 22000) = 7.86%",
        result: "TIR = 7.86% anual (< k = 10%)",
        meaning: "Aquí se demuestra exactamente la regla 0% < TIR (7.86%) < k (10%): el proyecto rinde 7.86% al año (por eso su ROI nominal es positivo), pero rinde menos que el 10% exigido (por eso su VAN es negativo)."
      },
      {
        title: "3.4 Decisión Estratégica",
        formula: "Análisis Financiero (VAN < 0) + Visión Estratégica (competitividad, eficiencia y escalabilidad)",
        calculation: "Financieramente a 5 años destruye un poco de valor (−USD 3,537.67) y tarda 4.25 años en recuperarse. Sin embargo, si los costos operativos se estabilizan o el horizonte operativo real es de 6+ años, la IA logística habilita escalabilidad y ventaja competitiva.",
        result: "No aprobar en versión actual; ejecutar por fases (MVP/piloto) o renegociar inversión inicial",
        meaning: "La recomendación gerencial equilibra la disciplina financiera (VAN) con la estrategia de negocio."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera (conflicto ROI vs VAN): Aunque el proyecto muestra un ROI nominal positivo de +22.30% (TCO USD 74,000 vs Beneficios USD 90,500) y recupera la inversión en 4.25 años (dentro del horizonte de 5 años, aunque lento), al descontar los flujos al 10% anual obtiene un VAN negativo de −USD 3,537.67. Esto significa que el proyecto rinde menos que el 10% mínimo exigido por la empresa y destruye valor económico en el horizonte de 5 años.\n\n" +
      "2. Por qué ocurre esto: Es el caso clásico donde el ROI positivo engaña porque no considera el valor del dinero en el tiempo. Al restar los costos adicionales de operación (USD 3,000/año en años 1–3 y USD 5,000/año en años 4–5), los flujos netos reales de los primeros años son pequeños (USD 6,000 y USD 11,000) y los flujos fuertes llegan recién en los años 4 y 5, cuando el factor de descuento (1.10)^t castiga más su valor presente.\n\n" +
      "3. Decisión estratégica (3.4): Financieramente NO debe aprobarse en su versión actual. Sin embargo, desde una perspectiva estratégica (competitividad, eficiencia de rutas y escalabilidad), la empresa solo debería continuar si: (a) negocia una implementación por fases (MVP/piloto) para reducir la inversión inicial de USD 55,000; (b) controla los costos adicionales operativos de los años 4–5; o (c) evalúa el proyecto en un horizonte mayor (6–7 años) validando antes la captura real de beneficios.",
    importantParts: [
      "Trampa clave: aunque diga 'Beneficios netos proyectados', si debajo aparecen 'Costos adicionales de operación', DEBES restarlos.",
      "Es el ejemplo real perfecto de 'ROI positivo con VAN negativo' porque los flujos altos están al final (años 4 y 5)."
    ]
  },

  // =========================================================================
  // SIMULACRO B — 3 NUEVOS EJERCICIOS (FORMATO EXAMEN FINAL PROF. VELARDE)
  // =========================================================================
  {
    id: "ef-sim2-p1-andespay",
    group: "Simulacro B — 3 Nuevos (Formato Final)",
    sourceFile: "Simulacro B · Formato Examen Final",
    numberLabel: "Simulacro B · P1",
    title: "AndesPay Digital S.A.C. — Costos Fijos, Variables, Semivariables, Escalamiento y Margen (7 pts)",
    indicators: ["Costos", "Escalamiento", "Margen"],
    verdict: "Opción B (Cloud-Native) — Margen 78.52% (Ahorra USD 28,584)",
    verdictType: "positive",
    enunciado:
      "La empresa fintech AndesPay Digital S.A.C. planea modernizar su ecosistema de pagos omnicanal (web, app móvil, billeteras QR y comercios afiliados) para soportar su expansión comercial durante el próximo año. La gerencia de TI evalúa dos alternativas tecnológicas:\n\n" +
      "Opción A (Pasarela SaaS Omnicanal — OmniPay):\n" +
      "• Suscripción base anual: USD 9,200\n" +
      "• Implementación e integración inicial: USD 2,800\n" +
      "• Módulo antifraude y analítica en tiempo real: USD 1,800 anual\n" +
      "• Costo variable por transacción: USD 0.13\n" +
      "• Volumen inicial: 50,000 transacciones mensuales\n" +
      "• Crecimiento escalonado del volumen: +10% desde el mes 5 y +12% adicional desde el mes 9\n" +
      "• Fee adicional por picos (>60,000 trans/mes): USD 650 mensual (aplica desde el mes 9 si supera el umbral)\n\n" +
      "Opción B (Plataforma Propia Cloud-Native en Microservicios):\n" +
      "• Infraestructura cloud base anual: USD 4,800\n" +
      "• Desarrollo inicial de arquitectura: USD 14,200\n" +
      "• Soporte, DevSecOps y monitoreo mensual: USD 600\n" +
      "• Costo variable por transacción: USD 0.07\n" +
      "• Mismo volumen inicial (50,000/mes) y mismo crecimiento escalonado (+10% mes 5, +12% adicional mes 9)\n" +
      "• Costo adicional de escalabilidad (auto-scaling): USD 400 mensual desde el mes 9\n\n" +
      "La empresa obtiene una utilidad promedio de USD 0.52 por transacción procesada.\n\n" +
      "Preguntas:\n" +
      "1.1 Determine y calcule los costos fijos, variables y semivariables anuales de cada alternativa considerando el crecimiento escalonado. (3 puntos)\n" +
      "1.2 Calcule el costo total anual de cada alternativa. (2 puntos)\n" +
      "1.3 Calcule el ingreso anual total, el margen operativo (%) de cada alternativa y emita una recomendación gerencial. (2 puntos)",
    dataTables: [
      {
        title: "Escalamiento Mensual del Volumen de Transacciones — AndesPay Digital",
        headers: ["Tramo", "Meses", "Volumen / mes", "Subtotal tramo"],
        rows: [
          ["Meses 1–4 (Base)", "4", "50,000", "200,000"],
          ["Meses 5–8 (+10%)", "4", "50,000 × 1.10 = 55,000", "220,000"],
          ["Meses 9–12 (+12% adicional)", "4", "55,000 × 1.12 = 61,600", "246,400"],
          ["TOTAL ANUAL", "12", "Máximo: 61,600 (> 60,000 → ¡SÍ picos!)", "666,400 transacciones"]
        ]
      }
    ],
    steps: [
      {
        title: "1.1 Costos Fijos, Semivariables y Variables Anuales",
        formula: "CF = Fijos anuales + (Mensual × 12)  |  Semivariable = Tramo activo (× 4)  |  CV = Costo unit. × Volumen anual",
        calculation:
          "Verificación de la trampa (>60,000 trans/mes): en meses 9–12 el volumen mensual alcanza 61,600 trans/mes (> 60,000), por lo tanto SÍ se activa el fee por picos de USD 650/mes en la Opción A durante los 4 meses finales.\n\n" +
          "Opción A (Pasarela SaaS — OmniPay):\n" +
          "• Costos Fijos (CF) = 9,200 + 2,800 + 1,800 = USD 13,800\n" +
          "• Costos Semivariables (fee picos meses 9–12) = 650 × 4 = USD 2,600\n" +
          "• Costos Variables (CV) = 666,400 × USD 0.13 = USD 86,632.00\n\n" +
          "Opción B (Plataforma Propia Cloud-Native):\n" +
          "• Costos Fijos (CF) = 4,800 + 14,200 + (600 × 12) = 19,000 + 7,200 = USD 26,200\n" +
          "• Costos Semivariables (auto-scaling meses 9–12) = 400 × 4 = USD 1,600\n" +
          "• Costos Variables (CV) = 666,400 × USD 0.07 = USD 46,648.00",
        result: "Opción A: CF 13,800 | Semi 2,600 | CV 86,632  —  Opción B: CF 26,200 | Semi 1,600 | CV 46,648",
        meaning: "Aquí la trampa del umbral SÍ se activa (61,600 > 60,000), penalizando aún más a SaaS; mientras tanto, la diferencia de USD 0.06 por transacción ahorra casi USD 40,000 en costos variables a favor de la Opción B."
      },
      {
        title: "1.2 Costo Total Anual de Cada Alternativa",
        formula: "Costo Total = Costos Fijos + Costos Semivariables + Costos Variables",
        calculation:
          "• Opción A (SaaS): 13,800 + 2,600 + 86,632 = USD 103,032.00\n" +
          "• Opción B (Cloud-Native): 26,200 + 1,600 + 46,648 = USD 74,448.00\n" +
          "• Ahorro anual eligiendo Opción B = 103,032 − 74,448 = USD 28,584.00",
        result: "Opción A: USD 103,032.00  |  Opción B: USD 74,448.00 (ahorra USD 28,584)",
        meaning: "Pese a exigir USD 12,400 más en costos fijos iniciales, la plataforma propia Cloud-Native resulta USD 28,584 más barata ya desde el Año 1."
      },
      {
        title: "1.3 Ingreso Anual Total y Margen Operativo (%)",
        formula: "Ingreso = Volumen × 0.52  |  Margen Operativo (%) = [(Ingreso − Costo Total) ÷ Ingreso] × 100",
        calculation:
          "• Ingreso Anual Total = 666,400 × USD 0.52 = USD 346,528.00\n" +
          "• Utilidad Operativa A = 346,528 − 103,032 = USD 243,496.00\n" +
          "  Margen A = (243,496 ÷ 346,528) × 100 = 70.27%\n" +
          "• Utilidad Operativa B = 346,528 − 74,448 = USD 272,080.00\n" +
          "  Margen B = (272,080 ÷ 346,528) × 100 = 78.52%\n" +
          "• Diferencia de margen a favor de Opción B: +8.25 puntos porcentuales.",
        result: "Ingreso: USD 346,528 | Margen A: 70.27% | Margen B: 78.52%",
        meaning: "La Opción B retiene 78.52% de los ingresos después de cubrir sus costos totales (USD 272,080 de utilidad operativa frente a USD 243,496 en SaaS)."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: Se recomienda seleccionar la Opción B (Plataforma Propia Cloud-Native), ya que su costo total anual es de USD 74,448.00 frente a USD 103,032.00 de la Opción A (SaaS), generando un ahorro directo de USD 28,584.00 en el primer año.\n\n" +
      "2. Rentabilidad operativa: Con ingresos anuales de USD 346,528.00 (666,400 transacciones × USD 0.52), la Opción B alcanza un margen operativo de 78.52% frente a 70.27% de la Opción A (+8.25 puntos porcentuales más de margen).\n\n" +
      "3. Lectura estratégica y gobierno TI: El alto volumen transaccional y la activación del fee por picos en SaaS (>60,000 trans/mes) hacen que el menor costo variable de la Opción B (USD 0.07 vs USD 0.13) domine ampliamente. Además, desde el Año 2 no se repite el desarrollo inicial de USD 14,200, ampliando la brecha a favor de la plataforma propia. Conviene acompañar con control FinOps del auto-scaling, cumplimiento PCI-DSS y ciberseguridad antifraude.",
    importantParts: [
      "A diferencia de NexaRetail (donde no se activó el fee), aquí 61,600 > 60,000 en meses 9–12, así que SÍ debes sumar USD 650 × 4 = USD 2,600 en la Opción A.",
      "Recuerda multiplicar el soporte mensual (USD 600 × 12 = 7,200) y el auto-scaling desde mes 9 (USD 400 × 4 = 1,600).",
      "El crecimiento compuesto (+10% y luego +12% sobre lo ya subido) da 50,000 → 55,000 → 61,600/mes."
    ]
  },

  {
    id: "ef-sim2-p2-pacifico-norte",
    group: "Simulacro B — 3 Nuevos (Formato Final)",
    sourceFile: "Simulacro B · Formato Examen Final",
    numberLabel: "Simulacro B · P2",
    title: "Industrias Pacífico Norte S.A.C. — Analítica Cloud: Viable en Base pero Sensible a −15% (8 pts)",
    indicators: ["TCO", "ROI", "VAN", "TIR", "Sensibilidad"],
    verdict: "VIABLE EN BASE (VAN +USD 14,701.75 · TIR 19.95%) — VULNERABLE A −15% (VAN −USD 13,963.08)",
    verdictType: "compare",
    enunciado:
      "Industrias Pacífico Norte S.A.C., empresa agroindustrial exportadora, evalúa migrar su plataforma de analítica productiva y mantenimiento predictivo hacia una arquitectura Cloud con automatización e IA predictiva durante un horizonte de 5 años.\n\n" +
      "Datos proyectados:\n" +
      "• Inversión inicial (Año 0): USD 56,000\n" +
      "• Costo operativo mensual (años 1–2): USD 2,500\n" +
      "• Costo operativo mensual (años 3–5): USD 2,900\n" +
      "• Ahorro anual en infraestructura y licencias: USD 14,000\n" +
      "• Ahorro anual en personal TI: USD 9,000\n" +
      "• Beneficio anual por analítica avanzada y mantenimiento predictivo:\n" +
      "  Año 1: USD 21,000 | Año 2: USD 25,000 | Año 3: USD 30,000 | Año 4: USD 34,000 | Año 5: USD 38,000\n" +
      "• Tasa de descuento mínima exigida (k): 11% anual\n\n" +
      "Preguntas:\n" +
      "2.1 Calcule el TCO total del proyecto a 5 años considerando todos los flujos. (2 puntos)\n" +
      "2.2 Calcule el ROI total del proyecto. (2.5 puntos)\n" +
      "2.3 Calcule el VAN y la TIR (paso a paso) del proyecto al 11%. (2.5 puntos)\n" +
      "2.4 Si los beneficios totales se reducen en 15%, ¿el VAN sigue siendo positivo? Justifique gerencialmente. (1 punto)",
    dataTables: [
      {
        title: "Flujos Anuales, Valor Presente (11%) y Escenario Estrés (−15%) — Pacífico Norte",
        headers: ["Año", "Costo Op. Anual", "Ahorros Fijos", "Analítica", "Beneficio Total", "Flujo Neto (FCₜ)", "VP (11%)"],
        rows: [
          ["0", "—", "—", "—", "—", "-56,000", "-56,000.00"],
          ["1", "30,000 (2,500×12)", "23,000", "21,000", "44,000", "+14,000", "+12,612.61"],
          ["2", "30,000 (2,500×12)", "23,000", "25,000", "48,000", "+18,000", "+14,609.20"],
          ["3", "34,800 (2,900×12)", "23,000", "30,000", "53,000", "+18,200", "+13,307.68"],
          ["4", "34,800 (2,900×12)", "23,000", "34,000", "57,000", "+22,200", "+14,623.83"],
          ["5", "34,800 (2,900×12)", "23,000", "38,000", "61,000", "+26,200", "+15,548.42"]
        ]
      }
    ],
    steps: [
      {
        title: "2.1 TCO Total a 5 años",
        formula: "TCO = I₀ + (2 × CO₁₋₂) + (3 × CO₃₋₅)",
        calculation:
          "• Costo operativo anual años 1–2 = 2,500 × 12 = USD 30,000/año → 2 × 30,000 = USD 60,000\n" +
          "• Costo operativo anual años 3–5 = 2,900 × 12 = USD 34,800/año → 3 × 34,800 = USD 104,400\n" +
          "• TCO (5 años) = 56,000 + 60,000 + 104,400 = USD 220,400",
        result: "TCO = USD 220,400",
        meaning: "Los costos operativos mensuales (USD 164,400) representan casi el 75% del costo total del ciclo de vida."
      },
      {
        title: "2.2 Beneficios Totales y ROI",
        formula: "ROI = [(Beneficios Totales − TCO) ÷ TCO] × 100",
        calculation:
          "• Ahorros fijos anuales = 14,000 + 9,000 = USD 23,000/año → en 5 años = USD 115,000\n" +
          "• Beneficios por analítica = 21,000 + 25,000 + 30,000 + 34,000 + 38,000 = USD 148,000\n" +
          "• Beneficios Totales (5 años) = 115,000 + 148,000 = USD 263,000\n" +
          "• ROI = [(263,000 − 220,400) ÷ 220,400] × 100 = (42,600 ÷ 220,400) × 100 = +19.33%",
        result: "Beneficios = USD 263,000 | ROI = +19.33%",
        meaning: "En términos nominales, por cada dólar gastado en TCO el proyecto recupera el dólar y deja USD 0.1933 de ganancia neta acumulada."
      },
      {
        title: "2.3a VAN al 11%",
        formula: "VAN = −I₀ + Σ [FCₜ ÷ (1.11)ᵗ]",
        calculation:
          "Flujos netos anuales (Beneficioₜ − COₜ): [14,000; 18,000; 18,200; 22,200; 26,200]\n" +
          "• VP₁ = 14,000 / 1.11¹ = USD 12,612.61\n" +
          "• VP₂ = 18,000 / 1.11² = USD 14,609.20\n" +
          "• VP₃ = 18,200 / 1.11³ = USD 13,307.68\n" +
          "• VP₄ = 22,200 / 1.11⁴ = USD 14,623.83\n" +
          "• VP₅ = 26,200 / 1.11⁵ = USD 15,548.42\n" +
          "• Σ VP = USD 70,701.75\n" +
          "• VAN (11%) = 70,701.75 − 56,000 = +USD 14,701.75 (> 0)",
        result: "VAN (11%) = +USD 14,701.75 (VIABLE en escenario base)",
        meaning: "En escenario base el proyecto sí crea valor económico real: genera USD 14,701.75 adicionales en dinero de hoy por encima del 11% exigido."
      },
      {
        title: "2.3b Cálculo paso a paso de la TIR (Tanteo + Interpolación)",
        formula: "0 = −56,000 + Σ [FCₜ / (1 + TIR)ᵗ]  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ + |VAN₂|)]",
        calculation:
          "Como al 11% el VAN salió positivo (+14,701.75), SUBIMOS la tasa hasta encontrar cambio de signo:\n\n" +
          "1) Prueba con k₁ = 19% (0.19):\n" +
          "   • VP(19%) = 11,764.71 + 12,710.97 + 10,800.17 + 11,070.45 + 10,979.09 = USD 57,325.38\n" +
          "   • VAN₁ = 57,325.38 − 56,000 = +USD 1,325.38 (> 0)\n\n" +
          "2) Prueba con k₂ = 20% (0.20):\n" +
          "   • VP(20%) = 11,666.67 + 12,500.00 + 10,532.41 + 10,706.02 + 10,529.19 = USD 55,934.28\n" +
          "   • VAN₂ = 55,934.28 − 56,000 = −USD 65.72 (< 0)\n\n" +
          "3) Interpolación lineal entre 19% y 20%:\n" +
          "   TIR ≈ 19% + (20% − 19%) × [1,325.38 / (1,325.38 + 65.72)]\n" +
          "   TIR ≈ 19% + (1,325.38 / 1,391.10) = 19% + 0.95% = 19.95%\n\n" +
          "4) Excel: =TIR(-56000; 14000; 18000; 18200; 22200; 26200) = 19.95%",
        result: "TIR = 19.95% anual (> k = 11%, margen +8.95 pp)",
        meaning: "La rentabilidad anual real (19.95%) supera holgadamente la tasa exigida del 11% en el escenario base."
      },
      {
        title: "2.4 Sensibilidad (−15% en beneficios): ¿El VAN sigue siendo positivo?",
        formula: "Beneficio nuevoₜ = Beneficioₜ × 0.85  |  FC nuevoₜ = Beneficio nuevoₜ − COₜ",
        calculation:
          "• Nuevos beneficios (−15%): [37,400; 40,800; 45,050; 48,450; 51,850] (costos operativos NO cambian)\n" +
          "• Nuevos flujos netos: [7,400; 10,800; 10,250; 13,650; 17,050]\n" +
          "• Descontando al 11%: Σ VP nuevo = 6,666.67 + 8,765.52 + 7,494.71 + 8,991.68 + 10,118.35 = USD 42,036.92\n" +
          "• VAN nuevo (11%) = 42,036.92 − 56,000 = −USD 13,963.08 (< 0)",
        result: "NO sigue siendo positivo: el VAN cae de +USD 14,701.75 a −USD 13,963.08",
        meaning: "¡Alerta crítica de sensibilidad! Como los costos operativos mensuales son altos y fijos, una caída de solo 15% en beneficios borra todo el margen y vuelve negativo el VAN."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: En el escenario base el proyecto es VIABLE (TCO USD 220,400, ROI +19.33%, VAN +USD 14,701.75 al 11% y TIR de 19.95% > 11%). Sin embargo, NO debe aprobarse a ciegas.\n\n" +
      "2. Alerta de sensibilidad (−15%): Si los beneficios proyectados caen un 15% (por menor adopción o retraso en analítica predictiva), el VAN pasa de +USD 14,701.75 a −USD 13,963.08 (destruye valor). Esto demuestra que la rentabilidad depende fuertemente del cumplimiento de los beneficios de analítica avanzada frente a costos mensuales fijos crecientes.\n\n" +
      "3. Recomendación ejecutiva: Aprobar de forma CONDICIONADA: ejecutar primero un piloto/PoC en una planta prioritaria para validar los ahorros reales, establecer gobernanza FinOps para controlar el gasto mensual Cloud (USD 2,500 → 2,900/mes) y asegurar controles de ciberseguridad industrial (OT/IT) y cláusulas de salida sin vendor lock-in.",
    importantParts: [
      "Este caso muestra por qué VAN > 0 en base NO basta: ante una caída de solo 15% en beneficios el proyecto se vuelve no viable (−USD 13,963.08).",
      "En sensibilidad −15%, reduce el beneficio total (× 0.85) y mantén intactos los costos operativos mensuales (30,000 y 34,800).",
      "Practica aquí la TIR subiendo tasa desde 11% hasta encerrar el 0 entre 19% (+1,325.38) y 20% (−65.72)."
    ]
  },

  {
    id: "ef-sim2-p3-transandina",
    group: "Simulacro B — 3 Nuevos (Formato Final)",
    sourceFile: "Simulacro B · Formato Examen Final",
    numberLabel: "Simulacro B · P3",
    title: "TransAndina Express S.A.C. — IA Logística: Costos Adicionales, ROI+ / VAN− y TIR < k (5 pts)",
    indicators: ["ROI", "PRI", "VAN", "TIR"],
    verdict: "ROI +26.32% pero VAN −USD 3,221.41 (TIR 9.28% < 11% — Replantear por fases)",
    verdictType: "warning",
    enunciado:
      "TransAndina Express S.A.C., operador logístico con cobertura nacional, evalúa implementar una plataforma de optimización de rutas y despacho basada en IA adaptativa para reducir combustible, tiempos de entrega y fallas de programación.\n\n" +
      "Datos:\n" +
      "• Inversión inicial (Año 0): USD 64,000\n" +
      "• Horizonte de evaluación: 5 años\n" +
      "• Tasa de descuento exigida (k): 11% anual\n" +
      "• Beneficios netos proyectados:\n" +
      "  Año 1: USD 12,000 | Año 2: USD 17,000 | Año 3: USD 22,000 | Año 4: USD 26,000 | Año 5: USD 31,000\n" +
      "• Costos adicionales de operación y reentrenamiento IA: USD 3,500 anuales (años 1–3) y USD 5,500 anuales (años 4–5)\n\n" +
      "Preguntas:\n" +
      "3.1 Calcule el PRI (Periodo de Recuperación de la Inversión) considerando flujos netos reales. (1.5 puntos)\n" +
      "3.2 Calcule el ROI total del proyecto. (1.5 puntos)\n" +
      "3.3 Calcule el VAN al 11% y la TIR paso a paso del proyecto. (1.5 puntos)\n" +
      "3.4 Desde una perspectiva estratégica (competitividad, eficiencia operativa y escalabilidad), determine si debe continuar invirtiendo. (0.5 puntos)",
    dataTables: [
      {
        title: "Flujos Netos Reales Descontando Costos Adicionales — TransAndina Express",
        headers: ["Año", "Beneficio Proy.", "Costo Adicional", "Flujo Neto Real (FCₜ)", "Acumulado", "VP (11%)"],
        rows: [
          ["1", "12,000", "3,500", "8,500", "8,500", "7,657.66"],
          ["2", "17,000", "3,500", "13,500", "22,000", "10,956.90"],
          ["3", "22,000", "3,500", "18,500", "40,500", "13,527.04"],
          ["4", "26,000", "5,500", "20,500", "61,000", "13,503.98"],
          ["5", "31,000", "5,500", "25,500", "86,500", "15,133.01"]
        ]
      }
    ],
    steps: [
      {
        title: "3.1 PRI Simple (sobre flujos netos reales)",
        formula: "FCₜ = Beneficioₜ − Costo adicionalₜ  |  PRI = Año anterior + [(I₀ − Acum. anterior) ÷ FC año recuperación]",
        calculation:
          "• Flujos netos reales: Año 1 = 8,500 | Año 2 = 13,500 | Año 3 = 18,500 | Año 4 = 20,500 | Año 5 = 25,500\n" +
          "• Acumulados: Año 1 = 8,500 | Año 2 = 22,000 | Año 3 = 40,500 | Año 4 = 61,000 (aún faltan 64,000 − 61,000 = USD 3,000)\n" +
          "• Recupera al inicio del Año 5 (FC₅ = 25,500):\n" +
          "  PRI = 4 + (3,000 ÷ 25,500) = 4 + 0.1176 = 4.12 años (~4 años y 1.4 meses)",
        result: "PRI = 4.12 años",
        meaning: "La inversión inicial tarda más de 4 años en recuperarse (recién en el último año del horizonte), lo cual muestra baja liquidez."
      },
      {
        title: "3.2 ROI Total del Proyecto",
        formula: "TCO = I₀ + Σ Costos adicionales  |  ROI = [(Beneficios Totales − TCO) ÷ TCO] × 100",
        calculation:
          "• Costos adicionales 5 años = (3 × 3,500) + (2 × 5,500) = 10,500 + 11,000 = USD 21,500\n" +
          "• TCO Total = 64,000 + 21,500 = USD 85,500\n" +
          "• Beneficios Totales = 12,000 + 17,000 + 22,000 + 26,000 + 31,000 = USD 108,000\n" +
          "• ROI = [(108,000 − 85,500) ÷ 85,500] × 100 = (22,500 ÷ 85,500) × 100 = +26.32%",
        result: "TCO = USD 85,500 | ROI = +26.32%",
        meaning: "Sin descontar el tiempo, el proyecto aparenta ser atractivo con un retorno nominal acumulado de +26.32%."
      },
      {
        title: "3.3a VAN al 11%",
        formula: "VAN = −I₀ + Σ [FCₜ ÷ (1.11)ᵗ]",
        calculation:
          "• VP₁ = 8,500 / 1.11¹ = USD 7,657.66\n" +
          "• VP₂ = 13,500 / 1.11² = USD 10,956.90\n" +
          "• VP₃ = 18,500 / 1.11³ = USD 13,527.04\n" +
          "• VP₄ = 20,500 / 1.11⁴ = USD 13,503.98\n" +
          "• VP₅ = 25,500 / 1.11⁵ = USD 15,133.01\n" +
          "• Σ VP = USD 60,778.59\n" +
          "• VAN (11%) = 60,778.59 − 64,000 = −USD 3,221.41 (< 0)",
        result: "VAN (11%) = −USD 3,221.41 (Destruye valor al 11%)",
        meaning: "Clásico conflicto ROI positivo (+26.32%) con VAN negativo (−USD 3,221.41): los flujos altos llegan al final y el descuento del 11% reduce su valor presente por debajo de USD 64,000."
      },
      {
        title: "3.3b Cálculo paso a paso de la TIR (Bajando tasa + Interpolación)",
        formula: "0 = −64,000 + Σ [FCₜ / (1 + TIR)ᵗ]  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ + |VAN₂|)]",
        calculation:
          "Como al 11% el VAN salió NEGATIVO (−3,221.41), BAJAMOS la tasa hasta encontrar un VAN positivo:\n\n" +
          "1) Prueba con k₁ = 9% (0.09):\n" +
          "   • VP(9%) = 7,798.17 + 11,362.68 + 14,285.39 + 14,522.72 + 16,573.25 = USD 64,542.21\n" +
          "   • VAN₁ = 64,542.21 − 64,000 = +USD 542.21 (> 0)\n\n" +
          "2) Prueba con k₂ = 10% (0.10):\n" +
          "   • VP(10%) = 7,727.27 + 11,157.02 + 13,899.32 + 14,001.78 + 15,833.49 = USD 62,618.89\n" +
          "   • VAN₂ = 62,618.89 − 64,000 = −USD 1,381.11 (< 0)\n\n" +
          "3) Interpolación lineal entre 9% y 10%:\n" +
          "   TIR ≈ 9% + (10% − 9%) × [542.21 / (542.21 + 1,381.11)]\n" +
          "   TIR ≈ 9% + (542.21 / 1,923.32) = 9% + 0.28% = 9.28%\n\n" +
          "4) Excel: =TIR(-64000; 8500; 13500; 18500; 20500; 25500) = 9.28%",
        result: "TIR = 9.28% anual (< k = 11%)",
        meaning: "Confirma exactamente 0% < TIR (9.28%) < k (11%): el proyecto rinde 9.28% anual (por eso ROI > 0), pero no alcanza el 11% exigido (por eso VAN < 0)."
      },
      {
        title: "3.4 Decisión Estratégica",
        formula: "Criterio Financiero (VAN < 0, TIR < k, PRI 4.12) + Visión Estratégica IA",
        calculation:
          "En su planteamiento actual a 5 años, el proyecto destruye USD 3,221.41 en valor presente (TIR 9.28% < 11%) y recupera recién en 4.12 años. Sin embargo, los beneficios de IA crecen rápidamente hacia el Año 5 (USD 25,500 netos) y mejoran competitividad y nivel de servicio.",
        result: "NO aprobar en versión actual; replantear por fases (MVP/piloto), reducir inversión inicial o evaluar horizonte 6+ años",
        meaning: "Combina rigor financiero (no aprobar con VAN < 0) con propuesta constructiva de Gerencia TI (fases, control de costos operativos y gobierno de datos)."
      }
    ],
    meaningGlobal:
      "1. Decisión financiera: Aunque el proyecto muestra un ROI acumulado positivo (+26.32%) y recupera la inversión en 4.12 años, NO debe aprobarse en su versión actual porque genera un VAN negativo de −USD 3,221.41 al 11% anual y una TIR de 9.28%, por debajo de la tasa mínima exigida.\n\n" +
      "2. Explicación del conflicto (ROI+ con VAN−): Al restar los costos adicionales de operación (USD 3,500 en años 1–3 y USD 5,500 en años 4–5), los flujos netos de los primeros años quedan reducidos (USD 8,500 y 13,500) mientras los flujos fuertes llegan recién en los años 4 y 5, cuando el descuento al 11% castiga más su valor presente.\n\n" +
      "3. Decisión estratégica (3.4): Desde una visión estratégica de competitividad y escalabilidad, se recomienda NO descartar definitivamente la IA logística, sino rediseñar el proyecto mediante un piloto/MVP de menor inversión inicial (o esquema SaaS), negociar el costo de operación de los años 4–5 y validar si en un horizonte operativo de 6 años el VAN pasa a positivo, con controles de calidad de datos GPS y privacidad.",
    importantParts: [
      "Nunca olvides restar los costos adicionales (3,500 años 1–3 y 5,500 años 4–5) antes de calcular PRI y VAN, y sumarlos al TCO para el ROI.",
      "Aquí practicas hallar la TIR BAJANDO la tasa (porque al 11% el VAN salió negativo): pruebas 9% (+542.21) y 10% (−1,381.11) e interpolas → 9.28%."
    ]
  }
];
